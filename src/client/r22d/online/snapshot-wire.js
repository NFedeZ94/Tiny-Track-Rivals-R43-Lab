/* TTR R16C.1: lossless delta against the previous JSON-wire snapshot, with periodic keyframes. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.TTRR16CWire=api;})(typeof globalThis==='object'?globalThis:this,function(){
 'use strict';
 const own=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
 const safe=k=>k!=='__proto__'&&k!=='prototype'&&k!=='constructor';
 const obj=v=>v!==null&&typeof v==='object'&&!Array.isArray(v);
 const equal=(a,b)=>a===b||(a!==null&&b!==null&&typeof a==='object'&&typeof b==='object'&&JSON.stringify(a)===JSON.stringify(b));
 const clone=v=>JSON.parse(JSON.stringify(v));
 function patch(before,after,skip){const set={},del=[];for(const k of Object.keys(after)){if(k===skip||!safe(k))continue;if(!own(before,k)||!equal(before[k],after[k]))set[k]=after[k];}for(const k of Object.keys(before)){if(k===skip||!safe(k))continue;if(!own(after,k))del.push(k);}return [set,del];}
 function marketPatch(before,after){
 if(!Array.isArray(before)||!Array.isArray(after)||before.length!==after.length||before.length>64)return null;
 const rows=[];for(let i=0;i<after.length;i++){if(!obj(before[i])||!obj(after[i])||typeof after[i].id!=='string'||before[i].id!==after[i].id)return null;const [s,d]=patch(before[i],after[i]);if(Object.keys(s).length||d.length)rows.push([i,s,d]);}return rows;
 }
 function build(before,after){if(!obj(before)||!obj(after)||!Number.isSafeInteger(before.tick)||!Number.isSafeInteger(after.tick)||after.tick<=before.tick||before.trackId!==after.trackId||!Array.isArray(before.cars)||!Array.isArray(after.cars)||before.cars.length!==after.cars.length)return null;
 const [set,del]=patch(before,after,'cars'),cars=[];for(let i=0;i<after.cars.length;i++){if(!obj(before.cars[i])||!obj(after.cars[i])||before.cars[i].i!==after.cars[i].i)return null;const [s,d]=patch(before.cars[i],after.cars[i]);if(Object.keys(s).length||d.length)cars.push([i,s,d]);}const out={type:'snapshot_delta',base:before.tick,tick:after.tick,set,del,cars};
 if(own(set,'marketEvents')){const rows=marketPatch(before.marketEvents,after.marketEvents);if(rows&&JSON.stringify(rows).length<JSON.stringify(set.marketEvents).length){delete set.marketEvents;out.market=rows;}}
 return out;}
 function applyPatch(before,set,del){if(!obj(before)||!obj(set)||!Array.isArray(del)||del.some(k=>typeof k!=='string'||!safe(k))||Object.keys(set).some(k=>!safe(k)))throw Error('Invalid snapshot delta');const out={...before};for(const k of del)delete out[k];for(const k of Object.keys(set))out[k]=set[k];return out;}
 function apply(before,d){if(!before||d.type!=='snapshot_delta'||before.tick!==d.base||!Number.isSafeInteger(d.tick)||d.tick<=d.base||!Array.isArray(d.cars)||!Array.isArray(before.cars)||!obj(d.set)||!Array.isArray(d.del)||own(d.set,'cars')||d.del.includes('cars'))return null;try{const out=applyPatch(before,d.set,d.del);if(out.tick!==d.tick||out.trackId!==before.trackId)return null;out.cars=before.cars.slice();const seen=new Set();for(const row of d.cars){if(!Array.isArray(row)||row.length!==3)return null;const [i,set,del]=row;if(!Number.isInteger(i)||i<0||i>=out.cars.length||seen.has(i))return null;seen.add(i);const c=applyPatch(out.cars[i],set,del);if(c.i!==before.cars[i].i)return null;out.cars[i]=c;}if(own(d,'market')){if(!Array.isArray(before.marketEvents)||!Array.isArray(d.market)||d.market.length>before.marketEvents.length||own(d.set,'marketEvents')||d.del.includes('marketEvents'))return null;out.marketEvents=before.marketEvents.slice();const used=new Set();for(const row of d.market){if(!Array.isArray(row)||row.length!==3)return null;const [i,set,del]=row;if(!Number.isInteger(i)||i<0||i>=out.marketEvents.length||used.has(i))return null;const next=applyPatch(before.marketEvents[i],set,del);if(next.id!==before.marketEvents[i].id)return null;used.add(i);out.marketEvents[i]=next;}}
 return out;}catch{return null;}}
 function decoder(){let base=null;return {reset(){base=null;},decode(message){if(message.type==='snapshot'){if(!obj(message.state)||!Number.isSafeInteger(message.state.tick)||!Array.isArray(message.state.cars))return null;base=clone(message.state);return message;}if(message.type!=='snapshot_delta')return message;const next=apply(base,message);if(!next){base=null;return null;}base=next;return {type:'snapshot',state:clone(next)};}};}
 return Object.freeze({build,apply,decoder});
});
