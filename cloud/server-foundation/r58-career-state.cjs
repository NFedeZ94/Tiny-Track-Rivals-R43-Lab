'use strict';
// Own VM of the current browser rules. Do not substitute these into pre-R58 replay contracts.
const vm=require('node:vm'),fs=require('node:fs'),path=require('node:path');
const Roster=require('./r45-roster-proof.cjs');
const box=vm.createContext({TTR_R39_ROSTER:Roster.enabled});
for(const f of ['08-career-core.js','r56-career-progression.js','r58-legend-rules.js','r58-career-cups.js'])vm.runInContext(fs.readFileSync(path.resolve(__dirname,'../../site/js',f),'utf8'),box,{filename:f});
module.exports={C:box.TTRCareerCore,Cups:box.TTRCareerCups};
