const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict'),path=require('node:path');
const dir=path.resolve(__dirname,'..'),data=JSON.parse(fs.readFileSync(path.join(dir,'data/itinerario-audios.json'),'utf8'));
class Elem{
 constructor(tag){this.tag=tag;this.children=[];this.parent=null;this.dataset={};this.className='';this.textContent='';this.attrs={};this.id='';}
 get isConnected(){return this===root||!!this.parent?.isConnected}
 append(...nodes){for(const n of nodes){n.parent=this;this.children.push(n)}}
 after(node){const p=this.parent;node.parent=p;p.children.splice(p.children.indexOf(this)+1,0,node)}
 remove(){if(this.parent){this.parent.children.splice(this.parent.children.indexOf(this),1);this.parent=null}}
 setAttribute(k,v){this.attrs[k]=v}
 querySelector(sel){if(sel.startsWith(':scope > '))return this.children.find(n=>n.className.split(' ').includes(sel.split('.').at(-1)))||null;
  return this.children.find(n=>n.className.split(' ').includes(sel.slice(1)))||this.children.map(n=>n.querySelector(sel)).find(Boolean)||null}
}
const root=new Elem('main'),hero=new Elem('section');hero.className='dayhero';root.append(hero);const eyebrow=new Elem('div');eyebrow.className='eyebrow';eyebrow.textContent='DÍA 03 / 13';hero.append(eyebrow);const agenda=new Elem('section');root.append(agenda);
const location={hash:'#dia-03'},handlers={},spoken=[],queued=[];let observer,cancelled=0;
const engine={getVoices:()=>[{lang:'es-GT',localService:true}],speak:u=>{spoken.push(u.text);queued.push(u)},cancel:()=>{cancelled++;queued.length=0}};
const window={speechSynthesis:engine,SpeechSynthesisUtterance:class {constructor(t){this.text=t}},addEventListener:(name,cb)=>handlers[name]=cb};
const context={window,location,document:{getElementById:()=>root,createElement:tag=>new Elem(tag)},MutationObserver:class{constructor(cb){observer=cb}observe(){}},fetch:async()=>({ok:true,json:async()=>data}),SpeechSynthesisUtterance:window.SpeechSynthesisUtterance};
const tick=()=>new Promise(r=>setImmediate(r));
const clean=s=>s.replace(/\s+/g,' ').trim();
(async()=>{
 vm.runInNewContext(fs.readFileSync(path.join(dir,'js/itinerario-audio.js'),'utf8'),context);await tick();
 const panel=root.children[1];assert.equal(panel.id,'itinerario-audios');assert.equal(root.children[2],agenda);
 const cards=panel.children.filter(c=>c.className==='itaudio-card');assert.equal(cards.length,2);
 for(let i=0;i<2;i++){
  const card=cards[i],actions=card.querySelector('.itaudio-actions'),details=card.querySelector('.itaudio-transcript'),status=card.querySelector('.itaudio-status');
  assert.equal(details.children.filter(n=>n.tag==='p').map(n=>n.textContent).join('\n\n'),data.days['03'][i].text);
  spoken.length=0;actions.children[0].onclick();assert(!actions.children[1].disabled);
  while(queued.length)queued.shift().onend();assert.equal(clean(spoken.join(' ')),clean(data.days['03'][i].text));assert.equal(status.textContent,'Lectura finalizada.');
 }
 const actions=cards[0].querySelector('.itaudio-actions');actions.children[0].onclick();actions.children[1].onclick();assert.equal(queued.length,0);assert(actions.children[1].disabled);
 actions.children[0].onclick();location.hash='#dia-04';handlers.hashchange();assert.equal(queued.length,0);assert(!panel.isConnected);
 location.hash='#dia-03';handlers.hashchange();await tick();observer();assert.equal(root.children.filter(n=>n.id==='itinerario-audios').length,1);
 assert(cancelled>=4);
 console.log('PASS · both complete texts spoken exactly (mock voice), placement, stop, switching day, remount without duplication');
})().catch(e=>{console.error(e);process.exitCode=1});
