'use strict';
// Terrazza Veloce in Career and in the time trial: the server replays the same race from the commands alone, records of the new scene stay on their own, and
// races already run on the old one are still replayed with the files they were run with.
const {test}=require('node:test'),assert=require('node:assert/strict'),Career=require('./race/r45-career-replay.cjs'),Trial=require('./race/r45-trial-replay.cjs'),Online=require('./cloud/server-foundation/r45-career-online.cjs');
const SCENE='palco-r45-terrazza-v1',VERSION='r45-trial-r45-terrazza-v1',track='terrazza-veloce',view={w:926,h:428},plain=x=>JSON.parse(JSON.stringify(x));
// Drives like the CPU, cuts through the alley, uses what it picks up, and keeps the commands the way the phone does: [steps, steer in eighths, brake, item].
function run(g,shortcut=true){const r=g.race(),D=g.page.TTRSeason.get(track).track,L=g.page.TTRPilota3D,T=[];let last=null;
  for(let i=0;i<60*700&&!r.finished;i++){const c=r.player,p=c.routeStableP??c.p;if(shortcut&&r.regole3d.aperto&&!c.seasonBranch&&p>D.entry-.03&&p<D.entry+.016)c.seasonAim=D.shortcuts[0].id;let u=r.countdown>0||r.intro3d>0?null:L.guida(c,r,{steer:0,gas:true});
    if(!u){const v=Math.max(60,Math.abs(c.speed)),m=D.point((p+(v*.28+26)/D.length)%1),a=Math.atan2(m.y-c.y,m.x-c.x)-c.a;u={steer:Math.atan2(Math.sin(a),Math.cos(a))*2.6};}
    const q=[1,Math.max(-8,Math.min(8,Math.round(u.steer*8))),u.pedal?1:0,c.item&&i%30===0?1:0];g.run([q]);if(last&&last[1]===q[1]&&last[2]===q[2]&&!last[3]&&!q[3]&&last[0]<600)last[0]++;else T.push(last=q.slice());}
  return T;}
test('Career mission of the terrace: new scene, same mission; the server replays it to the same record and notices touched commands',()=>{
  const e=Career.event(10);assert.equal(e.trackId,track);assert.equal(Career.validCareerScene(SCENE,track),true);assert.equal(Career.NOW,SCENE);
  const config={...e,car:e.forcedCar||'scatto',view,grid:4,scene:SCENE},g=Career.open({config,seed:7}),r=g.race();
  assert.equal(r.careerScene,SCENE);assert.equal(r.regole3d.versione,'R4');assert.equal(r.fixedCurbsV1,true);assert.equal(!!r.extraPilot,false);assert.ok(r.regole3d.guscio);
  const trace=run(g);assert.equal(r.mode,'elimination');assert.ok(r.finished);const v=Career.verify({config,seed:7,trace});assert.equal(v.valid,true,v.reason);assert.deepEqual(plain(v.record),plain(r.careerRecord));assert.equal(v.record.scene,SCENE);
  const touched=trace.map(q=>q.slice());touched[touched.length>>1][1]=touched[touched.length>>1][1]===8?-8:8;const w=Career.verify({config,seed:7,trace:touched});assert.ok(!w.valid||JSON.stringify(w.record)!==JSON.stringify(v.record));
});
test('the Career service accepts the version of today and goes on accepting the ones of before, each with its own files',()=>{
  const text=require('node:fs').readFileSync(require('node:path').join(__dirname,'cloud/server-foundation/r45-career-online.cjs'),'utf8');assert.equal(text.split('C.R44_CAREER_SCENE').length-1,2);assert.equal(text.split('C.R45_CAREER_SCENE').length-1,2);assert.ok(Online);
  require('./site/js/08-career-core.js');const core=globalThis.TTRCareerCore;assert.equal(core.R45_CAREER_SCENE,SCENE);assert.equal(core.R44_CAREER_SCENE,'palco-r44-'+'polish-v1');assert.equal(core.R41_CAREER_SCENE,'palco-r41-playroom-v1');assert.equal(core.R40_CAREER_SCENE,'palco-r40-duel-v1');assert.equal(core.R39_CAREER_SCENE,'palco-r39-roster-v1');
  for(const old of ['palco-r24-curb-spacing-v1','palco-r39-roster-v1','palco-r40-duel-v1','palco-r41-playroom-v1','palco-r43-laundry-v1','palco-r44-'+'polish-v1']){assert.equal(Career.validCareerScene(old,track),true,old);const e=Career.event(10),g=Career.open({config:{...e,car:e.forcedCar||'scatto',view,grid:0,scene:old},seed:7});assert.ok(g,old);assert.ok(g.race().extraPilot,old+' runs on the old scene, with the old files');assert.equal(!!g.race().regole3d?.guscio,false);}
});
test('time trial of the terrace: replayed to the same laps, with the alley from lap 2; the ghost is valid and the version is for this circuit only',()=>{
  assert.equal(Trial.open('garage-grid','scatto',undefined,VERSION),null);const a=Trial.open(track,'scatto',view,VERSION),r=a.race(),trace=run(a),x=a.result();
  assert.ok(r.finished);assert.equal(r.player.shortcutCompleted,2,'not on lap 1');assert.equal(r.player.shortcutRespawns||0,0);assert.ok(x.total>80&&x.total<96,String(x.total));
  const b=Trial.open(track,'scatto',view,VERSION);b.run(trace);assert.deepEqual(plain(b.result().laps),plain(x.laps));assert.equal(a.page.TTRTrialSession.validateGhost(x.ghost,track,'scatto'),true);
});
test('records of the new scene are kept apart from those of the old one',()=>{
  const {page}=Trial.open(track,'scatto',undefined,VERSION),s=page.localStorage,m=page.TTRModeTrial,cars=[{id:'scatto',name:'Scatto'}],runs=rev=>{m.setTrack(track,true,true,rev);return m.get(cars).scatto.runs;};
  assert.equal(runs('r45-terrazza-v1').length,0);s.setItem('ttr_r45c5_trial_records_v1_terrazza-veloce-r24-curb-spacing-v1',JSON.stringify({scatto:{name:'Scatto',runs:[{total:64}],bestLap:20}}));assert.equal(runs('r24-curb-spacing-v1')[0].total,64);assert.equal(runs('r45-terrazza-v1').length,0,'nothing crosses over');
});
test('races already run on the laundry, the bathroom and the garden of before are replayed with their own files; their records stay where they are',()=>{
  const old=Career.R44,e=Career.event(9),g=Career.open({config:{...e,car:e.forcedCar||'scatto',view,grid:0,scene:old},seed:7});assert.ok(g);assert.equal(g.race().careerScene,old);assert.ok(g.race().regole3d.lavatrice);
  assert.ok(Trial.open('laundry-slide','scatto',view,'r45-trial-r44-'+'polish-v1'));assert.equal(Trial.open(track,'scatto',view,'r45-trial-r44-'+'polish-v1'),null);
});
