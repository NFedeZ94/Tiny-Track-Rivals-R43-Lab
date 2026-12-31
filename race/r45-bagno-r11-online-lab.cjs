'use strict';
// GARE ONLINE IN 3D. Colazione Turbo, Box di Biliardo and Desk Drift, raced online with the rules of the 3D view.
// The server runs the very files it sends to the phone (../site), without a page, as it already does to certify Career races: rules, maps and drivers
// online are therefore those of the race on the phone, from one source. Elimination, ranked and non-rewarded events negotiate separately; rewarded events and certified careers keep `engine.cjs`.
// Same interface as `engine.cjs`. The state it sends is the usual one plus `r3` (what the stage needs to know) and a few fields on the rows of the cars.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const {browser}=require('./r45-pageless.cjs');
const {read}=require('./replay-source.cjs');
// The engine of every private room of this release (race/service/palco.cjs).
const FINISH_WAIT=40; // seconds the others have after the first pilot is home: more than a whole lap on every circuit (18 to 36 s)
const lean=require('./r48-engine-patch.cjs');
const SITE=path.join(__dirname,'../site'),TRACKS=['colazione-turbo','box-di-biliardo','desk-drift','bagno-sprint','garage-grid','market-rush','sofa-loop','playroom-panic','laundry-slide','terrazza-veloce','lab-finale'],VERSION=1,INTRO=2.8;
const EXTRA_TRACKS=require('../site/js/71-r18-extra-online-presentation.js').TRACKS;
const CORE='06-game-legacy.js',VIEW={w:926,h:428};

// Every change to a file of the site is exact: if the text is not there once and only once, the server says so and races in the usual way.
function patcher(name,text){
 const change=(a,b)=>{if(text.split(a).length!==2)throw Error('Palco adapter mismatch in '+name+': '+a.slice(0,90));text=text.replace(a,()=>b);};
 return {change,text:()=>text};
}
const EDITS={
 '08a-race-progress-logic.js':[['c.lapsCompleted++;c.flags=','c.lapsCompleted++;(c.r16LapCrossings??=[])[c.lapsCompleted-1]=race.time;c.flags=']],
 '07d-race-safety-logic.js':[['c.lapsCompleted=safe.laps??c.lapsCompleted;',
  'c.lapsCompleted=safe.laps??c.lapsCompleted;if(c.r16LapCrossings)c.r16LapCrossings.length=Math.min(c.r16LapCrossings.length,c.lapsCompleted);']],
 '07c-race-driver-logic.js':[["if(c===race.player||race.mode==='online'&&getOnlineSession()?.members[c.id])return legacyInputFor(c);",
  "if(race.r40Network?getOnlineSession()?.members[c.id]:c===race.player||race.mode==='online'&&getOnlineSession()?.members[c.id])return legacyInputFor(c);"]],
 '09a-race-cpu-logic.js':[["if(race.mode==='online'?session?.members[c.id]:c===race.player)","if((race.mode==='online'||race.r40Network)?session?.members[c.id]:c===race.player)"],
  ["if(c===race.player||(race.mode==='online'&&onlineSession?.members[c.id])||!c.item)return;","if((race.r40Network?onlineSession?.members[c.id]:c===race.player||(race.mode==='online'&&onlineSession?.members[c.id]))||!c.item)return;"]],
 '09d-race-collision-logic.js':[["if(race.mode==='online')return;","if(race.mode==='online'||race.r40Network)return;"],
  ["if(race.mode==='online'){\n  const t=race.onlineContacts", "if(race.mode==='online'||race.r40Network){\n  const t=race.onlineContacts"]],
 [CORE]:[
  ["e.round++;e.roundTime=0;","e.round++;e.roundTime=0;if(race.r40Network&&(race.extraPilot||race.gardenPilot||race.garagePilot)){if(race.garagePilot)window.TTRGaragePilot.create(race);if(race.extraPilot)window.TTRExtraPilot.create(race);if(race.gardenPilot)window.TTRGardenPilot.create(race);if(race.regole3d){race.regole3d.aperto=false;race.regole3d.mossa=null;}}",],
  ["const ONLINE_TRACKS=Object.freeze(['colazione-turbo','box-di-biliardo','desk-drift','bagno-sprint','garage-grid']);","const ONLINE_TRACKS=Object.freeze(['colazione-turbo','box-di-biliardo','desk-drift','bagno-sprint','garage-grid','giardino-mini-gp','market-rush','sofa-loop','playroom-panic','laundry-slide','terrazza-veloce','lab-finale']);",],
  [' if(scene3D){'," race.nativePhysicsV1=onlineSession?.nativePhysicsV1===true;\n if(onlineSession?.r40Elimination){race.mode='elimination';race.r40Network=true;race.elimNativeCameraV1=onlineSession.elimCamera50V1===true;}\n if(scene3D){"],
  ["if(mode==='elimination')race.elim=window.TTRModeElimination.initialState(num,careerV2?.goal||TTRModeConfigs.elimination.elimGoal,ELIM_RULES_TEST.defaultGoal);",
   "if(race.r40Network)race.elim=window.TTRModeElimination.initialState(num,3,3);else if(mode==='elimination')race.elim=window.TTRModeElimination.initialState(num,careerV2?.goal||TTRModeConfigs.elimination.elimGoal,ELIM_RULES_TEST.defaultGoal);"],
  ["if(mode==='elimination'){\n   const placement=eliminationChooseGrid(0,num,true);\n   if(race.balanceV1===true&&placement.gridEnvelope)race.startGridInfo=r10GridInfo(placement);\n   const slots=careerV2?.boss?[0,1]:window.TTRRaceGrid.startingSlots(num);\n   race.cars.forEach((c,i)=>{const slot=slots[i];",
   "if(mode==='elimination'||race.r40Network){\n   const placement=eliminationChooseGrid(0,num,true);\n   if(race.balanceV1===true&&placement.gridEnvelope)race.startGridInfo=r10GridInfo(placement);\n   const roundSlots=race.r40Network?slots:careerV2?.boss?[0,1]:window.TTRRaceGrid.startingSlots(num);\n   race.cars.forEach((c,i)=>{const slot=roundSlots[i];"],
  ["elimGridCamera=mode==='elimination'?eliminationGridCameraPosition(race.cars):{x:camX,y:camY};","elimGridCamera=(mode==='elimination'||race.r40Network)?eliminationGridCameraPosition(race.cars):{x:camX,y:camY};"],
  ["if(mode==='elimination'){camX=elimGridCamera.x;camY=elimGridCamera.y;}","if(mode==='elimination'||race.r40Network){camX=elimGridCamera.x;camY=elimGridCamera.y;}"],
  ["camX=elimGridCamera.x;camY=elimGridCamera.y;\n elimCameraId=null;elimCameraProgress=0;","camX=elimGridCamera.x;camY=elimGridCamera.y;if(race.r40Network)palcoEliminationGridCamera();\n elimCameraId=null;elimCameraProgress=0;"],
  ["const ctl=inputForBase(c),human=race.mode==='online'?!!onlineSession?.members[c.id]:c===race.player;","const ctl=inputForBase(c),human=(race.mode==='online'||race.r40Network)?!!onlineSession?.members[c.id]:c===race.player;"],
  ["const human=race.mode==='online'?!!onlineSession?.members[c.id]:c===race.player;return stuck&&human;","const human=(race.mode==='online'||race.r40Network)?!!onlineSession?.members[c.id]:c===race.player;return stuck&&human;"],
  ["if(race.mode==='online'&&onlineSession?.host&&!onlineSession.allLoaded)","if((race.mode==='online'||race.r40Network)&&onlineSession?.host&&!onlineSession.allLoaded)"],
  ["if(race.mode==='elimination'){if(race.proof)proofCamera(dt);eliminationEvaluate(dt);syncAudio();}",
   "if(race.mode==='elimination'){if(race.r40Network)palcoEliminationCamera(dt);else if(race.proof)proofCamera(dt);eliminationEvaluate(dt);syncAudio();}"],
  // the server is the host: it moves the race on, reads the commands of the phones and never draws or sends anything by itself
  ["if(race.mode==='online')return;if(race.paused","if(race.paused"],
  ['function inputForBase(c){const kept=','function inputForBase(c){if(onlineSession?.members[c.id])return onlineHostInput(c);const kept='],
  ["const carIndex=own?own.car:mode==='online'?onlineSession?.cpuCars?.[i]??i%7:i===0?pr:opponents[i-1];","const carIndex=mode==='online'&&Number.isInteger(onlineSession?.r35Event?.forcedCar)?onlineSession.r35Event.forcedCar:own?own.car:mode==='online'?onlineSession?.cpuCars?.[i]??i%7:i===0?pr:opponents[i-1];"],
  ["function onlineSend(obj){obj.ruleset='R45-DRIVING-C6';if(onlineSocket?.readyState===WebSocket.OPEN)onlineSocket.send(JSON.stringify(obj));}",
   'function onlineSend(){}'],
  ['const members=onlineSession.members.filter(Boolean);const humans=','const members=onlineSession.r16Reserved.filter(Boolean);const humans='],
  // R50: the first pilot home gives the others forty seconds. They were 26, and nobody saw them; now the limit travels with the state (finishBy) and the phones show it.
  ['onlineFinishDeadline=race.time+26;',`onlineFinishDeadline=race.time+${FINISH_WAIT};`],
  ['function showResults(){','function showResults(){return;'],
  ['paintWorld();paintBridgeDeck();',''],['for(const o of props)prepareRaceProp(o);','']]
};
// What the server asks the race. It takes the place of the start of the page, at the end of the core.
const START='onlineWire();worldInit();window.TTRCircuitVisuals?.toastReady.then';
const HOST=`
let palcoLog=[],palcoSeq=0,palcoTwang=0;
const palcoRound=(v,k=100)=>Math.round(v*k)/k;
// The same fixed authoritative view as online 2D elimination. Only the server may decide who left the view.
function palcoEliminationGridCamera(){
 sw=${VIEW.w};sh=${VIEW.h};scale=(race.elimNativeCameraV1?sh/(2*23*45*Math.tan(28.300286203955547*Math.PI/360)):raceZoom(sw,sh))/eliminationNear();const v=eliminationViewBounds();
 camX=v.halfW>=WORLD_W/2?WORLD_W/2:clamp(camX,v.halfW,WORLD_W-v.halfW);
 camY=v.halfH>=WORLD_H/2?WORLD_H/2:clamp(camY,v.halfH,WORLD_H-v.halfH);
}
function palcoEliminationCamera(dt){
 sw=${VIEW.w};sh=${VIEW.h};scale=(race.elimNativeCameraV1?sh/(2*23*45*Math.tan(28.300286203955547*Math.PI/360)):raceZoom(sw,sh))/eliminationNear();const leader=eliminationCameraLeader(),at=eliminationAim(leader),v=eliminationViewBounds(),gap=Math.hypot(at.x-camX,at.y-camY),follow=1-Math.exp(-dt*Math.min(15,9+gap/110));
 camX=v.halfW>=WORLD_W/2?WORLD_W/2:clamp(camX+(at.x-camX)*follow,v.halfW,WORLD_W-v.halfW);
 camY=v.halfH>=WORLD_H/2?WORLD_H/2:clamp(camY+(at.y-camY)*follow,v.halfH,WORLD_H-v.halfH);
}
function palcoEliminationState(){const e=race.elim,v=eliminationViewBounds();return {round:e.round,goal:e.goal,points:e.points.slice(),order:e.lastRoundOrder.slice(),phase:e.state,winner:e.winner,active:eliminationActive().map(c=>c.id),leader:elimCameraId??race.player.id,...(e.unattended>0?{unattended:palcoRound(e.unattended)}:e.duel>0?{duel:palcoRound(e.duel)}:{}),camera:{x:v.x,y:v.y,halfW:v.halfW,halfH:v.halfH,...(race.elimNativeCameraV1?{nativeCamera:true,yScale:v.yScale}:{})}};}

// Kerbs hit in the last seconds, numbered: two states in a row may tell the same hit, the phone counts it once.
function palcoState(){
 const R=race.regole3d;
 const pilot=race.extraPilot||race.gardenPilot;
 if(pilot){const s={v:1,a:pilot.gates.every(g=>g.state==='open')?1:0,extraR11:pilot.gates.map(g=>({id:g.id,state:g.state,openingAt:g.openingAt,openedAt:g.openedAt,duration:g.duration??window.TTRGardenPilot.gates.find(x=>x.id===g.id)?.duration}))};if(race.r23CurbPoseV1===true){for(const e of R.colpi.splice(0))palcoLog.push({t:race.time,row:[++palcoSeq,e.auto,e.pezzo,Math.round(e.forza),e.lato,e.struscia?1:0,palcoRound(e.vx),palcoRound(e.vz)]});palcoLog=palcoLog.filter(e=>race.time-e.t<.8).slice(-24);if(palcoLog.length)s.k=palcoLog.map(e=>e.row);}if(race.trackId==='sofa-loop')s.extraProps=props.filter(o=>String(o.id||'').startsWith('pop-event-')).slice(0,12).map(o=>({id:o.id,x:palcoRound(o.x),y:palcoRound(o.y),a:palcoRound(o.a||0),drop:palcoRound(o.drop||0)}));if(race.intro3d>0)s.i=palcoRound(race.intro3d);return s;}
 for(const e of R.colpi.splice(0))
  palcoLog.push({t:race.time,row:[++palcoSeq,e.auto,e.pezzo,Math.round(e.forza),e.lato,e.struscia?1:0,palcoRound(e.vx),palcoRound(e.vz)]});
 palcoLog=palcoLog.filter(e=>race.time-e.t<.8).slice(-24);
 if(R.pizzico&&R.pizzico.t!==palcoTwang)palcoTwang=R.pizzico.t;
 const s={v:${VERSION},a:R.aperto?1:0};
 if(race.intro3d>0)s.i=palcoRound(race.intro3d);
 if(R.mossa!==null)s.m=R.mossa;
 if(R.pioggia!==null)s.p=R.pioggia;
 if(palcoLog.length)s.k=palcoLog.map(e=>e.row);
 if(R.pizzico&&race.time-R.pizzico.t<1.2)s.z=[R.pizzico.t,Math.round(R.pizzico.x),Math.round(R.pizzico.y),R.pizzico.auto??-1];
 const loose=window.TTRRegole3D.di(race,'sparsi')?.scrive(race);if(loose)s.o=loose; // light things somebody has pushed
 return s;
}
// Only what is not zero travels: most cars, most of the time, add nothing.
function palcoRow(row,c){
 if(c.respawnGrace>0)row.rg=palcoRound(c.respawnGrace);
 const on=c.environmentContact==='milk'?1:c.environmentContact==='ink'?2:c.sugarResidueContact?3:c.environmentContact==='soap'?4:0;if(on)row.es=on;
 const d=c.d4;if(d){row.d4=[d.cable,d.band,d.tape,d.rubber,d.metal];if(d.z>0)row.hz=palcoRound(d.z,10);if(d.z>0)row.hw=Math.round(d.vz);}
 if(c.tableFalling>0&&c.tuffo3d!=null&&race.time-c.tuffo3d<1.3)row.tu=palcoRound(c.tuffo3d,1000);
}
function deskApproachSample(){
 const D=window.TTRDeskTrack,root=race.deskApproach??={};
 for(const c of race.cars){
  if(c.done||c.eliminated||c.tableFalling>0||c.deskBridge||c.boxTransit)continue;
  const p=c.routeStableP??c.p,rel=((p-D.entry+1.5)%1)-.5,exit=((p-D.exit+1.5)%1)-.5;
  const zone=c.onBridge?'deck':rel>=-.025&&rel<0?(c.deskTry?'approachChosen':'approachMain'):exit>=0&&exit<.015?'exitZone':null;
  if(!zone)continue;
  const zones=root[c.id]??={},z=zones[zone]??={samples:0,sum:0,min:Infinity,max:0,brakeSamples:0};
  const v=Math.abs(c.speed);z.samples++;z.sum+=v;z.min=Math.min(z.min,v);z.max=Math.max(z.max,v);if(c.deskQaPedal)z.brakeSamples++;
 }
}
function deskPickupCoverage(){
 if(!race.deskPowerV1&&!race.powerBalanceV1)return null;
 return Object.entries(race.pickupCoverage||{}).map(([key,counts])=>{const [round,lap]=key.split(':').map(Number);return {round,lap,counts,unique:counts.filter(n=>n>0).length,participants:race.cars.length};});
}
window.__TTRServer=Object.freeze({
 start(config){
  if(!((config.r11ExtraLab&&['giardino-mini-gp'].includes(config.track))||(config.r18Private&&['colazione-turbo','box-di-biliardo','desk-drift','bagno-sprint','garage-grid','market-rush','sofa-loop','playroom-panic','laundry-slide','terrazza-veloce','lab-finale'].includes(config.track)))||config.ranked||config.event||config.elimination&&!config.r18ElimLab)throw Error('R11 track lab only');
  if(config.trial||config.career)throw Error('Certified races require the established scene');
  if(config.event?.forcedCar!=null&&(!Number.isInteger(config.event.forcedCar)||config.members.some(m=>m.car!==config.event.forcedCar)))throw Error('Invalid event forced car');
  onlineSession={host:true,started:true,cpuCars:Array.isArray(config.cpuCars)?config.cpuCars:null,chatTracksV1:config.chatTracksV1===true,r22CurbsV1:config.r22CurbsV1===true,r23SceneV1:config.r23SceneV1===true,marketCartContactV1:config.marketCartContactV1===true,r24CurbSpacingV1:config.r24CurbSpacingV1===true,r24BilliardUniqueV1:config.r24BilliardUniqueV1===true,trackId:config.track,slot:config.members[0].slot,capacity:config.capacity,members:Array(config.capacity).fill(null),
   allLoaded:false,elimCamera50V1:config.elimCamera50V1===true,nativePhysicsV1:config.r18Private===true,balanceV1:config.r18Private===true&&config.balanceV1===true,sofaR19V1:config.track==='sofa-loop'&&(config.r18Private===true||config.r11ExtraLab===true),curbEscapeV1:config.r18Private===true||config.r11ExtraLab===true,r40Elimination:config.elimination===true,r35Event:config.event||null,r11ExtraLab:config.r11ExtraLab===true,deskPowerV1:config.deskPowerV1===true,clawSurfaceV1:config.clawSurfaceV1===true,drivingV2:config.drivingV2===true,fixedCurbsV1:config.fixedCurbsV1===true,powerBalanceV1:config.powerBalanceV1===true&&!config.event,turboSpintaV1:config.turboSpintaV1===true&&!config.event&&!config.career&&!config.ranked,clawRangeV2:config.clawRangeV2===true,clawPassV1:config.clawPassV1===true,clawPassV2:config.clawPassV1===true&&config.clawPassV2===true,breakfastPickupsV1:config.breakfastPickupsV1===true&&!config.career&&!config.event&&!config.ranked,multiPickupV1:config.multiPickupV1===true,shieldV1:config.shieldV1===true,rankPickupV1:config.rankPickupV1===true&&!config.career&&!config.event&&!config.ranked,r43TrackFixesV1:config.r18Private===true&&config.r43TrackFixesV1===true,rankPickupV2:config.r18Private===true&&config.rankPickupV2===true&&!config.career&&!config.event&&!config.ranked,clawChargesV1:config.clawChargesV1===true,roadReturnV1:config.roadReturnV1===true};
  for(const m of config.members)onlineSession.members[m.slot]=m;
  onlineSession.r16Reserved=onlineSession.members.slice();onlineSession.grid=onlineSession.members.slice();onlineSession.gridSlots=config.gridSlots;
  // The page is born on Colazione Turbo and would take it for ready: here nobody has put its objects on the table yet (knife, ramp).
  preparedCircuitId=null;
  onlineRemoteInputs={};selectedTrackId=config.track;initRaceR39Base('online','palco-r4');race.intro3d=${INTRO};if(race.r40Network)palcoEliminationGridCamera();if((config.event||config.todayEvent)?.pure)race.pickups.length=0;
  if(!race?.regole3d)throw Error('No 3D rules for '+config.track);if(config.r11ExtraLab&&!race?.extraPilot&&!race?.gardenPilot)throw Error('No R11 extra track lab rules');
  race.seasonAuthoritative=true;race.humanSlots=config.members.map(m=>m.slot);race.aiFactor=({easy:.8,medium:1,hard:1.2})[config.cpuDifficulty]??1.2;
  if(config.members.some(m=>!profiles[m.car]||race.cars[m.slot]?.profile.id!==profiles[m.car].id))throw Error('Invalid profile');
  return {track:race.trackId,carCount:race.cars.length};},
 labProbe(kind,slot=0){const c=race.cars[slot],T=window.TTRBathTrack;if(kind==='foam'){for(const v of race.cars)v.lapsCompleted=1;return true;}throw Error('probe');},
 loaded(){if(onlineSession)onlineSession.allLoaded=true;},
 input(slot,ctl){if(onlineSession.members[slot])onlineRemoteInputs[slot]={...ctl,at:performance.now()};},
 item(slot,expected){const c=race.cars[slot];
  if(!onlineSession.allLoaded||!onlineSession.members[slot]||!c||c.done||race.finished||race.countdown>0||race.r40Network&&race.elim.state!=='race')return {ok:false,reason:'not_running'};
  const item=c.item;if(!item)return {ok:false,reason:'no_item'};if(expected&&expected!==item)return {ok:false,reason:'item_changed',item};
  const result=useItem(c);if(race.clawChargesV1&&item==='claw'){const ok=result?.clawUsed===true;return {ok,item,reason:result?.clawActive?'claw_active':result?.shieldBlocked?'shield_blocked':ok?(result?.clawEngaged===true?'used':'no_target'):'not_used',clawUsed:ok,clawCharges:c.item==='claw'?(c.clawCharges??3):0,...(result?.clawCheck?{clawCheck:result.clawCheck}:{}),...(result?.shieldBlocked?{shieldBlocked:true}:{})};}return {ok:!c.item,item,reason:item==='claw'&&result?.clawEngaged===false?'no_target':c.item?'not_used':'used',...(result?.clawCheck?{clawCheck:result.clawCheck}:{})};},
 suspend(slot){onlineSession.members[slot]=null;delete onlineRemoteInputs[slot];
  if(race.player.id===slot){const next=onlineSession.members.find(Boolean);if(next)race.player=race.cars[next.slot];}},
 resume(slot){const member=onlineSession.r16Reserved[slot];if(!member)throw Error('Unknown reserved slot');onlineSession.members[slot]=member;
  delete onlineRemoteInputs[slot];if(!onlineSession.members[race.player.id])race.player=race.cars[slot];},
 leave(slot){this.suspend(slot);onlineSession.r16Reserved[slot]=null;},
 step(n){let i=0;for(;i<n&&!race.finished;i++){globalThis.__clock+=1000/60;update(1/60,false);globalThis.__tick++;if(race.deskPowerV1&&race.countdown<=0&&globalThis.__tick%12===0)deskApproachSample();}return i;},
 state(){const s=onlineAuthoritativeState();if(onlineFinishDeadline>0&&race.mode==='online')s.finishBy=Math.round(onlineFinishDeadline*100)/100;s.tick=globalThis.__tick;s.collisionCount=race.collisionCount??0;s.r3=palcoState();if(isSeason()){s.season=DR.snapshotNet(race,props);s.environment=null;}if(isGarden())s.oils.forEach((o,i)=>{o.gardenBranch=race.oils[i]?.gardenBranch||null;});if(isMarket())s.marketEvents=(race.marketEvents||[]).map(e=>({...e}));if(race.r40Network)s.elimination=palcoEliminationState();
  const ct=race.onlineContacts||{seq:0,impulses:0,layerRejected:0,maxDeltaV:0,events:[]};
  s.contacts={seq:ct.seq,impulses:ct.impulses,layerRejected:ct.layerRejected,maxDeltaV:ct.maxDeltaV,events:ct.events.slice(-24)};
  const env=s.environment?window.TTREnvironmentEvents.snapshot(race.environmentEvents):null;
  if(env){s.environment.log=env.events;s.environment.logDropped=Math.max(0,(race.environmentEvents?.serial||0)-env.events.length);
   s.environment.contactsByKind=env.contactsByKind;s.environment.contactSeconds=env.contactSeconds;}
  for(const row of s.cars){const c=race.cars[row.i];row.model=c.profile.id;row.pc=c.pickupsCollected||0;row.height=collisionSurface(c);
   row.flags=c.flags.slice();row.lapGateBlocked=!!c.lapGateBlocked;row.progress=K.racePosition(c);row.se=c.shortcutEntered||0;row.sc=c.shortcutCompleted||0;
   row.sf=c.shortcutFailed||0;row.oh=c.oilHits||0;row.lt=(c.r16LapCrossings||[]).slice(0,c.lapsCompleted);palcoRow(row,c);if(race.extraPilot||race.gardenPilot){row.gb=c.gardenBranch||null;row.gc=c.gardenCandidate?.id||null;row.gf=c.gardenFall||0;row.gfl=!!c.gardenFallLatched;row.gfh=c.gardenFallStartHeight||0;row.gsb=c.gardenShardBump||0;row.gg=c.gardenGrip??1;row.gs=c.gardenSpeed??1;row.gmat=c.gardenSurface||null;row.srl=isSeason()?+(c.seasonRenderLift??DR.renderRampPose(c).hop).toFixed(3):0;row.r11b={gb:c.gardenBranch||null,gc:c.gardenCandidate?.id||null,gate:!!c.gardenCandidate?.gate,gf:c.gardenFall||0,gfl:!!c.gardenFallLatched,gfh:c.gardenFallStartHeight||0,gsb:c.gardenShardBump||0,hop:c.seasonTextureHop||0,cable:c.sofaCableBump||0,off:!!c.offtrack,sofa:c.sofaBranch?{t:c.sofaBranch.t}:null,market:c.marketState||null,season:c.seasonBranch?{id:c.seasonBranch.s.id,t:c.seasonBranch.t}:null,candidate:c.seasonCandidate?{id:c.seasonCandidate.s.id,t:c.seasonCandidate.t}:null};}}
  return s;},
 diagnostics(){return {pickupLayout:race.pickups.map(({x,y,segment,station,lane})=>({x,y,segment,station,lane})),startGrid:race.startGridInfo??null,drivingLab:race.drivingV2?'rc22-overdrive':'legacy',curbEscapeV1:race.curbEscapeV1===true,sofaR19V1:race.sofaR19V1===true,elimination:race.r40Network?race.elim.events.slice():undefined,palco3d:{versione:${VERSION},conti:race.regole3d?.conti??null,mossa:race.regole3d?.mossa??null},recoveries:race.recoveryHistory||[],
  recoveriesDropped:race.recoveryHistoryDropped||0,bridgeEvents:race.bridgeEvents||[],bridgeEventsDropped:race.bridgeEventsDropped||0,
  pickupEvents:race.pickupEvents||[],deskPickupCoverage:deskPickupCoverage(),deskApproach:race.deskApproach||null,finishGateEvents:race.finishGateEvents||[]};},
 initialGrid(){if(!race.balanceV1||!race.startGridInfo)return null;return {track:race.trackId,info:race.startGridInfo,cars:race.cars.map(c=>({slot:c.gridSlot,x:c.x,y:c.y,a:c.a,p:c.p}))};},
 footprints(){return race.cars.map(c=>({id:c.id,model:c.profile.id,width:c.width,length:c.length}));},
 results(){return race.cars.map(c=>({id:c.id,done:c.done,finishTime:c.finishTime??null,laps:c.lapsCompleted,p:c.p,flags:c.flags.slice(),
  lt:(c.r16LapCrossings||[]).slice(0,c.lapsCompleted)}));}
});
`;
const NAMES='const '+['Math','Number','Object','Array','Map','Set','WeakMap','JSON','performance'].map(n=>n+'=globalThis.'+n).join()+';';
const CAMERA='const angle=70;window.TTRCameraLab=Object.freeze({angle,tilted:true,factor:Math.sin(angle*Math.PI/180),'
 +'heightFactor:Math.cos(angle*Math.PI/180),offline:true});';
// No sound and no drawing: they would only cost time.
const QUIET=`{const no=()=>{},mute={sfx:()=>true,music:no,stopMusic:no,syncEngine:no,setRaceContext:no,preloadEngines:no,unlock:()=>new Promise(no),
 status:()=>({muted:true}),getSettings:()=>({muted:true})};
 window.TTRSound=new Proxy(mute,{get:(o,k)=>k in o?o[k]:no});window.TTRBoxVisuals={render:no};}`;

function edited(file,plain){
 const name=path.basename(file),p=patcher(name,read(file,'r20'));
 for(const [a,b] of EDITS[name]||[])p.change(a,b);
 let text=plain?p.text():lean(name,p.text());
 if(name===CORE){const at=text.split(START);if(at.length!==2)throw Error('Palco adapter: the core does not end as expected');text=at[0]+HOST+'})();';}
 return new vm.Script(text,{filename:file});
}
// Every script of the page up to the race, in the order of the page. What follows is menus and accounts.
// `plain`: without the lighter passages of r48-engine-patch.cjs, to compare one with the other.
function loadScripts(plain=false){
 const page=read('index.html','r20'),all=[...page.matchAll(/<script src="(js\/[^"?]+)/g)].map(m=>m[1]),end=all.indexOf('js/'+CORE);
 if(all[0]!=='js/steady-math.js'||end<0)throw Error('Unexpected page');
 const said=(code,filename)=>new vm.Script(code,{filename});
 const file=f=>edited(f,plain);return [file(all[0]),said(NAMES,'names'),said(CAMERA,'camera'),...all.slice(1,end).map(file),said(QUIET,'quiet'),file(all[end])];
}
function makeFactory(scripts=loadScripts()){
 return config=>{
  const page=browser(VIEW);page.TTR_PAGELESS=true;page.__clock=0;page.__tick=0;page.performance={now:()=>page.__clock,mark(){},measure(){}};
  for(const s of scripts)s.runInContext(page,{timeout:20000});
  const api=page.__TTRServer,first=api.start(JSON.parse(JSON.stringify(config))),plain=x=>JSON.parse(JSON.stringify(x));
  if(first.track!==config.track||first.carCount!==config.capacity)throw Error('Wrong grid');
  return {palco3d:VERSION,labProbe:(kind,slot)=>api.labProbe(kind,slot),loaded:()=>api.loaded(),input:(s,c)=>api.input(s,c),item:(s,e)=>api.item(s,e),leave:s=>api.leave(s),suspend:s=>api.suspend(s),
   resume:s=>api.resume(s),step:n=>{if(!Number.isInteger(n)||n<0||n>10000)throw Error('Invalid step count');return api.step(n);},
   snapshotState:()=>api.state(),state:()=>plain(api.state()),diagnostics:()=>plain(api.diagnostics()),footprints:()=>plain(api.footprints()),initialGrid:()=>plain(api.initialGrid()),
   results:()=>plain(api.results()),careerResult:()=>null,trialResult:()=>null,trialState:()=>{throw Error('Not a trial');}};
 };
}
module.exports={TRACKS,EXTRA_TRACKS,VERSION,INTRO,loadScripts,makeFactory};
