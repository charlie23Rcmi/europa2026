const vm=require("node:vm"),fs=require("node:fs"),assert=require("node:assert/strict"),path=require("node:path");
const dir=path.resolve(__dirname,".."),data=JSON.parse(fs.readFileSync(path.join(dir,"data/itinerario-audios.json"),"utf8"));
const source=fs.readFileSync(path.join(dir,"js/itinerario-audio.js"),"utf8");
const storage=new Map(), speedKey="europa2026.itinerario.audio.speed.v1";
const clean=s=>s.replace(/\s+/g," ").trim();
const tick=()=>new Promise(r=>setImmediate(r));
function fixture(initial="03"){
 class Elem {
  constructor(tag){this.tag=tag;this.children=[];this.parent=null;this.dataset={};this.className="";this.textContent="";this.attrs={};this.id="";}
  get isConnected(){return this===root||!!this.parent?.isConnected}
  append(...nodes){for(const n of nodes){n.parent=this;this.children.push(n)}}
  after(node){const p=this.parent;node.parent=p;p.children.splice(p.children.indexOf(this)+1,0,node)}
  remove(){if(this.parent){this.parent.children.splice(this.parent.children.indexOf(this),1);this.parent=null}}
  setAttribute(k,v){this.attrs[k]=v}
  querySelector(sel){if(sel.startsWith(":scope > "))return this.children.find(n=>n.className.split(" ").includes(sel.split(".").at(-1)))||null;
   return this.children.find(n=>n.className.split(" ").includes(sel.slice(1)))||this.children.map(n=>n.querySelector(sel)).find(Boolean)||null}
 }
 const root=new Elem("main"),hero=new Elem("section");hero.className="dayhero";root.append(hero);
 const eyebrow=new Elem("div");eyebrow.className="eyebrow";eyebrow.textContent="DÍA "+initial+" / 13";hero.append(eyebrow);
 const agenda=new Elem("section");root.append(agenda);
 const location={hash:"#dia-"+initial},handlers={},spoken=[],queued=[];let observer,cancelled=0,hasVoice=true;
 const engine={getVoices:()=>hasVoice?[{lang:"es-GT",localService:true}]:[],speak:u=>{spoken.push({text:u.text,rate:u.rate});queued.push(u)},cancel:()=>{cancelled++;queued.length=0}};
 const window={speechSynthesis:engine,SpeechSynthesisUtterance:class {constructor(t){this.text=t}},addEventListener:(name,cb)=>handlers[name]=cb};
 const context={window,location,document:{getElementById:()=>root,createElement:tag=>new Elem(tag)},MutationObserver:class{constructor(cb){observer=cb}observe(){}},fetch:async()=>({ok:true,json:async()=>data}),SpeechSynthesisUtterance:window.SpeechSynthesisUtterance,localStorage:{getItem:k=>storage.get(k)??null,setItem:(k,v)=>storage.set(k,v)}};
 vm.runInNewContext(source,context);
 const panel=()=>root.children.find(n=>n.id==="itinerario-audios");
 return {root,hero,agenda,handlers,spoken,queued,panel,observer:()=>observer(),setVoice:v=>{hasVoice=v},cancelled:()=>cancelled,
  async move(day){location.hash=day?"#dia-"+day:"#inicio";eyebrow.textContent="DÍA "+(day||"--")+" / 13";handlers.hashchange();await tick();observer()},
  finish(){while(queued.length)queued.shift().onend()}
 };
}
(async()=>{
 assert.equal(Object.keys(data.days).length,13);
 assert.equal(Object.values(data.days).flat().filter(i=>i.id==="official").length,11);
 assert.equal(Object.values(data.days).flat().filter(i=>i.id==="alfred").length,13);
 assert.equal(data.days["07"][0].text.match(/Salida para realizar una visita panorámica de la capital de los Países Bajos/g).length,2);
 assert(!/245098712|259559911|402901038|ROBB GARCIA/i.test(JSON.stringify(data)));
 let f=fixture();await tick();
 assert.equal(f.root.children[1],f.panel());assert.equal(f.root.children[2],f.agenda);
 let group=f.panel().querySelector(".itaudio-speeds");assert.deepEqual(group.children.map(b=>b.textContent),["0.75×","1×","1.25×","1.5×","2×"]);
 assert.equal(group.children[1].attrs["aria-pressed"],"true");
 const card=f.panel().children.find(n=>n.dataset.audio==="official"),actions=card.querySelector(".itaudio-actions");
 actions.children[0].onclick();assert.equal(f.spoken.at(-1).rate,1);
 const oldMeta=card.querySelector(".itaudio-meta").textContent;
 group.children[3].onclick();assert.equal(storage.get(speedKey),"1.5");assert.notEqual(card.querySelector(".itaudio-meta").textContent,oldMeta);
 f.queued.shift().onend();assert.equal(f.spoken.at(-1).rate,1.5);
 f.finish();assert.equal(clean(f.spoken.map(x=>x.text).join(" ")),clean(data.days["03"][0].text));
 assert.equal(card.querySelector(".itaudio-status").textContent,"Lectura finalizada.");
 // Verify every transcript and mock readback, with the same chosen speed across all 13 days.
 for(let day=1;day<=13;day++){
  const d=String(day).padStart(2,"0");
  await f.move(d);
  const panel=f.panel();assert.equal(panel.dataset.day,d);
  assert.equal(f.root.children.filter(n=>n.id==="itinerario-audios").length,1);
  assert.equal(panel.querySelector(".itaudio-speeds").children[3].attrs["aria-pressed"],"true");
  const cards=panel.children.filter(n=>n.className==="itaudio-card");
  assert.equal(cards.length,data.days[d].length);
  for(let i=0;i<cards.length;i++){
   const item=data.days[d][i],c=cards[i],a=c.querySelector(".itaudio-actions"),details=c.querySelector(".itaudio-transcript");
   assert.equal(details.children.filter(n=>n.tag==="p").map(n=>n.textContent).join("\n\n"),item.text);
   f.spoken.length=0;a.children[0].onclick();assert(!a.children[1].disabled);
   f.finish();assert.equal(clean(f.spoken.map(x=>x.text).join(" ")),clean(item.text));
   assert(f.spoken.every(x=>x.rate===1.5));assert.equal(c.querySelector(".itaudio-status").textContent,"Lectura finalizada.");
  }
 }
 // Stop on day changes / leaving the itinerary. Reload retains preference.
 await f.move("03");f.panel().children.find(n=>n.dataset.audio==="alfred").querySelector(".itaudio-actions").children[0].onclick();assert(f.queued.length);
 await f.move();assert.equal(f.queued.length,0);assert(!f.panel());
 f=fixture("01");await tick();assert.equal(f.panel().querySelector(".itaudio-speeds").children[3].attrs["aria-pressed"],"true");
 f.panel().querySelector(".itaudio-speeds").children[4].onclick();assert.equal(storage.get(speedKey),"2");
 const a=f.panel().children.find(n=>n.dataset.audio==="alfred").querySelector(".itaudio-actions");
 a.children[0].onclick();assert.equal(f.spoken.at(-1).rate,2);a.children[1].onclick();assert.equal(f.queued.length,0);
 f.setVoice(false);a.children[0].onclick();assert.match(f.panel().children.find(n=>n.dataset.audio==="alfred").querySelector(".itaudio-status").textContent,/No se encontró una voz local/);
 console.log("PASS · 13 days, exactly 24 narrations, all readbacks complete (mock), 5 speeds, live speed change, persistence across navigation and reload, stop, no duplicate panel, no passenger identifiers.");
})().catch(e=>{console.error(e);process.exitCode=1});
