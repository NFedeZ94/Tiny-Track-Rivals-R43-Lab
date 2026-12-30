'use strict';
// Market Rush in 3D, what holds a car and what does not: checkout belt, barrier, sauce, cardboard, robot, frost, walls. Real races, no page.
const {test}=require('node:test'),assert=require('node:assert/strict'),{race,world,scene}=require('./test-fixtures/market-r31.cjs');
const w=world(),M=w.TTRMarket3D,D=w.TTRMarketTrack,K=w.TTRCore,Q=w.TTRCordoli3D['market-rush'],TAU=Math.PI*2,plain=x=>JSON.parse(JSON.stringify(x));
const side=(p,v)=>{const q=D.point(p),a=D.tangent(p);return {x:q.x-Math.sin(a)*v,y:q.y+Math.cos(a)*v,a};};
// One car alone on the circuit, put where it is needed. `steer(c,r)` drives it.
function alone(car=0,seed=3){const g=race({n:2,car,seed}),r=g.race,c=r.player,o=r.cars.find(q=>q!==c);Object.assign(o,{done:true,x:-9e3});r.countdown=0;r.pickups.forEach(p=>p.cool=1e9);return {g,r,c,
  put(p,v,speed,at={}){const q=side(p,v);Object.assign(c,{x:q.x,y:q.y,a:q.a,p,lastP:p,routeStableP:p,auditP:p,speed,skidVX:0,skidVY:0,hitVX:0,hitVY:0,jump:0,jumpCd:0,offtrack:false,respawnGrace:0,marketState:null,onBridge:false,pilota3d:null,marketSauce:false},at);
    c.lastValidPosition={x:q.x,y:q.y,a:q.a,p,laps:c.lapsCompleted,flags:c.flags.slice()};return c;},
  // cars speed up by themselves: who wants to go slowly brakes
  go(n,steer=()=>0,gas=true){for(let i=0;i<n;i++){const k=typeof gas==='function'?gas(c):gas;g.step(1,{steer:Math.max(-1,Math.min(1,steer(c,r))),gas:k,brake:!k});}return c;}};}
const towards=(x,y)=>c=>K.angleDiff(Math.atan2(y-c.y,x-c.x),c.a)*4,open=r=>{r.regole3d.mossa=r.time-9;};
test('the map stays the owner\'s: road, belt, jump and boxes; of the old loose goods nothing is left on the road',()=>{
  assert.equal(Math.round(D.length),11052);assert.deepEqual([D.entry,D.exit].map(v=>+v.toFixed(3)),[.698,.927]);assert.equal(w.TTRRegole3D.pista('market-rush',true),null,'a single map');
  const {r}=alone();assert.equal(r.regole3d.versione,'R4');assert.equal(!!r.extraPilot,false);assert.deepEqual([...new Set(r.regole3d.oggetti.map(o=>o.type))].sort(),['palco-3d','palco-cancello','palco-mobile','palco-muro']);assert.deepEqual(plain(r.marketEvents),[]);assert.equal(r.marketCartContactV1,true);
});
test('on lap one the belt cannot be entered, from any side and at any speed; who insists is back on the road within six seconds',()=>{
  for(const speed of [120,220,308])for(const aim of [-40,-12,0,12,40]){const t=alone(),c=t.put(.69,0,speed);let on=false,back=0;
    for(let i=0;i<60*7;i++){t.go(1,towards(D.belt.x+aim,c.y>1760?1760:1500));on||=c.onBridge||!!c.marketState;if((c.shortcutRespawns||0)>0&&!back)back=i/60;}assert.equal(on,false,`speed ${speed}, aim ${aim}`);assert.ok(back>0&&back<6.2,`speed ${speed}, aim ${aim}: ${back}`);assert.ok(c.y>D.belt.y1-60||back,'never beyond the barrier');}
});
test('when the first car starts lap two the till rings, the belt starts, the barrier lifts: open for everybody, to the end',()=>{
  const g=race({n:4,seed:2}),r=g.race,played=[];g.page.TTRSound={...g.page.TTRSound};let at=null,open=null;for(let i=0;i<60*60&&open===null;i++){g.step(1);if(r.regole3d.mossa!==null&&at===null){at=r.time;assert.ok(r.cars.some(c=>c.lapsCompleted===1));}if(r.regole3d.aperto)open=r.time;}
  assert.ok(at>25&&at<45,String(at));assert.ok(Math.abs(open-at-1.5)<.03);assert.ok(r.regole3d.cancello.every(o=>!o.solid&&o.pocketed));const C=M.circuito;assert.deepEqual(plain(C.suoni),[[0,'cassa'],[.35,'rullo']]);void played;
  for(const [,n] of [...C.suoni,...C.pioggia.suoni,[0,C.rimbalzo.suono],...C.cordolo.map(n=>[0,n]),[0,'lavapavimenti']])assert.ok(g.page.TTRSuoni3D.ha(n),'a sound for '+n);
});
test('straight and centred one rides the belt from end to end and gains; crooked one bounces off the mouth',()=>{
  const t=alone(),c=t.put(.655,20,300);open(t.r);t.go(2);const start=t.r.time;let deck=false;const u=t.g.page.TTRPilota3D;for(let i=0;i<60*12&&!(c.shortcutCompleted>0);i++){c.marketTry=!c.marketState&&c.routeStableP<.712||!!c.marketState;const k=u.guida(c,t.r,{steer:0,gas:true})||{steer:0,gas:true};t.g.step(1,{steer:k.steer,gas:k.gas,brake:!!k.pedal});deck||=c.onBridge;}
  assert.equal(deck,true);assert.equal(c.shortcutCompleted,1);assert.equal(c.shortcutRespawns||0,0);const belt=t.r.time-start;assert.ok(belt<6.6,'belt '+belt);
  const z=alone(),d=z.put(.69,0,0,{x:D.belt.x-26,y:D.belt.y1+60,a:-Math.PI/2-.5,speed:200,marketState:'approach',marketT:.2,marketTravel:0,routeStableP:.745});open(z.r);z.r.regole3d.aperto=true;z.go(20,()=>0);assert.equal(d.onBridge,false,'too crooked');assert.ok(d.y>D.belt.y1-2);
});
test('the flanks of the belt are walls for who is on the floor, and nothing for who rides it',()=>{
  for(const [x,a] of [[D.belt.x-120,0],[D.belt.x+110,Math.PI]]){const t=alone(),c=t.put(.8,0,0,{x,y:1250,a,speed:240});open(t.r);let near=1e9;for(let i=0;i<50&&!(c.shortcutRespawns>0);i++){t.go(1);if(c.respawnGrace>0)break;assert.equal(Math.sign(c.x-D.belt.x),Math.sign(x-D.belt.x),'not across');near=Math.min(near,Math.abs(c.x-D.belt.x));}assert.ok(near>40&&near<75,'stopped at its side: '+near);}
  const t=alone(),c=t.put(.8,0,0,{x:D.belt.x,y:1500,a:-Math.PI/2,speed:250,marketState:'deck',onBridge:true,marketT:.35,marketTravel:300,routeStableP:.778});open(t.r);t.go(60);assert.ok(c.y<1300,'rides on: '+c.y);assert.equal(c.onBridge,true);assert.ok(M.circuito.quota(c)>41,'at its height');
});
test('the robot follows the clock alone, stays on the road, always leaves room for a car and is slower than one',()=>{
  let near=1e9;for(let t=0;t<M.ROBOT.giro*2;t+=.05){const q=M.robot(t),q2=M.robot(t+.01),n=K.nearestTrack(q,D.points),h=D.width(n.p);assert.ok(n.distance+M.ROBOT.r<h,`off the road at ${t}`);near=Math.min(near,h+n.distance-M.ROBOT.r);assert.ok(Math.hypot(q.vx,q.vy)<150);
    assert.ok(Math.hypot((q2.x-q.x)/.01-q.vx,(q2.y-q.y)/.01-q.vy)<2,'the speed it declares is the one it has');assert.deepEqual(plain(M.robot(t)),plain(M.robot(t)));}
  assert.ok(near>=92,'free beside it: '+near);assert.ok(Math.hypot(M.robot(3).x-M.robot(3+M.ROBOT.giro).x,M.robot(3).y-M.robot(3+M.ROBOT.giro).y)<1e-6);
});
test('the robot is solid: who runs into it bounces and never goes through; the race says it once per hit',()=>{
  for(const T of [2,7.5,13,18])for(const from of [-1,1]){const t=alone();t.r.time=T;const q=M.robot(T+.35),c=t.put(.56,0,300,{x:q.x+from*130,y:q.y,a:from>0?Math.PI:0});let min=1e9;for(let i=0;i<40;i++){t.go(1);const k=M.robot(t.r.time);min=Math.min(min,Math.hypot(k.x-c.x,k.y-c.y));}
    assert.ok(min>M.ROBOT.r+8,`through it at ${T}: ${min}`);assert.ok(t.r.regole3d.conti.robot>=1&&t.r.regole3d.conti.robot<=3);}
});
test('where the robot has just passed the floor is wet, less and less, then dry; elsewhere never',()=>{
  const t=M.ROBOT.giro*1.25,q=s=>M.robot(t-s);assert.ok(M.bagnato(q(.6).x,q(.6).y,t)>.95);assert.ok(M.bagnato(q(2.5).x,q(2.5).y,t)<.3);assert.equal(M.bagnato(q(3.2).x,q(3.2).y,t),0);const g=[.4,1.6,2.1,2.6].map(s=>M.bagnato(q(s).x,q(s).y,t));for(let i=1;i<4;i++)assert.ok(g[i]<=g[i-1]+1e-9,g.join());assert.equal(M.bagnato(1000,300,t),0);
  const c={...q(.6),jump:0};assert.ok(Math.abs(M.presa(c,{time:t})-(1-M.ACQUA))<.02);assert.equal(M.presa({...c,jump:.2},{time:t}),1,'not in the air');
});
test('the frost: tyres hold less from the freezers to the mouth of the hairpin, softly at both ends, never on the belt',()=>{
  const at=(p,v=0)=>M.presa({...side(p,v),jump:0},{time:0});assert.ok(at(.65)<=1-M.GELO+.001);assert.ok(at(.65,90)<.7);assert.equal(at(.6),1);assert.equal(at(.75),1);let last=1;for(let p=.612;p<.64;p+=.001){const v=at(p);assert.ok(Math.abs(v-last)<.12);last=v;}
  assert.equal(M.presa({x:D.belt.x,y:1500,jump:0,onBridge:true},{time:0}),1);
  const turn=p=>{const t=alone();const c=t.put(p,-40,300);const a=c.a;t.go(18,()=>.6);return Math.abs(K.angleDiff(c.a,a));};assert.ok(turn(.64)<turn(.5)*.8,`${turn(.64)} against ${turn(.5)}`);
});
test('every car that comes fast and straight on the cardboard flies over the sauce; the slow one ends up in it; beside it there is a dry lane',()=>{
  for(let car=0;car<20;car++){const t=alone(car),c=t.put(.329,-68,0);c.speed=c.profile.max;let flew=false;for(let i=0;i<60;i++){t.go(1,(c)=>K.angleDiff(D.tangent(c.routeStableP),c.a)*4);flew||=c.jump>.3;}assert.ok(flew,'car '+car);assert.equal(t.r.regole3d.conti.passata||0,0,`car ${car} lands in the sauce`);}
  const s=alone(),c=s.put(.334,-68,120);s.go(70,c=>K.angleDiff(D.tangent(c.routeStableP),c.a)*4,c=>c.speed<125);assert.equal(c.marketCartJumps||0,0);assert.equal(s.r.regole3d.conti.passata,1);
  const f=alone(),d=f.put(.33,84,280);f.go(70,c=>K.angleDiff(D.tangent(c.routeStableP),c.a)*4+(84-((c.x-D.point(c.routeStableP).x)*-Math.sin(D.tangent(c.routeStableP))+(c.y-D.point(c.routeStableP).y)*Math.cos(D.tangent(c.routeStableP))))*.03);assert.equal(f.r.regole3d.conti.passata||0,0,'the lane beside it is dry');assert.equal(d.marketCartJumps||0,0);
});
test('the sauce slows as much as the map says, and only on the ground',()=>{
  const [X,Y]=Q.salsa,t=alone(),c=t.put(.348,0,250,{x:X,y:Y});assert.ok(M.nellaPassata(X,Y));t.go(6,()=>0,false);assert.ok(c.jamTimer>0);assert.equal(c.marketSauce,true);const j=alone(),d=j.put(.348,0,250,{x:X,y:Y,jump:.5,jumpTotal:.5});j.go(6,()=>0,false);assert.ok(!(d.jamTimer>0));
});
test('straight walls hold: thrown at them from everywhere no car ends up inside, and none stays stuck',()=>{
  let s=7;const rnd=()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296;};const t=alone(1),c=t.c;let hits=0;
  for(const [x0,y0,x1,y1] of Q.muri){for(let k=0;k<10;k++){const a=rnd()*TAU,cx=(x0+x1)/2,cy=(y0+y1)/2,ux=Math.cos(a),uy=Math.sin(a),h=Math.min((x1-x0)/2/Math.abs(ux||1e-9),(y1-y0)/2/Math.abs(uy||1e-9))+75,px=cx+ux*h,py=cy+uy*h;if(px<40||py<40||px>3410||py>2300||!M.regge(px,py))continue;
    t.put(.8,0,0,{x:px,y:py,a:a+Math.PI+(rnd()-.5)*1.2,speed:300});let deep=0;for(let i=0;i<45;i++){t.go(1,()=>0);if(c.respawnGrace>0)break;deep=Math.max(deep,Math.min(c.x-x0,x1-c.x,c.y-y0,y1-c.y));}hits++;assert.ok(deep<4,`the middle of the car is ${deep.toFixed(1)} px inside ${[x0,y0,x1,y1]}`);}}
  assert.ok(hits>100,String(hits));
});
test('nothing solid is on the road or touches another thing; the only things on it are robot, sauce, cardboard and frost',()=>{
  const gap=(x,y)=>{const n=K.nearestTrack({x,y},D.points);return n.distance-D.width(n.p);};for(const [x,y,r] of Q.oggetti)assert.ok(gap(x,y)-r>14,`${x},${y}: ${gap(x,y)-r}`);
  for(const [x0,y0,x1,y1] of Q.muri)for(let i=0;i<=20;i++)for(const [x,y] of [[x0+(x1-x0)*i/20,y0],[x0+(x1-x0)*i/20,y1],[x0,y0+(y1-y0)*i/20],[x1,y0+(y1-y0)*i/20]])assert.ok(gap(x,y)>14,`${[x0,y0,x1,y1]}: ${gap(x,y)}`);
  const O=Q.oggetti,W=Q.muri.slice(0,-3);for(let i=0;i<O.length;i++){for(let j=0;j<i;j++)assert.ok(Math.hypot(O[i][0]-O[j][0],O[i][1]-O[j][1])>=O[i][2]+O[j][2]-6,`${O[i]} and ${O[j]}`);for(const [a,b,c,d] of W){const x=Math.max(a,Math.min(c,O[i][0])),y=Math.max(b,Math.min(d,O[i][1]));assert.ok(Math.hypot(O[i][0]-x,O[i][1]-y)>=O[i][2]-4,`${O[i]} and wall ${[a,b,c,d]}`);}}
  for(let i=0;i<W.length;i++)for(let j=0;j<i;j++){const [a,b,c,d]=W[i],[e,f,g,h]=W[j];assert.ok(c<=e+1||g<=a+1||d<=f+1||h<=b+1,`walls ${W[i]} and ${W[j]}`);}
});
test('on the last lap the pyramid of tins comes down: only to look at, and no tin reaches the road',()=>{
  const B=scene(world()).B,P=B.pista,L=B.pelati,C=M.circuito;assert.ok(C.pioggia.da>2&&C.pioggia.da<2.17);const q={};let moved=0;
  L.LATTINE.forEach((o,i)=>{for(let s=0;s<=L.FINE;s+=.1){L.pelato(i,s,q);assert.ok(P.fuori(q.x,q.z)>.7,'a tin on the road');assert.ok(q.y>.1);}if(L.CADUTA[i]){moved++;const a=L.pelato(i,L.FINE,{});assert.ok(Math.abs(Math.cos(a.giu))<.02,'it ends lying down');}});assert.equal(moved,55);
  const end=L.LATTINE.map((_,i)=>L.pelato(i,L.FINE,{}));for(let i=0;i<end.length;i++)for(let j=0;j<i;j++)if(L.CADUTA[i]&&L.CADUTA[j]&&Math.abs(end[i].y-end[j].y)<.05)assert.ok(Math.hypot(end[i].x-end[j].x,end[i].z-end[j].z)>.2,'two tins in the same place');
  const t=alone(),before=t.r.regole3d.oggetti.map(o=>o.solid);t.r.regole3d.pioggia=t.r.time;t.go(200);assert.deepEqual(t.r.regole3d.oggetti.map(o=>o.solid),before);
});
test('without the 3D view the same race still shows frost, sauce, wet floor and robot',()=>{
  const calls=[],g=new Proxy({},{get:(_,k)=>(...a)=>{calls.push(k);},set:()=>true});const t=alone();M.circuito.disegna2D(g,t.r);assert.ok(calls.filter(k=>k==='stroke').length===2&&calls.includes('fill'));assert.equal(calls.filter(k=>k==='save').length,calls.filter(k=>k==='restore').length);
});
test('the other extra circuits keep their own rules; the market has left that group, in race and online',()=>{
  const {page}=alone().g;assert.deepEqual([...page.TTRExtraPilot.ids],['sofa-loop','playroom-panic','laundry-slide','terrazza-veloce','lab-finale']);assert.equal(page.TTRRegole3D.supportato('market-rush'),true);assert.ok(!require('./site/js/71-r18-extra-online-presentation.js').TRACKS.includes('market-rush'));
});
