'use strict';
// Local verification of negotiated extra Desk pickup and end-of-race telemetry.
// The fourth position already existed on the S3.1 map. No new binary field or ruleset.
const assert=require('node:assert/strict'),test=require('node:test'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const Engine=require('./race/r45-palco-engine.cjs'),{browser}=require('./race/r45-pageless.cjs'),{createService}=require('./race/server.js'),Wire=require('./race/snapshot-wire'),Binary=require('./race/snapshot-binary');
const scripts=Engine.loadScripts();
function open(enabled,elim=false){
 const page=browser({w:932,h:430});page.TTR_PAGELESS=true;page.__clock=page.__tick=0;page.performance={now:()=>page.__clock,mark(){},measure(){}};
 for(const script of scripts)script.runInContext(page);
 const orig=page.TTREnvironmentEvents;page.TTREnvironmentEvents={...orig,create(...args){page.qaRace=args[0];return orig.create(...args)}};
 page.__TTRServer.start({track:'desk-drift',capacity:8,members:[{slot:0,car:0},{slot:1,car:1}],elimination:elim,deskPowerV1:enabled});
 page.__TTRServer.loaded();page.__TTRServer.step(420);return page;
}
test('real Desk 3D server creates 3/4 spots according to negotiation; 8 drivers cannot collect simultaneously',()=>{
 for(const elim of [false,true])for(const enabled of [false,true]){
  const p=open(enabled,elim),r=p.qaRace,api=p.__TTRServer,D=p.TTRDeskS31.track;
  assert(r);assert.equal(r.deskPowerV1,enabled);assert.equal(r.pickups.length,enabled?4:3);
  assert.deepEqual(r.pickups.map(q=>q.segment),D.pickupPhases.slice(0,enabled?4:3));
  if(!enabled)continue;
  const pickup=r.pickups[3],pos=D.point(pickup.segment);assert(Math.hypot(pos.x-2780,pos.y-1950)<120);
  const K=p.TTRCore,collector=p.TTRRacePickups.create({getRace:()=>r,circleRotatedRect:K.circleRotatedRect,pickupType:()=> 'turbo',K,SND:{sfx(){}}});
  const old=r.pickupCoverage,car=r.cars[0],rival=r.cars[1];r.pickupCoverage={};
  pickup.cool=0;Object.assign(car,{x:pickup.x,y:pickup.y,item:null,jump:0,pickupTraceKey:null});
  Object.assign(rival,{x:pickup.x,y:pickup.y,item:null,jump:0,pickupTraceKey:null});
  collector.collect(car);assert.equal(car.item,'turbo');assert.equal(pickup.cool,.85);
  collector.collect(rival);assert.equal(rival.item,null);
  pickup.cool=0;collector.collect(rival);assert.equal(rival.item,'turbo');
  assert.equal(api.diagnostics().deskPickupCoverage[0].unique,2);
  assert.equal(api.diagnostics().deskPickupCoverage[0].participants,8);r.pickupCoverage=old;
 }
});
function peer(url){
 const ws=new WebSocket(url);ws.binaryType='arraybuffer';const dec=Wire.decoder(),messages=[],waiters=[];
 ws.onmessage=e=>{let m=typeof e.data==='string'?JSON.parse(e.data):Binary.decode(e.data);
  if(m?.type==='snapshot'||m?.type==='snapshot_delta'){m=dec.decode(m);if(!m)return;}
  const i=waiters.findIndex(x=>m.type===x.type&&x.fn(m));if(i>=0){const w=waiters.splice(i,1)[0];clearTimeout(w.timer);w.resolve(m);}else messages.push(m);
 };
 ws.onclose=()=>{for(const w of waiters.splice(0)){clearTimeout(w.timer);w.reject(Error('socket closed'));}};
 return {ws,send:d=>ws.send(JSON.stringify({...d,ruleset:'R45-DRIVING-C6'})),wait(type,fn=()=>true,timeout=20000){const i=messages.findIndex(x=>x.type===type&&fn(x));if(i>=0)return Promise.resolve(messages.splice(i,1)[0]);return new Promise((resolve,reject)=>{const w={type,fn,resolve,reject,timer:setTimeout(()=>{const i=waiters.indexOf(w);if(i>=0)waiters.splice(i,1);reject(Error('timeout '+type));},timeout)};waiters.push(w);});}};
}
async function room(mixed){
 const svc=createService({allowNoOrigin:true,maxActive:1,resumeMs:45000}),peers=[];
 try{
  await new Promise(r=>svc.server.listen(0,'127.0.0.1',r));const url='ws://127.0.0.1:'+svc.server.address().port+'/ws-r16';
  async function connect(capable){const p=peer(url);peers.push(p);const h=await p.wait('hello');assert(h.features.includes('palco3d_desk_powerups_v1'));p.send({type:'snapshot_mode',mode:'binary-v2',palco3d:1,...(capable?{palco3dDeskPower:1}:{})});return p}
  const a=await connect(true),b=await connect(!mixed);
  a.send({type:'create',name:'QAAlpha',car:0,capacity:4,track:'desk-drift'});const j=await a.wait('joined');
  b.send({type:'join',name:'QABeta',car:1,code:j.code});const k=await b.wait('joined');
  await a.wait('room_state',x=>x.members.length===2);
  a.send({type:'ready',ready:true});b.send({type:'ready',ready:true});await a.wait('room_state',x=>x.members.length===2&&x.members.every(m=>m.ready));a.send({type:'start'});
  const start=await Promise.all([a.wait('start'),b.wait('start')]);assert(start.every(x=>x.track==='desk-drift'&&x.palco3d===1&&(x.deskPowerV1===1)===!mixed));
  a.send({type:'loaded',track:'desk-drift'});b.send({type:'loaded',track:'desk-drift'});
  await Promise.all([a.wait('all_loaded'),b.wait('all_loaded')]);
  const ss=(await a.wait('snapshot',d=>d.state.tick>0)).state;assert.equal(ss.pickups.length,mixed?3:4);
  if(!mixed){b.ws.close();await a.wait('player_disconnected');const old=await connect(false);old.send({type:'resume',code:k.code,token:k.resumeToken});await old.wait('resume_rejected');const newp=await connect(true);newp.send({type:'resume',code:k.code,token:k.resumeToken});const resumed=await newp.wait('resumed');assert.equal(resumed.deskPowerV1,1);assert.equal((await newp.wait('snapshot')).state.pickups.length,4);}
 }finally{for(const p of peers)try{p.ws.close();}catch{}await svc.close();}
}
test('two actual binary WebSocket peers negotiate fourth pickup, cached clients may not resume',()=>room(false));
test('mixed cached 3D peers use same 3 visible pickups throughout',()=>room(true));
test('final race diagnostics carry pickup coverage and at most 180 events, without modifying binary snapshots',()=>{
 const make=require('./race/service/snapshots-and-network.cjs'),send=make({}).sendDiagnostics;
 const messages=[],events=Array.from({length:200},(_,i)=>({t:i,car:i%8,lap:1,reason:'collected'})),coverage=[{round:0,lap:1,counts:[1,1,1,1,1,1,1,0],unique:7,participants:8}];
 const sim={diagnostics:()=>({recoveries:[],bridgeEvents:[],recoveriesDropped:0,bridgeEventsDropped:0,pickupEvents:events,deskPickupCoverage:coverage,deskApproach:{0:{deck:{samples:2,sum:400,min:190,max:210,brakeSamples:0}}}})};
 send({sim},{ws:{send:x=>messages.push(x)}});
 assert.equal(messages[0].reset,true);assert.deepEqual(messages[0].deskPickupCoverage,coverage);assert.equal(messages[0].deskApproach[0].deck.samples,2);
 assert.equal(messages.slice(1).flatMap(x=>x.pickupEvents).length,180);assert(messages.slice(1).every(x=>x.pickupEvents.length<=24));
});
