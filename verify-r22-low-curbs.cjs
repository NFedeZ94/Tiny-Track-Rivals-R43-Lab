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
function fixedRun(id,flags={}){
 const laundry=id==='laundry-slide',T=X.track(id),D=pg.TTRSeason.get(id).rules,props=D.createRaceProps(),x=laundry?2063:2704,y=laundry?2076:1485;
 const target=props.find(o=>o.id===(laundry?'r23-roller-body-1':'tunnel-post--4:1')),p=K.nearestTrack({x,y},T.points).p;
 const c={x,y,a:Math.atan2(target.y-y,target.x-x),speed:25,steer:0,width:laundry?27.235:32.40672,length:laundry?40.874:40.7844,profile:{max:308.4,acc:210.6,stabilityFactor:1},physicsModern:true,mass:1,hitVX:0,hitVY:0,skidVX:0,skidVY:0,hitYaw:0,p,routeStableP:p,flags:[true,true,true],lapsCompleted:0};
 if(!laundry){c.seasonBranch={s:T.shortcuts[0]};c.onBridge=true;}
 const r={trackId:id,time:0,mode:'race',r22CurbsV1:true,curbEscapeV1:true,fixedCurbsV1:true,drivingV2:true,roadReturnV1:true,cars:[c],player:c,...flags};r.regole3d=R.crea(r,props);
 const source=JSON.stringify(props.filter(o=>o.solid&&!o.movable));let stuck=false,max=0;
 for(let i=0;i<180;i++){
  r.time=i*dt;c.speed=K.stepDriveSpeed(c.speed,{gas:true},dt,c.profile); c.a+=c.hitYaw*dt;c.hitYaw*=Math.exp(-4*dt);
  c.x+=(Math.cos(c.a)*c.speed+c.hitVX)*dt;c.y+=(Math.sin(c.a)*c.speed+c.hitVY)*dt;c.hitVX*=Math.exp(-6*dt);c.hitVY*=Math.exp(-6*dt);
  let touched=false;
  for(const o of props)if(Math.hypot(o.x-c.x,o.y-c.y)<o.r+c.length+18&&D.contact(c,o,K.resolveCarObstacle)){R.tocca(c,o,r);touched=true;}
  if(K.stuckRecoveryStep(c,dt,r.time,touched)){stuck=true;break;}
  const before={x:c.x,y:c.y,s:c.speed,a:c.a};R.libera(c,dt,r);
  assert.equal(c.x,before.x);assert.equal(c.y,before.y);assert.equal(c.speed,before.s);assert(Math.abs(c.a-before.a)<=2.6*dt+1e-8);
  max=Math.max(max,Math.hypot(c.x-x,c.y-y));if(max>38)break;
 }
 assert.equal(JSON.stringify(props.filter(o=>o.solid&&!o.movable)),source);assert.equal(c.routeStableP,p);assert.deepEqual(c.flags,[true,true,true]);
 return {stuck,max,assist:r.regole3d.conti.fixedRelease||0,pose:[c.x,c.y,c.a,c.speed]};
}
for(const id of ['laundry-slide','playroom-panic'])test(id+' fixed prop, report position: no stuck reset with bounded release',()=>{
 const before=fixedRun(id,{r22CurbsV1:false}),after=fixedRun(id);console.log(id,{before,after});assert(before.stuck&&!before.assist,JSON.stringify(before));assert(!after.stuck&&after.max>38&&after.assist>0,JSON.stringify(after));assert.deepEqual(fixedRun(id,{mode:'online'}),after);assert.deepEqual(fixedRun(id,{mode:'elimination'}),after);
});

test('nearby rigid prop suppresses curb hop so its collision remains active',()=>{
 const id='playroom-panic',o=X.curbs(id)[36];const free=run(id,o,1,65),near=run(id,o,1,65,{testObstacle:true});assert(free.hop>0);assert.equal(near.hop,0);assert(near.crossed);
});
const r22Scene='palco-r22-low-curbs-v1';
for(const id of X.ids)test(id+' explicit current authored Career/Trial scene, independent replay parity',()=>{
 const o=X.curbs(id)[20],ordinary=run(id,o,1,65);
 for(const flags of [{mode:'career',careerScene:r22Scene,certifiedCareer:true,proof:true},{mode:'elimination',careerV2:true,careerScene:r22Scene,certifiedCareer:true,proof:true},{mode:'trial',trialScene:r22Scene,proof:true}])assert.deepEqual(run(id,o,1,65,flags),ordinary);
 for(const flags of [{mode:'career',careerScene:'palco-r19-gate-v1',certifiedCareer:true,proof:true},{mode:'trial',trialScene:'palco-r19-trial-v1',proof:true},{mode:'career',careerScene:'palco-r21-chat-tracks-v1',proof:true},{mode:'trial',trialScene:'palco-r21-chat-tracks-v1',proof:true},{mode:'career',careerScene:r22Scene,tutorial:true},{mode:'trial',trialScene:r22Scene,r28:{cup:true}}])assert.deepEqual(run(id,o,1,65,flags),run(id,o,1,65,{...flags,r22CurbsV1:false}));
});
for(const id of ['laundry-slide','playroom-panic'])test(id+' fixed release in current authored proof scenes only',()=>{
 const ordinary=fixedRun(id);
 for(const flags of [{mode:'career',careerScene:r22Scene,certifiedCareer:true,proof:true},{mode:'elimination',careerV2:true,careerScene:r22Scene,certifiedCareer:true,proof:true},{mode:'trial',trialScene:r22Scene,proof:true}])assert.deepEqual(fixedRun(id,flags),ordinary);
});
