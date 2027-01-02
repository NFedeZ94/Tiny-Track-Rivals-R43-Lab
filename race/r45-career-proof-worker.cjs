'use strict';
// Experimental isolated verifier. Trusted caller supplies canonical config and seed.
// This module cannot write the database or accept a claimed record.
const vm=require('node:vm'),path=require('node:path'),{parentPort,workerData}=require('node:worker_threads');
const {validTrace}=require('./r45-license-rules.cjs');
const {traceReview}=require('./r45-automation-review.cjs');
function verify(stage,{config,seed,trace}){
 // The Career of today (version 2) is replayed with the files of the phone.
 if(config?.careerVersion===2)return require('./r45-career-replay.cjs').verify({config,seed,trace});
 if(!config||config.ruleset!=='R45-DRIVING-C6'||config.laps!==3||![2,4,6,8].includes(config.racers)||!Number.isInteger(seed)||seed<0||seed>0xffffffff||!validTrace(trace))return {valid:false,reason:'invalid_input'};
 const {makeFactory,loadScripts,roster,TRACKS}=require(stage?path.join(stage,'server/race/engine.cjs'):'./engine.cjs');
 const car=roster().findIndex(x=>x.id===config.car);
 if(car<0||TRACKS[config.index]!==config.trackId||typeof config.boss!=='boolean'||(config.boss&&(config.index!==11||config.racers!==2||config.car==='neon'))||(!config.boss&&config.racers!==[4,6,8][Math.floor(config.index/4)]))return {valid:false,reason:'invalid_config'};
 const random=new vm.Script(`{let s=${seed>>>0};Math.random=()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296;};}`);
 const sim=makeFactory([random,...loadScripts()])({track:config.trackId,capacity:config.racers,members:[{slot:0,car}],career:config,cpuDifficulty:'hard'});sim.loaded();let ticks=0;
 for(const [n,steer,brake,item] of trace)for(let i=0;i<n;i++){
  sim.input(0,{steer,gas:true,brake:!!brake});if(item&&i===0)sim.item(0);
  if(sim.step(1)!==1)return {valid:false,reason:'trailing_input',ticks};ticks++;
 }
 const record=sim.careerResult();return record?{valid:true,record,ticks,automation:traceReview(trace)}:{valid:false,reason:'unfinished',ticks};
}
if(parentPort)try{const job=workerData.job;if(job.config?.missionOrder===58){parentPort.postMessage(require('./r58-career-replay.cjs').verify(job));}else if(job.config?.kind==='trial'){const r=require('./r45-trial-verifier.cjs').verify({...job.config,trace:job.trace});if(!job.config.event)delete r.ghost;parentPort.postMessage(r);}else parentPort.postMessage(verify(workerData.stage,job));}catch(e){parentPort.postMessage({valid:false,error:String(e.message).slice(0,200)});}
module.exports={verify};
