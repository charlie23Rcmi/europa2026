const {test,expect}=require('@playwright/test');
const {spawn}=require('node:child_process');
const catalog=require('../data/cine-unified.json').records;
require('../js/cine-unified-model.js');
const displayDay=globalThis.europaCineModel.displayDay;
const countDay=d=>catalog.filter(r=>d===null?displayDay(r)!==99:displayDay(r)===d).length;
let server;
test.beforeAll(async()=>{server=spawn('python3',['-m','http.server','8765','--bind','127.0.0.1'],{stdio:'ignore'});for(let i=0;i<50;i++){try{if((await fetch('http://127.0.0.1:8765/')).ok)return}catch{}await new Promise(r=>setTimeout(r,200))}throw Error('Server unavailable')});
test.afterAll(()=>server?.kill());
for(const viewport of [{width:1366,height:900},{width:390,height:844}]){
 test('Unified cinema '+viewport.width,async({page})=>{
  await page.setViewportSize(viewport);
  await page.route('**/*',async route=>{const u=new URL(route.request().url());if(u.hostname==='127.0.0.1')await route.continue();else await route.abort()});
  await page.goto('http://127.0.0.1:8765/#cine-gaming');
  await expect(page.locator('.cu-top')).toContainText(catalog.length+' escenas',{timeout:30000});
  await expect(page.locator('.cu-heading h1')).toBeVisible();
  await expect(page.locator('.cu-chooser option')).toHaveCount(countDay(null));
  const dayFilter=page.getByRole('combobox',{name:'Todos los días del viaje',exact:true});
  await expect(dayFilter.locator('option[value="99"]')).toHaveText('Día 99 — Reserva cinematográfica');
  await dayFilter.selectOption('2');
  await expect(page.locator('.cu-chooser option')).toHaveCount(countDay(2));
  await expect(page.locator('.cu-chooser option[value="CIN-D02-P01-40-S01"]')).toHaveCount(1);
  await expect(page.locator('.cu-chooser option[value="CIN-D02-P01-04-S01"]')).toHaveCount(1);
  await expect(page.locator('.cu-chooser option[value="CIN-D02-P01-05-S02"]')).toHaveCount(1);
  await dayFilter.selectOption('99');
  await expect(page.locator('.cu-chooser option')).toHaveCount(countDay(99));
  await expect(page.locator('.cu-heading')).toContainText('Reserva (original D');
  await dayFilter.selectOption('3');
  await expect(page.locator('.cu-chooser option')).toHaveCount(countDay(3));
  await expect(dayFilter.locator('option[value="3.5"]')).toContainText('Día 03.5');
  const nearIds=await page.locator('.cu-chooser option').evaluateAll(nodes=>nodes.map(n=>n.value));
  expect(nearIds.sort()).toEqual(catalog.filter(r=>displayDay(r)===3).map(r=>r.id).sort());
  await dayFilter.selectOption('3.5');
  await expect(page.locator('.cu-chooser option')).toHaveCount(countDay(3.5));
  const farIds=await page.locator('.cu-chooser option').evaluateAll(nodes=>nodes.map(n=>n.value));
  expect(farIds.sort()).toEqual(catalog.filter(r=>displayDay(r)===3.5).map(r=>r.id).sort());
  expect(nearIds.filter(id=>farIds.includes(id))).toHaveLength(0);
  await dayFilter.selectOption('');
  await expect(page.locator('.cu-chooser option')).toHaveCount(countDay(null));
  await page.locator('.cu-chooser').selectOption('DISC-007-005');
  await expect(page.locator('.cu-heading h1')).toContainText('Tomorrow Never Dies');
  await page.getByRole('button',{name:'Evidencias',exact:true}).click();
  await expect(page.locator('.cu-page')).toContainText('00:26:00');
  await page.getByRole('button',{name:'Notas',exact:true}).click();
  await expect(page.locator('.cu-page')).toContainText('Excepciones documentales');
  await expect(page.getByRole('button',{name:'Quiero',exact:true})).toBeDisabled();
  await page.screenshot({path:'test-results/cine-'+viewport.width+'.png',fullPage:true});
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2)).toBeTruthy();

  // Simulate a tall portrait and a wide frame with no dependence on external hosts.
  await page.route('https://upload.wikimedia.org/**',route=>route.fulfill({contentType:'image/svg+xml',body:'<svg xmlns="http://www.w3.org/2000/svg" width="200" height="1600"><rect width="200" height="1600" fill="green"/></svg>'}));
  await dayFilter.selectOption(String(displayDay(catalog.find(r=>r.id==='DISC-BAT-015'))));
  await page.locator('.cu-chooser').selectOption('DISC-BAT-015');
  const photo=page.locator('.cu-inline-photo').first();
  await expect(photo).toBeVisible();
  await expect.poll(()=>photo.evaluate(im=>im.complete&&im.naturalHeight>0)).toBeTruthy();
  const dimensions=await photo.evaluate(im=>({h:im.getBoundingClientRect().height,w:im.getBoundingClientRect().width,fit:getComputedStyle(im).objectFit,grid:getComputedStyle(im.closest('.cu-media-grid')).gridTemplateColumns}));
  expect(dimensions.h).toBeLessThanOrEqual(441);
  expect(dimensions.w).toBeGreaterThan(180);
  expect(dimensions.fit).toBe('contain');
  expect(dimensions.grid.trim().split(/\s+/)).toHaveLength(1);
  await page.screenshot({path:'test-results/cine-portrait-'+viewport.width+'.png',fullPage:true});

  await page.getByRole('link',{name:'Planificación familiar',exact:true}).click();
  await expect(page.locator('[data-cine-family]')).toContainText('Iniciá sesión');
 });
}
