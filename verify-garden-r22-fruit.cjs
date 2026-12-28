'use strict';
const A=require('node:assert/strict'),test=require('node:test'),E=require('./race/r45-bagno-r11-online-lab.cjs'),{browser}=require('./race/r45-pageless.cjs');
function context(){const p=browser({w:926,h:428});p.TTR_PAGELESS=true;for(const s of E.loadScripts())s.runInContext(p,{timeout:20000});p.TTRGardenSelectV21(true);return p;}
const ordinary={mode:'race',chatTracksV1:true,roadReturnV1:true};
test('all 20 approved fruit obstacles are lightweight movable and leave a continuous side passage for the largest vehicle',()=>{const p=context(),G=p.Garden,T=p.TTRGardenTrack;A.equal(T.movable.length,20);const maxWidth=52; // Mini Behemoth/School Bus conservative envelope
 for(const o of T.movable){A.equal(o.movable,true);A.equal(o.solid,false);A.ok(o.r<=7.2);const n=G.main.nearest(o);A.ok(G.half*2-o.r*2>maxWidth*2+8);A.ok(G.half+n.distance-o.r>maxWidth+8);A.ok(G.props.every(v=>G.dist(v,o)>v.r+o.r));} });
test('the red berry beside the saucer branch no longer bounces in place on the main surface; legacy behavior remains untouched',()=>{const p=context(),G=p.Garden,R=p.TTRGardenRules,T=p.TTRGardenTrack,o=T.movable[14];const make=()=>{const a=G.tangent(G.main.nearest(o).p);return {...o,vx:120*Math.cos(a),vy:120*Math.sin(a)};},old=make(),fresh=make(),career=make();
 A.ok(G.shortcuts.some(b=>b.nearest(o).distance<b.half+o.r+20));
 R.stepObjects([old],1/60);R.stepObjects([fresh],1/60,ordinary);R.stepObjects([career],1/60,{...ordinary,careerV2:true});
 A.equal(G.dist(o,old),0);A.equal(G.dist(o,career),0);A.ok(G.dist(o,fresh)>1.9);
 for(let i=0;i<19;i++){R.stepObjects([old],1/60);R.stepObjects([fresh],1/60,ordinary);}A.ok(G.dist(o,fresh)>15);A.equal(G.dist(o,old),0);A.ok(G.main.nearest(fresh).distance<G.half-fresh.r);});
test('fruit collision remains physical and moves berry rather than locking Scatto on the roadway',()=>{const p=context(),G=p.Garden,R=p.TTRGardenRules,T=p.TTRGardenTrack,o={...T.movable[14],vx:0,vy:0};const a=G.tangent(G.main.nearest(o).p),c={x:o.x-Math.cos(a)*24,y:o.y-Math.sin(a)*24,a,speed:250,width:32,length:45,profile:{mass:1,stabilityFactor:1},physicsModern:true};
 A.ok(R.hitObject(c,o,()=>{throw Error('fruit incorrectly rigid')}));A.ok(Math.hypot(o.vx,o.vy)>0);A.ok(c.speed>210);A.ok(c.propImpulseCount>0);const initial={...o};R.stepObjects([o],1/60,ordinary);A.ok(G.dist(initial,o)>0);});
test('fruit still cannot roll into a solid pot',()=>{const p=context(),T=p.TTRGardenTrack,R=p.TTRGardenRules,o={...T.movable[14],vx:120,vy:0},pot={x:o.x+o.r+20+1,y:o.y,r:20,solid:true,movable:false};const init={...o};R.stepObjects([o,pot],1/60,ordinary);A.equal(o.x,init.x);A.ok(o.vx<0);});
