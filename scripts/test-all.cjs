'use strict';
const {spawnSync}=require('node:child_process');
const path=require('node:path'),fs=require('node:fs');
const root=path.resolve(__dirname,'..');
const report=path.resolve(process.env.TTR_TEST_REPORT_DIR||path.join(root,'test-results','server'));
fs.mkdirSync(report,{recursive:true});
const env={...process.env};delete env.TTR_GOLDEN_UPDATE;
// Always run both suites, even when one fails. Preserve nonzero final exit.
const unit=spawnSync('npm',['run','test:unit'],{cwd:root,env,encoding:'utf8',timeout:240000,maxBuffer:32*1024*1024});
const log=(unit.stdout||'')+'\n'+(unit.stderr||'')+(unit.error?'\nRUNNER ERROR: '+unit.error.message:'');fs.writeFileSync(path.join(report,'unit.tap'),log);console.log(log);
const server=spawnSync(process.execPath,[path.join(root,'scripts/test-server.cjs')],{cwd:root,env,stdio:'inherit'});
if(unit.status!==0||server.status!==0)process.exitCode=1;
