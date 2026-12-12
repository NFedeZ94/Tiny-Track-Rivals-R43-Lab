'use strict';
const {parentPort,workerData}=require('node:worker_threads'),vm=require('node:vm');
const {validTrace,passed}=require('./r45-license-rules.cjs');
const {loadScripts,makeFactory,roster}=require('./engine.cjs');
function verify({config,seed,trace}){
 if(!validTrace(trace)||!Number.isInteger(seed)||seed<0||seed>0xffffffff)throw Error('Invalid trace');
 const car=roster().findIndex(x=>x.id===config.car);if(car<0)throw Error('Invalid car');
 const random=new vm.Script(`{let s=${seed>>>0};Math.random=()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296;};}`);
 const sim=makeFactory([random,...loadScripts()])({track:config.trackId,capacity:config.racers,members:[{slot:0,car}],career:config,cpuDifficulty:'hard'});sim.loaded();let ticks=0;
 for(const [n,steer,brake,item] of trace){for(let i=0;i<n;i++){sim.input(0,{steer,gas:true,brake:!!brake});if(i===0&&item)sim.item(0);if(sim.step(1)!==1)return {valid:false,ticks};ticks++;} }
 const record=sim.careerResult();return {valid:passed(record,config),record,ticks};
}
if(parentPort)try{parentPort.postMessage(verify(workerData));}catch(e){parentPort.postMessage({error:String(e.message).slice(0,200)});}
module.exports={verify};
