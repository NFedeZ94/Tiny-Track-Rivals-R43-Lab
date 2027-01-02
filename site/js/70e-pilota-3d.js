/* Tiny Track Rivals — il pilota della CPU nelle gare viste in 3D (P1). Script classico, senza schermo: gira anche sul server e in Node.
 * Prima la CPU frenava a ogni curva quanto serve per restare al centro della strada. Ma la strada è larga il triplo di un'auto: chi gioca taglia la curva a
 * gas pieno, lei no. Qui:
 *  1. ogni circuito ha la sua traiettoria: la più veloce che un'auto lanciata riesce a seguire fra i cordoli e gli oggetti che si vedono;
 *  2. si frena solo quando serve: guardando avanti poco più di mezzo secondo con la fisica vera della propria auto, si vede se si uscirebbe;
 *  3. chi è davanti, le macchie, le palle e gli oggetti sulla strada si aggirano dal lato che costa meno; le scatole dei power-up si vanno a prendere.
 * Nessun aiuto alla macchina: decide solo sterzo, gas e freno, con gli stessi limiti di chi gioca. Scorciatoie, salti, cadute, retromarcia e ripartenze
 * restano al pilota di sempre: in quei momenti questo non risponde (`null`). */
(() => {
'use strict';
const PASSO = 14, AUTO = 18, LUNGA = 24, DT = 1 / 30, SGUARDO = 22; // pixel, pixel, pixel, secondi, passi in avanti
const K = window.TTRCore, { clamp, mod, angleDiff } = K;
const STRADE = {};

/* --- La strada in campioni ogni 14 pixel: centro, verso e quanto spazio ha il centro dell'auto a sinistra e a destra (`da`, `a`). */
function campiona(G) {
  const N = Math.round(G.lungo / PASSO), S = { N, ds: G.lungo / N, x: [], y: [], c: [], s: [], da: [], a: [] };
  for (let i = 0; i < N; i++) {
    const q = G.punto(i / N), v = G.verso(i / N);
    S.x.push(q.x); S.y.push(q.y); S.c.push(Math.cos(v)); S.s.push(Math.sin(v));
  }
  return S;
}
/* Dove sta un punto: `f` è il campione con la virgola, `l` la distanza dal centro, positiva a destra. Si cerca attorno a `vicino`. */
function trova(S, x, y, vicino, raggio = 14) {
  const { N } = S;
  let i = 0, d = Infinity;
  for (let k = vicino === undefined ? 0 : vicino - raggio, z = vicino === undefined ? N : vicino + raggio + 1; k < z; k++) {
    const j = mod(k, N), e = (S.x[j] - x) ** 2 + (S.y[j] - y) ** 2;
    if (e < d) { d = e; i = j; }
  }
  const dx = x - S.x[i], dy = y - S.y[i];
  return { i, f: i + (dx * S.c[i] + dy * S.s[i]) / S.ds, l: dy * S.c[i] - dx * S.s[i], d: Math.sqrt(d) };
}
// Quanto spazio c'è in ogni punto. Le ultime cose le dice il circuito (`traiettoria` in 70-regole-3d.js): che cosa regge un'auto, quanto stare lontani da dove
// non regge, da che parte si deve passare, su che cosa si rallenta.
function limiti(S, G, pezzi, fermi, { regge, sponda = 16, porta, molli = [], agio = 0 }) {
  const { N, ds } = S, m = G.mezza - AUTO - 4, vicini = (largo, fatto) => { for (let j = -Math.ceil(largo / ds); j <= Math.ceil(largo / ds); j++) fatto(j); };
  S.a = S.x.map((_, i) => G.larga ? G.larga(i / N) - AUTO - 4 : m); // `larga` = mezza strada in quel punto, dove non è sempre uguale
  S.da = S.a.map(v => -v);
  // all'interno di un tornante stretto la corsia si ripiega su se stessa: lì non si va oltre il punto attorno a cui gira
  for (let i = 0; i < N; i++) {
    const p = mod(i - 3, N), z = mod(i + 3, N), k = Math.atan2(S.c[p] * S.s[z] - S.s[p] * S.c[z], S.c[p] * S.c[z] + S.s[p] * S.s[z]) / (6 * ds);
    if (k > 0) S.a[i] = Math.min(S.a[i], .82 / k); else if (k < 0) S.da[i] = Math.max(S.da[i], .82 / k);
  }
  // i cordoli costano velocità: si passa accanto, senza toccarli; `agio` = quanto più in là si preferisce passare, dove le curve sono strette
  const cordoli = agio => { for (const [x, y] of pezzi) {
    const q = trova(S, x, y);
    if (Math.abs(q.l) < G.mezza + 45) vicini(11 + LUNGA, j => {
      const i = mod(q.i + j, N);
      if (q.l > 0) S.a[i] = Math.min(S.a[i], q.l - 11 - AUTO - 3 - agio); else S.da[i] = Math.max(S.da[i], q.l + 11 + AUTO + 3 + agio);
    });
  } };
  cordoli(0);
  // gli oggetti fermi si aggirano dal lato dove c'è più posto
  for (const o of fermi) {
    const q = trova(S, o.x, o.y), gira = o.r + AUTO + 6;
    if (Math.abs(q.l) > G.mezza + gira) continue;
    const destra = o.lato ? o.lato > 0 : S.a[q.i] - q.l > q.l - S.da[q.i];
    vicini(gira + 8, j => {
      const i = mod(q.i + j, N), w = Math.sqrt(Math.max(0, gira * gira - (j * ds) ** 2));
      if (w && destra) S.da[i] = Math.max(S.da[i], q.l + w); else if (w) S.a[i] = Math.min(S.a[i], q.l - w);
    });
  }
  // dove sotto c'è il vuoto (o una parete) vale l'orlo di ciò che regge, con un margine
  if (regge) for (let i = 0; i < N; i++) for (const lato of [-1, 1]) {
    let l = 0;
    while (l < m + 16 && regge(S.x[i] - S.s[i] * l * lato, S.y[i] + S.c[i] * l * lato)) l += 4;
    if (lato > 0) S.a[i] = Math.min(S.a[i], l - sponda); else S.da[i] = Math.max(S.da[i], sponda - l);
  }
  // dove conta da che parte si passa: da `porta.da` a `porta.a` (punti del giro) si sta a destra di `porta.oltre` e a sinistra di `porta.fino`.
  // `porta.invito`: è solo il posto giusto, accanto non c'è niente che ferma
  const passa = () => { for (let i = S.fase ? indice(S, porta.da) : Math.round(porta.da * N); i <= (S.fase ? indice(S, porta.a) : porta.a * N); i++) {
    S.da[i] = Math.max(S.da[i], porta.oltre);
    if (porta.fino !== undefined) S.a[i] = Math.min(S.a[i], porta.fino);
  } };
  if (porta && !porta.invito) passa();
  addolcisci(S);
  // Fin qui è quello che ferma o fa cadere: `argini` è il limite per cui vale la pena frenare. Le cose stese sulla strada che rallentano (spugna, cotone,
  // pozza) si evitano passando dal lato dove c'è più posto, ma sfiorarne una costa meno di una frenata.
  S.argini = [S.da, S.a];
  if (!molli.length && !agio && !porta?.invito) return;
  S.da = S.da.slice(); S.a = S.a.slice();
  if (agio) cordoli(agio); // passare più in là è una scelta di chi guida: non si frena per questo
  if (porta?.invito) passa();
  for (const o of molli) {
    const qui = trova(S, o.x, o.y), destra = qui.l < (S.da[qui.i] + S.a[qui.i]) / 2, co = Math.cos(o.a), si = Math.sin(o.a);
    vicini(o.rx + 30, j => {
      const i = mod(qui.i + j, N);
      for (let l = -G.mezza; l <= G.mezza; l += 4) {
        const dx = S.x[i] - S.s[i] * l - o.x, dy = S.y[i] + S.c[i] * l - o.y;
        if (Math.abs(dx * co + dy * si) > o.rx || Math.abs(dy * co - dx * si) > o.ry) continue;
        if (destra) S.da[i] = Math.max(S.da[i], l + 5); else S.a[i] = Math.min(S.a[i], l - 5);
      }
    });
  }
  addolcisci(S);
}
// Ci si sposta per tempo: il corridoio si stringe e si allarga con calma.
function addolcisci(S) {
  const { N } = S, calma = .3 * S.ds;
  for (let g = 0; g < 2; g++) for (let k = 0; k < N; k++) {
    const i = (k + 1) % N, z = N - 1 - k, y = (z + 1) % N;
    S.da[i] = Math.max(S.da[i], S.da[k] - calma); S.a[i] = Math.min(S.a[i], S.a[k] + calma);
    S.da[z] = Math.max(S.da[z], S.da[y] - calma); S.a[z] = Math.min(S.a[z], S.a[y] + calma);
  }
  for (let i = 0; i < N; i++) if (S.da[i] > S.a[i]) S.da[i] = S.a[i] = (S.da[i] + S.a[i]) / 2;
}
/* La traiettoria: un elastico teso dentro il corridoio (accorcia) che non ama piegarsi (`dura`). Dove la curva verrebbe più stretta di quanto un'auto
 * lanciata riesca a girare, lì l'elastico si indurisce un po' alla volta: così entra largo, tocca l'interno e riesce largo, come si fa guidando. */
const RAGGIO = 25, INDURISCE = .22, MASSIMO = 4000;
function tende(S, dura, giri = 40) {
  const { N, x, y, c, s, ds } = S, o = new Float64Array(N), X = new Float64Array(N), Y = new Float64Array(N), w = new Float64Array(N).fill(dura);
  const metti = (i, v) => { o[i] = clamp(v, S.da[i], S.a[i]); X[i] = x[i] - s[i] * o[i]; Y[i] = y[i] + c[i] * o[i]; };
  for (let i = 0; i < N; i++) metti(i, 0);
  for (let volta = 0; volta < 14; volta++) {
    for (let g = 0; g < giri; g++) for (let i = 0; i < N; i++) {
      const a = i ? i - 1 : N - 1, b = i + 1 < N ? i + 1 : 0, aa = a ? a - 1 : N - 1, bb = b + 1 < N ? b + 1 : 0, wa = w[a], wi = 2 * w[i], wb = w[b];
      const q = 2 + wa + 2 * wi + wb, ka = 1 + wi + 2 * wa, kb = 1 + wi + 2 * wb;
      const gx = (ka * X[a] + kb * X[b] - wa * X[aa] - wb * X[bb]) / q, gy = (ka * Y[a] + kb * Y[b] - wa * Y[aa] - wb * Y[bb]) / q;
      metti(i, o[i] + 1.5 * ((gy - y[i]) * c[i] - (gx - x[i]) * s[i] - o[i]));
    }
    for (let i = 0; i < N; i++) { // quanto è stretta qui, misurata su una lunghezza d'auto
      const a = mod(i - 2, N), b = (i + 2) % N, ux = X[i] - X[a], uy = Y[i] - Y[a], vx = X[b] - X[i], vy = Y[b] - Y[i];
      const k = Math.abs(Math.atan2(ux * vy - uy * vx, ux * vx + uy * vy)) / Math.max(ds, (Math.hypot(ux, uy) + Math.hypot(vx, vy)) / 2);
      if (k * RAGGIO > 1) for (let j = -3; j <= 3; j++) {
        const z = mod(i + j, N);
        w[z] = Math.min(MASSIMO, w[z] * (1 + INDURISCE * Math.min(1.5, k * RAGGIO - 1)));
      }
    }
  }
  S.linea = Array.from(o);
  return S;
}
// La stessa strada, con la traiettoria di chi è meno bravo.
function perLivello(S, n) {
  return (S.livelli ??= [])[n] ??= { ...S, linea: S.linea.map((v, i) => clamp(v * LIVELLI[n].taglio, S.da[i], S.a[i])) };
}
/* `corta` è la strada di chi prende la scorciatoia, dove il circuito la dà (`traiettoria.corta`): la guida questo pilota, come tutto il resto. Dove manca
 * ci pensa quello di sempre. Chi ne ha più di una le dà in `traiettoria.corte`, ognuna con il suo nome, e `quale(c)` dice quale sta prendendo un'auto: allora
 * `corta` è quel nome. `c` serve alle auto larghe, che sul coltello della colazione passano più a destra. */
function strada(race, corta = false, c = null) {
  const wide = !corta && race.balanceV1 === true && !!c && c.width > 36 && race.trackId === 'colazione-turbo';
  const nome = race.trackId + (corta ? ':' + (corta === true ? 'corta' : corta) : ''), key = nome + (wide ? ':wide' : '');
  if (STRADE[key]) return STRADE[key];
  const R = race.regole3d, di = q => window.TTRRegole3D.di(race, q), tutta = di('traiettoria') || {}, mio = {...(corta ? corta === true ? tutta.corta : tutta.corte[corta] : tutta)};
  const G = (corta ? mio.giro : di('giro'))(), S = campiona(G);
  if(wide&&mio.porta)mio.porta={...mio.porta,da:.71,a:.755,oltre:54};
  if (corta) {
    S.fase = S.x.map((_, i) => G.fase(i / S.N));
    S.presa = S.x.map((_, i) => G.presa(i / S.N));
    if (mio.fila) S.fila = S.fase.map(p => p > mio.fila.da && p < mio.fila.a); // dove si passa uno alla volta
  } else if (mio.presa) S.presa = S.x.map((x, i) => mio.presa({ x, y: S.y[i] })); // dove il circuito fa scivolare
  const fermi = (R.oggetti || []).filter(o => o.solid && !o.movable && !/^(knife|ramp|palco-(ponte|rampa|cancello|mobile))$/.test(o.type) || o.resta);
  // davanti alla scorciatoia aperta la fila di cordoli non c'è più
  limiti(S, G, corta ? R.pezzi.filter((_, n) => !R.porta.includes(n)) : R.pezzi, fermi, mio);
  S.ritmo = mio.ritmo ?? 1;
  S.orlo = mio.orlo ?? 12; // di quanto si può uscire dal corridoio per schivare qualcosa: si sfiora un cordolo, che è sempre meglio di una macchia
  // La traiettoria di ogni circuito l'ha cercata a tavolino `palco3d/strumenti/traiettorie.cjs`, provando la strada migliaia di volte con la fisica del
  // gioco. Se manca, o se la strada è cambiata, se ne tende una qui: un po' meno veloce, ma buona.
  const pronta = window.TTRTraiettorie3D?.[nome];
  if (pronta?.length === S.N) S.linea = pronta.map((v, i) => clamp(v, S.da[i], S.a[i])); else tende(S, 1);
  return STRADE[key] = S;
}
/* Una strada fatta di punti { x, y, p }, uno ogni cento pixel circa: li unisce una curva morbida, riletta a distanze uguali; `p` è il punto del giro.
 * Serve ai circuiti che danno al pilota anche la strada della scorciatoia (`traiettoria.corta.giro`). `larga` e `presa` = quanto è larga mezza strada e
 * quanto tengono le gomme in un punto. */
function anello(nodi, { mezza, larga = () => mezza, presa = () => 1 }) {
  const punti = [], N = nodi.length, fatti = [0];
  nodi.forEach((_, i) => {
    const [a, b, c, d] = [-1, 0, 1, 2].map(j => nodi[mod(i + j, N)]), dopo = c.p < b.p ? c.p + 1 : c.p;
    for (let j = 0; j < 16; j++) {
      const t = j / 16, u = t * t, w = u * t;
      const f = k => .5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * u + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * w);
      punti.push({ x: f('x'), y: f('y'), p: b.p + (dopo - b.p) * t });
    }
  });
  const M = punti.length;
  for (let i = 0; i < M; i++) fatti.push(fatti[i] + Math.hypot(punti[(i + 1) % M].x - punti[i].x, punti[(i + 1) % M].y - punti[i].y));
  const lungo = fatti[M], punto = u => {
    const s = mod(u, 1) * lungo;
    let a = 0, b = M;
    while (b - a > 1) { const m = (a + b) >> 1; if (fatti[m] <= s) a = m; else b = m; }
    const k = (s - fatti[a]) / (fatti[a + 1] - fatti[a]), A = punti[a], B = punti[(a + 1) % M], p = B.p < A.p ? B.p + 1 : B.p;
    return { x: A.x + (B.x - A.x) * k, y: A.y + (B.y - A.y) * k, p: mod(A.p + (p - A.p) * k, 1) };
  };
  const verso = u => { const a = punto(u - .0008), b = punto(u + .0008); return Math.atan2(b.y - a.y, b.x - a.x); };
  return { lungo, punto, verso, mezza, fase: u => punto(u).p, larga: u => larga(punto(u)), presa: u => presa(punto(u)) };
}
// Il campione della strada a cui corrisponde un punto del giro.
function indice(S, p) {
  if (!S.fase) return Math.round(p * S.N);
  let a = S.zero ??= S.fase.findIndex((f, i) => f < S.fase[mod(i - 1, S.N)]), b = a + S.N; // da dove il giro ricomincia
  while (b - a > 1) { const m = (a + b) >> 1; if (S.fase[m % S.N] <= p) a = m; else b = m; }
  return a % S.N;
}

/* --- La guida. */
const tra = (L, f) => { const i = Math.floor(f), u = f - i, n = L.length; return L[mod(i, n)] * (1 - u) + L[mod(i + 1, n)] * u; };
// Momenti in cui guida il pilota di sempre. Sopra la marmellata no: chi è stato lanciato dal coltello può ancora girare il volante. Lo stesso vale nei
// circuiti che lo dicono (`salti`), dove si salta senza lasciare la strada.
const occupato = (c, salti, corta) => c.onBridge && !corta || c.jump > 0 && !c.knifeRoute && !salti || c.deskBridge || c.boxTransit > 0 ||
  c.tableFalling > 0 || c.oilSpin > 0 || c.slip > .2 || c.reverseRecovery > 0 || c.bridgeMissActive || c.bridgeFalling > 0 || c.bridgeTakeoff ||
  c.bridgeFallAudit || c.boxExitAssist > 0 || c.deskExitAssist > 0 || c.claw > 0;

// Sterzo: si mira un punto della traiettoria poco avanti; il verso in cui si sta scivolando conta un po'.
function sterza(S, v, f, dev, L, fretta) {
  const passi = (fretta ? 18 + Math.max(0, v.speed) * .12 : 22 + Math.max(0, v.speed) * L.sguardo) / S.ds, m = f + passi;
  const i = mod(Math.round(m), S.N), o = fretta ? S.orlo : 0, l = clamp(tra(S.linea, m) + dev, S.da[i] - o, S.a[i] + o);
  const tx = tra(S.x, m) - S.s[i] * l - v.x, ty = tra(S.y, m) + S.c[i] * l - v.y, mira = Math.atan2(ty, tx);
  if (v.aria) return controvento(v, mira, L);
  const va = Math.atan2(Math.sin(v.a) * v.speed + v.sy, Math.cos(v.a) * v.speed + v.sx);
  return clamp(angleDiff(mira, v.a) * L.sterzo + (v.speed > 35 ? angleDiff(mira, va) * L.scivola : 0), -1, 1);
}
/* Dove l'aria spinge di lato (`deriva` del circuito) si punta un po' controvento, quanto basta per andare dritti; i meno bravi lo fanno meno. */
function controvento(v, mira, L) {
  const [wx, wy] = v.aria, lato = Math.cos(mira) * wy - Math.sin(mira) * wx, punta = mira - Math.asin(clamp(lato * L.vento / Math.max(140, v.speed), -.7, .7));
  const va = Math.atan2(Math.sin(v.a) * v.speed + v.sy + wy, Math.cos(v.a) * v.speed + v.sx + wx);
  return clamp(angleDiff(punta, v.a) * L.sterzo + (v.speed > 35 ? angleDiff(mira, va) * L.scivola : 0), -1, 1);
}
// Quanto soffia sull'auto, o niente.
const aria = (deriva, x, y, t, race) => { const w = deriva?.(x, y, t, race); return w && (w[0] || w[1]) ? w : null; };
/* Prova la strada a mente: dov'è l'auto fra poco se fa così? Restituisce di quanto esce dal corridoio e fra quanto tempo. */
function immagina(S, c, st, L, comando, turboSpinta, race) {
  const pr = c.profile, presa = pr.gripFactor || 1, v = { x: c.x, y: c.y, a: c.a, speed: c.speed, sx: c.skidVX || 0, sy: c.skidVY || 0 };
  const [da, a] = S.argini;
  let i = st.i, dev = st.dev, peggio = 0, quando = 9;
  const prima = Math.max(0, st.l - a[i], da[i] - st.l);
  for (let k = 0; k < SGUARDO; k++) {
    const dx = v.x - S.x[i], dy = v.y - S.y[i];
    let u = (dx * S.c[i] + dy * S.s[i]) / S.ds;
    while (u > .5) { i = i + 1 < S.N ? i + 1 : 0; u = ((v.x - S.x[i]) * S.c[i] + (v.y - S.y[i]) * S.s[i]) / S.ds; }
    const l = (v.y - S.y[i]) * S.c[i] - (v.x - S.x[i]) * S.s[i], tiene = S.presa ? presa * S.presa[i] : presa;
    const esce = Math.max(l - a[i], da[i] - l) - prima - L.margine - (st.fretta ? S.orlo : 0);
    if (esce > peggio) { peggio = esce; if (quando === 9) quando = k * DT; }
    dev += clamp(st.meta - dev, -4.7, 4.7);
    if (st.deriva) v.aria = aria(st.deriva, v.x, v.y, st.ora + k * DT, race);
    const st1 = sterza(S, v, i + u, dev, L, st.fretta && k < 12), spinta = c.boost > k * DT, prima1 = v.a;
    v.speed = K.stepDriveSpeed(v.speed, k * DT < comando.per && !comando.gas ? comando : { gas: v.speed < st.cima || spinta }, DT, pr, spinta, turboSpinta);
    v.a += st1 * pr.turn * (.24 + clamp(Math.abs(v.speed) / 160, 0, 1) * .76) * tiene * DT;
    const sk = K.r45Skid(v.sx, v.sy, prima1, v.a, v.speed, tiene, pr.stabilityFactor, DT, c.drivingV2===true&&!K.arcadeRecoveryProtected(c)&&!c.onBridge&&!c.bridgeFalling&&!c.bridgeFallAudit&&!(c.impactGrace>0),k*DT<comando.per&&comando.pedal===true);
    v.sx = sk.x; v.sy = sk.y;
    v.x += (Math.cos(v.a) * v.speed + sk.x) * DT;
    v.y += (Math.sin(v.a) * v.speed + sk.y) * DT;
    if (v.aria) { v.x += v.aria[0] * DT; v.y += v.aria[1] * DT; }
  }
  return { peggio, quando };
}
const GAS = { gas: true, per: 9 }, ALZA = { gas: false, per: .2 }, FRENA = { pedal: true, per: .2 };

/* Da che parte passare. Ogni scelta costa: allontanarsi dalla traiettoria, cambiare idea, e soprattutto finire addosso a qualcuno o su una macchia. Oltre
 * a qualche scostamento fisso si provano i due bordi di ogni ostacolo: il varco giusto è quasi sempre lì. */
// Di quanto ci si sposta di lato in `t` secondi: prima l'auto deve girarsi, poi scivola via a 170 pixel al secondo.
const sposta = t => 170 * Math.max(0, t - .1);
function sceglie(S, c, race, st) {
  const v = Math.max(90, c.speed), mio = st.f, auto = [], ferme = [], EV = window.TTREnvironmentEvents, s = race.environmentEvents;
  const lontano = o => Math.hypot(o.x - c.x, o.y - c.y);
  const altrove = o => o.done || o.jump > 0 || o.boxTransit > 0 || o.tableFalling > 0 || !st.corta && !!o.onBridge !== !!c.onBridge;
  const vede = (o, vicino) => {
    const q = trova(S, o.x, o.y, vicino, 26), d = q.f - mio;
    return { d: (d - Math.round(d / S.N) * S.N) * S.ds, l: q.l, f: q.f, dist: q.d, i: q.i };
  };
  for (const o of race.cars) {
    if (o === c || altrove(o) || lontano(o) > 260) continue;
    const q = vede(o, indice(S, o.routeStableP ?? o.p));
    if (q.d < -30 || q.d > 230 || q.dist > 150) continue;
    auto.push({ ...q, v: o.speed * Math.max(.2, Math.cos(o.a) * S.c[q.i] + Math.sin(o.a) * S.s[q.i]), dev: q.l - tra(S.linea, q.f),
      lungo: ((c.length || 45) + (o.length || 45)) / 2 + 5, largo: ((c.width || 36) + (o.width || 36)) / 2 + 5 });
  }
  const macchia = (o, largo, lungo, costo) => {
    if (lontano(o) > 340) return;
    const q = vede(o, Math.round(mio + lontano(o) / S.ds));
    if (q.d < -10 || q.d > 320 || q.dist > 160) return;
    const vx = o.vx || 0, vy = o.vy || 0, t = Math.min(.8, Math.max(0, q.d) / v); // una palla che rotola: dove sarà quando ci arrivo
    ferme.push({ ...q, d: q.d + (vx * S.c[q.i] + vy * S.s[q.i]) * t, l: q.l + (vy * S.c[q.i] - vx * S.s[q.i]) * t, lungo, largo, costo });
  };
  for (const o of race.oils || []) if (o.owner !== c.id && (o.t ?? 1) > .25) macchia(o, (o.r || 31) + 11, (o.r || 31) + 12, 150);
  for (const o of race.regole3d.oggetti || []) if (o.movable && o.solid && !o.pocketed && !o.finta) macchia(o, o.r + AUTO + 5, o.r + LUNGA, 110);
  for (const z of [EV.zone(s, .25), EV.sugarZone(s)]) if (z?.level > .15 && z.rx) {
    macchia(z, Math.min(z.rx, z.ry) + AUTO * .6, Math.max(z.rx, z.ry), z.kind === 'soap' ? 150 : 34); // sul sapone si gira come sull'olio
  }
  // cose che si spostano sulla strada e rallentano (il dischetto di cotone): le dice il circuito
  for (const o of window.TTRRegole3D.di(race, 'ingombri')?.(race, c) || []) macchia(o, o.largo ?? o.ry + 5, o.lungo ?? o.rx + 8, o.costo ?? 80);
  const scatole = c.item ? [] : (race.pickups || []).filter(o => (race.powerBalanceV1 ? o.cool <= 1.25 : !(o.cool > .4)) && lontano(o) < 300).map(o => ({...vede(o, indice(S, o.segment)),cool:o.cool}))
    .filter(q => q.d > 25 && q.d < 280 && (!race.powerBalanceV1 || q.cool <= Math.max(0,(q.d-18)/v)+.10));
  const scarto = st.l - tra(S.linea, st.f);
  const dove = (dev, t) => { // la mia distanza dal centro fra `t` secondi, se da adesso vado verso `dev`
    const i = mod(Math.round(mio + v * t / S.ds), S.N);
    return clamp(S.linea[i] + scarto + clamp(dev - scarto, -sposta(t), sposta(t)), S.da[i] - S.orlo, S.a[i] + S.orlo);
  };
  const fila = !!S.fila?.[st.i], scelte = fila ? [0] : [st.gusto, st.meta, 0, -22, 22, -44, 44, -66, 66, -88, 88];
  if (!fila) for (const o of ferme) { const base = tra(S.linea, o.f); scelte.push(o.l - o.largo - 2 - base, o.l + o.largo + 2 - base); }
  for (const q of scatole) scelte.push(q.l - tra(S.linea, q.f));
  let bene = null;
  for (const dev of scelte) {
    let costo = Math.abs(dev - st.gusto) * .2 + Math.abs(dev - st.meta) * .1 + Math.abs(dev - scarto) * .07, urto = 9, male = 0;
    for (const o of ferme) {
      const l = dove(dev, Math.max(0, o.d - o.lungo) / v), l2 = dove(dev, Math.max(0, o.d + o.lungo * .5) / v);
      const tocca = o.largo - Math.min(Math.abs(l - o.l), Math.abs(l2 - o.l));
      if (o.d < 90 + v * .5) costo += Math.max(0, l - S.a[o.i], S.da[o.i] - l) * 1.5; // sull'orlo si passa solo se serve
      if (tocca > 0) { costo += o.costo * (.3 + tocca / o.largo); male = Math.max(male, o.costo / (1 + o.d / 120)); }
    }
    for (const t of [.12, .3, .5, .75, 1.05]) {
      const l = dove(dev, t);
      for (const o of auto) {
        const d = o.d + (o.v - v) * t, fianco = Math.abs(tra(S.linea, o.f + o.v * t / S.ds) + o.dev - l);
        if (Math.abs(d) > o.lungo + v * .06 || fianco > o.largo) continue;
        costo += 95 * (1.25 - t) * (1.2 - fianco / o.largo);
        if (o.d > 0 && t < urto) urto = t;
      }
    }
    const i = mod(Math.round(mio + v * 1.05 / S.ds), S.N), l = S.linea[i] + dev;
    costo += Math.abs(l - clamp(l, S.da[i], S.a[i])) * .3;
    for (const q of scatole) if (Math.abs(dove(dev, q.d / v) - q.l) < 22) costo -= race.powerBalanceV1 ? 46 : 28;
    if (!bene || costo < bene.costo) bene = { costo, dev, urto, male };
  }
  st.meta = bene.dev;
  // Se per passare bisogna spostarsi in fretta si mira vicino e si sterza deciso.
  st.fretta = ferme.some(o => o.costo > 100 && o.d > -20 && o.d < 90 + v * .5 && Math.abs(st.l - o.l) < o.largo + 4);
  // Nessun varco: non si tampona, si tiene il passo di chi sta davanti; e davanti a una macchia che non si riesce più a schivare si alza il piede.
  st.passo = Infinity;
  // Dove si passa uno alla volta chi è dietro, anche di poco, lascia andare: affiancati all'imbocco non passa nessuno.
  if (fila) for (const o of auto) if (o.d > 0 && o.d < o.lungo + 34 + v * .2 && Math.abs(o.l - st.l) < 95) {
    st.passo = Math.min(st.passo, Math.max(60, o.v + (o.d - o.lungo - 12) * 2.6));
  }
  if (bene.urto <= .3) for (const o of auto) if (o.d > 0 && o.d < o.lungo + 42 && Math.abs(o.l - st.l) < o.largo) {
    st.passo = Math.min(st.passo, Math.max(70, o.v + (o.d - o.lungo - 6) * 2.4));
  }
  if (bene.male > 60) st.passo = Math.min(st.passo, 200);
}

/* Facile, medio, difficile. Cambia come si guida, mai la macchina: `andatura` è quanta della velocità massima si usa, `sparsi` quanto i piloti sono diversi
 * fra loro (il più lento va piano di tanto), `taglio` quanto si stringono le curve rispetto alla traiettoria migliore. */
const GUIDA = { sguardo: .18, sterzo: 3.1, scivola: .55, margine: 3 };
const LIVELLI = [{ ...GUIDA, andatura: .885, sparsi: .045, taglio: .8, vento: .25 }, { ...GUIDA, andatura: .945, sparsi: .04, taglio: .92, vento: .7 },
  { ...GUIDA, andatura: 1, sparsi: .03, taglio: 1, vento: 1 },
  { ...GUIDA, andatura: .9725, sparsi: .035, taglio: .96, vento: .85 }]; // 3: new offline Hard; historic index 2 is unchanged
const GUSTI = [0, -6, 6, -3, 3, -9, 9]; // non tutti in fila indiana: ognuno passa un po' più di qua o di là
function guida(c, race, ctl) {
  const f = race.aiFactor || 1, intermediate = f === 1.075 && ['race','elimination'].includes(race.mode) && !race.careerV2 && !race.careerParityV1 && !race.certifiedCareer && !race.tutorial, n = intermediate ? 3 : f < .95 ? 0 : f < 1.1 ? 1 : 2, L = LIVELLI[n], altrove = window.TTRRegole3D.di(race, 'altrove');
  const via = window.TTRRegole3D.di(race, 'traiettoria') || {}, corta = via.corte ? via.quale(c) || false : !!via.corta && race.regole3d.aperto && (via.corta.su ? via.corta.su(c) : !!c.onBridge || !!c.deskTry);
  const fermo = occupato(c, via.salti, corta), p = c.routeStableP ?? c.p;
  const scorcia = c.tryShortcut && !(p > .79) || c.boxTryPocket; // il ponte della colazione finisce a .79: da lì si torna a correre
  if (fermo || c.aiRecoveryUntil > race.time || scorcia || c.deskTry && !corta || altrove?.(c, race)) {
    c.pilota3d = null;
    return scorcia && !fermo ? aggira(c, race, ctl) : null;
  }
  if (c.pilota3d && c.pilota3d.corta !== corta) c.pilota3d = null;
  const S = perLivello(strada(race, corta, c), n), q = trova(S, c.x, c.y, corta ? c.pilota3d?.i : Math.round(p * S.N), 18);
  const orli = via.larga ? S.argini : [S.da, S.a]; // `larga`: chi è finito in una macchia, che la traiettoria evita per scelta, è ancora in strada
  if (Math.max(q.l - orli[1][q.i], orli[0][q.i] - q.l) > 60 || q.d > 170) { c.pilota3d = null; return null; } // lontano dalla strada: ci pensa chi sa rientrare
  let st = c.pilota3d;
  if (!st) {
    const dev = q.l - tra(S.linea, q.f);
    st = c.pilota3d = { corta, dev, meta: 0, gusto: GUSTI[c.id % 7], pensa: 0, passo: Infinity, guarda: 0, cmd: GAS,
      cima: c.profile.max * S.ritmo * (L.andatura - L.sparsi * (c.id * 3 % 8) / 7), deriva: window.TTRRegole3D.di(race, 'deriva') };
  }
  const dt = Math.min(.1, race.time - (st.ora ?? race.time));
  Object.assign(st, { ...q, ora: race.time });
  // si ripensa sette volte al secondo, e subito quando qualcuno lascia una macchia
  const nuova = race.oils?.length || 0;
  if (race.time >= st.pensa || nuova > st.macchie) { st.pensa = race.time + .14; sceglie(S, c, race, st); }
  st.macchie = nuova;
  st.dev += clamp(st.meta - st.dev, st.fretta ? -99 : -140 * dt, st.fretta ? 99 : 140 * dt);
  const sterzo = sterza(S, { x: c.x, y: c.y, a: c.a, speed: c.speed, sx: c.skidVX || 0, sy: c.skidVY || 0, aria: aria(st.deriva, c.x, c.y, race.time, race) }, st.f,
    st.dev, L, st.fretta);
  if (race.time >= st.guarda) {
    st.guarda = race.time + .045;
    st.cmd = GAS;
    if (c.speed > 90) {
      const a = immagina(S, c, st, L, GAS, race.turboSpintaV1===true, race);
      if (a.peggio > 0) {
        const b = immagina(S, c, st, L, ALZA, race.turboSpintaV1===true, race);
        st.cmd = b.peggio <= 0 || a.quando > .55 && b.peggio < a.peggio * .6 ? ALZA : FRENA;
        if (st.cmd === FRENA && immagina(S, c, st, L, FRENA, race.turboSpintaV1===true, race).peggio > a.peggio - 1) st.cmd = ALZA; // frenare non serve: tanto vale tenere il volante
      }
    }
  }
  const attesa = window.TTRRegole3D.di(race, 'aspetta')?.(c, race) ?? Infinity; // qualcosa che passa e non si può schivare (il treno): si arriva quando è passato
  const lento = c.speed > Math.min(st.passo, attesa) + 6, frena = st.cmd === FRENA || lento, basta = !(c.boost > 0) && c.speed > st.cima;
  return { steer: sterzo, gas: !frena && !basta && st.cmd !== ALZA && attesa > 12, pedal: frena, brake: false, reverseActive: false, reverseDenied: false };
}
/* Quando al volante c'è il pilota di sempre perché si va a prendere una scorciatoia, questo gli fa solo girare attorno alle macchie d'olio. */
function aggira(c, race, ctl) {
  const v = Math.max(90, c.speed), h = Math.atan2(Math.sin(c.a) * v + (c.skidVY || 0), Math.cos(c.a) * v + (c.skidVX || 0)), co = Math.cos(h), si = Math.sin(h);
  let vicina = null;
  for (const o of race.oils || []) {
    if (o.owner === c.id || !((o.t ?? 1) > .25)) continue;
    const dx = o.x - c.x, dy = o.y - c.y, d = dx * co + dy * si, l = dy * co - dx * si, largo = (o.r || 31) + 16;
    if (d > 0 && d < 50 + v * .8 && Math.abs(l) < largo && (!vicina || d < vicina.d)) vicina = { d, l, largo };
  }
  if (!vicina) return ctl;
  const lato = vicina.l > 0 ? -1 : 1, serve = Math.atan2(vicina.largo - Math.abs(vicina.l), Math.max(24, vicina.d - 20));
  return { ...ctl, steer: clamp((ctl.steer || 0) * .25 + lato * serve * 3.4, -1, 1) };
}
window.TTRPilota3D = Object.freeze({ guida, strada, trova, anello });
})();
