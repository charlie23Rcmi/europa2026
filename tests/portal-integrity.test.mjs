import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';
const read=p=>fs.readFileSync(p,'utf8');
const json=p=>JSON.parse(read(p));
const ids=(list,key)=>{const values=list.map(x=>x[key]);assert(values.every(x=>x!==undefined&&x!==null&&x!==''),key);assert.equal(new Set(values).size,values.length,'Duplicate '+key);return new Set(values)};
const boot=read('js/portal-bootstrap.js');
const catalogs=JSON.parse(boot.match(/const catalogNames=(.*);/)[1]);
const scripts=JSON.parse(boot.match(/const scripts=(.*);/)[1]);
test('catalogs, references and syntax',()=>{
 for(const name of catalogs){const data=json('data/'+name+'.json');assert.equal(data.schemaVersion,name==='rutas'||name==='actividades'?2:name==='vuelos'?3:1,name)}
 for(const spec of scripts){const file=spec.src.split('?')[0];new vm.Script(read(file),{filename:file})}
 new vm.Script(boot,{filename:'js/portal-bootstrap.js'});
 const html=read('index.html');assert(!/<script>|<style>/.test(html));
 for(const m of html.matchAll(/href="(css\/[^"]+)"/g))assert(fs.existsSync(m[1].split('?')[0]),m[1]);
 assert.equal(scripts.at(-1).src.split('?')[0],'js/hotel-cloud.js');
 assert.equal(scripts[0].src.split('?')[0],'js/visual-common.js')
});
test('route, hotel, activity and documentary references',()=>{
 const r=json('data/rutas.json'),h=json('data/hoteles.json'),a=json('data/actividades.json'),e=json('data/excursiones.json'),v=json('data/vuelos.json'),t=json('data/itinerario-detalle.json'),d=json('data/viaje-confirmado.json');
 const points=ids(r.points,'id'),groups=ids(r.alternatives,'id'),excursions=ids(e.excursions,'id');
 ids(r.segments,'id');ids(h.hotels,'pointId');ids(a.activities,'id');ids(a.activities,'legacyIndex');
 for(const seg of r.segments){assert(points.has(seg.from),seg.id);assert(points.has(seg.to),seg.id)}
 for(const g of r.alternatives){ids(g.options,'id');for(const o of g.options)assert(points.has(o.pointId),o.id)}
 for(const p of h.hotels)assert(points.has(p.pointId),p.pointId);
 for(const g of h.alternativeGroups)assert(groups.has(g),g);
 for(const [id,indices] of Object.entries(h.diningPhotoIndices))for(const i of indices)assert(h.photosByPointId[id]?.[i],id);
 for(const a1 of a.activities)if(a1.excursionId)assert(excursions.has(a1.excursionId),a1.id);
 assert.deepEqual(a.activities.map(x=>x.legacyIndex).sort((x,y)=>x-y),Array.from({length:a.activities.length},(_,i)=>i));
 const numbers=ids(v.flights,'number');for(const n of d.flightNumbers)assert(numbers.has(n),n);
 for(const day of d.days)assert(Array.isArray(day.planRef===1?t.dayOnePlan:t.detailedPlans[day.planRef]),String(day.day));
 for(const sub of Object.values(t.routeSubsections).flat())for(const id of sub[1])assert(points.has(id),id)
});
test('Photo Spots source files and stable IDs',()=>{
 const m=json('research/photo-spots/master.json');ids(m.points,'inventoryId');
 const all=[];
 for(const p of m.points){
  assert(/^research\/photo-spots\/points\/D(?:0[2-9]|1[012])\/[A-Za-z0-9_-]+\.json$/.test(p.document),p.document);
  const d=json(p.document);assert.equal(d.point.inventoryId,p.inventoryId);assert(Array.isArray(d.spots));
  all.push(...d.spots)
 }
 ids(all,'id')
});
test('visual adapter keeps uncertainty and blocks unsafe links',()=>{
 const ctx=vm.createContext({URL});vm.runInContext(read('js/visual-common.js'),ctx);const api=ctx.europaVisual;
 const p={inventoryId:'d3-0',day:3,name:'South Kensington'},s={id:'PS-test',title:'Test',cameraLocation:{latitude:null,longitude:null,accuracy:'pending',googleMapsUrl:'https://www.google.com/maps/search/?api=1&query=Oxford'},images:{target:{directUrl:'https://example.com/test.jpg#x'}},userApproval:{status:'approved'}};
 const out=api.photoSpot(p,s);assert.equal(out.coordinates,null);assert.equal(out.approval,'approved');assert.equal(out.imageUrl,'https://example.com/test.jpg');assert.equal(api.httpsUrl('javascript:alert(1)'),null);assert.equal(api.coords(91,0),null);
 assert.equal(api.panoramaQuery({name:'A'},3,{points:[{day:3,name:'B',query:'Oxford'}]},{3:{A:'B'}},{}),'Oxford');
 assert.equal(api.panoramaQuery({name:'A'},3,{points:[]},{},{3:{A:null}}),null)
});

test('operational alerts, budget and panorama catalogs',()=>{
 const a=json('data/alertas.json'),b=json('data/presupuesto.json'),p=json('data/panoramica.json'),v=json('data/vuelos.json');
 assert.equal(a.operationalAlerts.length,12);ids(a.operationalAlerts,'id');assert.equal(a.dayCountry.length,13);assert.equal(a.types.length,a.icons.length);
 for(const item of a.operationalAlerts){if(item.flightRef){const f=v.flights.find(x=>x.number===item.flightRef.number);assert(f,item.id);assert(f[item.flightRef.event+'Date']);assert(f[item.flightRef.event+'Time'])}else assert(item.date||Number.isInteger(item.dayIndex),item.id)}
 assert.equal(b.cats.length,11);assert.equal(b.curr.length,6);assert.equal(b.countries.length,9);assert.equal(p.dayNames.length,12)
});

test('visual menu catalog covers all existing destinations and calendar',()=>{
 const m=json('data/menu.json'),days=json('data/itinerario.json').days;
 const expected=['viaje-confirmado','itinerario','mapas','vuelos','hoteles','clima','actividades','cine-gaming','alimentacion','presupuesto','alertas','documentos','emergencias','pendientes','panoramica','photo-spots','cine-spots','ruta-cine-spots'];
 assert.deepEqual(m.modules.map(x=>x.id),expected);
 assert.deepEqual(m.groups.flatMap(g=>g.items).sort(),[...expected].sort());
 assert.equal(days.length,13);assert.equal(days[0].date,'2026-12-20');assert.equal(days.at(-1).date,'2027-01-01');
});

test('photo menu media and fixed navigation contracts',()=>{const m=json('data/menu.json');assert.equal(m.bottomNavigation.length,5);assert.equal(new Set(m.bottomNavigation.map(x=>x.target)).size,5);for(const x of m.modules)assert(['wikipedia','direct','hotel'].includes(x.image.kind),x.id);for(const x of m.hero.slides)assert(x.source.startsWith('https://'));assert(read('css/design-system.css').includes('position:fixed'));});

test('account disclosure preserves existing control and sync contracts',()=>{const s=read('js/hotel-cloud.js');for(const part of ['Iniciar sesión con Google','Cerrar sesión','Publicar hoteles de este dispositivo','Cargar hoteles del viaje confirmado','signInWithPopup(auth,provider)','signOut(auth)','runTransaction(target,update','europa2026.hotels.pre-cloud.v1','europa2026.hotels.cloud-seen.v1'])assert(s.includes(part),part);assert(s.includes("toggle.setAttribute('aria-controls',bar.id)"));assert(s.includes('bar.hidden=true'));});

test('Cine Spots uses the unified catalog and the existing planning days',()=>{
 const ctx=vm.createContext({URL});vm.runInContext(read('js/cine-unified-model.js'),ctx);vm.runInContext(read('js/cine-spots.js'),ctx);
 const rows=ctx.europaCineModel.parse(json('data/cine-unified.json'));
 const previews=new Set(json('data/cine-external-preview.json').urls);
 const items=ctx.europaCineSpots.entries(rows,previews),match=ctx.europaCineSpots.matches;
 assert(items.length>=150);assert.equal(new Set(items.map(i=>i.key)).size,items.length);
 assert(items.every(x=>x.role==='A'||x.role==='B'));
 assert(items.every((x,i)=>i===0||items[i-1].day<=x.day));
 assert(items.filter(x=>match(x,{})).every(x=>x.day!==99));
 assert(items.some(x=>match(x,{day:'99'})));
 assert(items.some(x=>match(x,{day:'3.5'})));
 const doctor=items.filter(x=>match(x,{day:'3',search:'Doctor Strange',role:'A'}));
 assert(doctor.some(x=>x.row.id==='DISC-MV-018'&&x.instagram&&x.asset.url==='https://www.instagram.com/p/DhKOB9yP0DZ/'));
 assert(!items.some(x=>x.row.withdrawn||x.row.exceptions?.displaySuppression));
 assert.equal(items.filter(x=>x.row.id==='DISC-MV-018'&&x.instagram).length,1);
});

test('Ruta Cine Spots: 39 unique canonical scenes, 15 segments, safe ordered Maps links',()=>{
 const route=json('data/ruta-cine-spots.json'),catalog=json('data/cine-unified.json');
 const byId=new Map(catalog.records.map(x=>[x.id,x])), references=route.stages.flatMap(s=>s.points.flatMap(p=>p.scenes));
 assert.equal(references.length,39);assert.equal(new Set(references).size,39);assert(references.every(id=>byId.has(id)));
 assert.equal(route.stages.length,6);assert.equal(route.stages.flatMap(s=>s.segments).length,15);
 assert(!references.some(id=>/Fast.*Furious/i.test(byId.get(id).production)));
 assert(references.includes('DISC-NH-011')&&references.includes('DISC-NH-012')&&references.includes('DISC-BAT-014'));
 const ctx=vm.createContext({URL,URLSearchParams});vm.runInContext(read('js/ruta-cine-spots.js'),ctx);const api=ctx.europaRutaCine;
 for(const s of route.stages)for(const seg of s.segments){
  assert(seg.stops.every(i=>Number.isInteger(i)&&s.points[i]));assert(seg.stops.length<=5);
  const url=new URL(api.maps(s,seg));assert.equal(url.hostname,'www.google.com');
  assert.equal(url.searchParams.get('travelmode'),(seg.mode||s.mode)==='metro'?'transit':'walking');
 }
 assert.equal(api.embed('https://www.instagram.com/reel/DhJ9euMPLvQ/'),'https://www.instagram.com/reel/DhJ9euMPLvQ/embed/');
 assert.equal(api.embed('https://evil.example/watch?v=XBIfLtiElR8'),null);
});
