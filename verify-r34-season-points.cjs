'use strict';
const assert=require('node:assert/strict');
const {test}=require('node:test');
const fs=require('node:fs/promises'),os=require('node:os'),path=require('node:path');
const HTTP=require('./cloud/server-foundation/http.cjs');
const Host=require('./cloud/server-foundation/host-client.cjs');
const R=require('./cloud/server-foundation/r45-rewards.cjs');
const TABLE=[25,18,15,12,10,8,6,4];
test('Fixed F1 scale and unchanged exchange prices, rarity and duplicates',()=>{
 assert.deepEqual(R.RACE_POINTS,TABLE);
 assert.deepEqual(R.PRICES,{standard:100,rare:250,elite:500});
 assert.deepEqual(R.POINTS,{common:25,rare:40,epic:80,legendary:150});
 assert.deepEqual(R.KINDS,{standard:{common:55,rare:30,epic:12,legendary:3},rare:{rare:85,epic:12,legendary:3},elite:{epic:95,legendary:5}});
});
test('Real HTTP trusted host: eight places, private/unauthenticated rejection, no double credit, durable balance',async()=>{
 const dir=await fs.mkdtemp(path.join(os.tmpdir(),'ttr-r34-ps-'));
 const dbPath=path.join(dir,'data.db'),secret='Q'.repeat(43),clock=()=>Date.UTC(2026,11,30,8);
 let cloud;const opts={dbPath,clock,origins:['https://nfedez94.github.io'],hostSecret:secret,rate:500,registrationRate:50};
 try{
  cloud=HTTP.create(opts);await new Promise(r=>cloud.server.listen(0,'127.0.0.1',r));
  const origin='http://127.0.0.1:'+cloud.server.address().port,host=Host.create({origin,secret,local:true});
  const pilots=TABLE.map((_,i)=>cloud.core.register('SeasonQA'+i,{avatar:i}));
  const balance=p=>cloud.core.rewards.status(p.session).exchange.balance;
  const begin=async(mode,participants=pilots)=>host.start(mode,await Promise.all(participants.map(async p=>(await host.admit(cloud.core.bridge.ticket(p.session).ticket)).admission)));
  const rows=pilots.map((p,i)=>({id:p.profile.id,rank:i+1,clean:true,abandoned:false,completed:true}));
  const match=await begin('race');
  const forged=await fetch(origin+'/internal/race/finish',{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+pilots[0].session},body:JSON.stringify({match:match.match,players:rows})});assert(!forged.ok);assert.deepEqual(pilots.map(balance),TABLE.map(()=>0));
  const receipt=await host.finish(match.match,rows);assert.deepEqual(receipt.players.map(x=>x.psEarned),TABLE);assert.deepEqual(pilots.map(balance),TABLE);
  assert.deepEqual(cloud.core.rewards.status(pilots[0].session).exchange.racePoints,TABLE);
  assert((await host.finish(match.match,rows)).duplicate);assert.deepEqual(pilots.map(balance),TABLE);
  const elim=await begin('elimination');const mixed=rows.map((r,i)=>({...r,abandoned:i===1,completed:i!==2&&i!==1}));
  const expected=TABLE.map((n,i)=>i===1||i===2?0:n);
  assert.deepEqual((await host.finish(elim.match,mixed)).players.map(x=>x.psEarned),expected);
  assert.deepEqual(pilots.map(balance),TABLE.map((n,i)=>n+expected[i]));
  const small=await begin('race',[pilots[0],pilots[7]]); // other finishers are CPU; actual rank 8 is not human ordinal 2.
  const incomplete=[{...rows[0],completed:false},{...rows[7]}];delete incomplete[0].completed;
  await host.finish(small.match,incomplete);assert.equal(balance(pilots[0]),50);assert.equal(balance(pilots[7]),12);
  const before=pilots.map(balance);assert.throws(()=>cloud.core.settleRace({id:'private',mode:'race',ranked:false,players:rows}));assert.deepEqual(pilots.map(balance),before);
  // Five further valid wins; rating and weekly/chest machinery remains independent.
  for(let i=0;i<5;i++){const m=await begin('race',[pilots[0],pilots[7]]);await host.finish(m.match,[rows[0],rows[7]]);}
  assert.equal(balance(pilots[0]),175);assert.equal(cloud.core.rewards.status(pilots[0].session).missions.weekly,7);
  const buy=cloud.core.rewards.buy(pilots[0].session,{tier:'standard',requestId:'a'.repeat(32)});assert(buy.ok);assert.equal(balance(pilots[0]),75);
  const snapshot=pilots.map(balance);await cloud.close();cloud=HTTP.create(opts);assert.deepEqual(pilots.map(balance),snapshot);assert.equal(cloud.core.bridge.finish({match:match.match,players:rows}).duplicate,true);assert.deepEqual(pilots.map(balance),snapshot);
 }finally{await cloud?.close();await fs.rm(dir,{recursive:true,force:true});}
});
test('Actual ranked host adapter derives eligibility from authoritative simulation, not client claims',async()=>{
 const messages=[],settled=[];
 const Ranked={...require('./race/ranked-runtime.cjs'),finish:async(_host,_match,rows)=>{
  settled.push(...rows);return {players:rows.map(p=>({id:p.id,rating:1000,delta:0,psEarned:p.completed?TABLE[p.rank-1]:0}))};
 }};
 const peers=Array.from({length:3},(_,i)=>({ws:{},identity:{pilot:'p'+i}}));
 const api=require('./race/service/ranked-events.cjs')({rankedHost:{},Ranked,send:(_p,d)=>messages.push(d)});
 const roster=peers.map((_,slot)=>({pilot:'p'+slot,slot,assisted:slot===1,abandoned:false}));
 const cars=roster.map(({slot})=>({i:slot,progress:3-slot,sr:0}));
 const results=roster.map(({slot})=>({id:slot,laps:slot===2?2:3,p:0,done:slot!==2,finishTime:slot===2?null:50+slot}));
 api.settleRanked({ranked:true,rankMatch:'m',rankRoster:roster,players:new Map(peers.map((p,i)=>[i,p])),sim:{results:()=>results}},{cars,collisionCount:0});
 await new Promise(r=>setImmediate(r));assert.deepEqual(settled.map(p=>p.completed),[true,false,false]);assert.deepEqual(messages.map(x=>x.psEarned),[25,0,0]);
});
