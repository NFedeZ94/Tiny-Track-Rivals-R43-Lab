'use strict';
// RC27: copy only, preserve all award predicates and stored medal identifiers.
const test=require('node:test'),assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs'),cp=require('node:child_process');
const BASE='ab927dad20e8deb915174aa1c9431a9943d31534',plain=x=>JSON.parse(JSON.stringify(x));
function core(file,old=false){
 const x=vm.createContext({});vm.runInContext(old?cp.execFileSync('git',['show',BASE+':'+file],{encoding:'utf8'}):fs.readFileSync(file,'utf8'),x);return x.TTRCareerCore;
}
for(const file of ['site/js/08-career-core.js','site/lab-r22d/js/08-career-core.js','cloud/server-foundation/r45-career-core.js'])test('Mission criteria and saved progress unchanged: '+file,()=>{
 const old=core(file,true),now=core(file);
 for(const key of ['medalCount','event'])assert.equal(String(now[key]),String(old[key]),key);
 for(let i=0;i<12;i++){
  assert.equal(String(now.missions[i][2]),String(old.missions[i][2]));
  assert.equal(String(now.missions[i][3]),String(old.missions[i][3]));
  if(i>=3)assert.deepEqual(plain(now.missions[i].slice(0,2)),plain(old.missions[i].slice(0,2)));
 }
 const saved={version:3,medals:{'0:race':true,'0:challenge':true,'1:race':true,'2:mastery':true},finishes:12,podiums:8,wins:4,pendingUnlocks:['aero']};
 const known=Object.keys(plain(old.normalize(saved))),{pendingUnlocks:waiting,...kept}=plain(now.normalize(saved)),{pendingUnlocks:_,...was}=plain(old.normalize(saved));
 assert.deepEqual(Object.fromEntries(Object.entries(kept).filter(([k])=>known.includes(k))),was,'medals and counters');assert.ok(Array.isArray(waiting));
 for(const car of plain(old.earned(saved)))assert.ok(plain(now.earned(saved,false)).includes(car),'still earned: '+car);
 assert.equal(now.medalCount(saved),4);assert(!now.quests(saved).some(x=>x.title.includes('Brick')));
 // Stable medal IDs, rewards, availability, progress across all three tracks.
 const withoutText=x=>plain(x).map(({title,car,...rest})=>rest); // which car each one gives: verify-garage-r39-progress
 assert.deepEqual(withoutText(now.quests(saved)),withoutText(old.quests(saved)));
});
test('Actual Colazione/Desk lap and Box elimination criteria: accepted/rejected fixtures',()=>{
 const C=core('site/js/08-career-core.js'),fresh=C.fresh();
 const rows=Array.from({length:3},(_,i)=>({lap:i+1,shortcuts:1,pickups:1,boxPasses:1}));
 const record={mode:'career',finished:true,careerVersion:2,eventMode:'race',laps:3,place:1,racerCount:4,trackIndex:0,trackId:'colazione-turbo',carId:'scatto',boss:false,respawns:0,failed:0,lapRows:rows,pickups:3,turbos:0,shortcuts:3};
 assert.deepEqual(plain(C.applyResult(fresh,record).newMedals),['0:race','0:challenge','0:mastery']);
 assert.deepEqual(plain(C.applyResult(fresh,{...record,turbos:1}).newMedals),['0:race','0:challenge']);
 assert.deepEqual(plain(C.applyResult(fresh,{...record,lapRows:[...rows.slice(0,1),{...rows[1],shortcuts:0},{...rows[2],shortcuts:0}]}).newMedals),['0:race']);
 const desk={...record,trackIndex:2,trackId:'desk-drift',scene:'palco-r4',deskObstacleHits:0,environmentContacts:0};
 assert.deepEqual(plain(C.applyResult(fresh,desk).newMedals),['2:race','2:challenge','2:mastery']);
 assert.deepEqual(plain(C.applyResult(fresh,{...desk,deskObstacleHits:1}).newMedals),['2:race']);
 assert.deepEqual(plain(C.applyResult(fresh,{...desk,environmentContacts:1}).newMedals),['2:race','2:challenge']);
 const keys=['respawns','failed','shortcuts','boxPasses','pickups','ballHits','oilHits','coneHits','cableHits','environmentContacts'];
 const round=()=>({winner:0,order:[1,2,3,0],...Object.fromEntries(keys.map(k=>[k,k==='boxPasses'?1:0]))});
 const box={mode:'career',finished:true,careerVersion:2,eventMode:'elimination',laps:0,place:1,racerCount:4,trackIndex:1,trackId:'box-di-biliardo',carId:'scatto',boss:false,playerId:0,scores:[3,0,0,0],roundRows:[round(),round(),round()],...Object.fromEntries(keys.map(k=>[k,k==='boxPasses'?3:0]))};
 assert.deepEqual(plain(C.applyResult(fresh,box).newMedals),['1:race','1:challenge','1:mastery']);
 const dirty={...box,ballHits:1,roundRows:[{...round(),ballHits:1},round(),round()]};
 assert.deepEqual(plain(C.applyResult(fresh,dirty).newMedals),['1:race','1:challenge']);
 assert.equal(C.applyResult(fresh,{...box,boxPasses:99}).accepted,false,'invented total rejected');
});
test('New career copy is translated in all supported languages',()=>{
 const B=require('./race/r45-pageless.cjs').browser;
 for(const lang of ['en','es','de','fr','pt']){
  const page=B({w:932,h:430});page.localStorage.setItem('ttr_lang',lang);vm.runInContext(fs.readFileSync('site/js/02-i18n.js','utf8'),page);
  const c=core('site/js/08-career-core.js');
  const phrases=[...c.quests(c.fresh()),...c.quests(c.fresh(),'palco-r4-gate-v2')].filter(q=>/^[012]:/.test(q.id)).flatMap(q=>q.title.split(' · ').slice(1)).filter(x=>/^(Completa|Conquista|Raggiungi)/.test(x));
  assert.equal(page.TTRI18N.getLang(),lang);
  for(const s of phrases)assert.notEqual(page.TTRI18N.ui(s),s,lang+': '+s);
 }
});
test('Dynamic scene medals: one available crossing, final-lap mastery; old records keep all original requirements',()=>{
 const C=core('site/js/08-career-core.js'),f=C.fresh(),scene='palco-r4-gate-v2';
 const lapRows=[{lap:1,shortcuts:0},{lap:2,shortcuts:0},{lap:3,shortcuts:1}];
 const base={mode:'career',finished:true,careerVersion:2,eventMode:'race',laps:3,place:1,racerCount:4,trackIndex:0,trackId:'colazione-turbo',carId:'scatto',boss:false,respawns:0,failed:0,lapRows,pickups:3,turbos:0,shortcuts:1};
 assert.deepEqual(plain(C.applyResult(f,{...base,scene}).newMedals),['0:race','0:challenge','0:mastery']);
 assert.deepEqual(plain(C.applyResult(f,base).newMedals),['0:race']);
 assert.deepEqual(plain(C.applyResult(f,{...base,scene,lapRows:[{lap:1,shortcuts:0},{lap:2,shortcuts:1},{lap:3,shortcuts:0}]}).newMedals),['0:race','0:challenge']);
 const desk={...base,trackIndex:2,trackId:'desk-drift',scene,deskObstacleHits:0,environmentContacts:0};
 assert.deepEqual(plain(C.applyResult(f,desk).newMedals),['2:race','2:challenge','2:mastery']);
 assert.deepEqual(plain(C.applyResult(f,{...desk,scene:'palco-r4'}).newMedals),['2:race']);
 assert.deepEqual(plain(C.applyResult(f,{...desk,deskObstacleHits:1}).newMedals),['2:race']);
 const keys=['respawns','failed','shortcuts','boxPasses','pickups','ballHits','oilHits','coneHits','cableHits','environmentContacts'];
 const round=()=>({winner:0,order:[1,2,3,0],...Object.fromEntries(keys.map(k=>[k,k==='pickups'?1:0]))});
 const box={mode:'career',finished:true,careerVersion:2,eventMode:'elimination',laps:0,place:1,racerCount:4,trackIndex:1,trackId:'box-di-biliardo',carId:'scatto',boss:false,playerId:0,scores:[3,0,0,0],roundRows:[round(),round(),round()],...Object.fromEntries(keys.map(k=>[k,k==='pickups'?3:0]))};
 assert.deepEqual(plain(C.applyResult(f,{...box,scene}).newMedals),['1:race','1:challenge','1:mastery']);
 assert.deepEqual(plain(C.applyResult(f,box).newMedals),['1:race']);
 assert(!C.quests(f,scene).find(q=>q.id==='1:mastery').title.includes('A–C'));
});
