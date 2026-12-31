const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const path=require('node:path');
const root=__dirname,old=fs.readFileSync(path.join(root,'race/replay-r42/js/04-assets.js'),'utf8'),fixed=fs.readFileSync(path.join(root,'site/js/04-assets.js'),'utf8');
const wait=ms=>new Promise(r=>setTimeout(r,ms));
function setup(source,opts={}){
 const block=source.slice(source.indexOf('const pending=new Map()'),source.indexOf('async function ensureRaceReady'));
 const pre="const inlineAssets={},images={},status={},names=[],atlasNames=['scatto_turntable','metrocab_turntable']; const window={TTRSizing:{bakedShowroom:()=>false}};";
 const fake={requests:[],draws:[],timers:[],decodeRejected:0};
 let serial=0;
 class Img{
  set src(v){this._src=v;if(!v)return;const id=++serial;fake.requests.push(v);this.complete=false;
    setTimeout(()=>{if(this._src!==v)return;this.complete=true;this.naturalWidth=/_turntable/.test(v)?2304:960;this.naturalHeight=this.naturalWidth;this.onload?.();},opts.delay??10);
  }
  get src(){return this._src;}
  decode(){if(opts.reject&&/_turntable/.test(this.src)){fake.decodeRejected++;return Promise.reject(Error('injected decode rejection'));}if(opts.stall&&/_turntable/.test(this.src))return new Promise(()=>{});return Promise.resolve();}
 }
 const document={createElement(type){assert.equal(type,'canvas');return {width:0,height:0,getContext(){return {drawImage(im){if(opts.undrawable)throw Error('not drawable');fake.draws.push(im.src);}};}};}};
 const fastTimeout=(fn,ms,...a)=>setTimeout(fn,(ms===15000?250:ms===2000?40:Math.max(1,Math.min(ms,80))),...a);
 const context={window:{},document,console,Image:Img,location:{pathname:'/'},setTimeout:fastTimeout,clearTimeout,Promise};vm.createContext(context);
 vm.runInContext(pre+block+"\nglobalThis.api={upgradeShowroom,retainLowGarageAtlases,ensureGaragePack,ensureTurntable,showroomStats,releaseShowroom,status};",context);
 return {a:context.api,fake};
}
async function decodeTest(source,expected,opts={}){
 const {a,fake}=setup(source,opts);
 await a.ensureGaragePack(['scatto']);a.upgradeShowroom('scatto');await wait(450);
 const selected=a.ensureTurntable('scatto');assert(selected);assert.equal(selected.naturalWidth,expected);
 if(expected===2304&&opts.reject)assert(fake.draws.length>0&&fake.decodeRejected>0);
 if(expected===2304&&opts.stall)assert(fake.draws.length>0);
 return {width:selected.naturalWidth,requests:fake.requests.length,draws:fake.draws.length,hd:a.status.scatto_turntable};
}
async function cancelTest(source,expected){
 const {a,fake}=setup(source,{delay:30});
 await a.ensureGaragePack(['scatto']);
 a.upgradeShowroom('scatto');await wait(1);
 a.retainLowGarageAtlases(['metrocab']);a.retainLowGarageAtlases(['scatto']);a.upgradeShowroom('scatto');await wait(250);
 // Reload low only if it was discarded by retainLow. HD must win on valid retry.
 if(!a.ensureTurntable('scatto'))await a.ensureGaragePack(['scatto']);
 assert.equal(a.ensureTurntable('scatto')?.naturalWidth,expected);
 return {width:a.ensureTurntable('scatto')?.naturalWidth,requests:fake.requests.length,hd:a.status.scatto_turntable};
}
(async()=>{
 console.log('baseline decode rejection',await decodeTest(old,960,{reject:true}));
 console.log('fixed decode rejection with successful actual draw',await decodeTest(fixed,2304,{reject:true}));
 console.log('fixed decode stalled with successful actual draw',await decodeTest(fixed,2304,{stall:true}));
 console.log('fixed decode rejection + draw failure must not promote',await decodeTest(fixed,960,{reject:true,undrawable:true}));
 console.log('baseline cancellation',await cancelTest(old,960));
 console.log('fixed cancellation',await cancelTest(fixed,2304));
 console.log('fixed normal',await decodeTest(fixed,2304));
 console.log('7/7 PASS');
})().catch(e=>{console.error(e);process.exit(1)});
