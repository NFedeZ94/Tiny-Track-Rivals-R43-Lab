'use strict';
// Playroom Panic in 3D, what holds a car and what does not: train, ramp, castle, drawbridge, xylophone, bricks. Real races, no page.
const {test}=require('node:test'),assert=require('node:assert/strict'),{race,world}=require('./test-fixtures/playroom-r41.cjs');
const w=world(),M=w.TTRPlayroom3D,D=w.TTRSeason.get('playroom-panic').track,K=w.TTRCore,Q=w.TTRCordoli3D['playroom-panic'],plain=x=>JSON.parse(JSON.stringify(x)),DOWN=Math.PI/2;
const side=(p,v)=>{const q=D.point(p),a=D.tangent(p);return {x:q.x-Math.sin(a)*v,y:q.y+Math.cos(a)*v,a};};
const phase=q=>K.nearestTrackWindow(q,D.points,q.routeStableP??q.p,.05).p;
// One car alone on the circuit, put where it is needed. `steer(c,r)` drives it.
function alone(car=0,seed=3){const g=race({n:2,car,seed}),r=g.race,c=r.player,o=r.cars.find(q=>q!==c);Object.assign(o,{done:true,x:-9e3});r.countdown=0;r.time=200;r.pickups.forEach(p=>p.cool=1e9);return {g,r,c,
  put(p,at={}){const q=side(p,0);Object.assign(c,{x:q.x,y:q.y,a:q.a,p,lastP:p,routeStableP:p,auditP:p,speed:0,skidVX:0,skidVY:0,hitVX:0,hitVY:0,jump:0,jumpCd:0,offtrack:false,offtrackSeconds:0,respawnGrace:0,seasonBranch:null,seasonCandidate:null,
      seasonAim:null,seasonPlan:null,seasonOffSafe:null,rampe:0,shortcutRespawns:0,shortcutCompleted:0,routePinch:null,onBridge:false,pilota3d:null,rampaSu:null,treno3d:-9,portone3d:-9},at);c.lastValidPosition={x:q.x,y:q.y,a:q.a,p,laps:c.lapsCompleted,flags:c.flags.slice()};return c;},
  go(n,steer=()=>0,gas=true){for(let i=0;i<n;i++){const k=typeof gas==='function'?gas(c):gas;g.step(1,{steer:Math.max(-1,Math.min(1,steer(c,r))),gas:k,brake:!k});}return c;}};}
const again=(t,{ago=null,open=false}={})=>{const R=t.r.regole3d;t.r.finished=false;R.mossa=ago===null?null:t.r.time-ago;R.aperto=open;R.conti={strusciate:0,scavalcate:0,fuori:0,bordo:0};R.pioggia=null;return t;};
const RIGA=k=>M.RIGHE[k];
const towards=(x,y)=>c=>K.angleDiff(Math.atan2(y-c.y,x-c.x),c.a)*4,down=x=>c=>K.angleDiff(Math.atan2(90,x-c.x),c.a)*4,leave=(r,ago)=>{r.regole3d.mossa=r.time-ago;};
const inside=(c,[X,Y,a,l,b],m=0)=>{const s=Math.sin(a),k=Math.cos(a),dx=c.x-X,dy=c.y-Y;return Math.abs(dx*k+dy*s)<l-m&&Math.abs(dy*k-dx*s)<b-m;};
test('the map stays the owner\'s; no ball and no spinning top crosses the road by itself any more',()=>{
  assert.equal(Math.round(D.length),8559);assert.deepEqual([D.entry,D.exit].map(v=>+v.toFixed(3)),[.304,.473]);const g=race({n:6}),r=g.race;assert.equal(r.regole3d.versione,'R4');assert.equal(!!r.extraPilot,false);assert.equal(r.environmentEvents,null);
  assert.deepEqual([...new Set(g.props.map(o=>o.type))].sort(),['palco-3d','palco-muro','palco-treno']);let strange=0;for(let i=0;i<60*50;i++){g.step(1);if(g.props.some(o=>!/^palco-/.test(o.type)))strange++;}assert.equal(strange,0);
});
test('on lap one the drawbridge is up: from any side and at any speed nobody goes through, and who insists is back on the road within seven seconds',()=>{
  const t=alone();for(const speed of [120,220,308])for(const aim of [-50,0,50]){again(t);const c=t.put(.29,{speed});let on=false,back=0,through=false;
    for(let i=0;i<60*8;i++){t.go(1,towards(2520,1566+aim));on||=!!c.seasonBranch||!!c.seasonCandidate;through||=inside(c,Q.portone)||c.x<2540&&c.x>2400&&c.y>1500&&c.y<1650&&!back;if((c.shortcutRespawns||0)>0&&!back)back=i/60;}
    assert.equal(on,false,`speed ${speed}, aim ${aim}`);assert.equal(through,false,`through the door at ${speed}, ${aim}`);assert.ok(back>0&&back<7,`speed ${speed}, aim ${aim}: ${back}`);}
});
test('when the first car is about to end lap one the train leaves, the string pulls and the drawbridge comes down: open for everybody, to the end',()=>{
  const g=race({n:4,seed:2}),r=g.race,door=r.regole3d.portone,parked=plain(r.regole3d.treno.map(o=>[o.x,o.y]));let at=null,free=null;
  for(let i=0;i<60*60&&free===null;i++){g.step(1);if(at===null)assert.deepEqual(plain(r.regole3d.treno.map(o=>[o.x,o.y])),r.regole3d.mossa===null?parked:plain(r.regole3d.treno.map(o=>[o.x,o.y])));if(r.regole3d.mossa!==null&&at===null){at=r.time;assert.ok(r.cars.some(c=>c.p>.955&&c.flags[2]));assert.ok(r.cars.every(c=>c.lapsCompleted<1));assert.ok(door.mezzo[0]>0);}if(r.regole3d.aperto)free=r.time;}
  assert.ok(at>20&&at<40,String(at));assert.ok(Math.abs(free-at-1.67)<.03);g.step(1);assert.deepEqual(plain(door.mezzo),[0,0]);
  const C=M.circuito;for(const n of [...C.suoni.map(q=>q[1]),...C.pioggia.suoni.map(q=>q[1]),C.rimbalzo.suono,...C.cordolo,'fischietto','trenino','molla','tavole','binari',...[0,1,2,3,4,5,6,7].map(i=>'nota'+i)])assert.ok(g.page.TTRSuoni3D.ha(n),'a sound for '+n);
});
test('the train keeps its timetable, and what the CPU expects at a crossing is what really happens',()=>{
  const {giro,v}=Q.treno,round=giro/v;assert.ok(round>16&&round<18,String(round));const busy=(t,k,x)=>M.treno(t).some(o=>inside({x,y:M.RIGHE[k]},[o.x,o.y,o.a,o.l+24,o.w+4]));
  for(const k of [0,1])for(const x of [2800,2880,2947])for(let t=2;t<45;t+=.31){const [da,a]=M.occupa(t,k,x);for(const [d,yes] of [[da+.12,true],[a-.12,true],[da-.12,false],[a+.12,false]])if(t+d>1.9)assert.equal(busy(t+d,k,x),yes,`crossing ${k}, x ${x}, t ${t}: ${da.toFixed(2)}-${a.toFixed(2)} at ${d.toFixed(2)}`);}
  // each time it comes first to the crossing with the ramp, then to the other one; and it has passed both before who opened the drawbridge gets there
  for(let n=0;n<3;n++){const at=k=>M.occupa(2+n*round,k,2880)[0];assert.ok(at(1)<at(0)||at(1)>round-4,`${at(1)} ${at(0)}`);}let clear=0;for(let t=0;t<round;t+=.05)if([0,1].some(k=>busy(t,k,2880))&&t<9)clear=t;assert.ok(clear>4&&clear<6.4,'both free after '+clear);
});
test('who is on the rails when the train comes is moved aside, never carried along or held; who drives into its side bounces off',()=>{
  const t=alone();for(const k of [0,1])for(const x of [2790,2880,2970])for(const dy of [-14,14])for(const a of [DOWN,0,Math.PI,-DOWN]){again(t,{open:true});const c=t.put(k?.281:.238,{x,y:M.RIGHE[k]+dy,a});let s=2;while(M.occupa(s,k,x)[0]>.1||M.occupa(s,k,x)[0]<0)s+=.03;t.r.regole3d.mossa=t.r.time-s;
    let hit=0,long=0,most=0,push=0,seen=0;for(let i=0;i<60*4;i++){t.go(1,()=>0,false);if(t.r.regole3d.conti.treno&&++seen===60)push=Math.hypot(c.x-x,c.y-M.RIGHE[k]);const on=t.r.regole3d.treno.some(o=>inside(c,[o.x,o.y,o.a,...o.mezzo],2));long=on?long+1:0;most=Math.max(most,long);hit=t.r.regole3d.conti.treno||0;}
    const where=`crossing ${k}, x ${x}, ${dy}, angle ${a.toFixed(1)}`;assert.ok(hit>0,'not touched: '+where);assert.ok(most<18,`${most} steps under the train: `+where);assert.ok(push>20&&push<280,`moved by ${Math.round(push)} px in a second: `+where);}
});
// Each ramp seen along the way one drives on it: `at(u,v)` is a point u pixels ahead of its middle and v to its right.
const ramps=Q.rampe.map(([x,y,a,l,w],k)=>({k,a,l,w,at:(u,v)=>({x:x+Math.cos(a)*u-Math.sin(a)*v,y:y+Math.sin(a)*u+Math.cos(a)*v}),of:q=>({u:(q.x-x)*Math.cos(a)+(q.y-y)*Math.sin(a),v:(q.y-y)*Math.cos(a)-(q.x-x)*Math.sin(a)}),p:k?.262:.206}));
const straight=(r,v)=>c=>{const m=r.at(r.of(c).u+90,v);return K.angleDiff(Math.atan2(m.y-c.y,m.x-c.x),c.a)*4;};
test('both ramps throw any car over the train, with one flight for all and the somersault: nobody is ever forced to stop',()=>{
  for(const car of [0,1,7]){const t=alone(car);for(const r of ramps)for(const speed of [100,190,308])for(const v of [-24,0,24])for(const ahead of [0,.25,.55,.9]){again(t,{open:true});const c=t.put(r.p,{...r.at(-r.l-60,v),a:r.a,speed}),x=r.at(r.l+90,v).x;
    let s=2;while(M.occupa(s,r.k,x)[0]>ahead||M.occupa(s,r.k,x)[0]<ahead-.1)s+=.05;t.r.regole3d.mossa=t.r.time-s;let flew=false,air=0;for(let i=0;i<60*3&&!(flew&&!(c.jump>0));i++){t.go(1,straight(r,v),q=>q.speed<speed+4);if(c.jump>0){flew=true;air++;assert.equal(c.rampa3d,true);}}
    const where=`ramp ${r.k}, car ${car}, ${speed} px/s, ${v}, train in ${ahead}`;assert.equal(flew,true,where);assert.ok(Math.abs(air/60-.86)<.04,`${air} steps: `+where);assert.equal(t.r.regole3d.conti.treno||0,0,'touched: '+where);
    assert.ok(c.y>M.RIGHE[r.k]+60&&K.nearestTrackWindow(c,D.points,r.k?.29:.25,.05).distance<D.laneHalf,`lands at ${Math.round(c.x)},${Math.round(c.y)}: `+where);}}
});
test('a ramp takes a third of the road, one on the right and one on the left; the rest is free, and from the side or from behind it is a wall',()=>{
  const t=alone(),lane=q=>{const n=K.nearestTrack(q,D.points),m=D.point(n.p),a=D.tangent(n.p);return (q.y-m.y)*Math.cos(a)-(q.x-m.x)*Math.sin(a);};
  assert.ok(lane(ramps[0].at(ramps[0].l,0))>40&&lane(ramps[1].at(0,0))<-40);for(const r of ramps){assert.ok(2*r.w<=D.laneHalf*2/3+2);
    // along the free part of the road, at full speed, without touching it
    for(const v of r.k?[-10,20,60]:[-70,-50,-30]){again(t);const line=p=>side(p,v),q=line(r.p-.012),c=t.put(r.p-.012,{x:q.x,y:q.y,a:q.a,speed:300});let slow=999;for(let i=0;i<70&&c.y<RIGA(r.k)+40;i++){t.go(1,o=>{const m=line(phase(o)+58/D.length);return K.angleDiff(Math.atan2(m.y-o.y,m.x-o.x),o.a)*3.2;});slow=Math.min(slow,c.speed);}assert.equal(c.rampe||0,0);assert.ok(slow>262,`ramp ${r.k}, lane ${v}: ${slow}`);}
    // slowly one just rolls off its lip
    again(t);let c=t.put(r.p,{...r.at(-r.l-40,0),a:r.a,speed:60}),high=0;for(let i=0;i<60*4&&r.of(c).u<r.l+40;i++){t.go(1,straight(r,0),q=>q.speed<60);high=Math.max(high,c.jump);}assert.ok(high<.3,String(high));assert.equal(c.rampe||0,0);
    for(const s of [-1,1]){again(t);c=t.put(r.p+.006,{...r.at(16,s*110),a:r.a-s*Math.PI/2,speed:200});for(let i=0;i<34;i++)t.go(1);const q=r.of(c);assert.ok(q.v*s>r.w+8||c.shortcutRespawns>0,`ramp ${r.k}, side ${s}: ${q.v.toFixed(0)}`);}
    again(t);c=t.put(r.p+.01,{...r.at(r.l+90,0),a:r.a+Math.PI,speed:200});for(let i=0;i<40;i++)t.go(1);assert.ok(r.of(c).u>r.l+10,`ramp ${r.k} from behind: ${r.of(c).u.toFixed(0)}`);}
});
test('who lands from the first jump on the second ramp runs up it and jumps again',()=>{
  const t=alone(),r=ramps[1];again(t);const c=t.put(.262,{...r.at(-r.l+22,0),a:r.a,speed:300,jump:.03,jumpTotal:.86,rampa3d:true});let jumps=0;for(let i=0;i<60;i++){t.go(1,straight(r,0));if(c.rampe>jumps)jumps=c.rampe;}assert.equal(jumps,1);assert.ok(c.y>M.RIGHE[1]+60,String(c.y));
});
const ride=(t,c,n=60*9)=>{const u=t.g.page.TTRPilota3D;for(let i=0;i<n&&!(c.shortcutCompleted>0)&&!(c.shortcutRespawns>0);i++){if(!c.seasonBranch&&c.routeStableP>.27&&c.routeStableP<.32)c.seasonAim=D.shortcuts[0].id;const k=u.guida(c,t.r,{steer:0,gas:true})||{steer:0,gas:true};t.g.step(1,{steer:k.steer,gas:k.gas,brake:!!k.pedal});}};
test('one goes in by the drawbridge and out at the other side, without touching a wall, and arrives before who stays on the road',()=>{
  for(const car of [0,1,7]){const t=alone(car),c=t.put(.262,{speed:300});leave(t.r,8);t.go(2);let door=false,out=false,hits=0;const s=t.r.time,go=t.go;for(let i=0;i<60*9&&!(c.shortcutCompleted>0);i++){const v=c.speed;ride(t,c,1);door||=Math.abs(c.x-2561)<10&&Math.abs(c.y-1580)<45;out||=c.x<2380&&c.y>1540&&c.y<1650;if(c.speed<v*.6&&v>80)hits++;}void go;
    assert.equal(c.shortcutCompleted,1,'car '+car);assert.equal(c.shortcutRespawns||0,0);assert.ok(door&&out,`car ${car}: door ${door}, out ${out}`);assert.equal(hits,0,'car '+car);const short=t.r.time-s,end=c.routeStableP;
    const l=alone(car),d=l.put(.262,{speed:300}),u=l.g.page.TTRPilota3D;l.go(2);const z=l.r.time;for(let i=0;i<60*12&&d.routeStableP<end;i++){const k=u.guida(d,l.r,{steer:0,gas:true})||{steer:0,gas:true};l.g.step(1,{steer:k.steer,gas:k.gas,brake:!!k.pedal});}const long=l.r.time-z;assert.ok(long-short>.6,`car ${car}: castle ${short.toFixed(2)}, road ${long.toFixed(2)}`);}
});
test('towers and walls of the castle are solid: nobody goes through, from any side',()=>{
  const t=alone();for(const [n,box] of Q.muri.slice(0,4).entries())for(let i=0;i<12;i++)for(const speed of [140,300]){again(t,{ago:9,open:true});const a=i/12*Math.PI*2,R=Math.hypot(box[3],box[4])+60,c=t.put(.36,{x:box[0]-Math.cos(a)*R,y:box[1]-Math.sin(a)*R,a,speed});if(Q.muri.some(q=>inside(c,q,-26)))continue;
    let deep=false;for(let k=0;k<50&&!(c.shortcutRespawns>0);k++){t.go(1);deep||=Q.muri.some(q=>inside(c,q));}assert.equal(deep,false,`wall ${n}, from ${Math.round(a*57)}°, ${speed}`);}
});
test('the xylophone plays its eight notes in order, one for each bar, only for who drives',()=>{
  const t=alone(),c=t.put(.79,{speed:200}),heard=[];leave(t.r,5);const S={sfx:n=>heard.push(n)};let bar=-1;for(let i=0;i<60*6&&c.y>1000;i++){t.go(1,q=>{const p=phase(q),m=D.point(p+60/D.length);return K.angleDiff(Math.atan2(m.y-q.y,m.x-q.x),q.a)*4;});c.lamina3d=bar;M.ambiente(c,{x:c.x,y:c.y},0,t.r,()=>{},S);bar=c.lamina3d;}
  assert.deepEqual(heard.filter(n=>/^nota/.test(n)),[0,1,2,3,4,5,6,7].map(i=>'nota'+i));
});
test('the bend where the old map had its rails is smooth: no jolts and no slowing down there',()=>{
  const t=alone(),c=t.put(.19,{speed:300});let slow=999,hop=0;for(let i=0;i<60&&c.routeStableP<.23;i++){t.go(1,q=>{const m=D.point(phase(q)+80/D.length);return K.angleDiff(Math.atan2(m.y-q.y,m.x-q.x),q.a)*3;});slow=Math.min(slow,c.speed);hop=Math.max(hop,c.seasonTextureHop||0);}assert.equal(hop,0);assert.ok(slow>296,String(slow));
});
test('without 3D graphics train, castle, drawbridge and ramp are drawn all the same',()=>{
  const g=race({n:2}),calls=[],pen=new Proxy({},{get:(o,k)=>k in o?o[k]:(...a)=>calls.push([k,a]),set:(o,k,v)=>(o[k]=v,true)});M.circuito.disegna2D(pen,g.race);const boxes=calls.filter(q=>q[0]==='fillRect').length;assert.equal(boxes,2+4+1+4);g.race.regole3d.aperto=true;g.race.regole3d.mossa=0;calls.length=0;M.circuito.disegna2D(pen,g.race);assert.equal(calls.filter(q=>q[0]==='fillRect').length,2+4+4);
});
test('elimination: a car left to itself goes out, from any point of the road; nobody restarts for ever from the same bend',()=>{
  const seen=[];for(let k=0;k<12;k++)for(const v of [-50,0,50]){const g=race({n:2,car:1,seed:3,mode:'elimination'}),r=g.race,c=r.player,p=k/12,q=side(p,v);r.countdown=0;
    Object.assign(c,{x:q.x,y:q.y,a:q.a,p,lastP:p,routeStableP:p,auditP:p,speed:120,elimProtection:0,respawnGrace:0});c.lastValidPosition={x:q.x,y:q.y,a:q.a,p,laps:0,flags:[false,false,false]};
    let t=0;while(t<60*45&&!c.eliminated&&r.elim.round===1){g.step(1,{steer:0,gas:true,brake:false});t++;}if(t>=60*45)seen.push(p.toFixed(2)+'/'+v);}
  assert.deepEqual(seen,[],'still racing after 45 seconds, from');
});
