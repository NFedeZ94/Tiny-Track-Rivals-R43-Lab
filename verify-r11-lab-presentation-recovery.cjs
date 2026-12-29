'use strict';
const fs=require('fs'),vm=require('vm'),test=require('node:test'),assert=require('node:assert/strict');
const s=fs.readFileSync('site/lab-r22d/js/06-game-legacy.js','utf8');
const body=s.slice(s.indexOf('function onlineLabRecoverPresentation('),s.indexOf('function onlineGuestStep('));
const recover=vm.runInNewContext(body+'\nonlineLabRecoverPresentation');
const make=()=>({r:{online3d:{recupera:true},countdown:0,cars:[{netPrediction:{},netRemoteCorrection:{},netPoseMs:0,netRemoteTarget:0}]},t:{offset:1000,lastTick:600,lastAt:11000,delay:140,play:1000,localPlay:1000}});
test('foreground stalled negotiated client catches up only to buffered snapshot target',()=>{const {r,t}=make();assert.equal(recover(r,t,11040,true,false),true);assert.equal(t.play,9900);assert.equal(t.localPlay,9900);assert.equal(r.cars[0].netPoseMs,9900);assert.equal(r.cars[0].netPrediction,null);assert.equal(recover(r,t,11040,true,false),false);});
test('legacy, hidden, paused countdown, resume and stale state never rebase',()=>{for(const configure of [(r,t)=>r.online3d=null,(r,t)=>r.online3d={},(r,t)=>r.countdown=2,(r,t)=>t.lastAt=10000]){const {r,t}=make();configure(r,t);assert.equal(recover(r,t,11040,true,false),false);assert.equal(t.play,1000);}for(const [fg,resume] of [[false,false],[true,true]]){const {r,t}=make();assert.equal(recover(r,t,11040,fg,resume),false);assert.equal(t.play,1000);}});
test('slow frames do not move beyond latest authoritative snapshot and retain delay',()=>{const {r,t}=make();for(let i=0;i<30;i++){const now=11000+i*330;t.lastAt=now;t.lastTick=600+Math.round(i*19.8);recover(r,t,now,true,false);assert(t.play<=t.lastTick*1000/60);assert(t.play<=now-t.offset-t.delay);assert(t.lastTick>=600);}});
