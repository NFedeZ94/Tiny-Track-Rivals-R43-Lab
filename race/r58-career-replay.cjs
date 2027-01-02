'use strict';
// R58 uses archived R51 simulation or the previously validated physical trial version.
// No client time, finishing order, claimed medal or coordinates are trusted.
const L=require('../site/js/r58-legend-rules.js');
const Career=require('./r45-career-replay.cjs'),Trial=require('./r58-trial-replay.cjs');
const {traceReview}=require('./r45-automation-review.cjs');
function verify({config,seed,trace}={}){
 if(config?.missionOrder!==58||config.ruleset!=='R45-DRIVING-C6'||config.scene!==Career.R51||!Career.validRuns(trace)||!Career.validView(config.view))return {valid:false,reason:'invalid_input'};
 const legend=L.byId(config.careerEvent);if((config.legend===true||legend)&&(!legend||config.legend!==true||legend.car!==config.car||legend.index!==config.index||legend.kind!==config.kind))return {valid:false,reason:'invalid_config'};
 if(config.kind==='trial'){
  if(legend&&(legend.kind!=='trial'||legend.version!==config.version||legend.targetMs!==config.targetMs))return {valid:false,reason:'invalid_config'};
  const game=Trial.open(config.trackId,config.car,{w:926,h:428},config.version);if(!game)return {valid:false,reason:'invalid_config'};
  const {ticks,over}=game.run(trace),r=game.result();if(over||!r||r.laps.length!==3||!r.ghost)return {valid:false,reason:over?'trailing_input':'unfinished',ticks};
  const lapMs=r.laps.map(l=>Math.round(l.time*1000)),ms=Math.round(r.total*1000),respawns=game.race().player.shortcutRespawns||0;
  if(!lapMs.every(x=>Number.isSafeInteger(x)&&x>0)||Math.abs(lapMs.reduce((a,b)=>a+b,0)-ms)>2)return {valid:false,reason:'invalid_record',ticks};
  return {valid:true,receipt:{track:config.trackId,car:config.car,version:config.version,ms,lapMs,respawns},ticks,automation:traceReview(trace.map(([n,s,b])=>[n,s/8,b]))};
 }
 if(!Number.isInteger(seed)||seed<0||seed>0xffffffff||!Career.validGrid(config.grid)||!Career.validCareerScene(config.scene,config.trackId)||!Career.r39Ready())return {valid:false,reason:'invalid_config'};
 const base=Career.event(config.index,config.boss),rival=config.careerEvent?.startsWith('rival-');
 if(!base)return {valid:false,reason:'invalid_config'};
 const expected=legend?L.raceConfig(config.careerEvent,base):rival?{...base,eventMode:'race',racers:2,laps:3,goal:0,forcedCar:config.car}:base;
 if(!expected||Object.keys(expected).some(k=>expected[k]!==config[k]))return {valid:false,reason:'invalid_config'};
 const game=Career.open({config,seed});if(!game)return {valid:false,reason:'invalid_config'};
 const {ticks,over}=game.run(trace),r=game.record(),race=game.race();
 if(over||!r||r.scene!==config.scene)return {valid:false,reason:over?'trailing_input':'unfinished',ticks};
 const order=Array.from(race.mode==='elimination'?Array.from({length:r.racerCount},(_,i)=>i).sort((a,b)=>r.scores[b]-r.scores[a]||r.roundRows.at(-1).order.indexOf(b)-r.roundRows.at(-1).order.indexOf(a)):game.page.TTRClassification.freeze(race).map(c=>c.id));
 if(order.length!==config.racers||order.indexOf(0)+1!==r.place)return {valid:false,reason:'invalid_record',ticks};
 return {valid:true,receipt:{record:r,order},ticks,automation:traceReview(trace.map(([n,s,b])=>[n,s/8,b]))};
}
module.exports={verify};
