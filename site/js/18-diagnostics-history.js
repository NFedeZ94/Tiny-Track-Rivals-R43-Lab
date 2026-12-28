/* TTR diagnostic history: local only, bounded and independent of simulation. */
(()=>{'use strict';
const KEY='ttr_diagnostic_history_v1',LIMIT=20,BUDGET=1800000;
function create(storage){
 let entries=[],persistent=true,trimmed=0,lastRaw=null,dirty=false;
 function reload(){if(!storage){persistent=false;return;}try{const raw=storage.getItem(KEY);if(raw===lastRaw)return;const saved=JSON.parse(raw||'null');const incoming=Array.isArray(saved?.entries)?saved.entries.filter(e=>e?.report?.wholeRace?.frames>0).slice(0,LIMIT):[];if(dirty){const known=new Set(incoming.map(e=>JSON.stringify(e)));entries=[...entries.filter(e=>!known.has(JSON.stringify(e))),...incoming].slice(0,LIMIT);}else entries=incoming;trimmed=Math.max(trimmed,Number(saved?.trimmed)||0);lastRaw=raw;persistent=!dirty;}catch(_){persistent=false;}}
 reload();
 const serialize=()=>JSON.stringify({entries,trimmed});
 function persist(){if(!storage){persistent=false;return;}try{const raw=serialize();storage.setItem(KEY,raw);lastRaw=raw;dirty=false;persistent=true;}catch(_){dirty=true;persistent=false;}}
 function add(report){if(!report?.wholeRace?.frames)return false;reload();
  const entry={savedAt:new Date().toISOString(),report:JSON.parse(JSON.stringify(report))};entries.unshift(entry);
  while(entries.length>LIMIT){entries.pop();trimmed++;}
  // Keep the newest report intact even if it alone exceeds the storage budget.
  while(entries.length>1&&serialize().length>BUDGET){entries.pop();trimmed++;}
  persist();return true;
 }
 function annotatePodium(id,value){if(typeof id!=='string'||!value||typeof value!=='object')return false;reload();const entry=entries.find(e=>e.report?.podiumReportId===id);if(!entry)return false;entry.report.podiumDiagnostic=JSON.parse(JSON.stringify(value));persist();return true;}
 function summary(){const groups=new Map();for(const {report:r} of entries){const k=JSON.stringify([r.trackId,r.raceMode,r.difficulty,r.build,r.diagnosticCoverage]);let g=groups.get(k);if(!g){g={trackId:r.trackId,raceMode:r.raceMode,difficulty:r.difficulty,build:r.build,diagnosticCoverage:r.diagnosticCoverage,completedRaces:0,interruptedRaces:0,recoveryReasons:{},bestPlayerLap:null,bestCpuLap:null};groups.set(k,g);}if(r.completed===false)g.interruptedRaces++;else g.completedRaces++;for(const e of r.recoveries||[]){const reason=e.reason||'unknown';g.recoveryReasons[reason]=(g.recoveryReasons[reason]||0)+1;}for(const c of r.cars||[]){const field=c.id===(r.playerId??0)?'bestPlayerLap':'bestCpuLap';for(const t of c.lapTimes||[])if(Number.isFinite(t)&&t>0)g[field]=g[field]==null?t:Math.min(t,g[field]);}}return [...groups.values()];}
 function snapshot(){reload();return JSON.parse(JSON.stringify({schema:'ttr-diagnostic-history-v1',limit:LIMIT,trimmed,persistent,summary:summary(),races:entries}));}
 function clear(){entries=[];trimmed=0;dirty=false;lastRaw=null;try{storage?.removeItem(KEY);persistent=!!storage;}catch(_){persistent=false;}return status();}
 function status(){reload();return {count:entries.length,limit:LIMIT,trimmed,persistent};}
 return Object.freeze({add,annotatePodium,snapshot,clear,status});
}
window.TTRDiagnosticHistory=Object.freeze({create});
})();
