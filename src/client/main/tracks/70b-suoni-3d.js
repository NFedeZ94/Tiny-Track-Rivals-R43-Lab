/* Tiny Track Rivals — suoni dei circuiti 3D. Fatti con le formule e calcolati una volta sola: nessun file da scaricare, nessun campione di altri.
 * Una ricetta è una lista di colpi. campana: nota che si spegne (secondo d'inizio, frequenza, durata, volume, scivolata all'attacco).
 * soffio: fruscio filtrato (inizio, durata, volume, taglio basso, taglio alto, tremolio al secondo, dopo quanto finisce). 05-audio.js li cerca
 * qui per nome. */
(() => {
'use strict';
const campana = (...q) => ['campana', ...q], soffio = (...q) => ['soffio', ...q];
// Biglia contro biglia: note altissime, tutte finite in due centesimi di secondo.
const clac = (t, v) => [campana(t, 2480, .011, .8 * v), campana(t, 4120, .006, .5 * v), campana(t, 6350, .004, .3 * v), campana(t, 1230, .009, .3 * v),
  soffio(t, .004, .7 * v, 2000, 12000)];
// Metallo sottile che tintinna; legno piccolo che picchia sul legno.
const tin = (t, v, k = 1) => [campana(t, 3380 * k, .022, .55 * v), campana(t, 5640 * k, .013, .35 * v), campana(t, 7920 * k, .006, .2 * v),
  soffio(t, .002, .45 * v, 3000, 12000)];
// Una bolla che scoppia: un filo d'aria e una nota brevissima che sale. Vetro: tre armoniche stonate. Una perla dura sulla ceramica.
const scoppio = (t, v, k = 1) => [campana(t, 880 * k, .009, .7 * v, -.45), campana(t, 1930 * k, .005, .35 * v, -.3),
  soffio(t, .004, .6 * v, 1600, 9500)];
const bicchiere = (t, v, k = 1) => [campana(t, 1720 * k, .11, .6 * v), campana(t, 4310 * k, .06, .34 * v), campana(t, 7480 * k, .03, .16 * v),
  soffio(t, .003, .5 * v, 2500, 12000)];
const perlina = (t, v, i) => [campana(t, 2050 + i * 7 % 5 * 210, .008, .6 * v), campana(t, 3900 + i * 3 % 4 * 260, .005, .3 * v),
  soffio(t, .002, .3 * v, 2000, 10000)];
const legnetto = (t, v, i) => [campana(t, 1180 + i * 7 % 5 * 95, .012, .6 * v), campana(t, 2260 + i * 3 % 4 * 130, .006, .3 * v),
  soffio(t, .003, .4 * v, 1500, 9000)];
const RICETTE = {
  // Cordoli: cereali che scricchiolano, fiches che ticchettano. Piano, perché tornano spesso.
  cric: { v: .3, colpi: [soffio(0, .006, .7, 1500, 8000), soffio(.018, .004, .4, 2200, 9000)] },
  croc: { v: .5, colpi: [soffio(0, .012, .9, 700, 5200), campana(0, 210, .02, .4, .5), ...[.022, .041, .067, .1].map((t, i) => soffio(t, .006,
    .6 - i * .1, 1800, 9000))] },
  tic: { v: .28, colpi: [campana(0, 3150, .007, .7), campana(0, 4730, .004, .4), soffio(0, .002, .5, 2500, 12000)] },
  fiches: { v: .5, colpi: [0, .034, .061, .112].flatMap((t, i) => [campana(t, 2950 + i * 260, .009, .8 - i * .15), campana(t, 4700 + i * 190, .005,
    .4 - i * .08),
    soffio(t, .003, .5, 2200, 11000)]) },
  // Colazione: scatta la molla, suona il campanellino, il pane atterra e sbriciola.
  tostapane: { v: .85, colpi: [soffio(0, .03, .8, 900, 6000), campana(0, 640, .035, .5), campana(0, 1490, .022, .35), campana(.02, 190, .05, .4),
    campana(.075, 2093, .34, .5), campana(.075, 4215, .16, .2), campana(.075, 6330, .07, .1)] },
  fetta: { v: .95, colpi: [campana(0, 82, .085, 1, .9), soffio(0, .05, .8, 180, 1700), campana(.14, 96, .05, .4, .6), soffio(.14, .03, .35, 250, 2200),
    ...[.012, .03, .047, .07, .1, .125, .16, .2, .25].map((t, i) => soffio(t, .007, .5 - i * .04, 2200, 9000))] },
  // Biliardo: la stecca colpisce la bianca, la bianca colpisce la biglia, la biglia cade in buca e corre nel canale di legno.
  stecca: { v: .7, colpi: [campana(0, 1120, .012, .6), campana(0, 2350, .007, .3), campana(0, 305, .035, .35), soffio(0, .01, .6, 500, 5200)] },
  biglie: { v: .95, colpi: clac(0, 1) },
  // Chi gioca corre nel canale di legno: un rotolio che sale e poi si ferma.
  canale: { v: .5, colpi: [soffio(0, 6, 1, 90, 520, 17, 2.6), ...Array.from({ length: 17 }, (_, i) => campana(.12 + i * .145, 176 + i % 4 * 17, .03, .3))] },
  buca: { v: 1, colpi: [campana(0, 104, .085, 1, .7), soffio(0, .06, .7, 140, 950), campana(.095, 236, .05, .55), campana(.095, 524, .028, .3),
    soffio(.095, .025, .35, 300, 2600), soffio(.15, 1.2, 1.15, 130, 700, 13, .8),
    ...Array.from({ length: 9 }, (_, i) => campana(.19 + i * .082, 318 + i % 3 * 24, .024, .34 - i * .02)), ...clac(.97, .7), ...clac(1.055, .32)] },
  // Un dado sul panno: uno schiocco secco e il tonfo morbido sotto.
  dado: { v: .5, colpi: [campana(0, 1540, .011, .7), campana(0, 2870, .006, .4), campana(0, 236, .03, .5, .4), soffio(0, .008, .6, 500, 5200)] },
  // Scrivania: graffette che tintinnano, la puntina che salta, l'elastico che tira, il righello che cade sulle rampe.
  graffetta: { v: .24, colpi: tin(0, 1) },
  graffette: { v: .44, colpi: [0, .05, .115, .2].flatMap((t, i) => tin(t, 1 - i * .19, 1 + i * .07)) },
  puntina: { v: .8, colpi: [campana(0, 470, .022, .9, 1.4), soffio(0, .006, .7, 1400, 9000), ...tin(.012, .5, .8), ...[.36, .47, .54].flatMap((t, i) => [
    campana(t, 1350 + i * 160, .01, .4 - i * .1), ...tin(t, .35 - i * .1)])] },
  elastico: { v: .8, colpi: [soffio(0, .012, .6, 300, 2600), campana(0, 168, .17, .9, .35), campana(0, 177, .15, .6, .35), campana(0, 338, .09, .45, .3),
    campana(0, 512, .05, .25, .3)] },
  // Un'asta di legno che cade su due gomme e traballa: i tre rimbalzi sono quelli che si vedono (`scatto` in pista.js).
  righello: { v: 1, colpi: [campana(0, 116, .06, 1, .8), soffio(0, .02, .9, 260, 4400), campana(0, 655, .032, .5), campana(0, 1210, .02, .35),
    ...[.185, .37, .555].flatMap((t, i) => { const k = .58 / (1 + i * 1.1); return [campana(t, 540 + i * 45, .018, .7 * k), campana(t, 152, .026, .6 * k, .5),
      soffio(t, .006, .6 * k, 600, 5200)]; })] },
  righelloSu: { v: .42, colpi: [campana(0, 262, .05, .6), campana(0, 705, .026, .35), soffio(0, .016, .45, 260, 3000)] },
  // Il cavo del mouse sotto le ruote e l'atterraggio; l'anello elastico, più leggero.
  cavo: { v: .46, colpi: [campana(0, 128, .032, .9, .5), soffio(0, .012, .5, 200, 1800), campana(.2, 96, .03, .55, .6), soffio(.2, .014, .4, 150, 1500)] },
  anello: { v: .38, colpi: [campana(0, 262, .07, .7, .25), campana(0, 271, .06, .5, .25), campana(0, 532, .03, .25, .2), soffio(0, .005, .3, 400, 3000)] },
  // Contro le cose: gomma che ributta indietro, metallo che ferma, un rotolo di nastro che scappa via.
  gomma: { v: .6, colpi: [campana(0, 142, .05, 1, .8), campana(0, 238, .035, .4, .6), soffio(0, .012, .5, 180, 1500)] },
  temperino: { v: .55, colpi: [campana(0, 890, .05, .6), campana(0, 2140, .06, .4), campana(0, 3620, .035, .25), campana(0, 212, .02, .5),
    soffio(0, .006, .6, 900, 8000)] },
  nastro: { v: .55, colpi: [campana(0, 196, .03, .8, .4), campana(0, 415, .02, .4), soffio(0, .012, .6, 250, 2600), soffio(.05, .3, .32, 200, 1100, 14, .5)] },
  // Chi cade nell'inchiostro: tonfo, schizzo, bolle.
  tuffo: { v: .95, colpi: [campana(0, 92, .08, .8, .9), soffio(0, .1, 1, 260, 3400), ...[.15, .25, .34, .48, .63].map((t, i) => campana(t, 390 + i % 3 * 85,
    .035, .5 - i * .07, -.55))] },
  // Il portapenne di latta che si rovescia, le matite di legno che rotolano via.
  barattolo: { v: .95, colpi: [0, .17, .27].flatMap((t, i) => [campana(t, 98, .06, .9 - i * .35, .8), campana(t, 610, .12, .5 - i * .17), campana(t, 1430, .07,
    .3 - i * .1), soffio(t, .018, .7 - i * .25, 300, 5200)]) },
  matite: { v: .6, colpi: [soffio(0, .5, .5, 220, 1300, 19, .95),
    ...[0, .06, .1, .17, .26, .33, .45, .56, .7].flatMap((t, i) => legnetto(t, .8 - i * .07, i))] },
  matita: { v: .36, colpi: [soffio(0, .3, .4, 220, 1200, 15, .6), ...[0, .09, .2, .34].flatMap((t, i) => legnetto(t, .8 - i * .16, i + 2))] },
  // Bagno: bolle di sapone che scoppiano sotto le ruote, una sola di striscio, tre o quattro di petto.
  bolla: { v: .26, colpi: scoppio(0, 1) },
  bolle: { v: .44, colpi: [0, .032, .071, .118].flatMap((t, i) => scoppio(t, 1 - i * .18, 1 + (i * 7 % 4) * .13)) },
  // La papera di gomma: l'aria esce dal fischietto, due note che salgono e una che ricade.
  papera: { v: .7, colpi: [campana(0, 930, .05, .8, -.34), campana(0, 1870, .035, .34, -.34), campana(0, 2800, .02, .16, -.34), soffio(0, .05, .28, 1200, 6500),
    campana(.115, 760, .055, .62, .3), campana(.115, 1530, .035, .26, .3), soffio(.115, .05, .2, 1000, 5200), campana(0, 150, .03, .4, .5)] },
  // Il rubinetto: la manopola cigola, poi l'acqua scroscia nel lavabo per quasi tre secondi.
  rubinetto: { v: .56, colpi: [campana(0, 1240, .05, .28, -.12), campana(.07, 1410, .05, .24, -.12), campana(.02, 410, .02, .4),
    soffio(.16, 2.6, 1, 420, 5200, 23, 2.8), soffio(.22, 2.4, .7, 140, 900, 9, 2.7),
    ...Array.from({ length: 16 }, (_, i) => campana(.4 + i * .15, 420 + i * 5 % 7 * 74, .02, .22, -.4))] },
  // La schiuma che sale: un frizzare fitto che cresce e si spegne.
  schiuma: { v: .55, colpi: [soffio(0, 1.1, .8, 2600, 11000, 31, 1.35), soffio(.05, .9, .4, 700, 3200, 17, 1.2),
    ...Array.from({ length: 26 }, (_, i) => scoppio(.04 + i * .047 + i * 13 % 5 * .006, .34, 1 + i * 7 % 6 * .12)).flat()] },
  // Il barattolo di vetro: prima traballa sul fondo, poi si corica e il tappo salta via.
  vetro: { v: .5, colpi: [0, .14, .26, .36, .44, .51].flatMap((t, i) => bicchiere(t, .55 + i * .06, 1 + i % 2 * .05)) },
  vaso: { v: .95, colpi: [...bicchiere(0, 1, .82), ...bicchiere(.13, .5, .86), ...bicchiere(.23, .25, .9), campana(0, 132, .06, .9, .6),
    soffio(0, .02, .7, 300, 4200), campana(.05, 520, .012, .5), campana(.05, 1180, .007, .3)] },
  // Le perle da bagno rotolano sulla ceramica e cadono in acqua.
  perle: { v: .5, colpi: [soffio(0, .5, .35, 900, 4200, 27, .9),
    ...Array.from({ length: 15 }, (_, i) => perlina(i * .055 + i * 11 % 4 * .009, .8 - i * .035, i)).flat()] },
  plop: { v: .5, colpi: [0, .16, .29].flatMap((t, i) => [campana(t, 340 + i * 95, .035, .9 - i * .22, -.5), soffio(t, .012, .4 - i * .1, 500, 3600)]) },
};
// Un caso tutto suo: un suono non deve mai spostare i numeri casuali della gara.
const dado = seme => () => { seme = (Math.imul(seme, 1664525) + 1013904223) >>> 0; return seme / 2147483648 - 1; };
function onda(nome, rate) {
  const { v, colpi } = RICETTE[nome], coda = q => q[1] + (q[0] === 'campana' ? q[3] * 7 : q[7] ?? q[2] * 7),
    lungo = Math.ceil((Math.max(...colpi.map(coda)) + .01) * rate);
  const b = new Float32Array(lungo), caso = dado(7);
  for (const [tipo, t, ...q] of colpi) {
    const da = Math.round(t * rate), attacco = .0006 * rate;
    if (tipo === 'campana') {
      const [f, tau, vol, scivola = 0] = q;
      let fase = 0;
      for (let i = 0; i < Math.min(lungo - da, tau * 7 * rate); i++) {
        fase += 6.283185307 * f * (1 + scivola * Math.exp(-i / rate / .012)) / rate;
        b[da + i] += Math.sin(fase) * vol * Math.exp(-i / rate / tau) * Math.min(1, i / attacco);
      }
    } else {
      const [tau, vol, basso, alto, trema = 0, fino = tau * 7] = q, a = 1 - Math.exp(-6.283 * alto / rate), c = 1 - Math.exp(-6.283 * basso / rate);
      const n = Math.min(lungo - da, fino * rate);
      let su = 0, sotto = 0, giu = 0;
      for (let i = 0; i < n; i++) {
        su += a * (caso() - su);
        sotto += a * (su - sotto);
        giu += c * (sotto - giu);
        const o = trema ? .5 + .5 * Math.sin(6.283 * trema * i / rate * (1 - .2 * i / n)) ** 2 : 1;
        b[da + i] += (sotto - giu) * 3 * vol * o * Math.exp(-i / rate / tau) * Math.min(1, i / attacco, (n - i) / rate / .05);
      }
    }
  }
  // Stesso picco per tutti, con le punte arrotondate; gli ultimi millesimi sfumano a zero.
  let alto = 0;
  for (let i = 0; i < lungo; i++) { b[i] = Math.tanh(b[i] * 1.1); alto = Math.max(alto, Math.abs(b[i])); }
  const fine = Math.round(.008 * rate);
  for (let i = 0; i < lungo; i++) b[i] *= v / alto * Math.min(1, (lungo - 1 - i) / fine);
  return b;
}
const pronti = new Map();
function suona(nome, ctx, uscita, quando = ctx.currentTime) {
  const chiave = nome + ':' + ctx.sampleRate;
  let dati = pronti.get(chiave);
  if (!dati) pronti.set(chiave, dati = onda(nome, ctx.sampleRate));
  const b = ctx.createBuffer(1, dati.length, ctx.sampleRate), s = ctx.createBufferSource();
  b.getChannelData(0).set(dati);
  s.buffer = b;
  s.connect(uscita);
  s.onended = () => s.disconnect();
  s.start(quando);
  return true;
}
const nomi = Object.freeze(Object.keys(RICETTE));
window.TTRSuoni3D = Object.freeze({ nomi, ha: nome => Object.hasOwn(RICETTE, nome), onda, suona });
})();
