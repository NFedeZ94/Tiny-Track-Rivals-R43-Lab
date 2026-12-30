'use strict';
// The CPU on Market Rush, in real races of the main page without a page: it finishes, it almost never starts again, it is quicker the harder it is set, it
// jumps the sauce, takes the belt once it moves and goes round the robot.
const {test}=require('node:test'),assert=require('node:assert/strict'),{race}=require('./test-fixtures/market-r33.cjs');
// Whoever plays drives slowly and arrives last, so every CPU driver finishes its own race.
function whole(o,each=()=>{}){const g=race(o),r=g.race,me=r.player;for(let i=0;i<60*170&&!r.finished&&!r.cars.every(c=>c===me||c.done);i++){const u=g.drive();g.step(1,{steer:u.steer,gas:me.speed<200,brake:me.speed>225});each(r,g);}
  const cpu=r.cars.filter(c=>c!==me);return {r,cpu,times:cpu.map(c=>c.done?c.finishTime:Infinity),again:(r.recoveryHistory||[]).filter(h=>h.car!==me.id)};}
const mean=l=>l.reduce((a,b)=>a+b,0)/l.length;
test('three levels: everybody finishes, almost nobody starts again, and harder is quicker',()=>{
  const by={};for(const [diff,n,seed] of [[.86,4,12],[.86,8,31],[1,4,12],[1,8,31],[1.13,4,12],[1.13,8,31]]){const x=whole({diff,n,seed,car:seed%20});assert.ok(x.times.every(Number.isFinite),`${diff}, ${n} cars: ${x.times}`);
    assert.ok(x.again.length<=2,JSON.stringify(x.again.map(h=>[h.reason,h.time])));(by[diff]??=[]).push(...x.times);}
  const [easy,mid,hard]=[.86,1,1.13].map(d=>mean(by[d]));console.log('mean of three laps',easy.toFixed(1),mid.toFixed(1),hard.toFixed(1));assert.ok(hard<mid-3&&mid<easy-3,[easy,mid,hard].join());assert.ok(hard<104,'a hard driver is worth beating: '+hard);
});
test('good drivers take the belt once it moves, never before, and hardly ever miss it; they jump the sauce at every lap',()=>{
  let early=0;const x=whole({diff:1.13,n:8,seed:5},r=>{if(!r.regole3d.aperto&&r.cars.some(c=>c.onBridge||c.marketState))early++;});assert.equal(early,0);assert.ok(x.cpu.reduce((s,c)=>s+(c.shortcutCompleted||0),0)>=8,'took it '+x.cpu.map(c=>c.shortcutCompleted||0));
  assert.ok(x.cpu.reduce((s,c)=>s+(c.shortcutFailed||0),0)<=1);assert.ok(x.cpu.reduce((s,c)=>s+(c.marketCartJumps||0),0)>=18);assert.ok((x.r.regole3d.conti.passata||0)<=3);
});
test('they go round the robot: in a whole race of eight only a few touches',()=>{let hits=0;for(const seed of [3,9]){const x=whole({diff:1.13,n:8,seed});hits+=x.r.regole3d.conti.robot||0;}assert.ok(hits<=8,'touches in 42 passages: '+hits);});
test('elimination goes on round after round, and who does nothing is out soon',()=>{
  const g=race({mode:'elimination',n:4,diff:1,seed:8}),r=g.race,rounds=new Set();let out=0;for(let i=0;i<60*130&&!r.finished;i++){g.step(1,{steer:0,gas:false,brake:false});rounds.add(r.elim.round);if(!out&&r.player.eliminated)out=r.time;}assert.ok(out>0&&out<25,'out at '+out);assert.ok(rounds.size>=3,'rounds '+[...rounds]);assert.ok(r.cars.every(c=>Number.isFinite(c.x)&&Number.isFinite(c.y)));
});
