// Il palco: disegna in 3D una gara che qualcun altro sta correndo. Non decide niente: riceve posizioni e stati, restituisce un'immagine.
import * as T from 'three';
import { creaMondo } from './mondo.js'; import { automobile, scarica, ridipingi } from './auto.js'; import { creaEffetti } from './effetti.js'; import {
  creaTelecamera } from './telecamera.js'; import { cordoliVivi, cordoliNuovi } from './cordoli.js';
import { clamp, lerp, mod, smooth } from './base.js'; import { terra, pendenza, alza } from './appoggio.js';

export function creaPalco(C, tela, { radice = 'assets/palco3d/auto/', versione = '', calmo = false, qualita = 2 } = {}) {
 const V = C.scena, { P, N } = C.T;
 const R = new T.WebGLRenderer({ canvas: tela, antialias: false, powerPreference: 'high-performance' });
 R.shadowMap.enabled = true; R.shadowMap.type = T.PCFSoftShadowMap; R.shadowMap.autoUpdate = false; R.outputColorSpace = T.LinearSRGBColorSpace;
   R.info.autoReset = false;
 const W = creaMondo(R, C), S = W.S; W.strada = V.strada; V.costruisci(W); W.chiudi();
 const emi = new T.HemisphereLight(V.cielo[0], V.cielo[1], 1), sole = new T.DirectionalLight('#ffffff', 2), OM = { lato: 25, su: 22, giu: 20, ...V.ombre };
 sole.castShadow = true; sole.shadow.mapSize.set(2048, 2048); Object.assign(sole.shadow.camera, {
   left: -OM.lato, right: OM.lato, top: OM.su, bottom: -OM.giu, near: 5, far: OM.lontano || 90 }); sole.shadow.bias = -.0006;
   sole.shadow.normalBias = .035; S.add(emi, sole, sole.target);
 const cam = new T.PerspectiveCamera(30, 2, 1, 260);

 // --- immagine finale: bagliore, tono, vignetta
 const IM = { soglia: [.72, 1.5], bagliore: [.62, .85], esposizione: 1.02, vignetta: .62, colore: 1, ...V.immagine };
 const tri = new T.BufferGeometry(); tri.setAttribute('position', new T.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3));
 const occhio = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1), quadro = new T.Mesh(tri); quadro.frustumCulled = false;
 const filtro = (fs, un) => new T.ShaderMaterial({
   vertexShader: 'varying vec2 u;void main(){u=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}', fragmentShader: 'varying vec2 u;' + fs,
   uniforms: un, depthTest: false, depthWrite: false });
 const mLuci = filtro('uniform sampler2D t;uniform vec2 p,s;void main(){vec3 c=vec3(0.);for(int i=0;i<4;i++){vec2 o=vec2(float(i/2)*2.-1.,' +
   'float(i-(i/2)*2)*2.-1.)*p;vec3 q=min(texture2D(t,u+o).rgb,vec3(6.));float l=max(q.r,max(q.g,q.b));c+=q*smoothstep(s.x,' +
   's.y,l);}gl_FragColor=vec4(c*.25,1.);}', { t: { value: null }, p: { value: new T.Vector2() }, s: { value: new T.Vector2(...IM.soglia) } });
 const mSfoca = filtro('uniform sampler2D t;uniform vec2 d;void main(){vec3 c=texture2D(t,u).rgb*.227;c+=(texture2D(t,u+d*1.385)' +
   '.rgb+texture2D(t,u-d*1.385).rgb)*.316;c+=(texture2D(t,u+d*3.231).rgb+texture2D(t,u-d*3.231).rgb)*.0703;' + 'gl_FragColor=vec4(c,1.);}', { t: {
   value: null }, d: { value: new T.Vector2() } });
 const mFine = filtro('uniform sampler2D t,a,b;uniform float k,e,v0,sa;uniform vec2 bg;vec3 tono(vec3 x){return clamp((x*(2.51*x+.03))' +
   '/(x*(2.43*x+.59)+.14),0.,1.);}void main(){vec3 c=texture2D(t,u).rgb+(texture2D(a,u).rgb*bg.x+texture2D(b,u).rgb*bg.y)' +
   '*k;c=tono(c*e);c=max(vec3(0.),mix(vec3(dot(c,vec3(.3,.59,.11))),c,sa));vec2 v=u-.5;c*=1.-dot(v,v)*v0;c=mix(c*12.92,' +
   '1.055*pow(max(c,0.),vec3(.41666))-.055,step(.0031308,c));gl_FragColor=vec4(c,1.);}', { t: { value: null }, a: { value: null }, b: {
   value: null }, k: { value: 1 }, e: { value: IM.esposizione }, v0: { value: IM.vignetta }, sa: { value: IM.colore }, bg: {
   value: new T.Vector2(...IM.bagliore) } });
 const HF = { type: T.HalfFloatType, depthBuffer: false, generateMipmaps: false }; let rt, ra, rb, rc, rd, qual = qualita, mw = 0, mh = 0, mq = -1, dp = 1;
 function misura(w = innerWidth, h = innerHeight) {
  if (w === mw && h === mh && qual === mq || w < 2 || h < 2) return; mw = w; mh = h; mq = qual;
  dp = Math.min(devicePixelRatio || 1, [1, 1.35, 2][qual]); const a = Math.round(w * dp), b = Math.round(h * dp); R.setPixelRatio(1); R.setSize(a, b, false);
  for (const x of [rt, ra, rb, rc, rd]) x?.dispose(); rt = new T.WebGLRenderTarget(a, b, { type: HF.type, samples: qual ? 4 : 0, stencilBuffer: true });
    R.setRenderTarget(rt); const gl = R.getContext();
  if (HF.type === T.HalfFloatType && gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE) { HF.type = T.UnsignedByteType;
    rt.dispose(); rt = new T.WebGLRenderTarget(a, b, { samples: qual ? 4 : 0, stencilBuffer: true }); }
  const f = k => new T.WebGLRenderTarget(Math.max(8, a / k | 0), Math.max(8, b / k | 0), HF); ra = f(4); rb = f(4); rc = f(10); rd = f(10); cam.aspect = w / h;
 }
 const passata = (m, dst) => { quadro.material = m; R.setRenderTarget(dst); R.render(quadro, occhio); };

 // --- auto e freccia su chi gioca
 let modelli = []; const corpi = [], E = creaEffetti(W, { quota: C.terreno, tracce: V.tracce });
 // Le auto della gara prima lasciano la memoria grafica; i modelli restano scaricati e, se servono ancora, ci tornano da soli.
 const sgombera = () => { for (const c of corpi) c.userData.libera(); corpi.length = 0; };
 async function schiera(auto) { const G = await Promise.all(auto.map(id => scarica(id, radice, versione))); sgombera();
   G.forEach((g, n) => corpi.push(automobile(W, g, n + 1))); modelli = G; V.prepara?.(app); return true; }
 // Alla partenza: la vernice che il gioco ha dato a ogni auto, diversa per quelle uguali.
 const vernicia = cars => cars.forEach((c, n) => modelli[n] && corpi[n]?.userData.vesti(ridipingi(modelli[n], c.profile.color, c.variantAccent, c.profile.id)));
 const freccia = new T.Mesh(new T.ConeGeometry(.17, .34, 4), new T.MeshBasicMaterial({
   color: new T.Color(V.freccia || '#5dffd0').multiplyScalar(1.5) })); freccia.rotation.x = Math.PI; S.add(freccia);

 // --- telecamera ad angolo fisso e luci che scorrono con la gara
 const tele = creaTelecamera(C.telecamera), cv = { x: P[0].x, z: P[0].z }, lx = {
   ...V.luci[0], da: [...V.luci[0].da] }, tinta = new T.Color(V.luci[0].colore), T1 = new T.Color(), T2 = new T.Color(), C0 = new T.Color(V.cielo[0]),
     C1 = V.cieloSera && new T.Color(V.cieloSera), AX = new T.Vector3(),
   AY = new T.Vector3(), AZ = new T.Vector3(); let pano = 1, t0 = 0;
 function luceOra(avanzata, dt) { const n = V.luci.length - 1, giro = clamp(avanzata, 0, 1) * n, i = Math.min(n, Math.floor(giro)), A = V.luci[i],
   B = V.luci[Math.min(n, i + 1)], k = giro - i, m = dt < 0 ? 1 : 1 - Math.exp(-dt * 1.6);
   for (const x in A) if (typeof A[x] === 'number') lx[x] = lerp(lx[x], lerp(A[x], B[x], k), m); for (let j = 0; j < 3;
   j++) lx.da[j] = lerp(lx.da[j], lerp(A.da[j], B.da[j], k), m); tinta.lerp(T1.set(A.colore).lerp(T2.set(B.colore), k), m); }
 function regia(g, dt, frazione) {
  const [x, z] = tele.dove(frazione); cv.x = x; cv.z = z + tele.giu; pano = g.pano; const as = cam.aspect, pr = tele.gradi * Math.PI / 180, d = tele.distanza;
  const O = [cv.x, Math.sin(pr) * d, cv.z + Math.cos(pr) * d, cv.x, .3, cv.z - .2, tele.campo], L = V.pano.largo;
  if (pano > 0) { const a = L.angolo + (calmo ? 0 : Math.sin(t0 * .11) * (L.oscilla ?? .2)), q = [L.centro[0] + Math.sin(a) * L.raggio, L.quota,
    L.centro[1] + Math.cos(a) * L.raggio, ...L.guarda, L.campo]; for (let i = 0; i < 7; i++) O[i] = lerp(O[i], q[i], pano); }
  if (app.vista) O.splice(0, 7, ...app.vista); // solo per le prove: guarda da un altro punto
  cam.position.set(O[0], O[1], O[2]); cam.lookAt(O[3], O[4], O[5]); cam.fov = O[6];
  if (pano > 0 && g.sposta) cam.setViewOffset(1000, 1000 / as, g.sposta[0] * pano, g.sposta[1] / as * pano, 1000, 1000 / as); else cam.clearViewOffset();
  cam.updateProjectionMatrix(); const F = V.nebbia; S.fog.near = lerp(F.gara[0], F.pano[0], pano); S.fog.far = lerp(F.gara[1], F.pano[1], pano);
    luceOra(g.avanzata, dt);
  const oc = sole.shadow.camera, am = V.ombre?.pano ? lerp(1, V.ombre.pano, pano) : 1; if (oc.k !== am) { oc.k = am; oc.left = -OM.lato * am;
    oc.right = OM.lato * am; oc.top = OM.su * am; oc.bottom = -OM.giu * am; oc.updateProjectionMatrix(); }
  sole.target.position.set(lerp(cv.x, L.centro[0], pano), 0, lerp(cv.z - 2, L.centro[1], pano));
  // La mappa delle ombre si sposta a scatti di un suo punto esatto: così i bordi delle ombre non tremano mentre si corre.
  AZ.set(lx.da[0], lx.da[1], lx.da[2] + 2).normalize(); AX.set(0, 1, 0).cross(AZ).normalize(); AY.copy(AZ).cross(AX);
    const tp = sole.target.position, m = 2 * OM.lato * am / 2048; tp.addScaledVector(AX, -mod(tp.dot(AX), m)).addScaledVector(AY, -mod(tp.dot(AY),
    m));
  sole.position.copy(tp); sole.position.x += lx.da[0]; sole.position.y += lx.da[1]; sole.position.z += 2 + lx.da[2];
  emi.intensity = lx.cielo; if (C1) emi.color.copy(C0).lerp(C1, lx.sera); sole.intensity = lx.sole; sole.color.copy(tinta);
    S.environmentIntensity = lx.ambiente; V.accendi?.(W, lx);
 }

 const app = { R, S, W, cam, cv, C, corpi, freccia, E, schizzi: E.schizzi, nuvola: E.nuvola, tele, vicinoA(x, z) {
   return Math.max(0, 1 - Math.hypot(x - cv.x, z - cv.z) / 20); } };
 // `g` è lo stato tradotto da `stato.js`; `dt` = tempo dall'immagine prima; `frazione` = quanto manca al prossimo passo di gara.
 function disegna(g, dt, frazione = 1) {
  t0 += dt; misura(); const t = t0;
  g.cars.forEach((c, n) => {
   const m = corpi[n]; if (!m) return; c.lungo = m.userData.lungo; const R4 = m.userData.ruote,
     suolo = C.stato.suolo ? (x, z) => C.stato.suolo(x, z, c, g) : C.terreno;
   // A terra il corpo segue il suolo sotto le quattro ruote; in volo segue la traiettoria. Poi si alza quanto basta: nessuna ruota sta mai sotto.
   const sta = c.aTerra || c.appoggiata, giace = sta ? pendenza(R4, terra(R4, c.rx, c.rz, c.ra, suolo)) : { bec: c.pend || 0, rol: c.piega || 0 };
   c.bec = lerp(c.bec || 0, giace.bec, 1 - Math.exp(-dt * 14)); c.rol = lerp(c.rol || 0, giace.rol - c.sterzo * clamp(c.speed / 300, 0,
     1) * .07 + (c.scuote || 0), 1 - Math.exp(-dt * 12));
   const su = c.sotto || c.via ? 0 : alza(R4, c.rx, c.rh, c.rz, c.ra, c.rol, c.bec, suolo), era = c.su || 0; c.su = dt > 0 ? su > era ? Math.min(su,
     era + 9 * dt) : Math.max(su, era - 2.4 * dt) : su;
   m.position.set(c.rx, c.rh + c.su + .014, c.rz); m.rotation.set(c.rol, -c.ra, c.bec, 'YXZ'); m.visible = !c.via && !(c.grazia > 0 && (t * 12 | 0) % 2);
     m.userData.ombra.visible = c.aTerra && !c.cade; m.userData.sagoma.visible = n === g.io && !c.dentro && !c.cade && g.pano < .5;
  });
  regia(g, dt, frazione); V.anima?.(W, g, dt, t, app); if (W.sponde) cordoliVivi(W, g, dt, app); E.anima(g, dt, t);
  const c = g.cars[g.io]; if (c) { freccia.position.set(c.rx, c.rh + 1.55 + Math.sin(t * 5) * .08, c.rz); freccia.rotation.y = t * 2.4; }
    freccia.visible = !!c && g.pano < .6 && !c.via;
  R.info.reset(); R.shadowMap.needsUpdate = true; R.setRenderTarget(rt); R.render(S, cam);
  const k = qual ? 1 : 0;
  if (k) { mLuci.uniforms.t.value = rt.texture; mLuci.uniforms.p.value.set(1 / rt.width, 1 / rt.height); passata(mLuci, ra);
    const sf = (s, d, x, y) => { mSfoca.uniforms.t.value = s.texture; mSfoca.uniforms.d.value.set(x / s.width, y / s.height); passata(mSfoca, d); };
    sf(ra, rb, 1, 0); sf(rb, ra, 0, 1); sf(ra, rc, 1.4, 0); sf(rc, rd, 0, 1); sf(rd, rc, 1.5, 0); sf(rc, rd, 0, 1.5); }
  mFine.uniforms.t.value = rt.texture; mFine.uniforms.a.value = ra.texture; mFine.uniforms.b.value = rd.texture; mFine.uniforms.k.value = k * .95;
    passata(mFine, null);
 }
 function nuovaGara(c) { E.azzera(); if (W.sponde) cordoliNuovi(W); tele.posa(c); V.nuova?.(app); luceOra(0, -1); }
 return { app, R, cam, tele, corpi, schiera, vernicia, disegna, misura, nuovaGara, get qualita() { return qual; }, set qualita(v) { qual = clamp(v, 0, 2);
   }, get dpr() { return dp; },
  conto() { return { chiamate: R.info.render.calls, triangoli: R.info.render.triangles, geometrie: R.info.memory.geometries,
    trame: R.info.memory.textures }; },
  // Ogni forma va liberata una per una: three.js ne tiene una in comune fra tutti i palchi (quella delle nuvolette), e da lì il palco vecchio resterebbe
  // in memoria a ogni cambio di circuito, con la sua tela a schermo intero.
  chiudi() { sgombera(); S.traverse(o => o.geometry?.dispose()); for (const x of [rt, ra, rb, rc, rd]) x?.dispose(); R.dispose(); R.forceContextLoss(); } };
}
