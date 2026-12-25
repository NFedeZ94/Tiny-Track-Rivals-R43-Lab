'use strict';
// Place this file under race/ and run node race/verify-desk-career.cjs (Node 22).
// Input-only automated driver used exclusively in this isolated regression test.
const A=require('node:assert/strict');
const R=require('./r45-career-replay.cjs');
const Online=require('../cloud/server-foundation/r45-career-online.cjs');
const config={...R.event(2),car:'scatto',view:{w:932,h:430},grid:0,scene:'palco-r4'};
const seed=123;
const game=R.open({config,seed});
const race=game.race(),player=race.player,D=game.page.TTRDeskS31.track,K=game.page.TTRCore;
A.equal(race.scene3d,'palco-r4'); A.equal(race.regole3d.aperto,true);
const [x0,x1,y]=game.page.TTRCordoli3D['desk-drift'].righello;
for(let i=0;i<22000&&!race.finished;i++){
  const f=player.routeStableP??player.p;
  const look=Math.max(30,Math.min(85,30+Math.abs(player.speed)*.23))/D.length;
  let target=D.point(f+look);
  if((f>D.entry-.023&&f<D.entry+.015)||player.onBridge)target={x:player.onBridge?Math.max(x0-80,player.x-70):x1-90,y};
  const delta=K.angleDiff(Math.atan2(target.y-player.y,target.x-player.x),player.a);
  const steer=Math.round(Math.max(-8,Math.min(8,delta*25)));
  game.run([[1,steer,0,0]]);
}
A.ok(race.finished,'input-only Desk Career did not finish');
const record=game.record();
A.equal(record.laps,3);A.equal(record.place,1);A.equal(record.respawns,0);A.equal(record.failed,0);A.equal(record.deskObstacleHits,0);
A.deepEqual(record.lapRows.map(x=>x.shortcuts),[1,1,1]);
const verified=R.verify({config,seed,trace:game.runs()});
A.ok(verified.valid);A.deepEqual(verified.record,record);
const fresh=game.page.TTRCareerCore.fresh();
const actual=Online.award(fresh,config,verified.record);
A.ok(actual.accepted);A.ok(actual.newMedals.includes('2:race'));A.ok(actual.newMedals.includes('2:challenge'));
A.equal(actual.newMedals.includes('2:mastery'),record.environmentContacts===0);
// Unit-level clean/dirty fixtures: not an assertion that the full automated run is clean.
const clean={...record,environmentContacts:0};
A.deepEqual(Online.award(fresh,config,clean).newMedals,['2:race','2:challenge','2:mastery']);
A.deepEqual(Online.award(fresh,config,{...clean,deskObstacleHits:1}).newMedals,['2:race']);
const legacy={...config};delete legacy.scene;
A.equal(Online.award(fresh,legacy,clean).accepted,false);
const oldRecord={...clean,clipHits:1};delete oldRecord.scene;delete oldRecord.deskObstacleHits;
A.deepEqual(Online.award(fresh,legacy,oldRecord).newMedals,['2:race']);
A.deepEqual(Online.award(fresh,legacy,{...oldRecord,clipHits:0}).newMedals,['2:race','2:challenge','2:mastery']);
// Old and new traces are not interchangeable. An unfinished old trace remains rejected.
A.deepEqual(R.verify({config:legacy,seed,trace:[[420,0,0,0]]}),{valid:false,reason:'unfinished',ticks:420});
console.log(JSON.stringify({passed:true,ticks:verified.ticks,seconds:race.time,record,medals:actual.newMedals},null,2));
