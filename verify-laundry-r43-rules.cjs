'use strict';
// Laundry Slide in 3D, what holds a car, what gives way and what pushes: ironing board, towels, soapy bend, washing machine, slipper, clothes, iron, lint roller,
// soap and reels, washboard, dryer ball. Real races, no page.
const {test}=require('node:test'),assert=require('node:assert/strict'),{race,world}=require('./test-fixtures/laundry-r43.cjs');
const w=world(),M=w.TTRLaundry3D,D=w.TTRSeason.get('laundry-slide').track,K=w.TTRCore,Q=w.TTRCordoli3D['laundry-slide'],B=D.shortcuts[0],plain=x=>JSON.parse(JSON.stringify(x));
const side=(p,v)=>{const q=D.point(p),a=D.tangent(p);return {x:q.x-Math.sin(a)*v,y:q.y+Math.cos(a)*v,a};};
const phase=q=>K.nearestTrackWindow(q,D.points,q.routeStableP??q.p,.05).p;
// One car alone on the circuit, put where it is needed. `steer(c,r)` drives it.
function alone(car=0,seed=3){const g=race({n:2,car,seed}),r=g.race,c=r.player,o=r.cars.find(q=>q!==c);Object.assign(o,{done:true,x:-9e3});r.countdown=0;r.time=200;r.pickups.forEach(p=>p.cool=1e9);return {g,r,c,
  put(p,at={}){const q=side(p,0);Object.assign(c,{x:q.x,y:q.y,a:q.a,p,lastP:p,routeStableP:p,auditP:p,speed:0,skidVX:0,skidVY:0,hitVX:0,hitVY:0,hitYaw:0,slip:0,jump:0,jumpCd:0,offtrack:false,offtrackSeconds:0,respawnGrace:0,seasonBranch:null,
      seasonCandidate:null,seasonAim:null,seasonPlan:null,seasonOffSafe:null,shortcutRespawns:0,shortcutCompleted:0,routePinch:null,onBridge:false,pilota3d:null,palla3d:-9,tocco3d:null,urto3d:-9,fermo3d:0},at);c.lastValidPosition={x:q.x,y:q.y,a:q.a,p,laps:c.lapsCompleted,flags:c.flags.slice()};return c;},
  go(n,steer=()=>0,gas=true){for(let i=0;i<n;i++){const k=typeof gas==='function'?gas(c):gas;g.step(1,{steer:Math.max(-1,Math.min(1,steer(c,r))),gas:k,brake:!k});}return c;}};}
const again=(t,{ago=null,open=ago!==null}={})=>{const R=t.r.regole3d;t.r.finished=false;t.r.time=200;R.mossa=ago===null?null:t.r.time-ago;R.aperto=open;for(const o of R.cancello)Object.assign(o,{solid:!open,pocketed:open});R.conti={strusciate:0,scavalcate:0,fuori:0,bordo:0};R.pioggia=null;R.scia=[];R.saponeDa=null;R.oraLeggere=undefined;R.sparsi.forEach((o,i)=>{const [x,y,a]=Q.sparsi[i];Object.assign(o,{x,y,a,vx:0,vy:0,giro:0,via:false,urto:-9,p:K.nearestTrack({x,y},D.points).p});});return t;};
// A car with nobody at the wheel: it stands still, and only what hits it moves it.
const parked=(t,n,each=()=>{})=>{for(let i=0;i<n;i++){t.c.speed=0;t.g.step(1,{steer:0,gas:false,brake:false});each();}};
// The light things out of the way: what is tested here is the road itself.
const tidy=t=>{for(const o of t.r.regole3d.sparsi)Object.assign(o,{x:-3e3,y:-3e3,p:.5});return t;};
// No steam: the iron has just stopped puffing.
const calm=t=>{t.r.time=M.VAPORE.parte+M.VAPORE.giro*31+M.VAPORE.soffia+.1;return t;};
const towards=(x,y)=>c=>K.angleDiff(Math.atan2(y-c.y,x-c.x),c.a)*4,along=(v,ahead=70)=>c=>{const m=side(phase(c)+ahead/D.length,typeof v==='function'?v(c):v);return K.angleDiff(Math.atan2(m.y-c.y,m.x-c.x),c.a)*4;};
const inside=(c,[X,Y,a,l,b],m=0)=>{const s=Math.sin(a),k=Math.cos(a),dx=c.x-X,dy=c.y-Y;return Math.abs(dx*k+dy*s)<l-m&&Math.abs(dy*k-dx*s)<b-m;};
test('the map stays the owner\'s; nothing of the old laundry moves on the road any more',()=>{
  assert.equal(Math.round(D.length),10713);assert.deepEqual([B.entry,B.exit].map(v=>+v.toFixed(3)),[.143,.242]);const g=race({n:6}),r=g.race;assert.equal(r.regole3d.versione,'R4');assert.equal(!!r.extraPilot,false);assert.equal(r.environmentEvents,null);
  assert.deepEqual([...new Set(g.props.map(o=>o.type))].sort(),['palco-3d','palco-cancello','palco-leggera','palco-mobile','palco-muro','palco-pallina','palco-segno']);let strange=0;for(let i=0;i<60*50;i++){g.step(1);if(g.props.some(o=>!/^palco-/.test(o.type)))strange++;}assert.equal(strange,0);
});
test('on lap one the board stands on its legs: from any side and at any speed nobody takes the shortcut or goes through the towels, and who insists is back on the road within seven seconds',()=>{
  const t=alone();for(const speed of [120,220,308])for(const aim of [-40,0,40]){again(t);const c=t.put(.128,{speed});let on=false,back=0,through=false;
    for(let i=0;i<60*8;i++){t.go(1,towards(620+aim,1650-aim));on||=!!c.seasonBranch||!!c.seasonCandidate;through||=!back&&Q.pile.some(q=>inside(c,q));if((c.shortcutRespawns||0)>0&&!back)back=i/60;}
    assert.equal(on,false,`speed ${speed}, aim ${aim}`);assert.equal(through,false,`through the towels at ${speed}, ${aim}`);assert.ok(back>0&&back<7,`speed ${speed}, aim ${aim}: ${back}`);}
});
test('the spin cycle starts on lap two, when who leads comes in sight of the washing machine; the board comes down before he gets there, and stays down for everybody',()=>{
  const g=race({n:4,seed:2}),r=g.race,towels=r.regole3d.pile;let at=null,free=null,lead=null;assert.ok(towels.every(o=>o.mezzo[0]>0));
  for(let i=0;i<60*80&&free===null;i++){g.step(1);const c=r.cars.reduce((a,b)=>b.lapsCompleted+b.p>a.lapsCompleted+a.p?b:a);if(r.regole3d.mossa!==null&&at===null){at=r.time;lead=c;assert.ok(c.lapsCompleted===1&&c.p>.053&&c.p<.066,`leader at ${c.lapsCompleted+c.p}`);assert.ok(towels.every(o=>o.mezzo[0]>0));}
    if(r.regole3d.aperto){free=r.time;assert.ok(lead.p<B.entry-.018,`open with the leader at ${lead.p}`);}}
  assert.ok(at>24&&at<50,String(at));assert.ok(Math.abs(free-at-M.circuito.durata)<.03);g.step(1);assert.ok(towels.every(o=>o.mezzo[0]===0));assert.ok(r.regole3d.cancello.every(o=>!o.solid));
  const C=M.circuito;for(const n of [...C.suoni.map(q=>q[1]),...C.pioggia.suoni.map(q=>q[1]),C.rimbalzo.suono,...C.cordolo,...Q.strada.map(o=>o[4]),'rotolo','asse','lamiera','schiuma','saltello','palla','pallina','acqua','ronza','vapore','ferro','pannello','asciugamani','rocca','saponetta'])assert.ok(g.page.TTRSuoni3D.ha(n),'a sound for '+n);
});
const ride=(t,c,n=60*9)=>{const u=t.g.page.TTRPilota3D;for(let i=0;i<n&&!(c.shortcutCompleted>0)&&!(c.shortcutRespawns>0);i++){if(!c.seasonBranch&&c.routeStableP>.11&&c.routeStableP<.16)c.seasonAim=B.id;const k=u.guida(c,t.r,{steer:0,gas:true})||{steer:0,gas:true};t.g.step(1,{steer:k.steer,gas:k.gas,brake:!!k.pedal});}return c;};
test('one goes up on the towels, over the board above the water and down again, and arrives before who stays on the road',()=>{
  for(const car of [0,1,7,20,21]){const t=alone(car);again(t,{ago:8});const c=t.put(.1,{speed:300});t.go(2);const s=t.r.time;let on=0;for(let i=0;i<60*9&&!(c.shortcutCompleted>0);i++){ride(t,c,1);if(inside(c,Q.fianchi))on++;}
    assert.equal(c.shortcutCompleted,1,'car '+car);assert.equal(c.shortcutRespawns||0,0);assert.ok(on>10,`car ${car}: ${on} steps on the board`);const short=t.r.time-s,end=c.routeStableP;
    const l=alone(car);again(l,{ago:8});const d=l.put(.1,{speed:300}),u=l.g.page.TTRPilota3D;l.go(2);const z=l.r.time;for(let i=0;i<60*12&&d.routeStableP<end;i++){d.seasonPlan=null;d.seasonAim=null;const k=u.guida(d,l.r,{steer:0,gas:true})||{steer:0,gas:true};l.g.step(1,{steer:k.steer,gas:k.gas,brake:!!k.pedal});if(d.seasonBranch)throw Error('took the shortcut');}
    const long=l.r.time-z;assert.ok(long-short>.6&&long-short<2.2,`car ${car}: ${short.toFixed(2)} against ${long.toFixed(2)}`);}
});
test('who slips off the board ends up in the soapy water and starts again before the fork; from outside the board is a low wall, once it is down',()=>{
  for(const s of [-1,1]){const t=alone();again(t,{ago:8});const c=t.put(.1,{speed:300});t.go(2);let wet=0;for(let i=0;i<60*9&&!(c.shortcutRespawns>0);i++){if(c.seasonBranch?.t>.45)t.go(1,()=>s*.55);else ride(t,c,1);wet++;}assert.equal(c.shortcutRespawns,1,'side '+s);assert.ok(c.p<B.entry&&c.p>B.entry-.06,'starts again at '+c.p);}
  const t=alone();for(const [ago,wall] of [[null,false],[8,true]])for(const from of [Math.PI*.75,-Math.PI*.25]){again(t,{ago});const [X,Y]=Q.fianchi,c=t.put(.17,{x:X+Math.cos(from)*150,y:Y+Math.sin(from)*150,a:from+Math.PI,speed:220});let deep=false;for(let i=0;i<24;i++){t.go(1);deep||=inside(c,Q.fianchi);}assert.equal(deep,!wall,`wall ${wall}, from ${from.toFixed(1)}`);}
});
test('the soap reaches the bend by the machine after the spin has started: slippery on the outside, dry on the inside, on any lap after that',()=>{
  const [X,Y]=Q.schiuma;assert.equal(M.bagnato(X,Y,null),0);assert.equal(M.bagnato(X,Y,1),0);assert.ok(M.bagnato(X,Y,6)>.95&&M.bagnato(X,Y,400)>.95);let outer=0,inner=0,all=0;
  for(let p=.59;p<.65;p+=.002){const o=side(p,-60),i=side(p,48);if(p>.609&&p<.629){all++;if(M.bagnato(o.x,o.y,9)>.5)outer++;}if(M.bagnato(i.x,i.y,9)>0)inner++;}assert.equal(outer,all,`outside ${outer}/${all}`);assert.equal(inner,0,'inside');
  // the same bend, flat out: on the inside as on a dry road, on the outside the car slides towards the machine
  const slide=(v,ago)=>{const t=alone();again(t,{ago,open:false});const c=t.put(.585,{speed:290});let far=0;for(let i=0;i<60*3&&phase(c)<.645;i++){t.go(1,along(v));const n=K.nearestTrackWindow(c,D.points,phase(c),.03),a=D.tangent(n.p),m=D.point(n.p),l=(c.y-m.y)*Math.cos(a)-(c.x-m.x)*Math.sin(a);far=Math.min(far,l);}return {far,t:t.r.time};};
  const dry=slide(-52,null),wet=slide(-52,30),in1=slide(52,null),in2=slide(52,30);assert.ok(wet.far<dry.far-9,`outside ${dry.far.toFixed(0)} dry, ${wet.far.toFixed(0)} wet`);assert.ok(Math.abs(in1.far-in2.far)<2&&Math.abs(in1.t-in2.t)<.05,`inside ${in1.far.toFixed(0)} ${in2.far.toFixed(0)}`);
});
test('slipper and clothes are solid from any side, and nobody stays stuck against them',()=>{
  const t=alone();for(const [n,[x,y,r,lato,name]] of Q.strada.entries())for(let i=0;i<8;i++)for(const speed of [120,300]){again(t);const a=i/8*Math.PI*2,c=t.put(K.nearestTrack({x,y},D.points).p,{x:x-Math.cos(a)*(r+70),y:y-Math.sin(a)*(r+70),a,speed});if(Q.strada.some(q=>Math.hypot(q[0]-c.x,q[1]-c.y)<q[2]+30))continue;let deep=false;
    for(let k=0;k<40;k++){t.go(1);deep||=!(c.jump>0)&&Q.strada.some(q=>Math.hypot(q[0]-c.x,q[1]-c.y)<q[2]-2);}assert.equal(deep,false,`${name} ${n}, from ${Math.round(a*57)}°, ${speed}`);}
  // straight into each of them at full speed; then one steers to the free side, holding the throttle: past it within three seconds
  for(const [x,y,r,lato,name] of Q.strada){again(t);const p=K.nearestTrack({x,y},D.points).p,m=D.point(p),a=D.tangent(p),l=(y-m.y)*Math.cos(a)-(x-m.x)*Math.sin(a),c=t.put(p-.02,{...side(p-.02,l),speed:290}),free=name==='panni'?-60:l+lato*70;let past=0;for(let i=0;i<60*5&&!past;i++){t.go(1,c.tocco3d?along(free,45):()=>0);if((c.x-m.x)*Math.cos(a)+(c.y-m.y)*Math.sin(a)>40)past=i/60;}
    assert.ok(past>0&&past<3.5,`${name} at ${x},${y}: ${past}`);}
});
test('the iron stands on its mat at the edge: solid; the road beside it is free at full speed when it is quiet',()=>{
  const t=alone(),mat=Q.muri.at(-1);for(let i=0;i<12;i++)for(const speed of [140,300]){again(t);const a=i/12*Math.PI*2,R=Math.hypot(mat[3],mat[4])+60,c=t.put(.69,{x:mat[0]-Math.cos(a)*R,y:mat[1]-Math.sin(a)*R,a,speed});let deep=false;for(let k=0;k<40&&!(c.shortcutRespawns>0);k++){t.go(1);deep||=inside(c,mat);}assert.equal(deep,false,`from ${Math.round(a*57)}°, ${speed}`);}
});
test('beside each fixed thing there is room at full speed, and past the roller there are two ways: wide without a hop, or narrow over the handle',()=>{
  for(const car of [0,7,21]){const t=alone(car),clean=(from,to,v,what)=>{calm(tidy(again(t)));const c=t.put(from,{...side(from,v),speed:300}),speeds=[];let hit=false,hop=0;for(let i=0;i<60*4&&phase(c)<to;i++){t.go(1,along(v));speeds.push(c.speed);hit||=c.tocco3d!==null;hop=Math.max(hop,c.jump);}
      assert.equal(hit,false,`car ${car}, ${what}`);assert.ok(Math.min(...speeds)>190,`car ${car}, ${what}: ${Math.min(...speeds).toFixed(0)}`);return hop;};
    clean(.885,.925,68,'slipper, right');clean(.885,.925,-72,'slipper, left');clean(.08,.115,-60,'clothes, left');clean(.67,.72,52,'iron');assert.equal(clean(.325,.36,70,'roller, wide'),0);assert.ok(clean(.325,.36,-73,'roller, narrow')>.1);}
});
test('soap and reels give way: who hits them hardly slows down, they run off ahead, bounce back from the edge of the road and stop on it',()=>{
  for(const [n,[x,y,,r,kind]] of Q.sparsi.entries())for(const car of [0,7,21])for(const off of [-16,0,16]){const t=alone(car);calm(again(t));const p=K.nearestTrack({x,y},D.points).p,m=D.point(p),a=D.tangent(p),l=(y-m.y)*Math.cos(a)-(x-m.x)*Math.sin(a),c=t.put(p-.015,{...side(p-.015,l+off),speed:300}),o=t.r.regole3d.sparsi[n];let slow=999,most=0,out=0,s=0,was=[x,y];
    for(let i=0;i<60*7;i++){if(i<40)t.go(1,along(l+off));else{if(i===40)t.put(.1);parked(t,1);}if(i<40)slow=Math.min(slow,c.speed);most=Math.max(most,Math.hypot(o.vx,o.vy));out=Math.max(out,K.nearestTrackWindow(o,D.points,o.p,.04).distance);s+=Math.hypot(o.x-was[0],o.y-was[1]);was=[o.x,o.y];}
    const where=`${kind} ${n}, car ${car}, ${off}`;assert.ok(slow>245,`${where}: slowed to ${slow.toFixed(0)}`);assert.ok(most>180&&most<=421,`${where}: ${most.toFixed(0)} px/s`);assert.ok(s>120&&s<900,`${where}: ran ${s.toFixed(0)} px`);assert.ok(out<=D.laneHalf-r,`${where}: ${out.toFixed(0)} from the middle`);assert.equal(o.vx,0);assert.ok(o.via);assert.equal(kind==='rocca'?o.giro>1:o.giro===0,true);}
});
test('nothing light ever holds a car: pressed against roller, iron, slipper or edge it slips away, and the car goes on',()=>{
  const t=alone(7);for(const [x,y] of [[Q.rullo[0]-45,Q.rullo[1]],[Q.strada[1][0]+45,Q.strada[1][1]],[Q.muri.at(-1)[0]-70,900]])for(const n of [0,1]){calm(again(t));const p=K.nearestTrack({x,y},D.points).p,a=D.tangent(p),c=t.put(p-.012,{...side(p-.012,0),x:x-Math.cos(a)*110,y:y-Math.sin(a)*110,a,speed:280}),o=t.r.regole3d.sparsi[n];Object.assign(o,{x,y,p});let gone=0;for(let i=0;i<60*4&&!gone;i++){t.go(1,c.tocco3d?along(60,45):()=>0);if(Math.hypot(c.x-x,c.y-y)>170&&i>20)gone=i/60;}assert.ok(gone>0&&gone<3.5,`${x},${y}, ${n}: ${gone}`);}
});
test('the soap leaves a trail where tyres hold less, only for a few seconds',()=>{
  const t=alone(0);calm(again(t));const [x,y]=Q.sparsi[0],p=K.nearestTrack({x,y},D.points).p,c=t.put(p-.015,{...side(p-.015,-(y-D.point(p).y)),speed:300}),R=t.r.regole3d;for(let i=0;i<90&&R.scia.length<6;i++)t.go(1,along(-(y-D.point(p).y)));assert.ok(R.scia.length>5&&R.scia.length<=48,String(R.scia.length));
  const q=R.scia[2];assert.ok(M.presa({x:q.x,y:q.y,jump:0},t.r)<.6);assert.equal(M.presa({x:q.x,y:q.y+60,jump:0},t.r),1);t.go(60*8,along(0),()=>false);assert.equal(R.scia.length,0);
});
test('the iron puffs every six seconds and a half: who drives straight on is carried to the other edge, who steers against it is not, and between puffs nobody is touched',()=>{
  const V=M.VAPORE,at=n=>V.parte+n*V.giro;assert.equal(M.soffio(at(3)-.05),0);assert.ok(M.soffio(at(3)+.6)>.99);assert.equal(M.soffio(at(3)+V.soffia+.02),0);
  const pass=(when,v,hold)=>{const t=alone();tidy(again(t));const c=t.put(.688,{...side(.688,v),speed:300});t.r.time=when;let far=-999;for(let i=0;i<60*2&&phase(c)<.728;i++){t.go(1,hold?along(v,60):()=>0);const n=K.nearestTrackWindow(c,D.points,phase(c),.03);far=Math.max(far,c.y-D.point(n.p).y);}return far-v;};
  const quiet=pass(at(40)+V.soffia+.4,45,false),blown=pass(at(40)-.05,45,false),held=pass(at(40)-.05,45,true);assert.ok(Math.abs(quiet)<2,String(quiet));assert.ok(blown>16&&blown<70,'carried '+blown.toFixed(0));assert.ok(held<blown*.7,`held ${held.toFixed(0)} of ${blown.toFixed(0)}`);
});
test('during the spin cycle the washing machine walks towards the bend and back: a wall that moves, never beyond the soapy half',()=>{
  const B=M.BALLO;assert.equal(M.cammina(null),0);assert.equal(M.cammina(2),0);let most=0,quick=0;for(let s=0;s<60;s+=1/60){const x=M.cammina(s);most=Math.max(most,x);quick=Math.max(quick,Math.abs(M.cammina(s+1/60)-x)*60);assert.ok(x>=0);}assert.equal(most,B.largo);assert.ok(quick<130,`${quick.toFixed(0)} px/s`);
  const right=Q.muri[0][0]+Q.muri[0][3]+B.largo;for(let p=.6;p<.65;p+=.002)assert.ok(side(p,20).x-right>40,`at ${p.toFixed(3)} ${(side(p,20).x-right).toFixed(0)} px are left`);
  // who stands at the outer edge is pushed aside, not run over; who is on the inside is not touched
  for(const [v,touched] of [[-88,true],[45,false]]){const t=alone();tidy(again(t,{ago:B.parte-.2}));const c=t.put(.62,{...side(.62,v),speed:0});let deep=false;parked(t,60*5,()=>{deep||=inside(c,[t.r.regole3d.lavatrice.x,Q.muri[0][1],0,Q.muri[0][3],Q.muri[0][4]],4);});assert.equal(deep,false);assert.equal((t.r.regole3d.conti.lavatrice||0)>0,touched,`at ${v}`);}
});
test('over the handle of the roller one hops, once and always the same way, at any useful speed; the hop never carries through the roll',()=>{
  const [X,y0,y1]=Q.manico;for(const car of [0,7,21]){const t=alone(car);for(const speed of [90,170,300])for(const y of [y0+38,y0+50,y1-24]){again(t);const c=t.put(.33,{x:X-150,y,a:0,speed});let hops=0,air=0,was=false,hit=false;for(let i=0;i<60*3&&c.x<X+110;i++){t.go(1,towards(c.x+90,y),q=>q.speed<speed+4);const up=c.jump>0;if(up&&!was)hops++;if(up)air++;was=up;hit||=c.tocco3d!==null&&c.x<X-22;}
      const where=`car ${car}, ${speed} px/s, y ${y}`;assert.equal(hops,1,where);assert.ok(air/60>.2&&air/60<.45,`${air} steps: `+where);assert.ok(c.x>X+100,where);}}
  const t=alone();for(const speed of [120,300]){again(t);const c=t.put(.33,{x:X-150,y:Q.rullo[1],a:0,speed});let through=false;for(let i=0;i<30;i++){t.go(1);through||=c.x>X;}assert.equal(through,false,'through the roll at '+speed);
    // and from there, steering to either side with the throttle down, one is past it within three seconds
    for(const v of [70,-73]){again(t);const c=t.put(.33,{x:X-150,y:Q.rullo[1]+Math.sign(v)*8,a:0,speed});let past=0;for(let i=0;i<60*5&&!past;i++){t.go(1,c.tocco3d?along(v,45):()=>0);if(c.x>X+40)past=i/60;}assert.ok(past>0&&past<3,`${speed}, to ${v}: ${past}`);}}
});
test('the washboard rattles and holds a little less, only where one is on it, without slowing down',()=>{
  const [X,Y,l,b]=Q.lavatoio;assert.ok(M.scuote({x:X,y:Y})>.95);assert.equal(M.scuote({x:X,y:Y+b+3}),0);assert.equal(M.scuote({x:X-l-12,y:Y}),0);const t=alone();again(t);const c=t.put(.49,{speed:300});let slow=999,least=1;
  for(let i=0;i<60*4&&phase(c)<.56;i++){t.go(1,along(0));slow=Math.min(slow,c.speed);least=Math.min(least,M.presa(c,t.r));}assert.ok(least>.8&&least<.9,String(least));assert.ok(slow>235,String(slow));
  const seen=[],S={sfx:n=>seen.push(n)},wheel={...c,y:Y,speed:250,jump:0};for(let x=X+l+40;x>X-l-40;x-=6){wheel.x=x;M.rumori(wheel,{x:x+6,y:Y},t.r,S);}assert.ok(seen.filter(n=>n==='lamiera').length>=4&&seen.filter(n=>n==='lamiera').length<=14,String(seen.length));
});
test('a ball leaves the dryer every seven seconds and crosses the road in two bounces: who is right there is moved a little, once; nobody else is touched',()=>{
  const {prima,ogni,r,tocchi:[[ax,ay],[bx,by]],voli:[[fall],[hop]],case:C}=Q.palline,at=i=>prima+i*ogni+fall;assert.equal(C.length,14);for(const i of [0,3,13]){const q=M.pallina(at(i)+1e-4);assert.ok(Math.hypot(q.x-ax,q.y-ay)<2&&q.h<r+2,JSON.stringify(q));assert.ok(M.pallina(at(i)-.4).h>90);const z=M.pallina(at(i)+hop-1e-3);assert.ok(Math.hypot(z.x-bx,z.y-by)<2&&z.h<r+2);}assert.equal(M.pallina(1),null);assert.equal(M.pallina(prima+14*ogni+1),null);
  for(const [x,y] of [[ax,ay],[bx,by]])assert.ok(K.nearestTrack({x,y},D.points).distance<D.laneHalf-20,'both bounces are on the road');
  const t=alone(),hits=dt=>{tidy(again(t));t.r.time=at(4)-.5;const c=t.put(.8,{x:ax+dt[0],y:ay+dt[1],a:dt[2]});const x=c.x,y=c.y;parked(t,60);return {n:t.r.regole3d.conti.palla||0,d:Math.hypot(c.x-x,c.y-y)};};
  for(const a of [0,1,2,3,4,5]){const h=hits([0,0,a]);assert.equal(h.n,1,'angle '+a);assert.ok(h.d>8&&h.d<75,`moved ${h.d.toFixed(0)} px`);}assert.equal(hits([80,60,0]).n,0);assert.equal(hits([90,-70,0]).n,0);
});
test('walls: washing machine, dryer, baskets, towels and brush stop a car from any side',()=>{
  const t=alone();for(const [n,box] of Q.muri.slice(0,-1).entries())for(let i=0;i<10;i++)for(const speed of [140,300]){again(t);const a=i/10*Math.PI*2,R=Math.hypot(box[3],box[4])+60,c=t.put(.36,{x:box[0]-Math.cos(a)*R,y:box[1]-Math.sin(a)*R,a,speed});if(Q.muri.some(q=>inside(c,q,-26))||[...Q.oggetti,...Q.strada].some(q=>Math.hypot(q[0]-c.x,q[1]-c.y)<q[2]+30))continue;
    let deep=false;for(let k=0;k<50&&!(c.shortcutRespawns>0);k++){t.go(1);deep||=Q.muri.some(q=>inside(c,q));}assert.equal(deep,false,`wall ${n}, from ${Math.round(a*57)}°, ${speed}`);}
});
test('without 3D graphics board, towels, soap, iron, roller and the light things are drawn all the same',()=>{
  const g=race({n:2}),draw=()=>{const calls=[],pen=new Proxy({},{get:(o,k)=>k in o?o[k]:(...a)=>calls.push(k),set:(o,k,v)=>(o[k]=v,true)});M.circuito.disegna2D(pen,g.race);return calls;};const shut=draw();assert.ok(shut.filter(k=>k==='fillRect').length>=4);assert.ok(shut.filter(k=>k==='arc').length>=Q.strada.length+3);
  g.race.regole3d.aperto=true;g.race.regole3d.mossa=g.race.time-9;assert.ok(draw().filter(k=>k==='ellipse').length>=2);
});
test('elimination: a car left to itself goes out, from any point of the road; nobody restarts for ever from the same bend',()=>{
  const seen=[];for(let k=0;k<12;k++)for(const v of [-50,0,50]){const g=race({n:2,car:1,seed:3,mode:'elimination'}),r=g.race,c=r.player,p=k/12,q=side(p,v);r.countdown=0;
    Object.assign(c,{x:q.x,y:q.y,a:q.a,p,lastP:p,routeStableP:p,auditP:p,speed:120,elimProtection:0,respawnGrace:0});c.lastValidPosition={x:q.x,y:q.y,a:q.a,p,laps:0,flags:[false,false,false]};
    let t=0;while(t<60*45&&!c.eliminated&&r.elim.round===1){g.step(1,{steer:0,gas:true,brake:false});t++;}if(t>=60*45)seen.push(p.toFixed(2)+'/'+v);}
  assert.deepEqual(seen,[],'still racing after 45 seconds, from');
});
