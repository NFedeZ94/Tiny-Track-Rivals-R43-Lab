'use strict';
// Add ordinary negotiated Breakfast pickup zones without altering certified replay source.
const fs=require('node:fs'),path=require('node:path');
const canonical=fs.readFileSync(path.join(__dirname,'../site/js/06-game-legacy.js'),'utf8');
const match=canonical.match(/const TTRBreakfastPickupPhases=Object\.freeze\((\[[0-9.,]+\])\);/);
if(!match)throw Error('Missing canonical Breakfast pickup layout');
const phases=Object.freeze(JSON.parse(match[1]));
if(phases.length!==3||phases.some((p,i)=>!Number.isFinite(p)||p<=0||p>=1||(i>0&&phases[i-1]>=p)))throw Error('Invalid Breakfast pickup layout');
function adapt(text){
 const replace=(a,b)=>{if(text.split(a).length!==2)throw Error('Breakfast pickup adapter mismatch: '+a);text=text.replace(a,b);};
 replace('const refLap=TRACK_LENGTH/155;const count=',"const breakfastLayout=race.trackId==='colazione-turbo'&&onlineSession?.breakfastPickupsV1===true?"+JSON.stringify(phases)+":null;const refLap=TRACK_LENGTH/155;const count=breakfastLayout?breakfastLayout.length:");
 replace('const p=pickupSegments[i],pt=trackPoint(p);','const p=(breakfastLayout||pickupSegments)[i],pt=trackPoint(p);');
 return text;
}
module.exports={phases,adapt};
