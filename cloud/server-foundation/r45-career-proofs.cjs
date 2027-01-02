'use strict';
// One replay worker. Ordinary career rules, not license groups. Client claims never award progress.
const {createHash}=require('node:crypto'),{Worker}=require('node:worker_threads'),path=require('node:path');
const {C,owned}=require('./r45-ownership.cjs'),P=require('./r45-career-proof-policy.cjs'),{validTrace}=require('./r45-license-rules.cjs'),{seed,online}=require('./r45-career-proof-seed.js');
const CupOnline=require('./r58-career-online.cjs'),Online=require('./r45-career-online.cjs'),{validRuns,validView,validGrid,isCareer3DScene,validCareerScene}=require('../../race/r45-career-replay.cjs'),Trial=require('../../race/r45-trial-verifier.cjs');
// More won races than anybody can drive in an hour: winning the whole Career again must not make the player wait.
const ONLINE_PER_HOUR=30;
const LIMIT=360,PER_HOUR=12,MAX_BYTES=240000,TRIES=3,UUID=/^[a-f0-9]{8}(-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i;
function install({db,q,run,tx,clock,requireAuth,social,canRun=()=>false,moderation=null,trialEvents=null,trialEnabled=false,TRACKS=new Set(),CARS=new Set(),workerFile=path.resolve(__dirname,'../../race/r45-career-proof-worker.cjs')}){
 db.exec(`CREATE TABLE IF NOT EXISTS r45_career_proofs(id TEXT NOT NULL,pilot TEXT NOT NULL REFERENCES pilots(id),digest TEXT NOT NULL,config TEXT NOT NULL,seed INTEGER NOT NULL,created INTEGER NOT NULL,status TEXT NOT NULL,trace TEXT,result TEXT,PRIMARY KEY(pilot,id),UNIQUE(pilot,digest));CREATE INDEX IF NOT EXISTS r45_career_proofs_status ON r45_career_proofs(status,created);UPDATE r45_career_proofs SET status='pending' WHERE status='running';`);
 let active=null,closed=false;
 function state(pilot){const s=q('SELECT state,revision FROM certified_career WHERE pilot=?',pilot);return {state:s?C.normalize(JSON.parse(s.state)):C.fresh(),revision:s?.revision||0};}
 const view=(pilot,row)=>{const result=row.result?JSON.parse(row.result):null;if(result)delete result.automationReview;return {id:row.id,status:row.status,result,...state(pilot)};};
 const fail=()=>{throw Error('Richiesta non valida');};
 function status(t,{id}={}){const p=requireAuth(t);if(typeof id!=='string'||id.length>80)fail();const row=q('SELECT id,status,result FROM r45_career_proofs WHERE pilot=? AND id=?',p,id);return row?view(p,row):{id,status:'missing'};}
 // The Career of today: the phone sends its commands only. Seed, rules, prerequisites and medals are all worked out here.
 function submitOnline(t,{id,index,boss,car,view:screen,grid,device=null,scene=null,mission,missionOrder,trace}={}){
  const p=requireAuth(t);
  if(typeof id!=='string'||!UUID.test(id)||!Number.isInteger(index)||typeof boss!=='boolean'||typeof car!=='string')fail();
  if(!validView(screen)||!validGrid(grid)||!validRuns(trace)||device!==null&&!(typeof device==='string'&&UUID.test(device)))fail();
  if(scene!==null&&!isCareer3DScene(scene))fail();
  if((mission!==undefined||missionOrder!==undefined)&&(missionOrder!==56||!["race","challenge","mastery","final"].includes(mission)))fail();
  if(scene!==null&&C.trackIds[index]&&!validCareerScene(scene,C.trackIds[index]))fail();
  const raw=JSON.stringify(trace);if(Buffer.byteLength(raw)>MAX_BYTES)fail();
  const digest=createHash('sha256').update(JSON.stringify([2,id,index,boss,car,screen.w,screen.h,grid,device,trace,...(scene?[scene]:[]),...(missionOrder===56?[56,mission]:[])])).digest('hex');
  return tx(()=>{
   const previous=q('SELECT id,digest,status,result FROM r45_career_proofs WHERE pilot=? AND id=?',p,id);
   if(previous){if(previous.digest!==digest)fail();return view(p,previous);}
   if(social.flags().maintenance)return {id,status:'busy'};
   const prior=state(p).state,config=Online.configFor(prior,{index,boss,car,view:screen,grid,scene:scene||undefined,mission,missionOrder});
   if(!config)return {id,status:'prerequisite',...state(p)};
   if(scene){if(!validCareerScene(scene,config.trackId))fail();config.scene=scene;}
   if(Online.complete(prior,config))return {id,status:'already_certified',...state(p)};
   // Races won before having a profile belong to the first profile that sends one from that phone.
   const owner=device&&q("SELECT pilot FROM r45_career_proofs WHERE json_extract(config,'$.device')=? LIMIT 1",device);
   if(owner&&owner.pilot!==p)return {id,status:'other_pilot'};
   if(crowded(p))return {id,status:'busy'};
   run("INSERT INTO r45_career_proofs VALUES(?,?,?,?,?,?,'pending',?,NULL)",id,p,digest,JSON.stringify(device?{...config,device}:config),
    online(device?'device:'+device:p,config,id),clock(),raw);
   return {id,status:'pending'};
  });
 }
 function crowded(p){
  const waiting=q("SELECT count(*) n FROM r45_career_proofs WHERE status IN ('pending','running')").n;
  const mine=q("SELECT 1 FROM r45_career_proofs WHERE pilot=? AND status IN ('pending','running')",p);
  return waiting>=LIMIT||!!mine||q('SELECT count(*) n FROM r45_career_proofs WHERE pilot=? AND created>?',p,clock()-3600000).n>=ONLINE_PER_HOUR;
 }
 // R58: canonical server config, including the exact cup leg, retry and specialty.
 function submit58(t,{id,careerEvent,retryLeg=false,car,view:screen,grid,device=null,trace}={}){
  const p=requireAuth(t);
  if(typeof id!=='string'||!UUID.test(id)||typeof careerEvent!=='string'||typeof retryLeg!=='boolean'||typeof car!=='string'||!validView(screen)||!validGrid(grid)||!validRuns(trace)||device!==null&&!(typeof device==='string'&&UUID.test(device)))fail();
  const raw=JSON.stringify(trace);if(Buffer.byteLength(raw)>MAX_BYTES)fail();
  const digest=createHash('sha256').update(JSON.stringify([58,id,careerEvent,retryLeg,car,screen.w,screen.h,grid,device,trace])).digest('hex');
  return tx(()=>{
   const previous=q('SELECT id,digest,status,result FROM r45_career_proofs WHERE pilot=? AND id=?',p,id);
   if(previous){if(previous.digest!==digest)fail();return view(p,previous);}
   if(social.flags().maintenance||crowded(p))return {id,status:'busy'};
   const config=CupOnline.configFor(state(p).state,{careerEvent,retryLeg,car,view:screen,grid});
   if(!config)return {id,status:'prerequisite',...state(p)};
   const owner=device&&q("SELECT pilot FROM r45_career_proofs WHERE json_extract(config,'$.device')=? LIMIT 1",device);
   if(owner&&owner.pilot!==p)return {id,status:'other_pilot'};
   const replaySeed=config.kind==='trial'?0:online(device?'device:'+device:p,config,id);
   run("INSERT INTO r45_career_proofs VALUES(?,?,?,?,?,?,'pending',?,NULL)",id,p,digest,JSON.stringify(device?{...config,device}:config),replaySeed,clock(),raw);
   return {id,status:'pending'};
  });
 }
 function submit(t,body={}){if(body?.version===3)return submit58(t,body);if(body?.version===2)return submitOnline(t,body);const {id,index,boss,car,trace}=body;const p=requireAuth(t);if(typeof id!=='string'||!/^[a-f0-9-]{36}$/i.test(id)||!Number.isInteger(index)||typeof boss!=='boolean'||typeof car!=='string'||!validTrace(trace))fail();const raw=JSON.stringify(trace);if(Buffer.byteLength(raw)>MAX_BYTES)fail();const digest=createHash('sha256').update(JSON.stringify([index,boss,car,trace])).digest('hex');return tx(()=>{
  const previous=q('SELECT id,digest,status,result FROM r45_career_proofs WHERE pilot=? AND id=?',p,id);if(previous){if(previous.digest!==digest)fail();return view(p,previous);}
  const dup=q('SELECT id,status,result FROM r45_career_proofs WHERE pilot=? AND digest=?',p,digest);if(dup)return {...view(p,dup),id};
  if(social.flags().maintenance)return {id,status:'busy'};
  const prior=state(p).state,config=P.configFor(C,prior,{index,boss,car});if(!config)return {id,status:'prerequisite'};
  if(boss?prior.finalWon:['race','challenge','mastery'].every(k=>prior.medals[index+':'+k]))return {id,status:'already_certified',...state(p)};
  if(q("SELECT count(*) n FROM r45_career_proofs WHERE status IN ('pending','running')").n>=LIMIT||q("SELECT 1 FROM r45_career_proofs WHERE pilot=? AND status IN ('pending','running')",p)||q('SELECT count(*) n FROM r45_career_proofs WHERE pilot=? AND created>?',p,clock()-3600000).n>=PER_HOUR)return {id,status:'busy'};
  run("INSERT INTO r45_career_proofs VALUES(?,?,?,?,?,?,'pending',?,NULL)",id,p,digest,JSON.stringify(config),seed(p,config),clock(),raw);return {id,status:'pending'};
 });}
 function submitTrial(t,{id,track,car,version,trace,event=null}={}){const p=requireAuth(t);if(!trialEnabled) return {id,status:'disabled'};if(moderation?.blocked(p))return {id,status:'suspended'};if(typeof id!=='string'||!/^[a-f0-9-]{36}$/i.test(id)||!Trial.allowedVersion(track,version)||!TRACKS.has(track)||!CARS.has(car)||([Trial.PALCO,Trial.PALCO_FIXED].includes(version)?(event!==null||!validRuns(trace)):(!validTrace(trace)||trace.some(r=>r[3]&&r[0]!==1)||event!==null&&typeof event!=='string')))fail();const raw=JSON.stringify(trace);if(Buffer.byteLength(raw)>MAX_BYTES)fail();const digest=createHash('sha256').update(JSON.stringify(['trial',track,car,version,event,trace])).digest('hex');return tx(()=>{
 const previous=q('SELECT id,digest,status,result FROM r45_career_proofs WHERE pilot=? AND id=?',p,id);if(previous){if(previous.digest!==digest)fail();return view(p,previous);}const dup=q('SELECT id,status,result FROM r45_career_proofs WHERE pilot=? AND digest=?',p,digest);if(dup)return {...view(p,dup),id};
 if(!owned(state(p).state).includes(car))return {id,status:'prerequisite'};if(social.flags().maintenance||q("SELECT count(*) n FROM r45_career_proofs WHERE status IN ('pending','running')").n>=LIMIT||q("SELECT 1 FROM r45_career_proofs WHERE pilot=? AND status IN ('pending','running')",p)||q('SELECT count(*) n FROM r45_career_proofs WHERE pilot=? AND created>?',p,clock()-3600000).n>=PER_HOUR)return {id,status:'busy'};
 // Events require admission during the event; no client-supplied time or result. Event submissions remain disabled until a dedicated ticket workflow is validated.
 if(event!==null&&!trialEvents?.admission(id,p,event,track,car))return {id,status:'event_unavailable'};
 const config={kind:'trial',track,car,version,event};run("INSERT INTO r45_career_proofs VALUES(?,?,?,?,?,?,'pending',?,NULL)",id,p,digest,JSON.stringify(config),0,clock(),raw);return {id,status:'pending'};
 });}
 function settleTrial(live,result){const cfg=JSON.parse(live.config),ok=result?.valid===true&&result.version===cfg.version&&result.track===cfg.track&&result.car===cfg.car&&Number.isSafeInteger(result.ms)&&result.ms>0&&result.ms<=600000&&owned(state(live.pilot).state).includes(cfg.car)&&(cfg.event===null||result.event===cfg.event);const participationBefore=cfg.event!==null&&q('SELECT 1 FROM r45_chests WHERE pilot=? AND source=?',live.pilot,'trial:'+cfg.event+':participation');let updated=false;if(ok){if(cfg.event!==null)updated=trialEvents.recordInside(cfg.event,live.pilot,result,live.created);else updated=!!run('INSERT INTO ghosts VALUES(?,?,?,?,?,?,?) ON CONFLICT(pilot,track,car,version) DO UPDATE SET ms=excluded.ms,digest=excluded.digest,bytes=excluded.bytes WHERE excluded.ms<ghosts.ms',live.pilot,cfg.track,cfg.car,cfg.version,result.ms,live.digest,Buffer.alloc(0)).changes;if(result.automation?.mode==='review_only'&&moderation)try{moderation.record({pilot:live.pilot,source:'trial',race:live.id,track:cfg.track,review:result.automation});}catch(e){console.warn('[TTR] trial review storage failed');}}
 run('UPDATE r45_career_proofs SET status=?,trace=NULL,result=? WHERE pilot=? AND id=?',ok?'verified':'rejected',JSON.stringify({accepted:ok,record:updated,ms:ok?result.ms:null,participationQualified:!!(ok&&!participationBefore&&cfg.event!==null&&q('SELECT 1 FROM r45_chests WHERE pilot=? AND source=?',live.pilot,'trial:'+cfg.event+':participation')),reason:ok?null:result?.reason||'invalid_replay'}),live.pilot,live.id);}
 function settle(row,result){return tx(()=>{const live=q('SELECT * FROM r45_career_proofs WHERE pilot=? AND id=?',row.pilot,row.id);if(!live||live.status!=='running')return;const config=JSON.parse(live.config);if(config.kind==='trial'&&config.missionOrder!==58)return settleTrial(live,result);const prior=state(live.pilot),award=config.careerVersion===2?Online.award:P.award.bind(null,C),out=result?.valid===true?(config.missionOrder===58?CupOnline.award(prior.state,config,result):award(prior.state,config,result.record)):{accepted:false,reason:result?.reason||'invalid_replay'};let revision=prior.revision;
  if(out.accepted&&out.changed){revision++;run('INSERT INTO certified_career VALUES(?,?,?) ON CONFLICT(pilot) DO UPDATE SET state=excluded.state,revision=excluded.revision',live.pilot,JSON.stringify(out.state),revision);}
  if(out.accepted&&result?.automation?.mode==='review_only'&&moderation)try{moderation.record({pilot:live.pilot,source:'career',race:live.id,track:config.trackId,review:result.automation});}catch(e){console.warn('[TTR] career review storage failed');}
  run('UPDATE r45_career_proofs SET status=?,trace=NULL,result=? WHERE pilot=? AND id=?',out.accepted?'verified':'rejected',JSON.stringify({accepted:!!out.accepted,reason:out.reason||null,revision,newMedals:out.newMedals||[],newUnlocks:out.newUnlocks||[],unlockedCars:owned(out.state||prior.state),ticks:result?.ticks??null,...(config.missionOrder===58?{careerEvent:config.careerEvent,success:out.success===true}:{}),automationReview:result?.automation?.mode==='review_only'?result.automation:null}),live.pilot,live.id);
 });}
 async function pump(){if(closed||active||!canRun())return false;const row=q("SELECT * FROM r45_career_proofs WHERE status='pending' ORDER BY created,id LIMIT 1");if(!row)return false;run("UPDATE r45_career_proofs SET status='running' WHERE pilot=? AND id=?",row.pilot,row.id);let w,timer,watch;try{w=new Worker(workerFile,{workerData:{job:{config:JSON.parse(row.config),seed:row.seed,trace:JSON.parse(row.trace)}},resourceLimits:{maxOldGenerationSizeMb:128}});active=w;const result=await new Promise((resolve,reject)=>{timer=setTimeout(()=>reject(Error('timeout')),180000);watch=setInterval(()=>{if(!canRun())reject(Error('deferred'));},500);w.once('message',resolve);w.once('error',reject);w.once('exit',c=>reject(Error('exit '+c)));});settle(row,result);}catch(e){if(!closed){if(e.message==='deferred')run("UPDATE r45_career_proofs SET status='pending' WHERE pilot=? AND id=?",row.pilot,row.id);else retry(row);}}finally{clearTimeout(timer);clearInterval(watch);if(w)await w.terminate();active=null;}return true;}
 // A slow or restarted server must not cost a won race: it is replayed again, three times at most.
 function retry(row){
  const tries=(row.result&&JSON.parse(row.result).tries||0)+1;
  if(tries<TRIES)run("UPDATE r45_career_proofs SET status='pending',result=? WHERE pilot=? AND id=?",JSON.stringify({tries}),row.pilot,row.id);
  else run("UPDATE r45_career_proofs SET status='failed',trace=NULL,result=? WHERE pilot=? AND id=?",
   JSON.stringify({accepted:false,reason:'worker_error'}),row.pilot,row.id);
 }
 async function close(){closed=true;if(active)await active.terminate();}
 return {submit,submitTrial,status,pump,close};
}
module.exports={install};
