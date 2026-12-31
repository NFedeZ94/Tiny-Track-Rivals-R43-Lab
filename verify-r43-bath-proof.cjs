'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict'),Career=require('./race/r45-career-replay.cjs'),Trial=require('./race/r45-trial-replay.cjs'),Online=require('./cloud/server-foundation/r45-career-online.cjs');
const SCENE=Career.R44,VERSION='r45-trial-r44-polish-v1',track='bagno-sprint',view={w:926,h:428},plain=x=>JSON.parse(JSON.stringify(x));
function run(g,shortcut=true){const r=g.race(),D=g.page.TTRBathG41.track,L=g.page.TTRPilota3D,T=[];let last=null;
  for(let i=0;i<60*150&&!r.finished;i++){const c=r.player,p=c.routeStableP??c.p,go=shortcut&&r.regole3d.aperto&&!c.onBridge&&p>D.entry-.04&&p<D.entry+.03;let u=r.countdown>0||r.intro3d>0||go?null:L.guida(c,r,{steer:0,gas:true});
    if(!u){const v=Math.max(60,Math.abs(c.speed)),b=D.shortcutNearest(c),m=(c.onBridge||go&&p>D.entry-.02)&&b.t<.97?D.shortcutPoint(Math.min(1,Math.max(.12,b.t+.09))):D.point((p+(v*.28+26)/D.length)%1),a=Math.atan2(m.y-c.y,m.x-c.x)-c.a;u={steer:Math.atan2(Math.sin(a),Math.cos(a))*2.6};}
    const q=[1,Math.max(-8,Math.min(8,Math.round(u.steer*8))),u.pedal?1:0,0];g.run([q]);if(last&&last[1]===q[1]&&last[2]===q[2]&&last[0]<600)last[0]++;else T.push(last=q.slice());}
  return T;}

test('full R43 Bagno career proof agrees with replay and certified award; old mission thresholds unchanged',()=>{
 const e=Career.event(3),config={...e,car:e.forcedCar||'scatto',view,grid:4,scene:SCENE},seed=12345,g=Career.open({config,seed}),r=g.race();
 assert.equal(r.r43TrackFixesV1,true);const trace=run(g);assert.ok(r.finished);const v=Career.verify({config,seed,trace});assert.equal(v.valid,true,v.reason);assert.deepEqual(plain(v.record),plain(r.careerRecord));assert.equal(v.record.scene,SCENE);
 const medals=Object.fromEntries(Array.from({length:36},(_,i)=>[Math.floor(i/3)+':'+['race','challenge','mastery'][i%3],true])),state={version:3,medals,unlockOrder:2,legacyApex:false,finishes:0,podiums:0,wins:0,finalWon:false,pendingUnlocks:[]};
 const out=Online.award(state,config,v.record,true);assert.equal(out.accepted,true,JSON.stringify(out));console.log('R43 Bagno Career',r.time,r.careerRecord.place,r.careerRecord.respawns);
});
test('full R43 Bagno local trial retains valid deterministic three-lap ghost; old record namespace untouched',()=>{
 const a=Trial.open(track,'scatto',view,VERSION),r=a.race();assert.equal(r.r43TrackFixesV1,true);const trace=run(a),x=a.result();assert.ok(r.finished);assert.equal(x.laps.length,3);assert.equal(a.page.TTRTrialSession.validateGhost(x.ghost,track,'scatto'),true);
 const b=Trial.open(track,'scatto',view,VERSION);b.run(trace);assert.deepEqual(plain(b.result().laps),plain(x.laps));console.log('R43 Bagno trial',x.total,r.player.shortcutCompleted);
 const m=a.page.TTRModeTrial,cs=[{id:'scatto',name:'Scatto'}],s=a.page.localStorage;s.setItem('ttr_r45c5_trial_records_v1_bagno-sprint-r29-bagno-v1',JSON.stringify({scatto:{name:'Scatto',runs:[{total:71}],bestLap:22}}));m.setTrack(track,true,true,'r29-bagno-v1');assert.equal(m.get(cs).scatto.runs[0].total,71);m.setTrack(track,true,true,'r44-polish-v1');assert.ok(m.get(cs).scatto.runs.every(q=>q.total!==71));
});
