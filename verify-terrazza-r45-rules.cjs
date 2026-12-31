'use strict';
// Terrazza Veloce in 3D, what holds a car, what gives way and what pushes: straw hat, wind, puddle, loose plank, garden hose, overturned pot, tortoise, lemons. Real
// races, no page.
const {test}=require('node:test'),assert=require('node:assert/strict'),{race,world}=require('./test-fixtures/terrazza-r45.cjs');
const w=world(),M=w.TTRTerrazza3D,D=w.TTRSeason.get('terrazza-veloce').track,K=w.TTRCore,Q=w.TTRCordoli3D['terrazza-veloce'],B=D.shortcuts[0],G=M.RAFFICA;
const side=(p,v)=>{const q=D.point(p),a=D.tangent(p);return {x:q.x-Math.sin(a)*v,y:q.y+Math.cos(a)*v,a};},phase=q=>K.nearestTrackWindow(q,D.points,q.routeStableP??q.p,.05).p;
const offset=(q,p=phase(q))=>{const m=D.point(p),a=D.tangent(p);return (q.y-m.y)*Math.cos(a)-(q.x-m.x)*Math.sin(a);};
// One car alone on the circuit, put where it is needed. `steer(c,r)` drives it.
function alone(car=0,seed=3){const g=race({n:2,car,seed}),r=g.race,c=r.player,o=r.cars.find(q=>q!==c);Object.assign(o,{done:true,x:-9e3});r.countdown=0;r.time=200;r.pickups.forEach(p=>p.cool=1e9);return {g,r,c,
  put(p,at={}){const q=side(p,0);Object.assign(c,{x:q.x,y:q.y,a:q.a,p,lastP:p,routeStableP:p,auditP:p,speed:0,skidVX:0,skidVY:0,hitVX:0,hitVY:0,hitYaw:0,slip:0,jump:0,jumpCd:0,offtrack:false,offtrackSeconds:0,respawnGrace:0,seasonBranch:null,
      seasonCandidate:null,seasonAim:null,seasonPlan:null,seasonOffSafe:null,shortcutRespawns:0,shortcutCompleted:0,routePinch:null,onBridge:false,pilota3d:null,tocco3d:null,urto3d:-9,fermo3d:0,rampaSu:false,rampa3d:false,rampe:0},at);
    c.lastValidPosition={x:q.x,y:q.y,a:q.a,p,laps:c.lapsCompleted,flags:c.flags.slice()};return c;},
  go(n,steer=()=>0,gas=true){for(let i=0;i<n;i++){const k=typeof gas==='function'?gas(c):gas;g.step(1,{steer:Math.max(-1,Math.min(1,steer(c,r))),gas:k,brake:!k});}return c;}};}
const again=(t,{ago=null,open=ago!==null,animals=false}={})=>{const R=t.r.regole3d;t.r.finished=false;t.r.time=200;R.mossa=ago===null?null:t.r.time-ago;R.aperto=open;for(const o of R.cancello)Object.assign(o,{solid:!open,pocketed:open});R.conti={strusciate:0,scavalcate:0,fuori:0,bordo:0};
  R.pioggia=null;R.oraLeggere=undefined;R.tarta={ferma:0,chiusa:null};R.sparsi.forEach((o,i)=>{const [x,y,a]=Q.sparsi[i];Object.assign(o,{x,y,a,vx:0,vy:0,giro:0,via:false,urto:-9,p:K.nearestTrack({x,y},D.points).p});});if(!animals)R.guscio.r=.01;return t;};
const tidy=t=>{for(const o of t.r.regole3d.sparsi)Object.assign(o,{x:-3e3,y:-3e3,p:.5});return t;};
const parked=(t,n,each=()=>{})=>{for(let i=0;i<n;i++){t.c.speed=0;t.g.step(1,{steer:0,gas:false,brake:false});each();}};
const towards=(x,y)=>c=>K.angleDiff(Math.atan2(y-c.y,x-c.x),c.a)*4,along=(v,ahead=70)=>c=>{const m=side(phase(c)+ahead/D.length,typeof v==='function'?v(c):v);return K.angleDiff(Math.atan2(m.y-c.y,m.x-c.x),c.a)*4;};
test('the map stays the owner\'s; nothing of the old terrace moves on the road any more',()=>{
  assert.equal(Math.round(D.length),9788);assert.deepEqual([B.entry,B.exit].map(v=>+v.toFixed(3)),[.722,.893]);const g=race({n:6}),r=g.race;assert.equal(r.regole3d.versione,'R4');assert.equal(!!r.extraPilot,false);assert.equal(r.environmentEvents,null);
  assert.deepEqual([...new Set(g.props.map(o=>o.type))].sort(),['palco-3d','palco-cancello','palco-leggera','palco-muro','palco-tartaruga']);let strange=0;for(let i=0;i<60*50;i++){g.step(1);if(g.props.some(o=>!/^palco-/.test(o.type)))strange++;}assert.equal(strange,0);
});
test('on lap one the hat closes the alley: from any side and at any speed nobody takes it or drives through the hat, and who insists is back on the road within seven seconds',()=>{
  const [[X,Y,R]]=Q.cancello,t=alone();for(const speed of [120,220,308])for(const aim of [-50,0,50]){tidy(again(t));const c=t.put(.70,{speed});let on=false,back=0,through=false;
    for(let i=0;i<60*8;i++){t.go(1,towards(X-aim*.8,Y+aim));on||=!!c.seasonBranch||!!c.seasonCandidate;through||=!back&&Math.hypot(c.x-X,c.y-Y)<R-6;if((c.shortcutRespawns||0)>0&&!back)back=i/60;}
    assert.equal(on,false,`speed ${speed}, aim ${aim}`);assert.equal(through,false,`through the hat at ${speed}, ${aim}`);assert.ok(back>0&&back<7,`speed ${speed}, aim ${aim}: ${back}`);}
});
test('the gust comes on lap two, when who leads turns around the lantern and has the hat in front; the alley is free before he gets there, and stays free for everybody',()=>{
  const g=race({n:4,seed:2}),r=g.race;let at=null,free=null,lead=null;assert.ok(r.regole3d.cancello.every(o=>o.solid));
  for(let i=0;i<60*80&&free===null;i++){g.step(1);const c=r.cars.reduce((a,b)=>b.lapsCompleted+b.p>a.lapsCompleted+a.p?b:a);if(r.regole3d.mossa!==null&&at===null){at=r.time;lead=c;assert.ok(c.lapsCompleted===1&&c.p>.598&&c.p<.612,`leader at ${c.lapsCompleted+c.p}`);assert.ok(r.regole3d.cancello.every(o=>o.solid));}
    if(r.regole3d.aperto){free=r.time;assert.ok(lead.p<B.entry-.05,`open with the leader at ${lead.p}`);}}
  assert.ok(at>40&&at<70,String(at));assert.ok(Math.abs(free-at-M.circuito.durata)<.03);assert.ok(r.regole3d.cancello.every(o=>!o.solid));
  const C=M.circuito;for(const n of [...C.suoni.map(q=>q[1]),...C.pioggia.suoni.map(q=>q[1]),C.rimbalzo.suono,...C.cordolo,...Q.strada.map(o=>o[4]),'raffica','splash','tubo','doga','legno','guscio','limone'])assert.ok(g.page.TTRSuoni3D.ha(n),'a sound for '+n);
});
const ride=(t,c,n=60*9)=>{const u=t.g.page.TTRPilota3D;for(let i=0;i<n&&!(c.shortcutCompleted>0)&&!(c.shortcutRespawns>0);i++){if(!c.seasonBranch&&c.routeStableP>.69&&c.routeStableP<.75)c.seasonAim=B.id;const k=u.guida(c,t.r,{steer:0,gas:true})||{steer:0,gas:true};t.g.step(1,{steer:k.steer,gas:k.gas,brake:!!k.pedal});}return c;};
test('one cuts through the alley and arrives before who stays on the road',()=>{
  for(const car of [0,1,7,20,21]){const t=alone(car);tidy(again(t,{ago:4}));const c=t.put(.68,{speed:300});t.go(2);const s=t.r.time;let on=0;for(let i=0;i<60*9&&!(c.shortcutCompleted>0);i++){ride(t,c,1);if(c.seasonBranch)on++;}
    assert.equal(c.shortcutCompleted,1,'car '+car);assert.equal(c.shortcutRespawns||0,0);assert.ok(on>60,`car ${car}: ${on} steps in the alley`);const short=t.r.time-s,end=c.routeStableP;
    const l=alone(car);tidy(again(l,{ago:4}));const d=l.put(.68,{speed:300}),u=l.g.page.TTRPilota3D;l.go(2);const z=l.r.time;for(let i=0;i<60*12&&d.routeStableP<end;i++){d.seasonPlan=null;d.seasonAim=null;const k=u.guida(d,l.r,{steer:0,gas:true})||{steer:0,gas:true};l.g.step(1,{steer:k.steer,gas:k.gas,brake:!!k.pedal});if(d.seasonBranch)throw Error('took the alley');}
    const long=l.r.time-z;assert.ok(long-short>1&&long-short<2.8,`car ${car}: ${short.toFixed(2)} against ${long.toFixed(2)}`);}
});
test('the wind: none until the first gust, then the same one every nine seconds everywhere on the terrace, with a warning before it',()=>{
  assert.equal(M.soffia(null),0);assert.equal(M.avvisa(null),0);for(const k of [0,1,2,9]){const t=k*G.giro;assert.ok(M.soffia(t+1.3)>.99);assert.equal(M.soffia(t+G.dura+.05),0);assert.equal(M.soffia(t+G.giro-.05),0);assert.ok(M.avvisa(t+G.giro-.3)>.9,'pinwheels before the gust');assert.equal(M.avvisa(t+5),0);}
  const g=race({n:2}),r=g.race;r.regole3d.mossa=null;r.time=60;assert.equal(M.vento(900,900,60,r),null);r.regole3d.mossa=60;const a=M.vento(900,900,61.3,r),b=M.vento(3500,2000,61.3,r);assert.deepEqual([...a],[...b]);assert.ok(Math.abs(Math.hypot(...a)-G.forza)<.5);assert.ok(a[0]>0&&a[1]<0);
});
test('hands off the wheel a gust carries a car off its line; steering a little into it one stays in the middle, and in the air it does nothing',()=>{
  for(const p of [.29,.47,.92]){const off=alone();tidy(again(off,{ago:0,open:true}));const c=off.put(p,{speed:290}),l0=offset(c);let a=c.a;off.go(100,q=>K.angleDiff(D.tangent(phase(q)),q.a)*4);const drift=Math.abs(offset(c)-l0);assert.ok(drift>28&&drift<130,`${p}: ${drift.toFixed(0)} px`);assert.equal(c.shortcutRespawns||0,0);void a;
    const on=alone();tidy(again(on,{ago:0,open:true}));const d=on.put(p,{speed:290});let far=0;for(let i=0;i<100;i++){on.go(1,along(0));far=Math.max(far,Math.abs(offset(d)));}assert.ok(far<26,`${p}: ${far.toFixed(0)} px while steering`);}
  const air=ago=>{const t=alone();tidy(again(t,{ago,open:ago!==null}));const c=t.put(.47,{speed:290,jump:.9,jumpTotal:.9});t.go(48);return [c.x,c.y];};const [x,y]=air(null),[X,Y]=air(.8);assert.ok(Math.hypot(X-x,Y-y)<.5);
});
test('the puddle is slippery and slows a little; beside it, on the left, the road is dry at full speed',()=>{
  const [X,Y,,rx]=Q.pozza;assert.ok(M.bagnato(X,Y)>.95);assert.ok(M.presa({x:X,y:Y,jump:0})<.45);assert.equal(M.presa({x:X,y:Y,jump:.5}),1);
  for(const car of [0,7,20,21]){const run=v=>{const t=alone(car);tidy(again(t));const c=t.put(.055,{...side(.055,v),speed:300});let wet=0,low=999,hit=false;for(let i=0;i<60*4&&c.x<X+rx+40;i++){t.go(1,along(v));wet=Math.max(wet,M.bagnato(c.x,c.y));low=Math.min(low,c.speed);hit||=c.tocco3d!==null;}return {wet,low,hit,jumps:c.rampe||0};};
    const dry=run(-46);assert.equal(dry.wet,0,`car ${car} gets wet`);assert.equal(dry.hit,false);assert.equal(dry.jumps,0);assert.ok(dry.low>285,`car ${car}: ${dry.low.toFixed(0)}`);}
  // the same turn of the wheel in the puddle and on the dry
  const turn=y=>{const t=alone();tidy(again(t));const c=t.put(.114,{x:X-rx+30,y,a:0,speed:290});t.go(24,()=>-1);return c.a;};assert.ok(Math.abs(turn(Y))<Math.abs(turn(Y-110))*.8);
});
test('the loose plank: from its foot, going towards the puddle, every car flies over the water and lands on the dry, a touch quicker than who stays on the ground',()=>{
  const [X,Y,,l,b]=Q.doga,end=Q.pozza[0]+Q.pozza[3];for(const car of [0,1,4,7,9,11,20,21])for(const off of [-b+12,0,b-12]){const t=alone(car);tidy(again(t));const c=t.put(.06,{x:X-l-330,y:Y+off,a:0,speed:300});let up=null,down=null,wet=0;for(let i=0;i<60*4&&down===null;i++){t.go(1,towards(X+900,Y+off));if(c.jump>0&&up===null)up=c.x;if(up!==null&&!(c.jump>0))down=c.x;wet=Math.max(wet,c.jump>0?0:M.bagnato(c.x,c.y));}
    const where=`car ${car}, ${off.toFixed(0)}`;assert.ok(up>X+l-30&&up<X+l+20,`${where}: takes off at ${up}`);assert.ok(down>end+4&&down<end+140,`${where}: lands at ${down?.toFixed(0)}, the puddle ends at ${end}`);assert.equal(wet,0,where);assert.equal(c.rampe,1);assert.equal(c.shortcutRespawns||0,0);}
  const slow=alone();tidy(again(slow));const c=slow.put(.07,{x:X-l-20,y:Y,a:0,speed:60});let flown=0;slow.go(100,towards(X+900,Y),()=>c.speed<70);flown=c.rampe||0;assert.equal(flown,0,'too slow to fly');assert.equal(c.shortcutRespawns||0,0);
});
test('from the side and from its high end the plank is a low wall, and nobody stays stuck against it',()=>{
  const [X,Y,,l,b]=Q.doga,t=alone();for(const [x,y,a] of [[X+40,Y-b-70,Math.PI/2],[X+60,Y-b-60,Math.PI/2+.4],[X+l+90,Y,Math.PI],[X+l+70,Y-20,Math.PI-.3]])for(const speed of [120,280]){tidy(again(t));const c=t.put(.085,{x,y,a,speed});let deep=false;for(let i=0;i<40;i++){t.go(1);deep||=Math.abs(c.x-X-l*.35)<l*.65-8&&Math.abs(c.y-Y)<b-8&&!(c.jump>0)&&!c.rampaSu;}assert.equal(deep,false,`from ${x},${y} at ${speed}`);}
});
test('the hose crosses the road in two places only: a bump with less grip for a moment, nothing that stops or throws anybody off',()=>{
  const cross=[];let on=false;for(let p=.25;p<.40;p+=.0004){const q=side(p,0),k=M.tubo(q.x,q.y)>.5;if(k&&!on)cross.push(p);on=k;}assert.equal(cross.length,2,cross.join());assert.ok(cross[0]>.295&&cross[1]<.335);
  for(const car of [0,7,21])for(const v of [-60,0,60]){const t=alone(car);tidy(again(t));const c=t.put(.28,{...side(.28,v),speed:300});let low=999,grip=1,far=0;for(let i=0;i<60*3&&phase(c)<.35;i++){t.go(1,along(v));low=Math.min(low,c.speed);grip=Math.min(grip,M.presa(c));far=Math.max(far,Math.abs(offset(c)-v));}assert.ok(low>280,`car ${car}, ${v}: ${low.toFixed(0)}`);assert.ok(grip<.85&&grip>=.7-1e-9);assert.ok(far<22,`car ${car}, ${v}: ${far.toFixed(0)}`);assert.equal(c.shortcutRespawns||0,0);}
});
test('the overturned pot and its plant are solid from any side; past them the outside of the road is free at full speed, and across the soil one is slower',()=>{
  const t=alone();for(const [n,[x,y,r,,name]] of Q.strada.entries())for(let i=0;i<8;i++)for(const speed of [120,300]){tidy(again(t));const a=i/8*Math.PI*2,c=t.put(K.nearestTrack({x,y},D.points).p,{x:x-Math.cos(a)*(r+70),y:y-Math.sin(a)*(r+70),a,speed});if(Q.strada.some(q=>Math.hypot(q[0]-c.x,q[1]-c.y)<q[2]+30))continue;let deep=false;for(let k=0;k<40;k++){t.go(1);deep||=Q.strada.some(q=>Math.hypot(q[0]-c.x,q[1]-c.y)<q[2]-2);}assert.equal(deep,false,`${name} ${n}, from ${Math.round(a*57)}°, ${speed}`);}
  for(const [x,y] of Q.strada){tidy(again(t));const p=K.nearestTrack({x,y},D.points).p,l=offset({x,y},p),c=t.put(p-.02,{...side(p-.02,l),speed:290}),m=D.point(p),a=D.tangent(p);let past=0;for(let i=0;i<60*5&&!past;i++){t.go(1,c.tocco3d?along(-80,45):()=>0);if((c.x-m.x)*Math.cos(a)+(c.y-m.y)*Math.sin(a)>40)past=i/60;}assert.ok(past>0&&past<3.5,`${x},${y}: ${past}`);}
  for(const car of [0,7,21]){const run=v=>{const t=alone(car);tidy(again(t));const c=t.put(.425,{...side(.425,v),speed:300});let low=999,soil=0,hit=false;for(let i=0;i<60*4&&phase(c)<.475;i++){t.go(1,along(v));low=Math.min(low,c.speed);soil=Math.max(soil,M.terroso(c.x,c.y));hit||=c.tocco3d!==null;}return {low,soil,hit};};
    const free=run(-82);assert.equal(free.hit,false,'car '+car);assert.ok(free.soil<.05,`car ${car} on the soil: ${free.soil}`);assert.ok(free.low>280,`car ${car}: ${free.low.toFixed(0)}`);const through=run(-27);assert.equal(through.hit,false,`car ${car} touches the pot`);assert.ok(through.soil>.4);assert.ok(through.low<free.low-20&&through.low>140,`car ${car}: ${through.low.toFixed(0)} on the soil`);}
});
test('the tortoise walks across and back by itself, is solid, shuts in its shell when touched, stands still for a while and then goes on from there',()=>{
  const {passo,sosta,da,a}=Q.tartaruga,lap=2*(passo+sosta);let on=0,n=0;for(let t=0;t<lap;t+=.1){const q=M.tartaruga(t),z=M.tartaruga(t+.05);assert.ok(Math.hypot(z.x-q.x,z.y-q.y)<2);n++;if(K.nearestTrack(q,D.points).distance<D.laneHalf)on++;}assert.ok(on/n>.35&&on/n<.75,'on the road for '+on/n);
  assert.deepEqual([M.tartaruga(0).x,M.tartaruga(sosta+passo).x],[da[0],a[0]]);
  // straight into it, from both ends of the road and from behind
  for(const at of [sosta+3,sosta+passo/2,sosta+10])for(const speed of [130,300]){const t=alone();again(t,{animals:true});t.r.time=lap*6+at;const R=t.r.regole3d,q=M.tartaruga(at+.4),p=K.nearestTrack(q,D.points).p,c=t.put(p-.014,{...side(p-.014,offset(q,p)),speed});let deep=false,shut=null,where=null;
    for(let i=0;i<60;i++){t.go(1);deep||=Math.hypot(c.x-R.guscio.x,c.y-R.guscio.y)<R.guscio.r-3;if(shut===null&&R.tarta.chiusa!==null){shut=t.r.time;where=[R.guscio.x,R.guscio.y];}}assert.equal(deep,false,`inside the shell, ${at}, ${speed}`);assert.ok(shut!==null,`never touched, ${at}, ${speed}`);
    t.put(.3);parked(t,Math.round((M.TARTA.chiude-.2)*60)-Math.round((t.r.time-shut)*60));assert.ok(Math.hypot(R.guscio.x-where[0],R.guscio.y-where[1])<.01,'moves while shut');parked(t,60*3);assert.ok(Math.hypot(R.guscio.x-where[0],R.guscio.y-where[1])>15,'does not go on');assert.equal(R.tarta.chiusa,null);assert.ok(Math.abs(R.tarta.ferma-M.TARTA.chiude)<1e-9);assert.equal(R.conti.tartaruga,1);}
});
test('wherever the tortoise is there is a way past it at full speed for the widest car, without stopping',()=>{
  const {passo,sosta,r}=Q.tartaruga;for(const car of [0,21])for(let k=0;k<=12;k++){const at=sosta+passo*k/12,t=alone(car);tidy(again(t,{animals:true}));const q=M.tartaruga(at),p=K.nearestTrack(q,D.points).p,l=offset(q,p),room=[D.laneHalf-(l+r),l-r+D.laneHalf],v=room[0]>room[1]?l+r+room[0]/2:l-r-room[1]/2;
    const start=p-.045;t.r.time=(2*(passo+sosta))*6+at-.045*D.length/300;const c=t.put(start,{...side(start,v),speed:300});let hit=false,low=999;for(let i=0;i<60*3&&phase(c)<p+.02;i++){t.go(1,along(v,60));hit||=c.tocco3d!==null;low=Math.min(low,c.speed);}assert.equal(hit,false,`car ${car}, ${at.toFixed(1)} s, room ${room.map(z=>z.toFixed(0))}`);assert.ok(low>270,`car ${car}: ${low.toFixed(0)}`);assert.equal(c.shortcutRespawns||0,0);}
});
test('lemons give way: who hits them hardly slows down, they roll off, bounce back from the edge of the road, hop over the hose, and stop on the road',()=>{
  for(const [n,[x,y,,r,kind]] of Q.sparsi.entries())for(const car of [0,7,21])for(const off of [-16,0,16]){const t=alone(car);again(t);const p=K.nearestTrack({x,y},D.points).p,l=offset({x,y},p),c=t.put(p-.015,{...side(p-.015,l+off),speed:300}),o=t.r.regole3d.sparsi[n];let slow=999,most=0,out=0,s=0,was=[x,y];
    for(let i=0;i<60*8;i++){if(i<40)t.go(1,along(l+off));else{if(i===40)t.put(.6);parked(t,1);}if(i<40)slow=Math.min(slow,c.speed);most=Math.max(most,Math.hypot(o.vx,o.vy));out=Math.max(out,K.nearestTrackWindow(o,D.points,o.p,.04).distance);s+=Math.hypot(o.x-was[0],o.y-was[1]);was=[o.x,o.y];}
    const where=`${kind} ${n}, car ${car}, ${off}`;assert.ok(slow>245,`${where}: slowed to ${slow.toFixed(0)}`);assert.ok(most>150&&most<=421,`${where}: ${most.toFixed(0)} px/s`);assert.ok(s>90&&s<900,`${where}: ran ${s.toFixed(0)} px`);assert.ok(out<=D.laneHalf-r,`${where}: ${out.toFixed(0)} from the middle`);assert.equal(o.vx,0);assert.ok(o.via);assert.ok(o.giro>1);}
});
test('the last lap brings petals, and petals do nothing; the scenery is off the road',()=>{
  const C=M.circuito.pioggia;assert.equal(C.da,1.92);assert.ok(K.nearestTrack({x:C.x,y:C.y},D.points).distance<D.laneHalf);
  for(const [x,y,r] of Q.oggetti)assert.ok(K.nearestTrack({x,y},D.points).distance>D.laneHalf+r+8,`${x},${y} on the road`);
  for(const [x,y,a,l,b] of Q.muri)for(const [u,v] of [[1,1],[1,-1],[-1,1],[-1,-1],[0,1],[0,-1]]){const X=x+Math.cos(a)*u*l-Math.sin(a)*v*b,Y=y+Math.sin(a)*u*l+Math.cos(a)*v*b;assert.ok(K.nearestTrack({x:X,y:Y},D.points).distance>D.laneHalf+8,`${x},${y} on the road`);}
});
test('in Elimination who always starts again from the same bend can be left behind',()=>{const g=race({mode:'elimination',n:4,seed:3}),r=g.race,c=r.player;r.countdown=0;g.step(5);Object.assign(c,{elimRecoveryCount:3,elimRecoveryWindowStart:r.time-3,elimDistance:100,elimRecoveryStartDistance:0,elimProtection:2,respawnGrace:2});g.step(1);assert.equal(c.elimProtection,0);});
test('in Elimination, where laps hardly count, the gust comes all the same: the first time the group turns around the lantern after twenty-five seconds',()=>{let came=0;for(const seed of [4,8,9]){const g=race({mode:'elimination',n:8,diff:1,seed}),r=g.race;for(let i=0;i<60*110&&!r.finished&&r.regole3d.mossa===null;i++)g.step(1);if(r.regole3d.mossa!==null){came++;assert.ok(r.regole3d.mossa>25);assert.ok(r.cars.some(c=>!c.eliminated&&c.p>.59&&c.p<.9||c.lapsCompleted>=2));}}assert.equal(came,3);});
