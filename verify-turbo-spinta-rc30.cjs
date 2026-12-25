'use strict';
// Run separately with Node 22: no deployment, network traffic or account data.
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const K=require('./race/engine/js/01-core.js');
function driver(c){const step=Math.max(.012,Math.min(.035,(75+c.s*.25)/K.TRACK_LENGTH)),target=K.trackPoint(K.mod(c.p+step,1)),a=K.angleDiff(Math.atan2(target.y-c.y,target.x-c.x),c.a);return {steer:Math.max(-1,Math.min(1,a*3.4)),gas:true,brake:(Math.abs(a)>.50&&c.s>130)||(Math.abs(a)>.2&&c.s>200)};}
for(const root of ['site','site/lab-r22d'])test('Turbo local mode policy: '+root,()=>{
 const sandbox={window:{}};vm.runInNewContext(fs.readFileSync(path.join(__dirname,root,'js/07b-race-powerups-logic.js'),'utf8'),sandbox);
 for(const [mode,flags,session,expected] of [
  ['race',{powerBalanceV1:true,turboSpintaV1:true},null,1.50],['race',{powerBalanceV1:true},null,1.35],['race',{},null,1.20],['elimination',{},null,1.20],['online',{}, {host:true},1.20],
  ['career',{turboSpintaV1:true},null,1.05],['elimination',{careerV2:{}},null,1.05],['trial',{},null,1.05],
  ['trial',{proof:{}},null,1.05],['race',{tutorial:{}},null,1.05],['race',{r28:{cup:{}}},null,1.05],
  ['online',{certifiedCareer:true},{host:true},1.05],['online',{}, {host:true,career:{}},1.05],['online',{}, {host:true,r35Event:{}},1.05],
 ]){
  const c={item:'turbo',boost:0},race={mode,player:c,...flags};let calls=0;
  const power=sandbox.window.TTRRacePowerups.create({getRace:()=>race,getOnlineSession:()=>session,SND:{sfx(){calls++;}}});
  power.useItem(c);assert.equal(c.boost,expected,JSON.stringify({mode,flags,session}));assert.equal(c.item,null);assert.equal(calls,1);
 }
 const c={item:'turbo',boost:0},race={mode:'online',player:c};let sent=0;
 sandbox.window.TTRRacePowerups.create({getRace:()=>race,getOnlineSession:()=>({host:false}),onlineSend:m=>{assert.equal(m.action,'item');sent++;}}).useItem(c);
 assert.equal(sent,1);assert.equal(c.boost,0);assert.equal(c.item,'turbo'); // authoritative, no local client double activation
});
for(const file of ['engine.cjs','r45-palco-engine.cjs'])test('Authoritative turbo, legal pickup: '+file,()=>{
 const E=require('./race/'+file),factory=E.makeFactory([new vm.Script('Math.random=()=>.10'),...E.loadScripts()]);
 const config={track:'colazione-turbo',capacity:2,members:[{slot:0,car:0},{slot:1,car:0}],gridSlots:[0,1]};
 for(const [event,powerBalanceV1,turboSpintaV1,expected] of [[false,false,false,1.20],[false,true,false,1.35],[false,true,true,1.50],[true,true,true,1.05]]){
  const sim=factory({...config,powerBalanceV1,turboSpintaV1,...(event?{event:{forcedCar:0,pure:false}}:{})});sim.loaded();
  let obtained=false;
  for(let i=0;i<14400;i+=3){const s=sim.state(),c=s.cars[0];if(s.finished)break;
   if(c.it==='turbo'&&s.countdown<=0){
    assert.equal(sim.item(0,'turbo').ok,true);assert.equal(sim.state().cars[0].bo,expected);
    console.log(JSON.stringify({file,event,powerBalanceV1,turboSpintaV1,tick:s.tick,boost:sim.state().cars[0].bo}));
    obtained=true;break;
   }
   if(c.it&&s.countdown<=0)sim.item(0,c.it);
   sim.input(0,driver(c));sim.input(1,{steer:0,gas:false,brake:true});sim.step(3);
  }
  assert.ok(obtained,'turbo not obtained');
 }
});

for(const root of ['site','site/lab-r22d'])test('Turbo actual speed integration: '+root,()=>{
 const K=require('./'+root+'/js/01-core.js'), profile=K.profiles[0], dt=1/60;
 const assertEq=(a,b)=>assert.ok(Math.abs(a-b)<1e-8,JSON.stringify({a,b}));
 const gas={gas:true,brake:false}, pedal={pedal:true}, old=profile.max;
 const base=K.stepDriveSpeed(100,gas,dt,profile,true), modern=K.stepDriveSpeed(100,gas,dt,profile,true,true);
 assertEq((modern-100)/(base-100),1.36);
 assertEq(K.stepDriveSpeed(old*2,gas,dt,profile,true),old*1.42);
 assertEq(K.stepDriveSpeed(old*2,gas,dt,profile,true,true),old*1.60);
 assertEq(K.stepDriveSpeed(100,pedal,dt,profile,true,true),K.stepDriveSpeed(100,pedal,dt,profile,true));
 assertEq(K.stepDriveSpeed(-100,gas,dt,profile,true,true),K.stepDriveSpeed(-100,gas,dt,profile,true));
 assertEq(K.stepDriveSpeed(100,gas,dt,profile,false,true),K.stepDriveSpeed(100,gas,dt,profile,false));
 console.log(JSON.stringify({root,profile:profile.id,max:old,legacyCap:old*1.42,modernCap:old*1.60,legacyAcc:(base-100)/dt,modernAcc:(modern-100)/dt}));
});
for(const file of ['engine.cjs','r45-palco-engine.cjs'])test('Actual loop acceleration and brake/drift: '+file,()=>{
 const E=require('./race/'+file);
 const wrap=new vm.Script(`if(window.TTRRacePowerups&&!globalThis.__boostDeps){const mod=window.TTRRacePowerups;window.TTRRacePowerups={...mod,create(d){globalThis.__boostDeps=d;return mod.create(d)}}}`);
 const scripts=E.loadScripts().flatMap(s=>[s,wrap]);scripts.push(new vm.Script(`{
 const orig=window.__TTRServer;
 window.__TTRServer={...orig,item(slot,expected){
 if(expected!=='boost_fixture')return orig.item(slot,expected);
 const d=globalThis.__boostDeps,r=d.getRace(),c=r.cars[slot],K=window.TTRCore,p=.035,q=K.trackPoint(p),a=K.tangent(p);
 d.props.length=0;
 Object.assign(c,{...q,a,p,lastP:p,routeStableP:p,auditP:p,lastCheckpoint:p,done:false,onBridge:false,jump:0,tableFalling:0,boxTransit:0,bridgeFalling:0,bridgeTakeoff:false,respawnGrace:0,speed:160,steer:0,hitVX:0,hitVY:0,hitYaw:0,skidVX:0,skidVY:0,oilSpin:0,offtrack:false,offtrackEntry:null,routePinch:null,routeResolvedNear:null,routeTrace:[],auditTravel:0,slip:0,item:'turbo',boost:0,jamTimer:0});
 c.lastValidPosition={x:c.x,y:c.y,a,p,laps:c.lapsCompleted,flags:c.flags.slice()};return {ready:true};
 }};
 }`));
 const fac=E.makeFactory(scripts), common={track:'colazione-turbo',capacity:2,members:[{slot:0,car:0},{slot:1,car:0}],gridSlots:[0,1],powerBalanceV1:true,drivingV2:true,fixedCurbsV1:true};
 for(const control of [{steer:0,gas:true,brake:false},{steer:0,gas:true,brake:true},{steer:.6,gas:true,brake:false}]){
  const res=[];
  for(const turboSpintaV1 of [false,true]){
   const sim=fac({...common,turboSpintaV1});sim.loaded();sim.step(410);sim.item(0,'boost_fixture');sim.item(0,'turbo');sim.input(0,control);sim.step(1);
   res.push(sim.state().cars[0]);
  }
  assert.ok(res.every(x=>Number.isFinite(x.s)&&Number.isFinite(x.a)));
  if(control.brake){assert.equal(res[0].s,res[1].s);assert.ok(res[1].s<160);}
  else assert.ok(res[1].s>res[0].s);
  console.log(JSON.stringify({file,control,legacySpeed:res[0].s,newSpeed:res[1].s,legacySkid:[res[0].svx,res[0].svy],newSkid:[res[1].svx,res[1].svy]}));
 }
});
