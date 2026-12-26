'use strict';
// RC29: extend the frozen 2D engine with a strictly negotiated, opt-in feature.
// Historical source bytes and source manifest remain untouched.
const fs=require('node:fs'),path=require('node:path');
const src=fs.readFileSync(path.join(__dirname,'../site/js/07b-race-powerups-logic.js'),'utf8');
const visual=src.split('// RC30_CLAW_VISUAL_BEGIN')[1]?.split('// RC30_CLAW_VISUAL_END')[0];
const helpers=src.split('// RC29_SHIELD_BEGIN')[1]?.split('// RC29_SHIELD_END')[0];
const rank=fs.readFileSync(path.join(__dirname,'../site/js/09c-race-pickup-logic.js'),'utf8').split('// RC34_RANK_PICKUP_BEGIN')[1]?.split('// RC34_RANK_PICKUP_END')[0];
if(!rank)throw Error('Missing rank pickup helper');
if(!helpers||!visual)throw Error('Shield or claw visual helper missing');
function patch(name,s){
 const rep=(a,b)=>{if(s.split(a).length!==2)throw Error('Shield adapter mismatch: '+name+' '+a.slice(0,100));s=s.replace(a,()=>b);};
 if(name==='07b-race-powerups-logic.js'){
  rep('window.TTRRacePowerups=Object.freeze({create(deps){',visual+helpers+'window.TTRRacePowerups=Object.freeze({clawVisualRecord,clawVisualRow,clawVisualRead,clawVisualPose,shieldPickup,shieldBlock,shieldStep,shieldRow,shieldReset,shieldThreat,create(deps){');
  rep("if(!c||!c.item||c.done)return;","if(!c||!c.item||c.done)return;if(c.item==='shield'&&(!race.shieldV1||c.shield>1e-6))return;");
  rep('const type=c.item;c.item=null;', "const type=c.item;c.item=null;if(type==='shield'){c.shield=4;c.shieldBreakAt=null;if(c===race.player)SND.sfx('pickup');return;}");
  rep('if(target){c.claw=',"if(target&&window.TTRRacePowerups.shieldBlock(race,target,SND)){c.claw=0;c.clawTarget=null;if(c===race.player)SND.sfx('clawFail');return {clawEngaged:false,shieldBlocked:true,...(race.clawChargesV1?{clawUsed:true,clawCharges:c.clawCharges||0}:{})};}\n   if(target){c.claw=");
 }else if(name==='09b-race-oil-logic.js'){
  rep('const race=getRace();','const race=getRace();if(race.shieldV1&&c.shieldOil&&!race.oils.includes(c.shieldOil))c.shieldOil=null;');
  rep('if(!(c.oilCooldown>0)&&!(c.oilSpin>0)&&oilHit(c,oldX,oldY,oil)){','if(race.shieldV1&&!milk&&c.shieldOil===oil){if(!oilHit(c,oldX,oldY,oil))c.shieldOil=null;continue;}\n  if(!(c.oilCooldown>0)&&!(c.oilSpin>0)&&oilHit(c,oldX,oldY,oil)){if(!milk&&window.TTRRacePowerups.shieldBlock(race,c,SND)){c.shieldOil=oil;continue;}');
 }else if(name==='09a-race-cpu-logic.js'){
  rep("}else if(c.item==='claw'&&","}else if(c.item==='shield'){if(window.TTRRacePowerups.shieldThreat(c,race,level))useItem(c);\n }else if(c.item==='claw'&&");
 }else if(name==='09c-race-pickup-logic.js'){
  rep('window.TTRRacePickups=Object.freeze({',rank+'window.TTRRacePickups=Object.freeze({rankWeights,rankPickup,');
  rep('getRace,getOnlineSession,circleRotatedRect,pickupType,K,SND','getRace,getOnlineSession,circleRotatedRect,pickupType,K,SND,getRanking');
  rep('pickupType(race.mode,Math.random())','(race.rankPickupV1&&race.shieldV1?rankPickup(race,c,K,Math.random(),getRanking?.()):(race.shieldV1?window.TTRRacePowerups.shieldPickup(race,pickupType,Math.random()):pickupType(race.mode,Math.random())))');
 }else if(name==='06-game-legacy.js'){
  rep("function recoverCar(c,reason='edge'){","function recoverCar(c,reason='edge'){window.TTRRacePowerups.shieldReset(race,c);");
  rep('function eliminationApplyGrid(fresh,point,index){','function eliminationApplyGrid(fresh,point,index){window.TTRRacePowerups.shieldReset(race,fresh);');
  rep('ttrRaceTiming.advanceLiveFrame(dt);','ttrRaceTiming.advanceLiveFrame(dt);window.TTRRacePowerups.shieldStep(race,dt);');
  rep('else{\n     const result=race.clawPassV1?clawOvertakeStep(c,t,dt,ctl):clawPullStep(c,t,dt);','else if(window.TTRRacePowerups.shieldBlock(race,t,SND)){c.claw=0;c.clawTarget=null;}\n   else{\n     const result=race.clawPassV1?clawOvertakeStep(c,t,dt,ctl):clawPullStep(c,t,dt);');
  rep('if(hit&&race.oils.includes(o))','if(hit&&race.oils.includes(o)&&!(race.shieldV1&&(c.shield>1e-6||c.shieldOil===o)))');
  rep('const cars=race.cars.map(c=>({i:c.id,','const cars=race.cars.map(c=>({...window.TTRRacePowerups.shieldRow(race,c),i:c.id,');
 }
 return s;
}
module.exports=patch;
