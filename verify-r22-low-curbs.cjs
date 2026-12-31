'use strict';
const assert=require('node:assert/strict'),test=require('node:test');
const E=require('./race/r45-bagno-r11-online-lab.cjs'),{browser}=require('./race/r45-pageless.cjs');
const pg=browser({w:926,h:428});pg.TTR_PAGELESS=true;pg.__clock=0;pg.__tick=0;pg.performance={now:()=>pg.__clock,mark(){},measure(){}};
for(const scr of E.loadScripts())scr.runInContext(pg,{timeout:20000});
const K=pg.TTRCore,R=pg.TTRRegole3D,X=pg.TTRExtraPilot,dt=1/60;
function run(id,o,side,speed,flags={}){
 const nx=-Math.sin(o.a)*o.side*side,ny=Math.cos(o.a)*o.side*side,x=o.x-nx*31,y=o.y-ny*31,T=X.track(id),phase=K.nearestTrack({x,y},T.points).p;
 const c={x,y,a:Math.atan2(ny,nx),speed,steer:0,width:27,length:41,profile:{max:308.4,acc:210.6,stabilityFactor:1},mass:1,hitVX:0,hitVY:0,skidVX:0,skidVY:0,hitYaw:0,p:phase,routeStableP:phase,flags:[true,true,true],lapsCompleted:0};
 const r={trackId:id,time:0,mode:'race',sofaR19V1:true,r22CurbsV1:true,curbEscapeV1:true,fixedCurbsV1:true,drivingV2:true,roadReturnV1:true,cars:[c],player:c,...flags};r.regole3d=R.crea(r,flags.testObstacle?[{x:o.x+nx*15,y:o.y+ny*15,r:9,solid:true}]:[]);
 const start=JSON.stringify(X.curbs(id));let hop=0,crossed=false;
 for(let i=0;i<60;i++){
  r.time=i*dt;c.jump=Math.max(0,(c.jump||0)-dt);c.jumpCd=Math.max(0,(c.jumpCd||0)-dt);
  c.speed=K.stepDriveSpeed(c.speed,{gas:true},dt,c.profile); c.a+=c.hitYaw*dt;c.hitYaw*=Math.exp(-4*dt);
  c.x+=(Math.cos(c.a)*c.speed+c.hitVX)*dt; c.y+=(Math.sin(c.a)*c.speed+c.hitVY)*dt;c.hitVX*=Math.exp(-6*dt);c.hitVY*=Math.exp(-6*dt);
  R.cordolo(c,r); R.libera(c,dt,r);
  if(c.jump>0)hop++;if((c.x-o.x)*nx+(c.y-o.y)*ny>25)crossed=true;
  if(crossed)break;
 }
 assert.equal(JSON.stringify(X.curbs(id)),start,'anchors remain unchanged');assert.equal(c.routeStableP,phase);assert.deepEqual(c.flags,[true,true,true]);assert.equal(c.lapsCompleted,0);
 return {crossed,hop,contacts:r.extraPilot.curbContacts,pose:[c.x,c.y,c.a,c.speed]};
}
for(const id of X.ids)for(const side of [-1,1]){
 test(id+' curb row '+side+' traversable at either approach; private online parity',()=>{
  const o=X.curbs(id).filter(o=>o.side===side)[20];assert(o);
  for(const s of [-1,1]){const a=run(id,o,s,65);assert(a.crossed,JSON.stringify(a));assert(a.hop>0&&a.contacts===1,JSON.stringify(a));assert.deepEqual(run(id,o,s,65,{mode:'online'}),a);assert.deepEqual(run(id,o,s,65,{mode:'elimination'}),a);}
 });
 test(id+' disabled/archived/certified routes unchanged',()=>{
  const o=X.curbs(id).filter(o=>o.side===side)[20],before=run(id,o,1,25,{r22CurbsV1:false});
  for(const flag of [{mode:'trial'},{mode:'career'},{careerV2:true},{certifiedCareer:true},{proof:true},{tutorial:true},{r28:{cup:true}},{mode:'race',fixedCurbsV1:false}]){
   const legacy=run(id,o,1,25,{...flag,r22CurbsV1:false});assert.deepEqual(run(id,o,1,25,flag),legacy);
  }
  assert(before.contacts>0,'original solid collision reproduced');
 });
}
test('nearby rigid prop suppresses curb hop so its collision remains active',()=>{
 const id='terrazza-veloce',o=X.curbs(id)[36];const free=run(id,o,1,65),near=run(id,o,1,65,{testObstacle:true});assert(free.hop>0);assert.equal(near.hop,0);assert(near.crossed);
});
const r22Scene='palco-r22-low-curbs-v1';
for(const id of X.ids)test(id+' explicit current authored Career/Trial scene, independent replay parity',()=>{
 const o=X.curbs(id)[20],ordinary=run(id,o,1,65);
 for(const flags of [{mode:'career',careerScene:r22Scene,certifiedCareer:true,proof:true},{mode:'elimination',careerV2:true,careerScene:r22Scene,certifiedCareer:true,proof:true},{mode:'trial',trialScene:r22Scene,proof:true}])assert.deepEqual(run(id,o,1,65,flags),ordinary);
 for(const flags of [{mode:'career',careerScene:'palco-r19-gate-v1',certifiedCareer:true,proof:true},{mode:'trial',trialScene:'palco-r19-trial-v1',proof:true},{mode:'career',careerScene:'palco-r21-chat-tracks-v1',proof:true},{mode:'trial',trialScene:'palco-r21-chat-tracks-v1',proof:true},{mode:'career',careerScene:r22Scene,tutorial:true},{mode:'trial',trialScene:r22Scene,r28:{cup:true}}])assert.deepEqual(run(id,o,1,65,flags),run(id,o,1,65,{...flags,r22CurbsV1:false}));
});
test('the release from fixed props left with the two circuits that used it; races of before keep it in their own files',()=>{
 const now=require('node:fs').readFileSync('site/js/70-regole-3d.js','utf8'),then=require('node:fs').readFileSync('race/replay-r42/js/70-regole-3d.js','utf8');
 assert.doesNotMatch(now,/r22ReleaseFixed|r22FixedTouch/);assert.match(then,/r22ReleaseFixed/);assert.match(then,/r22FixedTouch/);
});
