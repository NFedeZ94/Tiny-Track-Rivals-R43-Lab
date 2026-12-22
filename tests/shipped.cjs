'use strict';
// Extracts one top-level function from the ordered source fragments, so tests run the shipped code and not a copy.
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.join(__dirname,'..');
function shipped(client,fragment,name){
  const text=fs.readFileSync(path.join(root,`src/client/${client}/core/06-game-legacy/${fragment}.jsfrag`),'utf8');
  const start=text.indexOf(`function ${name}(`);assert.ok(start>=0,`${client}: ${name}`);
  for(let end=text.indexOf('}',start);end>0;end=text.indexOf('}',end+1)){const source=text.slice(start,end+1);
    try{new vm.Script('('+source+')');return source;}catch{/* keep looking for the closing brace */}}
  throw Error('function not closed: '+name);
}
const run=(source,globals)=>vm.runInContext('('+source+')',vm.createContext(globals));
module.exports={shipped,run,root};
