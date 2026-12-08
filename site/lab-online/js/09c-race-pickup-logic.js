/* Tiny Track Rivals — Fase 9: raccolta power-up e cooldown.
 * Estrazione meccanica dei blocchi della fase 8. Nessuna modifica a condizioni, costanti o ordine.
 * Lo stato resta nella closure del legacy; dipendenze iniettate esplicitamente. */
(()=>{'use strict';
// FIX18: shorter offline recharge for a compact field; solo/trial and online retain their rules.
function respawnSeconds(n){n=Math.max(1,Math.min(8,Math.round(n)||1));if(n===1)return 10;if(n<=3)return 3;if(n<=4)return 2;if(n<=6)return 1.5;return 1;}
window.TTRRacePickups=Object.freeze({respawnSeconds,create(deps){
 const {getRace,circleRotatedRect,pickupType,K,SND}=deps;
function collect(c) {
 const race=getRace();
 // Pickup collision: a fixed 1.5× visible-box diameter (22 * 1.5 / 2).
 for(const p of race.pickups){if(p.cool>0||c.item||c.jump>0)continue;if(circleRotatedRect(p,c,p.r)){c.item=pickupType(race.mode,Math.random());const n=race.cars.filter(o=>!o.eliminated&&!o.done).length;p.cool=(race.mode==='trial'||race.mode==='online')?K.pickupRespawnSeconds(race.cars.length):respawnSeconds(n);c.pickupsCollected=(c.pickupsCollected||0)+1;if(c===race.player){if(race.mode==='career'&&race.careerStats)race.careerStats.pickups++;SND.sfx('pickup');}}}
}
 return Object.freeze({collect});
}});
})();
