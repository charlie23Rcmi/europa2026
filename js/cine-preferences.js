/* V0.7.69 — independent cinema preferences, using the existing Firebase session. */
(()=>{
"use strict";
let api=null,session=null,connected=false,loaded=false,values={},error="",busy=new Set(),unsubscribe=()=>{},epoch=0;
const choices=new Set(["yes","maybe","no"]);
const validId=id=>typeof id==="string"&&/^(CIN|DISC)-[A-Z0-9-]{1,100}$/.test(id);
const emit=()=>window.dispatchEvent(new Event("europa-cine-preferences"));
const clean=data=>Object.fromEntries(Object.entries(data||{}).filter(([id,v])=>validId(id)&&choices.has(v?.choice)));
function state(){return {authenticated:!!session,displayName:session?.displayName||session?.email||null,connected,loaded,error,values:{...values},busy:[...busy]}}
async function save(id,choice){
 if(!validId(id)||!choices.has(choice))throw Error("Selección inválida");
 if(!api||!session||!connected||!loaded||error)throw Error("Iniciá sesión y verificá la conexión y los permisos.");
 if(busy.has(id))return false;
 const uid=session.uid,version=epoch;busy.add(id);emit();
 try{
  await api.dbSdk.set(api.dbSdk.ref(api.db,"cinePreferences/"+uid+"/"+id),{choice,updatedAt:api.dbSdk.serverTimestamp()});
  return version===epoch;
 }catch(e){if(version===epoch){error=e.code==="PERMISSION_DENIED"?"Firebase rechazó el permiso de escritura.":"No se pudo confirmar la selección.";emit()}throw Error(error||"La sesión cambió.")}
 finally{if(version===epoch){busy.delete(id);emit()}}
}
function connect(next){
 if(api)return;api=next;
 api.dbSdk.onValue(api.dbSdk.ref(api.db,".info/connected"),snap=>{connected=snap.val()===true;emit()},()=>{connected=false;emit()});
 api.authSdk.onAuthStateChanged(api.auth,u=>{
  unsubscribe();epoch++;session=u;values={};busy.clear();loaded=false;error="";emit();
  if(!u)return;const version=epoch;
  unsubscribe=api.dbSdk.onValue(api.dbSdk.ref(api.db,"cinePreferences/"+u.uid),snap=>{if(version!==epoch)return;values=clean(snap.val());loaded=true;error="";emit()},()=>{if(version!==epoch)return;loaded=false;error="La cuenta no tiene permiso de lectura de preferencias.";emit()});
 },()=>{unsubscribe();epoch++;session=null;values={};busy.clear();loaded=false;error="No se pudo comprobar la sesión.";emit()});
}
window.europaCinePreferences=Object.freeze({connect,state,save});
})();
