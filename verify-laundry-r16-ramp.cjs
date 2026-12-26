'use strict';
const test=require('node:test'), A=require('node:assert/strict');
const S=require('./site/js/30b-season-rules.js');
test('R16 ironing board has continuous height, flat ends, unchanged horizontal footprint and lower grade',()=>{
 const s=S.get('laundry-slide').track.shortcuts[0], L=s.length, d=54/L,e0=.2725-d,e1=.7275+d;
 A.equal(s.rampProfile,'cosine-c2-r16'); A.equal(s.samples.length,131);A.equal(s.halfWidth,60);
 A.equal(S.get('laundry-slide').track.points.length,893);A.ok(Math.abs(s.at(e0).z)<1e-10);A.equal(s.at(.2725).z,15.75);A.equal(s.at(.7275).z,15.75);A.ok(Math.abs(s.at(e1).z)<1e-10);
 let peak=0,maxJump=0,prior=null, dz=0;const dt=1/24000;
 for(let i=1;i<=24000;i++){const t=i*dt,a=s.at(t-dt),b=s.at(t),g=(b.z-a.z)/(Math.hypot(b.x-a.x,b.y-a.y)||1);
  peak=Math.max(peak,Math.abs(g));if(prior!==null)maxJump=Math.max(maxJump,Math.abs(g-prior));prior=g;
  A.ok(b.z>=0&&b.z<=15.75+1e-8);
 }
 for(let i=0,arc=0;i<s.samples.length;i++){if(i)arc+=Math.hypot(s.samples[i].x-s.samples[i-1].x,s.samples[i].y-s.samples[i-1].y);dz=Math.max(dz,Math.abs(s.at(arc/L).z-s.samples[i].z));}
 A.ok(peak>.36&&peak<.366);A.ok(maxJump<.003);A.ok(dz<.000006);
 console.log(JSON.stringify({peakGrade:peak,incrementalSlopeAt1Over24000:maxJump,maximumSampleMismatch:dz}));
});
