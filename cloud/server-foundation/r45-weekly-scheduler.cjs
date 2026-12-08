'use strict';
// One lightweight calendar pass in the account process, never in the simulation loop.
const {weekStart}=require('./r45-rewards.cjs');
const WEEK=604800000,GRACE=15*60000;
const stamp=t=>Date.parse(weekStart(t)+'T00:00:00Z');
function install({db,q,run,all,clock,trialEvents,rewards,social,trialEnabled,enabled,presets=require('./r45-qualification-beta.json').events}){
 db.exec(`CREATE INDEX IF NOT EXISTS r45_proofs_event_status ON r45_career_proofs(json_extract(config,'$.event'),status); CREATE TABLE IF NOT EXISTS r45_auto_calendar(id INTEGER PRIMARY KEY CHECK(id=1),anchor INTEGER NOT NULL); CREATE TABLE IF NOT EXISTS r45_auto_review(kind TEXT NOT NULL,ref TEXT NOT NULL,reason TEXT NOT NULL,created INTEGER NOT NULL,PRIMARY KEY(kind,ref));`);
 function hold(kind,ref,reason){run('INSERT OR IGNORE INTO r45_auto_review VALUES(?,?,?,?)',kind,ref,reason,clock());}
 function tick(){const now=clock(),out={created:null,finalized:[],held:[],waiting:[]};if(!enabled||social.flags().maintenance||!social.flags().events)return out;
  if(trialEnabled){const start=stamp(now),end=start+WEEK;run('INSERT OR IGNORE INTO r45_auto_calendar VALUES(1,?)',now===start?start:end);const anchor=q('SELECT anchor FROM r45_auto_calendar WHERE id=1').anchor;
   if(start>=anchor&&presets.length&&!q('SELECT 1 FROM r45_trial_events WHERE starts<? AND ends>? LIMIT 1',end,start)){const index=Math.floor((start-anchor)/WEEK)%presets.length,p=presets[index],id='auto-tt-'+weekStart(start);trialEvents.create({id,track:p.track,car:p.car,qualifyingMs:p.qualifyingMs,starts:start,ends:end});out.created=id;}
  }
  for(const e of all("SELECT e.id,e.starts,e.ends FROM r45_trial_events e WHERE e.closed IS NULL AND e.ends<=? AND NOT EXISTS (SELECT 1 FROM r45_auto_review h WHERE h.kind='trial' AND h.ref=e.id) ORDER BY e.ends LIMIT 8",now-GRACE)){
   if(q('SELECT 1 FROM r45_auto_review WHERE kind=? AND ref=?','trial',e.id)){out.held.push(e.id);continue;}
   if(q("SELECT 1 FROM r45_career_proofs WHERE status IN ('pending','running') AND json_extract(config,'$.event')=? LIMIT 1",e.id)){out.waiting.push(e.id);continue;}
   if(q("SELECT 1 FROM r45_career_proofs WHERE status='failed' AND json_extract(config,'$.event')=? LIMIT 1",e.id)){hold('trial',e.id,'failed_verification');out.held.push(e.id);continue;}
   // Only confirmed eligible top-ten candidates can receive rank prizes; any associated signal requires review.
   const top=all('SELECT r.pilot FROM r45_trial_event_results r JOIN r45_trial_events e ON e.id=r.event WHERE r.event=? AND (e.qualifying_ms IS NULL OR r.ms<=e.qualifying_ms) ORDER BY r.ms,r.pilot LIMIT 10',e.id);
   if(top.some(p=>q("SELECT 1 FROM r45_anomalies a JOIN r45_career_proofs p ON p.pilot=a.pilot AND p.id=a.race WHERE a.source='trial' AND a.pilot=? AND json_extract(p.config,'$.event')=? LIMIT 1",p.pilot,e.id)||q('SELECT 1 FROM r45_moderation WHERE pilot=? AND until>?',p.pilot,now))){hold('trial',e.id,'competitive_review');out.held.push(e.id);continue;}
   if(trialEvents.finalize(e.id,{reviewComplete:true}))out.finalized.push(e.id);
  }
  for(const w of all("SELECT DISTINCT s.week,s.mode FROM r45_week_scores s LEFT JOIN r45_week_closed c ON c.week=s.week AND c.mode=s.mode WHERE c.week IS NULL AND s.week<=? AND NOT EXISTS (SELECT 1 FROM r45_auto_review h WHERE h.kind='weekly' AND h.ref=s.week||':'||s.mode) ORDER BY s.week,s.mode LIMIT 8",weekStart(now-WEEK-GRACE))){const start=Date.parse(w.week+'T00:00:00Z'),end=start+WEEK,ref=w.week+':'+w.mode;if(now<end+GRACE)continue;
   if(q('SELECT 1 FROM r45_auto_review WHERE kind=? AND ref=?','weekly',ref)){out.held.push(ref);continue;}
   const top=all('SELECT pilot FROM r45_week_scores WHERE week=? AND mode=? AND played>=5 ORDER BY points DESC,wins DESC,updated,pilot LIMIT 10',w.week,w.mode);
   if(top.some(p=>q("SELECT 1 FROM r45_anomalies WHERE pilot=? AND source='online' AND at>=? AND at<? LIMIT 1",p.pilot,start,end+GRACE)||q('SELECT 1 FROM r45_moderation WHERE pilot=? AND until>?',p.pilot,now))){hold('weekly',ref,'competitive_review');out.held.push(ref);continue;}
   if(rewards.finishWeek(w.week,w.mode,{reviewComplete:true}))out.finalized.push(ref);
  }
  return out;
 }
 let timer=null;function start(){if(!enabled||timer)return;const safe=()=>{try{tick();}catch(e){console.warn('[TTR weekly calendar]',e.message);}};safe();timer=setInterval(safe,60000);timer.unref();}
 return {tick,start,close(){if(timer)clearInterval(timer);timer=null;}};
}
module.exports={install,GRACE};
