'use strict';
const A=require('node:assert/strict'),test=require('node:test'),fs=require('node:fs'),os=require('node:os'),path=require('node:path'),{randomUUID,createHash}=require('node:crypto'),{DatabaseSync}=require('node:sqlite');
const R=require('./race/r45-career-replay.cjs'),{open}=require('./cloud/server-foundation/progression.cjs'),Online=require('./cloud/server-foundation/r45-career-online.cjs'),{online:seed}=require('./cloud/server-foundation/r45-career-proof-seed.js');
const scene='palco-r4-gate-v2',view={w:932,h:430},body=(index,extra={})=>({version:2,id:randomUUID(),index,boss:false,car:'scatto',view,grid:0,trace:[[1,0,0,0]],...extra});
test('new scene allowlist and replay rejects unsupported scenes/tracks before simulation',()=>{
 A.equal(R.CAREER_GATE_SCENE,scene);for(let i=0;i<3;i++){const track=R.event(i).trackId;A.ok(R.validCareerScene(scene,track));A.ok(R.validCareerScene('palco-r4',track));A.ok(R.validCareerScene(undefined,track));A.ok(!R.validCareerScene(null,track));}
 for(let i=3;i<12;i++){const config={...R.event(i),car:'scatto',view,grid:0,scene};A.deepEqual(R.verify({config,seed:123,trace:[[1,0,0,0]]}),{valid:false,reason:'invalid_config'});}
 const config={...R.event(0),car:'scatto',view,grid:0,scene:'palco-r99'};A.deepEqual(R.verify({config,seed:123,trace:[[1,0,0,0]]}),{valid:false,reason:'invalid_config'});
 for(const legacy of [undefined,'palco-r4']){const c={...R.event(0),car:'scatto',view,grid:0,...(legacy?{scene:legacy}:{})};A.deepEqual(R.verify({config:c,seed:123,trace:[[1,0,0,0]]}),{valid:false,reason:'unfinished',ticks:1});}
});
test('SQLite proof admission, digest, deduplication, persistence and exact scene settlement (stub worker; not a replay)',async()=>{
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'ttr-gate-proof-')),file=path.join(dir,'career.sqlite'),worker=path.resolve('race/test-fixtures/career-gate-proof-worker.cjs');
 let db=open(file,{licenseBudget:()=>true,proofWorker:worker});try{
  const cases=[...Array.from({length:3},(_,i)=>[i,scene,0,'verified']),...Array.from({length:3},(_,i)=>[i,scene,1,'rejected']),...Array.from({length:3},(_,i)=>[i,scene,2,'rejected']),[0,'palco-r4',2,'verified'],[1,'palco-r4',2,'verified'],[2,'palco-r4',2,'rejected'],[2,undefined,0,'verified']];
  for(const [i,s,steer,expected] of cases){const account=db.register('Gate'+randomUUID().slice(0,8),{}),t=account.session,b=body(i,{...(s?{scene:s}:{}),trace:[[1,steer,0,0]]});
   A.equal(db.proofs.submit(t,b).status,'pending');A.equal(db.proofs.submit(t,b).status,'pending');A.throws(()=>db.proofs.submit(t,{...b,scene:s===scene?'palco-r4':scene}));
   const inspect=new DatabaseSync(file);const row=inspect.prepare('SELECT * FROM r45_career_proofs WHERE id=?').get(b.id);inspect.close();const cfg=JSON.parse(row.config);A.equal(cfg.scene,s);A.equal(row.seed,seed(row.pilot,cfg,b.id));
   const digest=createHash('sha256').update(JSON.stringify([2,b.id,i,false,b.car,view.w,view.h,0,null,b.trace,...(s?[s]:[])])).digest('hex');A.equal(row.digest,digest);
   // Reopen while pending: configuration, seed and digest must survive restart.
   await db.close();db=open(file,{licenseBudget:()=>true,proofWorker:worker});A.equal(db.proofs.status(t,{id:b.id}).status,'pending');A.equal(await db.proofs.pump(),true);
   const result=db.proofs.status(t,{id:b.id});A.equal(result.status,expected,JSON.stringify(result));if(expected==='rejected'){A.equal(result.result.accepted,false);A.equal(result.revision,0);A.equal(result.result.reason,'invalid_record');}else{A.equal(result.result.accepted,true);A.ok(result.result.newMedals.includes(`${i}:race`));A.equal(result.revision,1);}
   A.equal(db.proofs.submit(t,b).status,expected);A.equal(await db.proofs.pump(),false);
  }
  const t=db.register('InvalidGate',{}).session;A.throws(()=>db.proofs.submit(t,body(3,{scene})));A.throws(()=>db.proofs.submit(t,body(0,{scene:'palco-r99'})));A.throws(()=>db.proofs.submit(t,body(0,{scene:[] })));A.throws(()=>db.proofs.submit('not-authorized',body(0,{scene})));
 }finally{await db.close();fs.rmSync(dir,{recursive:true,force:true});}
});
