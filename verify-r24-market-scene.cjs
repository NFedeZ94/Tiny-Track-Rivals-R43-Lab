'use strict';
const test=require('node:test'),A=require('node:assert/strict');
const Career=require('./race/r45-career-replay.cjs'),Trial=require('./race/r45-trial-replay.cjs'),source=require('./race/replay-source.cjs');
const SCENE='palco-r24-market-cart-v1',TIME='r45-trial-r24-market-cart-v1',track='market-rush';
test('all replay source manifests preserved byte-identically incl current R24',()=>{for(const [rev,dir] of [['rc33','rc33'],['r11','rc34'],['r19','r19'],['r21','r21'],['r22','r22'],['r23','r23'],['r24','r24']])for(const name of Object.keys(require('./race/replay-'+dir+'/manifest.json').sha256))A.doesNotThrow(()=>source.read(name,rev),rev+':'+name);});
test('new Market trial and career explicitly use cart contact rules and retain all R23 polish; prior scene frozen',()=>{
 A(Career.validCareerScene(SCENE,track));A(!Career.validCareerScene(SCENE,'giardino-mini-gp'));A.equal(Trial.open('giardino-mini-gp','scatto',undefined,TIME),null);
 const a=Trial.open(track,'scatto',undefined,TIME),b=Trial.open(track,'scatto',undefined,TIME);A(a&&b);A.equal(a.race().trialScene,SCENE);A.equal(a.race().marketCartContactV1,true);A.equal(a.race().r23MarketV1,true);A.equal(a.race().r23CurbPoseV1,true);a.run([[90,0,0,0]]);b.run([[90,0,0,0]]);A.equal(a.race().player.x,b.race().player.x);
 const old=Trial.open(track,'scatto',undefined,'r45-trial-r23-polish-v1');A(old);A.notEqual(old.race().marketCartContactV1,true);A.equal(old.race().r23MarketV1,true);
 const event=Career.event(6),cfg={...event,car:event.forcedCar||'scatto',view:{w:932,h:430},grid:0,scene:SCENE};const c=Career.open({config:cfg,seed:123});A(c);A.equal(c.race().careerScene,SCENE);A.equal(c.race().marketCartContactV1,true);
});
const spare=['sofa-loop','playroom-panic','laundry-slide','terrazza-veloce','lab-finale'];
for(const id of spare)test(id+' current R24 spacing independent of prior R23 local record',()=>{
 const t=Trial.open(id,'scatto',undefined,'r45-trial-r24-curb-spacing-v1');A(t);A.equal(t.race().r24CurbSpacingV1,true);A.equal(t.race().r23CurbPoseV1,true);
 const previous=Trial.open(id,'scatto',undefined,'r45-trial-r23-polish-v1');A(previous);A.notEqual(previous.race().r24CurbSpacingV1,true);
 let event;for(let i=0;i<12;i++){const e=Career.event(i);if(e?.trackId===id)event=e;}A(event);const c=Career.open({config:{...event,car:event.forcedCar||'scatto',view:{w:932,h:430},grid:0,scene:'palco-r24-curb-spacing-v1'},seed:123});A(c);A.equal(c.race().r24CurbSpacingV1,true);
});
test('Box Billiardo current Career and Trial use explicit unique balls scene, old fixed trial unchanged',()=>{
 const version='r45-trial-r24-billiard-unique-v1',scene='palco-r24-billiard-unique-v1',id='box-di-biliardo';
 const t=Trial.open(id,'scatto',undefined,version);A(t);A.equal(t.race().r24BilliardUniqueV1,true);A.equal(t.race().trialScene,scene);A(t.race().boxBalls.every(b=>b.n!==0));
 const old=Trial.open(id,'scatto',undefined,'r45-trial-palco-r4-v2');A(old);A.notEqual(old.race().r24BilliardUniqueV1,true);
 const event=Career.event(1);const c=Career.open({config:{...event,car:event.forcedCar||'scatto',view:{w:932,h:430},grid:0,scene},seed:123});A(c);A.equal(c.race().r24BilliardUniqueV1,true);A.equal(c.race().careerScene,scene);
});
