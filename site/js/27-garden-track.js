/* TTR Giardino Mini GP R6 — refined concept with richer scenery, isolated from production. */
(function(root){'use strict';
const W=3010,H=2184,half=107,mod=(n,m)=>((n%m)+m)%m,dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const anchors=[[559,1608],[860,1419],[1238,1299],[1600,1316],[1918,1436],[2193,1350],[2270,1144],[2141,963],[1875,946],[1548,1023],[1238,972],[972,774],[714,808],[593,989],[396,946],[301,705],[396,387],[654,258],[998,318],[1333,421],[1660,292],[1978,258],[2322,396],[2606,593],[2709,912],[2675,1273],[2546,1651],[2279,1875],[1909,1909],[1505,1737],[1152,1789],[826,1926],[507,1935],[344,1780]];
function makeCurve(a,closed){const s=[];for(let i=0;i<a.length-(closed?0:1);i++){let get=j=>a[closed?mod(j,a.length):Math.max(0,Math.min(a.length-1,j))];let [p,q,r,t]=[i-1,i,i+1,i+2].map(get);for(let j=0;j<24;j++){const u=j/24,v=u*u,z=v*u,f=k=>.5*(2*q[k]+(-p[k]+r[k])*u+(2*p[k]-5*q[k]+4*r[k]-t[k])*v+(-p[k]+3*q[k]-3*r[k]+t[k])*z);s.push({x:f(0),y:f(1)});}}if(!closed)s.push({x:a.at(-1)[0],y:a.at(-1)[1]});const l=[0];for(let i=1;i<s.length;i++)l.push(l.at(-1)+dist(s[i-1],s[i]));if(closed){s.push({...s[0]});l.push(l.at(-1)+dist(s.at(-2),s.at(-1)));}const length=l.at(-1);function point(p){const d=(closed?mod(p,1):Math.max(0,Math.min(1,p)))*length;let a=0,b=l.length-1;while(b-a>1){let m=(a+b)>>1;if(l[m]<=d)a=m;else b=m;}let f=(d-l[a])/(l[b]-l[a]||1);return{x:s[a].x+(s[b].x-s[a].x)*f,y:s[a].y+(s[b].y-s[a].y)*f};}const blocks=[];for(let i=0;i<s.length-1;i+=16){let minX=Infinity,minY=Infinity,maxX=-Infinity,maxY=-Infinity;for(let j=i;j<=Math.min(i+16,s.length-1);j++){minX=Math.min(minX,s[j].x);minY=Math.min(minY,s[j].y);maxX=Math.max(maxX,s[j].x);maxY=Math.max(maxY,s[j].y);}blocks.push({minX,minY,maxX,maxY});}
function nearest(q){let best={distance:Infinity};for(let i=0;i<s.length-1;i++){if(i%16===0){const box=blocks[i/16],dx=Math.max(box.minX-q.x,0,q.x-box.maxX),dy=Math.max(box.minY-q.y,0,q.y-box.maxY);if(Math.hypot(dx,dy)>best.distance+1e-7){i+=15;continue;}}let a=s[i],b=s[i+1],dx=b.x-a.x,dy=b.y-a.y,t=Math.max(0,Math.min(1,((q.x-a.x)*dx+(q.y-a.y)*dy)/(dx*dx+dy*dy||1))),x=a.x+t*dx,y=a.y+t*dy,d=Math.hypot(q.x-x,q.y-y);if(d<best.distance)best={x,y,distance:d,p:(l[i]+t*(l[i+1]-l[i]))/length};}return best;}return {s,length,point,nearest};}
const main=makeCurve(anchors,true),phase=(x,y)=>main.nearest({x,y}).p,tangent=p=>{let a=main.point(p-.0004),b=main.point(p+.0004);return Math.atan2(b.y-a.y,b.x-a.x)};
function branch(id,entryIndex,exitIndex,mid,half){let e=phase(...anchors[entryIndex]),x=phase(...anchors[exitIndex]),P=main.point(e),Q=main.point(x);let a=tangent(e),b=tangent(x);let c=makeCurve([[P.x,P.y],[P.x+Math.cos(a)*75,P.y+Math.sin(a)*75],...mid,[Q.x-Math.cos(b)*75,Q.y-Math.sin(b)*75],[Q.x,Q.y]],false);return {id,entry:e,exit:x,half,...c,mainLength:(x-e)*main.length,saving:(x-e)*main.length-c.length};}
// Two independent cuts: inner hairpin bridge and diagonal saucer.
const shortcuts=[branch('upper-bridge',4,8,[[2005,1295],[2015,1130],[1975,990]],33),branch('saucer-jump',24,29,[[2580,1130],[2400,1420],[2100,1595],[1740,1695]],33)];
// FIX13: narrow ramps, full-size ceramic dish. Shared by rendering and route checks.
const smoothWidth=u=>{u=Math.max(0,Math.min(1,u));return u*u*(3-2*u);};
// FIX14: entrance clear width 66, bridge body 92. Original round ceramic dish, independent from ramp width.
const saucerCenter=shortcuts[1].point(.52),saucerRadius=95;
for(const b of shortcuts){b.halfAt=t=>{if(b.id==='upper-bridge')return 33;const q=b.point(t),u=b.point(t-.0005),v=b.point(t+.0005),a=Math.atan2(v.y-u.y,v.x-u.x),dx=q.x-saucerCenter.x,dy=q.y-saucerCenter.y,l=-Math.sin(a)*dx+Math.cos(a)*dy,f=Math.cos(a)*dx+Math.sin(a)*dy;return Math.max(33,Math.sqrt(Math.max(0,saucerRadius*saucerRadius-f*f))-Math.abs(l));};b.maxHalf=b.id==='saucer-jump'?saucerRadius:33;}

const sectors=[['Patio Start',0],['Dirt Split',phase(...anchors[2])],['Garden Bridge',shortcuts[0].entry],['Damp Bend',phase(...anchors[9])],['Hose Snake',phase(...anchors[12])],['Pebble Field',phase(...anchors[19])],['Saucer Jump',shortcuts[1].entry],['Flowerbed Sweep',phase(...anchors[29])],['Patio Return',phase(...anchors[32])]];
const pickups=[phase(...anchors[2]),phase(...anchors[18]),phase(...anchors[30])];
const events=[.098,.46,.646].map((p,i)=>({kind:'sprinkler',p,side:i%2?1:-1})).concat([.35,.61,.92].map((p,i)=>({kind:'acorn',p,side:i%2?-1:1})));function offset(p,d){let q=main.point(p),a=tangent(p);return{x:q.x-Math.sin(a)*d,y:q.y+Math.cos(a)*d,a};}
const props=[];function add(type,x,y,r){let q={type,x,y,r};if(x-r<25||x+r>W-25||y-r<25||y+r>H-25||main.nearest(q).distance<half+r+18||shortcuts.some(s=>s.nearest(q).distance<(s.id==='upper-bridge'?63:58)+r+20)||props.some(o=>dist(o,q)<r+o.r+12))return false;props.push(q);return true;}
// Landmark objects first, then varied edge decoration with collision clearance.
for(const [type,x,y,r] of [['planter',1700,1750,110],['watering',1840,840,120],['pot',2050,820,105],['barrow',2800,840,105],['pot',900,650,95],['planter',1150,660,116],['pot',860,1310,91],['bag',1230,1830,85],['rake',1630,800,80],['pot',2900,300,75],['pot',3350,760,82],['pot',3350,1500,87],['pot',3040,2260,80],['planter',2500,2380,105],['pot',1900,2350,80],['pot',1300,2350,75],['pot',280,2360,76],['pot',210,1470,80],['barrow',230,260,90],['pot',1000,140,80],['pot',1800,140,75],['bag',2290,550,100],['rake',2100,1410,65],['pot',700,1600,66],['planter',2600,1780,102],['watering',660,1780,92],['pot',2420,1180,78],['pot',1490,2120,88]])add(type,x*.86,y*.86,r*.9);
for(let i=0;i<36;i++){let p=(i+.41)/36;let q=offset(p,(i%2?1:-1)*(half+116+(i%3)*12));add(i%8===0?'planter':i%9===0?'rake':'pot',q.x,q.y,i%8===0?88:60+i%4*7);}
const patio={start:.925,end:.047},dirt={start:patio.end,end:phase(...anchors[4])},damp={start:phase(...anchors[8]),end:phase(...anchors[11])},hose={start:phase(...anchors[12]),end:phase(...anchors[16])},pebbles={start:phase(...anchors[19]),end:phase(...anchors[23])};
const hoseAnchors=[];for(let i=0;i<3;i++){const p=hose.start+.018+i*.012,side=i%2?-1:1;for(const [dp,d] of [[-.001,-side*136],[0,-side*80],[.0007,-side*25],[-.0005,side*30],[0,side*80],[.001,side*136]]){const q=offset(p+dp,d);hoseAnchors.push([q.x,q.y]);}if(i<2){const q=offset(p+.006,side*153);hoseAnchors.push([q.x,q.y]);}}
const hoseCurve=makeCurve(hoseAnchors,false),hosePath=hoseCurve.s, hoseDistance=q=>hoseCurve.nearest(q).distance;
// Decorative extensions remain entirely off the racing surface. Keep the three original crossings unchanged.
const coilCenter={x:775,y:1140},coilTurns=2.1,coilRadius=66,coilEnd=-Math.PI/2;
const hoseCoil=Array.from({length:169},(_,i)=>{const u=i/168,a=coilEnd+2*Math.PI*coilTurns*(1-u),r=19+(coilRadius-19)*u;return {x:coilCenter.x+Math.cos(a)*r,y:coilCenter.y+Math.sin(a)*r};});
function cubic(a,b,c,d,n=28){return Array.from({length:n+1},(_,i)=>{const t=i/n,u=1-t;return{x:u*u*u*a.x+3*u*u*t*b.x+3*u*t*t*c.x+t*t*t*d.x,y:u*u*u*a.y+3*u*u*t*b.y+3*u*t*t*c.y+t*t*t*d.y};});}
const hoseLead=cubic(hoseCoil.at(-1),{x:751,y:1073},{x:754,y:1051},hosePath[0]);
const hoseTail=cubic(hosePath.at(-1),{x:508,y:810},{x:520,y:799},{x:512,y:766});
const hoseFullPath=[...hoseCoil,...hoseLead.slice(1),...hosePath.slice(1),...hoseTail.slice(1)];
const hoseInlet={...hoseCoil[0],a:Math.atan2(hoseCoil[1].y-hoseCoil[0].y,hoseCoil[1].x-hoseCoil[0].x)},hoseOutlet={...hoseTail.at(-1),a:Math.atan2(hoseTail.at(-1).y-hoseTail.at(-2).y,hoseTail.at(-1).x-hoseTail.at(-2).x)};
const hosePuddle={x:hoseOutlet.x+Math.cos(hoseOutlet.a)*30,y:hoseOutlet.y+Math.sin(hoseOutlet.a)*30,rx:27,ry:20};
const ease=t=>{t=Math.max(0,Math.min(1,t));return t*t*(3-2*t);};
// Actual deck and vehicle share the same eased 3D elevation profile.
const bridgeRail=Object.freeze({start:.30,end:.70,offset:36,offsetAt:t=>shortcuts[0].halfAt(t)+3,thickness:9});
const bridgeRamp=Object.freeze({start:.21,end:.79,up:.09,down:.09});
const bridgeHeight=t=>52*ease((t-bridgeRamp.start)/bridgeRamp.up)*ease((bridgeRamp.end-t)/bridgeRamp.down),saucerHeight=t=>32*ease((t-.37)/.11)*ease((.67-t)/.11);
const pond=Object.freeze({...shortcuts[0].point(.53),rx:103,ry:198});
const inPond=q=>Math.hypot((q.x-pond.x)/pond.rx,(q.y-pond.y)/pond.ry)<=1;
root.Garden=Object.freeze({W,H,half,main,shortcuts,sectors,pickups,events,props,patio,dirt,damp,hose,pebbles,offset,tangent,dist,mod,hosePath,hoseFullPath,hoseCoil,hoseLead,hoseTail,hoseInlet,hoseOutlet,hosePuddle,hoseDistance,bridgeRail,bridgeRamp,bridgeHeight,saucerHeight,saucerCenter,saucerRadius,pond,inPond,ease});if(typeof module!=='undefined')module.exports=root.Garden;
})(typeof window==='undefined'?globalThis:window);

/* Giardino Mini GP V2.1 — exact approved Chat path and objects, generated from source pista.js. */
(function(root){
'use strict';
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

// 41 nodi della pianta 06, raccordati nei due tornanti 15 e 40. Unità di gioco in lunghezze di Scatto GT.
const NODI=[
[12.42,35.73,2.38],[17.38,32.43,2.38],[22.83,30.05,2.38],[28.63,28.75,2.38],[34.57,29.06,2.38],
[40.11,31.16,2.38],[45.9,31.44,2.38],[50.2,27.7,2.38],[48.74,22.26,2.38],[43.15,20.89,2.38],
[37.35,22.15,2.38],[31.46,22.63,2.38],[25.94,20.6,2.38],[21.2,17.09,2.38],[15.51,18.22,2.38],
[11.19,20.87,2.38],[7.34,18.73,2.38],[7.03,12.88,2.38],[9.7,7.68,2.38],[15.21,5.69,2.38],
[21.05,6.78,2.38],[26.66,8.76,2.38],[32.41,8.55,2.38],[37.88,6.24,2.38],[43.77,5.71,2.38],
[49.38,7.66,2.38],[54.64,10.46,2.38],[58.78,14.62,2.38],[60.21,20.37,2.38],[59.84,26.3,2.38],
[58.51,32.11,2.38],[56.02,37.48,2.38],[51.49,41.28,2.38],[45.74,42.66,2.38],[39.95,41.55,2.38],
[34.61,38.91,2.38],[28.74,38.9,2.38],[23.09,40.76,2.38],[17.58,42.96,2.38],[11.66,43.1,2.38],
[9.47,39.56,2.38],
];
const T=campiona(NODI,{punti:1680}),{P,N,passo}=T;
const punto=f=>P[T.iDi(f)], lato=(p,d)=>({x:p.x+d*p.nx,z:p.z+d*p.nz});
const settori=[
 [0,'PATIO'],[1.9,'TERRA ROSSA'],[5,'STAGNO'],[8.3,'IRRIGATORE'],[13.3,'DOPPIO TUBO'],
 [17.6,'AIUOLE'],[21.6,'GHIAIA'],[23.4,'SASSAIA'],[27,'VASI'],[31,'GIRASOLI'],[37,'PORTICO']
];
const zone=settori.map(([da,nome])=>({da,nome,bordo:'libero',vista:[50,22.6,32.4]}));
function zona(f){
 let k=zone.length-1;while(k>0&&zone[k].da>f)k--;
 return zone[k];
}
const ACQUA={x:44.22,z:26.15,r:3.38,rz:2.495};
const VASO={x:49.9,z:35.24,r:2.61};
function ramo(n,nome,da,a,cpu,punti,inizio,fine,h,barriera){
 const t=campiona(punti,{chiuso:false,punti:220});
 // La prenotazione dà alle CPU il tempo di preparare la traiettoria.
 const r={n,nome,da,a,cpu,T:t,inizio,fine,h,barriera,aperto:g=>g.orari[n+1]!=null,vista:[48,21,32]};
 for(const p of t.P){p.bordo='libero';p.ramo=n;p.h=ponte(r,p.s)}
 return r;
}
function ponte(r,s){
 const v=clamp((s-r.inizio)/(r.fine-r.inizio),0,1);
 return r.h*Math.sin(v*Math.PI)**2;
}
const RAMI=[
 ramo(0,'PONTE DELLE NINFEE',4.88,9.6,.56,[
 [39.54,31.01,1.56],[41.45,30.74,1.58],[43.52,28.96,1.49],
 [44.44,26.14,1.45],[43.69,23.72,1.49],[41.85,21.86,1.54],[39.66,21.58,1.73]],2.72,12.41,1.18,4.55),
 ramo(1,'SOTTOVASO',28.45,35.65,.53,[
 [60.21,23.17,1.65],[59.23,26.68,1.55],[57.21,30.56,1.48],[54.39,33.02,1.42],[49.9,35.24,1.42],
 [44.04,36.69,1.48],[38.27,37,1.5],[33.73,37.62,1.52],[30.77,38.69,1.82]],8,24,.9,14.55)
];
const lungo=(p,l,d)=>p.s+l/clamp(1-p.k*d,.6,1.5);
// Il tubo forma un'unica ansa. Le due sezioni sono perpendicolari alla corsia.
const TUBI=[16.32,17.05].map((f,i)=>{
 const p=punto(f);
 return {id:i+1,p,inizio:p.s-.66,stacco:p.s,fine:p.s+.49,cima:.206};
});
const GHIAIA={da:21.60,a:26.35};
const sulTubo=s=>TUBI.find(r=>s>=r.inizio&&s<=r.fine);
function quota(s){
 const r=sulTubo(s);if(!r)return 0;
 const d=s-r.stacco;
 return r.cima*smooth(1-Math.abs(d)/(d<0?.66:.49));
}
for(const p of P)p.h=quota(p.s);
function intensita(f){
 return smooth((f-GHIAIA.da)/.26)*smooth((GHIAIA.a-f)/.27);
}
function terreno(x,z,q,g){
 if(x<-1||x>68||z<-1.5||z>50)return null;
 const p=q.p,s=lungo(p,q.lon,q.off);
 if(p.ramo!=null){
  if(p.ramo===1 && s<fronte(g.apri[1]))return 0;
  return ponte(RAMI[p.ramo],s);
 }
 if(((x-ACQUA.x)/(ACQUA.r-.155))**2+((z-ACQUA.z)/(ACQUA.rz-.155))**2<1){
  const r=RAMI[0],b=vicino(r.T,x,z,102,77);
  if(b.p.s<r.barriera+.14&&Math.abs(b.off)<b.p.w)return ponte(r,b.p.s);
  return null;
 }
 if(Math.abs(q.off)>p.w-.47){
  const d=contatto(x,z);
  if(d>.001)return .086*d;
 }
 if(Math.abs(q.off)>p.w+.31)return 0;
 const k=intensita(p.f);
 if(k>0)return k*(.031+.013*Math.sin(13*s+2*q.off)+.01*Math.sin(19*s-4*q.off)+.007*Math.cos(8*s+q.off));
 return quota(s);
}
// Coordinate comuni a geometria, animazione e passaggio delle auto.
const passerelle=[
 {a:2.33,b:12.98,n:28,da:6,aFine:22},
 {a:5.7,b:31.06,n:56,da:0,aFine:20}
].map(r=>({...r,passo:(r.b-r.a)/r.n}));
function fronte(k){
 const r=passerelle[1];
 return r.a+(r.aFine-(r.aFine-r.da)*k)*r.passo;
}
function vicinoPonte(x,z,margine=0){
 return RAMI.some((r,i)=>{
  const t=passerelle[i];
  return r.T.P.some(k=>k.s>=t.a-.11&&k.s<=t.b+.11&&(k.x-x)**2+(k.z-z)**2<(k.w+margine+.12)**2);
 });
}
function linea(i,l){
 const p=P[mod(i+4,N)];
 let d=.375*l;
 if(p.f>4.65&&p.f<5.96)d=.5+.3*l;
 if(p.f>10.2&&p.f<12.15)d=.72+.27*l;
 if(p.f>28.35&&p.f<30.3)d=-.43+.34*l;
 return lato(p,d);
}
const BAGNATO=Array.from({length:22},(_,j)=>{
 const p=punto(9.84+j*.121);
 return {...lato(p,-.75+.29*Math.sin(j*.33)),r:.97+.19*Math.sin(.69*j)};
});
const fango={nome:'fango',presa:.47,vel:.86},breccia={nome:'ghiaia',presa:.85,vel:.97};
function superficie(x,z,g,c){
 if(c.ramo!=null||c.cade)return null;
 const f=P[c.i].f;
 if(f>GHIAIA.da&&f<GHIAIA.a&&Math.abs(c.off)<2.41)return breccia;
 if(f<9.36||f>12.98)return null;
 if(BAGNATO.some(p=>(x-p.x)**2+(z-p.z)**2<p.r*p.r))return fango;
 return null;
}
const UTENSILI=[
 [17.53,26.10,1.47,'vaso'],[31.28,15.10,1.59,'vaso'],[59.51,7.8,1.57,'vaso'],
 [62.86,39.86,1.5,'vaso'],[25.58,35.15,1.46,'vaso'],[2.26,30.75,1.71,'vaso'],
 [52.52,16.48,1.26,'vaso'],[35.42,46.19,1.63,'vaso'],[4.13,42.96,1.39,'vaso']
];
const SPRUZZO={...lato(punto(10.72),-3.52),f:10.72};
const ostacoli=UTENSILI.map(([x,z,r,tipo])=>({x,z,r:r*.94,tipo,h:0}));
ostacoli.push({...SPRUZZO,r:.46,tipo:'irrigatore',h:0});
const SASSI=[];
const indici=new Map(),key=(x,z)=>Math.floor(x)*128+Math.floor(z);
for(let latoC of [-1,1]){
 let ultimo=null,j=0;
 for(const p of P){
  if(TUBI.some(r=>Math.abs(p.s-r.stacco)<.69))continue;
  const {x,z}=lato(p,latoC*(p.w+.095));
  if(ultimo&&Math.hypot(x-ultimo.x,z-ultimo.z)<.625)continue;
  if(vicinoPonte(x,z,.44))continue;
  if((x-VASO.x)**2+(z-VASO.z)**2<(VASO.r+.52)**2||(x-ACQUA.x)**2+(z-ACQUA.z)**2<(ACQUA.r+.52)**2)continue;
  if(ostacoli.some(k=>(x-k.x)**2+(z-k.z)**2<(k.r+.32)**2))continue;
  ultimo={x,z,a:p.a,f:p.f,l:latoC,j:j++};SASSI.push(ultimo);
  for(let u=Math.floor(x-.53);u<=Math.floor(x+.53);u++)
   for(let v=Math.floor(z-.53);v<=Math.floor(z+.53);v++){
    const id=key(u,v); if(!indici.has(id))indici.set(id,[]);
    indici.get(id).push(ultimo);
   }
 }
}
function contatto(x,z){
 const L=indici.get(key(x,z));
 if(!L)return 0;
 let r=.27;
 for(let p of L)r=Math.min(r,(p.x-x)**2+(p.z-z)**2);
 return smooth(1-r/.27);
}
function mobili(){
 return [[1.75,-1.34],[3.1,.96],[3.29,.29],[6.68,-1.38],[7.81,.58],[11.28,1.42],[13.17,.84],
 [14.27,-1.4],[17.78,.26],[19.63,-.85],[21.21,1.1],[22.68,.56],[23.25,-1.13],
 [27.64,-.42],[30.16,.85],[31.78,-1.09],[32.12,-1.34],[34.21,.66],[36.32,.81],[38,-.72]]
 .map(([f,d],i)=>({...lato(punto(f),d),tipo:i%3===0?'ghianda':'bacca',r:i%3===0?.159:.115,attrito:4.6,freno:.016}));
}


const V=Object.freeze({T,NODI,RAMI,TUBI,passerelle,punto,lato,ponte,lungo,quota,GHIAIA,ACQUA,VASO,BAGNATO,SPRUZZO,SASSI,UTENSILI,ostacoli,mobili,intensita,contatto,sulTubo,fronte,vicinoPonte,superficie,terreno,settori});
root.TTRGardenV21=V;
const modp=(n,m)=>mod(n,m),dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
function curve(t){const closed=t.chiuso,length=t.LUNG*PX,s=t.P.map(p=>({x:p.x*PX,y:p.z*PX}));if(closed)s.push({...s[0]});const blocks=[];
 for(let i=0;i<s.length-1;i+=16){let minX=Infinity,minY=Infinity,maxX=-Infinity,maxY=-Infinity;for(let j=i;j<=Math.min(i+16,s.length-1);j++){minX=Math.min(minX,s[j].x);maxX=Math.max(maxX,s[j].x);minY=Math.min(minY,s[j].y);maxY=Math.max(maxY,s[j].y);}blocks.push({minX,minY,maxX,maxY});}
 const point=p=>{const f=(closed?mod(p,1):clamp(p,0,1))*(s.length-1),i=Math.min(s.length-2,Math.floor(f)),q=f-i;return {x:lerp(s[i].x,s[i+1].x,q),y:lerp(s[i].y,s[i+1].y,q)};};
 function nearest(q){let best={distance:Infinity};for(let i=0;i<s.length-1;i++){if(i%16===0){const box=blocks[i/16],dx=Math.max(box.minX-q.x,0,q.x-box.maxX),dy=Math.max(box.minY-q.y,0,q.y-box.maxY);if(Math.hypot(dx,dy)>best.distance+1e-7){i+=15;continue;}}
 const a=s[i],b=s[i+1],dx=b.x-a.x,dy=b.y-a.y,k=clamp(((q.x-a.x)*dx+(q.y-a.y)*dy)/(dx*dx+dy*dy||1),0,1),x=a.x+k*dx,y=a.y+k*dy,d=Math.hypot(q.x-x,q.y-y);if(d<best.distance)best={x,y,distance:d,p:(i+k)/(s.length-1)};}return best;}
 return {s,length,point,nearest};}
const main=curve(T),half=2.38*PX,phase=f=>T.sDi(f)/T.LUNG,tangent=p=>{const a=main.point(p-.0004),b=main.point(p+.0004);return Math.atan2(b.y-a.y,b.x-a.x);};
const shortcuts=RAMI.map((r,i)=>{const c=curve(r.T),entry=phase(r.da),exit=phase(r.a),halfAt=p=>r.T.P[Math.round(clamp(p,0,1)*(r.T.N-1))].w*PX;return {id:i?'saucer-jump':'upper-bridge',entry,exit,half:Math.min(...r.T.P.map(p=>p.w))*PX,...c,halfAt,maxHalf:Math.max(...r.T.P.map(p=>p.w))*PX,mainLength:(exit-entry)*main.length,saving:(exit-entry)*main.length-c.length};});
const sectors=settori.map(([f,n])=>[n,phase(f)]),pickups=root.Garden.pickups.map(p=>main.nearest(root.Garden.main.point(p)).p);
const offset=(p,d)=>{const q=main.point(p),a=tangent(p);return{x:q.x-Math.sin(a)*d,y:q.y+Math.cos(a)*d,a};};
const props=ostacoli.map(o=>({type:o.tipo==='vaso'?'pot':'sprinkler',x:o.x*PX,y:o.z*PX,r:o.r*PX}));
const patio={start:phase(37),end:phase(1.9)},dirt={start:patio.end,end:phase(5)},damp={start:phase(8.3),end:phase(13.3)},hose={start:phase(15.7),end:phase(17.6)},pebbles={start:phase(GHIAIA.da),end:phase(GHIAIA.a)};
// Exact crossings, source coordinates; 2D fallback draws the same double hose contour.
const hosePath=[];for(let i=0;i<TUBI.length;i++){const t=TUBI[i],p=t.p,side=i?-1:1;for(let j=0;j<=32;j++){const v=side*(p.w+.5)*(2*j/32-1);hosePath.push({x:(p.x+p.nx*v)*PX,y:(p.z+p.nz*v)*PX});}}
const hoseFullPath=hosePath,hoseCoil=[],hoseLead=[],hoseTail=[],hoseInlet={...hosePath[0],a:TUBI[0].p.a},hoseOutlet={...hosePath.at(-1),a:TUBI[1].p.a},hosePuddle={x:hoseOutlet.x,y:hoseOutlet.y,rx:27,ry:20};
const hoseDistance=q=>Math.min(...TUBI.map(t=>{const p=t.p,dx=q.x-p.x*PX,dy=q.y-p.z*PX,off=dx*p.nx+dy*p.nz,lon=dx*Math.cos(p.a)+dy*Math.sin(p.a);return Math.hypot(lon,Math.max(0,Math.abs(off)-half-12));}));
const bridgeRamp={start:RAMI[0].inizio/RAMI[0].T.LUNG,end:RAMI[0].fine/RAMI[0].T.LUNG,up:.12,down:.12};
const bridgeRail={start:0,end:0,offset:shortcuts[0].half,offsetAt:p=>shortcuts[0].halfAt(p),thickness:0};
const bridgeHeight=p=>PX*ponte(RAMI[0],p*RAMI[0].T.LUNG),saucerHeight=p=>PX*ponte(RAMI[1],p*RAMI[1].T.LUNG);
const pond={x:ACQUA.x*PX,y:ACQUA.z*PX,rx:ACQUA.r*PX,ry:ACQUA.rz*PX},inPond=q=>Math.hypot((q.x-pond.x)/pond.rx,(q.y-pond.y)/pond.ry)<=1;
const saucerCenter={x:VASO.x*PX,y:VASO.z*PX},saucerRadius=VASO.r*PX;
// Native V2.1 authority owns the single shared sprinkler. No legacy rolling hazards.
const events=[];
root.GardenV21=Object.freeze({W:3060,H:2250,half,main,shortcuts,sectors,pickups,events,props,patio,dirt,damp,hose,pebbles,offset,tangent,dist,mod:modp,hosePath,hoseFullPath,hoseCoil,hoseLead,hoseTail,hoseInlet,hoseOutlet,hosePuddle,hoseDistance,bridgeRail,bridgeRamp,bridgeHeight,saucerHeight,saucerCenter,saucerRadius,pond,inPond,ease:smooth,phase,v21:V});


})(typeof window==='undefined'?globalThis:window);
