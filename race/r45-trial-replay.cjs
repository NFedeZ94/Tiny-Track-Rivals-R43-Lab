'use strict';
// Independently replay the actual scene-specific root 3D trial, never client times/positions.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),crypto=require('node:crypto');
const {browser}=require('./r45-pageless.cjs');
const {CAMERA,validRuns}=require('./r45-career-replay.cjs');
const {traceReview}=require('./r45-automation-review.cjs');
const quicker=require('./r45-rc12-engine-patch.cjs');
const VERSION='r45-trial-palco-r4-v1',FIXED_VERSION='r45-trial-palco-r4-v2',SITE=path.join(__dirname,'../site');
const TRACKS=['colazione-turbo','box-di-biliardo','desk-drift'];
const validScene=(track,version)=>TRACKS.includes(track)||track==='garage-grid'&&version===FIXED_VERSION;
const seedFor=(track,car,version=VERSION)=>crypto.createHash('sha256').update(JSON.stringify([version,track,car])).digest().readUInt32LE(0);
const read=name=>fs.readFileSync(path.join(SITE,name),'utf8');
let compiled;
function scripts(){
 if(compiled)return compiled;
 const all=[...read('index.html').matchAll(/<script src="(js\/[^"?]+)/g)].map(m=>m[1]),end=all.indexOf('js/06-game-legacy.js');
 if(all[0]!=='js/steady-math.js'||end<0)throw Error('Unexpected game page');
 const load=name=>new vm.Script(quicker(path.basename(name),read(name)),{filename:name});
 const names='const '+['Math','Number','Object','Array','Map','Set','WeakMap','JSON','performance'].map(n=>n+'=globalThis.'+n).join()+';';
 return compiled=[load(all[0]),new vm.Script(names),new vm.Script(CAMERA),...all.slice(1,end+1).map(load)];
}
function open(track,car,view={w:926,h:428},version=VERSION){
 if(![VERSION,FIXED_VERSION].includes(version)||!validScene(track,version)||typeof car!=='string')return null;
 const page=browser(view);page.TTR_PAGELESS=true;
 for(const s of scripts())s.runInContext(page,{timeout:20000});
 const engine=page.TTRTrialReplay;
 if(!engine.start({track,car,seed:seedFor(track,car,version),version}))return null;
 return {page,race:engine.race,run:engine.run,result:()=>JSON.parse(JSON.stringify(engine.race().trialSession.result()))};
}
function verify({track,car,version,trace}={}){
 if(![VERSION,FIXED_VERSION].includes(version)||!validScene(track,version)||!validRuns(trace))return {valid:false,reason:'invalid_input'};
 const game=open(track,car,undefined,version);if(!game)return {valid:false,reason:'invalid_car'};
 const {ticks,over}=game.run(trace),result=game.result();
 if(over||!result||result.laps.length!==3||!Number.isFinite(result.total)||result.total<=0||result.total>600||!result.ghost)return {valid:false,reason:over?'trailing_input':'unfinished',ticks};
 return {valid:true,version,track,car,event:null,ms:Math.round(result.total*1000),ghost:result.ghost,automation:traceReview(trace.map(([n,s,b])=>[n,s/8,b])),ticks};
}
module.exports={open,verify,seedFor,VERSION,FIXED_VERSION};
