'use strict';
const test=require('node:test'),A=require('node:assert/strict'),R=require('./race/r45-career-replay.cjs'),T=require('./race/r45-trial-replay.cjs'),V=require('./race/r45-trial-verifier.cjs');
const {randomUUID}=require('node:crypto'),scene=R.CAREER_FIXED_SCENE,silent={sfx(){}};
function start(index,gate=scene,seed=123){return R.open({config:{...R.event(index),car:'scatto',view:{w:932,h:430},grid:0,scene:gate},seed});}
function drive(index,seed=123){
 const game=start(index,scene,seed),r=game.race(),P=game.page,K=P.TTRCore,c=r.player,trace=[];
 let prevOpen=false,openedAt=null;
 for(let i=0;i<32000&&!r.finished;i++){
  const p=c.routeStableP??c.p;let target,steer=0,brake=0,item=0;
  if(r.regole3d.aperto&&!prevOpen){openedAt={time:r.regole3d.mossa,lap:c.lapsCompleted+1,p:c.p};prevOpen=true;}
  if(r.countdown<=0){
   if(index===2){
    const D=P.TTRDeskS31.track,[x0,x1,y]=P.TTRCordoli3D['desk-drift'].righello,look=Math.max(30,Math.min(85,30+Math.abs(c.speed)*.23))/D.length;
    target=D.point(p+look);
    if(r.regole3d.aperto&&((p>D.entry-.023&&p<D.entry+.015)||c.onBridge))target={x:c.onBridge?Math.max(x0-80,c.x-70):x1-90,y};
   }else if(index===0){
    // Use real main road and, when released, align to the actual elevated branch.
    const B=K.breakfastBridge,look=(45+Math.abs(c.speed)*.20)/K.TRACK_LENGTH;
    if(r.regole3d.aperto&&((p>K.shortcutFrom-.055&&p<K.shortcutFrom+.014)||c.onBridge)){
      const q=K.breakfastProjection(c),t=c.onBridge?Math.min(1.09,q.t+.12):.035;
      target=K.shortcutPoint(t);
      if(t>1){const end=K.shortcutPoint(1);target={x:end.x+Math.cos(B.angle)*65,y:end.y+Math.sin(B.angle)*65};}
    }else target=K.trackPoint((p+look)%1);
   }else{
    const D=P.TTRBoxTrack,look=(50+Math.abs(c.speed)*.20)/D.length;target=D.point((p+look)%1);
   }
   if(index===0||index===1){
    const ai=P.TTRPilota3D.guida(c,r,{steer:0,gas:true});
    const shortcut=index===0&&r.regole3d.aperto&&((p>K.shortcutFrom-.055&&p<K.shortcutFrom+.014)||c.onBridge);
    if(ai&&!shortcut){steer=Math.round(ai.steer*8);brake=Number(!!(ai.brake||ai.pedal));}
    else {const delta=K.angleDiff(Math.atan2(target.y-c.y,target.x-c.x),c.a);steer=Math.round(Math.max(-8,Math.min(8,delta*25)));}
   }else{
    const delta=K.angleDiff(Math.atan2(target.y-c.y,target.x-c.x),c.a);steer=Math.round(Math.max(-8,Math.min(8,delta*25)));
   }
   if(c.item&&c.item!=='turbo')item=1;
  }
  game.run([[1,steer,brake,item]]);
 }
 const record=game.record();console.log(JSON.stringify({index,seed,openedAt,finished:r.finished,record}));
 return {game,r,record,openedAt};
}
function driveTrial(track){
 const game=T.open(track,'scatto',undefined,V.PALCO_FIXED),trace=[];
 for(let i=0;i<36000&&!game.race().finished;i++){
  const race=game.race(),c=race.player,K=game.page.TTRCore;
  let steer=0,brake=0;
  if(race.countdown<=0){
   const ai=game.page.TTRPilota3D.guida(c,race,{steer:0,gas:true});
   if(ai){steer=Math.round(ai.steer*8);brake=Number(!!ai.brake);}
   else{const ahead=K.trackPoint((c.p+.012)%1);steer=Math.round(Math.max(-1,Math.min(1,K.angleDiff(Math.atan2(ahead.y-c.y,ahead.x-c.x),c.a)*2))*8);}
  }
  game.run([[1,steer,brake,0]]);
  const last=trace.at(-1);if(last&&last[1]===steer&&last[2]===brake&&last[0]<600)last[0]++;else trace.push([1,steer,brake,0]);
 }
 A.equal(game.race().scene3d,'palco-r4');
 const result=game.result();A.equal(result?.laps.length,3);A.ok(result.ghost?.frames.length);
 return {trace,result};
}

const tracks=['colazione-turbo','box-di-biliardo','desk-drift'];
test('Every authored curb is immovable in new Career and trial physics; old scenes remain legacy',()=>{
 let checks=0;
 for(const [index,track] of tracks.entries()){
  const old=start(index,'palco-r4-gate-v2');A.equal(old.race().fixedCurbsV1,false);
  const oldTrial=T.open(track,'scatto');A.equal(oldTrial.race().fixedCurbsV1,false);
  for(const g of [start(index),T.open(track,'scatto',undefined,V.PALCO_FIXED)]){
   const r=g.race(),api=g.page.TTRRegole3D,R=r.regole3d,c=r.player;A.equal(r.fixedCurbsV1,true);const fixed=JSON.stringify(R.pezzi);
   r.time=10;
   for(const [n,[x,y,nx,ny]] of R.pezzi.entries()){
    if(R.porta.includes(n))continue;
    for(let contact=0;contact<2;contact++){
     Object.assign(c,{x,y,a:Math.atan2(ny,nx),speed:220,jump:0,onBridge:false,bridgeFalling:0,tableFalling:0,respawnGrace:0,done:false,hitVX:0,hitVY:0,skidVX:0,skidVY:0,hitYaw:0,dynamicSlowFactor:1,dynamicSlowTime:0,tocca3d:null});
     R.colpi.length=0;api.cordolo(c,r,silent);A(R.colpi.some(e=>e.pezzo===n));A.equal(R.via[n],-1);A(c.speed<220);checks++;
    }
   } A.equal(JSON.stringify(R.pezzi),fixed);
  }
 } console.log('RC29 fixed curb contact checks',checks);A(checks>=1800);
});
test('Three full new Career scene records replay independently and award existing medal IDs',()=>{
 for(const index of [0,1,2]){
  const {record,r,openedAt,game}=drive(index);A(record,'no completed career record for '+index);A.equal(record.scene,scene);A.equal(r.finished,true);
  const config={...R.event(index),car:'scatto',view:{w:932,h:430},grid:0,scene},verified=R.verify({config,seed:123,trace:game.runs()});A(verified.valid,JSON.stringify(verified));A.deepEqual(verified.record,record);
  const Online=require('./cloud/server-foundation/r45-career-online.cjs'),fresh=game.page.TTRCareerCore.fresh(),award=Online.award(fresh,config,verified.record);A(award.accepted,JSON.stringify(award));A.equal(Online.award(fresh,{...config,scene:'palco-r4-gate-v2'},verified.record).accepted,false);
 }
});
test('New trial scene independently verifies through SQLite worker and keeps historical boards/ghosts separate',async()=>{
 const {open}=require('./cloud/server-foundation/progression.cjs'),db=open(':memory:',{trialEnabled:true,licenseBudget:()=>true});
 try {
  const {session}=db.register('FixedCurbTrialQA',{});
  for(const track of tracks){const {trace,result}=driveTrial(track),input={id:randomUUID(),track,car:'scatto',version:V.PALCO_FIXED,trace};
   A.equal(db.proofs.submitTrial(session,input).status,'pending');A.throws(()=>db.proofs.submitTrial(session,{...input,id:randomUUID(),event:'legacy-event'}));A.equal(await db.proofs.pump(),true);
   const answer=db.proofs.status(session,{id:input.id}); A.equal(answer.status,'verified',JSON.stringify(answer.result));A.equal(answer.result.ms,Math.round(result.total*1000));A.equal(db.trialPage(track,'scatto',0,5,V.PALCO_FIXED).rows[0].ms,answer.result.ms);A.equal(db.trialPage(track,'scatto',0,5,V.PALCO).rows.length,0);A.equal(db.trialPage(track,'scatto',0,5,V.VERSION).rows.length,0);A.equal(db.ghostBoard(track,'scatto',V.PALCO_FIXED).length,1);console.log(track,answer.result.ms,trace.length);
   const old=T.open(track,'scatto');A.equal(old.race().fixedCurbsV1,false);
  }
 } finally {await db.close();}
});
test('Local trial explicitly isolates current, historic 3D and historic 2D archives',()=>{
 const fs=require('node:fs'),vm=require('node:vm'),seen=[],ctx=vm.createContext({window:{},localStorage:{getItem:k=>{seen.push(k);return '{}'}}});
 vm.runInContext(fs.readFileSync('site/js/10b-mode-trial.js','utf8'),ctx);const C=ctx.window.TTRModeTrial;C.setTrack('desk-drift',true,true);C.get([]);A.equal(seen.at(-1),'ttr_r45c5_trial_records_v1_desk-drift-palco-r4-fixed-v2');C.setTrack('desk-drift',true);C.get([]);A.equal(seen.at(-1),'ttr_r45c5_trial_records_v1_desk-drift-palco-r4');C.setTrack('desk-drift');C.get([]);A.equal(seen.at(-1),'ttr_r45c5_trial_records_v1_desk-drift-events151-balance1');
});
test('All 12 tracks exist for local progression; eight legacy tracks have no authored curb meshes',()=>{
 const g=start(0),p=g.page;
 A.equal(p.TTRCareerCore.trackIds.length,12);for(const id of p.TTRCareerCore.trackIds)A.equal(p.TTRRegole3D.supportato(id),[...tracks,"garage-grid"].includes(id));
});
test('Fixed gate pieces disappear at opening without launching into the carriageway; legacy animation retained',()=>{
 const fs=require('node:fs'),vm=require('node:vm'),source=fs.readFileSync('site/assets/palco3d/palco3d.js','utf8'),start=source.indexOf('function Xm(n,e,t,fixed=false)'),end=source.indexOf('function Wm(n)',start);A(start>0&&end>start);
 let hidden=[],launched=[];const box=vm.createContext({rs:(...a)=>hidden.push(a),Vm:(...a)=>launched.push(a)});vm.runInContext(source.slice(start,end)+';globalThis.open=Xm',box);
 const ordinary={porta:false,via:false,x:4,z:5,i:2},a={porta:true,via:false,volo:null,x:1,z:2,i:0},b={porta:true,via:false,volo:null,x:2,z:5,i:1};
 const n={sponde:[ordinary,a,b],mossi:new Set};box.open(n,0,0,true);A.equal(launched.length,0);A.equal(hidden.length,2);A(hidden.every(x=>x[1]===0&&x[3]===0&&x[5]===0));A.equal(a.via,true);A.equal(ordinary.via,false);A.equal(n.mossi.size,0);
 const old={porta:true,via:false,volo:null,x:1,z:2,i:0};box.open({sponde:[old],mossi:new Set},0,0,false);A.equal(launched.length,1);
});
test('Nine historical 2D maps have the same route through every local mode and no movable curb props',()=>{
 const fs=require('node:fs'),vm=require('node:vm'),crypto=require('node:crypto'),{browser}=require('./race/r45-pageless.cjs');
 const files=[...fs.readFileSync('site/index.html','utf8').matchAll(/<script src="(js\/[^"?]+)/g)].map(m=>m[1]);const end=files.indexOf('js/06-game-legacy.js');A(end>0);
 const scripts=files.slice(0,end+1).map(file=>{let src=fs.readFileSync('site/'+file,'utf8');if(file==='js/06-game-legacy.js'){const i=src.lastIndexOf('})();');src=src.slice(0,i)+`window.__qaLegacy=(id,mode,idx)=>{race=null;preparedCircuitId=null;selectedTrackId=id;selectedCar=profiles.findIndex(p=>p.id===(window.TTRCareer.getEvent()?.forcedCar||'scatto'));initRaceR39Base(mode,'2d');return {id:race.trackId,world:[WORLD_W,WORLD_H],length:TRACK_LENGTH,lane:LANE_HALF,points:points.map(p=>[p.x,p.y]),fixedCurbs:race.fixedCurbsV1,movableCurbs:props.filter(o=>o.movable&&/curb|cordol|border|crumb/i.test(String(o.type||o.kind||''))).length};};`+src.slice(i);}return new vm.Script(src,{filename:file});});
 const names=new vm.Script('const '+['Math','Number','Object','Array','Map','Set','WeakMap','JSON','performance'].map(n=>n+'=globalThis.'+n).join()+';');
 const page=browser({w:932,h:430});page.TTR_PAGELESS=true;scripts[0].runInContext(page);names.runInContext(page);new vm.Script(R.CAMERA).runInContext(page);for(const script of scripts.slice(1))script.runInContext(page);new vm.Script(fs.readFileSync('site/js/08-career-core.js','utf8')).runInContext(page);
 const C=page.TTRCareerCore,all={...C.fresh(),medals:Object.fromEntries(Array.from({length:36},(_,i)=>[Math.floor(i/3)+':'+['race','challenge','mastery'][i%3],true]))};let idx=3;
 page.TTRCareer={getEvent:()=>C.event(all,idx),getState:()=>all,isUnlocked:()=>true};
 const checked=[];
 for(idx=3;idx<12;idx++){const id=C.trackIds[idx];let expected;for(const mode of ['race','elimination','career','trial']){const raw=page.__qaLegacy(id,mode,idx);A.equal(raw.id,id);A.equal(raw.movableCurbs,0);A.equal(raw.fixedCurbs,false);const route=crypto.createHash('sha256').update(JSON.stringify([raw.world,raw.length,raw.lane,raw.points])).digest('hex');if(expected)A.equal(route,expected,id+' '+mode+' route differs');else expected=route;checked.push([id,mode]);}}
 A.equal(checked.length,36);console.log('Legacy same-map mode launches',checked.length);
});
