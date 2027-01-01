'use strict';
const A=require('node:assert/strict'),{test}=require('node:test');
globalThis.TTR_R39_ROSTER=true;
require('./site/js/08-career-core.js');
const Old=TTRCareerCore;
require('./site/js/r56-career-progression.js');
const C=TTRCareerCore,Online=require('./cloud/server-foundation/r45-career-online.cjs'),Replay=require('./race/r45-career-replay.cjs'),Backup=require('./site/js/46-r33-career.js');
const scene=C.R51_CAREER_SCENE,view={w:926,h:428},kinds=['race','challenge','mastery'],elim=[1,4,7,10];
const full=()=>C.activate({...C.fresh(),medals:Object.fromEntries(Array.from({length:36},(_,i)=>[Math.floor(i/3)+':'+kinds[i%3],true]))});
const keys=['respawns','failed','shortcuts','boxPasses','pickups','ballHits','oilHits','coneHits','cableHits','environmentContacts'];
function rec(i,mission,s){
 const e=C.missionEvent(s,i,false,mission),normal=mission==='challenge'&&[0,2,3,6,8,9].includes(i),r={mode:'career',finished:true,careerVersion:2,eventMode:e.eventMode,laps:e.laps,place:1,racerCount:e.racers,trackIndex:i,trackId:e.trackId,boss:false,carId:e.forcedCar||'scatto',respawns:0,failed:0,shortcuts:normal?0:3,boxPasses:0,pickups:3,ballHits:0,oilHits:0,coneHits:0,cableHits:0,environmentContacts:0,deskObstacleHits:0,clipHits:0,turbos:0,oils:0,claws:0,shields:2,scene,mission,missionOrder:56,
 lapRows:[1,2,3].map(lap=>({lap,shortcuts:normal?0:1,pickups:1,labRack:1,labGlass:1,gardenBridge:1,gardenSaucer:1}))};
 if(elim.includes(i)){r.playerId=0;r.scores=[3,...Array(e.racers-1).fill(0)];r.roundRows=[1,2,3].map(j=>({winner:0,order:[...Array.from({length:e.racers-1},(_,x)=>x+1),0],...Object.fromEntries(keys.map(k=>[k,k==='pickups'?1:0]))}));for(const k of keys)r[k]=r.roundRows.reduce((n,x)=>n+x[k],0);}
 return r;
}
test('36 sequential selected missions, exactly one medal per completion; 20 cars including starter and duel',()=>{
 let s=C.activate(C.fresh()),awards=[];
 for(let i=0;i<12;i++){
  A.equal(C.missionEvent(s,i,false,'challenge'),null);A.equal(C.missionEvent(s,i,false,'mastery'),null);
  for(const mission of kinds){
   const r=rec(i,mission,s),v=C.applyResult(s,r);A.equal(v.accepted,true,i+mission);A.deepEqual(v.newMedals,[i+':'+mission]);A.ok(v.state.r56Medals.includes(i+':'+mission));
   const config=Online.configFor(s,{index:i,boss:false,car:r.carId,view,grid:0,scene,mission,missionOrder:56},true);A.ok(config);
   const verified=Online.award(s,{...config,scene},r,true);A.equal(verified.accepted,true);A.deepEqual(verified.newMedals,v.newMedals);A.deepEqual(verified.newUnlocks,v.newUnlocks);
   const repeat=C.applyResult(v.state,r);A.deepEqual(repeat.newMedals,[]);A.deepEqual(repeat.newUnlocks,[]);
   s=v.state;awards.push(...v.newUnlocks);
  }
 }
 A.equal(C.medalCount(s),36);A.equal(C.earned(s).length,15);A.equal(new Set(awards).size,15);
 A.deepEqual([...Object.values(C.missionRewards)].sort(),[...Old.wins].sort());
 const e=C.missionEvent(s,11,true,'final'),r=rec(11,'race',s);Object.assign(r,{mission:'final',boss:true,opponentId:'neon',racerCount:2,eventMode:'elimination',laps:0,playerId:0,scores:[5,0],roundRows:Array.from({length:5},()=>({winner:0,order:[1,0],...Object.fromEntries(keys.map(k=>[k,0]))}))});for(const k of keys)r[k]=0;
 const v=C.applyResult(s,r);A.equal(v.accepted,true);A.deepEqual(v.newUnlocks,['neon']);A.equal(C.earned(v.state).length,16);A.equal(e.goal,5);
});
test('all 24 challenge/mastery predicates reject invalid actual counters and wrong prerequisites',()=>{
 for(let i=0;i<12;i++)for(const mission of ['challenge','mastery']){
  const s=full();delete s.medals[i+':'+mission];const r=rec(i,mission,s);
  const bad={...r,respawns:1};if(elim.includes(i)){bad.roundRows=r.roundRows.map(x=>({...x,respawns:1}));bad.respawns=3;}
  A.deepEqual(C.applyResult(s,bad).newMedals,[],i+mission);
  const missing={...s,medals:{...s.medals}};delete missing.medals[i+':'+(mission==='mastery'?'challenge':'race')];
  A.equal(C.applyResult(missing,r).accepted,false);A.equal(Online.configFor(missing,{index:i,boss:false,car:r.carId,view,grid:0,scene,mission,missionOrder:56},true),null);
  const specific={...r,lapRows:r.lapRows.map(x=>({...x}))};
  if(elim.includes(i)){specific.roundRows=r.roundRows.map(x=>({...x,ballHits:i===1?1:0,pickups:0}));specific.ballHits=i===1?3:0;specific.pickups=0;}
  else if([3,9].includes(i)&&mission==='challenge')specific.turbos=1;
  else if(i===2)specific.deskObstacleHits=1;
  else if(mission==='challenge'&&[0,6,8].includes(i)){specific.pickups=0;specific.lapRows.forEach(x=>x.pickups=0);}
  else specific.lapRows.forEach(x=>{x.shortcuts=0;x.gardenBridge=0;x.gardenSaucer=0;x.labRack=0;x.labGlass=0;});
  A.deepEqual(C.applyResult(s,specific).newMedals,[],i+mission);
 }
});
test('1000 historical migrations preserve ownership, medal IDs, counts, pending rewards and backup round trip',()=>{
 let seed=1;const roll=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/2**32);
 for(let j=0;j<1000;j++){
  const raw={...Old.fresh(),medals:Object.fromEntries(Array.from({length:36},(_,i)=>[Math.floor(i/3)+':'+kinds[i%3],roll()<.6]).filter(([,y])=>y)),finishes:100,podiums:80,wins:50,finalWon:roll()<.4,pendingUnlocks:['titan']};
  const s=C.activate(raw),had=Old.earned(raw);
  for(const car of had)A.ok(C.earned(s).includes(car),car);A.deepEqual(s.medals,raw.medals);
  A.equal(s.finishes,raw.finishes);A.equal(s.finalWon,raw.finalWon);A.deepEqual(s.pendingUnlocks,raw.pendingUnlocks);
  const snap=Backup.snapshot(C,s);A.ok(Backup.validate(snap));A.deepEqual(C.earned(C.activate(snap)),C.earned(s));
 }
 const s=C.activate(C.fresh()),r=rec(0,'race',s),result=C.applyResult(s,r),snap=Backup.snapshot(C,result.state);
 A.deepEqual(snap.r56Medals,['0:race']);A.ok(Backup.validate(snap));
 A.equal(Backup.validate({...snap,r56Medals:['2:race']}),false);
});
test('mixed legacy and R56 awards keep earlier rewards without granting the old reward for a new victory',()=>{
 let s=C.activate(C.fresh());
 const r=rec(1,'race',s),newWin=C.applyResult(s,r);A.equal(newWin.accepted,true);
 A.ok(!C.earned(newWin.state).includes('titan'),'Titan waits for the selected challenge');
 A.ok(!require('./cloud/server-foundation/r45-ownership.cjs').owned(newWin.state).includes('titan'));
 const legacy=rec(0,'race',newWin.state);delete legacy.mission;delete legacy.missionOrder;
 const mixed=C.applyResult(newWin.state,legacy);A.equal(mixed.accepted,true);
 A.ok(C.earned(mixed.state).includes('metrocab'));A.ok(!C.earned(mixed.state).includes('titan'));
 A.deepEqual(mixed.state.r56Medals,['1:race']);
 A.deepEqual(C.earned(C.activate(Backup.snapshot(C,mixed.state))),C.earned(mixed.state));
});
test('current real archived R51 engine launches all 12 maps with unchanged 3D, parity CPU, powerups, mode and forced cars',()=>{
 const s=full();for(let i=0;i<12;i++){
  const e=Replay.event(i),config={...e,car:e.forcedCar||'scatto',view,grid:0,scene,mission:'mastery',missionOrder:56},g=Replay.open({config,seed:12345}),r=g.race();
  A.equal(r.careerScene,scene);A.ok(r.regole3d);A.equal(r.cars.length,e.racers);A.equal(r.careerV2.eventMode,elim.includes(i)?'elimination':'race');A.equal(r.aiFactor,[.90,1.04,1.13][Math.floor(i/4)]);
  for(const k of ['shieldV1','rankPickupV1','clawRangeV2','clawChargesV1','multiPickupV1','fixedCurbsV1'])A.equal(r[k],true,i+':'+k);
  // Real game result assembler fed valid mission evidence, without pretending to drive a full race.
  const fixture=rec(i,'mastery',s),c=r.player;
  if(elim.includes(i)){r.finished=true;r.elim.points=fixture.scores;r.careerV2Rounds=fixture.roundRows;}
  else {Object.assign(c,{shortcutCompleted:0,boxPasses:0,careerLabRack:0,careerLabGlass:0,pickupsCollected:0,careerGardenBridge:0,careerGardenSaucer:0,done:false});
   for(const lap of fixture.lapRows){c.lapsCompleted=lap.lap;for(const [k,f] of [['shortcuts','shortcutCompleted'],['pickups','pickupsCollected'],['labRack','careerLabRack'],['labGlass','careerLabGlass'],['gardenBridge','careerGardenBridge'],['gardenSaucer','careerGardenSaucer']])c[f]+=lap[k]||0;g.page.TTRRaceFlow.captureCareerLap(r,c);}
   c.done=true;r.finished=true;r.careerStats.pickups=3;}
  g.page.TTRRaceFlow.recordCareerResult(r,c,1,e.racers);
  const input=C.activate(s);delete input.medals[i+':mastery'];const result=C.applyResult(input,{...r.careerRecord,mission:'mastery',missionOrder:56});
  A.deepEqual(result.newMedals,[i+':mastery'],i);
 }
});
