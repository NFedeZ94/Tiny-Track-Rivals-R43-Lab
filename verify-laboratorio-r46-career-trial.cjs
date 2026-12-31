'use strict';
// Lab Finale in Career, the duel included, and in the time trial: the server replays the same race from the commands alone, records of the new scene stay on their own, and
// races already run on the old one are still replayed with the files they were run with.
const {test}=require('node:test'),assert=require('node:assert/strict'),Career=require('./race/r45-career-replay.cjs'),Trial=require('./race/r45-trial-replay.cjs'),Online=require('./cloud/server-foundation/r45-career-online.cjs');
const SCENE='palco-r46-laboratorio-v1',VERSION='r45-trial-r46-laboratorio-v1',track='lab-finale',view={w:926,h:428},plain=x=>JSON.parse(JSON.stringify(x));
// Drives like the CPU, takes both shortcuts, uses what it picks up, and keeps the commands the way the phone does: [steps, steer in eighths, brake, item].
function run(g,shortcut=true){const r=g.race(),D=g.page.TTRSeason.get(track).track,L=g.page.TTRPilota3D,T=[];let last=null;
  for(let i=0;i<60*700&&!r.finished;i++){const c=r.player,p=c.routeStableP??c.p;if(shortcut&&!c.seasonBranch)D.shortcuts.forEach((s,k)=>{if(g.page.TTRLaboratorio3D.vie[k].aperta(r)&&p>s.entry-.02&&p<s.entry+.016)c.seasonAim=s.id;});let u=r.countdown>0||r.intro3d>0?null:L.guida(c,r,{steer:0,gas:true});
    if(!u){const v=Math.max(60,Math.abs(c.speed)),m=D.point((p+(v*.28+26)/D.length)%1),a=Math.atan2(m.y-c.y,m.x-c.x)-c.a;u={steer:Math.atan2(Math.sin(a),Math.cos(a))*2.6};}
    const q=[1,Math.max(-8,Math.min(8,Math.round(u.steer*8))),u.pedal?1:0,c.item&&i%30===0?1:0];g.run([q]);if(last&&last[1]===q[1]&&last[2]===q[2]&&!last[3]&&!q[3]&&last[0]<600)last[0]++;else T.push(last=q.slice());}
  return T;}
test('Career mission of the lab and its duel: new scene, same missions, both shortcuts from lap 2; the server replays them to the same record and notices touched commands',()=>{
  for(const boss of [false,true]){const e=Career.event(11,boss),who=boss?'duel':'mission';assert.equal(e.trackId,track);assert.equal(Career.validCareerScene(SCENE,track),true);assert.equal(Career.NOW,SCENE);
    const config={...e,car:e.forcedCar||'scatto',view,grid:boss?0:4,scene:SCENE},g=Career.open({config,seed:7}),r=g.race();
    assert.equal(r.careerScene,SCENE);assert.equal(r.regole3d.versione,'R4');assert.equal(r.fixedCurbsV1,true);assert.equal(!!r.extraPilot,false);assert.ok(r.regole3d.ancora);assert.equal(r.regole3d.aperto,false);assert.equal(g.page.TTRLaboratorio3D.gelata(r),false);
    const trace=run(g);assert.equal(r.mode,boss?'elimination':'career',who);assert.ok(r.finished,who);const v=Career.verify({config,seed:7,trace});assert.equal(v.valid,true,who+' '+v.reason);assert.deepEqual(plain(v.record),plain(r.careerRecord));assert.equal(v.record.scene,SCENE);
    if(!boss){assert.equal(r.player.careerLabRack,2,'between the tubes on laps 2 and 3');assert.equal(r.player.careerLabGlass,2,'and over the ice');}
    const touched=trace.map(q=>q.slice());touched[touched.length>>1][1]=touched[touched.length>>1][1]===8?-8:8;const w=Career.verify({config,seed:7,trace:touched});assert.ok(!w.valid||JSON.stringify(w.record)!==JSON.stringify(v.record),who);}
});
test('the Career service goes on accepting the version of the terrace and the ones of before, each with its own files',()=>{
  const text=require('node:fs').readFileSync(require('node:path').join(__dirname,'cloud/server-foundation/r45-career-online.cjs'),'utf8');assert.equal(text.split('C.R44_CAREER_SCENE').length-1,2);assert.equal(text.split('C.R45_CAREER_SCENE').length-1,2);assert.equal(text.split('C.R46_CAREER_SCENE').length-1,2);assert.ok(Online);
  require('./site/js/08-career-core.js');const core=globalThis.TTRCareerCore;assert.equal(core.R46_CAREER_SCENE,SCENE);assert.equal(core.R45_CAREER_SCENE,'palco-r45-'+'terrazza-v1');assert.equal(core.R44_CAREER_SCENE,'palco-r44-'+'polish-v1');assert.equal(core.R41_CAREER_SCENE,'palco-r41-playroom-v1');assert.equal(core.R40_CAREER_SCENE,'palco-r40-duel-v1');assert.equal(core.R39_CAREER_SCENE,'palco-r39-roster-v1');
  for(const old of ['palco-r24-curb-spacing-v1','palco-r39-roster-v1','palco-r40-duel-v1','palco-r41-playroom-v1','palco-r43-laundry-v1','palco-r44-'+'polish-v1','palco-r45-'+'terrazza-v1']){assert.equal(Career.validCareerScene(old,track),true,old);const e=Career.event(11),g=Career.open({config:{...e,car:e.forcedCar||'scatto',view,grid:0,scene:old},seed:7});assert.ok(g,old);assert.ok(g.race().extraPilot,old+' runs on the old scene, with the old files');assert.equal(!!g.race().regole3d?.ancora,false);}
});
test('time trial of the lab: replayed to the same laps, with both shortcuts from lap 2; the ghost is valid and the version is for this circuit only',()=>{
  assert.equal(Trial.open('garage-grid','scatto',undefined,VERSION),null);const a=Trial.open(track,'scatto',view,VERSION),r=a.race(),trace=run(a),x=a.result();
  assert.ok(r.finished);assert.equal(r.player.shortcutCompleted,4,'not on lap 1');assert.equal(r.player.shortcutRespawns||0,0);assert.ok(x.total>95&&x.total<118,String(x.total));
  const b=Trial.open(track,'scatto',view,VERSION);b.run(trace);assert.deepEqual(plain(b.result().laps),plain(x.laps));assert.equal(a.page.TTRTrialSession.validateGhost(x.ghost,track,'scatto'),true);
});
test('records of the new scene are kept apart from those of the old one',()=>{
  const {page}=Trial.open(track,'scatto',undefined,VERSION),s=page.localStorage,m=page.TTRModeTrial,cars=[{id:'scatto',name:'Scatto'}],runs=rev=>{m.setTrack(track,true,true,rev);return m.get(cars).scatto.runs;};
  assert.equal(runs('r46-laboratorio-v1').length,0);s.setItem('ttr_r45c5_trial_records_v1_lab-finale-r24-curb-spacing-v1',JSON.stringify({scatto:{name:'Scatto',runs:[{total:64}],bestLap:20}}));assert.equal(runs('r24-curb-spacing-v1')[0].total,64);assert.equal(runs('r46-laboratorio-v1').length,0,'nothing crosses over');
});
test('races already run on the terrace and the laundry of before are replayed with their own files; their records stay where they are',()=>{
  const old=Career.R45,e=Career.event(10),g=Career.open({config:{...e,car:e.forcedCar||'scatto',view,grid:0,scene:old},seed:7});assert.ok(g);assert.equal(g.race().careerScene,old);assert.ok(g.race().regole3d.guscio);
  assert.ok(Trial.open('terrazza-veloce','scatto',view,'r45-trial-r45-'+'terrazza-v1'));assert.equal(Trial.open(track,'scatto',view,'r45-trial-r45-'+'terrazza-v1'),null);
});
