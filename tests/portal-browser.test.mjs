import { chromium } from 'playwright';
import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
const root=process.cwd(), types={'.html':'text/html','.js':'text/javascript','.json':'application/json','.css':'text/css','.png':'image/png','.jpg':'image/jpeg','.svg':'image/svg+xml','.webp':'image/webp'};
const server=http.createServer(async(req,res)=>{
 try{
  const url=new URL(req.url,'http://localhost'),name=decodeURIComponent(url.pathname).replace(/^\/+/, '')||'index.html',file=path.resolve(root,name);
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
 console.log('PASS',hash,selector);
}
const checks=[['#inicio','#app .opstile'],['#viaje-confirmado','#excursiones-paquete tbody tr'],['#itinerario','#app a[href="#dia-01"]'],['#dia-03','#app .leaflet-container'],['#mapas','#app .routebox, #app .leaflet-container'],['#vuelos','#app .flightcard'],['#hoteles','#app .hotel-quick-card'],['#clima','#app .alpine'],['#actividades','#app .experience-page'],['#cine-gaming','#app .ox-scene'],['#cine-accion','#app .dx-footer'],['#alimentacion','#app .food-page'],['#presupuesto','#app .bud-page'],['#alertas','#app .al-page'],['#documentos','#app .doc-page'],['#emergencias','#app .em-page'],['#pendientes','#app .pending-page'],['#panoramica','#app .pan-day'],['#photo-spots','#app .ps-preview']];
try{
 for(const viewport of [{width:1280,height:800},{width:390,height:844}]){
  context=await createContext(viewport);
  const page=await context.newPage(),errors=[];page.on('pageerror',err=>{errors.push(err.message);console.error('PAGE ERROR',err.message)});
  await visit(page,'#dia-03','#app .leaflet-container',true);
  await visit(page,'#inicio','#app .opstile');
  for(const [hash,selector] of checks.slice(1))await visit(page,hash,selector);
  await page.waitForTimeout(500);
  assert.deepEqual(errors,[],'JavaScript runtime errors at '+viewport.width);
  await context.close();context=null;
 }
 context=await createContext({width:390,height:844});const page=await context.newPage();
 await page.route('**/data/actividades.json?*',route=>route.fulfill({status:503,body:'Unavailable'}));
 await page.goto(origin+'/#actividades');await page.getByText('No se pudo completar la carga de los datos del viaje.').waitFor();
 assert.equal(await page.getByRole('button',{name:'Reintentar'}).count(),1);
 console.log('PASS catalog failure recovery');
}finally{if(context)await context.close();await browser.close();await new Promise(resolve=>server.close(resolve))}
