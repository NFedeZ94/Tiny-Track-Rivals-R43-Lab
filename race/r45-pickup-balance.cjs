'use strict';
const fs=require('node:fs'),path=require('node:path');
// Add the ordinary RC25 policy to frozen 2D sources without altering verified source bytes.
module.exports=function patchPickupBalance(name,s){
 const rep=(a,b)=>{if(s.split(a).length!==2)throw Error('Pickup adapter mismatch: '+a);s=s.replace(a,b);};
 if(name==='07e-racing-intelligence.js'){rep('o.cool<=0&&Math.hypot(o.x-c.x,o.y-c.y)<dist+70','(o.cool<=0||race.powerBalanceV1&&o.cool<=Math.min(1.25,Math.max(0,delta(o.segment,p)*len-18)/Math.max(90,speed)+.10))&&Math.hypot(o.x-c.x,o.y-c.y)<dist+70');rep('cost-=Math.max(0,30-sep)*(.35+','cost-=Math.max(0,30-sep)*(race.powerBalanceV1?1.25:1)*(.35+');return s;}
 if(name!=='09c-race-pickup-logic.js')return s;
 rep('window.TTRRacePickups=Object.freeze({respawnSeconds,create(deps){','function competitionRecharge(n){n=Math.max(1,Math.min(8,Math.round(n)||1));if(n===1)return 10;if(n<=2)return 1.7;if(n<=4)return 1.3;if(n<=6)return .95;return .70;}\nwindow.TTRRacePickups=Object.freeze({respawnSeconds,competitionRecharge,previewSeconds:.4,create(deps){');
 const helper=fs.readFileSync(path.join(__dirname,'../site/js/09c-race-pickup-logic.js'),'utf8').split('// RC29_MULTI_PICKUP_BEGIN')[1]?.split('// RC29_MULTI_PICKUP_END')[0];
 if(!helper)throw Error('Missing multi-pickup geometry adapter');
 rep('window.TTRRacePickups=Object.freeze({',helper+'window.TTRRacePickups=Object.freeze({expandStations,multiRecharge,');
 rep('const race=getRace();\n // Pickup collision','const race=getRace();\n if(race.multiPickupV1&&(c.done||c.eliminated||c.boxTransit>0||c.tableFalling>0||c.bridgeFalling>0||c.onBridge||c.deskBridge||c.seasonBranch||c.sofaBranch))return;\n // Pickup collision');

 rep('const {getRace,circleRotatedRect,pickupType,K,SND}=deps;','const {getRace,getOnlineSession,circleRotatedRect,pickupType,K,SND}=deps;');
 rep("if(c===race.player||race.mode==='online'||race.r40Network){const why", "if(race.powerBalanceV1||c===race.player||race.mode==='online'||race.r40Network){const why");
 rep('car:c.id,lap:c.lapsCompleted+1,box:i,reason:why,cool:',"car:c.id,...(race.powerBalanceV1?{driver:race.mode==='online'||race.r40Network?(getOnlineSession?.()?.members?.[c.id]?'human':'cpu'):(c===race.player?'human':'cpu'),preview:!race.multiPickupV1&&p.cool>0&&p.cool<=.4}:{}),lap:c.lapsCompleted+1,box:i,reason:why,cool:");
 rep("p.cool=(race.mode==='trial'||race.mode==='online'||race.r40Network)?K.pickupRespawnSeconds(race.cars.length):respawnSeconds(n);", "p.cool=race.multiPickupV1?multiRecharge(race.cars.length):race.powerBalanceV1?competitionRecharge(n):(race.mode==='trial'||race.mode==='online'||race.r40Network)?K.pickupRespawnSeconds(race.cars.length):respawnSeconds(n);");
 rep('c.pickupsCollected=(c.pickupsCollected||0)+1;if(c===race.player)', "c.pickupsCollected=(c.pickupsCollected||0)+1;if(race.powerBalanceV1){const cov=race.pickupCoverage??={};const key=(race.elim?.round??0)+':'+(c.lapsCompleted+1);if(cov[key]||Object.keys(cov).length<128){const row=cov[key]??=Array(race.cars.length).fill(0);row[c.id]++;}}if(c===race.player)");
 return s;
};
