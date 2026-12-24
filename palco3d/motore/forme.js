// Forme di uso comune per costruire oggetti: sfere schiacciate, mattoni con gli spigoli tondi, tubi piegati, poligoni che rientrano.
import * as T from 'three';
export const TAU = Math.PI * 2;
export const palla = (sx, sy, sz, a = 14, b = 10) => new T.SphereGeometry(1, a, b).scale(sx, sy, sz);
// Un tubo lungo una serie di punti [x, y, z]. `t` = quanto taglia le curve (0 = largo, 1 = dritto da punto a punto).
export const tubo = (Q, r, seg, lati = 7, chiuso = false, t = .5) => new T.TubeGeometry(new T.CatmullRomCurve3(Q.map(q => new T.Vector3(...q)), chiuso,
  'catmullrom', t), seg, r, lati, chiuso);
// Rettangolo con gli angoli tondi, come contorno.
export function tondo(l, w, r) {
 const s = new T.Shape(), a = l / 2, b = w / 2, q = Math.min(r, a, b); s.moveTo(-a + q, -b); s.lineTo(a - q, -b); s.quadraticCurveTo(a, -b, a, -b + q);
 s.lineTo(a, b - q); s.quadraticCurveTo(a, b, a - q, b); s.lineTo(-a + q, b); s.quadraticCurveTo(-a, b, -a, b - q); s.lineTo(-a, -b + q);
 s.quadraticCurveTo(-a, -b, -a + q, -b); return s;
}
// Un contorno (x, -z) alzato fino ad `h`, con lo spigolo smussato di `sm`. Poggia su y = 0.
export const solido = (s, h, sm = .04, seg = 4) => new T.ExtrudeGeometry(s, sm > 0 ? { depth: h - 2 * sm, bevelEnabled: true, bevelThickness: sm,
  bevelSize: sm, bevelOffset: -sm, bevelSegments: 2, curveSegments: seg } : { depth: h, bevelEnabled: false, curveSegments: seg }).translate(0, 0,
  sm).rotateX(-Math.PI / 2);
export const mattone = (l, w, h, r = .1, sm = .04, seg = 4) => solido(tondo(l, w, r), h, sm, seg);
// Un poligono [x, z] rimpicciolito di `d` su ogni lato (o ingrandito, se `d` è negativo).
export function rientra(L, d) {
 const n = L.length, A = L.reduce((s, [x, z], i) => { const [u, w] = L[(i + 1) % n]; return s + x * w - u * z; }, 0) > 0 ? 1 : -1;
 return L.map(([x, z], i) => { const a = L[(i + n - 1) % n], b = L[(i + 1) % n], u = [x - a[0], z - a[1]], w = [b[0] - x, b[1] - z], lu = Math.hypot(...u),
   lw = Math.hypot(...w), n0 = [-u[1] / lu * A, u[0] / lu * A], n1 = [-w[1] / lw * A, w[0] / lw * A], k = d / (1 + n0[0] * n1[0] + n0[1] * n1[1]);
   return [x + (n0[0] + n1[0]) * k, z + (n0[1] + n1[1]) * k]; });
}
