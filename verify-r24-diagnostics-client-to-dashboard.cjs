'use strict';
const {test}=require('node:test'),A=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),os=require('node:os'),path=require('node:path'),{randomUUID,randomBytes}=require('node:crypto'),{create}=require('./cloud/server-foundation/http.cjs');
const ORIGIN='https://tiny-track-rivals-online.go.altare.global',BASE='/v1/diagnostics/dashboard';
const read=p=>fs.readFileSync(p,'utf8');
test('real settings consent and actual completion hooks, shared embedded online queue, delivery to SQLite and authenticated dashboard',async()=>{
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'ttr-r24-e2e-')),token=randomBytes(32).toString('base64url'),dbPath=path.join(dir,'pilots.db');
 const http=create({dbPath,origins:[ORIGIN],diagnosticsEnabled:true,diagnosticsAdminToken:token});
 await new Promise(r=>http.server.listen(0,'127.0.0.1',r));const url='http://127.0.0.1:'+http.server.address().port;
 const mem=new Map(),storage={getItem:k=>mem.get(k)??null,setItem:(k,v)=>mem.set(k,v),removeItem:k=>mem.delete(k)};
 let now=Date.now(),seq=0;const tasks=new Map(),inflight=[];const uploads=[];
 function later(f,d){const id=++seq;tasks.set(id,{f,at:now+d});return id;}
 function clear(id){tasks.delete(id);}
 class FakeDate extends Date{static now(){return now;}}
 class El{
  constructor(tag='div'){this.tag=tag;this.children=[];this.handlers={};this.style={};this.dataset={};this.classList={contains:()=>false};}
  append(...x){this.children.push(...x);}
  addEventListener(k,f){this.handlers[k]=f;}
  querySelector(){return null;}
 }
 function harness(root,embedded){
  let active=true,visible=!embedded,online=true,report=null;
  const row=new El('row'),document={body:new El('body'),documentElement:{lang:'it'},hidden:false,createElement:t=>new El(t),querySelector:()=>null,addEventListener(){}};
  const ctx=vm.createContext({document,location:{origin:ORIGIN},navigator:{get onLine(){return online;}},localStorage:storage,crypto:{randomUUID},AbortController,console,Date:FakeDate,setTimeout:later,clearTimeout:clear,addEventListener(){},refreshPerfHistoryUI(){},perfEnabled:true,perfTotal:{frames:3000},perfArchived:new WeakSet(),perfPodiumIds:new WeakMap(),perfHistory:{add:()=>true},perfCareerInfo:s=>s.career,perfSnapshot:()=>report,fetch:(to,options)=>{
   A.equal(to,ORIGIN+'/v1/diagnostics/ingest');A.equal(options.credentials,'omit');A.ok(!Object.hasOwn(options.headers,'Authorization'));
   const val=JSON.parse(options.body);uploads.push(val);
   const p=fetch(url+'/v1/diagnostics/ingest',{...options,headers:{...options.headers,Origin:ORIGIN}});inflight.push(p);return p;
  }});
  ctx.window=ctx;ctx.parent=embedded?{}:ctx;ctx.frameElement=embedded?{classList:{contains:k=>k==='r44-live-visible'&&visible}}:undefined;ctx.TTR_PAGELESS=false;
  // Actual sources from the entry point, not a second hand-built uploader.
  vm.runInContext(read('site/js/18-diagnostics-upload.js'),ctx);
  vm.runInContext(read('site/js/18-diagnostics-upload-client.js'),ctx);
  const legacy=read(root+'/js/06-game-legacy.js');const a=legacy.indexOf('function perfArchiveCompleted('),b=legacy.indexOf('function refreshPerfHistoryUI(',a);A(a>=0&&b>a);vm.runInContext(legacy.slice(a,b),ctx);
  ctx.TTRDiagnosticAuto.configure(()=>active);ctx.TTRDiagnosticAuto.mount(row);
  return{ctx,row,active:v=>{active=v;},visible:v=>{visible=v;},online:v=>{online=v;},emit:(mode,id,completed=true)=>{
   report={htmlBuild:'R45-RC35-POST-COLLAUDO-R24-QA',raceMode:mode,raceDiscipline:mode==='online'?'race':mode,completed,trackId:id,playerId:0,wholeRace:{frames:3000,seconds:50,fps:60},cars:[{id:0,name:'PERSONAL_NAME_NOT_SENT',lapTimes:[18.5],respawns:1},{id:1,name:'OPPONENT_NOT_SENT',lapTimes:[17.7]}],vehicleFootprints:[{id:0,model:'scatto'}],network:mode==='online'?{rttP95Ms:80,room:'PRIVATE_ROOM_NOT_SENT'}:null,profile:{token:'TOKEN_NOT_SENT'}};
   const s={mode,finished:completed,career:mode==='career'};ctx.perfArchiveCompleted(s);return s;
  }};
 }
 async function advance(ms){now+=ms;for(let i=0;i<50;i++){const due=[...tasks].filter(([,v])=>v.at<=now);if(!due.length)break;for(const [id,v] of due){tasks.delete(id);v.f();}await Promise.all(inflight.splice(0));await new Promise(r=>setImmediate(r));}}
 try{
  const main=harness('site',false),lab=harness('site/lab-r22d',true);
  // Embedded queue and consent are mapped to the exact same storage namespace in both HTML launchers.
  for(const name of ['site/lab-r22d/index.html','site/lab-r22d/extra-lab.html'])A.match(read(name),/ttr_diagnostic_upload_consent_v1','ttr_diagnostic_upload_queue_v1','ttr_diagnostic_intro_decision_v1','ttr_diagnostic_upload_receipt_v1'\].includes\(k\)\?'TTR_NEXT_R15H::'/);
  const checkbox=main.row.children[0].children[0];A.equal(checkbox.checked,false);
  main.emit('race','colazione-turbo');await advance(10000);A.equal(uploads.length,0);
  checkbox.checked=true;checkbox.handlers.change();A.equal(mem.get('ttr_diagnostic_upload_consent_v1'),'1');
  for(const [mode,track] of [['race','colazione-turbo'],['career','market-rush'],['elimination','box-di-biliardo'],['trial','bagno-sprint']])main.emit(mode,track);
  const onlineRace=lab.emit('online','desk-drift');const id=lab.ctx.perfPodiumIds.get(onlineRace);A(id);lab.ctx.TTRDiagnosticAuto.annotate(id,{shown:true,ready:4,animated:4,failed:0,participants:4});
  await advance(12000);A.equal(uploads.length,0,'never send while race is active');
  main.active(false);lab.active(false);lab.visible(false);main.online(false);
  await advance(10000);A.equal(uploads.length,0,'hidden or offline keeps the queue');
  main.online(true);
  for(let i=0;i<20&&uploads.length<5;i++)await advance(5000);
  A.equal(uploads.length,5,'one upload per completed test race');A.equal(new Set(uploads.map(x=>x.id)).size,5);A(!JSON.stringify(uploads).includes('NOT_SENT'));
  A.equal((await fetch(url+BASE+'/export')).status,403);
  const login=await fetch(url+BASE+'/login',{method:'POST',headers:{Origin:ORIGIN,'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams({access:token}),redirect:'manual'});
  A.equal(login.status,303);const cookie=login.headers.get('Set-Cookie').split(';')[0];
  const result=await (await fetch(url+BASE+'/export',{headers:{Cookie:cookie}})).json();
  A.equal(result.count,5);A.deepEqual(result.reports.map(x=>x.report.mode).sort(),['career','elimination','online','race','trial']);
  const only=await (await fetch(url+BASE+'/export?mode=online',{headers:{Cookie:cookie}})).json();A.equal(only.count,1);A.equal(only.reports[0].report.network.rttP95Ms,80);A.equal(only.reports[0].report.podium.animated,4);A.equal(only.reports[0].report.cpu,null);
  A(fs.existsSync(path.join(dir,'diagnostics-v1.db')));
  checkbox.checked=false;checkbox.handlers.change();A(!mem.has('ttr_diagnostic_upload_consent_v1'));A(!mem.has('ttr_diagnostic_upload_queue_v1'));
  console.log('5/5 modes, settings consent -> current completion hook -> real HTTP -> SQLite -> private dashboard; 0 sends in active race/hidden/offline; online podium annotated');
 }finally{http.server.closeAllConnections?.();await http.close();fs.rmSync(dir,{recursive:true,force:true});}
});
