'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict'),{createService}=require('./race/server.js'),Wire=require('./race/snapshot-wire'),Binary=require('./race/snapshot-binary');
const track='box-di-biliardo';
function peer(url){const ws=new WebSocket(url);ws.binaryType='arraybuffer';const dec=Wire.decoder(),messages=[],waiters=[];
  ws.onmessage=e=>{let m=typeof e.data==='string'?JSON.parse(e.data):Binary.decode(e.data);if(m?.type==='snapshot'||m?.type==='snapshot_delta'){m=dec.decode(m);if(!m)return;}if(!m)return;const i=waiters.findIndex(x=>m.type===x.type&&x.fn(m));if(i>=0){const w=waiters.splice(i,1)[0];clearTimeout(w.timer);w.resolve(m);}else{messages.push(m);if(messages.length>800)messages.shift();}};
  ws.onclose=()=>{for(const w of waiters.splice(0)){clearTimeout(w.timer);w.reject(Error('socket closed'));}};
  return {ws,messages,send:d=>ws.send(JSON.stringify({...d,ruleset:'R45-DRIVING-C6'})),wait(type,fn=()=>true,timeout=20000){const i=messages.findIndex(x=>x.type===type&&fn(x));if(i>=0)return Promise.resolve(messages.splice(i,1)[0]);return new Promise((resolve,reject)=>{const w={type,fn,resolve,reject,timer:setTimeout(()=>{const i=waiters.indexOf(w);if(i>=0)waiters.splice(i,1);reject(Error('timeout '+type));},timeout)};waiters.push(w);});}};}

async function room(native){
 const before=process.env.TTR_R18_PRIVATE_RELEASE;process.env.TTR_R18_PRIVATE_RELEASE='1';const peers=[],ticket=c=>c.repeat(43);
 const host={admit:async t=>({pilot:t,admission:'a'+t,name:'Synthetic '+t[0],unlockedCars:['scatto','tuono']}),moderationCheck:async()=>({blocked:[]})},svc=createService({allowNoOrigin:true,requireRegistered:true,rankedHost:host,maxActive:1,eliminationEnabled:true,resumeMs:45000});
 const flags={palco3d:1,palco3dGarage:1,palco3dExtraR11:1,palco3dElimination:1,palco3dExtraElimR18:1,sharedOverview:1,privateSceneRevision:'r46-laboratorio-v1'};
 try{await new Promise(r=>svc.server.listen(0,'127.0.0.1',r));const url='ws://127.0.0.1:'+svc.server.address().port+'/ws-r16';
 const connect=async(cap)=>{const p=peer(url);peers.push(p);const h=await p.wait('hello');assert(h.features.includes('palco3d_elim_camera_50_v1'));p.send({type:'snapshot_mode',mode:'binary-v2',...flags,...(cap?{elimCamera50V1:1}:{})});return p;};
 const a=await connect(true),b=await connect(native);a.send({type:'create',ticket:ticket('a'),car:0,capacity:4,track,mode:'elimination'});const j=await a.wait('joined');
 b.send({type:'join',ticket:ticket('b'),car:1,code:j.code});const k=await b.wait('joined');await a.wait('room_state',x=>x.members.length===2);for(const p of [a,b])p.send({type:'ready',ready:true});await a.wait('room_state',x=>x.members.length===2&&x.members.every(m=>m.ready));a.send({type:'start'});
 const [x,y]=await Promise.all([a.wait('start'),b.wait('start')]);assert.equal(x.palco3d,1);assert.equal(x.elimCamera50V1===1,native);assert.equal(y.elimCamera50V1===1,native);
 if(native){assert(x.initialElimCamera.nativeCamera);assert.deepEqual(x.initialElimCamera,y.initialElimCamera);}else assert.equal(x.initialElimCamera,undefined);
 const epoch=(await a.wait('room_state',m=>m.overview?.phase==='waiting')).overview.epoch;for(const p of [a,b])p.send({type:'overview_ready',track,epoch});await Promise.all([a.wait('all_loaded'),b.wait('all_loaded')]);
 const s=await a.wait('snapshot',m=>m.state.tick>0),t=await b.wait('snapshot',m=>m.state.tick===s.state.tick);assert.deepEqual(s.state.elimination.camera,t.state.elimination.camera);assert.equal(s.state.elimination.camera.nativeCamera===true,native);
 if(native){b.ws.close();await a.wait('player_disconnected');const older=await connect(false);older.send({type:'resume',code:k.code,token:k.resumeToken});await older.wait('resume_rejected');older.ws.close();const late=await connect(true);late.send({type:'resume',code:k.code,token:k.resumeToken});const resumed=await late.wait('resumed');assert(resumed.initialElimCamera.nativeCamera);const snap=await late.wait('snapshot');assert(snap.state.elimination.camera.nativeCamera);}
 }finally{for(const p of peers)try{p.ws.close();}catch{}await svc.close();if(before===undefined)delete process.env.TTR_R18_PRIVATE_RELEASE;else process.env.TTR_R18_PRIVATE_RELEASE=before;}
}
test('real binary WebSockets: every current peer starts native, incapable resume denied',()=>room(true));
test('real binary WebSockets: mixed cached clients keep legacy camera',()=>room(false));
