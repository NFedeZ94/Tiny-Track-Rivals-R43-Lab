'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),test=require('node:test');
const src=fs.readFileSync('site/assets/palco3d/palco3d.js','utf8');
test('timed own-car fall camera preserves height angle difference and normal 50-degree view',()=>{
 const start=src.indexOf('const fallPilot=pe.cars[pe.io]'),end=src.indexOf('if(ce>0){let Pt=',start);
 assert(start>=0&&end>start);
 const script=new vm.Script('{'+src.slice(start,end)+';this.pose=ut;}');
 const ctx=vm.createContext({Math,n:{telecamera:{}},ce:0,Re:1/60,ve:50*Math.PI/180,Vt:23,P:{x:12,z:25},Oe:{},A:{campo:28.300286203955547},s:{pano:{largo:{}}},pe:{cars:[{}],io:0},window:{TTRScrivania3D:{regge:()=>false}},Ce:(v,a,b)=>Math.max(a,Math.min(v,b)),me:x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)},fe:(a,b,t)=>a+(b-a)*t});
 const invoke=()=>{ctx.P={x:12,z:25};return script.runInContext(ctx);};
 invoke();const original=Array.from(ctx.pose);
 ctx.pe.cars[0]={rx:9,rz:26,rh:-12.966,r16Fall:{kind:'table',startA:0,p:1}};
 // force default sightline obstructed but permit positive azimuth
 ctx.window.TTRScrivania3D.regge=(x,z)=>Math.abs(x-9*45)<24;
 invoke();const floor=Array.from(ctx.pose);
 assert(Math.abs((floor[1]-floor[4])-(original[1]-original[4]))<1e-10);
 assert(floor[4]<-10);assert(Math.abs(ctx.Oe.r18FallYaw)>.1);
 // from the point it looks at (R38 lifted and moved the camera by the same amount): exactly 23 away, exactly 50 degrees
 assert(Math.abs(Math.hypot(floor[0]-floor[3],floor[2]-floor[5])-Math.cos(ctx.ve)*ctx.Vt)<1e-10);
 assert(Math.abs(Math.atan2(original[1]-original[4],original[2]-original[5])-ctx.ve)<1e-10);
 ctx.pe.elimVista={};invoke();assert.deepEqual(Array.from(ctx.pose),original);
 ctx.pe.elimVista=null;ctx.pe.cars[0]={rx:9,rz:26,rh:-12.966,r16Fall:{kind:'table',startA:0,p:1}};invoke();
 ctx.pe.cars[0]={rh:0};ctx.Re=.1;for(let i=0;i<20;i++)invoke();assert.deepEqual(Array.from(ctx.pose),original);
 ctx.pe.cars[0]={rh:-3,r16Fall:{kind:'bridge',p:1}};invoke();assert.deepEqual(Array.from(ctx.pose),original);
 assert(src.includes('Oe.r18FallCamera=0,Oe.r18FallYaw=0,Oe.r18FallAim=null,te.azzera()'));
});
