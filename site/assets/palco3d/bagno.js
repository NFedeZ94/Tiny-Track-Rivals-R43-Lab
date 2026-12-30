/* Tiny Track Rivals — Bagno Sprint in 3D, tutto in un file. Lo carica il palco (palco3d.js) quando si sceglie questo circuito, con le sue classi di three.js
 * (`T`) e gli attrezzi comuni (`A`, attrezzi.js). Qui c'è solo quello che si vede: la gara la decidono il gioco e `js/70f-bagno-3d.js`.
 * Sezioni: pista (dove sta ogni cosa, senza grafica: la usano anche le prove in Node), pezzi, arte (tele disegnate), perle, cordoli, phon, mosse (ciò che si
 * muove), mondo (ciò che sta fermo), scena (luci e colori), stato (che cosa legge dalla gara), circuito (quello che riceve il palco). */
(window.TTRScene3D ??= {})['bagno-sprint'] = (T, A) => {
'use strict';
const B = {};
B.pista = (() => {
const { clamp, lerp, smooth } = A.base;
const { campiona } = A.tracciato;
// Bagno Sprint in 3D sulla mappa finale R5-G4.1 del proprietario: dove sta ogni cosa. La gara la corre il gioco di sempre (pixel, 45 = 1 unità); qui solo
// forme e quote. Percorso, spazzolino, specchio d'acqua, schiuma, spugna, asciugamano, cotone e saponette sono letti da `17c-bagno-sprint-g41.js`.

// Quando soffia il phon, dov'è la saponetta e quanta acqua c'è lo dicono le regole di gara (`70f-bagno-3d.js`): qui si leggono e basta.
const REGOLE = globalThis.TTRBagno3D;
const { track: D } = globalThis.TTRBathG41, px = v => v / 45, q = o => ({ x: px(o.x), z: px(o.y) });
const LARGA = px(D.laneHalf); // mezza strada: lì stanno anche i cordoli
const T = campiona(D.anchors.map(([x, y]) => [px(x), px(y), LARGA])), { P, N } = T;
const MONDO = { x1: px(D.world.w), z1: px(D.world.h) };
// `aP(.43)` = punto al 43% del giro, come nei file del gioco. `lato` > 0 è a destra della marcia.
const aP = p => P[Math.round(p * N) % N];
const daStrada = (x, z) => { let d = 1e9; for (const p of P) d = Math.min(d, (p.x - x) ** 2 + (p.z - z) ** 2); return Math.sqrt(d); };
// Coordinate di un rettangolo girato: `u` lungo l'asse dal centro, `v` di traverso.
const locale = (o, x, z) => { const c = Math.cos(o.a || 0), s = Math.sin(o.a || 0), X = x - o.x, Z = z - o.z; return {
  u: X * c + Z * s, v: -X * s + Z * c }; };
const fuoriDa = (o, u, v) => { const c = Math.cos(o.a || 0), s = Math.sin(o.a || 0); return { x: o.x + u * c - v * s, z: o.z + u * s + v * c }; };

// --- il ripiano piastrellato. Dietro c'è la parete con lo specchio, davanti finisce e sotto c'è il pavimento.
const PIANO = { x0: -8, x1: 88, z0: .5, z1: 53 }, PARETE = PIANO.z0, SUOLO = -15, LATO = px(300); // LATO = una piastrella

// --- il lavabo: un'ellisse con il labbro rialzato, che si può scavalcare, e una conca dolce che scende verso l'acqua. Le quote sono in unità, 0 = piastrelle.
const LAVABO = { x: px(1840), z: px(1545), rx: px(1180), rz: px(805) }, LABBRO = .42, DENTRO = .925;
// La riva che si vede sta 14 pixel più in fuori di quella della mappa: si affonda quando l'acqua arriva sotto il centro dell'auto, non appena la si sfiora.
const ACQUA = { ...q(D.pool), r: px(D.pool.rx + 14) }, SCARICO = q(D.drain), RIVA = -1.5, FONDO = -2.8, LIVELLO = -1.54;
// L'acqua sale: con `k` = quanta ce n'è (1 = tutta) il livello, e il cerchio che si vede, che si stringe attorno allo scarico.
const livello = k => lerp(FONDO, RIVA, k ** 1.7) - .04;
const specchio = k => ({ x: lerp(SCARICO.x, ACQUA.x, k), z: lerp(SCARICO.z, ACQUA.z, k), r: ACQUA.r * k });
const raggio = (x, z) => Math.hypot((x - LAVABO.x) / LAVABO.rx, (z - LAVABO.z) / LAVABO.rz); // 1 = il bordo di fuori
// Quanto è lontano dal centro dell'acqua il ciglio interno del labbro, nella direzione (c, s).
const ciglio = (c, s) => { const a = LAVABO.rx * DENTRO, b = LAVABO.rz * DENTRO, e = LAVABO.z - ACQUA.z, A = (c / a) ** 2 + (s / b) ** 2, B = s * e / b ** 2;
  return (B + Math.sqrt(B * B - A * ((e / b) ** 2 - 1))) / A; };
// La parete è larga dove la strada entra ed esce, dolce sotto il rubinetto, ripida davanti: lì guarda dall'altra parte e nasconderebbe la strada.
const larga = s => s < 0 ? lerp(.66, .95, smooth(-s)) : lerp(.66, .085, smooth(s * 1.5));
const CONO = .3;
function conca(x, z) {
 const ro = raggio(x, z); if (ro >= 1) return 0;
 if (ro > DENTRO) return LABBRO * smooth((1 - ro) / .055);
 const X = x - ACQUA.x, Z = z - ACQUA.z, d = Math.hypot(X, Z);
 if (d <= ACQUA.r) { // sott'acqua: scende verso lo scarico, che non sta al centro
  const u0 = x - SCARICO.x, v0 = z - SCARICO.z, l = Math.hypot(u0, v0); if (l < 1e-6) return FONDO; const c = u0 / l, s = v0 / l,
    e = SCARICO.z - ACQUA.z, m = -s * e + Math.sqrt(ACQUA.r ** 2 - (c * e) ** 2); return lerp(FONDO, RIVA, Math.min(1, l / m) ** 1.7);
 }
 const c = X / d, s = Z / d, t = clamp((d - ACQUA.r) / (ciglio(c, s) - ACQUA.r), 0, 1), w = larga(s);
 return RIVA + (LABBRO - RIVA) * (CONO * t + (1 - CONO) * smooth((t - 1 + w) / w));
}
const inAcqua = (x, z, m = 0) => Math.hypot(x - ACQUA.x, z - ACQUA.z) < ACQUA.r + m;

// --- lo spazzolino: due rampe a ventaglio e il manico in mezzo. `u` va da 0 a 1 lungo il passaggio della mappa, `v` è la distanza dall'asse.
// La prima rampa comincia un poco prima (u < 0) e ha due guide che si stringono: chi arriva largo ci striscia contro e viene accompagnato sul manico.
const br = D.brush;
const SPAZZOLA = { ...q(br.P), a: Math.atan2(br.Q.y - br.P.y, br.Q.x - br.P.x), lungo: px(br.length), alto: 1.2, entra: -.045, stretta: .116, da: D.brushStart,
  fino: D.brushEnd, guida: .26 };
const lungoSpazzola = (x, z) => { const { u, v } = locale(SPAZZOLA, x, z); return { u: u / SPAZZOLA.lungo, v }; };
const dolce = t => { t = clamp(t, 0, 1); const e = .14; return t < e ? t * t / (2 * e * (1 - e)) : t > 1 - e ? 1 - (1 - t) ** 2 / (2 * e * (1 - e)) : (t -
  e / 2) / (1 - e); };
const altaSpazzola = u => u <= SPAZZOLA.entra || u >= 1 ? 0 : SPAZZOLA.alto * dolce((u - SPAZZOLA.entra) / (SPAZZOLA.da - SPAZZOLA.entra)) *
  dolce((1 - u) / (1 - SPAZZOLA.fino));
const mezzaSpazzola = u => { if (u >= SPAZZOLA.stretta) return px(D.brushRampHalf(u)) + .04; const t = clamp((u - SPAZZOLA.entra) / (SPAZZOLA.stretta -
  SPAZZOLA.entra), 0, 1); return lerp(LARGA, px(D.brushRampHalf(SPAZZOLA.stretta)) + .04, .55 * t + .45 * smooth(t)); };
const suSpazzola = (u, v, m = 0) => u > SPAZZOLA.entra && u < 1 && Math.abs(v) <= mezzaSpazzola(u) + m;
const SETOLE = { da: .765, fino: .868, alte: .09 }; // il tratto della testina con le setole, che si calpesta

// --- la scorciatoia: un ponte di schiuma sull'acqua. `t` va da 0 a 1 dall'imbocco all'uscita.
const TAGLIO = { lungo: px(D.shortcutLength), mezza: t => px(D.shortcutHalfAt(t)) };
const suTaglio = t => { const o = D.shortcutPoint(t), a = D.shortcutTangent(t); return { ...q(o), a, nx: -Math.sin(a), nz: Math.cos(a) }; };
const vicinoTaglio = (x, z) => { const o = D.shortcutNearest({ x: x * 45, y: z * 45 }); return { t: o.t, d: px(o.distance) }; };
// Dove la schiuma si vede: comincia e finisce sul bordo della strada. I due capi poggiano sulla ceramica, il resto galleggia.
const CAPI = (() => { const libero = t => { const o = suTaglio(t); return daStrada(o.x, o.z) > LARGA - .15; }; let a = 0, b = 1;
  while (!libero(a)) a += .002; while (!libero(b)) b -= .002; return [a, b]; })();
const quotaSchiuma = t => { const o = suTaglio(t), g = conca(o.x, o.z), d = ACQUA.r - Math.hypot(o.x - ACQUA.x, o.z - ACQUA.z);
  return lerp(g + .09, LIVELLO + .36, smooth((d + .4) / 1.5)); };
const SCHIUMA_Y = Array.from({ length: 129 }, (_, i) => quotaSchiuma(i / 128)); // la stessa quota, letta in fretta
const altaSchiuma = t => { const f = clamp(t, 0, 1) * 128, i = Math.min(127, Math.floor(f)); return lerp(SCHIUMA_Y[i], SCHIUMA_Y[i + 1], f - i); };

// Quota della schiuma sotto un punto, o null se lì non ce n'è. `tutta` = il ponte è finito; altrimenti ci sono solo i due capi sulla ceramica.
const LINEA = Array.from({ length: 129 }, (_, i) => suTaglio(i / 128));
function suSchiuma(x, z, tutta) {
 if (x < 30 || x > 54 || z < 25 || z > 36) return null; let i = 0, m = 1e9; const prova = k => { const o = LINEA[k], d = (o.x - x) ** 2 + (o.z - z) ** 2; if (
   d < m) { m = d; i = k; } };
 for (let k = 8; k <= 120; k += 8) prova(k); for (let k = i - 7, f = i + 7; k <= f; k++) prova(clamp(k, 0, 128)); const o = LINEA[i], t = (i + ((x - o.x) *
   Math.cos(o.a) + (z - o.z) * Math.sin(o.a)) / (TAGLIO.lungo / 128)) / 128;
 const v = Math.abs((x - o.x) * o.nx + (z - o.z) * o.nz); if (t < CAPI[0] || t > CAPI[1] || v > TAGLIO.mezza(t) + .05 || !tutta && t > RIVE[0] && t < RIVE[
   1]) return null; return altaSchiuma(t);
}

// --- cose stese sulla strada, che si calpestano
const steso = (o, k = {}) => ({ ...q(o), a: o.a, l: px(o.rx) * 2, w: px(o.ry) * 2, ...k });
/* La spugna da bagno: due lobi e una vita, come un otto schiacciato, con i bordi tondi. `u` lungo l'asse, `v` di traverso, dal centro. */
const SPUGNA = steso(D.sponge, { h: .38, vita: .2 }); // più alta di così, una ruota che ci sale col muso la prenderebbe per un muro
const mezzaSpugna = u => { const t = Math.abs(u) / (SPUGNA.l / 2); return t >= 1 ? 0 : SPUGNA.w / 2 * Math.sqrt(1 - t ** 3.4) * (1 - SPUGNA.vita *
  Math.exp(-((t / .36) ** 2))); };
// Quanto è alta lì, con `sale` = quanto prima del bordo comincia a sentirla una ruota.
function altaSpugna(u, v, sale = 0) {
 const m = Math.min(mezzaSpugna(u) - Math.abs(v), SPUGNA.l / 2 - Math.abs(u)) + sale; if (m <= 0) return 0;
 const k = Math.min(1, m / (.5 + sale)); return SPUGNA.h * Math.sqrt(1 - (1 - k) ** 2) * (1 - .1 * Math.exp(-((u / 1.1) ** 2)));
}
const COTONE = D.cotton.map(o => steso(o, { h: .2 })), POZZA = steso(D.puddles[0]);
const FIOC = { ...q(D.swab), a: D.swab.a, l: px(D.swab.half) * 2, r: .13, testa: .27, lunga: 1.25 };
const FIOC2 = { x: 19.7, z: 14.75, a: -.09, l: 5.7, r: .13, testa: .27, lunga: 1.25 }; // quello fuori strada
// L'asciugamano è steso sul labbro del lavabo: sale fino al bordo arrotolato, da cui si salta, e finisce sulle piastrelle.
const TELO = { ...steso(D.towel), lancio: px(D.towel.rx) * .56, cima: .98, orlo: .13 };
function altoTelo(u, v) { // quota del tessuto; `u` lungo la marcia dal centro
 const o = fuoriDa(TELO, u, v), g = conca(o.x, o.z); if (u > TELO.lancio) return g + TELO.orlo;
 const k = (u + TELO.l / 2) / (TELO.lancio + TELO.l / 2); return Math.max(g + TELO.orlo, lerp(g + .05, TELO.cima, smooth(k * .5) * 2));
}
// Una cosa morbida: la ruota comincia a salire un poco prima del bordo (`sale`), così sul bordo è già in cima e non ci entra dentro.
const cuscino = (o, x, z, sale) => { const { u, v } = locale(o, x, z), m = Math.min(o.l / 2 - Math.abs(u), o.w / 2 - Math.abs(v)); return m > -sale ?
  o.h * smooth((m + sale) / sale) : 0; };
const bastoncino = (o, x, z) => { const { u, v } = locale(o, x, z), k = o.l / 2 - Math.abs(u); if (k < 0 || Math.abs(v) > .5) return 0;
  const r = k < o.lunga ? o.testa : o.r; return 2 * r * smooth((r + .3 - Math.abs(v)) / .3); };

// Altezza di ciò che si vede sotto un punto. La schiuma non conta: che ci sia lo sa la gara.
function terreno(x, z) {
 const g = conca(x, z);
 if (z < 21 && x > 42) { const { u, v } = lungoSpazzola(x, z); if (suSpazzola(u, v)) return altaSpazzola(u) +
   (u > SETOLE.da && u < SETOLE.fino && Math.abs(v) < .8 ? SETOLE.alte : 0); }
 if (x < 21 && z > 26) { const { u, v } = locale(TELO, x, z); if (Math.abs(v) <= TELO.w / 2 && Math.abs(u) <= TELO.l / 2) return altoTelo(u, v); }
 if (x < 30 && z > 30) { const { u, v } = locale(SPUGNA, x, z); return g + altaSpugna(u, v, .3); }
 if (x > 60) for (const o of COTONE) { const h = cuscino(o, x, z, .35); if (h) return g + h; }
 return z < 16 && x < 28 ? g + Math.max(bastoncino(FIOC, x, z), bastoncino(FIOC2, x, z)) : g;
}
for (const p of P) p.h = terreno(p.x, p.z);

// --- cose che fermano. h = quanto sono alte
const SAPONI = D.soaps.map(o => ({ ...q(o), r: px(o.r), h: .78 }));
const FLACONI = D.bottles.map(o => ({ ...q(o), r: px(o.r), tipo: o.variant }));
const RUBINETTO = { x: LAVABO.x, z: 14.5, r: 1.35, h: 3.3, bocca: { x: LAVABO.x, y: 1.75, z: 19.35 } };
const MANOPOLE = [-1, 1].map(s => ({ x: RUBINETTO.x + s * 3.35, z: RUBINETTO.z - .25, r: .95, caldo: s < 0 }));
// Fuori dalla strada, spostati quel tanto che basta perché non tocchino il lavabo.
const PETTINE = { x: 11.6, z: 47.2, a: -.31, l: 14, w: 3.6 }, DENTIFRICIO = { x: 67, z: 47.6, a: .06, l: 11, w: 4 };
const PIANTA = { x: 74.3, z: 9.6, r: 2.7 }, VASO = { x: 62.6, z: 19.4, r: 1.2, h: 3.1, a: 1.92 };
// La papera: all'inizio sbarra l'imbocco della schiuma, di traverso, appoggiata alla riva; poi la corrente la porta a galleggiare dietro il ponte.
const PAPERA = { lunga: 5.2, larga: 3.4, chiude: { x: px(2169), z: px(1288), a: 1.71 }, riposa: { x: 38.1, z: 24.3, a: .12 } };
// Ciò che ferma le auto finché la papera è lì: tre cerchi in fila, larghi come lei.
const SBARRA = [-1.5, 0, 1.5].map(u => ({ ...fuoriDa(PAPERA.chiude, u, 0), r: u ? 1.35 : 1.7 }));
// Dove la schiuma tocca la ceramica c'è dall'inizio; in mezzo, fra questi due punti, all'inizio c'è solo acqua.
const RIVE = (() => { const asciutto = t => { const o = suTaglio(t); return !inAcqua(o.x, o.z, .11); }; let a = .05, b = .95;
  while (asciutto(a)) a += .001; while (asciutto(b)) b -= .001; return [a, b]; })();
// La scorciatoia che si apre: secondi. La papera che parte e arriva, la schiuma che comincia a salire; a `durata` il passaggio è aperto (gli stessi tempi in
// `70f-bagno-3d.js`) e a `finito` il ponte ha raggiunto l'altra riva: corre più svelto di qualunque auto.
const APRE = { parte: .2, arriva: 1.5, sale: .45, durata: 1.2, finito: 1.8 };

// Il phon coricato accanto al rettilineo di sinistra. L'origine è la bocca, a terra: soffia nella direzione `a`, il corpo va indietro di `lungo`, il manico viene verso
// chi guarda. `alza` = quota dell'asse dietro, dove il corpo è più grosso; davanti è più basso, così l'aria corre rasoterra.
const PHON = { x: px(REGOLE.PHON.x), z: px(REGOLE.PHON.y), a: REGOLE.PHON.a, lungo: 6, r: 1.42, manico: { da: -3.5, a: [-4.5, 5.7], r: .66 } };
const SAPONETTA = { x: px(REGOLE.SAPONETTA.x), z: px(REGOLE.SAPONETTA.y), a: REGOLE.SAPONETTA.verso, r: px(REGOLE.SAPONETTA.r), l: 2.2, w: 1.72, h: .8 };

// Gli oggetti della scena che fermano un'auto, in cerchi [x, z, raggio]. Le saponette le ha già il gioco.
const fila = (o, r, l = o.l) => { const L = l - 2 * r, n = Math.max(1, Math.ceil(L / r)); return Array.from({ length: n + 1 }, (_, i) => ({ ...fuoriDa(o, (
  i / n - .5) * L, 0), r })); };
const LUMI = [10.6, 13.4, 16.2].map(x => ({ x, z: 3.05, r: .74 }));
const OGGETTI = [...FLACONI.map((o, i) => ({ x: o.x, z: o.z, r: [2.24, 1.99, 1.3][i] })), { ...RUBINETTO }, ...MANOPOLE, ...LUMI, { ...PIANTA, r: PIANTA.r *
  1.05 }, ...fila(PETTINE, 1.8), ...fila(DENTIFRICIO, 1.9),
  ...fila({ ...fuoriDa(PHON, -PHON.lungo / 2, 0), a: PHON.a, l: PHON.lungo }, PHON.r - .08), ...[.34, .62, .9].map(k => ({ ...fuoriDa(PHON, lerp(PHON.manico.da,
    PHON.manico.a[0], k), PHON.manico.a[1] * k), r: PHON.manico.r + .1 }))]
  .map(({ x, z, r }) => ({ x, z, r }));
// Il barattolo rovesciato: dove resta coricato.
const CORICATO = { x: VASO.x + Math.cos(VASO.a) * (VASO.r + VASO.h / 2), z: VASO.z + Math.sin(VASO.a) * (VASO.r + VASO.h / 2), r: 1.55 };
const p0 = aP(0); const PARTENZA = { x: p0.x, z: p0.z, a: p0.a };
return { REGOLE, LARGA, T, P, N, MONDO, aP, daStrada, locale, fuoriDa, PIANO, PARETE, SUOLO, LATO, LAVABO, LABBRO, DENTRO, ACQUA, SCARICO, RIVA, FONDO,
  LIVELLO, livello, specchio, raggio, conca, inAcqua, SPAZZOLA, lungoSpazzola, altaSpazzola, mezzaSpazzola, suSpazzola, SETOLE, TAGLIO, suTaglio,
    vicinoTaglio, CAPI, quotaSchiuma, altaSchiuma, suSchiuma, SPUGNA, mezzaSpugna, altaSpugna, COTONE, POZZA, FIOC, FIOC2, TELO, altoTelo, terreno, SAPONI,
      FLACONI, RUBINETTO, MANOPOLE, PETTINE, DENTIFRICIO, PIANTA, VASO, PAPERA, SBARRA, RIVE, APRE, PHON, SAPONETTA, LUMI, OGGETTI, CORICATO, PARTENZA, D,
        lerp };
})();

B.pezzi = (() => {
const { Fab, col, mat } = A.fab;
const { clamp } = A.base;
const { TAU, palla, tondo, rientra } = A.forme;
const { conca, fuoriDa } = B.pista;
// Pezzi del bagno usati in più punti: colori, bolle di sapone, la papera, i cotton fioc, le perle, il barattolo.
const CROMO = col('#dfe9f0'), BIANCO = col('#fdffff'), ACCIAIO = col('#9fb4c4'), BLU = col('#153553'), COTONE_C = col('#fffdf8');
const su = (m, ...q) => m ? m.clone().multiply(mat(...q)) : mat(...q), bianco = k => [k, k, k];
const scala = (c, k) => c.map(v => v * k);

// Le bolle: solo un orlo azzurro, un filo iridescente e un riflesso di finestra. Trasparenti, quindi si disegnano dopo il resto e non fanno ombra.
function materialeBolle({ orlo = '#0f5a82', dentro = '#9fe6f8', velo = .74, pieno = .98 } = {}) {
 return new T.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { orlo: { value: new T.Color(orlo) }, dentro: { value: new T.Color(dentro) },
  k: { value: new T.Vector2(velo, pieno) } },
  vertexShader: `varying vec3 vn,vv;varying vec3 vt;void main(){vec4 p=vec4(position,1.);vec3 n=normal;vt=vec3(1.);
#ifdef USE_INSTANCING
p=instanceMatrix*p;n=mat3(instanceMatrix)*n;
#endif
#ifdef USE_INSTANCING_COLOR
vt=instanceColor;
#endif
vec4 q=viewMatrix*modelMatrix*p;vn=normalize(mat3(viewMatrix)*mat3(modelMatrix)*n);vv=normalize(-q.xyz);gl_Position=projectionMatrix*q;}`,
  fragmentShader: `uniform vec3 orlo,dentro;uniform vec2 k;varying vec3 vn,vv,vt;void main(){vec3 n=normalize(vn),v=normalize(vv);float f=1.-abs(dot(n,v));
vec3 i=.5+.5*cos(vec3(0.,2.1,4.2)+f*9.+n.x*2.);vec3 c=mix(dentro*vt,mix(vec3(1.05),i,.3),smoothstep(.38,.66,f));c=mix(c,orlo,smoothstep(.56,.74,f));
float a=mix(k.x,k.y,smoothstep(.3,.72,f));vec3 r=reflect(-v,n);
float l=smoothstep(.84,.9,dot(r,normalize(vec3(-.45,.72,.5))))+.6*smoothstep(.92,.96,dot(r,normalize(vec3(.5,-.35,.75))));
c=mix(c,vec3(1.7),min(1.,l));a=max(a,min(1.,l)*.95);gl_FragColor=vec4(c,a);}` });
}
// Una bolla appoggiata è una cupola. `L` = [x, z, raggio].
const cupole = L => { const f = new Fab; for (const [x, z, r] of L) f.da(mat(x, 0, z), new T.SphereGeometry(r, 10, 4, 0, TAU, 0, Math.PI / 2).scale(1, .82, 1),
  [1, 1, 1]); return f.geo(); };
const FORME = {
 bolla: () => cupole([[0, 0, .3], [.34, .1, .12]]), bolle: () => cupole([[-.14, 0, .27], [.23, .06, .2], [.05, .29, .1]]),
 grappolo: () => cupole([[-.18, -.05, .23], [.18, -.1, .21], [.02, .21, .18], [.36, .13, .09]]),
 perla: () => { const f = new Fab; f.da(mat(0, .17, 0), palla(.2, .17, .2, 10, 7), [1, 1, 1], { ao: .62, su: 1.12 }); return f.geo(); },
};

// Cotton fioc lungo x, coricato: `m` sta a terra. Lo stelo è arancio, le teste hanno il cotone avvolto.
function fioc(F, m, { l, r, testa, lunga }, tinta = col('#ff7a5c')) {
 F.da(su(m, 0, r + .05, 0), new T.CylinderGeometry(r, r, l - lunga, 12).rotateZ(Math.PI / 2), (x, y) => scala(tinta, .75 + .4 * (y / r * .5 + .5)));
 for (const s of [-1, 1]) { const g = palla(lunga / 2, testa, testa, 22, 14), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), a = Math.atan2(p.getZ(i), p.getY(i)), k = 1 + .05 * Math.sin(x * 9 + a * 3) + (x * s < 0 ?
    -.12 : .06);
    p.setY(i, p.getY(i) * k); p.setZ(i, p.getZ(i) * k); } g.computeVertexNormals();
  F.da(su(m, s * (l / 2 - lunga / 2), testa, 0), g, COTONE_C, { ao: .74, su: 1.05 }); }
}

// La papera di gomma: becco verso +x, galleggia con la linea dell'acqua a y = 0. `L` = lunghezza.
function papera(L = 5.2) {
 const f = new Fab, k = L / 5.2, m = mat(0, 0, 0, 0, 0, 0, k), G = col('#ffc21c'), GS = col('#f79a0e'), A = col('#ff5f1c'), N = col('#14243a');
 // corpo: un uovo con la coda che si alza e il petto pieno
 const c = palla(2.35, 1.55, 1.72, 36, 24), p = c.attributes.position;
 for (let i = 0; i < p.count; i++) { let x = p.getX(i), y = p.getY(i), z = p.getZ(i); const t = clamp((-x - .7) / 1.65, 0, 1); y += t * t * 1.25; z *= 1 -
   .5 * t * t;
  x -= t * t * .22; if (y < -.55) y = -.55 - (-.55 - y) * .35; p.setXYZ(i, x, y, z); } c.computeVertexNormals();
 f.da(su(m, 0, .62, 0), c, (x, y) => y < -.25 ? GS : G, { ao: .72, su: 1.08 });
 for (const s of [-1, 1]) { // ali con tre piume
  const a = palla(1.05, .62, .26, 20, 12), q = a.attributes.position; for (let i = 0; i < q.count; i++) { const x = q.getX(i), t = clamp(-x / 1.05, 0, 1);
   q.setY(i, q.getY(i) + t * t * .55); q.setZ(i, q.getZ(i) * (1 + .18 * Math.sin(x * 7))); } a.computeVertexNormals();
  f.da(su(m, -.28, .92, s * 1.55, s * -.1, s * .2), a, G, { ao: .7, su: 1.12 }); }
 // testa, ciuffo, guance
 const H = su(m, 1.12, 2.72, 0); f.da(H, palla(1.28, 1.22, 1.2, 30, 20), G, { ao: .78, su: 1.08 });
 for (const [x, y, z, a, r] of [[-.12, 1.2, 0, .3, .34], [.12, 1.24, .12, -.2, .26], [-.34, 1.1, -.14, .8, .26]]) f.da(su(H, x, y, z, 0, 0, a), palla(r * .55,
   r, r * .5,
   12, 9), G, { ao: .85 });
 // becco: due labbri che si aprono, un poco all'insù
 const becco = (y, h, l, c1) => { const b = palla(l, h, .66, 20, 12), q = b.attributes.position; for (let i = 0; i < q.count; i++) { const x = q.getX(i),
   t = clamp(x / l, 0, 1); q.setY(i, q.getY(i) * (1 - .45 * t) + t * t * .22); q.setZ(i, q.getZ(i) * (1 + .16 * Math.sin(t * Math.PI)));
     } b.computeVertexNormals();
  f.da(su(H, 1.2, y, 0), b, c1, { ao: .75, su: 1.1 }); }; becco(-.02, .2, .86, A); becco(-.3, .16, .68, scala(A, .8));
 // occhi grandi con due riflessi
 for (const s of [-1, 1]) { const O = su(H, .78, .3, s * .82, s * -.72); f.da(O, palla(.2, .31, .25, 14, 10), N); f.da(su(O, .15, .12, s * -.02), palla(.07,
   .1, .09, 8, 6),
   bianco(1.6)); f.da(su(O, .16, -.12, s * .08), palla(.04, .05, .04, 6, 5), bianco(1.2)); f.da(su(H, .7, -.22, s * 1.0, s * -.8), palla(.06, .13, .2, 8, 6),
     col('#ff9d4a')); }
 return f.geo();
}

// Una perla da bagno: una pallina lucida, uguale per tutte. Il colore lo mette chi la posa.
const perla = r => palla(r, r, r, 12, 8);

// Barattolo di vetro, coricabile: base in y = 0, asse y. Restituisce { vetro, metallo }: due forme, perché il vetro è trasparente.
function barattolo({ r, h }) {
 const v = new Fab, k = new Fab, V = col('#d9fbff'), P = [[0, .06], [r - .12, .06], [r, .2], [r, h * .74], [r * .86, h * .86], [r * .8, h * .9], [r * .8, h]];
 v.tornio(null, P, 36, V, { ao: .9, su: 1.05 }); v.da(mat(0, h, 0), new T.TorusGeometry(r * .8, .07, 8, 36).rotateX(Math.PI / 2), scala(V, 1.15));
 v.da(mat(0, .12, 0), new T.TorusGeometry(r - .1, .09, 8, 36).rotateX(Math.PI / 2), scala(V, .8));
 k.da(mat(0, h * .84, 0), new T.TorusGeometry(r * .87, .055, 7, 36).rotateX(Math.PI / 2), CROMO); return { vetro: v.geo(), metallo: k.geo() };
}
const tappo = ({ r }) => { const f = new Fab, S = col('#d9a066'); f.tornio(null, [[0, -.3], [r * .7, -.3], [r * .78, 0], [r * .86, .04], [r * .86, .3], [r *
  .78, .38],
  [0, .38]], 30, (x, y, z) => scala(S, .86 + .2 * Math.abs(Math.sin(x * 9 + z * 7 + y * 5))), { ao: .7 }); return f.geo(); };
// Superficie fra profili successivi: `S[i]` = lista di punti [x, y, z] chiusa o aperta; `c(i, j)` = colore del punto. Guarda sempre verso fuori.
function pelle(F, m, S, c, chiusa = true) {
 const n = S[0].length, k = chiusa ? n : n - 1, I = S.map(s => s.reduce((q, p) => q.map((v, i) => v + p[i] / n), [0, 0, 0])); let verso = 0;
 for (let i = 1; i < S.length; i += 3) for (let j = 0; j < k; j++) { const A = S[i - 1][j], B = S[i][j], C = S[i][(j + 1) % n], u = B.map((v, q) => v - A[q]),
   w = C.map((v, q) => v - A[q]),
   N = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]]; verso += N.reduce((s, v, q) => s + v * (A[q] - I[i][q]), 0); }
 const V = S.map(s => s.map(p => F.v3(m, p))), T3 = (a, b, d, ca, cb, cd) => verso > 0 ? F.tri(a, b, d, ca, cb, cd) : F.tri(a, d, b, ca, cd, cb);
 for (let i = 1; i < S.length; i++) for (let j = 0; j < k; j++) { const q = (j + 1) % n; T3(V[i - 1][j], V[i][j], V[i][q], c(i - 1, j), c(i, j), c(i, q));
   T3(V[i - 1][j], V[i][q], V[i - 1][q], c(i - 1, j), c(i, q), c(i - 1, q)); }
}
// Un cuscino steso che segue la forma di ciò che c'è sotto: la cima è la stessa quota di `terreno`. `strati` = [frazione dell'altezza, colore] dal basso.
function adagia(F, o, h, strati, { r = .5, n = 22, uv = null, bozza = null } = {}) {
 const giro = rientra(tondo(o.l, o.w, r).getPoints(7).slice(0, -1).map(q => [q.x, q.y]), 0), P = (q, y) => { const e = fuoriDa(o, q[0], q[1]); return [e.x,
   conca(e.x, e.z) + y, e.z]; };
 let giu = giro; strati.forEach(([k0, k1, c], i) => { const su1 = rientra(giro, i === strati.length - 1 ? .1 : 0), A = giu.map(q => P(q, h * k0 + .01)), B =
   su1.map(q => P(q, h * k1));
   A.forEach((a, j) => { const e = (j + 1) % A.length; F.quad(A[e], a, B[j], B[e], scala(c, .72), c); }); giu = su1; });
 // la cima: una griglia piegata sul fondo
 const nu = n, nv = Math.max(6, Math.round(n * o.w / o.l)), cima = rientra(giro, .1), c = strati.at(-1)[2], dentro = (u, v) => { const a = o.l / 2 - .1, b =
   o.w / 2 - .1, q = Math.max(.05, r - .1);
   const du = Math.abs(u) - (a - q), dv = Math.abs(v) - (b - q); if (du > 0 && dv > 0) { const d = Math.hypot(du, dv); if (d > q) { u -= Math.sign(u) * du * (
     1 - q / d); v -= Math.sign(v) * dv *
     (1 - q / d); } } return [u, v]; }; void cima;
 const V = (i, j) => { const [u, v] = dentro((i / nu - .5) * (o.l - .2), (j / nv - .5) * (o.w - .2)); return [P([u, v], h + (bozza ? bozza(u, v) : 0)), [
   u / o.l + .5, v / o.w + .5]]; };
 for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) { const [A, a] = V(i, j), [B, b] = V(i + 1, j), [C, d] = V(i + 1, j + 1), [D, e] = V(i, j + 1), k =
   uv ? [1, 1, 1] : c;
   F.tri(A, D, C, k); F.tri(A, C, B, k); if (uv) { const L = F.uv.length; [a, e, d, a, d, b].forEach((q, m) => { F.uv[L - 12 + m * 2] = q[0]; F.uv[L - 11 +
     m * 2] = 1 - q[1]; }); } }
}
// Dischetti di cotone trapuntati. Quello di mezzo scivola via quando lo si urta: sta in `mosse.js`.
function dischetto(F, o) { const C = col('#ffffff'); adagia(F, o, o.h, [[0, .5, scala(C, .8)], [.5, .96, C]], { r: .55, n: 14, bozza: (u, v) => { const a =
  Math.min(Math.abs(u), Math.abs(v)),
  k = Math.min(Math.abs(u - v), Math.abs(u + v)) * .7; return -.07 * Math.exp(-((a / .07) ** 2)) - .05 * Math.exp(-((k / .07) ** 2)) + .02; } }); }
return { CROMO, BIANCO, ACCIAIO, BLU, COTONE_C, su, bianco, scala, materialeBolle, FORME, fioc, papera, perla, barattolo, tappo, pelle, adagia, dischetto };
})();

B.arte = (() => {
const { tela, caso } = A.fab;
const { TAU } = A.forme;
const { lerp } = A.base;
const { PIANO, P, N, LARGA, LAVABO, ACQUA, CAPI, suTaglio, TAGLIO, D, SPUGNA, SAPONETTA, mezzaSpugna, fuoriDa, specchio, REGOLE } = B.pista;
// Tele disegnate a mano per il bagno. Nessuna scritta: solo emblemi, trame e riflessi.
const cerchio = (x, X, Y, r, f, a = 0, b = TAU) => { x.beginPath(); x.arc(X, Y, r, a, b); if (f) { x.fillStyle = f; x.fill(); } };

// Schiuma fitta: bolle di tutte le misure, ognuna con l'orlo azzurro e due riflessi. Si ripete senza giunte.
const schiuma = () => tela(512, 512, (x, w) => {
 x.fillStyle = '#e4fbff'; x.fillRect(0, 0, w, w); x.lineCap = 'round'; const L = [];
 for (const [n, a, b] of [[60, 30, 46], [170, 16, 28], [520, 6, 14]]) for (let i = 0; i < n; i++) L.push([caso() * w, caso() * w, a + caso() * (b - a)]);
 for (const [X0, Y0, r] of L) for (const dx of [-w, 0, w]) for (const dy of [-w, 0, w]) {
  const X = X0 + dx, Y = Y0 + dy; if (X < -r - 4 || X > w + r + 4 || Y < -r - 4 || Y > w + r + 4) continue;
  const g = x.createRadialGradient(X - r * .3, Y - r * .35, r * .1, X, Y, r); g.addColorStop(0, '#ffffff'); g.addColorStop(.62, '#f3fdff');
  g.addColorStop(.9, '#c3ecf8'); g.addColorStop(1, '#8fd0e6'); cerchio(x, X, Y, r, g); x.strokeStyle = 'rgba(70,160,196,.55)'; x.lineWidth = Math.max(1, r *
    .06);
  x.stroke(); x.strokeStyle = '#ffffff'; x.lineWidth = Math.max(1, r * .13); x.beginPath(); x.arc(X, Y, r * .7, 3.5, 4.8); x.stroke();
  x.lineWidth = Math.max(1, r * .08); x.beginPath(); x.arc(X, Y, r * .72, .4, 1.5); x.stroke(); cerchio(x, X - r * .28, Y - r * .4, r * .14, '#ffffff'); }
}, { rep: true });

// Etichette senza parole: uno spicchio d'arancia, una goccia, due foglie. Il disegno sta al centro di una fascia bianca.
const etichetta = tipo => tela(512, 256, (x, w, h) => { x.scale(.5, .5); w *= 2; h *= 2;
 x.fillStyle = '#fbfdff'; x.fillRect(0, 0, w, h); const X = w / 2, Y = h / 2;
 if (tipo === 'arancia') { x.fillStyle = '#ffb13d'; x.fillRect(0, 0, w, 26); x.fillRect(0, h - 26, w, 26); cerchio(x, X, Y, 176, '#ff7f1f'); cerchio(x, X, Y,
   150,
   '#ffe9bd'); for (let i = 0; i < 9; i++) { x.save(); x.translate(X, Y); x.rotate(i / 9 * TAU); x.fillStyle = '#ff9a2b'; x.beginPath(); x.moveTo(0, -18);
   x.lineTo(40, -118); x.quadraticCurveTo(0, -148, -40, -118); x.closePath(); x.fill(); x.restore(); } x.fillStyle = '#3fae5a'; x.beginPath();
   x.ellipse(X + 118, Y - 166, 74, 30, -.6, 0, TAU); x.fill(); }
 if (tipo === 'goccia') { x.fillStyle = '#d9ccf7'; x.fillRect(0, 0, w, 20); x.fillRect(0, h - 20, w, 20); x.fillStyle = '#2f8fe0'; const go = (X, Y, k) => {
   x.beginPath(); x.moveTo(X, Y - 170 * k); x.bezierCurveTo(X + 60 * k, Y - 60 * k, X + 120 * k, Y, X + 120 * k, Y + 62 * k); x.bezierCurveTo(X + 120 * k, Y +
     190 * k,
     X - 120 * k, Y + 190 * k, X - 120 * k, Y + 62 * k); x.bezierCurveTo(X - 120 * k, Y, X - 60 * k, Y - 60 * k, X, Y - 170 * k); x.fill(); }; go(X, Y, 1);
   x.fillStyle = '#8fd0ff'; go(X - 34, Y + 60, .34); for (const s of [-1, 1]) { x.fillStyle = '#b7a2ee'; go(X + s * 210, Y + 60, .42); } }
 if (tipo === 'foglia') { x.fillStyle = '#bfe8c8'; x.fillRect(0, 0, w, 20); x.fillRect(0, h - 20, w, 20); for (const s of [-1, 1]) { x.save(); x.translate(X,
   Y + 92);
   x.scale(s, 1); x.rotate(.5); x.fillStyle = s > 0 ? '#2fae66' : '#1d8f55'; x.beginPath(); x.moveTo(0, 0); x.bezierCurveTo(90, -30, 150, -120, 120, -230);
   x.bezierCurveTo(40, -210, -20, -120, 0, 0); x.fill(); x.strokeStyle = '#d6f6dc'; x.lineWidth = 9; x.beginPath(); x.moveTo(6, -14);
   x.quadraticCurveTo(66, -100, 104, -196); x.stroke(); x.restore(); } }
});

// Il tubetto di dentifricio: onde blu e menta con una stella. `u` corre lungo il tubo, `v` gli gira attorno.
const tubetto = () => tela(512, 256, (x, w, h) => { x.scale(.5, .5); w *= 2; h *= 2;
 x.fillStyle = '#f7fdff'; x.fillRect(0, 0, w, h); const onda = (y, a, c, f) => { x.fillStyle = c; x.beginPath(); x.moveTo(0, h); for (let i = 0; i <= 64; i++)
   x.lineTo(i / 64 * w, y + Math.sin(i / 64 * 7 + f) * a); x.lineTo(w, h); x.fill(); };
 onda(h * .5, 40, '#8fe8e0', .4); onda(h * .6, 44, '#1fb5d8', .9); onda(h * .74, 46, '#1f5fd0', 1.5); const stella = (X, Y, r) => { x.fillStyle = '#ffffff';
   x.beginPath();
   for (let i = 0; i < 8; i++) { const a = i / 8 * TAU - Math.PI / 2, q = i % 2 ? r * .3 : r; x.lineTo(X + Math.cos(a) * q, Y + Math.sin(a) * q); } x.fill(); };
 stella(w * .62, h * .56, 74); stella(w * .72, h * .44, 34); stella(w * .53, h * .7, 26); x.fillStyle = '#d9e6ee'; x.fillRect(0, 0, 60, h);
 x.strokeStyle = '#a9bfcd'; x.lineWidth = 5; for (let i = 0; i < 5; i++) { x.beginPath(); x.moveTo(8 + i * 11, 0); x.lineTo(8 + i * 11, h); x.stroke(); }
});

// Lo specchio: cielo riflesso e lame di luce oblique.
const vetro = () => tela(1024, 256, (x, w, h) => {
 const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#5fa9c4'); g.addColorStop(.45, '#c4ecf5'); g.addColorStop(.72, '#eafcff'); g.addColorStop(1,
   '#8cc6d8');
 x.fillStyle = g; x.fillRect(0, 0, w, h); for (const X of [40, 250, 470, 700, 910]) for (const [d, l] of [[0, 62], [84, 16]]) { x.fillStyle =
   'rgba(255,255,255,.42)';
   x.beginPath(); x.moveTo(X + d, h); x.lineTo(X + d + 74, 0); x.lineTo(X + d + 74 + l, 0); x.lineTo(X + d + l, h); x.fill(); }
});

// Spugna da bagno vista da sopra: pori fitti di tutte le misure, i grandi radi. Due tele con gli stessi fori: il colore, e quanto sono profondi.
const spugna = () => { const L = []; for (const [n, a, b] of [[34, 7, 13], [150, 3.4, 6.5], [620, 1.1, 2.8]]) for (let i = 0; i < n; i++) L.push([caso() *
  640, caso() * 352, a + caso() * (b - a), caso() * 3, .62 + caso() * .3]);
 const fori = (x, k, f, l) => { for (const [X, Y, r, g, s] of L) { x.fillStyle = f(r); x.beginPath(); x.ellipse(X * k, Y * k, r * k, r * s * k, g, 0, TAU);
   x.fill(); if (l) l(x, X * k, Y * k, r * k, s, g); } };
 const tinta = tela(640, 352, (x, w, h) => { const g = x.createLinearGradient(0, 0, w, h); g.addColorStop(0, '#ffd163'); g.addColorStop(.55, '#ffc44e');
   g.addColorStop(1, '#f9b13c'); x.fillStyle = g; x.fillRect(0, 0, w, h);
  for (let i = 0; i < 70; i++) { x.fillStyle = i % 2 ? 'rgba(255,226,130,.28)' : 'rgba(224,138,10,.16)'; x.beginPath(); x.ellipse(caso() * w, caso() * h, 20 +
    caso() * 44, 14 + caso() * 26, caso() * 3, 0, TAU); x.fill(); }
  fori(x, 1, r => r > 6.6 ? '#b9680a' : r > 3 ? '#c97a0e' : '#d88d14', (x, X, Y, r, s, g) => { if (r < 3) return; x.fillStyle = '#8f4a05'; x.beginPath();
    x.ellipse(X - r * .12, Y - r * .16, r * .62, r * .62 * s, g, 0, TAU); x.fill();
   x.strokeStyle = 'rgba(255,238,170,.9)'; x.lineWidth = Math.max(.8, r * .16); x.beginPath(); x.ellipse(X, Y, r * 1.02, r * s * 1.02, g, .5, 2.7); x.stroke(
     ); }); });
 const pori = tela(320, 176, (x, w, h) => { x.fillStyle = '#ffffff'; x.fillRect(0, 0, w, h); fori(x, .5, r => r > 6.6 ? '#101010' : r > 3 ?
   '#3a3a3a' : '#8a8a8a'); }, { srgb: false }); return { tinta, pori }; };

// Spugna di cotone dell'asciugamano: riccioli fitti in chiaroscuro, da moltiplicare al colore.
const riccioli = () => tela(256, 256, (x, w) => { x.fillStyle = '#e9e9e9'; x.fillRect(0, 0, w, w); for (let i = 0; i < 2600; i++) { const X = caso() * w, Y =
  caso() * w,
  r = 2.5 + caso() * 3; for (const dx of [-w, 0, w]) for (const dy of [-w, 0, w]) { if (X + dx < -8 || X + dx > w + 8 || Y + dy < -8 || Y + dy > w +
    8) continue;
   x.strokeStyle = i % 2 ? 'rgba(255,255,255,.75)' : 'rgba(150,150,150,.55)'; x.lineWidth = 1.5; x.beginPath(); x.arc(X + dx, Y + dy, r, i, i + 3.6);
     x.stroke(); } } }, {
  rep: true });

// Il pavimento quindici unità più sotto: mosaico di esagoni chiari.
const mosaico = () => tela(512, 444, (x, w, h) => { x.fillStyle = '#7f98a6'; x.fillRect(0, 0, w, h); const r = 41, a = r * Math.sqrt(3), n = Math.round(w / a);
 const A = w / n, B = h / 6; for (let j = -1; j < 8; j++) for (let i = -1; i <= n; i++) { const X = (i + (j % 2 ? .5 : 0)) * A, Y = j * B, k = (i + n) % n *
   7 + (j + 6) % 6 * 13;
   x.fillStyle = k % 9 === 0 ? '#5fb0b4' : ['#dfe9ec', '#d3e0e5', '#e8f0f1'][k % 3]; x.beginPath(); for (let q = 0; q < 6; q++) { const t = q / 6 * TAU +
     Math.PI / 6;
     x.lineTo(X + Math.cos(t) * r * .95, Y + Math.sin(t) * r * .95 * B / (r * 1.5)); } x.fill(); } }, { rep: true });

// Il velo che si stende su piastrelle e lavabo, visto da sopra: la strada pulita e chiara, la conca appena azzurra dove la strada non passa, le ombre morbide
// sotto le cose. Serve a leggere il percorso da lontano; di preciso lo segnano le bolle.
const VELO = { x0: PIANO.x0, z0: PIANO.z0, x1: PIANO.x1, z1: PIANO.z1 };
const velo = () => { const k = 16, W = Math.round((VELO.x1 - VELO.x0) * k), H = Math.round((VELO.z1 - VELO.z0) * k), t = tela(W, H, x => {
 x.setTransform(k, 0, 0, k, -VELO.x0 * k, -VELO.z0 * k); x.lineJoin = x.lineCap = 'round'; const strada = new Path2D; P.forEach((p, i) => i ? strada.lineTo(
   p.x, p.z) : strada.moveTo(p.x, p.z)); strada.closePath();
 const conca = new Path2D; conca.ellipse(LAVABO.x, LAVABO.z, LAVABO.rx * .93, LAVABO.rz * .93, 0, 0, TAU); void D;
 // nella conca: azzurro ovunque, poi si toglie la strada
 x.save(); x.clip(conca); x.fillStyle = 'rgba(92,176,214,.66)'; x.fillRect(VELO.x0, VELO.z0, 99, 60); x.globalCompositeOperation = 'destination-out'; for (
   const [w, a] of [[2.3, .25], [2.1, .35], [1.98, .5], [1.9, .7]]) { x.strokeStyle = `rgba(0,0,0,${a})`; x.lineWidth = LARGA * w; x.stroke(strada);
     } x.restore();
 // fuori dalla conca: la strada è una fascia più chiara; sotto lo spazzolino non c'è, perché lì non si passa
 x.save(); const fuori = new Path2D, aperta = new Path2D, da = Math.ceil(D.brush.end * N) - 8, passi = N - da + Math.floor(D.brush.start * N) + 4;
 for (let i = 0; i <= passi; i++) { const p = P[(da + i) % N]; if (i) aperta.lineTo(p.x, p.z); else aperta.moveTo(p.x, p.z); } x.lineCap = 'butt'; fuori.rect(
   VELO.x0, VELO.z0, 99, 60); fuori.addPath(conca); x.clip(fuori, 'evenodd'); for (const [w, a] of [[2.24, .06], [2.08, .09], [1.94, .13]]) { x.strokeStyle =
     `rgba(232,255,250,${a})`; x.lineWidth = LARGA * w; x.stroke(aperta); } x.restore();
 // la riva: un filo più scuro dove l'acqua tocca la ceramica
 x.strokeStyle = 'rgba(40,130,175,.5)'; x.lineWidth = .16; x.beginPath(); x.arc(ACQUA.x, ACQUA.z, ACQUA.r - .05, 0, TAU); x.stroke();
 // il segno dell'acqua bassa, il bagnato attorno alla spugna, e la striscia insaponata lungo cui va avanti e indietro la saponetta
 { const o = specchio(REGOLE.POCA); x.strokeStyle = 'rgba(60,150,190,.2)'; x.lineWidth = .1; x.beginPath(); x.arc(o.x, o.z, o.r + .06, 0, TAU); x.stroke(); }
 { x.fillStyle = 'rgba(70,160,200,.2)'; for (const k of [.62, .4, .2]) { x.beginPath(); for (let i = 0; i <= 80; i++) { const a = i / 80 * TAU, u = Math.cos(
   a) * (SPUGNA.l / 2 + k), e = fuoriDa(SPUGNA, u, Math.sign(Math.sin(a)) * (mezzaSpugna(Math.cos(a) * SPUGNA.l / 2) + k * Math.abs(Math.sin(a)) ** .5));
     x.lineTo(e.x, e.z); } x.fill(); } }
 { const c = Math.cos(SAPONETTA.a), s = Math.sin(SAPONETTA.a), riga = (l, da, a, w, st) => { x.strokeStyle = st; x.lineWidth = w; x.beginPath(); for (let i =
   0; i <= 24; i++) { const t = lerp(da, a, i / 24), k = l + .16 * Math.sin(t * 1.3 + l * 3);
    x.lineTo(SAPONETTA.x + c * t - s * k, SAPONETTA.z + s * t + c * k); } x.stroke(); }; for (let i = 0; i < 9; i++) riga(0, -.6 + i * .06, 10.2 - i * .12,
      2.5 - i * .24, 'rgba(255,255,255,.075)');
  for (const [l, da, a, w] of [[-.72, .5, 6.2, .1], [-.3, 1.4, 9.4, .14], [.18, -.2, 7.6, .09], [.55, 2.2, 9.8, .13], [.86, .3, 5, .08]]) riga(l, da, a, w,
    'rgba(150,214,226,.4)'); }
 // ombra morbida sotto i due capi della schiuma
 x.strokeStyle = 'rgba(30,96,130,.16)'; for (const w of [2.9, 2.5]) { x.lineWidth = w; x.beginPath(); for (let t = CAPI[0]; t <= CAPI[1]; t += .01) {
   const o = suTaglio(t); x.lineTo(o.x + .1, o.z + .18); } x.stroke(); } void TAGLIO;
 }, { srgb: false }); t.premultiplyAlpha = true; return t; };
return { schiuma, etichetta, tubetto, vetro, spugna, riccioli, mosaico, VELO, velo };
})();

B.perle = (() => {
const { clamp, lerp, smooth, GRAVITA } = A.base;
const { urta } = A.sparsi;
const { VASO, ACQUA, LIVELLO, SUOLO, PIANO, conca } = B.pista;
// Le perle da bagno: stanno in un barattolo di vetro accanto al lavabo. All'ultimo giro il barattolo si rovescia, le perle scavalcano il labbro, scendono
// nella conca, attraversano la strada e finiscono in acqua. Solo scena: le auto le spingono via e non se ne accorgono.
// Nel barattolo ce ne sono 58, ma sulla strada ne arrivano 38: le altre restano dentro, o la pista si riempie troppo.
const QUANTE = 58, DENTRO = 20, COLORI = ['#ff7fa8', '#ffcf4a', '#a77bf0', '#4fd3c4', '#ff8f5a'];
// Tempi della caduta, in secondi da quando comincia: traballa, si inclina, batte a terra. Gli stessi dei suoni in `70f-bagno-3d.js`.
const CADE = { trema: .45, batte: .95, svuota: 2.3 };
const L = { x: Math.cos(VASO.a), z: Math.sin(VASO.a) }; // verso dove cade

function creaPerle(caso) {
 return Array.from({ length: QUANTE }, (_, i) => { const r = .24 + caso() * .1, giro = i % 7 / 7 * 6.283 + (i / 7 | 0) * .5, d = i % 7 === 6 ? .1 : .72, y =
   .32 + (i / 7 | 0) * .31;
  return { i, r, x: VASO.x + Math.cos(giro) * d, z: VASO.z + Math.sin(giro) * d, y, vx: 0, vz: 0, vy: 0, gx: Math.cos(giro) * d, gz: Math.sin(giro) * d, h: y,
    dentro: true,
    esce: i < DENTRO ? Infinity : CADE.trema + .32 + (1 - (i - DENTRO) / (QUANTE - DENTRO)) * (CADE.svuota - CADE.trema - .32), u: caso(), v: caso(),
      galla: 0, rx: 0, rz: 0 }; });
}
// Come sta il barattolo `t` secondi dopo l'inizio: `piega` in radianti attorno al bordo della base, `scende` = quanto si è spostato.
function barattoloOra(t) {
 if (t == null || t < 0) return { piega: 0, trema: 0 }; const { trema: a, batte: b } = CADE;
 if (t < a) return { piega: .06 * Math.sin(t * 22) * smooth(t / .2), trema: 1 }; const k = clamp((t - a) / (b - a), 0, 1), giu = Math.PI / 2 * k * k;
 return { piega: t < b ? giu : Math.PI / 2 - .09 * Math.abs(Math.sin((t - b) * 13)) * Math.exp(-(t - b) * 6), trema: 0 };
}
// La pendenza della conca spinge le perle in giù, più di una vera discesa: devono attraversare la strada, non restarci.
const E = .12, SPINTA = 1.9, china = (x, z) => [(conca(x + E, z) - conca(x - E, z)) / (2 * E), (conca(x, z + E) - conca(x, z - E)) / (2 * E)];
function muoviPerle(perle, crollo, dt, cars) {
 if (crollo == null) return; const { piega } = barattoloOra(crollo), s = Math.sin(piega), c = Math.cos(piega); let onda = null;
 for (const o of perle) {
  if (o.dentro) { // segue il barattolo che si inclina; quando tocca a lei esce dalla bocca
   const avanti = o.gx * L.x + o.gz * L.z, lato = -o.gx * L.z + o.gz * L.x, a = VASO.r + (avanti - VASO.r) * c + o.h * s, su = o.h * c - (avanti - VASO.r) * s;
   // quelle che restano si adagiano sul fianco del barattolo coricato
   o.x = VASO.x + L.x * a - L.z * lato; o.z = VASO.z + L.z * a + L.x * lato; o.y = Math.max(o.r, su * (1 - .62 * smooth((crollo - CADE.batte) / .5)));
   if (crollo < o.esce) continue; const v = 5.2 + o.u * 4.6, g = (o.v - .5) * 1.5; o.dentro = false; o.x = VASO.x + L.x * (VASO.r + VASO.h + .15) - L.z *
     lato * .5;
   o.z = VASO.z + L.z * (VASO.r + VASO.h + .15) + L.x * lato * .5; o.y = .5 + o.v * .5; o.vx = L.x * v - L.z * g * v * .5; o.vz = L.z * v + L.x * g * v * .5;
     o.vy = 1.2 + o.u * 2.4; continue; }
  if (o.via) continue; const n = Math.max(1, Math.ceil(dt / .0167)), h = dt / n;
  for (let k = 0; k < n; k++) {
   const d = Math.hypot(o.x - ACQUA.x, o.z - ACQUA.z), bagnata = d < ACQUA.r - .15, terra = bagnata ? LIVELLO - o.r * .35 : conca(o.x, o.z); o.vy -= GRAVITA *
     h; o.x += o.vx * h; o.z += o.vz * h;
   o.y += o.vy * h; if (o.y - o.r <= terra) { if (bagnata && !o.galla) { o.galla = 1; if (o.vy < -1.2) onda = o; } const forte = o.vy < -1.6; o.y = terra + o.r;
    if (bagnata) { o.vy = 0; const a = Math.exp(-h * 1.6); o.vx = o.vx * a + (ACQUA.z - o.z) * .03 * h; o.vz = o.vz * a - (ACQUA.x - o.x) * .03 * h;
      // la corrente gira piano
     if (d > ACQUA.r - o.r - .35) { const nx = (o.x - ACQUA.x) / d, nz = (o.z - ACQUA.z) / d, q = o.vx * nx + o.vz * nz; if (q > 0) { o.vx -= nx * q * 1.4;
       o.vz -= nz * q * 1.4; } } }
    else { o.vy = forte ? -o.vy * .46 : 0; const [px, pz] = china(o.x, o.z), a = Math.exp(-h * .5); o.vx = o.vx * a - px * GRAVITA * SPINTA * h; o.vz = o.vz *
      a - pz * GRAVITA * SPINTA * h; } } }
  if (o.y < 1.2) urta(o, cars); const v = Math.hypot(o.vx, o.vz); if (v > .01) { o.rx += o.vz / o.r * dt; o.rz -= o.vx / o.r * dt; }
  if (o.z > PIANO.z1 + .4 || o.x < PIANO.x0 || o.x > PIANO.x1 || o.y < SUOLO + 2) o.via = true;
 }
 return onda;
}
return { QUANTE, DENTRO, COLORI, CADE, creaPerle, barattoloOra, muoviPerle, lerp };
})();

B.cordoli = (() => {
const { generatore } = A.base;
const { stendi } = A.bordo;
const { P, N, LARGA, SPAZZOLA, daStrada, terreno, locale, lungoSpazzola, mezzaSpazzola, vicinoTaglio, TAGLIO, TELO, SPUGNA, COTONE, FIOC, SAPONI,
  SAPONETTA } = B.pista;
// Il bordo della strada nel bagno: bolle di sapone per quattro quinti, il resto perle da bagno colorate. Davanti ai due capi della schiuma una fila fitta
// di bolle chiude il passaggio finché il ponte non c'è: scoppiano quando si apre.
// Qui si decide solo dove sta ogni pezzo; la seconda copia, per la regola di gara, è `src/client/main/tracks/70a-cordoli-bagno.js`.
const TINTE = ['#ff8fb4', '#ffd45e', '#b48cf0', '#ff9f6b'];
// I due bordi: i punti a 126 pixel dal centro, tolti quelli che cadrebbero dentro un altro tratto di strada.
const RIGHE = [1, -1].map(s => P.map(p => { const x = p.x + p.nx * LARGA * s, z = p.z + p.nz * LARGA * s; return { x, z, p, t: p.i / N, s,
  libero: daStrada(x, z) > LARGA - .03 }; }));
const suRettangolo = (o, x, z, m) => { const { u, v } = locale(o, x, z); return Math.abs(u) < o.l / 2 + m && Math.abs(v) < (o.w ?? .5) / 2 + m; };
// Sullo spazzolino il bordo è lo spazzolino; le rampe hanno i loro fianchi.
const spazzolino = q => { const { u, v } = lungoSpazzola(q.x, q.z); return u > SPAZZOLA.entra - .012 && u < 1.012 && Math.abs(v) < 6 || u > 0 && u < 1 &&
  Math.abs(v) < mezzaSpazzola(u) + .3; };
const bocca = (x, z, m) => { const { t, d } = vicinoTaglio(x, z); return (t < .3 || t > .7) && d < TAGLIO.mezza(t) + m; };
// dove passa la saponetta che scivola non c'è niente da travolgere
const corsia = q => { const c = Math.cos(SAPONETTA.a), s = Math.sin(SAPONETTA.a), x = q.x - SAPONETTA.x, z = q.z - SAPONETTA.z, u = x * c + z * s;
  return u > -1.5 && u < 11.5 && Math.abs(z * c - x * s) < SAPONETTA.r + .4; };
const occupato = q => spazzolino(q) || corsia(q) || bocca(q.x, q.z, .55) || suRettangolo(TELO, q.x, q.z, .45) || suRettangolo(SPUGNA, q.x, q.z, .4) ||
  suRettangolo(FIOC, q.x, q.z, .55) || COTONE.some(o => suRettangolo(o, q.x, q.z, .4)) || SAPONI.some(o => Math.hypot(o.x - q.x, o.z - q.z) < o.r + .4);
const BOLLE = ['bolla', 'bolle', 'bolla', 'grappolo'];
function posaCordoli() {
 const caso = generatore(29), pezzi = []; let passo = 0;
 // la fila che chiude i due imbocchi, lungo il bordo della strada
 RIGHE[0].forEach((q, i, R) => { const prima = R[(i + N - 1) % N]; if (!bocca(q.x, q.z, .28)) { passo = .4; return; }
  passo += Math.hypot(q.x - prima.x, q.z - prima.z); if (passo < .78) return; passo = 0; const u = caso();
  pezzi.push({ x: q.x, z: q.z, nx: q.p.nx, nz: q.p.nz, tipo: 'bolla', sapone: true, porta: true, ry: u * 6.3, s: 1.18 + u * .22, c: '#ffffff' }); });
 stendi(RIGHE.flatMap(r => r.filter(q => q.libero)), (q, k) => {
  if (occupato(q)) return null; const u = caso(), v = caso(), altro = k % 5 === 3;
  return { tipo: altro ? 'perla' : BOLLE[(k + (k / 5 | 0)) % 4], sapone: !altro, porta: false, ry: u * 6.3, s: altro ? .92 + v * .2 : .95 + v * .3,
    c: altro ? TINTE[(k / 5 | 0) % 4] : '#ffffff' }; }, pezzi);
 for (const o of pezzi) { o.y = terreno(o.x, o.z); o.alza = 0; }
 return { pezzi };
}
return { TINTE, RIGHE, posaCordoli };
})();

B.phon = (() => {
const { Fab, col, mat, caso } = A.fab;
const { clamp, lerp, smooth } = A.base;
const { TAU, palla, tubo, mattone } = A.forme;
const { su, scala, CROMO, BIANCO } = B.pezzi;
const { PHON, PIANO } = B.pista;
// Il phon: coricato sulle piastrelle con la bocca verso la strada. Qui ci sono il modello, la resistenza che si arrossa, l'aria che si vede e le bollicine che
// si porta via. Quando si accende e quanto soffia lo decide la gara (`soffio` in `70f-bagno-3d.js`).
const ALTA = 1.05, PENDE = .085; // quota dell'asse alla bocca, e di quanto il corpo sale andando indietro
// Un solido di rivoluzione attorno all'asse del phon: profilo [raggio, quanto è indietro dalla bocca].
const giro = (P, n = 44) => new T.LatheGeometry(P.map(p => new T.Vector2(Math.max(1e-4, p[0]), p[1])), n).rotateZ(Math.PI / 2);
const FUCSIA = col('#ef3f8f'), SCURO = col('#24344a'), GRIGIO = col('#8fa3b5'), CREMA = col('#fff3e2');

function modello() {
 const L = new Fab, C = new Fab, m = mat(0, ALTA, 0, 0, 0, -PENDE), { r, lungo, manico } = PHON;
 // la bocchetta scura, l'anello cromato, il corpo con una fascia chiara, la presa d'aria dietro
 L.da(m, giro([[.9, 0], [1, 0], [1.05, .06], [1.05, .86], [1, .92], [.9, .92]]), SCURO, { ao: .7, su: 1.25 }); L.da(m, giro([[.86, .9], [.9, 0]]), scala(
   SCURO, .6));
 C.da(m, giro([[1.02, .9], [1.12, .93], [1.12, 1.07], [1.02, 1.1]]), CROMO, { ao: .8, su: 1.05 });
 L.da(m, giro([[1.02, 1.06], [1.1, 1.12], [1.2, 1.7], [1.33, 2.5], [r, 3.5], [r, 4.2], [r * .96, 4.75], [r * .82, 5.35], [r * .62, 5.72], [r * .6, 5.78]]),
   FUCSIA, { ao: .58, su: 1.12 });
 L.da(m, giro([[1.352, 2.5], [1.372, 2.56], [r + .012, 3.02], [r + .002, 3.08]]), CREMA, { ao: .66, su: 1.1 });
 L.da(m, giro([[r * .62, 5.7], [r * .62, 5.9], [r * .5, lungo], [0, lungo]]), SCURO, { ao: .8, su: 1.2 });
 for (const q of [.3, .52, .72]) C.da(su(m, -lungo + .02, 0, 0), new T.TorusGeometry(q, .035, 6, 30).rotateY(Math.PI / 2), CROMO);
 // la griglia davanti: cinque lamelle e un anello
 for (let i = -2; i <= 2; i++) L.da(su(m, -.3, i * .31, 0), new T.BoxGeometry(.1, .055, 2 * Math.sqrt(.86 ** 2 - (i * .31) ** 2)), GRIGIO);
 // il manico: coricato, più stretto in vita, con la presa scura a costole, l'interruttore e l'anello per appenderlo
 const da = [manico.da, ALTA + .33, .75], a = [manico.a[0], manico.r + .04, manico.a[1]], n = 12, S = Array.from({ length: n + 1 }, (_, i) => { const t =
   i / n; return [lerp(da[0], a[0], t),
   lerp(da[1], a[1], smooth(t * .9)), lerp(da[2], a[2], t)]; });
 const corpo = (p0, p1, k) => { const A = Math.round(p0 * n), B = Math.round(p1 * n); return tubo(S.slice(A, B + 1), manico.r * k, 26, 18); };
 L.da(null, corpo(0, 1, 1), FUCSIA, { ao: .62, su: 1.08 }); L.da(mat(...a), palla(manico.r, manico.r, manico.r * .8, 18, 12), FUCSIA, { ao: .62, su: 1.08 });
 L.da(null, corpo(.42, .92, 1.035), SCURO, { ao: .7, su: 1.3 }); for (let i = 0; i < 6; i++) { const p = S[Math.round((.47 + i * .08) * n)]; L.da(mat(p[0], p[
   1], p[2], .19), new T.TorusGeometry(manico.r * 1.03, .05, 6, 22), scala(SCURO, 1.7)); }
 const q = S[Math.round(.27 * n)]; L.da(mat(q[0], q[1] + manico.r - .03, q[2], .19), mattone(.34, .8, .12, .16, .04), BIANCO); L.da(mat(q[0] + .03, q[1] +
   manico.r + .08, q[2] - .16, .19), mattone(.26, .3, .1, .1, .03), col('#ff5a4a'));
 C.da(mat(a[0] - .12, a[1] + .1, a[2] + .62, .3, .9), new T.TorusGeometry(.26, .055, 7, 24), CROMO);
 return { corpo: L.geo(), cromo: C.geo(), fine: a };
}
// La resistenza: tre anelli dentro la bocca, spenti o arancio.
const resistenza = () => { const f = new Fab; for (const r of [.2, .42, .64]) f.da(null, new T.TorusGeometry(r, .06, 6, 26).rotateY(Math.PI / 2), [1, 1, 1]);
  f.da(mat(-.12, 0, 0), new T.CylinderGeometry(.86, .86, .02, 28).rotateZ(
  Math.PI / 2), [.16, .16, .16]); return f.geo(); };

/* L'aria: nastri chiari che escono dalla bocca, si allargano e ondeggiano. Sono un oggetto solo: i tratti li fa scorrere lo shader. */
function nastri() {
 const NN = 30, PASSI = 26, LL = 10.2, p = [], uv = [], f = [], ix = [];
 for (let i = 0; i < NN; i++) {
  const k = (i + .5) / NN * 2 - 1 + (caso() - .5) * .08, alto = caso() < .6 ? .08 + caso() * .2 : .7 + caso() * .8, fase = caso(), w = .035 + caso() * .045,
    o = p.length / 3;
  for (let j = 0; j <= PASSI; j++) { const t = j / PASSI, x = .1 + t * LL, z = k * (.8 + .4 * x), y = lerp(ALTA * .5 + alto * .75, .2 + alto * .72, smooth(t *
    1.6));
   for (const s of [-1, 1]) { p.push(x, y, z + s * w * (1 + t * .9)); uv.push(t, s); f.push(fase); }
   if (j) { const a = o + j * 2; ix.push(a - 2, a - 1, a, a - 1, a + 1, a); } }
 }
 const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
   g.setAttribute('fase', new T.Float32BufferAttribute(f, 1)); g.setIndex(ix);
 return new T.Mesh(g, new T.ShaderMaterial({ transparent: true, depthWrite: false, side: T.DoubleSide, uniforms: { ora: { value: 0 }, k: { value: 1 } },
  vertexShader: `attribute float fase;varying vec2 u;varying float f;uniform float ora;void main(){u=uv;f=fase;vec3 p=position;float o=uv.x*8.-ora*10.+fase*6.2832;
p.z+=sin(o)*(.03+.24*uv.x);p.y+=cos(o*.8)*(.02+.09*uv.x);gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,
  fragmentShader: `varying vec2 u;varying float f;uniform float ora,k;void main(){float p=fract(u.x*1.25-ora*1.5+f*7.);
float t=smoothstep(0.,.1,p)*smoothstep(.72,.36,p);float a=t*smoothstep(0.,.05,u.x)*smoothstep(1.,.62,u.x)*(1.-u.y*u.y*.75);gl_FragColor=vec4(vec3(1.3),a*k*.78);}` }));
}
const M = new T.Matrix4(), ZERO = new T.Matrix4().makeScale(0, 0, 0), SPENTA = new T.Color('#2a1a18'), ACCESA = new T.Color('#ff8a2c').multiplyScalar(1.9);
function preparaPhon(W) {
 const g = new T.Group(), { corpo, cromo, fine } = modello(), metti = (q, m, ombra = true) => { const o = new T.Mesh(q, m); o.castShadow = o.receiveShadow =
   ombra; g.add(o); return o; };
 metti(corpo, W.mat.lucido); metti(cromo, W.mat.cromo); const brace = metti(resistenza(), new T.MeshBasicMaterial({ vertexColors: true, color: SPENTA.clone(
   ) }), false);
 brace.position.set(-.5, ALTA + .04, 0); g.position.set(PHON.x, 0, PHON.z); g.rotation.y = -PHON.a; W.S.add(g);
 // il filo: parte dal manico, fa una curva sulle piastrelle e scende oltre il bordo del ripiano
 const c = Math.cos(PHON.a), s = Math.sin(PHON.a), qui = (x, z) => [PHON.x + x * c - z * s, PHON.z + x * s + z * c], [X, Z] = qui(fine[0], fine[2]), B =
   PIANO.x0;
 W.FO.da(null, tubo([[X, fine[1], Z + .5], [X - .15, fine[1] * .8, Z + 1.1], [X - .7, .15, Z + 2.1], [X - 2.1, .15, Z + 2.5], [lerp(X, B, .82), .15, Z + 1.4],
   [B - .35, .12, Z + 1.1], [B - .85, -.5, Z + 1.1], [B - .95, -3, Z + 1.1],
   [B - .95, -9, Z + 1.1]], .15, 70, 9, false, .4), SCURO, { ao: 1, su: 1 }); W.FO.da(mat(X, fine[1], Z + .62, 0, Math.PI / 2), new T.CylinderGeometry(.2, .3,
     .7, 14), scala(SCURO, 1.5));
 const aria = nastri(); aria.renderOrder = 6; aria.frustumCulled = false; aria.visible = false; g.add(aria);
 const volano = Array.from({ length: 16 }, () => ({ f: caso(), k: caso() * 2 - 1, y: .15 + caso() * 1.1, r: .05 + caso() ** 2 * .12, v: .8 + caso() * .5 }));
 const bolle = new T.InstancedMesh(new T.SphereGeometry(1, 10, 7), W.mSchiumina, volano.length); bolle.frustumCulled = false; bolle.renderOrder = 7;
   bolle.visible = false; g.add(bolle);
 W.phon = { g, brace, aria, bolle, volano, caldo: 0 };
}
/* `soffia` = quanto forte, da 0 a 1; `avvio` = secondi da quando soffia, negativo mentre il motore prende giri. */
function muoviPhon(W, { soffia, avvio }, dt, t, app) {
 const q = W.phon, gira = avvio > -.9 && avvio < 2.7, { c, s } = { c: Math.cos(PHON.a), s: Math.sin(PHON.a) }; q.caldo += ((gira ? 1 : 0) - q.caldo) *
   Math.min(1, dt * (gira ? 3.4 : 1.6));
 q.brace.material.color.copy(SPENTA).lerp(ACCESA, clamp(q.caldo, 0, 1)); const trema = gira ? .012 + .012 * soffia : 0;
 q.g.position.set(PHON.x + Math.sin(t * 91) * trema - .05 * soffia, Math.abs(Math.sin(t * 73)) * trema, PHON.z + Math.cos(t * 83) * trema);
 q.aria.visible = q.bolle.visible = soffia > .02; if (!q.aria.visible) return; q.aria.material.uniforms.ora.value = t; q.aria.material.uniforms.k.value =
   soffia;
 q.volano.forEach((o, i) => { const u = (o.f + t * o.v) % 1, x = u * 9.6, z = o.k * (.7 + .36 * x) + Math.sin(t * 5 + i) * .18, r = o.r * smooth(u * 9) *
   smooth((1 - u) * 5) * soffia; q.bolle.setMatrixAt(i, r > .004 ? M.makeScale(r, r, r).setPosition(x,
   lerp(ALTA, o.y, smooth(u * 3)) + Math.sin(t * 7 + i * 2) * .06, z) : ZERO); }); q.bolle.instanceMatrix.needsUpdate = true;
 if (dt > 0 && Math.random() < dt * 9 * soffia) { const k = Math.random() * 1.4 - .7, x = 1.2 + Math.random() * 4; app.nuvola(PHON.x + x * c - k * x * .4 * s,
   .12, PHON.z + x * s + k * x * .4 * c, c * 7, s * 7, .11, .4); }
}
// Quanto l'aria piega una cosa leggera che sta in (x, z): 0 fuori dal soffio.
function nelVento(x, z) { const X = x - PHON.x, Z = z - PHON.z, c = Math.cos(PHON.a), s = Math.sin(PHON.a), d = X * c + Z * s, l = Math.abs(-X * s + Z * c),
  largo = 1.3 + d * .42; return d < 0 || d > 10.4 ? 0 : smooth((largo - l) / .8) * smooth((10.4 - d) / 3.5); }
return { preparaPhon, muoviPhon, nelVento };
})();

B.mosse = (() => {
const { Fab, col, mat, caso } = A.fab;
const { clamp, lerp, smooth } = A.base;
const { TAU, tubo, palla } = A.forme;
const { Macchia } = A.liquidi;
const Arte = B.arte;
const { CROMO, materialeBolle, papera, perla, barattolo, tappo, dischetto } = B.pezzi;
const { preparaPhon, muoviPhon, nelVento } = B.phon;
const { ACQUA, SCARICO, LIVELLO, SAPONETTA, livello, specchio, RUBINETTO, MANOPOLE, PAPERA, APRE, CAPI, RIVE, TAGLIO, COTONE, VASO, LAVABO, suTaglio,
  altaSchiuma, conca, terreno } = B.pista;
const { QUANTE, COLORI, CADE, barattoloOra } = B.perle;
// Le cose che si muovono nel bagno: rubinetto e getto, acqua che sale, papera, ponte di schiuma, saponetta che scivola, bolle di sapone, dischetto di
// cotone, barattolo e perle; il phon sta in `phon.js`.
// Qui solo aspetto: quando e dove succedono lo decide la gara (`stato.js` legge, questo disegna).
const V = new T.Vector3(), S1 = new T.Vector3(1, 1, 1), M = new T.Matrix4(), M2 = new T.Matrix4(), Q = new T.Quaternion(), E = new T.Euler(0, 0, 0, 'YXZ'),
  ZERO = new T.Matrix4().makeScale(0, 0, 0), VIA = 9;

// --- il rubinetto: base, colonna e becco cromati; le due manopole a croce stanno da sole perché girano
function rubinetto({ W, S }) {
 const { FC, FL } = W, { x, z, r, h, bocca: b } = RUBINETTO, m = mat(x, 0, z); FC.tornio(m, [[0, 0], [r, 0], [r, .14], [r * .86, .3], [r * .62, .42], [r *
   .56, 1], [r * .6, h * .78], [r * .5, h * .95], [r * .2, h], [0, h]], 40, CROMO, { ao: .75, su: 1.05 });
 FC.da(null, tubo([[x, 1.5, z - .1], [x, 2.45, z + .55], [x, 2.85, z + 1.9], [x, 2.75, z + 3.4], [x, 2.35, b.z - .25], [x, b.y + .25, b.z]], .56, 46, 18),
   CROMO, { ao: .8, su: 1.05 });
 FC.da(mat(x, b.y - .12, b.z), new T.CylinderGeometry(.68, .66, .55, 26), CROMO); FL.da(mat(x, b.y - .41, b.z), new T.CylinderGeometry(.5, .5, .06, 22), col(
   '#2a4a5c'));
 return MANOPOLE.map(o => { FC.tornio(mat(o.x, 0, o.z), [[0, 0], [o.r * .95, 0], [o.r * .95, .12], [o.r * .6, .34], [o.r * .42, .5], [o.r * .42, 1.2], [0,
   1.2]], 30, CROMO, { ao: .75 });
  const f = new Fab, g = new T.Group(), p = new Fab; for (let i = 0; i < 4; i++) f.da(mat(0, .28, 0, i * Math.PI / 2 + .4), new T.CapsuleGeometry(.2, .78, 4,
    12).rotateZ(Math.PI / 2).translate(.62, 0, 0), CROMO);
  f.tornio(null, [[0, 0], [.5, 0], [.54, .1], [.5, .5], [.42, .58], [0, .58]], 28, CROMO, { ao: .8 }); p.da(mat(0, .57, 0), new T.CylinderGeometry(.34, .36,
    .09, 24), col(o.caldo ? '#ff3f38' : '#2f8df0'), { ao: .8, su: 1.3 });
  for (const [q, t] of [[f, W.mat.cromo], [p, W.mat.lucido]]) { const n = new T.Mesh(q.geo(), t); n.castShadow = n.receiveShadow = true; g.add(n);
    } g.position.set(o.x, 1.18, o.z); S.add(g); return g; });
}

// --- il ponte di schiuma: un nastro bombato lungo la scorciatoia. `cresce(t)` va da 0 (acqua) a 1 (ponte finito); i due capi sulla ceramica ci sono sempre
const PASSI = 116, TRAVERSI = [-1, -.94, -.8, -.58, -.3, 0, .3, .58, .8, .94, 1], PROFILO = [-.34, -.04, .05, .02, 0, 0, 0, .02, .05, -.04, -.34];
class Ponte {
 constructor({ W, S }) {
  const n = TRAVERSI.length, uv = [], ix = []; this.p = new Float32Array((PASSI + 1) * n * 3); let lungo = 0, prima = null; this.righe = Array.from({
    length: PASSI + 1 }, (_, i) => { const t = lerp(CAPI[0] - .004, CAPI[1] + .004, i / PASSI),
    o = suTaglio(t); if (prima) lungo += Math.hypot(o.x - prima.x, o.z - prima.z); prima = o; for (const k of TRAVERSI) uv.push(lungo / 3.1, k * TAGLIO.mezza(
      t) / 3.1); return { t, ...o, mezza: TAGLIO.mezza(t) }; });
  for (let i = 0; i < PASSI; i++) for (let j = 0; j < n - 1; j++) { const a = i * n + j, b = a + n; ix.push(a, a + 1, b, a + 1, b + 1, b); } const g =
    new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(this.p, 3)); g.setAttribute('normal', new T.BufferAttribute(
    new Float32Array(this.p.length), 3)); g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); g.setIndex(ix); this.m = new T.Mesh(g,
      new T.MeshStandardMaterial({ map: Arte.schiuma(), roughness: .42, envMapIntensity: .8, side: T.DoubleSide }));
  Object.assign(this.m, { castShadow: true, receiveShadow: true, frustumCulled: false }); S.add(this.m);
  // le bolle grosse lungo i due orli: ognuna sa a che punto del ponte sta
  this.b = []; for (const r of this.righe) for (const l of [-1, 1]) for (let k = 0; k < 2; k++) { const u = caso(), v = caso(); if (k && u > .55) continue;
    const q = .13 + u * u * .24, d = r.mezza * (k ? .8 + v * .1 : .93 + v * .16) * l; this.b.push({ t: r.t, x: r.x + r.nx * d + (v - .5) * .3, z: r.z + r.nz *
      d + (u - .5) * .3,
    q, giu: k ? -.02 : .1 }); }
  // si vedono solo dall'alto: mezze sfere
  this.bolle = new T.InstancedMesh(new T.SphereGeometry(1, 10, 4, 0, TAU, 0, Math.PI / 2), materialeBolle({ velo: .42, pieno: .92, dentro: '#eafdff',
    orlo: '#4aa9c9' }), this.b.length); this.bolle.frustumCulled = false; this.bolle.renderOrder = 4; S.add(this.bolle); this.fatto = null; this.stendi(() =>
      1);
 }
 stendi(cresce) {
  const { p, righe } = this; let o = 0; for (const r of righe) { const k = clamp(cresce(r.t), 0, 1.15), alto = altaSchiuma(r.t), sotto = Math.min(alto - .02,
    Math.max(LIVELLO - .3, conca(r.x, r.z) - .04)), g = Math.min(1, k); TRAVERSI.forEach((v, j) => { const d = v * r.mezza * (k ? .35 + .65 * g : 0);
    p[o++] = r.x + r.nx * d; p[o++] = lerp(sotto - .1, alto, k) + PROFILO[j] * k; p[o++] = r.z + r.nz * d; }); }
  this.b.forEach((b, i) => { const k = clamp(cresce(b.t), 0, 1.1); this.bolle.setMatrixAt(i, k < .02 ? ZERO : M.makeScale(b.q * k, b.q * k, b.q *
    k).setPosition(b.x, lerp(LIVELLO - .3, altaSchiuma(b.t) - b.giu, k), b.z)); });
  this.bolle.instanceMatrix.needsUpdate = true; const g = this.m.geometry; g.attributes.position.needsUpdate = true; g.computeVertexNormals();
 }
}
// Quanto è cresciuta la schiuma in `t` quando sono passati `s` secondi dall'inizio dell'evento (null = non ancora). Parte dall'imbocco e corre all'uscita.
function cresciuta(t, s) {
 const riva = Math.max(smooth((RIVE[0] - t) / .02), smooth((t - RIVE[1]) / .02)); if (s == null) return riva; const u = (t - RIVE[0]) / (RIVE[1] - RIVE[0]),
   k = clamp((s - APRE.sale - u * (APRE.finito - APRE.sale - .4)) / .4, 0, 1), g = smooth(k); return Math.max(riva, g * (1 + .22 * Math.sin(Math.PI *
     Math.min(1, k)) * (k < 1 ? 1 : 0)));
}

// --- l'acqua che scorre: getto, velo sulla ceramica fino alla vasca, e la fascia bagnata sul ponte. Fili lisci che corrono, più chiari dove si incrociano.
const correnti = tondo => new T.ShaderMaterial({ transparent: true, depthWrite: false, side: T.DoubleSide, uniforms: { ora: { value: 0 }, k: { value: 1 },
  a: { value: 1 } },
 vertexShader: 'varying vec2 u;varying vec3 vn,vv;void main(){u=uv;vec4 q=modelViewMatrix*vec4(position,1.);vn=normalize(normalMatrix*normal);vv=normalize(-q.xyz);gl_Position=projectionMatrix*q;}',
 fragmentShader: `varying vec2 u;varying vec3 vn,vv;uniform float ora,k,a;void main(){float s=u.x*6.2832,v=u.y*k-ora*2.7;
float r=.5+.5*sin(s*${tondo ? '3.' : '4.5'}+sin(v*2.3+s)*1.3),q=.5+.5*sin(s*${tondo ? '7.' : '11.'}-v*3.4+sin(s*2.+v*1.7)*1.8);
vec3 c=mix(vec3(.30,.78,.95),vec3(.84,1.05,1.1),smoothstep(.3,.95,r)*.75);c=mix(c,vec3(1.45),smoothstep(.84,.99,q)*.8);
float f=1.-abs(dot(normalize(vn),normalize(vv))),o=${tondo ? '1.' : '1.-pow(abs(u.x*2.-1.),3.)'};c=mix(c,vec3(1.25),${tondo ? 'smoothstep(.55,.95,f)*.7' : '0.'});
gl_FragColor=vec4(c,(.5+.32*r+${tondo ? '.25*f' : '0.'})*smoothstep(0.,.4,o)*a);}` });
function nastro(S, materiale, punti, larga, alza = .03) { // punti = [{x,y,z}], largo `larga(i)` lungo x
 const p = [], uv = [], ix = [], n = punti.length; punti.forEach((q, i) => { const w = larga(i / (n - 1)); for (let j = 0; j <= 6; j++) { const k = j / 6, X =
   q.x + (k - .5) * 2 * w; p.push(X, q.quota ? q.quota(X, q.z) + alza : q.y, q.z + (q.tondo ? .16 * Math.cos((k - .5) * Math.PI) : 0)); uv.push(k, i / (n -
     1)); if (i && j) {
   const D = i * 7 + j, C = D - 7; ix.push(C - 1, D - 1, D, C - 1, D, C); } } }); const g = new T.BufferGeometry(); g.setAttribute('position',
     new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); g.setIndex(ix); const m = new T.Mesh(g, materiale);
       m.visible = false; m.renderOrder = 4;
 S.add(m); return m;
}

function prepara(W) {
 const { S } = W, L = W.mat.lucido, metti = (g, m = L, ombra = true) => { const q = new T.Mesh(g, m); q.castShadow = ombra; q.receiveShadow = true; S.add(q);
   return q; }, c = { W, S }, b = RUBINETTO.bocca;
 const manopole = rubinetto(c), ponte = new Ponte(c), pa = metti(papera(PAPERA.lunga), new T.MeshPhysicalMaterial({ vertexColors: true, roughness: .22,
   clearcoat: .8, clearcoatRoughness: .12, envMapIntensity: .8 }));
 // il getto cade sulla discesa sotto il rubinetto, poi scorre fino all'acqua
 const mg = correnti(true), mv = correnti(false), giu = conca(b.x, b.z + .1), z1 = ACQUA.z - ACQUA.r + .5; mg.uniforms.k.value = 1.6; mv.uniforms.k.value = 3;
 // una colonna tonda: si stringe appena esce, si allarga dove batte
 const alto = b.y - .4 - giu, getto = new T.Mesh(new T.LatheGeometry(Array.from({ length: 13 }, (_, i) => { const t = i / 12; return new T.Vector2(lerp(.62,
   .33, smooth(t * 2.6)) + .1 * smooth((t - .7) / .3), alto * t); }), 26), mg);
 getto.position.set(b.x, giu, b.z + .05); getto.visible = false; getto.renderOrder = 4; S.add(getto);
 // dove batte ribolle: una corona di bolle
 const spuma = new T.InstancedMesh(new T.SphereGeometry(1, 10, 6), materialeBolle({ velo: .5, pieno: .95, dentro: '#eefcff', orlo: '#7cc6de' }), 22);
   spuma.frustumCulled = false; spuma.visible = false; spuma.renderOrder = 5; S.add(spuma);
 const velo = nastro(S, mv, Array.from({ length: 14 }, (_, i) => ({ x: b.x, z: lerp(b.z - .35, z1, i / 13), quota: (x, z) => Math.max(conca(x, z),
   LIVELLO) })), t => lerp(.55, 1.45, smooth(t)));
 // la fascia bagnata: il pezzo di ponte su cui passa la corrente, un filo sopra la schiuma
 const mf = correnti(false); mf.uniforms.k.value = 2.2; const p = [], uv = [], ix = [], x0 = b.x - 1.95, x1 = b.x + 1.95; let n = 0; for (let i = 0; i <= 80;
   i++) { const t = .3 + i / 80 * .4, o = suTaglio(t); if (o.x < x0 || o.x > x1) continue; const w = TAGLIO.mezza(t) + .1;
   for (let j = 0; j <= 8; j++) { const v = (j / 4 - 1) * w; p.push(o.x + o.nx * v, altaSchiuma(t) + (Math.abs(v) > w * .8 ? .02 : .05), o.z + o.nz * v);
     uv.push((o.x - x0) / (x1 - x0), 1 - j / 8); if (n && j) { const D = n * 9 + j, C = D - 9; ix.push(C - 1, C, D, C - 1, D, D - 1); } } n++; }
 const gf = new T.BufferGeometry(); gf.setAttribute('position', new T.Float32BufferAttribute(p, 3)); gf.setAttribute('uv', new T.Float32BufferAttribute(uv,
   2)); gf.setIndex(ix); const fascia = new T.Mesh(gf, mf); fascia.visible = false; fascia.renderOrder = 5; S.add(fascia);
 const onde = Array.from({ length: 7 }, () => { const m = new T.Mesh(new T.RingGeometry(.84, 1, 44).rotateX(-Math.PI / 2), new T.MeshBasicMaterial({
   color: '#f2ffff', transparent: true, opacity: 0, depthWrite: false })); m.renderOrder = 3; S.add(m); return { m, t: VIA }; });
 // sapone: una bolla piena scende, scoppia e lascia una chiazza scivolosa
 const bolla = metti(new T.SphereGeometry(1, 30, 20), materialeBolle({ velo: .3, pieno: .95, dentro: '#c8ffe6', orlo: '#25a889' }), false); bolla.visible =
   false; bolla.renderOrder = 6;
 const posa = (x, z) => terreno(x, z), chiazza = new Macchia(S, new T.MeshPhysicalMaterial({ color: '#8ff0cd', roughness: .08, clearcoat: 1,
   envMapIntensity: 1.2, transparent: true, opacity: .86 }), { spesso: .07, onde: .1, alza: .015, quota: posa }),
   avviso = new Macchia(S, new T.MeshBasicMaterial({ color: '#0d8f77', transparent: true, opacity: 0, depthWrite: false }), { onde: 0, spesso: .01, foro: .86,
     giri: 1, alza: .05, ordine: 2, quota: posa });
 const bs = new T.InstancedMesh(new T.SphereGeometry(1, 12, 6, 0, TAU, 0, Math.PI / 2), W.mSchiumina, 12); bs.frustumCulled = false; bs.renderOrder = 4;
   bs.visible = false; S.add(bs);
 // la saponetta: verde mela, bombata, con un incavo e una foglia in rilievo; scivola in un velo di schiuma
 const sg = new T.Group(), fs = new Fab, { l, w, h } = SAPONETTA, VE = col('#46c95c'), VC = col('#a9f08e'), corpo = palla(l / 2, h / 2, w / 2, 40, 22), sp =
   corpo.attributes.position; for (let i = 0; i < sp.count; i++) { const X = sp.getX(i) / (l / 2), Y = sp.getY(i) / (h / 2),
   Z = sp.getZ(i) / (w / 2), q = Math.hypot(X, Z) || 1e-6, pieno = Math.min(1, q ** .5), e = 1 / Math.max(Math.abs(X / q) ** 3 + Math.abs(Z / q) ** 3,
     .1) ** .333, y = Math.sign(Y) * Math.abs(Y) ** .5; sp.setXYZ(i, X / q * pieno * lerp(1, e, .55) * l / 2 * .96, (y - (Y > 0 ? .2 * Math.exp(-((q /
     .5) ** 4)) : 0)) * h / 2, Z / q * pieno * lerp(1, e, .55) * w / 2 * .96); } corpo.computeVertexNormals(); fs.da(mat(0, h / 2, 0), corpo, VE, { ao: .62,
       su: 1.14 });
 fs.da(mat(0, h * .93, 0), new T.TorusGeometry(.5, .05, 7, 40).rotateX(Math.PI / 2).scale(1.3, 1, 1), VC); for (const [a, k] of [[.62, 1], [-.62,
   .86]]) fs.da(mat(Math.sin(a) * .2, h * .845, .12 - Math.cos(a) * .16, -a), palla(.13 * k, .07, .3 * k, 14, 8), VC);
 const smesh = new T.Mesh(fs.geo(), L); smesh.castShadow = smesh.receiveShadow = true; sg.add(smesh); S.add(sg);
 const scia = Array.from({ length: 26 }, () => ({ t: 9, x: 0, z: 0, r: .1 })), ss = new T.InstancedMesh(new T.SphereGeometry(1, 10, 4, 0, TAU, 0,
   Math.PI / 2), W.mSchiumina, scia.length + 12); ss.frustumCulled = false; ss.renderOrder = 4; S.add(ss);
 // il dischetto di cotone che scivola: costruito a casa sua, poi spostato
 const fd = new Fab, casa = COTONE[1]; dischetto(fd, { ...casa, x: 0, z: 0, a: 0 }); const cotone = metti(fd.geo(), W.mat.opaco); cotone.position.set(casa.x,
   0, casa.z); cotone.rotation.y = -casa.a;
 // barattolo e perle
 const { vetro, metallo } = barattolo(VASO), vaso = new T.Group(), mv2 = new T.MeshPhysicalMaterial({ vertexColors: true, transparent: true, opacity: .34,
   roughness: .05, clearcoat: 1, envMapIntensity: 1.8, side: T.DoubleSide, depthWrite: false });
 for (const [g, m, o] of [[metallo, W.mat.cromo, 0], [vetro, mv2, 5]]) { const q = new T.Mesh(g, m); q.castShadow = !o; q.renderOrder = o; vaso.add(q);
   } vaso.matrixAutoUpdate = false; S.add(vaso); const sughero = metti(tappo(VASO), W.mat.opaco);
 const perle = new T.InstancedMesh(perla(1), new T.MeshPhysicalMaterial({ roughness: .1, clearcoat: 1, clearcoatRoughness: .05, envMapIntensity: 1.1 }),
   QUANTE), tinta = new T.Color(); for (let i = 0; i < QUANTE; i++) perle.setColorAt(i, tinta.set(COLORI[i % 5])); perle.castShadow = perle.receiveShadow =
     true; perle.frustumCulled = false; S.add(perle);
 // bolle che salgono piano sopra il lavabo
 const aria = Array.from({ length: 12 }, () => ({ x: LAVABO.x + (caso() - .5) * 46, z: LAVABO.z - 2 + (caso() - .5) * 24, r: .08 + caso() ** 2 * .2, f: caso(
   ), v: .05 + caso() * .05 })), volanti = new T.InstancedMesh(new T.SphereGeometry(1, 14, 10), W.mSchiumina, aria.length); volanti.frustumCulled = false;
     volanti.renderOrder = 7; S.add(volanti);
 preparaPhon(W); W.lago = { ...specchio(1), y: LIVELLO };
 W.mosse = { sapone: sg, scia, ss, spuma, manopole, ponte, papera: pa, getto, velo, fascia, onde, bolla, chiazza, avviso, bs, cotone, vaso, sughero, perle,
   volanti, aria, apre: 0 };
}
function onda(W, x, z, forza = 1) { const o = W.mosse.onde.reduce((a, b) => b.t > a.t ? b : a); Object.assign(o, { t: 0, x, z, forza }); }

// La papera: al primo giro è incagliata sulla ceramica, di traverso e un po' coricata; quando l'acqua sale si raddrizza e galleggia; quando la scorciatoia si
// apre la corrente la porta via lungo un arco, a dondolare dietro il ponte.
function galleggia(W, g, t, dt) {
 const m = W.mosse, s = g.apre, { chiude: A, riposa: B } = PAPERA, k = s == null ? 0 : smooth((s - APRE.parte) / (APRE.arriva - APRE.parte)), w = 1 - k, C = {
   x: 44.6, z: 23.4 }, L = W.lago.y, su = smooth((g.acqua - .82) / .12);
 const x = A.x * w * w + 2 * C.x * w * k + B.x * k * k, z = A.z * w * w + 2 * C.z * w * k + B.z * k * k, gira = lerp(A.a, B.a, k) + .9 * Math.sin(Math.PI *
   k), agita = W.agita.value, u = g.spinta ? Math.exp(-g.spinta.eta * 3.2) : 0, q = g.spinta ? Math.sin(g.spinta.eta * 17) * u : 0;
 const d = (.05 + .05 * agita) * su, tr = u * Math.cos(g.spinta?.eta * 7 || 0) * .28; m.papera.position.set(x + (g.spinta?.x || 0) * tr, Math.max(L - .16,
   conca(x, z) + .16 - .3 * su) + d * Math.sin(t * 1.9) + .1 * q, z + (g.spinta?.z || 0) * tr);
 m.papera.rotation.set((.045 * Math.sin(t * 1.4 + 1) + .07 * agita * Math.sin(t * 5.1)) * su - .2 * (1 - su), -gira - .05 * Math.sin(t * .7) * su, .05 *
   Math.sin(t * 1.7) * su + .09 * (1 - su) + .16 * q, 'YXZ'); m.papera.scale.set(1 + .05 * q, 1 - .09 * q, 1 + .05 * q);
 if (k > .02 && k < .98 && (m.striscia = (m.striscia || 0) + dt) > .16) { m.striscia = 0; onda(W, x, z, 1.1); } if (su > .5 && (m.cerchio = (m.cerchio || 0) +
   dt) > 2.3) { m.cerchio = 0; onda(W, x, z, 1.35); }
}

// La saponetta: sta dove dice la gara, coricata su quello che ha sotto; gira piano su se stessa e lascia un filo di bolle. A riva fa un cerchio nell'acqua.
function scivola(W, g, t, dt, app) {
 const m = W.mosse, o = g.saponetta, c = Math.cos(SAPONETTA.a), s = Math.sin(SAPONETTA.a), e = .7, q = (a, b) => conca(o.x + c * a - s * b, o.z + s * a + c *
   b), av = Math.atan2(q(e, 0) - q(-e, 0), 2 * e), la = Math.atan2(q(0, e) - q(0, -e), 2 * e), gira = .5 * Math.sin(o.f * .5 + .4);
 m.sapone.position.set(o.x, Math.max(q(0, 0), (q(e, 0) + q(-e, 0)) / 2) + .015, o.z); m.sapone.rotation.set(-la, -SAPONETTA.a - Math.PI / 2 - gira, 0, 'YXZ');
   m.sapone.rotateOnWorldAxis(V.set(-s, 0, c), av);
 if (dt > 0 && (m.semina = (m.semina || 0) + dt * o.v) > .55) { m.semina = 0; const p = m.scia[m.ultima = ((m.ultima || 0) + 1) % m.scia.length], k =
   Math.random() - .5, d = o.giu ? -1 : 1; Object.assign(p, { t: 0, x: o.x + c * d * .8 - s * k * 1.3, z: o.z + s * d * .8 + c * k * 1.3, r: .08 +
     Math.random() * .13 }); }
 m.scia.forEach((p, i) => { p.t += dt; const r = p.r * smooth(p.t * 8) * smooth((2.2 - p.t) / .7); m.ss.setMatrixAt(i, r > .01 ? M.makeScale(r, r * .8,
   r).setPosition(p.x, conca(p.x, p.z) + .01, p.z) : ZERO); });
 for (let i = 0; i < 12; i++) { const a = i / 12 * TAU, r = .1 + .07 * ((i * .61) % 1) + .02 * Math.sin(t * 5 + i), x = o.x + Math.cos(a) * 1.02, z = o.z +
   Math.sin(a) * .98; m.ss.setMatrixAt(m.scia.length + i, M.makeScale(r, r * .8, r).setPosition(x, conca(x, z), z)); } m.ss.instanceMatrix.needsUpdate = true;
 if (o.u > .93 && !m.riva) { m.riva = true; const x = o.x + c * 1.3, z = o.z + s * 1.3; onda(W, x + c * .6, z + s * .6, 1.25); if (dt > 0) app.schizzi(x,
   W.lago.y + .1, z, 7, '#e6fbff', 2.2, 3); } else if (o.u < .7) m.riva = false;
}
// Le bolle in fila davanti ai due imbocchi scoppiano quando il ponte è pronto.
function scoppiaPorta(W, app) { for (const o of W.sponde) if (o.porta && !o.via) { o.via = true; app.schizzi(o.x, o.y + .3, o.z, 7, '#e4faff', 2.6, 3);
  o.m.setMatrixAt(o.i, ZERO); o.m.instanceMatrix.needsUpdate = true; } }
// I cordoli davanti al phon tremano nel vento.
function trema(W, g, t) {
 const forte = g.soffia > .02; if (!forte && !W.mosse.tremano) return; W.mosse.tremano = forte; for (const o of W.neiVento ??= W.sponde.map(o => ({ o,
   k: nelVento(o.x, o.z) })).filter(q => q.k > .12)) { if (o.o.via) continue; const k = o.k * g.soffia, a = t * 31 + o.o.i, q = o.o;
  M.compose(V.set(q.x + k * (.09 + .05 * Math.sin(a)), q.y, q.z + k * .04 * Math.cos(a * 1.3)), Q.setFromEuler(E.set(q.rx, q.ry, q.rz - k * (.22 + .1 *
    Math.sin(a * .9)))), S1.setScalar(q.s * (1 + .06 * k * Math.sin(a * 1.1)))); q.m.setMatrixAt(q.i, M); q.m.instanceMatrix.needsUpdate = true; }
}

function muovi(W, g, dt, t, app) {
 // il rubinetto è aperto da quando comincia il secondo giro finché il ponte è fatto; poi si riapre ogni tanto, quando lo dice l'evento del gioco
 const m = W.mosse, b = RUBINETTO.bocca, a0 = g.sale == null ? 0 : smooth(g.sale / .35) * (g.apre == null ? 1 : 1 - smooth((g.apre - 2.4) / .5)), evento =
   g.sale == null ? 0 : smooth((g.sale - .3) / .3) * (g.apre == null ? 1 : 1 - smooth((g.apre - 2.6) / .6)), F = Math.max(evento, g.flusso?.livello || 0),
     apre = Math.max(a0, g.flusso ? smooth((g.flusso.eta - g.flusso.avviso + .7) / .5) * (1 -
   smooth((g.flusso.eta - g.flusso.avviso - g.flusso.dura + .5) / .5)) : 0);
 m.apre += (apre - m.apre) * Math.min(1, dt * 9); m.manopole.forEach((q, i) => { q.rotation.y = m.apre * (i ? -2.3 : 2.3); }); W.agita.value += (F -
   W.agita.value) * Math.min(1, dt * 3);
 const k = g.acqua; Object.assign(W.lago, specchio(k), { y: livello(k) }); W.specchioAcqua.position.set(SCARICO.x * (1 - k), W.lago.y - LIVELLO, SCARICO.z * (
   1 - k)); W.specchioAcqua.scale.set(k, 1, k); W.getto.value.set(b.x, W.lago.z - W.lago.r + .6, 0);
 m.getto.visible = m.velo.visible = m.spuma.visible = F > .02; if (F > .02) { m.getto.material.uniforms.ora.value = m.velo.material.uniforms.ora.value = t;
   m.getto.scale.set(.55 + .45 * F, 1, .55 + .45 * F); for (let i = 0; i < 22; i++) { const c = (t * 1.7 + i * .618) % 1, q = i * 2.4 + Math.floor(t * 1.7 +
     i * .618), d = .3 + 1.05 * c, r = (.1 + .13 * ((i * .37) % 1)) * Math.sin(Math.PI * Math.min(1, c * 1.25)) * F, x = b.x + Math.cos(q) * d, z = b.z + .1 +
       Math.sin(q) * d * .8; m.spuma.setMatrixAt(i, r > .01 ? M.makeScale(r, r, r).setPosition(x, conca(x, z) + r * .4 + .25 * Math.sin(Math.PI * c) * (1 -
         c), z) : ZERO); } m.spuma.instanceMatrix.needsUpdate = true; m.getto.material.uniforms.a.value = m.velo.material.uniforms.a.value = Math.min(1, F *
           1.6);
  if (dt > 0 && Math.random() < dt * 34) app.schizzi(b.x + (Math.random() - .5) * .6, conca(b.x, b.z) + .12, b.z + .1, 2, '#d8fbff', 2.2, 3.2, 1.15); if ((
    m.getta = (m.getta || 0) + dt) > .3) { m.getta = 0; onda(W, b.x + (Math.random() - .5), W.lago.z - W.lago.r + 1, .9); } }
 const Fp = g.aperta || g.apre > APRE.durata ? g.flusso?.livello || 0 : 0; m.fascia.visible = Fp > .03; if (m.fascia.visible) {
   m.fascia.material.uniforms.ora.value = t; m.fascia.material.uniforms.a.value = .62 * Fp; }
 galleggia(W, g, t, dt);
 // il ponte si ridisegna solo mentre cresce
 const s = g.apre, fatto = s == null ? 0 : s >= APRE.finito + .1 ? 2 : 1; if (fatto === 1 || m.ponte.fatto !== fatto) { m.ponte.stendi(u => cresciuta(u,
   fatto === 2 ? 99 : s)); m.ponte.fatto = fatto;
  if (fatto === 1 && dt > 0 && s > APRE.sale) { const u = clamp((s - APRE.sale) / (APRE.finito - APRE.sale), 0, 1), o = suTaglio(lerp(RIVE[0], RIVE[1], u));
    for (let i = 0; i < 2; i++) app.nuvola(o.x + (Math.random() - .5) * 2, LIVELLO + .3, o.z + (Math.random() - .5) * 2, 0, 0, .3, .5); app.schizzi(o.x,
      LIVELLO + .3, o.z, 2, '#ffffff', 2.4, 3.4); } }
 for (const o of m.onde) { o.t += dt; const k = o.t / 1.5; o.m.visible = k < 1; if (!o.m.visible) continue; const r = (.5 + 2.3 * Math.sqrt(k)) * o.forza, {
   x: lx, z: lz, r: lr, y: ly } = W.lago, d = Math.hypot(o.x - lx, o.z - lz); if (d + r > lr - .05) o.m.visible = d < lr && (o.forza *= .97) > .2 && d + r <
     lr + .4;
   o.m.position.set(o.x, ly + .03, o.z); o.m.scale.set(r, 1, r); o.m.material.opacity = .62 * (1 - k) ** 1.4; }
 sapone(W, g, t, app); if (g.saponetta) scivola(W, g, t, dt, app); muoviPhon(W, { soffia: g.soffia, avvio: g.avvio }, dt, t, app); trema(W, g, t); const c =
   g.batuffolo; if (c) { m.cotone.position.set(c.x, 0, c.z); m.cotone.rotation.y = -c.a; }
 // barattolo: gira attorno al bordo della base, verso il lavabo
 const B = barattoloOra(g.crollo), ax = Math.cos(VASO.a), az = Math.sin(VASO.a), px = VASO.x + ax * VASO.r, pz = VASO.z + az * VASO.r; M.makeTranslation(px,
   0, pz).multiply(M2.makeRotationAxis(V.set(az, 0, -ax), B.piega)).multiply(M2.makeTranslation(VASO.x - px, 0, VASO.z - pz)); m.vaso.matrix.copy(M);
 const e = g.crollo ?? -1, f = clamp((e - CADE.batte + .2) / .8, 0, 1); if (e < CADE.batte - .2) { m.sughero.position.set(0, VASO.h, 0).applyMatrix4(M);
   m.sughero.quaternion.setFromRotationMatrix(M); } else { m.sughero.position.set(VASO.x + ax * (4.2 + 1.6 * f) - az * 2.2 * f, .92 + 5 * f * (1 - f) * (1 -
     f), VASO.z + az * (4.2 - 1.4 * f) + ax * 2.2 * f);
  m.sughero.rotation.set(f * 7.85, 0, f * 1.5); }
 if (e >= CADE.batte && !m.crollato) { m.crollato = true; if (e < CADE.batte + .5) app.schizzi(VASO.x + ax * 3, .4, VASO.z + az * 3, 12, '#ffffff', 3, 3.4); }
 for (const o of g.perle) { M.compose(V.set(o.x, o.y, o.z), Q.setFromEuler(E.set(o.rx, 0, o.rz)), S1.setScalar(o.via ? 1e-4 : o.r)); m.perle.setMatrixAt(o.i,
   M); } m.perle.instanceMatrix.needsUpdate = true; if (g.tuffo) { onda(W, g.tuffo.x, g.tuffo.z, .5); app.schizzi(g.tuffo.x, LIVELLO + .1, g.tuffo.z, 3,
     '#d8fbff', 1.4, 3); g.tuffo = null; }
 m.aria.forEach((o, i) => { const f = (o.f + t * o.v) % 1, y = .4 + f * 7, a = o.f * 19 + t * .5; M.makeScale(o.r, o.r, o.r).setPosition(o.x + Math.sin(a) *
   .9, y, o.z + Math.cos(a * .8) * .7); m.volanti.setMatrixAt(i, f > .97 ? ZERO : M); }); m.volanti.instanceMatrix.needsUpdate = true;
}
// Sapone: la bolla scende mentre un anello segna dove cadrà; scoppia, e la chiazza resta finché non si asciuga.
function sapone(W, g, t, app) {
 const m = W.mosse, o = g.sapone; if (!o) { m.bolla.visible = m.bs.visible = false; m.chiazza.via(); m.avviso.via(); m.scoppiata = false; return; } const y0 =
   terreno(o.x, o.z), k = clamp(o.eta / o.avviso, 0, 1);
 m.bolla.visible = k < 1; if (k < 1) { const r = .95 + .05 * Math.sin(t * 6), y = y0 + r + 8.5 * (1 - k) ** 1.5; m.bolla.position.set(o.x + Math.sin(t *
   1.7) * .4 * (1 - k), y, o.z + Math.cos(t * 1.3) * .3 * (1 - k)); m.bolla.scale.set(r, r * (1 - .05 * Math.sin(t * 6)), r); const a = .92 + .08 * Math.sin(
     t * 9); m.avviso.stendi(o, o.rx * a, (o.rz + .1) * a);
   m.avviso.m.material.opacity = .6 * smooth(o.eta / .3); } else { m.avviso.via(); if (!m.scoppiata) { m.scoppiata = true; if (o.eta < o.avviso + .4) {
     app.schizzi(o.x, y0 + .7, o.z, 22, '#c8ffe6', 4, 4.6, 1.1); app.schizzi(o.x, y0 + .5, o.z, 8, '#ffffff', 3, 3.6); } } }
 const L = o.livello; m.chiazza.stendi(o, L ? o.rx * (.4 + .6 * L) : 0, o.rz * L + .02, .5 + .5 * L); m.bs.visible = L > .1; if (L > .1) { for (let i = 0; i <
   12; i++) { const a = i * 2.4, d = .35 + .6 * ((i * .37) % 1), c = Math.cos(o.a), s = Math.sin(o.a), u = Math.cos(a) * d * o.rx, v = Math.sin(a) * d * o.rz,
     x = o.x + u * c - v * s, z = o.z + u * s + v * c, r = (.08 +
   .1 * ((i * .61) % 1)) * L; M.makeScale(r, r, r).setPosition(x, terreno(x, z) + .05, z); m.bs.setMatrixAt(i, M); } m.bs.instanceMatrix.needsUpdate = true; }
}
function nuova(W) { const m = W.mosse; Object.assign(m, { apre: 0, crollato: false, scoppiata: false, tremano: false, riva: false }); for (
  const o of m.scia) o.t = 9; W.phon.caldo = 0; m.ponte.fatto = null; for (const o of m.onde) o.t = VIA; W.agita.value = 0; }
return { cresciuta, prepara, onda, scoppiaPorta, muovi, nuova };
})();

B.mondo = (() => {
const { Fab, col, mat, semina, caso } = A.fab;
const { clamp, lerp, smooth } = A.base;
const { cordoli } = A.cordoli;
const { TAU, palla, tubo, tondo, solido, mattone, rientra } = A.forme;
const Arte = B.arte;
const Mosse = B.mosse;
const { posaCordoli } = B.cordoli;
const { CROMO, BIANCO, ACCIAIO, BLU, su, bianco, scala, pelle, fioc, adagia, dischetto, materialeBolle, FORME } = B.pezzi;
const { PIANO, PARETE, SUOLO, LATO, LAVABO, ACQUA, SCARICO, RIVA, FONDO, LIVELLO, LABBRO, DENTRO, raggio, conca, SPAZZOLA, SETOLE, altaSpazzola,
  mezzaSpazzola, SPUGNA, COTONE, POZZA, FIOC, FIOC2, TELO, altoTelo, SAPONI, FLACONI, RUBINETTO, PETTINE, DENTIFRICIO, PIANTA, PARTENZA, LUMI, fuoriDa,
    lungoSpazzola, SAPONETTA, mezzaSpugna, altaSpugna } = B.pista;
// Il bagno sulla mappa finale del proprietario: piastrelle verde acqua, il lavabo con l'acqua e lo scarico, lo spazzolino che fa da ponte, l'asciugamano
// steso sul labbro, spugna, cotone e saponette lungo la strada; attorno, flaconi, pettine, dentifricio, pianta e specchio.
// Un materiale con il velo della strada steso sopra, guardando dall'alto.
function conVelo(W, m) {
 const K = Arte.VELO, un = W.velo ??= { velo: { value: Arte.velo() }, vk: { value: new T.Vector4(K.x0, K.z0, 1 / (K.x1 - K.x0), 1 / (K.z1 - K.z0)) } };
 m.onBeforeCompile = s => { Object.assign(s.uniforms, un); s.vertexShader = 'varying vec3 vP;\n' + s.vertexShader.replace('#include <begin_vertex>',
   '#include <begin_vertex>\nvP=position;');
  s.fragmentShader = 'varying vec3 vP;uniform sampler2D velo;uniform vec4 vk;\n' + s.fragmentShader.replace('#include <color_fragment>',
    `#include <color_fragment>
  {vec2 q=(vP.xz-vk.xy)*vk.zw;vec4 v=texture2D(velo,vec2(q.x,1.-q.y));vec3 c=pow(v.rgb/max(v.a,.004),vec3(2.2));diffuseColor.rgb=mix(diffuseColor.rgb,c,v.a);}`); }; return m;
}
const qui = (o, y = 0) => mat(o.x, y, o.z, -(o.a || 0)), NERO = col('#16202c');

function costruisci(W) {
 W.mat.cromo.envMapIntensity = 1.35; W.mat.cromo.roughness = .13; W.mat.lucido.roughness = .2;
 const c = { W, S: W.S, FO: W.FO, FL: W.FL, FC: W.FC, FN: W.FN, metti: W.metti, schiuma: new Fab }; semina(47); piastrelle(c); mobile(c); parete(c); lavabo(
   c); acqua(c);
 spazzolino(c); telo(c); spugna(c); cotone(c); piccole(c); saponi(c); flaconi(c); pettine(c); dentifricio(c); pianta(c); lumi(c); Mosse.prepara(W);
 const bolle = W.bolle = materialeBolle(), perle = new T.MeshStandardMaterial({ vertexColors: true, roughness: .12, metalness: .05 });
 cordoli(W, posaCordoli().pezzi, FORME, { bolla: bolle, bolle, grappolo: bolle, perla: perle }, '#c9f4ff', o => o.sapone);
}

// --- il ripiano: ogni piastrella è un pezzo con il bordo smussato e la fuga attorno, un filo diversa dalle altre. Dove c'è il lavabo sono tagliate.
const TAGLIATA = .975;
function piastrelle({ W, metti }) {
 const F = new Fab, V = ['#4aa6a4', '#56b3ad', '#5dbbb3', '#52aeb1', '#4ca2ab', '#63bcb2'].map(c => col(c)), FUGA = col('#277f8d'), g = .05, s = .17, fondo =
   -.055;
 const fuori = (x, z) => { const r = raggio(x, z); return r >= TAGLIATA ? [x, z] : [LAVABO.x + (x - LAVABO.x) * TAGLIATA / r, LAVABO.z + (z - LAVABO.z) *
   TAGLIATA / r]; };
 for (let i = -2; i < 14; i++) for (let j = -1; j < 9; j++) {
  const x0 = .8 + i * LATO, z0 = 1.42 + j * LATO, X0 = Math.max(PIANO.x0, x0), X1 = Math.min(PIANO.x1, x0 + LATO), Z0 = Math.max(PIANO.z0, z0), Z1 = Math.min(
    PIANO.z1,
    z0 + LATO); if (X1 - X0 < .6 || Z1 - Z0 < .6) continue;
  const angoli = [[X0, Z0], [X1, Z0], [X1, Z1], [X0, Z1], [(X0 + X1) / 2, Z0], [(X0 + X1) / 2, Z1], [X0, (Z0 + Z1) / 2], [X1, (Z0 + Z1) / 2]].map(q => raggio(
    ...q));
  if (Math.max(...angoli) < TAGLIATA) continue; const n = Math.min(...angoli) < 1.02 ? 9 : 1, tinta = scala(V[Math.floor(caso() * 6)], .93 + caso() * .12),
    storta = [(caso() - .5) * .03, 1, (caso() - .5) * .03];
  const passi = (a, b) => [a, a + g, a + g + s, ...Array.from({ length: n - 1 }, (_, k) => lerp(a + g + s, b - g - s, (k + 1) / n)), b - g - s, b - g, b];
  const xs = passi(X0, X1), zs = passi(Z0, Z1), alto = (k, L) => k < 2 || k > L.length - 3 ? fondo : 0;
  const P = (a, b) => { const [x, z] = fuori(xs[a], zs[b]); return [x, Math.min(alto(a, xs), alto(b, zs)), z]; };
  const C = (a, b) => { const y = Math.min(alto(a, xs), alto(b, zs)); return y < 0 ? FUGA : scala(tinta, 1.1 - .2 * ((xs[a] - X0) / LATO * .35 + (zs[b] -
    Z0) / LATO * .65)); };
  for (let a = 0; a < xs.length - 1; a++) for (let b = 0; b < zs.length - 1; b++) {
   if ([[a, b], [a + 1, b], [a + 1, b + 1], [a, b + 1]].every(([p, q]) => raggio(xs[p], zs[q]) < TAGLIATA)) continue;
   const A = P(a, b), B = P(a + 1, b), D = P(a + 1, b + 1), E = P(a, b + 1), cima = a > 1 && b > 1 && a < xs.length - 3 && b < zs.length - 3, N = cima ?
     storta : null;
   if (N) { F.tri(A, E, D, C(a, b), C(a, b + 1), C(a + 1, b + 1), N, N, N); F.tri(A, D, B, C(a, b), C(a + 1, b + 1), C(a + 1, b), N, N, N); }
   else { const bordo = a > 0 && b > 0 && a < xs.length - 2 && b < zs.length - 2, f = bordo ? scala(tinta, 1.28) : FUGA; F.tri(A, E, D, f); F.tri(A, D, B, f);
     } }
 }
 metti(F.geo(), conVelo(W, new T.MeshPhysicalMaterial({ vertexColors: true, roughness: .4, metalness: 0, clearcoat: .45, clearcoatRoughness: .12,
   envMapIntensity: .5 })), {
   ombra: false });
}

// --- il mobile sotto il ripiano: il bordo tondo di pietra chiara, i cassetti con le maniglie, e giù il pavimento a mosaico con il tappeto
function mobile({ W, S, FO, FL, FC, metti }) {
 const { x0, x1, z0, z1 } = PIANO, L = x1 - x0, xm = (x0 + x1) / 2, zm = (z0 + z1) / 2, PI = col('#c9f3ea'), LE = col('#2a7c92'), n = 10;
 FL.prisma(mat(xm, 0, z1 - .5, Math.PI / 2), [[.5, -.9], [.6, -.9], ...Array.from({ length: n + 1 }, (_, i) => { const a = -Math.PI / 2 + i / n * Math.PI;
   return [-.5 - Math.cos(a) * .55, -.42 + Math.sin(a) * .48]; }).reverse().map(([x, y]) => [x, y])].reverse(), L + .4, PI, { ao: .72 });
 for (const s of [-1, 1]) FL.box(mat(s < 0 ? x0 - .1 : x1 + .1, -.9, zm), .6, .93, z1 - z0, PI, { ao: .6 });
 // solo la faccia davanti e i due fianchi: in mezzo c'è posto per la conca del lavabo
 FO.box(mat(xm, SUOLO + 1.1, z1 - 1.6), L - 1.2, -SUOLO - 2, .5, LE, { ao: .42, su: .6 }); for (const e of [-1, 1]) FO.box(mat(xm + e * (L / 2 - .9), SUOLO +
   1.1, zm - .6), .5, -SUOLO - 2, z1 - z0 - 2, LE, {
   ao: .42 }); FO.box(mat(xm, SUOLO, zm - 1.6), L - 4, 1.2, z1 - z0 - 5, NERO);
 for (let i = 0; i < 4; i++) { const x = x0 + 1.4 + (L - 2.8) * (i + .5) / 4; for (let j = 0; j < 2; j++) { const y = -4.55 - j * 4.75;
   FO.da(mat(x, y, z1 - 1.35, 0, Math.PI / 2), mattone((L - 2.8) / 4 - .4, 4.4, .42, .25, .1).translate(0, 0, 0), scala(LE, 1.12 - j * .1), { ao: .85,
     su: 1.15 });
   FC.da(mat(x, y + .5, z1 - .42), new T.CylinderGeometry(.17, .17, 5.4, 12).rotateZ(Math.PI / 2), CROMO); for (const s of [-1, 1]) FC.da(mat(x + s * 2.4, y +
     .5,
     z1 - .7), new T.CylinderGeometry(.12, .12, .6, 8).rotateX(Math.PI / 2), CROMO); } }
 const m = Arte.mosaico(); m.repeat.set(26, 22); const p = metti(new T.PlaneGeometry(330, 260).rotateX(-Math.PI / 2), new T.MeshStandardMaterial({ map: m,
   roughness: .5 }), { ombra: false }); p.position.set(40, SUOLO, 40);
 // tappeto tondo e peloso, e un paio di ciabatte: si vedono nella panoramica
 const f = new Fab, C = [col('#ffd9e2'), col('#ff9fb4')]; for (let k = 0; k < 9; k++) f.da(mat(0, .15, 0), new T.TorusGeometry(1.1 + k * 1.35, .78, 6,
   36).rotateX(
   Math.PI / 2).scale(1, .62, 1), C[k % 3 === 2 ? 1 : 0], { ao: .7, su: 1.05 }); f.da(mat(0, .2, 0), palla(1, .5, 1, 18, 8), C[1]);
 const t = metti(f.geo(), new T.MeshStandardMaterial({ vertexColors: true, roughness: 1 }), { ombra: false }); t.position.set(30, SUOLO, 69);
 const c = new Fab, R = col('#38c0b4'); for (const s of [-1, 1]) { const q = mat(s * 2.4, 0, 0, s * .12); c.da(q, solido(tondo(3.4, 8.6, 1.7), .7, .2), scala(
   R, .7),
   { ao: .7 }); c.da(su(q, 0, .5, -1.7), palla(1.75, 1.5, 2.5, 20, 12), (x, y) => y < -.2 ? scala(R, .6) : R, { ao: .7, su: 1.1 }); }
 const z = metti(c.geo(), W.mat.opaco, { ombra: false }); z.position.set(56, SUOLO, 66); z.rotation.y = 2.7;
}

// --- la parete: piastrelle chiare, lo specchio con la cornice cromata e le sue sei lampadine
function parete({ W, FN, metti }) {
 const F = new Fab, A = col('#8ed6d0'), g = .06; for (let i = -9; i < 18; i++) for (let j = -3; j < 7; j++) { const x = i * LATO + .8, y = j * LATO * .5, l =
   LATO,
   h = LATO * .5, k = .9 + caso() * .16, z = PARETE, dx = j % 2 ? l / 2 : 0, c = scala(A, k), P = (a, b, e) => [x + dx + a, y + b, z + e];
   F.quad(P(g, g, .1), P(l - g, g, .1), P(l - g, h - g, .1), P(g, h - g, .1), scala(c, .92), scala(c, 1.06)); }
 metti(F.geo(), W.mat.lucido, { ombra: false }); const f = metti(new T.PlaneGeometry(260, 60), new T.MeshStandardMaterial({ color: '#4b98a3',
   roughness: .8 }), {
   ombra: false }); f.position.set(40, 10, PARETE);
 const x0 = 2.2, x1 = 77.8, y0 = 1.05, y1 = 19, m = metti(new T.PlaneGeometry(x1 - x0, y1 - y0), new T.MeshStandardMaterial({ map: Arte.vetro(), roughness: .08,
   metalness: .35, envMapIntensity: .9 }), { ombra: false }); m.position.set((x0 + x1) / 2, (y0 + y1) / 2, PARETE + .28);
 const K = new Fab, R = (y, h) => K.da(mat((x0 + x1) / 2, y, PARETE + .3), mattone(x1 - x0 + .9, .5, h, .2, .08), CROMO, { ao: .75 }); R(y0 - .34, .42); R(
   y1 - .08, .42);
 for (const x of [x0 - .2, x1 + .2]) K.da(mat(x, (y0 + y1) / 2, PARETE + .3), new T.CylinderGeometry(.24, .24, y1 - y0 + .4, 12), CROMO);
 for (const x of [186, 387, 588, 3012, 3213, 3414]) { const X = x / 45; K.da(mat(X, y1 - 1.5, PARETE + .5), new T.CylinderGeometry(.75, .95, .4, 24).rotateX(
   Math.PI / 2), CROMO); FN.da(mat(X, y1 - 1.5, PARETE + 1.35), palla(.86, .86, .86, 18, 12), [2.1, 1.85, 1.35]); }
 metti(K.geo(), W.mat.cromo, { ombra: false }); // la luce arriva da dietro: la sua ombra taglierebbe la strada
}

// --- il lavabo: un solo guscio di ceramica, dal labbro allo scarico. Le normali vengono dalla forma, così la conca è liscia.
function lavabo({ W, FC, FO, metti }) {
 const n = 176, p = [], c = [], q = [], ix = [], e = .02, W0 = col('#e9f3f5'), AZ = col('#cfe6ee'), BL = col('#7dbdd6'), h = (x, z) => conca(x, z);
 const colore = (x, z) => { const ro = raggio(x, z), y = h(x, z), k = smooth((LABBRO - y) / 2.4), d = Math.hypot(x - ACQUA.x, z - ACQUA.z);
   let v = W0.map((a, i) => lerp(a, AZ[i], k * .55)); if (ro < DENTRO) { const ang = smooth((DENTRO - ro) / .1) * smooth((ro - .5) / .3) * .34;
     v = v.map((a, i) => lerp(a, BL[i], ang)); } if (d < ACQUA.r) v = v.map((a, i) => lerp(a, BL[i], .35 * smooth((ACQUA.r - d) / 3))); return v; };
 // gli anelli: ellissi sul labbro, poi si stringono fino al cerchio dell'acqua, poi cerchi attorno allo scarico. Così la riva è una linea pulita
 const elle = r => a => [LAVABO.x + Math.cos(a) * LAVABO.rx * r, LAVABO.z + Math.sin(a) * LAVABO.rz * r], cerchio = r => a => [ACQUA.x + Math.cos(a) * r,
   ACQUA.z + Math.sin(a) * r];
 const fra = (A, B, k) => a => { const u = A(a), w = B(a); return [lerp(u[0], w[0], k), lerp(u[1], w[1], k)]; }, giu = k => a => { const u = cerchio(ACQUA.r -
   .5)(a); return [lerp(SCARICO.x, u[0], k), lerp(SCARICO.z, u[1], k)]; };
 const R = [...[1, .992, .982, .97, .958, .946, .935, DENTRO].map(elle), ...[.03, .07, .12, .18, .25, .33, .42, .52, .63, .74, .85, .94].map(k => fra(elle(
   DENTRO), cerchio(ACQUA.r + .35), k)), ...[.35, .18, .06, 0, -.06, -.18, -.5].map(
   k => cerchio(ACQUA.r + k)), ...[.9, .78, .65, .52, .4, .28, .16, .07].map(giu)];
 R.forEach((f, k) => { for (let i = 0; i < n; i++) { const [x, z] = f(i / n * TAU), N = [-(h(x + e, z) - h(x - e, z)) / (2 * e), 1, -(h(x, z + e) - h(x, z -
   e)) / (2 * e)], l = Math.hypot(...N);
   p.push(x, k ? h(x, z) : -.05, z); q.push(N[0] / l, N[1] / l, N[2] / l); c.push(...colore(x, z));
   if (k) { const A = (k - 1) * n + i, B = (k - 1) * n + (i + 1) % n; ix.push(A, A + n, B, B, A + n, B + n); } } });
 const o = p.length / 3; p.push(SCARICO.x, FONDO, SCARICO.z); q.push(0, 1, 0); c.push(...colore(SCARICO.x, SCARICO.z)); for (let i = 0; i < n; i++) ix.push(
   o - n + i, o, o - n + (i + 1) % n);
 const g = new T.BufferGeometry(); for (const [k, a] of [['position', p], ['normal', q], ['color', c]]) g.setAttribute(k, new T.Float32BufferAttribute(a, 3));
   g.setIndex(ix);
 W.ceramica = conVelo(W, new T.MeshPhysicalMaterial({ vertexColors: true, roughness: .3, clearcoat: .6, clearcoatRoughness: .08, envMapIntensity: .42 }));
   metti(g, W.ceramica);
 // il filo scuro del sigillante attorno al labbro: copre l'incontro con le piastrelle e disegna il contorno del lavabo
 { const F = new Fab, D0 = col('#1f6f80'), s = 200, a = (i, r, y) => [LAVABO.x + Math.cos(i / s * TAU) * (LAVABO.rx * r[0] + r[1]), y, LAVABO.z + Math.sin(
   i / s * TAU) * (LAVABO.rz * r[0] + r[1])];
   for (let i = 0; i < s; i++) F.quad(a(i, [1, .13], .012), a(i + 1, [1, .13], .012), a(i + 1, [.992, 0], .034), a(i, [.992, 0], .034), D0); const g = F.geo(
     ); metti(g, new T.MeshStandardMaterial({ vertexColors: true, roughness: .7, side: T.DoubleSide }), {
   ombra: false }); }
 // la piletta sul fondo: anello cromato, griglia a petali, vite al centro
 const y = FONDO + .02, m = mat(SCARICO.x, y, SCARICO.z); FC.tornio(m, [[0, .02], [1.62, .05], [1.7, .12], [1.95, .14], [2.05, .06], [2.1, 0]].reverse(), 44,
   CROMO, { ao: .8 });
 for (let i = 0; i < 9; i++) { const a = i / 9 * TAU; FO.da(su(m, Math.cos(a) * 1.05, .09, Math.sin(a) * 1.05), new T.CylinderGeometry(.24, .24, .02, 14),
   col('#0b2a3a')); }
 FC.da(su(m, 0, .1, 0), palla(.42, .12, .42, 18, 8), CROMO);
}

// --- l'acqua: trasparente vicino a riva, blu verso lo scarico, con riflessi che scorrono. Le onde le muove `mosse.js`.
function acqua({ W, metti }) {
 const n = 176, G = [1.012, .994, .978, .955, .91, .85, .77, .67, .55, .42, .28, .14], p = [], c = [], ix = [], RI = col('#b9fbff'), CH = col('#35d3ee'), PR =
   col('#0a86cc');
 const punto = (x, z, r) => { const pr = clamp((LIVELLO - conca(x, z)) / (LIVELLO - FONDO), 0, 1), k = smooth(pr * 1.15), v = RI.map((a, i) => lerp(lerp(a,
   CH[i], smooth(pr *
   5)), PR[i], k)); p.push(x, LIVELLO, z); c.push(...(r > .99 ? [1, 1.15, 1.18] : v), r > .99 ? .85 : lerp(.62, .88, smooth(pr * 1.6))); };
 G.forEach((r, k) => { for (let i = 0; i < n; i++) { const a = i / n * TAU; punto(ACQUA.x + Math.cos(a) * ACQUA.r * r, ACQUA.z + Math.sin(a) * ACQUA.r * r, r);
   if (k) { const A = (k - 1) * n + i, B = (k - 1) * n + (i + 1) % n; ix.push(A, A + n, B, B, A + n, B + n); } } });
 const o = p.length / 3; punto(ACQUA.x, ACQUA.z, 0); for (let i = 0; i < n; i++) ix.push(o - n + i, o, o - n + (i + 1) % n);
 const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('color', new T.Float32BufferAttribute(c, 4));
   g.setAttribute('normal', new T.Float32BufferAttribute(p.map((_, i) => i % 3 === 1 ? 1 : 0), 3)); g.setIndex(ix);
 W.onde = { value: 0 }; W.agita = { value: 0 }; W.getto = { value: new T.Vector3(RUBINETTO.x, ACQUA.z - ACQUA.r + .6, 0) };
 const M = W.mAcqua = new T.MeshPhysicalMaterial({ vertexColors: true, transparent: true, roughness: .06, clearcoat: 1, clearcoatRoughness: .03,
   envMapIntensity: 1.25,
   depthWrite: false });
 M.onBeforeCompile = s => { Object.assign(s.uniforms, { ora: W.onde, agita: W.agita, getto: W.getto }); s.vertexShader = 'varying vec3 vP;\n' +
   s.vertexShader.replace(
   '#include <begin_vertex>', '#include <begin_vertex>\nvP=(modelMatrix*vec4(position,1.)).xyz;');
  s.fragmentShader = 'varying vec3 vP;uniform float ora,agita;uniform vec3 getto;\n' + s.fragmentShader.replace('#include <color_fragment>',
    `#include <color_fragment>
  {vec2 q=vP.xz+.35*vec2(sin(vP.z*1.1+ora*.7),cos(vP.x*.9-ora*.6));float a=abs(sin(q.x*1.05+sin(q.y*.8+ora*.5)*1.3+ora*.25)),b=abs(sin(q.y*1.25-sin(q.x*.7-ora*.4)*1.4-ora*.3));
  float r=pow(1.-min(a,b),9.)*(.35+.65*smoothstep(-.3,.8,sin(q.x*.6-q.y*.5+ora*.35)));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.8,1.08,1.15),r*.55);diffuseColor.a=max(diffuseColor.a,r*.8);}`)
   .replace('#include <normal_fragment_begin>', `#include <normal_fragment_begin>
  {vec2 q=vP.xz;vec2 d=vec2(cos(q.x*2.1+ora*1.6+sin(q.y*1.7-ora*.9)*1.4),cos(q.y*2.4-ora*1.3+sin(q.x*1.5+ora*.7)*1.6))*(.055+.05*agita);
  vec2 e=q-getto.xy;float l=length(e);d+=e/max(l,.05)*cos(l*5.-ora*13.)*.28*agita*exp(-l*.42);
  normal=normalize(normal+(viewMatrix*vec4(d.x,0.,d.y,0.)).xyz);nonPerturbedNormal=normal;}`); };
 const m = metti(g, M, { ombra: false }); m.renderOrder = 1; W.specchioAcqua = m;
}

// --- lo spazzolino: due rampe a ventaglio scanalate, il manico con la presa di gomma, il collo, la testina con le setole
function spazzolino({ FO, FL }) {
 const m = mat(SPAZZOLA.x, 0, SPAZZOLA.z, -SPAZZOLA.a), L = SPAZZOLA.lungo, H = SPAZZOLA.alto, GU = col('#ff6b57'), AV = col('#f3e7cc'), OM = col('#a9b3ac');
 for (const [u0, u1] of [[SPAZZOLA.entra + .002, SPAZZOLA.da + .004], [SPAZZOLA.fino - .004, .998]]) { const n = 34, S = Array.from({ length: n + 1 }, (_,
   i) => { const u = lerp(u0, u1, i / n),
   w = mezzaSpazzola(u), y = altaSpazzola(u), x = u * L, b = Math.min(.07, y * .5); return [[x, 0, -w - .03], [x, y - b, -w], [x, y, -w + b], [x, y, w - b], [
     x, y - b, w], [x, 0, w + .03]]; });
   const cima = i => { const u = lerp(u0, u1, i / n), k = Math.abs(((u - (u0 < .5 ? 0 : u0)) * L / .62) % 1) < .2 && altaSpazzola(u) > .1; return k ? OM : AV;
     };
   pelle(FL, m, S, (i, j) => j === 0 || j === 5 ? scala(OM, .62) : j === 1 || j === 4 ? scala(AV, 1.06) : cima(i), false);
   const t = u0 < .5 ? n : 0, Q = S[t].map(p => FL.v3(m, p)); for (let k = 1; k < 5; k++) t ? FL.tri(Q[0], Q[k + 1], Q[k], scala(OM, .8)) : FL.tri(Q[0], Q[k],
     Q[k + 1], scala(OM, .8)); }
 // le due guide: cordoncini di gomma corallo che si stringono fino al manico
 for (const s of [-1, 1]) { const P = Array.from({ length: 16 }, (_, i) => { const u = lerp(SPAZZOLA.entra + .008, SPAZZOLA.stretta + .012, i / 15); return [
   u * L, altaSpazzola(u) + .13, s * (mezzaSpazzola(u) + .02)]; });
   FL.da(m, tubo(P, .16, 44, 10), GU, { ao: .85, su: 1.1 }); for (const q of [P[0], P[15]]) FL.da(su(m, ...q), palla(.16, .16, .16, 10, 8), GU); }
 const A = SPAZZOLA.da - .012, B = SPAZZOLA.fino + .012, n = 120, mezza = t => { const w = t < .27 ? 1.12 + .07 * smooth(t / .27) : t < .49 ? 1.19 : t < .76 ?
   1.19 - .13 * smooth((t -
   .49) / .27) : 1.06 + .1 * smooth((t - .76) / .1), c = .95 / ((B - A) * L), k = t < c ? (c - t) / c : t > 1 - c ? (t - 1 + c) / c : 0; return w * Math.sqrt(
     Math.max(.0004, 1 - k * k)); };
 const VE = col('#16b0b4'), VS = col('#0c7f8e'), CH = col('#8fe3da'), BI = col('#dff5f2'), GO = col('#114a5c');
 const S = Array.from({ length: n + 1 }, (_, i) => { const t = i / n, w = mezza(t), x = lerp(A, B, t) * L, g = .62; return [[-1, -.42], [-.92, -.13], [-.76,
   0], [0, 0], [.76, 0], [.92, -.13],
   [1, -.42], [.8, -g], [0, -g - .06], [-.8, -g]].map(([k, y]) => [x, H + y * Math.min(1, w * 2), k * w]); });
 const tinta = t => t > .765 ? BI : t > .56 ? CH.map((v, i) => lerp(VE[i], v, smooth((t - .56) / .05))) : VE;
 pelle(FL, m, S, (i, j) => { const t = i / n, c = tinta(t); return j > 6 ? scala(c, .34) : j === 0 || j === 6 ? scala(c, t > .6 ? .7 : .6) : j === 1 || j ===
   5 ? scala(c, 1.12) : c; });
 const x = t => lerp(A, B, t) * L; // la presa di gomma con le costole chiare
 FO.da(su(m, x(.29), H + .002, 0), mattone(x(.5) - x(.08), 1.5, .012, .72, .004, 10), GO); for (let i = 0; i < 11; i++) { const u = .23 + i * .032, X = u * L;
   FL.da(su(m, X, H - .05,
   0, .16), mattone(.2, 1.08 - .22 * Math.abs(i - 5) / 5, .1, .1, .04, 5), i % 2 ? col('#5fe0d6') : col('#9cf3e6')); }
 FL.da(su(m, x(.62), H + .002, 0), new T.CircleGeometry(.42, 5).rotateX(-Math.PI / 2).scale(3.4, 1, .62), col('#fbffff'));
 // le setole: ciuffi corti e fitti, blu fuori e bianchi dentro
 const s0 = SETOLE.da * L, s1 = SETOLE.fino * L, nx = 11, BL = col('#159fc4'), CE = col('#8fe9e6'); FO.da(su(m, (s0 + s1) / 2, H - .02, 0), mattone(s1 - s0 +
   .1, 1.72, .04, .8, .01, 8), col('#8fc9d2'));
 for (let i = 0; i < nx; i++) for (let j = -3; j <= 3; j++) { const X = lerp(s0 + .16, s1 - .16, i / (nx - 1)), Z = j * .24 + (i % 2 ? .06 : -.06), k =
   Math.hypot((i / (nx - 1) - .5) * 2.05, j / 3.3);
   if (k > 1.12) continue; FO.cil(su(m, X, H, Z), .085, .075, SETOLE.alte - (k > .75 ? 0 : .012), 7, k > .75 ? BL : (i + j) % 2 ? BIANCO : CE, { ao: .7,
     su: 1.15 }); }
}

// --- l'asciugamano piegato sul labbro del lavabo: si sale sul bordo arrotolato e si salta. Rosso, con due righe color crema e la frangia
function telo({ metti }) {
 const { l, w, lancio } = TELO, R = col('#e8433f'), RS = col('#b92a34'), CR = col('#ffe9cf'), nv = 26, pr = [], piega = .17;
 // profilo lungo `u`: [u, quota sopra il tessuto, tratto]; dopo il bordo arrotolato si scende sullo strato di sotto
 for (let i = 0; i <= 40; i++) pr.push([lerp(-l / 2, lancio - .32, i / 40), 0]); for (let i = 1; i <= 8; i++) { const a = i / 8 * Math.PI * .5; pr.push([
   lancio - .32 + Math.sin(a) * .34, -.34 *
   (1 - Math.cos(a))]); } pr.push([lancio + .02, -.6]); for (let i = 0; i <= 10; i++) pr.push([lerp(lancio + .06, l / 2, i / 10), 0]);
 const p = [], uv = [], c = [], ix = [], base = altoTelo(lancio - .34, 0); pr.forEach(([u, d], i) => { for (let j = 0; j <= nv + 4; j++) {
   const k = clamp((j - 2) / nv, 0, 1), v = (k - .5) * w, sotto = j < 1 || j > nv + 3, fianco = j < 2 || j > nv + 2, o = fuoriDa(TELO, u, v * (fianco ?
     1.008 : 1)), g = conca(o.x, o.z);
   const dopo = u > lancio, alto = dopo && d === 0 ? altoTelo(u, v) : d < 0 && u > lancio - .34 ? Math.max(g + .1, altoTelo(lancio - .34, v) + d) : altoTelo(
     u, v);
   p.push(o.x, sotto ? g + .01 : fianco ? alto - .1 : alto, o.z); uv.push(u * .55, v * .55 + (sotto ? .2 : fianco ? .1 : 0));
   const riga = [[-2.75, .11], [-2.42, .2], [2.6, .16]].some(([q, m]) => Math.abs(u - q) < m), ombra = (sotto ? .45 : fianco ? .8 : 1) * (dopo && d === 0 &&
     u < lancio + .5 ? lerp(.5, 1,
     (u - lancio) / .5) : 1); c.push(...scala(riga ? CR : (d < -.1 ? RS : R), ombra)); } if (i) { const q = nv + 5; for (let j = 0; j < q - 1; j++) {
       const A = (i - 1) * q + j, B = A + q;
       ix.push(A, A + 1, B, A + 1, B + 1, B); } } });
 const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
   g.setAttribute('color',
   new T.Float32BufferAttribute(c, 3)); g.setIndex(ix); g.computeVertexNormals(); const t = Arte.riccioli(); metti(g, new T.MeshStandardMaterial({
     vertexColors: true, map: t, bumpMap: t,
     bumpScale: 1.6, roughness: 1, side: T.DoubleSide }));
 const f = new Fab, N = 60; for (const s of [-1, 1]) for (let i = 0; i < N; i++) { const v = (i / (N - 1) - .5) * (w - .16), u = s * (l / 2 + .1), o =
   fuoriDa(TELO, u, v), y = conca(o.x, o.z);
   f.da(mat(o.x, y + .05, o.z, -TELO.a + (caso() - .5) * .5), new T.BoxGeometry(.3, .045, .06), scala(CR, .8 + caso() * .25)); } metti(f.geo(),
     new T.MeshStandardMaterial({
     vertexColors: true, roughness: 1 })); void piega; void base;
}

// --- la spugna: due lobi, i bordi tondi e i pori veri; è bagnata, con la schiuma che le è rimasta addosso
function spugna({ metti, schiuma }) {
 const nu = 56, nv = 26, p = [], uv = [], c = [], ix = [], G = [1, 1, 1], { l, w, h } = SPUGNA; for (let i = 0; i <= nu; i++) { const u = -Math.cos(i / nu *
   Math.PI) * l / 2 * .9995, b = mezzaSpugna(u); for (let j = 0; j <= nv; j++) {
   const v = Math.sin((j / nv - .5) * Math.PI) * b, e = fuoriDa(SPUGNA, u, v), y = altaSpugna(u, v), k = lerp(.62, 1.04, smooth(y / h * 1.1)); p.push(e.x,
     conca(e.x, e.z) + y + .004, e.z); uv.push(u / l + .5, .5 - v / w); c.push(...G.map(q => q * k));
   if (i && j) { const D = i * (nv + 1) + j, C = D - nv - 1; ix.push(C - 1, C, D, C - 1, D, D - 1); } } }
 const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
   g.setAttribute('color', new T.Float32BufferAttribute(c, 3)); g.setIndex(ix); g.computeVertexNormals();
 const { tinta, pori } = Arte.spugna(); metti(g, new T.MeshStandardMaterial({ vertexColors: true, map: tinta, bumpMap: pori, bumpScale: 3.2, roughness: .92 }));
 for (const [u0, v0, n, q] of [[2.35, -1.1, 13, .85], [-2.6, 1.15, 9, .6], [3.2, .9, 6, .45]]) for (let i = 0; i < n; i++) { const a = i * 2.4, d = q *
   Math.sqrt(i / n), u = u0 + Math.cos(a) * d, v = v0 + Math.sin(a) * d * .8, e = fuoriDa(SPUGNA, u, v), r = .09 + .14 * ((i * .618) % 1) * (1 - d / q * .5);
   if (altaSpugna(u, v)) schiuma.da(mat(e.x, conca(e.x, e.z) + altaSpugna(u, v) - .02, e.z), new T.SphereGeometry(r, 10, 5, 0, TAU, 0, Math.PI / 2), [1, 1,
     1]); }
}
function cotone({ FO }) { dischetto(FO, COTONE[0]); dischetto(FO, COTONE[2]); }

// --- traguardo a scacchi, pozza d'acqua, cotton fioc
function piccole({ W, FO, FL, metti }) {
 const a = PARTENZA, l = .5, B = col('#fbffff'), N = col('#16283a'), c = Math.cos(a.a), s = Math.sin(a.a), P = (u, v, y = .012) => [a.x + u * c - v * s, y,
   a.z + u * s + v * c];
 for (let i = 0; i < 2; i++) for (let j = 0; j < 10; j++) { const u = (i - .5) * l, v = (j - 4.5) * l, q = l / 2; FO.quad(P(u - q, v + q), P(u + q, v + q), P(
   u + q, v - q), P(u - q, v - q), (i + j) % 2 ? B : N); }
 for (const v of [-1, 1]) { const [x, , z] = P(0, v * 3.05); FL.da(mat(x, 0, z, -a.a), mattone(1.3, .42, .22, .2, .08), col('#ffb52e')); }
 fioc(FL, qui(FIOC), FIOC); fioc(FL, qui(FIOC2), FIOC2, col('#4bb8ee'));
 const n = 64, p = [], ix = [], G = [[0, .045], [.7, .043], [.9, .034], [.98, .014], [1, .004]]; G.forEach(([k, h], j) => { for (let i = 0; i < n; i++) {
   const b = i / n * TAU, r = k * (1 + .09 * Math.sin(b * 3 +
   .7) + .055 * Math.cos(b * 5)), e = fuoriDa(POZZA, Math.cos(b) * r * POZZA.l / 2, Math.sin(b) * r * POZZA.w / 2); p.push(e.x, h, e.z); if (j) { const A = (
     j - 1) * n + i, C = (j - 1) * n + (i + 1) % n;
     ix.push(A, A + n, C, C, A + n, C + n); } } }); const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3));
       g.setIndex(ix.reverse()); g.computeVertexNormals();
 metti(g, W.mPozza = new T.MeshPhysicalMaterial({ color: '#4fcdea', transparent: true, opacity: .62, roughness: .04, clearcoat: 1, envMapIntensity: 1.6,
   depthWrite: false }), { ombra: false }).renderOrder = 1;
}

// --- le due saponette: ovali, lucide, con un incavo e la schiuma attorno
function saponi({ FL, W, metti, schiuma: b }) {
 const V = [[col('#ff9fbd'), col('#ffd3e0')], [col('#ffcf45'), col('#fff0a8')]]; SAPONI.forEach((o, i) => { const { r, h } = o, m = mat(o.x, 0, o.z, i ?
   .2 : -.15), g = palla(r, h * .5, r * .84,
   36, 18), p = g.attributes.position; for (let k = 0; k < p.count; k++) { const y = p.getY(k) / (h * .5), t = Math.sign(y) * Math.abs(y) ** .55, x = p.getX(
     k), z = p.getZ(k), q = Math.hypot(x / r, z / (r *
     .84)), e = q > .02 ? Math.min(1.35, 1 / Math.max(.62, q) ** .55) : 1, s = Math.min(1, q * e) / (q || 1); const f = Math.exp(-((q / .52) ** 4)) * .07 * (
       y > 0); p.setXYZ(k, x * s, t * h * .5 - f * h, z * s); }
   g.computeVertexNormals(); FL.da(su(m, 0, h * .5, 0), g, V[i][0], { ao: .68, su: 1.1 }); FL.da(su(m, 0, h * .945, 0), new T.TorusGeometry(r * .5, .045, 7,
     40).rotateX(Math.PI / 2).scale(1, 1, .84), V[i][1]);
   for (let k = 0; k < 16; k++) { const a = caso() * TAU, d = r * (.96 + caso() * .22), q = .07 + caso() * .17; b.da(mat(o.x + Math.cos(a) * d, 0, o.z +
     Math.sin(a) * d * .88), new T.SphereGeometry(q, 10, 5, 0,
     TAU, 0, Math.PI / 2), [1, 1, 1]); } });
 W.mSchiumina = materialeBolle({ velo: .3 }); metti(b.geo(), W.mSchiumina, { ombra: false, riceve: false }).renderOrder = 3;
}

// Una fascia di etichetta attorno a un flacone: `raggi(k)` = [rx, rz] a frazione k dell'altezza. Guarda verso la telecamera.
function fascia(metti, m, raggi, y0, y1, arco, trama, storta = 0, esp = 1) {
 const n = 26, q = 8, p = [], uv = [], ix = []; for (let j = 0; j <= q; j++) for (let i = 0; i <= n; i++) { const a = Math.PI / 2 + storta - (i / n - .5) *
   arco, [rx, rz] = raggi(j / q), c = Math.cos(a), s = Math.sin(a);
   const v = new T.Vector3(Math.sign(c) * Math.abs(c) ** esp * rx * 1.012, lerp(y0, y1, j / q), Math.sign(s) * Math.abs(s) ** esp * rz * 1.012).applyMatrix4(
     m); p.push(v.x, v.y, v.z); uv.push(i / n, j / q);
   if (i && j) { const D = j * (n + 1) + i, C = D - n - 1; ix.push(C - 1, D, C, C - 1, D - 1, D); } } const g = new T.BufferGeometry(); g.setAttribute(
     'position', new T.Float32BufferAttribute(p, 3)); g.setAttribute(
     'uv', new T.Float32BufferAttribute(uv, 2)); g.setIndex(ix.reverse()); g.computeVertexNormals(); metti(g, new T.MeshStandardMaterial({ map: trama,
       roughness: .35, side: T.DoubleSide }), { ombra: false });
}
// --- i tre flaconi della mappa: rosso con l'arancia, viola a pompetta con la goccia, il tubetto verde in piedi sul tappo
function flaconi({ FL, FC, metti }) {
 const [A, B, C] = FLACONI; let m = mat(A.x, 0, A.z, .1), r = 2.2; const R = col('#ef3b2f'), RS = col('#0f3d4f');
 FL.tornio(m, [[0, 0], [r * .88, 0], [r, .22], [r * 1.02, 1.2], [r, 3.6], [r * .92, 4.3], [r * .66, 4.95], [r * .5, 5.15], [r * .46, 5.3]], 44, R, { ao: .66,
   su: 1.08 });
 FL.tornio(m, [[r * .52, 5.2], [r * .56, 5.28], [r * .56, 6.15], [r * .5, 6.32], [0, 6.34]], 32, (x, y, z) => scala(RS, .9 + .5 * (Math.sin(Math.atan2(z, x) *
   20) > 0) * (y < 6.2)), { ao: .7, su: 1.2 });
 fascia(metti, m, k => [r * (1.02 - .02 * k), r * (1.02 - .02 * k)], 1.05, 3.45, 2.5, Arte.etichetta('arancia'));
 m = mat(B.x, 0, B.z, -.1); r = 1.95; const V = col('#7a45d6'), GR = col('#eef1f8');
 FL.tornio(m, [[0, 0], [r * .92, 0], [r * 1.02, .2], [r * 1.02, 3.3], [r * .96, 3.75], [r * .6, 4.2], [r * .4, 4.3]], 44, V, { ao: .62, su: 1.12 });
   FL.tornio(m, [[r * .45, 4.24], [r * .47, 4.3], [r * .47,
   4.72], [r * .4, 4.8], [0, 4.8]], 28, GR, { ao: .7 }); FC.cil(m, .17, .17, .75, 14, CROMO, { y0: 4.75 }); FL.da(su(m, 0, 5.5, 0), mattone(.98, .98, .5, .3,
     .12), GR);
 FL.da(m, tubo([[0, 5.78, .1], [-.7, 5.86, .2], [-1.5, 5.8, .36], [-1.72, 5.42, .42]], .19, 18, 10), GR); fascia(metti, m, () => [r * 1.02, r * 1.02], .9,
   3.05, 2.5, Arte.etichetta('goccia'));
 // il tubetto: la base è un'ellisse, in cima si chiude piatto
 m = mat(C.x, 0, C.z, .18); r = 2; const VE = col('#25b36b'), VT = col('#0d6a5c'), giro = (rx, rz, y) => Array.from({ length: 36 }, (_, i) => { const a =
   i / 36 * TAU, c = Math.cos(a), s = Math.sin(a); return [
   Math.sign(c) * Math.abs(c) ** .72 * rx, y, Math.sign(s) * Math.abs(s) ** .8 * rz]; });
 FL.da(m, solido(tondo(r * 1.25, r * .95, .8), .95, .1, 6), (x, y, z) => scala(VT, .85 + .35 * (Math.sin(x * 9) > 0)), { ao: .7 }); const S = [[.9, .9, .72],
   [1, 1.05, .86], [1.6, 1.4, .94], [2.9, 1.72, .84], [4.2, 1.9, .54],
   [5.1, 1.98, .2], [5.25, 2, .1], [5.9, 2, .1]].map(([y, a, b]) => giro(a, b, y)); pelle(FL, m, S, (i, j) => scala(i > 5 ? scala(VE, .72) : VE, .78 + .3 * (
     i / 7) + (j % 36 > 18 ? .02 : 0)));
 FL.quad(...[S[7][18], S[7][0], S[7][9], S[7][27]].map(q => FL.v3(m, q)), scala(VE, .8)); fascia(metti, m, k => [lerp(1.49, 1.86, k), lerp(.94, .66, k)],
   1.95, 3.85, 2.2, Arte.etichetta('foglia'), 0, .76);
}

// --- il pettine corallo coricato, con i denti che si assottigliano
function pettine({ FL }) {
 const o = PETTINE, m = qui(o), C = col('#f0525c'), h = .42, n = 24, L = o.l; FL.da(su(m, 0, 0, -o.w / 2 + .75), mattone(L, 1.5, h, .5, .14), C, { ao: .66,
   su: 1.12 }); FL.da(su(m, 0, h - .012, -o.w / 2 + .45),
   mattone(L - 1.4, .2, .03, .1, .01), col('#ffc4bd'));
 for (let i = 0; i <= n; i++) { const x = lerp(-L / 2 + .28, L / 2 - .28, i / n), bordo = i === 0 || i === n, l = bordo ? 2.6 : 2.3; FL.prisma(su(m, x, .06,
   -o.w / 2 + 1.3, Math.PI / 2 * 3), [[0, 0], [l, .05], [l + .08, .14], [l,
   .2], [0, h - .12]], bordo ? .46 : .24, C, { fianco: scala(C, .8), ao: .62 }); }
}

// --- il tubetto di dentifricio con le onde e la stella, il filo di pasta e il tappo blu lì accanto
function dentifricio({ FL, metti }) {
 const o = DENTIFRICIO, m = qui(o), L = o.l, n = 30, q = 40, p = [], uv = [], ix = []; // il corpo: piatto in fondo, tondo alla spalla
 for (let i = 0; i <= n; i++) { const t = i / n, x = (t - .5) * L, b = lerp(.14, 1.32, Math.sin(Math.min(1, t * 1.12) * Math.PI / 2) ** .8), a = lerp(1.98,
   1.45, t ** 1.5) * (t > .965 ? 1 - (t - .965) * 9 : 1); for (let j = 0; j <= q;
   j++) { const w = j / q * TAU, c = Math.cos(w), s = Math.sin(w), v = new T.Vector3(x, b + s * b, Math.sign(c) * Math.abs(c) ** .82 * a).applyMatrix4(m);
     p.push(v.x, v.y, v.z); uv.push(t, (Math.sign(c) * Math.abs(c) ** .82) * -.5 +
     .5); if (i && j) { const D = i * (q + 1) + j, C = D - q - 1; ix.push(C - 1, C, D, C - 1, D, D - 1); } } } const g = new T.BufferGeometry();
       g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv',
       new T.Float32BufferAttribute(uv, 2)); g.setIndex(ix); g.computeVertexNormals(); metti(g, new T.MeshStandardMaterial({ map: Arte.tubetto(),
         roughness: .28, side: T.DoubleSide }));
 const G = col('#eaf3f7'), X = L / 2, y = 1.3; FL.da(su(m, X - .06, y, 0, 0, 0, -Math.PI / 2), new T.LatheGeometry([[1.12, 0], [1.02, .16], [.62, .38], [.56,
   .42], [.56, .95], [.46, 1]].map(v => new T.Vector2(...v)), 30), G, { ao: .8 });
 for (let i = 0; i < 3; i++) FL.da(su(m, X + .48 + i * .16, y, 0, 0, Math.PI / 2, Math.PI / 2), new T.TorusGeometry(.57, .045, 6, 26).rotateX(0), scala(G, .8));
 // la pasta: tre fili attorcigliati, uno bianco e due menta
 const asse = [[X + .8, y - .05, 0], [X + 1.5, .72, .1], [X + 2.3, .5, -.7], [X + 3.3, .48, -.9], [X + 4, .48, .1], [X + 4.7, .48, 1], [X + 5.7, .46, .8], [
   X + 6.3, .44, -.1]];
 FL.da(m, tubo(asse, .46, 70, 14), (x, Y, z) => { const a = Math.sin(x * 2.2 + Math.atan2(z, Y) * 3); return a > .45 ? col('#25cfc4') : a > .3 ? col(
   '#9ff0e8') : BIANCO; }, { ao: .74, su: 1.05 });
 FL.da(su(m, X + 6.3, .44, -.1), palla(.44, .42, .44, 14, 9), BIANCO, { ao: .8 });
 const t = su(m, X - .4, 0, 4.1, .5), B = col('#1f56b8'); FL.tornio(t, [[0, 0], [.86, 0], [.92, .08], [.92, 1.02], [.84, 1.14], [0, 1.14]], 30, (x, Y, z) =>
   scala(B, .82 + .4 * (Math.sin(Math.atan2(z, x) * 16) > 0) * (Y < 1.05)), { ao: .7, su: 1.15 });
}

// --- la pianta grassa nel vaso di coccio: tre giri di foglie carnose
function pianta({ FO, FL }) {
 const m = mat(PIANTA.x, 0, PIANTA.z), K = col('#e8743f'), r = PIANTA.r; FO.tornio(m, [[0, 0], [r * .72, 0], [r * .76, .1], [r * .92, 1.75], [r * 1.04, 1.78],
   [r * 1.06, 2.45], [r * .94, 2.5], [r * .9, 2.2], [0, 2.2]], 40, (x, y, z) => y > 2.15 &&
   Math.hypot(x, z) < r * .92 ? col('#5a3a2a') : K, { ao: .62, su: 1.1 });
 [[9, .34, 3.5, 1.35], [7, .78, 2.9, 1.2], [5, 1.2, 2.2, 1]].forEach(([n, e, l, w], k) => { for (let i = 0; i < n; i++) { const g = palla(l * .5, .32, w * .5,
   18, 12), p = g.attributes.position; for (let j = 0; j < p.count; j++) {
   const t = p.getX(j) / l + .5; p.setY(j, p.getY(j) * (1 - t * .3) + t * t * .85); p.setZ(j, p.getZ(j) * (.62 + 1.1 * Math.sin(Math.min(1, t * 1.25) *
     Math.PI * .62)) * (t > .85 ? 1 - (t - .85) * 2.4 : 1)); }
   g.computeVertexNormals(); g.translate(l * .5, 0, 0); FL.da(su(m, 0, 2.35 + k * .3, 0, i / n * TAU + k * .45, 0, e), g, (x, y, z) => { const t = x / l, c =
     t > .92 ? col('#ff9c8a') : Math.abs(z) > w * .42 * (1.1 - t * .4) ? col('#c9f08a') :
     col('#35b56a'); return scala(c, .68 + .42 * t); }); } });
}

// --- tre lampade tonde davanti allo specchio, sempre accese: il conto alla rovescia lo danno le luci della gara, non gli oggetti
function lumi({ FC, FN }) {
 for (const { x, z } of LUMI) { FC.tornio(mat(x, 0, z), [[0, 0], [.72, 0], [.74, .1], [.34, .2], [.26, .34], [.4, .46], [0, .46]], 28, CROMO, { ao: .75 });
  FN.da(mat(x, 1.1, z), palla(.72, .72, .72, 24, 16), [1.5, 1.36, 1.05]); }
}
return { costruisci, caso, solido, ACCIAIO, BLU, RIVA, lungoSpazzola };
})();

B.scena = (() => {
const { costruisci } = B.mondo;
const { muovi, nuova, onda, scoppiaPorta } = B.mosse;
// Come si vede Bagno Sprint: luce di mattina da una finestra in alto a sinistra, ceramica lucida, acqua chiara. Durante la gara la luce si fa più calda.
const scena = {
 sfondo: '#17323c', strada: '#7fcdc6', nebbia: { colore: '#1d4650', gara: [46, 120], pano: [110, 300] }, cielo: ['#f4fbff', '#7fb9bd'],
 riflessi: { fondo: '#6f9aa6', luci: [[-7, 7, -4, 5, .3, 4, '#ffffff', 7], [3, 8, -5, 6, .3, 1.2, '#fff6e0', 6], [9, 4, -2, .4, 5, 8, '#cdeeff', 2.4], [0, 3,
   -10, 18, 4, .4, '#dff6ff', 2.2], [0, 4, 11, 16, 3, .4, '#8fd4d2', .9], [0, -4, 0, 20, .4, 20, '#4f9a9c', .8]] },
 immagine: { soglia: [1.25, 2.6], bagliore: [.16, .22], esposizione: .86, vignetta: .5, colore: 1.16 },
 ombre: { lato: 24, su: 22, giu: 22, lontano: 150, pano: 1.75 }, freccia: '#ff4f8b',
 luci: [
  { cielo: .95, sole: 2.9, colore: '#fff6e6', da: [-20, 40, -20], ambiente: .42 }, { cielo: .93, sole: 3, colore: '#fff0d6', da: [-14, 41, -21],
    ambiente: .42 },
  { cielo: .9, sole: 3.05, colore: '#ffe9c8', da: [-6, 42, -21], ambiente: .42 }, { cielo: .88, sole: 3.1, colore: '#ffe0b8', da: [3, 42, -20],
    ambiente: .42 }],
 pano: { largo: { centro: [40, 26], raggio: 58, quota: 47, angolo: -.04, oscilla: .1, guarda: [40, 0, 24.5], campo: 41 } },
 costruisci,
 // Chi passa sulla schiuma o sul sapone lascia due strisce bianche; chi derapa lascia la gomma.
 tracce: { opaco: .34, colore: c => { if (c.sup) c.sporca = 1.5; if (c.sup === 'schiuma') return null; const s = c.sporca || 0; c.sporca = Math.max(0, s -
   .04); return s > 0 ? '#ffffff' : c.deriva > .12 && c.speed > 90 ? '#27525c' : null; } },
 prepara(app) { const [lucido] = app.W.matAuto; lucido.color.setScalar(.9); lucido.envMapIntensity = .6; lucido.roughness = .3;
   app.W.contorno.uniforms.s.value = app.W.contornoForte.uniforms.s.value = .00175; },
 nuova(app) { nuova(app.W); app.W.portaAperta = false; },
 anima(W, g, dt, t, app) {
  W.onde.value = t; muovi(W, g, dt, t, app);
  // le bolle in fila davanti ai due imbocchi scoppiano quando il ponte è pronto
  if (g.aperta && !W.portaAperta) { W.portaAperta = true; scoppiaPorta(W, app); }
  const LIVELLO = g.liv; for (const c of g.cars) {
   if (c.tuffa) { c.tuffa = false; onda(W, c.rx, c.rz, .8); onda(W, c.rx, c.rz, 1.3); app.schizzi(c.rx, LIVELLO + .2, c.rz, 28, '#bdf4ff', 3.6, 6.4, 1.1);
     app.schizzi(c.rx, LIVELLO + .2, c.rz, 12, '#ffffff', 2.6, 5); }
   if (c.atterra && !c.cade && !c.via) for (const d of [-1, 1]) app.nuvola(c.rx - Math.sin(c.ra) * d * .3, c.rh + .08, c.rz + Math.cos(c.ra) * d * .3,
     -Math.sin(c.ra) * d * 1.4, Math.cos(c.ra) * d * 1.4, .13, .34);
   if (c.sup !== c.supPrima) { c.supPrima = c.sup; if (c.sup) app.schizzi(c.rx, c.rh + .15, c.rz, 10, c.sup === 'sapone' ? '#a8f7d6' : '#ffffff', 3, 3); }
   if (c.sup === 'schiuma' && c.speed > 80 && dt > 0 && Math.random() < dt * 22) app.schizzi(c.rx - Math.cos(c.ra) * .5, c.rh + .1, c.rz - Math.sin(c.ra) *
     .5, 1, '#ffffff', 1.6, 2.6);
  }
 },
};
return { scena };
})();

B.stato = (() => {
const { PX, clamp, lerp, smooth } = A.base;
const { APRE, COTONE, SPAZZOLA, REGOLE, SAPONETTA, livello, specchio, terreno, suSchiuma, conca, lungoSpazzola, suSpazzola, altaSpazzola, mezzaSpazzola } =
  B.pista;
const { creaPerle, muoviPerle } = B.perle;
// Quello che succede solo nel bagno: rubinetto, papera, tuffi, cadute dallo spazzolino, salto dall'asciugamano, bolla di sapone, perle.
// Il resto è in `motore/stato.js`. Solo lettura: non tocca mai la gara.
// Tempi delle cadute, gli stessi della regola di gara: in acqua si affonda in 1,05 secondi. Dallo spazzolino vale la caduta di tutti i circuiti, che disegna il
// palco: un giro su se stessa, la nuvola quando mancano 0,63 secondi, e si riparte.
const AFFONDA = 1.05, CADUTA = 1.05, TONFO = .63, VOLO = CADUTA - TONFO;
// Sullo spazzolino il centro dell'auto può sporgere un filo: finché la regola non la fa cadere resta alla quota di prima.
const sporge = (x, z, h) => { if (z > 21 || x < 42) return null; const { u, v } = lungoSpazzola(x, z), a = altaSpazzola(u); return a > .3 && suSpazzola(u, v,
  .24) && h > a - .35 ? a : null; };
const finita = g => g.apre != null && g.apre >= APRE.durata, dentro = (g, x, z) => { const o = g.lago; return o ? Math.hypot(x - o.x, z - o.z) < o.r : false; };
const stato = {
 nuova(g, race, caso) { Object.assign(g, { perle: creaPerle(caso), apre: null, crollo: null, flusso: null, sapone: null, spinta: null, batuffolo: null,
   tuffo: null, acqua: 1, liv: livello(1), lago: specchio(1), soffia: 0, avvio: -9, saponetta: null }); },
 quadro(g, race) {
  const EV = window.TTREnvironmentEvents, s = race.environmentEvents, a = s?.active, d = a?.def, R = race.regole3d, z = d && EV.zone(s), eta = d ? s.elapsed -
    a.at : 0; g.ora = race.time;
  g.acqua = R ? REGOLE.quanta(race) : 1; g.liv = livello(g.acqua); g.lago = specchio(g.acqua); g.soffia = REGOLE.soffio(REGOLE.ora(race)); g.avvio =
    REGOLE.acceso(REGOLE.ora(race));
  const o = REGOLE.saponetta(race); g.saponetta = { x: o.x / PX, z: o.y / PX, u: o.u, f: o.f, v: Math.hypot(o.vx, o.vy) / PX, giu: o.vx * Math.cos(
    SAPONETTA.a) + o.vy * Math.sin(SAPONETTA.a) > 0 };
  g.sale = !R || R.sale == null || race.time - R.sale > 60 ? null : race.time - R.sale; g.apre = !R ? 99 : R.mossa == null ? null : race.time - R.mossa;
    g.crollo = R?.pioggia == null ? null : race.time - R.pioggia;
  g.flusso = d?.kind === 'water' ? { livello: z?.level || 0, eta, avviso: d.warning, dura: d.duration } : null;
  g.sapone = d?.kind === 'soap' ? { x: d.x / PX, z: d.y / PX, a: d.a || 0, rx: d.rx / PX, rz: d.ry / PX, i: 2 + (d.p * 1000 | 0) % 13, eta, avviso: d.warning,
    livello: z?.level || 0 } : null;
  g.spinta = R?.pizzico && race.time - R.pizzico.t < 1.6 ? { x: R.pizzico.x, z: R.pizzico.y, eta: race.time - R.pizzico.t } : null;
  const b = s?.bathPad; g.batuffolo = b ? { x: b.x / PX, z: b.y / PX, a: b.a } : COTONE[1];
 },
 mobili(g, dt) { g.tuffo = muoviPerle(g.perle, g.crollo, dt, g.cars) || g.tuffo; },
 // L'olio lasciato sulla schiuma o sullo spazzolino sta alla loro quota.
 olio(o, g) { const x = o.x / PX, z = o.y / PX, h = suSchiuma(x, z, finita(g)), y = h ?? terreno(x, z), e = .4; return { y: y + .02, pende: h != null ||
   Math.abs(y) < .01 ? 0 : clamp(Math.atan2(terreno(x + e, z) - terreno(x - e, z), 2 * e), -.6, .6) }; },
 quota(q, c, v, { vola, tot, u, terra }, g) {
  const a = q.prima, giu = c.tableFalling || 0, x = q.rx, z = q.rz, LIVELLO = g.liv; q.affonda = false;
  if (giu > 0) {
   const nuovo = !(a.giu > 0); if (nuovo) Object.assign(a, { vx: q.vxu, vz: q.vzu, h0: q.rh }); a.giu = giu; q.cade = q.sotto = true; q.grazia = 0;
   if (c.tuffo3d != null && g.ora - c.tuffo3d < AFFONDA + .2) { const t = AFFONDA - giu; q.affonda = true; if (nuovo) q.tuffa = true; q.pend = -.42 * smooth(
     t / .35) + .14 * Math.sin(t * 9); q.piega = .3 * Math.sin(t * 7) * smooth(t / .3); q.via ||= t > .9;
    return lerp(a.h0, LIVELLO + .02, clamp(t / .16, 0, 1) ** 2) - .72 * smooth((t - .16) / .72); }
   // giù dallo spazzolino, di lato, fino alle piastrelle
   const t = CADUTA - giu, k = clamp(t / VOLO, 0, 1), l = lungoSpazzola(x, z); if (nuovo) { a.lato = Math.sign(l.v) || 1; a.discesaA = q.ra; }
   // On the ceramic tiles this is a short support drop, not a spin into the void. Water retains its separate splash.
   q.surfaceDrop = true; q.ra = a.discesaA ?? q.ra; q.pend = .10 * Math.sin(Math.PI * k); q.piega = .10 * a.lato * Math.sin(Math.PI * k);
   const via = a.lato * Math.max(0, mezzaSpazzola(clamp(l.u, 0, 1)) + .85 - Math.abs(l.v)) * smooth(k * 1.25); q.rx -= Math.sin(SPAZZOLA.a) * via;
     q.rz += Math.cos(SPAZZOLA.a) * via;
   return lerp(a.h0, conca(x, z) + .02, k * k);
  }
  a.giu = 0; const su = suSchiuma(x, z, finita(g)), base = su ?? (dentro(g, x, z) ? LIVELLO : sporge(x, z, q.rh - q.sh) ?? terra); q.sup = su != null ?
    'schiuma' : null; if (c.environmentContact === 'soap') q.sup = 'sapone';
  if (!vola) { a.salto = null; return base; } // in volo: si parte dalla quota di prima e si arriva a quella che c'è sotto
  a.salto ??= Math.max(q.rh - q.sh, base); return Math.max(base, lerp(a.salto, base, u)) + (tot > .4 ? .62 : .46) * 4 * u * (1 - u);
 },
 // Il suolo che si vede sotto una ruota: la schiuma se c'è, altrimenti ceramica, piastrelle, spazzolino, cose stese.
 suolo: (x, z, q, g) => suSchiuma(x, z, finita(g)) ?? terreno(x, z),
};
return { stato };
})();

B.circuito = (() => {
const { T, terreno, COTONE } = B.pista;
const { scena } = B.scena;
const { stato } = B.stato;
const { creaPerle } = B.perle;
// Bagno Sprint: tutto quello che il palco deve sapere di questo circuito.
const bagno = {
 T, terreno, scena, stato, 
 // La stessa inquadratura di tutti i circuiti: 50 gradi. `sotto` = fin dove segue la strada quando scende nella conca; `fissa` = nelle cadute non gira.
 telecamera: { gradi: 50, distanza: 23, campo: 28.300286203955547, sotto: -1.6, fissa: true },
 // Una gara finta con tutto acceso, per compilare i programmi grafici durante il caricamento: dove guardare e cosa mostrare.
 prova: { da: { x: 41 * 45, y: 27 * 45, a: 0 }, stato: { perle: creaPerle(() => .5), apre: 2, crollo: null, spinta: null, ora: 0, batuffolo: COTONE[1],
   tuffo: null, flusso: { livello: .8, eta: 4, avviso: 2.2, dura: 8 },
   sapone: { x: 44, z: 31, a: 0, rx: 1.4, rz: .8, i: 4, eta: 1, avviso: 1.6, livello: .7 } } },
};
return { bagno };
})();

return { ...B.circuito.bagno, B };
};
