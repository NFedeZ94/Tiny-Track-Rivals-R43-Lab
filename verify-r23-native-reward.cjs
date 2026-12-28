'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict'),test=require('node:test');
const repo=process.env.TTR_REWARD_TEST_REPO||__dirname;
const E=require(path.join(repo,'race/r45-bagno-r11-online-lab.cjs')),{browser}=require(path.join(repo,'race/r45-pageless.cjs'));
const mockRenderer=class{
 constructor({canvas}){this.domElement=canvas;this.domElement.width=926;this.domElement.height=428;this.viewport=[0,0,926,428];this.scissor=[0,0,926,428];this.scissorTest=true;this.autoClear=false;this.shadowMap={enabled:true};this.target={};this.lost=false;this.disposed=false;}
 getContext(){return {isContextLost:()=>this.lost};}setPixelRatio(){}setSize(w,h){this.domElement.width=w;this.domElement.height=h;}
 getRenderTarget(){return this.target;}setRenderTarget(t){this.target=t;}
 getViewport(v){return v.set(...this.viewport);}setViewport(x,...a){this.viewport=typeof x==='number'?[x,...a]:[x.x,x.y,x.z,x.w];}
 getScissor(v){return v.set(...this.scissor);}setScissor(x,...a){this.scissor=typeof x==='number'?[x,...a]:[x.x,x.y,x.z,x.w];}
 getScissorTest(){return this.scissorTest;}setScissorTest(v){this.scissorTest=v;}
 getClearColor(c){return c.set('#403258');}getClearAlpha(){return .8;}setClearColor(){}
 render(scene,cam){this.scene=scene;this.camera=cam;const car=scene.children[0];this.angle=car.rotation.y;this.tris=car.children[0].geometry.index.count/3;this.mesh=car.children[0].geometry;assert(Number.isFinite(cam.projectionMatrix.elements[0]));}
 dispose(){this.disposed=true;}forceContextLoss(){this.lost=true;}
};
async function setup(){const g=browser({w:926,h:428});g.TTR_PAGELESS=true;g.document.baseURI='http://localhost/site/index.html';for(const s of E.loadScripts())s.runInContext(g,{timeout:20000});g.devicePixelRatio=2;
 g.QARewardRenderer=mockRenderer;let gets=0;g.fetch=async url=>{gets++;const id=String(url).match(/\/([a-z0-9]+)\.bin/)?.[1];const b=fs.readFileSync(path.join(repo,'site/assets/palco3d/auto',id+'.bin'));return {ok:true,arrayBuffer:async()=>b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength)};};
 let js=fs.readFileSync(path.join(__dirname,'site/assets/palco3d/palco3d.js'),'utf8');
 const start="renderer=new Ll({canvas:document.createElement('canvas'),antialias:true,stencil:true,powerPreference:'low-power'})";
 assert(js.includes(start));js=js.replace(start,start.replace('new Ll','new globalThis.QARewardRenderer'));
 js=js.replace('window.TTRPalco3D=Object.freeze(','window.qaRewardBorrow=R=>{Ut={R,chiudi(){}};ya="colazione-turbo";Is=false;};window.TTRPalco3D=Object.freeze(');
 new vm.Script(js).runInContext(g,{timeout:20000});return {g,gets:()=>gets};}
test('real Aero binary decoded into native indexed geometry, 360 degree turntable, device DPR, standalone context disposed',async()=>{
 const {g,gets}=await setup(),api=g.TTRPalco3D,p=await api.createRewardPreview('aero');assert(p&&!p.borrowed);assert.equal(gets(),1);
 const canvas=g.document.createElement('canvas');canvas.getBoundingClientRect=()=>({width:620,height:300});
 assert(p.draw(canvas,1.4,1));const a=p.renderer.angle,mesh=p.renderer.mesh,tris=p.renderer.tris,cam=p.renderer.camera.projectionMatrix.elements.slice();
 assert(tris>4000);assert(mesh.attributes.position.count>4000);assert(p.draw(canvas,3,1));assert(p.renderer.angle!==a);assert(p.draw(canvas,7.8,1));assert(Math.abs(p.renderer.angle-a-2*Math.PI)<1e-8);assert.deepEqual(p.renderer.camera.projectionMatrix.elements,cam);assert.equal(canvas.width,1240);assert.equal(canvas.height,600);assert(p.draw(canvas,8,1,true));assert.equal(p.renderer.angle,Math.PI/4);
 p.close();assert(p.renderer.disposed&&p.renderer.lost);assert(!p.draw(canvas,9,1));const q=await api.createRewardPreview('aero');assert(q);assert.equal(gets(),1,'cached binary');q.close();
});
test('existing native race renderer is borrowed and its viewport/target/scissor/visibility/context survive release',async()=>{
 const {g}=await setup();const canvas=g.document.createElement('canvas');canvas.style.visibility='visible';const R=new mockRenderer({canvas}),before=R.target;g.qaRewardBorrow(R);
 const p=await g.TTRPalco3D.createRewardPreview('aero');assert(p.borrowed&&p.renderer===R);assert.equal(canvas.style.visibility,'hidden');const dest=g.document.createElement('canvas');dest.getBoundingClientRect=()=>({width:620,height:300});
 assert(p.draw(dest,2,1));assert.equal(R.target,before);assert.deepEqual(R.viewport,[0,0,926,428]);assert.deepEqual(R.scissor,[0,0,926,428]);assert.equal(R.scissorTest,true);assert.equal(R.shadowMap.enabled,true);assert.equal(R.autoClear,false);
 p.close();assert.equal(canvas.style.visibility,'visible');assert(!R.disposed&&!R.lost);assert(g.TTRPalco3D.pronto({trackId:'colazione-turbo'}));g.TTRPalco3D.smonta();
});
test('dismiss during model loading prevents creation of renderer',async()=>{
 const {g}=await setup();let release;const original=g.fetch;g.fetch=url=>new Promise(r=>{release=()=>original(url).then(r);});
 let valid=true;const pending=g.TTRPalco3D.createRewardPreview('lampo',()=>valid);valid=false;g.TTRPalco3D.closeRewardPreview();release();assert.equal(await pending,null);
});
test('actual root and embedded reward entry use native rotation first, HD fallback, clean up on continue',()=>{
 for(const dir of ['site/','site/lab-r22d/']){
  const ui=fs.readFileSync(path.join(__dirname,dir,'js/09-career-ui.js'),'utf8'),asset=fs.readFileSync(path.join(__dirname,dir,'js/04-assets.js'),'utf8');
  assert.match(ui,/createRewardPreview\(id,current\)/);assert.match(ui,/ensureRewardShowroomHD\(id\)/);assert.match(ui,/rewardToken\+\+;window.TTRPalco3D\?\.closeRewardPreview/);
  assert.match(asset,/async function ensureRewardShowroomHD\(id\)\{[^}]*getReady\(highKey\(id\)\)\|\|await loadHigh\(id\)/);
 }
});
