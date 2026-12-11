'use strict';
const vm=require('node:vm'),fs=require('node:fs'),path=require('node:path');
const context=vm.createContext({});vm.runInContext(fs.readFileSync(path.join(__dirname,'r45-career-core.js'),'utf8'),context);const C=context.TTRCareerCore;
const schema=require('../r33/js/46-r33-career.js');const initial=['scatto','tuono','polvere','turbovan'];
function owned(raw){try{const data=typeof raw==='string'?JSON.parse(raw):raw;if(data?.version===C.VERSION)return [...initial,...C.earned(data)];}catch(_){}return [...initial];}
module.exports={owned,C};
