const vm=require('node:vm'),E=require('./race/engine.cjs');
const scripts=E.loadScripts();
for(const track of ['market-rush','playroom-panic','bagno-sprint']){
 for(const powerBalanceV1 of [false,true]){
 const f=E.makeFactory([new vm.Script('Math.random=(()=>{let s=42;return ()=>((s=(Math.imul(s,1664525)+1013904223)|0)>>>0)/4294967296})()'),...scripts]);
 const api=f({track,capacity:8,members:[{slot:0,car:0}],cpuDifficulty:'hard',powerBalanceV1});api.loaded();api.suspend(0);api.step(6000);const s=api.state();console.log(JSON.stringify({track,powerBalanceV1,tick:s.tick,finished:s.finished,pc:s.cars.map(x=>x.pc),total:s.cars.reduce((sum,c)=>sum+c.pc,0),recoveries:api.diagnostics().recoveries.length,coverage:api.diagnostics().deskPickupCoverage}));
 }
}
