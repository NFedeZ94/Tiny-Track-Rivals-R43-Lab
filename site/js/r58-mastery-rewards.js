/* Career cosmetics are independent from seasonal drops. Only verified career state may grant online ownership. */
(function(root,factory){const M=factory(root);if(typeof module==='object'&&module.exports)module.exports=M;else root.TTRMasteryRewards=M;})(globalThis,root=>{
'use strict';
const ids=['mastery-specialista','mastery-maestro','mastery-campione','mastery-leggenda','mastery-traguardo'];
const thresholds=[4,8,12,null,12],kinds=['emblem','emblem','emblem','emblem','trail'];
const count=s=>Array.from({length:12},(_,i)=>s?.medals?.[i+':mastery']===true).filter(Boolean).length;
function earned(s){const n=count(s);const legend=['legend-colazione','legend-bagno','legend-garage','legend-market','legend-terrace','legend-lab'].every(k=>s?.r58?.legend?.[k]===true)&&s?.r58?.v===58&&s?.finalWon===true;return ids.filter((id,i)=>id==='mastery-leggenda'?legend:thresholds[i]!==null&&n>=thresholds[i]);}
const key='ttr_r58_mastery_choice_v1';
function choices(s){let v={};try{v=JSON.parse(root.localStorage.getItem(key)||'{}')||{};}catch{}const own=earned(s);return Object.fromEntries(['emblem','trail'].filter(k=>own.includes(v[k])&&kinds[ids.indexOf(v[k])]===k).map(k=>[k,v[k]]));}
function localEffect(kind){if(!root.TTRCareer?.getState)return null;return root.TTRR45RewardCatalog?.byId(choices(root.TTRCareer.getState())[kind])||null;}
function select(s,id){const i=ids.indexOf(id);if(i<0||!earned(s).includes(id))return false;const v=choices(s),kind=kinds[i];if(v[kind]===id)delete v[kind];else v[kind]=id;try{root.localStorage.setItem(key,JSON.stringify(v));return true;}catch{return false;}}
function clear(kind){try{const v=JSON.parse(root.localStorage.getItem(key)||'{}')||{};delete v[kind];root.localStorage.setItem(key,JSON.stringify(v));}catch{}}
return Object.freeze({clear,ids:Object.freeze(ids),thresholds:Object.freeze(thresholds),kinds:Object.freeze(kinds),count,earned,choices,localEffect,select});
});
