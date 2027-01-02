'use strict';
// CARRIERA ONLINE R1. Who may race what, and what a replayed race is worth. The rules are the phone's own file; the medals are the certified ones.
const vm=require('node:vm'),fs=require('node:fs'),path=require('node:path');
const Roster=require('./r45-roster-proof.cjs');
const {CAREER_GATE_SCENE,CAREER_FIXED_SCENE,validCareerScene,R51}=require('../../race/r45-career-replay.cjs');
const RULES='site/js/08-career-core.js',box=vm.createContext({TTR_R39_ROSTER:Roster.enabled});
vm.runInContext(fs.readFileSync(path.join(__dirname,'../..',RULES),'utf8'),box,{filename:RULES});
vm.runInContext(fs.readFileSync(path.join(__dirname,"../../site/js/r56-career-progression.js"),"utf8"),box);
vm.runInContext(fs.readFileSync(path.join(__dirname,"../../site/js/r58-legend-rules.js"),"utf8"),box);
vm.runInContext(fs.readFileSync(path.join(__dirname,"../../site/js/r58-career-cups.js"),"utf8"),box);
const C=box.TTRCareerCore,KINDS=['race','challenge','mastery'],plain=x=>JSON.parse(JSON.stringify(x));
function configFor(state,{index,boss=false,car,view,grid,scene,mission,missionOrder}={},active=Roster.enabled){
 const modern=mission!==undefined||missionOrder!==undefined;
 if(modern&&(!active||missionOrder!==56||scene!==R51))return null;
 const e=typeof boss==='boolean'?(modern?C.missionEvent(state,index,boss,mission):C.event(state,index,boss)):null;if(!e||boss&&car==='neon'||Roster.withGarage(scene)&&!active||!validCareerScene(scene,e.trackId))return null;
 return (e.forcedCar?car===e.forcedCar:Roster.proofCars(C,state,scene,e.trackId,active).includes(car))?{...plain(e),car,view:{w:view.w,h:view.h},grid}:null;
}
// Nothing more to win in this event.
function complete(state,{index,boss,mission,missionOrder}){if(missionOrder===56&&!boss)return state.medals[index+':'+mission]===true;return boss?state.finalWon===true:KINDS.every(k=>state.medals[index+':'+k]);}
// "record" is the server's own, out of the replay.
function award(state,config,record,active=Roster.enabled){
 const now=configFor(state,config,active);
 if(!now||Object.keys(now).some(k=>JSON.stringify(now[k])!==JSON.stringify(config[k])))return {accepted:false,reason:'prerequisite'};
 const same=record?.careerVersion===2&&record.trackIndex===config.index&&record.boss===config.boss&&record.carId===config.car&&
  validCareerScene(config.scene,config.trackId)&&
  (!([CAREER_GATE_SCENE,CAREER_FIXED_SCENE,C.R11_SCENE,C.R19_SCENE,C.R21_SCENE,C.R22_SCENE,C.R23_SCENE,C.R24_MARKET_SCENE,C.R24_CURB_SCENE,C.R24_BOX_SCENE,C.R29_BATH_SCENE,C.R33_MARKET_SCENE,C.R34_SOFA_SCENE,C.R35_CAREER_SCENE,C.R39_CAREER_SCENE,C.R40_CAREER_SCENE,C.R41_CAREER_SCENE,C.R42_CAREER_SCENE,C.R43_CAREER_SCENE,C.R44_CAREER_SCENE,C.R45_CAREER_SCENE,C.R46_CAREER_SCENE,C.R51_CAREER_SCENE].includes(config.scene)||[CAREER_GATE_SCENE,CAREER_FIXED_SCENE,C.R11_SCENE,C.R19_SCENE,C.R21_SCENE,C.R22_SCENE,C.R23_SCENE,C.R24_MARKET_SCENE,C.R24_CURB_SCENE,C.R24_BOX_SCENE,C.R29_BATH_SCENE,C.R33_MARKET_SCENE,C.R34_SOFA_SCENE,C.R35_CAREER_SCENE,C.R39_CAREER_SCENE,C.R40_CAREER_SCENE,C.R41_CAREER_SCENE,C.R42_CAREER_SCENE,C.R43_CAREER_SCENE,C.R44_CAREER_SCENE,C.R45_CAREER_SCENE,C.R46_CAREER_SCENE,C.R51_CAREER_SCENE].includes(record.scene)||config.trackId==='desk-drift')||record.scene===config.scene);
 const out=same?C.applyResult(state,config.missionOrder===56?{...record,missionOrder:56,mission:config.mission}:record,active):null;if(!out?.accepted)return {accepted:false,reason:'invalid_record'};
 const newMedals=[...out.newMedals],newUnlocks=[...out.newUnlocks],changed=newMedals.length+newUnlocks.length>0;
 const next=changed?C.normalize(out.state,active):C.normalize(state,active);next.pendingUnlocks=[];next.lastEarned=[];
 return {accepted:true,changed,state:plain(next),newMedals,newUnlocks};
}
const forced=index=>C.event({version:3,medals:Object.fromEntries(Array.from({length:36},(_,i)=>[Math.floor(i/3)+':'+KINDS[i%3],true]))},index)?.forcedCar||null;
module.exports={configFor,complete,award,forced};
