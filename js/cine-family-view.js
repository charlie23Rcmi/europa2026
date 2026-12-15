/* V0.7.69 — family planning, read-only, no fabricated choices or routes. */
(()=>{
"use strict";
let generation=0,filter="all",day="";
const e=(tag,t,p,c)=>{const n=document.createElement(tag);if(t!=null)n.textContent=String(t);if(c)n.className=c;if(p)p.append(n);return n};
const label={yes:"Quiero",maybe:"Tal vez",no:"No quiero",pending:"Sin decidir"};
const choice=(member,id)=>member?.values?.[id]?.choice||"pending";
const category=(a,b)=>a==="yes"&&b==="yes"?"both":a==="pending"||b==="pending"?"pending":a==="yes"||b==="yes"?"one":a==="maybe"||b==="maybe"?"maybe":"neither";
function draw(p,all){
 p.replaceChildren();const head=e("div",null,p,"cu-top");e("a","← Cine",head).href="#cine-gaming";e("strong","Planificación familiar",head);e("small","V0.7.69o · Reserva cinematográfica",head);
 const own=window.europaCinePreferences?.state()||{},family=window.europaCinePreferences?.familyState()||{};
 if(!own.authenticated){e("p","Iniciá sesión con Google desde el menú de cuenta para consultar las preferencias.",p);return}
 if(!own.connected||!own.loaded){e("p",own.error||"Esperando conexión y preferencias personales…",p);return}
 const current={uid:family.ownUid,values:own.values};const others=(family.members||[]).filter(x=>x.uid!==family.ownUid);
 const shared=family.loaded&&others.length===1,other=shared?others[0]:null;
 const rows=all.filter(r=>day?String(r.planningDay)===day:r.planningDay!==99).map(r=>({r,a:choice(current,r.id),b:choice(other,r.id)}));
 const panel=e("section",null,p,"cu-panel");e("h2","Mis decisiones · "+(own.displayName||"Mi cuenta"),panel);
 const facts=e("div",null,panel,"cu-facts");
 function metric(parent,title,n,total){const x=e("div",null,parent,"cu-metric");e("small",title,x);e("strong",n+" / "+total,x)}
 for(const k of ["yes","maybe","no","pending"])metric(facts,label[k],rows.filter(x=>x.a===k).length,rows.length);
 if(shared){const f=e("section",null,p,"cu-panel");e("h2","Coincidencias con el otro viajero",f);const k=e("div",null,f,"cu-facts");for(const [id,title] of [["both","Ambos queremos"],["one","Solo uno quiere"],["pending","Falta una decisión"],["maybe","Tal vez"],["neither","Ninguno quiere"]])metric(k,title,rows.filter(x=>category(x.a,x.b)===id).length,rows.length)}
 else e("p",family.error||(!family.loaded?"Consultando permisos familiares…":others.length===0?"Aún no hay preferencias del otro viajero. No se contabilizan como rechazos.":"Hay más de dos cuentas con registros; comparación deshabilitada hasta validar miembros."),p);
 const control=e("div",null,p,"cu-filters");const d=e("select",null,control);d.setAttribute("aria-label","Día del itinerario");for(const x of ["",...new Set(all.map(r=>String(r.planningDay)))]){const o=e("option",x==="99"?"Día 99 — Reserva cinematográfica":x?"Día "+x:"Todos los días del viaje",d);o.value=x}d.value=day;d.onchange=()=>{day=d.value;draw(p,all)};
 const s=e("select",null,control);s.setAttribute("aria-label","Filtrar preferencias");const opts=[["all","Todas"],["yes","Yo quiero"],["maybe","Yo: tal vez"],["no","Yo no quiero"],["pending","Yo: sin decidir"]];if(shared)opts.push(["both","Ambos queremos"],["one","Solo uno quiere"]);if(!opts.some(x=>x[0]===filter))filter="all";for(const [id,t] of opts){const o=e("option",t,s);o.value=id}s.value=filter;s.onchange=()=>{filter=s.value;draw(p,all)};
 const visible=rows.filter(x=>(filter==="all"||(["both","one"].includes(filter)?category(x.a,x.b)===filter:x.a===filter)));
 const list=e("section",null,p,"cu-panel");e("h2",visible.length+" oportunidades",list);e("small","Distancias en línea recta; no son rutas optimizadas ni garantizan acceso.",list);
 const table=e("div",null,list,"cu-family-list");for(const x of visible){const item=e("article",null,table,"cu-media");e("strong",x.r.production+" · Día "+x.r.planningDay,item);e("p",x.r.location.address||x.r.id,item);e("small","Yo: "+label[x.a]+(shared?" · Otro viajero: "+label[x.b]:""),item);e("small",x.r.statusLabel+" · "+(Number.isFinite(x.r.distance.straightLineMeters)?x.r.distance.straightLineMeters+" m":"Distancia pendiente"),item);const a=e("a","Abrir ficha",item,"cu-link");a.href="#cine-gaming";a.onclick=()=>{window.europaCineOpenScene=x.r.id};if(x.r.location.mapsUrl){const b=e("a","Maps",item,"cu-link");b.href=x.r.location.mapsUrl;b.target="_blank";b.rel="noopener noreferrer"}}
}
async function route(){const gen=++generation;if(location.hash!=="#cine-familia")return;const root=document.getElementById("app");root.replaceChildren();const p=e("section",null,root,"cu-page");e("p","Cargando planificación…",p);try{const all=await europaCineModel.load();if(gen!==generation||location.hash!=="#cine-familia")return;p.refreshFamily=()=>draw(p,all);p.dataset.cineFamily="true";draw(p,all)}catch(err){if(gen===generation){p.replaceChildren();e("p","No se pudo cargar el catálogo.",p);const b=e("button","Reintentar",p,"cu-button");b.onclick=route}}}
window.addEventListener("hashchange",route);window.addEventListener("europa-cine-preferences",()=>document.querySelector("[data-cine-family]")?.refreshFamily?.());
})();
