'use strict';
const test=require('node:test'),A=require('node:assert/strict'),R=require('./race/r45-career-replay.cjs');
const scene='palco-r4-gate-v2',silent={sfx(){}};
function start(index,gate=scene,seed=123){return R.open({config:{...R.event(index),car:'scatto',view:{w:932,h:430},grid:0,scene:gate},seed});}
test('Historical scene opens now; new scene follows identical real gate trigger and timings to other modes',()=>{
 for(const index of [0,1,2]){
  const old=start(index,'palco-r4'),g=start(index),r=g.race(),api=g.page.TTRRegole3D;
  A.equal(old.race().regole3d.aperto,true);A.equal(old.race().careerGateV2,false);
  A.equal(r.scene3d,'palco-r4');A.equal(r.careerGateV2,true);A.equal(r.regole3d.aperto,false);A.equal(r.regole3d.mossa,null);
  // Even near end of lap one, actual common gate logic cannot open.
  r.time=20;for(const c of r.cars){c.p=.99;c.lapsCompleted=0;}api.passo(r,silent);A.equal(r.regole3d.mossa,null);
  // Next lap, not before the exact authored threshold (Billiards triggers line crossing).
  const lead=r.cars[0];lead.lapsCompleted=1;lead.p=index===0?.451:index===2?.196:0;
  api.passo(r,silent);A.equal(r.regole3d.mossa,20);A.equal(r.regole3d.aperto,false);
  const dur=index===2?.95:1.5;r.time=20+dur-.02;api.passo(r,silent);A.equal(r.regole3d.aperto,false);
  r.time=20+dur;api.passo(r,silent);A.equal(r.regole3d.aperto,true);
 }
});
function drive(index,seed=123){
 const game=start(index,scene,seed),r=game.race(),P=game.page,K=P.TTRCore,c=r.player,trace=[];
 let prevOpen=false,openedAt=null;
 for(let i=0;i<32000&&!r.finished;i++){
  const p=c.routeStableP??c.p;let target,steer=0,brake=0,item=0;
  if(r.regole3d.aperto&&!prevOpen){openedAt={time:r.regole3d.mossa,lap:c.lapsCompleted+1,p:c.p};prevOpen=true;}
  if(r.countdown<=0){
   if(index===2){
    const D=P.TTRDeskS31.track,[x0,x1,y]=P.TTRCordoli3D['desk-drift'].righello,look=Math.max(30,Math.min(85,30+Math.abs(c.speed)*.23))/D.length;
    target=D.point(p+look);
    if(r.regole3d.aperto&&((p>D.entry-.023&&p<D.entry+.015)||c.onBridge))target={x:c.onBridge?Math.max(x0-80,c.x-70):x1-90,y};
   }else if(index===0){
    // Use real main road and, when released, align to the actual elevated branch.
    const B=K.breakfastBridge,look=(45+Math.abs(c.speed)*.20)/K.TRACK_LENGTH;
    if(r.regole3d.aperto&&((p>K.shortcutFrom-.055&&p<K.shortcutFrom+.014)||c.onBridge)){
      const q=K.breakfastProjection(c),t=c.onBridge?Math.min(1.09,q.t+.12):.035;
      target=K.shortcutPoint(t);
      if(t>1){const end=K.shortcutPoint(1);target={x:end.x+Math.cos(B.angle)*65,y:end.y+Math.sin(B.angle)*65};}
    }else target=K.trackPoint((p+look)%1);
   }else{
    const D=P.TTRBoxTrack,look=(50+Math.abs(c.speed)*.20)/D.length;target=D.point((p+look)%1);
   }
   if(index===0||index===1){
    const ai=P.TTRPilota3D.guida(c,r,{steer:0,gas:true});
    const shortcut=index===0&&r.regole3d.aperto&&((p>K.shortcutFrom-.055&&p<K.shortcutFrom+.014)||c.onBridge);
    if(ai&&!shortcut){steer=Math.round(ai.steer*8);brake=Number(!!(ai.brake||ai.pedal));}
    else {const delta=K.angleDiff(Math.atan2(target.y-c.y,target.x-c.x),c.a);steer=Math.round(Math.max(-8,Math.min(8,delta*25)));}
   }else{
    const delta=K.angleDiff(Math.atan2(target.y-c.y,target.x-c.x),c.a);steer=Math.round(Math.max(-8,Math.min(8,delta*25)));
   }
   if(c.item&&c.item!=='turbo')item=1;
  }
  game.run([[1,steer,brake,item]]);
 }
 const record=game.record();console.log(JSON.stringify({index,seed,openedAt,finished:r.finished,record}));
 return {game,r,record,openedAt};
}
test('Actual new Career input-only races complete with scene stamp; gate never opens on first lap',()=>{
 for(const index of [0,1,2]){
  const {record,r,openedAt,game}=drive(index);A(record,'no completed career record for '+index);
  A.equal(record.scene,scene);A.equal(record.mode,'career');
  // A leader can open the gate before a trailing player even finishes lap 1;
  // the schedule fixture above proves the leader-lap trigger itself.
  A.equal(r.finished,true);
  if(index!==1){A.equal(record.laps,3);A(openedAt,'gate must eventually open in race');A.equal(record.lapRows[0].shortcuts,0);A.equal(record.lapRows[2].shortcuts,1);}
  if(index===0){A.equal(record.place,1);A.equal(record.respawns,0);A.equal(record.failed,0);A(record.pickups>=3);A.equal(record.turbos,0);}
  if(index===1)A(record.pickups>=2);
  if(index===2){A.equal(record.deskObstacleHits,0);A.equal(record.respawns,0);}
  if(R.CAREER_GATE_SCENE===scene){
    const config={...R.event(index),car:'scatto',view:{w:932,h:430},grid:0,scene},verified=R.verify({config,seed:123,trace:game.runs()});
    A(verified.valid,JSON.stringify(verified));A.deepEqual(verified.record,record);
    const Online=require('./cloud/server-foundation/r45-career-online.cjs'),fresh=game.page.TTRCareerCore.fresh(),award=Online.award(fresh,config,verified.record);
    A(award.accepted,JSON.stringify(award));if(index===0)A.deepEqual(award.newMedals,['0:race','0:challenge','0:mastery']);
  }
 }
});
