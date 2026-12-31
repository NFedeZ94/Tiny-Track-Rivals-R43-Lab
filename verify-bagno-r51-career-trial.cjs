'use strict';
// The bathroom on two levels in Career and in the time trial: the server replays the same race from the commands alone, records of the new map stay on their own,
// and races already run on the map of before are still replayed with the files they were run with.
const {test}=require('node:test'),assert=require('node:assert/strict'),Career=require('./race/r45-career-replay.cjs'),Trial=require('./race/r45-trial-replay.cjs'),Online=require('./cloud/server-foundation/r45-career-online.cjs');
const SCENE='palco-r51-bagno-v1',BEFORE='palco-r46-laboratorio-v1',VERSION='r45-trial-r51-bagno-v1',track='bagno-sprint',view={w:926,h:428},plain=x=>JSON.parse(JSON.stringify(x));
// Drives like the CPU and keeps the commands the way the phone does: [steps, steer in eighths, brake, item].
function run(g,shortcut=true){const r=g.race(),D=g.page.TTRBathG41.track,L=g.page.TTRPilota3D,T=[];let last=null;
  for(let i=0;i<60*190&&!r.finished;i++){const c=r.player,p=c.routeStableP??c.p,go=shortcut&&r.regole3d.aperto&&!c.onBridge&&p>D.entry-.04&&p<D.entry+.03;let u=r.countdown>0||r.intro3d>0||go?null:L.guida(c,r,{steer:0,gas:true});
    if(!u){const v=Math.max(60,Math.abs(c.speed)),b=D.shortcutNearest(c),m=(c.onBridge||go&&p>D.entry-.02)&&b.t<.97?D.shortcutPoint(Math.min(1,Math.max(.12,b.t+.09))):D.point((p+(v*.28+26)/D.length)%1),a=Math.atan2(m.y-c.y,m.x-c.x)-c.a;u={steer:Math.atan2(Math.sin(a),Math.cos(a))*2.6};}
    const q=[1,Math.max(-8,Math.min(8,Math.round(u.steer*8))),u.pedal?1:0,0];g.run([q]);if(last&&last[1]===q[1]&&last[2]===q[2]&&last[0]<600)last[0]++;else T.push(last=q.slice());}
  return T;}
test('Career mission of the bathroom: new scene, same mission; the server replays it to the same record and notices touched commands',()=>{
  const e=Career.event(3);assert.equal(e.trackId,track);assert.equal(Career.validCareerScene(SCENE,track),true);assert.equal(Career.NOW,SCENE);assert.ok(Career.r39Ready());
  const config={...e,car:e.forcedCar||'scatto',view,grid:4,scene:SCENE},g=Career.open({config,seed:12345}),r=g.race();
  assert.equal(r.careerScene,SCENE);assert.equal(r.regole3d.versione,'R4');assert.equal(r.fixedCurbsV1,true);assert.equal(!!r.bathFoamPilot,false);assert.equal(g.page.TTRBathTrack,g.page.TTRBathG41.track);assert.equal(Math.round(g.page.TTRBathTrack.length),9865,'on two levels');
  const trace=run(g);assert.ok(r.finished);const v=Career.verify({config,seed:12345,trace});assert.equal(v.valid,true,v.reason);assert.deepEqual(plain(v.record),plain(r.careerRecord));assert.equal(v.record.scene,SCENE);
  const touched=trace.map(q=>q.slice());touched[touched.length>>1][1]=touched[touched.length>>1][1]===8?-8:8;const w=Career.verify({config,seed:12345,trace:touched});assert.ok(!w.valid||JSON.stringify(w.record)!==JSON.stringify(v.record));
});
test('the Career service accepts the new scene for every circuit, and a race left on the map of before is still judged on that map',()=>{
  const text=require('node:fs').readFileSync(require('node:path').join(__dirname,'cloud/server-foundation/r45-career-online.cjs'),'utf8');assert.equal(text.split('C.R51_CAREER_SCENE').length-1,2);assert.ok(Online);
  require('./site/js/08-career-core.js');const core=globalThis.TTRCareerCore;assert.equal(core.R51_CAREER_SCENE,SCENE);assert.equal(core.R46_CAREER_SCENE,BEFORE);
  const e=Career.event(3),config={...e,car:e.forcedCar||'scatto',view,grid:4,scene:BEFORE},g=Career.open({config,seed:12345}),r=g.race();assert.equal(Math.round(g.page.TTRBathTrack.length),7817,'the map of before, from its own files');assert.ok(r.regole3d.saponetta);
  const trace=run(g);assert.ok(r.finished);const v=Career.verify({config,seed:12345,trace});assert.equal(v.valid,true,v.reason);assert.equal(v.record.scene,BEFORE);
  // what the mission asks is the same; only the words follow the new room
  const now=core.quests({},SCENE).filter(q=>q.id.startsWith('3:')).map(q=>q.title).join(),then=core.quests({},BEFORE).filter(q=>q.id.startsWith('3:')).map(q=>q.title).join();assert.match(now,/schiuma della vasca/);assert.match(then,/schiuma del lavabo/);
  for(let i=0;i<12;i++)if(i!==3)assert.deepEqual(core.quests({},SCENE).filter(q=>q.id.startsWith(i+':')).map(q=>q.title),core.quests({},BEFORE).filter(q=>q.id.startsWith(i+':')).map(q=>q.title),'event '+i);
});
test('time trial of the bathroom: replayed to the same laps, with the foam from lap 2; the ghost is valid and the version is for this circuit only',()=>{
  for(const other of ['garage-grid','lab-finale'])assert.equal(Trial.open(other,'scatto',undefined,VERSION),null,other);const a=Trial.open(track,'scatto',view,VERSION),r=a.race(),trace=run(a),x=a.result();
  assert.ok(r.finished);assert.equal(r.player.shortcutCompleted,2,'not on lap 1');assert.equal(r.player.shortcutRespawns||0,0);assert.ok(x.total>80&&x.total<110,String(x.total));
  const b=Trial.open(track,'scatto',view,VERSION);b.run(trace);assert.deepEqual(plain(b.result().laps),plain(x.laps));assert.equal(a.page.TTRTrialSession.validateGhost(x.ghost,track,'scatto'),true);
});
test('records of the new map are kept apart from those of the old one',()=>{
  const {page}=Trial.open(track,'scatto',undefined,VERSION),s=page.localStorage,m=page.TTRModeTrial,cars=[{id:'scatto',name:'Scatto'}],before=new Set();
  m.setTrack(track,true,true);assert.equal(m.get(cars).scatto.runs.length,0);const key=k=>{for(let i=0;i<s.length;i++)before.add(s.key(i));return [...before].find(q=>q.includes(k));};
  s.setItem('ttr_r45c5_trial_records_v1_bagno-sprint-r44-polish-v1',JSON.stringify({scatto:{name:'Scatto',runs:[{total:71}],bestLap:22}}));m.setTrack(track,true,true,'r44-polish-v1');assert.equal(m.get(cars).scatto.runs[0].total,71,'the records of before are still there');
  m.setTrack(track,true,true,'r51-bagno-v1');assert.equal(m.get(cars).scatto.runs.length,0,'and the new road starts from zero');assert.equal(key('r51-bagno'),undefined);
});
