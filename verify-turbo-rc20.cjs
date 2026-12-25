'use strict';
// Run separately with Node 22: no deployment, network traffic or account data.
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const K=require('./race/engine/js/01-core.js');
function driver(c){const step=Math.max(.012,Math.min(.035,(75+c.s*.25)/K.TRACK_LENGTH)),target=K.trackPoint(K.mod(c.p+step,1)),a=K.angleDiff(Math.atan2(target.y-c.y,target.x-c.x),c.a);return {steer:Math.max(-1,Math.min(1,a*3.4)),gas:true,brake:(Math.abs(a)>.50&&c.s>130)||(Math.abs(a)>.2&&c.s>200)};}
for(const root of ['site','site/lab-r22d'])test('Turbo local mode policy: '+root,()=>{
 const sandbox={window:{}};vm.runInNewContext(fs.readFileSync(path.join(__dirname,root,'js/07b-race-powerups-logic.js'),'utf8'),sandbox);
 for(const [mode,flags,session,expected] of [
  ['race',{},null,1.20],['elimination',{},null,1.20],['online',{}, {host:true},1.20],
  ['career',{},null,1.05],['elimination',{careerV2:{}},null,1.05],['trial',{},null,1.05],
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
 for(const event of [false,true]){
  const sim=factory({...config,...(event?{event:{forcedCar:0,pure:false}}:{})});sim.loaded();
  let obtained=false;
  for(let i=0;i<14400;i+=3){const s=sim.state(),c=s.cars[0];if(s.finished)break;
   if(c.it==='turbo'&&s.countdown<=0){
    assert.equal(sim.item(0,'turbo').ok,true);assert.equal(sim.state().cars[0].bo,event?1.05:1.2);
    console.log(file,event?'event':'ordinary','tick',s.tick,'boost',sim.state().cars[0].bo);
    obtained=true;break;
   }
   if(c.it&&s.countdown<=0)sim.item(0,c.it);
   sim.input(0,driver(c));sim.input(1,{steer:0,gas:false,brake:true});sim.step(3);
  }
  assert.ok(obtained,'turbo not obtained');
 }
});
