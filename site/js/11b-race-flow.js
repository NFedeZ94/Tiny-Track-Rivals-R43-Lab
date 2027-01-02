/* Tiny Track Rivals — Fase 11b. Impostazioni modalità e collegamento risultati/menu/carriera.
 * Nessun cambiamento alle regole delle gare o al sistema di progressione.
 */
(()=>{'use strict';
 function careerDifficulty(state,medalCount){
  const wins=Math.max(0,Number(state.wins)||0),medals=medalCount?.(state)||0;
  return Math.min(1.13,.80+Math.min(12,wins)*.0125+Math.min(36,medals)*.005);
 }
 function modeSettings(mode,cfg,selectedCar,onlineSession,careerFactor){
  return mode==='race'?window.TTRModeRace.settings(cfg,selectedCar):
   mode==='trial'?window.TTRModeTrial.settings(selectedCar):
   mode==='elimination'?window.TTRModeElimination.settings(cfg,selectedCar):
   {num:mode==='online'&&onlineSession?onlineSession.capacity:mode==='career'?(window.TTRCareer?.getEvent()?.racers||4):Number(cfg?.racers||4),
    pr:selectedCar,aiFactor:mode==='career'?(window.TTRCareer?.getEvent()?.ai??careerFactor):1,auto:true};
 }
 const lapFields={shortcuts:'shortcutCompleted',boxPasses:'boxPasses',labRack:'careerLabRack',labGlass:'careerLabGlass',pickups:'pickupsCollected',cableHits:'sofaCableHits'};
 function captureCareerLap(race,c){
  if(race.mode!=='career'||c!==race.player||!Number.isInteger(c.lapsCompleted)||c.lapsCompleted<1||c.lapsCompleted>3)return;
  const rows=c.careerLapRows??=[];if(rows.length!==c.lapsCompleted-1)return;
  const last=c.careerLapTotals??={},now={},row={lap:c.lapsCompleted};
  for(const [key,field] of Object.entries(race.careerParityV1?{...lapFields,gardenBridge:"careerGardenBridge",gardenSaucer:"careerGardenSaucer"}:lapFields)){now[key]=Math.max(0,c[field]||0);row[key]=Math.max(0,now[key]-(last[key]||0));}
  c.careerLapTotals=now;rows.push(row);
 }
 // The race keeps its own record: the server works out the same one when it replays the commands (07b-career-proof.jsfrag).
 function keep(race,record,order){if(race.careerV2?.missionOrder===58&&Array.isArray(order))record.r58Order=order;race.careerRecord=record;return window.TTRCareer?.recordResult(record);}
 function recordCareerResult(race,c,place,racerCount,order){
 if(race.careerV2?.eventMode==='elimination'){
 if(!race.finished||race.careerRecorded)return null;race.careerRecorded=true;const e=race.careerV2,rows=race.careerV2Rounds||[],totals={};for(const k of ['respawns','failed','shortcuts','boxPasses','pickups','ballHits','oilHits','coneHits','cableHits','environmentContacts'])totals[k]=rows.reduce((n,r)=>n+(r[k]||0),0);
 return keep(race,{mode:'career',finished:true,careerVersion:2,eventMode:'elimination',laps:0,place,racerCount,trackIndex:e.index,trackId:e.trackId,boss:e.boss,carId:c.profile.id,opponentId:race.cars.find(v=>v!==c)?.profile.id,playerId:c.id,scores:[...race.elim.points],roundRows:rows,...(race.careerGateV2?{scene:race.careerScene||(race.careerFixedV3?'palco-r4-gate-v3':'palco-r4-gate-v2')}:{}),...totals},order);
 }
  if(race.mode!=='career'||!c.done||race.careerRecorded)return null;
  race.careerRecorded=true;
  return keep(race,{mode:'career',finished:true,...(race.careerV2?{careerVersion:2,eventMode:'race'}:{}),laps:c.lapsCompleted,place,racerCount,
   trackIndex:race.trackIndex,trackId:race.trackId,boss:race.careerBoss===true,opponentId:race.cars.find(v=>v!==c)?.profile.id,carId:c.profile.id,respawns:c.shortcutRespawns||0,pickups:race.careerStats?.pickups||0,shortcuts:c.shortcutCompleted||0,boxPasses:c.boxPasses||0,labRack:c.careerLabRack||0,labGlass:c.careerLabGlass||0,clipHits:c.deskClipHits||0,cableHits:c.sofaCableHits||0,coneHits:c.garageConeHits||0,
   ...(race.careerGateV2?{scene:race.careerScene||(race.careerFixedV3?'palco-r4-gate-v3':'palco-r4-gate-v2'),...(race.trackId==='desk-drift'?{deskObstacleHits:c.deskObstacleHits||0}:{})}:race.trackId==='desk-drift'&&race.scene3d==='palco-r4'?{scene:'palco-r4',deskObstacleHits:c.deskObstacleHits||0}:{}),
   lapRows:(c.careerLapRows||[]).map(r=>({...r})),failed:(c.shortcutFailed||0)+(c.careerBreakfastMisses||0),oilHits:c.oilHits||0,environmentContacts:c.environmentContacts||0,ballHits:c.environmentBallHits||0,turbos:race.careerStats?.turbos||0,oils:race.careerStats?.oils||0,claws:race.careerStats?.claws||0,...(race.careerParityV1?{shields:race.careerStats.shields||0}:{})},order);
 }
 function resultActions(mode,nav){
  return {
   again:()=>{if(mode==='online'){nav.onlineQuit();nav.mainMenu();nav.onlineOpenPanel();}else nav.openCircuitLoading(mode);},
   toMenu:mode==='career'?()=>{nav.mainMenu();nav.openCareer();}:nav.mainMenu
  };
 }
 window.TTRRaceFlow=Object.freeze({careerDifficulty,modeSettings,captureCareerLap,recordCareerResult,resultActions});
})();
