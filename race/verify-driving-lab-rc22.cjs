'use strict';
// Regression fixtures for the experimental, non-served RC22 overdrive candidate only.
process.env.RC22_YAW_EXCESS='1';process.env.RC22_GRIP_REDUCTION='.26';process.env.RC22_SLIP_CAP='.08';process.env.RC22_DRAG='.04';process.env.RC22_PROTECTED='1';process.env.RC22_PROFILE_AWARE='1';process.env.RC22_MIN_FACTOR='0';process.env.RC22_PEDAL_RECOVERY='.18';process.env.RC22_SPEED_START='230';process.env.RC22_SIDE_START='.18';process.env.RC22_SIDE_RAMP='.20';
const assert=require('node:assert/strict'),test=require('node:test'),L=require('./lab-rc22-driving.cjs');
const a=L.open({track:'colazione-turbo',n:2,candidate:false}),b=L.open({track:'colazione-turbo',n:2,candidate:true}),plain=o=>JSON.parse(JSON.stringify(o));
test('all 20 profiles/calibrations unchanged; unnegotiated/default skid matches RC20 exactly',()=>{
 for(const source of a.K.profiles){const p=a.K.ttrCalibratedProfile(source),q=b.K.ttrCalibratedProfile(source);assert.deepEqual(plain(p),plain(q));
  for(const speed of [0,70,160,195,230,260,p.max,p.max*1.42])for(const oldSide of [-150,0,45,145])for(const turn of [-.04,0,.04])for(const pedal of [false,true]){
   const args=[0,oldSide,0,turn,speed,p.gripFactor,p.stabilityFactor,1/60];const old=a.K.r45Skid(...args),next=b.K.r45Skid(...args,false,pedal);assert.deepEqual(plain(next),plain(old));
   if(speed<=160||(!pedal&&speed<=230))assert.deepEqual(plain(b.K.r45Skid(...args,true,pedal)),plain(old));
  }
 }
 assert.equal(L.yawFactor(340,3,.8,.75,120,1),1);assert.equal(L.yawFactor(340,3,.8,.75,-120,1),1);
});
test('continued steering into strong slide is harder, countersteer and pedal regain lateral control',()=>{
 const args=[0,-115,0,.044,308.4,1,1,1/60],old=a.K.r45Skid(...args),over=b.K.r45Skid(...args,true,false),braked=b.K.r45Skid(...args,true,true),counter=b.K.r45Skid(...args.slice(0,3),-.044,...args.slice(4),true,false);
 assert.ok(Math.abs(over.slip)>Math.abs(old.slip));assert.ok(Math.abs(braked.slip)<Math.abs(over.slip));assert.ok(Math.abs(counter.slip)<Math.abs(over.slip));
});
