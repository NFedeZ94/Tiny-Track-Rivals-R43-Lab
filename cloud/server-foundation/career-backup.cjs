'use strict';
const C=require('../r33/js/46-r33-career.js');
function install({db,q,run,requireAuth}){
 db.exec('CREATE TABLE IF NOT EXISTS career_backups(pilot TEXT PRIMARY KEY REFERENCES pilots(id), revision INTEGER NOT NULL, data TEXT NOT NULL)');
 function read(t){const p=requireAuth(t),r=q('SELECT revision,data FROM career_backups WHERE pilot=?',p);return r?{revision:r.revision,data:JSON.parse(r.data)}:{revision:0,data:null};}
 function write(t,{revision,data}={}){const p=requireAuth(t);if(!Number.isSafeInteger(revision)||revision<0||!C.validate(data))throw Error('Backup Carriera non valido');const raw=JSON.stringify(data);let changed;if(revision===0)changed=run('INSERT OR IGNORE INTO career_backups VALUES(?,1,?)',p,raw).changes;else changed=run('UPDATE career_backups SET revision=revision+1,data=? WHERE pilot=? AND revision=?',raw,p,revision).changes;if(!changed)return {ok:false,conflict:true,revision:read(t).revision};return {ok:true,revision:revision+1};}
 return {read,write};
}
module.exports={install};
