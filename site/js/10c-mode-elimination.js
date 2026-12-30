/* Tiny Track Rivals — Fase 10c: regole Eliminazione e stato delle manche. */
(()=>{'use strict';
 // R40, the owner's rule. With two cars left the view closes in after 15, 30 and 45 seconds; after a minute who is ahead has the point. It depends on the
 // race clock alone, so that phone, server and replay close together. What the view gives up, it gives up behind the leader: the road ahead stays in sight.
 const CLOSING=Object.freeze({every:15,ease:1.1,zoom:Object.freeze([1,.88,.78,.69]),ahead:Object.freeze([0,30,55,80])});
 function closing(duel){
  const {every,ease,zoom,ahead}=CLOSING,t=duel||0,step=Math.min(zoom.length-1,Math.floor(t/every)),u=Math.min(1,(t-step*every)/ease),s=u*u*(3-2*u);
  const at=list=>step?list[step-1]+(list[step]-list[step-1])*s:list[0];
  return {step,zoom:at(zoom),ahead:at(ahead)};
 }
 // Four small marks under the points fill up as the minute goes by. The last one always means the same: when it is full, who is ahead has the point. With
 // only CPU cars left there is just that one to go. No words.
 const minute=e=>!e?0:e.unattended>0?3*CLOSING.every+e.unattended:e.duel||0;
 let marks=null,parts=[],shown='';
 function clock(duel,under){
  const now=duel>0?Math.min(4,duel/CLOSING.every):0,sign=now?now.toFixed(2):'';if(sign===shown)return;
  if(!now){shown='';if(marks)marks.style.display='none';return;}
  if(!marks){marks=document.createElement('div');marks.id='elimClock';marks.setAttribute('aria-hidden','true');
   Object.assign(marks.style,{position:'fixed',left:'50%',transform:'translateX(-50%)',width:'116px',height:'6px',gap:'4px',zIndex:'10',pointerEvents:'none'});
   parts=[0,1,2,3].map(i=>{const p=document.createElement('i');Object.assign(p.style,{flex:'1',borderRadius:'3px',boxSizing:'border-box',border:'1px solid #0b1430',backgroundColor:'#0b1430b8',backgroundRepeat:'no-repeat',
    backgroundImage:i<3?'linear-gradient(#ffdc42,#ffdc42)':'linear-gradient(#ff7a3c,#ff7a3c)'});marks.appendChild(p);return p;});document.body.appendChild(marks);}
  if(!shown){marks.style.display='flex';marks.style.top=Math.round((under?.getBoundingClientRect?.().bottom||44)+5)+'px';}
  shown=sign;parts.forEach((p,i)=>{p.style.backgroundSize=(100*Math.max(0,Math.min(1,now-i))).toFixed(1).replace('.0','')+'% 100%';});
 }
 window.TTRModeElimination=Object.freeze({
  closing,clock,minute,
  settings(cfg,selectedCar){return {
   num:Number(cfg?.racers||4),pr:selectedCar,
   aiFactor:Number(cfg?.difficulty||1),auto:true
  };},
  initialState(num,goalInput,defaultGoal){return {
   goal:Math.max(3,Math.min(7,Number(goalInput||defaultGoal))),
   points:Array(num).fill(0),round:1,roundTime:0,state:'race',
   timer:0,winner:null,roundsCompleted:0,knockoutOrder:[],lastRoundOrder:[],events:[],eventsDropped:0
  };},
  create(deps){
   const {getRace,getI18N,K,SND,$,LANE_HALF,TRACK_LENGTH,nearestTrack,nearestTrackWindow,
    nearestCourse,tangent,points,elimBanner,elimDisplayName,refreshEliminationBoard,
    eliminationNewRound,eliminationCameraLeader,eliminationViewBounds,
    eliminationPhysicalOvertake,eliminationProjectedAhead,ELIM_RULES_TEST,
    hideEliminationUI,showResults}=deps;
function logEvent(kind,data={}){const race=getRace(),e=race.elim;if(!e)return;const log=e.events??=[];if(log.length>=1024){e.eventsDropped=(e.eventsDropped||0)+1;return;}log.push({kind,t:+race.time.toFixed(3),round:e.round,...data});}
function nextGridOrder(){const race=getRace(),ids=race.cars.map(c=>c.id);const ordered=(race.elim.lastRoundOrder||[]).filter((id,i,a)=>ids.includes(id)&&a.indexOf(id)===i);return [...ordered,...ids.filter(id=>!ordered.includes(id))];}
function recordGrid(){const race=getRace();race.elim.knockoutOrder=[];logEvent('grid',{order:[...race.cars].sort((a,b)=>a.gridSlot-b.gridSlot).map(c=>c.id)});}
function eliminationActive(){const race=getRace();return race.cars.filter(c=>!c.eliminated&&!c.done);}

function knockOutElimination(c,reason='distacco'){const race=getRace();
 if(!race||race.mode!=='elimination'||race.elim.state!=='race'||c.eliminated||c.done)return false;
 const e=race.elim;(e.knockoutOrder??=[]).push(c.id);logEvent('knockout',{car:c.id,reason,x:+c.x.toFixed(1),y:+c.y.toFixed(1),progress:+(c.elimDistance||0).toFixed(2)});
 c.eliminated=true;c.done=true;c.speed=0;c.jump=0;c.boost=0;c.item=null;c.claw=0;c.clawTarget=null;
 race.effects.push({kind:'elimMark',text:'✕',color:'#ff7878',x:c.x,y:c.y,t:.84,ttl:.84,reason});
 if(c===race.player)SND.sfx('elimOut');
 refreshEliminationBoard();return true;
}

function tryCelebrationJingle(e,retry=false){
 const race=getRace(),round=e.round;const result=SND.playEliminationJingle?.(e.celebrationJingle)||{scheduled:!!SND.sfx(e.celebrationJingle),reason:'legacy-audio'};
 logEvent('celebration-audio',{winner:e.winner,jingle:e.celebrationJingle,retry,...result});
 if(!retry&&result.reason==='context-not-running'&&SND.unlock){
   e.celebrationAudioRetry=true;Promise.resolve(SND.unlock()).then(ok=>{if(getRace()===race&&race.elim===e&&e.round===round&&e.state==='celebration'&&e.winner===e.celebrationAudioWinner&&e.timer>e.celebrationDuration-.75&&e.celebrationAudioRetry){e.celebrationAudioRetry=false;if(ok)tryCelebrationJingle(e,true);else logEvent('celebration-audio-resume',{winner:e.winner,resumed:false});}}).catch(()=>{});
 }
}
function awardEliminationPoint(winner){const race=getRace();const I18N=getI18N();
 const e=race.elim;if(e.state!=='race'||eliminationActive().length!==1||winner.eliminated||winner.done)return false;
 e.lastRoundOrder=[...(e.knockoutOrder||[]).filter(id=>id!==winner.id),winner.id];logEvent('point',{winner:winner.id,order:[...e.lastRoundOrder]});
 const physicalNearest=nearestTrack(winner,points);
 const near=physicalNearest.distance<=LANE_HALF+130?physicalNearest:nearestTrackWindow(winner,points,winner.p,.07);
 e.restartPhase=Number.isFinite(near.p)?near.p:winner.p;
 e.restartWorld={x:winner.x,y:winner.y};
 e.state='celebration';e.winner=winner.id;e.points[winner.id]++;e.roundsCompleted++;
 if(race.careerV2){const c=race.player;race.careerV2Rounds.push({winner:winner.id,order:[...e.lastRoundOrder],respawns:c.shortcutRespawns||0,failed:c.shortcutFailed||0,shortcuts:c.shortcutCompleted||0,boxPasses:c.boxPasses||0,pickups:c.pickupsCollected||0,ballHits:c.environmentBallHits||0,oilHits:c.oilHits||0,coneHits:c.garageConeHits||0,cableHits:c.sofaCableHits||0,environmentContacts:c.environmentContacts||0});}
 const final=e.points[winner.id]>=e.goal;e.celebrationDuration=final?3.4:2.2;e.timer=e.celebrationDuration;
 e.celebrationRendered=false;e.celebrationAudioRetry=false;e.celebrationAudioWinner=winner.id;e.celebrationJingle=final?'victoryJingle':'elimPoint';
 winner.elimCelebration=1.56;race.oils=[];SND.stopMusic();
 logEvent('celebration-start',{winner:winner.id,animationSeconds:1.56,duration:e.timer});tryCelebrationJingle(e);
 const lang=I18N.lang||'it';
 $('elimBannerTitle').textContent=e.points[winner.id]>=e.goal?'VITTORIA!':'PUNTO! +1';
 $('elimBannerSub').textContent=`${winner.profile.name} · ${elimDisplayName(winner)} · ${e.points[winner.id]} / ${e.goal}`;
 elimBanner.style.display='flex';refreshEliminationBoard();
 return true;
}

// RC33_SHORTCUT_PROGRESS_BEGIN
// RC33: the track-local verifier already validates approach, branch motion and merge.
// A legal shortcut maps fewer physical metres to a longer canonical race arc.
// Do not re-project that arc onto a nearby road. Historical certified proofs retain their rule.
function shortcutCameraV1(){const r=getRace();return r.elimNativeCameraV1||!r.proof&&!r.certifiedCareer&&!r.careerV2;}
function creditVerifiedShortcut(c,near,prev){
 if(!shortcutCameraV1())return false;
 const garden=c.gardenBranch&&window.TTRGardenTrack?.shortcuts.find(b=>b.id===c.gardenBranch),active=c.seasonBranch||c.sofaBranch||garden,prior=c.elimSeasonCredit,completed=c.shortcutCompleted||0,recoveries=c.shortcutRespawns||0;
 if(active){
   const s=garden||active.s||window.TTRSofaTrack?.shortcut;
   if(!s||!near.shortcut||near!==c.routeResolvedNear||(!garden&&c.routeDecision!==(c.seasonBranch?'season-shortcut':'sofa-shortcut')))return true;
   if(active.bad>0||garden&&(c.gardenFall>0||c.gardenFallLatched||Math.abs(near.p-(s.entry+(s.exit-s.entry)*c.gardenBranchT))>1e-8)||!Number.isFinite(near.p)||Math.abs(near.p-c.routeStableP)>1e-8||near.p<s.entry-1e-8||near.p>s.exit+1e-8||prev<s.entry-.045||prev>s.exit+.022)return true;
   c.elimSeasonCredit={entry:s.entry,exit:s.exit,completed,recoveries,garden:!!garden};
 }else{
   if(!prior)return false;
   c.elimSeasonCredit=null;
   // Only the verifier's successful exit, never an abort or respawn, can close the arc.
   if(recoveries!==prior.recoveries||near.shortcut||near!==c.routeResolvedNear||!Number.isFinite(near.p)||Math.abs(near.p-c.routeStableP)>1e-8)return false;
   if(prior.garden&&c.routeDecision==='garden-branch-abort-road'){
     // Verified return to entry road removes any temporary branch advantage.
     if(near.p>=prev||near.p<prior.entry-.045||near.p>prior.entry+.075)return false;
   }else if((completed!==prior.completed+1&&!(prior.garden&&c.routeDecision==='garden-branch-exit-road'))||Math.abs(near.p-prior.exit)>(prior.garden?.025:.022)||prev<prior.entry-.045||prev>prior.exit+.025)return false;
 }
 c.elimDistance=(c.elimDistance||0)+((K.forwardProgress(prev,near.p)+.5)%1-.5)*TRACK_LENGTH;
 c.elimPrevP=near.p;c.elimTravelSinceCredit=0;return true;
}
// RC33_SHORTCUT_PROGRESS_END
function eliminationProgressUpdate(c,pr,dt){
 if(c.eliminated||c.done||c.tableFalling>0)return;
 const prev=c.elimPrevP??pr;
 const moved=Math.hypot(c.x-(c.elimPrevX??c.x),c.y-(c.elimPrevY??c.y));
 c.elimPrevX=c.x;c.elimPrevY=c.y;
 c.elimTravelSinceCredit=Math.min(240,(c.elimTravelSinceCredit||0)+moved);
 // The safety module owns legal route validation; a provisional pinch must never score.
 if(c.routePinch||c.bridgeMissActive)return;
 let near=c.routeResolvedNear||nearestCourse(c,points);
 if(creditVerifiedShortcut(c,near,prev))return;
 if(c.onBridge&&getRace().trackId==='colazione-turbo'){const bridge=K.shortcutNearest(c);if(bridge.distance<75)near=bridge;}
 else if(near.shortcut&&getRace().trackId==='colazione-turbo'){near=nearestTrackWindow(c,points,prev,.055);}
 const signed=(K.forwardProgress(prev,near.p)+.5)%1-.5;
 const distance=signed*TRACK_LENGTH;
 const budget=Math.max(28,c.elimTravelSinceCredit*3+20);
 if(near.distance>228||Math.abs(distance)>budget){
   // Reproject locally, rather than rebasing onto an unrelated neighbouring bend.
   if(c.onBridge)return;
   near=nearestTrackWindow(c,points,prev,.045);
 }
 const delta=((K.forwardProgress(prev,near.p)+.5)%1-.5)*TRACK_LENGTH;
 if(near.distance>228||Math.abs(delta)>budget)return;
 c.elimDistance=(c.elimDistance||0)+delta;c.elimPrevP=near.p;
 c.elimTravelSinceCredit=0;
}
function eliminationRanking(){
 const active=eliminationActive().sort((a,b)=>(b.elimDistance||0)-(a.elimDistance||0)||a.gridSlot-b.gridSlot||a.id-b.id);
 // Only local, legal, same-direction geometric overtakes can override a close progress ranking.
 for(let i=1;i<active.length;i++){let j=i;while(j>0){const a=active[j],b=active[j-1];if(a.onBridge||b.onBridge||a.deskExitRamp||b.deskExitRamp||a.boxTransit>0||b.boxTransit>0||shortcutCameraV1()&&(a.seasonBranch||b.seasonBranch||a.sofaBranch||b.sofaBranch))break;
 const gap=(b.elimDistance||0)-(a.elimDistance||0);if(gap>115||(!eliminationPhysicalOvertake(a,b)&&!eliminationProjectedAhead(a,b)))break;
 [active[j-1],active[j]]=[a,b];j--;}}
 return active;
}
// Two ways for a round to end by the clock, both counted in stretches of fifteen seconds (the owner's rule). Four stretches after only two cars are left, the
// view closing in at each one; one stretch after the last player is out, because nobody should wait for two CPU cars: who is ahead has the point. A slot stays
// the player's even while the CPU drives for somebody who lost the connection.
const UNATTENDED_SECONDS=CLOSING.every,DUEL_SECONDS=4*CLOSING.every;
function eliminationDeadline(ranked,leader,dt){const race=getRace(),e=race.elim,first=ranked[0],before=closing(e.duel).step;
 const human=c=>race.humanSlots?race.humanSlots.includes(c.id):c===race.player;
 e.unattended=ranked.some(human)?0:(e.unattended||0)+dt;
 e.duel=ranked.length===2&&!e.unattended?(e.duel||0)+dt:0;
 const now=closing(e.duel);
 if(now.step>before){logEvent('closing',{step:now.step});SND.sfx('elimClose');}
 if(now.ahead>0||e.aimX||e.aimY){ // where the view looks: ahead of the leader along the road, on a branch where the car points
  const a=leader.onBridge||leader.seasonBranch||leader.sofaBranch||leader.gardenBranch?leader.a:tangent(leader.routeStableP??leader.p),k=1-Math.exp(-dt*4);
  e.aimX=(e.aimX||0)+(Math.cos(a)*now.ahead-(e.aimX||0))*k;e.aimY=(e.aimY||0)+(Math.sin(a)*now.ahead-(e.aimY||0))*k;}
 if(e.unattended<UNATTENDED_SECONDS&&e.duel<DUEL_SECONDS||e.roundTime<ELIM_RULES_TEST.minimumRoundSeconds)return false;
 if(first.onBridge||first.bridgeFalling>0||first.bridgeLandingActive||first.boxTransit>0||first.jump>0||first.tableFalling>0||first.routePinch||first.respawnGrace>0||
  first.seasonBranch||first.sofaBranch||first.gardenBranch)return false; // the next round starts from where the winner is: wait until it is on the road
 for(const c of ranked.slice(1).reverse())knockOutElimination(c,'tempo');
 awardEliminationPoint(first);return true;
}
function eliminationEvaluate(dt){const race=getRace(),e=race.elim;
 if(e.state!=='race'||race.countdown>0)return;
 e.roundTime+=dt;
 const ranked=eliminationRanking();
 if(ranked.length===1){awardEliminationPoint(ranked[0]);return;}
 if(!ranked.length){eliminationNewRound();return;}
 const leader=eliminationCameraLeader();
 if(eliminationDeadline(ranked,leader,dt))return;
 // A close candidate must be resolved before off-screen timers can accumulate.
 if(e.cameraPending){for(const c of ranked){c.elimLag=0;c.elimProtection=Math.max(0,(c.elimProtection||0)-dt);}return;}
 // A pocket transit temporarily splits the field between distant track arms.
 // Suspend only off-screen KO timers until all cars have emerged.
 if(ranked.some(c=>c.boxTransit>0)){for(const c of ranked){c.elimLag=0;c.elimProtection=Math.max(0,(c.elimProtection||0)-dt);}return;}
 const view=eliminationViewBounds(),margin=ELIM_RULES_TEST.edgeMargin;
 // Match renderer world clamping. A car must be ENTIRELY outside both actual and settled camera views.
 const clampCenter=(x,h,w)=>Number.isFinite(w)?(h>=w/2?w/2:Math.max(h,Math.min(w-h,x))):x;
 const targetX=clampCenter(leader.x+(e.aimX||0),view.halfW,view.worldW),targetY=clampCenter(leader.y+(e.aimY||0),view.halfH,view.worldH);
 const settled=race.time-(e.lastLeaderSwitchTime??-999)>=ELIM_RULES_TEST.leaderSwitchGrace;
 const outside=(c,x,y)=>{const radius=Math.max(c.length||44,c.width||32)/2;return Math.abs(c.x-x)>view.halfW+margin+radius||Math.abs(c.y-y)>view.halfH+margin/(view.yScale||1)+radius;};
 const garden=race.trackId==='giardino-mini-gp';
 const transition=c=>!!(c.onBridge||c.bridgeFalling>0||c.bridgeFallAudit||c.bridgeLandingActive||c.deskExitRamp||c.bridgeExitVisual>0||c.boxTransit>0||c.jump>0||shortcutCameraV1()&&(c.seasonBranch||c.sofaBranch)||(garden&&(c.gardenBranch||c.gardenExitProtectedUntil>race.time)));
 // FIX21: the leader must be on a valid route. A camera following a car
 // sliding off a shortcut cannot knock out its rivals. After a valid merge,
 // require fresh off-screen evidence, not the pre-bridge accumulated timer.
 const leaderUnsafe=garden&&(leader.routePinch||leader.offtrack||leader.tableFalling>0||leader.respawnGrace>0||leader.elimProtection>0);
 const minGap=garden?Math.max(320,ELIM_RULES_TEST.trailGap||0)*closing(e.duel).zoom:80;
 const trailSeconds=garden?Math.max(.85,ELIM_RULES_TEST.sustainedTrailSeconds):ELIM_RULES_TEST.sustainedTrailSeconds;
 const knocked=[];
 for(const c of ranked){
   c.elimProtection=Math.max(0,(c.elimProtection||0)-dt);
   const gap=(leader.elimDistance||0)-(c.elimDistance||0);
   const safe=c!==leader&&e.roundTime>=ELIM_RULES_TEST.minimumRoundSeconds&&settled&&!leaderUnsafe&&!transition(c)&&!transition(leader)&&!c.tableFalling&&!c.routePinch&&!(c.respawnGrace>0)&&!(c.elimProtection>0)&&outside(c,view.x,view.y)&&outside(c,targetX,targetY)&&gap>minGap&&Math.hypot(c.x-leader.x,c.y-leader.y)>ELIM_RULES_TEST.physicalSeparation;
   c.elimLag=safe?(c.elimLag||0)+dt:0;
   if(safe&&c.elimLag>=trailSeconds)knocked.push(c);
 }
 // All qualifying racers are removed in the same step, furthest behind first.
 for(const c of knocked.reverse()){logEvent('visibility',{car:c.id,leader:leader.id,view:{x:+view.x.toFixed(1),y:+view.y.toFixed(1),halfW:+view.halfW.toFixed(1),halfH:+view.halfH.toFixed(1)},target:{x:+targetX.toFixed(1),y:+targetY.toFixed(1)},gap:+((leader.elimDistance||0)-(c.elimDistance||0)).toFixed(1)});knockOutElimination(c,'fuori schermo');}

 const active=eliminationActive();if(active.length===1)awardEliminationPoint(active[0]);
}

function eliminationEndPoint(dt){const race=getRace();
 const e=race.elim;if(e.state!=='celebration')return false;
 e.timer=Math.max(0,e.timer-dt);
 for(const c of race.cars)c.elimCelebration=Math.max(0,(c.elimCelebration||0)-dt);
 if(e.timer<=0){
  e.celebrationAudioRetry=false;logEvent('celebration-end',{winner:e.winner,rendered:!!e.celebrationRendered});
  if(e.points[e.winner]>=e.goal){race.finished=true;hideEliminationUI();showResults();}
  else eliminationNewRound();
 }
 return true;
}
   return Object.freeze({eliminationActive,knockOutElimination,awardEliminationPoint,
    eliminationProgressUpdate,eliminationRanking,eliminationEvaluate,eliminationEndPoint,nextGridOrder,recordGrid,logEvent});
  }
 });
})();
