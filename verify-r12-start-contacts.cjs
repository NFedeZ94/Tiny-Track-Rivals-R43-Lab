'use strict';
const A=require('node:assert/strict'),test=require('node:test'),fs=require('node:fs'),path=require('node:path'),Module=require('node:module'),vm=require('node:vm');
const f=require.resolve('./race/r45-bagno-r11-online-lab.cjs'),source=fs.readFileSync(f,'utf8');
const x="if(race.r40Network?getOnlineSession()?.members[c.id]:c===race.player||race.mode==='online'&&getOnlineSession()?.members[c.id])return legacyInputFor(c);",y="if((race.r40Network?onlineSession?.members[c.id]:c===race.player||(race.mode==='online'&&onlineSession?.members[c.id]))||!c.item)return;";
A.ok(source.includes(x)&&source.includes(y));const mod=new Module(f,module);mod.filename=f;mod.paths=Module._nodeModulePaths(path.dirname(f));
// Test-only harness: suspended player slot is treated as CPU so all slots can race unattended.
mod._compile(source.replace(x,"if((race.r40Network||race.mode==='online')?getOnlineSession()?.members[c.id]:c===race.player)return legacyInputFor(c);").replace(y,"if(((race.r40Network||race.mode==='online')?onlineSession?.members[c.id]:c===race.player)||!c.item)return;"),f);
const E=mod.exports,make=E.makeFactory([new vm.Script('Math.random=(()=>{let s=81031;return ()=>((s=(Math.imul(s,1664525)+1013904223)|0)>>>0)/4294967296})()'),...E.loadScripts()]);

const child=require('node:child_process'),replay=require('./race/replay-source.cjs'),original=replay.read,old=new Map();
for(const name of ['js/06-game-legacy.js','js/07a-race-grid-logic.js'])old.set(name,child.execFileSync('git',['show','47bf7cf:site/'+name],{cwd:__dirname,encoding:'utf8'}));
replay.read=(name,rev)=>rev==='r20'&&old.has(name)?old.get(name):original(name,rev);
const older=new Module(f,module);older.filename=f;older.paths=Module._nodeModulePaths(path.dirname(f));
older._compile(source.replace(x,"if((race.r40Network||race.mode==='online')?getOnlineSession()?.members[c.id]:c===race.player)return legacyInputFor(c);").replace(y,"if(((race.r40Network||race.mode==='online')?onlineSession?.members[c.id]:c===race.player)||!c.item)return;"),f);
replay.read=original;
const oldMake=older.exports.makeFactory([new vm.Script('Math.random=(()=>{let s=81031;return ()=>((s=(Math.imul(s,1664525)+1013904223)|0)>>>0)/4294967296})()'),...older.exports.loadScripts()]);
for(const track of ['colazione-turbo','box-di-biliardo','giardino-mini-gp'])for(const heavy of [true,false])test('start contact comparison R12 '+track+' '+(heavy?'8 Behemoth':'mixed'),()=>{
 const roster=heavy?Array(8).fill(19):[19,0,9,8,7,10,15,4],cfg={track,r18Private:true,balanceV1:true,r11ExtraLab:track==='giardino-mini-gp',capacity:8,members:roster.map((car,slot)=>({slot,car})),gridSlots:[0,1,2,3,4,5,6,7],fixedCurbsV1:true,roadReturnV1:true,drivingV2:true};
 function run(factory){const m=factory(cfg);m.loaded();for(let i=0;i<8;i++)m.suspend(i);m.step(180);const before=m.state();m.step(300);const after=m.state();return {before:before.collisionCount,first5:after.collisionCount-before.collisionCount,recoveries:m.diagnostics().recoveries.length,grid:m.diagnostics().startGrid,cars:after.cars.map(c=>({i:c.i,speed:c.v??c.speed}))};}
 const prior=run(oldMake),current=run(make);A.equal(current.before,0);A.equal(current.recoveries,0);console.log(JSON.stringify({track,heavy,prior:{before:prior.before,first5:prior.first5,recoveries:prior.recoveries},current:{before:current.before,first5:current.first5,recoveries:current.recoveries}}));
});
