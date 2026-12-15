/* V0.7.69 — read-only adapter for the canonical V4.2 inventory. */
(function(root){
"use strict";
const list=v=>Array.isArray(v)?v:v&&typeof v==="object"?[v]:[];
const url=v=>{try{const u=new URL(v);return u.protocol==="https:"?u.href:null}catch{return null}};
const coordinates=v=>Array.isArray(v)&&v.length===2&&v.every(Number.isFinite)&&Math.abs(v[0])<=90&&Math.abs(v[1])<=180?v:null;
const labels={recovery_saved_conditioned_pending_coordinator:"Condicionada",reserve_unresolved_evidence:"En reserva",closed_homage_not_filming:"Homenaje, no rodaje",documentary_complete_with_historical_exception_pending_coordinator:"Excepción histórica",documentary_complete_with_exception_pending_coordinator:"Documentada con excepción",documentary_closed_director_withdrawal_pending_coordinator:"Retirada históricamente"};
const countries={"United Kingdom":"Reino Unido","France":"Francia","Belgium":"Bélgica","Netherlands":"Países Bajos","Germany":"Alemania","Switzerland":"Suiza"};
function normalize(r){
 const location=r.location||{},dist=r.distance||{},time=r.time?.filmTimestamp??(r.time?.value?r.time:null);
 const media=Object.fromEntries(["A","B","V"].map(role=>[role,list(r.media?.[role]).map(a=>({...a,url:url(a.url||a.directUrl||a.videoUrl),role}))]));
 const sourcePath=r.sourceDocument?.path;
 const country=r.country;
 const refs=[...(r.sourceUrls||[]),location.source,time?.source,...Object.values(media).flat().map(x=>x.source)].map(url).filter(Boolean);
 return {...r,originalDay:r.originalDay??r.day,planningDay:r.planningDay??r.day,country,countryLabel:countries[country]||country,location:{...location,coordinates:coordinates(location.coordinates),mapsUrl:url(location.mapsUrl),streetView:{...location.streetView,url:url(location.streetView?.url)}},distance:{...dist,straightLineMeters:Number.isFinite(dist.straightLineMeters)?dist.straightLineMeters:null,walkingMeters:Number.isFinite(dist.walkingMeters)?dist.walkingMeters:null},timestamp:time,media,sourceLinks:[...new Set(refs)],sourcePath,statusLabel:labels[r.status]||"Estado por revisar",limitations:list(r.limitations).length?list(r.limitations):[],withdrawn:r.status==="documentary_closed_director_withdrawal_pending_coordinator"};
}
function parse(data){
 if(data?.version!=="4.2"||!Array.isArray(data.records))throw Error("Inventario incompatible");
 const ids=new Set();
 for(const r of data.records){if(!r||typeof r.id!=="string"||!r.id||ids.has(r.id)||!r.production||!Number.isInteger(r.day)||!r.sourceDocument?.path)throw Error("Expediente inválido o duplicado: "+r?.id);ids.add(r.id)}
 return data.records.map(normalize).sort((a,b)=>a.planningDay-b.planningDay||a.production.localeCompare(b.production,"es")||a.id.localeCompare(b.id));
}
let pending;
async function load(){if(!pending)pending=fetch("data/cine-unified.json?v=0769o",{cache:"no-store"}).then(r=>{if(!r.ok)throw Error("HTTP "+r.status);return r.json()}).then(parse).catch(e=>{pending=null;throw e});return pending}
root.europaCineModel=Object.freeze({parse,normalize,load,url,labels});
})(globalThis);
