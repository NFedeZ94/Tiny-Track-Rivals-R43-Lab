'use strict';
const assert=require('node:assert/strict'),test=require('node:test'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const text=p=>fs.readFileSync(path.join(__dirname,p),'utf8');

function fakeAssets(dir){
 const requests=[],inflight=new Set(),cancelled=[];
 class Img{
   constructor(){this.naturalWidth=960;this.naturalHeight=960;this.complete=false;}
   set src(v){if(!v){if(this.timer){clearTimeout(this.timer);this.timer=null;cancelled.push(this.url);inflight.delete(this);}return;}this.url=v;requests.push(v);inflight.add(this);this.timer=setTimeout(()=>{this.timer=null;inflight.delete(this);this.complete=true;this.onload?.();},v.includes('garage-r15k/')?45:1);}
   get src(){return this.url;}
   decode(){return Promise.resolve();}
 }
 const context={Image:Img,Promise,Map,Set,Math,Object,Uint8Array,setTimeout,clearTimeout,console};
 context.window=context;context.TTRShowroomI={data:{scatto:{},tuono:{},aero:{},lampo:{},polvere:{}},poster:id=>'assets/showroom-r15i/'+id+'.png'};
 vm.createContext(context);vm.runInContext(text(dir+'/js/04-assets.js'),context);return {a:context.TTRAssets,requests,inflight,cancelled};
}
for(const dir of ['site','site/lab-r22d']){
 test(dir+' startup prioritizes one menu poster / low garage atlas; releases on race',async()=>{
  const {a,requests,cancelled}=fakeAssets(dir);
  const critical=a.ensureMenuPoster('scatto');a.retainLowGarageAtlases(['scatto']);a.requestTurntable('scatto');
  assert.equal(await critical,true);assert(a.has('scatto_presentation'));
  await a.ready;await sleep(65);
  assert.deepEqual(Array.from(a.showroomStats().keys),['scatto_garage80']);
  assert.equal(requests.filter(u=>u.includes('garage-r15k/')).length,1);
  assert.equal(requests.filter(u=>u.includes('_turntable_compact.webp')).length,0);
  a.retainLowGarageAtlases(['tuono']);assert.equal(a.showroomStats().ready,0,'old pack released');
  a.requestTurntable('tuono');await sleep(5);a.releaseShowroom();await sleep(65);
  assert.equal(a.showroomStats().ready,0);assert(cancelled.some(u=>u.includes('tuono.webp')),'pending optional sheet aborted');
  assert.equal(await a.ensureGaragePack(['aero']),true,'explicit garage remains loadable after release');
  assert.deepEqual(Array.from(a.showroomStats().keys),['aero_garage80']);
  a.retainLowGarageAtlases(['aero']);
  assert.equal(await a.ensureShowroom('neon'),true,'off-pack Career reward must decode');
  assert(a.ensureTurntable('neon'));
  a.requestTurntable('apex');await sleep(60);
  assert(a.ensureTurntable('apex'),'explicit off-pack preview loads');
  for(const id of ['scatto','tuono','polvere','lampo','enduro','brezza'])assert.equal(await a.ensureShowroom(id),true);
  assert(a.showroomStats().keys.filter(k=>k.endsWith('_garage80')).length<=6,'bounded explicit preview working set');
 });
 test(dir+' splash starts prewarm before tap and bounds pending work without touching gesture audio',()=>{
   const s=text(dir+'/js/31-r17-intro.js'),l=text(dir+'/js/06-game-legacy.js');
   assert(s.includes('assetLoad.then(startWarm)'));assert(s.includes('setTimeout(resolve,2500)'));
   assert(s.indexOf('audio=onTap()')<s.indexOf('runLaunch(audio);'));assert(s.includes("if(warmSettled||root.navigator?.onLine===false||root.navigator?.connection?.saveData)return"));
   const warm=l.slice(l.indexOf('function warmGarageFromMenu'),l.indexOf('function showGarage'));
   assert(warm.includes('ensureMenuPoster(id)'));assert(warm.includes('retainLowGarageAtlases([id])'));assert(!warm.includes('warmAllShowroom'));
   assert(l.includes("loadingLabel:()=>assetCopy()[0]"));assert(l.includes("navigator.connection?.saveData"));
 });
}
test('scene cache warm shares one request, aborts previous scene and disables speculation on data saver',async()=>{
 const src=text('site/assets/palco3d/palco3d.js'),part=src.slice(src.indexOf('let hgPrecache=null'),src.indexOf('async function hgPrepare(track)'));
 const seen=[],requests=[],navigator={serviceWorker:{controller:{}},connection:{}},document={hidden:false,addEventListener(){}};
 const context={navigator,document,window:{addEventListener(){}},hgFiles:{sofa:'sofa.glb',bath:'bath.glb'},hgAsset:null,jg:'https://test.invalid/assets/palco3d/auto/',URL,AbortController,Set,Promise,setTimeout,clearTimeout,fetch:(url,{signal})=>new Promise((resolve,reject)=>{
  const rec={url,aborted:false};seen.push(rec);const timer=setTimeout(()=>resolve({ok:true,body:{getReader:()=>({read:async()=>({done:true}),releaseLock(){}})}}),12);
  signal.addEventListener('abort',()=>{clearTimeout(timer);rec.aborted=true;reject(Error('aborted'));},{once:true});
 })};
 vm.createContext(context);vm.runInContext(part+'\nglobalThis.warm=hgPrecacheScene;globalThis.cancel=hgCancelPrecache;',context);
 const one=context.warm('sofa');assert.equal(context.warm('sofa'),one,'same track shares pending request');
 const next=context.warm('bath');assert.equal(await one,false);assert.equal(await next,true);assert.equal(seen.length,2);assert.equal(seen[0].aborted,true);
 await context.warm('bath');assert.equal(seen.length,2,'already warmed path not downloaded again');
 navigator.connection.saveData=true;assert.equal(await context.warm('sofa'),false);assert.equal(seen.length,2);
});
test('historical replay source files still exactly match manifests',()=>{
 const replay=require('./race/replay-source.cjs');
 for(const [revision,mod] of [['rc33','rc33'],['r11','rc34']]){
  const m=require('./race/replay-'+mod+'/manifest.json');for(const file of Object.keys(m.sha256))assert.doesNotThrow(()=>replay.read(file,revision),file);
 }
});
