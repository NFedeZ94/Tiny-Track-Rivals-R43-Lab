'use strict';
const A=require('node:assert/strict'),test=require('node:test'),fs=require('node:fs'),vm=require('node:vm');
const E=require('./race/r45-bagno-r11-online-lab.cjs'),{browser}=require('./race/r45-pageless.cjs');
const pg=browser({w:926,h:428});pg.TTR_PAGELESS=true;pg.document.baseURI='http://localhost/index.html';for(const s of E.loadScripts())s.runInContext(pg,{timeout:20000});
const src=fs.readFileSync('site/assets/palco3d/palco3d.js','utf8'),anchor='window.TTRPalco3D=';
A(src.includes(anchor));const code=src.replace(anchor,`window.r24CurbProof=(track,bytes)=>{
 const a=hgReadGLB(bytes);a.track=track;a.drops=new Set();a.matrices=hgWorldMatrices(a);a.textures=(a.doc.textures||[]).map(()=>({width:8,height:8}));a.reg=hgRegister(track,a);hgAsset=a;hgStats[track]={};
 const native=window.TTRExtraPilot.curbs(track),before=JSON.stringify(native),original=track==='laundry-slide'?hgR24LaundryOriginal(a,new Pe().makeScale(1,1,a.reg.sign),new Map(),new Map()):null,art=original?null:hgR24CurbArt(track,a);
 const sourceTri=a.doc.nodes.filter(n=>n.mesh!==undefined&&hgCurbSourcePattern(track).test(n.name||'')).reduce((t,n)=>t+a.doc.meshes[n.mesh].primitives.reduce((t,p)=>t+(a.doc.accessors[p.indices]?.count??a.doc.accessors[p.attributes.POSITION].count)/3,0),0);
 const S=new eo,h={S,mat:{opaco:new we({vertexColors:true})},metti(geo,mat){const m=new xe(geo,mat);S.add(m);return m;}};hgBuild(h,track);
 const meshes=S.children.filter(x=>x.name===(original?'R24 retained original laundry clips':'R24 fixed low theme curbs'));
 return {sameAnchors:before===JSON.stringify(native),count:native.length,sourceTri,triangles:original?original.triangles:art.triangles,raised:art?.raisedCount,rows:art?.rows,original:original?{counts:original.counts,keptTriangles:original.keptTriangles,gapTriangles:original.gapTriangles}:null,meshCount:meshes.length,gaps:window.TTRExtraPilot.spacingRemoved(track),optionalMeshes:S.children.filter(x=>x.name==='R24 optional straight kerbs').length,stats:hgStats[track]};
 };${anchor}`);new vm.Script(code).runInContext(pg,{timeout:30000});
const tracks={'market-rush':'market-rush-night-r6.glb','sofa-loop':'sofa-loop-night-r23.glb','playroom-panic':'playroom-panic-night-r8.glb','laundry-slide':'laundry-slide-night-r17b.glb','terrazza-veloce':'terrazza-veloce-night-r10.glb','lab-finale':'lab-finale-night-r5-curb-r10.glb'};
for(const [id,file] of Object.entries(tracks))test(id+' preserves original fixed anchors and uses raised physical-looking sparse theme modules in one render batch',()=>{
 const buf=fs.readFileSync('site/assets/palco3d/scenes/'+file),p=pg.r24CurbProof(id,buf.buffer.slice(buf.byteOffset,buf.byteOffset+buf.byteLength));
 A(p.sameAnchors);
 if(id==='laundry-slide'){
  A(p.original);A.equal(p.original.counts.length,p.count);A(p.original.counts.every(n=>n>0));A.equal(p.triangles,p.sourceTri);A.equal(p.original.keptTriangles+p.original.gapTriangles,p.sourceTri);A.equal(p.original.gapTriangles,Array.from(p.gaps).reduce((n,i)=>n+p.original.counts[i],0));A.equal(p.meshCount,1);A.equal(p.optionalMeshes,1);A.equal(p.stats.r24Curbs.spacingGaps,p.gaps.length);A.equal(p.stats.r24Curbs.originalGeometry,true);A(p.original.keptTriangles<p.sourceTri);console.log(id,JSON.stringify({anchors:p.count,gaps:p.gaps.length,originalTriangles:p.sourceTri,currentTriangles:p.original.keptTriangles,optionalTriangles:p.original.gapTriangles}));return;
 }
 A.equal(p.rows.length,p.count);A.equal(p.meshCount,1);A.equal(p.optionalMeshes,1);A.deepEqual(Array.from(p.rows.filter(r=>r.gap),r=>r.index),Array.from(p.gaps));A.equal(p.stats.r24Curbs.spacingGaps,p.gaps.length);A(p.raised/p.count>.30&&p.raised/p.count<.60);A(p.triangles<110000);A(p.stats.triangles<900000);A.equal(p.stats.r24Curbs.anchors,p.count);
 for(const row of p.rows){const [x0,x1,y0,y1,z0,z1]=row.bounds;A(Math.abs((x0+x1)/2-row.x)<.09);A(Math.abs((z0+z1)/2-row.z)<.09);A(Math.abs(y0-row.base)<.025);A(y1-y0>=.035&&y1-y0<=.25);A(x1-x0>=(id==='sofa-loop'?.19:.25)&&z1-z0>=(id==='sofa-loop'?.19:.25),JSON.stringify(row));A(Math.max(Math.abs(x0-row.x),Math.abs(x1-row.x),Math.abs(z0-row.z),Math.abs(z1-row.z))<.38);}
 console.log(id,JSON.stringify({anchors:p.count,raised:p.raised,flat:p.count-p.raised,gaps:p.gaps.length,oldCurbTriangles:p.sourceTri,newCurbTriangles:p.triangles,allTriangles:p.stats.triangles}));
});
