

/* Tiny Track Rivals — indipendent playable 2.5D HTML Canvas vertical slice. MIT-like original project code. */
(()=>{'use strict';
const Base=window.TTRCore,B=window.TTRBoxTrack,BR=window.TTRBoxRules,Desk=window.TTRDeskTrack,Garage=window.TTRGarageTrack,GardenTrack=window.TTRGardenTrack,Market=window.TTRMarketTrack,Sofa=window.TTRSofaTrack,Season=window.TTRSeason;
let Bath=window.TTRBathTrack; // it has two maps: `selectCircuit` puts here the one being raced
let D=Desk,DR=window.TTRDeskRules;
let circuitId='colazione-turbo';const isBox=()=>circuitId==='box-di-biliardo',isBath=()=>circuitId==='bagno-sprint',isGarage=()=>circuitId==='garage-grid',isGarden=()=>circuitId==='giardino-mini-gp',isMarket=()=>circuitId==='market-rush',isSofa=()=>circuitId==='sofa-loop',isSeason=()=>!!Season?.has(circuitId),isDesk=()=>isSeason()||isSofa()||circuitId==='desk-drift'||isBath()||isGarage()||isGarden()||isMarket(),isBreakfast=()=>!isBox()&&!isDesk();
let WORLD_W=Base.WORLD_W,WORLD_H=Base.WORLD_H,TRACK_LENGTH=Base.TRACK_LENGTH,LANE_HALF=Base.LANE_HALF,shortcutFrom=Base.shortcutFrom,shortcutTo=Base.shortcutTo,pickupSegments=Base.pickupSegments,shortcutSamples=Base.shortcutSamples,sectionNames=Base.sectionNames,sectionRanges=Base.sectionRanges;
const TTRBreakfastPickupPhases=Object.freeze([0.17,0.48,0.825]);
function TTRBreakfastPickupLayout(mode,r=null){
 if(mode==='online')return onlineSession?.breakfastPickupsV1===true?TTRBreakfastPickupPhases:null;
 if(mode==='trial')return !window.TTR_PAGELESS?TTRBreakfastPickupPhases:null;
 return !window.TTR_PAGELESS&&['race','elimination'].includes(mode)&&!r24Training&&!r28Cup&&!r?.careerV2&&!r?.certifiedCareer&&!r?.proof&&!r?.tutorial&&!r?.r28?.cup?TTRBreakfastPickupPhases:null;
}
const breakfastPoints=Array.from({length:520},(_,i)=>Base.trackPoint(i/520));
const trackPoint=p=>isDesk()?D.point(p):isBox()?B.point(p):Base.trackPoint(p),tangent=p=>isDesk()?D.tangent(p):isBox()?B.tangent(p):Base.tangent(p);
const nearestTrack=(p,unused)=>Base.nearestTrack(p,isDesk()?D.points:isBox()?B.points:breakfastPoints),nearestTrackWindow=(p,unused,a,w)=>Base.nearestTrackWindow(p,isDesk()?D.points:isBox()?B.points:breakfastPoints,a,w);
const nearestCourse=(p,unused)=>!isBreakfast()?{...nearestTrack(p),shortcut:false}:Base.nearestCourse(p,breakfastPoints);
const shortcutPoint=t=>isDesk()?D.shortcutPoint(t):isBox()?B.point(B.entry+(B.exit-B.entry)*t):Base.shortcutPoint(t),shortcutNearest=p=>isDesk()?D.shortcutNearest(p):isBox()?{...nearestTrack(p),distance:Infinity,t:0}:Base.shortcutNearest(p);
const edgeOfTable=c=>Base.edgeOfTable(c,WORLD_W,WORLD_H)||(circuitId==='desk-drift'&&!c.onBridge&&!(c.jump>0)&&!window.TTRR45Desk.fits(c)),bridgeLaneViolation=(...a)=>isBreakfast()&&Base.bridgeLaneViolation(...a);
const K={...Base,trackPoint,tangent,nearestTrack,nearestTrackWindow,nearestCourse,shortcutPoint,shortcutNearest,edgeOfTable,bridgeLaneViolation};
for(const k of ['WORLD_W','WORLD_H','TRACK_LENGTH','LANE_HALF','shortcutFrom','shortcutTo'])Object.defineProperty(K,k,{get:()=>({WORLD_W,WORLD_H,TRACK_LENGTH,LANE_HALF,shortcutFrom,shortcutTo})[k]});
const {clamp,mod,angleDiff,distance,junctionPhaseHop,phaseGap,circleRotatedRect,clawTarget,jamHit,profiles,pickupCount,rampEntryVisual,rampLaunch,resolveCarContacts,resolveCarObstacle,resolveBorderContact,stepDriveSpeed,pickupType,offTrackDynamics,wideCornerRecovery,spoonContactZone,insideTrackLoop,shortcutViolation,illegalRouteGain,mugBendGate,finishGateCrossing,finishLinePlane,stuckRecoveryStep,oilHit,clawPullStep,ttrCalibratedProfile}=K;
const {drawKnife,drawRamp}=window.TTRGameParts;
const {drawClawCable,drawClawShot,renderOil,renderEffect}=window.TTRGameEffectsVisuals;
const $=id=>document.getElementById(id);
const canvas=$('game'),g=canvas.getContext('2d',{alpha:false}),mini=$('mini'),mg=mini.getContext('2d');
let sw=0,sh=0,dpr=0,scale=1,camX=WORLD_W/2,camY=WORLD_H/2,world=null;
let elimCameraId=null,elimCameraProgress=0,elimFocusWeight=0,elimCandidateId=null,elimCandidateSince=0,renderDelta=1/60;
let elimGridCamera={x:WORLD_W/2,y:WORLD_H/2};
let race=null,lastRaceSettings=null,frameTime=performance.now(),clock=0,lastHint=0,hint='';
const SND=window.TTRSound;
let qualityMode='auto',perfEnabled=true;try{const q=localStorage.getItem('ttr_quality');if(['auto','high','balanced','low'].includes(q))qualityMode=q;perfEnabled=localStorage.getItem('ttr_perf')!=='0';}catch(_){}
function emptyPerf(){return {frames:0,elapsed:0,physics:0,render:0,steps:0,slow:0,maxFrameMs:0,slowFrames:[],slowFramesDropped:0,bins:[0,0,0,0,0,0]};}
let perfContext={},perfCars={},perfStats=emptyPerf(),perfTotal=emptyPerf(),perfReport='',perfLast=0,perfTouchAt=0,perfInputDelay=null,perfInputSamples=[],perfRecoveries=[],perfRecoveryDropped=0,perfLastAudio=0,perfAudioPlaying=null;
const perfHistory=window.TTRDiagnosticHistory.create((()=>{try{return localStorage;}catch(_){return null;}})());
if(typeof window.addEventListener==='function')window.addEventListener('storage',e=>{if(typeof e.key==='string'&&e.key.endsWith('::ttr_diagnostic_history_v1'))refreshPerfHistoryUI();});
const perfArchived=new WeakSet(),perfPodiumIds=new WeakMap();
window.TTRDiagnosticAuto?.configure(()=>!!race&&(!race.finished||race.podiumDiagnostic?.shown&&!race.podiumDiagnostic.dismissed));
window.addEventListener('ttr:podium-diagnostic',event=>{const session=event.detail?.race,id=session&&perfPodiumIds.get(session);if(id)try{perfHistory.annotatePodium(id,event.detail.diagnostic);window.TTRDiagnosticAuto?.annotate(id,event.detail.diagnostic);}catch(_){/* local diagnostics must never interrupt the podium */}});
const perfCareerRounds=new WeakMap();
function perfCareerInfo(session){
 if(!session)return null;
 const local=session.mode==='career'||!!session.careerV2||(session.proof&&session.proof.ticket?.kind!=='trial'&&!!session.proof.ticket?.event),remote=session.diagnosticCareer;
 if(!local&&!remote)return null;
 const event=session.careerV2||session.proof?.ticket?.event||remote||{};
 return {discipline:session.mode==='elimination'||session.r40Elimination||event.eventMode==='elimination'?'elimination':'race',eventIndex:Number.isInteger(event.index)?event.index:null,boss:!!(session.careerBoss||event.boss),certified:!!(session.proof||remote)};
}
function perfCareerRound(session){
 if(window.TTR_PAGELESS||!perfCareerInfo(session))return null;
 const e=session.elim||session.r40Elimination;if(!e||!Number.isInteger(e.round))return null;
 return {round:e.round,time:Number.isFinite(session.time)?+session.time.toFixed(3):null,roundTime:Number.isFinite(e.roundTime)?+e.roundTime.toFixed(3):null,winner:Number.isInteger(e.winner)?e.winner:null,points:Array.isArray(e.points)?e.points.slice():[],order:Array.isArray(e.lastRoundOrder||e.order)?(e.lastRoundOrder||e.order).slice():[],cars:session.cars.map(c=>({id:c.id,model:c.profile.id,cpu:c!==session.player,laps:c.lapsCompleted||0,done:!!c.done,finishTime:Number.isFinite(c.finishTime)?c.finishTime:null,respawns:c.shortcutRespawns||0,shortcutsEntered:c.shortcutEntered||0,shortcutsCompleted:c.shortcutCompleted||0,shortcutsFailed:c.shortcutFailed||0,pickups:c.pickupsCollected||0,turbo:c.items_turbo||0,oil:c.items_oil||0,claw:c.items_claw||0,lapTimes:(perfCars[c.id]?.lapDetails||[]).filter(l=>l.round===e.round).map(l=>l.time)}))};
}
function perfKeepCareerRound(session){const row=perfCareerRound(session);if(!row)return;const rounds=perfCareerRounds.get(session)||[];if(!rounds.some(x=>x.round===row.round)){rounds.push(row);perfCareerRounds.set(session,rounds);}}
function perfCareerRoundList(session){const rows=perfCareerRounds.get(session)||[],row=perfCareerRound(session);return row&&!rows.some(x=>x.round===row.round)?[...rows,row]:rows.slice();}
function perfArchiveCompleted(session){if(!session||window.TTR_PAGELESS||session.tutorial||(!session.finished&&session.mode!=='online'&&!perfCareerInfo(session))||!perfTotal.frames||perfArchived.has(session))return;try{const id=globalThis.crypto?.randomUUID?.()||('podium-'+Date.now()+'-'+Math.random().toString(36).slice(2));const report=perfSnapshot(session);report.podiumReportId=id;report.podiumDiagnostic=session.podiumDiagnostic??null;if(perfHistory.add(report)){perfPodiumIds.set(session,id);perfArchived.add(session);if(perfEnabled&&globalThis.crypto?.randomUUID)window.TTRDiagnosticAuto?.archive({...report,diagnosticRemote:session.mode==='online'},id);refreshPerfHistoryUI();}}catch(e){console.warn('Diagnostic archive failed',e);}}
function refreshPerfHistoryUI(){const el=$('ttrPerfHistoryStatus');if(!el)return;const st=perfHistory.status();el.textContent=`Report: ${st.count}/${st.limit}${st.trimmed?' · rimossi: '+st.trimmed:''}${st.persistent?'':' · solo memoria (salvataggio non disponibile)'}`;}
function recordPerf(bucket,raw,sim,draw,steps,detail=null){bucket.frames++;bucket.elapsed+=raw;bucket.physics+=sim;bucket.render+=draw;bucket.steps+=steps;const ms=raw*1000;bucket.maxFrameMs=Math.max(bucket.maxFrameMs,ms);if(ms>40)bucket.slow++;if(detail&&ms>35){if(bucket.slowFrames.length<160)bucket.slowFrames.push({ms:+ms.toFixed(2),simMs:+sim.toFixed(3),renderJsMs:+draw.toFixed(3),steps,...detail});else bucket.slowFramesDropped++;}bucket.bins[ms<=18?0:ms<=25?1:ms<=35?2:ms<=45?3:ms<=60?4:5]++;}
function summarizePerf(b){if(!b.frames)return null;const n=b.frames;return {frames:n,seconds:+b.elapsed.toFixed(2),fps:+(n/Math.max(.001,b.elapsed)).toFixed(2),simMs:+(b.physics/n).toFixed(3),renderJsMs:+(b.render/n).toFixed(3),simulationSteps:b.steps,framesOver40ms:b.slow,maxFrameMs:+b.maxFrameMs.toFixed(2),slowFrames:b.slowFrames,slowFramesDropped:b.slowFramesDropped,frameBins:{le18:b.bins[0],le25:b.bins[1],le35:b.bins[2],le45:b.bins[3],le60:b.bins[4],gt60:b.bins[5]}};}
function markPerfInput(){if(perfEnabled&&race&&!race.paused&&!race.finished&&race.countdown<=0&&!document.hidden&&innerWidth>=innerHeight&&!perfTouchAt)perfTouchAt=performance.now();}
function measurePerfInput(){if(!perfTouchAt)return;const delta=performance.now()-perfTouchAt;perfTouchAt=0;if(delta>=0&&delta<500){perfInputDelay=delta;if(perfInputSamples.length<4096)perfInputSamples.push(delta);}else perfInputDelay=null;}
function resetPerf(){perfCars={};perfStats=emptyPerf();perfTotal=emptyPerf();perfReport='';perfTouchAt=0;perfInputDelay=null;perfInputSamples=[];perfRecoveries=[];perfRecoveryDropped=0;}

// FIX8: diagnostics are collected silently; no in-race overlay.
// Diagnostics only: elimination resets the car state between rounds, not the report.
function perfSyncCounters(c,m,session=race){
 const round=session?.mode==='elimination'?session.elim.round:0;
 if(m._round!==round){if(m._round!==undefined)for(const k of Object.keys(m))if(k.startsWith('_last_'))m[k]=0;m._round=round;m._baseRespawns=m.respawns||0;m._basePasses=m.passAttempts||0;m._crossAt=null;m._crossRamp=m.ramps||0;m._crossRecovery=m.respawns||0;}
 m.respawns=(m._baseRespawns||0)+(c.shortcutRespawns||0);
 m.passAttempts=(m._basePasses||0)+(c.aiPassAttempts||0);
 if(c.lastPenaltyReason){m.lastPenalty=c.lastPenaltyReason;m.reason=c.lastPenaltyReason;}
 for(const k of ['aiOilEncounters','aiOilDetours','aiOilCautions','oilHits','pickupsCollected','items_turbo','items_oil','items_claw','rampBoosts','cupApexVisits','cupGraceFrames','environmentBallHits','environmentContacts','environmentShortcutAvoids','aiReverseStarts','aiReverseSuccess','aiReverseFailures','aiReverseAborted','deskClipHits','garageConeHits','gardenPebbleHits','gardenPotHits','gardenRockHits','gardenShardHits','sofaCableHits','sofaCrumbHits','sofaColaHits','sofaControllerHits','boxEntryRejected','aiPassSuccess','aiLinePlans','aiLineOffsetSum','aiLineLeftPlans','aiLineRightPlans','aiLineCenterPlans']){const v=c[k]||0,prev=m['_last_'+k]||0;m[k]=(m[k]||0)+(v>=prev?v-prev:v);m['_last_'+k]=v;}
 if(session?.mode!=='online'&&!session?.r40Network){const v=c.items_shield||0,prev=m._last_items_shield||0;m.items_shield=(m.items_shield||0)+(v>=prev?v-prev:v);m._last_items_shield=v;}
 if(session?.mode!=='online'&&!session?.r40Network&&session?.trackId==='box-di-biliardo'){const v=c.boxPasses||0,prev=m._last_boxPasses||0;m.boxPasses=(m.boxPasses||0)+(v>=prev?v-prev:v);m._last_boxPasses=v;}
 m.personality=c.aiPersonality||null;m.decisions=c.shortcutDecisionCount||0;m.attempts=c.shortcutAttemptCount||0;
 if(c.bathRibHits)m.bathRibHits=c.bathRibHits;
 if(c.bathGateStats)m.bathGate={...c.bathGateStats};
 if(c.bathBrushApproachStats){const a=c.bathBrushApproachStats;m.bathBrushApproach={samples:a.samples,minSpeed:+a.minSpeed.toFixed(1),meanSpeed:+(a.sumSpeed/a.samples).toFixed(1),meanTargetSpeed:+(a.sumDesired/a.samples).toFixed(1),slowSamples:a.slowSamples,oilSamples:a.oilSamples,trafficSamples:a.trafficSamples};}
 if(['desk-drift','bagno-sprint','garage-grid','giardino-mini-gp','market-rush','sofa-loop',...(Season?.ids||[])].includes(session?.trackId)){const names=['shortcutEntered','shortcutCompleted','shortcutFailed','towelJumps','marketCartJumps'];for(const k of names){const v=c[k]||0,prev=m['_last_'+k]||0;m[k]=(m[k]||0)+(v>=prev?v-prev:v);m['_last_'+k]=v;}}
}
function perfRecordLap(m){
 if(race.mode==='elimination'){
  const round=race.elim.round,now=race.time;
  (m.lineCrossings??=[]).push({round,time:+now.toFixed(3),roundTime:+race.elim.roundTime.toFixed(3),fullLap:m._crossAt!=null});
  if(m._crossAt!=null){const time=+(now-m._crossAt).toFixed(3);m.lapTimes.push(time);(m.lapDetails??=[]).push({round,time,ramps:m.ramps-m._crossRamp,respawns:m.respawns-m._crossRecovery});}
  m._crossAt=now;m._crossRamp=m.ramps;m._crossRecovery=m.respawns;return;
 }
 const lapTime=+(race.time-m.lapStart).toFixed(3);m.lapTimes.push(lapTime);const detail={time:lapTime,ramps:m.ramps-(m.lapRampStart||0),respawns:m.respawns-(m.lapRecoveryStart||0)};for(const k of ['shortcutEntered','shortcutCompleted','shortcutFailed','towelJumps'])if(k in m){detail[k]=m[k]-(m['_lap_'+k]||0);m['_lap_'+k]=m[k];}(m.lapDetails??=[]).push(detail);m.lapRampStart=m.ramps;m.lapRecoveryStart=m.respawns;m.lapStart=race.time;
}
function perfShortcutSpeed(c,m,dt){if(!isDesk()||!D)return;const branches=isGarden()||isSeason()?D.shortcuts:[{id:race.trackId,entry:D.entry,exit:D.exit}];const p=c.routeStableP??c.p;const delta=(a,b)=>((a-b+1.5)%1)-.5;for(const b of branches){if(!Number.isFinite(b.entry)||!Number.isFinite(b.exit))continue;const before=delta(p,b.entry),after=delta(p,b.exit),active=isSeason()?c.seasonBranch?.s.id===b.id:isGarden()?c.gardenBranch===b.id:!!(c.onBridge||c.deskBridge);const aiming=isSeason()?c.seasonAim===b.id:isGarden()?c.gardenAim===b.id:!!(c.deskTry||c.tryShortcut);const zone=active?'deck':before>=-.025&&before<0?(aiming?'approachChosen':'approachMain'):after>=0&&after<.015?'exitZone':null;if(!zone)continue;const z=((m.shortcutSpeed??={})[b.id]??={})[zone]??={samples:0,sum:0,min:Infinity,max:0,slowSamples:0};const v=Math.abs(c.speed);z.samples++;z.sum+=v;z.min=Math.min(z.min,v);z.max=Math.max(z.max,v);if(v<c.profile.max*.8)z.slowSamples++;}}
function perfPublicCar(m){const out=Object.fromEntries(Object.entries(m).filter(([k])=>!k.startsWith('_')));return {...out,...(m.shortcutSpeed?{shortcutSpeed:Object.fromEntries(Object.entries(m.shortcutSpeed).map(([id,zones])=>[id,Object.fromEntries(Object.entries(zones).map(([zone,z])=>[zone,{samples:z.samples,mean:+(z.sum/z.samples).toFixed(1),min:+z.min.toFixed(1),max:+z.max.toFixed(1),slowSamples:z.slowSamples}]))]))}:{}),...(m.gardenSurfaces?{gardenSurfaces:Object.fromEntries(Object.entries(m.gardenSurfaces).map(([k,v])=>[k,{seconds:+v.seconds.toFixed(2),average:+(v.sum/Math.max(v.seconds,.001)).toFixed(1),min:+v.min.toFixed(1),max:+v.max.toFixed(1)}]))}:{}),average:+(m.sum/Math.max(m.seconds,.001)).toFixed(1)};}
function perfEnvironmentSnapshot(session){const e=session?.seasonEvents;if(e)return {activations:e.activations||0,contacts:(e.contacts||0)+(e.active?.contacts||0),events:e.log.slice(),active:e.active?{kind:e.active.kind,bounces:e.active.bounces||0}:null};return window.TTREnvironmentEvents.snapshot(session?.environmentEvents);}
// Report the rendering camera, not the legacy 2D projection angle for native 3D.
function perfActualCameraAngle(session){
 if(session?.palco3d||session?.vista3D?.palco){const a=session?.vista3D?.palco?.cameraAngle??window.TTRPalco3D?._palco?.tele?.gradi;return Number.isFinite(a)?a:50;}
 const a=window.TTRCameraLab?.angle;return Number.isFinite(a)?a:null;
}
function perfSnapshot(session=race){if(session&&perfEnabled)for(const c of session.cars){const m=perfCars[c.id];if(m)perfSyncCounters(c,m,session);}const input=perfInputSamples.slice().sort((a,b)=>a-b);return {podiumDiagnostic:session?.podiumDiagnostic??null,startGrid:session?.startGridInfo??null,balanceRevision:session?.balanceV1?'r10-v1':'fis05',drivingLab:session?.drivingV2===true?'rc22-overdrive':'legacy',fixedCurbsV1:session?.fixedCurbsV1===true,curbEscapeV1:session?.curbEscapeV1===true,r22CurbsV1:session?.r22CurbsV1===true,r23GardenV1:session?.r23GardenV1===true,r23MarketV1:session?.r23MarketV1===true,r23CurbPoseV1:session?.r23CurbPoseV1===true,marketCartContactV1:session?.marketCartContactV1===true,r24CurbSpacingV1:session?.r24CurbSpacingV1===true,r24BilliardUniqueV1:session?.r24BilliardUniqueV1===true,sofaR19V1:session?.sofaR19V1===true,powerBalanceV1:session?.powerBalanceV1===true,clawRangeV2:session?.clawRangeV2===true,clawPassV1:session?.clawPassV1===true,multiPickupV1:session?.multiPickupV1===true,shieldV1:session?.shieldV1===true,clawChargesV1:session?.clawChargesV1===true,roadReturnV1:session?.roadReturnV1===true&&!session?.tutorial,vista3D:palcoReport(session),runtimeFault:session?session.runtimeFault??null:perfContext.runtimeFault??null,completed:session?.finished??perfContext.completed??false,diagnosticCoverage:(session?.mode??perfContext.mode)==='online'||perfContext.coverage===false||!perfTotal.frames?'partial':'full',playerId:session?.player?.id??perfContext.playerId??0,build:(document.querySelector('meta[name="ttr-build"]')?.content||"FIX24")+" · camera"+(perfActualCameraAngle(session)??"?"),cameraAngle:perfActualCameraAngle(session),touchControls:typeof ttrTouchPrefs==='function'?ttrTouchPrefs():null,steering:ttrSteerReport(session),vehicleArt:session?(window.TTRArt70?.stats?.()??null):perfContext.vehicleArt??null,propArt:window.TTRPropArt?.stats?.()??null,collisionCount:session?.collisionCount??perfContext.collisionCount??null,collisionCountMeaning:"pair contacts per simulation step, not unique crashes",vehicleCollisionSummary:session?.vehicleCollisionSummary??perfContext.vehicleCollisionSummary??null,vehicleFootprints:session?.cars?.map(c=>({id:c.id,model:c.profile.id,width:c.width,length:c.length,mass:c.profile.mass,inertia:+Base.bodyInertia(c).toFixed(2),propImpulseCount:c.propImpulseCount||0,maxPropDeltaV:+(c.maxPropDeltaV||0).toFixed(2)}))??perfContext.vehicleFootprints??null,finalClassification:session?.finalClassification??null,htmlBuild:document.querySelector('meta[name="ttr-build"]')?.content??null,quality:perfContext.quality??qualityMode,metrics:perfReport,wholeRace:summarizePerf(perfTotal),inputLatency:{kind:(session?.mode??perfContext.mode)==='online'?'input-to-render-step':'input-to-local-simulation',samples:input.length,medianMs:input.length?+input[Math.floor(input.length/2)].toFixed(2):null,p95Ms:input.length?+input[Math.ceil(input.length*.95)-1].toFixed(2):null},environmentEvents:Season?.has(session?.trackId)?(session.seasonEvents?{activations:session.seasonEvents.activations,contacts:session.seasonEvents.contacts+(session.seasonEvents.active?.contacts||0),events:session.seasonEvents.log}:null):session?.trackId==='market-rush'?(session.marketEvents||[]).map(e=>({id:e.id,kind:e.kind,hits:e.hits||0,serial:e.serial,active:e.active,broken:e.broken})):session?perfEnvironmentSnapshot(session):perfContext.environmentEvents??null,pickupEvents:session?.pickupEvents??[],deskPowerV1:!!session?.deskPowerV1,deskPickupCoverage:session?.deskPickupCoverage??(session?.pickupCoverage?Object.entries(session.pickupCoverage).map(([k,counts])=>{const [round,lap]=k.split(':').map(Number);return {round,lap,counts,unique:counts.filter(n=>n>0).length,participants:session.cars.length};}):null),deskApproach:session?.deskApproach??null,recoveries:session?.recoveryHistory??perfRecoveries,recoveriesDropped:session?.recoveryHistoryDropped??perfRecoveryDropped,cars:Object.values(perfCars).map(perfPublicCar),trackId:session?.trackId??perfContext.trackId,career:perfCareerInfo(session),careerRounds:session&&perfCareerInfo(session)?perfCareerRoundList(session):[],raceDiscipline:perfCareerInfo(session)?.discipline??session?.mode??perfContext.mode,raceMode:perfCareerInfo(session)?'career':session?.mode??perfContext.mode,serverAuthority:session?.serverAuthority??perfContext.serverAuthority??null,serverTick:session?.serverTick??perfContext.serverTick??null,network:session?.mode==='online'?(session.networkFinal||onlineReport()):perfContext.mode==='online'?onlineLastReport:null,eliminationEvents:session?.elim?.events??perfContext.eliminationEvents??[],eliminationEventsDropped:session?.elim?.eventsDropped??perfContext.eliminationEventsDropped??0,bridgeEvents:session?.bridgeEvents??perfContext.bridgeEvents??[],bridgeEventsDropped:session?.bridgeEventsDropped??perfContext.bridgeEventsDropped??0,difficulty:session?.aiFactor??perfContext.difficulty,difficultyLabel:((session?.aiFactor??perfContext.difficulty)??1)<.95?'EASY':((session?.aiFactor??perfContext.difficulty)??1)<1.1?'MEDIUM':'HARD'};}
function perfAnomalies(snapshot){
 const {build,htmlBuild,trackId,raceMode,difficulty,wholeRace,inputLatency,recoveriesDropped}=snapshot;
 const events=snapshot.recoveries||[],counts={};for(const e of events)counts[e.reason]=(counts[e.reason]||0)+1;
 // Every recovery is represented; detailed trajectories are retained in the full JSON file.
 return {build,htmlBuild,trackId,raceMode,raceDiscipline:snapshot.raceDiscipline??raceMode,career:snapshot.career??null,difficulty,wholeRace,inputLatency,recoveriesDropped,counts,
  cars:(snapshot.cars||[]).map(({id,model,respawns,lastPenalty,lapTimes,shortcutEntered,shortcutCompleted,shortcutFailed,towelJumps})=>({id,model,respawns,lastPenalty,lapTimes,shortcutEntered,shortcutCompleted,shortcutFailed,towelJumps})),
  columns:['car','reason','time','lap','round','x','y','phase','stablePhase','lastNear','lastDistance','decision'],
  recoveries:events.map(({car,reason,time,lap,round,x,y,phase,stablePhase,decision,trajectory})=>{const t=trajectory?.at(-1),r=v=>Number.isFinite(v)?+v.toFixed(5):null;return [car,reason,r(time),lap,round,r(x),r(y),r(phase),r(stablePhase),r(t?.near),r(t?.d),typeof decision==='string'?decision:decision?.kind??t?.decision??null];}),
  note:'Sintesi compatta: ogni riga segue columns; traiettorie complete nel report JSON.'};
}
async function perfExportJSON(){
 if(race?.finished)perfArchiveCompleted(race);const button=$('ttrPerfExport'),snap=perfHistory.snapshot();if(!snap.races.length){button.textContent='Nessuna gara salvata';return;}return perfShareJSON(snap,'TTR_storico_'+new Date().toISOString().replace(/[:.]/g,'-')+'.json',button,'Esporta tutte le gare');
}
async function perfShareJSON(snap,name,button,label){
 const data=JSON.stringify(snap,null,2),blob=new Blob([data],{type:'application/json'});
 if(typeof File==='function'&&navigator.share&&navigator.canShare){try{const file=new File([blob],name,{type:'application/json'});if(navigator.canShare({files:[file]})){await navigator.share({files:[file]});if(button)button.textContent=label;return;}}catch(e){if(e?.name==='AbortError')return;}}
 const url=URL.createObjectURL(blob),link=document.createElement('a');link.href=url;link.download=name;document.body.appendChild(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);
 if(button)button.textContent=label;
}
async function perfCopyAnomalies(){const report=JSON.stringify(perfAnomalies(perfSnapshot()));try{await navigator.clipboard.writeText(report);$('ttrPerfAnomalies').textContent='Anomalie copiate';}catch(_){window.prompt('Copia anomalie',report);}}
window.TTRPerformance={snapshot:()=>perfSnapshot(),anomalies:()=>perfAnomalies(perfSnapshot()),history:()=>perfHistory.snapshot()};
const points=breakfastPoints.slice();
const controls={left:false,right:false,brake:false};

// TTR Online Beta: server owns race simulation; clients send controls only.
// The organizer has lobby privileges, not physics authority.
const ONLINE_BETA_URL=window.TTRR22Config?.url||"";
let onlineJoinRequest=null,onlineLobbyPending=false,onlineHandshakeTimer=null,onlineInputSeq=0,onlineEnvironmentSupported=false,onlinePendingSnapshot=null;
let onlineSolo=false; // the server lets one pilot start a private race against the CPU
let onlineSocket=null,onlineSession=null,onlineRemoteInputs={},onlineLatest=null,onlineLastSend=0,onlineLastSnapshot=0,onlineFinishDeadline=0;
// v0.13.6.37: client-side VISUAL prediction and timestamped snapshot interpolation.
// Authoritative results, collision, pickups, lap count and respawn are server-owned.
// Requires the full-authoritative-153 capability on /ws-beta.
const TTR_NET={inputIntervalMs:50,steerIntervalMs:40,snapshotIntervalMs:50};
const Net=window.TTROnlineNet;
let onlineTimeline=Net.timeline(),onlineInputHistory=[],onlineResumeTimer=null,onlineResumeUntil=0,onlineLastReport=null;
let onlineLastInputSignature='',onlineNetStats={},onlineLastMessage=0,onlineResumeMs=45000,onlineLastServerRelease=null;
const ONLINE_TRACKS=Object.freeze(["colazione-turbo", "box-di-biliardo", "desk-drift", "bagno-sprint", "garage-grid", "giardino-mini-gp", "market-rush", "sofa-loop", "playroom-panic", "laundry-slide", "terrazza-veloce", "lab-finale"]);
function onlineCompatible(d){return d.features?.includes('registered_accounts_v1')&&d.gameplaySync==='R45-DRIVING-C6'&&d.gameplayRevision==='R45-DRIVING-C6'&&d.protocol==='ttr-r45-1'&&d.authority==='server'&&Array.isArray(d.roster)&&d.roster.length>=20&&d.roster.length<=profiles.length&&d.roster.every((p,i)=>p.id===profiles[i].id)&&ONLINE_TRACKS.every(t=>d.tracks?.includes(t));}
let onlineItemSeq=0,onlineItemPending=null;
function onlineResetSmooth(){onlineItemSeq=0;onlineItemPending=null;onlineLastInputSignature='';onlineTimeline=Net.timeline();onlineInputHistory=[];onlineNetStats={snapshots:0,lastArrival:0,arrivalGapMs:null,jitterMs:null,maxCorrection:0,corrections:[],remoteCorrections:[],visualOverlapFrames:0,maxVisualOverlap:0,visualResidualFrames:0,maxVisualResidual:0,contactEvents:0,lastContactSeq:0,serverContacts:null,audioContactCues:0,gaps:[],acks:[],rtts:[],pingSamples:[],pingTimeouts:0,disconnects:[],reconnects:0,teleports:0,inputs:0,server:null,firstTick:null,firstAt:null,lastTick:null,lastAck:null,staleFrames:0,predictionHeldFrames:0,events:[],eventCounts:{},eventDrops:0,eventAt:{},holds:{remote:false,local:false},visualRates:[],lastVisual:null,frameCount:0,frameElapsedMs:0,frameOver40:0,frameMaxMs:0,correctionNear:[],correctionFar:[],lastSnapshotGapMaxMs:0};}
onlineResetSmooth();
function onlineTrace(kind,detail={},cooldown=0){const n=onlineNetStats,now=performance.now();if(!n.events)return; if(cooldown&&now-(n.eventAt[kind]??-Infinity)<cooldown)return;n.eventAt[kind]=now;n.eventCounts[kind]=(n.eventCounts[kind]||0)+1;const entry={kind,ms:n.firstAt==null?null:Math.round(now-n.firstAt),raceTime:+(race?.time||0).toFixed(3),tick:race?.serverTick??null,...detail};if(n.events.length>=1600){n.events.shift();n.eventDrops++;}n.events.push(entry);}
function onlineHold(kind,active,detail){const n=onlineNetStats;if(n.holds[kind]===active)return;n.holds[kind]=active;onlineTrace(kind+(active?'Start':'End'),detail);}
// Local diagnostic only: separate startup/round countdown and racing arrival gaps, without changing playback.
function onlineGapSample(n,state,gap){
 const phase=Number.isFinite(state.time)&&state.time>0&&!(state.countdown>0)?'race':'startup';
 const stats=(n.gapsByPhase??={})[phase]??={samples:[],count:0,maxMs:0,over90Ms:0,over150Ms:0};
 Net.append(stats.samples,gap);stats.count++;stats.maxMs=Math.max(stats.maxMs,gap);if(gap>90)stats.over90Ms++;if(gap>150)stats.over150Ms++;
 return phase;
}
function onlineGapSummary(n){return Object.fromEntries(Object.entries(n.gapsByPhase||{}).map(([phase,x])=>[phase,{count:x.count,p95Ms:Net.quantile(x.samples,.95),maxMs:x.maxMs,over90Ms:x.over90Ms,over150Ms:x.over150Ms}]));}
function onlinePilotSlots(session){const grid=session?.grid||session?.members;if(!Array.isArray(grid))return null;return {localSlot:session.slot??null,humanSlots:grid.flatMap((m,i)=>m?[i]:[]),cpuSlots:grid.flatMap((m,i)=>m?[]:[i])};}
function onlineReport(){const n=onlineNetStats,t=onlineTimeline,span=n.firstAt==null?0:(n.lastArrival-n.firstAt)/1000;return {rttMinMs:n.rtts.length?Math.min(...n.rtts):null,rttMaxMs:n.rtts.length?Math.max(...n.rtts):null,rttMeanMs:n.rtts.length?n.rtts.reduce((a,b)=>a+b,0)/n.rtts.length:null,serverRelease:onlineLastServerRelease,protocol:"ttr-r45-1",startupReady:onlineSession?.startupReady??null,pilotSlots:onlinePilotSlots(onlineSession),arrivalGapsByPhase:onlineGapSummary(n),pingSamples:(n.pingSamples||[]).slice(),pingTimeouts:n.pingTimeouts||0,rttMs:onlineRttMs,rttP95Ms:Net.quantile(n.rtts,.95),snapshots:n.snapshots,snapshotHz:span>0?+(Math.max(0,n.snapshots-1)/span).toFixed(2):null,serverTickHz:span>0?+((n.lastTick-n.firstTick)/span).toFixed(2):null,arrivalGapP95Ms:Net.quantile(n.gaps,.95),arrivalGapMaxMs:n.lastSnapshotGapMaxMs,onlineFrameCount:n.frameCount,onlineFps:n.frameElapsedMs>0?+(1000*n.frameCount/n.frameElapsedMs).toFixed(2):null,onlineFramesOver40Ms:n.frameOver40,onlineFrameMaxMs:n.frameMaxMs,nearCorrectionP95:Net.quantile(n.correctionNear,.95),farCorrectionP95:Net.quantile(n.correctionFar,.95),nearCorrectionSamples:n.correctionNear.length,farCorrectionSamples:n.correctionFar.length,jitterMs:t.jitter,bufferMs:t.delay,bufferPeakMs:t.delayPeak,presentationLagP95Ms:Net.quantile(t.lagSamples,.95),presentationLagMaxMs:t.maxPresentationLagMs,interpolationReserveP05Ms:Net.quantile(t.reserveSamples,.05),playbackRecoveryFrames:t.recoveryFrames,lateGaps:t.gaps,duplicateTicks:t.duplicates,maxCorrection:n.maxCorrection,correctionP95:Net.quantile(n.corrections,.95),inputAckP95Ms:Net.quantile(n.acks,.95),inputAcks:n.acks.length,inputs:n.inputs,lastAck:n.lastAck,teleports:n.teleports,staleFrames:n.staleFrames,bufferUnderrunFrames:t.underruns,bufferHeldFrames:t.heldFrames,localHeldFrames:t.localHeldFrames,predictionHeldFrames:n.predictionHeldFrames,visualSpeedRatioP95:Net.quantile(n.visualRates,.95),timelineEvents:n.events.slice(),timelineEventCounts:{...n.eventCounts},timelineEventsDropped:n.eventDrops,viewport:window.TTRImmersive?.info()??null,remoteCorrectionP95:Net.quantile(n.remoteCorrections,.95),remoteCorrectionSamples:n.remoteCorrections.length,visualOverlapFrames:n.visualOverlapFrames,maxVisualOverlap:n.maxVisualOverlap,visualResidualFrames:n.visualResidualFrames,maxVisualResidual:n.maxVisualResidual,contactEvents:n.contactEvents,serverContacts:n.serverContacts,audioContactCues:n.audioContactCues,remoteAudioCues:n.remoteAudioCues||0,audio:SND.status?.()??null,disconnects:n.disconnects.slice(),reconnects:n.reconnects,server:n.server,binaryFrames:n.binaryFrames||0,jsonFrames:n.jsonFrames||0,wireRevision:'R22E-E3',gameplaySync:'R44-GAMEPLAY-UNIFICATION',renderLocalHolds:n.renderLocalHolds||0,inputBackpressure:n.inputBackpressure||0,resyncs:n.resyncs||0,yawErrorP95:Net.quantile(n.yawErrors||[],.95),yawRateP95:Net.quantile(n.yawRates||[],.95),predictionSwitches:n.predictionSwitches||0};}
function onlinePreserveReport(){if(race?.mode==='online'){race.networkFinal=onlineSocket||!race.networkFinal?onlineReport():race.networkFinal;race.serverAuthority=!!race.serverAuthority;onlineLastReport=race.networkFinal;}}
// Independent application RTT over WebSocket, measured client->Render->client.
// Not an estimate of host simulation latency. Missing replies remain unknown, never 0 ms.
let onlineRttMs=null,onlinePingSeq=0,onlinePingPending=null,onlineNextPing=0,onlinePingSupported=false;
let r44PeerQuality=new Map();
function r44Quality(el,ms,jitter=null){const q=Number.isFinite(ms)&&ms>=0?(ms>130||jitter>45?1:ms>75||jitter>22?2:3):0;el.className='r44-quality';el.dataset.quality=['waiting','poor','medium','good'][q];const labels={it:['—','SCARSA','MEDIA','BUONA'],en:['—','POOR','FAIR','GOOD'],es:['—','BAJA','MEDIA','BUENA'],de:['—','SCHLECHT','MITTEL','GUT'],fr:['—','FAIBLE','MOYENNE','BONNE'],pt:['—','FRACA','MÉDIA','BOA']}[window.TTRI18N.getLang()]||['—','SCARSA','MEDIA','BUONA'];el.replaceChildren();const bars=document.createElement('span');bars.className='r44-bars';bars.setAttribute('aria-hidden','true');for(let i=0;i<3;i++){const b=document.createElement('i');if(i<q)b.className='on';bars.append(b);}el.append(bars,document.createTextNode(q?`${Math.round(ms)} ms · ${labels[q]}`:'—'));el.setAttribute('aria-label',q?labels[q]+' '+Math.round(ms)+' ms':labels[0]);}
function r44PaintQuality(){const modal=$('onlineModal');if(!modal)return;let own=$('r44OwnQuality');if(!own){own=document.createElement('span');own.id='r44OwnQuality';modal.querySelector('.online-head h2')?.after(own);}r44Quality(own,onlineRttMs,onlineTimeline?.jitter);for(const node of modal.querySelectorAll('[data-r44-peer]')){const slot=Number(node.dataset.r44Peer),m=onlineSession?.members?.[slot];const remote=r44PeerQuality.get(slot);const local=slot===onlineSession?.slot;const live=m?.connected!==false;const fresh=remote&&Date.now()-remote.at<12000;r44Quality(node,live?(local?onlineRttMs:fresh?remote.ms:null):null,local?onlineTimeline?.jitter:fresh?remote.jitter:null);}}
function onlineRttDisplay(){r44PaintQuality();
 const label=$('onlineLatency');if(!label)return;
 label.textContent=onlineRttMs==null?'RTT — ms':`RTT ${Math.round(onlineRttMs)} ms`;
 label.dataset.quality=onlineRttMs==null?'waiting':onlineRttMs<90?'good':onlineRttMs<180?'high':'poor';
}
function onlinePingTick(now){
 if(!onlinePingSupported||!onlineSocket||onlineSocket.readyState!==WebSocket.OPEN)return;
 if(Date.now()-onlineLastMessage>15000){onlineSocket.close();return;}
 if(onlinePingPending&&now-onlinePingPending.sent>6000){onlineNetStats.pingTimeouts=(onlineNetStats.pingTimeouts||0)+1;onlinePingPending=null;onlineRttMs=null;onlineRttDisplay();}
 if(now<onlineNextPing||onlinePingPending)return;
 const seq=++onlinePingSeq,sent=performance.now();onlinePingPending={seq,sent,clientWritableBytes:onlineSocket.bufferedAmount||0};onlineNextPing=now+3000;
 onlineSend({type:'ping',seq,quality:true,diagnostic:true});
}
const onlineCarNames=profiles.map(p=>p.name);
// Private rooms: the server picks a different car for every slot without a driver. Elsewhere the old rule stays (slot number).
const onlineCpuCars=d=>Array.isArray(d.cpuCars)&&d.cpuCars.length<=8&&d.cpuCars.every(c=>c===null||Number.isInteger(c)&&c>=0&&c<profiles.length)?d.cpuCars:null;
let onlineRetryTimer=null,onlineDeadline=0,onlineAckTimer=null,onlineOutstanding=null;
function onlineClearAttempt(){clearTimeout(onlineRetryTimer);clearTimeout(onlineAckTimer);onlineRetryTimer=onlineAckTimer=null;onlineOutstanding=null;onlineDeadline=0;}
function onlineStatus(text){const el=$('onlineStatus');if(el)el.textContent=window.TTRI18N.ui(String(text));}
function onlineSend(obj){obj.ruleset='R45-DRIVING-C6';const socket=onlineSocket;if(socket?.readyState!==WebSocket.OPEN)return;if(socket.localLicense){socket.send(JSON.stringify(obj));return;}
 if(['create','join','find_public','queue_public','find_elimination','find_event','career_start'].includes(obj.type)){
  const cloud=window.TTRR31Cloud.create({url:window.TTR_R31_CONFIG?.url,store:localStorage});const pending=onlineOutstanding===obj;
  cloud.call('race/ticket').then(v=>{if(socket!==onlineSocket||socket.readyState!==WebSocket.OPEN||(pending&&onlineOutstanding!==obj))return;if(!/^[A-Za-z0-9_-]{43}$/.test(v?.ticket))throw Error('Ticket non valido');const {name,...request}=obj;socket.send(JSON.stringify({...request,ticket:v.ticket}));}).catch(e=>{if(socket!==onlineSocket)return;onlineClearAttempt();onlineLobbyPending=false;onlineJoinRequest=null;onlineRefreshRoom();onlineStatus(e.message||'Account online richiesto.');});return;
 }socket.send(JSON.stringify(obj));}
function onlineCloseConnection(){window.TTRPalco3D?.cancelPrecache?.();
 r45QaLoan=[];r45ApplyOwnership([...r45Owned]);
 r40Feature=false;r40RankFeature=false;r40Clear();
 r35Feature=false;r35Event=null;r35EventSlot=null;r38Rewards=false;r38Busy=false;r38Generation++;r38Reward=null;
 r34Ranked?.reset();r34Match=null;r34Rating=null;
 window.TTRR24Live?.clear();
 onlinePreserveReport();clearTimeout(onlineResumeTimer);onlineResumeTimer=null;onlineResumeUntil=0;const sock=onlineSocket;onlineSocket=null;onlineSession=null;onlineLatest=null;onlineRemoteInputs={};
 clearTimeout(onlineHandshakeTimer);onlineHandshakeTimer=null;onlineLobbyPending=false;onlineClearAttempt();
 onlinePingPending=null;onlineRttMs=null;onlineNextPing=0;onlinePingSupported=false;onlineEnvironmentSupported=false;r44PeerQuality.clear();onlinePendingSnapshot=null;onlineJoinRequest=null;onlineRttDisplay();onlineResetSmooth();
 if(sock){if(sock.readyState===WebSocket.OPEN)try{sock.send(JSON.stringify({type:'leave',ruleset:'R45-DRIVING-C6'}))}catch(e){};sock.onclose=null;sock.onmessage=null;sock.onerror=null;sock.onopen=null;sock.close();}
 $('onlineGameTag').style.display='none';$('onlineGameTag').classList.remove('reconnecting');
}
let rc39uiAudioPending=false,rc39uiAudioRequest=0;
function rc39uiLobbyMusic(force=false){const modal=$('onlineModal');if(!modal||modal.hidden||rc39uiAudioPending&&!force||SND.getSettings().muted)return;const request=++rc39uiAudioRequest;rc39uiAudioPending=true;SND.unlock().then(ok=>{if(request!==rc39uiAudioRequest||!ok||modal.hidden||SND.getSettings().muted)return;try{if(window.TTRR44Embedded?.active())parent.TTRR44Audio?.pause();}catch(_){}SND.fadeMusic?.(1);SND.music('onlineLobby');}).catch(()=>{}).finally(()=>{if(request===rc39uiAudioRequest)rc39uiAudioPending=false;});}
for(const type of ['pointerdown','touchend','click','keydown'])document.addEventListener(type,()=>{if(!$('onlineModal')?.hidden)rc39uiLobbyMusic(true);},true);
function onlineOpenPanel(connect=true){

 $('onlineModal').hidden=false;rc39uiLobbyMusic();
 // Retire obsolete manual server preferences; never use them for connection.
 try{localStorage.removeItem('ttr_online_beta_server');}catch(_){}
 $('onlineName').value=localStorage.getItem('ttr_online_name')||'';
 onlinePickCar(selectedCar);if(!onlineSession){r45ApplyOwnership(null);r45RefreshOwnership();}
 onlineRefreshRoom();
 if(connect&&!onlineSession)onlineEnsureConnection();
}
const onlineCarNotice={it:'Campanella e Cava Max per ora corrono solo nelle stanze private.',en:'For now Campanella and Cava Max race only in private rooms.',es:'Por ahora Campanella y Cava Max solo corren en salas privadas.',
 de:'Campanella und Cava Max fahren vorerst nur in privaten Räumen.',fr:'Pour l’instant, Campanella et Cava Max ne courent qu’en salon privé.',pt:'Por agora, Campanella e Cava Max só correm em salas privadas.'};
function onlinePickCar(index){const sel=$('onlineCar'),there=[...sel.options].some(o=>Number(o.value)===index);onlineWished=there?index:null;sel.value=there?String(index):'0';if(!there&&index>=20)setTimeout(()=>onlineStatus(onlineCarNotice[I18N.getLang?.()]||onlineCarNotice.it),0);return there;}
function onlineRefreshCapacity(){const r=onlineSession,value=Number($('onlineCapacity').value);for(const b of $('onlineCapacityButtons').querySelectorAll('button')){const n=Number(b.dataset.capacity);b.disabled=$('onlineCapacity').disabled||!!r?.members.some(m=>m&&m.slot>=n);b.setAttribute('aria-pressed',String(n===value));}}
function onlineChooseCapacity(n){if(![2,4,6,8].includes(n)||$('onlineCapacity').disabled)return;const r=onlineSession;if(r){if(!r.organizer||r.started||r.members.some(m=>m&&m.slot>=n))return;onlineSend({type:'capacity',capacity:n});}else{$('onlineCapacity').value=String(n);onlineRefreshCapacity();}}
// FIX14: keep select values as protocol state, use game-owned option dialogs for touch and keyboard.
function onlineSyncSelectors(){for(const id of ['onlineTrack','onlineCar']){const sel=$(id),btn=$(id+'Arcade');if(!sel||!btn)continue;btn.textContent=sel.selectedOptions[0]?.textContent||'—';btn.disabled=sel.disabled;}}
function onlineCloseChoices(){const layer=$('onlineChoiceLayer');if(layer)layer.remove();}
let r45Owned=new Set(['scatto','tuono','polvere','turbovan']), r45QaLoan=[], onlineWished=null; // the car chosen in the garage: whether it can race is known only once the server has answered
 function r45ApplyOwnership(ids){r45Owned=new Set(Array.isArray(ids)?ids:['scatto','tuono','polvere','turbovan']);const sel=$('onlineCar');if(!sel)return;for(const opt of sel.options)opt.disabled=!r45Owned.has(profiles[Number(opt.value)]?.id)&&!r45QaLoan.includes(profiles[Number(opt.value)]?.id);const wished=onlineSession?null:[...sel.options].find(o=>Number(o.value)===onlineWished&&!o.disabled);if(wished)sel.value=wished.value;else if(!onlineSession&&sel.selectedOptions[0]?.disabled){const first=[...sel.options].find(o=>!o.disabled);if(first)sel.value=first.value;}onlineSyncSelectors();}
 function r45RefreshOwnership(){const cloud=window.TTRR31Cloud.create({url:window.TTR_R31_CONFIG?.url,store:localStorage});cloud.call('profile').then(p=>{if(!onlineSession)r45ApplyOwnership(p.unlockedCars);}).catch(()=>{if(!onlineSession)r45ApplyOwnership(null);});}
 // RC3: locked cars use the outline padlock of the other screens instead of the system emoji.
 const ONLINE_LOCK_ICON='<svg class="ttr-ui-lock" viewBox="0 0 24 24" fill="none" stroke="currentColor"'+
  ' stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">'+
  '<rect x="5" y="10" width="14" height="11" rx="1"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 4v3"/></svg>';
 function onlineOpenChoices(sel,trigger,title){
 if(sel.disabled)return;onlineCloseChoices();const layer=document.createElement('div');layer.id='onlineChoiceLayer';layer.className='ttr-online-choice-layer';layer.setAttribute('role','dialog');layer.setAttribute('aria-modal','true');layer.setAttribute('aria-label',title);
 const box=document.createElement('div');box.className='ttr-online-choice-box';const h=document.createElement('h3');h.textContent=title;box.append(h);const cars=sel.id==='onlineCar',grid=document.createElement('div');grid.className='ttr-online-choice-grid'+(cars?' cars':'');const close=()=>{layer.remove();trigger.focus();};const x=document.createElement('button');x.type='button';x.className='ttr-online-choice-close';x.textContent='×';x.setAttribute('aria-label','Chiudi');x.onclick=close;box.append(x);
 const opts=[...sel.options];const add=opt=>{const b=document.createElement('button');b.type='button';b.dataset.value=opt.value;b.disabled=opt.disabled;b.setAttribute('aria-pressed',String(opt.value===sel.value));if(cars){const car=profiles[Number(opt.value)]?.id;if(car){const img=document.createElement('img');img.className='r44-online-car-thumb';img.dataset.vehicle=car;img.alt='';img.setAttribute('aria-hidden','true');const fallback='assets/vehicles-r15/'+encodeURIComponent(car)+'_preview.png';img.onerror=()=>{if(img.getAttribute('src')!==fallback){img.src=fallback;}else{img.onerror=null;img.hidden=true;}};img.src=window.TTRVehicleThumbnail?.(car)||fallback;b.append(img);}}if(cars){const label=document.createElement('span');label.textContent=opt.textContent;if(opt.disabled)label.insertAdjacentHTML('beforeend',' '+ONLINE_LOCK_ICON);b.append(label);}else{const c=TTRCircuitCatalog.find(t=>t.id===opt.value);if(c&&c.ready&&!opt.disabled){const map=document.createElement('canvas');map.width=180;map.height=102;map.className='r24-track-thumb';map.setAttribute('aria-hidden','true');b.append(map);try{TTRDrawSelectedTrack(map,c,false,true,'online');}catch(_){map.hidden=true;}}const label=document.createElement('span');label.textContent=opt.textContent;b.append(label);}b.onclick=()=>{if(!sel.disabled&&!opt.disabled&&sel.value!==opt.value){sel.value=opt.value;sel.dispatchEvent(new Event('change',{bubbles:true}));onlineSyncSelectors();}close();};grid.append(b);};
 if(cars){box.classList.add('r44-car-picker');const lang=I18N.getLang?.()||'it',words=({it:['Set precedente','Set successivo','Seleziona vettura'],en:['Previous set','Next set','Choose vehicle'],es:['Set anterior','Set siguiente','Elegir coche'],de:['Vorheriges Set','Nächstes Set','Fahrzeug wählen'],fr:['Set précédent','Set suivant','Choisir voiture'],pt:['Set anterior','Próximo set','Escolher veículo']})[lang]||['Previous set','Next set','Choose vehicle'];h.textContent=words[2];layer.setAttribute('aria-label',words[2]);
 const pages=garagePacks().map(pack=>pack.map(i=>opts.find(o=>Number(o.value)===i)).filter(Boolean));const known=new Set(pages.flat());const extra=opts.filter(o=>!known.has(o));for(let i=0;i<extra.length;i+=4)pages.push(extra.slice(i,i+4));let page=Math.max(0,pages.findIndex(p=>p.some(o=>o.value===sel.value)));const nav=document.createElement('div');nav.className='r44-car-page-nav';const prev=document.createElement('button'),next=document.createElement('button'),status=document.createElement('span');prev.type=next.type='button';prev.textContent='❮';next.textContent='❯';prev.setAttribute('aria-label',words[0]);next.setAttribute('aria-label',words[1]);status.setAttribute('aria-live','polite');nav.append(prev,status,next);box.append(nav,grid);
 const render=()=>{grid.replaceChildren();for(const opt of pages[page]||[])add(opt);status.textContent=garagePackName(page)+' · '+(page+1)+'/'+pages.length;prev.disabled=page===0;next.disabled=page>=pages.length-1;};const turn=d=>{const n=page+d;if(n<0||n>=pages.length)return;page=n;render();(grid.querySelector('[aria-pressed=true]:not(:disabled)')||grid.querySelector('button:not(:disabled)')||x).focus({preventScroll:true});};prev.onclick=()=>turn(-1);next.onclick=()=>turn(1);
 let touch=null,suppress=0;grid.addEventListener('touchstart',e=>{touch=e.touches.length===1?[e.touches[0].clientX,e.touches[0].clientY]:null;},{passive:true});grid.addEventListener('touchcancel',()=>{touch=null;},{passive:true});grid.addEventListener('touchend',e=>{if(!touch)return;const t=e.changedTouches[0],dx=t.clientX-touch[0],dy=t.clientY-touch[1];touch=null;if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.5){suppress=Date.now()+450;if(e.cancelable)e.preventDefault();turn(dx<0?1:-1);}},{passive:false});grid.addEventListener('click',e=>{if(Date.now()<suppress){e.preventDefault();e.stopImmediatePropagation();}},true);layer.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();turn(e.key==='ArrowLeft'?-1:1);}});render();
 }else{box.append(grid);for(const opt of opts)add(opt);}
 layer.append(box);$('onlineModal').append(layer);layer.onclick=e=>{if(e.target===layer)close();};layer.onkeydown=e=>{if(e.key==='Escape'){e.preventDefault();e.stopPropagation();close();}else if(e.key==='Tab'){const bs=[...box.querySelectorAll('button:not(:disabled)')],i=bs.indexOf(document.activeElement);e.preventDefault();bs[(i+(e.shiftKey?-1:1)+bs.length)%bs.length].focus();}};(grid.querySelector('[aria-pressed=true]:not(:disabled)')||grid.querySelector('button:not(:disabled)')||x).focus();
}
function onlineWireSelectors(){for(const [id,title] of [['onlineTrack','CIRCUITO'],['onlineCar','AUTO']]){const sel=$(id);if(!sel||$(id+'Arcade'))continue;const b=document.createElement('button');b.type='button';b.id=id+'Arcade';b.className='ttr-online-choice-trigger';b.setAttribute('aria-haspopup','dialog');b.setAttribute('aria-label',title);sel.after(b);sel.hidden=true;sel.tabIndex=-1;sel.setAttribute('aria-hidden','true');b.onclick=()=>onlineOpenChoices(sel,b,title);sel.addEventListener('change',onlineSyncSelectors);}onlineSyncSelectors();}
function onlineRefreshRoom(){
 queueMicrotask(r40Refresh);
 queueMicrotask(r35Refresh);
 queueMicrotask(r34RankedRefresh);
 const r=onlineSession,body=$('onlineMembers');body.replaceChildren();const diff=$('r45CpuDifficulty');if(diff){diff.disabled=!!r&&(!r.organizer||r.public||r.started);if(r)diff.value=r.cpuDifficulty||'hard';}const mode=$('rc25PrivateMode');if(mode){mode.disabled=!!r;if(r)mode.value=r.r40Elimination?'elimination':'race';mode.dispatchEvent(new Event('change',{bubbles:true}));}
 $('onlineRoomCode').textContent=r?.code?String(r.code):'';
 $('onlineCopy').hidden=!r?.code;
 const connected=onlineEnvironmentSupported&&!onlineResumeUntil&&onlineSocket?.readyState===WebSocket.OPEN;
 $('onlineReady').disabled=!connected||!r||r.started;
 $('onlineStart').disabled=!connected||!r||!r.organizer||r.started||r.members.filter(Boolean).length<(onlineSolo&&!r.public&&!r.r40Elimination?1:2)||!r.members.filter(Boolean).every(m=>m.ready&&m.connected);
 $('onlineLeave').disabled=!r;$('onlineTrack').disabled=!!r&&(!connected||!r.organizer||!!r.started);$('onlineCar').disabled=!!r&&(!connected||!!r.started);$('onlineCapacity').disabled=!!r&&(!connected||!r.organizer||!!r.started);$('onlineName').readOnly=true;$('onlineName').disabled=true;for(const id of ['onlineCreate','onlineJoin','onlinePublic'])$(id).disabled=!!r;
 $('onlineReady').textContent='Sono pronto';
 onlineRefreshCapacity();onlineSyncSelectors();if(!r)return;
 for(const m of r.members.filter(Boolean)){
  const chip=document.createElement('span');chip.className='online-member'+(m.ready?' ready':'');
  const name=document.createElement('b');name.textContent=`${m.slot+1}. ${m.name}`;
  const info=document.createElement('span');info.textContent=`${onlineCarNames[m.car]||'Auto'} · ${m.connected===false?'Disconnesso · CPU':m.ready?'Pronto':'Attesa'}`;
  chip.title=`${name.textContent}${m.host?' (organizzatore)':''} · ${info.textContent}`;
  if(m.host)name.classList.add('online-host');
  if(m.connected!==false&&m.cosmetic?.betaTester===true&&window.TTRBetaBadge){
   // Keep the server-issued badge visible even when the member name must be truncated.
   const label=document.createElement('span');label.className='ttr-beta-lobby-name';label.textContent=name.textContent;
   chip.classList.add('ttr-beta-lobby-member');name.classList.add('ttr-beta-lobby-heading');name.replaceChildren(label,window.TTRBetaBadge.node(false));
  }
  if(m.cosmetic&&window.TTRR29){const a=window.TTRR29.portrait(m.cosmetic.avatar,m.cosmetic.background,m.connected===false?{}:m.cosmetic.effects||{});a.classList.add('r29-lobby-avatar');chip.append(a);}const quality=document.createElement('span');quality.dataset.r44Peer=String(m.slot);chip.append(name,quality,info);body.appendChild(chip);
 }
 if(!r.public&&!r.ranked&&!r.event&&window.TTRR45Drivers){for(let slot=0;slot<r.capacity;slot++){if(r.members[slot])continue;const d=window.TTRR45Drivers.cpu(slot),chip=document.createElement('span');chip.className='online-member r45-cpu-member';const portrait=document.createElement('span');portrait.className='r29-portrait r29-lobby-avatar';portrait.style.backgroundColor=window.TTRR45Drivers.backgroundColor(d.background);const img=document.createElement('img');img.src=window.TTRR29Core.avatarPath(d.avatar);img.alt='';img.width=124;img.height=124;portrait.append(img);const name=document.createElement('b');name.textContent=`${slot+1}. ${d.name} · CPU`;chip.append(portrait,name);body.append(chip);}}
 const me=r.members[r.slot];if(me){$('onlineCar').value=String(me.car);$('onlineName').value=me.name;try{localStorage.setItem('ttr_online_name',me.name);}catch(_){}}$('onlineCapacity').value=String(r.capacity);onlineRefreshCapacity();onlineSyncSelectors();$('onlineReady').textContent=me?.ready?'Annulla pronto':'Sono pronto';
 r44PaintQuality();
 onlineStatus(`${r.members.filter(Boolean).length}/${r.capacity} giocatori reali · ${r.public?'pubblica':'privata'}. CPU riempiranno i posti liberi.`);
}
// One fixed endpoint, one connection, and at most one outstanding lobby request.
function onlineFlushLobbyRequest(){
 if(!onlineEnvironmentSupported||onlineSocket?.readyState!==WebSocket.OPEN||!onlineJoinRequest)return;
 const request=onlineJoinRequest;onlineJoinRequest=null;onlineOutstanding=request;
 onlineStatus('Accesso alla sala…');onlineSend(request);clearTimeout(onlineAckTimer);onlineAckTimer=setTimeout(()=>{if(onlineLobbyPending&&!onlineSession)onlineRetryLobby('Nessuna risposta dalla sala');},12000);
}
function onlineRetryLobby(reason){
 const req=onlineJoinRequest||onlineOutstanding,deadline=onlineDeadline;
 onlineCloseConnection();onlineRefreshRoom();
 if($('onlineModal').hidden||!deadline||Date.now()>=deadline){onlineStatus(reason+'. Riprova con un pulsante Online.');return;}
 onlineJoinRequest=req;onlineLobbyPending=!!req;onlineDeadline=deadline;onlineStatus('Server in risveglio o rete instabile… nuovo tentativo automatico.');
 onlineRetryTimer=setTimeout(()=>{onlineRetryTimer=null;if(!$('onlineModal').hidden)onlineEnsureConnection();},2500);
}
function onlineEnsureConnection(){

 if(onlineSocket&&onlineSocket.readyState<2){onlineFlushLobbyRequest();return;}
 // Preserve an action selected while the server is waking up.
 const request=onlineJoinRequest,pending=onlineLobbyPending,deadline=onlineDeadline||Date.now()+105000;
 onlineCloseConnection();onlineJoinRequest=request;onlineLobbyPending=pending;onlineDeadline=deadline;
 // HTTP wake-up in parallel; no response body or CORS permission needed.
 if(!ONLINE_BETA_URL){onlineJoinRequest=null;onlineLobbyPending=false;onlineStatus('R22C: endpoint di collaudo non configurato.');return;}
 onlineStatus('Connessione automatica al server… Se inattivo, può richiedere circa un minuto.');
 let sock;
 try{sock=new WebSocket(ONLINE_BETA_URL);}catch(e){onlineJoinRequest=null;onlineLobbyPending=false;onlineStatus('Connessione non disponibile. Riprova.');return;}
 onlineSocket=sock;sock.binaryType='arraybuffer';
 onlineHandshakeTimer=setTimeout(()=>{if(onlineSocket!==sock||onlineEnvironmentSupported)return;onlineRetryLobby('Il server non ha risposto');},Math.max(1000,Math.min(35000,onlineDeadline-Date.now())));
 sock.onopen=()=>{if(onlineSocket!==sock)return;onlineStatus('Verifica compatibilità server…');onlineNextPing=performance.now()+450;};
 sock.onmessage=e=>{if(onlineSocket!==sock)return;const d=onlineDecodeFrame(e.data);if(!d)return;onlineOnMessage(d);};
 sock.onerror=()=>{if(onlineSocket===sock)onlineStatus('Server non raggiungibile. Controlla la connessione internet.');};
 sock.onclose=e=>{if(onlineSocket!==sock)return;if(race?.mode==='online'&&race.finished){onlineCloseConnection();return;}if(onlineSession?.resumeToken){onlineResume(e);return;}const inGame=race?.mode==='online'||!!onlineSession?.started;if(!onlineSession){onlineRetryLobby('Connessione chiusa');return;}onlineCloseConnection();onlineRefreshRoom();if(inGame){mainMenu();onlineOpenPanel(false);onlineStatus('Connessione interrotta durante la gara.');}else onlineStatus('Connessione chiusa. Riprova con un pulsante Online.');};
}
// Local canonical simulation, wired to the existing graphical client. It never opens a WebSocket.
window.TTRR45LocalLicenseStart=function(p){
 const ticket=p?.localLicense,cfg=ticket?.config;if(!cfg||!Number.isInteger(ticket.seed)||typeof ticket.id!=='string'||!(cfg.kind==='trial'?cfg.racers===1:[2,4,6,8].includes(cfg.racers))||!ONLINE_TRACKS.includes(cfg.trackId)||!profiles.some(x=>x.id===cfg.car))return false;
 onlineCloseConnection();$('onlineModal').hidden=false;onlineStatus('Preparazione prova licenza locale…');
 const worker=new Worker(new URL('js/r45-license-engine-worker.js?v=r45crc6',location.href));let closed=false;
 const sock={localLicense:true,readyState:WebSocket.OPEN,bufferedAmount:0,send:raw=>{if(!closed)worker.postMessage(JSON.parse(raw));},close:()=>{closed=true;sock.readyState=WebSocket.CLOSED;worker.terminate();}};
 onlineSocket=sock;onlineEnvironmentSupported=true;onlinePingSupported=false;onlineLastMessage=Date.now();
 const fail=msg=>{if(onlineSocket!==sock)return;onlineCloseConnection();mainMenu();$('onlineModal').hidden=false;onlineStatus(msg);};
 const timeout=setTimeout(()=>fail('Motore licenza non disponibile. Riprova.'),12000);
 worker.onerror=()=>{clearTimeout(timeout);fail('Motore licenza non disponibile.');};
 worker.onmessage=e=>{if(closed||onlineSocket!==sock)return;const d=e.data;
  if(d.type==='worker_error'){clearTimeout(timeout);fail('Prova locale non avviata. Riprova.');return;}
  if(d.type==='local_ready'){clearTimeout(timeout);const members=d.members.map(m=>({...m,name:p.name||'Pilot'}));onlineOnMessage({type:'joined',code:'LOCAL0',slot:0,host:false,unlockedCars:[cfg.car],resumeToken:null});onlineOnMessage({type:'room_state',code:'LOCAL0',capacity:cfg.racers,track:cfg.trackId,public:false,started:false,members,cpuDifficulty:'hard',career:true});onlineOnMessage({type:'start',track:cfg.trackId,capacity:cfg.racers,members,gridSlots:Array.from({length:cfg.racers},(_,i)=>i),career:cfg,engine:'R22C.1-engine-candidate'});return;}
  if(d.type==='license_receipt'){parent.postMessage({type:cfg.kind==='trial'?'ttr-r45-trial-receipt':'ttr-r45-license-receipt',id:d.id,trace:d.trace,record:d.record},location.origin);const el=document.getElementById('r45CareerReceipt')||document.createElement('p');el.id='r45CareerReceipt';el.setAttribute('role','status');el.textContent=d.trace?'Risultato salvato · sincronizzazione automatica delle nuove ricompense':'Gara conclusa senza risultato certificabile';($('screen').querySelector('.resultsPanel')||$('screen')).append(el);return;}
  onlineOnMessage(d);
 };
 worker.postMessage({type:'init',ticket});return true;
};

function onlineConnect(kind){if(r38Busy)return;

 if(onlineSession){onlineStatus('Esci prima dalla sala corrente.');return;}
 if(onlineLobbyPending){onlineStatus('Accesso in corso…');return;}
 const request={type:kind,track:$('onlineTrack').value,car:Number($('onlineCar').value),capacity:Number($('onlineCapacity').value),cpuDifficulty:$('r45CpuDifficulty')?.value||'hard',...(kind==='create'?{mode:$('rc25PrivateMode')?.value||'race'}:{})};
 if(kind==='join')request.code=$('onlineCode').value.trim().toUpperCase();
 if(kind==='join'&&!/^[A-Z0-9]{6}$/.test(request.code)){onlineStatus('Inserisci il codice della sala (6 caratteri).');return;}
 onlineJoinRequest=request;onlineLobbyPending=true;onlineDeadline=Date.now()+105000;onlineEnsureConnection();
}
function onlineRequestItem(c){if(!race||race.finished||race.countdown>0||c.done||!onlineSession?.allLoaded||onlineItemPending||(race.clawChargesV1&&c.item==='claw'&&c.claw>0))return;onlineItemPending={id:++onlineItemSeq,expected:c.item||null,at:performance.now(),sent:0};onlineTrace('itemRequest',{id:onlineItemSeq,item:c.item||null});onlineRetryItem();}
function onlineRetryItem(){const p=onlineItemPending;if(!p)return;const now=performance.now();if(now-p.at>2500){onlineTrace('itemTimeout',{id:p.id});onlineItemPending=null;return;}if(now-p.sent>=250||!p.sent){if(onlineSocket?.readyState===WebSocket.OPEN&&!onlineResumeUntil){onlineSend({type:'action',action:'item',id:p.id,expected:p.expected});p.sent=now;}}}
const r22Wire=window.TTRR16CWire.decoder();let r22Resync=-Infinity;
function onlineDecodeFrame(data){if(typeof data==='string'){try{const d=JSON.parse(data);if(d.type==='snapshot'||d.type==='snapshot_delta')onlineNetStats.jsonFrames=(onlineNetStats.jsonFrames||0)+1;return d;}catch{return null;}}const d=window.TTRR16DBinary.decode(data);if(!d)onlineRequestKeyframe();else if(d.type==='snapshot'||d.type==='snapshot_delta')onlineNetStats.binaryFrames=(onlineNetStats.binaryFrames||0)+1;return d;}
function onlineRequestKeyframe(){if(onlineSocket?.readyState!==WebSocket.OPEN)return;const now=performance.now();if(now-r22Resync>=400){r22Resync=now;r22Wire.reset();onlineSend({type:'snapshot_resync'});}}
function onlineOnMessage(d){if(['joined','resumed'].includes(d.type)){
 r45QaLoan=window.TTRR18PrivatePage&&Array.isArray(d.qaLoanCars)?d.qaLoanCars:[];
 r45ApplyOwnership(d.unlockedCars);
 }
 if(d.type==='hello'){r40Feature=d.features?.includes('elimination_v1')===true;r40RankFeature=d.features?.includes('ranked_elimination_v1')===true;}
 if(['joined','room_state','start','resumed'].includes(d.type)&&onlineSession)onlineSession.r40Elimination=d.elimination===true;
 if(['start','resumed'].includes(d.type)&&onlineSession){onlineSession.elimCamera50V1=d.elimCamera50V1===1;onlineSession.initialElimCamera=onlineSession.elimCamera50V1?d.initialElimCamera:null;}
 if(d.type==='finish'&&d.elimination&&race?.mode==='online')r40Apply(d.elimination);
 if(['left','room_closed','round_reset'].includes(d.type))r40Clear();
 if(['hello','joined','room_state','queue_cancelled','error','left','room_closed','round_reset'].includes(d.type))queueMicrotask(r40Refresh);

 if(d.type==='hello'){r35Feature=Array.isArray(d.features)&&d.features.includes('weekly_event_v1');r38Rewards=Array.isArray(d.features)&&d.features.includes('weekly_event_rewards_v1');}if(d.type==='event_reward'){if(r35Event?.rewarded){r38Reward=d;queueMicrotask(r38PaintReward);}return;}if(['start','round_reset','left','room_closed'].includes(d.type)){r38Reward=null;r38Generation++;r38Busy=false;}
 if(['room_state','start','round_reset','resumed'].includes(d.type)){r35Event=window.TTRR35Events.parse(d.event);if(onlineSession)onlineSession.r35Event=r35Event;}
 if(d.type==='event_result'){const e=window.TTRR35Events.parse(d.event);if(e&&r35Event&&e.id===r35Event.id&&e.week===r35Event.week&&e.leg===r35Event.leg&&e.result){r35Event=e;r35EventSlot=onlineSession?.slot;queueMicrotask(r35PaintResult);}return;}
 if(['left','room_closed'].includes(d.type)){r35Event=null;r35EventSlot=null;}if(['start','round_reset'].includes(d.type))r35EventSlot=onlineSession?.slot??null;
 if(['hello','joined','room_state','queue_cancelled','error','left','room_closed','round_reset'].includes(d.type))queueMicrotask(r35Refresh);

 r34Ranked?.receive(d);if(['hello','joined','room_state','queue_cancelled','error','left','room_closed'].includes(d.type))queueMicrotask(r34RankedRefresh);
 if(['start','resumed'].includes(d.type)){r34Match=typeof d.rankMatch==='string'?d.rankMatch:null;r34Rating=null;}if(['round_reset','left','room_closed'].includes(d.type)){r34Match=null;r34Rating=null;}
 if(d.type==='ranked_result'){if(r34Match&&d.match===r34Match){r34Rating=d;r34PaintRating();}return;}
 
 window.TTRR24Live?.receive(d);
 if(d.type==='queue_state'){onlineClearAttempt();onlineLobbyPending=true;return;}
 if(d.type==='queue_cancelled'){onlineClearAttempt();onlineLobbyPending=false;onlineStatus('Coda annullata.');return;}
 if(d.type==='round_reset'&&onlineSession){onlineSession.started=false;onlineSession.allLoaded=false;onlineSession.grid=null;onlineSession.gridSlots=null;onlineRefreshRoom();return;}
 if(d.type==='hello'||d.type==='start'||d.type==='resumed'){r22Wire.reset();r22Resync=-Infinity;}
 if(d.type==='snapshot'||d.type==='snapshot_delta'){const decoded=r22Wire.decode(d);if(!decoded){onlineRequestKeyframe();return;}d=decoded;}

 if(d.type==='action_ack'){onlineTrace('itemAck',{id:d.id,ok:!!d.ok,item:d.item||null,reason:d.reason,...(d.clawCheck?{clawCheck:d.clawCheck}:{})});if(onlineItemPending?.id===d.id){onlineItemPending=null;if(d.item==='claw'&&(d.ok||d.clawUsed===true)){SND.sfx(d.reason==='no_target'||d.shieldBlocked?'clawFail':'claw');}else if(d.ok&&d.reason==='used'){const cue={turbo:'turbo',oil:'oil',shield:'shieldOn'}[d.item];if(cue)SND.sfx(cue);}}return;}
 if(d.type==='race_diagnostics'&&race?.mode==='online'){if(d.reset){race.recoveryHistory=[];race.bridgeEvents=[];race.pickupEvents=[];race.deskPickupCoverage=Array.isArray(d.deskPickupCoverage)?d.deskPickupCoverage:null;race.deskApproach=d.deskApproach??null;race.recoveryHistoryDropped=d.recoveriesDropped||0;race.bridgeEventsDropped=d.bridgeEventsDropped||0;}if(d.recoveries)race.recoveryHistory=(race.recoveryHistory||[]).concat(d.recoveries);if(d.bridgeEvents)race.bridgeEvents=(race.bridgeEvents||[]).concat(d.bridgeEvents);if(Array.isArray(d.pickupEvents))race.pickupEvents=(race.pickupEvents||[]).concat(d.pickupEvents).slice(0,180);return;}
 onlineLastMessage=Date.now();
 if(d.type==='peer_quality'){if(Array.isArray(d.members)){r44PeerQuality=new Map(d.members.filter(m=>Number.isInteger(m.slot)).map(m=>[m.slot,{ms:m.ms,jitter:m.jitter,at:Date.now()}]));r44PaintQuality();}return;}
 if(d.type==='hello'){if(window.TTRR18PrivatePage&&(!d.features?.includes('r39_garage_v1')||!d.features?.includes('shared_overview_v1')||!palcoCan())){onlineCloseConnection();onlineRefreshRoom();onlineStatus(I18N.ui('Server non compatibile: richiesto R45.'));return;}onlineEnvironmentSupported=onlineCompatible(d);onlinePingSupported=onlineEnvironmentSupported;if(!onlineEnvironmentSupported){onlineCloseConnection();onlineRefreshRoom();onlineStatus('Server non compatibile: richiesto R45.');return;}if(d.features?.includes('snapshot_binary_v2'))onlineSend({type:'snapshot_mode',mode:'binary-v2',...palcoAsk(d)});else if(d.features?.includes('snapshot_binary_v1'))onlineSend({type:'snapshot_mode',mode:'binary-v1'});else if(d.features?.includes('snapshot_delta_v1'))onlineSend({type:'snapshot_mode',mode:'delta-v1'});r45QaLoan=window.TTRR18PrivatePage&&document.getElementById('onlineModal')?.dataset.r44Kind==='private'&&d.features?.includes('qa_private_all_cars_v1')&&Array.isArray(d.roster)?Array.isArray(d.privateCars)?d.privateCars:d.roster.map(c=>c.id):[];r45ApplyOwnership([...r45Owned]);onlineSolo=d.features?.includes('solo_private_v1')===true;onlineLastServerRelease=d.release;onlineResumeMs=d.resumeMs||45000;clearTimeout(onlineHandshakeTimer);onlineHandshakeTimer=null;onlineStatus('Server connesso. Scegli come giocare.');onlineRefreshRoom();onlineFlushLobbyRequest();return;}
 if(d.type==='pong'){
  if(onlinePingPending && d.seq===onlinePingPending.seq){
   const elapsed=performance.now()-onlinePingPending.sent;
   if(elapsed>=0&&elapsed<6000){
    onlineRttMs=onlineRttMs==null?elapsed:onlineRttMs*.6+elapsed*.4;Net.append(onlineNetStats.rtts,elapsed);onlineRttDisplay();
    const num=v=>typeof v==='number'&&Number.isFinite(v)&&v>=0?Math.round(v*1000)/1000:null;
    const samples=onlineNetStats.pingSamples||(onlineNetStats.pingSamples=[]);
    if(samples.length>=120)samples.shift();
    samples.push({raceTime:num(race?.time),seq:d.seq,appRttMs:num(elapsed),serverHandlerMs:num(d.serverHandlerMs),nativeRttMs:num(d.nativeRttMs),nativeRttAgeMs:num(d.nativeRttAgeMs),serverWritableBytes:num(d.serverWritableBytes),clientWritableBytes:num(onlinePingPending.clientWritableBytes),snapshotAgeMs:onlineNetStats.lastArrival>0?num(performance.now()-onlineNetStats.lastArrival):null});
   }
   onlinePingPending=null;
  }
  return;
 }
 if(d.type==='career_result'){if(onlineSession?.career){const el=document.getElementById('r45CareerReceipt')||document.createElement('p');el.id='r45CareerReceipt';el.setAttribute('role','status');el.textContent=d.accepted?'Carriera certificata · '+(d.newMedals?.length||0)+' medaglie, '+(d.newUnlocks?.length||0)+' vetture':'Risultato non certificato. Controlla il profilo.';const screen=$('screen');(screen.querySelector('.resultsPanel')||screen).append(el);}return;}
 if(d.type==='error'){if(onlineResumeUntil){onlineAbortResume(d.message||'Riconnessione rifiutata');return;}onlineClearAttempt();onlineLobbyPending=false;onlineJoinRequest=null;onlineStatus(d.message||'Errore di rete');return;}
 if(d.type==='joined'){onlineClearAttempt();onlineLobbyPending=false;onlineJoinRequest=null;onlineSession={slot:d.slot,code:d.code,resumeToken:d.resumeToken,host:false,organizer:!!d.host,public:false,capacity:4,members:[],started:false,r40Elimination:d.elimination===true};onlineRefreshRoom();return;}
 if(d.type==='room_state'&&onlineSession){
  Object.assign(onlineSession,{code:d.code,public:d.public,capacity:d.capacity,started:d.started,cpuDifficulty:d.cpuDifficulty||'hard'});
  const arr=Array(d.capacity).fill(null);
  for(const m of d.members)arr[m.slot]=m;
  if(d.overview&&onlineSession.sharedOverviewV1&&!onlineSession.allLoaded)sharedOverviewState(d.overview);
  onlineSession.members=arr;onlineSession.organizer=!!arr[onlineSession.slot]?.host;if(d.track&&ONLINE_TRACKS.includes(d.track)){$('onlineTrack').value=d.track;if(!d.started&&ttrWarmAllowed()&&palcoCan())void palcoLoad().then(P=>{if(onlineSession&&!onlineSession.started&&!race&&$('onlineTrack').value===d.track&&ttrWarmAllowed())void P.precacheScene?.(d.track);}).catch(()=>{});}
  onlineRefreshRoom();return;
 }
 if(d.type==='player_left'&&onlineSession){
  if(onlineSession.members[d.slot])onlineSession.members[d.slot]=null;
  delete onlineRemoteInputs[d.slot];
  onlineStatus('Un giocatore si è disconnesso: la CPU prende il suo posto.');return;
 }
 if(d.type==='start'&&onlineSession){
  if(race?.mode==='online'){cameraNotifyLoaded(race);return;}if(onlineSession.started&&!$('loadingTrack').hidden)return;
  if(!onlineEnvironmentSupported||d.engine!=='R22C.1-engine-candidate'||!ONLINE_TRACKS.includes(d.track)){onlineStatus('Versione motore server incompatibile.');onlineSend({type:'leave',ruleset:'R45-DRIVING-C6'});onlineCloseConnection();onlineRefreshRoom();return;}
  onlineSession.trackId=d.track;onlineSession.career=d.career||null;onlineSession.chatTracksV1=d.chatTracksV1===1&&window.TTRR18PrivatePage===true&&['garage-grid','giardino-mini-gp'].includes(d.track);onlineSession.r22CurbsV1=d.r22CurbsV1===1&&window.TTRR18PrivatePage===true;onlineSession.r23SceneV1=d.r23SceneV1===1&&window.TTRR18PrivatePage===true;onlineSession.marketCartContactV1=d.marketCartContactV1===1&&window.TTRR18PrivatePage===true;onlineSession.r24CurbSpacingV1=d.r24CurbSpacingV1===1&&window.TTRR18PrivatePage===true;onlineSession.r24BilliardUniqueV1=d.r24BilliardUniqueV1===1&&window.TTRR18PrivatePage===true;onlineSession.allLoaded=false;onlineSession.sharedOverviewV1=d.sharedOverviewV1===1;onlineSession.overview=onlineSession.sharedOverviewV1?{epoch:1,phase:'waiting',ready:0,total:d.members?.length||0}:null;onlineSession.loadStartedAt=performance.now();onlineSession.startupReady=null;onlinePendingSnapshot=null;
  onlineSession.palco3d=d.palco3d===PALCO_V;onlineSession.extraElimR18=d.palco3dExtraElimR18===1;onlineSession.extraR11=d.palco3dExtraR11===1&&window.TTRExtraOnlineLab===true&&window.TTRExtraOnlinePresentation?.TRACKS.includes(d.track);onlineSession.deskPowerV1=d.deskPowerV1===1;onlineSession.clawSurfaceV1=d.clawSurfaceV1===1;onlineSession.drivingV2=d.drivingV2===1;onlineSession.fixedCurbsV1=d.fixedCurbsV1===1;onlineSession.powerBalanceV1=d.powerBalanceV1===1;onlineSession.turboSpintaV1=d.turboSpintaV1===1;onlineSession.clawRangeV2=d.clawRangeV2===1;onlineSession.clawPassV1=d.clawPassV1===1;onlineSession.clawPassV2=d.clawPassV2===1;onlineSession.multiPickupV1=d.multiPickupV1===1;onlineSession.shieldV1=d.shieldV1===1;onlineSession.rankPickupV1=d.rankPickupV1===1;onlineSession.rankPickupV2=d.rankPickupV2===1;onlineSession.r43TrackFixesV1=d.r43TrackFixesV1===1;onlineSession.breakfastPickupsV1=d.breakfastPickupsV1===1;onlineSession.clawChargesV1=d.clawChargesV1===1;onlineSession.roadReturnV1=d.roadReturnV1===1;
  onlineSession.cpuCars=onlineCpuCars(d);onlineSession.started=true;onlineSession.members=Array(d.capacity).fill(null);
  for(const m of d.members)onlineSession.members[m.slot]=m;
  onlineSession.capacity=d.capacity;onlineSession.grid=onlineSession.members.slice();onlineSession.gridSlots=d.gridSlots;onlineSession.initialGrid=d.initialGrid||null;
  onlineLatest=null;onlineLastReport=null;onlineLastSnapshot=0;onlineLastSend=0;onlineInputSeq=0;onlineResetSmooth();onlinePingPending=null;onlineRttMs=null;onlineNextPing=0;
  $('onlineModal').hidden=true;try{if(window.TTRR44Embedded?.active())parent.TTRR44Audio?.pause();}catch(_){}
  $('onlineGameLabel').textContent=onlineSession.career?.kind==='trial'?'PROVA A TEMPO':onlineSession.career?'CARRIERA':`ONLINE · ${onlineSession.code}`;
  $('onlineGameRole').textContent=onlineSocket?.localLicense?'LOCALE':'SERVER · P'+(onlineSession.slot+1);
  onlineRttDisplay();$('onlineGameTag').style.display='flex';
  SND.unlock();openCircuitLoading('online');return;
 }
 if(d.type==='all_loaded'&&onlineSession&&d.track===onlineSession.trackId){const wasLoaded=onlineSession.allLoaded;onlineSession.allLoaded=true;if(!wasLoaded&&onlineSession.sharedOverviewV1)sharedOverviewMetric('allLoadedMs');if(!wasLoaded&&race?.mode==='online'){if(race.palco&&race.palco.start===null)race.palco.start=performance.now()+PALCO_INTRO*1000;else if(!race.palco&&race.countdown>2)SND.sfx('count');}onlineGuestSendInput(true);return;}
 if(d.type==='snapshot'&&onlineSession&&!onlineSession.host){
  if(!race||race.mode!=='online'){onlinePendingSnapshot=d.state;return;}onlineApplySnapshot(d.state);return;
 }
 if(d.type==='finish'&&onlineSession&&race?.mode!=='online'){onlineSession.pendingFinish=d;return;}
 if(d.type==='finish'&&onlineSession&&!onlineSession.host&&race?.mode==='online'&&!race.finished){
  race.time=Math.max(0,Number(d.time)||race.time);
  for(const res of d.results||[]){const c=race.cars[res.id];if(c){c.done=!!res.done;c.finishTime=res.finishTime??null;if(Number.isInteger(res.laps))c.lapsCompleted=res.laps;if(Number.isFinite(res.p))c.p=res.p;if(Array.isArray(res.flags))c.flags=res.flags.slice();if(Array.isArray(res.lt)&&perfCars[c.id]){const m=perfCars[c.id];m.lapTimes=res.lt.map((v,i)=>+(v-(res.lt[i-1]||0)).toFixed(3));m.lapStart=res.lt.at(-1)||0;}}}
  if(race.netEnvironmentLatest)window.TTREnvironmentEvents.applyNet(race.environmentEvents,race.netEnvironmentLatest,props,race,null);if(Array.isArray(race.netMarketLatest))race.marketEvents=race.netMarketLatest;race.finished=true;onlinePreserveReport();SND.stopMusic();SND.sfx('finish');syncAudio();showResults();return;
 }
 if(d.type==='resume_rejected'){onlineAbortResume(d.message||'Sessione scaduta');return;}
 if(d.type==='player_disconnected'||d.type==='player_reconnected'){onlineStatus(d.type==='player_disconnected'?'Pilota disconnesso: CPU temporanea.':'Pilota riconnesso.');return;}
 if(d.type==='room_closed'){
  if(race?.mode==='online'&&race.finished){onlineCloseConnection();return;}
  if(race?.mode==='online'){if(d.server)onlineNetStats.server=d.server;onlineNetStats.disconnects.push({at:race.time,reason:d.reason||'room_closed'});}
  const inGame=race?.mode==='online'||!!onlineSession?.started;onlineCloseConnection();if(inGame)mainMenu();onlineOpenPanel(false);onlineStatus(d.reason||'Sala chiusa. Riprova con un pulsante Online.');
 }
}
function onlineAbortResume(reason){if(race?.mode==='online'){onlineNetStats.disconnects.push({at:race.time,reason});onlinePreserveReport();}onlineCloseConnection();mainMenu();onlineOpenPanel(false);onlineStatus(reason);}
function onlineResume(e){
 if(e?.code===1008&&e.reason==='session replaced'){onlineAbortResume('Sessione aperta su un altro dispositivo.');return;}
 if(!onlineResumeUntil){onlineResumeUntil=Date.now()+onlineResumeMs;onlineNetStats.disconnects.push({at:race?.time??null,code:e?.code??null,reason:String(e?.reason||'transport closed').slice(0,100)});releaseAllControls();}
 onlineSocket=null;onlinePingPending=null;onlinePingSupported=false;onlineEnvironmentSupported=false;$('onlineGameRole').textContent='RICONNESSIONE…';$('onlineGameTag').classList.add('reconnecting');onlineRefreshRoom();onlineStatus('Riconnessione automatica…');
 clearTimeout(onlineResumeTimer);if(Date.now()>=onlineResumeUntil){onlineAbortResume('Riconnessione scaduta');return;}
 onlineResumeTimer=setTimeout(()=>{if(!onlineResumeUntil||!onlineSession)return;let sock;try{sock=new WebSocket(ONLINE_BETA_URL);}catch(_){onlineResume();return;}onlineSocket=sock;sock.binaryType='arraybuffer';
 const timeout=setTimeout(()=>{if(onlineSocket===sock&&onlineResumeUntil){onlineSocket=null;sock.close();onlineResume();}},Math.min(5000,Math.max(100,onlineResumeUntil-Date.now())));
 sock.onmessage=e=>{if(onlineSocket!==sock)return;const d=onlineDecodeFrame(e.data);if(!d)return;onlineLastMessage=Date.now();
 if(d.type==='hello'){if(!onlineCompatible(d)||window.TTRR18PrivatePage&&(!d.features?.includes('r39_garage_v1')||!d.features?.includes('shared_overview_v1')||!palcoCan())){clearTimeout(timeout);onlineAbortResume('Server non compatibile');return;}r22Wire.reset();r22Resync=-Infinity;if(d.features?.includes('snapshot_binary_v2'))onlineSend({type:'snapshot_mode',mode:'binary-v2',...palcoAsk(d)});else if(d.features?.includes('snapshot_binary_v1'))onlineSend({type:'snapshot_mode',mode:'binary-v1'});else if(d.features?.includes('snapshot_delta_v1'))onlineSend({type:'snapshot_mode',mode:'delta-v1'});sock.send(JSON.stringify({type:'resume',ruleset:'R45-DRIVING-C6',code:onlineSession.code,token:onlineSession.resumeToken}));return;}
 if(d.type==='resumed'){onlineSession.r43TrackFixesV1=d.r43TrackFixesV1===1;if(race?.mode==='online')race.r43TrackFixesV1=onlineSession.r43TrackFixesV1;onlineSession.cpuCars=onlineCpuCars(d);onlineSession.elimCamera50V1=d.elimCamera50V1===1;onlineSession.initialElimCamera=onlineSession.elimCamera50V1?d.initialElimCamera:null;r35Event=window.TTRR35Events.parse(d.event);r35EventSlot=d.slot;if(onlineSession)onlineSession.r35Event=r35Event;if(!ONLINE_TRACKS.includes(d.track)){clearTimeout(timeout);onlineAbortResume('Circuito online non supportato');return;}clearTimeout(timeout);onlineResumeUntil=0;onlineNetStats.reconnects++;onlineEnvironmentSupported=true;onlinePingSupported=true;onlineNextPing=0;onlineSession.allLoaded=!!d.running;onlineSession.sharedOverviewV1=d.sharedOverviewV1===1;onlineSession.chatTracksV1=d.chatTracksV1===1&&window.TTRR18PrivatePage===true&&['garage-grid','giardino-mini-gp'].includes(d.track);onlineSession.r22CurbsV1=d.r22CurbsV1===1&&window.TTRR18PrivatePage===true;onlineSession.r23SceneV1=d.r23SceneV1===1&&window.TTRR18PrivatePage===true;onlineSession.marketCartContactV1=d.marketCartContactV1===1&&window.TTRR18PrivatePage===true;onlineSession.r24CurbSpacingV1=d.r24CurbSpacingV1===1&&window.TTRR18PrivatePage===true;onlineSession.r24BilliardUniqueV1=d.r24BilliardUniqueV1===1&&window.TTRR18PrivatePage===true;if(onlineSession.sharedOverviewV1&&!d.running)onlineSession.overview=null;onlineSession.slot=d.slot;onlineSession.initialGrid=d.initialGrid||onlineSession.initialGrid||null;onlineSession.extraElimR18=d.palco3dExtraElimR18===1;onlineSession.extraR11=d.palco3dExtraR11===1&&window.TTRExtraOnlineLab===true&&window.TTRExtraOnlinePresentation?.TRACKS.includes(d.track);onlineInputSeq=Math.max(onlineInputSeq,d.lastSeq||0);onlineInputHistory=[];onlineLastSend=0;onlineLastInputSignature='';onlineTimeline=Net.timeline();if(race?.mode==='online'){race.netEnvironmentFrames=[];race.netEnvironmentLatest=null;for(const c of race.cars){c.netFrames=[];c.netPrediction=null;c.netCorrection=null;c.netRender=null;c.netSpecialCorrection=null;c.netRemoteCorrection=null;c.netAt=0;c.netX=undefined;c.netContactVisual=null;c.netSpecialTarget=null;c.netRemoteTarget=null;c.netPoseMs=null;c.netUnsafeUntil=0;}if(!onlineSession.sharedOverviewV1){if(!d.running&&!d.finished){clearTimeout(race.cameraLoadTimer);race.cameraLoadTimer=null;race.cameraLoadedSignaled=true;onlineSend({type:'loaded',track:race.trackId});}}else if(!d.running&&!d.finished){clearTimeout(race.cameraLoadTimer);race.cameraLoadTimer=null;race.cameraLoadedSignaled=false;}}else if(d.running&&!d.finished){onlineSession.trackId=d.track;onlineSession.palco3d=d.palco3d===PALCO_V;onlineSession.extraElimR18=d.palco3dExtraElimR18===1;onlineSession.extraR11=d.palco3dExtraR11===1&&window.TTRExtraOnlineLab===true&&window.TTRExtraOnlinePresentation?.TRACKS.includes(d.track);onlineSession.deskPowerV1=d.deskPowerV1===1;onlineSession.clawSurfaceV1=d.clawSurfaceV1===1;onlineSession.drivingV2=d.drivingV2===1;onlineSession.fixedCurbsV1=d.fixedCurbsV1===1;onlineSession.powerBalanceV1=d.powerBalanceV1===1;onlineSession.turboSpintaV1=d.turboSpintaV1===1;onlineSession.clawRangeV2=d.clawRangeV2===1;onlineSession.clawPassV1=d.clawPassV1===1;onlineSession.clawPassV2=d.clawPassV2===1;onlineSession.multiPickupV1=d.multiPickupV1===1;onlineSession.shieldV1=d.shieldV1===1;onlineSession.rankPickupV1=d.rankPickupV1===1;onlineSession.rankPickupV2=d.rankPickupV2===1;onlineSession.r43TrackFixesV1=d.r43TrackFixesV1===1;onlineSession.breakfastPickupsV1=d.breakfastPickupsV1===1;onlineSession.clawChargesV1=d.clawChargesV1===1;onlineSession.roadReturnV1=d.roadReturnV1===1;onlineSession.capacity=d.capacity;onlineSession.started=true;onlineSession.gridSlots=d.gridSlots;onlineSession.grid=Array(d.capacity).fill(null);for(const m of d.members||[])onlineSession.grid[m.slot]=m;if($('loadingTrack').hidden)openCircuitLoading('online');} $('onlineGameRole').textContent='SERVER · P'+(onlineSession.slot+1);$('onlineGameTag').classList.remove('reconnecting');onlineRefreshRoom();onlineStatus('Riconnesso.');onlineGuestSendInput(true);return;}
 if(d.type==='resume_rejected'){clearTimeout(timeout);onlineAbortResume(d.message||'Sessione scaduta');return;}onlineOnMessage(d);
 };sock.onclose=e=>{clearTimeout(timeout);if(onlineSocket===sock)onlineResume(e);};sock.onerror=()=>{};
 },650);
}
function onlineLocalInput(){return {steer:ttrSteerInput(),gas:true,brake:!!(controls.brake||keyDown('brake'))};}
function onlineHostInput(c){
 if(!onlineSession?.members[c.id])return null; // vacant slot => CPU
 const v=onlineRemoteInputs[c.id];
 return v&&performance.now()-v.at<500?{steer:v.steer,gas:v.gas,brake:v.brake}:{steer:0,gas:true,brake:false};
}
// Send steering changes at the INPUT EVENT rather than waiting for a future frame.
// Periodic refresh at 25Hz also recovers when a touch or packet is lost.
// Small D-pad corrections leave at most 25 times a second (the server closes above 120 messages); reversals,
// full lock, letting go and the brake never wait.
function onlineGuestSendInput(change=false){
 if(onlineResumeUntil||!race||race.mode!=='online'||!onlineSession||!onlineSession.allLoaded||onlineSession.host||race.finished||!onlineSocket||onlineSocket.readyState!==WebSocket.OPEN)return;
 const now=performance.now(),input=onlineLocalInput();
 const sig=`${input.steer}|${+input.gas}|${+input.brake}`,waited=now-onlineLastSend;
 if(sig===onlineLastInputSignature){if(change||waited<TTR_NET.inputIntervalMs)return;}
 else{const [steer,,brake]=onlineLastInputSignature.split('|').map(Number);
  const small=steer*input.steer>0&&Math.abs(input.steer)<1&&Math.abs(input.steer-steer)<.5&&brake===+input.brake;
  if(small&&waited<TTR_NET.steerIntervalMs)return;}
 if(onlineSocket.bufferedAmount>4096){onlineNetStats.inputBackpressure=(onlineNetStats.inputBackpressure||0)+1;return;}onlineLastSend=now;onlineLastInputSignature=sig;const seq=++onlineInputSeq;onlineInputHistory.push({seq,at:now,ctl:input});if(onlineInputHistory.length>180)onlineInputHistory.shift();onlineNetStats.inputs++;onlineSend({type:'input',seq,...input});
}
function onlineApplySnapshot(state){
 if(!race||race.mode!=='online'||!state||!Array.isArray(state.cars)||state.trackId!==race.trackId)return;
 const now=performance.now(),n=onlineNetStats,previous=onlineLatest;
 if(!Net.observe(onlineTimeline,state.tick,now))return;
 race.finishBy=state.finishBy>0?state.finishBy:0; // R50: until when the others can arrive
 const r40Changed=!!state.elimination&&race.r40Elimination?.round!==state.elimination.round;
 if(r40Changed&&race.r40Elimination)perfKeepCareerRound(race);if(state.elimination)r40Apply(state.elimination);
 if(state.elimination?.camera&&race.palco){const F=r40Changed?race.palco.elimFrames=[]:race.palco.elimFrames??=[];F.push({t:state.time,...state.elimination.camera});if(F.length>26)F.shift();}
 if(r40Changed){
  if(race.chatTracksV1&&race.garagePilot){window.TTRGaragePilot.create(race);race.regole3d.aperto=false;race.regole3d.mossa=null;race.environmentEvents=window.TTREnvironmentEvents.create(race,props);race.netEnvironmentFrames=[];race.netEnvironmentLatest=null;}
  for(const c of race.cars){c.netX=undefined;c.netFrames=[];c.netPrediction=null;c.netRender=null;c.netSpecialCorrection=null;c.netRemoteCorrection=null;c.netHop=null;}onlineItemPending=null;
  if(race.palco){if(race.extraR11){race.palco.extraFrames=[];race.palco.time=state.time;onlineTimeline.play=null;onlineTimeline.localPlay=null;}race.palco.near=null;race.palco.waiting.length=0;race.palco.last={};}}
 if(n.lastArrival){n.arrivalGapMs=now-n.lastArrival;n.lastSnapshotGapMaxMs=Math.max(n.lastSnapshotGapMaxMs,n.arrivalGapMs);Net.append(n.gaps,n.arrivalGapMs);const phase=onlineGapSample(n,state,n.arrivalGapMs);if(n.arrivalGapMs>90||state.tick-(n.lastTick??state.tick)>5)onlineTrace('snapshotGap',{phase,gapMs:+n.arrivalGapMs.toFixed(1),tickDelta:state.tick-(n.lastTick??state.tick),incomingTick:state.tick,debtMs:state.server?.debtMs??null});}
 if((state.server?.debtMs??0)>100)onlineTrace('serverDebt',{debtMs:+state.server.debtMs.toFixed(1),incomingTick:state.tick},250);
 if(onlineSession?.sharedOverviewV1&&state.time>0&&!(state.countdown>0))sharedOverviewMetric('firstRaceSnapshotMs');
 if(n.firstAt===null){n.firstAt=now;n.firstTick=state.tick;}n.lastArrival=now;n.lastTick=state.tick;n.snapshots++;n.jitterMs=onlineTimeline.jitter;n.server=state.server?{...n.server,...state.server}:n.server;
 const ack=state.inputAcks?.[onlineSession?.slot];if(Number.isSafeInteger(ack)&&ack>=0&&ack!==n.lastAck){const applied=onlineInputHistory.find(x=>x.seq===ack);if(applied)Net.append(n.acks,now-applied.at);n.lastAck=ack;onlineInputHistory=onlineInputHistory.filter(x=>x.seq>ack);}
 // Server event IDs deduplicate impact sounds across overlapping snapshots.
 if(state.contacts){n.serverContacts={...state.contacts,events:undefined};const fresh=[];for(const e of state.contacts.events||[]){if(!Number.isSafeInteger(e.seq)||e.seq<=n.lastContactSeq)continue;n.lastContactSeq=e.seq;n.contactEvents++;if(e.impulse>24&&state.time-e.time<.45){const a=state.cars.find(c=>c.i===e.a),b=state.cars.find(c=>c.i===e.b);fresh.push({...e,x:a&&b?(a.x+b.x)*.5:undefined,y:a&&b?(a.y+b.y)*.5:undefined});if(e.a===race.player.id||e.b===race.player.id)race.player.netContactUntil=now+160;}}
 if(window.TTRGameEffectsVisuals?.observeContacts(race,fresh,SND,state.time))n.audioContactCues++;
 }
 onlineLatest=state;race.serverAuthority=true;race.collisionCount=state.collisionCount??race.collisionCount;race.serverTick=state.tick;race.time=Number(state.time)||0;
 const prevCount=race.countdown;race.countdown=Number(state.countdown)||0;
 if(prevCount>0&&race.countdown<=0){race.startGreenUntil=performance.now()+550;const started=race;SND.unlock().then(ok=>{if(ok&&race===started&&!started.finished){SND.sfx('go');SND.music('race');}});}else if(race.countdown>0&&Math.ceil(prevCount)!==Math.ceil(race.countdown))SND.sfx('count');
 for(const [src,dst,key] of [['bridgeEvents','bridgeEvents',e=>`${e.car}:${e.kind}:${e.t}`],['recoveries','recoveryHistory',e=>`${e.car}:${e.reason}:${e.time}`]])if(Array.isArray(state[src])){const a=race[dst]??=[],seen=new Set(a.map(key));for(const e of state[src])if(!seen.has(key(e))){a.push(e);seen.add(key(e));}}
 const delta=previous&&state.tick>previous.tick?Math.min(.5,(state.tick-previous.tick)/60):0;
 for(const r of state.cars){const c=race.cars[r.i];if(!c||![r.x,r.y,r.a,r.s].every(Number.isFinite))continue;
  const first=c.netX===undefined,prior=c.netState,teleport=!!prior&&(r.sr||0)>(prior.sr||0);
  const visual={x:c.x,y:c.y,a:c.a};const wasPredicted=!!c.netPrediction; // Never feed post-projection render offsets back into prediction.
  const sample={x:r.x,y:r.y,a:r.a,s:r.tf||r.bt?0:r.s,ms:state.tick*1000/60,visual:{...(race.extraR11?{r11b:r.r11b||null}:{}),seasonRenderLift:r.srl??0,height:r.height??null,gardenBranch:r.gb||null,gardenCandidate:r.gc?{id:r.gc}:null,gardenFall:r.gf||0,gardenFallLatched:!!r.gfl,gardenFallStartHeight:r.gfh||0,gardenShardBump:r.gsb||0,gardenSurface:r.gmat||null,jump:r.j,jumpTotal:r.jt,boost:r.bo,onBridge:!!r.db,rampEntryVisual:!!r.rev,bridgeExitVisual:r.bev||0,deskExitRamp:!!r.de,boxTransit:r.bt||0,boxEntryPose:r.bp||null,tableFalling:r.tf||0,tableSpin:r.ts||0,tableFallImpact:!!r.tfi,oilSpin:r.os||0,wheelPhase:r.wp||0,hitYaw:r.hy||0,bridgeFalling:r.bf||0},vx:(r.svx||0)+(r.hvx||0),vy:(r.svy||0)+(r.hvy||0)};
  const topology=r=>r?`${+!!r.db}:${+!!r.rev}:${+!!(r.j>0)}:${+!!(r.bev>0)}:${+!!(r.bf>0)}:${+!!(r.tf>0)}:${+!!(r.bt>0)}:${+!!r.de}`:'',transition=!!prior&&topology(r)!==topology(prior);if(transition)onlineTrace('surfaceTransition',{car:c.id,from:topology(prior),to:topology(r),phase:r.p,incomingTick:state.tick});
  const frames=c.netFrames||(c.netFrames=[]);if(teleport||first){frames.length=0;c.netPrediction=null;c.netCorrection=null;c.netRender=null;c.netSpecialCorrection=null;c.netRemoteCorrection=null;c.netNearWeight=0;c.netRemoteTarget=null;c.netSpecialTarget=null;c.netCameraRecovery=teleport;c.netContactVisual=null;c.netPoseMs=null;c.netUnsafeUntil=0;c.x=r.x;c.y=r.y;c.a=r.a;if(teleport){n.teleports++;onlineTrace('respawn',{car:c.id,reason:r.pe||null,incomingTick:state.tick});}}
  // A new authoritative packet may invalidate an extrapolated remote pose.
  // Rebase the visual error at the current playback time; never move the
  // authoritative state, and never smooth a genuine respawn.
  if(!first&&!teleport&&c!==race.player){const corr=Net.rebase(frames,sample,c.netRemoteTarget??onlineTimeline.play,c.netRemoteCorrection);if(corr){c.netRemoteCorrection=corr;Net.append(n.remoteCorrections,Math.hypot(corr.x,corr.y));}}
  if(!first&&!teleport&&c===race.player&&!c.netPrediction&&c.netSpecialCorrection){const corr=Net.rebase(frames,sample,c.netSpecialTarget??null,c.netSpecialCorrection,true,race.trackId==='colazione-turbo');if(corr)c.netSpecialCorrection=corr;}
  frames.push(sample);if(frames.length>20)frames.shift();
  c.seasonRenderLift=r.srl??0;c.netX=r.x;c.netY=r.y;c.netA=r.a;c.netAt=now;c.netState=r;c.netSteer=r.st||0;
  c.speed=r.s;c.p=r.p;c.lastP=r.p;c.routeStableP=r.p;c.lapsCompleted=r.l;if(Array.isArray(r.flags))c.flags=r.flags.slice();c.lapGateBlocked=!!r.lapGateBlocked;c.shortcutEntered=r.se||0;c.shortcutCompleted=r.sc||0;c.shortcutFailed=r.sf||0;c.oilHits=r.oh||0;c.jump=r.j;c.jumpTotal=r.jt;c.boost=r.bo;
  if(c===race.player&&prior&&!!(r.jm>0)!==!!(prior.jm>0))onlineTrace('jamTransition',{active:r.jm>0,phase:r.p,speed:r.s,incomingTick:state.tick});c.jamTimer=r.jm||0;c.item=r.it;if(race.clawChargesV1)c.clawCharges=r.it==='claw'?Math.max(0,Math.min(3,Number.isInteger(r.clawCharges)?r.clawCharges:0)):0;if(race.shieldV1){c.shield=Number(r.shield)||0;const breaks=Number(r.shieldBreak)||0;if(breaks>(c.shieldBreak||0)&&prior){c.shieldBreakAt=race.time;if(c===race.player)SND.sfx('shieldBreak');}if(c.shield>0)c.shieldBreakAt=null;c.shieldBreak=breaks;}c.done=r.d;c.finishTime=r.ft??null;c.tableFalling=r.tf;c.tableSpin=r.ts;c.tableFallImpact=r.tfi;
  c.gardenBranch=r.gb||null;c.gardenCandidate=r.gc?{id:r.gc}:null;c.gardenFall=r.gf||0;c.gardenFallLatched=!!r.gfl;c.gardenFallStartHeight=r.gfh||0;c.gardenGrip=r.gg??1;c.gardenSpeed=r.gs??1;c.gardenShardBump=r.gsb||0;c.gardenSurface=r.gmat||null;c.onBridge=!!r.db;c.deskExitRamp=!!r.de;c.boxTransit=Number(r.bt)||0;c.boxEntryPose=r.bp&&Number.isFinite(r.bp.x)&&Number.isFinite(r.bp.y)?r.bp:null;c.bridgeExitVisual=Number(r.bev)||0;c.rampEntryVisual=!!r.rev;
  c.oilSpin=r.os;c.oilSpinDir=r.od;c.wheelPhase=r.wp;c.hitYaw=r.hy;c.steer=r.st;c.skidVX=r.svx;c.skidVY=r.svy;c.shortcutRespawns=r.sr??0;c.lastPenaltyReason=r.pe||'';c.bridgeFalling=r.bf||0;c.claw=r.cl||0;c.clawTarget=Number.isInteger(r.ct)?race.cars[r.ct]||null:null;window.TTRRacePowerups.clawVisualRead(c,r,race,prior);
  c.pickupsCollected=r.pc??c.pickupsCollected??0;c.gardenRockHits=r.gh??0;c.gardenPebbleHits=r.gp??0;c.gardenShardHits=r.gsh??0;c.rampBoosts=r.rb||0;c.environmentContacts=r.ec||0;c.environmentBallHits=r.eb||0;c.items_turbo=r.ut||0;c.items_oil=r.uo||0;c.items_claw=r.uc||0;
  if(race.palco)palcoCar(c,r,prior,sample.ms);
  if(c===race.player&&prior&&race.countdown<=0){if(teleport)SND.sfx('respawn');else if(r.tf>0&&!prior.tf)SND.sfx('fall');else if(r.tfi&&!prior.tfi)SND.sfx('fallImpact');else if(r.rb>prior.rb)SND.sfx('ramp');else if(r.j>0&&!prior.j)SND.sfx('spoon');else if(!r.j&&prior.j)SND.sfx('landing');else if(r.os>0&&!prior.os)SND.sfx('oilSkid');else if(r.jm>0&&!prior.jm)SND.sfx('jamSurface');else if(r.l>prior.l)SND.sfx('lap');else if(r.it&&!prior.it)SND.sfx('pickup');else if(!state.contacts&&(r.hvx||r.hvy)&&Math.hypot(r.hvx||0,r.hvy||0)>Math.hypot(prior.hvx||0,prior.hvy||0)+25)SND.sfx('impact');}
  if(c!==race.player&&prior&&race.countdown<=0&&!teleport&&Math.hypot(r.x-(race.player.netX??race.player.x),r.y-(race.player.netY??race.player.y))<140&&now-(n.lastRemoteCueAt??-Infinity)>150){let cue=null;if(r.uc>prior.uc&&r.cl>0&&Number.isInteger(r.ct)&&(r.ct!==prior.ct||!(prior.cl>0)||r.cl>prior.cl))cue='claw';else if(r.uo>prior.uo)cue='oil';else if(r.ut>prior.ut||r.bo>0&&!prior.bo)cue='turbo';else if(race.shieldV1&&r.shieldBreak>prior.shieldBreak)cue='shieldBreak';else if(race.shieldV1&&r.shield>0&&!(prior.shield>0))cue='shieldOn';else if(r.os>0&&!prior.os)cue='oilSkid';else if(r.jm>0&&!prior.jm)cue='jamSurface';if(cue){SND.sfx(cue);n.lastRemoteCueAt=now;n.remoteAudioCues=(n.remoteAudioCues||0)+1;}}
  const unsafe=c===race.player&&(!onlineCanPredict(c)||onlineUnsafePrediction(r,state.cars,wasPredicted?155:180));
  if(unsafe)c.netUnsafeUntil=now+220;
  if(c===race.player&&!unsafe&&now>=(c.netUnsafeUntil||0)&&!onlineResumeUntil){
   const base={x:r.x,y:r.y,a:r.a,speed:r.s,jam:r.jm||0,boost:r.bo||0,slip:r.sl||0,hitYaw:r.hy||0,hvx:r.hvx||0,hvy:r.hvy||0,svx:r.svx||0,svy:r.svy||0,exit:r.ex||0,p:r.p,miss:r.bm||0};
   // Replay only a bounded visual lead; command acknowledgements identify the
   // controls already consumed by the server. Never replay authoritative effects.
   const near=race.cars.some(o=>o!==c&&o.netState&&Net.groundPair(r,o.netState)&&Net.nearWeight(r,o.netState)>.5),debt=state.server?.debtMs??0;
   const tickMs=state.tick*1000/60,lead=Net.replayLead(state.tick,c.netPoseMs??c.netPrediction?.ms??onlineTimeline.localPlay,onlineRttMs,debt,near);
   const snapshotAt=now-Math.min(100,Math.max(0,(onlineRttMs??90)/2));
   let ctl={steer:r.st||0,gas:r.gas!==false,brake:!!r.br};const pending=onlineInputHistory;
   for(let ms=0;ms<lead;ms+=1000/60){const at=snapshotAt+ms;for(const h of pending){if(h.at<=at)ctl=h.ctl;else break;}onlineAdvanceDrive(base,c,ctl,Math.min(1000/60,lead-ms)/1000);}
   base.ms=tickMs+lead;c.netRender=null;c.netSpecialCorrection=null;c.netSpecialTarget=null;c.netPrediction=base;c.netNear=near;const err=first||teleport?0:Math.hypot(visual.x-base.x,visual.y-base.y);n.maxCorrection=Math.max(n.maxCorrection,err);Net.append(n.corrections,err);if(!first&&!teleport&&!c.done&&race.countdown<=0)Net.append(near?n.correctionNear:n.correctionFar,err);
   c.netCorrection=first||teleport?{x:0,y:0,a:0}:Net.correction(visual,base);
   if(!first&&!teleport&&!c.done){Net.append(n.yawErrors??=[],Math.abs(c.netCorrection.a)*180/Math.PI);if(err>160){n.resyncs=(n.resyncs||0)+1;onlineTrace('localResync',{error:+err.toFixed(2),phase:r.p});c.netCorrection={x:0,y:0,a:0};}}
   if(err>25)onlineTrace('localCorrection',{error:+err.toFixed(2),leadMs:+lead.toFixed(1),incomingTick:state.tick,debtMs:debt,near,phase:r.p},100);

  }else {if(c===race.player&&c.netPrediction){c.netSpecialTarget=c.netPoseMs??null;const handoff=Net.pose(frames,c.netSpecialTarget,100,true);c.netSpecialCorrection=handoff?Net.correction(visual,handoff):null;}c.netPrediction=null;c.netCorrection=null;}
  if(c===race.player&&wasPredicted!==!!c.netPrediction)n.predictionSwitches=(n.predictionSwitches||0)+1;
  // These are snapshot observations, not authoritative per-step telemetry.
  if(perfEnabled&&race.countdown<=0){const m=perfCars[c.id]??={id:c.id,model:c.profile.name,seconds:0,sum:0,max:0,ramps:0,lapTimes:[],lapStart:0,source:'server-snapshots'};m.seconds+=delta;m.sum+=Math.abs(r.s)*delta;m.max=Math.max(m.max,Math.abs(r.s));m.ramps=c.rampBoosts;perfSyncCounters(c,m);if(Array.isArray(r.lt)){m.lapTimes=r.lt.map((v,i)=>+(v-(r.lt[i-1]||0)).toFixed(3));m.lapStart=r.lt.at(-1)||0;}else if(prior&&r.l>prior.l){m.lapTimes.push(+(race.time-m.lapStart).toFixed(3));m.lapStart=race.time;}}
 }
 if(Array.isArray(state.pickups))race.pickups.forEach((p,i)=>{p.cool=state.pickups[i]??p.cool});
 if(Array.isArray(state.oils))race.oils=state.oils;if(Array.isArray(state.effects))race.effects=state.effects;onlineQueueEnvironment(state);
 if(race.palco)palcoFollow(state);
 syncAudio();
}
function onlineQueueEnvironment(state){
 const frames=race.netEnvironmentFrames??=[];const previous=race.netEnvironmentLatest;
 const environment=state.environment&&previous?{...state.environment,log:state.environment.log??previous.log,logDropped:state.environment.logDropped??previous.logDropped,contactsByKind:state.environment.contactsByKind??previous.contactsByKind,contactSeconds:state.environment.contactSeconds??previous.contactSeconds}:state.environment;
 frames.push({ms:state.tick*1000/60,environment,marketEvents:state.marketEvents,season:state.season,seasonTrack:state.trackId});if(frames.length>24)frames.shift();
 race.netEnvironmentLatest=environment;race.netMarketLatest=state.marketEvents;
}
function onlineRenderEnvironment(target){
 if(race.palco&&target!==null&&race.regole3d&&!race.extraR11)window.TTRRegole3D.di(race,'sparsi')?.legge(race,race.palco.loose,target);
 const frames=race.netEnvironmentFrames;if(!frames?.length||target===null)return;
 const frame=Net.environmentPose(frames,target);if(!frame)return;
 if(isSeason()){if(!(race.regole3d&&window.TTRRegole3D.di(race,'eventi')===false))DR.applyNet(race,props,frame.season,SND);}else window.TTREnvironmentEvents.applyNet(race.environmentEvents,frame.environment,props,race,SND);
 if(Array.isArray(frame.marketEvents))race.marketEvents=frame.marketEvents;
}
function onlineUnsafePrediction(r,cars,nearRadius=155){if(!r||r.swet||r.db||r.gc||r.gfl||r.jm>0||r.sl>0||r.cl>0||r.bt>0||r.tf>0||r.height>8&&!race.online3d?.prevedi||race.online3d?.pericolo?.(r.x,r.y)||r.os>0||Math.hypot(r.hvx||0,r.hvy||0)>12)return true;return cars.some(o=>o.i!==r.i&&!o.d&&Math.hypot(o.x-r.x,o.y-r.y)<nearRadius)||props.some(o=>(o.solid||isSeason()&&(o.movable||o.seasonEvent||o.laundrySpill))&&!o.pocketed&&Math.hypot(o.x-r.x,o.y-r.y)<Math.min(190,(o.r||25)+65));}
function onlineCanPredict(c){return (!race.extraR11||race.online3d?.prevedi)&&!c.done&&(!race.r40Elimination||race.r40Elimination.phase==='race')&&race.countdown<=0&&performance.now()>=(c.netContactUntil||0)&&!(c.tableFalling>0)&&!c.boxTransit&&!c.onBridge&&!c.gardenCandidate&&!c.gardenFallLatched&&!c.rampEntryVisual&&!(c.bridgeExitVisual>0)&&!(c.claw>0)&&!(c.bridgeFalling>0)&&!(c.oilSpin>0)&&!(c.jump>0)&&!(c.deskExitRamp);}
function onlineAdvanceDrive(p,c,ctl,dt){
 const pr=c.profile,inJam=isBreakfast()&&jamHit(p,jamPatch);p.jam=inJam?.85:Math.max(0,p.jam-dt);
 const seasonSurface=isSeason()?DR.surface({p:p.p,routeStableP:p.p}):{speed:1,grip:1};const vmax=pr.max*seasonSurface.speed,acc=pr.acc*(p.jam>0?.4:1),boost=p.boost>0;p.boost=Math.max(0,p.boost-dt);p.slip=Math.max(0,p.slip-dt);p.miss=Math.max(0,p.miss-dt);
 ctl=K.r45Control(p.speed,ctl,c.profile);
 p.speed=stepDriveSpeed(p.speed,ctl,dt,{max:vmax,acc,gripFactor:pr.gripFactor,brakeFactor:pr.brakeFactor},boost&&p.jam<=0,race.turboSpintaV1===true);
 if(p.jam>0)p.speed=Math.sign(p.speed)*Math.min(Math.abs(p.speed),Math.max(Math.max(54,vmax*.46),Math.abs(p.speed)-385*dt));
 if(p.miss>0)p.speed=Math.sign(p.speed)*Math.min(Math.abs(p.speed),100);
 const exit=Math.max(0,p.exit||0),dur=isDesk()?DR.exitAssistDuration:BR.exitAssistDuration;
 if(exit>0&&p.speed>0){const u=clamp(1-exit/dur,0,1);p.speed=Math.min(p.speed,vmax*(.40+.60*u*u*(3-2*u)));}
 const nearest=!isBreakfast()?nearestTrackWindow(p,points,p.p,.047):nearestCourse(p,points);if(Number.isFinite(nearest.p)&&!nearest.shortcut)p.p=nearest.p;const surface=offTrackDynamics(nearest.distance);
 if(surface.outside)p.speed*=Math.max(.93,1-(1-surface.speedFactor)*dt*1.9);
 const bathGrip=isBath()?Bath.wetGrip(p):race.online3d?.prevedi&&window.TTRRegole3D.di(race,'presa')?.(p,race,palcoOra(p.ms))||1,oldA=p.a;
 if(isBath()&&p.speed>0)p.speed=Math.max(0,p.speed-95*Bath.gradeAt(p.p)*dt);
 const turn=pr.turn*(.24+clamp(Math.abs(p.speed)/160,0,1)*.76)*(p.slip>0?.38:1)*surface.grip*bathGrip*seasonSurface.grip*(pr.gripFactor||1);
 if(exit>0&&p.speed>0&&!ctl.brake&&!ctl.pedal){const blend=clamp(1-exit/dur,0,1),target=(isDesk()?D:B).tangent(p.p+.005),corr=clamp(angleDiff(target,p.a),-.55,.55);p.a+=corr*Math.min(1,dt*4*(1-blend)*(1-.65*Math.min(1,Math.abs(ctl.steer))));p.a+=ctl.steer*turn*(.65+.35*blend)*dt;}else p.a+=ctl.steer*turn*(p.speed>=0?1:-.7)*dt;
 p.exit=Math.max(0,exit-dt);p.a+=p.hitYaw*dt;p.hitYaw*=Math.exp(-4*dt);
 if(isBath()&&bathGrip<1&&p.speed>0&&p.slip>0){const lat=Math.sin(oldA-p.a)*p.speed*(1-bathGrip)*1.35;p.svx-=Math.sin(p.a)*lat;p.svy+=Math.cos(p.a)*lat;const skid=Math.hypot(p.svx,p.svy),cap=Math.max(18,p.speed*.27);if(skid>cap){p.svx*=cap/skid;p.svy*=cap/skid;}}
 const slide=Math.exp(-(p.slip>0?.95:5.6)*(pr.gripFactor||1)*(pr.stabilityFactor||1)*bathGrip*dt);if(p.speed>0&&!(p.slip>0)){const skid=K.r45Skid(p.svx,p.svy,oldA,p.a,p.speed,surface.grip*bathGrip*(typeof seasonSurface==="undefined"?1:seasonSurface.grip)*(pr.gripFactor||1),pr.stabilityFactor,dt,race.drivingV2===true&&!K.arcadeRecoveryProtected(c)&&!c.onBridge&&!c.bridgeFalling&&!c.bridgeFallAudit&&!(c.impactGrace>0)&&!p.jam&&!p.exit&&!p.miss,!!ctl.pedal);p.svx=skid.x;p.svy=skid.y;}else{p.svx*=slide;p.svy*=slide;}
 p.x+=(Math.cos(p.a)*p.speed+p.hvx+p.svx)*dt;p.y+=(Math.sin(p.a)*p.speed+p.hvy+p.svy)*dt;const air=race.online3d?.prevedi&&window.TTRRegole3D.di(race,'deriva')?.(p.x,p.y,palcoOra(p.ms),race);if(air){p.x+=air[0]*dt;p.y+=air[1]*dt;}const hit=Math.exp(-6*(pr.stabilityFactor||1)*dt);p.hvx*=hit;p.hvy*=hit;
}
// Negotiated lab scenes, and circuits with `online.recupera`: if a foreground render stall outruns retained
// snapshots, discard obsolete presentation history instead of freezing it.
// This changes no server tick, simulation, input or countdown.
function onlineLabRecoverPresentation(r,t,now,foreground,resuming){
 if(!(r?.extraR11||r?.online3d?.recupera)||!foreground||resuming||r.finished||r.countdown>0||!Number.isFinite(t.offset)||!Number.isFinite(t.lastTick)||!Number.isFinite(t.lastAt)||now-t.lastAt>350||!Number.isFinite(t.play))return false;
 const latest=t.lastTick*1000/60,desired=Math.min(latest,now-t.offset-t.delay);
 if(!Number.isFinite(desired)||desired-t.play<600)return false;
 t.play=desired;t.localPlay=desired;
 for(const c of r.cars){c.netPoseMs=desired;c.netRemoteTarget=desired;c.netSpecialTarget=desired;c.netSpecialCorrection=null;c.netRemoteCorrection=null;c.netPrediction=null;c.netCorrection=null;c.netNearWeight=0;}
 return true;
}
function onlineGuestStep(dt){
 if(!race||race.mode!=='online')return;
 if(!race.finished){const now=performance.now();if(onlineLabRecoverPresentation(race,onlineTimeline,now,!document.hidden&&!race.paused&&innerHeight<=innerWidth,!!onlineResumeUntil))onlineNetStats.labPresentationResets=(onlineNetStats.labPresentationResets||0)+1;const target=Net.playback(onlineTimeline,now,dt),debt=onlineNetStats.server?.debtMs??0;
  const localTarget=Net.localPlayback(onlineTimeline,now,onlineRttMs,dt,debt),latest=(onlineTimeline.lastTick??0)*1000/60;
  onlineHold('remote',target!==null&&target>=latest+99,{reserveMs:onlineTimeline.reserve,debtMs:debt});onlineRenderEnvironment(target);
  for(const c of race.cars){if(c.netX===undefined)continue;const stale=now-c.netAt>350||!!onlineResumeUntil;
   if(c===race.player&&stale&&!c.done){onlineNetStats.staleFrames++;onlineTrace('stale',{ageMs:Math.round(now-c.netAt)},250);}
   if(c===race.player&&onlineCanPredict(c)&&!stale&&c.netPrediction){const p=c.netPrediction,limit=latest+(debt>250?75:100),goal=Math.min(limit,Net.localHorizon(p.ms,localTarget,latest,dt));let remain=Math.max(0,Math.min(dt*1.25,.10,(goal-p.ms)/1000));if(dt>0){if(remain<dt*.15)onlineNetStats.predictionHeldFrames++;onlineHold('local',remain<dt*.15,{predictionMs:Math.round(p.ms-latest),debtMs:debt});}const ctl=onlineLocalInput();while(remain>1e-6){const step=Math.min(1/60,remain);onlineAdvanceDrive(p,c,ctl,step);p.ms+=step*1000;remain-=step;}
    const correction=c.netCorrection||{x:0,y:0,a:0};Net.decay(correction,dt,Net.correctionLimit(p.speed,c.netNear));c.x=p.x+correction.x;c.y=p.y+correction.y;c.a=p.a+correction.a;c.netPoseMs=p.ms;c.netRender={...c.netFrames.at(-1)?.visual,x:c.x,y:c.y,a:c.a,speed:p.speed,jump:c.jump,onBridge:c.onBridge,tableFalling:c.tableFalling,boxTransit:c.boxTransit};continue;}
   if(c===race.player&&stale){onlineHold('local',true,{stale:true,debtMs:debt});c.netPrediction=null;continue;}
   const safeLocal=localTarget===null?null:Math.min(localTarget,latest+100);
   const me=race.player?.netState,weight=c!==race.player&&me&&c.netState&&Net.groundPair(me,c.netState)?Net.nearWeight(me,c.netState):0;
   c.netNearWeight=(c.netNearWeight||0)+(weight-(c.netNearWeight||0))*Math.min(1,dt*3.5);
   const shared=race.player.netPoseMs??safeLocal;const desired=target===null?shared:shared===null?target:target+(shared-target)*c.netNearWeight;
   // Do not jump the playback clock when a nearby rival enters/leaves range.
   const remoteTarget=c.netRemoteTarget==null?desired:desired==null?c.netRemoteTarget:Net.followPlayback(c.netRemoteTarget,desired,latest+Net.REMOTE_EXTRA_MS,dt,c.netNearWeight>.25,latest);
   
   const special=!!(c.onBridge||c.jump>0||c.rampEntryVisual||c.bridgeExitVisual>0||c.bridgeFalling>0||c.tableFalling>0||c.boxTransit||c.deskExitRamp);const flightExtra=c===race.player&&race.trackId==='colazione-turbo'&&!stale&&c.onBridge&&c.jump>0&&now>=(c.netContactUntil||0)&&debt<75?Net.breakfastFlightLimit(c.netFrames):100;
   const flightTarget=flightExtra>100?Math.max(localTarget??latest,latest+Math.max(0,now-c.netAt)+Math.min(25,(onlineRttMs??90)/2)-20):localTarget;
   const localPoseTarget=Net.localHorizon(c.netPoseMs??c.netSpecialTarget,flightTarget,latest,dt,special,flightExtra);const pose=Net.pose(c.netFrames,c===race.player?localPoseTarget:remoteTarget,c===race.player?flightExtra:Net.REMOTE_EXTRA_MS,c===race.player);if(!pose)continue;c.netRemoteTarget=remoteTarget;
   if(c===race.player){if(dt>0){const held=c.netSpecialTarget!=null&&localPoseTarget<=c.netSpecialTarget+1e-6;onlineHold('local',held,{special:true,debtMs:debt});if(held&&!c.done&&race.countdown<=0)onlineNetStats.renderLocalHolds=(onlineNetStats.renderLocalHolds||0)+1;}const previousPose=Net.pose(c.netFrames,c.netSpecialTarget??c.netPoseMs??localPoseTarget,flightExtra,true)||pose;const correction=c.netSpecialCorrection??=Net.correction(c,previousPose);if(Math.hypot(correction.x,correction.y)>160){onlineNetStats.resyncs=(onlineNetStats.resyncs||0)+1;onlineTrace('localResync',{error:Math.hypot(correction.x,correction.y),special});correction.x=correction.y=correction.a=0;}c.netSpecialTarget=localPoseTarget;c.netPoseMs=localPoseTarget;Net.decay(correction,dt,Net.correctionLimit(pose.s));c.x=pose.x+correction.x;c.y=pose.y+correction.y;c.a=pose.a+correction.a;}else{const correction=c.netRemoteCorrection??={x:0,y:0,a:0};if(special)Net.limitOffset(correction,52);Net.decay(correction,dt,Net.correctionLimit(pose.s,true));c.x=pose.x+correction.x;c.y=pose.y+correction.y;c.a=pose.a+correction.a;}c.netRender={...(pose.visual||{}),x:c.x,y:c.y,a:c.a,speed:pose.s};
  }const projected=Net.smoothVisualSeparation(race.cars,dt);if(projected.count){onlineNetStats.visualOverlapFrames++;onlineNetStats.maxVisualOverlap=Math.max(onlineNetStats.maxVisualOverlap,projected.max);}if(projected.remaining){onlineNetStats.visualResidualFrames++;onlineNetStats.maxVisualResidual=Math.max(onlineNetStats.maxVisualResidual,projected.residual);}const v=race.player?.netRender,n=onlineNetStats;if(v&&dt>0&&race.countdown<=0&&!race.player.done){const last=n.lastVisual;if(last&&last.sr===race.player.shortcutRespawns&&Math.abs(v.speed)>80&&Math.abs(last.speed)>80&&dt<.05){const yaw=Math.abs(angleDiff(v.a,last.a))*180/Math.PI/dt;Net.append(n.yawRates??=[],yaw);if(yaw>360)onlineTrace('visualYaw',{degPerSec:+yaw.toFixed(1),phase:race.player.p,steer:onlineLocalInput().steer},150);const rate=Math.hypot(v.x-last.x,v.y-last.y)/(dt*Math.abs(v.speed));Net.append(n.visualRates,rate);if(rate>1.5||rate<.35)onlineTrace('visualPace',{ratio:+rate.toFixed(2),speed:+v.speed.toFixed(1),phase:race.player.p,debtMs:debt,mode:race.player.netPrediction?'predict':'interpolate',leadMs:Math.round((race.player.netPoseMs??latest)-latest),snapshotAgeMs:Math.round(now-race.player.netAt)},150);}n.lastVisual={x:v.x,y:v.y,a:v.a,speed:v.speed,sr:race.player.shortcutRespawns};}else if(race.player?.done)n.lastVisual=null;onlineGuestSendInput(false);onlineRetryItem();
 }syncAudio();
}
function onlineAuthoritativeState(){
 const cars=race.cars.map(c=>({...window.TTRRacePowerups.clawVisualRow(race,c),...(race.clawChargesV1?{clawCharges:c.item==='claw'?Math.max(0,Math.min(3,c.clawCharges??3)):0}:{}),...window.TTRRacePowerups.shieldRow(race,c),i:c.id,x:+c.x.toFixed(2),y:+c.y.toFixed(2),a:+c.a.toFixed(5),s:+c.speed.toFixed(2),p:c.p,l:c.lapsCompleted,j:c.jump,jt:c.jumpTotal,bo:c.boost,it:c.item,d:c.done,ft:c.finishTime,tf:c.tableFalling||0,ts:c.tableSpin||0,tfi:!!c.tableFallImpact,os:c.oilSpin||0,od:c.oilSpinDir||0,wp:c.wheelPhase||0,hy:c.hitYaw||0,st:c.steer||0,svx:c.skidVX||0,svy:c.skidVY||0,sr:c.shortcutRespawns||0,pe:c.lastPenaltyReason||'',db:!!c.onBridge,de:!!c.deskExitRamp,bt:c.boxTransit||0,bp:c.boxEntryPose||null,bev:c.bridgeExitVisual||0,rev:!!c.rampEntryVisual,hvx:c.hitVX||0,hvy:c.hitVY||0,sl:c.slip||0,jm:c.jamTimer||0,ex:c.boxExitAssist||c.deskExitAssist||0,bm:c.bridgeMissPenalty||0,rb:c.rampBoosts||0,ec:c.environmentContacts||0,eb:c.environmentBallHits||0,ut:c.items_turbo||0,uo:c.items_oil||0,uc:c.items_claw||0,bf:c.bridgeFalling||0,cl:c.claw||0,ct:c.clawTarget?.id??null,gas:onlineRemoteInputs[c.id]?.gas??true,br:onlineRemoteInputs[c.id]?.brake??false}));
 return {trackId:race.trackId,environment:window.TTREnvironmentEvents.net(race.environmentEvents,props),time:race.time,countdown:race.countdown,cars,pickups:race.pickups.map(p=>p.cool),oils:race.oils.map(o=>({x:o.x,y:o.y,t:o.t,r:o.r,owner:o.owner,phase:o.phase,deskDeck:!!o.deskDeck,bathBrushOil:!!o.bathBrushOil})),finished:race.finished,effects:race.effects.slice(-16).map(({kind,x,y,t,ttl,nx,ny,intensity})=>({kind,x,y,t,ttl,nx,ny,intensity})),bridgeEvents:(race.bridgeEvents||[]).slice(-24),recoveries:(race.recoveryHistory||[]).slice(-8).map(({car,reason,time,lap,x,y,phase})=>({car,reason,time,lap,x,y,phase}))};
}

function onlineFinish(){} // only the server decides results
function onlineQuit(){
 onlineCloseChoices();
 if(race?.mode==='online'){onlinePreserveReport();perfArchiveCompleted(race);}
 onlineCloseConnection();$('onlineModal').hidden=true;if(!race)startMenuMusic();
 if($('pauseBtn')){$('pauseBtn').textContent='Ⅱ';$('pauseBtn').setAttribute('aria-label','Pausa');}
}
var r34Ranked=null,r34Match=null,r34Rating=null;
var r35Feature=false,r35Event=null,r35EventSlot=null;
var r38Rewards=false,r38Busy=false,r38Generation=0,r38Reward=null;
function r38Cloud(){return window.TTRR31Cloud.create({url:window.TTR_R31_CONFIG?.url,store:localStorage});}
async function r38Ticket(kind){if(r38Busy||r34Ranked?.busy()||!r38Rewards||!onlineEnvironmentSupported||onlineSocket?.readyState!==WebSocket.OPEN)return;const find=kind==='find_event_rewarded',room=onlineSession?.code||null;if(find?(room||onlineLobbyPending):(!r35Event?.rewarded||!room||onlineSession.started||r35Event.locked))return;const socket=onlineSocket,g=r38Generation;r38Busy=true;r35Refresh();r34RankedRefresh();try{const cloud=r38Cloud();if(!cloud.configured||!cloud.hasSession())throw Error('Accedi ad Account & Cloud per ottenere premi.');const result=await cloud.call('race/ticket');if(g!==r38Generation||socket!==onlineSocket||socket.readyState!==WebSocket.OPEN||room!==(onlineSession?.code||null)||(find&&onlineLobbyPending)||(!find&&onlineSession.started))return;if(!window.TTRR34Ranked.ticketOK(result?.ticket))throw Error('Ticket non valido');if(find){onlineLobbyPending=true;clearTimeout(onlineAckTimer);onlineAckTimer=setTimeout(()=>{if(!onlineSession&&onlineLobbyPending){onlineCloseConnection();onlineRefreshRoom();onlineStatus('Accesso evento scaduto.');}},12000);onlineSend({type:kind,ticket:result.ticket,car:Number($('onlineCar').value),capacity:Number($('onlineCapacity').value)});}else onlineSend({type:'ready',ready:true,ticket:result.ticket});}catch(e){if(g===r38Generation)onlineStatus(e.message||'Cloud non disponibile');}finally{if(g===r38Generation){r38Busy=false;onlineRefreshRoom();}}}
function r38PaintReward(){if(!r38Reward||!race?.finished||race.mode!=='online'||!r35Event?.rewarded)return;const panel=$('screen')?.querySelector('.resultsPanel');if(!panel)return;let p=panel.querySelector('#r38Reward');if(!p){p=document.createElement('p');p.id='r38Reward';p.style.cssText='font-size:clamp(10px,1.8vh,14px);color:#ffdc42;margin:2px';panel.append(p);}p.textContent=r38Reward.error?'Premi in attesa di sincronizzazione':r38Reward.reward?'Nuova livrea sbloccata!':r38Reward.duplicate?'Risultato già registrato':r38Reward.credited?'Progresso settimanale aggiornato':'Evento non completato: nessun progresso';}

function r35Refresh(){const b=$('r35EventFind');if(b){b.disabled=r38Busy||r34Ranked?.busy()||!r35Feature||!onlineEnvironmentSupported||onlineSocket?.readyState!==WebSocket.OPEN||!!onlineSession||onlineLobbyPending;b.title=b.disabled?'Evento non disponibile sul server':'Evento settimanale non classificato';}const rb=$('r38EventFind');if(rb)rb.disabled=!r38Rewards||r38Busy||r34Ranked?.busy()||!onlineEnvironmentSupported||onlineSocket?.readyState!==WebSocket.OPEN||!!onlineSession||onlineLobbyPending||!r38Cloud().configured||!r38Cloud().hasSession();if(r38Busy&&r35Event?.rewarded)$('onlineReady').disabled=true;if(r35Event&&onlineSession){$('onlineTrack').disabled=true;$('onlineCapacity').disabled=true;if(r35Event.forcedCar!==null||r35Event.locked)$('onlineCar').disabled=true;onlineRefreshCapacity();onlineSyncSelectors();}let info=$('r35EventInfo');if(!info&&$('onlineMembers')){info=document.createElement('p');info.id='r35EventInfo';info.style.cssText='font-size:clamp(10px,2.1vh,14px);color:#ffdc42;margin:3px 0;text-align:center';$('onlineMembers').before(info);}if(info){info.hidden=!r35Event||!onlineSession||!!onlineSession.started;info.textContent=r35Event?r35Event.name+' · Gara '+r35Event.leg+'/'+r35Event.legs+' · '+(r35Event.pure?'Nessun power-up':'Tutti i power-up')+(r35Event.rewarded?' · Premi account':' · Ospiti, senza premi'):'';}}
function r35PaintResult(){if(!r35Event?.result||!race?.finished||race.mode!=='online')return;const text=window.TTRR35Events.resultText(r35Event,r35EventSlot);const panel=$('screen')?.querySelector('.resultsPanel');if(!panel||!text)return;let p=panel.querySelector('#r35EventResult');if(!p){p=document.createElement('p');p.id='r35EventResult';p.style.cssText='font-size:clamp(10px,1.8vh,14px);margin:2px 0;color:#ffdc42;text-align:center';panel.append(p);}p.textContent=text;let b=panel.querySelector('#r35Standings');if(!b){b=document.createElement('button');b.type='button';b.id='r35Standings';b.className='btn secondary';b.textContent='CLASSIFICA EVENTO';(panel.querySelector('.menu-row')||panel).append(b);}const event=r35Event,members=onlineSession?.grid||onlineSession?.members||[];b.onclick=()=>window.TTRR35Events.showStandings(event,members,r35EventSlot);const back=$('r24ReturnLobby');if(back)back.textContent=r35Event.result.final?'CONCLUDI EVENTO':'PROSSIMA MANCHE';}

function r34PaintRating(){if(!r34Match||r34Rating?.match!==r34Match||!race?.finished||race.mode!=='online')return;const host=$('screen')?.querySelector('.resultsPanel');if(!host)return;let e=host.querySelector('#r34Rating');if(!e){e=document.createElement('p');e.id='r34Rating';host.append(e);}const d=r34Rating;e.textContent=d.void?'Gara non classificata: sostituzione temporanea CPU':d.error?'Classifica: risultato in attesa di sincronizzazione':Number.isFinite(d.rating)&&Number.isFinite(d.delta)?`Rating ${d.rating} RP (${d.delta>=0?'+':''}${d.delta})`+(Number.isSafeInteger(d.psEarned)&&d.psEarned>0?` · +${d.psEarned} PS`:''):'Risultato registrato; consulta il profilo.';}
function r34RankedRefresh(){const b=$('r34RankedFind');if(b){b.disabled=r38Busy||!r34Ranked?.available()||!!onlineSession||onlineLobbyPending;b.title=b.disabled?'Richiede account, connessione e server classificato':'Gara classificata';}const r=$('onlineReady');if(r&&r34Ranked?.ranked())r.disabled=r34Ranked.busy()||!onlineEnvironmentSupported||!!onlineResumeUntil||onlineSocket?.readyState!==WebSocket.OPEN||!onlineSession||!!onlineSession.started;}
var r40Feature=false,r40RankFeature=false;
const r40Text=()=>({it:['Eliminazione','Elim. classificata','Punti','Fuori gara','Manche'],en:['Elimination','Ranked elimination','Points','Eliminated','Round'],es:['Eliminación','Elim. clasificatoria','Puntos','Eliminado','Manga'],fr:['Élimination','Élim. classée','Points','Éliminé','Manche'],de:['Eliminierung','Rang-Eliminierung','Punkte','Ausgeschieden','Runde'],pt:['Eliminação','Elim. competitiva','Pontos','Eliminado','Manga']}[window.TTRI18N.getLang()]||['Elimination','Ranked elimination','Points','Eliminated','Round']);
function r40Clear(){const b=$('r40Scores');if(b)b.remove();}
function r40Apply(e){if(!race||!e||!Array.isArray(e.points)||e.points.length!==race.cars.length||!Array.isArray(e.active)||!e.camera||![e.camera.x,e.camera.y,e.camera.halfW,e.camera.halfH].every(Number.isFinite)||e.camera.halfW<=0||e.camera.halfH<=0||!Number.isInteger(e.round))return;const old=race.r40Elimination,duel=x=>window.TTRModeElimination.closing(x?.duel).step;race.r40Elimination=e;if(old&&old.round===e.round&&duel(e)>duel(old))SND.sfx('elimClose');for(const c of race.cars)c.eliminated=!e.active.includes(c.id);const changed=!old||old.round!==e.round||old.phase!==e.phase||old.active.join(',')!==e.active.join(',')||old.points.join(',')!==e.points.join(',');if(!changed)return;if(old&&old.phase!==e.phase&&e.phase==='celebration'&&e.points[e.winner]<e.goal)SND.sfx('elimPoint');let b=$('r40Scores');if(!b){b=document.createElement('div');b.id='r40Scores';b.style.cssText='position:fixed;top:3%;left:50%;transform:translateX(-50%);z-index:10;display:flex;gap:6px;pointer-events:none;color:#ffdc42;background:#17132bd9;border-radius:8px;padding:4px 8px;font:bold 12px system-ui';document.body.append(b);}b.textContent=r40Text()[4]+' '+e.round+' · '+e.points.map((n,i)=>(i===race.player.id?'TU':('P'+(i+1)))+': '+n+(e.active.includes(i)?'':' ×')).join('  ');}
function r40Refresh(){for(const [id,feature] of [['r40EliminationFind',r40Feature],['r40RankEliminationFind',r40RankFeature&&r34Ranked?.available()]]){const b=$(id);if(b)b.disabled=!feature||r38Busy||r34Ranked?.busy()||!!onlineSession||onlineLobbyPending||!onlineEnvironmentSupported||onlineSocket?.readyState!==WebSocket.OPEN;}if(window.TTRR41FocusElimination&&onlineEnvironmentSupported){window.TTRR41FocusElimination=false;const b=$('r40EliminationFind');if(b&&!b.disabled)b.focus();else onlineStatus(window.TTRI18N.ui('Eliminazione casuale o classificata · verifica nella lobby'));}}
function onlineWire(){
 window.TTRR24Live?.init({send:onlineSend,pickCar:onlinePickCar,open:onlineOpenPanel,quit:onlineQuit,sync:onlineSyncSelectors,returnLobby:()=>{if(!onlineSession||onlineSession.career||!race?.finished)return;mainMenu(true);onlineOpenPanel(false);onlineStatus('Attesa del rientro degli altri piloti…');onlineSend({type:'return_lobby'});}});
 onlineWireSelectors();
 for(const b of $('onlineCapacityButtons').querySelectorAll('button'))b.onclick=()=>onlineChooseCapacity(Number(b.dataset.capacity));
 $('onlineClose').onclick=()=>{onlineQuit();window.TTRR44Embedded?.leave();};
 $('onlineCreate').onclick=()=>onlineConnect('create');if($('r45CpuDifficulty'))$('r45CpuDifficulty').onchange=e=>{if(onlineSession?.organizer&&!onlineSession.public&&!onlineSession.started)onlineSend({type:'cpu_difficulty',value:e.target.value});};
 $('onlineJoin').onclick=()=>onlineConnect('join');
 $('onlinePublic').onclick=()=>onlineConnect('find_public');
 const r34Cloud=()=>window.TTRR31Cloud.create({url:window.TTR_R31_CONFIG?.url,store:localStorage});
 const r34API={get configured(){return r34Cloud().configured;},hasSession:()=>r34Cloud().hasSession(),call:(...args)=>r34Cloud().call(...args)};
 const r34Button=document.createElement('button');r34Button.id='r34RankedFind';r34Button.type='button';r34Button.textContent='Classificata';r34Button.disabled=true;$('onlinePublic').after(r34Button);const r35Button=document.createElement('button');r35Button.type='button';r35Button.id='r35EventFind';r35Button.textContent='Evento';r35Button.disabled=true;r34Button.after(r35Button);r35Button.textContent='Evento ospiti';r35Button.onclick=()=>{if(r35Feature&&!r35Button.disabled)onlineConnect('find_event');};const rb=document.createElement('button');rb.id='r38EventFind';rb.type='button';rb.textContent='Evento premi';rb.disabled=true;r35Button.after(rb);rb.onclick=()=>r38Ticket('find_event_rewarded');const eb=document.createElement('button');eb.id='r40EliminationFind';eb.type='button';eb.textContent=r40Text()[0];eb.disabled=true;rb.after(eb);eb.onclick=()=>{if(!eb.disabled)onlineConnect('find_elimination');};const er=document.createElement('button');er.id='r40RankEliminationFind';er.type='button';er.textContent=r40Text()[1];er.disabled=true;eb.after(er);er.onclick=()=>{if(!er.disabled)r34Ranked.find({car:Number($('onlineCar').value),capacity:Number($('onlineCapacity').value),elimination:true});};
 r34Ranked=window.TTRR34Ranked.create({cloud:r34API,context:()=>({socket:onlineSocket,connected:onlineEnvironmentSupported&&onlineSocket?.readyState===WebSocket.OPEN,room:onlineSession?.code||null,started:!!onlineSession?.started,pending:onlineLobbyPending}),status:onlineStatus,onChange:()=>{r34RankedRefresh();r40Refresh();},send:msg=>{if(msg.type==='find_ranked'||msg.type==='find_ranked_elimination'){onlineLobbyPending=true;onlineStatus('Accesso classificato…');clearTimeout(onlineAckTimer);onlineAckTimer=setTimeout(()=>{if(onlineLobbyPending&&!onlineSession){onlineCloseConnection();onlineRefreshRoom();onlineStatus('Accesso classificato scaduto. Riprova.');}},12000);}onlineSend(msg);}});
 r34Button.onclick=()=>{if(!r38Busy)r34Ranked.find({car:Number($('onlineCar').value),capacity:Number($('onlineCapacity').value)});};
 $('onlineReady').onclick=()=>{const p=onlineSession?.members[onlineSession.slot];if(!p)return;if(r34Ranked.ranked()){r34Ranked.ready(!p.ready);return;}if(r35Event?.rewarded&&!r35Event.locked&&!p.ready){r38Ticket('ready');return;}onlineSend({type:'ready',ready:!p.ready});};
 $('onlineStart').onclick=()=>{if(!onlineEnvironmentSupported){onlineStatus('Server non aggiornato: richiesto R22C.1-candidate.');return;}onlineSend({type:'start',track:$('onlineTrack').value});};
 $('onlineLeave').onclick=()=>{onlineQuit();if(window.TTRR44Embedded?.enabled)onlineOpenPanel(false);onlineRefreshRoom();onlineStatus('Hai lasciato la sala.')};
 $('onlineCar').onchange=()=>{onlineWished=null;if(onlineSession)onlineSend({type:'car',car:Number($('onlineCar').value)});};
 $('onlineTrack').onchange=()=>{if(onlineSession?.organizer&&!onlineSession.started)onlineSend({type:'track',track:$('onlineTrack').value});};
 $('onlineCopy').onclick=async()=>{const code=onlineSession?.code;if(!code)return;const b=$('onlineCopy'),fld=$('onlineCode');fld.value=code;if(document.activeElement===fld)fld.blur();const words={it:['CODICE COPIATO','Copia non disponibile. Codice: '],en:['CODE COPIED','Copy unavailable. Code: '],es:['CÓDIGO COPIADO','Copia no disponible. Código: '],de:['CODE KOPIERT','Kopieren nicht verfügbar. Code: '],fr:['CODE COPIÉ','Copie indisponible. Code : '],pt:['CÓDIGO COPIADO','Cópia indisponível. Código: ']}[I18N.getLang()]||['CODE COPIED','Copy unavailable. Code: '];const original=b.dataset.rc39CopyLabel||b.textContent;b.dataset.rc39CopyLabel=original;try{if(!navigator.clipboard?.writeText)throw Error('clipboard');await navigator.clipboard.writeText(code);if(onlineSession?.code!==code)return;b.textContent=words[0];clearTimeout(b.rc39CopyTimer);b.rc39CopyTimer=setTimeout(()=>{if(b.isConnected)b.textContent=original;},1800);}catch(_){onlineStatus(words[1]+code);}};
}

const keys={};

const keyDefaults={left:['ArrowLeft','KeyA'],right:['ArrowRight','KeyD'],brake:['ArrowDown','KeyS'],power:['KeyE','Enter'],pause:['Escape']};
const keyLabels={left:'Sinistra',right:'Destra',brake:'Freno / Retromarcia',power:'Power-up',pause:'Pausa'};
let keyMap=JSON.parse(JSON.stringify(keyDefaults));
const allowedKey=k=>typeof k==='string'&&/^(Arrow(Left|Right|Up|Down)|Key[A-Z]|Digit[0-9]|Space|Enter|Escape|Numpad[0-9])$/.test(k);
try{const m=JSON.parse(localStorage.getItem('ttr_keys_v1')||'null');if(m&&Object.keys(keyDefaults).every(k=>Array.isArray(m[k])&&m[k].length===keyDefaults[k].length&&m[k].every(allowedKey))&&new Set(Object.keys(keyDefaults).flatMap(k=>m[k])).size===Object.keys(keyDefaults).flatMap(k=>m[k]).length)keyMap=Object.fromEntries(Object.keys(keyDefaults).map(k=>[k,m[k]]));}catch(_){}
const keyDown=action=>!!keyMap[action]?.some(k=>keys[k]);
window.TTRKeyboard={down:keyDown};
function openKeyboardPanel(){
 if(document.querySelector('.ttr-key-panel'))return;
 releaseAllControls();for(const k in keys)delete keys[k];
 const el=document.createElement('section');el.className='ttr-key-panel';el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');el.setAttribute('aria-label','Comandi tastiera');el.innerHTML='<div class="panel"><h2>COMANDI TASTIERA</h2><p>Seleziona un tasto, poi premi il nuovo comando.</p><div data-rows></div><p data-msg aria-live="polite"></p><div class="menu-row"><button class="btn" data-reset>PREDEFINITI</button><button class="btn secondary" data-close>INDIETRO</button></div></div>';
 document.body.append(el);let pending=null;const msg=el.querySelector('[data-msg]');
 function save(){try{localStorage.setItem('ttr_keys_v1',JSON.stringify(keyMap));}catch(_){msg.textContent='Salvataggio non disponibile';}}
 function draw(){const rows=el.querySelector('[data-rows]');rows.replaceChildren();for(const k of Object.keys(keyDefaults)){const row=document.createElement('div');row.className='ttr-key-row';const label=document.createElement('span');label.textContent=keyLabels[k];row.append(label);keyMap[k].forEach((code,i)=>{const b=document.createElement('button');b.className='btn secondary';b.textContent=code.replace(/^Key/,'').replace(/^Digit/,'').replace(/^Arrow/,'');b.onclick=()=>{pending=[k,i];msg.textContent='Premi un tasto per '+keyLabels[k];};row.append(b);});rows.append(row);}}
 function close(){window.removeEventListener('keydown',capture,true);el.remove();for(const k in keys)delete keys[k];$('ttrKeyboardSettings')?.focus();}
 function capture(e){if(!pending&&e.code==='Tab'){const items=[...el.querySelectorAll('button')];const i=items.indexOf(document.activeElement);if(items.length){e.preventDefault();e.stopImmediatePropagation();items[(i+(e.shiftKey?-1:1)+items.length)%items.length].focus();}return;}if(!pending&&(e.code==='Enter'||e.code==='Space')&&el.contains(document.activeElement)){e.stopImmediatePropagation();return;}e.preventDefault();e.stopImmediatePropagation();if(e.repeat)return;if(!pending){if(e.code==='Escape')close();return;}if(!allowedKey(e.code)){msg.textContent='Tasto non supportato';return;}const [k,i]=pending;if(Object.keys(keyMap).some(a=>keyMap[a].some((v,j)=>v===e.code&&(a!==k||j!==i)))){msg.textContent='Tasto già assegnato';return;}keyMap[k][i]=e.code;pending=null;msg.textContent='Comando aggiornato';save();draw();}
 window.addEventListener('keydown',capture,true);el.querySelector('[data-close]').onclick=close;el.querySelector('[data-reset]').onclick=()=>{keyMap=JSON.parse(JSON.stringify(keyDefaults));pending=null;msg.textContent='Predefiniti ripristinati';save();draw();};draw();el.querySelector('[data-close]').focus();
}

const vehiclePalette=['#ef3d3d','#2987ee','#f4b942','#31ce98','#9447b4','#ef8f35','#f2f0e8','#2ca6bb'];
const typeNames={turbo:'TURBO',oil:'OLIO',claw:'PINZA',shield:'SCUDO'};
const track=(()=>{const c=document.createElement('canvas');c.width=WORLD_W;c.height=WORLD_H;return c;})();
const trackCtx=track.getContext('2d');
// Cached transparent deck: draw above road cars and below shortcut cars to express elevation.
const bridgeLayer=document.createElement('canvas');bridgeLayer.width=WORLD_W;bridgeLayer.height=WORLD_H;
const bridgeCtx=bridgeLayer.getContext('2d');
// FIX34: keep the full physics world; cap only the terrace's raster backing for mobile devices.
function resizeTrackBacking(){
 const ratio=circuitId==='terrazza-veloce'?Math.min(1,3072/Math.max(WORLD_W,WORLD_H)):1;
 track.width=bridgeLayer.width=Math.max(1,Math.floor(WORLD_W*ratio));
 track.height=bridgeLayer.height=Math.max(1,Math.floor(WORLD_H*ratio));
}
function setTrackBackingTransform(){
 trackCtx.setTransform(track.width/WORLD_W,0,0,track.height/WORLD_H,0,0);
 bridgeCtx.setTransform(bridgeLayer.width/WORLD_W,0,0,bridgeLayer.height/WORLD_H,0,0);
}
function drawTrackBacking(ctx,layer,x,y,w,h,dx=x,dy=y){
 const sx=layer.width/WORLD_W,sy=layer.height/WORLD_H;
 ctx.drawImage(layer,x*sx,y*sy,w*sx,h*sy,dx,dy,w,h);
}
let preparedCircuitId=circuitId;
const props=[];
const milkCerealSpills=[]; // Static environmental hazards. Owner -1 means all cars can slip.
const knifePhase=.747;
const stickyAt=trackPoint(.758),stickyAngle=tangent(.758);
const jamNormal={x:-Math.sin(stickyAngle),y:Math.cos(stickyAngle)};
const jamPatch={x:stickyAt.x+jamNormal.x*32,y:stickyAt.y+jamNormal.y*32,rx:59,ry:96,r:110,angle:stickyAngle,coverage:192,laneWidth:256}; // covers -64..+128 from road center, leaving 64 for a longer outer line
// Fase 6g: primitive grafiche importate dal modulo dedicato.
const {drawPoly,capsule,rounded,colorMix,shadow}=window.TTRCanvasPrimitives;
function route(ctx){ctx.beginPath();points.forEach((p,i)=>i?ctx.lineTo(p.x,p.y):ctx.moveTo(p.x,p.y));ctx.closePath();}
function addProp(p,t,side,r,solid=true){const at=trackPoint(p),a=tangent(p),nx=-Math.sin(a),ny=Math.cos(a);props.push({x:at.x+nx*side,y:at.y+ny*side,r,type:t,solid});}
function drawCrumb(ctx,x,y,r,seed){ctx.save();ctx.translate(x,y);ctx.rotate((seed*1.731)%Math.PI);ctx.fillStyle='#472816bd';ctx.beginPath();ctx.ellipse(2,4,r*1.12,r*.69,0,0,Math.PI*2);ctx.fill();drawPoly(ctx,[[-r*.97,-r*.3],[-r*.43,-r*.92],[r*.55,-r*.70],[r,.08],[r*.32,r*.78],[-r*.82,r*.66]],seed%3===0?'#d49448':seed%3===1?'#f2c276':'#b66d2c','#784321',1.15);ctx.strokeStyle='#fff3b8ba';ctx.lineWidth=1.05;ctx.beginPath();ctx.moveTo(-r*.5,-r*.28);ctx.lineTo(r*.28,-r*.54);ctx.stroke();ctx.restore();}
function worldInit(){
  setTrackBackingTransform();
  props.length=0;milkCerealSpills.length=0;
  if(isSeason()){props.push(...DR.createRaceProps());window.TTRSeasonVisuals.render(circuitId,trackCtx,bridgeCtx);return;}
  if(isSofa()){props.push(...window.TTRSofaVisuals.createRaceProps());window.TTRSofaVisuals.render(trackCtx,bridgeCtx);return;}
  if(isMarket()){props.push(...D.props.map(o=>({...o})),...D.movable.map(o=>({...o})));window.TTRMarketVisuals.render(trackCtx,bridgeCtx);return;}
  if(isGarden()){props.push(...D.props.map(o=>({...o,tall:true})),...D.movable.map(o=>({...o})));window.TTRGardenVisuals.render(trackCtx,bridgeCtx);return;}
  if(isDesk()){props.push(...D.props.map(o=>({...o})),...(!isBath()?D.movable.map(o=>({...o})):[]));if(isGarage()&&D.chatV22)window.TTRGarageChatV22.renderFallback(trackCtx,bridgeCtx);else (isBath()?window.TTRBathVisuals:isGarage()?window.TTRGarageVisuals:window.TTRDeskVisuals).render(trackCtx,bridgeCtx);return;}
  if(isBox()){const unique=race?.r24BilliardUniqueV1===true;props.push(...BR.obstacles(unique));const original=B.balls.slice();try{B.balls.splice(0,B.balls.length,...original.filter(o=>!BR.movableBall(o)&&(!unique||o.n!==0)));window.TTRBoxVisuals.render(trackCtx);}finally{B.balls.splice(0,B.balls.length,...original);}bridgeCtx.clearRect(0,0,WORLD_W,WORLD_H);return;}
  // Interactive props are deliberately few: props not marked solid never obstruct racing.
  addProp(.231,'mug',-188,58,true);props.at(-1).tall=true;        // Mug Bend
  // Removed confusing spiral/cereal decoration at the end of the second bend.
  addProp(.512,'orange',163,49,false);    // Orange Jump background
  const op=trackPoint(.502),oa=tangent(.502);props.push({type:'orange_bump',x:op.x+Math.sin(oa)*32,y:op.y-Math.cos(oa)*32,r:29,solid:false,jump:false,interactive:true});
  // v0.13.6.68: upright physical bowl; TWO irregular, rounded-edge milk stains.
  // Left stain is small; right stain is elongated and extends further from the bowl.
  // Neither milk puddle is an occluding sprite or a solid obstacle.
  props.push({type:'milk_cereal_cup',x:570,y:927,r:73,solid:true,scenery:false,interactive:true,tall:true});
  const cerealPatches=[
    {x:490,y:1016,rx:53,ry:28,angle:-.10,spillShape:'left'},
    {x:690,y:1028,rx:117,ry:37,angle:.07,spillShape:'right'}
  ];
  for(const p of cerealPatches){
    const spot={...p,r:Math.max(p.rx,p.ry),type:'milk_cereal_spill',owner:-1,
      solid:false,scenery:true,interactive:false};
    milkCerealSpills.push(spot);props.push(spot);
  }
  // Tipped jar attached to the jam spill, not a standing jar floating elsewhere.
  const jnx=-Math.sin(stickyAngle),jny=Math.cos(stickyAngle);
  props.push({type:'jam_spill_jar',x:jamPatch.x+jnx*198,y:jamPatch.y+jny*198,r:64,solid:true,scenery:false,interactive:true,tall:true});
  addProp(.913,'cookie',168,44,true);    // Placemat Return
  // A low breakfast knife lies transversally across the lane just before the jam.
  const sp=knifePhase,at=trackPoint(sp),a=tangent(sp),nx=-Math.sin(a),ny=Math.cos(a);
  const knifeLength=168,knifeBladeInLane=102.4; // 2/5 of 256-unit lane; stainless handle outside
  props.push({type:'knife',x:at.x+nx*126,y:at.y+ny*126,r:11,angle:Math.atan2(-ny,-nx),solid:true,interactive:true,segment:sp,length:knifeLength,bladeInLane:knifeBladeInLane,jumpBladeStart:0,jumpBladeEnd:102.4,jumpTriggerHalfAcross:10});
  // v80: locate the entrance ramp at the BEGINNING of the optional shortcut,
  // not eight percent down the toast where a car has already entered it.
  const launch=shortcutPoint(.018),next=shortcutPoint(.055),ang=Math.atan2(next.y-launch.y,next.x-launch.x);
  props.push({type:'ramp',x:launch.x,y:launch.y,r:44,a:ang,solid:false,jump:true,shortcut:true,segment:shortcutFrom});
  // World building: oversize breakfast props, not random obstacles in the lane.
  const scenery=[
    ['cookie',725,860,34],['cookie_alt',1100,890,36],
    ['mug',1750,1040,51],['toast',1530,950,49],['cereal',1770,440,57],
    ['orange',1250,165,48],
    ['glass',2050,1130,42],['cookie',585,75,39],
    ['plate_croissant',925,925,62],['toast',2000,280,55],['mug',200,1150,53]
  ];
  for(const [type,x,y,r] of scenery){
    // Move decorative pieces if they would overlap a lane: clearance uses real route/shortcut.
    const near=nearestCourse({x,y},points);
    if(near.distance<r*.70+97)continue;
    const tall=['mug','glass','plate_croissant','cereal'].includes(type),solid=tall||['cookie','cookie_alt','toast'].includes(type);props.push({type,x,y,r,solid,tall,scenery:!solid,interactive:solid});
  }
  props.filter(o=>o.type==='cookie'||o.type==='cookie_alt').forEach((o,i)=>{o.cookieKind=o.type==='cookie_alt'?'cookie_alt':i%2?'cookie_alt':'cookie';o.collisionR=o.r*.83;});
  props.filter(o=>o.type==='toast').forEach(o=>{o.collisionR=o.r*.77;});
  paintWorld();paintBridgeDeck();window.TTRColazioneC3?.prepare(props,stickyAngle);
  // Prepare static sprites outside the race loop; assets-ready rebuild replaces fallbacks.
  for(const o of props)prepareRaceProp(o);
}

function drawMug(ctx,x,y,r,fill='#f3efe7'){
 if(window.TTRPropArt?.draw(ctx,'mug',x-r*.12,y,r*2.45,null,0,false))return;
 if(window.TTRAssets?.draw(ctx,'mug',x-r*1.23,y-r*1.10,r*2.45,r*2.45))return;
 ctx.save();ctx.translate(x,y);ctx.fillStyle=fill;ctx.beginPath();ctx.ellipse(0,0,r,r*.76,0,0,Math.PI*2);ctx.fill();ctx.restore();
}
function drawCookie(ctx,x,y,r,rot=0,variant='cookie'){
 if(window.TTRPropArt?.draw(ctx,variant,x,y,r*1.66,r*1.60,rot,true))return;
 ctx.save();ctx.translate(x,y);ctx.rotate(rot);
 // Soft, tightly grounded shadow, never the old doubled black oval.
 ctx.save();ctx.translate(2.2,3.7);ctx.scale(1,.73);
 const shade=ctx.createRadialGradient(0,0,r*.19,0,0,r*.87);
 shade.addColorStop(0,'rgba(58,32,20,.20)');shade.addColorStop(1,'rgba(58,32,20,0)');
 ctx.fillStyle=shade;ctx.beginPath();ctx.arc(0,0,r*.87,0,Math.PI*2);ctx.fill();ctx.restore();
 ctx.save();ctx.beginPath();ctx.ellipse(0,-r*.028,r*.83,r*.79,0,0,Math.PI*2);ctx.clip();
 if(!window.TTRAssets?.draw(ctx,variant,-r*1.18,-r*.95,r*2.36,r*1.9)){
  ctx.fillStyle='#c38d4d';ctx.beginPath();ctx.ellipse(0,0,r*.81,r*.75,0,0,Math.PI*2);ctx.fill();
 }ctx.restore();ctx.restore();
}
function drawToast(ctx,x,y,w=56,angle=0){if(window.TTRPropArt?.draw(ctx,'toast',x,y,w,w*.91,angle,true))return;ctx.save();ctx.translate(x,y);ctx.rotate(angle);
 if(!window.TTRAssets?.draw(ctx,'toast',-w*.5,-w*.48,w,w*.96)){ctx.fillStyle='#c8894c';ctx.fillRect(-w/2,-w*.38,w,w*.76);}ctx.restore();}
// v0.13.6.82: restore world/bridge/milk drawing helpers accidentally removed in v81.
function paintBridgeDeck(){return window.TTRCircuitVisuals.paintBridgeDeck({bridgeCtx,WORLD_W,WORLD_H,shortcutSamples});}
 // Entire burgundy puddle: tangent is X, jarward track normal is +Y.
 // Single silhouette extends from the drivable lane to the tipped jar mouth.
 function jamSpillPath(ctx){
   ctx.beginPath();ctx.moveTo(-5,-98);
   ctx.bezierCurveTo(-39,-103,-64,-74,-63,-31);
   ctx.bezierCurveTo(-69,5,-59,48,-45,84);
   ctx.bezierCurveTo(-53,108,-43,139,-27,165);
   ctx.bezierCurveTo(-12,158,9,153,27,165);
   ctx.bezierCurveTo(44,136,42,108,49,83);
   ctx.bezierCurveTo(65,39,69,-10,57,-48);
   ctx.bezierCurveTo(51,-87,20,-102,-5,-98);
   ctx.closePath();
 }
 function paintWorld(){return window.TTRCircuitVisuals.paintWorld({trackCtx,WORLD_W,WORLD_H,K,points,drawCrumb,jamPatch,jamSpillPath,trackPoint,tangent,drawPoly});}

// The milk is drawn from smoothly joined asymmetric lobes, not circles.
// Rotation and deterministic waviness make the scattered splashes look poured.

function drawMilkCerealSpill(ctx,o){return window.TTRObstacleVisuals.drawMilkCerealSpill(ctx,o);}
function drawMilkOverflow(ctx,o){
 if(isBreakfast()&&window.TTRColazioneC3)return window.TTRColazioneC3.flow(ctx,o);
 return window.TTRObstacleVisuals.drawMilkOverflow(ctx,o);}
function drawMilkCerealCup(ctx,o){return window.TTRObstacleVisuals.drawMilkCerealCup(ctx,o,clock);}

function drawCoffeeAnimation(ctx,o){return window.TTRObstacleVisuals.drawCoffeeAnimation(ctx,o,clock);}
function drawJamPour(ctx){return window.TTRObstacleVisuals.drawJamPour(ctx,jamPatch,jamSpillPath,clock);}
function drawOrangeWedge(ctx,o){const r=o.type==='orange_bump'?33:o.r*1.18;ctx.save();ctx.translate(o.x,o.y);ctx.rotate(o.type==='orange_bump'?-.24:.35);const sy=.73;ctx.scale(1,sy);const a=-Math.PI*.84,b=-Math.PI*.16,cy=r*.34;function sector(radius,y){ctx.beginPath();ctx.moveTo(0,y);ctx.arc(0,y,radius,a,b);ctx.closePath();}sector(r,cy+r*.19);ctx.fillStyle='#b75b19';ctx.fill();ctx.strokeStyle='#713a1e';ctx.lineWidth=2.5;ctx.stroke();sector(r,cy);ctx.fillStyle='#ff9e24';ctx.fill();ctx.strokeStyle='#b75b19';ctx.stroke();sector(r*.85,cy);ctx.fillStyle='#fff1ac';ctx.fill();sector(r*.75,cy);const grad=ctx.createLinearGradient(0,-r,0,cy);grad.addColorStop(0,'#ffb443');grad.addColorStop(1,'#ffd36b');ctx.fillStyle=grad;ctx.fill();ctx.strokeStyle='#ffefb2';ctx.lineWidth=Math.max(1.2,r*.04);for(let k=1;k<5;k++){const t=a+(b-a)*k/5;ctx.beginPath();ctx.moveTo(0,cy);ctx.lineTo(Math.cos(t)*r*.75,cy+Math.sin(t)*r*.75);ctx.stroke();}ctx.restore();}
function drawObstacle(ctx,o){
 if(o.type.startsWith('palco-'))return; // solid things that only the 3D stage draws
 if(isBreakfast()&&window.TTRColazioneC3?.draw(ctx,o,stickyAngle,clock,qualityMode))return;
 if(o.type!=='crumb'&&o.type!=='ramp'&&o.type!=='cookie'&&o.type!=='jam_spill_jar'&&o.type!=='milk_cereal_spill'&&o.type!=='milk_cereal_cup'){
  // Ground contact shadow and subtle tabletop bounce light anchor object volume.
  ctx.save();ctx.translate(o.x+Math.max(2,o.r*.10),o.y+Math.max(4,o.r*.24));
  ctx.scale(1,.53);const rad=Math.max(12,o.r*1.25);
  const grad=ctx.createRadialGradient(0,0,1,0,0,rad);
  grad.addColorStop(0,'rgba(30,17,9,.44)');grad.addColorStop(.58,'rgba(42,23,14,.19)');grad.addColorStop(1,'rgba(55,31,17,0)');
  ctx.fillStyle=grad;ctx.beginPath();ctx.arc(0,0,rad,0,Math.PI*2);ctx.fill();ctx.restore();
 }
 if(o.type==='milk_cereal_spill'){drawMilkCerealSpill(ctx,o);}
 else if(o.type==='milk_cereal_cup'){drawMilkCerealCup(ctx,o);}
 else if(o.type==='jam_spill_jar'){
  ctx.save();ctx.translate(o.x,o.y);ctx.rotate(stickyAngle+Math.PI/2+Math.sin(clock*.6)*.006);
  window.TTRAssets?.draw(ctx,'jam_tipped',-76,-62,152,124);
  // Curved glass reflections over the existing tipped jar art; keep mouth and spill anchors.
  ctx.save();ctx.globalAlpha=.72;ctx.lineCap='round';
  const glass=ctx.createLinearGradient(0,-30,0,-16);glass.addColorStop(0,'#fff5edc9');glass.addColorStop(1,'#ffe3ed00');
  ctx.beginPath();ctx.moveTo(-30,-25);ctx.bezierCurveTo(-12,-31,24,-31,43,-23);ctx.strokeStyle=glass;ctx.lineWidth=5;ctx.stroke();
  ctx.beginPath();ctx.ellipse(-45.1,-.6,10.6,21.3,-.04,Math.PI*.78,Math.PI*1.70);ctx.strokeStyle='#fff0e7bb';ctx.lineWidth=2;ctx.stroke();
  ctx.beginPath();ctx.moveTo(-21,24);ctx.quadraticCurveTo(14,32,42,21);ctx.strokeStyle='#4b0d2b88';ctx.lineWidth=3;ctx.stroke();ctx.restore();
  // Same dark, pulpy marmalade as on the ground, inside the open jar mouth.
  ctx.save();ctx.beginPath();ctx.ellipse(-45.1,-.6,8.45,18.4,-.04,0,Math.PI*2);ctx.clip();
  const jelly=ctx.createLinearGradient(-54,-17,-37,20);
  jelly.addColorStop(0,'#84183b');jelly.addColorStop(.50,'#b02b52');jelly.addColorStop(1,'#8b1943');
  ctx.fillStyle=jelly;ctx.fillRect(-56,-23,24,46);
  for(let k=0;k<23;k++){
   const y=-17+k*1.6+Math.sin(k*4.71+clock*.57)*.65;
   const x=-45+Math.sin(k*2.91)*5.7;
   const rx=1.3+(k*7%5)*.44,ry=1+(k*3%4)*.55;
   ctx.fillStyle=k%3===0?'#df6576ab':k%2?'#721735bd':'#c33d5da9';
   ctx.beginPath();ctx.ellipse(x,y,rx,ry,Math.sin(k)*.3,0,Math.PI*2);ctx.fill();
  }
  ctx.restore();ctx.restore();
 }
 else if(o.type==='crumb')drawCrumb(ctx,o.x,o.y,o.r,o.x|0);else if(o.type==='cookie'||o.type==='cookie_alt')drawCookie(ctx,o.x,o.y,o.r,(o.x+o.y)*.004,o.cookieKind||'cookie');else if(o.type==='mug'){drawMug(ctx,o.x,o.y,o.r,'#f1ddd6');if(!race||qualityMode==='high'||(!ttrLowGraphics&&qualityMode!=='low'&&qualityMode!=='balanced'))drawCoffeeAnimation(ctx,o);}else if(o.type==='toast')drawToast(ctx,o.x,o.y,o.r*1.7,.35);else if(o.type==='orange_bump'||o.type==='orange'){drawOrangeWedge(ctx,o);}else if(['plate_croissant','cereal','orange','jam','glass'].includes(o.type)){const width=o.r*2.8;if(o.type==='jam'){ctx.save();ctx.translate(o.x,o.y);ctx.rotate(.93);window.TTRAssets?.draw(ctx,o.type,-width/2,-width*.52,width,width*.92);ctx.restore();}else if(!window.TTRPropArt?.draw(ctx,o.type,o.x,o.y,width*.84,null,0,false))window.TTRAssets?.draw(ctx,o.type,o.x-width/2,o.y-width*.52,width,width*.92);}else if(o.type==='knife'){ctx.save();ctx.translate(o.x,o.y);ctx.rotate(o.angle??0);if(o.interactive)drawKnife(ctx,0,0,o.length||120,28);else drawKnife(ctx,0,0,157,38);ctx.restore();}else if(o.type==='ramp'&&!isBreakfast())drawRamp(ctx,o); // breakfast ramp is painted once in its own deck layer
}

// A knife near the jam is a low, visible obstacle. A fast, centred crossing
// triggers a short hop over the sticky patch; only the knife and ramp launch cars.
function prepareRaceProp(o){
 const cacheable=['cookie','cookie_alt','orange','orange_bump','toast','glass','plate_croissant','cereal','knife','ramp'].includes(o.type);
 if(!cacheable)return;
 if(!o.staticSprite){const pad=Math.ceil(Math.max(96,o.r*2.25,(o.length||0)+22)),density=1.5;const cv=document.createElement('canvas');cv.width=cv.height=Math.ceil(pad*2*density);const cx=cv.getContext('2d');cx.scale(density,density);cx.translate(pad-o.x,pad-o.y);drawObstacle(cx,o);o.staticSprite={cv,pad};}
}
// Visual-only fade, independent of collision/authority; no fade on ramps or deck.
function drawCameraProp(ctx,o,player){
 if(isBox()&&race?.r24BilliardUniqueV1&&!race.palco3d&&o.type==='palco-cancello')return; // drawn once, as numbered balls, by BoxRules
 const tall=window.TTRCameraLab?.tilted&&(o.tall||o.type==='bath-bottle'||isGarage()&&window.TTRGarageVisuals.isCameraTall(o));
 if(isSeason()||!tall||!player){drawRaceProp(ctx,o);return;}
 const r=o.r||50,dy=o.y-player.y,dx=Math.abs(o.x-player.x);
 const hidden=window.TTRPropArt?.occludes(o,player)??(dy>=0&&dy<r*2.05+24&&dx<r*1.20+25);
 const target=hidden?.38:1;o.cameraOpacity=(o.cameraOpacity??1)+(target-(o.cameraOpacity??1))*(1-Math.exp(-Math.min(.1,renderDelta)*14));
 ctx.save();ctx.globalAlpha*=o.cameraOpacity;drawRaceProp(ctx,o);ctx.restore();
}
function drawRaceProp(ctx,o){
 if(isBox()&&race?.r24BilliardUniqueV1&&!race.palco3d&&o.type==='palco-cancello')return; // drawn once, as numbered balls, by BoxRules
 if(isSeason()){window.TTRSeasonVisuals.drawProp(circuitId,ctx,o);return;}
 if(isSofa()){window.TTRSofaVisuals.drawProp(ctx,o);return;}
 if(isMarket()){window.TTRMarketVisuals.drawProp(ctx,o);return;}
 if(isGarden()){window.TTRGardenVisuals.drawProp(ctx,o);return;}
 if(window.TTRCameraLab?.tilted&&isBath()&&o.type==='bath-bottle'){window.TTRBathVisuals.drawBottle(ctx,o);return;}
 if(window.TTRCameraLab?.tilted&&isGarage()&&window.TTRGarageVisuals.isCameraTall(o)){window.TTRGarageVisuals.drawCameraObject(ctx,o);return;}
 if(isBox()&&o.movable){if(!o.pocketed)BR.drawBall(ctx,o);return;}
 if(isGarage()&&o.type==='garage-hardware'){window.TTRGarageVisuals.drawHardware(ctx,o);return;}
 if(isGarage()&&o.type==='garage-cone'){window.TTRGarageVisuals.drawCameraObject(ctx,o);return;}
 if(isDesk()&&!isBath()&&o.movable){window.TTRDeskVisuals.stationery(ctx,o);return;}
 if(!isBreakfast())return;
 if(!o.staticSprite){drawObstacle(ctx,o);return;}const {cv,pad}=o.staticSprite;ctx.drawImage(cv,o.x-pad,o.y-pad,pad*2,pad*2);
}
// R22E-E2: the knife grants a hop over jam, never a shortcut across the bend.
// Two directed, finite road cross-sections certify the actual swept path.
// Their half-width matches the existing 138u driving corridor plus 8u tolerance.
function knifeRouteBegin(c){
 const near=nearestTrackWindow(c,points,.747,.035),prior=c.lastValidPosition;
 const p=clamp(near.p-.006,.705,.741),fallback={...trackPoint(p),p,a:tangent(p),laps:c.lapsCompleted,flags:c.flags.slice(),mugApexPassed:!!c.mugApexPassed,elimDistance:c.elimDistance};
 const safe=prior&&prior.laps===c.lapsCompleted&&prior.p>=.695&&prior.p<=.747?{...prior,flags:prior.flags.slice()}:fallback;
 c.knifeRoute={lap:c.lapsCompleted,start:near.p,safe,gates:[false,false],missed:[false,false]};
 ttrRaceSafety.bridgeLog(c,'knife-launch',{anchor:safe.p});
}
function knifeRouteStep(c,old,near){
 const a=c.knifeRoute;if(!a)return 'none';
 if(c.lapsCompleted!==a.lap){c.knifeRoute=null;return 'none';}
 const step=Math.hypot(c.x-old.x,c.y-old.y),gates=[.805,.835];
 for(let i=0;i<gates.length;i++){
  const p=gates[i],q=trackPoint(p),angle=tangent(p),tx=Math.cos(angle),ty=Math.sin(angle);
  const u=(old.x-q.x)*tx+(old.y-q.y)*ty,v=(c.x-q.x)*tx+(c.y-q.y)*ty;
  if(u>=0&&v<0&&a.gates[i]&&Math.abs(near.p-p)<.025){const k=u/(u-v),x=old.x+(c.x-old.x)*k,y=old.y+(c.y-old.y)*k,lateral=-(x-q.x)*ty+(y-q.y)*tx;
   if(Math.abs(lateral)<=146){for(let j=i;j<gates.length;j++){a.gates[j]=false;a.missed[j]=false;}}}
  if(u<0&&v>=0){const k=-u/(v-u),x=old.x+(c.x-old.x)*k,y=old.y+(c.y-old.y)*k,lateral=-(x-q.x)*ty+(y-q.y)*tx;
   if(step<=40&&Math.abs(lateral)<=146&&Math.abs(near.p-p)<.025&&(i===0||a.gates[i-1])){if(!a.gates[i])ttrRaceSafety.bridgeLog(c,'knife-gate',{gate:i+1,lateral:+lateral.toFixed(1)});a.gates[i]=true;a.missed[i]=false;}
   else if(!a.gates[i])a.missed[i]=true;
  }
 }
 // Returning to the approach is allowed. A verified crossing clears only
 // after the full bend, not at landing. Collision/landing grace never grants a gate.
 if(!c.jump&&near.distance<=138&&near.p>=.68&&near.p<a.start-.027){c.knifeRoute=null;return 'none';}
 const missing=gates.findIndex((p,i)=>!a.gates[i]&&((near.p>=p+.018&&near.p<.995)||(near.p<.05&&a.missed[i])));
 if(missing>=0&&near.distance<=138){
  c.routeDecision={kind:'knife-curve-cut',gate:missing+1,gatePhase:gates[missing],candidatePhase:near.p,roadDistance:near.distance,airborne:!!c.jump};
  c.routePinch={phase:a.safe.p,safe:a.safe};c.offtrackEntry=a.safe;
  ttrRaceSafety.bridgeLog(c,'knife-curve-cut',{gate:missing+1,candidate:near.p});c.knifeRoute=null;return 'reject';
 }
 if(!c.jump&&a.gates.every(Boolean)&&near.distance<=138&&near.p>=.853&&near.p<.98){ttrRaceSafety.bridgeLog(c,'knife-curve-cleared');c.knifeRoute=null;}
 return 'none';
}
function contactWithProp(c,o,previous=null){
 if(isSeason())return DR.contact(c,o,resolveCarObstacle);
 if(isSofa())return o.type==='sofa-visual'?false:DR.contact(c,o,resolveCarObstacle);
 if(isBox()&&o.type==='box-proxy')return false;
  // Both the high bowl and the tipped glass jar must be solid, even to a jumping car.
  if(o.tall&&o.solid&&c.jump>0){
    if(K.segmentCircle(previous||c,c,o,(o.r||70)+(c.width||36)*.42)){
      c.jump=0;c.jumpTotal=0;c.jumpCd=Math.max(c.jumpCd,.4);
    }else return false;
  }
 // Both rinds are floor obstacles, not solid walls.
 if(o.type==='orange_bump'||o.type==='orange'){if(c.jump<=0&&K.segmentCircle(previous||c,c,o,(o.r||29)+(c.width||36)*.30)){c.speed*=.982;if(c===race?.player&&race.time-(c.lastRindSound??-10)>.7){c.lastRindSound=race.time;SND.sfx('rindSurface');}}return false;}
 if(isGarden()&&o.gardenObject){const hit=DR.hitObject(c,o,resolveCarObstacle);if(hit&&o.gardenObject!=='leaf'&&c===race?.player&&race.time-(c.lastGardenObjectCue??-10)>.22){c.lastGardenObjectCue=race.time;SND.sfx(o.gardenObject==='shard'?'gardenTerracotta':'impact');}return o.gardenObject==='rock'&&hit;}
 if(!o.solid||c.jump>0||(!isBath()&&isDesk()&&c.onBridge))return false;
 if(isBox()&&o.movable){const hit=BR.hitBall(c,o,previous);if(hit&&o.eventBall&&race?.environmentEvents&&race.time-(c.lastEnvironmentHit??-10)>.4){c.lastEnvironmentHit=race.time;c.environmentBallHits=(c.environmentBallHits||0)+1;window.TTREnvironmentEvents.impact(race.environmentEvents,race,o,SND);}return hit;}
 if(isGarage()&&(o.type==='garage-hardware'||o.type==='garage-cone')){if(DR.hitObject(c,o,resolveCarObstacle)){if(c===race?.player&&race.time-(c.lastHardwareCue??-10)>.25){c.lastHardwareCue=race.time;SND.sfx('spoon');}const k=o.type==='garage-cone'?'garageConeHits':'garageHardwareHits';c[k]=(c[k]||0)+1;}return false;}
 if(isDesk()&&!isBath()&&o.movable)return DR.hitObject(c,o,resolveCarObstacle);
 if(o.type!=='knife')return resolveCarObstacle(c,o.collisionR?{...o,r:o.collisionR}:o);
 if(o.interactive!==true)return false;
 const ca=Math.cos(o.angle),sa=Math.sin(o.angle),dx=c.x-o.x,dy=c.y-o.y;
 const along=dx*ca+dy*sa,across=-dx*sa+dy*ca;
 const oldX=previous?.x??c.x, oldY=previous?.y??c.y;
 const odx=oldX-o.x,ody=oldY-o.y;
 const beforeAlong=odx*ca+ody*sa,beforeAcross=-odx*sa+ody*ca;
 const halfWidth=(c.width||36)*.50,halfLength=(c.length||61)*.5;
 const handleStart=-66,handleEnd=0,bladeEnd=o.bladeInLane??102.4,triggerHalf=o.jumpTriggerHalfAcross??18,jumpBladeStart=o.jumpBladeStart??0,jumpBladeEnd=o.jumpBladeEnd??bladeEnd;
 // Steel handle is a *solid low obstacle*, never transparent or a jump trigger.
 // One physical handle collider centred on the visible 66px grip.
 const handle={x:o.x-ca*33,y:o.y-sa*33,r:18,solid:true};
 const inHandle=along>=handleStart-halfWidth&&along<=handleEnd+halfWidth&&Math.abs(across)<13+halfLength;
 const sweptHandle=K.segmentPointDistance(oldX,oldY,c.x,c.y,handle.x,handle.y)<handle.r+halfWidth;
 if(inHandle||sweptHandle){
   // A solid bar, not a cosmetic circle: stop at the front surface of the steel grip.
   const fx=-sa,fy=ca,travelDir=Math.cos(c.a)*fx+Math.sin(c.a)*fy;
   const contactMargin=13+halfLength+2;
   if(travelDir>.3&&beforeAcross<0&&across>-contactMargin){
     const correction=-contactMargin-across;
     c.x+=fx*correction;c.y+=fy*correction;
     c.speed=Math.min(c.speed,35);c.hitVX*=.18;c.hitVY*=.18;
     return true;
   }
   if(travelDir<-.3&&beforeAcross>0&&across<contactMargin){
     const correction=contactMargin-across;
     c.x+=fx*correction;c.y+=fy*correction;
     c.speed=Math.max(c.speed,-35);c.hitVX*=.18;c.hitVY*=.18;
     return true;
   }
   return resolveCarObstacle(c,handle);
 }
 // Match the visible blade: use the actual front bumper crossing, not a wide circular trigger.
 const knifeForward={x:-sa,y:ca};
 const heading=Math.cos(c.a)*knifeForward.x+Math.sin(c.a)*knifeForward.y;
 const impactLine=-(halfLength+triggerHalf),deltaAcross=across-beforeAcross;
 const crossed=deltaAcross>0&&beforeAcross<=impactLine&&across>=impactLine;
 const alpha=crossed?(impactLine-beforeAcross)/deltaAcross:0;
 const hitAlong=beforeAlong+(along-beforeAlong)*alpha;
 const bladeRange=hitAlong>=jumpBladeStart&&hitAlong<=jumpBladeEnd;
 const bladeTouched=along>=jumpBladeStart-halfWidth&&along<=jumpBladeEnd+halfWidth&&Math.abs(across)<=triggerHalf+halfLength;
 if(c.speed>72&&heading>.24&&crossed&&bladeRange&&c.jumpCd<=0&&(c.knifeCd||0)<=0){
   c.jump=1.13;c.jumpTotal=1.13;c.jumpCd=1.54;c.knifeCd=1.2;if(isBreakfast())knifeRouteBegin(c);
   c.speed=Math.max(c.speed,113);
   if(race&&c===race.player)SND.sfx('spoon');
   return true;
 }
 if(!bladeTouched&&!(crossed&&bladeRange))return false;
 // Non-qualifying contacts slow/deflect rather than awarding a free jump.
 const bladeCollider={x:o.x+ca*Math.max(8,Math.min(bladeEnd-8,along)),y:o.y+sa*Math.max(8,Math.min(bladeEnd-8,along)),r:13,solid:true};
 return resolveCarObstacle(c,bladeCollider);
}

function gameObstacles(ctx){
 if(isBox()){props.filter(o=>o.movable).forEach(o=>BR.drawBall(ctx,o));return;}
 if(isDesk()){ctx.drawImage(bridgeLayer,0,0,WORLD_W,WORLD_H);return;}
 if(!isBreakfast())return;
 props.filter(o=>o.type==='milk_cereal_cup').forEach(o=>drawMilkOverflow(ctx,o));
  props.filter(o=>o.type==='milk_cereal_spill').forEach(o=>drawObstacle(ctx,o));
  drawJamPour(ctx);
  ctx.drawImage(bridgeLayer,0,0);
 props.filter(o=>o.type!=='milk_cereal_spill').forEach(o=>drawObstacle(ctx,o));
}
function drawBox(ctx,p){const preview=!!race?.powerBalanceV1&&!race.multiPickupV1&&p.cool>0&&p.cool<=.4;if(p.cool>0&&!preview)return;
 const assets=window.TTRAssets;
 const phase=clock*2.5+p.phase;
 const hover=11+Math.sin(clock*3.3+p.phase)*2.5;
 ctx.save();ctx.translate(p.x,p.y-(race?.multiPickupV1?(p.lift||0)/(window.TTRCameraLab?.factor||1):0));
 // Separate grounded shadow: the pickup is visibly in the air, not glued to the tablecloth.
 ctx.fillStyle='rgba(41,32,37,.38)';ctx.beginPath();ctx.ellipse(0,9,12,5,0,0,Math.PI*2);ctx.fill();
 if(assets?.has('pickup_sheet')){
   const tile=160, exact=(((phase%(Math.PI*2)+Math.PI*2)%(Math.PI*2))/(Math.PI*2)*16),frame=Math.floor(exact)%16,next=(frame+1)%16,blend=exact-frame;
   // Smooth interpolation between adjacent cube views: no more hard 16-frame jumps.
   ctx.globalAlpha=1-blend;ctx.drawImage(assets.images.pickup_sheet,(frame%4)*tile,Math.floor(frame/4)*tile,tile,tile,-20,-hover-20,40,40);
   ctx.globalAlpha=blend;ctx.drawImage(assets.images.pickup_sheet,(next%4)*tile,Math.floor(next/4)*tile,tile,tile,-20,-hover-20,40,40);ctx.globalAlpha=1;
 }else{ctx.fillStyle='#29b4d4';ctx.fillRect(-10,-hover-10,20,20);}
 ctx.restore();
}
// Four genuinely independent silhouettes; Canvas 2D paints light and side depth consistently.
function glass(ctx,shape){drawPoly(ctx,shape,'#15314a','#a1d6e055',1);}
function carSprite(ctx,car){if(race?.clawChargesV1&&window.TTRRacePowerups.clawVisualPose(car,race.time))car={...car,clawVisualActive:true};
 if(car?.id===race?.player?.id&&window.TTRR29?.trailId()&&car.boost>0)car={...car,r29Trail:window.TTRR29.trailId()};
 if(race?.mode==='online'&&(r34Ranked?.ranked()||r35Event?.rewarded)&&car?.boost>0){const c=onlineSession?.members?.[car.id]?.cosmetic;if(c&&Number.isInteger(c.trail)&&c.trail>=0&&c.trail<6)car={...car,r29Trail:c.trail};}
 if(!window.TTRAssets?.has(car.profile.id))return;
 const breakfastOffline=isBreakfast()&&race?.mode!=='online',arc=breakfastOffline?(car.breakfastAirLift??Base.breakfastVisualArc(car)):null;
 const pose=arc!==null?{...car,breakfastAirLift:arc}:isMarket()&&car.marketEggBump>0?{...car,a:car.a+Math.sin(car.marketEggBump*75)*.035}:isBreakfast()&&!breakfastOffline&&car.bridgeFalling>0?{...car,gardenDeckLift:Base.breakfastBridge.height*(window.TTRCameraLab?.heightFactor??.342)/(window.TTRCameraLab?.factor||1)*Math.min(1,car.bridgeFalling/.48)}:car;
 if(isGarden()){const factor=window.TTRCameraLab?.factor||1,q=DR.renderRampPose(car),w=window.GardenRules.wobble(car.gardenSurface==='hose'?'ground':car.gardenSurface,car.speed,clock),bump=DR.floorPose(car,props);return window.TTRVehicleVisuals.carSprite(ctx,{...car,a:car.a+w.angle,gardenDeckLift:q.hop/factor,gardenFloorLift:w.lift+bump},clock);}

 if(isBath()){const q=Bath.brushPose(car);if(q.above){const factor=window.TTRCameraLab?.factor||1,vertical=window.TTRCameraLab?.heightFactor??.342;const lift=(q.height+q.bump)*vertical/factor;ctx.save();ctx.translate(car.x,car.y-lift);const squish=1+q.bump*.002;ctx.scale(squish,squish);ctx.translate(-car.x,-car.y);window.TTRVehicleVisuals.carSprite(ctx,pose,clock);ctx.restore();return;}}
 if(isBox()&&car.boxTransit>0){const scale=BR.visualScale(car);if(scale<=0)return;ctx.save();ctx.translate(car.x,car.y);ctx.scale(scale,scale);ctx.translate(-car.x,-car.y);ctx.globalAlpha*=Math.min(1,scale*1.4);window.TTRVehicleVisuals.carSprite(ctx,pose,clock);ctx.restore();return;}
 if(isSofa()){const q=DR.renderRampPose(car),lift=q.hop+D.clipBump(car);ctx.save();ctx.translate(car.x,car.y-lift/(window.TTRCameraLab?.factor||1));ctx.rotate(car.a);ctx.scale(1-Math.abs(q.pitch)*.23,1+Math.abs(q.pitch)*.07);ctx.transform(1,q.pitch*.20,0,1,0,0);ctx.rotate(-car.a);ctx.translate(-car.x,-car.y);window.TTRVehicleVisuals.carSprite(ctx,pose,clock);ctx.restore();return;}
 if(isSeason()){const target=car.seasonRenderLift??DR.renderRampPose(car).hop;return window.TTRVehicleVisuals.carSprite(ctx,{...pose,gardenDeckLift:target/(window.TTRCameraLab?.factor||1)},clock);}
 if((circuitId==='desk-drift'||isGarage())&&window.TTRCircuitVisuals?.bridgeVisualActive(D)){const q=DR.renderRampPose(car),floor=!isGarage()?D.clipBump(car)/(window.TTRCameraLab?.factor||1):0;const lift=q.above?window.TTRCircuitVisuals.bridgeVisualLift(D,car):0;return window.TTRVehicleVisuals.carSprite(ctx,{...pose,gardenDeckLift:lift+floor},clock);}
 if(isDesk()&&!isBath()){const lift=DR.renderRampPose(car).hop+(!isGarage()?D.clipBump(car):0);if(lift>0){ctx.save();ctx.translate(car.x,car.y-lift/(window.TTRCameraLab?.factor||1));ctx.scale(1+lift*.003,1+lift*.003);ctx.translate(-car.x,-car.y);window.TTRVehicleVisuals.carSprite(ctx,pose,clock);ctx.restore();return;}}
 if(isBreakfast()){const vertical=(window.TTRCameraLab?.tilted?(window.TTRCameraLab.heightFactor??.342)/(window.TTRCameraLab?.factor||1):.18);return window.TTRVehicleVisuals.carSprite(ctx,{...pose,gardenDeckLift:(car.breakfastRenderElevation??Base.breakfastRenderHeight(car))*vertical},clock);}
 return window.TTRVehicleVisuals.carSprite(ctx,pose,clock);
}

// ELIMINAZIONE PROTOTIPO v0.1 — not canonical rules.
// The master design bible (2026-11-17) confirms points, jingle, side flip and a longer final victory,
// but explicitly says exact scoring/win conditions must be recovered before declaring them canonical.
const ELIM_RULES_TEST={defaultGoal:5,minimumRoundSeconds:6,trailGap:320,physicalSeparation:175,sustainedTrailSeconds:.55,respawnProtectionSeconds:2.0,edgeMargin:16,leaderSwitchGrace:.75,recoveryLoopSeconds:16,recoveryLoopCount:3,recoveryLoopProgress:220};
const elimBoard=document.createElement('div');elimBoard.id='elimBoard';elimBoard.setAttribute('aria-label','Punteggi Eliminazione');document.body.appendChild(elimBoard);
const elimBanner=document.createElement('div');elimBanner.id='elimBanner';elimBanner.innerHTML='<div class="elim-message"><strong id="elimBannerTitle">PUNTO!</strong><span id="elimBannerSub"></span></div>';document.body.appendChild(elimBanner);
function hideEliminationUI(){elimBoard.style.display='none';elimBanner.style.display='none';$('hud')?.classList.remove('hud-elimination');}
function elimDisplayName(c){return c.id===race?.player?.id?'TU':'';}
function elimColor(c){return c.variantAccent||c.profile.color||'#82bfe9';}
function refreshEliminationBoard(){
 if(!race||race.mode!=='elimination'){hideEliminationUI();return;}
 const e=race.elim;elimBoard.style.display='flex';
 elimBoard.innerHTML=race.cars.map(c=>`<span class="e-score ${c.eliminated?'is-out':''} ${c===race.player?'is-me':''}" title="${c.profile.name} · ${e.points[c.id]} punti" aria-label="${c===race.player?'Tu':c.profile.name}: ${e.points[c.id]} punti" style="--car-color:${elimColor(c)}"><i class="e-color"></i>${c===race.player?'<b>TU</b>':''}<strong>${e.points[c.id]}</strong></span>`).join('');
}
// v84 - Small, non-overlapping two-column launch grid, anchored to the scoring location.
// A fresh elimination match launches fully BEHIND the finish plane; later rounds
// restart on a nearby safe road segment rather than teleporting to the finish.
const ELIM_ROW_SPACING=84,ELIM_START_OFFSET=65;
// Never line up a new heat ON the takeoff, knife jump or their short approach.
// Phase is arc length around the *main* track; the ramp is an optional branch.
const ELIM_JUMP_RUNUP=360,ELIM_JUMP_EXIT=190;
function eliminationSignedArc(from,to){return (((mod(from-to,1)+.5)%1)-.5)*TRACK_LENGTH;}
function eliminationJumpHazards(){
 if(isGarden())return D.shortcuts.flatMap(s=>[{name:s.id+'-entry',phase:s.entry},{name:s.id+'-exit',phase:s.exit}]);
 if(isBath())return [{name:'bath-deck',phase:Bath.entry},{name:'bath-exit',phase:Bath.exit},...(Bath.restartAway||[])];
 if(isDesk())return [];
 if(isBox())return [{name:"box-pocket",phase:B.entry},{name:"box-cue",phase:nearestTrack(B.propWorld(B.cues[1],B.cues[1].len/2,0)).p}];
 return [{name:'toast-ramp',phase:shortcutFrom},{name:'jam-knife',phase:knifePhase}];
}
function eliminationJumpSafeGrid(grid){
 return grid.every(pt=>eliminationJumpHazards().every(h=>{
   const ahead=eliminationSignedArc(pt.p,h.phase);
   // Avoid both the approach (negative) and landing area (positive).
   // For a grid after the jump, EVERY rear row must have cleared the hazard.
   return ahead<-ELIM_JUMP_RUNUP || ahead>ELIM_JUMP_EXIT;
 }));
}
function eliminationSafeRestartAnchor(p){
 // If a score happens in/around a jump, rewind the grid rather than placing
 // cars just ahead of the takeoff. All four/eight cars retain a full approach.
 for(const hazard of eliminationJumpHazards()){
   const delta=eliminationSignedArc(p,hazard.phase);
   if(delta>=-ELIM_JUMP_RUNUP && delta<=ELIM_JUMP_EXIT+75){
     return {phase:mod(hazard.phase-(ELIM_JUMP_RUNUP+90)/TRACK_LENGTH,1),jump:hazard.name};
   }
 }
 return {phase:mod(p,1),jump:null};
}
function eliminationGridPosition(p,index,offset=0){
 const row=Math.floor(index/2),phase=mod(p-(offset+row*ELIM_ROW_SPACING)/TRACK_LENGTH,1);
 const spot=trackPoint(phase),angle=tangent(phase),side=index%2===0?-32:32;
 return {x:spot.x-Math.sin(angle)*side,y:spot.y+Math.cos(angle)*side,p:phase,a:angle};
}
function eliminationGridValid(anchor,count,offset){
 const proposed=Array.from({length:count},(_,i)=>eliminationGridPosition(anchor,i,offset));
 return eliminationJumpSafeGrid(proposed)&&proposed.every((pt,i)=>{
   if(pt.x<48||pt.x>WORLD_W-48||pt.y<48||pt.y>WORLD_H-48)return false;
   const nearest=nearestTrackWindow(pt,points,pt.p,.022);
   if(nearest.distance>LANE_HALF-41)return false;
   const clearance=33+(race?.cars[i]?.length||68)*.42;
   return !props.some(o=>(o.solid||o.type==='ramp')&&
      Math.hypot(pt.x-o.x,pt.y-o.y)<(o.r||25)+clearance);
 })&&proposed.every((a,i)=>proposed.slice(i+1).every(b=>Math.hypot(a.x-b.x,a.y-b.y)>57));
}
// Compact rectangular staging. Road limits, prop clearance and actual oriented envelopes
// are verified at each candidate; no per-car size-based repositioning and no start boost.
function r10GridSafe(grid,env,first){
 if(!eliminationJumpSafeGrid(grid))return false;
 if(first&&grid.some(pt=>eliminationSignedArc(pt.p,0)>-(env.length/2+8)))return false;
 return grid.every(pt=>{
  const padded={...pt,length:env.length+6,width:env.width+6};
  if(!window.TTRRaceGrid.gridCorners(pt,padded.length,padded.width).every(q=>{
   if(q.x<6||q.x>WORLD_W-6||q.y<6||q.y>WORLD_H-6)return false;
   return nearestTrackWindow(q,points,pt.p,.028).distance<=LANE_HALF-4;
  }))return false;
  return !props.some(o=>(o.solid||o.type==='ramp')&&circleRotatedRect(o,padded,(o.r||25)+3));
 });
}
function r10FairPlacement(p,count,first){
 const make=(phase,offset)=>window.TTRRaceGrid.laneArcGrid({anchor:phase,count,offset,trackPoint,tangent,trackLength:TRACK_LENGTH,cars:race.cars,safe:(grid,env)=>r10GridSafe(grid,env,first),projectPhase:(q,p)=>nearestTrackWindow(q,points,p,.045).p,minLane:isBath()&&Bath.startLane||0});
 if(first){
  let best=null,bestScore=Infinity;
  // Search near the finish first; all cars must remain before the line.
  for(const offset of [65,55,50,45,75,85,95,105,115,125,145,165,185,215,245,275,315,375,455,545,665,815]){
   const q=make(0,offset);if(!q)continue;
   const score=q.score+1.2*offset;
   if(score<bestScore){best=q;bestScore=score;}
   if(best&&offset>=45&&offset!==65&&offset!==55&&offset!==50)break;
   if(best&&best.maxRowStagger<6&&best.rowPitch<=84&&offset<=65)break;
  }
  if(best)return best;
 }else{
  const a=eliminationSafeRestartAnchor(p);
  // Try the intended point first. Move only as far as necessary for a coherent pair of lanes.
  for(const delta of [0,-15,15,-30,30,-50,50,-80,80,-110,110,-150,150,-210,210,-275,275,-350,350,-450,450,-600,600,-800,800]){
   const q=make(mod(a.phase+delta/TRACK_LENGTH,1),0);if(q)return {...q,jumpAdjusted:a.jump,restartShift:delta};
  }
  for(let d=0;d<TRACK_LENGTH;d+=50){const q=make(mod(a.phase-d/TRACK_LENGTH,1),0);if(q)return {...q,jumpAdjusted:'fallback',restartShift:-d};}
 }
 throw Error('R12: no safe two-lane trajectory for '+circuitId);
}
function r10GridInfo(q){return {rowPitch:q.rowPitch,lanePitch:q.lanePitch,offset:q.offset,maxHeadingError:q.maxHeadingError,maxLaneSkew:q.maxLaneSkew,straight:q.straight,gridEnvelope:q.gridEnvelope,clearance:q.clearance??8,strategy:q.strategy??'legacy',maxRowStagger:q.maxRowStagger??0,rowStaggers:q.rowStaggers??null,laneArcPitch:q.laneArcPitch??null,laneArcSteps:q.laneArcSteps??null,restartShift:q.restartShift??null,rowSteps:q.rowSteps??Array.from({length:Math.floor((q.grid.length-1)/2)},()=>q.rowPitch),laneGaps:q.laneGaps??null,rearDistance:q.rearDistance??Math.floor((q.grid.length-1)/2)*q.rowPitch};}
// The private R20 server computes the grid once, including any curvature and prop clearance.
function r10ServerGrid(){
 const data=onlineSession?.initialGrid,n=race.cars.length,info=data?.info;
 if(data?.track!==race.trackId||!info||!Array.isArray(data.cars)||data.cars.length!==n||
    !Number.isFinite(info.gridEnvelope?.length)||!Number.isFinite(info.gridEnvelope?.width)||
    info.gridEnvelope.length<=0||info.gridEnvelope.width<=0||info.clearance!==8||
    !Array.isArray(info.rowSteps)||info.rowSteps.length!==Math.floor((n-1)/2)||
    info.rowSteps.some(x=>!Number.isFinite(x)||x<=0))throw Error('Missing authoritative start grid');
 const grid=Array(n);for(const q of data.cars){
  if(!Number.isInteger(q.slot)||q.slot<0||q.slot>=n||grid[q.slot]||
     ![q.x,q.y,q.a,q.p].every(Number.isFinite)||q.x<0||q.x>WORLD_W||q.y<0||q.y>WORLD_H||q.p<0||q.p>=1)throw Error('Invalid authoritative start slot');
  grid[q.slot]={...q,rowDistance:info.rowSteps.slice(0,Math.floor(q.slot/2)).reduce((a,b)=>a+b,0)};
 }
 if(!grid.every((a,i)=>grid.slice(i+1).every(b=>window.TTRRaceGrid.separatedGridBoxes(a,b,info.gridEnvelope.length,info.gridEnvelope.width,info.clearance))))throw Error('Overlapping authoritative start slots');
 return {...info,grid};
}
function r10ApplyQuickGrid(placement){
 race.startGridInfo=r10GridInfo(placement);
 for(const c of race.cars){const q=placement.grid[c.gridSlot];if(!q)throw Error('Missing start slot');Object.assign(c,{x:q.x,y:q.y,a:q.a,p:q.p,lastP:q.p,auditP:q.p,routeStableP:q.p,lastCheckpoint:q.p});}
}
function eliminationChooseGrid(p,count,first=false){
 if(race?.balanceV1===true&&count>1)return r10FairPlacement(p,count,first);
 if(first)return {phase:0,offset:ELIM_START_OFFSET,grid:isGarden()?DR.startGrid(count):Array.from({length:count},(_,i)=>eliminationGridPosition(0,i,ELIM_START_OFFSET))};
 const safe=eliminationSafeRestartAnchor(p);
 // Prefer the score location for ordinary heats, but only use a jump-safe
 // position before a nearby ramp/knife. Search backward first if blocked.
 const offsets=safe.jump?[0,50,80,105,125,145,-35,-70,-110,-160,-230,-310,-420,-550,-700,220,320,470]:
     [0,-25,25,-50,50,-80,80,-115,115,-155,155,-210,210,-275,275,-350,350];
 for(const metres of offsets){const at=mod(safe.phase+metres/TRACK_LENGTH,1);
   if(eliminationGridValid(at,count,0))return {phase:at,offset:0,grid:Array.from({length:count},(_,i)=>eliminationGridPosition(at,i)),jumpAdjusted:safe.jump};
 }
 // Exhaustive safe fallback. No unsafe return near either jump.
 for(let j=0;j<Math.ceil(TRACK_LENGTH/30);j++){
   const at=mod(safe.phase-j*30/TRACK_LENGTH,1);
   if(eliminationGridValid(at,count,0))return {phase:at,offset:0,grid:Array.from({length:count},(_,i)=>eliminationGridPosition(at,i)),jumpAdjusted:safe.jump};
 }
 const at=0,offset=ELIM_START_OFFSET;
 return {phase:at,offset,grid:Array.from({length:count},(_,i)=>eliminationGridPosition(at,i,offset)),jumpAdjusted:'fallback'};
}
function eliminationApplyGrid(fresh,point,index){window.TTRRacePowerups.shieldReset(race,fresh);
 Object.assign(fresh,{x:point.x,y:point.y,a:point.a,p:point.p,lastP:point.p,
  auditP:point.p,routeStableP:point.p,orangeLine:null,aiPassUntil:0,aiPassCooldown:0,aiPassSide:0,aiItemCheckAt:0,aiProgressWindow:null,aiRecoveryUntil:0,lastCheckpoint:point.p});
 fresh.elimDistance=-(Number.isFinite(point.rowDistance)?point.rowDistance:Math.floor(index/2)*ELIM_ROW_SPACING);fresh.mugApexPassed=point.p>.306&&point.p<.93;
 fresh.elimPrevP=point.p;fresh.elimPrevX=point.x;fresh.elimPrevY=point.y;
 fresh.elimTravelSinceCredit=0;fresh.elimLag=0;fresh.elimProtection=0;
 fresh.lastValidPosition={x:point.x,y:point.y,p:point.p,a:point.a,speed:46,laps:0,flags:[false,false,false],mugApexPassed:fresh.mugApexPassed,elimDistance:fresh.elimDistance};fresh.previousValidPosition=null;
 fresh.elimLastMeaningfulProgress=fresh.elimDistance;fresh.elimRecoveryCount=0;
 fresh.elimRecoveryWindowStart=-999;fresh.elimRecoveryStartDistance=fresh.elimDistance;
 fresh.elimStallSeconds=0;fresh.elimLastRecoveryAt=-999;
 return fresh;
}
function eliminationGridCameraPosition(grid){
 const mx=grid.reduce((sum,p)=>sum+p.x,0)/grid.length;
 const my=grid.reduce((sum,p)=>sum+p.y,0)/grid.length;
 return {x:mx,y:my};
}
function eliminationActive(){return ttrEliminationMode.eliminationActive();}
function knockOutElimination(c,reason='distacco'){return ttrEliminationMode.knockOutElimination(c,reason);}
function awardEliminationPoint(winner){return ttrEliminationMode.awardEliminationPoint(winner);}
function eliminationNewRound(){
 const e=race.elim;if(perfEnabled)for(const c of race.cars){const m=perfCars[c.id];if(m)perfSyncCounters(c,m);}perfKeepCareerRound(race);e.state='race';e.timer=0;e.winner=null;e.round++;e.roundTime=0;
 if(isDesk()&&!isBath())DR.resetObjects(props);
 race.oils=[];race.effects=[];race.countdown=3;SND.sfx('count');race.pickups.forEach(p=>p.cool=0);
 const placement=eliminationChooseGrid(e.restartPhase??0,race.cars.length);
 if(race.balanceV1===true&&placement.gridEnvelope)race.startGridInfo=r10GridInfo(placement);
 const order=ttrEliminationMode.nextGridOrder();
 race.cars.forEach(c=>{
  const i=order.indexOf(c.id),profileIndex=profiles.findIndex(pr=>pr.id===c.profile.id);
  const fresh=eliminationApplyGrid(createCar(c.id,profileIndex,placement.grid[i].p,i),placement.grid[i],i);
  const keep={r45Effects:c.r45Effects,r37Livery:c.r37Livery,variantAccent:c.variantAccent,variantLabel:c.variantLabel,variantSprite:c.variantSprite,shortcutDecisionCount:c.shortcutDecisionCount||0,shortcutAttemptCount:c.shortcutAttemptCount||0};
  // Reuse the object identity (player and UI references), not stale recovery/bridge state.
   for(const key of Object.keys(c))if(!(key in fresh))delete c[key];
   Object.assign(c,fresh,keep);c.eliminated=false;c.elimCelebration=0;
 });
 ttrEliminationMode.recordGrid();
 elimGridCamera=eliminationGridCameraPosition(placement.grid);
 camX=elimGridCamera.x;camY=elimGridCamera.y;
 elimCameraId=null;elimCameraProgress=0;elimFocusWeight=0;elimCandidateId=null;elimCandidateSince=0;elimBanner.style.display='none';refreshEliminationBoard();
 // The round number is already visible in the upper HUD; do not cover the race with a duplicate announcement.
 hud();
}
function eliminationProgressUpdate(c,pr,dt){return ttrEliminationMode.eliminationProgressUpdate(c,pr,dt);}
// A point is awarded only after every rival has genuinely left the leader's visible camera
// for a sustained interval. Progress alone and recoveries never knock a car out.
function eliminationViewBounds(){
 // Use the ACTUAL camera and zoom used by the renderer, not a second prediction.
 const zoom=scale||.65;
 const yScale=window.TTRCameraLab?.factor||1,halfW=(sw||innerWidth)/(2*zoom),halfH=(sh||innerHeight)/(2*zoom*yScale);
 return {x:camX,y:camY,halfW,halfH,yScale,worldW:WORLD_W,worldH:WORLD_H};
}
// A shallow, legal corner cut may put a car physically ahead while nearest-track
// phase stalls or momentarily regresses. Resolve *close* overtakes from geometry,
// independently of accumulated progress, only when the two cars share a bend.
// Read the main track near a car's last known legal phase. A small inside bend cut
// can be 150–225 units off the centreline and nearestCourse may temporarily latch
// onto a different segment, so geometry beats that unstable projection.
function eliminationLegalMainPosition(c){
 const anchor=Number.isFinite(c.p)?c.p:nearestTrack(c,points).p;
 const local=nearestTrackWindow(c,points,anchor,.092);
 const global=nearestTrack(c,points);
 return local.distance<=245?local:global;
}
function eliminationPhysicalOvertake(challenger,incumbent){
 if(!challenger||!incumbent||challenger===incumbent)return false;
 const bad=c=>c.done||c.eliminated||c.onBridge||(!race.proof&&!race.certifiedCareer&&!race.careerV2&&(c.seasonBranch||c.sofaBranch))||c.bridgeMissActive||c.bridgeLandingActive||
   c.routePinch||c.tableFalling>0||c.respawnGrace>0||
   ((c.offtrackSeconds||0)>2.2&&!(c.offtrackReturnGrace>0));
 if(bad(challenger)||bad(incumbent))return false;
 const dx=challenger.x-incumbent.x,dy=challenger.y-incumbent.y;
 if(Math.hypot(dx,dy)>335)return false; // only compare drivers sharing the same local bend
 const a=eliminationLegalMainPosition(challenger),b=eliminationLegalMainPosition(incumbent);
 if(a.distance>228||b.distance>228||phaseGap(a.p,b.p)>.065)return false;
 const t0=tangent(b.p),t1=tangent(a.p);
 // Opposing turns or unrelated hairpin branches are NOT overtakes.
 if(Math.cos(angleDiff(t0,t1))<.60)return false;
 const courseAdvance=eliminationSignedArc(a.p,b.p);
 if(courseAdvance < -140 || courseAdvance > 360)return false;
 if((challenger.elimDistance||0)+115<(incumbent.elimDistance||0))return false;
 const fx0=Math.cos(t0)+Math.cos(t1),fy0=Math.sin(t0)+Math.sin(t1);
 const norm=Math.hypot(fx0,fy0)||1,fx=fx0/norm,fy=fy0/norm;
 const forward=dx*fx+dy*fy,across=-dx*fy+dy*fx;
 if(forward<=29||Math.abs(across)>195)return false;
 const heading=Math.atan2(fy,fx);
 return challenger.speed>9&&Math.cos(angleDiff(challenger.a,heading))>.14&&
        Math.cos(angleDiff(incumbent.a,heading))>-.08;
}
function eliminationProjectedAhead(challenger,incumbent){
 if(!challenger||!incumbent||challenger===incumbent)return false;
 const unsafe=c=>c.eliminated||c.done||c.tableFalling>0||c.routePinch||c.respawnGrace>0||(!race.proof&&!race.certifiedCareer&&!race.careerV2&&(c.seasonBranch||c.sofaBranch))||
  c.bridgeMissActive||c.bridgeLandingActive||((c.offtrackSeconds||0)>2.2&&!(c.offtrackReturnGrace>0));
 if(unsafe(challenger)||unsafe(incumbent))return false;
 const a=nearestTrackWindow(challenger,points,challenger.p,.055);
 const b=nearestTrackWindow(incumbent,points,incumbent.p,.055);
 if(a.distance>188||b.distance>188)return false;
 if(Math.cos(angleDiff(tangent(a.p),tangent(b.p)))<.60)return false;
 const ahead=mod(a.p-b.p,1);
 if(ahead<=.012||ahead>=.085)return false;
 if((incumbent.elimDistance||0)-(challenger.elimDistance||0)>65)return false;
 if(Math.cos(angleDiff(challenger.a,tangent(a.p)))<.38)return false;
 return true;
}
function eliminationCameraLeader(){
 const active=eliminationActive();if(!active.length)return race.player;
 const ranked=ttrEliminationMode.eliminationRanking();
 const followShortcut=!race.proof&&!race.certifiedCareer&&!race.careerV2;
 const incumbent=active.find(c=>c.id===elimCameraId&&(!isBox()||followShortcut||!(c.boxTransit>0)));
 // The legal tunnel credit arrives at the outlet. Keep the entering leader until
 // then; the camera travels through the pocket trajectory, not another road car.
 const proposed=isBox()?(followShortcut?(incumbent?.boxTransit>0?incumbent:ranked[0]):(ranked.find(c=>!(c.boxTransit>0))||ranked[0])):ranked[0];
 let leader=proposed;
 if(incumbent&&proposed!==incumbent){
   const gap=(proposed.elimDistance||0)-(incumbent.elimDistance||0);
   const garden=race.trackId==='giardino-mini-gp';
   const unstable=c=>garden&&(c.onBridge||c.gardenBranch||c.gardenExitProtectedUntil>race.time||c.routePinch||c.offtrack||c.respawnGrace>0);
   const clearLead=gap>(garden?230:150)&&Math.hypot(proposed.x-incumbent.x,proposed.y-incumbent.y)>120&&!unstable(proposed)&&!unstable(incumbent)&&!eliminationPhysicalOvertake(incumbent,proposed);
   if(!clearLead){
     if(elimCandidateId!==proposed.id){elimCandidateId=proposed.id;elimCandidateSince=race.time;}
     if(race.time-elimCandidateSince<(garden?.50:.30)-1e-8)leader=incumbent;
   }
 }
 if(leader===proposed){elimCandidateId=null;elimCandidateSince=0;}
 if(elimCameraId!==leader.id){race.elim.lastLeaderSwitchTime=race.time;elimFocusWeight=0;ttrEliminationMode.logEvent('camera',{from:elimCameraId,to:leader.id,progress:+(leader.elimDistance||0).toFixed(2)});}
 race.elim.cameraPending=elimCandidateId!==null;
 elimCameraId=leader.id;elimCameraProgress=leader.elimDistance||0;
 return leader;
}
// The leader is always the anchor; a tightly packed group can share the image
// without pulling the lens all the way back towards a cluster of slower cars.
function eliminationCameraTarget(){
 const active=eliminationActive();if(!active.length)return {x:camX,y:camY};
 const leader=eliminationCameraLeader();
 const near=active.filter(c=>c!==leader&&!(c.boxTransit>0)&&Math.hypot(c.x-leader.x,c.y-leader.y)<165&&
   Math.abs((leader.elimDistance||0)-(c.elimDistance||0))<195);
 const closest=active.filter(c=>c!==leader&&!(c.boxTransit>0)).reduce((best,c)=>
   Math.min(best,Math.max(0,(leader.elimDistance||0)-(c.elimDistance||0))),Infinity);
 const requested=clamp((closest-110)/135,0,1);
 const smoothing=1-Math.exp(-Math.min(.05,renderDelta)*6.5);
 elimFocusWeight+=(requested-elimFocusWeight)*smoothing;
 let x=leader.x*2.8,y=leader.y*2.8,weight=2.8;
 for(const c of near){
   const dist=Math.hypot(c.x-leader.x,c.y-leader.y);
   const w=Math.max(.10,(1-dist/175)*.54);
   x+=c.x*w;y+=c.y*w;weight+=w;
 }
 x/=weight;y/=weight;
 const blend=1-elimFocusWeight;
 // Even an eight-car pileup cannot push the actual leader off the centre area.
 return {x:leader.x+clamp((x-leader.x)*blend,-48,48),
         y:leader.y+clamp((y-leader.y)*blend,-48,48)};
}
// A single atomic pass can eliminate ALL cars outside the actual camera on the
// same frame. Individual timers are independent: never early-return after 1 KO.
function eliminationEvaluate(dt){return ttrEliminationMode.eliminationEvaluate(dt);}
function eliminationEndPoint(dt){return ttrEliminationMode.eliminationEndPoint(dt);}
// Results hotfix: preserve each model's approved garage angle and distinguish
// same-model racers by the actual race paint, not artificial name suffixes.
// Fase 11a: i risultati sono ora renderizzati nel modulo dedicato.
function showEliminationResults(){return ttrRaceResults.showEliminationResults();}

function createCar(index,p,t=0,slot=index){return ttrRaceGrid.createCar(index,p,t,slot);}


function assignDuplicateAccents(){return ttrRaceGrid.assignDuplicateAccents();}
const TTRLoadingCopy={"it":["CIRCUITO","MAPPA DEL CIRCUITO","PARTENZA","SCORCIATOIA","SCORCIATOIE E OSTACOLI","CIRCUITO PRONTO","AVVIA GARA","TURBO","Aumenta la velocità","OLIO","Fa sbandare chi segue","PINZA","Aggancia chi precede per superarlo","Non disponibile in Prova a tempo","Rampa sul toast","Allinea la vettura per sfruttare il salto.","Latte e marmellata","Controlla la traiettoria sulle superfici scivolose o appiccicose.","Buca A → C","Entra nel verso corretto; evita le altre buche.","Stecche e biglie","La punta della stecca permette un saltello; evita gli ostacoli.","Record personale"],"en":["TRACK","TRACK MAP","START","SHORTCUT","SHORTCUTS & OBSTACLES","TRACK READY","START RACE","TURBO","Boost your speed","OIL","Makes following cars skid","CLAW","Grabs the car ahead to pass it","Unavailable in Time Trial","Toast ramp","Line up the car for the jump.","Milk and jam","Control your line on slippery or sticky surfaces.","Pocket A → C","Enter in the correct direction; avoid other pockets.","Cues and balls","Jump over the cue tip; avoid obstacles.","Personal best"],"es":["CIRCUITO","MAPA DEL CIRCUITO","SALIDA","ATAJO","ATAJOS Y OBSTÁCULOS","CIRCUITO LISTO","INICIAR CARRERA","TURBO","Aumenta la velocidad","ACEITE","Hace derrapar a quien sigue","PINZA","Engancha al coche de delante para adelantar","No disponible en contrarreloj","Rampa de tostada","Alinea el coche para saltar.","Leche y mermelada","Controla la trayectoria en superficies resbaladizas o pegajosas.","Tronera A → C","Entra en el sentido correcto; evita las demás.","Tacos y bolas","Salta por la punta del taco; evita obstáculos.","Récord personal"],"de":["STRECKE","STRECKENKARTE","START","ABKÜRZUNG","ABKÜRZUNGEN & HINDERNISSE","STRECKE BEREIT","RENNEN STARTEN","TURBO","Erhöht das Tempo","ÖL","Lässt Verfolger rutschen","GREIFER","Greift den Vordermann zum Überholen","Im Zeitfahren nicht verfügbar","Toastrampe","Richte das Auto für den Sprung aus.","Milch und Marmelade","Vorsicht auf rutschigen und klebrigen Flächen.","Tasche A → C","Fahre richtig hinein; meide die anderen Taschen.","Queues und Kugeln","Springe über die Queue-Spitze; meide Hindernisse.","Persönliche Bestzeit"],"fr":["CIRCUIT","CARTE DU CIRCUIT","DÉPART","RACCOURCI","RACCOURCIS ET OBSTACLES","CIRCUIT PRÊT","LANCER LA COURSE","TURBO","Augmente la vitesse","HUILE","Fait déraper les poursuivants","PINCE","Accroche la voiture devant pour la dépasser","Indisponible en contre-la-montre","Rampe de pain grillé","Aligne la voiture pour sauter.","Lait et confiture","Contrôle la trajectoire sur les surfaces glissantes ou collantes.","Poche A → C","Entre dans le bon sens ; évite les autres poches.","Queues et billes","Saute sur la pointe de la queue ; évite les obstacles.","Record personnel"],"pt":["PISTA","MAPA DA PISTA","PARTIDA","ATALHO","ATALHOS E OBSTÁCULOS","PISTA PRONTA","INICIAR CORRIDA","TURBO","Aumenta a velocidade","ÓLEO","Faz os seguidores derraparem","GARRA","Agarra o carro à frente para ultrapassar","Indisponível no contrarrelógio","Rampa de torrada","Alinha o carro para saltar.","Leite e geleia","Controla a trajetória em superfícies escorregadias ou pegajosas.","Caçapa A → C","Entra no sentido correto; evita as outras.","Tacos e bolas","Salta sobre a ponta do taco; evita os obstáculos.","Recorde pessoal"]};
const TTRLoadText=()=>TTRLoadingCopy[I18N.getLang()]||TTRLoadingCopy.it;
// Loading guide: real route and physical hazards, without promising an exact opening lap in every mode.
const TTRTrackTips=Object.freeze({
 "colazione-turbo":{it:["Aspetta che la fetta di pane cada e apra il ponte.","Allineati alla lama del coltello per il salto; evita latte e marmellata."],en:["Wait for the toast to land and open the bridge.","Line up with the knife blade to jump; avoid milk and jam."],es:["Espera a que caiga la tostada y abra el puente.","Alinéate con la hoja del cuchillo para saltar; evita leche y mermelada."],de:["Warte, bis der Toast landet und die Brücke öffnet.","Ziele für den Sprung auf die Messerklinge; meide Milch und Marmelade."],fr:["Attends que le toast retombe et ouvre le pont.","Aligne-toi sur la lame du couteau pour sauter ; évite lait et confiture."],pt:["Espera que a torrada caia e abra a ponte.","Alinha-te com a lâmina da faca para saltar; evita leite e compota."]},
 "box-di-biliardo":{it:["Dopo il colpo di stecca, entra nella buca A per uscire dalla C.","Schiva le biglie mobili; le sponde non sono percorribili."],en:["After the cue strikes, enter pocket A to exit at C.","Dodge moving balls; the cushions are not drivable."],es:["Tras el golpe del taco, entra en la tronera A para salir por C.","Esquiva las bolas en movimiento; no circules sobre las bandas."],de:["Nach dem Stoß: In Tasche A hinein und bei C wieder heraus.","Weiche rollenden Kugeln aus; die Banden sind nicht befahrbar."],fr:["Après le coup de queue, entre dans la poche A pour ressortir en C.","Évite les billes mobiles ; les bandes ne sont pas praticables."],pt:["Após a tacada, entra na bolsa A para sair pela C.","Desvia-te das bolas em movimento; as tabelas não são transitáveis."]},
 "desk-drift":{it:["Quando il righello si abbassa sulle rampe, attraversalo in linea retta.","Il cavo del mouse e l’elastico fanno saltellare; evita l’inchiostro."],en:["When the ruler settles on its ramps, cross it in a straight line.","The mouse cable and rubber band cause bumps; avoid the ink."],es:["Cuando la regla baje sobre las rampas, crúzala en línea recta.","El cable del ratón y la goma provocan saltos; evita la tinta."],de:["Sobald das Lineal auf den Rampen liegt, fahre gerade darüber.","Mauskabel und Gummiband sorgen für Sprünge; meide die Tinte."],fr:["Quand la règle repose sur les rampes, traverse en ligne droite.","Le câble de souris et l’élastique font bondir ; évite l’encre."],pt:["Quando a régua baixar sobre as rampas, atravessa-a em linha reta.","O cabo do rato e o elástico causam saltos; evita a tinta."]},
 "bagno-sprint":{it:["Aspetta che la vasca si riempia e compaia il ponte di schiuma.","Controsterza quando soffia il phon e tieniti lontano dallo spazzolino elettrico quando ronza."],en:["Wait for the tub to fill and the foam crossing to appear.","Steer into the wind when the hair dryer blows, and keep clear of the electric toothbrush when it buzzes."],es:["Espera a que la bañera se llene y aparezca el paso de espuma.","Contravolantea cuando sople el secador y aléjate del cepillo eléctrico cuando zumbe."],de:["Warte, bis sich die Badewanne füllt und der Schaumweg erscheint.","Lenke gegen, wenn der Föhn bläst, und halte Abstand zur elektrischen Zahnbürste, wenn sie brummt."],fr:["Attends que la baignoire se remplisse et que le passage de mousse apparaisse.","Contrebraque quand le sèche-cheveux souffle et éloigne-toi de la brosse à dents électrique quand elle bourdonne."],pt:["Espera que a banheira encha e apareça a passagem de espuma.","Contravira quando o secador soprar e afasta-te da escova elétrica quando zumbir."]},
 "garage-grid":{it:["Usa il ponte dell’officina quando è aperto; resta al centro.","Evita le macchie di grasso e le griglie che rallentano."],en:["Use the workshop bridge once open; stay centred.","Avoid grease patches and grates that slow you down."],es:["Usa el puente del taller cuando se abra; mantente en el centro.","Evita manchas de grasa y rejillas que te ralentizan."],de:["Nutze die Werkstattbrücke erst nach dem Öffnen; fahre mittig.","Meide Fettflecken und Gitter, die dich abbremsen."],fr:["Utilise le pont de l’atelier une fois ouvert ; reste au centre.","Évite les flaques de graisse et les grilles qui ralentissent."],pt:["Usa a ponte da oficina quando abrir; mantém-te no centro.","Evita manchas de gordura e grelhas que te abrandam."]},
 "giardino-mini-gp":{it:["Quando sono aperti, prova il ponticello e il passaggio sul sottovaso.","Guida con precisione fra vasi, pietre e terreno umido."],en:["Once open, try the little bridge and the plant-saucer crossing.","Steer carefully between pots, stones and damp ground."],es:["Cuando se abran, prueba el puente y el paso por el plato de maceta.","Conduce con precisión entre macetas, piedras y suelo húmedo."],de:["Teste nach dem Öffnen Brücke und Blumentopfuntersetzer.","Fahre vorsichtig zwischen Töpfen, Steinen und feuchtem Boden."],fr:["Une fois ouverts, essaie le pont et le passage sur la soucoupe.","Conduis avec précision entre pots, pierres et sol humide."],pt:["Quando abrirem, experimenta a ponte e a travessia pelo prato do vaso.","Conduz com precisão entre vasos, pedras e solo húmido."]},
 "market-rush":{it:["Quando la cassa suona, il nastro parte e la sbarra si alza: entra dritto, l’imbocco è stretto.","Sali veloce e dritto sul cartone per saltare la passata; sulla brina gira prima e con calma."],en:["When the till rings the belt starts and the barrier lifts: go in straight, the entrance is narrow.","Hit the cardboard fast and straight to jump the sauce; on the frost, turn early and gently."],es:["Cuando suena la caja, la cinta arranca y la barrera se levanta: entra recto, el acceso es estrecho.","Sube rápido y recto al cartón para saltar la salsa; sobre la escarcha gira antes y con suavidad."],de:["Wenn die Kasse klingelt, läuft das Band an und die Schranke geht hoch: Fahr gerade hinein, die Einfahrt ist eng.","Nimm den Karton schnell und gerade, um über die Soße zu springen; auf dem Reif früh und sanft lenken."],fr:["Quand la caisse sonne, le tapis démarre et la barrière se lève : entre bien droit, l’accès est étroit.","Prends le carton vite et droit pour sauter la sauce ; sur le givre, tourne tôt et en douceur."],pt:["Quando a caixa toca, o tapete arranca e a barreira sobe: entra a direito, a entrada é estreita.","Sobe rápido e a direito no cartão para saltar o molho; na geada, vira mais cedo e com calma."]},
 "sofa-loop":{it:["Quando il telefono suona e scivola via, il telecomando è libero: sali dritto, i tasti fanno traballare l’auto.","La coda del gatto passa sulla curva sempre con lo stesso ritmo: tieniti largo o aspetta che si ritiri."],en:["When the phone rings and slides away, the remote is free: drive on straight, the buttons shake the car.","The cat’s tail sweeps the bend at a steady rhythm: stay wide or wait for it to pull back."],es:["Cuando el teléfono suena y se desliza, el mando queda libre: sube recto, los botones hacen temblar el coche.","La cola del gato barre la curva siempre con el mismo ritmo: ábrete o espera a que se retire."],de:["Wenn das Telefon klingelt und wegrutscht, ist die Fernbedienung frei: Fahr gerade auf, die Tasten rütteln am Auto.","Der Katzenschwanz fegt im festen Takt über die Kurve: Bleib außen oder warte, bis er zurückgeht."],fr:["Quand le téléphone sonne et glisse, la télécommande est libre : monte bien droit, les touches secouent la voiture.","La queue du chat balaie le virage toujours au même rythme : reste large ou attends qu’elle se retire."],pt:["Quando o telefone toca e desliza, o comando fica livre: sobe a direito, os botões fazem abanar o carro.","A cauda do gato varre a curva sempre ao mesmo ritmo: vai por fora ou espera que ela recue."]},
 "playroom-panic":{it:["Quando il trenino parte lo spago abbassa il ponte levatoio: passaci sopra ed entra nel castello.","Se arriva il treno prendi la rampa e saltalo: al primo passaggio è a destra, al secondo a sinistra."],en:["When the toy train leaves, its string lowers the drawbridge: drive over it and into the castle.","If the train is coming, take the ramp and jump it: on the right at the first crossing, on the left at the second."],es:["Cuando arranca el trenecito, el cordel baja el puente levadizo: pasa por encima y entra en el castillo.","Si llega el tren, toma la rampa y sáltalo: en el primer paso a nivel está a la derecha, en el segundo a la izquierda."],de:["Fährt die Holzeisenbahn los, senkt die Schnur die Zugbrücke: Fahr darüber und hinein in die Burg.","Kommt der Zug, nimm die Rampe und spring drüber: am ersten Bahnübergang rechts, am zweiten links."],fr:["Quand le petit train part, la ficelle abaisse le pont-levis : passe dessus et entre dans le château.","Si le train arrive, prends la rampe et saute-le : à droite au premier passage à niveau, à gauche au deuxième."],pt:["Quando o comboio parte, o cordel baixa a ponte levadiça: passa por cima e entra no castelo.","Se o comboio vier, usa a rampa e salta-o: na primeira passagem de nível fica à direita, na segunda à esquerda."]},
 "laundry-slide":{it:["Quando parte la centrifuga l’asse da stiro cade sugli asciugamani: salici e passi sopra l’acqua saponata.","Nella curva accanto alla lavatrice tieni l’interno: all’esterno c’è schiuma e si scivola."],en:["When the spin cycle starts, the ironing board drops onto the towels: climb it and cross above the soapy water.","In the bend beside the washing machine stay on the inside: the outside is foamy and slippery."],es:["Cuando empieza el centrifugado, la tabla de planchar cae sobre las toallas: súbete y pasa por encima del agua jabonosa.","En la curva junto a la lavadora ve por el interior: por fuera hay espuma y se resbala."],fr:["Quand l’essorage démarre, la planche à repasser tombe sur les serviettes : monte dessus et passe au-dessus de l’eau savonneuse.","Dans le virage près de la machine à laver, reste à l’intérieur : dehors, la mousse fait glisser."],de:["Wenn das Schleudern beginnt, fällt das Bügelbrett auf die Handtücher: Fahr hinauf und über das Seifenwasser.","Bleib in der Kurve neben der Waschmaschine innen: Außen liegt Schaum und es ist rutschig."],pt:["Quando começa a centrifugação, a tábua de passar cai sobre as toalhas: sobe e passa por cima da água com sabão.","Na curva ao lado da máquina de lavar segue por dentro: por fora há espuma e escorrega."]},
 "terrazza-veloce":{it:["Quando la raffica porta via il cappello di paglia, il vicolo fra i vasi è libero: tagliaci dentro.","Se le girandole corrono sta per arrivare il vento: sterza un po’ contro e resta in strada."],en:["Once the gust carries the straw hat away, the alley between the pots is clear: cut through it.","When the pinwheels start spinning, the wind is coming: steer slightly into it and stay on the road."],es:["Cuando la ráfaga se lleva el sombrero de paja, el callejón entre las macetas queda libre: ataja por ahí.","Si los molinillos se aceleran llega el viento: gira un poco en contra y no te salgas."],fr:["Quand la rafale emporte le chapeau de paille, la ruelle entre les pots est libre : coupe par là.","Si les moulinets s’emballent, le vent arrive : contre-braque un peu et reste sur la route."],de:["Wenn die Böe den Strohhut mitnimmt, ist die Gasse zwischen den Töpfen frei: Fahr hindurch.","Drehen sich die Windräder schneller, kommt der Wind: Lenk leicht dagegen und bleib auf der Straße."],pt:["Quando a rajada leva o chapéu de palha, a viela entre os vasos fica livre: corta por lá.","Se os cata-ventos aceleram, vem aí o vento: vira um pouco contra e mantém-te na estrada."]},
 "lab-finale":{it:["Al secondo giro la calamita libera il passaggio fra le provette; poco dopo l’azoto gela la vaschetta: ci corri sopra, ma scivola.","Passa veloce sul fluido viola, o affondi. Sul piatto girevole tieni la sinistra: ti porta avanti."],en:["On lap two the magnet clears the way between the test tubes; then nitrogen freezes the tray: you can drive over it, but it’s slippery.","Cross the purple fluid fast or you’ll sink in. On the turntable keep left: it carries you forward."],es:["En la segunda vuelta el imán despeja el paso entre las probetas; luego el nitrógeno congela la cubeta: se puede cruzar, pero resbala.","Cruza rápido el fluido violeta o te hundirás. En el plato giratorio ve por la izquierda: te lleva hacia delante."],de:["In Runde zwei räumt der Magnet den Weg zwischen den Reagenzgläsern frei; dann gefriert die Wanne: befahrbar, aber glatt.","Fahr schnell über die violette Masse, sonst sinkst du ein. Auf dem Drehteller links halten: Er trägt dich nach vorn."],fr:["Au deuxième tour, l’aimant libère le passage entre les éprouvettes ; puis l’azote gèle le bac : on peut rouler dessus, mais ça glisse.","Traverse vite le fluide violet, sinon tu t’enfonces. Sur le plateau tournant, reste à gauche : il te pousse vers l’avant."],pt:["Na segunda volta o íman abre a passagem entre os tubos de ensaio; depois o azoto congela a tina: dá para passar, mas escorrega.","Atravessa depressa o fluido roxo, ou afundas. No prato giratório vai pela esquerda: leva-te para a frente."]},
});
const TTRHazardTipTitle={"it":"OSTACOLI","en":"HAZARDS","es":"OBSTÁCULOS","de":"HINDERNISSE","fr":"OBSTACLES","pt":"OBSTÁCULOS"};
let loadingToken=0;
const private3DLoadError=()=>({it:'Circuito 3D non pronto. Riprova il caricamento.',en:'3D track not ready. Retry loading.',es:'Circuito 3D no preparado. Reintenta la carga.',de:'3D-Strecke nicht bereit. Erneut laden.',fr:'Circuit 3D non prêt. Réessaie le chargement.',pt:'Pista 3D não pronta. Tenta carregar novamente.'}[I18N.getLang()]||'3D track not ready. Retry loading.');
function loadingAssetFailure(mode,token,button,scene3D=false){if(token!==loadingToken)return;$('loadingStateLabel').textContent=scene3D?private3DLoadError():assetCopy()[1];button.hidden=false;button.disabled=false;button.textContent=assetCopy()[2];button.onclick=()=>openCircuitLoading(mode);}

async function openCircuitLoading(mode){
 if(mode==='career'){const e=window.TTRCareer?.getEvent();if(!e||!window.TTRCareerCore.event(window.TTRCareer.getState(),e.index,e.boss))return;selectedTrackId=e.trackId;}
 if(mode==='online'&&(!onlineSession?.started||!ONLINE_TRACKS.includes(onlineSession.trackId)))return;
 if(mode==='online')selectedTrackId=onlineSession?.trackId||'colazione-turbo';
 ttrRaceResults.cancelMusicTimer();
 cancelGarageLoad();window.TTRAssets.releaseShowroom();
 const token=++loadingToken,wrap=$('loadingTrack');
 if(!wrap){initRace(mode);return;}
 const startButton=$('ttrLaunchRace'),copy=TTRLoadText(),chosen=TTRCircuitCatalog.find(c=>c.id===selectedTrackId);
 startButton.hidden=false;startButton.disabled=true;
 $('loadingStateLabel').textContent=t('loading');
 startButton.textContent=copy[6];const back=$('ttrLoadingBack');if(back){back.textContent=assetCopy()[3];back.onclick=()=>{if(mode==='online')onlineQuit();mainMenu();};}
 startButton.onclick=()=>{if(token!==loadingToken||startButton.disabled)return;startButton.disabled=true;try{initRace(mode);}catch(err){console.error('Race start failed',selectedTrackId,mode,err);race=null;preparedCircuitId=null;wrap.hidden=false;$('hud').style.display='none';$('controls').style.display='none';loadingAssetFailure(mode,token,startButton);}};
 race=null;syncAudio();wrap.hidden=false;$('screen').hidden=true;$('screen').style.display='none';$('garageScreen').hidden=true;if($('careerScreen'))$('careerScreen').hidden=true;if($('careerMissionsScreen'))$('careerMissionsScreen').hidden=true;
 const bar=$('loadingRaceFill'),paint=()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
 // The presentation has a minimum visible duration, but resource work starts immediately.
 bar.classList.remove('ttr-loading-pending');bar.style.transition='none';bar.style.width='0%';
 let progress=0,target=16,frame=0,last=performance.now(),resolveFinished;
 const finished=new Promise(resolve=>{resolveFinished=resolve;});
 const stop=()=>{cancelAnimationFrame(frame);resolveFinished(false);};
 const animate=now=>{
  if(token!==loadingToken||wrap.hidden){resolveFinished(false);return;}
  const dt=Math.max(0,now-last);last=now;
  progress=Math.min(target,progress+dt*100/1600);
  bar.style.width=progress.toFixed(2)+'%';
  if(progress>=100){resolveFinished(true);return;}
  frame=requestAnimationFrame(animate);
 };
 frame=requestAnimationFrame(animate);
 try{
 await paint();if(token!==loadingToken){stop();return;}
 selectCircuit(selectedTrackId,palcoWanted(mode),ttrChatTracksPreview(mode,selectedTrackId));target=52;
 $('loadingMode').textContent=mode==='online'?'ONLINE · R22C.1-candidate':t(mode==='career'?'career':mode==='trial'?'timeTrial':mode==='elimination'?'elimination':'quickRace');
 $('loadingTrackIndex').textContent='· '+copy[0]+' '+String(chosen?.index||1).padStart(2,'0')+' / '+TTRCircuitCatalog.length;
 $('loadingTrackName').textContent=chosen?.name.toUpperCase()||t('trackName');
 $('loadingMapLabel').textContent=copy[1];
 $('loadingTipsTitle').textContent=copy[4];
 const guide=$('loadingTips');guide.replaceChildren();
 const lang=I18N.getLang(),trackTips=TTRTrackTips[circuitId],tips=trackTips?.[lang]||trackTips?.it;
 if(tips)for(const [i,value] of tips.entries()){
  const row=document.createElement('div'),title=document.createElement('b'),detail=document.createElement('span');
  title.textContent=i?TTRHazardTipTitle[lang]||TTRHazardTipTitle.it:copy[3];detail.textContent=value;row.append(title,detail);guide.append(row);
 }
 const power=$('loadingPowerups');power.replaceChildren();
 const guideCopy=TTRGuideText();
 const shieldAvailable=mode==='online'?onlineSession?.powerBalanceV1===true&&onlineSession?.shieldV1===true:!window.TTR_PAGELESS&&['race','elimination'].includes(mode)&&!r24Training&&!r28Cup;
 for(const [i,k] of ['turbo','oil','claw','shield'].entries()){
  const off=(mode==='trial'&&i>0)||(k==='shield'&&!shieldAvailable),chip=document.createElement('div');chip.className='power-chip'+(off?' unavailable':'');
  const ico=document.createElement('span');ico.className='up-icon';ico.innerHTML=window.TTRHudVisuals.icon(k);
  const label=document.createElement('span'),name=document.createElement('strong'),detail=document.createElement('small');name.textContent=k==='shield'?guideCopy[0]:copy[7+i*2];detail.textContent=k==='shield'?(off?guideCopy[2]:guideCopy[1]):off?copy[13]:copy[8+i*2];label.append(name,detail);chip.append(ico,label);power.append(chip);
 }
 TTRPaintMapKey($('loadingMapKey'),TTRDrawSelectedTrack($('loadingCircuitMap'),chosen,true,false,mode));
 target=52;SND.music(mode==='career'&&window.TTRCareer?.getEvent()?.boss?'careerBossPrep':SND.modeTheme(mode));
 SND.preloadRace?.(circuitId,mode==='career'&&window.TTRCareer?.getEvent()?.boss?'careerBoss':mode,profiles[selectedCar]?.id);
 await paint();if(token!==loadingToken){stop();return;}
 const planned=window.TTRRaceFlow.modeSettings(mode,TTRModeConfigs[mode]||null,selectedCar,onlineSession,mode==='career'?TTRCareerDifficulty():1);
 const indices=mode==='online'?Array.from({length:planned.num},(_,i)=>onlineSession.r35Event?.forcedCar??(onlineSession.grid??onlineSession.members)[i]?.car??(onlineSession.career?window.TTRRaceGrid.offlineOpponentsForTrack(profiles,onlineSession.members[0].car,planned.num-1,0,'career',circuitId,onlineSession.career.boss)[i-1]:onlineSession.cpuCars?.[i]??i%7)):[planned.pr,...window.TTRRaceGrid.offlineOpponentsForTrack(profiles,planned.pr,planned.num-1,mode==='trial'?0:offlineGridCursor,mode,circuitId,mode==='career'?window.TTRCareer?.getEvent()?.boss:undefined)];
 const models=indices.map(i=>profiles[i].id);
 // Optional 3/4 result paint sheet; loading it never blocks the live race.
 void window.TTRAssets.prepareResultPaints?.(models);
 const artKeys=mode==='online'?window.TTRRaceGrid.duplicateArtPlan(models):models;
 const r37Load=window.TTRR37Livery.prepareRace(mode,indices,profiles,mode==='online'?(onlineSession.grid??onlineSession.members):null);
 const art=()=>window.TTRAssets.ensureRaceReady(artKeys,(done,total)=>{if(token===loadingToken)target=52+38*done/Math.max(1,total);});
 // A race seen in 3D shows none of the 2D cars: their pictures are fetched only if the stage cannot start, or stops.
 const vista3D=palcoPrepare(mode,models,k=>{if(token===loadingToken)target=Math.max(target,52+38*k);});
 const private3D=window.TTRR18PrivatePage&&mode==='online';
 const cars2D=private3D?vista3D:palcoWanted(mode)?vista3D.then(ok=>ok||art()):art();
 const [vehiclesReady,deskReady,propsReady]=await Promise.all([cars2D,isDesk()&&!isBath()?(isSeason()?window.TTRSeasonVisuals.ensureReady(circuitId):isSofa()?window.TTRSofaVisuals.ensureReady():isMarket()?window.TTRMarketVisuals.ready:isGarden()?window.TTRGardenVisuals.ready:isGarage()?window.TTRGarageVisuals.ready:window.TTRDeskVisuals.ready):isBath()?window.TTRBathVisuals.ready:true,Promise.all([window.TTRPropArt?.ready??true,isBreakfast()?window.TTRCircuitVisuals?.toastReady??true:true]).then(([props])=>props)]);
  await r37Load;const palcoOk=await vista3D;
  if(token!==loadingToken){stop();return;}
  if(private3D&&(!palcoOk||!window.TTRPalco3D?.pronto({trackId:selectedTrackId,chatTracksV1:ttrChatTracksPreview(mode,selectedTrackId)}))){stop();loadingAssetFailure(mode,token,startButton,true);return;}
  if(!race)worldInit();
  if(!vehiclesReady||!deskReady||!propsReady||(onlineSession?.extraR11&&!palcoOk)||(window.TTRExtraOnlineLab&&mode==='online'&&(!onlineSession?.palco3d||((window.TTRExtraOnlinePresentation?.TRACKS||[]).includes(onlineSession?.trackId)&&!onlineSession?.extraR11)))||(window.TTRR18PrivatePage&&mode==='online'&&!palcoOk)){stop();loadingAssetFailure(mode,token,startButton);return;}
  target=100;if(!await finished||token!==loadingToken)return;
  if(private3D&&!window.TTRPalco3D?.pronto({trackId:selectedTrackId,chatTracksV1:ttrChatTracksPreview(mode,selectedTrackId)})){loadingAssetFailure(mode,token,startButton,true);return;}
  $('loadingStateLabel').textContent=palcoWanted(mode)&&!palcoOk?PALCO_WORDS[I18N.getLang()]||PALCO_WORDS.it:copy[5];startButton.hidden=false;startButton.disabled=false;if(mode==='online'){if(onlineSession?.started&&token===loadingToken){startButton.disabled=true;wrap.hidden=true;initRace(mode);}}
 }catch(err){stop();if(token===loadingToken){console.warn('Track loading failed',selectedTrackId,mode,err);preparedCircuitId=null;loadingAssetFailure(mode,token,startButton);}}
}
let offlineGridCursor=0;
function initRace(mode){
 if(mode==='career'){const e=window.TTRCareer?.getEvent();if(!e||e.trackId!==selectedTrackId||!window.TTRCareerCore.event(window.TTRCareer.getState(),e.index,e.boss)||e.boss&&profiles[selectedCar]?.id==='neon')return;}
 if(mode==='online'&&(!onlineSession?.started||!ONLINE_TRACKS.includes(onlineSession.trackId)))return;
 if(mode==='online')selectedTrackId=onlineSession?.trackId||'colazione-turbo';selectCircuit(selectedTrackId,palcoWanted(mode),ttrChatTracksPreview(mode,selectedTrackId));
 releaseAllControls();
 const cfg=TTRModeConfigs[mode]||null;
 const modeSettings=window.TTRRaceFlow.modeSettings(mode,cfg,selectedCar,onlineSession,mode==='career'?TTRCareerDifficulty():1);
 const {num,pr,aiFactor,auto}=modeSettings;
 lastRaceSettings={num,pr,aiFactor,auto};
 onlineFinishDeadline=0;race={mode,trackId:circuitId,trackIndex:isSeason()?8+Season.ids.indexOf(circuitId):isSofa()?7:isMarket()?6:isGarden()?5:isGarage()?4:isBath()?3:isDesk()?2:isBox()?1:0,cars:[],player:null,pickups:[],oils:[],effects:[],time:0,countdown:3,paused:false,auto,aiFactor,finished:false,pauseOverlay:false,collisionCount:0,lastImpactSound:-10,careerStats:{pickups:0,turbos:0,oils:0,claws:0},careerRecorded:false,careerBoss:mode==='career'&&window.TTRCareer?.getEvent()?.boss===true};
 // R43 shared simulation flag from the authoritative room; old certified host paths stay frozen.
 race.r43TrackFixesV1=mode==='online'?onlineSession?.r43TrackFixesV1===true:!window.TTR_PAGELESS&&['race','elimination','career','trial'].includes(mode);
 race.chatTracksV1=ttrChatTracksPreview(mode,selectedTrackId);
 race.r22CurbsV1=mode==='online'&&onlineSession?.r22CurbsV1===true;const r23=mode==='online'&&onlineSession?.r23SceneV1===true;race.r23GardenV1=r23&&isGarden();race.r42GardenRocksV1=race.r23GardenV1&&onlineSession?.rankPickupV2===true;race.r23MarketV1=r23&&isMarket();race.marketCartContactV1=r23&&isMarket()&&onlineSession?.marketCartContactV1===true;race.r23CurbPoseV1=r23&&!!window.TTRExtraPilot?.ids.includes(race.trackId);race.r24CurbSpacingV1=race.r23CurbPoseV1&&onlineSession?.r24CurbSpacingV1===true;race.r24BilliardUniqueV1=!!(isBox()&&(mode==='online'?onlineSession?.r24BilliardUniqueV1===true:!window.TTR_PAGELESS));if(isBox())worldInit();
 race.balanceV1=mode==='online'&&window.TTRR18PrivatePage===true&&!onlineSession?.career;race.nativePhysicsV1=race.balanceV1; // same masses and sizes as the server
 if(mode==='online'&&onlineSession?.career&&onlineSession.career.kind!=='trial')race.diagnosticCareer={boss:!!onlineSession.career.boss,index:Number.isInteger(onlineSession.career.index)?onlineSession.career.index:null,eventMode:onlineSession.r40Elimination?'elimination':'race'};
 palcoAttach(race,mode);
 SND.setRaceContext(circuitId,race.careerBoss?'careerBoss':mode);
 if(isBox())BR.resetBalls(props);race.environmentEvents=window.TTREnvironmentEvents.create(race,props);if(race.mode!=='online'&&race.mode!=='trial')window.GardenArt?.warmDynamic(race.trackId);if(isBox())race.boxBalls=props.filter(o=>o.movable);
 if(isDesk()&&!isBath()){DR.resetObjects(props);race.deskProps=props;}
 if(mode==='elimination')race.elim=window.TTRModeElimination.initialState(num,TTRModeConfigs.elimination.elimGoal,ELIM_RULES_TEST.defaultGoal);
 const opponents=mode==='online'?null:window.TTRRaceGrid.offlineOpponentsForTrack(profiles,pr,num-1,mode==='trial'?0:offlineGridCursor,mode,circuitId,mode==='career'?window.TTRCareer?.getEvent()?.boss:undefined);
 if(mode!=='online'&&mode!=='trial')offlineGridCursor=(offlineGridCursor+Math.max(1,num-1))%profiles.length;
 const physicalGrid=onlineSession?.gridSlots;const slots=mode==='online'&&Array.isArray(physicalGrid)&&physicalGrid.length===num&&new Set(physicalGrid).size===num&&physicalGrid.every(x=>Number.isInteger(x)&&x>=0&&x<num)?physicalGrid:mode==='race'?window.TTRRaceGrid.startingSlots(num):Array.from({length:num},(_,i)=>i);
 for(let i=0;i<num;i++){const own=mode==='online'&&(onlineSession?.grid??onlineSession?.members)?.[i];const carIndex=mode==='online'&&Number.isInteger(onlineSession?.r35Event?.forcedCar)?onlineSession.r35Event.forcedCar:own?own.car:mode==='online'?(onlineSession?.career?window.TTRRaceGrid.offlineOpponentsForTrack(profiles,onlineSession.members[0].car,num-1,0,'career',circuitId,onlineSession.career.boss)[i-1]:onlineSession.cpuCars?.[i]??i%7):i===0?pr:opponents[i-1];race.cars.push(createCar(i,carIndex,mod(-(ELIM_START_OFFSET+Math.floor(slots[i]/2)*ELIM_ROW_SPACING)/TRACK_LENGTH,1),slots[i]));}
 if(isGarden()&&mode!=='elimination'){const grid=DR.startGrid(num);race.cars.forEach(c=>{const q=grid[c.gridSlot];Object.assign(c,{...q,lastP:q.p,auditP:q.p,routeStableP:q.p,lastCheckpoint:q.p});});}
 if(race.balanceV1===true&&num>1&&mode!=='elimination'&&!race.r40Network)r10ApplyQuickGrid(mode==='online'?r10ServerGrid():eliminationChooseGrid(0,num,true));
 assignDuplicateAccents();if(race.regole3d)window.TTRRegole3D.tinte(race);
 race.player=race.cars[mode==='online'&&onlineSession?onlineSession.slot:0];
 window.TTRR37Livery.assign(race,mode==='online'?(onlineSession.grid??onlineSession.members):null);
 if(mode==='trial'){if(isBreakfast()&&TTRBreakfastPickupLayout('trial',race))window.TTRModeTrial.setTrack(circuitId,false,false,'r17-breakfast-pickups-v1');const p=race.player.profile;race.trialSession=window.TTRTrialSession.create({trackId:circuitId,carId:p.id,carName:p.name});race.trialRecovery=race.player.shortcutRespawns||0;race.trialSession.sample(0,race.player,{force:true});race.trialGhost=window.TTRModeTrial.ghost(p.id,race.trialSession);}
 if(mode==='elimination'){
   const placement=eliminationChooseGrid(0,num,true);
   if(race.balanceV1===true&&placement.gridEnvelope)race.startGridInfo=r10GridInfo(placement);
   const slots=window.TTRRaceGrid.startingSlots(num);
   race.cars.forEach((c,i)=>{const slot=slots[i];eliminationApplyGrid(c,placement.grid[slot],slot);c.gridSlot=slot;c.eliminated=false;c.elimCelebration=0;});
   ttrEliminationMode.recordGrid();
 }
 race.sofaR19V1=isSofa()&&!!window.TTRExtraOnlineLab&&(onlineSession?.extraR11===true||onlineSession?.extraR11===1);
 race.curbEscapeV1=!!window.TTRExtraOnlineLab&&!!race.regole3d;
 race.fixedCurbsV1=!!race.regole3d&&(mode==='online'?onlineSession?.fixedCurbsV1===true:['race','elimination'].includes(mode)&&!race.careerV2&&!race.r28?.cup);
 race.roadReturnV1=!!race.regole3d&&(mode==='online'?onlineSession?.roadReturnV1===true:['race','elimination'].includes(mode)&&!race.careerV2&&!race.r28?.cup);
 race.drivingV2=!!race.regole3d&&mode==='online'&&onlineSession?.drivingV2===true;
 if(race.drivingV2)for(const car of race.cars)car.drivingV2=true;
 race.powerBalanceV1=mode==='online'?onlineSession?.powerBalanceV1===true:['race','elimination'].includes(mode)&&!race.careerV2&&!race.tutorial&&!race.r28?.cup;
 race.turboSpintaV1=race.powerBalanceV1&&(mode!=='online'||onlineSession?.turboSpintaV1===true)&&!race.certifiedCareer&&!race.proof&&!onlineSession?.career&&(race.balanceV1||!onlineSession?.r35Event);
 race.clawRangeV2=race.powerBalanceV1&&(mode!=='online'||onlineSession?.clawRangeV2===true);
 race.clawPassV1=race.clawRangeV2&&(mode!=='online'||onlineSession?.clawPassV1===true);
 race.clawPassV2=race.clawPassV1&&(mode!=='online'||onlineSession?.clawPassV2===true);
 race.multiPickupV1=race.powerBalanceV1&&(mode!=='online'||onlineSession?.multiPickupV1===true);
 race.shieldV1=race.powerBalanceV1&&(mode!=='online'||onlineSession?.shieldV1===true);
 race.rankPickupV1=race.shieldV1&&(mode==='online'?onlineSession?.rankPickupV1===true:!window.TTR_PAGELESS&&['race','elimination'].includes(mode)&&!race.careerV2&&!race.tutorial&&!race.r28?.cup);
 race.rankPickupV2=race.rankPickupV1&&(mode==='online'?onlineSession?.rankPickupV2===true:!window.TTR_PAGELESS&&['race','elimination'].includes(mode)&&!race.careerV2&&!race.tutorial&&!race.r28?.cup);
 race.clawChargesV1=race.clawPassV1&&(mode!=='online'||onlineSession?.clawChargesV1===true);
 race.clawSurfaceV1=!!race.regole3d&&(mode==='online'?onlineSession?.clawSurfaceV1===true:['race','elimination'].includes(mode)&&!race.careerV2&&!race.tutorial&&!race.r28?.cup);
 race.deskPowerV1=!!race.regole3d&&race.trackId==='desk-drift'&&num>1&&(mode==='online'?onlineSession?.deskPowerV1===true:['race','elimination'].includes(mode));
 const breakfastLayout=isBreakfast()?TTRBreakfastPickupLayout(mode,race):null;
 const refLap=TRACK_LENGTH/155;const count=breakfastLayout?breakfastLayout.length:isBath()?Math.min(D.pickupPhases.length,Math.max(3,pickupCount(refLap))):isDesk()?(race.deskPowerV1?4:3):pickupCount(refLap);for(let i=0;i<count;i++){const p=(breakfastLayout||pickupSegments)[i],pt=trackPoint(p);race.pickups.push({x:pt.x,y:pt.y,size:22,r:16.5,cool:0,phase:i*1.7,segment:p});}
 if(race.multiPickupV1)window.TTRRacePickups.expandStations(race.pickups,{capacity:num,K,props,race});
 if(mode==='online'&&onlineSession?.r35Event?.pure)race.pickups.length=0;
 for(const k of Object.keys(controls))controls[k]=false;
 $('loadingTrack').hidden=true;$('pauseOverlay').hidden=true;$('screen').hidden=true;$('screen').style.display='none';$('hud').style.display='block';$('controls').style.display='flex';$('hint').classList.remove('show');
 // Real online races are competitive: D-pad only, like the school opened from the online rules. Certified local races follow the choice.
 race.competitive=mode==='online'&&!onlineSocket?.localLicense||!!race.tutorial?.dpad;ttrRaceControls();
 if(mode==='elimination'){elimBanner.style.display='none';refreshEliminationBoard();}else hideEliminationUI();
 if(mode==='online'){$('pauseBtn').textContent='ESCI';$('pauseBtn').setAttribute('aria-label','Esci dalla gara online');}else{$('pauseBtn').textContent='Ⅱ';$('pauseBtn').setAttribute('aria-label','Pausa');}
 $('position').parentElement.querySelector('small').textContent=mode==='elimination'?'IN PISTA':t('position');
 $('lap').parentElement.querySelector('small').textContent=mode==='elimination'?'MANCHE':t('lap');
 $('hud').classList.toggle('hud-elimination',mode==='elimination');
 {const startingRace=race;if((mode!=='online'||onlineSession?.allLoaded)&&!race.palco&&!SND.sfx('count'))SND.unlock().then(ok=>{if(ok&&race===startingRace&&race.countdown>2)SND.sfx('count');});}SND.preloadEngines?.(race.cars.map(c=>c.profile.id));SND.stopMusic();frameTime=performance.now();camX=race.player.x;camY=race.player.y;
 elimGridCamera=mode==='elimination'?eliminationGridCameraPosition(race.cars):{x:camX,y:camY};
 if(mode==='elimination'){camX=elimGridCamera.x;camY=elimGridCamera.y;}
 elimCameraId=null;elimFocusWeight=0;elimCandidateId=null;elimCandidateSince=0;hud();
 if(mode==='online'){if(!onlineSession?.host&&onlinePendingSnapshot){onlineApplySnapshot(onlinePendingSnapshot);onlinePendingSnapshot=null;}
  if(!onlineSession.allLoaded){if(!race.palco&&!race.finished&&race.countdown>0&&!document.hidden){race.cameraIntroPending=true;race.cameraIntroUntil=0;}cameraNotifyLoaded(race);}
  if(onlineSession.pendingFinish){const d=onlineSession.pendingFinish;onlineSession.pendingFinish=null;onlineOnMessage(d);}}
}
// One recovery path for excessive shortcut, tabletop edge and blocked obstacles.
// All recoveries are silent on the HUD; the audio cue is subtle and never prints text.
function recoverCar(c,reason='edge'){window.TTRRacePowerups.shieldReset(race,c);c.gp1Finish=null;c.knifeRoute=null;if(isSeason()||isSofa())DR.restoreBefore(c);if(isMarket())DR.restoreBefore(c);if(isGarden())DR.reset(c);
 if(isBox())c.boxRailRejoin=null;
 if(isDesk()&&!isBath()){c.deskExitRamp=false;if((reason==='desk-bridge-fall'||reason==='garage-bridge-fall')&&c!==race.player){c.deskRetryUntil=race.time+5;c.aiPassUntil=0;c.aiPassCooldown=race.time+4;}}
 c.aiOilSeen=null;c.inkPlan=null;
 if(isBath()){
  if((reason==='bath-shortcut-fall'||reason==='bath-water'&&c.onBridge)&&race){const safe=c.lastValidPosition;const p=mod(D.entry-Math.max(.022,320/D.length),1);const q=trackPoint(p);if(safe&&safe.laps===c.lapsCompleted&&K.forwardProgress(p,safe.p)<.10){const earlier=(c.bathSafeHistory||[]).slice().reverse().find(z=>z.laps===safe.laps&&K.forwardProgress(z.p,p)<.025);if(earlier){c.routePinch={phase:earlier.p,safe:{...earlier,flags:earlier.flags.slice()}};c.offtrackEntry=null;}else if(race.mode!=='elimination'&&!D.wet(q)&&!D.onBrushPhase(p)){const snapshot={...safe,...q,p,a:tangent(p),flags:safe.flags.slice()};c.routePinch={phase:p,safe:snapshot};c.offtrackEntry=null;}}c.deskChoiceVisit=null;c.deskTry=false;}
  if(reason==='bath-route-cut'&&race){const safe=c.routePinch?.safe||c.offtrackEntry||c.lastValidPosition,prior=c.bathLastRecovery;
   if(safe&&prior&&prior.lap===c.lapsCompleted&&race.time-prior.t<12&&K.phaseGap(prior.p,safe.p)<.012){const old=(c.bathSafeHistory||[]).slice().reverse().find(q=>q.laps===safe.laps&&K.forwardProgress(q.p,safe.p)>=.013&&K.forwardProgress(q.p,safe.p)<=.06);if(old){c.routePinch={phase:old.p,safe:{...old,flags:old.flags.slice()}};c.offtrackEntry=null;}}
   if(safe)c.bathLastRecovery={p:safe.p,lap:c.lapsCompleted,t:race.time};}
  c.bathBrushOff=0;c.bathBrush=false;c.bridgeOffSeconds=0;c.bathBrushSpinHeading=null;c.bathChoicePending=false;
  if(reason==='bath-toothbrush-fall'&&c!==race.player){c.bathRejoinUntil=race.time+5;c.aiPassUntil=0;c.aiPassCooldown=race.time+5;c.reverseRecovery=0;}
  // A valid completed lap is committed; stale pre-finish checkpoints cannot undo it.
  const committed=c.lapsCompleted||0;
  const safe=c.routePinch?.safe||c.offtrackEntry||c.lastValidPosition;
  if(safe&&Number.isFinite(safe.laps)&&safe.laps<committed){
   const p=.002,q=trackPoint(p),snapshot={...q,p,a:tangent(p),laps:committed,flags:[false,false,false],elimDistance:c.elimDistance};
   c.lastValidPosition=snapshot;c.lastCheckpoint=p;c.offtrackEntry=null;c.routePinch={phase:p,safe:snapshot};
  }
 }
 const result=ttrRaceSafety.recoverCar(c,reason);
 if(isBath()&&(race.mode==='online'?!onlineSession?.members[c.id]:c!==race.player)){
  if(reason==='bath-shortcut-fall'||reason==='bath-shortcut-cut'||reason==='bath-water'){
   c.deskTry=false;c.bathChoicePending=false;c.deskChoiceVisit=(race.elim?.round||0)+':'+c.lapsCompleted;c.aiPassUntil=0;c.aiPassCooldown=race.time+4;
  }
 }
if(isGarden()&&c!==race.player){c.gardenRetryUntil=race.time+4;c.aiRecoveryUntil=race.time+1.5;c.aiPassUntil=0;c.aiProgressWindow=null;c.aiOilSeen=null;}return result;
}
// Guard a real geometric crossing between two non-adjacent curves.
// An abrupt phase jump is only suspicious at the known adjacent hairpin pair.
// Legitimate inside lines are allowed until the car physically commits to the other arm.
function junctionContinuity(c,near,oldX,oldY,dt){return ttrRaceSafety.junctionContinuity(c,near,oldX,oldY,dt);}
function hud(){window.TTRFinishClock?.show(race);if(race?.mode==='online')window.TTRModeElimination?.clock(race.r40Elimination?.phase==='race'&&!race.finished?window.TTRModeElimination.minute(race.r40Elimination):0,$('r40Scores'));if(!race)return;const c=race.player;const rank=race.cars.slice().sort((a,b)=>K.racePosition(b)-K.racePosition(a)||(a.gridSlot??a.id)-(b.gridSlot??b.id)).indexOf(c)+1;
 const position=race.r40Elimination?`${race.r40Elimination.active.length} / ${race.cars.length}`:race.mode==='elimination'?`${eliminationActive().length} / ${race.cars.length}`:`${rank} / ${race.cars.length}`;
 const lap=race.r40Elimination?`${race.r40Elimination.round}ª`:race.mode==='elimination'?`${race.elim.round}ª`:`${Math.min(3,c.lapsCompleted+1)} / 3`;
 window.TTRHudVisuals.render({position,lap,time:fmtTime(race.time),item:c.item,typeNames,clawCharges:race.clawChargesV1&&c.item==='claw'?(c.clawCharges??3):null,shield:race.shieldV1?c.shield:0,shieldBroken:!!(race.shieldV1&&c.shieldBreakAt!=null&&race.time-c.shieldBreakAt<.85),trial:race.trialSession?.hud(race.time),gadget:{race,time:race.time,active:!race.finished&&!c.done&&!c.eliminated&&race.countdown<=0,boost:c.boost,shield:race.shieldV1?c.shield:0,shieldBroken:!!(race.shieldV1&&c.shieldBreakAt!=null&&race.time-c.shieldBreakAt<.85),SND}});alignLapHud(innerWidth);const use=$('use');if(use){use.classList.toggle('net-item-pending',race.mode==='online'&&!!onlineItemPending);use.setAttribute('aria-busy',String(race.mode==='online'&&!!onlineItemPending));}
}
function fmtTime(s){const m=Math.floor(s/60).toString().padStart(2,'0'),ss=Math.floor(s%60).toString().padStart(2,'0'),ms=Math.floor(s*10%10);return `${m}:${ss}.${ms}`;}
function showHint(s,t=1.1){hint=s;lastHint=clock+t;$('hint').textContent=s;$('hint').classList.add('show');}
// Engines of the cars near the player: fresh network cars online, the CPU field offline (owner's choice, 22/12/2026).
// 05-audio keeps only the three nearest and fades them with distance.
function rivalEngines(playing,player,now){
 if(!race||!playing)return [];
 if(race.mode==='online')return onlineResumeUntil?[]:race.cars.filter(c=>c!==player&&!c.done&&now-(c.netAt||0)<350).map(c=>({...c,...c.netRender}));
 return race.cars.filter(c=>c!==player&&!c.done&&!c.eliminated&&!(c.tableFalling>0)&&!(c.bridgeFalling>0));
}
function syncAudio(){const playing=!!(race&&!race.paused&&!race.finished&&race.countdown<=0&&innerWidth>=innerHeight&&!(race.elim&&race.elim.state!=='race')&&!race.player?.eliminated),now=performance.now();if(playing!==perfAudioPlaying||now-perfLastAudio>=50){perfAudioPlaying=playing;perfLastAudio=now;const player=race?.player;if(race?.mode==='online'&&player&&isDesk()&&!isBath()&&!isGarage()){const clip=playing?D.clipContact?.(player):null;if(clip&&player.onlineClipCue!==clip)SND.sfx('bathBrushRib');player.onlineClipCue=clip;}SND.syncEngine(race?.mode==='online'&&player?.netPrediction?{...player,speed:player.netPrediction.speed}:player,playing&&!(race?.mode==='online'&&(onlineResumeUntil||performance.now()-(player?.netAt||0)>350)));SND.syncRivals?.(rivalEngines(playing,player,now),player);}}
function ping(freq=660,dur=.09,vol=.1){SND.sfx(freq>800?'pickup':freq<300?'impact':'select');}
function refreshAudioUI(){const st=SND.status(),el=$('audioStatus');if(el)el.textContent=st.muted?t('audioDisabled'):st.supported?(st.context==='running'?t('audioReady'):t('audioBlocked')):t('audioUnavailable');
 const mute=$('menuMute');if(mute){mute.textContent=t(st.muted?'audioOff':'audioOn').replace(/^\s*[♫♪]\s*/, '');mute.setAttribute('aria-pressed',String(!st.muted));}const pMute=$('pauseMute');if(pMute){pMute.textContent=t(st.muted?'audioOff':'audioOn');pMute.setAttribute('aria-pressed',String(!st.muted));}}
function enableSound(){return SND.unlock().then(ok=>{refreshAudioUI();return ok;});}
function useItem(c){
 if(race?.mode==='online'&&c===race.player&&!onlineSession?.host){onlineRequestItem(c);return;}
 const desk=isDesk()&&!isBath(),bath=isBath(),count=race?.oils.length||0;
 const item=c?.item;const result=ttrRacePowerups.useItem(c);
 if(item==='shield'&&!c.item&&c.shield>0)c.items_shield=(c.items_shield||0)+1;
 if(item&&(item==='claw'&&race.clawChargesV1?result?.clawUsed===true:!c.item)&&['turbo','oil','claw'].includes(item)){const k='items_'+item;c[k]=(c[k]||0)+1;}
 if((desk||bath)&&c&&race?.oils.length>count){for(let i=count;i<race.oils.length;i++)DR.markOil(c,race.oils[i]);}
 // Surface markers must be set first, so oil above Desk Drift never evicts oil underneath.
 if(item==='oil'&&race?.oils.length>count&&race.r43TrackFixesV1===true)window.TTRRacePowerups.limitOilCluster(race,race.oils[race.oils.length-1]);
 return result;
}
// RC3 (offline): signed lane position of a car (offset from the centre line) and its drift, once per simulation step.
function cpuLane(c){
 const lane=c.rc3Lane??={t:-1,side:0,rate:0};if(lane.t===race.time)return lane;
 const p=c.routeStableP??c.p,q=trackPoint(p),a=tangent(p),sin=Math.sin(a),cos=Math.cos(a);
 const extraX=(c.hitVX||0)+(c.skidVX||0),extraY=(c.hitVY||0)+(c.skidVY||0);
 lane.t=race.time;lane.side=-(c.x-q.x)*sin+(c.y-q.y)*cos;
 lane.rate=(c.speed||0)*Math.sin(c.a-a)-extraX*sin+extraY*cos;return lane;
}
// R22E-E3: honor AI throttle decisions offline as well as online.
// A short forward traffic prediction prevents repeated pushing of a slower car.
function cpuTrafficPace(c,ctl,cars,layerOf){
 if(c.reverseRecovery>0)return ctl;
 const offline=race?.mode!=='online';
 const speed=Math.max(0,c.speed||0),fx=Math.cos(c.a),fy=Math.sin(c.a);
 let cap=Infinity;
 if(!c.jump&&!c.bridgeTakeoff&&!c.bridgeFalling&&!c.bridgeMissActive&&!c.boxTransit&&!c.deskBridge&&!c.tableFalling){
  for(const o of cars){
   if(o===c||o.done||o.eliminated||o.tableFalling>0||o.bridgeFalling>0||o.boxTransit||o.deskBridge)continue;
   const dx=o.x-c.x,dy=o.y-c.y,forward=dx*fx+dy*fy,side=-dx*fy+dy*fx;
   if(forward<=0||forward>170||Math.abs(side)>85)continue;
   if(Math.abs(layerOf(c)-layerOf(o))>15)continue;
   const cos=Math.cos(o.a-c.a),sin=Math.sin(o.a-c.a),
    halfL=((c.length||45)+(o.length||45)*Math.abs(cos)+(o.width||30)*Math.abs(sin))*.5,
    halfW=((c.width||30)+(o.width||30)*Math.abs(cos)+(o.length||45)*Math.abs(sin))*.5;
   const gap=forward-halfL,otherV=Math.max(0,(o.speed||0)*cos+(o.hitVX||0)*fx+(o.hitVY||0)*fy+(o.skidVX||0)*fx+(o.skidVY||0)*fy);
   const closing=Math.max(0,speed+(c.hitVX||0)*fx+(c.hitVY||0)*fy-otherV);
   const horizon=Math.min(.38,Math.max(.06,gap/Math.max(1,closing))),
    otherSide=(o.speed||0)*sin-(o.hitVX||0)*fy+(o.hitVY||0)*fx-(o.skidVX||0)*fy+(o.skidVY||0)*fx,
    ownSide=-(c.hitVX||0)*fy+(c.hitVY||0)*fx-(c.skidVX||0)*fy+(c.skidVY||0)*fx,
    projectedSide=side+(otherSide-ownSide)*horizon;
   // A clear adjacent lane remains free for overtaking. Only the swept overlap matters.
   if(Math.abs(side)>halfW+3&&Math.abs(projectedSide)>halfW+3&&Math.sign(side)===Math.sign(projectedSide))continue;
   if(offline){
    // RC3: in a bend the car ahead is turned, so the straight-line test above also stops cars running side by side.
    // Compare lanes along the track instead: two parallel lanes through the bend are not a conflict.
    const own=cpuLane(c),his=cpuLane(o),lat=his.side-own.side,next=lat+(his.rate-own.rate)*horizon;
    if(Math.abs(lat)>halfW+2&&Math.abs(next)>halfW+2&&Math.sign(lat)===Math.sign(next))continue;
   }
   if(gap>Math.max(18,closing*.32+closing*closing/650+8))continue;
   let desired=Math.max(0,Math.min(otherV+(gap-8)*2.1,Math.sqrt(Math.max(0,otherV*otherV+2*320*Math.max(0,gap-8)))));
   // RC3: door to door the car behind yields a little, it does not stop; and nobody queues below walking pace.
   // Before, a tight pack reached zero speed with every car waiting for another one (coffee cup, first lap).
   if(offline&&!(o.reverseRecovery>0)&&(o.speed||0)>-5)desired=Math.max(desired,gap<0?otherV*.90-6:0,70);
   cap=Math.min(cap,desired);
  }
 }
 const trafficBrake=speed>cap+5,trafficCoast=speed>=cap-2;
 const brake=speed>7&&(!!ctl.brake||trafficBrake);
 const gas=!brake&&!ctl.brake&&!trafficCoast&&!!ctl.gas;
 return {...ctl,gas,brake,reverseActive:false,reverseDenied:false};
}
function inputFor(c){
 const ctl=inputForBase(c),human=race.mode==='online'?!!onlineSession?.members[c.id]:c===race.player;
 // R45 actual race loop: one human button; CPU service brake and recovery remain separate.
 {
 const allowed=human?!(c.jump>0||c.deskBridge||c.boxTransit>0||c.bridgeTakeoff||c.tableFalling>0):!c.onBridge&&!K.arcadeRecoveryProtected(c);
 if(human)return K.r45Control(c.speed,ctl,c.profile,allowed);
 if(c.reverseRecovery>0){const recovery=K.reverseOnlyControl(c.speed,{...ctl,brake:true},c.profile.max,allowed);return {...recovery,pedal:!recovery.reverseActive,gas:false};}
 if(c.aiArcadeRecovery?.stage==='brake'&&allowed)return {...ctl,gas:false,brake:false,pedal:true,reverseActive:false,reverseDenied:false};
 const factor=race.aiFactor||1,skill=factor>=1.1?1.08:factor>=.95?.94:((race.mode==='race'||race.mode==='elimination')&&!race.tutorial&&factor>=.9?.89:.81);
 if(circuitId==='desk-drift'){const technical=window.TTRR45Desk.plan(c,D,factor);if(technical)return technical;}
 const protectedPath=c.onBridge||c.jump>0||c.bridgeTakeoff||c.deskTry||c.tryShortcut||c.boxTryPocket||c.boxTransit>0||c.gardenCandidate||c.gardenAim||c.gardenBranch||c.seasonCandidate||c.seasonAim||c.seasonBranch||c.sofaTry||c.sofaBranch||c.bridgeMissActive;
 const surface=isBath()?Bath.wetGrip(c):isSeason()||isSofa()||isGarden()?DR.surface(c).grip??1:1;
 const cap=protectedPath?Infinity:K.r45CurveCap(trackPoint,tangent,c.routeStableP??c.p,Math.max(0,c.speed),c.profile,skill,TRACK_LENGTH,surface);
 const traffic=(!protectedPath&&['colazione-turbo','bagno-sprint','playroom-panic'].includes(race.trackId))?cpuTrafficPace(c,ctl,race.cars,o=>Base.contactHeight(o,collisionSurface(o))):ctl;
 // Respect circuit-specific limits as well as the curvature envelope, without turning a normal brake into reverse.
 const desired=Math.min(cap,traffic.targetSpeed??Infinity);const curveBrake=Number.isFinite(desired)&&c.speed>desired+(c.rc39CurveBrake?3:(factor>=1.1?16:factor>=.95?11:7));c.rc39CurveBrake=curveBrake;const pedal=!(c.jump>0)&&(traffic.brake===true||curveBrake);
 return {...traffic,brake:false,pedal,gas:!pedal&&!!traffic.gas,reverseActive:false,reverseDenied:false};
 }

 // Keep the existing ramp launch/flight control; no new braking in a committed jump.
 if(!human&&Array.isArray(race.cars)&&!(c.reverseRecovery>0)&&['colazione-turbo','bagno-sprint','playroom-panic'].includes(race.trackId)&&!c.bridgeTakeoff&&!(c.jump>0))return cpuTrafficPace(c,ctl,race.cars,o=>Base.contactHeight(o,collisionSurface(o)));

 // FIX22: enable short forward braking only for Garden AI with an explicit request.
 const paced=!human&&isGarden()?DR.cpuThrottle(c,ctl):null;if(paced&&!c.reverseRecovery)return {...paced,brake:false,gas:!!paced.gas&&!paced.brake};if(paced)return paced;
 if((isSeason()||race.trackId==='market-rush'||race.trackId==='sofa-loop'||isGarden())&&!human&&!(c.reverseRecovery>0))return {...ctl,brake:false,gas:!!ctl.gas&&!ctl.brake};
 if(isBath()&&!human&&!(c.reverseRecovery>0)&&(c.onBridge||c.deskTry))return {...ctl,brake:false,gas:!!ctl.gas&&!ctl.brake};
 const requested=human?!!ctl.brake:c.reverseRecovery>0;
 const allowed=human?!(c.jump>0||c.deskBridge||c.boxTransit>0||c.bridgeTakeoff||c.tableFalling>0):!c.onBridge&&!K.arcadeRecoveryProtected(c);
 // The old field name is kept for keyboard binding and network compatibility.
 const out=K.reverseOnlyControl(c.speed,{...ctl,brake:requested},c.profile.max,allowed);
 return out;
}
// RC3 (offline): milk only drags in proportion to speed, so braking before it costs more than crossing it flat out.
function cpuMilkInput(c,ctl,out){
 const drag=race.mode!=='online'&&isBreakfast()&&out!==ctl&&c.inkPlan?.decision==='slow';
 return drag?{...out,gas:ctl.gas,brake:ctl.brake}:out;
}
// RC3 (offline): from Desk Drift on, a lap counts only with the car on the road at the line. A fast car that opens the
// throttle too early out of the last bend runs wide there: it lost every lap and never finished (Neon, Giardino, Hard).
// Estimate where the car, slide included, will cross the line; lift, then brake, while that point is outside the lane.
function cpuFinishGuard(c,ctl){
 if(race.mode==='online'||c===race.player||isBreakfast()||isBox()||ctl.brake||!(c.p>.95)||!(c.speed>120)||c.jump>0||c.onBridge)return ctl;
 const q=trackPoint(0),a=tangent(0),fx=Math.cos(a),fy=Math.sin(a),dx=c.x-q.x,dy=c.y-q.y,ahead=-(dx*fx+dy*fy);
 if(ahead<0||ahead>460)return ctl;
 const vx=Math.cos(c.a)*c.speed+(c.skidVX||0)+(c.hitVX||0),vy=Math.sin(c.a)*c.speed+(c.skidVY||0)+(c.hitVY||0);
 const side=dy*fx-dx*fy,outward=(side<0?-1:1)*(vy*fx-vx*fy),time=Math.min(.5,ahead/Math.max(80,vx*fx+vy*fy));
 const reach=Math.abs(side)+Math.max(0,outward)*time*.6,limit=LANE_HALF-(c.width||36)*.5;
 if(reach<limit||outward<-40&&Math.abs(side)<LANE_HALF)return ctl;
 return {...ctl,gas:false,brake:reach>limit+25&&c.speed>180};
}
function inputForBase(c){const ctl=cpuFinishGuard(c,ttrRaceDrivers.inputFor(c));if(isBath()&&(race.mode==='online'?!onlineSession?.members[c.id]:c!==race.player)&&!c.onBridge){const p=c.routeStableP??c.p;if(p>D.brush.start-.065&&p<D.brush.end+.008)return ctl;}if(c===race.player||race.mode==='online'&&onlineSession?.members[c.id]||isBox()||isGarden()||isMarket()||isSeason()||c.onBridge)return ctl;const p=c.routeStableP??c.p,a=tangent(p+.008);return cpuMilkInput(c,ctl,window.TTREnvironmentEvents.planSurface(c,race,ctl,a,q=>(isSofa()?DR.roadNear(q,p,.045).distance<DR.roadNear(q,p,.045).halfWidth-(c.width||36)*.5-8:nearestTrackWindow(q,points,p,.045).distance<LANE_HALF-(c.width||36)*.5-8)&&!props.some(o=>o.solid&&distance(q,o)<(o.r||20)+30)&&!race.cars.some(o=>o!==c&&!o.done&&!o.eliminated&&distance(q,o)<48)&&!race.oils.some(o=>o.owner!==c.id&&distance(q,o)<(o.r||34)+24)&&(!isBath()||!Bath.wet(q))));}
function bridgeFall(c){const height=isBreakfast()?Base.breakfastHeight(c):0;const result=ttrRaceSafety.bridgeFall(c);if(result!==false&&isBreakfast())c.breakfastFallHeight=height;if(result!==false&&race.mode==='career'&&isBreakfast()&&c.bridgeFallAudit)c.careerBreakfastMisses=(c.careerBreakfastMisses||0)+1;return result;}
function breakfastMissReturn(c,dt){
 const a=c.bridgeFallAudit;const main=nearestTrack(c,points);a.elapsed+=dt;a.travel=(a.travel||0)+Math.min(40,Math.hypot(c.x-(a.lastX??c.x),c.y-(a.lastY??c.y)));a.lastX=c.x;a.lastY=c.y;
 if(Base.breakfastLegalReturn(a.safe.p,main,shortcutFrom)&&!(c.bridgeFalling>0)){
   ttrRaceSafety.bridgeLog(c,'return',{mainP:main.p,anchor:a.safe.p,elapsed:+a.elapsed.toFixed(3)});
   c.bridgeFallAudit=null;c.bridgeEntrySafe=null;c.bridgeLandingActive=false;c.bridgeMissActive=false;c.bridgeMissPenalty=0;c.bridgeMissGrace=.55;c.routeStableP=main.p;c.auditP=main.p;c.auditTravel=0;c.auditOutsideTime=0;c.auditBridge=false;c.offtrack=false;c.offtrackEntry=null;c.offtrackSeconds=0;c.p=main.p;c.lastP=main.p;if(race.mode==='elimination'){c.elimPrevP=main.p;c.elimPrevX=c.x;c.elimPrevY=c.y;c.elimTravelSinceCredit=0;}return 'return';
 }
 // FIX72: late failures cannot credit the exit, nor leave an orphaned attempt for an entire sector.
 const farWrong=!race.certifiedCareer&&race.mode!=='trial'&&a.elapsed>.8&&!(c.bridgeFalling>0)&&main.distance<60&&main.p>shortcutFrom+.11&&Math.abs(main.p-a.safe.p)>.12;a.fix16Wrong=farWrong?(a.fix16Wrong||0)+dt:0;if(a.elapsed>3.5||a.fix16Wrong>.55){c.routeDecision={kind:'breakfast-bridge-illegal-return',mainP:main.p,roadDistance:main.distance,anchor:a.safe.p,elapsed:a.elapsed,travel:a.travel};ttrRaceSafety.bridgeLog(c,'illegal-return',{mainP:main.p,anchor:a.safe.p,elapsed:+a.elapsed.toFixed(3)});c.routePinch=null;c.offtrackEntry=a.safe;c.lastValidPosition=a.safe;recoverCar(c,'bridge-cut');return 'recover';}
 return 'pending';
}
function startTableFall(c){if(circuitId==='desk-drift'&&window.TTRR45Desk.inRegion(c.x,c.y)&&c.r45DeskEntry){c.lastValidPosition=c.r45DeskEntry;c.lastCheckpoint=c.r45DeskEntry.p;c.offtrackEntry=null;c.routePinch=null;}return ttrRaceSafety.startTableFall(c);}

 // v0.13.6.71 — A short, controlled crossing just beyond the crumb border is legal.
 // Outside the respawn/safety corridor, the old checkpoint and shortcut rules remain.
 function finishEdgeTolerance(c,near){return ttrRaceSafety.finishEdgeTolerance(c,near);}

// Fase 7 — adapter per la closure privata: stato condiviso, dipendenze esplicite, nessuna copia di race.
const ttrRaceGrid=window.TTRRaceGrid.create({
 profiles,ttrCalibratedProfile,trackPoint,tangent,mod,getRace:()=>race
});
function clawLayerCompatible(a,b){
 if(race?.clawSurfaceV1||race?.powerBalanceV1){
  const unavailable=c=>c.done||c.eliminated||c.boxTransit>0||c.tableFalling>0||c.bridgeFalling>0||c.jump>0||c.bridgeTakeoff;
  if(unavailable(a)||unavailable(b))return false;
  if(circuitId==='desk-drift')return DR.clawCompatible(a,b);
  return Math.abs(collisionSurface(a)-collisionSurface(b))<12&&!!a.onBridge===!!b.onBridge;
 }
 if(race?.mode==='online')return circuitId!=='desk-drift'||DR.clawCompatible(a,b);if(circuitId==='desk-drift')return DR.clawCompatible(a,b);return !a.jump&&!b.jump&&Math.abs(collisionSurface(a)-collisionSurface(b))<12&&!!a.onBridge===!!b.onBridge;
}
// RC27_CLAW_OVERTAKE_BEGIN
function clawOvertakeStep(c,t,dt,ctl){
 if(race.clawPassV2)return clawOvertakeStepV2(c,t,dt,ctl);
 const stop=reason=>({connected:false,reason});
 const unsafe=v=>v.done||v.eliminated||v.tableFalling>0||v.bridgeFalling>0||v.jump>0||v.onBridge||v.bridgeTakeoff||v.boxTransit>0||v.deskExitRamp||v.seasonBranch||v.sofaBranch||v.gardenBranch||v.oilSpin>0;
 if(unsafe(c)||unsafe(t)||ctl?.pedal||ctl?.brake&&c.speed>0||c.speed<0||t.speed<0)return stop('unsafe');
 const ap=c.routeStableP??c.p,bp=t.routeStableP??t.p;
 const a=tangent(bp),ux=Math.cos(a),uy=Math.sin(a),nx=-uy,ny=ux;
 if(Math.abs(angleDiff(c.a,a))>.65||Math.abs(angleDiff(t.a,a))>.65||Math.abs(angleDiff(tangent(ap),a))>.55||phaseGap(ap,bp)>(340/TRACK_LENGTH+.015))return stop('curve');
 const dx=c.x-t.x,dy=c.y-t.y,along=dx*ux+dy*uy,lateral=dx*nx+dy*ny;
 const width=((c.width||32)+(t.width||32))*.5+9,length=((c.length||45)+(t.length||45))*.5+8;
 const fits=(x,y)=>{const q={x,y};const n=nearestTrackWindow(q,points,ap,.065);
 return n.distance+(c.width||32)*.5+5<=LANE_HALF&&!edgeOfTable({...c,x,y})&&!props.some(o=>o.solid&&K.segmentCircle(c,q,o,(o.r||18)+(c.width||32)*.5+3))
 &&!race.cars.some(o=>o!==c&&o!==t&&!unsafe(o)&&distance(q,o)<((c.length||45)+(o.length||45))*.5+5&&distance(q,o)<distance(c,o));};
 if(along>=length){const n=nearestTrackWindow(c,points,ap,.065),m=nearestTrackWindow(t,points,bp,.065),advance=mod(n.p-m.p,1);return stop(advance>0&&advance<.10?'passed':'curve');}
 if(!c.clawPassSide){
  if(along>=0)return stop('not-behind');
  // Select a real adjacent lane, preferring the current side. Never cross a road edge to create one.
  const sides=lateral>=0?[1,-1]:[-1,1];
  c.clawPassSide=sides.find(s=>fits(t.x+nx*width*s-ux*length,t.y+ny*width*s-uy*length))||0;
  if(!c.clawPassSide)return stop('no-space');
 }
 const side=c.clawPassSide,desired=lateral-side*width;
 // Move laterally before the bumpers overlap. Longitudinal assistance is held back when the side lane is not yet clear.
 const sideStep=along>=-145?clamp(-desired,-185*dt,185*dt):0;
 const ready=Math.abs(lateral+sideStep)>=width-4;
 const gap=Math.max(0,-along);
 let forward=Math.min(330,120+gap)*dt;
 if(!ready&&along>-length-28){
   forward=Math.max(0,Math.min(forward,-along-length-5));
   c.speed=Math.min(c.speed,Math.max(45,t.speed));
 }
 const x=c.x+ux*forward+nx*sideStep,y=c.y+uy*forward+ny*sideStep;
 if(!fits(x,y))return stop('blocked');
 // No teleport and no rank manipulation: a bounded per-tick cable pull, and normal collision/road validation continues.
 c.x=x;c.y=y;
 if(ready||along<=-length-28)c.speed=Math.min((c.profile?.max||260)*1.28,Math.max(c.speed,75)+190*dt);
 t.speed=Math.max(0,t.speed-140*dt);
 if(along>=length-3&&ready){const n=nearestTrackWindow(c,points,ap,.065),m=nearestTrackWindow(t,points,bp,.065),advance=mod(n.p-m.p,1);if(advance>0&&advance<.10)return stop('passed');}
 return {connected:true};
}
// RC30: guide the cable along the road, not the distant target's tangent.
// The proposed movement is applied in the ordinary audited integration step.
function clawOvertakeStepV2(c,t,dt,ctl){
 const stop=reason=>{c.clawPassReasonV2=reason;return {connected:false,reason};};
 const unsafe=v=>v.done||v.eliminated||v.tableFalling>0||v.bridgeFalling>0||v.jump>0||v.onBridge||v.bridgeTakeoff||v.boxTransit>0||v.deskExitRamp||v.seasonBranch||v.sofaBranch||v.gardenBranch||v.oilSpin>0;
 if(unsafe(c)||unsafe(t)||Math.hypot(c.hitVX||0,c.hitVY||0)>35||ctl?.pedal||ctl?.brake&&c.speed>0||c.speed<0||t.speed<0)return stop('unsafe');
 const n=nearestTrackWindow(c,points,c.routeStableP??c.p,.045),m=nearestTrackWindow(t,points,t.routeStableP??t.p,.045);
 const along=(mod(n.p-m.p+.5,1)-.5)*TRACK_LENGTH;
 const ca=tangent(n.p),ta=tangent(m.p);
 if(Math.abs(angleDiff(c.a,ca))>1.1||Math.abs(angleDiff(t.a,ta))>1.1||Math.abs(along)>400)return stop('curve');
 const offset=(v,q)=>(v.x-q.x)*q.nx+(v.y-q.y)*q.ny;
 const co=offset(c,n),to=offset(t,m);
 const width=((c.width||32)+(t.width||32))*.5+9,length=((c.length||45)+(t.length||45))*.5+9;
 if(along>=length+Math.max(4,t.speed*dt)&&((c.x-t.x)*Math.cos(ta)+(c.y-t.y)*Math.sin(ta))>=length)return stop('passed');
 const limit=LANE_HALF-(c.width||32)*.5-6;
 const desired=s=>to+s*width;
 // Both footprints must remain on the drivable road; no chord across a bend.
 const rectOverlap=(q,a,v)=>{const dx=q.x-v.x,dy=q.y-v.y;for(const angle of [a,v.a,a+Math.PI/2,v.a+Math.PI/2]){
 const ux=Math.cos(angle),uy=Math.sin(angle),r=(car,h)=>Math.abs(Math.cos(h-angle))*(car.length||45)*.5+Math.abs(Math.sin(h-angle))*(car.width||32)*.5;
 if(Math.abs(dx*ux+dy*uy)>=r(c,a)+r(v,v.a)+3)return false;}return true;};
 const fits=(q,p,a)=>{
 const k=nearestTrackWindow(q,points,p,.02);
 if(k.distance>limit||edgeOfTable({...c,x:q.x,y:q.y}))return false;
 if(props.some(o=>o.solid&&K.segmentCircle(c,q,o,(o.r||18)+Math.max(c.width||32,c.length||45)*.5+3)))return false;
 return !race.cars.some(v=>v!==c&&!v.done&&!v.eliminated&&rectOverlap(q,a,v));
 };
 if(!c.clawPassSide){
 if(along>=0)return stop('not-behind');
 const sides=co>=to?[1,-1]:[-1,1];
 c.clawPassSide=sides.find(s=>Math.abs(desired(s))<=limit&& !race.cars.some(v=>v!==c&&v!==t&&!v.done&&!v.eliminated&&distance(v,{x:t.x-m.nx*(-desired(s)+to)-Math.cos(ta)*length,y:t.y-m.ny*(-desired(s)+to)-Math.sin(ta)*length})<length))||0;
 if(!c.clawPassSide)return stop('no-space');
 }
 const aim=desired(c.clawPassSide);
 if(Math.abs(aim)>limit)return stop('no-space');
 const side=clamp(aim-co,-165*dt,165*dt);
 const ready=Math.abs(co+side-to)>=width-3;
 // Keep a gap until lateral clearance exists; the tow then accelerates
 // into the passing lane. Never add a hidden second translation.
 const boost=Math.min(440,Math.max(c.speed+150,t.speed+200,250));
 let forward=boost*dt;
 if(!ready&&along>-length-32)forward=Math.max(0,Math.min(forward,t.speed*dt+Math.max(0,-along-length-8)));
 const nextP=mod(n.p+forward/TRACK_LENGTH,1),base=trackPoint(nextP),a=tangent(nextP);
 const q={x:base.x-Math.sin(a)*(co+side),y:base.y+Math.cos(a)*(co+side)};
 const dx=q.x-c.x,dy=q.y-c.y;
 if(Math.hypot(dx,dy)>Math.hypot(forward,side)+2||!fits({x:c.x+dx*.5,y:c.y+dy*.5},mod(n.p+forward*.5/TRACK_LENGTH,1),a)||!fits(q,nextP,a))return stop('blocked');
 c.clawPassReasonV2=null;c.clawMotionV2={dx,dy};
 c.a+=clamp(angleDiff(a,c.a),-3.5*dt,3.5*dt);
 c.speed=Math.min((c.profile?.max||260)*1.28,Math.max(c.speed,75)+160*dt);
 t.speed=Math.max(0,t.speed-170*dt);
 return {connected:true};
}
// RC27_CLAW_OVERTAKE_END
function raceClawTarget(user,cars,obstacles,range,cone,audit=null){
 const target=clawTarget(user,cars,obstacles,range,cone,clawLayerCompatible);
 // Only an actual human request creates this bounded summary, never per-tick CPU target checks.
 if(audit){
  Object.assign(audit,{range,cone,finished:0,transit:0,layer:0,distance:0,angle:0,blocked:0,eligible:0});
  let nearest=null;
  for(const other of cars){
   if(other===user)continue;
   const d=distance(user,other),angle=Math.abs(angleDiff(Math.atan2(other.y-user.y,other.x-user.x),user.a));
   let reason;
   if(other.done)reason='finished';else if(other.boxTransit>0)reason='transit';else if(!clawLayerCompatible(user,other))reason='layer';else if(d>range||d<10)reason='distance';else if(angle>cone)reason='angle';else if(obstacles.some(o=>o.solid&&K.segmentCircle(user,other,o,(o.r||20)+2)))reason='blocked';else reason='eligible';
   audit[reason]++;
   if(!nearest||d<nearest.distance)nearest={distance:d,angle,reason};
  }
  if(nearest)audit.nearest={distance:+nearest.distance.toFixed(1),angle:+nearest.angle.toFixed(3),reason:nearest.reason};
 }
 return target;
}
const ttrRacePowerups=window.TTRRacePowerups.create({
 getRace:()=>race,getOnlineSession:()=>onlineSession,onlineSend,SND,clawTarget:raceClawTarget,props,distance,showHint,t:(...args)=>t(...args)
});
let ttrRaceDrivers=window.TTRRaceDrivers.create({
 getRace:()=>race,getOnlineSession:()=>onlineSession,onlineHostInput,controls,keys,trackPoint,mod,angleDiff,clamp,nearestTrack,points,K,props
});
const ttrRaceSafety=window.TTRRaceSafety.create({
 getRace:()=>race,getOnlineSession:()=>onlineSession,onRecovery:(c,reason)=>ttrRaceCollisions.noteRecovery(c,reason),setLastHint:value=>{lastHint=value;},trackPoint,tangent,mod,ELIM_RULES_TEST,SND,$,junctionPhaseHop,nearestTrackWindow,phaseGap,points
});

// Fase 8 — stessa closure privata della gara: dipendenze esplicite, nessuna copia dello stato.
const ttrRaceProgress=window.TTRRaceProgress.create({
 getRace:()=>race,nearestCourse,points,eliminationProgressUpdate,finishEdgeTolerance,
 finishLinePlane,trackPoint,tangent,showHint,t:(...args)=>t(...args),SND
});
// Commit a new-lap checkpoint immediately after the real finish-plane crossing.
function updateCommittedProgress(c,dt,oldX,oldY){
 // RC3 (offline): test the finish plane from the last position this function actually evaluated. A contact push
 // applied after it, or a frame skipped by an early 'continue', could carry a car over the line unseen: that lap
 // was lost. Respawns and new elimination rounds change the stamp, so a teleport never counts as a crossing.
 const stamp=(c.shortcutRespawns||0)*64+(race.elim?.round||0),last=c.rc3Progress??={x:oldX,y:oldY,stamp};
 if(race.mode!=='online'&&last.stamp===stamp&&Math.hypot(oldX-last.x,oldY-last.y)<48){oldX=last.x;oldY=last.y;}
 last.x=c.x;last.y=c.y;last.stamp=stamp;
 const laps=c.lapsCompleted;ttrRaceProgress.updateCarProgress(c,dt,oldX,oldY);if(c.lapsCompleted===laps+1)window.TTRRaceFlow.captureCareerLap(race,c);
 // FIX75: bounded human junction telemetry also for successful and unpenalized cuts.
 if(perfEnabled&&isBreakfast()&&c===race.player&&perfCars[c.id]&&c.routeResolvedNear){
   const m=perfCars[c.id],accepted=c.routeResolvedNear,stable=c.routeStableP??c.p;
   if(!c.onBridge&&stable>=.25&&stable<=.67&&race.time-(m._routeSampleAt??-1)>=.12){
     const raw=nearestTrack(c,points),log=m.routeSamples??=[];
     if(log.length<600)log.push({t:+race.time.toFixed(3),lap:laps+1,x:+c.x.toFixed(2),y:+c.y.toFixed(2),a:+c.a.toFixed(3),p:+c.p.toFixed(6),rawP:+raw.p.toFixed(6),rawD:+raw.distance.toFixed(1),acceptedD:+accepted.distance.toFixed(1),stable:+stable.toFixed(6),pending:c.routePinch?.phase??null,decision:c.routeDecision??null,flags:c.flags.slice(),blocked:!!c.lapGateBlocked,impact:!!(c.impactGrace>0)});
     else m.routeSamplesDropped=(m.routeSamplesDropped||0)+1;
     m._routeSampleAt=race.time;
   }
 }
 if((isBath()||isGarage()||isGarden()||isMarket()||isSofa()||isSeason())&&c.lapsCompleted>laps){const p=.002,q=trackPoint(p);c.lastCheckpoint=p;c.lastValidPosition={...q,p,a:tangent(p),laps:c.lapsCompleted,flags:c.flags.slice(),elimDistance:c.elimDistance};c.previousValidPosition=null;c.offtrackEntry=null;c.routePinch=null;}
}
const ttrRaceTiming=window.TTRRaceTiming.create({
 getRace:()=>race,showHint,t:(...args)=>t(...args),SND
});

// Fase 9 — blocchi di comportamento estratti senza alterare l'ordine in update(dt).
const ttrRaceCPU=window.TTRRaceCPU.create({
 getRace:()=>race,getOnlineSession:()=>onlineSession,distance,recoverCar,clawTarget:raceClawTarget,props,useItem
});
const ttrRaceOil=window.TTRRaceOil.create({
 getRace:()=>race,milkCerealSpills,oilHit:(c,x,y,o)=>{const hit=(!isDesk()||isBath()||DR.sameOilSurface(c,o))&&oilHit(c,x,y,o);if(hit&&race.oils.includes(o)&&!(race.shieldV1&&(c.shield>1e-6||c.shieldOil===o)))c.oilHits=(c.oilHits||0)+1;return hit;},SND
});
const ttrRacePickups=window.TTRRacePickups.create({
 getRace:()=>race,getOnlineSession:()=>onlineSession,circleRotatedRect,pickupType,K,SND,getRanking:()=>race?.elim?ttrEliminationMode.eliminationRanking():null
});
// FIS05 physical support height: do not infer layers from bridgeExitVisual.
function collisionSurface(c){
 if(c.done||c.eliminated||c.tableFalling>0||c.boxTransit>0)return 0;
 if(race?.chatTracksV1&&isGarage()){const P=window.TTRGarageChatV22;if(c.onBridge||c.deskExitRamp)return P.pista.profilo(P.pista.CRIC,P.track.shortcutNearest(c).t*P.pista.B.LUNG)*45;return P.mainHeight(c)*45;}
 if(isSeason()){const b=c.seasonBranch;return b&&!b.s.tunnel&&!b.s.groundPass?Math.max(0,b.s.at(b.t).z||0):0;}
 if(isSofa()){if(race?.sofaR19V1===true)return Math.max(0,DR.levelPose(c).z);const b=c.sofaBranch;return b?Math.max(0,DR.shortcutPoint(b.t).z||0):Math.max(0,DR.magazinePose(c).z||0);}
 if(isGarden())return Math.max(0,DR.renderRampPose(c).hop/Math.cos(70*Math.PI/180));
 if(isBath()&&!c.onBridge)return Math.max(0,Bath.brushPose(c).height||0);
 if(isMarket())return c.onBridge?Math.max(0,DR.renderRampPose(c).hop/.364):0;
 if(!c.onBridge)return 0;
 const b=shortcutNearest(c),t=b.t??0;
 if(isBreakfast())return Base.breakfastHeight(c);
 const height=isBath()?52:40;
 return height*clamp(Math.min(t/.18,(1-t)/.18),0,1);
}
const ttrRaceCollisions=window.TTRRaceCollisions.create({
 getRace:()=>race,props,contactWithProp,stuckRecoveryStep:(c,dt,time,contact)=>{const stuck=stuckRecoveryStep(c,dt,time,contact);const human=race.mode==='online'?!!onlineSession?.members[c.id]:c===race.player;return stuck&&human;},recoverCar,
 resolveCarContacts,eliminationActive,edgeOfTable,startTableFall,SND,collisionSurface
});


// Fase 10 — adapter Eliminazione: stato gara condiviso, nessuna copia di race.
let ttrEliminationMode=makeEliminationMode();
function makeEliminationMode(){return window.TTRModeElimination.create({
 getRace:()=>race,getI18N:()=>I18N,K,SND,$,LANE_HALF,TRACK_LENGTH,
 nearestTrack,nearestTrackWindow,nearestCourse,tangent,points,
 elimBanner,elimDisplayName,refreshEliminationBoard,eliminationNewRound,
 eliminationCameraLeader,eliminationViewBounds,eliminationPhysicalOvertake,
 eliminationProjectedAhead,ELIM_RULES_TEST,hideEliminationUI,showResults
});}

function update(dt,refreshHud=true){clock+=dt;if(!race)return;if(race.mode==='online')return;if(race.paused||race.finished||innerHeight>innerWidth){syncAudio();return;}
 if(race.mode==='elimination'&&eliminationEndPoint(dt)){syncAudio();return;}
 if(race.mode==='online'&&onlineSession?.host&&!onlineSession.allLoaded){syncAudio();return;}
 if(race.countdown>0){ttrRaceTiming.advanceCountdown(dt);syncAudio();return;}
 ttrRaceTiming.advanceLiveFrame(dt);
 window.TTRRacePowerups.shieldStep(race,dt);
 const events=window.TTREnvironmentEvents;events.step(race.environmentEvents,race,props,dt,SND);if(isSeason()&&!(race.regole3d&&window.TTRRegole3D.di(race,'eventi')===false))DR.stepRace(race,props,dt,SND);if(isMarket())window.TTRMarketEvents.step(race,dt);if(isBox())BR.stepBalls(props,dt,o=>events.impact(race.environmentEvents,race,o,SND),(o,p)=>events.capture(race.environmentEvents,race,o,p,SND));
 if(isDesk()&&!isBath())DR.stepObjects(props,dt,race);
 for(const c of race.cars){if(c.done)continue;
  if(isDesk()&&c.deskBridge){const old={x:c.x,y:c.y};DR.transit(c,dt,race,SND,c===race.player&&inputFor(c).brake);updateCommittedProgress(c,dt,old.x,old.y);if(!c.deskBridge){c.lastCheckpoint=c.p;c.lastValidPosition={x:c.x,y:c.y,p:c.p,a:c.a,laps:c.lapsCompleted,flags:c.flags.slice(),elimDistance:c.elimDistance};if(perfEnabled&&perfCars[c.id])perfCars[c.id].ramps++;}continue;}
  if(isBox()&&BR.transit(c,dt,race,SND)){if(perfEnabled&&perfCars[c.id]){const m=perfCars[c.id];if(!c.boxTransit&&Number.isFinite(c.boxEntryTime)){m.ramps++;(m.boxTunnelTimes??=[]).push(+(race.time-c.boxEntryTime).toFixed(3));if(m.boxTunnelTimes.length>30)m.boxTunnelTimes.shift();}}continue;}
  if((c.tableFalling||0)>0){
    c.tableFalling=Math.max(0,c.tableFalling-dt);
    if(c.tableFalling>.56){c.a+=(c.tableSpin||8.2)*dt;c.speed=Math.max(0,c.speed*(1-dt*2.2));}
    // Impact happens after a visible fall, followed by a pronounced smoke cloud.
    if(!c.tableFallImpact&&c.tableFalling<=.63){
      c.tableFallImpact=true;c.speed=0;
      race.effects.push({kind:'fallCloud',x:c.x,y:c.y,t:1.05,ttl:1.05});
      if(c===race.player)SND.sfx('fallImpact');
    }
    if(c.tableFalling<=0){recoverCar(c,'table-fall');}
    continue;
  }const ctl=inputFor(c),mul=1;if(race.deskPowerV1)c.deskQaPedal=!!(ctl.pedal||ctl.brake&&c.speed>0&&!ctl.reverseActive);let vmax=c.profile.max*mul,accelerate=c.profile.acc*mul;if(perfEnabled){const m=perfCars[c.id]??=( {id:c.id,model:c.profile.name,seconds:0,sum:0,max:0,gas:0,brake:0,mul,cap:vmax,acc:accelerate,ramps:0} );m.lapTimes??=[];m.lapStart??=0;perfSyncCounters(c,m);m.personality=c.aiPersonality??null;m.lastPenalty??='';m.reason??='';m.seconds+=dt;m.sum+=Math.abs(c.speed)*dt;m.max=Math.max(m.max,Math.abs(c.speed));m.gas+=ctl.gas?dt:0;m.brake+=((ctl.pedal||ctl.brake&&c.speed>0)&&!ctl.reverseActive?dt:0);m.pedalSeconds=(m.pedalSeconds||0)+(ctl.pedal?dt:0);m.legacyBrakeSeconds=(m.legacyBrakeSeconds||0)+(ctl.brake?dt:0);m.reverseSeconds=(m.reverseSeconds||0)+(ctl.reverseActive?dt:0);m.reverseTravelSeconds=(m.reverseTravelSeconds||0)+(ctl.reverseActive&&c.speed<0?dt:0);m.reverseDeniedSeconds=(m.reverseDeniedSeconds||0)+(ctl.reverseDenied?dt:0);m.coastSeconds=(m.coastSeconds||0)+(!ctl.gas&&!ctl.brake&&!ctl.pedal?dt:0);}
 // Sticky jam has a lasting, measurable slowdown and reduced acceleration.
 // It is not another oil patch: grip remains predictable, speed is limited.
 const inJam=isBreakfast()&&c.jump<=0&&jamHit(c,jamPatch);
 if(inJam&&!c.wasInJam&&c===race.player)SND.sfx('jamSurface');c.wasInJam=inJam;
 c.jamTimer=inJam?.85:Math.max(0,(c.jamTimer||0)-dt);
 if(c.jamTimer>0){accelerate*=.40;}
 const boost=c.boost>0;c.reverseRecovery=Math.max(0,c.reverseRecovery-dt);c.boost=Math.max(0,c.boost-dt);c.slip=Math.max(0,c.slip-dt);const wasAirborne=c.jump>0;c.jump=Math.max(0,c.jump-dt);c.jumpCd=Math.max(0,c.jumpCd-dt);if(wasAirborne&&c.jump===0&&c===race.player&&!c.bridgeTakeoff)SND.sfx('landing');
 // Brake takes absolute priority over automatic throttle, including after impacts.
 if(isGarden()){c.gardenShardBump=Math.max(0,(c.gardenShardBump||0)-dt);if(c.gardenShardContact&&distance(c,c.gardenShardContact)>(c.length||41)+c.gardenShardContact.r)c.gardenShardContact=null;}
 if(isMarket()){vmax*=DR.beltPush(c);c.marketEggBump=Math.max(0,(c.marketEggBump||0)-dt);}
 if(isSeason()){vmax*=DR.surface(c).speed;c.seasonBump=Math.max(0,(c.seasonBump||0)-dt);const target=DR.renderRampPose(c).hop;c.seasonRenderLift=(c.seasonRenderLift??target)+(target-(c.seasonRenderLift??target))*Math.min(1,dt*18);}
 if(isSofa()){vmax*=DR.surface(c).speed;c.sofaBump=Math.max(0,(c.sofaBump||0)-dt);c.sofaCableBump=Math.max(0,(c.sofaCableBump||0)-dt);}
 if(isBreakfast()){c.sugarSlow=Math.max(0,(c.sugarSlow||0)-dt);if(c.sugarSlow>0){vmax*=.83;accelerate*=.85;}}
 const gardenProfile=isGarden()?DR.surface(c):null;
 if(gardenProfile){c.gardenGrip=(c.gardenGrip??1)+(gardenProfile.grip-(c.gardenGrip??1))*Math.min(1,dt*14);c.gardenSpeed=(c.gardenSpeed??1)+(gardenProfile.speed-(c.gardenSpeed??1))*Math.min(1,dt*6);c.gardenSurface=gardenProfile.name;vmax*=c.gardenSpeed;
 if(c===race.player&&Math.abs(c.speed)>70&&race.time-(c.gardenCueAt??-10)>(gardenProfile.name==='patio'?.22:.30)){const cue={patio:'gardenTile',dirt:'gardenDirt',pebbles:'gardenPebble',hose:'bathBrushRib',wood:'boxWood'}[gardenProfile.name];if(cue){SND.sfx(cue);c.gardenCueAt=race.time;}}}
 if(perfEnabled&&perfCars[c.id])perfShortcutSpeed(c,perfCars[c.id],dt);
 c.greaseGripTime=Math.max(0,(c.greaseGripTime||0)-dt);
 c.dynamicSlowTime=Math.max(0,(c.dynamicSlowTime||0)-dt);if(c.dynamicSlowTime>0)vmax*=c.dynamicSlowFactor??1;
 c.speed=stepDriveSpeed(c.speed,ctl,dt,{max:vmax,acc:accelerate,gripFactor:c.profile.gripFactor,brakeFactor:c.profile.brakeFactor},boost&&c.jamTimer<=0,race.turboSpintaV1===true);
 if(gardenProfile&&perfEnabled&&perfCars[c.id]){const m=perfCars[c.id];m.gardenSurfaces??={};const mat=m.gardenSurfaces[gardenProfile.name]??={seconds:0,sum:0,min:Infinity,max:0};const v=Math.abs(c.speed);mat.seconds+=dt;mat.sum+=v*dt;mat.min=Math.min(mat.min,v);mat.max=Math.max(mat.max,v);}
 if(c.jamTimer>0){const target=Math.max(54,vmax*.46);
   c.speed=Math.sign(c.speed)*Math.min(Math.abs(c.speed),Math.max(target,Math.abs(c.speed)-385*dt));
 }
 // FIX73: the same small longitudinal grade force for every vehicle, on the two rusks only.
 if(isBreakfast()&&c.onBridge&&c.jump<=0&&c.speed>0){const grade=Base.breakfastRenderPitch(c);if(grade)c.speed=clamp(c.speed-30*grade*dt,0,Math.max(c.speed,vmax*(boost?(race.turboSpintaV1?1.60:1.42):1)));}
 // A fall from the toast bridge costs time; it is neither a free shortcut nor a respawn.
 if(c.bridgeMissActive){const cap=c.bridgeFalling>0?32:100;c.speed=Math.sign(c.speed)*Math.min(Math.abs(c.speed),cap);}
 // The pocket exit is a short, controllable merge, not a launch.
 const boxExitAssist=isBox()?Math.max(0,c.boxExitAssist||0):isDesk()?Math.max(0,c.deskExitAssist||0):0;
 const exitAssistDuration=isDesk()?DR.exitAssistDuration:BR.exitAssistDuration;
 if(boxExitAssist>0&&c.speed>0){
   const u=clamp(1-boxExitAssist/exitAssistDuration,0,1);
   const cap=vmax*(.40+.60*u*u*(3-2*u));
   c.speed=Math.min(c.speed,cap);
 }
 c.steer=ctl.steer;
 c.knifeCd=Math.max(0,(c.knifeCd||0)-dt);
 c.bridgeMissGrace=Math.max(0,(c.bridgeMissGrace||0)-dt);
 c.bridgeMissPenalty=Math.max(0,(c.bridgeMissPenalty||0)-dt);
 if(c.bridgeMissActive&&c.bridgeMissPenalty<=0)c.bridgeMissActive=false;
 c.bridgeFalling=Math.max(0,(c.bridgeFalling||0)-dt);
  c.bridgeExitVisual=Math.max(0,(c.bridgeExitVisual||0)-dt);c.bridgeContactGrace=Math.max(0,(c.bridgeContactGrace||0)-dt);
 c.oilCooldown=Math.max(0,(c.oilCooldown||0)-dt);
 c.respawnGrace=Math.max(0,(c.respawnGrace||0)-dt);
 c.impactGrace=Math.max(0,(c.impactGrace||0)-dt);
 const preSurface=(isSofa()||isSeason())?{outside:!!c.offtrack,grip:DR.surface(c).grip,speedFactor:.72}:isMarket()&&c.marketState?{outside:false,grip:1,speedFactor:1}:isGarden()?{outside:false,grip:c.gardenGrip??1,speedFactor:1}:offTrackDynamics(isDesk()&&c.onBridge?D.shortcutNearest(c).distance:!isBreakfast()?nearestTrackWindow(c,points,c.routeStableP??c.p,.047).distance:nearestCourse(c,points).distance);
 // Jam slowing is handled before acceleration; no fake tiny per-frame drag.

 if(preSurface.outside)c.speed*=Math.max(.93,1-(1-preSurface.speedFactor)*dt*1.9);

 const headingBeforeTurn=c.a,bathFlow=isBath()?events.bridgeWaterLevel(race.environmentEvents,c):0,bathGrip=isBath()?Bath.wetGrip(c)*(1-.32*bathFlow):race.regole3d&&window.TTRRegole3D.di(race,'presa')?.(c,race)||1,sofaWet=isSofa()&&DR.hazardAt(c)?.id==='cola'?.58:1;
 if(isBath()&&c.jump<=0&&c.speed>0&&!c.onBridge)c.speed=Math.max(0,c.speed-95*Bath.gradeAt(c.routeStableP??c.p)*dt);
 let turn=c.profile.turn*(.24+clamp(Math.abs(c.speed)/160,0,1)*.76)*(c.slip>0?.38:1)*(c.greaseGripTime>0?(c.greaseGripFactor??1):1)*preSurface.grip*bathGrip*(c.profile.gripFactor||1);
 if((c.oilSpin||0)>0){const step=Math.min(dt,c.oilSpin);c.a+=c.oilSpinDir*2*Math.PI*(step/1.16);c.oilSpin-=step;c.speed=Math.sign(c.speed)*Math.min(Math.abs(c.speed),isBath()&&Number.isFinite(c.bathBrushSpinHeading)?110:145);}
 else {
   const assist=boxExitAssist;
   if(assist>0&&c.speed>0&&!ctl.brake&&!ctl.pedal){
     // Follow the immediate road curvature, without fighting deliberate input.
     const blend=clamp(1-assist/exitAssistDuration,0,1);
     const target=(isDesk()?D:B).tangent((c.routeStableP??c.p)+.005);
     const correction=clamp(angleDiff(target,c.a),-.55,.55);
     c.a+=correction*Math.min(1,dt*4*(1-blend)*(1-.65*Math.min(1,Math.abs(ctl.steer))));
     c.a+=ctl.steer*turn*(.65+.35*blend)*dt;
   }else c.a+=ctl.steer*turn*(c.speed>=0?1:-.7)*dt*(isBreakfast()&&c.bridgeTakeoff?.38:1);
   if(assist>0){if(isDesk())c.deskExitAssist=Math.max(0,assist-dt);else c.boxExitAssist=Math.max(0,assist-dt);}
 }
 c.a+=(c.hitYaw||0)*dt;c.hitYaw=(c.hitYaw||0)*Math.exp(-4.0*dt);
 if(c.claw>0){
   c.claw-=dt;const t=c.clawTarget,d=t?distance(c,t):0;
   const front=t?Math.abs(angleDiff(Math.atan2(t.y-c.y,t.x-c.x),c.a)):99;
   const obstructed=t?props.some(o=>o.solid&&K.segmentCircle(c,t,o,(o.r||18)+2)):true;
   const rampBlocked=!!t&&!clawLayerCompatible(c,t);
   if(!t||t.done||t.boxTransit>0||d>(race.clawRangeV2?262:race.powerBalanceV1?186:164)||(!race.clawPassV1&&front>.65)||obstructed||c.jump>0||t.jump>0||rampBlocked){
     if(rampBlocked){const log=race.bridgeEvents??=[];if(log.length<256)log.push({kind:'claw-release-ramp',car:c.id,target:t.id,t:+race.time.toFixed(3),x:c.x,y:c.y,p:c.p,track:circuitId});else race.bridgeEventsDropped=(race.bridgeEventsDropped||0)+1;}
     c.claw=0;c.clawTarget=null;
   }
   else if(window.TTRRacePowerups.shieldBlock(race,t,SND)){c.claw=0;c.clawTarget=null;}
   else{
     const result=race.clawPassV1?clawOvertakeStep(c,t,dt,ctl):clawPullStep(c,t,dt);
     if(!result.connected){c.claw=0;c.clawTarget=null;}
   }
 }
 const oldX=c.x,oldY=c.y;
 if(circuitId==='desk-drift'&&!window.TTRR45Desk.inRegion(oldX,oldY)&&c.lastValidPosition){c.r45DeskEntry={...c.lastValidPosition,flags:c.lastValidPosition.flags.slice()};c.r45DeskPlan=null;}
 // Grip and stability govern lateral drift recovery, unlike top speed/acceleration.
 const seasonWet=isSeason()?DR.surface(c).lateral??1:1;
 const slideDrag=(c.slip>0?.95:5.6)*(c.profile.gripFactor||1)*(c.profile.stabilityFactor||1)*bathGrip*sofaWet*seasonWet*(1-.65*bathFlow);
 // On wet ceramic, retain a bounded component of the previous velocity when steering.
 // No snap to centreline, no hidden guidance. Dry surfaces remain unchanged.
 if((isBath()&&bathGrip<1||isSofa()&&sofaWet<1||seasonWet<1)&&c.jump<=0&&c.speed>0&&!(c.oilSpin>0)&&c.slip>0){
   const lateral=Math.sin(headingBeforeTurn-c.a)*c.speed*(1-Math.min(bathGrip,sofaWet,seasonWet))*1.35*(1+1.25*bathFlow);
   c.skidVX=(c.skidVX||0)-Math.sin(c.a)*lateral;c.skidVY=(c.skidVY||0)+Math.cos(c.a)*lateral;
   const skid=Math.hypot(c.skidVX,c.skidVY),cap=Math.max(18,c.speed*(.27+.11*bathFlow));
   if(skid>cap){c.skidVX*=cap/skid;c.skidVY*=cap/skid;}
 }
 if(c.jump<=0&&c.speed>0&&!(c.oilSpin>0)&&!(c.slip>0)){
 const skid=K.r45Skid(c.skidVX,c.skidVY,headingBeforeTurn,c.a,c.speed,preSurface.grip*bathGrip*sofaWet*seasonWet*(c.profile.gripFactor||1),c.profile.stabilityFactor,dt,race.drivingV2===true&&!K.arcadeRecoveryProtected(c)&&!c.onBridge&&!c.bridgeFalling&&!c.bridgeFallAudit&&!(c.impactGrace>0),!!ctl.pedal);c.skidVX=skid.x;c.skidVY=skid.y;c.r45Slip=skid.slip;
 }else{c.skidVX=(c.skidVX||0)*Math.exp(-slideDrag*dt);c.skidVY=(c.skidVY||0)*Math.exp(-slideDrag*dt);c.r45Slip=0;}

 const travelHeading=isBath()?DR.spinTravelHeading(c):c.a;
 if(c.clawMotionV2){c.x+=c.clawMotionV2.dx;c.y+=c.clawMotionV2.dy;c.clawMotionV2=null;}else{
 c.x+=(Math.cos(travelHeading)*c.speed+(c.hitVX||0)+c.skidVX)*dt;
 c.y+=(Math.sin(travelHeading)*c.speed+(c.hitVY||0)+c.skidVY)*dt;}events.effect(race.environmentEvents,race,c,dt,SND);if(isMarket())window.TTRMarketEvents.effect(race,c,dt,SND);
 if(isBath()&&!(c.oilSpin>0))c.bathBrushSpinHeading=null;
 const hitDrag=(c.impactGrace>0?2.65:6.0)*(c.profile.stabilityFactor||1);
 c.hitVX=(c.hitVX||0)*Math.exp(-hitDrag*dt);c.hitVY=(c.hitVY||0)*Math.exp(-hitDrag*dt);
 c.wheelPhase=(c.wheelPhase||0)+Math.abs(c.speed)*dt/11.5;
 // FIX65: rolling ascent, launch from the actual lip, and land only on the carton.
 c.rampEntryVisual=false;
 if(isBreakfast()&&!c.onBridge&&c.jump<=0&&!c.bridgeFallAudit&&!c.bridgeMissActive&&!(c.bridgeMissGrace>0)&&!(c.respawnGrace>0)&&Base.breakfastEntry(c,{x:oldX,y:oldY})){
   c.bridgeEntrySafe=c.lastValidPosition?{...c.lastValidPosition,flags:c.lastValidPosition.flags.slice()}:null;
   c.onBridge=true;c.breakfastRampStage='ascent';c.bridgeTakeoff=false;c.bridgeOffSeconds=0;c.offtrack=false;c.offtrackEntry=null;c.offtrackSeconds=0;c.routePinch=null;
   ttrRaceSafety.bridgeLog(c,'ramp-entry',{anchor:c.bridgeEntrySafe?.p??c.p});if(c===race.player)SND.sfx('boxWood');
 }
 if(isBreakfast()&&c.onBridge){
   const event=Base.breakfastBridgeEvent(c,{x:oldX,y:oldY});const q=Base.breakfastProjection(c),prev=Base.breakfastProjection({x:oldX,y:oldY});if(c.breakfastRampStage==='deck'&&prev.t<Base.breakfastBridge.deckEnd&&q.t>=Base.breakfastBridge.deckEnd&&c===race.player)SND.sfx('boxWood');
   if(event==='launch'){
     c.breakfastRampStage='flight';c.bridgeTakeoff=true;c.jump=Base.breakfastBridge.flight;c.jumpTotal=c.jump;c.jumpCd=1.1;c.speed=Math.min(vmax*1.17,c.speed*1.10);c.rampBoosts=(c.rampBoosts||0)+1;
     ttrRaceSafety.bridgeLog(c,'launch',{anchor:c.bridgeEntrySafe?.p??c.p,speed:+c.speed.toFixed(1),headingError:+angleDiff(c.a,Base.breakfastBridge.angle).toFixed(3),lateral:+q.lateral.toFixed(1),height:Base.breakfastBridge.height});
     if(perfEnabled&&perfCars[c.id]){perfCars[c.id].ramps++;if(c!==race.player&&!c.tryShortcut)perfCars[c.id].unplannedRamps=(perfCars[c.id].unplannedRamps||0)+1;}
     if(c===race.player)SND.sfx('ramp');
   }else if(event==='land'){c.bridgeTakeoff=false;c.breakfastRampStage='deck';c.bridgeOffSeconds=0;ttrRaceSafety.bridgeLog(c,'land',{speed:+c.speed.toFixed(1),lateral:+q.lateral.toFixed(1),headingError:+angleDiff(c.a,Base.breakfastBridge.angle).toFixed(3)});if(c===race.player)SND.sfx('landing');}
   else if(event==='miss'||event==='edge'){
     if(event==='miss'||!(c.bridgeContactGrace>0)||(Base.breakfastProjection(c).t>Base.breakfastBridge.lip&&Base.breakfastProjection(c).t<Base.breakfastBridge.deckStart)){
       if(bridgeFall(c)!==false&&c.bridgeFallAudit){ttrRaceSafety.bridgeLog(c,'ramp-failure-detail',{cause:event,lateral:+q.lateral.toFixed(1),along:+q.t.toFixed(4),headingError:+angleDiff(c.a,Base.breakfastBridge.angle).toFixed(3)});const safe=c.bridgeFallAudit.safe;c.bridgeFallAudit.breakfastJumpMiss=true;c.flags=safe.flags.slice();c.p=safe.p;c.lastP=safe.p;c.routeStableP=safe.p;if(race.mode==='elimination'){c.elimDistance=safe.elimDistance??c.elimDistance;c.elimPrevP=safe.p;c.elimPrevX=c.x;c.elimPrevY=c.y;c.elimTravelSinceCredit=0;}}
       c.breakfastRampStage=null;
     }
   }else if(event==='exit'&&c.breakfastRampStage==='deck'&&nearestTrack(c,points).distance<138){
     ttrRaceSafety.bridgeLog(c,'exit');if(race.mode==='career')c.shortcutCompleted=(c.shortcutCompleted||0)+1;c.bridgeEntrySafe=null;c.onBridge=false;c.breakfastRampStage=null;c.bridgeOffSeconds=0;c.bridgeExitVisual=.25;c.bridgeTakeoff=false;c.offtrack=false;c.offtrackEntry=null;c.offtrackSeconds=0;c.routePinch=null;c.routeStableP=shortcutTo;c.auditP=shortcutTo;c.auditTravel=0;c.auditOutsideTime=0;c.bridgeMissGrace=Math.max(c.bridgeMissGrace||0,.55);
   }
 }
 const beforeCPURecovery=c.shortcutRespawns||0;ttrRaceCPU.updateRecovery(c,dt);if(!isBreakfast()&&(c.shortcutRespawns||0)!==beforeCPURecovery)continue;
 // On-road snapshots are only written after complete frame of verified lane contact.
 // No penalty for a normal outside detour at the finish-line seam (p=1 -> p=0).
 if(isDesk()){if(DR.enter(c,{x:oldX,y:oldY},race,SND)){updateCommittedProgress(c,dt,oldX,oldY);continue;}const deskWasOnBridge=c.onBridge;if(!DR.environment(c,{x:oldX,y:oldY},dt,race,recoverCar,SND)){continue;}if(isSofa()){(race.regole3d&&window.TTRRegole3D.di(race,'cavo')||DR.cableContact)(c,{x:oldX,y:oldY},race,SND);DR.magazineStep(c,race,SND);DR.hazardStep(c,dt,race,SND);}if(deskWasOnBridge&&!c.onBridge&&perfEnabled&&perfCars[c.id])perfCars[c.id].ramps++;if(edgeOfTable(c)){startTableFall(c);continue;}}else if(isBox()){if(!BR.environment(c,{x:oldX,y:oldY},dt,race,recoverCar,SND)){continue;}}else{
 const bridgeGuard=c.bridgeFallAudit?(c.bridgeFallAudit.breakfastJumpMiss?breakfastMissReturn(c,dt):ttrRaceSafety.bridgeFallGuard(c,nearestTrack(c,points),dt,shortcutFrom)):'none';
 if(bridgeGuard==='recover')continue;
 if(bridgeGuard==='pending'){c.routeResolvedNear=null;continue;}
 let near=c.onBridge?{...shortcutNearest(c),shortcut:true}:nearestCourse(c,points);
 if(near.shortcut&&!c.onBridge&&!c.bridgeTakeoff&&!c.bridgeLandingActive&&!c.bridgeMissActive)near={...nearestTrack(c,points),shortcut:false};
 if(isBreakfast()&&c.knifeRoute&&knifeRouteStep(c,{x:oldX,y:oldY},nearestTrack(c,points))==='reject'){recoverCar(c,'knife-curve-cut');continue;}
 const routeCheck=junctionContinuity(c,near,oldX,oldY,dt);
 if(routeCheck.penalty){recoverCar(c,'junction-cut');continue;}
 near=routeCheck.near;c.routeResolvedNear=near;
 let surface=offTrackDynamics(near.distance);
 if(c.onBridge)surface={...surface,outside:false};
 // In the first two bends, the cloth is visually continuous but nearest-track
 // projection can briefly overshoot its nominal 138u centreline distance.
 // A 20u edge cushion avoids false respawns on legitimate inside racing lines.
 const protectedEarlyBend=near.p>.015&&near.p<.335&&near.distance<=165;
 if(protectedEarlyBend&&surface.outside)surface={outside:false,grip:surface.grip,speedFactor:surface.speedFactor};
 // Bridge return is validated by bridgeFallGuard before route projection.
 const nowInside=insideTrackLoop(c,points);
 // The toast bridge is the only approved shortcut and is explicitly exempt.
 // It must be approached through the ramp (c.onBridge), not by jumping the map.
 if(c.onBridge){c.auditBridge=true;}
 else if(c.auditBridge){c.auditBridge=false;c.auditP=near.p;c.auditTravel=0;c.auditCleanTime=0;c.auditOutsideTime=0;}
 else if(!c.bridgeMissActive && !c.bridgeLandingActive && !(c.respawnGrace>0) && !(c.impactGrace>0)){
   const deltaTravel=Math.hypot(c.x-oldX,c.y-oldY);
   c.auditTravel=(c.auditTravel||0)+Math.min(deltaTravel,40);
   // A large phase jump is NOT sufficient evidence of an illegal shortcut:
   // at adjacent hairpins, two legitimate road segments can project to widely
   // separated phases. Require verified time away from the drivable corridor.
   c.auditOutsideTime=near.distance>196&&!near.shortcut?(c.auditOutsideTime||0)+dt:Math.max(0,(c.auditOutsideTime||0)-dt*.6);
   const suspiciousAdvance=illegalRouteGain(c.auditP??c.lastP??near.p,near.p,c.auditTravel,TRACK_LENGTH);
   if(suspiciousAdvance&&c.auditOutsideTime>.47){
     recoverCar(c,'route-cut');continue;
   }
   if(near.distance<75&&!surface.outside&&c.speed>=0&&Math.cos(angleDiff(c.a,tangent(near.p)))>.38){
     c.auditCleanTime=(c.auditCleanTime||0)+dt;
     const gain=K.forwardProgress(c.auditP??near.p,near.p)*TRACK_LENGTH;
     if(c.auditCleanTime>.24&&gain>165&&gain<c.auditTravel*1.13+30){
       c.auditP=near.p;c.auditTravel=0;c.auditCleanTime=0;c.auditOutsideTime=0;
     }
   } else c.auditCleanTime=0;
 }
 // Only a return to the entrance side of the ordinary road clears a missed bridge.
 // This prevents crossing the cloth directly to the bridge exit as a free shortcut.
 if(c.bridgeMissActive){const m=nearestTrack(c,points);
   if(m.distance<85&&m.p>=shortcutFrom-.065&&m.p<=shortcutFrom+.045){
     c.bridgeMissActive=false;c.bridgeMissPenalty=0;c.bridgeMissGrace=0;c.offtrack=false;
     c.offtrackEntry=null;c.offtrackSeconds=0;
   }
 }
 // Early bend gate: a big cut across the table before the cup is not a valid route.
 // Do not interfere with the approved toast bridge, recovery grace or landing state.
 if(perfEnabled&&near.p>=.238&&near.p<=.306&&!near.shortcut&&!c.onBridge){
   if(mugBendGate(near,c,false).legalApex&&!c.perfCupApexSeen){c.perfCupApexSeen=true;c.cupApexVisits=(c.cupApexVisits||0)+1;}
   if(c.impactGrace>0||c.respawnGrace>0||c.bridgeMissGrace>0)c.cupGraceFrames=(c.cupGraceFrames||0)+1;
 }else c.perfCupApexSeen=false;
 if(!near.shortcut&&!c.onBridge&&!c.bridgeLandingActive&&!c.bridgeMissActive&&!(c.bridgeMissGrace>0)&&!(c.respawnGrace>0)&&!(c.impactGrace>0)&&!(c.tableFalling>0)){
   const gate=mugBendGate(near,c,c.mugApexPassed);
   c.mugApexPassed=gate.passed;
   if(gate.penalty){recoverCar(c,'cup-cut');continue;}
 }
 if(!c.routePinch&&!near.orangeLine&&near.distance<64&&!near.shortcut&&!c.offtrack&&!(c.respawnGrace>0)&&!c.stuckAnchor&&
    Math.cos(angleDiff(c.a,tangent(near.p)))>.23&&c.speed>=0&&!c.bridgeMissActive&&!c.bridgeLandingActive&&!c.onBridge){
   if(c.lastValidPosition&&(!c.previousValidPosition||K.phaseGap(c.previousValidPosition.p,c.lastValidPosition.p)>.025))c.previousValidPosition={...c.lastValidPosition,flags:c.lastValidPosition.flags.slice()};
   c.lastValidPosition={x:near.x,y:near.y,a:tangent(near.p),p:near.p,speed:Math.abs(c.speed),laps:c.lapsCompleted,flags:c.flags.slice(),mugApexPassed:!!c.mugApexPassed,elimDistance:c.elimDistance};
   c.lastCheckpoint=near.p;
 }
 if(surface.outside&&!c.offtrack){
   if(!finishEdgeTolerance(c,near))c.lapGateBlocked=true; // short legal finish excursion does not disarm a previously earned gate
   c.offtrackEntry=c.lastValidPosition||{x:near.x,y:near.y,a:tangent(near.p),p:near.p,speed:50,laps:c.lapsCompleted,flags:c.flags.slice(),mugApexPassed:!!c.mugApexPassed};
    c.maxInteriorCut=0;c.offtrackSeconds=0;c.offtrackReturnGrace=0;c.offtrackLastDistance=near.distance;
    if(c===race.player)SND.sfx('offtrack');
 }
 if(surface.outside||c.offtrack){
   c.offtrackSeconds=(c.offtrackSeconds||0)+dt;
   if(nowInside)c.maxInteriorCut=Math.max(c.maxInteriorCut||0,near.distance);
   const penalty=!near.shortcut&&c.offtrackEntry&&shortcutViolation(c.offtrackEntry.p,near.p,nowInside,
      c.offtrackSeconds,c.maxInteriorCut||0);
   const lenientJamCurve=near.p>.77&&near.p<.84&&near.distance<164&&c.offtrackSeconds<.70;
   const lenientFinish=(!near.shortcut)&&(near.p>.965||near.p<.03)&&near.distance<166&&c.offtrackSeconds<.62;
   // A driver visibly returning to the course gets a short continuous correction window.
    const retreat=(c.offtrackLastDistance??near.distance)-near.distance;
    c.offtrackReturnGrace=Math.max(0,(c.offtrackReturnGrace||0)-dt);
    if(retreat>Math.max(1.0,dt*20))c.offtrackReturnGrace=1.0;
    c.offtrackLastDistance=near.distance;
    const recoverWide=!window.TTRRegole3D?.ordinaryReturn?.(race)&&!(c.offtrackReturnGrace>0)&&wideCornerRecovery(near.distance,c.offtrackSeconds,near.shortcut);
   // Early breakfast bend: keep legal tight lines safe, but do NOT allow a cloth-cut before the mug.
   const earlyBendAdvance=!near.shortcut&&c.offtrackEntry?K.forwardProgress(c.offtrackEntry.p,near.p):0;
   const lenientEarlyBend=!near.shortcut&&near.p>.095&&near.p<.335&&near.distance<166&&c.offtrackSeconds<.90&&earlyBendAdvance<.065&&(c.maxInteriorCut||0)<155;
   if(!c.onBridge&&!c.bridgeLandingActive&&!c.bridgeMissActive&&!(c.bridgeMissGrace>0)&&!(c.respawnGrace>0)&&!(c.impactGrace>0)&&!(lenientEarlyBend||lenientJamCurve||lenientFinish)&&(penalty||recoverWide)){
     recoverCar(c,penalty?'shortcut':'wide-corner');continue;
   }else if(!surface.outside){
     // A legal return resumes progress; the finish uses its own bounded tolerance.
     c.offtrack=false;c.offtrackEntry=null;c.offtrackSeconds=0;c.maxInteriorCut=0;c.offtrackReturnGrace=0;c.offtrackLastDistance=0;
   }else c.offtrack=true;
 }
 // Underpass traffic stays on the main road; no invisible bridge trigger in the middle.
 if(edgeOfTable(c)&&!(c.tableFalling>0)){startTableFall(c);continue;}

 }
 if(c.bridgeFallAudit)continue;
 const recoveryBefore=c.shortcutRespawns||0;
 ttrRaceCollisions.handleObstacles(c,oldX,oldY,dt);
 if((c.shortcutRespawns||0)!==recoveryBefore)continue;
 const priorOilSpin=c.oilSpin||0;ttrRaceOil.handleOilContact(c,oldX,oldY);if(isBath()&&priorOilSpin<=0&&c.oilSpin>0)DR.beginBrushSpin(c);
 ttrRacePickups.collect(c,{x:oldX,y:oldY});
 const lapBefore=c.lapsCompleted;
 updateCommittedProgress(c,dt,oldX,oldY);
 if(perfEnabled&&perfCars[c.id]&&c.lapsCompleted===lapBefore+1){const m=perfCars[c.id];perfSyncCounters(c,m);perfRecordLap(m);}
 if(race.mode==='elimination'&&c.lastValidPosition&&K.phaseGap(c.lastValidPosition.p,c.elimPrevP)<.008){const d=((K.forwardProgress(c.elimPrevP,c.lastValidPosition.p)+.5)%1-.5)*TRACK_LENGTH;c.lastValidPosition.elimDistance=c.elimDistance+d;}
 ttrRaceCPU.useTacticalPowerup(c);
 }
 ttrRaceCollisions.handleCars();
 window.TTRClassification.sample(race);
 if(perfEnabled)for(const c of race.cars){const m=perfCars[c.id];if(m)perfSyncCounters(c,m);}
 if(race.trialSession)race.trialSession.sample(race.time,isDesk()&&!isBath()&&race.player.deskExitRamp?{...race.player,bridgeExitVisual:.1}:race.player,{discontinuity:race.trialRecovery!==(race.player.shortcutRespawns||0)});race.trialRecovery=race.player.shortcutRespawns||0;
 if(race.mode==='elimination'){eliminationEvaluate(dt);syncAudio();}
 else if(race.mode==='online'&&onlineSession?.host){
  const members=onlineSession.members.filter(Boolean);const humans=members.map(m=>race.cars[m.slot]).filter(Boolean);
  if(humans.some(c=>c.done)&&!onlineFinishDeadline)onlineFinishDeadline=race.time+26;
  if(humans.length&&((humans.every(c=>c.done))||(onlineFinishDeadline&&race.time>=onlineFinishDeadline))){
   race.finished=true;syncAudio();onlineFinish();SND.stopMusic();SND.sfx('finish');const completedRace=race;setTimeout(()=>{if(race===completedRace&&race.finished)showResults();},850);
  }else syncAudio();
 }else if(race.player.done){if(race.mode==='race'||race.mode==='career')window.TTRClassification.freeze(race);race.finished=true;syncAudio();SND.stopMusic();SND.sfx('finish');const completedRace=race;setTimeout(()=>{if(race===completedRace&&race.finished)showResults();},850);}else syncAudio();
 if(refreshHud)hud();
}
function showResults(){r40Clear();queueMicrotask(r34PaintRating);queueMicrotask(r35PaintResult);queueMicrotask(r38PaintReward);window.TTRR33Spectator?.hide();const r=ttrRaceResults.showResults();perfArchiveCompleted(race);if(onlineSession?.career){const back=()=>{onlineQuit();window.TTRR44Embedded?.leave();};for(const id of ['again','toMenu']){const b=$(id);if(b){b.onclick=back;b.textContent=id==='again'?(onlineSession.career?.kind==='trial'?'PROVA A TEMPO':'CARRIERA'):'MENU TTR';}}}if(race?.mode==='online'&&onlineSession&&!onlineSession.career)window.TTRR24Live?.result();window.TTRR29?.result(race);return r;}
const I18N=window.TTRI18N;
const t=I18N.t;
const ttrRaceResults=window.TTRRaceResults.create({
 getRace:()=>race,$,SND,t,fmtTime,hideEliminationUI,profiles,
 getShowroomStarts:()=>TTRShowroomStarts,getMembers:()=>onlineSession?.members,flow:window.TTRRaceFlow,
 navigation:{mainMenu,openCircuitLoading,onlineQuit,onlineOpenPanel,openCareer:()=>window.TTRCareer?.open()}
});
let selectedCar=0,garagePreview=0,menuTimer=null,menuStep=0,lastShowroomDraw=0,garageRotationOrigin=0;

// v0.13.6.68 — Canonical first-season circuit catalog. Locked tracks have no driving geometry,
// so they may be previewed in text but are NEVER passed into initRace or misrepresented as playable.
const TTRCircuitCatalog=Object.freeze([
 {id:'colazione-turbo',name:'Colazione Turbo',scene:'colazione',ready:true},
 {id:'box-di-biliardo',name:'Box di Biliardo',scene:'box',ready:true},
 {id:'desk-drift',name:'Desk Drift',scene:'desk',ready:true},
 {id:'bagno-sprint',name:'Bagno Sprint',scene:'bath',ready:true},
 {id:'garage-grid',name:'Garage Grid',scene:'garage',ready:true},
 {id:'giardino-mini-gp',name:'Giardino Mini GP',scene:'garden',ready:true},
 {id:'market-rush',name:'Market Rush',scene:'market',ready:true},
 {id:'sofa-loop',name:'Sofa Loop',scene:'sofa',ready:true},
 {id:'playroom-panic',name:'Playroom Panic',scene:'playroom-panic',ready:true},
 {id:'laundry-slide',name:'Laundry Slide',scene:'laundry-slide',ready:true},
 {id:'terrazza-veloce',name:'Terrazza Veloce',scene:'terrazza-veloce',ready:true},
 {id:'lab-finale',name:'Lab Finale',scene:'lab-finale',ready:true}
].map((v,i)=>Object.freeze({...v,index:i+1})));
window.TTRTrackCatalog=TTRCircuitCatalog;
let activeTrackMode=null, selectedTrackId='colazione-turbo';
const TTRTrackCopy=Object.freeze({
 it:{title:'SCEGLI IL CIRCUITO',ready:'GIOCABILE',locked:'IN SVILUPPO',info:'Anteprima del circuito',back:'← INDIETRO',continue:'CONTINUA',launch:'AVVIA GARA',lockedInfo:'Tracciato in sviluppo · minimappa non ancora disponibile'},
 en:{title:'CHOOSE A TRACK',ready:'PLAYABLE',locked:'IN DEVELOPMENT',info:'Track preview',back:'← BACK',continue:'CONTINUE',launch:'START RACE',lockedInfo:'Track in development · no course map yet'},
 es:{title:'ELIGE EL CIRCUITO',ready:'JUGABLE',locked:'EN DESARROLLO',info:'Vista previa del circuito',back:'← VOLVER',continue:'CONTINUAR',launch:'INICIAR CARRERA',lockedInfo:'Circuito en desarrollo · minimapa pendiente'},
 de:{title:'STRECKE WÄHLEN',ready:'SPIELBAR',locked:'IN ENTWICKLUNG',info:'Streckenvorschau',back:'← ZURÜCK',continue:'WEITER',launch:'RENNEN STARTEN',lockedInfo:'Strecke in Entwicklung · noch keine Streckenkarte'},
 fr:{title:'CHOISIR UN CIRCUIT',ready:'JOUABLE',locked:'EN DÉVELOPPEMENT',info:'Aperçu du circuit',back:'← RETOUR',continue:'CONTINUER',launch:'LANCER LA COURSE',lockedInfo:'Circuit en développement · carte non disponible'},
 pt:{title:'ESCOLHER PISTA',ready:'JOGÁVEL',locked:'EM DESENVOLVIMENTO',info:'Prévia da pista',back:'← VOLTAR',continue:'CONTINUAR',launch:'INICIAR CORRIDA',lockedInfo:'Pista em desenvolvimento · minimapa indisponível'}
});
function TTRTrackAvailable(c,mode){if(mode==='online')return !!c?.ready&&ONLINE_TRACKS.includes(c.id);if(Season?.has(c?.id))return !!c.ready&&['race','trial','career','elimination'].includes(mode);return !!(c?.ready&&c.scene&&({desk:Desk,bath:Bath,garage:Garage,garden:GardenTrack,market:Market,sofa:Sofa,box:B,colazione:Base})[c.scene]&&!(['garden','market','sofa'].includes(c.scene)&&mode==='online')&&['race','trial','career','elimination','online'].includes(mode));}
const TTRGuideCopy={
 it:['SCUDO','Assorbe un urto','Non disponibile','Posizione power-up','Scorciatoia dinamica','Passaggio A → C','Schema del circuito'],
 en:['SHIELD','Absorbs one impact','Unavailable','Power-up station','Dynamic shortcut','A → C passage','Track schematic'],
 es:['ESCUDO','Absorbe un impacto','No disponible','Zona de objetos','Atajo dinámico','Paso A → C','Esquema de pista'],
 de:['SCHILD','Fängt einen Treffer ab','Nicht verfügbar','Item-Station','Dynamische Abkürzung','Durchgang A → C','Streckenschema'],
 fr:['BOUCLIER','Absorbe un choc','Indisponible','Zone de bonus','Raccourci dynamique','Passage A → C','Plan du circuit'],
 pt:['ESCUDO','Absorve um impacto','Indisponível','Zona de itens','Atalho dinâmico','Passagem A → C','Mapa da pista']
};
const TTRGuideText=()=>TTRGuideCopy[I18N.getLang()]||TTRGuideCopy.it;
function TTRTrackPreviewData(c,loading=false,previewMode=activeTrackMode){
 const seen3D=palcoWanted(previewMode);
 const id=c?.id,box=id==='box-di-biliardo',breakfast=id==='colazione-turbo',bath=id==='bagno-sprint';
 const T=breakfast?Base:box?B:Season?.has(id)?Season.get(id).track:id==='sofa-loop'?Sofa:id==='market-rush'?Market:id==='giardino-mini-gp'?(ttrChatTracksPreview(previewMode,id)?window.TTRGardenTrackV21||GardenTrack:GardenTrack):id==='garage-grid'?(ttrChatTracksPreview(previewMode,id)?window.TTRGarageChatV22.track:Garage):(loading&&c?.id===circuitId?D:window.TTRRegole3D?.pista(id,seen3D)||(bath?Bath:Desk));
 const breakfastLayout=breakfast?TTRBreakfastPickupLayout(previewMode):null;
 const phases=breakfast?(breakfastLayout||Base.pickupSegments):T.pickupPhases,point=breakfast?Base.trackPoint:T.point;
 const length=breakfast?Base.TRACK_LENGTH:T.length;
 const deskFour=id==='desk-drift'&&seen3D&&(previewMode==='online'?onlineSession?.deskPowerV1===true:!window.TTR_PAGELESS&&['race','elimination'].includes(previewMode));
 const count=breakfastLayout?breakfastLayout.length:bath?Math.min(phases.length,Math.max(3,pickupCount(length/155))):box||breakfast?pickupCount(length/155):deskFour?4:3;
 // A multi-crate station is represented by its canonical center. Multiplicity depends on race settings.
 const shortcuts=box?[]:breakfast?[[Base.trackPoint(Base.shortcutFrom),...Base.shortcutSamples,Base.trackPoint(Base.shortcutTo)]]:id==='giardino-mini-gp'?T.shortcuts.map(p=>p.s):Season?.has(id)?(T.shortcuts||[]).map(p=>p.samples||p.s).filter(Boolean):[T.shortcutSamples].filter(Boolean);
 const pockets=box?[{...B.entryPocket,role:'entry'},{...B.exitPocket,role:'exit'}]:[];
 const pocketPath=box?[B.point(B.entry),B.entryPocket,B.exitPocket,B.outlet]:[];
 return {points:breakfast?breakfastPoints:T.points,point,tangent:breakfast?Base.tangent:T.tangent,shortcuts,pickups:phases.slice(0,count).map(point),pockets,pocketPath};
}
function TTRDrawSelectedTrack(canvas,c,loading=false,thumbnail=false,previewMode=activeTrackMode){
 const data=TTRTrackPreviewData(c,loading,previewMode);
 // Loading is still the neutral route with exact legends and dynamic gates. Selection
 // paints that sterile fallback first, then a lightweight static native scene still.
 window.TTRTrackStills?.cancel(canvas);
 window.TTRMinimapVisuals.drawTrackPreview(canvas,loading?{...data,thumbnail}:{points:data.points,thumbnail,sterile:true});
 if(!loading)window.TTRTrackStills?.draw(canvas,c.id);
 return loading?data:null;
}
function TTRPaintMapKey(key,data){
 const copy=TTRLoadText(),guide=TTRGuideText(),colors=window.TTRMinimapVisuals.COLORS;key.replaceChildren();
 const add=(symbol,label,color)=>{const item=document.createElement('span'),icon=document.createElement('b');item.className='ttr-map-key-item';icon.textContent=symbol;icon.style.color=color;item.append(icon,document.createTextNode(' '+label));key.append(item);};
 add('▦',copy[2],'#fff');
 if(data.pickups.length)add('◆',guide[3],colors.pickup);
 if(data.pockets.length)add('A┄C',guide[5],colors.shortcut);
 else if(data.shortcuts.some(s=>s.length))add('┄',guide[4],colors.shortcut);
}
const TTRPrototypeCopy={it:['PROTOTIPO 0.2','Tracciato preliminare · Tutte le modalità','PROVA CIRCUITO'],en:['PROTOTYPE 0.2','Early track · All modes','TEST TRACK'],es:['PROTOTIPO 0.2','Circuito preliminar · Todos los modos','PROBAR CIRCUITO'],de:['PROTOTYP 0.1','Frühe Strecke · Alle Modi','STRECKE TESTEN'],fr:['PROTOTYPE 0.2','Circuit préliminaire · Tous les modes','TESTER LE CIRCUIT'],pt:['PROTÓTIPO 0.1','Pista preliminar · Todos os modos','TESTAR PISTA']};
const TTRProtoCopy=()=>TTRPrototypeCopy[I18N.getLang()]||TTRPrototypeCopy.it;
window.TTRCareerPreview=(canvas,index)=>{const c=TTRCircuitCatalog[index];if(c)TTRDrawSelectedTrack(canvas,c,false,true,'career');};
function TTRPaintCareerTracks(){const root=$('careerCircuitCatalog');if(!root)return;root.replaceChildren();TTRCircuitCatalog.forEach(c=>{const label=document.createElement('span');label.className='ttr-career-circuit'+(TTRTrackAvailable(c,'career')?' ready':'');label.textContent=String(c.index).padStart(2,'0')+' · '+c.name;root.append(label);});}
TTRPaintCareerTracks();
function TTROpenTrackSelect(mode){
 if(mode!=='trial'&&mode!=='career'&&!TTRModeConfigs[mode])return;TTRCloseRaceConfig(false);activeTrackMode=mode;
 selectedTrackId='colazione-turbo';const copy=TTRTrackCopy[I18N.getLang()]||TTRTrackCopy.it;
 const panel=$('trackSelect'),grid=$('trackSelectGrid');if(!panel||!grid)return;
 $('trackSelectTitle').textContent=copy.title;
 $('trackSelectSubtitle').textContent=(mode==='trial'?($('trialBtn')?.textContent?.trim()||t('timeTrial')):t(mode==='career'?'career':mode==='race'?'quickRace':'elimination'))+' · '+TTRCircuitCatalog.filter(c=>TTRTrackAvailable(c,mode)).length+' / '+TTRCircuitCatalog.length;
 $('trackSelectBack').textContent=copy.back;$('trackSelectNext').textContent=copy.continue;
 grid.replaceChildren();grid.scrollTop=0;
 // Complete catalog in original order, with unavailable tracks disabled.
 const shown=TTRCircuitCatalog;
 shown.forEach((c)=>{
  const btn=document.createElement('button');btn.type='button';btn.className='ttr-track-card'+(c.id===selectedTrackId?' is-selected':'');btn.dataset.track=c.id;
  const available=TTRTrackAvailable(c,mode),statusText=available?'':copy.locked;
  btn.disabled=!available;btn.setAttribute('aria-label',String(c.index).padStart(2,'0')+' · '+c.name+(statusText?' · '+statusText:''));
  if(available){const map=document.createElement('canvas');map.width=180;map.height=94;map.setAttribute('aria-hidden','true');btn.append(map);try{TTRDrawSelectedTrack(map,c,false,true,mode);}catch(err){console.warn('TTR track thumbnail:',c.id,err);map.hidden=true;const blank=document.createElement('span');blank.className='ttr-track-empty';blank.setAttribute('aria-hidden','true');btn.append(blank);}}
  else{const blank=document.createElement('span');blank.className='ttr-track-empty';blank.classList.add('ttr-v69-upcoming');blank.setAttribute('aria-hidden','true');btn.append(blank);}
  const labels=document.createElement('span');labels.className='ttr-track-info';const title=document.createElement('b');title.textContent=String(c.index).padStart(2,'0')+' · '+c.name;
  labels.append(title);if(statusText){const status=document.createElement('small');status.textContent=statusText;labels.append(status);}btn.append(labels);
  if(available)btn.addEventListener('click',()=>{selectedTrackId=c.id;grid.querySelectorAll('button').forEach(e=>e.classList.toggle('is-selected',e.dataset.track===c.id));TTRUpdateTrackPreview();SND.sfx('select');});grid.append(btn);
 });
 TTRUpdateTrackPreview();panel.hidden=false;SND.unlock().then(ok=>{if(ok&&!panel.hidden&&activeTrackMode===mode)SND.music(SND.modeTheme(mode));});grid.querySelector('.is-selected')?.focus();SND.sfx('select');
}
function TTRUpdateTrackPreview(){const c=TTRCircuitCatalog.find(t=>t.id===selectedTrackId);const copy=TTRTrackCopy[I18N.getLang()]||TTRTrackCopy.it;if(!c)return;
 const available=TTRTrackAvailable(c,activeTrackMode);
 $('trackSelectSelected').textContent=String(c.index).padStart(2,'0')+' · '+c.name.toUpperCase();$('trackSelectInfo').textContent=available?copy.info:copy.lockedInfo;
 if(available){SND.preloadRace?.(c.id,activeTrackMode,profiles[selectedCar]?.id);try{TTRDrawSelectedTrack($('trackSelectMap'),c);}catch(err){console.warn('TTR track preview:',c.id,err);const map=$('trackSelectMap');map.getContext('2d')?.clearRect(0,0,map.width,map.height);}try{const id=profiles[selectedCar]?.id,db=JSON.parse(localStorage.getItem('ttr_trial_records_v1_'+c.id+(c.id==='colazione-turbo'?'-bridge152-balance1':c.id==='market-rush'?'-market-events-fix23a':c.id==='lab-finale'?'-season1-fix69-chicanes':c.id==='playroom-panic'?'-playroom-r1-tunnel':Season?.has(c.id)?'-season1-r1':c.id==='sofa-loop'?'-fix24-remote':'-events151-balance1'))||'{}');const best=db[id]?.bestLap;$('trackSelectInfo').textContent+=' · '+TTRLoadText()[22]+': '+(typeof best==='number'&&Number.isFinite(best)&&best>0?window.TTRTrialSession.formatTime(best):'—');}catch(_){}}
 $('trackSelectNext').textContent=copy.continue;
 $('trackSelectNext').disabled=!available;
}
function TTRCloseTrackSelect(keepMusic=false){const mode=activeTrackMode;const panel=$('trackSelect');if(panel)panel.hidden=true;activeTrackMode=null;if(!keepMusic&&mode)SND.music(mode==='career'?'careerHome':'menu');}
function TTRAdvanceTrackSelect(){const c=TTRCircuitCatalog.find(t=>t.id===selectedTrackId);if(!activeTrackMode||!TTRTrackAvailable(c,activeTrackMode))return;
 const mode=activeTrackMode;TTRCloseTrackSelect(true);
 if(!TTRTrackAvailable(c,mode)||!c.scene)return;
 if(mode==='career'){SND.unlock();openCircuitLoading('career');return;}
 if(mode==='trial'){window.TTRModeTrial.setTrack(c.id,false,false,c.id==='colazione-turbo'&&TTRBreakfastPickupLayout('trial')?'r17-breakfast-pickups-v1':null);window.TTRModeTrial.menu(profiles,profiles[selectedCar],()=>{openCircuitLoading('trial');});return;}
 TTROpenRaceConfig(mode);
}
// v67: separate persistent race configurations; never mix with global language/audio settings.
const TTRModeDefaults=Object.freeze({race:Object.freeze({racers:'4',difficulty:'1',elimGoal:'5'}),elimination:Object.freeze({racers:'4',difficulty:'1',elimGoal:'5'})});
let TTRModeConfigs={race:{...TTRModeDefaults.race},elimination:{...TTRModeDefaults.elimination}},activeConfigMode=null;
try{const saved=JSON.parse(localStorage.getItem('ttr_mode_config_v67')||'null');if(saved&&typeof saved==='object')for(const m of ['race','elimination'])if(saved[m])for(const k of Object.keys(TTRModeDefaults[m])){const old=String(saved[m][k]),val=k==='difficulty'&&old==='0.8'?'0.9':old;if(({racers:['4','6','8'],difficulty:['0.9','1','1.13'],elimGoal:['3','5','7']})[k].includes(val))TTRModeConfigs[m][k]=val;}}catch(_){}
function TTRCareerDifficulty(){const state=window.TTRCareer?.getState?.()||{};return window.TTRRaceFlow.careerDifficulty(state,window.TTRCareerCore?.medalCount);}
function TTRSyncRaceChoices(){for(const id of ['racers','difficulty','elimGoal']){const sel=$(id);if(!sel)continue;let group=$(id+'ArcadeChoices');if(!group){group=document.createElement('div');group.id=id+'ArcadeChoices';group.className='ttr-mode-choice-group';group.setAttribute('role','group');sel.after(group);sel.hidden=true;sel.tabIndex=-1;}group.setAttribute('aria-label',sel.parentElement.querySelector('span')?.textContent||id);group.replaceChildren(...Array.from(sel.options,opt=>{const b=document.createElement('button');b.type='button';b.textContent=opt.textContent.toLocaleUpperCase(I18N.getLang());b.dataset.value=opt.value;b.setAttribute('aria-pressed',String(opt.value===sel.value));b.onclick=()=>{sel.value=opt.value;sel.dispatchEvent(new Event('change',{bubbles:true}));for(const choice of group.children)choice.setAttribute('aria-pressed',String(choice.dataset.value===sel.value));SND.sfx('select');};return b;}));}}
function TTRCloseRaceConfig(returnToTracks=false){const mode=activeConfigMode;const panel=$('raceConfig');if(panel)panel.hidden=true;activeConfigMode=null;if(returnToTracks&&mode)TTROpenTrackSelect(mode);}
function TTROpenRaceConfig(mode){if(!TTRModeConfigs[mode])return;const chosen=TTRCircuitCatalog.find(c=>c.id===selectedTrackId);if(!TTRTrackAvailable(chosen,mode)||!chosen.scene)return;
 activeConfigMode=mode;const panel=$('raceConfig'),cfg=TTRModeConfigs[mode];if(!panel)return;
 for(const name of ['racers','difficulty','elimGoal'])$(name).value=cfg[name];$('eliminationGoalField').hidden=mode!=='elimination';
 const title=$('raceConfigTitle');title.dataset.i18n=mode==='race'?'quickRace':'elimination';I18N.apply();TTRSyncRaceChoices();
 $('raceSelectedTrack').textContent=String(chosen.index).padStart(2,'0')+' · '+chosen.name.toUpperCase();
 const copy=TTRTrackCopy[I18N.getLang()]||TTRTrackCopy.it;const start=$('raceConfigStart');start.removeAttribute('data-i18n');start.textContent=copy.launch;
 panel.hidden=false;SND.music(SND.modeTheme(mode));start.focus();SND.sfx('select');}
function TTRStartConfiguredRace(){const mode=activeConfigMode;const track=TTRCircuitCatalog.find(c=>c.id===selectedTrackId);if(!TTRModeConfigs[mode]||!TTRTrackAvailable(track,mode)||!track.scene)return;
 const cfg={};for(const name of ['racers','difficulty','elimGoal'])cfg[name]=$(name).value;TTRModeConfigs[mode]=cfg;
 try{localStorage.setItem('ttr_mode_config_v67',JSON.stringify(TTRModeConfigs));}catch(_){}
 TTRCloseRaceConfig(false);SND.unlock();openCircuitLoading(mode);}

try{selectedCar=+localStorage.getItem('ttr_selected_car')||0;}catch(e){}selectedCar=clamp(selectedCar,0,profiles.length-1);if(K.retiredCars.includes(profiles[selectedCar].id))selectedCar=0;
const initialMenu=$('screen').innerHTML;
function mainMenu(keepOnline=false){r40Clear();window.TTRR37Livery.clearRace();window.TTRR37Livery.releaseGarage();window.TTRR33Spectator?.hide();
 queueMicrotask(()=>{if(window.TTRR44Embedded?.enabled&&window.TTRR44Embedded.active()){if(!keepOnline&&$('onlineModal').hidden)onlineOpenPanel(false);}else window.TTRR24Live?.enter();});
 if(race){perfArchiveCompleted(race);const snap=perfSnapshot(race);Object.assign(perfContext,{collisionCount:snap.collisionCount,vehicleFootprints:snap.vehicleFootprints,vehicleCollisionSummary:snap.vehicleCollisionSummary,vehicleArt:snap.vehicleArt});}
 window.TTRArt70.leaveRace();
 cancelGarageLoad();
 selectedTrackId='colazione-turbo';selectCircuit(selectedTrackId);
 if(onlineSession&&!keepOnline)onlineQuit();
 ttrRaceResults.cancelMusicTimer();
 loadingToken++;$('loadingTrack').hidden=true;if(race){perfArchiveCompleted(race);perfContext.completed=!!race.finished;perfContext.serverAuthority=race.serverAuthority??null;perfContext.serverTick=race.serverTick??null;perfContext.eliminationEvents=race.elim?.events||[];perfContext.eliminationEventsDropped=race.elim?.eventsDropped||0;perfContext.bridgeEvents=race.bridgeEvents||[];perfContext.bridgeEventsDropped=race.bridgeEventsDropped||0;perfContext.runtimeFault=race.runtimeFault??null;perfContext.environmentEvents=perfEnvironmentSnapshot(race);perfRecoveries=race.recoveryHistory||[];perfRecoveryDropped=race.recoveryHistoryDropped||0;}race=null;releaseAllControls();hideEliminationUI();$('pauseOverlay').hidden=true;syncAudio();$('garageScreen').hidden=true;$('languageScreen').hidden=true;if($('careerScreen'))$('careerScreen').hidden=true;if($('careerMissionsScreen'))$('careerMissionsScreen').hidden=true;
 const oldSettings=$('retroSettings');if(oldSettings)oldSettings.remove();const oldRaceConfig=$('raceConfig');if(oldRaceConfig)oldRaceConfig.remove();const oldTrackSelect=$('trackSelect');if(oldTrackSelect)oldTrackSelect.remove();
 $('screen').innerHTML=initialMenu;$('screen').hidden=false;$('screen').style.display='flex';$('controls').style.display='none';$('hud').style.display='none';
 I18N.apply();wireMenu();window.TTRMenu44?.refresh();startMenuMusic();refreshAudioUI();if($('menuCarName'))$('menuCarName').textContent=profiles[selectedCar].name.toUpperCase();drawShowroom($('menuCar'),selectedCar,'menu');warmGarageFromMenu();void SND.preloadCues?.();
}
function showLanguage(){stopMenuMusic();$('screen').hidden=true;$('screen').style.display='none';$('garageScreen').hidden=true;$('languageScreen').hidden=false;}
// Fase 6f: wrapper di compatibilità; l'intera pittura delle vetture vive nel modulo 06f.
const {TTRShowroomStarts,TTRShowroom60}=window.TTRVehicleVisuals;
const TTRAssetCopy={it:['CARICAMENTO MODELLINO…','Asset vetture non disponibili. Riprova.','RIPROVA','INDIETRO'],en:['LOADING MODEL…','Vehicle assets unavailable. Retry.','RETRY','BACK'],es:['CARGANDO MODELO…','Recursos de vehículos no disponibles. Reintenta.','REINTENTAR','ATRÁS'],de:['MODELL WIRD GELADEN…','Fahrzeugdaten fehlen. Erneut versuchen.','ERNEUT','ZURÜCK'],fr:['CHARGEMENT DU MODÈLE…','Modèles indisponibles. Réessayer.','RÉESSAYER','RETOUR'],pt:['CARREGANDO MODELO…','Modelos indisponíveis. Tente novamente.','TENTAR','VOLTAR']};
const assetCopy=()=>TTRAssetCopy[I18N.getLang()]||TTRAssetCopy.it;
function drawShowroom(canvas,index,view='menu'){
 const id=profiles[index]?.id;if(!canvas||!id)return;const assets=window.TTRAssets;
 if(!assets?.ensureTurntable(id)&&!(view==='menu'&&assets?.has(id+'_presentation'))){assets?.requestTurntable(id);
  // RC10: the garage waits on its own light backdrop, so a car that arrives late does not flash.
  const wait=((view==='garage'&&canvas.id==='garageCanvas')||(view==='menu'&&canvas.id==='menuCar'))&&window.TTRVehicleVisuals.drawGarageWait;
  if(wait)return wait(canvas,assetCopy()[assets?.status[id+'_turntable']==='failed'?1:0]);
  const ctx=canvas.getContext('2d',{alpha:false});if(!ctx)return;ctx.setTransform(1,0,0,1,0,0);ctx.fillStyle='#24265f';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.fillStyle='#fff1aa';ctx.font='bold '+Math.max(12,Math.round(canvas.height*.055))+'px system-ui';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(assetCopy()[assets?.status[id+'_turntable']==='failed'?1:0],canvas.width/2,canvas.height/2);return;}
 return window.TTRVehicleVisuals.drawShowroom(canvas,index,view,clock,garageRotationOrigin,profiles);
}
// Gate showroom entry and selection on the real decoded atlas. Keep old preview until ready.
let garageLoadToken=0,garageWarmToken=0,garagePendingPack=null;
const garageLoadCopy={it:['PREPARAZIONE GARAGE…','PREPARAZIONE PACK','BASE','RIPROVA'],en:['PREPARING GARAGE…','PREPARING PACK','BASE','RETRY'],es:['PREPARANDO GARAJE…','PREPARANDO PACK','BASE','REINTENTAR'],de:['GARAGE WIRD VORBEREITET…','PACK WIRD GELADEN','BASIS','ERNEUT'],fr:['PRÉPARATION DU GARAGE…','PRÉPARATION DU PACK','BASE','RÉESSAYER'],pt:['PREPARANDO GARAGEM…','PREPARANDO PACK','BASE','TENTAR NOVAMENTE']};
// The garage approved for R39: twenty cars in the order they are earned. Aero R and Roccia SUV are not here any more, their numbers stay for old races.
const TTR_GARAGE=Object.freeze([['scatto','tuono','polvere','turbovan'],['metrocab','titan','brezza','campanella'],['lampo','martello','retrosprint','interceptor'],['enduro','volt','hotflash','cava'],['tempesta','apex','behemoth','neon']].map(Object.freeze));
const garageRows=TTR_GARAGE.map(row=>row.map(id=>profiles.findIndex(p=>p.id===id)));
function garagePacks(){return garageRows;}
const garagePackTitles=Object.freeze({it:['INIZIALI','ROOKIE','PRO','MASTER','SPECIALI'],en:['STARTERS','ROOKIE','PRO','MASTER','SPECIALS'],es:['INICIALES','ROOKIE','PRO','MASTER','ESPECIALES'],
 de:['STARTER','ROOKIE','PRO','MASTER','SPEZIAL'],fr:['DÉPART','ROOKIE','PRO','MASTER','SPÉCIALES'],pt:['INICIAIS','ROOKIE','PRO','MASTER','ESPECIAIS']});
const garagePackName=i=>(garagePackTitles[I18N.getLang?.()]||garagePackTitles.it)[i]||'PACK '+(i+1);
// Five compact, monochrome SVG emblems. They follow the selected tab's text colour.
const garagePackIcons=Object.freeze([
 '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2.6"/><path d="M3.5 9h6m5 0h6M10.5 14.2 9 20m4.5-5.8L15 20"/>',
 '<path d="M3 18a9 9 0 1 1 18 0M6 15l-1-1m4-6-1-1m7 1 1-1m3 7 1-1M12 16l4-5"/><circle cx="12" cy="16" r="1.4"/>',
 '<path d="M12 3 20 6v6c0 4.5-3.5 7-8 9-4.5-2-8-4.5-8-9V6l8-3Z M8 12h8m-4-4v8"/>',
 '<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9L12 3Z"/>',
 '<path d="M13 3c1 5-4 5.5-4 9 0 1.8 1.3 2.5 2.3 2.8-.7-3 2-3.6 3.1-5.8 3.1 2.5 5 4.2 5 7a7.4 7.4 0 0 1-14.8 0C4.6 10.5 10.5 8 13 3Z"/>'
]);
function decorateGaragePackButton(button,i){const ns='http://www.w3.org/2000/svg';const svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('fill','none');svg.setAttribute('stroke','currentColor');svg.setAttribute('stroke-width','2');svg.setAttribute('stroke-linecap','round');svg.setAttribute('stroke-linejoin','round');svg.setAttribute('aria-hidden','true');svg.setAttribute('focusable','false');svg.innerHTML=garagePackIcons[i]||garagePackIcons[0];const label=document.createElement('span');label.textContent=garagePackName(i);button.append(svg,label);}

function garagePackOf(index){return Math.max(0,garagePacks().findIndex(pack=>pack.includes(index)));}
function garagePackIds(pack){return (garagePacks()[pack]||[]).map(i=>profiles[i].id);}
function garageAllIds(){return garagePacks().flatMap((_,i)=>garagePackIds(i));}
function garageAdjacent(pack){const n=garagePacks().length;return [...new Set([pack,(pack+n-1)%n,(pack+1)%n])];}
function garageKeep(pack){return [...new Set([...garagePackIds(pack),profiles[selectedCar]?.id].filter(Boolean))];}
function pruneGarageIfIdle(){if(garagePendingPack===null&&$('garageScreen').hidden)window.TTRAssets.releaseShowroom();}
function cancelGarageLoad(){SND.fadeMusic?.(1);garageLoadToken++;garageWarmToken++;garagePendingPack=null;const overlay=$('ttrGarageLoading');if(overlay)overlay.hidden=true;const status=$('ttrGaragePackStatus');if(status)status.textContent='';}
function garagePaint(){return new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));}
function prefetchGaragePacks(pack){
 const a=window.TTRAssets;if(!a||race||$('garageScreen').hidden||garagePendingPack!==null)return;
 const ids=garagePackIds(pack);a.retainLowGarageAtlases?.(garageKeep(pack));if(!ttrWarmAllowed()||a.isGarageReady(ids))return;
 // Sequential, current pack only. Race preparation invalidates the loader epoch.
 void a.ensureGaragePack(ids,undefined,garageKeep(pack)).catch(()=>{});
}
function refreshGaragePacks(){const packs=garagePacks(),active=garagePackOf(garagePreview),copy=garageLoadCopy[I18N.getLang()]||garageLoadCopy.it,nav=$('ttrGaragePacks');if(!nav)return;
 nav.replaceChildren();packs.forEach((pack,i)=>{const b=document.createElement('button');b.type='button';b.className='ttr-pack-button'+(i===active?' active':'');decorateGaragePackButton(b,i);b.title=garagePackName(i);b.setAttribute('aria-label',garagePackName(i)+' · '+pack.map(j=>profiles[j].name).join(', '));b.setAttribute('aria-pressed',String(i===active));b.onclick=()=>{if(i===active){if(garagePendingPack!==null){cancelGarageLoad();refreshGaragePacks();prefetchGaragePacks(active);}return;}loadGarageModel(pack[0]);};nav.appendChild(b);});
 $('ttrGaragePackLabel').textContent=garagePackName(active);
}
async function loadGarageModel(index,enter=false){
 const assets=window.TTRAssets,id=profiles[index]?.id,overlay=$('ttrGarageLoading');if(!id||!overlay||!assets)return;
 if(!enter&&$('garageScreen').hidden)return;if(enter&&$('screen').hidden)return;
 const pack=garagePackOf(index),ids=[id],token=++garageLoadToken;garageWarmToken++;garagePendingPack=pack;
 const oldId=enter?null:profiles[garagePreview]?.id;assets.retainLowGarageAtlases?.([...garageKeep(pack),oldId].filter(Boolean));const copy=garageLoadCopy[I18N.getLang()]||garageLoadCopy.it,status=$('ttrGaragePackStatus');
 const current=()=>token===garageLoadToken&&(enter?!$('screen').hidden||!$('garageScreen').hidden:!$('garageScreen').hidden);
 const commit=()=>{if(!current()||!assets.isGarageReady(ids))return false;if(enter){SND.music('garage');SND.fadeMusic?.(1);$('screen').hidden=true;$('screen').style.display='none';$('garageScreen').hidden=false;}assets.upgradeShowroom?.(id);garagePendingPack=null;status.textContent='';garagePreview=index;garageRotationOrigin=clock;refreshGarage();ping(enter?650:640,.08,.09);return true;};
 if(!enter&&assets.isGarageReady(ids)){if(commit()){overlay.hidden=true;prefetchGaragePacks(pack);}return;}
 const retry=$('ttrGarageRetry'),cancel=$('ttrGarageCancel');
 overlay.hidden=false;overlay.dataset.failed='false';overlay.querySelector('.ttr-garage-load-bar>i').style.width='0%';$('ttrGarageLoadingTitle').textContent=copy[0];$('ttrGarageLoadingStatus').textContent=assetCopy()[0];retry.hidden=true;retry.textContent=assetCopy()[2];cancel.textContent=assetCopy()[3];cancel.onclick=()=>{cancelGarageLoad();if(enter)assets.releaseShowroom();else {const previous=garagePackOf(garagePreview);assets.trimGarageAtlases(garageKeep(previous));prefetchGaragePacks(previous);}};
 const started=performance.now();
 const delay=ms=>new Promise(resolve=>setTimeout(resolve,ms));
 const bounded=(promise,ms,fallback)=>{let timer;return Promise.race([promise,new Promise(resolve=>{timer=setTimeout(()=>resolve(fallback),ms);})]).finally(()=>clearTimeout(timer));};
 const audioReady=enter?bounded(Promise.resolve(SND.preloadTheme?.('garage',current)).catch(()=>null),1000,null):Promise.resolve();
 if(enter)SND.fadeMusic?.(0);
 try{await garagePaint();if(!current())return;
   const progress=(done,total)=>{if(current()){const bar=overlay.querySelector('.ttr-garage-load-bar>i');if(bar)bar.style.width=(done/total*100)+'%';$('ttrGarageLoadingStatus').textContent=`${done}/${total} · ${Math.round(done/total*100)}%`;}};
   const modelReady=assets.isGarageReady(ids)?Promise.resolve(true):assets.ensureGaragePack(ids,progress,[...garageKeep(pack),oldId].filter(Boolean));
   if(assets.isGarageReady(ids))progress(1,1);
   const ok=await bounded(modelReady,8000,false);if(!current())return;
   if(enter){await Promise.all([audioReady,delay(Math.max(0,650-(performance.now()-started)))]);if(!current())return;}
   if(!ok||!assets.isGarageReady(ids))throw new Error('Selected showroom not ready');
   if(!commit())return;await garagePaint();if(token!==garageLoadToken)return;overlay.hidden=true;prefetchGaragePacks(pack);
 }catch(err){if(!current())return;SND.fadeMusic?.(1);garagePendingPack=null;overlay.dataset.failed='true';$('ttrGarageLoadingStatus').textContent=assetCopy()[1];retry.hidden=false;retry.onclick=()=>loadGarageModel(index,enter);}
}
function ttrWarmAllowed(){
 if(window.TTR_PAGELESS||document.hidden||navigator.onLine===false||navigator.connection?.saveData||['slow-2g','2g'].includes(navigator.connection?.effectiveType))return false;
 try{if(parent!==window&&parent.TTRR33Offline?.preloadAllowed)return parent.TTRR33Offline.preloadAllowed();return localStorage.getItem('ttr_smart_preload_v1')!=='off';}catch(_){return true;}
}
let r17GarageWarm=null;

function warmGarageFromMenu(startup=false){
 const id=profiles[selectedCar]?.id,a=window.TTRAssets;
 if(!id||!a||race||(!startup&&$('screen').hidden)||!$('garageScreen').hidden||!$('loadingTrack').hidden)return Promise.resolve(false);
 SND.preloadStartup?.();
 // The selected menu poster is the only critical image. Low-res rotations of this
 // car alone are optional; the remaining atlas files stay on disk, not decoded RAM.
 if(r17GarageWarm?.key===id)return r17GarageWarm.promise;
 const job={key:id,promise:null};r17GarageWarm=job;
 job.promise=Promise.resolve(a.ensureMenuPoster(id)).catch(()=>false).finally(()=>{if(r17GarageWarm===job)r17GarageWarm=null;});
 if(ttrWarmAllowed()){
  a.retainLowGarageAtlases([id]);
  if(!a.isGarageReady([id]))a.requestTurntable(id);
 }
 return job.promise;
}
function showGarage(){return loadGarageModel(selectedCar,true);}
window.TTRVehicleDesignStats=Object.freeze({...{"scatto":[6,7,7,7,5,7],"tuono":[7,8,5,6,8,6],"polvere":[6,7,8,8,6,7],"lampo":[8,7,8,7,4,5],"aero":[9,8,7,8,4,5],"enduro":[8,7,9,9,3,6],"brezza":[7,8,10,8,2,5],"volt":[9,10,6,7,4,5],"roccia":[6,6,5,7,9,9],"martello":[6,7,5,6,10,7],"turbovan":[6,7,6,7,8,7],"titan":[5,6,6,9,9,8],"hotflash":[8,10,5,5,7,5],"metrocab":[6,7,7,7,6,7],"interceptor":[7,8,7,7,8,6],"retrosprint":[7,6,8,8,5,6],"apex":[10,9,10,9,2,3],"tempesta":[8,9,9,7,5,5],"neon":[10,10,4,5,3,3],"behemoth":[5,6,3,5,10,10],"campanella":[5,5,4,6,9,7],"cava":[4,5,3,6,10,9]},...(window.TTRR18PrivatePage===true?K.TTR_BALANCE_R10:{})});
function refreshGarage(){if(typeof window.TTRUpdateGarageCollectionCount==='function')window.TTRUpdateGarageCollectionCount();const p=profiles[garagePreview];$('garageName').textContent=p.name;
 $('garageDesc').textContent=t(p.id+'Desc');
 // Six historical design indicators recovered from original project conversations; no gameplay physics changed.
 const garageDesignStats=window.TTRVehicleDesignStats;
 const garageDesignSource='Scheda numerica storica recuperata · revisioni successive da verificare';
 const garageLabels=['Velocità','Accelerazione','Sterzo','Grip','Impatto','Stabilità'];
 const stats=garageLabels.map((label,i)=>[label,garageDesignStats[p.id]?.[i]??0]);
 $('garageBars').setAttribute('aria-label',garageDesignSource); $('garageBars').innerHTML=stats.map(([label,raw])=>{const value=Math.max(0,Math.min(10,Number(raw)||0));return `<div class="garage-stats"><span class="garage-stat-label">${label}</span><div class="rail" role="meter" aria-label="${label}" aria-valuemin="0" aria-valuemax="10" aria-valuenow="${value}">${Array.from({length:10},(_,i)=>`<i class="${i<value?'filled':''}"></i>`).join('')}</div><b class="garage-stat-value">${value}/10</b></div>`}).join('');
 refreshGaragePacks();const list=$('garageChoices'),pack=garagePackOf(garagePreview),indices=garagePacks()[pack],listKey=indices.map(i=>profiles[i].id).join(',')+'|'+selectedCar;
 if(list.dataset.rosterKey!==listKey){list.dataset.rosterKey=listKey;
 $('garageChoices').innerHTML=indices.map(i=>{const q=profiles[i];return `<button class="car-choice ${i===garagePreview?'active':''}" data-car="${i}"><img class="car-choice-preview" data-image="${q.id}" alt="" aria-hidden="true"><span class="car-choice-info"><b>${String((window.TTRVehicleRoster||[]).find(v=>v.id===q.id)?.index??(i+1)).padStart(2,'0')} · ${q.name}</b><small>${q.id===profiles[selectedCar].id?t('selected'):['HOT HATCH','V8','BUGGY','SPORT','SUPERCAR · TEST','ENDURANCE · TEST','ROADSTER · TEST','ELETTRICA · TEST','HYPER EV · TEST','SUV · TEST','PICKUP · TEST','VAN · TEST','4X4 · TEST','HOT ROD · TEST','TAXI · TEST','POLIZIA · TEST','CLASSICA · TEST','MONOPOSTO · TEST','RALLY · TEST','MONSTER · TEST','SCUOLABUS · TEST','DUMPER · TEST'][i]}</small></span></button>`;}).join('');
 document.querySelectorAll('.car-choice-preview').forEach(el=>{const car=el.dataset.image.replace('_showroom','');const pic=window.TTRAssets?.images[car+'_showroom']||window.TTRAssets?.images[car];const thumb=window.TTRVehicleThumbnail?.(car);if(thumb)el.src=thumb;else if(pic?.src)el.src=pic.src;});
 list.querySelectorAll('[data-car]').forEach(el=>el.onclick=()=>loadGarageModel(+el.dataset.car));
 }
 list.querySelectorAll('[data-car]').forEach(el=>el.classList.toggle('active',+el.dataset.car===garagePreview));
 const artCard=$('garageCanon');if(artCard){
   const pic=profiles[garagePreview].id+'_concept_views';
   const asset=window.TTRAssets?.images[pic];
   if(asset?.src)artCard.src=asset.src;
   artCard.alt='Viste ortogonali del concept ufficiale: '+profiles[garagePreview].name;
   artCard.title='Concept ufficiale: frontale, laterale, retro e dall’alto';
   artCard.hidden=true; // Reference sheet stays in the source archive only; showroom never shows cropped poster.
 }
 drawShowroom($('garageCanvas'),garagePreview,'garage');
}
function wireMenu(){
 const full=$('ttrFullscreen'),root=document.documentElement;if(full&&document.fullscreenEnabled&&typeof root.requestFullscreen==='function'){full.hidden=false;const syncFull=()=>{full.setAttribute('aria-pressed',String(!!document.fullscreenElement));};document.onfullscreenchange=syncFull;full.onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await root.requestFullscreen();}catch(e){console.warn('Fullscreen unavailable',e);}syncFull();};}
 // 14.15: tolerate a cached pre-14.14 HTML shell; manual acceleration is no longer supported.
 const obsoleteAuto=$('auto');if(obsoleteAuto){const label=obsoleteAuto.closest('label');if(label)label.remove();else obsoleteAuto.remove();}
 document.documentElement.dataset.ttrJsBuild='R45-RC35-BALANCE-R10-QA';
 const buildLabel=$('ttrBuildLabel');if(buildLabel)buildLabel.textContent=(document.querySelector('meta[name="ttr-build"]')?.content||'R45').replace('-',' · ')+' · ONLINE';
 // A transformed menu creates a non-viewport containing block for fixed dialogs.
 // Move Options to document.body, so the overlay is genuinely viewport-sized on iPhone.
 const settingsDialog=$('retroSettings');if(settingsDialog&&settingsDialog.parentNode!==document.body)document.body.appendChild(settingsDialog);const configDialog=$('raceConfig');if(configDialog&&configDialog.parentNode!==document.body)document.body.appendChild(configDialog);const trackDialog=$('trackSelect');if(trackDialog&&trackDialog.parentNode!==document.body)document.body.appendChild(trackDialog);
 const r=$('raceBtn'),trial=$('trialBtn'),garage=$('garageBtn'),mute=$('menuMute');
 const careerBtn=$('careerBtn');if(careerBtn)careerBtn.onclick=()=>{SND.unlock();window.TTRCareer?.open();};
  if(r)r.onclick=()=>{SND.unlock();TTROpenTrackSelect('race')};if(trial)trial.onclick=()=>{SND.unlock();TTROpenTrackSelect('trial');};const onlineBtn=$('onlineBtn');if(onlineBtn)onlineBtn.onclick=()=>{SND.unlock();onlineOpenPanel();};const eliminationBtn=$('eliminationBtn');if(eliminationBtn)eliminationBtn.onclick=()=>{SND.unlock();TTROpenTrackSelect('elimination')};
 if(garage)garage.onclick=()=>{SND.unlock();showGarage();};
 if($('raceConfigStart'))$('raceConfigStart').onclick=TTRStartConfiguredRace;for(const id of ['raceConfigCancel','raceConfigClose'])if($(id))$(id).onclick=()=>TTRCloseRaceConfig(true);if(configDialog){configDialog.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();TTRCloseRaceConfig(true);}});configDialog.addEventListener('click',e=>{if(e.target===configDialog)TTRCloseRaceConfig(true);});}
  if($('trackSelectNext'))$('trackSelectNext').onclick=TTRAdvanceTrackSelect;for(const id of ['trackSelectClose','trackSelectBack'])if($(id))$(id).onclick=()=>{const mode=activeTrackMode;TTRCloseTrackSelect();if(mode==='career')$('careerPlay')?.focus();else $('screen').querySelector(mode==='elimination'?'#eliminationBtn':mode==='trial'?'#trialBtn':'#raceBtn')?.focus();};if(trackDialog){trackDialog.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();TTRCloseTrackSelect();}});trackDialog.addEventListener('click',e=>{if(e.target===trackDialog)TTRCloseTrackSelect();});}
  const setting=$('settingsBtn');if(setting)setting.onclick=()=>{const panel=$('retroSettings');panel.open=true;const selector=$('settingsLanguage');if(selector)selector.value=I18N.getLang();SND.sfx('select');};
  const settingsLanguage=$('settingsLanguage');if(settingsLanguage){settingsLanguage.value=I18N.getLang();settingsLanguage.onchange=()=>{I18N.setLang(settingsLanguage.value);refreshAudioUI();window.TTRMenu44?.refresh();};}
  // In-game settings dialogs: keep the original controls as data, never invoke native pickers.
  const settingsCopy={it:['LINGUA','CANCELLARE TUTTI I REPORT SALVATI?','CANCELLA','ANNULLA'],en:['LANGUAGE','DELETE ALL SAVED REPORTS?','DELETE','CANCEL'],es:['IDIOMA','¿BORRAR TODOS LOS INFORMES?','BORRAR','CANCELAR'],de:['SPRACHE','ALLE BERICHTE LÖSCHEN?','LÖSCHEN','ABBRECHEN'],fr:['LANGUE','SUPPRIMER TOUS LES RAPPORTS ?','SUPPRIMER','ANNULER'],pt:['IDIOMA','APAGAR TODOS OS RELATÓRIOS?','APAGAR','CANCELAR']};
  const copySettings=()=>settingsCopy[I18N.getLang()]||settingsCopy.it;
  const settingsGraphics={it:'QUALITÀ GRAFICA',en:'GRAPHICS QUALITY',es:'CALIDAD GRÁFICA',de:'GRAFIKQUALITÄT',fr:'QUALITÉ GRAPHIQUE',pt:'QUALIDADE GRÁFICA'};
  const graphicsOptions={it:['Automatica','Elevata','Bilanciata','Risparmio energetico'],en:['Automatic','High','Balanced','Power saving'],es:['Automática','Alta','Equilibrada','Ahorro de energía'],de:['Automatisch','Hoch','Ausgewogen','Energiesparen'],fr:['Automatique','Élevée','Équilibrée','Économie d’énergie'],pt:['Automática','Alta','Equilibrada','Poupança de energia']};
  const flagPaths={it:'<path fill="#219653" d="M2 2H16V28H2z"/><path fill="#f7f5ea" d="M16 2H30V28H16z"/><path fill="#dd4247" d="M30 2H44V28H30z"/>',fr:'<path fill="#2859a9" d="M2 2H16V28H2z"/><path fill="#f7f5ea" d="M16 2H30V28H16z"/><path fill="#dd4247" d="M30 2H44V28H30z"/>',de:'<path fill="#20232b" d="M2 2H44V11H2z"/><path fill="#db4243" d="M2 11H44V20H2z"/><path fill="#f5c644" d="M2 20H44V28H2z"/>',es:'<path fill="#cf343d" d="M2 2H44V28H2z"/><path fill="#ffcb48" d="M2 9H44V21H2z"/><path fill="#b3403a" d="M12 12H17V18H12z"/>',pt:'<path fill="#dc4244" d="M2 2H44V28H2z"/><path fill="#218d50" d="M2 2H19V28H2z"/><circle cx="19" cy="15" r="6" fill="#ffcf4c"/><path fill="#f7f5ea" stroke="#b13d3e" d="M17 11H21V18H17z"/>',en:'<path fill="#234478" d="M2 2H44V28H2z"/><path stroke="#fff" stroke-width="6" d="M2 2L44 28M44 2L2 28"/><path stroke="#d93e44" stroke-width="2" d="M2 2L44 28M44 2L2 28"/><path stroke="#fff" stroke-width="9" d="M23 2V28M2 15H44"/><path stroke="#d93e44" stroke-width="5" d="M23 2V28M2 15H44"/>'};
  function flagIcon(lang){const img=document.createElement('img');img.className='ttr-lang-flag';img.alt='';img.setAttribute('aria-hidden','true');img.src='data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 46 30"><defs><clipPath id="f"><rect x="2" y="2" width="42" height="26" rx="4"/></clipPath></defs><g clip-path="url(#f)">${flagPaths[lang]||''}<path d="M4 5H42" stroke="#fff" opacity=".28" stroke-width="2"/></g><rect x="2" y="2" width="42" height="26" rx="4" fill="none" stroke="#101839" stroke-width="2.5"/></svg>`);return img;}
  function ttrSettingsChoice(title,choices,trigger,{confirm=false}={}){
    const layer=document.createElement('div');layer.className='ttr-settings-choice-layer';layer.setAttribute('role','dialog');layer.setAttribute('aria-modal','true');layer.setAttribute('aria-label',title);
    const box=document.createElement('div');box.className='ttr-settings-choice-box'+(confirm?' is-confirm':'');const h=document.createElement('h3');h.textContent=title;box.append(h);const grid=document.createElement('div');grid.className='ttr-settings-choice-grid';box.append(grid);layer.append(box);
    const close=()=>{layer.remove();trigger?.focus();};
    const makeButton=(choice,parent)=>{const btn=document.createElement('button');btn.type='button';btn.className='mini-btn'+(choice.danger?' ttr-choice-danger':'');if(choice.flag)btn.append(flagIcon(choice.flag));const label=document.createElement('span');label.className='ttr-choice-label';label.textContent=choice.label;btn.append(label);if(choice.selected!==undefined){btn.setAttribute('aria-pressed',String(choice.selected));if(choice.selected){const mark=document.createElement('span');mark.className='ttr-choice-selected';mark.textContent='✓';mark.setAttribute('aria-hidden','true');btn.append(mark);}}btn.onclick=()=>{close();choice.run?.();SND.sfx('select');};parent.append(btn);return btn;};
    if(!confirm){const cross=makeButton({label:'✕'},box);cross.classList.add('ttr-choice-close');cross.setAttribute('aria-label',copySettings()[3]);}
    for(const choice of confirm?[{label:copySettings()[3]},...choices]:choices)makeButton(choice,grid);
    layer.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();e.stopPropagation();close();}else if(e.key==='Tab'){const buttons=[...box.querySelectorAll('button')],i=buttons.indexOf(document.activeElement);e.preventDefault();buttons[(i+(e.shiftKey?-1:1)+buttons.length)%buttons.length].focus();}});
    layer.addEventListener('click',e=>{if(e.target===layer)close();});settingsDialog.append(layer);(grid.querySelector('[aria-pressed=true]')||grid.querySelector('button')).focus();
  }
  if(settingsLanguage){const langButton=document.createElement('button');langButton.type='button';langButton.id='ttrSettingsLanguageButton';langButton.className='mini-btn';langButton.setAttribute('aria-haspopup','dialog');settingsLanguage.replaceWith(langButton);const syncLang=()=>{langButton.replaceChildren(flagIcon(I18N.getLang()),document.createTextNode(settingsLanguage.selectedOptions[0]?.textContent||I18N.getLang()));};syncLang();langButton.onclick=()=>ttrSettingsChoice(copySettings()[0],[...settingsLanguage.options].map(opt=>({label:opt.textContent,flag:opt.value,selected:opt.value===I18N.getLang(),run:()=>{settingsLanguage.value=opt.value;settingsLanguage.onchange();syncLang();$('ttrQuality')?.dispatchEvent(new Event('ttr:language'));}})),langButton);}

  if(settingsDialog){settingsDialog.addEventListener('keydown',event=>{if(event.key==='Escape'){event.preventDefault();settingsDialog.open=false;setting?.focus();}});settingsDialog.addEventListener('click',event=>{if(event.target===settingsDialog){settingsDialog.open=false;setting?.focus();}});}
 if(settingsDialog&&!$('ttrQuality')){const row=document.createElement('div');row.className='ttr-quality-row';row.innerHTML='<div class="ttr-diagnostic-controls"><label class="ttr-quality-select"><span>GRAFICA</span><select id="ttrQuality" aria-label="Grafica"><option value="auto">Automatica</option><option value="high">Elevata</option><option value="balanced">Bilanciata</option><option value="low">Risparmio energetico</option></select></label><label class="ttr-diagnostic-toggle"><input id="ttrPerfToggle" type="checkbox"><span>Diagnostica</span></label><small id="ttrPerfHistoryStatus" aria-live="polite"></small></div><div class="ttr-diagnostic-actions"><button type="button" class="mini-btn" id="ttrPerfCopy">Copia report</button><button type="button" class="mini-btn" id="ttrPerfExport">Esporta tutte le gare</button><button type="button" class="mini-btn" id="ttrPerfAnomalies">Copia solo anomalie</button><button type="button" class="mini-btn" id="ttrPerfHistoryClear">Cancella storico</button></div>';settingsDialog.querySelector('.v11-settings-card').append(row);window.TTRDiagnosticAuto?.registerLocalControls(row);$('ttrQuality').value=qualityMode;$('ttrPerfToggle').checked=perfEnabled;$('ttrQuality').onchange=()=>{qualityMode=$('ttrQuality').value;try{localStorage.setItem('ttr_quality',qualityMode);}catch(_){}};$('ttrPerfToggle').onchange=()=>{perfEnabled=$('ttrPerfToggle').checked;try{localStorage.setItem('ttr_perf',perfEnabled?'1':'0');}catch(_){}};$('ttrPerfExport').onclick=perfExportJSON;$('ttrPerfHistoryClear').onclick=()=>ttrSettingsChoice(copySettings()[1],[{label:copySettings()[2],danger:true,run:()=>{perfHistory.clear();refreshPerfHistoryUI();}}],$('ttrPerfHistoryClear'),{confirm:true});refreshPerfHistoryUI();$('ttrPerfAnomalies').onclick=perfCopyAnomalies;$('ttrPerfCopy').onclick=async()=>{const report=JSON.stringify(perfSnapshot(),null,2);try{await navigator.clipboard.writeText(report);$('ttrPerfCopy').textContent='Copiato';}catch(_){window.prompt('Copia diagnostica',report);}};}
 const qualitySelect=$('ttrQuality');if(qualitySelect?.tagName==='SELECT'){
   const qualityButton=document.createElement('button');qualityButton.type='button';qualityButton.id='ttrQuality';qualityButton.setAttribute('aria-haspopup','dialog');qualitySelect.replaceWith(qualityButton);
   const opts=[...qualitySelect.options],labels=()=>graphicsOptions[I18N.getLang()]||graphicsOptions.it;
   const qualityValue=document.createElement('span');qualityValue.className='ttr-quality-value';qualityButton.append(qualityValue);const fitQuality=()=>{const available=qualityButton.clientWidth-24;if(available>0)qualityValue.style.setProperty('--quality-fit',Math.min(1,available/Math.max(1,qualityValue.scrollWidth)));};const syncQuality=()=>{qualityValue.textContent=(labels()[opts.findIndex(o=>o.value===qualityMode)]||qualityMode).toLocaleUpperCase(I18N.getLang());fitQuality();};syncQuality();qualityButton.addEventListener('ttr:language',syncQuality);if(typeof ResizeObserver==='function'){const observer=new ResizeObserver(fitQuality);observer.observe(qualityButton);}else window.addEventListener('resize',fitQuality);
   qualityButton.onclick=()=>ttrSettingsChoice(settingsGraphics[I18N.getLang()]||settingsGraphics.it,opts.map((o,i)=>({label:labels()[i].toLocaleUpperCase(I18N.getLang()),selected:o.value===qualityMode,run:()=>{qualityMode=o.value;try{localStorage.setItem('ttr_quality',qualityMode);}catch(_){}syncQuality();}})),qualityButton);
 }
 // Vehicle marker preference retired; distinct vehicle colors remain unchanged.
 if(settingsDialog&&matchMedia('(any-pointer:fine)').matches&&!$('ttrKeyboardSettings')){const row=document.createElement('div');row.className='ttr-keyboard-footer';const b=document.createElement('button');b.id='ttrKeyboardSettings';b.type='button';b.className='ttr-settings-text-action';b.textContent='COMANDI TASTIERA';b.setAttribute('aria-haspopup','dialog');b.onclick=openKeyboardPanel;row.append(b);settingsDialog.querySelector('.v11-settings-card').append(row);}
/* RC39 FIX11: mount from original settings initialization; preserve original controls. */
(()=>{'use strict';const d=document,$=id=>d.getElementById(id);
const words={it:['IMPOSTAZIONI','LINGUA','GRAFICA','PREFERENZE','AUDIO','DIAGNOSTICA','ATTIVA','DISATTIVA','COMANDI TASTIERA','Chiudi'],en:['SETTINGS','LANGUAGE','GRAPHICS','PREFERENCES','AUDIO','DIAGNOSTICS','ON','OFF','KEYBOARD CONTROLS','Close'],es:['AJUSTES','IDIOMA','GRÁFICOS','PREFERENCIAS','AUDIO','DIAGNÓSTICO','ACTIVO','INACTIVO','CONTROLES DE TECLADO','Cerrar'],de:['EINSTELLUNGEN','SPRACHE','GRAFIK','OPTIONEN','AUDIO','DIAGNOSE','AKTIV','INAKTIV','TASTATURSTEUERUNG','Schließen'],fr:['PARAMÈTRES','LANGUE','GRAPHISMES','PRÉFÉRENCES','AUDIO','DIAGNOSTIC','ACTIF','INACTIF','COMMANDES CLAVIER','Fermer'],pt:['DEFINIÇÕES','IDIOMA','GRÁFICOS','PREFERÊNCIAS','ÁUDIO','DIAGNÓSTICO','ATIVO','INATIVO','CONTROLOS DO TECLADO','Fechar']};
const actions={it:['COPIA REPORT','ESPORTA TUTTE LE GARE','COPIA SOLO ANOMALIE','CANCELLA STORICO'],en:['COPY REPORT','EXPORT ALL RACES','COPY ANOMALIES ONLY','CLEAR HISTORY'],es:['COPIAR INFORME','EXPORTAR TODAS LAS CARRERAS','COPIAR SOLO ANOMALÍAS','BORRAR HISTORIAL'],de:['BERICHT KOPIEREN','ALLE RENNEN EXPORTIEREN','NUR ANOMALIEN KOPIEREN','VERLAUF LÖSCHEN'],fr:['COPIER LE RAPPORT','EXPORTER TOUTES LES COURSES','COPIER LES ANOMALIES','EFFACER L’HISTORIQUE'],pt:['COPIAR RELATÓRIO','EXPORTAR TODAS AS CORRIDAS','COPIAR SÓ ANOMALIAS','LIMPAR HISTÓRICO']};
const lang=()=>window.TTRI18N?.getLang?.()||'it',w=()=>words[lang()]||words.it;
function el(tag,cls){const n=d.createElement(tag);n.className=cls;return n;}
function mount(){const dialog=$('retroSettings'),card=dialog?.querySelector('.v11-settings-card'),langButton=$('ttrSettingsLanguageButton'),quality=$('ttrQuality'),mute=$('menuMute'),toggle=$('ttrPerfToggle');
if(card?.dataset.rc39Settings8)return true;
const required={card,langButton,quality,mute,toggle};const missing=Object.entries(required).filter(([,n])=>!n).map(([k])=>k);if(quality&&quality.tagName!=='BUTTON')missing.push('qualityButton');
if(missing.length){window.TTRSettingsMount11={ok:false,missing};return false;}
const head=card.querySelector('.v11-settings-head'),title=head?.querySelector('b'),cross=$('closeSettings'),common=card.querySelector('.ttr-v66-settings-common'),volumes=card.querySelector('.audio-settings'),row=card.querySelector('.ttr-quality-row'),prefs=$('rc39uiPreferences'),keyboard=$('ttrKeyboardSettings');
const absent=Object.entries({head,title,cross,common,volumes,row}).filter(([,n])=>!n).map(([k])=>k);if(absent.length){window.TTRSettingsMount11={ok:false,missing:absent};return false;}
// Do not depend on the exact tag or class of a wrapper created by another UI pass.
const oldLanguage=langButton.closest('.ttr-v66-language'),oldGraphics=quality.closest('.ttr-quality-select');
const language=oldLanguage||el('div','ttr-v66-language'),graphics=oldGraphics||el('div','ttr-quality-select');
if(!oldLanguage)language.append(langButton);if(!oldGraphics)graphics.append(quality);
const home=el('div','rc39s-home'),audio=el('section','rc39s-detail rc39s-audio'),diag=el('section','rc39s-detail rc39s-diagnostic');home.dataset.view='home';audio.dataset.view='audio';diag.dataset.view='diagnostic';
let view='home',last=null,locale='';const sections={home,audio,diagnostic:diag};
function choice(node,index){const box=el('div','rc39s-choice'),label=el('span','rc39s-label');label.dataset.word=index;box.append(label,node);return box;}
function launcher(id,index){const b=el('button','rc39s-launch'),label=el('span','rc39s-label'),value=el('span','rc39s-value');b.type='button';b.id=id;label.dataset.word=index;b.append(label,value);b.setAttribute('aria-haspopup','dialog');return b;}
const ab=launcher('rc39AudioSettings',4),db=launcher('rc39OnlinePreferences',3);
// Original language and graphics buttons keep their handlers and their focus-return targets.
language.querySelector('span')?.remove();graphics.querySelector(':scope > span')?.remove();
home.append(choice(language,1),choice(graphics,2),ab,db);if(prefs){prefs.classList.add('rc39s-pref');home.append(prefs);}if(keyboard){const old=keyboard.parentElement;keyboard.classList.add('rc39s-keyboard');head.insertBefore(keyboard,cross);if(old?.classList.contains('ttr-keyboard-footer'))old.remove();}
// Five full-width rows in DOM order. The optional desktop keyboard command is a separate header shortcut.
for(const box of home.querySelectorAll('.rc39s-choice')){const b=box.querySelector('button');box.addEventListener('click',e=>{if(!b||b.contains(e.target))return;e.preventDefault();b.click();});}
audio.append(common,volumes);if(window.TTRDiagnosticAuto?.mountPreferences)window.TTRDiagnosticAuto.mountPreferences(diag);else diag.append(row);card.append(home,audio,diag);card.dataset.rc39Settings8='1';
function refresh(){const t=w();for(const n of home.querySelectorAll('[data-word]')){const v=t[+n.dataset.word];if(n.textContent!==v)n.textContent=v;}const a=ab.querySelector('.rc39s-value'),b=db.querySelector('.rc39s-value');const av=(window.TTRSound?.status?.().muted??(mute.getAttribute('aria-pressed')==='false'))?'OFF':'ON',bv=toggle.checked?t[6]:t[7];if(a.textContent!==av)a.textContent=av;if(b.textContent!==bv)b.textContent=bv;if(prefs&&prefs.textContent!==t[3])prefs.textContent=t[3];if(keyboard&&keyboard.textContent!==t[8])keyboard.textContent=t[8];if(locale!==lang()){locale=lang();const label=toggle.closest('label')?.querySelector('span');if(label)label.textContent=t[5];['ttrPerfCopy','ttrPerfExport','ttrPerfAnomalies','ttrPerfHistoryClear'].forEach((id,i)=>{const n=$(id);if(n)n.textContent=(actions[locale]||actions.it)[i];});}const name=t[view==='audio'?4:view==='diagnostic'?3:0];if(title.textContent!==name)title.textContent=name;cross.setAttribute('aria-label',t[9]);}
function show(v,focus=true){view=v;for(const [k,n] of Object.entries(sections))n.hidden=k!==v;card.dataset.settingsView=v;if(keyboard)keyboard.hidden=v!=='home';refresh();if(focus)(v==='home'?last||cross:cross).focus({preventScroll:true});}
ab.onclick=()=>{last=ab;show('audio');};db.onclick=()=>{last=db;show('diagnostic');};
// The existing X closes Settings from home; from a child it returns to home. Existing
// language/graphics/clear-history choice dialogs keep their own Escape handling.
dialog.addEventListener('click',e=>{if(view!=='home'&&e.target.closest?.('#closeSettings')){e.preventDefault();e.stopImmediatePropagation();show('home');}},true);
dialog.addEventListener('keydown',e=>{if(e.key==='Escape'&&view!=='home'&&!dialog.querySelector('.ttr-settings-choice-layer')){e.preventDefault();e.stopImmediatePropagation();show('home');}},true);
new MutationObserver(()=>{if(!dialog.open){last=null;show('home',false);}else refresh();}).observe(dialog,{attributes:true,attributeFilter:['open']});
new MutationObserver(refresh).observe(langButton,{childList:true,subtree:true,characterData:true});new MutationObserver(refresh).observe(mute,{attributes:true,attributeFilter:['aria-pressed']});toggle.addEventListener('change',refresh);mute.addEventListener('click',()=>queueMicrotask(refresh));show('home',false);window.TTRSettingsMount11={ok:true,rows:home.children.length,preferences:!!prefs,source:'settings-init'};return true;}
if(!mount())console.warn('TTR FIX11 settings mount',window.TTRSettingsMount11);
})();
 if($('closeSettings'))$('closeSettings').onclick=()=>{$('retroSettings').open=false;setting?.focus();SND.sfx('select');};
 // Vehicle selection is exclusively handled by garageSelect (no global car selector).
 const nav=[...document.querySelectorAll('.retro-option')];nav.forEach((el,i)=>{
   const move=()=>{if(el.classList.contains('selected'))return;nav.forEach(b=>b.classList.remove('selected'));el.classList.add('selected');SND.sfx('select');};
   el.addEventListener('pointerenter',move);el.addEventListener('focus',move);
   el.addEventListener('keydown',e=>{if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();const n=(i+(e.key==='ArrowDown'?1:-1)+nav.length)%nav.length;nav[n].focus();}});
 });
 if(mute)mute.onclick=()=>{const off=SND.setMuted(!SND.status().muted);if(!off)enableSound().then(ok=>{if(ok)startMenuMusic();});else stopMenuMusic();refreshAudioUI();};
 const test=$('audioTest');if(test)test.onclick=()=>{SND.setMuted(false);enableSound().then(ok=>{if(ok){SND.sfx('pickup');startMenuMusic();}refreshAudioUI();});};
 for(const [id,key] of [['volMaster','master'],['volMusic','music'],['volEngine','engine'],['volEffects','effects']]){const el=$(id);if(!el)continue;el.value=Math.round(SND.getSettings()[key]*100);el.oninput=()=>SND.setVolume(key,+el.value/100);}
}

// v0.13.6.34 Safari-first engine start: HTMLMediaElement.play() invoked inside the actual user click.
// No autoplay, no dependency on a delayed WebAudio Promise, audio original and embedded for offline Pages.
const TTRStartupEngineSound = new Audio("data:audio/mpeg;base64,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");
TTRStartupEngineSound.preload='auto';TTRStartupEngineSound.playsInline=true;

function startMenuMusic(){if(window.TTRR44Embedded?.enabled)return;SND.fadeMusic?.(1);SND.music('menu');}
function stopMenuMusic(){SND.stopMusic();}
function bootLegacy(){I18N.apply();void warmGarageFromMenu(true);$('loadbar').style.width='100%';$('enterGame').hidden=false;const copy=$('splashLoadingCopy');if(copy)copy.hidden=true;
 $('enterGame').addEventListener('click',()=>{
   // Safari/iOS only permits a new AudioContext to start after an actual user tap.
   // Keep the original splash visible while the ignition plays; do not overlap menu music.
   $('enterGame').hidden=true;
   warmGarageFromMenu(true);
   let transitioned=false;
   const finishIntro=()=>{
     if(transitioned)return;transitioned=true;
     $('splash').hidden=true;
     if(I18N.hasSaved())mainMenu();else showLanguage();
   };
   // Call resume on the user's click AND start the embedded engine sample immediately.
   // Unlike the previous .then() chain, HTMLAudio.play() remains inside the trusted gesture.
   const soundSettings=SND.getSettings(),soundAllowed=!soundSettings.muted && soundSettings.master>.015 && (soundSettings.engine>.01||soundSettings.effects>.01);
   if(!soundAllowed){SND.unlock();window.TTRImmersive?.enterOnTap();finishIntro();return;}
   let pendingFallback=null;
   const media=TTRStartupEngineSound;
   const introTimeout=setTimeout(finishIntro,3200);
   const complete=()=>{clearTimeout(introTimeout);finishIntro();};
   try{
     media.pause();media.currentTime=0;
     // Preserve user's separate engine/effects level. iOS hardware volume remains device-controlled.
     media.volume=Math.max(.08,Math.min(1,soundSettings.master*(soundSettings.engine*.75+soundSettings.effects*.33)*1.55));
     const playback=media.play();
     // Resume WebAudio for the garage/menu after the media start, while still in the same gesture.
     const unlockPromise=SND.unlock();SND.preloadStartup?.();
     window.TTRImmersive?.enterOnTap();
     media.addEventListener('ended',complete,{once:true});
     if(playback&&typeof playback.catch==='function')playback.catch(()=>{
       // Audio file was denied or cannot decode: fall back to the original synth cue.
       clearTimeout(introTimeout);
       Promise.resolve(unlockPromise).then(ok=>{if(ok&&SND.introEngines())setTimeout(finishIntro,2050);else finishIntro();}).catch(finishIntro);
     });
   }catch(err){clearTimeout(introTimeout);const unlocked=SND.unlock();window.TTRImmersive?.enterOnTap();unlocked.then(ok=>{if(ok&&SND.introEngines())setTimeout(finishIntro,2050);else finishIntro();}).catch(finishIntro);}

 },{once:true});
 document.querySelectorAll('.language-btn').forEach(b=>b.onclick=()=>{I18N.setLang(b.dataset.lang);$('languageScreen').hidden=true;mainMenu();SND.sfx('select');});
 $('garageClose').onclick=()=>mainMenu();$('garageSelect').onclick=()=>{selectedCar=garagePreview;try{localStorage.setItem('ttr_selected_car',selectedCar)}catch(e){}SND.sfx('select');mainMenu();};
}
// R17: original audio sample, real prewarm before tap; original boot retained as fallback.
function boot(){
 if(window.TTRR44Embedded?.enabled){$('splash').hidden=true;document.documentElement.classList.remove('fix45-boot-active');mainMenu();return;}
 if(!window.TTRIntroR17||!$('r17Logo')||!$('r17Cars'))return bootLegacy();
 I18N.apply();$('loadbar').style.width='100%';$('splashLoadingCopy').hidden=true;
 const media=TTRStartupEngineSound;
 const startAudio=()=>{
  const settings=SND.getSettings();
  const allow=!settings.muted&&settings.master>.015&&(settings.engine>.01||settings.effects>.01);
  let play=null;
  if(allow){try{media.pause();media.currentTime=0;media.volume=Math.max(0,Math.min(1,settings.master*(settings.engine*.75+settings.effects*.33)*1.55));play=media.play();}catch(_){}}
  const unlock=SND.unlock();SND.preloadStartup?.();window.TTRImmersive?.enterOnTap();
  if(play?.catch)play.catch(()=>{});
  Promise.resolve(unlock).catch(()=>{});
  return allow&&play?{media,play}:null;
 };
 window.TTRIntroR17.init({splash:$('splash'),button:$('enterGame'),preload:()=>warmGarageFromMenu(true),loadingLabel:()=>assetCopy()[0],onTap:startAudio,onCancel:()=>{try{media.pause();media.currentTime=0;}catch(_){} stopMenuMusic();$('screen').hidden=true;$('screen').style.display='none';$('languageScreen').hidden=true;},onFinish:()=>{
  try{media.pause();media.currentTime=0;}catch(_){}
  if(I18N.hasSaved())mainMenu();else showLanguage();
 }});
 document.querySelectorAll('.language-btn').forEach(b=>b.onclick=()=>{I18N.setLang(b.dataset.lang);$('languageScreen').hidden=true;mainMenu();SND.sfx('select');});
 $('garageClose').onclick=()=>mainMenu();$('garageSelect').onclick=()=>{selectedCar=garagePreview;try{localStorage.setItem('ttr_selected_car',selectedCar)}catch(e){}SND.sfx('select');mainMenu();};
}
// iOS/Safari multitouch controller: no pointer capture, no button focus, release outside the button.
const ttrTouchOwners=new Map(),ttrPointerOwners=new Map();
// One steering value for the whole game. Keys and arrows ask for full lock; the D-pad for ttrAmount, in eighths.
let ttrAmount=1;
function ttrSteerInput(){const right=keyDown('right'),left=keyDown('left');
 return ((controls.right||right?1:0)-(controls.left||left?1:0))*(right||left?1:ttrAmount);}
Object.defineProperty(controls,'steer',{get:ttrSteerInput});
function refreshControls(trackInput=true){let changed=false;for(const k of Object.keys(controls)){
 const next=[...ttrTouchOwners.values(),...ttrPointerOwners.values()].includes(k);changed ||= controls[k]!==next;controls[k]=next;
 const el=$(k);if(el)el.classList.toggle('active',controls[k]);
 }if(trackInput&&changed)markPerfInput();onlineGuestSendInput(true);
}
function releaseAllControls(){ttrTouchOwners.clear();ttrPointerOwners.clear();ttrDpadTouches.clear();ttrDpadPointers.clear();ttrAmount=1;ttrDpadShow(0);refreshControls(false);perfTouchAt=0;}
function bindControl(id,key){const b=$(id);if(!b)return;
 b.setAttribute('draggable','false');b.setAttribute('tabindex','-1');
 b.addEventListener('touchstart',e=>{e.preventDefault();for(const t of e.changedTouches)ttrTouchOwners.set(t.identifier,key);b.blur();refreshControls();},{passive:false});
 b.addEventListener('touchmove',e=>{e.preventDefault();let changed=false;for(const touch of e.changedTouches){const old=ttrTouchOwners.get(touch.identifier);if(old!=='left'&&old!=='right')continue;const hit=document.elementFromPoint(touch.clientX,touch.clientY)?.closest('#left,#right');if(hit&&hit.id!==old){ttrTouchOwners.set(touch.identifier,hit.id);changed=true;}}if(changed)refreshControls();},{passive:false});
 b.addEventListener('pointerdown',e=>{if(e.pointerType==='touch')return;e.preventDefault();ttrPointerOwners.set(e.pointerId,key);b.blur();refreshControls();});
 b.addEventListener('contextmenu',e=>e.preventDefault());
}
for(const [id,key] of [['left','left'],['right','right'],['brake','brake']])bindControl(id,key);
// RC30: restore the R3 moving proportional D-pad; the arrows remain an offline choice.
// It holds the same 'left'/'right' owners as the arrows, plus an amount. Rules and saved choice are in js/touch-steering.js.
const ttrDpadTouches=new Map(),ttrDpadPointers=new Map();
function ttrTouchPrefs(){let raw=null;try{raw=localStorage.getItem(TTRSteering.KEY);}catch(_){}
 const p=TTRSteering.prefs(raw);return {...p,steering:TTRSteering.mode(p,!!race?.competitive)};}
// c is the pad as it was when the thumb landed; without it the pad goes back to rest. The arrow turns yellow as much as the car steers.
function ttrDpadShow(steer,dx=0,c=null){const pad=$('dpad');if(!pad)return;
 pad.classList.toggle('left',steer<0);pad.classList.toggle('right',steer>0);pad.classList.toggle('on',!!c);
 for(const [side,much] of [['.l',Math.max(0,-steer)],['.r',Math.max(0,steer)]])
  pad.querySelector(side).style.fill=much?`rgb(255,${Math.round(255-35*much)},${Math.round(255-189*much)})`:'';
 pad.style.translate=c?.home?`${(c.cx-c.home.cx).toFixed(1)}px ${(c.cy-c.home.cy).toFixed(1)}px`:'';
 const end=TTRSteering.TRAVEL,at=c?Math.max(-end,Math.min(end,dx/c.width))*pad.offsetWidth:0;
 pad.querySelector('.ttr-dpad-knob').style.transform=at?`translateX(${at}px)`:'';}
// Only the horizontal offset counts; 'dpad' is a neutral owner.
function ttrDpadMove(owners,id,x,c,y){TTRSteering.follow(c,x,y,c.area);const old=owners.get(id),now=old==='left'?-ttrAmount:old==='right'?ttrAmount:0;
 const steer=TTRSteering.level(x-c.cx,c.width,now),key=steer>0?'right':steer<0?'left':'dpad';
 if(steer!==now||key!==old){ttrAmount=Math.abs(steer)||1;owners.set(id,key);refreshControls();}
 ttrDpadShow(steer,x-c.cx,c);}
function ttrDpadRelease(map,ids){let mine=false;for(const id of ids)mine=map.delete(id)||mine;
 if(mine&&!ttrDpadTouches.size&&!ttrDpadPointers.size){ttrAmount=1;ttrDpadShow(0);refreshControls();}}
function bindDpad(){const b=$('dpad');if(!b)return;b.setAttribute('draggable','false');
 // Measure the responsive home before landing under the thumb. While held, translation is immediate.
 const centre=(x,y)=>{b.classList.add('on');b.style.translate='none';const r=b.getBoundingClientRect();
  const home={cx:r.left+r.width/2,cy:r.top+r.height/2,width:r.width};
  const area=TTRSteering.area(r.width,{width:innerWidth,height:innerHeight});return {...TTRSteering.land(home,x,y,area),home,area};};
 const take=(positions,owners,id,x,y)=>{
  // Exactly one steering contact across both device types. Brake/use owners are independent.
  for(const old of ttrDpadTouches.keys())ttrTouchOwners.delete(old);
  for(const old of ttrDpadPointers.keys())ttrPointerOwners.delete(old);
  ttrDpadTouches.clear();ttrDpadPointers.clear();ttrAmount=1;
  const c=centre(x,y);positions.set(id,c);ttrDpadMove(owners,id,x,c,y);
 };
 b.addEventListener('touchstart',e=>{e.preventDefault();for(const t of e.changedTouches)
  take(ttrDpadTouches,ttrTouchOwners,t.identifier,t.clientX,t.clientY);},{passive:false});
 b.addEventListener('touchmove',e=>{e.preventDefault();for(const t of e.changedTouches){const c=ttrDpadTouches.get(t.identifier);
  if(c)ttrDpadMove(ttrTouchOwners,t.identifier,t.clientX,c,t.clientY);}},{passive:false});
 const end=e=>ttrDpadRelease(ttrDpadTouches,[...e.changedTouches].map(t=>t.identifier));
 b.addEventListener('touchend',end);b.addEventListener('touchcancel',end);b.addEventListener('contextmenu',e=>e.preventDefault());
 b.addEventListener('pointerdown',e=>{if(e.pointerType==='touch')return;e.preventDefault();if(e.button!==0)return;take(ttrDpadPointers,ttrPointerOwners,e.pointerId,e.clientX,e.clientY);});
 window.addEventListener('pointermove',e=>{const c=ttrDpadPointers.get(e.pointerId);if(c)ttrDpadMove(ttrPointerOwners,e.pointerId,e.clientX,c,e.clientY);});
 const up=e=>ttrDpadRelease(ttrDpadPointers,[e.pointerId]);
 window.addEventListener('pointerup',up);window.addEventListener('pointercancel',up);
 window.addEventListener('blur',()=>{ttrDpadRelease(ttrDpadTouches,[...ttrDpadTouches.keys()]);
  ttrDpadRelease(ttrDpadPointers,[...ttrDpadPointers.keys()]);});}
// D-pad styles live here, with its behaviour: the shared core CSS is byte-characterized by tests/style-structure.test.cjs (CLEAN11).
const TTR_DPAD_CSS=['#controls #dpad{display:none}#controls[data-steer="dpad"] #dpad{display:block}',
 '#controls[data-steer="dpad"] #left,#controls[data-steer="dpad"] #right{display:none!important}',
 '#controls .ttr-dpad{position:relative;box-sizing:border-box;width:clamp(132px,19vw,168px);height:clamp(132px,19vw,168px);border-radius:50%;',
 'pointer-events:auto;touch-action:none;background:rgba(15,32,49,.1);border:1px solid rgba(255,255,255,.27);transition:translate .16s ease-out}',
 // Land in the lower-left expanded area, as in the original R3 moving pad.
 '#controls .ttr-dpad::before{content:"";position:absolute;inset:-26px;border-radius:50%}',
 '#controls[data-pad="follow"] .ttr-dpad::before{inset:-34vh -17vw -22vh -16vw;border-radius:0}',
 '#controls .ttr-dpad.on{background:rgba(235,245,255,.23);border-color:rgba(255,255,255,.72);transition:none}',
 // Above the knob, so the lit arrow shows at full lock too.
 '#controls .ttr-dpad-arrows{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:1}',
 '#controls .ttr-dpad-arrows path{fill:#fff;stroke:#14283c;stroke-width:3;stroke-linejoin:round}',
 '#controls .ttr-dpad-knob{position:absolute;left:31%;top:31%;width:38%;height:38%;box-sizing:border-box;border-radius:50%;pointer-events:none;',
 'background:radial-gradient(circle at 38% 32%,#fffdf4,#f3e6bf 60%,#d8c48e);border:3px solid #14283c;box-shadow:0 3px 6px rgba(0,0,0,.3)}',
 'html[data-r28-scale="yes"] #controls :is(#left,#right,#brake,#use,#dpad){scale:var(--r28-control-scale)}',
 'html[data-r28-opacity="yes"] #controls :is(#left,#right,#brake,#use,#dpad){opacity:var(--r28-control-opacity)}',
 '#controls .ttr-dpad[data-hint]::after{content:attr(data-hint);position:absolute;left:calc(100% + 10px);bottom:4px;width:max-content;',
 'max-width:190px;padding:7px 11px;border:1px solid #6bc9e8;border-radius:10px;background:rgba(4,23,43,.86);color:#fff;pointer-events:none;',
 'font:800 13px/1.25 system-ui,-apple-system,sans-serif}',
 '@media (orientation:landscape) and (pointer:coarse) and (max-height:500px){',
 '#controls .ttr-dpad{width:clamp(128px,18vw,150px);height:clamp(128px,18vw,150px)}}'].join('');
function ttrDpadStyle(){if($('ttrDpadStyle'))return;const s=document.createElement('style');s.id='ttrDpadStyle';s.textContent=TTR_DPAD_CSS;
 document.head.append(s);}
// The main client sizes the controls from R28; the embedded online client takes size and opacity from the same per-device key.
function applyTouchPrefs(){const p=ttrTouchPrefs(),c=$('controls');if(c)c.dataset.pad=p.pad;
 if(c&&c.dataset.steer!==p.steering){c.dataset.steer=p.steering;releaseAllControls();ttrDpadRelease(ttrDpadTouches,[...ttrDpadTouches.keys()]);}
 if(window.TTRR28UI)return;const h=document.documentElement;h.style.setProperty('--r28-control-scale',String(p.size/100));
 h.style.setProperty('--r28-control-opacity',String(p.opacity/100));h.dataset.r28Scale=p.size===100?'no':'yes';h.dataset.r28Opacity=p.opacity===100?'no':'yes';}
// Called when a race starts: a competitive race shows the D-pad whatever the offline choice. The first time a note beside it says how it works.
function ttrRaceControls(){applyTouchPrefs();if(race.tutorial||$('controls').dataset.steer!=='dpad'||!matchMedia('(pointer:coarse)').matches)return;
 try{if(localStorage.getItem('ttr_dpad_hint_v2'))return;localStorage.setItem('ttr_dpad_hint_v2','1');}catch(_){return;}
 const how=I18N.ui("Il D-pad segue il dito: appoggia il pollice dove vuoi. Più lo sposti, più l’auto sterza."),pad=$('dpad'),
   arrows=I18N.ui("Preferisci le frecce? Sono in PREFERENZE.");
 pad.dataset.hint=race.competitive?how:how+' '+arrows;setTimeout(()=>{delete pad.dataset.hint;},7000);}
// How the player steered, for the race reports: seconds at full lock, partial and straight, and changes of side.
function ttrSteerUse(dt){const u=race.steerUse??={full:0,partial:0,straight:0,reversals:0,side:0},s=controls.steer,side=Math.sign(s);
 u[Math.abs(s)===1?'full':s?'partial':'straight']+=dt;if(side&&side!==u.side){if(u.side)u.reversals++;u.side=side;}}
function ttrSteerReport(session){const u=session?.steerUse,s=v=>+v.toFixed(1);
 return u?{fullS:s(u.full),partialS:s(u.partial),straightS:s(u.straight),reversals:u.reversals}:null;}
ttrDpadStyle();bindDpad();applyTouchPrefs();window.addEventListener('ttr-touch-controls',applyTouchPrefs);
window.addEventListener('storage',e=>{if(e.key===null||String(e.key).endsWith(TTRSteering.KEY))applyTouchPrefs();});
const onTouchRelease=e=>{for(const t of e.changedTouches)ttrTouchOwners.delete(t.identifier);ttrDpadRelease(ttrDpadTouches,[...e.changedTouches].map(t=>t.identifier));refreshControls();};
window.addEventListener('touchend',onTouchRelease,{passive:true,capture:true});
window.addEventListener('touchcancel',onTouchRelease,{passive:true,capture:true});
window.addEventListener('pointerup',e=>{ttrPointerOwners.delete(e.pointerId);ttrDpadRelease(ttrDpadPointers,[e.pointerId]);refreshControls();},true);
window.addEventListener('pointercancel',e=>{ttrPointerOwners.delete(e.pointerId);ttrDpadRelease(ttrDpadPointers,[e.pointerId]);refreshControls();},true);
const releaseTouchAndKeys=()=>{for(const key of Object.keys(keys))delete keys[key];releaseAllControls();};
window.addEventListener('blur',releaseTouchAndKeys);
window.addEventListener('resize',releaseAllControls);
document.addEventListener('visibilitychange',()=>{if(document.hidden)releaseTouchAndKeys();});
// One-shot actions still allow a second finger to steer simultaneously.
function bindTap(id,func){const b=$(id);b.setAttribute('draggable','false');b.setAttribute('tabindex','-1');
 b.addEventListener('touchstart',e=>{e.preventDefault();func();b.blur();b.classList.add('active');},{passive:false});
 b.addEventListener('pointerdown',e=>{if(e.pointerType==='touch')return;e.preventDefault();func();b.blur();b.classList.add('active');});
 const off=()=>b.classList.remove('active');b.addEventListener('touchend',off);b.addEventListener('touchcancel',off);b.addEventListener('pointerup',off);b.addEventListener('pointercancel',off);b.addEventListener('contextmenu',e=>e.preventDefault());
}
bindTap('use',()=>race&&useItem(race.player));
addEventListener('keydown',e=>{if(!keys[e.code]&&['left','right','brake'].some(k=>keyMap[k].includes(e.code)))markPerfInput();keys[e.code]=true;onlineGuestSendInput(true);if(race&&Object.values(keyMap).some(a=>a.includes(e.code)))e.preventDefault();if(e.repeat)return;if(keyMap.power.includes(e.code)&&race&&!race.paused&&!race.finished)useItem(race.player);if(keyMap.pause.includes(e.code)&&race?.mode==='online'){onlineQuit();mainMenu();return;}if(keyMap.pause.includes(e.code)&&race)togglePause();});addEventListener('keyup',e=>{if(keys[e.code]&&['left','right','brake'].some(k=>keyMap[k].includes(e.code)))markPerfInput();keys[e.code]=false;onlineGuestSendInput(true)});addEventListener('blur',()=>{releaseAllControls();for(const k in keys)delete keys[k];});
$('pauseBtn').onclick=()=>{if(race?.mode==='online'){onlineQuit();if(!window.TTRR44Embedded?.leave())mainMenu();}else togglePause();};
 const pauseAudio=$('pauseAudio');
 const pauseCard=pauseAudio.closest('.pause-card');
 pauseAudio.addEventListener('toggle',()=>pauseCard.classList.toggle('audio-open',pauseAudio.open));
 for(const [pid,key,mid] of [
   ['pauseVolMaster','master','volMaster'],['pauseVolMusic','music','volMusic'],
   ['pauseVolEngine','engine','volEngine'],['pauseVolEffects','effects','volEffects']
 ]){const input=$(pid);input.oninput=()=>{SND.setVolume(key,Number(input.value)/100);const other=$(mid);if(other)other.value=input.value;};}
 $('pauseMute').onclick=()=>{const muted=SND.setMuted(!SND.status().muted);
   if(!muted)enableSound();refreshAudioUI();};
 $('resumeRace').onclick=()=>{if(race&&race.paused)togglePause();};$('restartRace').onclick=()=>{if(!race)return;const mode=race.mode;$('pauseOverlay').hidden=true;releaseAllControls();openCircuitLoading(mode);};$('exitRace').onclick=()=>{SND.sfx('select');mainMenu();};
function syncPauseAudioControls(){const st=SND.getSettings();
 for(const [pid,key] of [['pauseVolMaster','master'],['pauseVolMusic','music'],['pauseVolEngine','engine'],['pauseVolEffects','effects']]){
  const input=$(pid);if(input)input.value=Math.round(st[key]*100);
 }refreshAudioUI();}
function togglePause(){if(!race||race.finished)return;if(race.runtimeFault){mainMenu();return;}race.paused=!race.paused;releaseAllControls();$('pauseOverlay').hidden=!race.paused;$('hint').classList.remove('show');lastHint=0;
 if(race.paused){$('pauseAudio').open=false;document.querySelector('.pause-card').classList.remove('audio-open');syncPauseAudioControls();SND.stopMusic();SND.sfx('select');}
 else SND.music('race');syncAudio();}
let miniBase=window.TTRMinimapVisuals.createRaceMiniBase(points,shortcutSamples,WORLD_W,WORLD_H);
// Desk Drift and Bagno Sprint have two maps: races seen in 3D use the owner's final one, everything else keeps the first.
let activeChatTrackV1=false;
function selectCircuit(id,seen3D=false,chatTracksV1=false){
 chatTracksV1=!!(seen3D&&chatTracksV1&&['garage-grid','giardino-mini-gp'].includes(id));
 window.TTRGardenSelectV21?.(id==='giardino-mini-gp'&&chatTracksV1);
 const next=Season?.has(id)?id:id==='sofa-loop'&&Sofa?'sofa-loop':id==='market-rush'&&Market?'market-rush':id==='giardino-mini-gp'&&GardenTrack?'giardino-mini-gp':id==='garage-grid'&&Garage?'garage-grid':id==='bagno-sprint'&&Bath?'bagno-sprint':id==='desk-drift'&&Desk?'desk-drift':id==='box-di-biliardo'&&B?'box-di-biliardo':'colazione-turbo';window.TTRModeTrial.setTrack(next);
 const map=window.TTRRegole3D?.mappa(next,seen3D)||null;Bath=window.TTRBathTrack;if(next===circuitId&&preparedCircuitId===next&&activeChatTrackV1===chatTracksV1&&(!map||map===D))return;preparedCircuitId=null;activeChatTrackV1=chatTracksV1;
 circuitId=next;D=isSeason()?Season.get(next).track:isSofa()?Sofa:isMarket()?Market:isGarden()?window.TTRGardenTrack:isBath()?Bath:isGarage()?(chatTracksV1?window.TTRGarageChatV22.track:Garage):map||Desk;DR=isSeason()?Season.get(next).rules:isSofa()?window.TTRSofaRules:isMarket()?window.TTRMarketRules:isGarden()?window.TTRGardenRules:isBath()?window.TTRBathRules:isGarage()?(chatTracksV1?window.TTRGarageChatRules:window.TTRGarageRules):window.TTRDeskRules;WORLD_W=isDesk()?D.world.w:isBox()?B.world.w:Base.WORLD_W;WORLD_H=isDesk()?D.world.h:isBox()?B.world.h:Base.WORLD_H;TRACK_LENGTH=isDesk()?D.length:isBox()?B.length:Base.TRACK_LENGTH;LANE_HALF=isDesk()?D.laneHalf:isBox()?B.laneHalf:Base.LANE_HALF;
 shortcutFrom=isDesk()?D.entry:isBox()?B.entry:Base.shortcutFrom;shortcutTo=isDesk()?D.exit:isBox()?B.exit:Base.shortcutTo;shortcutSamples=isDesk()?D.shortcutSamples:isBox()?[]:Base.shortcutSamples;pickupSegments=isDesk()?D.pickupPhases:isBox()?B.pickupPhases:Base.pickupSegments;
 points.splice(0,points.length,...(isDesk()?D.points:isBox()?B.points:breakfastPoints));
 resizeTrackBacking();worldInit();
 miniBase=window.TTRMinimapVisuals.createRaceMiniBase(points,(isSofa()||isSeason())?[]:isGarden()?D.shortcuts.map(s=>s.s):shortcutSamples,WORLD_W,WORLD_H,(isGarden()||isMarket()||isSofa()||isSeason())?D.pickupPhases.map(D.point):[]);
 ttrRaceDrivers=window.TTRRaceDrivers.create({getRace:()=>race,getOnlineSession:()=>onlineSession,onlineHostInput,controls,keys,trackPoint,mod,angleDiff,clamp,nearestTrack,points,K,props});ttrEliminationMode=makeEliminationMode();
 camX=WORLD_W/2;camY=WORLD_H/2;preparedCircuitId=next;
}
let ttrFrameMean=1/60,ttrLowGraphics=false,ttrQualityTimer=0;let perfQuality=1.65;
 const SIM_STEP=1/60;let simDebt=0,simRace=null,simPrevious=new Map(),renderFraction=1,lastHudAt=-Infinity;
 function visualCar(c){if(race?.mode==='online')return c.netRender?{...c,...c.netRender}:c;const p=simPrevious.get(c.id);if(!p||p.round!==race.elim?.round||p.recovery!==(c.shortcutRespawns||0)||Math.hypot(c.x-p.x,c.y-p.y)>100)return c;const u=renderFraction;const pose={...c,x:p.x+(c.x-p.x)*u,y:p.y+(c.y-p.y)*u,a:p.a+angleDiff(c.a,p.a)*u};if(race.mode!=='elimination'&&p.onBridge===!!c.onBridge&&p.rampEntryVisual===!!c.rampEntryVisual&&p.elevated===!!(c.jump>0||c.bridgeExitVisual>0||c.onBridge||c.rampEntryVisual)&&p.falling===!!(c.tableFalling>0)){pose.jump=p.jump+(c.jump-p.jump)*u;pose.wheelPhase=p.wheelPhase+angleDiff(c.wheelPhase||0,p.wheelPhase)*u;}
 // Interpolate the visual arc itself across launch, landing and falling state changes.
 if(isBreakfast()){const arc=Base.breakfastVisualArc(c);if(arc!==null||p.breakfastArc!=null){pose.breakfastAirLift=(p.breakfastArc??0)+((arc??0)-(p.breakfastArc??0))*u;pose.wheelPhase=p.wheelPhase+angleDiff(c.wheelPhase||0,p.wheelPhase)*u;}pose.breakfastAbove=Base.breakfastVisualAbove(c)||Base.breakfastVisualAbove(pose)||(u<1&&p.breakfastAbove);const height=Base.breakfastRenderHeight(c);pose.breakfastRenderElevation=(p.breakfastHeight??height)+(height-(p.breakfastHeight??height))*u;}
 return pose;}
 function resetSim(){simDebt=0;simPrevious.clear();renderFraction=1;lastHudAt=-Infinity;perfTouchAt=0;}
 document.addEventListener('visibilitychange',()=>{resetSim();frameTime=performance.now();});
// R20C: purely visual, synchronized with authoritative countdown. No DOM pop-up at GO.
// R20I: translate only the lap block, preserving its original flex slot.
// Side stats, their safe-area insets, and the pause button remain untouched.
function alignLapHud(w){
 const block=typeof document!=='undefined'?document.getElementById('lap')?.parentElement:null;
 const row=block?.parentElement;if(!row||!block.offsetWidth||!block.offsetHeight)return;
 const bounds=row.getBoundingClientRect();
 const left=block.offsetLeft,top=block.offsetTop,width=block.offsetWidth,height=block.offsetHeight;
 const center=w/2-bounds.left,dx=center-left-width/2;
 // A compact trial/online layout can occupy the center: lower only the lap
 // in that case, never displace the other HUD stats.
 let dy=0;
 for(const el of row.children){
  if(el===block||!el.offsetWidth||!el.offsetHeight)continue;
  if(el.offsetLeft+el.offsetWidth+6>center-width/2&&el.offsetLeft-6<center+width/2&&el.offsetTop<top+height+6&&el.offsetTop+el.offsetHeight>top-6){
   dy=Math.max(dy,el.offsetTop+el.offsetHeight-top+6);
  }
 }
 const shift=`translate(${dx}px, ${dy}px)`;
 if(block.style.transform!==shift)block.style.transform=shift;
}
function drawStartingLights(ctx,r,w,h,ratio){
 const waiting=r.mode==='online'&&!onlineSession?.allLoaded;
 if(waiting&&onlineSession?.sharedOverviewV1&&onlineSession.overview?.phase!=='zoom'){ctx.save();ctx.setTransform(ratio,0,0,ratio,0,0);ctx.font='bold 14px system-ui';ctx.textAlign='center';ctx.textBaseline='top';ctx.fillStyle='#111827dd';ctx.fillRect(w/2-145,Math.max(18,h*.12),290,28);ctx.fillStyle='#fff';ctx.fillText(sharedOverviewLabel(),w/2,Math.max(18,h*.12)+7);ctx.restore();return;}
 if(r.countdown>0&&(cameraIntroRemaining(r)>0||r.intro3d>0))return;
 const green=!waiting&&r.countdown<=0&&!r.finished&&performance.now()<(r.startGreenUntil||0);
 if(r.paused||r.finished||(!waiting&&!green&&r.countdown<=0))return;
 ctx.save();ctx.setTransform(ratio,0,0,ratio,0,0);
 const rad=Math.min(17,w/36,h/18)*0.875,step=rad*2.65;
 // R20I: anchor below the centered DOM lap block.
 const lapBounds=typeof document!=='undefined'?document.getElementById('lap')?.parentElement?.getBoundingClientRect():null;
 const gap=Math.max(6,Math.min(10,h*.02));
 const y=lapBounds&&lapBounds.height>0&&Number.isFinite(lapBounds.bottom)?lapBounds.bottom+gap:Math.max(12,h*.12);
 const cy=y+rad;
 ctx.lineWidth=1.75;
 const count=waiting?0:green?3:Math.max(1,Math.min(3,4-Math.ceil(r.countdown)));
 for(let i=0;i<3;i++){const lit=i<count,cx=w/2+(i-1)*step;ctx.beginPath();ctx.arc(cx,cy,rad,0,Math.PI*2);ctx.fillStyle=lit?(green?'#38e66c':'#f23c40'):'#414752';ctx.fill();ctx.strokeStyle='#111827';ctx.stroke();if(lit){ctx.beginPath();ctx.ellipse(cx-rad*.19,cy-rad*.3,rad*.43,rad*.24,0,0,Math.PI*2);ctx.fillStyle='#ffffff55';ctx.fill();}}
 if(waiting){ctx.font='bold 12px system-ui';ctx.textAlign='center';ctx.textBaseline='top';ctx.fillStyle='#fff';ctx.fillText('ATTESA GIOCATORI',w/2,y+2*rad+4);}
 ctx.restore();
}
function render(){if(race?.palco3d){if(palcoRender())return;}else if(canvas.style.visibility==='hidden')leavePalco();
 const qualityCap=qualityMode==='low'?1.25:qualityMode==='balanced'?1.45:qualityMode==='high'?1.65:perfQuality;const ratio=Math.min(qualityCap,race?.mode==='online'&&onlineSession&&!onlineSession.host?1.38:1.65,devicePixelRatio||1);if(sw!==innerWidth||sh!==innerHeight||dpr!==ratio){sw=innerWidth;sh=innerHeight;dpr=ratio;canvas.width=Math.ceil(sw*dpr);canvas.height=Math.ceil(sh*dpr);}g.setTransform(dpr,0,0,dpr,0,0);g.fillStyle='#6e4a37';g.fillRect(0,0,sw,sh);
 // Real follow camera: the circuit extends beyond the mobile viewport.
 // Keep the player just behind centre, giving sight of the upcoming corner.
 const gridLocked=race?.mode==='elimination'&&race.elim.state==='race'&&race.countdown>0;
 const physicalPlayer=race?.r40Elimination?race.cars[race.r40Elimination.leader??race.player.id]:race?.mode==='elimination'?(gridLocked?race.player:race.elim.state==='celebration'?race.cars[race.elim.winner]:eliminationCameraLeader()):(window.TTRR33Spectator?.target(race,onlineSession?.grid??onlineSession?.members)||race?.player),player=physicalPlayer?visualCar(physicalPlayer):null,playerFalling=!!(player&&player.tableFalling>0);
 const assist=isBox()?(race?.mode==='online'?physicalPlayer?.netState?.ex:physicalPlayer?.boxExitAssist)||0:0;
 const boxLook=assist>0?clamp((1.05-assist)/.55,0,1):1;
 const look=player&&race.countdown<=0&&!playerFalling?(race?.mode==='elimination'||race?.r40Elimination?0:85*boxLook):0;
 const groupTarget=race?.mode==='elimination'&&race.elim.state==='race'&&!gridLocked?{x:player.x,y:player.y}:null;
 const pocketCamera=isBox()&&player?.boxTransit>0?BR.cameraPose(player):null;
 let lookX=player?Math.cos(player.a)*look:0,lookY=player?Math.sin(player.a)*look:0;
 if(race?.mode==='online'&&player){const offset=race.netCameraLook??={x:lookX,y:lookY};const alpha=physicalPlayer.netCameraRecovery?1:1-Math.exp(-Math.min(.10,renderDelta)*12);offset.x+=(lookX-offset.x)*alpha;offset.y+=(lookY-offset.y)*alpha;lookX=offset.x;lookY=offset.y;}
 const targetX=pocketCamera?pocketCamera.x:gridLocked?elimGridCamera.x:groupTarget?groupTarget.x:player?player.x+lookX:WORLD_W/2;
 const targetY=pocketCamera?pocketCamera.y:gridLocked?elimGridCamera.y:groupTarget?groupTarget.y:player?player.y+lookY:WORLD_H/2;
 scale=sw<sh?Math.min(.85,Math.max(.60,sh/620)):
   Math.min(.86,Math.max(.59,Math.min(sw/1140,sh/540)));
 if(race&&race.mode!=='elimination'&&!race.r40Elimination&&sw>=sh)scale*=1.177;
 const cameraYScale=race?.r40Elimination?.camera?.nativeCamera&&onlineSession?.elimCamera50V1?Math.sin(50*Math.PI/180):(window.TTRCameraLab?.factor||1);if(race?.r40Elimination){const c=race.r40Elimination.camera;scale=Math.min(sw/(2*c.halfW),sh/(2*c.halfH*cameraYScale));}let halfW=sw/(2*scale),halfH=sh/(2*scale*cameraYScale);
  // Progressive catch-up replaces the old instantaneous follow=1 branch.
  const gapToTarget=Math.hypot(targetX-camX,targetY-camY);
  const response=race?.mode==='elimination'?Math.min(15,9+gapToTarget/110):6.4;
  const follow=gridLocked?1:playerFalling?(race?.mode==='elimination'?.23:1-Math.exp(-Math.min(.15,renderDelta)*15.68)):1-Math.exp(-Math.min(.15,renderDelta)*response);
 let cameraFollow=follow;if(race?.mode==='online'&&physicalPlayer&&!playerFalling&&!pocketCamera&&race.countdown<=0){if(physicalPlayer.netCameraRecovery)cameraFollow=1;else{const cap=Math.max(145,Math.abs(player.speed||0)*1.35+35)+Math.max(0,gapToTarget-80)*3.2;cameraFollow=Math.min(1,Math.max(follow,Math.min(1,cap*Math.min(.1,renderDelta)/Math.max(1,gapToTarget))));}}if(physicalPlayer?.netCameraRecovery)physicalPlayer.netCameraRecovery=false;
 camX+=(targetX-camX)*cameraFollow;camY+=(targetY-camY)*cameraFollow;if(race?.mode==='online'&&player&&!playerFalling&&!pocketCamera){camX=clamp(camX,player.x-halfW*.50,player.x+halfW*.50);camY=clamp(camY,player.y-halfH*.50,player.y+halfH*.50);}
 const outerView=playerFalling?105:0;
 camX=halfW>=WORLD_W/2?WORLD_W/2:clamp(camX,halfW-outerView,WORLD_W-halfW+outerView);
 camY=halfH>=WORLD_H/2?WORLD_H/2:clamp(camY,halfH-outerView,WORLD_H-halfH+outerView);
 if(race?.r40Elimination){camX=race.r40Elimination.camera.x;camY=race.r40Elimination.camera.y;}
 const introLeft=race?.countdown>0?Math.max(cameraIntroRemaining(race),race.intro3d||0):0;
 let followCamera=null;if(introLeft>0){followCamera={x:camX,y:camY,zoom:scale};const v=window.TTRGameParts.startCamera(introLeft,sw,sh,WORLD_W,WORLD_H,cameraYScale,camX,camY,scale);camX=v.x;camY=v.y;scale=v.zoom;halfW=sw/(2*scale);halfH=sh/(2*scale*cameraYScale);}
 try{g.setTransform(dpr*scale,0,0,dpr*scale*cameraYScale,dpr*(sw/2-camX*scale),dpr*(sh/2-camY*scale*cameraYScale));
 const viewLeft=Math.max(0,Math.floor(camX-halfW-60)),viewTop=Math.max(0,Math.floor(camY-halfH-60));
 const viewRight=Math.min(WORLD_W,Math.ceil(camX+halfW+60)),viewBottom=Math.min(WORLD_H,Math.ceil(camY+halfH+60));
 if(viewRight>viewLeft&&viewBottom>viewTop)drawTrackBacking(g,track,viewLeft,viewTop,viewRight-viewLeft,viewBottom-viewTop);
 if(isGarden()&&viewRight>Garden.hosePuddle.x-60&&viewLeft<Garden.hosePuddle.x+60&&viewBottom>Garden.hosePuddle.y-60&&viewTop<Garden.hosePuddle.y+60)window.TTRGardenVisuals.hoseWater(g,clock);
 if(isBath()&&viewRight>Bath.pool.x-Bath.pool.rx&&viewLeft<Bath.pool.x+Bath.pool.rx&&viewBottom>Bath.pool.y-Bath.pool.ry&&viewTop<Bath.pool.y+Bath.pool.ry)window.TTRBathVisuals.waterMotion(g,clock);
 if(race.regole3d&&!race.palco3d)window.TTRRegole3D.di(race,'disegna2D')?.(g,race); // what only the 3D scene shows
 if(race){if(!isGarden()){
  const uniqueBox=isBox()&&race.r24BilliardUniqueV1===true&&!race.palco3d;
  const eventState=uniqueBox&&BR.gateShot(race)&&race.environmentEvents?{...race.environmentEvents,active:null,cueAfter:null}:race.environmentEvents;
  window.TTREnvironmentEvents.draw(g,eventState);
  if(uniqueBox)BR.drawGate(g,race);
 }const oilVisible=o=>Math.abs(o.x-camX)<halfW+100&&Math.abs(o.y-camY)<halfH+100;race.oils.forEach(o=>{if((!isDesk()||isBath()||!o.deskDeck)&&oilVisible(o)){if(isBath()&&o.bathBrushOil)DR.drawBrushOil(g,o,clock,renderOil);else renderOil(g,o,clock);}});race.pickups.forEach(p=>{if(Math.abs(p.x-camX)<halfW+80&&Math.abs(p.y-camY)<halfH+80)drawBox(g,p);});
   // Genuine ramp-entry cars render ABOVE the ramp even before jump starts.
  const visibleProp=o=>{const pad=window.TTRCameraLab?.tilted?Math.max(145,(o.r||0)*2.5):145;return Math.abs(o.x-camX)<halfW+pad&&Math.abs(o.y-camY)<halfH+pad;};
  // Floor spills are decals below all four wheels, irrespective of their y-sort position.
   // Overflow goes UNDER the puddle shapes, preserving exposed cereal pieces.
   props.filter(o=>o.type==='milk_cereal_cup'&&visibleProp(o)).forEach(o=>drawMilkOverflow(g,o));
    props.filter(o=>o.type==='milk_cereal_spill'&&visibleProp(o)).forEach(o=>drawObstacle(g,o));
    // The spreading jam is a low ground decal, always BEHIND car wheels.
    if(circuitId==='laundry-slide'||circuitId==='terrazza-veloce'||circuitId==='lab-finale')props.filter(o=>(o.laundrySpill||o.terraceWater)&&visibleProp(o)).forEach(o=>drawRaceProp(g,o));
    if(isBreakfast()&&Math.abs(jamPatch.x-camX)<halfW+240&&Math.abs(jamPatch.y-camY)<halfH+280)drawJamPour(g);
 const ghostPose=race.trialGhost&&race.countdown<=0?race.trialGhost(race.time):null;
 const ghostCar=ghostPose&&!(ghostPose.boxTransit>=.8)?{profile:race.player.profile,id:-1,...ghostPose,jumpTotal:ghostPose.jumpTotal||.96,onBridge:!!ghostPose.onBridge,rampEntryVisual:!!ghostPose.rampEntryVisual,bridgeExitVisual:ghostPose.bridgeExitVisual||0,speed:0,slip:0,boost:0,claw:0,tableFalling:ghostPose.tableFalling||0}:null;
 const visualRaceCars=race.cars.map(visualCar);
 window.TTRR45Markers?.beginFrame(race,physicalPlayer,onlineSession?.members,dpr,sw,sh);
 if(!race.paused&&!race.finished&&race.countdown<=0){for(const c of visualRaceCars){const slip=Math.abs((c.skidVX||0)*-Math.sin(c.a)+(c.skidVY||0)*Math.cos(c.a)),speed=Math.abs(c.speed||0);if(slip<28||speed<90||c.jump>0||c.tableFalling||Math.abs(c.x-camX)>halfW+50||Math.abs(c.y-camY)>halfH+50)continue;const intensity=clamp(slip/115,0,1);g.save();g.fillStyle='#e6e5e3';for(let i=0;i<4;i++){const f=(clock*7+i/4)%1,x=c.x-Math.cos(c.a)*(c.length*.37+f*22)-Math.sin(c.a)*(i%2?7:-7),y=c.y-Math.sin(c.a)*(c.length*.37+f*22)+Math.cos(c.a)*(i%2?7:-7);g.globalAlpha=(1-f)*intensity*.36;g.beginPath();g.ellipse(x,y,3+f*9,2+f*5,0,0,Math.PI*2);g.fill();}g.restore();if(c.id===race.player?.id&&performance.now()-(race.r45SkidCue||0)>135){race.r45SkidCue=performance.now();SND.sfx('r45Skid');}}}

 const celebrating=race.mode==='elimination'&&race.elim.state==='celebration';
 const celebrationWinner=celebrating?visualRaceCars.find(c=>c.id===race.elim.winner):null;
 const elevated=c=>(isBreakfast()&&race.mode!=='online'&&(c.breakfastAbove||Base.breakfastVisualAbove(c)))||(c.onBridge&&!(circuitId==='playroom-panic'))||c.jump>0||c.rampEntryVisual||c.bridgeExitVisual>0||(isDesk()&&!isBath()&&DR.renderRampPose(c).above);
 const drawGhost=()=>{if(!ghostCar||!visibleProp(ghostCar))return;g.save();g.globalAlpha=.35;carSprite(g,ghostCar);g.restore();};
 props.filter(o=>(o.type==='orange_bump'||o.type==='orange')&&visibleProp(o)).forEach(o=>drawRaceProp(g,o));if(race.palco)palcoDiscs(g,visibleProp);
 // FIX72: breakfast has no traversable underpass. Draw its baked ramp before ALL cars, including failed approaches.
 if((isBreakfast()||isGarden()||isMarket()||isSeason()&&circuitId!=='playroom-panic')&&viewRight>viewLeft&&viewBottom>viewTop)drawTrackBacking(g,bridgeLayer,viewLeft,viewTop,viewRight-viewLeft,viewBottom-viewTop);
 if(isGarden()){window.TTREnvironmentEvents.draw(g,race.environmentEvents);props.filter(o=>['shard','pebble','leaf'].includes(o.gardenObject)&&visibleProp(o)).forEach(o=>drawRaceProp(g,o));}
 if(isMarket()){window.TTRMarketEvents.draw(g,race);window.TTRMarketVisuals.drawCart(g);window.TTRMarketVisuals.animate(g,clock);}
 if(ghostCar&&!elevated(ghostCar))drawGhost();
   // Road cars are drawn first. The opaque raised bread deck then occludes them
   // at crossings, while vehicles actually ON the bridge stay visible on top.
   [...props.filter(o=>!o.laundrySpill&&!o.terraceWater&&o.type!=='ramp'&&o.type!=='milk_cereal_spill'&&o.type!=='orange_bump'&&o.type!=='orange'&&!(isGarden()&&['shard','pebble','leaf'].includes(o.gardenObject))&&visibleProp(o)).map(o=>({y:o.y,prop:o})),
    ...visualRaceCars.filter(c=>!c.eliminated&&(!isBox()||BR.visualScale(c)>0)&&visibleProp(c)&&c!==celebrationWinner&&!elevated(c)).map(c=>({y:c.y,car:c}))]
     .sort((a,b)=>a.y-b.y).forEach(e=>e.prop?drawCameraProp(g,e.prop,race.player&&!race.player.eliminated?visualCar(race.player):player):carSprite(g,e.car));
   if(!isBreakfast()&&!isGarden()&&!isMarket()&&(!isSeason()||circuitId==='playroom-panic')&&viewRight>viewLeft&&viewBottom>viewTop)drawTrackBacking(g,bridgeLayer,viewLeft,viewTop,viewRight-viewLeft,viewBottom-viewTop);
   
   if(!isBreakfast())props.filter(o=>o.type==='ramp'&&visibleProp(o)).forEach(o=>drawRaceProp(g,o));
   if(isDesk()&&!isBath())race.oils.forEach(o=>{if(o.deskDeck&&oilVisible(o)&&!window.TTRCircuitVisuals?.drawProjectedBridgeOil(g,D,o,clock,renderOil))DR.drawDeckOil(g,o,clock,renderOil);});
   if(ghostCar&&elevated(ghostCar))drawGhost();
   visualRaceCars.filter(c=>!c.eliminated&&(!isBox()||BR.visualScale(c)>0)&&visibleProp(c)&&c!==celebrationWinner&&elevated(c)).sort((a,b)=>a.y-b.y).forEach(c=>carSprite(g,c));
   // Celebration is a dedicated foreground pass, clear of track props and bridge layers.
   if(celebrationWinner){const c=celebrationWinner;const screenY=sh/2+(c.y-camY)*scale*cameraYScale;elimBanner.classList.toggle('is-bottom',screenY<sh*.40);const pose={...c,speed:0,slip:0,boost:0,jump:0,tableFalling:0};
     const drawn=window.TTRAssets.drawVehicle(g,pose,clock);
     if(drawn&&!race.elim.celebrationRendered){race.elim.celebrationRendered=true;ttrEliminationMode.logEvent('celebration-render',{winner:c.id,remaining:+(c.elimCelebration||0).toFixed(3)});}
   }

 window.TTRR45Markers?.draw(g);
 for(const c of race.cars){if(c.eliminated||c.boxTransit>0)continue;const shot=race.clawChargesV1?window.TTRRacePowerups.clawVisualPose(c,race.time):null;
 if(shot&&!shot.hit)drawClawShot(g,visualCar(c),shot,clock);
 else if(c.claw>0&&c.clawTarget)drawClawCable(g,visualCar(c),visualCar(c.clawTarget),clock,shot?.reach??1,shot?.jawOpen??0);
 }
 let impactBudget=(ttrLowGraphics||qualityMode==='low')?5:12;race.effects.forEach(e=>{if(e.kind==='impactBurst'&&(!window.TTR_PAGELESS||impactBudget--<=0))return;if(Math.abs(e.x-camX)<halfW+160&&Math.abs(e.y-camY)<halfH+160)renderEffect(g,e,clamp);});for(const e of window.TTRGameEffectsVisuals.impactList(race))if(Math.abs(e.x-camX)<halfW+90&&Math.abs(e.y-camY)<halfH+90)window.TTRGameEffectsVisuals.drawContact(g,e,race.time,clamp);drawStartingLights(g,race,sw,sh,dpr);}else gameObstacles(g);
 if(clock>lastHint&&lastHint!==0){$('hint').classList.remove('show');lastHint=0;}
 }finally{if(followCamera){camX=followCamera.x;camY=followCamera.y;scale=followCamera.zoom;}
  if(race?.cameraIntroPending&&!onlineSession?.sharedOverviewV1){race.cameraIntroPending=false;race.cameraIntroUntil=performance.now()+PALCO_INTRO*1000;cameraNotifyLoaded(race);}}
}
// ONLINE IN 3D. On Colazione Turbo, Box di Biliardo and Desk Drift the server races with the rules of the 3D view (race/r45-palco-engine.cjs) when every
// phone in the room can draw it, and says so with `palco3d` in its start message. The stage is the one of the main page. This side decides nothing: it
// draws the cars where the network code puts them and learns the rest (shortcut, kerbs hit, last lap) from `r3` in every state.
const PALCO_V=1,PALCO_INTRO=2.8,PALCO_WORDS={it:'Vista 3D non disponibile: si corre in 2D',en:'3D view unavailable: racing in 2D',
 es:'Vista 3D no disponible: se corre en 2D',de:'3D-Ansicht nicht verfügbar: Rennen in 2D',fr:'Vue 3D indisponible : course en 2D',
 pt:'Vista 3D indisponível: corrida em 2D'};
let palcoScript=null,palcoReady=false,palcoLights=null,palcoAble=null;
// In 2D show the overview while joining the existing loading barrier. The server alone starts the countdown.
function cameraIntroRemaining(r){if(r?.mode==='online'&&onlineSession?.sharedOverviewV1&&!onlineSession.allLoaded){const o=onlineSession.overview;return o?.phase==='zoom'&&!r.palco?(r.cameraIntroUntil?Math.max(0,(r.cameraIntroUntil-performance.now())/1000):PALCO_INTRO):PALCO_INTRO;}return !onlineSession?.allLoaded?(r?.cameraIntroPending?PALCO_INTRO:Math.max(0,((r?.cameraIntroUntil||0)-performance.now())/1000)):0;}
// Real-network readiness only, after the assets have decoded. Never alter the shared race clock.
// 2D: settle after overview. 3D: let first draws settle before the server starts its shared overview.
const ONLINE_READY_SETTLE_MS=2000;
const SHARED_OVERVIEW_WORDS={it:'IN ATTESA DEI GIOCATORI',en:'WAITING FOR PLAYERS',es:'ESPERANDO JUGADORES',de:'WARTE AUF SPIELER',fr:'EN ATTENTE DES JOUEURS',pt:'AGUARDANDO JOGADORES'};
// Record the actual shared overview path (legacy cameraNotifyLoaded statistics do not cover it).
function sharedOverviewMetric(key,epoch=onlineSession?.overview?.epoch){
 if(!onlineSession?.sharedOverviewV1||!Number.isFinite(onlineSession.loadStartedAt)||!Number.isInteger(epoch))return;
 let m=onlineSession.startupReady;
 if(!m||m.epoch!==epoch)m=onlineSession.startupReady={placement:'shared-overview',epoch,hidden:document.hidden};
 if(m[key]!=null)return;
 m[key]=Math.max(0,Math.round(performance.now()-onlineSession.loadStartedAt));
 if(key==='readySentMs')m.rttAtReadyMs=onlineRttMs??null;
}
function sharedOverviewState(o){if(!o||!Number.isInteger(o.epoch)||!['waiting','settling','zoom'].includes(o.phase))return;const old=onlineSession.overview;onlineSession.overview=o;
 sharedOverviewMetric(o.phase+'Ms',o.epoch);
 if(race?.mode!=='online')return;
 if(!old||old.epoch!==o.epoch){clearTimeout(race.cameraLoadTimer);race.cameraLoadTimer=null;race.cameraLoadedSignaled=false;race.overviewSignaled=null;race.cameraIntroUntil=0;race.cameraIntroPending=false;}
 if(o.phase==='zoom'&&!race.palco&&!race.cameraIntroUntil&&race.overviewDrawn)race.cameraIntroUntil=performance.now()+PALCO_INTRO*1000;
}
function sharedOverviewDrawn(r){if(!r||r!==race||r.finished||r.mode!=='online'||!onlineSession?.sharedOverviewV1||onlineSession.allLoaded||document.hidden||onlineSocket?.readyState!==WebSocket.OPEN)return;
 if(window.TTRR18PrivatePage&&!r.palco3d)return;
 r.overviewDrawn=true;const o=onlineSession.overview;if(!o)return;
 if(o.phase!=='zoom'&&r.overviewSignaled!==o.epoch){r.overviewSignaled=o.epoch;sharedOverviewMetric('readySentMs',o.epoch);onlineSend({type:'overview_ready',track:r.trackId,epoch:o.epoch});}
 if(o.phase==='zoom'&&!r.palco){if(!r.cameraIntroUntil)r.cameraIntroUntil=performance.now()+PALCO_INTRO*1000;if(performance.now()>=r.cameraIntroUntil&&!r.cameraLoadedSignaled){r.cameraLoadedSignaled=true;onlineSend({type:'loaded',track:r.trackId,epoch:o.epoch});}}
}
function sharedOverviewLabel(){const o=onlineSession?.overview;return (SHARED_OVERVIEW_WORDS[window.TTRI18N?.getLang?.()]||SHARED_OVERVIEW_WORDS.it)+' '+(o?.ready??0)+'/'+(o?.total??0);}

function cameraNotifyLoaded(r){
 if(!r||race!==r||!onlineSession?.started||onlineSession.allLoaded||r.finished||r.cameraLoadedSignaled||onlineSession.sharedOverviewV1)return;
 if(r.cameraIntroPending){if(document.hidden){r.cameraIntroPending=false;r.cameraIntroUntil=0;}else return;}
 const left=cameraIntroRemaining(r);if(left>0){if(!r.cameraLoadTimer)r.cameraLoadTimer=setTimeout(()=>{r.cameraLoadTimer=null;cameraNotifyLoaded(r);},Math.ceil(left*1000));return;}
 const real=!!onlineSocket&&!onlineSocket.localLicense, now=performance.now();
 if(real&&!document.hidden){
  if(r.cameraSettleUntil==null){r.cameraSettleStart=now;r.cameraSettleUntil=now+ONLINE_READY_SETTLE_MS;}
  const settleLeft=r.cameraSettleUntil-now;
  if(settleLeft>0){if(!r.cameraLoadTimer)r.cameraLoadTimer=setTimeout(()=>{r.cameraLoadTimer=null;cameraNotifyLoaded(r);},Math.ceil(settleLeft));return;}
 }
 if(onlineSocket?.readyState!==WebSocket.OPEN)return;
 r.cameraLoadedSignaled=true;
 if(real)onlineSession.startupReady={assetAndIntroMs:Math.round((r.cameraSettleStart??now)-(onlineSession.loadStartedAt??now)),settleMs:Math.round(now-(r.cameraSettleStart??now)),placement:r.palco?'before-server-overview':'after-local-overview',rttAtReadyMs:onlineRttMs??null,hidden:document.hidden};
 onlineSend({type:'loaded',track:r.trackId});
}
const ttrChatTracksPreview=(mode,id)=>['garage-grid','giardino-mini-gp'].includes(id)&&mode==='online'&&onlineSession?.chatTracksV1===true;
const palcoWanted=mode=>mode==='online'&&!!onlineSession?.palco3d&&!!window.TTRRegole3D?.supportato(onlineSession.trackId);
// The circuits with a map of their own for 3D races have a 2D drawing of it too, for the phones that lose the stage halfway.
const PALCO_2D={'desk-drift':'16d-desk-drift-s31-2d.js?v=r45crc11','bagno-sprint':'17d-bagno-sprint-g41-2d.js?v=rc35-r51-bagno-v1'},palcoDrawn={};
// Asked once, before entering a room: whoever cannot draw it keeps the room on the usual race.
function palcoCan(){
 if(palcoAble===null)try{const g=document.createElement('canvas').getContext('webgl2');
  palcoAble=!!g&&g.getParameter(g.MAX_TEXTURE_SIZE)>=4096&&!!window.TTRRegole3D;g?.getExtension('WEBGL_lose_context')?.loseContext();
 }catch(_){palcoAble=false;}
 return palcoAble;
}
// The 3D code is read while the pilots are still in the lobby: at the start the others would have to wait for it.
function palcoAsk(d){
 const power=d.features?.includes('power_balance_v1')?{powerBalance:1,...(d.features.includes('claw_range_v2')?{clawRange:2}:{}),...(d.features.includes('claw_pass_v2')?{clawPass:2}:d.features.includes('claw_pass_v1')?{clawPass:1}:{}),...(d.features.includes('multi_pickup_v1')?{multiPickup:1}:{}),...(d.features.includes('shield_v1')?{shield:1}:{}),...(d.features.includes('claw_charges_v1')?{clawCharges:1}:{})}:{};
 if(d.features?.includes('shared_overview_v1'))power.sharedOverview=1;
 if(d.features?.includes('breakfast_pickups_v1'))power.breakfastPickups=1;
 if(power.powerBalance&&power.shield===1&&d.features?.includes('rank_pickup_v1'))power.rankPickup=1;
 if(power.rankPickup===1&&window.TTRR18PrivatePage===true&&d.features?.includes('rank_pickup_v2'))power.rankPickupV2=1;
 if(window.TTRR18PrivatePage===true&&d.features?.includes('r43_track_fixes_v1'))power.r43TrackFixesV1=1;
 if(power.powerBalance&&d.features?.includes('turbo_spinta_v1'))power.turboSpinta=1;
 if(!d.features?.includes('palco3d_v'+PALCO_V)||!palcoCan())return power;
 setTimeout(()=>{if(!race)palcoLoad().catch(()=>{});},1200);return {...power,palco3d:PALCO_V,...(window.TTRR18PrivatePage&&d.features.includes('r39_garage_v1')?{privateSceneRevision:'r51-bagno-v1'}:{}),...(window.TTRExtraOnlineLab&&d.features.includes('palco3d_extra_elimination_r18_lab_v1')?{palco3dExtraElimR18:1}:{}),...(window.TTRExtraOnlineLab&&d.features.includes(window.TTRExtraOnlinePresentation?.FEATURE)?{palco3dExtraR11:1}:{}),...(d.features.includes('palco3d_garage_r2')?{palco3dGarage:1}:{}),...(d.features.includes('palco3d_elimination_v1')?{palco3dElimination:1}:{}),...(d.features.includes('palco3d_elim_camera_50_v1')?{elimCamera50V1:1}:{}),...(d.features.includes('palco3d_ranked_v1')?{palco3dRanked:1}:{}),...(d.features.includes('palco3d_event_v1')?{palco3dEvent:1}:{}),...(d.features.includes('palco3d_desk_powerups_v1')?{palco3dDeskPower:1}:{}),...(d.features.includes('palco3d_claw_surface_v1')?{palco3dClawSurface:1}:{}),...(d.features.includes('palco3d_overdrive_v1')?{palco3dOverdrive:1}:{}),...(d.features.includes('palco3d_fixed_curbs_v1')?{palco3dFixedCurbs:1}:{}),...(d.features.includes('palco3d_road_return_v1')?{palco3dRoadReturn:1}:{})};
}
function palcoFetch(src,ready){return new Promise((resolve,reject)=>{const s=document.createElement('script'),limit=setTimeout(()=>no('timeout'),20000);
 const no=why=>{clearTimeout(limit);s.remove();reject(Error(src+': '+why));};s.src=src;s.onload=()=>{clearTimeout(limit);resolve(ready());};
 s.onerror=()=>no('error');document.head.append(s);});}
const palcoLoad=()=>palcoScript??=palcoFetch('../assets/palco3d/palco3d.js?v=rc35-r52-modellini-v1',()=>window.TTRPalco3D).catch(e=>{palcoScript=null;throw e;});
// Everything the race needs before the start. False: this phone draws the same race in 2D, on the same map.
async function palcoPrepare(mode,models,step){
 palcoReady=false;if(!palcoWanted(mode)){window.TTRPalco3D?.cancelPrecache?.();window.TTRPalco3D?.smonta();return false;}
 // Only one stage at a time in the memory of the phone: the one of the page behind goes away.
 try{parent!==window&&parent.TTRPalco3D?.smonta();}catch(_){}
 const id=onlineSession.trackId;if(PALCO_2D[id])palcoDrawn[id]??=palcoFetch('../js/'+PALCO_2D[id],()=>true).catch(()=>{palcoDrawn[id]=null;});
 try{palcoReady=await (await palcoLoad()).prepara(onlineSession.trackId,models,step,onlineSession.chatTracksV1===true);}catch(e){console.warn('3D view skipped:',e);}
 return palcoReady;
}
// Race time of a moment on the clock of the server's states; the time of the last state when that is not known.
const palcoOra=ms=>race?.palco&&race.palco.offset!==null&&Number.isFinite(ms)?ms/1000+race.palco.offset:race.time;
// The race as the stage must see it: rivals are drawn a moment in the past, so what surrounds them (falls, bridges, shortcut) is shown at that same moment.
function palcoView(r){
 const shown=['x','y','a','speed','onBridge','jump','jumpTotal','boost','boxTransit','boxEntryPose','tableFalling','bridgeFalling','oilSpin'],cars=new Map();
 for(const c of r.cars){const o={};for(const k of shown)o[k]={get:()=>c.netRender?.[k]??c[k]};
  if(r.extraR11){const api=window.TTRExtraOnlinePresentation,track=r.trackId==='giardino-mini-gp'?window.TTRGardenTrack:window.TTRSeason.get(r.trackId)?.track,branch=()=>api.branch(c.netRender?.r11b??c.netState?.r11b,track);for(const k of ['seasonBranch','seasonCandidate','sofaBranch','marketState','gardenBranch','gardenCandidate','gardenFall','gardenFallLatched','gardenFallStartHeight','gardenShardBump','seasonTextureHop','sofaCableBump','offtrack'])o[k]={get:()=>branch()[k]};}
  o.clawTarget={get:()=>c.clawTarget?cars.get(c.clawTarget):null};o.d4={get:()=>palcoHop(c)};cars.set(c,Object.create(c,o));}
 return Object.create(r,{cars:{value:[...cars.values()]},player:{get:()=>cars.get(r.palco.watched||r.player)},time:{get:()=>r.palco.time??r.time},
  // what moves with the clock alone and can hit the player's own car is shown at the moment of that car, which is ahead of the rivals
  mia:{get:()=>r.countdown>0||r.player.done?r.palco.time??r.time:palcoOra(r.player.netPoseMs)},
  mode:{get:()=>r.r40Elimination||onlineSession?.r40Elimination?'elimination':r.mode},elimVista3d:{get:()=>{const v=r.palco.elimCamera||r.r40Elimination?.camera||onlineSession?.initialElimCamera;if(!v)return null;
   const nativeCamera=v.nativeCamera===true&&onlineSession?.elimCamera50V1===true,yScale=nativeCamera?Math.sin(50*Math.PI/180):(window.TTRCameraLab?.factor||1),fit=Math.min(innerWidth/(2*v.halfW),innerHeight/(2*v.halfH*yScale));
   return {...v,halfW:innerWidth/(2*fit),halfH:innerHeight/(2*fit*yScale),yScale,nativeCamera};}}});
}
function palcoAttach(r,mode){
 if(!palcoWanted(mode))return;
 if(onlineSession.extraR11){r.extraR11=true;r.extraElimR18=!!onlineSession.extraElimR18;r.regole3d=window.TTRRegole3D.crea(r,props);if(!r.extraPilot&&!r.gardenPilot)throw Error('Missing negotiated authored pilot');}else{r.regole3d=window.TTRRegole3D.crea(r,props);if(!r.regole3d)return;}r.online3d=window.TTRRegole3D.di(r,'online')||null;
 r.palco={time:null,offset:null,start:null,seq:0,waiting:[],near:null,last:{},ahead:[],told:0};r.intro3d=PALCO_INTRO;
 // The owner explicitly requests this intro; the renderer still suppresses its optional orbit under reduced motion.
 r.calmo3d=false;
 if(palcoReady&&window.TTRPalco3D?.pronto(r)){r.palco3d=true;r.traccia3d=[];milkCerealSpills.length=0;}else void palcoDrawn[r.trackId]?.then(palcoIn2D);
}
// Without the stage the same race goes on in 2D.
function palcoIn2D(){if(!race?.regole3d||race.palco3d)return;window.TTRRegole3D.veste(race.trackId,true);palcoRepaint();}
// What the server holds solid and the 2D pictures do not have is shown as a plain disc: better a rough shape than a wall nobody sees.
// The pictures of the desk have every object of the map already.
function palcoDiscs(ctx,seen){
 if(race.garagePilot){ctx.save();for(const o of [...window.TTRGaragePilot.curbsFor(race),...race.regole3d.cancello])if(o.solid&&seen(o)){ctx.fillStyle=o.type==='palco-cancello'?'#f0b52d':'#48535b';ctx.strokeStyle='#283544';ctx.lineWidth=2;ctx.beginPath();ctx.arc(o.x,o.y,o.r,0,Math.PI*2);ctx.fill();ctx.stroke();}ctx.restore();}
 for(const o of props){if(!o.solid||!/^palco-(3d|cancello|pila|mobile)$/.test(o.type)||race.trackId==='desk-drift'&&o.type==='palco-3d'||!seen(o))continue;
  ctx.save();ctx.translate(o.x,o.y);ctx.fillStyle='rgba(19,26,51,.28)';ctx.beginPath();ctx.ellipse(o.r*.1,o.r*.2,o.r,o.r*.95,0,0,Math.PI*2);ctx.fill();
  ctx.fillStyle=o.type==='palco-cancello'?'#f2b33d':'#efe3cd';ctx.strokeStyle='#131a33';ctx.lineWidth=3;ctx.beginPath();ctx.arc(0,0,o.r,0,Math.PI*2);
  ctx.fill();ctx.stroke();ctx.restore();}
}
function palcoRepaint(){const keep=props.slice();worldInit();props.length=0;props.push(...keep);}

// The hop over the mouse cable. One state with the car in the air is enough to know the whole arc; the car of the player hops at once, by itself.
function palcoHop(c){
 const own=c===race?.player&&race.palco?.near;if(own)return own.d4;const h=c.netHop;if(!h)return null;
 const t=((c===race?.player?c.netPoseMs??c.netSpecialTarget:c.netRemoteTarget)-h.ms)/1000,z=h.z+h.w*t-1240*t*t;
 return Number.isFinite(z)&&z>0&&Math.abs(t)<.4?{z,vz:h.w-2480*t}:null;
}
// What each car tells beyond the usual, in every state.
function palcoCar(c,r,prior,ms){
 if(!race.regole3d)return;
 c.wasInJam=r.jm>0;c.boxExitAssist=r.ex||0;c.respawnGrace=r.rg||0;c.environmentContact={1:'milk',2:'ink',4:'soap'}[r.es]||null;c.sugarResidueContact=r.es===3;
 if(r.tu!==undefined)c.tuffo3d=r.tu;if(r.hz>0)c.netHop={ms,z:r.hz,w:r.hw||0};
 if(c!==race.player||!prior||race.countdown>0)return;
 const was=prior.d4||[],now=r.d4||[];['nastro','gomma','temperino'].forEach((name,i)=>{if((now[i+2]||0)>(was[i+2]||0))SND.sfx(name);});
 if(r.tu!==undefined&&prior.tu===undefined)SND.sfx('tuffo');
 const on={'desk-drift':'righelloSu','bagno-sprint':'oilSkid','market-rush':'ramp','sofa-loop':'tasti','playroom-panic':'tavole','laundry-slide':'asse'}[race.trackId]; // onto the shortcut and off it: ruler, foam, belt, remote, drawbridge or ironing board
 if(on){if((r.se||0)>(prior.se||0))SND.sfx(on);if((r.sc||0)>(prior.sc||0))SND.sfx('landing');}
}
// What the race tells: the start, the shortcut, the last lap, the kerbs. Kerbs hit by a rival wait until the rival is drawn there.
function palcoFollow(state){
 const s=state.r3,q=race.palco,now=performance.now();if(!q||!s||s.v!==PALCO_V)return;
 // Snapshots arriving while other players load must not consume the shared intro.
 if(onlineSession?.allLoaded){const end=now+(s.i||0)*1000;q.start=q.start===null?end:Math.min(q.start,end);}else q.start=null;if(!(state.countdown>0)&&(!state.elimination||state.elimination.phase==='race'))q.offset=state.time-state.tick/60;else if(state.elimination)q.offset=null;
 q.opened=s.m??null;q.rain=s.p??null;const ms=state.tick*1000/60,me=race.player.id;
 if(race.extraR11){const expected=race.gardenPilot?window.TTRGardenPilot.gates:window.TTRExtraPilot.gates(race.trackId);window.TTRExtraOnlinePresentation.record(q.extraFrames??=[],ms,s.extraR11,expected,s.extraProps);if(race.r23CurbPoseV1===true)for(const row of s.k||[]){if(row[0]<=q.seq)continue;q.seq=row[0];if(row[1]===me)palcoKerb(row,true);else q.waiting.push({ms,row});}return;}
 for(const row of s.k||[]){if(row[0]<=q.seq)continue;q.seq=row[0];if(row[1]===me)palcoKerb(row,true);else q.waiting.push({ms,row});}
 if(s.o){(q.loose??=[]).push({ms,rows:s.o});if(q.loose.length>24)q.loose.shift();} // light things pushed about
 if(s.z&&s.z[0]!==race.regole3d.pizzico?.t){race.regole3d.pizzico={t:s.z[0],x:s.z[1],y:s.z[2]};if(s.z[3]===me)SND.sfx(window.TTRRegole3D.di(race,'rimbalzo').suono);} // rubber band or duck
 // the oil keeps the moment it was dropped, or it would open again at every state
 for(const o of race.oils){const old=q.oils?.find(p=>p.x===o.x&&p.y===o.y&&p.owner===o.owner);if(old)o.nata3d=old.nata3d;}q.oils=race.oils;
}
function palcoKerb([seq,car,piece,force,side,brush,vx,vz],mine){
 const R=race.regole3d,q=race.palco,now=performance.now();
 // Already felt a moment before the server said it: how long before is what the report calls `anticipoMs`.
 if(mine&&now-(q.last[piece]??-1e9)<1200){if(seq&&q.ahead.length<400)q.ahead.push(now-q.last[piece]);return;}
 if(mine){q.last[piece]=now;if(seq)q.told++;race.cordoliMiei=(race.cordoliMiei||0)+1;SND.sfx(window.TTRRegole3D.rumore(race.trackId,!!brush));}
 if(!brush&&!race.fixedCurbsV1)R.via[piece]=race.time+window.TTRRegole3D.VIA;
 if(R.colpi.length<64)R.colpi.push({auto:car,pezzo:piece,forza:force,lato:side,struscia:!!brush,vx,vz});
}
// The player's own car does not wait for the network to feel a kerb or the cable: the same rules look at the predicted car. Only sight and sound:
// speed and direction stay those of the server.
function palcoFeel(c,dt){
 const q=race.palco,p=c.netRender||c,ghost=q.near??={d4:null,width:c.width,length:c.length,profile:c.profile};
 if(race.countdown>0||c.done||race.r40Elimination&&race.r40Elimination.phase!=='race'||c.tableFalling>0||c.onBridge||c.jump>0||c.boxTransit>0||c.respawnGrace>0){
  Object.assign(ghost,{d4:null,x:undefined,tocca3d:null});return;}
 const old={x:ghost.x??p.x,y:ghost.y??p.y},far=Math.hypot(p.x-old.x,p.y-old.y)>45;
 Object.assign(ghost,{x:p.x,y:p.y,a:p.a,speed:p.speed??c.speed,hitVX:0,hitVY:0,skidVX:c.skidVX||0,skidVY:c.skidVY||0});
 if(far){ghost.d4=null;return;}
 const felt=window.TTRRegole3D.sfiora(ghost,race);for(const e of felt)palcoKerb([0,c.id,e.pezzo,e.forza,e.lato,e.struscia?1:0,e.vx,e.vz],true);
 if(race.trackId!=='desk-drift')return;const cable=ghost.d4?.cable||0,band=ghost.d4?.band||0;window.TTRDeskPlay?.step(ghost,old.x,old.y,dt);
 if((ghost.d4?.cable||0)>cable)SND.sfx('cavo');else if((ghost.d4?.band||0)>band)SND.sfx('anello');
}
// The shared view of Elimination comes thirty times a second: in between it moves on the clock of the rivals, like them, instead of in steps.
function palcoElimCamera(q,latest){
 const F=q.elimFrames;if(!latest||!F?.length||q.time===null)return latest||null;const t=q.time;let i=F.length-1;while(i>0&&F[i-1].t>t)i--;
 const b=F[i],a=F[i-1];if(!a||t>=b.t)return b;const u=Math.max(0,(t-a.t)/(b.t-a.t)),mix=k=>a[k]+(b[k]-a[k])*u;return {...b,x:mix('x'),y:mix('y'),halfW:mix('halfW'),halfH:mix('halfH')};
}
// Once per frame, after the network code has placed the cars.
function palcoFrame(dt){
 const r=race,q=r?.palco;if(!q)return;const now=performance.now(),play=onlineTimeline.play;
 r.intro3d=r.countdown<=0?0:!onlineSession?.allLoaded||q.start===null?PALCO_INTRO:Math.max(0,(q.start-now)/1000);
 if(onlineSession?.allLoaded&&q.start!==null&&!(r.intro3d>0)&&!q.begun){q.begun=true;if(r.countdown>0)SND.sfx('count');}
 if(r.r40Elimination&&(r.countdown>0||r.r40Elimination.phase!=='race'))q.time=r.time;
 else if(q.offset!==null&&play!==null)q.time=Math.max(q.time??0,play/1000+q.offset);
 q.elimCamera=palcoElimCamera(q,r.r40Elimination?.camera);
 q.watched=r.r40Elimination?null:window.TTRR33Spectator?.target(r,onlineSession?.grid??onlineSession?.members)||null; // whoever has finished can follow the others
 q.view??=palcoView(r);if(r.extraR11){const frames=q.extraFrames||[],selected=window.TTRExtraOnlinePresentation.frameAt(frames,play??frames[0]?.ms);if(selected){(r.extraPilot||r.gardenPilot).gates=selected.gates.map(g=>({...g}));if(r.trackId==='sofa-loop')window.TTRExtraOnlinePresentation.popcorn(props,selected.props);}}else window.TTRRegole3D.segui(q.view,q.opened??null,q.rain??null,window.TTRShortcutAudio?.authored(r)?null:SND);
 // Match the displayed, delayed gate state instead of emitting on every packet.
 if(window.TTRShortcutAudio?.authored(r))window.TTRShortcutAudio.step(r,SND,q.view.time);
 while(q.waiting.length&&(play===null||q.waiting[0].ms<=play))palcoKerb(q.waiting.shift().row,false);
 if(dt>0&&!r.extraR11)palcoFeel(r.player,Math.min(dt,.05));if(!r.palco3d)return;
 for(let left=Math.min(dt,.1);left>1e-6;left-=1/60)window.TTRPalco3D.passo(q.view,Math.min(left,1/60));
 const c=r.player,log=r.traccia3d;if(!log||c.done||r.countdown>0||log.length>=900||r.time-(r.tracciaAt??-1)<.2)return;r.tracciaAt=r.time;
 const slip=Math.atan2((c.skidVX||0)*-Math.sin(c.a)+(c.skidVY||0)*Math.cos(c.a),Math.max(40,Math.abs(c.speed)));
 log.push([+r.time.toFixed(2),Math.round(c.x),Math.round(c.y),Math.round(c.speed),+(c.steer||0).toFixed(2),Math.round(slip*57.3),c.lapsCompleted,+(!!controls.brake||keyDown('brake'))]);
}
// Drawn by the stage: only the starting lights stay here, on a small canvas of their own.
function loadPalcoFallbackArt(r){
 const keys=r.cars.map(c=>c.variantSprite||c.profile.id);
 void window.TTRAssets.ensureRaceReady(keys).then(ok=>{
  if(!ok||race!==r)return;
  for(const c of r.cars){const k=c.variantSprite;if(!/_color[4-7]$/.test(k||'')||window.TTRArt70.peek(k))continue;
   const f=k.replace(/_color([4-7])$/,(_,n)=>Number(n)===4?'':'_color'+(Number(n)-4));c.variantSprite=f===c.profile.id?null:f;c.variantAccent=c.variantSprite?window.TTRArt70.paintColor(f):null;}
 }).catch(()=>{});
}
function palcoRender(){
 const P=window.TTRPalco3D,q=race.palco;q.view??=palcoView(race);
 q.view.impactClock=race.time;q.view.impactVisuals=window.TTRGameEffectsVisuals.impactList(race);
 if(!P?.disegna(q.view,c=>c.netRender||c,1)){
  if(window.TTRR18PrivatePage&&!onlineSession?.allLoaded&&!race.overviewSignaled){race.palco3d=false;leavePalco();race=null;preparedCircuitId=null;$('loadingTrack').hidden=false;$('hud').style.display='none';$('controls').style.display='none';loadingAssetFailure('online',++loadingToken,$('ttrLaunchRace'),true);return true;}
  race.palco3d=false;leavePalco();palcoIn2D();
  loadPalcoFallbackArt(race);return false;}
 sw=innerWidth;sh=innerHeight;canvas.style.visibility='hidden';const waiting=!onlineSession?.allLoaded;
 if((waiting&&onlineSession?.sharedOverviewV1&&onlineSession.overview?.phase!=='zoom')||(!(race.intro3d>0)&&(waiting||race.countdown>0||performance.now()<(race.startGreenUntil||0)))){
  const h=Math.min(sh,170),ratio=Math.min(2,devicePixelRatio||1),w=Math.ceil(sw*ratio),hh=Math.ceil(h*ratio);
  if(!palcoLights){palcoLights=document.createElement('canvas');palcoLights.id='palcoLuci';canvas.after(palcoLights);
   palcoLights.style.cssText='position:fixed;left:0;top:0;pointer-events:none';}
  if(palcoLights.width!==w||palcoLights.height!==hh){palcoLights.width=w;palcoLights.height=hh;palcoLights.style.width=sw+'px';palcoLights.style.height=h+'px';}
  const ctx=palcoLights.getContext('2d');ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,w,hh);drawStartingLights(ctx,race,sw,sh,ratio);
 }else if(palcoLights){palcoLights.remove();palcoLights=null;}
 const c=race.player,slip=Math.abs((c.skidVX||0)*-Math.sin(c.a)+(c.skidVY||0)*Math.cos(c.a));
 if(!race.finished&&race.countdown<=0&&slip>=28&&Math.abs(c.speed)>=90&&!(c.jump>0)&&performance.now()-(race.r45SkidCue||0)>135){
  race.r45SkidCue=performance.now();SND.sfx('r45Skid');}
 if(clock>lastHint&&lastHint!==0){$('hint').classList.remove('show');lastHint=0;}
 return true;
}
// In the report of the race: what the stage has measured, and how the kerbs of one's own car arrived.
function palcoReport(session){
 if(!session?.palco)return session?.vista3D??null;
 const q=session.palco,a=q.ahead.slice().sort((x,y)=>x-y),at=k=>a.length?Math.round(a[Math.floor((a.length-1)*k)]):null;
 return session.vista3D={inVista:!!session.palco3d,chatTracksV1:session.chatTracksV1===true,palco:window.TTRPalco3D?.diagnosi()??null,
  cordoli:{delGiocatore:session.cordoliMiei||0,primaIlTelefono:a.length,anticipoMs:{mediana:at(.5),p95:at(.95)},primaIlServer:q.told},
  scorciatoiaAperta:session.regole3d?.aperto??null,ripartenzeGiocatore:session.player?.shortcutRespawns||0,
  tracciaColonne:['t','x','y','velocita','sterzo','derivaGradi','giro','frenoRichiesto'],traccia:session.traccia3d||[]};
}
function leavePalco(){window.TTRPalco3D?.esci();canvas.style.visibility='';palcoLights?.remove();palcoLights=null;}
function frame(t){
 try{
  if(window.TTRR44Embedded?.enabled&&!window.TTRR44Embedded.active()){frameTime=t;return;}
  if(race?.runtimeFault){frameTime=t;return;}
  const raw=Math.max(0,(t-frameTime)/1000);frameTime=t;
  const dt=document.hidden?0:Math.min(.5,raw);renderDelta=dt||1/60;
  if(simRace!==race){if(race&&!race.finished)window.TTRDiagnosticAuto?.pause();if(simRace){perfArchiveCompleted(simRace);perfContext.completed=!!simRace.finished;perfContext.serverAuthority=simRace.serverAuthority??null;perfContext.serverTick=simRace.serverTick??null;perfContext.eliminationEvents=simRace.elim?.events||[];perfContext.eliminationEventsDropped=simRace.elim?.eventsDropped||0;perfContext.bridgeEvents=simRace.bridgeEvents||[];perfContext.bridgeEventsDropped=simRace.bridgeEventsDropped||0;perfContext.runtimeFault=simRace.runtimeFault??null;perfContext.environmentEvents=perfEnvironmentSnapshot(simRace);perfRecoveries=simRace.recoveryHistory||[];perfRecoveryDropped=simRace.recoveryHistoryDropped||0;}simRace=race;resetSim();if(race){resetPerf();perfContext={trackId:race.trackId,mode:race.mode,difficulty:race.aiFactor,quality:qualityMode,playerId:race.player?.id??0,coverage:perfEnabled};perfLast=t;ttrFrameMean=1/60;ttrQualityTimer=0;ttrLowGraphics=false;perfQuality=1.65;}}
  if(race&&raw>0&&raw<.5){ttrFrameMean+=.10*(raw-ttrFrameMean);ttrQualityTimer+=raw;if(ttrQualityTimer>(ttrLowGraphics?2:.6)){if(ttrFrameMean>.026){ttrLowGraphics=true;perfQuality=ttrFrameMean>.041?1.25:1.45;}else if(ttrFrameMean<.019){ttrLowGraphics=false;perfQuality=1.65;}ttrQualityTimer=0;}}
  onlinePingTick(t);
  if(race){
   if(!perfEnabled&&!race.finished&&race.countdown<=0)perfContext.coverage=false;
   const perfStart=performance.now();let perfSteps=0;const activeFrame=perfEnabled&&!race.paused&&!race.finished&&race.countdown<=0&&!document.hidden&&innerHeight<=innerWidth&&raw>0;
   if(race.mode==='online'){if(!race.paused&&!race.finished&&race.countdown<=0&&!document.hidden&&innerHeight<=innerWidth&&raw>0){const n=onlineNetStats,ms=raw*1000;n.frameCount++;n.frameElapsedMs+=ms;n.frameMaxMs=Math.max(n.frameMaxMs,ms);if(ms>40)n.frameOver40++;}const netDt=raw>.25?(race.extraR11&&!document.hidden&&!race.paused&&!onlineResumeUntil?1/60:0):Math.min(.10,dt);if(raw>.035&&race.countdown<=0&&!race.finished)onlineTrace('renderGap',{frameMs:Math.round(raw*1000),debtMs:onlineNetStats.server?.debtMs??null,snapshotAgeMs:onlineNetStats.lastArrival?Math.round(performance.now()-onlineNetStats.lastArrival):null,near:!!race.player?.netNear});clock+=netDt;onlineGuestStep(netDt);if(race.palco)palcoFrame(netDt);if(race.player?.netPrediction)measurePerfInput();else perfTouchAt=0;if(t-lastHudAt>=66||lastHudAt===-Infinity){hud();lastHudAt=t;}renderFraction=1;}
   else if(race.paused||race.finished||innerHeight>innerWidth||document.hidden){resetSim();syncAudio();}
   else {
    simDebt=Math.min(.75,simDebt+dt);let count=0;
    // Bounded catch-up preserves normal 30/60 Hz timing and avoids runaway CPU load.
    while(simDebt+1e-9>=SIM_STEP&&count<12){
      simPrevious=new Map(race.cars.map(c=>[c.id,{x:c.x,y:c.y,a:c.a,round:race.elim?.round,recovery:c.shortcutRespawns||0,jump:c.jump||0,wheelPhase:c.wheelPhase||0,breakfastArc:isBreakfast()?Base.breakfastVisualArc(c):null,breakfastHeight:isBreakfast()?Base.breakfastRenderHeight(c):0,breakfastAbove:isBreakfast()&&Base.breakfastVisualAbove(c),onBridge:!!c.onBridge,rampEntryVisual:!!c.rampEntryVisual,elevated:!!(c.jump>0||c.bridgeExitVisual>0||c.onBridge||c.rampEntryVisual),falling:!!(c.tableFalling>0)}]));
      update(SIM_STEP,false);perfSteps++;measurePerfInput();simDebt=Math.max(0,simDebt-SIM_STEP);count++;
      if(race.finished){resetSim();break;}
    }
    renderFraction=Math.min(1,simDebt/SIM_STEP);
    // Online uses only the authoritative server; never sends a local snapshot.
    if(t-lastHudAt>=66||lastHudAt===-Infinity){hud();lastHudAt=t;}
   }
   const renderStart=performance.now();render();sharedOverviewDrawn(race);const renderEnd=performance.now();
   if(activeFrame){ttrSteerUse(raw);recordPerf(perfStats,raw,renderStart-perfStart,renderEnd-renderStart,perfSteps);recordPerf(perfTotal,raw,renderStart-perfStart,renderEnd-renderStart,perfSteps,raw>.035?{raceTime:+race.time.toFixed(3),phase:+(race.player?.p||0).toFixed(5),oilCount:race.oils.length,dpr,focused:document.hasFocus(),visibility:document.visibilityState,lowGraphics:ttrLowGraphics}:null);
    if(t-perfLast>=1000||race.finished){const n=perfStats.frames,latency=perfInputDelay==null?'—':perfInputDelay.toFixed(0)+' ms';perfReport=`${(n/Math.max(.001,perfStats.elapsed)).toFixed(0)} FPS | SIM ${(perfStats.physics/n).toFixed(1)} ms | GFX ${(perfStats.render/n).toFixed(1)} ms\nFrame >40ms: ${perfStats.slow}/${n} | input→sim ${latency} | debito ${Math.round(simDebt*1000)} ms | DPR ${dpr}`;perfStats=emptyPerf();perfLast=t;}}
   else if(race.paused||document.hidden||innerHeight>innerWidth||race.countdown>0){perfStats=emptyPerf();perfLast=t;perfTouchAt=0;}
   if(race.finished)perfArchiveCompleted(race);
  }
 else {clock+=dt;if(canvas.style.visibility==='hidden')leavePalco();
   // Lightweight canvas-only 60fps turntable: the rest of the game stays paused while in the garage.
   if(t-lastShowroomDraw>8){lastShowroomDraw=t;
     if(!$('screen').hidden && $('menuCar'))drawShowroom($('menuCar'),selectedCar,'menu');
     else if(!$('garageScreen').hidden)drawShowroom($('garageCanvas'),garagePreview,'garage');
   }
 }
 }catch(error){
  console.error("TTR frame failure",error);
  if(race){race.runtimeFault=String(error);race.paused=true;resetSim();releaseAllControls();SND.stopMusic();syncAudio();$("pauseOverlay").hidden=false;showHint("Errore di gara · Riavvia / Esci",999);}
 }finally{requestAnimationFrame(frame);}
}
window.addEventListener('ttr:career-start',e=>{const v=(window.TTRVehicleRoster||[]).find(x=>x.id===e.detail?.carId);const pi=profiles.findIndex(p=>p.id===v?.id);if(!v||v.status!=='playable'||pi<0||pi!==e.detail.vehicleIndex)return;if(v.availability!=='initial'&&!window.TTRCareer?.isUnlocked(v.id))return;selectedCar=pi;try{localStorage.setItem('ttr_selected_car',String(selectedCar))}catch(_){}const ce=window.TTRCareerCore?.event(window.TTRCareer.getState(),e.detail.trackIndex,e.detail.boss===true);if(!ce||ce.boss&&v.id==='neon')return;selectedTrackId=ce.trackId;SND.unlock();openCircuitLoading('career');});
window.addEventListener('ttr:career-close',()=>mainMenu());
onlineWire();worldInit();window.TTRCircuitVisuals?.toastReady.then(()=>{if(!race&&isBreakfast())worldInit();});window.TTRPropArt?.ready.then(()=>{if(!race)worldInit();});window.TTRAssets?.ready.then(()=>{if(!race)worldInit();if(!$('screen').hidden)drawShowroom($('menuCar'),selectedCar,'menu');if(!$('garageScreen').hidden)drawShowroom($('garageCanvas'),garagePreview,'garage');});wireMenu();boot();requestAnimationFrame(frame);
window.TTROnlineDebug={state:()=>onlineSession?{...onlineSession,resumeToken:undefined,connected:onlineSocket?.readyState===1,raceMode:race?.mode,rttMs:onlineRttMs,latencySupported:onlinePingSupported,net:{...onlineNetStats},prediction:!!race?.player?.netPrediction,local:race?.player?{x:race.player.x,y:race.player.y,a:race.player.a,netX:race.player.netX,netY:race.player.netY,netA:race.player.netA}:null,controls:race?.mode==='online'&&!onlineSession.host?onlineLocalInput():null,remoteSteer:onlineSession.host?onlineRemoteInputs[1]?.steer??null:null}:null};
window.TTRTrackDebug=Object.freeze({current:()=>circuitId,info:()=>({trackId:circuitId,length:TRACK_LENGTH,cars:race?.cars.length,mode:race?.mode}),
});
window.TTREliminationDebug={startTestRace:()=>initRace('elimination'),
 // Verify no front/rear starting slot lies near a jump takeoff or landing.
 testJumpRestartGrid:()=>[shortcutFrom-.006,shortcutFrom+.01,knifePhase-.008,knifePhase+.008].flatMap(p=>[4,8].map(count=>{
   const placement=eliminationChooseGrid(p,count),front=placement.grid[0];
   return {scorePhase:p,count,restartPhase:placement.phase,zone:placement.jumpAdjusted,
      safe:eliminationJumpSafeGrid(placement.grid)&&eliminationGridValid(placement.phase,count,placement.offset),
      toRamp:Math.round(eliminationSignedArc(front.p,shortcutFrom)),
      toKnife:Math.round(eliminationSignedArc(front.p,knifePhase))};
 })),

 // Regression tools intentionally mutate a running test race, never persistent progress.
 testMultipleOutside:()=>{
   if(race?.mode!=='elimination'||race.cars.length<4)return {pass:false,reason:'Start 4-player elimination'};
   race.countdown=0;race.time=Math.max(race.time,15);race.elim.roundTime=15;
   const c=race.cars;const center={x:WORLD_W/2,y:WORLD_H/2};
   camX=center.x;camY=center.y;elimCameraId=c[0].id;
   race.elim.lastLeaderSwitchTime=-999;
   const offset=Math.max((sw||innerWidth)/(2*(scale||.65)),(sh||innerHeight)/(2*(scale||.65)))+150;
   c.forEach((car,i)=>Object.assign(car,{x:center.x+(i?offset+i*55:0),y:center.y+(i?120:0),
     eliminated:false,done:false,respawnGrace:0,elimProtection:0,impactGrace:0,bridgeMissGrace:0,
     bridgeMissActive:false,tableFalling:0,routePinch:null,offtrack:false,offtrackSeconds:0,
     elimDistance:i?100:900,elimLag:.52,elimRecoveryCount:0,elimStallSeconds:0,elimLastMeaningfulProgress:i?100:900}));
   eliminationEvaluate(.06);
   return {pass:c.slice(1).every(car=>car.eliminated)&&race.elim.state==='celebration',
     eliminated:c.filter(car=>car.eliminated).map(car=>car.id),state:race.elim.state};
 },
 testRespawnLoop:()=>{
   if(race?.mode!=='elimination'||race.cars.length<2)return {pass:false,reason:'Start elimination'};
   race.countdown=0;race.time=Math.max(race.time,25);race.elim.roundTime=15;
   race.cars.forEach((c,i)=>Object.assign(c,{eliminated:false,done:false,elimDistance:i?300:800,
    elimLastMeaningfulProgress:i?300:800,elimStallSeconds:i?2:0,elimLag:0,
    elimRecoveryCount:i?3:0,elimRecoveryWindowStart:i?race.time-5:-999,
    elimRecoveryStartDistance:i?270:0}));
   elimCameraId=race.cars[0].id;race.elim.lastLeaderSwitchTime=-999;
   eliminationEvaluate(.05);
   return {pass:race.cars[1].eliminated,eliminated:race.cars.filter(c=>c.eliminated).map(c=>c.id)};
 },
 state:()=>race?.elim?{mode:race.mode,round:race.elim.round,state:race.elim.state,points:[...race.elim.points],goal:race.elim.goal,active:eliminationActive().map(c=>c.id),recoveries:race.cars.map(c=>c.elimRecoveryCount||0),stalls:race.cars.map(c=>Number((c.elimStallSeconds||0).toFixed(2))),progress:race.cars.map(c=>c.elimDistance||0),cameraLeader:elimCameraId,cameraTarget:eliminationCameraTarget()}:null,knockOut:(id)=>{if(race?.mode!=='elimination')return false;return knockOutElimination(race.cars[id]);},award:(id)=>{if(race?.mode!=='elimination')return false;return awardEliminationPoint(race.cars[id]);},
 // Visual lead must override a stalled nearest-track projection on a legal bend.
 testPhysicalCornerCamera:()=>{
   if(race?.mode!=='elimination'||eliminationActive().length<2)return {pass:false,reason:'Start Eliminazione first'};
   const active=eliminationActive(),[incumbent,challenger]=active;
   const fields=['x','y','a','speed','elimDistance','offtrack','offtrackSeconds','offtrackReturnGrace','routePinch','respawnGrace','impactGrace','onBridge','bridgeMissActive','bridgeLandingActive','tableFalling'];
   const snapshots=active.map(c=>Object.fromEntries(fields.map(k=>[k,c[k]])));
   const camera=[elimCameraId,elimCameraProgress,elimFocusWeight,elimCandidateId,elimCandidateSince];
   let result;
   try{
     active.forEach(c=>c.elimDistance=0);
     const p=.116,pt=trackPoint(p),a=tangent(p),fx=Math.cos(a),fy=Math.sin(a),nx=-fy,ny=fx;
     Object.assign(incumbent,{x:pt.x,y:pt.y,a,speed:170,elimDistance:100,
       offtrack:false,offtrackSeconds:0,offtrackReturnGrace:0,routePinch:null,
       respawnGrace:0,impactGrace:0,onBridge:false,bridgeMissActive:false,bridgeLandingActive:false,tableFalling:0});
     Object.assign(challenger,{x:pt.x+fx*43+nx*155,y:pt.y+fy*43+ny*155,a,speed:175,elimDistance:96,
       offtrack:true,offtrackSeconds:.28,offtrackReturnGrace:.8,routePinch:null,
       respawnGrace:0,impactGrace:0,onBridge:false,bridgeMissActive:false,bridgeLandingActive:false,tableFalling:0});
     elimCameraId=incumbent.id;elimCandidateId=null;
     const physical=eliminationPhysicalOvertake(challenger,incumbent);
     eliminationCameraLeader();const savedTime=race.time;race.time+=.31;
     const lead=eliminationCameraLeader();race.time=savedTime;
     result={pass:physical&&lead.id===challenger.id,
       physical,leaderId:lead.id,challengerId:challenger.id,projectedDeficit:incumbent.elimDistance-challenger.elimDistance};
   }finally{
     active.forEach((c,i)=>fields.forEach(k=>snapshots[i][k]===undefined?delete c[k]:c[k]=snapshots[i][k]));
     [elimCameraId,elimCameraProgress,elimFocusWeight,elimCandidateId,elimCandidateSince]=camera;
   }
   return result;
 },
 // A repeatable in-browser smoke test. It restores every changed car/camera field.
 testLegalCornerOvertake:()=>{
   if(race?.mode!=='elimination'||eliminationActive().length<2)return {pass:false,reason:'Start Eliminazione with two or more racers'};
   const [challenger,incumbent]=eliminationActive();
   const fields=['x','y','a','speed','elimDistance','elimPrevP','elimPrevX','elimPrevY','elimTravelSinceCredit','offtrack','offtrackSeconds','offtrackReturnGrace','routePinch','respawnGrace','bridgeMissActive','bridgeLandingActive','tableFalling'];
   const snaps=[challenger,incumbent].map(car=>Object.fromEntries(fields.map(k=>[k,car[k]])));
   const oldCamera=elimCameraId,oldProgress=elimCameraProgress,oldFocus=elimFocusWeight;
   let result;
   try{
     const p=.111,pt=trackPoint(p),a=tangent(p),nx=-Math.sin(a),ny=Math.cos(a);
     Object.assign(challenger,{x:pt.x+nx*175,y:pt.y+ny*175,a,speed:170,elimDistance:99,elimPrevP:p-.0015,
       elimPrevX:pt.x+nx*175-Math.cos(a)*9,elimPrevY:pt.y+ny*175-Math.sin(a)*9,
       elimTravelSinceCredit:14,offtrack:true,offtrackSeconds:.4,offtrackReturnGrace:.8,
       routePinch:null,respawnGrace:0,bridgeMissActive:false,bridgeLandingActive:false,tableFalling:0});
     incumbent.elimDistance=100;
     const dist=nearestCourse(challenger,points).distance;
     eliminationProgressUpdate(challenger,p,.04);
     const lead=eliminationCameraLeader();
     result={pass:lead.id===challenger.id&&challenger.elimDistance>100&&dist>151&&dist<=228,
       legalCutDistance:Math.round(dist),cameraLeader:lead.id,challenger:challenger.id,
       creditedProgress:Number(challenger.elimDistance.toFixed(2))};
   }finally{
     [challenger,incumbent].forEach((car,i)=>fields.forEach(k=>{
       if(snaps[i][k]===undefined)delete car[k];else car[k]=snaps[i][k];
     }));
     elimCameraId=oldCamera;elimCameraProgress=oldProgress;elimFocusWeight=oldFocus;
   }
   return result;
 }};
window.TTRDebug={
 getPickupRespawnSeconds:(n)=>window.TTRRacePickups.respawnSeconds(n),
 getPickupCooldowns:()=>race?.pickups.map(p=>p.cool),
 getPickupLayout:()=>race?.pickups.map(({x,y,segment,station,lane})=>({x,y,segment,station,lane})),
 getPhysicsProfiles:()=>profiles.map(pr=>({id:pr.id,...ttrCalibratedProfile(pr)})),
 getMenuClock:()=>({clock,phase:clock%TTRShowroom60.menuCycleSeconds,menuVisible:!$('screen').hidden,cycle:TTRShowroom60.menuCycleSeconds,hopPixels:TTRShowroom60.hopPixels}),
 testJamJarCollision:()=>{
   const jar=props.find(o=>o.type==='jam_spill_jar');if(!jar)return {pass:false,reason:'Jar not found'};
   const car={x:jar.x-55,y:jar.y,a:0,speed:100,width:36,length:62,jump:.45,jumpTotal:.45,jumpCd:0,hitVX:0,hitVY:0};
   const hit=contactWithProp(car,jar,{x:jar.x-110,y:jar.y});
   return {pass:jar.solid&&hit&&car.jump===0,solid:jar.solid,hit,airborneAfter:car.jump};
 },
 testMilkCupCollision:()=>{
    const bowl=props.find(o=>o.type==='milk_cereal_cup');if(!bowl)return {pass:false,reason:'cup not found'};
    const makeCar=(jump)=>({x:bowl.x-60,y:bowl.y,a:0,speed:105,width:36,length:62,
       jump,jumpTotal:jump,jumpCd:0,hitVX:0,hitVY:0});
    const grounded=makeCar(0),airborne=makeCar(.5);
    const old={x:bowl.x-105,y:bowl.y};
    const groundHit=contactWithProp(grounded,bowl,old);
    const airHit=contactWithProp(airborne,bowl,old);
    return {pass:!!(bowl.solid&&groundHit&&airHit&&airborne.jump===0),
      solid:bowl.solid,groundHit,airHit,airborneJumpAfter:airborne.jump,
      groundSeparation:Math.hypot(grounded.x-bowl.x,grounded.y-bowl.y)};
  },
 testOrangeCollision:()=>props.filter(o=>o.type==='orange'||o.type==='orange_bump').map(o=>{
   const c={x:o.x,y:o.y,a:0,speed:150,width:36,length:64,hitVX:0,hitVY:0,jump:.2,jumpTotal:.2,jumpCd:0};
   const hit=contactWithProp(c,o,{x:o.x-35,y:o.y});
   return {type:o.type,solid:o.solid,hit,jumpAfter:c.jump,displacement:Math.hypot(c.x-o.x,c.y-o.y)};
 }),
 getBreakfastPreview:()=>{
   const ox=155,oy=700,w=1000,h=600;const canvas=document.createElement('canvas');canvas.width=w;canvas.height=h;
   const ctx=canvas.getContext('2d');drawTrackBacking(ctx,track,ox,oy,w,h,0,0);
   drawTrackBacking(ctx,bridgeLayer,ox,oy,w,h,0,0);
   ctx.save();ctx.translate(-ox,-oy);
   props.filter(o=>o.type==='milk_cereal_cup').forEach(o=>drawMilkOverflow(ctx,o));
   props.filter(o=>o.x>ox-o.r&&o.x<ox+w+o.r&&o.y>oy-o.r&&o.y<oy+h+o.r).sort((a,b)=>a.y-b.y).forEach(o=>drawObstacle(ctx,o));
   ctx.restore();return canvas.toDataURL('image/png');
 },
 testMilkSlip:()=>{
   if(!race||milkCerealSpills.length<2)return false;
   const c=race.player,o=milkCerealSpills[1];c.x=o.x;c.y=o.y;c.speed=105;c.jump=0;c.slip=0;c.oilCooldown=0;c.oilSpin=0;
   c.respawnGrace=2;race.countdown=0;return true;
 },
 testImpactEjection:()=>{
   if(!race||race.cars.length<2)return false;
   race.countdown=0;
   const attacker=race.cars[0],victim=race.cars[1];
   attacker.x=WORLD_W-142;attacker.y=760;attacker.a=0;attacker.speed=270;
   victim.x=WORLD_W-82;victim.y=760;victim.a=0;victim.speed=0;
   for(const c of [attacker,victim]){
     c.hitVX=0;c.hitVY=0;c.hitYaw=0;c.impactGrace=0;
     c.offtrack=false;c.offtrackSeconds=0;c.offtrackEntry=null;
     c.auditP=.25;c.auditTravel=0;c.auditOutsideTime=0;c.respawnGrace=.4;
     c.tableFalling=0;c.tableFallImpact=false;c.jump=0;c.jumpCd=0;c.done=false;
   }
   return true;
 },
 getImpactEjection:()=>race?.cars.slice(0,2).map(c=>({id:c.id,x:c.x,y:c.y,falling:c.tableFalling||0,hitVX:c.hitVX||0,grace:c.impactGrace||0,respawns:c.shortcutRespawns||0})),
 testLegitimateInsideBend:(phase=.1,lateral=-112)=>{
  if(!race)return false;const c=race.player,q=trackPoint(phase),a=tangent(phase),nx=-Math.sin(a),ny=Math.cos(a);
  c.x=q.x+nx*lateral;c.y=q.y+ny*lateral;c.a=a;c.speed=91;c.p=phase;c.lastP=phase;c.jump=0;c.onBridge=false;c.rampEntryVisual=false;
  c.auditP=phase;c.auditTravel=0;c.auditCleanTime=0;c.auditOutsideTime=0;c.auditBridge=false;
  c.offtrack=false;c.offtrackEntry=null;c.offtrackSeconds=0;c.respawnGrace=0;c.bridgeMissActive=false;c.bridgeMissGrace=0;c.bridgeLandingActive=false;
  c.lastValidPosition={x:q.x,y:q.y,p:phase,a,speed:60,laps:c.lapsCompleted,flags:c.flags.slice()};race.countdown=0;return true;
 },
 testImpreciseBridgeLanding:(offset=64)=>{
  if(!race)return false;const c=race.player,q=shortcutPoint(.55),r=shortcutPoint(.57),a=Math.atan2(r.y-q.y,r.x-q.x);
  c.x=q.x-Math.sin(a)*offset;c.y=q.y+Math.cos(a)*offset;c.a=a;c.speed=88;c.jump=0;c.jumpCd=1.2;
  c.onBridge=true;c.bridgeOffSeconds=.19;c.bridgeMissActive=false;c.bridgeMissGrace=0;c.bridgeLandingActive=false;
  c.auditBridge=true;c.offtrack=false;c.offtrackEntry=null;c.respawnGrace=0;race.countdown=0;return true;
 },
 getVariantSprites:()=>race?.cars.map(c=>({id:c.id,model:c.profile.id,sprite:c.variantSprite||c.profile.id,color:c.variantAccent||c.profile.color})),testShowResults:()=>showResults(),testTableFall:()=>{if(!race)return false;race.countdown=0;const c=race.player;c.x=WORLD_W-18;c.y=Math.round(WORLD_H*.48);c.a=0;c.speed=60;return startTableFall(c);},getTableFall:()=>race?{left:race.player.tableFalling||0,impact:!!race.player.tableFallImpact,effects:race.effects.map(e=>e.kind)}:null,testRampContact:(offset=0,angleOffset=0,reverse=false)=>{const o=props.find(q=>q.type==='ramp');if(!o)return false;const ca=Math.cos(o.a),sa=Math.sin(o.a),al=-70;const c={x:o.x+ca*al-sa*offset,y:o.y+sa*al+ca*offset,a:o.a+angleOffset,speed:reverse?-150:150,jump:0,jumpCd:0,length:65};const next={...c,x:c.x+ca*65,y:c.y+sa*65};return K.rampLaunch(next,o,{x:c.x,y:c.y});},getBridgeState:()=>race?{onBridge:!!race.player.onBridge,takeoff:!!race.player.bridgeTakeoff,jump:race.player.jump||0,missGrace:race.player.bridgeMissGrace||0,missActive:!!race.player.bridgeMissActive,landingActive:!!race.player.bridgeLandingActive,falling:race.player.bridgeFalling||0,respawns:race.player.shortcutRespawns||0,speed:race.player.speed}:null,
 testKnifeJump:()=>{if(!race)return false;const c=race.player,o=props.find(q=>q.type==='knife'&&q.interactive);if(!o)return false;const ca=Math.cos(o.angle),sa=Math.sin(o.angle);const along=55,across=-50;c.x=o.x+ca*along-sa*across;c.y=o.y+sa*along+ca*across;c.a=tangent(o.segment);c.speed=132;c.jump=0;c.jumpCd=0;c.knifeCd=0;c.offtrack=false;c.bridgeMissActive=false;c.bridgeMissGrace=0;c.respawnGrace=0;race.countdown=0;return true;},
 testKnifeHandle:()=>{if(!race)return false;const c=race.player,o=props.find(q=>q.type==='knife'&&q.interactive);if(!o)return false;const ca=Math.cos(o.angle),sa=Math.sin(o.angle),along=-33,across=-51;c.x=o.x+ca*along-sa*across;c.y=o.y+sa*along+ca*across;c.a=tangent(o.segment);c.speed=125;c.jump=0;c.jumpCd=0;c.knifeCd=0;c.offtrack=false;c.bridgeMissActive=false;c.bridgeMissGrace=0;c.respawnGrace=0;race.countdown=0;return true;},
 testBridgeFall:()=>{if(!race)return false;const c=race.player,q=shortcutPoint(.55),r=shortcutPoint(.57),a=Math.atan2(r.y-q.y,r.x-q.x);c.x=q.x-Math.sin(a)*60;c.y=q.y+Math.cos(a)*60;c.a=a;c.speed=115;c.jump=0;c.jumpCd=.5;c.onBridge=true;c.bridgeOffSeconds=.16;c.offtrack=false;c.offtrackEntry=null;c.respawnGrace=0;c.bridgeMissGrace=0;race.countdown=0;return true;},
 getTraction:()=>race?{slip:race.player.slip,oilCooldown:race.player.oilCooldown||0,skidVX:race.player.skidVX||0,skidVY:race.player.skidVY||0}:null,
 testOilPlayer:()=>{if(!race||race.cars.length<2)return false;const c=race.player,q=trackPoint(.32);c.x=q.x;c.y=q.y;c.a=tangent(.32);c.speed=120;c.jump=0;c.slip=0;c.skidVX=0;c.skidVY=0;c.oilCooldown=0;c.bridgeMissActive=false;c.bridgeMissPenalty=0;c.bridgeMissGrace=0;c.offtrack=false;c.offtrackEntry=null;c.respawnGrace=0;c.auditP=.32;c.auditTravel=0;c.auditCleanTime=0;c.p=.32;c.lastP=.32;c.shortcutRespawns=0;c.oilSpin=0;
 c.lastValidPosition={x:c.x,y:c.y,p:.32,a:c.a,speed:60,laps:c.lapsCompleted,flags:c.flags.slice()};
 race.countdown=0;race.oils=[{x:c.x,y:c.y,r:34,t:9,owner:1,phase:0}];return true;},
 getCerealSpills:()=>milkCerealSpills.map(p=>({x:p.x,y:p.y,rx:p.rx,ry:p.ry,shape:p.spillShape,roadDistance:nearestCourse(p,points).distance})),
 getEliminationCamera:()=>({leaderId:elimCameraId,focusWeight:elimFocusWeight,camera:{x:camX,y:camY},gridLocked:race?.mode==='elimination'&&race.countdown>0}),
 testEliminationCameraSetup:(gap=55)=>{
  if(!race||race.mode!=='elimination')return false;
  // Deterministic frozen-grid camera diagnostic (available only via TTRDebug).
  const dist=Math.max(0,Number(gap)||0);race.countdown=999;race.elim.state='race';
  race.cars.forEach((c,i)=>{c.x=1080-i*dist;c.y=710+i*10;c.speed=0;c.elimDistance=1800-i*dist;
   c.eliminated=false;c.done=false;c.tableFalling=0;c.respawnGrace=0;});
  camX=950;camY=710;elimCameraId=null;elimFocusWeight=0;return true;
 },
 getOrangeRind:()=>props.filter(p=>p.type==='orange_bump').map(p=>({x:p.x,y:p.y,r:p.r,solid:p.solid,jump:p.jump})),
 getTrackMeta:()=>({jamPatch,courseYShift:K.COURSE_Y_SHIFT,crumbCount:K.crumbMarkers().length,worldW:WORLD_W,worldH:WORLD_H,length:TRACK_LENGTH,sections:sectionNames,sectionRanges,shortcutStart:shortcutFrom,shortcutEnd:shortcutTo,shortcut:shortcutSamples.map(q=>({x:q.x,y:q.y}))}),testEnterShortcut:()=>{if(!race)return false;const c=race.player,pt=shortcutPoint(.15),q=shortcutPoint(.19);c.x=pt.x;c.y=pt.y;c.a=Math.atan2(q.y-pt.y,q.x-pt.x);c.speed=160;c.respawnGrace=0;c.offtrack=false;c.offtrackEntry=null;race.countdown=0;return true;},teleportForCamera:(phase)=>{if(!race)return false;const c=race.player,p=trackPoint(phase);c.x=p.x;c.y=p.y;c.a=tangent(phase);c.speed=0;c.hitVX=c.hitVY=0;c.offtrack=false;return true;},getCamera:()=>({x:camX,y:camY,scale,viewportWidth:sw/scale,viewportHeight:sh/scale}),
 testFinishInnerLine:(offset=110)=>{if(!race)return false;const c=race.player,pt=trackPoint(0),a=tangent(0),nx=-Math.sin(a),ny=Math.cos(a),fx=Math.cos(a),fy=Math.sin(a);c.x=pt.x-fx*17+nx*offset;c.y=pt.y-fy*17+ny*offset;c.a=a;c.speed=160;c.flags=[true,true,true];c.lapGateBlocked=false;c.offtrack=false;c.respawnGrace=0;c.lastP=.966;c.p=.966;c.offtrackEntry=null;race.countdown=0;return true;},
 testCarAtEdge:()=>{if(!race)return false;const c=race.player;c.x=7;c.y=7;return true;},testCarStuck:()=>{if(!race)return false;const c=race.player;c.stuckAnchor={x:c.x,y:c.y};c.lastObstacleContact=race.time;c.obstacleStuckSeconds=2.56;return true;},getControls:()=>({...controls}),getSpoonStatus:()=>props.filter(o=>o.type==='spoon').map(o=>({x:o.x,y:o.y,interactive:!!o.interactive,solid:!!o.solid})),getCookieStyles:()=>props.filter(o=>o.type==='cookie').map(o=>o.cookieKind),getAssetStatus:()=>({...window.TTRAssets?.status}),
 testOilHit:()=>{if(!race||race.cars.length<2)return false;
   race.countdown=0;const oil={x:780,y:500,r:34,t:9,owner:0,phase:0};race.oils=[oil];
   const other=race.cars[1];other.x=oil.x;other.y=oil.y;other.speed=0;other.jump=0;other.slip=0;
   return true;},
 testUseItem:(kind='oil')=>{if(!race)return false;race.countdown=0;race.player.item=kind;useItem(race.player);return true;},
 getOilState:()=>race?{puddles:race.oils.map(o=>({x:o.x,y:o.y,r:o.r,t:o.t,deskDeck:!!o.deskDeck,bathBrushOil:!!o.bathBrushOil})),playerSlip:race.player.slip}:null,
 getPenaltyState:()=>race?{respawns:race.player.shortcutRespawns||0,offtrack:!!race.player.offtrack,lap:race.player.lapsCompleted,lapGateBlocked:!!race.player.lapGateBlocked,p:race.player.p,mugApexPassed:!!race.player.mugApexPassed}:null,
  testMugBendGate:(p,x,y,passed=false)=>{const at={x:x??trackPoint(p).x,y:y??trackPoint(p).y};return mugBendGate(nearestTrack(at,points),at,passed);},
 getTrackProps:()=>props.map(o=>({type:o.type,p:o.segment??null,x:o.x,y:o.y,a:o.a??o.angle,interactive:!!o.interactive,solid:!!o.solid,r:o.r,length:o.length||null,bladeInLane:o.bladeInLane||null})),
 testWideFinish:()=>{if(!race)return false;const c=race.player,p=.987,pt=trackPoint(p),a=tangent(p),nx=-Math.sin(a),ny=Math.cos(a);c.x=pt.x+nx*71;c.y=pt.y+ny*71;c.a=a;c.speed=225;c.lastP=p;c.p=p;c.flags=[true,true,true];c.lapGateBlocked=false;c.respawnGrace=0;c.offtrack=false;c.offtrackEntry=null;c.offtrackSeconds=0;c.stuckAnchor=null;race.countdown=0;return true;},
 testFinishSeam:()=>{if(!race)return false;const c=race.player,pos=trackPoint(.985),a=tangent(.985);c.x=pos.x;c.y=pos.y;c.a=a;c.speed=125;c.offtrack=false;c.offtrackEntry=null;c.offtrackSeconds=0;c.lastP=.985;c.p=.985;c.respawnGrace=0;return true;},
 testSeamOutside:(phase=.99)=>{if(!race)return false;const c=race.player,pt=trackPoint(phase),a=tangent(phase),nx=-Math.sin(a),ny=Math.cos(a);
  c.x=pt.x+nx*102;c.y=pt.y+ny*102;c.a=a;c.speed=0;c.offtrack=true;c.offtrackSeconds=.6;
  c.offtrackEntry={x:trackPoint(.975).x,y:trackPoint(.975).y,a:tangent(.975),p:.975,speed:50,laps:c.lapsCompleted,flags:c.flags.slice()};
  c.lastP=.975;c.p=.975;c.lapGateBlocked=true;c.maxInteriorCut=0;return true;},
 testReenterSeam:()=>{if(!race)return false;const c=race.player,pt=trackPoint(.02);c.x=pt.x;c.y=pt.y;c.a=tangent(.02);c.speed=0;return true;},

 testWideCorner:()=>{if(!race)return false;const c=race.player,pt=trackPoint(.07);
  c.lastValidPosition={x:pt.x,y:pt.y,a:tangent(.07),p:.07,speed:40,laps:c.lapsCompleted,flags:c.flags.slice()};
  c.x=86;c.y=1140;c.speed=0;c.offtrack=true;c.onBridge=false;c.bridgeOffSeconds=0;c.offtrackSeconds=1.01;
  c.offtrackEntry={...c.lastValidPosition};c.respawnGrace=0;c.maxInteriorCut=0;c.lapGateBlocked=true;race.countdown=0;return true;},
 testPickupApproach:()=>{if(!race)return false;const box=race.pickups[0],c=race.player;c.x=box.x;c.y=box.y;c.a=tangent(box.segment);c.speed=0;c.jump=0;c.jumpCd=0;c.item=null;box.cool=0;return true;},
 testRampApproach:()=>{if(!race)return false;const c=race.player,o=props.find(q=>q.type==='ramp');if(!o)return false;
   c.x=o.x-Math.cos(o.a)*70;c.y=o.y-Math.sin(o.a)*70;c.a=o.a;c.speed=148;c.jump=0;c.jumpCd=0;c.bridgeMissActive=false;c.bridgeMissGrace=0;c.offtrack=false;c.respawnGrace=0;race.countdown=0;return true;},
 testJamContact:()=>{if(!race)return false;const c=race.player;c.x=jamPatch.x;c.y=jamPatch.y;c.jump=0;c.jumpCd=0;c.speed=230;c.jamTimer=0;c.offtrack=false;c.respawnGrace=0;race.countdown=0;return true;},
 getJamState:()=>race?{jamTimer:race.player.jamTimer||0,speed:race.player.speed,inside:jamHit(race.player,jamPatch)}:null,
 getWorldData:()=>track.toDataURL('image/png'),forceFinish:(rank=1)=>{if(!race)return false;race.countdown=0;race.time=Math.max(race.time,35);race.cars.slice(1).forEach((v,i)=>{v.done=i<Math.max(0,rank-1);v.finishTime=v.done?race.time-4-i:null;});race.player.done=true;race.player.finishTime=race.time;return true;},teleportOfftrack:()=>{if(!race)return false;const c=race.player,pt=trackPoint(.22),a=tangent(.22);c.x=pt.x-Math.sin(a)*165;c.y=pt.y+Math.cos(a)*165;c.speed=85;return true;},testSpoonApproach:()=>{if(!race)return false;const o=props.find(o=>o.type==='spoon'&&o.solid),c=race.player;if(!o)return false;c.x=o.x-55*Math.cos(o.angle);c.y=o.y-55*Math.sin(o.angle);c.a=o.angle;c.speed=125;c.jump=0;c.jumpCd=0;c.spoonCd=0;return true;},simulate:(seconds=1)=>{for(let i=0;i<Math.round(seconds*60);i++)update(1/60);return race?.cars.map(c=>({id:c.id,progress:c.p,laps:c.lapsCompleted,speed:c.speed,done:c.done}));},testClaw:(withTarget=true)=>{if(!race||race.cars.length<2)return false;const c=race.player;
  const at=trackPoint(.74),aim=tangent(.74);c.x=at.x;c.y=at.y;c.a=aim;c.speed=75;c.jump=0;c.item='claw';c.claw=0;c.clawTarget=null;
  for(let i=1;i<race.cars.length;i++){const t=race.cars[i];const pt={x:c.x+Math.cos(aim)*97,y:c.y+Math.sin(aim)*97};t.x=i===1&&withTarget?pt.x:390+i*65;t.y=i===1&&withTarget?pt.y:245;t.a=i===1&&withTarget?tangent(.756):0;t.speed=i===1&&withTarget?50:0;t.done=false;}
  useItem(c);return {engaged:c.claw>0,remainingItem:c.item,target:c.clawTarget?.id??null,hint:$('hint').textContent};
 },
 testShortcut:(cut=true)=>{if(!race)return false;const c=race.player,pt=trackPoint(.15);
  c.lastValidPosition={x:pt.x,y:pt.y,a:tangent(.15),p:.15,speed:100,laps:c.lapsCompleted,flags:c.flags.slice()};
  c.x=cut?720:pt.x;c.y=cut?460:pt.y;c.a=0;c.speed=0;c.offtrack=false;c.offtrackSeconds=0;c.offtrackEntry=null;c.maxInteriorCut=0;
  return true;
 },
 testEarlyCornerCut:(from=.24,to=.36,travelled=380)=>K.illegalRouteGain(from,to,travelled,TRACK_LENGTH),testEarlyCutIntegration:()=>{if(!race)return null;const c=race.player,from=.24,to=.36;const pos=trackPoint(to),safe=trackPoint(from);
 c.lastValidPosition={x:safe.x,y:safe.y,a:tangent(from),p:from,laps:c.lapsCompleted,flags:c.flags.slice()};
 c.auditP=from;c.auditTravel=350;c.auditCleanTime=0;c.x=pos.x;c.y=pos.y;c.p=from;c.lastP=from;c.a=tangent(to);c.speed=0;c.offtrack=false;c.respawnGrace=0;race.countdown=0;
 const before=c.shortcutRespawns||0;update(1/60);return {before,after:c.shortcutRespawns||0,phase:c.p,expectedPhase:from};
},getRouteAudit:()=>race?{anchor:race.player.auditP,travel:race.player.auditTravel,p:race.player.p,penalties:race.player.shortcutRespawns||0,pinch:race.player.routePinch,stable:race.player.routeStableP}:null,getOilSpin:()=>race?{left:race.player.oilSpin||0,heading:race.player.a,slip:race.player.slip}:null,getGrid:()=>race?.cars.map(c=>({x:c.x,y:c.y,p:c.p,id:c.id})),version:'0.13.6.162',getAudioStatus:()=>SND.status(),getCars:()=>race?.cars.map(c=>({id:c.id,x:c.x,y:c.y,speed:c.speed,slip:c.slip,claw:c.claw,p:c.p,stuckTime:c.stuckTime,hitVX:c.hitVX,hitVY:c.hitVY})),getState:()=>race?{mode:race.mode,oilCount:race.oils.length,playerSlip:race.player.slip,lap:race.player.lapsCompleted,position:race.player.p,x:race.player.x,y:race.player.y,angle:race.player.a,speed:race.player.speed,camX,camY,scale,jump:race.player.jump,car:race.player.profile.id,checkpoint:race.player.flags.slice(),pickupCount:race.pickups.length,pickupSegments:race.pickups.map(p=>p.segment),pickupTypes:race.cars.map(c=>c.item),loading:!$('loadingTrack').hidden,carCount:race.cars.length,offtrack:race.player.offtrack,offtrackSeconds:race.player.offtrackSeconds,spoonCd:race.player.spoonCd,shortcutRespawns:race.player.shortcutRespawns||0,claw:race.player.claw,clawTargetId:race.player.clawTarget?.id??null}:null,start:mode=>initRace(mode||'race')};
})();
