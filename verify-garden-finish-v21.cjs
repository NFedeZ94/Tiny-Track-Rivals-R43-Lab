'use strict';
const assert=require('node:assert/strict'),test=require('node:test'),fs=require('node:fs'),vm=require('node:vm');
const K=require('./site/js/01-core.js');
function fixture(flags=[true,true,true],modern=true){const race={chatTracksV1:modern,trackId:'giardino-mini-gp',mode:'race',time:0},p=vm.createContext({window:{TTRGardenTrack:{laneHalf:107.1}}});vm.runInContext(fs.readFileSync('site/js/08a-race-progress-logic.js','utf8'),p);const c={x:-40,y:100,p:.996,lastP:.996,lapsCompleted:2,flags,lapGateBlocked:false,speed:210,offtrack:false};const deps={getRace:()=>race,nearestCourse:()=>c.routeResolvedNear,points:[],eliminationProgressUpdate(){},finishEdgeTolerance:()=>false,finishLinePlane:K.finishLinePlane,trackPoint:()=>({x:0,y:0}),tangent:()=>0,showHint(){},t:x=>x,SND:{sfx(){}}};const P=p.window.TTRRaceProgress.create(deps);
 function step(x,y,phase,options={}){const oldX=c.x,oldY=c.y;const off=Math.abs(y)>107.1;Object.assign(c,{x,y,offtrack:off,routeResolvedNear:{p:phase,distance:Math.abs(y)},gardenRoute:{status:off?'shoulder':'road',penalty:false,wrong:0,mismatch:0},...options});if(off)c.lapGateBlocked=true;race.time+=.05;P.updateCarProgress(c,1/60,oldX,oldY);return c;}
 return {race,c,step};}
function approach(f){f.step(-25,105,.997);f.step(-12,115,.998);f.step(2,116,.0001);}
function returns(f){f.step(13,104,.001);}
test('lawful Garden V2.1 shoulder crossing requires actual re-entry, then credits exactly one lap',()=>{const f=fixture();approach(f);assert.equal(f.c.lapsCompleted,2);assert.equal(f.c.gardenFinishV21.crossed,true);returns(f);assert.equal(f.c.lapsCompleted,3);assert.equal(f.c.done,true);assert.equal(f.c.gardenFinishV21,null);f.step(25,102,.002);assert.equal(f.c.lapsCompleted,3);});
test('no missing checkpoint, wrong direction, teleport, far shoulder, recovery, branch or overdue excursion may earn lap',()=>{
 let f=fixture([true,true,false]);approach(f);returns(f);assert.equal(f.c.lapsCompleted,2);
 f=fixture();f.step(-25,105,.997);f.step(-30,115,.998);f.step(-12,116,.999);f.step(2,116,.0001);returns(f);assert.equal(f.c.lapsCompleted,2);
 f=fixture();f.step(-25,105,.997);f.step(15,116,.001);returns(f);assert.equal(f.c.lapsCompleted,2);
 f=fixture();f.step(-25,105,.997);f.step(-12,125,.998);f.step(-2,140,.999);f.step(12,135,.001);f.step(25,104,.002);assert.equal(f.c.lapsCompleted,2);
 f=fixture();approach(f);f.c.shortcutRespawns=1;returns(f);assert.equal(f.c.lapsCompleted,2);
 f=fixture();approach(f);f.c.gardenCandidate={};returns(f);assert.equal(f.c.lapsCompleted,2);
 f=fixture();approach(f);f.race.time+=1;returns(f);assert.equal(f.c.lapsCompleted,2);
});
test('legacy Garden remains strict; ordinary on-road crossing still counts in either variant',()=>{const old=fixture([true,true,true],false);approach(old);returns(old);assert.equal(old.c.lapsCompleted,2);for(const modern of [false,true]){const f=fixture([true,true,true],modern);f.step(-25,100,.997);f.step(-10,100,.999);f.step(5,100,.0005);assert.equal(f.c.lapsCompleted,3);}});
