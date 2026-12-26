'use strict';
const assert=require('node:assert/strict');
const root=process.argv[2]||process.cwd();
for(const dir of ['site','site/lab-r22d']){
 const {track:T,rules:R}=require(root+'/'+dir+'/js/29b-sofa-loop-rules.js');
 assert.equal(R.magazinePose({p:.22}).z,68);assert.equal(R.levelPose({p:.22}).z,0);assert.equal(R.levelPose({p:.4}).z,112);
 let max=0,prev=R.levelPose({p:0}).z;
 for(let i=1;i<=7200;i++){const p=i/7200,z=R.levelPose({p}).z;assert.ok(Number.isFinite(z)&&z>=0&&z<=112);max=Math.max(max,Math.abs(z-prev));prev=z;}
 assert.ok(max<.18);
 for(let i=0;i<2;i++){let b=T.magazines[i].bounds;assert.equal(R.levelRamp(b[0],i),0);assert.equal(R.levelRamp(b[2],i),112);const grade=112/(b[2]-b[0]);for(let x=b[0]+1;x<=b[2];x++){assert.ok(Math.abs((R.levelRamp(x,i)-R.levelRamp(x-1,i))-grade)<1e-10);}}
 assert.ok(R.levelPose({p:.31}).pitch>0);assert.ok(R.levelPose({p:.70}).pitch<0);
 assert.equal(R.levelShortcutPoint(.5).z-R.shortcutPoint(.5).z,80);
 console.log(dir,'7200 points; max support delta',max,'legacy unaffected, level plane exact');
}
