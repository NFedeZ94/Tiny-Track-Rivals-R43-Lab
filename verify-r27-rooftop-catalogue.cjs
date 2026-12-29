'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const crypto=require('node:crypto');
const {test}=require('node:test');
const {spawnSync}=require('node:child_process');
const root=process.env.TTR_R27_BASE_ROOT||__dirname;
const catalogue=path.join(__dirname,'site/lab-r22d/assets/future-tracks');
const manifest=JSON.parse(fs.readFileSync(path.join(catalogue,'manifest.json')));
const rooftop=manifest.tracks[0];
const source=path.join(catalogue,rooftop.sourceRoot);
const sha=b=>crypto.createHash('sha256').update(b).digest('hex');
const original={
 'CONSEGNA.md':'6ef0d83e66ec7837613100d7f0d3a813de0b8ed822468aab2123b25e916484cf',
 'circuiti/rooftop-rush/arte.js':'b5ee453fff145cf55ee1be734241973769b5d9a179d99cf11764912c05af1eea',
 'circuiti/rooftop-rush/circuito.js':'3b3b92a3f662e318aa14a500f97ae0b89eed8b4793b7bf2d15ee3f6a10100639',
 'circuiti/rooftop-rush/gara.js':'60e5acc151d9b1058e8985ce28cac09d751c9c25ad5798decdcdb50b150ffd2c',
 'circuiti/rooftop-rush/mondo.js':'1ed73e922cab44b1743588d8a406ba7dfcfc1b9535d9d483e15b4c8d7771d113',
 'circuiti/rooftop-rush/pista.js':'39417456703148629d889c391933a898a4b2e052c28107d213d798cc53a36676',
 'circuiti/rooftop-rush/regole.js':'4eeedeeba2f1d56ec3e12784296f5ce84c602349013ad6622646883a51112cbf',
 'circuiti/rooftop-rush/scena.js':'9c26786ab1382fb708f7e8fab51630122782132820b24ee3695ff8fa1617d0b0',
 'circuiti/rooftop-rush/scheda.json':'fdaecc1eb1cc39e69e520162192bcdadde3d4fb1416d6461ddde9b6e7da708dd'
};
function walk(dir,base=dir) {
 return fs.readdirSync(dir,{withFileTypes:true}).flatMap(e=>{
  const p=path.join(dir,e.name); return e.isDirectory()?walk(p,base):[path.relative(base,p).replaceAll(path.sep,'/')];
 });
}
test('exact approved V2 source, no bundled demo/archive or rewritten assets',()=>{
 assert.equal(manifest.schema,1);
 assert.equal(manifest.tracks.length,1);
 assert.equal(rooftop.id,'rooftop-rush');
 assert.equal(rooftop.legendsId,'rooftop_rush');
 assert.equal(rooftop.revision,'V2');
 assert.equal(rooftop.source.archiveSha256,'ffe41a694515730058b569d27ad1e5e580d28f538b05614059ea4ec9f8ebee68');
 assert.equal(rooftop.source.standaloneSha256,'e42838c046820da60350ede56e6e98439ceceef2ee636f848502be9fe47c6011');
 assert.deepEqual(walk(source).sort(),Object.keys(original).sort());
 assert.deepEqual(Object.keys(rooftop.source.files).sort(),Object.keys(original).sort());
 let total=0;
 for(const [rel,checksum] of Object.entries(original)){
  const b=fs.readFileSync(path.join(source,rel));
  total+=b.length;
  assert.equal(sha(b),checksum,rel);
  assert.deepEqual(rooftop.source.files[rel],{bytes:b.length,sha256:checksum});
 }
 assert.equal(total,76644);
 assert.ok(fs.existsSync(path.join(catalogue,rooftop.entry)));
 assert.ok(fs.existsSync(path.join(catalogue,rooftop.deliveryNotes)));
});
test('seven source ESM modules parse; external original kit is not bundled or claimed ready',()=>{
 assert.equal(rooftop.dependencies.length,4);
 assert.equal(rooftop.runtimeReady,false);
 assert.equal(rooftop.integrated,false);
 for(const rel of Object.keys(original).filter(p=>p.endsWith('.js'))) {
  const result=spawnSync(process.execPath,['--input-type=module','--check'],{input:fs.readFileSync(path.join(source,rel)),encoding:'utf8'});
  assert.equal(result.status,0,`${rel}: ${result.stderr}`);
 }
 const metadata=JSON.parse(fs.readFileSync(path.join(source,'circuiti/rooftop-rush/scheda.json')));
 assert.match(metadata.titolo,/Rooftop Rush.*V2/);
});
test('dormancy: existing Legends flags unchanged in all three builds; none of 12 active selection stills replaced',()=>{
 assert.equal(manifest.activeTrackCatalogueUnchanged,true);
 for(const key of ['enabled','selectable','preload','visibleInBaseCareer','visibleInBaseOnline','integrated','runtimeReady']) assert.equal(rooftop[key],false,key);
 for(const dir of ['site/js','site/lab-r22d/js','site/lab-online/js']){
  const sandbox={window:{}};
  vm.runInNewContext(fs.readFileSync(path.join(root,dir,'10-legends-hidden.js'),'utf8'),sandbox);
  const registry=sandbox.window.TTRLegends;
  assert.equal(registry.releaseState,'hidden_not_released');
  for(const key of ['visibleInBaseGarage','visibleInBaseCareer','visibleInBaseOnline']) assert.equal(registry[key],false);
  assert.equal(registry.tracks.find(t=>t.id===rooftop.legendsId)?.implemented,false);
 }
 const stills=fs.readFileSync(path.join(root,'site/js/r24-track-stills.js'),'utf8');
 const ids=stills.match(/const ids=new Set\(\[([^\]]+)\]\)/)?.[1].match(/'[^']+'/g).map(s=>s.slice(1,-1));
 assert.deepEqual(ids,['colazione-turbo','box-di-biliardo','desk-drift','bagno-sprint','garage-grid','giardino-mini-gp','market-rush','sofa-loop','playroom-panic','laundry-slide','terrazza-veloce','lab-finale']);
 for(const rel of ['site/r33-offline-manifest.json','site/sw-r33.js','site/js/r24-track-stills.js','race/r45-license-rules.cjs']){
  const s=fs.readFileSync(path.join(root,rel),'utf8');
  assert.doesNotMatch(s,/future-tracks|rooftop-rush|rooftop_rush/,rel);
 }
});
