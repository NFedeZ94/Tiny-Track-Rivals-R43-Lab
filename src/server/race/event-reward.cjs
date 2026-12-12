'use strict';
// Only invoked on the authoritative race host, once per completed leg.
function observe(e,state){
 if(!e?.result||!Array.isArray(e.slots)||!Array.isArray(state?.cars))throw Error('Invalid event finish');
 const prior=e.completion||Object.create(null), next=Object.create(null);
 for(const slot of e.slots){const row=e.result.order.find(x=>x.slot===slot),car=state.cars.find(x=>x.i===slot);if(!row||!car)throw Error('Missing slot');const old=prior[slot]||{done:true,clean:true};next[slot]={done:old.done&&row.done===true&&!e.assisted?.has(slot),clean:old.clean&&row.done===true&&!e.assisted?.has(slot)&&car.sr===0&&state.collisionCount===0};}
 e.completion=next;
}
function players(e){if(!e?.result?.final||!Array.isArray(e.roster)||!e.completion||e.roster.length!==e.slots.length)throw Error('Event not completed');const out=e.result.standings.map((row,i)=>{const p=e.roster.find(x=>x.slot===row.slot),c=e.completion[row.slot];if(!p||!c||typeof p.pilot!=='string')throw Error('Missing authenticated participant');return {id:p.pilot,rank:i+1,abandoned:!c.done,clean:c.done&&c.clean};});if(new Set(out.map(x=>x.id)).size!==out.length)throw Error('Duplicate account');return out;}
module.exports={observe,players};
