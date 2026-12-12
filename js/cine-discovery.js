/* Europa 2026 — Cine de Acción V0.7.54w */
(function discoveryModule(env){
const {doc,loc,fetcher,win}=env;let generation=0;
const statusLabels={research_complete_candidate:"Oportunidad prioritaria",reserve_verified_research:"Reserva · evidencia esencial",reserve_unresolved_evidence:"Reserva · evidencia insuficiente",closed_homage_not_filming:"Homenaje · no es rodaje"};
const order=Object.keys(statusLabels);
function e(tag,text,parent,cls){const n=doc.createElement(tag);if(text!=null)n.textContent=String(text);if(cls)n.className=cls;if(parent)parent.append(n);return n}
function link(p,label,url){if(!url)return;try{const u=new URL(url);if(u.protocol!=="https:")return;const a=e("a",label,p,"ox-btn");a.href=u.href;a.target="_blank";a.rel="noopener noreferrer";return a}catch{}}
const get=async path=>{const r=await fetcher(path,{cache:"no-cache"});if(!r.ok)throw Error("HTTP "+r.status);return r.json()};
const isDocPath=(p,id)=>typeof p==="string"&&/^research\/cinema\/discovery\/[A-Za-z0-9_-]+\/DISC-[A-Z0-9-]+\.json$/.test(p)&&p.endsWith("/"+id+".json");
const isVideo=u=>/youtube\.com|youtu\.be|tiktok\.com|vimeo\.com|dailymotion\.com|clip\.cafe/i.test(u);
const unique=a=>[...new Set(a.filter(x=>typeof x==="string"&&x))];
function renderCard(parent,x,d,m){
 const panel=e("section",null,parent,"ci-panel ox-scene discovery-record");panel.dataset.sceneId=x.id;
 const h=e("div",null,panel,"ox-head");const poster=e("div",null,h,"ox-poster");e("span","🎬",poster);
 if(d.poster?.url&&m.approvedImageUrls.includes(d.poster.url))link(poster,"Cartel original",d.poster.url);
 const title=e("div",null,h);e("h2",x.locationLabel,title);e("small",d.production+" · "+(d.year||"Año pendiente")+" · "+x.id,title);
 e("small",statusLabels[x.disposition]+" · validación del director pendiente",title,x.disposition===order[0]?"ci-ok":"ci-note");
 e("p",d.sceneDescription,panel);
 if(x.consolidatedAudit?.note)e("p",x.consolidatedAudit.note,panel,"ci-note");
 const pair=e("div",null,panel,"ox-pair");
 function photo(p,asset,label){e("strong",label,p);if(asset?.url&&m.approvedImageUrls.includes(asset.url)){const frame=e("div",null,p,"ox-frame");const im=e("img",null,frame);im.alt=label;im.loading="lazy";im.referrerPolicy="no-referrer";im.onerror=()=>{im.remove();e("span","Vista previa no disponible",frame,"ox-fail")};im.src=asset.url;link(p,"Imagen original",asset.url)}else{e("p","Sin imagen aprobada disponible",p,"ci-note");}if(asset?.source&&!isVideo(asset.source))link(p,"Fuente registrada",asset.source);if(asset?.captureNumbers)e("small","Capturas de referencia: "+asset.captureNumbers,p)}
 photo(e("div",null,pair,"ci-photo"),d.primaryFilmStill,"A · Fotograma original");photo(e("div",null,pair,"ci-photo"),d.realPhotos?.[0],"B · Lugar real");
 const v=e("div",null,panel,"ox-video");e("h3","🎬 Referencias audiovisuales",v);
 if(d.videoEvidence?.url&&m.approvedVideoUrls.includes(d.videoEvidence.url))link(v,"▶ Ver video original",d.videoEvidence.url);else e("p",d.productionEvidence?"Material de rodaje pendiente de validación audiovisual.":"Sin video aprobado disponible; usa la referencia temporal.",v,"ci-note");
 const t=e("div",null,panel,"ox-time");e("strong","Minuto de película · referencia de búsqueda",t);
 const time=x.consolidatedAudit?.temporalReference??null;
 e("small",time?time+(time.startsWith("~")?" · aproximado":" · publicado, reproducción no comprobada"):d.productionEvidence?"No aplica: película inédita":"Pendiente de confirmar / no aplica",t);
 if(time&&d.filmTimestamp?.source&&!isVideo(d.filmTimestamp.source))link(t,"Fuente temporal",d.filmTimestamp.source);
 const geo=e("div",null,panel,"ox-loc");e("h3","📍 Cómo replicar",geo);
 e("small","Día "+String(d.day||3).padStart(2,"0")+" · oportunidad propuesta, no parada garantizada",geo);
 if(d.photoOpportunity?.instructions)e("p",d.photoOpportunity.instructions,geo);
 const conflict=x.disposition===order[2]||x.disposition===order[3];
 const coords=d.location?.coordinates;
 if(Array.isArray(coords)&&coords.length===2&&coords.every(Number.isFinite)){
 e("small","GPS "+(conflict?"provisional / no certificado":"del lugar, no de cámara")+": "+coords.join(", "),geo);
 link(geo,conflict?"Mapa de contexto (no punto confirmado)":"📍 Llegar a la locación",d.location.mapsUrl);
 link(geo,"Street View de referencia (sin verificar)",d.location.streetView?.url);
 if(d.location.source&&!isVideo(d.location.source))link(geo,"Fuente del GPS",d.location.source);
 }else e("p","Sin GPS confirmado",geo,"ci-note");
 if(Number.isFinite(d.distance?.straightLineMeters))e("small",d.distance.straightLineMeters.toLocaleString("es")+" m aprox. en línea recta desde "+d.distance.origin+" · no ruta a pie"+(conflict?" · referencia provisional":""),geo);
 if(Number.isFinite(d.distance?.historicalLancasterRoadReferenceMeters))e("small",d.distance.historicalLancasterRoadReferenceMeters.toLocaleString("es")+" m desde Lancaster Road · referencia histórica, no parada confirmada",geo);
 if(d.productionEvidence){const p=e("details",null,panel);e("summary","Evidencia de rodaje",p);e("p","Película inédita; no se garantiza que la secuencia aparezca en el montaje final ni que haya rodaje durante el viaje.",p);if(d.productionEvidence.dates?.length)e("small","Fechas documentadas (reportadas o programadas según estado): "+d.productionEvidence.dates.join(", "),p);}
 const sources=e("details",null,panel);e("summary","Fuentes y limitaciones",sources);
 for(const u of unique(d.sourceUrls||[]).filter(u=>!isVideo(u))){try{link(sources,new URL(u).hostname,u)}catch{}}
 e("p","Acceso y posición de cámara no certificados. Respeta las áreas públicas y las restricciones locales.",sources);
 e("p","Control documental preliminar; certificación técnica y visual pendientes.",sources);
}
async function render(){
 const gen=++generation;if(loc.hash!=="#cine-accion")return;const root=doc.getElementById("app");root.replaceChildren();
 const page=e("section",null,root,"ci-audit ox-cine");const back=e("a","← Inicio",page,"tripback");back.href="#inicio";
 const hero=e("section",null,page,"ci-panel");e("small","EUROPA 2026 · ALFRED CINE DISCOVERY · V0.7.54w",hero);e("h1","🎬 Cine de Acción",hero);e("p","Locaciones cinematográficas de nuestras películas favoritas.",hero);const status=e("p","Cargando investigaciones…",hero,"ci-note");status.setAttribute("role","status");
 doc.title="Cine de Acción | Europa 2026";const active=()=>gen===generation&&loc.hash==="#cine-accion";
 try{
 const m=await get("data/cine-discovery-publicacion.json");const idx=await get(m.indexPath);if(!active())return;
 const allowed=new Set(m.records);const seen=new Set();
 const selected=idx.records.filter(x=>allowed.has(x.id)&&order.includes(x.disposition)&&x.consolidatedAudit&&!seen.has(x.id)&&seen.add(x.id));
 const results=await Promise.all(selected.map(async x=>{try{if(!isDocPath(x.documentPath,x.id))throw Error("Ruta inválida");const d=await get(x.documentPath);if(d.sceneId!==x.id||d.production!==x.production)throw Error("ID no coincide");return{x,d}}catch{return{x,d:null}}}));
 if(!active())return;
 const good=results.filter(y=>y.d),missing=m.records.length-good.length;
 const counts=order.map(s=>good.filter(y=>y.x.disposition===s).length);
 status.textContent=good.length+" referencias · "+counts[0]+" prioritarias · "+(counts[1]+counts[2])+" reservas · "+counts[3]+" homenaje(s)"+(missing?" · "+missing+" no disponibles":"");
 e("small","Previsualización para revisión familiar. No equivale a certificación técnica ni aprobación individual.",hero);
 const nav=e("div",null,hero,"ox-actions");
 for(const [i,g] of m.groups.entries()){
 const items=good.filter(y=>g.productions.includes(y.x.production));if(!items.length)continue;
 const group=e("details",null,page,"ci-panel ox-day");group.open=i===0;e("summary",g.title+" · "+items.length+" referencias",group);
 const button=e("button",g.title,nav,"ox-btn");button.type="button";button.onclick=()=>{group.open=true;group.scrollIntoView({behavior:"smooth",block:"start"})};
 for(const production of g.productions){const records=items.filter(y=>y.x.production===production);if(!records.length)continue;
 const p=e("details",null,group,"ci-panel");p.open=true;e("summary",production+" · "+records.length,p);
 for(const state of order){const subset=records.filter(y=>y.x.disposition===state).sort((a,b)=>(a.d.distance?.straightLineMeters??Infinity)-(b.d.distance?.straightLineMeters??Infinity));if(!subset.length)continue;
 const section=e("details",null,p,"ci-panel");section.open=state===order[0];e("summary",statusLabels[state]+" ("+subset.length+")",section);
 for(const y of subset)renderCard(section,y.x,y.d,m);
 }}
 }
 if(missing)e("p","No se cargaron todas las referencias autorizadas. Vuelve a abrir el módulo para reintentar.",page,"ci-note");
 }catch(err){if(active())status.textContent="No fue posible cargar las investigaciones. Vuelve a abrir el módulo para reintentar."}
}
win.addEventListener("hashchange",render);return render();
})({doc:document,loc:location,fetcher:fetch.bind(window),win:window});
