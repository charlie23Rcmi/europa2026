/* Local SDK simulation: no real accounts or database writes. */
const assert=require('node:assert/strict');
global.window=new EventTarget();
const listeners=new Map(),writes=[];
let authCallback,fail=false,hold=null;
const sdk={
 ref:(_db,path)=>path,
 onValue:(path,ok,bad)=>{const l={ok,bad};listeners.set(path,l);return()=>{if(listeners.get(path)===l)listeners.delete(path)}},
 serverTimestamp:()=>({'.sv':'timestamp'}),
 set:async(path,value)=>{writes.push({path,value});if(fail)throw Object.assign(Error('Denied'),{code:'PERMISSION_DENIED'});if(hold)await hold}
};
const emit=(path,value)=>listeners.get(path)?.ok({val:()=>value});
require('../js/cine-preferences.js');
const p=window.europaCinePreferences;
(async()=>{
 p.connect({db:{},auth:{},dbSdk:sdk,authSdk:{onAuthStateChanged:(_a,cb)=>{authCallback=cb}}});
 await assert.rejects(p.save('DISC-TEST-01','yes'));
 emit('.info/connected',true);
 authCallback({uid:'A',displayName:'Test A'});
 emit('cinePreferences/A',{});
 emit('cinePreferences',{});
 await assert.rejects(p.save('invalid/id','yes'));
 await assert.rejects(p.save('DISC-TEST-01','invalid'));
 assert.equal(await p.save('DISC-TEST-01','yes'),true);
 assert.equal(writes.at(-1).path,'cinePreferences/A/DISC-TEST-01');
 assert.deepEqual(writes.at(-1).value,{choice:'yes',updatedAt:{'.sv':'timestamp'}});
 emit('cinePreferences/A',{'DISC-TEST-01':{choice:'yes'}});
 assert.equal(p.state().values['DISC-TEST-01'].choice,'yes');
 const old=listeners.get('cinePreferences/A');
 authCallback({uid:'B',displayName:'Test B'});
 assert.deepEqual(p.state().values,{});
 old.ok({val:()=>({'DISC-TEST-01':{choice:'no'}})});
 assert.deepEqual(p.state().values,{});
 emit('cinePreferences/B',{});
 emit('cinePreferences',{A:{'DISC-TEST-01':{choice:'yes'}}});
 assert.equal(p.familyState().members.length,1);
 await p.save('DISC-TEST-01','no');
 assert.equal(writes.at(-1).path,'cinePreferences/B/DISC-TEST-01');
 emit('.info/connected',false);
 await assert.rejects(p.save('DISC-TEST-01','maybe'));
 emit('.info/connected',true);
 fail=true;
 await assert.rejects(p.save('DISC-TEST-01','maybe'));
 assert.match(p.state().error,/permiso/);
 assert.equal(p.state().busy.length,0);
 authCallback(null);
 assert.equal(p.state().authenticated,false);
 assert.deepEqual(p.state().values,{});
 assert.deepEqual(p.familyState().members,[]);
 assert.equal(p.familyState().loaded,false);
 console.log('PASS: simulated session, per-UID write path, invalid input, stale callback, family read, disconnect, permission rejection, logout.');
})().catch(e=>{console.error(e);process.exitCode=1});
