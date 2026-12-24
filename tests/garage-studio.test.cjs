'use strict';
// The light studio behind the garage model: same backdrop for every car, soft spots under the real tyres, nothing else changes.
const test = require('node:test'), assert = require('node:assert/strict'), fs = require('node:fs'), path = require('node:path'), vm = require('node:vm');
const root = path.resolve(__dirname, '..'), read = p => fs.readFileSync(path.join(root, 'src', p), 'utf8');
const CARS = ['scatto', 'tuono', 'polvere', 'lampo', 'aero', 'enduro', 'brezza', 'volt', 'roccia', 'martello', 'turbovan', 'titan', 'hotflash',
  'metrocab', 'interceptor', 'retrosprint', 'apex', 'tempesta', 'neon', 'behemoth'];
const LIGHT = ['#fcfbff', '#c4c6ec'], VIOLET = ['#473877', '#24265f', '#10183e'];

// A canvas that remembers what was painted and where, with the real transform rules.
function sheetOfPaper(id, w = 632, h = 340) {
  const log = [], stack = []; let m = [1, 0, 0, 1, 0, 0], dash = [], depth = 0;
  const mul = (a, b, c, d, e, f) => { m = [m[0] * a + m[2] * b, m[1] * a + m[3] * b, m[0] * c + m[2] * d, m[1] * c + m[3] * d,
    m[0] * e + m[2] * f + m[4], m[1] * e + m[3] * f + m[5]]; };
  const at = (x, y) => [m[0] * x + m[2] * y + m[4], m[1] * x + m[3] * y + m[5]];
  const gradient = kind => (...where) => { const g = { kind, where, stops: [] }; g.addColorStop = (at, colour) => g.stops.push([at, colour]); return g; };
  const ctx = { canvas: null, globalAlpha: 1, fillStyle: '#000', strokeStyle: '#000', lineWidth: 1,
    save() { depth++; stack.push([m, dash, ctx.globalAlpha]); }, restore() { depth--; [m, dash, ctx.globalAlpha] = stack.pop(); },
    setTransform(...v) { m = v; }, translate(x, y) { mul(1, 0, 0, 1, x, y); }, scale(x, y) { mul(x, 0, 0, y, 0, 0); },
    transform(...v) { mul(...v); }, setLineDash(v) { dash = [...v]; }, getLineDash: () => dash, clearRect() {}, beginPath() {}, closePath() {},
    moveTo() {}, lineTo() {}, fill() { log.push({ op: 'fill', fill: ctx.fillStyle }); },
    ellipse(x, y, rx, ry) { log.push({ op: 'ellipse', x, y, rx, ry }); }, stroke() { log.push({ op: 'stroke', colour: ctx.strokeStyle, dash }); },
    createLinearGradient: gradient('linear'), createRadialGradient: gradient('radial'),
    fillText(text, x, y) { log.push({ op: 'text', text, x, y, fill: ctx.fillStyle }); },
    fillRect(x, y, rw, rh) { const [a, b] = at(x, y), [c, d] = at(x + rw, y + rh); log.push({ op: 'rect', fill: ctx.fillStyle, x: a, y: b, w: c - a, h: d - b }); },
    drawImage(im, ...v) { log.push({ op: 'image', im, cell: v.slice(0, 4), at: at(v[4], v[5]) }); } };
  const canvas = { id, width: w, height: h, getContext: () => ctx, getBoundingClientRect: () => ({ width: w / 2, height: h / 2 }) };
  ctx.canvas = canvas; return { canvas, log, ctx, balanced: () => depth === 0 && dash.length === 0 && m.join() === '1,0,0,1,0,0' };
}
function garage({ livery = null, ready = true } = {}) {
  const window = { devicePixelRatio: 2, matchMedia: () => ({ matches: false }) };
  const box = vm.createContext({ window, document: {}, console, Math, Object, Number, performance });
  const images = {}, sheet = id => images[id] ??= { id, complete: true, naturalWidth: id === 'aero' ? 4608 : 2304, naturalHeight: 2304 };
  window.TTRAssets = { images: {}, atlasLayouts: {}, ensureTurntable: id => ready && sheet(id), requestTurntable() {}, status: {}, has: () => false };
  window.TTRR37Livery = { showroom: () => livery };
  for (const f of ['shared/vehicles/engine+main+r22d/25-r15m14-sizing.js', 'shared/vehicles/legacy-online+main+r22d/24-showroom-r15i.js',
    'shared/vehicles/main+r22d/06f-game-vehicle-visuals.js']) vm.runInContext(read(f), box, { filename: f });
  const profiles = CARS.map(id => ({ id }));
  const show = (id, view = 'garage', frame = 0, canvasId = view === 'garage' ? 'garageCanvas' : 'menuCar') => {
    const p = sheetOfPaper(canvasId), fps = id === 'aero' ? 60 : 30;
    window.TTRVehicleVisuals.drawShowroom(p.canvas, CARS.indexOf(id), view, (frame + .5) / fps, 0, profiles); return p;
  };
  return { show, box, window, profiles };
}
const backdrop = p => p.log.find(e => e.op === 'rect' && e.fill?.kind === 'linear').fill.stops.map(s => s[1]);
// The spots of the tyres are the radial fills painted right before the car, after the common shadow.
const spots = p => p.log.filter(e => e.op === 'rect' && e.fill?.kind === 'radial').slice(1).map(e => ({ x: e.x + e.w / 2, y: e.y + e.h / 2, rx: e.w / 2, ry: e.h / 2 }));

test('Only the garage gets the light studio: menu, results and other canvases keep the violet one', () => {
  const g = garage();
  assert.deepEqual(backdrop(g.show('scatto')), LIGHT);
  assert.deepEqual(backdrop(g.show('scatto', 'menu')), VIOLET);
  assert.deepEqual(backdrop(g.show('scatto', 'result', 0, 'resultCar')), VIOLET);
  assert.deepEqual(backdrop(g.show('scatto', 'garage', 0, 'anotherCanvas')), VIOLET);
});
test('The ring and the soft shadow stand still while the car turns, and sit under the middle of its tyres', () => {
  const g = garage(), ring = p => p.log.filter(e => e.op === 'ellipse'), soft = p => p.log.find(e => e.op === 'rect' && e.fill?.kind === 'radial');
  const size = JSON.stringify(ring(g.show('scatto')).map(e => [e.x, e.rx, e.ry]));
  for (const id of CARS) {
    const still = JSON.stringify([ring(g.show(id)), soft(g.show(id))]), n = id === 'aero' ? 384 : 192; let sum = 0;
    for (let f = 0; f < n; f++) { const p = g.show(id, 'garage', f); assert.equal(JSON.stringify([ring(p), soft(p)]), still, `${id} view ${f}`);
      for (const q of spots(p)) sum += q.y / n / 4;
      for (const q of spots(p)) assert.ok(Math.hypot((q.x - ring(p)[0].x) / ring(p)[0].rx, (q.y - ring(p)[0].y) / ring(p)[0].ry) < .93, `${id} view ${f} tyre off the ring`); }
    const p = g.show(id), e = soft(p); assert.equal(ring(p).length, 2); assert.equal(JSON.stringify(ring(p).map(e => [e.x, e.rx, e.ry])), size, 'one size for all');
    assert.ok(Math.abs(e.y + e.h / 2 - sum) < 1, `${id} shadow ${(e.y + e.h / 2 - sum).toFixed(1)} px from the tyres`);
    assert.ok(ring(p)[0].y + ring(p)[0].ry < 340 - 6, `${id} ring cut by the frame`);
  }
});
test('Every car stands on its four tyres during the whole turn, last view to first included', () => {
  const g = garage();
  for (const id of CARS) {
    const n = id === 'aero' ? 384 : 192; let before = null, longest = 0;
    for (let f = 0; f <= n; f++) {
      const p = g.show(id, 'garage', f), s = spots(p), car = p.log.findIndex(e => e.op === 'image');
      assert.equal(s.length, 4, `${id} view ${f}`); assert.equal(p.log.length - 1, car, 'the car is painted last, over its shadows');
      for (const q of s) assert.ok(q.x - q.rx > 0 && q.x + q.rx < 632 && q.y - q.ry > 0 && q.y + q.ry < 340, `${id} view ${f} spot cut`);
      if (before) s.forEach((q, i) => { longest = Math.max(longest, Math.hypot(q.x - before[i].x, q.y - before[i].y)); }); before = s;
    }
    assert.ok(longest < 9, `${id} spots jump ${longest.toFixed(1)} px`);
  }
});
test('The special liveries come from older models: no spots, and the soft shadow at the floor of their own sheets', () => {
  const g = garage({ livery: { complete: true, naturalWidth: 960, naturalHeight: 960 } });
  // Measured on the gold sheets drawn at 632x340: middle of the tyres in canvas pixels.
  const floor = { scatto: 220, tuono: 197, polvere: 207, lampo: 205, aero: 206, enduro: 209, brezza: 204, volt: 225, neon: 235, roccia: 223, martello: 224,
    turbovan: 223, titan: 243, hotflash: 233, metrocab: 235, interceptor: 237, retrosprint: 232, apex: 223, tempesta: 228, behemoth: 231 };
  for (const id of CARS) {
    const p = g.show(id), soft = p.log.find(e => e.op === 'rect' && e.fill?.kind === 'radial'); assert.deepEqual(backdrop(p), LIGHT);
    assert.equal(spots(p).length, 0, id); assert.ok(Math.abs(soft.y + soft.h / 2 - floor[id]) < 2, `${id} shadow at ${(soft.y + soft.h / 2).toFixed(0)}`);
  }
});
test('Nothing is left on the canvas state for whoever paints next', () => {
  const g = garage(); for (const id of ['scatto', 'polvere', 'aero']) assert.ok(g.show(id, 'garage', 5).balanced(), id);
});
for (const client of ['main', 'r22d']) test(`Waiting for a car (${client}): light frame and dark words in the garage, as before elsewhere`, () => {
  const g = garage({ ready: false }), code = read(`client/${client}/core/06-game-legacy/12-showroom-ui-and-camera.jsfrag`);
  const from = code.indexOf('function drawShowroom('), to = code.indexOf('\n}\n', from) + 2; assert.ok(from > 0 && to > from);
  Object.assign(g.box, { profiles: g.profiles, clock: 0, garageRotationOrigin: 0, assetCopy: () => ['CARICAMENTO', 'RIPROVA'] });
  vm.runInContext(code.slice(from, to) + ';this.wait=drawShowroom;', g.box);
  const at = (id, view) => { const p = sheetOfPaper(id); g.box.wait(p.canvas, 0, view); return { colours: p.log.filter(e => e.op === 'rect').map(e => e.fill?.stops?.map(s => s[1]) ?? e.fill), text: p.log.find(e => e.op === 'text'), p }; };
  const garageFrame = at('garageCanvas', 'garage'), menuFrame = at('menuCar', 'menu');
  assert.deepEqual(garageFrame.colours, [LIGHT], 'no shadow of a car that is not there yet'); assert.equal(garageFrame.text.text, 'CARICAMENTO');
  assert.equal(garageFrame.text.fill, '#2b1d52'); assert.ok(garageFrame.p.balanced());
  assert.deepEqual(menuFrame.colours, ['#24265f']); assert.equal(menuFrame.text.fill, '#fff1aa');
});
