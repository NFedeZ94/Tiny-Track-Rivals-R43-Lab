const vm=require('node:vm'),E=require('./race/engine.cjs');
const scripts=E.loadScripts();
for(const track of ['market-rush']){
 for(const turboSpintaV1 of [false,true]){
 const f=E.makeFactory([new vm.Script('Math.random=(()=>{let s=42;return ()=>((s=(Math.imul(s,1664525)+1013904223)|0)>>>0)/4294967296})()'),...scripts]);
 const api=f({track,capacity:8,members:[{slot:0,car:0}],cpuDifficulty:'hard',powerBalanceV1:true,turboSpintaV1});api.loaded();api.suspend(0);for(let i=0;i<24000&&!api.state().finished;i+=300)api.step(300);const s=api.state();console.log(JSON.stringify({track,turboSpintaV1,tick:s.tick,finished:s.finished,rankedFinish:s.cars.filter(c=>c.d).length,pc:s.cars.map(x=>x.pc),total:s.cars.reduce((sum,c)=>sum+c.pc,0),recoveries:api.diagnostics().recoveries.length,coverage:api.diagnostics().deskPickupCoverage}));
 }
}
