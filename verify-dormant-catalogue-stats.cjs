'use strict';
const fs=require('node:fs'),path=require('node:path'),A=require('node:assert/strict'),test=require('node:test'),vm=require('node:vm');
const base=__dirname,read=p=>fs.readFileSync(path.join(base,p),'utf8'),manifest=JSON.parse(read('site/lab-r22d/assets/future-vehicles/manifest.json')),draft=JSON.parse(read('catalogue/vehicle-proposals-draft.json')),fields=['speed','acceleration','steering','grip','impact','stability'];
test('all 18 dormant design stats match canonical catalogue proposals without runtime profile',()=>{
 A.deepEqual(manifest.statsSchema.fields,fields);A.equal(manifest.vehicles.length,18);
 for(const v of manifest.vehicles){const d=draft.entries[v.reserveId||v.id].proposalPhysics;A.deepEqual(v.stats,fields.map(k=>d.designStats[k]),v.id);A.equal(v.enabled,false,v.id);A.equal(v.selectable,false,v.id);A.equal(v.preload,false,v.id);A.equal(v.runtimeArt.ready,false,v.id);A(!v.unlock,v.id);if(v.statsDomain==='water'){A.equal(d.calibrated,null,v.id);A.equal(v.physicsProposal,null,v.id);}else A.deepEqual(v.physicsProposal.calibrated,d.calibrated,v.id);}
});
test('existing active and reserve rosters only; no dormant model becomes a selectable server/client profile',()=>{
 for(const p of ['site/js/01-core.js','site/lab-r22d/js/01-core.js','race/engine/js/01-core.js']){
  const s=read(p),list=s.match(/const profiles=\[([\s\S]*?)\];/)[1],ids=Array.from(list.matchAll(/\bid:'([^']+)'/g),x=>x[1]);const n=p.startsWith('site/')?22:20;A.equal(ids.length,n,p);A.equal(new Set(ids).size,n,p);for(const v of manifest.vehicles){A(!ids.includes(v.id),v.id);if(v.reserveId)A(!ids.includes(v.reserveId),v.reserveId);}
 }
 for(const p of ['site/index.html','site/lab-r22d/index.html','site/r33-offline-manifest.json','site/js/04-assets.js','site/lab-r22d/js/04-assets.js']){const s=read(p);for(const v of manifest.vehicles)A(!s.includes(v.model),p+' '+v.model);}
});
