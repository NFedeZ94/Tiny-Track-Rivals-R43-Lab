'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict'),test=require('node:test'),crypto=require('node:crypto');
const root=__dirname, site=path.join(root,'site'),read=(f)=>fs.readFileSync(path.join(site,f),'utf8'),data=JSON.parse(fs.readFileSync(path.join(root,'catalogue/visual-proportions-r2.json')));
const entries=data.entries, active=Object.entries(entries).filter(([,v])=>v.active);
const nearly=(a,b,tol,msg)=>assert(Math.abs(a-b)<tol,msg+': '+a+' vs '+b);
test('real 2D race sizing/atlas metadata and draw transform, both clients, all active cars',async()=>{
 for(const prefix of ['', 'lab-r22d/']){
  class MockImage{constructor(){this.naturalWidth=1024;this.naturalHeight=512;}set src(v){queueMicrotask(()=>this.onload?.());}decode(){return Promise.resolve()}}
  const g={Image:MockImage,setTimeout,clearTimeout,console};g.window=g;vm.createContext(g);
  for(const name of ['25-r15m14-sizing.js','23-vehicle-art-70.js'])vm.runInContext(read(prefix+'js/'+name),g);
  const api=g.TTRArt70,base=api.meta.scatto;
  for(const [id,v] of active){
   const f=g.TTRSizing.factors(id),m=api.meta[id];nearly(m.length*f[0]/base.length*100,v.target[0],.0001,id+' length');nearly(m.width*f[1]/base.width*90,v.target[1],.0001,id+' width');
   await api.load(id);
   for(const a of [0,Math.PI/4,Math.PI/2,Math.PI]){
    let applied=null,draws=0;const ctx={save(){},restore(){},scale(){},rotate(){},transform(...m){applied=m;},drawImage(){draws++;}};
    assert(api.raceBody(ctx,{profile:{id},physicsModern:true},a));assert.equal(draws,1);
    const mat=applied||[1,0,0,1,0,0],x=Math.cos(a),y=Math.sin(a);
    nearly(Math.hypot(mat[0]*x+mat[2]*y,mat[1]*x+mat[3]*y),f[0],1e-8,id+' rotated L');
    nearly(Math.hypot(-mat[0]*y+mat[2]*x,-mat[1]*y+mat[3]*x),f[1],1e-8,id+' rotated W');
   }
  }
 }
});
test('actual renderer decode transformation matches physical source bounds; Y unchanged, normals finite',()=>{
 const s=read('assets/palco3d/palco3d.js'), start=s.indexOf('const TTRVisualScale3D='),end=s.indexOf('function Hx(',start);assert(start>=0&&end>start);
 const g={};vm.createContext(g);vm.runInContext(s.slice(start,end)+';this.align=TTRAlignVisualMesh;',g);
 function bounds(id){
  const b=fs.readFileSync(path.join(site,'assets/palco3d/auto',id+'.bin')),n=b.readUInt32LE(4),p=new Float32Array(n*3),norm=new Float32Array(n*3),smooth=new Float32Array(n*3);
  for(let i=0;i<n;i++)for(let j=0;j<3;j++){const pos=20+i*16;p[i*3+j]=b.readInt16LE(pos+j*2)/8192;norm[i*3+j]=b.readInt8(pos+6+j)/127;smooth[i*3+j]=b.readInt8(pos+9+j)/127;}
  const old=p.slice();g.align(id,p,norm,smooth);let min=[Infinity,Infinity,Infinity],max=[-Infinity,-Infinity,-Infinity];
  for(let i=0;i<n;i++){assert.equal(p[i*3+1],old[i*3+1]);for(let j=0;j<3;j++){const q=p[i*3+j];assert(Number.isFinite(q)&&Number.isFinite(norm[i*3+j])&&Number.isFinite(smooth[i*3+j]));min[j]=Math.min(min[j],q);max[j]=Math.max(max[j],q);}}
  return max.map((v,j)=>v-min[j]);
 }
 const ref=bounds('scatto');
 for(const [id,v] of active){const b=bounds(id);nearly(b[0]/ref[0]*100,v.target[0],.02,id+' 3D length');nearly(b[2]/ref[2]*90,v.target[1],.02,id+' 3D width');}
});
test('37 targets, 17 dormant sources, offline manifest exact and excludes dormant sources',()=>{
 assert.equal(Object.keys(entries).length,37);assert.equal(active.length,20);
 const manifest=JSON.parse(read('lab-r22d/assets/future-vehicles/manifest.json'));assert.equal(manifest.vehicles.length,17);
 const map={ 'future-tascorri':'bottone','future-vampa-vx':'rovente','future-guscio63':'bolla','future-mini-rally':'scheggia','future-atv-trike':'trike3','future-rasante':'rossa'};
 for(const v of manifest.vehicles){const e=entries[map[v.id]||v.id];assert(e);assert.equal(v.enabled,false);assert.equal(v.selectable,false);assert.equal(v.preload,false);assert.deepEqual([v.visualProportions.length,v.visualProportions.width],e.target);}
 const m=JSON.parse(read('r33-offline-manifest.json'));assert.equal(m.files.length,847);let bytes=0;
 for(const f of m.files){assert(!f.path.includes('future-vehicles'));const b=fs.readFileSync(path.join(site,f.path));assert.equal(b.length,f.size,f.path);assert.equal(crypto.createHash('sha256').update(b).digest('hex'),f.sha256,f.path);bytes+=b.length;}
 assert.equal(bytes,m.bytes);assert(read('sw-r33.js').includes(m.build));
 assert.deepEqual(entries.roccia.target,[120,100]);assert.deepEqual(entries.martello.target,[123,99]);assert.deepEqual(entries.bolla.target,[102,84]);assert.deepEqual(entries.scheggia.target,[95,83]);assert.deepEqual(entries.behemoth.target,[140,144]);assert.deepEqual(entries["future-fiamma-x"].target,[102,105]);assert.deepEqual(entries["future-campanella"].target,[150,95]);assert.deepEqual(entries["future-cava-max"].target,[136,134]);
});
