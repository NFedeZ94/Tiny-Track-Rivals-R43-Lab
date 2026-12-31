'use strict';
// R44: expose one HTTP/WS port; isolate SQLite/profile requests from the simulation loop.
const http=require('node:http'), fs=require('node:fs'), path=require('node:path'),os=require('node:os');
const {fork}=require('node:child_process'),{randomBytes}=require('node:crypto');
const REAL=process.env.TTR_R45_REAL_PLAY==='1';
const SINGLE=process.env.TTR_RC25_SINGLE_SLOT==='1';
// R33: opt-in capacity trial on the already-isolated single Altare application. Default is unchanged.
const multiRoomValue=process.env.TTR_RC35_MULTI_ROOM;
if(multiRoomValue!==undefined&&multiRoomValue!=='0'&&multiRoomValue!=='1')throw Error('TTR_RC35_MULTI_ROOM must be 0 or 1');
const MULTI=multiRoomValue==='1';
if(MULTI&&(!REAL||!SINGLE))throw Error('R33 multi-room requires guarded RC25 single-slot real play');
if(MULTI&&process.env.TTR_MAX_ACTIVE_RACES!==undefined&&!['1','2'].includes(process.env.TTR_MAX_ACTIVE_RACES))throw Error('R33 multi-room requires TTR_MAX_ACTIVE_RACES=1 or 2');
// The second active race needs its own explicit opt-in; three lobbies can safely be tested first.
const MULTI_ACTIVE=MULTI&&process.env.TTR_MAX_ACTIVE_RACES==='2'?'2':'1';
// R48: every race runs in a thread of its own and starts only if the processor and the memory have room for it (race/r48-capacity.cjs). The numbers below are a ceiling, not a promise.
// TTR_RACE_THREADS=0 goes back to the one race at a time of R47, with its limits. TTR_ONLINE_RACES (1-24) lowers or raises the ceiling. Neither is needed.
const threadsValue=process.env.TTR_RACE_THREADS;
if(threadsValue!==undefined&&threadsValue!=='0'&&threadsValue!=='1')throw Error('TTR_RACE_THREADS must be 0 or 1');
const THREADS=threadsValue===undefined?REAL:threadsValue==='1',RACES=process.env.TTR_ONLINE_RACES===undefined?12:Number(process.env.TTR_ONLINE_RACES);
if(!Number.isInteger(RACES)||RACES<1||RACES>24)throw Error('TTR_ONLINE_RACES must be between 1 and 24');
// The limits of one race at a time may still be among the variables of the hosting: with threads they no longer say anything, so they are put aside and nobody has to touch them.
if(THREADS)for(const [k,v] of Object.entries({TTR_MAX_ACTIVE_RACES:String(RACES),TTR_MAX_ROOMS:String(Math.min(40,RACES*2)),TTR_MAX_QUEUE:'40'})){if(process.env[k]!==undefined&&process.env[k]!==v)console.log('[TTR] '+k+'='+process.env[k]+' is no longer used: races run in threads, ceiling '+v);process.env[k]=v;}
const SINGLE_ORIGIN='https://tiny-track-rivals-online.go.altare.global';
if(SINGLE&&(!REAL||process.env.TTR_RC25_BACKUP_CONFIRMED!=='1'||process.env.TTR_RC25_ORIGIN!==SINGLE_ORIGIN))throw Error('RC25 single slot requires real play, explicit backup confirmation and exact existing origin');
if(REAL&&!SINGLE&&process.env.TTR_RC25_ORIGIN===SINGLE_ORIGIN)throw Error('RC25 existing origin requires explicit single slot mode');
const TEST_DIR=SINGLE?'ttr-rc25-single-slot-test-data':'ttr-rc25-test-data';
const MARKER_TEXT=SINGLE?'RC25 SINGLE SLOT TEST ONLY\n':'RC25 ISOLATED TEST ONLY\n';
if(REAL){for(const [k,v] of Object.entries({TTR_LAB_PACED_LOOP:'0',TTR_LAB_ROOM_SLICE_MS:'3',TTR_LAB_SNAPSHOT_HZ:'30',TTR_LAB_SNAPSHOT_FAST:'1',...(THREADS?{}:{TTR_MAX_ROOMS:MULTI?'3':'2',TTR_MAX_ACTIVE_RACES:MULTI_ACTIVE,TTR_MAX_QUEUE:'8'})})){if(process.env[k]!==undefined&&process.env[k]!==v)throw Error('RC25 real play requires '+k+'='+v);process.env[k]=v;}}
const {createService}=require('./race/server.js'),Ranked=require('./race/ranked-runtime.cjs'),Durable=require('./race/durable-finish.cjs');
const PORT=Number(process.env.PORT||process.env.SERVER_PORT||10000);
if(!Number.isInteger(PORT)||PORT<1||PORT>65535)throw Error('Invalid public port');
if(process.env.TTR_R45_ISOLATED!=='1'||!process.env.TTR_DATA_DIR)throw Error('R45 candidate requires explicit isolated data directory');
if(REAL&&(process.env.TTR_R45_PUBLIC==='1'||!path.isAbsolute(process.env.TTR_DATA_DIR)||path.basename(process.env.TTR_DATA_DIR)!==TEST_DIR))throw Error('RC25 requires a separate absolute '+TEST_DIR+' directory; never use production data');
const DATA=path.resolve(process.env.TTR_DATA_DIR);if(DATA===path.join(os.homedir(),'.ttr-r44-data')||DATA==='/data')throw Error('Production data directory forbidden');
process.umask(0o077);fs.mkdirSync(DATA,{recursive:true,mode:0o700});
if(REAL){if(fs.realpathSync(DATA)!==DATA)throw Error('RC25 test directory must not be a symlink');const marker=path.join(DATA,'.rc25-test-only');if(!fs.existsSync(marker)){if(fs.readdirSync(DATA).length)throw Error('RC25 refuses existing unmarked data directory');fs.writeFileSync(marker,MARKER_TEXT,{flag:'wx',mode:0o600});}else if(fs.lstatSync(marker).isSymbolicLink()||fs.readFileSync(marker,'utf8')!==MARKER_TEXT)throw Error('Invalid RC25 isolation marker');for(const n of ['pilots.db','pilots.db-wal','pilots.db-shm','outbox']){const f=path.join(DATA,n);if(fs.existsSync(f)&&fs.lstatSync(f).isSymbolicLink())throw Error('RC25 refuses linked data');}}
const origins=REAL?[process.env.TTR_RC25_ORIGIN]:[...new Set(['http://127.0.0.1:8765',...(process.env.TTR_ALLOWED_ORIGINS||'').split(',').map(s=>s.trim()).filter(Boolean)])];
if(REAL&&!origins[0])throw Error('TTR_RC25_ORIGIN required');
for(const o of origins){const u=new URL(o);if(!REAL&&!['127.0.0.1','localhost'].includes(u.hostname))throw Error('Non-local origin forbidden in R45 candidate');if(REAL&&(u.hostname.endsWith('.github.io')||(!SINGLE&&u.hostname==='tiny-track-rivals-online.go.altare.global')))throw Error('RC25 requires a distinct test origin, never the existing game');if(u.origin!==o||!(u.protocol==='https:'||u.protocol==='http:'&&['127.0.0.1','localhost'].includes(u.hostname)))throw Error('Invalid allowed origin');}
const serveSite=REAL?require('./r45-real-play-static.cjs').staticHandler(path.join(__dirname,'site')):null;
const secret=randomBytes(32).toString('base64url');
const child=fork(path.join(__dirname,'cloud-worker.cjs'),[],{env:{...process.env,TTR_R44_ORIGINS:JSON.stringify(origins),TTR_DB_PATH:path.join(DATA,'pilots.db'),TTR_RACE_HOST_SECRET:secret,TTR_GHOST_ALL_PAIRS:'0',TTR_ENABLE_R39_VALIDATOR:'0'},stdio:['ignore','inherit','inherit','ipc']});
let service,ranked,stopping=false,cloudPort;const startupTimer=setTimeout(()=>{console.error('Cloud startup timeout');stop(1);},20000);
function stop(code=0){if(stopping)return;stopping=true;clearTimeout(startupTimer);ranked?.close();const timer=setTimeout(()=>process.exit(code||1),3500);timer.unref();const shutdown=service?service.close():Promise.resolve();shutdown.catch(()=>{code=1;}).finally(()=>{if(child.exitCode===null&&child.signalCode===null)child.kill('SIGTERM');if(child.exitCode!==null||child.signalCode!==null)process.exit(code);else child.once('exit',()=>process.exit(code));});}
child.once('error',e=>{console.error('Cloud process error:',e.message);stop(1);});child.once('exit',(c,s)=>{if(!stopping){console.error('Cloud process stopped:',c,s);stop(1);}});
process.once('SIGINT',()=>stop());process.once('SIGTERM',()=>stop());
const hop=new Set(['connection','keep-alive','proxy-authenticate','proxy-authorization','te','trailer','transfer-encoding','upgrade','proxy-connection']);
function headers(h){return Object.fromEntries(Object.entries(h).filter(([k])=>!hop.has(k.toLowerCase())));}
const syncAgent=new http.Agent({keepAlive:true,maxSockets:32,maxFreeSockets:8}),criticalAgent=new http.Agent({keepAlive:true,maxSockets:16,maxFreeSockets:4});let pendingSync=0,pendingCritical=0;
function cloudProxy(req,res){const critical=req.url==='/v1/race/ticket'||req.url==='/cloud/health';if(critical?pendingCritical>=64:pendingSync>=768){res.writeHead(429,{'Content-Type':'application/json','Retry-After':'2','Cache-Control':'no-store',...(origins.includes(req.headers.origin)?{'Access-Control-Allow-Origin':req.headers.origin,'Access-Control-Expose-Headers':'Retry-After','Vary':'Origin'}:{})});req.resume();return res.end(JSON.stringify({error:'Troppe richieste'}));}if(critical)pendingCritical++;else pendingSync++;let released=false;const release=()=>{if(released)return;released=true;if(critical)pendingCritical--;else pendingSync--;};res.once('finish',release);res.once('close',release);const url=req.url==='/cloud/health'?'/health':req.url;
 const h=headers(req.headers);delete h.host;delete h['x-forwarded-for'];delete h['x-real-ip'];h.host='127.0.0.1:'+cloudPort;
 const upstream=http.request({hostname:'127.0.0.1',port:cloudPort,path:url,method:req.method,headers:h,agent:critical?criticalAgent:syncAgent,timeout:15000},r=>{res.writeHead(r.statusCode||502,headers(r.headers));r.pipe(res);});
 upstream.on('timeout',()=>upstream.destroy(Error('Cloud timeout')));upstream.on('error',()=>{if(res.headersSent){res.destroy();return;}res.writeHead(502,{'Content-Type':'application/json','Cache-Control':'no-store'});res.end(JSON.stringify({error:'Servizio cloud non disponibile'}));});const deadline=setTimeout(()=>upstream.destroy(Error('Cloud queue timeout')),25000);deadline.unref();res.once('finish',()=>clearTimeout(deadline));res.once('close',()=>clearTimeout(deadline));req.on('aborted',()=>upstream.destroy());res.on('close',()=>{if(!res.writableEnded)upstream.destroy();});req.pipe(upstream);
}
child.once('message',m=>{try{if(stopping)return;if(!Number.isInteger(m?.port)||m.port<1||m.port>65535)throw Error('Invalid cloud port');cloudPort=m.port;
 ranked=Durable.wrap(Ranked.fromEnv({TTR_ENABLE_RANKED:'1',TTR_CLOUD_URL:'http://127.0.0.1:'+cloudPort,TTR_RACE_HOST_SECRET:secret,TTR_STAGE_LOCAL:'1'}),{TTR_RANKED_OUTBOX_DIR:path.join(DATA,'outbox')});
 service=createService({origins,maxActive:Number(process.env.TTR_MAX_ACTIVE_RACES||1),rankedHost:ranked,eventsEnabled:true,eventRewardsEnabled:true,eliminationEnabled:true,requireRegistered:true,threads:THREADS});
 const licenseHeartbeat=setInterval(()=>{if(child.connected)child.send({type:'license-budget',allow:service.licenseBudget()});},1000);licenseHeartbeat.unref();
 const original=service.server.listeners('request');if(original.length!==1)throw Error('Unexpected HTTP handler');service.server.removeListener('request',original[0]);
 service.server.on('request',(req,res)=>{res.setHeader('X-TTR-Deployment',MULTI?'R45-RC35-MULTI-ROOM-TEST':SINGLE?'R45-RC25-SINGLE-SLOT-TEST':REAL?'R45-RC25-REAL-PLAY-TEST':'R44-ONLINE-RECONNECT');res.setHeader('X-TTR-Gameplay','R45-DRIVING-C6');res.setHeader('X-TTR-Candidate','RC35-POST-COLLAUDO-R24-QA');const gitCommit=process.env.ALTARE_GIT_COMMIT_SHA;if(/^[0-9a-f]{40}$/i.test(gitCommit||''))res.setHeader('X-TTR-Commit',gitCommit);res.setHeader('X-TTR-Account-Policy','registered-only-v1');res.setHeader('X-TTR-Polish','R44-FINAL-1');if(req.url==='/cloud/health'||req.url?.startsWith('/v1/'))return cloudProxy(req,res);if(req.url?.startsWith('/internal/')){res.writeHead(404,{'Cache-Control':'no-store'});return res.end('Not found');}if(serveSite&&serveSite(req,res))return;return original[0].call(service.server,req,res);});
 service.server.on('error',e=>{console.error('Race startup failed:',e.code||e.message);stop(1);});service.server.listen(PORT,REAL?'0.0.0.0':'127.0.0.1',()=>{clearTimeout(startupTimer);console.log('TTR R44 online listening on '+PORT+' (bounded active races; cloud isolated; verified ghost upload disabled)');ranked.drain().catch(e=>console.warn('Outbox:',e.message));});
 }catch(e){console.error('Startup failed:',e.message);stop(1);}});
