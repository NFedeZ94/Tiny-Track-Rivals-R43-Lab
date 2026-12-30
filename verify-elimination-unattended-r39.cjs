'use strict';
// Elimination, R39: when the last player is out, the CPU cars do not race each other for minutes while everybody waits. Fifteen seconds later (eight until R40,
// when the owner wanted one stretch of time for everything) who is ahead takes
// the point and the next round starts. As long as one player is in, nothing changes.
const {test}=require('node:test'),assert=require('node:assert/strict'),{race:local}=require('./test-fixtures/sofa-r34.cjs'),{localRace}=require('./test-fixtures/bagno-r29.cjs');
const still={steer:0,gas:false,brake:false};
function follow(g,seconds,input,each=()=>{}){const r=g.race,log=[];let out=null,round=r.elim.round,mark=0;const mine=()=>r.humanSlots?r.cars.filter(c=>r.humanSlots.includes(c.id)):[r.player];
  for(let i=0;i<60*seconds&&!r.finished;i++){const lead=[...r.cars].filter(c=>!c.eliminated).sort((a,b)=>(b.elimDistance||0)-(a.elimDistance||0))[0],before={...r.elim.points},alive=r.cars.filter(c=>!c.eliminated).length;g.step(1,input);each(r);
    if(out===null&&r.elim.state==='race'&&mine().every(c=>c.eliminated))out=r.time;
    if(r.elim.state==='celebration'&&mark!==r.elim.round){mark=r.elim.round;log.push({round:r.elim.round,winner:r.elim.winner,lead:lead?.id,wait:out===null?0:r.time-out,alive});}
    if(r.elim.round!==round){round=r.elim.round;out=null;}}
  return {r,log};}
test('the player is out: fifteen seconds later at most the leader has the point and the next round is on, on two different circuits',()=>{
  for(const [name,g] of [['sofa',local({mode:'elimination',n:4,diff:1,seed:8})],['bathroom',localRace({mode:'elimination',n:6,diff:1.13,seed:3})]]){
    const {r,log}=follow(g,110,still);assert.ok(log.length>=3,name+' rounds '+log.length);const points=r.elim.points.reduce((a,b)=>a+b,0);assert.equal(points,r.elim.roundsCompleted);assert.equal(r.elim.points[0],0);
    for(const o of log){assert.equal(o.winner,o.lead,`${name} round ${o.round}: the one ahead`);assert.ok(o.wait<=19,`${name} round ${o.round}: ${o.wait.toFixed(1)} s without a player`);}
    assert.ok(log.some(o=>o.alive>1),'and it really was needed at least once');}
});
test('one player of two still racing: the round goes on as always, however long; both out: it ends',()=>{
  const run=slots=>{const g=local({mode:'elimination',n:4,diff:1,seed:8});g.race.humanSlots=slots;let longest=0;const {log}=follow(g,70,still,r=>{const e=r.elim;if(e.state==='race'&&r.cars[0].eliminated&&r.cars.some(c=>slots.includes(c.id)&&!c.eliminated))assert.equal(e.unattended,0);longest=Math.max(longest,e.unattended||0);});return {log,longest};};
  const alone=run([0]);assert.ok(alone.log.length>=2);assert.ok(alone.longest>=14.9);
  const more=run([0,1,2,3]);assert.equal(more.longest,0,'everybody is a player: never');assert.ok(more.log.length<=alone.log.length);
});
test('online the server knows who is a player, also while the CPU drives for who lost the connection',()=>{
  const make=require('./race/r45-bagno-r11-online-lab.cjs').makeFactory(),config={track:'sofa-loop',r18Private:true,balanceV1:true,elimination:true,r18ElimLab:true,elimCamera50V1:true,capacity:4,seed:2931,cpuDifficulty:'hard',members:[{slot:1,car:20},{slot:3,car:21}],gridSlots:[0,1,2,3],cpuCars:[0,null,3,null]};
  const waits=(suspend,seconds)=>{const m=make(config);m.step(60);m.loaded();for(const s of suspend)m.suspend(s);let last=m.state(),t0=null,worst=0,rounds=0,kept=0;for(let i=0;i<60*seconds&&!last.finished;i+=15){m.step(15);const s=m.state(),e=s.elimination,players=[1,3].filter(k=>e.active.includes(k));
      if(e.round!==last.elimination.round){rounds++;t0=null;}if(!players.length&&e.active.length>1){t0??=s.time;worst=Math.max(worst,s.time-t0);}else if(players.length)kept=Math.max(kept,e.active.length);last=s;}return {worst,rounds,kept,points:last.elimination.points.reduce((a,b)=>a+b,0)};};
  const idle=waits([],100);assert.ok(idle.points>=3,'points '+idle.points);assert.ok(idle.worst>11&&idle.worst<=19,'waited '+idle.worst);
  const text=require('node:fs').readFileSync(require('node:path').join(__dirname,'race/r45-bagno-r11-online-lab.cjs'),'utf8');assert.match(text,/race\.humanSlots=config\.members\.map\(m=>m\.slot\);/);
  const cpu=waits([1,3],60);assert.ok(cpu.kept>=2);assert.ok(cpu.worst<=19,'waited '+cpu.worst);
});
