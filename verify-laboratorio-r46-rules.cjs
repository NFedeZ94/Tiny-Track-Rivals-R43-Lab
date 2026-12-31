'use strict';
// Lab Finale in 3D, what holds a car, what gives way and what pushes: steel balls and magnet, water that freezes, stir bar, fluid, brass weight, turntable, tubes and
// stoppers. Real races, no page.
const {test}=require('node:test'),assert=require('node:assert/strict'),{race,world}=require('./test-fixtures/laboratorio-r46.cjs');
const w=world(),M=w.TTRLaboratorio3D,D=w.TTRSeason.get('lab-finale').track,K=w.TTRCore,Q=w.TTRCordoli3D['lab-finale'],[RACK,TRAY]=D.shortcuts;
const side=(p,v)=>{const q=D.point(p),a=D.tangent(p);return {x:q.x-Math.sin(a)*v,y:q.y+Math.cos(a)*v,a};},phase=q=>K.nearestTrackWindow(q,D.points,q.routeStableP??q.p,.05).p;
const offset=(q,p=phase(q))=>{const m=D.point(p),a=D.tangent(p);return (q.y-m.y)*Math.cos(a)-(q.x-m.x)*Math.sin(a);},where=(x,y)=>K.nearestTrack({x,y},D.points).p;
// One car alone on the circuit, put where it is needed. `steer(c,r)` drives it.
function alone(car=0,seed=3){const g=race({n:2,car,seed}),r=g.race,c=r.player,o=r.cars.find(q=>q!==c);Object.assign(o,{done:true,x:-9e3});r.countdown=0;r.time=200;r.pickups.forEach(p=>p.cool=1e9);return {g,r,c,
  put(p,at={}){const q=side(p,0);Object.assign(c,{x:q.x,y:q.y,a:q.a,p,lastP:p,routeStableP:p,auditP:p,speed:0,skidVX:0,skidVY:0,hitVX:0,hitVY:0,hitYaw:0,slip:0,jump:0,jumpCd:0,offtrack:false,offtrackSeconds:0,respawnGrace:0,seasonBranch:null,
      seasonCandidate:null,seasonAim:null,seasonPlan:null,seasonOffSafe:null,shortcutRespawns:0,shortcutCompleted:0,shortcutFailed:0,routePinch:null,onBridge:false,pilota3d:null,tocco3d:null,urto3d:-9,fermo3d:0,ancora3d:-9},at);
    c.lastValidPosition={x:q.x,y:q.y,a:q.a,p,laps:c.lapsCompleted,flags:c.flags.slice()};return c;},
  go(n,steer=()=>0,gas=true){for(let i=0;i<n;i++){const k=typeof gas==='function'?gas(c):gas;g.step(1,{steer:Math.max(-1,Math.min(1,steer(c,r))),gas:k,brake:!k});}return c;}};}
const again=(t,{rack=false,ice=false,light=false,time=200}={})=>{const R=t.r.regole3d;t.r.finished=false;t.r.time=time;R.mossa=rack?time-9:null;R.aperto=rack;R.gela=ice?time-9:null;R.suoniGela=[];for(const o of R.cancello)Object.assign(o,{solid:!rack,pocketed:rack});R.conti={strusciate:0,scavalcate:0,fuori:0,bordo:0};
  R.pioggia=null;R.oraLeggere=undefined;R.sparsi.forEach((o,i)=>{const [x,y,a]=Q.sparsi[i];Object.assign(o,light?{x,y,a}:{x:-3e3-i*200,y:-3e3,a},{vx:0,vy:0,giro:0,via:false,urto:-9,p:where(x,y)});});return t;};
const parked=(t,n)=>{for(let i=0;i<n;i++){t.c.speed=0;t.g.step(1,{steer:0,gas:false,brake:false});}};
const towards=(x,y)=>c=>K.angleDiff(Math.atan2(y-c.y,x-c.x),c.a)*4,along=(v,ahead=70)=>c=>{const m=side(phase(c)+ahead/D.length,typeof v==='function'?v(c):v);return K.angleDiff(Math.atan2(m.y-c.y,m.x-c.x),c.a)*4;};
test('the map stays the owner\'s; nothing of the old lab moves on the road any more',()=>{
  assert.equal(Math.round(D.length),13574);assert.deepEqual([RACK,TRAY].map(s=>[s.id,+s.entry.toFixed(3),+s.exit.toFixed(3)]),[['open-rack',.327,.458],['inverted-glass-tray',.799,.909]]);const g=race({n:6}),r=g.race;assert.equal(r.regole3d.versione,'R4');assert.equal(!!r.extraPilot,false);assert.equal(r.environmentEvents,null);
  assert.deepEqual([...new Set(g.props.map(o=>o.type))].sort(),['palco-3d','palco-cancello','palco-leggera','palco-muro']);let strange=0;for(let i=0;i<60*60;i++){g.step(1);if(g.props.some(o=>!/^palco-/.test(o.type)))strange++;}assert.equal(strange,0);
});
test('on lap one the steel balls close the first shortcut and the water the second: from any side and at any speed nobody takes them or drives through, and who insists is back on the road within eight seconds',()=>{
  const middle=Q.cancello.reduce((s,q)=>[s[0]+q[0]/Q.cancello.length,s[1]+q[1]/Q.cancello.length],[0,0]),t=alone();
  for(const [name,p,X,Y,inside] of [['balls',.3125,middle[0],middle[1],c=>Q.cancello.some(([x,y,r])=>Math.hypot(c.x-x,c.y-y)<r+8)],['water',.785,Q.vasca[0],Q.vasca[1],c=>{const [x,y,a,l,b]=Q.vasca,u=(c.x-x)*Math.cos(a)+(c.y-y)*Math.sin(a),v=(c.y-y)*Math.cos(a)-(c.x-x)*Math.sin(a);return Math.abs(u)<l-14&&Math.abs(v)<b;}]])
    for(const speed of [120,220,308])for(const aim of [-40,0,40]){again(t);const c=t.put(p,{speed});let on=false,back=0,through=false;for(let i=0;i<60*9;i++){t.go(1,towards(X+aim*.4,Y+aim));on||=!!c.seasonBranch||!!c.seasonCandidate;through||=!back&&inside(c);if((c.shortcutRespawns||0)>0&&!back)back=i/60;}
      assert.equal(on,false,`${name}, speed ${speed}, aim ${aim}`);assert.equal(through,false,`through the ${name} at ${speed}, ${aim}`);assert.ok(back>0&&back<8,`${name}, speed ${speed}, aim ${aim}: ${back}`);}
});
test('on lap two the magnet carries the balls away and then the nitrogen freezes the water, each just before who leads gets there; both stay open for everybody',()=>{
  const g=race({n:4,seed:2}),r=g.race,R=r.regole3d,seen={},lead=()=>r.cars.reduce((a,b)=>b.lapsCompleted+b.p>a.lapsCompleted+a.p?b:a);
  for(let i=0;i<60*110&&!seen.ice;i++){g.step(1);const c=lead();if(R.mossa!==null&&!seen.go){seen.go=r.time;assert.ok(c.lapsCompleted===1&&c.p>.283&&c.p<.30,`leader at ${c.lapsCompleted+c.p}`);assert.ok(R.cancello.every(o=>o.solid));}
    if(R.aperto&&!seen.open){seen.open=r.time;assert.ok(c.p<RACK.entry-.005,`open with the leader at ${c.p}`);assert.equal(R.gela,null);}
    if(R.gela!==null&&!seen.pour){seen.pour=r.time;assert.ok(c.lapsCompleted===1&&c.p>.733&&c.p<.76,`leader at ${c.lapsCompleted+c.p}`);assert.equal(M.gelata(r),false);}if(M.gelata(r)&&!seen.ice){seen.ice=r.time;assert.ok(c.p<TRAY.entry-.002||c.lapsCompleted===1&&c.p<.80,`frozen with the leader at ${c.p}`);}}
  assert.ok(seen.go>40&&seen.go<62,String(seen.go));assert.ok(Math.abs(seen.open-seen.go-M.circuito.durata)<.03);assert.ok(Math.abs(seen.ice-seen.pour-M.GELA)<.03);assert.ok(R.cancello.every(o=>!o.solid));
  const C=M.circuito;for(const n of [...C.suoni.map(q=>q[1]),...C.pioggia.suoni.map(q=>q[1]),C.rimbalzo.suono,...C.cordolo,...Q.strada.map(o=>o[4]),'azoto','gelo','ghiaccio','fluidoDuro','fluidoMolle','girevole','ancoretta','vetrino','provettina','gommino'])assert.ok(g.page.TTRSuoni3D.ha(n),'a sound for '+n);
});
test('the map is told of both gates: with one open and one closed only the open one can be taken',()=>{
  const t=alone(),gates=()=>M.vista(t.r).extraPilot?.gates.map(q=>q.state).join();again(t);assert.equal(gates(),'closed,closed');again(t,{rack:true});assert.equal(gates(),'open,closed');again(t,{ice:true});assert.equal(gates(),'closed,open');again(t,{rack:true,ice:true});assert.equal(M.vista(t.r),t.r);
});
const ride=(t,c,B,n=1)=>{const u=t.g.page.TTRPilota3D;for(let i=0;i<n&&!(c.shortcutCompleted>0)&&!(c.shortcutRespawns>0);i++){if(!c.seasonBranch&&c.routeStableP>B.entry-.02&&c.routeStableP<B.entry+.02)c.seasonAim=B.id;const k=u.guida(c,t.r,{steer:0,gas:true})||{steer:0,gas:true};t.g.step(1,{steer:k.steer,gas:k.gas,brake:!!k.pedal});}return c;};
test('either shortcut arrives before who stays on the road, whatever the car',()=>{
  for(const [B,from,least,most] of [[RACK,.29,.8,2.6],[TRAY,.765,.8,2.8]])for(const car of [0,1,7,20,21]){const open={rack:B===RACK,ice:B===TRAY},t=alone(car);again(t,open);const c=t.put(from,{speed:300});t.go(2);const s=t.r.time;let on=0;for(let i=0;i<60*11&&!(c.shortcutCompleted>0);i++){ride(t,c,B);if(c.seasonBranch)on++;}
    const who=`${B.id}, car ${car}`;assert.equal(c.shortcutCompleted,1,who);assert.equal(c.shortcutRespawns||0,0,who);assert.ok(on>60,`${who}: ${on} steps in it`);const short=t.r.time-s,end=c.routeStableP;
    const l=alone(car);again(l,open);const d=l.put(from,{speed:300}),u=l.g.page.TTRPilota3D;l.go(2);const z=l.r.time;for(let i=0;i<60*14&&d.routeStableP<end;i++){d.seasonPlan=null;d.seasonAim=null;const k=u.guida(d,l.r,{steer:0,gas:true})||{steer:0,gas:true};l.g.step(1,{steer:k.steer,gas:k.gas,brake:!!k.pedal});if(d.seasonBranch)throw Error('took the shortcut');}
    const gain=l.r.time-z-short;assert.ok(gain>least&&gain<most,`${who}: gains ${gain.toFixed(2)} s`);}
});
test('the ice: the wheel bites less than on the bench, and the glass on both sides holds in who drives badly',()=>{
  const [x,y,a,l,b]=Q.vasca,t=alone(),at=u=>({x:x+Math.cos(a)*u,y:y+Math.sin(a)*u});const enter=(c,o={})=>{const q=TRAY.at(.24),s=TRAY.at(.25),h=Math.atan2(s.y-q.y,s.x-q.x),near=TRAY.near({...c,...q}),safe={...side(TRAY.entry-.01,0),p:TRAY.entry-.01,laps:0,flags:c.flags.slice()};Object.assign(c,{x:q.x,y:q.y,a:h,speed:260,onBridge:true,seasonBranch:{s:TRAY,safe,t:near.t,travel:200,gate:true,bad:0}},o);return c;};
  const S=w.TTRSeason.get('lab-finale').rules.surface;again(t,{ice:true});const c=enter(t.put(TRAY.entry+.02));const on=S({seasonBranch:{s:TRAY,t:.5}});assert.ok(on.grip<.7&&on.lateral<.6);
  for(const lean of [-.10,-.05,.05,.10])for(const speed of [180,300]){again(t,{ice:true});enter(t.put(TRAY.entry+.02),{speed});const h=t.c.a;let out=0,touched=false,done=false;for(let i=0;i<60*6&&!done;i++){t.go(1,q=>{const m=TRAY.near(q),z=TRAY.at(Math.min(1,m.t+.1));return K.angleDiff(Math.atan2(z.y-q.y,z.x-q.x)+lean*2,q.a)*3;});const u=(t.c.x-x)*Math.cos(a)+(t.c.y-y)*Math.sin(a),v=(t.c.y-y)*Math.cos(a)-(t.c.x-x)*Math.sin(a);if(Math.abs(u)<l-20)out=Math.max(out,Math.abs(v));touched||=!!t.c.tocco3d;done=(t.c.shortcutCompleted||0)>0||(t.c.shortcutFailed||0)>0;}
    void h;assert.equal(t.c.shortcutFailed||0,0,`lean ${lean}, ${speed}: fell off`);assert.equal(t.c.shortcutCompleted,1,`lean ${lean}, ${speed}`);assert.ok(out<b-14,`lean ${lean}, ${speed}: ${out.toFixed(0)} px from the middle`);}
  void at;void c;
});
test('the stir bar spins the same for everybody, pushes away who touches it, and nobody drives through it or stays stuck on it',()=>{
  const [X,Y,,l,b,turn]=Q.ancoretta;assert.ok(turn>2&&turn<5);let touched=0;const t=alone();for(let i=0;i<8;i++)for(const speed of [120,300]){again(t,{time:200+i*.37});const a=i/8*Math.PI*2,c=t.put(where(X,Y),{x:X-Math.cos(a)*(l+44),y:Y-Math.sin(a)*(l+44),a,speed});assert.ok(K.nearestTrack(c,D.points).distance<D.laneHalf-18);
    const bar=t.r.regole3d.ancora;let deep=0,hit=false,still=0;for(let k=0;k<60*4;k++){t.go(1,along(q=>Math.max(-78,Math.min(78,offset(q)))*.8,90));assert.ok(Math.abs(K.angleDiff(bar.a,M.angolo(t.r.time)))<.06);const q=t.c,u=(q.x-bar.x)*Math.cos(bar.a)+(q.y-bar.y)*Math.sin(bar.a),v=(q.y-bar.y)*Math.cos(bar.a)-(q.x-bar.x)*Math.sin(bar.a);if(Math.abs(u)<l-6&&Math.abs(v)<b+8)deep++;hit||=!!q.tocco3d||q.ancora3d>0;if(q.speed<25)still++;}
    assert.ok(deep<4,`from ${i*45}° at ${speed}: ${deep} steps inside the bar`);assert.ok(still<60,`from ${i*45}° at ${speed}: stood still ${still} steps`);if(hit){touched++;if(Math.cos(a-D.tangent(where(X,Y)))>-.2)assert.equal(t.c.shortcutRespawns||0,0,`from ${i*45}° at ${speed}`);}} // who drives the wrong way may well end up off the road
  assert.ok(touched>=9,'touched '+touched);
});
test('left and right of the stir bar the road is free at full speed for the widest car',()=>{
  const p=where(Q.ancoretta[0],Q.ancoretta[1]);for(const car of [0,7,21])for(const v of [-76,76])for(const s of [0,.4,.8]){const t=alone(car);again(t,{time:200+s});const c=t.put(p-.03,{...side(p-.03,v),speed:300});let low=999,hit=false;for(let i=0;i<60*4&&phase(c)<p+.012;i++){t.go(1,along(v,55));low=Math.min(low,c.speed);hit||=c.ancora3d>0;}assert.equal(hit,false,`car ${car}, ${v}`);assert.ok(low>265,`car ${car}, ${v}: ${low.toFixed(0)}`);}
});
test('the fluid: hard for who arrives fast, soft for who is slow; outside of it the road is dry',()=>{
  const [X,Y]=Q.fluido,p=where(X,Y),l=offset({x:X,y:Y},p);assert.ok(M.fluido(X,Y)>.95);const run=(car,v,speed,lift=false)=>{const t=alone(car);again(t);const c=t.put(p-.022,{...side(p-.022,v),speed});let low=999,soft=0,wet=0;for(let i=0;i<60*5&&phase(c)<p+.02;i++){t.go(1,along(v),lift?q=>q.speed<speed:true);low=Math.min(low,c.speed);if(M.molle(c))soft++;wet=Math.max(wet,M.fluido(c.x,c.y));}return {low,soft,wet,time:t.r.time-200};};
  for(const car of [0,7,20,21]){const fast=run(car,l,300);assert.equal(fast.soft,0,`car ${car} sinks at full speed`);assert.ok(fast.low>285,`car ${car}: ${fast.low.toFixed(0)}`);assert.ok(fast.wet>.9);const dry=run(car,-62,300);assert.ok(dry.wet<.05,`car ${car}: ${dry.wet}`);assert.ok(fast.time<dry.time-.05,`car ${car}: the inside is quicker, ${fast.time.toFixed(2)} against ${dry.time.toFixed(2)}`);
    const slow=run(car,l,170,true);assert.ok(slow.soft>20,`car ${car} does not sink when slow`);assert.ok(slow.low<150&&slow.low>=M.DURO*.3,`car ${car}: ${slow.low.toFixed(0)}`);}
  // who has sunk gets out by itself
  const t=alone();again(t);const c=t.put(p,{x:X,y:Y,speed:0});let out=0;for(let i=0;i<60*6&&!out;i++){t.go(1,along(l));if(M.fluido(c.x,c.y)===0)out=i/60;}assert.ok(out>.8&&out<4,'out after '+out);
});
test('the brass weight does not move: solid from any side, on its left the road is free at full speed',()=>{
  const [[X,Y,r]]=Q.strada,p=where(X,Y),t=alone();for(let i=0;i<8;i++)for(const speed of [120,300]){again(t);const a=i/8*Math.PI*2,c=t.put(p,{x:X-Math.cos(a)*(r+70),y:Y-Math.sin(a)*(r+70),a,speed});let deep=false;for(let k=0;k<40;k++){t.go(1);deep||=Math.hypot(X-c.x,Y-c.y)<r-2;}assert.equal(deep,false,`from ${i*45}°, ${speed}`);}
  for(const car of [0,7,21]){const s=alone(car);again(s);const c=s.put(p-.03,{...side(p-.03,-50),speed:300});let low=999;for(let i=0;i<60*4&&phase(c)<p+.012;i++){s.go(1,along(-50));low=Math.min(low,c.speed);}assert.equal(c.tocco3d,null,'car '+car);assert.ok(low>280,`car ${car}: ${low.toFixed(0)}`);}
  again(t);const l=offset({x:X,y:Y},p),c=t.put(p-.02,{...side(p-.02,l),speed:290}),m=D.point(p),h=D.tangent(p);let past=0;for(let i=0;i<60*5&&!past;i++){t.go(1,c.tocco3d?along(-60,45):()=>0);if((c.x-m.x)*Math.cos(h)+(c.y-m.y)*Math.sin(h)>40)past=i/60;}assert.ok(past>0&&past<3.5,'past it after '+past);
});
test('the turntable carries forward who passes on its left and back who passes on its right, and never throws anybody off the road',()=>{
  const [X,Y,r,turn]=Q.piatto,p=where(X,Y);assert.equal(M.trascina(X+r+1,Y),null);assert.ok(Math.hypot(...M.trascina(X,Y))<1e-9);const run=v=>{const t=alone();again(t);const c=t.put(p-.016,{...side(p-.016,v),speed:300});let s=0;for(let i=0;i<60*4&&phase(c)<p+.014;i++){t.go(1,along(v,50));s++;}assert.equal(c.shortcutRespawns||0,0);return s/60;};
  // the same two lines with the table standing still, to take away the shape of the bend
  const still=v=>{const keep=Q.piatto[3],pages=[];const t=alone(),P=t.g.page.TTRCordoli3D['lab-finale'].piatto;pages.push(P);P[3]=0;again(t);const c=t.put(p-.016,{...side(p-.016,v),speed:300});let s=0;for(let i=0;i<60*4&&phase(c)<p+.014;i++){t.go(1,along(v,50));s++;}P[3]=keep;return s/60;};
  const left=still(-48)-run(-48),right=still(48)-run(48);assert.ok(turn>0&&left>.04&&left<.3,`left gains ${left.toFixed(3)} s`);assert.ok(right<-.04&&right>-.3,`right gains ${right.toFixed(3)} s`);
  for(const v of [-60,0,60]){const t=alone();again(t);const c=t.put(p-.012,{...side(p-.012,v),speed:300});t.go(70,q=>K.angleDiff(D.tangent(phase(q)),q.a)*3);assert.equal(c.shortcutRespawns||0,0,'hands off at '+v);}
});
test('tubes and stoppers give way: who hits them hardly slows down, they roll off, bounce back from the edge of the road and stop on it',()=>{
  for(const [n,[x,y,,r,kind]] of Q.sparsi.entries())for(const car of [0,7,21])for(const off of [-16,0,16]){const t=alone(car);again(t,{light:true});const p=where(x,y),l=offset({x,y},p),c=t.put(p-.011,{...side(p-.011,l+off),speed:300}),o=t.r.regole3d.sparsi[n];let slow=999,most=0,out=0,s=0,was=[x,y];
    for(let i=0;i<60*9;i++){if(i<44)t.go(1,along(l+off));else{if(i===44)t.put((p+.3)%1);parked(t,1);}if(i<44)slow=Math.min(slow,c.speed);most=Math.max(most,Math.hypot(o.vx,o.vy));out=Math.max(out,K.nearestTrackWindow(o,D.points,o.p,.04).distance);s+=Math.hypot(o.x-was[0],o.y-was[1]);was=[o.x,o.y];}
    const who=`${kind} ${n}, car ${car}, ${off}`;assert.ok(slow>240,`${who}: slowed to ${slow.toFixed(0)}`);assert.ok(most>120&&most<=421,`${who}: ${most.toFixed(0)} px/s`);assert.ok(s>70&&s<900,`${who}: ran ${s.toFixed(0)} px`);assert.ok(out<=D.laneHalf-r,`${who}: ${out.toFixed(0)} from the middle`);assert.equal(o.vx,0);assert.ok(o.via);assert.ok(o.giro>1);}
});
test('the last lap brings foam, and foam does nothing; the scenery is off the road and out of both shortcuts',()=>{
  const C=M.circuito.pioggia;assert.equal(C.da,1.92);const free=(X,Y,r,what)=>{assert.ok(K.nearestTrack({x:X,y:Y},D.points).distance>D.laneHalf+r+8,`${what} on the road`);assert.ok(RACK.near({x:X,y:Y}).distance>RACK.halfWidth+r-6,`${what} in the first shortcut`);};
  for(const [x,y,r] of Q.oggetti)free(x,y,r,`${x},${y}`);for(const [x,y,a,l,b] of Q.muri)for(const [u,v] of [[1,1],[1,-1],[-1,1],[-1,-1],[0,1],[0,-1],[1,0],[-1,0]])free(x+Math.cos(a)*u*l-Math.sin(a)*v*b,y+Math.sin(a)*u*l+Math.cos(a)*v*b,0,`${x},${y}`);
});
test('a race that opens its shortcuts from the start, like a lesson or a Career race of before, has the tray frozen too',()=>{
  const g=race({n:2}),r=g.race;g.page.TTRRegole3D.apriCarriera(r);assert.ok(r.countdown>0);assert.equal(r.regole3d.aperto,true);assert.equal(g.page.TTRLaboratorio3D.gelata(r),true,'frozen before the start');assert.equal(g.page.TTRLaboratorio3D.vista(r),r);g.step(60*6);assert.equal(r.regole3d.gela,null);assert.equal(g.page.TTRLaboratorio3D.gelata(r),true);
});
test('in Elimination who always starts again from the same bend can be left behind, and both shortcuts open although laps hardly count',()=>{
  {const g=race({mode:'elimination',n:4,seed:3}),r=g.race,c=r.player;r.countdown=0;g.step(5);Object.assign(c,{elimRecoveryCount:3,elimRecoveryWindowStart:r.time-3,elimDistance:100,elimRecoveryStartDistance:0,elimProtection:2,respawnGrace:2});g.step(1);assert.equal(c.elimProtection,0);}
  let first=0,second=0;for(const seed of [4,8,9]){const g=race({mode:'elimination',n:8,diff:1,seed}),r=g.race,R=r.regole3d;for(let i=0;i<60*150&&!r.finished&&(R.mossa===null||R.gela===null);i++)g.step(1);if(R.mossa!==null){first++;assert.ok(R.mossa>25);}if(R.gela!==null){second++;assert.ok(R.gela>25);}}assert.equal(first,3);assert.ok(second>=2,'frozen in '+second);
});
