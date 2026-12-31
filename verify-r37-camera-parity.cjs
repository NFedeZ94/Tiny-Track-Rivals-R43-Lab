'use strict';
const fs=require('node:fs'),vm=require('node:vm'),A=require('node:assert/strict'),{test}=require('node:test');
const Lab=require('./race/r45-bagno-r11-online-lab.cjs'),Base=require('./race/r45-palco-engine.cjs'),Binary=require('./race/snapshot-binary'),{read}=require('./race/replay-source.cjs');
const tracks=[...Lab.TRACKS,...Lab.EXTRA_TRACKS],rad=50*Math.PI/180,ys=Math.sin(rad),fov=28.300286203955547*Math.PI/360;
const plain=x=>JSON.parse(JSON.stringify(x));
test('the actual camera uses the same central size and 50° through the entire native elimination panorama at all aspect ratios',()=>{
 const s=fs.readFileSync('site/assets/palco3d/palco3d.js','utf8'),start=s.indexOf('if(pe.elimVista&&(pe.elimVista.nativeCamera||ce<=0)){'),end=s.indexOf('let Ht=s.nebbia;',start);
 A(start>0&&end>start);const code=new vm.Script(s.slice(start,end));
 let eye,aim,calls=0;
 const ctx=vm.createContext({Math,A:{gradi:50},P:{},fe:(a,b,t)=>a+(b-a)*t,elimCam:{position:{set(...a){eye=a}},lookAt(...a){aim=a},updateProjectionMatrix(){calls++}}});
 const pg=require('./race/r45-pageless.cjs').browser({w:926,h:428});pg.TTR_PAGELESS=true;pg.document.baseURI='http://localhost/index.html';
 for(const x of Lab.loadScripts())x.runInContext(pg,{timeout:20000});
 for(const n of ['attrezzi','bagno','market','sofa','playroom','laundry','terrazza','laboratorio'])new vm.Script(fs.readFileSync('site/assets/palco3d/'+n+'.js','utf8')).runInContext(pg);
 const aug=s.replace('window.TTRPalco3D=',`window.r37SceneCameraAudit=()=>{for(const id of ['bagno-sprint','market-rush','sofa-loop','playroom-panic','laundry-slide','terrazza-veloce','lab-finale'])Ps[id]=window.TTRScene3D[id](ttrTre,window.TTRAttrezzi3D(ttrTre));return Object.entries({...Ps,'garage-chat':ggChatScene,'garden-chat':gdChatScene}).map(([id,n])=>({id,tele:n.telecamera,pano:n.scena.pano.largo}));};window.TTRPalco3D=`);
 A.notEqual(s,aug);new vm.Script(aug).runInContext(pg,{timeout:30000});const scene=pg.r37SceneCameraAudit();A.equal(scene.length,14);
 for(const {id,tele,pano} of scene){
  A.equal(tele.gradi,50,id);A.equal(tele.distanza,23,id);A.equal(tele.campo,28.300286203955547,id);
  for(const [w,h] of [[926,428],[1280,720],[568,320]]){
   const zoom=h/(2*23*45*Math.tan(fov)),v={x:850,y:650,halfW:w/(2*zoom),halfH:h/(2*zoom*ys),nativeCamera:true};
   Object.assign(ctx,{pe:{elimVista:v},Ye:pano,Ne:w/h});let previous=null;
   for(let i=100;i>=0;i--){ctx.ce=i/100;code.runInContext(ctx);A(Math.abs(Math.atan2(eye[1]-aim[1],eye[2]-aim[2])-rad)<1e-12,id);
    A(Math.abs(Math.hypot(eye[1]-aim[1],eye[2]-aim[2])-23)<1e-10,id);
    const now=[...aim,ctx.elimCam.top,ctx.elimCam.right];A(now.every(Number.isFinite),id);
    if(previous)A(now.every((x,j)=>Math.abs(x-previous[j])<4),id+' discontinuity');previous=now;}
   A(Math.abs(ctx.elimCam.top-23*Math.tan(fov))<1e-10);
   A(Math.abs(ctx.elimCam.right/ctx.elimCam.top-w/h)<1e-10);
  }
 }
 A.equal(calls,14*3*101);
});
test('all twelve current tracks: negotiated ordinary elimination uses identical authoritative camera; legacy has no flag and binary transports exact rectangle',()=>{
 const make=Lab.makeFactory(),old=Base.makeFactory();A.equal(tracks.length,12);
 const config={capacity:4,members:[{slot:0,car:0,name:'A'},{slot:1,car:1,name:'B'}],gridSlots:[0,1,2,3],cpuDifficulty:'hard',elimination:true,r18Private:true,r18ElimLab:true,balanceV1:true};
 for(const [factory,list] of [[make,tracks],[old,Base.TRACKS]])for(const track of list){
  const cfg={...config,track,r11ExtraLab:Lab.EXTRA_TRACKS.includes(track),chatTracksV1:['garage-grid','giardino-mini-gp'].includes(track),r22CurbsV1:true,r23SceneV1:true};
  for(const native of [true,false]){
   const m=factory({...cfg,elimCamera50V1:native});const initial=m.state().elimination.camera;
   A.equal(initial.nativeCamera===true,native,track);if(native){A.equal(initial.yScale,ys);A(Math.abs(initial.halfW/initial.halfH-(926/428)*ys)<1e-9,track);}
   m.loaded();m.step(200);const state=m.state(),camera=state.elimination.camera;
   A.equal(camera.nativeCamera===true,native);const packet=Binary.decode(Binary.encode({type:'snapshot',state},2));A.deepEqual(plain(packet.state.elimination.camera),plain(camera),track);
  }
  if(factory===make){const m=factory({...cfg,elimination:false,elimCamera50V1:true});A.equal(m.state().elimination,undefined,track);m.loaded();m.step(3);}
 }
});
test('historical replay manifests read their exact archived sources',()=>{
 const dir='race';let count=0;for(const folder of fs.readdirSync(dir).filter(x=>x.startsWith('replay-'))){const file=dir+'/'+folder+'/manifest.json';if(!fs.existsSync(file))continue;const m=JSON.parse(fs.readFileSync(file)),rev=folder==='replay-rc34'?'r11':folder.slice(7);for(const n of Object.keys(m.sha256)){read(n,rev);count++;}}console.log('historic fingerprints',count);A(count>=1000);
});
test('new career proof stays with Box leader inside tunnel, historic certified proof retains its original ranking camera',()=>{
 const s=fs.readFileSync('site/js/06-game-legacy.js','utf8'),a=s.indexOf('function eliminationCameraLeader(){'),b=s.indexOf('// The leader is always the anchor;',a);
 for(const native of [true,false]){
  const c0={id:0,x:1000,y:500,elimDistance:500,boxTransit:0},c1={id:1,x:800,y:500,elimDistance:350,boxTransit:0},race={trackId:'box-di-biliardo',time:1,player:c0,elim:{},proof:{},certifiedCareer:true,careerV2:{},elimNativeCameraV1:native},active=[c0,c1];
  const ctx=vm.createContext({race,isBox:()=>true,eliminationActive:()=>active,ttrEliminationMode:{eliminationRanking:()=>active.slice().sort((a,b)=>b.elimDistance-a.elimDistance),logEvent(){}},eliminationPhysicalOvertake:()=>false,Math,elimCameraId:null,elimCameraProgress:0,elimFocusWeight:0,elimCandidateId:null,elimCandidateSince:0});
  vm.runInContext(s.slice(a,b),ctx);
  const leader=()=>vm.runInContext('eliminationCameraLeader().id',ctx);
  A.equal(leader(),0);c0.boxTransit=1;c1.elimDistance=800;race.time+=.8;A.equal(leader(),native?0:1);c0.boxTransit=0;c0.elimDistance=1100;race.time+=.8;A.equal(leader(),0);c1.elimDistance=1500;race.time+=1;A.equal(leader(),1);
 }
});
