'use strict';
// Desk Drift in 3D: what holds a car and what does not, the shortcut that a rubber band keeps closed, the ink, the way the CPU crosses the gap.
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const {root}=require('./shipped.cjs');
const read=f=>fs.readFileSync(path.join(root,f),'utf8'),T3='src/client/main/tracks/';
function world(){
  const w=vm.createContext({console});w.window=w;
  for(const f of ['src/shared/core/engine+main+r22d/01-core.js','src/shared/tracks/engine+main+r22d/15-box-biliardo-track.js',
    'src/shared/tracks/engine+main+r22d/16-desk-drift-track.js','src/shared/tracks/main+r22d/16b-desk-drift-rules.js','src/client/main/ai/07c-race-driver-logic.js',
    ...['70a-cordoli-colazione','70a-cordoli-biliardo','70a-cordoli-scrivania','70b-suoni-3d','70c-scrivania-3d','70-regole-3d'].map(n=>T3+n+'.js')])
    vm.runInContext(read(f),w,{filename:f});
  return {K:w.TTRCore,D:w.TTRDeskTrack,G:w.TTRR45Desk,DR:w.TTRDeskRules,R:w.TTRRegole3D,S:w.TTRScrivania3D,SU:w.TTRSuoni3D,M:w.TTRCordoli3D['desk-drift'],B:w.TTRBoxTrack};
}
const {K,D,G,DR,R,S,SU,M,B}=world();
Object.assign(globalThis,{TTRCore:K,TTRDeskTrack:D,TTRR45Desk:G,TTRBoxTrack:B,TTRDeskRules:DR}); // the scene files read the track from the game
const scene=f=>import(path.join(root,'palco3d/desk-drift',f+'.js'));
const car=o=>({id:0,x:0,y:0,a:0,speed:0,jump:0,hitVX:0,hitVY:0,lapsCompleted:0,p:.1,flags:[false,false,false],width:35,length:45,profile:K.profiles[0],...o});
function race(cars,props=[]){const r={trackId:'desk-drift',mode:'race',time:10,cars,player:cars[0],recoveryHistory:[],oils:[]};r.regole3d=R.crea(r,props);return r;}
const [x0,x1,Y,HALF]=M.righello;
const heard=(r,seconds)=>{const h=[],from=r.time;for(let i=0;i<=seconds*60;i++){r.time=from+i/60;R.passo(r,{sfx:n=>h.push([n,+(r.time-from).toFixed(2)])});}return h;};

test('the desk has the 3D rules; the pen caps, erasers and pencils of the game stay where they are, the painted clips go',()=>{
  assert.equal(R.supportato('desk-drift'),true);
  const props=[...D.props,...D.clips,...D.movable].map(o=>({...o})),before=props.filter(o=>o.type!=='desk-clip'),r=race([car()],props);
  assert.ok(before.length>10&&before.every(o=>props.includes(o)));assert.equal(props.some(o=>o.type==='desk-clip'),false);
  assert.equal(props.filter(o=>o.type==='palco-3d').length,M.oggetti.length);assert.equal(r.regole3d.cancello.length,M.cancello.length);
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
test('no solid object of the scene is on the road',()=>{
  for(let i=0;i<600;i++){const q=D.point(i/600);for(const [x,y,r] of [...M.oggetti,M.pila,M.resta])assert.ok(Math.hypot(x-q.x,y-q.y)>D.laneHalf+r-2,`${x},${y} at ${i/600}`);}
});
test('a car falls where the wood ends, and stool and rulers hold it exactly as in the game',()=>{
  const inside=(x,y,a=0)=>!S.precipita(car({x,y,a}));
  assert.ok(inside(1850,1950),'start');assert.ok(!inside(3400,1900),'east of the desk');assert.ok(!inside(2700,1300),'inside the gap');assert.ok(!inside(1000,2560),'south edge');
  assert.ok(!inside(1000,-190),'north edge');assert.ok(!inside(3310,1700),'beyond the drawers');
  // stool and rulers: same answer as the 2D rule, car by car, at every angle
  let n=0;for(let x=2700;x<3070;x+=11)for(let y=1240;y<1680;y+=11)for(let k=0;k<8;k++){const c=car({x,y,a:k*.785});assert.equal(S.precipita(c),!G.fits(c),`${x},${y},${k}`);n++;}
  assert.ok(n>5000);
  assert.equal(S.precipita(car({x:2700,y:1300,jump:.3})),false,'not while in the air');
});
test('the shortcut stays shut for lap 1: whoever drives into the rubber band is thrown back',()=>{
  const c=car(),props=[],r=race([c],props),gate=r.regole3d.cancello;
  assert.ok(gate.length>12&&gate.every(o=>o.solid));
  for(let i=1;i<gate.length;i++){const a=gate[i-1],b=gate[i];assert.ok(Math.hypot(a.x-b.x,a.y-b.y)<a.r+b.r+14,'no car fits between two pieces of the band');}
  // straight at it, from the road, in the direction of the shortcut
  for(const y of [660,700,740]){const q=car({x:x1+60,y,a:Math.PI,speed:220,physicsModern:true}),rr=race([q]),band=rr.regole3d.cancello;let hit=false,back=0;
    for(let i=0;i<90;i++){rr.time+=1/60;q.x+=(Math.cos(q.a)*q.speed+q.hitVX)/60;q.y+=(Math.sin(q.a)*q.speed+q.hitVY)/60;q.hitVX*=.9;q.hitVY*=.9;
      for(const o of band)if(K.resolvePropContact(q,o,{fixed:true})){const v=q.hitVX;R.tocca(q,o,rr);hit=true;back=Math.max(back,q.hitVX-v);}}
    assert.ok(hit,'touched from '+y);assert.ok(q.x>x1-150,`stopped before the ink: ${q.x}`);assert.ok(rr.regole3d.pizzico,'the band vibrates');assert.ok(back>60,'and throws the car back: '+back);}
});
test('on lap 2 the pushpin jumps, the band pulls and the ruler snaps into place, before the first one gets there',()=>{
  const lead=car({id:1,p:.19}),r=race([car(),lead]);R.passo(r,null);assert.equal(r.regole3d.mossa,null,'lap 1');
  Object.assign(lead,{lapsCompleted:1,p:.05});R.passo(r,null);assert.equal(r.regole3d.mossa,null,'just over the line');
  lead.p=.2;const h=heard(r,1.5);assert.deepEqual(h.map(q=>q[0]),['puntina','elastico','righello']);assert.ok(h.every((q,i)=>!i||q[1]>h[i-1][1]));
  assert.equal(r.regole3d.aperto,true);assert.ok(r.regole3d.cancello.every(o=>!o.solid));assert.ok(M.porta.every(n=>r.regole3d.via[n]>r.time+100),'the clips in front of it are gone');
  // the leader still has to reach the fork when it opens
  assert.ok((D.entry-.045-.19)*D.length/260>r.regole3d.durata,'time to decide');
});
test('scene and rule use the same times and the same heights',async()=>{
  const {SCATTO,PONTE,altoPonte}=await scene('pista'),{CADE}=await scene('matite'),rule=read(T3+'70c-scrivania-3d.js'),state=read('palco3d/desk-drift/stato.js'),r=race([car({lapsCompleted:1,p:.3})]);
  R.passo(r,null);assert.equal(r.regole3d.durata,SCATTO.pronto);const t=Object.fromEntries(r.regole3d.suoni.concat([[0,'puntina']]).map(([a,b])=>[b,a]));
  assert.equal(t.elastico,SCATTO.tira);assert.equal(t.righello,SCATTO.colpo);assert.equal(R.pioggia('desk-drift').crolla,CADE.crolla);
  for(let u=0;u<=1.0001;u+=.05)assert.ok(Math.abs(S.altezza(u)-altoPonte(u*PONTE.lungo)*45)<1.2,`height at ${u}: ${S.altezza(u)} ${altoPonte(u*PONTE.lungo)*45}`);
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
  const c=entering(),r=race([c]);const log=drive(c,r,20);assert.equal(log.some(q=>q.on),false);assert.equal(c.shortcutEntered,0);
});
test('over the side of the ruler there is ink: down one goes, one second, and the lap starts again before the fork',()=>{
  const c=entering({lastValidPosition:{x:1,y:1,p:D.entry-.001,a:0}}),r=race([c]);r.regole3d.aperto=true;const log=drive(c,r,200,q=>q.x<x1-190?1.6:0);
  assert.ok(c.tableFalling>0,'sinking');assert.equal(c.tableFallImpact,true,'no thud on the floor');assert.ok(log.includes('tuffo'));assert.equal(c.onBridge,false);
  assert.ok(S.nelLago(c.x,c.y));assert.ok(c.lastValidPosition.p<D.entry-.015&&c.lastValidPosition.p>D.entry-.03,'back before the fork: '+c.lastValidPosition.p);
});
test('driving off the ruler where it lies on the wood costs nothing',()=>{
  const c=entering({x:x1-14,y:Y,a:Math.PI+.9,speed:200}),r=race([c]);r.regole3d.aperto=true;const log=drive(c,r,40);assert.ok(log.some(q=>q.on));assert.equal(c.onBridge,false);
  assert.ok(!(c.tableFalling>0)&&!log.includes('tuffo')&&!log.includes('desk-bridge-fall'));assert.ok(Y-c.y>HALF+40,'nobody holds it back: '+(Y-c.y));
});
test('who gets onto the ruler with half a car is led to the middle while it is still low',()=>{
  const c=entering({y:Y+HALF+6,x:x1+20,speed:150}),r=race([c]);r.regole3d.aperto=true;drive(c,r,30);assert.equal(c.onBridge,true);assert.ok(Math.abs(c.y-Y)<HALF-3,String(c.y-Y));
});
test('the ink stops whoever drives into it from the road, on any lap',()=>{
  const c=car({x:2700,y:470,a:Math.PI/2,speed:150,p:.35,routeStableP:.35}),r=race([c]);drive(c,r,60);assert.ok(c.tableFalling>0);assert.ok(c.tuffo3d>0);assert.equal(r.regole3d.conti.inchiostro,1);
});
test('the CPU ignores the shortcut while it is shut and thinks about it again one lap later',()=>{
  const at=D.entry-.03,q=D.point(at),c=car({id:1,x:q.x,y:q.y,a:D.tangent(at),speed:200,p:at,routeStableP:at,deskTry:true}),r=race([car(),c]);
  S.circuito.guida(c,r,{pace:1.08,pass:0});assert.equal(c.deskTry,false);assert.equal(c.deskChoiceVisit,'0:0','decided for this lap');
  const far=car({id:2,x:D.point(.6).x,y:D.point(.6).y,a:D.tangent(.6),p:.6,routeStableP:.6,lapsCompleted:1});S.circuito.guida(far,r,{pace:1.08,pass:0});assert.equal(far.deskChoiceVisit,undefined,'away from the fork nothing is decided');
});
// The same formulas the game uses to look ahead: engine, steering, sliding.
function cross(profile,level,start,cars=[]){const c=car({id:1,width:profile.width||35,length:profile.length||45,profile,skidVX:0,skidVY:0,...start}),r={cars:[c,...cars],oils:[]};let t=0;
  while(t<12){const ctl=S.pilota(c,r,level);if(!ctl){if(c.routeStableP>.19)return {t,c};return {lost:c.routeStableP};}
    const old=c.a,dt=1/60;c.speed=K.stepDriveSpeed(c.speed,ctl,dt,profile,false);c.a+=ctl.steer*profile.turn*(.24+K.clamp(Math.abs(c.speed)/160,0,1)*.76)*(profile.gripFactor||1)*dt;
    const s=K.r45Skid(c.skidVX,c.skidVY,old,c.a,c.speed,profile.gripFactor,profile.stabilityFactor,dt);c.skidVX=s.x;c.skidVY=s.y;c.x+=(Math.cos(c.a)*c.speed+s.x)*dt;c.y+=(Math.sin(c.a)*c.speed+s.y)*dt;t+=dt;
    c.routeStableP=K.nearestTrackWindow(c,D.points,c.routeStableP,.022).p;if(S.precipita(c))return {fell:[c.x|0,c.y|0]};
    for(const o of cars){o.x+=Math.cos(o.a)*o.speed*dt;o.y+=Math.sin(o.a)*o.speed*dt;if(Math.hypot(o.x-c.x,o.y-c.y)<40)return {hit:[c.x|0,c.y|0]};}}
  return {slow:true};}
test('the CPU crosses the gap with every car, at every level, from every lane and from a standstill after a fall',()=>{
  const time={};for(const level of [.9,1,1.13]){let sum=0,n=0;for(const profile of K.profiles){
    for(const side of [-50,0,55])for(const v of [150,250]){const p=.071,q=D.point(p),a=D.tangent(p),out=cross(profile,level,{x:q.x-Math.sin(a)*side,y:q.y+Math.cos(a)*side,a,speed:Math.min(v,profile.max),routeStableP:p});
      assert.ok(out.t,`${profile.id} level ${level} side ${side} speed ${v}: ${JSON.stringify(out.fell||out.lost||out.slow)}`);sum+=out.t;n++;}
    for(const p of [.097,.103,.109]){const q=D.point(p),out=cross(profile,level,{x:q.x,y:q.y,a:D.tangent(p),routeStableP:p});assert.ok(out.t,`${profile.id} again from ${p}: ${JSON.stringify(out)}`);}}time[level]=sum/n;}
  assert.ok(time[.9]>time[1]&&time[1]>time[1.13],'the better the driver, the quicker: '+JSON.stringify(time));
});
test('the CPU follows whoever is in front over the gap instead of pushing',()=>{
  const L=S.linea(),s=L.stretto+20,q=L.punto(s),b=L.punto(s-130),slow=car({id:2,x:q.x,y:q.y,a:L.verso(s),speed:70});
  const out=cross(K.profiles[0],1.13,{x:b.x,y:b.y,a:L.verso(s-130),speed:240,routeStableP:.1},[slow]);assert.ok(!out.hit,'pushed at '+out.hit);
});
test('an oil slick on the rulers or on the stool is gone after the first car that slides on it',()=>{
  const oil=S.circuito.olio,c=car(),there={x:2820,y:1620,t:9},desk={x:1500,y:1950,t:9},deck={x:2700,y:700,t:9,deskDeck:true};
  for(const o of [there,desk,deck])oil.preso(c,o);assert.ok(there.t<.5&&deck.t<.5);assert.equal(desk.t,9);
  const o={};oil.segna(car({onBridge:true}),o);assert.equal(o.deskDeck,true);assert.equal(oil.stesso(car(),o),false,'who drives below does not feel it');assert.equal(oil.stesso(car({onBridge:true}),o),true);
});
test('on the last lap the pencil holder tips over beside the road and goes on stopping cars where it lies',()=>{
  const lead=car({id:1,lapsCompleted:1,p:.94}),props=[],r=race([car({x:1800,y:1900}),lead],props),pot=props.find(o=>o.type==='palco-pila');assert.ok(pot.solid);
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
  const near=posaCordoli().pezzi.filter(o=>o.x>30&&o.x<60&&o.z>38&&o.z<49);assert.ok(near.length>30&&near.every(o=>SOSTEGNI.some(q=>Math.hypot(q.x-o.x,q.z-o.z)<.01)),'every kerb piece of the straight can hold a pencil up');
  assert.ok(P.OGGETTI.filter(o=>Math.hypot(o.x-P.CUCITRICE.x,o.z-P.CUCITRICE.z)<4).every(o=>FERMI.includes(o)),'the stapler stops them');
  const gap=(o,q)=>{const c=Math.cos(o.a),s=Math.sin(o.a),u=Math.max(-MEZZA,Math.min(MEZZA,(q.x-o.x)*c+(q.z-o.z)*s));return{d:Math.hypot(o.x+c*u-q.x,o.z+s*u-q.z),u};};
  for(let seed=1;seed<=12;seed++){let s=seed;const dice=()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296;},l=creaMatite(dice);
    const cars=Array.from({length:8},(_,i)=>({rx:14-i*4,rz:41+dice()*4.4,ra:0,vxu:7+dice()*4,vzu:0,lungo:1}));let deep=0,who='';
    for(let i=0;i<60*14;i++){for(const c of cars){c.rx+=c.vxu/60;if(c.rx>70){c.rx=10;c.rz=41+dice()*4.4;}}muoviMatite(l,i/60,1/60,i<60*11?cars:[]);
      for(const o of l)if(o.fase!=='dentro')for(const q of FERMI){const g=q.r+GROSSA-gap(o,q).d;if(g>deep){deep=g;who=`seed ${seed} t ${(i/60).toFixed(1)} pencil ${o.i} in ${q.x.toFixed(1)},${q.z.toFixed(1)}`;}}}
    assert.ok(deep<.08,`a pencil went ${deep.toFixed(2)} into something: ${who}`);
    for(const o of l)for(const q of SOSTEGNI){const {d,u}=gap(o,q);if(d>.1)continue;const under=o.y+Math.tan(o.p)*u-GROSSA;assert.ok(under>q.h-.03,`seed ${seed}: a clip pokes through pencil ${o.i} by ${(q.h-under).toFixed(2)}`);}}
});
test('no wheel is ever below what you see of the desk: rulers, stool, notebook, pads',async()=>{
  const {terra,pendenza,alza}=await import('../palco3d/motore/appoggio.js'),P=await scene('pista'),{ruote}=await import('../palco3d/motore/appoggio.js');
  const b=fs.readFileSync(path.join(root,'assets/main/palco3d/auto/scatto.bin')),n=b.readUInt32LE(4),p=new Float32Array(n*3);for(let i=0;i<n;i++)for(let j=0;j<3;j++)p[i*3+j]=b.readInt16LE(20+i*16+j*2)/8192;const W=ruote(p);
  const drawn=(x,z)=>{for(const r of P.RIGHELLI){const {u,v}=P.locale(r,x,z);if(Math.abs(u)<=r.l/2&&Math.abs(v)<=r.w/2)return P.altoRighello(r,u);}for(const o of [P.QUADERNO,...P.BLOCCHETTI]){const q=P.locale(o,x,z);if(Math.abs(q.u)<o.l/2&&Math.abs(q.v)<o.w/2)return o.h;}return P.sulPiano(x,z)?0:P.terreno(x,z);};
  let worst=0;const line=S.linea(),places=[];for(let s=300;s<1200;s+=4){const q=line.punto(s);places.push([q.x/45,q.y/45,line.verso(s)]);}
  for(const o of [P.QUADERNO,...P.BLOCCHETTI])for(let x=o.x-o.l;x<o.x+o.l;x+=.37)for(let z=o.z-o.w;z<o.z+o.w;z+=.41)for(const a of [0,.8,2.2])places.push([x,z,a]);
  for(const [x,z,a] of places){const t=terra(W,x,z,a,P.terreno),{bec,rol}=pendenza(W,t),h=P.terreno(x,z),up=alza(W,x,h,z,a,rol,bec,P.terreno);
    for(const {a:f,b:g} of W){const cs=Math.cos(a),sn=Math.sin(a),u=f*Math.cos(bec),w=f*Math.sin(bec)*Math.sin(rol)+g*Math.cos(rol),X=x+cs*u-sn*w,Z=z+sn*u+cs*w,y=h+up+f*Math.sin(bec)*Math.cos(rol)-g*Math.sin(rol),d=drawn(X,Z)-y;if(d<.42)worst=Math.max(worst,d);}}
  assert.ok(worst<.03,'a wheel sinks by '+worst);
});
test('ink blots and paper balls of the game always have wood under them; a ball may only end up in the lake',()=>{
  const at=(p,s)=>{const q=D.point(p),a=D.tangent(p);return {p,a,x:q.x-Math.sin(a)*s,y:q.y+Math.cos(a)*s};},travel=D.laneHalf+38;
  const defs=[...[[.16,-57],[.21,57],[.46,-57],[.585,57],[.685,-57],[.785,57],[.885,57]].map(([p,s])=>({kind:'ink',rx:90,ry:49,...at(p,s)})),
    ...[.12,.27,.39,.55,.67,.82,.91].map(p=>({kind:'paper',travel,r:28,...at(p,0)}))],r={environmentEvents:{defs}};
  assert.ok(defs.some(d=>!S.regge(d.x,d.y)),'in the game two of them hang over the gap');const ids=defs.slice();assert.equal(S.eventi(r),true);
  assert.deepEqual(r.environmentEvents.defs,ids,'same list, same order: the dice of the game do not notice');
  for(const d of defs)if(d.kind==='ink')for(let i=0;i<24;i++){const b=i/24*6.283,u=Math.cos(b)*90,v=Math.sin(b)*49,x=d.x+u*Math.cos(d.a)-v*Math.sin(d.a),y=d.y+u*Math.sin(d.a)+v*Math.cos(d.a);
    assert.ok(S.regge(x,y)&&!S.nelLago(x,y),`ink at ${d.p}`);}
  else for(let k=-1;k<=1.001;k+=.1){const s=k*travel*(d.side||1),x=d.x-Math.sin(d.a)*s,y=d.y+Math.cos(d.a)*s;assert.ok(S.regge(x,y),`ball at ${d.p}, ${k.toFixed(1)}`);if(k<.5)assert.equal(S.nelLago(x,y),false,`ball at ${d.p} comes out of the ink`);}
  assert.equal(new Set(defs.map(d=>d.kind+d.p)).size,defs.length,'no two in the same place');assert.equal(S.eventi({}),false,'not before the events exist');
});
test('every sound of the desk exists',()=>{
  const asked=[...read(T3+'70c-scrivania-3d.js').matchAll(/(?:suoni: \[(.*?)\]\]|cordolo: \[(.*?)\]|sfx\('(\w+)'\))/gs)].flatMap(m=>[...m[0].matchAll(/'(\w+)'/g)].map(q=>q[1])).concat('elastico');
  assert.ok(asked.length>=12,asked.join());for(const n of asked)assert.ok(SU.ha(n)||n==='landing',n);
});
