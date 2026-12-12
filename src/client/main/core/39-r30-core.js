/* TTR R30 — shared deterministic event and season rules. No simulation dependencies. */
(function(root,factory){const c=factory();if(typeof module==='object'&&module.exports)module.exports=c;else root.TTRR30Core=c;})(globalThis,()=>{'use strict';
const DAY=86400000,WEEK=7*DAY,EPOCH=Date.UTC(2026,0,5),SEASON=90*DAY;
const CARS=Object.freeze(['scatto','tuono','polvere','lampo','aero','enduro','brezza','volt','neon','roccia','martello','turbovan','titan','hotflash','metrocab','interceptor','retrosprint','apex','tempesta','behemoth']);
const TRACKS=Object.freeze(['colazione-turbo','box-di-biliardo','desk-drift','bagno-sprint','garage-grid','giardino-mini-gp','market-rush','sofa-loop','playroom-panic','laundry-slide','terrazza-veloce','lab-finale']);
const EVENTS=Object.freeze([
{id:'monomarca',name:'Monomarca',desc:'Tutti con la stessa vettura. Tutti e tre i power-up disponibili.',legs:1},
{id:'mini-cup',name:'Mini campionato',desc:'Tre gare su circuiti differenti, punteggio cumulativo.',legs:3},
{id:'random-cup',name:'Random Cup',desc:'Vettura e circuito estratti dal server; configurazione comune.',legs:1},
{id:'pure-race',name:'Gara pura',desc:'Gara senza power-up: contano guida e traiettorie.',legs:1},
{id:'shortcut-master',name:'Shortcut Master',desc:'Sfida sulle scorciatoie valide, senza cambiare la fisica.',legs:1},
{id:'mini-truck',name:'Minicamion',desc:'Tutti con Mini Behemoth, power-up normali e fisica originale.',legs:1}
].map(Object.freeze));
function bucket(now,unit){if(!Number.isFinite(now)||!Number.isSafeInteger(now)||Math.abs(now)>8.64e15)throw Error('Invalid date');return Math.floor((now-EPOCH)/unit);}
function windowFor(now,unit){const index=bucket(now,unit),start=EPOCH+index*unit;return {index,start,end:start+unit};}
const mod=(n,d)=>(n%d+d)%d;
function weeklyEvent(now){const w=windowFor(now,WEEK),event=EVENTS[mod(w.index,EVENTS.length)];return {...event,week:w.index,start:w.start,end:w.end,ranked:false};}
function season(now){const w=windowFor(now,SEASON);return {id:'season-'+w.index,number:w.index+1,start:w.start,end:w.end};}
function resetRating(r){if(!Number.isInteger(r)||r<0)throw Error('Invalid rating');return Math.round(1000+(r-1000)*0.5);}
const POINTS=Object.freeze([10,6,4,2,1,0,0,0]);
// Trusted host chooses the configuration; do not accept random choices or lap counts from clients.
function eventPlan(now,{draw,tracks=TRACKS,cars=CARS}={}){if(typeof draw!=='function')throw Error('Trusted RNG required');if(!Array.isArray(tracks)||!Array.isArray(cars)||!tracks.every(x=>TRACKS.includes(x))||!cars.every(x=>CARS.includes(x))||new Set(tracks).size!==tracks.length||new Set(cars).size!==cars.length)throw Error('Invalid catalog');const e=weeklyEvent(now),pool=[...tracks];function pick(a){let i=draw(a.length);if(!Number.isInteger(i)||i<0||i>=a.length)throw Error('Invalid draw');return a.splice(i,1)[0];}if(pool.length<e.legs||!cars.length)throw Error('Insufficient catalog');const selected=Array.from({length:e.legs},()=>pick(pool));return {...e,tracks:selected,forcedCar:e.id==='mini-truck'?(cars.includes('behemoth')?'behemoth':(()=>{throw Error('Missing Mini Behemoth')})()):['monomarca','random-cup'].includes(e.id)?pick([...cars]):null,powerups:e.id==='pure-race'?[]:['turbo','oil','claw'],points:[...POINTS]};}
function cupStandings(legs,pilots){if(!Array.isArray(pilots)||pilots.length<2||pilots.length>8||new Set(pilots).size!==pilots.length||!Array.isArray(legs)||legs.length>3)throw Error('Invalid cup');const table=pilots.map(id=>({id,points:0,wins:0,last:Infinity}));for(const order of legs){if(!Array.isArray(order)||order.length!==pilots.length||new Set(order).size!==pilots.length||order.some(x=>!pilots.includes(x)))throw Error('Invalid order');for(const r of table){let i=order.indexOf(r.id);r.points+=POINTS[i];r.wins+=Number(i===0);r.last=i;}}return table.sort((a,b)=>b.points-a.points||b.wins-a.wins||a.last-b.last||String(a.id).localeCompare(String(b.id)));}
return Object.freeze({DAY,WEEK,SEASON,EVENTS,CARS,TRACKS,POINTS,weeklyEvent,season,resetRating,eventPlan,cupStandings});});
