'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),test=require('node:test');
const anchor=.6820138104598507;
function make(prefix,enabled=true,track='market-rush'){
 const root=vm.createContext({});root.window=root;
 for(const f of ['01-core.js','28-market-rush.js','07d-race-safety-logic.js'])vm.runInContext(fs.readFileSync(prefix+'js/'+f,'utf8'),root);
 const T=root.TTRMarketTrack,K=root.TTRCore,car={id:0,p:anchor,lapsCompleted:2,flags:[true,true,false],elimDistance:9000};
 const race={trackId:track,mode:'race',time:95.583,player:car,r23MarketV1:enabled};
 const deps={getRace:()=>race,onRecovery:()=>{},setLastHint:()=>{},trackPoint:T.point,tangent:T.tangent,mod:K.mod,SND:{sfx:()=>{}},$:()=>null};
 const safety=root.TTRRaceSafety.create(deps);
 function penalty(reason,time,x,y,phase=anchor,lap=2){
  race.time=time;Object.assign(car,{x,y,lapsCompleted:lap,flags:[true,true,false],p:.7401788,routeStableP:.7401788,routePinch:{phase,safe:{...T.point(phase),p:phase,laps:lap,flags:[true,true,false],elimDistance:9000}}});
  safety.recoverCar(car,reason);return car.p;
 }
 return {root,T,car,race,penalty};
}
for(const prefix of ['site/','site/lab-r22d/']) {
 test(prefix+' exact Market report anchor: first penalty unchanged, repeated genuine penalties retreat without granting lap/flags/progress',()=>{
  const {T,car,race,penalty}=make(prefix);
  assert(Math.abs(penalty('market-shortcut-failed',95.583,3210.71,434.48)-anchor)<1e-12);
  const a=penalty('bordo-3d',97.950,3388.52,1795.07),b=penalty('market-shortcut-failed',103.317,3214.07,1686.95),c=penalty('market-shortcut-failed',111.567,3185.66,399.41);
  assert(a<anchor&&b<a&&c<b);
  assert(Math.abs(car.x-T.point(c).x)<1e-8&&Math.abs(car.y-T.point(c).y)<1e-8);assert.equal(car.a,T.tangent(c));
  assert.equal(car.lapsCompleted,2);assert.equal(car.shortcutRespawns,4);assert(car.elimDistance<9000);assert(car.flags[0]&&car.flags[1]&&!car.flags[2]);assert.equal(car.lastPenaltyReason,'market-shortcut-failed');
  assert.equal(race.recoveryHistory.length,4);assert.equal(race.recoveryHistory[3].respawn.phase,c);
  assert(Math.abs(penalty('bordo-3d',140,3388.52,1795.07)-anchor)<1e-12,'expired repeated-recovery window');
  assert(Math.abs(penalty('bordo-3d',142,3388.52,1795.07,anchor,3)-anchor)<1e-12,'new lap resets repeat');
 });
 test(prefix+' old R22 and unrelated track/reasons unchanged; no penalty eliminated',()=>{
  for(const [enabled,track,reason] of [[false,'market-rush','market-shortcut-failed'],[true,'sofa-loop','bordo-3d'],[true,'market-rush','stuck']]){
   const {car,penalty}=make(prefix,enabled,track);
   assert(Math.abs(penalty(reason,95.583,3210.71,434.48)-anchor)<1e-12);
   assert(Math.abs(penalty(reason,97.950,3388.52,1795.07)-anchor)<1e-12);assert.equal(car.shortcutRespawns,2);
  }
 });
}
