'use strict';
const A=require('node:assert/strict'),test=require('node:test'),fs=require('node:fs'),path=require('node:path');
const core=require('./site/js/01-core.js'),mirror=require('./site/lab-r22d/js/01-core.js');
const root=fs.readFileSync(path.join(__dirname,'site/js/06-game-legacy.js'),'utf8');
test('legacy flag exact, mirror parity, low-speed mild drift unchanged',()=>{
 const old=(vx,vy,oldA,a,speed,grip,stability,dt)=>{
  const v=Math.abs(speed),g=core.clamp(grip||1,.22,1.5),st=core.clamp(stability||1,.5,1.5);
  const nx=-Math.sin(a),ny=Math.cos(a),fx=Math.cos(a),fy=Math.sin(a);
  const previousX=Math.cos(oldA)*speed+(vx||0),previousY=Math.sin(oldA)*speed+(vy||0);
  const lateral=previousX*nx+previousY*ny,budget=590*g*st*dt,retained=Math.sign(lateral)*Math.max(0,Math.abs(lateral)-budget);
  const capped=core.clamp(retained,-v*.58,v*.58),longitudinal=core.clamp(previousX*fx+previousY*fy-speed,-v*.20,v*.12)*Math.exp(-5*dt);
  return {x:nx*capped+fx*longitudinal,y:ny*capped+fy*longitudinal,slip:Math.atan2(capped,Math.max(1,v))};
 };
 let count=0;
 for(const v of [0,80,160,195,230,260,308.4,336])for(const side of [-200,-60,0,60,200])for(const a of [-.04,0,.04])for(const g of [.55,.8,1,1.2])for(const st of [.75,1,1.25]){
  const p=[0,side,0,a,v,g,st,1/60];
  A.deepEqual(core.r45Skid(...p),old(...p));A.deepEqual(mirror.r45Skid(...p),old(...p));
  for(const pedal of [false,true])A.deepEqual(core.r45Skid(...p,true,pedal),mirror.r45Skid(...p,true,pedal));
  if(v<=230)A.deepEqual(core.r45Skid(...p,true,false),old(...p));
  count++;
 }
 console.log('legacy/mirror samples:',count);
});
test('severe oversteer increases drift only when into slide; braking and countersteer still work',()=>{
 const into=[0,-95,0,.045,308.4,1,1,1/60],away=[0,-95,0,-.045,308.4,1,1,1/60];
 const v0=core.r45Skid(...into),v1=core.r45Skid(...into,true,false),pedal=core.r45Skid(...into,true,true);
 A.ok(Math.abs(v1.slip)>Math.abs(v0.slip));A.ok(Math.abs(pedal.slip)<Math.abs(v0.slip));
 A.equal(core.r45Skid(...away,true,false).slip,core.r45Skid(...away).slip);
});
test('practice is explicit offline 3D only, no progression; CPU forecast and source use the same guard',()=>{
 for(const s of ['!!race.regole3d&&!window.TTR_PAGELESS', "['race','elimination'].includes(requestedMode)",'!race.careerV2&&!race.tutorial&&!race.r28?.cup',"new URLSearchParams(location.search).get('drivingLab')==='rc22'",'if(!race?.drivingV2){window.TTRR29?.result(race);r28Result();}',"drivingLab:session?.drivingV2===true?'rc22-overdrive':'legacy'"])A.ok(root.includes(s),s);
 A.ok(root.includes('race.drivingV2===true&&!K.arcadeRecoveryProtected(c)&&!c.onBridge&&!c.bridgeFalling&&!c.bridgeFallAudit&&!(c.impactGrace>0),!!ctl.pedal'));
 const cpu=fs.readFileSync(path.join(__dirname,'site/js/70e-pilota-3d.js'),'utf8');
 A.ok(cpu.includes('c.drivingV2===true&&!K.arcadeRecoveryProtected(c)&&!c.onBridge&&!c.bridgeFalling&&!c.bridgeFallAudit&&!(c.impactGrace>0),k*DT<comando.per&&comando.pedal===true'));
});
test('served kernel equals the selected in-memory candidate within floating-point tolerance',{skip:!process.env.TTR_RC22_BASE_DIR},()=>{
 Object.assign(process.env,{RC22_YAW_EXCESS:'1',RC22_GRIP_REDUCTION:'.26',RC22_SLIP_CAP:'.08',RC22_DRAG:'.04',RC22_PROTECTED:'1',RC22_PROFILE_AWARE:'1',RC22_MIN_FACTOR:'0',RC22_PEDAL_RECOVERY:'.18',RC22_SPEED_START:'230',RC22_SIDE_START:'.18',RC22_SIDE_RAMP:'.20'});
 const L=require('./race/lab-rc22-driving.cjs'),{K}=L.open({track:'colazione-turbo',n:2,candidate:true});
 let count=0;
 for(const p of K.profiles.map(x=>K.ttrCalibratedProfile(x)))for(const speed of [0,70,160,195,230,260,p.max,p.max*1.42])for(const oldSide of [-150,0,45,145])for(const turn of [-.04,0,.04])for(const pedal of [false,true]){
  const args=[0,oldSide,0,turn,speed,p.gripFactor,p.stabilityFactor,1/60,true,pedal],a=K.r45Skid(...args),b=core.r45Skid(...args);
  for(const key of ['x','y','slip'])A.ok(Math.abs(a[key]-b[key])<=1e-10);
  count++;
 }
 console.log('selected laboratory vs actual served kernel:',count,'samples');
});
