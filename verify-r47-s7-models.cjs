'use strict';
// Regression specifically against current S7 adoption, not a rewrite of R42 evidence.
const {test}=require('node:test'),A=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),vm=require('node:vm');
const read=p=>fs.readFileSync(path.join(__dirname,p)),sha=b=>crypto.createHash('sha256').update(b).digest('hex'),q=JSON.parse(read('catalogue/revisions-r47-s7.json')),root='site/lab-r22d/assets/future-vehicles/',master=JSON.parse(read(root+'manifest.json')),m=JSON.parse(read(root+'staged-revisions-s7/manifest.json'));
const dim=b=>b.toString('latin1',12,16)==='VP8L'?[(b.readUInt32LE(21)&0x3fff)+1,((b.readUInt32LE(21)>>14)&0x3fff)+1]:b.toString('latin1',12,16)==='VP8X'?[b.readUIntLE(24,3)+1,b.readUIntLE(27,3)+1]:b.toString('latin1',0,4)==='RIFF'?[b.readUInt16LE(26)&0x3fff,b.readUInt16LE(28)&0x3fff]:[b.readUInt32BE(16),b.readUInt32BE(20)];
test('approved S7 exact source identity, 3 archived, 2 reserve entries remain dormant, Spirito catalogue-only',()=>{
 A.equal(m.baseCommit,'0a59cf1716a1f4ad45edea193498a74ba994b2f2');A.equal(m.reviewVehicles.length,3);A.equal(m.activeRosterUnchanged,true);A.equal(m.runtimeIdsUnchanged,true);A.equal(m.offlinePreload,false);A.equal(master.vehicles.length,18);A.equal(master.preferredRevisionManifest,'staged-revisions-s7/manifest.json');A.equal(sha(read(root+master.preferredRevisionManifest)),master.sha256[master.preferredRevisionManifest]);
 for(const row of m.reviewVehicles){for(const [f,v]of Object.entries(row.files)){const b=read(root+f);A.equal(sha(b),v.sha256);A.equal(b.length,v.bytes);A.equal(master.sha256[f],v.sha256);}A.equal(row.enabled,false);A.equal(row.selectable,false);A.equal(row.preload,false);A.equal(row.sourceExact,true);if(row.catalogueVehicleId){const v=master.vehicles.find(x=>x.id===row.catalogueVehicleId);A.equal(v.preferredRevision.studyId,row.studyId);A.ok(!v.enabled&&!v.selectable&&!v.preload);A.deepEqual(v.visualProportions,row.visualProportions);}}
 A.equal(m.spirito350.status,'catalogue-only-confirmed');A.equal(m.spirito350.activeSlot,null);A.ok(!JSON.stringify(read('site/r33-offline-manifest.json').toString()).includes('staged-revisions-s7'));
 A.equal(sha(read(root+'staged-revisions-s7/lampo_zx_s7/lampo_zx_s7.glb')),q.sourceSha);
});
test('Lampo S7 exact HD and low frames, old footprint, native packing and all active asset hashes',()=>{
 const s7=root+'staged-revisions-s7/lampo_zx_s7/asset/';for(const [target,source]of [['assets/images/lampo_turntable_compact.webp','garage-HD.webp'],['assets/garage-r15k/lampo.webp','garage.webp'],['assets/vehicles-r15/lampo_preview.png','miniatura.png']])A.equal(sha(read('site/'+target)),sha(read(s7+source)));
 for(const [f,h]of Object.entries(q.runtimeAssets)){const a=read('site/'+f),b=read('site/lab-r22d/'+f);A.equal(sha(a),h);A.equal(sha(b),h);}
 A.deepEqual(dim(read('site/assets/images/lampo_turntable_compact.webp')),[2304,2304]);A.deepEqual(dim(read('site/assets/garage-r15k/lampo.webp')),[960,960]);A.deepEqual(dim(read('site/assets/r37/liveries/lampo-gold-r45-garage-low.webp')),[960,960]);A.deepEqual(dim(read('site/assets/r37/liveries/lampo-ice-garage.webp')),[960,960]);A.deepEqual(dim(read('site/assets/vehicles-r15/lampo-result-paints.webp')),[768,288]);
 for(const id of ['lampo',...Array.from({length:7},(_,i)=>'lampo_color'+(i+1))])A.deepEqual(dim(read(`site/assets/vehicles-r15/${id}_70.webp`)),[1024,512]);
 const native=read('site/assets/palco3d/auto/lampo.bin');A.equal(sha(native),q.nativeSha);A.equal(native.readUInt32BE(0),1414812211);A.equal(native.readUInt32LE(4),q.vertices);A.equal([8,12,16].reduce((n,i)=>n+native.readUInt32LE(i),0)/3,q.nativeTriangles);A.equal(q.shapeQA.length,24);A.ok(q.minSilhouetteIoU>=.985);A.ok(q.maxPositionError<=.5/8192+1e-9);A.deepEqual(q.visualProportions,[104,93]);A.equal(q.rawBounds[0],1.099609375);A.equal(q.rawBounds[2],.628662109375);A.ok(Object.values(q.wheelData).every(t=>Math.abs(t.diametro_x-t.diametro_z)<4e-6&&Math.abs(t.appoggio)<2e-6));
});
test('all seven direct fallback paints and veteran liveries load from canonical root with fresh revision, source and physics unchanged',async()=>{
 for(const client of ['site','site/lab-r22d']){
  const requests=[];class MockImage{constructor(){this.naturalWidth=1024;this.naturalHeight=512;}set src(v){requests.push(v);queueMicrotask(()=>this.onload?.());}decode(){return Promise.resolve()}}
  const g={Image:MockImage,setTimeout,clearTimeout,console,location:{pathname:client==='site'?'/index.html':'/lab-r22d/index.html'},performance};g.window=g;vm.createContext(g);
  for(const name of ['06b-game-results-visuals.js','23-vehicle-art-70.js'])vm.runInContext(read(client+'/js/'+name).toString(),g);
  const keys=['lampo',...Array.from({length:7},(_,i)=>'lampo_color'+(i+1))];A.equal(await g.TTRArt70.prepareRace(keys),true);A.equal(requests.length,8);for(const [i,url] of requests.entries())A.equal(url,`${client==='site'?'':'../'}assets/vehicles-r15/${keys[i]}_70.webp?v=r47-s7`);A.ok(keys.every(k=>g.TTRArt70.peek(k)));A.equal(g.TTRArt70.paintStats().generated.length,0);
  const policy=g.TTRResultVisuals.paintPolicy('lampo');A.equal(policy.mesh.vertexCount,q.vertices);A.equal(policy.exact.special['8094aa'].length,5);
 }
});
