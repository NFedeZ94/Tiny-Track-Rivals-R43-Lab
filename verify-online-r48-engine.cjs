'use strict';
// R48: on the server some passages of the engine do less work (race/r48-engine-patch.cjs). The race must stay the very same, step by step: here the two run side by side with the same dice.
const test=require('node:test'),assert=require('node:assert/strict'),vm=require('node:vm'),{createHash}=require('node:crypto');
const Pageless=require('./race/r45-pageless.cjs'),plainPage=Pageless.browser;
Pageless.browser=view=>{const page=plainPage(view);vm.runInContext('(()=>{let s=77;Math.random=()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return ((t^t>>>14)>>>0)/4294967296;};})()',page);return page;};
const E=require('./race/r45-bagno-r11-online-lab.cjs'),lean=require('./race/r48-engine-patch.cjs');
const TRACKS=['colazione-turbo','box-di-biliardo','desk-drift','bagno-sprint','garage-grid','giardino-mini-gp','market-rush','sofa-loop','playroom-panic','laundry-slide','terrazza-veloce','lab-finale'];
const config=(track,elimination)=>({track,r18Private:true,r11ExtraLab:E.EXTRA_TRACKS.includes(track),r18ElimLab:elimination,elimination,elimCamera50V1:elimination,balanceV1:true,chatTracksV1:['garage-grid','giardino-mini-gp'].includes(track),r22CurbsV1:true,r23SceneV1:true,marketCartContactV1:track==='market-rush',r24BilliardUniqueV1:track==='box-di-biliardo',deskPowerV1:track==='desk-drift',clawSurfaceV1:true,drivingV2:true,fixedCurbsV1:true,roadReturnV1:true,powerBalanceV1:true,turboSpintaV1:true,clawRangeV2:true,clawPassV1:true,clawPassV2:true,multiPickupV1:true,shieldV1:true,rankPickupV1:true,rankPickupV2:true,r43TrackFixesV1:true,clawChargesV1:true,breakfastPickupsV1:track==='colazione-turbo',capacity:8,cpuDifficulty:'hard',members:[{slot:0,car:0,name:'A'},{slot:3,car:7,name:'B'}],gridSlots:[0,1,2,3,4,5,6,7]});
const plain=E.loadScripts(true),light=E.loadScripts(false);
test('every lighter passage finds the engine it was written for',()=>{assert.deepEqual([...lean.lost],[],'a passage no longer matches: the engine still works, but heavier');assert.equal(lean.done.size,Object.values(lean.passages).flat().length);assert.ok(lean.done.size>=17);});
for(const track of TRACKS)test('same race with and without the lighter passages: '+track,{timeout:120000},()=>{
 for(const elimination of track==='lab-finale'||track==='giardino-mini-gp'||track==='box-di-biliardo'?[false,true]:[false]){
  const [a,b]=[plain,light].map(scripts=>{const r=E.makeFactory(scripts)(config(track,elimination));r.loaded();return r;}),both=f=>[f(a),f(b)];
  for(let i=0;i<60*8;i++){const f=Math.floor(i/42)%10,g=Math.floor((i+30)/55)%9;
   both(m=>{m.input(0,{steer:f===2?1:f===5?-1:0,gas:true,brake:f===8});m.input(3,{steer:g===1?.6:g===4?-.8:0,gas:g!==7,brake:false});m.step(1);if(i%150===149){m.item(0,null);m.item(3,null);}});
   if(i%12===0){const [x,y]=both(m=>JSON.stringify(m.snapshotState()));assert.ok(x===y,track+(elimination?' elimination':'')+': other race from step '+i);}}
  const [x,y]=both(m=>createHash('sha256').update(JSON.stringify([m.state(),m.results(),m.diagnostics()])).digest('hex'));assert.equal(x,y,track+': other end');}
});
