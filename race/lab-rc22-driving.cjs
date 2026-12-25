'use strict';
// RC22 experimental-only: progressive tire saturation with playable countersteer. No production files or rulesets edited.
// This harness tests explicit skill-differentiation design, independent of RC21 bug fixes.
const A=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
// The harness patches the old source in memory and requires a separate RC21/RC20 baseline checkout.
const baselineDir=process.env.TTR_RC22_BASE_DIR?path.resolve(process.env.TTR_RC22_BASE_DIR):path.resolve(__dirname,'..');
const baseCore=fs.readFileSync(path.join(baselineDir,'site/js/01-core.js'),'utf8');
if(baseCore.includes('drivingV2=false'))throw Error('Use TTR_RC22_BASE_DIR pointing to an unmodified RC20 or RC21 checkout to reproduce the in-memory experiments.');
const E=require(path.join(baselineDir,'race/r45-palco-engine.cjs')),{browser}=require(path.join(baselineDir,'race/r45-pageless.cjs'));
const design={yaw:Number(process.env.RC22_YAW_EXCESS??.48),grip:Number(process.env.RC22_GRIP_REDUCTION??.22),speed:Number(process.env.RC22_SPEED??1.0),cap:Number(process.env.RC22_SLIP_CAP??0),drag:Number(process.env.RC22_DRAG??0),profileAware:process.env.RC22_PROFILE_AWARE==='1',minFactor:Number(process.env.RC22_MIN_FACTOR??.15),pedalRecovery:Number(process.env.RC22_PEDAL_RECOVERY??0),speedStart:Number(process.env.RC22_SPEED_START??195),sideStart:Number(process.env.RC22_SIDE_START??.06),sideRamp:Number(process.env.RC22_SIDE_RAMP??.28)};
A.ok(design.yaw>=0&&design.yaw<=1&&design.grip>=0&&design.grip<=.5&&design.speed>=1&&design.speed<=1.12&&design.cap>=0&&design.cap<=.24&&design.drag>=0&&design.drag<=.15&&design.minFactor>=0&&design.minFactor<=1&&design.pedalRecovery>=0&&design.pedalRecovery<=.40&&design.speedStart>=150&&design.speedStart<=290&&design.sideStart>=0&&design.sideStart<=.40&&design.sideRamp>.01&&design.sideRamp<=.50);
function yawFactor(speed,yaw,grip,stability,lateral,excess){
 // Steering toward the direction the car is already sliding is a skill, not reduced by the cap.
 if(excess===1||speed<=0||Math.abs(lateral)>speed*.055&&Math.sign(yaw)===Math.sign(lateral))return 1;
 const demand=speed*Math.abs(yaw),budget=590*Math.max(.22,Math.min(1.5,grip||1))*Math.max(.5,Math.min(1.5,stability||1))*1.02;
 return demand<=budget?1:(budget+excess*(demand-budget))/demand;
}
function load(candidate){
 const original=fs.readFileSync;
 fs.readFileSync=function(file,...args){
  let s=original.call(this,file,...args);if(!candidate||typeof s!=='string')return s;
  const name=path.basename(file);
  function replace(a,b){A.equal(s.split(a).length,2,'patch mismatch '+name);s=s.replace(a,b);}
  if(name==='01-core.js'){
   if(design.speed!==1)replace('const R45_SPEED=1.20,R45_ACCEL=1.08;',`const R45_SPEED=${1.2*design.speed},R45_ACCEL=1.08;`);
   // Reduced tire recovery only while steering farther INTO an existing slip above ordinary corner speed.
   // Ordinary steering, a lifted throttle, low speed and countersteer keep established full recovery budget.
   if(process.env.RC22_PROTECTED==='1')replace('function r45Skid(vx,vy,oldA,a,speed,grip,stability,dt){','function r45Skid(vx,vy,oldA,a,speed,grip,stability,dt,drivingV2=false,pedal=false){');
   replace('const budget=(590*g*st)*dt,retained=',`const extra=${process.env.RC22_PROTECTED==='1'?'drivingV2&&':''}Math.sign(lateral)===-Math.sign(Math.sin(a-oldA))?${design.grip}*${design.profileAware?`clamp((g*st-.72)/.28,${design.minFactor},1)*`:''}clamp((v-${design.speedStart})/100,0,1)*clamp((Math.abs(lateral)/Math.max(1,v)-${design.sideStart})/${design.sideRamp},0,1):0, budget=(590*g*st)*(1-extra${design.pedalRecovery&&process.env.RC22_PROTECTED==='1'?`+(drivingV2&&pedal?${design.pedalRecovery}*clamp((v-160)/110,0,1)*clamp(Math.abs(lateral)/Math.max(1,v)/.18,0,1)+extra:0)`:''})*dt,retained=`);
   if(design.cap||design.drag)replace('const capped=clamp(retained,-v*.58,v*.58),longitudinal=clamp(previousX*fx+previousY*fy-speed,-v*.20,v*.12)*Math.exp(-5*dt);',`const active=${process.env.RC22_PROTECTED==='1'?'Number(drivingV2)*'+(design.pedalRecovery?'(pedal?.5:1)*':''):''}${design.profileAware?`clamp((g*st-.72)/.28,${design.minFactor},1)*`:''}clamp((v-${design.speedStart})/100,0,1)*clamp((Math.abs(lateral)/Math.max(1,v)-${design.sideStart})/${design.sideRamp},0,1),lim=.58+${design.cap}*active,capped=clamp(retained,-v*lim,v*lim),scrub=${design.drag}*active*clamp((Math.abs(capped)/Math.max(1,v)-.20)/.40,0,1),longitudinal=clamp(previousX*fx+previousY*fy-speed,-v*.20,v*.12)*Math.exp(-5*dt)-v*scrub;`);
  }
  if(name==='06-game-legacy.js'){
   if(process.env.RC22_PROTECTED==='1'){
    replace('c.profile.stabilityFactor,dt);c.skidVX=skid.x;c.skidVY=skid.y;c.r45Slip=skid.slip;','c.profile.stabilityFactor,dt,!K.arcadeRecoveryProtected(c)&&!c.onBridge&&!c.bridgeFalling&&!c.bridgeFallAudit&&!(c.impactGrace>0),!!ctl.pedal);c.skidVX=skid.x;c.skidVY=skid.y;c.r45Slip=skid.slip;');
    replace('pr.stabilityFactor,dt);p.svx=skid.x;p.svy=skid.y;', 'pr.stabilityFactor,dt,!p.slip&&!p.jam&&!p.exit&&!p.miss&&!K.arcadeRecoveryProtected(c)&&!c.onBridge&&!(c.impactGrace>0),!!ctl.pedal);p.svx=skid.x;p.svy=skid.y;');
   }
   const anchor=' if((c.oilSpin||0)>0){const step=Math.min(dt,c.oilSpin);';
   replace(anchor,` if(c.speed>0&&!K.arcadeRecoveryProtected(c)&&!c.onBridge&&!c.bridgeFalling&&!c.bridgeFallAudit){const lat=-(c.skidVX||0)*Math.sin(c.a)+(c.skidVY||0)*Math.cos(c.a);turn*=window.__rc22YawFactor(c.speed,ctl.steer*turn,preSurface.grip*bathGrip*(c.profile.gripFactor||1),c.profile.stabilityFactor,lat,${design.yaw});}\n${anchor}`);
   replace(' const turn=pr.turn*(.24+clamp(Math.abs(p.speed)/160,0,1)*.76)*(p.slip>0?.38:1)*surface.grip*bathGrip*(pr.gripFactor||1);', ` let turn=pr.turn*(.24+clamp(Math.abs(p.speed)/160,0,1)*.76)*(p.slip>0?.38:1)*surface.grip*bathGrip*(pr.gripFactor||1);if(p.speed>0&&!p.slip&&!p.jam&&!p.exit&&!p.miss){const lat=-p.svx*Math.sin(p.a)+p.svy*Math.cos(p.a);turn*=window.__rc22YawFactor(p.speed,ctl.steer*turn,surface.grip*bathGrip*(pr.gripFactor||1),pr.stabilityFactor,lat,${design.yaw});}`);
  }
  if(name==='70e-pilota-3d.js'&&process.env.RC22_PROTECTED==='1')replace('v.speed, presa, pr.stabilityFactor, DT);','v.speed, presa, pr.stabilityFactor, DT,!K.arcadeRecoveryProtected(c)&&!c.onBridge&&!c.bridgeFalling&&!c.bridgeFallAudit&&!(c.impactGrace>0),k*DT<comando.per&&comando.pedal===true);');
  if(name==='70e-pilota-3d.js')replace('    v.a += st1 * pr.turn * (.24 + clamp(Math.abs(v.speed) / 160, 0, 1) * .76) * presa * DT;', `    const yaw=st1 * pr.turn * (.24 + clamp(Math.abs(v.speed) / 160, 0, 1) * .76) * presa,lat=-v.sx*Math.sin(v.a)+v.sy*Math.cos(v.a);v.a += yaw*window.__rc22YawFactor(v.speed,yaw,presa,pr.stabilityFactor,lat,${design.yaw})*DT;`);
  return s;
 };
 try{return [new vm.Script(candidate?'globalThis.window.__rc22YawFactor='+yawFactor.toString():'void 0'),...E.loadScripts()];}finally{fs.readFileSync=original;}
}
const scripts=[load(false),load(true)];
function open({track,n=8,seed=81031,car=0,candidate=false,difficulty='medium'}){
 const page=browser({w:932,h:430});page.TTR_PAGELESS=true;page.__clock=page.__tick=0;page.performance={now:()=>page.__clock,mark(){},measure(){}};
 const rng=new vm.Script(`Math.random=(()=>{let s=${seed};return ()=>((s=(Math.imul(s,1664525)+1013904223)>>>0)/4294967296)})()`);rng.runInContext(page);
 for(const script of scripts[+candidate]){
  const had=!!page.TTRCore;script.runInContext(page);
  if(!had&&page.TTRCore){
   // Observe actual contact details before the legacy loop captures the core function. No feedback into race logic.
   const old=page.TTRCore.resolveCarContacts,stat=page.rc22Contacts={steps:0,strongSteps:0,episodes:0,peakImpulse:0,last:Object.create(null)};
   page.TTRCore.resolveCarContacts=function(...args){const result=old(...args);for(const d of result.details||[]){if(d.a!==0&&d.b!==0)continue;stat.steps++;if(d.impulse>24)stat.strongSteps++;stat.peakImpulse=Math.max(stat.peakImpulse,d.impulse);const other=d.a===0?d.b:d.a,t=page.__clock;if(t-(stat.last[other]??-Infinity)>350)stat.episodes++;stat.last[other]=t;}return result;};
  }
 }
 const orig=page.TTREnvironmentEvents;page.TTREnvironmentEvents={...orig,create(...args){page.qaRace=args[0];return orig.create(...args)}};
 const api=page.__TTRServer;api.start({track,capacity:n,members:[{slot:0,car}],cpuDifficulty:difficulty,deskPowerV1:true});api.loaded();api.step(360);
 const race=page.qaRace,K=page.TTRCore,G=page.TTRRegole3D.di(race,'giro')();A.ok(race);
 return {page,api,race,K,G};
}
const round=v=>Math.round(v*1000)/1000;
function measures(h){const {race,api}=h,c=race.cars[0],d=api.diagnostics();return {seconds:round(race.time),lap:c.lapsCompleted,p:round(c.p),speed:round(c.speed),done:c.done,respawns:d.recoveries.length,recoveries:d.recoveries.map(x=>[x.car,x.reason]),playerRecoveries:d.recoveries.filter(x=>x.car===0).length,cpuRecoveries:d.recoveries.filter(x=>x.car!==0).length,playerImpulseSteps:h.page.rc22Contacts.steps,playerStrongSteps:h.page.rc22Contacts.strongSteps,playerContactEpisodes:h.page.rc22Contacts.episodes,playerPeakImpulse:round(h.page.rc22Contacts.peakImpulse),playerPropImpulses:c.propImpulseCount||0,carContacts:race.collisionCount||0,kerb:race.regole3d.conti,results:api.results().map(x=>[x.id,x.laps,x.done,x.finishTime&&round(x.finishTime)])};}
// Two drivers: expert adapts to actual 3D racing line and drift, novice reacts late to the road centerline.
// Novice-brake uses curvature forecast + a moderate pedal pulse before a sharp bend, same novice steer otherwise.
function drive({track,car=0,n=4,seed=81031,candidate=false,policy='expert',difficulty='medium',laps=3}){
 const h=open({track,car,n,seed,candidate,difficulty}),{race,api,K,G}=h,c=race.cars[0];
 let brakeTicks=0,driveTicks=0,slipTicks=0,highSteerTicks=0,maxSlip=0;
 const started=Date.now();
 for(let i=0;i<24000;i+=3){
  if(race.finished||c.lapsCompleted>=laps)break;
  const f=c.routeStableP??c.p,look=(policy==='expert'?Math.max(32,Math.min(95,30+Math.abs(c.speed)*.23)):Math.max(24,Math.min(58,20+Math.abs(c.speed)*.10)))/G.lungo;
  let target=G.punto(f+look),shortcut=false;
  if(track==='desk-drift') {const D=h.page.TTRDeskS31.track,[x0,x1,y]=h.page.TTRCordoli3D['desk-drift'].righello;if(race.regole3d.aperto&&((f>D.entry-.023&&f<D.entry+.015)||c.onBridge)){target={x:c.onBridge?Math.max(x0-80,c.x-70):x1-90,y};shortcut=true;}}
  const a=K.angleDiff(Math.atan2(target.y-c.y,target.x-c.x),c.a);let steer=Math.max(-1,Math.min(1,a*3.1));
  if(policy==='expert'&&!shortcut&&race.countdown<=0){const ai=h.page.TTRPilota3D.guida(c,race,{steer,gas:true});if(ai)steer=ai.steer;}
  else if(policy!=='expert')steer=Math.sign(a)*(Math.abs(a)<.07?0:Math.abs(a)<.22?.5:1);
  const cap=policy==='novice-brake'?K.r45CurveCap(G.punto,G.verso,f,c.speed,c.profile,1.08,G.lungo,1):Infinity;
  let braking=policy==='novice-brake'&&!shortcut&&!c.onBridge&&!c.jump&&!c.boxTransit&&!c.deskBridge&&c.speed>Math.max(c.profile.max*.60,cap+12);
  if(process.env.RC22_BRAKE_POLICY==='selective'&&policy==='novice-brake'){
   const forecast=Math.abs(K.angleDiff(G.verso(f+Math.max(55,c.speed*.30)/G.lungo),G.verso(f))),latent=(c.skidVX||0)*-Math.sin(c.a)+(c.skidVY||0)*Math.cos(c.a),risk=forecast>.48||Math.abs(a)>.28||Math.abs(latent)>c.speed*.18&&Math.sign(latent)!==Math.sign(steer);
   braking=!shortcut&&!c.onBridge&&!c.jump&&!c.boxTransit&&!c.deskBridge&&risk&&c.speed>Math.max(c.profile.max*.74,cap+20);
  }
  api.input(0,{steer,gas:true,brake:braking});api.step(3);
  if(race.countdown>0||c.done)continue;driveTicks+=3;if(braking)brakeTicks+=3;const slip=Math.abs(c.r45Slip||0);if(slip>.26)slipTicks+=3;if(Math.abs(steer)>.75&&c.speed>200)highSteerTicks+=3;maxSlip=Math.max(maxSlip,slip);
 }
 return {design,protected:process.env.RC22_PROTECTED==='1',brakePolicy:process.env.RC22_BRAKE_POLICY||'forecast',track,car,n,seed,policy,candidate,difficulty,requestedLaps:laps,wallMs:Date.now()-started,driveTicks,brakeTicks,slipTicks,highSteerTicks,maxSlipDeg:round(maxSlip*180/Math.PI),...measures(h)};
}
if(require.main===module){
 const args=process.argv.slice(2);for(const raw of args){const opts=JSON.parse(raw);for(const candidate of (opts.onlyCandidate?[true]:opts.onlyBaseline?[false]:[false,true]))for(const policy of (opts.onlyPolicy?[opts.onlyPolicy]:['expert','novice','novice-brake']))console.log(JSON.stringify(drive({...opts,candidate,policy})));}
}
module.exports={open,drive,yawFactor,design};
