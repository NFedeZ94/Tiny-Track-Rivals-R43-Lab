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
const {read}=require('./replay-source.cjs');
const LOCAL='r45-trial-r11-local-v1',R19_LOCAL='r45-trial-r19-local-v1',R21_LOCAL='r45-trial-r21-chat-tracks-v1',R22_LOCAL='r45-trial-r22-low-curbs-v1',R23_LOCAL='r45-trial-r23-polish-v1',R24_LOCAL='r45-trial-r24-market-cart-v1',R24_CURB_LOCAL='r45-trial-r24-curb-spacing-v1',R24_BOX_LOCAL='r45-trial-r24-billiard-unique-v1',R29_BATH_LOCAL='r45-trial-r29-bagno-v1',R33_MARKET_LOCAL='r45-trial-r33-market-v1',R34_SOFA_LOCAL='r45-trial-r34-sofa-v1',R41_PLAYROOM_LOCAL='r45-trial-r41-playroom-v1',R42_GARDEN_LOCAL='r45-trial-r42-garden-rocks-v1',R43_LAUNDRY_LOCAL='r45-trial-r43-laundry-v1',R44_LOCAL='r45-trial-r44-polish-v1',R45_TERRAZZA_LOCAL='r45-trial-r45-terrazza-v1',R46_LAB_LOCAL='r45-trial-r46-laboratorio-v1',R51_BATH_LOCAL='r45-trial-r51-bagno-v1',R24_CURB_TRACKS=['sofa-loop','playroom-panic','laundry-slide','terrazza-veloce','lab-finale'],R22_TRACKS=['giardino-mini-gp','market-rush','sofa-loop','playroom-panic','laundry-slide','terrazza-veloce','lab-finale'],R21_TRACKS=['garage-grid','giardino-mini-gp'],R11_TRACKS=['bagno-sprint','garage-grid','giardino-mini-gp','market-rush','sofa-loop','playroom-panic','laundry-slide','terrazza-veloce','lab-finale'];
const compiled=new Map();
function scripts(rev='rc33'){
 if(compiled.has(rev))return compiled.get(rev);
 const all=[...read('index.html',rev).matchAll(/<script src="(js\/[^"?]+)/g)].map(m=>m[1]),end=all.indexOf('js/06-game-legacy.js');
 if(all[0]!=='js/steady-math.js'||end<0)throw Error('Unexpected game page');
 const load=name=>new vm.Script(quicker(path.basename(name),read(name,rev)),{filename:name});
 const names='const '+['Math','Number','Object','Array','Map','Set','WeakMap','JSON','performance'].map(n=>n+'=globalThis.'+n).join()+';';
 const allScripts=[load(all[0]),new vm.Script(names),new vm.Script(CAMERA),...all.slice(1,end+1).map(load)];compiled.set(rev,allScripts);return allScripts;
}
function open(track,car,view={w:926,h:428},version=VERSION){
 if((version===R51_BATH_LOCAL?track!=='bagno-sprint':version===R46_LAB_LOCAL?track!=='lab-finale':version===R45_TERRAZZA_LOCAL?track!=='terrazza-veloce':version===R44_LOCAL?!['bagno-sprint','giardino-mini-gp','laundry-slide'].includes(track):version===R43_LAUNDRY_LOCAL?track!=='laundry-slide':version===R42_GARDEN_LOCAL?track!=='giardino-mini-gp':version===R41_PLAYROOM_LOCAL?track!=='playroom-panic':version===R34_SOFA_LOCAL?track!=='sofa-loop':version===R33_MARKET_LOCAL?track!=='market-rush':version===R29_BATH_LOCAL?track!=='bagno-sprint':version===R24_LOCAL?track!=='market-rush':version===R24_CURB_LOCAL?!R24_CURB_TRACKS.includes(track):version===R24_BOX_LOCAL?track!=='box-di-biliardo':(version===R22_LOCAL||version===R23_LOCAL)?!R22_TRACKS.includes(track):version===R21_LOCAL?!R21_TRACKS.includes(track):version===R19_LOCAL?track!=='sofa-loop':version===LOCAL?!R11_TRACKS.includes(track):![VERSION,FIXED_VERSION].includes(version)||!validScene(track,version))||typeof car!=='string')return null;
 const page=browser(view);page.TTR_PAGELESS=true;
 for(const s of scripts(version===R51_BATH_LOCAL?'r51':version===R46_LAB_LOCAL?'r46':version===R45_TERRAZZA_LOCAL?'r45':version===R44_LOCAL?'r44':version===R43_LAUNDRY_LOCAL?'r43':version===R42_GARDEN_LOCAL?'r42':version===R41_PLAYROOM_LOCAL?'r41':version===R34_SOFA_LOCAL?'r34':version===R33_MARKET_LOCAL?'r33':version===R29_BATH_LOCAL?'r29':[R24_LOCAL,R24_CURB_LOCAL,R24_BOX_LOCAL].includes(version)?'r24':version===R23_LOCAL?'r23':version===R22_LOCAL?'r22':version===R21_LOCAL?'r21':version===R19_LOCAL?'r19':version===LOCAL?'r11':'rc33'))s.runInContext(page,{timeout:20000});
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
