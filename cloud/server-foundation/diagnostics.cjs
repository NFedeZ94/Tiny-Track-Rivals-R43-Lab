'use strict';
// Dedicated, bounded telemetry database: never store account data, IP, exact timestamp or raw history.
const {DatabaseSync}=require('node:sqlite'),{timingSafeEqual}=require('node:crypto'),path=require('node:path'),fs=require('node:fs');
const Schema=require('../../site/js/18-diagnostics-upload.js');
const TTL=14*86400000,ROW_LIMIT=1000,BYTE_LIMIT=12*1024*1024;
function open({dbPath,clock=Date.now,adminToken=null,origins=[]}){
 if(adminToken!==null&&!/^[A-Za-z0-9_-]{43,128}$/.test(adminToken))throw Error('Invalid diagnostic admin token');
 const file=path.join(path.dirname(dbPath),'diagnostics-v1.db');for(const f of [file,file+'-journal',file+'-wal',file+'-shm'])if(fs.existsSync(f)&&fs.lstatSync(f).isSymbolicLink())throw Error('Linked diagnostics database forbidden');const db=new DatabaseSync(file);db.exec("PRAGMA busy_timeout=1000;PRAGMA auto_vacuum=FULL;PRAGMA journal_mode=DELETE;PRAGMA max_page_count=5120;CREATE TABLE IF NOT EXISTS reports(id TEXT PRIMARY KEY,day INTEGER NOT NULL,bytes INTEGER NOT NULL,payload TEXT NOT NULL);CREATE INDEX IF NOT EXISTS reports_day ON reports(day);");
 const prune=db.prepare('DELETE FROM reports WHERE day<=?'),insert=db.prepare('INSERT OR IGNORE INTO reports(id,day,bytes,payload) VALUES(?,?,?,?)'),stats=db.prepare('SELECT count(*) n,coalesce(sum(bytes),0) bytes FROM reports'),evict=db.prepare('DELETE FROM reports WHERE id=(SELECT id FROM reports ORDER BY day,rowid LIMIT 1)'),page=db.prepare('SELECT day,payload FROM reports ORDER BY day DESC,rowid DESC LIMIT ? OFFSET ?');
 const pruneNow=()=>prune.run(Math.floor((clock()-TTL)/86400000));pruneNow();const timer=setInterval(pruneNow,3600000);timer.unref?.();
 let tokens=16,at=clock(),dailyDay=-1,dailyCount=0,adminAt=0,adminCount=0;
 // R43: operator-only aggregate receipt evidence. A successful response means
 // SQLite committed; inserted excludes duplicate IDs. No IDs, timings or
 // payloads are logged. Emit first receipt promptly and coalesce later ones.
 let receiptAccepted=0,receiptInserted=0,receiptNext=-Infinity;
 function reportStorage(kind){try{const retained=Number(stats.get().n);console.info('[TTR diagnostics storage] '+kind+' retained='+retained+' accepted='+receiptAccepted+' inserted='+receiptInserted);receiptAccepted=0;receiptInserted=0;receiptNext=clock()+60000;}catch(_){}}
 function flushReceipt(){if(receiptAccepted&&clock()>=receiptNext)reportStorage('receipt');}
 reportStorage('startup');receiptNext=-Infinity;
 const receiptTimer=setInterval(flushReceipt,60000);receiptTimer.unref?.();

 // R43: bounded operator-only diagnostic codes, never raw request data.
 // Fixed vocabulary and one message per reason/minute avoid log flooding.
 const authReasons=new Set(['ADMIN_TOKEN_UNSET','AUTH_HEADER_MISSING','AUTH_HEADER_INVALID','KEY_NOT_RECOGNIZED','ORIGIN_PRESENT','ORIGIN_MISSING','ORIGIN_NOT_ALLOWED','FETCH_SITE_REJECTED','PREFLIGHT_DENIED','LOGIN_QUERY_REJECTED','FORM_INVALID','SESSION_INVALID','RATE_LIMIT']);
 const authSources=new Set(['export','dashboard']),authNext=new Map();
 function reject(source,reason){if(!authSources.has(source)||!authReasons.has(reason))return;const key=source+':'+reason,now=clock();if((authNext.get(key)??-Infinity)>now)return;authNext.set(key,now+60000);console.warn('[TTR diagnostics auth] '+source+' '+reason);}

 function allow(){const now=clock(),day=Math.floor(now/86400000);if(day!==dailyDay){dailyDay=day;dailyCount=0;}tokens=Math.min(16,tokens+Math.max(0,now-at)*.002);at=now;if(tokens<1||dailyCount>=1000)return false;tokens--;dailyCount++;return true;}
 function trusted(h){if(!adminToken||typeof h!=='string')return false;const a=Buffer.from(h),b=Buffer.from('Bearer '+adminToken);return a.length===b.length&&timingSafeEqual(a,b);}
 function ingest(value){if(!Schema.valid(value))return false;const payload=JSON.stringify(value),bytes=Buffer.byteLength(payload);if(bytes>Schema.MAX)return false;db.exec('BEGIN IMMEDIATE');try{pruneNow();const result=insert.run(value.id,Math.floor(clock()/86400000),bytes,payload);if(result.changes){for(let s=stats.get();s.n>ROW_LIMIT||s.bytes>BYTE_LIMIT;s=stats.get())evict.run();}db.exec('COMMIT');receiptAccepted++;receiptInserted+=Number(result.changes);flushReceipt();return true;}catch(e){db.exec('ROLLBACK');throw e;}}
 // Filters are fixed SQL expressions with bound values, never SQL assembled from user input.
 const filterSQL=" WHERE (?='' OR day=?) AND (?='' OR json_extract(payload,'$.build')=?) AND (?='' OR json_extract(payload,'$.track')=?) AND (?='' OR json_extract(payload,'$.mode')=?)";
 const filterCount=db.prepare('SELECT count(*) n FROM reports'+filterSQL),filterPage=db.prepare('SELECT day,payload FROM reports'+filterSQL+' ORDER BY day DESC,rowid DESC LIMIT 25 OFFSET ?');
 function filtered(f){pruneNow();const args=[f.day,f.day?Math.floor(Date.parse(f.day+'T00:00:00Z')/86400000):0,f.build,f.build,f.track,f.track,f.mode,f.mode];return {reports:filterPage.all(...args,f.offset).map(r=>({day:new Date(Number(r.day)*86400000).toISOString().slice(0,10),report:JSON.parse(r.payload)})),offset:f.offset,limit:25,count:filterCount.get(...args).n};}
 const dashboard=require('./diagnostics-dashboard.cjs').create({token:adminToken,clock,origins,query:filtered,reject:reason=>reject('dashboard',reason)});
 function exportPage(offset,limit){pruneNow();return {reports:page.all(limit,offset).map(r=>({day:new Date(Number(r.day)*86400000).toISOString().slice(0,10),report:JSON.parse(r.payload)})),offset,limit,count:stats.get().n};}
 async function handle(req,res,send,origin){const isAdmin=req.url==='/v1/diagnostics/admin/export';if(req.method!=='POST')return send(404,{error:'Non disponibile'});
 if(isAdmin){if(origin||!trusted(req.headers.authorization)){const h=req.headers.authorization;reject('export',origin?'ORIGIN_PRESENT':!adminToken?'ADMIN_TOKEN_UNSET':typeof h!=='string'?'AUTH_HEADER_MISSING':!/^Bearer [A-Za-z0-9_-]{43,128}$/.test(h)?'AUTH_HEADER_INVALID':'KEY_NOT_RECOGNIZED');return send(403,{error:'Accesso negato'});}if(clock()-adminAt>=60000){adminAt=clock();adminCount=0;}if(++adminCount>6){reject('export','RATE_LIMIT');res.setHeader('Retry-After','60');return send(429,{error:'Troppe richieste'});}}
 else{if(!origin||req.headers.authorization||req.headers.cookie)return send(403,{error:'Accesso negato'});if(!allow()){res.setHeader('Retry-After','60');return send(429,{error:'Troppe richieste'});}}
 if(!/^application\/json(?:;|$)/i.test(req.headers['content-type']||''))return send(415,{error:'Formato non valido'});const max=isAdmin?256:Schema.MAX;if(Number(req.headers['content-length']||0)>max)return send(413,{error:'Richiesta troppo grande'});
 try{let size=0,chunks=[];for await(const chunk of req){size+=chunk.length;if(size>max)return send(413,{error:'Richiesta troppo grande'});chunks.push(chunk);}const data=JSON.parse(Buffer.concat(chunks).toString('utf8'));if(isAdmin){if(!data||Object.keys(data).some(k=>!['offset','limit'].includes(k))||!Number.isInteger(data.offset)||data.offset<0||data.offset>1000||!Number.isInteger(data.limit)||data.limit<1||data.limit>25)return send(400,{error:'Richiesta non valida'});return send(200,exportPage(data.offset,data.limit));}return ingest(data)?send(200,{ok:true}):send(400,{error:'Report non valido'});}catch{return send(400,{error:'Richiesta non valida'});}}
 return {handle,dashboard,ingest,exportPage,reject,close(){clearInterval(timer);clearInterval(receiptTimer);if(receiptAccepted)reportStorage('receipt');db.close();}};
}
module.exports={open};
