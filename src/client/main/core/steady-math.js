/* Steady math: the same digits, down to the last one, on every phone and on the server.
 * The language does not fix the last digit of sine, exponential and friends: Safari, Chrome and Node sometimes round it differently.
 * A race replayed by the server would then start equal and end different. Here only + - * / and the square root are used, which the
 * standard fixes to the bit. Loaded first, before any track or camera is computed.
 * Algorithms and constants from fdlibm: Copyright (C) 1993 by Sun Microsystems, Inc. All rights reserved. Permission to use, copy,
 * modify, and distribute this software is freely granted, provided that this notice is preserved.
 */
(function(root){'use strict';
 const native=root.Math,{sqrt,floor,abs}=native,random=native.random,edge=native.atan2;
 const PIO2=1.5707963267948966,TWOPI=6.283185307179586,PI=3.141592653589793,PI_LO=1.2246467991473532e-16;
 // Reduction to the first octant, with pi/2 split in three pieces.
 const INV=.6366197723675814,P1=1.5707963267341256,P2=6.077100506303966e-11,P2T=2.0222662487959506e-21;
 let r0=0,r1=0;
 function reduce(x){
  if(x>1e5||x<-1e5)x%=TWOPI;
  const n=floor(x*INV+.5),t=x-n*P1,w=n*P2,r=t-w,c=n*P2T-((t-r)-w);
  r0=r-c;r1=(r-r0)-c;return n&3;
 }
 function ksin(x,y){
  const z=x*x,v=z*x,r=8.33333333332248946124e-3+z*(-1.98412698298579493134e-4+z*(2.75573137070700676789e-6
   +z*(-2.50507602534068634195e-8+z*1.58969099521155010221e-10)));
  return x-((z*(.5*y-v*r)-y)-v*-1.66666666666666324348e-1);
 }
 function kcos(x,y){
  const z=x*x,r=z*(4.16666666666666019037e-2+z*(-1.38888888888741095749e-3+z*(2.48015872894767294178e-5
   +z*(-2.75573143513906633035e-7+z*(2.08757232129817482790e-9+z*-1.13596475577881948265e-11))))),h=.5*z,w=1-h;
  return w+(((1-w)-h)+(z*r-x*y));
 }
 function sin(x){
  x=+x;if(x<=.7853981633974483&&x>=-.7853981633974483)return x===0?x:ksin(x,0);
  if(!(x-x===0))return NaN;
  const q=reduce(x);return q===0?ksin(r0,r1):q===1?kcos(r0,r1):q===2?-ksin(r0,r1):-kcos(r0,r1);
 }
 function cos(x){
  x=+x;if(x<=.7853981633974483&&x>=-.7853981633974483)return kcos(x,0);
  if(!(x-x===0))return NaN;
  const q=reduce(x);return q===0?kcos(r0,r1):q===1?-ksin(r0,r1):q===2?-kcos(r0,r1):ksin(r0,r1);
 }
 const tan=x=>{const c=cos(x);return sin(x)/c;};
 function atan(x){
  x=+x;if(x!==x)return NaN;
  const neg=x<0;let a=neg?-x:x,hi=0,lo=0,mid=true;
  if(a>=7.378697629483821e19)return neg?-PIO2:PIO2;
  if(a<.4375){mid=false;if(a<7.450580596923828e-9)return x;a=x;}
  else if(a<.6875){hi=4.63647609000806093515e-1;lo=2.26987774529616870924e-17;a=(2*a-1)/(2+a);}
  else if(a<1.1875){hi=7.85398163397448278999e-1;lo=3.06161699786838301793e-17;a=(a-1)/(a+1);}
  else if(a<2.4375){hi=9.82793723247329054082e-1;lo=1.39033110312309984516e-17;a=(a-1.5)/(1+1.5*a);}
  else{hi=1.57079632679489655800;lo=6.12323399573676603587e-17;a=-1/a;}
  const z=a*a,w=z*z,s1=z*(3.33333333333329318027e-1+w*(1.42857142725034663711e-1+w*(9.09088713343650656196e-2
   +w*(6.66107313738753120669e-2+w*(4.97687799461593236017e-2+w*1.62858201153657823623e-2))))),
   s2=w*(-1.99999999998764832476e-1+w*(-1.11111104054623557880e-1+w*(-7.69187620504482999495e-2
   +w*(-5.83357013379057348645e-2+w*-3.65315727442169155270e-2))));
  if(!mid)return a-a*(s1+s2);
  const out=hi-((a*(s1+s2)-lo)-a);return neg?-out:out;
 }
 function atan2(y,x){
  y=+y;x=+x;
  if(y===0||x===0||!(y-y===0)||!(x-x===0))return edge(y,x); // Zeros and infinities: exact constants everywhere.
  const z=atan(abs(y/x));if(x>0)return y>0?z:-z;
  return y>0?PI-(z-PI_LO):(z-PI_LO)-PI;
 }
 // Exact powers of two, from 2^-1100 to 2^1023.
 const TWO=new Float64Array(2124);TWO[1100]=1;
 for(let i=1101;i<2124;i++)TWO[i]=TWO[i-1]*2;
 for(let i=1099;i>=0;i--)TWO[i]=TWO[i+1]*.5;
 function exp(x){
  x=+x;if(x!==x)return NaN;if(x>709.782712893384)return Infinity;if(x<-745.1332191019411)return 0;
  let k=0,hi=0,lo=0;const a=x<0?-x:x;
  if(a>.34657359027997264){k=floor(1.44269504088896338700*x+.5);hi=x-k*6.93147180369123816490e-1;lo=k*1.90821492927058770002e-10;x=hi-lo;}
  else if(a<3.725290298461914e-9)return 1+x;
  const t=x*x,c=x-t*(1.66666666666666019037e-1+t*(-2.77777777770155933842e-3+t*(6.61375632143793436117e-5
   +t*(-1.65339022054652515390e-6+t*4.13813679705723846039e-8))));
  if(k===0)return 1-((x*c)/(c-2)-x);
  const y=1-((lo-(x*c)/(2-c))-hi);return k>1000?y*TWO[k+1090]*1024:y*TWO[k+1100];
 }
 const word=new Float64Array(1),half=new Uint32Array(word.buffer);word[0]=1;const TOP=half[1]?1:0;
 function log(x){
  x=+x;if(x!==x||x<0)return NaN;if(x===0)return -Infinity;if(x===Infinity)return x;
  let k=0;if(x<2.2250738585072014e-308){x*=18014398509481984;k=-54;}
  word[0]=x;let h=half[TOP];k+=(h>>>20)-1023;h&=0xfffff;const i=(h+0x95f64)&0x100000;half[TOP]=h|(i^0x3ff00000);k+=i>>>20;
  const f=word[0]-1,s=f/(2+f),z=s*s,w=z*z,q=.5*f*f;
  const R=w*(3.999999999940941908e-1+w*(2.222219843214978396e-1+w*1.531383769920937332e-1))
   +z*(6.666666666666735130e-1+w*(2.857142874366239149e-1+w*(1.818357216161805012e-1+w*1.479819860511658591e-1)));
  return k*6.93147180369123816490e-1-((q-(s*(q+R)+k*1.90821492927058770002e-10))-f);
 }
 function pow(x,y){
  x=+x;y=+y;if(y!==y)return NaN;if(y===0)return 1;
  if(floor(y)===y&&y<=64&&y>=-64){let n=y<0?-y:y,b=x,out=1;while(n){if(n&1)out*=b;n>>=1;if(n)b*=b;}return y<0?1/out:out;}
  if(y===.5&&x>=0)return sqrt(x);
  return x===0?(y>0?0:Infinity):x===1?1:exp(y*log(x));
 }
 function hypot(a,b){
  const n=arguments.length;if(n===2)return sqrt(a*a+b*b);
  let sum=0;for(let i=0;i<n;i++)sum+=arguments[i]*arguments[i];return sqrt(sum);
 }
 const asin=x=>atan2(x,sqrt((1-x)*(1+x))),acos=x=>2*atan2(sqrt(1-x),sqrt(1+x));
 const steady={sin,cos,tan,atan,atan2,asin,acos,exp,log,pow,hypot};
 for(const name of Object.keys(steady))native[name]=steady[name];
 root.TTRSteadyMath=Object.freeze({version:1,names:Object.freeze(Object.keys(steady)),random:()=>random.call(native)});
})(globalThis);
