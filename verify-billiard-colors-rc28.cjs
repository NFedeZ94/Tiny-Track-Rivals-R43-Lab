'use strict';
const fs=require('node:fs'),vm=require('node:vm'),A=require('node:assert/strict'),test=require('node:test');
const src=fs.readFileSync('site/assets/palco3d/palco3d.js','utf8');
const clip=(a,b)=>{const i=src.indexOf(a),j=src.indexOf(b,i+a.length);A.ok(i>=0&&j>i);return src.slice(i,j)};
const make=n=>({n,m:{visible:false},o:{visible:false}});
function frameHarness(){
 const noop=()=>{},fe=(a,b,t)=>a+(b-a)*t,Ce=(x,a,b)=>Math.max(a,Math.min(x,b)),me=x=>{x=Ce(x,0,1);return x*x*(3-2*x)};
 const ctx=vm.createContext({Math,fe,Ce,me,Bt:40/45,Yi:{stecca:.7,tocco:1.25,cade:1.42,torna:2.35,biglia:{x:52,z:4},bianca:{x:45,z:9},arrivo:{x:51,z:5}},Rn:{x:53,z:3},e2:noop,
  Mo:n=>{n.m.visible=n.o.visible=false;n.x=null},$i:(n,x,y,z,scale=1)=>{n.m.visible=scale>.01;n.x=x;n.y=y;n.z=z},Yd:(s,x,y,z,a,b,eta,warning)=>s.visible=eta>-warning&&eta<.7});
 vm.runInContext(clip('function F0(n,e,t,i,r){','var Zy=new Pe,')+';globalThis.frame=F0',ctx);
 const n={mosse:{stecca:{visible:false},dadi:[],biglie:new Map,nuova:make,porta:make(15),bianca:make(0),chiama:make(0),riposo:make(14),oro:[],azzurro:[]},anelli:{A:{},C:{}},scia:{map:{offset:{}}}};
 const effects={schizzi:noop,nuvola:noop},draw=(colpo,tiro=null,dt=1/60)=>{ctx.frame(n,{colpo,tiro,biglie:[{n:12,x:13,y:0,z:16}],aperta:colpo>=1.5},dt,0,effects);return n.mosse};
 return {draw,n};
}
test('idle, initial lap, and already-open gate retain a colored obstacle but no cue ball',()=>{
 for(const t of [null,-10,0,2.35,3,99]){
  const h=frameHarness(),s=h.draw(t);A.equal(s.riposo.m.visible,true);A.equal(s.riposo.n,14);A.equal(s.bianca.m.visible,false);A.equal(s.chiama.m.visible,false);A.equal(s.stecca.visible,false);A.equal(s.biglie.get(12).m.visible,true);
 }
 A.match(src,/O0\(f\.n===0\?9:f\.n,34\)/);A.match(src,/riposo:o\(14\)/);
});
test('gate cue ball appears, moves, returns to colored resting obstacle, never duplicates an overlapping shot',()=>{
 const h=frameHarness(),shot={x:30,z:21,a:0,eta:.8,colpita:false};
 for(let i=1;i<141;i++){const t=i/60,s=h.draw(t,shot);A.equal(s.bianca.m.visible,t<2.35);A.equal(s.chiama.m.visible,false);A.equal(s.riposo.m.visible,t>=2.35);if(t<.7)A.equal(s.stecca.visible,true)}
 const s=h.draw(2.36,null,1);A.equal(s.bianca.m.visible,false);A.equal(s.chiama.m.visible,false);A.equal(s.riposo.m.visible,true);A.equal(s.porta.m.visible,false);
});
test('ordinary cue is visible during shot, including after the gate has opened, and disappears on fade/reset',()=>{
 for(const colpo of [null,4,99]){
  const h=frameHarness(),shot={x:30,z:21,a:0,eta:.8,colpita:false};
  let s=h.draw(colpo,shot);A.equal(s.stecca.visible,true);A.equal(s.chiama.m.visible,true);A.equal(s.bianca.m.visible,false);A.equal(s.riposo.m.visible,true);
  s=h.draw(colpo,{...shot,colpita:true,eta:.05});A.equal(s.chiama.m.visible,true);
  s=h.draw(colpo,null,.5);A.equal(s.chiama.m.visible,false);A.equal(s.stecca.visible,false);
 }
});
test('3D atlas paints all numbered balls colored, even poles, with only a translucent stripe',()=>{
 const fills=[],ctx={fillStyle:null,globalAlpha:1,save(){},restore(){},beginPath(){},rect(){},clip(){},translate(){},scale(){},arc(){},fill(){},fillText(){},ellipse(){},fillRect(x,y,w,h){fills.push({x,y,w,h,c:this.fillStyle,a:this.globalAlpha})}};
 const palette=clip('Vy=["#fbf4e2"','P0=()=>').replace(/,$/,'');
 const atlas=clip('L0=()=>it(1024,','),D0=()=>').concat(')');
 const c=vm.createContext({it:(w,h,draw)=>draw(ctx),ctx});
 vm.runInContext('var '+palette+';var '+atlas+';L0()',c);
 const full=fills.filter(f=>f.w===256&&f.h===256);A.equal(full.length,16);A.equal(full[0].c,'#fbf4e2');A.equal(full.slice(1).filter(f=>f.c==='#fbf4e2').length,0);
 const stripe=fills.filter(f=>f.w===256&&f.h===96);A.equal(stripe.length,7);A.ok(stripe.every(f=>f.a===.3));
});
test('both 2D client painters keep fixed ball colored and actual cue ball white',()=>{
 for(const root of ['site','site/lab-r22d']){
  for(const name of ['box-b1.js','22-prop-art-r10.js']){
   const file=fs.readFileSync(root+'/js/'+name,'utf8');
   const start=file.indexOf('const raw=Number(o.n)'),end=file.indexOf(',r=o.r',start);
   const ctx=vm.createContext({o:{n:0,color:'#f5eedb'}});
   const code=file.slice(start,end)+';globalThis.number=n';
   vm.runInContext('{'+code+'}',ctx);A.equal(ctx.number,9);
   ctx.o={n:0,color:'#fff'};vm.runInContext('{'+code+'}',ctx);A.equal(ctx.number,0);
   ctx.o={n:12,color:'#a74ebc'};vm.runInContext('{'+code+'}',ctx);A.equal(ctx.number,12);
  }
  const ev=fs.readFileSync(root+'/js/19-environment-events.js','utf8');A.equal((ev.match(/\{n:0,r:[^}]*color:'#fff'\}/g)||[]).length,2);
 }
});
