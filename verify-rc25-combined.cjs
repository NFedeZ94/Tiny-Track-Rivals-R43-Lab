'use strict';
const assert=require('node:assert/strict'),test=require('node:test'),fs=require('node:fs'),path=require('node:path');
const Engine=require('./race/r45-palco-engine.cjs'),{createService}=require('./race/server.js'),Wire=require('./race/snapshot-wire'),Binary=require('./race/snapshot-binary');
function peer(url){
 const ws=new WebSocket(url);ws.binaryType='arraybuffer';const dec=Wire.decoder(),messages=[],waiters=[];
 ws.onmessage=e=>{let m=typeof e.data==='string'?JSON.parse(e.data):Binary.decode(e.data);
  if(m?.type==='snapshot'||m?.type==='snapshot_delta'){m=dec.decode(m);if(!m)return;}
  const i=waiters.findIndex(x=>m.type===x.type&&x.fn(m));if(i>=0){const w=waiters.splice(i,1)[0];clearTimeout(w.timer);w.resolve(m);}else messages.push(m);
 };
 ws.onclose=()=>{for(const w of waiters.splice(0)){clearTimeout(w.timer);w.reject(Error('socket closed'));}};
 return {ws,send:d=>ws.send(JSON.stringify({...d,ruleset:'R45-DRIVING-C6'})),wait(type,fn=()=>true,timeout=20000){const i=messages.findIndex(x=>x.type===type&&fn(x));if(i>=0)return Promise.resolve(messages.splice(i,1)[0]);return new Promise((resolve,reject)=>{const w={type,fn,resolve,reject,timer:setTimeout(()=>{const i=waiters.indexOf(w);if(i>=0)waiters.splice(i,1);reject(Error('timeout '+type));},timeout)};waiters.push(w);});}};
}

async function room(track,mixed,elim){
 const svc=createService({allowNoOrigin:true,eliminationEnabled:true,maxActive:1,resumeMs:45000}),peers=[];
 try{
  await new Promise(r=>svc.server.listen(0,'127.0.0.1',r));const url='ws://127.0.0.1:'+svc.server.address().port+'/ws-r16';
  async function connect(capable){const p=peer(url);peers.push(p);const h=await p.wait('hello');assert(h.features.includes('palco3d_road_return_v1')&&h.features.includes('power_balance_v1'));p.send({type:'snapshot_mode',mode:'binary-v2',palco3d:1,palco3dElimination:1,...(capable?{palco3dRoadReturn:1,powerBalance:1,palco3dOverdrive:1,palco3dFixedCurbs:1,palco3dDeskPower:1,palco3dClawSurface:1}:{})});return p}
  const a=await connect(true),b=await connect(!mixed);
  a.send({type:'create',name:'QAAlpha',car:0,capacity:4,track,...(elim?{mode:'elimination'}:{})});const j=await a.wait('joined');
  b.send({type:'join',name:'QABeta',car:1,code:j.code});const k=await b.wait('joined');
  a.send({type:'ready',ready:true});b.send({type:'ready',ready:true});await a.wait('room_state',x=>x.members.length===2&&x.members.every(m=>m.ready));a.send({type:'start'});
  const start=await Promise.all([a.wait('start'),b.wait('start')]);assert(start.every(x=>x.track===track&&x.palco3d===1&&['roadReturnV1','powerBalanceV1','drivingV2','fixedCurbsV1','clawSurfaceV1'].every(k=>(x[k]===1)===!mixed)&&(track!=='desk-drift'||(x.deskPowerV1===1)===!mixed)));
  a.send({type:'loaded',track});b.send({type:'loaded',track});
  await Promise.all([a.wait('all_loaded'),b.wait('all_loaded')]);
  const first=(await a.wait('snapshot',d=>d.state.tick>0)).state;
  const other=(await b.wait('snapshot',d=>d.state.tick===first.tick)).state;assert.deepEqual(first,other);
  a.send({type:'input',seq:7,steer:.25,gas:true,brake:false});
  await a.wait('snapshot',d=>d.state.inputAcks[j.slot]===7);
  if(!mixed){b.ws.close();await a.wait('player_disconnected');const old=await connect(false);old.send({type:'resume',code:k.code,token:k.resumeToken});await old.wait('resume_rejected');const newp=await connect(true);newp.send({type:'resume',code:k.code,token:k.resumeToken});const resumed=await newp.wait('resumed');for(const key of ['roadReturnV1','powerBalanceV1','drivingV2','fixedCurbsV1','clawSurfaceV1'])assert.equal(resumed[key],1);await newp.wait('snapshot');}
 }finally{for(const p of peers)try{p.ws.close();}catch{}await svc.close();}
}
for(const [track,elim] of [['colazione-turbo',false],['box-di-biliardo',true],['desk-drift',false]])test(track+' combined RC25 WebSocket room'+(elim?' elimination':''),()=>room(track,false,elim));
test('RC25 mixed cached 3D clients keep all negotiated flags legacy',()=>room('desk-drift',true,false));
