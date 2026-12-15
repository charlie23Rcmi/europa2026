const {test,expect}=require('@playwright/test');
const {spawn}=require('node:child_process');
let server;
test.beforeAll(async()=>{server=spawn('python3',['-m','http.server','8765','--bind','127.0.0.1'],{stdio:'ignore'});for(let i=0;i<50;i++){try{if((await fetch('http://127.0.0.1:8765/')).ok)return}catch{}await new Promise(r=>setTimeout(r,200))}throw Error('Server unavailable')});
test.afterAll(()=>server?.kill());
for(const viewport of [{width:1366,height:900},{width:390,height:844}]){
 test('Unified cinema '+viewport.width,async({page})=>{
  await page.setViewportSize(viewport);
  await page.route('**/*',async route=>{const u=new URL(route.request().url());if(u.hostname==='127.0.0.1')await route.continue();else await route.abort()});
  await page.goto('http://127.0.0.1:8765/#cine-gaming');
  await expect(page.locator('.cu-top')).toContainText('190 escenas',{timeout:30000});
  await expect(page.locator('.cu-heading h1')).toBeVisible();
  await expect(page.locator('.cu-chooser option')).toHaveCount(190);
  await page.locator('.cu-chooser').selectOption('DISC-007-005');
  await expect(page.locator('.cu-heading h1')).toContainText('Tomorrow Never Dies');
  await page.getByRole('button',{name:'Evidencias',exact:true}).click();
  await expect(page.locator('.cu-page')).toContainText('00:26:00');
  await page.getByRole('button',{name:'Notas',exact:true}).click();
  await expect(page.locator('.cu-page')).toContainText('Excepciones documentales');
  await expect(page.getByRole('button',{name:'Quiero',exact:true})).toBeDisabled();
  await page.screenshot({path:'test-results/cine-'+viewport.width+'.png',fullPage:true});
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2)).toBeTruthy();
  await page.getByRole('link',{name:'Planificación familiar',exact:true}).click();
  await expect(page.locator('[data-cine-family]')).toContainText('Iniciá sesión');
 });
}
