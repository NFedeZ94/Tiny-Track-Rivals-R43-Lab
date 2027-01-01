'use strict';
// The garage of R39 is on when the archive of its races is complete and matches the page (TTR_R39_ROSTER=0 turns it off for tests).
// It cannot be activated by JSON supplied by a client.
const {R39,withGarage,r39Ready,validCareerScene}=require('../../race/r45-career-replay.cjs');
const initial=Object.freeze(['scatto','tuono','polvere','turbovan']), retired=new Set(['aero','roccia']);
const enabled=process.env.TTR_R39_ROSTER!=='0'&&r39Ready();
function currentCars(C,state,active=enabled){return [...new Set([...initial,...C.earned(state,active)])];}
function proofCars(C,state,scene,track,active=enabled){
 if(withGarage(scene))return active&&validCareerScene(scene,track)?currentCars(C,C.activate?C.activate(state,true):state,true):[];
 // Old proofs remain tied to the old scene and old medal slots even after retirement.
 if(!validCareerScene(scene,track))return [];
 return [...new Set([...initial,...C.legacyProofEarned(state)])];
}
module.exports={R39,withGarage,enabled,currentCars,proofCars,retired};
