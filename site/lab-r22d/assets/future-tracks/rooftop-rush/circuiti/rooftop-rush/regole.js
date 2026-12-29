// Tre istanti fissati dalla posizione della testa della corsa.
import { mod, PX, DT, smooth } from '../../motore/base.js';
import { vicino } from '../../motore/tracciato.js';
import { T, P, N, A, B, SFIATI, GUIDA, posaDrone, rampa } from './pista.js';
const soglie = [T.iDi(89), N+Math.ceil(A.stacco/T.passo), 2*N+T.iDi(38)];
const nomi = ['finestre','lamiera','calzino'];
// I primi metri dei due assi R12 coincidono quasi esattamente. Prima che
// divergano, il confronto fra distanze normalizzate del motore non basta.
// Accetta la scelta CPU nel tratto comune. Per il pilota vale la traiettoria
// verso sud nel punto in cui la linea degli sfiati comincia a piegare a nord.
function bivio(g,c) {
 if (c.cade || c.aria || c.ramo!=null) return;
 const p=P[c.i];
 if (p.f<104.6 || p.f>108.8) return;
 const q=vicino(B,c.x/PX,c.y/PX,26,34);
 if (Math.abs(q.off)>q.p.w-.1 || q.p.s<1.6 || q.p.s>8) return;
 const direzione=Math.cos(c.a-q.p.a);
 const perB=c.scelta===0 && direzione>.85;
 const dritto=q.p.s>5.1 && direzione>.91 && c.off<-.38;
 if (perB || dritto) {
  c.ramo=0; c.j=q.i;
  g.eventi.push({tipo:'ramo',c,r:{T:B,n:0,nome:'SBALZO SUL VIALE'}});
 }
}

// Tutte le macchine avanzano nello stesso orologio della gara, anche senza schermo.
function aggiornaMacchine(g) {
 const r=g.drone;
 const {x,z}=posaDrone(g.t);
 const dt=g.t-r.ultimo, giro=g.t%4.85;
 // Pattuglia bassa, cabrata periodica e fuga verso l'alto in caso di urto.
 const fuga=smooth(dt/.21)*smooth((1.76-dt)/.43);
 const giroAlto=smooth((giro-2.67)/.55)*smooth((4.7-giro)/.63);
 r.altezza=.14+.06*Math.sin(g.t*6.4)+1.78*Math.max(fuga,giroAlto);
 if(r.altezza>.57) r.inVolo=true;
 if (r.inVolo && r.altezza<.58){
  if(g.cars.some(c=>!c.cade && Math.hypot(c.x/PX-x,c.y/PX-z)<1.17))r.altezza=.58;
  else r.inVolo=false;
 }
 r.vx=(x-r.x)/DT; r.vz=(z-r.z)/DT;
 r.x=x; r.z=z;
 for(const o of g.sfiati){
  const u=(g.t/3.75+o.fase)%1;
  o.avviso=u>=.12 && u<.34;
  const alza=smooth((u-.34)/.11)*smooth((.86-u)/.12);
  // Se una vettura occupa la botola, la valvola salta l'intero ciclo.
  if(u<.34) o.attendi=false;
  if(alza>0 && o.alzata<.24 && g.cars.some(c=>!c.cade && Math.abs(c.h-o.h)<.7 &&
   Math.hypot(c.x/PX-o.x,c.y/PX-o.z)<1.17)) o.attendi=true;
  o.alzata=o.attendi?0:alza;
  o.vapore=o.alzata*smooth((.79-u)/.15);
 }
}
function urti(g,c,libero,urtoCerchio) {
 const contatto=(o,drone)=>{
  if(Math.abs(c.i-o.i)>21||Math.abs(c.h-o.h)>.56)return;
  if(!urtoCerchio(g,c,o.x,o.z,o.r,0))return;
  if(drone){
   const dx=c.x/PX-o.x,dz=c.y/PX-o.z;
   const spinta=Math.max(0,dx*o.vx+dz*o.vz)*.34*PX;
   c.hx+=spinta*dx;c.hy+=spinta*dz;
  }
  if(g.t-o.ultimo>.19){
   o.ultimo=g.t;
   g.eventi.push({tipo:'urtoServizio',c,macchina:o});
  }
 };
 if(!g.drone.inVolo && g.t-g.drone.ultimo>.21)contatto(g.drone,true);
 for(const o of g.sfiati)if(o.alzata>.24)contatto(o,false);
}
// Memoria del distacco e del contatto per il modello 3D. Nessun impulso aggiunto.
function registra(g,c) {
 if(c.cade || c.grazia>0){c.volo=null;return;}
 if(c.aria && !c.volo?.inAria){
  const p=c.ramo===0?B.P[c.j]:P[c.i],v=rampa(p.s,c.ramo===0);
  if(!v || Math.abs(v.stacco-p.s)>.46 || c.vz<=.35) return;
  c.volo={v,inAria:true,via:g.t,vz:c.vz,h:c.h,angolo:c.a,
   x:c.x/PX,z:c.y/PX,contatto:null,percorso:[]};
 } else if(!c.aria && c.volo?.inAria) {
  const b=c.volo;
  b.inAria=false; b.contatto=g.t; b.durata=g.t-b.via;
  b.atterraggio={x:c.x/PX,h:c.h,z:c.y/PX,a:c.a};
 } else if(c.volo?.contatto!=null && g.t-c.volo.contatto>.48) c.volo=null;
 if(c.volo?.inAria){
  // Memoria corta della traiettoria effettiva, anche se il browser salta un quadro.
  const scia=c.volo.percorso;
  scia.push({x:c.x/PX,y:c.h,z:c.y/PX,a:c.a,t:g.t});
  if(scia.length>21)scia.shift();
 }
}

export const regole = {
 nuova(g) {
  g.sfiati=SFIATI.map(o=>({...o,alzata:0,ultimo:-1,attendi:false}));
  g.drone={...posaDrone(0),i:GUIDA.i,h:GUIDA.h,r:.52,ultimo:-5,inVolo:false};
  aggiornaMacchine(g);
  g.orari=[]; g.ponte=false; g.apertura=0;
  g.getto={attivo:false,forza:0};
 },
 prima:aggiornaMacchine,urti,
 dopo(g) {
  for(const c of g.cars)registra(g,c);
  const avanzamento=Math.max(...g.cars.map(c=>c.prog)), n=g.orari.length;
  if (avanzamento>=soglie[n]) {
   g.orari.push(g.t); g.eventi.push({tipo:nomi[n]});
  }
  g.apertura=smooth((g.t-(g.orari[1]??g.t))/.85);
  g.ponte=g.apertura===1;
  if (g.ponte) for (const c of g.cars) bivio(g,c);
  const t=g.t-(g.orari[2]??g.t);
  const forza=smooth((t-1)/.18)*smooth((2.72-t)/.32);
  g.getto.attivo=forza>0; g.getto.forza=forza;
  if (forza>0) for (const c of g.cars) {
   const p=P[c.i];
   if (c.cade||c.aria||c.ramo!=null||p.f<41.15||p.f>46.5||c.off>=0) continue;
   const spinta=forza*smooth(-c.off/.5)*PX*DT*4.4;
   c.hx+=p.nx*spinta; c.hy+=p.nz*spinta;
  }
 }
};
export const sicuro=q=>Math.abs(q.off)<q.p.w && (q.p.s<105 || q.p.s>115);
export function ripresa(g,c) {
 const p=P[c.i];
 c.scelta=null;
 if (c.ramo!=null) return T.iDi(104);
 if (p.s>105 && p.s<116) return T.iDi(87);
 return mod(c.sicuro-6,N);
}
