/* TTR .160: tick-based playback and bounded client-side visual correction.
 * No authoritative game state is written here. All times are monotonic ms. */
(()=>{'use strict';
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x)), angle=(a,b)=>Math.atan2(Math.sin(a-b),Math.cos(a-b));
// RETE-R1: rivals in ordinary driving may be extrapolated up to 180 ms past the newest snapshot (was 100),
// so a short TCP stall keeps them moving instead of freezing. Special states keep 35 ms; the local car is unchanged.
const REMOTE_EXTRA_MS=180;
// R16B.2: server tick clock with a resilient interpolation reserve.
function timeline(){return {offset:null,jitter:0,delay:115,lastTick:null,lastAt:null,play:null,localPlay:null,gaps:0,duplicates:0,lateness:[],gapExcess:[],offsets:[],intervals:[],underruns:0,heldFrames:0,localHeldFrames:0,reserve:null,delayPeak:115,recoveryFrames:0,maxPresentationLagMs:0,lagSamples:[],reserveSamples:[],nextMetricAt:0};}
// RETE-R1: the reserve follows the measured snapshot spacing (median tick delta): 20 Hz keeps the
// historical 85/95 ms, 30 Hz gets 68/78 ms. Unknown or unusual spacing falls back to 50 ms.
// Windows, drift, attack and release are scaled by the spacing, so they keep the same duration in
// seconds at any rate (at 20 Hz every value is exactly the historical one).
function snapshotInterval(t){const m=quantile(t.intervals||[],.5);return Number.isFinite(m)?clamp(m,25,50):50;}
function observe(t,tick,now){if(!Number.isSafeInteger(tick)||tick<0||!Number.isFinite(now))return false;if(t.lastTick!==null&&tick<=t.lastTick){t.duplicates++;return false;}
 const ms=tick*1000/60,offset=now-ms;
 if(t.lastTick!==null){const actual=now-t.lastAt,expected=(tick-t.lastTick)*1000/60;t.jitter=.85*t.jitter+.15*Math.abs(actual-expected);if(actual>150)t.gaps++;append(t.intervals,expected,40);const n=Math.round(40*50/snapshotInterval(t));append(t.gapExcess,Math.max(0,actual-snapshotInterval(t)),n);append(t.lateness,Math.max(0,offset-t.offset),n);}
 const k=snapshotInterval(t)/50;append(t.offsets,offset,Math.round(120/k));
 const floor=Math.min(...t.offsets);t.offset=t.offset===null?floor:Math.min(floor,t.offset+.8*k);
 const base=snapshotInterval(t)+35,target=clamp(base+Math.max(3*t.jitter,quantile(t.lateness,.95)||0,quantile(t.gapExcess,.95)||0),base+10,280);
 // Fast attack, measured release: an isolated stall must not inflate reserve for many seconds.
 t.delay+=clamp(target-t.delay,-2*k,40*k);t.delayPeak=Math.max(t.delayPeak,t.delay);t.lastTick=tick;t.lastAt=now;return true;}
function playback(t,now,dt){if(t.offset===null)return null;const latest=t.lastTick*1000/60,target=now-t.offset-t.delay,limit=latest+REMOTE_EXTRA_MS;
 if(t.play===null)t.play=Math.min(target,latest);else{const step=clamp(dt*1000,0,100),delta=target-t.play,reserve=latest-t.play;const recovering=delta>80&&reserve>=90;let rate=1+clamp(delta*.0018,-.20,recovering?.18:.08);if(recovering&&rate>1.08&&step>0)t.recoveryFrames++;if(reserve<30&&delta>0)rate=Math.min(rate,clamp(.82+reserve*.004,.65,1));const prev=t.play;t.play=Math.max(prev,Math.min(limit,prev+step*rate));if(step>0&&t.play<=prev+1e-6)t.heldFrames++;}
 t.reserve=latest-t.play;if(t.play>latest)t.underruns++;
 const lag=Math.max(0,now-t.offset-t.play);t.maxPresentationLagMs=Math.max(t.maxPresentationLagMs,lag);
 if(now>=t.nextMetricAt){append(t.lagSamples,lag,480);append(t.reserveSamples,t.reserve,480);t.nextMetricAt=now+250;}
 return t.play;}
// The local presentation clock is advanced once per frame, never per car.
function localPlayback(t,now,rtt,dt,debt=0){if(t.lastTick===null)return null;const latest=t.lastTick*1000/60,limit=latest+(debt>250?75:100),target=Math.min(limit-25,now-t.offset+clamp((rtt??90)/2,0,25)-20);
 if(t.localPlay===null)t.localPlay=Math.min(target,latest+65);else{const step=clamp(dt*1000,0,100),prev=t.localPlay,rate=Math.min(1+clamp((target-prev)*.003,-.25,.08),clamp((limit-prev)/35,.30,1.08));t.localPlay=Math.max(prev,Math.min(limit,prev+step*rate));if(step>0&&t.localPlay<=prev+1e-6)t.localHeldFrames++;}return t.localPlay;}
// Replay from the snapshot tick to the visual clock using server-acknowledged
// controls and timestamped outstanding inputs; the physics server is unchanged.
// Same time reference across prediction and authoritative interpolation. A late
// packet may require catching up, never revisiting an older rendered tick.
function localHorizon(previous,target,latest,dt,special=false,maxExtra=100){
 if(!Number.isFinite(target))return previous??null;
 // One horizon for ordinary driving and supported decks. Never pause merely
 const limit=latest+Math.max(100,Math.min(150,maxExtra)),desired=Math.min(target,limit-25);
 if(!Number.isFinite(previous))return desired;
 if(previous<latest-180)return Math.max(previous,desired);
 return Math.max(previous,Math.min(limit,previous+clamp(dt*1000,0,100)*Math.min(1+clamp((desired-previous)*.004,-.22,.12),clamp((limit-previous)/35,.30,1.12))));
}
function replayLead(tick,previousMs,rtt,debt,near){const latest=tick*1000/60,cap=debt>250?55:near?70:100;return clamp(Number.isFinite(previousMs)?previousMs-latest:clamp((rtt??90)/2,0,20),0,cap);}
function followPlayback(prev,target,limit,dt,near=false,latest=limit-100){const catchup=!near&&target-prev>80&&latest-prev>=90;const advance=clamp(dt*1000,0,100)*(1+clamp((target-prev)*.003,-.30,catchup?.18:.08));return Math.max(prev,Math.min(limit,prev+advance));}
function correctionLimit(speed,near=false){return clamp(Math.abs(speed)*(near?.18:.26),18,near?48:78);}
// Shape-preserving Hermite interpolation: tangents are derived from actual
// neighboring samples, not commanded speed. Never overshoot the interval.
function smoothAxis(p,a,b,q,ta,tb,tp,tq,u){const span=tb-ta,d=b-a;if(!Number.isFinite(d)||Math.abs(d)<1e-8||span<=0)return a+d*u;const v=d/span;
 const tangent=(l,r)=>l*r>0?2*l*r/(l+r):0;let m0=Number.isFinite(p)&&ta>tp?tangent((a-p)/(ta-tp),v):v,m1=Number.isFinite(q)&&tq>tb?tangent(v,(q-b)/(tq-tb)):v;
 m0=clamp(m0/v,0,2)*d;m1=clamp(m1/v,0,2)*d;const u2=u*u,u3=u2*u;return clamp((2*u3-3*u2+1)*a+(u3-2*u2+u)*m0+(-2*u3+3*u2)*b+(u3-u2)*m1,Math.min(a,b),Math.max(a,b));}
function continuousPair(a,b){if(!a||!b||b.ms<=a.ms||b.ms-a.ms>120)return false;const x=a.visual||{},y=b.visual||{};return ![x,y].some(v=>v.tableFalling||v.bridgeFalling||v.boxTransit||v.gardenFallLatched||v.oilSpin||v.jump>0)&&!!x.onBridge===!!y.onBridge&&x.gardenBranch===y.gardenBranch&&Math.hypot(a.vx||0,a.vy||0)<12&&Math.hypot(b.vx||0,b.vy||0)<12&&a.s*b.s>=0&&Math.hypot(b.x-a.x,b.y-a.y)<=Math.max(12,(Math.max(Math.abs(a.s),Math.abs(b.s))+40)*(b.ms-a.ms)/1000);}
/* RC39: render-only bounded extra horizon. No authority, input or collisions changed. */
function breakfastFlightLimit(frames){
 const l=frames?.at(-1),p=frames?.at(-2),a=p?.visual,b=l?.visual;
 if(!a||!b||!a.onBridge||!b.onBridge||!(a.jump>b.jump&&b.jump>.12)||!(l.ms>p.ms&&l.ms-p.ms<=75))return 100;
 if([a,b].some(v=>v.bridgeFalling||v.tableFalling||v.boxTransit||v.oilSpin||v.gardenFallLatched||Math.abs(v.hitYaw||0)>.25))return 100;
 if(Math.hypot(l.vx||0,l.vy||0)>12||Math.hypot(p.vx||0,p.vy||0)>12||Math.abs(angle(l.a,p.a))>.12||l.s<80||p.s<80)return 100;
 const elapsed=(l.ms-p.ms)/1000,travel=Math.hypot(l.x-p.x,l.y-p.y);
 if(travel<.55*l.s*elapsed||travel>1.45*l.s*elapsed+2||Math.abs(a.jump-b.jump-elapsed)>.04)return 100;
 return Math.max(100,Math.min(150,b.jump*1000-20));
}

function pose(frames,target,maxExtra=100,local=false){if(!frames?.length||target===null)return null;let i=0;while(i<frames.length-2&&frames[i+1].ms<=target)i++;const a=frames[i],b=frames[i+1];if(!b||target<=a.ms){if(b||target<=a.ms)return a;}if(b&&target<=b.ms){const u=clamp((target-a.ms)/(b.ms-a.ms||1),0,1);const p=frames[i-1],q=frames[i+2],curved=continuousPair(a,b)&&continuousPair(p,a)&&continuousPair(b,q);const axis=k=>curved?smoothAxis(p[k],a[k],b[k],q[k],a.ms,b.ms,p.ms,q.ms,u):a[k]+(b[k]-a[k])*u;return {x:axis('x'),y:axis('y'),a:a.a+angle(b.a,a.a)*u,s:a.s+(b.s-a.s)*u,visual:blendVisual(a.visual,b.visual,u)};}
 const l=frames[frames.length-1],prev=frames[frames.length-2],special=l.visual&&(l.visual.onBridge||l.visual.jump>0||l.visual.boxTransit>0||l.visual.tableFalling>0||l.visual.bridgeFalling>0||l.visual.gardenFallLatched);const discontinuous=l.visual&&(l.visual.tableFalling>0||l.visual.bridgeFalling>0||l.visual.boxTransit>0||l.visual.gardenFallLatched);const dt=clamp((target-l.ms)/1000,0,Math.min(maxExtra,discontinuous||special&&!local?35:local&&maxExtra>100?breakfastFlightLimit(frames):local?100:REMOTE_EXTRA_MS)/1000);
 let vx=Math.cos(l.a)*l.s+(l.vx||0),vy=Math.sin(l.a)*l.s+(l.vy||0);const span=prev?(l.ms-prev.ms)/1000:0;
 if(span>0&&span<=.15){vx=(l.x-prev.x)/span;vy=(l.y-prev.y)/span;const speed=Math.hypot(vx,vy),cap=Math.abs(l.s)+Math.hypot(l.vx||0,l.vy||0)+40;if(speed>cap&&speed>0){vx*=cap/speed;vy*=cap/speed;}}
 const yaw=span>0&&span<=.15?clamp(angle(l.a,prev.a)/span,-5,5):0;
 // Continue a measured turn only when three samples agree on direction and
 // the car is actually moving. Falls, collisions and blocked cars stay linear.
 const pp=frames[frames.length-3],before=pp&&prev?angle(prev.a,pp.a)/((prev.ms-pp.ms)/1000):0,move=Math.hypot(vx,vy);
 if(!special&&continuousPair(pp,prev)&&continuousPair(prev,l)&&Math.abs(yaw)>.08&&yaw*before>0&&Math.abs(yaw-before)<2&&move>20&&Math.hypot(l.vx||0,l.vy||0)<12){const theta=yaw*(span+dt)*.5,cs=Math.cos(theta),sn=Math.sin(theta),scale=Math.sin(yaw*dt/2)/(yaw*dt/2||1);const x=vx*cs-vy*sn,y=vx*sn+vy*cs;vx=x*scale;vy=y*scale;}
 const visual=local&&maxExtra>100&&breakfastFlightLimit(frames)>100&&dt>0?{...l.visual,jump:Math.max(.001,l.visual.jump-dt)}:l.visual;return {x:l.x+vx*dt,y:l.y+vy*dt,a:l.a+yaw*dt,s:l.s,visual};}
function blendVisual(a,b,u){if(!a||!b)return a||b;const out={...(u<1?a:b)};for(const k of ['jump','wheelPhase','bridgeExitVisual','tableFalling','boxTransit','oilSpin','boost','seasonRenderLift'])if(Number.isFinite(a[k])&&Number.isFinite(b[k])&&(k==='wheelPhase'||k==='seasonRenderLift'||!!a[k]===!!b[k]))out[k]=a[k]+(k==='wheelPhase'?angle(b[k],a[k]):b[k]-a[k])*u;return out;}
function correction(visual,base){return {x:visual.x-base.x,y:visual.y-base.y,a:angle(visual.a,base.a)};}
function limitOffset(c,max){const mag=Math.hypot(c.x,c.y);if(mag>max){c.x*=max/mag;c.y*=max/mag;}return c;}
function decay(c,dt,maxSpeed=78){const elapsed=Math.min(.12,Math.max(0,dt)),alpha=1-Math.exp(-elapsed*5.5),mag=Math.hypot(c.x,c.y),move=Math.min(alpha*mag,(maxSpeed+clamp((mag-18)*3,0,320))*elapsed);if(mag>1e-7){const k=1-move/mag;c.x*=k;c.y*=k;}else{c.x=0;c.y=0;}c.a=angle(c.a,0);const yawRate=clamp(1.5+Math.abs(c.a)*3,1.5,4);c.a-=clamp(c.a*(1-Math.exp(-elapsed*9)),-yawRate*elapsed,yawRate*elapsed);return c;}
// Rebase at the same playback time when a previously extrapolated pose changes.
// Keep the visual position continuous, then dissipate the error on render frames.
function rebase(frames,sample,target,oldCorrection,local=false,flight=false){if(!frames.length||target===null)return null;const extra=flight&&local?150:100;const before=pose(frames.slice(),target,extra,local),after=pose([...frames,sample],target,extra,local);if(!before||!after)return null;const old=oldCorrection||{x:0,y:0,a:0};return correction({x:before.x+old.x,y:before.y+old.y,a:before.a+old.a},after);}

// Online rendering only: the aligned art is slightly larger than several
// historical collision footprints. The grid already exposes measured mesh
// envelopes; reuse those dimensions without changing the race simulation.
const CONTACT_OFFSET_LIMIT=42,CONTACT_CLEARANCE=.6;
function nearWeight(a,b){const d=Math.hypot(a.x-b.x,a.y-b.y);return clamp((210-d)/100,0,1);}
function groundPair(a,b){return !(Number.isFinite(a.height)&&Number.isFinite(b.height)&&Math.abs(a.height-b.height)>15)&&!a.d&&!b.d&&!a.tf&&!b.tf&&!a.bt&&!b.bt&&!!a.db===!!b.db&&(!(a.j>0||b.j>0)||(a.db&&b.db));}
function visibleFootprint(c){
 const g=window.TTRRaceGrid?.GRID_VISUAL?.[c.profile?.id];
 return [Math.max(c.length||0,g?.[0]||0),Math.max(c.width||0,g?.[1]||0)];
}
const unsupported=(c,p)=>!!(c.done||c.eliminated||c.netState?.bf>0||c.netState?.gfl||p.bridgeFalling>0||p.gardenFallLatched||p.tableFalling||p.boxTransit);
function visualContact(a,b,pa,pb){
 if(unsupported(a,pa)||unsupported(b,pb)||!a.netState||!b.netState)return null;
 const sa=a.netState,sb=b.netState;
 if(!groundPair(sa,sb)||!groundPair({d:a.done,height:pa.height,j:pa.jump,db:pa.onBridge,tf:pa.tableFalling,bt:pa.boxTransit},{d:b.done,height:pb.height,j:pb.jump,db:pb.onBridge,tf:pb.tableFalling,bt:pb.boxTransit}))return null;
 const ax=sb.x-sa.x,ay=sb.y-sa.y;if(ax*ax+ay*ay>130*130)return null;
 const [la,wa]=visibleFootprint(a),[lb,wb]=visibleFootprint(b);if(!(la>0&&wa>0&&lb>0&&wb>0))return null;
 const ca=Math.cos(pa.a),si=Math.sin(pa.a),cb=Math.cos(pb.a),sj=Math.sin(pb.a),dx=pb.x-pa.x,dy=pb.y-pa.y;
 const reach=Math.hypot(la,wa)*.5+Math.hypot(lb,wb)*.5+CONTACT_CLEARANCE;if(dx*dx+dy*dy>reach*reach)return null;
 let contact=null,ordered=null;
 for(const [ux,uy] of [[ca,si],[-si,ca],[cb,sj],[-sj,cb]]){
  const ra=la*.5*Math.abs(ux*ca+uy*si)+wa*.5*Math.abs(-ux*si+uy*ca),rb=lb*.5*Math.abs(ux*cb+uy*sj)+wb*.5*Math.abs(-ux*sj+uy*cb),gap=ra+rb+CONTACT_CLEARANCE,d=dx*ux+dy*uy,depth=gap-Math.abs(d);
  if(depth<=0)return null;
  if(!contact||depth<contact.depth)contact={nx:ux*(d>=0?1:-1),ny:uy*(d>=0?1:-1),depth};
  // A delayed rear-end or side contact can put the displayed centres on the
  // wrong side. Prefer the authority's already-established separating axis
  // rather than pushing a trailing car sideways through the leader.
  const ad=ax*ux+ay*uy,score=Math.abs(ad)/gap;
  if(!ordered||score>ordered.score){const sign=ad>=0?1:-1;ordered={nx:ux*sign,ny:uy*sign,depth:gap-d*sign,score};}
 }
 const q=ordered.score>=.72?ordered:contact;
 return {x:q.nx*q.depth,y:q.ny*q.depth,depth:contact.depth,required:q.depth};
}
function projectVisual(slots){
 // All offsets remain within a fixed world-space radius from the raw render
 // frame. Resolve actual contacts immediately and distribute any remainder
 // to the other car only when one car has used its budget.
 const available=(s,nx,ny)=>{const x=s.p.x-s.x,y=s.p.y-s.y,dot=x*nx+y*ny;
  return Math.max(0,Math.sqrt(Math.max(0,dot*dot+CONTACT_OFFSET_LIMIT**2-x*x-y*y))-dot);};
 const shift=(s,nx,ny,amount)=>{s.p.x+=nx*amount;s.p.y+=ny*amount;};
 for(let k=0;k<6;k++){let changed=false;
  for(let i=0;i<slots.length;i++)for(let j=i+1;j<slots.length;j++){
   const a=slots[i],b=slots[j],hit=visualContact(a.c,b.c,a.p,b.p);if(!hit||hit.required<1e-5)continue;
   const d=hit.required,nx=hit.x/d,ny=hit.y/d,ma=Math.max(.01,a.c.profile?.mass||1),mb=Math.max(.01,b.c.profile?.mass||1);
   const maxA=available(a,-nx,-ny),maxB=available(b,nx,ny);
   let da=Math.min(maxA,d*mb/(ma+mb)),db=Math.min(maxB,d-da);da=Math.min(maxA,d-db);
   if(da+db<1e-5)continue;shift(a,-nx,-ny,da);shift(b,nx,ny,db);changed=true;
  }
  if(!changed)break;
 }
}
function smoothVisualSeparation(cars,dt){
 const slots=[],elapsed=clamp(dt||0,0,.05);
 for(const c of cars){const p=c.netRender,old=c.netContactVisual;if(!p||!Number.isFinite(p.x)||!Number.isFinite(p.y)){c.netContactVisual=null;continue;}
  // A stale render object may be reused. Strip our previous offset exactly.
  if(old?.render===p){p.x-=old.x;p.y-=old.y;}
  const key=[!!p.onBridge,p.gardenBranch||'',!!(p.jump>0),!!p.tableFalling,!!p.bridgeFalling,!!p.boxTransit,!!p.gardenFallLatched,!!c.done,!!c.eliminated].join(':');
  const prior=old?.key===key&&!unsupported(c,p)&&!(p.jump>0&&!p.onBridge)?old:{x:0,y:0};
  slots.push({c,p,key,x:p.x,y:p.y,prior});
 }
 let count=0,max=0,needsProjection=false;
 for(let i=0;i<slots.length;i++)for(let j=i+1;j<slots.length;j++){
  const a=slots[i],b=slots[j],hit=visualContact(a.c,b.c,a.p,b.p);if(hit){needsProjection=true;const depth=Math.max(0,hit.depth-CONTACT_CLEARANCE);if(depth>1e-4){count++;max=Math.max(max,depth);}}
 }
 // Decay corrections smoothly when the contact ends, but do not ease a new
 // contact through the other visible body. The render constraint is hard.
 for(const s of slots){const off=limitOffset({x:s.prior.x*Math.exp(-elapsed*12),y:s.prior.y*Math.exp(-elapsed*12)},CONTACT_OFFSET_LIMIT);s.p.x+=off.x;s.p.y+=off.y;}
 if(needsProjection||slots.some(s=>Math.hypot(s.prior.x,s.prior.y)>1e-5))projectVisual(slots);
 let remaining=0,residual=0;
 for(let i=0;i<slots.length;i++)for(let j=i+1;j<slots.length;j++){
  const a=slots[i],b=slots[j],hit=visualContact(a.c,b.c,a.p,b.p);if(hit&&hit.depth-CONTACT_CLEARANCE>1e-4){remaining++;residual=Math.max(residual,hit.depth-CONTACT_CLEARANCE);}
 }
 for(const s of slots)s.c.netContactVisual={x:s.p.x-s.x,y:s.p.y-s.y,key:s.key,render:s.p};
 return {count,max,remaining,residual};
}
function separateVisual(cars){return smoothVisualSeparation(cars,0);}

function environmentPose(frames,target){
 if(!frames.length||!Number.isFinite(target))return null;
 let i=0;while(i<frames.length-1&&frames[i+1].ms<=target)i++;
 const a=frames[i],b=frames[i+1];if(!b||target<=a.ms)return a;
 const u=clamp((target-a.ms)/(b.ms-a.ms||1),0,1),x=a.environment,y=b.environment;
 const blend=(v,w)=>Number.isFinite(v)&&Number.isFinite(w)?v+(w-v)*u:v;
 let environment=x;
 if(x&&y){environment={...x,e:blend(x.e,y.e)};
  if(Array.isArray(x.m)&&Array.isArray(y.m)){const by=new Map(y.m.map(r=>[r[0],r]));environment.m=x.m.map(r=>{const q=by.get(r[0]);return q?[r[0],blend(r[1],q[1]),blend(r[2],q[2]),r[3]+angle(q[3],r[3])*u]:r;});}
  if(Array.isArray(x.b)&&Array.isArray(y.b)){const by=new Map(y.b.map(r=>[r[0],r]));environment.b=x.b.map(r=>{const q=by.get(r[0]);return q&&q[5]===r[5]?[r[0],blend(r[1],q[1]),blend(r[2],q[2]),blend(r[3],q[3]),blend(r[4],q[4]),r[5],r[6],r[7],r[8]]:r;});}
 }
 let marketEvents=a.marketEvents;if(Array.isArray(marketEvents)&&Array.isArray(b.marketEvents)){const by=new Map(b.marketEvents.map(e=>[e.id,e]));marketEvents=marketEvents.map(e=>{const n=by.get(e.id);return n&&n.serial===e.serial&&n.active===e.active&&n.broken===e.broken?{...e,age:blend(e.age,n.age),fall:blend(e.fall,n.fall)}:e;});}
 const rules=window.TTRSeason?.get(a.seasonTrack||a.season?.track)?.rules;const season=rules?rules.interpolateNet(a.season,b.season,u):a.season;return {ms:target,environment,marketEvents,season};
}
function quantile(a,p){if(!a.length)return null;const b=a.slice().sort((x,y)=>x-y);return +b[Math.min(b.length-1,Math.max(0,Math.ceil(b.length*p)-1))].toFixed(2);}
function append(a,v,limit=512){if(!Number.isFinite(v))return;a.push(v);if(a.length>limit)a.shift();}
window.TTROnlineNet=Object.freeze({REMOTE_EXTRA_MS,timeline,observe,playback,localPlayback,pose,correction,decay,limitOffset,rebase,replayLead,followPlayback,correctionLimit,localHorizon,breakfastFlightLimit,nearWeight,groundPair,visualContact,separateVisual,smoothVisualSeparation,environmentPose,quantile,append});
})();
