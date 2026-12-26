'use strict';
const A=require('node:assert/strict'),test=require('node:test'),fs=require('node:fs');
require('./site/js/08-career-core.js');const C=globalThis.TTRCareerCore,R=require('./race/r45-career-replay.cjs');
const keys=['respawns','failed','shortcuts','boxPasses','pickups','ballHits','oilHits','coneHits','cableHits','environmentContacts'];
function state(i){const s=C.fresh();for(let j=0;j<12;j++)if(j!==i)for(const m of ['race','challenge','mastery'])s.medals[j+':'+m]=true;return s;}
function record(i,s,objective){const e=C.event(s,i),scene=i<3?'palco-r4-gate-v3':C.R11_SCENE;
 const rec={...Object.fromEntries(keys.map(k=>[k,0])),mode:'career',finished:true,careerVersion:2,eventMode:e.eventMode,laps:e.laps,place:1,racerCount:e.racers,trackIndex:i,trackId:e.trackId,boss:false,carId:e.forcedCar||'scatto',playerId:0,scene,turbos:0,oils:2,claws:0,deskObstacleHits:0};
 if(e.eventMode==='elimination') {const order=[...Array.from({length:e.racers-1},(_,x)=>x+1),0];rec.scores=Array.from({length:e.racers},(_,x)=>x?0:3);rec.roundRows=Array.from({length:3},(_,x)=>({winner:0,order,...Object.fromEntries(keys.map(k=>[k,k==='pickups'&&x<2?1:0]))}));rec.pickups=2;return rec;}
 rec.lapRows=Array.from({length:3},(_,x)=>({lap:x+1,shortcuts:0,labRack:0,labGlass:0,pickups:1}));rec.pickups=3;
 if(!([6,9].includes(i)&&objective==='challenge')){rec.lapRows[2].shortcuts=[5,11].includes(i)?2:1;rec.shortcuts=rec.lapRows[2].shortcuts;if(i===11){rec.lapRows[2].labRack=1;rec.lapRows[2].labGlass=1;}}
 return rec;
}
test('Normal candidate exposes 12 objective groups, old/new scene route contracts, no mandatory gate on lap 1',()=>{
 const html=fs.readFileSync('site/index.html','utf8'),core=fs.readFileSync('site/js/06-game-legacy.js','utf8');A.match(html,/ttr-circuit-release" content="r11-gated-v1/);A.match(core,/TTRCareerMissionScene/);
 const q=C.quests(state(-1),C.R11_SCENE).filter(x=>/^\d+:/u.test(x.id));A.equal(q.length,36);A.equal(new Set(q.map(x=>x.id)).size,36);
 for(let i=0;i<12;i++){const scene=i<3?'palco-r4-gate-v3':C.R11_SCENE;A(R.validCareerScene(scene,C.trackIds[i]));const words=q.filter(x=>x.id.startsWith(i+':'));A.equal(words.length,3);A(words.every(x=>x.available));A(!words.some(x=>/scorciatoia in tutti|ponte in tutti|lavabo in tutti|righello in tutti|tutti e 3 i giri/i.test(x.title)));}
});
for(let i=0;i<12;i++)test('Objective predicates can settle '+C.trackIds[i]+' on the agreed scene without lap-1 gate',()=>{for(const objective of ['challenge','mastery']){const before=state(i),r=record(i,before,objective);const out=C.applyResult(before,r);A.equal(out.accepted,true);A(out.newMedals.includes(i+':race'));A(out.newMedals.includes(i+':'+objective),C.trackIds[i]+' '+objective);A(Object.keys(before.medals).every(k=>out.state.medals[k]));}});
