/* Transitional bootstrap: JSON is the runtime source; legacy scripts retain original order. */
(async()=>{
 const catalogNames=["itinerario-detalle","actividades","clima","documentacion","emergencias","alimentacion","panoramica","cine-legado","aeropuertos","hoteles","referencias-visuales"];
 const scripts=[{"src":"js/inicio.js?v=0765-dev2","module":false},{"src":"js/itinerario.js?v=0765-dev2","module":false},{"src":"js/rutas.js?v=0765-dev2","module":false},{"src":"js/clima.js?v=0765-dev2","module":false},{"src":"js/vuelos.js?v=0765-dev2","module":false},{"src":"js/aeropuertos.js?v=0765-dev2","module":false},{"src":"js/vip-init.js?v=0765-dev2","module":false},{"src":"js/hoteles.js?v=0765-dev2","module":false},{"src":"js/actividades.js?v=0765-dev2","module":false},{"src":"js/documentacion.js?v=0765-dev2","module":false},{"src":"js/emergencias.js?v=0765-dev2","module":false},{"src":"js/alimentacion.js?v=0765-dev2","module":false},{"src":"js/presupuesto.js?v=0765-dev2","module":false},{"src":"js/alertas.js?v=0765-dev2","module":false},{"src":"js/panoramica-model.js?v=0765-dev2","module":false},{"src":"js/actividad-plan.js?v=0765-dev2","module":false},{"src":"js/cine-legado.js?v=0765-dev2","module":false},{"src":"js/panoramica.js?v=0765-dev2","module":false},{"src":"js/pendientes.js?v=0765-dev2","module":false},{"src":"js/photo-spots.js?v=0765-dev2","module":false},{"src":"js/cine-historico.js?v=0765-dev2","module":false},{"src":"js/cine-v42.js?v=0765-dev2","module":false},{"src":"js/cine-discovery.js?v=054y","module":false},{"src":"js/viaje-confirmado.js?v=0762","module":false},{"src":"js/hotel-cloud.js?v=0764","module":true}];
 const root=document.getElementById('app');
 const status=document.createElement('p');status.setAttribute('role','status');status.textContent='Cargando datos del viaje…';root.append(status);
 try{
  const entries=await Promise.all(catalogNames.map(async name=>{
    const r=await fetch('data/'+name+'.json?v=0765-dev2',{cache:'no-cache'});if(!r.ok)throw Error(name+' HTTP '+r.status);
    const d=await r.json();if(d.schemaVersion!==1)throw Error(name+': versión de catálogo incompatible');return [name,d];
  }));
  const data=Object.fromEntries(entries);
  data.hoteles.profilesByPointId=Object.fromEntries(data.hoteles.hotels.map(({pointId,...p})=>[pointId,p]));
  window.europaCatalogs=data;
  status.remove();
  for(const spec of scripts){await new Promise((resolve,reject)=>{
    const script=document.createElement('script');if(spec.module)script.type='module';else script.async=false;
    script.src=spec.src;script.onload=resolve;script.onerror=()=>reject(Error(spec.src));document.body.append(script);
  })}
 }catch(e){
  console.error('Portal bootstrap:',e);
  const message=document.createElement('p');message.setAttribute('role','alert');message.textContent='No se pudo completar la carga de los datos del viaje.';
  const retry=document.createElement('button');retry.type='button';retry.textContent='Reintentar';retry.onclick=()=>location.reload();
  root.replaceChildren(message,retry);
 }
})();
