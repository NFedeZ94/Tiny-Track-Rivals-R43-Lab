'use strict';
// Mission-copy regression: exercise real current 3D Career entrypoints and the actual
// record/medal flow. No gameplay or progression changes, including pending proof scenes.
const A=require('node:assert/strict'),{test}=require('node:test'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=process.env.TTR_MISSION_REPO||__dirname;
const read=p=>fs.readFileSync(path.resolve(root,p),'utf8'),plain=x=>JSON.parse(JSON.stringify(x));
const run=(source,key,extra={})=>{const box=vm.createContext({TTR_R39_ROSTER:true,...extra});vm.runInContext(source,box);return box[key];};
const coreSource=process.env.TTR_MISSION_CORE?fs.readFileSync(process.env.TTR_MISSION_CORE,'utf8'):read('site/js/08-career-core.js');
const i18nSource=process.env.TTR_MISSION_I18N?fs.readFileSync(process.env.TTR_MISSION_I18N,'utf8'):read('site/js/02-i18n.js');
const C=run(coreSource,'TTRCareerCore'),Replay=require(path.join(root,'race/r45-career-replay.cjs'));
const old=run(require(path.join(root,'race/replay-source.cjs')).read('js/08-career-core.js','r46'),'TTRCareerCore');
const scene=C.R46_CAREER_SCENE,view={w:926,h:428};
const state=()=>({...C.fresh(),medals:Object.fromEntries(Array.from({length:24},(_,i)=>[Math.floor(i/3)+':'+['race','challenge','mastery'][i%3],true]))});
const allowedState=(i)=>{const s=state();delete s.medals[i+':challenge'];delete s.medals[i+':mastery'];return s;};
const ROUND_KEYS=['respawns','failed','shortcuts','boxPasses','pickups','ballHits','oilHits','coneHits','cableHits','environmentContacts'];
const modes=[1,4,7,10],updatedMaps=[3,6,7,8,9,10,11];
function candidate(i,patch={}){
 const s=allowedState(i),e=C.event(s,i),r={mode:'career',finished:true,careerVersion:2,eventMode:e.eventMode,laps:e.laps,place:1,racerCount:e.racers,trackIndex:i,trackId:e.trackId,boss:false,carId:e.forcedCar||'scatto',respawns:0,failed:0,shortcuts:2,boxPasses:0,pickups:3,ballHits:0,oilHits:0,coneHits:0,cableHits:0,environmentContacts:0,deskObstacleHits:0,clipHits:0,turbos:0,oils:0,claws:0,shields:0,scene,
 lapRows:[{lap:1,shortcuts:0,pickups:1},{lap:2,shortcuts:1,pickups:1,labRack:1,labGlass:1,gardenBridge:1},{lap:3,shortcuts:1,pickups:1,labRack:1,labGlass:1,gardenBridge:1,gardenSaucer:1}],...patch};
 if(e.eventMode==='elimination'){
  r.playerId=0;r.scores=[3,...Array(e.racers-1).fill(0)];r.roundRows=[0,1,2].map(j=>({winner:0,order:[...Array.from({length:e.racers-1},(_,x)=>x+1),0],...Object.fromEntries(ROUND_KEYS.map(k=>[k,j===0?r[k]:0]))}));
 }
 return {s,r};
}
test('real mission screen titles describe seven revised courses; unchanged five retain verified copy',()=>{
 const s=state(),before=old.quests(s,scene),after=C.quests(s,scene);
 A.equal(after.length,40);let changed=0;
 for(let i=0;i<36;i++){const a=after[i],b=before[i],{title,...aRest}=a,{title:previous,...bRest}=b;A.deepEqual(plain(aRest),plain(bRest));if(title!==previous){A.ok(updatedMaps.includes(Math.floor(i/3)));changed++;}}
 A.equal(changed,14);
 const label=(index,type)=>after.find(x=>x.id===index+':'+type).title;
 A.match(label(3,'challenge'),/ponte di schiuma.*papera/);
 A.match(label(6,'challenge'),/scudo incluso/);A.match(label(6,'mastery'),/nastro della cassa/);
 A.match(label(7,'mastery'),/Attenzione alla coda del gatto/);A.doesNotMatch(label(7,'mastery'),/senza.*contatti dinamici/);
 A.match(label(8,'challenge'),/ponte levatoio.*castello/);
 A.match(label(9,'mastery'),/asse da stiro.*asciugamani/);A.doesNotMatch(label(9,'mastery'),/contatti dinamici/);
 A.match(label(10,'mastery'),/Attenzione alla tartaruga/);A.doesNotMatch(label(10,'mastery'),/senza.*contatti dinamici/);
 A.match(label(11,'challenge'),/provette.*vaschetta ghiacciata.*stesso giro/);A.match(label(11,'mastery'),/provette.*vaschetta ghiacciata.*terzo giro/);
 A.match(read('site/js/09-career-ui.js'),/C\.quests\(state,window\.TTRCareerMissionScene\?\.\(\)\)/);
 A.match(read('site/js/06-game-legacy.js'),/ttrCurrentCareerScene=id=>window\.TTR_R39_ROSTER===true\?TTR_R51_SCENE/);
});
test('all six locales translate the actual questText segments with no fallback for changed mission copy',()=>{
 const I=run(i18nSource,'TTRI18N');let checks=0;
 const changed=C.quests(state(),scene).filter((x,i)=>x.title!==old.quests(state(),scene)[i].title);
 A.deepEqual(plain(I.languages),['it','en','es','de','fr','pt']);
 for(const lang of I.languages){I.setLang(lang);for(const q of changed){const parts=q.title.split(' · ').slice(1),key=parts.at(-1),v=I.ui(key);A.equal(typeof v,'string');A.ok(v.trim().length>0);if(lang==='it')A.equal(v,key);else A.notEqual(v,key,lang+' '+key);for(const segment of parts)if(lang!=='it')A.notEqual(I.ui(segment),segment,lang+' '+segment);checks++;}}
 A.equal(checks,84);
});
test('all historical scene mission labels, rewards, progression and event gates are unchanged',()=>{
 for(const active of [false,true])for(const count of [0,8,9,20,21,29,30,36]){
  const s={...old.fresh(active),medals:Object.fromEntries(Array.from({length:count},(_,i)=>[Math.floor(i/3)+':'+['race','challenge','mastery'][i%3],true]))};
  A.deepEqual(plain(C.normalize(s,active)),plain(old.normalize(s,active)));A.deepEqual(plain(C.earned(s,active)),plain(old.earned(s,active)));
  for(const name of Object.keys(old).filter(k=>k.endsWith('_SCENE')&&old[k]!==scene))A.deepEqual(plain(C.quests(s,old[name])),plain(old.quests(s,old[name])),name);
  for(let i=0;i<12;i++)A.deepEqual(plain(C.event(s,i)),plain(old.event(s,i)));
  A.deepEqual(plain(C.event(s,11,true)),plain(old.event(s,11,true)));
 }
 A.deepEqual(plain(C.thresholds),[{medals:9,car:'tempesta'},{medals:21,car:'apex'},{medals:30,car:'behemoth'}]);
});
test('certified medal predicates accept and reject the same evidence for every current and historical scene',()=>{
 let compared=0;
 const scenes=[...new Set(Object.keys(old).filter(k=>k.endsWith('_SCENE')).map(k=>old[k]))];
 for(const sc of scenes)for(let i=0;i<12;i++)for(const p of [{},{respawns:1},{failed:1},{pickups:0},{environmentContacts:1},{oilHits:1},{turbos:1},{ballHits:1},{deskObstacleHits:1},{shortcuts:0,shields:2},{lapRows:[{lap:1,shortcuts:1},{lap:2,shortcuts:0},{lap:3,shortcuts:0}]}]){
  const {s,r}=candidate(i,{...p,scene:sc});
  const a=C.applyResult(s,r,true),b=old.applyResult(s,r,true);
  A.deepEqual(plain(a),plain(b),sc+' '+i+' '+JSON.stringify(p));compared++;
 }
 A.ok(compared>=2400,compared);
 // Actual measured medal requirements still distinguish the routes, last lap, no turbo and shield use.
 let x=candidate(11);A.ok(C.applyResult(x.s,x.r,true).newMedals.includes('11:mastery'));
 x.r.lapRows[2].labGlass=0;A.ok(!C.applyResult(x.s,x.r,true).newMedals.includes('11:mastery'));
 x.r.lapRows[1].labGlass=0;A.ok(!C.applyResult(x.s,x.r,true).newMedals.includes('11:challenge'));
 x=candidate(6,{shortcuts:0,lapRows:[1,2,3].map(lap=>({lap,shortcuts:0,pickups:1})),shields:2});A.ok(C.applyResult(x.s,x.r,true).newMedals.includes('6:challenge'));
 for(const i of [7,10]){x=candidate(i,{shortcuts:0});A.ok(C.applyResult(x.s,x.r,true).newMedals.includes(i+':challenge'));A.ok(C.applyResult(x.s,x.r,true).newMedals.includes(i+':mastery'));}
 console.log('Certified record comparisons:',compared);
});
test('real R46 Career launches all 12 maps with expected event mode, 3D rules and actual recorded counters',()=>{
 for(let i=0;i<12;i++){
  const e=Replay.event(i,false),config={...e,car:e.forcedCar||'scatto',view,grid:0,scene},g=Replay.open({config,seed:12345}),r=g.race();
  A.equal(r.careerScene,scene);A.ok(r.regole3d,config.trackId);A.equal(r.cars.length,e.racers);A.equal(r.careerV2.eventMode,modes.includes(i)?'elimination':'race');A.equal(r.aiFactor,[.90,1.04,1.13][Math.floor(i/4)]);
  A.equal(!!r.environmentEvents,[0,1,2,3,4,5].includes(i),config.trackId+' legacy event counter');
  A.equal(r.careerV2.goal,modes.includes(i)?3:0);
  A.ok(r.fixedCurbsV1);A.ok(r.roadReturnV1);
  // A synthetic completion uses the actual game record assembler, not a bespoke proof schema.
  const {s,r:fixture}=candidate(i),c=r.player,flow=g.page.TTRRaceFlow;
  if(modes.includes(i)){
   r.finished=true;r.elim.points=fixture.scores;r.careerV2Rounds=fixture.roundRows;
  }else{
   Object.assign(c,{shortcutCompleted:0,boxPasses:0,careerLabRack:0,careerLabGlass:0,pickupsCollected:0,careerGardenBridge:0,careerGardenSaucer:0,done:false});
   for(const lap of fixture.lapRows){
    c.lapsCompleted=lap.lap;for(const [k,f] of [['shortcuts','shortcutCompleted'],['pickups','pickupsCollected'],['labRack','careerLabRack'],['labGlass','careerLabGlass'],['gardenBridge','careerGardenBridge'],['gardenSaucer','careerGardenSaucer']])c[f]+=(lap[k]||0);
    flow.captureCareerLap(r,c);
   }
   c.done=true;r.finished=true;r.careerStats.pickups=3;
  }
  flow.recordCareerResult(r,c,1,e.racers);const actual=r.careerRecord;
  A.equal(actual.scene,scene);A.equal(actual.trackId,e.trackId);A.equal(actual.eventMode,e.eventMode);A.ok(C.applyResult(s,actual,true).accepted,e.trackId);A.deepEqual(plain(C.applyResult(s,actual,true)),plain(old.applyResult(s,actual,true)),e.trackId);
 }
 const e=Replay.event(11,true),g=Replay.open({config:{...e,car:'scatto',view,grid:0,scene},seed:7}),r=g.race();
 A.equal(r.cars.length,2);A.equal(r.careerV2.goal,5);A.ok(r.regole3d.guscio===undefined); // final duel still uses Laboratory, not Terrace
});
