'use strict';
const A=require('node:assert/strict'),{test}=require('node:test'),fs=require('node:fs');
const {C,Cups:P}=require('./cloud/server-foundation/r58-career-state.cjs'),O=require('./cloud/server-foundation/r58-career-online.cjs'),Backup=require('./site/js/46-r33-career.js');
const R=require('./race/r58-career-replay.cjs'),{drive}=require('./qa/r58-career/drive.cjs');
const fixtures='./qa/r58-career/fixtures/';
const load=id=>JSON.parse(fs.readFileSync(fixtures+id+'.json'));
const receipt=id=>{const x=load(id);A.ok(x.verified);return x.kind==='trial'?{track:x.track,car:x.car,version:P.parse(id).version,ms:x.result.totalMs,lapMs:x.result.lapMs,respawns:x.result.respawns}:x.result;};
const award=(s,id,r=receipt(id),retry=false,car=null)=>{const e=P.event(s,id,retry,car);A.ok(e,id);const a=P.award(s,id,retry,e.car,r);A.ok(a.accepted,id);return a;};
const plain=x=>JSON.parse(JSON.stringify(x));
test('12 real archived cup receipts, 3 independent specializations, no forced repeat; no duplicate event awards; all old progress preserved',()=>{
 let s=P.state58(C.fresh()),count=0;
 const specialty=['trial-0','trial-5','trial-11'];
 for(let t=0;t<3;t++){
  for(let i=0;i<4;i++){const id='cup-'+t+'-'+i;const a=award(s,id);s=a.state;count++;A.equal(s.finishes,count);A.equal(P.event(s,id),null);A.equal(s.r58.cups[t].legs.length,i+1);}
  A.ok(s.r58.cups[t].passed);A.equal(P.finalOpen(s),false);
  const a=award(s,specialty[t]);A.ok(a.success);s=a.state;count++;A.equal(s.finishes,count);
 }
 A.ok(P.finalOpen(s));A.equal(count,15);
 const config=P.event(s,'final',false,'volt');A.ok(config);A.equal(config.goal,5);const snap=Backup.snapshot(C,s);A.ok(Backup.validate(snap));A.deepEqual(plain(C.normalize(snap).r58),plain(s.r58));
 console.log('real receipts: medals='+Object.keys(s.medals).length+' vehicles='+P.owned(s).length+' final available');
});
test('migration preserves 1000 distinct historical saves, exact medals, owned cars, wins and final',()=>{
 let seed=1;const roll=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/2**32);
 for(let i=0;i<1000;i++){const old=C.activate({...C.fresh(),medals:Object.fromEntries(Array.from({length:36},(_,j)=>[Math.floor(j/3)+':'+['race','challenge','mastery'][j%3],roll()<.6]).filter(([,v])=>v)),finishes:100,podiums:80,wins:50,finalWon:roll()<.4});const s=P.state58(old);A.deepEqual(plain(s.medals),plain(old.medals));A.equal(s.finishes,old.finishes);A.equal(s.finalWon,old.finalWon);for(const v of C.earned(old))A.ok(P.owned(s).includes(v),v);A.ok(Backup.validate(Backup.snapshot(C,s)));}
});
test('canonical proof accepts only the actual replay result and forbids skipping, wrong car, grid or tampered replay',()=>{
 const s=P.state58(C.fresh()),view={w:926,h:428},config=O.configFor(s,{careerEvent:'cup-0-0',car:'scatto',view,grid:0});A.ok(config);
 A.equal(O.configFor(s,{careerEvent:'cup-0-1',car:'tuono',view,grid:0}),null);
 A.equal(O.configFor(s,{careerEvent:'cup-0-0',car:'volt',view,grid:0}),null);
 A.equal(O.configFor(s,{careerEvent:'cup-0-0',car:'scatto',view,grid:1}),null);
 A.equal(R.verify({config,seed:12345,trace:[[1,0,0,0]]}).valid,false);
 const trace=drive(config,12345),v=R.verify({config,seed:12345,trace});A.ok(v.valid,JSON.stringify(v));
 const a=O.award(s,config,v);A.ok(a.accepted);A.equal(a.state.finishes,1);A.equal(a.state.r58.cups[0].legs.length,1);A.equal(O.award(a.state,config,v).accepted,false);
 const trial=O.configFor(a.state,{careerEvent:'trial-0',car:'scatto',view,grid:0});A.ok(trial);
 const tt=drive(trial,0),tv=R.verify({config:trial,seed:0,trace:tt});A.ok(tv.valid,JSON.stringify(tv));A.ok(O.award(a.state,trial,tv).accepted);
 console.log('real replay cup and trial success',a.success,tv.receipt.ms);
});
test('version 3 HTTP: real cup proof, restart before worker, idempotent retry, trial proof and persistent certified progress',async()=>{
 const os=require('node:os'),path=require('node:path'),{randomUUID}=require('node:crypto'),{create}=require('./cloud/server-foundation/http.cjs'),{online}=require('./cloud/server-foundation/r45-career-proof-seed.js');
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'ttr-r58-http-')),file=path.join(dir,'career.sqlite'),origin='http://127.0.0.1:8765';let server;
 async function serve(){server=create({dbPath:file,origins:[origin],licenseBudget:()=>true});await new Promise(r=>server.server.listen(0,'127.0.0.1',r));}
 async function post(route,body,session){const r=await fetch('http://127.0.0.1:'+server.server.address().port+'/v1/'+route,{method:'POST',headers:{Origin:origin,Connection:'close','Content-Type':'application/json',...(session?{Authorization:'Bearer '+session}:{})},body:JSON.stringify(body)});return {status:r.status,data:(await r.json()).data};}
 try{
  await serve();const a=(await post('register',{name:'R58 QA',cosmetic:{}})).data,device=randomUUID(),view={w:926,h:428};
  const body={version:3,id:randomUUID(),careerEvent:'cup-0-0',retryLeg:false,car:'scatto',view,grid:0,device,trace:[[1,0,0,0]]};
  A.equal((await post('career/proof/submit',{...body,careerEvent:'cup-0-2'},a.session)).data.status,'prerequisite');
  const config=O.configFor(C.fresh(),body);body.trace=drive(config,online('device:'+device,config,body.id));
  let r=await post('career/proof/submit',body,a.session);A.equal(r.data.status,'pending');
  await server.close();await serve();A.equal((await post('career/proof/status',{id:body.id},a.session)).data.status,'pending');
  A.equal(await server.core.proofs.pump(),true);
  r=await post('career/proof/status',{id:body.id},a.session);A.equal(r.data.status,'verified',JSON.stringify(r));A.equal(r.data.state.r58.cups[0].legs.length,1);A.equal(r.data.state.finishes,1);
  A.equal((await post('career/proof/submit',body,a.session)).data.status,'verified');
  A.notEqual((await post('career/proof/submit',{...body,careerEvent:'cup-0-1'},a.session)).status,200);
  const trial={...body,id:randomUUID(),careerEvent:'trial-0'},cfg=O.configFor(r.data.state,trial);trial.trace=drive(cfg,0);
  A.equal((await post('career/proof/submit',trial,a.session)).data.status,'pending');A.equal(await server.core.proofs.pump(),true);
  r=await post('career/proof/status',{id:trial.id},a.session);A.equal(r.data.status,'verified',JSON.stringify(r));A.equal(r.data.state.finishes,2);A.ok(r.data.state.r58.bonus['trial-0']);
  await server.close();await serve();r=await post('career/proof/status',{id:trial.id},a.session);A.equal(r.data.state.finishes,2);A.ok(r.data.state.r58.bonus['trial-0']);
 }finally{if(server)await server.close();fs.rmSync(dir,{recursive:true,force:true});}
});
test('failed cup selective recovery, no worse overall or repeated won stage; final 5 points and temporary Volt loan',()=>{
 let s=P.state58(C.fresh());
 for(let j=0;j<4;j++){const id='cup-0-'+j,r=receipt(id);r.order=[1,2,3,0];r.record.place=4;if(r.record.eventMode==='elimination'){r.record.scores=[0,3,0,0];r.record.roundRows=r.record.roundRows.map(x=>({...x,winner:1,order:[0,2,3,1]}));}s=award(s,id,r).state;}
 A.equal(s.r58.cups[0].passed,false);A.equal(P.cupOpen(s,1),false);
 const x=receipt('cup-0-0');const a=award(s,'cup-0-0',x,true);A.ok(a.state.r58.cups[0].legs[0].order[0]===0);A.equal(P.available(a.state,'cup-0-0',true),false);
 // A fixture of qualified cups, one specialization each: final must not require 30 medals or Volt ownership.
 s=P.state58(C.fresh());s.r58.cups=P.CUPS.map(c=>({legs:c.tracks.map(track=>({track,order:Array.from({length:c.racers},(_,i)=>i)})),attempt:1}));s.r58.bonus={'trial-0':true,'trial-5':true,'trial-11':true};s=P.state58(s);
 A.ok(P.finalOpen(s));A.ok(!P.owned(s).includes('volt'));const e=P.event(s,'final',false,'volt');A.ok(e);
 const keys=['respawns','failed','shortcuts','boxPasses','pickups','ballHits','oilHits','coneHits','cableHits','environmentContacts'];
 const record={mode:'career',finished:true,careerVersion:2,eventMode:'elimination',laps:0,place:1,racerCount:2,trackIndex:11,trackId:e.trackId,boss:true,carId:'volt',opponentId:'neon',playerId:0,scores:[5,0],roundRows:Array.from({length:5},()=>({winner:0,order:[1,0],...Object.fromEntries(keys.map(k=>[k,0]))})),scene:e.scene,...Object.fromEntries(keys.map(k=>[k,0]))};
 const f=award(s,'final',{record,order:[0,1]},false,'volt');A.ok(f.success);A.ok(f.state.finalWon);A.ok(P.owned(f.state).includes('neon'));A.ok(!P.owned(f.state).includes('volt'));A.equal(P.finalOpen(f.state),false);
});
test('all three monomarca specialties and six time trials have approved replay evidence',()=>{
 for(let t=0;t<3;t++){let s=P.state58(C.fresh());s.r58.cups=P.CUPS.map(c=>({legs:c.tracks.map(track=>({track,order:Array.from({length:c.racers},(_,i)=>i)})),attempt:1}));s.r58.bonus=Object.fromEntries(P.SPECIAL.slice(0,t).map(x=>[x[0],true]));s=P.state58(s);
  for(const id of P.SPECIAL[t]){const event=P.event(s,id);A.ok(event,id);const a=award(s,id);A.equal(a.success,id!=='rival-10',id);A.equal(!!a.state.r58.bonus[id],id!=='rival-10');s=a.state;}
 }
});
