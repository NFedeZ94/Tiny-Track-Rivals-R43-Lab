'use strict';
const {test}=require('node:test'),A=require('node:assert/strict'),fs=require('node:fs'),crypto=require('node:crypto'),vm=require('node:vm');
const read=p=>fs.readFileSync(p),sha=b=>crypto.createHash('sha256').update(b).digest('hex'),q=JSON.parse(read('catalogue/revisions-r52-s10.json')),root='site/lab-r22d/assets/future-vehicles/',master=JSON.parse(read(root+'manifest.json')),m=JSON.parse(read(root+'staged-revisions-s10/manifest.json'));
test('R52 derives from Claude R51 and includes four exactly sourced approved revisions without adding a playable slot',()=>{
 A.equal(m.baseCommit,'230fd76a3866a16a67447c6674437486bb4690fc');A.equal(m.reviewVehicles.length,4);A.equal(m.activeRosterUnchanged,true);A.equal(m.runtimeIdsUnchanged,true);A.equal(master.vehicles.length,18);
 for(const row of m.reviewVehicles){for(const [f,v]of Object.entries(row.files)){const b=read(root+f);A.equal(sha(b),v.sha256);A.equal(b.length,v.bytes);A.equal(master.sha256[f],v.sha256);}A.equal(row.sourceExact,true);A.equal(row.selectable,false);A.equal(row.preload,false);}
 const v=master.vehicles.find(x=>x.id==='future-furgosole');A.equal(v.preferredStagedRevision.studyId,'furgosole_s10');A.equal(v.preferredStagedRevision.activationPending,true);A.deepEqual(v.stats,[5,6,6,7,7,9]);A.equal(v.selectable,false);A.ok(!read('site/r33-offline-manifest.json').toString().includes('staged-revisions-s10'));
});
test('native S10 geometry and fallback assets match independent audit, exact prior footprint and all paint roles',()=>{
 A.deepEqual(q.models.map(x=>x.id).sort(),['campanella','metrocab','titan']);
 for(const x of q.models){const id=x.id;for(const [f,h]of Object.entries(x.runtimeAssets)){A.equal(sha(read('site/'+f)),h);if(!f.includes('/palco3d/')&&fs.existsSync('site/lab-r22d/'+f))A.equal(sha(read('site/lab-r22d/'+f)),h);}A.ok(x.minSilhouetteIoU>=.985);A.equal(x.shapeQA.length,24);A.ok(x.nativeTriangles<x.sourceTriangles);A.ok(x.vertices<65536);A.equal(x.garageFrames.length,192);
  const old=JSON.parse(read('catalogue/revisions-r42-native.json')).models.find(v=>v.id===id);A.equal(x.previousNativeSha,old.sha);for(const j of [0,2])A.equal(x.rawBounds[j],old.rawBounds[j]);}
});
test('all fallback paints resolve canonical assets and new revision in both clients',async()=>{
 for(const site of ['site','site/lab-r22d'])for(const x of q.models){
  const urls=[];class MockImage{constructor(){this.naturalWidth=1024;this.naturalHeight=512;}set src(v){urls.push(v);queueMicrotask(()=>this.onload?.());}decode(){return Promise.resolve()}}
  const g={Image:MockImage,setTimeout,clearTimeout,console,location:{pathname:site==='site'?'/index.html':'/lab-r22d/index.html'},performance};g.window=g;vm.createContext(g);
  for(const name of ['06b-game-results-visuals.js','23-vehicle-art-70.js'])vm.runInContext(read(site+'/js/'+name).toString(),g);
  const keys=[x.id,...Array.from({length:7},(_,i)=>x.id+'_color'+(i+1))];A.equal(await g.TTRArt70.prepareRace(keys),true);A.equal(urls.length,8);for(const [i,url]of urls.entries())A.equal(url,`${site==='site'?'':'../'}assets/vehicles-r15/${keys[i]}_70.webp?v=r52-s10`);A.ok(keys.every(k=>g.TTRArt70.peek(k)));
 }
});
