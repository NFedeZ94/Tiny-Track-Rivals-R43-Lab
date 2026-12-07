/* Tiny Track Rivals — CPU recovery and tactical power-ups. */
(()=>{'use strict';
window.TTRRaceCPU=Object.freeze({create(deps){
 const {getRace,getOnlineSession,distance,recoverCar,clawTarget,props,useItem}=deps;
 function updateRecovery(c,dt){
  const race=getRace(),session=getOnlineSession(),K=window.TTRCore;
  if(race.mode==='online'?session?.members[c.id]:c===race.player){c.aiArcadeRecovery=null;c.reverseRecovery=0;return;}
  if(c.done||c.eliminated)return;
  const time=race.time,level=(race.aiFactor||1)<.95?0:(race.aiFactor||1)<1.1?1:2;
  const key=(race.elim?.round??0)+':'+c.lapsCompleted+':'+(c.shortcutRespawns||0);
  let s=c.aiArcadeRecovery;
  const reset=()=>{c.aiArcadeRecovery={key,x:c.x,y:c.y,still:0,tries:0,stage:'observe',since:time};c.reverseRecovery=0;c.stuckTime=0;return c.aiArcadeRecovery;};
  if(!s||s.key!==key)s=reset();
  // Airborne, scripted transit, narrow elevated decks and surface effects are handled
  // by existing circuit safety; never force a reverse manoeuvre in these states.
  if(c.onBridge||K.arcadeRecoveryProtected(c)){
    if(s.stage!=='observe')c.aiReverseAborted=(c.aiReverseAborted||0)+1;
    reset();c.aiProgressWindow=null;c.breakfastCupRecovery=null;c.aiRecoveryUntil=0;return;
  }
  const phase=K.mod(c.routeResolvedNear?.p??c.p,1);
  let w=c.aiProgressWindow;
  if(!w||w.key!==key)w=c.aiProgressWindow={key,p:phase,time};
  const advance=K.mod(phase-w.p,1),cup=race.trackId==='colazione-turbo'&&phase>=.205&&phase<=.345;
  if(c.breakfastCupRecovery&&(!cup||time>=c.breakfastCupRecovery.until))c.breakfastCupRecovery=null;
  if(advance>.008&&advance<.5){w.p=phase;w.time=time;w.attempted=false;c.breakfastCupRecovery=null;if(s.stage==='observe')c.aiRecoveryUntil=0;}
  else if(time-w.time>2.6&&!w.attempted){
    w.attempted=true;c.tryShortcut=false;c.deskTry=false;c.aiPassUntil=0;c.aiOilSeen=null;c.aiRecoveryUntil=time+3.1;
    if(cup)c.breakfastCupRecovery={targetP:K.mod(phase+.015,1),until:time+3.1,lap:c.lapsCompleted,round:race.elim?.round,recoveries:c.shortcutRespawns||0};
  }
  const fx=Math.cos(c.a),fy=Math.sin(c.a);
  const live=o=>o!==c&&!o.done&&!o.eliminated&&!o.onBridge&&!(o.jump>0)&&!(o.boxTransit>0);
  const local=o=>{const x=o.x-c.x,y=o.y-c.y;return {f:x*fx+y*fy,l:-x*fy+y*fx};};
  const behind=o=>{const {f,l}=local(o),long=((c.length||45)+(o.length||2*(o.r||20)))*.5+24,wide=((c.width||35)+(o.width||2*(o.r||20)))*.5+5;return f<0&&f>-long&&Math.abs(l)<wide;};
  const rearBlocked=()=>race.cars.some(o=>live(o)&&behind(o))||props.some(o=>o.solid&&behind(o));
  const queued=()=>race.cars.some(o=>{if(!live(o)||o.speed<=25)return false;const {f,l}=local(o);return f>0&&f<85&&Math.abs(l)<((c.width||35)+(o.width||35))*.5+8;});
  const speed=Math.abs(c.speed||0),limit=c.profile.max*.10,threshold=[1.2,1.0,.8][level];
  if(s.stage==='reverse'){
    if(c.reverseRecovery>0&&c.speed<=limit&&!rearBlocked())return;
    if(c.reverseRecovery>0)c.aiReverseAborted=(c.aiReverseAborted||0)+1;
    c.reverseRecovery=0;s.stage='forward';s.x=c.x;s.y=c.y;s.until=time+1.35;return;
  }
  if(s.stage==='forward'){
    if(c.speed>limit&&distance(c,s)>35){c.aiReverseSuccess=(c.aiReverseSuccess||0)+1;reset();return;}
    if(time<s.until)return;
    c.aiReverseFailures=(c.aiReverseFailures||0)+1;s.stage='observe';s.x=c.x;s.y=c.y;s.still=0;
  }
  if(distance(c,s)>12||speed>limit){s.x=c.x;s.y=c.y;s.still=0;s.tries=0;s.since=time;c.stuckTime=0;return;}
  if(queued()){s.still=0;s.since=time;c.stuckTime=0;return;}
  s.still+=dt;c.stuckTime=s.still;
  if(s.still>=threshold&&s.tries<2&&!rearBlocked()){
    s.stage='reverse';s.tries++;c.aiReverseStarts=(c.aiReverseStarts||0)+1;c.reverseRecovery=[.65,.75,.85][level];
    c.tryShortcut=false;c.deskTry=false;c.aiPassUntil=0;c.aiOilSeen=null;c.aiRecoveryUntil=time+3;return;
  }
  if(time-s.since>6&&s.still>=threshold){recoverCar(c,'cpu-stuck');c.speed=48;c.aiArcadeRecovery=null;c.reverseRecovery=0;c.aiProgressWindow=null;c.breakfastCupRecovery=null;c.aiRecoveryUntil=0;c.stuckTime=0;}
 }
function tacticalTurboSafe(c,race){
 const K=window.TTRCore,T=window.TTRSeason?.has(race.trackId)?window.TTRSeason.get(race.trackId).track:race.trackId==='sofa-loop'?window.TTRSofaTrack:race.trackId==='market-rush'?window.TTRMarketTrack:race.trackId==='giardino-mini-gp'?window.TTRGardenTrack:race.trackId==='garage-grid'?window.TTRGarageTrack:race.trackId==='desk-drift'?window.TTRDeskTrack:race.trackId==='bagno-sprint'?window.TTRBathTrack:race.trackId==='box-di-biliardo'?window.TTRBoxTrack:null;
 if(c.seasonAim||c.seasonCandidate||c.onBridge||c.jump>0||c.slip>.1||c.oilSpin>0||c.boost>0||c.respawnGrace>0||c.reverseRecovery>0||c.aiRecoveryUntil>race.time||c.aiOilSeen||c.deskTry||c.tryShortcut||c.boxTryPocket||c.boxTransit>0||c.bridgeExitVisual>0||c.deskExitRamp||c.jamTimer>0)return false;
 const p=c.routeStableP??c.p,point=T?T.point:K.trackPoint,tangent=T?T.tangent:K.tangent,length=T?T.length:K.TRACK_LENGTH;
 if(T?.brush&&p>T.brush.start-.045&&p<T.brush.end+.007)return false;
 if(race.trackId==='giardino-mini-gp'&&(c.gardenAim||T.shortcuts.some(b=>Math.abs(window.GardenRules.diff(p,b.entry))<.025||Math.abs(window.GardenRules.diff(p,b.exit))<.012)))return false;
 const horizon=Math.max(150,c.speed*.85),a=tangent(p),fx=Math.cos(c.a),fy=Math.sin(c.a);
 if(Math.abs(K.angleDiff(a,c.a))>.35)return false;
 for(const d of [horizon*.45,horizon*.85,horizon*1.15]){
  const phase=K.mod(p+d/length,1),q=point(phase);
  if(Math.abs(K.angleDiff(tangent(phase),a))>.46||T?.wet?.(q)||T?.pockets?.some(o=>distance(o,q)<(o.r||30)+45))return false;
  if(props.some(o=>o.solid&&distance(o,q)<(o.r||25)+40))return false;
 }
 const ahead=o=>{const dx=o.x-c.x,dy=o.y-c.y,f=dx*fx+dy*fy,l=-dx*fy+dy*fx;return f>0&&f<horizon&&Math.abs(l)<52;};
 if(race.cars.some(o=>o!==c&&!o.done&&!o.eliminated&&!o.boxTransit&&!!o.onBridge===!!c.onBridge&&ahead(o)&&o.speed<c.speed+25))return false;
 if(race.oils?.some(o=>o.owner!==c.id&&(o.t??1)>0&&ahead(o)&&(race.trackId!=='desk-drift'||!o.deskDeck)))return false;
 return true;
}
function useTacticalPowerup(c) {
 const race=getRace(),onlineSession=getOnlineSession();
 if(c===race.player||(race.mode==='online'&&onlineSession?.members[c.id])||!c.item)return;
 if(race.mode==='online'){const f=1;if(c.item==='turbo'&&c.speed>95&&Math.random()<.005*f)useItem(c);else if(c.item==='oil'&&Math.random()<.0008*f)useItem(c);else if(c.item==='claw'&&clawTarget(c,race.cars,props,162,.30)&&Math.random()<.09*f)useItem(c);return;}
 const level=race.careerBoss===true&&race.trackId==='lab-finale'&&c.profile.id==='neon'?2:race.aiFactor<.95?0:race.aiFactor<1.1?1:2;
 if((c.aiItemCheckAt||0)>race.time)return;
 c.aiItemCheckAt=race.time+[.95,.48,.10][level]+Math.random()*.12;
 if(c.item==='turbo'){
   const aligned=Math.abs(c.steer||0)<[.35,.48,.58][level];
   if(c.speed>95&&aligned&&!c.onBridge&&(level===2?tacticalTurboSafe(c,race):Math.random()<[.25,.65][level]))useItem(c);
 }else if(c.item==='oil'){
   const behind=race.cars.some(o=>o!==c&&!o.done&&!o.eliminated&&!o.onBridge&&Math.hypot(o.x-c.x,o.y-c.y)<175&&(o.x-c.x)*Math.cos(c.a)+(o.y-c.y)*Math.sin(c.a)<-20);
   const pursuing=level===2&&race.cars.some(o=>o!==c&&!o.done&&!o.eliminated&&!o.boxTransit&&!!o.onBridge===!!c.onBridge&&distance(c,o)<245&&(o.x-c.x)*Math.cos(c.a)+(o.y-c.y)*Math.sin(c.a)<-20&&Math.abs(-(o.x-c.x)*Math.sin(c.a)+(o.y-c.y)*Math.cos(c.a))<65);
   if((!c.onBridge&&behind||pursuing&&(race.trackId==='desk-drift'||!c.onBridge))&&Math.random()<[.25,.65,.95][level])useItem(c);
 }else if(c.item==='claw'&&clawTarget(c,race.cars,props,162,.30)&&Math.random()<[.25,.65,.95][level])useItem(c);
}
 return Object.freeze({updateRecovery,useTacticalPowerup});
}});
})();
