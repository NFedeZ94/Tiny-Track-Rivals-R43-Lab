'use strict';
// D-PAD R2: records, licences and Career with an account run in a local worker, and the server replays their commands.
// These tests drive the shipped worker with progressive steering and hand its proofs to the unchanged server verifiers.
// They run inside the assembled runtime (scripts/test-server.cjs), next to the race server.
const {test}=require('node:test');
const assert=require('node:assert/strict');
const crypto=require('node:crypto'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const WORKER=fs.readFileSync(path.join(__dirname,'../site/lab-r22d/js/r45-license-engine-worker.js'),'utf8');
// The race engine in front of this line is the certified one, byte for byte.
const ENGINE='73da91999fdcf4937163de442d7c875fe0add42cd97b0c6389b00ec8be36bec0',TAIL='// Tail appended to the headless engine at staging.';
const Core=require('./engine/js/01-core.js'),Trial=require('./r45-trial-verifier.cjs');
const {traceReview}=require('./r45-automation-review.cjs'),Rules=require('./r45-license-rules.cjs');

// The worker as it ships, on a clock that the test moves by hand. With a trace it replays those commands instead of driving.
function race(ticket,driver,trace=null){
  let now=0,tick=null,seq=0,receipt=null,player=null,replay=null;const heard=[],seen=[];
  const sandbox={console:{log(){},warn(){},error(){}},performance:{now:()=>now},postMessage:m=>{
    if(m.type==='snapshot'){player=m.state;seen.push(m.state.cars[0].st);}
    if(m.type==='worker_error')throw Error(m.message);
    if(m.type==='benchmark_result')replay=JSON.parse(JSON.stringify(m));
    if(m.type==='license_receipt')receipt=JSON.parse(JSON.stringify(m));},
    addEventListener:(type,f)=>type==='message'&&heard.push(f),setInterval:f=>{tick=f;return 1;},clearInterval:()=>{tick=null;}};
  vm.runInNewContext(WORKER,sandbox,{filename:'worker.js'});
  const say=data=>heard.forEach(f=>f({data}));say({type:'init',ticket});
  if(trace){say({type:'benchmark',trace});return replay;}
  say({type:'loaded',track:ticket.config.trackId});
  for(let i=0;i<60000&&!receipt&&tick;i++){now+=10;tick();if(player){say({type:'input',seq:seq++,gas:true,...driver(player.cars[0],player)});player=null;}}
  assert.ok(receipt?.record,'the race ends with a record');return {...receipt,seen};
}
// Follows the centre line. The D-pad driver holds partial steering, the arrows driver only full commands.
const aim=(c,ahead)=>{const q=Core.trackPoint((c.p+ahead)%1);return Core.angleDiff(Math.atan2(q.y-c.y,q.x-c.x),c.a);};
const dpad=c=>({steer:Math.round(Math.max(-1,Math.min(1,aim(c,.016)*2.2))*8)/8,brake:false});
const arrows=c=>{const d=aim(c,.016);return {steer:Math.abs(d)>.09?Math.sign(d):0,brake:false};};
const trial=(track,car)=>({id:crypto.randomUUID(),seed:Trial.seedFor(track,car),config:{kind:'trial',trackId:track,car,racers:1}});
const partial=seen=>seen.filter(v=>v&&Math.abs(v)<1).length;

test('a record set with the progressive D-pad is certified by the unchanged server, to the thousandth',()=>{
  const run=race(trial('colazione-turbo','scatto'),dpad);
  assert.ok(partial(run.seen)>200,'the picture shows partial steering');
  assert.ok(run.trace.every(r=>[-1,0,1].includes(r[1])),'the proof holds only full commands');assert.ok(Rules.validTrace(run.trace));
  const out=Trial.verify({track:'colazione-turbo',car:'scatto',version:Trial.VERSION,trace:run.trace});
  assert.equal(out.valid,true);assert.equal(out.ms,Math.round(run.record.total*1000));assert.equal(out.ticks,run.ticks);
  assert.equal(out.automation,null,'pulses are not mistaken for a machine');
});

// The server does not certify Career races yet, whatever the control: see F03 in docs/KNOWN-ISSUES.md. Here the proof of a D-pad race
// with opponents is replayed by the engine that produced it.
test('the proof of a race with opponents tells exactly the race that was driven with the D-pad',()=>{
  const config={index:0,trackId:'colazione-turbo',boss:false,car:'scatto',racers:4,ai:1.04,laps:3,ruleset:'R45-DRIVING-C6'};
  const ticket={id:crypto.randomUUID(),seed:20261223,config},run=race(ticket,dpad),again=race(ticket,null,run.trace);
  assert.ok(partial(run.seen)>200&&Rules.validTrace(run.trace));
  assert.equal(again.ticks,run.ticks);assert.deepEqual(again.record,run.record);assert.equal(traceReview(run.trace),null);
});

test('arrows and keys leave exactly the proof they always left',()=>{
  const at=WORKER.indexOf(TAIL);assert.ok(at>0);
  assert.equal(crypto.createHash('sha256').update(WORKER.slice(0,at)).digest('hex'),ENGINE);
  const run=race(trial('colazione-turbo','scatto'),arrows);
  assert.equal(partial(run.seen),0);assert.ok(run.trace.length<900);
  assert.equal(Trial.verify({track:'colazione-turbo',car:'scatto',version:Trial.VERSION,trace:run.trace}).valid,true);
});

test('pulses keep the average steering, stop at once and never outgrow a proof',()=>{
  const tail=WORKER.slice(WORKER.indexOf(TAIL)),from=tail.indexOf('let rest=0;'),to=tail.indexOf('// The picture follows');
  assert.ok(from>0&&to>from);
  const make=length=>vm.runInNewContext(`const trace={length:${length}};${tail.slice(from,to)};pulse`);
  for(let e=-8;e<=8;e++){const pulse=make(0),out=Array.from({length:240},()=>pulse(e/8));
    assert.ok(out.every(v=>v===0||v===Math.sign(e)));assert.equal(out.reduce((a,b)=>a+b,0),e*30,`${e}/8`);
    let error=0;for(const v of out){error+=e/8-v;assert.ok(Math.abs(error)<=.5);}
    assert.equal(pulse(0),0,'letting go is straight at once');assert.equal(pulse(1),1);}
  const late=make(15001);assert.deepEqual([.125,.375,.5,.875,-.25,-.75].map(late),[0,0,1,1,0,-1]);
});
