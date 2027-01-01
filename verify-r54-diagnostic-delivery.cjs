'use strict';
const fs=require('node:fs'),vm=require('node:vm'),A=require('node:assert/strict'),{test}=require('node:test');
const src=fs.readFileSync('site/js/18-diagnostics-upload-client.js','utf8'),schema=fs.readFileSync('site/js/18-diagnostics-upload.js','utf8');
const api=require('./site/js/18-diagnostics-upload.js'),origin='https://tiny-track-rivals-online.go.altare.global';
const sample=(mode='career',discipline='race')=>({htmlBuild:'R45-RC35-POST-COLLAUDO-R54-DIAGNOSTICA-QA',raceMode:mode,raceDiscipline:discipline,trackId:'bagno-sprint',completed:true,wholeRace:{frames:3000,fps:60},cars:[],playerId:0});
function harness({enabled=true}={}){
 let now=1700000000000,seq=0,busy=false,visible=true,online=true,code=200;const jobs=new Map(),storage=new Map(),events={},docs={},requests=[];
 const store={getItem:k=>storage.get(k)??null,setItem:(k,v)=>storage.set(k,v),removeItem:k=>storage.delete(k)};
 class FakeDate extends Date{static now(){return now;}}
 const ctx={location:{origin},localStorage:store,navigator:{get onLine(){return online;}},document:{get hidden(){return !visible},body:{classList:{contains:()=>false}},documentElement:{lang:'it'},addEventListener:(k,f)=>docs[k]=f},
 addEventListener:(k,f)=>events[k]=f,Date:FakeDate,AbortController,setTimeout:(f,d)=>{jobs.set(++seq,{f,at:now+d});return seq;},clearTimeout:id=>jobs.delete(id),fetch:async(url,opt)=>{A.equal(url,origin+'/v1/diagnostics/ingest');A.equal(opt.credentials,'omit');A.ok(!busy&&visible&&online);const report=JSON.parse(opt.body);A.ok(api.valid(report));requests.push(report);return{ok:code===200,status:code,headers:{get:()=>null}}},console};
 ctx.window=ctx;ctx.parent=ctx;vm.createContext(ctx);
 if(enabled)storage.set(api.CONSENT,'1');
 vm.runInContext(schema,ctx);vm.runInContext(src,ctx);const auto=ctx.TTRDiagnosticAuto;auto.configure(()=>busy);
 async function step(ms){now+=ms;for(let i=0;i<80;i++){const due=[...jobs].filter(([,j])=>j.at<=now);if(!due.length)break;for(const [id,j]of due){jobs.delete(id);j.f();}await new Promise(r=>setImmediate(r));}}
 return {auto,requests,storage,jobs,events,docs,step,busy:v=>busy=v,visible:v=>visible=v,online:v=>online=v,code:v=>code=v,now:()=>now};
}
const id=i=>'12345678-1234-1234-1234-'+String(i).padStart(12,'0');
test('R53 stranded queue regression: completed career, quick restart, then leave without a second completed report',async()=>{
 const f=harness();A(f.auto.archive(sample(),id(1)));await f.step(1000);f.busy(true);f.auto.pause();await f.step(20000);A.equal(f.requests.length,0);A.equal(f.auto.status().pending,1);f.busy(false);await f.step(4000);A.equal(f.requests.length,1);A.equal(f.requests[0].mode,'career');A.equal(f.auto.status().pending,0);A.equal(f.auto.status().lastReceipt,f.now());
});
test('podium dismissal expedites upload before immediately choosing another race, without transmitting during display',async()=>{
 const f=harness();f.busy(true);A(f.auto.archive(sample('career','elimination'),id(2)));await f.step(500);A.equal(f.requests.length,0);f.busy(false);A(f.auto.annotate(id(2),{shown:true,dismissed:true,ready:8,animated:8,failed:0,participants:8}));await f.step(0);A.equal(f.requests.length,1);A.equal(f.requests[0].discipline,'elimination');A.equal(f.requests[0].podium.animated,8);
});
test('pagehide and bfcache pageshow foreground resumes pending without requiring another race; offline keeps it',async()=>{
 const f=harness();A(f.auto.archive(sample(),id(3)));f.events.pagehide();f.visible(false);await f.step(12000);A.equal(f.requests.length,0);f.visible(true);f.online(false);f.events.pageshow();await f.step(4000);A.equal(f.requests.length,0);f.online(true);f.events.online();await f.step(0);A.equal(f.requests.length,1);A.equal(f.auto.status().pending,0);
});
test('all modes share consent and receipt; 429 retains, 400 rejects visibly, 404 retains until restart',async()=>{
 const f=harness();for(const [i,mode]of ['career','elimination','race','trial','online'].entries())A(f.auto.archive(sample(mode),id(10+i)));
 f.code(429);await f.step(9000);A.equal(f.auto.status().error,429);A.equal(f.auto.status().pending,5);A.equal(f.auto.status().lastReceipt,null);
 f.code(200);await f.step(16000);for(let i=0;i<4;i++)await f.step(3000);A.equal(f.auto.status().pending,0);A.equal(f.auto.status().error,null);A.ok(f.auto.status().lastReceipt>0);A.deepEqual([...new Set(f.requests.map(r=>r.mode))].sort(),['career','elimination','online','race','trial']);
 f.code(400);A(f.auto.archive(sample(),id(20)));await f.step(9000);A.equal(f.auto.status().error,400);A.equal(f.auto.status().pending,0);
 f.code(404);A(f.auto.archive(sample(),id(21)));await f.step(9000);A.equal(f.auto.status().error,404);A.equal(f.auto.status().pending,1);A.equal(f.auto.status().suspended,true);
});
test('consent remains optional: no historical upload, receipt local only and opt-out deletes it',async()=>{
 const f=harness({enabled:false});A.equal(f.auto.archive(sample(),id(4)),false);await f.step(30000);A.equal(f.requests.length,0);
 const d=api.create({store:{getItem:k=>f.storage.get(k),setItem:(k,v)=>f.storage.set(k,v),removeItem:k=>f.storage.delete(k)},base:origin,fetcher:async()=>({ok:true,status:200}),delay:()=>1,clear:()=>{}});
 d.setConsent(true);f.storage.set(api.RECEIPT,'1700000000000');A.equal(d.status().lastReceipt,1700000000000);d.setConsent(false);A.equal(d.status().lastReceipt,null);A.equal(d.status().pending,0);
 A.ok(fs.readFileSync('site/index.html','utf8').includes("ns='TTR_NEXT_R15H::'"));for(const file of ['site/lab-r22d/index.html','site/lab-r22d/extra-lab.html'])A.match(fs.readFileSync(file,'utf8'),/ttr_diagnostic_intro_decision_v1','ttr_diagnostic_upload_receipt_v1'\].includes\(k\)\?'TTR_NEXT_R15H::'/);
});
