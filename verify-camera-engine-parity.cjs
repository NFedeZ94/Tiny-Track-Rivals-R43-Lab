const assert=require('node:assert/strict'),vm=require('node:vm'),path=require('node:path');
if(!process.argv[2])throw Error('Usage: node verify-camera-engine-parity.cjs <RC17 git worktree>');
const New=require(path.join(__dirname,'race/r45-palco-engine.cjs'));
const Old=require(path.resolve(process.argv[2],'race/r45-palco-engine.cjs'));
const factory=E=>E.makeFactory([new vm.Script('Math.random=(()=>{let s=81031;return ()=>((s=(Math.imul(s,1664525)+1013904223)|0)>>>0)/4294967296})()'),...E.loadScripts()]);
let total=0;
for(const track of Old.TRACKS)for(const elimination of [false,true]){
 const cfg={track,capacity:4,members:[{slot:0,car:0},{slot:1,car:1}],gridSlots:[2,0,3,1],elimination};
 const a=factory(Old)(cfg),b=factory(New)(cfg);let snapshots=0;
 function check(){assert.deepEqual(JSON.parse(JSON.stringify(b.state())),JSON.parse(JSON.stringify(a.state())),track+'/'+elimination+'/'+snapshots);snapshots++;total++}
 check();a.step(60);b.step(60);check();a.loaded();b.loaded();for(let j=0;j<20;j++){for(let k=0;k<2;k++){const command={gas:true,brake:false,steer:(j%3-1)*(k?-1:1)};a.input(k,command);b.input(k,command);}a.step(30);b.step(30);check();}
 console.log(track,elimination?'elimination':'race',snapshots,'identical snapshots');
}
console.log('TOTAL',total);
