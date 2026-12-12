// Europa 2026 V0.7.64 — only hotel selections are shared.
const allowed = {
  'london-hotel':['hi-west','pp-royal'],
  'brujas-hotel':['ibis-brugge','green-brugge','brussels-hotel'],
  'amsterdam-hotel':['corendon','ibis-schiphol'],
  'frankfurt-hotel':['novotel','messe','mercure'],
  'paris-hotel':['novotel-paris-defense','ibis-nanterre','ibis-defense','bb-nanterre']
};
const keys=Object.keys(allowed);
const clean=(source)=>Object.fromEntries(keys.filter(k=>allowed[k].includes(source?.[k])).map(k=>[k,source[k]]));
const confirmed={'london-hotel':'pp-royal','brujas-hotel':'ibis-brugge','amsterdam-hotel':'ibis-schiphol','frankfurt-hotel':'novotel','paris-hotel':'novotel-paris-defense'};
const backupKey='europa2026.hotels.pre-cloud.v1', migratedKey='europa2026.hotels.cloud-seen.v1';
let backup=clean(routeRead()), migrated=false;
try{
  const prior=localStorage.getItem(backupKey);
  if(prior!==null)backup=clean(JSON.parse(prior));
  else localStorage.setItem(backupKey,JSON.stringify(backup));
  migrated=localStorage.getItem(migratedKey)==='1';
}catch{}
let ready=false,connected=false,user=null,cloud={},busy=false,failed=false,notice='';
const bar=document.createElement('section');
bar.id='hotel-cloud';bar.setAttribute('aria-label','Sincronización de hoteles');
bar.style.cssText='display:flex;align-items:center;flex-wrap:wrap;gap:8px;padding:10px 5%;border-bottom:1px solid #34445b;background:#17263a;font-size:14px';
const status=document.createElement('span');status.setAttribute('role','status');status.setAttribute('aria-live','polite');status.style.flex='1 1 230px';bar.append(status);
function button(label){const b=document.createElement('button');b.type='button';b.textContent=label;b.style.cssText='font:inherit;padding:8px 12px;border:1px solid #849bb5;border-radius:8px;background:#203149;color:#f4f7fb;cursor:pointer';bar.append(b);return b}
const login=button('Iniciar sesión con Google'),logout=button('Cerrar sesión'),publish=button('Publicar hoteles de este dispositivo'),publishConfirmed=button('Cargar hoteles del viaje confirmado');
document.querySelector('header').after(bar);
function refresh(){
  const online=ready&&connected&&!failed;
  status.textContent=(failed?'Hoteles: conexión no disponible · copia local':!ready?'Hoteles: conectando · copia local':!connected?'Hoteles: sin conexión · última copia local':'Hoteles: sincronización activa')+' · '+(user?'Sesión Google activa':'Solo consulta')+(busy?' · Guardando…':'')+(notice?' · '+notice:'');
  login.hidden=!!user;logout.hidden=!user;login.disabled=busy||failed;logout.disabled=busy;
  const initial=online&&!!user&&!busy&&!migrated&&!Object.keys(cloud).length;
  publish.hidden=!initial||!Object.keys(backup).length;
  publishConfirmed.hidden=!initial;
}
function markSeen(){migrated=true;try{localStorage.setItem(migratedKey,'1')}catch{}}
function apply(snapshot){
  const nextCloud=clean(snapshot);
  const previous=routeRead(), next={...previous};
  for(const k of keys){delete next[k];if(nextCloud[k])next[k]=nextCloud[k]}
  cloud=nextCloud;
  if(Object.keys(cloud).length)markSeen();
  routeSession=next;
  try{localStorage.setItem(routeKey,JSON.stringify(next))}catch{}
  if(keys.every(k=>previous[k]===next[k]))return;
  syncHotelSummary();
  const h=location.hash;
  if(h==='#hoteles')hotelRender();
  else if(h==='#mapas')mapRender();
  else if(h==='#itinerario'||/^#dia-\d{2}$/.test(h))itineraryRender();
  else if(h==='#panoramica')panoramaRender();
  else if(h==='#alimentacion')foodRender();
  else if(h==='#pendientes')pendingRender();
  else if(h==='#photo-spots')psPreviewRender();
  else if(h==='#cine-historico')ciResearchRender();
  else if(h==='#cine-gaming')window.dispatchEvent(new Event('hashchange'));
}
function reject(message){notice=message;refresh();return false}
function canWrite(){
  if(!ready||!connected||failed)return reject('Sin conexión confirmada: no se modificó ningún hotel.');
  if(!user)return reject('Iniciá sesión con Google para modificar hoteles.');
  if(busy)return reject('Hay una modificación en curso.');
  return true;
}
window.europaHotelSync={save:async()=>reject('Firebase aún no está disponible.')};
refresh();
(async()=>{
  try{
    const base='https://www.gstatic.com/firebasejs/13.4.0/';
    const [appSdk,authSdk,dbSdk]=await Promise.all([import(base+'firebase-app.js'),import(base+'firebase-auth.js'),import(base+'firebase-database.js')]);
    const firebaseApp=appSdk.initializeApp({
      apiKey:'AIzaSyDUfcvvbImcJ0ahTij1pnp4bY45Knyc0MQ',
      authDomain:'europa2026-a9bc3.firebaseapp.com',
      databaseURL:'https://europa2026-a9bc3-default-rtdb.firebaseio.com',
      projectId:'europa2026-a9bc3',
      storageBucket:'europa2026-a9bc3.firebasestorage.app',
      messagingSenderId:'624539945749',
      appId:'1:624539945749:web:217cfc5673e41ac62af71c'
    });
    const auth=authSdk.getAuth(firebaseApp),db=dbSdk.getDatabase(firebaseApp);
    const hotels=dbSdk.ref(db,'hotels');
    const provider=new authSdk.GoogleAuthProvider();provider.setCustomParameters({prompt:'select_account'});
    authSdk.onAuthStateChanged(auth,(u)=>{user=u;refresh()},()=>reject('No se pudo comprobar la sesión.'));
    dbSdk.onValue(dbSdk.ref(db,'.info/connected'),s=>{connected=s.val()===true;refresh()});
    dbSdk.onValue(hotels,s=>{ready=true;failed=false;apply(s.val());refresh()},()=>{failed=true;reject('No se pudo consultar la base de datos.')});
    login.onclick=async()=>{notice='';busy=true;refresh();try{await authSdk.signInWithPopup(auth,provider)}catch(e){notice=e.code==='auth/popup-blocked'?'Permití ventanas emergentes y volvé a intentar.':'No se pudo iniciar sesión con Google.'}finally{busy=false;refresh()}};
    logout.onclick=async()=>{try{await authSdk.signOut(auth);notice='Sesión cerrada.'}catch{notice='No se pudo cerrar sesión.'}refresh()};
    async function write(target,update){
      if(!canWrite())return false;
      busy=true;notice='';refresh();
      try{
        const result=await dbSdk.runTransaction(target,update,{applyLocally:false});
        if(!result.committed){notice='No se guardó: ya existe una selección compartida.';return false}
        markSeen();notice='Cambio confirmado en Firebase.';return true;
      }catch(e){notice=/permission.denied/i.test(String(e.code)+' '+String(e.message))?'Cuenta sin permiso o valor rechazado por las reglas.':'No se pudo confirmar el cambio.';return false}
      finally{busy=false;refresh()}
    }
    window.europaHotelSync.save=async(id,value)=>{
      if(!Object.hasOwn(allowed,id)||(value!==null&&!allowed[id].includes(value)))return reject('Selección no válida.');
      return write(dbSdk.child(hotels,id),()=>value);
    };
    async function initial(values){
      if(!canWrite()||migrated||Object.keys(cloud).length)return;
      if(!window.confirm('¿Publicar estos hoteles para todos los dispositivos? Solo se hará si Firebase sigue vacío.'))return;
      await write(hotels,current=>current===null?values:undefined);
    }
    publish.onclick=()=>initial(backup);
    publishConfirmed.onclick=()=>initial(confirmed);
    refresh();
  }catch(e){failed=true;reject('No se pudo cargar Firebase. Se conserva la última copia disponible.');console.warn('Hotel sync initialization failed',e.code||e.name)}
})();
