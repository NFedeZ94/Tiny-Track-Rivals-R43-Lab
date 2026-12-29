// Legends 14 · Assi orizzontali R12 del kit. Origine locale in (55,38).
import { clamp, lerp, smooth, mod } from '../../motore/base.js';
import { campiona } from '../../motore/tracciato.js';

const ASSE = [
 [-29.0,22.0,2.2],[-28.11,22.73,2.18],[-27.17,23.31,2.17],[-26.18,23.75,2.15],[-25.15,24.08,2.13],[-24.07,24.29,2.12],
 [-22.96,24.41,2.1],[-21.82,24.44,2.08],[-20.64,24.41,2.07],[-19.44,24.31,2.05],[-18.21,24.17,2.03],[-16.97,24.0,2.02],
 [-15.7,23.81,2.0],[-14.43,23.62,1.98],[-13.15,23.43,1.97],[-11.86,23.26,1.95],[-10.57,23.12,1.93],[-9.28,23.03,1.92],
 [-8.0,23.0,1.9],[-6.7,22.97,1.89],[-5.36,22.81,1.89],[-3.98,22.54,1.88],[-2.57,22.23,1.88],[-1.14,22.05,1.87],
 [0.3,22.11,1.87],[1.76,22.48,1.86],[3.22,23.08,1.86],[4.7,23.75,1.85],[6.18,24.28,1.84],[7.66,24.52,1.84],
 [9.11,24.4,1.83],[10.53,23.99,1.83],[11.9,23.44,1.82],[13.23,22.91,1.82],[14.52,22.51,1.81],[15.78,22.23,1.81],
 [17.0,22.0,1.8],[18.19,21.7,1.77],[19.35,21.24,1.75],[20.48,20.62,1.73],[21.58,19.96,1.7],[22.69,19.42,1.68],
 [23.86,19.15,1.65],[25.12,19.22,1.62],[26.47,19.53,1.6],[27.86,19.89,1.57],[29.21,20.07,1.55],[30.43,19.89,1.52],
 [31.44,19.3,1.5],[32.23,18.39,1.48],[32.84,17.35,1.45],[33.37,16.35,1.43],[33.9,15.48,1.4],[34.46,14.73,1.38],
 [35.0,14.0,1.35],[35.46,13.21,1.38],[35.84,12.34,1.42],[36.15,11.41,1.45],[36.38,10.42,1.48],[36.55,9.38,1.52],
 [36.67,8.3,1.55],[36.72,7.18,1.58],[36.73,6.04,1.62],[36.69,4.88,1.65],[36.6,3.71,1.68],[36.49,2.53,1.72],
 [36.33,1.37,1.75],[36.15,0.22,1.78],[35.95,-0.9,1.82],[35.73,-2.0,1.85],[35.49,-3.05,1.88],[35.25,-4.05,1.92],
 [35.0,-5.0,1.95],[34.74,-5.95,1.94],[34.45,-6.94,1.93],[34.14,-7.97,1.93],[33.8,-9.02,1.92],[33.43,-10.09,1.91],
 [33.04,-11.15,1.9],[32.62,-12.19,1.89],[32.17,-13.21,1.88],[31.69,-14.19,1.88],[31.18,-15.11,1.87],[30.64,-15.97,1.86],
 [30.07,-16.74,1.85],[29.48,-17.42,1.84],[28.84,-18.0,1.83],[28.18,-18.46,1.82],[27.49,-18.79,1.82],[26.76,-18.97,1.79],
 [26.0,-19.0,1.79],[25.2,-18.83,1.79],[24.35,-18.45,1.79],[23.46,-17.88,1.79],[22.53,-17.15,1.79],[21.56,-16.28,1.79],
 [20.56,-15.3,1.79],[19.52,-14.22,1.79],[18.46,-13.07,1.79],[17.38,-11.88,1.79],[16.27,-10.66,1.79],[15.14,-9.45,1.79],
 [14.0,-8.26,1.79],[12.85,-7.12,1.78],[11.68,-6.06,1.78],[10.51,-5.09,1.78],[9.34,-4.24,1.78],[8.17,-3.54,1.78],
 [7.0,-3.3,1.77],[5.8,-3.74,1.78],[4.55,-4.7,1.79],[3.25,-6.05,1.8],[1.91,-7.63,1.8],[0.54,-9.26,1.81],
 [-0.85,-10.76,1.82],[-2.25,-11.95,1.82],[-3.66,-12.71,1.83],[-5.06,-12.96,1.84],[-6.45,-12.67,1.84],[-7.81,-11.87,1.85],
 [-9.15,-10.65,1.86],[-10.44,-9.13,1.87],[-11.69,-7.49,1.87],[-12.87,-5.91,1.88],[-13.99,-4.58,1.89],[-15.04,-3.67,1.89],
 [-16.0,-3.3,1.9],[-16.87,-3.64,1.9],[-17.67,-4.47,1.9],[-18.38,-5.47,1.9],[-19.04,-6.62,1.9],[-19.64,-7.88,1.9],
 [-20.19,-9.22,1.9],[-20.69,-10.63,1.9],[-21.17,-12.06,1.9],[-21.62,-13.5,1.9],[-22.06,-14.91,1.9],[-22.49,-16.27,1.9],
 [-22.93,-17.56,1.9],[-23.38,-18.62,1.9],[-23.87,-19.53,1.9],[-24.38,-20.28,1.9],[-24.93,-20.86,1.9],[-25.51,-21.26,1.9],
 [-26.14,-21.48,1.9],[-26.82,-21.53,1.92],[-27.54,-21.42,1.93],[-28.31,-21.15,1.95],[-29.12,-20.75,1.97],[-29.97,-20.22,1.98],
 [-30.86,-19.59,2.0],[-31.83,-18.8,2.02],[-32.83,-17.95,2.03],[-33.83,-17.01,2.05],[-34.79,-15.98,2.07],[-35.68,-14.85,2.08],
 [-36.46,-13.64,2.1],[-37.13,-12.38,2.12],[-37.7,-11.08,2.13],[-38.18,-9.78,2.15],[-38.56,-8.5,2.17],[-38.84,-7.24,2.18],
 [-39.0,-6.0,2.2],[-39.03,-4.7,2.2],[-38.96,-3.27,2.2],[-38.79,-1.72,2.2],[-38.53,-0.07,2.2],[-38.2,1.66,2.2],
 [-37.78,3.44,2.2],[-37.29,5.27,2.2],[-36.74,7.1,2.2],[-36.12,8.94,2.2],[-35.46,10.75,2.2],[-34.75,12.52,2.2],
 [-34.0,14.22,2.2],[-33.22,15.84,2.2],[-32.4,17.36,2.2],[-31.57,18.76,2.2],[-30.72,20.01,2.2],[-29.86,21.1,2.2],
];
// R12, linea secondaria a sbalzo. Larghezza utile 2,85.
const SBALZO = [
 [11.6831,-6.0562,1.425],[9.58,-4.32,1.425],[7.37,-2.7,1.425],
 [4.83,-0.11,1.425],[2.5058,1.4241,1.425],[1.1528,2.4671,1.425],
 [-0.3021,3.26,1.425],[-1.8354,3.7322,1.425],[-3.4138,3.8444,1.425],
 [-4.9975,3.5926,1.425],[-6.5451,3.008,1.425],[-8.0185,2.1553,1.425],
 [-9.52,1.27,1.425],[-11.36,0.63,1.425],[-13.2,-0.2,1.425],
 [-14.83,-1.35,1.425],[-16.21,-2.92,1.425],[-16.8733,-3.6358,1.425],
];
// I raccordi lavorano solo sulla sezione, senza spostare il centro.
export const NODI = ASSE.map(([x,z,w],i) =>
 [x, z, Math.max(1.40, w - .30*smooth(1-Math.abs(i-126)/3))]);
export const T = campiona(NODI), {P,N} = T;
export const B = campiona(SBALZO,{chiuso:false,punti:220});
for (const p of P) p.w=Math.max(1.4,p.w);

export const SETTORI = [
 'HOTEL RONF','LUCERNARI','CONDIZIONATORI','PONTE DI SERVIZIO','PANNELLI SOLARI',
 'SALTO TRA I TETTI','CORRIDOIO DEGLI SFIATI','ANTENNA','SCALA ANTINCENDIO','VOLATA'
].map((nome,i)=>[18*i,nome]);
const VISTE = [[48,20,30],[50,20,30],[50,20,30],[45,21.5,32],[50,20,31],
 [49,20,32],[53,20,31],[51,20,32],[47,21,31],[45,21,32]];
const ZONE = SETTORI.map(([da,nome],i)=>({da,nome,bordo:'cordolo',vista:VISTE[i]}));
export function zona(f) {
 const z=ZONE[clamp(Math.floor(f/18),0,9)];
 // L'insegna resta intera al via, poi si torna dolcemente al centro della carreggiata.
 const u=f>170 ? f-180 : f;
 if (u>-6 && u<17) return {...z,alza:1.75*smooth((u+6)/6)*smooth((17-u)/7)};
 return z;
}
export const punto = f => P[T.iDi(f)];
export const FONDO = -5.5;

// Le due campate. Le ultime pieghe delle lamiere danno lo slancio.
// Non si impartisce alcuna velocità verticale all'auto.
export const A = {id:'A',inizio:106.62, stacco:111.08, arrivo:112.98, cima:6.16, base:3.64};
export const TAGLIO = {id:'B',inizio:11.05, stacco:16.05, arrivo:17.81, cima:5.48, base:3.48};
export const PONTE = {id:'P',inizio:77.84,stacco:80.40,rialzo:.83};
export const RITORNO = {id:'R',inizio:212.60,stacco:214.87,rialzo:.94};
export const RAMPE = [PONTE, A, TAGLIO, RITORNO];
export function rampa(s,b=false) {
 if(b) return s>TAGLIO.inizio-4 && s<TAGLIO.stacco+7 ? TAGLIO : null;
 if(s>73 && s<87) return PONTE;
 if(s>101 && s<120) return A;
 if(s>208 && s<222) return RITORNO;
 return null;
}
function salto(s,v,fine,h0,h1) {
 if (s<=v.stacco) return lerp(h0,v.cima,clamp((s-v.inizio)/(v.stacco-v.inizio),0,1)**1.53);
 if (s<v.arrivo) return null;
 return lerp(v.base,h1,smooth((s-v.arrivo)/(fine-v.arrivo)));
}
// Le lamiere dei due giunti sono sollevate sopra il ponte, che prosegue sotto.
// Nel verso di corsa il dislivello fa staccare le ruote dal piano di appoggio.
export function impalcato(s) {
 if(s<100) return lerp(2.1,3.6,smooth((s-69.4)/14.35));
 return lerp(3.75,2.1,smooth((s-205.7)/22.7));
}
function giunto(s,v) {
 const u=(s-v.inizio)/(v.stacco-v.inizio);
 return impalcato(s)+(s<=v.stacco && u>0 ? v.rialzo*u**1.5 : 0);
}
export function quota(s,ramo=false) {
 if (ramo) return salto(s,TAGLIO,26,3.3,3.3);
 if (s<69.4) return 2.1;
 if (s<88.94) return giunto(s,PONTE);
 if (s<106) return lerp(3.6,4.2,smooth((s-88.94)/17.06));
 if (s<126) return salto(s,A,125.9,4.2,3.3);
 if (s<184.1) return 3.3;
 if (s<205.7) return lerp(3.3,3.75,smooth((s-184.1)/21.6));
 return giunto(s,RITORNO);
}
for (const p of P) p.h=quota(p.s);
for (const p of B.P) {
 p.ramo=true;
 p.h=quota(p.s,true);
 p.bordo=p.s<7.8 || p.s>31.5 ? 'libero':'cordolo';
}

export const progressiva=(p,lon,off)=>p.s+lon/clamp(1-p.k*off,.65,1.35);
export function terreno(x,z,q,g) {
 const p=q.p, b=!!p.ramo;
 if (b && !g.ponte) return null;
 // Distanza longitudinale continua anche tra due campioni di una rampa.
 const s=progressiva(p,q.lon,q.off);
 if (Math.abs(q.off)>p.w+.13) return null;
 return quota(s,b);
}

export const inSezione = (p,d) => ({x:p.x+p.nx*d,z:p.z+p.nz*d});
export function linea(i,lato,g) {
 const p=P[mod(i,N)], f=p.f;
 let d=lato*.45;
 if (f>20.7 && f<26) d=-.28+lato*.24;
 if (f>39 && f<48) d=(g.getto.attivo ? .48 : .12)+lato*.27;
 if (f>50 && f<72) d=lato*.29;
 if (f>86 && f<102) d=lato*.20;
 if (f>=102 && f<109) d=.63+lato*.16;
 if (f>111.7 && f<115.5) d=.26+lato*.23;
 if (f>119.5 && f<122.6) d=-.29+lato*.22;
 if (f>132.5 && f<137) d=.32+lato*.24;
 if (f>122.6 && f<129) d=.12+lato*.19;
 return inSezione(p,d);
}
// Sfiati rigidi e isolatori di porcellana. Il supporto in scena usa questi stessi punti.
export const OSTACOLI = [[12,-1.96,.37],[20.5,1.85,.33],[25,-1.8,.40],[32.5,1.78,.37],
 [38,-1.75,.34],[77,1.92,.34],[111,-1.8,.42],[118.5,1.9,.4],[132,1.9,.32],
 [140,-1.87,.34],[157,2.11,.36],[174,-2.16,.41]].map(([f,d,r])=>{
 const p=punto(f); return {...inSezione(p,d),r,h:p.h,tipo:'sfiato',i:p.i};
});
export const mobili=()=>[[8,1.2],[15,-.82],[15.4,-1.12],[23,.9],[28,-.43],
 [29,-1.08],[34,.92],[42,-.8],[48,.64],[110,.94],[114,-.34],[115,-.7],[121,.86],
 [132,.72],[136,.44],[136.4,.93],[177,1.44]].map(([f,d],n)=>{
 const p=punto(f);
 return {...inSezione(p,d),r:.23,y:p.h,tipo:'dado',attrito:3.4,tinta:n%3};
});
export const suoloMobili=(x,z)=>z>=9?2.1:z<=-.5?(x<19.2?3.3:x>24?3.6:FONDO):FONDO;

// Macchine di servizio. Sulla metà opposta della corsia rimane uno spazio libero.
export const SFIATI=[[113.6,-1.16,.12],[121.08,1.16,.57],[135.18,-1.15,.84]].map(([f,d,fase])=>{
 const p=punto(f);return {...inSezione(p,d),r:.48,i:p.i,a:p.a,h:p.h,fase,d};
});
export const GUIDA=punto(23.15);
export function posaDrone(t) {
 const a=t*2.08;
 const d=.87+.5*Math.sin(a), u=1.38*Math.cos(a);
 return {x:GUIDA.x+GUIDA.nx*d+GUIDA.nz*u,z:GUIDA.z+GUIDA.nz*d-GUIDA.nx*u};
}
