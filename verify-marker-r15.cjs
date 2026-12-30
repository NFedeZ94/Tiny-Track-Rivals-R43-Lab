'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),test=require('node:test');
for(const prefix of ['', 'lab-r22d/'])test(prefix+' only active own car can capture marker; no spectator or ghost; all preferences scale +15%',()=>{
 let scales=[],draws=[],calls=[];
 const ctx={save(){},restore(){},translate(){},scale(x,y){scales.push([x,y])},beginPath(){},lineTo(){},moveTo(){},closePath(){},fill(){},stroke(){},setTransform(){},drawImage(...a){draws.push(a)},getTransform(){return {a:1,b:0,c:0,d:1,e:300,f:240}}};
 const g={localStorage:{getItem(){return null},setItem(){}},addEventListener(){}};g.globalThis=g;
 vm.runInContext(fs.readFileSync('site/'+prefix+'js/r45-race-markers.js','utf8'),vm.createContext(g));
 const M=g.TTRR45Markers,p={id:6,length:60,width:35},op={id:2,length:60,width:35};
 for(const mode of ['race','career','trial','elimination','online']){
  const r={mode,player:p};M.beginFrame(r,op,[],1,932,430);
  M.capture(ctx,op);M.draw(ctx);assert.equal(M.stats().last,null);
  M.beginFrame(r,op,[],1,932,430);M.capture(ctx,op);M.capture(ctx,p);M.draw(ctx);assert.equal(M.stats().last.id,6);
  for(const key of ['eliminated','done']){p[key]=true;M.beginFrame(r,op,[],1,932,430);M.capture(ctx,op);M.capture(ctx,p);M.draw(ctx);assert.equal(M.stats().last,null);delete p[key];}
 }
 for(const [size,k] of [[0,.8],[1,1],[2,1.35]]){
  M.setPreferences({size});M.beginFrame({mode:'race',player:p},op,[],1,932,430);M.capture(ctx,p);M.draw(ctx);assert(Math.abs(scales.at(-1)[0]-k*.75*1.15)<1e-8);
 }
 M.setPreferences({enabled:false});M.beginFrame({mode:'race',player:p},op,[],1,932,430);M.capture(ctx,p);M.draw(ctx);assert.equal(M.stats().last,null);
});
test('native 3D uses one closed, post-lighting silhouette, equal B width on all edges',()=>{
 const s=fs.readFileSync('site/assets/palco3d/palco3d.js','utf8');
 assert(s.includes('E.scale.setScalar(1.15)'));
 assert(s.includes('markerProjection(pe.elimVista&&(pe.elimVista.nativeCamera||pe.pano<=0)?elimCam:g)'));
 assert(s.includes('c=ttrMarkerOutlineB(c,u)'));
 assert(s.includes('ttrMarkerConvexHull(points)'));
 assert(s.includes('markerCount.value=hull.length'));
 assert(s.includes('uniforms:{s:{value:.00175}}'));
 assert(s.includes('.00175*Math.abs(cam.projectionMatrix.elements[5])'));
 assert(s.includes('let be=pe.cars[pe.io]'));
 assert(s.includes('E.visible=!!be&&pe.pano<.6&&!be.via&&!be.c?.done'));
 assert(s.includes('t.io=o.cars.indexOf(o.player)'));
 assert(!s.includes('markerOutline.scale.setScalar'));
});
test('convex hull is closed and keeps 3, 4 and 5-edge projections, rejects degenerate points',()=>{
 const s=fs.readFileSync('site/assets/palco3d/palco3d.js','utf8'),start=s.indexOf('function ttrMarkerConvexHull('),end=s.indexOf('const ttrMarkerFragmentB=',start),ctx=vm.createContext({});
 vm.runInContext(s.slice(start,end)+';this.hull=ttrMarkerConvexHull;',ctx);
 for(const points of [[[0,0],[1,0],[1,1],[0,1],[.5,.5],[1,1]],[[0,0],[2,0],[1,2],[1,1]],[[0,0],[2,0],[3,1],[1.5,3],[-1,1],[1,1]]]){
  const h=ctx.hull(points);assert.equal(h.length,points.length===6&&points[4][0]===.5?4:points.length===4?3:5);
  for(let i=0;i<h.length;i++){const a=h[i],b=h[(i+1)%h.length];for(const q of points)assert((b[0]-a[0])*(q[1]-a[1])-(b[1]-a[1])*(q[0]-a[0])>=-1e-7);}
 }
 assert.equal(ctx.hull([[0,0],[0,0]]).length,0);
});
