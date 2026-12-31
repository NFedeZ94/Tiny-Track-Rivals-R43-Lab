'use strict';
// ONE ONLINE RACE IN A THREAD OF ITS OWN (R48). Physics, computer drivers and snapshots of a race run here; the thread that talks to the phones only passes on
// controls and bytes. Before, everything shared one loop: with several races, building a new one (0.7–3.6 s) froze all the others.
// Same engine, same 60 steps a second, same snapshots, same limits as race/service/scheduler.cjs. After a race the thread waits for the next one, engine already read.
const {parentPort,workerData}=require('node:worker_threads'),{performance}=require('node:perf_hooks');
const {snapshotDeadline}=require('./r45-paced-loop.cjs'),Automation=require('./r45-automation-review.cjs'),createEncoder=require('./r48-snapshot-encoder.cjs');
const {readFileSync}=require('node:fs'),{hz,fast,compact,cpuStat,still=60000}=workerData,DT=1000/60,SNAPSHOT=1000/hz,post=(m,move)=>parentPort.postMessage(m,move);
const ENGINES={today:()=>require('./r45-bagno-r11-online-lab.cjs').makeFactory(),palco:()=>require('./r45-palco-engine.cjs').makeFactory(),usual:()=>require('./engine.cjs').makeFactory()},made={};
const plain=x=>x===undefined?null:JSON.parse(JSON.stringify(x));
let race=null,timer=null;
// Every race lives in a context of its own, some thirty megabytes, and by itself the collector would let a dozen of them pile up. Between a race and the next the thread
// has nothing to do: it cleans up then, and the memory of a thread stays that of one race.
const clean=(()=>{try{const v8=require('node:v8');v8.setFlagsFromString('--expose-gc');const gc=require('node:vm').runInNewContext('gc');v8.setFlagsFromString('--no-expose-gc');return ()=>gc();}catch{return ()=>{};}})();
// The processor time the hosting has held back so far, if it says so: it belongs in the report of a race that ran badly.
const throttled=()=>{if(!cpuStat)return null;try{const s=readFileSync(cpuStat,'utf8');return {periods:+(/nr_throttled (\d+)/.exec(s)?.[1]??0),ms:+(/throttled_usec (\d+)/.exec(s)?.[1]??0)/1000};}catch{return null;}};

function open({id,kind,config,watched}){
 const began=performance.now(),sim=(made[kind]??=ENGINES[kind]())(config),state=plain(sim.state());
 race={id,sim,capacity:config.capacity,elimination:config.elimination===true,encode:createEncoder({hz,fast,compact}),running:false,full:false,seen:{},
  pilots:new Map(config.members.map(m=>[m.slot,{seq:-1,pending:null,ctl:null,away:false,moved:0,automation:watched.includes(m.slot)?Automation.create():null}])),
  accum:0,avgStep:1,late:null,tick:-1,samples:{step:[],loop:[],input:[]},coalesced:0,
  metrics:{steps:0,snapshots:0,maxBatchMs:0,maxDebtMs:0,batchMs:0,batches:0,avgStepMs:null,batchPerStepP95Ms:null,loopP95Ms:null,loopMaxMs:0,snapshotBuildMs:0,maxSnapshotBuildMs:0,snapshotBytes:0,
   wirePayloadBytes:0,wireDeltaFrames:0,wireFullFrames:0,skippedSlowPeers:0,skippedSnapshots:0,coalescedInputs:0,appliedInputs:0,inputQueueP95Ms:null,cpuMsPerSec:null,hostCpuMsPerSec:null,overloadWarnings:0,thread:1}};
 post({t:'ready',id,initialGrid:plain(sim.initialGrid?.()??null),state,initMs:performance.now()-began});
}
function run(){
 const r=race;r.sim.loaded();r.running=true;r.last=performance.now();r.next=r.last+SNAPSHOT;r.second=r.last;r.util=performance.eventLoopUtilization();r.host=process.cpuUsage();r.held=throttled();for(const p of r.pilots.values())p.moved=r.last;wake(performance.now()+DT);
}
// Wake on the boundary of the 60 Hz step; a late wake starts counting again from now instead of running after the lost ones (the physics never loses time: see `accum`).
function wake(due){
 timer=setTimeout(()=>{timer=null;if(!race?.running)return;guard(pass);if(!race?.running)return;const now=performance.now();let next=due+DT;if(now-next>100)next=now+DT;wake(next);},Math.max(0,due-performance.now()+.3));
}
function stop(){clearTimeout(timer);timer=null;if(race)race.running=false;}
const sample=(a,v)=>{if(a.length>=180)a.shift();a.push(v);},p95=a=>a.length?+a.slice().sort((x,y)=>x-y)[Math.ceil(a.length*.95)-1].toFixed(3):null;
const finite=c=>Number.isFinite(c.x)&&Number.isFinite(c.y)&&Number.isFinite(c.a)&&Number.isFinite(c.s)&&Number.isFinite(c.p);

function pass(){
 const r=race,m=r.metrics,now=performance.now(),elapsed=Math.max(0,now-r.last);r.last=now;r.accum+=elapsed;
 sample(r.samples.loop,elapsed);m.loopMaxMs=Math.max(m.loopMaxMs,elapsed);m.maxDebtMs=Math.max(m.maxDebtMs,r.accum);
 if(r.accum>1500){
  if(r.late===null){r.late=now;m.overloadWarnings++;}
  if(r.accum>3000||now-r.late>3000){stop();post({t:'overload',id:r.id,metrics:m,debt:r.accum});return;}
 }else if(r.accum<500)r.late=null;
 const n=Math.min(6,Math.max(1,Math.floor(10/Math.max(.25,r.avgStep))),Math.floor((r.accum+1e-6)/DT));
 if(n){
  for(const [slot,p] of r.pilots){if(!p.pending||p.away)continue;const i=p.pending;p.pending=null;if(!p.ctl||p.ctl.steer!==i.ctl.steer||p.ctl.gas!==i.ctl.gas||p.ctl.brake!==i.ctl.brake)p.moved=now;r.sim.input(slot,i.ctl);p.ctl=i.ctl;p.seq=i.seq;m.appliedInputs++;sample(r.samples.input,performance.now()-i.at);}
  const t=performance.now(),steps=r.sim.step(n),cost=performance.now()-t,actual=Number.isInteger(steps)?steps:n;
  r.accum=Math.max(0,r.accum-actual*DT);m.steps+=actual;m.batches++;m.batchMs+=cost;m.maxBatchMs=Math.max(m.maxBatchMs,cost);
  if(actual){const unit=cost/actual;r.avgStep=.9*r.avgStep+.1*unit;sample(r.samples.step,unit);
   for(const p of r.pilots.values())if(!p.away&&p.automation&&p.ctl)Automation.sample(p.automation,p.ctl.steer,p.ctl.brake,p.ctl.gas,actual);}
 }
 if(now-r.second>=1000){
  const u=performance.eventLoopUtilization(r.util);m.cpuMsPerSec=+(u.active/Math.max(1,now-r.second)*1000).toFixed(2);r.util=performance.eventLoopUtilization();
  const h=process.cpuUsage(r.host);m.hostCpuMsPerSec=+((h.user+h.system)/(now-r.second)).toFixed(2);r.host=process.cpuUsage(); // this race, and the whole server
  const g=throttled();if(g&&r.held){m.cgroupThrottledPeriods=Math.max(0,g.periods-r.held.periods);m.cgroupThrottledMs=Math.max(0,g.ms-r.held.ms);m.cgroupThrottledTotalMs=(m.cgroupThrottledTotalMs||0)+m.cgroupThrottledMs;}r.held=g;
  r.second=now;m.coalescedInputs=r.coalesced;
  // Nobody races a whole minute without touching the controls: that phone has been put down. The room decides what to do.
  for(const [slot,p] of r.pilots)if(!p.away&&now-p.moved>still){p.moved=now;post({t:'still',id:r.id,slot});}
  m.avgStepMs=m.steps?+(m.batchMs/m.steps).toFixed(3):null;m.batchPerStepP95Ms=p95(r.samples.step);m.loopP95Ms=p95(r.samples.loop);m.inputQueueP95Ms=p95(r.samples.input);
 }
 const at=performance.now(),deadline=snapshotDeadline(at,r.next,SNAPSHOT);if(!deadline)return;
 r.next=deadline.next;m.skippedSnapshots+=deadline.missed;photograph(r,deadline);
}
function photograph(r,deadline){
 const m=r.metrics,began=performance.now(),st=r.sim.snapshotState?r.sim.snapshotState():r.sim.state();
 if(!st.cars.every(finite))throw Error('Nonfinite state');
 if(st.tick===r.tick&&!st.finished){m.skippedSnapshots++;return;}
 for(const c of st.cars){const p=r.pilots.get(c.i);if(p&&(c.d||st.countdown>0))p.moved=began;} // waiting for the start, or for the others to finish, is not standing still
 r.tick=st.tick;st.inputAcks=Array.from({length:r.capacity},(_,i)=>r.pilots.get(i)?.seq??-1);m.snapshots++;
 for(const k of ['recoveries','bridgeEvents']){const a=st[k]||[],signature=JSON.stringify(a[a.length-1]||null);if(r.seen[k]===signature&&!st.finished)delete st[k];else r.seen[k]=signature;}
 const every=m.snapshots%hz===1||st.finished;st.server=every?{...m,debtMs:r.accum}:{debtMs:r.accum};
 const s=r.encode(st,m.snapshots,r.full);r.full=false;m.snapshotBytes+=s.jsonBytes;
 const cost=performance.now()-began;m.snapshotBuildMs+=cost;m.maxSnapshotBuildMs=Math.max(m.maxSnapshotBuildMs,cost);
 const move=[];for(const x of [s.delta,s.full])if(x)move.push(x.wire.buffer);
 post({t:'snap',id:r.id,tick:s.tick,previous:s.previous,delta:s.delta,full:s.full,debt:r.accum,missed:deadline.missed,lateness:deadline.lateness,cost,...(every?{metrics:m,camera:r.elimination?plain(st.elimination?.camera):null}:{})},move);
 if(st.finished){
  stop();const state=plain(r.sim.state());
  post({t:'end',id:r.id,state,results:plain(r.sim.results()),diagnostics:r.sim.diagnostics?plain(r.sim.diagnostics()):null,metrics:m,automation:[...r.pilots].filter(([,p])=>p.automation&&!p.away).map(([slot,p])=>[slot,p.automation])});
 }
}
function guard(work,id=race?.id){try{work();}catch(e){stop();race=null;post({t:'error',id,message:String(e?.message||e),stack:String(e?.stack||'').slice(0,1500)});}}
const DO={
 open:m=>open(m),
 run:()=>run(),
 input:m=>{const p=race.pilots.get(m.slot);if(!p)return;if(p.pending)race.coalesced++;p.pending={seq:m.seq,ctl:m.ctl,at:performance.now()};},
 item:m=>post({t:'item',id:race.id,key:m.key,outcome:plain(race.sim.item(m.slot,m.expected))}),
 // A pilot out of the race, for a while or for good: the computer drives, and what was seen of the pilot's hands no longer counts as one piece.
 suspend:m=>{const p=race.pilots.get(m.slot);if(p){p.away=true;p.pending=null;p.ctl=null;if(p.automation)Automation.reset(p.automation);}race.sim.suspend(m.slot);},
 resume:m=>{const p=race.pilots.get(m.slot);if(p){p.away=false;p.pending=null;p.ctl=null;p.moved=performance.now();if(p.automation)Automation.reset(p.automation);}race.sim.resume(m.slot);race.full=true;},
 leave:m=>{race.pilots.delete(m.slot);race.sim.leave(m.slot);},
 full:()=>{race.full=true;},
};
parentPort.on('message',m=>{
 if(m.t==='drop'){if(race?.id===m.id){stop();race=null;}clean();post({t:'idle'});return;}
 if(m.t!=='open'&&race?.id!==m.id)return; // for a race that is already over
 guard(()=>DO[m.t](m),m.id);
});
// Read and prepare the engine of today before anybody needs it.
if(workerData.warm!==false)try{made.today=ENGINES.today();}catch(e){post({t:'cold',message:String(e?.message||e)});}
post({t:'idle'});
