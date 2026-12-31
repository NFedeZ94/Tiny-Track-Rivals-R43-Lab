'use strict';
const fs=require('node:fs'),vm=require('node:vm'),A=require('node:assert/strict'),test=require('node:test');
const src=fs.readFileSync('site/assets/palco3d/palco3d.js','utf8');
test('3D elimination camera matches shared native camera angle and same ground rectangle at every aspect ratio/viewport',()=>{
 const start=src.indexOf('if(pe.elimVista&&(pe.elimVista.nativeCamera||ce<=0)){'),end=src.indexOf('let Ht=s.nebbia;',start);
 A.ok(start>0&&end>start);
 let pos,look,updates=0;
 const ctx=vm.createContext({Math,ce:0,A:{gradi:50},P:{},elimCam:{position:{set(...p){pos=p}},lookAt(...p){look=p},updateProjectionMatrix(){updates++}}});
 const script=new vm.Script(src.slice(start,end));
 for(const dims of [[932,430],[568,320],[430,932],[1280,720]])for(const centre of [[450,700],[1800,1200]])for(const scale of [.59,.86,1]){
  const yScale=Math.sin(70*Math.PI/180),v={x:centre[0],y:centre[1],halfW:dims[0]/(2*scale),halfH:dims[1]/(2*scale*yScale),yScale};
  ctx.pe={elimVista:v};let previous=updates;script.runInContext(ctx);A.equal(updates,previous+1);
  let [x,y,z]=pos;const V=Math.atan2(y,z-look[2]);A.ok(Math.abs(V-50*Math.PI/180)<1e-12);
  let projectedGroundHalfH=ctx.elimCam.top/Math.sin(V)*45,projectedGroundHalfW=ctx.elimCam.right*45;
  A.ok(Math.abs(projectedGroundHalfH-v.halfH)<1e-9);A.ok(Math.abs(projectedGroundHalfW-v.halfW)<1e-9);
  A.equal(ctx.P.x,v.x/45);A.equal(ctx.P.z,v.y/45);A.equal(x,v.x/45);
  A.equal(look[0],v.x/45);A.equal(look[1],0);A.equal(look[2],v.y/45);
  A.equal(ctx.elimCam.left,-ctx.elimCam.right);A.equal(ctx.elimCam.bottom,-ctx.elimCam.top);
  ctx.ce=1;script.runInContext(ctx);A.equal(updates,previous+1,'wide intro selects perspective instead');ctx.ce=0;
 }
 A.equal((src.match(/telecamera:\{gradi:TTR_NATIVE_RACE_ELEVATION,distanza:23,campo:28\.300286203955547\}/g)||[]).length,7); // 5 native tracks and 2 alternate authored maps share angle/zoom; bathroom, supermarket, sofa, playroom, laundry, terrace and lab are in files of their own
 for(const n of ['market','sofa','playroom','laundry','terrazza','laboratorio'])A.equal((fs.readFileSync('site/assets/palco3d/'+n+'.js','utf8').match(/telecamera: \{ gradi: 50, distanza: 23, campo: 28\.300286203955547 \}/g)||[]).length,1);
 A.equal((fs.readFileSync('site/assets/palco3d/bagno.js','utf8').match(/telecamera: \{ gradi: 50, distanza: 23, campo: 28\.300286203955547,/g)||[]).length,1);
 A.ok(src.includes('const TTR_NATIVE_RACE_ELEVATION=50;'));
 A.ok(src.includes('pe.elimVista&&(pe.elimVista.nativeCamera||pe.pano<=0)?elimCam:g'),'ordinary/panorama camera untouched');
});
