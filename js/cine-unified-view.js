/* V0.7.69 development — single scene template, no embedded scene data. */
(()=>{
"use strict";
const routes=new Set(["#cine-gaming","#cine-accion","#cine","#cine-investigacion","#cine-oxford","#cine-historico","#cine-legado"]);
let generation=0,selected=null,search="",day="",country="",origin="",tab="summary";
let multimedia="",proximityColor="";
const sceneColor=x=>{const meters=x.distance?.straightLineMeters;return Number.isFinite(meters)&&meters>=0?(meters<250?"green":meters<500?"amber":"normal"):"normal";};
let externalPreview=true,previewUrls=new Set(),previewReady=false;
async function loadPreviewIndex(){if(previewReady)return;try{const response=await fetch("data/cine-external-preview.json?v=0771a",{cache:"no-store"});if(!response.ok)throw Error("HTTP "+response.status);const data=await response.json();if(!Array.isArray(data.urls))throw Error("Invalid index");previewUrls=new Set(data.urls.map(europaCineModel.url).filter(Boolean));previewReady=true}catch(e){previewReady=false}}
function sessionPreview(){try{return sessionStorage.getItem("europa.cine.externalPreview")!=="no"}catch{return externalPreview}}
const el=(tag,text,parent,cls)=>{const n=document.createElement(tag);if(text!==null&&text!==undefined)n.textContent=String(text);if(cls)n.className=cls;if(parent)parent.append(n);return n};
const asText=v=>v===null||v===undefined||v===""?"Sin información":typeof v==="object"?JSON.stringify(v):String(v);
const link=(p,label,value)=>{const u=europaCineModel.url(value);if(!u)return;const a=el("a",label,p,"cu-link");a.href=u;a.target="_blank";a.rel="noopener noreferrer";return a};
const btn=(p,label,fn)=>{const b=el("button",label,p,"cu-button");b.type="button";b.onclick=fn;return b};
const metric=(p,label,value)=>{const x=el("div",null,p,"cu-metric");el("small",label,x);el("strong",asText(value),x)};
const km=n=>Number.isFinite(n)?n<1000?n+" m":(n/1000).toLocaleString("es",{maximumFractionDigits:2})+" km":"No calculada";
function details(p,title,value){const d=el("details",null,p,"cu-detail");el("summary",title,d);const pre=el("pre",null,d);pre.textContent=JSON.stringify(value,null,2)??"Sin información";return d}
function section(p,title){const s=el("section",null,p,"cu-panel");el("h2",title,s);return s}
function licenseUrl(a){
 const m=/^CC BY(-SA)? (2\.0|3\.0|4\.0)$/.exec(a.license||"");
 return m?"https://creativecommons.org/licenses/"+(m[1]?"by-sa":"by")+"/"+m[2]+"/":null;
}
function mediaAllowed(r,a){
 if(!referenceAllowed(r,a))return false;
 const state=[a.match,a.verification].filter(v=>typeof v==="string").join(" ");
 if(/unrelated|no display|not authorized/i.test(state))return false;
 return !!(licenseUrl(a)&&a.author&&europaCineModel.url(a.source||a.sourcePageUrl))||a.redistributionAuthorized===true;
}
function personalPreviewAllowed(r,a){return externalPreview&&referenceAllowed(r,a)&&previewUrls.has(a.url)&&! /unrelated|no display|not authorized|protected/i.test([a.status,a.match,a.verification].filter(v=>typeof v==="string").join(" "));}
function canPreview(r,a){return mediaAllowed(r,a)||personalPreviewAllowed(r,a)}
function previewCredit(p,r,a){if(!mediaAllowed(r,a))el("small","Vista personal desde la fuente externa · derechos no verificados · no constituye aprobación de la escena",p);credit(p,a)}
function credit(p,a){
 if(a.author||a.license)el("small",[a.author,a.license].filter(Boolean).join(" · ")+" · Sin modificaciones",p);
 const l=licenseUrl(a);if(l)link(p,"Licencia",l);
 if(a.source||a.sourcePageUrl)link(p,"Fuente original",a.source||a.sourcePageUrl);
}
function referenceAllowed(r,a){
 if(r.withdrawn||r.exceptions?.displaySuppression||!a.url)return false;
 const state=[a.status,a.approval,a.approvalStatus,a.directorApproval?.status,r.approval?.[a.id]].filter(v=>typeof v==="string").join(" ");
 return !/reject|rechaz|suppress|withdraw|not proposed|not authorized|unrelated|no display/i.test(state);
}
function instagramPost(a){return a.embedType==="instagram"&&/^https:\/\/www\.instagram\.com\/(p|reel)\/[A-Za-z0-9_-]+\/$/.test(a.url||"")}
function instagramEmbed(p,a){
 if(!instagramPost(a)||!externalPreview)return false;
 const wrap=el("div",null,p,"cu-instagram");
 const quote=el("blockquote",null,wrap,"instagram-media");
 quote.setAttribute("data-instgrm-permalink",a.url);quote.setAttribute("data-instgrm-version","14");
 link(quote,"Ver publicación en Instagram ↗",a.url);
 el("small","Aportado por Charlie · contenido pendiente de validación independiente",wrap);
 link(wrap,"Abrir en Instagram ↗",a.url);
 if(window.instgrm?.Embeds?.process){window.instgrm.Embeds.process()}else{
  let script=document.getElementById("cu-instagram-script");
  if(!script){script=document.createElement("script");script.id="cu-instagram-script";script.async=true;script.src="https://www.instagram.com/embed.js";script.addEventListener("load",()=>window.instgrm?.Embeds?.process());script.addEventListener("error",()=>{script.remove()});document.head.append(script)}
 }
 return true;
}
function mediaTile(p,r,a,role){
 const tile=el("div",null,p,"cu-media");el("strong",role+" · "+(a.id||a.videoId||"Referencia"),tile);
 if(!referenceAllowed(r,a)){el("small","Referencia excluida o no disponible.",tile);return}
 if(instagramEmbed(tile,a)){}else if(role!=="Video"&&canPreview(r,a)){const frame=el("div",null,tile,"cu-photo");const im=el("img",null,frame);im.alt=role;im.loading="lazy";im.referrerPolicy="no-referrer";im.onerror=()=>{im.remove();el("span","Imagen no accesible · consultar enlace",frame)};im.src=a.url}
 else if(role!=="Video")el("div","▧ Imagen externa · abrir referencia",tile,"cu-placeholder");
 const approved=a.directorApproval?.status==="approved"||/^(approved|approved_primary|approved_primary_replication|approved_context|user_approved_protected_url)$/.test(r.approval?.[a.id]||a.approvalStatus||a.approval||"");
 el("small",approved?"Aprobación histórica":"Referencia por validar",tile);
 el("small",asText(a.match||a.description||a.status||a.verification),tile);
 const action=link(tile,role==="Video"?"▶ Ver video ↗":"Abrir imagen ↗",a.url);if(action)action.classList.add("cu-media-action");
 if(a.source||a.sourcePageUrl)link(tile,"Consultar fuente",a.source||a.sourcePageUrl);
 if(role!=="Video")previewCredit(tile,r,a);
}
function drawScene(parent,r,rows,render){
 parent.replaceChildren();
 const header=el("div",null,parent,"cu-heading");const title=el("div",null,header);el("small",r.id+" · "+r.origin+" · Día "+String(r.planningDay).padStart(2,"0")+(r.planningDay===99?" · Reserva (original D"+r.originalDay+")":"")+" · "+r.countryLabel,title);el("h1",r.production+(r.year?" ("+r.year+")":""),title);el("span",r.statusLabel,title,"cu-status");
 const chips=el("div",null,parent,"cu-chips");for(const [key,label] of [["gps","GPS"],["maps","Maps"],["streetView","Street View"],["time","Tiempo"],["A","Foto A"],["B","Foto B"],["video","Video"]]){const c=el("div",null,chips,"cu-chip");el("strong",label,c);el("small",r.components?.[key]?"Referencia registrada":"Sin referencia",c)}
 const grid=el("div",null,parent,"cu-grid"),left=el("div",null,grid,"cu-column"),right=el("div",null,grid,"cu-column");
 const main=section(left,"Escena cinematográfica");const meters=r.distance?.straightLineMeters;const color=sceneColor(r);if(color!=="normal"){main.classList.add(color==="green"?"cu-scene-near":"cu-scene-amber");el("p","A "+meters+" m en línea recta del punto de referencia",main,"cu-near-label");}const nav=el("div",null,main,"cu-nav");nav.setAttribute("role","group");nav.setAttribute("aria-label","Navegación entre escenas");const idx=rows.findIndex(x=>x.id===r.id);btn(nav,"‹",()=>{selected=rows[idx-1].id;tab="summary";render()}).disabled=idx<=0;el("span",(idx+1)+" de "+rows.length,nav);btn(nav,"›",()=>{selected=rows[idx+1].id;tab="summary";render()}).disabled=idx>=rows.length-1;const tabs=el("div",null,main,"cu-tabs");for(const [id,label] of [["summary","Resumen"],["evidence","Evidencias"],["notes","Notas"]]){const b=btn(tabs,label,()=>{tab=id;render()});b.setAttribute("aria-pressed",String(tab===id))}
 if(tab==="summary"){
  el("h3","¿Qué vemos en la película?",main);el("p",r.scene||"Descripción pendiente",main);
  const strip=el("div",null,main,"cu-media-grid");
  for(const [role,label] of [["A","Fotograma A"],["B","Lugar real B"],["V","Video"]]){
   const tile=el("div",null,strip,"cu-media");el("strong",label,tile);
   const available=r.media[role].filter(a=>referenceAllowed(r,a));
   const unique=[...new Map(available.map(a=>[a.url,a])).values()];
   if(!unique.length){el("small","Sin referencia disponible",tile);continue}
   if(role==="V"){for(const a of unique){instagramEmbed(tile,a);const l=link(tile,"▶ Ver video "+(a.videoId||a.id||"")+" ↗",a.url);if(l)l.classList.add("cu-media-action");el("small",a.directorApproval?.status==="approved"?"Aprobado":"Por validar",tile)}}
   else{
    const visible=unique.filter(a=>canPreview(r,a)||(externalPreview&&instagramPost(a)));
    const primary=visible.find(a=>/^(approved_primary|approved_primary_replication)$/.test(r.approval?.[a.id]||a.approvalStatus||a.approval||""))||visible[0];
    if(primary&&instagramPost(primary)){instagramEmbed(tile,primary)}else if(primary){
     const im=el("img",null,tile,"cu-inline-photo");im.alt=label;im.loading="lazy";im.referrerPolicy="no-referrer";const fallback=visible.filter(a=>a!==primary&&!instagramPost(a));im.onerror=()=>{const next=fallback.shift();if(next){im.src=next.url;return}im.remove();el("small","Imagen no accesible · abrir fuente",tile)};im.src=primary.url;
     el("small",primary.match||primary.note||"Referencia; coincidencia por validar",tile);previewCredit(tile,r,primary);link(tile,"Abrir imagen completa ↗",primary.url);
    }else el("small","Vista directa no disponible; consultá la referencia externa.",tile);
    for(const a of unique.filter(x=>x!==primary)){instagramEmbed(tile,a);link(tile,"Abrir imagen "+(a.id||"")+" ↗",a.url);link(tile,"Fuente",a.source||a.sourcePageUrl)}
   }
   if(unique.length>1)btn(tile,"Ver todas las referencias",()=>{tab="evidence";render()});
  }
 }
 if(tab==="evidence"){const t=r.timestamp;const ts=r.time?.temporalStatus,lead=r.time?.temporalLead;metric(main,"Minuto de referencia",t?.value||(ts==="unreleased"?"Pendiente de estreno":ts==="event"?"No aplica — estreno real":ts==="lead"?"Pista: "+(lead?.anchor||"sin minuto exacto"):"No documentado"));el("p",t?.precision||lead?.description||"El minuto exacto no está certificado.",main);link(main,"Fuente temporal",t?.source||lead?.sources?.[0]);for(const [role,label] of [["A","Fotograma A"],["B","Lugar real B"],["V","Video"]]){el("h3",label,main);const box=el("div",null,main,"cu-media-grid");if(!r.media[role].length)el("p","Sin referencia disponible",box);for(const a of r.media[role])mediaTile(box,r,a,role==="V"?"Video":label)}details(main,"Otras referencias temporales",r.time)}
 if(tab==="notes"){for(const note of r.limitations||[])el("p",note,main);details(main,"Excepciones documentales",r.exceptions);details(main,"Control de duplicidad",r.priorDuplicateControl);details(main,"Aprobaciones históricas",r.approval)}
 const location=section(right,"📍 Ubicación y ruta");const facts=el("div",null,location,"cu-facts");metric(facts,"Lugar real",r.location.address);metric(facts,"Punto de referencia",r.distance.origin);metric(facts,"Distancia en línea recta",km(r.distance.straightLineMeters));metric(facts,"Distancia a pie",km(r.distance.walkingMeters));metric(facts,"Coordenadas GPS",r.location.coordinates?.join(", "));el("small",r.location.precision||"Precisión no indicada",location);const actions=el("div",null,location,"cu-actions");link(actions,"Google Maps",r.location.mapsUrl);link(actions,r.location.streetView?.kind==="interior_scene_exterior_reference"?"Street View exterior":"Street View",r.location.streetView?.url);link(actions,r.location.streetView?.interiorTour?.label||"Recorrido 360 interior",r.location.streetView?.interiorTour?.url);link(actions,"Guía interior",r.location.interiorGuide);link(actions,"Ruta a pie",r.distance.walkingRouteUrl);if(r.location.streetView?.scope)el("small",r.location.streetView.scope,location);if(r.location.streetView?.url&&!r.location.streetView.verified)el("small","Panorama y encuadre no comprobados.",location);
 const v=section(right,"Viabilidad de la fotografía");el("p",r.access?.description||r.access?.public||"Acceso pendiente de confirmar",v);if(r.access?.hours)el("p",r.access.hours,v);if(r.access?.cost)el("p",r.access.cost,v);el("p",r.disposition?.instruction||r.exceptions?.practicalDecision?.instruction||"Consultar restricciones antes de decidir.",v);el("small","Certificación técnica: "+(r.certification==="pending"?"Pendiente":asText(r.certification)),v);
 const sources=section(right,"Fuentes");for(const u of r.sourceLinks){link(sources,new URL(u).hostname,u)}if(r.sourcePath){const a=el("a","Expediente documental completo",sources,"cu-link");a.href=r.sourcePath;a.target="_blank";a.rel="noopener noreferrer"}
 const personal=section(right,"Mi decisión");personal.dataset.cinePreference=r.id;
 function refreshPreference(){
  if(!personal.isConnected)return;while(personal.children.length>1)personal.lastChild.remove();
  const svc=window.europaCinePreferences,s=svc?.state()||{},choice=s.values?.[r.id]?.choice;
  const labels={yes:"Quiero",maybe:"Tal vez",no:"No quiero"};
  el("p",s.authenticated?(s.displayName||"Mi cuenta"):"Iniciá sesión con Google desde el menú de cuenta.",personal);
  const message=el("p",s.error||(!s.authenticated?"Solo consulta":!s.connected?"Sin conexión":!s.loaded?"Cargando preferencias…":s.busy?.includes(r.id)?"Guardando…":choice?"Mi selección: "+labels[choice]:"Sin decidir"),personal);message.setAttribute("role","status");
  const row=el("div",null,personal,"cu-actions");
  for(const [key,label] of Object.entries(labels)){const b=btn(row,label,async()=>{try{await svc.save(r.id,key)}catch(e){if(message.isConnected)message.textContent=e.message}});b.disabled=!s.authenticated||!s.connected||!s.loaded||!!s.error||s.busy?.includes(r.id);b.setAttribute("aria-pressed",String(choice===key));}
 }
 personal.refreshPreference=refreshPreference;refreshPreference();
 details(parent,"Ficha técnica completa · todos los campos",r);
}
async function route(){
 if(!routes.has(location.hash)){generation++;return}
 const gen=++generation,root=document.getElementById("app");root.replaceChildren();const p=el("section",null,root,"cu-page");el("p","Cargando catálogo cinematográfico…",p);
 let all;try{all=await europaCineModel.load()}catch(e){if(gen===generation){p.replaceChildren();el("p","No se pudo cargar el inventario: "+e.message,p);btn(p,"Reintentar",route)}return}if(gen!==generation||!routes.has(location.hash))return;
 await loadPreviewIndex();if(gen!==generation||!routes.has(location.hash))return;externalPreview=sessionPreview();
 p.replaceChildren();const bar=el("div",null,p,"cu-top");el("a","← Inicio",bar).href="#inicio";el("strong","Cine · "+all.length+" escenas",bar);el("small","V0.7.71d · Street View Cine",bar);
 el("a","Planificación familiar",bar,"cu-link").href="#cine-familia";
 if(window.europaCineOpenScene){selected=window.europaCineOpenScene;delete window.europaCineOpenScene;search="";day=all.find(x=>x.id===selected)?.planningDay===99?"99":"";country="";origin="";multimedia="";proximityColor="";tab="summary";}
 const filters=el("div",null,p,"cu-filters"),q=el("input",null,filters);q.type="search";q.placeholder="Película, escena o lugar";q.value=search;q.setAttribute("aria-label","Buscar escena");
 function select(label,values,value,change){const s=el("select",null,filters);s.setAttribute("aria-label",label);const a=el("option",label,s);a.value="";for(const [v,l] of values){const o=el("option",l,s);o.value=v}s.value=value;s.onchange=()=>{change(s.value);render()};return s}
 select("Todos los días del viaje",[...new Set(all.map(x=>x.planningDay))].map(x=>[String(x),x===99?"Día 99 — Reserva cinematográfica":"Día "+x]),day,v=>day=v);
 select("Todos los países",[...new Map(all.map(x=>[x.country,x.countryLabel]))],country,v=>country=v);
 select("Todos los orígenes",[...new Set(all.map(x=>x.origin))].map(x=>[x,x]),origin,v=>origin=v);
 const has=(x,k)=>x.media[k].some(a=>referenceAllowed(x,a));
 const mediaMatch=x=>!multimedia||(multimedia==="photo"&&(has(x,"A")||has(x,"B")))||(multimedia==="no-photo"&&!has(x,"A")&&!has(x,"B"))||(multimedia==="no-a"&&!has(x,"A"))||(multimedia==="no-b"&&!has(x,"B"))||(multimedia==="video"&&has(x,"V"))||(multimedia==="no-video"&&!has(x,"V"))||(multimedia==="all"&&["A","B","V"].every(k=>has(x,k)));
 select("Todos los recursos",[["photo","Con alguna foto"],["no-photo","Sin fotografías"],["no-a","Sin fotograma A"],["no-b","Sin foto B"],["video","Con video"],["no-video","Sin video"],["all","Con A, B y video"]],multimedia,v=>multimedia=v);
 select("Todos los colores", [["green","🟢 Verde · menos de 250 m"],["amber","🟠 Ámbar · de 250 a menos de 500 m"],["normal","⚪ Normal · 500 m o más / sin distancia"]],proximityColor,v=>proximityColor=v);
 const previewPanel=el("div",null,p,"cu-actions cu-external-preview");
 const previewButton=btn(previewPanel,externalPreview?"Ocultar vistas externas":"Mostrar fotos externas aquí",()=>{externalPreview=!externalPreview;try{sessionStorage.setItem("europa.cine.externalPreview",externalPreview?"yes":"no")}catch{}previewButton.textContent=externalPreview?"Ocultar vistas externas":"Mostrar fotos externas aquí";previewButton.setAttribute("aria-pressed",String(externalPreview));render()});
 previewButton.disabled=!previewReady;previewButton.setAttribute("aria-pressed",String(externalPreview));
 el("small",previewReady?"Vista personal opcional: carga desde los sitios originales, sin copiar archivos. Si la fuente bloquea la imagen, usá el enlace.":"Índice de vistas externas no disponible; conservamos los enlaces.",previewPanel);
 const stats=el("small",null,p,"cu-media-stats");
 stats.textContent="Referencias habilitadas: "+all.filter(x=>has(x,"A")||has(x,"B")).length+" escenas con foto · "+all.filter(x=>has(x,"V")).length+" con video. Accesibilidad y aprobación no equivalentes.";

 const chooser=el("select",null,p,"cu-chooser");chooser.setAttribute("aria-label","Elegir escena");const body=el("div",null,p);
 function render(){const term=search.trim().toLocaleLowerCase("es");const rows=all.filter(x=>(day?String(x.planningDay)===day:x.planningDay!==99)&&(!country||x.country===country)&&(!origin||x.origin===origin)&&mediaMatch(x)&&(!proximityColor||sceneColor(x)===proximityColor)&&(!term||[x.id,x.production,x.scene,x.location.address].join(" ").toLocaleLowerCase("es").includes(term)));chooser.replaceChildren();for(const x of rows){const o=el("option", "D"+x.planningDay+" · "+x.production+" · "+(x.location.address||x.id),chooser);o.value=x.id}if(!rows.length){body.replaceChildren();el("p","No hay escenas con estos filtros.",body);return}if(!rows.some(x=>x.id===selected))selected=rows[0].id;chooser.value=selected;drawScene(body,rows.find(x=>x.id===selected),rows,render)}
 q.oninput=()=>{search=q.value;render()};chooser.onchange=()=>{selected=chooser.value;tab="summary";render()};render();
}
window.addEventListener("hashchange",route);
window.addEventListener("europa-cine-preferences",()=>document.querySelector("[data-cine-preference]")?.refreshPreference?.());
})();
