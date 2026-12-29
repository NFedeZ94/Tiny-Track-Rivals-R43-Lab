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
 A.match(src,/ds\.filter\(f=>f\.n!==0\)\.map\(f=>\[O0\(f\.n,34\)/);A.match(src,/rackDuplicate:o\(9\)/);A.match(src,/riposo:o\(14\)/);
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
test('3D atlas paints matching opaque single-stripe bands on ivory shells, solids fully colored',()=>{
 const fills=[],ctx={fillStyle:null,globalAlpha:1,save(){},restore(){},beginPath(){},rect(){},clip(){},translate(){},scale(){},arc(){},fill(){},fillText(){},ellipse(){},moveTo(){},lineTo(){},bezierCurveTo(){},quadraticCurveTo(){},stroke(){},fillRect(x,y,w,h){fills.push({x,y,w,h,c:this.fillStyle,a:this.globalAlpha})}};
 const palette=clip('Vy=["#fbf4e2"','P0=()=>').replace(/,$/,'');
 const atlas=clip('L0=()=>it(1024,','),D0=()=>').concat(')');
 const c=vm.createContext({it:(w,h,draw)=>draw(ctx),ctx});
 const number=src.slice(src.indexOf('function ttrPoolNumber('),src.indexOf('function ttrClawOutlineNormals('));
 vm.runInContext(number+';var '+palette+';var '+atlas+';L0()',c);
 const full=fills.filter(f=>f.w===256&&f.h===256);A.equal(full.length,16);A.equal(full[0].c,'#fbf4e2');
 A.equal(new Set(full.slice(1,9).map(f=>f.c)).size,8);
 A.ok(full.slice(9).every(f=>f.c==='#fbf4e2'));
 const stripe=fills.filter(f=>f.w===256&&f.h===96);A.equal(stripe.length,7);
 stripe.forEach((f,i)=>{A.equal(f.c,full[i+1].c);A.equal(f.a,1);A.equal(f.y,full[i+9].y+80);A.equal(f.x,full[i+9].x);});
 A.notEqual(full[3].c,full[7].c); // red and burgundy are distinct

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

test('native actual Three sphere UVs select the matching stripe tile across both poles and equator',()=>{
 const E=require('./race/r45-bagno-r11-online-lab.cjs'),{browser}=require('./race/r45-pageless.cjs');
 const b=browser({w:926,h:428});b.TTR_PAGELESS=true;b.document.baseURI='http://localhost/index.html';
 for(const script of E.loadScripts())script.runInContext(b,{timeout:20000});
 const anchor='hgInstall(Ps);const ggLegacyScenes=';A(src.includes(anchor));
 const code=src.replace(anchor,`window.ballUVs=()=>{const mat=new we({map:L0(),roughness:.1,metalness:.02});return {material:mat.isMeshStandardMaterial,texture:mat.map.isTexture,balls:Array.from({length:16},(_,n)=>{const geo=O0(n,34),v=geo.attributes.uv,p=geo.attributes.position;const bands={upper:0,middle:0,lower:0};for(let k=0;k<v.count;k++){const x=v.getX(k)*4-n%4,y=(1-v.getY(k))*4-(n>>2);if(x<0||x>1||y<0||y>1)throw Error('wrong tile');if(y>=80/256&&y<=176/256)bands.middle++;else if(y<80/256)bands.upper++;else bands.lower++;}return bands;})};};${anchor}`);
 new vm.Script(code,{filename:'native-stage'}).runInContext(b,{timeout:30000});
 const a=vm.runInContext('ballUVs()',b,{timeout:30000});
 A(a.material&&a.texture);A.equal(a.balls.length,16);A.ok(a.balls.every(q=>q.upper>0&&q.middle>0&&q.lower>0));
});
test('2D painters use opaque single bands; moving balls never remain painted at their spawn positions',()=>{
 for(const root of ['site','site/lab-r22d']){
  const box=fs.readFileSync(root+'/js/box-b1.js','utf8'),prop=fs.readFileSync(root+'/js/22-prop-art-r10.js','utf8'),base=fs.readFileSync(root+'/js/15a-box-biliardo-visuals.js','utf8');
  A.match(box,/disc\(c,0,-\.65,38\.3,n>8\?shades\[0\]:v\)/);
  A.match(box,/brush\(c,v,'#00031d22',1\.4\)/);A.doesNotMatch(box,/globalAlpha\*=\.30;brush/);
  A.match(prop,/fillStyle=n>=9\?colors\[0\]:color/);A.match(prop,/if\(n>=9\)\{c\.save\(\);c\.fillStyle=color/);
  for(const [text,fn] of [[box,'billiard'],[base,'ball']]){
   const line=text.split('\n').find(x=>x.includes('for(const o of T.balls)'));
   const seen=[],T={balls:Array.from({length:12},(_,n)=>({n}))};
   const p=vm.createContext({T,c:{},b:{},[fn]:(ctx,o)=>seen.push(o.n)});
   vm.runInContext(line.slice(line.indexOf('for(const o of T.balls)')),p);
   A.deepEqual(seen,[0,1,2,3,4,5,6,7,8]);
  }
 }
});
