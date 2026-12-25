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
for(const file of ['engine.cjs','r45-palco-engine.cjs']){
 test(file+' real pickup, engagement, action block and three consumed attempts',()=>{
  const sim=factory(file)({track:'colazione-turbo',capacity:2,members:[{slot:0,car:0},{slot:1,car:0}],gridSlots:[0,1],powerBalanceV1:true,clawRangeV2:true,clawPassV1:true,clawChargesV1:true,clawSurfaceV1:true,shieldV1:false});
  sim.loaded();sim.step(410);
  const grant=sim.item(0,'fixture_collect');A.equal(grant.item,'claw');A.equal(grant.charges,3);A.ok(grant.cool>0);A.equal(sim.state().cars[0].clawCharges,3);
  const again=sim.item(0,'fixture_collect');A.equal(again.charges,3);A.equal(again.cool,0);A.equal(again.pickups,grant.pickups);
  sim.item(0,'fixture_target');const first=sim.item(0,'claw');A.equal(first.ok,true);A.equal(first.reason,'used');A.equal(first.clawCharges,2);A.equal(sim.state().cars[0].it,'claw');A.equal(sim.state().cars[0].cl,2.4);
  const rejected=sim.item(0,'claw');A.equal(rejected.ok,false);A.equal(rejected.reason,'claw_active');A.equal(rejected.clawCharges,2);A.equal(sim.state().cars[0].uc,1);
  // Let the real attack release/expire via ordinary simulation, not by altering its timer.
  let s=sim.state();for(let i=0;i<180&&s.cars[0].cl>0;i++){for(let j=0;j<2;j++)sim.input(j,{steer:0,gas:true,brake:false});sim.step(1);s=sim.state();}
  A.ok(s.cars[0].cl<=0,'claw must release before another attack');
  sim.item(0,'fixture_miss');const second=sim.item(0,'claw');A.equal(second.ok,true);A.equal(second.reason,'no_target');A.equal(second.clawCharges,1);A.equal(sim.state().cars[0].it,'claw');
  const third=sim.item(0,'claw');A.equal(third.ok,true);A.equal(third.reason,'no_target');A.equal(third.clawCharges,0);A.equal(sim.state().cars[0].it,null);A.equal(sim.state().cars[0].uc,3);
  A.equal(sim.item(0,'claw').reason,'no_item');const refill=sim.item(0,'fixture_collect');A.equal(refill.charges,3);A.ok(refill.cool>0);
  // The actual new authoritative row round-trips both binary variants and delta messages.
  const snapshot={type:'snapshot',state:sim.state()};
  for(const v of [1,2]){A.equal(binary.decode(binary.encode(snapshot,v)).state.cars[0].clawCharges,3);A.equal(binary.decode(fast.encode(snapshot,v)).state.cars[0].clawCharges,3);}
  const after={...snapshot.state,tick:snapshot.state.tick+1,cars:snapshot.state.cars.map((row,i)=>i===0?{...row,clawCharges:2}:row)};
  A.equal(wire.apply(snapshot.state,wire.build(snapshot.state,after)).cars[0].clawCharges,2);
 });
 test(file+' non-negotiated race retains legacy single-use semantics and packet fields',()=>{
  const sim=factory(file)({track:'colazione-turbo',capacity:2,members:[{slot:0,car:0},{slot:1,car:0}],gridSlots:[0,1],powerBalanceV1:true,clawRangeV2:true,clawPassV1:true,clawChargesV1:false,clawSurfaceV1:true});
  sim.loaded();sim.step(410);const grant=sim.item(0,'fixture_collect');A.equal(grant.item,'claw');A.equal(grant.charges,null);
  sim.item(0,'fixture_target');A.equal(sim.item(0,'claw').ok,true);A.equal(sim.state().cars[0].it,null);A.ok(!Object.hasOwn(sim.state().cars[0],'clawCharges'));A.equal(sim.item(0,'claw').reason,'no_item');
 });
}
for(const path of ['site/js/06i-game-hud-visuals.js','site/lab-r22d/js/06i-game-hud-visuals.js'])test(path+' shows remaining 3/2/1 and removes badge on empty',()=>{
 const nodes=new Map(),node=()=>({textContent:'',innerHTML:'',dataset:{},attrs:{},classList:{toggle(){}},querySelector(){return this},setAttribute(k,v){this.attrs[k]=v}});const document={getElementById(id){if(!nodes.has(id)){const e=node();e.parentElement=e;nodes.set(id,e);}return nodes.get(id);}};
 const ctx={document,window:{}};vm.runInNewContext(fs.readFileSync(path,'utf8'),ctx);const render=ctx.window.TTRHudVisuals.render,use=document.getElementById('use'),item=document.getElementById('item');
 for(const n of [3,2,1]){render({position:1,lap:1,time:'0:00',item:'claw',typeNames:{claw:'PINZA'},clawCharges:n});A.ok(item.textContent.endsWith('×'+n));A.ok(use.innerHTML.includes('>'+n+'</b>'));A.ok(use.attrs['aria-label'].endsWith('('+n+')'));}
 render({position:1,lap:1,time:'0:00',item:null,typeNames:{claw:'PINZA'}});A.ok(!use.innerHTML.includes('claw-charges'));
 render({position:1,lap:1,time:'0:00',item:'claw',typeNames:{claw:'PINZA'}});A.ok(!use.innerHTML.includes('claw-charges'));A.equal(item.textContent,'PINZA');
});
