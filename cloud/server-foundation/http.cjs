'use strict';
// Separate progression process: never run HTTP/SQLite in the real-time race loop.
const http=require('node:http'), fs=require('node:fs'), path=require('node:path');
const P=require('./progression.cjs');
const {timingSafeEqual}=require('node:crypto');
const R28=require('../extension/js/35-r28-core.js');
function create({dbPath,origins,clock=Date.now,rate=120,registrationRate=8,hostSecret=null,verifyReplay=null}={}){
 if(!dbPath||!Array.isArray(origins)||!origins.length||origins.some(x=>{try{return new URL(x).origin!==x||!/^https?:\/\//.test(x);}catch{return true;}}))throw Error('Explicit database and allowed origins required');
 if(hostSecret!==null&&(typeof hostSecret!=='string'||!/^[A-Za-z0-9_-]{43,128}$/.test(hostSecret)))throw Error('Invalid host secret');
 const core=P.open(dbPath,{clock,verifyReplay});const allowed=new Set(origins),buckets=new Map();
 function take(key,limit){let now=clock(),v=buckets.get(key);if(!v||now-v.at>=60000){if(buckets.size>=10000&&!v){for(const [k,b] of buckets)if(now-b.at>=60000)buckets.delete(k);if(buckets.size>=10000)return false;}v={at:now,n:0};buckets.set(key,v);}return ++v.n<=limit;}
 const routes=new Map(Object.entries({
 'register':(t,b)=>core.register(b.name,b.cosmetic),'recover':(t,b)=>core.recover(b.code),'logout':t=>{core.logout(t);return {ok:true};},'profile':t=>core.get(t),'cosmetics':(t,b)=>core.cosmetics(t,b.cosmetic),'livery/equip':(t,b)=>core.livery.equip(t,b),
 'backup/read':t=>core.loadOffline(t),'backup/write':(t,b)=>{if(!b.data||Object.keys(b.data).some(k=>k!=='progression')||!R28.validate(b.data.progression))throw Error('Backup non valido');return core.saveOffline(t,b.revision,b.data);},
 'career/read':t=>core.career.read(t),'career/write':(t,b)=>core.career.write(t,b),
 'weekly':t=>core.weekly(t),'rankings':(t,b)=>core.social.board(b.mode),'season':t=>core.social.profileSeason(t),'events':()=>({event:core.social.event(),flags:core.social.flags(),activeInGame:false}),
 'friends/list':t=>core.social.friends(t),'friends/find':(t,b)=>core.social.find(t,b.name),'friends/request':(t,b)=>core.social.request(t,b.target),'friends/accept':(t,b)=>core.social.accept(t,b.target),'friends/remove':(t,b)=>core.social.remove(t,b.target),'friends/block':(t,b)=>core.social.block(t,b.target,b.on),'rivals':t=>core.social.rivals(t),
 'presence/pulse':t=>core.bridge.pulse(t),'presence/friends':t=>core.bridge.friends(t),'invites/send':(t,b)=>core.bridge.invite(t,b),'invites/list':t=>core.bridge.inbox(t),'invites/dismiss':(t,b)=>core.bridge.dismiss(t,b.id),
 ...(hostSecret?{'race/ticket':t=>core.bridge.ticket(t)}:{}),
 ...(typeof verifyReplay==='function'?{'ghosts/submit':(t,b)=>{if(typeof b.bytes!=='string'||b.bytes.length>174764||!/^[A-Za-z0-9+/]+={0,2}$/.test(b.bytes))throw Error('Replay non valido');const bytes=Buffer.from(b.bytes,'base64');if(bytes.toString('base64')!==b.bytes)throw Error('Replay non valido');return core.submitGhost(t,{track:b.track,car:b.car,version:b.version,bytes});}}:{}),
 'ghosts/list':(t,b)=>core.ghostBoard(b.track,b.car,b.version),'ghosts/download':(t,b)=>{const g=core.ghost(b.pilot,b.track,b.car,b.version);return g?{ms:g.ms,digest:g.digest,bytes:g.bytes.toString('base64')}:null;}
 }));
 const internal=new Map([['admit',b=>core.bridge.admit(b.ticket)],['start',b=>core.bridge.start(b)],['finish',b=>core.bridge.finish(b)]]);
 function trusted(req){const h=req.headers.authorization;const expected='Bearer '+hostSecret;return !!hostSecret&&typeof h==='string'&&Buffer.byteLength(h)===Buffer.byteLength(expected)&&timingSafeEqual(Buffer.from(h),Buffer.from(expected));}
 const server=http.createServer(async(req,res)=>{
 res.setHeader('Cache-Control','no-store');res.setHeader('X-Content-Type-Options','nosniff');res.setHeader('Vary','Origin');res.setHeader('Content-Type','application/json; charset=utf-8');const send=(status,value)=>{res.statusCode=status;res.end(JSON.stringify(value));};
 const origin=req.headers.origin;if(origin&&!allowed.has(origin))return send(403,{error:'Origine non consentita'});if(origin)res.setHeader('Access-Control-Allow-Origin',origin);
 if(req.method==='OPTIONS'){if(!origin)return send(403,{error:'Origine richiesta'});res.setHeader('Access-Control-Allow-Methods','POST, GET, OPTIONS');res.setHeader('Access-Control-Allow-Headers','Content-Type, Authorization');res.statusCode=204;return res.end();}
 if(req.method==='GET'&&req.url==='/health')return send(200,{ok:true,release:'R42',allGhostPairs:process.env.TTR_GHOST_ALL_PAIRS==='1'&&typeof verifyReplay==='function',raceConnected:false,hostBridgeConfigured:!!hostSecret,replayValidation:typeof verifyReplay==='function'});
 const hostAction=req.url?.startsWith('/internal/race/')?req.url.slice(15):'';const isHost=!!hostAction&&internal.has(hostAction)&&!!hostSecret;const action=req.url?.startsWith('/v1/')?req.url.slice(4):'';if(req.method!=='POST'||(!isHost&&!routes.has(action)))return send(404,{error:'Operazione non disponibile'});
 const ip=req.socket.remoteAddress||'unknown';if(!take('ip:'+ip,rate))return send(429,{error:'Troppe richieste'});const anonymous=['register','recover'].includes(action);if(anonymous&&!take('auth:'+ip,registrationRate))return send(429,{error:'Troppi tentativi'});
 if(isHost&&(origin||!trusted(req)))return send(403,{error:'Accesso host negato'});
 const t=(req.headers.authorization||'').match(/^Bearer ([A-Za-z0-9_-]{43})$/)?.[1];if(!isHost&&!anonymous&&!core.auth(t))return send(401,{error:'Sessione non valida'});
 if(!/^application\/json(?:;|$)/i.test(req.headers['content-type']||''))return send(415,{error:'Formato non valido'});
 if(Number(req.headers['content-length']||0)>270000)return send(413,{error:'Richiesta troppo grande'});
 try{let chunks=[],size=0;for await(const chunk of req){size+=chunk.length;if(size>270000){send(413,{error:'Richiesta troppo grande'});return;}chunks.push(chunk);}const b=JSON.parse(Buffer.concat(chunks).toString('utf8'));if(!b||typeof b!=='object'||Array.isArray(b))throw Error('bad');const value=await (isHost?internal.get(hostAction)(b):routes.get(action)(t,b));return send(200,{data:value});}catch(e){const msg=e.message||'';const known=/^(Nickname non valido|Recupero non valido|Backup non valido|Backup troppo grande|Pilota non disponibile|Richiesta non disponibile|Pilota non valido|Limite amici raggiunto|Modalità non valida|Filtro non valido)$/u.test(msg);return send(400,{error:known?msg:/UNIQUE constraint failed: pilots.name_key/.test(msg)?'Nickname già utilizzato':'Richiesta non valida'});}
 });server.requestTimeout=15000;server.headersTimeout=10000;server.keepAliveTimeout=5000;
 return {server,core,close:async()=>{await new Promise(r=>server.close(r));core.close();}};
}
if(require.main===module){const dbPath=process.env.TTR_DB_PATH;if(!dbPath||!path.isAbsolute(dbPath))throw Error('TTR_DB_PATH absolute persistent file required');fs.mkdirSync(path.dirname(dbPath),{recursive:true,mode:0o700});process.umask(0o077);const verifier=process.env.TTR_ENABLE_R39_VALIDATOR==='1'?require('../r39/server/validate.cjs').create({site:process.env.TTR_R39_SITE,python:process.env.TTR_R39_PYTHON||'python3'}):null;const s=create({dbPath,verifyReplay:verifier,origins:(process.env.TTR_ORIGINS||'').split(',').filter(Boolean),hostSecret:process.env.TTR_RACE_HOST_SECRET||null});const port=Number(process.env.PORT||8080);s.server.listen(port,process.env.HOST||'0.0.0.0',()=>console.log('TTR progression R32 listening',port));for(const sig of ['SIGINT','SIGTERM'])process.once(sig,()=>s.close().then(()=>process.exit(0)));}
module.exports={create};
