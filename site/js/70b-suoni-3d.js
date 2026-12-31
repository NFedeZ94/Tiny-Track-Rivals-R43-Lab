/* Tiny Track Rivals — suoni dei circuiti 3D. Fatti con le formule e calcolati una volta sola: nessun file da scaricare, nessun campione di altri.
 * Una ricetta è una lista di colpi. campana: nota che si spegne (secondo d'inizio, frequenza, durata, volume, scivolata all'attacco).
 * soffio: fruscio filtrato (inizio, durata, volume, taglio basso, taglio alto, tremolio al secondo, dopo quanto finisce, in quanto sale). 05-audio.js li
 * cerca qui per nome. */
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
// Un barattolo di latta pieno: sordo, con un filo di metallo, e un secondo colpo più piano.
const barattolino = (t, v, k) => [campana(t, 620 * k, .05, .7 * v, .1), campana(t, 1560 * k, .03, .45 * v), campana(t, 2870 * k, .018, .25 * v),
  soffio(t, .005, .5 * v, 700, 6000), campana(t + .09, 640 * k, .03, .3 * v)];
const chicco = (t, v, k) => [campana(t, 640 * k, .01, .8 * v, -.4), campana(t, 1420 * k, .006, .3 * v, -.3), soffio(t, .006, .7 * v, 700, 6000)];
const biglietta = (t, v, i) => [campana(t, 3300 + i * 7 % 5 * 260, .014, .55 * v), campana(t, 6100 + i * 3 % 4 * 310, .007, .3 * v), soffio(t, .002, .4 * v, 3000, 10000)];
// Canne di legno: ogni nota è fatta di grani corti, così dura quanto serve.
const canne = (note, k) => note.flatMap(([da, dura]) => Array.from({ length: Math.round(dura / .02) }, (_, i) => {
  const t = da + i * .02, u = i * .02 / dura, v = Math.min(1, u * 9 + .25) * Math.min(1, (1 - u) * 5 + .15);
  return [...[622, 784, 932].map((n, j) => campana(t, n * k * (1 + .012 * Math.min(1, u * 6)), .02, .34 * v * (1 - j * .16))), soffio(t, .016, .1 * v, 900, 4200)];
}).flat());
const RICETTE = {
  // Ordinary authored shortcut mechanisms. One original, non-musical effect per
  // activation, using the same materials/noise engine as the first three tracks.
  scLavabo: {v:.80,colpi:[campana(0,420,.025,.65,.5),...tin(.04,.40,.8),soffio(.10,.36,.95,420,5200,9,1.05),...[.34,.53,.74,.91].map((t,i)=>campana(t,390+i*70,.045,.36,-.5))]},
  scOfficina: {v:.88,colpi:[...tin(0,.8,.65),soffio(.08,.15,.65,160,2300,13,.65),campana(.12,102,.14,.65,.3),...tin(.45,.65,.55),campana(.58,88,.10,.9,.55)]},
  scGardenBridge: {v:.76,colpi:[...legnetto(0,.8,1),soffio(.03,.20,.63,250,2900,8,.7),...legnetto(.31,.6,3),...legnetto(.65,.9,2),campana(.65,100,.07,.8,.4)]},
  scGardenSaucer: {v:.78,colpi:[soffio(0,.20,.75,260,3800,12,.70),campana(.12,540,.07,.65,-.25),...tin(.47,.5,.75),campana(.53,155,.085,.8,.45)]},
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
  // Il phon: scatta l'interruttore, il motore prende giri, poi l'aria soffia forte per due secondi e mezzo e si spegne.
  phon: { v: .6, colpi: [campana(0, 1650, .008, .5), soffio(0, .003, .5, 1500, 9000), soffio(.04, 9, .5, 180, 900, 61, 3.5, .8),
    soffio(.35, 9, 1, 700, 5200, 7, 3.1, .7), soffio(.04, 9, .22, 2400, 9000, 0, 3.5, 1), campana(3.35, 1420, .008, .35)] },
  // La saponetta bagnata contro il paraurti: un tonfo molle, uno squittio e tre bolle.
  saponetta: { v: .62, colpi: [campana(0, 176, .045, 1, .7), soffio(0, .02, .6, 220, 2000), campana(.045, 1180, .05, .34, -.3), campana(.045, 2350, .03, .14, -.3),
    ...[.09, .13, .18].flatMap((t, i) => scoppio(t, .5 - i * .12, 1 + i * .2))] },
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
  // La cassa che suona: il cassetto scatta, due campanelli. Poi il nastro che parte: il motore sale, i rulli battono il passo.
  cassa: { v: .7, colpi: [soffio(0, .014, .7, 600, 5200), campana(0, 310, .02, .5, .4), campana(.03, 180, .04, .6, .5), campana(.1, 2640, .22, .6),
    campana(.1, 3960, .16, .3), campana(.1, 5290, .12, .22), campana(.19, 2640, .3, .5), campana(.19, 5290, .14, .16), ...tin(.31, .4, .8),
    soffio(.29, .03, .5, 300, 2600)] },
  rullo: { v: .6, colpi: [soffio(0, 9, .6, 70, 420, 23, 1.9, .5), campana(0, 92, .5, .35, -.35), campana(.02, 184, .4, .2, -.35),
    ...Array.from({ length: 12 }, (_, i) => campana(.25 + i * .125, 238 + i % 3 * 22, .014, .28))] },
  // La sbarra abbassata, contro il paraurti.
  stanga: { v: .62, colpi: [campana(0, 420, .05, .8, .4), campana(0, 1120, .03, .4), campana(0, 1730, .02, .25), soffio(0, .008, .6, 400, 4200),
    campana(.11, 395, .035, .35, .3)] },
  // I cordoli: di striscio fruscia la carta, di petto si schiaccia la caramella.
  caramella: { v: .28, colpi: [soffio(0, .004, .6, 2600, 11000), soffio(.014, .003, .4, 3200, 12000), campana(0, 2380, .006, .3)] },
  caramelle: { v: .5, colpi: [campana(0, 1980, .01, .7), campana(0, 3350, .006, .4), soffio(0, .006, .8, 1800, 9500), campana(.028, 1640, .01, .5),
    soffio(.03, .005, .6, 2600, 11000), soffio(.058, .004, .5, 3000, 12000)] },
  // Il robot lavapavimenti: un tonfo di plastica e due note, una giù dall'altra.
  lavapavimenti: { v: .62, colpi: [campana(0, 158, .05, 1, .6), soffio(0, .014, .7, 180, 1800), campana(0, 610, .02, .4), campana(.13, 1320, .05, .34),
    campana(.22, 990, .07, .34)] },
  // Un barattolo che cade e rimbalza; la piramide che viene giù.
  pelato: { v: .42, colpi: barattolino(0, 1, 1) },
  pelati: { v: .72, colpi: Array.from({ length: 9 }, (_, i) => barattolino(i * .043 + i * 7 % 4 * .008, .9 - i * .06, 1 + i * 5 % 6 * .05)).flat() },
  // Il telefono: sette note di vetro e il ronzio della vibrazione sul legno; poi scivola giù e tocca il tavolino. Contro la custodia di gomma si rimbalza sordo.
  squillo: { v: .66, colpi: [...[[0, 1318], [.11, 1568], [.22, 1976], [.33, 1760], [.55, 1318], [.66, 1568], [.77, 1976]].flatMap(([t, f]) =>
    [campana(t, f, .1, .55), campana(t, f * 2.76, .03, .16)]), soffio(.02, 9, .55, 80, 380, 23, 1.2)] },
  scivola: { v: .5, colpi: [soffio(0, .24, .7, 300, 3800, 14, .62), campana(.6, 210, .04, .6, .4), campana(.6, 940, .014, .3),
    soffio(.6, .008, .5, 300, 3200)] },
  telefono: { v: .6, colpi: [campana(0, 188, .045, 1, .6), soffio(0, .016, .5, 200, 1700), campana(.01, 1180, .008, .16)] },
  // Le ruote sui tasti del telecomando: una fila di scatti di gomma.
  tasti: { v: .42, colpi: Array.from({ length: 16 }, (_, i) => i * .066 + i * 5 % 3 * .006).flatMap((t, i) =>
    [campana(t, 1720 + i * 5 % 4 * 170, .005, .5), campana(t, 400 + i % 3 * 30, .009, .45), soffio(t, .002, .4, 1400, 9000)]) },
  // I cordoli di popcorn: di striscio si sfregano, di petto scricchiolano.
  popcorn: { v: .26, colpi: [soffio(0, .004, .6, 900, 6500), campana(0, 690, .006, .35), soffio(.016, .003, .4, 1200, 8000)] },
  popcorni: { v: .46, colpi: [soffio(0, .012, .9, 500, 4800), campana(0, 330, .012, .5, .4), ...[.02, .038, .06, .09].map((t, i) => soffio(t, .005, .6 - i * .1,
    1400, 7800)), campana(.038, 820, .006, .25)] },
  // Un chicco che scoppia; due insieme.
  pop: { v: .5, colpi: chicco(0, 1, 1) },
  poppop: { v: .55, colpi: [...chicco(0, 1, .9), ...chicco(.07, .8, 1.2)] },
  // Il gatto, svegliato a metà: fusa e un miagolio corto, fatto di grani che salgono e scendono. Il cuscino, uno sbuffo.
  gatto: { v: .5, colpi: [soffio(0, 9, .5, 120, 900, 27, .2), ...Array.from({ length: 15 }, (_, i) => {
    const k = i / 14, f = 400 + 330 * Math.sin(Math.PI * Math.min(1, .1 + k * 1.05)), t = .1 + i * .024, v = Math.sin(Math.PI * (.08 + .9 * k));
    return [campana(t, f, .028, .5 * v), campana(t, f * 2, .024, .34 * v), campana(t, f * 3, .018, .2 * v), campana(t, f * 5, .01, .09 * v)];
  }).flat()] },
  cuscino: { v: .62, colpi: [soffio(0, .05, 1, 90, 900), campana(0, 92, .05, .7, .6), soffio(.03, .09, .4, 200, 1500)] },
  // La stanza dei giochi. Il fischio del trenino di legno: tre canne insieme, corte e poi lunghe; quello corto avvisa che sta per attraversare la strada.
  fischio: { v: .5, colpi: canne([[0, .13], [.2, .5]], 1) },
  fischietto: { v: .3, colpi: canne([[0, .2]], 1.06) },
  // Le catene che corrono nei loro anelli e il ponte di legno che cade: un tonfo, il rimbalzo, un ultimo tocco.
  catene: { v: .5, colpi: Array.from({ length: 9 }, (_, i) => tin(i * .052 + i * 5 % 3 * .008, .55 + .06 * i, .62 + i * 3 % 4 * .07)).flat() },
  ponte: { v: .95, colpi: [campana(0, 92, .085, 1, .7), campana(0, 236, .03, .5), soffio(0, .03, .8, 160, 2200), ...legnetto(.004, .7, 1), campana(.34, 104, .05, .5, .5),
    ...legnetto(.342, .5, 3), campana(.52, 118, .03, .25, .4)] },
  portone: { v: .66, colpi: [campana(0, 128, .05, 1, .5), campana(0, 342, .02, .45), soffio(0, .014, .5, 180, 1800), ...legnetto(.003, .35, 2)] },
  // Le ruote sulle assi del ponte, e sui binari ai passaggi a livello.
  tavole: { v: .5, colpi: Array.from({ length: 6 }, (_, i) => [...legnetto(i * .062 + i * 3 % 2 * .009, .5, i), campana(i * .062, 176 + i * 5 % 3 * 22, .014, .55)]).flat() },
  binari: { v: .42, colpi: [...legnetto(0, .8, 1), campana(0, 196, .016, .7), ...legnetto(.085, .7, 4), campana(.085, 178, .016, .6)] },
  // Il trenino che sposta un'auto: legno pieno e un campanello.
  trenino: { v: .72, colpi: [campana(0, 150, .04, 1, .5), ...legnetto(0, .9, 0), soffio(0, .012, .6, 260, 3000), campana(.03, 2093, .09, .22), campana(.03, 5230, .04, .1)] },
  // La rampa che lancia: una molla di plastica e l'aria sotto le ruote.
  molla: { v: .55, colpi: [campana(0, 210, .07, .9, -.9), campana(.01, 420, .05, .45, -.8), soffio(.03, .3, .45, 500, 5200, 9, .3)] },
  // Lo xilofono: otto lamine di metallo, dal do al do.
  ...Object.fromEntries([523.25, 587.33, 659.26, 698.46, 783.99, 880, 987.77, 1046.5].map((n, i) => ['nota' + i, { v: .55, colpi: [campana(0, n, .3, .8), campana(0, n * 2.76, .09, .24),
    campana(0, n * 5.4, .03, .1), soffio(0, .003, .3, 1500, 9000)] }])),
  // I cordoli di mattoncini: plastica dura, un tic di striscio, due toc di petto.
  mattoncino: { v: .24, colpi: [campana(0, 2450, .005, .5), campana(0, 3820, .003, .3), soffio(0, .002, .5, 1800, 9000)] },
  mattoncini: { v: .44, colpi: [campana(0, 1240, .009, .8), campana(0, 2680, .006, .5), soffio(0, .005, .7, 900, 8000), campana(.034, 1510, .007, .5), campana(.034, 3100, .004, .3)] },
  // Il cassettino di legno che si rovescia, e le biglie di vetro che toccano il pavimento e rotolano.
  cassetto: { v: .7, colpi: [campana(0, 210, .03, .8, .3), ...legnetto(0, .9, 2), ...legnetto(.09, .6, 0), ...Array.from({ length: 9 }, (_, i) => biglietta(.12 + i * .035 + i * 7 % 4 * .01, .5, i)).flat()] },
  biglia: { v: .4, colpi: [...biglietta(0, 1, 1), ...biglietta(.09, .5, 2), soffio(.02, .42, .16, 700, 2600, 16, .5)] },
  // La lavanderia. La centrifuga prende giri: il motore che sale, il cestello che batte sempre più fitto. Da vicino, a regime, ronza e basta.
  centrifuga: { v: .8, colpi: [...Array.from({ length: 46 }, (_, i) => { const u = i / 45, t = i * .052, v = Math.min(1, .3 + u * 1.7) * Math.min(1, (1 - u) * 6 + .12);
    return [campana(t, 46 + 86 * u * u, .046, .55 * v), campana(t, (46 + 86 * u * u) * 2.03, .03, .22 * v * u)]; }).flat(), soffio(0, 2.3, .4, 90, 900, 17, 2.2, .9),
    ...Array.from({ length: 13 }, (_, i) => tin(.35 + i * .148 + i * 7 % 4 * .012, .14 + .026 * i, .42 + i * 5 % 4 * .05)).flat()] },
  ronza: { v: .3, colpi: [...Array.from({ length: 30 }, (_, i) => campana(i * .055, 128 + i * 7 % 3 * 3, .046, .5 * Math.min(1, i / 6 + .1) * Math.min(1, (29 - i) / 8 + .08))), soffio(0, 1.6, .3, 90, 800, 21, 1.5, .4)] },
  // Una gamba di ferro che cede, l'asse che piomba sugli asciugamani, lo schizzo.
  gambe: { v: .6, colpi: [...tin(0, .7, .5), campana(0, 318, .03, .6, .2), ...tin(.045, .45, .62), campana(.045, 262, .025, .4)] },
  tonfo: { v: .9, colpi: [campana(0, 82, .075, 1, .8), soffio(0, .05, .7, 120, 1000), campana(.004, 196, .03, .4, .3), campana(.13, 94, .045, .4, .5), soffio(.13, .03, .3, 150, 900)] },
  acqua: { v: .62, colpi: [soffio(0, .2, .8, 500, 6800, 14, .5), soffio(.05, .34, .35, 900, 4200, 9, .4), ...[.06, .13, .19, .28, .37].map((t, i) => scoppio(t, .5 - i * .06, .6 + i * 5 % 4 * .13)).flat()] },
  // Le ruote sulla stoffa imbottita, contro la pila di asciugamani, sulla curva saponata.
  asse: { v: .5, colpi: [campana(0, 138, .028, .8, .4), soffio(0, .05, .5, 200, 1700), campana(.075, 122, .026, .6, .4), soffio(.075, .05, .4, 200, 1500)] },
  asciugamani: { v: .55, colpi: [campana(0, 104, .035, .8, .6), soffio(0, .07, .6, 140, 1300)] },
  schiumaPanni: { v: .4, colpi: [soffio(0, .2, .6, 900, 7000, 23, .3), soffio(.08, .3, .3, 1800, 8500, 11, .5), ...[.05, .14, .24].map((t, i) => scoppio(t, .4, .8 + i * .22)).flat()] },
  // La lamiera a onde dell'asse per lavare: un colpetto secco per volta. Il manico del rullo: su, e giù.
  lamiera: { v: .36, colpi: [campana(0, 640, .011, .7), campana(0, 1510, .007, .45), campana(0, 2870, .004, .25), soffio(0, .004, .5, 900, 6500)] },
  saltello: { v: .45, colpi: [campana(0, 286, .02, .7, .4), soffio(0, .008, .5, 300, 3000), campana(.26, 148, .032, .6, .5), soffio(.26, .02, .35, 200, 1800)] },
  // Il ferro che sbuffa, la sua piastra, un mucchio di panni, il fianco di lamiera della lavatrice.
  vapore: { v: .5, colpi: [soffio(0, 1.5, .75, 2600, 11000, 31, 1.2, .16), soffio(0, 1.3, .35, 900, 4200, 19, 1, .12), campana(0, 1240, .02, .2)] },
  ferro: { v: .6, colpi: [...tin(0, .8, .72), campana(0, 402, .05, .7, .1), campana(.002, 158, .03, .5, .4)] },
  panni: { v: .6, colpi: [campana(0, 92, .04, .9, .6), soffio(0, .09, .7, 130, 1200)] },
  pannello: { v: .7, colpi: [campana(0, 118, .11, 1, .25), campana(0, 243, .06, .5, .15), soffio(0, .02, .5, 200, 2400), ...tin(.012, .35, .5)] },
  // Quello che c'è sulla strada: la suola di gomma, la rocca di cartone, il sapone bagnato, la carta adesiva che si stacca.
  ciabatta: { v: .6, colpi: [campana(0, 172, .034, .9, .6), soffio(0, .014, .7, 300, 2600)] },
  rocca: { v: .56, colpi: [campana(0, 436, .018, .8, .2), campana(0, 985, .011, .4), soffio(0, .006, .5, 700, 5000), campana(.05, 470, .012, .3)] },
  saponePanni: { v: .55, colpi: [campana(0, 148, .03, .8, .5), soffio(0, .035, .45, 600, 3800), ...scoppio(.05, .35, .7)] },
  rotolo: { v: .55, colpi: [campana(0, 204, .028, .8, .3), soffio(.02, .08, .5, 1800, 8500, 40, .7)] },
  // La pallina di gomma con le punte: contro un'auto, e quando rimbalza lì vicino.
  palla: { v: .66, colpi: [campana(0, 214, .06, 1, .9), campana(0, 436, .03, .4, .7), soffio(0, .01, .4, 300, 2600), campana(.18, 232, .04, .3, .7)] },
  pallina: { v: .34, colpi: [campana(0, 246, .05, .9, .8), campana(0, 497, .024, .35, .6), soffio(0, .008, .4, 400, 3000)] },
  // I cordoli: mollette di legno, un tic di striscio, due toc e la molla di petto. I calzini che cadono: stoffa.
  molletta: { v: .24, colpi: [campana(0, 1560, .008, .6), campana(0, 2950, .004, .3), soffio(0, .002, .45, 1500, 9000)] },
  mollette: { v: .44, colpi: [...legnetto(0, .8, 1), ...legnetto(.033, .5, 3), campana(.012, 3620, .035, .12)] },
  calzino: { v: .3, colpi: [soffio(0, .06, .6, 180, 1500), campana(0, 118, .022, .35, .4)] },
  // La terrazza. La raffica: l'aria che sale, fischia fra le colonnine, fa correre la carta delle girandole e se ne va.
  raffica: { v: .62, colpi: [soffio(0, 3.7, .75, 260, 1500, 3, 1.7, .9), soffio(.5, 2.8, .4, 1500, 5200, 7, 1.2, .8), soffio(.3, 3, .22, 3200, 9500, 29, 1.1, .6),
    ...Array.from({ length: 34 }, (_, i) => campana(.55 + i * .078, 640 + 210 * Math.sin(i * .34), .075, .1 * Math.sin(Math.PI * (i + .5) / 34)))] },
  // Il cappello: la falda che sbatte mentre vola; poi si infila sulla lanterna di latta, che dondola.
  cappello: { v: .55, colpi: Array.from({ length: 9 }, (_, i) => [soffio(i * .15 + i * 3 % 4 * .012, .05, .7 - i * .05, 380, 3400), campana(i * .15, 132, .02, .35 - i * .03, .4)]).flat() },
  lanterna: { v: .6, colpi: [soffio(0, .06, .6, 300, 3600), ...tin(.02, .55, .62), campana(.02, 1180, .09, .4), campana(.022, 2130, .06, .22), ...tin(.3, .26, .6), campana(.3, 1165, .07, .2), ...tin(.62, .12, .6)] },
  paglia: { v: .5, colpi: [soffio(0, .05, .8, 900, 6200), soffio(.03, .06, .5, 500, 3200), campana(0, 150, .025, .5, .5)] },
  // La doga: la rincorsa sul legno e il labbro che molla.
  doga: { v: .7, colpi: [...legnetto(0, .8, 2), campana(0, 212, .05, .9, .35), campana(.07, 318, .06, .5, -.3), soffio(0, .03, .6, 300, 3200), ...legnetto(.05, .4, 4)] },
  legno: { v: .6, colpi: [campana(0, 188, .034, .9, .4), campana(0, 402, .022, .4), soffio(0, .012, .6, 300, 3200)] },
  // La pozza, il tubo di gomma sotto le ruote, la terra smossa, il coccio.
  splash: { v: .55, colpi: [soffio(0, .12, .8, 700, 7600, 16, .4), soffio(.05, .22, .4, 1400, 6000, 11, .4), ...[.05, .12, .2, .29].map((t, i) => scoppio(t, .45 - i * .07, .7 + i * 5 % 4 * .12)).flat()] },
  tubo: { v: .5, colpi: [campana(0, 126, .032, .9, .7), soffio(0, .012, .5, 240, 1900), campana(.062, 142, .028, .6, .6), soffio(.062, .01, .35, 240, 1900)] },
  terriccio: { v: .34, colpi: [soffio(0, .05, .8, 260, 2600), soffio(.045, .04, .5, 500, 3800), ...[.01, .034, .06].map((t, i) => chicco(t, .3, .7 + i * .18)).flat()] },
  coccio: { v: .6, colpi: [campana(0, 742, .045, .8, .05), campana(0, 1540, .026, .45), campana(0, 246, .03, .5, .4), soffio(0, .008, .6, 700, 6500)] },
  // La tartaruga che si chiude nel guscio; un limone che parte.
  guscio: { v: .58, colpi: [campana(0, 356, .026, .9, .3), campana(0, 812, .015, .45), soffio(0, .008, .5, 400, 4200), campana(.11, 262, .024, .4, .3), soffio(.09, .05, .3, 300, 2000)] },
  limone: { v: .46, colpi: [campana(0, 196, .026, .9, .5), soffio(0, .01, .5, 300, 2600), campana(.1, 210, .018, .35, .4)] },
  // I cordoli: una conchiglia di striscio, tre insieme di petto. I petali: quasi niente, un fruscio.
  conchiglia: { v: .24, colpi: [campana(0, 2280, .008, .6), campana(0, 3710, .005, .35), soffio(0, .003, .5, 1800, 10000)] },
  conchiglie: { v: .44, colpi: [0, .03, .058].flatMap((t, i) => [campana(t, 1920 + i * 330, .011, .75 - i * .16), campana(t, 3240 + i * 410, .006, .4 - i * .08), soffio(t, .004, .55, 1500, 9500)]) },
  petali: { v: .26, colpi: [soffio(0, 1.1, .5, 1800, 7000, 13, .8, .5), soffio(.3, .9, .3, 900, 4200, 7, .7, .6)] },
  // Il laboratorio. La provetta che frizza e il tappo che salta; la calamita contro l'asta; le biglie che le saltano addosso, una dopo l'altra.
  stappo: { v: .66, colpi: [soffio(0, .07, .35, 3000, 11000), campana(.06, 330, .034, .95, -.5), campana(.06, 742, .02, .5, -.4), soffio(.06, .02, .8, 400, 4200), soffio(.08, .7, .3, 3200, 11500, 31, .5)] },
  asta: { v: .6, colpi: [campana(0, 742, .16, .75), campana(.002, 1486, .1, .45), campana(0, 2230, .06, .26), campana(0, 196, .03, .5, .3), soffio(0, .004, .6, 1500, 9000)] },
  biglieAcciaio: { v: .56, colpi: Array.from({ length: 13 }, (_, i) => clac(i * .021 + i * 5 % 3 * .006, .85 - i * .035)).flat() },
  // L'azoto che cade e si spande, poi l'acqua che gela: scricchiola da un capo all'altro. Le ruote sul ghiaccio: un filo.
  azoto: { v: .6, colpi: [soffio(0, 2.4, .7, 900, 7600, 9, 1.4, .3), soffio(.1, 2, .4, 220, 900, 5, 1.2, .3), ...Array.from({ length: 12 }, (_, i) => scoppio(.25 + i * .15 + i * 7 % 4 * .02, .28, .6 + i * 5 % 6 * .12)).flat()] },
  gelo: { v: .6, colpi: Array.from({ length: 26 }, (_, i) => { const t = i * .042 + i * 7 % 5 * .008, v = .75 * (1 - i / 34); return [campana(t, 2900 + i * 11 % 9 * 340, .012, .55 * v, -.12), campana(t, 5200 + i * 5 % 7 * 410, .006, .3 * v), soffio(t, .006, .6 * v, 2500, 11500)]; }).flat() },
  ghiaccio: { v: .26, colpi: [soffio(0, .3, .6, 2600, 9000, 21, .9, .2), campana(.05, 3650, .02, .16), campana(.17, 4320, .016, .12)] },
  // Il fluido: uno schiaffo secco per chi corre, un risucchio per chi affonda. L'ancoretta di plastica, il peso di ottone, il vetro delle sponde.
  fluidoDuro: { v: .46, colpi: [campana(0, 172, .02, .9, .5), soffio(0, .014, .8, 300, 3000), campana(.09, 186, .017, .6, .5), soffio(.09, .011, .5, 300, 3000)] },
  fluidoMolle: { v: .44, colpi: [campana(0, 176, .05, .8, -.55), campana(.11, 142, .06, .6, -.5), soffio(.02, .1, .3, 200, 1300)] },
  ancoretta: { v: .52, colpi: [campana(0, 1040, .012, .75), campana(0, 2140, .008, .4), soffio(0, .004, .6, 900, 7500), campana(.05, 990, .009, .35)] },
  ottone: { v: .62, colpi: [campana(0, 1180, .24, .6), campana(0, 2955, .13, .32), campana(.002, 1204, .2, .3), campana(0, 318, .035, .7, .3), soffio(0, .005, .7, 700, 7000)] },
  vetrino: { v: .44, colpi: bicchiere(0, .8, 1.28) },
  girevole: { v: .3, colpi: [soffio(0, .5, .5, 300, 1700, 12, 1.2, .3), ...[0, .11, .22, .33].map((t, i) => campana(t, 620 + i * 40, .01, .35 - i * .06))] },
  // Le cose leggere: una provettina di plastica, un tappo di gomma. I cordoli: un tappo di striscio, tre insieme di petto. La schiuma che trabocca.
  provettina: { v: .4, colpi: [campana(0, 1380, .013, .65), campana(0, 2690, .007, .3), soffio(0, .003, .5, 1200, 8000), campana(.07, 1460, .01, .35), campana(.13, 1410, .008, .2)] },
  gommino: { v: .48, colpi: [campana(0, 148, .03, .9, .6), soffio(0, .008, .4, 240, 1900), campana(.12, 156, .024, .45, .5), campana(.21, 151, .018, .25, .5)] },
  tappino: { v: .24, colpi: [campana(0, 1720, .007, .6), campana(0, 3080, .004, .3), soffio(0, .003, .5, 1400, 9000)] },
  tappini: { v: .44, colpi: [0, .032, .06].flatMap((t, i) => [campana(t, 1540 + i * 190, .01, .75 - i * .16), campana(t, 2860 + i * 260, .006, .4 - i * .08), soffio(t, .004, .55, 1200, 8800)]) },
  elefante: { v: .34, colpi: [soffio(0, 1.5, .55, 350, 3000, 17, 1, .3), ...Array.from({ length: 18 }, (_, i) => scoppio(.06 + i * .078 + i * 7 % 5 * .011, .3, .5 + i * 5 % 7 * .1)).flat()] },
  // Il bagno a due piani. Lo spazzolino elettrico: scatta il tasto, poi ronza per sei secondi. Il getto della vasca: gorgoglia, poi l'acqua spinge. Un listello di
  // bambù sotto le ruote. Gli urti: il tubetto pieno, la scatoletta di latta, il flacone, la plastica dura.
  elettrico: { v: .42, colpi: [campana(0, 1900, .006, .5), soffio(.05, 9, .6, 170, 780, 118, 6.1, .3), soffio(.05, 9, .32, 900, 3900, 118, 6.1, .3), soffio(1, 9, .22, 2200, 7600, 59, 5.2, .5), campana(6.2, 1650, .007, .35)] },
  getto: { v: .4, colpi: [soffio(0, 9, .3, 260, 1900, 21, .95, .7), soffio(.85, 9, .85, 420, 5400, 12, 2.45, .22), ...Array.from({ length: 15 }, (_, i) => scoppio(.06 + i * .19 + i * 7 % 5 * .02, .3, .5 + i * 5 % 6 * .12)).flat()] },
  bambu: { v: .26, colpi: [campana(0, 610, .016, .7, .12), campana(0, 1430, .008, .35), soffio(0, .003, .45, 900, 6500)] },
  tubetto: { v: .56, colpi: [campana(0, 152, .038, .95, .5), campana(0, 340, .02, .4, .3), soffio(0, .012, .7, 200, 1900), campana(.06, 208, .02, .35, .3)] },
  latta: { v: .5, colpi: barattolino(0, 1, 1.3) },
  flacone: { v: .58, colpi: [campana(0, 126, .052, 1, .5), campana(0, 258, .03, .45, .3), soffio(0, .016, .65, 180, 1500), campana(.1, 138, .03, .35, .3)] },
  plastica: { v: .5, colpi: [campana(0, 900, .013, .7), campana(0, 1810, .008, .35), soffio(0, .004, .6, 900, 7200), campana(.06, 940, .01, .35)] },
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
      const [tau, vol, basso, alto, trema = 0, fino = tau * 7, sale = 0] = q, cresce = sale * rate, a = 1 - Math.exp(-6.283 * alto / rate), c = 1 - Math.exp(-6.283 * basso / rate);
      const n = Math.min(lungo - da, fino * rate);
      let su = 0, sotto = 0, giu = 0;
      for (let i = 0; i < n; i++) {
        su += a * (caso() - su);
        sotto += a * (su - sotto);
        giu += c * (sotto - giu);
        const o = trema ? .5 + .5 * Math.sin(6.283 * trema * i / rate * (1 - .2 * i / n)) ** 2 : 1;
        b[da + i] += (sotto - giu) * 3 * vol * o * Math.exp(-i / rate / tau) * Math.min(1, i / attacco, (n - i) / rate / .05) * (cresce ? Math.min(1, i / cresce) : 1);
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
// Audio-only tracking of the actual authored gate state. No race state writes or
// network packets. The client follows rendered authoritative timestamps online.
const openingCues = Object.freeze({
  'bagno-sprint':['scLavabo'], 'garage-grid':['scOfficina'],
  'giardino-mini-gp':['scGardenBridge','scGardenSaucer'],
});
const heard = new WeakMap();
function authored(r) {
  return !!(openingCues[r?.trackId] && (r.extraPilot || r.gardenPilot || r.garagePilot || r.bathFoamPilot));
}
function shortcutStep(r,SND,time=r?.time) {
  if(!authored(r)||!Number.isFinite(time)||r.countdown>0||r.paused||r.finished)return;
  const gates=(r.extraPilot||r.gardenPilot)?.gates || [r.garagePilot||r.bathFoamPilot];
  const round=r.r40Elimination?.round??r.elim?.round??0;
  let seen=heard.get(r);
  if(!seen||seen.round!==round){seen={round,keys:new Set};heard.set(r,seen);}
  for(const [i,g] of gates.entries()){
    if(!g||!['opening','open'].includes(g.state)||!Number.isFinite(g.openingAt)||g.openingAt<0)continue;
    const cue=openingCues[r.trackId][i],key=i+':'+g.openingAt;
    if(!cue||seen.keys.has(key))continue;
    const age=time-g.openingAt; if(age<-.03)continue;
    // A delayed snapshot may skip opening: allow an immediately completed
    // animation, not an old event on resume or a route pre-opened for old Career.
    const recent=age<=.55||(g.state==='open'&&Number.isFinite(g.openedAt)&&time>=g.openedAt-.03&&time-g.openedAt<=.40);
    seen.keys.add(key);
    if(recent)SND?.sfx(cue);
  }
}
window.TTRShortcutAudio=Object.freeze({authored,step:shortcutStep});

})();
