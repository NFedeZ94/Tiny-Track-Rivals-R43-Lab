/* Giardino Mini GP R6: shared geometry/surface and safe route policy. No DOM. */
(function(root){'use strict';const G=root.Garden||(typeof require==='function'?require('./track.js'):null), clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),diff=(a,b)=>G.mod(a-b+.5,1)-.5;
const profiles=Object.freeze({patio:{grip:1,speed:1},ground:{grip:1,speed:1},dirt:{grip:.96,speed:.96},grass:{grip:.72,speed:.60},water:{grip:.62,speed:.42},green:{grip:.98,speed:.97},pebbles:{grip:.98,speed:.96},damp:{grip:.64,speed:.98},hose:{grip:.98,speed:.98},wood:{grip:1,speed:1},ceramic:{grip:1,speed:1}});
const points=Array.from({length:960},(_,i)=>G.main.point(i/960));
function localNearest(q,anchor,window=.028){let best={distance:Infinity};let n=points.length,mid=Math.floor(G.mod(anchor,1)*n),r=Math.ceil(window*n);for(let i=mid-r;i<=mid+r;i++){let a=points[G.mod(i,n)],b=points[G.mod(i+1,n)],dx=b.x-a.x,dy=b.y-a.y,t=clamp(((q.x-a.x)*dx+(q.y-a.y)*dy)/(dx*dx+dy*dy||1),0,1),x=a.x+t*dx,y=a.y+t*dy,d=Math.hypot(q.x-x,q.y-y);if(d<best.distance)best={x,y,distance:d,p:G.mod((i+t)/n,1)};}return best;}
function inside(q,a){let hit=false;for(let i=0,j=a.length-1;i<a.length;j=i++){const [x,y]=a[i],[u,v]=a[j];if((y>q.y)!=(v>q.y)&&q.x<(u-x)*(q.y-y)/(v-y)+x)hit=!hit;}return hit;}
const within=(p,r)=>r.start<=r.end?p>=r.start&&p<=r.end:p>=r.start||p<=r.end;
function surface(q,n=G.main.nearest(q),branch=null,paving=null){let name='ground',speed=null;if(branch){let z=branch.nearest(q);name=branch.id==='upper-bridge'?'wood':'ceramic';if(z.distance<=branch.halfAt(z.p)+10){if(name==='ceramic'&&z.p>.53&&z.p<.75)speed=1.055;return {name,...profiles[name],speed:speed??1};}}
 if(n.distance>G.half)name=G.inPond(q)&&G.main.nearest(q).distance>G.half?'water':'grass';else if(paving?inside(q,paving.outline):within(n.p,G.patio))name='patio';else if(paving?paving.dirt.some(a=>inside(q,a)):within(n.p,G.dirt))name='dirt';else if(within(n.p,G.pebbles)&&n.distance<=G.half*.80)name='pebbles';else if(within(n.p,G.damp)&&n.distance<=G.half*.61)name='damp';else if(within(n.p,G.hose)){if(G.hoseDistance(q)<=11&&n.distance<=G.half)name='hose';else if(n.distance<=G.half*.475)name='green';}
 return {name,...profiles[name]};}
// Soft shoulder: recover without a reset, but never commit progress on a distant arm.
function guard(q,anchor,dt,travel,state={}){
 const near=localNearest(q,anchor),global=G.main.nearest(q),d=near.distance;
 const observed=state.sample?Math.hypot(q.x-state.sample.x,q.y-state.sample.y):0;
 // Include small collision displacements between simulation frames, never credit a teleport.
 const moved=Math.max(Math.min(28,Math.max(0,travel)),observed<=28?observed:0);
 // Only a witnessed shallow-water excursion beside the entrance of the bridge.
 // Hold route progress until the car actually reaches the same road arm again.
 const bridge=G.shortcuts[0],bridgePhase=diff(anchor,bridge.entry),waterStart=d>G.half+30&&G.inPond(q)&&bridgePhase>=-.006&&bridgePhase<=.036&&observed>0&&observed<=28;
 if(state.waterReturn||waterStart){
   const w=state.waterReturn||{anchor,elapsed:0,travel:0},elapsed=w.elapsed+dt,total=w.travel+moved,delta=diff(global.p,w.anchor),end=diff(global.p,bridge.entry);
   const localReturn=localNearest(q,w.anchor,.055),localDelta=diff(localReturn.p,w.anchor),localEnd=diff(localReturn.p,bridge.entry);
   const continuous=observed<=28&&Math.abs(q.x)<=G.W&&Math.abs(q.y)<=G.H&&q.x>=0&&q.y>=0;
   const valid=continuous&&elapsed<=3.8&&total<=320&&localEnd>=-.009&&localEnd<=.070&&localDelta>=-.017&&localDelta<=.055;
   const returned=valid&&localReturn.distance<=G.half&&Math.abs(localDelta)*G.main.length<=total*2.7+65&&Math.abs(diff(global.p,localReturn.p))<.018;
   const remain=valid&&!returned&&(G.inPond(q)||localReturn.distance<=G.half+60);
   if(returned||remain)return {near:returned?localReturn:near,global,progress:returned?localReturn.p:w.anchor,penalty:false,status:returned?'road':'water-return',elapsed:returned?0:elapsed,wrong:0,budget:0,mismatch:0,credit:0,sample:{x:q.x,y:q.y},waterReturn:returned?null:{anchor:w.anchor,elapsed,travel:total}};
   return {near,global,progress:w.anchor,penalty:true,status:'respawn',elapsed,wrong:0,budget:0,mismatch:0,credit:0,sample:{x:q.x,y:q.y}};
 }
 const other=Math.abs(diff(global.p,anchor))>.033&&global.distance<G.half&&d>G.half+38;
 const outside=d>G.half+30,elapsed=outside?(state.elapsed||0)+dt:0,wrong=other?(state.wrong||0)+dt:0;
 const budget=outside?Math.min(120,(state.budget||0)+moved):0;
 const step=diff(near.p,anchor),units=Math.abs(step)*G.main.length;
 // An inside racing line covers less distance than the reference centreline. Carry a
 // bounded surplus from continuous verified movement; no surplus for a static teleport.
 const credit=Math.min(100,(state.credit||0)+moved*3.2);
 const allowance=Math.min(.022*G.main.length,credit+6+(!outside?Math.min(50,(state.budget||0)*.65):0));
 let advance=0, mismatch=0;
 if(!outside&&!other){
   if(units<=allowance){advance=step;}
   else if(moved>.05&&units<=.028*G.main.length){advance=Math.sign(step)*Math.min(units,Math.max(0,allowance))/G.main.length;}
   if(units-Math.abs(advance)*G.main.length>12)mismatch=(state.mismatch||0)+dt;
 }
 const penalty=wrong>.28||mismatch>.45||d>G.half+105&&elapsed>.65||outside&&elapsed>1.3||q.x<0||q.y<0||q.x>G.W||q.y>G.H;
 const progress=advance?G.mod(anchor+advance,1):anchor,status=penalty?'respawn':outside?'grass-return':d>G.half?'shoulder':'road';
 return {near,global,progress,penalty,status,elapsed,wrong,budget,mismatch,credit:outside||other?0:Math.max(0,credit-Math.abs(advance)*G.main.length),sample:{x:q.x,y:q.y}};
}
function wobble(material,speed,clock){let v=clamp(Math.abs(speed)/257,0,1);if(v===0)return {lift:0,angle:0};if(material==='pebbles')return {lift:(1+Math.sin(clock*49))*1.3*v,angle:Math.sin(clock*38)*.033*v};if(material==='hose')return {lift:(1+Math.sin(clock*34))*2.1*v,angle:Math.sin(clock*29)*.019*v};return {lift:0,angle:0};}
root.GardenRules=Object.freeze({profiles,points,surface,localNearest,guard,wobble,diff});if(typeof module!=='undefined')module.exports=root.GardenRules;})(typeof window==='undefined'?globalThis:window);

/* Garden V2.1 parallel rules; historic paths keep original closures. */
/* Giardino Mini GP R6: shared geometry/surface and safe route policy. No DOM. */
(function(root){'use strict';const G=root.GardenV21||(typeof require==='function'?require('./track.js'):null), clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),diff=(a,b)=>G.mod(a-b+.5,1)-.5;
const profiles=Object.freeze({patio:{grip:1,speed:1},ground:{grip:1,speed:1},dirt:{grip:.96,speed:.96},grass:{grip:.72,speed:.60},water:{grip:.62,speed:.42},green:{grip:.98,speed:.97},pebbles:{grip:.98,speed:.96},damp:{grip:.64,speed:.98},hose:{grip:.98,speed:.98},wood:{grip:1,speed:1},ceramic:{grip:1,speed:1}});
const points=Array.from({length:960},(_,i)=>G.main.point(i/960));
function localNearest(q,anchor,window=.028){let best={distance:Infinity};let n=points.length,mid=Math.floor(G.mod(anchor,1)*n),r=Math.ceil(window*n);for(let i=mid-r;i<=mid+r;i++){let a=points[G.mod(i,n)],b=points[G.mod(i+1,n)],dx=b.x-a.x,dy=b.y-a.y,t=clamp(((q.x-a.x)*dx+(q.y-a.y)*dy)/(dx*dx+dy*dy||1),0,1),x=a.x+t*dx,y=a.y+t*dy,d=Math.hypot(q.x-x,q.y-y);if(d<best.distance)best={x,y,distance:d,p:G.mod((i+t)/n,1)};}return best;}
function inside(q,a){let hit=false;for(let i=0,j=a.length-1;i<a.length;j=i++){const [x,y]=a[i],[u,v]=a[j];if((y>q.y)!=(v>q.y)&&q.x<(u-x)*(q.y-y)/(v-y)+x)hit=!hit;}return hit;}
const within=(p,r)=>r.start<=r.end?p>=r.start&&p<=r.end:p>=r.start||p<=r.end;
function surface(q,n=G.main.nearest(q),branch=null){
 if(branch){const z=branch.nearest(q);if(z.distance<=branch.halfAt(z.p)+10)return {name:branch.id==='upper-bridge'?'wood':'ceramic',grip:1,speed:1};}
 if(n.distance>G.half)return {name:G.inPond(q)?'water':'grass',...(G.inPond(q)?profiles.water:profiles.grass)};
 if(G.v21.BAGNATO.some(p=>Math.hypot(q.x-p.x*45,q.y-p.z*45)<p.r*45))return {name:'damp',grip:.47,speed:.86};
 if(within(n.p,G.pebbles))return {name:'pebbles',grip:.85,speed:.97};
 if(G.hoseDistance(q)<=11&&within(n.p,G.hose))return {name:'hose',grip:.98,speed:.98};
 const name=within(n.p,G.patio)?'patio':within(n.p,G.dirt)?'dirt':'ground';return {name,...profiles[name]};}
// Soft shoulder: recover without a reset, but never commit progress on a distant arm.
function guard(q,anchor,dt,travel,state={}){
 const near=localNearest(q,anchor),global=G.main.nearest(q),d=near.distance;
 const observed=state.sample?Math.hypot(q.x-state.sample.x,q.y-state.sample.y):0;
 // Include small collision displacements between simulation frames, never credit a teleport.
 const moved=Math.max(Math.min(28,Math.max(0,travel)),observed<=28?observed:0);
 // Only a witnessed shallow-water excursion beside the entrance of the bridge.
 // Hold route progress until the car actually reaches the same road arm again.
 const bridge=G.shortcuts[0],bridgePhase=diff(anchor,bridge.entry),waterStart=d>G.half+30&&G.inPond(q)&&bridgePhase>=-.006&&bridgePhase<=.036&&observed>0&&observed<=28;
 if(state.waterReturn||waterStart){
   const w=state.waterReturn||{anchor,elapsed:0,travel:0},elapsed=w.elapsed+dt,total=w.travel+moved,delta=diff(global.p,w.anchor),end=diff(global.p,bridge.entry);
   const localReturn=localNearest(q,w.anchor,.055),localDelta=diff(localReturn.p,w.anchor),localEnd=diff(localReturn.p,bridge.entry);
   const continuous=observed<=28&&Math.abs(q.x)<=G.W&&Math.abs(q.y)<=G.H&&q.x>=0&&q.y>=0;
   const valid=continuous&&elapsed<=3.8&&total<=320&&localEnd>=-.009&&localEnd<=.070&&localDelta>=-.017&&localDelta<=.055;
   const returned=valid&&localReturn.distance<=G.half&&Math.abs(localDelta)*G.main.length<=total*2.7+65&&Math.abs(diff(global.p,localReturn.p))<.018;
   const remain=valid&&!returned&&(G.inPond(q)||localReturn.distance<=G.half+60);
   if(returned||remain)return {near:returned?localReturn:near,global,progress:returned?localReturn.p:w.anchor,penalty:false,status:returned?'road':'water-return',elapsed:returned?0:elapsed,wrong:0,budget:0,mismatch:0,credit:0,sample:{x:q.x,y:q.y},waterReturn:returned?null:{anchor:w.anchor,elapsed,travel:total}};
   return {near,global,progress:w.anchor,penalty:true,status:'respawn',elapsed,wrong:0,budget:0,mismatch:0,credit:0,sample:{x:q.x,y:q.y}};
 }
 const other=Math.abs(diff(global.p,anchor))>.033&&global.distance<G.half&&d>G.half+38;
 const outside=d>G.half+30,elapsed=outside?(state.elapsed||0)+dt:0,wrong=other?(state.wrong||0)+dt:0;
 const budget=outside?Math.min(120,(state.budget||0)+moved):0;
 const step=diff(near.p,anchor),units=Math.abs(step)*G.main.length;
 // An inside racing line covers less distance than the reference centreline. Carry a
 // bounded surplus from continuous verified movement; no surplus for a static teleport.
 const credit=Math.min(100,(state.credit||0)+moved*3.2);
 const allowance=Math.min(.022*G.main.length,credit+6+(!outside?Math.min(50,(state.budget||0)*.65):0));
 let advance=0, mismatch=0;
 if(!outside&&!other){
   if(units<=allowance){advance=step;}
   else if(moved>.05&&units<=.028*G.main.length){advance=Math.sign(step)*Math.min(units,Math.max(0,allowance))/G.main.length;}
   if(units-Math.abs(advance)*G.main.length>12)mismatch=(state.mismatch||0)+dt;
 }
 const penalty=wrong>.28||mismatch>.45||d>G.half+105&&elapsed>.65||outside&&elapsed>1.3||q.x<0||q.y<0||q.x>G.W||q.y>G.H;
 const progress=advance?G.mod(anchor+advance,1):anchor,status=penalty?'respawn':outside?'grass-return':d>G.half?'shoulder':'road';
 return {near,global,progress,penalty,status,elapsed,wrong,budget,mismatch,credit:outside||other?0:Math.max(0,credit-Math.abs(advance)*G.main.length),sample:{x:q.x,y:q.y}};
}
function wobble(material,speed,clock){let v=clamp(Math.abs(speed)/257,0,1);if(v===0)return {lift:0,angle:0};if(material==='pebbles')return {lift:(1+Math.sin(clock*49))*1.3*v,angle:Math.sin(clock*38)*.033*v};if(material==='hose')return {lift:(1+Math.sin(clock*34))*2.1*v,angle:Math.sin(clock*29)*.019*v};return {lift:0,angle:0};}
root.GardenRulesV21=Object.freeze({profiles,points,surface,localNearest,guard,wobble,diff});})(typeof window==='undefined'?globalThis:window);
