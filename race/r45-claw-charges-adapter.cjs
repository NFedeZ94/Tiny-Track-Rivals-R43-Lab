'use strict';
// RC29: graft only the opt-in charge behavior onto the verified frozen 2D sources.
// Historical rooms keep the exact pre-RC29 paths and snapshot shapes.
function replaceOnce(s,a,b){if(s.split(a).length!==2)throw Error('Claw charges adapter mismatch: '+a.slice(0,100));return s.replace(a,()=>b);}
function modulePatch(name,s){
 if(name==='07b-race-powerups-logic.js'){
  s=replaceOnce(s,'const type=c.item;c.item=null;',`const type=c.item,multiClaw=type==='claw'&&race.clawChargesV1;
 if(multiClaw){if(c.claw>0)return {clawUsed:false,clawActive:true,clawCharges:c.clawCharges??3};const remaining=Math.max(0,Math.min(3,Number.isInteger(c.clawCharges)?c.clawCharges:3));if(!remaining){c.item=null;return {clawUsed:false,clawCharges:0};}c.clawCharges=remaining-1;if(!c.clawCharges)c.item=null;}else c.item=null;`);
  s=replaceOnce(s,"if(target&&window.TTRRacePowerups.shieldBlock(race,target,SND)){c.claw=0;","if(target&&window.TTRRacePowerups.shieldBlock(race,target,SND)){clawVisualRecord(race,c,target,false);c.claw=0;");
  s=replaceOnce(s,"if(target){c.claw=","clawVisualRecord(race,c,target,!!target);if(target){c.claw=");
  // The old engine reports !c.claw after use instead of returning an outcome.
  // Emit the small authoritative result only for the new negotiated item.
  s=replaceOnce(s,"else if(c===race.player){SND.sfx('clawFail');}","else if(c===race.player){SND.sfx('clawFail');}if(multiClaw)return {clawEngaged:!!target,clawUsed:true,clawCharges:c.clawCharges};");
 }
 if(name==='09c-race-pickup-logic.js'){
  // Keep the pickup assignment and any other opt-in item-pool adapter intact.
  s=replaceOnce(s,');const n=race.cars.filter(o=>!o.eliminated&&!o.done).length;',");if(race.clawChargesV1)c.clawCharges=c.item==='claw'?3:0;const n=race.cars.filter(o=>!o.eliminated&&!o.done).length;");
 }
 return s;
}
function legacyPatch(s){
 s=replaceOnce(s,"if(item&&!c.item&&['turbo','oil','claw'].includes(item))","if(item&&(item==='claw'&&race.clawChargesV1?result?.clawUsed===true:!c.item)&&['turbo','oil','claw'].includes(item))");
 s=replaceOnce(s,"const cars=race.cars.map(c=>({","const cars=race.cars.map(c=>({...window.TTRRacePowerups.clawVisualRow(race,c),...(race.clawChargesV1?{clawCharges:c.item==='claw'?Math.max(0,Math.min(3,c.clawCharges??3)):0}:{}),");
 return s;
}
module.exports={module:modulePatch,legacy:legacyPatch};
