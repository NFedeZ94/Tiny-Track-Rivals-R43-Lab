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
// RC29_MULTI_PICKUP_BEGIN
function multiRecharge(capacity){return capacity<=1?10:capacity<=3?2:capacity<=5?2.5:3;}
// Build one immutable row of pickup positions per established station. No RNG,
// frame timing, roster choice or rolling object position may alter wire indices.
function expandStations(stations,{capacity,K,props=[],race}){
 const lanes=capacity>=6?3:capacity>=4?2:1;
 if(lanes===1)return stations; // byte-for-byte historical geometry when one box suffices
 const trackId=race?.trackId,laneHalf=race?.regole3d?window.TTRRegole3D.di(race,'giro')().mezza:K.LANE_HALF,
       r=trackId==='sofa-loop'?22:16.5,edge=r+9,spacing=Math.max(46,r*2+8);
 const candidates=[],gap=(a,b)=>Math.abs(((a-b+1.5)%1)-.5),phase=p=>((p%1)+1)%1;
 // Reserve the existing home positions of all solid props, including props which
 // may subsequently roll. The table/road/collision system remains authoritative.
 const obstacles=props.filter(o=>o&&!o.pocketed&&(o.solid||o.movable||o.jump||o.type==='knife')).map(o=>{
   const x=o.homeX??o.x,y=o.homeY??o.y;
   let radius=o.r??o.radius??0;
   // Long knife is represented by a radius-11 handle proxy; check its full blade.
   if(o.type==='knife'&&o.length&&Number.isFinite(o.angle))return {x,y,r:radius,ax:x-Math.cos(o.angle)*o.length*.5,ay:y-Math.sin(o.angle)*o.length*.5,bx:x+Math.cos(o.angle)*o.length*.5,by:y+Math.sin(o.angle)*o.length*.5};
   return {x,y,r:radius};
 }).filter(o=>Number.isFinite(o.x)&&Number.isFinite(o.y));
 if(trackId==='box-di-biliardo')for(const p of window.TTRBoxTrack.pockets)obstacles.push({x:p.x,y:p.y,r:p.rimR??p.r});
 // Fixed 3D cordolI use compact coordinate/radius tuples.
 if(race?.regole3d?.pezzi)for(const p of race.regole3d.pezzi)obstacles.push({x:p[0],y:p[1],r:11});
 const branchNear=q=>{
   if(trackId==='sofa-loop')return window.TTRSofaRules?.branchNear?.(q);
   if(trackId==='box-di-biliardo')return null;
   try{return K.shortcutNearest(q);}catch{return null;}
 };
 function safe(q,p){
   const near=K.nearestTrackWindow(q,null,p,.022),closest=K.nearestTrack(q);
   const max=Math.min(laneHalf,K.trackPoint(p).halfWidth??laneHalf,K.trackPoint(near.p).halfWidth??laneHalf);
   if(!Number.isFinite(max)||near.distance+edge>max||gap(closest.p,p)>.022)return false;
   if(q.x<edge||q.y<edge||q.x>K.WORLD_W-edge||q.y>K.WORLD_H-edge)return false;
   // An alternative route underneath/above the same XY has its own layer. Do
   // not put a new station next to the mouth or centreline of that shortcut.
   const branch=branchNear(q);if(branch&&branch.distance<edge+15)return false;
   if(obstacles.some(o=>(o.ax==null?Math.hypot(q.x-o.x,q.y-o.y):K.segmentPointDistance(o.ax,o.ay,o.bx,o.by,q.x,q.y))<edge+o.r))return false;
   return candidates.every(o=>Math.hypot(q.x-o.x,q.y-o.y)>=spacing-1e-6);
 }
 for(let station=0;station<stations.length;station++){
   const original=stations[station];
   let chosen=null;
   // First keep the station's exact phase and a centred symmetric row. If a
   // prop occupies one lane, shift the whole row slightly along the same road.
   for(const longitudinal of [0,20,-20,40,-40,60,-60,80,-80,110,-110,150,-150,200,-200]){
     const p=phase(original.segment+longitudinal/K.TRACK_LENGTH),m=K.trackPoint(p),a=K.tangent(p);
     for(const shift of [0,12,-12,24,-24,36,-36]){
       const row=Array.from({length:lanes},(_,lane)=>{const side=shift+(lane-(lanes-1)*.5)*spacing,x=m.x-Math.sin(a)*side,y=m.y+Math.cos(a)*side;
         return {...original,x,y,r,segment:p,phase:original.phase+lane*.43,station,lane,...(trackId==='sofa-loop'?{lift:(window.TTRSofaRules.magazinePose({p,a}).z||0)*.79}:{})};
       });
       if(row.every(q=>safe(q,p))){chosen=row;break;}
     }
     if(chosen)break;
   }
   // A narrow or blocked station is deliberately left at its established safe
   // position rather than creating inaccessible overlapping pickups.
   candidates.push(...(chosen||[{...original,station,lane:0}]));
 }
 stations.splice(0,stations.length,...candidates);return stations;
}
// RC29_MULTI_PICKUP_END
// RC34_RANK_PICKUP_BEGIN
// Percentages in order turbo, claw, oil, shield. Relative active rank is continuous
// between leader, midfield and tail; only the item lottery changes.
function rankWeights(rank,count,tailV2=false){
 if(count<=1)return [100,0,0,0];
 const q=Math.max(0,Math.min(1,rank/(count-1))),a=q<=.5?[15,5,40,40]:[35,25,20,20],b=q<=.5?[35,25,20,20]:[55,25,10,10],u=q<=.5?q*2:(q-.5)*2;
 const old=a.map((v,i)=>v+(b[i]-v)*u);
 // R42: only negotiated/current races, one lottery draw as before. The same
 // active ranking applies to human and CPU; small fields keep the old balance.
 if(!tailV2||count<=4||q<=.5)return old;
 const anchors=[[.5,[35,25,20,20]],[5/7,[55,25,10,10]],[6/7,[75,15,5,5]],[1,[85,5,5,5]]];
 const end=anchors.findIndex((k,i)=>i>0&&q<=k[0]),[x,lo]=anchors[end-1],[y,hi]=anchors[end],t=(q-x)/(y-x),scale=Math.min(1,(count-4)/4);
 return old.map((v,i)=>v+(lo[i]+(hi[i]-lo[i])*t-v)*scale);
}
function rankPickup(race,c,K,rand,provided=null){
 if(race.mode==='trial')return 'turbo';
 const active=race.cars.filter(v=>!v.done&&!v.eliminated),tie=(a,b)=>(a.gridSlot??a.id)-(b.gridSlot??b.id)||a.id-b.id;
 const progress=race.elim||race.r40Network?v=>v.elimDistance||0:v=>K.racePosition(v);
 // The exact elimination HUD ranking may be injected by the engine; reject a
 // stale or incomplete ranking instead of accidentally treating a retired car as active.
 const valid=Array.isArray(provided)&&provided.length===active.length&&new Set(provided).size===active.length&&provided.every(v=>active.includes(v));
 const order=valid?provided:active.sort((a,b)=>progress(b)-progress(a)||tie(a,b));
 const rank=order.indexOf(c),weights=rankWeights(rank<0?0:rank,order.length,race.rankPickupV2===true),items=['turbo','claw','oil','shield'];
 let draw=Math.max(0,Math.min(1-Number.EPSILON,rand))*100;
 for(let i=0;i<weights.length;i++){if(draw<weights[i])return items[i];draw-=weights[i];}return 'shield';
}
// RC34_RANK_PICKUP_END
window.TTRRacePickups=Object.freeze({rankWeights,rankPickup,expandStations,multiRecharge,respawnSeconds,deskRecharge,competitionRecharge,previewSeconds:.4,create(deps){
 const {getRace,getOnlineSession,circleRotatedRect,pickupType,K,SND,getRanking}=deps;
function sweptHit(p,c,old){if(!old)return false;const d=Math.hypot(c.x-old.x,c.y-old.y);if(d<=0||d>28||Math.hypot(p.x-c.x,p.y-c.y)>p.r+Math.hypot(c.length||65,c.width||42)*.5+d)return false;const steps=Math.ceil(d/3);for(let i=0;i<steps;i++){const u=i/steps;if(circleRotatedRect(p,{a:c.a,length:c.length,width:c.width,x:old.x+(c.x-old.x)*u,y:old.y+(c.y-old.y)*u},p.r))return true;}return false;}
function collect(c,old=null) {
 const race=getRace();
 if(race.multiPickupV1&&(c.done||c.eliminated||c.boxTransit>0||c.tableFalling>0||c.bridgeFalling>0||c.onBridge||c.deskBridge||c.seasonBranch||c.sofaBranch))return;
 // Pickup collision: a fixed 1.5× visible-box diameter (22 * 1.5 / 2).
 for(const [i,p] of race.pickups.entries()){const sofa=race.trackId==='sofa-loop',hit=circleRotatedRect(p,c,p.r)||(!c.respawnGrace&&sweptHit(p,c,old))||(sofa&&old&&Math.hypot(c.x-old.x,c.y-old.y)<=40&&K.segmentPointDistance(old.x,old.y,c.x,c.y,p.x,p.y)<=p.r+(c.width||28)*.5);if(!hit)continue;const deckHop=sofa&&p.lift>0&&!c.sofaBranch&&Math.abs((c.routeStableP??c.p)-p.segment)<.012&&K.contactHeight(c,0)<=16,airborne=c.jump>0&&!deckHop;if(race.powerBalanceV1||c===race.player||race.mode==='online'||race.r40Network){const why=p.cool>0?'cooldown':c.item?'inventory-full':airborne?'airborne':sofa&&c.sofaBranch?'wrong-layer':'collected',key=i+':'+why;if(c.pickupTraceKey!==key||race.time-(c.pickupTraceAt??-10)>.4){const log=race.pickupEvents??=[];if(log.length<180)log.push({t:+race.time.toFixed(3),car:c.id,...(race.powerBalanceV1?{driver:race.mode==='online'||race.r40Network?(getOnlineSession?.()?.members?.[c.id]?'human':'cpu'):(c===race.player?'human':'cpu'),preview:!race.multiPickupV1&&p.cool>0&&p.cool<=.4}:{}),lap:c.lapsCompleted+1,box:i,reason:why,cool:+p.cool.toFixed(2),item:c.item||null,x:+c.x.toFixed(1),y:+c.y.toFixed(1),speed:+c.speed.toFixed(1),jump:+(c.jump||0).toFixed(3)});c.pickupTraceKey=key;c.pickupTraceAt=race.time;}}if(p.cool>0||c.item||airborne)continue;if(sofa&&c.sofaBranch)continue;{c.item=(race.tutorial&&c===race.player?window.TTRR24Core.forcedItem(race.tutorial):null)||(race.rankPickupV1&&race.shieldV1?rankPickup(race,c,K,Math.random(),getRanking?.()):(race.shieldV1?window.TTRRacePowerups.shieldPickup(race,pickupType,Math.random()):pickupType(race.mode,Math.random())));if(race.clawChargesV1)c.clawCharges=c.item==='claw'?3:0;const n=race.cars.filter(o=>!o.eliminated&&!o.done).length;p.cool=race.multiPickupV1?multiRecharge(race.cars.length):race.powerBalanceV1?competitionRecharge(n):race.deskPowerV1?deskRecharge(n):(race.mode==='trial'||race.mode==='online'||race.r40Network)?K.pickupRespawnSeconds(race.cars.length):respawnSeconds(n);c.pickupsCollected=(c.pickupsCollected||0)+1;if(race.deskPowerV1||race.powerBalanceV1){const cov=race.pickupCoverage??={};const key=(race.elim?.round??0)+':'+(c.lapsCompleted+1);if(cov[key]||Object.keys(cov).length<128){const row=cov[key]??=Array(race.cars.length).fill(0);row[c.id]++;}}if(c===race.player){if((race.mode==='career'||race.certifiedCareer||race.careerParityV1)&&race.careerStats)race.careerStats.pickups++;SND.sfx('pickup');}}}
}
 return Object.freeze({collect});
}});
})();
