'use strict';
// Exact snapshot equivalence to RC29 for both old and new powerup capabilities.
// Usage: node verify-moving-dpad-parity-rc30.cjs /path/to/RC29
const A=require('node:assert/strict'),vm=require('node:vm'),path=require('node:path');
const old=process.argv[2];if(!old)throw Error('Missing RC29 checkout');
const seed=()=>new vm.Script('Math.random=(()=>{let s=81031;return ()=>((s=(Math.imul(s,1664525)+1013904223)|0)>>>0)/4294967296})()');
let total=0;
for(const file of ['engine.cjs','r45-palco-engine.cjs']){
 const New=require('./race/'+file),Old=require(path.resolve(old,'race',file));
 const nf=New.makeFactory([seed(),...New.loadScripts()]),of=Old.makeFactory([seed(),...Old.loadScripts()]);
 for(const track of New.TRACKS)for(const elimination of [false,true])for(const rc29 of [false,true]){
  const cfg={track,capacity:4,members:[{slot:0,car:0},{slot:1,car:1}],gridSlots:[2,0,3,1],elimination,cpuDifficulty:'medium',multiPickupV1:rc29,shieldV1:rc29,clawChargesV1:rc29,powerBalanceV1:true,clawRangeV2:true,clawPassV1:true,deskPowerV1:track==='desk-drift',fixedCurbsV1:file==='r45-palco-engine.cjs',roadReturnV1:file==='r45-palco-engine.cjs',drivingV2:file==='r45-palco-engine.cjs'};
  const a=of(cfg),b=nf(cfg);let count=0;
  function check(){A.deepEqual(JSON.parse(JSON.stringify(b.state())),JSON.parse(JSON.stringify(a.state())),file+'/'+track+'/'+elimination+'/'+rc29+'/'+count);count++;total++}
  check();a.step(60);b.step(60);check();a.loaded();b.loaded();for(let j=0;j<20;j++){for(let k=0;k<2;k++){const command={gas:true,brake:false,steer:(j%3-1)*(k?-1:1)};a.input(k,command);b.input(k,command);}a.step(30);b.step(30);check();}
  console.log(file,track,elimination?'elimination':'race',rc29?'new powerups':'legacy powerups',count,'identical snapshots');
 }
}
console.log('TOTAL',total);
