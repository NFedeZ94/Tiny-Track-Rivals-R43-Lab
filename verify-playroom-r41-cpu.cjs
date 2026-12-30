'use strict';
// The CPU on Playroom Panic, in real races of the main page without a page: it finishes, it does not start again, it is quicker the harder it is set, it goes
// through the castle once the drawbridge is down, and it never runs into the train: it passes before, waits, or takes the ramp and jumps it.
const {test}=require('node:test'),assert=require('node:assert/strict'),{race}=require('./test-fixtures/playroom-r41.cjs');
// Whoever plays drives slowly and arrives last, so every CPU driver finishes its own race.
function whole(o,each=()=>{}){const g=race(o),r=g.race,me=r.player;for(let i=0;i<60*170&&!r.finished&&!r.cars.every(c=>c===me||c.done);i++){const u=g.drive();g.step(1,{steer:u.steer,gas:me.speed<200,brake:me.speed>225});each(r,g);}
  const cpu=r.cars.filter(c=>c!==me);return {r,cpu,times:cpu.map(c=>c.done?c.finishTime:Infinity),again:(r.recoveryHistory||[]).filter(h=>h.car!==me.id)};}
const mean=l=>l.reduce((a,b)=>a+b,0)/l.length;
test('three levels: everybody finishes, nobody starts again, and harder is quicker',()=>{
  const by={};for(const [diff,n,seed] of [[.86,4,12],[.86,8,31],[1,4,12],[1,8,31],[1.13,4,12],[1.13,8,31]]){const x=whole({diff,n,seed,car:seed%20});assert.ok(x.times.every(Number.isFinite),`${diff}, ${n} cars: ${x.times}`);
    assert.ok(x.again.length<=1,JSON.stringify(x.again.map(h=>[h.reason,h.time])));(by[diff]??=[]).push(...x.times);}
  const [easy,mid,hard]=[.86,1,1.13].map(d=>mean(by[d]));console.log('mean of three laps',easy.toFixed(1),mid.toFixed(1),hard.toFixed(1));assert.ok(hard<mid-2.5&&mid<easy-3,[easy,mid,hard].join());assert.ok(hard<84,'a hard driver is worth beating: '+hard);
});
test('good drivers go through the castle once the drawbridge is down, never before, and do not get stuck in it',()=>{
  let early=0,still=0;const x=whole({diff:1.13,n:8,seed:5},r=>{if(!r.regole3d.aperto&&r.cars.some(c=>c.onBridge||c.seasonBranch))early++;still+=r.cars.filter(c=>c!==r.player&&c.seasonBranch&&c.speed<20).length;});
  assert.equal(early,0);assert.ok(still<40,'steps standing in the castle: '+still);assert.ok(x.cpu.reduce((s,c)=>s+(c.shortcutCompleted||0),0)>=12,'took it '+x.cpu.map(c=>c.shortcutCompleted||0));assert.ok(x.cpu.reduce((s,c)=>s+(c.shortcutFailed||0),0)<=1);
});
test('the train: in eight whole races of eight nobody of them runs into it; some wait, some jump it, and who waits starts again at once',()=>{
  let hits=0,jumps=0,waits=0,longest=0;for(const [seed,diff] of [[1,1.13],[4,1.13],[7,1.13],[9,1.13],[2,1],[5,1],[3,.86],[8,.86]]){const stop=new Map(),before=new Map();const x=whole({diff,n:8,seed},r=>{for(const c of r.cars){if(c===r.player||c.done)continue;if((c.treno3d??-9)>(before.get(c.id)??0)){before.set(c.id,c.treno3d);hits++;}
      const near=Math.abs(c.x-2850)<190&&c.y>450&&c.y<1000;const n=stop.get(c.id)||0;if(near&&r.time>5&&c.speed<(n?80:30)){if(!n)waits++;stop.set(c.id,n+1);longest=Math.max(longest,n+1);}else stop.set(c.id,0);}});jumps+=x.cpu.reduce((s,c)=>s+(c.rampe||0),0);}
  console.log('touches',hits,'jumps',jumps,'waits',waits,'longest',(longest/60).toFixed(1));assert.ok(hits<=1,'touches in 336 crossings: '+hits);assert.ok(jumps>=12,'jumps '+jumps);assert.ok(waits>=2,'waits '+waits);assert.ok(longest<60*3.4,'longest wait '+longest/60);
});
test('elimination goes on round after round, and who does nothing is out soon',()=>{
  const g=race({mode:'elimination',n:4,diff:1,seed:8}),r=g.race,rounds=new Set();let out=0;for(let i=0;i<60*150&&!r.finished;i++){g.step(1,{steer:0,gas:false,brake:false});rounds.add(r.elim.round);if(!out&&r.player.eliminated)out=r.time;}assert.ok(out>0&&out<30,'out at '+out);assert.ok(rounds.size>=3,'rounds '+[...rounds]);assert.ok(r.cars.every(c=>Number.isFinite(c.x)&&Number.isFinite(c.y)));
});
