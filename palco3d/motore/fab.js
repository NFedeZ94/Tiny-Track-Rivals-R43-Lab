// Costruttore di modelli: accumula facce colorate e le consegna in una sola geometria, così la scena costa poche chiamate.
import * as T from 'three';
export const col=(c,k=1)=>{const q=new T.Color(c);return [q.r*k,q.g*k,q.b*k];};
const v=new T.Vector3(),I=new T.Matrix4();
export const mat=(x=0,y=0,z=0,ry=0,rx=0,rz=0,s=1)=>new T.Matrix4().compose(new T.Vector3(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(
  rx,ry,rz,'YXZ')),new T.Vector3(s,s,s));
export class Fab{constructor(){this.p=[];this.n=[];this.c=[];this.uv=[];}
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
   n[1]*.5+.5)));v.set(...n).applyMatrix3(nm).normalize();return [this.v3(m,[n[0]*r,n[1]*r+y,n[2]*r]),k,[v.x,v.y,v.z]];};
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
export function tela(w,h,f,{srgb=true,rep=false,pix=false}={}){const c=document.createElement('canvas');c.width=w;c.height=h;
  const x=c.getContext('2d');f(x,w,h);const t=new T.CanvasTexture(c);if(srgb)t.colorSpace=T.SRGBColorSpace;if(rep)t.wrapS=t.wrapT=T.RepeatWrapping;
  if(pix){t.magFilter=T.NearestFilter;t.minFilter=T.LinearFilter;t.generateMipmaps=false;}else t.anisotropy=8;t.ctx=x;return t;}
let s=5;export const semina=n=>{s=n;};export const caso=()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296;};

// Aggiunge a Fab qualunque geometria di three.js (LatheGeometry, TorusGeometry, TubeGeometry...) con un colore solo o sfumato in altezza.
Fab.prototype.da=function(m,g,c,{ao=1,su=1}={}){const q=g.index?g.toNonIndexed():g,p=q.attributes.position,n=q.attributes.normal,nm=new T.Matrix3(
  ).setFromMatrix4(m||I);g.computeBoundingBox();const lo=g.boundingBox.min.y,al=(g.boundingBox.max.y-lo)||1;
 for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);const y=(v.y-lo)/al,k=typeof c==='function'?c(v.x,v.y,v.z):c,s=ao+(su-ao)*y;
   if(m)v.applyMatrix4(m);this.p.push(v.x,v.y,v.z);v.fromBufferAttribute(n,i).applyMatrix3(nm).normalize();this.n.push(v.x,v.y,v.z);
   this.c.push(k[0]*s,k[1]*s,k[2]*s);this.uv.push(0,0);}return this;};
// Solido di rivoluzione da un profilo [raggio, altezza] dal basso verso l'alto.
Fab.prototype.tornio=function(m,profilo,seg,c,o){return this.da(m,new T.LatheGeometry(profilo.map(p=>new T.Vector2(Math.max(1e-4,p[0]),p[1])),seg),c,o);};
// Scrive al centro, stringendo il testo se il carattere del telefono è più largo del previsto.
export function centra(x,testo,X,Y,max,{bordo=0}={}){x.textAlign='center';x.textBaseline='middle';const m=x.measureText(testo).width;x.save();
  x.translate(X,Y);if(m>max)x.scale(max/m,1);if(bordo){x.lineWidth=bordo;x.strokeText(testo,0,0);}x.fillText(testo,0,0);x.restore();}
export function sfuma(tipo){return tela(128,128,(x,w,h)=>{const g=tipo==='cono'?null:tipo==='riga'?x.createLinearGradient(
  0,0,0,h):x.createRadialGradient(64,64,0,64,64,64);if(g){if(tipo==='riga'){g.addColorStop(0,'rgba(255,255,255,0)');
  g.addColorStop(.5,'rgba(255,255,255,1)');g.addColorStop(1,'rgba(255,255,255,0)');}else{g.addColorStop(0,'rgba(255,255,255,1)');
  g.addColorStop(.35,'rgba(255,255,255,.45)');g.addColorStop(1,'rgba(255,255,255,0)');}x.fillStyle=g;x.fillRect(0,0,w,h);}
  else{const d=x.createImageData(w,h);for(let j=0;j<h;j++)for(let i=0;i<w;
    i++){const u=i/w,v=(j/h-.5)*2,s=.16+.62*u,k=Math.max(0,1-(v/s)**2)*Math.max(0,1-u)**1.3*Math.min(1,u*9);const q=(j*w+i)*4;
    d.data[q]=d.data[q+1]=d.data[q+2]=255;d.data[q+3]=k*255;}x.putImageData(d,0,0);}},{srgb:false});}
