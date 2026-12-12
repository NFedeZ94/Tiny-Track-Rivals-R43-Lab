'use strict';
// One outstanding pass or timer. Pace by pass start, not interval ticks lost
// during cooperative yields. A late pass never schedules a burst of catch-up passes.
function createPacedLoop({run,now,setTimer,clearTimer,periodMs=10,metrics}){
 let timer=null,startedAt=null,stopped=true,running=false;
 function schedule(delay){timer=setTimer(fire,delay);timer?.unref?.();}
 function fire(){timer=null;if(stopped||running)return;startedAt=now();running=true;run();}
 function complete(){if(stopped||!running)return;running=false;const elapsed=Math.max(0,now()-startedAt);if(elapsed>periodMs){metrics.roomPaceLatePasses++;metrics.roomPaceMaxOverrunMs=Math.max(metrics.roomPaceMaxOverrunMs,elapsed-periodMs);}schedule(Math.max(1,periodMs-elapsed));}
 function start(){if(!stopped)return;stopped=false;schedule(periodMs);}
 function stop(){stopped=true;running=false;if(timer!==null)clearTimer(timer);timer=null;}
 return {start,complete,stop};
}
function snapshotDeadline(now,next,interval){if(now<next)return null;const due=1+Math.floor((now-next)/interval);return {next:next+due*interval,missed:due-1,lateness:now-next};}
module.exports={createPacedLoop,snapshotDeadline};
