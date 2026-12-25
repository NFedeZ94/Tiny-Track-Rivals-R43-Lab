'use strict';
// Bagno Sprint in 3D on the owner's final map (R5-G4.1): what holds a car and what does not, the foam bridge that a rubber duck keeps shut, the water,
// the toothbrush with its funnel ramp, the jar of bath pearls of the last lap.
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const {root}=require('./shipped.cjs');
const read=f=>fs.readFileSync(path.join(root,f),'utf8'),T3='src/client/main/tracks/',CORE='src/client/main/core/06-game-legacy/';
function world(){
  const w=vm.createContext({console,TTRBathVisuals:{drawn:0,render(){this.drawn++;},drawBottle:()=>'first map'},
    TTREnvironmentEvents:{branchHazard:()=>false,bridgeWaterLevel:()=>0},TTRRaceDrivers:{avoidOil:(c,r,s,target)=>({target,slow:false})}});w.window=w;
  for(const f of ['src/shared/core/engine+main+r22d/01-core.js','src/shared/tracks/engine+main+r22d/15-box-biliardo-track.js',
    'src/shared/tracks/engine+main+r22d/16-desk-drift-track.js','src/shared/tracks/main+r22d/16b-desk-drift-rules.js',
    'src/shared/tracks/engine+main+r22d/17-bagno-sprint-track.js','src/shared/core/engine+main+r22d/17b-bagno-sprint-rules.js',
    ...['16c-desk-drift-s31','17c-bagno-sprint-g41','70a-cordoli-colazione','70a-cordoli-biliardo','70a-cordoli-scrivania','70a-cordoli-bagno','70b-suoni-3d',
      '70c-scrivania-3d','70f-bagno-3d','70-regole-3d'].map(n=>T3+n+'.js')])vm.runInContext(read(f),w,{filename:f});
  return w;
}
const W=world(),{TTRCore:K,TTRBathG41:G41,TTRRegole3D:R,TTRBagno3D:Q,TTRSuoni3D:SU}=W,M=W.TTRCordoli3D['bagno-sprint'],{track:D,rules:DR}=G41;
Object.assign(globalThis,{TTRCore:K,TTRBathG41:G41}); // the scene files read the track from the game
const scene=f=>import(path.join(root,'palco3d/bagno-sprint',f+'.js'));
const car=o=>({id:0,x:0,y:0,a:0,speed:0,jump:0,jumpCd:0,hitVX:0,hitVY:0,skidVX:0,skidVY:0,lapsCompleted:0,p:.1,flags:[false,false,false],width:35,length:45,
  profile:K.profiles[0],...o});
function race(cars,props=[],more={}){const r={trackId:'bagno-sprint',mode:'race',time:10,cars,player:cars[0],recoveryHistory:[],oils:[],...more};r.regole3d=R.crea(r,props);return r;}
const [WX,WY]=M.acqua,WR=D.pool.rx,wet=(x,y)=>Math.hypot(x-WX,y-WY)<WR;
const heard=(r,seconds)=>{const h=[],from=r.time;for(let i=0;i<=seconds*60;i++){r.time=from+i/60;R.passo(r,{sfx:n=>h.push([n,+(r.time-from).toFixed(2)])});}return h;};
// Drives a car with the rules of the road, step by step: straight on, or turning as `wheel` says.
function drive(c,r,steps,wheel=()=>0){const log=[];for(let i=0;i<steps;i++){const old={x:c.x,y:c.y};r.time+=1/60;c.a+=wheel(c)/60;
  c.x+=(Math.cos(c.a)*c.speed+c.hitVX)/60;c.y+=(Math.sin(c.a)*c.speed+c.hitVY)/60;c.hitVX*=.9;c.hitVY*=.9;c.jump=Math.max(0,c.jump-1/60);c.jumpCd=Math.max(0,c.jumpCd-1/60);
  const ok=Q.ambiente(c,old,1/60,r,(q,why)=>{log.push('recover '+why);return false;},{sfx:n=>log.push(n)});
  log.push({x:c.x,y:c.y,on:!!c.onBridge,brush:!!c.spazzola3d,p:c.routeStableP});if(!ok)break;}return log;}
const foam=(t,v=0,o={})=>{const q=D.shortcutPoint(t),a=D.shortcutTangent(t);return car({x:q.x-Math.sin(a)*v,y:q.y+Math.cos(a)*v,a,speed:230,p:D.entry,routeStableP:D.entry-.002,
  shortcutEntered:0,shortcutCompleted:0,...o});};
const along=c=>{const b=D.shortcutNearest(c),m=D.shortcutPoint(Math.min(1,b.t+.08)),e=Math.atan2(m.y-c.y,m.x-c.x)-c.a;return Math.max(-3.4,Math.min(3.4,Math.atan2(Math.sin(e),Math.cos(e))*6));};
const B=D.brush,AX=Math.atan2(B.Q.y-B.P.y,B.Q.x-B.P.x);
const brush=(u,v=0,o={})=>car({x:B.P.x+Math.cos(AX)*u*B.length-Math.sin(AX)*v,y:B.P.y+Math.sin(AX)*u*B.length+Math.cos(AX)*v,a:AX,speed:200,
  p:B.start+(B.end-B.start)*u,routeStableP:B.start+(B.end-B.start)*u,...o});

test('Bagno Sprint has two maps: the new one is the owner\'s, figure by figure, and only races seen in 3D use it',()=>{
  // figures read from the package TTR-16-Circuiti-per-Claude-S3_1-Legends-R12, TTR-Bagno-Sprint-R5-G4.1.html
  assert.deepEqual([D.world.w,D.world.h,D.laneHalf,D.points.length,D.anchors.length],[3600,2500,126,640,30]);
  assert.deepEqual([D.length,D.entry,D.exit,D.shortcutLength,B.start,B.end].map(v=>+v.toFixed(4)),[7817.4925,.5036,.7232,1321.3662,.1651,.3099]);
  assert.deepEqual([...D.soaps,...D.bottles].map(o=>[o.x,o.y,o.r].join()),['1440,504,65','1890,284,64','648,891,112','3454,1590,105','417,1767,100']);
  assert.deepEqual([D.pool.x,D.pool.y,D.pool.rx],[1840,1366,396]);
  // as it loads, and after every race in 2D, the game is on the old map; the switch moves track and rules together, there and back, and only for this circuit
  const old=W.TTRBathTrack,rules=W.TTRBathRules,desk=W.TTRDeskTrack;assert.notEqual(old,D);assert.equal(R.pista('bagno-sprint',false),old);assert.equal(R.pista('bagno-sprint',true),D);
  assert.equal(R.mappa('bagno-sprint',true),D);assert.deepEqual([W.TTRBathTrack===D,W.TTRBathRules===DR,W.TTRDeskTrack===desk],[true,true,true]);
  assert.equal(R.mappa('desk-drift',true).world.w,4300);assert.deepEqual([W.TTRBathTrack===old,W.TTRBathRules===rules],[true,true],'one new map at a time');
  assert.equal(R.mappa('colazione-turbo',true),null,'a circuit with one map only');assert.deepEqual([W.TTRBathTrack===old,W.TTRDeskTrack===desk],[true,true]);
  // both pages read the map again at every race
  for(const page of ['main','r22d']){const F=`src/client/${page}/core/06-game-legacy/`,show=read(F+'12-showroom-ui-and-camera.jsfrag');
    assert.match(read(F+'01-state-diagnostics-01.jsfrag'),/\nlet Bath=window\.TTRBathTrack;/);
    assert.match(show,/const map=window\.TTRRegole3D\?\.mappa\(next,seen3D\)\|\|null;Bath=window\.TTRBathTrack;\s*if\(next===circuitId&&preparedCircuitId===next&&\(!map\|\|map===D\)\)return;/,page);}
});
test('a 3D race does not draw the first map under the new objects; should WebGL go away halfway, the 2D drawing is the one of the new map',()=>{
  const w=world(),R=w.TTRRegole3D,first=w.TTRBathVisuals;R.mappa('bagno-sprint',true);const quiet=w.TTRBathVisuals;quiet.render();assert.equal(first.drawn,0);assert.equal(quiet.drawBottle(),'first map');
  R.veste('bagno-sprint',true);assert.equal(w.TTRBathVisuals,quiet,'not there yet: nothing changes');
  const f=T3+'17d-bagno-sprint-g41-2d.js';vm.runInContext(read(f),w,{filename:f});assert.equal(w.TTRBathVisuals,quiet,'loading it changes nothing by itself');
  R.veste('bagno-sprint',true);R.veste('bagno-sprint',true);assert.equal(w.TTRBathVisuals,w.TTRBathG41Veste.TTRBathVisuals);assert.equal(typeof w.TTRBathVisuals.waterMotion,'function');
  R.mappa('bagno-sprint',false);assert.equal(w.TTRBathVisuals,first);assert.equal(w.TTRBathTrack.world.w,W.TTRBathTrack.world.w);
  assert.match(read(CORE+'07-results-loading.jsfrag'),/'bagno-sprint':'17d-bagno-sprint-g41-2d\.js\?v=/);assert.match(read('src/client/r22d/core/06-game-legacy/13b-palco-online.jsfrag'),/'bagno-sprint':'17d-bagno-sprint-g41-2d\.js\?v=/);
});
test('the bathroom has the 3D rules; the two bars of soap stay where the map puts them, everything else solid is what the scene draws',()=>{
  assert.equal(R.supportato('bagno-sprint'),true);const props=D.props.map(o=>({...o})),soaps=props.filter(o=>o.type==='bath-soap'),r=race([car()],props);
  assert.equal(soaps.length,2);assert.ok(soaps.every(o=>props.includes(o)&&o.solid));assert.equal(props.some(o=>o.type==='bath-bottle'),false);
  assert.equal(props.filter(o=>o.type==='palco-3d').length,M.oggetti.length);assert.equal(r.regole3d.cancello.length,3);assert.ok(r.regole3d.cancello.every(o=>o.solid));
  assert.equal(props.filter(o=>o.type==='palco-pila'&&o.solid).length,1,'the jar');
});
test('four kerbs out of five are soap bubbles; none stands on the road, in the water, on the toothbrush or against something',async()=>{
  const {posaCordoli}=await scene('cordoli'),{pezzi}=posaCordoli(),soap=pezzi.filter(o=>o.sapone).length/pezzi.length;assert.ok(soap>.77&&soap<.84,'bubbles '+soap);assert.ok(pezzi.length>130&&pezzi.length<190,String(pezzi.length));
  for(const [x,y] of M.pezzi){assert.equal(wet(x,y),false,`in the water: ${x},${y}`);const q=Q.dove({x,y});assert.ok(!q.lungo||Math.abs(q.v)>q.mezza+10,`on the toothbrush: ${x},${y}`);
    for(const [u,w,r] of [...M.oggetti,M.pila,...D.soaps.map(o=>[o.x,o.y,o.r])])assert.ok(Math.hypot(u-x,w-y)>r+12,`kerb ${x},${y} against ${u},${w}`);
    for(const o of [D.sponge,D.towel,...D.cotton]){const dx=x-o.x,dy=y-o.y,co=Math.cos(o.a),si=Math.sin(o.a);assert.ok(Math.abs(dx*co+dy*si)>o.rx+8||Math.abs(dy*co-dx*si)>o.ry+8,`kerb ${x},${y} in something soft`);}}
  for(let i=0;i<500;i++){const q=D.point(i/500);for(const [x,y] of M.pezzi)assert.ok(Math.hypot(x-q.x,y-q.y)>95,`on the road at ${i/500}`);}
  const near=M.pezzi.map((q,i)=>Math.min(...M.pezzi.map((o,j)=>i===j||M.porta.includes(i)&&M.porta.includes(j)?1e9:Math.hypot(o[0]-q[0],o[1]-q[1])))).sort((a,b)=>a-b);
  assert.ok(near[0]>38,'closest '+near[0]);assert.ok(near[near.length>>1]>70,'median '+near[near.length>>1]);
});
test('no solid object of the scene is on the road; the two bars of soap lean into it as on the map, and a lane is always free',()=>{
  for(let i=0;i<800;i++){const q=D.point(i/800);for(const [x,y,r] of [...M.oggetti,M.pila,M.resta])assert.ok(Math.hypot(x-q.x,y-q.y)>D.laneHalf+r-4,`${x},${y} at ${i/800}`);
    for(const o of D.soaps)assert.ok(Math.hypot(o.x-q.x,o.y-q.y)>o.r+35,`soap in the middle of the road at ${i/800}`);}
  for(const [x,y,r] of M.oggetti)if(wet(x,y))assert.fail('something solid in the water at '+[x,y,r]);
});
test('the water swallows whoever drives into it, on any lap; the ceramic around it does not',()=>{
  for(const open of [false,true]){const c=car({x:WX+WR+40,y:WY+90,a:Math.PI,speed:200,p:.55,routeStableP:.55}),r=race([c]);r.regole3d.aperto=open;const log=drive(c,r,60);
    assert.ok(c.tableFalling>1&&c.tableFallImpact,'sinking, without the thud of a floor');assert.ok(log.includes('tuffo'));assert.ok(wet(c.x,c.y)&&!wet(c.x+30,c.y),'at the shore: '+c.x);
    assert.equal(r.regole3d.conti.acqua,1);assert.equal(c.lastValidPosition,undefined,'it starts again from its last good place on the road');}
  const c=car({x:WX+WR+12,y:WY,a:Math.PI/2,speed:120,p:.55,routeStableP:.55}),r=race([c]);drive(c,r,12);assert.ok(!(c.tableFalling>0));
  const fly=car({x:WX+60,y:WY+100,jump:.4});assert.equal(Q.bagnato(fly,race([fly])),false,'not while in the air');
});
test('the shortcut stays shut for lap 1: the duck throws back whoever tries, squeaking, and nobody gets around it dry',()=>{
  const r=race([car()]),duck=r.regole3d.cancello;for(let i=1;i<duck.length;i++)assert.ok(Math.hypot(duck[i].x-duck[i-1].x,duck[i].y-duck[i-1].y)<duck[i].r+duck[i-1].r,'one body');
  for(const v of [-45,-20,20,45]){const at=foam(.24,v),c=foam(.03,v/2,{speed:220,physicsModern:true}),q=race([c]);let hit=0,back=0;c.a=Math.atan2(at.y-c.y,at.x-c.x); // straight at it
    for(let i=0;i<100&&!(c.tableFalling>0);i++){const old={x:c.x,y:c.y};q.time+=1/60;c.x+=(Math.cos(c.a)*c.speed+c.hitVX)/60;c.y+=(Math.sin(c.a)*c.speed+c.hitVY)/60;c.hitVX*=.95;c.hitVY*=.95;Q.ambiente(c,old,1/60,q,()=>assert.fail('restarted'),null);
      for(const o of q.regole3d.cancello)if(K.resolvePropContact(c,o,{fixed:true})){const before=Math.hypot(c.hitVX,c.hitVY);R.tocca(c,o,q);hit++;back=Math.max(back,Math.hypot(c.hitVX,c.hitVY)-before);}}
    assert.ok(hit,'touched from '+v);assert.ok(back>70,'thrown back: '+back);assert.ok(q.regole3d.pizzico,'the duck rocks');assert.ok(!c.onBridge&&!c.shortcutEntered,'not in the shortcut');assert.ok(!(c.tableFalling>0),'and dry');}
  const h=[],c=foam(.2),q=race([c]);R.tocca(c,q.regole3d.cancello[1],q);R.passo(q,{sfx:n=>h.push(n)});assert.deepEqual(h,['papera']);
  // the long way round, on the dry ceramic between the water and the rim, is a cut: the map sends the car back
  const cut=car({x:WX+430,y:WY-60,a:-Math.PI/2,speed:240,p:D.entry,routeStableP:D.entry}),qq=race([cut]);const log=drive(cut,qq,240,c=>{const e=Math.atan2(c.y-WY,c.x-WX)-Math.PI/2-c.a;return Math.atan2(Math.sin(e),Math.cos(e))*6;});
  assert.equal(log.filter(q=>typeof q==='string').join(),'recover bath-route-cut');assert.ok(cut.x>WX,'not even half way: '+cut.x);
});
test('while it is shut the mouth of the shortcut is not a place to stay: three seconds and the car goes back',()=>{
  const c=foam(.17,0,{speed:0,lastValidPosition:{x:1,y:1,p:.5,a:0}}),r=race([c]);const log=drive(c,r,60*5);assert.equal(log.filter(q=>typeof q==='string').join(),'recover fuori-3d');
  assert.ok(Math.abs(r.time-10-3)<.1,'after '+(r.time-10));assert.equal(c.onBridge,undefined);
  const pass=car({...D.point(D.entry),a:D.tangent(D.entry),speed:200,p:D.entry,routeStableP:D.entry,respawnGrace:0}),q=race([pass]);drive(pass,q,2);assert.equal(pass.respawnGrace,0,'who only drives by keeps nothing');
});
test('on lap 2 the tap opens, the current takes the duck away and the foam rises, in sight of the first car and before it gets there',()=>{
  const lead=car({id:1,p:.45}),r=race([car(),lead]);R.passo(r,null);assert.equal(r.regole3d.mossa,null,'lap 1');
  Object.assign(lead,{lapsCompleted:1,p:.4});R.passo(r,null);assert.equal(r.regole3d.mossa,null,'too early');
  lead.p=.43;const h=heard(r,1.5);assert.deepEqual(h.map(q=>q[0]),['rubinetto','papera','schiuma']);assert.ok(h.every((q,i)=>!i||q[1]>h[i-1][1]));
  assert.equal(r.regole3d.aperto,true);assert.ok(r.regole3d.cancello.every(o=>!o.solid));assert.ok(M.porta.length>5&&M.porta.every(n=>r.regole3d.via[n]>1e6),'the bubbles in front of it have burst');
  const v=300/D.length,open=.425+v*r.regole3d.durata,duck=D.shortcutPoint(.25),seen=D.point(.425+v*.4);assert.ok(Math.abs(duck.x-seen.x)/45<18.5,'in sight: '+(duck.x-seen.x)/45);
  assert.ok((D.entry-open)/v>.8,'time to decide: '+(D.entry-open)/v);
});
test('scene and rule use the same times and the same figures',async()=>{
  const {APRE,PAPERA,SBARRA,SPAZZOLA,ACQUA,PIANO,CAPI,RIVE,altaSpazzola,mezzaSpazzola}=await scene('pista'),{CADE}=await scene('perle'),rule=read(T3+'70f-bagno-3d.js'),state=read('palco3d/bagno-sprint/stato.js');
  const r=race([car({lapsCompleted:1,p:.45})]);R.passo(r,null);const t=Object.fromEntries([...r.regole3d.suoni.map(([a,b])=>[b,a]),['rubinetto',0]]);
  assert.equal(r.regole3d.durata,APRE.durata);assert.equal(t.papera,APRE.parte);assert.equal(t.schiuma,APRE.sale);assert.ok(APRE.finito-APRE.durata<.7&&APRE.finito>APRE.durata);
  assert.equal(R.pioggia('bagno-sprint').crolla,CADE.batte);assert.equal(R.pioggia('bagno-sprint').suoni.find(q=>q[1]==='vaso')[0],CADE.batte);
  assert.match(state,/AFFONDA = 1\.05, CADUTA = \.95, TONFO = \.63/);assert.match(rule,/AFFONDA = 1\.05, CADUTA = \.95/);assert.match(read(CORE+'10-simulation-and-track-catalog.jsfrag'),/c\.tableFalling<=\.63/);
  assert.ok(Math.abs(M.acqua[2]-D.pool.rx-14)<1,'the shore one sees');assert.match(rule,/RIVA = 14/);assert.deepEqual([[...M.acqua],[...M.piano]],[[ACQUA.x,ACQUA.z,ACQUA.r].map(v=>Math.round(v*45)),[PIANO.x0,PIANO.z0,PIANO.x1,PIANO.z1].map(v=>Math.round(v*45))]);assert.equal(SBARRA.length,M.cancello.length);
  assert.ok(Math.abs(PAPERA.chiude.x*45-M.cancello[1][0])<1);assert.deepEqual([CAPI[0],...RIVE,CAPI[1]].map(v=>+v.toFixed(3)),[...M.schiuma]);
  for(let u=-.06;u<1.02;u+=.007){const q=Q.dove(brush(u));if(!q.lungo)continue;assert.ok(Math.abs(q.alta-altaSpazzola(u)*45)<1.2,`height at ${u}: ${q.alta} ${altaSpazzola(u)*45}`);assert.ok(Math.abs(q.mezza-mezzaSpazzola(u)*45)<2.6,`width at ${u}`);}
  assert.ok(Math.atan(SPAZZOLA.alto/((SPAZZOLA.da-SPAZZOLA.entra)*SPAZZOLA.lungo))<.35,'a ramp a toy car climbs');
});
test('open, the foam carries a car over the water from the fork to the exit, and the lap goes on from there',()=>{
  const c=foam(.02),r=race([c]);r.regole3d.aperto=true;let last=0;const log=drive(c,r,420,q=>{if(D.shortcutNearest(q).t>.985)last++;return last>8?0:along(q);}),on=log.filter(q=>q.on);
  assert.ok(on.length>200,'on the foam for '+on.length);assert.equal(c.shortcutEntered,1);assert.equal(c.shortcutCompleted,1);assert.equal(c.onBridge,false);assert.ok(!(c.tableFalling>0));
  for(let i=1;i<on.length;i++)assert.ok(on[i].p>=on[i-1].p-1e-9,'progress never goes back');assert.ok(on.at(-1).p>D.exit-.02&&on.at(-1).p<=D.exit+1e-9);assert.ok(log.includes('landing'));
  assert.ok(on.some(q=>wet(q.x,q.y)),'there is water under the foam');
});
test('over the side of the foam there is water: down one goes, one second, and the lap starts again before the fork',()=>{
  for(const side of [-1,1]){const c=foam(.02,0,{lastValidPosition:{x:1,y:1,p:D.entry-.001,a:0}}),r=race([c]);r.regole3d.aperto=true;const log=drive(c,r,300,q=>D.shortcutNearest(q).t<.42?along(q):side*1.6);
    assert.ok(c.tableFalling>0&&log.includes('tuffo'),'sinking');assert.equal(c.onBridge,false);assert.equal(c.shortcutFailed>0,true);assert.ok(wet(c.x,c.y));
    assert.ok(c.lastValidPosition.p<D.entry-.02&&c.lastValidPosition.p>D.entry-.05,'back before the fork: '+c.lastValidPosition.p);assert.ok(D.brush.end<c.lastValidPosition.p);}
});
test('where the foam lies on the ceramic one can leave it, and it costs nothing',()=>{
  const c=foam(.02,0,{speed:120}),r=race([c]);r.regole3d.aperto=true;const log=drive(c,r,220,q=>q.onBridge?-2.6:q.shortcutEntered?0:along(q));
  assert.equal(c.shortcutEntered,1);assert.equal(c.onBridge,false);const left=log.findIndex((q,i)=>i&&log[i-1].on&&!q.on);assert.ok(left>0,'left it');
  assert.ok(!log.slice(0,left+1).includes('tuffo')&&!log.some(q=>q==='recover bath-shortcut-fall'));assert.deepEqual([c.shortcutFailed,c.shortcutCompleted],[0,0],'back on the road at the fork');
  // at the far end it is the quickest way back to the road: straight on over the dry ceramic, and the lap goes on from after the hairpin
  const d=foam(.5,0,{onBridge:true,p:.62,routeStableP:.62,shortcutEntered:1}),q=race([d]);q.regole3d.aperto=true;const way=drive(d,q,170,c=>{const b=D.shortcutNearest(c);if(b.t<.79)return along(c);const e=Math.atan2(1500-c.y,1230-c.x)-c.a;return Math.max(-3,Math.min(3,Math.atan2(Math.sin(e),Math.cos(e))*6));});
  assert.ok(!(d.tableFalling>0)&&!way.some(s=>typeof s==='string'&&s.startsWith('recover')),way.filter(s=>typeof s==='string').join());assert.deepEqual([d.onBridge,d.shortcutCompleted,d.shortcutFailed||0],[false,1,0]);
  assert.ok(d.routeStableP>D.exit&&d.routeStableP<D.exit+.05,'after the hairpin: '+d.routeStableP);assert.ok(K.nearestTrack(d,D.points).distance<D.laneHalf);
});
test('the toothbrush holds whoever is on it, as wide as it is drawn; over the side one falls on the tiles and starts again before the ramp',()=>{
  for(const v of [-40,0,40]){const c=brush(-.03,v*1.5),r=race([c]);const log=drive(c,r,60*7,q=>{const s=Q.dove(q),e=AX-q.a-s.v*.006;return Math.max(-3,Math.min(3,e*6));});
    assert.ok(!(c.tableFalling>0)&&!log.some(q=>typeof q==='string'&&q.startsWith('recover')),'across from '+v);assert.ok(log.filter(q=>q.brush).length>250);assert.equal(c.spazzola3d,false,'and off at the other end');}
  for(const side of [-1,1]){const c=brush(-.03),r=race([car({id:7}),c]);c.id=1;const log=drive(c,r,300,q=>Q.dove(q).u>.4?side*2:0);assert.ok(c.tableFalling>.9&&c.tableFalling<1);assert.equal(c.tableFallImpact,false,'there is a floor: a thud');
    assert.equal(r.regole3d.conti.spazzolino,1);assert.ok(Math.abs(Math.abs(Q.dove(c).v)-Q.dove(c).mezza-9)<6,'just over the edge: '+Q.dove(c).v);assert.ok(c.bathRejoinUntil>r.time,'a CPU driver takes it easy next time');assert.ok(!log.includes('tuffo'));}
});
test('the ramp is a funnel: its two rubber rails lead to the middle, from the side it is a wall, and its low end can be left',()=>{
  for(const v of [-118,-70,70,118]){const c=brush(-.06,v,{speed:260}),r=race([c]);let most=0;drive(c,r,46,q=>{const s=Q.dove(q);if(s.lungo&&q.spazzola3d)most=Math.max(most,Math.abs(s.v)-s.mezza);return 0;});
    assert.equal(c.spazzola3d,true,'up the ramp from '+v);assert.ok(Math.abs(Q.dove(c).v)<42,'led to the middle: '+Q.dove(c).v);assert.ok(most<4,'never through the rail: '+most);assert.ok(!(c.tableFalling>0));}
  const c=brush(.09,120,{a:AX-Math.PI/2,speed:120}),r=race([c]);let least=1e9;for(let i=0;i<50;i++){const old={x:c.x,y:c.y};c.x+=Math.cos(c.a)*2;c.y+=Math.sin(c.a)*2;Q.ambiente(c,old,1/60,r,()=>false,null);const s=Q.dove(c);least=Math.min(least,Math.abs(s.v)-s.mezza);}
  assert.ok(least>17,'stopped by its side: '+least);assert.notEqual(c.spazzola3d,true);
  const low=brush(.985,60,{a:AX+Math.PI/2,speed:150}),q=race([low]);const log=drive(low,q,40);assert.ok(!(low.tableFalling>0),'the end of the ramp down is low: one just drives off it');assert.equal(low.spazzola3d,false);assert.ok(log.length>=30);
});
test('the wall with the mirror stops a car, and over the front of the shelf the lap starts again',()=>{
  const c=car({x:1500,y:150,a:-Math.PI/2,speed:260,p:.1,routeStableP:.1}),r=race([c]);for(let i=0;i<40;i++){const old={x:c.x,y:c.y};c.x+=Math.cos(c.a)*c.speed/60;c.y+=(Math.sin(c.a)*c.speed+c.hitVY)/60;c.hitVY*=.9;Q.ambiente(c,old,1/60,r,()=>false,null);assert.ok(c.y>=M.piano[1]+17,String(c.y));}
  assert.equal(R.oltre(car({x:1800,y:2300}),r),false);assert.equal(R.oltre(car({x:1800,y:2400}),r),true);assert.equal(R.di(r,'vuoto'),undefined,'it starts again at once');
});
test('the CPU ignores the shortcut while it is shut, may still choose it if it opens in time, and otherwise waits for the next lap',()=>{
  const near=(at,o)=>{const q=D.point(at);return car({id:1,x:q.x,y:q.y,a:D.tangent(at),speed:200,p:at,routeStableP:at,deskTry:true,...o});},s={pace:1,pass:0};
  const c=near(D.entry-.03),r=race([car(),c]);Q.guida(c,r,s);assert.equal(c.deskTry,false);assert.equal(c.deskChoiceVisit,undefined,'still time to choose');
  const late=near(D.entry-.005);Q.guida(late,r,s);assert.equal(late.deskTry,false);assert.equal(late.deskChoiceVisit,'0:0','too late for this lap');
  const far=near(.8,{id:2,deskTry:false,lapsCompleted:1});Q.guida(far,r,s);assert.equal(far.deskChoiceVisit,undefined,'away from the fork nothing is decided');
  r.regole3d.aperto=true;let tries=0;for(let i=0;i<60;i++){const q=near(D.entry-.03,{id:1+i%6,deskTry:false});r.cars=[q];Q.guida(q,r,s);if(q.deskTry)tries++;}assert.ok(tries>50,'open, a good driver goes for it: '+tries);
  assert.match(read('src/client/main/ai/07c-race-driver-logic.js'),/const own=race\.regole3d&&window\.TTRRegole3D\.di\(race,'guida'\);if\(own\)return own\(c,race,s\);/);
});
test('soap bubbles fall on the road, never in the water, on the toothbrush or on the towel one jumps from',()=>{
  const at=(p,s)=>{const q=D.point(p),a=D.tangent(p);return {p,a,x:q.x-Math.sin(a)*s,y:q.y+Math.cos(a)*s};};
  const defs=[{kind:'water',x:1840,y:1260},...[[.55,42],[.82,-42]].map(([p,s])=>({kind:'soap',rx:62,ry:34,...at(p,s)}))],r={environmentEvents:{defs}},ids=defs.slice();
  assert.ok(D.inSoft(defs[2],D.towel,30),'the game would drop one on the towel');assert.equal(Q.eventi(r),true);assert.deepEqual(r.environmentEvents.defs,ids,'same list, same order');assert.deepEqual([defs[1].p,defs[2].p],[.55,.878]);
  for(const d of defs.slice(1))for(let i=0;i<24;i++){const b=i/24*6.283,u=Math.cos(b)*62,v=Math.sin(b)*34,x=d.x+u*Math.cos(d.a)-v*Math.sin(d.a),y=d.y+u*Math.sin(d.a)+v*Math.cos(d.a);
    const on=Q.dove({x,y});assert.ok(!wet(x,y)&&(!on.lungo||Math.abs(on.v)>300)&&!D.inSoft({x,y},D.towel,30)&&K.nearestTrack({x,y},D.points).distance<D.laneHalf,`soap at ${d.p}`);}
  assert.equal(Q.eventi({}),false,'not before the events exist');
});
test('an oil slick on the toothbrush is gone after the first car that slides on it; on the road it stays',()=>{
  const oil=Q.circuito.olio,a=DR.markOil(car(),{...brush(.5),t:9}),b=DR.markOil(car(),{...D.point(.9),t:9});for(const o of [a,b])oil.preso(car(),o);assert.ok(a.t<.5);assert.equal(b.t,9);
});
test('on the last lap the jar tips over beside the road and goes on stopping cars where it lies',()=>{
  const lead=car({id:1,lapsCompleted:2,p:.36}),props=[],r=race([car({x:2700,y:1300}),lead],props),jar=props.find(o=>o.type==='palco-pila');R.passo(r,null);assert.equal(r.regole3d.pioggia,null);
  lead.p=.38;const h=heard(r,4).map(q=>q[0]).filter(n=>!['rubinetto','papera','schiuma'].includes(n));assert.equal([...new Set(h)].join(),'vetro,vaso,perle,plop');assert.ok(jar.solid,'still something you cannot drive through');assert.equal([jar.x,jar.y,jar.r].join(),[...M.resta].join());
});
test('the pearls roll over the rim, down across the road and into the water; twenty stay in the jar, and the road never fills up',async()=>{
  const {creaPerle,muoviPerle,CADE,QUANTE,DENTRO}=await scene('perle'),{VASO,ACQUA,LIVELLO,conca}=await scene('pista');let s=9;const dice=()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296;};
  assert.ok(QUANTE-DENTRO<=40,'the owner wants few things on the road');const l=creaPerle(dice);for(let i=0;i<30;i++)muoviPerle(l,null,1/60,[]);assert.ok(l.every(o=>o.dentro&&Math.hypot(o.x-VASO.x,o.z-VASO.z)<VASO.r),'in the jar');
  let most=0;for(let i=0;i<60*12;i++){muoviPerle(l,i/60,1/60,[]);const road=l.filter(o=>!o.dentro&&K.nearestTrack({x:o.x*45,y:o.z*45},D.points).distance<D.laneHalf).length;most=Math.max(most,road);
    for(const o of l)if(!o.dentro&&!o.via)assert.ok(o.y-o.r>Math.min(conca(o.x,o.z),LIVELLO-.4)-.05,`pearl ${o.i} under the ceramic`);}
  assert.equal(l.filter(o=>o.dentro).length,DENTRO);assert.ok(most>8&&most<=QUANTE-DENTRO,'on the road at once: '+most);const out=l.filter(o=>!o.dentro),wetOnes=out.filter(o=>Math.hypot(o.x-ACQUA.x,o.z-ACQUA.z)<ACQUA.r);
  assert.ok(wetOnes.length>out.length*.7,'most of them end up in the water: '+wetOnes.length);const lying=l.filter(o=>o.dentro);assert.ok(lying.every(o=>o.y<1.2&&o.y>=o.r-.001),'the others lie on the side of the jar');
  // a car drives through: the pearls in front of it move, and it is never slowed down (the scene does not know how)
  const k=creaPerle(dice);for(let i=0;i<60*2.6;i++)muoviPerle(k,i/60,1/60,[]);const q=k.find(o=>!o.dentro&&o.y<conca(o.x,o.z)+1),c={rx:q.x-2.4,rz:q.z,ra:0,vxu:7,vzu:0,lungo:1};let far=0;for(let i=0;i<40;i++){c.rx+=7/60;muoviPerle(k,2.6+i/60,1/60,[c]);far=Math.max(far,Math.hypot(q.vx,q.vz));}
  assert.ok(Number.isFinite(far));assert.ok(CADE.batte<CADE.svuota);
});
test('no wheel is ever below what you see of the bathroom: brush, ramps, rim, basin, towel, sponge, cotton, foam',async()=>{
  const {terra,pendenza,alza,ruote}=await import('../palco3d/motore/appoggio.js'),P=await scene('pista');
  const b=fs.readFileSync(path.join(root,'assets/main/palco3d/auto/scatto.bin')),n=b.readUInt32LE(4),p=new Float32Array(n*3);for(let i=0;i<n;i++)for(let j=0;j<3;j++)p[i*3+j]=b.readInt16LE(20+i*16+j*2)/8192;const T4=ruote(p);
  // what is drawn at a point: the bowl, and on it the things lying there, each with its own thickness
  const soft=(o,x,z)=>{const {u,v}=P.locale(o,x,z),r=.55,du=Math.abs(u)-(o.l/2-.1-r),dv=Math.abs(v)-(o.w/2-.1-r);return du<=0&&Math.abs(v)<o.w/2-.1||dv<=0&&Math.abs(u)<o.l/2-.1||Math.hypot(Math.max(0,du),Math.max(0,dv))<r;};
  const drawn=(x,z)=>{const s=P.lungoSpazzola(x,z);if(P.suSpazzola(s.u,s.v))return P.altaSpazzola(s.u);const t=P.locale(P.TELO,x,z);if(Math.abs(t.v)<P.TELO.w/2&&Math.abs(t.u)<P.TELO.l/2)return P.altoTelo(t.u,t.v);
    for(const o of [P.SPUGNA,...P.COTONE])if(soft(o,x,z))return P.conca(x,z)+o.h;return P.conca(x,z);};
  let worst=0,where='';const places=[];for(let s=0;s<D.length;s+=6){const p=s/D.length,q=D.point(p),a=D.tangent(p);for(const v of [-90,-45,0,45,90])places.push([(q.x-Math.sin(a)*v)/45,(q.y+Math.cos(a)*v)/45,a]);}
  for(const o of [P.SPUGNA,P.TELO,...P.COTONE])for(let x=o.x-o.l*.6;x<o.x+o.l*.6;x+=.39)for(let z=o.z-o.w*.8;z<o.z+o.w*.8;z+=.43)for(const a of [0,.9,2.3])places.push([x,z,a]);
  const check=(x,z,a,suolo,seen)=>{const t=terra(T4,x,z,a,suolo),{bec,rol}=pendenza(T4,t),h=suolo(x,z),up=alza(T4,x,h,z,a,rol,bec,suolo);
    for(const {a:f,b:g} of T4){const cs=Math.cos(a),sn=Math.sin(a),u=f*Math.cos(bec),w=f*Math.sin(bec)*Math.sin(rol)+g*Math.cos(rol),X=x+cs*u-sn*w,Z=z+sn*u+cs*w,y=h+up+f*Math.sin(bec)*Math.cos(rol)-g*Math.sin(rol),d=seen(X,Z)-y;
      if(seen(X,Z)-h<.42&&d>worst){worst=d; // higher than that it is a wall beside the car, not a support
        where=`${(X*45).toFixed(0)},${(Z*45).toFixed(0)}`;}}};
  for(const [x,z,a] of places)check(x,z,a,P.terreno,drawn);assert.ok(worst<.035,`a wheel sinks by ${worst} at ${where}`);
  // on the finished foam bridge
  worst=0;const ground=(x,z)=>P.suSchiuma(x,z,true)??P.terreno(x,z);for(let t=.08;t<.92;t+=.004)for(const v of [-34,0,34]){const c=foam(t,v);check(c.x/45,c.y/45,c.a,ground,ground);}assert.ok(worst<.035,`on the foam by ${worst} at ${where}`);
});
test('every sound of the bathroom exists, and the countdown is given by the lights of the race, never by things in the room',()=>{
  const rule=read(T3+'70f-bagno-3d.js'),asked=[...rule.matchAll(/(?:suoni: \[(.*?)\]\]|cordolo: \[(.*?)\]|suono: '(\w+)'|sfx\('(\w+)'\))/gs)].flatMap(m=>[...m[0].matchAll(/'(\w+)'/g)].map(q=>q[1]));
  assert.ok(asked.length>=14,asked.join());for(const n of asked)assert.ok(SU.ha(n)||n==='landing',n);
  for(const f of ['scena','mondo','mosse','stato'])assert.doesNotMatch(read(`palco3d/bagno-sprint/${f}.js`),/semafor|g\.via\b/,f);
});
