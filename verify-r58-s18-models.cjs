'use strict';
const A=require('node:assert/strict'),{test}=require('node:test'),fs=require('fs'),vm=require('vm'),crypto=require('crypto');
test('archives immutable after S18 import and R58 cosmetics',()=>{let n=0;const {read}=require('./race/replay-source.cjs');for(const dir of fs.readdirSync('race').filter(s=>s.startsWith('replay-'))){const file='race/'+dir+'/manifest.json';if(!fs.existsSync(file))continue;const m=JSON.parse(fs.readFileSync(file)),rev=dir==='replay-rc34'?'r11':dir.slice(7);for(const p of Object.keys(m.sha256)){read(p,rev);n++}}A.equal(n,2504);});
test('menu idle scene release at 12 seconds only, cancel during preparation; no release in active race',()=>{
 const s=fs.readFileSync('site/js/06-game-legacy.js','utf8'),code=s.slice(s.indexOf('let ttrMenuSceneTimer=0;'),s.indexOf('let ttrMenuSceneTimer=0;')+s.slice(s.indexOf('let ttrMenuSceneTimer=0;')).indexOf('if(!window.TTR_PAGELESS)'));
 let cb=null,released=0,cancels=0;const env={race:null,ttrPalcoReady:true,ttrPalcoPreparedTrack:'x',window:{TTRPalco3D:{smonta(){released++},cancelPrecache(){cancels++}}},$(){return {hidden:true}},setTimeout(f,ms){A.equal(ms,12000);cb=f;return 1},clearTimeout(){cb=null;}};
 vm.createContext(env);vm.runInContext(code,env);env.ttrScheduleMenuSceneRelease();A.equal(released,0);env.ttrCancelMenuSceneRelease();A.equal(cb,null);env.ttrScheduleMenuSceneRelease();env.race={};cb();A.equal(released,0);env.race=null;env.ttrScheduleMenuSceneRelease();cb();A.equal(released,1);A.equal(cancels,1);A.equal(env.ttrPalcoReady,false);A.equal(env.ttrPalcoPreparedTrack,null);
});
test('manifest content exact, asset bytes and stable 20 playable car IDs',()=>{
 const m=JSON.parse(fs.readFileSync('site/r33-offline-manifest.json')),sha=b=>crypto.createHash('sha256').update(b).digest('hex');
 A.equal(m.files.length,new Set(m.files.map(x=>x.path)).size);let total=0;for(const f of m.files){const d=fs.readFileSync('site/'+f.path);A.equal(d.length,f.size,f.path);A.equal(sha(d),f.sha256,f.path);total+=d.length;}A.equal(total,m.bytes);A.ok(fs.readFileSync('site/sw-r33.js','utf8').includes("const BUILD='"+m.build+"'"));
 const box={TTR_R39_ROSTER:true};box.globalThis=box;box.window=box;box.document={getElementById:()=>null};vm.createContext(box);vm.runInContext(fs.readFileSync('site/js/07-vehicle-roster.js','utf8'),box);A.equal(box.TTRVehicleRoster.filter(x=>x.status==='playable').length,20);
});
