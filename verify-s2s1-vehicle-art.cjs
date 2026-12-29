'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),test=require('node:test');
const {performance}=require('node:perf_hooks'),cp=require('node:child_process'),crypto=require('node:crypto');
const path=require('node:path');
const src=fs.readFileSync('site/assets/palco3d/palco3d.js','utf8');
const specs={tuono:{sha:'396037962dc5ce2549e81cf602250d993facf0a27b408d7b7e33c2f76a96fba7',verts:28119,tris:41678,groups:3,l:8190/8192*1.09,w:5432/8192*93/90,h:.4697265625},turbovan:{sha:'3a2267f854653b39da67f9202a9dfa9efe079a91b4ff8197ed17444cf40462d8',verts:10283,tris:18552,groups:3,l:8190/8192*1.12,w:5432/8192*97/90,h:.613525390625}};
function b(name){return fs.readFileSync('site/assets/palco3d/auto/'+name+'.bin');}
const raw=x=>x.buffer.slice(x.byteOffset,x.byteOffset+x.byteLength);
function setup(){
 const {browser}=require('./race/r45-pageless.cjs');
 const E=require('./race/r45-bagno-r11-online-lab.cjs');
 const p=browser({w:926,h:428});p.TTR_PAGELESS=true;p.document.baseURI='http://localhost/index.html';
 for(const s of E.loadScripts())s.runInContext(p,{timeout:20000});
 let script=src.replace('window.TTRPalco3D=','window.s2s1Load=(data,id)=>Hx(data,id);window.s2s1Tint=(g,e,t,i)=>Dm(g,e,t,i);window.TTRPalco3D=');
 new vm.Script(script).runInContext(p,{timeout:30000});
 // Current actual paint policy, not historical frozen result module.
 new vm.Script(fs.readFileSync('site/js/06b-game-results-visuals.js','utf8')).runInContext(p);
 return p;
}
test('two revised native cars decode exact approved footprint, complete wheel anchors, normals, 7 paint variants and immutable geometry',()=>{
 const p=setup(),stats={};
 for(const [id,s] of Object.entries(specs)){
  const file=b(id),buf=raw(file),d=new DataView(buf);
  assert.equal(d.getUint32(0),0x54545233);assert.equal(d.getUint32(4,true),s.verts);
  assert.equal((d.getUint32(8,true)+d.getUint32(12,true)+d.getUint32(16,true))/3,s.tris);
  const t0=performance.now(),g=p.s2s1Load(buf,id),decodeMs=performance.now()-t0;
  const {min,max}=g.boundingBox;
  assert.ok(Math.abs((max.x-min.x)-s.l)<.0002);
  assert.ok(Math.abs((max.z-min.z)-s.w)<.0002);
  assert.ok(Math.abs(max.y-s.h)<.0002);assert.equal(min.y,0);
  assert.equal(g.groups.length,s.groups);assert.equal(g.index.count,s.tris*3);
  assert.equal(g.userData.ruote.length,4);assert(g.userData.ruote.every(t=>Number.isFinite(t.a)&&Number.isFinite(t.b)&&Math.abs(t.a)>.1&&Math.abs(t.b)>.1));
  assert.equal(g.attributes.position.count,s.verts);
  for(const name of ['normal','liscia']){
   const x=g.attributes[name].array;
   for(let i=0;i<x.length;i+=3){const v=Math.hypot(x[i],x[i+1],x[i+2]);assert(Number.isFinite(v)&&v>.95&&v<1.05,id+':'+name+':'+i+':'+v);}
  }
  const times=[];
  for(let n=0;n<10;n++){const t=performance.now(),x=p.s2s1Load(buf,id);times.push(performance.now()-t);x.dispose();}
  const tinted=[];
  for(let i=1;i<=7;i++){const color=p.TTRResultVisuals.paintColor(id+'_color'+i),out=p.s2s1Tint(g,'#112233',color,id);
   assert.notEqual(out,g);assert.equal(out.attributes.position,g.attributes.position);assert.equal(out.index,g.index);tinted.push(out.attributes.color.array.byteLength);
  }
  const attrBytes=Object.values(g.attributes).reduce((a,v)=>a+v.array.byteLength,0),indices=g.index.array.byteLength;
  const median=times.sort((a,b)=>a-b)[5];
  stats[id]={vertices:s.verts,triangles:s.tris,body8:s.tris*8,bodyAndOutline8:s.tris*16,draws8:8*(s.groups+2),packedBytes:file.length,geometryAttributeBytes:attrBytes,indexBytes:indices,paintVariantExtraBytes:tinted.reduce((a,b)=>a+b,0),firstDecodeMs:+decodeMs.toFixed(2),medianWarmDecodeMs:+median.toFixed(2),anchors:g.userData.ruote};
 }
 console.log('S2/S1 local Node decode metrics (not mobile fps)',JSON.stringify(stats));
});
function sizes(f){const b=fs.readFileSync(f);if(f.endsWith('.png'))return [b.readUInt32BE(16),b.readUInt32BE(20)];if(f.endsWith('.webp')){
 assert.equal(b.toString('ascii',0,4),'RIFF');assert.equal(b.toString('ascii',8,12),'WEBP');let o=12;
 while(o+8<b.length){
 const tag=b.toString('ascii',o,o+4),size=b.readUInt32LE(o+4);
 if(tag==='VP8X')return [1+b.readUIntLE(o+12,3),1+b.readUIntLE(o+15,3)];
 if(tag==='VP8L'){assert.equal(b[o+8],0x2f);const x=b.readUInt32LE(o+9);return [1+(x&0x3fff),1+((x>>>14)&0x3fff)];}
 if(tag==='VP8 '){return [b.readUInt16LE(o+14)&0x3fff,b.readUInt16LE(o+16)&0x3fff];}
 o+=8+size+(size&1);
 }
 }assert.fail(f);}
for(const id of Object.keys(specs)){
 test(id+' exact asset coverage dimensions, root/lab bytes, optional variant result projection',()=>{
  const files={
    ['assets/images/'+id+'_turntable_compact.webp']:[2304,2304],
    ['assets/garage-r15k/'+id+'.webp']:[960,960],
    ['assets/showroom-r15i/'+id+'.png']:[480,260],
    ['assets/images/'+id+'_showroom.png']:[192,144],
    ['assets/images/'+id+'.png']:[512,512],
    ['assets/vehicles-r15/'+id+'_preview.png']:[128,128],
    ['assets/vehicles-r15/'+id+'_70.webp']:[1024,512],
    ['assets/r37/liveries/'+id+'-gold-r45-garage-low.webp']:[960,960],
    ['assets/r37/liveries/'+id+'-gold-r45-race.webp']:[1024,512]};
  for(let i=1;i<=3;i++){files['assets/images/'+id+'_color'+i+'.png']=[512,512];files['assets/vehicles-r15/'+id+'_color'+i+'_70.webp']=[1024,512];}
  if(id==='tuono'){files['assets/r17/tuono-turn.webp']=[2688,2016];files['assets/r17/tuono-fallback.png']=[384,288];files['assets/r37/liveries/tuono-sunset-garage.webp']=[960,960];files['assets/r37/liveries/tuono-sunset-race.webp']=[1024,512];}
  for(const [file,wh] of Object.entries(files)){const a='site/'+file,z='site/lab-r22d/'+file;assert.deepEqual(sizes(a),wh,file);assert.deepEqual(sizes(z),wh,z);assert.equal(crypto.createHash('sha256').update(fs.readFileSync(a)).digest('hex'),crypto.createHash('sha256').update(fs.readFileSync(z)).digest('hex'),file);}
  assert.deepEqual(sizes('site/assets/vehicles-r15/paint-roles/'+id+'-body.png'),[1024,512]);
  if(id==='tuono')assert.deepEqual(sizes('site/assets/vehicles-r15/paint-roles/tuono.png'),[1024,512]);
  assert.deepEqual(sizes('site/assets/vehicles-r15/'+id+'-result-paints.webp'),[768,288]);
  const m=JSON.parse(fs.readFileSync('site/assets/vehicles-r15/manifest.json')).vehicles.find(x=>x.id===id);assert.equal(m.sha256_glb,specs[id].sha);assert.equal(m.frame_alpha_bounds.length,32);assert(m.frame_alpha_bounds.every(([l,t,r,b])=>l>0&&t>0&&r<128&&b<128));
  // lazy, bounded load in current mode and 3D preparation; no eager names registration.
  for(const root of ['site','site/lab-r22d']){
   const a=fs.readFileSync(root+'/js/04-assets.js','utf8'),l=fs.readFileSync(root+'/js/06-game-legacy.js','utf8'),r=fs.readFileSync(root+'/js/06b-game-results-visuals.js','utf8');
   assert(a.includes("inlineAssets[id+'_resultPaints']"));assert(!a.includes("names.push(id+'_resultPaints')"));
   assert(l.includes('void window.TTRAssets.prepareResultPaints?.(models)'));
   assert(r.includes('exact.naturalWidth===768&&exact.naturalHeight===288'));assert(r.includes("sample.width=192;sample.height=144"));
  }
 });
}
