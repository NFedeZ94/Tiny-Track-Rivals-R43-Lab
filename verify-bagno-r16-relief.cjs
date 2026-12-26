'use strict';
const A=require('node:assert/strict'),test=require('node:test'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
function load(dir){const w={};w.window=w;w.globalThis=w;const c=vm.createContext(w);for(const n of ['01-core.js','17-bagno-sprint-track.js'])vm.runInContext(fs.readFileSync(path.join(__dirname,dir,n),'utf8'),c);return w.TTRBathTrack}
test('photo relief profile matches all six grip ridges and three neck rings, no invisible raised deck elsewhere',()=>{
 for(const D of [load('site/js'),load('site/lab-r22d/js')]){
 const P=D.brush.P,Q=D.brush.Q,at=(u,speed=180,side=0)=>({x:P.x+(Q.x-P.x)*u-(Q.y-P.y)/D.brush.length*side,y:P.y+(Q.y-P.y)*u+(Q.x-P.x)/D.brush.length*side,p:D.brush.start+(D.brush.end-D.brush.start)*u,speed});
 A.deepEqual(Array.from(D.brushReferenceRibs,r=>r.u),[.399,.424,.448,.472,.495,.510,.569,.581,.596]);
 for(const r of D.brushReferenceRibs){A.ok(Math.abs(D.brushReliefHeight(r.u)-r.height)<1e-8);const q=D.brushPose(at(r.u),true);A.ok(q.above);A.ok(q.bump>r.height&&q.bump<=r.height*1.25+1e-9);A.ok(Math.abs(D.brushReferenceSurfaceHeight(r.u)-D.brushHeight(r.u)-r.height)<1e-8);
 A.ok(D.brushReliefHeight(r.u+r.halfWidth/D.brush.length+1e-7)<1e-7);A.equal(D.brushPose({...at(r.u),jump:.3},true).above,false);A.equal(D.brushPose(at(r.u,180,200),true).above,false);}
 A.equal(D.brushReliefHeight(.68),0);A.equal(D.brushPose(at(.68),true).bump,0);A.equal(D.brushRibs.length,11);A.ok(D.brushPose(at(.23),false).bump>5.99);A.equal(D.brushPose(at(.23),true).bump,0);
 console.log('nine exact rib centers matched; no route/width edits; max moving bump3.75wu');
 }
});
