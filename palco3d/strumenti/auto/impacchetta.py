#!/usr/bin/env python3
"""Dai modelli dello studio ai file che il gioco scarica (assets/main/palco3d/auto/*.bin).

1. `alleggerisci` riduce ogni modello a circa tremila triangoli senza spostare i confini fra i colori: vetri, cornici e fari restano dove sono.
2. Qui si girano verso l'esterno le facce al rovescio, si raddoppiano le lamine che si vedono da entrambi i lati e si scrive il file.
   Le facce dei modelli dello studio non hanno un verso: la scheda grafica salta quelle girate male e si vede dentro l'auto. `versi` guarda il
   modello da 316 direzioni e conta, per ogni faccia, i punti visti dal lato giusto e quelli visti da dietro.
3. Tuono: la fascia gialla è una pellicola appoggiata sulla lamiera. Alleggerita si strappa: si usa quella intera, un soffio sopra.

Uso: STUDIO=<cartella dello studio> LAVORO=<cartella con i .npz alleggeriti> impacchetta.py [auto ...]
I modelli dello studio e i .npz non stanno nel repository. Prima, con -march=native tutti e due (cambia gli ultimi decimali):
g++ -O3 -march=native -o alleggerisci alleggerisci.cpp; gcc -O3 -march=native -ffast-math -o versi versi.c -lm
Formato: 'TTR3', quattro numeri (vertici, indici di carrozzeria, gomma e luci), 16 byte per vertice, indici a 16 bit.
"""
import os
import struct
import subprocess
import sys
import tempfile
from pathlib import Path

import numpy as np

QUI = Path(__file__).resolve().parent
STUDIO = Path(os.environ.get('STUDIO', 'studio')).resolve()
LAVORO = Path(os.environ.get('LAVORO', '.')).resolve()
DEST = Path(os.environ.get('DEST', QUI.parents[2] / 'assets/main/palco3d/auto'))
AUTO = ('scatto tuono polvere lampo aero enduro brezza volt neon roccia martello turbovan titan hotflash metrocab interceptor retrosprint apex '
        'tempesta behemoth').split()
GIALLO = np.array([255, 191, 67])
SCALA = 1 / 2.983  # Scatto lunga 1


def quote(facce, punti):
    """La quota più alta delle facce sopra ogni punto (x, y)."""
    a, b, c = facce[:, 0], facce[:, 1], facce[:, 2]
    d = (b[:, 0] - a[:, 0]) * (c[:, 1] - a[:, 1]) - (c[:, 0] - a[:, 0]) * (b[:, 1] - a[:, 1])
    vera = np.abs(d) > 1e-12
    d = np.where(vera, d, 1)
    esito = []
    for x, y in punti:
        u = ((x - a[:, 0]) * (c[:, 1] - a[:, 1]) - (c[:, 0] - a[:, 0]) * (y - a[:, 1])) / d
        v = ((b[:, 0] - a[:, 0]) * (y - a[:, 1]) - (x - a[:, 0]) * (b[:, 1] - a[:, 1])) / d
        m = vera & (u >= -1e-6) & (v >= -1e-6) & (u + v <= 1 + 1e-6)
        z = a[:, 2] + u * (b[:, 2] - a[:, 2]) + v * (c[:, 2] - a[:, 2])
        esito.append(z[m].max() if m.any() else -9)
    return np.array(esito)


def fascia(p, c, t):
    """Tuono: via la fascia strappata, al suo posto quella intera dell'originale."""
    os.chdir(STUDIO)
    sys.path.insert(0, str(STUDIO))
    from engine import glb
    o = glb('tuono', False)
    o = o[0] if isinstance(o, tuple) else o
    op, oc = o[:, :9].reshape(-1, 3, 3).astype(float), np.rint(o[:, 9:12]).astype(int)

    def centro(facce, colori):
        return (np.abs(colori - GIALLO).sum(1) < 20) & (np.abs(facce[:, :, 1]).max(1) < .3)

    via = centro(p, c)
    base, f = p[~via], op[centro(op, oc)]
    f = f[(quote(base, f.reshape(-1, 3)[:, :2]).reshape(-1, 3) - f[:, :, 2]).max(1) < .03]  # quella sotto la presa d'aria non si vede
    f[:, :, 2] = np.maximum(f[:, :, 2], quote(base, f.reshape(-1, 3)[:, :2]).reshape(-1, 3) + .016)
    return (np.concatenate([base, f]), np.concatenate([c[~via], np.repeat(GIALLO[None], len(f), 0)]),
            np.concatenate([t[~via], np.zeros(len(f), int)]))


def versi(p):
    """Per ogni faccia: punti visti davanti e da dietro, da tutto intorno e poi dalle sole angolazioni di gara."""
    with tempfile.TemporaryDirectory() as d:
        entra, esce = Path(d) / 'in', Path(d) / 'out'
        entra.write_bytes(struct.pack('<i', len(p)) + p.astype('<f4').tobytes())
        subprocess.run([QUI / 'versi', entra, esce], check=True)
        return np.fromfile(esce, '<i4').reshape(-1, 4)


def auto(nome):
    z = np.load(LAVORO / f'{nome}.npz')
    p, c, t = z['p'].astype(float).copy(), z['c'].astype(int), z['t'].astype(int)
    if nome == 'tuono':
        p, c, t = fascia(p, c, t)
    visti = versi(p)
    gira = visti[:, 1] > visti[:, 0]
    p[gira] = p[gira][:, [0, 2, 1]]
    mai = visti[:, 0] + visti[:, 1] == 0
    dietro = np.minimum(visti[:, 2], visti[:, 3])
    due = (dietro > .02 * (visti[:, 2] + visti[:, 3])) & (dietro > 60)
    p, c, t, due = p[~mai], c[~mai], t[~mai], due[~mai]
    lo, hi = p.reshape(-1, 3).min(0), p.reshape(-1, 3).max(0)
    p = p - [(lo[0] + hi[0]) / 2, (lo[1] + hi[1]) / 2, lo[2]]
    p = np.stack([p[..., 0], p[..., 2], -p[..., 1]], -1) * SCALA  # avanti +x, alto +y, destra +z
    fn = np.cross(p[:, 1] - p[:, 0], p[:, 2] - p[:, 0])
    area = np.linalg.norm(fn, axis=1, keepdims=True)
    ok = area[:, 0] > 1e-10
    p, c, t, due, fn, area = p[ok], c[ok], t[ok], due[ok], fn[ok], area[ok]
    u = fn / area
    chiavi = {}
    vid = np.array([[chiavi.setdefault(tuple(v), len(chiavi)) for v in tri] for tri in np.rint(p * 4000).astype(int)])
    tocca = [[] for _ in chiavi]
    for f, tri in enumerate(vid):
        for v in tri:
            tocca[v].append(f)
    visto, vertici, gruppi = {}, [], [[], [], []]

    def metti(f, verso):
        for j in (0, 1, 2) if verso > 0 else (0, 2, 1):
            v = vid[f][j]
            n = fn[[g for g in tocca[v] if u[f] @ u[g] > .72]].sum(0)  # normale liscia solo fra facce quasi piane
            n = n / (np.linalg.norm(n) + 1e-12) * verso
            sm = fn[tocca[v]].sum(0)  # normale di tutte le facce del vertice: serve al contorno
            lung = np.linalg.norm(sm)
            sm = sm / lung if lung > 1e-9 else u[f]
            r = (*np.rint(p[f, j] * 8192).astype(int), *np.rint(n * 127).astype(int), *np.rint(sm * 127).astype(int), *c[f], int(t[f]))
            if r not in visto:
                visto[r] = len(vertici)
                vertici.append(r)
            gruppi[2 if t[f] == 3 else 1 if t[f] == 4 else 0].append(visto[r])

    for f in range(len(vid)):
        metti(f, 1)
        if due[f]:
            metti(f, -1)
    indici = gruppi[0] + gruppi[1] + gruppi[2]
    assert len(vertici) < 65536
    dati = b'TTR3' + struct.pack('<4I', len(vertici), *map(len, gruppi)) + b''.join(struct.pack('<3h6b4B', *r) for r in vertici)
    (DEST / f'{nome}.bin').write_bytes(dati + np.array(indici, '<u2').tobytes())
    print(nome.ljust(12), len(vertici), 'vertici', len(indici) // 3, 'triangoli; girate', gira.sum(), 'doppie', due.sum(), 'mai viste', mai.sum())


if __name__ == '__main__':
    for nome in sys.argv[1:] or AUTO:
        auto(nome)
