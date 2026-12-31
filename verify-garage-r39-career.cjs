'use strict';
// Career with the garage of R39 on the twelve maps, driven for real by Campanella and Cava Max (four circuits lend everybody the same starting car): the server replays the commands alone and reaches the same
// record. Older versions of the races do not know the two cars, today's does not know the two that left.
const {test}=require('node:test'),assert=require('node:assert/strict'),R=require('./race/r45-career-replay.cjs');
const plain=x=>JSON.parse(JSON.stringify(x)),view={w:926,h:428},scene=R.NOW; // today's version of the races
// Drives like the CPU where the circuit has its driver, elsewhere along the middle of the road, and keeps the commands the way the phone does.
function play(g,seconds=700){const r=g.race(),{page}=g,T=[],rules=page.TTRRegole3D,named={'bagno-sprint':'TTRBathTrack','sofa-loop':'TTRSofaTrack','market-rush':'TTRMarketTrack','garage-grid':'TTRGarageTrack','giardino-mini-gp':'TTRGardenTrack'}[r.trackId];
  const D=rules.pista?.(r.trackId,true)||page[named]||page.TTRSeason?.get?.(r.trackId)?.track||null,at=p=>D.point(((p%1)+1)%1);let last=null;
  for(let i=0;i<60*seconds&&!r.finished;i++){const c=r.player;let u=r.countdown>0||r.intro3d>0?null:page.TTRPilota3D.guida(c,r,{steer:0,gas:true});
    if(!u&&!D?.point)u={steer:0};
    if(!u){const v=Math.max(60,Math.abs(c.speed)),m=at((c.routeStableP??c.p)+(v*.36+38)/D.length),a=Math.atan2(m.y-c.y,m.x-c.x)-c.a,e=Math.atan2(Math.sin(a),Math.cos(a));u={steer:e*2.1,pedal:Math.abs(e)>1.1&&v>200};}
    const q=[1,Math.max(-8,Math.min(8,Math.round(u.steer*8))),u.pedal?1:0,c.item&&i%30===0?1:0];g.run([q]);if(last&&last[1]===q[1]&&last[2]===q[2]&&!last[3]&&!q[3]&&last[0]<600)last[0]++;else T.push(last=q.slice());}
  return T;}
const only=process.env.CAREER_ONLY?.split(',').map(Number);
for(let i=0;i<12;i++)if(!only||only.includes(i))test(`${R.event(i).trackId}: ${R.event(i).forcedCar||(i%2?'cava':'campanella')} runs the whole Career race and the server finds the same record`,()=>{
  const e=R.event(i),car=e.forcedCar||(i%2?'cava':'campanella'),config={...e,car,view,grid:i%e.racers,scene},g=R.open({config,seed:40+i});assert.ok(g,'opens');const r=g.race();assert.equal(r.careerScene,scene);assert.equal(r.player.profile.id,car);
  const others=r.cars.filter(c=>c!==r.player).map(c=>c.profile.id);assert.ok(!others.some(id=>['aero','roccia'].includes(id)),others.join());assert.equal(new Set(others).size,e.forcedCar?1:others.length,'four circuits have the same car for everybody');
  const trace=play(g);assert.ok(r.finished,'unfinished at '+r.time);const record=g.record();assert.equal(record.scene,scene);assert.equal(record.carId,car);
  const v=R.verify({config,seed:40+i,trace});assert.equal(v.valid,true,v.reason);assert.deepEqual(plain(v.record),plain(record));console.log(e.trackId,car,e.eventMode||'race','time',r.time.toFixed(1),'place',record.place,'of',record.racerCount,'again',record.respawns);
});
if(!only||only.includes(12))test('the final duel is still against Neon EV, and Cava Max can drive it',()=>{
  const e=R.event(11,true);assert.equal(e.boss,true);const config={...e,car:'cava',view,grid:0,scene},g=R.open({config,seed:77}),r=g.race();assert.equal(r.cars.map(c=>c.profile.id).join(),'cava,neon');
  const trace=play(g);assert.ok(r.finished);const v=R.verify({config,seed:77,trace});assert.equal(v.valid,true,v.reason);assert.deepEqual(plain(v.record),plain(g.record()));console.log('duel time',r.time.toFixed(1),'place',v.record.place);
});
test('versions keep to their own cars',()=>{
  const e=R.event(6),ask=(car,s)=>R.verify({config:{...e,car,view,grid:0,scene:s},seed:1,trace:[[1,0,0,0]]}).reason;
  for(const car of ['campanella','cava']){assert.equal(ask(car,scene),'unfinished');for(const old of ['palco-r35-career-parity-v1','palco-r33-market-v1'])assert.equal(ask(car,old),'invalid_config',old);}
  for(const car of ['campanella','cava','scatto'])for(const old of [R.R39,R.R40,R.R41,R.R42])assert.equal(ask(car,old),'unfinished','a race of R39, R40, R41 or R42 is still judged');for(const car of ['aero','roccia'])assert.equal(ask(car,R.R39),'invalid_config');
  for(const car of ['aero','roccia']){assert.equal(ask(car,scene),'invalid_config');assert.equal(ask(car,'palco-r35-career-parity-v1'),'unfinished');}
});
if(!only||only.includes(13))test('time trial: both cars finish their three laps alone, with a ghost that can be raced against',()=>{
  const {localRace}=require('./test-fixtures/bagno-r29.cjs');
  for(const [track,car] of [['sofa-loop',20],['market-rush',21]]){const g=localRace({track,mode:'trial',n:1,car,seed:3}),r=g.race,id=r.player.profile.id;assert.equal(r.cars.length,1);for(let i=0;i<60*200&&!r.finished;i++)g.step(1);assert.ok(r.finished,track);
    const x=plain(r.trialSession.result());assert.equal(x.laps.length,3);assert.ok(x.total>80&&x.total<115,`${track} ${id} ${x.total}`);assert.equal(g.page.TTRTrialSession.validateGhost(x.ghost,track,id),true);assert.equal(g.page.TTRTrialSession.validateGhost(x.ghost,track,'scatto'),false);}
});
