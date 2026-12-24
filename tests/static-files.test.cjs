'use strict';
// The phone keeps what it already has: files carry the fingerprint of their content, unchanged ones answer 304, text travels compressed.
const test = require('node:test'), assert = require('node:assert/strict'), fs = require('node:fs'), os = require('node:os'), path = require('node:path');
const http = require('node:http'), zlib = require('node:zlib'), crypto = require('node:crypto');
const { staticHandler } = require('../src/runtime-root/r45-real-play-static.cjs');

async function site(files, body) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'ttr-static-')); for (const [n, c] of Object.entries(files)) fs.writeFileSync(path.join(dir, n), c);
  const serve = staticHandler(dir), server = http.createServer((q, r) => { if (!serve(q, r)) { r.writeHead(404); r.end('altro'); } });
  await new Promise(r => server.listen(0, '127.0.0.1', r)); const port = server.address().port;
  // Raw answers: fetch() would hide compression and 304.
  const ask = (url, headers = {}, method = 'GET') => new Promise((ok, no) => { const q = http.request({ host: '127.0.0.1', port, path: url, method, headers, agent: false }, r => {
    const b = []; r.on('data', d => b.push(d)); r.on('end', () => ok({ status: r.statusCode, h: r.headers, body: Buffer.concat(b) })); }); q.on('error', no); q.end(); });
  ask.port = port; try { return await body(ask, dir); } finally { server.closeAllConnections(); await new Promise(r => server.close(r)); fs.rmSync(dir, { recursive: true, force: true }); }
}
const JS = Buffer.from('const strada="Colazione Turbo";\n'.repeat(4000)), PIC = crypto.randomBytes(300000), GZ = { 'accept-encoding': 'gzip, deflate, br' };

test('a file that has not changed is not sent again, compressed or not', () => site({ 'a.js': JS, 'foto.webp': PIC }, async ask => {
  for (const [url, whole, headers] of [['/a.js?v=1', JS, GZ], ['/a.js', JS, {}], ['/foto.webp', PIC, GZ]]) {
    const first = await ask(url, headers); assert.equal(first.status, 200); assert.match(first.h.etag, /^"[0-9a-f]{20}(-gz)?"$/);
    assert.deepEqual(first.h['content-encoding'] ? zlib.gunzipSync(first.body) : first.body, whole);
    const again = await ask(url, { ...headers, 'if-none-match': first.h.etag });
    assert.equal(again.status, 304, url); assert.equal(again.body.length, 0); assert.equal(again.h.etag, first.h.etag);
    assert.equal(again.h['cache-control'], first.h['cache-control']); assert.equal(again.h['content-length'], undefined);
    // Proxies on the way may mark the tag as weak or send more than one.
    assert.equal((await ask(url, { ...headers, 'if-none-match': '"altro", W/' + first.h.etag })).status, 304);
    assert.equal((await ask(url, { ...headers, 'if-none-match': '"altro"' })).status, 200);
  }
}));
test('a new content is always sent, even with the same length', () => site({ 'a.js': JS }, async (ask, dir) => {
  const old = await ask('/a.js', GZ), other = Buffer.from(JS); other[0] = 'C'.charCodeAt(0); fs.writeFileSync(path.join(dir, 'a.js'), other);
  fs.utimesSync(path.join(dir, 'a.js'), new Date(), new Date(Date.now() + 5000));
  const now = await ask('/a.js', { ...GZ, 'if-none-match': old.h.etag }); assert.equal(now.status, 200); assert.notEqual(now.h.etag, old.h.etag);
  assert.deepEqual(zlib.gunzipSync(now.body), other);
}));
test('text and 3D models travel compressed, pictures and music do not', () => site({ 'a.js': JS, 'a.css': JS, 'a.html': JS, 'a.json': JS, 'auto.bin': JS, 'foto.webp': PIC, 'm.mp3': PIC, 'poco.js': 'a' }, async ask => {
  for (const n of ['a.js', 'a.css', 'a.html', 'a.json', 'auto.bin']) {
    const r = await ask('/' + n, GZ); assert.equal(r.h['content-encoding'], 'gzip', n); assert.equal(r.h.vary, 'Accept-Encoding'); assert.ok(r.body.length < JS.length / 20);
    assert.equal(+r.h['content-length'], r.body.length); assert.deepEqual(zlib.gunzipSync(r.body), JS);
    for (const h of [{}, { 'accept-encoding': 'br' }, { 'accept-encoding': 'gzip;q=0' }]) { const plain = await ask('/' + n, h); assert.equal(plain.h['content-encoding'], undefined); assert.deepEqual(plain.body, JS); }
  }
  for (const n of ['foto.webp', 'm.mp3', 'poco.js']) assert.equal((await ask('/' + n, GZ)).h['content-encoding'], undefined, n);
}));
test('pieces of a file, asked by the players of music, are never compressed and belong to one version', () => site({ 'a.js': JS, 'm.mp3': PIC }, async ask => {
  const whole = await ask('/m.mp3'); for (const n of ['m.mp3', 'a.js']) {
    const all = n === 'm.mp3' ? PIC : JS, r = await ask('/' + n, { ...GZ, range: 'bytes=10-109' }); assert.equal(r.status, 206); assert.equal(r.h['content-encoding'], undefined);
    assert.deepEqual(r.body, all.subarray(10, 110)); assert.equal(r.h['content-range'], `bytes 10-109/${all.length}`); }
  assert.equal((await ask('/m.mp3', { range: 'bytes=0-9', 'if-range': whole.h.etag })).status, 206);
  const stale = await ask('/m.mp3', { range: 'bytes=0-9', 'if-range': '"vecchio"' }); assert.equal(stale.status, 200); assert.deepEqual(stale.body, PIC);
  assert.equal((await ask('/m.mp3', { range: 'bytes=999999-' })).status, 416); assert.deepEqual((await ask('/m.mp3', { range: 'bytes=-5' })).body, PIC.subarray(-5));
}));
test('HEAD says the same without a body; unknown and hidden files are left to the rest of the server', () => site({ 'a.js': JS, 'x.zzz': 'x', '.segreto.js': 'x', 'vuoto.js': '' }, async ask => {
  const g = await ask('/a.js', GZ), h = await ask('/a.js', GZ, 'HEAD'); assert.equal(h.status, 200); assert.equal(h.body.length, 0); assert.equal(h.h.etag, g.h.etag); assert.equal(h.h['content-length'], g.h['content-length']);
  for (const u of ['/x.zzz', '/.segreto.js', '/manca.js', '/../a.js', '/health']) assert.equal((await ask(u)).status, 404, u); assert.equal((await ask('/a.js', {}, 'POST')).status, 404);
  const v = await ask('/vuoto.js', GZ); assert.equal(v.status, 200); assert.equal(v.body.length, 0);
}));
test('many phones asking together wait for one fingerprint, and one that hangs up disturbs nobody', () => site({ 'a.js': JS, 'foto.webp': PIC }, async ask => {
  const read = fs.createReadStream, file = fs.promises.readFile; let opened = 0; fs.promises.readFile = (...a) => { opened++; return file(...a); };
  try { const all = await Promise.all(Array.from({ length: 40 }, () => ask('/a.js', GZ))); assert.ok(all.every(r => r.status === 200 && zlib.gunzipSync(r.body).equals(JS))); assert.equal(opened, 1); }
  finally { fs.promises.readFile = file; fs.createReadStream = read; }
  for (const stop of [0, 5]) await new Promise(done => { const q = http.get({ host: '127.0.0.1', port: ask.port, path: '/foto.webp', agent: false }, r => r.destroy());
    q.on('error', () => {}); q.on('close', done); if (!stop) setImmediate(() => q.destroy()); });
  assert.equal((await ask('/foto.webp')).body.length, PIC.length);
}));
