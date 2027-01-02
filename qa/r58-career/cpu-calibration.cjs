'use strict';
// CPU calibration lab: run real production simulation in the established deterministic
// pageless replay harness, swapping only active difficulty-related source files. The
// archive proof remains untouched and is independently hash-checked before this test.
const fs=require('node:fs'),path=require('node:path'),A=require('node:assert/strict');
const archived=require('../../race/replay-source.cjs');
let archives=0;
for(const dir of fs.readdirSync('race').filter(s=>s.startsWith('replay-')&&fs.existsSync('race/'+s+'/manifest.json'))){const rev=dir==='replay-rc34'?'r11':dir.slice(7);for(const n of Object.keys(require('../../race/'+dir+'/manifest.json').sha256)){archived.read(n,rev);archives++;}}
console.log('archive hashes:',archives);
const exact=archived.read;
const modified=new Set(['js/02-i18n.js','js/06-game-legacy.js','js/07c-race-driver-logic.js','js/09a-race-cpu-logic.js','js/70e-pilota-3d.js']);
// Preserve all track geometry, collision parameters, and deterministic command/seed handling.
// Directly invoke ordinary offline profile paths on the same initial physical scenario;
// this is a controlled driving benchmark, not a proof of browser UI or mobile FPS.
archived.read=function(name,rev){if(rev!=='r51'||!modified.has(name))return exact(name,rev);let source=fs.readFileSync(path.join('site',name),'utf8');if(name==='js/06-game-legacy.js')source=source.replace('if(window.TTR_PAGELESS)window.TTRCareerReplay=Object.freeze({','window.__cpuQaSkill=()=>ttrRaceDrivers.skillFor(race); if(window.TTR_PAGELESS)window.TTRCareerReplay=Object.freeze({');return source;};
const E=require('../../race/r45-career-replay.cjs');
const K=[0,1,2,3,4,5,6,7,8,9,10,11];
const mean=xs=>xs.reduce((a,b)=>a+b,0)/xs.length;
function sim(index,diff,seed){
 const config={...E.event(index),eventMode:'race',racers:4,goal:0,laps:3,forcedCar:null,car:'scatto',view:{w:926,h:428},grid:0,scene:E.R51};
 const game=E.open({config,seed});A.ok(game,`initialization ${index}`);const r=game.race();A.equal(r.cars.length,4);A.ok(r.regole3d);
 // The original seed and starting cars are fixed. Disable only career-specific AI
 // selectors so the same control code takes the ordinary offline path for each level.
 Object.assign(r,{mode:'race',aiFactor:diff,careerParityV1:false,careerV2:null,careerBoss:false,certifiedCareer:false});
 const skill={...game.page.__cpuQaSkill()},player=r.player;
 const physical=JSON.parse(JSON.stringify(r.cars.map(c=>c.profile)));
 // The player coasts behind the CPU-controlled field along the existing route planner.
 // Brake as needed to avoid interfering with the field; no CPU state modified.
 let shadowState=null,ticks=0;
 while(!r.finished&&r.cars.some(c=>c!==player&&!c.done)&&ticks<60*200){
  const shadow={...player,pilota3d:shadowState},rr={...r,aiFactor:1,player:shadow,cars:r.cars.map(c=>c===player?shadow:c)};
  let u=game.page.TTRPilota3D.guida(shadow,rr,{steer:0,gas:true});shadowState=shadow.pilota3d;
  if(!u){const M=game.page.TTRRegole3D.di(r,'giro')(),p=player.routeStableP??player.p,q=M.punto((p+Math.max(58,Math.abs(player.speed)*.26)/M.lungo)%1),a=Math.atan2(q.y-player.y,q.x-player.x)-player.a;u={steer:3.1*Math.atan2(Math.sin(a),Math.cos(a)),pedal:false};}
  const steer=Math.max(-8,Math.min(8,Math.round((u.steer||0)*8))),brake=player.speed>155||u.pedal&&player.speed>50?1:0;
  const result=game.run([[3,steer,brake,0]]);ticks+=result.ticks;if(result.over||!result.ticks)break;
 }
 const cpu=r.cars.filter(c=>c!==player),times=cpu.map(c=>c.done?+c.finishTime.toFixed(2):null);
 return {index,track:r.trackId,diff,seed,skill,physical,times,mean:times.every(Number.isFinite)?+mean(times).toFixed(2):null,respawns:cpu.reduce((n,c)=>n+(c.shortcutRespawns||0),0),done:times.filter(Number.isFinite).length};
}
const rows=[];for(const index of (process.argv[2]?process.argv[2].split(',').map(Number):K)){
 const samples=[1,1.075,1.13].map(d=>{const out=sim(index,d,Number(process.argv[3]||12));rows.push(out);console.log(JSON.stringify(out));return out;});
 A.deepEqual(samples[0].physical,samples[1].physical);A.deepEqual(samples[0].physical,samples[2].physical);
}
if(rows.length){const keys=[1,1.075,1.13],groups=keys.map(k=>rows.filter(r=>r.diff===k));console.log('aggregates',JSON.stringify(Object.fromEntries(keys.map((k,i)=>[k,{done:groups[i].reduce((n,r)=>n+r.done,0),mean:mean(groups[i].map(r=>r.mean??200)),respawns:groups[i].reduce((n,r)=>n+r.respawns,0)}]))));}
