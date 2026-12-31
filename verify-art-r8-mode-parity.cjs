'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),A=require('node:assert/strict');
const repo=__dirname,site=path.join(repo,'site'),{browser}=require(path.join(repo,'race/r45-pageless.cjs'));
const files=[...fs.readFileSync(path.join(site,'index.html'),'utf8').matchAll(/<script src="(js\/[^"?]+)/g)].map(m=>m[1]);const end=files.indexOf('js/06-game-legacy.js');A.ok(end>0);
const core='js/06-game-legacy.js';
const source=fs.readFileSync(path.join(site,core),'utf8');
function instrument(s){
 const marker=' // Time-trial records and ghosts are local to the actual physical scene, never the requested preview.';
 A.equal(s.split(marker).length,2);
 s=s.replace(marker,`if(window.__qaCapture){let gate=race.bathFoamPilot||null;return {trackId:race.trackId,regole:race.regole3d?.versione||null,foam:gate?.state??null,cotton:!!race.bathCottonHops,palco3d:!!race.palco3d,sofa:!!race.sofaR19V1,curbs:race.regole3d?.pezzi?.length??0};}\n`+marker);
 const i=s.lastIndexOf('})();');A.ok(i>0);
 return s.slice(0,i)+`window.__qaParity=(id,mode,cup,webgl,explicit2d=false)=>{race=null;preparedCircuitId=null;selectedTrackId=id;selectedCar=0;TTRModeConfigs.race={...TTRModeDefaults.race,racers:'4',...(explicit2d?{vista:'2d'}:{})};r28Cup=cup?{id:'qacup',index:0,car:0,opponents:[1,2,3],difficulty:'1',scene3d:true}:null;window.TTR_PAGELESS=false;ttrPalcoPreparedTrack=id;ttrPalcoReady=webgl;window.TTRPalco3D={pronto:()=>webgl};window.__qaCapture=true;return initRaceR39Base(mode,null);};`+s.slice(i);
}
const common=files.slice(0,end+1).map(f=>f===core?null:new vm.Script(fs.readFileSync(path.join(site,f),'utf8'),{filename:f}));
function ctx(s){const p=browser({w:932,h:430});p.TTR_PAGELESS=true;common[0].runInContext(p);new vm.Script('const '+['Math','Number','Object','Array','Map','Set','WeakMap','JSON','performance'].map(n=>n+'=globalThis.'+n).join()+';').runInContext(p);new vm.Script("window.TTRCameraLab={angle:70,tilted:true,factor:Math.sin(70*Math.PI/180),heightFactor:Math.cos(70*Math.PI/180),offline:true};").runInContext(p);for(const sc of common.slice(1,-1))sc.runInContext(p);new vm.Script(instrument(s),{filename:core}).runInContext(p);return p;}
const cases=[
 ['Bagno race native','bagno-sprint','race',false,true,false],
 ['Bagno race fallback','bagno-sprint','race',false,false,false],
 ['Bagno elim fallback','bagno-sprint','elimination',false,false,false],
 ['Bagno explicit 2D test','bagno-sprint','race',false,false,true],
 ['Sofa normal','sofa-loop','race',false,false,false],
 ['Sofa Grand Prix','sofa-loop','race',true,false,false],
];
const test=require('node:test');
for(const [name,...args] of cases)test(name,()=>{
 const p=ctx(source),r=p.__qaParity(...args);
 if(name.startsWith('Bagno')&&!name.includes('explicit')){A.equal(r.regole,'R4');A.equal(r.curbs,p.TTRCordoli3D['bagno-sprint'].pezzi.length);A(r.curbs>170);A.equal(r.foam,null);A.equal(r.cotton,false);}
 if(name.includes('explicit')){A.equal(r.regole,null);A.equal(r.foam,null);A.equal(r.cotton,false);}
 if(name.startsWith('Sofa')){A.equal(r.regole,'R4');A.equal(r.curbs,p.TTRCordoli3D['sofa-loop'].pezzi.length);A(r.curbs>180);A.equal(r.sofa,true);}
});
