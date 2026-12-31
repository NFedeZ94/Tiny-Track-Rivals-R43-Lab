'use strict';
// R48: each online race runs in a thread of its own. The bytes the phones receive are the ones the server sent before, a race can be left and joined again,
// and a thread that breaks takes nobody else with it.
const test=require('node:test'),assert=require('node:assert/strict');
const E=require('./race/r45-bagno-r11-online-lab.cjs'),Wire=require('./race/snapshot-wire'),Binary=require('./race/snapshot-binary'),createEncoder=require('./race/r48-snapshot-encoder.cjs'),createRaceThreads=require('./race/service/race-threads.cjs');
const createSnapshots=require('./race/service/snapshots-and-network.cjs');
const config=(track,more={})=>({track,r18Private:true,r11ExtraLab:E.EXTRA_TRACKS.includes(track),balanceV1:true,r22CurbsV1:true,r23SceneV1:true,powerBalanceV1:true,clawSurfaceV1:true,drivingV2:true,fixedCurbsV1:true,roadReturnV1:true,capacity:4,cpuDifficulty:'hard',members:[{slot:0,car:0,name:'A'},{slot:1,car:1,name:'B'}],gridSlots:[0,1,2,3],...more});
/** The payload of a server frame: [is it text, bytes]. */
function unwrap(wire){const n=wire[1]&127,h=n<126?2:n===126?4:10,size=n<126?n:n===126?wire[2]<<8|wire[3]:Number(new DataView(wire.buffer,wire.byteOffset).getBigUint64(2));assert.equal(wire[1]&128,0,'a server never masks');assert.equal(wire.length,h+size);assert.ok(wire[0]===0x81||wire[0]===0x82);return [wire[0]===0x81,Buffer.from(wire.buffer,wire.byteOffset+h,size)];}
const read=(text,bytes)=>text?JSON.parse(bytes.toString()):Binary.decode(new Uint8Array(bytes).buffer);

test('the encoder of the threads writes the very bytes of the server of before, whole states and differences alike',()=>{
 const sim=E.makeFactory()(config('sofa-loop'));sim.loaded();
 const got=[],peer=lastWireTick=>({ws:{closed:false,closing:false,socket:{writableLength:0},frameShared:(op,data)=>got.push([op,Buffer.from(data)])},binarySnapshots:true,binaryVersion:2,deltaSnapshots:true,lastWireTick});
 const host=new Proxy({},{get:(o,k)=>o[k]??0}),context={performance,hostMetrics:host,SNAPSHOT_HZ:30,SNAPSHOT_FAST:true,compactSnapshots:true,compactNumber:createEncoder.compactNumber,compactRaceDiagnostics:(s,i)=>createEncoder.compactRace(s,i,30),Wire,Binary:require('./race/snapshot-binary-fast.cjs'),asBinaryBuffer:e=>Buffer.from(e.buffer,e.byteOffset,e.byteLength)};
 const {broadcastSnapshot}=createSnapshots(context),steady=peer(null),room={players:new Map([[0,steady]]),metrics:new Proxy({snapshots:0},{get:(o,k)=>o[k]??0}),lastWireState:null},encode=createEncoder({hz:30,fast:true,compact:true}),decoder=Wire.decoder();
 let deltas=0,wholes=0;
 for(let i=1;i<=400;i++){
  sim.input(0,{steer:i%90<8?1:i%90>70?-.6:0,gas:true,brake:i%120===7});sim.step(2);const state=JSON.parse(JSON.stringify(sim.snapshotState()));state.inputAcks=[i,-1,-1,-1];state.server=i%30===1?{steps:i*2,debtMs:3.123456789}:{debtMs:1.23456789};
  // Now and then a page has lost a snapshot: it needs the whole state.
  if(i%47===0)steady.lastWireTick=-5;
  const late=steady.lastWireTick!==(room.lastWireState?.tick??null);room.metrics.snapshots=i;got.length=0;broadcastSnapshot(room,state);const mine=encode(state,i,late);assert.equal(got.length,1);
  const follows=mine.delta&&!late,x=follows?mine.delta:mine.full;assert.ok(x,'snapshot '+i);const [text,bytes]=unwrap(x.wire);
  assert.equal(got[0][0],text?1:2,'snapshot '+i);assert.ok(got[0][1].equals(bytes),'snapshot '+i+': other bytes');follows?deltas++:wholes++;
  const seen=decoder.decode(read(text,bytes));assert.ok(seen,'snapshot '+i+' cannot be read');assert.equal(seen.state.tick,state.tick);assert.deepEqual(seen.state.inputAcks,state.inputAcks);
 }
 assert.ok(deltas>330&&wholes>=14,deltas+' differences, '+wholes+' whole states');
});

/** A race in a thread as the room sees it, with what the page would have understood of it. */
function follow(threads,cfg,watched=[0]){
 const race=threads.open({kind:'today',config:cfg,watched}),decoder=Wire.decoder(),seen={race,states:[],snaps:0,lacking:0,last:null,ready:null,end:null,error:null,overload:null},waiting=[];
 const wake=()=>{for(const w of waiting.splice(0))if(!w.when())waiting.push(w);else{clearTimeout(w.timer);w.ok();}};
 seen.until=(when,ms=20000,what='')=>when()?Promise.resolve():new Promise((ok,no)=>{const w={when,ok,timer:setTimeout(()=>no(Error('never: '+(what||when))),ms)};waiting.push(w);});
 race.on('ready',m=>{seen.ready=m;wake();}).on('error',m=>{seen.error=m;wake();}).on('overload',m=>{seen.overload=m;wake();}).on('end',m=>{seen.end=m;wake();})
  .on('snap',m=>{seen.snaps++;const x=m.delta&&seen.last===m.previous?m.delta:m.full;if(!x){seen.lacking++;race.wantFull();return;}const [text,bytes]=unwrap(Buffer.from(x.wire.buffer,x.wire.byteOffset,x.wire.byteLength)),d=decoder.decode(read(text,bytes));if(d){seen.last=m.tick;seen.states.push(d.state);}wake();});
 return seen;
}
const now=s=>s.states[s.states.length-1];

test('a race in its thread: built aside, driven, left, joined again, and the thread ready for the next one',{timeout:60000},async()=>{
 const threads=createRaceThreads({});try{
  const a=follow(threads,config('market-rush'));await a.until(()=>a.ready);assert.equal(a.error,null);assert.equal(a.race.remote,true);assert.equal(a.race.state().cars.length,4);assert.ok(a.race.initialGrid(),'the starting grid travels with the first message');
  await new Promise(r=>setTimeout(r,250));assert.equal(a.snaps,0,'nothing moves until every phone is ready');
  a.race.loaded();a.race.input(0,{steer:0,gas:true,brake:false},7);await a.until(()=>now(a)?.inputAcks?.[0]===7,5000,'the control is acknowledged');assert.equal(now(a).inputAcks[1],-1);
  await a.until(()=>now(a).countdown<=0&&now(a).cars[0].s>40,15000,'the car moves');
  let answer=null;a.race.item(0,null,x=>answer=x);await a.until(()=>answer,3000,'an answer about the object');assert.equal(typeof answer.ok,'boolean');
  // Out of the race for a moment: the computer drives; then back, with the whole state at once.
  a.race.suspend(0);await a.until(()=>now(a).cars[0].cpu===true||now(a).cars[0].ai===true||now(a).cars[0].human===false||now(a).inputAcks[0]===7,3000);
  const before=a.states.length;a.last=null;a.race.resume(0);a.race.input(0,{steer:.4,gas:true,brake:false},8);await a.until(()=>a.states.length>before&&now(a).inputAcks[0]===8,3000,'back in the race');
  a.race.leave(1);const tick=now(a).tick;await a.until(()=>now(a).tick>tick+60,5000,'the race goes on without the second pilot');
  // Sixty steps a second, thirty snapshots.
  const t0=performance.now(),s0=now(a).tick,n0=a.snaps;await new Promise(r=>setTimeout(r,3000));const seconds=(performance.now()-t0)/1000;assert.ok(Math.abs((now(a).tick-s0)/seconds-60)<4,((now(a).tick-s0)/seconds).toFixed(1)+' steps a second');assert.ok(Math.abs((a.snaps-n0)/seconds-30)<3,((a.snaps-n0)/seconds).toFixed(1)+' snapshots a second');
  a.race.release();const last=a.snaps;await new Promise(r=>setTimeout(r,200));assert.equal(a.snaps,last,'released: silent');assert.equal(threads.size(),1);
  const b=follow(threads,config('desk-drift'));await b.until(()=>b.ready);assert.equal(threads.counters.threads,1,'the same thread runs the next race');assert.equal(b.race.state().cars.length,4);b.race.release();
 }finally{await threads.close();}
});

test('two races at once do not touch each other; one that breaks closes only itself, and three lost threads in a row send the server back to one race at a time',{timeout:60000},async()=>{
 const threads=createRaceThreads({log:{error(){}}});try{
  const good=follow(threads,config('sofa-loop')),bad=follow(threads,config('pista-che-non-esiste'));await good.until(()=>good.ready);await bad.until(()=>bad.error,20000,'the wrong track is refused');assert.equal(good.error,null);good.race.loaded();await good.until(()=>good.states.length>20,5000);
  assert.equal(threads.usable(),true);bad.race.release();
  // A thread that dies (memory, hosting) is seen as an error of its race, not of the server.
  const victim=follow(threads,config('market-rush'));await victim.until(()=>victim.ready);victim.race.loaded();await victim.until(()=>victim.states.length>5,5000);const alive=good.states.length;
  threads.kill(victim.race);await victim.until(()=>victim.error,5000,'its room hears about it');await good.until(()=>good.states.length>alive+30,5000,'the other race goes on');assert.equal(good.lacking,0);
  assert.equal(threads.usable(),true);for(let i=0;i<3;i++){const x=follow(threads,config('market-rush'));threads.kill(x.race);await x.until(()=>x.error,5000,'lost before it was ready');}assert.equal(threads.usable(),false);
 }finally{await threads.close();}
});
