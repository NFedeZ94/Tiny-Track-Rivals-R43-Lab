'use strict';
const A=require('node:assert/strict'),test=require('node:test'),fs=require('node:fs'),vm=require('node:vm');
const Core=require('./site/js/01-core.js');
const read=f=>fs.readFileSync(f,'utf8');
function load(base){
 const g={window:{}};vm.createContext(g);
 vm.runInContext(read(base+'js/07a-race-grid-logic.js'),g);
 const source=read(base+'js/21-online-netcode.js');
 vm.runInContext(source,g);return {N:g.window.TTROnlineNet,grid:g.window.TTRRaceGrid.GRID_VISUAL};
}
const realBounds={};
const renderer=read('site/assets/palco3d/palco3d.js'),scales=JSON.parse(renderer.match(/TTRVisualScale3D=Object.freeze\((\{.*?\})\)/)[1]);
for(const id of Object.keys(Core.FIS05_FOOTPRINTS)){
 const b=fs.readFileSync('site/assets/palco3d/auto/'+id+'.bin'),n=b.readUInt32LE(4),f=scales[id]||[1,1],min=[Infinity,Infinity],max=[-Infinity,-Infinity];
 for(let i=0;i<n;i++)for(const [j,k] of [[0,0],[1,2]]){const x=b.readInt16LE(20+i*16+k*2)/8192*45*f[j];min[j]=Math.min(min[j],x);max[j]=Math.max(max[j],x);}
 realBounds[id]=max.map((v,j)=>v-min[j]);
}
function box(c,p,visual=true){const dim=visual?realBounds[c.profile.id]:[c.length,c.width];return {...p,l:dim[0],w:dim[1]};}
function overlap(a,b){const dx=b.x-a.x,dy=b.y-a.y;return Math.max(0,Math.min(...[a.a,a.a+Math.PI/2,b.a,b.a+Math.PI/2].map(axis=>{const r=p=>.5*(p.l*Math.abs(Math.cos(axis-p.a))+p.w*Math.abs(Math.sin(axis-p.a)));return r(a)+r(b)-Math.abs(dx*Math.cos(axis)+dy*Math.sin(axis));}))); }
function mk(id,x,rx,y=0,ry=y,a=0){const f=Core.FIS05_FOOTPRINTS[id];return {profile:{id,mass:1},...f,x,y,a,netState:{x,y,a,s:170,height:0,j:0},netRender:{x:rx,y:ry,a,speed:170,jump:0,height:0,onBridge:false}};}
function penetration(a,b){return overlap(box(a,a.netRender),box(b,b.netRender));}
// Frozen pre-fix pair projection fixture: physical rectangles, no mesh
// clearance, original cap 3 + eased offset (lab) or 42 + direct (fallback).
// Only two rivals in each comparative test, so no additional pair iterations.
function oldProject(base,cars,dt){
 const [a,b]=cars,pa=a.netRender,pb=b.netRender,dx=pb.x-pa.x,dy=pb.y-pa.y;
 let contact=null;
 for(const theta of [pa.a,pa.a+Math.PI/2,pb.a,pb.a+Math.PI/2]){
  const r=(c,p)=>.5*(c.length*Math.abs(Math.cos(theta-p.a))+c.width*Math.abs(Math.sin(theta-p.a)));
  const d=dx*Math.cos(theta)+dy*Math.sin(theta),depth=r(a,pa)+r(b,pb)-Math.abs(d);
  if(depth<=0){contact=null;break;}if(!contact||depth<contact.depth)contact={depth,nx:Math.cos(theta)*(d>=0?1:-1),ny:Math.sin(theta)*(d>=0?1:-1)};
 }
 const lab=base.includes('lab-r22d'),dist=contact?Math.min(contact.depth+.5,lab?3:42):0,w=(b.profile.mass||1)/((a.profile.mass||1)+(b.profile.mass||1));
 const ox=(contact?.nx||0)*dist,oy=(contact?.ny||0)*dist;
 const offsets=[[-ox*w,-oy*w],[ox*(1-w),oy*(1-w)]];
 for(const [i,c] of cars.entries()){
  let [x,y]=offsets[i];if(lab){const last=c.fixtureOld||{x:0,y:0},alpha=1-Math.exp(-dt*24),cx=(x-last.x)*alpha,cy=(y-last.y)*alpha,lim=Math.min(1,90*dt/Math.max(1e-8,Math.hypot(cx,cy)));x=last.x+cx*lim;y=last.y+cy*lim;c.fixtureOld={x,y};}c.netRender.x+=x;c.netRender.y+=y;
 }
}

for(const base of ['site/','site/lab-r22d/'])test(base+' measured mesh bounds prevent embedded bumpers; corrections are visual only and preserve order',()=>{
 const {N,grid}=load(base);
 for(const [id,b] of Object.entries(realBounds)){A(grid[id][0]>=b[0]&&grid[id][1]>=b[1],id+' real mesh covered');}
 const a=mk('scatto',0,21),b=mk('lampo',46,33),raw=[a,b].map(c=>({...c.netRender}));
 const auth=JSON.stringify([a,b].map(c=>({x:c.x,y:c.y,a:c.a,row:c.netState})));
 const before=penetration(a,b),oldPair=structuredClone([a,b]);oldProject(base,oldPair,1/60);
 const oldResidual=penetration(...oldPair);
 const p=N.smoothVisualSeparation([a,b],1/60);
 A(before>20);A(oldResidual>(base==='site/'?1:4));A(p.count>0);A.equal(p.remaining,0);A(p.residual<1e-4);A(penetration(a,b)<1e-4);
 A(b.netRender.x>a.netRender.x);A.equal(auth,JSON.stringify([a,b].map(c=>({x:c.x,y:c.y,a:c.a,row:c.netState}))));
 A([a,b].every((c,i)=>Math.hypot(c.netRender.x-raw[i].x,c.netRender.y-raw[i].y)<=42+1e-7));
 console.log(base, 'raw depth',before.toFixed(2),'old remaining',oldResidual.toFixed(2),'new remaining',penetration(a,b).toFixed(2));
 // Correct even when network timing crosses the two rendered centres. Authority order must remain intact.
 const crossed=[mk('scatto',0,27),mk('scatto',41.5,23)];N.smoothVisualSeparation(crossed,1/60);
 A(crossed[1].netRender.x>crossed[0].netRender.x);A(penetration(...crossed)<1e-4);
 // Perfectly separated physical bumpers still intersect their visual bounds.
 const staticPair=[mk('scatto',0,0),mk('scatto',41.124,41.124)];
 A(overlap(box(staticPair[0],staticPair[0].netState,false),box(staticPair[1],staticPair[1].netState,false))===0);
 A(penetration(...staticPair)>3);N.smoothVisualSeparation(staticPair,1/60);A(penetration(...staticPair)<1e-4);
 // Stale render reuse must not accumulate offsets; changing topology clears old offsets.
 const x=a.netRender.x,y=b.netRender.x;for(let i=0;i<60;i++)N.smoothVisualSeparation([a,b],1/60);A(Math.abs(a.netRender.x-x)<1e-5);A(Math.abs(b.netRender.x-y)<1e-5);
 a.netState.db=true;a.netState.height=40;a.netRender.onBridge=true;a.netRender.height=40;const beforeClear=a.netState.x;N.smoothVisualSeparation([a,b],1/60);A.equal(a.netState.x,beforeClear);A.equal(a.netContactVisual.x,0);A(Math.abs(a.netRender.x-raw[0].x)<1e-5);
 // Empty/falling/airborne bodies never move a rival's pose or change authority.
 for(const field of ['tableFalling','bridgeFalling','boxTransit','gardenFallLatched','jump']){
  const pair=[mk('scatto',0,15),mk('tuono',47,32)];pair[0].netRender[field]=1;const result=N.smoothVisualSeparation(pair,1/60);A.equal(result.count,0,field);A.equal(pair[1].netRender.x,32,field);
 }
 // 8-car compression in two lanes, all slots with offsets, preserve columns.
 const cars=Array.from({length:8},(_,i)=>mk('scatto',Math.floor(i/2)*45,Math.floor(i/2)*38,i%2*34,i%2*34));
 const pile=N.smoothVisualSeparation(cars,1/60);console.log('pile',pile);A.equal(pile.remaining,0);for(let i=0;i<8;i++){A(Math.hypot(cars[i].netContactVisual.x,cars[i].netContactVisual.y)<=42+1e-7);for(let j=i+1;j<8;j++)A(penetration(cars[i],cars[j])<1e-4);}
});
function realEngine(){
 const E=require('./race/r45-bagno-r11-online-lab.cjs'),{browser}=require('./race/r45-pageless.cjs');
 const p=browser({w:926,h:428});p.TTR_PAGELESS=true;p.document.baseURI='http://localhost/index.html';p.__clock=p.__tick=0;p.performance={now:()=>p.__clock,mark(){},measure(){}};
 new vm.Script('Math.random=(()=>{let s=81031;return ()=>((s=(Math.imul(s,1664525)+1013904223)|0)>>>0)/4294967296})()').runInContext(p);
 for(const s of E.loadScripts()){s.runInContext(p,{timeout:20000});if(p.TTRRaceCollisions&&!p.contactWrapped){p.contactWrapped=true;const C=p.TTRRaceCollisions;p.TTRRaceCollisions={...C,create(d){p.contactQA=d;return C.create(d);}};}}
 const api=p.__TTRServer;api.start({track:'colazione-turbo',r18Private:true,balanceV1:true,capacity:2,members:[{slot:0,car:0},{slot:1,car:0}],gridSlots:[0,1],drivingV2:true,fixedCurbsV1:true,roadReturnV1:true});api.loaded();api.step(410);
 const d=p.contactQA,r=d.getRace(),[a,b]=r.cars,K=p.TTRCore,G=p.TTRRegole3D.di(r,'giro')(),phase=.035,point=G.punto(phase),heading=Math.atan2(G.punto(phase+.002).y-point.y,G.punto(phase+.002).x-point.x),fx=Math.cos(heading),fy=Math.sin(heading);
 // Test fixture only: place two real cars on a clear straight just before contact.
 d.props.length=0;
 for(const [c,longitudinal,speed] of [[a,0,250],[b,(a.length+b.length)/2+1,60]]){
  Object.assign(c,{x:point.x+longitudinal*fx,y:point.y+longitudinal*fy,a:heading,p:phase,lastP:phase,routeStableP:phase,auditP:phase,auditTravel:0,done:false,onBridge:false,jump:0,tableFalling:0,boxTransit:0,bridgeFalling:0,respawnGrace:0,speed,steer:0,hitVX:0,hitVY:0,hitYaw:0,skidVX:0,skidVY:0,oilSpin:0,offtrack:false,offtrackEntry:null,routePinch:null,routeResolvedNear:null,routeTrace:[],slip:0});
  c.lastValidPosition={x:c.x,y:c.y,a:c.a,p:phase,laps:c.lapsCompleted,flags:c.flags.slice()};
 }
 const states=[api.state()],cars=[a,b].map(c=>({profile:{id:c.profile.id,mass:c.profile.mass},length:c.length,width:c.width}));let authMax=0;
 for(let i=0;i<72;i++){
  for(const [j,c] of [[0,a],[1,b]]){const target=G.punto((c.routeStableP??c.p)+.02);api.input(j,{steer:Math.max(-1,Math.min(1,K.angleDiff(Math.atan2(target.y-c.y,target.x-c.x),c.a)*3)),gas:true,brake:false});}
  api.step(1);const s=api.state();if(i%3===2)states.push(s);
  authMax=Math.max(authMax,overlap(box(cars[0],s.cars[0],false),box(cars[1],s.cars[1],false)));
 }
 return {states,cars,authMax};
}
test('real authoritative 3D online engine rear impact and replay of delayed 20Hz packets through both clients',()=>{
 const {states,cars,authMax}=realEngine(),contacts=states.at(-1).contacts;
 A(contacts.impulses>0);A(contacts.events.some(e=>e.type==='rear-end'));A(authMax<.02,'authoritative overlap '+authMax);
 const first=states[0].tick,all=states.map((s,i)=>({arrival:(s.tick-first)*1000/60+55+(i%3===0?45:0),s}));let visibleBefore=0,oldMax=0,newMax=0;
 for(const base of ['site/','site/lab-r22d/']){
  const {N}=load(base);const frames=[[],[]],fresh=cars.map(c=>({...c})),prior=cars.map(c=>({...c}));let next=0;
  for(let k=0;k<72;k++){
   const now=k*1000/60;
   while(next<all.length&&all[next].arrival<=now){const {s}=all[next++];s.cars.forEach((v,i)=>{const f={x:v.x,y:v.y,a:v.a,s:v.s,ms:(s.tick-first)*1000/60,vx:(v.svx||0)+(v.hvx||0),vy:(v.svy||0)+(v.hvy||0),visual:{jump:v.j,jumpTotal:v.jt,height:v.height,onBridge:!!v.db}};frames[i].push(f);fresh[i].netState=prior[i].netState=v;});}
   if(!next)continue;
   for(let i=0;i<2;i++){
    const pose=N.pose(frames[i],now+(i===0?40:-125),100,i===0);const v={...pose.visual,x:pose.x,y:pose.y,a:pose.a,speed:pose.s};
    fresh[i].netRender={...v};prior[i].netRender={...v};
   }
   visibleBefore=Math.max(visibleBefore,penetration(...fresh));oldProject(base,prior,1/60);oldMax=Math.max(oldMax,penetration(...prior));
   N.smoothVisualSeparation(fresh,1/60);newMax=Math.max(newMax,penetration(...fresh));
  }
 }
 console.log('real engine contacts',contacts.impulses,'authoritative max',authMax.toFixed(3),'raw mesh penetration',visibleBefore.toFixed(2),'old client max',oldMax.toFixed(2),'new client max',newMax.toFixed(3));
 A(visibleBefore>10);A(oldMax>4);A(newMax<.001);
});
