'use strict';
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),assert=require('node:assert/strict'),test=require('node:test');
const root=path.join(__dirname,'site');
const sha=p=>crypto.createHash('sha256').update(fs.readFileSync(p)).digest('hex');
test('intro atlas versions and actual alpha-bound layout stay mirrored; both cars stay separated at arrival',()=>{
 for(const dir of [root,path.join(root,'lab-r22d')]){
  const intro=require(path.join(dir,'js/31-r17-intro.js'));
  for(const [w,h] of [[932,430],[640,320],[568,320],[1536,710]]){
   for(let i=0;i<=100;i++){const poses=intro.layout(i/100,w,h,'arrival');
    const a=intro.bodyRect(poses[0],0,w,h),b=intro.bodyRect(poses[1],1,w,h);
    assert(a.right<=b.left+1,'intro overlap');
   }
   for(const full of [[true,true],[false,false]]){
    const parked=intro.layout(1,w,h,'arrival',false,full);
    const launch=intro.layout(0,w,h,'launch',false,full);
    assert.deepEqual(parked,launch);
    const rect=intro.bodyRect(parked[0],0,w,h),size=Math.min(w*.30,h*.50)*parked[0].scale;
    // Real new parked alpha bounds: x=70..314 and y=60..222 in a 384x288 cell.
    assert(Math.abs((rect.bottom-rect.top)/size-(222-60)/384)<1e-6);
   }
  }
  for(const id of ['scatto','tuono']){
   for(const ext of ['-turn.webp','-fallback.png']){
    const rel='assets/r17/'+id+ext;
    assert.equal(sha(path.join(dir,rel)),sha(path.join(root,rel)));
    assert(fs.statSync(path.join(dir,rel)).size>1000);
   }
  }
  const s=fs.readFileSync(path.join(dir,'js/31-r17-intro.js'),'utf8');
  assert(s.includes("'-turn.webp?v=rc19-b'")&&s.includes("'-fallback.png?v=rc19-b'"));
 }
});
test('menu/studio, locked distinction and online picker remain distinct and mirrored',()=>{
 for(const dir of [root,path.join(root,'lab-r22d')]){
  const v=fs.readFileSync(path.join(dir,'js/06f-game-vehicle-visuals.js'),'utf8'),l=fs.readFileSync(path.join(dir,'js/06-game-legacy.js'),'utf8'),css=fs.readFileSync(path.join(dir,'css/rc3-polish.css'),'utf8');
  assert(v.includes("view==='menu'&&canvas.id==='menuCar'")&&v.includes('ttrGarageFloor(key,w,h,specialSheet,view)')&&v.includes('drawGarageStudio(ctx,w,h,framing?.floor??(Number.isFinite(floor)?floor-ttrStudioLift'));
  assert(css.includes('.ttr-roster-detail:not(.rc25-roster-locked) > .ttr-roster-img')&&css.includes('[data-vehicle=behemoth]{transform:scale(1.26)'));
  assert(l.includes('img.dataset.vehicle=car'));
 }
});
test('results use showroom art for all duplicate colours, without invoking race sprites',()=>{
 for(const dir of [root,path.join(root,'lab-r22d')]){
  const s=fs.readFileSync(path.join(dir,'js/06b-game-results-visuals.js'),'utf8'),render=s.slice(s.indexOf('function ttrDrawResultThumbnail'));
  assert(!render.includes('TTRArt70.thumbnail')&&!render.includes('TTRArt70?.peek'));
  assert(render.includes("assets[id+'_presentation']")&&render.includes('car.variantAccent')&&render.includes('goldSheet'));
 }
});
