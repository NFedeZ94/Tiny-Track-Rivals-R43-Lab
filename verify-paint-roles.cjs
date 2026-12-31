'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict'),test=require('node:test');
const src=path.join(__dirname,'site'),patch=src;
function code(f){return fs.readFileSync(path.join(patch,f),'utf8')}
function ctx(){let w={console};w.window=w;vm.createContext(w);vm.runInContext(code('js/06b-game-results-visuals.js'),w);return w}
function bytes(hex){return [0,2,4].map(i=>parseInt(hex.slice(i,i+2),16))}
test('20 active .bin palettes × 7 variants; exact semantic vertices only',()=>{
 const w=ctx(),api=w.TTRResultVisuals,dir=path.join(src,'assets/palco3d/auto');let variants=0,turboProtected=0;
 for(const f of fs.readdirSync(dir).filter(x=>x.endsWith('.bin')&&!['campanella.bin','cava.bin'].includes(x))){ // those two: verify-garage-r39-paints
  const id=f.slice(0,-4),p=api.paintPolicy(id),b=fs.readFileSync(path.join(dir,f)),n=b.readUInt32LE(4),orig=new Uint8Array(n*4);
  for(let i=0;i<n;i++){const j=20+i*16;orig.set(b.subarray(j+12,j+15),i*4);const g=b[j+15];orig[i*4+3]=g<3?255-g:g;}
  assert.equal(p.mesh.vertexCount,n,id);
  const originalCopy=orig.slice();assert.equal(api.tintMesh(originalCopy,'#123456',null,id),false);assert.deepEqual(originalCopy,orig);
  for(let k=1;k<=7;k++){
   const hex=api.paintColor(id+'_color'+k),copy=orig.slice();assert.equal(api.tintMesh(copy,'#123456',hex,id),true,id+':'+k);variants++;
   let changed=0,secondary=0;
   for(let i=0;i<n;i++){
    const j=i*4,old=Array.from(orig.slice(j,j+3)),key=old.map(v=>v.toString(16).padStart(2,'0')).join(''),actual=Array.from(copy.slice(j,j+3));
    assert.equal(copy[j+3],orig[j+3]);
    const coat=Object.entries(p.mesh.body).find(([,v])=>v===key);
    const dec=Object.entries(p.mesh.decal).find(([,v])=>v.rgb===key&&(!v.ranges||v.ranges.some(([a,b])=>i>=a&&i<=b)));
    const newDec=dec&&api.decalColors(id,k)?.[Number(dec[0])];
    let expected=old;
    if(orig[j+3]>200){if(p.exact){const q=p.exact.from.indexOf(key);if(q>=0)expected=bytes(p.exact['color'+k][q]);}else if(coat)expected=Array.from(api.paintBodyTargets(hex.slice(1))[['vernice','bordo','spalla'].indexOf(coat[0])]);if(newDec){expected=bytes(newDec);secondary++;}}
    assert.deepEqual(actual,expected,id+':'+k+':'+i);
    if(actual.some((x,l)=>x!==old[l]))changed++;
    if(id==='turbovan'&&(key==='0e141e'||key==='282f39')){assert.deepEqual(actual,old);turboProtected++;}
   }
   assert(changed>0,id+':'+k);
   if(api.decalColors(id,k)&&Object.keys(p.mesh.decal).length)assert(secondary>0,id+':'+k);
  }
  assert.equal(new Set(p.palette).size,7,id);
 }
 assert.equal(variants,140);assert(turboProtected>0);console.log('140 mesh variant checks, TurboVan black vertices protected',turboProtected);
});
test('8 duplicates 3D keep exact keys without 2D assets; 2D fallback retained',()=>{
 const w=ctx();w.TTRArt70={peek:()=>null,paintColor:()=>null};vm.runInContext(code('js/07a-race-grid-logic.js'),w);vm.runInContext(code('js/70-regole-3d.js'),w);
 for(const id of ['tuono','volt','enduro','hotflash','turbovan']){
  let r={mode:'online',palco3d:true,cars:Array.from({length:8},(_,id0)=>({id:id0,profile:{id,color:'#123456'}}))};
  const grid=w.TTRRaceGrid.create({getRace:()=>r});grid.assignDuplicateAccents();w.TTRRegole3D.tinte(r);
  const plan=Array.from(w.TTRRaceGrid.duplicateArtPlan(Array(8).fill(id)));
  assert.deepEqual(r.cars.map(c=>c.variantSprite||c.profile.id),plan);
  assert.deepEqual(r.cars.map(c=>c.variantAccent),plan.map(k=>w.TTRResultVisuals.paintColor(k)));
  assert.equal(new Set(r.cars.map(c=>c.variantAccent||c.profile.color)).size,8);
  r={mode:'online',palco3d:false,cars:Array.from({length:8},(_,id0)=>({id:id0,profile:{id,color:'#123456'}}))};
  grid.assignDuplicateAccents();
  assert(r.cars.every(c=>!/_color[4-7]$/.test(c.variantSprite||'')));
  assert(r.cars.slice(1).some(c=>c.variantSprite));
 }
});
