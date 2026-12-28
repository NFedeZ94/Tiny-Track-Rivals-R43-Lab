'use strict';
const A=require('node:assert/strict'),test=require('node:test'),fs=require('node:fs'),path=require('node:path'),Module=require('node:module'),vm=require('node:vm');
const f=require.resolve('./race/r45-bagno-r11-online-lab.cjs'),source=fs.readFileSync(f,'utf8');
const x="if(race.r40Network?getOnlineSession()?.members[c.id]:c===race.player||race.mode==='online'&&getOnlineSession()?.members[c.id])return legacyInputFor(c);",y="if((race.r40Network?onlineSession?.members[c.id]:c===race.player||(race.mode==='online'&&onlineSession?.members[c.id]))||!c.item)return;";
A.ok(source.includes(x)&&source.includes(y));const mod=new Module(f,module);mod.filename=f;mod.paths=Module._nodeModulePaths(path.dirname(f));
// Test-only harness: suspended player slot is treated as CPU so all slots can race unattended.
mod._compile(source.replace(x,"if((race.r40Network||race.mode==='online')?getOnlineSession()?.members[c.id]:c===race.player)return legacyInputFor(c);").replace(y,"if(((race.r40Network||race.mode==='online')?onlineSession?.members[c.id]:c===race.player)||!c.item)return;"),f);
const E=mod.exports,make=E.makeFactory([new vm.Script('Math.random=(()=>{let s=81031;return ()=>((s=(Math.imul(s,1664525)+1013904223)|0)>>>0)/4294967296})()'),...E.loadScripts()]);
for(const track of ['garage-grid'])test('CPU elimination race '+track,()=>{
 const roster=[19,0,9,8],m=make({track,r18Private:true,balanceV1:true,chatTracksV1:true,elimination:true,r18ElimLab:true,r11BathLab:track==='bagno-sprint',r11ExtraLab:['giardino-mini-gp','market-rush','lab-finale'].includes(track),capacity:4,members:roster.map((car,slot)=>({slot,car})),gridSlots:[0,1,2,3],fixedCurbsV1:true,roadReturnV1:true,drivingV2:true,powerBalanceV1:true,turboSpintaV1:true,shieldV1:true,rankPickupV1:true,clawRangeV2:true,clawPassV1:true,clawPassV2:true,multiPickupV1:true,clawChargesV1:true});
 A.ok(m.initialGrid());m.loaded();for(let i=0;i<4;i++)m.suspend(i);
 for(let i=0;i<60*360&&!m.state().finished;i+=120){m.step(120);A.ok(m.state().cars.every(c=>Number.isFinite(c.x)&&Number.isFinite(c.y)));}
 const result=m.results();console.log(JSON.stringify({track,finish:result.map(v=>[v.id,v.laps,v.done,v.finishTime]),recoveries:m.diagnostics().recoveries.length}));console.log(JSON.stringify({final:m.state().elimination,diagnostics:m.diagnostics().elimination}));A.ok(m.state().finished,'race unfinished');
});
