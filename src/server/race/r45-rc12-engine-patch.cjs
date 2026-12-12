'use strict';
// Pure arithmetic/cache optimizations to the authoritative VM. The original
// verified modules stay identical to both clients. Exact replay parity is a gate.
module.exports=function patch(name,s){
 const rep=(a,b)=>{if(s.split(a).length!==2)throw Error('RC12 engine adapter mismatch: '+a.slice(0,100));s=s.replace(a,b);};
 if(name==='30b-season-rules.js'){
  rep('const row=cleanProp(o);if(base){const init=cleanBaseProps.get(o.id);for(const k of Object.keys(row))if(k!==\'id\'&&row[k]===init[k])delete row[k];if(Object.keys(row).length===1)continue;}changes.push(row);', `const row=base?{}:cleanProp(o);if(base){const init=cleanBaseProps.get(o.id);let count=0;for(const k of netKeys){if(k!=='id'&&o[k]===base[k])continue;const v=wireValue(o[k]);if(v===undefined||k!=='id'&&v===init[k])continue;row[k]=v;count++;}if(count===1)continue;}changes.push(row);`);
  rep('function roadNear(q,p,window=.021){let best={distance:Infinity};const i0=Math.floor(wrap(p)*N),span=Math.ceil(window*N);for(let j=i0-span;j<=i0+span;j++){const i=(j%N+N)%N,n=project(q,P[i],P[(i+1)%N]);if(n.distance<best.distance)best={...n,p:wrap((i+n.u)/N),halfWidth:w,z:0};}return best;}', `const roadSegments=P.map((a,i)=>{const b=P[(i+1)%N],dx=b.x-a.x,dy=b.y-a.y;return {x:a.x,y:a.y,dx,dy,len:dx*dx+dy*dy||1,a:Math.atan2(dy,dx)};});
 function roadNear(q,p,window=.021){let best={distance:Infinity};const i0=Math.floor(wrap(p)*N),span=Math.ceil(window*N);for(let j=i0-span;j<=i0+span;j++){const i=(j%N+N)%N,z=roadSegments[i],u=clamp(((q.x-z.x)*z.dx+(q.y-z.y)*z.dy)/z.len,0,1),x=z.x+z.dx*u,y=z.y+z.dy*u,distance=Math.hypot(q.x-x,q.y-y);if(distance<best.distance)best={x,y,u,distance,a:z.a,p:wrap((i+u)/N),halfWidth:w,z:0};}return best;}`);
 }
 if(name==='01-core.js'){
  rep('function nearestCourse(point,waypoints){\n    const main=nearestTrack(point,waypoints),branch=shortcutNearest(point);', `const shortcutBounds=shortcutSamples.reduce((b,p)=>({minX:Math.min(b.minX,p.x),minY:Math.min(b.minY,p.y),maxX:Math.max(b.maxX,p.x),maxY:Math.max(b.maxY,p.y)}),{minX:Infinity,minY:Infinity,maxX:-Infinity,maxY:-Infinity});
  function nearestCourse(point,waypoints){
    const main=nearestTrack(point,waypoints),dx=Math.max(shortcutBounds.minX-point.x,0,point.x-shortcutBounds.maxX),dy=Math.max(shortcutBounds.minY-point.y,0,point.y-shortcutBounds.maxY),limit=breakfastBridge.half+1e-7;
    if(dx*dx+dy*dy>limit*limit)return {...main,shortcut:false};
    const branch=shortcutNearest(point);`);
  // Use exact bounds and original ascending order. Skip only entire blocks
  // that cannot beat the current best, with a conservative squared margin.
  rep('const n=waypoints.length;let blocks=segmentBlocks.get(waypoints);', 'const n=waypoints.length,geometry=rc12WindowGeometry(waypoints);let blocks=geometry.blocks;');
  rep('const a=waypoints[i],b=waypoints[(i+1)%n],dx=b.x-a.x,dy=b.y-a.y,len=dx*dx+dy*dy||1;\n    const t=clamp(((point.x-a.x)*dx+(point.y-a.y)*dy)/len,0,1);', 'const {a,dx,dy,len}=geometry.segments[i];\n    const t=clamp(((point.x-a.x)*dx+(point.y-a.y)*dy)/len,0,1);');
  rep('function nearestTrackWindow(point,waypoints,anchor,window=.06){',`const rc12Windows=new WeakMap();
  function rc12WindowGeometry(waypoints){let g=rc12Windows.get(waypoints);if(g)return g;const n=waypoints.length,segments=[],blocks=[];for(let i=0;i<n;i++){const a=waypoints[i],b=waypoints[(i+1)%n],dx=b.x-a.x,dy=b.y-a.y;segments.push({a,dx,dy,len:dx*dx+dy*dy||1,phase:(i+.5)/n});}for(let i=0;i<n;i+=16){let minX=Infinity,minY=Infinity,maxX=-Infinity,maxY=-Infinity;for(let j=i;j<=Math.min(n,i+16);j++){const a=waypoints[j%n];minX=Math.min(minX,a.x);minY=Math.min(minY,a.y);maxX=Math.max(maxX,a.x);maxY=Math.max(maxY,a.y);}blocks.push({minX,minY,maxX,maxY});}g={segments,blocks};rc12Windows.set(waypoints,g);return g;}
  function nearestTrackWindow(point,waypoints,anchor,window=.06){`);
  rep('for(let r=0;r<ranges.length;r+=2)for(let i=ranges[r];i<=ranges[r+1];i++){\n      const pa=(i+.5)/n;if(phaseGap(pa,anchor)>window)continue;\n      const a=waypoints[i],b=waypoints[(i+1)%n],dx=b.x-a.x,dy=b.y-a.y,len=dx*dx+dy*dy||1;',`const geo=rc12WindowGeometry(waypoints);
    for(let r=0;r<ranges.length;r+=2)for(let i=ranges[r];i<=ranges[r+1];i++){
      if(i%16===0&&i+15<=ranges[r+1]){const q=geo.blocks[i/16],dx=Math.max(q.minX-point.x,0,point.x-q.maxX),dy=Math.max(q.minY-point.y,0,point.y-q.maxY);if(dx*dx+dy*dy>best.distance*best.distance+1e-6){i+=15;continue;}}
      const seg=geo.segments[i];if(phaseGap(seg.phase,anchor)>window)continue;
      const {a,dx,dy,len}=seg;`);
 }
 return s;
};
