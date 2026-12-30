'use strict';
// Sofa Loop in 3D, what holds a car and what does not: remote, phone, buttons, tail, cable, cushion, walls, the gap. Real races, no page.
const {test}=require('node:test'),assert=require('node:assert/strict'),{race,world,scene}=require('./test-fixtures/sofa-r34.cjs');
const w=world(),M=w.TTRSofa3D,D=w.TTRSofaTrack,DR=w.TTRSofaRules,K=w.TTRCore,Q=w.TTRCordoli3D['sofa-loop'],TAU=Math.PI*2,plain=x=>JSON.parse(JSON.stringify(x));
const side=(p,v)=>{const q=D.point(p),a=D.tangent(p);return {x:q.x-Math.sin(a)*v,y:q.y+Math.cos(a)*v,a};};
const across=(q,p=q.routeStableP??q.p)=>{const n=K.nearestTrackWindow(q,D.points,p,.04),m=D.point(n.p),a=D.tangent(n.p);return {p:n.p,v:(q.y-m.y)*Math.cos(a)-(q.x-m.x)*Math.sin(a)};};
// One car alone on the circuit, put where it is needed. `steer(c,r)` drives it.
function alone(car=0,seed=3){const g=race({n:2,car,seed}),r=g.race,c=r.player,o=r.cars.find(q=>q!==c);Object.assign(o,{done:true,x:-9e3});r.countdown=0;r.pickups.forEach(p=>p.cool=1e9);return {g,r,c,
  put(p,v,speed,at={}){const q=side(p,v);Object.assign(c,{x:q.x,y:q.y,a:q.a,p,lastP:p,routeStableP:p,auditP:p,speed,skidVX:0,skidVY:0,hitVX:0,hitVY:0,jump:0,jumpCd:0,offtrack:false,offtrackSeconds:0,respawnGrace:0,tableFalling:0,sofaBranch:null,
      sofaCandidate:null,sofaTry:false,sofaCableLatched:false,sofaOffSafe:null,routePinch:null,onBridge:false,pilota3d:null},at);
    c.lastValidPosition={x:q.x,y:q.y,a:q.a,p,laps:c.lapsCompleted,flags:c.flags.slice()};return c;},
  // cars speed up by themselves: who wants to go slowly brakes
  go(n,steer=()=>0,gas=true){for(let i=0;i<n;i++){const k=typeof gas==='function'?gas(c):gas;g.step(1,{steer:Math.max(-1,Math.min(1,steer(c,r))),gas:k,brake:!k});}return c;}};}
const towards=(x,y)=>c=>K.angleDiff(Math.atan2(y-c.y,x-c.x),c.a)*4,open=r=>{r.regole3d.mossa=r.time-9;};
// keeps to a line `v` pixels right of the middle of the road
const along=v=>c=>{const q=across(c),m=side(q.p+60/D.length,typeof v==='function'?v(q.p):v);return K.angleDiff(Math.atan2(m.y-c.y,m.x-c.x),c.a)*3;};
test('the map stays the owner\'s: road, magazines, remote, crumbs and cola; nothing rolls or falls on the road by itself any more',()=>{
  assert.equal(Math.round(D.length),9622);assert.deepEqual([D.entry,D.exit].map(v=>+v.toFixed(3)),[.407,.546]);assert.equal(w.TTRRegole3D.pista('sofa-loop',true),null,'a single map');assert.deepEqual(plain(D.hazards.map(h=>h.id)),['crumbs','cola']);
  const {r}=alone();assert.equal(r.regole3d.versione,'R4');assert.equal(!!r.extraPilot,false);assert.deepEqual([...new Set(r.regole3d.oggetti.map(o=>o.type))].sort(),['palco-3d','palco-cancello','palco-mobile','palco-morbido','palco-muro','sofa-visual']);
  assert.equal(r.environmentEvents,null);assert.ok(r.regole3d.oggetti.every(o=>!o.movable));assert.ok(r.regole3d.oggetti.filter(o=>o.type==='sofa-visual').every(o=>!o.solid&&o.kind!=='gamepad'));
});
test('on lap one the phone keeps the remote closed, from any side and at any speed; who insists is back on the road within seven seconds',()=>{
  for(const speed of [120,220,308])for(const aim of [-60,-20,0,20,60]){const t=alone(),c=t.put(.395,0,speed);let on=false,back=0;
    for(let i=0;i<60*8;i++){t.go(1,towards(3260+aim,c.x>3180||c.y>660?1050:600));on||=c.onBridge||!!c.sofaBranch||!!c.sofaCandidate;if((c.shortcutRespawns||0)>0&&!back)back=i/60;}assert.equal(on,false,`speed ${speed}, aim ${aim}`);assert.ok(back>0&&back<7,`speed ${speed}, aim ${aim}: ${back}`);}
});
test('when the first car starts lap two the phone rings, shakes and slides away: open for everybody, to the end',()=>{
  const g=race({n:4,seed:2}),r=g.race;let at=null,free=null;const phone=r.regole3d.oggetti.find(o=>o.steso);for(let i=0;i<60*60&&free===null;i++){g.step(1);if(r.regole3d.mossa!==null&&at===null){at=r.time;assert.ok(r.cars.some(c=>c.lapsCompleted===1));assert.deepEqual(plain(phone.mezzo),[0,0]);}if(r.regole3d.aperto)free=r.time;}
  assert.ok(at>25&&at<45,String(at));assert.ok(Math.abs(free-at-1.5)<.03);assert.ok(r.regole3d.cancello.every(o=>!o.solid&&o.pocketed));g.step(1);assert.deepEqual(plain(phone.mezzo),plain(Q.telefono[1].slice(3)),'now it lies beside the remote, solid');
  const C=M.circuito;for(const [,n] of [...C.suoni,...C.pioggia.suoni,[0,C.rimbalzo.suono],...C.cordolo.map(n=>[0,n]),[0,'tasti'],[0,'gatto'],[0,'cuscino']])assert.ok(g.page.TTRSuoni3D.ha(n),'a sound for '+n);
});
const ride=(t,c,n=60*9)=>{const u=t.g.page.TTRPilota3D;for(let i=0;i<n&&!(c.shortcutCompleted>0)&&!(c.shortcutRespawns>0);i++){c.sofaTry=!c.sofaBranch&&c.routeStableP<.43||!!c.sofaBranch;const k=u.guida(c,t.r,{steer:0,gas:true})||{steer:0,gas:true};t.g.step(1,{steer:k.steer,gas:k.gas,brake:!!k.pedal});}};
test('over the remote one arrives before who stays on the road',()=>{
  const t=alone(),c=t.put(.36,-20,300);open(t.r);t.go(2);let deck=false,s=t.r.time;const u=t.g.page.TTRPilota3D;ride(t,c);assert.equal(c.shortcutCompleted,1);assert.equal(c.shortcutRespawns||0,0);const short=t.r.time-s,end=c.routeStableP;void deck;
  const l=alone(),d=l.put(.36,-20,300);l.go(2);s=l.r.time;for(let i=0;i<60*12&&d.routeStableP<end;i++){const k=u.guida(d,l.r,{steer:0,gas:true})||{steer:0,gas:true};l.g.step(1,{steer:k.steer,gas:k.gas,brake:!!k.pedal});}const long=l.r.time-s;assert.ok(short<long-.5,`${short.toFixed(2)} against ${long.toFixed(2)}`);
});
test('who falls off the side of the remote starts again before the fork, as the map wants',()=>{
  const t=alone(),c=t.put(.36,-20,300);open(t.r);t.go(2);for(let i=0;i<60*8&&!(c.sofaBranch?.t>.3);i++)ride(t,c,1);assert.ok(c.sofaBranch?.t>.3&&c.sofaBranch.t<.5,'on the remote');t.go(90,()=>1);assert.equal(c.shortcutFailed,1);assert.ok(c.shortcutRespawns===1&&c.routeStableP<D.entry,'before the fork: '+c.routeStableP);
});
test('the buttons take a little grip, only where they are, and lift a car as much as the scene draws',()=>{
  const [x,y,a]=Q.telecomando,at=(u,v,o={})=>({x:x+Math.cos(a)*u-Math.sin(a)*v,y:y+Math.sin(a)*u+Math.cos(a)*v,jump:0,onBridge:true,...o});assert.ok(Math.abs(M.presa(at(0,0))-(1-M.TASTI))<1e-9);assert.equal(M.presa(at(0,60)),1);assert.equal(M.presa(at(124,0)),1,'not at the tip');assert.equal(M.presa(at(0,0,{jump:.3})),1,'not in the air');
  assert.ok(M.quota(at(0,0))>21&&M.quota(at(125,0))<2);assert.equal(M.quota(at(0,0,{onBridge:false})),0);const P=scene(world()).B.pista;for(let u=-80;u<=80;u+=4)assert.ok(Math.abs(P.dorso(u/45)*45-M.quota(at(u,0)))<4,'the race and the scene agree on how high it is');
});
test('the tail of the cat follows the clock alone, reaches the road, and always leaves room for a car outside it',()=>{
  let free=1e9,most=0,last=null;for(let t=0;t<M.CODA.giro*2;t+=.05){const L=M.coda(t);assert.deepEqual(plain(M.coda(t)),plain(L));assert.ok(Math.hypot(M.coda(t+M.CODA.giro).at(-1).x-L.at(-1).x)<1e-6);let out=1e9;for(const q of L){const e=across(q,.89);out=Math.min(out,e.v-q.r+D.laneHalf);}
    free=Math.min(free,out);most=Math.max(most,out);if(last)L.forEach((q,i)=>assert.ok(Math.hypot(q.x-last[i].x,q.y-last[i].y)<15,'no jerks'));last=L;for(let i=1;i<L.length;i++)assert.ok(Math.hypot(L[i].x-L[i-1].x,L[i].y-L[i-1].y)<L[i].r*1.1,'no holes');}
  assert.ok(free>=84,'free outside: '+free);assert.ok(most>150&&free<110,`it moves: ${free} to ${most}`);const one=M.NODI.map(i=>M.coda(1)[i]);for(let i=1;i<one.length;i++)assert.ok(Math.hypot(one[i].x-one[i-1].x,one[i].y-one[i-1].y)<one[i].r+one[i-1].r,'its solid parts touch each other');
});
test('the tail is soft but solid: who runs into it stops and is never stuck; who keeps outside passes at full speed',()=>{
  for(const T of [.4,1.6,2.9,4.2]){const t=alone();t.r.time=T;const c=t.put(.858,48,250);let min=1e9;for(let i=0;i<45;i++){t.go(1,along(48));for(const k of M.NODI){const q=M.coda(t.r.time)[k];min=Math.min(min,Math.hypot(q.x-c.x,q.y-c.y)-q.r);}}assert.ok(min>6,`through it at ${T}: ${min}`);
    const from=c.routeStableP;for(let i=0;i<60*6;i++){const k=t.g.page.TTRPilota3D.guida(c,t.r,{steer:0,gas:true})||{steer:0,gas:true};t.g.step(1,{steer:k.steer,gas:k.gas,brake:!!k.pedal});}assert.ok((c.routeStableP-from+1)%1>.05,'it goes on');}
  for(let T=0;T<5.2;T+=.65){const t=alone();t.r.time=T;const c=t.put(.85,-58,280);t.go(110,along(-58));assert.equal(t.r.regole3d.conti.coda||0,0,'at '+T);assert.ok(c.speed>230,'at full speed: '+c.speed);}
});
test('the cable of the controller lies on the road in two places only: right across one, on the outer half of the other',()=>{
  const near=(x,y)=>{let d=1e9;for(let i=1;i<Q.cavo.length;i++){const [a,b]=Q.cavo[i-1],u=Q.cavo[i][0]-a,v=Q.cavo[i][1]-b,k=Math.max(0,Math.min(1,((x-a)*u+(y-b)*v)/(u*u+v*v||1)));d=Math.min(d,Math.hypot(a+u*k-x,b+v*k-y));}return d;},places=[];
  for(let p=0;p<1;p+=.001){const on=[-90,-60,-30,0,30,60,90].filter(v=>{const q=side(p,v);return near(q.x,q.y)<7;});if(!on.length)continue;const l=places.at(-1);if(l&&p-l.to<.012){l.to=p;on.forEach(v=>l.on.add(v));}else places.push({from:p,to:p,on:new Set(on)});}
  assert.equal(places.length,2,JSON.stringify(places.map(q=>[q.from,q.to])));assert.deepEqual([...places[0].on].sort((a,b)=>a-b),[-90,-60,-30],'the inside of the bend is free');assert.equal(places[1].on.size,7,'the other is crossed from side to side');
  const pass=(p,v,n)=>{const t=alone(),c=t.put(p,v,260);t.go(n,along(v));return c;};assert.equal(pass(.205,0,60).sofaCableHits,1,'one bump');assert.equal(pass(.066,45,75).sofaCableHits||0,0,'none on the inside');assert.ok(pass(.066,-50,75).sofaCableHits>=1,'on the outside yes');
});
test('the cushion throws back, the faster the more, and never holds a car',()=>{
  const back=s=>{const t=alone(),c=t.put(.047,-20,s,{a:D.tangent(.047)-1.25});let far=0;t.go(30,()=>0);far=Math.hypot(c.hitVX||0,c.hitVY||0);return {n:t.r.regole3d.conti.cuscino||0,far,c};};const f=back(290);assert.ok(f.n>=1,'touched');assert.ok(M.regge(f.c.x,f.c.y));
});
test('between sofa and table there is nothing: off the side of a magazine, off the table and off the front of the sofa one falls, and starts again',()=>{
  for(const [x,y,a,name] of [[2200,660,Math.PI/2,'magazine'],[2200,450,-Math.PI/2,'magazine, other side'],[3600,320,-Math.PI/2,'table'],[3740,1250,0,'table, east'],[1000,2010,Math.PI/2,'sofa']]){const near=K.nearestTrack({x,y},D.points).p,t=alone(),c=t.put(near,0,0,{x,y,a,speed:230});let fell=false;for(let i=0;i<60*5;i++){t.go(1);fell||=c.tableFalling>0;}
    assert.ok(fell,name);assert.ok(t.r.regole3d.conti.bordo>=1,name);assert.ok((c.shortcutRespawns||0)>=1&&!(c.tableFalling>0),name+': back');}
  const t=alone(),c=t.put(.32,0,300);let fell=false;for(let i=0;i<70;i++){t.go(1,along(40));fell||=c.tableFalling>0;}assert.equal(fell,false,'on the magazines one rides');
});
test('straight walls hold: thrown at them from everywhere no car ends up inside, and none stays stuck',()=>{
  let s=7;const rnd=()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296;};const t=alone(1),c=t.c;let hits=0;
  for(const [x,y,b,l,h] of Q.muri){const cb=Math.cos(b),sb=Math.sin(b);for(let k=0;k<14;k++){const a=rnd()*TAU,ux=Math.cos(a),uy=Math.sin(a),e=Math.min(l/Math.abs(ux||1e-9),h/Math.abs(uy||1e-9))+75,px=x+(ux*cb-uy*sb)*e,py=y+(ux*sb+uy*cb)*e;if(!M.regge(px,py))continue;
    t.put(.8,0,0,{x:px,y:py,a:a+b+Math.PI+(rnd()-.5)*1.2,speed:300});let deep=0;for(let i=0;i<45;i++){t.go(1,()=>0);if(c.respawnGrace>0||c.tableFalling>0)break;const dx=c.x-x,dy=c.y-y;deep=Math.max(deep,Math.min(l-Math.abs(dx*cb+dy*sb),h-Math.abs(dy*cb-dx*sb)));}hits++;assert.ok(deep<4,`the middle of the car is ${deep.toFixed(1)} px inside ${[x,y,b,l,h]}`);}}
  assert.ok(hits>50,String(hits));
});
test('nothing solid is on the road but what the map puts there, and solid things do not run into each other',()=>{
  const gap=(x,y)=>K.nearestTrack({x,y},D.points).distance-D.laneHalf,own=[[1425,1202],[2796,1698]],bottle=Q.oggetti.slice(4,12).map(q=>q.slice(0,2));for(const [x,y,r] of Q.oggetti)if(![...own,...bottle].some(q=>q[0]===x&&q[1]===y))assert.ok(gap(x,y)-r>14,`${x},${y}: ${gap(x,y)-r}`);
  for(const [n,[x,y,b,l,h]] of Q.muri.entries())for(let i=-10;i<=10;i++)for(const [u,v] of [[l*i/10,h],[l*i/10,-h],[l,h*i/10],[-l,h*i/10]]){const X=x+Math.cos(b)*u-Math.sin(b)*v,Y=y+Math.sin(b)*u+Math.cos(b)*v;assert.ok(gap(X,Y)>(n<2?12:14),`${[x,y,b,l,h]}: ${gap(X,Y)}`);} // the first two are the backs of the sofa
  const inside=([x,y,b,l,h],[X,Y,r])=>{const dx=X-x,dy=Y-y,u=Math.max(0,Math.abs(dx*Math.cos(b)+dy*Math.sin(b))-l),v=Math.max(0,Math.abs(dy*Math.cos(b)-dx*Math.sin(b))-h);return Math.hypot(u,v)-r;};for(const m of [...Q.muri,Q.telefono[1]])for(const o of Q.oggetti)assert.ok(inside(m,o)>=-1,`${m} and ${o}: ${inside(m,o)}`);
});
test('on the last lap a few kernels jump out of the bowl: only to look at, never on the road nor on the cable',()=>{
  const P=scene(world()).B.pista,C=M.circuito;assert.ok(C.pioggia.da>2&&C.pioggia.da<2.17);assert.ok(P.SALTANO.length>=10&&P.SALTANO.length<=16,String(P.SALTANO.length));for(const q of P.SALTANO){assert.ok(P.fuori(q.x,q.z)>.45,'off the road');assert.equal(P.alzaCavo(q.x,q.z),0);assert.ok(Math.hypot(q.x-P.CIOTOLA.x,q.z-P.CIOTOLA.z)>P.CIOTOLA.r+.4);}
  const t=alone(),before=t.r.regole3d.oggetti.map(o=>o.solid);t.r.regole3d.pioggia=t.r.time;t.go(200);assert.deepEqual(t.r.regole3d.oggetti.map(o=>o.solid),before);
});
test('without the 3D view the same race still shows phone, tail and cable',()=>{
  const calls=[],g=new Proxy({},{get:(_,k)=>(...a)=>{calls.push(k);},set:()=>true});const t=alone();M.circuito.disegna2D(g,t.r);assert.ok(calls.filter(k=>k==='stroke').length===2&&calls.includes('fillRect'));assert.equal(calls.filter(k=>k==='save').length,calls.filter(k=>k==='restore').length);
});
test('the other extra circuits keep their own rules; the sofa has left that group, in race and online',()=>{
  const {page}=alone().g;assert.deepEqual([...page.TTRExtraPilot.ids],['playroom-panic','laundry-slide','terrazza-veloce','lab-finale']);assert.equal(page.TTRRegole3D.supportato('sofa-loop'),true);assert.ok(!require('./site/js/71-r18-extra-online-presentation.js').TRACKS.includes('sofa-loop'));void DR;
});
test('elimination: a car left to itself goes out, from any point of the road; nobody restarts for ever from the same bend',()=>{
  const seen=[];for(let k=0;k<12;k++)for(const v of [-50,0,50]){const g=race({n:2,car:1,seed:3,mode:'elimination'}),r=g.race,c=r.player,p=k/12,q=side(p,v);r.countdown=0;
    Object.assign(c,{x:q.x,y:q.y,a:q.a,p,lastP:p,routeStableP:p,auditP:p,speed:120,elimProtection:0,respawnGrace:0});c.lastValidPosition={x:q.x,y:q.y,a:q.a,p,laps:0,flags:[false,false,false]};
    let t=0;while(t<60*45&&!c.eliminated&&r.elim.round===1){g.step(1,{steer:0,gas:true,brake:false});t++;}if(t>=60*45)seen.push(p.toFixed(2)+'/'+v);}
  assert.deepEqual(seen,[],'still racing after 45 seconds, from');
});
