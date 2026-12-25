'use strict';
const vm=require('node:vm'),crypto=require('node:crypto');
const {validTrace}=require('./r45-license-rules.cjs');
const {traceReview}=require('./r45-automation-review.cjs');
const VERSION='r45-trial-total-v1',PALCO='r45-trial-palco-r4-v1',PALCO_FIXED='r45-trial-palco-r4-v2';
const palcoTracks=['colazione-turbo','box-di-biliardo','desk-drift'];
const allowedVersion=(track,version)=>version===VERSION||version===PALCO_FIXED&&track==='garage-grid'||[PALCO,PALCO_FIXED].includes(version)&&palcoTracks.includes(track);
function seedFor(track,car,event=null){return crypto.createHash('sha256').update(JSON.stringify(event===null?[VERSION,track,car]:[VERSION,track,car,event])).digest().readUInt32LE(0);}
// No client times, coordinates, flags, ghost frames, or physics are accepted.
function verify({track,car,version,trace,event=null}={}){if([PALCO,PALCO_FIXED].includes(version)){
 if(event!==null||!allowedVersion(track,version))return {valid:false,reason:'invalid_input'};
 return require('./r45-trial-replay.cjs').verify({track,car,version,trace});
 }const E=require('./engine.cjs');if(version!==VERSION||!E.TRACKS.includes(track)||!validTrace(trace)||trace.some(r=>r[3]&&r[0]!==1))return {valid:false,reason:'invalid_input'};const idx=E.roster().findIndex(p=>p.id===car);if(idx<0)return {valid:false,reason:'invalid_car'};const seed=seedFor(track,car,event);const rng=new vm.Script(`{let s=${seed};Math.random=()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296;};}`);const sim=E.makeFactory([rng,...E.loadScripts()])({track,capacity:1,members:[{slot:0,car:idx}],trial:true});sim.loaded();let ticks=0;for(const [n,s,b,item] of trace)for(let i=0;i<n;i++){sim.input(0,{steer:s,gas:true,brake:!!b});if(item&&i===0)sim.item(0);if(sim.step(1)!==1)return {valid:false,reason:'trailing_input',ticks};ticks++;}const result=sim.trialResult();if(!result||result.laps.length!==3||!Number.isFinite(result.total)||result.total<=0||result.total>600||!result.ghost)return {valid:false,reason:'unfinished',ticks};return {valid:true,version,track,car,event,ms:Math.round(result.total*1000),ghost:result.ghost,automation:traceReview(trace),ticks};}
module.exports={VERSION,PALCO,PALCO_FIXED,allowedVersion,seedFor,verify};
