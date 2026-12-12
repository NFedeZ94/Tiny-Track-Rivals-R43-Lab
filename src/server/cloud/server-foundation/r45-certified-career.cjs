'use strict';
// Trusted host only. Offline backups are intentionally not read by this module.
const {randomUUID}=require('node:crypto'),{C,owned}=require('./r45-ownership.cjs');
const RULESET='R45-DRIVING-C6',TTL=24*60*60*1000,MAX_RUN_MS=30*60*1000;
const counters=['respawns','pickups','shortcuts','boxPasses','labRack','labGlass','clipHits','cableHits','coneHits','failed','oilHits','environmentContacts','ballHits','turbos','oils','claws'];
const lapFields=['shortcuts','boxPasses','labRack','labGlass','pickups','cableHits'];
const count=v=>Number.isSafeInteger(v)&&v>=0&&v<=100000;
const fail=()=>{throw Error('Richiesta non valida');};
function install({db,q,run,tx,clock,requireAuth,social}){
 db.exec(`CREATE TABLE IF NOT EXISTS certified_career(pilot TEXT PRIMARY KEY REFERENCES pilots(id),state TEXT NOT NULL,revision INTEGER NOT NULL);
 CREATE TABLE IF NOT EXISTS certified_career_runs(id TEXT PRIMARY KEY,pilot TEXT NOT NULL REFERENCES pilots(id),ruleset TEXT NOT NULL,config TEXT NOT NULL,created INTEGER NOT NULL,result TEXT);
 CREATE INDEX IF NOT EXISTS certified_career_runs_pilot ON certified_career_runs(pilot,created);`);
 function state(pilot){const row=q('SELECT state,revision FROM certified_career WHERE pilot=?',pilot);return {state:row?C.normalize(JSON.parse(row.state)):C.fresh(),revision:row?.revision||0};}
 function read(t){const s=state(requireAuth(t));return {...s,unlockedCars:owned(s.state)};}
 function start({admission,trackIndex,boss,car,ruleset}={}){
  if(ruleset!==RULESET||social.flags().maintenance||typeof admission!=='string'||typeof boss!=='boolean'||typeof car!=='string')fail();
  return tx(()=>{const a=q('SELECT pilot FROM host_admissions WHERE id=? AND used=0 AND expires>?',admission,clock());if(!a)fail();const s=state(a.pilot).state,e=C.event(s,trackIndex,boss);if(!e||!owned(s).includes(car)||boss&&car==='neon')fail();
   run('UPDATE host_admissions SET used=1 WHERE id=?',admission);run('DELETE FROM certified_career_runs WHERE result IS NULL AND created<?',clock()-TTL);
   const id=randomUUID(),config={...e,car,ruleset};run('INSERT INTO certified_career_runs(id,pilot,ruleset,config,created) VALUES(?,?,?,?,?)',id,a.pilot,RULESET,JSON.stringify(config),clock());return {id,pilot:a.pilot,config};});
 }
 function finish({id,record,finishedAt}={}){if(typeof id!=='string'||!record||typeof record!=='object'||Array.isArray(record))fail();return tx(()=>{
  const row=q('SELECT * FROM certified_career_runs WHERE id=?',id);if(!row||row.ruleset!==RULESET)fail();
  if(row.result!==null)return {...JSON.parse(row.result),duplicate:true};if(clock()-row.created>TTL||!Number.isSafeInteger(finishedAt)||finishedAt<row.created||finishedAt-row.created>MAX_RUN_MS||finishedAt>clock()+5000)fail();const c=JSON.parse(row.config);
  if(record.mode!=='career'||record.finished!==true||record.trackId!==c.trackId||record.trackIndex!==c.index||record.boss!==c.boss||record.carId!==c.car||record.racerCount!==c.racers||record.laps!==c.laps||!Number.isInteger(record.place)||record.place<1||record.place>c.racers||c.boss&&record.opponentId!=='neon'||!counters.every(k=>count(record[k]))||!Array.isArray(record.lapRows)||record.lapRows.length!==3||!record.lapRows.every((l,i)=>l?.lap===i+1&&lapFields.every(k=>count(l[k]))))fail();
  for(const k of lapFields)if(record.lapRows.reduce((n,l)=>n+l[k],0)>record[k])fail();
  const prior=state(row.pilot),out=C.applyResult(prior.state,record);if(!out.accepted)fail();const next=C.normalize(out.state);next.pendingUnlocks=[];next.lastEarned=[];const revision=prior.revision+1;
  run('INSERT INTO certified_career VALUES(?,?,?) ON CONFLICT(pilot) DO UPDATE SET state=excluded.state,revision=excluded.revision',row.pilot,JSON.stringify(next),revision);
  const result={accepted:true,id,revision,state:next,newMedals:out.newMedals,newUnlocks:out.newUnlocks,unlockedCars:owned(next),place:record.place};run('UPDATE certified_career_runs SET result=? WHERE id=?',JSON.stringify(result),id);return result;
 });}
 return {state,read,start,finish};
}
module.exports={install,RULESET};
