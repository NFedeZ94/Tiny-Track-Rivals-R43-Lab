'use strict';
const assert=require('node:assert/strict'),test=require('node:test'),fs=require('node:fs'),vm=require('node:vm');
const E=require('./race/r45-bagno-r11-online-lab.cjs'),{browser}=require('./race/r45-pageless.cjs');
function context(){const p=browser({w:926,h:428});p.TTR_PAGELESS=true;p.document.baseURI='http://localhost/index.html';for(const s of E.loadScripts())s.runInContext(p,{timeout:20000});
 let script=fs.readFileSync('site/assets/palco3d/palco3d.js','utf8');const anchor='window.TTRPalco3D=';
 assert.ok(script.includes(anchor));script=script.replace(anchor,`window.r22VisualProof=()=>{
 for(const id of ['bagno-sprint','market-rush','sofa-loop','playroom-panic','laundry-slide'])Ps[id]??=window.TTRScene3D[id](ttrTre,window.TTRAttrezzi3D(ttrTre));
 const configs={...Ps,'garage-chat':ggChatScene,'garden-chat':gdChatScene};
 const results=[];
 for(const [id,n] of Object.entries(configs)){
  const S=new eo,h={S,strada:n.scena.strada};const E=Bm(h,{quota:n.terreno});
  const oil=S.children.find(m=>m.isInstancedMesh&&m.count===96&&m.material.isMeshPhysicalMaterial);
  if(!oil)throw Error('oil batch missing '+id);
  const row=n.T.P[Math.floor(n.T.P.length*.18)]; const p={x:row.x*45,y:row.z*45,r:34,owner:3,phase:0,t:9};
  const matrices=[];
  for(const ttl of [9,8.95,8.80,5,.02,0]){
   const fresh={...p,t:ttl};const v=ttrOilVisualPose(fresh,n,{});E.anima({cars:[],olio:ttl>0?[v]:[],scatole:[],impactVisuals:[]},1/60,1);
   const matrix=new Pe;oil.getMatrixAt(0,matrix);matrices.push({s:Math.hypot(matrix.elements[0],matrix.elements[1],matrix.elements[2]),y:matrix.elements[13],visible:oil.visible,mutated:Object.hasOwn(fresh,'nata3d')});
  }
  const many=Array.from({length:75},(_,i)=>ttrOilVisualPose({...p,x:p.x+i*.5,t:7},n,{}));
  E.anima({cars:[],olio:many,scatole:[],impactVisuals:[]},1/60,1);
  const stress=oil.count;
  results.push({id,matrices,stress,depth:oil.material.depthTest,offset:oil.material.polygonOffset});
 }
 const S=new eo,h={S,FO:new ze,FL:new ze}; const endpoints=ttrTerraceHoseEnds(h).map(({q,far})=>({q,far}));
 const hose={endpoints,tris:(h.FO.p.length+h.FL.p.length)/9};
 const h2={S:new eo,C:Ps["colazione-turbo"]};Wx(h2); const mat=h2.matAuto[0];
 return{results,hose,paint:{explicitEnv:mat.envMap!==null,roughness:mat.roughness,metalness:mat.metalness}};
 };${anchor}`);for(const n of ['attrezzi','bagno','market','sofa','playroom','laundry'])new vm.Script(fs.readFileSync('site/assets/palco3d/'+n+'.js','utf8'),{filename:n+'.js'}).runInContext(p);new vm.Script(script).runInContext(p,{timeout:30000});return p;}
test('all 12 configured native tracks and 2 exact Chat replacements preserve snapshot oil visibility with actual Three matrices',()=>{
 const p=context(),proof=p.r22VisualProof();assert.equal(proof.results.length,14);
 for(const {id,matrices,stress,depth,offset} of proof.results){assert.equal(stress,75,id);assert.equal(depth,true,id);assert.equal(offset,true,id);
  for(const m of matrices.slice(0,-1)){assert.ok(m.visible,id);assert.ok(m.s>=34/45*.899,id+': '+m.s);assert.ok(Number.isFinite(m.y),id);assert.equal(m.mutated,false,id);}
  assert.ok(Math.abs(matrices[2].s-34/45)<1e-6,id);assert.equal(matrices.at(-1).visible,false,id);assert.equal(matrices.at(-1).s,0,id);
 }
 assert.equal(proof.paint.explicitEnv,false);assert.equal(proof.paint.roughness,.38);assert.equal(proof.paint.metalness,.12);
 for(const {q,far} of proof.hose.endpoints)assert.ok(Math.abs(Math.hypot(q.x-far.x,q.y-far.y)-44)<.1);
 assert.ok(proof.hose.tris>100&&proof.hose.tris<3000);console.log(JSON.stringify({tracks:proof.results.map(v=>v.id),hose:proof.hose,paint:proof.paint}));
});
test('native marker uses one fixed mint color independent of circuit; approved size and closed stroke remain',()=>{
 const s=fs.readFileSync('site/assets/palco3d/palco3d.js','utf8');assert.ok(s.includes('new _e("#62f5d2").multiplyScalar(1.5)'));assert.ok(!s.includes('new _e(s.freccia||'));assert.ok(s.includes('E.scale.setScalar(1.15)'));assert.ok(s.includes('markerProjection(pe.elimVista&&(pe.elimVista.nativeCamera||pe.pano<=0)?elimCam:g)'));
});
