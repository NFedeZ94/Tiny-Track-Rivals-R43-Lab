'use strict';
// Run only from operator shell on the actual database, after backup. No public admin API.
const {DatabaseSync}=require('node:sqlite'),fs=require('node:fs'),path=require('node:path');
const [file,action,pilot,days,reason,reference]=process.argv.slice(2);
if(!file||!path.isAbsolute(file)||!fs.existsSync(file))throw Error('Existing absolute DB path required');
const db=new DatabaseSync(file);db.exec('PRAGMA foreign_keys=ON; PRAGMA busy_timeout=1000');
try{const api=require('./r45-moderation.cjs').install({db});let out;if(action==='list')out=api.reviewList();else if(action==='show')out=api.details(pilot);else if(action==='confirm'||action==='revoke')out=api.decide({pilot,action,days:Number(days),reason,reference});else throw Error('list | show PILOT | confirm/revoke PILOT DAYS REASON EVIDENCE_REFERENCE');console.log(JSON.stringify(out,null,2));}finally{db.close();}
