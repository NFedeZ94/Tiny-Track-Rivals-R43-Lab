'use strict';
const assert=require('node:assert/strict'),test=require('node:test'),fs=require('node:fs'),vm=require('node:vm');
const E=require('./race/r45-bagno-r11-online-lab.cjs'),{browser}=require('./race/r45-pageless.cjs');
function context(){const p=browser({w:926,h:428});p.TTR_PAGELESS=true;p.document.baseURI='http://localhost/index.html';for(const s of E.loadScripts())s.runInContext(p,{timeout:20000});
 let script=fs.readFileSync('site/assets/palco3d/palco3d.js','utf8');const anchor='window.TTRPalco3D=';assert.ok(script.includes(anchor));script=script.replace(anchor,`window.r23LoadCar=(data,id)=>Hx(data,id);window.r23Align=TTRAlignVisualMesh;${anchor}`);new vm.Script(script).runInContext(p,{timeout:30000});return p;
}
function src(id,archived=false){const b=fs.readFileSync(archived==='r42'?`test-fixtures/apex-r42-legacy.bin`:archived?`test-fixtures/apex-r41.bin`:`site/assets/palco3d/auto/${id}.bin`),data=b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength),d=new DataView(data),n=d.getUint32(4,true),position=new Float32Array(n*3),normal=new Float32Array(n*3),smooth=new Float32Array(n*3);for(let i=0;i<n;i++)for(let k=0;k<3;k++){position[i*3+k]=d.getInt16(20+i*16+k*2,true)/8192;normal[i*3+k]=d.getInt8(20+i*16+6+k)/127;smooth[i*3+k]=d.getInt8(20+i*16+9+k)/127;}
 return {data,n,position,normal,smooth,index:new Uint16Array(data.slice(20+n*16))};
}
function vdist(a,b){return Math.hypot(...a.map((n,i)=>n-b[i]));}
test('Apex restores mirrored high-detail rims and tyres: actual native buffer, unchanged positions, exact winding and B smooth normals',()=>{
 const p=context(),raw=src('apex',true),base=4286,geo=p.r23LoadCar(raw.data,'apex'),positions=geo.attributes.position.array,normals=geo.attributes.normal.array,smooth=geo.attributes.liscia.array,ix=geo.index.array;
 const wrongSide=v=>v>=base&&raw.position[v*3+2]<0;const changed=new Set();
 let fixed=0,flipped=0;const orig=raw.position.slice(),no=raw.normal.slice(),sm=raw.smooth.slice();p.r23Align('apex',orig,no,sm);
 assert.equal(positions.length,raw.position.length);assert.equal(ix.length,raw.index.length);assert.deepEqual(Array.from(positions),Array.from(orig));
 for(let i=0;i<ix.length;i+=3){const t=Array.from(raw.index.slice(i,i+3)),now=Array.from(ix.slice(i,i+3));if(now[1]!==t[1]||now[2]!==t[2]){flipped++;assert.ok(t.every(wrongSide));assert.deepEqual(now,[t[0],t[2],t[1]]);t.forEach(v=>changed.add(v));}else assert.deepEqual(now,t);}
 const wrong=v=>changed.has(v);
 for(let i=0;i<raw.n;i++){const sign=wrong(i)?-1:1;if(sign<0)fixed++;for(let k=0;k<3;k++){const j=i*3+k;assert.ok(Math.abs(normals[j]-no[j]*sign)<1e-6);assert.ok(Math.abs(smooth[j]-sm[j]*sign)<1e-6);}}
 assert.equal(fixed,1407);assert.equal(flipped,2303);assert.equal([...Array(raw.n).keys()].filter(wrongSide).length-fixed,376);
 const by=new Map();const key=(x,y,z)=>`${x},${y},${z}`;for(let i=base;i<raw.n;i++){const j=i*3,q=key(raw.position[j],raw.position[j+1],raw.position[j+2]),a=by.get(q)||[];a.push(i);by.set(q,a);}
 const errors=[];for(let i=base;i<raw.n;i++){if(!wrong(i))continue;const j=i*3,a=by.get(key(raw.position[j],raw.position[j+1],-raw.position[j+2]))||[];assert.ok(a.length);errors.push(Math.min(...a.map(k=>vdist([smooth[j],smooth[j+1],smooth[j+2]],[smooth[k*3],smooth[k*3+1],-smooth[k*3+2]]))));}
 assert.equal(errors.length,1407);assert.ok(Math.max(...errors)<.03,Math.max(...errors));
 const source=fs.readFileSync('site/assets/palco3d/palco3d.js','utf8');assert.ok(source.includes('uniforms:{s:{value:.00175}}'));assert.ok(source.includes('if(id!=="apex"||(count!==7852&&count!==7042))return;'));
 // Another model follows its exact legacy decode, not the Apex-only correction.
 const x=src('scatto'),g=p.r23LoadCar(x.data,'scatto');assert.deepEqual(Array.from(g.index.array),Array.from(x.index));
 console.log(JSON.stringify({fixed,flipped,mirrorErrorMax:Math.max(...errors),positionsPreserved:positions.length/3,triangleCount:ix.length/3}));
});

test('R43 Apex S3 keeps every position and fixes the new mirrored wheel winding only',()=>{
 const p=context(),raw=src('apex','r42'),g=p.r23LoadCar(raw.data,'apex');assert.equal(raw.n,7042);
 const orig=raw.position.slice(),no=raw.normal.slice(),sm=raw.smooth.slice();p.r23Align('apex',orig,no,sm);
 assert.deepEqual(Array.from(g.attributes.position.array),Array.from(orig));
 assert.equal(g.userData.ruote.length,4);let changed=0;
 for(let k=0;k<raw.index.length;k+=3){const t=Array.from(raw.index.slice(k,k+3)),now=Array.from(g.index.array.slice(k,k+3));if(now[1]!==t[1]||now[2]!==t[2]){changed++;assert.ok(t.every(v=>raw.position[3*v+2]<-.2&&Math.abs(raw.position[3*v])>.23));assert.deepEqual(now,[t[0],t[2],t[1]]);}else assert.deepEqual(now,t);}
 assert.equal(changed,2304);for(const n of g.attributes.normal.array)assert.ok(Number.isFinite(n));
});
