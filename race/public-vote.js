'use strict';
const {randomInt}=require('node:crypto');
function chooseCandidates(tracks,last=null,draw=randomInt){const unique=[...new Set(tracks)];if(unique.length<4)throw Error('At least four tracks');const pool=unique.length>4?unique.filter(x=>x!==last):unique.slice(),out=[];while(out.length<4){const i=draw(pool.length);out.push(pool.splice(i,1)[0]);}return out;}
function weightedDraw(candidates,ballots,draw=randomInt){if(candidates.length!==4||new Set(candidates).size!==4)throw Error('Invalid ballot');const weights=candidates.map(t=>1+[...ballots.values()].filter(x=>x===t).length);let ticket=draw(weights.reduce((a,b)=>a+b,0));for(let i=0;i<weights.length;i++){if(ticket<weights[i])return {selected:candidates[i],weights};ticket-=weights[i];}throw Error('Invalid draw');}
module.exports={chooseCandidates,weightedDraw};
