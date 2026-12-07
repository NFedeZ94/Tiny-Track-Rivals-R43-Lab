'use strict';
const assert=require('node:assert/strict'),path=require('node:path'),{performance}=require('node:perf_hooks');
const server=path.resolve(process.argv[2]||'');if(!process.argv[2])throw Error('Provide reconstructed server');
const {makeFactory,TRACKS}=require(path.join(server,'engine.cjs')),make=makeFactory();
const report=[];
for(const track of TRACKS)for(const capacity of [2,4,6,8]){
 const config={track,capacity,members:Array.from({length:2},(_,slot)=>({slot,car:(TRACKS.indexOf(track)*2+slot)%20,name:'QA'+slot})),elimination:true};
 const e=make(config);e.loaded();const start=performance.now();
 for(let tick=0;tick<240;tick+=10){e.input(0,{steer:0,gas:true,brake:false});e.input(1,{steer:tick%30===0?1:0,gas:true,brake:false});assert.equal(e.step(10),10);}
 const s=e.state();assert.equal(s.trackId,track);assert.equal(s.cars.length,capacity);assert.equal(s.elimination.goal,3);assert.equal(s.elimination.points.length,capacity);assert.equal(s.elimination.round,1);assert.equal(s.tick,240);assert(s.cars.every(c=>[c.x,c.y,c.a,c.s,c.p].every(Number.isFinite)));assert([s.elimination.camera.x,s.elimination.camera.y,s.elimination.camera.halfW,s.elimination.camera.halfH].every(Number.isFinite));
 e.suspend(1);e.step(30);e.resume(1);e.input(1,{steer:-1,gas:true,brake:false});e.step(30);assert.equal(e.state().tick,300);
 const row={track,capacity,ticks:300,msPerTick:+((performance.now()-start)/300).toFixed(3)};report.push(row);console.log(JSON.stringify(row));
}
assert.equal(report.length,48);console.log('PASS 48 actual engine elimination configurations, suspend/resume and first 300 ticks; no full match or live latency assertion.');
