/* V0.7.72a — 24 day narrations and a shared, persistent playback-speed preference. */
(() => {
  "use strict";
  const root = document.getElementById("app");
  if (!root) return;
  const engine = window.speechSynthesis;
  const supported = Boolean(engine && window.SpeechSynthesisUtterance);
  let current = null, utterance = null, panel = null, pending;
  let generation = 0;
  const rates = [0.75, 1, 1.25, 1.5, 2];
  const speedKey = "europa2026.itinerario.audio.speed.v1";
  let speed = 1;
  try {
    const stored = Number(localStorage.getItem(speedKey));
    if (rates.includes(stored)) speed = stored;
  } catch { /* Storage may be unavailable; the choice still works in this session. */ }
  const speedLabel = value => String(value) + "×";
  function durationLabel(words) {
    const seconds = Math.max(10, Math.round(words / (130 * speed) * 60 / 5) * 5);
    const min = Math.floor(seconds / 60), sec = seconds % 60;
    return "Duración estimada: " + (min ? min + " min" : "") + (sec ? (min ? " " : "") + sec + " s" : "") + " · " + speedLabel(speed);
  }
  if (supported) engine.getVoices(); // Warm up asynchronously loaded device voices.
  const el = (tag, label, parent, cls) => {
    const node = document.createElement(tag);
    if (label != null) node.textContent = label;
    if (cls) node.className = cls;
    if (parent) parent.append(node);
    return node;
  };
  function scripts() {
    if (!pending) pending = fetch("data/itinerario-audios.json?v=0772a", {cache: "no-cache"})
      .then(r => { if (!r.ok) throw Error("HTTP " + r.status); return r.json(); })
      .then(data => {
        if (data.schemaVersion !== 1 || !data.days || typeof data.days !== "object") throw Error("Catálogo incompatible");
        return data.days;
      }).catch(err => { pending = null; throw err; });
    return pending;
  }
  // Short chunks prevent browsers from truncating long utterances. The transcript remains literal.
  function chunks(text) {
    const parts = text.match(/\S+(?:\s+|$)/gu) || [];
    const out = []; let batch = "";
    for (const part of parts) {
      if (batch && batch.length + part.length > 210) { out.push(batch.trim()); batch = ""; }
      batch += part;
      if (batch.length >= 85 && /[.!?]\s+$/u.test(batch)) { out.push(batch.trim()); batch = ""; }
    }
    if (batch.trim()) out.push(batch.trim());
    return out;
  }
  function voiceForSpanish() {
    // A local Spanish voice avoids sending the spoken text to a remote voice provider.
    const voices = engine.getVoices().filter(v => v.localService && /^es(?:-|_|$)/i.test(v.lang));
    return ["es-GT", "es-MX", "es-US", "es-419", "es-ES"].map(lang => voices.find(v => v.lang.replace("_", "-").toLowerCase() === lang.toLowerCase())).find(Boolean) || voices[0] || null;
  }
  function reset(message) {
    const prior = current;
    current = null; generation++; utterance = null;
    if (prior && supported) engine.cancel();
    if (prior) {
      prior.play.textContent = "▶ Escuchar";
      prior.stop.disabled = true;
      prior.status.textContent = message || "Detenido. Puedes volver a escuchar.";
    }
  }
  function play(item, card) {
    reset();
    if (!supported) return;
    const voice = voiceForSpanish();
    if (!voice) {
      card.status.textContent = "No se encontró una voz local en español. Activa o descarga una voz en los ajustes de texto a voz del teléfono y vuelve a intentar.";
      return;
    }
    const queue = chunks(item.text), key = ++generation;
    current = {...card, queue, key, index: 0};
    card.play.textContent = "↻ Reiniciar";
    card.stop.disabled = false;
    function next() {
      if (generation !== key || !current || !panel?.isConnected) return;
      if (current.index >= queue.length) { reset("Lectura finalizada."); return; }
      card.status.textContent = "Reproduciendo · " + speedLabel(speed) + " · fragmento " + (current.index + 1) + " de " + queue.length;
      const msg = new SpeechSynthesisUtterance(queue[current.index]);
      utterance = msg;
      msg.lang = voice.lang;
      msg.voice = voice;
      msg.rate = speed;
      msg.onend = () => { if (generation === key && current) { current.index++; next(); } };
      msg.onerror = event => {
        if (generation !== key) return;
        reset("No pudo reproducirse la voz del dispositivo (" + event.error + "). Prueba nuevamente o consulta el texto.");
      };
      try { engine.speak(msg); } catch { reset("La voz del dispositivo no está disponible. Puedes consultar el texto."); }
    }
    next();
  }
  function draw(section, items) {
    section.querySelector(".itaudio-loading")?.remove();
    if (!items?.length) { section.remove(); return; }
    const control = el("div", null, section, "itaudio-speed");
    el("strong", "Velocidad de lectura", control);
    const group = el("div", null, control, "itaudio-speeds");
    group.setAttribute("role", "group");
    group.setAttribute("aria-label", "Velocidad de lectura de los audios");
    const labels = ["Lenta", "Normal", "Rápida", "Muy rápida", "Doble velocidad"];
    const estimates = [];
    const buttons = rates.map((value, i) => {
      const button = el("button", speedLabel(value), group);
      button.type = "button";
      button.setAttribute("aria-label", speedLabel(value) + " · " + labels[i]);
      button.setAttribute("aria-pressed", String(value === speed));
      button.disabled = !supported;
      button.onclick = () => {
        speed = value;
        try { localStorage.setItem(speedKey, String(speed)); } catch {}
        buttons.forEach((b,j) => b.setAttribute("aria-pressed", String(rates[j] === speed)));
        estimates.forEach(({meta,words}) => { meta.textContent = durationLabel(words); });
        hint.textContent = current ? "Velocidad guardada. Se aplica en el siguiente fragmento." : "Velocidad guardada para todos los días.";
      };
      return button;
    });
    const hint = el("p", "Se recuerda para todos los días en este dispositivo.", control, "itaudio-speed-hint");
    hint.setAttribute("role", "status");
    for (const item of items) {
      const card = el("article", null, section, "itaudio-card");
      card.dataset.audio = item.id;
      el("h3", item.title, card);
      el("p", item.description, card, "itaudio-description");
      const words = item.text.trim().split(/\s+/u).length;
      const meta = el("small", durationLabel(words), card, "itaudio-meta");
      estimates.push({meta,words});
      const actions = el("div", null, card, "itaudio-actions");
      const playButton = el("button", "▶ Escuchar", actions);
      playButton.type = "button"; playButton.disabled = !supported;
      const stop = el("button", "■ Detener", actions);
      stop.type = "button"; stop.disabled = true;
      const status = el("p", supported ? "Listo para escuchar." : "Este navegador no permite lectura en voz alta.", card, "itaudio-status");
      status.setAttribute("role", "status");
      const controls = { play: playButton, stop, status };
      playButton.onclick = () => play(item, controls);
      stop.onclick = () => reset();
      const details = el("details", null, card, "itaudio-transcript");
      el("summary", "Ver texto completo", details);
      for (const paragraph of item.text.split(/\n\n/u)) el("p", paragraph, details);
    }
  }
  function mount() {
    if (panel && !panel.isConnected) { reset(); panel = null; }
    const day = /^#dia-(\d{2})$/u.exec(location.hash)?.[1];
    if (panel && panel.dataset.day !== day) { reset(); panel.remove(); panel = null; }
    if (!day || Number(day) < 1 || Number(day) > 13 || panel?.isConnected) return;
    const hero = root.querySelector(":scope > .dayhero");
    if (!hero || !hero.querySelector(".eyebrow")?.textContent.includes("DÍA " + day + " / 13")) return;
    const section = el("section", null, null, "daysection itaudio");
    section.id = "itinerario-audios";
    section.dataset.day = day;
    section.setAttribute("aria-label", "Audios del día");
    el("h2", "Escuchar el día", section);
    el("p", "Lectura en español con la voz local del dispositivo; no es una grabación ni un MP3.", section, "itaudio-note");
    el("p", "Cargando narraciones…", section, "itaudio-loading");
    panel = section;
    hero.after(section);
    scripts().then(days => { if (panel === section && section.isConnected) draw(section, days[day]); }).catch(() => {
      if (panel !== section || !section.isConnected) return;
      const status = section.querySelector(".itaudio-loading");
      status.textContent = "No se pudieron cargar los textos.";
      const retry = el("button", "Reintentar", section);
      retry.type = "button"; retry.onclick = () => { section.remove(); panel = null; mount(); };
    });
  }
  new MutationObserver(mount).observe(root, {childList: true});
  window.addEventListener("hashchange", () => { reset(); mount(); });
  window.addEventListener("pagehide", () => reset());
  mount();
})();
