/* Deterministic account/track/vehicle seed. No client-supplied seed is trusted. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.TTRR45ProofSeed=api;})(globalThis,()=>{'use strict';
function seed(pilot,config){let h=2166136261;const s=['R45-DRIVING-C6',pilot,config.index,Number(config.boss),config.car].join('|');for(let i=0;i<s.length;i++)h=Math.imul(h^s.charCodeAt(i),16777619);return h>>>0;}
return Object.freeze({seed});});
