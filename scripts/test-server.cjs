'use strict';
// Execute test-only overlays in an isolated copy of the reconstructed runtime.
const fs=require('node:fs'),os=require('node:os'),path=require('node:path');
const {spawnSync}=require('node:child_process');
const root=path.resolve(__dirname,'..');
const baseline=process.argv.includes('--before');
const report=path.resolve(process.env.TTR_TEST_REPORT_DIR||path.join(root,'test-results','server'));
fs.mkdirSync(report,{recursive:true});
const env=Object.fromEntries(Object.entries(process.env).filter(([k])=>!k.startsWith('TTR_')&&!['NODE_OPTIONS','PORT','SERVER_PORT'].includes(k)));
const build=spawnSync(process.execPath,[path.join(root,'scripts/build.cjs'),...(baseline?['--baseline']:[])],{cwd:root,env,stdio:'inherit'});
if(build.status!==0)throw Error('Build failed: '+(build.error||build.status));
const stage=fs.mkdtempSync(path.join(os.tmpdir(),'ttr-phase0-'));
const work=path.join(stage,'runtime');
const raceNames=['verify.test.cjs','verify-host.cjs','verify-public.cjs','verify-garden.cjs','verify-fix22.cjs','verify-binary.cjs','verify-balance.cjs','verify-circuits.cjs','verify-r22c.cjs','verify-r22c1.cjs'];
const originalDefault=new Set(raceNames.slice(0,6));
const specs=[...raceNames.map(name=>({name:'race/'+name,group:originalDefault.has(name)?'race-default':'race-extra'})),{name:'verify-gateway.cjs',group:'gateway'},{name:'race/verify-r45-online.cjs',group:'online-r45'},{name:'race/verify-snapshot-golden.cjs',group:'golden'},
 ...(baseline?[]:[{name:'race/verify-dpad-proof.cjs',group:'certified-dpad'},{name:'race/verify-career-replay.cjs',group:'career-replay'}])];
const overlay=path.join(root,'tests/server');
function copy(name){fs.copyFileSync(path.join(overlay,name),path.join(work,name));}
function count(tap,key){const m=tap.match(new RegExp('^# '+key+' (\\d+)\\s*$','m'));return m?Number(m[1]):null;}
try{
 fs.cpSync(path.join(root,'build/runtime'),work,{recursive:true});
 const actual=fs.readdirSync(path.join(work,'race')).filter(n=>/^verify(?:[.-]).*\.cjs$/.test(n)).sort();
 if(JSON.stringify(actual)!==JSON.stringify([...raceNames].sort()))throw Error('Unexpected historical race inventory: '+actual.join(','));
 for(const name of ['race/verify-r45-online.cjs','race/verify-snapshot-golden.cjs','race/snapshot-golden.json'])copy(name);
 if(!baseline)for(const name of [...raceNames.map(n=>'race/'+n),'verify-gateway.cjs','race/verify-dpad-proof.cjs','race/verify-career-replay.cjs'])if(fs.existsSync(path.join(overlay,name)))copy(name);
 const results=[];
 for(const spec of specs){
   const file=path.join(work,spec.name),race=spec.name.startsWith('race/');
   const args=['--test','--test-concurrency=1',...(race?['--test-force-exit']:[]),'--test-reporter=tap',path.basename(file)];
   const run=spawnSync(process.execPath,args,{cwd:path.dirname(file),env,encoding:'utf8',timeout:240000,maxBuffer:32*1024*1024});
   const log=(run.stdout||'')+'\n'+(run.stderr||'')+(run.error?'\nRUNNER ERROR: '+run.error.message:'');
   const logFile=spec.name.replaceAll('/','__')+'.tap';fs.writeFileSync(path.join(report,logFile),log);
   const failureNames=[...log.matchAll(/^not ok \d+ - (.+)$/gm)].map(x=>x[1]);
   const row={...spec,exitCode:run.status,signal:run.signal,error:run.error?.message||null,total:count(log,'tests'),passed:count(log,'pass'),failed:count(log,'fail'),skipped:count(log,'skipped'),todo:count(log,'todo'),cancelled:count(log,'cancelled'),failureNames,log:logFile};
   row.ok=run.status===0&&row.total!==null&&row.total===row.passed&&row.failed===0&&row.skipped===0&&row.todo===0&&row.cancelled===0;
   results.push(row);console.log(JSON.stringify(row));
 }
 const totals={};for(const group of ['race-default','race-extra','race-all','gateway','online-r45','golden',...(baseline?[]:['certified-dpad','career-replay'])]){const rows=results.filter(r=>group==='race-all'?r.group.startsWith('race-'):r.group===group);totals[group]={total:rows.every(r=>r.total!==null)?rows.reduce((n,r)=>n+r.total,0):null,passed:rows.every(r=>r.passed!==null)?rows.reduce((n,r)=>n+r.passed,0):null,failed:rows.every(r=>r.failed!==null)?rows.reduce((n,r)=>n+r.failed,0):null,ok:rows.every(r=>r.ok)};}
 fs.writeFileSync(path.join(report,'server-results.json'),JSON.stringify({baseline,results,totals},null,2)+'\n');
 console.log(JSON.stringify(totals,null,2));if(results.some(r=>!r.ok))process.exitCode=1;
}finally{fs.rmSync(stage,{recursive:true,force:true});}
