'use strict';
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const { TextDecoder } = require('node:util');
const LIMIT = 160;
const root = path.resolve(__dirname, '..');
const baselinePath = path.join(root, 'config/line-length-baseline.json');
const hash = data => crypto.createHash('sha256').update(data).digest('hex');
function inventory(dir) {
  const files = {};
  function walk(current) {
    for (const entry of fs.readdirSync(current, { withFileTypes: true }).sort((a, b) => a.name < b.name ? -1 : a.name > b.name ? 1 : 0)) {
      const p = path.join(current, entry.name);
      if (entry.isDirectory()) { walk(p); continue; }
      if (!entry.isFile()) throw Error(`Not a regular source file: ${p}`);
      const relative = path.relative(path.join(dir, 'src'), p).split(path.sep).join('/');
      const data = fs.readFileSync(p);
      let text;
      try { text = new TextDecoder('utf-8', { fatal: true, ignoreBOM: true }).decode(data); }
      catch { text = null; }
      if (text === null || text.includes('\0')) {
        files[`src/${relative}`] = { kind: 'binary', longLines: null, sha256: hash(data) };
      } else {
        const lines = text.split(/\r\n|\n|\r/);
        const longLines = lines.reduce((n, line) => n + (Array.from(line).length > LIMIT ? 1 : 0), 0);
        files[`src/${relative}`] = { kind: 'text', longLines };
      }
    }
  }
  if (!fs.lstatSync(path.join(dir, 'src')).isDirectory()) throw Error('src must be a real directory');
  walk(path.join(dir, 'src'));
  return Object.fromEntries(Object.entries(files).sort(([a], [b]) => a < b ? -1 : a > b ? 1 : 0));
}
function stats(files) {
  const all = Object.values(files);
  return { files: all.length, textFiles: all.filter(x => x.kind === 'text').length,
    binaryFiles: all.filter(x => x.kind === 'binary').length,
    filesWithLongLines: all.filter(x => x.longLines > 0).length,
    longLines: all.reduce((n, x) => n + (x.longLines ?? 0), 0) };
}
function validateBaseline(b) {
  if (b.schema !== 1 || b.limit !== LIMIT || !b.files || Array.isArray(b.files) ||
      typeof b.files !== 'object' || Object.keys(b.files).length === 0) throw Error('Invalid baseline');
  for (const [p, entry] of Object.entries(b.files)) {
    if (!p.startsWith('src/') || p.split('/').some(s => !s || s === '.' || s === '..') || !entry ||
        !(entry.kind === 'text' && Number.isSafeInteger(entry.longLines) && entry.longLines >= 0 ||
          entry.kind === 'binary' && entry.longLines === null && /^[a-f0-9]{64}$/.test(entry.sha256))) {
      throw Error(`Invalid baseline entry: ${p}`);
    }
  }
}
function compare(base, current) {
  const failures = [];
  for (const [p, now] of Object.entries(current)) {
    const old = Object.hasOwn(base, p) ? base[p] : undefined;
    if (now.kind === 'binary' || old?.kind === 'binary') {
      if (now.kind !== 'binary' || old?.kind !== 'binary' || now.sha256 !== old.sha256) {
        failures.push(`${p}: binary/new or changed type requires explicit review`);
      }
    } else if (now.longLines > (old?.longLines ?? 0)) {
      failures.push(`${p}: ${old?.longLines ?? 0} -> ${now.longLines} lines over ${LIMIT}`);
    }
  }
  return failures;
}
function main() {
  const args = process.argv.slice(2);
  const files = inventory(root);
  if (args.length === 1 && args[0] === '--capture') {
    fs.writeFileSync(baselinePath, JSON.stringify({ schema: 1, limit: LIMIT, files }, null, 2) + '\n', { flag: 'wx' });
    console.log(JSON.stringify({ status: 'CAPTURED', ...stats(files) }));
    return;
  }
  if (args.length) throw Error('Usage: node scripts/check-line-length.cjs [--capture]');
  const baseline = JSON.parse(fs.readFileSync(baselinePath, 'utf8'));
  validateBaseline(baseline);
  const failures = compare(baseline.files, files);
  console.log(JSON.stringify({ status: failures.length ? 'FAIL' : 'PASS', baseline: stats(baseline.files), current: stats(files), failures }, null, 2));
  if (failures.length) process.exitCode = 1;
}
module.exports = { inventory, stats, validateBaseline, compare };
if (require.main === module) main();
