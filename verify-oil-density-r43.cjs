'use strict';
// R43 local oil clusters. No asset, lifetime, radius, or wire format changes.
const assert=require('node:assert/strict'),test=require('node:test'),fs=require('node:fs'),vm=require('node:vm');
const E=require('./race/r45-bagno-r11-online-lab.cjs'),{browser}=require('./race/r45-pageless.cjs');
const Binary=require('./race/snapshot-binary'), Fast=require('./race/snapshot-binary-fast.cjs');
const Wire=require('./race/snapshot-wire');
const plain=x=>JSON.parse(JSON.stringify(x));
function moduleFor(prefix){const box=vm.createContext({});box.window=box;vm.runInContext(fs.readFileSync(prefix+'/07b-race-powerups-logic.js','utf8'),box);return box.TTRRacePowerups;}
for(const prefix of ['site/js','site/lab-r22d/js'])test(prefix+' cluster is bounded, oldest removed; retain newest, lifetime, distinct layers/areas',()=>{
 const p=moduleFor(prefix),r={trackId:'desk-drift',r43TrackFixesV1:true,oils:[]};let i=0;
 function put(x,y,deck=false,t=9){const o={x,y,deskDeck:deck,t,r:34,owner:i++};r.oils.push(o);p.limitOilCluster(r,o);return o;}
 const a=put(0,0,false,8),b=put(100,0,false,.3),c=put(200,0); // chain: old end evicted, not reduced lifetime patch
 assert(!r.oils.includes(a));assert.deepEqual(r.oils,[b,c]);assert.equal(b.t,.3);assert.equal(c.t,9);assert.equal(c.r,34);
 const d=put(100,0,true),e=put(130,0,true),f=put(120,0,true);assert(!r.oils.includes(d));assert.deepEqual(r.oils,[b,c,e,f]);
 const g=put(800,800),h=put(840,800);assert.deepEqual(r.oils,[b,c,e,f,g,h]);
 const expired=put(100,0,false,0);assert(r.oils.includes(expired));const next=put(150,0);assert.deepEqual(r.oils,[c,e,f,g,h,expired,next]);
 r.r43TrackFixesV1=false;for(let j=0;j<5;j++)put(150,0);assert.equal(r.oils.length,12);
});
test('snapshot delta replaces old patches; no disappearing patch persists on the receiving client',()=>{
 const p=moduleFor('site/js'),r={trackId:'colazione-turbo',r43TrackFixesV1:true,oils:[]};let state={trackId:r.trackId,tick:1,cars:[{i:0}],oils:[]};const dec=Wire.decoder();assert(dec.decode({type:'snapshot',state}));
 for(let i=0;i<8;i++){const o={x:100+i,y:100,r:34,t:9,owner:i,phase:0,deskDeck:false,bathBrushOil:false};r.oils.push(o);p.limitOilCluster(r,o);const next={...state,tick:state.tick+1,oils:plain(r.oils)},d=Wire.build(state,next);assert.deepEqual(dec.decode(Binary.decode(Binary.encode(d,2))).state.oils,next.oils);state=next;}
 assert.deepEqual(state.oils.map(o=>o.owner),[6,7]);
});
test('1000 deterministic random drops: every same-layer local cluster remains at most two',()=>{
 const p=moduleFor('site/js');const r={trackId:'desk-drift',r43TrackFixesV1:true,oils:[]};let seed=123;const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
 for(let i=0;i<1000;i++){
  const o={x:rand()*1000,y:rand()*1000,r:34,t:9,deskDeck:rand()<.5,owner:i};r.oils.push(o);p.limitOilCluster(r,o);assert(r.oils.includes(o));
  for(const a of r.oils)assert(r.oils.filter(b=>b!==a&&a.deskDeck===b.deskDeck&&Math.hypot(a.x-b.x,a.y-b.y)<=102).length<=1);
 }
});
// Real server entry point, not just standalone helper. Force a reproducible eight-car oil deposit scenario.
function open(track,elim,flag,humans=8){
 const page=browser({w:926,h:428});page.TTR_PAGELESS=true;page.__clock=page.__tick=0;page.performance={now:()=>page.__clock,mark(){},measure(){}};
 let cpu;Object.defineProperty(page,'TTRRaceCPU',{configurable:true,get(){return cpu},set(api){cpu={...api,create(...args){page.qaCPU=api.create(...args);return page.qaCPU;}};}});
 for(const script of E.loadScripts())script.runInContext(page);
 const orig=page.TTRRegole3D;page.TTRRegole3D={...orig,crea(...args){page.qaRace=args[0];return orig.crea(...args);}};
 const api=page.__TTRServer;
 const config={track,capacity:8,members:Array.from({length:humans},(_,slot)=>({slot,car:slot,name:'QA'+slot})),gridSlots:Array.from({length:8},(_,i)=>i),r18Private:true,r11ExtraLab:!['desk-drift','colazione-turbo','box-di-biliardo','bagno-sprint','garage-grid','market-rush','sofa-loop','playroom-panic'].includes(track),r18ElimLab:elim,elimination:elim,balanceV1:true,r23SceneV1:true,r22CurbsV1:true,rankPickupV2:true,powerBalanceV1:true,shieldV1:true,r43TrackFixesV1:flag};
 api.start(config);api.loaded();const r=page.qaRace;r.countdown=0;r.intro3d=0;
 return {api,r,page};
}
for(const [track,elim] of [['colazione-turbo',false],['desk-drift',true],['bagno-sprint',false],['giardino-mini-gp',true]])test('authoritative item action '+track+(elim?' elimination':''),()=>{
 for(const flag of [false,true]){
  const {api,r}=open(track,elim,flag);assert.equal(r.r43TrackFixesV1,flag);
  for(let i=0;i<8;i++){const c=r.cars[i];Object.assign(c,{x:900+i*2,y:900,a:0,item:'oil',onBridge:false,jump:0,done:false});const ack=api.item(i,'oil');assert.equal(ack.ok,true);assert.equal(c.items_oil,1);}
  const snapshot=plain(api.state());assert.equal(snapshot.oils.length,flag?2:8);assert.equal(snapshot.oils.at(-1).owner,7);assert.equal(snapshot.oils[0].owner,flag?6:0);assert(snapshot.oils.every(o=>o.r===34&&o.t===9));
  const payload={type:'snapshot',state:snapshot};for(const version of [1,2]){const decoded=Binary.decode(Binary.encode(payload,version));assert.deepEqual(decoded.state.oils.map(o=>o.owner),snapshot.oils.map(o=>o.owner));assert.deepEqual(Binary.decode(Fast.encode(payload,version)),decoded);}
 }
});
test('actual CPU tactical action shares the same cap, not a human-only filter',()=>{
 const {page,r,api}=open('colazione-turbo',false,true,1);vm.runInContext('Math.random=()=>.01',page);
 Object.assign(r.cars[0],{x:850,y:900,a:0,done:false,onBridge:false});
 for(let i=1;i<8;i++){const c=r.cars[i];Object.assign(c,{x:900+i,y:900,a:0,done:false,onBridge:false,item:'oil',aiItemCheckAt:0});page.qaCPU.useTacticalPowerup(c);assert.equal(c.item,null);assert.equal(c.items_oil,1);}
 assert.deepEqual(plain(api.state().oils.map(o=>o.owner)),[6,7]);
});
const {localRace}=require('./test-fixtures/bagno-r29.cjs');
test('main client Quick Race and Elimination real engine, selected player actions use the cap',()=>{
 for(const mode of ['race','elimination']){
  const {page,race:r}=localRace({track:'colazione-turbo',mode,n:8});assert.equal(r.r43TrackFixesV1,true);
  for(let i=0;i<8;i++){Object.assign(r.player,{x:900+i*2,y:900,a:0,jump:0,done:false});assert(page.TTRDebug.testUseItem('oil'));}
  assert.equal(r.player.items_oil,8);assert.equal(r.oils.length,2);assert.equal(r.oils[0].x,856);assert.equal(r.oils[1].x,858);
 }
});
const Career=require('./race/r45-career-replay.cjs'),Trial=require('./race/r45-trial-replay.cjs');
test('current R43 Career replays all 12 tracks and enables the same shared rules',()=>{
 assert.equal(Career.NOW,'palco-r46-laboratorio-v1');assert(Career.r39Ready());
 for(let i=0;i<12;i++){
  const e=Career.event(i),config={...e,car:e.forcedCar||'scatto',view:{w:926,h:428},grid:0,scene:Career.R44};
  assert(Career.validCareerScene(config.scene,e.trackId));const g=Career.open({config,seed:7});assert(g,e.trackId);const r=g.race();
  assert.equal(r.r43TrackFixesV1,true,e.trackId);assert.equal(r.rankPickupV2,true,e.trackId);assert.equal(r.careerScene,Career.R44);assert.equal(g.run([[60,0,0,0]]).ticks,60,e.trackId);
 }
});
test('R43 Bagno and Giardino trial actual replay entry point; old trial scene keeps old rules and other courses reject R43 trial token',()=>{
 for(const [track,oldVersion] of [['bagno-sprint','r45-trial-r29-bagno-v1'],['giardino-mini-gp','r45-trial-r42-garden-rocks-v1']]){
  const now=Trial.open(track,'scatto',undefined,'r45-trial-r44-polish-v1');assert(now,track);assert.equal(now.race().r43TrackFixesV1,true);assert.equal(now.race().trialScene,Career.R44);assert.equal(now.race().mode,'trial');assert.equal(now.run([[60,0,0,0]]).ticks,60);
  const old=Trial.open(track,'scatto',undefined,oldVersion);assert(old);assert.notEqual(old.race().r43TrackFixesV1,true);assert.equal(old.run([[60,0,0,0]]).ticks,60);
 }
 assert.equal(Trial.open('colazione-turbo','scatto',undefined,'r45-trial-r44-polish-v1'),null);
});
test('current Career seeded proof executes actual oil item commands; historic R42 still keeps old placement',()=>{
 for(const i of [0,1]){
  const e=Career.event(i),config={...e,car:e.forcedCar||'scatto',view:{w:926,h:428},grid:0};
  for(const scene of [Career.R42,Career.R44]){
   const g=Career.open({config:{...config,scene},seed:7}),r=g.race();r.countdown=0;r.intro3d=0;
   const pos={x:r.player.x,y:r.player.y,a:r.player.a};for(let k=0;k<8;k++){Object.assign(r.player,{...pos,item:'oil',done:false,jump:0});g.run([[1,0,0,1]]);}
   assert.equal(r.player.items_oil,8);assert.equal(r.oils.length,scene===Career.R44?2:8);assert.equal(r.careerStats.oils,8);
  }
 }
});
