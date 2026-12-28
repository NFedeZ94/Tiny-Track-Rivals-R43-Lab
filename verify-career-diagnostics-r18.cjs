'use strict';
const fs=require('node:fs'),vm=require('node:vm'),test=require('node:test'),assert=require('node:assert/strict');
for(const file of ['site/js/06-game-legacy.js','site/lab-r22d/js/06-game-legacy.js']){
 const source=fs.readFileSync(file,'utf8'),code=source.slice(source.indexOf('const perfCareerRounds='),source.indexOf('function perfArchiveCompleted('));
 test(file+': actual helper keeps all rounds without mutating race, no result export button',async()=>{
  let exported=null,archives=0;const buttons=[],panel={querySelector(q){return q.startsWith('[data')?buttons[0]||null:q==='.career-result'?this:null;},appendChild(b){buttons.push(b);}},screen={querySelector(){return panel;}};
  const context={window:{TTRI18N:{getLang:()=> 'it'}},document:{createElement(){return {dataset:{},setAttribute(){}};}},$:()=>screen,perfCars:{0:{lapDetails:[{round:1,time:25},{round:2,time:30}]}},perfArchiveCompleted(){archives++;},perfSnapshot(r){return {career:api.info(r),careerRounds:api.list(r),wholeRace:{frames:100}};},perfShareJSON(s,n){exported={s,n};}};
  const api=vm.runInNewContext(code+'\n({info:perfCareerInfo,keep:perfKeepCareerRound,list:perfCareerRoundList})',context);const race={mode:'elimination',trackId:'bagno-sprint',careerV2:{index:4,eventMode:'elimination',boss:false},proof:{ticket:{token:'PRIVATE',seed:123,account:'PRIVATE'}},time:36,elim:{round:1,roundTime:36,winner:0,points:[1,0],lastRoundOrder:[1,0]},cars:[{id:0,profile:{id:'scatto'},lapsCompleted:1,pickupsCollected:2,shortcutCompleted:1},{id:1,profile:{id:'tuono'},lapsCompleted:0,shortcutRespawns:1}],finished:false};race.player=race.cars[0];context.race=race;
  const before=JSON.stringify(race);api.keep(race);api.keep(race);assert.equal(JSON.stringify(race),before);assert.equal(api.list(race).length,1);
  race.elim.round=2;race.elim.points=[2,0];race.cars[0].pickupsCollected=1;race.finished=true;race.time=65;assert.equal(api.list(race).length,2);assert.equal(api.list(race)[0].cars[1].respawns,1);assert.equal(api.list(race)[1].cars[0].pickups,1);assert.equal(api.list(race)[0].cars[0].cpu,false);assert.equal(api.list(race)[0].cars[1].cpu,true);
  assert(!source.includes('perfCareerExportButton'));assert(source.includes('perfArchiveCompleted(race)'));assert(source.includes("$('ttrPerfExport')"));
  context.window.TTR_PAGELESS=true;assert.equal(api.info({mode:'race'}),null);assert.equal(api.info({mode:'online',diagnosticCareer:{eventMode:'race',index:2}}).eventIndex,2);
  assert(source.includes("raceMode:perfCareerInfo(session)?'career'"));assert(source.includes('perfKeepCareerRound(race);e.state='));
 });
}
test('107 legacy proof source hashes preserved',()=>{const {read}=require('./race/replay-source.cjs'),M=require('./race/replay-rc33/manifest.json');for(const f of Object.keys(M.sha256))assert.doesNotThrow(()=>read(f,'rc33'),f);});
