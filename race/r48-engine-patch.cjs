'use strict';
// Less work and less garbage in the engine of the online races, with the very same results: every "nearest point of the road" kept a new object for each
// better candidate, hundreds of thousands a second with several races. Here the best one is remembered in plain numbers and written once, at the end.
// Same formulas, same order, same ties: a race run with and without these lines is identical step by step (verify-online-r48-engine.cjs).
// Only the server uses them; the files of the site stay as they are. If a file changes and a passage is no longer there, that passage simply runs as written.
const {createHash}=require('node:crypto'),quicker=require('./r45-rc12-engine-patch.cjs');
const print=s=>createHash('sha256').update(s).digest('hex').slice(0,12),done=new Set(),lost=new Set();
/** One passage: from `start` up to (not including) `end`, only if its text is exactly the one this was written for. */
const LEAN={
 '01-core.js':[
  {id:'nearestTrackWindow',start:'function nearestTrackWindow(',end:'function junctionPhaseHop(',print:'c68868fc4d81',body:`function nearestTrackWindow(point,waypoints,anchor,window=.06){
    const n=waypoints.length,X=point.x,Y=point.y,center=mod(anchor,1)*n-.5,span=Math.ceil(window*n)+2;
    if(!Number.isFinite(center)||!Number.isFinite(span))return nearestTrack(point,waypoints);
    const full=span*2+1>=n,lo=mod(Math.floor(center)-span,n),hi=mod(Math.floor(center)+span,n),geo=rc12WindowGeometry(waypoints),S=geo.segments,B=geo.blocks;
    let bd=Infinity,bb=Infinity,bi=-1,bt=0,bx=0,by=0;
    for(let r=0;r<2;r++){
      let i,last;
      if(full){if(r)break;i=0;last=n-1;}else if(lo<=hi){if(r)break;i=lo;last=hi;}else if(r){i=lo;last=n-1;}else{i=0;last=hi;}
      for(;i<=last;i++){
        if(i%16===0&&i+15<=last){const q=B[i/16],dx=Math.max(q.minX-X,0,X-q.maxX),dy=Math.max(q.minY-Y,0,Y-q.maxY);if(dx*dx+dy*dy>bb+1e-6){i+=15;continue;}}
        const seg=S[i];if(phaseGap(seg.phase,anchor)>window)continue;
        const a=seg.a,dx=seg.dx,dy=seg.dy,t=clamp(((X-a.x)*dx+(Y-a.y)*dy)/seg.len,0,1),x=a.x+t*dx,y=a.y+t*dy,d=(X-x)**2+(Y-y)**2;
        if(d<bb){bd=Math.sqrt(d);bb=bd*bd;bi=i;bt=t;bx=x;by=y;}
      }
    }
    if(bi<0)return nearestTrack(point,waypoints);
    const s=S[bi],m=Math.sqrt(s.len);return {distance:bd,p:(bi+bt)/n,x:bx,y:by,nx:-s.dy/m,ny:s.dx/m};
  }
  `},
  {id:'nearestTrack',start:'function nearestTrack(',end:'// v0.13.6.1',print:'14c7ea1a7a7a',body:`function nearestTrack(point,waypoints){
    const n=waypoints.length,X=point.x,Y=point.y,geo=rc12WindowGeometry(waypoints),S=geo.segments,B=geo.blocks;let bd=Infinity,bb=Infinity,bi=-1,bt=0,bx=0,by=0;
    for(let i=0;i<n;i++){
      if(i%16===0){const q=B[i/16],dx=Math.max(q.minX-X,0,X-q.maxX),dy=Math.max(q.minY-Y,0,Y-q.maxY);if(dx*dx+dy*dy>bb){i+=15;continue;}}
      const seg=S[i],a=seg.a,dx=seg.dx,dy=seg.dy,t=clamp(((X-a.x)*dx+(Y-a.y)*dy)/seg.len,0,1),x=a.x+t*dx,y=a.y+t*dy,d=(X-x)**2+(Y-y)**2;
      if(d<bb){bd=Math.sqrt(d);bb=bd*bd;bi=i;bt=t;bx=x;by=y;}
    }
    if(bi<0)return {distance:Infinity,p:0,x:0,y:0,nx:0,ny:0};
    const s=S[bi],m=Math.sqrt(s.len);return {distance:bd,p:(bi+bt)/n,x:bx,y:by,nx:-s.dy/m,ny:s.dx/m};
  }
  `},
  {id:'nearestCourse',start:'if(dx*dx+dy*dy>limit*limit)return {...main,shortcut:false};',end:'const branch=shortcutNearest(point);',print:'1171e2e44272',body:`if(dx*dx+dy*dy>limit*limit){main.shortcut=false;return main;}
    `},
 ],
 '06-game-legacy.js':[
  {id:'nearestCourse of the page',start:'const nearestCourse=(p,unused)=>!isBreakfast()?{...nearestTrack(p),shortcut:false}:',end:'Base.nearestCourse(p,breakfastPoints);',print:'22c80ca5818a',body:`const nearestCourse=(p,unused)=>{if(!isBreakfast()){const n=nearestTrack(p);n.shortcut=false;return n;}return `},
 ],
 '28-market-rush.js':[
  {id:'market shortcut',start:'function nearest(q){',end:'return {a,l,length,point,nearest};}',print:'439bb5d862ee',body:`const seg=a.slice(0,-1).map((p,i)=>{const r=a[i+1],dx=r.x-p.x,dy=r.y-p.y;return {x:p.x,y:p.y,dx,dy,len:dx*dx+dy*dy||1};});
function nearest(q){const X=q.x,Y=q.y;let bd=Infinity,bi=-1,bu=0,bx=0,by=0;for(let i=0;i<seg.length;i++){const s=seg[i],u=clamp(((X-s.x)*s.dx+(Y-s.y)*s.dy)/s.len,0,1),x=s.x+u*s.dx,y=s.y+u*s.dy,d=Math.hypot(X-x,Y-y);if(d<bd){bd=d;bi=i;bu=u;bx=x;by=y;}}return bi<0?{distance:Infinity}:{x:bx,y:by,distance:bd,t:(l[bi]+bu*(l[bi+1]-l[bi]))/length};}`},
  {id:'market road pose',start:'function roadPose(c,p){',end:'function roadLimit(p){',print:'1490b586cc2b',body:`const poseSeg=points.map((a,i)=>{const b=points[(i+1)%points.length],dx=b.x-a.x,dy=b.y-a.y;return {x:a.x,y:a.y,dx,dy,len:dx*dx+dy*dy||1};}),poseBox=[];
for(let i=0;i<points.length;i+=8){const b={minX:Infinity,minY:Infinity,maxX:-Infinity,maxY:-Infinity};for(let j=i;j<=i+8;j++){const a=points[j%points.length];b.minX=Math.min(b.minX,a.x);b.minY=Math.min(b.minY,a.y);b.maxX=Math.max(b.maxX,a.x);b.maxY=Math.max(b.maxY,a.y);}poseBox.push(b);}
function roadPose(c,p){const count=points.length,mid=Math.floor(mod(p,1)*count),span=Math.ceil(.022*count),X=c.x,Y=c.y,end=mid+span;let bd=Infinity,bb=Infinity,bi=-1,bu=0,bx=0,by=0;
 for(let j=mid-span;j<=end;j++){const i=mod(j,count);if(i%8===0&&j+7<=end){const q=poseBox[i/8],dx=Math.max(q.minX-X,0,X-q.maxX),dy=Math.max(q.minY-Y,0,Y-q.maxY);if(dx*dx+dy*dy>bb+1e-6){j+=7;continue;}}
  const s=poseSeg[i],u=clamp(((X-s.x)*s.dx+(Y-s.y)*s.dy)/s.len,0,1),x=s.x+u*s.dx,y=s.y+u*s.dy,d=(X-x)**2+(Y-y)**2;if(d<bb){bd=Math.sqrt(d);bb=bd*bd;bi=i;bu=u;bx=x;by=y;}}
 if(bi<0)return {distance:Infinity,p:mod(p,1)};const s=poseSeg[bi],m=Math.sqrt(s.len);return {distance:bd,p:mod((bi+bu)/count,1),x:bx,y:by,nx:-s.dy/m,ny:s.dx/m};}
`},
  {id:'market obstacles',start:'...race.cars.filter(v=>v!==c&&!v.done&&!v.eliminated).map(v=>({...v,r:(v.width||40)*.55}))]',end:'.filter(o=>K.distance(c,o)<look+115);',print:'876cd9daded2',body:`...race.cars.filter(v=>v!==c&&!v.done&&!v.eliminated&&K.distance(c,v)<look+115).map(v=>({x:v.x,y:v.y,r:(v.width||40)*.55}))]`},
 ],
 '27-garden-track.js':[
  {id:'garden road',start:'function nearest(q){let best={distance:Infinity};for(let i=0;i<s.length-1;i++){if(i%16===0)',end:'return {s,length,point,nearest};}',print:'5d8619620bbf',body:`const seg=[];for(let i=0;i<s.length-1;i++){const a=s[i],b=s[i+1],dx=b.x-a.x,dy=b.y-a.y;seg.push({x:a.x,y:a.y,dx,dy,len:dx*dx+dy*dy||1});}
function nearest(q){const X=q.x,Y=q.y;let bd=Infinity,bi=-1,bt=0,bx=0,by=0;for(let i=0;i<seg.length;i++){if(i%16===0){const box=blocks[i/16],dx=Math.max(box.minX-X,0,X-box.maxX),dy=Math.max(box.minY-Y,0,Y-box.maxY);if(Math.hypot(dx,dy)>bd+1e-7){i+=15;continue;}}const a=seg[i],t=Math.max(0,Math.min(1,((X-a.x)*a.dx+(Y-a.y)*a.dy)/a.len)),x=a.x+t*a.dx,y=a.y+t*a.dy,d=Math.hypot(X-x,Y-y);if(d<bd){bd=d;bi=i;bt=t;bx=x;by=y;}}return bi<0?{distance:Infinity}:{x:bx,y:by,distance:bd,p:(l[bi]+bt*(l[bi+1]-l[bi]))/length};}`},
  {id:'garden road, second track',start:'function nearest(q){let best={distance:Infinity};for(let i=0;i<s.length-1;i++){if(i%16===0)',end:'return {s,length,point,nearest};}',print:'66f314d7f5d7',body:`const seg=[];for(let i=0;i<s.length-1;i++){const a=s[i],b=s[i+1],dx=b.x-a.x,dy=b.y-a.y;seg.push({x:a.x,y:a.y,dx,dy,len:dx*dx+dy*dy||1});}
function nearest(q){const X=q.x,Y=q.y;let bd=Infinity,bi=-1,bk=0,bx=0,by=0;for(let i=0;i<seg.length;i++){if(i%16===0){const box=blocks[i/16],dx=Math.max(box.minX-X,0,X-box.maxX),dy=Math.max(box.minY-Y,0,Y-box.maxY);if(Math.hypot(dx,dy)>bd+1e-7){i+=15;continue;}}const a=seg[i],k=clamp(((X-a.x)*a.dx+(Y-a.y)*a.dy)/a.len,0,1),x=a.x+k*a.dx,y=a.y+k*a.dy,d=Math.hypot(X-x,Y-y);if(d<bd){bd=d;bi=i;bk=k;bx=x;by=y;}}return bi<0?{distance:Infinity}:{x:bx,y:by,distance:bd,p:(bi+bk)/(s.length-1)};}`},
 ],
 '27b-garden-rules.js':[
  {id:'garden road nearby',copies:2,start:'function localNearest(q,anchor,window=.028){',end:'function inside(q,a){',print:'7eedb8b1697a',body:`let localSeg=null;
function localNearest(q,anchor,window=.028){const n=points.length,mid=Math.floor(G.mod(anchor,1)*n),r=Math.ceil(window*n),X=q.x,Y=q.y;localSeg??=points.map((a,i)=>{const b=points[(i+1)%n],dx=b.x-a.x,dy=b.y-a.y;return {x:a.x,y:a.y,dx,dy,len:dx*dx+dy*dy||1};});let bd=Infinity,bi=0,bt=0,bx=0,by=0,ok=false;for(let i=mid-r;i<=mid+r;i++){const a=localSeg[G.mod(i,n)],t=clamp(((X-a.x)*a.dx+(Y-a.y)*a.dy)/a.len,0,1),x=a.x+t*a.dx,y=a.y+t*a.dy,d=Math.hypot(X-x,Y-y);if(d<bd){bd=d;bi=i;bt=t;bx=x;by=y;ok=true;}}return ok?{x:bx,y:by,distance:bd,p:G.mod((bi+bt)/n,1)}:{distance:Infinity};}
`},
 ],
 '17c-bagno-sprint-g41.js':[
  {id:'bathroom shortcut',start:'function shortcutNearest(c){let best={distance:Infinity};',end:'// The foam lane stays readable',print:'a2070ead3be2',body:`const shortcutSeg=shortcutSamples.slice(0,-1).map((a,i)=>{const b=shortcutSamples[i+1],dx=b.x-a.x,dy=b.y-a.y;return {x:a.x,y:a.y,dx,dy,len:dx*dx+dy*dy||1};});
 function shortcutNearest(c){const X=c.x,Y=c.y;let bd=Infinity,bi=-1,bu=0,bx=0,by=0;for(let i=0;i<shortcutSeg.length;i++){const s=shortcutSeg[i],u=K.clamp(((X-s.x)*s.dx+(Y-s.y)*s.dy)/s.len,0,1),x=s.x+s.dx*u,y=s.y+s.dy*u,d=Math.hypot(X-x,Y-y);if(d<bd){bd=d;bi=i;bu=u;bx=x;by=y;}}
  if(bi<0)return {distance:Infinity};const t=(bi+bu)/128;return {x:bx,y:by,t,p:entry+(exit-entry)*t,distance:bd,shortcut:true};}
 `},
 ],
 '16b-desk-drift-rules.js':[
  {id:'loose objects at rest',start:'for(const o of mobiles){const old={x:o.x,y:o.y};',end:'o.x+=o.vx*dt;o.y+=o.vy*dt;o.a+=o.spin*dt;',print:'969e9ab0e601',body:`for(const o of mobiles){if(o.vx===0&&o.vy===0&&o.spin===0){o.vx=0;o.vy=0;o.spin=0;continue;}const old={x:o.x,y:o.y};`},
 ],
 '70-regole-3d.js':[
  {id:'oil ahead',start:'if (e < meglio) { meglio = e; d = k; l = lato(o, f); }',end:'\n    }\n    const r = (o.r || 31)',print:'b5a205e31f88',body:`if (e < meglio) { meglio = e; d = k; }`},
  {id:'oil ahead, side',start:'\n    const r = (o.r || 31) + largo * (olio ? .75 : 1) + 7;',end:'\n    if (Math.abs(l) > M + r',print:'48481e959c7b',body:`\n    if (d !== null) l = lato(o, p + d / lungo);\n    const r = (o.r || 31) + largo * (olio ? .75 : 1) + 7;`},
 ],
 '29b-sofa-loop-rules.js':[
  {id:'sofa road',start:'function roadNear(q,p,window=.026){',end:'function shortcutPoint(t){',print:'6af1dfae9056',body:`const segments=(list,closed)=>Array.from({length:closed?list.length:list.length-1},(_,i)=>{const a=list[i],b=list[(i+1)%list.length],dx=b.x-a.x,dy=b.y-a.y;return {x:a.x,y:a.y,dx,dy,len:dx*dx+dy*dy||1,a:Math.atan2(dy,dx)};}),roadSeg=segments(P,true),branchSeg=segments(branch,false);
function roadNear(q,p,window=.026){const X=q.x,Y=q.y,mid=Math.floor(wrap(p)*N),span=Math.ceil(window*N);let bd=Infinity,bi=-1,bu=0,bx=0,by=0;for(let j=mid-span;j<=mid+span;j++){const i=(j%N+N)%N,s=roadSeg[i],u=clamp(((X-s.x)*s.dx+(Y-s.y)*s.dy)/s.len,0,1),x=s.x+u*s.dx,y=s.y+u*s.dy,d=Math.hypot(X-x,Y-y);if(d<bd){bd=d;bi=i;bu=u;bx=x;by=y;}}if(bi<0)return {distance:Infinity};const a=P[bi],b=P[(bi+1)%N];return {x:bx,y:by,u:bu,distance:bd,a:roadSeg[bi].a,p:wrap((bi+bu)/N),halfWidth:a.halfWidth+(b.halfWidth-a.halfWidth)*bu,z:a.z+(b.z-a.z)*bu};}
function branchNear(q){const X=q.x,Y=q.y;let bd=Infinity,bi=-1,bu=0,bx=0,by=0;for(let i=0;i<branchSeg.length;i++){const s=branchSeg[i],u=clamp(((X-s.x)*s.dx+(Y-s.y)*s.dy)/s.len,0,1),x=s.x+u*s.dx,y=s.y+u*s.dy,d=Math.hypot(X-x,Y-y);if(d<bd){bd=d;bi=i;bu=u;bx=x;by=y;}}return bi<0?{distance:Infinity}:{x:bx,y:by,u:bu,distance:bd,a:branchSeg[bi].a,t:(cumulative[bi]+bu*(cumulative[bi+1]-cumulative[bi]))/L,i:bi};}
`},
 ],
 '30b-season-rules.js':[
  {id:'season road',start:'function roadNear(q,p,window=.021){',end:'return best;}',print:'a76ca95c1917',body:`function roadNear(q,p,window=.021){const X=q.x,Y=q.y,i0=Math.floor(wrap(p)*N),span=Math.ceil(window*N);let bd=Infinity,bi=-1,bu=0,bx=0,by=0;for(let j=i0-span;j<=i0+span;j++){const i=(j%N+N)%N,z=roadSegments[i],u=clamp(((X-z.x)*z.dx+(Y-z.y)*z.dy)/z.len,0,1),x=z.x+z.dx*u,y=z.y+z.dy*u,d=Math.hypot(X-x,Y-y);if(d<bd){bd=d;bi=i;bu=u;bx=x;by=y;}}
 const best=bi<0?{distance:Infinity}:{x:bx,y:by,u:bu,distance:bd,a:roadSegments[bi].a,p:wrap((bi+bu)/N),halfWidth:w,z:0};`},
  {id:'season shortcut',start:'function near(q){let best={distance:Infinity};for(let i=0;i<samples.length-1;i++){',end:'return best;}',print:'08efd9182b5c',body:`let nearSeg=null;function near(q){nearSeg??=samples.slice(0,-1).map((a,i)=>{const b=samples[i+1],dx=b.x-a.x,dy=b.y-a.y;return {x:a.x,y:a.y,dx,dy,len:dx*dx+dy*dy||1,a:Math.atan2(dy,dx)};});const X=q.x,Y=q.y;let bd=Infinity,bi=-1,bu=0,bx=0,by=0;for(let i=0;i<nearSeg.length;i++){const s=nearSeg[i],u=clamp(((X-s.x)*s.dx+(Y-s.y)*s.dy)/s.len,0,1),x=s.x+s.dx*u,y=s.y+s.dy*u,d=Math.hypot(X-x,Y-y);if(d<bd){bd=d;bi=i;bu=u;bx=x;by=y;}}
  const best=bi<0?{distance:Infinity}:{x:bx,y:by,u:bu,distance:bd,a:nearSeg[bi].a,t:(cum[bi]+bu*(cum[bi+1]-cum[bi]))/length};`},
 ],
};
const TAIL={'06-game-legacy.js':['return Base.nearestCourse(p,breakfastPoints);','return Base.nearestCourse(p,breakfastPoints);};']};
function lean(name,text){
 let s=text;try{s=quicker(name,text);}catch(_){lost.add(name+' (RC12)');}
 for(const x of LEAN[name]||[]){
  // The garden keeps its first and its second track in the same file, each with its own copy: every copy with exactly this text is replaced.
  const key=name+' '+x.id,other=[];let from=0,out='',found=0;
  for(let at=s.indexOf(x.start);at>=0;at=s.indexOf(x.start,from)){
   const stop=s.indexOf(x.end,at+x.start.length);if(stop<0)break;
   const old=s.slice(at,stop);if(print(old)!==x.print){other.push(print(old));out+=s.slice(from,stop);from=stop;continue;}
   out+=s.slice(from,at)+x.body;from=stop;found++;
  }
  if(found!==(x.copies||1)){lost.add(key+' '+other.join(','));continue;}
  s=out+s.slice(from);done.add(key);
  if(TAIL[name]&&x===LEAN[name][0]){const [a,b]=TAIL[name];if(s.split(a).length===2)s=s.replace(a,()=>b);}
 }
 return s;
}
module.exports=Object.assign(lean,{done,lost,print,passages:LEAN});
