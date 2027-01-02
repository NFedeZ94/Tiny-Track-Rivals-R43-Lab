/* Opt-in diagnostics only: never send account/session data or raw local history. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.TTRDiagnosticUpload=api;})(globalThis,()=>{'use strict';
const CONSENT='ttr_diagnostic_upload_consent_v1',QUEUE='ttr_diagnostic_upload_queue_v1',RECEIPT='ttr_diagnostic_upload_receipt_v1',MAX=16384,TTL=7*86400000;
const TRACKS=['colazione-turbo','box-di-biliardo','desk-drift','bagno-sprint','garage-grid','sofa-loop','market-rush','giardino-mini-gp','playroom-panic','laundry-slide','terrazza-veloce','laboratorio-lab','laboratory-lab','laboratorio','lab-chaos','lab-finale'];
const MISSION_STAGES=['race','challenge','mastery','final','cup','cup-retry','technical','trial','rival','legend'],MISSION_OUTCOMES=['passed','failed','incomplete','unknown'];
const MODES=['race','quick','quickrace','time-trial','trial','elimination','career','online','grand-prix','grandprix','cup','ghost','unknown'];
const REASONS=['shortcut','shortcut-fall','shortcut-exit','shortcut-cut','offtrack','off-track','cut','cut-curve','cut-gap','wrong-way','fall','curb','blocked','outside','gate','road-return','edge','bridge-cut','route-cut','shortcut-failed','shortcut-void','wrong-route','table-fall','bordo-3d','fuori-3d','ponte-3d','knife-curve-cut','junction-cut','cup-cut','stuck','cpu-stuck','wide-corner','bath-route-cut','bath-shortcut-fall','bath-shortcut-cut','bath-water','bath-toothbrush-fall','box-pencil','box-pocket','box-route-cut','garden-route-cut','market-route-cut','market-shortcut-failed','garage-bridge-fall','desk-bridge-fall','desk-route-cut','garage-route-cut','sofa-route-cut','sofa-shortcut-fall','season-route-cut','season-shortcut-fall','garden-bridge-fall','garden-saucer-fall','season-shortcut-failed','sofa-shortcut-failed','other'];
const safeNum=(x,min=0,max=1e7)=>Number.isFinite(x)?Math.round(Math.max(min,Math.min(max,x))*1000)/1000:null;
const pick=(obj,names,max=1e7)=>Object.fromEntries(names.map(k=>[k,safeNum(obj?.[k],0,max)]));
const frames=['frames','seconds','fps','simMs','renderJsMs','simulationSteps','framesOver40ms','maxFrameMs','slowFramesDropped'];
const net=['rttMs','rttP95Ms','pingTimeouts','snapshots','snapshotHz','serverTickHz','arrivalGapP95Ms','jitterMs','bufferMs','lateGaps','duplicateTicks','maxCorrection','correctionP95','inputAckP95Ms','inputAcks','inputs','teleports','staleFrames','bufferUnderrunFrames','bufferHeldFrames','localHeldFrames','predictionHeldFrames','remoteCorrectionP95','visualOverlapFrames','maxVisualOverlap','contactEvents','serverContacts','reconnects'];
// Historical overlap counters measure the unprojected visual poses. This optional pair measures remaining overlap after projection.
const netResidual=['visualResidualFrames','maxVisualResidual'];
const carCounts=['respawns','shortcutEntered','shortcutCompleted','shortcutFailed','ramps','pickups','pickupsCollected','turbo','oil','claw','shield'];
// Local detailed reports name item counters items_*. Use those real counters,
// never invent zero from an absent field. Pickups is the historical alias.
function count(c,k){const v=c?.[k];if(Number.isFinite(v))return v;if(['turbo','oil','claw','shield'].includes(k))return c?.['items_'+k];if(k==='pickups')return c?.pickupsCollected;return undefined;}
const counts=c=>Object.fromEntries(carCounts.map(k=>[k,safeNum(count(c,k))]));
function sumCounts(cars){return Object.fromEntries(carCounts.map(k=>{const values=cars.map(c=>count(c,k));return [k,values.length&&values.every(Number.isFinite)?safeNum(values.reduce((a,b)=>a+b,0)):null];}));}

const enumVal=(v,list,other)=>list.includes(v)?v:other;
const MODELS=['scatto','tuono','polvere','lampo','aero','enduro','brezza','volt','roccia','martello','turbovan','titan','hotflash','metrocab','interceptor','retrosprint','apex','tempesta','behemoth','neon','tascorri','vampa','guscio','scalcia','pugno','rasante','fiamma','campanella','cava','cavamax','azzurra','cuneo','furgosole','doppiorosso','motoscafo','hovercraft'];const modelValid=v=>MODELS.includes(v);
function podium(p){return p&&p.shown?{ready:safeNum(p.ready,0,8),animated:safeNum(p.animated,0,8),failed:safeNum(p.failed,0,8),participants:safeNum(p.participants,0,8),systemReducedMotion:!!p.systemReducedMotion,profileAnimation:!!p.profileAnimation}:null;}
function laps(c){return (Array.isArray(c?.lapTimes)?c.lapTimes:[]).slice(0,30).map(t=>safeNum(t,0,3600)).filter(t=>t!==null);}
function minimize(r,id){if(!r?.wholeRace?.frames)return null;const online=r.diagnosticRemote===true||r.raceMode==='online'||!!r.network;
 // The old first two tracks log their shortcuts differently than later tracks.
 // Use complete local event history, never infer from a partial remote capture.
 const events=!online&&Array.isArray(r.bridgeEvents)&&r.bridgeEvents.length<256&&!r.bridgeEventsDropped?r.bridgeEvents:null;
 const cars=(Array.isArray(r.cars)?r.cars:[]).map(c=>{
  if(events&&r.trackId==='colazione-turbo'){const hits=events.filter(e=>e.car===c.id);return {...c,shortcutEntered:hits.filter(e=>e.kind==='ramp-entry').length,shortcutCompleted:hits.filter(e=>e.kind==='exit').length,shortcutFailed:hits.filter(e=>e.kind==='ramp-failure-detail').length};}
  if(events&&r.trackId==='box-di-biliardo'){return {...c,shortcutEntered:events.filter(e=>e.car===c.id&&e.kind==='pocket-entry').length,shortcutCompleted:Number.isFinite(c.boxPasses)?c.boxPasses:undefined};}
  return c;
 });
 const self=cars.find(c=>c.id===r.playerId),foot=r.vehicleFootprints?.find(c=>c.id===r.playerId),cpu=online?[]:cars.filter(c=>c.id!==r.playerId),times=cpu.flatMap(laps).sort((a,b)=>a-b);
 const recoveries=(Array.isArray(r.recoveries)?r.recoveries:[]).filter(e=>e.car===r.playerId).slice(0,64).map(e=>({reason:enumVal(e.reason,REASONS,'other'),time:safeNum(e.time,0,3600),lap:safeNum(e.lap,0,50),round:safeNum(e.round,0,50),x:safeNum(e.x,-10000,10000),y:safeNum(e.y,-10000,10000)}));
 // The live transport reports a contact summary object; export only its cumulative
 // impulse-step count. Older numeric payloads remain valid, unknown stays null.
 const b=String(r.htmlBuild||''),mission=r.raceMode==='career'?r.career?.mission:null;
 const careerMission=MISSION_STAGES.includes(mission?.stage)&&MISSION_OUTCOMES.includes(mission?.outcome)&&
  (r.completed===true?mission.outcome!=='incomplete':mission.outcome==='incomplete')?{stage:mission.stage,outcome:mission.outcome}:null;
 return {schema:1,id,build:/^R45-RC35-[A-Z0-9-]{1,64}$/.test(b)?b:'unknown',track:enumVal(r.trackId,TRACKS,'unknown'),mode:enumVal(r.raceMode,MODES,'unknown'),discipline:enumVal(r.raceDiscipline,MODES,'unknown'),difficulty:safeNum(r.difficulty,0,3),completed:r.completed===true,coverage:r.diagnosticCoverage==='full'?'full':'partial',performance:{...pick(r.wholeRace,frames),frameBins:pick(r.wholeRace.frameBins,['le18','le25','le35','le45','le60','gt60']),input:pick(r.inputLatency,['samples','medianMs','p95Ms'])},network:online&&r.network?{...pick(r.network,net),...pick(r.network,netResidual),serverContacts:safeNum(typeof r.network.serverContacts==='object'?r.network.serverContacts?.impulses:r.network.serverContacts),disconnects:safeNum(r.network.disconnects?.length)}:null,self:{model:modelValid(foot?.model)?foot.model:null,laps:laps(self),counts:counts(self),recoveries},cpu:online?null:{count:cpu.length,lapCount:times.length,min:times[0]??null,median:times[Math.floor(times.length/2)]??null,max:times.at(-1)??null,counts:sumCounts(cpu)},podium:podium(r.podiumDiagnostic),...(careerMission?{careerMission}:{})};
}
const exact=(o,keys)=>!!o&&typeof o==='object'&&!Array.isArray(o)&&Object.keys(o).length===keys.length&&keys.every(k=>Object.hasOwn(o,k));
const number=(n,min=0,max=1e7)=>n===null||Number.isFinite(n)&&n>=min&&n<=max;
const numeric=(o,keys)=>exact(o,keys)&&keys.every(k=>number(o[k]));
function valid(r){try{
 const missionKeys=['schema','id','build','track','mode','discipline','difficulty','completed','coverage','performance','network','self','cpu','podium'];
 const hasMission=!!r&&Object.hasOwn(r,'careerMission');
 if(hasMission&&(!exact(r.careerMission,['stage','outcome'])||r.mode!=='career'||!MISSION_STAGES.includes(r.careerMission.stage)||
  !MISSION_OUTCOMES.includes(r.careerMission.outcome)||(r.completed===true?r.careerMission.outcome==='incomplete':r.careerMission.outcome!=='incomplete')))return false;
 if(!exact(r,hasMission?[...missionKeys,'careerMission']:missionKeys)||r.schema!==1||typeof r.id!=='string'||!/^([a-f0-9]{32}|[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12})$/.test(r.id)||!(r.build==='unknown'||/^R45-RC35-[A-Z0-9-]{1,64}$/.test(r.build))||!['unknown',...TRACKS].includes(r.track)||!MODES.includes(r.mode)||!MODES.includes(r.discipline)||!number(r.difficulty,0,3)||typeof r.completed!=='boolean'||!['full','partial'].includes(r.coverage))return false;
 const p=r.performance,s=r.self,c=r.cpu,d=r.podium;
 if(!exact(p,[...frames,'frameBins','input'])||!frames.every(k=>number(p[k]))||!numeric(p.frameBins,['le18','le25','le35','le45','le60','gt60'])||!numeric(p.input,['samples','medianMs','p95Ms']))return false;
 // Accept legacy queued reports exactly as stored, and the new pair only as a complete numeric pair.
 if(r.network!==null&&!numeric(r.network,[...net,'disconnects'])&&!numeric(r.network,[...net,...netResidual,'disconnects']))return false;
 if(!exact(s,['model','laps','counts','recoveries'])||!(s.model===null||modelValid(s.model))||!Array.isArray(s.laps)||s.laps.length>30||!s.laps.every(x=>x!==null&&number(x,0,3600))||!numeric(s.counts,carCounts)||!Array.isArray(s.recoveries)||s.recoveries.length>64||!s.recoveries.every(x=>exact(x,['reason','time','lap','round','x','y'])&&REASONS.includes(x.reason)&&number(x.time,0,3600)&&number(x.lap,0,50)&&number(x.round,0,50)&&number(x.x,-10000,10000)&&number(x.y,-10000,10000)))return false;
 if(c!==null&&(!exact(c,['count','lapCount','min','median','max','counts'])||!number(c.count,0,8)||!number(c.lapCount,0,240)||!['min','median','max'].every(k=>number(c[k],0,3600))||!numeric(c.counts,carCounts)))return false;
 if((r.mode==='online'||r.network!==null)&&c!==null)return false;
 return d===null||exact(d,['ready','animated','failed','participants','systemReducedMotion','profileAnimation'])&&['ready','animated','failed','participants'].every(k=>number(d[k],0,8))&&typeof d.systemReducedMotion==='boolean'&&typeof d.profileAnimation==='boolean';}catch{return false;}}
function create({store,fetcher,base,clock=Date.now,busy=()=>false,visible=()=>true,online=()=>true,random=()=>globalThis.crypto.randomUUID(),delay=setTimeout,clear=clearTimeout,onChange=()=>{}}){
 let timer=null,timerAt=Infinity,flight=null,attempt=0,notBefore=0,suspended=false,lastError=null;
 const cancelled=new WeakSet();const notify=()=>{try{onChange();}catch{}};
 const read=()=>{try{const x=JSON.parse(store.getItem(QUEUE)||'[]');return Array.isArray(x)?x.filter(e=>valid(e?.report)&&Number.isFinite(e.at)&&e.at>=clock()-TTL).slice(-10):[];}catch{return [];}};
 const write=q=>{try{let rows=q.slice(-10);while(JSON.stringify(rows).length>131072)rows.shift();store.setItem(QUEUE,JSON.stringify(rows));notify();return true;}catch{lastError='storage';notify();return false;}};
 const enabled=()=>{try{return store.getItem(CONSENT)==='1';}catch{return false;}};
 function stop(){if(timer!==null)clear(timer);timer=null;timerAt=Infinity;if(flight){cancelled.add(flight);flight.abort();}}
 function setConsent(on){stop();suspended=false;lastError=null;try{if(on)store.setItem(CONSENT,'1');else{store.removeItem(CONSENT);store.removeItem(QUEUE);store.removeItem(RECEIPT);}}catch{lastError='storage';notify();return false;}if(on&&enabled())schedule();notify();return enabled()===!!on;}
 function schedule(ms=2000){if(suspended||!enabled()||!base||!read().length)return;
  const wait=Math.max(0,ms,notBefore-clock()),due=clock()+wait;
  if(timer!==null){if(timerAt<=due)return;clear(timer);}
  timerAt=due;timer=delay(()=>{timer=null;timerAt=Infinity;void flush();},wait);
 }
 // A new race pauses transport, not the queue. Poll only while reports remain,
 // and the busy/visibility gate prevents all requests during active gameplay.
 function pause(){stop();schedule(4000);}
 function status(){let last=null;try{const v=Number(store.getItem(RECEIPT));if(Number.isFinite(v)&&v>0)last=v;}catch{}
  return {enabled:enabled(),pending:read().length,lastReceipt:last,error:lastError,suspended,sending:!!flight};
 }
 function enqueue(r,id=random()){if(!enabled())return false;const report=minimize(r,id);if(!report||!valid(report)){lastError='invalid';notify();return false;}const rows=read();if(rows.some(e=>e.report.id===id))return false;const readyAt=r.podiumDiagnostic?.dismissed===true?clock():clock()+8000;const ok=write([...rows,{at:clock(),readyAt,report}]);if(ok)schedule(Math.max(0,readyAt-clock()));return ok;}
 function annotate(id,value){if(!enabled())return false;const rows=read(),row=rows.find(e=>e.report.id===id);if(!row)return false;row.report.podium=podium(value);if(value?.dismissed===true)row.readyAt=Math.min(row.readyAt||clock(),clock());const ok=write(rows);if(ok&&value?.dismissed===true)schedule(0);return ok;}
 async function flush(){if(suspended||!enabled()||!base||flight)return false;const rows=read();if(!rows.length){try{store.removeItem(QUEUE);}catch{}return false;}if(busy()||!visible()||!online()||clock()<notBefore||clock()<(rows[0].readyAt||0)){schedule(4000);return false;}const row=rows[0],controller=new AbortController();flight=controller;notify();const timeout=delay(()=>controller.abort(),8000);
 try{const response=await fetcher(base+'/v1/diagnostics/ingest',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(row.report),signal:controller.signal,cache:'no-store',credentials:'omit',redirect:'error'});if(!enabled())return false;if(response.status===404){suspended=true;lastError=404;notify();return false;}
 if(response.ok||[400,413,415].includes(response.status)){
  lastError=response.ok?null:response.status;
  if(response.ok)try{store.setItem(RECEIPT,String(clock()));}catch{}
  write(read().filter(e=>e.report.id!==row.report.id));attempt=0;notBefore=0;notify();return response.ok;
 }lastError=response.status;notify();const retry=Number(response.headers?.get?.('Retry-After'));notBefore=clock()+Math.max(Number.isFinite(retry)&&retry>0?Math.min(retry*1000,3600000):0,Math.min(3600000,15000*2**Math.min(attempt++,8)));return false;}catch{if(!cancelled.has(controller)){lastError='network';notify();notBefore=clock()+Math.min(3600000,15000*2**Math.min(attempt++,8));}return false;}finally{clear(timeout);flight=null;notify();schedule(Math.max(2000,notBefore-clock()));}}
 return {enabled,setConsent,enqueue,annotate,flush,stop,pause,schedule,status,pending:()=>read().length};
}
return {CONSENT,QUEUE,RECEIPT,MAX,minimize,valid,create};
});
