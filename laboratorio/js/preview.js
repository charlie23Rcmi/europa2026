/* Read-only QA shell; no production scripts, Firebase or storage. */
(async()=>{
 const app=document.getElementById('app');
 try{
  const get=async file=>{const r=await fetch(file,{cache:'no-cache'});if(!r.ok)throw Error(file+' HTTP '+r.status);return r.json()};
  const [menu,snapshot]=await Promise.all([get('data/menu.json'),get('data/preview-context.json')]);
  if(menu.schemaVersion!==1||snapshot.schemaVersion!==1)throw Error('Catálogo incompatible');
  window.europaCatalogs={menu,itinerario:snapshot.itinerario,vuelos:snapshot.vuelos,hoteles:snapshot.hoteles};
  await new Promise((resolve,reject)=>{const s=document.createElement('script');s.src='js/inicio.js?v=0766-dev2';s.onload=resolve;s.onerror=reject;document.head.append(s)});
  const allowed=new Set([...menu.modules.map(x=>'#'+x.id),...snapshot.itinerario.days.map(x=>'#'+x.id)]);
  function mount(){
   app.innerHTML=opsHome();euBottomNav();euMenuHydrate();
   for(const a of document.querySelectorAll('#app a[href^="#"],#eu-bottom-nav a[href^="#"]')){
    const h=a.getAttribute('href');if(h==='#inicio')a.href='./';else if(h==='#panoramica')a.href='panoramica/';else if(h==='#photo-spots')a.href='photo-spots/';else if(allowed.has(h))a.href='../'+h;else a.removeAttribute('href');
   }
   document.title='Laboratorio | Europa 2026';
  }
  mount();
  // Keep the imported renderer from using local hash routing in this preview.
  window.addEventListener('hashchange',event=>{event.stopImmediatePropagation();mount()},true);
  document.documentElement.dataset.previewReady='true';
 }catch(e){app.replaceChildren();const p=document.createElement('p');p.textContent='No se pudo cargar la vista experimental.';const a=document.createElement('a');a.href='../#inicio';a.textContent='Volver a producción';app.append(p,a);console.error(e)}
})();
