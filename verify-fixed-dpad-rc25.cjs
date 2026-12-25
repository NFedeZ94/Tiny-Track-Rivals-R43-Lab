'use strict';
const test=require('node:test'),A=require('node:assert/strict'),fs=require('node:fs');
for(const base of ['site/js','site/lab-r22d/js']){
 const S=require('./'+base+'/touch-steering.js');
 test(base+' always fixed including persisted follow defaults and optional offline arrows',()=>{
  for(const raw of [null,'bad JSON',JSON.stringify({pad:'follow'}),JSON.stringify({pad:'fixed',size:115,opacity:55}),JSON.stringify({pad:'follow',v:2,steering:'arrows',size:85,opacity:75})]){
    const p=S.prefs(raw);A.equal(p.pad,'fixed');A.equal(S.mode(p,true),'dpad');
  }
  A.equal(S.mode(S.prefs('{"steering":"arrows","v":2,"pad":"follow"}'),false),'arrows');
  A.deepEqual(S.prefs('{"steering":"arrows","v":2,"pad":"follow","size":85,"opacity":75}'),{steering:'arrows',pad:'fixed',size:85,opacity:75});
  A.equal(JSON.parse(S.patch('{"pad":"follow","extra":3}',{size:115})).pad,'fixed');
  A.equal(JSON.parse(S.patch('{"extra":3}',{size:115})).extra,3);
  for(const w of [128,150,168]){A.equal(S.level(0,w),0);A.equal(S.level(-w*.35,w),-1);A.equal(S.level(w*.35,w),1);A.ok(S.level(w*.12,w)>0&&S.level(w*.12,w)<1);A.equal(S.level(w*.12,w)*8,Math.round(S.level(w*.12,w)*8));}
 });
 test(base+' real controller cannot follow pointer; releases all ownership including steering caches',()=>{
  const s=fs.readFileSync(base+'/06-game-legacy.js','utf8');
  A.ok(!s.includes('TTRSteering.follow('));A.ok(!s.includes('TTRSteering.land('));A.ok(!s.includes('data-pad="follow"'));
  A.ok(s.includes("pad.style.translate='';"));A.ok(s.includes('ttrDpadTouches.clear();ttrDpadPointers.clear();ttrAmount=1;ttrDpadShow(0)'));
  A.ok(s.includes('take(ttrDpadTouches,ttrTouchOwners'));A.ok(s.includes('take(ttrDpadPointers,ttrPointerOwners'));
 });
}
test('preferences no longer offer follow setting',()=>A.ok(!fs.readFileSync('site/js/36-r28-ui.js','utf8').includes("['follow',")));
