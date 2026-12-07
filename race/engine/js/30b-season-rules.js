/* TTR season one, track-local geometry, events and racing intelligence.
 * Shared physics: every driver uses the native core steering, brake and collision solver.
 * The route verifier never moves a car except by the normal recovery callback. */
(function(root){'use strict';
const Physics=typeof module==='object'&&module.exports?require('./01-core.js'):root.TTRCore;
const data=typeof module==='object'&&module.exports?require('./30-season-tracks.js'):root.TTRSeasonData;
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),wrap=p=>((p%1)+1)%1,delta=(a,b)=>wrap(b-a+.5)-.5;
const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),angle=(a,b)=>Math.atan2(Math.sin(a-b),Math.cos(a-b));
const smooth=u=>{u=clamp(u,0,1);return u*u*(3-2*u);};
const hash=(a,b,c)=>{let x=(Math.imul(a+1,73856093)^Math.imul(b+1,19349663)^Math.imul(c+1,83492791))>>>0;x=Math.imul(x^(x>>>16),0x45d9f3b)>>>0;x=Math.imul(x^(x>>>16),0x45d9f3b)>>>0;return ((x^(x>>>16))>>>0)/4294967296;};
function project(q,a,b){const dx=b.x-a.x,dy=b.y-a.y,u=clamp(((q.x-a.x)*dx+(q.y-a.y)*dy)/(dx*dx+dy*dy||1),0,1),x=a.x+dx*u,y=a.y+dy*u;return {x,y,u,distance:Math.hypot(q.x-x,q.y-y),a:Math.atan2(dy,dx)};}
function make(d,index){
 const playroom=d.id==='playroom-panic', refined=true;
 const P=d.points.map(([x,y,z,halfWidth])=>({x,y,z,halfWidth})),N=P.length,L=d.length,w=d.laneHalf;
 const point=p=>{const f=wrap(p)*N,i=Math.floor(f),u=f-i,a=P[i],b=P[(i+1)%N];return {x:a.x+(b.x-a.x)*u,y:a.y+(b.y-a.y)*u,z:0,halfWidth:w};};
 const tangent=p=>{const a=point(p-.0005),b=point(p+.0005);return Math.atan2(b.y-a.y,b.x-a.x);};
 const offset=(p,x)=>{const a=tangent(p),q=point(p);return {x:q.x-Math.sin(a)*x,y:q.y+Math.cos(a)*x,a};};
 function roadNear(q,p,window=.021){let best={distance:Infinity};const i0=Math.floor(wrap(p)*N),span=Math.ceil(window*N);for(let j=i0-span;j<=i0+span;j++){const i=(j%N+N)%N,n=project(q,P[i],P[(i+1)%N]);if(n.distance<best.distance)best={...n,p:wrap((i+n.u)/N),halfWidth:w,z:0};}return best;}
 const shortcuts=d.shortcuts.map((s,k)=>{const samples=s.points.map(([x,y,z])=>({x,y,z})),cum=[0];for(let i=1;i<samples.length;i++)cum.push(cum.at(-1)+dist(samples[i-1],samples[i]));const length=cum.at(-1);
  function near(q){let best={distance:Infinity};for(let i=0;i<samples.length-1;i++){const n=project(q,samples[i],samples[i+1]);if(n.distance<best.distance)best={...n,t:(cum[i]+n.u*(cum[i+1]-cum[i]))/length};}return best;}
  function at(t){const x=clamp(t,0,1)*length;let i=0;while(i<samples.length-2&&cum[i+1]<x)i++;const a=samples[i],b=samples[i+1],f=(x-cum[i])/(cum[i+1]-cum[i]);return {x:a.x+(b.x-a.x)*f,y:a.y+(b.y-a.y)*f,z:a.z+(b.z-a.z)*f};}
  return Object.freeze({...s,k,samples,s:samples,near,at,length});});
 const closestBranch=q=>shortcuts.reduce((best,s)=>{const n=s.near(q);return n.distance<best.distance?{...n,branch:s}:best;},{distance:Infinity});
 const textureZone=playroom?{from:.20,to:.225,kind:'rails'}:d.theme==='terrace'?{from:.30,to:.325,kind:'hose'}:null;
 const track=Object.freeze({...d,points:P,point,tangent,offset,textureZone,shortcuts,entry:shortcuts[0].entry,exit:shortcuts[0].exit,shortcutSamples:shortcuts[0].samples,shortcutNearest:closestBranch,shortcutPoint:shortcuts[0].at,bridgeHalf:shortcuts[0].halfWidth,props:d.props,movable:[],clipBump:c=>c.seasonBump>0?Math.sin(Math.PI*clamp(c.seasonBump/.18,0,1))*4:0});
 const snapshot=(c,p,centre=false)=>{const q=centre?point(p):c;return {x:q.x,y:q.y,a:centre?tangent(p):c.a,p:wrap(p),laps:c.lapsCompleted||0,flags:(c.flags||[false,false,false]).slice(),elimDistance:c.elimDistance};};
 function fits(c,b,s,margin=0){const e=angle(c.a,b.a),size=Math.abs(Math.sin(e))*(c.length||58)/2+Math.abs(Math.cos(e))*(c.width||40)/2;return b.distance+size<=s.halfWidth+margin;}
 function clear(c){c.seasonBranch=null;c.seasonCandidate=null;c.seasonOffSafe=null;c.seasonAim=null;c.seasonPlan=null;c.onBridge=false;}
 function restoreBefore(c){const safe=c.seasonBranch?.safe||c.seasonCandidate?.safe||c.seasonOffSafe;if(safe){c.routePinch={phase:safe.p,safe};c.offtrackEntry=null;}clear(c);}
 // Recovery stays before the verified entry, never grants a checkpoint and never rewinds across the finish.
 function upstream(c,safe,p,meters){const lap=c.lapsCompleted||0;const back=Math.max(.001,p-meters/L);const flags=(safe?.flags||c.flags||[false,false,false]).map((v,i)=>!!v&&back>=[.25,.50,.75][i]);const q=point(back);return {...q,p:back,a:tangent(back),laps:lap,flags,elimDistance:Number.isFinite(safe?.elimDistance)?Math.max(0,safe.elimDistance-Math.max(0,delta(back,safe.p))*L):c.elimDistance};}
 function fail(c,recover,reason,shortcut=false){if(shortcut)c.shortcutFailed=(c.shortcutFailed||0)+1;
  if(refined){const safe=c.seasonBranch?.safe||c.seasonCandidate?.safe||c.seasonOffSafe||c.lastValidPosition;const p=wrap(c.routeStableP??c.p??0),near=closestBranch(c);const entry=c.seasonBranch?.s||c.seasonCandidate?.s||(near.distance<near.branch.halfWidth+90&&near.t<.55&&Math.abs(delta(near.branch.entry,p))<.055?near.branch:null);
   if(safe&&safe.laps===(c.lapsCompleted||0)){const target=entry?Math.max(.001,Math.min(safe.p,entry.entry-400/L)):Math.max(.001,safe.p-150/L);const earlier=upstream(c,safe,target,0);c.seasonBranch=null;c.seasonCandidate=null;c.seasonOffSafe=earlier;}}
  restoreBefore(c);recover(c,reason);return false;}
 function trace(c,race,n,branch=null){if(!Number.isFinite(race.time)||race.time-(c.routeTraceAt??-Infinity)<.099)return;c.routeTraceAt=race.time;const log=c.routeTrace??=[];log.push({t:+race.time.toFixed(3),x:+c.x.toFixed(2),y:+c.y.toFixed(2),p:c.p,stable:c.routeStableP,near:n.p??null,d:+n.distance.toFixed(1),branch:branch?.s?.id??null,branchT:branch?+n.t.toFixed(4):null,decision:c.routeDecision??null});if(log.length>40)log.shift();}
 function environment(c,old,dt,race,recover,SND){
  c.seasonMud=Math.max(0,(c.seasonMud||0)-dt);if(d.id==='laundry-slide')c.laundryWet=Math.max(0,(c.laundryWet||0)-dt);if(d.id==='terrazza-veloce'||d.variant==='chemical-r1')c.terraceWet=Math.max(0,(c.terraceWet||0)-dt);const p=wrap(c.routeStableP??c.p??0),m=dist(c,old),n=roadNear(c,p),roadOK=n.distance<=w+14;
  c.seasonTextureHop=0;if(textureZone&&roadOK&&!c.seasonBranch&&!c.seasonCandidate&&n.p>=textureZone.from&&n.p<=textureZone.to&&n.distance<w&&Math.abs(c.speed)>12){const f=(n.p-textureZone.from)/(textureZone.to-textureZone.from),waves=textureZone.kind==='rails'?7:4;c.seasonTextureHop=7*Math.abs(Math.sin(Math.PI*waves*f));c.speed*=Math.exp(-dt*.12);const k=Math.floor(f*waves);if(c.seasonTextureIndex!==k){c.seasonTextureIndex=k;if(c===race.player)SND?.sfx('impact');}}else c.seasonTextureIndex=-1;
  let candidate=c.seasonCandidate,active=c.seasonBranch,s=active?.s||candidate?.s||shortcuts.find(s=>Math.abs(delta(s.entry,p))<.035);
  let b=s?.near(c),prev=s?.near(old);
  if(!active&&!candidate&&s&&prev.t<(refined?.21:.15)&&b.t<(refined?.24:.19)&&fits(c,b,s,refined?22:12)&&m<45&&c.speed>0&&b.t>=prev.t-.006&&Math.cos(angle(c.a,b.a))>(refined?.30:.45)&&!(c.respawnGrace>0)&&(!refined||roadNear(old,p,.028).distance<=w+14)){
    const pre=wrap(s.entry-(refined?400:150)/L),safe=refined?upstream(c,snapshot(c,p),s.entry,400):snapshot(c,pre,true);if(!refined&&Number.isFinite(safe.elimDistance))safe.elimDistance=Math.max(0,safe.elimDistance-Math.max(0,delta(pre,p))*L);
    candidate=c.seasonCandidate={s,safe,t:prev.t,travel:0,gate:false,bad:0};
  }
  if(candidate&&!active){
   const continuous=Math.abs(b.t-candidate.t)*s.length<=Math.max(14,Math.min(m,45)*2.5+5)&&b.t>=candidate.t-.024;
   // Preserve a genuinely acquired approach briefly while still on the entry road.
   const entryFit=fits(c,b,s,refined?22:12),entryGrace=refined&&candidate.t<.30&&b.t<.32&&n.distance<=w+14&&b.distance<=s.halfWidth+26&&continuous;
   if(!continuous||b.t>.76||(!entryFit&&!entryGrace)){c.seasonCandidate=null;candidate=null;}
   else{candidate.travel+=Math.min(m,45);candidate.t=b.t;
    if(entryFit&&b.t>.13&&n.distance>w-14){active=c.seasonBranch=candidate;c.seasonCandidate=null;c.onBridge=!s.groundPass;c.shortcutEntered=(c.shortcutEntered||0)+1;if(!s.groundPass)SND?.sfx('ramp');}
   }
  }
  if(active){s=active.s;b=s.near(c);
   // A tunnel exit may fan onto the main road after the physical gate has been passed.
   if((playroom&&s.tunnel||refined)&&active.gate&&active.t>=.76&&b.t>=.76&&active.travel>s.length*.68&&m<45&&Math.abs(b.t-active.t)*s.length<=Math.max(14,m*2.5+5)&&c.speed>0){const out=roadNear(c,s.exit,.021);if(out.distance<w+4&&Math.abs(delta(s.exit,out.p))<.019&&Math.cos(angle(c.a,tangent(out.p)))>.20){const gates=[.25,.50,.75];for(let i=0;i<3;i++)if(s.entry<=gates[i]&&out.p>=gates[i]&&(!i||c.flags[i-1]))c.flags[i]=true;c.routeStableP=out.p;c.routeResolvedNear={...out,shortcut:false};c.offtrack=false;c.offtrackSeconds=0;c.routePinch=null;c.lastValidPosition=snapshot(c,out.p);c.lastCheckpoint=out.p;clear(c);c.shortcutCompleted=(c.shortcutCompleted||0)+1;if(race.mode==='career'&&d.id==='lab-finale'){const key=s.wetGlass?'careerLabGlass':'careerLabRack';c[key]=(c[key]||0)+1;}if(refined&&!s.groundPass)SND?.sfx('rampDown');return true;}}
   const continuous=Math.abs(b.t-active.t)*s.length<=Math.max(14,Math.min(m,45)*2.5+5),forward=b.t>=active.t-.024;
   const support=(playroom||d.id==='laundry-slide')?b.distance<=s.halfWidth+(s.tunnel?4:0):fits(c,b,s,refined?14:9);
   c.routeDecision=!continuous?'season-branch-discontinuity':!forward?'season-branch-reverse':!support?'season-branch-edge':'season-shortcut';trace(c,race,b,active);
   if(!support||!continuous||!forward){active.bad+=dt;if(!continuous||active.bad>(refined?.32:.24))return fail(c,recover,'season-shortcut-failed',true);}
   else{active.bad=0;active.travel+=Math.min(m,45);if(active.t<.5&&b.t>=.5&&c.speed>0&&Math.cos(angle(c.a,b.a))>.35)active.gate=true;active.t=b.t;}
   if(active.t>.94&&active.gate&&active.travel>s.length*.74&&c.speed>0){const out=roadNear(c,s.exit,.021);if(out.distance<w-9&&Math.abs(delta(s.exit,out.p))<.019&&Math.cos(angle(c.a,tangent(out.p)))>.20){
    // Credit checkpoints only AFTER ordered traversal; never by teleporting into the middle of a deck.
    const gates=[.25,.50,.75];for(let i=0;i<3;i++)if(s.entry<=gates[i]&&out.p>=gates[i]&&(!i||c.flags[i-1]))c.flags[i]=true;
    c.routeStableP=out.p;c.routeResolvedNear={...out,shortcut:false};c.offtrack=false;c.offtrackSeconds=0;c.routePinch=null;c.lastValidPosition=snapshot(c,out.p);c.lastCheckpoint=out.p;clear(c);c.shortcutCompleted=(c.shortcutCompleted||0)+1;if(race.mode==='career'&&d.id==='lab-finale'){const key=s.wetGlass?'careerLabGlass':'careerLabRack';c[key]=(c[key]||0)+1;}if(!s.groundPass)SND?.sfx('rampDown');return true;
   }}
   const phase=s.entry+(s.exit-s.entry)*clamp(active.t,0,.98);c.routeStableP=phase;c.routeResolvedNear={...b,p:phase,shortcut:true};c.offtrack=false;c.offtrackSeconds=0;c.routePinch=null;c.routeDecision='season-shortcut';return true;
  }
  const advance=delta(p,n.p)*L,allowed=Math.max(.2,Math.min(m,45)*2.5+.6),phase=roadOK?wrap(p+clamp(advance,-allowed,allowed)/L):p;
  c.routeStableP=phase;c.routeResolvedNear={...n,p:phase,shortcut:false};c.routeDecision=roadOK?'season-road':'season-outside';trace(c,race,n);c.offtrack=!roadOK;c.offtrackSeconds=roadOK?0:(c.offtrackSeconds||0)+dt;
  if(!roadOK){if(!c.seasonOffSafe)c.seasonOffSafe=c.lastValidPosition||snapshot(c,p,true);c.routePinch={phase:c.seasonOffSafe.p,safe:c.seasonOffSafe};if(!(c.respawnGrace>0)&&((n.distance>w+60&&c.offtrackSeconds>.32)||c.offtrackSeconds>1.25))return fail(c,recover,'season-route-cut');}
  else{c.seasonOffSafe=null;c.routePinch=null;if(n.distance<w-23&&Math.abs(delta(phase,n.p))*L<28&&c.speed>=0&&Math.cos(angle(c.a,tangent(n.p)))>.35&&!(c.respawnGrace>0)){c.lastValidPosition=snapshot(c,phase);c.lastCheckpoint=phase;}}
  c.routeDecision=roadOK?'season-road':'season-outside';return true;
 }
 function surface(c){if(c.seasonBranch?.s.groundPass)return {name:d.variant==='chemical-r1'?'resin':'terracotta',grip:1,speed:1};if(c.seasonBranch?.s.wetGlass){const t=c.seasonBranch.t??0;const wet=smooth((t-.10)/.12)*smooth((.96-t)/.12);return {name:'wet-glass',grip:1-.34*wet,speed:1,lateral:1-.44*wet};}if(c.seasonBranch?.s.labDeck)return {name:c.seasonBranch.s.material,grip:['pcb','rack-floor'].includes(c.seasonBranch.s.material)?.98:.95,speed:.98};if(c.seasonBranch)return c.seasonBranch.s.tunnel?{name:'tunnel-floor',grip:1.04,speed:.94}:{name:'deck',grip:.98,speed:.98};const p=wrap(c.routeStableP??c.p??0),q=point(p);switch(d.theme){case 'playroom':return q.x>300&&q.x<3020&&q.y>1070&&q.y<2110?{name:'carpet',grip:1.04,speed:.94}:{name:'wood',grip:1,speed:1};case 'laundry':{const wet=c.laundryWet>0,mat=q.x>190&&q.x<3090&&q.y>1450&&q.y<2250;return {name:wet?'detergent':mat?'mat':'tile',grip:(mat?1.03:.96)*(wet?.78:1),speed:(mat?.95:1)*(wet?.94:1)};}case 'terrace':return c.terraceWet>0?{name:'wet-terracotta',grip:.79,speed:.96}:{name:'terracotta',grip:1,speed:1};default:return d.variant==='chemical-r1'&&c.terraceWet>0?{name:'wet-lab',grip:.78,speed:.95}:{name:'workbench',grip:1,speed:1};}}
 const carpetLift=c=>playroom?15*smooth((c.x-300)/30)*smooth((3020-c.x)/30)*smooth((c.y-1070)/30)*smooth((2110-c.y)/30):0;
 const renderRampPose=c=>{const b=c.seasonBranch||c.seasonCandidate;if(b&&!b.s.tunnel&&!b.s.groundPass){const t=clamp(b.t,0,1),height=b.s.at(t).z*.34;return {above:!!c.seasonBranch,hop:height*smooth(t/.19)*smooth((1-t)/.18)};}return {above:false,hop:b?.s.tunnel?0:carpetLift(c)+(c.seasonTextureHop||0)};};
 function createRaceProps(){return d.props.map(o=>({...o,type:'season-'+o.kind,homeX:o.x,homeY:o.y,vx:0,vy:0,tall:o.solid&&o.r>65}));}
 function resetObjects(list){for(let i=list.length-1;i>=0;i--){const o=list[i];if(o.seasonEvent){list.splice(i,1);continue;}if(o.movable){o.x=o.homeX;o.y=o.homeY;o.vx=o.vy=0;}}}
 function contact(c,o,resolve,dt=1/60){if(o.labDeckId&&(!c.onBridge||c.seasonBranch?.s?.id!==o.labDeckId))return false;if((d.id==='terrazza-veloce'||d.variant==='chemical-r1')&&o.terraceWater){if(o.warning||c.jump>0||c.onBridge||o.level<.12)return false;const dx=c.x-o.x,dy=c.y-o.y,ca=Math.cos(o.a),sa=Math.sin(o.a),rx=o.rx*o.level+(c.length||58)*.25,ry=o.ry*o.level+(c.width||40)*.32;if(((dx*ca+dy*sa)/rx)**2+((-dx*sa+dy*ca)/ry)**2<=1){const viscous=o.kind==='terrace-soil'||o.kind==='chem-viscous';c.speed*=Math.exp(-dt*(viscous?2.1:.30));if(!viscous)c.terraceWet=.32;else c.seasonMud=.22;if(o.kind==='chem-spill'&&!(c.oilCooldown>0)){c.slip=Math.max(c.slip||0,.95);c.oilCooldown=1.55;c.oilSpin=1.16;c.oilSpinDir=c.id%2?1:-1;}if(c.terraceWaterSerial!==o.id){c.terraceWaterSerial=o.id;c.environmentContacts=(c.environmentContacts||0)+1;o.contacts=(o.contacts||0)+1;}}return false;}if(o.terraceGust&&o.z>24)return false;if(d.id==='laundry-slide'&&o.laundrySpill){if(o.warning||c.jump>0||c.onBridge||o.level<.12)return false;const dx=c.x-o.x,dy=c.y-o.y,ca=Math.cos(o.a),sa=Math.sin(o.a),rx=o.rx*o.level+(c.length||58)*.25,ry=o.ry*o.level+(c.width||40)*.32;if(((dx*ca+dy*sa)/rx)**2+((-dx*sa+dy*ca)/ry)**2<=1){c.speed*=Math.exp(-dt*.55);c.laundryWet=.35;c.dynamicSlowTime=.35;c.dynamicSlowFactor=.75;if(c.laundrySpillSerial!==o.id){c.laundrySpillSerial=o.id;c.environmentContacts=(c.environmentContacts||0)+1;o.contacts=(o.contacts||0)+1;}}return false;}if(o.laundryCloth&&o.z>24)return false;if(c.jump>0||o.warning||o.bounceBody&&o.z-o.r>24)return false;if(c.onBridge){return (c.seasonBranch?.s?.tunnel&&o.colliderOnly||c.seasonBranch?.s?.labDeck&&o.labDeckId===c.seasonBranch.s.id)?resolve(c,o):false;}if(!o.movable)return o.solid?resolve(c,o):false;if(c.physicsModern===true){const hit=Physics.resolvePropContact(c,o,{maxObjectSpeed:160});if(hit&&(c.seasonLastProp!==o||!(c.seasonBump>0))){c.seasonLastProp=o;c.seasonBump=.18;if(o.seasonEvent){c.environmentContacts=(c.environmentContacts||0)+1;o.contacts=(o.contacts||0)+1;}}return hit;}const fx=Math.cos(c.a),fy=Math.sin(c.a),dx=o.x-c.x,dy=o.y-c.y,forward=dx*fx+dy*fy,lateral=-dx*fy+dy*fx,closestX=clamp(forward,-(c.length||58)/2,(c.length||58)/2),closestY=clamp(lateral,-(c.width||40)/2,(c.width||40)/2),dis=Math.hypot(forward-closestX,lateral-closestY);if(dis>=o.r)return false;
  const n=Math.hypot(dx,dy)||1,nx=dx/n,ny=dy/n;o.vx=clamp((o.vx||0)+nx*Math.min(125,Math.abs(c.speed)*.45),-160,160);o.vy=clamp((o.vy||0)+ny*Math.min(125,Math.abs(c.speed)*.45),-160,160);o.x+=nx*Math.min(6,o.r-dis+1);o.y+=ny*Math.min(6,o.r-dis+1);
  if(c.seasonLastProp!==o||!(c.seasonBump>0)){c.speed*=o.terraceGust?.97:o.labCable?.94:o.seasonEvent?(o.bounceBody?.87:.88):.96;if(o.bounceBody||o.labRolling){c.hitVX=clamp((c.hitVX||0)-nx*30+(o.vx||0)*.10,-70,70);c.hitVY=clamp((c.hitVY||0)-ny*30+(o.vy||0)*.10,-70,70);}c.seasonBump=.18;c.seasonLastProp=o;if(o.seasonEvent){c.environmentContacts=(c.environmentContacts||0)+1;o.contacts=(o.contacts||0)+1;}}return true;}
 function stepObjects(list,dt){for(const o of list){if(!o.movable||o.warning||o.bounceBody||o.laundryCloth||o.terraceGust||o.labRolling||o.labCable)continue;o.x=clamp(o.x+(o.vx||0)*dt,20,d.world.w-20);o.y=clamp(o.y+(o.vy||0)*dt,20,d.world.h-20);o.vx=(o.vx||0)*Math.exp(-dt*3.4);o.vy=(o.vy||0)*Math.exp(-dt*3.4);o.spin=(o.spin||0)+dt*Math.hypot(o.vx,o.vy)/Math.max(8,o.r);}}
 function playroomBallMotion(o,state,race,list,dt){
    const g=440;o.vz-=g*dt;o.z+=o.vz*dt;o.x+=o.vx*dt;o.y+=o.vy*dt;
    if(o.z<=o.r){o.z=o.r;if(o.vz<-28&&o.bounces<4){o.vz=-o.vz*.65;o.vx*=.79;o.vy*=.79;o.bounces++;state.log.push({kind:'bounce',subject:o.kind,t:race.time,x:o.x,y:o.y,bounce:o.bounces});}else{o.vz=0;o.vx*=Math.exp(-dt*2.7);o.vy*=Math.exp(-dt*2.7);}}
    o.x=clamp(o.x,o.r,d.world.w-o.r);o.y=clamp(o.y,o.r,d.world.h-o.r);o.spin=(o.spin||0)+dt*Math.hypot(o.vx,o.vy)/o.r;
    for(const k of list){if(k===o||!k.solid||k.colliderOnly)continue;const dx=o.x-k.x,dy=o.y-k.y,dis=Math.hypot(dx,dy);if(dis<o.r+k.r&&dis>0&&o.z-o.r<k.r*.75){const nx=dx/dis,ny=dy/dis,vel=o.vx*nx+o.vy*ny;o.x=k.x+nx*(o.r+k.r+1);o.y=k.y+ny*(o.r+k.r+1);if(vel<0){o.vx-=1.65*vel*nx;o.vy-=1.65*vel*ny;}}}
 }
 function startPlayroomBall(o,state,race,SND){o.warning=false;state.activations++;state.log.push({kind:'active',subject:o.kind,t:race.time,phase:o.phase,id:o.id});if(dist(o,race.player||o)<800)SND?.sfx('rolling');const a=tangent(o.phase),normal={x:-Math.sin(a),y:Math.cos(a)},long=(hash(index,state.serial,o.companion?97:41)-.5)*155;o.z=o.r+85;o.vz=-35;o.vx=-normal.x*o.side*155+Math.cos(a)*long;o.vy=-normal.y*o.side*155+Math.sin(a)*long;o.bounces=0;}
 function stepRace(race,list,dt,SND){
  if(race.mode==='trial'||race.mode==='online')return;if(d.id==='laundry-slide'){stepLaundry(race,list,dt,SND);return;}if(d.id==='terrazza-veloce'){stepTerrace(race,list,dt,SND);return;}if(d.variant==='chemical-r1'){stepChem(race,list,dt,SND);return;}if(d.id==='lab-finale'){stepLab(race,list,dt,SND);return;}let state=race.seasonEvents;
  if(!state||state.round!==(race.elim?.round||0)){state=race.seasonEvents={round:race.elim?.round||0,next:race.time+4,serial:0,active:null,log:[],activations:0,contacts:0};}
  if(playroom&&state.companion){const o=state.companion,age=race.time-o.started;if(age>=1.3){if(o.warning)startPlayroomBall(o,state,race,SND);playroomBallMotion(o,state,race,list,dt);if(age>6.1){state.contacts+=o.contacts||0;state.log.push({kind:'ended',subject:o.kind,t:race.time,phase:o.phase,bounces:o.bounces,id:o.id});const i=list.indexOf(o);if(i>=0)list.splice(i,1);state.companion=null;}}}
  if(state.active){const o=state.active,age=race.time-o.started;if(age<1.3){o.warning=true;return;}if(o.warning){o.warning=false;state.activations++;state.log.push({kind:'active',subject:o.kind,t:race.time,phase:o.phase});if(dist(o,race.player||o)<800)SND?.sfx('rolling');
   if(o.bounceBody){const a=tangent(o.phase),normal={x:-Math.sin(a),y:Math.cos(a)},long=(hash(index,state.serial,41)-.5)*155;o.z=o.r+85;o.vz=-35;o.vx=-normal.x*o.side*155+Math.cos(a)*long;o.vy=-normal.y*o.side*155+Math.sin(a)*long;o.bounces=0;}}
   if(o.bounceBody){
    playroomBallMotion(o,state,race,list,dt);
    if(age>6.1){state.contacts+=o.contacts||0;state.log.push({kind:'ended',subject:o.kind,t:race.time,phase:o.phase,bounces:o.bounces});const i=list.indexOf(o);if(i>=0)list.splice(i,1);state.active=null;state.next=race.time+2.7+hash(index,state.serial,state.round)*2.2;}return;
   }
   const f=smooth((age-1.3)/3.2);const q=offset(o.phase,o.side*(w+o.r+18-(w*(playroom?1.55:1.14))*f));o.x=q.x+(o.pushX||0);o.y=q.y+(o.pushY||0);o.pushX=(o.pushX||0)+(o.vx||0)*dt;o.pushY=(o.pushY||0)+(o.vy||0)*dt;o.spin=(o.spin||0)+dt*(playroom?10:4);
   if(age>5.3){state.contacts+=o.contacts||0;state.log.push({kind:'ended',subject:o.kind,t:race.time,phase:o.phase});if(state.log.length>120)state.log.splice(0,2);const i=list.indexOf(o);if(i>=0)list.splice(i,1);state.active=null;state.next=race.time+2.7+hash(index,state.serial,state.round)*2.2;}return;}
  if(race.time<state.next)return;const cars=race.cars.filter(c=>!c.done&&!c.eliminated&&!c.onBridge);const choices=[];
  for(const p of d.eventPhases){if(p===state.lastPhase)continue;let side=hash(index,state.serial,Math.round(p*1000))<.5?-1:1;const kind=d.dynamic[state.serial%d.dynamic.length],r=kind==='bounce-ball'?34:kind==='ball'||kind==='dryer-ball'?26:kind==='pinecone'?23:kind==='toy-top'?29:19;let q=offset(p,side*(w+r+18));if(list.some(o=>o.solid&&dist(o,q)<o.r+r+12)){if(d.id!=='playroom-panic')continue;side=-side;q=offset(p,side*(w+r+18));if(list.some(o=>o.solid&&dist(o,q)<o.r+r+12))continue;}
   const nearby=cars.filter(c=>{const eta=wrap(p-(c.routeStableP??c.p))*L/clamp(Math.abs(c.speed)||180,110,320);return eta>1.6&&eta<4.4;}).length;if(nearby)choices.push({p,side,kind,r,q,nearby});}
  choices.sort((a,b)=>b.nearby-a.nearby||hash(index,state.serial,Math.round(a.p*1000))-hash(index,state.serial,Math.round(b.p*1000)));const v=choices[0];if(!v){state.next=race.time+.18;return;}
  const o={id:'season-event-'+state.serial++,type:'season-'+v.kind,kind:v.kind,phase:v.p,side:v.side,x:v.q.x,y:v.q.y,a:v.q.a,r:v.r,movable:true,solid:false,seasonEvent:true,warning:true,started:race.time,vx:0,vy:0,bounceBody:v.kind==='bounce-ball',z:v.kind==='bounce-ball'?v.r+85:0,vz:0};state.lastPhase=v.p;state.active=o;list.push(o);state.log.push({kind:'warning',subject:o.kind,t:race.time,phase:o.phase});if(dist(o,race.player||o)<800)SND?.sfx('environmentWarning');
  if(playroom&&o.bounceBody){state.ballWave=(state.ballWave||0)+1;if(state.ballWave%2===0&&!state.companion){for(const dp of [.018,-.018,.027]){const phase=wrap(o.phase+dp),side=o.side,q=offset(phase,side*(w+30+18));if(list.some(k=>k.solid&&dist(k,q)<k.r+42))continue;const second={...o,id:o.id+'-companion',phase,side,x:q.x,y:q.y,a:q.a,r:30,z:115,started:race.time+.65,companion:true};state.companion=second;list.push(second);state.log.push({kind:'warning',subject:second.kind,t:race.time,phase,id:second.id});break;}}}

 }
 function stepLaundry(race,list,dt,SND){
  const now=race.time,round=race.elim?.round||0;let state=race.seasonEvents;
  if(!state||state.round!==round){state=race.seasonEvents={round,next:now+2.5,serial:0,active:null,log:[],activations:0,contacts:0};}
  const log=(kind,o,extra={})=>{state.log.push({kind,subject:o.kind,t:+now.toFixed(3),phase:o.phase,...extra});if(state.log.length>180)state.log.shift();};
  if(state.active){const o=state.active,age=now-o.started;if(age<1.1)return;
   if(o.warning){o.warning=false;state.activations++;log('active',o);if(dist(o,race.player||o)<800)SND?.sfx(o.laundrySpill?'milkFlow':'rolling');}
   const t=age-1.1;
   if(o.laundrySpill){const q=offset(o.phase,o.side*(w-57));o.x=q.x;o.y=q.y;o.level=Math.min(smooth(t/1.05),smooth((5.6-t)/1.25));}
   else{const q=offset(o.phase,o.side*(w-66));const u=smooth(t/1.05);o.x=o.startX+(q.x-o.startX)*u+(o.pushX||0);o.y=o.startY+(q.y-o.startY)*u+(o.pushY||0);o.z=85*Math.max(0,1-(t/.90)**2);o.spin=.4*Math.sin(u*2.7);o.pushX=(o.pushX||0)+(o.vx||0)*dt;o.pushY=(o.pushY||0)+(o.vy||0)*dt;o.vx=(o.vx||0)*Math.exp(-dt*3.2);o.vy=(o.vy||0)*Math.exp(-dt*3.2);if(t>=.90&&!o.landed){o.landed=true;log('landed',o);}}
   if(t>(o.laundrySpill?5.6:4.6)){log('ended',o,{contacts:o.contacts||0});state.contacts+=o.contacts||0;const i=list.indexOf(o);if(i>=0)list.splice(i,1);state.active=null;state.next=now+1.6+hash(index,state.serial,round)*1.6;}return;
  }
  if(now<state.next)return;
  const cars=race.cars.filter(c=>!c.done&&!c.eliminated&&!c.onBridge),kind=d.dynamic[state.serial%d.dynamic.length];const candidates=d.laundryStations.filter(s=>s.kind===kind).map(s=>({...s,near:cars.filter(c=>{const eta=wrap(s.phase-(c.routeStableP??c.p))*L/clamp(Math.abs(c.speed)||180,110,320);return eta>1.3&&eta<4.8;}).length})).filter(s=>s.near>0).sort((a,b)=>b.near-a.near||hash(index,state.serial,Math.round(a.phase*1000))-hash(index,state.serial,Math.round(b.phase*1000)));
  const v=candidates[0];if(!v){state.next=now+.2;return;}const spill=v.kind==='laundry-detergent-spill',q=offset(v.phase,v.side*(w-57)),src={x:v.sourceX,y:v.sourceY},dx=q.x-src.x,dy=q.y-src.y,len=Math.hypot(dx,dy)||1,start={x:src.x+dx/len*v.sourceR*.70,y:src.y+dy/len*v.sourceR*.70};
  const o={id:'laundry-event-'+round+'-'+state.serial++,type:'season-'+v.kind,kind:v.kind,phase:v.phase,side:v.side,a:q.a,x:spill?q.x:start.x,y:spill?q.y:start.y,startX:start.x,startY:start.y,sourceX:src.x,sourceY:src.y,r:spill?73:50,rx:70,ry:37,level:0,movable:!spill,solid:false,seasonEvent:true,laundrySpill:spill,laundryCloth:!spill,warning:true,started:now,z:spill?0:85,vx:0,vy:0};state.active=o;list.push(o);log('warning',o);if(dist(o,race.player||o)<800)SND?.sfx('environmentWarning');
 }
 function stepTerrace(race,list,dt,SND){
  const now=race.time,round=race.elim?.round||0;let state=race.seasonEvents;
  if(!state||state.round!==round){state=race.seasonEvents={round,next:now+2.4,serial:0,active:null,log:[],activations:0,contacts:0,counts:{}};}
  const log=(kind,o,extra={})=>{state.log.push({kind,subject:o.kind,t:+now.toFixed(3),phase:o.phase,...extra});if(state.log.length>180)state.log.shift();};
  if(state.active){const o=state.active,age=now-o.started;if(age<1.05)return;
   if(o.warning){o.warning=false;state.activations++;state.counts[o.kind]=(state.counts[o.kind]||0)+1;log('active',o);if(dist(o,race.player||o)<800)SND?.sfx(o.terraceWater?'waterFlow':'rolling');}
   const t=age-1.05;
   if(o.terraceWater){o.level=Math.min(smooth(t/1.05),smooth((4.8-t)/1.35));}
   else{const u=smooth(t/3.15),lat=o.side*(w+o.r+10-(w*1.35+o.r)*u),q=offset(o.phase,lat),along=Math.sin(t*2.7+o.seed)*16+o.along*u;const x=q.x+Math.cos(q.a)*along+(o.pushX||0),y=q.y+Math.sin(q.a)*along+(o.pushY||0);o.windVX=(x-o.x)/dt;o.windVY=(y-o.y)/dt;o.x=x;o.y=y;o.z=Math.max(0,55*(1-t/2.1)+Math.sin(t*9)*7*(1-u));o.spin+=dt*(o.kind==='terrace-leaf'?3.2:1.6);o.pushX=(o.pushX||0)+(o.vx||0)*dt;o.pushY=(o.pushY||0)+(o.vy||0)*dt;o.vx=(o.vx||0)*Math.exp(-dt*3.1);o.vy=(o.vy||0)*Math.exp(-dt*3.1);if(o.z<=24&&!o.landed){o.landed=true;log('landed',o);}}
   if(t>4.8){log('ended',o,{contacts:o.contacts||0});state.contacts+=o.contacts||0;const i=list.indexOf(o);if(i>=0)list.splice(i,1);state.active=null;state.next=now+1.5+hash(index,state.serial,round)*1.5;}return;
  }
  if(now<state.next)return;const cars=(race.cars||[]).filter(c=>!c.done&&!c.eliminated&&!c.onBridge);
  const candidates=d.terraceStations.map(s=>({...s,near:cars.filter(c=>{const eta=wrap(s.phase-(c.routeStableP??c.p))*L/clamp(Math.abs(c.speed)||180,110,320);return eta>1.3&&eta<4.8;}).length})).filter(s=>s.near>0).sort((a,b)=>(state.counts[a.kind]||0)-(state.counts[b.kind]||0)||b.near-a.near||hash(index,state.serial,Math.round(a.phase*1000)+d.dynamic.indexOf(a.kind)*59)-hash(index,state.serial,Math.round(b.phase*1000)+d.dynamic.indexOf(b.kind)*59));
  const v=candidates[0];if(!v){state.next=now+.2;return;}const soil=v.kind==='terrace-soil',water=v.kind==='terrace-water'||soil,r=water?84:v.kind==='terrace-leaf'?24:36,q=offset(v.phase,v.side*(soil?w*.25:water?w-40:w+r+10)),src={x:v.sourceX,y:v.sourceY},seed=hash(index,state.serial,round)*6.28;
  const o={id:'terrace-event-'+round+'-'+state.serial++,type:'season-'+v.kind,kind:v.kind,phase:v.phase,side:v.side,a:q.a,x:water?q.x:src.x,y:water?q.y:src.y,sourceX:src.x,sourceY:src.y,r,rx:soil?95:75,ry:soil?w*.75:34,level:0,movable:!water,solid:false,seasonEvent:true,terraceWater:water,terraceGust:!water,warning:true,started:now,z:water?0:55,spin:0,seed,along:(hash(index,state.serial,41)-.5)*75,vx:0,vy:0};state.active=o;list.push(o);log('warning',o);if(dist(o,race.player||o)<800)SND?.sfx('environmentWarning');
 }
 function stepChem(race,list,dt,SND){
  const now=race.time,round=race.elim?.round||0;let state=race.seasonEvents;
  if(!state||state.round!==round){state=race.seasonEvents={round,next:now+.8,serial:0,active:null,log:[],activations:0,contacts:0,counts:{}};}
  const log=(kind,o,extra={})=>{state.log.push({kind,subject:o.kind,t:+now.toFixed(3),phase:o.phase,...extra});if(state.log.length>180)state.log.shift();};
  if(state.active){const o=state.active,age=now-o.started;if(age<1.0)return;
   if(o.warning){o.warning=false;state.activations++;state.counts[o.kind]=(state.counts[o.kind]||0)+1;log('active',o);if(dist(o,race.player||o)<800)SND?.sfx(o.labRolling?'rolling':'waterFlow');if(o.labRolling){const a=tangent(o.phase),long=(hash(index,state.serial,41)-.5)*75;o.vx=Math.sin(a)*o.side*185+Math.cos(a)*long;o.vy=-Math.cos(a)*o.side*185+Math.sin(a)*long;}}
   const t=age-1;
   if(o.labRolling){o.x+=o.vx*dt;o.y+=o.vy*dt;const damp=Math.exp(-dt*.47);o.vx*=damp;o.vy*=damp;o.spin=(o.spin||0)+dt*Math.hypot(o.vx,o.vy)/o.r;
    for(const k of list){if(k===o||!k.solid||k.colliderOnly)continue;const dx=o.x-k.x,dy=o.y-k.y,dis=Math.hypot(dx,dy);if(dis<o.r+k.r&&dis>.01){const nx=dx/dis,ny=dy/dis,vel=o.vx*nx+o.vy*ny;o.x=k.x+nx*(o.r+k.r+1);o.y=k.y+ny*(o.r+k.r+1);if(vel<0){o.vx-=1.55*vel*nx;o.vy-=1.55*vel*ny;log('deflected',o);}}}
    for(const axis of ['x','y']){const max=axis==='x'?d.world.w:d.world.h,key=axis==='x'?'vx':'vy';if(o[axis]<o.r||o[axis]>max-o.r){o[axis]=clamp(o[axis],o.r,max-o.r);o[key]*=-.55;}}
   }else{o.level=Math.min(smooth(t/1.05),smooth((6-t)/1.2));}
   if(t>(o.labRolling?4.5:6)){log('ended',o,{contacts:o.contacts||0});state.contacts+=o.contacts||0;const i=list.indexOf(o);if(i>=0)list.splice(i,1);state.active=null;state.next=now+1.6+hash(index,state.serial,round)*1.5;}return;
  }
  if(now<state.next)return;const cars=(race.cars||[]).filter(c=>!c.done&&!c.eliminated&&!c.onBridge);
  const candidates=d.chemStations.map(s=>({...s,near:cars.filter(c=>{const eta=wrap(s.phase-(c.routeStableP??c.p))*L/clamp(Math.abs(c.speed)||180,110,320);return eta>1.3&&eta<4.8;}).length})).filter(s=>s.near>0).sort((a,b)=>(state.counts[a.kind]||0)-(state.counts[b.kind]||0)||b.near-a.near||hash(index,state.serial,Math.round(a.phase*1000))-hash(index,state.serial,Math.round(b.phase*1000)));
  const v=candidates[0];if(!v){state.next=now+.2;return;}const rolling=v.kind==='chem-stopper-roll',r=rolling?22:84,q=offset(v.phase,v.side*(rolling?w+22:w-56)),a=q.a;
  const o={id:'lab-event-'+round+'-'+state.serial++,type:'season-'+v.kind,kind:v.kind,phase:v.phase,side:v.side,a,x:q.x,y:q.y,sourceX:v.sourceX,sourceY:v.sourceY,r,movable:rolling,solid:false,seasonEvent:true,labRolling:rolling,terraceWater:!rolling,rx:75,ry:34,level:0,warning:true,started:now,spin:0,vx:0,vy:0};state.active=o;list.push(o);log('warning',o);if(dist(o,race.player||o)<800)SND?.sfx('environmentWarning');
 }
 function stepLab(race,list,dt,SND){
  const now=race.time,round=race.elim?.round||0;let state=race.seasonEvents;
  if(!state||state.round!==round){state=race.seasonEvents={round,next:now+.8,serial:0,active:null,log:[],activations:0,contacts:0,counts:{}};}
  const log=(kind,o,extra={})=>{state.log.push({kind,subject:o.kind,t:+now.toFixed(3),phase:o.phase,...extra});if(state.log.length>180)state.log.shift();};
  if(state.active){const o=state.active,age=now-o.started;if(age<1.0)return;
   if(o.warning){o.warning=false;state.activations++;state.counts[o.kind]=(state.counts[o.kind]||0)+1;log('active',o);if(dist(o,race.player||o)<800)SND?.sfx('rolling');if(o.labRolling){const a=tangent(o.phase),long=(hash(index,state.serial,41)-.5)*75;o.vx=Math.sin(a)*o.side*185+Math.cos(a)*long;o.vy=-Math.cos(a)*o.side*185+Math.sin(a)*long;}}
   const t=age-1;
   if(o.labRolling){o.x+=o.vx*dt;o.y+=o.vy*dt;const damp=Math.exp(-dt*.47);o.vx*=damp;o.vy*=damp;o.spin=(o.spin||0)+dt*Math.hypot(o.vx,o.vy)/o.r;
    for(const k of list){if(k===o||!k.solid||k.colliderOnly)continue;const dx=o.x-k.x,dy=o.y-k.y,dis=Math.hypot(dx,dy);if(dis<o.r+k.r&&dis>.01){const nx=dx/dis,ny=dy/dis,vel=o.vx*nx+o.vy*ny;o.x=k.x+nx*(o.r+k.r+1);o.y=k.y+ny*(o.r+k.r+1);if(vel<0){o.vx-=1.55*vel*nx;o.vy-=1.55*vel*ny;log('deflected',o);}}}
    for(const axis of ['x','y']){const max=axis==='x'?d.world.w:d.world.h,key=axis==='x'?'vx':'vy';if(o[axis]<o.r||o[axis]>max-o.r){o[axis]=clamp(o[axis],o.r,max-o.r);o[key]*=-.55;}}
   }else{const u=smooth(t/1.05)*smooth((4.5-t)/.8),q=offset(o.phase,o.side*(w+27-(w*.80+27)*u)),a=q.a,swing=Math.sin(t*3.1)*34*u;const x=q.x+Math.cos(a)*swing+(o.pushX||0),y=q.y+Math.sin(a)*swing+(o.pushY||0);o.windVX=(x-o.x)/dt;o.windVY=(y-o.y)/dt;o.x=x;o.y=y;o.a=Math.atan2(y-o.sourceY,x-o.sourceX);o.pushX=clamp((o.pushX||0)+(o.vx||0)*dt,-26,26);o.pushY=clamp((o.pushY||0)+(o.vy||0)*dt,-26,26);o.vx=(o.vx||0)*Math.exp(-dt*5);o.vy=(o.vy||0)*Math.exp(-dt*5);o.pushX*=Math.exp(-dt*1.6);o.pushY*=Math.exp(-dt*1.6);}
   if(t>4.5){log('ended',o,{contacts:o.contacts||0});state.contacts+=o.contacts||0;const i=list.indexOf(o);if(i>=0)list.splice(i,1);state.active=null;state.next=now+1.6+hash(index,state.serial,round)*1.5;}return;
  }
  if(now<state.next)return;const cars=(race.cars||[]).filter(c=>!c.done&&!c.eliminated&&!c.onBridge);
  const candidates=d.labStations.map(s=>({...s,near:cars.filter(c=>{const eta=wrap(s.phase-(c.routeStableP??c.p))*L/clamp(Math.abs(c.speed)||180,110,320);return eta>1.3&&eta<4.8;}).length})).filter(s=>s.near>0).sort((a,b)=>(state.counts[a.kind]||0)-(state.counts[b.kind]||0)||b.near-a.near||hash(index,state.serial,Math.round(a.phase*1000))-hash(index,state.serial,Math.round(b.phase*1000)));
  const v=candidates[0];if(!v){state.next=now+.2;return;}const rolling=v.kind==='lab-bearing',r=rolling?22:24,q=offset(v.phase,v.side*(w+22)),a=q.a;
  const o={id:'lab-event-'+round+'-'+state.serial++,type:'season-'+v.kind,kind:v.kind,phase:v.phase,side:v.side,a,x:q.x,y:q.y,sourceX:v.sourceX,sourceY:v.sourceY,r,movable:true,solid:false,seasonEvent:true,labRolling:rolling,labCable:!rolling,warning:true,started:now,spin:0,vx:0,vy:0};state.active=o;list.push(o);log('warning',o);if(dist(o,race.player||o)<800)SND?.sfx('environmentWarning');
 }
 // Tactical lane planning. Persistent preference + commitment; no random per-frame steering.
 function drive(c,race,skill={},list=d.props){
  const p=wrap(c.routeStableP??c.p??0),speed=Math.max(0,c.speed),time=race.time||0,lap=c.lapsCompleted||0,round=race.elim?.round||0,person=(c.id||0)%3;
  const pace=clamp(skill.pace??.95,.75,1),level=pace>.97?2:pace>.88?1:0,boss=d.id==='lab-finale'&&c.profile?.id==='neon'&&level===2&&race.careerBoss!==false,look=clamp((boss?64:48)+speed*(boss?.31:.28),48,boss?160:145),frontP=wrap(p+look/L),q0=point(frontP),a=tangent(frontP),nx=-Math.sin(a),ny=Math.cos(a),maxOff=w-(c.width||40)/2-12;
  let plan=c.seasonPlan;if(!plan||plan.lap!==lap||plan.round!==round){plan=c.seasonPlan={lap,round,offset:((c.id||0)%5-2)*13,goal:0,until:0,decisions:{},chosen:null};}
  if(c.reverseRecovery>0){const q=point(p+.012),err=angle(Math.atan2(q.y-c.y,q.x-c.x),c.a);return {steer:-clamp(err*3,-1,1)||1,gas:false,brake:true};}
  let s=c.seasonBranch?.s||c.seasonCandidate?.s||shortcuts.find(s=>delta(s.entry,p)>-.045&&delta(s.entry,p)<.026);
  if(s&&!c.seasonBranch&&!c.seasonCandidate){const rel=delta(s.entry,p);if(rel>-.044&&rel<-.008&&plan.decisions[s.id]===undefined){
    const start=s.at(.12),busy=(race.cars||[]).some(v=>v!==c&&!v.done&&!v.eliminated&&(v.seasonBranch?.s===s||v.seasonAim===s.id&&dist(v,c)<200));
    const heading=angle(tangent(p),c.a),score=s.mainSectionLength-s.length;
    const chance=level===2?1:clamp((skill.shortcut??.4)*(person===0?1.12:person===2?.86:1),0,.92);const safe=!busy&&!(d.id==='lab-finale'&&list.some(o=>o.seasonEvent&&!o.warning&&dist(o,start)<105))&&Math.abs(heading)<.75&&speed>70&&!c.respawnGrace&&score>120&&!list.some(o=>o.solid&&!o.labDeckId&&dist(o,start)<o.r+45);
    plan.decisions[s.id]=safe&&hash(c.id||0,lap+round*7,index*7+s.k)<chance;c.shortcutDecisionCount=(c.shortcutDecisionCount||0)+1;
   }
   if(plan.decisions[s.id]===true&&rel>=-.013&&rel<.022){const busy=(race.cars||[]).some(v=>v!==c&&!v.done&&!v.eliminated&&v.seasonBranch?.s===s&&dist(v,c)<185);const b=s.near(c);if(busy||b.distance>Math.max(165,L*.015)||c.respawnGrace){plan.decisions[s.id]=false;c.seasonAim=null;}else if(c.seasonAim!==s.id){c.seasonAim=s.id;c.shortcutAttemptCount=(c.shortcutAttemptCount||0)+1;}}
  }
  const taking=!!(s&&(c.seasonBranch||c.seasonCandidate&&c.seasonAim===s.id||c.seasonAim===s.id&&Math.abs(delta(s.entry,p))<.04));let target,cap;
  if(taking){const b=s.near(c),ahead=clamp((s.wetGlass?43+speed*.21:28+speed*.14)/s.length,.025,s.wetGlass?.13:.085);target=s.at(Math.min(1,b.t+ahead));if(b.t>.94)target=point(s.exit+.004);cap=playroom?c.profile.max*[.79,.88,.94][level]:refined?c.profile.max*(d.id==='laundry-slide'?[.79,.87,.94]:[.76,.86,.95])[level]:Math.min(c.profile.max*(.90+level*.035),level===2?205:level===1?184:163);}
  else{
   if(c.seasonAim&&(!s||delta(s.entry,p)>.032))c.seasonAim=null;
   const chord=(skill.line??.45)*(boss?48:36),qA=point(p+look*.33/L),qB=point(p+look*1.8/L),inside=clamp(((qA.x+qB.x)*.5-q0.x)*nx+((qA.y+qB.y)*.5-q0.y)*ny,-chord,chord);
   const preference=boss?0:((c.id||0)%5-2)*13+(person===0?7:person===2?-7:0),desired=clamp(preference+inside,-maxOff,maxOff);
   const others=(race.cars||[]).filter(o=>o!==c&&!o.done&&!o.eliminated&&!o.onBridge&&!(o.jump>0)&&dist(o,c)<320),obstacles=list.filter(o=>!o.decor&&!o.warning&&!o.labDeckId&&(o.solid||o.movable||o.laundrySpill||o.terraceWater)&&dist(o,c)<340);
   function evaluate(off){let score=Math.abs(off-desired)*.29+Math.abs(off-plan.offset)*.34,blocked=false,front=Infinity;for(const f of (race.careerBoss===true&&boss?[.45,.8,1.15,1.55,1.95,2.35]:[.6,1.1,1.65,2.1])){const k=offset(p+look*f/L,off);for(const o of obstacles){const eta=look*f/Math.max(90,speed),pred=(o.terraceGust||o.labCable)?{x:o.x+(o.windVX||0)*Math.min(.55,eta),y:o.y+(o.windVY||0)*Math.min(.55,eta)}:(o.bounceBody||o.labRolling)?{x:o.x+(o.vx||0)*Math.min(.75,eta),y:o.y+(o.vy||0)*Math.min(.75,eta)}:o;const gap=dist(k,pred)-((o.laundrySpill||o.terraceWater)?Math.max(14,o.ry*o.level):o.r||20)-(c.width||40)*.55;if(gap<8){score+=(o.solid?240:65)+(8-gap)*3;blocked=blocked||o.solid;}else if(gap<45)score+=(45-gap)*.65;}
     for(const o of others){const forward=delta(p,o.routeStableP??o.p??p)*L;if(forward<0||forward>360)continue;const future={x:o.x+Math.cos(o.a||0)*Math.max(0,o.speed||0)*.20,y:o.y+Math.sin(o.a||0)*Math.max(0,o.speed||0)*.20},gap=dist(k,future)-(c.width||40)*.5-(o.width||40)*.5;if(gap<20){score+=95+(20-gap)*3;front=Math.min(front,forward);}}
     for(const o of race.oils||[]){if(o.owner!==c.id&&dist(k,o)<(o.r||34)+26)score+=110;}
    }return {off,score,blocked,front};}
   // Replan at a bounded cadence; only immediate risk can break a committed choice.
   const old=evaluate(plan.goal),replan=time>=plan.until||(old.blocked&&time-(plan.lastReplan??-Infinity)>=.10),options=replan?(boss?[-maxOff*.86,-maxOff*.64,-maxOff*.43,-maxOff*.21,0,maxOff*.21,maxOff*.43,maxOff*.64,maxOff*.86,desired]:[-maxOff*.86,-maxOff*.43,0,maxOff*.43,maxOff*.86,desired]).map(evaluate).sort((x,y)=>x.score-y.score):[old];
   if(replan){plan.lastReplan=time;plan.goal=options[0].off;plan.until=time+(boss?(race.careerBoss===true?.125:.15):[.42,.30,.22][level]);if(refined){c.aiLinePlans=(c.aiLinePlans||0)+1;c.aiLineOffsetSum=(c.aiLineOffsetSum||0)+plan.goal;const key=plan.goal<-8?"aiLineLeftPlans":plan.goal>8?"aiLineRightPlans":"aiLineCenterPlans";c[key]=(c[key]||0)+1;}if(Math.abs(plan.goal-plan.offset)>22)c.aiPassAttempts=(c.aiPassAttempts||0)+1;}
   const mix=clamp((time-(plan.lastTime??time-1/60))*5,0,.25);plan.offset=clamp(plan.offset+(plan.goal-plan.offset)*mix,-maxOff,maxOff);plan.lastTime=time;target={x:q0.x+nx*plan.offset,y:q0.y+ny*plan.offset};
   const curve=Math.max(Math.abs(angle(tangent(p+look*.9/L),tangent(p))),Math.abs(angle(tangent(p+look*1.65/L),tangent(p))));const turnLimit=clamp(1-curve*(boss?.16:playroom?[.42,.34,.23][level]:d.id==='laundry-slide'?[.42,.34,.21][level]:[.44,.34,.19][level]),.47,1);cap=c.profile.max*pace*turnLimit;
   const chosen=replan?options[0]:old;if(chosen.blocked)cap=Math.min(cap,level===2?150:125);if(chosen.front<80)cap=Math.min(cap,Math.max(75,speed*(level===2?.94:.87)));
  }
  if(taking){const b=s.near(c),maxTurn=(c.profile.turn||2.4)*(c.profile.gripFactor||1);for(let ds=15;ds<=165;ds+=30){const at=clamp(b.t+ds/s.length,0,.98),q=s.at(at),v=s.at(Math.min(1,at+18/s.length)),u=s.at(Math.max(0,at-18/s.length)),k=angle(Math.atan2(v.y-q.y,v.x-q.x),Math.atan2(q.y-u.y,q.x-u.x))/18;if(Math.abs(k)>.001){const safe=Math.max(80,maxTurn*(level===2?.85:.70)/Math.abs(k));cap=Math.min(cap,Math.sqrt(safe*safe+224*ds));}}if(s.wetGlass){const turnError=Math.abs(angle(b.a,c.a));const wetCap=(boss?.84:level===2?.79:level===1?.71:.64);cap=Math.min(cap,c.profile.max*(wetCap-(b.t<.19||b.t>.80?.10:0)-(turnError>.35?.09:0)));}else if(s.labDeck||d.id==='laundry-slide')cap=Math.min(cap,c.profile.max*(level===2?.96:level===1?.83:.73));}
  const err=angle(Math.atan2(target.y-c.y,target.x-c.x),c.a);cap=Math.min(cap,c.profile.max*(Math.abs(err)>1.05?.45:Math.abs(err)>.65?.67:Math.abs(err)>.42?.85:1));
  if(race.mode==='online'&&playroom&&taking){const b=s.near(c);cap=Math.min(cap,c.profile.max*(b.distance>30||Math.abs(err)>.30?.58:b.t<.25||b.t>.78?.70:.84));}
  if(d.id==='laundry-slide'&&c.laundryWet>0)cap=Math.min(cap,c.profile.max*.78);if((d.id==='terrazza-veloce'||d.variant==='chemical-r1')&&c.terraceWet>0)cap=Math.min(cap,c.profile.max*.84);if(c.offtrack&&!taking)cap=Math.min(cap,120);const brake=false,physicalCap=c.profile.max*surface(c).speed,targetCap=playroom||refined?Math.min(cap,physicalCap):cap-2,fullThrottle=level===2&&cap>=physicalCap-1&&Math.abs(err)<.28&&!c.offtrack;return {steer:clamp(err*Math.max(2.5,skill.steer??3),-1,1),gas:!brake&&(fullThrottle||speed<targetCap),brake};
 }
 const noop=()=>false;
 const rules=Object.freeze({roadNear,closestBranch,environment,restoreBefore,clear,renderRampPose,contact,drive,enter:noop,transit:noop,exitAssistDuration:.75,resetObjects,stepObjects,stepRace,createRaceProps,hitObject:noop,contactSnapshot:noop,softenContact:noop,markOil:(c,o)=>{o.deskDeck=!!c.onBridge;},sameOilSurface:(c,o)=>!!c.onBridge===!!o.deskDeck,drawDeckOil:(g,o,clock,draw)=>draw(g,o,clock),surface});
 return Object.freeze({track,rules});
}
const registry=Object.freeze(Object.fromEntries(data.map((d,i)=>[d.id,make(d,i)])));
const api=Object.freeze({registry,has:id=>Object.hasOwn(registry,id),get:id=>registry[id],ids:Object.freeze(Object.keys(registry))});
if(typeof module==='object'&&module.exports)module.exports=api;else root.TTRSeason=api;
})(globalThis);
