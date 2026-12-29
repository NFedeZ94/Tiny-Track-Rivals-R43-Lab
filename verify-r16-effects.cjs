'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),test=require('node:test');
const src=fs.readFileSync('site/assets/palco3d/palco3d.js','utf8');
test('timed table and bridge falls use existing authoritative durations, animate a complete vertical-axis spin',()=>{
 const a=src.indexOf('function ttrR16FallState('),b=src.indexOf('function Ym(n)',a),ctx=vm.createContext({Ce:(x,a,b)=>Math.max(a,Math.min(b,x)),me:x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)}});
 vm.runInContext(src.slice(a,b)+';this.fall=ttrR16FallState;this.celebrate=ttrR16CelebrationPose;',ctx);
 for(const duration of [1.22,1.4]){
  let f=ctx.fall(null,duration,0,2,.75,-8.2);assert.equal(f.p,0);assert.equal(f.startY,2);assert.equal(f.startA,.75);assert.equal(f.dir,-1);
  f=ctx.fall(f,(duration+.63)/2,0,1.5);assert(Math.abs(f.p-.5)<1e-8);
  f=ctx.fall(f,.63,0,0);assert.equal(f.p,1);assert.equal(f.startY,2);assert.equal(f.startA,.75);assert.equal(f.dir,-1);
 }
 let f=ctx.fall(null,0,.48,1);f=ctx.fall(f,0,.24,.8);assert(Math.abs(f.p-.5)<1e-8);assert.equal(ctx.fall(f,0,0,0),null);
 assert(src.includes('car.rotation.set(0,-(q.startA+q.dir*2*Math.PI*q.p),0'));assert(src.includes('q.puff=true;ttrR16FallBurst'));assert(src.includes('ghost.rotation.set(0,-(fall.a+fall.dir*2*Math.PI'));assert(src.includes('o.r16Fall=o.affonda?null:ttrR16FallState'));
});
test('elimination winner model backflip is a visual-only full rotation above unchanged position',()=>{
 const a=src.indexOf('function ttrR16FallState('),b=src.indexOf('function Ym(n)',a),ctx=vm.createContext({Ce:(x,a,b)=>Math.max(a,Math.min(b,x)),me:x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)}});
 vm.runInContext(src.slice(a,b)+';this.celebrate=ttrR16CelebrationPose;',ctx);
 let first=ctx.celebrate(1.56,.7),mid=ctx.celebrate(.78,.7),last=ctx.celebrate(0,.7);
 assert.equal(first.theta,0);assert.equal(first.lift,0);assert(Math.abs(mid.theta-Math.PI)<1e-8);assert(mid.lift>1);
 assert(Math.abs(last.theta-2*Math.PI)<1e-8);assert(Math.abs(last.lift)<1e-8);
 assert(src.includes('car.rotation.z+=q.theta'));assert(src.includes("v.c?.elimCelebration>0&&!v.via"));
});
test('drift smoke is rear-anchored, gated and uses preallocated pool with a separate PRNG; instant fall ghost never receives input',()=>{
 assert(src.includes('u=56,d=Array.from'));
 assert(src.includes('driftRandom=Sr(161616)'));
 assert(src.includes('W.partita&&!A.via&&!A.c?.done&&A.deriva>.14'));
 assert(src.includes('back=(W.lungo||1)*.52'));assert(src.includes('driftLimit=64'));assert(src.includes('driftAlpha=length(instanceMatrix[2].xyz)'));assert(src.includes('1.-smoothstep(.58,1.,length(q))'));assert(src.includes('life:.48+driftRandom()*.14'));assert(src.includes('strength:.52+.20*strength'));assert(src.includes('driftMesh.visible=active'));assert(src.includes('P.y+=dt*P.rise'));assert(src.includes('size*1.18,size*1.24'));assert(src.includes('A.fumaSide=-(A.fumaSide||1)'));
 assert(src.includes("l.lastPenaltyReason==='bordo-3d'"));
 assert(src.includes('o.r16EdgeGhost.p+h/.58'));
 assert(src.includes('ghost.visible=false'));
 assert(src.includes('u.remove(pe.userData.r16EdgeMesh)'));
});
for(const p of ['site/js/04-assets.js','site/lab-r22d/js/04-assets.js'])test(p+' fallback preserves historic yaw-only fall',()=>{
 const s=fs.readFileSync(p,'utf8');assert(s.includes('const proj=Math.cos(flip*2*Math.PI)'));assert(!s.includes('ctx.rotate(flip*2*Math.PI)'));assert(!s.includes('roll=Math.cos(p*2*Math.PI)'));
});
