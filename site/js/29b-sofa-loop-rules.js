/* Sofa Loop R2: track-local rules. No rendering, timers, storage or network. */
(function(root){'use strict';
const Physics=typeof module==='object'&&module.exports?require('./01-core.js'):root.TTRCore;
const T=typeof module==='object'&&module.exports?require('./29-sofa-loop-track.js'):root.TTRSofaTrack;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),wrap=p=>((p%1)+1)%1,delta=(a,b)=>wrap(b-a+.5)-.5;
const distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),angle=(a,b)=>Math.atan2(Math.sin(a-b),Math.cos(a-b));
const P=T.points, S=T.shortcut, N=P.length, branch=S.points.map(([x,y,z])=>({x,y,z}));
const cumulative=[0];for(let i=1;i<branch.length;i++)cumulative.push(cumulative[i-1]+distance(branch[i-1],branch[i]));const L=cumulative.at(-1);
function projection(q,a,b){const dx=b.x-a.x,dy=b.y-a.y,u=clamp(((q.x-a.x)*dx+(q.y-a.y)*dy)/(dx*dx+dy*dy||1),0,1),x=a.x+u*dx,y=a.y+u*dy;return {x,y,u,distance:Math.hypot(q.x-x,q.y-y),a:Math.atan2(dy,dx)};}
function roadNear(q,p,window=.026){let best={distance:Infinity};const mid=Math.floor(wrap(p)*N),span=Math.ceil(window*N);for(let j=mid-span;j<=mid+span;j++){const i=(j%N+N)%N,a=P[i],b=P[(i+1)%N],n=projection(q,a,b);if(n.distance<best.distance)best={...n,p:wrap((i+n.u)/N),halfWidth:a.halfWidth+(b.halfWidth-a.halfWidth)*n.u,z:a.z+(b.z-a.z)*n.u};}return best;}
function branchNear(q){let best={distance:Infinity};for(let i=0;i<branch.length-1;i++){const n=projection(q,branch[i],branch[i+1]);if(n.distance<best.distance)best={...n,t:(cumulative[i]+n.u*(cumulative[i+1]-cumulative[i]))/L,i};}return best;}
function shortcutPoint(t){const u=clamp(t,0,1)*L;let i=0;while(i<branch.length-2&&cumulative[i+1]<u)i++;const a=branch[i],b=branch[i+1],f=(u-cumulative[i])/(cumulative[i+1]-cumulative[i]);return {x:a.x+(b.x-a.x)*f,y:a.y+(b.y-a.y)*f,z:a.z+(b.z-a.z)*f};}
const gate=cumulative[S.alternateCheckpoint.gatePointIndex]/L;
function extent(c,a){const d=angle(c.a,a);return Math.abs(Math.sin(d))*(c.length||60)/2+Math.abs(Math.cos(d))*(c.width||40)/2;}
function fits(c,b,margin=0){const approach=b.t<.34,exit=b.t>.75;const half=approach?S.approachHalfWidth:exit?S.mergeHalfWidth:S.halfWidth;return b.distance+extent(c,b.a)*(approach||exit?.55:1)<=half+(approach||exit?Math.min(10,margin):Math.min(3,margin));}
const pre=wrap(S.entry-380/T.length);
// Entry retries must be allowed after recovery, but only through the beginning of the branch.
const entryFit=(c,b)=>b.distance+extent(c,b.a)*.55<=S.approachHalfWidth;
function snapshot(c,p,atCentre=false){const q=atCentre?T.point(p):c;return {x:q.x,y:q.y,p,a:atCentre?T.tangent(p):c.a,laps:c.lapsCompleted||0,flags:(c.flags||[false,false,false]).slice(),elimDistance:c.elimDistance};}
function clear(c){c.sofaTry=false;c.sofaBranch=null;c.sofaCandidate=null;c.sofaOffSafe=null;c.onBridge=false;}
function restoreBefore(c){c.sofaCableLatched=false;c.sofaCableBump=0;c.sofaMagazine=null;c.sofaHazard=null;const b=c.sofaBranch||c.sofaCandidate;if(b?.safe){c.routePinch={phase:b.safe.p,safe:b.safe};c.offtrackEntry=null;}else if(c.sofaOffSafe){c.routePinch={phase:c.sofaOffSafe.p,safe:c.sofaOffSafe};c.offtrackEntry=null;}clear(c);}
function fail(c,recover,reason,shortcut=false){if(shortcut)c.shortcutFailed=(c.shortcutFailed||0)+1;const safe=c.sofaBranch?.safe||c.sofaCandidate?.safe||c.sofaOffSafe;restoreBefore(c);
 // The entrance recovery must be upstream of the approach, including a failed retry on the main arm.
 if(safe&&Math.abs(delta(S.entry,safe.p))<.055&&delta(pre,safe.p)>0){const anchor=snapshot(c,pre,true);anchor.flags=safe.flags.slice();anchor.laps=safe.laps;if(Number.isFinite(safe.elimDistance))anchor.elimDistance=Math.max(0,safe.elimDistance-Math.max(0,delta(pre,safe.p))*T.length);c.routePinch={phase:pre,safe:anchor};c.offtrackEntry=null;}
 recover(c,reason);return false;}
function baseSurface(c){const p=wrap(c.routeStableP??c.p??0),sec=T.sections;if(c.sofaBranch)return {name:'remote',grip:1,speed:1};if(p>=sec['armrest-climb']&&p<sec['magazine-entry'])return {name:'armrest',grip:.94,speed:.92};if(p>=sec['magazine-entry']&&p<sec['magazine-exit']||p>=sec['return-bridge-east']&&p<sec['cushion-return'])return {name:'paper',grip:.91,speed:.97-.025*clamp(magazinePose(c).slope*5,0,1)};if(p>=sec['magazine-exit']&&p<sec['return-bridge-east'])return {name:'wood',grip:1,speed:1};return {name:'fabric',grip:1.04,speed:.92};}
// Static surfaces: polygon rendered on the same coordinates used by physics.
function inPolygon(c,poly){let inside=false;for(let i=0,j=poly.length-1;i<poly.length;j=i++){const a=poly[i],b=poly[j];if((a[1]>c.y)!==(b[1]>c.y)&&c.x<(b[0]-a[0])*(c.y-a[1])/(b[1]-a[1])+a[0])inside=!inside;}return inside;}
function hazardAt(c){if(c.onBridge||c.sofaBranch||c.jump>0)return null;return T.hazards.find(h=>Math.abs(c.x-h.x)<145&&Math.abs(c.y-h.y)<145&&inPolygon(c,h.polygon))||null;}
function surface(c){const b=baseSurface(c),h=hazardAt(c);if(!h)return b;return {...b,name:h.id,grip:b.grip*(h.id==='cola'?.58:.93),speed:b.speed*(h.id==='crumbs'?.79:.98)};}
function hazardStep(c,dt,race,SND){c.sofaPillowCd=Math.max(0,(c.sofaPillowCd||0)-dt);const h=hazardAt(c),key=h?.id||null;if(c.sofaHazard!==key){c.sofaHazard=key;if(key){const k=key==='cola'?'sofaColaHits':'sofaCrumbHits';c[k]=(c[k]||0)+1;if(c===race?.player)SND?.sfx(key==='cola'?'slowSurface':'rindSurface');}}if(key==='crumbs'&&c.speed>0)c.speed*=Math.exp(-dt*.75);return key;}
function environment(c,old,dt,race,recover,SND){
 const p=wrap(c.routeStableP??c.p??0),m=distance(c,old),n=roadNear(c,p),nearBranch=!!(c.sofaCandidate||c.sofaBranch||Math.abs(delta(S.entry,p))<.04),b=nearBranch?branchNear(c):null,prev=nearBranch?branchNear(old):null,roadOK=n.distance<=n.halfWidth+22;
 let v=c.sofaCandidate;
 // A candidate is captured at the entrance, never in the middle of the bypass.
 if(!v&&!c.sofaBranch&&(!race.extraPilot||window.TTRExtraPilot.open(race))&&nearBranch&&Math.abs(delta(S.entry,p))<.04&&prev.t<.22&&b.t<.25&&entryFit(c,b)&&c.speed>0&&m<40&&b.t>=prev.t-.006&&Math.cos(angle(c.a,b.a))>.10){
  const safe=snapshot(c,pre,true);if(Number.isFinite(safe.elimDistance))safe.elimDistance=Math.max(0,safe.elimDistance-Math.max(0,delta(pre,p))*T.length);v=c.sofaCandidate={safe,t:prev.t,travel:0,gate:false,bad:0};
 }
 if(v&&!c.sofaBranch){const continuous=Math.abs(b.t-v.t)*L<=Math.max(14,Math.min(m,40)*2.7+5)&&b.t>=v.t-.025;
  if(!continuous||b.t>.63){c.sofaCandidate=null;v=null;}
  else if(!entryFit(c,b)){v.bad=(v.bad||0)+dt;if(v.bad>.28){c.sofaCandidate=null;v=null;}else v.t=b.t;}
  else {v.bad=0;v.travel+=Math.min(m,40);v.t=b.t;
   if(n.distance>n.halfWidth-20&&b.t>.12){c.sofaBranch=v;c.sofaCandidate=null;c.onBridge=true;c.shortcutEntered=(c.shortcutEntered||0)+1;SND?.sfx('ramp');}
  }
 }
 const s=c.sofaBranch;
 if(s){const out=roadNear(c,S.exit,.021);const merge=out.distance<out.halfWidth-8&&Math.abs(delta(S.exit,out.p))<.022&&Math.cos(angle(c.a,T.tangent(out.p)))>-.25;
  if(s.t>=.78&&b.t>=.78&&s.gate&&s.travel>L*.68&&m<40&&Math.abs(b.t-s.t)*L<=Math.max(14,m*2.7+5)&&c.speed>0&&merge){c.routeStableP=out.p;c.routeResolvedNear={...out,shortcut:false};c.offtrack=false;c.offtrackSeconds=0;c.routePinch=null;if(c.flags?.[0])c.flags[1]=true;c.lastCheckpoint=out.p;c.lastValidPosition=snapshot(c,out.p);clear(c);c.shortcutCompleted=(c.shortcutCompleted||0)+1;SND?.sfx('rampDown');return true;}
  const continuous=Math.abs(b.t-s.t)*L<=Math.max(14,Math.min(m,40)*2.7+5),forward=b.t>=s.t-.026;
  if(!fits(c,b,13)||!continuous||!forward){s.bad+=dt;if(!continuous||s.bad>.55)return fail(c,recover,'sofa-shortcut-failed',true);}else{s.bad=0;s.travel+=Math.min(m,40);if(s.t<gate&&b.t>=gate&&c.speed>0&&Math.cos(angle(c.a,b.a))>.35)s.gate=true;s.t=b.t;}
  if(s.t>.95&&s.gate&&s.travel>L*.70&&fits(c,b,13)&&c.speed>0){const out=roadNear(c,S.exit,.018);if(out.distance<out.halfWidth-10&&Math.abs(delta(S.exit,out.p))<.015&&Math.cos(angle(c.a,T.tangent(out.p)))>.25){c.routeStableP=out.p;c.routeResolvedNear={...out,shortcut:false};c.offtrack=false;c.offtrackSeconds=0;c.routePinch=null;if(c.flags?.[0])c.flags[1]=true;c.lastCheckpoint=out.p;c.lastValidPosition=snapshot(c,out.p);clear(c);c.shortcutCompleted=(c.shortcutCompleted||0)+1;SND?.sfx('rampDown');return true;}}
  const phase=S.entry+(S.exit-S.entry)*clamp(s.t,0,.98);c.routeStableP=phase;c.routeResolvedNear={...b,p:phase,shortcut:true};c.offtrack=false;c.offtrackSeconds=0;c.routePinch=null;c.routeDecision='sofa-shortcut';return true;
 }
 const advance=delta(p,n.p)*T.length,allowed=Math.max(.15,Math.min(m,40)*2.7+.3),phase=roadOK?wrap(p+clamp(advance,-allowed,allowed)/T.length):p;
 // Preserve progress on the legal local arm; crossing a nearby road cannot advance it.
 c.routeStableP=phase;c.routeResolvedNear={...n,p:phase,shortcut:false};c.offtrack=!roadOK;c.offtrackSeconds=c.offtrack?(c.offtrackSeconds||0)+dt:0;
 c.routeDecision=c.offtrack?'sofa-outside':'sofa-road';if(race.time-(c.routeTraceAt??-Infinity)>=.10){const log=c.routeTrace??=[];log.push({t:+race.time.toFixed(3),x:+c.x.toFixed(2),y:+c.y.toFixed(2),p,near:n.p,d:+n.distance.toFixed(1),stable:phase,decision:c.routeDecision});if(log.length>40)log.shift();c.routeTraceAt=race.time;}
 if(c.offtrack){if(!c.sofaOffSafe)c.sofaOffSafe=c.lastValidPosition||snapshot(c,p,true);c.routePinch={phase:c.sofaOffSafe.p,safe:c.sofaOffSafe};const returning=n.distance<roadNear(old,p,.045).distance&&Math.abs(delta(p,n.p))<.012;if(!(c.respawnGrace>0)&&(n.distance>n.halfWidth+65&&c.offtrackSeconds>(returning?.65:.35)||c.offtrackSeconds>(returning?1.65:1.3)))return fail(c,recover,'sofa-route-cut');}
 else {c.sofaOffSafe=null;c.routePinch=null;if(n.distance<n.halfWidth-25&&Math.abs(delta(phase,n.p))*T.length<24&&c.speed>=0&&Math.cos(angle(c.a,T.tangent(n.p)))>.35&&!(c.respawnGrace>0)){c.lastValidPosition=snapshot(c,phase);c.lastCheckpoint=phase;}}
 c.routeDecision=c.offtrack?'sofa-outside':'sofa-road';return true;
}
// The same spline baked into the floor supplies the ground contacts. One impact per crossing.
const cablePoints=T.cable.points.map(([x,y])=>({x,y}));
function cableDistance(q){let best=Infinity;for(let i=1;i<cablePoints.length;i++)best=Math.min(best,projection(q,cablePoints[i-1],cablePoints[i]).distance);return best;}
function cableContact(c,old,race,SND){const p=wrap(c.routeStableP??c.p??0);if(p<T.cable.activeFrom||p>T.cable.activeTo||c.sofaBranch||c.onBridge||c.jump>0||c.respawnGrace>0){c.sofaCableLatched=false;return false;}
 const r=T.cable.radius+(c.width||40)*.50,d=cableDistance(c);if(d>r+9){c.sofaCableLatched=false;return false;}if(d>r||c.sofaCableLatched||Math.abs(c.speed)<12)return false;
 c.sofaCableLatched=true;c.sofaCableBump=.24;c.sofaCableHits=(c.sofaCableHits||0)+1;c.speed*=.965;if(c===race?.player)SND?.sfx('bathBrushRib');return true;}
function cableLift(c){return c.sofaCableBump>0?Math.sin(Math.PI*clamp(c.sofaCableBump/.24,0,1))*10:0;}
function magazinePose(c){const p=wrap(c.routeStableP??c.p??0),bridge=T.magazines.find(b=>p>=b.from-.004&&p<=b.to+.004);const height=u=>{const b=T.magazines.find(m=>u>=m.from&&u<=m.to);if(!b)return T.point(u).z;const t=(u-b.from)/(b.to-b.from);return T.point(u).z+15*Math.pow(Math.sin(Math.PI*t),.75);};const z=height(p),step=Math.max(12,(c.length||45)*.5)/T.length;const front=height(p+step),rear=height(p-step);const forward=Math.cos(angle(c.a??T.tangent(p),T.tangent(p)));const slope=(front-rear)/(step*2*T.length)*forward;const pitch=bridge?clamp(slope*2.35,-.28,.28):0;return {bridge:bridge?.id||null,z,pitch,slope};}
// R19 revised Sofa: the four paper slabs are rigid planes. Each pair spans the
// complete original footprint from the flat cushion (0) to the tabletop (112).
// Physical support checks the actual XY footprint, not an arbitrary lap phase.
const LEVEL_TABLE=112,LEVEL_BOUNDS=[2516,306,3778,1887];
const levelInside=(x,y,b)=>x>=b[0]&&x<=b[2]&&y>=b[1]&&y<=b[3];
function levelRamp(x,i=0){const b=T.magazines[i].bounds;return LEVEL_TABLE*clamp((x-b[0])/(b[2]-b[0]),0,1);}
function levelSupport(x,y){const i=T.magazines.findIndex(m=>levelInside(x,y,m.bounds));if(i>=0)return levelRamp(x,i);return levelInside(x,y,LEVEL_BOUNDS)?LEVEL_TABLE:0;}
function levelShortcutPoint(t){const q=shortcutPoint(t);return {...q,z:q.z+LEVEL_TABLE-32};}
function levelPose(c){
 const p=wrap(c.routeStableP??c.p??0),q=T.point(p),x=Number.isFinite(c.x)?c.x:q.x,y=Number.isFinite(c.y)?c.y:q.y,a=c.a??T.tangent(p),i=T.magazines.findIndex(m=>levelInside(x,y,m.bounds));
 const step=Math.max(12,(c.length||45)*.5),dx=Math.cos(a)*step,dy=Math.sin(a)*step,front=levelSupport(x+dx,y+dy),rear=levelSupport(x-dx,y-dy);
 const z=c.sofaBranch?levelShortcutPoint(c.sofaBranch.t).z:levelSupport(x,y),slope=(front-rear)/(step*2);
 return {bridge:i>=0?T.magazines[i].id:null,z,pitch:c.sofaBranch?0:clamp(slope,-.28,.28),slope};
}
function levelRampPose(c){const m=levelPose(c);return {above:!!c.sofaBranch,hop:Math.max(0,m.z*.79),pitch:m.pitch};}
function magazineStep(c,race,SND){const m=magazinePose(c),key=m.bridge;if(key!==c.sofaMagazine){if(c===race?.player&&key)SND?.sfx('boxWood');if(c===race?.player&&c.sofaMagazine&&!key)SND?.sfx('rampDown');c.sofaMagazine=key;}return m;}
function renderRampPose(c){const m=magazinePose(c),z=c.sofaBranch?shortcutPoint(c.sofaBranch.t).z:m.z;return {above:!!c.sofaBranch,hop:Math.max(0,z*.79),pitch:c.sofaBranch?0:m.pitch};}
// Collider circles placed along the shape of the long props. Static geometry is shared; instances are copied per race.
const props=T.props.flatMap(o=>{if(!o.length)return [{...o,r:o.radius||24,type:'sofa-'+o.kind}];if(o.kind==='gamepad'){const parts=[[-65,-15,43],[0,0,39],[65,-15,43],[-67,43,29],[67,43,29],[0,-30,39]];return parts.map(([u0,v0,r0],i)=>{const u=u0*o.length/220,v=v0*o.width/150,r=r0*Math.min(o.length/220,o.width/150);return {...o,id:o.id+'-contact-'+i,x:o.x+Math.cos(o.angle)*u-Math.sin(o.angle)*v,y:o.y+Math.sin(o.angle)*u+Math.cos(o.angle)*v,r,type:'sofa-'+o.kind,colliderOnly:true};});}const r=o.width*.46,span=Math.max(0,o.length/2-r),offsets=[-span,0,span];return offsets.map((s,i)=>({...o,id:o.id+'-contact-'+i,x:o.x+Math.cos(o.angle)*s,y:o.y+Math.sin(o.angle)*s,r,type:'sofa-'+o.kind,colliderOnly:true}));});
function contact(c,o,resolve,dt=1/60){if(c.onBridge||o.drop>0||(c.jump>0&&o.kind!=='gamepad'&&o.kind!=='cola-bottle'&&o.kind!=='pillow'))return false;if(o.movable){if(c.physicsModern===true){const hit=Physics.resolvePropContact(c,o,{maxObjectSpeed:110});if(hit&&c.sofaLastProp!==o){c.sofaBump=.18;c.sofaLastProp=o;}return hit;}const d=distance(c,o),r=o.r+(c.width||40)*.42;if(d>=r)return false;const nx=(o.x-c.x)/(d||1),ny=(o.y-c.y)/(d||1);o.vx=(o.vx||0)+nx*Math.min(110,Math.abs(c.speed)*.38);o.vy=(o.vy||0)+ny*Math.min(110,Math.abs(c.speed)*.38);o.x+=nx*Math.min(4,r-d);o.y+=ny*Math.min(4,r-d);if(c.sofaLastProp!==o||!(c.sofaBump>0)){c.speed*=o.kind==='coin'?.97:.91;c.sofaBump=.18;c.sofaLastProp=o;}return true;}if(o.kind==='pillow'){const fx=Math.cos(c.a),fy=Math.sin(c.a);const score=q=>{const x=q.x-c.x,y=q.y-c.y,u=x*fx+y*fy,v=-x*fy+y*fx;return q.r-Math.hypot(u-clamp(u,-c.length/2,c.length/2),v-clamp(v,-c.width/2,c.width/2));};const parts=props.filter(q=>q.kind==='pillow'),best=parts.reduce((a,b)=>score(b)>score(a)?b:a);if(best.id!==o.id||score(best)<=0)return false;const before=c.jump||0,x=c.x,y=c.y;c.jump=0;const hit=resolve(c,best);if(!hit){c.jump=before;return false;}c.jumpTotal=0;const dx=c.x-x,dy=c.y-y,l=Math.hypot(dx,dy);if(l>0&&!(c.sofaPillowCd>0)){const nx=dx/l,ny=dy/l,inc=-(fx*nx+fy*ny)*c.speed;if(inc>12){const impulse=Math.min(78,inc*.52);c.hitVX=(c.hitVX||0)+nx*impulse;c.hitVY=(c.hitVY||0)+ny*impulse;const hv=Math.hypot(c.hitVX,c.hitVY);if(hv>138){c.hitVX*=138/hv;c.hitVY*=138/hv;}c.sofaPillowCd=.22;c.sofaBump=.18;}}return true;}if(o.kind==='gamepad'){const fx=Math.cos(c.a),fy=Math.sin(c.a);const score=q=>{const x=q.x-c.x,y=q.y-c.y,u=x*fx+y*fy,v=-x*fy+y*fx;return q.r-Math.hypot(u-clamp(u,-c.length/2,c.length/2),v-clamp(v,-c.width/2,c.width/2));};const parts=props.filter(q=>q.kind==='gamepad');const best=parts.reduce((a,b)=>score(b)>score(a)?b:a);if(best.id!==o.id||score(best)<=0)return false;const before=c.jump||0;c.jump=0;const hit=resolve(c,best);if(hit){c.jumpTotal=0;c.jumpCd=Math.max(c.jumpCd||0,.25);c.sofaControllerHits=(c.sofaControllerHits||0)+1;}else c.jump=before;return hit;}if(o.kind==='cola-bottle'&&c.jump>0){const jump=c.jump;c.jump=0;const hit=resolve(c,o);if(!hit)c.jump=jump;else c.jumpTotal=0;return hit;}return o.solid?resolve(c,o):false;}
function stepObjects(list,dt){for(const o of list){if(!o.movable)continue;o.drop=Math.max(0,(o.drop||0)-dt);o.x+=(o.vx||0)*dt;o.y+=(o.vy||0)*dt;o.vx=(o.vx||0)*Math.exp(-dt*4);o.vy=(o.vy||0)*Math.exp(-dt*4);o.x=clamp(o.x,20,T.world.w-20);o.y=clamp(o.y,20,T.world.h-20);}}
function scatterPopcorn(list,r,d){for(let i=0;i<3;i++){if(list.filter(o=>o.kind==='popcorn').length>=12)break;const a=T.tangent(d.p),q=T.point(d.p+.002*i),side=(i-1)*32,x=q.x-Math.sin(a)*side,y=q.y+Math.cos(a)*side;if((r.cars||[]).some(c=>distance(c,{x,y})<55))continue;list.push({id:'pop-event-'+list.length,kind:'popcorn',type:'sofa-popcorn',x,y,r:13,movable:true,solid:false,visualOnly:true,drop:.35+i*.10,vx:Math.cos(a)*30,vy:Math.sin(a)*30});}}
function drive(c,race,skill,list=props){const p=wrap(c.routeStableP??c.p??0),speed=Math.max(0,c.speed),look=45+speed*.22;let q=T.point(p+look/T.length);
 // Decide once per lap; reserve a clear approach, and use the same physical path as human drivers.
 const rel=delta(S.entry,p),visit=`${race.elim?.round||0}:${c.lapsCompleted||0}`;
 if(race.extraPilot&&!window.TTRExtraPilot.open(race))c.sofaTry=false;
 if((!race.extraPilot||window.TTRExtraPilot.open(race))&&rel>=-.023&&rel<-.008&&c.sofaChoice!==visit){c.sofaChoice=visit;c.sofaTry=Math.random()<(skill?.pace>=.999?.85:skill?.shortcut??0);c.shortcutDecisionCount=(c.shortcutDecisionCount||0)+1;}
 if(c.sofaTry&&!c.sofaBranch&&rel>=-.008&&rel<.028){const b=branchNear(c),busy=(race.cars||[]).some(v=>v!==c&&!v.done&&!v.eliminated&&(v.sofaBranch&&distance(v,c)<180||v.sofaTry&&distance(v,c)<130));if(busy||b.distance>120||c.respawnGrace>0)c.sofaTry=false;else if(c.sofaAttempt!==visit){c.sofaAttempt=visit;c.shortcutAttemptCount=(c.shortcutAttemptCount||0)+1;}}
 const use=!!c.sofaBranch||!!c.sofaTry&&rel>=-.008&&rel<.028;
 if(use){const b=branchNear(c);q=shortcutPoint(Math.min(1,b.t+(32+speed*.14)/L));if(b.t>.94)q=T.point(S.exit+.008);}
 else {const a=T.tangent(p+look/T.length),nx=-Math.sin(a),ny=Math.cos(a);const h=T.hazards.find(h=>{const ahead=delta(p,h.phase)*T.length;return ahead>-h.halfLength-20&&ahead<h.halfLength+look+85;});if(h){const ahead=delta(p,h.phase)*T.length,blend=clamp((h.halfLength+look+85-ahead)/85,0,1)*clamp((ahead+h.halfLength+20)/45,0,1),off=-h.side*Math.min(72,96-(c.width||40)/2-5)*blend;q={x:q.x+nx*off,y:q.y+ny*off};}for(const o of list){if(o.solid&&distance(o,c)<o.r+110&&Math.cos(angle(Math.atan2(o.y-c.y,o.x-c.x),c.a))>.3){const side=(o.x-q.x)*nx+(o.y-q.y)*ny>0?-1:1;q={x:q.x+nx*side*35,y:q.y+ny*side*35};break;}}}
 const err=angle(Math.atan2(q.y-c.y,q.x-c.x),c.a),pace=clamp(skill?.pace??.95,.8,1),limit=c.profile.max*surface(c).speed,cap=Math.min(limit*pace*(Math.abs(err)>.65?.70:Math.abs(err)>.40?.86:1),use?Math.min(limit,branchNear(c).t>.37&&branchNear(c).t<.70?198:172):Infinity);const brake=speed>cap+12;return {steer:clamp(err*Math.max(2.7,skill?.steer||3.1),-1,1),gas:!brake&&speed<cap,brake};}
const noop=()=>false;
const track=Object.freeze({...T,entry:S.entry,exit:S.exit,bridgeHalf:S.halfWidth,shortcutSamples:branch,shortcutPoint,shortcutNearest:branchNear,props,movable:[],clipBump:c=>Math.max(cableLift(c),c.sofaBump>0?Math.sin(Math.PI*c.sofaBump/.18)*5:0)});
const rules=Object.freeze({roadNear,branchNear,shortcutPoint,gate,pre,fits,surface,hazardAt,hazardStep,environment,cableDistance,cableContact,cableLift,magazinePose,levelRamp,levelPose,levelRampPose,levelShortcutPoint,LEVEL_TABLE,magazineStep,restoreBefore,clear,renderRampPose,contact,drive,enter:noop,transit:noop,exitAssistDuration:.75,resetObjects:noop,stepObjects,scatterPopcorn,hitObject:noop,contactSnapshot:noop,softenContact:noop,markOil:(c,o)=>{o.deskDeck=!!c.onBridge;},sameOilSurface:(c,o)=>!!c.onBridge===!!o.deskDeck,drawDeckOil:(g,o,clock,draw)=>draw(g,o,clock)});
if(typeof module==='object'&&module.exports)module.exports={track,rules};else{root.TTRSofaTrack=track;root.TTRSofaRules=rules;}
})(typeof globalThis!=='undefined'?globalThis:this);
