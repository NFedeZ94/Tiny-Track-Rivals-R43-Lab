'use strict';
// Sofa Loop in Career and in the time trial: the server replays the same race from the commands alone, records of the new scene stay on their own, and
// races already run on the old one are still replayed with the files they were run with.
const {test}=require('node:test'),assert=require('node:assert/strict'),Career=require('./race/r45-career-replay.cjs'),Trial=require('./race/r45-trial-replay.cjs'),Online=require('./cloud/server-foundation/r45-career-online.cjs');
const SCENE='palco-r34-sofa-v1',VERSION='r45-trial-r34-sofa-v1',track='sofa-loop',view={w:926,h:428},plain=x=>JSON.parse(JSON.stringify(x));
// Drives like the CPU, uses what it picks up, and keeps the commands the way the phone does: [steps, steer in eighths, brake, item].
function run(g,shortcut=true){const r=g.race(),D=g.page.TTRSofaTrack,L=g.page.TTRPilota3D,T=[];let last=null;
  for(let i=0;i<60*400&&!r.finished;i++){const c=r.player,p=c.routeStableP??c.p,go=shortcut&&r.regole3d.aperto&&(!!c.sofaBranch||p>D.entry-.028&&p<D.entry+.024);c.sofaTry=go;let u=r.countdown>0||r.intro3d>0?null:L.guida(c,r,{steer:0,gas:true});
    if(!u){const v=Math.max(60,Math.abs(c.speed)),b=D.shortcutNearest(c),m=go&&p>D.entry-.02&&b.t<.97?D.shortcutPoint(Math.min(1,Math.max(.12,b.t+.09))):D.point((p+(v*.28+26)/D.length)%1),a=Math.atan2(m.y-c.y,m.x-c.x)-c.a;u={steer:Math.atan2(Math.sin(a),Math.cos(a))*2.6};}
    const q=[1,Math.max(-8,Math.min(8,Math.round(u.steer*8))),u.pedal?1:0,c.item&&i%30===0?1:0];g.run([q]);if(last&&last[1]===q[1]&&last[2]===q[2]&&!last[3]&&!q[3]&&last[0]<600)last[0]++;else T.push(last=q.slice());}
  return T;}
test('Career mission of the sofa: new scene, same mission; the server replays it to the same record and notices touched commands',()=>{
  const e=Career.event(7);assert.equal(e.trackId,track);assert.equal(Career.validCareerScene(SCENE,track),true);for(const other of ['garage-grid','colazione-turbo','market-rush'])assert.equal(Career.validCareerScene(SCENE,other),false,other);
  const config={...e,car:e.forcedCar||'scatto',view,grid:4,scene:SCENE},g=Career.open({config,seed:7}),r=g.race();
  assert.equal(r.careerScene,SCENE);assert.equal(r.regole3d.versione,'R4');assert.equal(r.fixedCurbsV1,true);assert.equal(!!r.extraPilot,false);assert.equal(r.sofaR19V1,true,'as high above the magazines as in a normal race');
  const trace=run(g);assert.ok(r.finished);const v=Career.verify({config,seed:7,trace});assert.equal(v.valid,true,v.reason);assert.deepEqual(plain(v.record),plain(r.careerRecord));assert.equal(v.record.scene,SCENE);
  const touched=trace.map(q=>q.slice());touched[touched.length>>1][1]=touched[touched.length>>1][1]===8?-8:8;const w=Career.verify({config,seed:7,trace:touched});assert.ok(!w.valid||JSON.stringify(w.record)!==JSON.stringify(v.record));
});
test('the Career service accepts the new scene for the sofa and goes on accepting the ones of before',()=>{
  const text=require('node:fs').readFileSync(require('node:path').join(__dirname,'cloud/server-foundation/r45-career-online.cjs'),'utf8');assert.equal(text.split('C.R34_SOFA_SCENE').length-1,2);assert.ok(Online);
  require('./site/js/08-career-core.js');const core=globalThis.TTRCareerCore;assert.equal(core.R34_SOFA_SCENE,SCENE);assert.equal(core.R33_MARKET_SCENE,'palco-r33-market-v1');
  for(const old of ['palco-r19-gate-v1','palco-r24-curb-spacing-v1'])if(Career.validCareerScene(old,track)){const e=Career.event(7),g=Career.open({config:{...e,car:e.forcedCar||'scatto',view,grid:0,scene:old},seed:7});assert.ok(g,old);assert.ok(g.race().extraPilot,old+' runs on the old scene, with the old files');assert.equal(!!g.race().regole3d?.coda,false);}
});
test('time trial of the sofa: replayed to the same laps, with the remote from lap 2; the ghost is valid and the version is for this circuit only',()=>{
  assert.equal(Trial.open('garage-grid','scatto',undefined,VERSION),null);const a=Trial.open(track,'scatto',view,VERSION),r=a.race(),trace=run(a),x=a.result();
  assert.ok(r.finished);assert.equal(r.sofaR19V1,true);assert.equal(r.player.shortcutCompleted,2,'not on lap 1');assert.equal(r.player.shortcutRespawns||0,0);assert.ok(x.total>75&&x.total<105,String(x.total));
  const b=Trial.open(track,'scatto',view,VERSION);b.run(trace);assert.deepEqual(plain(b.result().laps),plain(x.laps));assert.equal(a.page.TTRTrialSession.validateGhost(x.ghost,track,'scatto'),true);
});
test('records of the new scene are kept apart from those of the old one',()=>{
  const {page}=Trial.open(track,'scatto',undefined,VERSION),s=page.localStorage,m=page.TTRModeTrial,cars=[{id:'scatto',name:'Scatto'}],runs=rev=>{m.setTrack(track,true,true,rev);return m.get(cars).scatto.runs;};
  assert.equal(runs('r34-sofa-v1').length,0);s.setItem('ttr_r45c5_trial_records_v1_sofa-loop-r34-sofa-v1',JSON.stringify({scatto:{name:'Scatto',runs:[{total:71}],bestLap:22}}));
  s.setItem('ttr_r45c5_trial_records_v1_sofa-loop-r24-curb-spacing-v1',JSON.stringify({scatto:{name:'Scatto',runs:[{total:64}],bestLap:20}}));
  assert.equal(runs('r34-sofa-v1')[0].total,71);assert.equal(runs('r24-curb-spacing-v1')[0].total,64);assert.equal(runs('r34-sofa-v1').length,1,'nothing crosses over');
});
