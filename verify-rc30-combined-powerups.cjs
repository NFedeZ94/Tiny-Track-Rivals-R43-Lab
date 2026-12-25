'use strict';
const test=require('node:test'),A=require('node:assert/strict'),vm=require('node:vm');
const Wire=require('./race/snapshot-wire'),Binary=require('./race/snapshot-binary');
const {createService}=require('./race/server.js');
// Test-only instrumentation captures actual item and collection closures;
// the normal public engine and WebSocket functions still do all work.
function fixtureFactory(file){
 const engine=require('./race/'+file);
 const wrap=new vm.Script(`if(window.TTRRacePowerups&&!globalThis.__shieldChargeDeps){let mod=window.TTRRacePowerups;window.TTRRacePowerups={...mod,create(d){globalThis.__shieldChargeDeps=d;return mod.create(d)}}}
 if(window.TTRRacePickups&&!globalThis.__shieldChargePickups){globalThis.__shieldChargePickups=true;let mod=window.TTRRacePickups;window.TTRRacePickups={...mod,create(d){const a=mod.create(d);globalThis.__shieldChargeCollect=a.collect;return a}}}`);
 const scripts=engine.loadScripts().flatMap(s=>[s,wrap]);scripts.push(new vm.Script(`{
 const orig=window.__TTRServer;
 window.__TTRServer={...orig,item(slot,expected){
 const d=globalThis.__shieldChargeDeps,r=d.getRace(),c=r.cars[slot];
 if(expected==='fixture_grant'){
  const p=r.pickups[0];p.cool=0;Object.assign(c,{x:p.x,y:p.y,a:0,speed:30,item:null,jump:0,respawnGrace:0});
  let rand=Math.random;Math.random=()=>slot===0?.65:.90;try{globalThis.__shieldChargeCollect(c);}finally{Math.random=rand;}
  return {item:c.item,charges:c.clawCharges??null,cool:p.cool};
 }
 if(expected==='fixture_target'){
  d.props.length=0;for(const [i,p] of [[0,.035],[1,.062]]){
  const c=r.cars[i],q=window.TTRCore.trackPoint(p),a=window.TTRCore.tangent(p);
  Object.assign(c,{...q,a,p,lastP:p,routeStableP:p,auditP:p,lastCheckpoint:p,done:false,onBridge:false,jump:0,tableFalling:0,boxTransit:0,bridgeFalling:0,bridgeTakeoff:false,respawnGrace:0,speed:160,steer:0,hitVX:0,hitVY:0,hitYaw:0,skidVX:0,skidVY:0,oilSpin:0,offtrack:false,offtrackEntry:null,routePinch:null,routeResolvedNear:null,routeTrace:[],auditTravel:0,slip:0});
  c.lastValidPosition={x:c.x,y:c.y,a,p,laps:c.lapsCompleted,flags:c.flags.slice()};
  }return {ready:true};
 }
 return orig.item(slot,expected);
 }};
 }`));
 return engine.makeFactory(scripts);
}
const config={turboSpintaV1:true,clawPassV2:true,track:'colazione-turbo',capacity:2,members:[{slot:0,car:0},{slot:1,car:0}],gridSlots:[0,1],powerBalanceV1:true,clawRangeV2:true,clawPassV1:true,clawChargesV1:true,clawSurfaceV1:true,shieldV1:true};
function prepare(sim){
 A.deepEqual(sim.item(0,'fixture_grant').item,'claw');A.deepEqual(sim.item(1,'fixture_grant').item,'shield');
 const shield=sim.item(1,'shield');A.equal(shield.ok,true,JSON.stringify(shield));sim.item(0,'fixture_target');
}
for(const file of ['engine.cjs','r45-palco-engine.cjs'])test(file+' blocked charged claw consumes ONE charge and exactly one shield, second attempt engages',()=>{
 const sim=fixtureFactory(file)(config);sim.loaded();sim.step(410);prepare(sim);
 const first=sim.item(0,'claw');A.equal(first.ok,true);A.equal(first.clawUsed,true);A.equal(first.shieldBlocked,true);A.equal(first.clawCharges,2);
 const s=sim.state();A.equal(s.cars[0].clawCharges,2);A.equal(s.cars[0].cl,0);A.equal(s.cars[1].shieldBreak,1);A.ok(!(s.cars[1].shield>0));A.equal(s.cars[0].clawShots.length,1);A.equal(s.cars[0].clawShots[0][3],0);A.ok(s.cars[0].clawShots[0][1]>0);
 sim.item(0,'fixture_target');const second=sim.item(0,'claw');A.equal(second.ok,true);A.equal(second.reason,'used');A.equal(second.clawCharges,1);A.ok(sim.state().cars[0].cl>0);A.equal(sim.state().cars[1].shieldBreak,1);
 const repeat=sim.item(0,'claw');A.equal(repeat.ok,false);A.equal(repeat.reason,'claw_active');A.equal(repeat.clawCharges,1);
});
function peer(url){
 const ws=new WebSocket(url);ws.binaryType='arraybuffer';const dec=Wire.decoder(),messages=[],waiters=[];
 ws.onmessage=e=>{let m=typeof e.data==='string'?JSON.parse(e.data):Binary.decode(e.data);if(m?.type==='snapshot'||m?.type==='snapshot_delta'){m=dec.decode(m);if(!m)return;}
 const i=waiters.findIndex(x=>m.type===x.type&&x.fn(m));if(i>=0){const w=waiters.splice(i,1)[0];clearTimeout(w.timer);w.resolve(m);}else{messages.push(m);if(messages.length>500)messages.shift();}};
 ws.onclose=()=>{for(const w of waiters.splice(0)){clearTimeout(w.timer);w.reject(Error('socket closed'));}};
 return {ws,send:d=>ws.send(JSON.stringify({...d,ruleset:'R45-DRIVING-C6'})),wait(type,fn=()=>true,timeout=20000){const i=messages.findIndex(x=>x.type===type&&fn(x));if(i>=0)return Promise.resolve(messages.splice(i,1)[0]);return new Promise((resolve,reject)=>{const w={type,fn,resolve,reject,timer:setTimeout(()=>{const i=waiters.indexOf(w);if(i>=0)waiters.splice(i,1);reject(Error('timeout '+type));},timeout)};waiters.push(w);});}};
}
test('RC30 concurrent negotiated features: real binary WebSocket action IDs: duplicate claw blocked ACK is cached and does not spend a second charge',async()=>{
 const real=fixtureFactory('engine.cjs');let actual=null;
 const injected=cfg=>{const sim=real(cfg);actual=sim;return sim};
 const svc=createService({factory:injected,allowNoOrigin:true,maxActive:1,resumeMs:45000}),peers=[];
 try{
 await new Promise(r=>svc.server.listen(0,'127.0.0.1',r));const url='ws://127.0.0.1:'+svc.server.address().port+'/ws-r16';
 async function connect(){const p=peer(url);peers.push(p);const h=await p.wait('hello');A.ok(h.features.includes('claw_charges_v1')&&h.features.includes('shield_v1')&&h.features.includes('turbo_spinta_v1')&&h.features.includes('claw_pass_v2'));p.send({type:'snapshot_mode',mode:'binary-v2',powerBalance:1,clawRange:2,clawPass:2,clawCharges:1,shield:1,turboSpinta:1,multiPickup:1});return p}
 const a=await connect(),b=await connect();a.send({type:'create',name:'QA-Charge',car:0,capacity:2,track:'colazione-turbo'});const j=await a.wait('joined');
 b.send({type:'join',name:'QA-Shield',car:0,code:j.code});await b.wait('joined');
 await a.wait('room_state',x=>x.members.length===2);a.send({type:'ready',ready:true});b.send({type:'ready',ready:true});await a.wait('room_state',x=>x.members.length===2&&x.members.every(m=>m.ready));a.send({type:'start'});
 const starts=await Promise.all([a.wait('start'),b.wait('start')]);A.ok(starts.every(x=>x.clawChargesV1===1&&x.shieldV1===1&&x.clawPassV2===1&&x.turboSpintaV1===1&&x.multiPickupV1===1));
 for(const p of peers)p.send({type:'loaded',track:'colazione-turbo'});await a.wait('all_loaded');await b.wait('all_loaded');
 await a.wait('snapshot',m=>m.state.countdown<=0&&actual?.state().countdown<=0);A.ok(actual);prepare(actual);
 const action={type:'action',action:'item',id:1,expected:'claw'};
 a.send(action);a.send(action);
 const first=await a.wait('action_ack',x=>x.id===1),duplicate=await a.wait('action_ack',x=>x.id===1);A.deepEqual(duplicate,first);A.equal(first.ok,true);A.equal(first.clawCharges,2);A.equal(first.shieldBlocked,true);
 const state=actual.state();A.equal(state.cars[0].clawCharges,2);A.equal(state.cars[1].shieldBreak,1);A.ok(!(state.cars[1].shield>0));
 // The decoded binary snapshots on both peers agree on inventory and shield consumption.
 const snap=await a.wait('snapshot',m=>m.state.cars[0].clawCharges===2&&m.state.cars[1].shieldBreak===1);
 const other=await b.wait('snapshot',m=>m.state.cars[0].clawCharges===2&&m.state.cars[1].shieldBreak===1);
 A.equal(snap.state.cars[0].it,'claw');A.equal(other.state.cars[0].it,'claw');A.deepEqual(snap.state.cars[0].clawShots,other.state.cars[0].clawShots);A.equal(snap.state.cars[0].clawShots.length,1);A.equal(snap.state.cars[0].clawShots[0][3],0);
 }finally{for(const p of peers)try{p.ws.close();}catch{}await svc.close();}
});
