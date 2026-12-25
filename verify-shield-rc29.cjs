'use strict';
const fs=require('node:fs'),vm=require('node:vm'),test=require('node:test'),A=require('node:assert/strict');
const files=['engine.cjs','r45-palco-engine.cjs'];
function factory(file){
 const E=require('./race/'+file);
 const wrap=new vm.Script(`{
 for(const [name,key] of [['TTRRacePowerups','power'],['TTRRaceOil','oil'],['TTRRacePickups','pickups'],['TTRRaceCollisions','collisions'],['TTRRaceCPU','cpu']]){
   const orig=window[name],fixture=globalThis.__shieldFixtures??={};
   if(orig&&!fixture[name]){fixture[name]=true;window[name]={...orig,create(d){fixture[key]={d,api:orig.create(d)};return fixture[key].api}}}
 }
 }`);
 const scripts=E.loadScripts().flatMap(s=>[s,wrap]);scripts.push(new vm.Script(`{
 const orig=window.__TTRServer,F=globalThis.__shieldFixtures;let scenario;
 const race=()=>F.power.d.getRace(),props=()=>F.power.d.props,car=i=>race().cars[i];
 const place=(c,p)=>{const K=window.TTRCore,q=K.trackPoint(p),a=K.tangent(p);Object.assign(c,{...q,a,p,lastP:p,routeStableP:p,auditP:p,lastCheckpoint:p,done:false,onBridge:false,jump:0,tableFalling:0,boxTransit:0,bridgeFalling:0,bridgeTakeoff:false,respawnGrace:0,speed:160,steer:0,hitVX:0,hitVY:0,hitYaw:0,skidVX:0,skidVY:0,oilSpin:0,oilCooldown:0,offtrack:false,offtrackEntry:null,routePinch:null,routeResolvedNear:null,routeTrace:[],auditTravel:0,slip:0});c.lastValidPosition={x:c.x,y:c.y,a:c.a,p,laps:c.lapsCompleted,flags:c.flags.slice()};};
 window.__TTRServer={...orig,start(config){scenario=config.scenario;const v=orig.start(config);race().shieldV1=config.shieldV1===true;return v},
 item(slot,kind){
  const r=race(),c=car(slot),enemy=car(1-slot);
  if(kind==='fixture_pickup'){
   c.item=null;const p=r.pickups[0];p.cool=0;p.x=c.x;p.y=c.y;c.jump=0;c.respawnGrace=0;const old=Math.random;Math.random=()=>.99;try{F.pickups.api.collect(c);}finally{Math.random=old;}return {item:c.item,cool:p.cool};
  }
  if(kind==='fixture_oil'){
   const spot={x:c.x,y:c.y,r:34,owner:enemy.id,t:9};r.oils=[spot];c.oilCooldown=0;c.oilSpin=0;c.jump=0;F.oil.api.handleOilContact(c,c.x,c.y);let first={shield:c.shield,spin:c.oilSpin,breaks:c.shieldBreak||0,hits:c.oilHits||0};F.oil.api.handleOilContact(c,c.x,c.y);let repeat={spin:c.oilSpin,hits:c.oilHits||0};
   c.x+=150;F.oil.api.handleOilContact(c,c.x,c.y);c.x-=150;F.oil.api.handleOilContact(c,c.x,c.y);return {first,repeat,reentry:{spin:c.oilSpin,hits:c.oilHits||0},cool:c.oilCooldown};
  }
  if(kind==='fixture_second_oil'){const spot={x:c.x,y:c.y,r:34,owner:enemy.id,t:9};r.oils.push(spot);F.oil.api.handleOilContact(c,c.x,c.y);return {spin:c.oilSpin,hits:c.oilHits||0};}
  if(kind==='fixture_milk'){const a=F.oil.d.milkCerealSpills;const p=a[0]||{x:c.x,y:c.y,r:34,rx:34,ry:30,owner:-1,type:'milk_cereal_spill'};if(!a.length)a.push(p);c.x=p.x;c.y=p.y;c.jump=0;c.oilCooldown=0;c.oilSpin=0;F.oil.api.handleOilContact(c,c.x,c.y);return {shield:c.shield,spin:c.oilSpin};}
  if(kind==='fixture_collision'){const a=car(0),b=car(1);props().length=0;place(a,.035);place(b,.035);b.x+=2;b.speed=-100;const before=orig.state().collisionCount;F.collisions.api.handleCars();return {before,after:orig.state().collisionCount,shield:a.shield};}
  if(kind==='fixture_stop'){props().length=0;r.oils=[];place(c,.035);place(enemy,.062);c.speed=enemy.speed=0;return true;}
  if(kind==='fixture_fall'){c.tableFalling=.015;c.tableFallImpact=true;c.speed=0;return {before:orig.state().cars[slot].sr,shield:c.shield};}
  if(kind==='fixture_cpu'){
   const bot=car(2);place(car(0),.035);place(bot,.062);bot.item='shield';bot.aiItemCheckAt=-1;car(0).item='claw';const old=Math.random;Math.random=()=>0;
   try{F.cpu.api.useTacticalPowerup(bot);const adopted={item:bot.item,shield:bot.shield};car(0).item='shield';car(0).aiItemCheckAt=-1;F.cpu.api.useTacticalPowerup(car(0));return {adopted,human:car(0).item};}finally{Math.random=old;}
  }
  if(kind==='fixture_status')return {shield:c.shield||0,broken:c.shieldBreak||0,item:c.item,cl:c.claw||0};
  if(kind==='shield'){c.item='shield';return orig.item(slot,kind);}
  if(kind==='claw'){props().length=0;place(c,.035);place(enemy,.062);c.item='claw';return orig.item(slot,kind);}
  return orig.item(slot,kind);
 }};
 }`));
 return E.makeFactory(scripts);
}
function start(file,shieldV1=true){const make=factory(file),sim=make({track:'colazione-turbo',capacity:2,members:[{slot:0,car:0},{slot:1,car:0}],gridSlots:[0,1],powerBalanceV1:true,clawRangeV2:true,clawPassV1:true,clawSurfaceV1:true,shieldV1});sim.loaded();sim.step(410);return sim;}
for(const file of files){
 test(file+' actual pickup grants shield only when negotiated, positive recharge and no old-wire field',()=>{
  let sim=start(file);let pick=sim.item(0,'fixture_pickup');A.equal(pick.item,'shield');A.ok(pick.cool>0);
  let legacy=start(file,false);let old=legacy.item(0,'fixture_pickup');A.equal(old.item,'claw');A.ok(old.cool>0);A.equal(legacy.state().cars[0].shield,undefined);A.equal(legacy.state().cars[0].shieldBreak,undefined);
 });
 test(file+' real authoritative claw consumed, shield blocks once then a second claw engages',()=>{
  const sim=start(file);A.equal(sim.item(1,'shield').ok,true);A.equal(sim.state().cars[1].shield,4);
  const a=sim.item(0,'claw');A.equal(a.reason,'no_target');A.equal(sim.state().cars[0].cl,0);A.equal(sim.state().cars[1].shield,undefined);A.equal(sim.state().cars[1].shieldBreak,1);
  A.equal(sim.item(0,'claw').reason,'used');A.ok(sim.state().cars[0].cl>0);
 });
 test(file+' real oil contact blocks one puddle, reentry is hazardous and milk does not consume',()=>{
  let sim=start(file);sim.item(1,'shield');const q=sim.item(1,'fixture_oil');A.equal(q.first.shield,0);A.equal(q.first.spin,0);A.equal(q.first.breaks,1);A.equal(q.first.hits,0);A.equal(q.repeat.spin,0);A.equal(q.repeat.hits,0);A.ok(q.reentry.spin>0);A.equal(q.reentry.hits,1);
  sim=start(file);sim.item(1,'shield');let milk=sim.item(1,'fixture_milk');A.equal(milk.shield,4);A.ok(milk.spin>0);
 });
 test(file+' shield expires after 240 live ticks; active shield does not stack',()=>{
  const sim=start(file); // fixture car may move while timing; no CPU/host chooses attacks.
  sim.item(0,'fixture_stop');sim.input(0,{steer:0,gas:false,brake:true});sim.input(1,{steer:0,gas:false,brake:true});sim.item(0,'shield');A.equal(sim.item(0,'shield').ok,false);
  // Start shield afresh at a safe separated fixture after removing existing one by expiry.
  sim.step(239);A.ok(sim.item(0,'fixture_status').shield>0);
  sim.step(1);A.equal(sim.item(0,'fixture_status').shield,0);
 });
 test(file+' a shield never blocks physical car collisions',()=>{const sim=start(file);sim.item(0,'shield');const c=sim.item(0,'fixture_collision');A.ok(c.after>c.before);A.equal(c.shield,4);});
 test(file+' shield activation breaks a genuine previously attached claw before pulling',()=>{const sim=start(file);A.equal(sim.item(0,'claw').reason,'used');A.equal(sim.item(1,'shield').ok,true);sim.input(0,{steer:0,gas:true,brake:false});sim.input(1,{steer:0,gas:true,brake:false});sim.step(1);let s=sim.state();A.equal(s.cars[0].cl,0);A.equal(s.cars[1].shieldBreak,1);A.equal(s.cars[1].shield,undefined);});
 test(file+' CPU uses held shield against an approaching visible claw; human remains in control',()=>{const make=factory(file),sim=make({track:'colazione-turbo',capacity:4,members:[{slot:0,car:0},{slot:1,car:0}],gridSlots:[0,1,2,3],powerBalanceV1:true,clawRangeV2:true,clawPassV1:true,shieldV1:true,cpuDifficulty:'hard'});sim.loaded();sim.step(410);const v=sim.item(0,'fixture_cpu');A.equal(v.adopted.item,null);A.equal(v.adopted.shield,4);A.equal(v.human,'shield');});
 test(file+' table fall still respawns a shielded car',()=>{const sim=start(file);sim.item(0,'shield');const before=sim.item(0,'fixture_fall');sim.step(1);A.ok(sim.state().cars[0].sr>before.before);A.equal(sim.state().cars[0].shield,undefined);});
}
test('binary v1+v2 (reference and optimized) and delta preserve new optional fields without dictionary changes',()=>{
 const W=require('./race/snapshot-wire'),s0={trackId:'colazione-turbo',tick:1,cars:[{i:0,it:'shield'}]},s1={trackId:'colazione-turbo',tick:2,cars:[{i:0,it:null,shield:4}]},s2={trackId:'colazione-turbo',tick:3,cars:[{i:0,it:null,shieldBreak:1}]};
 for(const f of ['snapshot-binary.js','snapshot-binary-fast.cjs'])for(const version of [1,2]){const B=require('./race/'+f);const raw={type:'snapshot',state:s1};A.deepEqual(B.decode(B.encode(raw,version)),raw);for(const [a,b] of [[s0,s1],[s1,s2]])A.deepEqual(W.apply(a,B.decode(B.encode(W.build(a,b),version))),b);}
});
