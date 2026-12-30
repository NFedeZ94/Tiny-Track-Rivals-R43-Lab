'use strict';
// Experimental policy: only trusted replay results can be passed to award().
// Local claims are scheduling hints, never authoritative rewards.
const STARTERS=['scatto','tuono','polvere','lampo'], RULESET='R45-DRIVING-C6';
function configFor(C,state,{index,boss=false,car}={}){
 if(typeof boss!=='boolean'||typeof car!=='string'||![...STARTERS,...C.legacyProofEarned(state)].includes(car)||boss&&car==='neon')return null;
 const e=C.event(state,index,boss);return e?{...e,car,ruleset:RULESET}:null;
}
function hints(C,certified,localBefore,localAfter){
 const before=C.normalize(localBefore),after=C.normalize(localAfter),server=C.normalize(certified);
 return {medals:Object.keys(after.medals).filter(k=>!before.medals[k]&&!server.medals[k]),final:after.finalWon&&!before.finalWon&&!server.finalWon};
}
function useful(h){return h.medals.length>0||h.final===true;}
function award(C,state,config,record){
 const expected=configFor(C,state,config);
 if(!expected||Object.keys(expected).some(k=>config[k]!==expected[k]))return {accepted:false,reason:'prerequisite'};
 if(!record||record.trackIndex!==config.index||record.trackId!==config.trackId||record.boss!==config.boss||record.carId!==config.car||record.racerCount!==config.racers||record.laps!==config.laps)return {accepted:false,reason:'invalid_record'};
 const out=C.applyResult(state,record);
 if(!out.accepted)return {accepted:false,reason:'invalid_record'};
 if(!out.newMedals.length&&!out.newUnlocks.length)return {accepted:true,changed:false,state:C.normalize(state),newMedals:[],newUnlocks:[]};
 const next=C.normalize(out.state);next.pendingUnlocks=[];next.lastEarned=[];
 return {accepted:true,changed:true,state:next,newMedals:[...out.newMedals],newUnlocks:[...out.newUnlocks]};
}
module.exports={configFor,hints,useful,award};
