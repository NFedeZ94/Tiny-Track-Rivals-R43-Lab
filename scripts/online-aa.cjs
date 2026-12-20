'use strict';
// FASE 3B. Laboratory only: no accounts, cloud, public network or runtime writes.
const net=require('node:net');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const assert=require('node:assert/strict');
const crypto=require('node:crypto');
const {performance}=require('node:perf_hooks');
const SEEDS=[26001,36001,46001,56001,66001];
const SCENARIOS=[
 {name:'locale',rtt:0,jitter:0,stallChance:0,stallMs:0},
 {name:'30ms-stabile',rtt:30,jitter:2,stallChance:0,stallMs:0},
 {name:'70ms-stabile',rtt:70,jitter:5,stallChance:0,stallMs:0},
 {name:'70ms-variabile',rtt:70,jitter:12,stallChance:.005,stallMs:180}
];
const STEP=1000/60, DURATION=20000, WARMUP=3200;
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
function quantile(a,p){if(!a.length)return null;return [...a].sort((x,y)=>x-y)[Math.max(0,Math.ceil(a.length*p)-1)];}
const max=a=>a.length?Math.max(...a):null;
function rng(seed){return()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};}
function loadNet(root){const file=path.join(root,'site/lab-r22d/js/21-online-netcode.js');const src=fs.readFileSync(file,'utf8');const ctx={window:{}};vm.runInNewContext(src,ctx,{filename:file});return ctx.window.TTROnlineNet;}
function assertClock(prev,value,latest,cap){assert.ok(Number.isFinite(value));assert.ok(prev===null||value>=prev-1e-6,'clock backwards');assert.ok(value<=latest+cap+1e-6,'clock exceeds horizon');}
// Wall duration = time from first held callback through first non-held callback
// (or measurement end); nominal duration is separately reported at 60 Hz.
function episodes(){let open=null;const list=[];return {observe(held,at){if(held){if(!open)open={startMs:at,frames:0};open.frames++;}else if(open){list.push({...open,endMs:at,durationMs:at-open.startMs,censored:false});open=null;}},finish(at){if(open){list.push({...open,endMs:at,durationMs:at-open.startMs,censored:true});open=null;}return list.map(x=>({...x,nominalMs:x.frames*STEP}));}};}
function episodeSummary(list){return {count:list.length,durationMs:list.reduce((n,x)=>n+x.durationMs,0),maxMs:list.length?Math.max(...list.map(x=>x.durationMs)):0,nominalMs:list.reduce((n,x)=>n+x.nominalMs,0),censored:list.filter(x=>x.censored).length};}
// Same ordered byte relay as RC33: stalls are per TCP read, NOT packet loss.
async function relay(port,s,seed){
 const sockets=new Set(),timers=new Set();let serial=0;
 const stats={stalls:0,bytes:0,maxQueue:0,overflow:0,reads:0};
 const server=net.createServer(client=>{
  const upstream=net.connect(port,'127.0.0.1');client.setNoDelay(true);upstream.setNoDelay(true);
  sockets.add(client);sockets.add(upstream);
  const clean=()=>{client.destroy();upstream.destroy();sockets.delete(client);sockets.delete(upstream);};
  for(const sock of [client,upstream]){sock.on('error',clean);sock.on('close',clean);}
  function lane(src,dst){let queue=[],pending=0,timer=null,lastDue=0,blocked=false;const rand=rng(seed+ ++serial*977);
   function pump(){if(timer||blocked||!queue.length||dst.destroyed)return;
    timer=setTimeout(()=>{timers.delete(timer);timer=null;if(dst.destroyed)return;const now=performance.now();
     while(queue.length&&queue[0].due<=now+1){const x=queue.shift();pending-=x.data.length;if(!dst.write(x.data)){blocked=true;dst.once('drain',()=>{blocked=false;pump();});return;}}
     pump();},Math.max(1,queue[0].due-performance.now()));timers.add(timer);
   }
   src.on('data',data=>{stats.reads++;stats.bytes+=data.length;let delay=Math.max(0,s.rtt/2+(rand()*2-1)*s.jitter);if(rand()<s.stallChance){stats.stalls++;delay+=s.stallMs;}const due=Math.max(lastDue,performance.now()+delay);lastDue=due;pending+=data.length;stats.maxQueue=Math.max(stats.maxQueue,pending);if(pending>2*1024*1024){stats.overflow++;return clean();}queue.push({data,due});pump();});
   src.on('close',()=>{if(timer){clearTimeout(timer);timers.delete(timer);timer=null;}queue=[];});
  }
  lane(client,upstream);lane(upstream,client);
 });
 await new Promise((ok,fail)=>{server.once('error',fail);server.listen(0,'127.0.0.1',ok);});
 return {port:server.address().port,stats,close:async()=>{for(const t of timers)clearTimeout(t);for(const sock of sockets)sock.destroy();await new Promise(r=>server.close(r));}};
}
function sample(r,tick){return {x:r.x,y:r.y,a:r.a,s:r.tf||r.bt?0:r.s,ms:tick*STEP,vx:(r.svx||0)+(r.hvx||0),vy:(r.svy||0)+(r.hvy||0),visual:{height:r.height??null,gardenBranch:r.gb||null,gardenFallLatched:!!r.gfl,jump:r.j,onBridge:!!r.db,boxTransit:r.bt||0,tableFalling:r.tf||0,bridgeFalling:r.bf||0,oilSpin:r.os||0,hitYaw:r.hy||0,wheelPhase:r.wp||0,boost:r.bo||0}};}
function createPeer({port,slot,N,B,W,s,shared}){
 let assignedSlot=slot;
 const ws=new WebSocket(`ws://127.0.0.1:${port}/ws-r16`);ws.binaryType='arraybuffer';
 const wire=W.decoder(),messages=[],pending=new Map(),pingAt=new Map(),clock=N.timeline();
 const histories=new Map(),prior=new Map(),corrections=new Map();
 const raw={snapshots:[],frames:[],acks:[],pings:[],remoteRebases:[],localPoseRebases:[],residuals:[]};
 const remoteEpisodes=episodes(),localEpisodes=episodes();
 let errors=[],lastTick=null,lastArrival=null,lastAck=-1,powerAck=0,prevRemote=null,prevLocal=null,lastFrame=null,teleports=0,binary=0,json=0;
 let warmSnapshots=0,warmFrames=0,measurementStart=null,peak=0;
 const send=d=>ws.send(JSON.stringify({...d,ruleset:'R45-DRIVING-C6'}));
 function error(e){if(errors.length<30)errors.push(String(e?.message||e));}
 ws.onerror=()=>error('WebSocket error');
 ws.onclose=()=>{if(!shared.closing)error('unexpected close');};
 ws.onmessage=e=>{try{
  let m=typeof e.data==='string'?JSON.parse(e.data):B.decode(e.data);if(!m)throw Error('binary decode failed');
  if(m.type==='snapshot'||m.type==='snapshot_delta'){
   if(shared.measuring){if(typeof e.data==='string')json++;else binary++;}
   m=wire.decode(m);if(!m)throw Error('delta decode failed');const state=m.state,now=performance.now();
   if(lastTick!==null&&state.tick<=lastTick)throw Error('snapshot tick order');lastTick=state.tick;
   if(shared.warming||shared.measuring){
    const gap=lastArrival===null?null:now-lastArrival;lastArrival=now;
    assert.ok(N.observe(clock,state.tick,now));
    if(shared.warming)warmSnapshots++;
    if(shared.measuring){peak=Math.max(peak,clock.delay);raw.snapshots.push({atMs:now-shared.begin,tick:state.tick,gapMs:raw.snapshots.length?gap:null,bufferMs:clock.delay,jitterMs:clock.jitter,debtMs:state.server?.debtMs??null});}
    for(const r of state.cars){if(![r.x,r.y,r.a,r.s].every(Number.isFinite))continue;
     const f=histories.get(r.i)||[],old=prior.get(r.i),isLocal=r.i===assignedSlot,point=sample(r,state.tick);
     if(old&&(r.sr||0)>(old.sr||0)){f.length=0;corrections.delete(r.i);if(shared.measuring)teleports++;}
     const target=isLocal?clock.localPlay:clock.play;
     if(f.length&&target!==null){const c=N.rebase(f,point,target,corrections.get(r.i),isLocal,false);if(c){corrections.set(r.i,c);if(shared.measuring)(isLocal?raw.localPoseRebases:raw.remoteRebases).push({atMs:now-shared.begin,tick:state.tick,car:r.i,error:Math.hypot(c.x,c.y),yawRad:Math.abs(c.a)});}}
     f.push(point);if(f.length>20)f.shift();histories.set(r.i,f);prior.set(r.i,r);
    }
   }
   if(shared.measuring||shared.draining){const ack=state.inputAcks?.[assignedSlot];if(Number.isSafeInteger(ack)){if(ack<lastAck)throw Error('ack backwards');if(shared.measuring&&pending.has(ack))raw.acks.push(now-pending.get(ack));for(const seq of pending.keys())if(seq<=ack)pending.delete(seq);lastAck=ack;}}
   if(!shared.measuring&&!shared.draining&&messages.length<200)messages.push(m);return;
  }
  if(m.type==='pong'&&pingAt.has(m.seq)){if(shared.measuring)raw.pings.push(performance.now()-pingAt.get(m.seq));pingAt.delete(m.seq);}
  if(m.type==='action_ack')powerAck++;
  if(m.type==='error')error(m.message||'server error');
  if(messages.length<200)messages.push(m);
 }catch(e){error(e);}};
 async function wait(type,fn=()=>true){const end=performance.now()+15000;while(performance.now()<end){if(errors.length)throw Error(errors.join('; '));const k=messages.findIndex(x=>x.type===type&&fn(x));if(k>=0)return messages.splice(k,1)[0];await sleep(10);}throw Error(`timeout ${type} slot ${slot}`);}
 function render(){if((!shared.warming&&!shared.measuring)||clock.lastTick===null)return;try{
  const now=performance.now(),at=now-shared.begin,latest=clock.lastTick*STEP;
  // Match RC33: fixed nominal render dt and configured RTT; debt is observed,
  // not fed into this historical clock test. Not the browser frame loop.
  const remote=N.playback(clock,now,1/60),local=N.localPlayback(clock,now,s.rtt,1/60);
  assertClock(prevRemote,remote,latest,100);assertClock(prevLocal,local,latest,100);
  const rh=prevRemote!==null&&remote<=prevRemote+1e-6,lh=prevLocal!==null&&local<=prevLocal+1e-6;
  let residualMax=0;for(const c of corrections.values()){N.decay(c,1/60);residualMax=Math.max(residualMax,Math.hypot(c.x,c.y));}
  if(shared.warming)warmFrames++;
  if(shared.measuring){
  remoteEpisodes.observe(rh,at);localEpisodes.observe(lh,at);
  peak=Math.max(peak,clock.delay);raw.residuals.push(residualMax);
  raw.frames.push({atMs:at,tick:clock.lastTick,renderGapMs:raw.frames.length&&lastFrame!==null?now-lastFrame:null,ageMs:now-clock.lastAt,remoteHeld:rh,localHeld:lh,remoteLeadMs:remote-latest,localLeadMs:local-latest,reserveMs:latest-remote,lagMs:Math.max(0,now-clock.offset-remote),bufferMs:clock.delay});
  }
  prevRemote=remote;prevLocal=local;lastFrame=now;
 }catch(e){error(e);}}
 function beginMeasurement(){
  assert.ok(warmSnapshots>=20&&warmFrames>=20,`cold peer ${assignedSlot}: ${warmSnapshots}/${warmFrames}`);
  assert.ok(clock.offset!==null&&Number.isFinite(clock.play)&&Number.isFinite(clock.localPlay)&&histories.size>0,'uninitialized warmup');
  assert.ok(raw.frames.length===0&&raw.snapshots.length===0,'warmup leaked into measurement');
  // Preserve all adaptive state, histories, corrections, prior clocks and arrival timestamps.
  // Counter baselines implement a logical reset; no adaptive state is reset.
  measurementStart={snapshots:warmSnapshots,frames:warmFrames,tick:clock.lastTick,play:clock.play,localPlay:clock.localPlay,bufferMs:clock.delay,reserveMs:clock.reserve,ageMs:performance.now()-clock.lastAt,heldFrames:clock.heldFrames,localHeldFrames:clock.localHeldFrames,underruns:clock.underruns};
  peak=clock.delay;
 }
 function stop(at){const re=remoteEpisodes.finish(at),le=localEpisodes.finish(at);const gaps=raw.snapshots.map(x=>x.gapMs).filter(Number.isFinite),frames=raw.frames;
  const correctionsSummary=a=>({samples:a.length,p95:quantile(a.map(x=>x.error),.95),p99:quantile(a.map(x=>x.error),.99),max:max(a.map(x=>x.error))});
  const held=frames.filter(x=>x.remoteHeld),localHeld=frames.filter(x=>x.localHeld);
  assert.ok(measurementStart);assert.equal(held.length,clock.heldFrames-measurementStart.heldFrames);assert.equal(localHeld.length,clock.localHeldFrames-measurementStart.localHeldFrames);
  return {slot:assignedSlot,warmup:measurementStart,metrics:{snapshots:raw.snapshots.length,frames:frames.length,gapP95Ms:quantile(gaps,.95),gapP99Ms:quantile(gaps,.99),gapMaxMs:max(gaps),heldFrames:held.length,localHeldFrames:localHeld.length,heldPct:frames.length?100*held.length/frames.length:null,localHeldPct:frames.length?100*localHeld.length/frames.length:null,holdEpisodes:episodeSummary(re),localHoldEpisodes:episodeSummary(le),reserveP05Ms:quantile(frames.map(x=>x.reserveMs),.05),bufferP95Ms:quantile(frames.map(x=>x.bufferMs),.95),bufferPeakMs:peak,ackP95Ms:quantile(raw.acks,.95),ackSamples:raw.acks.length,pingP95Ms:quantile(raw.pings,.95),pingSamples:raw.pings.length,remoteLagP95Ms:quantile(frames.map(x=>x.lagMs),.95),remoteRebase:correctionsSummary(raw.remoteRebases),localPoseRebase:correctionsSummary(raw.localPoseRebases),residualMaxP95:quantile(raw.residuals,.95),browserPredictionCorrectionP95:null,renderGapP95Ms:quantile(frames.map(x=>x.renderGapMs).filter(Number.isFinite),.95),renderGapMaxMs:max(frames.map(x=>x.renderGapMs).filter(Number.isFinite)),heldAtCapFrames:held.filter(x=>x.remoteLeadMs>=100-1e-5).length,localHeldAtCapFrames:localHeld.filter(x=>x.localLeadMs>=100-1e-5).length,heldAgeP95Ms:quantile(held.map(x=>x.ageMs),.95),localHeldAgeP95Ms:quantile(localHeld.map(x=>x.ageMs),.95),staleAgeFrames:frames.filter(x=>x.ageMs>350).length,underrunFrames:clock.underruns-measurementStart.underruns,teleports,binaryFrames:binary,jsonFrames:json},episodes:{remote:re,local:le},raw};}
 return {get slot(){return assignedSlot;},assign(v){assert.ok(Number.isInteger(v)&&v>=0&&v<8);assignedSlot=v;},ws,send,wait,render,beginMeasurement,stop,pending,pingAt,errors,get lastAck(){return lastAck;},get powerAck(){return powerAck;}};
}
async function run(root,s,seed,copy,pair){
 const N=loadNet(root),B=require(path.join(root,'site/lab-r22d/js/snapshot-binary.js')),W=require(path.join(root,'site/lab-r22d/js/snapshot-wire.js'));
 const {createService}=require(path.join(root,'race/server.js'));
 const svc=createService({allowNoOrigin:true}),peers=[],shared={warming:false,measuring:false,draining:false,closing:false,begin:0};let proxy,timer;
 try{
  await new Promise((ok,fail)=>{svc.server.once('error',fail);svc.server.listen(0,'127.0.0.1',ok);});
  proxy=await relay(svc.server.address().port,s,seed);
  const peer=slot=>{const p=createPeer({port:proxy.port,slot,N,B,W,s,shared});peers.push(p);return p;};
  const host=peer(0);const hello=await host.wait('hello');assert.equal(hello.protocol,'ttr-r45-1');assert.equal(hello.gameplayRevision,'R45-DRIVING-C6');
  host.send({type:'snapshot_mode',mode:'binary-v2'});host.send({type:'create',name:'Pilot0',car:0,capacity:8,track:'colazione-turbo'});const j=await host.wait('joined');host.assign(j.slot);
  await Promise.all(Array.from({length:7},async(_,i)=>{const p=peer(i+1);await p.wait('hello');p.send({type:'snapshot_mode',mode:'binary-v2'});p.send({type:'join',name:'Pilot'+(i+1),car:0,code:j.code});const joined=await p.wait('joined');p.assign(joined.slot);}));
  assert.equal(new Set(peers.map(p=>p.slot)).size,8);
  for(const p of peers)p.send({type:'ready',ready:true});await host.wait('room_state',d=>d.members.length===8&&d.members.every(m=>m.ready));host.send({type:'start'});
  await Promise.all(peers.map(async p=>{await p.wait('start');p.send({type:'loaded',track:'colazione-turbo'});}));await host.wait('all_loaded');await Promise.all(peers.map(p=>p.wait('snapshot')));
  shared.warming=true;timer=setInterval(()=>peers.forEach(p=>p.render()),STEP);
  await sleep(WARMUP);
  for(const p of peers)p.beginMeasurement();
  const relayBefore={...proxy.stats};shared.begin=performance.now();shared.warming=false;shared.measuring=true;
  let seq=0;while(performance.now()-shared.begin<DURATION){seq++;for(const p of peers){p.pending.set(seq,performance.now());p.send({type:'input',seq,steer:Math.sin(seq*.15+p.slot)*.6,gas:seq%30<25,brake:seq%30>=25});if(seq%5===1){p.pingAt.set(seq,performance.now());p.send({type:'ping',seq});}if(seq===15)p.send({type:'action',action:'item',id:1,expected:'turbo'});}await sleep(50);}
  shared.measuring=false;clearInterval(timer);const elapsed=performance.now()-shared.begin;
  const rows=peers.map(p=>p.stop(elapsed));const relayMeasured=Object.fromEntries(Object.keys(relayBefore).map(k=>[k,k==='maxQueue'?proxy.stats[k]:proxy.stats[k]-relayBefore[k]]));
  shared.draining=true;await sleep(s.rtt+2*s.stallMs+500);shared.draining=false;
  for(const [i,p] of peers.entries()){rows[i].finalAck=p.lastAck;rows[i].powerAck=p.powerAck;rows[i].errors=p.errors;}
  const h=await (await fetch(`http://127.0.0.1:${svc.server.address().port}/health`,{signal:AbortSignal.timeout(5000)})).json();
  const failures=[];for(const p of rows){if(p.errors.length||p.metrics.snapshots<20||p.metrics.frames<20||!p.metrics.ackSamples||!p.metrics.pingSamples||p.finalAck!==seq||!p.powerAck||!p.metrics.binaryFrames)failures.push({slot:p.slot,errors:p.errors,finalAck:p.finalAck,expectedAck:seq,powerAck:p.powerAck,snapshots:p.metrics.snapshots});}
  if(h.counters.engineErrors||h.runningPlayers!==8||proxy.stats.overflow||h.pacedLoop!==false||h.snapshotHz!==30||h.roomSliceMs!==3||!h.snapshotFast)failures.push({health:h});
  return {scenario:s.name,settings:s,seed,copy,pair,elapsedMs:elapsed,inputsPerPeer:seq,relay:relayMeasured,relayWhole:proxy.stats,peers:rows,server:{runningPlayers:h.runningPlayers,engineErrors:h.counters.engineErrors,overloads:h.counters.overloads,dispatchGapMaxMs:h.hostMetrics.snapshotDispatchGapMaxMs,eventLoopP95Ms:h.hostMetrics.eventLoopP95Ms,cpuMsPerSec:h.hostMetrics.cpuMsPerSec},pass:!failures.length,failures};
 }finally{shared.closing=true;shared.measuring=false;clearInterval(timer);for(const p of peers)p.ws.close();if(proxy)await proxy.close();await svc.close();}
}
async function main(){
 const [a,b,out,mode='pilot']=process.argv.slice(2);assert.ok(a&&b&&out&&['pilot','full'].includes(mode),'usage: online-aa.cjs runtime-A runtime-A2 report-dir [pilot|full]');
 const scenarios=mode==='pilot'?SCENARIOS.filter(s=>s.name==='70ms-variabile'):SCENARIOS;
 const seeds=mode==='pilot'?[SEEDS[0]]:SEEDS;
 assert.equal(process.version,'v22.16.0');for(const k of Object.keys(process.env))if(k.startsWith('TTR_'))delete process.env[k];
 Object.assign(process.env,{TTR_LAB_PACED_LOOP:'0',TTR_LAB_ROOM_SLICE_MS:'3',TTR_LAB_SNAPSHOT_HZ:'30',TTR_LAB_SNAPSHOT_FAST:'1',TTR_MAX_ROOMS:'2',TTR_MAX_ACTIVE_RACES:'1',TTR_MAX_QUEUE:'8'});
 const cpu=fs.readFileSync('/sys/fs/cgroup/cpu.max','utf8').trim();assert.equal(cpu,'150000 100000');fs.mkdirSync(out,{recursive:true});
 const roots={A1:path.resolve(a),A2:path.resolve(b)};const hash=file=>crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex');
 const netHashes=Object.fromEntries(Object.entries(roots).map(([k,v])=>[k,hash(path.join(v,'site/lab-r22d/js/21-online-netcode.js'))]));assert.equal(netHashes.A1,netHashes.A2);
 const index={schema:1,commit:'669d773d158cd8824d6e7dd7b261985b6702675d',node:process.version,cpu,netHashes,mode,scenarios,seeds,durationMs:DURATION,warmupMs:WARMUP,runs:[]};
 // Each scenario gets 5 pairs, alternating which copy runs first. No parallel runs.
 for(const s of scenarios)for(const [i,seed] of seeds.entries())for(const copy of i%2?['A2','A1']:['A1','A2']){
  const name=`${s.name}-${seed}-${copy}.json`;let row;
  try{row=await run(roots[copy],s,seed,copy,i+1);}catch(e){row={scenario:s.name,seed,copy,pair:i+1,pass:false,error:String(e.stack)};}
  fs.writeFileSync(path.join(out,name),JSON.stringify(row)+'\n');index.runs.push({name,scenario:s.name,seed,copy,pass:row.pass});fs.writeFileSync(path.join(out,'index.json'),JSON.stringify(index,null,2)+'\n');
  console.log(JSON.stringify({name,pass:row.pass,failures:row.failures,error:row.error}));
 }
 assert.equal(index.runs.length,mode==='pilot'?2:40);assert.ok(index.runs.every(x=>x.pass),'A/A contains failed runs; do not certify');
}
module.exports={loadNet,assertClock,episodes,episodeSummary,quantile,SCENARIOS,SEEDS};
if(require.main===module)main().catch(e=>{console.error(e);process.exitCode=1;});
