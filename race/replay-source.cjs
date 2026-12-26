'use strict';
// Versioned source selection for server-side replay. Historical proof code is
// pinned to RC33 via small changed-source overlays and a complete hash manifest.
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const SITE=path.join(__dirname,'../site'),FROZEN=path.join(__dirname,'replay-rc33'),M=require('./replay-rc33/manifest.json');
function read(name,revision='rc33'){
 if(revision==='r11')return fs.readFileSync(path.join(SITE,name),'utf8');
 if(revision!=='rc33')throw Error('Unsupported replay revision: '+revision);
 const hash=M.sha256[name];if(!hash)throw Error('Unexpected legacy replay source: '+name);
 const chosen=path.join(FROZEN,name),bytes=fs.readFileSync(fs.existsSync(chosen)?chosen:path.join(SITE,name));
 if(crypto.createHash('sha256').update(bytes).digest('hex')!==hash)throw Error('Legacy replay source drift: '+name);
 return bytes.toString('utf8');
}
module.exports={read};
