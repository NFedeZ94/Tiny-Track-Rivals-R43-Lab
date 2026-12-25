'use strict';
// Deterministic legal commands, same UI input recorder and actual scene replay.
// Run explicitly: node --test race/verify-trial-3d.cjs (Node 22).
const {test}=require('node:test');
const assert=require('node:assert/strict');
const {randomUUID}=require('node:crypto');
const R=require('./r45-trial-replay.cjs'),V=require('./r45-trial-verifier.cjs');
const tracks=['colazione-turbo','box-di-biliardo','desk-drift'];
function drive(track){
 const game=R.open(track,'scatto'),trace=[];
 for(let i=0;i<36000&&!game.race().finished;i++){
  const race=game.race(),c=race.player,K=game.page.TTRCore;
  let steer=0,brake=0;
  if(race.countdown<=0){
   const ai=game.page.TTRPilota3D.guida(c,race,{steer:0,gas:true});
   if(ai){steer=Math.round(ai.steer*8);brake=Number(!!ai.brake);}
   else{const ahead=K.trackPoint((c.p+.012)%1);steer=Math.round(Math.max(-1,Math.min(1,K.angleDiff(Math.atan2(ahead.y-c.y,ahead.x-c.x),c.a)*2))*8);}
  }
  game.run([[1,steer,brake,0]]);
  const last=trace.at(-1);if(last&&last[1]===steer&&last[2]===brake&&last[0]<600)last[0]++;else trace.push([1,steer,brake,0]);
 }
 assert.equal(game.race().scene3d,'palco-r4');
 const result=game.result();assert.equal(result?.laps.length,3);assert.ok(result.ghost?.frames.length);
 return {trace,result};
}
test('3D proof uses actual scene and separates leaderboard, ghost and event namespaces',async()=>{
 const {open}=require('../cloud/server-foundation/progression.cjs');
 const db=open(':memory:',{trialEnabled:true,licenseBudget:()=>true});
 try {
  const {session}=db.register('TrialLab',{});assert.equal(db.trialPage(tracks[0],null).version,V.VERSION);
  for(const track of tracks){
   const {trace,result}=drive(track);const input={id:randomUUID(),track,car:'scatto',version:V.PALCO,trace};
   assert.equal(db.proofs.submitTrial(session,input).status,'pending');
   assert.throws(()=>db.proofs.submitTrial(session,{...input,id:randomUUID(),event:'legacy-event'}));
   assert.throws(()=>db.proofs.submitTrial(session,{...input,id:randomUUID(),version:V.VERSION})); // eighth-steer not legacy input
   assert.equal(await db.proofs.pump(),true);
   const answer=db.proofs.status(session,{id:input.id});assert.equal(answer.status,'verified',JSON.stringify(answer.result));
   assert.equal(answer.result.ms,Math.round(result.total*1000));
   assert.equal(db.trialPage(track,'scatto',0,5,V.PALCO).rows[0].ms,answer.result.ms);
   assert.equal(db.trialPage(track,'scatto',0,5,V.VERSION).rows.length,0);
   assert.equal(db.ghostBoard(track,'scatto',V.PALCO).length,1);
   console.log(track,answer.result.ms,trace.length);
   const other=R.open(track,'scatto',{w:1280,h:720});assert.equal(other.run(trace).over,false);assert.equal(other.result().total,result.total);
  }
  assert.throws(()=>db.trialPage('bagno-sprint',null,0,5,V.PALCO));
  assert.equal(V.verify({track:tracks[0],car:'scatto',version:V.PALCO,trace:[[200,0,0,0]],event:'legacy'}).valid,false);
  assert.equal(V.verify({track:tracks[0],car:'scatto',version:V.PALCO,trace:[[200,0,0,0]]}).reason,'unfinished');
  assert.equal(V.verify({track:tracks[0],car:'scatto',version:V.VERSION,trace:[[120,0,0,0]]}).reason,'unfinished');
 } finally {await db.close();}
 const disabled=open(':memory:',{trialEnabled:false});
 try {const {session}=disabled.register('TrialOff',{});assert.equal(disabled.trialPage(tracks[0],null,0,5,V.PALCO).publicationEnabled,false);assert.equal(disabled.proofs.submitTrial(session,{id:randomUUID()}).status,'disabled');}finally{await disabled.close();}
});
