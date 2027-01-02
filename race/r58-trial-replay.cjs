'use strict';
// Replay frozen R51 source for versioned R58 career specialties; scene versions identified
// by ttrCurrentTrialScene/site. Existing public record verifiers are unchanged.
const vm=require('node:vm'),path=require('node:path');
const {browser}=require('./r45-pageless.cjs');
const {CAMERA}=require('./r45-career-replay.cjs');
const {seedFor}=require('./r45-trial-replay.cjs');
const {read}=require('./replay-source.cjs');
const quicker=require('./r45-rc12-engine-patch.cjs');
const scripts=()=>{const rev='r51',all=[...read('index.html',rev).matchAll(/<script src="(js\/[^"?]+)/g)].map(m=>m[1]),end=all.indexOf('js/06-game-legacy.js');if(end<1)throw Error('Missing current engine');const load=name=>new vm.Script(quicker(path.basename(name),read(name,rev)),{filename:name});return [load(all[0]),new vm.Script('const '+['Math','Number','Object','Array','Map','Set','WeakMap','JSON','performance'].map(n=>n+'=globalThis.'+n).join()+';'),new vm.Script(CAMERA),...all.slice(1,end+1).map(load)];};
let cached;
function open(track,car,view,version){
 const page=browser(view);page.TTR_PAGELESS=true;page.TTR_R39_ROSTER=true;
 for(const s of cached??=scripts())s.runInContext(page,{timeout:20000});
 const engine=page.TTRTrialReplay;if(!engine.start({track,car,version,seed:seedFor(track,car,version)}))return null;
 return {page,race:engine.race,run:engine.run,result:()=>JSON.parse(JSON.stringify(engine.race().trialSession.result()))};
}
module.exports={open};
