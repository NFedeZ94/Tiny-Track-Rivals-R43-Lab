'use strict';
const fs=require('node:fs'),vm=require('node:vm'),test=require('node:test'),A=require('node:assert/strict');
const binary=require('./race/snapshot-binary'),fast=require('./race/snapshot-binary-fast.cjs'),wire=require('./race/snapshot-wire');
function factory(file){
 const engine=require('./race/'+file);
 // Test fixture only: capture the real closures (not exposed by the shipped server).
 const wrap=new vm.Script(`if(window.TTRRacePowerups&&!globalThis.__chargesPower){globalThis.__chargesPower=true;let m=window.TTRRacePowerups;window.TTRRacePowerups={...m,create(d){globalThis.__chargesDeps=d;return m.create(d)}}}
 if(window.TTRRacePickups&&!globalThis.__chargesPickups){globalThis.__chargesPickups=true;let m=window.TTRRacePickups;window.TTRRacePickups={...m,create(d){const a=m.create(d);globalThis.__chargesCollect=a.collect;return a}}}`);
 const scripts=engine.loadScripts().flatMap(s=>[s,wrap]);
 scripts.push(new vm.Script(`{
 const orig=window.__TTRServer;
 window.__TTRServer={...orig,start(config){const a=orig.start(config);globalThis.__chargesDeps.getRace().clawChargesV1=!!config.clawChargesV1;return a},item(slot,expected){
 const d=globalThis.__chargesDeps,r=d.getRace(),c=r.cars[slot],b=r.cars[1-slot];
 if(expected==='fixture_collect'){
  const p=r.pickups[0];p.cool=0;Object.assign(c,{x:p.x,y:p.y,a:0,speed:30,jump:0,respawnGrace:0});
  let rand=Math.random;Math.random=()=>.9;try{globalThis.__chargesCollect(c);}finally{Math.random=rand;}
  return {item:c.item,charges:c.clawCharges??null,cool:p.cool,pickups:c.pickupsCollected||0};
 }
 if(expected==='fixture_target'||expected==='fixture_miss'){
  d.props.length=0;const points=[.035,expected==='fixture_target'?.062:.45];
  for(const [car,phase] of [[c,points[0]],[b,points[1]]]){
   const q=window.TTRCore.trackPoint(phase),a=window.TTRCore.tangent(phase);
   Object.assign(car,{...q,a,p:phase,lastP:phase,routeStableP:phase,auditP:phase,lastCheckpoint:phase,done:false,onBridge:false,jump:0,tableFalling:0,boxTransit:0,bridgeFalling:0,bridgeTakeoff:false,respawnGrace:0,speed:160,steer:0,hitVX:0,hitVY:0,hitYaw:0,skidVX:0,skidVY:0,oilSpin:0,offtrack:false,offtrackEntry:null,routePinch:null,routeResolvedNear:null,routeTrace:[],auditTravel:0,slip:0});
   car.lastValidPosition={x:car.x,y:car.y,a,p:phase,laps:car.lapsCompleted,flags:car.flags.slice()};
  }return {ready:true};
 }
 return orig.item(slot,expected);
 }};
 }`));
 return engine.makeFactory(scripts);
}

const shared=()=>{const ctx={window:{},Math};vm.runInNewContext(fs.readFileSync('site/js/07b-race-powerups-logic.js','utf8'),ctx);return ctx.window.TTRRacePowerups;};
const P=shared();
const config={track:'colazione-turbo',capacity:2,members:[{slot:0,car:0},{slot:1,car:0}],gridSlots:[0,1],powerBalanceV1:true,clawRangeV2:true,clawPassV1:true,clawChargesV1:true,clawSurfaceV1:true};
for(const file of ['engine.cjs','r45-palco-engine.cjs'])test(file+' three real simultaneous empty attempts animate three distinct complete extensions; no extra charge consumed',()=>{
 const sim=factory(file)(config);sim.loaded();sim.step(410);const grant=sim.item(0,'fixture_collect');A.equal(grant.item,'claw');A.equal(grant.charges,3);
 A.ok(!sim.state().cars[0].clawShots);
 sim.item(0,'fixture_miss');
 for(let i=0;i<3;i++){const a=sim.item(0,'claw');A.equal(a.reason,'no_target');A.equal(a.clawCharges,2-i);}
 const state=sim.state(),r=state.cars[0];A.equal(r.clawCharges,0);A.equal(r.it,null);A.equal(r.uc,3);A.equal(r.cl,0);
 A.equal(r.clawShots.length,3);A.ok(r.clawShots.every(s=>s[1]===271&&s[3]===0));
 const starts=r.clawShots.map(s=>s[0]);
 A.ok(Math.abs(starts[1]-starts[0]-.52)<1e-4);A.ok(Math.abs(starts[2]-starts[1]-.52)<1e-4);
 const c={clawShots:r.clawShots,item:null,clawCharges:0,length:45};
 for(const t of starts){A.ok(P.clawVisualPose(c,t+0.07).reach>0&&P.clawVisualPose(c,t+0.07).reach<1);A.equal(P.clawVisualPose(c,t+.23).reach,1);A.ok(P.clawVisualPose(c,t+.44).reach<1);}
 A.equal(P.clawVisualPose(c,starts[2]+.53),null);
 A.equal(sim.item(0,'claw').reason,'no_item');A.deepEqual(sim.state().cars[0].clawShots,r.clawShots);
 const snap={type:'snapshot',state};for(const v of [1,2]){A.deepEqual(binary.decode(binary.encode(snap,v)).state.cars[0].clawShots,r.clawShots);A.deepEqual(binary.decode(fast.encode(snap,v)).state.cars[0].clawShots,r.clawShots);}
 const after={...state,tick:state.tick+1,cars:state.cars.map((row,i)=>i===0?Object.fromEntries(Object.entries(row).filter(([k])=>k!=='clawShots')):row)};
 A.equal(wire.apply(state,wire.build(state,after)).cars[0].clawShots,undefined);
 sim.step(100);A.ok(!sim.state().cars[0].clawShots);
});
for(const file of ['engine.cjs','r45-palco-engine.cjs'])test(file+' successful claw animates out, continues to pull, rejects extra action without adding animation',()=>{
 const sim=factory(file)(config);sim.loaded();sim.step(410);sim.item(0,'fixture_collect');sim.item(0,'fixture_target');
 A.equal(sim.item(0,'claw').reason,'used');const r=sim.state().cars[0];A.equal(r.cl,2.4);A.equal(r.clawShots.length,1);A.equal(r.clawShots[0][3],1);
 A.equal(sim.item(0,'claw').reason,'claw_active');A.deepEqual(sim.state().cars[0].clawShots,r.clawShots);
 const c={clawShots:r.clawShots,claw:2.4,clawTarget:{}};
 A.ok(P.clawVisualPose(c,r.clawShots[0][0]+.08).reach<1);A.equal(P.clawVisualPose(c,r.clawShots[0][0]+.2).reach,1);A.equal(P.clawVisualPose(c,r.clawShots[0][0]+.49).reach,1);A.equal(P.clawVisualPose(c,r.clawShots[0][0]+.54),null);
});
test('cached RC29 count fallback is idempotent and shield/nonnegotiated frames can clear cosmetic state',()=>{
 const c={a:0,x:0,y:0,length:45},r={clawChargesV1:true,time:1,clawRangeV2:true};
 P.clawVisualRead(c,{uc:2,cl:0},r,{uc:0});A.equal(c.clawShots.length,2);
 P.clawVisualRead(c,{uc:2,cl:0},r,{uc:2});A.equal(c.clawShots.length,2);
 const row=P.clawVisualRow(r,c);A.equal(row.clawShots.length,2);
 P.clawVisualRead(c,{uc:2,cl:0},r,{uc:2,clawShots:row.clawShots});A.equal(c.clawShots.length,0);
 P.clawVisualRecord({...r,clawChargesV1:false},c,null,false);A.equal(c.clawShots.length,0);A.deepEqual(Object.keys(P.clawVisualRow({...r,clawChargesV1:false},c)),[]);
});
for(const name of ['site/js/06c-game-effects-visuals.js','site/lab-r22d/js/06c-game-effects-visuals.js'])test(name+' real canvas renderer draws the head at the forward distance and retracts',()=>{
 const ctx={window:{},Math};vm.runInNewContext(fs.readFileSync(name,'utf8'),ctx);const draw=ctx.window.TTRGameEffectsVisuals.drawClawShot;
 const calls=[];const blank=new Proxy({translate:(...a)=>calls.push(a)}, {get:(o,k)=>k in o?o[k]:(()=>{})});
 const car={x:100,y:100,a:0,length:45};
 for(const reach of [0,.5,1,.5,0])draw(blank,car,{reach,distance:271,bearing:0},0);
 A.deepEqual(calls.map(x=>Math.round(x[0])),[123,247,371,247,123]);A.ok(calls.every(x=>x[1]===100));
});
