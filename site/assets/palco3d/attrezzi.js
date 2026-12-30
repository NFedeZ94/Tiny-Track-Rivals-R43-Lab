/* Tiny Track Rivals — attrezzi per costruire un circuito in 3D: misure, modelli fatti di facce colorate, forme comuni, cordoli, liquidi, percorso.
 * Servono alle scene che stanno in un file loro (bagno.js, market.js, sofa.js): il palco li carica insieme alla scena, solo quando si corre lì.
 * `T` sono le classi di three.js r170 (MIT) che il palco ha già dentro (palco3d.js): così nel telefono ce n'è una copia sola. */
window.TTRAttrezzi3D = T => {
'use strict';
const A = {};
A.base = (() => {
// Misure e funzioni comuni. Una unità = lunghezza di Scatto GT = 45 pixel del gioco.
// Assi: x verso destra, z verso chi guarda, h (o y) verso l'alto.
const PX = 45, DT = 1 / 60, GRAVITA = 24;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const smooth = t => { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); };
const mod = (a, n) => ((a % n) + n) % n;
const adiff = (a, b) => Math.atan2(Math.sin(a - b), Math.cos(a - b));
// Caso ripetibile: stesso seme, stessa gara. Nella fisica non si usa mai Math.random.
const generatore = seme => { let s = seme >>> 0; return () => { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return s / 4294967296; }; };
return { PX, DT, GRAVITA, clamp, lerp, smooth, mod, adiff, generatore };
})();

A.fab = (() => {
// Costruttore di modelli: accumula facce colorate e le consegna in una sola geometria, così la scena costa poche chiamate.
const col=(c,k=1)=>{const q=new T.Color(c);return [q.r*k,q.g*k,q.b*k];};
const v=new T.Vector3(),I=new T.Matrix4();
const mat=(x=0,y=0,z=0,ry=0,rx=0,rz=0,s=1)=>new T.Matrix4().compose(new T.Vector3(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(
  rx,ry,rz,'YXZ')),new T.Vector3(s,s,s));
class Fab{constructor(){this.p=[];this.n=[];this.c=[];this.uv=[];}
 v3(m,a){v.set(...a);if(m)v.applyMatrix4(m);return [v.x,v.y,v.z];}
 tri(a,b,c,ca,cb=ca,cc=ca,na,nb,nc){if(!na){const x=b[0]-a[0],y=b[1]-a[1],z=b[2]-a[2],X=c[0]-a[0],Y=c[1]-a[1],Z=c[2]-a[2];
   let n=[y*Z-z*Y,z*X-x*Z,x*Y-y*X];const l=Math.hypot(...n)||1;na=nb=nc=n.map(q=>q/l);}
  this.p.push(...a,...b,...c);this.n.push(...na,...nb,...nc);this.c.push(...ca,...cb,...cc);this.uv.push(0,0,0,0,0,0);}
 quad(a,b,c,d,ca,cc=ca){this.tri(a,b,c,ca,ca,cc);this.tri(a,c,d,ca,cc,cc);} // a,b in basso, c,d in alto
 poli(m,pts,colr){const P=pts.map(p=>this.v3(m,p));for(let i=1;i<P.length-1;i++)this.tri(P[0],P[i],P[i+1],colr);}
 box(m,w,h,d,c,{ao=.55,su=1.12,y0=0}={}){const x=w/2,z=d/2,q=c.map(k=>k*ao),t=c.map(k=>k*su),V=(a,b,e)=>this.v3(m,[a,b,e]),L=y0,H=y0+h;
  this.quad(V(-x,L,z),V(x,L,z),V(x,H,z),V(-x,H,z),q,c);this.quad(V(x,L,-z),V(-x,L,-z),V(-x,H,-z),V(x,H,-z),q,c);
  this.quad(V(x,L,z),V(x,L,-z),V(x,H,-z),V(x,H,z),q,c);this.quad(V(-x,L,-z),V(-x,L,z),V(-x,H,z),V(-x,H,-z),q,c);
  this.quad(V(-x,H,z),V(x,H,z),V(x,H,-z),V(-x,H,-z),t);return this;}
 cil(m,r0,r1,h,seg,c,{ao=.6,su=1.1,y0=0,tappo=true}={}){const q=c.map(k=>k*ao),t=c.map(k=>k*su),nm=new T.Matrix3().setFromMatrix4(m||I),pt=(
   a,r,y)=>this.v3(m,[Math.cos(a)*r,y,Math.sin(a)*r]),no=a=>{v.set(Math.cos(a)*h,r0-r1,Math.sin(a)*h).applyMatrix3(nm).normalize();
   return [v.x,v.y,v.z];};
  for(let i=0;i<seg;i++){const a=i/seg*Math.PI*2,b=(i+1)/seg*Math.PI*2,A=pt(a,r0,y0),B=pt(b,r0,y0),C=pt(b,r1,y0+h),D=pt(a,r1,y0+h),na=no(a),nb=no(b);
   this.tri(A,C,B,q,c,q,na,nb,nb);this.tri(A,D,C,q,c,c,na,na,nb);if(tappo)this.tri(this.v3(m,[0,y0+h,0]),C,D,t);}return this;}
 sfera(m,r,c,seg=14,{y=0,ao=.7}={}){const nm=new T.Matrix3().setFromMatrix4(m||I),R=Math.ceil(seg*.6),pt=(
   i,j)=>{const a=j/seg*Math.PI*2,b=i/R*Math.PI,n=[Math.sin(b)*Math.cos(a),Math.cos(b),Math.sin(b)*Math.sin(a)],k=c.map(q=>q*(ao+(1-ao)*(
   n[1]*.5+.5)));v.set(...n).applyMatrix3(nm).normalize();const N=[v.x,v.y,v.z];return [this.v3(m,[n[0]*r,n[1]*r+y,n[2]*r]),k,N];};
  for(let i=0;i<R;i++)for(let j=0;j<seg;j++){const a=pt(i,j),b=pt(i+1,j),d=pt(i+1,j+1),e=pt(i,j+1);
    if(i)this.tri(a[0],e[0],d[0],a[1],e[1],d[1],a[2],e[2],d[2]);if(i<R-1)this.tri(a[0],d[0],b[0],a[1],d[1],b[1],a[2],d[2],b[2]);}return this;}
 // Profilo (x,y) estruso lungo z, larghezza w. I punti girano in senso antiorario visti da +z.
 prisma(m,pts,w,c,{fianco=c,ao=.6}={}){const z=w/2,hi=Math.max(...pts.map(p=>p[1])),lo=Math.min(...pts.map(p=>p[1])),sh=(y,k)=>k.map(q=>q*lerp(
   ao,1.05,(y-lo)/(hi-lo||1)));
  const tri=T.ShapeUtils.triangulateShape(pts.map(p=>new T.Vector2(...p)),[]);for(const t of tri){const [a,b,d]=t.map(i=>pts[i]);
    this.tri(this.v3(m,[a[0],a[1],z]),this.v3(m,[b[0],b[1],z]),this.v3(m,[d[0],d[1],z]),sh(a[1],fianco),sh(b[1],fianco),sh(d[1],fianco));
    this.tri(this.v3(m,[d[0],d[1],-z]),this.v3(m,[b[0],b[1],-z]),this.v3(m,[a[0],a[1],-z]),sh(d[1],fianco),sh(b[1],fianco),sh(a[1],fianco));}
  for(let i=0;i<pts.length;i++){const a=pts[i],b=pts[(i+1)%pts.length],ca=sh(a[1],c),cb=sh(b[1],c),A=this.v3(m,[a[0],a[1],z]),B=this.v3(
    m,[a[0],a[1],-z]),C=this.v3(m,[b[0],b[1],-z]),D=this.v3(m,[b[0],b[1],z]);this.tri(A,B,C,ca,ca,cb);this.tri(A,C,D,ca,cb,cb);}return this;}
 geo(){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(this.p,3));
   g.setAttribute('normal',new T.Float32BufferAttribute(this.n,3));g.setAttribute('color',new T.Float32BufferAttribute(this.c,3));return g;}}
const lerp=(a,b,t)=>a+(b-a)*t;
// Tele disegnate a mano per il prototipo
function tela(w,h,f,{srgb=true,rep=false,pix=false}={}){const c=document.createElement('canvas');c.width=w;c.height=h;
  const x=c.getContext('2d');f(x,w,h);const t=new T.CanvasTexture(c);if(srgb)t.colorSpace=T.SRGBColorSpace;if(rep)t.wrapS=t.wrapT=T.RepeatWrapping;
  if(pix){t.magFilter=T.NearestFilter;t.minFilter=T.LinearFilter;t.generateMipmaps=false;}else t.anisotropy=8;t.ctx=x;return t;}
let s=5;const semina=n=>{s=n;};const caso=()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296;};

// Aggiunge a Fab qualunque geometria di three.js (LatheGeometry, TorusGeometry, TubeGeometry...) con un colore solo o sfumato in altezza.
Fab.prototype.da=function(m,g,c,{ao=1,su=1}={}){const q=g.index?g.toNonIndexed():g,p=q.attributes.position,n=q.attributes.normal,nm=new T.Matrix3(
  ).setFromMatrix4(m||I);g.computeBoundingBox();const lo=g.boundingBox.min.y,al=(g.boundingBox.max.y-lo)||1;
 for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);const y=(v.y-lo)/al,k=typeof c==='function'?c(v.x,v.y,v.z):c,s=ao+(su-ao)*y;
   if(m)v.applyMatrix4(m);this.p.push(v.x,v.y,v.z);v.fromBufferAttribute(n,i).applyMatrix3(nm).normalize();this.n.push(v.x,v.y,v.z);
   this.c.push(k[0]*s,k[1]*s,k[2]*s);this.uv.push(0,0);}return this;};
// Solido di rivoluzione da un profilo [raggio, altezza] dal basso verso l'alto.
Fab.prototype.tornio=function(m,profilo,seg,c,o){return this.da(m,new T.LatheGeometry(profilo.map(p=>new T.Vector2(Math.max(1e-4,p[0]),p[1])),seg),c,o);};
// Scrive al centro, stringendo il testo se il carattere del telefono è più largo del previsto.
function centra(x,testo,X,Y,max,{bordo=0}={}){x.textAlign='center';x.textBaseline='middle';const m=x.measureText(testo).width;x.save();
  x.translate(X,Y);if(m>max)x.scale(max/m,1);if(bordo){x.lineWidth=bordo;x.strokeText(testo,0,0);}x.fillText(testo,0,0);x.restore();}
function sfuma(tipo){return tela(128,128,(x,w,h)=>{const g=tipo==='cono'?null:tipo==='riga'?x.createLinearGradient(
  0,0,0,h):x.createRadialGradient(64,64,0,64,64,64);if(g){if(tipo==='riga'){g.addColorStop(0,'rgba(255,255,255,0)');
  g.addColorStop(.5,'rgba(255,255,255,1)');g.addColorStop(1,'rgba(255,255,255,0)');}else{g.addColorStop(0,'rgba(255,255,255,1)');
  g.addColorStop(.35,'rgba(255,255,255,.45)');g.addColorStop(1,'rgba(255,255,255,0)');}x.fillStyle=g;x.fillRect(0,0,w,h);}
  else{const d=x.createImageData(w,h);for(let j=0;j<h;j++)for(let i=0;i<w;
    i++){const u=i/w,v=(j/h-.5)*2,s=.16+.62*u,k=Math.max(0,1-(v/s)**2)*Math.max(0,1-u)**1.3*Math.min(1,u*9);const q=(j*w+i)*4;
    d.data[q]=d.data[q+1]=d.data[q+2]=255;d.data[q+3]=k*255;}x.putImageData(d,0,0);}},{srgb:false});}
return { col, mat, Fab, tela, semina, caso, centra, sfuma };
})();

A.forme = (() => {
// Forme di uso comune per costruire oggetti: sfere schiacciate, mattoni con gli spigoli tondi, tubi piegati, poligoni che rientrano.
const TAU = Math.PI * 2;
const palla = (sx, sy, sz, a = 14, b = 10) => new T.SphereGeometry(1, a, b).scale(sx, sy, sz);
// Un tubo lungo una serie di punti [x, y, z]. `t` = quanto taglia le curve (0 = largo, 1 = dritto da punto a punto).
const tubo = (Q, r, seg, lati = 7, chiuso = false, t = .5) => new T.TubeGeometry(new T.CatmullRomCurve3(Q.map(q => new T.Vector3(...q)), chiuso,
  'catmullrom', t), seg, r, lati, chiuso);
// Rettangolo con gli angoli tondi, come contorno.
function tondo(l, w, r) {
 const s = new T.Shape(), a = l / 2, b = w / 2, q = Math.min(r, a, b); s.moveTo(-a + q, -b); s.lineTo(a - q, -b); s.quadraticCurveTo(a, -b, a, -b + q);
 s.lineTo(a, b - q); s.quadraticCurveTo(a, b, a - q, b); s.lineTo(-a + q, b); s.quadraticCurveTo(-a, b, -a, b - q); s.lineTo(-a, -b + q);
 s.quadraticCurveTo(-a, -b, -a + q, -b); return s;
}
// Un contorno (x, -z) alzato fino ad `h`, con lo spigolo smussato di `sm`. Poggia su y = 0.
const solido = (s, h, sm = .04, seg = 4) => new T.ExtrudeGeometry(s, sm > 0 ? { depth: h - 2 * sm, bevelEnabled: true, bevelThickness: sm,
  bevelSize: sm, bevelOffset: -sm, bevelSegments: 2, curveSegments: seg } : { depth: h, bevelEnabled: false, curveSegments: seg }).translate(0, 0,
  sm).rotateX(-Math.PI / 2);
const mattone = (l, w, h, r = .1, sm = .04, seg = 4) => solido(tondo(l, w, r), h, sm, seg);
// Un poligono [x, z] rimpicciolito di `d` su ogni lato (o ingrandito, se `d` è negativo).
function rientra(L, d) {
 const n = L.length, A = L.reduce((s, [x, z], i) => { const [u, w] = L[(i + 1) % n]; return s + x * w - u * z; }, 0) > 0 ? 1 : -1;
 return L.map(([x, z], i) => { const a = L[(i + n - 1) % n], b = L[(i + 1) % n], u = [x - a[0], z - a[1]], w = [b[0] - x, b[1] - z], lu = Math.hypot(...u),
   lw = Math.hypot(...w), n0 = [-u[1] / lu * A, u[0] / lu * A], n1 = [-w[1] / lw * A, w[0] / lw * A], k = d / (1 + n0[0] * n1[0] + n0[1] * n1[1]);
   return [x + (n0[0] + n1[0]) * k, z + (n0[1] + n1[1]) * k]; });
}
return { TAU, palla, tubo, tondo, solido, mattone, rientra };
})();

A.cordoli = (() => {
// I cordoli in scena, uguali per tutti i circuiti: uno stampo per tipo, ripetuto. Chi striscia fa saltellare un pezzo, chi scavalca lo fa volare via.
const M = new T.Matrix4(), Q = new T.Quaternion(), E = new T.Euler(), V = new T.Vector3(), S = new T.Vector3(), VIA = 6;
const posa = (o, x = 0, y = 0, z = 0, a = 0, k = 1) => { M.compose(V.set(o.x + x, o.y + y, o.z + z), Q.setFromEuler(E.set(o.rx + a, o.ry + a * .6,
  o.rz + a * .8, 'YXZ')), S.setScalar(Math.max(1e-4, o.s * k))); o.m.setMatrixAt(o.i, M); o.m.instanceMatrix.needsUpdate = true; };
// Appoggia in scena una lista di pezzi dello stesso tipo: { x, y, z, rx, ry, rz, s, c, k } con c = colore e k = quanto è chiaro.
function appoggia(W, stampo, materiale, lista, ombra = true) {
 const m = new T.InstancedMesh(stampo, materiale, lista.length), c = new T.Color(); m.castShadow = ombra; m.receiveShadow = true; m.frustumCulled = false;
 lista.forEach((o, i) => { Object.assign(o, { m, i, s: o.s || 1, rx: o.rx || 0, ry: o.ry || 0, rz: o.rz || 0, t: -1, volo: null }); posa(o);
   m.setColorAt(i, c.set(o.c || '#ffffff').multiplyScalar(o.k || 1)); }); W.S.add(m); return lista;
}
// `forme[tipo]()` = stampo; `materiale` = uno per tutti, o uno per tipo; `polvere` = colore delle schegge quando un pezzo viene scavalcato.
// `scoppia(o)` = il pezzo è una bolla: chi lo scavalca lo fa scoppiare invece di farlo volare via, e non fa ombra.
function cordoli(W, pezzi, forme, materiale, polvere, scoppia = () => false) {
 W.mossi = new Set(); W.sponde = pezzi; W.polvere = polvere; W.portaAperta = false; for (const o of pezzi) o.scoppia = scoppia(o);
 for (const tipo of new Set(pezzi.map(o => o.tipo))) { const l = pezzi.filter(o => o.tipo === tipo); appoggia(W, forme[tipo](), materiale[tipo] ?? materiale,
   l, !l[0].scoppia); }
}
const lancia = (W, o, vx, vy, vz) => { Object.assign(o, { volo: 0, dx: 0, dy: .05, dz: 0, vx, vz, vy, g: 0 }); W.mossi.add(o); };
// I colpi arrivano dalla regola di gara. Dopo sei secondi, gli stessi della regola, il pezzo torna al suo posto.
function cordoliVivi(W, g, dt, app) {
 for (const e of g.cordoli) {
  const o = W.sponde[e.pezzo]; if (!o || o.via) continue;
  if (e.struscia) { if (o.volo == null) { o.t = 0; o.f = .5; W.mossi.add(o); } continue; }
  // schizza avanti e di lato, più svelto dell'auto: così non le resta mai sopra
  const q = g.cars[e.auto], v = Math.hypot(e.vx, e.vz) || 1, ux = e.vx / v, uz = e.vz / v, d = (o.x - q.rx) * -uz + (o.z - q.rz) * ux,
    l = (Math.abs(d) < .06 ? o.i % 2 - .5 : d) < 0 ? -1 : 1, s = 2.6 + o.i % 3 * .6, w = v * 1.15 + .8;
  lancia(W, o, ux * w - uz * l * s, 2 + o.i * 7 % 5 * .3, uz * w + ux * l * s); app.schizzi(o.x, o.y + .15, o.z, 3, W.polvere, 2.4, 2.6);
 }
 for (const o of W.mossi) {
  if (o.volo != null) { // vola, rimbalza, sparisce, poi riappare al suo posto; se la scorciatoia è aperta quelli davanti non tornano più
   o.volo += dt; if (o.volo > VIA) { if (o.via) { W.mossi.delete(o); continue; } const k = Math.min(1, (o.volo - VIA) * 4); posa(o, 0, .3 * (1 - k), 0,
     0, k); if (k >= 1) { o.volo = null; W.mossi.delete(o); } continue; }
   if (o.dy > 0 || o.vy > 0) { o.vy -= 17 * dt; o.dy += o.vy * dt; if (o.dy <= 0) { o.dy = 0; o.vy = o.vy < -1.6 ? -o.vy * .36 : 0; o.vx *= .55;
     o.vz *= .55; } } else { const a = Math.exp(-dt * 5); o.vx *= a; o.vz *= a; }
   o.dx += o.vx * dt; o.dz += o.vz * dt; o.g += Math.hypot(o.vx, o.vz) * dt * 3;
     posa(o, o.dx, o.dy, o.dz, o.g, o.scoppia ? 0 : Math.max(0, Math.min(1, (2.1 - o.volo) * 3))); continue; }
  o.t += dt * 2.8; if (o.t >= 1) { o.t = -1; posa(o); W.mossi.delete(o); continue; } const k = Math.sin(Math.PI * o.t) * o.f;
    posa(o, o.nx * .17 * k, .34 * k, o.nz * .17 * k, Math.sin(o.t * 13) * (1 - o.t) * o.f * .4);
 }
}
// La scorciatoia si apre: i pezzi che la coprivano schizzano via da (x, z) e non tornano fino alla gara dopo.
function apriPorta(W, x, z) {
 for (const o of W.sponde) if (o.porta && !o.via) { o.via = true; if (o.volo != null) continue; const dx = o.x - x, dz = o.z - z,
   d = Math.hypot(dx, dz) || 1, v = 3.4 + (o.i * 7 % 5) * .5; lancia(W, o, dx / d * v, 4.4 + (o.i * 3 % 4) * .7, dz / d * v + 1); }
}
function cordoliNuovi(W) { for (const o of W.sponde) if (o.via || W.mossi.has(o)) { o.via = false; o.t = -1; o.volo = null; posa(o); }
  W.mossi.clear(); }
return { appoggia, cordoli, cordoliVivi, apriPorta, cordoliNuovi };
})();

A.liquidi = (() => {
const { TAU } = A.forme;
// Liquidi versati: latte, zucchero fuso, inchiostro.
// Macchia liquida stesa su quello che c'è sotto (`quota`): ne segue la forma, si allarga e si ritira. Con `foro` diventa un anello.
class Macchia {
 constructor(S, materiale, { onde = .08, spesso = .07, foro = 0, giri = 6, alza = .02, ordine = 1, quota = () => 0 } = {}) {
  const n = 72, ix = []; Object.assign(this, { n, giri, onde, spesso, foro, alza, quota, p: new Float32Array((giri + 1) * n * 3) });
  for (let k = 0; k < giri; k++) for (let i = 0; i < n; i++) { const a = k * n + i, b = k * n + (i + 1) % n; ix.push(a, b, a + n, b, b + n, a + n); }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(this.p, 3));
    g.setAttribute('normal', new T.BufferAttribute(new Float32Array(this.p.length), 3)); g.setIndex(ix);
  this.m = new T.Mesh(g, materiale); Object.assign(this.m, { frustumCulled: false, receiveShadow: true, visible: false, renderOrder: ordine }); S.add(this.m);
 }
 stendi(e, rx, rz, gonfia = 1) {
  const { n, giri, p } = this, c = Math.cos(e.a), s = Math.sin(e.a), seme = e.i; let o = 0; this.m.visible = rx > .02; if (!this.m.visible) return;
  for (let k = 0; k <= giri; k++) { const t = this.foro + (1 - this.foro) * k / giri; for (let i = 0; i < n; i++) {
    const b = i / n * TAU, r = t * (1 + this.onde * (Math.sin(b * 3 + seme) + .6 * Math.sin(b * 5 + seme * 2))), u = Math.cos(b) * r * rx,
    v = Math.sin(b) * r * rz, x = e.x + u * c - v * s, z = e.z + u * s + v * c; p[o++] = x;
    p[o++] = this.quota(x, z) + this.alza + this.spesso * gonfia * Math.sqrt(Math.max(0, 1 - t ** 6)); p[o++] = z; } }
  const g = this.m.geometry; g.attributes.position.needsUpdate = true; g.computeVertexNormals();
 }
 via() { this.m.visible = false; }
}
return { Macchia };
})();

A.sparsi = (() => {
// Cose piccole sulla strada (mandorle, mirtilli, fiches): le auto le spingono via e non se ne accorgono. Solo scena.
// Spinge `o` ({ x, z, vx, vz, r }) fuori dalle auto che ci passano sopra. Restituisce la velocità della botta più forte, 0 se nessuna.
function urta(o, cars) {
 let botta = 0;
 for (const c of cars) if (!c.via && !c.inAlto && !c.sotto) for (const d of [.3, -.3]) {
  const ex = o.x - c.rx - Math.cos(c.ra) * d, ez = o.z - c.rz - Math.sin(c.ra) * d, D = Math.hypot(ex, ez), m = o.r + .3; if (D >= m || D < 1e-6) continue;
  const nx = ex / D, nz = ez / D, vc = c.vxu * nx + c.vzu * nz, vo = o.vx * nx + o.vz * nz; o.x += nx * (m - D); o.z += nz * (m - D);
  if (vc > vo) { const v = (vc - vo) * 1.2; o.vx += nx * v; o.vz += nz * v; botta = Math.max(botta, v); }
 }
 return botta;
}
return { urta };
})();

A.tracciato = (() => {
const { mod, adiff, lerp, clamp } = A.base;
// Da pochi nodi [x, z, mezzaCorsia] a molti punti equidistanti con direzione, normale e curvatura.

function campiona(nodi, { punti = 1400, chiuso = true } = {}) {
 const M = nodi.length, tratti = chiuso ? M : M - 1;
 const nodo = (i, k) => nodi[chiuso ? mod(i, M) : clamp(i, 0, M - 1)][k];
 const curva = (a, b, c, d, t) => .5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t * t * t);
 const valore = (f, k) => { const i = Math.floor(f), t = f - i; return curva(nodo(i - 1, k), nodo(i, k), nodo(i + 1, k), nodo(i + 2, k), t); };
 const fini = [];
 for (let i = 0; i < tratti; i++) for (let k = 0; k < 12; k++) { const f = i + k / 12; fini.push({ f, x: valore(f, 0), z: valore(f, 1), w: valore(f, 2) }); }
 if (!chiuso) fini.push({ f: tratti, x: nodi[M - 1][0], z: nodi[M - 1][1], w: nodi[M - 1][2] });
 const F = fini.length, cum = [0], ultimo = chiuso ? F : F - 1;
 for (let i = 1; i <= ultimo; i++) { const a = fini[i - 1], b = fini[i % F]; cum.push(cum[i - 1] + Math.hypot(b.x - a.x, b.z - a.z)); }
 const LUNG = cum.at(-1), N = punti, P = [];
 let j = 0;
 for (let i = 0; i < N; i++) {
  const s = chiuso ? LUNG * i / N : LUNG * i / (N - 1);
  while (j < ultimo - 1 && cum[j + 1] < s) j++;
  const a = fini[j], b = fini[(j + 1) % F], t = (s - cum[j]) / (cum[j + 1] - cum[j]);
  P.push({ s, i, f: lerp(a.f, j + 1 === F ? M : b.f, t), x: lerp(a.x, b.x, t), z: lerp(a.z, b.z, t), w: lerp(a.w, b.w, t) });
 }
 const vicino = i => P[chiuso ? mod(i, N) : clamp(i, 0, N - 1)], passo = LUNG / (chiuso ? N : N - 1);
 for (const p of P) { const a = vicino(p.i - 2), b = vicino(p.i + 2); p.a = Math.atan2(b.z - a.z, b.x - a.x); p.nx = -Math.sin(p.a); p.nz = Math.cos(p.a); }
 for (const p of P) p.k = adiff(vicino(p.i + 6).a, vicino(p.i - 6).a) / (12 * passo);
 const sDi = f => { let lo = 0, hi = N - 1; while (lo < hi) { const m = (lo + hi) >> 1; if (P[m].f < f) lo = m + 1; else hi = m; } return P[lo].s; };
 const iDi = f => chiuso ? Math.round(sDi(f) / LUNG * N) % N : Math.round(sDi(f) / passo);
 return { P, N, M, LUNG, passo, chiuso, sDi, iDi };
}

// Punto del percorso più vicino, cercato attorno a dov'era l'auto. off > 0 = a destra della marcia.
function vicino(T, x, z, i, finestra = 26) {
 const { P, N, chiuso } = T;
 let d0 = 1e9, bi = i;
 for (let k = -finestra; k <= finestra; k++) {
  const j = chiuso ? mod(i + k, N) : clamp(i + k, 0, N - 1), p = P[j], d = (p.x - x) ** 2 + (p.z - z) ** 2;
  if (d < d0) { d0 = d; bi = j; }
 }
 const p = P[bi], X = x - p.x, Z = z - p.z;
 return { i: bi, p, lon: X * Math.cos(p.a) + Z * Math.sin(p.a), off: X * p.nx + Z * p.nz };
}
return { campiona, vicino };
})();

A.bordo = (() => {
const { lerp, smooth } = A.base;
// Dove stanno i cordoli, in tutti i circuiti: pezzi bassi e radi lungo il bordo della strada. Si vede dove finisce, ma scavalcarli è facile.
// Qui niente grafica: la stessa lista serve alla scena che li disegna e alla regola di gara che li fa sentire.
const RADO = 1.75, FITTO = 1.25; // unità fra un pezzo e l'altro, in rettilineo e nelle curve strette
const passoIn = k => lerp(RADO, FITTO, smooth((Math.abs(k) - .05) / .2));
// `orlo` = punti possibili in ordine di marcia, un lato alla volta: { x, z, p, t, s } con p = punto del giro, t = 0-1, s = 1 a destra, -1 a sinistra.
// `scegli(q, k)` dice che pezzo è il numero k; restituisce null dove il cordolo non ci va. `pezzi` = quelli già posati a mano, da cui stare lontani.
function stendi(orlo, scegli, pezzi = []) {
 for (const q of orlo) {
  const d = passoIn(q.p.k); if (pezzi.some(r => Math.hypot(r.x - q.x, r.z - q.z) < d)) continue;
  const o = scegli(q, pezzi.length); if (o) pezzi.push({ x: q.x, z: q.z, nx: q.p.nx * q.s, nz: q.p.nz * q.s, ...o });
 }
 return pezzi;
}
return { RADO, FITTO, passoIn, stendi };
})();

A.vetro = (() => {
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
return { materialeBolle };
})();

A.celle = (() => {
// La scena a riquadri. Il costruttore raccoglie tutto in quattro geometrie grandi come il circuito: qui si dividono per zona, così i riquadri fuori
// dall'inquadratura, e fuori dalla luce che fa le ombre, non si disegnano. Si chiama per ultimo, quando ogni oggetto è già al suo posto.
// La telecamera guarda sempre verso nord, dall'alto: le facce che da lì non si possono vedere mai (dietro e sotto le cose) non serve tenerle. Le direzioni
// provate sono quelle dai quattro angoli dello schermo più largo, per una cosa a terra e per una alta due metri; l'ombra non cambia, la fanno le altre facce.
const VERSO = [[8, 1.3], [14.8, .95], [25, .7]].flatMap(([z, k]) => [12, 17.6].flatMap(y => [-1, 1].map(s => [s * k * z, y, z])));
const siVede = (x, y, z) => VERSO.some(d => x * d[0] + y * d[1] + z * d[2] > 0);
// Le facce di uno stampo che si vedono in almeno una delle pose date (angoli intorno alla verticale).
function soloVisibili(g, angoli) {
 const p = g.attributes.position.array, n = g.attributes.normal.array, c = g.attributes.color.array, tieni = [], giri = angoli.map(a => [Math.cos(a),
   Math.sin(a)]);
 for (let i = 0; i < p.length; i += 9) if ([0, 3, 6].some(j => giri.some(([C, S]) => siVede(n[i + j] * C + n[i + j + 2] * S, n[i + j + 1], n[i + j + 2] * C -
   n[i + j] * S)))) tieni.push(i);
 const q = new T.BufferGeometry(); for (const [nome, v] of [['position', p], ['normal', n], ['color', c]]) { const a = new Float32Array(tieni.length * 9);
   tieni.forEach((i, j) => a.set(v.subarray(i, i + 9), j * 9)); q.setAttribute(nome, new T.BufferAttribute(a, 3)); }
 return q;
}
// Gli stampi ripetuti che la scena tiene in un pezzo solo (i cordoli): divisi per zona si saltano anche loro quando sono lontani. `aria` = quanto volano.
const zonaDi = (o, lato = 12) => Math.floor(o.x / lato) + ',' + Math.floor(o.z / lato);
function saltabili(pezzi, aria = 2) { for (const m of new Set(pezzi.map(o => o.m))) { m.computeBoundingSphere(); m.boundingSphere.radius += aria;
  m.frustumCulled = true; m.name = 'cordoli'; } }
function spezza(W, lato = 14) {
 const m = W.mat, buio = { ombra: false, riceve: false };
 for (const [f, materiale, opz] of [[W.FO, m.opaco], [W.FL, m.lucido], [W.FC, m.cromo], [W.FN, m.luce, buio]]) {
  const celle = new Map(), { p, n, c } = f, k = 1 / 3 / lato;
  for (let i = 0; i < p.length; i += 9) {
   if (![0, 3, 6].some(j => siVede(n[i + j], n[i + j + 1], n[i + j + 2]))) continue;
   const nome = Math.floor((p[i] + p[i + 3] + p[i + 6]) * k) + ',' + Math.floor((p[i + 2] + p[i + 5] + p[i + 8]) * k);
   let q = celle.get(nome); if (!q) celle.set(nome, q = []); q.push(i);
  }
  for (const q of celle.values()) {
   const g = new T.BufferGeometry(), dati = v => { const a = new Float32Array(q.length * 9); q.forEach((i, j) => { for (let u = 0; u < 9; u++) a[j * 9 + u] =
     v[i + u]; }); return a; };
   for (const [nome, v] of [['position', p], ['normal', n], ['color', c]]) g.setAttribute(nome, new T.BufferAttribute(dati(v), 3));
   g.computeBoundingSphere(); W.metti(g, materiale, opz).name = 'riquadro';
  }
  f.p = []; f.n = []; f.c = []; f.uv = [];
 }
}
return { siVede, soloVisibili, zonaDi, saltabili, spezza };
})();

A.morbido = (() => {
const { clamp } = A.base;
// Forme morbide, per le cose senza spigoli (un gatto, un popcorn, un orsetto gommoso, un controller): si scrive quanto un punto dista dalla superficie, meno di
// zero se è dentro, e `pelle` ci stende sopra una rete di facce lisce. Si usa solo durante il caricamento.
// Unisce due o più forme con un raccordo largo `k`, come plastilina.
const fonde = (k, ...d) => d.reduce((a, b) => { const h = Math.max(k - Math.abs(a - b), 0) / k; return Math.min(a, b) - h * h * k * .25; });
const uovo = (x, y, z, a, b, c) => { const k = Math.hypot(x / a, y / b, z / c), q = Math.hypot(x / (a * a), y / (b * b), z / (c * c)); return q < 1e-9 ?
  -Math.min(a, b, c) : k * (k - 1) / q; };
// Un salsicciotto da `a` a `b` ([x, y, z]), grosso `r` all'inizio e `s` alla fine.
const salame = (x, y, z, a, b, r, s = r) => { const u = b[0] - a[0], v = b[1] - a[1], w = b[2] - a[2], t = clamp(((x - a[0]) * u + (y - a[1]) * v + (z - a[
  2]) * w) / (u * u + v * v + w * w), 0, 1);
 return Math.hypot(x - a[0] - u * t, y - a[1] - v * t, z - a[2] - w * t) - r - (s - r) * t; };
// `da` e `a` = gli angoli della scatola che contiene la forma, `q` = quanto è fine la rete.
function pelle(f, da, a, q) {
 const [nx, ny, nz] = [0, 1, 2].map(i => Math.ceil((a[i] - da[i]) / q) + 1), v = new Float32Array(nx * ny * nz), qui = new Int32Array(nx * ny * nz).fill(-1),
   p = [], n = [], ix = [], sx = 1, sy = nx, sz = nx * ny;
 for (let k = 0, o = 0; k < nz; k++) for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) v[o++] = f(da[0] + i * q, da[1] + j * q, da[2] + k * q);
 const lati = []; for (let u = 0; u < 8; u++) for (const b of [1, 2, 4]) if (!(u & b)) lati.push([u, u | b]);
 for (let k = 0; k < nz - 1; k++) for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) {
  const o = i + j * sy + k * sz, e = u => v[o + (u & 1) * sx + (u >> 1 & 1) * sy + (u >> 2 & 1) * sz]; let X = 0, Y = 0, Z = 0, m = 0;
  for (const [u, w] of lati) { const A = e(u), B = e(w); if (A < 0 === B < 0) continue; const t = A / (A - B); X += (u & 1) + ((w & 1) - (u & 1)) * t; Y += (
    u >> 1 & 1) + ((w >> 1 & 1) - (u >> 1 & 1)) * t; Z += (u >> 2 & 1) + ((w >> 2 & 1) - (u >> 2 & 1)) * t; m++; }
  if (!m) continue; const x = da[0] + (i + X / m) * q, y = da[1] + (j + Y / m) * q, z = da[2] + (k + Z / m) * q, h = q * .4; qui[o] = p.length / 3; p.push(x,
    y, z);
  const g = [f(x + h, y, z) - f(x - h, y, z), f(x, y + h, z) - f(x, y - h, z), f(x, y, z + h) - f(x, y, z - h)], l = Math.hypot(...g) || 1; n.push(g[0] / l,
    g[1] / l, g[2] / l);
 }
 const faccia = (a0, b0, c0, d0, gira) => { if (Math.min(a0, b0, c0, d0) < 0) return; if (gira) ix.push(a0, c0, b0, a0, d0, c0); else ix.push(a0, b0, c0, a0,
   c0, d0); };
 for (let k = 1; k < nz - 1; k++) for (let j = 1; j < ny - 1; j++) for (let i = 1; i < nx - 1; i++) { const o = i + j * sy + k * sz, d = v[o] < 0;
  if (d !== v[o + sx] < 0) faccia(qui[o - sy - sz], qui[o - sz], qui[o], qui[o - sy], !d); if (d !== v[o + sy] < 0) faccia(qui[o - sx - sz], qui[o - sx], qui[
    o], qui[o - sz], !d);
  if (d !== v[o + sz] < 0) faccia(qui[o - sx - sy], qui[o - sy], qui[o], qui[o - sx], !d); }
 const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(n,
   3)); g.setIndex(ix); return g;
}
// Un telo: una superficie da due numeri fra 0 e 1, `f(u, v)` = [x, y, z], con la luce morbida. Va bene per foglie, cuscini, glasse, patatine.
function telo(f, nu, nv) {
 const p = [], ix = []; for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) p.push(...f(i / nu, j / nv));
 for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = j * (nu + 1) + i, b = a + 1, c = a + nu + 1, d = c + 1; ix.push(a, c, b, b, c, d); }
 const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setIndex(ix); g.computeVertexNormals(); return g;
}
// Un mattone con tutti gli spigoli tondi, appoggiato su y = 0: schienali, braccioli, cose imbottite. `pancia` = quanto le facce si gonfiano al centro.
function imbottito(l, h, w, r, pancia = 0, passo = 1.2) {
 const g = new T.BoxGeometry(l, h, w, Math.max(6, Math.ceil(l / passo)), Math.max(5, Math.ceil(h / passo)), Math.max(6, Math.ceil(w / passo))), p =
   g.attributes.position, n = [];
 for (const k of ['x', 'y', 'z']) { const m = { x: l, y: h, z: w }[k] / 2, get = p['get' + k.toUpperCase()].bind(p), set = p['set' + k.toUpperCase()].bind(p);
   for (let i = 0; i < p.count; i++) { const t = get(i) / m; set(i, m * Math.sign(t) * (1 - Math.max(0, 1 - Math.abs(t)) ** 1.7));
     } } // più fitto verso gli spigoli
 for (let i = 0; i < p.count; i++) { const q = [p.getX(i), p.getY(i), p.getZ(i)], m = [l / 2, h / 2, w / 2], c = q.map((v, k) => clamp(v, -(m[k] - r), m[k] -
   r)), d = q.map((v, k) => v - c[k]), L = Math.hypot(...d) || 1, e = d.map(v => v / L);
  const b = pancia * q.reduce((s, v, k) => s * (Math.abs(e[k]) > .9 ? 1 : 1 - (v / m[k]) ** 2), 1); p.setXYZ(i, ...c.map((v, k) => v + e[k] * (r + b)));
    n.push(...e); }
 g.setAttribute('normal', new T.Float32BufferAttribute(n, 3)); return g.translate(0, h / 2, 0);
}
return { fonde, uovo, salame, pelle, telo, imbottito };
})();

return A;
};
