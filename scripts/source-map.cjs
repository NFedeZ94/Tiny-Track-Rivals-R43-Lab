'use strict';
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
function relative(p) {
  if (typeof p !== 'string' || !p || p.includes('\\') || p.includes('\0') || path.posix.isAbsolute(p) || p.split('/').some(s => !s || s === '.' || s === '..')) throw Error('Invalid path: ' + p);
  return p;
}
function index(manifest) {
  if (manifest.schema !== 1 || !Array.isArray(manifest.files) || !manifest.files.length) throw Error('Invalid manifest');
  const targets = new Map(), consumers = new Map();
  for (const e of manifest.files) {
    const target = relative(e.target), logical = relative(e.source);
    if (targets.has(target) || !/^(src|assets)\//.test(logical) || !['100644','100755'].includes(e.mode) || !/^[0-9a-f]{64}$/.test(e.sha256) || !Number.isSafeInteger(e.bytes) || e.bytes < 0) throw Error('Invalid mapping: ' + target);
    const parts = e.parts === undefined ? [logical] : e.parts;
    if (!Array.isArray(parts) || (e.parts !== undefined && parts.length < 2) || new Set(parts).size !== parts.length) throw Error('Invalid parts: ' + target);
    for (const p of parts) {
      relative(p);
      if (!/^(src|assets)\//.test(p)) throw Error('Invalid source: ' + p);
      if (!consumers.has(p)) consumers.set(p, []);
      consumers.get(p).push(target);
    }
    targets.set(target, {target, logical, parts, mode:e.mode, baselineBytes:e.bytes, baselineSha256:e.sha256});
  }
  return {targets, consumers};
}
function inventory(base) {
  const out = new Map();
  function visit(rel) {
    const full = path.join(base, rel), st = fs.lstatSync(full);
    if (st.isSymbolicLink() || fs.realpathSync(full) !== full) throw Error('Symlink or noncanonical source: ' + rel);
    if (st.isDirectory()) for (const name of fs.readdirSync(full).sort()) visit(rel + '/' + name);
    else if (st.isFile()) out.set(rel, st.size);
    else throw Error('Unsupported source: ' + rel);
  }
  for (const p of ['src','assets']) visit(p);
  return out;
}
function summarize(idx, files) {
  const missing = [...idx.consumers.keys()].filter(p => !files.has(p));
  const unmapped = [...files.keys()].filter(p => !idx.consumers.has(p));
  if (missing.length || unmapped.length) throw Error(JSON.stringify({missing,unmapped}));
  const sizes = [...files.values()];
  const sourceBytes = sizes.reduce((a,b)=>a+b,0);
  const baselineRuntimeBytes = [...idx.targets.values()].reduce((a,e)=>a+e.baselineBytes,0);
  const currentRuntimeBytes = [...idx.targets.values()].reduce((a,e)=>a+e.parts.reduce((n,p)=>n+files.get(p),0),0);
  const groups = {};
  for (const [p,n] of files) {const k=p.split('/')[0];groups[k]??={files:0,bytes:0};groups[k].files++;groups[k].bytes+=n;}
  return {sourceFiles:files.size,sourceBytes,runtimeFiles:idx.targets.size,baselineRuntimeBytes,currentRuntimeBytes,fragmentedTargets:[...idx.targets.values()].filter(e=>e.parts.length>1).length,sharedSourceFiles:[...idx.consumers.values()].filter(v=>v.length>1).length,savedSourceBytes:currentRuntimeBytes-sourceBytes,sourceReductionPercent:currentRuntimeBytes?100*(1-sourceBytes/currentRuntimeBytes):0,groups};
}
function locate(idx, query) {
  relative(query);
  const target = idx.targets.get(query);
  const source = idx.consumers.get(query);
  const logical = [...idx.targets.values()].filter(e=>e.logical===query).map(e=>e.target);
  if (!target && !source && !logical.length) throw Error('No mapping for: ' + query);
  return {query,target:target??null,sourceConsumers:source??[],logicalConsumers:logical};
}
function main() {
  const idx=index(JSON.parse(fs.readFileSync(path.join(root,'config/runtime-map.json'),'utf8')));
  const [cmd,arg,...rest]=process.argv.slice(2);
  if (rest.length || (cmd==='audit'&&arg!==undefined) || (cmd==='locate'&&!arg) || !['audit','locate'].includes(cmd)) throw Error('Usage: source-map.cjs audit | locate <exact runtime or source path>');
  const result=cmd==='audit'?summarize(idx,inventory(root)):locate(idx,arg);
  console.log(JSON.stringify(result,null,2));
}
module.exports={index,inventory,summarize,locate,relative};
if(require.main===module)main();
