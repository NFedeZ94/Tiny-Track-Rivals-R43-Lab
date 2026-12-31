'use strict';
// Historic manifests certify exact source; identical frozen files are reused only on hash match.
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const SITE=path.join(__dirname,'../site'),R19=path.join(__dirname,'replay-r19'),ARCHIVE={rc33:'rc33',r11:'rc34',r19:'r19',r21:'r21',r22:'r22',r23:'r23',r24:'r24',r29:'r29',r33:'r33',r34:'r34',r35:'r35',r39:'r39',r40:'r40',r41:'r41',r42:'r42',r43:'r43',r44:'r44',r45:'r45',r46:'r46',r51:'r51'};
const sha=bytes=>crypto.createHash('sha256').update(bytes).digest('hex');
function read(name,revision='rc33'){
 if(revision==='r20')return fs.readFileSync(path.join(SITE,name),'utf8');
 const dir=ARCHIVE[revision];if(!dir)throw Error('Unsupported replay revision: '+revision);
 const root=path.join(__dirname,'replay-'+dir),m=require('./replay-'+dir+'/manifest.json'),hash=m.sha256[name];
 if(!hash)throw Error('Unexpected '+revision+' replay source: '+name);
 const overlay=path.join(root,name),live=path.join(SITE,name);
 if(fs.existsSync(overlay)){const bytes=fs.readFileSync(overlay);if(sha(bytes)!==hash)throw Error(revision+' replay source drift: '+name);return bytes.toString('utf8');}
 const bytes=fs.readFileSync(live);if(sha(bytes)===hash)return bytes.toString('utf8');
 if(revision!=='r19'&&['js/01-core.js','js/70e-pilota-3d.js','js/03-vehicle-art.js','js/04-assets.js','js/05-audio.js','js/07b-race-powerups-logic.js','js/02-i18n.js','js/32-r24-core.js','js/33-r24-ui.js'].includes(name)){
  const frozen=fs.readFileSync(path.join(R19,name));if(sha(frozen)===hash)return frozen.toString('utf8');
 }
 throw Error(revision+' replay source drift: '+name);
}
module.exports={read};
