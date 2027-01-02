/* Tiny Track Rivals — Fase 7: logica di gara estratta senza alterare gli algoritmi.
 * Script classico: dipendenze iniettate dalla closure del legacy, nessuno stato globale di gara duplicato. */
(()=>{'use strict';
// Full-roster rotation for offline grids; online indices remain unchanged.
function offlineOpponents(count,player,slots,cursor=0){
 if(count<1||slots<=0)return [];
 const pool=Array.from({length:count},(_,i)=>(count-1+cursor+i)%count).filter(i=>i!==player);
 if(!pool.length)return Array(slots).fill(player);
 return Array.from({length:slots},(_,i)=>pool[i%pool.length]);
}
// The cars that left the garage (R39) are not on the grid any more.
function offlineOpponentsForTrack(profiles,player,slots,cursor,mode,track,bossEvent){
 const out=window.TTRCore?.retiredCars||[],all=offlineOpponents(profiles.length,player,profiles.length-1,cursor).filter(i=>!out.includes(profiles[i].id));
 if(mode==='career'&&bossEvent===false)return all.filter(i=>profiles[i].id!=='neon').slice(0,slots);
 const pool=slots<1?[]:all.length?Array.from({length:slots},(_,i)=>all[i%all.length]):Array(slots).fill(player);if(mode!=='career'||track!=='lab-finale'||!pool.length)return pool;
 const boss=profiles.findIndex(p=>p.id==='neon');if(boss<0)return pool;
 const at=pool.indexOf(boss);if(at>=0){[pool[0],pool[at]]=[pool[at],pool[0]];}else pool[0]=boss;return pool;
}
function startingSlots(num,random=Math.random){const slots=Array.from({length:num},(_,i)=>i);for(let i=num-1;i>0;i--){const j=Math.min(i,Math.floor(random()*(i+1)));[slots[i],slots[j]]=[slots[j],slots[i]];}return slots;}
function duplicateArtPlan(ids){
 const seen=new Map(),offset={scatto:0,tuono:1,polvere:1,lampo:2};
 return ids.map(id=>{const n=seen.get(id)||0;seen.set(id,n+1);const v=n%8;return v>=4?id+'_color'+v:v?id+'_color'+((v-1+(offset[id]||0))%3+1):id;});
}
// R10 grid revision: a truly rectangular, compact 2-column staging area.
// All visible envelopes are rounded up from the existing aligned 3D meshes.
// School bus entries are catalogue estimates only, not a playable profile or hitbox.
const GRID_VISUAL=Object.freeze(Object.fromEntries(Object.entries({"scatto":[45,30],"tuono":[50,31],"polvere":[45,36],"turbovan":[51,33],"aero":[49,32],"enduro":[49,32],"brezza":[46,31],"volt":[50,33],"roccia":[50,32],"martello":[53,32],"lampo":[47,31],"titan":[47,32],"hotflash":[45,28],"metrocab":[50,32],"interceptor":[53,33],"retrosprint":[46,31],"apex":[48,34],"tempesta":[47,31],"neon":[48,33],"behemoth":[63,48],"future-campanella":[68,36],"campanella":[68,36],"cava":[62,45]}).map(([id,d])=>[id,Object.freeze(d)])));
function gridCorners(p,length,width){const co=Math.cos(p.a),si=Math.sin(p.a),out=[];for(const f of [-length/2,length/2])for(const w of [-width/2,width/2])out.push({x:p.x+co*f-si*w,y:p.y+si*f+co*w,p:p.p});return out;}
function separatedGridBoxes(a,b,length,width,padding=8){
 const axes=[a.a,a.a+Math.PI/2,b.a,b.a+Math.PI/2],dx=b.x-a.x,dy=b.y-a.y;
 const r=(p,axis)=>(length+padding)/2*Math.abs(Math.cos(axis-p.a))+(width+padding)/2*Math.abs(Math.sin(axis-p.a));
 return axes.some(axis=>Math.abs(dx*Math.cos(axis)+dy*Math.sin(axis))>=r(a,axis)+r(b,axis));
}
const gridMod=p=>((p%1)+1)%1;
const gridPhaseGap=(a,b)=>((a-b+1.5)%1)-.5;
const gridAngleGap=(a,b)=>Math.abs(Math.atan2(Math.sin(a-b),Math.cos(a-b)));
function fairGrid({anchor=0,count,offset=65,trackPoint,tangent,trackLength,cars=[],safe=()=>true,projectPhase,angleLimit=.21,skewLimit=5}){
 if(!Number.isInteger(count)||count<2||count>8||!Number.isFinite(trackLength)||trackLength<=0||typeof projectPhase!=='function')return null;
 const size=c=>GRID_VISUAL[c.profile?.id]||[68,48];
 const length=Math.max(cars.length?45:68,...cars.map(c=>Math.max(size(c)[0],c.length||0,c.profile?.gridFootprint?.length||0)));
 const width=Math.max(cars.length?30:48,...cars.map(c=>Math.max(size(c)[1],c.width||0,c.profile?.gridFootprint?.width||0)));
 // One cell size for every lane and row. Choice of car cannot alter its assigned slot.
 const rowPitch=Math.max(80,Math.ceil(length+12)),lanePitch=Math.max(58,Math.ceil(width+12)),rows=Math.ceil(count/2),mid=(rows-1)/2;
 const phases=Array.from({length:rows},(_,i)=>gridMod(anchor-(offset+i*rowPitch)/trackLength)),ref=phases.map(trackPoint);
 const center={x:ref.reduce((s,p)=>s+p.x,0)/rows,y:ref.reduce((s,p)=>s+p.y,0)/rows};
 const fit=ref.reduce((s,p,i)=>({x:s.x+(mid-i)*p.x,y:s.y+(mid-i)*p.y}),{x:0,y:0});
 const heading=rows===1?tangent(phases[0]):Math.atan2(fit.y,fit.x);
 // Prefer the best-fit line through the entire grid, rather than the tangent of the finish line.
 const headings=[heading,tangent(gridMod(anchor-(offset+mid*rowPitch)/trackLength)),heading+.07,heading-.07,heading+.14,heading-.14];
 let best=null,score=Infinity;
 for(const a of headings){
  if(gridAngleGap(a,tangent(phases[Math.floor(mid)]))>angleLimit*1.5)continue;
  const co=Math.cos(a),si=Math.sin(a);
  for(const shift of [0,-5,5,-10,10,-16,16]){
   const grid=[],projs=[];let maxError=0,maxSkew=0,ok=true;
   for(let row=0;row<rows;row++){
    const back=(mid-row)*rowPitch,q={x:center.x+co*back-si*shift,y:center.y+si*back+co*shift};
    const p=projectPhase(q,phases[row]);
    if(!Number.isFinite(p)||Math.abs(gridPhaseGap(p,phases[row]))*trackLength>25){ok=false;break;}
    projs.push(p);
    for(let i=0;i<2&&row*2+i<count;i++){
     const side=i===0?-lanePitch/2:lanePitch/2,pt={x:q.x-si*side,y:q.y+co*side,a,p,rowDistance:row*rowPitch,slot:row*2+i};
     const own=projectPhase(pt,p),err=gridAngleGap(a,tangent(own)),skew=Math.abs(gridPhaseGap(own,p))*trackLength;
     if(!Number.isFinite(own)||err>angleLimit||skew>skewLimit){ok=false;break;}
     maxError=Math.max(maxError,err);maxSkew=Math.max(maxSkew,skew);grid.push(pt);
    }
    if(!ok)break;
   }
   if(!ok||grid.length!==count)continue;
   if(!projs.slice(1).every((p,i)=>{const d=gridPhaseGap(projs[i],p)*trackLength;return d>=rowPitch-18&&d<=rowPitch+18;}))continue;
   if(!grid.every((a,i)=>grid.slice(i+1).every(b=>separatedGridBoxes(a,b,length,width))))continue;
   if(!safe(grid,{length,width,rowPitch,lanePitch}))continue;
   const quality=maxError*25+maxSkew*.5+Math.abs(shift)*.05;
   if(quality<score){score=quality;best={phase:anchor,offset,grid,rowPitch,lanePitch,gridEnvelope:{length,width},straight:true,maxHeadingError:maxError,maxLaneSkew:maxSkew};}
  }
 }
 return best;
}
// On a curve preserve the same route phase for the two slots of every row.
// Choose a common, bounded row offset and compact row step to reduce inner-lane compression.
// Beam search is only run once at a start, never in the simulation's frame loop.
function curvedGrid({anchor=0,count,offset=65,trackPoint,tangent,trackLength,cars=[],safe=()=>true,projectPhase}){
 if(count<2||count>8||!Number.isFinite(trackLength)||trackLength<=0)return null;
 const size=c=>GRID_VISUAL[c.profile?.id]||[68,48];
 const length=Math.max(cars.length?45:68,...cars.map(c=>Math.max(size(c)[0],c.length||0,c.profile?.gridFootprint?.length||0)));
 const width=Math.max(cars.length?30:48,...cars.map(c=>Math.max(size(c)[1],c.width||0,c.profile?.gridFootprint?.width||0)));
 const target=Math.max(80,Math.ceil(length+12)),lanePitch=Math.max(58,Math.ceil(width+12)),rows=Math.ceil(count/2),cache=new Map();
 const env={length,width,rowPitch:target,lanePitch},shifts=[0,-8,8,-16,16,-22,22];
 const minStep=Math.max(72,Math.ceil(length+8)),steps=Array.from(new Set([minStep,...Array.from({length:16},(_,i)=>minStep+4*i),target])).sort((a,b)=>a-b);
 function rowAt(back,shift,row){
  const key=back+':'+shift+':'+row;if(cache.has(key))return cache.get(key);
  const p=gridMod(anchor-back/trackLength),q=trackPoint(p),a=tangent(p),co=Math.cos(a),si=Math.sin(a);
  const cells=[];let skew=0;
  for(let lane=0;lane<2&&row*2+lane<count;lane++){
   const side=shift+(lane===0?-lanePitch/2:lanePitch/2),pt={x:q.x-si*side,y:q.y+co*side,a,p,rowDistance:back-offset,slot:row*2+lane};
   const own=projectPhase(pt,p),err=Math.abs(gridPhaseGap(own,p))*trackLength;
   if(!Number.isFinite(own)||err>10){cache.set(key,null);return null;}
   skew=Math.max(skew,err);cells.push(pt);
  }
  const ok=safe(cells,env),v=ok?{cells,skew,back,shift}:null;cache.set(key,v);return v;
 }
 let states=shifts.map(shift=>rowAt(offset,shift,0)).filter(Boolean).map(r=>({grid:r.cells,last:r,score:Math.abs(r.shift)*.18,steps:[],gaps:[],maxSkew:r.skew}));
 for(let row=1;row<rows;row++){
  const next=[];
  for(const s of states)for(const step of steps)for(const shift of shifts){
   if(Math.abs(shift-s.last.shift)>16)continue;
   const r=rowAt(s.last.back+step,shift,row);if(!r)continue;
   if(!r.cells.every(b=>s.grid.every(a=>separatedGridBoxes(a,b,length,width))))continue;
   const ds=r.cells.map((b,i)=>Math.hypot(b.x-s.last.cells[i].x,b.y-s.last.cells[i].y));
   const mean=ds.reduce((a,b)=>a+b,0)/ds.length,spread=ds.length===2?Math.abs(ds[0]-ds[1]):0;
   // Actual bumper clearance and reducing rear-row displacement outrank an exact chord
   // on a bend. A common shift cannot change the car order or one lane's route phase.
   const cost=.72*step+Math.abs(mean-target)*.8+spread*.65+Math.abs(shift)*.07+Math.abs(shift-s.last.shift)*.2;
   next.push({grid:s.grid.concat(r.cells),last:r,score:s.score+cost,steps:s.steps.concat(step),gaps:s.gaps.concat([ds]),maxSkew:Math.max(s.maxSkew,r.skew)});
  }
  next.sort((a,b)=>a.score-b.score||a.last.back-b.last.back||Math.abs(a.last.shift)-Math.abs(b.last.shift));
  // Deduplicate equivalent end positions so each retained state is useful.
  const seen=new Set();states=next.filter(x=>{const k=x.last.back+':'+x.last.shift;if(seen.has(k))return false;seen.add(k);return true;}).slice(0,8);
  if(!states.length)return null;
 }
 const s=states[0];if(!s||s.grid.length!==count||!safe(s.grid,env))return null;
 return {phase:anchor,offset,grid:s.grid,rowPitch:target,lanePitch,gridEnvelope:{length,width},straight:false,rowSteps:s.steps,laneGaps:s.gaps,maxHeadingError:0,maxLaneSkew:s.maxSkew,rearDistance:s.last.back-offset};
}
// Tighter two-column staging on pronounced bends. Same route phase per pair, one
// common lane spacing, aligned heading and the original eight-unit envelope clearance.
function refinedGrid({anchor=0,count,offset=65,trackPoint,tangent,trackLength,cars=[],safe=()=>true,projectPhase}){
 if(count<6||count>8||!Number.isFinite(trackLength)||trackLength<=0)return null;
 const size=c=>GRID_VISUAL[c.profile?.id]||[68,48];
 const length=Math.max(45,...cars.map(c=>Math.max(size(c)[0],c.length||0,c.profile?.gridFootprint?.length||0)));
 const width=Math.max(30,...cars.map(c=>Math.max(size(c)[1],c.width||0,c.profile?.gridFootprint?.width||0)));
 const rowPitch=Math.max(80,Math.ceil(length+12)),lanePitch=Math.max(58,Math.ceil(width+12)),rows=Math.ceil(count/2),cache=new Map();
 const env={length,width,rowPitch,lanePitch},shifts=[0,-6,6,-12,12,-18,18,-24,24,-30,30],tilts=[0];
 const min=Math.max(72,Math.ceil(length+8)),steps=Array.from({length:11},(_,i)=>min+i*4);
 function rowAt(back,shift,row,tilt){
  const k=[back,shift,row,tilt].join(':');if(cache.has(k))return cache.get(k);
  const p=gridMod(anchor-back/trackLength),q=trackPoint(p),a=tangent(p),cs=[];
  let skew=0;for(let i=0;i<2&&row*2+i<count;i++){
   const side=shift+(i===0?-lanePitch/2:lanePitch/2),pt={x:q.x-Math.sin(a)*side,y:q.y+Math.cos(a)*side,a:a+tilt,p,rowDistance:back-offset,slot:row*2+i};
   const own=projectPhase(pt,p),err=Math.abs(gridPhaseGap(own,p))*trackLength;
   if(!Number.isFinite(own)||err>10){cache.set(k,null);return null;}skew=Math.max(skew,err);cs.push(pt);
  }
  const v=safe(cs,env)?{cs,back,shift,tilt,skew}:null;cache.set(k,v);return v;
 }
 let states=[];for(const shift of shifts)for(const tilt of tilts){const r=rowAt(offset,shift,0,tilt);if(r)states.push({grid:r.cs,last:r,gaps:[],steps:[],skew:r.skew,score:Math.abs(shift)*.1+Math.abs(tilt)*4});}
 for(let i=1;i<rows;i++){
  const next=[];for(const prev of states)for(const step of steps)for(const shift of shifts)for(const tilt of tilts){
   if(Math.abs(shift-prev.last.shift)>18)continue;const r=rowAt(prev.last.back+step,shift,i,tilt);
   if(!r||!r.cs.every(b=>prev.grid.every(a=>separatedGridBoxes(a,b,length,width,8))))continue;
   const ds=r.cs.map((b,j)=>Math.hypot(b.x-prev.last.cs[j].x,b.y-prev.last.cs[j].y)),worst=Math.max(...prev.gaps.flat(),0),newWorst=Math.max(worst,...ds);
   next.push({grid:prev.grid.concat(r.cs),last:r,gaps:prev.gaps.concat([ds]),steps:prev.steps.concat(step),skew:Math.max(prev.skew,r.skew),score:prev.score+2.2*(newWorst-worst)+.8*step+1.5*Math.max(0,step-80)+Math.abs(ds[0]-(ds[1]??ds[0]))*.5+Math.abs(shift)*.1+Math.abs(tilt)*6});
  }
  next.sort((a,b)=>a.score-b.score);const seen=new Set();states=next.filter(x=>{const k=x.last.back+':'+x.last.shift+':'+x.last.tilt;if(seen.has(k))return false;seen.add(k);return true;}).slice(0,24);
  if(!states.length)return null;
 }
 const s=states[0];if(!s||s.grid.length!==count||!safe(s.grid,env))return null;
 return {phase:anchor,offset,grid:s.grid,rowPitch,lanePitch,gridEnvelope:{length,width},clearance:8,straight:false,rowSteps:s.steps,laneGaps:s.gaps,maxHeadingError:Math.max(...s.grid.map(c=>gridAngleGap(c.a,tangent(c.p)))),maxLaneSkew:s.skew,rearDistance:s.last.back-offset};
}
// Two continuous offset trajectories, both measured by the same lane arc length.
// No independent car rotations or sideways corrections. Reject folded inside offsets,
// backward headings, unsafe road/prop/jump envelopes or excessive row stagger.
function laneArcGrid({anchor=0,count,offset=65,trackPoint,tangent,trackLength,cars=[],safe=()=>true,projectPhase,minLane=0}){
 if(count<2||count>8||!Number.isFinite(trackLength)||trackLength<=0)return null;
 const size=c=>GRID_VISUAL[c.profile?.id]||[68,48];
 const length=Math.max(45,...cars.map(c=>Math.max(size(c)[0],c.length||0,c.profile?.gridFootprint?.length||0)));
 const width=Math.max(30,...cars.map(c=>Math.max(size(c)[1],c.width||0,c.profile?.gridFootprint?.width||0)));
 const lanePitch=Math.max(58,Math.ceil(width+12),minLane),rows=Math.ceil(count/2),startPitch=Math.max(80,Math.ceil(length+12));
 const limit=Math.min(38,Math.max(26,length*.60)),shifts=[0,-8,8,-16,16,-24,24];
 // The normal comes from a short centered chord so it remains continuous at vertices.
 const centerCache=new Map();
 function center(back){
  if(centerCache.has(back))return centerCache.get(back);
  const p=gridMod(anchor-back/trackLength),q=trackPoint(p),a=trackPoint(gridMod(p-24/trackLength)),b=trackPoint(gridMod(p+24/trackLength)),aa=trackPoint(gridMod(p-12/trackLength)),bb=trackPoint(gridMod(p+12/trackLength));
  const heading=Math.atan2(b.y-a.y,b.x-a.x),v={p,x:(a.x+2*aa.x+4*q.x+2*bb.x+b.x)/10,y:(a.y+2*aa.y+4*q.y+2*bb.y+b.y)/10,a:heading};centerCache.set(back,v);return v;
 }
 function point(back,side){
  const q=center(back);return {p:q.p,x:q.x-Math.sin(q.a)*side,y:q.y+Math.cos(q.a)*side};
 }
 function lane(side){
  const samples=[];let s=0;
  for(let d=-8;d<=rows*144+160;d+=2){
   const back=offset+d,q=point(back,side),ahead=point(back-6,side),behind=point(back+6,side);
   const a=Math.atan2(ahead.y-behind.y,ahead.x-behind.x),err=gridAngleGap(a,center(back).a);
   const old=samples.at(-1);if(old&&d>0)s+=Math.hypot(q.x-old.x,q.y-old.y);
   samples.push({...q,back,d,s,a,err});
  }
  return samples;
 }
 function get(samples,distance,slot){
  let j=samples.findIndex(q=>q.d>=0&&q.s>=distance);if(j<0)return null;
  const b=samples[j],a=samples[Math.max(0,j-1)],f=b.s>a.s?(distance-a.s)/(b.s-a.s):0,back=distance===0?offset:a.back+(b.back-a.back)*f;
  const side=samples.side,q=point(back,side),ahead=point(back-8,side),behind=point(back+8,side),heading=Math.atan2(ahead.y-behind.y,ahead.x-behind.x),err=gridAngleGap(heading,center(back).a);
  const trackHeadingError=gridAngleGap(heading,tangent(q.p));
  if(!Number.isFinite(err)||err>.50||trackHeadingError>.65)return null;
  const proj=projectPhase(q,q.p),skew=Math.abs(gridPhaseGap(proj,q.p))*trackLength;
  if(!Number.isFinite(proj)||skew>9)return null;
  return {...q,a:heading,slot,rowDistance:distance,back,headingError:Math.max(err,trackHeadingError),projectionError:skew};
 }
 let best=null,quality=Infinity;
 const minimum=Math.max(72,Math.ceil(length+8)),steps=Array.from({length:17},(_,i)=>minimum+4*i);
 for(const shift of shifts){
  const lanes=[lane(shift-lanePitch/2),lane(shift+lanePitch/2)];lanes[0].side=shift-lanePitch/2;lanes[1].side=shift+lanePitch/2;
  const poseCache=new Map();const pose=(j,dist,slot)=>{const k=j+':'+dist+':'+slot;if(poseCache.has(k))return poseCache.get(k);const q=get(lanes[j],dist,slot),v=q&&safe([q],{length,width,rowPitch:startPitch,lanePitch})?q:null;poseCache.set(k,v);return v;};
  const firstPair=lanes.slice(0,Math.min(2,count)).map((l,i)=>pose(i,0,i));
  if(firstPair.some(x=>!x)||firstPair.length===2&&!separatedGridBoxes(firstPair[0],firstPair[1],length,width,8)||!safe(firstPair,{length,width,rowPitch:startPitch,lanePitch}))continue;
  let states=[{grid:firstPair,laneD:[0,0],rowSteps:[],arcSteps:[],rowStaggers:[0],laneGaps:[],score:0,back:offset}];
  for(let row=1;row<rows;row++){
   const next=[];for(const state of states){
    const choices=[];for(let j=0;j<2&&row*2+j<count;j++){
     const list=[];for(const d of steps){const dist=state.laneD[j]+d,q=pose(j,dist,row*2+j);if(!q)continue;
      if(lanes[j].some(s=>s.back>=state.grid[state.grid.length-2+j].back&&s.back<=q.back&&s.err>.80))continue;
      if(!state.grid.slice(-2).every(a=>q.back>a.back+10)||!state.grid.every(a=>separatedGridBoxes(a,q,length,width,8)))continue;
      list.push({q,d,dist});}choices.push(list);
    }
    for(const a of choices[0])for(const b of (choices[1]??[null])){
     const pair=b?[a.q,b.q]:[a.q],skew=b?Math.abs(a.q.back-b.q.back):0;
     if(skew>limit||b&&!separatedGridBoxes(a.q,b.q,length,width,8))continue;
     const arcSteps=b?[a.d,b.d]:[a.d],mean=arcSteps.reduce((x,y)=>x+y,0)/arcSteps.length,prior=state.rowSteps.reduce((x,y)=>x+y,0);
     const placed=pair.map(q=>({...q,rowDistance:prior+mean}));
     const gaps=pair.map((q,j)=>Math.hypot(q.x-state.grid[state.grid.length-2+j].x,q.y-state.grid[state.grid.length-2+j].y)),diff=b?Math.abs(a.d-b.d):0;
     // Keep the lane distances equal whenever possible, but permit additional distance
     // around a tight bend rather than rotating a vehicle off its trajectory.
     const cost=state.score+mean*.6+diff*4.0+Math.abs(mean-startPitch)*.7+skew*.22;
     next.push({grid:state.grid.concat(placed),laneD:[a.dist,b?.dist??state.laneD[1]],rowSteps:state.rowSteps.concat(mean),arcSteps:state.arcSteps.concat([arcSteps]),rowStaggers:state.rowStaggers.concat(skew),laneGaps:state.laneGaps.concat([gaps]),score:cost,back:Math.max(...pair.map(q=>q.back))});
    }
   }
   next.sort((a,b)=>a.score-b.score);const seen=new Set();states=next.filter(x=>{const k=x.laneD.join(':');if(seen.has(k))return false;seen.add(k);return true;}).slice(0,24);if(!states.length)break;
  }
  for(const z of states){
   const grid=z.grid;if(grid.length!==count||!safe(grid,{length,width,rowPitch:startPitch,lanePitch}))continue;
   const maxRowStagger=Math.max(...z.rowStaggers),rearDistance=Math.max(...grid.map(q=>q.back))-offset,maxHeadingError=Math.max(...grid.map(q=>q.headingError)),maxLaneSkew=Math.max(...grid.map(q=>q.projectionError));
   const score=z.score+rearDistance*.6+Math.abs(shift)*.6+maxHeadingError*8;
   if(score<quality){quality=score;best={phase:anchor,offset,grid,rowPitch:startPitch,lanePitch,gridEnvelope:{length,width},clearance:8,straight:z.arcSteps.flat().every(d=>Math.abs(d-startPitch)<.05)&&z.laneGaps.flat().every(d=>Math.abs(d-startPitch)<.05)&&maxRowStagger<.05&&maxHeadingError<.01,rowSteps:z.rowSteps,laneGaps:z.laneGaps,maxHeadingError,maxLaneSkew,rearDistance,maxRowStagger,rowStaggers:z.rowStaggers,laneArcPitch:null,laneArcSteps:z.arcSteps,strategy:'lane-arc',score};}
  }
 }
 // `minLane`: a map with a wide road asks for more room between the two files; where it does not fit, the usual one
 return best||(minLane?laneArcGrid({...arguments[0],minLane:0}):null);
}
window.TTRRaceGrid=Object.freeze({GRID_VISUAL,gridCorners,separatedGridBoxes,fairGrid,curvedGrid,refinedGrid,laneArcGrid,offlineOpponents,offlineOpponentsForTrack,startingSlots,duplicateArtPlan,create(deps){
  const {profiles,ttrCalibratedProfile,trackPoint,tangent,mod,getRace}=deps;

const duplicateColourSchemes={
 scatto:['#9544eb','#3cb8ad','#dfad5a'],
 tuono:['#ad62e3','#e89b50','#4bbb91'],
 polvere:['#b759d9','#3bbba9','#de597f'],
 lampo:['#e29a46','#9068df','#e65b88'],
 aero:['#33a7ce','#f5d760','#bd7adb'],
 enduro:['#9951d6','#3cbdad','#e5a14e'],
 brezza:['#eb9254','#9d6be0','#70bf63'],
 volt:['#e8433e','#e5bb35','#4b6cd1'],
 neon:['#36b5ce','#ce9436','#36ce7d'],
 roccia:['#254770','#7b3c2a','#cdcfd1'],martello:['#264e87','#d38b1f','#3f4a43'],turbovan:['#2972b3','#c32e36','#dbddd5'],titan:['#775f37','#304d6f','#b7b9b3'],
 hotflash:["#2b62c0", "#e7b11e", "#292d31"],metrocab:["#dead2c", "#e5e8ea", "#37679a"],interceptor:["#29427a", "#4a565c", "#1f5238"],retrosprint:["#c5272c", "#e0b93e", "#d2d7db"],apex:["#1e5bd6", "#f0b51f", "#2c2c33"],tempesta:["#c6242b", "#28965e", "#682aac"],behemoth:["#db3a23", "#247fd2", "#eca91f"]
};

const duplicateColourOffsets={scatto:0,tuono:1,polvere:1,lampo:2};

function createCar(index,p,t=0,slot=index){const base=profiles[((p%profiles.length)+profiles.length)%profiles.length],r=getRace(),modernPhysics=r?.mode!=='online'||r?.nativePhysicsV1===true,pr=ttrCalibratedProfile(base,modernPhysics,r?.balanceV1===true),pos=trackPoint(t),a=tangent(t);const n={x:-Math.sin(a),y:Math.cos(a)};let lane=slot%2===0?-29:29;
 return {id:index,gridSlot:slot,profile:pr,color:index===0?pr.color:pr.color,x:pos.x+n.x*lane,y:pos.y+n.y*lane,a,speed:0,steer:0,physicsModern:modernPhysics,...window.TTRCore.vehicleFootprint(pr,window.TTRCameraLab?.offline===true,modernPhysics),boost:0,slip:0,jump:0,jumpTotal:.72,jumpCd:0,rampEntryVisual:false,claw:0,clawTarget:null,item:null,lapsCompleted:0,lastP:t,p:t,flags:[false,false,false],done:false,finishTime:null,lastCheckpoint:0,stuckTime:0,hitVX:0,hitVY:0,reverseRecovery:0,knifeCd:0,offtrack:false,offtrackSeconds:0,mode:'race',mugApexPassed:false,wheelPhase:0,hitYaw:0,impactGrace:0,variantAccent:null,variantLabel:'',variantSprite:null,auditP:mod(t,1),auditTravel:0,auditCleanTime:0,auditBridge:false,auditOutsideTime:0,oilSpin:0,oilSpinDir:1,routeStableP:mod(t,1),routePinch:null,routeResolvedNear:null};
}

function assignDuplicateAccents(){
 const race=getRace();if(!race?.cars)return;
 const cars=[...race.cars].sort((a,b)=>a.id-b.id);
 const keys=(race.mode==='online'||race.careerV2?.forcedCar)?duplicateArtPlan(cars.map(c=>c.profile.id)):cars.map(c=>c.profile.id);
 for(let i=0;i<cars.length;i++){const c=cars[i],id=c.profile.id,requested=keys[i],key=/_color[4-7]$/.test(requested)&&!(race.palco3d&&window.TTRResultVisuals?.paintColor(requested))&&!window.TTRArt70?.peek(requested)?requested.replace(/_color([4-7])$/,(_,n)=>Number(n)===4?'':'_color'+(Number(n)-4)):requested,match=key.match(/_color([1-7])$/);c.variantSprite=match?key:null;c.variantAccent=match?(window.TTRResultVisuals?.paintColor(key)||window.TTRArt70?.paintColor(key)||duplicateColourSchemes[id]?.[Number(match[1])-1]||null):null;c.variantLabel='';}
}
 return Object.freeze({createCar,assignDuplicateAccents});
}});
})();
