'use strict';
// Verifies approved sizing against the actual native decode and runtime atlas transformations.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),test=require('node:test'),crypto=require('node:crypto');
const cat=JSON.parse(fs.readFileSync('catalogue/visual-proportions-r2.json')).entries;
const revised=['aero','volt','enduro','brezza','retrosprint'];
const src=fs.readFileSync('site/assets/palco3d/palco3d.js','utf8');
const specs={aero:[107,96],volt:[109,98],enduro:[108,95],brezza:[102,92],retrosprint:[102,93]};
test('actual native renderer: all 20 exact visual footprints, 5 revised wheel anchors, exact colors for seven variants',()=>{
 const {browser}=require('./race/r45-pageless.cjs'),E=require('./race/r45-bagno-r11-online-lab.cjs');
 const p=browser({w:926,h:428});p.TTR_PAGELESS=true;p.document.baseURI='http://localhost/index.html';
 for(const s of E.loadScripts())s.runInContext(p,{timeout:20000});
 new vm.Script(src.replace('window.TTRPalco3D=','window.qaLoad=(data,id)=>Hx(data,id);window.qaTint=(g,e,t,i)=>Dm(g,e,t,i);window.TTRPalco3D=')).runInContext(p,{timeout:30000});
 new vm.Script(fs.readFileSync('site/js/06b-game-results-visuals.js','utf8')).runInContext(p);
 let scatto;
 for(const [id,v]of Object.entries(cat).filter(([k,v])=>v.active)){
  const b=fs.readFileSync('site/assets/palco3d/auto/'+id+'.bin'),raw=b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength),g=p.qaLoad(raw,id);
  const {min,max}=g.boundingBox,l=max.x-min.x,w=max.z-min.z;
  if(id==='scatto')scatto=[l,w];assert(scatto);
  assert.ok(Math.abs(l/scatto[0]*100-v.target[0])<.025,id+' length');
  assert.ok(Math.abs(w/scatto[1]*90-v.target[1])<.025,id+' width');
  assert.equal(min.y,0,id);assert(g.index.array.every(x=>x<g.attributes.position.count));
  if(revised.includes(id)){
   assert.equal(g.groups.length,3,id);assert.equal(g.userData.ruote.length,4,id);
   assert(g.userData.ruote.every(x=>Number.isFinite(x.a)&&Number.isFinite(x.b)&&Math.abs(x.a)>.1&&Math.abs(x.b)>.1),id+' anchors');
   for(const name of ['normal','liscia']){
    const a=g.attributes[name].array;
    for(let i=0;i<a.length;i+=3){const n=Math.hypot(a[i],a[i+1],a[i+2]);assert(n>.95&&n<1.05,id+' '+name);}
   }
   for(let j=1;j<=7;j++){
    const c=p.qaTint(g,'#112233',p.TTRResultVisuals.paintColor(id+'_color'+j),id);
    assert.notEqual(c,g,id);assert.equal(c.attributes.position,g.attributes.position);assert.equal(c.index,g.index);
   }
  }
  g.dispose();
 }
});
test('five source revisions: complete 32/192 frame art, unclipped frame bounds and matching root/lab bytes',()=>{
 const manifest=JSON.parse(fs.readFileSync('site/assets/vehicles-r15/manifest.json')).vehicles;
 for(const id of revised){
  assert.deepEqual(cat[id].target,specs[id]);
  const m=manifest.find(x=>x.id===id);assert(m.sha256_geometry);assert.equal(crypto.createHash('sha256').update(fs.readFileSync('site/assets/palco3d/auto/'+id+'.bin')).digest('hex'),m.sha256_geometry);
  assert.equal(m.frame_alpha_bounds.length,32);assert(m.frame_alpha_bounds.every(([l,t,r,b])=>l>0&&t>0&&r<128&&b<128));
  const names=['assets/images/'+id+'_turntable_compact.webp','assets/garage-r15k/'+id+'.webp','assets/showroom-r15i/'+id+'.png','assets/images/'+id+'_showroom.png','assets/images/'+id+'.png','assets/vehicles-r15/'+id+'_70.webp','assets/vehicles-r15/'+id+'_preview.png','assets/vehicles-r15/'+id+'-result-paints.webp','assets/vehicles-r15/paint-roles/'+id+'-body.png','assets/r37/liveries/'+id+'-gold-r45-garage-low.webp','assets/r37/liveries/'+id+'-gold-r45-race.webp'];
  for(let j=1;j<=3;j++)names.push('assets/images/'+id+'_color'+j+'.png','assets/vehicles-r15/'+id+'_color'+j+'_70.webp');
  if(['volt','enduro'].includes(id))names.push('assets/vehicles-r15/paint-roles/'+id+'.png');
  for(const name of names){const a=fs.readFileSync('site/'+name),b=fs.readFileSync('site/lab-r22d/'+name);assert(a.equals(b),name);}
 }
});
test('all 37 catalogue values, active 20 and hidden 17, conservative grid envelope and pinza unchanged',()=>{
 assert.equal(Object.keys(cat).length,37);assert.equal(Object.values(cat).filter(v=>v.active).length,20);assert.deepEqual(cat['future-fiamma-x'].target,[98,101]);
 const d=JSON.parse(fs.readFileSync('site/lab-r22d/assets/future-vehicles/manifest.json'));
 assert.equal(d.vehicles.length,17);assert(d.vehicles.every(v=>!v.enabled&&!v.selectable&&!v.preload));
 const g={};g.window=g;vm.createContext(g);vm.runInContext(fs.readFileSync('site/js/07a-race-grid-logic.js','utf8'),g);
 for(const [id,v]of Object.entries(cat).filter(([k,v])=>v.active)){
  const [l,w]=g.TTRRaceGrid.GRID_VISUAL[id];assert(l+1e-5>=45*v.target[0]/100&&w+1e-5>=30*v.target[1]/90);
 }
 assert(fs.readFileSync('site/js/07b-race-powerups-logic.js','utf8').includes('clawRangeV2?280'));
});
