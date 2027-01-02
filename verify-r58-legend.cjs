'use strict';
const A=require('node:assert/strict'),{test}=require('node:test'),fs=require('node:fs'),path=require('node:path');
const {C,Cups:P}=require('./cloud/server-foundation/r58-career-state.cjs'),O=require('./cloud/server-foundation/r58-career-online.cjs'),R=require('./race/r58-career-replay.cjs'),L=require('./site/js/r58-legend-rules.js'),M=require('./site/js/r58-mastery-rewards.js'),B=require('./site/js/46-r33-career.js');
const fixtures='./qa/r58-career/legend-fixtures/';
const raw=()=>P.state58({...C.fresh(),finalWon:true}),view={w:926,h:428};
function canonical(s,e){return O.configFor(s,{careerEvent:e.id,car:e.car,view,grid:0});}
function replay(s,e){const x=JSON.parse(fs.readFileSync(fixtures+e.id+'.json')),cfg=canonical(s,e);A.ok(cfg,e.id);const r=R.verify({config:cfg,seed:x.seed||0,trace:x.trace});A.ok(r.valid,JSON.stringify({id:e.id,reason:r.reason}));const a=O.award(s,cfg,r);A.ok(a.accepted&&a.success,JSON.stringify({id:e.id,result:r.receipt}));return {cfg,a,r,x};}
test('Leggenda optional, six exact distinct goals after Neon; old backup accepted, malformed progress rejected',()=>{
 const s=P.state58(C.fresh());for(const e of L.list){A.equal(P.available(s,e.id),false);A.equal(O.configFor(s,{careerEvent:e.id,car:e.car,view,grid:0}),null);}
 const after=raw(),old=B.snapshot(C,after);delete old.r58.legend;A.ok(B.validate(old));const next=P.state58(old);A.deepEqual(JSON.parse(JSON.stringify(next.r58.legend)),{});
 const fake=B.snapshot(C,after);fake.r58.legend={'fake':true};A.equal(B.validate(fake),false);
 A.ok(!M.earned(after).includes('mastery-leggenda'));for(const e of L.list){A.ok(P.available(after,e.id));A.equal(O.configFor(after,{careerEvent:e.id,car:'neon',view,grid:0}),null);A.equal(O.configFor(after,{careerEvent:e.id,car:e.car,view,grid:1}),null);}
 A.equal(L.complete({...after,finalWon:false}),false);
});
test('all six calibrated traces replay through the actual archive; award exactly once and only after Neon',()=>{
 let s=raw(),n=0;for(const e of L.list){const {a,cfg,r,x}=replay(s,e);n++;s=a.state;A.equal(L.count(s),n);A.equal(s.finishes,n);A.equal(O.award(s,cfg,r).accepted,false);A.equal(M.earned(s).includes('mastery-leggenda'),n===6);
  if(e.kind==='trial'){A.equal(R.verify({config:{...cfg,targetMs:cfg.targetMs+10000},seed:0,trace:x.trace}).valid,false);}else A.equal(R.verify({config:{...cfg,ai:.90},seed:x.seed,trace:x.trace}).valid,false);
 }
 A.ok(B.validate(B.snapshot(C,s)));A.ok(L.complete(P.state58(B.snapshot(C,s))));
});
test('HTTP worker verifies last challenge, grants badge only on authoritative completion, restart/idempotency and forged backup denied',async()=>{
 const os=require('node:os'),{DatabaseSync}=require('node:sqlite'),{randomUUID}=require('node:crypto'),{create}=require('./cloud/server-foundation/http.cjs');
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'ttr-legend-')),file=path.join(dir,'state.sqlite'),origin='http://127.0.0.1:8765';let srv;
 const serve=async()=>{srv=create({dbPath:file,origins:[origin],licenseBudget:()=>true});await new Promise(r=>srv.server.listen(0,'127.0.0.1',r));};
 const post=async(route,body,session)=>{const r=await fetch('http://127.0.0.1:'+srv.server.address().port+'/v1/'+route,{method:'POST',headers:{Origin:origin,Connection:'close','Content-Type':'application/json',...(session?{Authorization:'Bearer '+session}:{})},body:JSON.stringify(body)});return {status:r.status,data:(await r.json()).data};};
 try{
  await serve();const a=(await post('register',{name:'R58 Legend Test',cosmetic:{}})).data,e=L.byId('legend-terrace');
  const forged=raw();for(const x of L.list)forged.r58.legend[x.id]=true;
  A.equal((await post('career/write',{revision:0,data:B.snapshot(C,forged)},a.session)).status,200);
  A.notEqual((await post('rewards/equip',{kind:'emblem',id:'mastery-leggenda'},a.session)).status,200);
  // Controlled QA fixture only: seed the five already verified results in a temporary authoritative database.
  let s=raw();for(const x of L.list.filter(x=>x.id!==e.id))s=replay(s,x).a.state;
  const db=new DatabaseSync(file);db.prepare('INSERT INTO certified_career(pilot,state,revision) VALUES(?,?,?)').run(a.profile.id,JSON.stringify(s),5);db.close();
  A.ok(!(await post('profile',{},a.session)).data.rewards.includes('mastery-leggenda'));
  const x=JSON.parse(fs.readFileSync(fixtures+e.id+'.json')),body={version:3,id:randomUUID(),careerEvent:e.id,retryLeg:false,car:e.car,view,grid:0,device:randomUUID(),trace:x.trace};
  let r=await post('career/proof/submit',body,a.session);A.equal(r.data.status,'pending');A.equal(await srv.core.proofs.pump(),true);
  r=await post('career/proof/status',{id:body.id},a.session);A.equal(r.data.status,'verified',JSON.stringify(r));A.equal(L.count(r.data.state),6);
  A.equal((await post('career/proof/submit',body,a.session)).data.status,'verified');
  let profile=(await post('rewards/equip',{kind:'emblem',id:'mastery-leggenda'},a.session)).data;A.equal(profile.cosmetic.effects.emblem,'mastery-leggenda');
  await srv.close();await serve();profile=(await post('profile',{},a.session)).data;A.equal(profile.rewards.filter(x=>x==='mastery-leggenda').length,1);A.equal(profile.cosmetic.effects.emblem,'mastery-leggenda');
 }finally{if(srv)await srv.close();fs.rmSync(dir,{recursive:true,force:true});}
});
