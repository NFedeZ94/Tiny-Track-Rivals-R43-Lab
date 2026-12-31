'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),test=require('node:test');
const path=require('node:path');
for(const dir of ['site/','site/lab-r22d/']){
 const read=f=>fs.readFileSync(path.join(__dirname,dir,'js',f),'utf8');
 test(dir+' reward accepts only the full 192×144 × 192 frames and never returns the low atlas',async()=>{
  const text=read('04-assets.js'),block=text.slice(text.indexOf('function rewardShowroomHD('),text.indexOf('function requestTurntable('));
  let im={complete:true,naturalWidth:960,naturalHeight:960},loads=0,keep=[];
  const ctx=vm.createContext({getReady:()=>im,highKey:id=>id+'_turntable',allowShowroomDemand:()=>true,trimGarageAtlases:ids=>keep=ids,loadHigh:async()=>{loads++;im={complete:true,naturalWidth:2304,naturalHeight:2304};}});
  vm.runInContext(block,ctx);assert.equal(ctx.rewardShowroomHD('aero'),null);assert(await ctx.ensureRewardShowroomHD('aero'));assert.equal(loads,1);assert.equal(keep[0],'aero');assert.equal(ctx.rewardShowroomHD('aero').naturalWidth,2304);
  im={complete:false,naturalWidth:2304,naturalHeight:2304};assert.equal(ctx.rewardShowroomHD('aero'),null);assert(await ctx.ensureRewardShowroomHD('aero'));assert.equal(loads,2);
  im=null;ctx.loadHigh=async()=>false;assert.equal(await ctx.ensureRewardShowroomHD('aero'),false);
 });
 test(dir+' real drawShowroom returns before low atlas/poster/livery when HD absent',()=>{
  const src=read('06f-game-vehicle-visuals.js'),a=src.indexOf('function drawShowroom('),b=src.indexOf('\nfunction ',a+1);
  // Extract the actual initial portion of drawShowroom through its HD guard
  // and atlas draw. Remaining fallback branches are not reached for rewards.
  const stop=src.indexOf(' if(reward)return; // only the native 192-frame HD atlas, no generic fallback',a);
  assert(a>=0&&stop>a);const end=src.indexOf('\n',stop);const block=src.slice(a,end)+'\n}';
  let hd=null,wait=0,draw=0,selectedSheet=null;const ctx2={setTransform(){},clearRect(){},fillRect(){}};
  const canvas={width:620,height:300,dataset:{revealLight:'1'},classList:{contains:x=>x==='ttr-reward-preview-r13'},getContext:()=>ctx2};
  const ctx=vm.createContext({window:{TTRAssets:{images:{aero_turntable:{naturalWidth:960}},rewardShowroomHD:()=>hd,ensureTurntable(){throw Error('must never use low atlas');}},TTRR37Livery:{showroom(){throw Error('must never use livery');}},TTRI18N:{ui:x=>x}},ttrSyncGarageCanvasResolution(){},drawGarageWait(){wait++;},menuStudio:()=>true,drawGarageStudio(){},ttrGarageFloor(){},ttrStudioFraming(key,w,h,livery,view){assert.equal(key,'aero');assert.equal(view,'garage');return {floor:150};},TTRShowroom60:{menuCycleSeconds:6},drawBaseTurntable(c,k,s){draw++;selectedSheet=s;return true;}});
  vm.runInContext(block,ctx);ctx.drawShowroom(canvas,0,'garage',0,0,[{id:'aero'}]);assert.equal(wait,1);assert.equal(draw,0);
  hd={complete:true,naturalWidth:2304,naturalHeight:2304};ctx.drawShowroom(canvas,0,'garage',4,0,[{id:'aero'}]);assert.equal(draw,1);assert.equal(selectedSheet,hd);
  hd=null;ctx.drawShowroom(canvas,0,'garage',4,0,[{id:'aero'}]);assert.equal(wait,2);assert.equal(draw,1);
 });
 test(dir+' unlock callback waits for HD, light and 360 timing preserved, no WebGL init',async()=>{
  const src=read('09-career-ui.js'),a=src.indexOf(' async function paintCar('),b=src.indexOf('\n function showRewards()',a);let ready=false,resolve,frames=0,draws=[],jingles=0;let now=100;let hd=null;
  const canvas={classList:{contains:()=>true},dataset:{}},status={textContent:'Caricamento…'};
  const ctx=vm.createContext({rewardToken:0,raf:0,window:{TTRAssets:{ensureRewardShowroomHD:()=>new Promise(r=>resolve=r),rewardShowroomHD:()=>hd,ensureShowroom(){throw Error('low!');}},TTRCore:{profiles:[{id:'aero'}]},TTRI18N:{ui:x=>x},TTRVehicleVisuals:{drawShowroom:(...args)=>{draws.push(args[3]);}},matchMedia:()=>({matches:false}),TTRPalco3D:{createRewardPreview(){throw Error('WebGL must not be initiated');}}},sound:{sfx(){jingles++;}},performance:{now:()=>now},requestAnimationFrame:cb=>{frames++;ctx.cb=cb;return frames;},localStorage:{}});
  vm.runInContext(src.slice(a,b),ctx);
  const promise=ctx.paintCar(canvas,'aero',status,()=>true);assert.equal(draws.length,0);assert.equal(jingles,0);hd={};resolve(true);await promise;assert.equal(canvas.dataset.previewKind,'hd-atlas');assert.equal(draws.length,1);assert.equal(canvas.dataset.revealLight,'0');assert.equal(jingles,1);
  ctx.cb(now+1400);assert.equal(draws.at(-1),0);assert.equal(canvas.dataset.revealLight,'1');ctx.cb(now+7800);assert(Math.abs(draws.at(-1)-6.4)<1e-8);
  hd=null;const prior=draws.length;ctx.cb(now+8000);assert.equal(draws.length,prior);assert.match(status.textContent,/HD/);resolve(false);await Promise.resolve();await Promise.resolve();
  assert.equal(draws.length,prior);assert.equal(jingles,1);assert.match(src,/state.pendingUnlocks=state.pendingUnlocks.filter\(x=>x!==id\);save\(\)/);
 });
}
test('reward 360° uses the existing 192-angle garage turntable at 30 frames per second, native reward renderer removed',()=>{
 const src=fs.readFileSync(path.join(__dirname,'site/js/06f-game-vehicle-visuals.js'),'utf8');
 assert.match(src,/const count=cols\*16;\s*const fps=30;/);
 const renderer=fs.readFileSync(path.join(__dirname,'site/assets/palco3d/palco3d.js'),'utf8');assert(!renderer.includes('createRewardPreview'));assert(!renderer.includes('rewardPreview?.borrowed'));
});
