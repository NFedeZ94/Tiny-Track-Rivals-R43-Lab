/* Tiny Track Rivals — Fase 9: raccolta power-up e cooldown.
 * Estrazione meccanica dei blocchi della fase 8. Nessuna modifica a condizioni, costanti o ordine.
 * Lo stato resta nella closure del legacy; dipendenze iniettate esplicitamente. */
(()=>{'use strict';
// FIX18: shorter offline recharge for a compact field; solo/trial and online retain their rules.
function respawnSeconds(n){n=Math.max(1,Math.min(8,Math.round(n)||1));if(n===1)return 10;if(n<=3)return 3;if(n<=4)return 2;if(n<=6)return 1.5;return 1;}
window.TTRRacePickups=Object.freeze({respawnSeconds,create(deps){
 const {getRace,circleRotatedRect,pickupType,K,SND}=deps;
function collect(c,old=null) {
 const race=getRace();
 // Pickup collision: a fixed 1.5× visible-box diameter (22 * 1.5 / 2).
 for(const [i,p] of race.pickups.entries()){const sofa=race.trackId==='sofa-loop'&&race.mode!=='online',hit=circleRotatedRect(p,c,p.r)||(sofa&&old&&Math.hypot(c.x-old.x,c.y-old.y)<=40&&K.segmentPointDistance(old.x,old.y,c.x,c.y,p.x,p.y)<=p.r+(c.width||28)*.5);if(!hit)continue;if(sofa&&c===race.player){const why=p.cool>0?'cooldown':c.item?'inventory-full':c.jump>0?'airborne':'collected',key=i+':'+why;if(c.pickupTraceKey!==key||race.time-(c.pickupTraceAt??-10)>.4){const log=race.pickupEvents??=[];if(log.length<180)log.push({t:+race.time.toFixed(3),lap:c.lapsCompleted+1,box:i,reason:why,cool:+p.cool.toFixed(2),item:c.item||null});c.pickupTraceKey=key;c.pickupTraceAt=race.time;}}if(p.cool>0||c.item||c.jump>0)continue;{c.item=pickupType(race.mode,Math.random());const n=race.cars.filter(o=>!o.eliminated&&!o.done).length;p.cool=(race.mode==='trial'||race.mode==='online')?K.pickupRespawnSeconds(race.cars.length):respawnSeconds(n);c.pickupsCollected=(c.pickupsCollected||0)+1;if(c===race.player){if(race.mode==='career'&&race.careerStats)race.careerStats.pickups++;SND.sfx('pickup');}}}
}
 return Object.freeze({collect});
}});
})();
