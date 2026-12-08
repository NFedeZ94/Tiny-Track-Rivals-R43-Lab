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
function replayLead(tick,previousMs,rtt,debt,near){const latest=tick*1000/60,cap=debt>250?55:near?85:130;return clamp(Math.max(clamp((rtt??90)/2,0,65),Number.isFinite(previousMs)?previousMs-latest:0),0,cap);}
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

// Near rivals share the local playback horizon. Project only presentation poses,
// preserving server physics; the authoritative pair gates visual separation.
function nearWeight(a,b){const d=Math.hypot(a.x-b.x,a.y-b.y);return clamp((210-d)/100,0,1);}
function groundPair(a,b){return !a.d&&!b.d&&!a.tf&&!b.tf&&!a.bt&&!b.bt&&!!a.db===!!b.db&&(!(a.j>0||b.j>0)||(a.db&&b.db));}
function visualContact(a,b,pa,pb){
 if(!a.netState||!b.netState||!groundPair(a.netState,b.netState)||!groundPair({d:a.done,j:pa.jump,db:pa.onBridge,tf:pa.tableFalling,bt:pa.boxTransit},{d:b.done,j:pb.jump,db:pb.onBridge,tf:pb.tableFalling,bt:pb.boxTransit}))return null;
 const sa=a.netState,sb=b.netState;if(Math.hypot(sa.x-sb.x,sa.y-sb.y)>130)return null;
 const ca=Math.cos(pa.a),si=Math.sin(pa.a),cb=Math.cos(pb.a),sj=Math.sin(pb.a),dx=pb.x-pa.x,dy=pb.y-pa.y;
 let depth=Infinity,nx=0,ny=0;for(const [ux,uy] of [[ca,si],[-si,ca],[cb,sj],[-sj,cb]]){
 const ra=a.length*.5*Math.abs(ux*ca+uy*si)+a.width*.5*Math.abs(-ux*si+uy*ca),rb=b.length*.5*Math.abs(ux*cb+uy*sj)+b.width*.5*Math.abs(-ux*sj+uy*cb),d=dx*ux+dy*uy,over=ra+rb-Math.abs(d);
 if(over<=0)return null;if(over<depth){depth=over;nx=ux*(d>=0?1:-1);ny=uy*(d>=0?1:-1);}}
 // Bound correction to one body width: large errors remain visible in telemetry.
 const correction=Math.min(depth+.5,42);return {x:nx*correction,y:ny*correction,depth};
}
function separateVisual(cars){let count=0,max=0;for(let k=0;k<3;k++)for(let i=0;i<cars.length;i++)for(let j=i+1;j<cars.length;j++){
 const a=cars[i],b=cars[j],pa=a.netRender,pb=b.netRender;if(!pa||!pb||!Number.isFinite(pa.x)||!Number.isFinite(pb.x))continue;
 const hit=visualContact(a,b,pa,pb);if(!hit)continue;const ma=a.profile?.mass||1,mb=b.profile?.mass||1,wa=mb/(ma+mb);pa.x-=hit.x*wa;pa.y-=hit.y*wa;pb.x+=hit.x*(1-wa);pb.y+=hit.y*(1-wa);if(k===0){count++;max=Math.max(max,hit.depth);}}
 return {count,max};}

function quantile(a,p){if(!a.length)return null;const b=a.slice().sort((x,y)=>x-y);return +b[Math.min(b.length-1,Math.max(0,Math.ceil(b.length*p)-1))].toFixed(2);}
function append(a,v,limit=512){if(!Number.isFinite(v))return;a.push(v);if(a.length>limit)a.shift();}
window.TTROnlineNet=Object.freeze({timeline,observe,playback,localPlayback,pose,correction,decay,limitOffset,rebase,replayLead,followPlayback,correctionLimit,nearWeight,groundPair,visualContact,separateVisual,quantile,append});
})();
