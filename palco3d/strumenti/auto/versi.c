// Per ogni triangolo: quanti punti se ne vedono dal lato giusto e quanti da dietro, guardando il modello da tutto intorno senza scartare nulla.
// Ingresso: n, poi 9 float per triangolo (avanti x, sinistra y, alto z). Uscita: per triangolo quattro interi (davanti, dietro; e gli stessi dalle
// sole angolazioni di gara).

#include <stdio.h>
#include <stdlib.h>
#include <math.h>
#include <stdint.h>
#define L 1000
int main(int a,char**v){FILE*f=fopen(v[1],"rb");int n;if(fread(&n,4,1,f)!=1)return 1;float*P=malloc(n*36L);if(fread(P,36,n,f)!=(size_t)n)return 1;
  fclose(f);
 int*C=calloc(n*4L,4);float*Z=malloc(L*L*4L);int*T=malloc(L*L*4L);int8_t*S=malloc(L*L);float lo[3]={1e9,1e9,1e9},hi[3]={-1e9,-1e9,-1e9};
 for(int i=0;i<n*3;i++)for(int k=0;k<3;k++){lo[k]=fminf(lo[k],P[i*3+k]);hi[k]=fmaxf(hi[k],P[i*3+k]);}float ce[3],ra=0;for(int k=0;k<3;k++){
   ce[k]=(lo[k]+hi[k])/2;ra+=(hi[k]-lo[k])*(hi[k]-lo[k]);}ra=sqrtf(ra)*.505f;
 for(int g=0;g<2;g++){int NV=g?96:220;for(int q=0;q<NV;q++){float E,A;if(g){E=(26+44.f*(q%6)/5)*M_PI/180;A=(q/6)*22.5f*M_PI/180+.07f*(q%6);}else{
   float y=1-1.25f*(q+.5f)/NV;E=asinf(y);A=q*2.39996323f;}
  float d[3]={cosf(E)*cosf(A),cosf(E)*sinf(A),sinf(E)},r[3]={-sinf(A),cosf(A),0},u[3]={-sinf(E)*cosf(A),-sinf(E)*sinf(A),cosf(E)};
  for(int i=0;i<L*L;i++){Z[i]=-1e9;T[i]=-1;}
  for(int t=0;t<n;t++){float x[3],y[3],w[3],*p=P+t*9;for(int k=0;k<3;k++){float c[3]={p[k*3]-ce[0],p[k*3+1]-ce[1],p[k*3+2]-ce[2]};
    x[k]=((c[0]*r[0]+c[1]*r[1]+c[2]*r[2])/ra*.5f+.5f)*L;y[k]=((c[0]*u[0]+c[1]*u[1]+c[2]*u[2])/ra*.5f+.5f)*L;w[k]=c[0]*d[0]+c[1]*d[1]+c[2]*d[2];}
   float D=(x[1]-x[0])*(y[2]-y[0])-(x[2]-x[0])*(y[1]-y[0]);if(fabsf(D)<1e-7f)continue;int8_t s=D>0; // r,u,d destrorsi: area positiva = verso giusto
   int x0=fmaxf(0,floorf(fminf(x[0],fminf(x[1],x[2])))),x1=fminf(L-1,ceilf(fmaxf(x[0],fmaxf(x[1],x[2])))),y0=fmaxf(0,floorf(fminf(y[0],fminf(y[1],
     y[2])))),y1=fminf(L-1,ceilf(fmaxf(y[0],fmaxf(y[1],y[2]))));
   for(int Y=y0;Y<=y1;Y++)for(int X=x0;X<=x1;X++){float px=X+.5f,py=Y+.5f,b1=((px-x[0])*(y[2]-y[0])-(x[2]-x[0])*(py-y[0]))/D,
     b2=((x[1]-x[0])*(py-y[0])-(px-x[0])*(y[1]-y[0]))/D;
    if(b1<0||b2<0||b1+b2>1)continue;float W=w[0]+b1*(w[1]-w[0])+b2*(w[2]-w[0]);int o=Y*L+X;if(W>Z[o]){Z[o]=W;T[o]=t;S[o]=s;}}}
  for(int i=0;i<L*L;i++)if(T[i]>=0)C[T[i]*4+g*2+!S[i]]++;}}
 f=fopen(v[2],"wb");fwrite(C,16,n,f);fclose(f);}
