'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs');
const root=process.argv[2]||process.cwd(),{track:T,rules:R}=require(root+'/site/js/29b-sofa-loop-rules.js'),K=require(root+'/site/js/01-core.js');
global.window={TTRCore:K,TTRSofaTrack:T};require(root+'/site/js/70h-extra-pilot.js');
const E=window.TTRExtraPilot,a=E.curbs('sofa-loop'),b=E.curbs('sofa-loop',false);
const old=new Set(b.map(q=>q.x+':'+q.y)),added=a.filter(q=>!old.has(q.x+':'+q.y));
assert.equal(b.length,313);assert.equal(a.length,359);assert.equal(added.length,46);assert.equal(added.filter(o=>o.side===1).length,23);assert.equal(added.filter(o=>o.side===-1).length,23);assert.ok(b.every(q=>a.some(v=>v.x===q.x&&v.y===q.y)));
const bounds=T.magazines.map(q=>q.bounds);let cable=Infinity,road=Infinity,paper=Infinity;
for(const o of added){
 const n=K.nearestTrack(o,T.points);road=Math.min(road,n.distance-T.point(n.p).halfWidth-o.r);cable=Math.min(cable,R.cableDistance(o)-T.cable.radius-o.r);
 for(const [x0,y0,x1,y1]of bounds)paper=Math.min(paper,Math.hypot(Math.max(x0-o.x,0,o.x-x1),Math.max(y0-o.y,0,o.y-y1))-o.r);
}
assert.ok(cable>=5);assert.ok(road>=.8);assert.ok(paper>=5);
const race=flag=>({trackId:'sofa-loop',sofaR19V1:flag,cars:[]});for(const flag of [false,true]){let r=race(flag);E.create(r);assert.equal(r.extraPilot.gates.length,1);}
console.log({legacy:b.length,current:a.length,added:added.length,minimumCableGap:cable,minimumLaneGap:road,minimumMagazineGap:paper});
let hits=0,oldHits=0;
for(const o of added){
 const nx=-Math.sin(o.a)*o.side,ny=Math.cos(o.a)*o.side;
 const make=()=>({x:o.x-nx*12,y:o.y-ny*12,a:Math.atan2(ny,nx),length:20,width:20,speed:45,profile:{max:280}});
 for(const flag of [false,true]){
  const r=race(flag);E.create(r);r.regole3d={conti:{strusciate:0}};const c=make();r.player=c;const before={...o};E.collide(c,r);
  assert.deepEqual(o,before);if(flag){assert.ok(r.regole3d.conti.strusciate>0);hits++;}else oldHits+=r.regole3d.conti.strusciate;
 }
}
assert.equal(oldHits,0);
for(let i=0;i<7200;i++){
 const p=i/7200;if(!((p>=.16&&p<=.38)||(p>=.635&&p<=.78)))continue;const q=T.point(p),r=race(true);E.create(r);r.regole3d={conti:{strusciate:0}};
 const c={x:q.x,y:q.y,a:T.tangent(p),length:76,width:76,speed:180,profile:{max:280}};E.collide(c,r);assert.equal(r.regole3d.conti.strusciate,0);
}
console.log('fixed collisions current',hits,'historical',oldHits,'centerline unrestricted');
