'use strict';
// Controlled reconstruction of the stalls first seen on the R18 Sofa: a car that pushes nose-out on a fixed curb. The sofa has its own scene and kerbs now
// (R34), and so have the playroom (R41), the laundry (R43), the terrace (R45) and the lab (R46): the same thing is done on the curbs of Garage Grid, one of the two circuits that still use this rule.
const assert=require('node:assert/strict'),test=require('node:test');
const E=require('./race/r45-bagno-r11-online-lab.cjs'),{browser}=require('./race/r45-pageless.cjs');
const pg=browser({w:926,h:428});pg.TTR_PAGELESS=true;pg.__clock=0;pg.__tick=0;pg.performance={now:()=>pg.__clock,mark(){},measure(){}};
for(const scr of E.loadScripts())scr.runInContext(pg,{timeout:20000});
const K=pg.TTRCore,ID='garage-grid',T=pg.TTRGarageTrack,curbs=pg.TTRGaragePilot.curbs,R=pg.TTRRegole3D,dt=1/60;
function run(idx,flags={},off=0,steps=120,side=1){
 const o=typeof idx==='number'?curbs[idx]:idx,nx=Math.sin(o.a)*o.side,ny=-Math.cos(o.a)*o.side,x=o.x+nx*29*side,y=o.y+ny*29*side,p=K.nearestTrack({x,y},T.points).p;
 const c={x,y,a:Math.atan2(-ny,-nx)+off,speed:25,steer:0,width:27.235,length:40.874,profile:{max:308.4,acc:210.6,stabilityFactor:1},mass:1,hitVX:0,hitVY:0,skidVX:0,skidVY:0,hitYaw:0,p,routeStableP:p,flags:[true,true,true],lapsCompleted:0}; 
 const r={trackId:ID,time:0,mode:'race',curbEscapeV1:true,fixedCurbsV1:true,drivingV2:true,roadReturnV1:true,cars:[c],player:c,...flags};r.regole3d=R.crea(r,[]);
 let first, max=0,assist=0;
 for(let i=0;i<steps;i++){
  const prior=r.regole3d.conti.svincoli||0;r.time=i*dt;c.speed=K.stepDriveSpeed(c.speed,{gas:true},dt,c.profile); c.a+=c.hitYaw*dt;c.hitYaw*=Math.exp(-4*dt); 
  c.x+=(Math.cos(c.a)*c.speed+c.hitVX)*dt; c.y+=(Math.sin(c.a)*c.speed+c.hitVY)*dt;c.hitVX*=Math.exp(-6*dt);c.hitVY*=Math.exp(-6*dt);
  R.cordolo(c,r);const pre={x:c.x,y:c.y,s:c.speed,a:c.a};R.libera(c,dt,r);
  assert.equal(c.x,pre.x,'release never moves chassis');assert.equal(c.y,pre.y);assert.equal(c.speed,pre.s,'release never boosts speed');assert(Math.abs(c.a-pre.a)<=2.6*dt+1e-8);
  assert.deepEqual(c.flags,[true,true,true]);assert.equal(c.lapsCompleted,0);assert.equal(c.routeStableP,p);
  if(r.regole3d.conti.svincoli>prior){first??=i;assist++;}max=Math.max(max,Math.hypot(c.x-x,c.y-y));
 }
 return {dist:Math.hypot(c.x-x,c.y-y),max,hits:r.regole3d.conti.strusciate,first,assist,s:c.speed,pose:[c.x,c.y,c.a,c.speed]};
}
for(const i of [20,60,90,120,150,200,230,300,350])for(const off of [0,.15,-.15])test('Garage nose-out: curb '+i+' angle '+off,()=>{
 const before=run(i,{curbEscapeV1:false},off),after=run(i,{},off);
 assert(before.max<2&&before.hits>=35&&before.assist===0);
 assert(after.max>38&&after.dist>38&&after.first>=16&&after.first<25,JSON.stringify({before,after}));
 assert(after.hits>0,'collisions stay solid');
});
test('single scrape has no early correction',()=>{
 const a=run(36,{curbEscapeV1:false},0,12),b=run(36,{},0,12);assert.deepEqual(a,b);
});
test('outside legal reentry and inward headings do not trigger recovery assist',()=>{
 for(const [off,side] of [[Math.PI,-1],[Math.PI,1]]){
  assert.deepEqual(run(36,{curbEscapeV1:false},off,35,side),run(36,{},off,35,side));
 }
});
test('certified/proof/legacy modes unchanged after 2 seconds',()=>{
 const before=run(36,{curbEscapeV1:false});
 for(const flags of [{careerV2:true},{careerScene:{}},{proof:true},{tutorial:true},{r28:{cup:true}},{mode:'career',careerV2:true},{mode:'career',careerV2:true,careerScene:{}},{mode:'trial'},{fixedCurbsV1:false},{drivingV2:false},{roadReturnV1:false}]){
  assert.deepEqual(run(36,flags),before,JSON.stringify(flags));
 }
});
test('ordinary online and elimination modes use same release, and so does the Career since R38 (careerParityV1)',()=>{
 const a=run(36);
 assert.deepEqual(run(36,{mode:'career',careerV2:true,careerParityV1:true}),a);
 assert.deepEqual(run(36,{mode:'online'}),a);assert.deepEqual(run(36,{mode:'elimination'}),a);
});

test('the grid of both circuits holds each of its curbs once, in the right cell',()=>{
 for(const id of ['garage-grid','giardino-mini-gp']){const r=R.crea({trackId:id,cars:[]},[]),seen=new Set();
  for(const [key,ids] of Object.entries(r.celle))for(const i of ids){const q=r.pezzi[i];assert(q,'stale grid index');assert.equal(key,Math.floor(q[0]/64)+':'+Math.floor(q[1]/64));assert(!seen.has(i));seen.add(i);}
  assert.equal(seen.size,r.pezzi.length);assert.equal(R.crea({trackId:id,cars:[]},[]).celle,r.celle,'one grid per circuit');}
});
