/* Ruta Cine Spots — isolated, read-only catalogue references and independent local progress. */
(function(root){
"use strict";
const HASH="#ruta-cine-spots", KEY="europa2026.ruta-cine-spots.d03.v1";
const el=(tag,text,parent,cls)=>{const n=document.createElement(tag);if(text!=null)n.textContent=String(text);if(cls)n.className=cls;if(parent)parent.append(n);return n};
const btn=(p,label,fn,cls)=>{const b=el("button",label,p,cls);b.type="button";b.addEventListener("click",fn);return b};
const link=(p,label,url,cls)=>{const a=el("a",label,p,cls);a.href=url;a.target="_blank";a.rel="noopener noreferrer";return a};
const safe=v=>root.europaCineModel.url(v);
const pair=p=>p.coords.join(",");
const number=i=>String(i+1).padStart(2,"0");
function maps(stage,seg){
 const points=seg.stops.map(i=>stage.points[i]), mode=seg.mode||stage.mode;
 const q=new URLSearchParams({api:"1",origin:pair(points[0]),destination:pair(points.at(-1)),travelmode:mode==="metro"?"transit":"walking"});
 // Transit URLs omit unsupported waypoints; the explicit line instructions remain on the card.
 if(mode!=="metro"&&points.length>2)q.set("waypoints",points.slice(1,-1).map(pair).join("|"));
 return "https://www.google.com/maps/dir/?"+q;
}
function spotMap(p){return "https://www.google.com/maps/search/?"+new URLSearchParams({api:"1",query:pair(p)})}
function embed(url){
 try{const u=new URL(url);
 if(u.hostname==="www.instagram.com"&&/^\/(p|reel)\/[\w-]+\/$/.test(u.pathname))return u.origin+u.pathname+"embed/";
 if(u.hostname==="www.youtube.com"&&u.pathname==="/watch"&&/^[\w-]{11}$/.test(u.searchParams.get("v")||""))return "https://www.youtube-nocookie.com/embed/"+u.searchParams.get("v");
 }catch{}return null
}
function candidates(row,entries,config){
 const result=entries.filter(x=>x.row.id===row.id&&(x.instagram||x.direct)).sort((a,b)=>a.role.localeCompare(b.role)||Number(b.instagram)-Number(a.instagram));
 const media=result.map(x=>({role:x.role,url:x.asset.url,source:safe(x.asset.source||x.asset.sourcePageUrl)||x.asset.url,author:x.asset.author||x.asset.credit,license:x.asset.license,instagram:x.instagram}));
 const f=config.fallbacks[row.id];if(f)media.push({...f,role:"context"});
 return media;
}
function newState(){return {stage:"albert",scenes:{},segments:{}}}
let state=newState(),persistent=true,generation=0,map=null,request;
try{const v=JSON.parse(localStorage.getItem(KEY)||"null");if(v&&typeof v==="object"){state.stage=typeof v.stage==="string"?v.stage:"albert";for(const k of ["scenes","segments"])if(v[k]&&typeof v[k]==="object")state[k]=Object.fromEntries(Object.entries(v[k]).filter(([,v])=>v===true))}}catch{persistent=false}
function save(){try{localStorage.setItem(KEY,JSON.stringify(state));persistent=true}catch{persistent=false}}
function getData(){
 if(!request)request=Promise.all([fetch("data/ruta-cine-spots.json?v=0774",{cache:"no-cache"}).then(r=>{if(!r.ok)throw Error("Ruta no disponible");return r.json()}),root.europaCineModel.load(),fetch("data/cine-external-preview.json?v=0773a",{cache:"no-cache"}).then(r=>r.ok?r.json():{urls:[]}).catch(()=>({urls:[]}))]).then(([config,rows,preview])=>{
 if(config.schemaVersion!==1||!Array.isArray(config.stages))throw Error("Ruta incompatible");
 const byId=new Map(rows.map(r=>[r.id,r]));const ids=config.stages.flatMap(s=>s.points.flatMap(p=>p.scenes));
 if(new Set(ids).size!==ids.length||ids.some(id=>!byId.has(id)))throw Error("Referencias de la ruta incompletas");
 const entries=root.europaCineSpots.entries(rows,new Set([...(preview.urls||[]),...config.additionalPreviews].map(safe).filter(Boolean)));
 return {config,byId,entries,ids};
 }).catch(e=>{request=null;throw e});
 return request;
}
function frame(parent,url,title){const f=el("iframe",null,parent);f.src=url;f.title=title;f.loading="lazy";f.referrerPolicy="strict-origin-when-cross-origin";f.allow="encrypted-media; picture-in-picture; fullscreen";f.allowFullscreen=true;return f}
function showMedia(card,row,items,point){
 const area=el("div",null,card,"rc-media");let idx=0;
 function draw(){
  area.replaceChildren();const item=items[idx];
  if(!item){const placeholder=el("div","Imagen no disponible en este dispositivo",area,"rc-no-image");link(placeholder,"Ver ubicación en Google Maps",spotMap(point));return}
  const label=item.role==="A"?"Foto A · Escena":item.role==="B"?"Foto B · Lugar real":"Foto contextual · Lugar real";
  el("span",label,area,"rc-media-label");
  if(item.instagram){
   frame(area,embed(item.url),"Foto de Instagram · "+row.production).className="rc-instagram";
  }else{
   const im=el("img",null,area);im.alt=label+" — "+row.production;im.loading="lazy";im.decoding="async";im.referrerPolicy="no-referrer";im.onerror=()=>{idx++;draw()};im.src=item.url;
  }
  const source=el("div",null,area,"rc-source");link(source,item.instagram?"Abrir foto en Instagram":"Fuente de la foto",item.source);
  if(item.author||item.license)el("small",[item.author,item.license].filter(Boolean).join(" · "),source);
  if(items.length>1)btn(source,idx===0?"Ver alternativa de foto":"Siguiente foto / volver a escena",()=>{idx=(idx+1)%items.length;draw()},"rc-plain");
  else if(item.instagram)link(source,"Ver lugar",spotMap(point));
 }
 draw();
}
function video(card,row){
 if(row.withdrawn||row.exceptions?.displaySuppression)return;
 const videos=(row.media.V||[]).filter(v=>v.url&&!/reject|rechaz|suppress|withdraw|not authorized|no display/i.test([v.status,v.approvalStatus].filter(Boolean).join(" ")));
 if(!videos.length)return;
 const list=[...new Map(videos.map(v=>[v.url,v])).values()].sort((a,b)=>Number(b.url.includes("instagram.com"))-Number(a.url.includes("instagram.com"))||Number(!!embed(b.url))-Number(!!embed(a.url)));
 const box=el("div",null,card,"rc-video");
 list.forEach((v,i)=>{const url=embed(v.url),label=i===0?"Ver video":"Video "+(i+1);
 if(!url){link(box,label+" · fuente",v.url);return}
 const wrap=el("div",null,box,"rc-video-item");const control=btn(wrap,label+" ▶",()=>{const open=control.getAttribute("aria-expanded")==="true";player.replaceChildren();control.setAttribute("aria-expanded",String(!open));control.textContent=open?label+" ▶":"Ocultar video";if(!open)frame(player,url,row.production+" · video")});control.setAttribute("aria-expanded","false");
 link(wrap,"Abrir original",v.url);const player=el("div",null,wrap,"rc-player");
 });
}
function mapStage(parent,stage){
 const title=el("div",null,parent,"rc-map-head");el("h2","Mapa del recorrido",title);
 const mapNode=el("div",null,parent,"rc-map");mapNode.setAttribute("aria-label","Mapa de "+stage.name);
 const legend=el("p",stage.mode==="walk"?"Línea azul: recorrido a pie · números: paradas":stage.mode==="metro"?"Línea discontinua: esquema de conexiones en metro, no trazado literal.":"Azul: a pie · discontinuo: esquema de metro, no trazado literal.",parent,"rc-muted");
 if(!root.L){mapNode.classList.add("rc-no-image");mapNode.textContent="Mapa interactivo no disponible. Abre los tramos en Google Maps.";return}
 try{
  map=root.L.map(mapNode,{scrollWheelZoom:false});
  root.L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",{maxZoom:19,attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'}).addTo(map);
  if(stage.walking?.coords?.length)root.L.polyline(stage.walking.coords,{color:"#1677d4",weight:5,opacity:.88}).addTo(map);
  stage.segments.filter(s=>(s.mode||stage.mode)==="metro").forEach(s=>root.L.polyline(s.stops.map(i=>stage.points[i].coords),{color:"#a350ce",weight:4,dashArray:"9 8"}).addTo(map));
  stage.points.forEach((p,i)=>{const icon=root.L.divIcon({className:"rc-map-pin",html:number(i),iconSize:[28,28],iconAnchor:[14,14]});const m=root.L.marker(p.coords,{icon,title:p.name}).addTo(map);const pop=document.createElement("div");el("strong",number(i)+" · "+p.name,pop);btn(pop,"Ver punto",()=>document.getElementById("rc-point-"+i)?.scrollIntoView({behavior:"smooth",block:"start"}));m.bindPopup(pop)});
  map.fitBounds(root.L.latLngBounds(stage.points.map(p=>p.coords)),{padding:[30,30],maxZoom:16});map.invalidateSize();
 }catch(e){if(map){map.remove();map=null}mapNode.textContent="No se pudo cargar el mapa. Los enlaces a Google Maps siguen disponibles."}
}
function checkbox(parent,label,checked,change){const l=el("label",null,parent,"rc-check");const input=el("input",null,l);input.type="checkbox";input.checked=checked;input.addEventListener("change",()=>change(input.checked));el("span",label,l);return input}
function setDone(obj,key,value){if(value)obj[key]=true;else delete obj[key];save()}
async function route(){
 const token=++generation;if(map){map.remove();map=null}if(location.hash!==HASH)return;
 const app=document.getElementById("app");if(!app)return;app.replaceChildren();document.title="Ruta Cine Spots | Europa 2026";
 const page=el("section",null,app,"rc-page");page.dataset.rutaCineSpots="true";
 const nav=el("nav",null,page,"rc-nav");let a=el("a","← Inicio",nav);a.href="#inicio";a=el("a","Cine Spots",nav);a.href="#cine-spots";
 const hero=el("header",null,page,"rc-hero");el("p","LONDRES · DÍA 03",hero,"rc-kicker");el("h1","Ruta Cine Spots",hero);el("p","El recorrido aprobado, con mapas, escenas y tu progreso.",hero);
 const status=el("p","Cargando ruta y referencias…",page);status.setAttribute("role","status");
 let data;try{data=await getData()}catch(e){if(token===generation&&page.isConnected){status.textContent="No se pudo cargar la ruta.";btn(page,"Reintentar",route)}return}
 if(token!==generation||!page.isConnected||location.hash!==HASH)return;status.remove();
 const {config,byId,entries,ids}=data;const stages=config.stages,segmentKeys=stages.flatMap(s=>s.segments.map((_,i)=>s.id+":"+i));
 const stats=el("div",null,hero,"rc-stats"),sCount=el("strong",null,stats),tCount=el("strong",null,stats);const meter=el("progress",null,hero);meter.max=ids.length;meter.setAttribute("aria-label","Escenas completadas");
 const persist=el("p",null,hero,"rc-muted");
 const tabs=el("div",null,page,"rc-tabs");tabs.setAttribute("aria-label","Etapas del viaje");
 const body=el("div",null,page,"rc-stage");
 const selected=()=>stages.find(s=>s.id===state.stage)||stages[0];
 let tabsById={};
 function update(){
  const n=ids.filter(id=>state.scenes[id]).length,t=segmentKeys.filter(id=>state.segments[id]).length;
  sCount.textContent=n+" / "+ids.length+" escenas";tCount.textContent=t+" / "+segmentKeys.length+" tramos";meter.value=n;
  persist.textContent=persistent?"Progreso guardado en este dispositivo.":"No se pudo guardar el progreso en este dispositivo.";
  stages.forEach(s=>{const count=s.points.flatMap(p=>p.scenes).filter(id=>state.scenes[id]).length,total=s.points.flatMap(p=>p.scenes).length;const b=tabsById[s.id];if(b){b.setAttribute("aria-pressed",String(selected().id===s.id));b.querySelector("small").textContent=total?count+"/"+total+" escenas":s.segments.filter((_,i)=>state.segments[s.id+":"+i]).length+"/"+s.segments.length+" tramos"}});
 }
 stages.forEach((s,i)=>{const b=btn(tabs,"",()=>{state.stage=s.id;save();renderStage();update()});el("span",number(i)+" · "+s.name,b);el("small","",b);tabsById[s.id]=b});
 function renderStage(){
  if(map){map.remove();map=null}body.replaceChildren();const stage=selected();el("h2",stage.name,body);el("p",stage.description,body,"rc-muted");
  if(stage.walking)el("p",(stage.walking.meters/1000).toFixed(2).replace(".",",")+" km a pie · aprox. "+stage.walking.minutes+" min sin paradas",body,"rc-distance");
  const mapBox=el("div",null,body,"rc-panel");mapStage(mapBox,stage);
  const segments=el("section",null,body,"rc-panel");el("h2","Tramos en Google Maps",segments);
  stage.segments.forEach((s,i)=>{const r=el("div",null,segments,"rc-segment");const info=el("div",null,r);el("h3",number(i)+" · "+s.title,info);el("p",s.stops.map(j=>number(j)+" "+stage.points[j].name).join(" → "),info,"rc-muted");if(s.instruction)el("p",s.instruction,info);link(info,"Abrir en Google Maps ↗",maps(stage,s),"rc-action");const key=stage.id+":"+i;checkbox(r,"Tramo completado",!!state.segments[key],v=>{setDone(state.segments,key,v);update()})});
  const points=el("section",null,body,"rc-points");el("h2","Paradas y escenas",points);
  stage.points.forEach((p,i)=>{const point=el("article",null,points,"rc-point");point.id="rc-point-"+i;const heading=el("div",null,point,"rc-point-head");el("span",number(i),heading,"rc-number");const desc=el("div",null,heading);el("h3",p.name,desc);if(p.note)el("p",p.note,desc,"rc-muted");link(desc,"Ubicación ↗",spotMap(p),"rc-plain");if(!p.scenes.length){el("p","Punto de traslado o inicio/fin del recorrido.",point,"rc-muted");return}
  const grid=el("div",null,point,"rc-scene-grid");
  for(const id of p.scenes){const row=byId.get(id),card=el("article",null,grid,"rc-scene");card.dataset.sceneId=id;
   el("h4",row.production+(row.year?" ("+row.year+")":""),card);
   const time=config.timestampOverrides[id]||row.timestamp?.value;el("p",time?time+(config.timestampOverrides[id]?" · Referencia aportada por ti":""):"Minuto: —",card,"rc-time");
   if(row.scene)el("p",row.scene,card,"rc-desc");if(row.statusLabel==="En reserva")el("p","Referencia condicionada / en reserva",card,"rc-muted");
   showMedia(card,row,candidates(row,entries,config),p);video(card,row);
   const controls=el("div",null,card,"rc-controls");checkbox(controls,"Escena completada",!!state.scenes[id],v=>{setDone(state.scenes,id,v);card.classList.toggle("rc-done",v);update()});card.classList.toggle("rc-done",!!state.scenes[id]);
   btn(controls,"Ficha de cine",()=>{root.europaCineOpenScene=id;location.hash="#cine-gaming"},"rc-plain");
  }});
 }
 renderStage();update();
}
root.europaRutaCine=Object.freeze({maps,embed,candidates,route,KEY});
if(typeof window!=="undefined"&&typeof document!=="undefined")window.addEventListener("hashchange",route);
})(globalThis);
