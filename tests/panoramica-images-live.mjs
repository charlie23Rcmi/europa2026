import fs from 'node:fs/promises';
import {chromium} from 'playwright';
const read=async p=>JSON.parse(await fs.readFile(p,'utf8'));
const links=await read('laboratorio/panoramica/location-links.json');
const extra=await read('laboratorio/panoramica/supplementary-locations.json');
const discovery=await read('laboratorio/panoramica/discovery-gallery-index.json');
const cine=await read('data/cine-gaming.json');
const refs=new Map();
function add(url,id){if(typeof url!=='string'||!url.startsWith('https://'))return;if(!refs.has(url))refs.set(url,new Set());refs.get(url).add(id)}
const all=[...Object.entries(links.days).flatMap(([day,rows])=>Object.values(rows).map(x=>({...x,day:Number(day)}))),...Object.values(links.hotels),...extra.locations];
const days=new Map();
for(const x of all){if(!days.has(x.day))days.set(x.day,await read('laboratorio/photo-spots/data/day-'+x.day+'.json'));const p=days.get(x.day).points.find(p=>p.id===x.pointId);for(const s of p?.spots||[])if(['approved','pending'].includes(s.status))add(s.url,s.id);for(const id of x.cinemaIds||[]){const s=[...cine.references,...cine.contextRecords].find(y=>y.id===id);add(s?.A?.url,id);for(const b of s?.B||[])add(b.url,id)}}
const audit=await read('laboratorio/panoramica/audits/discovery-relations-consolidated.json');
for(const row of [...discovery.rows,...audit.rows.filter(x=>discovery.hotelOutingIds.includes(x.id))]){const s=await read(row.document);for(const img of [s.primaryFilmStill,...(s.realPhotos||[])]){const e=String(img?.status||img?.verified||'');if(/visually inspected|visible image inspected|actual image pixels returned/i.test(e)&&!/not inspected|not verified|unverified/i.test(e))add(img.url,row.id)}}
add('https://www.movie-locations.com/movies/g/Gentlemen-Princess-Victoria-bar.jpg','CIN-D02-P02-01-S01');
const browser=await chromium.launch();const page=await browser.newPage();await page.goto('about:blank');
const entries=[...refs];const results=[];
try{for(let i=0;i<entries.length;i+=12){const batch=entries.slice(i,i+12);const checked=await page.evaluate(async urls=>Promise.all(urls.map(url=>new Promise(resolve=>{const image=new Image();image.referrerPolicy='no-referrer';const timer=setTimeout(()=>finish('timeout'),15000);let done=false;function finish(status){if(done)return;done=true;clearTimeout(timer);image.onload=null;image.onerror=null;resolve({url,status,width:image.naturalWidth,height:image.naturalHeight});}image.onload=()=>finish(image.naturalWidth>0?'loaded':'empty');image.onerror=()=>finish('error');image.src=url;}))),batch.map(x=>x[0]));for(const x of checked)results.push({...x,ids:[...refs.get(x.url)]});console.log('Checked '+results.length+'/'+entries.length);}}finally{await browser.close()}
const report={version:'V0.7.68a',scope:'Live browser image decoding, no interception; not a geographic or visual identity certification',checkedAt:new Date().toISOString(),total:results.length,loaded:results.filter(x=>x.status==='loaded').length,failed:results.filter(x=>x.status!=='loaded').length,results};await fs.writeFile('panoramica-image-report.json',JSON.stringify(report,null,2));console.log('IMAGE AUDIT '+JSON.stringify({total:report.total,loaded:report.loaded,failed:report.failed}));if(!report.total)throw Error('Empty image audit');
