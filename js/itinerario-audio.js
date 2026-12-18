/* V0.7.71f — Pilot: explicit, on-device reading only; no recordings or external TTS service. */
(() => {
  "use strict";
  const root = document.getElementById("app");
  if (!root) return;
  const engine = window.speechSynthesis;
  const supported = Boolean(engine && window.SpeechSynthesisUtterance);
  let current = null, utterance = null, panel = null, pending;
  let generation = 0;
  if (supported) engine.getVoices(); // Warm up asynchronously loaded device voices.
  const el = (tag, label, parent, cls) => {
    const node = document.createElement(tag);
    if (label != null) node.textContent = label;
    if (cls) node.className = cls;
    if (parent) parent.append(node);
    return node;
  };
  function scripts() {
    if (!pending) pending = fetch("data/itinerario-audios.json?v=0771f", {cache: "no-cache"})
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
      card.status.textContent = "Reproduciendo · fragmento " + (current.index + 1) + " de " + queue.length;
      const msg = new SpeechSynthesisUtterance(queue[current.index]);
      utterance = msg;
      msg.lang = voice.lang;
      msg.voice = voice;
      msg.rate = 0.95;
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
    for (const item of items) {
      const card = el("article", null, section, "itaudio-card");
      card.dataset.audio = item.id;
      el("h3", item.title, card);
      el("p", item.description, card, "itaudio-description");
      const words = item.text.trim().split(/\s+/u).length;
      const minutes = Math.max(1, Math.ceil(words / 130));
      el("small", "Duración estimada: " + minutes + " min · voz del dispositivo", card, "itaudio-meta");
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
    // Pilot is intentionally limited to the approved day; other sections do not change.
    if (day !== "03") {
      if (panel) { reset(); panel.remove(); panel = null; }
      return;
    }
    if (panel?.isConnected) return;
    const hero = root.querySelector(":scope > .dayhero");
    if (!hero || !hero.querySelector(".eyebrow")?.textContent.includes("DÍA 03 / 13")) return;
    const section = el("section", null, null, "daysection itaudio");
    section.id = "itinerario-audios";
    section.setAttribute("aria-label", "Audios del día");
    el("h2", "Escuchar el día", section);
    el("p", "Piloto · lectura en español con la voz local del dispositivo; no es una grabación ni un MP3.", section, "itaudio-note");
    el("p", "Cargando las dos narraciones…", section, "itaudio-loading");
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
