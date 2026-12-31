'use strict';
// The CPU on Terrazza Veloce, in real races of the main page without a page: it finishes, it does not start again, it is quicker the harder it is set, it cuts through
// the alley once the hat is gone, it holds its line in the wind, and it finds its way past what stands on the road, tortoise included.
const {test}=require('node:test'),assert=require('node:assert/strict'),{race}=require('./test-fixtures/terrazza-r45.cjs');
// Whoever plays drives slowly and arrives last, so every CPU driver finishes its own race.
function whole(o,each=()=>{}){const g=race(o),r=g.race,me=r.player;for(let i=0;i<60*170&&!r.finished&&!r.cars.every(c=>c===me||c.done);i++){const u=g.drive();g.step(1,{steer:u.steer,gas:me.speed<200,brake:me.speed>225});each(r,g);}
  const cpu=r.cars.filter(c=>c!==me);return {r,cpu,times:cpu.map(c=>c.done?c.finishTime:Infinity),again:(r.recoveryHistory||[]).filter(h=>h.car!==me.id)};}
const mean=l=>l.reduce((a,b)=>a+b,0)/l.length;
test('three levels: everybody finishes, nobody starts again, and harder is quicker',()=>{
  const by={};for(const [diff,n,seed] of [[.86,4,12],[.86,8,31],[1,4,12],[1,8,31],[1.13,4,12],[1.13,8,31]]){const x=whole({diff,n,seed,car:seed%20});assert.ok(x.times.every(Number.isFinite),`${diff}, ${n} cars: ${x.times}`);
    assert.ok(x.again.length<=1,JSON.stringify(x.again.map(h=>[h.reason,h.time])));(by[diff]??=[]).push(...x.times);}
  const [easy,mid,hard]=[.86,1,1.13].map(d=>mean(by[d]));console.log('mean of three laps',easy.toFixed(1),mid.toFixed(1),hard.toFixed(1));assert.ok(hard<mid-2.5&&mid<easy-3,[easy,mid,hard].join());assert.ok(hard<93,'a hard driver is worth beating: '+hard);
});
test('good drivers cut through the alley once the hat is gone, never before, and do not get stuck in it',()=>{
  let early=0,still=0;const x=whole({diff:1.13,n:8,seed:5},r=>{if(!r.regole3d.aperto&&r.cars.some(c=>c.seasonBranch))early++;still+=r.cars.filter(c=>c!==r.player&&c.seasonBranch&&c.speed<20).length;});
  assert.equal(early,0);assert.ok(still<40,'steps standing in the alley: '+still);assert.ok(x.cpu.reduce((s,c)=>s+(c.shortcutCompleted||0),0)>=12,'took it '+x.cpu.map(c=>c.shortcutCompleted||0));assert.ok(x.cpu.reduce((s,c)=>s+(c.shortcutFailed||0),0)<=1);
});
test('fixed things and the tortoise: in six whole races of eight they are hardly ever touched, nobody stays against them; at the puddle most stay on the dry and some jump, nobody goes through the water',()=>{
  let touches=0,longest=0,jump=0,dry=0,wet=0,passes=0,shell=0,crossings=0;for(const [seed,diff] of [[1,1.13],[4,1.13],[7,1.13],[2,1],[5,1],[3,.86]]){const stop=new Map(),last=new Map(),was=new Map();const x=whole({diff,n:8,seed},(r,g)=>{const M=g.page.TTRTerrazza3D;for(const c of r.cars){if(c===r.player||c.done)continue;const t=c.tocco3d;if(t&&r.time-t.t<.02){if(r.time-(last.get(c.id)??-9)>.6)touches++;last.set(c.id,r.time);}
      const n=c.speed<25&&r.time>5?(stop.get(c.id)||0)+1:0;stop.set(c.id,n);longest=Math.max(longest,n);const p=was.get(c.id);if(p){if(p.x<2187&&c.x>=2187&&c.y<700){passes++;if(c.jump>0)jump++;else if(M.bagnato(c.x,c.y)>.3)wet++;else dry++;}if(c.x<960&&p.y>1040&&c.y<=1040)crossings++;}was.set(c.id,{x:c.x,y:c.y});}});assert.ok(x.times.every(Number.isFinite));shell+=x.r.regole3d.conti.tartaruga||0;}
  console.log('touches',touches,'longest stop',(longest/60).toFixed(1),'jumps',jump,'dry',dry,'wet',wet,'tortoise',shell,'of',crossings);assert.ok(touches<passes*.2,`${touches} touches in ${passes} laps`);assert.ok(longest<60*2.5,'longest stop '+longest/60);assert.ok(dry>jump&&jump>=12&&wet<passes*.04,`dry ${dry}, jumps ${jump}, wet ${wet}`);assert.ok(shell<crossings*.06,`${shell} of ${crossings} touch the tortoise`);
});
test('oil left in the alley by somebody else: good drivers see it and stay on the road; once it has dried they cut through again',()=>{
  const g=race({n:6,diff:1.13,seed:9}),r=g.race,B=g.page.TTRSeason.get('terrazza-veloce').track.shortcuts[0],q=B.at(.5);let early=0,taken=0,late=0;for(let i=0;i<60*140&&!r.finished;i++){const wet=r.time<75;if(wet&&r.regole3d.aperto&&!r.oils.some(o=>o.owner===-7))r.oils.push({x:q.x,y:q.y,r:31,t:9,owner:-7});if(!wet)for(const o of r.oils)if(o.owner===-7)o.t=0;g.step(1);const now=r.cars.reduce((s,c)=>s+(c===r.player?0:c.shortcutEntered||0),0);if(now>taken){if(wet)early+=now-taken;else late+=now-taken;taken=now;}if(r.cars.filter(c=>c!==r.player).every(c=>c.done))break;}
  assert.equal(early,0,early+' drove into the oil');assert.ok(late>=3,late+' cut through afterwards');
});
test('in the wind a good driver stays on its line; the same car with nobody steering into it does not',()=>{
  const far=ago=>{const g=race({n:2,seed:9,diff:1.13}),r=g.race,c=r.player,o=r.cars.find(q=>q!==c),D=g.page.TTRSeason.get('terrazza-veloce').track,K=g.page.TTRCore;Object.assign(o,{done:true,x:-9e3});r.countdown=0;r.time=200;for(const q of r.regole3d.sparsi)Object.assign(q,{x:-3e3,y:-3e3});r.regole3d.mossa=ago===null?null:200-ago;r.regole3d.aperto=ago!==null;const p=.47,q=D.point(p);Object.assign(c,{x:q.x,y:q.y,a:D.tangent(p),p,lastP:p,routeStableP:p,auditP:p,speed:300});const l=[];for(let i=0;i<150;i++){g.step(1);const n=K.nearestTrackWindow(c,D.points,c.routeStableP,.03),a=D.tangent(n.p),m=D.point(n.p);l.push([n.p,(c.y-m.y)*Math.cos(a)-(c.x-m.x)*Math.sin(a)]);}return l;};
  const calm=far(null),wind=far(0);let most=0;for(const [p,v] of wind){const q=calm.reduce((b,z)=>Math.abs(z[0]-p)<Math.abs(b[0]-p)?z:b);most=Math.max(most,Math.abs(q[1]-v));}assert.ok(most<26,`${most.toFixed(0)} px off its line`);
});
test('elimination goes on round after round, and who does nothing is out soon',()=>{
  const g=race({mode:'elimination',n:4,diff:1,seed:8}),r=g.race,rounds=new Set();let out=0;for(let i=0;i<60*150&&!r.finished;i++){g.step(1,{steer:0,gas:false,brake:false});rounds.add(r.elim.round);if(!out&&r.player.eliminated)out=r.time;}assert.ok(out>0&&out<30,'out at '+out);assert.ok(rounds.size>=3,'rounds '+[...rounds]);assert.ok(r.cars.every(c=>Number.isFinite(c.x)&&Number.isFinite(c.y)));
});
