'use strict';
const test=require('node:test'),A=require('node:assert/strict');
const Career=require('./race/r45-career-replay.cjs'),Trial=require('./race/r45-trial-replay.cjs'),source=require('./race/replay-source.cjs');
const SCENE='palco-r23-polish-v1',TIME='r45-trial-r23-polish-v1';
const tracks=['giardino-mini-gp','market-rush','sofa-loop','playroom-panic','laundry-slide','terrazza-veloce','lab-finale'];
test('freeze all previous and new proof sources at exact manifest bytes',()=>{for(const [rev,dir] of [['rc33','rc33'],['r11','rc34'],['r19','r19'],['r21','r21'],['r22','r22'],['r23','r23']])for(const name of Object.keys(require('./race/replay-'+dir+'/manifest.json').sha256))A.doesNotThrow(()=>source.read(name,rev),rev+':'+name);});
for(const track of tracks)test(track+' current Career/Trial use isolated R23 rules while old proof remains frozen',()=>{
 A(Career.validCareerScene(SCENE,track));
 const a=Trial.open(track,'scatto',undefined,TIME),b=Trial.open(track,'scatto',undefined,TIME);
 A(a&&b);A.equal(a.race().trialScene,SCENE);A.equal(a.race().r22CurbsV1,true);A.equal(a.race().r23GardenV1,track==='giardino-mini-gp');A.equal(a.race().r23MarketV1,track==='market-rush');A.equal(a.race().r23CurbPoseV1,track!=='giardino-mini-gp');a.run([[90,0,0,0]]);b.run([[90,0,0,0]]);A.equal(a.race().player.x,b.race().player.x);
 const old=Trial.open(track,'scatto',undefined,'r45-trial-r22-low-curbs-v1');A(old);A.equal(old.race().r22CurbsV1,true);A.notEqual(old.race().r23GardenV1,true);A.notEqual(old.race().r23MarketV1,true);A.notEqual(old.race().r23CurbPoseV1,true);
 let event;for(let i=0;i<12;i++){const e=Career.event(i);if(e?.trackId===track)event=e;}
 A(event,track);const cfg={...event,car:event.forcedCar||'scatto',view:{w:932,h:430},grid:0,scene:SCENE};
 const c=Career.open({config:cfg,seed:123});A(c);A.equal(c.race().careerScene,SCENE);A.equal(c.race().r22CurbsV1,true);A.equal(c.race().r23GardenV1,track==='giardino-mini-gp');A.equal(c.race().r23MarketV1,track==='market-rush');A.equal(c.race().r23CurbPoseV1,track!=='giardino-mini-gp');
});
