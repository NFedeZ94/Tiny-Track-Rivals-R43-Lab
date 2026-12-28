/* Tiny Track Rivals — collisioni con ostacoli e tra veicoli; 14.22p: cue dei materiali.
 * Mantiene ordine, soglie e dipendenze della fase 9. */
(()=>{'use strict';
window.TTRRaceCollisions=Object.freeze({create(deps){
 const {getRace,props,contactWithProp,stuckRecoveryStep,recoverCar,resolveCarContacts,eliminationActive,edgeOfTable,startTableFall,SND,collisionSurface}=deps;
 // R21A: diagnostics only; never feed measurements back into physics.
 const states=new WeakMap(),round=v=>Number.isFinite(v)?+v.toFixed(3):null;
 const compact=o=>Object.fromEntries(Object.entries(o).map(([k,v])=>[k,typeof v==='number'?round(v):v&&typeof v==='object'?compact(v):v]));
 function telemetry(race,details){
  if(race.mode==='online')return;
  const s=race.vehicleCollisionSummary;if(!s)return;
  let state=states.get(race);if(!state){state={pairs:new Map(),pending:new Map()};states.set(race,state);Object.assign(s,{telemetryRevision:'R21A',incidentCount:0,incidents:[],incidentsDropped:0,groupGapSeconds:.35,recoveryMeaning:'first observed low residual hit velocity/yaw after last impulse; not proof of regained control',units:'world units/sec; yaw radians/sec; angle degrees'});}
  for(const h of details||[]){const key=JSON.stringify([h.a,h.b]);let e=state.pairs.get(key);if(!e||race.time-e.lastTime>.35){s.incidentCount++;e={id:s.incidentCount,firstTime:round(race.time),lastTime:round(race.time),steps:0,peakClosing:0,peakDeltaA:0,peakDeltaB:0,first:compact(h),peak:compact(h),outcomes:{}};if(s.incidents.length<180)s.incidents.push(e);else{s.incidentsDropped++;}state.pairs.set(key,e);}
   e.lastTime=round(race.time);e.steps++;if(h.closing>=e.peakClosing)e.peak=compact(h);e.peakClosing=Math.max(e.peakClosing,round(h.closing));e.peakDeltaA=Math.max(e.peakDeltaA,round(h.deltaA));e.peakDeltaB=Math.max(e.peakDeltaB,round(h.deltaB));
   for(const id of [h.a,h.b]){const prev=state.pending.get(id);if(prev&&prev!==e&&prev.outcomes[id]?.status==='pending')prev.outcomes[id]={status:'superseded-by-impact'};e.outcomes[id]={status:'pending'};state.pending.set(id,e);}
  }
  for(const c of race.cars){const e=state.pending.get(c.id);if(!e)continue;const elapsed=race.time-e.lastTime;if(c.tableFalling>0||c.bridgeFalling>0){if(e.outcomes[c.id]?.status!=='fall-observed')e.outcomes[c.id]={status:'fall-observed',seconds:round(elapsed)};if(elapsed>5)state.pending.delete(c.id);}else if(elapsed>=.35&&Math.hypot(c.hitVX||0,c.hitVY||0)<8&&Math.abs(c.hitYaw||0)<.08){e.outcomes[c.id]={status:'impact-residual-settled',seconds:round(elapsed)};state.pending.delete(c.id);}else if(c.done||c.eliminated||elapsed>5){e.outcomes[c.id]={status:'unresolved',seconds:round(elapsed)};state.pending.delete(c.id);}}
 }
 function noteRecovery(c,reason){const race=getRace(),state=race&&states.get(race),e=state?.pending.get(c.id);if(e){e.outcomes[c.id]={status:'respawn-observed',reason,seconds:round(race.time-e.lastTime),fallPreviouslyObserved:e.outcomes[c.id]?.status==='fall-observed'};state.pending.delete(c.id);}}
 const cues={'box-ball':'boxBall','desk-clip':'spoon','desk-pencil':'boxWood','desk-eraser':'boxRack','desk-highlighter':'boxChalk','desk-sharpener':'spoon','bath-soap':'slowSurface','bath-bottle':'boxBall','knife':'spoon','spoon':'spoon','toast':'boxWood','cookie':'boxRack','cookie_alt':'boxRack','cereal':'boxChalk','glass':'boxBall','plate_croissant':'boxBall'};
function handleObstacles(c,oldX,oldY,dt) {
 const race=getRace();
 let touchedObstacle=race.trackId==='box-di-biliardo'&&!!c.boxPropContact;c.boxPropContact=false;
 if(c.onBridge&&!(race.trackId==='playroom-panic'&&c.seasonBranch?.s?.tunnel)&&!(race.trackId==='lab-finale'&&c.seasonBranch?.s?.labDeck)){c.stuckAnchor=null;c.obstacleStuckSeconds=0;return;}
 for(const o of props){const reach=(o.type==='knife'?o.length||168:o.r||40)+(c.length||65)+18;if(Math.abs(o.x-c.x)>reach&&Math.abs(o.x-oldX)>reach||Math.abs(o.y-c.y)>reach&&Math.abs(o.y-oldY)>reach)continue;if(contactWithProp(c,o,{x:oldX,y:oldY})){
   touchedObstacle=true;
   if(c===race.player&&c.jump<=0&&race.time-(c.lastPropHit||-10)>.35){c.lastPropHit=race.time;SND.sfx(cues[o.type]||'impact');}
 }}
 const labDeck=race.trackId==='lab-finale'&&c.seasonBranch?.s?.labDeck,bt=labDeck?c.seasonBranch.t:null,prev=c.rc39LabProgress; c.rc39LabProgress=labDeck?{s:c.seasonBranch.s,t:bt}:null;const moving=labDeck&&prev?.s===c.seasonBranch.s&&bt-prev.t>.00012&&Math.hypot(c.x-oldX,c.y-oldY)>.3&&c.speed>18;if(moving){c.stuckAnchor=null;c.obstacleStuckSeconds=0;}else if(stuckRecoveryStep(c,dt,race.time,touchedObstacle))recoverCar(c,'stuck');
}
function handleCars() {
 const race=getRace();
 const active=race.mode==='elimination'?eliminationActive():race.cars;
 const narrow=race.trackId==='bagno-sprint'?window.TTRBathRules:race.trackId==='desk-drift'?window.TTRDeskRules:race.trackId==='garage-grid'?window.TTRGarageRules:race.trackId==='giardino-mini-gp'?window.TTRGardenRules:null;
 const before=narrow?active.map(c=>[c,narrow.contactSnapshot(c)]):[];
 const boxBefore=race.trackId==='box-di-biliardo'&&race.mode!=='online'?active.filter(c=>!c.boxTransit&&!c.done&&!c.eliminated&&Math.hypot(c.x-window.TTRBoxTrack.entryPocket.x,c.y-window.TTRBoxTrack.entryPocket.y)<180).map(c=>[c,c.x,c.y]):[];
 const contacts=resolveCarContacts(active,{protectBreakfastDeck:race.trackId==='colazione-turbo',surfaceOf:collisionSurface,diagnostics:true});
 for(const [c,x,y] of boxBefore)if(Math.hypot(c.x-x,c.y-y)>.6)c.boxTrafficContactAt=race.time;
 race.collisionCount=(race.collisionCount||0)+contacts.impacts;
 if(race.mode==='online'){
  const t=race.onlineContacts??={seq:0,impulses:0,layerRejected:0,maxDeltaV:0,events:[]};
  t.impulses+=contacts.impulses;t.layerRejected+=contacts.layerRejected;t.maxDeltaV=Math.max(t.maxDeltaV,contacts.maxDeltaV);
  for(const h of contacts.details){if(h.impulse<=24)continue;t.events.push({seq:++t.seq,time:+race.time.toFixed(3),a:h.a,b:h.b,impulse:+h.impulse.toFixed(2),type:h.type,deltaA:+h.deltaA.toFixed(2),deltaB:+h.deltaB.toFixed(2)});if(t.events.length>48)t.events.shift();}
 }
 if(contacts.impulses||contacts.layerRejected){const summary=race.vehicleCollisionSummary??={revision:'FIS05',impulseSteps:0,maxDeltaV:0,strongContacts:0,events:[],eventsDropped:0,layerRejected:0};summary.layerRejected+=contacts.layerRejected;summary.impulseSteps+=contacts.impulses;summary.maxDeltaV=Math.max(summary.maxDeltaV,contacts.maxDeltaV);summary.strongContacts+=contacts.hits.length;
 for(const h of contacts.hits){if(summary.events.length>=120){summary.eventsDropped++;continue;}summary.events.push({time:+race.time.toFixed(3),a:h.a,b:h.b,massA:h.massA,massB:h.massB,closing:+h.closing.toFixed(2),deltaA:+h.deltaA.toFixed(2),deltaB:+h.deltaB.toFixed(2)});}} // pair contacts per simulation step; not unique crashes

 if(narrow)for(const [c,old] of before)narrow.softenContact(c,old);
 for(const c of race.cars)if(!c.done&&!(c.tableFalling>0)&&edgeOfTable(c))startTableFall(c);
 telemetry(race,contacts.details);
 for(const hit of contacts.hits){race.effects.push({kind:'impactBurst',x:hit.x,y:hit.y,t:.32,ttl:.32,nx:hit.nx,ny:hit.ny,intensity:hit.intensity});}
 if(!window.TTR_PAGELESS&&window.TTRGameEffectsVisuals?.observeContacts){window.TTRGameEffectsVisuals.observeContacts(race,contacts.details,SND);}else if(contacts.impacts>0&&contacts.maxImpulse>24&&race.time-race.lastImpactSound>.24){SND.sfx('impact');race.lastImpactSound=race.time;}
}
 return Object.freeze({handleObstacles, handleCars,noteRecovery});
}});
})();
