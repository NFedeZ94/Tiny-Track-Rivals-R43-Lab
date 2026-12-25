/* Tiny Track Rivals — Fase 7: logica di gara estratta senza alterare gli algoritmi.
 * Script classico: dipendenze iniettate dalla closure del legacy, nessuno stato globale di gara duplicato. */
(()=>{'use strict';
window.TTRRacePowerups=Object.freeze({create(deps){
  const {getRace,getOnlineSession,onlineSend,SND,clawTarget,props,distance,showHint,t}=deps;

function useItem(c){
 const race=getRace(),onlineSession=getOnlineSession();
if(!c||!c.item||c.done)return;
 if(race?.mode==='online'&&onlineSession&&!onlineSession.host&&c===race.player){onlineSend({type:'action',action:'item'});return;}const type=c.item;c.item=null;
 if(c===race.player&&(race.mode==='career'||race.certifiedCareer)&&race.careerStats&&Object.prototype.hasOwnProperty.call(race.careerStats,{turbo:'turbos',oil:'oils',claw:'claws'}[type]))race.careerStats[{turbo:'turbos',oil:'oils',claw:'claws'}[type]]++;
 if(type==='turbo'){const normal=['race','elimination','online'].includes(race.mode)&&!race.careerV2&&!race.certifiedCareer&&!race.proof&&(!race.tutorial||!!race.regole3d)&&!race.r28?.cup&&!onlineSession?.career&&!onlineSession?.r35Event;c.boost=normal?(race.powerBalanceV1?1.35:1.20):1.05;if(c===race.player)SND.sfx('turbo');}
 if(type==='oil'){let x=c.x-Math.cos(c.a)*56,y=c.y-Math.sin(c.a)*56;race.oils.push({x,y,t:9,r:34,owner:c.id,phase:Math.random()*6.28});if(c===race.player)SND.sfx('oil');}
 if(type==='claw'){
   const audit=race.regole3d&&onlineSession?.host&&onlineSession?.members[c.id]?{}:null;
   const target=clawTarget(c,race.cars,props,race.clawRangeV2?280:race.powerBalanceV1?184:162,.30,audit);
   if(target){c.claw=race.clawPassV1?2.4:1.28;c.clawPassSide=0;c.clawTarget=target;c.clawStartDist=distance(c,target);if(c===race.player)SND.sfx('claw');}
   else if(c===race.player){SND.sfx('clawFail');}
   return {clawEngaged:!!target,...(audit?{clawCheck:audit}:{})};
 }
}
 return Object.freeze({useItem});
}});
})();
