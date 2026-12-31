'use strict';
// The CPU on Laundry Slide, in real races of the main page without a page: it finishes, it does not start again, it is quicker the harder it is set, it goes over the
// ironing board once it is down, and it finds its way past what stands on the road, on either side of the lint roller.
const {test}=require('node:test'),assert=require('node:assert/strict'),{race}=require('./test-fixtures/laundry-r43.cjs');
// Whoever plays drives slowly and arrives last, so every CPU driver finishes its own race.
function whole(o,each=()=>{}){const g=race(o),r=g.race,me=r.player;for(let i=0;i<60*170&&!r.finished&&!r.cars.every(c=>c===me||c.done);i++){const u=g.drive();g.step(1,{steer:u.steer,gas:me.speed<200,brake:me.speed>225});each(r,g);}
  const cpu=r.cars.filter(c=>c!==me);return {r,cpu,times:cpu.map(c=>c.done?c.finishTime:Infinity),again:(r.recoveryHistory||[]).filter(h=>h.car!==me.id)};}
const mean=l=>l.reduce((a,b)=>a+b,0)/l.length;
test('three levels: everybody finishes, nobody starts again, and harder is quicker',()=>{
  const by={};for(const [diff,n,seed] of [[.86,4,12],[.86,8,31],[1,4,12],[1,8,31],[1.13,4,12],[1.13,8,31]]){const x=whole({diff,n,seed,car:seed%20});assert.ok(x.times.every(Number.isFinite),`${diff}, ${n} cars: ${x.times}`);
    assert.ok(x.again.length<=1,JSON.stringify(x.again.map(h=>[h.reason,h.time])));(by[diff]??=[]).push(...x.times);}
  const [easy,mid,hard]=[.86,1,1.13].map(d=>mean(by[d]));console.log('mean of three laps',easy.toFixed(1),mid.toFixed(1),hard.toFixed(1));assert.ok(hard<mid-2.5&&mid<easy-3,[easy,mid,hard].join());assert.ok(hard<107,'a hard driver is worth beating: '+hard);
});
test('good drivers go over the board once it is down, never before, and do not get stuck on it',()=>{
  let early=0,still=0;const x=whole({diff:1.13,n:8,seed:5},r=>{if(!r.regole3d.aperto&&r.cars.some(c=>c.onBridge||c.seasonBranch))early++;still+=r.cars.filter(c=>c!==r.player&&c.seasonBranch&&c.speed<20).length;});
  assert.equal(early,0);assert.ok(still<40,'steps standing on the board: '+still);assert.ok(x.cpu.reduce((s,c)=>s+(c.shortcutCompleted||0),0)>=12,'took it '+x.cpu.map(c=>c.shortcutCompleted||0));assert.ok(x.cpu.reduce((s,c)=>s+(c.shortcutFailed||0),0)<=1);
});
test('fixed things: in six whole races of eight they are hardly ever touched, nobody stays against them, and past the roller some go wide and some hop the handle',()=>{
  let touches=0,longest=0,wide=0,narrow=0,passes=0;for(const [seed,diff] of [[1,1.13],[4,1.13],[7,1.13],[2,1],[5,1],[3,.86]]){const stop=new Map(),last=new Map(),was=new Map();const x=whole({diff,n:8,seed},r=>{for(const c of r.cars){if(c===r.player||c.done)continue;const t=c.tocco3d;if(t&&r.time-t.t<.02){if(r.time-(last.get(c.id)??-9)>.6)touches++;last.set(c.id,r.time);}
      const n=c.speed<25&&r.time>5?(stop.get(c.id)||0)+1:0;stop.set(c.id,n);longest=Math.max(longest,n);const p=was.get(c.id);if(p<2104&&c.x>=2104&&c.y>1900&&c.y<2180){passes++;if(c.y<2012)narrow++;else wide++;}was.set(c.id,c.x);}});assert.ok(x.times.every(Number.isFinite));}
  console.log('touches',touches,'longest stop',(longest/60).toFixed(1),'wide',wide,'narrow',narrow);assert.ok(touches<passes*.2,`${touches} touches in ${passes} laps`);assert.ok(longest<60*2.5,'longest stop '+longest/60);assert.ok(wide>narrow&&narrow>=6,`wide ${wide}, narrow ${narrow}`);
});
test('elimination goes on round after round, and who does nothing is out soon',()=>{
  const g=race({mode:'elimination',n:4,diff:1,seed:8}),r=g.race,rounds=new Set();let out=0;for(let i=0;i<60*150&&!r.finished;i++){g.step(1,{steer:0,gas:false,brake:false});rounds.add(r.elim.round);if(!out&&r.player.eliminated)out=r.time;}assert.ok(out>0&&out<30,'out at '+out);assert.ok(rounds.size>=3,'rounds '+[...rounds]);assert.ok(r.cars.every(c=>Number.isFinite(c.x)&&Number.isFinite(c.y)));
});
