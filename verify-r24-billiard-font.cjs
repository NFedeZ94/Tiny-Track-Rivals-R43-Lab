'use strict';
const A=require('node:assert/strict'),test=require('node:test'),fs=require('node:fs'),vm=require('node:vm');
const native=fs.readFileSync('site/assets/palco3d/palco3d.js','utf8'),clip=(s,b)=>s.slice(s.indexOf('function ttrPoolNumber('),s.indexOf(b)).trim();
const fn=clip(native,'function ttrClawOutlineNormals(');
test('The same font-independent paths in online, offline and actual native renderer; all labels 1–15, underlined 6/9, no label on cue',()=>{
 const counts=[];
 for(const root of ['site','site/lab-r22d']){
  const prop=fs.readFileSync(root+'/js/22-prop-art-r10.js','utf8');A.equal(clip(prop,'window.TTRBoxBallInk='),fn);
  for(const name of ['15a-box-biliardo-visuals.js','15b-box-biliardo-rules.js','box-b1.js'])A(fs.readFileSync(root+'/js/'+name,'utf8').includes('TTRBoxBallInk.draw'));
 }
 A(native.includes("ttrPoolNumber(n,e,0,0,22,'#17191b')"));
 const p=vm.createContext({});vm.runInContext(fn,p);
 for(let n=0;n<=15;n++){
  let strokes=0;const g=new Proxy({}, {get(_o,k){return (...a)=>{if(k==='fillText')throw Error('platform font used');if(k==='stroke')strokes++;A(a.every(Number.isFinite));};},set(){return true;}});
  p.ttrPoolNumber(g,n,0,0,22);counts.push(strokes);
 }
 A.deepEqual(counts,[0,1,1,1,1,1,2,1,1,2,2,2,2,2,2,2]);
});
