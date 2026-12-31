/* Tiny Track Rivals — Fase 7: logica di gara estratta senza alterare gli algoritmi.
 * Script classico: dipendenze iniettate dalla closure del legacy, nessuno stato globale di gara duplicato. */
(()=>{'use strict';
// RC30_CLAW_VISUAL_BEGIN
// Cosmetic, simulation-clock based timeline. Queue fast misses without delaying,
// refunding or rejecting real actions; three instant attempts still animate three times.
const CLAW_VISUAL_SECONDS=.52;
function clawVisualRecord(race,c,target,hit){
 if(!race?.clawChargesV1)return;
 const now=Number(race.time)||0,range=race.clawRangeV2?260:race.powerBalanceV1?184:162;
 const shots=(c.clawShots||[]).filter(s=>s[0]+CLAW_VISUAL_SECONDS>now-1e-8);
 const last=shots.at(-1),start=Math.max(now,last?last[0]+CLAW_VISUAL_SECONDS:now);
 const d=target?Math.hypot(target.x-c.x,target.y-c.y)-(target.length||42)*.42:range-9;
 const a=target?Math.atan2(target.y-c.y,target.x-c.x)-c.a:0;
 shots.push([start,Math.max((c.length||45)*.5+5,Math.min(range-6,d)),Math.atan2(Math.sin(a),Math.cos(a)),hit?1:0]);
 c.clawShots=shots.slice(-8);
}
function clawVisualRow(race,c){
 if(!race.clawChargesV1)return {};
 const shots=(c.clawShots||[]).filter(s=>s[0]+CLAW_VISUAL_SECONDS>race.time-1e-8);
 return shots.length?{clawShots:shots.map(([t,d,a,h])=>[+t.toFixed(5),+d.toFixed(2),+a.toFixed(5),h])}:{};
}
function clawVisualRead(c,row,race,previous){
 if(!race.clawChargesV1)return;
 if(Array.isArray(row.clawShots)){
  c.clawShots=row.clawShots.filter(s=>Array.isArray(s)&&s.length===4&&s.slice(0,3).every(Number.isFinite)&&s[1]>=0&&s[1]<=280&&Math.abs(s[2])<=Math.PI+1e-4&&(s[3]===0||s[3]===1)).slice(-8);
 }else if(Array.isArray(previous?.clawShots)){
  // An authoritative expiry/recovery intentionally removed the optional field.
  c.clawShots=[];
 }else{
  // Interoperate with cached RC29 servers that already expose the attempt count.
  const count=previous?Math.max(0,Math.min(3,(row.uc||0)-(previous.uc||0))):0;
  if(count){for(let i=0;i<count;i++)clawVisualRecord(race,c,null,i===count-1&&row.cl>0);}
  else c.clawShots=(c.clawShots||[]).filter(s=>s[0]+CLAW_VISUAL_SECONDS>race.time-1e-8);
 }
}
function clawVisualPose(c,time){
 if(!c||c.done||c.eliminated||c.tableFalling>0||c.boxTransit>0)return null;
 const shot=(c.clawShots||[]).find(s=>s[0]<=time+1e-7&&s[0]+CLAW_VISUAL_SECONDS>time);
 if(!shot)return null;
 const age=Math.max(0,time-shot[0]),attached=shot[3]===1&&c.claw>0&&!!c.clawTarget;
 const ease=v=>{v=Math.max(0,Math.min(1,v));return v*v*(3-2*v);};
 const reach=ease(age/.16)*(attached?1:ease((CLAW_VISUAL_SECONDS-age)/.19));
 // Folded at rest, open early during extension, then grip smoothly only on contact.
 const rest=.25,opening=rest+(1-rest)*ease(age/.085);
 const jawOpen=attached?opening*(1-ease((age-.16)/.12)):rest+(opening-rest)*ease((CLAW_VISUAL_SECONDS-age)/.16);
 return {reach,distance:shot[1],bearing:shot[2],hit:attached,jawOpen};
}
// RC30_CLAW_VISUAL_END
// RC29_SHIELD_BEGIN
// Four seconds of race simulation, exactly one valid hostile power-up contact.
function shieldPickup(race,pickupType,rand){return race.shieldV1?['turbo','oil','claw','shield'][Math.min(3,Math.max(0,Math.floor(rand*4)))]:pickupType(race.mode,rand);}
function shieldBlock(race,c,SND){if(!race.shieldV1||!(c?.shield>1e-6))return false;c.shield=0;c.shieldBreak=(c.shieldBreak||0)+1;c.shieldBreakAt=race.time;if(c===race.player)SND.sfx('shieldBreak');return true;}
function shieldStep(race,dt){if(race.shieldV1)for(const c of race.cars)if(c.shield>0)c.shield=Math.max(0,c.shield-dt-1e-9);}
function shieldRow(race,c){return race.shieldV1?{...(c.shield>1e-6?{shield:Math.ceil(c.shield*100)/100}:{}),...(c.shieldBreak?{shieldBreak:c.shieldBreak}:{})}:{};}
function shieldReset(race,c){if(race?.clawChargesV1)c.clawShots=[];if(race?.shieldV1){c.shield=0;c.shieldOil=null;c.shieldBreakAt=null;}}
function shieldThreat(c,race,level){
 if(!race.shieldV1||c.shield>0||c.done||c.eliminated||c.jump>0||c.tableFalling>0||c.boxTransit>0||c.bridgeFalling>0||c.oilSpin>0)return false;
 const fx=Math.cos(c.a),fy=Math.sin(c.a);
 const incoming=race.cars.some(a=>a!==c&&!a.done&&!a.eliminated&&!a.boxTransit&&!!a.onBridge===!!c.onBridge&&(a.claw>0&&a.clawTarget===c||a.item==='claw'&&Math.hypot(a.x-c.x,a.y-c.y)<(race.clawRangeV2?260:184)&&((c.x-a.x)*Math.cos(a.a)+(c.y-a.y)*Math.sin(a.a))>0&&Math.abs((c.x-a.x)*Math.sin(a.a)-(c.y-a.y)*Math.cos(a.a))<60));
 const oil=race.oils.some(o=>o.owner!==c.id&&(o.t??1)>0&&Math.hypot(o.x-c.x,o.y-c.y)<Math.max(65,(c.speed||0)*[.25,.4,.55][level])&&(o.x-c.x)*fx+(o.y-c.y)*fy>0&&Math.abs(-(o.x-c.x)*fy+(o.y-c.y)*fx)<48);
 return (incoming||oil)&&Math.random()<[.40,.75,.95][level];
}
// RC29_SHIELD_END
// R43: limit a local oil cluster, not the entire track. Oil array order is creation order;
// remaining lifetime is not age (the bridge rules may shorten it). Keep the newest deposit.
function limitOilCluster(race,newest){
 if(!race?.r43TrackFixesV1||!newest||!(newest.t>0))return 0;
 const oils=race.oils, sameLayer=(a,b)=>race.trackId!=='desk-drift'||!!a.deskDeck===!!b.deskDeck;
 const near=(a,b)=>a!==b&&a.t>0&&b.t>0&&sameLayer(a,b)&&Math.hypot(a.x-b.x,a.y-b.y)<=((a.r||34)+(b.r||34))*1.5;
 let removed=0;
 // A puddle with two neighbors creates a cluster of at least three. With the invariant
 // maintained after every deposit, only clusters reached from the new patch can violate it.
 // Remove the earliest-created member of each violation, including a chain's oldest end.
 for(;;){
  const close=oils.filter(o=>near(newest,o)), offenders=new Set();
  if(close.length>=2)for(const o of close)offenders.add(o);
  for(const o of close){const other=oils.filter(p=>p!==newest&&near(o,p));if(other.length){offenders.add(o);for(const p of other)offenders.add(p);}}
  const index=oils.findIndex(o=>o!==newest&&offenders.has(o));
  if(index<0)break;
  oils.splice(index,1);removed++;
 }
 return removed;
}
window.TTRRacePowerups=Object.freeze({limitOilCluster,clawVisualRecord,clawVisualRow,clawVisualRead,clawVisualPose,shieldPickup,shieldBlock,shieldStep,shieldRow,shieldReset,shieldThreat,create(deps){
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
 if(type==='shield'){if(race.careerParityV1&&c===race.player)race.careerStats.shields++;c.shield=4;c.shieldBreakAt=null;if(c===race.player)SND.sfx('shieldOn');return;}
 if(c===race.player&&(race.mode==='career'||race.certifiedCareer||race.careerParityV1)&&race.careerStats&&Object.prototype.hasOwnProperty.call(race.careerStats,{turbo:'turbos',oil:'oils',claw:'claws'}[type]))race.careerStats[{turbo:'turbos',oil:'oils',claw:'claws'}[type]]++;
 if(type==='turbo'){const normal=race.careerParityV1||['race','elimination','online'].includes(race.mode)&&!race.careerV2&&!race.certifiedCareer&&!race.proof&&(!race.tutorial||!!race.regole3d)&&!race.r28?.cup&&!onlineSession?.career&&!onlineSession?.r35Event;c.boost=normal?(race.turboSpintaV1?1.50:race.powerBalanceV1?1.35:1.20):1.05;if(c===race.player)SND.sfx('turbo');}
 if(type==='oil'){let x=c.x-Math.cos(c.a)*56,y=c.y-Math.sin(c.a)*56;race.oils.push({x,y,t:9,r:34,owner:c.id,phase:Math.random()*6.28});if(c===race.player)SND.sfx('oil');}
 if(type==='claw'){
   const audit=race.regole3d&&onlineSession?.host&&onlineSession?.members[c.id]?{}:null;
   const target=clawTarget(c,race.cars,props,race.clawRangeV2?260:race.powerBalanceV1?184:162,.30,audit);
   if(target&&window.TTRRacePowerups.shieldBlock(race,target,SND)){clawVisualRecord(race,c,target,false);c.claw=0;c.clawTarget=null;if(c===race.player)SND.sfx('clawFail');return {clawEngaged:false,shieldBlocked:true,...(race.clawChargesV1?{clawUsed:true,clawCharges:c.clawCharges||0}:{}),...(audit?{clawCheck:audit}:{})};}
   clawVisualRecord(race,c,target,!!target);
   if(target){c.claw=race.clawPassV1?2.4:1.28;c.clawPassSide=0;c.clawTarget=target;c.clawStartDist=distance(c,target);if(c===race.player)SND.sfx('claw');}
   else if(c===race.player){SND.sfx('clawFail');}
   return {clawEngaged:!!target,...(multiClaw?{clawUsed:true,clawCharges:c.clawCharges}:{}),...(audit?{clawCheck:audit}:{})};
 }
}
 return Object.freeze({useItem});
}});
})();
