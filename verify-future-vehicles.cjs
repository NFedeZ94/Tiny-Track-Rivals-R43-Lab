'use strict';
// Run explicitly with node --test verify-future-vehicles.cjs.
// No downloads, no game accounts, no production services.
const test=require('node:test');
const fs=require('node:fs');
const vm=require('node:vm');
const assert=require('node:assert/strict');
const crypto=require('node:crypto');
const path=require('node:path');
const root=__dirname;
const catalogue='lab-r22d/assets/future-vehicles/manifest.json';
const site=path.join(root,'site');
const dir=path.dirname(path.join(site,catalogue));
const manifest=JSON.parse(fs.readFileSync(path.join(site,catalogue),'utf8'));

test('future catalogue: disabled source models, valid GLBs and exact digests',()=>{
  assert.equal(manifest.activeRosterUnchanged,true);
  const known=['future-mini-rally','future-atv-trike','future-rasante','future-cuneo-r',
    'future-fiamma-x','future-cava-max','future-campanella','future-azzurra-neo',
    'future-furgosole','future-squalo-gt','future-vortice-hx',
    'future-ellisse16','future-arco40','future-tascorri','future-vampa-vx','future-guscio63','future-doppio-rosso','future-coda-rs'];
  const ids=new Set(manifest.vehicles.map(v=>v.id));
  assert.equal(ids.size,manifest.vehicles.length);
  for(const id of known)assert(ids.has(id),id);
  assert.equal(ids.size,18);
  assert.equal(manifest.vehicles.filter(v=>v.reserveId).length,6);
  assert.equal(new Set(manifest.vehicles.map(v=>v.model)).size,manifest.vehicles.length);
  for(const v of manifest.vehicles){
    assert.equal(v.enabled,false,v.id);assert.equal(v.selectable,false,v.id);
    assert.equal(v.preload,false,v.id);
    assert.equal(Object.hasOwn(v,'unlock'),false,v.id);
    assert.equal(v.stats.length,6,v.id);assert(v.stats.every(x=>Number.isInteger(x)&&x>=1&&x<=10),v.id);
    assert(v.statsStatus.endsWith('_not_active'),v.id);
    if(v.statsDomain==='land'){assert.equal(v.physicsProposal.runtimeProfile,false,v.id);assert.equal(v.physicsProposal.requiresPlaytest,true,v.id);assert(Object.values(v.physicsProposal.calibrated).every(Number.isFinite),v.id);assert(v.physicsProposal.calibrated.max<336,v.id);}else{assert.equal(v.statsDomain,'water',v.id);assert.equal(v.physicsProposal,null,v.id);}
    const b=fs.readFileSync(path.join(dir,v.model));
    assert.equal(b.toString('ascii',0,4),'glTF');assert.equal(b.readUInt32LE(4),2);
    assert.equal(b.readUInt32LE(8),b.length);
    assert.equal(b.toString('ascii',16,20),'JSON');
    const g=JSON.parse(b.toString('utf8',20,20+b.readUInt32LE(12)));
    assert.equal(g.asset.version,'2.0');assert(g.meshes.length>0);
    if(v.assetStatus==='source-only'||v.assetStatus==='source-and-approved-raster'){
      assert.equal(v.runtimeArt.outline,'B');
      assert.equal(v.runtimeArt.ready,false);
      assert(g.buffers.every(x=>!x.uri||x.uri.startsWith('data:')));
      assert((g.images||[]).every(x=>!x.uri||x.uri.startsWith('data:')));
    }
    assert.equal(crypto.createHash('sha256').update(b).digest('hex'),manifest.sha256[v.model]);
  }
  for(const [f,h] of Object.entries(manifest.sha256)){
    assert.equal(crypto.createHash('sha256').update(fs.readFileSync(path.join(dir,f))).digest('hex'),h,f);
  }
  const fiamma=manifest.vehicles.filter(v=>v.id==='future-fiamma-x');
  assert.equal(fiamma.length,1);
  assert.equal(fiamma[0].displayName,'Fiamma X');
  assert.equal(fiamma[0].revision,'Fiamma 03 R1');
  assert.equal(fiamma[0].model,'approved/fiamma03-r1.glb');
  assert.equal(fiamma[0].approval,'selected-source');
  assert.equal(manifest.sha256[fiamma[0].model],'5679d6003d60f30522dce0ee244b11a988eed9a28576384e6aa98664091e2685');
  assert.equal(Object.hasOwn(manifest.sha256,'approved/fiamma-x-r9.glb'),false);
  assert.equal(fs.existsSync(path.join(dir,'approved/fiamma-x-r9.glb')),false);
  const rasante=manifest.vehicles.filter(v=>v.reserveId==='rossa');
  assert.equal(rasante.length,1);assert.equal(rasante[0].revision,'R13 · Ametista');
  assert.equal(rasante[0].model,'approved/rossa-r13.glb');
  assert.equal(manifest.sha256[rasante[0].model],'fd7630404c3038724588e246d5e890e4f0545e2f51a77cfdb29c61d41b2c4198');
  assert.deepEqual(rasante[0].visualProportions,{scattoLength:100,scattoWidth:90,length:98,width:99});
  assert.equal(fs.existsSync(path.join(dir,'approved/rossa-r12.glb')),false);
  const furgosole=manifest.vehicles.find(v=>v.id==='future-furgosole'),bus=manifest.vehicles.find(v=>v.id==='future-doppio-rosso');
  assert.equal(furgosole.model,'approved/furgosole-r3.glb');assert.equal(furgosole.revision,'R3 · Samba 21 vetri');assert.equal(manifest.sha256[furgosole.model],'4002524d1992ccef5a233f25918e67dc74c7d14c4d80a7cf93b226cf013ab8d6');
  assert.equal(furgosole.historicalSourceModel,'approved/furgosole-senza-tavola.glb');assert.deepEqual(furgosole.stats,[5,6,6,7,7,9]);
  assert.equal(bus.model,'approved/doppio-rosso-r7.glb');assert.equal(bus.revision,'R7');assert.equal(manifest.sha256[bus.model],'6a046a13852371dce243aa654a2647ae5ba714eba6581381f811162453448efd');assert.deepEqual(bus.stats,[4,5,3,6,10,6]);
  const nautical=manifest.vehicles.filter(v=>v.domain==='water');
  assert.equal(nautical.length,2);
  assert.deepEqual(nautical.map(v=>v.vehicleType).sort(),['hovercraft','speedboat']);
  for(const v of nautical){
    assert.equal(v.approval,'candidate-source',v.id);
    assert(v.model.startsWith('candidates/'),v.id);
    assert.equal(v.runtimeArt.ready,false,v.id);
  }
  for(const id of ['future-ellisse16','future-arco40','future-cuneo-r','future-coda-rs']){
    const v=manifest.vehicles.find(x=>x.id===id);
    assert.equal(v.scaleReviewPending,false,id);
    assert.equal(v.runtimeArt.ready,false,id);
    assert.equal(v.domain,'land',id);
    assert(v.model.startsWith('approved/'),id);assert.equal(v.runtimeArt.rasterReady,true,id);assert.equal(v.runtimeArt.nativeMeshReady,false,id);
  }
});

test('actual boot asset loader skips the catalogue and retains 22 numbered + 6 reserve IDs',async()=>{
  const requests=[];
  class MockImage{
    constructor(){this.naturalWidth=1;this.naturalHeight=1;}
    set src(value){requests.push(value);queueMicrotask(()=>this.onload?.());}
    decode(){return Promise.resolve();}
  }
  const g={Image:MockImage,setTimeout,clearTimeout,console};
  g.window=g;vm.createContext(g);
  for(const p of ['24-showroom-r15i.js','24b-vehicle-reserve-26.js','04-assets.js']){
    vm.runInContext(fs.readFileSync(path.join(site,'js',p),'utf8'),g);
  }
  await g.TTRAssets.ready;
  assert.equal(g.TTRAssets.showroomStats().total,22);
  assert.deepEqual(Array.from(g.TTRAssets.reserveModels),['bottone','rovente','bolla','trike3','scheggia','rossa']);
  assert.equal(g.TTRVehicleReserve26.sourceCatalogue,catalogue);
  assert.equal(requests.some(p=>p.includes('future-vehicles')),false);
  assert(requests.length>0);
  const cache=path.join(site,'r33-offline-manifest.json');
  if(fs.existsSync(cache)){
    assert.equal(fs.readFileSync(cache,'utf8').includes('future-vehicles'),false);
  }
});
