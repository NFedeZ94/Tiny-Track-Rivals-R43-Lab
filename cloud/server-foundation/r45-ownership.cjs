'use strict';
const vm=require('node:vm'),fs=require('node:fs'),path=require('node:path');
const Roster=require('./r45-roster-proof.cjs');
const context=vm.createContext({TTR_R39_ROSTER:Roster.enabled});vm.runInContext(fs.readFileSync(path.join(__dirname,'r45-career-core.js'),'utf8'),context);vm.runInContext(fs.readFileSync(path.join(__dirname,"../../site/js/r56-career-progression.js"),"utf8"),context);const historical=context.TTRCareerCore,{C:current,Cups}=require('./r58-career-state.cjs');
// Retain the old trusted legacy API for old records. Preserve the R58 extension in certified storage.
const modern=raw=>raw?.r58?.v===58;
const C=Object.freeze({...historical,normalize:(raw,...a)=>modern(raw)?current.normalize(raw,...a):historical.normalize(raw,...a),
 activate:(raw,...a)=>modern(raw)?current.activate(raw,...a):historical.activate(raw,...a),
 earned:(raw,...a)=>modern(raw)?current.earned(raw,...a):historical.earned(raw,...a),
 applyResult:(raw,...a)=>modern(raw)?current.applyResult(raw,...a):historical.applyResult(raw,...a)});
const schema=require('../r33/js/46-r33-career.js');const initial=['scatto','tuono','polvere','turbovan'];
function owned(raw){try{const data=typeof raw==='string'?JSON.parse(raw):raw;if(data?.version===C.VERSION)return Roster.currentCars(C,Roster.enabled?C.activate(data):data);}catch(_){}return [...initial];}
module.exports={owned,C,Cups};
