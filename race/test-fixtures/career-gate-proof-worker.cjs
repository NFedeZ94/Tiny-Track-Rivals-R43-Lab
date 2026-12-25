'use strict';
// TEST FIXTURE ONLY: exercise real SQLite and server settlement/scene checks without playing a race.
// This file is never the default worker. Actual replay tests use r45-career-proof-worker.cjs.
const {parentPort,workerData}=require('node:worker_threads');
const {config,trace}=workerData.job;
const fields=['respawns','failed','shortcuts','boxPasses','pickups','ballHits','oilHits','coneHits','cableHits','environmentContacts'];
const counters=Object.fromEntries(fields.map(k=>[k,0])),record={mode:'career',finished:true,careerVersion:2,eventMode:config.eventMode,trackId:config.trackId,trackIndex:config.index,boss:config.boss,carId:config.car,racerCount:config.racers,place:1,laps:config.laps,...counters};
if(config.scene)record.scene=config.scene;
// The only intentionally imitated replay error: a worker sends the wrong scene for the new configuration.
if(trace[0][1]===1)record.scene='palco-r4';
if(trace[0][1]===2)delete record.scene;
if(config.eventMode==='elimination'){
 record.playerId=0;record.scores=Array(config.racers).fill(0);record.scores[0]=config.goal;
 record.roundRows=Array.from({length:config.goal},()=>({winner:0,order:[...Array.from({length:config.racers-1},(_,i)=>i+1),0],...counters}));
}
parentPort.postMessage({valid:true,record,ticks:1});
