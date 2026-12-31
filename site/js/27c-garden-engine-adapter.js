/* Experimental headless adapter for the existing R16B.6 engine. Not a release. */
(()=>{'use strict';const G=window.Garden,R=window.GardenRules,K=window.TTRCore,dt60=1/60;
const branches=G.shortcuts, active=c=>branches.find(b=>b.id===c.gardenBranch)||null, noop=()=>{}, clamp=K.clamp;
function nearBranch(q,b){const x=b.nearest(q);return {...x,t:x.p,p:b.entry+(b.exit-b.entry)*x.p,shortcut:true};}
function nearestBranch(q){const a=active(q);if(a)return nearBranch(q,a);return branches.map(b=>nearBranch(q,b)).sort((a,b)=>a.distance-b.distance)[0];}
const obstacles=[];
function place(kind,p,side,r,index){const q=G.offset(p,side),near=G.main.nearest(q);if(near.distance+r>G.half-3||branches.some(b=>b.nearest(q).distance<(b.id==='upper-bridge'?63:58)+r+45)||G.pickups.some(v=>Math.abs(R.diff(p,v))<.012)||G.events.some(e=>Math.abs(R.diff(p,e.p))<.012)||Math.abs(R.diff(p,0))<.055||G.props.some(o=>G.dist(q,o)<o.r+r+12)||obstacles.some(o=>G.dist(q,o)<o.r+r+10))return false;
 obstacles.push({...q,type:'garden-'+kind,gardenObject:kind,r,solid:kind==='rock'||kind==='pebble',movable:kind==='pebble'||kind==='leaf',homeX:q.x,homeY:q.y,homeA:q.a+(index%5)*.51,a:q.a+(index%5)*.51,vx:0,vy:0,spin:0,variant:index%4});return true;}
const safeSpans=[[.075,.115],[.255,.32],[.37,.43],[.50,.65],[.875,.945]];
for(const [kind,count,radius,side] of [['rock',4,27,73],['shard',9,13,49],['pebble',14,8,35],['leaf',12,6,25]]){let countNow=0;for(let i=0;i<240&&countNow<count;i++){const span=safeSpans[i%safeSpans.length],p=span[0]+(span[1]-span[0])*(((i*37+11)%101)/101),d=(i%2?1:-1)*(side+(kind==='pebble'?i%4*10:0));if(place(kind,p,d,radius+(kind==='pebble'?i%3:0),i))countNow++;}if(countNow!==count)throw new Error('garden object placement '+kind+' '+countNow);}
const T=window.TTRGardenTrack=Object.freeze({id:'giardino-mini-gp',world:{w:G.W,h:G.H},laneHalf:G.half,length:G.main.length,points:R.points,point:G.main.point,tangent:G.tangent,entry:branches[0].entry,exit:branches[0].exit,bridgeHalf:branches[0].half,shortcutSamples:branches[0].s,shortcutPoint:branches[0].point,shortcutNearest:nearestBranch,pickupPhases:G.pickups,props:G.props.map(o=>({...o,type:'garden-'+o.type,solid:true})),movable:obstacles,clipBump:()=>0,shortcuts:branches,sectors:G.sectors});
function surface(c){return R.surface(c,R.localNearest(c,c.routeStableP??c.p),active(c),window.GardenPaving);}
function log(race,c,kind,id){const log=race.bridgeEvents??=[];if(log.length<256)log.push({kind,car:c.id,t:+race.time.toFixed(3),x:c.x,y:c.y,p:c.p,track:T.id,branch:id,speed:+Math.abs(c.speed||0).toFixed(1),lap:c.lapsCompleted});else race.bridgeEventsDropped=(race.bridgeEventsDropped||0)+1;}
// FIX21: a verified deck-to-road handoff earns a road checkpoint even when
// the car is still pointing along the deck. Never save a fall or unverified cut.
function save(c,p,verifiedExit=false){if(c.respawnGrace>0||c.speed<0||(!verifiedExit&&Math.cos(K.angleDiff(c.a,G.tangent(p)))<.2))return;c.lastCheckpoint=p;c.lastValidPosition={...G.main.point(p),p,a:G.tangent(p),laps:c.lapsCompleted,flags:c.flags.slice(),elimDistance:c.elimDistance};}
function finishHandoff(c,race,p){c.gardenExitProtectedUntil=race.time+1.25;save(c,p,true);}
function reset(c){c.gardenBranch=null;c.gardenCandidate=null;c.gardenRoute=null;c.gardenBranchT=0;c.gardenBranchCredit=0;c.gardenBranchSample=null;c.gardenFall=0;c.gardenFallLatched=false;c.gardenFallStartHeight=0;c.gardenEntryRoadP=null;c.gardenBranchTravel=0;c.gardenExitProtectedUntil=0;c.gardenAim=null;c.gardenChoices={};c.gardenGrip=1;c.gardenSpeed=1;c.gardenRetryUntil=0;c.gardenSurface=null;c.gardenShardBump=0;c.gardenShardContact=null;c.aiOilSeen=null;}
// The visible wooden guardrails are solid only on the protected raised span.
function railContact(c,old,strict=true){const b=active(c);if(!b||b.id!=='upper-bridge'||c.gardenFallLatched)return false;const q=b.nearest(c),prev=b.nearest(old),r=G.bridgeRail;if(q.p<r.start||q.p>r.end||prev.distance>b.half+10||q.distance>b.half+48)return false;
 const u=b.point(Math.max(0,q.p-.001)),v=b.point(Math.min(1,q.p+.001)),a=Math.atan2(v.y-u.y,v.x-u.x),angle=K.angleDiff(c.a,a),extent=Math.abs(Math.sin(angle))*(c.length||41)/2+Math.abs(Math.cos(angle))*(c.width||27)/2;
 const limit=Math.max(5,r.offsetAt(q.p)-r.thickness/2-extent-1);if(q.distance<=limit)return false;
 const nx=(q.x-c.x)/(q.distance||1),ny=(q.y-c.y)/(q.distance||1),out=-((Math.cos(c.a)*c.speed+(c.hitVX||0)+(c.skidVX||0))*nx+(Math.sin(c.a)*c.speed+(c.hitVY||0)+(c.skidVY||0))*ny);
 c.x+=nx*(q.distance-limit+.25);c.y+=ny*(q.distance-limit+.25);
 if(out>1){const impulse=Math.min(145,out*1.10);c.hitVX=(c.hitVX||0)+nx*impulse;c.hitVY=(c.hitVY||0)+ny*impulse;c.speed*=.96;if(strict&&q.p<r.start+.09&&out>Math.max(32,Math.abs(c.speed)*.23)){c.speed*=.61;c.hitVX-=Math.cos(a)*Math.min(75,out*.55);c.hitVY-=Math.sin(a)*Math.min(75,out*.55);c.hitYaw=(c.hitYaw||0)-Math.sign(angle||1)*.45;c.gardenPostHit=true;}}return true;}
function markDeckFall(c,old,b){if(c.gardenFallLatched)return;const q=b.nearest(c),prev=b.nearest(old);if(b.id==='upper-bridge'&&prev.p<.34){const road=G.main.nearest(c),from=c.gardenEntryRoadP??b.entry,delta=R.diff(road.p,from);if(road.distance<=G.half&&delta>=-.014&&delta<=.075&&Math.abs(R.diff(road.p,c.routeStableP??c.p))<.035&&Math.abs(delta)*G.main.length<=(c.gardenBranchTravel||0)*1.85+55)return;}const height=b.id==='saucer-jump'?G.saucerHeight(prev.p):G.bridgeHeight(prev.p),raised=b.id==='saucer-jump'?(prev.p>=.39&&prev.p<=.65):(height>8&&(prev.p<G.bridgeRail.start||prev.p>G.bridgeRail.end));if(raised&&prev.distance<=b.halfAt(prev.p)+10&&q.distance>b.halfAt(q.p)+8){c.gardenFallLatched=true;c.gardenFallStartHeight=height;c.gardenFall=0;}}
function contactSnapshot(c){return active(c)&&!c.done&&!c.eliminated?{x:c.x,y:c.y}:null;}
function softenContact(c,old){if(!old)return;const b=active(c);if(!b)return;railContact(c,old);markDeckFall(c,old,b);}
function saucerSolid(c,old){
 if(active(c)||c.gardenFallLatched)return false;
 const b=branches[1],center=G.saucerCenter,dx=c.x-center.x,dy=c.y-center.y,dist=Math.hypot(dx,dy),extent=(nx,ny)=>Math.abs(nx*Math.cos(c.a)+ny*Math.sin(c.a))*(c.length||41)/2+Math.abs(-nx*Math.sin(c.a)+ny*Math.cos(c.a))*(c.width||27)/2;
 let nx,ny,depth=0;
 if(dist>1e-6&&dist<G.saucerRadius+40){nx=dx/dist;ny=dy/dist;depth=G.saucerRadius+extent(nx,ny)-dist;}
 if(depth<=0){const q=b.nearest(c);if(q.p>.37&&q.p<.67&&G.saucerHeight(q.p)>5&&q.distance<75){const oldQ=b.nearest(old),u=b.point(q.p-.001),v=b.point(q.p+.001),a=Math.atan2(v.y-u.y,v.x-u.x),side=Math.sign((c.x-q.x)*-Math.sin(a)+(c.y-q.y)*Math.cos(a))||Math.sign((old.x-oldQ.x)*-Math.sin(a)+(old.y-oldQ.y)*Math.cos(a))||1;nx=-Math.sin(a)*side;ny=Math.cos(a)*side;depth=b.half+extent(nx,ny)-q.distance;}}
 if(depth<=0)return false;
 c.x+=nx*(depth+.25);c.y+=ny*(depth+.25);const into=-((Math.cos(c.a)*c.speed+(c.hitVX||0))*nx+(Math.sin(c.a)*c.speed+(c.hitVY||0))*ny);
 if(into>0){c.hitVX=(c.hitVX||0)+nx*Math.min(140,into*1.1);c.hitVY=(c.hitVY||0)+ny*Math.min(140,into*1.1);c.speed*=.65;}return true;
}
function environment(c,old,dt,race,recover,SND){let p=G.mod(c.routeStableP??c.p,1),travel=G.dist(c,old),b=active(c),near=R.localNearest(c,p);if(!b&&(travel>28||c.speed<0||c.respawnGrace>0))c.gardenCandidate=null;if(travel>40)travel=0;
 if(!b&&travel>.01&&travel<=28&&c.speed>0){for(const s of branches){if(!window.TTRGardenPilot?.open(race,s.id)&&race.gardenPilot){if(c.gardenCandidate?.id===s.id)c.gardenCandidate=null;continue;}const q=s.nearest(c),prev=s.nearest(old),ahead=s.point(Math.min(1,q.p+.003)),behind=s.point(Math.max(0,q.p-.003)),a=Math.atan2(ahead.y-behind.y,ahead.x-behind.x),alignment=Math.cos(K.angleDiff(c.a,a)),phase=R.diff(p,s.entry),entrance=G.dist(c,s.point(0));
  // Witness a continuous approach from the legal main road, even when the nearest deck projection switches across its tight lead-in.
  if(!c.gardenCandidate&&phase>=-.014&&phase<=.022&&near.distance<=G.half&&entrance<=105&&(s.id!=='upper-bridge'||prev.p<=.085&&q.p<=.12&&alignment>.48)&&Math.cos(K.angleDiff(c.a,G.tangent(near.p)))>-.15)c.gardenCandidate={id:s.id,entryT:q.p,travel:0,time:race.time,roadP:near.p};
  const cand=c.gardenCandidate;if(cand?.id!==s.id)continue;cand.travel+=travel;if(s.id==='upper-bridge'&&prev.p<=.075&&q.p>=.075&&alignment>.40){const direct=q.distance<=s.halfAt(q.p)-3;const overlappingLeadIn=q.p<=.25&&q.distance<=s.half+20&&near.distance<=G.half&&cand.entryT<=.085&&cand.travel>=Math.max(12,(q.p-cand.entryT)*s.length*.43);if(direct||overlappingLeadIn)cand.gate=true;}
  if(q.distance>s.half+48||q.p>.58||race.time-cand.time>2.8||Math.abs(phase)>.058){c.gardenCandidate=null;continue;}
  const covered=q.p*s.length<=cand.travel*1.65+Math.min(105,Math.max(35,cand.entryT*s.length+65));
  if(s.id==='upper-bridge'&&!cand.gate&&cand.entryT<=.085&&q.p>=.15&&q.p<=.30&&covered&&cand.travel>=(q.p-cand.entryT)*s.length*.65&&near.distance<=G.half&&q.distance<=s.halfAt(q.p)-3&&alignment>.60&&q.p>=prev.p-.005)cand.gate=true;
  if(q.p>=.065&&q.p<=(s.id==='saucer-jump'?.34:.48)&&covered&&(s.id!=='upper-bridge'||cand.gate)&&q.distance<=s.halfAt(q.p)-3&&(near.distance>=G.half-12||s.id==='upper-bridge'&&q.p>=.21&&q.p<=.32&&near.distance>=G.half-40)&&q.distance+15<near.distance&&alignment>.56&&q.p>=prev.p-.005){b=s;c.gardenBranch=s.id;c.gardenCandidate=null;c.gardenBranchT=q.p;c.gardenEntryRoadP=cand.roadP;c.gardenBranchTravel=cand.travel;c.gardenBranchCredit=0;c.gardenBranchSample={x:c.x,y:c.y};c.gardenFall=0;c.onBridge=true;c.gardenRoute=null;c.shortcutEntered=(c.shortcutEntered||0)+1;log(race,c,'entry',s.id);if(c===race.player)SND.sfx('ramp');break;}}}


 if(b){if(railContact(c,old,race.mode!=='trial')&&race.time-(c.gardenRailSoundAt??-10)>.25){c.gardenRailSoundAt=race.time;log(race,c,c.gardenPostHit?'rail-entry-impact':'rail-contact',b.id);c.gardenPostHit=false;if(c===race.player)SND.sfx('impact');}const q=b.nearest(c),prior=c.gardenBranchT||0,exitNear=R.localNearest(c,b.exit,.025);const exitOk=exitNear.distance<=G.half&&Math.abs(R.diff(exitNear.p,b.exit))<.025;
  const observed=c.gardenBranchSample?G.dist(c,c.gardenBranchSample):0,moved=Math.max(Math.min(28,travel),observed<=28?observed:0);c.gardenBranchSample={x:c.x,y:c.y};
  c.gardenBranchTravel=(c.gardenBranchTravel||0)+moved;
  const credit=Math.min(80,(c.gardenBranchCredit||0)+moved*3.2),allowance=(credit+6)/b.length,delta=q.p-prior;
  // Reconcile arc-length projection with actual forward movement. An on-deck
  // collision can advance projection faster than centreline travel; a real fall cannot.
  // Once genuinely off an elevated unprotected deck, a sideways re-entry cannot cancel the fall.
  markDeckFall(c,old,b);
  if(c.gardenFallLatched){c.gardenFall=(c.gardenFall||0)+dt;c.offtrack=true;c.routePinch={phase:p};c.routeResolvedNear={...near,p,shortcut:false};c.routeDecision='garden-branch-falling';if(c.gardenFall>=.24){c.shortcutFailed=(c.shortcutFailed||0)+1;log(race,c,'fall',b.id);recover(c,b.id==='saucer-jump'?'garden-saucer-fall':'garden-bridge-fall');c.gardenRetryUntil=race.time+5;return false;}return true;}
  const legal=q.distance<=b.halfAt(q.p)+10&&Math.abs(delta)<=.20;
  c.routeDecision='garden-branch-'+(legal?'deck':'edge');const trace=c.routeTrace??=[];if(race.time-(c.routeTraceAt??-1)>.10){const road=G.main.nearest(c);trace.push({t:+race.time.toFixed(3),x:+c.x.toFixed(2),y:+c.y.toFixed(2),p,branch:b.id,branchT:+q.p.toFixed(4),branchDistance:+q.distance.toFixed(1),roadDistance:+road.distance.toFixed(1),roadPhase:road.p,decision:c.routeDecision});if(trace.length>40)trace.shift();c.routeTraceAt=race.time;}
  let advance=0;if(legal){if(Math.abs(delta)<=allowance)advance=delta;else if(moved>.05)advance=Math.sign(delta)*Math.min(Math.abs(delta),allowance);}
  const committed=clamp(prior+advance,0,1),lag=Math.abs(q.p-committed)*b.length;
  c.gardenBranchCredit=Math.max(0,credit-Math.abs(advance)*b.length);
  if((q.p>=.94&&q.distance<=b.half+15&&exitOk&&committed>=.92)||(prior>.85&&q.distance>b.half+8&&exitOk&&Math.abs(R.diff(exitNear.p,p))<.035)){const id=b.id;c.onBridge=false;c.gardenBranch=null;c.gardenAim=null;c.gardenRoute=null;c.gardenBranchSample=null;c.gardenBranchCredit=0;c.gardenFall=0;c.offtrack=false;c.routePinch=null;c.routeStableP=exitNear.p;c.routeResolvedNear={...exitNear,p:exitNear.p,shortcut:false};c.shortcutCompleted=(c.shortcutCompleted||0)+1;if(race.careerParityV1){const k=id==='upper-bridge'?'careerGardenBridge':'careerGardenSaucer';c[k]=(c[k]||0)+1;}log(race,c,'exit',id);finishHandoff(c,race,exitNear.p);if(c===race.player)SND.sfx('landing');return true;}
  // R22E-E: a low exit ramp can merge laterally into the same valid road.
  // Use previously credited deck progress and continuous local road motion,
  // never the untrusted nearest-deck projection alone. A latched fall is
  // handled above and cannot be cancelled by this handoff.
  if(b.id==='upper-bridge'&&prior>=.70&&q.p>=.78&&G.bridgeHeight(q.p)<=8&&q.distance>b.halfAt(q.p)+10&&travel>.01&&travel<=28&&observed<=28&&exitOk&&exitNear.distance<=G.half-10){
   const prevRoad=R.localNearest(old,b.exit,.025),step=R.diff(exitNear.p,prevRoad.p)*G.main.length,roadGlobal=G.main.nearest(c);
   const reached=(c.gardenBranchTravel||0)>=prior*b.length*.65-65;
   if(reached&&prevRoad.distance<=G.half-5&&Math.abs(R.diff(roadGlobal.p,exitNear.p))<.003&&Math.abs(R.diff(exitNear.p,p))<.035&&step>=-travel*1.25&&step<=travel*1.9+3){
    const id=b.id;c.onBridge=false;c.gardenBranch=null;c.gardenCandidate=null;c.gardenAim=null;c.gardenRoute={sample:{x:c.x,y:c.y},credit:0};c.gardenBranchSample=null;c.gardenBranchCredit=0;c.gardenFall=0;c.gardenRetryUntil=race.time+3;c.offtrack=false;c.routePinch=null;c.routeStableP=exitNear.p;c.routeResolvedNear={...exitNear,p:exitNear.p,shortcut:false};c.routeDecision='garden-branch-exit-road';c.shortcutFailed=(c.shortcutFailed||0)+1;log(race,c,'exit-road',id);finishHandoff(c,race,exitNear.p);return true;
   }
  }
  if(legal&&lag<Math.max(32,b.length*.08)){c.gardenBranchT=committed;c.gardenFall=0;c.offtrack=false;c.routePinch=null;c.routeStableP=b.entry+(b.exit-b.entry)*committed;c.routeResolvedNear={...q,p:c.routeStableP,shortcut:true};return true;}
  if(legal&&moved>.05)c.gardenBranchT=committed;
  const road=G.main.nearest(c),from=c.gardenEntryRoadP??b.entry,roadDelta=R.diff(road.p,from),roadUnits=Math.abs(roadDelta)*G.main.length;
  const roadReachable=roadDelta>=-.014&&roadDelta<=.075&&roadUnits<=(c.gardenBranchTravel||0)*1.85+55&&Math.abs(R.diff(road.p,p))<.035;
  // Abort before a real fall only on the reachable same road arm. No exit/completion or free progress.
  if(q.distance>b.halfAt(q.p)+10&&road.distance<=G.half&&roadReachable){const id=b.id;c.onBridge=false;c.gardenBranch=null;c.gardenCandidate=null;c.gardenAim=null;c.gardenRoute={sample:{x:c.x,y:c.y},credit:0};c.gardenBranchSample=null;c.gardenBranchCredit=0;c.gardenFall=0;c.gardenRetryUntil=race.time+3;c.offtrack=false;c.routePinch=null;c.routeStableP=road.p;c.routeResolvedNear={...road,p:road.p,shortcut:false};c.routeDecision='garden-branch-abort-road';c.shortcutFailed=(c.shortcutFailed||0)+1;log(race,c,'abort-road',id);save(c,road.p);return true;}
  c.gardenFall=(c.gardenFall||0)+dt;c.offtrack=true;c.routePinch={phase:p};c.routeResolvedNear={...near,p,shortcut:false};if(c.gardenFall>.7){c.shortcutFailed=(c.shortcutFailed||0)+1;log(race,c,'fall',b.id);recover(c,b.id==='saucer-jump'?'garden-saucer-fall':'garden-bridge-fall');c.gardenRetryUntil=race.time+5;return false;}return true;
 }
 if(saucerSolid(c,old)&&race.time-(c.gardenSaucerSoundAt??-10)>.25){c.gardenSaucerSoundAt=race.time;log(race,c,'saucer-side-contact',branches[1].id);if(c===race.player)SND.sfx('impact');}
 const step=R.guard(c,p,dt,travel,c.gardenRoute||{});c.gardenRoute=step;c.routeStableP=step.progress;c.offtrack=step.status!=='road';c.routePinch=c.offtrack?{phase:p}:null;c.routeResolvedNear={...step.near,p:step.progress,shortcut:false};c.routeDecision='garden-'+step.status;c.offtrackSeconds=step.elapsed;const trace=c.routeTrace??=[];if(race.time-(c.routeTraceAt??-1)>.10||step.penalty){trace.push({t:+race.time.toFixed(3),x:+c.x.toFixed(2),y:+c.y.toFixed(2),p,near:step.near.p,d:+step.near.distance.toFixed(1),global:step.global.p,wrong:+step.wrong.toFixed(3),mismatch:+step.mismatch.toFixed(3),credit:+step.credit.toFixed(1),branch:c.gardenBranch,decision:c.routeDecision});if(trace.length>40)trace.shift();c.routeTraceAt=race.time;}if(c.offtrack&&Math.abs(R.diff(p,0))<.035)c.lapGateBlocked=true;
 if(step.penalty&&!(c.respawnGrace>0)){recover(c,'garden-route-cut');c.gardenRetryUntil=race.time+4;return false;}
 // A continuously verified road position near the curb is also a legal checkpoint.
 // Never snapshot an uncredited projection, provisional mismatch, or grass return.
 if(!c.offtrack&&step.near.distance<=G.half&&step.mismatch===0&&Math.abs(R.diff(step.progress,step.near.p))*G.main.length<20)save(c,step.progress);return true;
}
function drive(c,race,s,worldProps=[]){const p=G.mod(c.routeStableP??c.p,1),n=R.localNearest(c,p),look=65+Math.min(30,Math.abs(c.speed)*.1),b=active(c);let chosen=b||branches.find(x=>x.id===c.gardenAim);const visit=(race.elim?.round??0)+':'+c.lapsCompleted;if(c.gardenChoicesLap!==visit){c.gardenChoicesLap=visit;c.gardenChoices={};}c.gardenChoices??={};
 if(!chosen&&!(c.gardenRetryUntil>race.time)&&!(c.respawnGrace>0)&&!(c.aiRecoveryUntil>race.time)&&!(c.reverseRecovery>0)){for(const x of branches){if(race.gardenPilot&&!window.TTRGardenPilot.open(race,x.id))continue;if(R.diff(p,x.entry)>-(s.pace>=.999?.034:.023)&&R.diff(p,x.entry)<.003){if(c.gardenChoices[x.id]===undefined){const hard=s.pace>=.999,prob=hard?(x.id==='upper-bridge'?.96:.92):Math.min(.63,s.shortcut);const margin=x.halfAt(.30)-(c.width||35)/2;const occupied=(race.cars||[]).some(v=>v!==c&&!v.done&&!v.eliminated&&(v.gardenAim===x.id||v.gardenBranch===x.id)&&G.dist(v,c)<118&&(v.x-c.x)*Math.cos(c.a)+(v.y-c.y)*Math.sin(c.a)>-12);/* FIX21: reconsider traffic or temporary misalignment before the commit point. */const ready=margin>=8&&!occupied&&!c.offtrack&&Math.abs(K.angleDiff(c.a,G.tangent(p)))<.60;if(hard&&margin>=8&&!ready&&R.diff(p,x.entry)<-.010)continue;const heat=hard?Math.max(0,(race.elim?.round??1)-1):0;c.gardenChoices[x.id]=ready&&((c.id*37+c.lapsCompleted*23+heat*17+(x.id==='upper-bridge'?7:53))%100)/100<prob;c.shortcutDecisionCount=(c.shortcutDecisionCount||0)+1;if(c.gardenChoices[x.id])c.shortcutAttemptCount=(c.shortcutAttemptCount||0)+1;}if(c.gardenChoices[x.id]){chosen=x;c.gardenAim=x.id;break;}}}}
 if(chosen&&!b){const q=chosen.nearest(c),phasePast=R.diff(p,chosen.entry),miss=(phasePast>.019&&q.p<.24&&q.distance>chosen.halfAt(q.p)+25||chosen.id==='upper-bridge'&&phasePast>.007&&q.p<.23&&q.distance>chosen.halfAt(q.p)+9)&&n.distance<G.half-24;const invalid=R.diff(p,chosen.entry)>.03||c.respawnGrace>0||c.gardenRetryUntil>race.time||c.aiRecoveryUntil>race.time||c.reverseRecovery>0;if(miss||invalid){c.gardenChoices[chosen.id]=false;c.gardenAim=null;chosen=null;}}let target=G.main.point(p+look/G.main.length);
 // FIX19: bounded racing chord reduces path length on hard difficulty only.
 // Do not optimize the line in the protected ramp approach/exit, or during recovery.
 if(!chosen&&s.pace>=.999&&!c.offtrack&&!c.respawnGrace&&!branches.some(x=>Math.abs(R.diff(p,x.entry))<.055||Math.abs(R.diff(p,x.exit))<.020)){
  const ph=p+look/G.main.length,a=G.tangent(ph),left=G.main.point(ph-.014),right=G.main.point(ph+.014);
  const off=clamp(((left.x+right.x)*.5-target.x)*-Math.sin(a)+((left.y+right.y)*.5-target.y)*Math.cos(a),-40,40);target=G.offset(ph,off);
 }
 if(chosen){const q=chosen.nearest(c),ahead=R.diff(chosen.entry,p)*G.main.length;
  if(!b&&ahead>look*1.35){const approach=G.mod(p+Math.min(look,ahead)/G.main.length,1);const entry=chosen.point(0),ep=G.main.point(chosen.entry),a=G.tangent(chosen.entry),side=clamp((entry.x-ep.x)*-Math.sin(a)+(entry.y-ep.y)*Math.cos(a),-G.half*.45,G.half*.45);target=G.offset(approach,side);}
  else {const step=chosen.id==='upper-bridge'?(q.p<.27?51:q.p<.34?43:48):46;target=chosen.point(Math.min(1,q.p+step/chosen.length));if(s.pace>=.999&&chosen.id==='upper-bridge'&&!b){const forward=Math.max(0,Math.min(q.p,.24));target=chosen.point(Math.min(.35,forward+75/chosen.length));}}
  if(b&&chosen.id==='upper-bridge'&&c.gardenBranchT>=.65){
   const t=Math.min(q.p,c.gardenBranchT+.045),ahead=Math.min(1,t+34/chosen.length),deck=chosen.point(ahead),road=G.main.point(chosen.exit+.009),u=G.ease(clamp((t-.92)/.08,0,1));target={x:deck.x+(road.x-deck.x)*u,y:deck.y+(road.y-deck.y)*u};
  }else if(q.p>.94)target=G.main.point(chosen.exit+.009);
 }
 if(!chosen&&window.TTRRacingIntelligence&&!branches.some(x=>Math.abs(R.diff(p,x.entry))<.055||Math.abs(R.diff(p,x.exit))<.020))target=window.TTRRacingIntelligence.plan(c,race,s,T,p,G.mod(p+look/G.main.length,1),target,{obstacles:worldProps.filter(o=>o.gardenObject==='rock'||o.solid),valid:q=>R.localNearest(q,G.mod(p+look/G.main.length,1),.025).distance<G.half-(c.width||35)*.5-12});
 if(!chosen&&s.pace>=.949&&!c.offtrack&&!c.respawnGrace&&!c.reverseRecovery&&!branches.some(x=>Math.abs(R.diff(p,x.entry))<.035)){
  const phase=G.mod(p+look/G.main.length,1),a=G.tangent(phase),safe=q=>R.localNearest(q,phase,.025).distance<G.half-(c.width||35)*.5-9;
  if(window.TTRRacingIntelligence&&n.distance<G.half*.6&&!branches.some(x=>Math.abs(R.diff(x.entry,p))<.05||Math.abs(R.diff(x.exit,p))<.025))target=window.TTRRacingIntelligence.plan(c,race,s,T,p,phase,target,{obstacles:worldProps,valid:safe});
  if(s.pace>=.999&&!c.item){const pickup=(race.pickups||[]).filter(o=>o.cool<=0&&R.diff(o.segment,p)>0&&R.diff(o.segment,p)*G.main.length<look*1.8&&safe(o)).sort((a,b)=>R.diff(a.segment,p)-R.diff(b.segment,p))[0];if(pickup){const d=G.dist(c,pickup);if(d<look*1.8)target=pickup;}}
  const danger=window.TTREnvironmentEvents?.zone(race.environmentEvents,.35),hazards=worldProps.filter(o=>o.gardenObject==='rock');if(danger?.kind==='acorn')hazards.push({...danger,solid:true});
  const nearHazards=hazards.filter(o=>G.dist(o,c)<180&&(o.x-c.x)*Math.cos(c.a)+(o.y-c.y)*Math.sin(c.a)>0);
  const seg=(q,o)=>{const dx=q.x-c.x,dy=q.y-c.y,u=clamp(((o.x-c.x)*dx+(o.y-c.y)*dy)/(dx*dx+dy*dy||1),0,1);return Math.hypot(c.x+u*dx-o.x,c.y+u*dy-o.y);};
  if(nearHazards.some(o=>seg(target,o)<o.r+(c.width||35)*.5+7)){const offsets=[0,-40,40,-65,65],qs=offsets.map(d=>G.offset(phase,d)).filter(safe),score=q=>Math.min(...nearHazards.map(o=>seg(q,o)-o.r-(c.width||35)*.5));const best=qs.sort((a,b)=>score(b)-score(a))[0];if(best&&score(best)>score(target)+6)target=best;}
  if(window.TTRRaceDrivers?.avoidOil&&race.oils?.length){const plan=window.TTRRaceDrivers.avoidOil(c,race,s,target,a,safe,worldProps,{maxOffset:s.pace>=.999?76:66,filter:o=>!o.deskDeck&&!o.gardenBranch});target=plan.target;}
 }else c.aiOilSeen=null;
 const angle=K.angleDiff(Math.atan2(target.y-c.y,target.x-c.x),c.a);const steer=clamp(angle*(chosen&&s.pace>=.999?6:4),-1,1);const slow=s.pace>=.999&&chosen?.id==='upper-bridge'&&(!b||chosen.nearest(c).p<.34)&&R.diff(chosen.entry,p)<.019;const exitPace=!!b&&b.id==='upper-bridge'&&c.gardenBranchT>=.62;const cap=exitPace?190:slow?((c.width||35)>36?180:205):Infinity;return c.reverseRecovery>0?{steer:-steer||1,gas:false,brake:true}:{steer,gas:c.speed<cap,brake:c.speed>cap+9,gardenSpeedControl:slow||exitPace};}
// Forward braking is an AI-only control, distinct from the user's reverse button.
function cpuThrottle(c,ctl){if(!ctl.gardenSpeedControl||c.reverseRecovery>0||c.speed<0)return null;return {...ctl,brake:!!ctl.brake&&c.speed>Math.max(7,(c.profile?.max||250)*.10),reverseActive:false,reverseDenied:false};}
function renderRampPose(c){if(c.gardenFallLatched){const u=clamp((c.gardenFall||0)/.24,0,1);return {above:u<1,hop:(c.gardenFallStartHeight||0)*(1-u*u)*Math.cos(70*Math.PI/180)};}const b=active(c)||branches.find(b=>b.id==='upper-bridge'&&b.id===c.gardenCandidate?.id&&c.gardenCandidate.gate)||(c.onBridge?branches.slice().sort((a,b)=>a.nearest(c).distance-b.nearest(c).distance)[0]:null);if(!b)return {above:false,hop:0};const q=b.nearest(c),height=b.id==='upper-bridge'?G.bridgeHeight(q.p):G.saucerHeight(q.p),edge=G.ease((b.halfAt(q.p)+15-q.distance)/15),hop=height*edge*Math.cos(70*Math.PI/180);return {above:hop>0||!!active(c),hop};}
// Elevation follows the actual position relative to the obstacle, not a timer.
function floorPose(c,props){if(c.onBridge||c.jump>0)return 0;const len=c.length||41,wide=c.width||27,fx=Math.cos(c.a),fy=Math.sin(c.a);let lift=0;
 for(const o of props){if(o.gardenObject!=='shard'||G.dist(c,o)>len+o.r)continue;const dx=o.x-c.x,dy=o.y-c.y,f=dx*fx+dy*fy,l=-dx*fy+dy*fx;if(Math.abs(l)>wide/2+o.r)continue;const u=1-Math.abs(f)/(len*.46+o.r+5);lift=Math.max(lift,8*G.ease(u));}
 if(R.diff(c.p,G.hose.start)>=-.004&&R.diff(c.p,G.hose.end)<=.004){const d=G.hoseDistance(c),u=1-d/(len*.42+11);lift=Math.max(lift,5*G.ease(u));}return lift;}
function resetObjects(props){for(const o of props)if(o.gardenObject)Object.assign(o,{x:o.homeX,y:o.homeY,a:o.homeA,vx:0,vy:0,spin:0});}
function hitObject(c,o,resolve){if(!o.gardenObject||c.onBridge||c.jump>0)return false;if(o.gardenObject==='rock'){const hit=resolve(c,o);if(hit)c.gardenRockHits=(c.gardenRockHits||0)+1;return hit;}
 const dx=o.x-c.x,dy=o.y-c.y,fx=Math.cos(c.a),fy=Math.sin(c.a),f=dx*fx+dy*fy,l=-dx*fy+dy*fx,df=f-clamp(f,-c.length/2,c.length/2),dl=l-clamp(l,-c.width/2,c.width/2);if(Math.hypot(df,dl)>=o.r)return false;
 if(o.gardenObject==='shard'){if(c.gardenShardContact!==o&&Math.abs(c.speed)>65&&(c.gardenShardBump||0)<=0){c.gardenShardContact=o;c.gardenShardBump=.24;c.gardenShardHits=(c.gardenShardHits||0)+1;return true;}return false;}
 if(c.physicsModern===true){const hit=K.resolvePropContact(c,o,{maxObjectSpeed:155});if(hit&&o.gardenObject==='pebble')c.gardenPebbleHits=(c.gardenPebbleHits||0)+1;return hit;}
 const d=Math.hypot(dx,dy)||1,force=Math.min(155,Math.abs(c.speed)*.63+25),nx=d>1?dx/d:fx,ny=d>1?dy/d:fy;
 if(Math.hypot(o.vx,o.vy)<30){o.vx=nx*force;o.vy=ny*force;o.spin=(o.variant%2?1:-1)*force*.045;if(o.gardenObject!=='leaf'){c.speed*=.985;c.gardenPebbleHits=(c.gardenPebbleHits||0)+1;}}return true;}
function stepObjects(props,dt){for(const o of props){if(!o.gardenObject||!o.movable||Math.hypot(o.vx,o.vy)<.2)continue;const q={x:o.x+o.vx*dt,y:o.y+o.vy*dt};const blocked=G.main.nearest(q).distance>G.half+40||branches.some(b=>b.nearest(q).distance<b.half+o.r+20)||props.some(p=>p!==o&&p.solid&&!p.movable&&G.dist(p,q)<p.r+o.r);if(!blocked){o.x=q.x;o.y=q.y;}else{o.vx*=-.28;o.vy*=-.28;}o.a+=o.spin*dt;const drag=Math.exp(-dt*(o.gardenObject==='leaf'?2.8:4.2));o.vx*=drag;o.vy*=drag;o.spin*=drag;}}
// Lane-specific stagger on the return bend: maintain real bumper clearance rather than a uniform centreline gap.
function startGrid(count){const q=G.main.point(0),a=G.tangent(0),fx=Math.cos(a),fy=Math.sin(a);return Array.from({length:count},(_,i)=>{const back=44+80*Math.floor(i/2),side=count===1?0:(i%2?36:-36),center={x:q.x-fx*back,y:q.y-fy*back},p=G.main.nearest(center).p;return {x:center.x-fy*side,y:center.y+fx*side,a,p};});}
window.TTRGardenRules=Object.freeze({surface,reset,active,environment,drive,cpuThrottle,renderRampPose,floorPose,startGrid,exitAssistDuration:.75,enter:()=>false,transit:()=>false,stepObjects,resetObjects,hitObject,markOil(c,o){o.deskDeck=!!active(c);o.gardenBranch=c.gardenBranch||null;return o;},sameOilSurface(c,o){return (c.gardenBranch||null)===(o.gardenBranch||null);},drawDeckOil(ctx,o,clock,draw){const b=branches.find(s=>s.id===o.gardenBranch);if(!b)return;const lift=renderRampPose({...o,gardenBranch:b.id}).hop;ctx.save();ctx.translate(0,-lift/(window.TTRCameraLab?.factor||1));draw(ctx,o,clock);ctx.restore();},contactSnapshot,softenContact,railContact,saucerSolid});})();

/* Garden V2.1 parallel native adapter. */
/* Experimental headless adapter for the existing R16B.6 engine. Not a release. */
(()=>{'use strict';const G=window.GardenV21,R=window.GardenRulesV21,K=window.TTRCore,dt60=1/60;
const branches=G.shortcuts, active=c=>branches.find(b=>b.id===c.gardenBranch)||null, noop=()=>{}, clamp=K.clamp;
function nearBranch(q,b){const x=b.nearest(q);return {...x,t:x.p,p:b.entry+(b.exit-b.entry)*x.p,shortcut:true};}
function nearestBranch(q){const a=active(q);if(a)return nearBranch(q,a);return branches.map(b=>nearBranch(q,b)).sort((a,b)=>a.distance-b.distance)[0];}
const obstacles=G.v21.mobili().map((o,i)=>({x:o.x*45,y:o.z*45,type:'garden-'+(o.tipo==='ghianda'?'acorn':'pebble'),gardenObject:o.tipo==='ghianda'?'acorn':'berry',r:o.r*45,solid:false,movable:true,homeX:o.x*45,homeY:o.z*45,homeA:i*.473,a:i*.473,vx:0,vy:0,spin:0,variant:i%4}));
const T=window.TTRGardenTrackV21=Object.freeze({id:'giardino-mini-gp',world:{w:G.W,h:G.H},laneHalf:G.half,length:G.main.length,points:R.points,point:G.main.point,tangent:G.tangent,entry:branches[0].entry,exit:branches[0].exit,bridgeHalf:branches[0].half,shortcutSamples:branches[0].s,shortcutPoint:branches[0].point,shortcutNearest:nearestBranch,pickupPhases:G.pickups,props:G.props.map(o=>({...o,type:'garden-'+o.type,solid:true})),movable:obstacles,clipBump:()=>0,shortcuts:branches,sectors:G.sectors});
function surface(c){return R.surface(c,R.localNearest(c,c.routeStableP??c.p),active(c),null);}
function log(race,c,kind,id){const log=race.bridgeEvents??=[];if(log.length<256)log.push({kind,car:c.id,t:+race.time.toFixed(3),x:c.x,y:c.y,p:c.p,track:T.id,branch:id,speed:+Math.abs(c.speed||0).toFixed(1),lap:c.lapsCompleted});else race.bridgeEventsDropped=(race.bridgeEventsDropped||0)+1;}
// FIX21: a verified deck-to-road handoff earns a road checkpoint even when
// the car is still pointing along the deck. Never save a fall or unverified cut.
function save(c,p,verifiedExit=false){if(c.respawnGrace>0||c.speed<0||(!verifiedExit&&Math.cos(K.angleDiff(c.a,G.tangent(p)))<.2))return;c.lastCheckpoint=p;c.lastValidPosition={...G.main.point(p),p,a:G.tangent(p),laps:c.lapsCompleted,flags:c.flags.slice(),elimDistance:c.elimDistance};}
function finishHandoff(c,race,p){c.gardenExitProtectedUntil=race.time+1.25;save(c,p,true);}
function reset(c){c.gardenBranch=null;c.gardenCandidate=null;c.gardenRoute=null;c.gardenBranchT=0;c.gardenBranchCredit=0;c.gardenBranchSample=null;c.gardenFall=0;c.gardenFallLatched=false;c.gardenFallStartHeight=0;c.gardenEntryRoadP=null;c.gardenBranchTravel=0;c.gardenExitProtectedUntil=0;c.gardenAim=null;c.gardenChoices={};c.gardenGrip=1;c.gardenSpeed=1;c.gardenRetryUntil=0;c.gardenSurface=null;c.gardenShardBump=0;c.gardenShardContact=null;c.aiOilSeen=null;}
// The visible wooden guardrails are solid only on the protected raised span.
function railContact(){return false;}
function markDeckFall(c,old,b){if(c.gardenFallLatched)return;const q=b.nearest(c),prev=b.nearest(old);if(b.id==='upper-bridge'&&prev.p<.34){const road=G.main.nearest(c),from=c.gardenEntryRoadP??b.entry,delta=R.diff(road.p,from);if(road.distance<=G.half&&delta>=-.014&&delta<=.075&&Math.abs(R.diff(road.p,c.routeStableP??c.p))<.035&&Math.abs(delta)*G.main.length<=(c.gardenBranchTravel||0)*1.85+55)return;}const height=b.id==='saucer-jump'?G.saucerHeight(prev.p):G.bridgeHeight(prev.p),raised=b.id==='saucer-jump'?(prev.p>=.39&&prev.p<=.65):(height>8&&(prev.p<G.bridgeRail.start||prev.p>G.bridgeRail.end));if(raised&&prev.distance<=b.halfAt(prev.p)+10&&q.distance>b.halfAt(q.p)+8){c.gardenFallLatched=true;c.gardenFallStartHeight=height;c.gardenFall=0;}}
function contactSnapshot(c){return active(c)&&!c.done&&!c.eliminated?{x:c.x,y:c.y}:null;}
function softenContact(c,old){if(!old)return;const b=active(c);if(!b)return;railContact(c,old);markDeckFall(c,old,b);}
function saucerSolid(c,old){
 if(active(c)||c.gardenFallLatched)return false;
 const b=branches[1],center=G.saucerCenter,dx=c.x-center.x,dy=c.y-center.y,dist=Math.hypot(dx,dy),extent=(nx,ny)=>Math.abs(nx*Math.cos(c.a)+ny*Math.sin(c.a))*(c.length||41)/2+Math.abs(-nx*Math.sin(c.a)+ny*Math.cos(c.a))*(c.width||27)/2;
 let nx,ny,depth=0;
 if(dist>1e-6&&dist<G.saucerRadius+40){nx=dx/dist;ny=dy/dist;depth=G.saucerRadius+extent(nx,ny)-dist;}
 if(depth<=0){const q=b.nearest(c);if(q.p>.37&&q.p<.67&&G.saucerHeight(q.p)>5&&q.distance<75){const oldQ=b.nearest(old),u=b.point(q.p-.001),v=b.point(q.p+.001),a=Math.atan2(v.y-u.y,v.x-u.x),side=Math.sign((c.x-q.x)*-Math.sin(a)+(c.y-q.y)*Math.cos(a))||Math.sign((old.x-oldQ.x)*-Math.sin(a)+(old.y-oldQ.y)*Math.cos(a))||1;nx=-Math.sin(a)*side;ny=Math.cos(a)*side;depth=b.half+extent(nx,ny)-q.distance;}}
 if(depth<=0)return false;
 c.x+=nx*(depth+.25);c.y+=ny*(depth+.25);const into=-((Math.cos(c.a)*c.speed+(c.hitVX||0))*nx+(Math.sin(c.a)*c.speed+(c.hitVY||0))*ny);
 if(into>0){c.hitVX=(c.hitVX||0)+nx*Math.min(140,into*1.1);c.hitVY=(c.hitVY||0)+ny*Math.min(140,into*1.1);c.speed*=.65;}return true;
}
function environment(c,old,dt,race,recover,SND){let p=G.mod(c.routeStableP??c.p,1),travel=G.dist(c,old),b=active(c),near=R.localNearest(c,p);if(!b&&(travel>28||c.speed<0||c.respawnGrace>0))c.gardenCandidate=null;if(travel>40)travel=0;
 if(!b&&travel>.01&&travel<=28&&c.speed>0){for(const s of branches){
  if(race.gardenPilot&&!window.TTRGardenPilotV21.open(race,s.id))continue;
  const q=s.nearest(c),prev=s.nearest(old),phase=R.diff(p,s.entry),entrance=G.dist(c,s.point(0));
  const a=window.TTRGardenPilotV21.tangent(s,q.p),alignment=Math.cos(K.angleDiff(c.a,a));
  if(!c.gardenCandidate&&phase>=-.014&&phase<=.018&&near.distance<=G.half&&entrance<=110&&q.p<=.18)c.gardenCandidate={id:s.id,entryT:q.p,travel:0,time:race.time,roadP:near.p};
  const cand=c.gardenCandidate;if(cand?.id!==s.id)continue;cand.travel+=travel;
  if(q.distance>s.halfAt(q.p)+35||q.p>.48||race.time-cand.time>3||Math.abs(phase)>.07){c.gardenCandidate=null;continue;}
  const covered=q.p*s.length<=cand.travel*1.6+cand.entryT*s.length+65;
  if(covered&&q.p>=.065&&q.p<=.36&&q.distance<=s.halfAt(q.p)-3&&q.distance+12<near.distance&&near.distance>=G.half-24&&alignment>.63&&q.p>=prev.p-.007){b=s;c.gardenBranch=s.id;c.gardenCandidate=null;c.gardenBranchT=q.p;c.gardenEntryRoadP=cand.roadP;c.gardenBranchTravel=cand.travel;c.gardenBranchCredit=0;c.gardenBranchSample={x:c.x,y:c.y};c.gardenFall=0;c.onBridge=true;c.gardenRoute=null;c.shortcutEntered=(c.shortcutEntered||0)+1;log(race,c,'entry',s.id);if(c===race.player)SND.sfx('ramp');break;}}}


 if(b){if(railContact(c,old,race.mode!=='trial')&&race.time-(c.gardenRailSoundAt??-10)>.25){c.gardenRailSoundAt=race.time;log(race,c,c.gardenPostHit?'rail-entry-impact':'rail-contact',b.id);c.gardenPostHit=false;if(c===race.player)SND.sfx('impact');}const q=b.nearest(c),prior=c.gardenBranchT||0,exitNear=R.localNearest(c,b.exit,.025);const exitOk=exitNear.distance<=G.half&&Math.abs(R.diff(exitNear.p,b.exit))<.025;
  const observed=c.gardenBranchSample?G.dist(c,c.gardenBranchSample):0,moved=Math.max(Math.min(28,travel),observed<=28?observed:0);c.gardenBranchSample={x:c.x,y:c.y};
  c.gardenBranchTravel=(c.gardenBranchTravel||0)+moved;
  const credit=Math.min(80,(c.gardenBranchCredit||0)+moved*3.2),allowance=(credit+6)/b.length,delta=q.p-prior;
  // Reconcile arc-length projection with actual forward movement. An on-deck
  // collision can advance projection faster than centreline travel; a real fall cannot.
  // Once genuinely off an elevated unprotected deck, a sideways re-entry cannot cancel the fall.
  markDeckFall(c,old,b);
  if(c.gardenFallLatched){c.gardenFall=(c.gardenFall||0)+dt;c.offtrack=true;c.routePinch={phase:p};c.routeResolvedNear={...near,p,shortcut:false};c.routeDecision='garden-branch-falling';if(c.gardenFall>=.24){c.shortcutFailed=(c.shortcutFailed||0)+1;log(race,c,'fall',b.id);recover(c,b.id==='saucer-jump'?'garden-saucer-fall':'garden-bridge-fall');c.gardenRetryUntil=race.time+5;return false;}return true;}
  const legal=q.distance<=b.halfAt(q.p)+10&&Math.abs(delta)<=.20;
  c.routeDecision='garden-branch-'+(legal?'deck':'edge');const trace=c.routeTrace??=[];if(race.time-(c.routeTraceAt??-1)>.10){const road=G.main.nearest(c);trace.push({t:+race.time.toFixed(3),x:+c.x.toFixed(2),y:+c.y.toFixed(2),p,branch:b.id,branchT:+q.p.toFixed(4),branchDistance:+q.distance.toFixed(1),roadDistance:+road.distance.toFixed(1),roadPhase:road.p,decision:c.routeDecision});if(trace.length>40)trace.shift();c.routeTraceAt=race.time;}
  let advance=0;if(legal){if(Math.abs(delta)<=allowance)advance=delta;else if(moved>.05)advance=Math.sign(delta)*Math.min(Math.abs(delta),allowance);}
  const committed=clamp(prior+advance,0,1),lag=Math.abs(q.p-committed)*b.length;
  c.gardenBranchCredit=Math.max(0,credit-Math.abs(advance)*b.length);
  if((q.p>=.94&&q.distance<=b.half+15&&exitOk&&committed>=.92)||(prior>.85&&q.distance>b.half+8&&exitOk&&Math.abs(R.diff(exitNear.p,p))<.035)){const id=b.id;c.onBridge=false;c.gardenBranch=null;c.gardenAim=null;c.gardenRoute=null;c.gardenBranchSample=null;c.gardenBranchCredit=0;c.gardenFall=0;c.offtrack=false;c.routePinch=null;c.routeStableP=exitNear.p;c.routeResolvedNear={...exitNear,p:exitNear.p,shortcut:false};c.shortcutCompleted=(c.shortcutCompleted||0)+1;if(race.careerParityV1){const k=id==='upper-bridge'?'careerGardenBridge':'careerGardenSaucer';c[k]=(c[k]||0)+1;}log(race,c,'exit',id);finishHandoff(c,race,exitNear.p);if(c===race.player)SND.sfx('landing');return true;}
  // R22E-E: a low exit ramp can merge laterally into the same valid road.
  // Use previously credited deck progress and continuous local road motion,
  // never the untrusted nearest-deck projection alone. A latched fall is
  // handled above and cannot be cancelled by this handoff.
  if(b.id==='upper-bridge'&&prior>=.70&&q.p>=.78&&G.bridgeHeight(q.p)<=8&&q.distance>b.halfAt(q.p)+10&&travel>.01&&travel<=28&&observed<=28&&exitOk&&exitNear.distance<=G.half-10){
   const prevRoad=R.localNearest(old,b.exit,.025),step=R.diff(exitNear.p,prevRoad.p)*G.main.length,roadGlobal=G.main.nearest(c);
   const reached=(c.gardenBranchTravel||0)>=prior*b.length*.65-65;
   if(reached&&prevRoad.distance<=G.half-5&&Math.abs(R.diff(roadGlobal.p,exitNear.p))<.003&&Math.abs(R.diff(exitNear.p,p))<.035&&step>=-travel*1.25&&step<=travel*1.9+3){
    const id=b.id;c.onBridge=false;c.gardenBranch=null;c.gardenCandidate=null;c.gardenAim=null;c.gardenRoute={sample:{x:c.x,y:c.y},credit:0};c.gardenBranchSample=null;c.gardenBranchCredit=0;c.gardenFall=0;c.gardenRetryUntil=race.time+3;c.offtrack=false;c.routePinch=null;c.routeStableP=exitNear.p;c.routeResolvedNear={...exitNear,p:exitNear.p,shortcut:false};c.routeDecision='garden-branch-exit-road';c.shortcutFailed=(c.shortcutFailed||0)+1;log(race,c,'exit-road',id);finishHandoff(c,race,exitNear.p);return true;
   }
  }
  if(legal&&lag<Math.max(32,b.length*.08)){c.gardenBranchT=committed;c.gardenFall=0;c.offtrack=false;c.routePinch=null;c.routeStableP=b.entry+(b.exit-b.entry)*committed;c.routeResolvedNear={...q,p:c.routeStableP,shortcut:true};return true;}
  if(legal&&moved>.05)c.gardenBranchT=committed;
  const road=G.main.nearest(c),from=c.gardenEntryRoadP??b.entry,roadDelta=R.diff(road.p,from),roadUnits=Math.abs(roadDelta)*G.main.length;
  const roadReachable=roadDelta>=-.014&&roadDelta<=.075&&roadUnits<=(c.gardenBranchTravel||0)*1.85+55&&Math.abs(R.diff(road.p,p))<.035;
  // Abort before a real fall only on the reachable same road arm. No exit/completion or free progress.
  if(q.distance>b.halfAt(q.p)+10&&road.distance<=G.half&&roadReachable){const id=b.id;c.onBridge=false;c.gardenBranch=null;c.gardenCandidate=null;c.gardenAim=null;c.gardenRoute={sample:{x:c.x,y:c.y},credit:0};c.gardenBranchSample=null;c.gardenBranchCredit=0;c.gardenFall=0;c.gardenRetryUntil=race.time+3;c.offtrack=false;c.routePinch=null;c.routeStableP=road.p;c.routeResolvedNear={...road,p:road.p,shortcut:false};c.routeDecision='garden-branch-abort-road';c.shortcutFailed=(c.shortcutFailed||0)+1;log(race,c,'abort-road',id);save(c,road.p);return true;}
  c.gardenFall=(c.gardenFall||0)+dt;c.offtrack=true;c.routePinch={phase:p};c.routeResolvedNear={...near,p,shortcut:false};if(c.gardenFall>.7){c.shortcutFailed=(c.shortcutFailed||0)+1;log(race,c,'fall',b.id);recover(c,b.id==='saucer-jump'?'garden-saucer-fall':'garden-bridge-fall');c.gardenRetryUntil=race.time+5;return false;}return true;
 }
 if(saucerSolid(c,old)&&race.time-(c.gardenSaucerSoundAt??-10)>.25){c.gardenSaucerSoundAt=race.time;log(race,c,'saucer-side-contact',branches[1].id);if(c===race.player)SND.sfx('impact');}
 const step=R.guard(c,p,dt,travel,c.gardenRoute||{});c.gardenRoute=step;c.routeStableP=step.progress;c.offtrack=step.status!=='road';c.routePinch=c.offtrack?{phase:p}:null;c.routeResolvedNear={...step.near,p:step.progress,shortcut:false};c.routeDecision='garden-'+step.status;c.offtrackSeconds=step.elapsed;const trace=c.routeTrace??=[];if(race.time-(c.routeTraceAt??-1)>.10||step.penalty){trace.push({t:+race.time.toFixed(3),x:+c.x.toFixed(2),y:+c.y.toFixed(2),p,near:step.near.p,d:+step.near.distance.toFixed(1),global:step.global.p,wrong:+step.wrong.toFixed(3),mismatch:+step.mismatch.toFixed(3),credit:+step.credit.toFixed(1),branch:c.gardenBranch,decision:c.routeDecision});if(trace.length>40)trace.shift();c.routeTraceAt=race.time;}if(c.offtrack&&Math.abs(R.diff(p,0))<.035)c.lapGateBlocked=true;
 if(step.penalty&&!(c.respawnGrace>0)){recover(c,'garden-route-cut');c.gardenRetryUntil=race.time+4;return false;}
 // A continuously verified road position near the curb is also a legal checkpoint.
 // Never snapshot an uncredited projection, provisional mismatch, or grass return.
 if(!c.offtrack&&step.near.distance<=G.half&&step.mismatch===0&&Math.abs(R.diff(step.progress,step.near.p))*G.main.length<20)save(c,step.progress);return true;
}
function drive(c,race,s,worldProps=[]){const p=G.mod(c.routeStableP??c.p,1),n=R.localNearest(c,p),look=65+Math.min(30,Math.abs(c.speed)*.1),b=active(c);let chosen=b||branches.find(x=>x.id===c.gardenAim);const visit=(race.elim?.round??0)+':'+c.lapsCompleted;if(c.gardenChoicesLap!==visit){c.gardenChoicesLap=visit;c.gardenChoices={};}c.gardenChoices??={};
 if(!chosen&&!(c.gardenRetryUntil>race.time)&&!(c.respawnGrace>0)&&!(c.aiRecoveryUntil>race.time)&&!(c.reverseRecovery>0)){for(const x of branches){if(race.gardenPilot&&!window.TTRGardenPilotV21.open(race,x.id))continue;if(R.diff(p,x.entry)>-(s.pace>=.999?.034:.023)&&R.diff(p,x.entry)<.003){if(c.gardenChoices[x.id]===undefined){const hard=s.pace>=.999,prob=hard?(x.id==='upper-bridge'?.96:.92):Math.min(.63,s.shortcut);const margin=x.halfAt(.30)-(c.width||35)/2;const occupied=(race.cars||[]).some(v=>v!==c&&!v.done&&!v.eliminated&&(v.gardenAim===x.id||v.gardenBranch===x.id)&&G.dist(v,c)<118&&(v.x-c.x)*Math.cos(c.a)+(v.y-c.y)*Math.sin(c.a)>-12);/* FIX21: reconsider traffic or temporary misalignment before the commit point. */const ready=margin>=8&&!occupied&&!c.offtrack&&Math.abs(K.angleDiff(c.a,G.tangent(p)))<.60;if(hard&&margin>=8&&!ready&&R.diff(p,x.entry)<-.010)continue;const heat=hard?Math.max(0,(race.elim?.round??1)-1):0;c.gardenChoices[x.id]=ready&&((c.id*37+c.lapsCompleted*23+heat*17+(x.id==='upper-bridge'?7:53))%100)/100<prob;c.shortcutDecisionCount=(c.shortcutDecisionCount||0)+1;if(c.gardenChoices[x.id])c.shortcutAttemptCount=(c.shortcutAttemptCount||0)+1;}if(c.gardenChoices[x.id]){chosen=x;c.gardenAim=x.id;break;}}}}
 if(chosen&&!b){const q=chosen.nearest(c),phasePast=R.diff(p,chosen.entry),miss=(phasePast>.019&&q.p<.24&&q.distance>chosen.halfAt(q.p)+25||chosen.id==='upper-bridge'&&phasePast>.007&&q.p<.23&&q.distance>chosen.halfAt(q.p)+9)&&n.distance<G.half-24;const invalid=R.diff(p,chosen.entry)>.03||c.respawnGrace>0||c.gardenRetryUntil>race.time||c.aiRecoveryUntil>race.time||c.reverseRecovery>0;if(miss||invalid){c.gardenChoices[chosen.id]=false;c.gardenAim=null;chosen=null;}}let target=G.main.point(p+look/G.main.length);
 // FIX19: bounded racing chord reduces path length on hard difficulty only.
 // Do not optimize the line in the protected ramp approach/exit, or during recovery.
 if(!chosen&&s.pace>=.999&&!c.offtrack&&!c.respawnGrace&&!branches.some(x=>Math.abs(R.diff(p,x.entry))<.055||Math.abs(R.diff(p,x.exit))<.020)){
  const ph=p+look/G.main.length,a=G.tangent(ph),left=G.main.point(ph-.014),right=G.main.point(ph+.014);
  const off=clamp(((left.x+right.x)*.5-target.x)*-Math.sin(a)+((left.y+right.y)*.5-target.y)*Math.cos(a),-40,40);target=G.offset(ph,off);
 }
 if(chosen){const q=chosen.nearest(c),ahead=R.diff(chosen.entry,p)*G.main.length;
  if(!b&&ahead>look*1.35){const approach=G.mod(p+Math.min(look,ahead)/G.main.length,1);const entry=chosen.point(0),ep=G.main.point(chosen.entry),a=G.tangent(chosen.entry),side=clamp((entry.x-ep.x)*-Math.sin(a)+(entry.y-ep.y)*Math.cos(a),-G.half*.45,G.half*.45);target=G.offset(approach,side);}
  else {const step=chosen.id==='upper-bridge'?(q.p<.27?51:q.p<.34?43:48):46;target=chosen.point(Math.min(1,q.p+step/chosen.length));if(s.pace>=.999&&chosen.id==='upper-bridge'&&!b){const forward=Math.max(0,Math.min(q.p,.24));target=chosen.point(Math.min(.35,forward+75/chosen.length));}}
  if(b&&chosen.id==='upper-bridge'&&c.gardenBranchT>=.65){
   const t=Math.min(q.p,c.gardenBranchT+.045),ahead=Math.min(1,t+34/chosen.length),deck=chosen.point(ahead),road=G.main.point(chosen.exit+.009),u=G.ease(clamp((t-.92)/.08,0,1));target={x:deck.x+(road.x-deck.x)*u,y:deck.y+(road.y-deck.y)*u};
  }else if(q.p>.94)target=G.main.point(chosen.exit+.009);
 }
 if(!chosen&&window.TTRRacingIntelligence&&!branches.some(x=>Math.abs(R.diff(p,x.entry))<.055||Math.abs(R.diff(p,x.exit))<.020))target=window.TTRRacingIntelligence.plan(c,race,s,T,p,G.mod(p+look/G.main.length,1),target,{obstacles:worldProps.filter(o=>o.gardenObject==='rock'||o.solid),valid:q=>R.localNearest(q,G.mod(p+look/G.main.length,1),.025).distance<G.half-(c.width||35)*.5-12});
 if(!chosen&&s.pace>=.949&&!c.offtrack&&!c.respawnGrace&&!c.reverseRecovery&&!branches.some(x=>Math.abs(R.diff(p,x.entry))<.035)){
  const phase=G.mod(p+look/G.main.length,1),a=G.tangent(phase),safe=q=>R.localNearest(q,phase,.025).distance<G.half-(c.width||35)*.5-9;
  if(window.TTRRacingIntelligence&&n.distance<G.half*.6&&!branches.some(x=>Math.abs(R.diff(x.entry,p))<.05||Math.abs(R.diff(x.exit,p))<.025))target=window.TTRRacingIntelligence.plan(c,race,s,T,p,phase,target,{obstacles:worldProps,valid:safe});
  if(s.pace>=.999&&!c.item){const pickup=(race.pickups||[]).filter(o=>o.cool<=0&&R.diff(o.segment,p)>0&&R.diff(o.segment,p)*G.main.length<look*1.8&&safe(o)).sort((a,b)=>R.diff(a.segment,p)-R.diff(b.segment,p))[0];if(pickup){const d=G.dist(c,pickup);if(d<look*1.8)target=pickup;}}
  const danger=window.TTREnvironmentEvents?.zone(race.environmentEvents,.35),hazards=worldProps.filter(o=>o.gardenObject==='rock');if(danger?.kind==='acorn')hazards.push({...danger,solid:true});
  const nearHazards=hazards.filter(o=>G.dist(o,c)<180&&(o.x-c.x)*Math.cos(c.a)+(o.y-c.y)*Math.sin(c.a)>0);
  const seg=(q,o)=>{const dx=q.x-c.x,dy=q.y-c.y,u=clamp(((o.x-c.x)*dx+(o.y-c.y)*dy)/(dx*dx+dy*dy||1),0,1);return Math.hypot(c.x+u*dx-o.x,c.y+u*dy-o.y);};
  if(nearHazards.some(o=>seg(target,o)<o.r+(c.width||35)*.5+7)){const offsets=[0,-40,40,-65,65],qs=offsets.map(d=>G.offset(phase,d)).filter(safe),score=q=>Math.min(...nearHazards.map(o=>seg(q,o)-o.r-(c.width||35)*.5));const best=qs.sort((a,b)=>score(b)-score(a))[0];if(best&&score(best)>score(target)+6)target=best;}
  if(window.TTRRaceDrivers?.avoidOil&&race.oils?.length){const plan=window.TTRRaceDrivers.avoidOil(c,race,s,target,a,safe,worldProps,{maxOffset:s.pace>=.999?76:66,filter:o=>!o.deskDeck&&!o.gardenBranch});target=plan.target;}
 }else c.aiOilSeen=null;
 const angle=K.angleDiff(Math.atan2(target.y-c.y,target.x-c.x),c.a);const steer=clamp(angle*(chosen&&s.pace>=.999?6:4),-1,1);const slow=s.pace>=.999&&chosen?.id==='upper-bridge'&&(!b||chosen.nearest(c).p<.34)&&R.diff(chosen.entry,p)<.019;const exitPace=!!b&&b.id==='upper-bridge'&&c.gardenBranchT>=.62;const cap=exitPace?190:slow?((c.width||35)>36?180:205):Infinity;return c.reverseRecovery>0?{steer:-steer||1,gas:false,brake:true}:{steer,gas:c.speed<cap,brake:c.speed>cap+9,gardenSpeedControl:slow||exitPace};}
// Forward braking is an AI-only control, distinct from the user's reverse button.
function cpuThrottle(c,ctl){if(!ctl.gardenSpeedControl||c.reverseRecovery>0||c.speed<0)return null;return {...ctl,brake:!!ctl.brake&&c.speed>Math.max(7,(c.profile?.max||250)*.10),reverseActive:false,reverseDenied:false};}
function renderRampPose(c){if(c.gardenFallLatched){const u=clamp((c.gardenFall||0)/.24,0,1);return {above:u<1,hop:(c.gardenFallStartHeight||0)*(1-u*u)*Math.cos(70*Math.PI/180)};}const b=active(c)||branches.find(b=>b.id==='upper-bridge'&&b.id===c.gardenCandidate?.id&&c.gardenCandidate.gate)||(c.onBridge?branches.slice().sort((a,b)=>a.nearest(c).distance-b.nearest(c).distance)[0]:null);if(!b)return {above:false,hop:0};const q=b.nearest(c),height=b.id==='upper-bridge'?G.bridgeHeight(q.p):G.saucerHeight(q.p),edge=G.ease((b.halfAt(q.p)+15-q.distance)/15),hop=height*edge*Math.cos(70*Math.PI/180);return {above:hop>0||!!active(c),hop};}
// Elevation follows the actual position relative to the obstacle, not a timer.
function floorPose(c,props){if(c.onBridge||c.jump>0)return 0;const len=c.length||41,wide=c.width||27,fx=Math.cos(c.a),fy=Math.sin(c.a);let lift=0;
 for(const o of props){if(o.gardenObject!=='shard'||G.dist(c,o)>len+o.r)continue;const dx=o.x-c.x,dy=o.y-c.y,f=dx*fx+dy*fy,l=-dx*fy+dy*fx;if(Math.abs(l)>wide/2+o.r)continue;const u=1-Math.abs(f)/(len*.46+o.r+5);lift=Math.max(lift,8*G.ease(u));}
 if(R.diff(c.p,G.hose.start)>=-.004&&R.diff(c.p,G.hose.end)<=.004){const d=G.hoseDistance(c),u=1-d/(len*.42+11);lift=Math.max(lift,5*G.ease(u));}return lift;}
function resetObjects(props){for(const o of props)if(o.gardenObject)Object.assign(o,{x:o.homeX,y:o.homeY,a:o.homeA,vx:0,vy:0,spin:0});}
function hitObject(c,o,resolve){if(!o.gardenObject||c.onBridge||c.jump>0)return false;if(o.gardenObject==='rock'){const hit=resolve(c,o);if(hit)c.gardenRockHits=(c.gardenRockHits||0)+1;return hit;}
 const dx=o.x-c.x,dy=o.y-c.y,fx=Math.cos(c.a),fy=Math.sin(c.a),f=dx*fx+dy*fy,l=-dx*fy+dy*fx,df=f-clamp(f,-c.length/2,c.length/2),dl=l-clamp(l,-c.width/2,c.width/2);if(Math.hypot(df,dl)>=o.r)return false;
 if(o.gardenObject==='shard'){if(c.gardenShardContact!==o&&Math.abs(c.speed)>65&&(c.gardenShardBump||0)<=0){c.gardenShardContact=o;c.gardenShardBump=.24;c.gardenShardHits=(c.gardenShardHits||0)+1;return true;}return false;}
 // A light fruit can be displaced by the bumper or rolled under a tyre.
 // On sustained contact (e.g. pinned against a pot), it must not repeatedly
 // apply a braking impulse like an immovable rock; no forced pose correction.
 if(o.r43SoftFruit===true){
  const d=Math.hypot(dx,dy),nx=d>1?dx/d:fx,ny=d>1?dy/d:fy;
  if(Math.hypot(o.vx||0,o.vy||0)<35&&Math.abs(c.speed)>25){
   const force=Math.min(175,Math.abs(c.speed)*.72+28);
   o.vx=nx*force;o.vy=ny*force;o.spin=(o.variant%2?1:-1)*force*.035;
   c.speed*=.988;c.gardenFruitHits=(c.gardenFruitHits||0)+1;
  }
  return true;
 }
 if(c.physicsModern===true){const hit=K.resolvePropContact(c,o,{maxObjectSpeed:155});if(hit&&o.gardenObject==='pebble')c.gardenPebbleHits=(c.gardenPebbleHits||0)+1;return hit;}
 const d=Math.hypot(dx,dy)||1,force=Math.min(155,Math.abs(c.speed)*.63+25),nx=d>1?dx/d:fx,ny=d>1?dy/d:fy;
 if(Math.hypot(o.vx,o.vy)<30){o.vx=nx*force;o.vy=ny*force;o.spin=(o.variant%2?1:-1)*force*.045;if(o.gardenObject!=='leaf'){c.speed*=.985;c.gardenPebbleHits=(c.gardenPebbleHits||0)+1;}}return true;}
// Loose V2.1 fruits stay on the main surface, even where an inactive shortcut's
// enlarged avoidance envelope intersects it. Do not reflect a fruit back into a car
// just because the nearby shortcut is geometrically close. Certified replay rules
// retain the original branch exclusion behavior via their frozen source.
function stepObjects(props,dt,race){
 const currentProof=race?.r22CurbsV1===true&&(['palco-r22-low-curbs-v1','palco-r23-polish-v1'].includes(race.careerScene)||['palco-r22-low-curbs-v1','palco-r23-polish-v1','palco-r42-garden-rocks-v1'].includes(race.trialScene));
 const ordinary=race?.careerParityV1===true||currentProof||race?.chatTracksV1===true&&race.roadReturnV1===true&&!race.careerV2&&!race.careerScene&&!race.proof&&!race.certifiedCareer&&!race.tutorial&&!race.r28?.cup&&['race','elimination','online'].includes(race.mode);
 for(const o of props){
  if(!o.gardenObject||!o.movable||Math.hypot(o.vx,o.vy)<.2)continue;
  const q={x:o.x+o.vx*dt,y:o.y+o.vy*dt},roadDistance=G.main.nearest(q).distance;
  const onMain=(ordinary||o.r43SoftFruit===true)&&!o.solid&&['acorn','berry'].includes(o.gardenObject)&&roadDistance<=G.half-o.r;
  const blocked=roadDistance>G.half+40||(!onMain&&branches.some(b=>b.nearest(q).distance<b.half+o.r+20))||props.some(p=>p!==o&&p.solid&&!p.movable&&G.dist(p,q)<p.r+o.r);
  if(!blocked){o.x=q.x;o.y=q.y;}else{o.vx*=-.28;o.vy*=-.28;}
  o.a+=o.spin*dt;const drag=Math.exp(-dt*(o.gardenObject==='leaf'?2.8:4.2));o.vx*=drag;o.vy*=drag;o.spin*=drag;
 }
}
// Lane-specific stagger on the return bend: maintain real bumper clearance rather than a uniform centreline gap.
function startGrid(count){const q=G.main.point(0),a=G.tangent(0),fx=Math.cos(a),fy=Math.sin(a);return Array.from({length:count},(_,i)=>{const back=44+80*Math.floor(i/2),side=count===1?0:(i%2?36:-36),center={x:q.x-fx*back,y:q.y-fy*back},p=G.main.nearest(center).p;return {x:center.x-fy*side,y:center.y+fx*side,a,p};});}
window.TTRGardenRulesV21=Object.freeze({surface,reset,active,environment,drive,cpuThrottle,renderRampPose,floorPose,startGrid,exitAssistDuration:.75,enter:()=>false,transit:()=>false,stepObjects,resetObjects,hitObject,markOil(c,o){o.deskDeck=!!active(c);o.gardenBranch=c.gardenBranch||null;return o;},sameOilSurface(c,o){return (c.gardenBranch||null)===(o.gardenBranch||null);},drawDeckOil(ctx,o,clock,draw){const b=branches.find(s=>s.id===o.gardenBranch);if(!b)return;const lift=renderRampPose({...o,gardenBranch:b.id}).hop;ctx.save();ctx.translate(0,-lift/(window.TTRCameraLab?.factor||1));draw(ctx,o,clock);ctx.restore();},contactSnapshot,softenContact,railContact,saucerSolid});})();
