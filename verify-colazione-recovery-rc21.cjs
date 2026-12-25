'use strict';
// RC21: local test only. Evidence-based recovery reporting, no changes to gameplay.
const assert=require('node:assert/strict'), test=require('node:test'),fs=require('node:fs'),vm=require('node:vm');
const cp=require('node:child_process'),path=require('node:path');
const Engine=require('./race/r45-palco-engine.cjs'),{browser}=require('./race/r45-pageless.cjs');
const plain=x=>JSON.parse(JSON.stringify(x));
const source=fs.readFileSync(path.join(__dirname,'site/index.html'),'utf8'),files=[...source.matchAll(/<script src="(js\/[^"?]+)/g)].map(m=>m[1]);
const safetyIndex=files.indexOf('js/07d-race-safety-logic.js')+2;
const wrap=new vm.Script(`globalThis.__qaSafetyCreate=window.TTRRaceSafety.create;
window.TTRRaceSafety={...window.TTRRaceSafety,create(deps){const result=globalThis.__qaSafetyCreate(deps);globalThis.qaSafety=result;globalThis.qaDeps=deps;return result;}};`);
function open({legacy=false,embedded=false,elimination=false}={}){
 const page=browser({w:932,h:430});page.TTR_PAGELESS=true;page.__clock=page.__tick=0;page.performance={now:()=>page.__clock,mark(){},measure(){}};
 vm.runInContext('Math.random=()=>.31',page);
 const scripts=Engine.loadScripts();
 if(legacy||embedded){
  const filename=(embedded?'site/lab-r22d/':'site/')+'js/07d-race-safety-logic.js';
  const raw=legacy?cp.execFileSync('git',['show','2f8169c7ea8d63f6e5e32bdd92fb3b945b4957df:'+filename],{cwd:__dirname,encoding:'utf8'}):fs.readFileSync(path.join(__dirname,filename),'utf8');
  scripts[safetyIndex]=new vm.Script(raw.replace('c.lapsCompleted=safe.laps??c.lapsCompleted;','c.lapsCompleted=safe.laps??c.lapsCompleted;if(c.r16LapCrossings)c.r16LapCrossings.length=Math.min(c.r16LapCrossings.length,c.lapsCompleted);'));
 }
 scripts.forEach((s,i)=>{s.runInContext(page);if(i===safetyIndex)wrap.runInContext(page);});
 page.__TTRServer.start({track:'colazione-turbo',capacity:8,members:[{slot:0,car:0},{slot:1,car:1}],gridSlots:[0,1,2,3,4,5,6,7],elimination});
 page.__TTRServer.loaded();page.__TTRServer.step(360);
 assert(page.qaSafety&&page.qaDeps);return page;
}
const normalizeGame=p=>{const s=plain(p.__TTRServer.state());for(const k of ['recoveries','recoveriesDropped','bridgeEvents','bridgeEventsDropped'])delete s[k];return s;};
const isolate=(p,slot,reason,clearFull=false,snapshot=true)=>{
 const r=p.qaDeps.getRace(),s=p.qaSafety,c=r.cars[slot],K=p.TTRCore;
 // Prior unrelated decision is exactly the stale value found in RC18.
 c.routeDecision='orange-entry-not-verified';
 c.lastValidPosition={...K.trackPoint(.593),p:.593,a:K.tangent(.593),laps:2,flags:[true,true,false],elimDistance:500};
 c.p=.7;c.routeStableP=.7;c.lapsCompleted=2;c.flags=[true,true,false];c.jump=0;c.jumpCd=0;c.respawnGrace=0;c.bridgeMissGrace=0;
 c.speed=308;c.x=955;c.y=160;c.routeResolvedNear={distance:190};
 if(reason==='ponte-3d'){
  assert.equal(s.bridgeFall(c),true);
  if(clearFull){r.bridgeEvents=Array(256).fill({kind:'dummy'});}
  s.bridgeLog(c,'ramp-failure-detail',{cause:'edge',lateral:52.6,along:.5571,headingError:.168});
 }else if(reason==='bordo-3d'){c.x=-61;c.y=200;}
 else if(reason==='knife-curve-cut'){c.routeDecision={kind:reason,gate:1,candidatePhase:.84,roadDistance:136};}
 else if(reason==='junction-cut'){c.routeDecision={kind:'junction-penalty',localDistance:222,globalDistance:41};}
 s.recoverCar(c,reason);
 return {r,c,entry:r.recoveryHistory.at(-1),state:snapshot?normalizeGame(p):null};
};
for(const embedded of [false,true])test('Recovery report: all causes and role provenance ('+(embedded?'embedded':'root')+')',()=>{
 for(const [slot,reason] of [[1,'ponte-3d'],[0,'bordo-3d'],[2,'fuori-3d'],[0,'knife-curve-cut'],[1,'junction-cut'],[3,'stuck']]){
  const p=open({embedded});const {c,entry}=isolate(p,slot,reason,reason==='ponte-3d');
  assert.equal(entry.driver,slot>1?'cpu':'human');
  assert.equal(entry.reason,reason);assert.equal(entry.decision.kind,reason==='junction-cut'?'junction-penalty':reason);
  assert.equal(entry.respawn.phase,c.p);assert.equal(entry.respawn.x,+c.x.toFixed(2));assert.equal(entry.respawn.y,+c.y.toFixed(2));assert.deepEqual(plain(entry.respawn.flags),plain(c.flags));assert.equal(entry.respawn.lap,c.lapsCompleted+1);
  if(reason==='ponte-3d'){assert.equal(entry.decision.cause,'edge');assert.equal(entry.decision.fall.lateral,52.6);assert.equal(entry.decision.deckHalf,56);assert.equal(entry.previousRouteDecision,'orange-entry-not-verified');}
  if(reason==='bordo-3d')assert.equal(entry.decision.outsideTable,true);
  if(reason==='fuori-3d')assert.equal(entry.decision.roadDistance,190);
 }
});
test('Production authoritative tick actually reproduces a 3D edge fall, records its reason after respawn',()=>{
 const p=open(),r=p.qaDeps.getRace(),c=r.cars[0],K=p.TTRCore,B=K.breakfastBridge;
 r.regole3d.aperto=true;r.regole3d.mossa=-10;
 const origin=K.shortcutPoint(.5571),offset=53.1;
 Object.assign(c,{...origin,x:origin.x-Math.sin(B.angle)*offset,y:origin.y+Math.cos(B.angle)*offset,a:B.angle,p:.70,lastP:.70,routeStableP:.70,speed:210,onBridge:true,breakfastRampStage:'deck',bridgeTakeoff:false,bridgeEntrySafe:{...K.trackPoint(.601),p:.601,a:K.tangent(.601),laps:0,flags:[false,false,false]},bridgeMissGrace:0,bridgeMissActive:false,bridgeFallAudit:null,bridgeContactGrace:0,jump:0,jumpCd:0,respawnGrace:0,routeDecision:'orange-entry-not-verified',hitVX:0,hitVY:0,skidVX:0,skidVY:0});
 p.__TTRServer.input(0,{steer:0,gas:true,brake:false});
 for(let i=0;i<78&&!r.recoveryHistory?.some(x=>x.reason==='ponte-3d'&&x.car===0);i++){p.__TTRServer.input(0,{steer:0,gas:true,brake:false});p.__TTRServer.step(1);}
 const e=r.recoveryHistory?.find(x=>x.reason==='ponte-3d'&&x.car===0);
 assert(e,'no real recovery tick');assert.equal(e.decision.cause,'edge');assert(e.decision.fall.lateral>52);assert.equal(e.driver,'human');assert.equal(e.respawn.phase,.601);
});
test('Anti-cut/road geometry unchanged and old contexts retain their previous report shape',()=>{
 const p=open(),r=p.qaDeps.getRace(),K=p.TTRCore,B=K.breakfastBridge,R=p.TTRRegole3D.ponte;
 const pt=(t,v)=>{const a=K.shortcutPoint(t);return {...a,x:a.x-Math.sin(B.angle)*v,y:a.y+Math.cos(B.angle)*v,a:B.angle,speed:308,breakfastRampStage:'deck'};};
 assert.equal(R.breakfastBridgeEvent(pt(.6,51),pt(.599,51)),'roll');
 assert.equal(R.breakfastBridgeEvent(pt(.6,53),pt(.599,53)),'edge');
 assert.equal(R.breakfastBridgeEvent({...pt(.41,102),bridgeTakeoff:true,jump:0},pt(.40,102)),'miss');
 for(const flags of [{regole3d:null},{mode:'trial'},{certifiedCareer:true},{careerV2:{}},{proof:{}},{tutorial:true},{r28:{cup:{}}}]){
  const p=open(),race=p.qaDeps.getRace();Object.assign(race,flags);const {entry}=isolate(p,0,'bordo-3d',false,false);
  assert.equal(entry.driver,undefined);assert.equal(entry.respawn,undefined);assert.equal(entry.decision,'orange-entry-not-verified');
 }
});
test('RC20 A/B: exactly identical snapshots and recovery state, ordinary and elimination',()=>{
 let compared=0;
 for(const elimination of [false,true])for(const [slot,reason] of [[1,'ponte-3d'],[0,'bordo-3d'],[2,'fuori-3d'],[0,'knife-curve-cut'],[1,'junction-cut'],[3,'stuck']]){
  const a=open({legacy:true,elimination}),b=open({elimination});
  const old=isolate(a,slot,reason),now=isolate(b,slot,reason);
  assert.deepEqual(old.state,now.state);assert.deepEqual(plain(a.__TTRServer.results()),plain(b.__TTRServer.results()));
  for(const n of [1,6,30,90]){a.__TTRServer.step(n);b.__TTRServer.step(n);assert.deepEqual(normalizeGame(a),normalizeGame(b));compared++;}
 }
 console.log('RC20 A/B exact post-recovery snapshot comparisons:',compared);
});
