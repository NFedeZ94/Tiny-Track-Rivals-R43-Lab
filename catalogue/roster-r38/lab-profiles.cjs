'use strict';
// Isolated VM injection only. No production global or network version change.
const contract=require('./roster.json');
const makeProfile=(id,d)=>({id,name:id==='campanella'?'Campanella':'Cava Max',color:'#ffb714',accent:'#172333',shape:'muscle',max:d.max,acc:d.acc,turn:d.turn,mass:d.mass,gripFactor:d.grip,impactFactor:d.impact,stabilityFactor:d.stability,brakeFactor:d.brake,gridFootprint:{length:d.grid[0],width:d.grid[1]},designStats:id==='campanella'?[5,6,4,6,9,7]:[4,6,3,6,10,9]});
const draft=Object.fromEntries(Object.entries(contract.physicsDraft).map(([id,d])=>[id,makeProfile(id,d)]));
const injection=`{const B=window.TTRCore,D=${JSON.stringify(draft)},F=${JSON.stringify(Object.fromEntries(Object.entries(contract.physicsDraft).map(([id,d])=>[id,{length:d.footprint[0],width:d.footprint[1]}])))};window.TTRCore={...B,profiles:[...B.profiles,D.campanella,D.cava],ttrCalibratedProfile:(p,...x)=>D[p.id]||B.ttrCalibratedProfile(p,...x),vehicleFootprint:(p,...x)=>F[p.id]||B.vehicleFootprint(p,...x)};}`;
module.exports={draft,injection};
