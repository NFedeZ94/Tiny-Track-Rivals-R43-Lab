'use strict';
// The threads of the online races (R48), seen from the thread that talks to the phones. `open` gives back at once an object with the same calls as a race run here
// (race/service/scheduler.cjs), but nothing in it waits: what the race says arrives later, through `on`.
// A thread that breaks closes its own race only. Threads stay ready for the next race, up to `keep`; after some races they are renewed.
const {Worker}=require('node:worker_threads'),path=require('node:path');
const FILE=path.join(__dirname,'../race-thread.cjs');
module.exports=function createRaceThreads({hz=30,fast=true,compact=true,keep=2,races=16,heapMb=512,cpuStat=null,still=60000,log=console}={}){
 const all=new Set(),counters={opened:0,threads:0,failures:0,initMs:0,maxInitMs:0};let closing=false,number=0,lost=0,lostAt=0;
 const idle=()=>[...all].filter(t=>t.idle&&!t.job);
 function spawn(){
  const worker=new Worker(FILE,{workerData:{hz,fast,compact,cpuStat,still},resourceLimits:{maxOldGenerationSizeMb:heapMb}}),t={worker,job:null,idle:false,served:0};all.add(t);counters.threads++;
  worker.on('message',m=>{
   if(m.t==='idle'){t.idle=true;if(!t.job)tidy(t);return;}
   if(m.t==='cold'){log.error('[race thread]',m.message);return;}
   if(t.job&&m.id===t.job.id)t.job.hear(m);
  });
  const gone=e=>{if(!all.delete(t))return;if(!closing){lost++;lostAt=performance.now();}const job=t.job;t.job=null;if(job){counters.failures++;job.hear({t:'error',message:String(e?.message||e)});}};
  worker.on('error',gone);worker.on('exit',code=>gone(Error('Race thread ended ('+code+')')));worker.unref();return t;
 }
 function tidy(t){if(closing||t.served>=races||idle().length>keep){all.delete(t);t.worker.terminate().catch(()=>{});}}
 /** `kind`: which engine. `watched`: slots of registered pilots, whose driving is looked at after the race. */
 function open({kind='today',config,watched=[]}){
  if(closing)throw Error('Race threads are closing');
  const t=idle()[0]??spawn(),id=++number,ears={},questions=new Map();let key=0,first=null,over=null,state=null,released=false;
  t.idle=false;t.served++;t.worker.ref();counters.opened++;
  const say=(type,more)=>{if(!released&&all.has(t))t.worker.postMessage({t:type,id,...more});};
  const job=t.job={id,hear(m){
   if(released)return;
   if(m.t==='ready'){lost=0;first=m;state=m.state;counters.initMs+=m.initMs;counters.maxInitMs=Math.max(counters.maxInitMs,m.initMs);}
   else if(m.t==='item'){const reply=questions.get(m.key);questions.delete(m.key);reply?.(m.outcome);return;}
   else if(m.t==='snap'){if(m.camera&&state?.elimination)state.elimination.camera=m.camera;}
   else if(m.t==='end'){over=m;state=m.state;ears.end?.(m);free();return;} // the thread is free while the pilots look at the results
   else if(m.t==='overload'||m.t==='error'){ears[m.t]?.(m);return;}
   ears[m.t]?.(m);
  }};
  t.worker.postMessage({t:'open',id,kind,config:JSON.parse(JSON.stringify(config)),watched});
  function free(){if(t.job===job){t.job=null;t.worker.unref();if(all.has(t))t.worker.postMessage({t:'drop',id});}}
  return job.race={remote:true,on(name,ear){ears[name]=ear;return this;},ready:()=>!!first,
   loaded:()=>say('run'),input:(slot,ctl,seq)=>say('input',{slot,seq,ctl}),item(slot,expected,reply){if(!all.has(t)||released||over)return reply({ok:false,reason:'not_running'});questions.set(++key,reply);say('item',{slot,expected,key});},
   suspend:slot=>say('suspend',{slot}),resume:slot=>say('resume',{slot}),leave:slot=>say('leave',{slot}),wantFull:()=>say('full'),
   state:()=>state,initialGrid:()=>first?.initialGrid??null,results:()=>over?.results??[],diagnostics:()=>over?.diagnostics??null,
   // The room is gone or has another race to run.
   release(){if(released)return;released=true;questions.clear();free();}};
 }
 return {open,counters,size:()=>all.size,
  /** False if the hosting does not let threads live: three lost in a row, and none has built a race in between. The server then goes back to one race at a time, here,
   * and tries again after ten minutes. */
  usable:()=>!closing&&(lost<3||performance.now()-lostAt>600000),
  /** Ends the thread of a race at once, as the hosting could (tests). */
  kill(race){for(const t of all)if(t.job?.race===race)return t.worker.terminate();},
  /** One thread with the engine already read, so that the first pilots of the day do not wait for it. */
  warm(n=1){for(let i=idle().length;i<n&&!closing;i++)spawn();},
  close(){closing=true;const L=[...all];all.clear();return Promise.all(L.map(t=>t.worker.terminate().catch(()=>{})));}};
};
