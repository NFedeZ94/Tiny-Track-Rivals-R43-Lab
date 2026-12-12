'use strict';
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const root = path.resolve(__dirname, '..');
const manifest = JSON.parse(fs.readFileSync(path.join(root, 'config/runtime-map.json'), 'utf8'));
const baseline = process.argv.includes('--baseline');
const sha = p => crypto.createHash('sha256').update(fs.readFileSync(p)).digest('hex');
function relative(p) {
  if (typeof p !== 'string' || p.includes('\\') || p.includes('\0') || path.posix.isAbsolute(p) || p.split('/').some(s => !s || s === '.' || s === '..')) throw Error('Invalid path: ' + p);
  return p;
}
function inside(parent, p) {
  const target = path.resolve(parent, relative(p));
  if (!target.startsWith(parent + path.sep)) throw Error('Path escaped: ' + p);
  return target;
}
if (manifest.schema !== 1 || !Array.isArray(manifest.files) || !manifest.files.length) throw Error('Invalid runtime map');
const build = path.join(root, 'build');
fs.mkdirSync(build, {recursive:true});
if (fs.realpathSync(build) !== build) throw Error('Build directory must not be a symlink');
const tmp = fs.mkdtempSync(path.join(build, 'runtime-stage-'));
const out = path.join(build, 'runtime');
const seen = new Set(), hashes = new Map();
let bytes = 0;
try {
  for (const entry of manifest.files) {
    if (!/^(src|assets)\//.test(entry.source) || !['100644','100755'].includes(entry.mode) || seen.has(entry.target)) throw Error('Invalid or duplicate mapping: ' + entry.target);
    seen.add(entry.target);
    const source = inside(root, entry.source), target = inside(tmp, entry.target);
    if (!fs.lstatSync(source).isFile() || fs.realpathSync(source) !== source) throw Error('Not a regular source: ' + entry.source);
    if (!hashes.has(source)) hashes.set(source, sha(source));
    const hash = hashes.get(source);
    if (baseline && hash !== entry.sha256) throw Error('Baseline mismatch: ' + entry.target);
    fs.mkdirSync(path.dirname(target), {recursive:true});
    fs.copyFileSync(source,target,fs.constants.COPYFILE_EXCL);
    fs.chmodSync(target,entry.mode==='100755'?0o755:0o644);
    if (sha(target)!==hash) throw Error('Copy mismatch: '+entry.target);
    bytes+=fs.statSync(target).size;
  }
  if (fs.existsSync(out) && fs.lstatSync(out).isSymbolicLink()) throw Error('Runtime output is a symlink');
  fs.rmSync(out,{recursive:true,force:true});
  fs.renameSync(tmp,out);
  console.log(JSON.stringify({status:'PASS',baseline,files:seen.size,uniqueSources:hashes.size,runtimeBytes:bytes,output:'build/runtime'}));
} finally {fs.rmSync(tmp,{recursive:true,force:true});}
