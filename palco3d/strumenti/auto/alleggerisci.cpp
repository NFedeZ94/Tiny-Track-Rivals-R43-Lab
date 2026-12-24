// Alleggerisce un modello senza toccare i confini fra i colori: vetri, cornici e fari restano dove sono.
// 1) toglie le facce che da fuori non si vedono mai  2) riduce con quadriche, vincolando i bordi fra materiali.
#include <cstdio>
#include <cstdlib>
#include <cmath>
#include <vector>
#include <map>
#include <set>
#include <array>
#include <queue>
#include <algorithm>
#include <cstdint>
#include <cstring>
using namespace std; typedef double D; struct V3{D x,y,z;V3 operator-(V3 o)const{return{x-o.x,y-o.y,z-o.z};}V3 operator+(V3 o)const{return{x+o.x,
  y+o.y,z+o.z};}V3 operator*(D k)const{return{x*k,y*k,z*k};}};
static D dot(V3 a,V3 b){return a.x*b.x+a.y*b.y+a.z*b.z;} static V3 cross(V3 a,V3 b){return{a.y*b.z-a.z*b.y,a.z*b.x-a.x*b.z,a.x*b.y-a.y*b.x};}
  static D len(V3 a){return sqrt(dot(a,a));}
struct Q{D a[10]={0};void piano(V3 n,D d,D w){D v[4]={n.x,n.y,n.z,d};int k=0;for(int i=0;i<4;i++)for(int j=i;j<4;j++)a[k++]+=w*v[i]*v[j];}
  void somma(const Q&o){for(int i=0;i<10;i++)a[i]+=o.a[i];}
 D err(V3 p)const{return a[0]*p.x*p.x+2*a[1]*p.x*p.y+2*a[2]*p.x*p.z+2*a[3]*p.x+a[4]*p.y*p.y+2*a[5]*p.y*p.z+2*a[6]*p.y+a[7]*p.z*p.z+2*a[8]*p.z+a[9];}
 bool ottimo(V3&p)const{D m[3][4]={{a[0],a[1],a[2],-a[3]},{a[1],a[4],a[5],-a[6]},{a[2],a[5],a[7],-a[8]}};D s=fabs(a[0])+fabs(a[4])+fabs(a[7])+1e-30;
   for(int c=0;c<3;c++){int r=c;for(int i=c+1;i<3;i++)if(fabs(m[i][c])>fabs(m[r][c]))r=i;if(fabs(m[r][c])<s*1e-4)return false;for(int k=0;k<4;
   k++)swap(m[c][k],m[r][k]);for(int i=0;i<3;i++)if(i!=c){D f=m[i][c]/m[c][c];for(int k=c;k<4;k++)m[i][k]-=f*m[c][k];}}p={m[0][3]/m[0][0],
   m[1][3]/m[1][1],m[2][3]/m[2][2]};return true;}};
int main(int c,char**v){ // ingresso uscita bersaglio errore_massimo tipi(peso)
 FILE*f=fopen(v[1],"rb");int n;if(!f||fread(&n,4,1,f)!=1)return 1;vector<float>p(n*9);vector<int>m(n),ty(n);if(fread(p.data(),4,n*9,
   f)!=(size_t)n*9||fread(m.data(),4,n,f)!=(size_t)n||fread(ty.data(),4,n,f)!=(size_t)n)return 1;fclose(f);
 int bersaglio=atoi(v[3]);D emax=atof(v[4]);
 // --- visibilità: tante viste da fuori, si tiene solo ciò che compare
 vector<int>vis(n,0);{const int R=1100;vector<float>z(R*R);vector<int>id(R*R);V3 lo{1e9,1e9,1e9},hi{-1e9,-1e9,-1e9};for(int i=0;i<n*3;i++){D*L=&lo.x,
   *H=&hi.x;for(int k=0;k<3;k++){L[k]=min<D>(L[k],p[i*3+k]);H[k]=max<D>(H[k],p[i*3+k]);}}V3 ce=(lo+hi)*.5;D rag=len(hi-lo)*.5*1.01;
  const int NV=260;for(int w=0;w<NV;w++){D y=1-2*(w+.5)/NV,r=sqrt(1-y*y),a=w*2.39996323;V3 d{cos(a)*r,sin(a)*r,y};V3 su=fabs(d.z)<.95?V3{0,0,1}:V3{1,
    0,0};V3 ax=cross(su,d);ax=ax*(1/len(ax));V3 ay=cross(d,ax);fill(z.begin(),z.end(),-1e9f);fill(id.begin(),id.end(),-1);
   for(int t=0;t<n;t++){D X[3],Y[3],Z[3];for(int k=0;k<3;k++){V3 q=V3{p[t*9+k*3],p[t*9+k*3+1],p[t*9+k*3+2]}-ce;X[k]=(dot(q,ax)/rag*.5+.5)*R;
     Y[k]=(dot(q,ay)/rag*.5+.5)*R;Z[k]=dot(q,d);}
    D ar=(X[1]-X[0])*(Y[2]-Y[0])-(X[2]-X[0])*(Y[1]-Y[0]);if(fabs(ar)<1e-9)continue;int x0=max(0,(int)floor(min({X[0],X[1],X[2]}))),x1=min(R-1,
      (int)ceil(max({X[0],X[1],X[2]}))),y0=max(0,(int)floor(min({Y[0],Y[1],Y[2]}))),y1=min(R-1,(int)ceil(max({Y[0],Y[1],Y[2]})));
    for(int yy=y0;yy<=y1;yy++)for(int xx=x0;xx<=x1;xx++){D px=xx+.5,py=yy+.5,b0=((X[1]-px)*(Y[2]-py)-(X[2]-px)*(Y[1]-py))/ar,
      b1=((X[2]-px)*(Y[0]-py)-(X[0]-px)*(Y[2]-py))/ar,b2=1-b0-b1;if(b0<-1e-6||b1<-1e-6||b2<-1e-6)continue;float q=b0*Z[0]+b1*Z[1]+b2*Z[2];
      if(q>z[yy*R+xx]){z[yy*R+xx]=q;id[yy*R+xx]=t;}}}
   for(int q:id)if(q>=0)vis[q]++;}}
 int tenute=0;for(int t=0;t<n;t++)tenute+=vis[t]>=3;
 // --- salda i vertici
 map<array<int,3>,int>w;vector<V3>P;vector<array<int,3>>T;vector<int>M,TY;auto metti=[&](float*q){array<int,3>k={(int)lroundf(q[0]*5000),
   (int)lroundf(q[1]*5000),(int)lroundf(q[2]*5000)};auto it=w.find(k);if(it==w.end()){it=w.emplace(k,(int)P.size()).first;P.push_back({q[0],q[1],q[2]}
   );}return it->second;};
 set<array<int,3>>doppi;for(int t=0;t<n;t++)if(vis[t]>=3){array<int,3>k={metti(&p[t*9]),metti(&p[t*9+3]),metti(&p[t*9+6])};
   if(k[0]==k[1]||k[1]==k[2]||k[0]==k[2])continue;array<int,3>s=k;sort(s.begin(),s.end());if(!doppi.insert(s).second)continue;T.push_back(k);
   M.push_back(m[t]);TY.push_back(ty[t]);}
 int nt=T.size(),nv=P.size();vector<Q>E(nv);vector<set<int>>VT(nv);vector<set<int>>MV(nv);vector<char>viva(nt,1);
 auto peso=[&](int t){return TY[t]==1?14.:TY[t]==3?6.:1.;};
 for(int t=0;t<nt;t++){V3 a=P[T[t][0]],b=P[T[t][1]],cc=P[T[t][2]],no=cross(b-a,cc-a);D l=len(no);if(l<1e-16)continue;no=no*(1/l);for(int k=0;k<3;k++){
   E[T[t][k]].piano(no,-dot(no,a),l*.5*peso(t));VT[T[t][k]].insert(t);MV[T[t][k]].insert(M[t]);}}
 map<pair<int,int>,vector<int>>EG;for(int t=0;t<nt;t++)for(int k=0;k<3;k++){int a=T[t][k],b=T[t][(k+1)%3];EG[{min(a,b),max(a,b)}].push_back(t);}
 vector<char>bordo(nv,0);map<pair<int,int>,char>linea;
 for(auto&e:EG){auto&ts=e.second;bool conf=ts.size()!=2||M[ts[0]]!=M[ts[1]];if(!conf)continue;linea[e.first]=1;
   bordo[e.first.first]=bordo[e.first.second]=1;V3 a=P[e.first.first],b=P[e.first.second],d=b-a;D l=len(d);if(l<1e-12)continue;d=d*(1/l);
  for(int t:ts){V3 no=cross(P[T[t][1]]-P[T[t][0]],P[T[t][2]]-P[T[t][0]]);D q=len(no);if(q<1e-16)continue;V3 g=cross(d,no*(1/q));
    D k=l*l*(ts.size()==1?2.5:6)*peso(t);E[e.first.first].piano(g,-dot(g,a),k);E[e.first.second].piano(g,-dot(g,a),k);}}
 // Quante linee di confine arrivano a un vertice: con più di due è un angolo e non si muove.
 vector<int>gradi(nv,0);for(auto&e:linea){gradi[e.first.first]++;gradi[e.first.second]++;}
 struct C{D e;int a,b,va,vb;V3 p;bool operator<(const C&o)const{return e>o.e;}};priority_queue<C>H;vector<int>ver(nv,0);vector<char>su(nv,1);
   vector<int>vc(nv);
 auto ein=[&](int a,int b){return linea.count({min(a,b),max(a,b)})>0;};
 auto prova=[&](int a,int b){if(a==b)return;bool ba=bordo[a],bb=bordo[b],le=ein(a,b);if(ba&&bb&&!le)return;Q q=E[a];q.somma(E[b]);V3 z;C k{0,a,b,
   ver[a],ver[b],{}};bool fa=ba&&gradi[a]>2,fb=bb&&gradi[b]>2;if(fa&&fb)return;
  vector<V3>cand;if(fa||ba&&!bb)cand={P[a]};else if(fb||bb&&!ba)cand={P[b]};else{cand={P[a],P[b],(P[a]+P[b])*.5};
    if(q.ottimo(z)&&len(z-P[a])+len(z-P[b])<3*len(P[a]-P[b]))cand.push_back(z);}
  k.e=1e30;for(V3 x:cand){D e=max(0.,q.err(x));if(e<k.e){k.e=e;k.p=x;}}k.e+=1e-9*len(P[a]-P[b]);H.push(k);};
 for(auto&e:EG)prova(e.first.first,e.first.second);
 int vive=nt;D ult=0;while(vive>bersaglio&&!H.empty()){C k=H.top();H.pop();int a=k.a,b=k.b;if(!su[a]||!su[b]||ver[a]!=k.va||ver[b]!=k.vb)continue;
   if(k.e>emax)break;
  // collegamento: i vicini comuni devono essere solo quelli dei triangoli condivisi
  set<int>na,nb;int comuni=0,cond=0;for(int t:VT[a]){bool h=false;for(int q:T[t]){if(q!=a)na.insert(q);h|=q==b;}cond+=h;}
    for(int t:VT[b])for(int q:T[t])if(q!=b)nb.insert(q);for(int q:na)comuni+=nb.count(q);if(comuni>cond)continue;
  bool ok=true;for(int s=0;s<2&&ok;s++){int x=s?b:a,y=s?a:b;for(int t:VT[x]){auto&q=T[t];if(q[0]==y||q[1]==y||q[2]==y)continue;V3 u[3],n0,n1;
    for(int i=0;i<3;i++)u[i]=P[q[i]];n0=cross(u[1]-u[0],u[2]-u[0]);for(int i=0;i<3;i++)if(q[i]==x)u[i]=k.p;n1=cross(u[1]-u[0],u[2]-u[0]);D l0=len(n0),
    l1=len(n1);if(l1<1e-13||dot(n0,n1)<.35*l0*l1){ok=false;break;}D lm=max({len(u[1]-u[0]),len(u[2]-u[1]),len(u[0]-u[2])});
    if(l1<lm*lm*.012&&l1/(lm*lm)<.5*l0/(max({len(P[q[1]]-P[q[0]]),len(P[q[2]]-P[q[1]]),len(P[q[0]]-P[q[2]])})*max({len(P[q[1]]-P[q[0]]),
    len(P[q[2]]-P[q[1]]),len(P[q[0]]-P[q[2]])})+1e-30)){ok=false;break;}}}
  if(!ok)continue;ult=k.e;
  // b entra in a
  P[a]=k.p;E[a].somma(E[b]);su[b]=0;ver[a]++;set<int>vic;for(int t:vector<int>(VT[b].begin(),VT[b].end())){auto&q=T[t];
    bool h=q[0]==a||q[1]==a||q[2]==a;if(h){viva[t]=0;vive--;for(int x:q)VT[x].erase(t);}else{for(int&x:q)if(x==b)x=a;VT[a].insert(t);}}VT[b].clear();
  vector<pair<int,int>>via,nuove;for(int q:nb){auto it=linea.find({min(b,q),max(b,q)});if(it!=linea.end()){via.push_back(it->first);
    if(q!=a)nuove.push_back({min(a,q),max(a,q)});}}for(auto&x:via){gradi[x.first]--;gradi[x.second]--;linea.erase(x);}
    for(auto&x:nuove)if(!linea.count(x)){linea[x]=1;gradi[x.first]++;gradi[x.second]++;}
  bordo[a]=bordo[a]||bordo[b];if(gradi[a]==0)bordo[a]=0;for(int t:VT[a])for(int q:T[t])if(q!=a)vic.insert(q);for(int q:vic)prova(a,q);}
 f=fopen(v[2],"wb");fwrite(&vive,4,1,f);for(int t=0;t<nt;t++)if(viva[t]){float o[9];for(int k=0;k<3;k++){V3 q=P[T[t][k]];o[k*3]=q.x;o[k*3+1]=q.y;
   o[k*3+2]=q.z;}fwrite(o,4,9,f);}for(int t=0;t<nt;t++)if(viva[t])fwrite(&M[t],4,1,f);fclose(f);
 printf("%d visibili %d finali %d errore %.3g\n",n,tenute,vive,ult);}
