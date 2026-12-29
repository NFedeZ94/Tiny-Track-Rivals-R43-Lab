'use strict';
const A=require('node:assert/strict'),test=require('node:test');const E=require('./race/r45-bagno-r11-online-lab.cjs'),{browser}=require('./race/r45-pageless.cjs');const pg=browser({w:926,h:428});pg.TTR_PAGELESS=true;pg.document.baseURI='http://localhost/index.html';for(const s of E.loadScripts())s.runInContext(pg,{timeout:20000});const X=pg.TTRExtraPilot,R=pg.TTRRegole3D,K=pg.TTRCore;
const flags={mode:'race',r22CurbsV1:true,r23CurbPoseV1:true,r24CurbSpacingV1:true,fixedCurbsV1:true,sofaR19V1:true,drivingV2:true,roadReturnV1:true};
function probe(id,index,extra={}){const o=X.curbs(id)[index],c={x:o.x,y:o.y,a:o.a+Math.PI/2,speed:150,width:2,length:2,jump:0,jumpCd:0,flags:[true,true,true],lapsCompleted:0};const r={...flags,trackId:id,time:1,cars:[c],player:c,...extra};r.regole3d=R.crea(r,[]);R.cordolo(c,r);return {events:r.regole3d.colpi.map(e=>e.pezzo),count:r.regole3d.pezzi.length,speed:c.speed};}
for(const id of X.ids)test(id+' straight selective visual/physical gaps, old proofs unaffected',()=>{
 const T=X.track(id),a=X.curbs(id),removed=new Set(X.spacingRemoved(id));A(removed.size>0&&removed.size<a.length*.25);
 for(const side of [-1,1]){const row=a.map((o,i)=>({...o,i})).filter(o=>o.side===side);for(let i=0;i<row.length;i++)if(removed.has(row[i].i)){A(i>=1&&i<row.length-1);A(!removed.has(row[i-1].i)&&!removed.has(row[i+1].i));
 const prev=row[i-1],o=row[i],next=row[i+1],d=Math.hypot(prev.x-o.x,prev.y-o.y),e=Math.hypot(o.x-next.x,o.y-next.y),span=Math.hypot(prev.x-next.x,prev.y-next.y),duplicate=id==='lab-finale'&&Math.min(d,e)<12&&Math.max(d,e)<=16&&span<=24&&Math.abs(K.angleDiff(prev.a,o.a))<.4&&Math.abs(K.angleDiff(o.a,next.a))<.4;
 if(duplicate){A(!probe(id,o.i).events.includes(o.i));continue;}
 A(i>=2&&i<row.length-2);for(let j=i-2;j<=i+2;j++){A(Math.abs(K.angleDiff(row[j].a,row[i].a))<.075+1e-8);if(j>i-2){const gap=Math.hypot(row[j].x-row[j-1].x,row[j].y-row[j-1].y);A(gap>2.5&&gap<46);}if(id==='sofa-loop'){const p=K.nearestTrack(row[j],T.points).p;A(!(p>.04&&p<.40)&&!(p>.60&&p<.80));A(!T.cable.points.some(([x,y])=>Math.hypot(x-row[j].x,y-row[j].y)<T.laneHalf+80));}}}}
 // Find an isolated removed anchor, guaranteeing the test chassis is not
 // simultaneously contacting an adjacent retained, visibly physical marker.
 const i=[...removed].find(i=>a.every((o,j)=>j===i||Math.hypot(o.x-a[i].x,o.y-a[i].y)>14));A(Number.isInteger(i));
 const now=probe(id,i),old=probe(id,i,{r24CurbSpacingV1:false});A.equal(now.events.length,0);A(old.events.includes(i));A.equal(now.speed,150);A(old.speed<150);A.equal(now.count,a.length);A.equal(old.count,a.length);
 for(const opts of [{mode:'online'},{mode:'elimination'},{mode:'career',careerScene:id==='market-rush'?'palco-r24-market-cart-v1':'palco-r24-curb-spacing-v1',certifiedCareer:true,proof:true},{mode:'trial',trialScene:id==='market-rush'?'palco-r24-market-cart-v1':'palco-r24-curb-spacing-v1',proof:true}])A.equal(probe(id,i,opts).events.length,0);
 const historical=probe(id,i,{mode:'trial',trialScene:'palco-r23-polish-v1',proof:true});A(historical.events.includes(i));
 const keep=a.findIndex((o,j)=>!removed.has(j)&&a.every((q,k)=>k===j||Math.hypot(o.x-q.x,o.y-q.y)>14));A(keep>=0);A(probe(id,keep).events.includes(keep));
 if(id==='lab-finale')A(removed.size>=60,'overlapping Lab anchors must be visibly reduced');console.log(id,removed.size+'/'+a.length+' gaps; '+(100*removed.size/a.length).toFixed(1)+'% total, 1 in 3 on long straight rows; Lab only overlapping same-side groups');
});
