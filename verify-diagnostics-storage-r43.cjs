'use strict';
const {test}=require('node:test'),A=require('node:assert/strict'),fs=require('node:fs'),os=require('node:os'),path=require('node:path');
const {open}=require('./cloud/server-foundation/diagnostics.cjs'),S=require('./site/js/18-diagnostics-upload.js');
test('private storage receipts report retained, accepted and unique inserted counts, deduplicate, survive restart, no raw report or secret',()=>{
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'ttr-r43-storage-'));let t=1700000000000;let logs=[],saved=console.info;console.info=(...v)=>logs.push(v.join(' '));const key='A'.repeat(64),id='12345678-1234-4234-8234-123456789abc',id2='23456789-2345-4234-8234-123456789abc';let db;
 const one=S.minimize({htmlBuild:'R45-RC35-POST-COLLAUDO-R42-MODELLINI-QA',trackId:'market-rush',raceMode:'race',playerId:0,completed:true,difficulty:1,wholeRace:{frames:3000,fps:60,seconds:50},cars:[{id:0,lapTimes:[18.5]}],vehicleFootprints:[{id:0,mass:1}]},id);
 const two={...one,id:id2};
 try{db=open({dbPath:path.join(dir,'pilots.db'),clock:()=>t,adminToken:key,origins:['https://owner.example']});
 A.ok(S.valid(one));A.equal(db.ingest(one),true);A.equal(db.ingest(one),true);A.equal(db.ingest(two),true);A.equal(db.exportPage(0,25).count,2);A.equal(db.ingest({bad:true}),false);
 A.deepEqual(logs,['[TTR diagnostics storage] startup retained=0 accepted=0 inserted=0','[TTR diagnostics storage] receipt retained=1 accepted=1 inserted=1']);
 db.close();db=null;A.equal(logs.at(-1),'[TTR diagnostics storage] receipt retained=2 accepted=2 inserted=1');
 db=open({dbPath:path.join(dir,'pilots.db'),clock:()=>t,adminToken:key,origins:['https://owner.example']});A.equal(logs.at(-1),'[TTR diagnostics storage] startup retained=2 accepted=0 inserted=0');A.equal(db.exportPage(0,25).count,2);
 for(const raw of [key,id,id2,'market-rush','https://owner.example'])A.ok(logs.every(x=>!x.includes(raw)),raw);
 }finally{if(db)db.close();console.info=saved;fs.rmSync(dir,{recursive:true,force:true});}
});
