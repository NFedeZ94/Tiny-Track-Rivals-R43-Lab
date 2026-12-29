import * as T from 'three';
import { mat } from '../../motore/fab.js';
import { mod, smooth, lerp, clamp, GRAVITA } from '../../motore/base.js';
import { P, B, quota, impalcato, progressiva, rampa, TAGLIO, A, PONTE } from './pista.js';
import { costruisci } from './mondo.js';

const luci=[
 {cielo:1.14,sole:3.92,colore:'#ffbd7f',da:[-35,31,16],ambiente:.56,fari:.09,sotto:.16,notte:0},
 {cielo:.91,sole:2.53,colore:'#ff9d8b',da:[-33,26,13],ambiente:.43,fari:.25,sotto:.25,notte:.43},
 {cielo:.66,sole:1.48,colore:'#a7b3ff',da:[-22,39,9],ambiente:.28,fari:.42,sotto:.38,notte:.72},
 {cielo:.38,sole:.90,colore:'#a6b0ff',da:[-14,45,13],ambiente:.18,fari:.56,sotto:.46,notte:1}
];
const c=new T.Color(), k=new T.Color();
const posa=new T.Matrix4(),v=new T.Vector3(),e=new T.Euler(),q=new T.Quaternion(),uno=new T.Vector3(1,1,1);
function anima(W,g,dt,t,app){
 const sim=g.t;
 inquadra(app,g.cars[0]);
 animaServizi(W,g,app);
 salti(W,g,app);
 W.rotori.forEach((r,i)=>{r.rotation.y=sim*(i%2?-6.65:6.25)*(i>1&&i<4?1+g.getto.forza:1);});
 W.fanale.material.opacity=.29+.35*(.5+.5*Math.sin(t*5));
 for(let i=0;i<25;i++){
  const d=i%4,verso=d<2?1:-1;
  const x=mod(i*13.4+Math.floor(i/4)*6.32+sim*(3.46+.47*d)*verso,114)-57;
  const m=i<20?mat(x,-5.47,1.56+d*1.78,d<2?0:Math.PI):
   mat(i%2?20.84:22.36,-5.47,mod(11*i+sim*4*verso,51)-51,-Math.PI/2*verso);
  W.taxi.setMatrixAt(i,m);
 }
 W.taxi.instanceMatrix.needsUpdate=true;
 const tempo=sim-(g.orari[0]??sim);
 W.righe.forEach((r,j)=>r.visible=tempo>.105*j+.05);
 const luce=smooth((tempo-.48)/.25);
 for(const {f,bagliore} of W.fari){
  f.material.color.set('#ffdd86').multiplyScalar(.17+luce*2.35);
  bagliore.material.opacity=.55*luce;
 }
 W.pericolo.visible=g.apertura<.78;
 W.anta.rotation.z=-1.38*(1-g.apertura);
 W.viaB.material.color.set(g.ponte?'#3effba':'#ff2525').multiplyScalar(2.2);
 const s=sim-(g.orari[2]??sim),k=smooth(s/.83)*smooth((3.3-s)/.52);
 W.calza.rotation.x=1.33-1.42*k+.077*Math.sin(sim*(k?32:3));
 W.aria.visible=g.getto.attivo;
 W.aria.position.z=16.78+mod(sim*5.3,1.04);
 W.aria.material.opacity=.66*g.getto.forza;
 g.mobili.forEach((o,i)=>{
  posa.compose(v.set(o.x,(o.y??2.1)+.143,o.z),q.setFromEuler(e.set(o.gx,i*1.72,o.gz)),uno);
  W.viti.setMatrixAt(i,posa);W.viti.setColorAt(i,c.set(['#ff9944','#77ffed','#fb4850'][o.tinta]));
 });
 W.viti.instanceMatrix.needsUpdate=true;W.viti.instanceColor.needsUpdate=true;
}
export const scena={
 sfondo:'#3f3268',nebbia:{colore:'#58456c',gara:[32,96],pano:[108,202],panoAlto:[126,230]},
 cielo:['#b8cdff','#e8818e'],
 riflessi:{fondo:'#37314e',luci:[
  [0,10,0,12,.5,2,'#fff7ef',6],[0,7,6,9,1,1,'#52d7ff',5],[-8,4,0,.7,7,12,'#ffb766',3.3],
  [0,6,-6,8,.6,1,'#fff8df',4.5],[7,4,0,.6,8,9,'#8179ff',2.4]]},
 luci,luceContinua:true,
 messaggi:['','Al bivio cerca la lamiera dorata','Occhio al getto dei condizionatori'],
 polvere:'#fff29c',tonfo:'#ffb53b',spento:'#3e1024',
 pano:{largo:{centro:[0,0],raggio:84,quota:38,angolo:-.235,oscilla:.05,guarda:[.4,6.8,2],campo:35,sposta:[-106,1]},
  alto:{centro:[0,0],raggio:94,quota:67,angolo:-.46,oscilla:.1,guarda:[0,2,1],campo:57,sposta:[0,142]}},
 immagine:{soglia:[.92,1.65],bagliore:[.46,.63],esposizione:1.02,vignetta:.64,colore:1.09},
 ombre:{lato:19,su:18,giu:16,pano:2.9,lontano:125},
 tracce:{opaco:.21,colore:c=>c.scia>14?'#362d47':null},
 costruisci,prepara,anima,musica:null,
 accendi(W,L){
  const n=L.notte;
  W.S.fog.color.set('#7b5378').lerp(k.set('#231e4d'),n);
  W.S.background.copy(W.S.fog.color);
  W.ciel.color.set('#ffffff').lerp(k.set('#443b87'),n);
  W.facciata.color.setScalar(.81+n*.56);
  W.skyline.color.setScalar(.59+n*.32);
  W.mat.luce.color.setScalar(.9+n*.65);
  const notte=smooth((n-.25)/.65);
  W.riflesso.opacity=.09+notte*.38;
  W.luceHotel.opacity=.18+notte*.33;
  W.tetti.material.color.set('#e5d7e5').lerp(k.set('#555386'),notte);
  W.manto.material.color.set('#fff7ee').lerp(k.set('#90aadb'),notte);
  W.ponte.material.color.set('#b2edff').lerp(k.set('#59a1de'),notte);
  W.riflesso.color.set('#ffd2a2').lerp(k.set('#5baaff'),notte);
  W.mat.opaco.color.set('#f8ecef').lerp(k.set('#bdb9ec'),notte);
  W.hotel.material.color.setScalar(1.13+.48*n);
  W.manto.material.emissive.set('#243a69').multiplyScalar(n*.34);
  W.ponte.material.emissive.set('#0f4571').multiplyScalar(n*.49);
  W.taglio.material.emissive.set('#9b450e').multiplyScalar(n*.6);
 },
 evento(ev,app,mio,X,Z) {
  if(ev.tipo==='urtoServizio'){
   const v=app.vicinoA(X,Z);
   if(v>.08){
    app.schizzi(X,ev.c.h+.27,Z,8,'#ffb942',2.55,2.4);
    app.suoni.fruscio(.15,.068*v,1320);
   }
  }
  if(ev.tipo==='salto' && mio) app.suoni.fruscio(.38,.063,2980);
  if(ev.tipo==='atterra' && mio) app.suoni.fruscio(.16,.095,760);
  if(ev.tipo==='lamiera')app.suoni.fruscio(.56,.066,960);
  if(ev.tipo==='calzino'&&app.vicinoA(27,18)>.08)app.suoni.fruscio(2.22,.058,1660);
  if(ev.tipo==='mobile'&&mio)app.suoni.fruscio(.079,.027,3780);
  return false;
 }
};

// Lo sguardo accompagna la corsa senza salire insieme all'auto nel salto.
// Nessuna rotazione dei comandi e nessun rallentamento della simulazione.
function posizione(car) {
 const b=car.ramo===0,p=b?B.P[car.j]:P[car.i];
 const x=car.rx-p.x,z=car.rz-p.z;
 const s=progressiva(p,x*p.nz-z*p.nx,x*p.nx+z*p.nz);
 return {s,p,b,r:rampa(s,b)};
}
function inquadra(app,car){
 const {cam,cv,W}=app;
 if(W.riduciMoto || app.pano>0 || car.cade)return;
 const {r,s}=posizione(car);
 if(!r)return;
 const grande=!!r.arrivo, fine=r.stacco+(grande?7:5.7);
 const k=smooth((s-r.inizio+(grande?3.5:3))/(r.stacco-r.inizio+(grande?2.45:2.26)))*
  smooth((fine-s)/3.45);
 if(k<=0)return;
 const alto=cam.aspect<1.25, a=(grande?32:r===PONTE?35:38)*Math.PI/180;
 const distanza=(grande?16.65:17.65)*(alto ? .94:1);
 const mira=grande?r.base+.75:impalcato(r.stacco)+.32;
 const x=cv.x+cv.lx*.72,z=cv.z+cv.lz*(r===A ? .18:.65);
 const az=r===A ? .26 : r===PONTE ? -.34 : 0;
 const raggio=Math.cos(a)*distanza;
 const x0=cam.position.x,y0=cam.position.y,z0=cam.position.z;
 const tx=lerp(x0,x,k),ty=lerp(cv.y+.3,mira,k);
 const tz=lerp(z0-Math.cos(cv.p*Math.PI/180)*cv.d*(alto ? .92:1)-.2,z,k);
 cam.position.set(lerp(x0,x+Math.sin(az)*raggio,k),lerp(y0,mira+Math.sin(a)*distanza,k),
  lerp(z0,z+Math.cos(az)*raggio,k));
 cam.lookAt(tx,ty,tz);
 cam.fov*=1-(grande ? .138:.065)*k;
 cam.updateProjectionMatrix();
}

// Una sola geometria per le scie di tutte le auto e due gruppi per ombre e sbuffi.
function prepara(app) {
 const {W,corpi}=app;
 W.riduciMoto=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 const n=corpi.length;
 function gruppo(max,colore,opacity){
  const m=new T.InstancedMesh(new T.PlaneGeometry(1,1),
   new T.MeshBasicMaterial({map:W.sfTondo,color:colore,transparent:true,opacity,depthWrite:false,side:T.DoubleSide}),max);
  m.instanceMatrix.setUsage(T.DynamicDrawUsage);m.count=0;m.frustumCulled=false;W.S.add(m);
  return m;
 }
 W.ombreVolo=gruppo(n,'#100d22',.96);W.ombreVolo.renderOrder=2;
 W.sbuffi=gruppo(n*14+48,'#ecfbff',.61);W.sbuffi.renderOrder=4;
 const g=new T.BufferGeometry(),cap=n*2*21*6;
 for(const [key,d] of [['position',3],['color',3]])g.setAttribute(key,new T.BufferAttribute(new Float32Array(cap*d),d).setUsage(T.DynamicDrawUsage));
 const m=new T.MeshBasicMaterial({vertexColors:true,transparent:true,side:T.DoubleSide,depthWrite:false,
  blending:T.AdditiveBlending,opacity:.81});
 W.tracceVolo=new T.Mesh(g,m);W.tracceVolo.renderOrder=3;W.tracceVolo.frustumCulled=false;W.S.add(W.tracceVolo);
}
const scala=new T.Vector3(),su=new T.Quaternion(),ombraQ=new T.Quaternion();
function foglio(m,x,y,z,rot,w,h) {
 posa.compose(v.set(x,y,z),rot,scala.set(w,h,1));m.setMatrixAt(m.count++,posa);
}
function animaServizi(W,g,app) {
 const t=g.t,d=g.drone;
 const {gruppo,ombra,pale,segnale}=W.drone;
 gruppo.position.set(d.x,d.h+d.altezza,d.z);
 gruppo.rotation.set(.07*Math.sin(t*2.08),.28*Math.sin(t*2.08),-.055*d.vx,'YXZ');
 pale.forEach((p,i)=>p.rotation.y=t*31*(i%2?-1:1)+i);
 segnale.material.color.set(t-d.ultimo<.56?'#ff3e29':'#2cf9ff').multiplyScalar(1.46+.76*Math.sin(t*9));
 ombra.position.x=d.x;ombra.position.z=d.z;ombra.material.opacity=.85-.23*d.altezza;
 ombra.scale.setScalar(1.09-.12*d.altezza);
 // Le valvole avvertono prima di salire. La luce segue la quota della collisione.
 W.sbuffi.count=0;
 W.valvole.forEach(({pistone,anello},i)=>{
  const o=g.sfiati[i];
  pistone.position.y=o.h+.08+o.alzata*.86;
  anello.material.color.set(o.avviso?'#ffad17':o.alzata>.24?'#ff2721':'#36ece0');
  anello.material.color.multiplyScalar(o.avviso?2.1+1.4*Math.sin(t*19):1.66);
  if(o.vapore<.01 || W.riduciMoto)return;
  for(let j=0;j<12;j++){
   const fase=mod(t*1.52+j/12,1),ang=j*2.4;
   const amp=(.29+fase*.46)*o.vapore,r=(.36+.84*fase)*Math.sin(Math.PI*fase)**.7;
   const rr=r*o.vapore;
   foglio(W.sbuffi,o.x+Math.cos(ang)*amp,o.h+.73+fase*1.32,
    o.z+Math.sin(ang)*amp-.65*fase,app.cam.quaternion,rr,rr*1.31);
  }
 });
 W.maniche.forEach(({a,parti},i)=>{
  a.rotation.y=.23+.15*Math.sin(3*t+i);
  parti.forEach((p,j)=>{
   p.rotation.z=(j===0?-.29:.012)+.116*Math.sin(t*8-j*.91);
   p.rotation.y=.09*Math.cos(t*6-j*1.1);
  });
 });
 W.sequenze.forEach(({i,n,r},j)=>{
  const onda=mod(t*10-i,n),lamp=onda<1.39;
  c.set(r===TAGLIO?'#ffb529':'#2ddcfb');
  if(lamp)c.set('#fffbd4');
  W.lampade.setColorAt(j,c.multiplyScalar(lamp?2.45:.61));
 });
 W.lampade.instanceColor.needsUpdate=true;
}

// La scia riprende i punti della parabola già attraversati da ogni vettura.
// Le due strisce si assottigliano in coda, anche a bassa frequenza di disegno.
function disegnaScia(out,vv,t,i) {
 const campioni=vv.percorso, grande=!!vv.v.arrivo;
 if(campioni.length<2)return;
 const tmax=grande ? .32 : .22;
 const spegni=vv.inAria?1:1-smooth((t-vv.contatto)/.138);
 if(spegni<=0)return;
 const p=out.attributes.position,k=out.attributes.color;
 const potenza=(i===0?1.18:.64)*spegni;
 const oro=vv.v===TAGLIO;
 let n=out.drawRange.count;
 function vertice(pt,d,bordo){
  const u=clamp(1-(t-pt.t)/tmax,0,1),v=u**1.3;
  const w=d*(.248+.12*(1-u))+(i===0 ? .047 : .028)*bordo*u;
  const vx=Math.cos(pt.a),vz=Math.sin(pt.a);
  p.setXYZ(n,pt.x-.37*vx-vz*w,pt.y+.13,pt.z-.37*vz+vx*w);
  const a=potenza*v;
  k.setXYZ(n++,a*(oro?1.4:.38),a*(oro ? .78:1.04),a*(oro ? .24:1.4));
 }
 for(let j=1;j<campioni.length;j++){
  const a=campioni[j-1],b=campioni[j];
  if(t-b.t>tmax)continue;
  for(const d of [-1,1]){
   vertice(a,d,-1);vertice(b,d,-1);vertice(b,d,1);
   vertice(a,d,-1);vertice(b,d,1);vertice(a,d,1);
  }
 }
 out.setDrawRange(0,n);
}
function gettoRuote(W,app,pt,tempo,ampiezza,n) {
 const durata=.36;
 if(tempo<0 || tempo>=durata)return;
 const u=tempo/durata, vx=Math.cos(pt.a),vz=Math.sin(pt.a);
 for(let j=0;j<n;j++){
  const d=j%2?1:-1,r=.2+u*(.42+.18*(j%3)),s=-.16-u*(.12+j*.077);
  const a=ampiezza*(.51+.43*u)*Math.sin(Math.PI*(.11+.89*u))**.81;
  foglio(W.sbuffi,pt.x+vx*s-vz*r*d,pt.h+.13+u*(.11+.08*(j%4)),
   pt.z+vz*s+vx*r*d,app.cam.quaternion,a,a*.7);
 }
}
function salti(W,g,app) {
 const geo=W.tracceVolo.geometry;
 geo.setDrawRange(0,0);W.ombreVolo.count=0;
 for(let i=0;i<g.cars.length;i++){
  const car=g.cars[i],m=app.corpi[i];
  if(!m.visible || car.cade)continue;
  const {p,s,r,b}=posizione(car);
  const vv=car.volo,t=g.t;
  if(!r && !vv && !b)continue;
  const vento=vv?.inAria;
  const sopra=r && s>r.inizio-.4 && s<=r.stacco+.02;
  const tangente=Math.cos(car.ra-p.a);
  if(!car.aria && (b||sopra)){
   const x0=quota(s-.08,b),x1=quota(s,b);
   if(x0!=null && x1!=null){
    const ang=Math.atan2((x1-x0)*tangente,.08);
    m.rotation.z=clamp(ang,-.64,.64);
    m.position.y+=.018+.024*Math.abs(m.rotation.z);
   }
  }
  if(!vv)continue;
  const grande=!!vv.v.arrivo, base=grande?vv.v.base:impalcato(vv.v.stacco);
  const eta=t-vv.via,uscita=vv.contatto==null?0:t-vv.contatto;
  if(vento){
   // La parabola è quella del motore. Il beccheggio ha inerzia, poi il muso
   // torna orizzontale poco prima del contatto per non forare la lamiera.
   const durata=(vv.vz+Math.sqrt(vv.vz**2+2*GRAVITA*Math.max(.01,vv.h-base)))/GRAVITA;
   const u=clamp(eta/durata,0,1);
   const assetto=lerp(grande ? .565:.435,grande?-.43:-.245,smooth((u-.065)/.74));
   m.rotation.z=lerp(assetto,-.095,smooth((u-.85)/.15));
   m.rotation.x=car.rol+(i%2?1:-1)*.077*Math.sin(Math.PI*u);
  } else if(uscita<.42){
   const f=uscita/.42;
   // Appoggio sull'asse anteriore e assestamento della scocca.
   const amp=(grande?1:.72)*(1-f)**2;
   m.rotation.z=-.145*amp*Math.cos(f*3.35*Math.PI);
   m.position.y+=amp*(.196*Math.sin(f*1.78*Math.PI)**2+.065*Math.abs(Math.cos(f*3.35*Math.PI)));
  }
  // Proiezione solo sul metallo. Nessuna macchia sospesa nel vuoto.
  const piano=grande ? quota(s,b) : impalcato(s);
  if(piano!=null && (!grande || s>=vv.v.arrivo+.1) && (vento||uscita<.38)){
   const dist=Math.max(0,car.rh-piano);
   const h1=grande?quota(s+.1,b):impalcato(s+.1);
   const pendenza=Math.atan2((h1??piano)-piano,.1);
   ombraQ.setFromEuler(e.set(0,-p.a,pendenza,'YXZ')).multiply(su.setFromAxisAngle(v.set(1,0,0),-Math.PI/2));
   const taglia=1-.12*Math.min(2.4,dist);
   foglio(W.ombreVolo,car.rx,piano+(b ? .055:.039),car.rz,ombraQ,1.73*taglia,1.15*taglia);
  }
  if(!W.riduciMoto){
   disegnaScia(geo,vv,t,i);
   if(!vento)gettoRuote(W,app,vv.atterraggio,uscita,grande?1:.8,8);
   gettoRuote(W,app,{x:vv.x,z:vv.z,h:vv.h,a:vv.angolo},eta,.64,5);
  }
 }
 W.ombreVolo.instanceMatrix.needsUpdate=true;
 W.sbuffi.instanceMatrix.needsUpdate=true;
 geo.attributes.position.needsUpdate=geo.attributes.color.needsUpdate=true;
}
