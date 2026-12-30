'use strict';
const assert=require('node:assert/strict'),test=require('node:test');
const K=require('./site/js/01-core.js'),L=require('./site/lab-r22d/js/01-core.js');
const manifest=require('./site/lab-r22d/assets/future-vehicles/manifest.json'),draft=require('./catalogue/vehicle-proposals-draft.json');
const fields=['max','acc','turn','mass','gripFactor','stabilityFactor','impactFactor','brakeFactor'];
test('22 numbered profiles and 16 dormant land proposals have 38 distinct complete physical identities',()=>{
 const active=K.profiles.map(p=>K.ttrCalibratedProfile(p,true,true));
 assert.equal(active.length,22);
 for(const p of active)assert.deepEqual(p,L.ttrCalibratedProfile(L.profiles.find(v=>v.id===p.id),true,true));
 const hidden=manifest.vehicles.filter(v=>v.statsDomain==='land');
 assert.equal(hidden.length,16);assert.equal(manifest.vehicles.length,18);
 const shapes=[...active,...hidden.map(v=>v.physicsProposal.calibrated)].map(p=>fields.map(k=>p[k]));
 for(const p of shapes)assert(p.every(Number.isFinite));
 assert.equal(new Set(shapes.map(JSON.stringify)).size,38);
 for(const v of manifest.vehicles){
  assert.equal(v.selectable,false);assert.equal(v.enabled,false);assert.equal(v.preload,false);
  const p=draft.entries[v.reserveId||v.id].proposalPhysics;
  assert.deepEqual(v.stats,manifest.statsSchema.fields.map(k=>p.designStats[k]));
  if(v.statsDomain==='water'){assert.equal(v.physicsProposal,null);assert.equal(p.calibrated,null);}
  else {assert.equal(v.physicsProposal.runtimeProfile,false);assert.deepEqual(v.physicsProposal.calibrated,p.calibrated);}
 }
});
