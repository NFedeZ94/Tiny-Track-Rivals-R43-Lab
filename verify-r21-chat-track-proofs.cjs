'use strict';
const test=require('node:test'),A=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const Career=require('./race/r45-career-replay.cjs'),Trial=require('./race/r45-trial-replay.cjs');
const source=require('./race/replay-source.cjs'),CATALOGUE='palco-r21-chat-tracks-v1',TIME='r45-trial-r21-chat-tracks-v1';
test('revised scenes select only the two approved tracks',()=>{
 A.equal(Career.validCareerScene(CATALOGUE,'garage-grid'),true);
 A.equal(Career.validCareerScene(CATALOGUE,'giardino-mini-gp'),true);
 A.equal(Career.validCareerScene(CATALOGUE,'bagno-sprint'),false);
 A.equal(Trial.open('bagno-sprint','scatto',undefined,TIME),null);
 A.equal(require('./race/r45-trial-verifier.cjs').allowedVersion('garage-grid',TIME),false);
});
test('new career missions describe the actual revised circuits without changing old proof objectives',()=>{
 const box=vm.createContext({});vm.runInContext(fs.readFileSync('site/js/08-career-core.js','utf8'),box);
 const C=box.TTRCareerCore,old=C.quests(C.fresh(),C.R11_SCENE),fresh=C.quests(C.fresh(),C.R21_SCENE);
 const get=(q,id)=>q.find(x=>x.id===id).title;
 A.match(get(old,'4:challenge'),/coni/); A.match(get(fresh,'4:challenge'),/eventi dell'officina/);
 A.match(get(fresh,'5:mastery'),/ninfee e il sottovaso nel terzo giro/);
 for(const q of old) if(!/^[45]:/.test(q.id))A.equal(get(fresh,q.id),q.title);
});
test('all frozen replay manifest entries still resolve byte-identically',()=>{
 for(const [rev,dir] of [['rc33','rc33'],['r11','rc34'],['r19','r19'],['r21','r21']]){
  const m=require('./race/replay-'+dir+'/manifest.json');
  for(const name of Object.keys(m.sha256))A.doesNotThrow(()=>source.read(name,rev),rev+':'+name);
 }
});
for(const track of ['garage-grid','giardino-mini-gp']){
 test(track+' launches new local Trial with isolated records and deterministic commands',()=>{
  const a=Trial.open(track,'scatto',undefined,TIME),b=Trial.open(track,'scatto',undefined,TIME);
  A(a&&b);A.equal(a.race().chatTracksV1,true);A.equal(a.race().trialScene,CATALOGUE);
  a.run([[240,0,0,0]]);b.run([[240,0,0,0]]);A.equal(a.race().player.x,b.race().player.x);A.equal(a.race().player.y,b.race().player.y);
  const old=Trial.open(track,'scatto',undefined,'r45-trial-r11-local-v1');A(old);A.notEqual(old.race().chatTracksV1,true);
 });
 test(track+' new Career proof scene starts deterministically without mutating archived scene',()=>{
  const event=Career.event(track==='garage-grid'?4:5),cfg={...event,car:event.forcedCar||'scatto',view:{w:932,h:430},grid:0};
  const a=Career.open({config:{...cfg,scene:CATALOGUE},seed:123}),b=Career.open({config:{...cfg,scene:CATALOGUE},seed:123});
  A(a&&b);A.equal(a.race().chatTracksV1,true);A.equal(a.race().careerScene,CATALOGUE);
  a.run([[240,0,0,0]]);b.run([[240,0,0,0]]);A.deepEqual(a.state(),b.state());
  const old=Career.open({config:{...cfg,scene:'palco-r11-gate-v1'},seed:123});A(old);A.notEqual(old.race().chatTracksV1,true);
 });
}
