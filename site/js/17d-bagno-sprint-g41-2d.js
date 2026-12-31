/* Tiny Track Rivals — Bagno Sprint a due piani: il disegno in 2D.
 * Serve in un caso solo: una gara 3D su questa mappa a cui il telefono toglie WebGL. La stessa gara prosegue in 2D, e il disegno di prima mostrerebbe
 * un'altra strada. Lo scarica la pagina insieme al palco; lo indossa e lo toglie `veste` in 70-regole-3d.js. Quello che si muove, e gli oggetti che fermano
 * in mezzo alla strada, li aggiunge `disegna2D` in 70f-bagno-3d.js. */
(() => {
const T = window.TTRBathG41.track, B = window.TTRBagno3D, TAU = Math.PI * 2, INCHIOSTRO = '#153553';
const { cos, sin } = Math;
let g;
const girata = (x, y, a, fatto) => { g.save(); g.translate(x, y); g.rotate(a); fatto(); g.restore(); };
const colora = (dentro, bordo, spesso = 5) => { if (dentro) { g.fillStyle = dentro; g.fill(); } if (bordo) { g.strokeStyle = bordo; g.lineWidth = spesso; g.stroke(); } };
const ovale = (x, y, rx, ry, ...c) => { g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, TAU); colora(...c); };
const riquadro = (x, y, l, h, r, ...c) => { g.beginPath(); g.roundRect(x, y, l, h, r); colora(...c); };
const chiusa = (P, ...c) => { g.beginPath(); P.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.closePath(); colora(...c); };
// Una striscia attorno a una linea: `lato(u, d)` dà il punto a distanza d dal mezzo, da 0 a 1.
const striscia = (n, lato, largo) => { const L = [], R = []; for (let i = 0; i <= n; i++) { L.push(lato(i / n, largo(i / n))); R.push(lato(i / n, -largo(i / n))); } return L.concat(R.reverse()); };
const accanto = (p, d) => { const q = T.point(p), a = T.tangent(p); return [q.x - sin(a) * d, q.y + cos(a) * d]; };
const suSchiuma = (t, d) => { const q = T.shortcutPoint(t), a = T.shortcutTangent(t); return [q.x - sin(a) * d, q.y + cos(a) * d]; };

function ripiano({ w }, M) {
  g.fillStyle = '#5fc9c4'; g.fillRect(0, 0, w, M.filo);
  for (let x = 40; x < w; x += 430) for (let y = -70; y < M.filo; y += 285) riquadro(x, y, 418, 273, 10, (x + y) % 3 ? '#66d0ca' : '#6fd6cf');
  g.fillStyle = '#2f8f98'; g.fillRect(0, 0, w, M.piano[1]);
  const [x, y, rx, ry] = M.catino;
  ovale(x + 10, y + 26, rx + 14, ry + 14, '#1c5f7333');
  ovale(x, y, rx, ry, '#ffffff', INCHIOSTRO, 6); ovale(x, y, rx - 62, ry - 52, '#dff1f5'); ovale(x, y + 8, rx - 92, ry - 78, '#49bfe0'); ovale(x - 90, y - 60, rx * .42, ry * .3, '#8fdcf0');
}
function vasca({ w, h }, M) {
  g.fillStyle = '#eef7f8'; g.fillRect(0, M.filo, w, h - M.filo);
  g.fillStyle = '#c3dde3'; g.fillRect(0, M.filo, w, 9);
  const [x, y, mx, my, r] = M.vasca;
  riquadro(x - mx - 46, y - my - 46, mx * 2 + 92, my * 2 + 92, r + 46, '#d3e9ee', INCHIOSTRO, 5); riquadro(x - mx, y - my, mx * 2, my * 2, r, '#b9e6e6');
  const { x: a, y: b, rx, ry } = T.pool;
  ovale(a, b, rx + 26, ry + 26, '#a4dbe2'); ovale(a, b, rx, ry, '#3fb4de', '#e9fbff', 7); ovale(a - 120, b - 70, rx * .4, ry * .28, '#7ad2ec'); ovale(T.drain.x, T.drain.y, 46, 46, '#dbe7ec', INCHIOSTRO, 5);
}
// La strada è lo stesso pavimento appena più chiaro; i due passaggi sono l'asciugamano, che scende nella vasca, e la pedana di bambù, che risale.
function strada(M) {
  const giro = striscia(420, accanto, T.halfAt);
  g.save(); g.beginPath(); g.rect(0, M.filo, T.world.w, T.world.h); g.clip(); chiusa(giro, '#d0eeed'); g.restore(); // nella vasca l'acqua resta accanto
  g.save(); g.beginPath(); g.rect(0, 0, T.world.w, M.filo); g.clip(); chiusa(giro, 'rgba(255,255,255,.34)'); g.restore();
  for (const nome in M.passaggi) {
    const q = M.passaggi[nome], y = u => q.da + (q.a - q.da) * u, telo = nome !== 'pedana';
    const lato = (u, d) => [B.centro(q, y(u)) + d, y(u)];
    chiusa(striscia(40, lato, () => q.mezza), telo ? '#ff8f7d' : '#e3b873', INCHIOSTRO, 6);
    if (telo) for (const u of [.12, .16, .84, .88]) chiusa([lato(u, -q.mezza + 6), lato(u, q.mezza - 6), lato(u + .018, q.mezza - 6), lato(u + .018, -q.mezza + 6)], '#fff3e6');
    else for (let u = .06; u < 1; u += .062) { g.beginPath(); g.moveTo(...lato(u, -q.mezza + 8)); g.lineTo(...lato(u, q.mezza - 8)); colora(null, '#a9773f', 7); }
  }
  chiusa(striscia(70, (t, d) => suSchiuma(.03 + t * .94, d), t => T.shortcutHalfAt(.03 + t * .94)), 'rgba(255,255,255,.72)');
  const q = T.point(0), a = T.tangent(0), n = 10, passo = T.laneHalf * 2 / n;
  girata(q.x, q.y, a, () => { for (let i = 0; i < n; i++) for (let j = 0; j < 2; j++) { g.fillStyle = (i + j) % 2 ? '#1d2a44' : '#ffffff'; g.fillRect(j * 24 - 24, i * passo - T.laneHalf, 24, passo); } });
}
function cose(M) {
  for (const o of T.puddles) girata(o.x, o.y, o.a, () => ovale(0, 0, o.rx, o.ry, '#8fdcf0cc'));
  const s = T.sponge; girata(s.x, s.y, s.a, () => riquadro(-s.rx, -s.ry, s.rx * 2, s.ry * 2, 22, '#ffd45a', INCHIOSTRO, 5));
  const c = T.swab; girata(c.x, c.y, c.a, () => { riquadro(-c.half, -5, c.half * 2, 10, 5, '#46a9dd', INCHIOSTRO, 3); for (const u of [-1, 1]) ovale(u * c.half, 0, 15, 10, '#ffffff', INCHIOSTRO, 3); });
  for (const [x, y, a, b] of M.pezzi) girata(x, y, Math.atan2(b, a), () => { ovale(0, -11, 10, 10, '#ffffffcc', '#5aa9c4', 2.5); ovale(3, 9, 7, 7, '#ffffffcc', '#5aa9c4', 2.5); });
  for (const [x, y, r] of M.oggetti) ovale(x, y, r * .9, r * .9, '#ffb3c7', INCHIOSTRO, 5);
  if (M.pila) ovale(M.pila[0], M.pila[1], M.pila[2], M.pila[2], '#d9f3f7', INCHIOSTRO, 5);
}
function render(c, sopra) {
  const M = window.TTRCordoli3D['bagno-sprint'], { w, h } = T.world;
  sopra.clearRect(0, 0, w, h); c.clearRect(0, 0, w, h);
  g = c; g.save(); g.lineCap = g.lineJoin = 'round';
  ripiano(T.world, M); vasca(T.world, M); strada(M); cose(M);
  g.restore();
}
// Due cerchi che si allargano sull'acqua: basta a dire che è acqua.
function waterMotion(c, t) {
  const { x, y, rx, ry } = T.pool;
  c.save(); c.lineWidth = 4;
  for (const i of [0, .5]) { const k = (t * .35 + i) % 1; c.strokeStyle = `rgba(255,255,255,${(.5 * (1 - k)).toFixed(2)})`; c.beginPath(); c.ellipse(x + 90, y - 40, rx * .5 * k, ry * .42 * k, 0, 0, TAU); c.stroke(); }
  c.restore();
}
const niente = () => {};
window.TTRBathG41Veste = Object.freeze({ TTRBathVisuals: Object.freeze({ render, waterMotion, drawBottle: niente, drawTowel: niente, ready: Promise.resolve(true) }) });
})();
