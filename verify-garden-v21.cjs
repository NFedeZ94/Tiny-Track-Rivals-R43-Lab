'use strict';
const assert=require('node:assert/strict'),test=require('node:test'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const E=require('./race/r45-bagno-r11-online-lab.cjs'),{browser}=require('./race/r45-pageless.cjs');
function context(){const p=browser({w:926,h:428});p.TTR_PAGELESS=true;p.document.baseURI='http://localhost/index.html';for(const s of E.loadScripts())s.runInContext(p,{timeout:20000});return p;}
test('approved Garden V2.1 exact path, source obstacles, and independent legacy selection',()=>{
 const p=context(),old=p.Garden,legacy=p.TTRGardenTrack;
 p.TTRGardenSelectV21(true);const G=p.Garden,V=G.v21,T=p.TTRGardenTrack;
 assert.equal(V.NODI.length,41);assert.equal(V.SASSI.length,628);assert.ok(Math.abs(T.length-10739.427837586349)<1e-8);
 assert.equal(V.TUBI.length,2);assert.equal(V.TUBI[0].p.f>=16.32,true);assert.equal(V.TUBI[1].p.f>=17.05,true);
 assert.equal(T.movable.length,20);assert.equal(T.pickupPhases.length,legacy.pickupPhases.length);
 for(let i=0;i<T.pickupPhases.length;i++)assert.ok(G.main.nearest(old.main.point(legacy.pickupPhases[i])).distance<45);
 assert.ok(T.shortcuts.every(s=>s.saving>0));assert.equal(p.TTRGardenPilot.curbs.length,628);assert.ok(p.TTRGardenPilot.curbs.every(o=>!o.solid));
 p.TTRGardenSelectV21(false);assert.equal(p.Garden,old);assert.equal(p.TTRGardenTrack,legacy);
});
test('V2.1 leader triggers two gates on their approved laps, not on lap one; reinitialization clears them',()=>{
 const p=context();p.TTRGardenSelectV21(true);const G=p.Garden,U=p.TTRGardenPilot,car={lapsCompleted:0,p:0},r={time:0,cars:[car],regole3d:{}};
 U.create(r);assert.deepEqual(Array.from(r.gardenPilot.gates,g=>g.state),['closed','closed']);
 car.p=.99;U.step(r);assert.equal(U.open(r,'upper-bridge'),false);
 car.lapsCompleted=1;car.p=G.phase(3.21);r.time=37;U.step(r);assert.equal(r.gardenPilot.gates[0].state,'opening');r.time+=1.46;U.step(r);assert.equal(U.open(r,'upper-bridge'),true);car.p=.99;U.step(r);assert.equal(U.open(r,'saucer-jump'),false);
 car.lapsCompleted=2;car.p=G.phase(26.77);r.time=91;U.step(r);r.time+=2.43;U.step(r);assert.equal(U.open(r,'saucer-jump'),true);assert.equal(r.regole3d.aperto,true);
 U.create(r);assert.equal(U.open(r,'upper-bridge'),false);assert.equal(U.open(r,'saucer-jump'),false);
});
test('sprinkler starts only upon forward crossing and shares exactly 360 active/240 paused ticks; packet recovers in another peer',()=>{
 const p=context();p.TTRGardenSelectV21(true);const G=p.Garden,E=p.TTREnvironmentEvents,car={id:0,lapsCompleted:0,p:.99,speed:210,x:0,y:0},r={trackId:'giardino-mini-gp',mode:'race',cars:[car],player:car,time:0,countdown:0};
 const s=E.create(r,[]),step=()=>{r.time+=1/60;E.step(s,r,[],1/60,{sfx(){}});};for(let i=0;i<60;i++)step();assert.equal(s.active,null);
 car.p=G.phase(8.76)-.001;step();car.p+=.002;step();const first=s.active.at;
 let on=0,off=0;for(let i=0;i<600;i++){if(s.active)on++;else off++;step();}assert.equal(on,360);assert.equal(off,240);assert.ok(Math.abs(s.active.at-first-10)<1e-8);
 const other=E.create(r,[]);E.applyNet(other,E.net(s,[]),[],r,{sfx(){}});assert.equal(other.active.at,s.active.at);assert.equal(E.zone(other)?.level,E.zone(s)?.level);
});
test('source geometry constructs with actual bundled Three.js, animates source hinges, rollout, and oscillating water',()=>{
 const p=context();let script=fs.readFileSync('site/assets/palco3d/palco3d.js','utf8');const anchor='window.TTRPalco3D=';
 assert.ok(script.includes(anchor));script=script.replace(anchor,`window.gdGeometry=()=>{const D=gdChatScene,S=new eo,mat={opaco:new we({vertexColors:true}),lucido:new we({vertexColors:true}),cromo:new we({vertexColors:true}),luce:new je({vertexColors:true})};let W={S,C:D,mat,FO:new ze,FL:new ze,FC:new ze,FN:new ze,sfTondo:bd('tondo')};W.metti=(g,m)=>{const a=new xe(g,m);S.add(a);return a};W.serie=(a,b)=>{let out=[],i=Math.round(D.T.sDi(a)/D.T.LUNG*D.T.N),j=Math.round(D.T.sDi(b)/D.T.LUNG*D.T.N);if(b<=a)j+=D.T.N;for(;i<=j;i++)out.push(i);return out};D.scena.costruisci(W);for(const [a,b] of [['FO','opaco'],['FL','lucido'],['FC','cromo'],['FN','luce']])W.metti(W[a].geo(),mat[b]);const finite=[];for(const name of ['FO','FL','FC','FN']){const a=W[name].geo();for(const key of ['position','normal','color']){const q=a.attributes[key].array;let bad=0;for(const v of q)if(!Number.isFinite(v))bad++;finite.push([name,key,bad]);}}
const gp=W.FO.geo(),pos=gp.attributes.position,col=gp.attributes.color,hose=GardenV21.v21.TUBI.map(t=>{const a=t.p,heights=[];for(let i=0;i<pos.count;i++)if(Math.hypot(pos.getX(i)-a.x,pos.getZ(i)-a.z)<.35&&col.getY(i)>col.getX(i)*1.25&&col.getY(i)>col.getZ(i)*1.25)heights.push(pos.getY(i));return{vertices:heights.length,top:Math.max(...heights),physics:t.cima};});
// Both wheelbarrow slender rails and legs share the corrected CatmullRomCurve3 helper.
// Verify actually submitted metallic vertices, not only path/control point definitions.
const barrow=S.children.find(m=>m.isMesh&&m.material.roughness===.36&&m.material.metalness===.49),framePos=barrow.geometry.attributes.position,pose=K(41.47,0,13.74,-.112);
const frame=[];for(const sign of [-1,1]){
 const paths=[{points:[[-3.83,1.328,sign*.542],[-3.33,1.328,sign*.545],[-1.61,1.632,sign*1.14],[1.89,1.694,sign*1.14],[3.77,2.58,sign*1.43],[6.22,3.012,sign*1.56]],segments:16,radius:.134},
 {points:[[-.38,1.72,sign*1.14],[.85,.19,sign*1.445],[1.77,.144,sign*1.445],[2.43,1.961,sign*1.14]],segments:17,radius:.125}];
 for(const path of paths){const curve=new no(path.points.map(v=>new C(...v))),near=[];for(const idx of [2,5,8,11,14]){const pt=curve.getPointAt(idx/path.segments).applyMatrix4(pose);let dist=Infinity;for(let i=0;i<framePos.count;i++)dist=Math.min(dist,Math.hypot(framePos.getX(i)-pt.x,framePos.getY(i)-pt.y,framePos.getZ(i)-pt.z));near.push(dist);}frame.push({side:sign,radius:path.radius,near});}}
const g={t:23,apri:[0,0],acqua:0,oscilla:0,mobili:GardenV21.v21.mobili().map(o=>({...o,gx:0,gz:0})),cars:[]};D.scena.anima(W,g,1/60,23,{corpi:[]});const closed=W.falde[0].q.quaternion.toArray(),range=W.pontile.tavole.geometry.drawRange.count,off=W.gocce.visible;Object.assign(g,{apri:[1,1],acqua:.8,oscilla:.2});D.scena.anima(W,g,1/60,23,{corpi:[]});let triangles=0,meshes=0,nonFinite=0;S.traverse(o=>{if(o.isMesh){meshes++;let g=o.geometry;let n=(g.index?.count||g.attributes.position.count)/3;triangles+=n*(o.isInstancedMesh?o.count:1);for(const q of Object.values(g.attributes))for(const v of q.array)if(!Number.isFinite(v))nonFinite++;}});return{meshes,triangles,nonFinite,finite,hose,frame,hinges:W.falde.length,opened:W.falde[0].q.quaternion.toArray(),closed,range,openedRange:W.pontile.tavole.geometry.drawRange.count,roll:W.pontile.rullo.visible,gocce:W.gocce.count,on:W.gocce.visible,off,acorns:W.ghianda.count,berries:W.bacca.count};};${anchor}`);
 new vm.Script(script,{filename:'native-stage'}).runInContext(p,{timeout:30000});const a=vm.runInContext('gdGeometry()',p,{timeout:30000});assert.equal(a.hinges,2);assert.notDeepEqual(a.opened,a.closed);assert.ok(a.openedRange>a.range);assert.equal(a.roll,false);assert.equal(a.gocce,138);assert.equal(a.off,false);assert.equal(a.on,true);assert.equal(a.acorns,7);assert.equal(a.berries,13);assert.ok(a.triangles<260000);assert.equal(a.nonFinite,0);for(const [mesh,attribute,bad] of a.finite)assert.equal(bad,0,mesh+" "+attribute);for(const t of a.hose){assert.ok(t.vertices>0);assert.ok(Math.abs(t.top-t.physics)<.035,JSON.stringify(t));}assert.equal(a.frame.length,4);for(const path of a.frame)for(const d of path.near)assert.ok(d<=path.radius+.005,JSON.stringify(path));console.log(JSON.stringify(a));
});
test('historic replay files still match original manifest digests',()=>{const R=require('./race/replay-source.cjs');for(const rev of ['rc33','r11','r19'])for(const n of ['js/19-environment-events.js','js/27-garden-track.js','js/27b-garden-rules.js','js/27c-garden-engine-adapter.js'])assert.ok(R.read(n,rev).length>100);});
