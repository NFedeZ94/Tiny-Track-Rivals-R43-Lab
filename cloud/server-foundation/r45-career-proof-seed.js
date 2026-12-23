/* Where the random numbers of a certified race start. The server works them out again: it never takes them from the phone. */
(function(root,factory){const api=factory();
if(typeof module==='object'&&module.exports)module.exports=api;else root.TTRR45ProofSeed=api;})(globalThis,()=>{'use strict';
function mix(...parts){let h=2166136261;const s=parts.join('|');for(let i=0;i<s.length;i++)h=Math.imul(h^s.charCodeAt(i),16777619);return h>>>0;}
const seed=(pilot,config)=>mix('R45-DRIVING-C6',pilot,config.index,Number(config.boss),config.car);
// Career of today: every race starts differently, and belongs to one pilot (or to one phone, before the profile exists).
const online=(owner,config,id)=>mix('R45-CAREER-2',owner,config.index,Number(config.boss),config.car,id);
return Object.freeze({seed,online});});
