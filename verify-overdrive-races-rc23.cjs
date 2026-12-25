'use strict';
// Exercise the authoritative B rules over three actual paths with a synthetic
// non-braking expert steering driver, not a human or capacity benchmark.
const test=require('node:test'),A=require('node:assert/strict'),vm=require('node:vm');
const E=require('./race/r45-palco-engine.cjs'),{browser}=require('./race/r45-pageless.cjs');
const scripts=E.loadScripts();
for(const [track,car] of [['colazione-turbo',0],['box-di-biliardo',1],['desk-drift',0]])test('Overdrive complete 3-lap drive '+track,()=>{
 const page=browser({w:932,h:430});page.TTR_PAGELESS=true;page.__clock=page.__tick=0;page.performance={now:()=>page.__clock,mark(){},measure(){}};
 new vm.Script('Math.random=(()=>{let s=81031;return ()=>((s=(Math.imul(s,1664525)+1013904223)|0)>>>0)/4294967296})()').runInContext(page);
 for(const script of scripts)script.runInContext(page);
 const orig=page.TTREnvironmentEvents;page.TTREnvironmentEvents={...orig,create(...args){page.qaRace=args[0];return orig.create(...args)}};
 const api=page.__TTRServer;api.start({track,capacity:4,members:[{slot:0,car}],cpuDifficulty:'medium',deskPowerV1:true,drivingV2:true,fixedCurbsV1:process.env.TTR_RC24_FIXED_CURBS==='1'});api.loaded();api.step(360);
 const race=page.qaRace,K=page.TTRCore,G=page.TTRRegole3D.di(race,'giro')(),c=race.cars[0];
 for(let i=0;i<24000;i+=3){
  if(race.finished||c.lapsCompleted>=3)break;
  const f=c.routeStableP??c.p,look=Math.max(32,Math.min(95,30+Math.abs(c.speed)*.23))/G.lungo;
  let target=G.punto(f+look),shortcut=false;
  if(track==='desk-drift'){const D=page.TTRDeskS31.track,[x0,x1,y]=page.TTRCordoli3D['desk-drift'].righello;if(race.regole3d.aperto&&((f>D.entry-.023&&f<D.entry+.015)||c.onBridge)){target={x:c.onBridge?Math.max(x0-80,c.x-70):x1-90,y};shortcut=true;}}
  const a=K.angleDiff(Math.atan2(target.y-c.y,target.x-c.x),c.a);let steer=Math.max(-1,Math.min(1,a*3.1));
  if(!shortcut&&race.countdown<=0){const ai=page.TTRPilota3D.guida(c,race,{steer,gas:true});if(ai)steer=ai.steer;}
  api.input(0,{steer,gas:true,brake:false});api.step(3);
 }
 console.log(track, 'laps',c.lapsCompleted,'time',c.finishTime??race.time,'recoveries',api.diagnostics().recoveries.length);
 A.equal(c.lapsCompleted,3);A.equal(c.done,true);A.ok(Number.isFinite(c.finishTime));A.equal(api.diagnostics().recoveries.filter(x=>x.car===0).length,0);
});
