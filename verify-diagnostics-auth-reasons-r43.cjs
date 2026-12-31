'use strict';
const {test}=require('node:test'),A=require('node:assert/strict'),fs=require('node:fs'),os=require('node:os'),path=require('node:path');
const {create}=require('./cloud/server-foundation/http.cjs');
const BASE='/v1/diagnostics/dashboard',EXPORT='/v1/diagnostics/admin/export',origin='https://owner.example',key='A'.repeat(64),wrong='B'.repeat(64);
test('operator-only diagnostic codes distinguish causes, preserve HTTP denial, never log secrets or raw headers, and rate-limit each fixed reason',async()=>{
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'ttr-r43-auth-'));let t=1700000000000;const logs=[],saved=console.warn;console.warn=(...v)=>logs.push(v.join(' '));
 let s;
 try{
  s=create({dbPath:path.join(dir,'pilots.db'),origins:[origin],clock:()=>t,diagnosticsEnabled:true,diagnosticsAdminToken:key});await new Promise(r=>s.server.listen(0,'127.0.0.1',r));const url='http://127.0.0.1:'+s.server.address().port;
  const exp=h=>fetch(url+EXPORT,{method:'POST',headers:{'Content-Type':'application/json',...h},body:JSON.stringify({offset:0,limit:1})});
  const form=(k,h)=>fetch(url+BASE+'/login',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded',...h},body:new URLSearchParams({access:k}),redirect:'manual'});
  for(let i=0;i<8;i++){const r=await exp({});A.equal(r.status,403);A.deepEqual(await r.json(),{error:'Accesso negato'});}
  A.equal(logs.filter(l=>l.endsWith('AUTH_HEADER_MISSING')).length,1);
  A.equal((await exp({Authorization:'wrong-format'})).status,403);
  A.equal((await exp({Authorization:'Bearer '+wrong})).status,403);
  A.equal((await exp({Authorization:'Bearer '+key,Origin:origin})).status,403);
  A.equal((await form(key,{})).status,403);
  A.equal((await form(key,{Origin:'https://reject.example'})).status,403);
  A.equal((await form(wrong,{Origin:origin})).status,403);
  A.equal((await form(key,{Origin:origin})).status,303);
  A.equal((await exp({Authorization:'Bearer '+key})).status,200);
  t+=60001;A.equal((await exp({})).status,403);A.equal(logs.filter(l=>l.endsWith('AUTH_HEADER_MISSING')).length,2);
  for(const reason of ['export AUTH_HEADER_MISSING','export AUTH_HEADER_INVALID','export KEY_NOT_RECOGNIZED','export ORIGIN_PRESENT','dashboard ORIGIN_MISSING','dashboard ORIGIN_NOT_ALLOWED','dashboard KEY_NOT_RECOGNIZED'])A.ok(logs.some(l=>l.endsWith(reason)),reason);
  for(const raw of [key,wrong,origin,'https://reject.example','wrong-format'])A.ok(logs.every(l=>!l.includes(raw)),raw);
  A.ok(logs.every(l=>/^\[TTR diagnostics auth\] (export|dashboard) [A-Z_]+$/.test(l)));
 }finally{console.warn=saved;if(s){s.server.closeAllConnections?.();await s.close();}fs.rmSync(dir,{recursive:true,force:true});}
});
