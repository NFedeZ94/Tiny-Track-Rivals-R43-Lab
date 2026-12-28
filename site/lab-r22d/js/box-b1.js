/* Tiny Track Rivals | Box di Biliardo B1 | rendering additivo per il client.
 * Le grandezze sono in unità di gioco. Le ombre proiettate non sono collisori.
 * Caricare dopo i moduli 15, 15a, 15b, 19, 22 e prima del client.
 */
(()=>{
'use strict';
const w=window,T=w.TTRBoxTrack,base=w.TTRBoxVisuals,art=w.TTRPropArt,events=w.TTREnvironmentEvents;
if(!T||!base||!art||w.TTRBoxB1)return;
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
// Tracciati storici ricavati dal modulo grafico originale di Box.
const chalkContours=[[[548.67,1393.99],[650.57,1395.44],[741.84,1395.92],[821.93,1395.51],[902.22,1393.97],[938.36,1392.55],[984.88,1389.78],[1152.96,
 1377.12],[1206.53,1374.67],[1248.84,1374.01],[1290.94,1374.7],[1333.98,1376.57],[1524.66,1389.48],[1606.32,1393.19],[1867.9,1397.11],[1926.27,
 1396.95],[1973.46,1395.8],[2021.48,1393.21],[2058.91,1389.74],[2097.72,1384.27],[2127.26,1378.29],[2153.45,1371.12],[2168.0,1366.15],[2182.61,
 1360.38],[2197.11,1353.83],[2211.45,1346.44],[2229.91,1335.44],[2252.55,1319.28],[2269.19,1305.14],[2288.77,1285.45],[2302.53,1269.15],[2318.48,
 1246.93],[2329.06,1229.6],[2343.08,1202.2],[2354.45,1174.39],[2363.47,1146.14],[2370.28,1118.06],[2372.42,1106.99],[2374.8,1089.71],[2375.99,
 1071.55],[2375.55,1047.21],[2372.35,1019.62],[2368.35,999.27],[2364.35,983.7],[2359.75,968.89],[2350.37,944.05],[2337.47,916.6],[2328.06,899.65],
 [2313.59,877.24],[2301.85,861.44],[2284.25,840.9],[2268.14,824.92],[2251.99,811.51],[2234.5,799.82],[2217.95,790.92],[2202.38,783.98],[2176.96,
 774.87],[2160.29,769.97],[2134.91,763.66],[2047.21,745.64],[2029.95,741.3],[2016.61,736.93],[2014.58,730.31],[2013.54,722.03],[2014.31,707.99],
 [2017.89,694.55],[2022.93,684.72],[2024.86,682.92],[2033.92,677.38],[2056.69,666.49],[2128.77,637.41],[2164.39,621.77],[2186.82,610.53],[2199.34,
 603.58],[2225.12,587.17],[2243.04,573.44],[2255.36,562.55],[2265.67,552.46],[2284.33,532.48],[2309.29,502.58],[2324.79,482.34],[2345.83,452.67],
 [2366.28,421.42],[2379.36,399.88],[2392.64,376.5],[2404.93,352.94],[2415.59,330.04],[2423.16,310.99],[2426.74,300.3],[2431.8,279.82],[2433.38,
 270.57],[2434.02,261.21],[2433.72,251.83],[2431.56,231.23],[2429.35,221.95],[2426.21,212.94],[2422.17,204.29],[2417.27,196.09],[2411.57,188.44],
 [2398.86,173.66],[2392.62,167.92],[2385.9,162.76],[2378.73,158.22],[2371.18,154.35],[2363.32,151.18],[2341.89,144.35],[2319.52,141.47],[2309.19,
 141.03],[2292.77,141.37],[2246.61,145.41],[2232.03,146.13],[2199.44,145.01],[2162.78,144.74],[2126.35,145.52],[2090.79,147.26],[2022.77,152.92],
 [1967.39,155.63],[1942.18,157.49],[1911.87,161.22],[1881.63,167.16],[1866.32,171.27],[1850.74,176.31],[1840.18,180.26],[1823.84,187.47],[1802.15,
 199.22],[1785.13,210.69],[1776.28,217.69],[1762.25,230.35],[1750.54,242.41],[1730.9,265.62],[1713.7,288.74],[1669.71,352.83],[1659.02,367.03],
 [1649.98,377.51],[1643.28,383.26],[1628.07,390.2],[1616.93,393.65],[1611.65,394.75],[1596.82,395.94],[1587.3,395.04],[1572.64,391.05],[1558.68,
 384.42],[1549.94,376.9],[1539.98,365.77],[1528.72,351.55],[1470.99,270.53],[1447.48,240.08],[1426.48,216.18],[1415.08,204.73],[1402.02,193.02],
 [1393.23,185.95],[1377.4,174.91],[1369.55,170.18],[1352.36,161.33],[1334.63,154.03],[1323.94,150.44],[1304.65,145.48],[1286.25,142.35],[1261.01,
 140.4],[1244.81,140.47],[1229.35,141.32],[1202.02,144.39],[1138.22,153.84],[1111.97,155.82],[1060.87,155.29],[891.38,150.5],[821.62,149.86],[785.68,
 150.24],[718.74,152.01],[616.32,153.31],[580.35,154.45],[543.56,156.59],[506.68,160.19],[480.6,163.92],[453.44,169.19],[435.53,173.66],[409.8,
 181.87],[389.39,190.23],[365.07,202.65],[347.75,213.17],[325.85,228.67],[302.29,248.46],[280.71,269.98],[261.07,293.14],[243.36,317.97],[232.89,
 335.2],[225.43,349.14],[218.55,363.67],[208.5,389.47],[201.88,412.76],[199.57,423.8],[196.9,441.86],[195.8,462.82],[196.7,482.97],[199.18,501.77],
 [204.76,526.11],[213.53,552.45],[219.62,567.21],[226.4,581.59],[235.06,597.92],[249.88,622.39],[264.23,643.21],[281.04,665.06],[298.64,685.72],
 [317.02,705.34],[336.47,724.23],[351.84,737.47],[364.03,746.82],[385.47,761.47],[399.61,770.16],[421.11,782.28],[455.6,799.88],[556.04,847.49],
 [573.26,856.52],[588.85,865.5],[610.32,880.17],[661.69,919.04],[685.29,938.28],[708.77,959.49],[695.19,967.37],[673.04,977.74],[651.19,985.37],
 [637.46,988.15],[620.25,987.3],[594.29,983.1],[518.7,966.13],[481.87,959.03],[452.89,955.46],[436.65,954.57],[410.22,955.36],[389.72,958.21],[373.64,
 961.88],[357.69,966.47],[342.05,971.95],[327.46,977.96],[312.66,984.93],[288.93,998.23],[271.2,1010.02],[258.27,1019.85],[244.89,1031.28],[232.22,
 1043.67],[219.68,1057.86],[206.94,1075.25],[201.05,1084.87],[195.22,1096.02],[190.67,1106.34],[187.53,1114.46],[182.59,1133.8],[180.84,1143.62],
 [179.94,1164.85],[180.09,1172.06],[182.32,1190.4],[184.24,1200.37],[189.11,1218.65],[195.21,1235.88],[199.6,1246.27],[209.47,1266.28],[217.44,
 1280.05],[226.56,1294.1],[235.96,1306.93],[246.84,1320.24],[266.33,1340.49],[286.69,1357.44],[304.81,1369.46],[324.63,1379.59],[344.38,1387.02],
 [363.45,1392.09],[381.94,1395.34],[393.15,1396.57],[409.52,1397.61],[427.61,1397.88],[452.06,1397.21],[508.29,1394.45],[548.67,1393.99]],[[371.57,
 1170.25],[381.63,1162.19],[398.23,1152.35],[415.69,1145.32],[427.56,1142.61],[443.61,1143.46],[460.15,1146.05],[545.2,1164.95],[570.15,1169.84],
 [597.35,1173.9],[616.55,1175.67],[627.82,1176.2],[645.57,1176.02],[664.53,1174.34],[689.17,1169.72],[718.48,1161.31],[732.2,1156.45],[756.0,1146.72],
 [771.84,1139.31],[794.59,1127.24],[810.62,1117.53],[832.5,1102.37],[844.94,1092.54],[857.66,1081.23],[870.61,1067.89],[882.95,1052.85],[890.38,
 1041.95],[896.06,1032.22],[899.93,1024.86],[907.0,1006.63],[911.16,991.43],[912.27,983.63],[913.85,963.83],[913.52,955.19],[910.42,935.54],[908.23,
 926.1],[905.08,916.94],[900.87,906.48],[895.48,895.3],[885.3,878.12],[875.3,864.08],[868.29,855.24],[847.24,832.03],[825.71,811.4],[796.82,786.49],
 [759.34,756.88],[712.06,721.7],[688.23,705.91],[664.36,692.07],[640.2,679.38],[547.24,635.37],[519.53,621.65],[494.82,608.05],[480.65,599.06],
 [469.14,590.52],[451.76,574.22],[433.3,554.13],[416.72,533.25],[407.02,519.17],[398.64,505.24],[391.97,492.09],[387.24,480.03],[384.56,470.21],
 [383.85,463.79],[384.29,458.95],[386.51,449.99],[393.73,432.96],[400.51,421.18],[408.81,409.42],[418.27,398.14],[428.61,387.72],[439.6,378.37],
 [451.02,370.29],[468.14,360.96],[486.5,354.63],[502.08,351.07],[519.65,348.11],[548.16,344.82],[588.94,342.26],[631.68,341.03],[721.85,339.98],
 [789.73,338.2],[832.87,337.85],[909.74,338.95],[1068.04,343.5],[1116.58,343.77],[1133.38,342.98],[1160.27,340.54],[1237.23,329.41],[1251.52,328.37],
 [1256.94,328.39],[1265.08,329.31],[1271.08,331.01],[1278.64,335.05],[1286.06,341.49],[1296.16,352.26],[1307.42,365.91],[1319.2,381.45],[1371.04,
 454.58],[1394.88,485.32],[1406.57,498.82],[1417.73,510.58],[1430.73,522.78],[1446.34,535.32],[1463.23,546.45],[1478.13,554.56],[1503.44,565.88],
 [1525.65,573.45],[1542.33,577.75],[1560.27,581.12],[1571.46,582.53],[1588.61,583.8],[1607.05,583.82],[1624.04,582.73],[1647.35,579.35],[1664.6,
 575.53],[1690.84,567.43],[1710.68,559.46],[1735.45,547.18],[1752.89,536.14],[1760.59,530.43],[1774.98,518.18],[1783.07,510.32],[1794.88,497.58],
 [1806.72,483.34],[1829.25,452.83],[1867.22,397.26],[1883.33,376.07],[1895.94,362.74],[1900.64,359.39],[1909.2,355.16],[1920.44,351.33],[1933.93,
 348.16],[1950.11,345.7],[1968.18,343.98],[2035.52,340.49],[2091.86,335.62],[2122.94,333.8],[2164.54,332.73],[2199.6,333.09],[2179.19,362.93],
 [2155.37,394.0],[2143.23,408.25],[2131.39,420.88],[2126.28,425.84],[2117.51,432.99],[2099.02,444.29],[2074.83,456.02],[2046.85,467.79],[1992.87,
 489.35],[1970.58,499.05],[1955.35,506.34],[1931.86,519.23],[1917.7,528.38],[1902.06,540.39],[1894.06,547.56],[1878.53,564.16],[1866.25,580.72],
 [1856.49,596.82],[1848.39,612.87],[1841.15,630.34],[1835.68,647.05],[1831.37,663.98],[1829.18,675.05],[1826.73,693.31],[1825.45,717.11],[1826.0,
 735.59],[1827.03,746.82],[1831.3,772.37],[1834.06,783.3],[1839.92,801.42],[1847.74,819.8],[1852.13,828.37],[1863.15,846.36],[1869.78,855.48],[1878.0,
 865.28],[1891.28,878.65],[1906.16,890.2],[1918.3,897.93],[1935.68,906.8],[1951.61,913.39],[1962.24,917.14],[1980.27,922.62],[2006.04,929.07],
 [2083.86,944.92],[2102.8,949.26],[2119.35,953.83],[2132.06,958.36],[2139.78,962.42],[2146.11,968.45],[2159.07,984.34],[2166.8,996.32],[2173.63,
 1009.27],[2179.41,1022.8],[2183.76,1036.04],[2186.62,1048.85],[2187.98,1060.4],[2187.83,1069.67],[2186.0,1080.82],[2182.11,1096.57],[2177.42,
 1111.08],[2171.72,1124.84],[2165.22,1137.38],[2154.13,1153.7],[2145.9,1162.94],[2132.17,1174.61],[2121.84,1181.15],[2110.3,1186.83],[2097.42,
 1191.65],[2083.55,1195.44],[2066.22,1198.92],[2038.26,1202.87],[2008.37,1205.66],[1987.71,1206.97],[1923.9,1208.97],[1847.3,1208.91],[1601.15,
 1204.93],[1525.03,1201.15],[1343.93,1188.83],[1296.67,1186.78],[1248.32,1186.01],[1201.3,1186.75],[1153.21,1188.79],[1095.44,1192.59],[972.14,
 1202.21],[929.01,1204.79],[896.92,1206.05],[819.69,1207.52],[741.8,1207.92],[663.64,1207.55],[526.96,1205.94],[500.99,1206.59],[425.74,1209.88],
 [406.24,1208.87],[400.97,1207.67],[397.98,1205.88],[391.76,1200.19],[384.29,1191.39],[377.3,1181.09],[371.57,1170.25]]];
let fibre=null;
function fabric(c){
 if(!fibre){
  const n=384,q=document.createElement('canvas');q.width=n;q.height=n;
  const g=q.getContext('2d'),img=g.createImageData(n,n),d=img.data,r=rng(221);
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){
   const j=(y*n+x)*4,v=(r()+r()-1)*21+(((x+y)%4===0)?4:0)+(((x-y+384)%6===1)?-2:0);
   d[j]=v>0?212:5;d[j+1]=v>0?255:24;d[j+2]=v>0?233:35;d[j+3]=Math.abs(v)*1.32
  }
  g.putImageData(img,0,0);
  for(let i=0;i<1300;i++){const x=r()*n,y=r()*n;line(g,[[x,y],[x+r()*2,y-r()*2]],i%2?'#baffe811':'#02142a19',.9)}
  fibre=q
 }
 return c.createPattern(fibre,'repeat')
}
function baseTable(c) {
 // Piano, fascia e filettature della cornice in noce.
 c.fillStyle=lin(c,0,0,W,H,'#392131','#1a1424','#392131');c.fillRect(0,0,W,H);
 for(let y=0;y<H;y+=133){
  line(c,[[0,y],[W,y]],'#0c1020',3);line(c,[[0,y+3],[W,y+3]],'#984e423f',2);
  for(let j=0;j<14;j++){
   const h=y+4+j*9;c.beginPath();c.moveTo(0,h);c.bezierCurveTo(780,h+Math.sin(j)*18,2130,h+j/2,W,h);brush(c,null,j%2?'#ffffff06':'#080a201e',2)
  }
 }
 for(let i=18;i>=0;i--)box(c,64-i,66-i,2472+i*2,1516+i*2,115+i,'#090d1d14');
 box(c,65,56,2470,1503,107,'#602429',ink,9);
 box(c,66,50,2468,1498,106,'#81382b','#381726',4);
 box(c,69,44,2462,1494,102,'#e69049','#461926',4);
 box(c,71,45,2458,1485,100,lin(c,0,46,0,1520,'#e78542','#834029','#d8642e','#87402b','#c35527'),ink,5);
 c.save();c.clip();
 for(const [x,y,a,l,s] of [[0,46,0,2600,199],[2600,1530,PI,2600,137],[2529,0,PI/2,1600,11],[71,1600,-PI/2,1600,250]]){
  local(c,x,y,a);box(c,0,0,l,77,0,lin(c,0,0,0,77,'#ffc075','#8f3227','#bc512c','#ca642e','#a24228','#76232a'));grain(c,0,0,l,77,s,2);c.restore()
 }
 c.restore();
 for(const [i,t,col]of [[3,4,'#ffb360'],[10,2,'#733223'],[14,2,'#ffce7466'],[47,4,'#66252a'],[51,3,'#ffca6c'],[56,4,'#65272b']])
  box(c,71+i,45+i,2458-i*2,1485-i*2,Math.max(34,100-i),null,col,t);
 box(c,137,104,2326,1374,51,'#08252c','#301426',6);
 box(c,174,138,2252,1324,41,rad(c,1110,590,60,1300,810,1390,'#218b70','#197b66','#106859','#075246'));
 c.save();c.clip();
 // Illuminazione diffusa sul panno.
 for(const x of [580,1990])halo(c,x,762,885,829,'#83ffd928');
 c.fillStyle=fabric(c);c.fillRect(157,111,2300,1370);
 for(let j=0;j<4;j++){
  const [x,y,a,l]=[[180,145,0,2240],[2420,145,PI/2,1310],[2420,1455,PI,2240],[180,1455,-PI/2,1310]][j];
  local(c,x,y,a);c.fillStyle=lin(c,0,0,0,72,'#03172bdf','#09292d45','#0626330f','#06263300');c.fillRect(0,0,l,72);c.restore()
 }
 c.restore()
}
function cushion(c,x,y,a,l,t){
 local(c,x,y,a);
 const p=[[0,-36],[l,-36],[l,-12],[l-15,12],[15,12],[0,-12]];
 const raised=(dy,f,e,b)=>poly(c,p.map(([u,v])=>[u,v+dy]),f,e,b);
 raised(6,'#0b2f30',ink,5);raised(2,'#10453d',ink,2);
 raised(-4,lin(c,0,-39,0,11,'#126454','#1d9a72','#29bd86','#238963'),ink,3.8);
 c.save();c.clip();c.fillStyle=fabric(c);c.fillRect(0,-50,l,67);c.restore();
 line(c,[[4,-34],[l-4,-34]],'#5cedac8c',2);
 line(c,[[2,-17],[16,5],[l-16,5],[l-2,-17]],'#9bf2b2',3.3);
 line(c,[[4,-20],[17,-1],[l-17,-1],[l-4,-20]],'#40d998',3.6);
 line(c,[[3,-30],[3,-17],[16,3]],'#05614f',3);
 line(c,[[l-4,-31],[l-4,-17],[l-16,1]],'#05614f',3);
 c.restore()
}
function trim(c){
 for(let x of [190,1300]){cushion(c,x+46,145,0,1018);cushion(c,x+1064,1455,PI,1018)}
 cushion(c,2420,191,PI/2,1218);cushion(c,180,1409,-PI/2,1218);
 function mark(x,y,a){
  local(c,x,y,a);diamond(c,0,1,19,13,'#4e2026','#f29e52',1.8);
  diamond(c,0,-.8,14.7,9.3,gold(c,0,-11,22),ink,1.3);
  diamond(c,0,-.8,11,6.8,'#fffbdd');poly(c,[[-11,-.8],[11,-.8],[0,6]],'#c5e1dd');
  for(const s of [-1,1])disc(c,25*s,0,2.4,'#ffd982','#62212a',1.2);
  c.restore()
 }
 for(let j of [1,2,3,5,6,7])for(let y of [76,1500])mark(190+277.5*j,y,0);
 for(let j of [1,2,3])for(let x of [105,2495])mark(x,145+327.5*j,PI/2);
 // Placche angolari con giunzioni, cuoio e ottone.
 for(const sx of [-1,1])for(const sy of [-1,1]){
  local(c,sx<0?71:2529,sy<0?45:1530);c.scale(-sx,-sy);
  c.beginPath();c.moveTo(0,184);c.lineTo(0,100);c.quadraticCurveTo(0,0,100,0);c.lineTo(193,0);c.lineTo(180,63);
  c.lineTo(134,67);c.quadraticCurveTo(66,63,70,133);c.lineTo(67,172);c.closePath();brush(c,gold(c,0,0,161),ink,4);
  c.beginPath();c.moveTo(8,174);c.lineTo(8,98);c.quadraticCurveTo(8,9,99,9);c.lineTo(182,9);c.lineTo(172,54);c.lineTo(122,57);c.quadraticCurveTo(57,
   60,60,120);c.lineTo(58,164);c.closePath();
  brush(c,lin(c,0,0,90,120,'#422339','#924438','#66302e','#412130'), '#52232b',2);
  c.setLineDash([5,4]);c.beginPath();c.moveTo(18,165);c.lineTo(18,100);c.quadraticCurveTo(18,19,100,19);c.lineTo(171,19);brush(c,null,'#ffbc78',1.7);
   c.setLineDash([]);
  for(const [x,y] of [[39,142],[59,54],[150,33]])screw(c,x,y,6);
  c.restore()
 }
}
function hole(c,p){
 const enter=p.role==='entry',active=enter||p.role==='exit',r=p.r,R=p.rimR;
 const hue=enter?'#ffd433':'#4ee9fe',light=enter?'#fff5b0':'#baffff',dark=enter?'#b3520b':'#12668a';
 local(c,p.x,p.y);
 if(p.x===1300){
  local(c,0,0,p.y>800?PI:0);
  box(c,-80,-91,160,79,22,gold(c,0,-91,79),ink,4);
  box(c,-73,-84,146,69,16,'#633135','#662228',2);
  for(let k of [-1,1])screw(c,k*57,-61,5);
  diamond(c,0,-65,18,9,'#ffdb8d',ink,2);c.restore()
 }
 halo(c,3,6,67,65,'#081225ee');disc(c,0,2,R+7,ink);
 disc(c,0,-1,R+6,gold(c,0,-54,108),ink,3);
 disc(c,0,-1,R+2,active?hue:'#492830',ink,1.8);
 disc(c,0,0,r+1,lin(c,0,-r,0,r,'#100d1c','#422533','#180f20'),ink,2.4);
 c.save();c.clip();
 for(let j=-80;j<=80;j+=12)for(let s of [-1,1])line(c,[[j,-46],[j+s*49,31]],'#c67c565e',1.5);
 disc(c,0,11,r-3,rad(c,0,18,7,0,11,r-3,'#050814','#030613','#110d1a','#302033'));
 c.restore();
 arc(c,0,0,r,PI*.13,PI*.82,active?light:'#e89d69',2.2);
 if(active){
  // Frecce della scorciatoia: oro all'entrata, azzurro all'uscita (disegno B1 originale).
  for(let j=0;j<12;j++)arc(c,0,-1,R,j*PI/6+.08,(j+1)*PI/6-.08,j%3?light:dark,2.7);
  const a=enter?-.95:.642;
  local(c,0,0,a);
  for(const d of [60,78]){
   const x=d*(enter?-1:1);
   const v=[[x-5,-14],[x+5,0],[x-5,14]];
   line(c,v,ink,11);line(c,v,hue,6.5);line(c,v,light,1.6)
  }c.restore()
 }
 c.restore()
}
function route(c){
 c.save();box(c,200,165,2200,1270,22);c.clip();
 const r=rng(1782);
 for(const p of chalkContours){
  c.lineCap='round';path(c,p);c.setLineDash([20,22]);
  brush(c,null,'#0826365c',6);brush(c,null,'#fffacee3',3.9);
  c.save();c.translate(0,-1.7);path(c,p);brush(c,null,'#ffffe4a6',1.1);c.restore();
  c.setLineDash([]);
  for(let j=1;j<p.length;j++){
   const [ax,ay]=p[j-1],[x,y]=p[j],d=Math.hypot(ax-x,ay-y);
   for(let s=0;s<d/4;s++){const u=r();c.fillStyle=r()<.5?'#fffadf58':'#c6fcdc39';c.fillRect(ax+(x-ax)*u+(r()-.5)*9,ay+(y-ay)*u+(r()-.5)*9,.7+r()*1.5,.7+r())}
  }
 }
 c.restore();
 const q=T.point(0);local(c,q.x,q.y,T.tangent(0));
 box(c,-20,-101,40,202,2,'#121831','#fcffd4',1.8);
 for(let i=0;i<10;i++)for(let j=0;j<2;j++)if((i+j)%2===0)c.fillStyle='#fffee6',c.fillRect(-18+18*j,-99+i*19.8,18,19.8);
 for(let y of [-100,100]){box(c,-24,y-3,48,6,2,'#ffd04d',ink,1.7)}
 c.restore()
}
function cue(c,o){
 const {x,y,a,len,w}=o,L=len/2,k=o.jump?'#f4b334':'#1ad9ba',rim=o.jump?'#8f3a1a':'#155068';
 // Ombra a contatto ed elevazione ridotta verso il cuoietto.
 local(c,x+3,y+6,a);
 for(let j=6;j>=0;j--)poly(c,[[-L,-w/2-j],[L,-w*.22-j],[L,w*.22+j],[-L,w/2+j]],'#0818261f');
 c.restore();
 local(c,x,y-4,a);
 const h=u=>w*(.51-.297*(u+L)/len),t=L-175;
 function segment(p,q,col,gloss=true){
  const u=h(p),v=h(q);
  poly(c,[[p,-u],[q,-v],[q,v],[p,u]],col);
  if(gloss)poly(c,[[p,-u],[q,-v],[q,v],[p,u]],lin(c,0,-u,0,u,'#24142680','#fff4cf62','#ffd48b14','#66311a47','#271021bd'))
 }
 const outside=[[-L,-h(-L)],[-L+10,-h(-L)-.8],[L-17,-h(L)-.7],[L,-h(L)],[L,h(L)],[L-17,h(L)+.7],[-L+10,h(-L)+.8],[-L,h(-L)]];
 poly(c,outside,ink,ink,5);
 segment(-L,L,'#edae5e');segment(-L,-L+len*.45,'#9b4524');segment(-L+6,-L+len*.241,'#432135');
 let u=-L+len*.24;
 for(let j=-L+15;j<u-2;j+=6)line(c,[[j-3,h(j)*.81],[j+4,-h(j)*.76]],'#fdd39758',1.45);
 for(let i=0;i<3;i++)diamond(c,-L+len*(.09+.041*i),0,11,6,i===1?k:'#fff0b7',ink,1.3);
 const metal=(x,b)=>segment(x,x+b,lin(c,0,-h(x),0,h(x),'#5a3723','#ffeca1','#fff9d6','#e59a36','#7d3b20'),false);
 for(const d of [u,u+14,-L+6,-L+len*.436,-L+len*.463])metal(d,5);
 segment(u+5,u+14,ink);
 const splice=-L+len*.289;
 for(let j of [-1,1])poly(c,[[splice,j*h(splice)*.82],[splice+len*.167,0],[splice+6,j*h(splice)*.17]],ink,'#f8cb78',1);
 diamond(c,splice+23,0,20,4.7,k,ink,1.2);
 segment(-L+len*.47,L-16,lin(c,-L+len*.47,0,L-16,0,'#dfa157','#ffdd93','#ffeabd','#ffd27b'));
 for(let j=0;j<4;j++)line(c,[[u+len*.235,h(u+len*.235)*(.32*j-.32)],[L-22,h(L)*(.32*j-.32)]],'#bd693a63',.67);
 if(o.jump){
  segment(t-16,t,ink,false);metal(t-9,6);
  for(let i=0;i<3;i++){const m=t+12+i*11;line(c,[[m+3,-6],[m-2,0],[m+3,6]],rim,3);line(c,[[m+4,-6],[m-1,0],[m+4,6]],'#ffef9e',1.55)}
 }
 segment(-L,-L+6,'#211731');segment(L-26,L-21,'#281839');segment(L-21,L-6,'#fffae8');segment(L-6,L,'#379ee1');
 line(c,[[-L+13,-h(-L)*.54],[L-9,-h(L)*.54]],'#fff9cd85',1.85);
 line(c,[[-L+5,h(-L)*.89],[L-7,h(L)*.89]],'#4317329b',2.4);
 c.restore()
}
function rack(c,o){
 const pts=o.vertices.map(v=>{const p=T.propWorld(o,...v);return [p.x,p.y]});
 c.save();c.lineJoin='round';
 const rim=(dx,dy,b,col)=>{path(c,pts.map(([x,y])=>[x+dx,y+dy]));brush(c,null,col,b)};
 for(let i=0;i<6;i++)rim(3,5,o.w+4+i*3,'#0511211a');
 rim(0,0,o.w+4,ink);rim(0,-3,o.w+1,'#57232b');rim(0,-5,o.w+1,'#8e3e28');
 rim(0,-8,o.w+3,ink);rim(0,-8,o.w-1,lin(c,o.x-150,o.y-150,o.x+140,o.y+80,'#f09546','#ab4423','#dd6630','#ff9e44'));
 for(let i=0;i<3;i++){
  const [x,y]=pts[i],[u,v]=pts[(i+1)%3],h=o.w*.5,b=Math.hypot(u-x,v-y);
  local(c,x,y-8,Math.atan2(v-y,u-x));
  box(c,15,-h+1,b-30,o.w-2,1,lin(c,0,-h,0,h,'#8a3226','#ffa44e','#d8652e','#ab4627','#763025'));
  grain(c,15,-h+2,b-30,o.w-4,164+i);
  line(c,[[16,7.9],[b-16,7.9]],'#ffbe60',1.55);
  line(c,[[16,-8],[b-16,-8]],'#ffe090',2);
  for(const x0 of [15,b-31]){
   box(c,x0,-10,16,20,2,gold(c,x0,-10,20),'#713220',1.4);screw(c,x0+8,0,3.8)
  }
  diamond(c,b*.5,0,26,6.1,'#551c26','#ffce74',1.5);diamond(c,b*.5,0,11,3.9,'#ffdd8d');c.restore()
 }
 for(let [x,y]of pts){
  disc(c,x,y-8,11.3,gold(c,x,y-19,22),ink,2.1);disc(c,x,y-8,7.7,'#8c3625');screw(c,x,y-8,4.3)
 }
 c.restore()
}
function chalk(c,o){
 const {x,y,w:b,a}=o,r=b/2,rnd=rng(Math.floor(x*19)),dz=14;
 local(c,x,y);
 halo(c,5,6,b*.98,b*.81,'#06212bef');
 for(let i=0;i<184;i++){
  const t=rnd()*TAU,d=b*(.505+rnd()**2*.56),u=Math.cos(t)*d,v=Math.sin(t)*d,q=.45+1.6*rnd()**3;
  c.fillStyle=['#a2f5ee86','#53bdeaad','#3ba2d984'][i%3];c.fillRect(u,v,q,q)
 }
 c.restore();
 function sq(z,inset,f,e,d){local(c,x,y-z,a);box(c,-r+inset,-r+inset,b-2*inset,b-2*inset,6-inset*.33,f,e,d);c.restore()}
 sq(0,0,'#142d5c',ink,3.6);
 for(let j=1;j<=dz;j++)sq(j,0,ink,ink,3.4);
 for(let j=1;j<=dz;j++)sq(j,0,j<4?'#164782':j<=5?'#fdd477':j<11?lin(c,x-r,y,x+r,y,'#2167ab','#0f3a7d','#3289da','#102b51'):'#062e57',null,0);
 local(c,x,y-dz,a);
 box(c,-r,-r,b,b,6,'#165182',ink,3.1);box(c,2-r,2-r,b-4,b-4,5,'#193d7d','#ffe499',1.55);
 box(c,4.5-r,4.5-r,b-9,b-9,3.5,lin(c,-r,-r,r,r,'#c7ffff','#5cc6fe','#3d9ae3','#1c75cc'),'#022e64',1.7);
 for(let j=0;j<300;j++){
  const u=(b-13)*(rnd()-.5),v=(b-13)*(rnd()-.5);
  c.fillStyle=j%3?'#d6fbff68':'#135aa678';c.fillRect(u,v,.6+rnd(),.5+rnd())
 }
 const h=r*.51;
 disc(c,.6,1,h+.9,'#a4edff');disc(c,-.7,-.5,h,rad(c,-3,-5,1,0,-1,h*1.05,'#08285a','#155494','#2c87ce','#77cef8'));
 arc(c,0,0,h,3,5.75,'#2976bf',1.6);
 for(let i=0;i<20;i++){const t=rnd()*TAU,d=h+rnd()*3;disc(c,d*Math.cos(t),d*Math.sin(t),.4+rnd(),i%2?'#469ed7':'#9ddbff')}
 for(let s of [-1,1])for(let n of [-1,1])poly(c,[[s*(r-5),n*(r-5)],[s*(r-5),n*(r-11)],[s*(r-11),n*(r-5)]],'#effeea90');
 c.restore()
}
// Biglie. Area del numero e riflessi sono indipendenti dalla tinta di base.
const shades=['#fbf4e2','#f0b81f','#2268d8','#e0342c','#7a45c4','#f07a1c','#1f9a4c','#762143','#15151d'];
function enamel(c,n){
 const R=40,k=n>8?n-8:n,v=shades[k]||shades[0],ivory='#fff9df';
 disc(c,0,0,R,ink);disc(c,0,-.65,38.3,n>8?shades[0]:v);c.save();c.clip();
 if(n>8){
  local(c,0,0,[.18,-.21,.23,-.26,.14][(n-9)%5]);c.beginPath();c.moveTo(-44,-19);c.bezierCurveTo(-22,-29,22,-29,44,-19);c.lineTo(44,17);
   c.bezierCurveTo(23,28,-22,28,-44,17);c.closePath();brush(c,v,'#00031d22',1.4);c.restore()
 }
 disc(c,0,0,43,rad(c,-11,-16,1,1,-1,42,'#fff3c780','#ffc19524','#38225007','#040d3055','#081129bd'));
 c.beginPath();c.moveTo(-38,5);c.bezierCurveTo(-24,43,13,31,37,8);c.lineTo(36,37);c.lineTo(-38,42);c.closePath();brush(c,'#02132955');
 arc(c,.5,0,35,PI*.04,PI*.71,'#91e0fa66',2.1);
 if(n){
  disc(c,.5,1,16.9,'#19152e60');disc(c,.1,-.8,16.4,lin(c,0,-16,0,17,'#fffffd',ivory,'#fee6c3'),'#27153878',.9);
  c.fillStyle=ink;c.textAlign='center';c.textBaseline='middle';c.font='900 '+(n>9?19.5:24)+'px Arial, sans-serif';c.fillText(String(n),0,-.55,26);
  if(n===6||n===9)line(c,[[-4,9.5],[4,9.5]],ink,1.45)
 }
 // Riflessi dei due punti luce e del panno.
 local(c,-12,-23,-.47);ellipse(c,0,0,16,8,'#fffefa33');
 box(c,-10,-4,12,6.3,2,'#fffefaeb');box(c,4,-4,6,6.3,1.7,'#fffefacb');c.restore();
 ellipse(c,-27,-12,2.9,4.2,'#fffffce3',null,0,.39);
 arc(c,.3,.2,35.6,3.48,4.86,'#fffde28f',1.95);
 arc(c,.7,.5,33.7,.724,1.54,'#acece94a',1.5);
 c.restore()
}
const tiles=new Map();
function makeBall(n){
 const t=document.createElement('canvas');t.width=t.height=264;
 const g=t.getContext('2d');g.translate(132,132);g.scale(3.2,3.2);g.lineCap='round';enamel(g,n);
 tiles.set(n,t);return t
}
function billiard(c,o){
 if(o.pocketed||!(o.r>0))return true;
 const raw=Number(o.n)||0,n=raw===0&&o.color!=='#fff'?9:raw,r=o.r,h=1/(w.TTRCameraLab?.factor||1),s=r/40;
 local(c,o.x,o.y);c.scale(s,s*h);
 halo(c,5,14,54,34,'#001324be');ellipse(c,2,11,34,19,'#03162370');
 const k=82.5;c.drawImage(tiles.get(n)||makeBall(n),-k/2,-k/2-13,k,k);
 c.restore();return true
}
function render(c){
 c.save();c.lineCap='round';c.lineJoin='round';
 baseTable(c);trim(c);route(c); // senza logo sul panno, su richiesta del proprietario
 for(const p of T.pockets)hole(c,p);
 for(const o of T.cues)cue(c,o);
 rack(c,T.rack);for(const o of T.chalks)chalk(c,o);
 // Movable 9–11 are drawn at their live positions by BoxRules, never baked into the felt.
 for(const o of T.balls)if(![9,10,11].includes(o.n))billiard(c,o);
 c.restore()
}
const enhanced=Object.freeze({...base,render}),enamelArt=Object.freeze({...art,billiard});
// Anche nella breve caduta verso la buca la biglia conserva colore, fascia e numero.
const eventArt=events&&Object.freeze({...events,draw(c,s){
 if(s?.track!=='box-di-biliardo')return events.draw(c,s);
 let falling=false;
 for(const b of s.allBalls)if(b.pocketed&&s.elapsed-b.fallAt<.45){
  const u=clamp((s.elapsed-b.fallAt)/.45),t=1-u;
  falling=true;c.save();c.globalAlpha*=t;
  billiard(c,{n:b.n,r:b.r*t,x:(b.fallFromX??b.x)*t+b.fallX*u,y:(b.fallFromY??b.y)*t+b.fallY*u});
  c.restore()
 }
 // Il movimento della battente resta sotto il controllo degli eventi del gioco.
 return events.draw(c,falling?{...s,allBalls:[]}:s)
}});
function enable(on){
 w.TTRBoxVisuals=on?enhanced:base;
 w.TTRPropArt=on?enamelArt:art;
 if(events)w.TTREnvironmentEvents=on?eventArt:events
}
w.TTRBoxB1=Object.freeze({render,billiard,enable,base,art});
enable(true)
})();
