'use strict';
// R44: expose one HTTP/WS port; isolate SQLite/profile requests from the simulation loop.
const http=require('node:http'), fs=require('node:fs'), path=require('node:path'),os=require('node:os');
const {fork}=require('node:child_process'),{randomBytes}=require('node:crypto');
const {createService}=require('./race/server.js'),Ranked=require('./race/ranked-runtime.cjs'),Durable=require('./race/durable-finish.cjs');
const PORT=Number(process.env.PORT||process.env.SERVER_PORT||10000);
if(!Number.isInteger(PORT)||PORT<1||PORT>65535)throw Error('Invalid public port');
const DATA=path.resolve(process.env.TTR_DATA_DIR||path.join(os.homedir(),'.ttr-r44-data'));
process.umask(0o077);fs.mkdirSync(DATA,{recursive:true,mode:0o700});
const origins=[...new Set(['https://nfedez94.github.io',...(process.env.TTR_ALLOWED_ORIGINS||'').split(',').map(s=>s.trim()).filter(Boolean)])];
for(const o of origins){const u=new URL(o);if(u.origin!==o||!(u.protocol==='https:'||u.protocol==='http:'&&['127.0.0.1','localhost'].includes(u.hostname)))throw Error('Invalid allowed origin');}
const secret=randomBytes(32).toString('base64url');
const child=fork(path.join(__dirname,'cloud-worker.cjs'),[],{env:{...process.env,TTR_R44_ORIGINS:JSON.stringify(origins),TTR_DB_PATH:path.join(DATA,'pilots.db'),TTR_RACE_HOST_SECRET:secret,TTR_GHOST_ALL_PAIRS:'0',TTR_ENABLE_R39_VALIDATOR:'0'},stdio:['ignore','inherit','inherit','ipc']});
let service,ranked,stopping=false,cloudPort;const startupTimer=setTimeout(()=>{console.error('Cloud startup timeout');stop(1);},20000);
function stop(code=0){if(stopping)return;stopping=true;clearTimeout(startupTimer);ranked?.close();const timer=setTimeout(()=>process.exit(code||1),3500);timer.unref();const shutdown=service?service.close():Promise.resolve();shutdown.catch(()=>{code=1;}).finally(()=>{if(child.exitCode===null&&child.signalCode===null)child.kill('SIGTERM');if(child.exitCode!==null||child.signalCode!==null)process.exit(code);else child.once('exit',()=>process.exit(code));});}
child.once('error',e=>{console.error('Cloud process error:',e.message);stop(1);});child.once('exit',(c,s)=>{if(!stopping){console.error('Cloud process stopped:',c,s);stop(1);}});
process.once('SIGINT',()=>stop());process.once('SIGTERM',()=>stop());
const hop=new Set(['connection','keep-alive','proxy-authenticate','proxy-authorization','te','trailer','transfer-encoding','upgrade','proxy-connection']);
function headers(h){return Object.fromEntries(Object.entries(h).filter(([k])=>!hop.has(k.toLowerCase())));}
function cloudProxy(req,res){const url=req.url==='/cloud/health'?'/health':req.url;
 const h=headers(req.headers);delete h.host;delete h['x-forwarded-for'];delete h['x-real-ip'];h.host='127.0.0.1:'+cloudPort;
 const upstream=http.request({hostname:'127.0.0.1',port:cloudPort,path:url,method:req.method,headers:h,timeout:15000},r=>{res.writeHead(r.statusCode||502,headers(r.headers));r.pipe(res);});
 upstream.on('timeout',()=>upstream.destroy(Error('Cloud timeout')));upstream.on('error',()=>{if(res.headersSent){res.destroy();return;}res.writeHead(502,{'Content-Type':'application/json','Cache-Control':'no-store'});res.end(JSON.stringify({error:'Servizio cloud non disponibile'}));});req.on('aborted',()=>upstream.destroy());res.on('close',()=>{if(!res.writableEnded)upstream.destroy();});req.pipe(upstream);
}
child.once('message',m=>{try{if(stopping)return;if(!Number.isInteger(m?.port)||m.port<1||m.port>65535)throw Error('Invalid cloud port');cloudPort=m.port;
 ranked=Durable.wrap(Ranked.fromEnv({TTR_ENABLE_RANKED:'1',TTR_CLOUD_URL:'http://127.0.0.1:'+cloudPort,TTR_RACE_HOST_SECRET:secret,TTR_STAGE_LOCAL:'1'}),{TTR_RANKED_OUTBOX_DIR:path.join(DATA,'outbox')});
 service=createService({origins,maxActive:1,rankedHost:ranked,eventsEnabled:true,eventRewardsEnabled:true,eliminationEnabled:true,requireRegistered:true});
 const original=service.server.listeners('request');if(original.length!==1)throw Error('Unexpected HTTP handler');service.server.removeListener('request',original[0]);
 service.server.on('request',(req,res)=>{res.setHeader('X-TTR-Deployment','R44-ONLINE-RECONNECT');res.setHeader('X-TTR-Gameplay','R44-GAMEPLAY-UNIFICATION');res.setHeader('X-TTR-Account-Policy','registered-only-v1');if(req.url==='/cloud/health'||req.url?.startsWith('/v1/'))return cloudProxy(req,res);if(req.url?.startsWith('/internal/')){res.writeHead(404,{'Cache-Control':'no-store'});return res.end('Not found');}return original[0].call(service.server,req,res);});
 service.server.on('error',e=>{console.error('Race startup failed:',e.code||e.message);stop(1);});service.server.listen(PORT,'0.0.0.0',()=>{clearTimeout(startupTimer);console.log('TTR R44 online listening on '+PORT+' (one active race; cloud isolated; verified ghost upload disabled)');ranked.drain().catch(e=>console.warn('Outbox:',e.message));});
 }catch(e){console.error('Startup failed:',e.message);stop(1);}});
