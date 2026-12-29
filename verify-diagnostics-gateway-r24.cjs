'use strict';
const {test}=require('node:test'), A=require('node:assert/strict'), net=require('node:net'), fs=require('node:fs'),path=require('node:path'),os=require('node:os'),{spawn}=require('node:child_process'),{randomBytes,randomUUID}=require('node:crypto'),S=require('./site/js/18-diagnostics-upload.js');
const ORIGIN='http://127.0.0.1:8765',BASE='/v1/diagnostics/dashboard';
const wait=ms=>new Promise(r=>setTimeout(r,ms));
async function port(){const s=net.createServer();await new Promise(r=>s.listen(0,'127.0.0.1',r));const p=s.address().port;await new Promise(r=>s.close(r));return p;}
test('isolated single-port proxy: diagnostic opt-in transport, private dashboard session, no public export',async()=>{
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'ttr-r24-diagnostic-gateway-')),p=await port(),url='http://127.0.0.1:'+p,token=randomBytes(32).toString('base64url');
 const child=spawn(process.execPath,[path.join(__dirname,'start.cjs')],{env:{...process.env,PORT:String(p),TTR_DATA_DIR:dir,TTR_ALLOWED_ORIGINS:'',TTR_R45_ISOLATED:'1',TTR_R45_REAL_PLAY:'0',TTR_RC25_SINGLE_SLOT:'0',TTR_R18_PRIVATE_RELEASE:'1',TTR_DIAGNOSTICS_UPLOAD:'1',TTR_DIAGNOSTICS_ADMIN_TOKEN:token,NODE_ENV:'production'},stdio:['ignore','pipe','pipe']});let log='';child.stdout.on('data',x=>log+=x);child.stderr.on('data',x=>log+=x);
 try{let ready=false;for(let i=0;i<100;i++){if(child.exitCode!==null)break;try{const r=await fetch(url+'/health');if(r.ok){ready=true;break}}catch{}await wait(100)}A.ok(ready,'isolated gateway not ready');
 const report=S.minimize({htmlBuild:'R45-RC35-POST-COLLAUDO-R24-QA',trackId:'market-rush',raceMode:'career',raceDiscipline:'race',playerId:0,completed:true,difficulty:1,wholeRace:{frames:3000,fps:60,seconds:50},cars:[{id:0,lapTimes:[18.5]}],vehicleFootprints:[{id:0,model:'scatto'}]},randomUUID());A.ok(S.valid(report));
 const pre=await fetch(url+BASE+'/export');A.equal(pre.status,403);
 const post=await fetch(url+'/v1/diagnostics/ingest',{method:'POST',headers:{Origin:ORIGIN,'Content-Type':'application/json'},body:JSON.stringify(report)});A.equal(post.status,200);
 const login=await fetch(url+BASE+'/login',{method:'POST',headers:{Origin:ORIGIN,'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams({access:token}),redirect:'manual'});A.equal(login.status,303);A.equal(login.headers.get('Location'),BASE);const set=login.headers.get('Set-Cookie');A.match(set,/Secure; HttpOnly; SameSite=Strict/);A.ok(!set.includes(token));const cookie=set.split(';')[0];
 const res=await fetch(url+BASE+'/export?track=market-rush',{headers:{Cookie:cookie}});A.equal(res.status,200);A.equal(res.headers.get('Cache-Control'),'no-store, private');const body=await res.json();A.equal(body.count,1);A.equal(body.reports[0].report.track,'market-rush');A.ok(!JSON.stringify(body).includes(token));A.equal((await fetch(url+BASE+'/export',{headers:{Cookie:cookie,Origin:'https://untrusted.example'}})).status,403);
 A.ok(!log.includes(token));A.ok(fs.existsSync(path.join(dir,'diagnostics-v1.db')));
 } finally {if(child.exitCode===null&&child.signalCode===null){const done=new Promise(r=>child.once('exit',r));child.kill('SIGTERM');await done;}fs.rmSync(dir,{recursive:true,force:true});}
});
