'use strict';
// Is there room for one more race? Measured on the machine it runs on, not guessed: the processor and the memory the hosting gives, what the server is using now
// and what the races under way really cost. When there is no room the pilots wait in the queue they already know, and nobody's race gets worse.
const os=require('node:os');
const FULL=.8;                        // how much of the processor, and of the memory, to use at most
const ALONE=.55;                      // the same for the processor when there is only one core: the race being built works on it too, among the ones under way
const FIRST=130,LEAST=40;             // ms of processor per second: a race when none has been measured yet, and the least one can cost
const SETTLED=8000;                   // ms from the green light after which what a race costs is what it will go on costing
const THREAD=170*1024*1024;           // memory of one more race in its thread
/** Cores the hosting gives: the quota of the container ("quota period" of cpu.max). Without one, two at most: on shared hosting the machine can show far more cores than are ours. */
function cores(cpuMax,machine=os.availableParallelism()){
 const m=/^(\d+) (\d+)$/.exec(String(cpuMax||'').trim()),given=m&&+m[2]>0?+m[1]/+m[2]:2;return Math.max(.25,Math.min(given,machine));
}
/** Bytes the hosting gives: the ceiling of the container if there is one, otherwise the machine. */
function memory(limit=process.constrainedMemory?.(),machine=os.totalmem()){return limit>0&&limit<machine?limit:machine;}
/** `busy`: ms of processor per second used by the whole server; `races`: for each race admitted and not over, what it costs now and for how long it has been running (ms, 0 before the start);
 * `building`: races being built now; `heldBack`: ms the hosting held back in the last second; `used` and `limit`: bytes.
 * A race that has just been admitted costs almost nothing, because it is still loading or counting down: it is counted for what it is about to cost, or ten rooms starting together would all fit. */
function fits({cores,busy,races,building,heldBack=0,used=0,limit=Infinity}){
 if(heldBack>50)return false;
 if(building>=Math.max(1,Math.floor(cores)-1))return false; // building one takes a whole core for a moment
 if(used+THREAD>limit*FULL)return false;
 const now=r=>Number.isFinite(r.cost)?r.cost:0,settled=races.filter(r=>r.running>=SETTLED&&Number.isFinite(r.cost)),sum=(L,f)=>L.reduce((a,r)=>a+f(r),0);
 const one=Math.max(LEAST,settled.length?sum(settled,now)/settled.length*1.15:FIRST),rest=Math.max(0,busy-sum(races,now));
 return rest+sum(races,r=>r.running>=SETTLED?now(r):Math.max(now(r),one))+one<=cores*1000*(cores<2?ALONE:FULL);
}
module.exports={cores,memory,fits,FULL,ALONE,THREAD,SETTLED};
