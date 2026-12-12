
let ciResearchGen=0;
async function ciResearchRender(){
 const gen=++ciResearchGen;if(location.hash!=='#cine-historico')return;
 const active=()=>gen===ciResearchGen&&location.hash==='#cine-historico';
 const root=document.getElementById('app');root.replaceChildren();
 const e=(tag,t,p,cls)=>{const n=document.createElement(tag);if(t!=null)n.textContent=t;if(cls)n.className=cls;if(p)p.append(n);return n};
 const page=e('section',null,root,'ci-audit');e('a','← Cine y gaming',page).href='#cine-gaming';
 const hero=e('section',null,page,'ci-panel');e('small','EUROPA 2026 · ARCHIVO HISTÓRICO · V0.7.54l',hero);e('h1','Investigación cinematográfica',hero);e('p','Archivo histórico · Días 02 y 03 · referencias aprobadas',hero);const oxfordLink=e('a','🎬 Volver a Cine V4.2 →',hero);oxfordLink.href='#cine-gaming';oxfordLink.style.display='block';oxfordLink.style.margin='12px 0';
 e('p','Solo se muestran fotografías individualmente aprobadas que cargan. Las escenas sin imagen se conservan como información textual; no se muestran candidatas ni se sustituyen referencias. Las fotografías históricas siguen en Cine y gaming.',hero,'ci-note');
 const legacy=e('a','Consultar referencias históricas: Kingsman, No Time to Die y Argylle →',hero);legacy.href='#cine-legado';
 const status=e('p','Cargando investigación…',page);status.setAttribute('role','status');
 const stats=e('div',null,page,'ci-stats');const counters={};for(const [k,label] of [['scenes','Escenas aprobadas'],['approved','Imágenes aprobadas'],['loaded','Imágenes visibles'],['missing','Sin URL'],['failed','Sin carga'],['duplicate','Repetidas'],['unapproved','No aprobadas']]){const b=e('div',null,stats);counters[k]=e('strong','0',b);e('small',label,b)}
 const totals={scenes:0,approved:0,loaded:0,missing:0,failed:0,duplicate:0,unapproved:0};function refresh(){for(const k in totals)counters[k].textContent=String(totals[k])}
 const chosen=routeRead()['london-hotel'];const hotelNames={'hi-west':'Holiday Inn London West','pp-royal':'Park Plaza London Park Royal'};e('p',hotelNames[chosen]?'Hotel seleccionado: '+hotelNames[chosen]+' · se oculta la otra alternativa.':'Sin hotel seleccionado · se consideran ambas alternativas.',page);
 const output=e('div',null,page);const safe=v=>{try{const u=new URL(v);if(u.protocol!=='https:')return null;u.hash='';return u.href}catch{return null}};
 const link=(p,t,url)=>{const v=safe(url);if(v){const a=e('a',t,p);a.href=v;a.target='_blank';a.rel='noopener noreferrer'}};
 const get=async path=>{const r=await fetch(path,{cache:'no-cache'});if(!r.ok)throw Error('HTTP '+r.status);return r.json()};
 function load(url){return new Promise(resolve=>{const im=new Image();let done=false;const end=ok=>{if(done)return;done=true;clearTimeout(t);im.onload=im.onerror=null;resolve(ok&&im.naturalWidth>0?im:null)};const t=setTimeout(()=>{end(false);im.removeAttribute('src')},12000);im.referrerPolicy='no-referrer';im.onload=()=>end(true);im.onerror=()=>end(false);im.src=url})}
 const approved=new Set(['approved','previously_approved','user_approved_protected_url']);const seen=new Set();let docErrors=0;
 try{
 const master=await get('research/cinema/master.json');if(!active())return;
 const points=master.points.filter(p=>[2,3].includes(p.day)).sort((a,b)=>a.day-b.day||((a.inventoryId==='d3-0')?-1:(b.inventoryId==='d3-0')?1:0)).filter(p=>p.day!==2||!hotelNames[chosen]||!hotelNames[p.inventoryId]||p.inventoryId===chosen);
 const docs=await Promise.all(points.map(async p=>{try{if(!/^research\/cinema\/points\/D0[23]\/[A-Za-z0-9_-]+\.json$/.test(p.file))throw Error('Ruta inválida');const j=await get(p.file);if(j.point?.inventoryId!==p.inventoryId)throw Error('ID no coincide');return{p,j}}catch(err){docErrors++;return null}}));if(!active())return;
 const days=new Map();const entries=[];
 for(const item of docs.filter(Boolean)){const {p,j}=item;let d=days.get(p.day);if(!d){d=e('details',null,output,'ci-panel');d.open=p.day===2;e('summary','🇬🇧 Día '+String(p.day).padStart(2,'0')+' · '+(p.day===2?'21 dic. · Llegada a Londres':'22 dic. · Londres panorámico'),d);days.set(p.day,d)}
 const panel=e('details',null,d,'ci-panel');e('summary',p.name+' · '+p.scenesApproved+' escenas aprobadas',panel);
 if(!p.scenesApproved)e('p','Sin referencias seleccionadas por el director.',panel);
 for(const t of j.titles||[])for(const sc of t.scenes||[]){if(sc.userApproval?.status!=='approved')continue;totals.scenes++;const card=e('article',null,panel,'ci-panel');e('small',sc.id,card);e('h3',t.originalTitle+(t.year?' ('+t.year+')':''),card);e('p',sc.description||'',card);e('small',sc.referenceType||'Referencia cinematográfica',card);
 if(sc.timestamp)e('small','Tiempo de escena: '+sc.timestamp,card);
 if(sc.subjectLocation?.name)e('small','Lugar: '+sc.subjectLocation.name,card);
 if(sc.photography?.instructions)e('p',sc.photography.instructions,card);
 if(sc.userApproval?.comments)e('small',sc.userApproval.comments,card);
 if(sc.feasibility)e('small','Viabilidad: '+(typeof sc.feasibility==='string'?sc.feasibility:'ver documentación'),card);
 const grid=e('div',null,card,'ci-grid');const msg=e('small','Comprobando referencias aprobadas…',card,'ci-note');const rec={card,grid,msg,expected:0,loaded:0,missing:0,failed:0,duplicate:0,unapproved:0};entries.push(rec);
 for(const [role,v] of Object.entries(sc.images||{}))for(const im of Array.isArray(v)?v:[v]){if(!im)continue;if(!approved.has(im.approvalStatus)){totals.unapproved++;rec.unapproved++;continue}totals.approved++;rec.expected++;const url=safe(im.directUrl);if(!url){totals.missing++;rec.missing++;continue}rec.jobs??=[];rec.jobs.push({im,url,role})}
 }
 if(j.legacyReferences?.length)e('p','Referencias históricas conservadas en el módulo Cine y gaming: '+j.legacyReferences.map(x=>x.title).join(', '),panel);
 }
 refresh();status.textContent='Comprobando carga de referencias…';
 for(const rec of entries){if(!active())return;const jobs=rec.jobs||[];const loaded=await Promise.all(jobs.map(x=>seen.has(x.url)?null:load(x.url)));if(!active())return;
 for(let i=0;i<jobs.length;i++){const x=jobs[i];if(seen.has(x.url)){totals.duplicate++;rec.duplicate++;continue}const im=loaded[i];if(!im){totals.failed++;rec.failed++;continue}seen.add(x.url);totals.loaded++;rec.loaded++;const tile=e('div',null,rec.grid,'ci-photo');const label=x.role==='realLocation'?'B · Lugar real':x.role==='additionalOriginalScenes'?'A · Fotograma adicional':'A · Escena / evento';e('small',label,tile,'ci-ok');e('small',x.im.id,tile);im.alt=label;tile.append(im);link(tile,'Fuente registrada',x.im.sourcePageUrl||x.im.source);e('small','Aprobación visual registrada · identidad técnica y derechos no certificados',tile)}
 const parts=[];if(rec.loaded)parts.push(rec.loaded+' imagen(es) disponible(s)');if(rec.missing)parts.push(rec.missing+' sin URL');if(rec.failed)parts.push(rec.failed+' sin carga');if(rec.duplicate)parts.push(rec.duplicate+' repetida(s) omitida(s)');if(rec.unapproved)parts.push(rec.unapproved+' referencia(s) no aprobada(s) omitida(s)');rec.msg.textContent=parts.join(' · ')||'Sin fotografía individual aprobada disponible.';if(!rec.loaded)rec.grid.remove();refresh();
 }
 status.textContent='Comprobación finalizada · '+docs.filter(Boolean).length+' documentos'+(docErrors?' · '+docErrors+' errores de documentos':'')+' · no equivale a certificación técnica.';
 }catch(err){if(active())status.textContent='No se pudo cargar la investigación: '+err.message}
 document.title='Alfred Cine | Europa 2026';
}
window.addEventListener('hashchange',ciResearchRender);window.addEventListener('storage',ev=>{if(ev.key===routeKey&&location.hash==='#cine-historico')ciResearchRender()});ciResearchRender();
