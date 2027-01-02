/* Six optional, versioned challenges after Neon. No changed vehicle physics or seasonal economy. */
(function(root,factory){const L=factory();if(typeof module==='object'&&module.exports)module.exports=L;else root.TTRLegendRules=L;})(globalThis,()=>{
'use strict';
const list=[
 {id:'legend-colazione',index:0,car:'scatto',kind:'legend',racers:8,eventMode:'race',laps:3,goal:0,objective:'clean-win'},
 {id:'legend-bagno',index:3,car:'turbovan',kind:'trial',version:'r45-trial-r51-bagno-v1',targetMs:95000,objective:'clean-trial'},
 {id:'legend-garage',index:4,car:'turbovan',kind:'legend',racers:4,eventMode:'elimination',laps:0,goal:3,objective:'clean-rounds'},
 {id:'legend-market',index:6,car:'tuono',kind:'legend',racers:2,eventMode:'race',laps:3,goal:0,monomarca:true,objective:'duel-win'},
 {id:'legend-terrace',index:10,car:'tuono',kind:'trial',version:'r45-trial-r45-terrazza-v1',targetMs:94000,objective:'clean-trial'},
 {id:'legend-lab',index:11,car:'scatto',kind:'legend',racers:6,eventMode:'race',laps:3,goal:0,noTurbo:true,objective:'no-turbo-podium'}
].map(x=>Object.freeze({...x,legend:true,tier:2}));
const byId=id=>list.find(x=>x.id===id)||null;
const count=s=>list.filter(x=>s?.r58?.legend?.[x.id]===true).length;
const complete=s=>s?.finalWon===true&&count(s)===list.length;
const normalize=raw=>Object.fromEntries(list.filter(x=>raw?.[x.id]===true).map(x=>[x.id,true]));
function raceConfig(id,base){
 const e=byId(id);if(!e||e.kind==='trial'||!base||base.index!==e.index||base.boss!==false)return null;
 return {...base,racers:e.racers,ai:1.13,laps:e.laps,eventMode:e.eventMode,goal:e.goal,forcedCar:e.monomarca?e.car:base.forcedCar,legend:true,kind:'legend',...(e.noTurbo?{noTurbo:true}:{})};
}
function satisfied(id,r){
 const e=byId(id);if(!e||e.kind==='trial'||!r)return false;
 const clean=r.respawns===0&&r.failed===0;
 if(e.objective==='clean-win')return r.place===1&&clean;
 if(e.objective==='duel-win')return r.place===1&&r.opponentId===e.car;
 if(e.objective==='clean-rounds')return r.place<=2&&clean&&Array.isArray(r.scores)&&r.scores[r.playerId]>=2&&Array.isArray(r.roundRows)&&r.roundRows.filter(x=>x.winner===r.playerId&&x.respawns===0&&x.failed===0).length>=2;
 if(e.objective==='no-turbo-podium')return r.place<=3&&clean&&r.turbos===0;
 return false;
}
return Object.freeze({list:Object.freeze(list),byId,count,complete,normalize,raceConfig,satisfied});
});
