/* R58 Career Cups: versioned progression only. Never changes the historic replay rules. */
(function(root){
'use strict';
const old=root.TTRCareerCore,L=root.TTRLegendRules;if(!old||!L||root.TTRCareerCups)return;
const KINDS=['race','challenge','mastery'],START=['scatto','tuono','polvere','turbovan'];
const PTS=[25,18,15,12,10,8,6,4],SCENE=old.R51_CAREER_SCENE;
const CUPS=['Rookie','Pro','Master'].map((name,tier)=>({id:'cup-'+tier,name,tier,racers:4+2*tier,tracks:Array.from({length:4},(_,j)=>tier*4+j)}));
const cars=['scatto','tuono','scatto','turbovan','turbovan','polvere','tuono','scatto','polvere','turbovan','tuono','scatto'];
const trials=[[0,59000,'r45-trial-r11-local-v1'],[2,112000,'r45-trial-r11-local-v1'],[5,113000,'r45-trial-r44-polish-v1'],[6,106000,'r45-trial-r33-market-v1'],[9,112000,'r45-trial-r44-polish-v1'],[11,128000,'r45-trial-r46-laboratorio-v1']];
const rivals=[1,4,10];
const SPECIAL=[['trial-0','trial-2','rival-1'],['trial-5','trial-6','rival-4'],['trial-9','trial-11','rival-10']];
const RULES=[
 ['metrocab',null,['0:race']],['brezza',null,['2:race'],['2:challenge','trial-2']],
 ['titan',0,[],['1:challenge','rival-1']],['campanella',0,[],['3:challenge','3:mastery']],
 ['lampo',1,['4:race'],['4:challenge','rival-4']],['martello',1,[],['5:challenge','trial-5']],
 ['retrosprint',1,[],['6:mastery','trial-6']],['interceptor',1,[],['7:challenge','7:mastery']],
 ['enduro',2,[],['8:challenge','8:mastery']],['volt',2,[],['9:mastery','trial-9']],
 ['hotflash',2,[],['10:challenge','10:mastery','rival-10']],['cava',2,[],['11:challenge','11:mastery','trial-11']]
];
const ALL=[...START,...RULES.map(x=>x[0]),'tempesta','apex','behemoth','neon'];
const copy=x=>JSON.parse(JSON.stringify(x));
const validOrder=(o,n)=>Array.isArray(o)&&o.length===n&&new Set(o).size===n&&o.every(i=>Number.isSafeInteger(i)&&i>=0&&i<n);
const fullMedals=()=>({...old.fresh(true),medals:Object.fromEntries(Array.from({length:36},(_,i)=>[Math.floor(i/3)+':'+KINDS[i%3],true]))});
function score(legs,n){
 const pts=Array(n).fill(0),wins=Array(n).fill(0);
 for(const l of legs){l.order.forEach((v,i)=>pts[v]+=PTS[i]);wins[l.order[0]]++;}
 const last=legs.at(-1)?.order||Array.from({length:n},(_,i)=>i);
 const order=Array.from({length:n},(_,i)=>i).sort((a,b)=>pts[b]-pts[a]||wins[b]-wins[a]||last.indexOf(a)-last.indexOf(b)||a-b);
 return {pts,wins,order};
}
const blankCup=()=>({legs:[],passed:false,champion:false,bestRank:null,attempt:1});
function state58(raw,active=true){
 const s=old.activate(raw,active);
 if(!active)return s;
 const r=raw?.r58,had=r?.v===58;
 const r58={v:58,preserved:had?[...new Set((Array.isArray(r.preserved)?r.preserved:[]).filter(id=>ALL.includes(id)))]:old.earned(s,true).filter(id=>ALL.includes(id)),
  cups:CUPS.map((c,i)=>{
   const x=had?r.cups?.[i]:null;
   if(!x||!Array.isArray(x.legs)||x.legs.length>4||!x.legs.every((l,j)=>l?.track===c.tracks[j]&&validOrder(l.order,c.racers)))return blankCup();
   const legs=x.legs.map(l=>({track:l.track,order:[...l.order]}));
   const bestRank=legs.length===4?score(legs,c.racers).order.indexOf(0)+1:null;
   return {legs,passed:bestRank!==null&&bestRank<=2,champion:bestRank===1,bestRank,attempt:Number.isSafeInteger(x.attempt)&&x.attempt>=1?x.attempt:1};
  }),bonus:Object.fromEntries(SPECIAL.flat().filter(id=>had&&r.bonus?.[id]===true).map(id=>[id,true])),
  legend:L.normalize(had?r.legend:null),visited:[]};
 r58.visited=[...new Set(r58.cups.flatMap(c=>c.legs.map(l=>l.track)))];
 s.r58=r58;
 return s;
}
const count=s=>Object.keys(s.medals).length;
const proof=(s,k)=>k.includes(':')?s.medals[k]===true:s.r58.bonus[k]===true;
const cup=(s,t)=>s.r58.cups[t].passed;
const certified=(s,t)=>cup(s,t)&&SPECIAL[t].some(k=>proof(s,k));
const cupOpen=(s,t)=>t===0||certified(s,t-1);
function eligible(s,id){
 const r=RULES.find(x=>x[0]===id);if(r)return (r[1]===null||cup(s,r[1]))&&r[2].every(k=>proof(s,k))&&(!r[3]||r[3].some(k=>proof(s,k)));
 if(id==='tempesta')return count(s)>=9;
 if(id==='apex')return count(s)>=21;
 if(id==='behemoth')return count(s)>=30;
 if(id==='neon')return s.finalWon===true;
 return false;
}
const owned=s=>[...new Set([...START,...s.r58.preserved,...ALL.filter(id=>eligible(s,id))])];
const finalOpen=s=>!s.finalWon&&CUPS.every(c=>certified(s,c.tier));
const missing=(s,i)=>KINDS.filter(k=>!s.medals[i+':'+k]);
const complete=s=>s.finalWon&&ALL.every(id=>owned(s).includes(id))&&count(s)===36&&CUPS.every(c=>s.r58.cups[c.tier].champion&&SPECIAL[c.tier].every(k=>proof(s,k)));
function parse(id){
 const legend=L.byId(id);if(legend)return legend;
 if(id==='final')return {id,kind:'final',index:11,tier:2};
 let m=/^cup-([0-2])-([0-3])$/.exec(id);
 if(m)return {id,kind:'cup',tier:+m[1],leg:+m[2],index:+m[1]*4+ +m[2]};
 m=/^(trial|rival|technical)-(\d{1,2})$/.exec(id);
 if(!m||+m[2]>11||String(+m[2])!==m[2])return null;
 const index=+m[2],kind=m[1],t=trials.find(x=>x[0]===index);
 if(kind==='trial'&&!t||kind==='rival'&&!rivals.includes(index))return null;
 return {id,kind,index,tier:Math.floor(index/4),...(t&&kind==='trial'?{targetMs:t[1],version:t[2]}:{})};
}
function available(s,id,retry=false){
 const e=parse(id);if(!e)return false;
 if(e.kind==='final')return !retry&&finalOpen(s);
 if(e.legend)return s.finalWon===true&&!retry&&!s.r58.legend[id];
 if(!cupOpen(s,e.tier))return false;
 if(e.kind==='cup'){
  const c=s.r58.cups[e.tier];
  return retry?c.legs.length===4&&!c.champion&&c.legs[e.leg].order[0]!==0:!c.passed&&c.legs.length===e.leg;
 }
 return !retry&&s.r58.visited.includes(e.index)&&(e.kind==='technical'?missing(s,e.index).length>0:!s.r58.bonus[id]);
}
function next(s){
 for(let t=0;t<3;t++){
  if(!cupOpen(s,t))continue;
  const c=s.r58.cups[t];
  if(c.legs.length<4)return {id:'cup-'+t+'-'+c.legs.length,retry:false};
  if(!c.passed){const i=c.legs.findIndex(l=>l.order[0]!==0);if(i>=0)return {id:'cup-'+t+'-'+i,retry:true};}
  if(!certified(s,t)){const id=SPECIAL[t].find(x=>available(s,x));if(id)return {id,retry:false};}
 }
 return finalOpen(s)?{id:'final',retry:false}:null;
}
function event(raw,id,retry=false,car=null){
 const s=state58(raw),p=parse(id);if(!p||!available(s,id,retry))return null;
 const index=p.index,boss=p.kind==='final',fixed=car||p.car||cars[index];
 if(p.kind==='trial'&&fixed!==(p.car||cars[index]))return null;
 if(p.kind==='trial')return {...p,trackId:old.trackIds[index],car:p.car||cars[index],missionOrder:58,careerEvent:id,retryLeg:false,scene:SCENE};
 if(boss){if(!owned(s).includes(fixed)&&fixed!=='volt'||fixed==='neon')return null;}
 else if(fixed!==(p.car||cars[index]))return null;
 const base=old.event(fullMedals(),index,boss);
 return {...(p.legend?L.raceConfig(id,base):base),...(p.kind==='rival'?{eventMode:'race',racers:2,laps:3,goal:0,forcedCar:fixed}:{}),
  missionOrder:58,careerEvent:id,retryLeg:retry===true,car:fixed,fixedSelection:boss?null:fixed,scene:SCENE};
}
function recordOK(e,r,order){
 if(!r||r.mode!=='career'||r.finished!==true||r.careerVersion!==2||r.scene!==SCENE||r.trackIndex!==e.index||r.trackId!==e.trackId||r.carId!==e.car||r.boss!==e.boss||r.eventMode!==e.eventMode||r.racerCount!==e.racers||r.laps!==e.laps||!validOrder(order,e.racers)||r.place!==order.indexOf(0)+1||!Number.isSafeInteger(r.respawns)||r.respawns<0)return false;
 if(e.legend)return e.eventMode==='race'?r.laps===3&&(!L.byId(e.careerEvent)?.monomarca||r.opponentId===e.car):Array.isArray(r.scores)&&r.scores.length===e.racers&&r.scores.every(x=>Number.isSafeInteger(x)&&x>=0)&&Array.isArray(r.roundRows)&&r.roundRows.length>0;
 if(e.careerEvent.startsWith('rival-'))return r.laps===3&&r.opponentId===e.car;
 return old.applyResult(fullMedals(),r,true).accepted===true;
}
function satisfied(r,kind){
 if(kind!=='mastery')return old.missionSatisfied(r,kind);
 const clean=r.respawns===0&&r.failed===0;
 if(r.trackIndex===8)return r.eventMode==='race'&&r.laps===3&&r.place<=2&&clean&&Array.isArray(r.lapRows)&&r.lapRows.length===3&&r.lapRows.every((x,j)=>x.lap===j+1)&&r.lapRows[1].shortcuts>=1&&r.lapRows[2].shortcuts>=1&&r.pickups>=3;
 if(r.trackIndex===7)return r.eventMode==='elimination'&&r.place<=2&&clean&&Array.isArray(r.scores)&&r.scores[r.playerId]>=2&&Array.isArray(r.roundRows)&&r.roundRows.filter(x=>x.winner===r.playerId&&x.respawns===0&&x.failed===0).length>=2&&r.pickups>=2;
 return old.missionSatisfied(r,kind);
}
function award(raw,id,retry,car,receipt){
 const s=state58(raw),before=owned(s),prior=new Set(Object.keys(s.medals)),e=event(s,id,retry,car),bad={accepted:false,state:s,newMedals:[],newUnlocks:[],success:false};
 if(!e)return bad;
 const p=parse(id),r=receipt?.record,order=receipt?.order;let success=false;
 if(p.kind==='trial'){
  const ms=receipt?.ms,lapMs=receipt?.lapMs;
  if(!receipt||receipt.track!==e.trackId||receipt.car!==e.car||receipt.version!==e.version||!Number.isSafeInteger(ms)||ms<1||!Array.isArray(lapMs)||lapMs.length!==3||!lapMs.every(x=>Number.isSafeInteger(x)&&x>0)||Math.abs(lapMs.reduce((a,b)=>a+b,0)-ms)>2||!Number.isSafeInteger(receipt.respawns)||receipt.respawns<0)return bad;
  s.finishes++;success=ms<=p.targetMs&&receipt.respawns===0;
  if(success)(p.legend?s.r58.legend:s.r58.bonus)[id]=true;
 }else{
  if(!recordOK(e,r,order))return bad;
  s.finishes++;if(r.place<=3)s.podiums++;if(r.place===1)s.wins++;
  if(p.kind==='final'){success=r.place===1;if(success)s.finalWon=true;}
  else if(p.legend){success=L.satisfied(id,r);if(success)s.r58.legend[id]=true;}
  else if(p.kind==='rival'){success=r.place===1;if(success)s.r58.bonus[id]=true;}
  else {
   const i=p.index;
   for(const k of KINDS){const key=i+':'+k;if(!s.medals[key]&&satisfied(r,k)){s.medals[key]=true;s.r56Medals.push(key);}}
   if(p.kind==='cup'){
    const c=s.r58.cups[p.tier],row={track:i,order:[...order]};let improved=false;
    if(retry){const oldRow=c.legs[p.leg],beforeScore=score(c.legs,e.racers),candidate=c.legs.slice();candidate[p.leg]=row;const after=score(candidate,e.racers);
     if(row.order.indexOf(0)<oldRow.order.indexOf(0)&&after.order.indexOf(0)<=beforeScore.order.indexOf(0)){c.legs=candidate;improved=true;}
    }else c.legs.push(row);
    if(c.legs.length===4){c.bestRank=score(c.legs,e.racers).order.indexOf(0)+1;c.passed=c.bestRank<=2;c.champion=c.bestRank===1;}
    success=retry?improved:c.legs.length<4||c.passed;
   }else success=Object.keys(s.medals).some(k=>!prior.has(k));
  }
 }
 const final=state58(s);const newMedals=Object.keys(final.medals).filter(k=>!prior.has(k)),newUnlocks=owned(final).filter(id=>!before.includes(id));
 final.lastEarned=newUnlocks;final.pendingUnlocks=[...new Set([...s.pendingUnlocks,...newUnlocks])];return {accepted:true,state:final,newMedals,newUnlocks,success,changed:true};
}
// Preserve R57/older saves and every archive result. Existing R56 receipts may be settled after migration.
function normalize(raw,on=root.TTR_R39_ROSTER===true){return raw?.r58?.v===58&&on?state58(raw,on):old.normalize(raw,on);}
function activate(raw,on=root.TTR_R39_ROSTER===true){return raw?.r58?.v===58&&on?state58(raw,on):old.activate(raw,on);}
function earned(raw,on=root.TTR_R39_ROSTER===true){return raw?.r58?.v===58&&on?owned(state58(raw,on)).filter(id=>!START.includes(id)):old.earned(raw,on);}
function applyResult(raw,r,on=root.TTR_R39_ROSTER===true){
 if(!raw?.r58||!on)return old.applyResult(raw,r,on);
 const before=old.earned(raw,on),out=old.applyResult(raw,r,on);if(!out.accepted)return {...out,state:state58(raw,on)};
 const r58=copy(raw.r58);r58.preserved=[...new Set([...r58.preserved,...old.earned(out.state,on).filter(id=>!before.includes(id))])];
 const s=state58({...out.state,r58},on),newUnlocks=earned(s,on).filter(id=>!earned(raw,on).includes(id));s.lastEarned=newUnlocks;s.pendingUnlocks=[...new Set([...normalize(raw,on).pendingUnlocks,...newUnlocks])];return {...out,state:s,newUnlocks};
}
root.TTRCareerCore=Object.freeze({...old,normalize,activate,earned,applyResult,parityAI:e=>e?.legend===true&&L.byId(e.careerEvent)?.kind==='legend'?1.13:old.parityAI(e)});
root.TTRCareerCups=Object.freeze({version:58,SCENE,CUPS,SPECIAL,RULES,ALL,START,PTS,cars,state58,score,validOrder,owned,eligible,certified,cupOpen,finalOpen,complete,missing,parse,available,next,event,award,satisfied});
})(globalThis);
