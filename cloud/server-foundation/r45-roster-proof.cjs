'use strict';
// R39 is a staged, explicit Career contract. It cannot be activated by JSON supplied
// by a client or merely by installing catalogue assets. A matched frozen replay must exist.
const {R39,r39Ready,validCareerScene}=require('../../race/r45-career-replay.cjs');
const initial=Object.freeze(['scatto','tuono','polvere','turbovan']), retired=new Set(['aero','roccia']);
const enabled=process.env.TTR_R39_ROSTER==='1'&&r39Ready();
function currentCars(C,state,active=enabled){return [...new Set([...initial,...C.earned(state,active)])];}
function proofCars(C,state,scene,track,active=enabled){
 if(scene===R39)return active&&validCareerScene(scene,track)?currentCars(C,state,true):[];
 // Old proofs remain tied to the old scene and old medal slots even after retirement.
 if(!validCareerScene(scene,track))return [];
 return [...new Set([...initial,...C.legacyProofEarned(state)])];
}
module.exports={R39,enabled,currentCars,proofCars,retired};
