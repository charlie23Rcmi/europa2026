/* Menu metadata, images and navigation belong to data/menu.json. */
const menuCatalog=window.europaCatalogs.menu;
const modules=menuCatalog.modules.map(m=>[m.id,m.label]);
const app=document.getElementById('app');
const opsMeta=menuCatalog.modules.map(m=>[m.icon,m.description]);
const euMenuEscape=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const euMenuIcon=p=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+euMenuEscape(p)+'"/></svg>';
const euMediaCache=new Map();
async function euMenuImage(spec){
 if(spec.kind==='direct')return spec.url;
 if(spec.kind==='hotel')return window.europaCatalogs.hoteles.photosByPointId[spec.pointId]?.[spec.index];
 if(spec.kind!=='wikipedia')return null;
 if(!euMediaCache.has(spec.title))euMediaCache.set(spec.title,(async()=>{
  const u='https://en.wikipedia.org/w/api.php?origin=*&action=query&format=json&redirects=1&prop=pageimages&piprop=thumbnail&pithumbsize=900&titles='+encodeURIComponent(spec.title);
  const r=await fetch(u,{signal:AbortSignal.timeout(9000)});if(!r.ok)return null;
  const d=await r.json();return Object.values(d.query?.pages||{})[0]?.thumbnail?.source||null
 })().catch(()=>null));
 return euMediaCache.get(spec.title);
}
async function euLoadMedia(node,spec,hero=false){
 const url=await euMenuImage(spec);if(!node.isConnected||!url||!/^https:\/\//i.test(url))return;
 const im=new Image();im.alt='';im.decoding='async';im.loading=hero?'eager':'lazy';
 im.onerror=()=>{im.remove();node.classList.remove('has-photo')};
 im.onload=()=>{if(im.naturalWidth>=200&&node.isConnected)node.classList.add('has-photo');else im.remove()};
 node.prepend(im);im.src=url
}
function euMenuHydrate(){
 const root=document.querySelector('.eu-home');if(!root||root.dataset.hydrated)return;root.dataset.hydrated='true';
 const byId=Object.fromEntries(menuCatalog.modules.map(m=>[m.id,m]));
 for(const card of root.querySelectorAll('[data-module]'))euLoadMedia(card,byId[card.dataset.module].image);
 const hero=root.querySelector('.eu-home-hero'),media=hero.querySelector('.eu-hero-media'),dots=[...hero.querySelectorAll('.eu-hero-dot')];
 let generation=0;
 function choose(i){const gen=++generation;media.replaceChildren();media.classList.remove('has-photo');dots.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===i)));const stage=document.createElement('div');stage.className='eu-hero-stage';media.append(stage);euLoadMedia(stage,menuCatalog.hero.slides[i],true);if(gen!==generation)stage.remove()}
 dots.forEach((b,i)=>b.addEventListener('click',()=>choose(i)));choose(0);
 const disclosure=root.querySelector('.eu-days');root.querySelector('.eu-day-toggle').addEventListener('click',()=>{disclosure.open=!disclosure.open;root.querySelector('.eu-day-toggle').setAttribute('aria-expanded',String(disclosure.open));if(disclosure.open)disclosure.scrollIntoView({block:'nearest'})});
}
function euBottomNav(){
 let nav=document.getElementById('eu-bottom-nav');if(!nav){nav=document.createElement('nav');nav.id='eu-bottom-nav';nav.className='eu-bottom-nav';nav.setAttribute('aria-label','Navegación rápida');document.body.append(nav)}
 const hash=location.hash||'#inicio',group=hash.startsWith('#dia-')?'#itinerario':hash==='#cine-gaming'||hash==='#cine-accion'||hash==='#cine-spots'?'#panoramica':hash;
 nav.innerHTML=menuCatalog.bottomNavigation.map(x=>'<a href="'+euMenuEscape(x.target)+'"'+(group===x.target?' aria-current="page"':'')+'>'+euMenuIcon(x.icon)+'<span>'+euMenuEscape(x.label)+'</span></a>').join('');
 document.body.classList.add('eu-dock-enabled');
}
function opsHome(){
 const esc=euMenuEscape,days=window.europaCatalogs.itinerario.days,flights=window.europaCatalogs.vuelos.flights;
 const now=new Date(),today=Date.UTC(now.getFullYear(),now.getMonth(),now.getDate()),epoch=d=>Date.parse(d+'T00:00:00Z');
 const start=epoch(days[0].date),end=epoch(days.at(-1).date),index=days.findIndex(d=>epoch(d.date)===today),focus=index>=0?days[index]:today<start?days[0]:days.at(-1);
 const format=d=>new Intl.DateTimeFormat('es-GT',{day:'numeric',month:'short',timeZone:'UTC'}).format(new Date(epoch(d)));
 const byId=Object.fromEntries(menuCatalog.modules.map(m=>[m.id,m]));
 const tile=id=>{const m=byId[id];return '<a class="tile opstile eu-menu-tile" href="#'+esc(id)+'" data-module="'+esc(id)+'"><span class="eu-menu-caption">'+euMenuIcon(m.icon)+'<strong>'+esc(m.label)+'</strong></span></a>'};
 const sections=menuCatalog.groups.map(g=>'<section class="eu-menu-section" data-group="'+esc(g.id)+'"><div class="eu-section-heading"><h2>'+esc(g.title)+'</h2><p>'+esc(g.subtitle)+'</p></div><nav class="eu-menu-grid" aria-label="'+esc(g.title)+'">'+g.items.map(tile).join('')+'</nav></section>').join('');
 const chips=days.map(d=>'<a class="eu-day-chip'+(d.id===focus.id?' eu-day-focus':'')+'" href="#'+esc(d.id)+'" aria-label="'+esc('Día '+d.day+' · '+d.city+' · '+format(d.date))+'"><small>'+esc(format(d.date))+'</small><strong>'+String(d.day).padStart(2,'0')+'</strong></a>').join('');
 const dates=esc(format(days[0].date))+' — '+esc(format(days.at(-1).date));
 const dots=menuCatalog.hero.slides.map((x,i)=>'<button type="button" class="eu-hero-dot" aria-label="'+esc('Ver portada de '+x.label)+'" aria-pressed="'+String(i===0)+'"></button>').join('');
 const state=today<start?Math.ceil((start-today)/86400000)+' días para salir':today>end?'Viaje finalizado':'Día '+(index+1)+' de '+days.length;
 return '<div class="eu-home"><section class="eu-home-hero"><div class="eu-hero-media" aria-hidden="true"></div><div class="eu-hero-content"><span class="eu-hero-rule"></span><h1>'+esc(menuCatalog.hero.title)+'</h1><p>'+esc(menuCatalog.hero.subtitle)+'</p><small class="eu-trip-status">✓ Viaje confirmado · '+esc(state)+'</small><div class="eu-hero-summary"><button class="eu-day-toggle" type="button" aria-expanded="false" aria-controls="eu-days">'+euMenuIcon(menuCatalog.bottomNavigation[2].icon)+'<span><strong>'+days.length+' días</strong><small>'+dates+'</small></span></button><a href="#vuelos">'+euMenuIcon(menuCatalog.bottomNavigation[4].icon)+'<span><strong>'+flights.length+' vuelos</strong><small>Trayectos</small></span></a><a class="eu-trip-link" href="#viaje-confirmado"><span><strong>Mi viaje</strong><small>Confirmado</small></span><b>→</b></a></div></div><div class="eu-hero-dots">'+dots+'</div></section><details id="eu-days" class="eu-days"><summary>Tu viaje, día a día</summary><div class="eu-day-strip">'+chips+'</div></details>'+sections+'<a class="eu-lab-link" href="laboratorio/">🧪 Laboratorio de desarrollo <small>Próximas mejoras · vista experimental</small></a></div>';
}
function render(){const id=location.hash.slice(1),m=modules.find(x=>x[0]===id);const tiles=modules.map((x,i)=>'<a class="tile" href="#'+x[0]+'"><small>'+String(i+1).padStart(2,'0')+' /</small><strong>'+x[1]+'</strong></a>').join('');app.innerHTML=m?'<a href="#inicio">← Inicio</a><h1>'+m[1]+'</h1><div class="notice">Pendiente de implementación. Se incorporará información validada.</div><h2>Otros módulos</h2><nav class="grid" aria-label="Módulos">'+tiles+'</nav>':opsHome();document.title=(m?m[1]+' | ':'')+'Europa 2026';window.scrollTo(0,0);queueMicrotask(()=>{euBottomNav();euMenuHydrate()})}window.addEventListener('hashchange',render);
window.addEventListener('hashchange',()=>queueMicrotask(()=>{euBottomNav();euMenuHydrate()}));
