'use strict';
// The cars of today's page, by number. Numbers never change: Campanella (20) and Cava Max (21) come after the twenty of always, Aero R (4) and Roccia SUV (9) keep
// theirs for old races but cannot be chosen any more. Read from the page itself, so that server and phones cannot disagree.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const box=vm.createContext({});vm.runInContext(fs.readFileSync(path.join(__dirname,'../site/js/01-core.js'),'utf8'),box,{timeout:5000});
const {profiles,retiredCars}=JSON.parse(JSON.stringify({profiles:box.TTRCore.profiles.map(p=>p.id),retiredCars:box.TTRCore.retiredCars}));
const garage=Object.freeze(profiles.map((id,index)=>Object.freeze({index,id,active:!retiredCars.includes(id)}))),active=Object.freeze(garage.filter(c=>c.active));
/** Id of a car that can be chosen today, or null. */
const carId=index=>Number.isInteger(index)&&garage[index]?.active?garage[index].id:null;
/** A car for every slot without a driver: never two alike, never one that a player is driving. */
function cpuCars(capacity,drivers,random){
 const taken=new Set(drivers.map(d=>d.car)),slots=new Set(drivers.map(d=>d.slot)),pool=active.map(c=>c.index).filter(i=>!taken.has(i));
 for(let i=pool.length-1;i>0;i--){const j=random(i+1);[pool[i],pool[j]]=[pool[j],pool[i]];}
 return Array.from({length:capacity},(_,slot)=>slots.has(slot)?null:pool.pop());
}
module.exports={garage,active,carId,cpuCars};
