'use strict';
const {randomBytes,randomUUID,createHash}=require('node:crypto');
const digest=v=>createHash('sha256').update(v).digest('hex');
const secret=v=>typeof v==='string'&&/^[A-Za-z0-9_-]{43}$/.test(v);
const id=v=>typeof v==='string'&&/^[a-zA-Z0-9_-]{1,80}$/.test(v);
const room=v=>typeof v==='string'&&/^[A-Z0-9]{4,8}$/.test(v);
const fail=()=>{throw Error('Richiesta non valida');};
function install({db,q,run,all,tx,clock,requireAuth,view,settleRace,settleEvent,social}){
 db.exec(`CREATE TABLE IF NOT EXISTS race_tickets(hash TEXT PRIMARY KEY,pilot TEXT NOT NULL REFERENCES pilots(id),expires INTEGER NOT NULL);
 CREATE TABLE IF NOT EXISTS host_admissions(id TEXT PRIMARY KEY,pilot TEXT NOT NULL REFERENCES pilots(id),expires INTEGER NOT NULL,used INTEGER NOT NULL DEFAULT 0);
 CREATE TABLE IF NOT EXISTS host_matches(id TEXT PRIMARY KEY,mode TEXT NOT NULL,players TEXT NOT NULL,created INTEGER NOT NULL,completed INTEGER NOT NULL DEFAULT 0);
 CREATE TABLE IF NOT EXISTS lobby_presence(pilot TEXT PRIMARY KEY REFERENCES pilots(id),seen INTEGER NOT NULL);
 CREATE TABLE IF NOT EXISTS friend_invites(id TEXT PRIMARY KEY,sender TEXT NOT NULL REFERENCES pilots(id),target TEXT NOT NULL REFERENCES pilots(id),room TEXT NOT NULL,expires INTEGER NOT NULL);
 CREATE INDEX IF NOT EXISTS friend_invites_target ON friend_invites(target,expires);`);
 function sweep(){const now=clock();run('DELETE FROM race_tickets WHERE expires<=?',now);run('DELETE FROM host_admissions WHERE expires<=?',now);run('DELETE FROM friend_invites WHERE expires<=?',now);run('DELETE FROM lobby_presence WHERE seen<=?',now-120000);run('DELETE FROM host_matches WHERE created<?',now-7*86400000);}
 function ticket(t){const pilot=requireAuth(t);if(social.flags().maintenance)fail();return tx(()=>{sweep();run('DELETE FROM race_tickets WHERE pilot=?',pilot);const token=randomBytes(32).toString('base64url');run('INSERT INTO race_tickets VALUES(?,?,?)',digest(token),pilot,clock()+60000);return {ticket:token,expiresInMs:60000};});}
 // Only the trusted host may exchange a short-lived single-use ticket. Never send long-lived session credentials to a match host.
 function admit(token){if(!secret(token)||social.flags().maintenance)fail();return tx(()=>{sweep();const r=q('SELECT pilot FROM race_tickets WHERE hash=? AND expires>?',digest(token),clock());if(!r)fail();run('DELETE FROM race_tickets WHERE hash=?',digest(token));const admission=randomUUID();run('INSERT INTO host_admissions VALUES(?,?,?,0)',admission,r.pilot,clock()+30*60000);const p=view(r.pilot);return {admission,pilot:p.id,name:p.name,cosmetic:{...p.cosmetic,...(Object.keys(p.equipped||{}).length?{liveries:p.equipped}:{})}};});}
 function start({mode,admissions,week}={}){if(social.flags().maintenance||!['race','elimination','event'].includes(mode)||(mode==='event'&&(!social.flags().events||week!==require('../r30/js/39-r30-core.js').weeklyEvent(clock()).week))||!Array.isArray(admissions)||admissions.length<2||admissions.length>8||new Set(admissions).size!==admissions.length||admissions.some(x=>!id(x)))fail();return tx(()=>{sweep();const rows=admissions.map(a=>q('SELECT pilot FROM host_admissions WHERE id=? AND used=0 AND expires>?',a,clock()));if(rows.some(x=>!x)||new Set(rows.map(x=>x.pilot)).size!==rows.length)fail();const players=rows.map(x=>x.pilot),match=randomUUID();for(const a of admissions)run('UPDATE host_admissions SET used=1 WHERE id=?',a);run('INSERT INTO host_matches VALUES(?,?,?,?,0)',match,mode,JSON.stringify(players),clock());return {match,players};});}
 function finish({match,players}={}){if(!id(match)||!Array.isArray(players))fail();const r=q('SELECT * FROM host_matches WHERE id=?',match);if(!r||clock()-r.created>86400000)fail();const expected=JSON.parse(r.players);if(players.length!==expected.length||new Set(players.map(x=>x?.id)).size!==expected.length||players.some(p=>!expected.includes(p?.id)))fail();if(r.mode==='event')return settleEvent(r,players);if(r.completed)return {duplicate:true};const result=settleRace({id:match,mode:r.mode,ranked:true,players});run('UPDATE host_matches SET completed=1 WHERE id=?',match);return result;}
 function pulse(t){const pilot=requireAuth(t);run('INSERT INTO lobby_presence VALUES(?,?) ON CONFLICT(pilot) DO UPDATE SET seen=excluded.seen',pilot,clock());return {expiresInMs:90000};}
 function accepted(pilot,target){return social.friends(pilot).some(p=>p.id===target&&p.state==='accepted');}
 function friends(t){requireAuth(t);return social.friends(t).map(p=>({...p,online:p.state==='accepted'&&!!q('SELECT 1 FROM lobby_presence WHERE pilot=? AND seen>?',p.id,clock()-90000)}));}
 function invite(t,{target,code}={}){const sender=requireAuth(t);if(!id(target)||!room(code)||!accepted(t,target))fail();return tx(()=>{sweep();const existing=q('SELECT id FROM friend_invites WHERE sender=? AND target=? AND room=? AND expires>?',sender,target,code,clock());if(existing)return {id:existing.id};if(q('SELECT count(*) n FROM friend_invites WHERE sender=?',sender).n>=10||q('SELECT count(*) n FROM friend_invites WHERE target=?',target).n>=20)fail();const i=randomUUID();run('INSERT INTO friend_invites VALUES(?,?,?,?,?)',i,sender,target,code,clock()+120000);return {id:i};});}
 function inbox(t){const target=requireAuth(t);return all('SELECT id,sender,room,expires FROM friend_invites WHERE target=? AND expires>? ORDER BY expires DESC LIMIT 20',target,clock()).filter(x=>accepted(t,x.sender)).map(x=>({id:x.id,from:view(x.sender).name,code:x.room,expires:x.expires}));}
 function dismiss(t,i){const target=requireAuth(t);if(!id(i))fail();return {removed:!!run('DELETE FROM friend_invites WHERE id=? AND target=?',i,target).changes};}
 return {ticket,admit,start,finish,pulse,friends,invite,inbox,dismiss};
}
module.exports={install};
