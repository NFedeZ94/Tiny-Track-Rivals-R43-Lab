'use strict';
const {randomUUID,randomBytes,createHash}=require('node:crypto'),{Worker}=require('node:worker_threads'),path=require('node:path');
const R=require('./r45-license-rules.cjs');
const TTL=30*86400000, MAX_PENDING=360, MAX_ATTEMPTS=8;
function install({db,q,run,all,tx,clock,requireAuth,social,workerFile=path.resolve(__dirname,'../../race/r45-license-worker.cjs'),canRun=()=>false}){
 db.exec(`CREATE TABLE IF NOT EXISTS r45_licenses(pilot TEXT NOT NULL REFERENCES pilots(id),license TEXT NOT NULL,earned INTEGER NOT NULL,PRIMARY KEY(pilot,license));
 CREATE TABLE IF NOT EXISTS r45_license_runs(id TEXT PRIMARY KEY,pilot TEXT NOT NULL REFERENCES pilots(id),license TEXT NOT NULL,seed INTEGER NOT NULL,config TEXT NOT NULL,created INTEGER NOT NULL,status TEXT NOT NULL,trace TEXT,digest TEXT,result TEXT);
 CREATE INDEX IF NOT EXISTS r45_license_pending ON r45_license_runs(status,created);
 CREATE INDEX IF NOT EXISTS r45_license_pilot ON r45_license_runs(pilot,created);
 UPDATE r45_license_runs SET status='pending' WHERE status='running';`);
 let active=null,closed=false;
 const grants=id=>all('SELECT license FROM r45_licenses WHERE pilot=?',id).map(x=>x.license);
 const state=id=>({version:R.VERSION,licenses:grants(id),unlockedCars:R.owns(grants(id)),groups:R.GROUPS.map(g=>({id:g.id,cars:g.cars,trackId:g.trackId}))});
 const read=t=>state(requireAuth(t));
 const reject=()=>{throw Error('Richiesta non valida');};
 function issue(t,{license,car}={}){const pilot=requireAuth(t);return tx(()=>{
  if(social.flags().maintenance)reject();const g=R.GROUPS.findIndex(x=>x.id===license),earned=grants(pilot);if(g<0||earned.includes(license)||g>0&&!earned.includes(R.GROUPS[g-1].id)||!R.owns(earned).includes(car))reject();
  const now=clock();const pending=q("SELECT id FROM r45_license_runs WHERE pilot=? AND status IN ('pending','running')",pilot);if(pending)return {status:'pending',id:pending.id};
  const existing=q("SELECT * FROM r45_license_runs WHERE pilot=? AND status='issued' AND created>? ORDER BY created DESC LIMIT 1",pilot,now-TTL);if(existing)return {status:'issued',id:existing.id,seed:existing.seed,config:JSON.parse(existing.config),expires:existing.created+TTL};
  run("DELETE FROM r45_license_runs WHERE pilot=? AND created<? AND status IN ('issued','failed','rejected')",pilot,now-TTL);
  if(q('SELECT count(*) n FROM r45_license_runs WHERE pilot=? AND created>?',pilot,now-3600000).n>=MAX_ATTEMPTS)return {status:'busy'};
  const id=randomUUID(),seed=randomBytes(4).readUInt32LE(),config=R.config(license,car);run("INSERT INTO r45_license_runs(id,pilot,license,seed,config,created,status) VALUES(?,?,?,?,?,?,'issued')",id,pilot,license,seed,JSON.stringify(config),now);return {status:'issued',id,seed,config,expires:now+TTL};
 });}
 function status(t,{id}={}){const pilot=requireAuth(t);if(typeof id!=='string'||id.length>80)reject();const r=q('SELECT status,result,created FROM r45_license_runs WHERE id=? AND pilot=?',id,pilot);if(!r)reject();return {id,status:r.status==='issued'&&clock()-r.created>TTL?'expired':r.status,result:r.result?JSON.parse(r.result):null,...state(pilot)};}
 function submit(t,{id,trace}={}){const pilot=requireAuth(t);if(typeof id!=='string'||id.length>80||!R.validTrace(trace))reject();const raw=JSON.stringify(trace);if(Buffer.byteLength(raw)>240000)reject();const digest=createHash('sha256').update(raw).digest('hex');return tx(()=>{
  const r=q('SELECT * FROM r45_license_runs WHERE id=? AND pilot=?',id,pilot);if(!r)reject();if(r.digest){if(r.digest!==digest)reject();return {id,status:r.status};}if(r.status!=='issued'||clock()-r.created>TTL)reject();
  if(q("SELECT count(*) n FROM r45_license_runs WHERE status IN ('pending','running')").n>=MAX_PENDING)return {id,status:'busy'};
  if(q("SELECT 1 FROM r45_license_runs WHERE pilot=? AND status IN ('pending','running')",pilot))return {id,status:'busy'};
  run("UPDATE r45_license_runs SET status='pending',trace=?,digest=? WHERE id=?",raw,digest,id);return {id,status:'pending'};
 });}
 // Only the private worker can produce this result. No route accepts a record from the client.
 function settle(row,result){return tx(()=>{const live=q('SELECT * FROM r45_license_runs WHERE id=?',row.id);if(!live||live.status!=='running')return;const c=JSON.parse(live.config);const ok=result?.valid===true&&R.passed(result.record,c);if(ok)run('INSERT OR IGNORE INTO r45_licenses VALUES(?,?,?)',live.pilot,live.license,clock());run('UPDATE r45_license_runs SET status=?,trace=NULL,result=? WHERE id=?',ok?'verified':result?.error?'failed':'rejected',JSON.stringify({accepted:ok,license:live.license,ticks:result?.ticks??null}),live.id);});}
 async function pump(){if(closed||active||!canRun())return false;const row=q("SELECT * FROM r45_license_runs WHERE status='pending' ORDER BY created,id LIMIT 1");if(!row)return false;run("UPDATE r45_license_runs SET status='running' WHERE id=?",row.id);let w,timer,watch,deferred=false;try{w=new Worker(workerFile,{workerData:{config:JSON.parse(row.config),seed:row.seed,trace:JSON.parse(row.trace)},resourceLimits:{maxOldGenerationSizeMb:128}});active=w;const result=await new Promise((resolve,reject)=>{timer=setTimeout(()=>reject(Error('timeout')),30000);watch=setInterval(()=>{if(!canRun()){deferred=true;reject(Error('deferred'));}},500);w.once('message',resolve);w.once('error',reject);w.once('exit',c=>reject(Error('exit '+c)));});settle(row,result);}catch(e){if(!closed){if(deferred)run("UPDATE r45_license_runs SET status='pending' WHERE id=? AND status='running'",row.id);else settle(row,{error:true});}}finally{clearTimeout(timer);clearInterval(watch);if(w)await w.terminate();active=null;}return true;}
 async function close(){closed=true;if(active)await active.terminate();}
 return {read,state,issue,status,submit,pump,close};
}
module.exports={install};
