'use strict';
const A=require('node:assert/strict'),test=require('node:test'),fs=require('node:fs'),vm=require('node:vm');
const src=fs.readFileSync('site/assets/palco3d/palco3d.js','utf8'),start=src.indexOf('const fallPilot=pe.cars[pe.io]'),end=src.indexOf('if(ce>0){let Pt=',start);
const poseScript=new vm.Script('{'+src.slice(start,end)+';this.pose=ut;}');
function camera(){const ctx=vm.createContext({Math,n:{telecamera:{}},ce:0,Re:1/60,ve:50*Math.PI/180,Vt:23,P:{x:12,z:25},Oe:{},A:{campo:28.300286203955547},s:{pano:{largo:{}}},pe:{cars:[{aTerra:true,rh:0}],io:0},window:{TTRScrivania3D:{regge:()=>false}},Ce:(v,a,b)=>Math.max(a,Math.min(v,b)),me:x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)},fe:(a,b,t)=>a+(b-a)*t});
 return {ctx,step(car,opts={}){Object.assign(ctx,opts);ctx.P={x:12,z:25};ctx.pe.cars[0]=car;poseScript.runInContext(ctx);return Array.from(ctx.pose);}};}
let probe;function actual(){if(probe)return probe;const E=require('./race/r45-bagno-r11-online-lab.cjs'),{browser}=require('./race/r45-pageless.cjs');const pg=browser({w:926,h:428});pg.TTR_PAGELESS=true;pg.document.baseURI='http://localhost/index.html';for(const s of E.loadScripts())s.runInContext(pg,{timeout:20000});
 const anchor='hgInstall(Ps);const ggLegacyScenes=';A(src.includes(anchor));const code=src.replace(anchor,`window.camProbe={scenes:()=>(['bagno-sprint','market-rush','sofa-loop','playroom-panic','laundry-slide','terrazza-veloce','lab-finale'].forEach(id=>Ps[id]??=window.TTRScene3D[id](ttrTre,window.TTRAttrezzi3D(ttrTre))),0)||Object.fromEntries(Object.entries({...Ps,'garage-chat':ggChatScene,'garden-chat':gdChatScene}).map(([id,n])=>{const values=(n.T.P||[]).map(v=>n.terreno(v.x,v.z)).filter(Number.isFinite);return [id,{camera:n.telecamera,roadY:[Math.min(...values),Math.max(...values)]}]})),pixel:(pose,y,aspect=926/428)=>{const camera=new xn(pose[6],aspect,1,260);camera.position.set(...pose.slice(0,3));camera.lookAt(...pose.slice(3,6));camera.updateProjectionMatrix();camera.updateMatrixWorld(true);const a=new C(11.5,y,25).project(camera),b=new C(12.5,y,25).project(camera);return (b.x-a.x)*926*.5}};${anchor}`);for(const n of ['attrezzi','bagno','market','sofa','playroom','laundry','terrazza','laboratorio'])new vm.Script(fs.readFileSync('site/assets/palco3d/'+n+'.js','utf8'),{filename:n+'.js'}).runInContext(pg);vm.runInContext(code,pg,{timeout:20000});probe=pg.camProbe;return probe;}
test('Actual native renderer camera: 12 tracks and 2 alternate authored maps have exact same 50°, FOV and distance',()=>{
 const s=actual().scenes();A.equal(Object.keys(s).length,14);
 for(const a of Object.values(s)){A.equal(a.camera.gradi,50);A.equal(a.camera.distanza,23);A.equal(a.camera.campo,28.300286203955547);}
 A(s['sofa-loop'].roadY[1]>2.48);A(s['garage-chat'].roadY[1]>1.57);A(s['playroom-panic'].roadY[1]>.6);A(s['market-rush'].roadY[1]<.02); // flat floor: only the squashed cardboard sheet, half a centimetre

 const base=camera().step({aTerra:true,rh:0}),px=actual().pixel(base,.3);const out={};
 for(const [id,scene] of Object.entries(s)){const h=Math.max(0,scene.roadY[1]),old=actual().pixel(base,h+.3),f=camera();let v=f.step({aTerra:true,rh:0});for(let i=0;i<120;i++)v=f.step({aTerra:true,rh:h});const next=actual().pixel(v,h+.3);A(Math.abs(next/px-1)<1e-8,`${id} relative projected pixel scale ${next/px}`);A.equal(v[6],base[6]);A(Math.abs(v[1]-v[4]-(base[1]-base[4]))<1e-9);out[id]={height:h,oldScale:+(old/px).toFixed(4),newScale:+(next/px).toFixed(4)};}
 console.log('Projected same world width',out);
});
test('Support correction is bounded, ignores hop & airborne chassis, preserves elevation and global overhead/elimination behavior',()=>{
 const f=camera(),base=f.step({aTerra:true,rh:0});let prev=base[1],v;for(let i=0;i<120;i++){v=f.step({aTerra:true,rh:2.4888889});A(Math.abs(v[1]-prev)<=8/60+1e-8);prev=v[1];}const t=v[1];
 const bob=f.step({aTerra:true,rh:2.7888889,sh:.3});A(Math.abs(bob[1]-t)<1e-8);
 const airborne=f.step({aria:true,rh:4});A.equal(airborne[1],t);
 const supported=f.step({appoggiata:true,rh:3});A(supported[1]>t&&supported[1]-t<=8/60+1e-8);
 f.ctx.pe.elimVista={};A.deepEqual(f.step({aTerra:true,rh:3}),base);f.ctx.pe.elimVista=null;
 A.deepEqual(f.step({rh:-3,r16Fall:{kind:'bridge',p:1}}),base);
 A(src.includes('if(ce>0){let Pt=Ye.angolo'));A(src.includes('if(pe.elimVista&&(pe.elimVista.nativeCamera||ce<=0))'));A(src.includes('Oe.r23SupportY=0,Oe.r18FallCamera=0'));
});
