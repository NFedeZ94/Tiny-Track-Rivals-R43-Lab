/* Tiny Track Rivals — Fase 9: raccolta power-up e cooldown.
 * Estrazione meccanica dei blocchi della fase 8. Nessuna modifica a condizioni, costanti o ordine.
 * Lo stato resta nella closure del legacy; dipendenze iniettate esplicitamente. */
(()=>{'use strict';
// FIX18: shorter offline recharge for a compact field; solo/trial and online retain their rules.
function respawnSeconds(n){n=Math.max(1,Math.min(8,Math.round(n)||1));if(n===1)return 10;if(n<=3)return 3;if(n<=4)return 2;if(n<=6)return 1.5;return 1;}
// RC20: only negotiated competitive Desk S3.1 races; one item at each existing spot.
function deskRecharge(n){n=Math.max(1,Math.min(8,Math.round(n)||1));if(n===1)return 10;if(n<=2)return 2;if(n<=4)return 1.5;if(n<=6)return 1.1;return .85;}
// RC25 ordinary races: same availability policy for human and CPU, never for historical proofs.
function competitionRecharge(n){n=Math.max(1,Math.min(8,Math.round(n)||1));if(n===1)return 10;if(n<=2)return 1.7;if(n<=4)return 1.3;if(n<=6)return .95;return .70;}
window.TTRRacePickups=Object.freeze({respawnSeconds,deskRecharge,competitionRecharge,previewSeconds:.4,create(deps){
 const {getRace,getOnlineSession,circleRotatedRect,pickupType,K,SND}=deps;
function sweptHit(p,c,old){if(!old)return false;const d=Math.hypot(c.x-old.x,c.y-old.y);if(d<=0||d>28||Math.hypot(p.x-c.x,p.y-c.y)>p.r+Math.hypot(c.length||65,c.width||42)*.5+d)return false;const steps=Math.ceil(d/3);for(let i=0;i<steps;i++){const u=i/steps;if(circleRotatedRect(p,{a:c.a,length:c.length,width:c.width,x:old.x+(c.x-old.x)*u,y:old.y+(c.y-old.y)*u},p.r))return true;}return false;}
function collect(c,old=null) {
 const race=getRace();
 // Pickup collision: a fixed 1.5× visible-box diameter (22 * 1.5 / 2).
 for(const [i,p] of race.pickups.entries()){const sofa=race.trackId==='sofa-loop',hit=circleRotatedRect(p,c,p.r)||(!c.respawnGrace&&sweptHit(p,c,old))||(sofa&&old&&Math.hypot(c.x-old.x,c.y-old.y)<=40&&K.segmentPointDistance(old.x,old.y,c.x,c.y,p.x,p.y)<=p.r+(c.width||28)*.5);if(!hit)continue;const deckHop=sofa&&p.lift>0&&!c.sofaBranch&&Math.abs((c.routeStableP??c.p)-p.segment)<.012&&K.contactHeight(c,0)<=16,airborne=c.jump>0&&!deckHop;if(race.powerBalanceV1||c===race.player||race.mode==='online'||race.r40Network){const why=p.cool>0?'cooldown':c.item?'inventory-full':airborne?'airborne':sofa&&c.sofaBranch?'wrong-layer':'collected',key=i+':'+why;if(c.pickupTraceKey!==key||race.time-(c.pickupTraceAt??-10)>.4){const log=race.pickupEvents??=[];if(log.length<180)log.push({t:+race.time.toFixed(3),car:c.id,...(race.powerBalanceV1?{driver:race.mode==='online'||race.r40Network?(getOnlineSession?.()?.members?.[c.id]?'human':'cpu'):(c===race.player?'human':'cpu'),preview:p.cool>0&&p.cool<=.4}:{}),lap:c.lapsCompleted+1,box:i,reason:why,cool:+p.cool.toFixed(2),item:c.item||null,x:+c.x.toFixed(1),y:+c.y.toFixed(1),speed:+c.speed.toFixed(1),jump:+(c.jump||0).toFixed(3)});c.pickupTraceKey=key;c.pickupTraceAt=race.time;}}if(p.cool>0||c.item||airborne)continue;if(sofa&&c.sofaBranch)continue;{c.item=(race.tutorial&&c===race.player?window.TTRR24Core.forcedItem(race.tutorial):null)||window.TTRRacePowerups.shieldPickup(race,pickupType,Math.random());if(race.clawChargesV1)c.clawCharges=c.item==='claw'?3:0;const n=race.cars.filter(o=>!o.eliminated&&!o.done).length;p.cool=race.powerBalanceV1?competitionRecharge(n):race.deskPowerV1?deskRecharge(n):(race.mode==='trial'||race.mode==='online'||race.r40Network)?K.pickupRespawnSeconds(race.cars.length):respawnSeconds(n);c.pickupsCollected=(c.pickupsCollected||0)+1;if(race.deskPowerV1||race.powerBalanceV1){const cov=race.pickupCoverage??={};const key=(race.elim?.round??0)+':'+(c.lapsCompleted+1);if(cov[key]||Object.keys(cov).length<128){const row=cov[key]??=Array(race.cars.length).fill(0);row[c.id]++;}}if(c===race.player){if((race.mode==='career'||race.certifiedCareer)&&race.careerStats)race.careerStats.pickups++;SND.sfx('pickup');}}}
}
 return Object.freeze({collect});
}});
})();
