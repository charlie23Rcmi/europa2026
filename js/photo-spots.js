
let psPreviewGeneration=0;
async function psPreviewRender(){
 const generation=++psPreviewGeneration;if(location.hash!=='#photo-spots')return;
 const active=()=>generation===psPreviewGeneration&&location.hash==='#photo-spots';
 const root=document.getElementById('app');root.replaceChildren();
 const e=(tag,t,parent,cls)=>{const n=document.createElement(tag);if(t!=null)n.textContent=t;if(cls)n.className=cls;if(parent)parent.append(n);return n};
 const page=e('section',null,root,'ps-preview');const back=e('a','← Inicio',page);back.href='#inicio';
 const hero=e('section',null,page,'ps-panel');e('small','EUROPA 2026 · SIDE MISSIONS · V0.7.54m',hero);e('h1','Photo Spots',hero);e('p','Días documentados · fotografías y validación',hero);
 e('p','Solo se muestran imágenes que cargan, sin duplicados. Las preselecciones nuevas pueden aprobarse o rechazarse. Las decisiones locales se exportan para consolidar en GitHub.',hero,'ps-note');
 const status=e('p','Preparando fotografías…',page);status.setAttribute('role','status');
 const decisionKey='europa2026.photo-spots.decisions.v1';let decisions={};try{decisions=JSON.parse(localStorage.getItem(decisionKey)||'{}')||{}}catch{}
 const controls=e('div',null,page,'ps-panel');const note=e('p','Las decisiones se guardan en este navegador. Exporta el JSON para que el coordinador las registre en GitHub.',controls);
 const exportBtn=e('button','Exportar decisiones',controls);exportBtn.onclick=()=>{const payload={schemaVersion:1,category:'photo_spots',exportedAt:new Date().toISOString(),decisions:Object.values(decisions)};const u=URL.createObjectURL(new Blob([JSON.stringify(payload,null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=u;a.download='europa2026-photo-spots-decisiones.json';a.click();setTimeout(()=>URL.revokeObjectURL(u),1000)};
 const filter=e('select',null,controls);for(const [v,t] of [['all','Todas las fotografías'],['pending','Pendientes de aprobar'],['approved','Aprobadas'],['rejected','Rechazadas en este navegador']]){const o=e('option',t,filter);o.value=v}
 const cards=[];const current=(x,url)=>{const d=decisions[x.id];return x.userApproval?.status==='approved'?'approved':d&&d.directUrl===url?d.status:'pending'};
 function applyFilter(){for(const z of cards)z.card.hidden=filter.value==='all'?z.state==='rejected':z.state!==filter.value;for(const pn of pointNodes.values()){const n=cards.filter(z=>z.pn===pn&&!z.card.hidden).length;pn.el.hidden=!n;pn.title.textContent=pn.name+' · '+n+' fotografías'}for(const d of dayStats.values()){const n=cards.filter(z=>z.d===d&&!z.card.hidden).length;d.el.hidden=!n;d.title.textContent=d.label+' · '+n+' fotografías'}note.textContent='Decisiones locales: '+Object.keys(decisions).length+' · Exporta el JSON para registrarlas en GitHub.'}
 filter.onchange=applyFilter;
 const get=async path=>{const r=await fetch(path,{cache:'no-cache'});if(!r.ok)throw Error('HTTP '+r.status);return r.json()};
 const safeUrl=v=>{try{const u=new URL(v);if(u.protocol!=='https:')return null;u.hash='';return u.href}catch{return null}};
 function link(parent,label,url){const v=safeUrl(url);if(!v)return;const a=e('a',label,parent);a.href=v;a.target='_blank';a.rel='noopener noreferrer'}
 function loadImage(url,cors=false,timeout=12000){return new Promise(resolve=>{const im=new Image();let done=false;const finish=ok=>{if(done)return;done=true;clearTimeout(t);im.onload=im.onerror=null;resolve(ok&&im.naturalWidth>0?im:null)};const t=setTimeout(()=>{finish(false);im.removeAttribute('src')},timeout);im.referrerPolicy='no-referrer';if(cors)im.crossOrigin='anonymous';im.onload=()=>finish(true);im.onerror=()=>finish(false);im.src=url})}
 function fingerprint(im){try{const cv=document.createElement('canvas');cv.width=24;cv.height=24;const cx=cv.getContext('2d',{willReadFrequently:true});cx.drawImage(im,0,0,24,24);const a=cx.getImageData(0,0,24,24).data;let h1=2166136261,h2=0;for(let k=0;k<a.length;k+=4){const v=(a[k]>>3)*1024+(a[k+1]>>3)*32+(a[k+2]>>3);h1=Math.imul(h1^v,16777619);h2=(Math.imul(h2,31)+v)>>>0}return [Math.round(im.naturalWidth/im.naturalHeight*100),h1>>>0,h2].join(':')}catch{return null}}
 const chosen=routeRead()['london-hotel'];const hotels={'hi-west':'Holiday Inn London West','pp-royal':'Park Plaza London Park Royal'};
 e('p',hotels[chosen]?'Hotel seleccionado: '+hotels[chosen]+'. Se oculta la alternativa no seleccionada en el día 02.':'Hotel sin selección: se muestran ambas alternativas del día 02.',page,'ps-note');
 const output=e('div',null,page);const seenUrls=new Set(),seenPixels=new Set();let accepted=0,failed=0,duplicates=0,processed=0,total=0,documentErrors=0;
 const dayStats=new Map();const pointNodes=new Map();
 function update(){status.textContent=processed+' / '+total+' referencias comprobadas · '+accepted+' visibles · '+failed+' sin carga · '+duplicates+' duplicadas'+(documentErrors?' · '+documentErrors+' documentos con error':'')}
 function makeCard(p,j,x,im){let d=dayStats.get(p.day);if(!d){const el=e('details',null,output,'ps-panel');el.open=p.day===2;const title=e('summary','',el);d={el,title,count:0,label:'Día '+String(p.day).padStart(2,'0')+' · '+new Intl.DateTimeFormat('es-GT',{day:'numeric',month:'short',timeZone:'UTC'}).format(new Date(Date.UTC(2026,11,19+p.day)))};dayStats.set(p.day,d)}
 let pn=pointNodes.get(p.inventoryId);if(!pn){const el=e('details',null,d.el,'ps-panel');const title=e('summary','',el);const grid=e('div',null,el,'ps-grid');pn={el,title,grid,count:0,name:p.name};pointNodes.set(p.inventoryId,pn)}
 const c=e('article',null,pn.grid,'ps-card');e('small',x.id,c);e('h3',x.title,c);im.alt=x.title;im.decoding='async';c.append(im);const url=safeUrl(x.images?.target?.directUrl);const badge=e('small','',c);const record={card:c,pn,d,state:current(x,url)};cards.push(record);
 function paint(){badge.textContent=record.state==='approved'?'✓ Aprobada':record.state==='rejected'?'Rechazada':'Pendiente de aprobación';badge.className=record.state==='approved'?'ps-ok':'ps-warning';for(const btn of c.querySelectorAll('[data-ps-decision]'))btn.setAttribute('aria-pressed',String(btn.dataset.psDecision===record.state))}
 if(x.userApproval?.status!=='approved'){const actions=e('div',null,c,'ps-links');for(const [v,t] of [['approved','✓ Aprobar'],['rejected','× Rechazar'],['pending','Pendiente']]){const btn=e('button',t,actions);btn.type='button';btn.dataset.psDecision=v;btn.onclick=()=>{const next={...decisions,[x.id]:{id:x.id,inventoryId:p.inventoryId,day:p.day,document:p.document,directUrl:url,status:v,decidedAt:new Date().toISOString()}};try{localStorage.setItem(decisionKey,JSON.stringify(next));decisions=next;record.state=v;paint();applyFilter()}catch{note.textContent='No se pudo guardar la decisión en este navegador.'}}}}
 paint();
 e('p',x.description||'',c);if(x.photography?.instructions)e('p',x.photography.instructions,c);
 const loc=x.cameraLocation||{};const geo=Number.isFinite(loc.latitude)&&Number.isFinite(loc.longitude);
 e('small',geo?'Coordenadas registradas · '+(loc.accuracy||'precisión pendiente'):loc.accuracy==='non_fixed'?'Posición no fija (desde el avión)':'Posición exacta de cámara pendiente',c);
 if(x.logistics?.photoMinutes!=null)e('small','Tiempo fotográfico estimado: '+x.logistics.photoMinutes+' min',c);
 if(x.logistics?.access)e('small','Acceso: '+x.logistics.access,c);
 const links=e('div',null,c,'ps-links');const target=x.images?.target||{};link(links,'Fuente original',target.sourcePageUrl);link(links,'Imagen registrada',target.directUrl);if(geo)link(links,'Ubicación de cámara',loc.googleMapsUrl);
 const real=x.images?.realLocation||{};if(safeUrl(real.directUrl))link(links,'Referencia del lugar',real.directUrl);
 if(!pn.issues&&j.pendingIssues?.length){pn.issues=e('details',null,pn.el);e('summary','Pendientes técnicos del punto',pn.issues);for(const issue of j.pendingIssues)e('p',issue,pn.issues)}
 pn.count++;d.count++;accepted++;applyFilter();
 }
 try{
 const m=await get('research/photo-spots/master.json');if(!active())return;
 const points=m.points.filter(p=>Number(p.day)>=2&&Number(p.day)<=12).sort((a,b)=>a.day-b.day).filter(p=>p.day!==2||!hotels[chosen]||!p.hotelDependency||p.hotelDependency===chosen);
 const docs=await Promise.all(points.map(async p=>{try{if(!/^research\/photo-spots\/points\/D(?:0[2-9]|1[012])\/[A-Za-z0-9_-]+\.json$/.test(p.document))throw Error('Ruta inválida');const j=await get(p.document);if(j.point?.inventoryId!==p.inventoryId)throw Error('Identificador no coincide');return {p,j}}catch(err){documentErrors++;return null}}));if(!active())return;
 const entries=docs.filter(Boolean).flatMap(({p,j})=>(j.spots||[]).filter(x=>['approved','pending'].includes(x.userApproval?.status)).map(x=>({p,j,x,url:safeUrl(x.images?.target?.directUrl)})));total=entries.length;update();
 // Process ordered batches so duplicate choice is deterministic, regardless of network timing.
 for(let i=0;i<entries.length;i+=12){
 if(!active())return;const batch=entries.slice(i,i+12);const jobs=new Map();for(const z of batch){if(!z.url||seenUrls.has(z.url)||jobs.has(z.url))continue;jobs.set(z.url,(async()=>{const im=await loadImage(z.url);if(!im)return {im:null,key:null};let key=fingerprint(im);if(!key){const corsIm=await loadImage(z.url,true,3500);if(corsIm)key=fingerprint(corsIm)}return {im,key}})())}
 const loaded=new Map(await Promise.all([...jobs].map(async ([url,promise])=>[url,await promise])));if(!active())return;
 for(const z of batch){processed++;if(!z.url){failed++;continue}if(seenUrls.has(z.url)){duplicates++;continue}const result=loaded.get(z.url);if(!result?.im){failed++;continue}seenUrls.add(z.url);if(result.key&&seenPixels.has(result.key)){duplicates++;continue}if(result.key)seenPixels.add(result.key);makeCard(z.p,z.j,z.x,result.im)}
 update();
 }
 if(!active())return;applyFilter();update();status.textContent='Comprobación finalizada · '+status.textContent;if(!accepted)e('p','No hay fotografías disponibles en esta conexión.',output);
 }catch(err){if(active())status.textContent='No se pudo cargar la investigación: '+err.message}
 document.title='Photo Spots | Europa 2026';
}
window.addEventListener('hashchange',psPreviewRender);window.addEventListener('storage',e=>{if(e.key===routeKey&&location.hash==='#photo-spots')psPreviewRender()});psPreviewRender();
