// Tele originali della città. La grana si ripete, la disposizione degli oggetti è in 3D.
import { tela, caso, semina, centra } from '../../motore/fab.js';

const rett=(c,x,y,w,h,t)=>{ c.fillStyle=t; c.fillRect(x,y,w,h); };
function grad(c,x,y,u,v,...tinte){
 const g=c.createLinearGradient(x,y,u,v);
 tinte.forEach((v,i)=>g.addColorStop(i/(tinte.length-1),v));
 return g;
}
function alone(c,x,y,r,t) {
 const g=c.createRadialGradient(x,y,0,x,y,r);
 g.addColorStop(0,t); g.addColorStop(1,'rgba(0,0,0,0)');
 rett(c,x-r,y-r,2*r,2*r,g);
}
function granelli(c,n,a=.18){
 for(let i=0;i<n;i++) {
  c.globalAlpha=caso()*a;
  rett(c,caso()*512,caso()*512,caso()*2.2+.4,caso()*1.7+.3,caso()>.56?'#fff':'#122139');
 }
 c.globalAlpha=1;
}
export const catrame=(corsia=false)=>tela(512,512,c=>{
 semina(230);
 rett(c,0,0,512,512,corsia?'#cfcbbe':'#525c7a');
 for(let i=0;i<75;i++){
  const x=caso()*512,y=caso()*512,r=caso()*85;
  alone(c,x,y,r,caso()>.5?'#ffffff0d':'#1c202816');
 }
 granelli(c,36000,corsia ? .15 : .24);
 for(let j=0;j<2;j++){
  const y=j*256,x=80+j*245;
  for(let k=0;k<2;k++){
   const t=k?'#ffffff27':corsia?'#6459563c':'#17203885';
   rett(c,0,y+k*3,512,k?2:3,t);rett(c,x+k*3,y,3,256,t);
  }
  for(const s of [-1,1]) for(const u of [16,240]){
   rett(c,x+s*10,y+u,4,4,corsia?'#8c817961':'#25234292');rett(c,x+s*10,y+u,3,2,'#efe8e273');
  }
 }
},{rep:true});

// Una lamiera nervata, con giunzioni vere a intervalli regolari e stampaggio a losanga.
export const mandorlato=()=>tela(512,512,c=>{
 semina(14);
 rett(c,0,0,512,512,grad(c,0,0,0,512,'#737a85','#e5ebee','#c4cbd1','#e4eaec','#737983'));
 for(let i=0;i<16;i++) for(let j=0;j<16;j++){
  c.save(); c.translate(16+32*i,16+32*j);c.rotate((i+j)%2 ? .75 : -.75);
  for(const d of [1,-1]){
   c.fillStyle=d>0?'#39466645':'#ffffff81';
   c.beginPath();c.ellipse(0,d,10,2,0,0,7);c.fill();
  }
  c.restore();
 }
 for(const x of [0,256]){
  rett(c,x,0,5,512,'#263349a5');rett(c,x+5,0,3,512,'#ffffffcd');
  for(const u of [23,235])for(const v of [22,490]){
   c.fillStyle='#34415b';c.beginPath();c.arc(x+u,v,6,0,7);c.fill();
   c.fillStyle='#f8fdff';c.beginPath();c.arc(x+u,v-1,4,0,7);c.fill();
  }
 }
 granelli(c,11000,.14);
},{rep:true});

export const insegna=()=>tela(1024,256,c=>{
 rett(c,0,0,1024,256,grad(c,0,0,0,256,'#251346','#1a173d','#331249'));
 c.lineWidth=7;c.strokeStyle='#ff6152';c.beginPath();c.roundRect(11,11,1002,234,25);c.stroke();
 for(let i=0;i<30;i++)for(const y of [26,230]){
  const x=33+33*i;alone(c,x,y,18,'#ffb028b3');c.fillStyle='#ffe68d';
  c.beginPath();c.arc(x,y,3.8,0,7);c.fill();
 }
 c.font='italic 1000 178px "Arial Black",system-ui,sans-serif';
 c.lineJoin='round'; c.strokeStyle='#ff464c'; c.fillStyle='#fff0a7';
 centra(c,'HOTEL RONF',423,134,754,{bordo:8});
 alone(c,903,132,126,'#ff623569');
 c.fillStyle='#ffd453';c.beginPath();c.arc(901,129,79,-.67,Math.PI*1.35);
 c.bezierCurveTo(823,118,919,186,963,80);c.fill();
 for (const [x,y,r] of [[908,90,18],[942,62,7],[968,153,9],[830,66,8]]){
  c.fillStyle='#fff2a1';c.beginPath();
  for(let i=0;i<8;i++){const a=i*Math.PI/4,b=i%2?r*.27:r;c.lineTo(x+b*Math.cos(a),y+b*Math.sin(a)*1.25);}
  c.closePath();c.fill();
 }
});

export const pannello=(solare)=>tela(512,256,c=>{
 rett(c,0,0,512,256,solare?'#6d91bc':'#153445');
 const nx=solare?8:4,ny=solare?4:2;
 for(let i=0;i<nx;i++)for(let j=0;j<ny;j++){
  const x=i*512/nx,y=j*256/ny,d=512/nx;
  c.fillStyle=solare?grad(c,x,y,x+d*.7,y+d,'#0e245e','#22499a','#112f6a'):
    grad(c,0,y,0,y+d,'#0e526d','#1bbed6','#82eaff');
  c.beginPath();c.roundRect(x+2,y+2,d-4,d-4,solare?7:2);c.fill();
  for(let k=1;k<(solare?12:2);k++)rett(c,x+4,y+k*d/12,d-8,1,solare?'#a9c5fd47':'#ffffff31');
  if(solare)rett(c,x+d/2,y+2,1.3,d-4,'#afd6ff99');
 }
 for(const x of [42,92,370]){
  c.fillStyle='#d2ffff39';c.beginPath();c.moveTo(x,256);c.lineTo(x+140,0);
  c.lineTo(x+159,0);c.lineTo(x+19,256);c.fill();
 }
});

// Lesene, fasce marcapiano, appartamenti accesi a scacchiera.
export const citta=(seme)=>tela(512,512,c=>{
 semina(seme);
 rett(c,0,0,512,512,grad(c,0,0,512,512,'#424064','#242343','#242548','#171a36'));
 for(let i=0;i<8;i++)for(let j=0;j<8;j++){
  const x=i*64,y=j*64;
  rett(c,x,y,64,5,'#141530');rett(c,x,y+5,64,2,'#726289');
  rett(c,x,y+7,4,57,'#9995b72b');rett(c,x+8,y+12,49,43,'#161634');
  const allume=caso(),couleur=caso()>.35?'#ffbf6e':'#ff7168';
  if(allume>.61)alone(c,x+32,y+30,52,'#ff7b344a');
  const t=allume>.91?'#ffedab':allume>.61?couleur:allume>.48?'#576d9b':'#242849';
  rett(c,x+11,y+15,42,30,t);rett(c,x+11,y+15,42,7,'#190a3d52');
  rett(c,x+34,y+15,3,30,'#171537db');rett(c,x+7,y+48,51,3,'#696887');
 }
},{rep:true});

export const cielo=()=>tela(1024,512,c=>{
 semina(88);
 const g=c.createLinearGradient(0,0,0,512);
 for(const [x,t] of [[0,'#1e2c72'],[.47,'#704f9c'],[.66,'#da6386'],[.77,'#ff945b'],[.84,'#ffda82'],[1,'#ffbb6e']])g.addColorStop(x,t);
 rett(c,0,0,1024,512,g);
 for(let i=0;i<122;i++)rett(c,1024*caso(),302*caso(),1,1,'#fffcdd');
 alone(c,672,381,172,'#ffdf84');c.fillStyle='#fff8c0';c.beginPath();c.arc(672,381,43,0,7);c.fill();
 for(let i=0;i<68;i++)rett(c,caso()*1024,286+caso()*125,12+caso()*100,1+caso()*3,'#fff1c229');
 for(const [h,t] of [[427,'#b36882'],[470,'#6c4672'],[500,'#352f5e']]){
  for(let x=0;x<1024;x+=12){
   const y=h-caso()*45;
   rett(c,x,y,13,512-y,t);if(caso()>.6)rett(c,x+3,y-6,5,8,t);
   for(let j=1;j<=6;j++)if(caso()>.38)rett(c,x+3,y+6*j,3,2,'#ffad80ac');
  }
 }
});
export const arrivo=()=>tela(128,512,c=>{
 for(let x=0;x<4;x++)for(let y=0;y<16;y++)rett(c,32*x,32*y,32,32,(x+y)%2?'#182138':'#fff7e9');
});
