'use strict';
const test=require('node:test'),A=require('node:assert/strict'),fs=require('node:fs');
for(const base of ['site/js','site/lab-r22d/js']){
 const S=require('./'+base+'/touch-steering.js');
 test(base+' restore moving pad including earlier saved fixed setting, preserve arrows/size/opacity',()=>{
  for(const raw of [null,'bad JSON',JSON.stringify({pad:'follow'}),JSON.stringify({pad:'fixed',size:115,opacity:55}),JSON.stringify({pad:'fixed',v:2,steering:'arrows',size:85,opacity:75})]){
    const p=S.prefs(raw);A.equal(p.pad,'follow');A.equal(S.mode(p,true),'dpad');
  }
  A.equal(S.mode(S.prefs('{"steering":"arrows","v":2,"pad":"fixed"}'),false),'arrows');
  A.deepEqual(S.prefs('{"steering":"arrows","v":2,"pad":"fixed","size":85,"opacity":75}'),{steering:'arrows',pad:'follow',size:85,opacity:75});
  A.deepEqual(JSON.parse(S.patch('{"pad":"fixed","extra":3,"steering":"arrows","v":2}',{size:115})),{pad:'follow',extra:3,steering:'arrows',v:2,size:115});
  A.equal(JSON.parse(S.patch('{"pad":"fixed"}',{pad:'fixed',steering:'dpad'})).pad,'follow');
 });
 test(base+' exact eighth-step steering and old R3 drag, return and screen limits',()=>{
  for(const screen of [{width:932,height:430},{width:568,height:320}]){
   for(const w of [128,150,168]){
    const a=S.area(w,screen),home={cx:w*.8,cy:screen.height-w*.7,width:w};
    const c=S.land(home,home.cx+24,home.cy-30,a);A.equal(S.level(0,w),0);
    A.equal(c.cx,home.cx+24);A.equal(c.cy,home.cy-30);A.equal(c.width,w);A.notEqual(c,home);
    const x=c.cx;
    S.follow(c,x+w*.12,c.cy,a);A.equal(c.cx,x);const partial=S.level(x+w*.12-c.cx,w);
    A.ok(partial>0&&partial<1);A.equal(partial*8,Math.round(partial*8));
    S.follow(c,x+w*.5,c.cy,a);A.ok(c.cx>x);A.equal(S.level(x+w*.5-c.cx,w,partial),1);
    // Reversal is bounded by the current center, not the original landing point.
    A.equal(S.level(0,w,1),0);A.equal(S.level(-w*.35,w,0),-1);
    const y=c.cy;S.follow(c,c.cx,y-w*.5,a);A.ok(c.cy<y);
    S.follow(c,screen.width+500,screen.height+500,a);A.equal(c.cx,a.right);A.equal(c.cy,a.bottom);
    S.follow(c,-500,-500,a);A.equal(c.cx,a.left);A.equal(c.cy,a.top);
   }
  }
 });
 test(base+' real controller translates with finger and retains RC25 ownership/cancellation safety',()=>{
  const s=fs.readFileSync(base+'/06-game-legacy.js','utf8');
  for(const rule of ['TTRSteering.follow(c,x,y,c.area)','TTRSteering.land(home,x,y,area)','data-pad="follow"','translate .16s ease-out','ttrDpadTouches.clear();ttrDpadPointers.clear();ttrAmount=1;ttrDpadShow(0)','take(ttrDpadTouches,ttrTouchOwners','take(ttrDpadPointers,ttrPointerOwners','for(const old of ttrDpadTouches.keys())ttrTouchOwners.delete(old)','for(const old of ttrDpadPointers.keys())ttrPointerOwners.delete(old)'])A.ok(s.includes(rule),rule);
  A.ok(s.includes("window.addEventListener('resize',releaseAllControls)"));
 });
}
test('preferences communicate moving D-pad; still restrict arrows to offline',()=>{
 const s=fs.readFileSync('site/js/36-r28-ui.js','utf8');A.ok(s.includes("['follow',\"D-pad · segue il dito\"]"));A.ok(!s.includes("['fixed',"));
 A.ok(s.includes('Frecce · solo offline'));
});
