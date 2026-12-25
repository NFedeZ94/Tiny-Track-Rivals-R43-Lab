'use strict';
// Regression test: the existing R45 brake really decelerates at racing speed in the shared core and the actual server.
// This does not approve any of the RC21 experimental changes. Node 22, no network.
const assert=require('node:assert/strict'),test=require('node:test'),fs=require('node:fs'),path=require('node:path');
const K=require('../site/js/01-core.js'),L=require('./lab-rc21-brake.cjs');
test('all 20 active calibrated profiles share the service brake, gas priority and reverse threshold',()=>{
 assert.equal(K.profiles.length,20);
 assert.equal(fs.readFileSync(path.join(__dirname,'../site/js/01-core.js'),'utf8'),fs.readFileSync(path.join(__dirname,'../site/lab-r22d/js/01-core.js'),'utf8'));
 for(const source of K.profiles){
  const p=K.ttrCalibratedProfile(source),rate=K.r45BrakeRate(p),ctl=K.r45Control(p.max,{steer:1,gas:true,brake:true},p,true);
  assert.equal(ctl.pedal,true);assert.equal(ctl.gas,false);assert.equal(ctl.reverseActive,false);
  let v=p.max;for(let i=0;i<12;i++)v=K.stepDriveSpeed(v,K.r45Control(v,{steer:1,gas:true,brake:true},p),1/60,p,false);
  assert.ok(Math.abs((p.max-v)-rate*.2)<1e-8,source.id);assert.ok(v>=0);
  const low=K.r45Control(0,{steer:0,gas:true,brake:true},p,true);assert.equal(low.reverseActive,true);assert(K.stepDriveSpeed(0,low,1/60,p)<0);
  const blocked=K.r45Control(0,{steer:0,gas:true,brake:true},p,false);assert.equal(blocked.pedal,true);assert.equal(blocked.reverseActive,false);assert.equal(K.stepDriveSpeed(0,blocked,1/60,p),0);
 }
});
for(const [track,car,p] of [['colazione-turbo',0,.51],['box-di-biliardo',1,.4],['desk-drift',0,.8]])test('actual authoritative RC20 service brake at real corner: '+track,()=>{
 const o=L.open({track,n:2}),delta=o.K.angleDiff(o.G.verso(p+.03),o.G.verso(p)); // direction from actual course
 const direction=Math.sign(delta),a=L.controlled(track,car,p,direction,false,false),b=L.controlled(track,car,p,direction,true,false);
 assert.equal(a.brakeTicks,0);assert.equal(b.brakeTicks,12);assert.ok(a.points[0].speed>b.points[0].speed+70);assert.ok(b.maxSlipDeg<a.maxSlipDeg);
 // At ≥160 u/s the body yaw remains the same under both controls: this is why lower speed/side slip doesn't necessarily feel different at the wheel.
 assert.equal(a.points[0].yaw,b.points[0].yaw);assert.equal(a.summary.respawns,0);assert.equal(b.summary.respawns,0);
});
for(const [track,car,id,p] of [['colazione-turbo',0,'scatto',.51],['box-di-biliardo',1,'tuono',.4],['desk-drift',0,'scatto',.8]])test('identical braking dynamics in the offline replay and authoritative server: '+track,()=>{
 const R=require('./r45-trial-replay.cjs'),g=R.open(track,id),r=g.race(),G=g.page.TTRRegole3D.di(r,'giro')(),c=r.player,P=G.punto(p),a=G.verso(p),v=c.profile.max,d=Math.sign(g.page.TTRCore.angleDiff(G.verso(p+.03),G.verso(p)));
 // Isolated fixture, not a certified result: enter same real sector at max speed.
 r.countdown=-.001;r.intro3d=0;
 Object.assign(c,{x:P.x,y:P.y,a,speed:v,p,routeStableP:p,skidVX:0,skidVY:0,hitVX:0,hitVY:0,hitYaw:0,impactGrace:0,respawnGrace:0,offtrackSeconds:0,offtrack:false,item:null,boost:0,lastValidPosition:{x:P.x,y:P.y,p,a,laps:0,flags:c.flags.slice(),elimDistance:0}});
 g.run([[12,d*8,1,0]]);
 const s=L.controlled(track,car,p,d,true,false).points[0],local=[(c.x-P.x)*Math.cos(a)+(c.y-P.y)*Math.sin(a),(c.y-P.y)*Math.cos(a)-(c.x-P.x)*Math.sin(a),c.speed,g.page.TTRCore.angleDiff(c.a,a)];
 const result=[s.x,s.y,s.speed,s.yaw];for(let i=0;i<4;i++)assert.ok(Math.abs(local[i]-result[i])<.001,`${track}: ${i} ${local[i]} vs ${result[i]}`);
});
