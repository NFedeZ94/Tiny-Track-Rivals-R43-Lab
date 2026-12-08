'use strict';
const {randomInt}=require('node:crypto');
function shuffle(xs,draw=randomInt){const a=xs.slice();for(let i=a.length-1;i>0;i--){const j=draw(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;}
// Return physical grid position indexed by stable network slot. CPU slots are represented too.
function allocate(capacity,players,previous=null,draw=randomInt){
 const slots=Array.from({length:capacity},(_,i)=>i),byId=new Map(players.map(p=>[p.id,p.slot]));
 let order=shuffle(slots,draw);
 if(previous){const returning=previous.filter(x=>x.id!=null&&byId.has(x.id)).map(x=>byId.get(x.id));
  const same=previous.length===capacity&&returning.length===players.length&&previous.filter(x=>x.id!=null).length===players.length;
  if(same){const bots=slots.filter(s=>!players.some(p=>p.slot===s));order=previous.map(x=>x.id==null?bots.shift():byId.get(x.id));}
  else{const set=new Set(returning);let i=0;order=order.map(s=>set.has(s)?returning[i++]:s);}
 }
 return slots.map(s=>order.indexOf(s));
}
function capture(players,results,state,elimination=false){const bySlot=new Map(players.map(p=>[p.slot,p.id]));const order=results.slice().sort((a,b)=>{if(elimination&&state.elimination){const e=state.elimination;return (e.points[b.id]||0)-(e.points[a.id]||0)||e.order.indexOf(b.id)-e.order.indexOf(a.id)||a.id-b.id;}const progress=r=>state.cars?.find(c=>c.i===r.id)?.progress??r.laps+r.p;return Number(b.done)-Number(a.done)||(a.done?a.finishTime-b.finishTime:progress(b)-progress(a))||a.id-b.id;});return order.map(r=>({id:bySlot.get(r.id)??null}));}
module.exports={allocate,capture,shuffle};
