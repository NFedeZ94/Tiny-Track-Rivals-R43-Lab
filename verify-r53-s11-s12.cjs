'use strict';
const {test}=require('node:test'),A=require('node:assert/strict'),fs=require('node:fs'),crypto=require('node:crypto'),vm=require('node:vm');
const read=p=>fs.readFileSync(p),sha=b=>crypto.createHash('sha256').update(b).digest('hex'),q=JSON.parse(read('catalogue/revisions-r53-s11-s12.json')),x=q.models[0],root='site/lab-r22d/assets/future-vehicles/',master=JSON.parse(read(root+'manifest.json')),m=JSON.parse(read(root+'staged-revisions-s11-s12/manifest.json'));
test('approved S11 and S12 exact sources, no new slots or preload for reserve',()=>{
 A.equal(m.baseCommit,'1f00bb74d3c812a76f105b0a543b18bbbfe05192');A.equal(master.vehicles.length,18);A.equal(m.reviewVehicles.length,2);
 for(const row of m.reviewVehicles){for(const [f,v]of Object.entries(row.files)){const b=read(root+f);A.equal(sha(b),v.sha256);A.equal(b.length,v.bytes);A.equal(master.sha256[f],v.sha256);}A.equal(row.sourceExact,true);A.equal(row.selectable,false);A.equal(row.preload,false);}
 const bus=master.vehicles.find(v=>v.id==='future-doppio-rosso');A.equal(bus.preferredStagedRevision.studyId,'doppio_rosso_s11');A.equal(bus.preferredStagedRevision.activationPending,true);A.deepEqual(bus.stats,[4,5,3,6,10,6]);A.ok(!read('site/r33-offline-manifest.json').toString().includes('staged-revisions-s11-s12'));
});
test('Cava S12 exact gameplay footprint, 24 silhouettes and asset audit',()=>{
 A.deepEqual(x.rawBounds.filter((_,i)=>i!==1),[1.360107421875,.9873046875]);A.equal(x.shapeQA.length,24);A.ok(x.minSilhouetteIoU>.995);A.ok(x.vertices<65536);
 A.equal(x.nativeSha,sha(read('site/assets/palco3d/auto/cava.bin')));for(const [f,h]of Object.entries(x.runtimeAssets))A.equal(sha(read('site/'+f)),h);
 const offline=JSON.parse(read('site/r33-offline-manifest.json'));for(const r of offline.files)A.equal(sha(read('site/'+r.path)),r.sha256,r.path);
});
test('all 8 normal race variants request the new shared Cava assets in both clients',async()=>{
 for(const site of ['site','site/lab-r22d']){
 const urls=[];class MockImage{constructor(){this.naturalWidth=1024;this.naturalHeight=512;}set src(v){urls.push(v);queueMicrotask(()=>this.onload?.());}decode(){return Promise.resolve()}}
 const g={Image:MockImage,setTimeout,clearTimeout,console,location:{pathname:site==='site'?'/index.html':'/lab-r22d/index.html'},performance};g.window=g;vm.createContext(g);
 for(const name of ['06b-game-results-visuals.js','23-vehicle-art-70.js'])vm.runInContext(read(site+'/js/'+name).toString(),g);
 const keys=['cava',...Array.from({length:7},(_,i)=>'cava_color'+(i+1))];A.equal(await g.TTRArt70.prepareRace(keys),true);A.equal(urls.length,8);for(const [i,url]of urls.entries())A.equal(url,`${site==='site'?'':'../'}assets/vehicles-r15/${keys[i]}_70.webp?v=r53-s12`);A.ok(keys.every(k=>g.TTRArt70.peek(k)));A.deepEqual(JSON.parse(JSON.stringify(g.TTRResultVisuals.paintPolicy('cava').exact)),x.palette);
 }
});
