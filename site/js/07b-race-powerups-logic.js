/* Tiny Track Rivals — Fase 7: logica di gara estratta senza alterare gli algoritmi.
 * Script classico: dipendenze iniettate dalla closure del legacy, nessuno stato globale di gara duplicato. */
(()=>{'use strict';
// RC29_SHIELD_BEGIN
// Four seconds of race simulation, exactly one valid hostile power-up contact.
function shieldPickup(race,pickupType,rand){return race.shieldV1?['turbo','oil','claw','shield'][Math.min(3,Math.max(0,Math.floor(rand*4)))]:pickupType(race.mode,rand);}
function shieldBlock(race,c,SND){if(!race.shieldV1||!(c?.shield>1e-6))return false;c.shield=0;c.shieldBreak=(c.shieldBreak||0)+1;c.shieldBreakAt=race.time;if(c===race.player)SND.sfx('impact');return true;}
function shieldStep(race,dt){if(race.shieldV1)for(const c of race.cars)if(c.shield>0)c.shield=Math.max(0,c.shield-dt-1e-9);}
function shieldRow(race,c){return race.shieldV1?{...(c.shield>1e-6?{shield:Math.ceil(c.shield*100)/100}:{}),...(c.shieldBreak?{shieldBreak:c.shieldBreak}:{})}:{};}
function shieldReset(race,c){if(race?.shieldV1){c.shield=0;c.shieldOil=null;c.shieldBreakAt=null;}}
function shieldThreat(c,race,level){
 if(!race.shieldV1||c.shield>0||c.done||c.eliminated||c.jump>0||c.tableFalling>0||c.boxTransit>0||c.bridgeFalling>0||c.oilSpin>0)return false;
 const fx=Math.cos(c.a),fy=Math.sin(c.a);
 const incoming=race.cars.some(a=>a!==c&&!a.done&&!a.eliminated&&!a.boxTransit&&!!a.onBridge===!!c.onBridge&&(a.claw>0&&a.clawTarget===c||a.item==='claw'&&Math.hypot(a.x-c.x,a.y-c.y)<(race.clawRangeV2?280:184)&&((c.x-a.x)*Math.cos(a.a)+(c.y-a.y)*Math.sin(a.a))>0&&Math.abs((c.x-a.x)*Math.sin(a.a)-(c.y-a.y)*Math.cos(a.a))<60));
 const oil=race.oils.some(o=>o.owner!==c.id&&(o.t??1)>0&&Math.hypot(o.x-c.x,o.y-c.y)<Math.max(65,(c.speed||0)*[.25,.4,.55][level])&&(o.x-c.x)*fx+(o.y-c.y)*fy>0&&Math.abs(-(o.x-c.x)*fy+(o.y-c.y)*fx)<48);
 return (incoming||oil)&&Math.random()<[.40,.75,.95][level];
}
// RC29_SHIELD_END
window.TTRRacePowerups=Object.freeze({shieldPickup,shieldBlock,shieldStep,shieldRow,shieldReset,shieldThreat,create(deps){
  const {getRace,getOnlineSession,onlineSend,SND,clawTarget,props,distance,showHint,t}=deps;

function useItem(c){
 const race=getRace(),onlineSession=getOnlineSession();
if(!c||!c.item||c.done)return;if(c.item==='shield'&&(!race.shieldV1||c.shield>1e-6))return;
 if(race?.mode==='online'&&onlineSession&&!onlineSession.host&&c===race.player){onlineSend({type:'action',action:'item'});return;}const type=c.item,multiClaw=type==='claw'&&race.clawChargesV1;
 if(multiClaw){
   if(c.claw>0)return {clawUsed:false,clawActive:true,clawCharges:c.clawCharges??3};
   // A real attempt costs one charge, even if no valid rival is in range.
   const remaining=Math.max(0,Math.min(3,Number.isInteger(c.clawCharges)?c.clawCharges:3));
   if(!remaining){c.item=null;return {clawUsed:false,clawCharges:0};}
   c.clawCharges=remaining-1;if(!c.clawCharges)c.item=null;
 }else c.item=null;
 if(type==='shield'){c.shield=4;c.shieldBreakAt=null;if(c===race.player)SND.sfx('pickup');return;}
 if(c===race.player&&(race.mode==='career'||race.certifiedCareer)&&race.careerStats&&Object.prototype.hasOwnProperty.call(race.careerStats,{turbo:'turbos',oil:'oils',claw:'claws'}[type]))race.careerStats[{turbo:'turbos',oil:'oils',claw:'claws'}[type]]++;
 if(type==='turbo'){const normal=['race','elimination','online'].includes(race.mode)&&!race.careerV2&&!race.certifiedCareer&&!race.proof&&(!race.tutorial||!!race.regole3d)&&!race.r28?.cup&&!onlineSession?.career&&!onlineSession?.r35Event;c.boost=normal?(race.turboSpintaV1?1.50:race.powerBalanceV1?1.35:1.20):1.05;if(c===race.player)SND.sfx('turbo');}
 if(type==='oil'){let x=c.x-Math.cos(c.a)*56,y=c.y-Math.sin(c.a)*56;race.oils.push({x,y,t:9,r:34,owner:c.id,phase:Math.random()*6.28});if(c===race.player)SND.sfx('oil');}
 if(type==='claw'){
   const audit=race.regole3d&&onlineSession?.host&&onlineSession?.members[c.id]?{}:null;
   const target=clawTarget(c,race.cars,props,race.clawRangeV2?280:race.powerBalanceV1?184:162,.30,audit);
   if(target&&window.TTRRacePowerups.shieldBlock(race,target,SND)){c.claw=0;c.clawTarget=null;if(c===race.player)SND.sfx('clawFail');return {clawEngaged:false,shieldBlocked:true,...(race.clawChargesV1?{clawUsed:true,clawCharges:c.clawCharges||0}:{}),...(audit?{clawCheck:audit}:{})};}
   if(target){c.claw=race.clawPassV1?2.4:1.28;c.clawPassSide=0;c.clawTarget=target;c.clawStartDist=distance(c,target);if(c===race.player)SND.sfx('claw');}
   else if(c===race.player){SND.sfx('clawFail');}
   return {clawEngaged:!!target,...(multiClaw?{clawUsed:true,clawCharges:c.clawCharges}:{}),...(audit?{clawCheck:audit}:{})};
 }
}
 return Object.freeze({useItem});
}});
})();
