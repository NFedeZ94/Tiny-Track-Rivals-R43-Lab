'use strict';
const A=require('node:assert/strict'),test=require('node:test'),vm=require('node:vm');
const E=require('./race/r45-bagno-r11-online-lab.cjs'),{draft,injection}=require('./catalogue/roster-r38/lab-profiles.cjs'),r=require('./catalogue/roster-r38/roster.json');
test('20 active / 22 stable IDs / unlock thresholds',()=>{
 const ids=Object.values(r.groups).flat();A.equal(new Set(ids).size,20);A.equal(r.legacyWireOrder.length,20);A.equal(r.legacyWireOrder[4],'aero');A.equal(r.legacyWireOrder[9],'roccia');A.equal(r.nextWireIds.campanella,20);A.equal(r.nextWireIds.cava,21);A.deepEqual(r.medals,{tempesta:9,apex:21,behemoth:30});A.ok(ids.every(id=>!r.historicalOnly.includes(id)));
});
const scripts=E.loadScripts(),index=scripts.findIndex(x=>String(x.filename||'').includes('01-core'));
// vm.Script has no public filename; the second injected script immediately follows the core in declared page order.
const fs=require('node:fs');const page=fs.readFileSync('site/index.html','utf8');const names=[...page.matchAll(/<script src="(js\/[^"?]+)/g)].map(m=>m[1]);const i=names.indexOf('js/01-core.js');A.ok(i>=1);scripts.splice(i+3,0,new vm.Script(injection,{filename:'roster-draft'}));const make=E.makeFactory(scripts);
const tracks=['colazione-turbo','box-di-biliardo','desk-drift','bagno-sprint','garage-grid','giardino-mini-gp','market-rush','sofa-loop','playroom-panic','laundry-slide','terrazza-veloce','lab-finale'];
function separate(a,b,L,W){const dx=b.x-a.x,dy=b.y-a.y;for(const t of [a.a,a.a+Math.PI/2,b.a,b.a+Math.PI/2]){const support=q=>Math.abs(Math.cos(t-q.a))*L/2+Math.abs(Math.sin(t-q.a))*W/2;if(Math.abs(dx*Math.cos(t)+dy*Math.sin(t))+1e-6>=support(a)+support(b))return true;}return false;}
for(const track of tracks)for(const car of [20,21])test(track+' '+car+' eight identical heavy cars',()=>{
 const mode=make({track,elimination:false,r18ElimLab:false,r11ExtraLab:E.EXTRA_TRACKS.includes(track),r18Private:true,balanceV1:true,capacity:8,members:Array.from({length:8},(_,slot)=>({slot,car})),gridSlots:Array.from({length:8},(_,i)=>i)});
 const grid=mode.initialGrid();A.ok(grid);const {info:g,cars}=grid;A.equal(cars.length,8);A.ok(g.maxLaneSkew<=10.01);A.ok(g.maxHeadingError<=.65001);
 const id=car===20?'campanella':'cava';for(const f of mode.footprints()){A.equal(f.model,id);A.equal(f.length,r.physicsDraft[id].footprint[0]);A.equal(f.width,r.physicsDraft[id].footprint[1]);}
 for(let i=0;i<8;i++)for(let j=i+1;j<8;j++)A.ok(separate(cars[i],cars[j],g.gridEnvelope.length+g.clearance-.001,g.gridEnvelope.width+g.clearance-.001));
});
