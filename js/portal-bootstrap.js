/* Transitional bootstrap: JSON is the runtime source; legacy scripts retain original order. */
(async()=>{
 const catalogNames=["menu","itinerario","alertas","presupuesto","rutas","vuelos","excursiones","itinerario-detalle","actividades","clima","documentacion","emergencias","alimentacion","panoramica","cine-legado","aeropuertos","hoteles","referencias-visuales"];
 const scripts=[{"src":"js/visual-common.js?v=0766","module":false},{"src":"js/inicio.js?v=0773a","module":false},{"src":"js/itinerario.js?v=0766","module":false},{"src":"js/rutas.js?v=0766","module":false},{"src":"js/clima.js?v=0766","module":false},{"src":"js/vuelos.js?v=0766","module":false},{"src":"js/aeropuertos.js?v=0766","module":false},{"src":"js/vip-init.js?v=0766","module":false},{"src":"js/hoteles.js?v=0766","module":false},{"src":"js/actividades.js?v=0766","module":false},{"src":"js/documentacion.js?v=0766","module":false},{"src":"js/emergencias.js?v=0766","module":false},{"src":"js/alimentacion.js?v=0766","module":false},{"src":"js/presupuesto.js?v=0766","module":false},{"src":"js/alertas.js?v=0766","module":false},{"src":"js/panoramica-model.js?v=0766","module":false},{"src":"js/actividad-plan.js?v=0766","module":false},{"src":"js/cine-legado.js?v=0769-dev4","module":false},{"src":"js/panoramica.js?v=0772b","module":false},{"src":"js/pendientes.js?v=0766","module":false},{"src":"js/photo-spots.js?v=0772c","module":false},{"src":"js/cine-historico.js?v=0769-dev4","module":false},{"src":"js/viaje-confirmado.js?v=0766","module":false},{"src":"js/cine-unified-model.js?v=0771e","module":false},{"src":"js/cine-preferences.js?v=0769-dev3","module":false},{"src":"js/cine-unified-view.js?v=0771e","module":false},{"src":"js/cine-spots.js?v=0773a","module":false},{"src":"js/cine-family-view.js?v=0771e","module":false},{"src":"js/mapas-operativos.js?v=0772e","module":false},{"src":"js/mapas-fotograficos-piloto.js?v=0772n1","module":false},{"src":"js/ruta-cine-spots.js?v=0774","module":false},{"src":"js/hotel-cloud.js?v=0769-dev4","module":true}];
 const root=document.getElementById('app');
 const holdNavigation=event=>event.stopImmediatePropagation();
 window.addEventListener('hashchange',holdNavigation,true);
 const status=document.createElement('p');status.setAttribute('role','status');status.textContent='Cargando datos del viaje…';root.append(status);
 try{
  const entries=await Promise.all(catalogNames.map(async name=>{
    const r=await fetch('data/'+name+'.json?v=0769-dev',{cache:'no-cache'});if(!r.ok)throw Error(name+' HTTP '+r.status);
    const d=await r.json();if(d.schemaVersion!==(name==="rutas"||name==="actividades"?2:name==="vuelos"?3:1))throw Error(name+': versión de catálogo incompatible');return [name,d];
  }));
  const data=Object.fromEntries(entries);
  data.hoteles.profilesByPointId=Object.fromEntries(data.hoteles.hotels.map(({pointId,...p})=>[pointId,p]));
  const points=Object.fromEntries(data.rutas.points.map(p=>[p.id,p]));
  const groups=data.rutas.alternatives.filter(g=>data.hoteles.alternativeGroups.includes(g.id));
  const dining=data.hoteles.diningByPointId;
  data.hoteles.namesByGroup=Object.fromEntries(groups.map(g=>[g.id,Object.fromEntries(g.options.map(o=>[o.id,points[o.pointId].name]))]));
  data.hoteles.diningGroups=Object.fromEntries(groups.map(g=>[g.id,g.options.filter(o=>Object.hasOwn(dining,o.pointId)).map(o=>o.id)]));
  data.hoteles.diningRows=Object.fromEntries(Object.entries(dining).map(([id,x])=>[id,[x.displayName??points[id].name,x.restaurant,x.hours,x.currency,x.price,x.sourceUrl,x.note]]));
  data.hoteles.diningPhotos=Object.fromEntries(Object.entries(data.hoteles.diningPhotoIndices).map(([id,indices])=>[id,indices.map(i=>data.hoteles.photosByPointId[id][i])]));
  const activities=[...data.actividades.activities].sort((a,b)=>a.legacyIndex-b.legacyIndex);
  if(activities.some((a,i)=>a.legacyIndex!==i)||new Set(activities.map(a=>a.id)).size!==activities.length)throw Error('Identificadores de actividad inválidos');
  data.actividades.legacyRows=activities.map(a=>[a.countryIndex,a.day,a.name,a.type,a.description,a.sourceUrl,a.imageQuery,...(Object.hasOwn(a,'price')?[a.price,a.currency]:[])]);
  data.actividades.byId=Object.fromEntries(activities.map(a=>[a.id,a]));
  window.europaCatalogs=data;
  for(const spec of scripts){
    if(spec.module){
      status.remove();
      window.removeEventListener('hashchange',holdNavigation,true);
      window.dispatchEvent(new Event('hashchange'));
    }await new Promise((resolve,reject)=>{
    const script=document.createElement('script');if(spec.module)script.type='module';else script.async=false;
    script.src=spec.src;script.onload=resolve;script.onerror=()=>reject(Error(spec.src));document.body.append(script);
  })}
  document.documentElement.dataset.portalReady='true';
 }catch(e){
  window.removeEventListener('hashchange',holdNavigation,true);
  console.error('Portal bootstrap:',e);
  const message=document.createElement('p');message.setAttribute('role','alert');message.textContent='No se pudo completar la carga de los datos del viaje.';
  const retry=document.createElement('button');retry.type='button';retry.textContent='Reintentar';retry.onclick=()=>location.reload();
  root.replaceChildren(message,retry);
 }
})();
