'use strict';
const fs=require('node:fs'),path=require('node:path');
const {spawnSync}=require('node:child_process');
const {performance}=require('node:perf_hooks');
const {index,inventory,summarize}=require('./source-map.cjs');
const root=path.resolve(__dirname,'..');
const [arg,...rest]=process.argv.slice(2);
const rounds=arg===undefined?3:Number(arg);
if(rest.length||!Number.isInteger(rounds)||rounds<1||rounds>10)throw Error('Use 1–10 build iterations');
const metrics=summarize(index(JSON.parse(fs.readFileSync(path.join(root,'config/runtime-map.json'),'utf8'))),inventory(root));
const samples=[];
for(let i=0;i<rounds;i++){
  const start=performance.now();
  const run=spawnSync(process.execPath,['scripts/build.cjs','--baseline'],{cwd:root,encoding:'utf8',timeout:120000});
  if(run.status!==0)throw Error('Baseline build failed: '+(run.stderr||run.error||run.stdout));
  const result=JSON.parse(run.stdout.trim());
  if(result.status!=='PASS'||result.baseline!==true||result.files!==metrics.runtimeFiles||result.runtimeBytes!==metrics.baselineRuntimeBytes)throw Error('Unexpected build result');
  samples.push(+(performance.now()-start).toFixed(2));
}
const sorted=[...samples].sort((a,b)=>a-b),mid=Math.floor(sorted.length/2);
console.log(JSON.stringify({scope:'Local build time only; OS cache uncontrolled; not FPS, network latency or player load',node:process.version,platform:process.platform,arch:process.arch,metrics,buildMs:samples,medianBuildMs:sorted.length%2?sorted[mid]:+(0.5*(sorted[mid-1]+sorted[mid])).toFixed(2)},null,2));
