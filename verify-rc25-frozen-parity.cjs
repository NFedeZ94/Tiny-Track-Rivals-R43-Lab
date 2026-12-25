'use strict';
// All frozen 2.5D maps, no negotiated changes. Same seed and exact states,
// compare with immutable RC24. Does not claim phone or production testing.
const A=require('node:assert/strict'),vm=require('node:vm'),path=require('node:path');
if(!process.argv[2])throw Error('Usage: node verify-rc25-frozen-parity.cjs <RC24 checkout>');
const New=require('./race/engine.cjs'),Old=require(path.resolve(process.argv[2],'race/engine.cjs'));
const seed=()=>new vm.Script('Math.random=(()=>{let s=81031;return ()=>((s=(Math.imul(s,1664525)+1013904223)|0)>>>0)/4294967296})()');
const fac=E=>E.makeFactory([seed(),...E.loadScripts()]);
let total=0;
for(const track of New.TRACKS)for(const elimination of [false,true]){
 const cfg={track,capacity:4,members:[{slot:0,car:0},{slot:1,car:1}],gridSlots:[2,0,3,1],elimination,cpuDifficulty:'medium'};
 const a=fac(Old)(cfg),b=fac(New)(cfg);let snapshots=0;
 function check(){A.deepEqual(JSON.parse(JSON.stringify(b.state())),JSON.parse(JSON.stringify(a.state())),track+'/'+elimination+'/'+snapshots);snapshots++;total++}
 check();a.step(60);b.step(60);check();a.loaded();b.loaded();for(let j=0;j<20;j++){for(let k=0;k<2;k++){const command={gas:true,brake:false,steer:(j%3-1)*(k?-1:1)};a.input(k,command);b.input(k,command);}a.step(30);b.step(30);check();}
 console.log(track,elimination?'elimination':'race',snapshots,'identical snapshots');
}
console.log('TOTAL',total);
