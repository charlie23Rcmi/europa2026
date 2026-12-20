/* V0.7.73a — read-only cinematographic photo gallery; canonical catalog, no duplicated data. */
(function(root){
"use strict";
const fold=v=>String(v??"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLocaleLowerCase("es").trim();
const list=v=>Array.isArray(v)?v:v&&typeof v==="object"?[v]:[];
const igPattern=/^https:\/\/www\.instagram\.com\/p\/[A-Za-z0-9_-]+\/$/;
const cmp=(a,b)=>String(a).localeCompare(String(b),"es",{sensitivity:"base",numeric:true});
function allowed(r,a){
 if(r.withdrawn||r.exceptions?.displaySuppression||!a.url)return false;
 const state=[a.status,a.approval,a.approvalStatus,a.directorApproval?.status,r.approval?.[a.id]].filter(v=>typeof v==="string").join(" ");
 return !/reject|rechaz|suppress|withdraw|not proposed|not authorized|unrelated|no display/i.test(state);
}
function licensed(a){
 return a.redistributionAuthorized===true||(/^CC BY(-SA)? (2\.0|3\.0|4\.0)$/.test(a.license||"")&&a.author&&root.europaCineModel.url(a.source||a.sourcePageUrl));
}
function entries(rows,previews=new Set()){
 const result=[];
 for(const r of rows){
  const place=r.location.address||"Ubicación pendiente";
  for(const role of ["A","B"]){
   const seen=new Set();
   list(r.media[role]).forEach((a,index)=>{
    if(!allowed(r,a)||seen.has(a.url))return;seen.add(a.url);
    const blocked=/unrelated|no display|not authorized|protected/i.test([a.status,a.match,a.verification].filter(v=>typeof v==="string").join(" "));
    const instagram=a.embedType==="instagram"&&igPattern.test(a.url);
    const direct=!instagram&&!blocked&&(licensed(a)||previews.has(a.url));
    result.push({key:r.id+":"+role+":"+index,row:r,asset:a,role,day:r.displayDay,place,placeKey:fold(place),instagram,direct:!!direct});
   });
  }
 }
 return result.sort((a,b)=>a.day-b.day||cmp(a.place,b.place)||cmp(a.row.production,b.row.production)||(a.row.year||0)-(b.row.year||0)||cmp(a.row.id,b.row.id)||cmp(a.role,b.role)||a.key.localeCompare(b.key,"en",{numeric:true}));
}
function matches(item,filters){
 const {day="",place="",role="",search=""}=filters;
 const words=fold(search).split(/\s+/).filter(Boolean);
 const content=fold([item.row.production,item.row.year,item.row.scene,item.place,item.row.id,item.row.countryLabel].join(" "));
 return (day?String(item.day)===String(day):item.day!==99)&&(!place||item.placeKey===place)&&(!role||item.role===role)&&words.every(w=>content.includes(w));
}
root.europaCineSpots=Object.freeze({entries,matches});
if(typeof window==="undefined"||typeof document==="undefined")return;
let generation=0,rememberDay="";
const el=(tag,value,parent,cls)=>{const n=document.createElement(tag);if(value!==null&&value!==undefined)n.textContent=String(value);if(cls)n.className=cls;if(parent)parent.append(n);return n};
const button=(p,label,fn,cls)=>{const b=el("button",label,p,cls);b.type="button";b.onclick=fn;return b};
const link=(p,label,url)=>{const u=root.europaCineModel.url(url);if(!u)return null;const a=el("a",label,p);a.href=u;a.target="_blank";a.rel="noopener noreferrer";return a};
const titleDay=d=>d===99?"Día 99 — Reserva":d===3.5?"Día 03.5 — Complementario":"Día "+String(d).padStart(2,"0");
const roleLabel=r=>r==="A"?"Foto A · Fotograma":"Foto B · Lugar real";
function options(select,values,all){
 select.replaceChildren();el("option",all,select).value="";for(const [v,t] of values)el("option",t,select).value=v;
}
function openCine(id){
 root.europaCineOpenScene=id;location.hash="#cine-gaming";
}
let previewRequest;
function getPreviews(){
 if(!previewRequest)previewRequest=fetch("data/cine-external-preview.json?v=0773a",{cache:"no-store"}).then(r=>{if(!r.ok)throw Error("HTTP "+r.status);return r.json()}).then(data=>new Set((data.urls||[]).map(root.europaCineModel.url).filter(Boolean))).catch(()=>{previewRequest=null;return new Set()});
 return previewRequest;
}
async function route(){
 const token=++generation;if(location.hash!=="#cine-spots")return;
 const app=document.getElementById("app");app.replaceChildren();
 const page=el("section",null,app,"psg cs-page");page.dataset.cineSpots="true";
 document.title="Cine Spots | Europa 2026";
 const top=el("nav",null,page,"cs-top");const home=el("a","← Inicio",top);home.href="#inicio";const cine=el("a","Cine · fichas",top);cine.href="#cine-gaming";
 const hero=el("section",null,page,"psg-hero");el("h1","Cine Spots",hero);el("p","Fotogramas y lugares reales de tu viaje, ordenados por día y ubicación.",hero);const stats=el("div",null,hero,"psg-stats");
 const status=el("p","Cargando galería cinematográfica…",page,"cs-status");status.setAttribute("role","status");status.setAttribute("aria-live","polite");
 let rows,all;try{const result=await Promise.all([root.europaCineModel.load(),getPreviews()]);rows=result[0];all=entries(rows,result[1])}catch(e){if(token===generation&&page.isConnected){status.textContent="No se pudo cargar el catálogo de Cine.";button(page,"Reintentar",route)}return}
 if(token!==generation||location.hash!=="#cine-spots"||!page.isConnected)return;
 const active=all.filter(x=>x.day!==99),scopeRows=rows.filter(r=>r.displayDay!==99);
 for(const [n,label] of [[scopeRows.length,"Escenas del viaje"],[active.length,"Referencias A/B"],[active.filter(x=>x.instagram).length,"Fotos en Instagram"]]){const box=el("div",null,stats);el("strong",n,box);el("small",label,box)}
 const filters=el("div",null,page,"cs-filters");
 function field(label,tag){const box=el("label",label,filters);return el(tag,null,box)}
 const q=field("Película o lugar","input");q.type="search";q.placeholder="Batman, Westminster…";q.setAttribute("aria-label","Buscar película o lugar");
 const places=field("Ubicación","select");places.setAttribute("aria-label","Filtrar ubicación");
 const role=field("Tipo de foto","select");role.setAttribute("aria-label","Tipo de foto");options(role,[["A","Foto A · Fotograma"],["B","Foto B · Lugar real"]],"Todas las fotos");
 const days=el("div",null,page,"psg-days cs-days");days.setAttribute("aria-label","Días de Cine Spots");
 const dayValues=[...new Set(rows.map(r=>r.displayDay))].sort((a,b)=>a-b);
 let selected=dayValues.some(d=>String(d)===rememberDay)?rememberDay:"",limit=30,visible=[],shown=0,lastTrigger=null;
 for(const [v,label] of [["","Todos"],...dayValues.map(d=>[String(d),d===99?"D99 · Reserva":d===3.5?"D03.5":"D"+String(d).padStart(2,"0")])]){
  const b=button(days,label,()=>{selected=v;rememberDay=v;updatePlaces();render(true)});b.dataset.day=v;b.setAttribute("aria-pressed",String(selected===v));b.setAttribute("aria-label",v?titleDay(Number(v)):"Todos los días del viaje");
 }
 page.append(status);
 const gallery=el("div",null,page,"cs-gallery");const more=button(page,"Mostrar más fotografías",()=>{limit+=30;render(false)},"cs-more");
 const missing=el("details",null,page,"psg-notes cs-missing");const ms=el("summary",null,missing);const ml=el("div",null,missing,"cs-missing-list");
 const dialog=el("dialog",null,page,"cs-dialog");dialog.setAttribute("aria-labelledby","cs-detail-title");
 const head=el("div",null,dialog,"psg-dialog-head");const detailTitle=el("strong",null,head);detailTitle.id="cs-detail-title";const close=button(head,"×",()=>dialog.close());close.setAttribute("aria-label","Cerrar fotografía");
 const body=el("div",null,dialog,"cs-detail-body");
 dialog.addEventListener("close",()=>{body.replaceChildren();if(lastTrigger?.isConnected)lastTrigger.focus();else q.focus()});
 function updatePlaces(){
  const scope=all.filter(x=>selected?String(x.day)===selected:x.day!==99);
  const items=[...new Map(scope.map(x=>[x.placeKey,x.place])).entries()].sort((a,b)=>cmp(a[1],b[1]));
  options(places,items,"Todas las ubicaciones");
  for(const b of days.querySelectorAll("button"))b.setAttribute("aria-pressed",String(b.dataset.day===selected));
 }
 function image(parent,item,large=false){
  const frame=el("div",null,parent,large?"cs-full-frame":"cs-frame");
  const im=el("img",null,frame);im.alt=item.row.production+" · "+roleLabel(item.role);im.loading=large?"eager":"lazy";im.decoding="async";im.referrerPolicy="no-referrer";
  const fallback=el("span","Imagen no disponible · consultar referencia",frame,"cs-fallback");fallback.hidden=true;
  im.onerror=()=>{im.hidden=true;fallback.hidden=false};
  im.src=item.asset.url;return frame;
 }
 function detail(item,trigger){
  lastTrigger=trigger;body.replaceChildren();const r=item.row,a=item.asset;
  detailTitle.textContent=r.production+(r.year?" ("+r.year+")":"");
  el("p",titleDay(item.day)+" · "+item.place,body,"cs-detail-meta");
  el("strong",roleLabel(item.role),body);
  if(item.instagram){
   const frame=el("iframe",null,body,"psg-ig-frame");frame.title="Foto de "+r.production+" en Instagram";frame.loading="lazy";frame.referrerPolicy="strict-origin-when-cross-origin";frame.src=a.url+"embed/";
  }else if(item.direct)image(body,item,true);
  else el("p","Vista directa no habilitada. Abrí la referencia original.",body,"cs-external");
  el("p",r.scene||"",body);
  if(r.timestamp?.value)el("p","Minuto de referencia: "+r.timestamp.value,body);
  if(a.author||a.license)el("small",[a.author,a.license].filter(Boolean).join(" · "),body);
  const actions=el("div",null,body,"cs-actions");
  link(actions,item.instagram?"Abrir en Instagram":"Abrir imagen original",a.url);
  if(a.source&&a.source!==a.url)link(actions,"Fuente",a.source);
  link(actions,"Google Maps",r.location.mapsUrl);
  button(actions,"Abrir ficha de Cine",()=>{dialog.close();openCine(r.id)});
  dialog.showModal();close.focus();
 }
 function card(grid,item){
  const r=item.row;const b=button(grid,null,()=>detail(item,b),"cs-card");b.dataset.scene=item.row.id;b.dataset.role=item.role;
  b.setAttribute("aria-label",r.production+" · "+roleLabel(item.role)+" · "+item.place);
  if(item.direct)image(b,item);
  else{
   const placeholder=el("div",null,b,"cs-frame cs-reference");
   el("span",item.instagram?"Instagram":"Referencia externa",placeholder);
   el("strong",item.instagram?"Ver foto":"Abrir referencia",placeholder);
  }
  const caption=el("div",null,b,"cs-caption");
  el("strong",r.production+(r.year?" ("+r.year+")":""),caption);
  el("small",roleLabel(item.role),caption);
  if(r.scene)el("small",r.scene,caption,"cs-scene-description");
  return b;
 }
 let sections=new Map(),locations=new Map();
 function append(item){
  let daySection=sections.get(item.day);if(!daySection){daySection=el("section",null,gallery,"cs-day-section");daySection.dataset.day=String(item.day);el("h2",titleDay(item.day),daySection);sections.set(item.day,daySection)}
  const key=item.day+"|"+item.placeKey;let grid=locations.get(key);if(!grid){const section=el("section",null,daySection,"cs-location");el("h3",item.place,section);grid=el("div",null,section,"cs-grid");locations.set(key,grid)}card(grid,item);
 }
 function render(reset){
  if(reset){
   limit=30;shown=0;sections.clear();locations.clear();gallery.replaceChildren();
   visible=all.filter(item=>matches(item,{day:selected,place:places.value,role:role.value,search:q.value}));
  }
  for(const item of visible.slice(shown,limit))append(item);
  shown=Math.min(limit,visible.length);more.hidden=shown>=visible.length;
  status.textContent=visible.length?shown+" de "+visible.length+" referencias fotográficas":"No hay fotografías con estos filtros.";
  if(reset){
   const scope=rows.filter(r=>selected?String(r.displayDay)===selected:r.displayDay!==99);
   const withPhoto=new Set(all.map(x=>x.row.id));
   const unavailable=scope.filter(r=>!withPhoto.has(r.id));
   missing.hidden=!!(q.value||places.value||role.value)||!unavailable.length;ml.replaceChildren();missing.open=false;
   ms.textContent="Escenas sin foto disponible ("+unavailable.length+")";
   for(const r of unavailable){const a=el("a",r.production+" · "+(r.location.address||"Ubicación pendiente"),ml);a.href="#cine-gaming";a.onclick=()=>{root.europaCineOpenScene=r.id}}
  }
 }
 q.oninput=()=>render(true);places.onchange=role.onchange=()=>render(true);
 updatePlaces();render(true);page.dataset.galleryReady="true";
}
window.addEventListener("hashchange",route);
})(globalThis);
