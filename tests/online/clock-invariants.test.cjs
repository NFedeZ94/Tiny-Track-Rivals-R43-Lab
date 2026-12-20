'use strict';
const {test}=require('node:test');
const a=require('node:assert/strict');
const path=require('node:path');
const {loadNet,assertClock,episodes,episodeSummary,quantile}=require('../../scripts/online-aa.cjs');
const runtime=process.env.TTR_AA_RUNTIME||path.resolve(__dirname,'../../build/runtime');
// Helpers can be checked in isolation without a checkout; full run always uses real runtime.
test('episode grouping, wall/nominal durations and right censoring',()=>{
 const e=episodes();e.observe(false,0);e.observe(true,16);e.observe(true,32);e.observe(false,48);e.observe(true,64);const rows=e.finish(80);
 a.equal(rows.length,2);a.equal(rows[0].durationMs,32);a.equal(rows[0].frames,2);a.equal(rows[1].censored,true);a.equal(episodeSummary(rows).durationMs,48);a.equal(quantile([1,4,3,2],.95),4);a.equal(quantile([],.95),null);
});
test('real remote/local clocks never retreat and stay inside their horizons (remote 180ms RETE-R1, local 100ms)',()=>{
 const N=loadNet(runtime);const t=N.timeline();let tick=0,lastRemote=null,lastLocal=null;
 // A long deliberate gap exercises the actual heldFrames branch, not merely a smooth trace.
 for(let now=0;now<6000;now+=1000/60){if(now<1000||now>1500){if(tick===0||Math.floor(now/50)>Math.floor((now-1000/60)/50)){tick=Math.max(tick+3,Math.floor(now/50)*3);a.ok(N.observe(t,tick,now));}}
  if(t.lastTick===null)continue;const latest=t.lastTick*1000/60,r=N.playback(t,now,1/60),l=N.localPlayback(t,now,70,1/60);assertClock(lastRemote,r,latest,N.REMOTE_EXTRA_MS);assertClock(lastLocal,l,latest,100);a.equal(N.REMOTE_EXTRA_MS,180);lastRemote=r;lastLocal=l;}
 a.ok(t.heldFrames>0);a.ok(t.localHeldFrames>0);a.ok(t.delay>=95&&t.delay<=280);a.equal(N.observe(t,t.lastTick,6001),false);
});
test('fixed high-debt local clock cap 75ms and replay caps 100/70/55ms',()=>{
 const N=loadNet(runtime),t=N.timeline();N.observe(t,60,1000);let prev=null;
 for(let i=0;i<60;i++){let p=N.localPlayback(t,1000+i*1000/60,70,1/60,251);assertClock(prev,p,1000,75);prev=p;}
 a.equal(N.replayLead(60,2000,70,0,false),100);a.equal(N.replayLead(60,2000,70,0,true),70);a.equal(N.replayLead(60,2000,70,251,true),55);
});
test('real pose bounds: ordinary 100ms, special remote/discontinuous 35ms, eligible local flight <=150ms',()=>{
 const N=loadNet(runtime),make=(ms,x,visual={})=>({ms,x,y:0,a:0,s:100,vx:0,vy:0,visual});
 const ordinary=[make(0,0),make(50,5)];let p=N.pose(ordinary,1000,100,false);a.ok(Math.abs(p.x-15)<1e-8);
 const special=[make(0,0,{onBridge:true}),make(50,5,{onBridge:true})];p=N.pose(special,1000,100,false);a.ok(Math.abs(p.x-8.5)<1e-8);
 const falling=[make(0,0,{tableFalling:1}),make(50,5,{tableFalling:1})];p=N.pose(falling,1000,150,true);a.ok(Math.abs(p.x-8.5)<1e-8);
 const flight=[make(0,0,{onBridge:true,jump:.3}),make(50,5,{onBridge:true,jump:.25})];a.equal(N.breakfastFlightLimit(flight),150);p=N.pose(flight,1000,150,true);a.ok(Math.abs(p.x-20)<1e-8);a.ok(p.visual.jump>0);
 a.equal(N.breakfastFlightLimit(special),100);
 let prev=50;for(let i=0;i<100;i++){const value=N.localHorizon(prev,1000,50,1/60,true,150);assertClock(prev,value,50,150);prev=value;}
});
test('RETE-R1: interpolation reserve follows the snapshot spacing (20 Hz 95 ms as before, 30 Hz 78 ms)',()=>{
 const N=loadNet(runtime);
 for(const [ticks,expected] of [[3,95],[2,1000/30+45]]){const t=N.timeline();let tick=0;for(let now=0;now<5000;now+=1000/60){if(Math.round(now/(1000/60))%ticks===0){tick+=ticks;N.observe(t,tick,now+8);}}a.ok(Math.abs(t.delay-expected)<.5,`${ticks} ticks: ${t.delay}`);}
});
test('RETE-R1: ordinary rivals extrapolate up to 180 ms, the local car stays at 100 ms',()=>{
 const N=loadNet(runtime),make=(ms,x)=>({ms,x,y:0,a:0,s:100,vx:0,vy:0,visual:{}});const frames=[make(0,0),make(50,5)];
 a.ok(Math.abs(N.pose(frames,1000,N.REMOTE_EXTRA_MS,false).x-23)<1e-8);a.ok(Math.abs(N.pose(frames,1000,N.REMOTE_EXTRA_MS,true).x-15)<1e-8);
});
test('RETE-R1: per-rival follow clock may run to latest+180 ms with the historical 90 ms catch-up rule',()=>{
 const N=loadNet(runtime);
 a.ok(Math.abs(N.followPlayback(1000,1150,1100,1/60)-1018)<1e-9);
 a.ok(Math.abs(N.followPlayback(1100,1250,1180,1/60,false,1000)-1118)<1e-9);
 a.equal(N.followPlayback(1170,1250,1180,1/60,false,1000),1180);
 a.ok(Math.abs(N.followPlayback(1000,1150,1180,1/60,false,1000)-1018)<1e-9);
});
