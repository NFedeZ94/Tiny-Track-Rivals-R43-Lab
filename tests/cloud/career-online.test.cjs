'use strict';
// CARRIERA ONLINE R1: what a pilot wins on the phone, also without network, becomes valid online after the server has replayed it.
// Temporary databases only.
const {test}=require('node:test');
const a=require('node:assert/strict');
const fs=require('node:fs'),os=require('node:os'),path=require('node:path');
const {randomUUID}=require('node:crypto');
const runtime=path.resolve(__dirname,'../../build/runtime');
const P=require(path.join(runtime,'cloud/server-foundation/progression.cjs'));
const Online=require(path.join(runtime,'cloud/server-foundation/r45-career-online.cjs'));
const Seed=require(path.join(runtime,'cloud/server-foundation/r45-career-proof-seed.js'));
const PhoneSeed=require(path.join(runtime,'site/js/r45-career-proof-seed.js'));
const Replay=require(path.join(runtime,'race/r45-career-replay.cjs'));
const VIEW={w:852,h:393},STUB=path.join(__dirname,'referee-stub.cjs');
const WIN=[[1,0,0,0]],SECOND=[[2,0,0,0]],INVALID=[[3,0,0,0]],CRASH=[[4,0,0,0]],SLOW=[[5,0,0,0]];

function garage(t,options={}){
  const dir=fs.mkdtempSync(path.join(os.tmpdir(),'ttr-carriera-'));let now=Date.parse('2026-12-23T18:00:00Z'),free=true;
  const core=P.open(path.join(dir,'pilots.db'),{clock:()=>now,licenseBudget:()=>free,proofWorker:STUB,...options});
  t.after(async()=>{await core.close();fs.rmSync(dir,{recursive:true,force:true});});
  let n=0;const pilot=()=>{const s=core.register('Pilota'+(++n),{avatar:0});return {session:s.session,id:s.profile.id};};
  const send=(p,race)=>core.proofs.submit(p.session,{version:2,id:randomUUID(),index:0,boss:false,car:'scatto',view:VIEW,grid:0,trace:WIN,...race});
  const ask=(p,id)=>core.proofs.status(p.session,{id});
  async function settle(p,race){const sent=send(p,race);if(sent.status!=='pending')return sent;await core.proofs.pump();return ask(p,sent.id);}
  return {core,pilot,send,ask,settle,later:ms=>{now+=ms;},busy:on=>{free=!on;}};
}
const medals=v=>Object.keys(v.state.medals).sort();
// Wins the first events until the pilot owns enough medals.
async function climb(g,p,count){for(let i=0;i<count;i++){a.equal((await g.settle(p,{index:i,car:Online.forced(i)||'scatto'})).status,'verified',`event ${i}`);
  if(i%10===9)g.later(3600001);}}

test('a win on the phone brings its medals and its car online',async t=>{
  const g=garage(t),p=g.pilot(),out=await g.settle(p,{});
  a.equal(out.status,'verified');a.deepEqual(medals(out),['0:challenge','0:mastery','0:race']);a.deepEqual(out.result.newUnlocks,['aero']);
  a.ok(g.core.certified.read(p.session).unlockedCars.includes('aero'));
  a.equal(g.send(p,{}).status,'already_certified','nothing left to win there');
});

test('every starting car counts, and only cars already valid online do',async t=>{
  const g=garage(t),p=g.pilot();
  for(const car of ['tuono','polvere','turbovan','scatto'])a.equal((await g.settle(p,{car,trace:SECOND})).status,'verified',car);
  a.equal(g.send(p,{car:'aero'}).status,'prerequisite');a.equal(g.send(p,{car:'lampo'}).status,'prerequisite','not a starting car');
  await g.settle(p,{});a.equal((await g.settle(p,{index:1,car:'aero'})).status,'verified','won, so it can race');
});

test('the order of the Career holds online too',async t=>{
  const g=garage(t),p=g.pilot();
  a.equal(g.send(p,{index:4,car:'turbovan'}).status,'prerequisite','Pro asks for nine medals');
  a.equal(g.send(p,{index:11,boss:true}).status,'prerequisite');a.equal(g.send(p,{index:2,car:'tuono'}).status,'prerequisite','one-make race');
  await climb(g,p,12);const state=g.core.certified.read(p.session);
  a.equal(Object.keys(state.state.medals).filter(k=>k.endsWith(':race')).length,12);
  const boss=await g.settle(p,{index:11,boss:true});a.equal(boss.status,'verified');a.equal(boss.state.finalWon,true);
  a.ok(boss.result.unlockedCars.includes('neon'));a.equal(g.send(p,{index:11,boss:true}).status,'already_certified');
});

test('eliminations count: a won duel of points is a medal',async t=>{
  const g=garage(t),p=g.pilot(),lost=await g.settle(p,{index:1,car:'polvere',trace:SECOND});
  a.equal(lost.status,'verified');a.deepEqual(lost.result.newMedals,[]);
  const out=await g.settle(p,{index:1,car:'polvere'});a.equal(out.status,'verified');a.ok(medals(out).includes('1:race'));
});

test('sending twice is harmless, sending somebody else\'s race is useless',async t=>{
  const g=garage(t),p=g.pilot(),q=g.pilot(),id=randomUUID();
  a.equal(g.send(p,{id}).status,'pending');a.equal(g.send(p,{id}).status,'pending');
  a.throws(()=>g.send(p,{id,trace:SECOND}),/non valida/,'same number, another race');
  await g.core.proofs.pump();a.equal(g.send(p,{id}).status,'verified');a.equal(g.ask(q,id).status,'missing');
  const config={index:0,boss:false,car:'scatto'};
  a.notEqual(Seed.online(p.id,config,id),Seed.online(q.id,config,id),'each pilot races another race');
  a.equal(Seed.online(p.id,config,id),PhoneSeed.online(p.id,config,id),'phone and server agree');
});

test('races won before having a profile belong to the first profile of that phone',async t=>{
  const g=garage(t),p=g.pilot(),q=g.pilot(),device=randomUUID();
  a.equal((await g.settle(p,{device})).status,'verified');
  a.equal(g.send(q,{device}).status,'other_pilot');a.equal(g.send(q,{device:randomUUID()}).status,'pending');
});

test('a tired server never loses a race',async t=>{
  const g=garage(t),p=g.pilot(),{id}=g.send(p,{trace:CRASH});
  for(const want of ['pending','pending','failed']){await g.core.proofs.pump();a.equal(g.ask(p,id).status,want);}
  const slow=g.send(p,{trace:SLOW}).id,work=g.core.proofs.pump();setTimeout(()=>g.busy(true),200);await work;
  a.equal(g.ask(p,slow).status,'pending','an online race goes first');a.equal(await g.core.proofs.pump(),false);
});

test('winning the whole Career again fits in one evening, an endless stream does not',async t=>{
  const g=garage(t),p=g.pilot();
  for(let i=0;i<30;i++)a.equal((await g.settle(p,{trace:SECOND})).status,'verified',`race ${i+1} of the same hour`);
  a.equal(g.send(p,{}).status,'busy');g.later(3600001);a.equal(g.send(p,{}).status,'pending');
});

test('a race that does not add up gives nothing',async t=>{
  const g=garage(t),p=g.pilot(),out=await g.settle(p,{trace:INVALID});
  a.equal(out.status,'rejected');a.deepEqual(medals(out),[]);
});

test('nonsense is refused at the door',t=>{
  const g=garage(t),p=g.pilot();
  for(const bad of [{id:'x'},{index:1.5},{boss:1},{car:7},{view:{w:1,h:1}},{grid:20},{grid:'0'},{trace:[[1,9,0,0]]},{trace:[]},{device:'me'}])
    a.throws(()=>g.send(p,bad),/non valida/,JSON.stringify(bad));
  a.throws(()=>g.core.proofs.submit('nobody',{version:2}),Error);
  for(let i=0;i<12;i++){const r=g.send(p,{trace:[[1,i%8,0,0],[1,0,0,0]]});a.ok(['pending','busy'].includes(r.status));}
});

test('from the thumb to the online garage, with the real replayer',async t=>{
  const g=garage(t,{proofWorker:undefined}),p=g.pilot(),pick={index:1,boss:false,car:'turbovan'};let won=null;
  for(let i=0;i<6&&!won;i++){
    const id=randomUUID(),game=Replay.open({config:{...Replay.event(1),car:pick.car,view:VIEW,grid:i},seed:PhoneSeed.online(p.id,pick,id)});
    const K=game.page.TTRCore,road=game.page.TTRBoxTrack;
    for(let n=0;!game.race().finished&&n<30000;n++){const c=game.race().player,q=road.point((((c.p||0)+.018)%1+1)%1);
      const e=K.angleDiff(Math.atan2(q.y-c.y,q.x-c.x),c.a);game.run([[1,Math.max(-8,Math.min(8,Math.round(e*20)))||0,0,0]]);}
    if(game.record()?.place===1)won={id,grid:i,trace:JSON.parse(JSON.stringify(game.runs()))};
  }
  a.ok(won,'the simple driver wins one of six');const out=await g.settle(p,{...pick,...won});
  a.equal(out.status,'verified');a.ok(medals(out).includes('1:race'));a.ok(g.core.certified.read(p.session).unlockedCars.includes('enduro'));
});
