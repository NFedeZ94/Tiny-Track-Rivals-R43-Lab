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
const seen = new Set(), hashes = new Map(), sourcePaths = new Set();
let bytes = 0;
try {
  for (const entry of manifest.files) {
    if (!/^(src|assets)\//.test(entry.source) || !['100644','100755'].includes(entry.mode) || seen.has(entry.target)) throw Error('Invalid or duplicate mapping: ' + entry.target);
    seen.add(entry.target);
    const target = inside(tmp, entry.target);
    const fragments = entry.parts;
    const sharedPerfParts = new Set(['empty-perf','record-and-summarize','public-car'].map(n=>'src/shared/diagnostics/perf-metrics/'+n+'.jsfrag'));
    const canSharePerf = ['site/js/06-game-legacy.js','site/lab-r22d/js/06-game-legacy.js'].includes(entry.target);
    const sharedI18nParts = new Set(["src/shared/localization/i18n-common/01-preamble.jsfrag", "src/shared/localization/i18n-common/02-italian.jsfrag", "src/shared/localization/i18n-common/03-english.jsfrag", "src/shared/localization/i18n-common/04-spanish.jsfrag", "src/shared/localization/i18n-common/05-common-extensions.jsfrag", "src/shared/localization/i18n-common/06-german.jsfrag", "src/shared/localization/i18n-common/07-french.jsfrag", "src/shared/localization/i18n-common/08-portuguese.jsfrag", "src/shared/localization/i18n-common/09-language-storage.jsfrag", "src/shared/localization/i18n-common/10-vehicle-descriptions.jsfrag", "src/shared/localization/i18n-common/11-controls.jsfrag", "src/shared/localization/i18n-common/12-r41-ui.jsfrag", "src/shared/localization/i18n-common/13-tutorial-lessons.jsfrag", "src/shared/localization/i18n-common/14-sync-ui.jsfrag", "src/shared/localization/i18n-common/15-translation-adapters.jsfrag", "src/shared/localization/i18n-common/16-settings-labels.jsfrag", "src/shared/localization/i18n-common/17-public-api.jsfrag"]);
    const canShareI18n = ['site/js/02-i18n.js','site/lab-r22d/js/02-i18n.js'].includes(entry.target);
    if (fragments !== undefined && !entry.source.endsWith('.css') && (!Array.isArray(fragments) || fragments.length < 2 || new Set(fragments).size !== fragments.length || !entry.source.endsWith('.js') || fragments.some(p => typeof p !== 'string' || !(p.startsWith(entry.source.slice(0,-3)+'/') || (canSharePerf && sharedPerfParts.has(p)) || (canShareI18n && sharedI18nParts.has(p))) || !p.endsWith('.jsfrag')))) throw Error('Invalid fragment mapping: ' + entry.target);
    const sharedR44Parts = new Set(["src/shared/styles/r44-common/01-unification.cssfrag", "src/shared/styles/r44-common/02-surroundings.cssfrag", "src/shared/styles/r44-common/03-option-vocabulary.cssfrag", "src/shared/styles/r44-common/04-actions-and-dialogs.cssfrag", "src/shared/styles/r44-common/05-car-picker.cssfrag", "src/shared/styles/r44-common/06-final-palette.cssfrag"]);
    const canShareR44 = ['site/css/62-r44.css','site/lab-r22d/css/62-r44.css'].includes(entry.target);
    if (fragments !== undefined && entry.source.endsWith('.css') && (!Array.isArray(fragments) || fragments.length < 2 || new Set(fragments).size !== fragments.length || fragments.some(p => typeof p !== 'string' || !(p.startsWith(entry.source.slice(0,-4)+'/') || (canShareR44 && sharedR44Parts.has(p))) || !p.endsWith('.cssfrag')))) throw Error('Invalid CSS fragment mapping: ' + entry.target);
    const paths = fragments === undefined ? [entry.source] : fragments;
    const sources = paths.map(p => {
      if (!/^(src|assets)\//.test(p)) throw Error('Invalid source path: '+p);
      const source = inside(root,p);
      if (!fs.lstatSync(source).isFile() || fs.realpathSync(source) !== source) throw Error('Not a regular source: '+p);
      sourcePaths.add(source); return source;
    });
    const key = JSON.stringify(sources);
    const data = fragments === undefined ? null : Buffer.concat(sources.map(p=>fs.readFileSync(p)));
    if (!hashes.has(key)) hashes.set(key, data===null ? sha(sources[0]) : crypto.createHash('sha256').update(data).digest('hex'));
    const hash = hashes.get(key);
    if (baseline && hash !== entry.sha256) throw Error('Baseline mismatch: ' + entry.target);
    fs.mkdirSync(path.dirname(target), {recursive:true});
    if (data===null) fs.copyFileSync(sources[0],target,fs.constants.COPYFILE_EXCL);
    else fs.writeFileSync(target,data,{flag:'wx'});
    fs.chmodSync(target,entry.mode==='100755'?0o755:0o644);
    if (sha(target)!==hash) throw Error('Copy mismatch: '+entry.target);
    bytes+=fs.statSync(target).size;
  }
  if (fs.existsSync(out) && fs.lstatSync(out).isSymbolicLink()) throw Error('Runtime output is a symlink');
  fs.rmSync(out,{recursive:true,force:true});
  fs.renameSync(tmp,out);
  console.log(JSON.stringify({status:'PASS',baseline,files:seen.size,uniqueSources:sourcePaths.size,runtimeBytes:bytes,output:'build/runtime'}));
} finally {fs.rmSync(tmp,{recursive:true,force:true});}
