'use strict';
// Desk Drift in 3D on the owner's S3.1 map: what holds a car and what does not, the shortcut that a rubber band keeps closed, the ink, the way the CPU
// crosses between the two side tables, the cable, the band and the other things of the map.
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const {root}=require('./shipped.cjs');
const read=f=>fs.readFileSync(path.join(root,f),'utf8'),T3='src/client/main/tracks/';
function world(){
  const w=vm.createContext({console,TTRDeskVisuals:{drawn:0,render(){this.drawn++;},stationery:()=>'first map'}});w.window=w;
  for(const f of ['src/shared/core/engine+main+r22d/01-core.js','src/shared/tracks/engine+main+r22d/15-box-biliardo-track.js',
    'src/shared/tracks/engine+main+r22d/16-desk-drift-track.js','src/shared/tracks/main+r22d/16b-desk-drift-rules.js','src/client/main/ai/07c-race-driver-logic.js',
    ...['16c-desk-drift-s31','70a-cordoli-colazione','70a-cordoli-biliardo','70a-cordoli-scrivania','70b-suoni-3d','70c-scrivania-3d','70-regole-3d'].map(n=>T3+n+'.js')])
    vm.runInContext(read(f),w,{filename:f});
  return {w,K:w.TTRCore,S31:w.TTRDeskS31,R:w.TTRRegole3D,S:w.TTRScrivania3D,SU:w.TTRSuoni3D,M:w.TTRCordoli3D['desk-drift'],B:w.TTRBoxTrack};
}
const {w:W2,K,S31,R,S,SU,M,B}=world(),{track:D,desk:G,play:C}=S31;
Object.assign(globalThis,{TTRCore:K,TTRDeskS31:S31,TTRBoxTrack:B}); // the scene files read the track from the game
const scene=f=>import(path.join(root,'palco3d/desk-drift',f+'.js'));
const car=o=>({id:0,x:0,y:0,a:0,speed:0,jump:0,hitVX:0,hitVY:0,lapsCompleted:0,p:.1,flags:[false,false,false],width:35,length:45,profile:K.profiles[0],...o});
function race(cars,props=[]){const r={trackId:'desk-drift',mode:'race',time:10,cars,player:cars[0],recoveryHistory:[],oils:[]};r.regole3d=R.crea(r,props);return r;}
const [x0,x1,Y,HALF,TOP,RAMP]=M.righello,[WIDE,LONG]=M.rampa;
const heard=(r,seconds)=>{const h=[],from=r.time;for(let i=0;i<=seconds*60;i++){r.time=from+i/60;R.passo(r,{sfx:n=>h.push([n,+(r.time-from).toFixed(2)])});}return h;};

test('Desk Drift has two maps: the new one is the owner\'s, coordinate by coordinate, and only races seen in 3D use it',()=>{
  // figures read from the package TTR-Desk-Drift-S3.1-per-Claude, sorgenti/16-desk-drift-track.js
  assert.deepEqual([D.world.w,D.world.h,D.laneHalf,D.points.length,D.shortcutSamples.length],[4300,2550,126,640,81]);
  assert.deepEqual([D.length,D.entry,D.exit,D.shortcutLength].map(v=>+v.toFixed(4)),[11056.1933,.2546,.361,789.9876]);
  assert.deepEqual([...G.solids].map(o=>[o.id,o.x-o.l/2,o.x+o.l/2,o.y-o.w/2,o.y+o.w/2]).map(q=>q.join()),['desk,858,4300,0,2550','pad-north,55,539,150,762','pad-south,55,539,1658,2270',
    'spine,261,419,697,1723','ruler-a,474,923,396,544','ruler-b,474,923,1878,2022']);
  assert.deepEqual([...D.objects].map(o=>`${o.type} ${Math.round(o.x)},${Math.round(o.y)}`),['desk-highlighter 1675,690','desk-eraser 2085,1090','desk-pencil 2500,1450','desk-eraser 3670,1268',
    'desk-pencil 1380,1854','desk-eraser 1668,366','desk-sharpener 2517,875']);
  assert.deepEqual([...D.movable].map(o=>`${o.type} ${Math.round(o.x)},${Math.round(o.y)}`),['desk-eraser 3510,1293','desk-eraser 1933,938','desk-sharpener 3022,1994','desk-tape 4034,1052']);
  assert.deepEqual([C.wire[0],C.wire.at(-1),C.loop[0]].map(q=>[...q].join()),['3796,1791','3550,1040','2634,540']);
  // as it loads, and after every race in 2D, the game is on the old map; the switch moves track, falls and rules together, there and back
  const old=W2.TTRDeskTrack,rules=W2.TTRDeskRules;assert.equal(old.world.w,3850);assert.equal(R.pista('desk-drift',false),old);assert.equal(R.pista('desk-drift',true),D);assert.equal(W2.TTRDeskPlay,undefined);
  assert.equal(R.mappa('desk-drift',true),D);assert.deepEqual([W2.TTRDeskTrack===D,W2.TTRR45Desk===G,W2.TTRDeskRules===S31.rules,W2.TTRDeskPlay===C],[true,true,true,true]);
  assert.equal(R.mappa('desk-drift',false),old);assert.equal(W2.TTRDeskRules,rules);assert.equal(W2.TTRDeskPlay,undefined);
  // the page asks for the new map only when the race is going to be seen in 3D
  const F='src/client/main/core/06-game-legacy/',load=read(F+'07-results-loading.jsfrag'),init=read(F+'08-race-initialization-recovery-ai.jsfrag');
  assert.match(load,/selectCircuit\(selectedTrackId,ttrVista3DWanted\(mode\)\)/);assert.match(init,/selectCircuit\(selectedTrackId,ttrPalcoReady&&ttrVista3DWanted\(mode\)\)/);
  assert.match(read(F+'12-showroom-ui-and-camera.jsfrag'),/function selectCircuit\(id,seen3D=false\)/);assert.match(init,/selectCircuit\(pending\.track\)/,'recorded races: old map');
});
test('a 3D race does not draw the first map under the new objects; should WebGL go away halfway, the 2D drawing is the one of the new map',()=>{
  const {w,R}=world(),id='desk-drift',first=w.TTRDeskVisuals,old={TTRCircuitVisuals:{b:1},TTREnvironmentEvents:{c:1}},dress={TTRDeskVisuals:{},TTRCircuitVisuals:{},TTREnvironmentEvents:{}};
  Object.assign(w,old);R.mappa(id,true);const quiet=w.TTRDeskVisuals;quiet.render();assert.equal(first.drawn,0);assert.equal(quiet.stationery(),'first map');
  R.veste(id,true);assert.equal(w.TTRDeskVisuals,quiet,'not there yet: nothing changes');
  w.TTRDeskS31Veste=dress;R.veste(id,true);R.veste(id,true);for(const k in dress)assert.equal(w[k],dress[k]);
  R.mappa(id,false);assert.equal(w.TTRDeskVisuals,first);for(const k in old)assert.equal(w[k],old[k]);
});
test('the desk has the 3D rules; the pen caps, erasers and pencils of the game stay where they are, the painted clips go',()=>{
  assert.equal(R.supportato('desk-drift'),true);
  const props=[...D.props,...D.clips,...D.movable].map(o=>({...o})),before=props.filter(o=>o.type!=='desk-clip'),r=race([car()],props);
  assert.ok(before.length>10&&before.every(o=>props.includes(o)));assert.equal(props.some(o=>o.type==='desk-clip'),false);
  assert.equal(props.filter(o=>o.type==='palco-3d').length,M.oggetti.length);assert.equal(r.regole3d.cancello.length,M.cancello.length);
  assert.equal(props.filter(o=>o.type==='palco-rampa'&&!o.solid).length,2,'the two rubber ramps');
});
test('four kerbs out of five are paper clips; none hangs over the gap, stands on the road, in the ink or against something',async()=>{
  const {posaCordoli}=await scene('cordoli'),P=await scene('pista'),{pezzi}=posaCordoli(),clips=pezzi.filter(o=>o.tipo==='graffetta').length/pezzi.length;
  assert.ok(clips>.77&&clips<.83,'clips '+clips);assert.ok(pezzi.length>200&&pezzi.length<260,String(pezzi.length));
  for(const [x,y] of M.pezzi){
    assert.ok(S.regge(x,y),`over the gap: ${x},${y}`);assert.equal(S.nelLago(x,y),false,`in the ink: ${x},${y}`);
    for(const [u,w,r] of M.oggetti)assert.ok(Math.hypot(u-x,w-y)>r+14,`kerb ${x},${y} against ${u},${w}`);
    for(const o of P.CARTOLERIA){const {u,v}=P.locale(o,x/45,y/45);assert.ok(Math.abs(u)>o.l/2+.45||Math.abs(v)>o.w/2+.45,`kerb ${x},${y} against ${o.tipo}`);}
  }
  for(let i=0;i<500;i++){const q=D.point(i/500);for(const [x,y] of M.pezzi)assert.ok(Math.hypot(x-q.x,y-q.y)>95,`on the road at ${i/500}`);}
  const near=M.pezzi.map((q,i)=>Math.min(...M.pezzi.map((o,j)=>i===j?1e9:Math.hypot(o[0]-q[0],o[1]-q[1])))).sort((a,b)=>a-b);
  assert.ok(near[0]>38,'closest '+near[0]);assert.ok(near[near.length>>1]>55,'median '+near[near.length>>1]);
});
test('no solid object of the scene is on the road, except the end of the two ramps',()=>{
  for(let i=0;i<600;i++){const q=D.point(i/600);for(const [x,y,r] of [...M.oggetti,M.pila,M.resta])assert.ok(Math.hypot(x-q.x,y-q.y)>D.laneHalf+r-2,`${x},${y} at ${i/600}`);}
  // the ramps start on the road, as on the owner's map, but whoever keeps to the middle of it never meets a wall
  const wall=RAMP*16/TOP;for(const [from,to] of [[x1-LONG,x1-wall],[x0+wall,x0+LONG]])for(let i=0;i<2000;i++){const q=D.point(i/2000),d=Math.hypot(Math.max(from-q.x,0,q.x-to),Math.max(Math.abs(q.y-Y)-WIDE,0));
    assert.ok(d>40,`wall ${d.toFixed(0)} px from the centre line at ${i/2000}`);}
});
test('a car falls where the wood ends, and tables, plank and rulers hold it exactly as on the map',()=>{
  const inside=(x,y,a=0)=>!S.precipita(car({x,y,a}));
  assert.ok(inside(2300,1950),'start');assert.ok(!inside(700,1210),'between the tables');assert.ok(!inside(700,700),'beside the ruler');assert.ok(inside(700,470)&&inside(340,1210)&&inside(300,450));
  assert.ok(!inside(2000,2600),'south edge');assert.ok(!inside(2000,-460),'north edge');assert.ok(!inside(4340,1500),'east edge');assert.ok(inside(4250,1500));
  // same answer as the map's own rule, car by car, at every angle
  let n=0;for(let x=20;x<920;x+=23)for(let y=120;y<2320;y+=23)for(let k=0;k<4;k++){const c=car({x,y,a:k*.785});assert.equal(S.precipita(c),!G.fits(c),`${x},${y},${k}`);n++;}
  assert.ok(n>5000);
  assert.equal(S.precipita(car({x:700,y:1210,jump:.3})),false,'not while in the air');
});
test('the shortcut stays shut for lap 1: whoever climbs the ramp is thrown back by the rubber band',()=>{
  const c=car(),props=[],r=race([c],props),gate=r.regole3d.cancello;
  assert.ok(gate.length>12&&gate.every(o=>o.solid));
  for(let i=1;i<gate.length;i++){const a=gate[i-1],b=gate[i];assert.ok(Math.hypot(a.x-b.x,a.y-b.y)<a.r+b.r+14,'no car fits between two pieces of the band');}
  assert.ok(gate.every(o=>o.x>x1-LONG-4&&o.x<x1-RAMP),'it is stretched over the top of the ramp');
  // straight at it, from the road, in the direction of the shortcut: the page lets the band stop a car that is on the ramp
  assert.match(read('src/client/main/core/06-game-legacy/05-prop-collisions-powerups.jsfrag'),/o\.type==='palco-cancello'&&c\.onBridge\?!!o\.solid&&resolveCarObstacle\(c,o\)/);
  for(const y of [650,700,750]){const q=car({x:x1+60,y,a:Math.PI,speed:220,physicsModern:true}),rr=race([q]),band=rr.regole3d.cancello;let hit=false,back=0,high=0;
    for(let i=0;i<90;i++){const old={x:q.x,y:q.y};rr.time+=1/60;q.x+=(Math.cos(q.a)*q.speed+q.hitVX)/60;q.y+=(Math.sin(q.a)*q.speed+q.hitVY)/60;q.hitVX*=.9;q.hitVY*=.9;
      S.ambiente(q,old,1/60,rr,()=>false,null);high=Math.max(high,S.circuito.quota(q));
      for(const o of band)if(K.resolvePropContact(q,o,{fixed:true})){const v=q.hitVX;R.tocca(q,o,rr);hit=true;back=Math.max(back,q.hitVX-v);}}
    assert.ok(hit,'touched from '+y);assert.ok(q.x>x1-LONG,`stopped before the ink: ${q.x}`);assert.ok(high>TOP*.7,'up the ramp: '+high);assert.ok(!(q.tableFalling>0));
    assert.ok(rr.regole3d.pizzico,'the band vibrates');assert.ok(back>60,'and throws the car back: '+back);assert.ok(!q.shortcutEntered);}
});
test('on lap 2 the pushpin jumps, the band pulls and the ruler drops onto the ramps, in sight of the first car and before it gets there',()=>{
  const lead=car({id:1,p:.2}),r=race([car(),lead]);R.passo(r,null);assert.equal(r.regole3d.mossa,null,'lap 1');
  Object.assign(lead,{lapsCompleted:1,p:.05});R.passo(r,null);assert.equal(r.regole3d.mossa,null,'just over the line');
  lead.p=.2;const h=heard(r,1.5);assert.deepEqual(h.map(q=>q[0]),['puntina','elastico','righello']);assert.ok(h.every((q,i)=>!i||q[1]>h[i-1][1]));
  assert.equal(r.regole3d.aperto,true);assert.ok(r.regole3d.cancello.every(o=>!o.solid));
  // at 300 px/s the leader sees the ruler land less than fifteen units away and still has more than half a second to decide
  const land=D.point(.195+300*.5/D.length),open=.195+300*r.regole3d.durata/D.length;assert.ok(Math.hypot(land.x-3400,land.y-Y)/45<15.5,'in sight');
  assert.ok((D.entry-open)*D.length/300>.5,'time to decide');assert.ok(open<D.entry-.012,'and the CPU can still choose it');
});
test('scene and rule use the same times and the same heights; the ruler is straight and level from one ramp to the other',async()=>{
  const {SCATTO,PONTE,RIGA,altoPonte,terreno,scatto}=await scene('pista'),{CADE}=await scene('matite'),rule=read(T3+'70c-scrivania-3d.js'),state=read('palco3d/desk-drift/stato.js');
  const r=race([car({lapsCompleted:1,p:.3})]);R.passo(r,null);assert.equal(r.regole3d.durata,SCATTO.pronto);const t=Object.fromEntries(r.regole3d.suoni.concat([[0,'puntina']]).map(([a,b])=>[b,a]));
  assert.equal(t.elastico,SCATTO.tira);assert.equal(t.righello,SCATTO.colpo);assert.equal(R.pioggia('desk-drift').crolla,CADE.crolla);
  for(let x=x0;x<=x1;x+=9){const h=S.circuito.quota(car({x,y:Y,onBridge:true}));assert.ok(Math.abs(h-altoPonte(x/45-PONTE.x0)*45)<.3,`height at ${x}`);
    if(x/45>RIGA.x0&&x/45<RIGA.x1)assert.ok(Math.abs(h-TOP)<.1,'level: '+h);else assert.ok(Math.abs(h-terreno(x/45,PONTE.z)*45)<.6,`the ramp you see at ${x}: ${h} ${terreno(x/45,PONTE.z)*45}`);}
  assert.ok(Math.atan(PONTE.alto/PONTE.salita)<.35,'a ramp a toy car climbs');assert.ok(Math.abs(RIGA.y+PONTE.spesso-PONTE.alto)<1e-9,'the ruler sits flush with the top of the ramps');
  assert.deepEqual([scatto(null).gira,scatto(9).gira,scatto(9).alza].map(v=>+v.toFixed(4)),[PONTE.girato,0,0]);for(let k=0;k<3;k+=.02)assert.equal('arco' in scatto(k),false,'a rigid ruler never bends');
  assert.match(state,/CADUTA = 1\.4, TONFO = \.63, AFFONDA = 1\.05/);assert.match(rule,/AFFONDA = 1\.05/);
  assert.match(read('src/client/main/core/06-game-legacy/09-driver-input-and-race-adapters.jsfrag'),/if\(fell&&drop\)c\.tableFalling=1\.4/);
  assert.match(read('src/client/main/core/06-game-legacy/10-simulation-and-track-catalog.jsfrag'),/c\.tableFalling<=\.63/);
});
// Drives a car over the ruler with the rules of the game, step by step.
function drive(c,r,steps,wheel=()=>0){const log=[];for(let i=0;i<steps;i++){const old={x:c.x,y:c.y};r.time+=1/60;c.a+=wheel(c)/60;c.x+=Math.cos(c.a)*c.speed/60;c.y+=Math.sin(c.a)*c.speed/60;
  const ok=S.ambiente(c,old,1/60,r,(q,why)=>{log.push(why);return false;},{sfx:n=>log.push(n)});log.push({x:c.x,y:c.y,on:!!c.onBridge,p:c.routeStableP});if(!ok)break;}return log;}
const entering=o=>car({x:x1+70,y:Y,a:Math.PI,speed:240,p:D.entry,routeStableP:D.entry-.002,shortcutEntered:0,shortcutCompleted:0,...o});
test('open, the ruler carries a car over the ink from the fork to the exit, and the lap goes on from there',()=>{
  const c=entering(),r=race([c]);r.regole3d.aperto=true;const log=drive(c,r,200),on=log.filter(q=>q.on);
  assert.ok(on.length>90,'on the ruler for '+on.length);assert.equal(c.shortcutEntered,1);assert.equal(c.shortcutCompleted,1);assert.equal(c.onBridge,false);
  for(let i=1;i<on.length;i++)assert.ok(on[i].p>=on[i-1].p-1e-9,'progress never goes back');
  assert.ok(Math.abs(on.at(-1).p-S.fasi()[1])<.004);assert.ok(log.includes('righelloSu')&&log.includes('landing'));assert.ok(!log.includes('desk-route-cut'));
});
test('while it is shut nobody gets on it, even driving where it will be',()=>{
  const c=entering(),r=race([c]);const log=drive(c,r,70);assert.ok(log.some(q=>q.on),'up the ramp');assert.ok(!c.shortcutEntered&&!log.includes('righelloSu'));
  assert.ok(c.tableFalling>0&&log.includes('tuffo'),'without the band one would drop into the ink');assert.ok(c.x>x1-LONG-30,String(c.x));
});
test('over the side of the ruler there is ink: down one goes, one second, and the lap starts again before the fork',()=>{
  const c=entering({lastValidPosition:{x:1,y:1,p:D.entry-.001,a:0}}),r=race([c]);r.regole3d.aperto=true;const log=drive(c,r,200,q=>q.x<x1-LONG-40?1.8:0);
  assert.ok(c.tableFalling>0,'sinking');assert.equal(c.tableFallImpact,true,'no thud on the floor');assert.ok(log.includes('tuffo'));assert.equal(c.onBridge,false);
  assert.ok(S.nelLago(c.x,c.y));assert.ok(c.lastValidPosition.p<D.entry-.015&&c.lastValidPosition.p>D.entry-.03,'back before the fork: '+c.lastValidPosition.p);
});
test('who brushes the ramp while taking the bend goes on along the road, and it costs nothing',()=>{
  const c=entering({x:x1-14,y:Y-20,a:Math.PI+.9,speed:200}),r=race([c]);r.regole3d.aperto=true;const log=drive(c,r,40);assert.ok(log.some(q=>q.on));assert.equal(c.onBridge,false);
  assert.ok(!(c.tableFalling>0)&&!log.includes('tuffo')&&!log.includes('desk-bridge-fall')&&!log.includes('righelloSu'));assert.ok(!c.shortcutEntered);assert.ok(Y-c.y>WIDE+20,'nobody holds it back: '+(Y-c.y));
});
test('from the side and from behind the ramps are walls, as high as they look',()=>{
  const at=(x,y,o)=>{const c=car({x,y,speed:120,physicsModern:true,...o});return S.fianco(c,(q,w)=>K.resolvePropContact(q,w,{fixed:true}))?c:null;};
  const mid=x1-LONG/2-30,side=at(mid,Y-WIDE-12,{a:Math.PI/2});assert.ok(side&&side.y<Y-WIDE-14,'pushed out: '+side?.y);assert.ok(at(x0+LONG/2+30,Y+WIDE+12,{a:-Math.PI/2}));
  assert.equal(at(x1-8,Y,{a:Math.PI}),null,'the foot is not a wall');assert.equal(at(mid,Y,{onBridge:true}),null,'nor is it for who is on top');assert.equal(at(mid,Y-WIDE-40),null);
});
test('who gets onto the ramp with half a car is led to the middle before the ruler begins',()=>{
  for(const [y,speed] of [[Y+WIDE+6,150],[Y-WIDE-4,260]]){const c=entering({y,x:x1+20,speed}),r=race([c]);r.regole3d.aperto=true;const log=drive(c,r,Math.ceil((20+RAMP+30)/speed*60));
    assert.equal(c.onBridge,true);assert.equal(c.shortcutEntered,1);assert.ok(Math.abs(c.y-Y)<HALF-3,String(c.y-Y));assert.ok(!log.includes('tuffo'));}
});
test('the ink stops whoever drives into it from the road, on any lap',()=>{
  const c=car({x:3190,y:470,a:Math.PI/2,speed:150,p:.31,routeStableP:.31}),r=race([c]);drive(c,r,60);assert.ok(c.tableFalling>0);assert.ok(c.tuffo3d>0);assert.equal(r.regole3d.conti.inchiostro,1);
});
test('the CPU ignores the shortcut while it is shut, may still choose it if it opens in time, and otherwise waits for the next lap',()=>{
  const near=(at,o)=>{const q=D.point(at);return car({id:1,x:q.x,y:q.y,a:D.tangent(at),speed:200,p:at,routeStableP:at,deskTry:true,...o});},s={pace:1.08,pass:0};
  const c=near(D.entry-.03),r=race([car(),c]);S.circuito.guida(c,r,s);assert.equal(c.deskTry,false);assert.equal(c.deskChoiceVisit,undefined,'still time to choose');
  const late=near(D.entry-.005);S.circuito.guida(late,r,s);assert.equal(late.deskTry,false);assert.equal(late.deskChoiceVisit,'0:0','too late for this lap');
  const far=near(.6,{id:2,deskTry:false,lapsCompleted:1});S.circuito.guida(far,r,s);assert.equal(far.deskChoiceVisit,undefined,'away from the fork nothing is decided');
  // a car that only brushes the ramp in the bend keeps to its road; one that chose the shortcut drives along it
  const brush=near(D.entry+.004,{x:x1-30,y:Y-50,onBridge:true,deskTry:false}),chose={...brush,deskTry:true};r.regole3d.aperto=true;r.cars=[brush];
  brush.deskChoiceVisit=chose.deskChoiceVisit='0:0';const a=S.circuito.guida(brush,r,s),b=S.circuito.guida(chose,r,s);assert.ok(a.steer>b.steer+.2,`${a.steer} ${b.steer}`);assert.equal(brush.onBridge,true);
});
// The same formulas the game uses to look ahead: engine, steering, sliding.
function cross(profile,level,start,cars=[]){const c=car({id:1,width:profile.width||35,length:profile.length||45,profile,skidVX:0,skidVY:0,...start}),r={cars:[c,...cars],oils:[]};let t=0;
  while(t<24){const ctl=S.pilota(c,r,level);if(!ctl){if(c.routeStableP>.87)return {t,c};return {lost:c.routeStableP};}
    const old=c.a,dt=1/60;c.speed=K.stepDriveSpeed(c.speed,ctl,dt,profile,false);c.a+=ctl.steer*profile.turn*(.24+K.clamp(Math.abs(c.speed)/160,0,1)*.76)*(profile.gripFactor||1)*dt;
    const s=K.r45Skid(c.skidVX,c.skidVY,old,c.a,c.speed,profile.gripFactor,profile.stabilityFactor,dt);c.skidVX=s.x;c.skidVY=s.y;c.x+=(Math.cos(c.a)*c.speed+s.x)*dt;c.y+=(Math.sin(c.a)*c.speed+s.y)*dt;t+=dt;
    c.routeStableP=K.nearestTrackWindow(c,D.points,c.routeStableP,.022).p;if(S.precipita(c))return {fell:[c.x|0,c.y|0]};
    for(const o of cars){o.x+=Math.cos(o.a)*o.speed*dt;o.y+=Math.sin(o.a)*o.speed*dt;if(Math.hypot(o.x-c.x,o.y-c.y)<40)return {hit:[c.x|0,c.y|0]};}}
  return {slow:true};}
test('the CPU crosses rulers, tables and plank with every car, at every level, from every lane and from a standstill after a fall',()=>{
  const time={};for(const level of [.9,1,1.13]){let sum=0,n=0;for(const profile of K.profiles){
    for(const side of [-50,0,55])for(const v of [150,250]){const p=.627,q=D.point(p),a=D.tangent(p),out=cross(profile,level,{x:q.x-Math.sin(a)*side,y:q.y+Math.cos(a)*side,a,speed:Math.min(v,profile.max),routeStableP:p});
      assert.ok(out.t,`${profile.id} level ${level} side ${side} speed ${v}: ${JSON.stringify(out.fell||out.lost||out.slow)}`);sum+=out.t;n++;}
    for(const p of [.635,.7,.83]){const q=D.point(p),out=cross(profile,level,{x:q.x,y:q.y,a:D.tangent(p),routeStableP:p});assert.ok(out.t,`${profile.id} again from ${p}: ${JSON.stringify(out)}`);}}time[level]=sum/n;}
  assert.ok(time[.9]>time[1]&&time[1]>time[1.13],'the better the driver, the quicker: '+JSON.stringify(time));
});
test('the CPU follows whoever is in front over rulers and plank instead of pushing',()=>{
  for(const at of [.655,.75,.86]){const q=D.point(at),b=D.point(at-130/D.length),slow=car({id:2,x:q.x,y:q.y,a:D.tangent(at),speed:70,p:at,routeStableP:at});
    const c=car({id:1,profile:K.profiles[0]}),r={cars:[c,slow],oils:[]};let t=0,hit=null;Object.assign(c,{x:b.x,y:b.y,a:D.tangent(at),speed:240,routeStableP:at-130/D.length,skidVX:0,skidVY:0});
    while(t<1.6){const ctl=S.pilota(c,r,1.13),old=c.a,dt=1/60;c.speed=K.stepDriveSpeed(c.speed,ctl,dt,c.profile,false);c.a+=ctl.steer*c.profile.turn*dt;const s=K.r45Skid(c.skidVX,c.skidVY,old,c.a,c.speed,1,1,dt);
      c.skidVX=s.x;c.skidVY=s.y;c.x+=(Math.cos(c.a)*c.speed+s.x)*dt;c.y+=(Math.sin(c.a)*c.speed+s.y)*dt;c.routeStableP=K.nearestTrackWindow(c,D.points,c.routeStableP,.022).p;
      slow.x+=Math.cos(slow.a)*70*dt;slow.y+=Math.sin(slow.a)*70*dt;slow.routeStableP=slow.p=K.nearestTrackWindow(slow,D.points,slow.p,.02).p;t+=dt;if(Math.hypot(slow.x-c.x,slow.y-c.y)<40)hit=t;}
    assert.equal(hit,null,`pushed at ${at} after ${hit} s`);}
});
test('an oil slick on rulers, plank or shortcut is gone after the first car that slides on it',()=>{
  const oil=S.circuito.olio,c=car(),there={x:340,y:1210,t:9},desk={x:1500,y:1950,t:9},deck={x:3200,y:700,t:9,deskDeck:true};
  for(const o of [there,desk,deck])oil.preso(c,o);assert.ok(there.t<.5&&deck.t<.5);assert.equal(desk.t,9);
  const o={};oil.segna(car({onBridge:true}),o);assert.equal(o.deskDeck,true);assert.equal(oil.stesso(car(),o),false,'who drives below does not feel it');assert.equal(oil.stesso(car({onBridge:true}),o),true);
});
test('on the last lap the pencil holder tips over beside the road and goes on stopping cars where it lies',()=>{
  const lead=car({id:1,lapsCompleted:1,p:.94}),props=[],r=race([car({x:2250,y:1900}),lead],props),pot=props.find(o=>o.type==='palco-pila');assert.ok(pot.solid);
  const h=heard(r,3).map(q=>q[0]);assert.ok(['barattolo','matite','matita'].every(n=>h.includes(n)),h.join());
  assert.ok(pot.solid,'still something you cannot drive through');assert.deepEqual([pot.x,pot.y,pot.r],[...M.resta]);
});
test('the pencils roll across the road, come to rest on the desk without piling up, and make way for the cars',async()=>{
  const {creaMatite,muoviMatite,CADE,QUANTE,GROSSA}=await scene('matite'),{terreno,PORTAPENNE}=await scene('pista');let s=9;const dice=()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296;},l=creaMatite(dice);
  for(let i=0;i<30;i++)muoviMatite(l,null,1/60,[]);assert.ok(l.every(o=>o.fase==='dentro'&&Math.hypot(o.x-PORTAPENNE.x,o.z-PORTAPENNE.z)<PORTAPENNE.r+.6&&o.p>1.2),'standing in the holder');
  let peak=0;for(let i=0;i<60*9;i++){muoviMatite(l,i/60,1/60,[]);if(i/60>CADE.crolla)for(const o of l)peak=Math.max(peak,o.y);}
  assert.ok(l.every(o=>o.fase==='ferma'),l.map(o=>o.fase).join());assert.ok(l.every(o=>o.y>=terreno(o.x,o.z)+GROSSA-.001&&o.y<terreno(o.x,o.z)+GROSSA+.27&&Math.abs(o.p)<.13),'flat on the desk, or on a clip');assert.ok(peak<4);
  const z=l.map(o=>o.z).sort((a,b)=>a-b);assert.ok(z.at(-1)-z[0]>4,'spread over the road: '+z.map(v=>v.toFixed(1)));assert.ok(z.filter(v=>v>40.6&&v<46).length>=QUANTE/2,'most of them on the road');
  // a car drives through: the pencils in front of it move, and it is never slowed down (the scene does not know how)
  const q=l.find(o=>o.z>41.5&&o.z<45.5),c={rx:q.x-3,rz:q.z,ra:0,vxu:6,vzu:0},x=q.x;for(let i=0;i<60;i++){c.rx+=.1;muoviMatite(l,20,1/60,[c]);}assert.ok(q.x>x+.8,`pushed by ${q.x-x}`);
});
test('pushed about by eight cars, the pencils never end up inside something: they stop against it and lie on top of the paper clips',async()=>{
  const {creaMatite,muoviMatite,MEZZA,GROSSA,SOSTEGNI,FERMI}=await scene('matite'),P=await scene('pista'),{posaCordoli}=await scene('cordoli');
  const near=posaCordoli().pezzi.filter(o=>o.x>38&&o.x<60&&o.z>38&&o.z<49);assert.ok(near.length>20&&near.every(o=>SOSTEGNI.some(q=>Math.hypot(q.x-o.x,q.z-o.z)<.01)),'every kerb piece of the straight can hold a pencil up');
  assert.ok(FERMI.length>=20&&P.OGGETTI.filter(o=>o.z>48&&o.x<63).every(o=>FERMI.includes(o)),'the keyboard stops them');
  const gap=(o,q)=>{const c=Math.cos(o.a),s=Math.sin(o.a),u=Math.max(-MEZZA,Math.min(MEZZA,(q.x-o.x)*c+(q.z-o.z)*s));return{d:Math.hypot(o.x+c*u-q.x,o.z+s*u-q.z),u};};
  for(let seed=1;seed<=12;seed++){let s=seed;const dice=()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296;},l=creaMatite(dice);
    const cars=Array.from({length:8},(_,i)=>({rx:24-i*4,rz:41+dice()*4.4,ra:0,vxu:7+dice()*4,vzu:0,lungo:1}));let deep=0,who='';
    for(let i=0;i<60*14;i++){for(const c of cars){c.rx+=c.vxu/60;if(c.rx>80){c.rx=20;c.rz=41+dice()*4.4;}}muoviMatite(l,i/60,1/60,i<60*11?cars:[]);
      for(const o of l)if(o.fase!=='dentro')for(const q of FERMI){const g=q.r+GROSSA-gap(o,q).d;if(g>deep){deep=g;who=`seed ${seed} t ${(i/60).toFixed(1)} pencil ${o.i} in ${q.x.toFixed(1)},${q.z.toFixed(1)}`;}}}
    assert.ok(deep<.08,`a pencil went ${deep.toFixed(2)} into something: ${who}`);
    for(const o of l)for(const q of SOSTEGNI){const {d,u}=gap(o,q);if(d>.1)continue;const under=o.y+Math.tan(o.p)*u-GROSSA;assert.ok(under>q.h-.03,`seed ${seed}: a clip pokes through pencil ${o.i} by ${(q.h-under).toFixed(2)}`);}}
});
test('no wheel is ever below what you see of the desk: rulers, plank, ramps, notebook, pads',async()=>{
  const {terra,pendenza,alza,ruote}=await import('../palco3d/motore/appoggio.js'),P=await scene('pista');
  const b=fs.readFileSync(path.join(root,'assets/main/palco3d/auto/scatto.bin')),n=b.readUInt32LE(4),p=new Float32Array(n*3);for(let i=0;i<n;i++)for(let j=0;j<3;j++)p[i*3+j]=b.readInt16LE(20+i*16+j*2)/8192;const W=ruote(p);
  const drawn=(x,z)=>{for(const o of [P.QUADERNO,...P.BLOCCHETTI]){const q=P.locale(o,x,z);if(Math.abs(q.u)<o.l/2&&Math.abs(q.v)<o.w/2)return o.h;}const h=P.terreno(x,z);return h>.31||P.sulPiano(x,z)&&h<.31&&[P.PASSERELLA,...P.RIGHELLI].every(o=>Math.abs(x-o.x)>o.l/2||Math.abs(z-o.z)>o.w/2)&&Math.abs(z-P.PONTE.z)>P.PONTE.largo?Math.max(0,h>.31?h:0):h;};
  let worst=0;const places=[];for(let s=6700;s<9900;s+=5){const q=D.point(s/D.length);places.push([q.x/45,q.y/45,D.tangent(s/D.length)]);}for(let s=0;s<RAMP;s+=3)for(const v of [-40,0,40])places.push([(x1-s)/45,(Y+v)/45,Math.PI],[(x0+s)/45,(Y+v)/45,Math.PI]);
  for(const o of [P.QUADERNO,...P.BLOCCHETTI])for(let x=o.x-o.l;x<o.x+o.l;x+=.37)for(let z=o.z-o.w;z<o.z+o.w;z+=.41)for(const a of [0,.8,2.2])places.push([x,z,a]);
  for(const [x,z,a] of places){const t=terra(W,x,z,a,P.terreno),{bec,rol}=pendenza(W,t),h=P.terreno(x,z),up=alza(W,x,h,z,a,rol,bec,P.terreno);
    for(const {a:f,b:g} of W){const cs=Math.cos(a),sn=Math.sin(a),u=f*Math.cos(bec),w=f*Math.sin(bec)*Math.sin(rol)+g*Math.cos(rol),X=x+cs*u-sn*w,Z=z+sn*u+cs*w,y=h+up+f*Math.sin(bec)*Math.cos(rol)-g*Math.sin(rol),d=drawn(X,Z)-y;if(d<.42)worst=Math.max(worst,d);}}
  assert.ok(worst<.03,'a wheel sinks by '+worst);
});
test('ink blots and paper balls fall where the map says: always on wood, never on rulers, plank, ramps or in the lake',()=>{
  const at=(p,s)=>{const q=D.point(p),a=D.tangent(p);return {p,a,x:q.x-Math.sin(a)*s,y:q.y+Math.cos(a)*s};},travel=D.laneHalf+38;
  const defs=[...[[.16,-57],[.21,57],[.46,-57],[.585,57],[.685,-57],[.785,57],[.885,57]].map(([p,s])=>({kind:'ink',rx:90,ry:49,...at(p,s)})),
    ...[.12,.27,.39,.55,.67,.82,.91].map(p=>({kind:'paper',travel,r:28,...at(p,0)}))],r={environmentEvents:{defs}};
  assert.ok(defs.some(d=>!S.regge(d.x,d.y)||G.inRegion(d.x,d.y)),'where the old map had them, some would hang over the gap');const ids=defs.slice();assert.equal(S.eventi(r),true);
  assert.deepEqual(r.environmentEvents.defs,ids,'same list, same order: the dice of the game do not notice');const p=defs.map(d=>d.p);
  assert.deepEqual(p,[.137,.072,.46,.51,.566,.942,.055,.088,.445,.483,.548,.411,.916,.972],'the table of the package');
  for(const d of defs)if(d.kind==='ink')for(let i=0;i<24;i++){const b=i/24*6.283,u=Math.cos(b)*90,v=Math.sin(b)*49,x=d.x+u*Math.cos(d.a)-v*Math.sin(d.a),y=d.y+u*Math.sin(d.a)+v*Math.cos(d.a);
    assert.ok(S.regge(x,y)&&!S.nelLago(x,y)&&!G.inRegion(x,y),`ink at ${d.p}`);}
  else for(let k=-1;k<=1.001;k+=.1){const s=k*travel,x=d.x-Math.sin(d.a)*s,y=d.y+Math.cos(d.a)*s;assert.ok(S.regge(x,y)&&!S.nelLago(x,y),`ball at ${d.p}, ${k.toFixed(1)}`);}
  assert.equal(new Set(defs.map(d=>d.kind+d.p)).size,defs.length,'no two in the same place');assert.equal(S.eventi({}),false,'not before the events exist');
});
test('the mouse cable and the elastic ring make a car hop, once each time; under the tape the cable is lower',()=>{
  const over=(x,y,a,speed,steps)=>{const c=car({x,y,a,speed}),r=race([c]),heard=[];let high=0;for(let i=0;i<steps;i++){const old={x:c.x,y:c.y};c.x+=Math.cos(a)*speed/60;c.y+=Math.sin(a)*speed/60;
    S.ambiente(c,old,1/60,r,()=>false,{sfx:n=>heard.push(n)});high=Math.max(high,c.d4?.z||0);}return {c,heard,high};};
  const cable=over(3700,1360,-.1,240,60);assert.deepEqual(cable.heard.filter(n=>n==='cavo'),['cavo']);assert.ok(cable.high>12&&cable.high<22,'a hop of '+cable.high);assert.equal(cable.c.d4.z,0,'and down again');
  const ring=over(2790,690,Math.PI,240,80);assert.equal(ring.heard.filter(n=>n==='anello').length,2,'one side, then the other');assert.ok(ring.high<cable.high);
  const [px,py]=C.patch,low=over(px-60,py+60,-Math.PI/4,240,34);assert.ok(low.c.d4.taped&&low.high<cable.high*.6,'under the tape: '+low.high);
  const c=car({x:3850,y:1310,respawnGrace:1,d4:{z:9}});S.ambiente(c,{x:3850,y:1312},1/60,race([c]),()=>false,null);assert.equal(c.d4,null,'who starts again starts from the ground');
});
test('each material answers in its own way: erasers push back, sharpeners stop, the roll of tape runs off',()=>{
  const hit=(type,movable,speed=200)=>{const o={type,x:100,y:0,r:26,solid:true,movable,vx:0,vy:0,spin:0,mass:.32},c=car({x:55,y:3,a:0,speed,physicsModern:true,skidVX:0,skidVY:0}),r=race([c]),h=[];r.player=c;
    const out=S.urto(c,o,r,{sfx:n=>h.push(n)});return {out,c,o,h};};
  const rubber=hit('desk-eraser',false),metal=hit('desk-sharpener',false),tape=hit('desk-tape',true);
  assert.ok(rubber.out&&rubber.c.hitVX<-60,'thrown back at '+rubber.c.hitVX);assert.deepEqual(rubber.h,['gomma']);assert.ok(metal.out&&metal.c.hitVX>rubber.c.hitVX+40,'stopped, not thrown: '+metal.c.hitVX);
  assert.deepEqual(metal.h,['temperino']);assert.ok(tape.out&&tape.o.vx>40,'the roll runs at '+tape.o.vx);assert.deepEqual(tape.h,['nastro']);
  assert.equal(hit('desk-pencil',false).out,undefined,'the rest is up to the game');assert.equal(hit('desk-eraser',true).out,undefined);
});
test('every sound of the desk exists',()=>{
  const asked=[...read(T3+'70c-scrivania-3d.js').matchAll(/(?:suoni: \[(.*?)\]\]|cordolo: \[(.*?)\]|sfx\('(\w+)'\))/gs)].flatMap(m=>[...m[0].matchAll(/'(\w+)'/g)].map(q=>q[1])).concat('elastico',[...read(T3+'70c-scrivania-3d.js').match(/MATERIALI = \{(.*?)\}/s)[1].matchAll(/: '(\w+)'/g)].map(q=>q[1])).flat();
  assert.ok(asked.length>=16,asked.join());for(const n of asked)assert.ok(SU.ha(n)||n==='landing',n);
});
