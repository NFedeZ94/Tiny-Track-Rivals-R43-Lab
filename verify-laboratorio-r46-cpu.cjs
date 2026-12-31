'use strict';
// The CPU in Lab Finale, in real races of the main page without a page: it finishes, it hardly ever starts again, it is quicker the harder it is set, it takes both
// shortcuts once they are open, queues at their entrances, and finds its way past what stands and what spins on the road.
const {test}=require('node:test'),assert=require('node:assert/strict'),{race}=require('./test-fixtures/laboratorio-r46.cjs');
// Whoever plays drives slowly and arrives last, so every CPU driver finishes its own race.
function whole(o,each=()=>{}){const g=race(o),r=g.race,me=r.player;for(let i=0;i<60*190&&!r.finished&&!r.cars.every(c=>c===me||c.done);i++){const u=g.drive();g.step(1,{steer:u.steer,gas:me.speed<200,brake:me.speed>225});each(r,g);}
  const cpu=r.cars.filter(c=>c!==me);return {r,g,cpu,times:cpu.map(c=>c.done?c.finishTime:Infinity),again:(r.recoveryHistory||[]).filter(h=>h.car!==me.id)};}
const mean=l=>l.reduce((a,b)=>a+b,0)/l.length;
test('three levels: everybody finishes, nobody starts again, and harder is quicker',()=>{
  const by={};for(const [diff,n,seed] of [[.86,4,12],[.86,8,31],[1,4,12],[1,8,31],[1.13,4,12],[1.13,8,31]]){const x=whole({diff,n,seed,car:seed%20});assert.ok(x.times.every(Number.isFinite),`${diff}, ${n} cars: ${x.times}`);
    assert.ok(x.again.length<=1,JSON.stringify(x.again.map(h=>[h.reason,h.time])));(by[diff]??=[]).push(...x.times);}
  const [easy,mid,hard]=[.86,1,1.13].map(d=>mean(by[d]));console.log('mean of three laps',easy.toFixed(1),mid.toFixed(1),hard.toFixed(1));assert.ok(hard<mid-3&&mid<easy-4,[easy,mid,hard].join());assert.ok(hard<115,'a hard driver is worth beating: '+hard);
});
test('good drivers take both shortcuts once they are open, never before, and do not get stuck in them',()=>{
  let early=0,still=0;const used={},x=whole({diff:1.13,n:8,seed:5},(r,g)=>{const M=g.page.TTRLaboratorio3D;for(const c of r.cars){if(c===r.player||!c.seasonBranch)continue;const id=c.seasonBranch.s.id,k=M.vie.findIndex(v=>v.B.id===id);if(!M.vie[k].aperta(r))early++;if(c.speed<20)still++;(used[id]??=new Set()).add(c.id+':'+c.lapsCompleted);}});
  assert.equal(early,0);assert.ok(still<40,'steps standing in a shortcut: '+still);for(const id of ['open-rack','inverted-glass-tray'])assert.ok(used[id]?.size>=9,`${id} taken ${used[id]?.size} times`);assert.ok(x.cpu.reduce((s,c)=>s+(c.shortcutFailed||0),0)<=1);
});
test('weight, stir bar and tubes: in six whole races of eight they are hardly ever touched and nobody stays against them; at the turntable they choose the side that carries them on, and at speed they cross the fluid',()=>{
  let touches=0,longest=0,on=0,back=0,hard=0,soft=0,passes=0,bar=0;for(const [seed,diff] of [[1,1.13],[4,1.13],[7,1.13],[2,1],[5,1],[3,.86]]){const stop=new Map(),last=new Map(),was=new Map();const x=whole({diff,n:8,seed},(r,g)=>{const M=g.page.TTRLaboratorio3D,Q=g.page.TTRCordoli3D['lab-finale'];for(const c of r.cars){if(c===r.player||c.done)continue;const t=c.tocco3d;if(t&&r.time-t.t<.02){if(r.time-(last.get(c.id)??-9)>.6)touches++;last.set(c.id,r.time);}
      const n=c.speed<25&&r.time>5?(stop.get(c.id)||0)+1:0;stop.set(c.id,n);longest=Math.max(longest,n);const p=was.get(c.id)||{};if(p.x<Q.fluido[0]&&c.x>=Q.fluido[0]&&Math.abs(c.y-Q.fluido[1])<150){passes++;if(M.fluido(c.x,c.y)>.15)c.speed<M.DURO?soft++:hard++;}
      const push=Math.hypot(c.x-Q.piatto[0],c.y-Q.piatto[1])<70?M.trascina(c.x,c.y):null;if(push&&!(r.time-p.k<3)){const f=push[0]*Math.cos(c.a)+push[1]*Math.sin(c.a);if(f>6)on++;else if(f<-6)back++;p.k=r.time;}was.set(c.id,{x:c.x,y:c.y,k:p.k});}});assert.ok(x.times.every(Number.isFinite));bar+=x.r.regole3d.conti.ancoretta||0;}
  console.log('touches',touches,'longest stop',(longest/60).toFixed(1),'fluid hard',hard,'soft',soft,'of',passes,'turntable forward',on,'back',back,'stir bar',bar);assert.ok(touches<passes*.25,`${touches} touches in ${passes} laps`);assert.ok(longest<60*2.5,'longest stop '+longest/60);assert.ok(soft<passes*.08,`${soft} of ${passes} sank`);assert.ok(on>back*6,`forward ${on}, back ${back}`);assert.ok(bar<passes*.12,`${bar} of ${passes} touch the stir bar`);
});
test('oil left in a shortcut by somebody else: good drivers see it and stay on the road; once it has dried they go in again',()=>{
  const g=race({n:6,diff:1.13,seed:9}),r=g.race,D=g.page.TTRSeason.get('lab-finale').track,q=D.shortcuts[0].at(.5);let early=0,late=0;const was=new Map();for(let i=0;i<60*150&&!r.finished;i++){const wet=r.time<75;if(wet&&r.regole3d.aperto&&!r.oils.some(o=>o.owner===-7))r.oils.push({x:q.x,y:q.y,r:31,t:9,owner:-7});if(!wet)for(const o of r.oils)if(o.owner===-7)o.t=0;g.step(1);
    for(const c of r.cars){if(c===r.player)continue;const now=c.seasonBranch?.s.id==='open-rack';if(now&&!was.get(c.id)){if(wet)early++;else late++;}was.set(c.id,now);}if(r.cars.filter(c=>c!==r.player).every(c=>c.done))break;}
  assert.equal(early,0,early+' drove into the oil');assert.ok(late>=3,late+' went in afterwards');
});
test('elimination goes on round after round, and who does nothing is out soon',()=>{
  const g=race({mode:'elimination',n:4,diff:1,seed:8}),r=g.race,rounds=new Set();let out=0;for(let i=0;i<60*150&&!r.finished;i++){g.step(1,{steer:0,gas:false,brake:false});rounds.add(r.elim.round);if(!out&&r.player.eliminated)out=r.time;}assert.ok(out>0&&out<30,'out at '+out);assert.ok(rounds.size>=3,'rounds '+[...rounds]);assert.ok(r.cars.every(c=>Number.isFinite(c.x)&&Number.isFinite(c.y)));
});
