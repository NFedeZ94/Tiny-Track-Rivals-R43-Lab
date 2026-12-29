'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),os=require('node:os'),path=require('node:path');
const root=process.env.TTR_DIAG_TEST_ROOT||process.cwd(),{create}=require(path.join(root,'cloud/server-foundation/http.cjs')),S=require(path.join(root,'site/js/18-diagnostics-upload.js'));
const BASE='/v1/diagnostics/dashboard',origin='https://owner.example',token='Y'.repeat(43),newToken='Z'.repeat(43);
const data=S.minimize({htmlBuild:'R45-RC35-POST-COLLAUDO-R25-QA',trackId:'market-rush',raceMode:'race',playerId:0,completed:true,difficulty:1,wholeRace:{frames:3000,fps:60,seconds:50},cars:[{id:0,lapTimes:[18.5]}],vehicleFootprints:[{id:0,model:'scatto'}]},'12345678-1234-1234-1234-123456789abc');
test('real HTTP dashboard: protected login, strict cookie, filters, read-only export, expiration and rotation',async()=>{const dir=fs.mkdtempSync(path.join(os.tmpdir(),'ttr-dashboard-')),dbPath=path.join(dir,'pilots.db');let now=1700000000000;
 async function boot(adminToken){const s=create({dbPath,origins:[origin],clock:()=>now,diagnosticsEnabled:true,diagnosticsAdminToken:adminToken});await new Promise(r=>s.server.listen(0,'127.0.0.1',r));const url='http://127.0.0.1:'+s.server.address().port;
 const get=(p=BASE,headers={})=>fetch(url+p,{headers,redirect:'manual'}),post=(p,password,headers={Origin:origin})=>fetch(url+p,{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded',...headers},body:new URLSearchParams({access:password}),redirect:'manual'});
 return{s,url,get,post,close:async()=>{s.server.closeAllConnections?.();await s.close();}};}
 let q=await boot(token);
 try{
 const anon=await q.get();assert.equal(anon.status,200);assert.equal(anon.headers.get('Cache-Control'),'no-store, private');assert.match(anon.headers.get('Content-Security-Policy'),/frame-ancestors 'none'/);assert.match(await anon.text(),/Chiave di accesso/);
 assert.equal((await q.get(BASE+'/export')).status,403);
 assert.equal((await q.post(BASE+'/login',token,{})).status,403);
 const cross=await q.post(BASE+'/login',token,{Origin:'https://evil.example'});assert.equal(cross.status,403);assert.equal(cross.headers.has('Access-Control-Allow-Origin'),false);
 const wrong=await q.post(BASE+'/login','wrong');assert.equal(wrong.status,403);assert.ok(!(await wrong.text()).includes(token));
 const login=await q.post(BASE+'/login',token);assert.equal(login.status,303);assert.equal(login.headers.get('Location'),BASE);const set=login.headers.get('Set-Cookie');assert.match(set,/Secure; HttpOnly; SameSite=Strict/);assert.match(set,/Path=\/v1\/diagnostics\/dashboard/);assert.match(set,/Max-Age=604800/);assert.ok(!set.includes(token));const cookie=set.split(';')[0];
 const auth={Cookie:cookie};assert.equal((await q.get(BASE+'/export',{...auth,Origin:'https://evil.example'})).status,403);assert.equal((await q.get(BASE+'/export',{...auth,'Sec-Fetch-Site':'cross-site'})).status,403);assert.equal((await q.get(BASE+'/export',{Cookie:cookie+'x'})).status,403);
 const ingest=await fetch(q.url+'/v1/diagnostics/ingest',{method:'POST',headers:{'Content-Type':'application/json',Origin:origin},body:JSON.stringify(data)});assert.equal(ingest.status,200);
 const report=await q.get(BASE+'?track=market-rush',auth);assert.equal(report.status,200);const html=await report.text();assert.match(html,/market-rush/);assert.match(html,/1 report/);assert.ok(!html.includes(token));assert.ok(!html.includes(cookie));
 const json=await(await q.get(BASE+'/export?track=market-rush&mode=race',auth)).json();assert.equal(json.count,1);assert.equal(json.limit,25);
 const empty=await(await q.get(BASE+'/export?track=desk-drift',auth)).json();assert.equal(empty.count,0);
 assert.equal((await q.get(BASE+'?track='+encodeURIComponent("x' OR 1=1--"),auth)).status,400);
 assert.equal((await q.get(BASE+'?offset=1001',auth)).status,400);
 assert.equal((await q.get(BASE+'?track=market-rush&track=desk-drift',auth)).status,400);
 const pre=await fetch(q.url+BASE,{method:'OPTIONS',headers:{Origin:origin}});assert.equal(pre.status,403);assert.equal(pre.headers.has('Access-Control-Allow-Origin'),false);
 const out=await q.post(BASE+'/logout','',{Origin:origin,Cookie:cookie});assert.equal(out.status,303);assert.match(out.headers.get('Set-Cookie'),/Max-Age=0/);
 // Cookie scope grants no other admin API access.
 assert.equal((await fetch(q.url+'/v1/diagnostics/admin/export',{method:'POST',headers:{Cookie:cookie,'Content-Type':'application/json'},body:'{"offset":0,"limit":1}'})).status,403);
 now+=8*86400000;assert.equal((await q.get(BASE+'/export',auth)).status,403);
 now-=8*86400000;await q.close();q=await boot(newToken);assert.equal((await q.get(BASE+'/export',auth)).status,403);assert.equal((await q.post(BASE+'/login',token)).status,403);
 await q.close();q=await boot(null);assert.equal((await q.get()).status,404);
 }finally{await q.close();fs.rmSync(dir,{recursive:true,force:true});}
});
test('failed login has bounded global attempts and never emits credentials',async()=>{const dir=fs.mkdtempSync(path.join(os.tmpdir(),'ttr-dashboard-rate-'));const s=create({dbPath:path.join(dir,'pilots.db'),origins:[origin],diagnosticsEnabled:true,diagnosticsAdminToken:token});await new Promise(r=>s.server.listen(0,'127.0.0.1',r));try{for(let i=0;i<6;i++){const res=await fetch('http://127.0.0.1:'+s.server.address().port+BASE+'/login',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded',Origin:origin},body:'access=incorrect'});assert.equal(res.status,i===5?429:403);assert.ok(!(await res.text()).includes(token));assert.equal(res.headers.has('Set-Cookie'),false);}}finally{s.server.closeAllConnections?.();await s.close();fs.rmSync(dir,{recursive:true,force:true});}});
