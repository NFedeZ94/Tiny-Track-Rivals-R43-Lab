'use strict';
// RC33: bounded exact adapter for immutable R22C.1 engine; certified modes unchanged.
const fs=require('node:fs'),path=require('node:path');
const replace=(s,a,b)=>{if(s.split(a).length!==2)throw Error('RC33 adapter mismatch: '+a.slice(0,90));return s.replace(a,()=>b)};
module.exports=(name,s)=>{
 if(name==='10c-mode-elimination.js'){
  const source=fs.readFileSync(path.join(__dirname,'../site/js/10c-mode-elimination.js'),'utf8');
  const helper=source.split('// RC33_SHORTCUT_PROGRESS_BEGIN\n')[1]?.split('// RC33_SHORTCUT_PROGRESS_END')[0];if(!helper)throw Error('Missing shared RC33 shortcut progress');
  s=replace(s,'function eliminationProgressUpdate(c,pr,dt){',helper+'function eliminationProgressUpdate(c,pr,dt){');
  s=replace(s," let near=c.routeResolvedNear||nearestCourse(c,points);"," let near=c.routeResolvedNear||nearestCourse(c,points);\n if(creditVerifiedShortcut(c,near,prev))return;");
  s=replace(s,"if(a.onBridge||b.onBridge||a.deskExitRamp||b.deskExitRamp||a.boxTransit>0||b.boxTransit>0)break;","if(a.onBridge||b.onBridge||a.deskExitRamp||b.deskExitRamp||a.boxTransit>0||b.boxTransit>0||shortcutCameraV1()&&(a.seasonBranch||b.seasonBranch||a.sofaBranch||b.sofaBranch))break;");
  s=replace(s,"c.jump>0||(garden&&","c.jump>0||shortcutCameraV1()&&(c.seasonBranch||c.sofaBranch)||(garden&&");
 }
 if(name==='06-game-legacy.js'){
  s=replace(s," const proposed=isBox()?(ranked.find(c=>!(c.boxTransit>0))||ranked[0]):ranked[0];\n const incumbent=active.find(c=>c.id===elimCameraId&&!(isBox()&&c.boxTransit>0));"," const followShortcut=!race.proof&&!race.certifiedCareer&&!race.careerV2;\n const incumbent=active.find(c=>c.id===elimCameraId&&(!isBox()||followShortcut||!(c.boxTransit>0)));\n // The legal tunnel credit arrives at the outlet. Keep the entering leader until\n // then; the camera travels through the pocket trajectory, not another road car.\n const proposed=isBox()?(followShortcut?(incumbent?.boxTransit>0?incumbent:ranked[0]):(ranked.find(c=>!(c.boxTransit>0))||ranked[0])):ranked[0];");
  s=replace(s," const bad=c=>c.done||c.eliminated||c.onBridge||c.bridgeMissActive||c.bridgeLandingActive||"," const bad=c=>c.done||c.eliminated||c.onBridge||(!race.proof&&!race.certifiedCareer&&!race.careerV2&&(c.seasonBranch||c.sofaBranch))||c.bridgeMissActive||c.bridgeLandingActive||");
  s=replace(s," const unsafe=c=>c.eliminated||c.done||c.tableFalling>0||c.routePinch||c.respawnGrace>0||"," const unsafe=c=>c.eliminated||c.done||c.tableFalling>0||c.routePinch||c.respawnGrace>0||(!race.proof&&!race.certifiedCareer&&!race.careerV2&&(c.seasonBranch||c.sofaBranch))||");
 }
 return s;
};
