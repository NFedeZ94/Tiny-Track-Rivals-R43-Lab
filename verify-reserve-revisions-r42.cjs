'use strict';
// Exact dormant studio revisions, never part of boot/offline preload or selectable roster.
const {test}=require('node:test');
const A=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const crypto=require('node:crypto');
const vm=require('node:vm');
const root=path.join(__dirname,'site','lab-r22d','assets','future-vehicles');
const manifest=JSON.parse(fs.readFileSync(path.join(root,'manifest.json'),'utf8'));
const staged=JSON.parse(fs.readFileSync(path.join(root,manifest.stagedRevisionManifest),'utf8'));
const digest=b=>crypto.createHash('sha256').update(b).digest('hex');
const specs={
 tascorri_s3:['future-tascorri',88,83],
 trike3_s3:['future-atv-trike',76,79],
 furgosole_s3:['future-furgosole',103,92],
 fiamma_s3:['future-fiamma-x',98,101],
 vampa_vx_s2:['future-vampa-vx',104,96],
 roccia_suv_s3:[null,110,96],
 spirito_350:[null,104,93]
};
function checked(entry){
 A(entry.path.startsWith('staged-revisions/'));
 const b=fs.readFileSync(path.join(root,entry.path));
 A.equal(digest(b),entry.sha256,entry.path);
 A.equal(manifest.sha256[entry.path],entry.sha256,entry.path);
 A.equal(b.length,entry.bytes,entry.path);
 return b;
}
test('exact source and raster hashes; approved baseline catalogue not overwritten',()=>{
 A.equal(manifest.vehicles.length,18);
 A.equal(staged.activeRosterUnchanged,true);
 A.equal(staged.runtimeIdsUnchanged,true);
 A.equal(staged.offlinePreload,false);
 A.equal(staged.reviewVehicles.length,7);
 A.equal(digest(fs.readFileSync(path.join(root,manifest.stagedRevisionManifest))),manifest.sha256[manifest.stagedRevisionManifest]);
 for(const v of staged.reviewVehicles){
  const [id,L,W]=specs[v.studyId];
  A.equal(v.catalogueVehicleId,id);
  A.deepEqual([v.visualProportions.length,v.visualProportions.width],[L,W]);
  for(const field of ['enabled','selectable','preload','runtimeReady']) A.equal(v[field],false);
  A.equal(v.baseLiveryOnly,true);
  A.equal(v.geometryQA.nativeMeshReady,false);
  const b=checked(v.mesh);
  A.equal(b.toString('ascii',0,4),'glTF');A.equal(b.readUInt32LE(4),2);
  A.equal(b.readUInt32LE(8),b.length);
  const g=JSON.parse(b.toString('utf8',20,20+b.readUInt32LE(12)));
  A(g.meshes.length>0);
  A((g.buffers||[]).concat(g.images||[]).every(x=>!x.uri||x.uri.startsWith('data:')));
  const tris=g.meshes.reduce((sum,z)=>sum+z.primitives.reduce((a,q)=>a+g.accessors[q.indices??q.attributes.POSITION].count/3,0),0);
  A.equal(tris,v.geometryQA.triangles);
  const metaBytes=fs.readFileSync(path.join(root,v.source.manifest));
  A.equal(digest(metaBytes),manifest.sha256[v.source.manifest]);
  const meta=JSON.parse(metaBytes);
  for(const f of Object.keys(v.atlasFiles)){
   const a=checked(v.atlasFiles[f]);
   if(f.endsWith('.webp')){
    A.equal(a.toString('ascii',0,4),'RIFF');A.equal(a.toString('ascii',8,12),'WEBP');
    const qa=v.rasterQA[f],source=meta.atlanti.find(z=>z.file===f);
    A.equal(source.sha256,v.atlasFiles[f].sha256);
    A.equal(qa.distinctPoses,source.pose);
    A.equal(qa.poses,f==='gara-70.webp'?32:192);
    A(qa.minTransparentMarginPx>0);
   }else A.equal(a.toString('hex',0,8),'89504e470d0a1a0a');
  }
  if(id){
   const old=manifest.vehicles.find(x=>x.id===id);
   A.equal(old.stagedRevision.studyId,v.studyId);
   A.equal(old.enabled,false);A.equal(old.selectable,false);A.equal(old.preload,false);
   A(!old.model.includes('staged-revisions'));
  }
  if(v.studyId==='vampa_vx_s2'){
   A.equal(v.mesh.sha256,'43bc33f174de56574d1c82e449ebe0808667661df40c9585918c711a0d293de1');
   A.equal(v.source.matchesS3AndS4Reference,true);
  }
  if(v.studyId==='spirito_350') A.equal(v.kind,'provisional-reserve');
  if(v.studyId==='roccia_suv_s3'){
   A.equal(v.kind,'retired-historical-identity');A.equal(v.historicalRuntimeKey,'roccia');
  }
 }
 A(!staged.reviewVehicles.some(x=>x.studyId==='lampo_zx_s4'));
});
test('existing boot loader requests no source/reserve catalogue files',async()=>{
 const requests=[];
 class MockImage {
  constructor(){this.naturalWidth=1;this.naturalHeight=1;}
  set src(value){requests.push(value);queueMicrotask(()=>this.onload?.());}
  decode(){return Promise.resolve();}
 }
 const g={Image:MockImage,setTimeout,clearTimeout,console};
 g.window=g;vm.createContext(g);
 for(const p of ['24-showroom-r15i.js','24b-vehicle-reserve-26.js','04-assets.js']){
  vm.runInContext(fs.readFileSync(path.join(__dirname,'site','js',p),'utf8'),g);
 }
 await g.TTRAssets.ready;
 A(requests.length>0);
 A(!requests.some(p=>p.includes('future-vehicles')||p.includes('staged-revisions')));
 A(!g.TTRAssets.reserveModels.includes('spirito_350'));
 const offline=fs.readFileSync(path.join(__dirname,'site','r33-offline-manifest.json'),'utf8');
 A(!offline.includes('future-vehicles'));A(!offline.includes('staged-revisions'));
});
