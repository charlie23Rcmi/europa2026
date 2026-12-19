(()=>{'use strict';
/* Ruta fotográfica independiente; alcance y geometría en el manifiesto. */
const routeDefinitions=[
 {id:'d03-verde',path:'data/mapa-fotografico-d03-verde.json',heading:'🟢 Día 03 · Ruta fotográfica principal',label:'Ruta fotográfica de Buckingham Palace a Piccadilly Circus',color:'#16a34a',border:'#36a366'},
 {id:'d03-roja-1',path:'data/mapa-fotografico-d03-roja-1.json',heading:'🔴 Día 03 · Ruta fotográfica roja 1 — South Kensington y Notting Hill',label:'Ruta fotográfica de South Kensington a The Princess Victoria',color:'#dc2626',border:'#ef4444'},
 {id:'d03-roja-2',path:'data/mapa-fotografico-d03-roja-2.json',heading:'🔴 Día 03 · Ruta fotográfica roja 2 — City de Londres y Tower Bridge',label:'Ruta fotográfica de St Paul’s Cathedral a Hay’s Galleria',color:'#dc2626',border:'#ef4444'}
,
 ...[
  {
    "id": "d04-oxford",
    "day": 4,
    "path": "data/mapas-fotograficos-d04-d11.json",
    "heading": "🟢 Día 04 · Oxford — centro histórico",
    "label": "Mapa fotográfico de Oxford — centro histórico",
    "color": "#16a34a",
    "border": "#16a34a"
  },
  {
    "id": "d04-windsor",
    "day": 4,
    "path": "data/mapas-fotograficos-d04-d11.json",
    "heading": "🟢 Día 04 · Windsor — centro histórico y Long Walk",
    "label": "Mapa fotográfico de Windsor — centro histórico y Long Walk",
    "color": "#16a34a",
    "border": "#16a34a"
  },
  {
    "id": "d04-oxford-extra",
    "day": 4,
    "path": "data/mapas-fotograficos-d04-d11.json",
    "heading": "🔴 Día 04 · Oxford — referencia complementaria",
    "label": "Mapa fotográfico de Oxford — referencia complementaria",
    "color": "#dc2626",
    "border": "#dc2626"
  },
  {
    "id": "d05-bruges",
    "day": 5,
    "path": "data/mapas-fotograficos-d04-d11.json",
    "heading": "🟢 Día 05 · Brujas — centro medieval y hotel confirmado",
    "label": "Mapa fotográfico de Brujas — centro medieval y hotel confirmado",
    "color": "#16a34a",
    "border": "#16a34a"
  },
  {
    "id": "d06-brussels",
    "day": 6,
    "path": "data/mapas-fotograficos-d04-d11.json",
    "heading": "🟢 Día 06 · Bruselas — centro histórico",
    "label": "Mapa fotográfico de Bruselas — centro histórico",
    "color": "#16a34a",
    "border": "#16a34a"
  },
  {
    "id": "d06-brussels-extra",
    "day": 6,
    "path": "data/mapas-fotograficos-d04-d11.json",
    "heading": "🔴 Día 06 · Bruselas — Cincuentenario",
    "label": "Mapa fotográfico de Bruselas — Cincuentenario",
    "color": "#dc2626",
    "border": "#dc2626"
  },
  {
    "id": "d06-hague",
    "day": 6,
    "path": "data/mapas-fotograficos-d04-d11.json",
    "heading": "🟢 Día 06 · La Haya — centro",
    "label": "Mapa fotográfico de La Haya — centro",
    "color": "#16a34a",
    "border": "#16a34a"
  },
  {
    "id": "d07-amsterdam",
    "day": 7,
    "path": "data/mapas-fotograficos-d04-d11.json",
    "heading": "🟢 Día 07 · Ámsterdam — museos, canales y centro",
    "label": "Mapa fotográfico de Ámsterdam — museos, canales y centro",
    "color": "#16a34a",
    "border": "#16a34a"
  },
  {
    "id": "d07-outskirts",
    "day": 7,
    "path": "data/mapas-fotograficos-d04-d11.json",
    "heading": "🔴 Día 07 · Ámsterdam — molino y excursión opcional Marken / Volendam",
    "label": "Mapa fotográfico de Ámsterdam — molino y excursión opcional Marken / Volendam",
    "color": "#dc2626",
    "border": "#dc2626"
  },
  {
    "id": "d08-cologne",
    "day": 8,
    "path": "data/mapas-fotograficos-d04-d11.json",
    "heading": "🟢 Día 08 · Colonia — casco histórico",
    "label": "Mapa fotográfico de Colonia — casco histórico",
    "color": "#16a34a",
    "border": "#16a34a"
  },
  {
    "id": "d08-rhine",
    "day": 8,
    "path": "data/mapas-fotograficos-d04-d11.json",
    "heading": "📸 Día 08 · Rin — Boppard y St Goar",
    "label": "Mapa fotográfico de Rin — Boppard y St Goar",
    "color": "#0891b2",
    "border": "#0891b2"
  },
  {
    "id": "d08-frankfurt",
    "day": 8,
    "path": "data/mapas-fotograficos-d04-d11.json",
    "heading": "🟢 Día 08 · Frankfurt — Römerberg y río Main",
    "label": "Mapa fotográfico de Frankfurt — Römerberg y río Main",
    "color": "#16a34a",
    "border": "#16a34a"
  },
  {
    "id": "d09-reims",
    "day": 9,
    "path": "data/mapas-fotograficos-d04-d11.json",
    "heading": "🟢 Día 09 · Reims — catedral y Porte de Mars",
    "label": "Mapa fotográfico de Reims — catedral y Porte de Mars",
    "color": "#16a34a",
    "border": "#16a34a"
  },
  {
    "id": "d09-paris-night",
    "day": 9,
    "path": "data/mapas-fotograficos-d04-d11.json",
    "heading": "🌙 Día 09 · París — fotos nocturnas de referencia",
    "label": "Mapa fotográfico de París — fotos nocturnas de referencia",
    "color": "#9333ea",
    "border": "#9333ea"
  },
  {
    "id": "d10-west",
    "day": 10,
    "path": "data/mapas-fotograficos-d04-d11.json",
    "heading": "🟢 Día 10 · París — Arco del Triunfo, Trocadéro y Torre Eiffel",
    "label": "Mapa fotográfico de París — Arco del Triunfo, Trocadéro y Torre Eiffel",
    "color": "#16a34a",
    "border": "#16a34a"
  },
  {
    "id": "d10-center",
    "day": 10,
    "path": "data/mapas-fotograficos-d04-d11.json",
    "heading": "🟢 Día 10 · París — Concordia, Sena, Louvre y Barrio Latino",
    "label": "Mapa fotográfico de París — Concordia, Sena, Louvre y Barrio Latino",
    "color": "#16a34a",
    "border": "#16a34a"
  },
  {
    "id": "d10-north",
    "day": 10,
    "path": "data/mapas-fotograficos-d04-d11.json",
    "heading": "🔴 Día 10 · París — Gare du Nord y Montmartre (alternativas)",
    "label": "Mapa fotográfico de París — Gare du Nord y Montmartre (alternativas)",
    "color": "#dc2626",
    "border": "#dc2626"
  },
  {
    "id": "d11-versailles",
    "day": 11,
    "path": "data/mapas-fotograficos-d04-d11.json",
    "heading": "📸 Día 11 · Versalles — palacio y jardines",
    "label": "Mapa fotográfico de Versalles — palacio y jardines",
    "color": "#16a34a",
    "border": "#16a34a"
  },
  {
    "id": "d11-montmartre",
    "day": 11,
    "path": "data/mapas-fotograficos-d04-d11.json",
    "heading": "🟢 Día 11 · Montmartre — paseo opcional",
    "label": "Mapa fotográfico de Montmartre — paseo opcional",
    "color": "#16a34a",
    "border": "#16a34a"
  }
]
];
const wbDataPromises=new Map();
const wbCatalogPromises=new Map();
function wbFetch(path){if(!wbCatalogPromises.has(path))wbCatalogPromises.set(path,fetch(path,{cache:'no-store'}).then(r=>{if(!r.ok)throw Error(path+' HTTP '+r.status);return r.json()}).catch(e=>{wbCatalogPromises.delete(path);throw e}));return wbCatalogPromises.get(path)}
function loadPhotographicRoute(routeConfigPath,routeId,day=3){
 const cacheKey=routeConfigPath+'#'+routeId;
 if(!wbDataPromises.has(cacheKey))wbDataPromises.set(cacheKey,Promise.all([
  wbFetch(routeConfigPath).then(d=>Array.isArray(d.routes)?d.routes.find(x=>x.id===routeId):d),
  wbFetch('data/cine-unified.json').then(d=>{if(!Array.isArray(d.records))throw Error('Catálogo Cine inválido');return d.records}),
  wbFetch('laboratorio/photo-spots/data/day-'+day+'.json'),
  wbFetch('data/cine-external-preview.json').catch(()=>({}))
 ]).then(([config,cine,spots,preview])=>{
  if(!config||config.schemaVersion!==1||!Array.isArray(config.sceneIds)||!Array.isArray(config.spotIds)||!Array.isArray(config.route?.sections))throw Error('Manifiesto de ruta inválido');
  const selectedSpots=new Set(config.spotIds);
  const approvedScene=r=>String(r.approval?.status||'').startsWith('approved')||r.approval?.scene==='approved';
  const isNew=config.day!==3;
  const previews=new Set((preview.urls||[]).map(europaCineModel.url).filter(Boolean));
  const enabled=(r,a)=>!r.withdrawn&&!r.exceptions?.displaySuppression&&a.url&&!/reject|rechaz|suppress|withdraw|not proposed|not authorized|unrelated|no display/i.test([a.status,a.approval,a.approvalStatus,a.directorApproval?.status,r.approval?.[a.id]].filter(v=>typeof v==='string').join(' '));
  const canPreview=(r,a)=>a.redistributionAuthorized===true||(/^CC BY(-SA)? (2\.0|3\.0|4\.0)$/.test(a.license||'')&&a.author&&europaCineModel.url(a.source||a.sourcePageUrl))||previews.has(a.url)&&!/unrelated|no display|not authorized|protected/i.test([a.status,a.match,a.verification].filter(v=>typeof v==='string').join(' '));
  const films=config.sceneIds.map(id=>cine.find(r=>r.id===id)).filter(r=>r&&((r.planningDay??r.day)===config.day||(config.crossDaySceneIds||[]).includes(r.id))).map(raw=>{
   const r=europaCineModel.normalize(raw),media=[];
   for(const [role,label] of [['A','Fotograma A'],['B','Lugar real B']]){
    const refs=r.media[role].filter(a=>enabled(r,a));if(!refs.length&&role==='A')media.push({label,missing:true});
    refs.forEach((a,i)=>media.push({label:label+(refs.length>1?' '+(i+1):''),url:a.url,source:europaCineModel.url(a.source||a.sourcePageUrl),preview:canPreview(r,a),instagram:a.embedType==='instagram',credit:[a.author,a.license].filter(Boolean).join(' · ')}))
   }
   const note=config.id==='d03-roja-2'?(raw.id==='DISC-BAT-005'?'Rodaje reportado; aparición final por confirmar.':raw.id==='DISC-MV-001'?'Escena desde un autobús; adaptación peatonal por confirmar.':raw.id==='DISC-MV-002'?'Batalla: encuadre exacto pendiente.':raw.id==='DISC-DC-010'?'Estatua modificada digitalmente en la película.':''):config.id==='d03-roja-1'?(raw.id==='DISC-NH-003'?'Homenaje: librería inspiradora, no fachada de rodaje.':raw.status==='reserve_unresolved_evidence'?'Referencia con evidencia pendiente.':raw.id==='CIN-D03-P02-02-E02'?'Premiere histórica: alfombra roja no garantizada.':raw.id==='DISC-BAT-020'?'Rodaje reportado; aparición final por confirmar.':raw.id==='CIN-D02-P02-01-S01'?'Pub: escena del Día 2, incluida aquí como alternativa.':raw.id==='CIN-D03-P04-02-S01'?'Homenaje en la estatua de Darwin; fotograma exacto pendiente.':''):'';
   return {id:r.id,title:r.production,kind:'cine',place:r.location.address||'Ubicación de referencia',minute:r.timestamp?.value||'',coords:r.location.coordinates,precision:r.location.precision||'',media,note:[note,isNew&&!approvedScene(raw)?(raw.approval?.scene==='candidate_approved'?'Candidata aceptada; certificación pendiente.':'Escena de referencia pendiente de aprobación.'):null,config.itemNotes?.[r.id]].filter(Boolean).join(' '),candidate:isNew&&!approvedScene(raw),preferAvailable:isNew||config.id.startsWith('d03-roja-')}
  });
  const photos=(spots.points||[]).flatMap(p=>(p.spots||[]).filter(s=>(s.status==='approved'||config.includePendingSpots&&s.status==='pending')&&selectedSpots.has(s.id)).map(s=>{
   const target=s.images?.target||{},ig=europaCineModel.url(target.instagramUrl),url=ig||europaCineModel.url(s.url||target.directUrl);
   return{id:s.id,day:config.day,title:s.title,kind:'spot',place:s.subjectLocation?.name||p.name,area:p.name,placeId:p.id,coords:[s.cameraLocation?.latitude,s.cameraLocation?.longitude],precision:s.cameraLocation?.accuracy||'',candidate:s.status!=='approved',note:[s.status!=='approved'?'Photo Spot propuesto; pendiente de aprobación.':null,config.itemNotes?.[s.id]].filter(Boolean).join(' '),media:[{label:'Photo Spot',url,preview:true,instagram:!!ig,source:europaCineModel.url(target.sourcePageUrl)}]}
  }));
  const orderedPhotos=config.spotIds.map(id=>photos.find(s=>s.id===id)).filter(Boolean);return {config,items:[...films,...orderedPhotos]}
 }).catch(e=>{wbDataPromises.delete(cacheKey);throw e}));
 return wbDataPromises.get(cacheKey);
}
function photoRoutePopup(source,items){
 const box=document.createElement('div');box.className='wb-pilot-gallery';box.style.cssText='width:min(290px,calc(100vw - 94px));font:14px/1.35 system-ui,sans-serif;color:#17243a';
 const el=(tag,label,parent=box)=>{const n=document.createElement(tag);if(label!=null)n.textContent=label;parent.append(n);return n};
 const button=(p,label,fn)=>{const b=el('button',label,p);b.type='button';b.style.cssText='background:#244e82;color:#fff;border:0;border-radius:6px;padding:8px 10px;margin:0;cursor:pointer;font:inherit';b.onclick=fn;return b};
 const link=(p,label,url)=>{const u=europaCineModel.url(url);if(!u)return;const a=el('a',label,p);a.href=u;a.target='_blank';a.rel='noopener noreferrer';a.style.cssText='display:block;margin-top:4px;color:#1459a6';return a};
 const title=el('strong',items[0]?.place||'Ubicación fotográfica');title.style.cssText='display:block;font-size:15px;margin-bottom:7px;overflow-wrap:anywhere';
 const notice=el('p','Cargando fotografías…');notice.setAttribute('role','status');let bound=false;const reflow=()=>{const p=source?.getPopup?.();if(!p)return;if(!bound){bound=true;p.setContent(box)}else if(source.isPopupOpen?.())p.update()};
 Promise.resolve(items).then(items=>{
  notice.remove();if(!items.length){el('p','No hay referencias disponibles.');return}
  let current=0,photo=0;
  const nav=el('div',null);nav.style.cssText=items.length>1?'display:flex;align-items:center;gap:5px;margin-bottom:8px':'display:none';
  const previous=button(nav,'‹',()=>choose(current-1));previous.setAttribute('aria-label','Referencia anterior');
  const menu=el('select',null,nav);menu.setAttribute('aria-label','Elegir escena o Photo Spot');menu.style.cssText='min-width:0;flex:1;font:inherit;padding:6px;color:#17243a;background:white;border:1px solid #a4b5ca;border-radius:6px;margin:0';
  items.forEach((r,i)=>{const duplicate=items.filter(x=>x.title===r.title).length>1;const op=el('option',(r.kind==='cine'?'🎬 ':'📸 ')+r.title+(duplicate?' · '+(r.minute||r.id):'')+(r.candidate?' · propuesta':''),menu);op.value=String(i)});
  const next=button(nav,'›',()=>choose(current+1));next.setAttribute('aria-label','Referencia siguiente');
  const panel=el('div',null);const mediaBox=el('div',null);const footer=el('div',null);footer.style.marginTop='8px';
  function choose(i){if(i<0||i>=items.length)return;current=i;photo=items[i].preferAvailable?Math.max(0,items[i].media.findIndex(a=>a.url&&!a.missing)):0;menu.value=String(i);previous.disabled=i===0;next.disabled=i===items.length-1;previous.style.opacity=previous.disabled?'.45':'1';next.style.opacity=next.disabled?'.45':'1';draw();reflow()}
  function draw(){
   const r=items[current];panel.replaceChildren();mediaBox.replaceChildren();footer.replaceChildren();
   const h=el('strong',(r.kind==='cine'?'🎬 ':'📸 ')+r.title,panel);h.style.cssText='font-size:15px;display:block';
   title.textContent=r.place||'Ubicación fotográfica';const code=el('small',r.id+(r.minute?' · '+r.minute:''),panel);code.style.cssText='display:block;color:#536477;margin:3px 0 7px;overflow-wrap:anywhere';
   const precision=el('small',r.referenceAnchor?'Ubicación referencial del lugar; encuadre por confirmar.':validCoord(r.coords)?'GPS de referencia; encuadre por confirmar.':'GPS de cámara pendiente.',panel);precision.style.cssText='display:block;color:#536477;margin:0 0 5px';if(r.note){const note=el('small',r.note,panel);note.style.cssText='display:block;color:#536477;margin:0 0 5px'}
   const action=button(footer,r.kind==='cine'?'Ver escena en Cine':'Ver Photo Spot',()=>{
    if(r.kind==='cine'){window.europaCineOpenScene=r.id;location.hash='#cine'}
    else{window.europaPhotoSpotOpen={day:r.day||3,id:r.id};location.hash='#photo-spots'}
   });action.style.width='100%';
   if(r.media.length>1){const controls=el('div',null,mediaBox);controls.style.cssText='display:flex;gap:4px;flex-wrap:wrap;margin:8px 0';
    r.media.forEach((a,i)=>{const b=button(controls,a.label,()=>{photo=i;draw();reflow()});b.setAttribute('aria-pressed',String(i===photo));b.style.cssText+=';font-size:11px;padding:5px;background:'+(i===photo?'#244e82':'#64748b')})
   }
   const a=r.media[photo];if(!a||a.missing||!a.url){el('p','Fotografía pendiente',mediaBox);return}
   if(a.instagram&&/^https:\/\/www\.instagram\.com\/(p|reel)\/[A-Za-z0-9_-]+\/$/.test(a.url)){
    link(mediaBox,'Abrir en Instagram ↗',a.url);const f=el('iframe',null,mediaBox);f.title=r.title+' · Instagram';f.loading='lazy';f.referrerPolicy='strict-origin-when-cross-origin';f.src=a.url+'embed/';f.style.cssText='display:block;border:0;width:100%;height:320px;margin-top:6px;border-radius:6px';return
   }
   if(a.preview){
    const im=el('img',null,mediaBox);im.alt=r.title+' · '+a.label;im.referrerPolicy='no-referrer';im.style.cssText='display:block;width:100%;max-height:210px;object-fit:contain;border-radius:7px;margin:8px 0 2px;background:#f0f3f8';im.onerror=()=>{im.remove();el('p','Imagen no disponible en esta conexión.',mediaBox)};im.onload=()=>{im.onload=null;if(source?.isPopupOpen?.())source.getPopup()?.update()};im.src=a.url;
   }else el('p','Vista directa no disponible.',mediaBox);
   link(mediaBox,'Abrir imagen ↗',a.url);if(a.source&&a.source!==a.url)link(mediaBox,'Fuente original',a.source);if(a.credit)el('small',a.credit,mediaBox)
  }
  menu.onchange=()=>choose(Number(menu.value));choose(0);
 }).catch(()=>{notice.textContent='No se pudo cargar la galería. Cerrá y volvé a tocar el punto.'});
 return box;
}
const wbStyle=document.createElement('style');wbStyle.textContent='.wb-pilot-popup .leaflet-popup-content{max-height:min(420px,58dvh);overflow-y:auto;overflow-x:hidden}.wb-pilot-popup .leaflet-popup-content p{margin:6px 0}.wb-pilot-gallery a{overflow-wrap:anywhere}';document.head.append(wbStyle);
const wbPopupOptions={className:'wb-pilot-popup',maxWidth:310,minWidth:230,maxHeight:Math.min(400,Math.round(window.innerHeight*.54)),autoPanPadding:[10,10]};


function validCoord(c){return Array.isArray(c)&&c.length===2&&c.every(Number.isFinite)&&Math.abs(c[0])<=90&&Math.abs(c[1])<=180}
function groupByCoordinate(items,aliases={},config={}){
 const groups=new Map(),pending=[],byId=new Map(items.map(x=>[x.id,x])),waypoints=new Map((config.waypoints||[]).map(w=>[w.id,w]));
 for(const item of items){
  let coords=item.coords,reference;
  if(!validCoord(coords)){
   // Reference placement does not alter the camera GPS in the source item or catalog.
   const waypoint=item.kind==='spot'?waypoints.get(config.spotWaypointRefs?.[item.id]):null;
   if(!validCoord(waypoint?.coordinates)){pending.push(item);continue}
   coords=waypoint.coordinates;reference=waypoint;
  }else{
   const anchor=byId.get(aliases[item.id]);const close=validCoord(anchor?.coords)&&Math.hypot((item.coords[0]-anchor.coords[0])*111195,(item.coords[1]-anchor.coords[1])*111195*Math.cos(anchor.coords[0]*Math.PI/180))<=5;
   if(close)coords=anchor.coords;
  }
  const key=coords.join(',');
  if(!groups.has(key))groups.set(key,{coords,items:[]});
  const group=groups.get(key);
  if(reference){
   group.referenceName=group.referenceName||reference.name;
   group.items.push({...item,referenceAnchor:reference.id});
  }else group.items.push(item);
 }
 return {groups:[...groups.values()],pending};
}
function groupName(g){return g.items.find(r=>r.kind==='cine')?.place||g.referenceName||g.items[0].place}
function groupCounts(g){const films=g.items.filter(r=>r.kind==='cine').length,spots=g.items.length-films;return [films?'🎬 '+films:null,spots?'📸 '+spots:null].filter(Boolean).join(' · ')}
/* A cluster is only a visual zoom control, never a merger of locations or galleries. */
function compactMapMarkers(map,markers){
 const clusters=L.layerGroup().addTo(map);
 function refresh(){
  if(!Number.isFinite(map.getZoom()))return;
  clusters.clearLayers();
  const zoom=map.getZoom(),points=markers.map(m=>map.project(m.group.coords,zoom)),parent=markers.map((_,i)=>i);
  function root(i){while(parent[i]!==i){parent[i]=parent[parent[i]];i=parent[i]}return i}
  if(zoom<19)for(let i=0;i<points.length;i++)for(let j=0;j<i;j++)if(points[i].distanceTo(points[j])<42){const a=root(i),b=root(j);if(a!==b)parent[a]=b}
  const components=new Map();
  markers.forEach((m,i)=>{const key=root(i);if(!components.has(key))components.set(key,[]);components.get(key).push(m)});
  for(const members of components.values()){
   if(members.length===1){if(!map.hasLayer(members[0].marker))members[0].marker.addTo(map);continue}
   members.forEach(m=>{if(map.hasLayer(m.marker))map.removeLayer(m.marker)});
   const bounds=L.latLngBounds(members.map(m=>m.group.coords)),count=members.length;
   const cluster=L.marker(bounds.getCenter(),{icon:L.divIcon({className:'wb-photo-cluster',html:String(count),iconSize:[34,34],iconAnchor:[17,17]}),title:count+' ubicaciones cercanas · acercar',alt:count+' ubicaciones cercanas · acercar',zIndexOffset:300});
   cluster.on('click',()=>{map.closePopup();const next=Math.min(19,Math.max(map.getZoom()+1,map.getBoundsZoom(bounds,false,L.point(90,90))));map.setView(bounds.getCenter(),next,{animate:false});refresh()});
   clusters.addLayer(cluster);
  }
 }
 map.on('zoomend',refresh);
 return refresh;
}

async function mountPhotoRoute(section,definition){
 const label=section.querySelector('[data-wb-status]'),target=section.querySelector('[data-wb-map]'),pendingBox=section.querySelector('[data-wb-pending]');
 const routeInfo=section.querySelector('[data-wb-route-info]');
 try{
  const {config,items}=await loadPhotographicRoute(definition.path,definition.id,definition.day||3);if(!section.isConnected)return;
  const {groups,pending}=groupByCoordinate(items,config.markerAliases||{},config);if(!groups.length)throw Error('Sin coordenadas disponibles');
  const waypointOrder=new Map(config.waypoints.map((w,i)=>[w.coordinates.join(','),i]));
  groups.sort((a,b)=>(waypointOrder.get(a.coords.join(','))??Infinity)-(waypointOrder.get(b.coords.join(','))??Infinity));
  const map=L.map(target,{maxZoom:19,zoomSnap:.25,zoomDelta:.5,scrollWheelZoom:false});
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',maxZoom:19}).addTo(map);
  const geometry=[];
  for(const part of config.route.sections){
   const coords=(part.geometry?.coordinates||[]).map(c=>[c[1],c[0]]).filter(validCoord);
   if(coords.length<2)throw Error('Geometría peatonal incompleta');
   geometry.push(...coords);
   L.polyline(coords,{color:'#fff',weight:8,opacity:.78,interactive:false}).addTo(map);
   L.polyline(coords,{color:config.color,weight:5,opacity:.95,interactive:false}).addTo(map);
  }
  const markers=[];
  for(const g of groups){
   const primary=g.items[0],hasCine=g.items.some(r=>r.kind==='cine'),hasSpots=g.items.some(r=>r.kind==='spot'),mixed=hasCine&&hasSpots;
   const kind=g.items.some(x=>x.id==='CIN-D03-V4-WB-01')?'⭐':config.compactMarkers?(hasCine?'🎬':'📸'):g.items.length>1?'🎬'+g.items.length:primary.kind==='spot'?'📸':'🎬';
   const markerLabel=config.compactMarkers?groupName(g)+' · '+groupCounts(g):g.items.map(r=>r.title).join(' · ');
   const icon=L.divIcon({className:'wb-photo-marker'+(config.compactMarkers&&mixed?' wb-photo-mixed':''),html:kind+(config.compactMarkers&&mixed?'<span class="wb-photo-mixed-badge">📸</span>':''),iconSize:[27,27],iconAnchor:[13.5,13.5],popupAnchor:[0,-12]});
   const marker=L.marker(g.coords,{icon,title:markerLabel,alt:markerLabel,zIndexOffset:kind==='⭐'?200:0}).addTo(map);
   marker.bindPopup(src=>photoRoutePopup(src,g.items),wbPopupOptions);
   const tip=document.createElement('span');tip.textContent=markerLabel;marker.bindTooltip(tip);
   markers.push({marker,group:g});
  }
  const bounds=L.latLngBounds([...geometry,...groups.map(g=>g.coords)]);
  let refresh=()=>{};
  if(config.compactMarkers){
   const legend=document.createElement('span');legend.className='wb-compact-help';legend.textContent='🎬📸 Mismo lugar · número = puntos cercanos (tocá para acercar)';
   section.querySelector('.wb-pilot-toolbar').append(legend);
  }
  const fit=()=>{map.closePopup();map.fitBounds(bounds,{padding:[24,24],maxZoom:config.route.sections.length?19:16});refresh()};
  fit();if(config.compactMarkers){refresh=compactMapMarkers(map,markers);refresh()}requestAnimationFrame(()=>{if(section.isConnected){map.invalidateSize();fit()}});
  section.querySelector('[data-wb-fit]').onclick=fit;
  const minutes=Math.round(config.route.durationSeconds/60),dist=(config.route.distanceMeters/1000).toLocaleString('es',{maximumFractionDigits:1,minimumFractionDigits:1});
  routeInfo.textContent=config.route.sections.length?dist+' km · '+Math.floor(minutes/60)+' h '+String(minutes%60).padStart(2,'0')+' min a pie, sin paradas · '+config.start+' → '+config.end:'Referencias independientes · sin recorrido peatonal entre los puntos.';
  if(!config.route.sections.length)section.querySelector('[data-wb-line]').parentElement.hidden=true;
  if(config.day!==3&&config.notes){const n=section.querySelector('[data-wb-note]');n.textContent=config.notes;n.hidden=false;}
  const countFilms=items.filter(r=>r.kind==='cine').length,countSpots=items.filter(r=>r.kind==='spot').length,missing=config.sceneIds.length+config.spotIds.length-items.length;
  const changed=items.filter(r=>validCoord(r.coords)&&(!config.coordinateSnapshot[r.id]||r.coords.join(',')!==config.coordinateSnapshot[r.id].join(',')));
  const referenced=groups.reduce((n,g)=>n+g.items.filter(r=>r.referenceAnchor).length,0);
  label.textContent=groups.length+(config.compactMarkers?' ubicaciones fotográficas':' puntos GPS de referencia')+' · '+countFilms+' Cine · '+countSpots+' Photo Spots · '+(config.compactMarkers?referenced+' con ubicación referencial, '+pending.length+' sin ubicación asignada.':pending.length+' sin GPS de cámara.')+(missing?' '+missing+' referencias ya no están activas en el catálogo.':'')+(changed.length?' '+changed.length+' GPS nuevos o modificados: trazado por recalcular.':'')+(config.day!==3&&items.some(r=>r.candidate)?' '+items.filter(r=>r.candidate).length+' referencias pendientes de aprobación.':'');
  const pointBox=section.querySelector('[data-wb-points]'),pointList=pointBox.querySelector('[data-wb-point-list]');
  pointBox.querySelector('summary').textContent='Ir directamente a un punto ('+groups.length+')';
  for(const {marker,group:g} of markers){
   const row=document.createElement('div');row.className='wb-pending-row';
   const name=document.createElement('span');name.textContent=config.compactMarkers?groupName(g)+' · '+groupCounts(g):g.items.map(r=>r.title).join(' · ')+' — '+g.items[0].place;row.append(name);
   const b=document.createElement('button');b.type='button';b.textContent='Ver punto';b.onclick=()=>{target.scrollIntoView({block:'center'});map.invalidateSize();if(config.compactMarkers){map.setView(g.coords,19,{animate:false});refresh()}else map.setView(g.coords,19);marker.openPopup()};row.append(b);pointList.append(row);
  }
  const summary=pendingBox.querySelector('summary');summary.textContent=pending.length+' referencias sin GPS de cámara';
  const list=pendingBox.querySelector('[data-wb-list]');list.replaceChildren();
  let previousArea='';
  for(const r of pending){
   const area=r.area||r.place||'Ubicación pendiente';
   if(area!==previousArea){const h=document.createElement('h3');h.textContent=area;h.style.cssText='font-size:15px;margin:14px 0 4px';list.append(h);previousArea=area}
   const row=document.createElement('div');row.className='wb-pending-row';
   const name=document.createElement('span');name.textContent=r.title+' · '+r.id;row.append(name);
   const button=document.createElement('button');button.type='button';button.textContent='Ver foto';button.onclick=()=>{if(r.kind==='cine'){window.europaCineOpenScene=r.id;location.hash='#cine'}else{window.europaPhotoSpotOpen={day:config.day,id:r.id};location.hash='#photo-spots'}};row.append(button);list.append(row);
  }
  pendingBox.hidden=!pending.length;
 }catch(e){label.textContent='No se pudo cargar la ruta: '+e.message;console.error(e)}
}
function renderPhotoRoute(){
 if(location.hash!=='#mapas')return;
 const wrap=document.querySelector('.operational-maps');
 if(!wrap||wrap.querySelector('[data-wb-pilot]'))return;
 const nav=document.createElement('div');nav.className='wb-day-jump';
 const dayLabel=document.createElement('label');dayLabel.textContent='Ir al día';dayLabel.htmlFor='wb-map-day';nav.append(dayLabel);
 const select=document.createElement('select');select.id='wb-map-day';select.setAttribute('aria-label','Ir al día de mapas');
 const initial=document.createElement('option');initial.value='';initial.textContent='Elegí una jornada';select.append(initial);
 const unique=new Map();
 for(const section of wrap.querySelectorAll('.operational-day[data-day]')){
  if(!unique.has(section.dataset.day)){unique.set(section.dataset.day,section);const option=document.createElement('option');option.value=section.dataset.day;option.textContent=section.querySelector('h2').textContent.replace(/ — Día 03.*$/,'');select.append(option)}
 }
 select.onchange=()=>{const section=unique.get(select.value);if(section){section.scrollIntoView({block:'start',behavior:'smooth'});select.value=''}};
 nav.append(select);wrap.querySelector('h2')?.after(nav);
 const anchors=new Map();
 for(const definition of routeDefinitions){
  const day=definition.day||3;
  const last=anchors.get(day)||wrap.querySelector('.operational-day[data-day="'+day+'"][data-cine-mode="far"]')||wrap.querySelector('.operational-day[data-day="'+day+'"]');
  if(!last)continue;
  const section=document.createElement('section');
  section.dataset.wbPilot='true';section.dataset.wbRoute=definition.id;section.className='wb-photo-pilot';section.style.borderColor=definition.border;
  section.innerHTML="<h2></h2><p data-wb-route-info>Cargando recorrido…</p><p data-wb-note hidden style=\"font-size:13px;color:#cbd5e1;margin:6px 0\"></p><div class=\"wb-pilot-toolbar\"><span>📸 Photo Spot</span><span>🎬 Cine</span><span data-wb-priority>⭐ 007 prioritario</span><span><i data-wb-line style=\"display:inline-block;width:18px;height:4px;background:currentColor;vertical-align:middle\"></i> Recorrido a pie</span><button type=\"button\" data-wb-fit>Ver todos los puntos</button></div><div data-wb-map></div><p data-wb-status role=\"status\">Cargando puntos fotográficos…</p><details data-wb-points><summary>Ir directamente a un punto</summary><div data-wb-point-list></div></details><details data-wb-pending hidden><summary>Photo Spots sin GPS de cámara</summary><p>Referencias disponibles por ubicación. No se colocan en posiciones inventadas.</p><div data-wb-list></div></details>";
  section.querySelector('h2').textContent=definition.heading;
  if(day!==3)section.querySelector('[data-wb-priority]').remove();
  section.querySelector('[data-wb-line]').style.background=definition.color;
  section.querySelector('[data-wb-map]').setAttribute('aria-label',definition.label);
  last.after(section);anchors.set(day,section);
  const observer=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){observer.disconnect();mountPhotoRoute(section,definition)}},{rootMargin:'200px'});
  observer.observe(section);
 }
}
const separateStyle=document.createElement('style');separateStyle.textContent='.wb-day-jump{display:flex;align-items:center;gap:8px;padding:8px 10px;background:#17263a;border:1px solid #475569;border-radius:9px;margin:8px 0 16px;position:sticky;top:0;z-index:450}.wb-day-jump label{flex-shrink:0;font-size:13px}.wb-day-jump select{min-width:0;flex:1;margin:0;background:#22354d;color:#fff;border:1px solid #64748b;border-radius:6px;padding:8px;font:inherit;font-size:13px}.operational-day{scroll-margin-top:72px}.wb-photo-pilot{margin:16px 0 28px;padding:12px;border:2px solid #36a366;border-radius:12px}.wb-photo-pilot h2{margin:0 0 10px;font-size:20px}.wb-photo-pilot [data-wb-map]{height:62dvh;min-height:340px;max-height:540px;border-radius:8px}.wb-pilot-toolbar{display:flex;align-items:center;flex-wrap:wrap;gap:9px;margin:8px 0;font-size:12px}.wb-photo-pilot button{padding:7px 10px;border:1px solid #64748b;background:#253b58;color:#fff;border-radius:6px}.wb-photo-marker{background:#203b59;color:#fff;border:2px dashed #f9d66b;border-radius:50%;box-shadow:0 1px 5px #0009;display:grid;place-items:center;font-size:14px}.wb-photo-cluster{display:grid;place-items:center;border:2px solid #fff;border-radius:50%;background:#166c72;color:#fff;font-weight:800;font-size:15px;box-shadow:0 1px 5px #0009}.wb-photo-mixed{border-color:#7dd3fc}.wb-photo-mixed-badge{position:absolute;bottom:-3px;right:-5px;font-size:10px;padding:1px;border-radius:50%;background:#203b59;line-height:1.1}.wb-compact-help{display:block;flex-basis:100%;color:#cbd5e1}.wb-pending-row{display:flex;align-items:center;justify-content:space-between;gap:9px;padding:7px 0;border-bottom:1px solid #475569}.wb-pending-row span{min-width:0;overflow-wrap:anywhere}.wb-pending-row button{flex-shrink:0}.wb-photo-pilot [data-wb-status],.wb-photo-pilot [data-wb-route-info]{font-size:13px;color:#e2e8f0;margin:10px 0}.wb-photo-pilot details{margin-top:8px}.wb-photo-pilot summary{cursor:pointer}';document.head.append(separateStyle);
window.addEventListener('hashchange',()=>queueMicrotask(renderPhotoRoute));queueMicrotask(renderPhotoRoute);
})();