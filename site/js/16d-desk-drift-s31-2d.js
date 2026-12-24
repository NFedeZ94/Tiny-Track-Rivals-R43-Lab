/* Tiny Track Rivals — Desk Drift, mappa S3.1: il disegno in 2D (`desk-d4.js` del proprietario, righe mandate a capo, testo uguale).
 * Serve in un caso solo: una gara 3D su questa mappa a cui il telefono toglie WebGL. La stessa gara prosegue in 2D, e il disegno di prima mostrerebbe
 * un'altra strada. Lo carica `ttrPalcoPrepare` insieme al palco; lo indossa e lo toglie `TTRScrivania3D.veste` (`70c-scrivania-3d.js`). */
(() => {
const S = window.TTRDeskS31, nomi = ['TTRDeskVisuals', 'TTRCircuitVisuals', 'TTREnvironmentEvents'];
const prima = Object.fromEntries([...nomi, 'TTRDeskTrack', 'TTRR45Desk'].map(n => [n, window[n]]));
Object.assign(window, { TTRDeskTrack: S.track, TTRR45Desk: S.desk });

/* Tiny Track Rivals · Desk Drift D4. Ripiani sul lato sinistro. Richiede il tracciato D4.
 * Caricare dopo 06d, 16, 16a, 16b, 19 ed eventuali C3 e B1, prima del client.
 * Le dimensioni degli oggetti provengono dal circuito. Il disegno usa il proprio generatore.
 */
(()=>{
'use strict';
const w=window,T=w.TTRDeskTrack,R=w.TTRR45Desk,base=w.TTRDeskVisuals,art=w.TTRCircuitVisuals,events=w.TTREnvironmentEvents;
if(!T||!R||!base||!art||!events||w.TTRDeskD4)return;
const {w:W,h:H}=T.world,PI=Math.PI,TAU=PI*2,ink='#10172a',brass='#ffda75';
const clamp=x=>Math.max(0,Math.min(x,1));
const lin=(c,x,y,u,v,...z)=>stops(c.createLinearGradient(x,y,u,v),z);
const rad=(c,x,y,r,u,v,q,...z)=>stops(c.createRadialGradient(x,y,r,u,v,q),z);
function stops(f,z){z.forEach((v,i)=>Array.isArray(v)?f.addColorStop(...v):f.addColorStop(i/(z.length-1),v));return f}
function brush(c,col,edge,b=1){if(col){c.fillStyle=col;c.fill()}if(edge){c.strokeStyle=edge;c.lineWidth=b;c.stroke()}}
function ellipse(c,x,y,u,v,col,e,b=1,a=0){c.beginPath();c.ellipse(x,y,u,v,a,0,TAU);brush(c,col,e,b)}
function disc(c,x,y,r,col,e,b){ellipse(c,x,y,r,r,col,e,b)}
function path(c,p,closed=true){c.beginPath();for(let i=0;i<p.length;i++)c[i?'lineTo':'moveTo'](...p[i]);if(closed)c.closePath()}
function poly(c,p,f,s,b){path(c,p);brush(c,f,s,b)}
function line(c,p,s,b=1){path(c,p,false);brush(c,null,s,b)}
function arc(c,x,y,r,a,d,s,b){c.beginPath();c.arc(x,y,r,a,d);brush(c,null,s,b)}
function box(c,x,y,u,v,r,f,s,b){c.beginPath();c.roundRect(x,y,u,v,r);brush(c,f,s,b)}
function halo(c,x,y,rx,ry,col){c.save();c.translate(x,y);c.scale(rx,ry);disc(c,0,0,1,rad(c,0,0,0,0,0,1,col,col.slice(0,7)+'00'));c.restore()}
function rng(s){return ()=>((s=(Math.imul(s,1664525)+1013904223)>>>0)/4294967296)}
function local(c,x,y,a=0){c.save();c.translate(x,y);c.rotate(a)}
function diamond(c,x,y,h,b,f,s,t){poly(c,[[x-h,y],[x,y-b],[x+h,y],[x,y+b]],f,s,t)}
function gold(c,x,y,l){return lin(c,x,y,x+l*.27,y+l,'#fff6b8','#efbd56','#b8682a','#ffdf89','#9d512d')}
function screw(c,x,y,r=3.4){
 disc(c,x,y,r+1,'#35202a');disc(c,x,y,r,gold(c,x,y-r,r*2));
 line(c,[[x-r*.55,y+r*.48],[x+r*.55,y-r*.48]],'#65361d',r*.36)
}
function grain(c,x,y,L,b,seed,amp=1){
 const rnd=rng(seed);
 c.save();c.beginPath();c.rect(x,y,L,b);c.clip();
 for(let i=0;i<b*.92;i++){
  const t=b*rnd()+y,dx=x+rnd()*L*.88,span=L*(.12+rnd()*.51);
  c.beginPath();c.moveTo(dx,t);c.bezierCurveTo(dx+span*.43,t+amp*(rnd()-.5)*8,dx+span*.55,t+amp*(rnd()-.5)*9,dx+span,t+amp*(rnd()-.5)*3);
  brush(c,null,i%3?'#3d132234':'#fff6b836',rnd()*1.25+.36)
 }c.restore()
}
const night='#182040',ivory='#fff2ca',mint='#48e2ce',red='#ff5261',taupe='#6d3838';
function label(c,s,x,y,n,col=ink,a=0){
 local(c,x,y,a);c.fillStyle=col;c.font='bold '+n+'px Arial,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(s,0,0);c.restore()
}
function shadow(c,x,y,u,v,r,k=1){
 for(let j=6;j>=1;j--)box(c,x+6*k-j*k,y+10*k-j*k*.7,u+j*2*k,v+j*2*k,r+j*k,'#220f2413');
 box(c,x+3*k,y+6*k,u,v,r,'#37172854')
}
function carbon(c,x,y,w0,h0,u=9,col=ink){
 for(let i=0;i<w0;i++)for(let j=0;j<h0;j++)if((i+j)%2===0)c.fillStyle=col,c.fillRect(x+u*i,y+u*j,u+.2,u+.2)
}
function stripes(c,x,y,b,col=ivory){
 local(c,x,y);c.scale(b,b);c.transform(1,0,-.415,1,0,0);
 for(let i=0;i<3;i++)box(c,i*12-16,-11,7,22,1,col);c.restore()
}
function desk(c){
 const W=T.world.w-T.layout.desk;
 const rand=rng(8430);
 box(c,0,0,W,H,0,lin(c,0,0,300,H,'#b8653a','#ea9b55','#feb969','#e5954c','#bf7541'));
 for(let i=0;i<13;i++){
  const y=i*196;
  box(c,0,y,W,196,0,i%3===0?'#6831340c':i%3===1?'#fffbd111':'#90472314');
  for(let n=0;n<27;n++){
   const sy=y+rand()*196,x=-1100+rand()*W;
   c.beginPath();c.moveTo(x,sy);
   for(let j=0;j<4;j++)c.bezierCurveTo(x+j*655+290,sy-19*rand(),x+j*655+390,sy+rand()*25,x+(j+1)*655,sy+rand()*8);
   brush(c,null,n%3?'#8a35441b':'#ffe3a24d',rand()*2.2+.65);
  }
  for(let j=0;j<4;j++)grain(c,-650+rand()*550+j*1010,y,1510,196,9246+i*19+j,1.9);
  if(i){line(c,[[0,y],[W,y]],'#5927333a',2.4);line(c,[[0,y+2],[W,y+2]],'#ffe59d67',1.8)}
 }
 for(let [x,y,a] of [[420,2150,.02],[1980,520,-.03],[3410,886,.08],[1038,117,.02],[523,1018,-.01],[1750,1560,.02],[2450,1600,-.08],[3140,2244,.01]]){
  local(c,x,y,a);for(let n=0;n<6;n++)ellipse(c,n*4,0,12+n*n*6,3+3*n,null,n%2?'#a5503329':'#ffefa439',2.4);c.restore()
 }
 box(c,0,0,W,H,0,rad(c,W*.46,H*.44,30,W*.48,H*.52,2180,'#ffecaa46','#ffe9b219','#893e3314','#64213258'));
 for(const [x,y,a,l] of [[0,H,-PI/2,H],[0,0,0,W],[W,0,PI/2,H],[W,H,PI,W]]){
  local(c,x,y,a);box(c,0,0,l,24,0,lin(c,0,0,0,24,'#662433','#ae4934','#feb359','#fede8d','#ae4c35','#70302e'));
  line(c,[[0,26],[l,26]],'#fbc177',2.2);line(c,[[0,35],[l,35]],'#7533377e',2);c.restore()
 }
}
// Il taccuino riporta in miniatura lo stesso percorso della gara.
function notebook(c){
 local(c,688,1090,-.13);c.scale(.69,.78);shadow(c,-8,1,511,626,26,2);
 box(c,-8,-2,507,624,24,'#202647',ink,6);box(c,0,-7,490,616,21,'#218d98',ink,4);
 for(let j=0;j<8;j++)box(c,12,8-j*4,461,582,13,j%2?'#c7a77b':'#fff1c4','#67433e',1);
 for(let j=0;j<3;j++)box(c,463,140+63*j,50,53,6,[red,brass,mint][j],night,3);
 box(c,12,-26,463,584,13,lin(c,0,0,391,555,'#fffae7','#fff6d8','#fff5d5','#efd7a7'),night,3);
 for(let i=0;i<26;i++)line(c,[[26,12+20*i],[455,12+20*i]],'#6697b457',1.45);
 for(let i=0;i<20;i++)line(c,[[65+i*20,12],[65+i*20,528]],'#88aac944',1.5);
 line(c,[[68,-22],[68,552]],'#ef6d77af',2.5);
 for(let y=9;y<538;y+=44){
  disc(c,35,y,10,'#382d41');disc(c,35,y-2,7,ink);
  for(const [d,b,col] of [[6,13,'#6b36284a'],[0,12,ink],[0,7,'#648ca6'],[-1.4,2.5,'#fff9e0']]){
   c.beginPath();c.moveTo(-11,y+10+d);c.bezierCurveTo(-31,y-13+d,0,y-26+d,35,y+d);brush(c,null,col,b)
  }
 }
 carbon(c,100,34,8,2,12,night);stripes(c,415,46,1.3,red);
 const loop=T.points.filter((q,i)=>!(i%4)).map(p=>[93+p.x*.084,72+p.y*.097]);
 path(c,loop);brush(c,null,'#21407b',6);path(c,loop.map(([x,y])=>[x+3,y-2.6]));brush(c,null,'#2865a79f',1.6);
 line(c,[[328,140],[395,140]],red,4);
 disc(c,286,261,8,red,ivory,2);

 local(c,261,410,-.11);
 for(let s of [-1,1])for(let u of [-1,1])box(c,63*s-20,48*u-9,43,20,6,night,ink,3);
 box(c,-114,-48,224,96,23,'#f75151',night,5);
 box(c,-108,-43,198,85,19,'#ff624d','#ffa04e',3);
 box(c,-75,-42,132,84,17,'#205176',night,5);
 for(let v of [-1,1])line(c,[[-62,v*40],[-50,v*27],[22,v*27],[42,v*42]],ivory,3);
 box(c,-53,-31,76,62,10,'#ff6953',night,4);disc(c,-14,0,22,ivory);label(c,'7',-14,0,35,night,PI/2);
 for(let s of [-1,1]){box(c,92,25*s-9,12,19,4,ivory,night,2);line(c,[[-142,s*28],[-180,s*28]],'#37729a',3);line(c,[[-138,s*11],[-166,s*11]],'#37729a',3)}
 c.restore();
 poly(c,[[418,557],[473,500],[473,556]],'#b89771');poly(c,[[414,554],[423,500],[473,497]],'#fff9ef','#a38366',2);
 c.restore()
}
function memo(c,x,y,a,j){
 local(c,x,y,a);c.translate(31,21);c.scale(175/239,175/212);const col=['#ffe362','#ff93ab','#abeb7a'][j],edge=['#ba7431','#bb5265','#599d59'][j];
 shadow(c,0,0,239,222,10,1.6);
 for(let n=0;n<6;n++)box(c,0,14-4*n,239,211,8,n%2?edge:ivory,night,1.65);
 box(c,0,-12,239,212,7,lin(c,0,-12,10,193,edge,col,col,'#fff2c0'),night,3.8);
 poly(c,[[193,200],[238,156],[238,199]],'#87614382');poly(c,[[193,199],[197,156],[237,156]],'#fff9b7',edge,2.8);
 local(c,117,-9,-.08);box(c,-51,-11,102,22,1,'#fff1c9a9','#ba8e6380',1.5);c.restore();
 local(c,120,96,-.09);const k='#244571';c.lineJoin='round';
 if(!j){
  for(let s of [-1,1])arc(c,s*46,-19,24,s<0?1:4,s<0?4.8:8.1,k,6);
  c.beginPath();c.moveTo(-48,-43);c.lineTo(48,-43);c.bezierCurveTo(47,45,-47,43,-48,-43);brush(c,col,k,6);
  line(c,[[0,23],[0,46],[-28,55],[28,55],[0,46]],k,6);label(c,'1',0,-11,43,k)
 }else if(j===1){
  poly(c,[[-81,-10],[72,-55],[25,57],[-10,27],[-34,40],[-32,11]],'#fff0d4',k,5);
  line(c,[[-32,11],[72,-55],[-20,18],[25,57]],k,4);line(c,[[-20,18],[-34,40]],k,4)
 }else{
  disc(c,0,7,53,null,k,6);disc(c,0,7,5,k);line(c,[[0,17],[0,-30]],k,5);line(c,[[0,7],[28,-11]],k,5);
  line(c,[[0,-46],[0,-60]],k,7);line(c,[[-12,-60],[12,-60]],k,8);line(c,[[38,-32],[44,-40]],k,7);
  for(let i=0;i<12;i++){const t=TAU*i/12;line(c,[[Math.cos(t)*39,7+Math.sin(t)*39],[Math.cos(t)*44,7+Math.sin(t)*44]],k,3)}
 }
 c.restore();c.restore()
}
function setSquare(c,x,y,a,l,h,col){
 local(c,x,y,a);c.translate(-l/2,-h/2);const border=[[0,0],[0,h],[l,h]],hole=[[32,63],[32,h-26],[l-83,h-26]];
 for(const [s,k,b,t]of [[9,'#30183456','#3820355a',4],[3,'#26768b9a',night,3.7],[0,col,'#143e58',3]]){
  c.save();c.translate(s*.56,s);path(c,border);for(const [i,p]of hole.entries())c[i?'lineTo':'moveTo'](...p);c.closePath();c.fillStyle=k;
    c.fill('evenodd');brush(c,null,b,t);c.restore()
 }
 line(c,[[3,10],[3,h-4],[l-16,h-4]],'#f3fff2',2);
 for(let i=1;i<l/9-1;i++){const a=i*9;line(c,[[a,h-4],[a,h-(i%5?10:17)]],night,1.6)}
 for(let i=1;i<h/9-1;i++)line(c,[[3,i*9],[i%5?9:17,i*9]],night,1.5);
 line(c,[[17,h-17],[17,h-31],[30,h-31],[30,h-17],[17,h-17]],'#235961',1.6);c.restore()
}
function keyboard(c){
 local(c,1318,2144);c.scale(1035/1500,356.5/311);shadow(c,-5,-7,1510,322,35,1.35);
 box(c,-4,-1,1506,311,32,'#334360',ink,6);
 box(c,0,-12,1500,303,29,lin(c,0,-14,0,290,'#8797ba','#455775','#182238','#626c91'),ink,5);
 box(c,8,-6,1484,291,23,null,'#c6d6ee',2);
 box(c,19,4,1462,266,16,'#19223c','#0c1226',4);
 const key=(x,y,l,s='',tone=0)=>{
  const palette=[['#fffdef','#ede1c5','#a89175'],['#bbd4e4','#92adc9','#425679'],['#99fff5','#48d1c9','#08747f'],['#ffa98d','#ff6058','#b53649'],
    ['#fff092','#ffc355','#bf671f']][tone];
  box(c,x,y+1,l,36,7,palette[2],ink,2.4);box(c,x+1,y-4,l-2,33,6,palette[1],ink,2);
  box(c,x+4,y-4,l-8,27,5,lin(c,x,y-4,x,y+24,palette[0],palette[1]),'#ffffff9c',1.45);
  if(s==='mark')stripes(c,x+l/2,y+10,.83,night);else if(s)label(c,s,x+l/2,y+11,s.length>1?12:16,night)
 };
 const rows=[
 [[1,'•',3],...Array.from({length:12},(_,i)=>[1,'F'+(i+1),1]),[2,'',2]],
 [...'1234567890-+'.split('').map(a=>[1,a]),[3,'←',1]],
 [[1.45,'⇥',1],...'QWERTYUIOP'.split('').map(a=>[1,a,a==='W'?2:0]),[1,'['],[1,']'],[1.55,'',1]],
 [[1.8,'',1],...'ASDFGHJKL'.split('').map(a=>[1,a,'ASD'.includes(a)?2:0]),[1,':'],[1,'*'],[2.2,'↵',3]],
 [[2.3,'↑',1],...'ZXCVBNM'.split('').map(a=>[1,a]),[1,','],[1,'.'],[1,'/'],[2.7,'↑',1]],
 [[1.4,'',1],[1.3,'',2],[1.3,'',1],[7,'mark',4],[1.4,'',1],[1.3,'',2],[1.3,'',1]]
 ];
 rows.forEach((row,i)=>{let x=30;for(const [units,s,tone]of row){key(x,16+i*42,units*65-5,s,tone);x+=65*units}});
 for(const [x,y,a] of [[0,5,'←'],[1,4,'↑'],[1,5,'↓'],[2,5,'→']])key(1034+x*55,16+y*42,50,a,2);
 for(let j=0;j<2;j++)for(let i=0;i<3;i++)key(1034+55*i,16+42*j,50,'',1);
 for(let i=0;i<3;i++)disc(c,1275+27*i,28,5,[mint,brass,red][i],ink,2);
 carbon(c,1382,16,9,2,9,'#a8b7d4');
 for(const [j,row]of [' /×–','789+','456+','123•','00.↵'].entries())for(let i=0;i<4;i++){if(j===4&&i===1)continue;
   key(1229+i*60,58+j*42,j===4&&i===0?115:55,row[i],i===3?j===4?3:1:j?0:1)}
 stripes(c,1118,132,1.32,mint);c.restore()
}
function mouse(c){
 local(c,3375,1946,-.18);c.save();c.scale(529/428,460/460);
 shadow(c,-214,-230,428,460,30,1.35);box(c,-214,-230,428,460,28,lin(c,-220,-230,0,230,'#46578b','#293862','#1b2549'),ink,5);
 c.save();c.clip();for(let j=0;j<3;j++)poly(c,[[80+j*46,-231],[113+j*46,-231],[-105+j*46,231],[-138+j*46,231]],'#121a3952');
 for(const r of [166,173,186])disc(c,0,1,r,null,'#7096ae49',3);
 carbon(c,85,157,8,3,14,'#5a729eab');c.restore();
 c.save();c.setLineDash([6,7]);box(c,-204,-220,408,440,22,null,'#9ccfda',2);c.restore();
 c.restore();c.translate(4,-32);c.scale(.682,.789);
 function shell(d,b,col,edge){
  local(c,0,d);c.scale(b,b);c.beginPath();c.moveTo(0,-153);c.bezierCurveTo(104,-153,85,-80,98,10);c.bezierCurveTo(118,127,83,151,1,151);
    c.bezierCurveTo(-85,151,-118,110,-98,10);c.bezierCurveTo(-83,-87,-106,-153,0,-153);c.closePath();brush(c,col,edge,4);c.restore()
 }
 halo(c,8,24,155,203,'#00031eed');shell(15,1.04,'#111831',ink);shell(10,1.02,'#26c8c0',night);shell(2,1.01,'#536880',ink);
 shell(-9,1,rad(c,-38,-72,5,0,-21,184,'#fffef9','#fff2d6','#d7dbe0','#8799b1','#526888'),ink);
 c.beginPath();c.moveTo(-92,-32);c.bezierCurveTo(-34,-50,28,-50,92,-32);brush(c,null,night,4);
 line(c,[[0,-159],[0,-46]],night,4);
 box(c,-17,-123,34,72,16,'#535369',ink,4);box(c,-11,-118,22,55,10,lin(c,-11,0,11,0,ink,'#515a73','#748ea2',ink),ink,2.4);
 for(let i=0;i<8;i++)line(c,[[-8,-110+i*5.8],[8,-110+i*5.8]],i%2?'#aec4cd':'#121c3a',2);
 box(c,-15,-22,30,8,4,mint,night,2.5);
 arc(c,-22,-76,57,3.54,4.59,'#ffffffc0',6);stripes(c,0,75,1.55,'#304774');c.restore()
}
// Accessori a basso profilo. Le linee di appoggio sono anche i profili di collisione.
function cords(c){
 const {wire,loop,patch}=window.TTRDeskPlay;
 function stroke(p,dx,dy,col,b,dash=[]){
  local(c,dx*.76,dy*.76);c.setLineDash(dash);line(c,p,col,b*(p===wire?.66:.76));c.restore()
 }
 stroke(wire,4,8,'#2b153638',27);stroke(wire,3,5,'#2c142b70',23);
 stroke(wire,0,0,ink,23);stroke(wire,0,0,'#183856',17);
 stroke(wire,-1,-1,'#117c83',14);stroke(wire,-2,-2,'#21d1be',10);
 c.save();c.lineCap='butt';
 stroke(wire,-1,-1,'#15455fca',15,[3,10]);
 stroke(wire,-1,-1,'#1d617585',15,[1,5.5]);
 stroke(wire,-3,-4,'#a8fff3',3,[7.8,5.2]);
 c.restore();
 local(c,3796,1787,-.18);c.scale(.79,.88);box(c,-15,-30,30,34,8,lin(c,-15,0,15,0,'#1c3554','#51708c',ink),ink,3);
 for(let i=0;i<3;i++)box(c,-13,-26+7*i,26,3,1,ink);
 box(c,-18,-6,36,9,3,mint,ink,3);c.restore();
 // USB-A, lame métallique, fiche moulée et serre-câble.
 local(c,3513,1040,0);c.scale(.76,.76);shadow(c,-78,-25,146,52,10,1.1);
 box(c,-82,-19,52,41,3,lin(c,0,-18,0,20,'#fbffff','#b0c7d7','#607595','#dce7ea'),ink,3.8);
 box(c,-82,-18,6,38,1,'#405575',ink,2);
 for(const side of [-1,1])box(c,-69,side*9-4,10,8,1,'#17243c','#cdecff',1.25);
 for(let j=0;j<4;j++)box(c,-81,-13+8*j,3,3,1,brass);
 box(c,26,-15,39,30,6,lin(c,0,-15,0,15,'#527097','#294465',ink),ink,3);
 for(let i=0;i<4;i++)line(c,[[36+i*7,-12],[36+i*7,12]],ink,3);
 box(c,-36,-26,69,55,8,'#12253c',ink,3.4);
 box(c,-36,-27,69,50,8,lin(c,0,-27,0,23,'#426183','#283e61','#17253e'),ink,2.4);
 box(c,-37,-26,9,51,3,'#25d1bc',ink,2);
 stripes(c,1,-1,1,mint);line(c,[[-21,-22],[24,-22]],'#718ca7',2);
 c.restore();
 // Un tratto di nastro abbassa il cavo sul lato esterno della curva.
 local(c,...patch,.596);
 poly(c,[[-38,-32],[39,-31],[36,33],[-37,33]],'#3f172f46');
 poly(c,[[-38,-35],[38,-35],[35,-26],[38,-16],[36,33],[-39,33],[-35,20]],lin(
   c,0,-35,0,33,'#f9b832','#ffe276','#ffe76d','#fff398','#d6882e','#ffd245','#ffe181'),'#5c3229',2.6);
 line(c,[[-33,-30],[33,-30]],'#fffac4',3);
 for(let i=-1;i<=1;i++)poly(c,[[i*18-9,7],[i*18-1,-9],[i*18+7,-9],[i*18-1,7]],'#422b32');
 c.restore();
 stroke(loop,3,6,'#36182744',17);stroke(loop,1,3,'#481c2f80',15);
 stroke(loop,0,1.5,ink,15);stroke(loop,0,1,'#96243b',11);
 stroke(loop,0,-1,'#fa454b',9);stroke(loop,-1.3,-3,'#ffb283',2.6);
 stroke(loop,-1.7,-3.3,'#fff0c1',1.55,[24,103]);
}
// Rotolino con un lembo sollevato e il nucleo in cartone.
function tapeRoll(c,o){
 local(c,o.x,o.y);c.lineJoin='round';c.lineCap='round';
 halo(c,3,10,48,46,'#3b122d95');
 local(c,0,0,o.a);
 poly(c,[[26,-13],[45,-4],[42,0],[44,6],[39,8],[42,14],[25,10]],'#ffda46',ink,3);
 line(c,[[31,-6],[40,-3]],'#fff2a1',3);c.restore();
 function rim(y,r1,r2,fill,s,b){
  c.beginPath();c.arc(0,y,r1,0,TAU);c.moveTo(r2,y);c.arc(0,y,r2,0,TAU,true);brush(c,fill,s,b)
 }
 rim(4,33,13,lin(c,-32,0,32,0,'#312459','#8659b2','#552c97','#251c4a'),ink,3.5);
 rim(-1,22,13,lin(c,0,-19,0,11,'#432136','#85513f','#e3ae63','#f8df99'),ink,2.1);
 rim(-5,33,18,lin(c,-25,-31,30,17,'#fff590','#ffca38','#f48921'),ink,3);
 rim(-5,30,22,lin(c,-26,-29,26,17,'#9566e0','#6434b1','#402068'));
 rim(-5,20,17,'#fff8dd',ink,1.2);
 for(let j=0;j<9;j++){
  local(c,0,-5,o.a+j*TAU/9);
  poly(c,[[-4,-30],[1,-30],[5,-22],[0,-22]],j===0?'#ec547a':'#ffeea1');c.restore()
 }
 arc(c,0,-5,31,3.52,4.87,'#ffffb8',2.3);arc(c,0,-5,19,.78,1.99,'#fff8d5',2);
 c.restore()
}
function stationery(c,o){
 if(o.type==='desk-tape')return tapeRoll(c,o);
 const u=o.len,v=o.w,x=-u/2,y=-v/2;
 local(c,o.x,o.y,o.a);c.lineJoin='round';c.lineCap='round';const r=Math.min(10,v*.245);
 shadow(c,x,y,u,v,r,Math.min(v*.014,1));
 if(o.type==='desk-pencil'){
  const t=v*1.67,e=x+t,b=-x-v*1.57;
  poly(c,[[x,0],[e,y],[b,y],[b,-y],[e,-y]],'#f3d09f',ink,3.3);
  poly(c,[[x,0],[e,0],[e,-y]],'#b56e47');poly(c,[[x,0],[x+t*.34,y*.34],[x+t*.34,-y*.34]],night);
  for(let i=0;i<3;i++){let p=y+i*v/3;poly(c,[[e,p],[b,p],[b,p+v/3],[e,p+v/3],[e-v*.24,p+v/6]],['#fff683','#ffb920','#c56a21'][i])}
  line(c,[[e+6,y+3],[b,y+3]],'#fffdb0',2.4);
  for(let i=0;i<3;i++)line(c,[[b-14-i*9,y+v*.32],[b-21-i*9,y+v*.68]],night,3);
  box(c,-x-v*.85,y,v*.85,v,6,lin(c,0,y,0,-y,'#ffc4ac','#f57377','#bc3a53'),night,2.5);
  box(c,b,y,v*.79,v,2,lin(c,0,y,0,-y,'#6f7995','#ffffff','#b0d1db','#566480'),night,2);
  for(let i=0;i<3;i++)box(c,b+4+i*v*.21,y+2,1.8,v-4,0,'#26233f85')
 }else if(o.type==='desk-eraser'){
  box(c,x,y+3,u,v,r,'#ba655c',ink,3);box(c,x,y-3,u,v,r,lin(c,0,y,0,-y,'#ffded4','#ff9e92','#f36971'),ink,2.6);
  box(c,x+u*.25,y-4,u*.55,v+6,3,lin(c,0,y,0,-y,'#6bdeed','#3261ae','#14336e'),night,2.7);
  box(c,x+u*.28,y,u*.49,v*.11,1,'#fae69e');box(c,x+u*.28,-y-9,u*.49,3,1,mint);
  stripes(c,u*.025,-2,Math.min(v*.014,u*.008));
  for(let i=1;i<=3;i++)line(c,[[x+u*.055*i,0],[x+u*.055*i+1,-y*.48]],'#87333f95',1.3)
 }else if(o.type==='desk-highlighter'){
  box(c,x,y+4,u,v,r,'#606427',ink,3.5);box(c,x,y-3,u,v,r,lin(c,0,y,0,-y,'#fcffbf','#d7fa35','#a2d413','#53730d'),ink,3.5);
  box(c,x+u*.28,y+4,u*.67,v*.16,r,'#ffffc0c7');
  box(c,x,y-5,u*.3,v+4,r,lin(c,0,y,0,-y,'#7689a4','#29395a','#101d37'),ink,3);
  box(c,x+8,y+7,u*.27,v*.23,r,'#475f7a',ink,2);line(c,[[x+14,y+11],[x+u*.22,y+11]],'#a7bdc8',2.5);
  box(c,x+u*.315,y-2,6,v-3,1,ink);
  for(let i=0;i<5;i++)line(c,[[-x-11-6*i,y+14],[-x-11-6*i,-y-15]],'#52751d',2.4);
  stripes(c,19,1,1.2,night)
 }else{
  if(!o.movable){
   box(c,x,y+4,u,v,6,'#414765',ink,3.5);
   box(c,x,y-3,u,v,6,lin(c,0,y,0,-y,'#fbffff','#7d9bb8','#e6fff6','#738398'),ink,3);
   box(c,x+3,y+1,u-6,21,5,'#23304c',ink,1.5);
   disc(c,x+11,y+12,7,ink,'#ccf4ef',1.7);
   poly(c,[[x+19,y+4],[-x-4,y+4],[-x-7,-3],[x+14,-5]],lin(c,0,y+4,0,-3,'#adc6ce','#f8fffb','#7294ab'),ink,1.8);
   line(c,[[x+17,-6],[-x-7,-4]],'#fffdee',2);screw(c,7,-12,5.1);
   for(let j=0;j<7;j++)line(c,[[x+7+6.6*j,4],[x+7+6.6*j,13]],'#41425b',3);
   c.restore();return
  }
  box(c,x,y+4,u,v,6,'#196276',ink,3);box(c,x,y-2,u,v,6,lin(c,0,y,0,-y,'#75fcec','#0ca69e','#12536d'),ink,3);
  box(c,x+5,y+5,u-10,v*.5,4,night,night,1.5);disc(c,x+11,y+14,6,ink,'#c2fff2',1.4);
  poly(c,[[-9,y+5],[-x-5,y+5],[-x-6,2],[-13,-1]],'#e5ece8',night,1.2);screw(c,7,-8,4);
  for(let i=0;i<6;i++)line(c,[[x+8+i*5,6],[x+8+i*5,12]],night,2)
 }
 c.restore()
}
function paper(c,o){
 local(c,o.x,o.y,o.a);const x=o.rx,y=o.ry;
 box(c,-x+5,-y+6,x*2,y*2,4,'#53203865');
 box(c,-x,-y,x*2,y*2,3,lin(c,0,-y,22,y,'#fff9e6','#fff4d8','#e5cfa5'),taupe,1.8);
 for(let i=14;i<y*2-4;i+=12)line(c,[[9-x,i-y],[x-11,i-y]],'#759fbb',1.25);
 line(c,[[24-x,-y],[24-x,y]],'#d66068',1.7);
 poly(c,[[x-24,y],[x,y-22],[x,y]],'#cea76c');poly(c,[[x-24,y],[x-21,y-20],[x,y-22]],'#ffffeb','#ba9873',1.4);
 c.restore()
}
function clip(c,o,i){
 local(c,o.x,o.y,o.a);const col=i%13===1?'#e6535a':i%11===5?'#16aaa8':'#abb9c5';
 for(const [dy,dx,width,k]of [[3.5,2.4,6.6,'#48233177'],[0,0,6.3,ink],[-.25,0,3.8,col],[-1.3,-.25,1.55,'#ffffea']]){
  local(c,dx,dy);c.beginPath();c.moveTo(11,8.5);c.lineTo(-12,8.5);c.bezierCurveTo(-24,8.5,-24,-9.6,-12,-9.6);c.lineTo(13,-9.6);
  c.bezierCurveTo(23,-9.6,23,3,13,3);c.lineTo(-10,3);c.bezierCurveTo(-16,3,-16,-4,-10,-4);c.lineTo(8,-4);brush(c,null,k,width);c.restore()
 }c.restore()
}
function road(c){
 T.papers.forEach(o=>paper(c,o));T.clips.forEach((o,i)=>clip(c,o,i));
 const p=T.point(0);local(c,p.x,p.y,T.tangent(0));
 box(c,-23,-121,46,242,3,ivory,ink,3);carbon(c,-20,-120,2,12,20);
 for(let v of [-1,1])box(c,-27,121*v-4,54,8,2,brass,ink,2.3);c.restore()
}
function rulerSurface(c,l,b,long){
 const x=-l/2,y=-b/2;
 box(c,x,y,l,b,2,lin(c,x,y,x,-y,'#ffc752','#ffe994','#ffcf58','#ffc043','#ffa226'),ink,3.4);
 grain(c,x+3,y+4,l-6,b-8,718,.55);
 for(const side of [-1,1]){
  const h=side*(b/2-4);
  line(c,[[x+2,h],[-x-2,h]],side<0?'#fff5b0':'#b76826',2.4);
  const step=long?4.6:6;
  for(let i=0;i<=(long?100:(l-26)/step);i++){
   const k=(long?-230:x+13)+i*step,len=(i%5?7:15)*(long?1.52:.81);
   line(c,[[k,h],[k,h-side*len]],i%5?'#543827':night,i%5?1.2:2);
   if(long&&!(i%5)&&side<0)label(c,i/5,k,h+36,14,night)
  }
 }
 if(!long)for(let s of [-1,1]){box(c,s*(l*.5-10)-5,y+2,10,b-4,1,night);for(let n of [-1,1])screw(c,s*(l*.5-10),b*.31*n,3.6)}
 else{
  for(const s of [-1,1]){
   const h=s*(b/2-22);box(c,x+4,h-9,15,18,3,night);screw(c,x+11,h,5);box(c,-x-19,h-9,15,18,3,night);screw(c,-x-11,h,5)
  }


  box(c,-49,-14,98,28,14,'#dc861f70','#ae641f',1.5);stripes(c,0,0,.8,'#9b5626')
 }
}
// Three independent spans above a continuous floor. All top faces use the physical footprints.
function floor(c,G){
 const r=rng(174),u=G.desk;
 box(c,0,0,u,H,0,lin(c,0,0,u,H,'#151931','#373750','#424361','#222644'));
 c.save();c.beginPath();c.rect(0,0,u,H);c.clip();c.rotate(.17);
 for(let i=-1;i<13;i++){
  const x=i*122;
  for(let y=-1090-r()*600;y<2800;){
   const b=640+Math.floor(r()*430);
   box(c,x,y,122,b,2,r()>.46?'#19193937':'#a0a9ce0d','#0d0f246f',4);
   line(c,[[x+3,y+3],[x+3,y+b-4]],'#aaaac12a',2);
   for(let j=0;j<14;j++){
    const v=x+6+r()*110;
    line(c,[[v,y+15],[v+r()*3,y+b*.6],[v,y+b-9]],'#abb1de09',r()*4)
   }
   y+=b
  }
 }
 c.restore();
 box(c,u-221,0,221,H,0,lin(c,u-221,0,u,0,'#1d103900','#12152e45','#070920e5'));
 box(c,u-13,0,26,H,3,lin(c,u-11,0,u+4,0,'#36182b','#7c3a2f','#bf623a'),ink,3);
 for(const s of R.solids.slice(1)){
  const x=s.x-s.l/2,y=s.y-s.w/2;
  for(let i=12;i>0;i--)box(c,x+26-i*5,y+106-i*5,s.l+i*10,s.w+i*10,s.r+6*i,'#05062212')
 }
}
function pad(c,s,n){
 const x=s.x-s.l/2,y=s.y-s.w/2,u=s.l,h=s.w,C=s.r;
 for(const d of [54,u-60]){
  halo(c,x+d+19,y+h+135,121,50,'#060725f2');
  local(c,x+d,y+h-48);c.transform(1,0,.115,1,0,0);
  box(c,-23,0,46,186,8,lin(c,-23,0,23,0,'#0c1834','#366989','#82c6c6','#366586','#122036'),ink,5);
  box(c,-24,145,48,38,7,'#242f4d',ink,4);box(c,-22,151,44,7,2,'#44aaa6');
  c.restore()
 }
 local(c,x,y);
 for(let [d,fill]of [[46,ink],[40,'#203853'],[34,'#277a8b'],[28,'#19405b'],[21,'#633c38'],[12,'#b67e50']])
  box(c,0,d,u,h,C,fill,ink,d===46?6:1);
 box(c,0,0,u,h,C,lin(c,0,0,u,h,'#4ab6be','#164f67','#2c6681','#102640'),ink,5);
 box(c,6,6,u-12,h-12,C-4,null,'#83ecdf',2.4);
 box(c,16,16,u-32,h-32,C-12,lin(c,0,0,75,h,'#cc814c','#fac581','#ffcf89','#f0b666','#cd7c45'),ink,4);
 c.save();c.clip();
 for(let i=0;i<5;i++){
  const sy=i*h/5;
  box(c,0,sy,u,h/5,0,i%3===0?'#ab532719':i%3===1?'#fff5b516':'#bb783016');
  grain(c,0,sy,u,h/5,8372+n*9+i,1.3);
  line(c,[[0,sy],[u,sy]],'#b457353e',2.4);
  line(c,[[0,sy+3],[u,sy+3]],'#fffdb27a',2)
 }
 c.restore();
 box(c,21,21,u-42,h-42,C-15,null,'#fff0ac',3);
 for(let a of [42,u-42])for(let b of [42,h-42]){
  disc(c,a,b,11,'#aa6549','#61372b',1.8);screw(c,a,b,8.4)
 }
 // A recessed pull and its fasteners are on the vertical face.
 box(c,96,h+12,98,27,6,'#162638',ink,3);
 box(c,102,h+13,86,17,5,lin(c,0,h+13,0,h+32,'#99d6d5','#507695','#142847'),ink,2);
 for(let i of [113,177])screw(c,i,h+21,4);
 c.restore();
}
function spine(c,s){
 const x=-s.l/2,y=-s.w/2,w=s.l,h=s.w;
 local(c,s.x,s.y);
 shadow(c,x,y,w,h,7,1.2);
 box(c,x+6,y+14,w,h,7,'#68332d',ink,4.8);
 box(c,x+2,y+7,w,h,7,'#b5633c',ink,3.8);
 box(c,x,y,w,h,6,lin(c,x,0,-x,0,'#cb7439','#fac67b','#efac65','#ffd68a','#ca7540'),ink,4);
 local(c,0,0,PI/2);grain(c,y+3,x+4,h-6,w-8,2380,1.7);grain(c,y+4,x+4,h-8,w-8,5461,3.8);c.restore();
 for(let side of [-1,1]){
   const X=side*39;
   line(c,[[X,y+48],[X,-y-48]],'#9a421d4a',2);
   line(c,[[X+2,y+48],[X+2,-y-48]],'#fff9c646',2);
 }





 for(const sign of [-1,1]){
  const X=sign*(w/2-9);
  line(c,[[X,y+3],[X,-y-3]],'#fff3bd',3);
  line(c,[[X-sign*5,y+3],[X-sign*5,-y-3]],'#8f482b8f',2)
 }
 for(const sign of [-1,1]){
  const cy=sign*(h/2-25);
  box(c,x+1,cy-21,w-2,42,5,lin(c,x,0,-x,0,'#273b52','#528c94','#9fe8de','#377a89','#263556'),ink,3.6);
  box(c,-31,cy-16,62,32,5,night,ink,2);
  for(let n of [-1,1]){
   screw(c,55*n,cy,7.8);

  }
 }
 c.restore()
}
// Binder clips stand on the main desk edge. Their wire arms stay clear of the wooden strip.
function binder(c,X,Y,n){
 local(c,X,Y);
 shadow(c,-5,-63,108,126,9,1.12);
 for(const side of [-1,1]){
  for(const [w,col,d] of [[15,ink,1],[9,'#94aec4',0],[3,'#f1ffff',-2]]){
   c.beginPath();c.moveTo(20,side*47+d);c.lineTo(-86,side*36+d);
   c.bezierCurveTo(-130,side*33+d,-132,side*20+d,-132,d);
   brush(c,null,col,w)
  }
 }
 box(c,-12,-55,114,122,10,'#101d44',ink,4);
 box(c,-12,-65,114,120,9,lin(c,-14,0,102,0,'#14306f','#397eed','#1951c7','#16285c'),ink,4);
 for(let j of [-1,1]){
  box(c,15,j*53-10,91,19,6,lin(c,0,j*53-10,0,j*53+9,'#91ccff','#2e75e3','#182555'),ink,3);
  disc(c,91,j*53,6,'#0e1842',ink,2)
 }
 box(c,-5,-53,18,96,6,'#1a3474',night,2);line(c,[[0,-46],[0,38]],'#8bd7fd',3);
 stripes(c,56,0,.91,n?'#ffab88':'#62f2de');c.restore()
}
function drawingKit(c){
 // A compass and a pencilled arc echo the bend, clear of the driving line.
 local(c,3200,1081,-.114);c.scale(.65,.65);
 shadow(c,-222,-292,444,584,6,2);
 box(c,-224,-288,448,587,5,'#adc6ce',night,4);
 box(c,-222,-299,444,584,5,lin(c,0,-300,70,280,'#fffbe5','#fdf8e0','#efe3c1'),night,4);
 for(let k=-10;k<=10;k++)line(c,[[k*20,-288],[k*20,274]],k%5?'#2a779431':'#4383ab77',1.45);
 for(let k=-14;k<=13;k++)line(c,[[-211,k*20],[211,k*20]],k%5?'#2a779431':'#4383ab77',1.45);
 for(let i of [-1,1]){
  local(c,-162*i,-270*i,-.65);
  box(c,-66,-18,132,36,2,'#e8bf77cc','#a3805990',2);
  for(let k=-60;k<66;k+=20)line(c,[[k,-16],[k,15]],'#fbe5a47f',3);c.restore()
 }
 local(c,-82,102);
 for(let j of [133,201,232])arc(c,0,0,j,-2.0,.48,j===201?'#265484':'#59768a86',j===201?4:2);
 c.save();c.setLineDash([12,9]);line(c,[[0,0],[185,-178]],'#32547a',2.5);
 line(c,[[0,-276],[0,130]],'#32547a',2);c.restore();
 for(let a=-1.85;a<=.45;a+=PI/12){
  local(c,0,0,a);line(c,[[194,0],[210,0]],'#2a4d76',3);c.restore()
 }
 line(c,[[-19,0],[19,0]],night,2.7);disc(c,0,0,7,'#cb3f46');
 c.restore();
 const hinge=[-12,-174],steel=lin(c,-20,0,20,0,'#416984','#92cbd1','#e6fff6','#88aebb','#466181');
 for(let s of [-1,1]){
  const dx=s<0?-70:126,dy=s<0?276:228,l=Math.hypot(dx,dy);
  local(c,...hinge,-Math.atan2(dx,dy));
  shadow(c,-13,15,28,l-20,6,.86);
  poly(c,[[-14,12],[14,12],[12,l-55],[0,l],[-13,l-55]],steel,ink,4);
  box(c,-18,14,36,l*.61,8,lin(c,-19,0,18,0,'#b82745','#fa4952','#ffa973','#ef3c47','#991f37'),night,3.8);
  box(c,-16,l*.575,32,55,6,steel,ink,4);
  if(s>0){
   box(c,-9,l-61,18,43,3,'#ec8e21',night,3);
   poly(c,[[-9,l-18],[9,l-18],[0,l]],'#fbd27c',ink,2.5)
  }
  disc(c,0,l*.69,10,night,ink,2);screw(c,0,l*.69,7);
  c.restore()
 }
 local(c,...hinge,.1);
 box(c,-11,-68,22,57,6,night,ink,4);
 for(let y=-64;y<-30;y+=7)line(c,[[-8,y],[8,y]],'#65babf',2.6);
 disc(c,1,5,39,night,ink,4);disc(c,0,0,34,'#f7494e',ink,3);
 arc(c,0,0,27,PI,PI*1.67,'#ffa280',4);disc(c,0,0,18,steel,ink,3);screw(c,0,0,11);
 c.restore();carbon(c,-185,211,8,3,12,'#38607b');c.restore()
}
function crossingRuler(c,s,dir){
 const b=s.w,l=s.l,x=-l/2,y=-b/2,tint=dir===-1?'#37dbca':'#ff7160';
 local(c,s.x,s.y);
 for(let i=5;i>0;i--)box(c,x-2*i,y+9-i,l+4*i,b+3*i,9,'#190d271a');
 box(c,x,y+11,l,b,5,'#873f2a',ink,4);
 box(c,x,y+7,l,b,5,'#cc7526',ink,3);
 box(c,x,y,l,b,5,lin(c,0,y,0,-y,'#ffc038','#ffe37e','#ffeb9c','#ffcd48','#ffb22a'),ink,4);
 grain(c,x+3,y+4,l-6,b-8,718,.49);
 for(let v of [-1,1]){
  const edge=(b/2-5)*v;
  line(c,[[x+4,edge],[-x-4,edge]],v===-1?'#ffffbf':'#b76826',2.6);
  for(let n=0;n<=70;n++){
   const k=(n-35)*4.6,major=n%5===0,len=major?16:n%2?7:10;
   line(c,[[k,edge],[k,edge-v*len]],night,major?2.45:1.55);
   if(major&&v<0)label(c,n/5,k,edge+27,15,night)
  }
 }
 for(const v of [-1,1]){
  const q=(l/2-25)*v;
  box(c,q-21,y+2,42,b-4,4,lin(c,0,y,0,-y,'#405978','#182342','#0f1730','#354763'),ink,2.6);
  box(c,q-18*v-2,y+7,4,b-14,1,tint);
  for(const z of [-1,1])screw(c,q,b*.34*z,6);

 }





 c.restore()
}
function drawCrossing(c){
 const g=T.layout;
 floor(c,g);
 c.save();c.beginPath();c.rect(g.desk,0,W-g.desk,H);c.clip();c.translate(g.desk,0);desk(c);c.restore();
 pad(c,R.solids[1],0);pad(c,R.solids[2],1);spine(c,R.solids[3]);
 for(const s of R.solids)if(s.type==='ruler')crossingRuler(c,s,s.id==='ruler-a'?-1:1);
 binder(c,g.desk,925,0);binder(c,g.desk,1536,1);
 drawingKit(c)
}

const projection=()=>w.TTRCameraLab?.tilted?(w.TTRCameraLab.heightFactor??.342)/(w.TTRCameraLab.factor||1):.18;
function lift(t){return art.bridgeSurfaceHeight('desk-ruler',t)*projection()}
function deck(c,b){
 const Q=T.shortcutPoint(1),l=T.shortcutLength,h=T.bridgeHalf,L=.17*l,F=.82*l,d=lift(.5);
 local(c,Q.x,Q.y,T.shortcutTangent()-Math.PI);
 shadow(c,L,-h,F-L,2*h,5,1.3);
 for(let j of [L,F]){
  box(c,j-22,-h-9,44,2*h+25,6,lin(c,j-22,0,j+22,0,'#233a56','#4e8391','#16344c'),ink,3);
  box(c,j-16,h-9,32,17,3,mint,night,2);screw(c,j,h+3,4)
 }
 c.restore();
 if(!b)return;
 local(b,Q.x,Q.y,T.shortcutTangent()-Math.PI);
 poly(b,[[0,h],[L,h-d],[F,h-d],[l,h],[l-3,h+7],[F,h-d+10],[L,h-d+10],[3,h+7]],'#a05b2b',ink,3);
 // Tre sezioni disegnate da sinistra a destra per mantenere leggibili le cifre.
 for(let [x,z,r,s]of [[0,L,0,d],[L,F,d,d],[F,l,d,0]]){
  b.save();b.beginPath();b.rect(x-.35,-h-d-5,z-x+.7,h*2+d+10);b.clip();
  b.translate(x,-r);b.transform(1,(r-s)/(z-x),0,1,0,0);b.translate(l/2-x,0);rulerSurface(b,l,h*2,true);b.restore()
 }
 for(const x of [L,F]){
  box(b,x-8,-h-d,16,h*2,2,lin(b,x-8,0,x+8,0,'#112538','#47b3ba','#cffaff','#3f8196','#132c4c'),ink,2.4);
  for(const v of [-1,1])screw(b,x,v*(h-12)-d,4.6)
 }
 b.restore()
}
function render(c,b){
 c.save();c.lineCap='round';c.lineJoin='round';if(b){b.save();b.clearRect(0,0,W,H);b.lineJoin='round';b.lineCap='round'}
 drawCrossing(c);local(c,T.layout.dx,0);notebook(c);memo(c,473,96,-.105,0);memo(c,1650,190,.1,1);memo(c,3412,221,.11,2);
 keyboard(c);mouse(c);setSquare(c,927,185,.12,249,150,'#71e6e2b9');setSquare(c,2260,1060,-.46,245,190,'#bdf489ce');
 c.restore();road(c);cords(c);for(const o of T.objects)stationery(c,o);deck(c,b);
 if(b)b.restore();c.restore()
}
// Gli eventi restano sincronizzati con le zone di contatto, anche durante il ritiro.
function spill(c,z,t){
 if(z.rx<.2||z.ry<.2)return;
 local(c,z.x,z.y,z.a);c.scale(z.rx/90,z.ry/49);
 const p=[];for(let i=0;i<80;i++){
  const a=i/80*TAU,k=1+.026*Math.sin(7*a+.7*t)+.028*Math.cos(4*a)+.016*Math.sin(13*a);
  p.push([89*Math.cos(a)*k,48*Math.sin(a)*k])
 }
 path(c,p);brush(c,rad(c,-23,-10,1,0,0,91,'#4240d8','#3627aa','#171869','#111239'),ink,3.8);
 c.save();c.clip();ellipse(c,0,6,89,44,null,'#8396ff9e',3.3);
 c.beginPath();c.moveTo(-76,-5);c.bezierCurveTo(-59,-51,-7,-41,18,-35);c.bezierCurveTo(-17,-34,-48,-28,-76,-5);brush(c,'#909fffae');
 const u=3*Math.sin(t*1.35);
 ellipse(c,-34+u,-25,19,3.3,'#daffff',null,0,-.24);disc(c,-8+u,-28,3.4,'#c7e9ff');
 ellipse(c,39,-6,32,14,null,'#8485ff61',1.8);
 ellipse(c,38,-8,17+u,6+u*.36,null,'#86a0fda3',1.6);ellipse(c,37,-9,4,2,'#b3d4ff');
 ellipse(c,-17,16,24,7,'#17104b59');ellipse(c,-43,27,8,2.4,'#676eff');c.restore();
 for(const [x,y,r]of [[84,21,5],[-77,-32,4],[-87,19,4],[63,-36,3],[-66,37,2],[90,-14,2]]){
  disc(c,x,y,r,'#20237d',night,1.4);disc(c,x-1,y-1,r*.35,'#c5efff')
 }
 c.restore()
}
function crumple(c,z){
 local(c,z.x,z.y);c.scale(z.r/28,z.r/28);
 halo(c,5,7,40,30,'#3715299f');ellipse(c,2,7,25,20,'#280f254f');
 c.translate(0,-4);c.rotate(z.a+z.roll*1.95);
 const p=[[-27,-6],[-19,-19],[-9,-21],[-2,-28],[12,-24],[19,-15],[27,-7],[25,7],[20,18],[6,26],[-6,24],[-20,18],[-25,7]];
 poly(c,p,'#fff5cf',night,3.4);
 const u=6*Math.sin(z.roll*3),v=4*Math.cos(z.roll*2);
 const pts=p.concat([[u,v],[-16,4],[12,11],[9,-14],[-8,-10]]);
 for(
   const [ids,col]of [[[0,1,14],'#e1cfb8'],[[1,2,17,14],'#fffef1'],[[2,3,16,17],'#f3d9aa'],[[4,5,16],'#a2aab8'],
    [[5,6,13,16],'#e4d3bc'],[[6,7,8,15],'#c1af9a'],[[8,9,10,15],'#b3a5a9'],[[10,11,14,15],'#ead4ad'],[[11,12,0,14],'#a8aaa4'],
    [[14,17,13],'#fffdec'],[[13,15,14],'#fef4d4'],[[13,16,6,15],'#fffefa']])poly(
   c,ids.map(i=>pts[i]),col,'#7668816f',.94);
 line(c,[[-14,2],[u,v],[9,-14]],'#7a7293',1.4);line(c,[[0,18],[12,11],[19,12]],'#b99070',1.4);c.restore()
}
function eventArt(c,s){
 if(s?.track!==T.id||!s.active?.def)return events.draw(c,s);
 const d=s.active.def,z=events.zone(s),t=s.elapsed-s.active.at;
 if(!['ink','paper'].includes(d.kind))return events.draw(c,s);
 if(!z){
  if(t>=d.warning)return;
  const ball=d.kind==='paper',shift=ball?(d.side||1)*d.travel:0;
  local(c,d.x+Math.sin(d.a)*shift,d.y-Math.cos(d.a)*shift,d.a);
  c.globalAlpha*=.7+.23*Math.sin(t*11);
  const x=ball?d.r+6:d.rx,y=ball?d.r+6:d.ry;
  c.setLineDash([12,7]);ellipse(c,0,0,x,y,null,night,5.6);ellipse(c,0,0,x,y,null,'#ffec70',3.4);c.setLineDash([]);
  disc(c,0,0,13,'#ffdc52',night,2);label(c,'!',0,.5,20,ink,-d.a);c.restore();
 }else if(z.kind==='ink')spill(c,z,t);
 else crumple(c,z)
}
const enhanced=Object.freeze({get ready(){return Promise.resolve(true)},render,stationery});
const visual=Object.freeze({...art,
 bridgeVisualActive:d=>d===T||art.bridgeVisualActive(d),
 bridgeVisualLift:(d,p)=>d===T?lift(T.shortcutNearest(p).t):art.bridgeVisualLift(d,p),
 drawProjectedBridgeOil(c,d,o,clock,draw){
  if(d!==T)return art.drawProjectedBridgeOil(c,d,o,clock,draw);
  const section=[0,.18,.83,1],p=(t,side)=>{const a=T.shortcutPoint(t);return [a.x,a.y+side*T.bridgeHalf-lift(t)]};
  c.save();path(c,section.map(t=>p(t,-1)).concat(section.reverse().map(t=>p(t,1))));c.clip();
  c.translate(0,-lift(T.shortcutNearest(o).t));draw(c,o,clock);c.restore();return true
 }
});

// Positions are defined along the new lap. All hazard footprints stay on the main surface.
function create(r,props,random){
 const state=events.create(r,props,random);
 if(state?.track!==T.id)return state;
 const ink={.16:.137,.21:.072,.46:.46,.585:.51,.685:.566,.785:.942,.885:.055};
 const paper={.12:.088,.27:.445,.39:.483,.55:.548,.67:.411,.82:.916,.91:.972};
 for(const d of state.defs){
   const relocated=(d.kind==='ink'?ink:paper)[d.p];if(!relocated)continue;
   const side=d.kind==='ink'?([.21,.585,.785,.885].includes(d.p)?57:-57):0;
   const q=T.point(relocated),a=T.tangent(relocated);
   Object.assign(d,{p:relocated,a,x:q.x-Math.sin(a)*side,y:q.y+Math.cos(a)*side});
 }
 return state
}
w.TTRDeskVisuals=enhanced;w.TTRCircuitVisuals=visual;
w.TTREnvironmentEvents=Object.freeze({...events,create,draw:eventArt});
w.TTRDeskD4=Object.freeze({render,stationery,art,events,lift,drawCrossing});
})();

window.TTRDeskS31Veste = Object.freeze(Object.fromEntries(nomi.map(n => [n, window[n]])));
Object.assign(window, prima);
})();
