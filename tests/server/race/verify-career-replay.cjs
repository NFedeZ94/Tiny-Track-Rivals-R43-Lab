'use strict';
// CARRIERA ONLINE R1: the server replays the Career race of the phone with the very files it sends to the phone.
// These tests run inside the assembled runtime (scripts/test-server.cjs), next to the race server.
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path');
const Replay=require('./r45-career-replay.cjs');
const {verify:worker}=require('./r45-career-proof-worker.cjs');
const VIEW={w:852,h:393},ROADS={'colazione-turbo':'TTRCore','box-di-biliardo':'TTRBoxTrack','garage-grid':'TTRGarageTrack'};

// A thumb that follows the centre line, in eighths of full lock, and uses what it picks up.
function drive(game,wobble=0){
  const K=game.page.TTRCore,road=game.race().trackId==='lab-finale'?game.page.TTRSeasonTracks?.get?.('lab-finale').track:game.page[ROADS[game.race().trackId]];
  const at=p=>(road.point||road.trackPoint)(((p%1)+1)%1);let steps=0;
  while(!game.race().finished&&steps<30000){
    const c=game.race().player,q=at((c.p||0)+.018),e=K.angleDiff(Math.atan2(q.y-c.y,q.x-c.x),c.a)+wobble*Math.sin(steps*.05);
    const steer=Math.max(-8,Math.min(8,Math.round(e*20)))||0;
    game.run([[1,steer,0,Number(steps%240===239&&!!c.item)]]);steps++;}
  return {runs:JSON.parse(JSON.stringify(game.runs())),record:game.record(),state:game.state()};
}
const config=(index,car,boss=false)=>({...Replay.event(index,boss),car,view:VIEW,grid:3});
const race=config(0,'scatto'),elimination=config(1,'turbovan');
let kept=null;const keep=()=>kept??=drive(Replay.open({config:race,seed:20261223}));

test('a Career race of three laps is replayed to the last digit',()=>{
  const phone=keep();assert.equal(phone.record.finished,true);assert.equal(phone.record.laps,3);assert.equal(phone.record.careerVersion,2);
  assert.ok(phone.runs.some(r=>r[1]&&Math.abs(r[1])<8),'partial steering is kept as it was');
  const again=Replay.open({config:race,seed:20261223});again.run(phone.runs);
  assert.deepEqual(again.state(),phone.state);assert.deepEqual(again.record(),phone.record);
  const out=worker(null,{config:race,seed:20261223,trace:phone.runs});
  assert.equal(out.valid,true);assert.deepEqual(out.record,phone.record);assert.equal(out.ticks,phone.runs.reduce((n,r)=>n+r[0],0));
});

test('an elimination is judged on the screen of the phone, not on that of the server',()=>{
  const phone=drive(Replay.open({config:elimination,seed:7}));
  assert.equal(phone.record.eventMode,'elimination');assert.equal(Math.max(...phone.record.scores),3);
  assert.equal(Replay.verify({config:elimination,seed:7,trace:phone.runs}).valid,true);
  const other=Replay.verify({config:{...elimination,view:{w:1400,h:560}},seed:7,trace:phone.runs});
  assert.notDeepEqual(other.record,phone.record,'a wider screen is another race');
});

test('when the last cars are all under the billiard table, the camera travels to the exit pocket with them',()=>{
  const game=Replay.open({config:elimination,seed:7}),{entryPocket:entry,exitPocket:exit}=game.page.TTRBoxTrack;game.run([[400,0,0,0]]);
  const race=game.race(),duel=race.cars.slice(0,2);for(const c of race.cars.slice(2))c.eliminated=true;
  for(const c of duel)Object.assign(c,{x:entry.x,y:entry.y,boxEntryPose:null,boxTransit:2.6,boxEntryOrder:c.id+1});
  let steps=0;while(duel[0].boxTransit>.8&&steps++<600)game.run([[1,0,0,0]]);
  assert.ok(steps<600&&duel.every(c=>c.boxTransit>0),'still under the table');
  assert.ok(race.proof.camera.x-exit.x<VIEW.w,`the picture is already at the exit when they come out: ${Math.round(race.proof.camera.x)}`);
  game.run([[120,0,0,0]]);assert.ok(duel.every(c=>!c.eliminated),'nobody is out for having used the pocket');
});

test('a browser that rounds differently still races the same race',()=>{
  const phone=keep(),odd=Replay.open({config:race,seed:20261223,before:`for(const k of ['sin','cos','tan','atan','atan2','asin','acos','exp','log','pow',
    'hypot']){const own=Math[k];Math[k]=(...a)=>own(...a)*(1+2**-52);}`});
  odd.run(phone.runs);assert.deepEqual(odd.state(),phone.state);assert.deepEqual(odd.record(),phone.record);
});

test('a proof is worth something only for its own race',()=>{
  const {runs}=keep(),bad=(change,trace=runs)=>Replay.verify({config:{...race,...change},seed:20261223,trace});
  assert.equal(Replay.verify({config:race,seed:20261224,trace:runs}).valid,false,'another start');
  assert.equal(bad({car:'tuono'}).valid,false,'another car');
  assert.equal(bad({grid:9}).valid,false,'other opponents');
  assert.deepEqual(bad({},runs.slice(0,-1)).reason,'unfinished');
  assert.deepEqual(bad({},[...runs,[30,0,0,0]]).reason,'trailing_input');
});

test('made-up commands never reach the engine',()=>{
  const ok=[[10,3,0,0],[1,-8,1,1]];assert.equal(Replay.validRuns(ok),true);
  for(const t of [null,[],[[0,0,0,0]],[[601,0,0,0]],[[1,9,0,0]],[[1,.5,0,0]],[[1,0,2,0]],[[2,0,0,1]],[[1,0,0]],[['1',0,0,0]],
    Array(91).fill([600,0,0,0]),Array(20001).fill([1,0,0,0])])assert.equal(Replay.validRuns(t),false,JSON.stringify(t)?.slice(0,40));
  assert.equal(Replay.validView(VIEW),true);
  for(const v of [null,{},{w:852},{w:200,h:393},{w:9000,h:393},{w:852.5,h:393},{w:393,h:852}])assert.equal(Replay.validView(v),false,JSON.stringify(v));
  assert.equal(Replay.verify({config:{...race,car:'none'},seed:1,trace:ok}).valid,false);
  for(const wrong of [{racers:2},{grid:20},{grid:-1},{grid:undefined}])
    assert.equal(Replay.verify({config:{...race,...wrong},seed:1,trace:ok}).reason,'invalid_config',JSON.stringify(wrong));
});

test('the copy without a page has the camera of the page',()=>{
  const html=fs.readFileSync(path.join(__dirname,'../site/index.html'),'utf8');assert.ok(html.includes(Replay.CAMERA));
});
