// Tre case e un viale. Le strutture condividono assi, sezioni e quote con la fisica.
import * as T from 'three';
import { Fab, col, mat, caso, semina } from '../../motore/fab.js';
import { clamp, lerp } from '../../motore/base.js';
import { T as GIRO, P, B, A, TAGLIO, FONDO, PONTE, RITORNO, RAMPE, SFIATI, impalcato, quota, punto, inSezione, OSTACOLI } from './pista.js';
import * as Arte from './arte.js';

const PI=Math.PI, giro=2*PI, V=(...v)=>new T.Vector3(...v);
const blu='#1a2647', gomma='#131e35', inox='#b6d2e2', panna='#fff4d9', giallo='#ffbb16',
 rame='#ff7535', rosso='#f12b3d', menta='#15ddcc', petrolio='#166386', viola='#7a51cc';
const colore=c=>Array.isArray(c)?c:col(c);
const locale=(m,...p)=>m.clone().multiply(mat(...p));
const box=(F,m,w,h,d,c,opts)=>F.box(m,w,h,d,colore(c),opts);
const cil=(F,m,r,h,c,n=16,r1=r)=>F.cil(m,r,r1,h,n,colore(c));
const lastra=(W,m,w,d,materiale)=>{
 const q=W.metti(new T.PlaneGeometry(w,d),materiale,{ombra:false});
 q.applyMatrix4(m);return q;
};
const std=(map,opts={})=>new T.MeshStandardMaterial({map,roughness:.72,...opts});
function asta(F,a,b,r,c,n=8){
 const dir=V(...b).sub(V(...a)),l=dir.length();
 const q=new T.Quaternion().setFromUnitVectors(V(0,1,0),dir.normalize());
 const m=new T.Matrix4().makeRotationFromQuaternion(q).setPosition(...a);
 cil(F,m,r,l,c,n);
}
function cavo(F,pts,r,c,passi=24,n=7) {
 const curva=new T.CatmullRomCurve3(pts.map(p=>V(...p)));
 F.da(null,new T.TubeGeometry(curva,passi,r,n,false),colore(c),{ao:.72,su:1.04});
}
// Geometria indicizzata per superfici con la stessa tela.
class Tele {
 constructor(){this.p=[];this.u=[];this.i=[];}
 faccia(a,b,c,d,u=0,v=0,w=1,h=1) {
  const i=this.p.length/3;
  this.p.push(...a,...b,...c,...d);this.u.push(u,v,w,v,w,h,u,h);
  this.i.push(i,i+1,i+2,i,i+2,i+3);
 }
 metti(W,m,op={ombra:false}){
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(this.p,3));
  g.setAttribute('uv',new T.Float32BufferAttribute(this.u,2));
  g.setIndex(this.i);g.computeVertexNormals();
  return W.metti(g,m,op);
 }
}
function appoggio(W,x,y,z,w,d) {
 W.appoggi.faccia([x-w,y+.009,z+d],[x+w,y+.009,z+d],[x+w,y+.009,z-d],[x-w,y+.009,z-d]);
}
function citta(W){
 const {FO,FL,FC,FN}=W, pareti=new Tele(), paesaggio=new Tele(), tetti=new Tele();
 semina(1957);
 const palazzo=(x0,x1,z0,z1,h,primo=false)=>{
  const w=x1-x0,d=z1-z0, x=(x0+x1)/2,z=(z0+z1)/2,base=FONDO-.4;
  const facce=primo?pareti:paesaggio;
  const vertici=[[x0,z1],[x1,z1],[x1,z0],[x0,z0],[x0,z1]];
  for(let i=0;i<4;i++){
   const [a,b]=vertici[i],[u,v]=vertici[i+1];
   const k=primo?1.5:2.4;
   facce.faccia([a,base,b],[u,base,v],[u,h-.23,v],[a,h-.23,b],0,0,
    Math.round((i%2?d:w)/k)/8,Math.max(1,Math.round((h-base)/k))/8);
  }
  box(FO,mat(x,h-.32,z),w+.18,.29,d+.18,primo?'#2d3853':'#343752');
  if(!primo){
   box(FO,mat(x+.1*w,h,z),w*.56,.65,d*.62,'#393957');
   if(caso()>.55) {
    cil(FO,mat(x,h+.62,z),.14,3.8,blu,6,.05);
    cil(FN,mat(x,h+4.4,z),.1,.2,col(rosso,2.7),7);
   }
   return;
  }
  tetti.faccia([x0,h,z1],[x1,h,z1],[x1,h,z0],[x0,h,z0],0,0,w/8,d/8);
  // Cornice in zinco, interrotta dove passano i ponti.
  for(const [a,b,u,v] of [[x0,z0,0,d],[x1,z0,0,d],[x0,z0,w,0],[x0,z1,w,0]]){
   for(let j=0;j<Math.ceil((u+v)/2);j++){
    const l=Math.min(2,u+v-2*j),X=a+(u?2*j+l/2:0),Z=b+(v?2*j+l/2:0);
    if(P.some(p=>Math.hypot(X-p.x,Z-p.z)<p.w+1.12)||B.P.some(p=>Math.hypot(X-p.x,Z-p.z)<2.5))continue;
    box(FO,mat(X,h-.09,Z),u?l:.27,.33,v?l:.27,'#273148');
    box(FL,mat(X,h+.24,Z),u?l-.025:.32,.05,v?l-.025:.32,'#94a2bb');
    if(j%3===0)box(FN,mat(X,h+.12,Z),u ? .53:.29,.065,v ? .53:.29,col('#ff8656',1.25));
   }
  }
 };
 palazzo(-44,42,9.25,30,2.1,true);
 palazzo(-44,19.2,-27,-.55,3.3,true);
 palazzo(24,44,-25,-.55,3.6,true);
 const town=new T.MeshBasicMaterial({map:Arte.citta(40)});
 const close=new T.MeshBasicMaterial({map:Arte.citta(22)});
 W.facciata=close;W.skyline=town;
 pareti.metti(W,close);W.tetti=tetti.metti(W,std(Arte.catrame()));
 for(const [z,d,n,alt] of [[-36,10,19,6],[-50,11,23,11],[-67,13,26,17]]){
  for(let i=0;i<n;i++){
   const x=(i-n/2)*10+caso()*2;
   palazzo(x,x+6+caso()*2.9,z-d/2,z+d/2,1.2+caso()*alt*(x>-15&&x<50 ? .50 : 1));
  }
 }
 for(const s of [-1,1]) for(let i=0;i<6;i++) {
  const x=s*56,z=-30+i*12;
  palazzo(x-5,x+5,z,z+9,caso()*9-1);
 }
 for(let i=0;i<11;i++)palazzo(-69+i*13,-59+i*13,38,53,caso()*2-2);
 paesaggio.metti(W,town);
 const ciel=new T.MeshBasicMaterial({map:Arte.cielo(),fog:false});
 lastra(W,mat(12,45,-91),264,127,ciel);W.ciel=ciel;
 // Le finestre sul lato dell'atterraggio si accendono dal basso.
 W.righe=[];
 for(let j=0;j<5;j++){
  const f=new Fab();
  for(let i=0;i<12;i++){
   const m=mat(19.215,FONDO+.68+j*1.54,-21+i*1.23);
   box(f,m,.038,.82,.77,col(i%3?'#ffcd76':'#ff774a',1.7));
  }
  const lamp=W.metti(f.geo(),W.mat.luce,{ombra:false,riceve:false});
  W.righe.push(lamp);
 }
 // Il fondo fisico è il piano della strada.
 box(FO,mat(0,FONDO-.25,0),235,.25,172,'#181e37');
 for(const z of [-.04,8.69])box(FO,mat(0,FONDO,z),118,.12,.87,'#59637b');
 for(const x of [19.63,23.58])box(FO,mat(x,FONDO,-16),.65,.12,31,'#4d5974');
 for(const z of [2.67,4.32,5.97])for(let x=-53;x<=53;x+=3.4)
  box(FO,mat(x,FONDO+.015,z),1.46,.014,.056,'#b9b6a8');
 for(let z=-49;z<0;z+=3)box(FO,mat(21.6,FONDO+.015,z),.06,.02,1.35,giallo);
 for(let i=0;i<10;i++)for(const x of [-9,18,25])box(FO,mat(x,FONDO+.022,.93+i*.74),1.5,.018,.32,'#b4bacc');
 for(let i=0;i<15;i++)for(const z of [.25,8.52]){
  const x=-48+i*7.1;
  cil(FO,mat(x,FONDO,z),.045,2.05,blu,6);
  box(FN,mat(x,FONDO+2.03,z),.38,.13,.23,col('#ffc676',2.4));
 }
 // I taxi sul viale scorrono indipendentemente dalla fisica della gara.
 const taxi=new Fab();
 box(taxi,mat(0,.1,0),1.7,.32,.78,'#ffc035');
 box(taxi,mat(-.08,.41,0),.94,.26,.7,'#273863');
 box(taxi,mat(-.13,.67,0),.71,.075,.68,giallo);
 box(taxi,mat(-.16,.745,0),.23,.1,.4,'#fff4c4');
 for(const d of [-1,1]) {
  box(taxi,mat(.85,.21,.25*d),.04,.17,.22,col('#fffed9',2.6));
  box(taxi,mat(-.85,.18,.25*d),.04,.18,.22,col('#ff213b',3.3));
  for(const s of [-1,1])box(taxi,mat(.55*s,0,.37*d),.31,.27,.11,gomma);
 }
 W.taxi=new T.InstancedMesh(taxi.geo(),W.mat.luce,25);
 for(let i=0;i<25;i++)W.taxi.setColorAt(i,new T.Color(['#fffcf4','#ff7437','#fffaaf','#ffeef1','#bffbff'][i%5]));W.taxi.frustumCulled=false;W.S.add(W.taxi);
}

// Sezione interpolata ai bordi del salto per far coincidere modello e fisica.
function coupe(t,s) {
 const i=clamp(Math.floor(s/t.passo),0,t.N-1), p=t.P[i],q=t.P[(i+1)%t.N];
 const k=clamp((s-p.s)/t.passo,0,1);
 const r={s,h:quota(s,t===B)};
 for(const cle of ['x','z','nx','nz','w','f'])r[cle]=lerp(p[cle],q[cle],k);
 if(t===GIRO && s>=t.LUNG)r.f=180;
 r.a=Math.atan2(-r.nx,r.nz);return r;
}
function bord(p,o,h=0){
 return [p.x+o*p.nx,p.h+h,p.z+o*p.nz];
}
const materia=(s,b)=>b?2:s<69.4 || s>=125.9 && s<184.1 || s>=228.4?0:1;
function stendi(W){
 const {FO,FL,FN}=W, tele=[new Tele(),new Tele(),new Tele()];
 const guaina=Arte.catrame(true), acciaio=Arte.mandorlato();
 // Guaina chiara consumata lungo la traiettoria e scossaline di metallo sopra il vuoto.
 for(const t of [GIRO,B]){
  const b=t===B,v=b?TAGLIO:A;
  const intervalli=b?[[4.55,v.stacco],[v.arrivo,33.15]]:
   [[0,69.4],[69.4,PONTE.stacco],[PONTE.stacco,v.stacco],[v.arrivo,125.9],[125.9,184.1],[184.1,RITORNO.stacco],[RITORNO.stacco,228.4],[228.4,t.LUNG]];
  for(const [a,z] of intervalli) {
   const tipo=materia((a+z)/2,b), tela=tele[tipo],n=Math.ceil((z-a)/.32);
   let p=coupe(t,a);
   if(!b && (a===PONTE.stacco||a===RITORNO.stacco)) p.h=impalcato(a);
   for(let j=1;j<=n;j++){
    const q=coupe(t,j===n?z:lerp(a,z,j/n));
    const su=b ? .037:.018;
    tela.faccia(bord(p,-p.w,su),bord(p,p.w,su),bord(q,q.w,su),bord(q,-q.w,su),
     0,p.s/(tipo?3.5:6),1,q.s/(tipo?3.5:6));
    if(tipo) for(const d of [-1,1]){
     const u=d===1?p:q, l=d===1?q:p;
     FO.quad(bord(u,d*u.w,-.38),bord(l,d*l.w,-.38),bord(l,d*l.w,su),bord(u,d*u.w,su),col(blu),col(b?'#b9682d':petrolio));
    }
    p=q;
   }
   if(tipo) for(const [s,d] of [[a,1],[z,-1]]){
    const p=coupe(t,s),w=d*p.w;
    if(!b && (s===PONTE.stacco || s===RITORNO.stacco)){
     const h=impalcato(s);
     if(d>0)p.h=h;
     else {
      const m=mat(p.x,h,p.z,-p.a);
      box(FO,m,.14,p.h-h,2*p.w,blu);
      box(FL,locale(m,0,p.h-h-.15,0),.17,.142,2*p.w,giallo);
      for(const d of [-1,1])box(FL,locale(m,0,.03,d*(p.w-.17)),.16,p.h-h-.05,.14,rame);
     }
    }
    FL.quad(bord(p,w,-.37),bord(p,-w,-.37),bord(p,-w,.018),bord(p,w,.018),col(gomma),col(inox));
    if(s===v.stacco||s===v.arrivo){
     const m=mat(p.x,p.h-.22,p.z,-p.a);
     box(FN,m,.075,.19,p.w*2,col(s===v.arrivo?'#55ffe6':'#ff3e39',2.2));
    }
   }
  }
 }
 W.manto=tele[0].metti(W,std(guaina,{roughness:.88}));
 W.ponte=tele[1].metti(W,std(acciaio,{color:'#aadeef',roughness:.49,metalness:.18}));
 W.taglio=tele[2].metti(W,std(acciaio,{color:'#ffc155',roughness:.56,metalness:.12}));
 const p=P[0];
 lastra(W,mat(p.x,p.h+.033,p.z,-p.a,-PI/2),1.06,2*p.w-.06,std(Arte.arrivo()));
}

const COLORI=[rosso,menta,rame,giallo,'#338cff','#ff5243','#455977','#fb68ba','#f24228','#43556e',giallo];
const LAMPADE=['#ffaf62','#6cffff','#ffad58','#ffe08b','#72ebff','#ff9978','#b9ffec','#ff76d8','#ff8952','#ffda7c','#ffd464'];
function cordoli(W) {
 const {FO,FL,FC,FN}=W, aloni=new Tele();
 // La fascia di fermacavo ha sezioni e attacchi diversi su ogni tetto.
 for(const t of [GIRO,B]){
  const b=t===B,v=b?TAGLIO:A;
  const escluso=(p,d)=>{
   if(p.h==null)return true;
   if(b && (p.s<4.8 || p.s>32.8))return true;
   if(!b && (p.f<102||p.f>129))return false;
   const [x,,z]=bord(p,d*(p.w+.04));
   const altre=b?P:B.P;
   return altre.some(q=>Math.hypot(q.x-x,q.z-z)<q.w+.15);
  };
  for(const d of [-1,1]){
   const n=Math.ceil(t.LUNG/.49);
   let ant=null,ultimo=null,j=0;
   for(let i=0;i<=n;i++){
    const p=coupe(t,i*t.LUNG/n);
    if(escluso(p,d)){ant=null;continue;}
    const settore=b?10:Math.min(9,Math.floor(p.f/18)),c=COLORI[settore];
    const off=d*(p.w+.066),[x,y,z]=bord(p,off,.02);
    const luce=col(LAMPADE[settore],1.45);
    if(ant && Math.abs(ant.h-p.h)<.62){
     const u=d===1?ant:p,q=d===1?p:ant;
     const a=d*u.w,b0=d*q.w;
     FO.quad(bord(u,a,-.08),bord(q,b0,-.08),bord(q,b0,.112),bord(u,a,.112),col(gomma),col(blu));
     const oa=d*ant.w, ob=d*p.w;
     FL.quad(bord(ant,oa+.08*d+.08,.116),bord(p,ob+.08*d+.08,.116),bord(p,ob+.08*d-.08,.116),bord(ant,oa+.08*d-.08,.116),col(c));
     const h=.125;
     FN.quad(bord(ant,oa+d*.08+.041,h),bord(p,ob+d*.08+.041,h),bord(p,ob+d*.08-.041,h),bord(ant,oa+d*.08-.041,h),luce);
     const r=b ? .061 : .043;
     aloni.faccia(bord(ant,oa+.55,r),bord(p,ob+.55,r),bord(p,ob-.55,r),bord(ant,oa-.55,r));
    }
    ant=p;
    if(ultimo && Math.hypot(x-ultimo[0],z-ultimo[1])<.76)continue;
    if(Math.abs(p.k*p.w)>.82 && p.k*d>0)continue;
    ultimo=[x,z];j++;
    const m=mat(x,y,z,-p.a,0,Math.atan2((quota(p.s+.13,b)??p.h)-(quota(p.s-.13,b)??p.h),.26));
    const k=j%4===0?panna:c;
    if([2,5,6,7,10].includes(settore)){
     const r=settore===5 ? .155 : .139;
     cil(FO,m,r+.035,.10,blu,8);
     cil(FL,locale(m,0,.1,0),r,.125,k,settore===10?6:8,settore===7 ? r*.63 : r);
     cil(settore===10?FC:FN,locale(m,0,.225,0),r*.62,.034,settore===10?inox:luce,6);
    }else{
     const w=settore===3||settore===8 ? .46 : .32;
     box(FO,m,w+.04,.105,.32,gomma);
     box(FL,locale(m,0,.103,0),w,.11,.286,k);
     if(settore===3||settore===8){
      for(const s of [-1,1])cil(FC,locale(m,s*.15,.213,0),.052,.035,inox,6);
     } else box(FN,locale(m,0,.214,0),w*.48,.014,.15,luce);
    }
   }
  }
 }
 W.riflesso=W.alone('#70e6f4',.1);
 aloni.metti(W,W.riflesso,{ombra:false,riceve:false});
}
// Il cartello è inclinato verso la camera. La luna fa parte dell'insegna.
function hotel(W){
 const {FO,FL,FC,FN}=W, x=-19.55,z=17.75,y=2.1;
 appoggio(W,x,y,z,8,2.1);
 for(const d of [-1,1]){
  const X=x+d*4.25;
  box(FO,mat(X,y,z),1.25,.25,1.3,blu);
  box(FL,mat(X,y+.22,z),.34,2,.34,rosso);
  asta(FC,[X,y+.22,z-1.42],[X,y+2,z],.085,inox);
 }
 const m=mat(x,y+2.2,z,0,-.51);
 box(FO,locale(m,0,-1.47,0),11.19,2.94,.39,blu);
 box(FL,locale(m,0,-1.398,.16),11.04,2.796,.19,rame);
 W.hotel=lastra(W,locale(m,0,0,.268),10.85,2.69,new T.MeshBasicMaterial({map:Arte.insegna()}));
 for(const s of [-1,1])box(FN,locale(m,0,s*1.436,.18),11.05,.049,.07,col('#ff6453',2));
 W.semafori=[];
 const p=punto(0);
 for(const d of [-1,1]){
  const a=inSezione(p,d*(p.w+.51)),m=mat(a.x,2.1,a.z);
  cil(FO,m,.4,.15,blu);cil(FL,locale(m,0,.15,0),.28,.46,rosso);
  cil(FL,locale(m,0,.38,0),.29,.11,panna);
  cil(FN,locale(m,0,.61,0),.22,.13,col('#ffe47a',1.8));
  if(d<0){
   cil(FO,m,.09,1.9,blu);
   box(FO,locale(m,0,1.62,0),2.09,.75,.35,gomma);
   for(let i=0;i<3;i++){
    const lm=locale(m,(i-1)*.64,2.07,.2,0,1.02);
    cil(FC,lm,.301,.073,inox,14);
    const l=W.metti(new T.SphereGeometry(.246,14,9),new T.MeshBasicMaterial({color:'#3e1424'}),{ombra:false});
    l.applyMatrix4(locale(lm,0,.08,0));W.semafori.push(l);
   }
  }
 }
}
function vetri(W){
 const {FO,FL,FC}=W;
 const vetro=std(Arte.pannello(false),{roughness:.17,metalness:.18,emissive:'#006176',emissiveIntensity:.3});
 const silicio=std(Arte.pannello(true),{roughness:.21,metalness:.21,emissive:'#162853',emissiveIntensity:.24});
 function telaio(x,z,a,w,d,h,sol=false,basso=false) {
  const rad=sol ? .41 : basso ? .09 : .21, m=mat(x,h,z,a);
  const altezza=d*.5*Math.sin(rad)+.35;
  appoggio(W,x,h,z,w*.92,d*1.06);
  box(FO,m,w+.2,.22,d+.22,blu);
  if(!sol)box(FL,locale(m,0,.2,0),w,.19,d,'#576980');
  for(const e of [-1,1])for(const s of [-1,1]){
   box(FC,locale(m,(w/2-.16)*s,.2,(d/2-.16)*e),.14,altezza-.2-e*d*.4*Math.sin(rad),.12,inox);
  }
  const b=locale(m,0,altezza,0,0,-rad);
  box(FL,b,w,.13,d,sol?petrolio:inox);
  lastra(W,locale(b,0,.141,0,0,-PI/2),w-.18,d-.16,sol?silicio:vetro);
  for(const s of [-1,1]){
   box(FC,locale(b,0,.125,s*(d-.09)/2),w,.075,.094,inox);
   box(FC,locale(b,s*(w-.09)/2,.125,0),.094,.075,d,inox);
  }
  if(!sol)for(const e of [-1,0,1])box(FL,locale(b,w*.244*e,.14,0),.078,.065,d-.07,panna);
 }
 for(const [x,z,a,w,d] of [[-5.8,18.75,.15,5.25,2.68],[9.1,19.02,.16,5.28,2.7],
  [1.35,27.4,-.23,4.35,2.04],[14.12,26.98,.16,4.17,1.95]])telaio(x,z,a,w,d,2.1,false,z>23);
 for(const [x,z,a,w] of [[27.7,-8.95,1.78,5.46],[30.36,-4.5,1.79,4.4],[37.99,-17.86,1.99,6.2],
   [40.7,-12.1,1.95,4.31],[32.5,-21.7,.32,5.35]])telaio(x,z,a,w,2.75,3.6,true);
}
// Gruppi di ventilazione, pale vere sotto griglie concentriche.
function clima(W) {
 const {FO,FL,FC,FN}=W;
 const elica=new Fab();
 for(let i=0;i<6;i++) {
  const m=mat(0,0,0,i*PI/3,.1);
  elica.da(locale(m,.49,0,-.15,.42),new T.SphereGeometry(1,9,5).scale(.465,.044,.214),col('#559fbd'),{ao:.49});
 }
 const rotore=elica.geo();W.rotori=[];
 function macchina(x,z,a,w,y,b=false) {
  const f=w/6, m=mat(x,y,z,a,0,0,f);
  if(!b)appoggio(W,x,y,z,5*f,3.5*f);
  for(const d of [-1,1])box(FO,locale(m,2.2*d,0,0),.53,.28,3.52,gomma);
  box(FO,locale(m,0,.21,0),6.12,.21,3.45,blu);
  box(FL,locale(m,0,.42,0),5.95,1.64,3.32,'#b3c6d4');
  box(FO,locale(m,0,2.06,0),6.05,.16,3.45,'#e1e6e2');
  box(FO,locale(m,0,.53,1.675),5.68,1.29,.033,gomma);
  for(let i=0;i<7;i++)box(FL,locale(m,0,.62+i*.177,1.715,0,.29),5.64,.073,.12,'#7193a6');
  for(const s of [-1,1]){
   const q=locale(m,s*1.48,2.215,0);
   cil(FO,q,1.338,.12,petrolio,30);cil(FO,locale(q,0,.12,0),1.237,.042,gomma,30);
   const rotor=W.metti(rotore,W.mat.lucido,{ombra:false});
   rotor.applyMatrix4(locale(q,0,.277,0,0,0,0,1.12));W.rotori.push(rotor);
   cil(FC,locale(q,0,.165,0),.252,.29,inox,16);
   cil(FL,locale(q,0,.454,0),.173,.05,b?giallo:rame,12);
   for(let i=0;i<4;i++) FC.da(locale(q,0,.398,0),new T.TorusGeometry(.48+i*.248,.025,4,24).rotateX(PI/2),col(inox));
   for(let i=0;i<4;i++)box(FO,locale(q,0,.383,0,i*PI/4),2.51,.055,.05,'#b1d6df');
   box(FL,locale(m,2.85*s,.48,1.75),.18,1.47,.1,petrolio);
   box(FN,locale(m,2.38*s,1.93,1.695),.44,.082,.08,col(menta,1.9));
  }
  for(const s of [-1,1])box(FO,locale(m,0,.45,1.77*s),.125,1.46,.08,'#d7e6ea');
  return m;
 }
 const gruppo=baseClima();
 function baseClima(){
  macchina(19.68,14.45,.115,6.24,2.1);
  return macchina(27.5,14.72,-.06,6.08,2.1);
 }
 macchina(.26,.85,.02,4.75,.84,true);
 macchina(-6.48,.84,.05,4.4,1.04,true);
 // Calzino perso sopra il compressore. Il perno è il bordo della griglia.
 const calza=new Fab();
 for(let i=0;i<6;i++)box(calza,mat(0,-.055,i*.196),.42,.09,.207,i%2?rosso:panna);
 box(calza,mat(.18,-.055,1.13),.79,.09,.34,rosso);
 calza.da(mat(.535,0,1.13),new T.SphereGeometry(1,10,6).scale(.18,.062,.17),col(panna));
 W.calza=W.metti(calza.geo(),W.mat.opaco);W.calza.applyMatrix4(locale(gruppo,-.54,2.19,1.77));
 const folate=new Fab();
 for(let i=0;i<11;i++) {
  const x=(i%6-2.5)*.64,y=.27+(i%3)*.125;
  cavo(folate,[[x,y,.04],[x-.15,y+.17,.52],[x+.11,y,.97],[x+.07,y+.03,1.51]],.017,panna,8,4);
 }
 W.aria=W.metti(folate.geo(),new T.MeshBasicMaterial({vertexColors:true,transparent:true,opacity:.62,depthWrite:false}),{ombra:false});
 W.aria.position.set(26.65,2.1,16.53);
}
function officina(W){
 const {FO,FL,FC,FN}=W;
 // Sfiati a fungo su zoccoli di guaina.
 const sfiato=(x,z,r,h,altezza)=>{
  const m=mat(x,h,z);
  if(altezza>1) {
   appoggio(W,x,h,z,2.1*r,2.1*r);
   box(FO,m,2.13*r,.14,2.13*r,blu);
   box(FL,locale(m,0,.14,0),1.96*r,.08,1.96*r,inox);
  }
  cil(FO,m,r*.85,.29,blu,16);cil(FL,locale(m,0,.24,0),r*.63,altezza-.16,'#849bb7',18);
  const a=locale(m,0,altezza,0);
  cil(FO,a,r*.79,.35,gomma,20);
  for(let i=0;i<8;i++)box(FL,locale(a,0,0,0,i*PI/8),1.58*r,.33,.06,inox);
  FL.tornio(a,[[.75*r,.31],[r,.36],[r,.45],[.8*r,.58],[.45*r,.67],[0,.7]],20,col('#cedee5'),{ao:.69});
  cil(FL,locale(a,0,.692,0),r*.2,.04,rame,8);
 };
 for(const o of OSTACOLI)sfiato(o.x,o.z,o.r,o.h,.29);
 for(const [x,z,r,h] of [[5.56,-10.28,1.12,1.49],[.67,-14.5,1.22,1.72],
  [-5.62,-7.41,1.16,1.38],[-3.4,-5.27,.82,.9],[-11.12,-14.63,1.1,1.56],
  [-14.75,-10.21,.77,1.1],[12.85,-19.67,1.34,1.72],[-9.3,-22,1.01,1.4]])sfiato(x,z,r,3.3,h);
 // Tre montanti e una parabola. Tutto a nord del rientro.
 const X=-18.05,Z=-18.32;
 appoggio(W,X,3.3,Z,2.64,2.07);
 box(FO,mat(X,3.3,Z),2.15,.22,2.08,blu);
 function vertice(j,k){
  const r=1-j*.103,ang=k*giro/3;
  return [X+Math.cos(ang)*r,3.5+j*1.14,Z+Math.sin(ang)*r];
 }
 for(let i=0;i<7;i++)for(let k=0;k<3;k++){
  const a=vertice(i,k),b=vertice(i+1,k);
  asta(FL,a,b,.083,i%2?panna:rosso);asta(FO,a,vertice(i,k+1),.049,rosso);
  asta(FL,a,vertice(i+1,k+1),.05,i%2?rosso:panna);
 }
 cil(FC,mat(X,11.27,Z),.048,1.27,inox,7);
 cil(FN,mat(X,12.53,Z),.116,.24,col(rosso,3.2),10);
 W.fanale=lastra(W,mat(X,12.68,Z,0,-.8),1.7,1.7,W.alone('#ff3844',.63,W.sfTondo));
 const par=mat(-14.18,3.3,-19.65,-.65);
 appoggio(W,-14.18,3.3,-19.65,3.8,3.7);
 box(FO,par,3.47,.34,3.47,blu);
 cil(FL,locale(par,0,.33,0),1.33,.36,'#748ca5',22);
 cil(FO,locale(par,0,.68,0),.35,1.41,blu);
 const piatto=locale(par,0,1.8,0,0,.67);
 FL.tornio(piatto,[[0,0],[.65,.08],[1.33,.36],[1.98,.93],[2.09,1.08],[2.04,1.15],
  [1.91,1.07],[1.29,.55],[.62,.26],[0,.19]],36,col('#eaf3f7'),{ao:.65});
 cil(FC,piatto,.093,1.83,inox,12);cil(FL,locale(piatto,0,1.73,0),.23,.54,rosso,12);
 for(let i=0;i<3;i++){
  const m=locale(piatto,0,0,0,i*giro/3);
  asta(FC,FC.v3(m,[0,1.82,0]),FC.v3(m,[1.95,1.07,0]),.038,inox);
 }
 // Scale in acciaio rosso su due rampe alternate e parapetto a giorno.
 const scala=mat(-29.92,3.3,-9.6,.21);
 appoggio(W,-29.92,3.3,-9.6,6.6,4.7);
 box(FO,scala,6.94,.18,4.16,blu);
 for(const d of [-1,1]) for(const u of [-1,1])box(FL,locale(scala,3.16*d,0,u*1.76),.2,4.23,.21,rosso);
 for(let i=0;i<2;i++){
  const l=locale(scala,0,.19+i*1.96,0,i*PI);
  box(FL,locale(l,2.95,1.83,0),1.22,.135,3.65,rosso);
  for(let j=0;j<12;j++)box(FL,locale(l,-2.32+.412*j,.165*j,-.89),.408,.135,1.65,j%2?'#ce3836':'#f75330');
  for(const s of [-1,1]){
   const z=-.89+.83*s;
   for(const h of [-.04,.89])box(FL,locale(l,0,.97+h,z,0,0,.38),5.41,.138,.119,rosso);
   for(let j=-2;j<3;j++)box(FL,locale(l,j,.96+j*.4,z),.075,1.02,.08,rosso);
  }
 }
 // Avvolgicavo e argano sul ponte.
 function bobina(x,z,y,k) {
  const m=mat(x,y,z,-.11,0,0,k);
  appoggio(W,x,y,z,3.58*k,2.65*k);
  box(FO,m,3.59,.23,2.6,blu);
  for(const d of [-1,1]){
   FL.prisma(locale(m,d*1.38,0,0,PI/2),[[-1.16,.22],[1.16,.22],[.42,1.85],[-.42,1.85]],.22,col(giallo));
   cil(FL,locale(m,1.1*d,1.56,0,0,0,-PI/2*d),1.29,.16,giallo,22);
   cil(FC,locale(m,1.38*d,1.56,0,0,0,-PI/2*d),.34,.33,inox,12);
  }
  for(let i=-5;i<=5;i++)cil(FL,locale(m,i*.197-.091,1.56,0,0,0,-PI/2),1.08,.188,i%3?gomma:'#56465a',24);
  box(FN,locale(m,0,.29,1.16),2.67,.1,.09,col('#ffd650',1.8));
 }
 bobina(-28.88,13.46,2.1,1);
 bobina(40.37,-3.92,3.6,1.17);
 // Tubazioni, curve e raccordi in rame.
 const tubi=[
  [2.1,[[-29,13],[-29,11.68],[-28.46,11.27],[-23,11.27],[-17.5,11.27],[-17,11.85],[-17,17.4]]],
  [2.1,[[8.2,13.15],[12.15,13.15],[12.7,13.57],[12.7,15.3],[13.2,15.8],[17,15.8]]],
  [2.1,[[20.05,13.52],[20,11.45],[20.6,10.94],[26.5,10.94],[27.02,11.46],[27.02,13.71]]],
  [3.3,[[-29.65,-8.35],[-29.65,-4.58],[-29.18,-4.1],[-24,-4.1],[-23.57,-3.71],[-23.57,-1.58]]],
  [3.3,[[.1,-15],[3.75,-15.08],[4.12,-14.49],[4.12,-12.58],[4.41,-12.17],[8.49,-12.17]]],
  [3.3,[[-20,-24.4],[-11,-24.39],[-10.5,-23.83],[-10.5,-21.69]]],
  [3.6,[[27,-14],[26,-13],[26,-4.63],[26.46,-3.8],[28.84,-3.8]]]
 ];
 for(const [y,pts] of tubi)for(const d of [-1,1]){
  const p=pts.map(([x,z])=>[x+.2*d,y+.21,z-.2*d]);
  cavo(d===1?FL:FC,p,.13,d===1?rame:inox,38,7);
  for(let i=1;i<p.length;i++){
   const a=p[i-1],b=p[i],l=Math.hypot(b[0]-a[0],b[2]-a[2]);
   for(let t=1;t<l-.3;t+=2.2){
    const x=lerp(a[0],b[0],t/l),z=lerp(a[2],b[2],t/l);
    box(FO,mat(x,y,z,-Math.atan2(b[2]-a[2],b[0]-a[0])),.17,.37,.31,blu);
   }
  }
 }
}

function accessi(W) {
 const {FO,FL,FC,FN}=W;
 // Tralicci a sbalzo per la corsia B e sostegni delle due passerelle sul viale.
 for(const [t,inizio,fine] of [[B,8,TAGLIO.stacco-.05],[B,TAGLIO.arrivo+.08,30],[GIRO,71,87],[GIRO,208,225],[GIRO,107,A.stacco-.06],[GIRO,A.arrivo+.06,119]]){
  for(const s of [-1,1]){
   const n=Math.ceil((fine-inizio)/1.44);
   const vert=(i,y)=>{const p=coupe(t,lerp(inizio,fine,i/n));if(t===GIRO && (inizio===71 || inizio===208))p.h=impalcato(p.s);return bord(p,s*(p.w-.26),y);};
   for(let i=0;i<n;i++){
    asta(FL,vert(i,-1),vert(i+1,-1),.116,t===B?rame:petrolio,6);
    asta(FL,vert(i,-1),vert(i+1,-.28),.082,t===B?giallo:inox,6);
    asta(FO,vert(i,-1),vert(i,-.23),.078,blu,6);
   }
  }
 }
 // Fari sui due lati del punto d'arrivo di A.
 W.fari=[];
 for(const d of [-1,1]){
  const p=coupe(GIRO,A.arrivo+.87), a=inSezione(p,d*(p.w+.24)), m=mat(a.x,p.h,a.z,-p.a);
  box(FL,locale(m,0,-.28,0),1.01,.31,.76,petrolio);
  cil(FO,m,.25,.49,blu,12);
  for(const s of [-1,1]){
   const l=locale(m,s*.245,.56,0,0,.37);
   cil(FC,l,.237,.16,inox,14);
   const f=W.metti(new T.SphereGeometry(.198,12,8),new T.MeshBasicMaterial({color:'#3e4239'}),{ombra:false});
   f.applyMatrix4(locale(l,0,.18,0));
   const bagliore=lastra(W,locale(l,0,.43,0,0,-1),1.94,1.94,W.alone('#ffb338',.52,W.sfTondo));
   W.fari.push({f,bagliore});
  }
 }
 // La lamiera pivota attorno alla cerniera a sud del bivio, sul lato esterno.
 const p=coupe(B,8.48),h=mat(p.x,p.h+.048,p.z,-p.a);
 const anta=new Fab(), l=1.94;
 box(anta,mat(-l/2,0,0),l,.09,2.77,giallo);
 for(let i=0;i<9;i++)box(anta,mat(-l/2,.095,i*.296-1.185),l,.03,.051,'#bf7822');
 box(anta,mat(-l,0,0),.09,.14,2.78,gomma);
 for(let i=0;i<6;i++)box(anta,mat(-l+.07,.142,-1.13+i*.45),.23,.03,.22,panna);
 // Il retro della lamiera è un segnale di chiusura. Si nasconde sotto l'impalcato.
 const stop=new Fab();
 const aStop=mat(-l/2,.131,0);
 box(stop,aStop,l,.05,2.77,gomma);
 for(const d of [-1,1]){
  box(stop,locale(aStop,d*.82,.056,0),.095,.035,2.66,col('#ff3128',1.8));
  box(stop,locale(aStop,0,.056,0,d*.74),.19,.035,1.58,col('#ff403c',2.45));
  for(let i=0;i<5;i++)box(stop,locale(aStop,i*.318-.64,.056,d*1.14,.36),.155,.023,.34,giallo);
 }
 W.anta=W.metti(anta.geo(),W.mat.lucido);
 W.anta.rotation.order='YXZ'; W.anta.applyMatrix4(h);
 const pericolo=new T.Mesh(stop.geo(),W.mat.luce); W.anta.add(pericolo);
 W.pericolo=pericolo;
 for(const d of [-1,1]){
  const r=locale(h,0,0,d*1.52);
  box(FO,locale(r,0,-.3,0),.65,.53,.42,blu);
  cil(FC,locale(r,0,.16,-.28,0,PI/2),.097,.56,inox);
 }
 const segnale=new Fab();
 for(const d of [-1,1])for(let i=0;i<3;i++){
  const m=locale(h,-i*.58,.02,d*1.54);
  cil(FO,m,.14,.21,blu,8);
  cil(segnale,locale(m,0,.21,0),.12,.13,panna,10);
 }
 W.viaB=W.metti(segnale.geo(),new T.MeshBasicMaterial({color:rosso}),{ombra:false});
 // Due mensole reggono i compressori a sbalzo.
 for(const x of [.26,-6.48])for(const d of [-1,1]){
  const X=x+d*1.73;
  asta(FL,[X,-.72,-.6],[X,.78,1.98],.124,rame);
  box(FO,mat(X,.72,.72),.28,x<0 ? .32 : .12,2.74,blu);
 }
}

export function costruisci(W) {
 W.appoggi=new Tele();
 W.mat.cromo.envMapIntensity=1.13;W.mat.cromo.roughness=.25;
 citta(W);stendi(W);cordoli(W);hotel(W);vetri(W);clima(W);officina(W);accessi(W);dettagli(W);segnaliSalto(W);manutenzione(W);
 W.appoggi.metti(W,new T.MeshBasicMaterial({map:W.sfTondo,color:'#090a1b',transparent:true,opacity:.8,depthWrite:false}),{ombra:false,riceve:false});
 const vite=new Fab();
 cil(vite,mat(0,-.123,0),.24,.21,panna,6);
 cil(vite,mat(0,.084,0),.142,.015,blu,9);
 cil(vite,mat(0,.096,0),.092,.014,inox,8);
 W.viti=new T.InstancedMesh(vite.geo(),W.mat.lucido,17);
 W.viti.castShadow=W.viti.receiveShadow=true;W.viti.frustumCulled=false;W.S.add(W.viti);
}

// Serbatoi sui tetti vicini, sportelli di servizio e bocche di ripresa.
// Gli oggetti sul lato sud restano a filo del tetto.
function dettagli(W){
 const {FO,FL,FC,FN}=W;
 function cisterna(x,z,h,k) {
  const m=mat(x,h,z,0,0,0,k);
  for(const s of [-1,1])for(const d of [-1,1]){
   const X=s*1.52,Z=d*1.52;
   box(FO,locale(m,X,0,Z),.21,2.1,.21,blu);
   asta(FO,FO.v3(m,[X,.1,Z]),FO.v3(m,[-X,2,Z]),.071,blu);
  }
  cil(FO,locale(m,0,1.97,0),2.6,.24,blu,20);
  cil(FO,locale(m,0,2.21,0),2.21,4.43,'#9b4534',24);
  for(let j=0;j<24;j++){
   const a=j*giro/24;
   box(FO,locale(locale(m,0,2.26,0,a),0,0,2.2),.542,4.34,.105,['#c07140','#c97c46','#de8b45','#b55e3c'][j%4]);
  }
  for(const y of [2.4,3.54,5.21,6.42])cil(FL,locale(m,0,y,0),2.286,.142,blu,24);
  cil(FL,locale(m,0,6.57,0),2.52,1.53,'#177c85',24,.15);
  cil(FC,locale(m,0,8.07,0),.24,.21,inox,10);
  cil(FN,locale(m,0,8.27,0),.098,.16,col('#ff2533',2.94),8);
  for(const s of [-1,1])box(FL,locale(m,.9*s,2.09,2.36),.065,4.79,.075,blu);
  for(let i=0;i<9;i++)box(FL,locale(m,0,2.38+i*.52,2.36),1.86,.058,.068,blu);
 }
 cisterna(-39.6,-21.89,3.3,.92);
 cisterna(41.04,-21.81,3.6,.76);
 cisterna(6.25,-22.3,3.3,1);
 for(const [x,z,h,a,w] of [
  [-34,25.9,2.1,0,3.54],[-21.08,13.16,2.1,0,3.4],[-12.25,28.5,2.1,0,3.94],
  [5,13.07,2.1,0,3.89],[28.7,25.3,2.1,-.12,5.17],[39.34,21.04,2.1,0,3.11],
  [38.12,-8.12,3.6,1.22,2.16],[-24.14,-5.51,3.3,.27,3.05],
  [-2.7,-23.69,3.3,.08,4.32],[17.05,-4.42,3.3,-.25,3.11],[-41.14,-13.21,3.3,1.29,3.75]
 ]){
  const m=mat(x,h,z,a,0,0,w/4);
  appoggio(W,x,h,z,w*.82,w*.53);
  box(FO,m,4,.14,2.14,'#8198ae');
  box(FO,locale(m,0,.138,0),3.76,.04,1.94,gomma);
  for(let j=0;j<9;j++)box(FL,locale(m,0,.22,-.8+j*.2,0,.47),3.69,.06,.153,'#657c90');
  for(const s of [-1,1]){
   box(FO,locale(m,s*.85,.18,0),.065,.104,1.94,blu);
   for(const d of [-1,1])cil(FC,locale(m,s*1.928,.14,d*.99),.048,.043,inox,6);
  }
 }
 // Quadro elettrico e due prese per il cavo di alimentazione.
 function quadro(x,y,z,a,k){
  const m=mat(x,y,z,a,0,0,k);
  appoggio(W,x,y,z,2.64*k,1.83*k);
  box(FO,m,3.09,.21,1.33,blu);box(FL,locale(m,0,.19,0),2.97,1.83,1.21,'#83a0af');
  box(FO,locale(m,0,2.01,0),3.12,.13,1.37,inox);
  for(const s of [-1,1]){
   const d=locale(m,s*.71,.33,.62);
   box(FO,d,1.35,1.56,.055,blu);
   box(FL,locale(d,0,.043,.05),1.29,1.46,.067,'#b3c5cd');
   for(let j=0;j<3;j++)box(FO,locale(d,0,.18+j*.109,.12),.9,.042,.067,blu);
   box(FO,locale(d,-s*.39,.69,.15),.066,.42,.13,petrolio);
   box(FN,locale(d,0,1.21,.13),.44,.102,.04,col(s<0?menta:rame,1.72));
  }
 }
 quadro(-1.68,2.1,14.48,.06,1.01);quadro(12.95,2.1,12.69,-.38,.86);
 quadro(-32.68,3.3,-3.3,.05,.85);quadro(-5.3,3.3,-18.48,-.1,.97);
 quadro(15.7,3.3,-22.02,.16,1.11);
 // Raccordi esterni e cavi a bobina, con uno spinotto in gomma.
 const spezzoni=[
  [2.1,[[-1.67,14],[-4.34,14.72],[-9.37,14.2],[-12.08,15.46],[-11.47,17.42],[-14.99,17.68]]],
  [2.1,[[8.22,13.24],[6.88,14.44],[3.46,15.3],[2.12,14],[-1.05,14.2]]],
  [3.3,[[-14.14,-19.32],[-12.57,-20.56],[-7.42,-20.12],[-5.34,-18.71]]],
  [3.3,[[-33.11,-3.4],[-30.39,-3.06],[-28.4,-5.26],[-27.29,-7.78]]],
  [3.6,[[40.54,-3.46],[39.39,-5.96],[39.27,-8.7],[42.05,-10.65],[41.81,-12.16]]]
 ];
 for(const [y,pts] of spezzoni)for(const d of [-1,1]){
  const p=pts.map(([x,z])=>[x,y+.115,z+d*.124]);
  cavo(FL,p,.093,d>0?gomma:rame,26,6);
  for(const i of [0,p.length-1]){
   const [x,h,z]=p[i];
   cil(FO,mat(x,h-.111,z),.139,.22,blu,8);
  }
 }
 // Due archi di luce, senza illuminatori dinamici aggiuntivi.
 const aura=new Tele();
 for(const [x,y,z,w,d] of [[-19.51,2.112,18.95,8.43,3.12],[19.65,2.114,16.3,4.27,1.67],[27.5,2.114,16.62,4.11,1.6]]){
  aura.faccia([x-w,y,z+d],[x+w,y,z+d],[x+w,y,z-d],[x-w,y,z-d]);
 }
 W.luceHotel=W.alone('#ff6125',.21,W.sfTondo);
 aura.metti(W,W.luceHotel,{ombra:false,riceve:false});
}

// La luce viaggia lungo il bordo delle lamiere. Il corridoio di guida rimane libero.
function segnaliSalto(W){
 const {FO,FL,FC,FN}=W;
 W.sequenze=[];W.maniche=[];
 const pezzi=new Fab();
 box(pezzi,mat(),.32,.084,.173,panna);
 const base=pezzi.geo();
 for(const r of RAMPE){
  const t=r===TAGLIO?B:GIRO,n=r.arrivo?8:5;
  for(let i=0;i<n;i++){
   const s=r.stacco-.13-(n-1-i)*.48,p=coupe(t,s);
   const p0=coupe(t,s-.085),p1=coupe(t,s+.085);
   const alpha=Math.atan2(p1.h-p0.h,.17);
   for(const d of [-1,1]){
    const a=mat(...bord(p,d*(p.w+.175),-.07),-p.a,0,alpha);
    box(FO,a,.49,.30,.362,blu);
    box(FL,locale(a,0,.29,0),.437,.072,.301,i%2?rame:giallo);
    const m=locale(a,0,.363,0);
    W.sequenze.push({m,i,n,r});
   }
  }
  const labbro=coupe(t,r.stacco);
  for(const d of [-1,1]){
   const m=mat(...bord(labbro,d*(labbro.w+.19),-.28),-labbro.a);
   box(FO,m,.34,.62,.48,blu);
   box(FN,locale(m,0,.33,0),.345,.115,.49,col('#ff6332',1.8));
   cil(FC,locale(m,0,.58,0),.135,.19,inox,10);
   cil(FN,locale(m,0,.77,0),.129,.135,col('#ffe55d',2.45),12);
  }
  if(!r.arrivo)continue;
  // Manica a vento sopra il lato nord, agganciata alla staffa e non alla macchina.
  const g=coupe(t,r.stacco-1.36),d=g.nz>0?-1:1;
  const m=mat(...bord(g,d*(g.w+.57),-.17));
  box(FO,locale(m,-.25*g.nx*d,0,-.25*g.nz*d,-g.a),.22,.19,.88,blu);
  cil(FL,m,.073,1.9,panna,10);
  cil(FL,locale(m,0,.63,0),.075,.52,rosso,9);
  cil(FN,locale(m,0,1.91,0),.092,.15,col('#ff502b',2),9);
  const a=new T.Group();a.position.setFromMatrixPosition(locale(m,0,1.63,0));W.S.add(a);
  const parti=[];
  for(let i=0;i<6;i++) {
   const f=new T.CylinderGeometry(.259-i*.025,.284-i*.025,.247,12,1,true).rotateZ(-PI/2).translate(.121,0,0);
   const band=new T.Mesh(f,new T.MeshStandardMaterial({color:i%2?panna:'#fa432d',roughness:.7,side:T.DoubleSide}));
   (i?parti[i-1]:a).add(band);band.position.x=i ? .24 : 0;parti.push(band);
  }
  W.maniche.push({a,parti});
 }
 const lampade=new T.InstancedMesh(base,W.mat.luce,W.sequenze.length);
 lampade.frustumCulled=false;
 W.sequenze.forEach((s,i)=>lampade.setMatrixAt(i,s.m));W.S.add(lampade);W.lampade=lampade;
}
function manutenzione(W) {
 const {FO,FL,FC}=W;
 // Un quadricottero basso, con carrello, occhio ottico, scocca e quattro eliche.
 const cabina=new Fab(),ala=new Fab(), gruppo=new T.Group();
 W.S.add(gruppo);
 cabina.da(null,new T.SphereGeometry(1,16,10).scale(.417,.21,.36).translate(0,.27,0),
  (x,y,z)=>y<.208?col(gomma):Math.abs(x)<.086?col('#ed5d18'):col('#ffcf15'),{ao:.69,su:1.04});
 cil(cabina,mat(0,.44,0),.136,.064,blu,12);
 cil(cabina,mat(0,.235,.293,0,PI/2),.156,.136,gomma,12);
 cil(cabina,mat(0,.235,.428,0,PI/2),.101,.027,'#2acde8',12);
 cil(cabina,mat(-.028,.268,.458,0,PI/2),.032,.008,panna,9);
 for(const d of [-1,1]){
  box(cabina,mat(d*.205,0,0),.061,.059,.57,gomma);
  asta(cabina,[d*.205,.027,0],[d*.167,.19,0],.045,inox);
 }
 const pale=[];
 box(ala,mat(0,0,0),.51,.026,.067,blu);
 for(const s of [-1,1])box(ala,mat(s*.215,.02,0),.085,.024,.072,panna);
 const geo=ala.geo();
 for(const d of [-1,1])for(const e of [-1,1]){
  const X=d*.448,Z=e*.406,m=mat(X,.304,Z);
  asta(cabina,[0,.212,0],[X,.307,Z],.081,gomma);
  cil(cabina,m,.115,.124,giallo,10);
  cabina.da(locale(m,0,.108,0),new T.TorusGeometry(.298,.029,5,21).rotateX(PI/2),col(gomma));
  const elica=new T.Mesh(geo,W.mat.opaco);elica.position.set(X,.448,Z);gruppo.add(elica);pale.push(elica);
 }
 const corpo=new T.Mesh(cabina.geo(),W.mat.lucido);corpo.castShadow=true;gruppo.add(corpo);
 const segnale=new T.Mesh(new T.SphereGeometry(.082,9,6),new T.MeshBasicMaterial({color:giallo}));
 segnale.position.y=.534;gruppo.add(segnale);
 const ombra=lastra(W,mat(0,2.139,0,0,-PI/2),1.85,1.48,new T.MeshBasicMaterial({
  transparent:true,map:W.sfTondo,color:'#131333',depthWrite:false,opacity:.79}));
 W.drone={gruppo,pale,segnale,ombra};
 // Le valvole hanno un indicatore sulla flangia, un pistone e un tamburo traforato.
 const stelo=new Fab();cil(stelo,mat(0,-.84,0),.281,.793,inox,16);
 cil(stelo,mat(0,-.411,0),.378,.338,blu,20);
 for(let i=0;i<12;i++){
  const m=mat(0,-.35,0,i*PI/6);
  box(stelo,locale(m,0,0,.361),.051,.25,.06,giallo);
 }
 cil(stelo,mat(0,-.104,0),.48,.126,'#f7502d',24,.45);
 cil(stelo,mat(0,.022,0),.319,.043,blu,18);
 cil(stelo,mat(0,.064,0),.188,.02,giallo,6);
 const tappo=stelo.geo();
 W.valvole=SFIATI.map(o=>{
  const m=mat(o.x,o.h+.022,o.z);
  cil(FO,m,.645,.043,gomma,24);cil(FC,locale(m,0,.043,0),.61,.031,inox,24);
  cil(FL,locale(m,0,.071,0),.486,.013,blu,24);
  const anello=W.metti(new T.TorusGeometry(.553,.054,6,24).rotateX(PI/2),new T.MeshBasicMaterial(),{ombra:false});
  anello.position.set(o.x,o.h+.105,o.z);
  const pistone=W.metti(tappo,W.mat.lucido);
  pistone.position.set(o.x,o.h+.081,o.z);return {pistone,anello};
 });
}
