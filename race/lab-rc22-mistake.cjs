'use strict';
// Actual circuit geometry + free-rolling physical trajectory first, confirm selected case in authoritative server below.
const A=require('node:assert/strict'),L=require('./lab-rc22-driving.cjs');
const round=v=>Math.round(v*1000)/1000;
const cases={'colazione-turbo':[.31,.41,.51,.68],'box-di-biliardo':[.31,.40,.84,.93],'desk-drift':[.47,.53,.67,.80]};
function params(G,K,p,offset){const P=G.punto(p),a=G.verso(p),dir=Math.sign(K.angleDiff(G.verso(p+.03),a));return {p,x:P.x+Math.sin(a)*G.mezza*offset*dir,y:P.y-Math.cos(a)*G.mezza*offset*dir,a,dir};}
function nearest(G,p,x,y){let v=Infinity;for(let i=-35;i<=145;i++){const q=G.punto(p+i*4/G.lungo);v=Math.min(v,Math.hypot(x-q.x,y-q.y));}return v;}
function control(ticks,policy,dir,delay){return {steer:ticks<delay?0:dir,gas:true,brake:policy==='brake'&&ticks<24};}
function dry({G,K,c},spec,policy,candidate){
 const P=params(G,K,spec.p,spec.offset),q={...P,v:c.profile.max,sx:0,sy:0},pr=c.profile;let max=0,outsideTicks=0,footprintOutsideTicks=0,slip=0;
 for(let tick=0;tick<72;tick++){
  const ctl=K.r45Control(q.v,control(tick,policy,P.dir,spec.delay),pr),oldA=q.a;
  q.v=K.stepDriveSpeed(q.v,ctl,1/60,pr,false);q.a+=ctl.steer*pr.turn*(.24+K.clamp(q.v/160,0,1)*.76)*pr.gripFactor/60;
  const sk=K.r45Skid(q.sx,q.sy,oldA,q.a,q.v,pr.gripFactor,pr.stabilityFactor,1/60,candidate,!!ctl.pedal);q.sx=sk.x;q.sy=sk.y;
  q.x+=(Math.cos(q.a)*q.v+q.sx)/60;q.y+=(Math.sin(q.a)*q.v+q.sy)/60;
  const dev=nearest(G,P.p,q.x,q.y);max=Math.max(max,dev);if(dev>G.mezza)outsideTicks++;if(dev>G.mezza-c.width*.5)footprintOutsideTicks++;slip=Math.max(slip,Math.abs(sk.slip));
 }
 return {max:round(max),outsideTicks,footprintOutsideTicks,slip:round(slip*180/Math.PI),last:round(nearest(G,P.p,q.x,q.y))};
}
function real(track,car,spec,policy,candidate){
 const {G,K,race,api}=L.open({track,n:2,seed:42,car,candidate}),c=race.cars[0],P=params(G,K,spec.p,spec.offset),v=c.profile.max;
 race.countdown=-.001;race.intro3d=0;race.cars[1].done=true;
 Object.assign(c,{...P,speed:v,routeStableP:P.p,skidVX:0,skidVY:0,hitVX:0,hitVY:0,hitYaw:0,impactGrace:0,respawnGrace:0,offtrackSeconds:0,offtrack:false,item:null,boost:0,lastValidPosition:{x:P.x,y:P.y,p:P.p,a:P.a,laps:0,flags:c.flags.slice(),elimDistance:0}});
 let max=0,outsideTicks=0,footprintOutsideTicks=0,slip=0;const data=[];
 for(let tick=0;tick<72;tick++){
  const ctl=control(tick,policy,P.dir,spec.delay);api.input(0,ctl);api.step(1);
  const dev=nearest(G,P.p,c.x,c.y);max=Math.max(max,dev);if(dev>G.mezza)outsideTicks++;if(dev>G.mezza-c.width*.5)footprintOutsideTicks++;slip=Math.max(slip,Math.abs(c.r45Slip||0));
  if((tick+1)%12===0)data.push([tick+1,round(dev),round(c.speed),round(c.r45Slip*180/Math.PI)]);
 }
 return {track,car,spec,policy,candidate,halfWidth:G.mezza,max:round(max),outsideTicks,footprintOutsideTicks,slip:round(slip*180/Math.PI),last:round(nearest(G,P.p,c.x,c.y)),propImpulses:c.propImpulseCount||0,kerb:race.regole3d.conti,recoveries:api.diagnostics().recoveries.map(v=>[v.car,v.reason]),data};
}
if(require.main===module){
 const selected=[],all=[];
 for(const [track,phases] of Object.entries(cases)){
  const car=track==='box-di-biliardo'?1:0,base=L.open({track,n:2,car,candidate:false}),updated=L.open({track,n:2,car,candidate:true}),rows=[];
  for(const p of phases)for(const offset of [.65,.8,.9])for(const delay of [12,18,24,30]){
   const spec={p,offset,delay},a={G:base.G,K:base.K,c:base.race.cars[0]},b={G:updated.G,K:updated.K,c:updated.race.cars[0]};
   const current= dry(a,spec,'no-brake',false),currentBrake=dry(a,spec,'brake',false),candidate=dry(b,spec,'no-brake',true),candidateBrake=dry(b,spec,'brake',true);
   const row={track,car,spec,halfWidth:base.G.mezza,current,currentBrake,candidate,candidateBrake};all.push(row);
   if(candidate.outsideTicks>=3&&candidateBrake.outsideTicks<=candidate.outsideTicks*.5)rows.push(row);
  }
  rows.sort((a,b)=>(b.candidate.max-b.candidateBrake.max)-(a.candidate.max-a.candidateBrake.max));selected.push(...rows.slice(0,2));
 }
 const observed=[];for(const row of selected)for(const candidate of [false,true])for(const policy of ['no-brake','brake'])observed.push(real(row.track,row.car,row.spec,policy,candidate));
 console.log(JSON.stringify({dryCount:all.length,dry:all,selected,observed}));
}
module.exports={real,dry,params};
