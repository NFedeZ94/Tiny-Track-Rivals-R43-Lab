'use strict';
const A=require('node:assert/strict'),{test}=require('node:test'),fs=require('node:fs'),vm=require('node:vm'),os=require('node:os'),path=require('node:path');
const {randomUUID,randomBytes}=require('node:crypto'),Schema=require('./site/js/18-diagnostics-upload.js'),{create}=require('./cloud/server-foundation/http.cjs');
const build='R45-RC35-POST-COLLAUDO-R57-REPORT-MISSIONI-QA',origin='https://tiny-track-rivals-online.go.altare.global';
const sample=(mission=null,completed=true,mode='career')=>({htmlBuild:build,trackId:'colazione-turbo',raceMode:mode,raceDiscipline:'race',playerId:0,completed,wholeRace:{frames:3000,fps:60,seconds:50},cars:[],career:mission?{mission,account:'DO_NOT_SEND'}:null});
const plain=x=>JSON.parse(JSON.stringify(x));
test('optional two-enum schema; all legacy reports remain accepted; no new identifiers',()=>{
 const legacy=Schema.minimize(sample(),randomUUID());A.ok(Schema.valid(legacy));A.ok(!Object.hasOwn(legacy,'careerMission'));
 for(const stage of ['race','challenge','mastery','final','cup','cup-retry','technical','trial','rival'])for(const outcome of ['passed','failed','unknown','incomplete']){
  const r=Schema.minimize(sample({stage,outcome,username:'DO_NOT_SEND',extra:123},outcome!=='incomplete'),randomUUID());
  A.deepEqual(r.careerMission,{stage,outcome});A.ok(Schema.valid(r));
  A.ok(!JSON.stringify(r).includes('DO_NOT_SEND'));
  A.equal(Schema.valid({...r,careerMission:{...r.careerMission,user:'bad'}}),false);
  A.equal(Schema.valid({...r,mode:'online'}),false);
  A.equal(Schema.valid({...r,completed:!r.completed}),false);
  A.equal(Schema.valid({...r,careerMission:{stage:'arbitrary',outcome}}),false);
 }
 A.ok(!Object.hasOwn(Schema.minimize(sample({stage:'race',outcome:'passed'},false),randomUUID()),'careerMission'));
 A.ok(!Object.hasOwn(Schema.minimize(sample({stage:'race',outcome:'passed'},true,'race'),randomUUID()),'careerMission'));
});
test('actual Career recordResult marks measured objective on repeat and never derives outcome from old ownership',()=>{
 const ctx=vm.createContext({TTR_R39_ROSTER:true});ctx.window=ctx;
 vm.runInContext(fs.readFileSync('site/js/08-career-core.js','utf8'),ctx);vm.runInContext(fs.readFileSync('site/js/r56-career-progression.js','utf8'),ctx);
 vm.runInContext("var C=TTRCareerCore,state=C.activate(C.fresh()),activeEvent;function save(){};state.medals['0:race']=true;activeEvent=C.missionEvent(state,0,false,'challenge');",ctx);
 const ui=fs.readFileSync('site/js/09-career-ui.js','utf8'),a=ui.indexOf('function recordResult('),b=ui.indexOf('async function paintCar(',a);vm.runInContext(ui.slice(a,b),ctx);
 const make=(place=1,respawns=0)=>({mode:'career',finished:true,careerVersion:2,eventMode:'race',scene:'palco-r51-bagno-v1',trackIndex:0,trackId:'colazione-turbo',boss:false,carId:'scatto',place,racerCount:4,laps:3,respawns,failed:0,shortcuts:0,pickups:3,lapRows:[1,2,3].map(lap=>({lap,shortcuts:0,pickups:1}))});
 let rec=make(),out=ctx.recordResult(rec);A.deepEqual(plain(out.newMedals),['0:challenge']);A.equal(rec.r57MissionOutcome,'passed');
 rec=make(4);out=ctx.recordResult(rec);A.ok(out.accepted);A.deepEqual(plain(out.newMedals),[]);A.equal(rec.r57MissionOutcome,'failed');
 rec=make();out=ctx.recordResult(rec);A.deepEqual(plain(out.newMedals),[]);A.equal(rec.r57MissionOutcome,'passed');
 rec=make();rec.laps=2;out=ctx.recordResult(rec);A.equal(out.accepted,false);A.equal(rec.r57MissionOutcome,undefined);
});
test('actual archive defers a normal finish until its selected result exists; abandonment/runtime fault retained',()=>{
 const src=fs.readFileSync('site/js/06-game-legacy.js','utf8'),reports=[];
 const ctx=vm.createContext({crypto:{randomUUID},perfTotal:{frames:100},perfEnabled:true,perfArchived:new WeakSet(),perfPodiumIds:new WeakMap(),perfHistory:{add:r=>{reports.push(plain(r));return true;}},refreshPerfHistoryUI(){},console});
 ctx.window=ctx;ctx.TTRDiagnosticAuto={archive(){}};
 let a=src.indexOf('function perfCareerInfo('),b=src.indexOf('function perfCareerRound(',a);vm.runInContext(src.slice(a,b),ctx);
 ctx.perfSnapshot=s=>sample(ctx.perfCareerInfo(s)?.mission,s.finished,'career');
 a=src.indexOf('function perfArchiveCompleted(');b=src.indexOf('function refreshPerfHistoryUI(',a);vm.runInContext(src.slice(a,b),ctx);
 const e={index:0,missionOrder:56,mission:'mastery',eventMode:'race',boss:false},s={mode:'career',finished:true,careerV2:e};
 ctx.perfArchiveCompleted(s);A.equal(reports.length,0,'race has ended; result screen not yet recorded');
 s.careerRecord={r57MissionOutcome:'failed'};ctx.perfArchiveCompleted(s);ctx.perfArchiveCompleted(s);A.equal(reports.length,1);A.deepEqual(reports[0].career.mission,{stage:'mastery',outcome:'failed'});
 ctx.perfArchiveCompleted({mode:'career',careerV2:e,finished:false},true);A.deepEqual(reports[1].career.mission,{stage:'mastery',outcome:'incomplete'});
 ctx.perfArchiveCompleted({mode:'career',careerV2:e,finished:true,runtimeFault:'test'});A.deepEqual(reports[2].career.mission,{stage:'mastery',outcome:'unknown'});
 ctx.perfArchiveCompleted({mode:'career',careerV2:e,finished:true},true);A.deepEqual(reports[3].career.mission,{stage:'mastery',outcome:'unknown'});
});
test('actual local HTTP server persists both new and old reports, export authenticated and no account data',async()=>{
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'ttr-r57-')),token=randomBytes(32).toString('base64url'),dbPath=path.join(dir,'pilots.sqlite');let s;
 try{
  s=create({dbPath,origins:[origin],diagnosticsEnabled:true,diagnosticsAdminToken:token});await new Promise(r=>s.server.listen(0,'127.0.0.1',r));
  const base='http://127.0.0.1:'+s.server.address().port;
  const post=(path,body,auth=false)=>fetch(base+path,{method:'POST',headers:{'Content-Type':'application/json',...(auth?{Authorization:'Bearer '+token}:{Origin:origin})},body:JSON.stringify(body)});
  const legacy=Schema.minimize(sample(),randomUUID()),modern=Schema.minimize(sample({stage:'challenge',outcome:'passed',profile:'DO_NOT_SEND'}),randomUUID());
  for(const r of [legacy,modern,modern])A.equal((await post('/v1/diagnostics/ingest',r)).status,200);
  const invalid={...modern,id:randomUUID(),careerMission:{stage:'challenge',outcome:'passed',profile:'bad'}};A.equal((await post('/v1/diagnostics/ingest',invalid)).status,400);
  const exp=await post('/v1/diagnostics/admin/export',{offset:0,limit:25},true);A.equal(exp.status,200);const data=await exp.json();A.equal(data.count,2);A.ok(data.reports.some(x=>x.report.careerMission?.stage==='challenge'));A.ok(!JSON.stringify(data).includes('DO_NOT_SEND'));
  const login=await fetch(base+'/v1/diagnostics/dashboard/login',{method:'POST',headers:{Origin:origin,'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams({access:token}),redirect:'manual'});
  A.equal(login.status,303);const cookie=login.headers.get('set-cookie').split(';')[0];
  const page=await fetch(base+'/v1/diagnostics/dashboard',{headers:{Cookie:cookie}});A.equal(page.status,200);A.match(await page.text(),/Sfida · Superata/);
 }finally{if(s)await s.close();fs.rmSync(dir,{recursive:true,force:true});}
});
