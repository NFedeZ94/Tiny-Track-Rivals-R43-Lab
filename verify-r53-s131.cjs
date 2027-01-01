'use strict';
const fs=require('node:fs'),crypto=require('node:crypto'),vm=require('node:vm'),A=require('node:assert/strict'),{test}=require('node:test');
const read=p=>fs.readFileSync(p),sha=b=>crypto.createHash('sha256').update(b).digest('hex'),q=JSON.parse(read('catalogue/revision-r53-s131.json')),s='site/',src=s+'lab-r22d/assets/future-vehicles/staged-revisions-s13-1/mini_behemoth_s131/mini_behemoth_s131.glb';
test('exact source GLB, complete indexed geometry, unchanged footprint, UV and all nine textures',()=>{
 A.equal(sha(read(src)),q.sourceSha);A.equal(q.minSilhouetteIoU>.999,true);A.deepEqual(q.rawBounds.filter((_,i)=>i!==1),[1.405029296875,1.0224609375]);
 const b=read(s+'assets/palco3d/auto/behemoth.bin'),n=b.readUInt32LE(4),uv=read(s+'assets/palco3d/auto/behemoth-s131-uv.bin');A.equal(n,48147);A.equal((b.length-20-16*n)/6,67415);A.equal(uv.length,n*8);let decal=0;for(let i=0;i<n;i++){const u=uv.readFloatLE(i*8),v=uv.readFloatLE(i*8+4);if(u>=0){decal++;A.ok(u<=1&&v>=0&&v<=1);}else A.equal(v,-1);}A.equal(decal,3997);for(const [f,h]of Object.entries(q.runtimeAssets))A.equal(sha(read(s+f)),h,f);
 const r=JSON.parse(read(s+'r33-offline-manifest.json'));for(const [f,h]of Object.entries(q.runtimeAssets))A.equal(r.files.find(v=>v.path===f)?.sha256,h,f);A.equal(Object.keys(q.textureSha).length,9);A.ok(!read(s+'assets/palco3d/palco3d.js').toString().includes('ttrBehemothFlameMask'));
});
test('both clients use the same nine paints and versioned asset routes',async()=>{
 for(const site of ['site','site/lab-r22d']) {
  const urls=[];class MockImage{constructor(){this.naturalWidth=1024;this.naturalHeight=512;}set src(v){urls.push(v);queueMicrotask(()=>this.onload?.());}decode(){return Promise.resolve()}}
  const w={Image:MockImage,setTimeout,clearTimeout,console,location:{pathname:site==='site'?'/index.html':'/lab-r22d/index.html'},performance};w.window=w;vm.createContext(w);for(const f of ['06b-game-results-visuals.js','23-vehicle-art-70.js'])vm.runInContext(read(site+'/js/'+f).toString(),w);
  const keys=['behemoth',...Array.from({length:7},(_,i)=>'behemoth_color'+(i+1))];A.equal(await w.TTRArt70.prepareRace(keys),true);A.equal(urls.length,8);for(let i=0;i<8;i++)A.equal(urls[i],(site==='site'?'':'../')+'assets/vehicles-r15/'+keys[i]+'_70.webp?v=r53-s131');A.deepEqual(JSON.parse(JSON.stringify(w.TTRResultVisuals.paintPolicy('behemoth').exact)),q.palette);
 }
});
