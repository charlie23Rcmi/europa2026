(()=>{'use strict';
/* Piloto visual: Westminster Bridge (D03), datos siempre leídos del catálogo. */
const wbSceneIds=['DISC-007-009','DISC-MI-010','CIN-D03-V4-WB-01'];
const wbPointIds=new Set(['extra-d3-proposal-1','d3-14','extra-d3-pdf-1']);
let wbDataPromise;
function loadWestminsterGallery(){
 if(!wbDataPromise)wbDataPromise=Promise.all([
  fetch('data/cine-unified.json',{cache:'no-store'}).then(r=>{if(!r.ok)throw Error('Cine HTTP '+r.status);return r.json()}).then(d=>{if(!Array.isArray(d.records))throw Error('Catálogo Cine inválido');return d.records}),
  fetch('laboratorio/photo-spots/data/day-3.json',{cache:'no-store'}).then(r=>{if(!r.ok)throw Error('Photo Spots HTTP '+r.status);return r.json()}),
  fetch('data/cine-external-preview.json',{cache:'no-store'}).then(r=>r.ok?r.json():{}).catch(()=>({}))
 ]).then(([cine,spots,preview])=>{
  const previews=new Set((preview.urls||[]).map(europaCineModel.url).filter(Boolean));
  const enabled=(r,a)=>!r.withdrawn&&!r.exceptions?.displaySuppression&&a.url&&!/reject|rechaz|suppress|withdraw|not proposed|not authorized|unrelated|no display/i.test([a.status,a.approval,a.approvalStatus,a.directorApproval?.status,r.approval?.[a.id]].filter(v=>typeof v==='string').join(' '));
  const canPreview=(r,a)=>a.redistributionAuthorized===true||(/^CC BY(-SA)? (2\.0|3\.0|4\.0)$/.test(a.license||'')&&a.author&&europaCineModel.url(a.source||a.sourcePageUrl))||previews.has(a.url)&&!/unrelated|no display|not authorized|protected/i.test([a.status,a.match,a.verification].filter(v=>typeof v==='string').join(' '));
  const films=wbSceneIds.map(id=>cine.find(r=>r.id===id)).filter(Boolean).map(raw=>{
   const r=europaCineModel.normalize(raw),media=[];
   for(const [role,label] of [['A','Fotograma A'],['B','Lugar real B']]){
    const refs=r.media[role].filter(a=>enabled(r,a));if(!refs.length&&role==='A')media.push({label,missing:true});
    refs.forEach((a,i)=>media.push({label:label+(refs.length>1?' '+(i+1):''),url:a.url,source:europaCineModel.url(a.source||a.sourcePageUrl),preview:canPreview(r,a),instagram:a.embedType==='instagram',credit:[a.author,a.license].filter(Boolean).join(' · ')}))
   }
   return {id:r.id,title:r.production,kind:'cine',minute:r.timestamp?.value||'',coords:r.location.coordinates,precision:r.location.precision||'',media}
  });
  const photos=(spots.points||[]).filter(p=>wbPointIds.has(p.id)).flatMap(p=>(p.spots||[]).filter(s=>s.status==='approved'&&(p.id==='extra-d3-proposal-1'||/Westminster Bridge/i.test(s.subjectLocation?.name||''))).map(s=>{
   const target=s.images?.target||{},ig=europaCineModel.url(target.instagramUrl),url=ig||europaCineModel.url(s.url||target.directUrl);
   return{id:s.id,title:s.title,kind:'spot',coords:[s.cameraLocation?.latitude,s.cameraLocation?.longitude],precision:s.cameraLocation?.accuracy||'',media:[{label:'Photo Spot',url,preview:true,instagram:!!ig,source:europaCineModel.url(target.sourcePageUrl)}]}
  }));
  const messi=photos.find(s=>s.id==='PS-D03-P27-06');return [...(messi?[messi]:[]),...films,...photos.filter(s=>s!==messi)]
 }).catch(e=>{wbDataPromise=null;throw e});
 return wbDataPromise;
}
function westminsterPopup(source,items){
 const box=document.createElement('div');box.className='wb-pilot-gallery';box.style.cssText='width:min(290px,calc(100vw - 94px));font:14px/1.35 system-ui,sans-serif;color:#17243a';
 const el=(tag,label,parent=box)=>{const n=document.createElement(tag);if(label!=null)n.textContent=label;parent.append(n);return n};
 const button=(p,label,fn)=>{const b=el('button',label,p);b.type='button';b.style.cssText='background:#244e82;color:#fff;border:0;border-radius:6px;padding:8px 10px;margin:0;cursor:pointer;font:inherit';b.onclick=fn;return b};
 const link=(p,label,url)=>{const u=europaCineModel.url(url);if(!u)return;const a=el('a',label,p);a.href=u;a.target='_blank';a.rel='noopener noreferrer';a.style.cssText='display:block;margin-top:4px;color:#1459a6';return a};
 const title=el('strong','Westminster Bridge');title.style.cssText='display:block;font-size:17px;margin-bottom:7px';
 const notice=el('p','Cargando fotografías…');notice.setAttribute('role','status');let bound=false;const reflow=()=>{const p=source?.getPopup?.();if(!p)return;if(!bound){bound=true;p.setContent(box)}else if(source.isPopupOpen?.())p.update()};
 Promise.resolve(items).then(items=>{
  notice.remove();if(!items.length){el('p','No hay referencias disponibles.');return}
  let current=0,photo=0;
  const nav=el('div',null);nav.style.cssText=items.length>1?'display:flex;align-items:center;gap:5px;margin-bottom:8px':'display:none';
  const previous=button(nav,'‹',()=>choose(current-1));previous.setAttribute('aria-label','Referencia anterior');
  const menu=el('select',null,nav);menu.setAttribute('aria-label','Elegir escena o Photo Spot');menu.style.cssText='min-width:0;flex:1;font:inherit;padding:6px;color:#17243a;background:white;border:1px solid #a4b5ca;border-radius:6px;margin:0';
  items.forEach((r,i)=>{const op=el('option',(r.kind==='cine'?'🎬 ':'📸 ')+r.title,menu);op.value=String(i)});
  const next=button(nav,'›',()=>choose(current+1));next.setAttribute('aria-label','Referencia siguiente');
  const panel=el('div',null);const mediaBox=el('div',null);const footer=el('div',null);footer.style.marginTop='8px';
  function choose(i){if(i<0||i>=items.length)return;current=i;photo=0;menu.value=String(i);previous.disabled=i===0;next.disabled=i===items.length-1;previous.style.opacity=previous.disabled?'.45':'1';next.style.opacity=next.disabled?'.45':'1';draw();reflow()}
  function draw(){
   const r=items[current];panel.replaceChildren();mediaBox.replaceChildren();footer.replaceChildren();
   const h=el('strong',(r.kind==='cine'?'🎬 ':'📸 ')+r.title,panel);h.style.cssText='font-size:15px;display:block';
   const code=el('small',r.id+(r.minute?' · '+r.minute:''),panel);code.style.cssText='display:block;color:#536477;margin:3px 0 7px;overflow-wrap:anywhere';
   const precision=el('small',validCoord(r.coords)?'GPS de referencia; encuadre por confirmar.':'GPS de cámara pendiente.',panel);precision.style.cssText='display:block;color:#536477;margin:0 0 5px';
   const action=button(footer,r.kind==='cine'?'Ver escena en Cine':'Ver Photo Spot',()=>{
    if(r.kind==='cine'){window.europaCineOpenScene=r.id;location.hash='#cine'}
    else{window.europaPhotoSpotOpen={day:3,id:r.id};location.hash='#photo-spots'}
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
function groupByCoordinate(items){
 const groups=new Map(),pending=[];
 for(const item of items){
  if(!validCoord(item.coords)){pending.push(item);continue}
  const key=item.coords.join(',');
  if(!groups.has(key))groups.set(key,{coords:item.coords,items:[]});
  groups.get(key).items.push(item);
 }
 return {groups:[...groups.values()],pending};
}
async function mountPhotoPilot(section){
 const label=section.querySelector('[data-wb-status]'),target=section.querySelector('[data-wb-map]'),pendingBox=section.querySelector('[data-wb-pending]');
 try{
  const items=await loadWestminsterGallery();if(!section.isConnected)return;
  const {groups,pending}=groupByCoordinate(items);if(!groups.length)throw Error('Sin coordenadas disponibles');
  const map=L.map(target,{maxZoom:19,zoomSnap:.25,zoomDelta:.5,scrollWheelZoom:false});
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',maxZoom:19}).addTo(map);
  const markers=[];
  for(const g of groups){
   const primary=g.items[0],kind=g.items.length>1?'📸🎬':primary.id==='CIN-D03-V4-WB-01'?'⭐':primary.kind==='spot'?'📸':'🎬';
   const icon=L.divIcon({className:'wb-photo-marker',html:kind,iconSize:[27,27],iconAnchor:[13.5,13.5],popupAnchor:[0,-12]});
   const marker=L.marker(g.coords,{icon,title:g.items.map(r=>r.title).join(' · '),alt:g.items.map(r=>r.title).join(' · ')}).addTo(map);
   marker.bindPopup(src=>westminsterPopup(src,g.items),wbPopupOptions);marker.bindTooltip(g.items.map(r=>r.title).join(' · '));markers.push(marker);
  }
  const bounds=L.latLngBounds(groups.map(g=>g.coords));
  const fit=()=>map.fitBounds(bounds,{padding:[24,24],maxZoom:19});
  fit();requestAnimationFrame(()=>{if(section.isConnected){map.invalidateSize();fit()}});
  section.querySelector('[data-wb-fit]').onclick=()=>fit();
  label.textContent=groups.length+' puntos de referencia con GPS · '+pending.length+' Photo Spots pendientes de GPS de cámara.';
  const summary=pendingBox.querySelector('summary');summary.textContent=pending.length+' Photo Spots sin GPS de cámara';
  const list=pendingBox.querySelector('[data-wb-list]');list.replaceChildren();
  for(const r of pending){
   const row=document.createElement('div');row.className='wb-pending-row';
   const name=document.createElement('span');name.textContent=r.title+' · '+r.id;row.append(name);
   const button=document.createElement('button');button.type='button';button.textContent='Ver foto';button.onclick=()=>{window.europaPhotoSpotOpen={day:3,id:r.id};location.hash='#photo-spots'};row.append(button);list.append(row);
  }
  pendingBox.hidden=!pending.length;
 }catch(e){label.textContent='No se pudo cargar el piloto: '+e.message;console.error(e)}
}
function renderPhotoPilot(){
 if(location.hash!=='#mapas')return;
 const wrap=document.querySelector('.operational-maps');
 if(!wrap||wrap.querySelector('[data-wb-pilot]'))return;
 const last=wrap.querySelector('.operational-day[data-day="3"][data-cine-mode="far"]')||wrap.querySelector('.operational-day[data-day="3"]');
 if(!last)return;
 const section=document.createElement('section');
 section.dataset.wbPilot='true';section.className='wb-photo-pilot';
 section.innerHTML='<h2>Día 03 · Ruta fotográfica principal — Piloto Westminster Bridge</h2><div class="wb-pilot-toolbar"><span>📸 Photo Spot</span><span>🎬 Cine</span><span>⭐ 007 prioritario</span><button type="button" data-wb-fit>Ver todos los puntos</button></div><div data-wb-map aria-label="Mapa fotográfico de Westminster Bridge"></div><p data-wb-status role="status">Cargando puntos del puente…</p><details data-wb-pending hidden><summary>Photo Spots sin GPS de cámara</summary><p>No se colocan en una posición inventada.</p><div data-wb-list></div></details>';
 last.after(section);
 const observer=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){observer.disconnect();mountPhotoPilot(section)}},{rootMargin:'200px'});
 observer.observe(section);
}
const separateStyle=document.createElement('style');separateStyle.textContent='.wb-photo-pilot{margin:16px 0 28px;padding:12px;border:2px solid #36a366;border-radius:12px}.wb-photo-pilot h2{margin:0 0 10px;font-size:20px}.wb-photo-pilot [data-wb-map]{height:62dvh;min-height:340px;max-height:540px;border-radius:8px}.wb-pilot-toolbar{display:flex;align-items:center;flex-wrap:wrap;gap:9px;margin:8px 0;font-size:12px}.wb-photo-pilot button{padding:7px 10px;border:1px solid #64748b;background:#253b58;color:#fff;border-radius:6px}.wb-photo-marker{background:#203b59;color:#fff;border:2px dashed #f9d66b;border-radius:50%;box-shadow:0 1px 5px #0009;display:grid;place-items:center;font-size:14px}.wb-pending-row{display:flex;align-items:center;justify-content:space-between;gap:9px;padding:7px 0;border-bottom:1px solid #475569}.wb-photo-pilot [data-wb-status]{font-size:13px;color:#e2e8f0;margin:10px 0}.wb-photo-pilot details{margin-top:8px}.wb-photo-pilot summary{cursor:pointer}';document.head.append(separateStyle);
window.addEventListener('hashchange',()=>queueMicrotask(renderPhotoPilot));queueMicrotask(renderPhotoPilot);

})();