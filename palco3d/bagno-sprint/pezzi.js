// Pezzi del bagno usati in più punti: colori, bolle di sapone, la papera, i cotton fioc, le perle, il barattolo.
import * as T from 'three';
import { Fab, col, mat } from '../motore/fab.js'; import { clamp } from '../motore/base.js'; import { TAU, palla, tondo, rientra } from '../motore/forme.js';
import { conca, fuoriDa } from './pista.js';
export const CROMO = col('#dfe9f0'), BIANCO = col('#fdffff'), ACCIAIO = col('#9fb4c4'), BLU = col('#153553'), COTONE_C = col('#fffdf8');
export const su = (m, ...q) => m ? m.clone().multiply(mat(...q)) : mat(...q), bianco = k => [k, k, k];
export const scala = (c, k) => c.map(v => v * k);

// Le bolle: solo un orlo azzurro, un filo iridescente e un riflesso di finestra. Trasparenti, quindi si disegnano dopo il resto e non fanno ombra.
export function materialeBolle({ orlo = '#0f5a82', dentro = '#9fe6f8', velo = .74, pieno = .98 } = {}) {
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
const cupole = L => { const f = new Fab; for (const [x, z, r] of L) f.da(mat(x, 0, z), new T.SphereGeometry(r, 12, 5, 0, TAU, 0, Math.PI / 2).scale(1, .82, 1),
  [1, 1, 1]); return f.geo(); };
export const FORME = {
 bolla: () => cupole([[0, 0, .3], [.34, .1, .12]]), bolle: () => cupole([[-.14, 0, .27], [.23, .06, .2], [.05, .29, .1]]),
 grappolo: () => cupole([[-.18, -.05, .23], [.18, -.1, .21], [.02, .21, .18], [.36, .13, .09]]),
 perla: () => { const f = new Fab; f.da(mat(0, .17, 0), palla(.2, .17, .2, 14, 9), [1, 1, 1], { ao: .62, su: 1.12 }); return f.geo(); },
};

// Cotton fioc lungo x, coricato: `m` sta a terra. Lo stelo è arancio, le teste hanno il cotone avvolto.
export function fioc(F, m, { l, r, testa, lunga }, tinta = col('#ff7a5c')) {
 F.da(su(m, 0, r + .05, 0), new T.CylinderGeometry(r, r, l - lunga, 12).rotateZ(Math.PI / 2), (x, y) => scala(tinta, .75 + .4 * (y / r * .5 + .5)));
 for (const s of [-1, 1]) { const g = palla(lunga / 2, testa, testa, 22, 14), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), a = Math.atan2(p.getZ(i), p.getY(i)), k = 1 + .05 * Math.sin(x * 9 + a * 3) + (x * s < 0 ? -.12 : .06);
    p.setY(i, p.getY(i) * k); p.setZ(i, p.getZ(i) * k); } g.computeVertexNormals();
  F.da(su(m, s * (l / 2 - lunga / 2), testa, 0), g, COTONE_C, { ao: .74, su: 1.05 }); }
}

// La papera di gomma: becco verso +x, galleggia con la linea dell'acqua a y = 0. `L` = lunghezza.
export function papera(L = 5.2) {
 const f = new Fab, k = L / 5.2, m = mat(0, 0, 0, 0, 0, 0, k), G = col('#ffae12'), GS = col('#ef8a08'), A = col('#ff5f1c'), N = col('#14243a');
 // corpo: un uovo con la coda che si alza e il petto pieno
 const c = palla(2.35, 1.55, 1.72, 36, 24), p = c.attributes.position;
 for (let i = 0; i < p.count; i++) { let x = p.getX(i), y = p.getY(i), z = p.getZ(i); const t = clamp((-x - .7) / 1.65, 0, 1); y += t * t * 1.25; z *= 1 - .5 * t * t;
  x -= t * t * .22; if (y < -.55) y = -.55 - (-.55 - y) * .35; p.setXYZ(i, x, y, z); } c.computeVertexNormals();
 f.da(su(m, 0, .62, 0), c, (x, y) => y < -.25 ? GS : G, { ao: .72, su: 1.08 });
 for (const s of [-1, 1]) { // ali con tre piume
  const a = palla(1.05, .62, .26, 20, 12), q = a.attributes.position; for (let i = 0; i < q.count; i++) { const x = q.getX(i), t = clamp(-x / 1.05, 0, 1);
   q.setY(i, q.getY(i) + t * t * .55); q.setZ(i, q.getZ(i) * (1 + .18 * Math.sin(x * 7))); } a.computeVertexNormals();
  f.da(su(m, -.28, .92, s * 1.55, s * -.1, s * .2), a, G, { ao: .7, su: 1.12 }); }
 // testa, ciuffo, guance
 const H = su(m, 1.12, 2.72, 0); f.da(H, palla(1.28, 1.22, 1.2, 30, 20), G, { ao: .78, su: 1.08 });
 for (const [x, y, z, a, r] of [[-.12, 1.2, 0, .3, .34], [.12, 1.24, .12, -.2, .26], [-.34, 1.1, -.14, .8, .26]]) f.da(su(H, x, y, z, 0, 0, a), palla(r * .55, r, r * .5,
   12, 9), G, { ao: .85 });
 // becco: due labbri che si aprono, un poco all'insù
 const becco = (y, h, l, c1) => { const b = palla(l, h, .66, 20, 12), q = b.attributes.position; for (let i = 0; i < q.count; i++) { const x = q.getX(i),
   t = clamp(x / l, 0, 1); q.setY(i, q.getY(i) * (1 - .45 * t) + t * t * .22); q.setZ(i, q.getZ(i) * (1 + .16 * Math.sin(t * Math.PI))); } b.computeVertexNormals();
  f.da(su(H, 1.2, y, 0), b, c1, { ao: .75, su: 1.1 }); }; becco(-.02, .2, .86, A); becco(-.3, .16, .68, scala(A, .8));
 // occhi grandi con due riflessi
 for (const s of [-1, 1]) { const O = su(H, .78, .3, s * .82, s * -.72); f.da(O, palla(.2, .31, .25, 14, 10), N); f.da(su(O, .15, .12, s * -.02), palla(.07, .1, .09, 8, 6),
   bianco(1.6)); f.da(su(O, .16, -.12, s * .08), palla(.04, .05, .04, 6, 5), bianco(1.2)); f.da(su(H, .7, -.22, s * 1.0, s * -.8), palla(.06, .13, .2, 8, 6), col('#ff9d4a')); }
 return f.geo();
}

// Una perla da bagno: una pallina lucida, uguale per tutte. Il colore lo mette chi la posa.
export const perla = r => palla(r, r, r, 14, 10);

// Barattolo di vetro, coricabile: base in y = 0, asse y. Restituisce { vetro, metallo }: due forme, perché il vetro è trasparente.
export function barattolo({ r, h }) {
 const v = new Fab, k = new Fab, V = col('#d9fbff'), P = [[0, .06], [r - .12, .06], [r, .2], [r, h * .74], [r * .86, h * .86], [r * .8, h * .9], [r * .8, h]];
 v.tornio(null, P, 36, V, { ao: .9, su: 1.05 }); v.da(mat(0, h, 0), new T.TorusGeometry(r * .8, .07, 8, 36).rotateX(Math.PI / 2), scala(V, 1.15));
 v.da(mat(0, .12, 0), new T.TorusGeometry(r - .1, .09, 8, 36).rotateX(Math.PI / 2), scala(V, .8));
 k.da(mat(0, h * .84, 0), new T.TorusGeometry(r * .87, .055, 7, 36).rotateX(Math.PI / 2), CROMO); return { vetro: v.geo(), metallo: k.geo() };
}
export const tappo = ({ r }) => { const f = new Fab, S = col('#d9a066'); f.tornio(null, [[0, -.3], [r * .7, -.3], [r * .78, 0], [r * .86, .04], [r * .86, .3], [r * .78, .38],
  [0, .38]], 30, (x, y, z) => scala(S, .86 + .2 * Math.abs(Math.sin(x * 9 + z * 7 + y * 5))), { ao: .7 }); return f.geo(); };
// Superficie fra profili successivi: `S[i]` = lista di punti [x, y, z] chiusa o aperta; `c(i, j)` = colore del punto. Guarda sempre verso fuori.
export function pelle(F, m, S, c, chiusa = true) {
 const n = S[0].length, k = chiusa ? n : n - 1, I = S.map(s => s.reduce((q, p) => q.map((v, i) => v + p[i] / n), [0, 0, 0])); let verso = 0;
 for (let i = 1; i < S.length; i += 3) for (let j = 0; j < k; j++) { const A = S[i - 1][j], B = S[i][j], C = S[i][(j + 1) % n], u = B.map((v, q) => v - A[q]), w = C.map((v, q) => v - A[q]),
   N = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]]; verso += N.reduce((s, v, q) => s + v * (A[q] - I[i][q]), 0); }
 const V = S.map(s => s.map(p => F.v3(m, p))), T3 = (a, b, d, ca, cb, cd) => verso > 0 ? F.tri(a, b, d, ca, cb, cd) : F.tri(a, d, b, ca, cd, cb);
 for (let i = 1; i < S.length; i++) for (let j = 0; j < k; j++) { const q = (j + 1) % n; T3(V[i - 1][j], V[i][j], V[i][q], c(i - 1, j), c(i, j), c(i, q));
   T3(V[i - 1][j], V[i][q], V[i - 1][q], c(i - 1, j), c(i, q), c(i - 1, q)); }
}
// Un cuscino steso che segue la forma di ciò che c'è sotto: la cima è la stessa quota di `terreno`. `strati` = [frazione dell'altezza, colore] dal basso.
export function adagia(F, o, h, strati, { r = .5, n = 22, uv = null, bozza = null } = {}) {
 const giro = rientra(tondo(o.l, o.w, r).getPoints(7).slice(0, -1).map(q => [q.x, q.y]), 0), P = (q, y) => { const e = fuoriDa(o, q[0], q[1]); return [e.x, conca(e.x, e.z) + y, e.z]; };
 let giu = giro; strati.forEach(([k0, k1, c], i) => { const su1 = rientra(giro, i === strati.length - 1 ? .1 : 0), A = giu.map(q => P(q, h * k0 + .01)), B = su1.map(q => P(q, h * k1));
   A.forEach((a, j) => { const e = (j + 1) % A.length; F.quad(A[e], a, B[j], B[e], scala(c, .72), c); }); giu = su1; });
 // la cima: una griglia piegata sul fondo
 const nu = n, nv = Math.max(6, Math.round(n * o.w / o.l)), cima = rientra(giro, .1), c = strati.at(-1)[2], dentro = (u, v) => { const a = o.l / 2 - .1, b = o.w / 2 - .1, q = Math.max(.05, r - .1);
   const du = Math.abs(u) - (a - q), dv = Math.abs(v) - (b - q); if (du > 0 && dv > 0) { const d = Math.hypot(du, dv); if (d > q) { u -= Math.sign(u) * du * (1 - q / d); v -= Math.sign(v) * dv *
     (1 - q / d); } } return [u, v]; }; void cima;
 const V = (i, j) => { const [u, v] = dentro((i / nu - .5) * (o.l - .2), (j / nv - .5) * (o.w - .2)); return [P([u, v], h + (bozza ? bozza(u, v) : 0)), [u / o.l + .5, v / o.w + .5]]; };
 for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) { const [A, a] = V(i, j), [B, b] = V(i + 1, j), [C, d] = V(i + 1, j + 1), [D, e] = V(i, j + 1), k = uv ? [1, 1, 1] : c;
   F.tri(A, D, C, k); F.tri(A, C, B, k); if (uv) { const L = F.uv.length; [a, e, d, a, d, b].forEach((q, m) => { F.uv[L - 12 + m * 2] = q[0]; F.uv[L - 11 + m * 2] = 1 - q[1]; }); } }
}
// Dischetti di cotone trapuntati. Quello di mezzo scivola via quando lo si urta: sta in `mosse.js`.
export function dischetto(F, o) { const C = col('#ffffff'); adagia(F, o, o.h, [[0, .5, scala(C, .8)], [.5, .96, C]], { r: .55, n: 14, bozza: (u, v) => { const a = Math.min(Math.abs(u), Math.abs(v)),
  k = Math.min(Math.abs(u - v), Math.abs(u + v)) * .7; return -.07 * Math.exp(-((a / .07) ** 2)) - .05 * Math.exp(-((k / .07) ** 2)) + .02; } }); }
