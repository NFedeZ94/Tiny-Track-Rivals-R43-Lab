'use strict';
const A=require('node:assert/strict'),test=require('node:test'),fs=require('node:fs'),vm=require('node:vm');
test('Bagno physical towel trigger, real GLB lip, and native 60 Hz flight match without altering race rules',()=>{
 const E=require('./race/r45-bagno-r11-online-lab.cjs'),{browser}=require('./race/r45-pageless.cjs');
 const p=browser({w:926,h:428});p.TTR_PAGELESS=true;p.document.baseURI='http://localhost/index.html';
 for(const s of E.loadScripts())s.runInContext(p,{timeout:20000});
 const buffer=fs.readFileSync('site/assets/palco3d/scenes/bagno-r18.glb'),header=buffer.readUInt32LE(12),doc=JSON.parse(buffer.toString('utf8',20,20+header)),binary=20+header+8;
 const node=doc.nodes.find(o=>o.name==='RAMP_folded_towel'),prim=doc.meshes[node.mesh].primitives[0],ac=doc.accessors[prim.attributes.POSITION],bv=doc.bufferViews[ac.bufferView],vertices=[];
 A.equal(ac.componentType,5126);A.equal(ac.type,'VEC3');
 for(let i=0;i<ac.count;i++){const o=binary+(bv.byteOffset||0)+(ac.byteOffset||0)+i*(bv.byteStride||12);vertices.push([buffer.readFloatLE(o),buffer.readFloatLE(o+4),buffer.readFloatLE(o+8)]);}
 p.towelMesh=vertices;
 let code=fs.readFileSync('site/assets/palco3d/palco3d.js','utf8'),anchor='hgInstall(Ps);const ggLegacyScenes=';A(code.includes(anchor));
 code=code.replace(anchor,`window.towelTest=()=>{
  const T=bagT0,o=T.towel,angle=o.a,cs=Math.cos(angle),sn=Math.sin(angle),at=(U,V=0)=>({x:o.x+U*cs-V*sn,y:o.y+U*sn+V*cs}),lip=o.rx*.56,speed=220;
  const old=at(lip-1),cur=at(lip+1),c={...cur,p:o.p,routeStableP:o.p,a:angle,speed,flags:[false,false,false],lapsCompleted:0,width:40,length:45,jump:0,jumpCd:0,profile:{max:300}};
  const race={player:c,time:20,mode:'quick',bathCottonHops:true},events=[],recovers=[];
  const ok=TTRBathRules.environment(c,old,1/60,race,(_c,reason)=>recovers.push(reason),{sfx:x=>events.push(x)});
  const n={},supportBefore=bagState.quota(n,{speed},at(lip),{vola:false,tot:0,u:0},{}),flight=[];
  for(let i=0;i<=33;i++){const u=i/33,point=at(lip+speed*.55*u);flight.push({h:bagState.quota(n,{speed},point,{vola:true,tot:.55,u},{}),pitch:n.pend||0});}
  const land=bagState.quota(n,{speed},at(lip+speed*.55),{vola:false,tot:0,u:0},{});
  const wheels=[{a:.35,b:.3},{a:.35,b:-.3},{a:-.35,b:.3},{a:-.35,b:-.3}],poses=[];
  for(let U=lip-35;U<=lip+35;U+=1){const p=at(U),height=bagState.suolo(p.x/45,p.y/45,{c});poses.push({height,pitch:Am(wheels,Em(wheels,p.x/45,p.y/45,angle,(x,z)=>bagState.suolo(x,z,{c}))).bec});}
  const real=towelMesh.map(([x,h,z])=>({...bagSoftCoordinates(o,x*45,z*45),h})).filter(v=>Math.abs(v.V)<10&&Math.abs(v.U-lip)<7);
  const meshCrest=Math.max(...real.map(v=>v.h)),supportCrest=bagSoftSupport(o,lip,0);
  return {ok,jump:c.jump,total:c.jumpTotal,jumps:c.towelJumps,events,recovers,supportBefore,flight,land,poses,meshCrest,supportCrest};
 };${anchor}`);
 new vm.Script(code,{filename:'native-stage'}).runInContext(p,{timeout:30000});
 const a=vm.runInContext('towelTest()',p,{timeout:30000});
 A.equal(a.ok,true);A.equal(a.jump,.55);A.equal(a.total,.55);A.equal(a.jumps,1);A.equal(a.recovers.length,0);A(a.events.includes('ramp'));
 A(a.meshCrest>.7&&a.meshCrest<.9);A(Math.abs(a.meshCrest-a.supportCrest)<.06);
 A(Math.abs(a.supportBefore-a.flight[0].h)<1e-8);
 A(Math.max(...a.flight.map(v=>v.h))>a.supportBefore+.1);
 A(Math.max(...a.flight.map(v=>v.h))<a.supportBefore+.5);
 A.equal(a.flight.at(-1).h,a.land);A.equal(a.land,0);
 A(a.flight.every(v=>Number.isFinite(v.pitch)&&Math.abs(v.pitch)<=.4));
 A(a.flight.slice(1).every((v,i)=>Math.abs(v.h-a.flight[i].h)<.10));
 A(a.poses.some(v=>Math.abs(v.pitch)>.05));A(a.poses.some(v=>v.height>.7));A(a.poses.every(v=>Number.isFinite(v.pitch)));
 console.log(JSON.stringify({jumpSeconds:a.jump,actualMeshLip:a.meshCrest,visualLip:a.supportBefore,peak:Math.max(...a.flight.map(v=>v.h)),land:a.land,maxPitch:Math.max(...a.flight.map(v=>Math.abs(v.pitch)))}));
});
