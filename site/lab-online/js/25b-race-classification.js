/* R15M14: frozen classification and explicitly estimated completion times. */
(()=>{'use strict';
const valid=n=>typeof n==='number'&&Number.isFinite(n),real=c=>c.done&&valid(c.finishTime),progress=c=>window.TTRCore.racePosition(c);
function compare(a,b){const ar=real(a),br=real(b);if(ar&&br)return a.finishTime-b.finishTime||a.id-b.id;if(ar!==br)return ar?-1:1;return progress(b)-progress(a)||(a.gridSlot??a.id)-(b.gridSlot??b.id)||a.id-b.id;}
function sample(race){if(race.mode!=='race'&&race.mode!=='career')return;const t=race.time;for(const c of race.cars){const q=c.resultPace??={laps:[],lap:0,cross:0,samples:[]};if(c.lapsCompleted>q.lap){if(c.lapsCompleted===q.lap+1&&t>q.cross)q.laps.push(t-q.cross);q.lap=c.lapsCompleted;q.cross=t;}if(!q.samples.length||t-q.samples.at(-1).t>=.25){q.samples.push({t,p:progress(c)});while(q.samples.length>1&&t-q.samples[0].t>4)q.samples.shift();}}}
function estimate(c,race){const p=progress(c),left=Math.max(.001,3-p),q=c.resultPace,ls=(q?.laps||[]).filter(v=>valid(v)&&v>0),avg=ls.length?ls.reduce((a,b)=>a+b,0)/ls.length:(p>.15?race.time/p:30);
 // 3D view: under the cushion the phase stands still, the car does not.
 if(race.regole3d&&c.boxTransit>0)return race.time+c.boxTransit+Math.max(.1,(3-c.lapsCompleted-window.TTRBoxTrack.exit)*avg);
 const last=q?.samples?.at(-1),first=q?.samples?.[0];
 const recent=last&&first&&last.t-first.t>=1?(last.p-first.p)/(last.t-first.t):0;const baseline=1/Math.max(1,avg);
 const rate=recent>0?Math.max(baseline*.4,Math.min(baseline*2.5,recent))*.45+baseline*.55:baseline*.8;return race.time+Math.max(.1,left/rate);}
function freeze(race){if(race.finalClassification)return race.finalClassification;
 const expected=race.regole3d?new Map(race.cars.filter(c=>!real(c)).map(c=>[c,estimate(c,race)])):null;
 const by=expected?(a,b)=>real(a)||real(b)?compare(a,b):expected.get(a)-expected.get(b)||compare(a,b):compare;
 const sorted=race.cars.slice().sort(by),offline=race.mode==='race'||race.mode==='career';let previous=0;const rows=sorted.map((c,i)=>{const actual=real(c),candidate=offline&&!actual?estimate(c,race):null,projected=offline&&!actual&&!(race.trackId==='market-rush'&&(progress(c)<2.65||!(c.resultPace?.laps||[]).length||candidate>race.time+30||previous>race.time+30));const time=actual?c.finishTime:projected?Math.max(race.time+.1,previous+.1,candidate):null;if(time!==null)previous=time;return Object.freeze({id:c.id,model:c.profile.id,position:i+1,progress:progress(c),laps:c.lapsCompleted,phase:c.p,speed:c.speed,time,estimated:projected,...(race.trackId==='market-rush'&&!actual&&!projected?{unfinished:true}:{})});});const winner=rows[0]?.time;return race.finalClassification=Object.freeze(rows.map(r=>Object.freeze({...r,gap:r.time!==null&&winner!==null&&winner!==undefined?Math.max(0,r.time-winner):null})));}
window.TTRClassification=Object.freeze({sample,freeze,compare});})();
