'use strict';
const A=require('node:assert/strict'),test=require('node:test'),fs=require('node:fs'),vm=require('node:vm');
const E=require('./race/r45-bagno-r11-online-lab.cjs'),{browser}=require('./race/r45-pageless.cjs');const pg=browser({w:926,h:428});pg.TTR_PAGELESS=true;pg.document.baseURI='http://localhost/index.html';for(const s of E.loadScripts())s.runInContext(pg,{timeout:20000});
const src=fs.readFileSync('site/assets/palco3d/palco3d.js','utf8'),anchor='window.TTRPalco3D=';
const code=src.replace(anchor,`window.clawOutlineProof=()=>{
 const S=new eo,h={S},E=Bm(h,{quota:()=>0}),bases=S.children.filter(x=>x.name.startsWith('TTR Claw ')&&!x.name.endsWith('navy outline'));
 const rims=bases.map(x=>S.children.find(o=>o.name===x.name+' · navy outline'));
 const carMat={C:{scena:{}}};Wx(carMat);
 const u={rx:10,rz:10,ra:0,rh:0,lungo:1,largo:.72,speed:0,sterzo:0,deriva:0,vxu:0,vzu:0,c:{}},v={...u,rx:14,rz:10};
 const read=()=>bases.map((b,i)=>{const r=rims[i];return {name:b.name,shown:r.visible,baseShown:b.visible,count:r.count,active:b.usati,shared:r.instanceMatrix===b.instanceMatrix,morph:r.morphTexture===b.morphTexture,color:r.material.fragmentShader===carMat.contorno.fragmentShader,thickness:r.material.uniforms.s.value===carMat.contorno.uniforms.s.value,side:r.material.side===carMat.contorno.side,stencil:r.material.stencilRef===b.material.stencilRef&&r.material.stencilFunc===carMat.contorno.stencilFunc,normal:r.geometry.attributes.normal.count===b.geometry.attributes.normal.count,morphNormals:r.geometry.morphAttributes.normal?.[0]?.count??null,shader:r.material.vertexShader};});
 const pose=(extra)=>{Object.assign(u,{heldClaw:false,preda:null,clawShot:null},extra);E.anima({cars:[u,v],partita:false,olio:[],scatole:[],impactVisuals:[]},0,0);return read();};
 const ready=pose({heldClaw:true}),extend=pose({preda:v,clawShot:{hit:true,bearing:0,distance:225,reach:.85,jawOpen:.65}}),hit=pose({preda:v,clawShot:{hit:true,bearing:0,distance:225,reach:1,jawOpen:0}});E.mostra(false);const hidden=read();const empty=pose({});return {ready,extend,hit,hidden,empty};
};${anchor}`);vm.runInContext(code,pg,{timeout:30000});
test('Navy silhouette uses exact car shade and thickness, shared live morph, matching stencil and active instances',()=>{
 const p=pg.clawOutlineProof();
 for(const arr of [p.ready,p.extend,p.hit,p.empty]){
  A.equal(arr.length,4);for(const q of arr){A(q.shared&&q.morph&&q.color&&q.thickness&&q.side&&q.stencil&&q.normal);A.equal(q.shown,q.baseShown);A.equal(q.count,q.active);A(q.shader.includes('morphinstance_vertex')&&q.shader.includes('instanceMatrix')&&q.shader.includes('q.xyz+=n*s*-q.z'));}
 }
 A(p.ready.find(q=>q.name.endsWith('open')).shown);A(p.extend.find(q=>q.name.endsWith('open')).shown);A(p.hit.find(q=>q.name.endsWith('closed')).shown);
 A(p.ready.find(q=>q.name.endsWith('open')).morphNormals>0);
 A(p.hidden.every(q=>!q.shown));A(p.empty.every(q=>!q.shown&&q.count===0));
});
