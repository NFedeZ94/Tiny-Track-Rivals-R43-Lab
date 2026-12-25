'use strict';
// Experimental-only: emulate candidate steering budget in the real authoritative 3D source in memory.
// This does not change any served source, protocol, certified replay, database, or track.
// Run separately with Node 22. Output contains anonymous model IDs and synthetic tests only.
const A=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const E=require('./r45-palco-engine.cjs'),{browser}=require('./r45-pageless.cjs');
// When lateral acceleration requested exceeds the established tire budget (590 * grip * stability),
// allow 35% of the excess yaw, so tire saturation is gradual rather than a hard ceiling.
function yawFactor(speed,yaw,grip,stability){
 const demand=Math.max(0,speed)*Math.abs(yaw),budget=590*Math.max(.22,Math.min(1.5,grip||1))*Math.max(.5,Math.min(1.5,stability||1))*1.05;
 return demand<=budget?1:(budget+.35*(demand-budget))/demand;
}
function load(candidate,variant=process.env.RC21_BRAKE_VARIANT||'yaw'){
 const original=fs.readFileSync;
 fs.readFileSync=function(file,...args){
  let s=original.call(this,file,...args);if(!candidate||typeof s!=='string')return s;
  const name=path.basename(file);
  function replace(a,b){A.equal(s.split(a).length,2,'patch mismatch '+name);s=s.replace(a,b);}
  if(variant!=='yaw'&&name==='01-core.js'){
   replace('const budget=(590*g*st)*dt,retained=', 'const demand=Math.max(0,v-210)/110, budget=(590*g*st)*(1-.32*Math.min(1,demand))*dt,retained=');
  }
  if(variant!=='grip'&&name==='06-game-legacy.js'){
   const anchor=' if((c.oilSpin||0)>0){const step=Math.min(dt,c.oilSpin);';
   replace(anchor,` if(c.speed>0&&!K.arcadeRecoveryProtected(c)&&!c.onBridge&&!c.bridgeFalling&&!c.bridgeFallAudit){turn*=window.__rc21YawFactor(c.speed,ctl.steer*turn,preSurface.grip*bathGrip*(c.profile.gripFactor||1),c.profile.stabilityFactor);}\n${anchor}`);
   // Guest's predictor already skips most protected cases; still preserve exit assist and slip.
   replace(' const turn=pr.turn*(.24+clamp(Math.abs(p.speed)/160,0,1)*.76)*(p.slip>0?.38:1)*surface.grip*bathGrip*(pr.gripFactor||1);', ' let turn=pr.turn*(.24+clamp(Math.abs(p.speed)/160,0,1)*.76)*(p.slip>0?.38:1)*surface.grip*bathGrip*(pr.gripFactor||1);if(p.speed>0&&!p.slip&&!p.jam&&!p.exit&&!p.miss){turn*=window.__rc21YawFactor(p.speed,ctl.steer*turn,surface.grip*bathGrip*(pr.gripFactor||1),pr.stabilityFactor); }');
  }
  if(variant!=='grip'&&name==='70e-pilota-3d.js')replace('    v.a += st1 * pr.turn * (.24 + clamp(Math.abs(v.speed) / 160, 0, 1) * .76) * presa * DT;', '    const yaw=st1 * pr.turn * (.24 + clamp(Math.abs(v.speed) / 160, 0, 1) * .76) * presa;v.a += yaw*window.__rc21YawFactor(v.speed,yaw,presa,pr.stabilityFactor)*DT;');
  return s;
 };
 try{return [new vm.Script(candidate?'globalThis.window.__rc21YawFactor='+yawFactor.toString():'void 0'),...E.loadScripts()];}finally{fs.readFileSync=original;}
}
const scripts=[load(false),load(true)];
function open({track,n=8,seed=81031,car=0,candidate=false,difficulty='medium'}){
 const page=browser({w:932,h:430});page.TTR_PAGELESS=true;page.__clock=page.__tick=0;page.performance={now:()=>page.__clock,mark(){},measure(){}};
 const rng=new vm.Script(`Math.random=(()=>{let s=${seed};return ()=>((s=(Math.imul(s,1664525)+1013904223)>>>0)/4294967296)})()`);rng.runInContext(page);
 for(const script of scripts[+candidate])script.runInContext(page);
 const orig=page.TTREnvironmentEvents;page.TTREnvironmentEvents={...orig,create(...args){page.qaRace=args[0];return orig.create(...args)}};
 const api=page.__TTRServer;api.start({track,capacity:n,members:[{slot:0,car}],cpuDifficulty:difficulty,deskPowerV1:true});api.loaded();api.step(360);
 const race=page.qaRace,K=page.TTRCore,G=page.TTRRegole3D.di(race,'giro')();A.ok(race);
 return {page,api,race,K,G};
}
const round=v=>Math.round(v*1000)/1000;
function measures(h){const {race,api}=h,c=race.cars[0],d=api.diagnostics();return {seconds:round(race.time),lap:c.lapsCompleted,p:round(c.p),speed:round(c.speed),done:c.done,respawns:d.recoveries.length,recoveries:d.recoveries.map(x=>[x.car,x.reason]),carContacts:race.collisionCount||0,kerb:race.regole3d.conti,results:api.results().map(x=>[x.id,x.laps,x.done,x.finishTime&&round(x.finishTime)])};}
// Isolated three-quarter/swept turn: every arm starts with same physical profile, position, angle, speed, and steering input.
// The only policy difference is a 0.20s brake pulse while steering, then auto-throttle.
function controlled(track,car,p,direction,brake,candidate){
 const h=open({track,n:2,seed:42,car,candidate}),{race,api,K,G}=h,c=race.cars[0],P=G.punto(p),a=G.verso(p),v=c.profile.max;
 race.countdown=-.001;race.intro3d=0; // fixture enters an actual section at top speed, not a counted lap
 race.cars[1].done=true;
 Object.assign(c,{x:P.x,y:P.y,a,speed:v,p,routeStableP:p,skidVX:0,skidVY:0,hitVX:0,hitVY:0,hitYaw:0,impactGrace:0,respawnGrace:0,offtrackSeconds:0,offtrack:false,item:null,boost:0,lastValidPosition:{x:P.x,y:P.y,p,a,laps:0,flags:c.flags.slice(),elimDistance:0}});
 const points=[];let maxSlip=0,maxDeviation=0,brakeTicks=0;
 for(let tick=0;tick<36;tick++){
  const requested=brake&&tick<12; if(requested)brakeTicks++;
  api.input(0,{steer:direction,gas:true,brake:requested});api.step(1);
  maxSlip=Math.max(maxSlip,Math.abs(Math.atan2(c.skidVX*-Math.sin(c.a)+c.skidVY*Math.cos(c.a),Math.max(1,c.speed)))); // degrees below
  // Actual point projected onto local track (not a synthetic circle).
  let dev=Infinity;for(let i=-16;i<=60;i++){const q=G.punto(p+i*4/G.lungo);dev=Math.min(dev,Math.hypot(c.x-q.x,c.y-q.y));}
  maxDeviation=Math.max(maxDeviation,dev);
  if(tick===11||tick===23||tick===35)points.push({tick:tick+1,x:round((c.x-P.x)*Math.cos(a)+(c.y-P.y)*Math.sin(a)),y:round((c.y-P.y)*Math.cos(a)-(c.x-P.x)*Math.sin(a)),speed:round(c.speed),yaw:round(K.angleDiff(c.a,a)),distanceFromRoad:round(dev)});
 }
 return {variant:process.env.RC21_BRAKE_VARIANT||'yaw',track,car,p,brake,candidate,brakeTicks,maxSlipDeg:round(maxSlip*180/Math.PI),maxDeviation:round(maxDeviation),points,summary:measures(h)};
}
// Full legal simulated race, same feedback controller and seed in all arms. Not replay-equivalent inputs,
// because after physics changes the controller reacts to the new heading and position.
function drive({track,car=0,n=8,seed=81031,candidate=false,brake=false,difficulty='medium',laps=3}){
 const h=open({track,car,n,seed,candidate,difficulty}),{race,api,K,G}=h,c=race.cars[0];let brakeTicks=0,driveTicks=0,slipTicks=0,highSteerTicks=0,maxSlip=0;
 const started=Date.now();
 for(let i=0;i<24000;i+=3){
  if(race.finished||c.lapsCompleted>=laps)break;
  const f=c.routeStableP??c.p,look=Math.max(32,Math.min(95,30+Math.abs(c.speed)*.23))/G.lungo;
  let target=G.punto(f+look);
  if(track==='desk-drift') {const D=h.page.TTRDeskS31.track,[x0,x1,y]=h.page.TTRCordoli3D['desk-drift'].righello;if(race.regole3d.aperto&&((f>D.entry-.023&&f<D.entry+.015)||c.onBridge))target={x:c.onBridge?Math.max(x0-80,c.x-70):x1-90,y};}
  const a=K.angleDiff(Math.atan2(target.y-c.y,target.x-c.x),c.a),steer=Math.max(-1,Math.min(1,a*3.1));
  const bend= Math.abs(K.angleDiff(G.verso(f+look),G.verso(f+look*.2)));
  const cap=process.env.RC21_BRAKE_POLICY==='curvature'?K.r45CurveCap(G.punto,G.verso,f,c.speed,c.profile,1.08,G.lungo,1):null;
  const braking=brake&&!c.onBridge&&!c.jump&&!c.boxTransit&&!c.deskBridge&&(cap!=null?c.speed>cap+9:c.speed>Math.max(135,c.profile.max*.63)&&(Math.abs(a)>.34||bend>.64));
  api.input(0,{steer,gas:true,brake:braking});api.step(3);
  if(race.countdown>0||c.done)continue;driveTicks+=3;if(braking)brakeTicks+=3;const slip=Math.abs(c.r45Slip||0);if(slip>.26)slipTicks+=3;if(Math.abs(steer)>.75&&c.speed>200)highSteerTicks+=3;maxSlip=Math.max(maxSlip,slip);
 }
 return {policy:process.env.RC21_BRAKE_POLICY||'steer',variant:process.env.RC21_BRAKE_VARIANT||'yaw',track,car,n,seed,brake,candidate,difficulty,requestedLaps:laps,wallMs:Date.now()-started,driveTicks,brakeTicks,slipTicks,highSteerTicks,maxSlipDeg:round(maxSlip*180/Math.PI),...measures(h)};
}
if(require.main===module){
 const args=process.argv.slice(2);if(args[0]==='turn'){
  const {G,K}=open({track:args[1]||'colazione-turbo',n:2});const p=Number(args[2]||.3),d=Math.sign(K.angleDiff(G.verso(p+.03),G.verso(p)));
  for(const candidate of [false,true])for(const brake of [false,true])console.log(JSON.stringify(controlled(args[1]||'colazione-turbo',Number(args[3]||0),p,d,brake,candidate)));
 }else if(args[0]==='curves'){
  for(const track of E.TRACKS){const {G,K}=open({track,n:2});const b=[];for(let p=.04;p<.95;p+=.01){const a=Math.abs(K.angleDiff(G.verso(p+.025),G.verso(p)));b.push({p:round(p),a:round(a)});}console.log(track,b.sort((a,b)=>b.a-a.a).slice(0,8));}
 }else for(const raw of args){const opts=JSON.parse(raw);for(const candidate of [false,true])for(const brake of [false,true])console.log(JSON.stringify(drive({...opts,candidate,brake})));}
}
module.exports={open,controlled,drive,yawFactor};
