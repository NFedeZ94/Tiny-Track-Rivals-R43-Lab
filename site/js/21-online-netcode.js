/* TTR .160: tick-based playback and bounded client-side visual correction.
 * No authoritative game state is written here. All times are monotonic ms. */
(()=>{'use strict';
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x)), angle=(a,b)=>Math.atan2(Math.sin(a-b),Math.cos(a-b));
// R16B.2: server tick clock with a resilient interpolation reserve.
function timeline(){return {offset:null,jitter:0,delay:115,lastTick:null,lastAt:null,play:null,localPlay:null,gaps:0,duplicates:0,lateness:[],gapExcess:[],offsets:[],underruns:0,heldFrames:0,localHeldFrames:0,reserve:null};}
function observe(t,tick,now){if(!Number.isSafeInteger(tick)||tick<0||!Number.isFinite(now))return false;if(t.lastTick!==null&&tick<=t.lastTick){t.duplicates++;return false;}
 const ms=tick*1000/60,offset=now-ms;
 if(t.lastTick!==null){const actual=now-t.lastAt,expected=(tick-t.lastTick)*1000/60;t.jitter=.85*t.jitter+.15*Math.abs(actual-expected);if(actual>150)t.gaps++;append(t.gapExcess,Math.max(0,actual-50),80);append(t.lateness,Math.max(0,offset-t.offset),80);}
 append(t.offsets,offset,120);const floor=Math.min(...t.offsets);t.offset=t.offset===null?floor:Math.min(floor,t.offset+.8);
 const target=clamp(90+Math.max(2.5*t.jitter,quantile(t.lateness,.95)||0,quantile(t.gapExcess,.95)||0),105,240);
 t.delay+=clamp(target-t.delay,-.75,25);t.lastTick=tick;t.lastAt=now;return true;}
function playback(t,now,dt){if(t.offset===null)return null;const latest=t.lastTick*1000/60,target=now-t.offset-t.delay,limit=latest+100;
 if(t.play===null)t.play=Math.min(target,latest);else{const step=clamp(dt*1000,0,100),delta=target-t.play,reserve=latest-t.play;let rate=1+clamp(delta*.0018,-.20,.08);if(reserve<30&&delta>0)rate=Math.min(rate,clamp(.82+reserve*.004,.65,1));const prev=t.play;t.play=Math.max(prev,Math.min(limit,prev+step*rate));if(step>0&&t.play<=prev+1e-6)t.heldFrames++;}
 t.reserve=latest-t.play;if(t.play>latest)t.underruns++;return t.play;}
// The local presentation clock is advanced once per frame, never per car.
function localPlayback(t,now,rtt,dt,debt=0){if(t.lastTick===null)return null;const latest=t.lastTick*1000/60,limit=latest+(debt>250?110:220),target=Math.min(limit,latest+Math.max(0,now-t.lastAt)+clamp((rtt??90)/2,0,65));
 if(t.localPlay===null)t.localPlay=Math.min(target,latest+65);else{const step=clamp(dt*1000,0,100),prev=t.localPlay,rate=1+clamp((target-prev)*.002,-.30,.08);t.localPlay=Math.max(prev,Math.min(limit,prev+step*rate));if(step>0&&t.localPlay<=prev+1e-6)t.localHeldFrames++;}return t.localPlay;}
// Replay from the snapshot tick to the visual clock using server-acknowledged
// controls and timestamped outstanding inputs; the physics server is unchanged.
function replayLead(tick,previousMs,rtt,debt,near){const latest=tick*1000/60,cap=debt>250?55:near?70:115;return clamp(Math.max(clamp((rtt??90)/2,0,65),Number.isFinite(previousMs)?previousMs-latest:0),0,cap);}
function followPlayback(prev,target,limit,dt){const advance=clamp(dt*1000,0,100)*(1+clamp((target-prev)*.003,-.30,.08));return Math.max(prev,Math.min(limit,prev+advance));}
function correctionLimit(speed,near=false){return clamp(Math.abs(speed)*(near?.18:.26),18,near?48:78);}
function pose(frames,target,maxExtra=100){if(!frames?.length||target===null)return null;let i=0;while(i<frames.length-2&&frames[i+1].ms<=target)i++;const a=frames[i],b=frames[i+1];if(!b||target<=a.ms){if(b||target<=a.ms)return a;}if(b&&target<=b.ms){const u=clamp((target-a.ms)/(b.ms-a.ms||1),0,1);return {x:a.x+(b.x-a.x)*u,y:a.y+(b.y-a.y)*u,a:a.a+angle(b.a,a.a)*u,s:a.s+(b.s-a.s)*u,visual:blendVisual(a.visual,b.visual,u)};}
 const l=frames[frames.length-1],dt=clamp((target-l.ms)/1000,0,maxExtra/1000);return {x:l.x+(Math.cos(l.a)*l.s+(l.vx||0))*dt,y:l.y+(Math.sin(l.a)*l.s+(l.vy||0))*dt,a:l.a,s:l.s,visual:l.visual};}
function blendVisual(a,b,u){if(!a||!b)return a||b;const out={...(u<1?a:b)};for(const k of ['jump','wheelPhase','bridgeExitVisual','tableFalling','boxTransit','oilSpin','boost'])if(Number.isFinite(a[k])&&Number.isFinite(b[k])&&(k==='wheelPhase'||!!a[k]===!!b[k]))out[k]=a[k]+(b[k]-a[k])*u;return out;}
function correction(visual,base){return {x:visual.x-base.x,y:visual.y-base.y,a:angle(visual.a,base.a)};}
function limitOffset(c,max){const mag=Math.hypot(c.x,c.y);if(mag>max){c.x*=max/mag;c.y*=max/mag;}return c;}
function decay(c,dt,maxSpeed=78){const elapsed=Math.min(.12,Math.max(0,dt)),alpha=1-Math.exp(-elapsed*5.5),mag=Math.hypot(c.x,c.y),move=Math.min(alpha*mag,maxSpeed*elapsed);if(mag>1e-7){const k=1-move/mag;c.x*=k;c.y*=k;}else{c.x=0;c.y=0;}c.a-=clamp(c.a*alpha,-1.4*elapsed,1.4*elapsed);return c;}
// Rebase at the same playback time when a previously extrapolated pose changes.
// Keep the visual position continuous, then dissipate the error on render frames.
function rebase(frames,sample,target,oldCorrection){if(!frames.length||target===null)return null;const before=pose(frames.slice(),target),after=pose([...frames,sample],target);if(!before||!after)return null;const old=oldCorrection||{x:0,y:0,a:0};return correction({x:before.x+old.x,y:before.y+old.y,a:before.a+old.a},after);}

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

function quantile(a,p){if(!a.length)return null;const b=a.slice().sort((x,y)=>x-y);return +b[Math.min(b.length-1,Math.max(0,Math.ceil(b.length*p)-1))].toFixed(2);}
function append(a,v,limit=512){if(!Number.isFinite(v))return;a.push(v);if(a.length>limit)a.shift();}
window.TTROnlineNet=Object.freeze({timeline,observe,playback,localPlayback,pose,correction,decay,limitOffset,rebase,replayLead,followPlayback,correctionLimit,nearWeight,groundPair,visualContact,separateVisual,smoothVisualSeparation,quantile,append});
})();
