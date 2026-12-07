'use strict';
// Trusted progression service adapter, not a public RPC. Uses the same transaction/database as R29.
const C=require('../r30/js/39-r30-core.js');
function install({db,q,run,all,tx,clock,requireAuth}){
 db.exec(`CREATE TABLE IF NOT EXISTS friend_links(a TEXT NOT NULL REFERENCES pilots(id),b TEXT NOT NULL REFERENCES pilots(id),requester TEXT NOT NULL REFERENCES pilots(id),state TEXT NOT NULL CHECK(state IN ('pending','accepted')),created INTEGER NOT NULL,PRIMARY KEY(a,b),CHECK(a<b));
 CREATE TABLE IF NOT EXISTS friend_blocks(owner TEXT NOT NULL REFERENCES pilots(id),target TEXT NOT NULL REFERENCES pilots(id),PRIMARY KEY(owner,target));
 CREATE TABLE IF NOT EXISTS recent_rivals(pilot TEXT NOT NULL REFERENCES pilots(id),rival TEXT NOT NULL REFERENCES pilots(id),at INTEGER NOT NULL,PRIMARY KEY(pilot,rival));
 CREATE TABLE IF NOT EXISTS season_scores(season TEXT NOT NULL,pilot TEXT NOT NULL REFERENCES pilots(id),mode TEXT NOT NULL CHECK(mode IN ('race','elimination')),rating INTEGER NOT NULL,played INTEGER NOT NULL DEFAULT 0,PRIMARY KEY(season,pilot,mode));
 CREATE INDEX IF NOT EXISTS season_rank ON season_scores(season,mode,rating DESC);
 CREATE TABLE IF NOT EXISTS season_awards(season TEXT NOT NULL,pilot TEXT NOT NULL REFERENCES pilots(id),mode TEXT NOT NULL,division TEXT NOT NULL,PRIMARY KEY(season,pilot,mode));
 CREATE TABLE IF NOT EXISTS service_flags(id INTEGER PRIMARY KEY CHECK(id=1),maintenance INTEGER NOT NULL DEFAULT 0,events INTEGER NOT NULL DEFAULT 1);
 INSERT OR IGNORE INTO service_flags(id) VALUES(1);`);
 const fail=m=>{throw Error(m)},valid=v=>typeof v==='string'&&/^[a-zA-Z0-9_-]{1,80}$/.test(v);
 const pair=(a,b)=>a<b?[a,b]:[b,a];
 const blocked=(a,b)=>!!q('SELECT 1 FROM friend_blocks WHERE (owner=? AND target=?) OR (owner=? AND target=?)',a,b,b,a);
 const publicPilot=id=>{const p=q('SELECT id,name,cosmetic FROM pilots WHERE id=?',id);return p?{...p,cosmetic:JSON.parse(p.cosmetic)}:null;};
 function find(t,name){const id=requireAuth(t);if(typeof name!=='string'||name.length>60)return null;const p=q('SELECT id FROM pilots WHERE name_key=?',name.normalize('NFKC').trim().toLowerCase());return p&&p.id!==id&&!blocked(id,p.id)?publicPilot(p.id):null;}
 function request(t,target){const id=requireAuth(t);if(!valid(target)||target===id||!publicPilot(target)||blocked(id,target))fail('Pilota non disponibile');return tx(()=>{const [a,b]=pair(id,target);const old=q('SELECT state,requester FROM friend_links WHERE a=? AND b=?',a,b);if(old)return {state:old.state};const n=q('SELECT count(*) AS n FROM friend_links WHERE a=? OR b=?',id,id).n;const m=q('SELECT count(*) AS n FROM friend_links WHERE a=? OR b=?',target,target).n;if(n>=100||m>=100)fail('Limite amici raggiunto');run("INSERT INTO friend_links VALUES(?,?,?,'pending',?)",a,b,id,clock());return {state:'pending'};});}
 function accept(t,target){const id=requireAuth(t);if(!valid(target)||id===target||blocked(id,target))fail('Richiesta non disponibile');const [a,b]=pair(id,target);return {accepted:!!run("UPDATE friend_links SET state='accepted' WHERE a=? AND b=? AND requester=? AND state='pending'",a,b,target).changes};}
 function remove(t,target){const id=requireAuth(t);if(!valid(target))fail('Pilota non valido');return {removed:!!run('DELETE FROM friend_links WHERE a=? AND b=?',...pair(id,target)).changes};}
 function block(t,target,on=true){const id=requireAuth(t);if(!valid(target)||target===id||!publicPilot(target)||typeof on!=='boolean')fail('Pilota non valido');return tx(()=>{if(on){run('INSERT OR IGNORE INTO friend_blocks VALUES(?,?)',id,target);run('DELETE FROM friend_links WHERE a=? AND b=?',...pair(id,target));}else run('DELETE FROM friend_blocks WHERE owner=? AND target=?',id,target);return {blocked:on};});}
 function friends(t){const id=requireAuth(t);return all('SELECT a,b,requester,state FROM friend_links WHERE a=? OR b=? ORDER BY created DESC',id,id).map(r=>({...publicPilot(r.a===id?r.b:r.a),state:r.state,incoming:r.requester!==id&&r.state==='pending'}));}
 function rivals(t){const id=requireAuth(t);return all('SELECT rival,at FROM recent_rivals WHERE pilot=? ORDER BY at DESC LIMIT 20',id).filter(r=>!blocked(id,r.rival)).map(r=>({...publicPilot(r.rival),at:r.at}));}
 const division=r=>r<800?'bronze':r<1000?'silver':r<1200?'gold':r<1500?'platinum':r<1800?'diamond':'legend';
 function updateSeason(m,rows,at){const season=C.season(at);for(const r of rows){const prev=q('SELECT rating,season FROM season_scores WHERE pilot=? AND mode=? ORDER BY CAST(substr(season,8) AS INTEGER) DESC LIMIT 1',r.id,m);if(prev&&prev.season!==season.id){run('INSERT OR IGNORE INTO season_awards VALUES(?,?,?,?)',prev.season,r.id,m,division(prev.rating));}const base=prev?prev.season===season.id?prev.rating:C.resetRating(prev.rating):1000;run('INSERT OR IGNORE INTO season_scores VALUES(?,?,?,?,0)',season.id,r.id,m,base);}
 const ranked=rows.map(r=>({...r,sr:q('SELECT rating FROM season_scores WHERE season=? AND pilot=? AND mode=?',season.id,r.id,m).rating,delta:0}));for(let i=0;i<ranked.length;i++)for(let j=i+1;j<ranked.length;j++){let a=ranked[i],b=ranked[j];const score=a.abandoned!==b.abandoned?(a.abandoned?0:1):(a.abandoned&&b.abandoned)?0.5:(a.rank<b.rank?1:0);const delta=Math.round(32*(score-1/(1+10**((b.sr-a.sr)/400)))/(ranked.length-1));a.delta+=delta;b.delta-=delta;}
 for(const a of ranked){run('UPDATE season_scores SET rating=?,played=played+1 WHERE season=? AND pilot=? AND mode=?',Math.max(0,a.sr+a.delta),season.id,a.id,m);for(const b of ranked)if(a.id!==b.id)run('INSERT INTO recent_rivals VALUES(?,?,?) ON CONFLICT(pilot,rival) DO UPDATE SET at=excluded.at',a.id,b.id,at);run('DELETE FROM recent_rivals WHERE pilot=? AND rival NOT IN (SELECT rival FROM recent_rivals WHERE pilot=? ORDER BY at DESC,rival LIMIT 20)',a.id,a.id);}
 }
 function board(m,limit=50){if(!['race','elimination'].includes(m))fail('Modalità non valida');const s=C.season(clock());return {season:s,rows:all('SELECT pilot,rating,played FROM season_scores WHERE season=? AND mode=? ORDER BY rating DESC,pilot LIMIT ?',s.id,m,Math.min(100,Math.max(1,Number.isInteger(limit)?limit:50))).map(x=>({...publicPilot(x.pilot),rating:x.rating,played:x.played,division:division(x.rating)}))};}
 function profileSeason(t){const id=requireAuth(t),s=C.season(clock());return {season:s,scores:all('SELECT mode,rating,played FROM season_scores WHERE season=? AND pilot=?',s.id,id),awards:all('SELECT season,mode,division FROM season_awards WHERE pilot=? ORDER BY season DESC LIMIT 40',id)};}
 function flags(){const f=q('SELECT maintenance,events FROM service_flags WHERE id=1');return {maintenance:!!f.maintenance,events:!!f.events};}
 // Only local trusted administrator/host; never exposed as client RPC.
 function setFlags(value){if(typeof value?.maintenance!=='boolean'||typeof value?.events!=='boolean')fail('Flags non validi');run('UPDATE service_flags SET maintenance=?,events=? WHERE id=1',Number(value.maintenance),Number(value.events));return flags();}
 function event(){return flags().events&&!flags().maintenance?C.weeklyEvent(clock()):null;}
 return {find,request,accept,remove,block,friends,rivals,updateSeason,board,profileSeason,flags,setFlags,event};
}
module.exports={install};
