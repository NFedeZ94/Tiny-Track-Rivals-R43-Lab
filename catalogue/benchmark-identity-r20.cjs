'use strict';
// Diagnostic ideal centreline only: identical 60 Hz driver, no collisions, pickups,
// props, shortcuts or throttle variation. Not a complete lap simulation or ranking proof.
const K=require('../site/js/01-core.js'),B=require('../site/js/15-box-biliardo-track.js'),G=require('../site/js/27-garden-track.js');
const manifest=require('../site/lab-r22d/assets/future-vehicles/manifest.json');
const profiles=[...K.profiles.map(p=>({name:p.name,active:true,id:p.id,p:K.ttrCalibratedProfile(p,true,true)})),...manifest.vehicles.filter(v=>v.statsDomain==='land').map(v=>({name:v.displayName,active:false,id:v.id,p:v.physicsProposal.calibrated}))];
const dt=1/60,tracks=[['colazione',K.trackPoint,K.tangent,K.TRACK_LENGTH],['biliardo',B.point,B.tangent,B.length],['giardino',G.main.point,G.tangent,G.main.length]];
function lap(p,T,surface=1){
 let s=0,v=0,i=0;
 while(s<T[3]&&i<10000){const cap=K.r45CurveCap(T[1],T[2],s/T[3],v,p,1,T[3],surface);v=K.stepDriveSpeed(v,v>cap+3?{pedal:true}:{gas:true},dt,p);s+=Math.max(1,v)*dt;i++;}
 if(s<T[3])throw Error('Incomplete diagnostic: '+T[0]);return i*dt;
}
const round=v=>Math.round(v*100)/100;
const rows=profiles.map(({name,id,active,p})=>({id,name,active,laps:tracks.map(t=>round(lap(p,t))),wetGarden:round(lap(p,tracks[2],.70))}));
const base=rows[0];for(const v of rows){v.meanPct=round(100*(v.laps.reduce((s,n,i)=>s+n/base.laps[i],0)/3-1));v.wetPct=round(100*(v.wetGarden/base.wetGarden-1));}
console.log(JSON.stringify(rows,null,2));
