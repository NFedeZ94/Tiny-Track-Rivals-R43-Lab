'use strict';
// Online entitlements are based on a server-issued challenge, not browser medals.
const VERSION='R45-LICENSE-1', STARTERS=['scatto','tuono','polvere','lampo'];
const GROUPS=[
 {id:'rookie',cars:['aero','enduro','brezza','volt','apex'],index:0,trackId:'colazione-turbo',ai:1.04},
 {id:'pro',cars:['roccia','martello','turbovan','titan','tempesta'],index:5,trackId:'giardino-mini-gp',ai:1.13},
 {id:'master',cars:['hotflash','metrocab','interceptor','retrosprint','behemoth'],index:10,trackId:'terrazza-veloce',ai:1.20},
 {id:'neon',cars:['neon'],index:11,trackId:'lab-finale',ai:1.20,boss:true}
];
function config(id,car){const g=GROUPS.find(x=>x.id===id);if(!g||car==='neon')throw Error('Invalid license');return {index:g.index,trackId:g.trackId,boss:!!g.boss,car,racers:2,ai:g.ai,laps:3,ruleset:'R45-DRIVING-C6',license:g.id,licenseVersion:VERSION};}
function validTrace(t){return Array.isArray(t)&&t.length>0&&t.length<=18000&&t.every(x=>Array.isArray(x)&&x.length===4&&Number.isInteger(x[0])&&x[0]>=1&&x[0]<=120&&[-1,0,1].includes(x[1])&&[0,1].includes(x[2])&&[0,1].includes(x[3]))&&t.reduce((s,x)=>s+x[0],0)<=54000;}
function owns(grants){return [...STARTERS,...GROUPS.filter(g=>grants.includes(g.id)).flatMap(g=>g.cars)];}
function passed(record,c){return !!record&&record.finished===true&&record.place===1&&record.laps===c.laps&&record.racerCount===c.racers&&record.trackId===c.trackId&&record.trackIndex===c.index&&record.carId===c.car&&record.boss===c.boss&&(!c.boss||record.opponentId==='neon');}
module.exports={VERSION,STARTERS,GROUPS,config,validTrace,owns,passed};
