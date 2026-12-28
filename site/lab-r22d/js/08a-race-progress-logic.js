/* Tiny Track Rivals — Fase 8A: checkpoint, giri, linea del traguardo.
 * Estrazione 1:1 da update(dt), senza cambiare regole, soglie o ordine delle chiamate.
 * Script classico; lo stato della gara resta nella closure del legacy. */
(()=>{'use strict';
window.TTRRaceProgress=Object.freeze({create(deps){
 const {getRace,nearestCourse,points,eliminationProgressUpdate,finishEdgeTolerance,
   finishLinePlane,trackPoint,tangent,showHint,t,SND}=deps;

 function updateCarProgress(c,dt,oldX,oldY){
 const race=getRace();
 // Checkpoint and three-lap progress.
 let closest=c.routeResolvedNear||nearestCourse(c,points),pr=closest.p;c.p=pr;const oldP=c.lastP;
 if(race.mode==='elimination')eliminationProgressUpdate(c,pr,dt);
 // Checkpoints demand valid forward road progress; finish has a generous gate across
 // the full usable width so an imperfect racing line does not forfeit the lap.
 const clearLane=!c.offtrack&&!c.bridgeMissActive&&!(c.respawnGrace>0)&&!(c.tableFalling>0);
 if(clearLane&&closest.distance<=150&&!c.seasonBranch){
   if(race.trackId==='box-di-biliardo'){
    if(pr>.88)c.lapGateBlocked=false;
    if(pr>.15&&pr<.23)c.flags[0]=true;
    if(c.flags[0]&&pr>.30&&pr<.38)c.flags[1]=true;
    if(c.flags[1]&&pr>.78&&pr<.88)c.flags[2]=true;
   }else{
   if(pr>.81)c.lapGateBlocked=false;
   if(pr>.17&&pr<.36)c.flags[0]=true;
   if(c.flags[0]&&pr>.43&&pr<.62&&!(race.trackId==='sofa-loop'&&c.sofaBranch))c.flags[1]=true;
   if(c.flags[1]&&pr>.68&&pr<.86)c.flags[2]=true;}
 }
 // True finish-line intersection from position, also if the inner racing line
 // makes nearest-track phase fail to wrap at this particular curve.
 // Outside the crumbs (road-edge distance 138), allow up to 48 additional
 // world units only at the finish and only before the respawn/cut threshold.
 // Checkpoints are still earned on road. This never grants a shortcut lap.
 const desk=['desk-drift','bagno-sprint','garage-grid','giardino-mini-gp','market-rush','sofa-loop'].includes(race.trackId)||!!window.TTRSeason?.has(race.trackId);
 const legalOuterFinish=!desk&&c.offtrack&&finishEdgeTolerance(c,closest);
 const finishSurfaceOk=clearLane||legalOuterFinish;
 const blockedGate=c.lapGateBlocked||!finishSurfaceOk;
 const gateReady=c.flags.every(Boolean);
 const planeCrossed=finishLinePlane({x:oldX,y:oldY},c,trackPoint(0),tangent(0),window.TTRSeason?.has(race.trackId)?window.TTRSeason.get(race.trackId).track.laneHalf+14:race.trackId==='giardino-mini-gp'?107:desk?140:186,blockedGate,gateReady,c.speed);
 // Legacy phase-based seam is retained for comparison in tests, NOT used for laps:
 // finishGateCrossing(oldP,pr,closest.distance,blockedGate,gateReady,c.speed)
 // R44 GP1: Race, career, online and elimination; time-trial records retain strict legal gate.
 const laundry=race.trackId==='laundry-slide'&&(race.mode==='race'||race.mode==='career'||race.mode==='online'||race.mode==='elimination');
 let recoveredFinish=false;
 if(laundry){const w=window.TTRSeason.get(race.trackId).track.laneHalf,origin=trackPoint(0),heading=tangent(0),fx=Math.cos(heading),fy=Math.sin(heading),along=(x,y)=>(x-origin.x)*fx+(y-origin.y)*fy,side=(x,y)=>Math.abs(-(x-origin.x)*fy+(y-origin.y)*fx),step=Math.hypot(c.x-oldX,c.y-oldY),before=along(oldX,oldY),after=along(c.x,c.y),forward=after>before,phaseNear=pr>.975||pr<.025,stableNear=oldP>.975||oldP<.025;
   const eligible=gateReady&&!c.lapGateBlocked&&!c.bridgeMissActive&&!c.respawnGrace&&!c.tableFalling&&!c.seasonBranch&&!c.seasonCandidate&&c.speed>12&&step>0&&step<=28&&phaseNear&&stableNear;
   let pending=c.gp1Finish;
   if(pending){pending.travel+=step;const valid=eligible&&forward&&pending.lap===c.lapsCompleted&&pending.recoveries===(c.shortcutRespawns||0)&&race.time-pending.time<=.65&&pending.travel<=145&&side(c.x,c.y)<=w+42&&after>0&&after<=145;
     if(!valid)c.gp1Finish=null;else if(clearLane&&closest.distance<=w+14&&pr<.025){recoveredFinish=true;c.gp1Finish=null;}
   }
   if(!planeCrossed&&!recoveredFinish&&!c.gp1Finish&&eligible&&c.offtrack&&(c.offtrackSeconds||0)<=.65&&forward&&before<=0&&after>0&&finishLinePlane({x:oldX,y:oldY},c,origin,heading,w+38,false,true,c.speed))c.gp1Finish={time:race.time,travel:0,lap:c.lapsCompleted,recoveries:c.shortcutRespawns||0};
   if(planeCrossed)c.gp1Finish=null;
   if((c===race.player||race.mode==='online'||race.r40Network)&&(recoveredFinish||before<=0&&after>0&&phaseNear)){const log=race.finishGateEvents??=[];if(log.length<80)log.push({car:c.id,time:+race.time.toFixed(3),lap:c.lapsCompleted+1,side:+side(c.x,c.y).toFixed(1),distance:+closest.distance.toFixed(1),offtrack:!!c.offtrack,flags:c.flags.slice(),blocked:!!c.lapGateBlocked,decision:recoveredFinish?'recovered':planeCrossed?'normal':c.gp1Finish?'pending':'rejected'});}
 }
 // Garden V2.1: the source has low traversable kerbs and a tight return bend.
 // A short continuous excursion across the shoulder at the finish is legal only
 // after the same vehicle, with all checkpoints, physically re-enters the road.
 // Record the last clear approach, then demand the real plane intersection and
 // bounded forward travel; teleports, distant arms or sustained excursions fail.
 let gardenFinish=false;
 if(race.chatTracksV1===true&&race.trackId==='giardino-mini-gp'){
   const w=window.TTRGardenTrack.laneHalf,o=trackPoint(0),a=tangent(0),fx=Math.cos(a),fy=Math.sin(a),along=(x,y)=>(x-o.x)*fx+(y-o.y)*fy,side=(x,y)=>Math.abs(-(x-o.x)*fy+(y-o.y)*fx),before=along(oldX,oldY),after=along(c.x,c.y),step=Math.hypot(c.x-oldX,c.y-oldY),route=c.gardenRoute;
   const legal=gateReady&&c.speed>12&&step>0&&step<=28&&after>before&&!c.gardenBranch&&!c.gardenCandidate&&!c.onBridge&&!c.bridgeMissActive&&!c.respawnGrace&&!c.tableFalling&&route&&!route.penalty&&!route.wrong&&!route.mismatch&&['road','shoulder'].includes(route.status)&&closest.distance<=w+30&&side(c.x,c.y)<=w+30&&(pr>.965||pr<.025)&&(oldP>.965||oldP<.025);
   let witness=c.gardenFinishV21;
   if(!legal||planeCrossed){c.gardenFinishV21=null;}
   else if(clearLane&&!c.lapGateBlocked&&pr>.965&&after<=0){
     c.gardenFinishV21={lap:c.lapsCompleted,recoveries:c.shortcutRespawns||0,time:race.time,travel:0,crossed:false};
   }else if(witness){
     witness.travel+=step;
     const valid=witness.lap===c.lapsCompleted&&witness.recoveries===(c.shortcutRespawns||0)&&race.time-witness.time<=.9&&witness.travel<=195&&(!witness.crossed||race.time-witness.crossAt<=.65&&witness.travel-witness.crossTravel<=145);
     if(!valid)c.gardenFinishV21=null;
     else{
       if(!witness.crossed&&before<=0&&after>0&&finishLinePlane({x:oldX,y:oldY},c,o,a,w+30,false,true,c.speed)){witness.crossed=true;witness.crossAt=race.time;witness.crossTravel=witness.travel;}
       if(witness.crossed&&clearLane&&route.status==='road'&&pr<.025&&after>0&&after<=145){gardenFinish=true;c.gardenFinishV21=null;}
     }
   }
 }
 const crossed=planeCrossed||recoveredFinish||gardenFinish;
 if(crossed){if(race.mode==='trial'&&c===race.player){const lap=race.trialSession?.completeLap(race.time,c);if(lap?.newBest){window.TTRModeTrial.saveLap(race);if(lap.number>1)SND.sfx('pickup');}}c.lapsCompleted++;c.flags=[false,false,false];c.mugApexPassed=false;c.lapGateBlocked=true;
   if(c.lapsCompleted>=3&&race.mode!=='elimination'){c.done=true;c.finishTime=race.time;}
   else if(c===race.player){SND.sfx('lap');}
 }
 c.lastP=pr;
 }
 return Object.freeze({updateCarProgress});
}});
})();
