'use strict';
// The approved GLB declares all materials double-sided.
// S4/riferimenti/brezza.glb SHA256 deeb51fac8777ddaf2efe9c863380898b2fef87624fb70fe014cd100598a325a.
// The native mesh has mirrored winding on some panels; restore the source material
// semantics, not an altered silhouette/paint or disabled shadows.
const {test}=require('node:test'),A=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),crypto=require('node:crypto');
const {browser}=require('./race/r45-pageless.cjs'),E=require('./race/r45-bagno-r11-online-lab.cjs');
function src(id){const b=fs.readFileSync('site/assets/palco3d/auto/'+id+'.bin');return {b,raw:b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength)};}
function context(){
 const p=browser({w:926,h:428});p.TTR_PAGELESS=true;p.document.baseURI='http://localhost/index.html';
 for(const s of E.loadScripts())s.runInContext(p,{timeout:20000});
 const anchor='window.TTRPalco3D=';
 const code=fs.readFileSync('site/assets/palco3d/palco3d.js','utf8').replace(anchor,`
 window.brezzaQA=(raw,other)=>{
  const g=Hx(raw,'brezza'),q=Hx(other,'scatto');
  const stage={S:new eo,C:{scena:{}},strada:'#7fcdc6'};
  const a=Um(stage,g,1),b=Um(stage,q,2);
  // Same recalibration used by Bagno after the native cars are built.
  stage.matAuto[0].color.setScalar(.9);stage.matAuto[0].envMapIntensity=.6;stage.matAuto[0].roughness=.3;
  ttrSyncNativeCarMaterials(stage);
  const sameSceneCalibration=stage.matAutoDoubleSided[0].color.equals(stage.matAuto[0].color)&&stage.matAutoDoubleSided[0].envMapIntensity===.6&&stage.matAutoDoubleSided[0].roughness===.3;
  const variants=['base',...Array.from({length:7},(_,i)=>'brezza_color'+(i+1)),'gold'];
  const read=(car,expected)=>({
    materialSide:car.userData.corpo.material.map(m=>m.side),
    shadow:car.userData.corpo.castShadow&&car.userData.corpo.receiveShadow&&car.userData.ombra.visible,
    stencil:car.userData.corpo.material.every(m=>m.stencilWrite&&m.stencilFunc===cm&&m.stencilZPass===om),
    opaque:car.userData.corpo.material.every(m=>!m.transparent),
    outline:car.children[1].visible&&car.children[1].material.uniforms.s.value===.00175,
    samePositions:car.userData.corpo.geometry.attributes.position===expected.attributes.position,
    sameIndices:car.userData.corpo.geometry.index===expected.index,
    sameNormals:car.userData.corpo.geometry.attributes.normal===expected.attributes.normal,
    sourceFlag:car.userData.corpo.geometry.userData.sourceDoubleSided===true
  });
  const result=variants.map(variant=>{
   if(variant!=='base'){
    const color=variant==='gold'?'#d5a338':window.TTRResultVisuals.paintColor(variant);
    const painted=Dm(g,'#20aaec',color,'brezza');if(painted===g)throw Error('tint not applied');
    a.userData.vesti(painted);
   }
   return {variant,info:read(a,g)};
  });
  return {result,other:read(b,q),sameSceneCalibration,baseRetained:stage.matAuto.every(m=>m.side===Qg),sameWheelAnchors:a.userData.ruote===g.userData.ruote};
 };${anchor}`);
 new vm.Script(code).runInContext(p,{timeout:30000});return p;
}
test('Brezza keeps source double-sided surfaces in native WebGL and every paint without removing shadows',()=>{
 const raw=src('brezza'),other=src('scatto');
 A.equal(crypto.createHash('sha256').update(raw.b).digest('hex'),'a4c45f78614b29de2a9758882127520dbe4cb7b3761936b862c268c2b838e126','exact baseline mesh');
 const qa=context().brezzaQA(raw.raw,other.raw);
 A.equal(qa.result.length,9);A.ok(qa.baseRetained&&qa.sameWheelAnchors&&qa.sameSceneCalibration);
 for(const {variant,info} of qa.result){
  A.deepEqual(Array.from(info.materialSide),[2,2,2],variant);
  for(const key of ['shadow','stencil','opaque','outline','samePositions','sameIndices','sameNormals','sourceFlag']) A.equal(info[key],true,variant+' '+key);
 }
 A.deepEqual(Array.from(qa.other.materialSide),[0,0,0]);A.equal(qa.other.sourceFlag,false);
 A.ok(qa.other.shadow&&qa.other.stencil&&qa.other.outline);
});
