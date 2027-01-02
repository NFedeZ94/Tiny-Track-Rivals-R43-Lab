'use strict';
// R58 only. Canonical event, fixed cup grid and replay perspective are chosen by the trusted server.
const {Cups}=require('./r45-ownership.cjs'),Roster=require('./r45-roster-proof.cjs');
const {validView}=require('../../race/r45-career-replay.cjs');
const clone=x=>JSON.parse(JSON.stringify(x));
function grid(id){const p=Cups.parse(id);return p?.kind==='cup'?p.tier*4:p?.kind==='technical'?p.tier*4:0;}
function configFor(raw,{careerEvent,retryLeg=false,car,view,grid:clientGrid}={}){
 if(!Roster.enabled||typeof careerEvent!=='string'||typeof retryLeg!=='boolean'||typeof car!=='string'||!validView(view)||clientGrid!==grid(careerEvent))return null;
 const e=Cups.event(raw,careerEvent,retryLeg,car);if(!e)return null;
 return {...clone(e),ruleset:'R45-DRIVING-C6',view:{w:view.w,h:view.h},grid:clientGrid};
}
function award(raw,config,replay){
 const expected=configFor(raw,config);
 if(!expected||Object.keys(expected).some(k=>JSON.stringify(expected[k])!==JSON.stringify(config[k])))return {accepted:false,reason:'prerequisite'};
 if(replay?.valid!==true)return {accepted:false,reason:'invalid_replay'};
 const out=Cups.award(raw,config.careerEvent,config.retryLeg,config.car,replay.receipt);
 if(!out.accepted)return {accepted:false,reason:'invalid_record'};
 const next=clone(out.state);next.pendingUnlocks=[];next.lastEarned=[];
 return {...out,state:next};
}
module.exports={configFor,award,grid};
