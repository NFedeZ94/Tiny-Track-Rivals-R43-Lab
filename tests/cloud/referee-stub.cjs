'use strict';
// Stands in for the replayer in the account tests: the length of the first command says how the race went.
const {parentPort,workerData}=require('node:worker_threads');
const {config:c,trace}=workerData.job,code=trace[0][0];
const RESULT={win:1,second:2,invalid:3,crash:4,slow:5};
function record(place){
  const zero=Object.fromEntries(['respawns','failed','shortcuts','boxPasses','pickups','ballHits','oilHits','coneHits','cableHits',
    'environmentContacts'].map(k=>[k,0]));
  const base={mode:'career',finished:true,careerVersion:2,eventMode:c.eventMode,laps:c.laps,place,racerCount:c.racers,trackIndex:c.index,
    trackId:c.trackId,boss:c.boss,carId:c.car,opponentId:'neon',turbos:0,oils:0,claws:0,...zero};
  if(c.eventMode==='race')return {...base,shortcuts:6,pickups:3,labRack:3,labGlass:3,boxPasses:3,cableHits:3,
    lapRows:[1,2,3].map(lap=>({lap,shortcuts:2,boxPasses:1,labRack:1,labGlass:1,pickups:1,cableHits:1}))};
  const winner=place===1?0:1,rivals=Array.from({length:c.racers},(_,i)=>i).filter(i=>i!==winner);
  const order=place===1?[...rivals,0]:[...rivals.filter(i=>i),0,winner];
  const round={...zero,shortcuts:1,boxPasses:1,pickups:2},total=Object.fromEntries(Object.entries(round).map(([k,v])=>[k,v*c.goal]));
  return {...base,...total,playerId:0,scores:Array.from({length:c.racers},(_,i)=>i===winner?c.goal:0),
    roundRows:Array.from({length:c.goal},()=>({winner,order,...round}))};
}
if(code===RESULT.crash)throw Error('The replayer fell over');
if(code!==RESULT.slow)parentPort.postMessage(code===RESULT.invalid?{valid:false,reason:'unfinished',ticks:code}
  :{valid:true,record:record(code===RESULT.win?1:2),ticks:code,automation:null});
else setInterval(()=>{},1000);
