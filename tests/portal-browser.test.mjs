import { chromium } from 'playwright';
import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
const root=process.cwd(), types={'.html':'text/html','.js':'text/javascript','.json':'application/json','.css':'text/css','.png':'image/png','.jpg':'image/jpeg','.svg':'image/svg+xml','.webp':'image/webp'};
const server=http.createServer(async(req,res)=>{
 try{
  const url=new URL(req.url,'http://localhost'),name=decodeURIComponent(url.pathname).replace(/^\/+/, '')||'index.html',file=path.resolve(root,name.endsWith('/')?name+'index.html':name);
  if(!file.startsWith(root+path.sep)){res.writeHead(403);return res.end()}
  const data=await fs.readFile(file);res.writeHead(200,{'Content-Type':types[path.extname(file)]||'application/octet-stream','Cache-Control':'no-store'});res.end(data)
 }catch{res.writeHead(404);res.end()}
});
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
const origin='http://127.0.0.1:'+server.address().port;
const browser=await chromium.launch({headless:true});
const pixel=Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+aO1sAAAAASUVORK5CYII=','base64');
let context;
async function createContext(viewport){
 const ctx=await browser.newContext({viewport,serviceWorkers:'block'});
 await ctx.route('**/*',async route=>{
  const u=new URL(route.request().url());
  if(u.origin===origin)return route.continue();
  if(u.hostname==='unpkg.com'&&u.pathname.endsWith('/leaflet.js'))return route.fulfill({path:path.join(root,'node_modules/leaflet/dist/leaflet.js'),contentType:'text/javascript'});
  if(u.hostname==='unpkg.com'&&u.pathname.endsWith('/leaflet.css'))return route.fulfill({path:path.join(root,'node_modules/leaflet/dist/leaflet.css'),contentType:'text/css'});
  if(route.request().resourceType()==='image')return route.fulfill({body:pixel,contentType:'image/png'});
  return route.abort('blockedbyclient');
 });
 return ctx
}
async function visit(page,hash,selector,initial=false){
 if(initial)await page.goto(origin+'/'+hash,{waitUntil:'domcontentloaded'});else await page.evaluate(h=>{location.hash=h},hash);
 await page.locator('html[data-portal-ready="true"]').waitFor({timeout:30000});
 await page.locator(selector).first().waitFor({state:'attached',timeout:15000});
 await page.waitForFunction(()=>!document.querySelector('#app')?.textContent.includes('Pendiente de implementación. Se incorporará información validada.'),{},{timeout:12000});
 const text=await page.locator('#app').innerText();
 assert(text.length>30,hash+' empty app');
 assert(!/No se pudo completar la carga de los datos del viaje/.test(text),hash+' bootstrap failed');
 if(hash==='#inicio'){
  assert.equal(await page.locator('#app .eu-menu-tile').count(),18);
  assert.equal(await page.locator('#app .eu-day-chip').count(),13);
  assert.equal(await page.locator('#app .eu-menu-section').count(),4);
  assert.equal(await page.locator('#app .eu-lab-link').getAttribute('href'),'laboratorio/');
  assert.equal(await page.locator('#eu-bottom-nav a').count(),5);
  assert.equal(await page.locator('#eu-bottom-nav a[aria-current="page"]').getAttribute('href'),'#inicio');
  const dock=page.locator('#eu-bottom-nav');const before=await dock.boundingBox();await page.evaluate(()=>scrollTo(0,document.body.scrollHeight));const after=await dock.boundingBox();assert(Math.abs(before.y-after.y)<2,'Dock moved while scrolling');assert(after.y+after.height<=page.viewportSize().height+1,'Dock outside viewport');await page.evaluate(()=>scrollTo(0,0));
  await page.locator('.eu-hero-dot').nth(1).click();assert.equal(await page.locator('.eu-hero-dot').nth(1).getAttribute('aria-pressed'),'true');
  await page.locator('.eu-day-toggle').click();assert.equal(await page.locator('#eu-days').getAttribute('open'),'');
  const links=await page.locator('#app .eu-menu-tile').evaluateAll(nodes=>nodes.map(n=>n.getAttribute('href')));
  assert.equal(new Set(links).size,18);assert(links.includes('#cine-gaming'));assert(links.includes('#cine-spots'));assert(links.includes('#ruta-cine-spots'));assert(!links.includes('#cine-accion'));
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'Home horizontal overflow');
 }
 if(hash==='#viaje-confirmado'){
  assert.equal(await page.locator('#excursiones-paquete tbody tr').count(),10);
  assert.equal(await page.locator('#app .vc-time').count(),176);
  assert.equal(await page.locator('#app .vc-flight').count(),6)
 }
 if(hash==='#hoteles'){
  await page.waitForFunction(()=>document.querySelectorAll('#app .hotel-quick-pending').length===5);
  assert.equal(await page.locator('#app .hotel-country').count(),5);
  assert.equal(await page.locator('#app .hoteloption').count(),13);
 }
 if(hash==='#cine-gaming'||hash==='#cine-accion'){await page.waitForFunction(async()=>{const d=await fetch('/data/cine-unified.json').then(r=>r.json());return document.querySelectorAll('#app .cu-chooser option').length===d.records.filter(r=>(r.planningDay??r.day)!==99).length});assert.equal(await page.locator('#app .cu-heading h1').count(),1);assert.equal(await page.locator('#app [data-cine-preference]').count(),1);}
 if(hash==='#panoramica'){await page.locator('html[data-explorer-ready=true]').waitFor();assert.equal(await page.locator('#app .pan-day').count(),1);assert.equal(await page.locator('.explorer-day').count(),10);}
 if(hash==='#photo-spots')await page.locator('.psg[data-gallery-ready=true]').waitFor({timeout:30000});
 if(hash==='#ruta-cine-spots'){
  await page.locator('.rc-scene').first().waitFor();assert.equal(await page.locator('.rc-tabs button').count(),6);
  assert.equal(await page.locator('.rc-scene').count(),4);assert.equal(await page.locator('.rc-map.leaflet-container').count(),1);
  const scenes=new Set();let segments=0;
  for(let i=0;i<6;i++){await page.locator('.rc-tabs button').nth(i).click();
   (await page.locator('.rc-scene').evaluateAll(ns=>ns.map(n=>n.dataset.sceneId))).forEach(id=>scenes.add(id));
   segments+=await page.locator('.rc-segment').count();
   assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'Ruta horizontal overflow');
  }
  assert.equal(scenes.size,39);assert.equal(segments,15);
  await page.locator('.rc-tabs button').first().click();
  await page.locator('.rc-scene input').first().check();assert.equal(await page.locator('.rc-stats strong').first().innerText(),'1 / 39 escenas');
  await page.locator('.rc-segment input').first().check();
  await page.evaluate(()=>location.hash='#inicio');await page.locator('.eu-home').waitFor();await page.evaluate(()=>location.hash='#ruta-cine-spots');
  await page.locator('.rc-scene input').first().waitFor();assert(await page.locator('.rc-scene input').first().isChecked());assert(await page.locator('.rc-segment input').first().isChecked());
  await page.locator('.rc-scene input').first().uncheck();await page.locator('.rc-segment input').first().uncheck();
 }
 if(hash==='#cine-spots')await page.locator('.cs-page[data-gallery-ready=true]').waitFor({timeout:30000});
 console.log('PASS',hash,selector);
}
const checks=[['#inicio','#app .opstile'],['#viaje-confirmado','#excursiones-paquete tbody tr'],['#itinerario','#app a[href="#dia-01"]'],['#dia-03','#app .leaflet-container'],['#mapas','#app .routebox, #app .leaflet-container'],['#vuelos','#app article.flightcard'],['#hoteles','#app .hotel-quick-pending'],['#clima','#app .alpine'],['#actividades','#app .experience-page'],['#cine-gaming','#app .cu-heading'],['#cine-accion','#app .cu-heading'],['#cine-familia','#app [data-cine-family]'],['#alimentacion','#app .food-page'],['#presupuesto','#app .bud-page'],['#alertas','#app .al-page'],['#documentos','#app .doc-page'],['#emergencias','#app .em-page'],['#pendientes','#app .pending-page'],['#panoramica','#app .pan-day'],['#photo-spots','#app .ps-preview'],['#cine-spots','#app .cs-page'],['#ruta-cine-spots','#app .rc-scene']];
const failures=[];
async function check(label,page,fn){
 try{await fn()}catch(e){failures.push(label+': '+e.message);console.error('FAIL',label,e.message);console.error('APP',await page.locator('#app').innerText().catch(()=>'(not available)'))}
}
try{
 for(const viewport of [{width:1280,height:800},{width:390,height:844}]){
  context=await createContext(viewport);
  const page=await context.newPage(),errors=[];page.on('pageerror',err=>{errors.push(err.message);console.error('PAGE ERROR',err.message)});
  await check(viewport.width+' direct #dia-03',page,()=>visit(page,'#dia-03','#app .leaflet-container',true));
  for(const [hash,selector] of checks)await check(viewport.width+' '+hash,page,()=>visit(page,hash,selector));
  await check(viewport.width+' dock navigation',page,async()=>{await page.locator('#eu-bottom-nav a[href="#inicio"]').click();await page.locator('.eu-home').waitFor();await page.locator('#eu-bottom-nav a[href="#itinerario"]').click();await page.locator('#app a[href="#dia-01"]').waitFor();assert.equal(await page.locator('#eu-bottom-nav a[aria-current="page"]').getAttribute('href'),'#itinerario');console.log('PASS dock navigation')});
  await check(viewport.width+' account disclosure',page,async()=>{
   await page.goto(origin+'/#inicio');await page.locator('html[data-portal-ready="true"]').waitFor();
   const toggle=page.locator('#eu-account-toggle'),panel=page.locator('#hotel-cloud');
   assert.equal(await panel.isVisible(),false);
   assert.equal(await toggle.getAttribute('aria-expanded'),'false');
   await toggle.click();assert.equal(await panel.isVisible(),true);assert.equal(await toggle.getAttribute('aria-expanded'),'true');
   assert.equal(await panel.getByRole('button',{name:'Iniciar sesión con Google'}).isVisible(),true);
   assert.equal(await panel.getByRole('status').isVisible(),true);
   const bounds=await panel.boundingBox();assert(bounds.x>=0&&bounds.x+bounds.width<=viewport.width+1);
   await page.keyboard.press('Escape');assert.equal(await panel.isVisible(),false);assert.equal(await toggle.getAttribute('aria-expanded'),'false');assert.equal(await toggle.evaluate(el=>el===document.activeElement),true);
   await toggle.click();
   // A real pointer outside the overlay, not an element covered by the overlay.
   const outside=await page.evaluate(()=>{const p=document.querySelector('#hotel-cloud').getBoundingClientRect(),t=document.querySelector('#eu-account-toggle').getBoundingClientRect();const inside=(r,x,y)=>x>=r.left&&x<=r.right&&y>=r.top&&y<=r.bottom;for(let y=innerHeight-100;y>0;y-=12)for(let x=8;x<innerWidth-8;x+=16){if(!inside(p,x,y)&&!inside(t,x,y)){const el=document.elementFromPoint(x,y);if(el?.closest('#app')&&!el.closest('a,button,summary,input,select,textarea,label'))return {x,y}}}return null});
   assert(outside,'No exposed noninteractive area outside account panel');
   await page.mouse.click(outside.x,outside.y);assert.equal(await panel.isVisible(),false);
   await toggle.click();await page.evaluate(()=>{location.hash='#itinerario'});await page.locator('#app a[href="#dia-01"]').waitFor();assert.equal(await panel.isVisible(),false);
   console.log('PASS account disclosure');
  });
  await check(viewport.width+' laboratory isolation',page,async()=>{
   await page.goto(origin+'/#inicio');await page.locator('html[data-portal-ready="true"]').waitFor();
   const before=await page.evaluate(()=>Object.fromEntries(Object.entries(localStorage)));
   await page.locator('.eu-lab-link').click();await page.locator('html[data-preview-ready="true"]').waitFor();
   assert.equal(await page.locator('.eu-menu-tile').count(),17);assert.equal(await page.locator('#hotel-cloud').count(),0);
   assert.deepEqual(await page.evaluate(()=>Object.fromEntries(Object.entries(localStorage))),before);
   await page.locator('header a').click();await page.locator('html[data-portal-ready="true"]').waitFor();
   console.log('PASS laboratory isolation');
  });
  await check(viewport.width+' integrated Photo Spots',page,async()=>{
   const requests=[];const track=r=>{if(r.url().includes('/photo-spots/data/day-'))requests.push(r.url())};page.on('request',track);
   await page.evaluate(()=>localStorage.setItem('europa2026.routes.selection.v1',JSON.stringify({'london-hotel':'pp-royal'})));
   await page.goto(origin+'/#photo-spots');await page.locator('.psg[data-gallery-ready=true]').waitFor();
   assert.equal(requests.length,1);assert.equal(await page.locator('.psg-cell').count(),6);
   await page.locator('[data-day="3"]').click();await page.waitForFunction(()=>document.querySelectorAll('.psg-cell').length===24);
   // Day 03 has no pending references; verify empty state, then select a documented pending record in Oxford.
   await page.selectOption('#state','pending');await page.waitForFunction(()=>document.querySelector('.psg #status').textContent.includes('No hay referencias'));
   await page.locator('[data-day="4"]').click();await page.waitForFunction(()=>Array.from(document.querySelectorAll('.psg-cell')).some(n=>n.dataset.spot==='PS-D04-P03-03'));
   await page.locator('.psg-cell[data-spot="PS-D04-P03-03"].loaded').waitFor();
   await page.locator('.psg-cell[data-spot="PS-D04-P03-03"]').click();const dialog=page.locator('.psg dialog');assert(await dialog.isVisible());
   await dialog.getByRole('button',{name:'Aprobar',exact:true}).click();
   const decisions=await page.evaluate(()=>JSON.parse(localStorage.getItem('europa2026.photo-spots.decisions.v1')||'{}'));assert(Object.values(decisions).some(d=>d.status==='approved'&&d.directUrl));
   await page.locator('.psg #close').click();await page.reload();await page.locator('.psg[data-gallery-ready=true]').waitFor();assert.deepEqual(await page.evaluate(()=>JSON.parse(localStorage.getItem('europa2026.photo-spots.decisions.v1'))),decisions);
   page.off('request',track);console.log('PASS integrated Photo Spots');
  });
  await check(viewport.width+' integrated Cine Spots',page,async()=>{
   await page.goto(origin+'/#inicio');await page.locator('html[data-portal-ready=true]').waitFor();
   await page.locator('a.eu-menu-tile[href="#cine-spots"]').click();await page.locator('.cs-page[data-gallery-ready=true]').waitFor();
   assert(await page.locator('.cs-card').count()>0);assert(await page.locator('.cs-card').count()<=30);
   assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'Cine Spots horizontal overflow');
   await page.locator('.cs-days button[data-day="3"]').click();
   await page.getByRole('searchbox',{name:'Buscar película o lugar'}).fill('Doctor Strange');
   await page.getByRole('combobox',{name:'Tipo de foto'}).selectOption('A');
   const card=page.locator('.cs-card[data-scene="DISC-MV-018"][data-role="A"]');await card.waitFor();await card.click();
   const dialog=page.locator('.cs-dialog');assert(await dialog.isVisible());
   assert.equal(await dialog.locator('iframe').getAttribute('src'),'https://www.instagram.com/p/DhKOB9yP0DZ/embed/');
   assert(await dialog.getByRole('link',{name:'Abrir en Instagram'}).isVisible());
   await dialog.getByRole('button',{name:'Abrir ficha de Cine'}).click();
   await page.locator('.cu-heading h1').waitFor();assert((await page.locator('.cu-heading h1').innerText()).includes('Doctor Strange'));
   await page.evaluate(()=>location.hash='#cine-spots');await page.locator('.cs-page[data-gallery-ready=true]').waitFor();
   await page.locator('.cs-days button[data-day="3.5"]').click();
   assert(await page.locator('.cs-day-section[data-day="3.5"]').count()>0);
   await page.locator('.cs-days button[data-day="99"]').click();
   assert(await page.locator('.cs-day-section[data-day="99"]').count()>0);
   console.log('PASS integrated Cine Spots');
  });
  await check(viewport.width+' hotel cache persistence',page,async()=>{
   // Synthetic selections in the isolated browser only. Firebase requests remain blocked.
   const selection={'london-hotel':'pp-royal','brujas-hotel':'ibis-brugge','amsterdam-hotel':'ibis-schiphol','frankfurt-hotel':'novotel','paris-hotel':'novotel-paris-defense'};
   await page.evaluate(value=>localStorage.setItem('europa2026.routes.selection.v1',JSON.stringify(value)),selection);
   await page.goto(origin+'/#hoteles',{waitUntil:'domcontentloaded'});
   await page.reload({waitUntil:'domcontentloaded'});
   await page.locator('html[data-portal-ready="true"]').waitFor({timeout:30000});
   await page.waitForFunction(()=>document.querySelectorAll('#app .hotel-quick-card').length===5);
   assert.deepEqual(await page.evaluate(()=>JSON.parse(localStorage.getItem('europa2026.routes.selection.v1'))),selection);
   assert.equal(await page.locator('#app > details.hotel-country > .hotel-country-content > .hoteloption[data-selection="selected"]').count(),5);
   assert.equal(await page.locator('#app .hotel-quick-card .hoteloption[data-selection="selected"]').count(),5);
   assert.equal(await page.locator('#app > details.hotel-country > .hotel-country-content > .hoteloption').count(),13);
   const actualNames=await page.locator('#app > details.hotel-country > .hotel-country-content > .hoteloption[data-selection="selected"] h3').allTextContents();
   const quickNames=await page.locator('#app .hotel-quick-card .hoteloption h3').allTextContents();
   assert.deepEqual(quickNames,actualNames);
   console.log('PASS',viewport.width,'hotel cache persistence')
  });
  await check(viewport.width+' integrated Panoramica',page,async()=>{
   const key='europa2026.routes.selection.v1',decKey='europa2026.photo-spots.decisions.v1';
   const before=await page.evaluate(k=>localStorage.getItem(k),decKey);
   for(const hotel of ['hi-west','pp-royal',null]){
    await page.evaluate(({key,hotel})=>{const value=JSON.parse(localStorage.getItem(key)||'{}');if(hotel)value['london-hotel']=hotel;else delete value['london-hotel'];localStorage.setItem(key,JSON.stringify(value))},{key,hotel});
    // Navigate away first: navigating to the same hash does not trigger hashchange.
    await page.evaluate(()=>{location.hash='#inicio'});await page.locator('.eu-home').waitFor();
    await page.evaluate(()=>{location.hash='#panoramica'});await page.locator('html[data-explorer-ready=true]').waitFor();await page.locator('.explorer-line').waitFor();
    const cards=page.locator('.explorer-line .explorer-detail.hotel');
    if(hotel){assert.equal(await cards.first().getAttribute('data-hotel-id'),hotel);assert.equal(await page.locator('.hotel-outing').count(),1)}else{assert.equal(await cards.first().getAttribute('data-hotel-id'),null);assert.equal(await page.locator('.hotel-outing').count(),0)}
    assert.equal(await page.evaluate(k=>JSON.parse(localStorage.getItem(k))['london-hotel']||null,key),hotel);
   }
   const source=JSON.parse(await fs.readFile('data/itinerario-detalle.json','utf8')).detailedPlans;
   for(let d=2;d<=11;d++){
    await page.locator('.explorer-day[data-day="'+d+'"]').click();await page.locator('.explorer-line[data-day="'+d+'"]').waitFor();
    const ids=await page.locator('.explorer-line [data-source-id],.explorer-line [data-arrival-id]').evaluateAll(ns=>ns.flatMap(n=>[n.dataset.sourceId,n.dataset.arrivalId].filter(Boolean)));
    const counts={};const expected=source[d].map(([t,name])=>{const slug=name.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');counts[slug]=(counts[slug]||0)+1;return 'd'+d+'-'+slug+'-'+counts[slug]});
    assert.deepEqual([...new Set(ids)].sort(),expected.sort());assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
   }
   await page.locator('.explorer-day[data-day="3"]').click();await page.locator('.explorer-line[data-day="3"]').waitFor();
   const big=page.locator('#pan-d3-big-ben-1');await big.locator(':scope > summary').click();assert.equal(await big.locator('.pan-approval').count(),0);
   assert.equal(new URL(await big.locator('a.pan-gallery').getAttribute('href')).searchParams.get('tbm'),'isch');
   const original=page.url(),tabs=context.pages().length;
   for(const kind of ['photos','cine']){await big.locator('button[data-kind="'+kind+'"]').click();const im=big.locator('.linked-panel .linked-image img').first();await im.waitFor({state:'visible'});assert(await im.evaluate(n=>{const g=n.closest('.linked-grid');return getComputedStyle(g).gridTemplateColumns.split(' ').length===1&&Math.abs(n.getBoundingClientRect().width-g.getBoundingClientRect().width)<2}));assert.equal(page.url(),original);assert.equal(context.pages().length,tabs);await big.locator('button[data-kind="'+kind+'"]').click();assert(await big.locator('.linked-panel').isHidden())}
   assert.equal(await page.evaluate(k=>localStorage.getItem(k),decKey),before);assert.equal(await page.getByText('Ejemplo QA',{exact:false}).count(),0);
   await page.evaluate(()=>pendingJump('#panoramica','pan-d3-big-ben-1'));assert(await big.isVisible());
   console.log('PASS production Panoramica: hotel state, 10 days, inline images and decisions '+viewport.width);
  });
  await page.waitForTimeout(500);
  if(errors.length)failures.push(viewport.width+' runtime: '+errors.join('; '));
  await context.close();context=null;
 }
 context=await createContext({width:390,height:844});const page=await context.newPage();
 await page.route('**/data/actividades.json?*',route=>route.fulfill({status:503,body:'Unavailable'}));
 await page.goto(origin+'/#actividades');await page.getByText('No se pudo completar la carga de los datos del viaje.').waitFor();
 assert.equal(await page.getByRole('button',{name:'Reintentar'}).count(),1);
 await page.unroute('**/data/actividades.json?*');
 await page.getByRole('button',{name:'Reintentar'}).click();
 await page.locator('html[data-portal-ready="true"]').waitFor({timeout:30000});
 await page.locator('#app .experience-page').waitFor({state:'attached'});
 console.log('PASS catalog failure recovery and retry');
 assert.deepEqual(failures,[],'Regression failures');
}finally{if(context)await context.close();await browser.close();await new Promise(resolve=>server.close(resolve))}
