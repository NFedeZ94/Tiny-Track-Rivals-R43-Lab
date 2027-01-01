'use strict';
const vm=require('node:vm'),fs=require('node:fs'),path=require('node:path');
const Roster=require('./r45-roster-proof.cjs');
const context=vm.createContext({TTR_R39_ROSTER:Roster.enabled});vm.runInContext(fs.readFileSync(path.join(__dirname,'r45-career-core.js'),'utf8'),context);vm.runInContext(fs.readFileSync(path.join(__dirname,"../../site/js/r56-career-progression.js"),"utf8"),context);const C=context.TTRCareerCore;
const schema=require('../r33/js/46-r33-career.js');const initial=['scatto','tuono','polvere','turbovan'];
function owned(raw){try{const data=typeof raw==='string'?JSON.parse(raw):raw;if(data?.version===C.VERSION)return Roster.currentCars(C,Roster.enabled?C.activate(data):data);}catch(_){}return [...initial];}
module.exports={owned,C};
