/* Tiny Track Rivals — CPU recovery and tactical power-ups. */
(()=>{'use strict';
window.TTRRaceCPU=Object.freeze({create(deps){
 const {getRace,getOnlineSession,distance,recoverCar,clawTarget,props,useItem}=deps;
 // R45 C3: distinguish actual forward motion from wheel spin, repeated pushing,
 // rocking and small heading changes. Observe world-space motion, not engine speed alone.
 function updateRecovery(c,dt){
  const race=getRace(),session=getOnlineSession(),K=window.TTRCore;
  if(race.mode==='online'?session?.members[c.id]:c===race.player){c.aiArcadeRecovery=null;c.reverseRecovery=0;return;}
  if(c.done||c.eliminated){c.aiArcadeRecovery=null;c.reverseRecovery=0;return;}
  const time=race.time,level=(race.aiFactor||1)<.95?0:(race.aiFactor||1)<1.1?1:2,mid=race.aiFactor===1.075&&['race','elimination'].includes(race.mode)&&!race.careerV2&&!race.careerParityV1&&!race.certifiedCareer&&!race.tutorial;
  const key=(race.elim?.round??0)+':'+c.lapsCompleted+':'+(c.shortcutRespawns||0);
  const phase=K.mod(c.routeResolvedNear?.p??c.routeStableP??c.p,1);
  const T=window.TTRSeason?.has(race.trackId)?window.TTRSeason.get(race.trackId).track:({
    'sofa-loop':window.TTRSofaTrack,'market-rush':window.TTRMarketTrack,'giardino-mini-gp':window.TTRGardenTrack,
    'garage-grid':window.TTRGarageTrack,'desk-drift':window.TTRDeskTrack,'bagno-sprint':window.TTRBathTrack,'box-di-biliardo':window.TTRBoxTrack
  })[race.trackId];
  const trackLength=T?.length||K.TRACK_LENGTH||6000;
  const size=c.length||45,limit=c.profile.max*.10;
  const point=()=>({t:time,x:c.x,y:c.y,a:c.a,p:phase});
  let s=c.aiArcadeRecovery;
  const reset=()=>{c.aiArcadeRecovery={key,samples:[point()],tries:0,stage:'observe',since:time,still:0};c.reverseRecovery=0;c.stuckTime=0;return c.aiArcadeRecovery;};
  if(!s||s.key!==key||!s.samples||time<s.samples[0].t)s=reset();
  const clear=()=>{reset();c.aiProgressWindow=null;c.breakfastCupRecovery=null;c.aiRecoveryUntil=0;};
  if(c.onBridge||K.arcadeRecoveryProtected(c)){
    if(s.stage==='brake'||s.stage==='reverse')c.aiReverseAborted=(c.aiReverseAborted||0)+1;
    clear();return;
  }
  // Retain original forward rejoin guidance, even where reverse is unsafe.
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
  const behind=o=>{const {f,l}=local(o),long=(size+(o.length||2*(o.r||20)))*.5+24,wide=((c.width||35)+(o.width||2*(o.r||20)))*.5+5;return f<0&&f>-long&&Math.abs(l)<wide;};
  // Check the actual projected support on the new suspended rulers before backing up.
  const unsafeDeck=()=>{const G=window.TTRR45Desk;if(race.trackId!=='desk-drift'||!G)return false;
    for(const d of [0,12,24,36])if(!G.fits({...c,x:c.x-fx*d,y:c.y-fy*d}))return true;return false;};
  const rearBlocked=()=>race.cars.some(o=>live(o)&&behind(o))||props.some(o=>o.solid&&behind(o))||unsafeDeck();
  const queued=()=>race.cars.some(o=>{if(!live(o)||o.speed<=12||Math.abs(K.angleDiff(o.a,c.a))>.6)return false;const {f,l}=local(o);return f>0&&f<85&&Math.abs(l)<((c.width||35)+(o.width||35))*.5+8;});
  const sample=point(),last=s.samples.at(-1);
  if(time-last.t>=.095){s.samples.push(sample);while(s.samples.length>2&&time-s.samples[1].t>2.5)s.samples.shift();}
  const measure=seconds=>{
    const all=[...s.samples,sample];let i=0;while(i+1<all.length&&time-all[i+1].t>=seconds)i++;
    const first=all[i],elapsed=time-first.t;let path=0,progress=0,turn=0,radius=0;
    for(let j=i+1;j<all.length;j++){const a=all[j-1],b=all[j],d=Math.hypot(b.x-a.x,b.y-a.y);path+=d;
      // Signed wrap-aware route progress, bounded by actual displacement; reject phase jumps.
      const dp=(K.mod(b.p-a.p+.5,1)-.5)*trackLength;if(Math.abs(dp)<=d*2.5+6)progress+=dp;
      turn+=Math.abs(K.angleDiff(b.a,a.a));radius=Math.max(radius,Math.hypot(b.x-first.x,b.y-first.y));}
    const net=Math.hypot(sample.x-first.x,sample.y-first.y);return {elapsed,path,progress,turn,radius,net,efficiency:net/Math.max(1,path)};
  };
  const observe=(mid?1.5:[1.8,1.6,1.4][level]),m=measure(observe);
  const slow=measure((mid?.9:[1.2,1.0,.8][level]));
  const useful=q=>q.progress>Math.max(3,Math.min(size*.22,q.path*.13))&&q.net>size*.10;
  const blockedSlow=slow.elapsed>=(mid?.9:[1.2,1.0,.8][level])-.001&&slow.net<size*.20&&slow.radius<size*.32&&!useful(slow);
  const ineffective=m.elapsed>=observe-.001&&!useful(m)&&(
    m.radius<size*.55 || (m.efficiency<.36&&m.net<size*.85) || (m.turn>2.4&&m.net<size*.90&&m.efficiency<.70));
  const blocked=blockedSlow||ineffective;
  const rejoin=()=>{c.tryShortcut=false;c.deskTry=false;c.aiPassUntil=0;c.aiOilSeen=null;c.aiRecoveryUntil=time+3;};
  const forward=()=>{c.reverseRecovery=0;s.stage='forward';s.samples=[point()];s.until=time+1.35;};
  if(s.stage==='reverse'){
    if(c.reverseRecovery>0&&c.speed<=limit&&!rearBlocked()&&!queued())return;
    if(c.reverseRecovery>0)c.aiReverseAborted=(c.aiReverseAborted||0)+1;
    forward();return;
  }
  if(s.stage==='brake'){
    if(rearBlocked()||queued()||time>s.until){forward();return;}
    if(c.speed<=limit){s.stage='reverse';c.aiReverseStarts=(c.aiReverseStarts||0)+1;c.reverseRecovery=(mid?.8:[.65,.75,.85][level]);return;}
    return;
  }
  if(s.stage==='forward'){
    if(m.elapsed>=.45&&m.net>size*.70&&m.progress>size*.30){c.aiReverseSuccess=(c.aiReverseSuccess||0)+1;reset();return;}
    if(time<s.until)return;
    c.aiReverseFailures=(c.aiReverseFailures||0)+1;s.stage='observe';s.samples=[point()];s.still=0;return;
  }
  if(queued()){reset();return;}
  if(useful(m)&&m.net>size*.35){s.tries=0;s.since=time;s.blockedSince=null;s.still=0;c.stuckTime=0;return;}
  if(!blocked){s.still=0;c.stuckTime=0;return;}
  if(s.blockedSince==null)s.blockedSince=time;
  s.still+=dt;c.stuckTime=s.still;
  if(s.tries<2&&!rearBlocked()){
    s.tries++;rejoin();
    if(c.speed<=limit){s.stage='reverse';c.aiReverseStarts=(c.aiReverseStarts||0)+1;c.reverseRecovery=(mid?.8:[.65,.75,.85][level]);}
    else{s.stage='brake';s.until=time+1.25;}
    return;
  }
  // Last resort only: no progress and both reverse attempts failed or the rear is unsafe.
  if(time-s.blockedSince>6&&s.still>=.7){recoverCar(c,'cpu-stuck');c.speed=48;clear();}
 }

function tacticalTurboSafe(c,race){
 const K=window.TTRCore,T=window.TTRSeason?.has(race.trackId)?window.TTRSeason.get(race.trackId).track:race.trackId==='sofa-loop'?window.TTRSofaTrack:race.trackId==='market-rush'?window.TTRMarketTrack:race.trackId==='giardino-mini-gp'?window.TTRGardenTrack:race.trackId==='garage-grid'?window.TTRGarageTrack:race.trackId==='desk-drift'?window.TTRDeskTrack:race.trackId==='bagno-sprint'?window.TTRBathTrack:race.trackId==='box-di-biliardo'?window.TTRBoxTrack:null;
 if(c.seasonAim||c.seasonCandidate||c.onBridge||c.jump>0||c.slip>.1||c.oilSpin>0||c.boost>0||c.respawnGrace>0||c.reverseRecovery>0||c.aiRecoveryUntil>race.time||c.aiOilSeen||c.deskTry||c.tryShortcut||c.boxTryPocket||c.boxTransit>0||c.bridgeExitVisual>0||c.deskExitRamp||c.jamTimer>0)return false;
 const p=c.routeStableP??c.p,point=T?T.point:K.trackPoint,tangent=T?T.tangent:K.tangent,length=T?T.length:K.TRACK_LENGTH;
 if(race.trackId==='desk-drift'&&p>.070&&p<.204)return false;
 if(T?.brush&&p>T.brush.start-.045&&p<T.brush.end+.007)return false;
 if(race.trackId==='giardino-mini-gp'&&(c.gardenAim||T.shortcuts.some(b=>Math.abs(window.GardenRules.diff(p,b.entry))<.025||Math.abs(window.GardenRules.diff(p,b.exit))<.012)))return false;
 const horizon=Math.max(150,c.speed*.85),a=tangent(p),fx=Math.cos(c.a),fy=Math.sin(c.a);
 if(Math.abs(K.angleDiff(a,c.a))>.35||Math.abs(c.r45Slip||0)>.12)return false;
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
 const level=race.careerBoss===true&&race.trackId==='lab-finale'&&c.profile.id==='neon'?2:race.aiFactor<.95?0:race.aiFactor<1.1?1:2;
 const mid=race.aiFactor===1.075&&['race','elimination'].includes(race.mode)&&!race.careerV2&&!race.careerParityV1&&!race.certifiedCareer&&!race.tutorial;
 if((c.aiItemCheckAt||0)>race.time)return;
 c.aiItemCheckAt=race.time+(mid?.29:[.95,.48,.10][level])+Math.random()*.12;
 if(c.item==='turbo'){
   const aligned=Math.abs(c.steer||0)<(mid?.53:[.35,.48,.58][level]);
   if(c.speed>95&&aligned&&!c.onBridge&&(level===2?tacticalTurboSafe(c,race):mid?tacticalTurboSafe(c,race)&&Math.random()<.85:Math.random()<[.25,.65][level]))useItem(c);
 }else if(c.item==='oil'){
   const behind=race.cars.some(o=>o!==c&&!o.done&&!o.eliminated&&!o.onBridge&&Math.hypot(o.x-c.x,o.y-c.y)<175&&(o.x-c.x)*Math.cos(c.a)+(o.y-c.y)*Math.sin(c.a)<-20);
   const pursuing=(level===2||mid)&&race.cars.some(o=>o!==c&&!o.done&&!o.eliminated&&!o.boxTransit&&!!o.onBridge===!!c.onBridge&&distance(c,o)<245&&(o.x-c.x)*Math.cos(c.a)+(o.y-c.y)*Math.sin(c.a)<-20&&Math.abs(-(o.x-c.x)*Math.sin(c.a)+(o.y-c.y)*Math.cos(c.a))<65);
   if((!c.onBridge&&behind||pursuing&&(race.trackId==='desk-drift'||!c.onBridge))&&Math.random()<(mid?.80:[.25,.65,.95][level]))useItem(c);
 }else if(c.item==='shield'){if(window.TTRRacePowerups.shieldThreat(c,race,level))useItem(c);
 }else if(c.item==='claw'&&clawTarget(c,race.cars,props,race.clawRangeV2?260:race.powerBalanceV1?184:162,.30)&&Math.random()<(mid?.80:[.25,.65,.95][level]))useItem(c);
}
 return Object.freeze({updateRecovery,useTacticalPowerup});
}});
})();
