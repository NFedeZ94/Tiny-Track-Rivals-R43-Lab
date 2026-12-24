// Le auto: i modelli 3D dello studio, alleggeriti a tremila triangoli senza toccare vetri e colori. Un file per auto, scaricato solo quando serve.
import * as T from 'three';
import { tela } from './fab.js'; import { ruote } from './appoggio.js';
const magazzino = new Map(), POCO = 52;

// Formato: 'TTR3', quattro numeri (vertici, indici di carrozzeria, gomma e luci), poi 16 byte per vertice e gli indici a 16 bit.
export function leggi(buf) {
 const dv = new DataView(buf); if (dv.getUint32(0) !== 0x54545233) throw Error('modello non riconosciuto');
 const n = dv.getUint32(4, true), gr = [8, 12, 16].map(o => dv.getUint32(o, true)), inizio = 20, k = new T.Color();
 const p = new Float32Array(n * 3), no = new Float32Array(n * 3), li = new Float32Array(n * 3), c = new Float32Array(n * 3);
 for (let i = 0; i < n; i++) {
  const o = inizio + i * 16; for (let j = 0; j < 3; j++) { p[i * 3 + j] = dv.getInt16(o + j * 2, true) / 8192;
    no[i * 3 + j] = dv.getInt8(o + 6 + j) / 127; li[i * 3 + j] = dv.getInt8(o + 9 + j) / 127; }
  const t = dv.getUint8(o + 15), g = t === 3 ? 1.5 : t === 1 ? 1.25 : 1.12;
    k.setRGB(dv.getUint8(o + 12) / 255, dv.getUint8(o + 13) / 255, dv.getUint8(o + 14) / 255, T.SRGBColorSpace); c[i * 3] = k.r * g;
    c[i * 3 + 1] = k.g * g; c[i * 3 + 2] = k.b * g;
 }
 const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(p, 3)); g.setAttribute('normal', new T.BufferAttribute(no, 3));
   g.setAttribute('liscia', new T.BufferAttribute(li, 3)); g.setAttribute('color', new T.BufferAttribute(c, 3));
 g.setIndex(new T.BufferAttribute(new Uint16Array(buf.slice(inizio + n * 16)), 1)); let s = 0; gr.forEach((q, i) => { if (q) g.addGroup(s, q, i);
   s += q; }); g.computeBoundingBox(); g.computeBoundingSphere(); return g;
}
export function scarica(id, radice, versione = '') {
 if (!magazzino.has(id)) { const p = fetch(`${radice}${id}.bin${versione && '?v=' + versione}`).then(r => {
   if (!r.ok) throw Error(`auto ${id}: ${r.status}`); return r.arrayBuffer(); }).then(leggi); p.catch(() => magazzino.delete(id));
   magazzino.set(id, p); }
 return magazzino.get(id);
}

const ombraMorbida = () => tela(64, 64, x => { const g = x.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, 'rgba(255,255,255,1)');
  g.addColorStop(.55, 'rgba(255,255,255,.85)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); }, {
  srgb: false });
export function materialiAuto(W) {
 W.matAuto ??= [new T.MeshStandardMaterial({ vertexColors: true, roughness: .22, metalness: .18, envMap: W.S.environment, envMapIntensity: 1.15 }),
   new T.MeshStandardMaterial({ vertexColors: true, roughness: .75 }), new T.MeshBasicMaterial({ vertexColors: true })];
 // Contorno blu notte: la stessa forma un po' più grande, disegnata dopo le auto e solo fuori dalla sagoma della propria. Ogni auto lascia il suo
 // numero nella maschera (stencil): così il contorno resta un bordo netto e non macchia portiere, cofani e vetri. Lo spessore è uguale a ogni distanza;
 // la forma sta un soffio più vicina alla telecamera, altrimenti il bordo sotto le ruote finirebbe dentro la strada.
 for (const m of W.matAuto) Object.assign(m, { stencilWrite: true, stencilFunc: T.AlwaysStencilFunc, stencilZPass: T.ReplaceStencilOp });
 W.contorno ??= new T.ShaderMaterial({ side: T.DoubleSide, stencilWrite: true, stencilFunc: T.NotEqualStencilFunc, uniforms: { s: { value: .0016 }
   }, vertexShader: 'attribute vec3 liscia;uniform float s;void main(){vec4 q=modelViewMatrix*vec4(position,1.);vec3 ' +
   'n=normalize(normalMatrix*liscia);q.xyz+=n*s*-q.z;q.xyz*=1.-.1/length(q.xyz);gl_Position=projectionMatrix*q;}',
   fragmentShader: 'void main(){gl_FragColor=vec4(.009,.011,.03,1.);}' });
 W.contornoForte ??= W.contorno.clone();
 // Sagoma di chi gioca quando qualcosa la copre: si disegna dopo il mondo e prima delle auto, solo dove c'è davanti un oggetto. Conta solo ciò che
 // sta almeno una lunghezza d'auto più vicino alla telecamera: una sponda bassa o un cordolo accanto non la accendono.
 W.matSagoma ??= new T.ShaderMaterial({ uniforms: { c: { value: new T.Color(W.C.scena.freccia || '#5dffd0') } },
   vertexShader: 'void main(){vec4 q=modelViewMatrix*vec4(position,1.);q.xyz*=1.-1./length(q.xyz);gl_Position=projectionMatrix*q;}',
   fragmentShader: 'uniform vec3 c;void main(){gl_FragColor=vec4(c,.5);}', blending: T.CustomBlending, depthFunc: T.GreaterDepth, depthWrite: false });
 W.matOmbra ??= new T.MeshBasicMaterial({ map: ombraMorbida(), color: '#1a0c08', transparent: true, opacity: .62, depthWrite: false,
   polygonOffset: true, polygonOffsetFactor: -3 });
}
// Quanto un'auto stacca dalla pista: distanza media (Lab) fra la carrozzeria vista dall'alto e il colore della strada, pesata per superficie.
// Chi ci somiglia troppo (auto bianche o color crema su una tovaglia chiara) riceve un contorno più deciso.
const lab = (r, g, b) => {
 const f = v => v > .008856 ? Math.cbrt(v) : 7.787 * v + 16 / 116;
 const x = f((r * .4124 + g * .3576 + b * .1805) / .95047), y = f(r * .2126 + g * .7152 + b * .0722), z = f((r * .0193 + g * .1192 + b * .9505) / 1.08883);
 return [116 * y - 16, 500 * (x - y), 200 * (y - z)];
};
export function stacco(g, strada) {
 const c = g.attributes.color, p = g.attributes.position, ix = g.index, fine = g.groups[0]?.count ?? ix.count, S = new T.Color(strada);
 const L = lab(S.r, S.g, S.b), A = new T.Vector3(), B = new T.Vector3(), C = new T.Vector3(); let s = 0, a = 0;
 for (let i = 0; i < fine; i += 3) {
  const [x, y, z] = [0, 1, 2].map(k => ix.getX(i + k)); A.fromBufferAttribute(p, x); B.fromBufferAttribute(p, y); C.fromBufferAttribute(p, z);
  const su = Math.max(0, B.sub(A).cross(C.sub(A)).y), q = lab(c.getX(x) * .88, c.getY(x) * .88, c.getZ(x) * .88);
  s += su * Math.hypot(q[0] - L[0], q[1] - L[1], q[2] - L[2]); a += su;
 }
 return s / (a || 1);
}
export function automobile(W, g, numero = 1) {
 materialiAuto(W); const G = new T.Group(), m = new T.Mesh(g, W.matAuto), quanto = stacco(g, W.strada || '#808080');
 const h = new T.Mesh(g, quanto < POCO ? W.contornoForte : W.contorno); m.castShadow = true; m.receiveShadow = true;
   const s = new T.Mesh(g, W.matSagoma); m.renderOrder = 2; h.renderOrder = 2.5; s.renderOrder = 1; s.visible = false; G.add(m, h, s);
   m.onBeforeRender = h.onBeforeRender = (R, S, c, q, mat) => { mat.stencilRef = numero; };
 const b = g.boundingBox, o = new T.Mesh(new T.PlaneGeometry((b.max.x - b.min.x) * 1.5, (b.max.z - b.min.z) * 1.62).rotateX(-Math.PI / 2),
   W.matOmbra); o.position.y = .022; o.renderOrder = 3; G.add(o);
 G.userData = { ombra: o, sagoma: s, stacco: quanto, corpo: m, lungo: b.max.x - b.min.x, largo: b.max.z - b.min.z, alto: b.max.y,
   ruote: g.userData.ruote ??= ruote(g.attributes.position.array), libera() { W.S.remove(G); g.dispose(); o.geometry.dispose(); } }; W.S.add(G); return G;
}
