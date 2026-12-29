/* TTR native extra-track preview, isolated local build only. Existing route validators remain authoritative. */
(()=>{'use strict';
const K=window.TTRCore,cell=80;
const specs={'market-rush':[.21678449682948125],'sofa-loop':[.5408351199802285],'playroom-panic':[.37],'laundry-slide':[.50],'terrazza-veloce':[.50],'lab-finale':[.35,.30]};
const cache=new Map;
const HG_CURB_EXCLUSIONS=/*HG_CURB_EXCLUSIONS*/{"sofa-loop":[{"index":69,"x":1545.3103276656864,"y":1286.1494924313008},{"index":70,"x":1617.342773742764,"y":1485.5368709489815},{"index":71,"x":1564.4042006053407,"y":1277.9932709784314},{"index":72,"x":1660.4628810848014,"y":1466.9819740919904},{"index":73,"x":1581.3099237373478,"y":1268.193611635637},{"index":74,"x":1701.9410142908202,"y":1442.5270278009834},{"index":75,"x":1592.9428447371633,"y":1258.5332852823233},{"index":76,"x":1742.332805967063,"y":1408.9548245768308},{"index":77,"x":1602.6604397218757,"y":1247.2834270117478},{"index":78,"x":1776.4425856302364,"y":1368.707336368535},{"index":79,"x":1609.5761945476656,"y":1234.820529014817},{"index":80,"x":1802.7076955931802,"y":1322.2517780274352},{"index":81,"x":1613.4847075467508,"y":1222.6198558618792},{"index":82,"x":1820.0549403405728,"y":1270.293107518403},{"index":83,"x":1616.83283268436,"y":1201.7198350878894},{"index":84,"x":1827.619744780429,"y":1224.3666381515459},{"index":85,"x":1618.8387751270948,"y":1174.7849650693356},{"index":86,"x":1830.6493347320597,"y":1183.7452574658769},{"index":87,"x":1619.4211686325514,"y":1145.172988341354},{"index":88,"x":1831.4207046068852,"y":1145.6165496868139},{"index":89,"x":1618.9463970182292,"y":1114.7882292866093},{"index":90,"x":1830.8455973479681,"y":1108.251494657054},{"index":91,"x":1617.6417199990767,"y":1083.016311086256},{"index":92,"x":1829.3717109868387,"y":1072.320007223603},{"index":93,"x":1615.7623415480168,"y":1050.755901060692},{"index":94,"x":1827.3112669026875,"y":1036.933738375929},{"index":95,"x":1613.4645888249554,"y":1017.832013857732},{"index":96,"x":1824.8919097665937,"y":1002.2599889591692},{"index":97,"x":1610.9204355551706,"y":984.5474005880552},{"index":98,"x":1822.2720574025761,"y":967.9796022288475},{"index":99,"x":1608.2625914766256,"y":950.7759097757648},{"index":100,"x":1819.6133972557689,"y":934.1977043087422},{"index":101,"x":1605.6464178545962,"y":916.6132895079071},{"index":102,"x":1817.0555370749817,"y":900.796073872377},{"index":103,"x":1603.217554574041,"y":881.619710735715},{"index":104,"x":1814.7917919048323,"y":868.19055968682},{"index":105,"x":1601.2762463093054,"y":845.6514596110044},{"index":106,"x":1813.078494535765,"y":836.4968079946316},{"index":107,"x":1600.1486957259729,"y":808.6592770161382},{"index":108,"x":1812.128904274027,"y":805.7625229838619},{"index":109,"x":1600.6044313995187,"y":769.3153663412163},{"index":110,"x":1812.4516869103402,"y":777.3615040813168},{"index":111,"x":1604.458805372787,"y":724.7274413129671},{"index":112,"x":1814.3611326553819,"y":754.4766093912583},{"index":113,"x":1610.9281286662647,"y":686.8438858390638},{"index":114,"x":1819.359065699932,"y":725.5807479637555},{"index":115,"x":1619.1142522927983,"y":647.8963856404616},{"index":116,"x":1825.0558688339622,"y":698.2158706975667},{"index":117,"x":1633.4101469763223,"y":602.0362977051585},{"index":118,"x":1830.7742896433965,"y":679.4404008863895},{"index":119,"x":1670.1694310311545,"y":541.2444148374469},{"index":120,"x":1828.3583013632115,"y":682.3836415005813},{"index":121,"x":1723.6285197091925,"y":498.7044662018749},{"index":122,"x":1827.785677473907,"y":683.3535563333356},{"index":123,"x":1771.8355178907807,"y":477.522022874598},{"index":124,"x":1841.6772060528808,"y":677.687301069064},{"index":125,"x":1813.2813654175395,"y":464.9312063244016},{"index":126,"x":1865.0111838782361,"y":670.5230979009503},{"index":127,"x":1859.6687577912921,"y":456.45016409616585},{"index":128,"x":1885.232284462228,"y":666.9032612559471},{"index":129,"x":1900.874588311078,"y":452.8643545828471},{"index":130,"x":1911.507839857937,"y":664.5975214734909},{"index":131,"x":1939.2855005644722,"y":452.00025088314027},{"index":132,"x":1940.8353360552449,"y":663.9945857365781},{"index":133,"x":1973.6955784939948,"y":451.83158978192165},{"index":134,"x":1974.1864524919213,"y":663.8310214856839},{"index":135,"x":2008.1527336207307,"y":451.8537723489282},{"index":136,"x":2007.4912382102536,"y":663.8527403271283},{"index":137,"x":2042.5138794834168,"y":452.05145512338197},{"index":138,"x":2040.8910106574292,"y":664.0452434681673},{"index":139,"x":2076.6615771848324,"y":452.3684728748945},{"index":140,"x":2074.5026002799555,"y":664.3574792377817},{"index":141,"x":2110.9189836527758,"y":452.78925590279056},{"index":142,"x":2108.0021543753937,"y":664.7691891676319},{"index":143,"x":2145.0469533769524,"y":453.3158664445521},{"index":144,"x":2141.6284269047405,"y":665.2883025695322},{"index":145,"x":2179.1449502127593,"y":453.9073585101752},{"index":146,"x":2175.2823821816078,"y":665.8721682503882},{"index":147,"x":2213.1631385762225,"y":454.5530409638383},{"index":148,"x":2209.0141571984236,"y":666.5124379094011},{"index":149,"x":2247.1918065144587,"y":455.2513107177858},{"index":150,"x":2242.7335146123028,"y":667.2044273103832},{"index":151,"x":2281.1295124264598,"y":455.97344295074083},{"index":152,"x":2276.54278334819,"y":667.9238190210903},{"index":153,"x":2315.057697151672,"y":456.71773296072314},{"index":154,"x":2310.360497214525,"y":668.6656895744883},{"index":155,"x":2348.9401019756688,"y":457.4700765590345},{"index":156,"x":2344.22350084123,"y":669.4176023142048},{"index":157,"x":2382.7865393340157,"y":458.2207556258255},{"index":158,"x":2378.1227479899276,"y":670.1694500079774},{"index":159,"x":2416.6143825487816,"y":458.9596043451071},{"index":160,"x":2412.041003366713,"y":670.9102688943295},{"index":161,"x":2450.43460411686,"y":459.68175284293955},{"index":162,"x":2445.9674944746885,"y":671.6346837767788},{"index":163,"x":2484.1758144805335,"y":460.3711869348845},{"index":164,"x":2479.974402420872,"y":672.3295510932846},{"index":165,"x":2519.6991019783654,"y":461.3187103849524},{"index":166,"x":2512.1876106976906,"y":673.1855966573011},{"index":167,"x":2553.58540560789,"y":462.66884606953556},{"index":168,"x":2546.009174673802,"y":674.5334271699011},{"index":169,"x":2585.8507866206373,"y":463.59124913930225},{"index":170,"x":2581.4772302807696,"y":675.5461311423879},{"index":171,"x":2617.798470806866,"y":463.9734889837114},{"index":172,"x":2617.2856615875016,"y":675.9728687627676},{"index":305,"x":2538.2707492184018,"y":1544.645848035631},{"index":306,"x":2629.11556517735,"y":1738.8448019442053},{"index":307,"x":2522.0491700339194,"y":1555.8672431262162},{"index":308,"x":2583.9112536587913,"y":1760.6971165320567},{"index":309,"x":2506.3257294398004,"y":1563.404221496112},{"index":310,"x":2528.350268054853,"y":1776.08329285433},{"index":311,"x":2496.8588925085246,"y":1566.435270525952},{"index":312,"x":2485.21144254487,"y":1779.7959589485665},{"index":313,"x":2472.5285659058345,"y":1568.1756748542505},{"index":314,"x":2449.394754180806,"y":1781.6167904311226},{"index":315,"x":2440.671496523421,"y":1569.7963363294405},{"index":316,"x":2414.5899293266734,"y":1782.908728052026},{"index":317,"x":2407.7612847578343,"y":1571.0187339198053},{"index":318,"x":2379.503922609073,"y":1783.8749796491968},{"index":319,"x":2375.1114914754316,"y":1571.920487956437},{"index":320,"x":2344.7564003911525,"y":1784.4891772758654},{"index":321,"x":2342.1077038342005,"y":1572.5057241325856},{"index":322,"x":2310.229347614197,"y":1784.8338774129766},{"index":323,"x":2308.8762073153825,"y":1572.83819582646},{"index":324,"x":2275.8450066670634,"y":1784.9854096772935},{"index":325,"x":2275.499187699134,"y":1572.985691731157},{"index":326,"x":2241.4294461614404,"y":1784.9585730972765},{"index":327,"x":2242.152807359686,"y":1572.9598071844136},{"index":328,"x":2207.067823654253,"y":1784.757629530902},{"index":329,"x":2208.753466486593,"y":1572.7643310324781},{"index":330,"x":2172.9032666572725,"y":1784.430797949138},{"index":331,"x":2175.1590150328707,"y":1572.4427992339608},{"index":332,"x":2138.7038495098063,"y":1784.0093431782677},{"index":333,"x":2141.6012997859693,"y":1572.029144145676},{"index":334,"x":2104.5212101597413,"y":1783.4754440760605},{"index":335,"x":2108.030158854343,"y":1571.5044855014041},{"index":336,"x":2070.445715262947,"y":1782.8717621515964},{"index":337,"x":2074.3539748778944,"y":1570.9077899610795},{"index":338,"x":2036.4500791888715,"y":1782.2209325266401},{"index":339,"x":2040.5998982759168,"y":1570.2615519804024},{"index":340,"x":2002.3954102169562,"y":1781.5138286729123},{"index":341,"x":2006.9069559802294,"y":1569.5618389327217},{"index":342,"x":1968.47566854654,"y":1780.7832579648987},{"index":343,"x":1973.0801117351498,"y":1568.8332659787632},{"index":344,"x":1934.0416449474012,"y":1780.0028703191003},{"index":345,"x":1939.7693775878067,"y":1568.0802592583643},{"index":346,"x":1897.2071602218289,"y":1778.5818118281165},{"index":347,"x":1908.8975806232415,"y":1566.9043825380807},{"index":348,"x":1864.3180746280548,"y":1776.8830284896812},{"index":349,"x":1874.1149648085677,"y":1565.1095151722907},{"index":350,"x":1832.1530906515943,"y":1775.603596440688},{"index":351,"x":1838.5722163906587,"y":1563.7008007424104},{"index":352,"x":1801.2867238779695,"y":1775.0599916424985},{"index":353,"x":1801.6896564037174,"y":1563.0603745546846},{"index":354,"x":1772.071985720053,"y":1775.5935946255468},{"index":355,"x":1763.1613410405103,"y":1563.780940585721},{"index":356,"x":1742.4257341322186,"y":1777.4935732444305},{"index":357,"x":1725.1883729100382,"y":1566.1955056288084},{"index":358,"x":1712.3175026680058,"y":1780.4376472828949},{"index":359,"x":1687.8616973319943,"y":1569.852952717105},{"index":388,"x":1205.1113022597337,"y":1841.1693244111484},{"index":390,"x":1170.4359389968627,"y":1844.109224694922},{"index":392,"x":1135.270975249449,"y":1846.732159662856},{"index":394,"x":1099.960973137903,"y":1848.8779419804632},{"index":396,"x":1064.2648314172573,"y":1850.4961962665438},{"index":398,"x":1028.3193929941424,"y":1851.4355323487623},{"index":400,"x":991.4671843643534,"y":1851.5396484598225},{"index":402,"x":954.349515411124,"y":1850.5647237409885},{"index":404,"x":915.9543121511855,"y":1848.115808990881},{"index":406,"x":878.1582969214777,"y":1844.040242338237},{"index":457,"x":235.31291084309657,"y":1117.9941751659737},{"index":458,"x":232.0774561520592,"y":1081.1348537673712},{"index":459,"x":229.86807654849014,"y":1044.3317274067522},{"index":461,"x":228.85484085601635,"y":1006.7751323311105},{"index":463,"x":229.21603605000004,"y":968.7972591675782},{"index":465,"x":231.37774923552115,"y":929.5341387949414},{"index":467,"x":235.62891798195795,"y":889.8372158872886}],"laundry-slide":[{"index":181,"x":2069.8227721518992,"y":1930},{"index":184,"x":2137.628601265824,"y":1930}]};
// R23: both original curb rows follow the full curve up to magazine edges.
// Seven additional anchors extend the approaches; three are clipped to stay
// clear of the actual paper. Historical scenes retain the original set.
const SOFA_R19_CURBS=new Set([69,70,71,72,73,74,75,76,78,80,82,83,84,85,86,87,88,91,92,93,94,95,96,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,119,121,306,359]);
const SOFA_R19_CURB_CLIPS={116:[1823.6316680504547,705.0570900141139],306:[2634.0187775487943,1735.8336414846303],359:[1683.4402585438042,1570.4420420201238]};
function filterCurbs(id,curbs,grid,sofaR19){const rows=(HG_CURB_EXCLUSIONS[id]||[]).filter(r=>id!=='sofa-loop'||!sofaR19||!SOFA_R19_CURBS.has(r.index));if(!rows.length)return;const seen=new Set();for(const r of rows){const o=curbs[r.index];if(!o||Math.hypot(o.x-r.x,o.y-r.y)>.005||seen.has(r.index))throw Error('curb exclusion mismatch '+id+' '+r.index);seen.add(r.index);}if(id==='sofa-loop'&&sofaR19)for(const [i,xy] of Object.entries(SOFA_R19_CURB_CLIPS)){const idx=Number(i),q=curbs[idx],ref=HG_CURB_EXCLUSIONS[id].find(r=>r.index===idx);if(!q||!ref||Math.hypot(q.x-ref.x,q.y-ref.y)>.005)throw Error('curb clip mismatch '+idx);curbs[idx]=Object.freeze({...q,x:xy[0],y:xy[1]});}const keep=curbs.filter((_,i)=>!seen.has(i));curbs.splice(0,curbs.length,...keep);grid.clear();for(const o of curbs){const key=Math.floor(o.x/cell)+','+Math.floor(o.y/cell);if(!grid.has(key))grid.set(key,[]);grid.get(key).push(o);}}

function track(id){return id==='market-rush'?window.TTRMarketTrack:id==='sofa-loop'?window.TTRSofaTrack:window.TTRSeason.get(id)?.track;}
function branches(id,T){if(id==='market-rush')return [{id:'market-conveyor',entry:T.entry,exit:T.exit,halfWidth:T.bridgeHalf,at:T.shortcutPoint,near:T.shortcutNearest}];if(id==='sofa-loop')return [{...T.shortcut,at:T.shortcutPoint,near:T.shortcutNearest}];return T.shortcuts;}
// R24: intentional gaps only along sustained straight rows. Canonical
// indices remain unchanged (replay/event IDs); the same mask feeds rendering.
function spacingMask(id,T,curbs){
 const removed=new Set(),angleGap=(a,b)=>Math.abs(Math.atan2(Math.sin(a-b),Math.cos(a-b)));
 const sofaProtected=o=>{
  if(id!=='sofa-loop')return false;
  const p=K.nearestTrack(o,T.points).p;
  if((p>.04&&p<.40)||(p>.60&&p<.80))return true;
  if(T.cable?.points?.some(([x,y])=>Math.hypot(x-o.x,y-o.y)<T.laneHalf+80))return true;
  return T.magazines?.some(({bounds:b})=>o.x>=b[0]-90&&o.x<=b[2]+90&&o.y>=b[1]-90&&o.y<=b[3]+90);
 };
 for(const side of [-1,1]){
  const row=curbs.filter(o=>o.side===side);let run=[];
  const flush=()=>{if(run.length>=6)for(let k=side>0?2:1;k<run.length-1;k+=3)removed.add(run[k]);run=[];};
  for(let i=2;i<row.length-2;i++){
   const w=row.slice(i-2,i+3),o=row[i],straight=w.every((v,j)=>!sofaProtected(v)&&angleGap(v.a,o.a)<.075&&(!j||(Math.hypot(v.x-w[j-1].x,v.y-w[j-1].y)>2.5&&Math.hypot(v.x-w[j-1].x,v.y-w[j-1].y)<46)));
   if(straight)run.push(o);else flush();
  }flush();
  // Lab's very tight inner bends contain overlapping anchors (centres only
  // 2–12 units apart for radius 9). Remove only an overlapping middle anchor
  // flanked by two retained same-side neighbours; their new span stays <=24,
  // tighter than the normal 34-unit spacing. No curve opening is created.
  if(id==='lab-finale')for(let i=1;i<row.length-1;i++){
   const a=row[i-1],b=row[i],c=row[i+1];if(removed.has(a)||removed.has(b)||removed.has(c))continue;
   const d=Math.hypot(a.x-b.x,a.y-b.y),e=Math.hypot(b.x-c.x,b.y-c.y),span=Math.hypot(a.x-c.x,a.y-c.y);
   if(Math.min(d,e)<12&&Math.max(d,e)<=16&&span<=24&&angleGap(a.a,b.a)<.4&&angleGap(b.a,c.a)<.4)removed.add(b);
  }
 }
 return removed;
}
function compile(id,sofaR19=true){const key=id==="sofa-loop"&&!sofaR19?id+"-legacy":id;if(cache.has(key))return cache.get(key);const T=track(id),bs=branches(id,T),points=T.points,N=Math.max(1,Math.ceil(T.length/34)),width=p=>typeof T.width==='function'?T.width(p):points[Math.floor(K.mod(p,1)*points.length)]?.halfWidth??T.laneHalf,objects=[...(T.props||[]),...(T.movable||[])],curbs=[],grid=new Map;
 const radius=o=>o.r??o.radius??Math.min(140,Math.hypot(o.length||0,o.width||0)/2);
 const road=q=>K.nearestTrack(q,points);
 for(let i=0;i<N;i++){const p=i/N;if(p<.008||p>.992)continue;const q=T.point(p),a=T.tangent(p),w=width(p);for(const side of [-1,1]){
  const o={x:q.x-Math.sin(a)*side*(w+10),y:q.y+Math.cos(a)*side*(w+10),a,side,r:9,length:22,solid:true};const near=road(o);
  if(near.distance<width(near.p)+4||bs.some(b=>b.near(o).distance<(b.halfWidth??T.bridgeHalf)+48)||objects.some(v=>Math.hypot(o.x-v.x,o.y-v.y)<radius(v)+o.r+5))continue;
  curbs.push(Object.freeze(o));const key=Math.floor(o.x/cell)+','+Math.floor(o.y/cell);if(!grid.has(key))grid.set(key,[]);grid.get(key).push(o);
 }}
 filterCurbs(id,curbs,grid,sofaR19);
 const gates=bs.map((b,i)=>{const u=specs[id][i],q=b.at(u),before=b.at(u-.003),after=b.at(u+.003),a=Math.atan2(after.y-before.y,after.x-before.x),w=b.halfWidth??T.bridgeHalf,postCount=Math.max(2,Math.ceil(w*2/20)),posts=Array.from({length:postCount+1},(_,j)=>{const d=-w+2*w*j/postCount;return{x:q.x-Math.sin(a)*d,y:q.y+Math.cos(a)*d,r:11,solid:true}}); const clearance=Math.min(...posts.map(o=>{const n=road(o);return n.distance-width(n.p)-o.r;}));if(clearance<8)throw Error(id+' gate conflicts with ordinary road: '+clearance);return Object.freeze({id:b.id,u,q,a,w,posts,clearance,entry:b.entry,exit:b.exit,trigger:id==='laundry-slide'?0:Math.max(.01,b.entry-.075),duration:1.5+i*.1});});
 const v={T,curbs:Object.freeze(curbs),grid,gates,spacingRemoved:spacingMask(id,T,curbs)};cache.set(key,v);return v;
}
function create(r){const cfg=compile(r.trackId,r.sofaR19V1===true);r.extraPilot={gates:cfg.gates.map(g=>({id:g.id,u:g.u,state:'closed',openingAt:null,openedAt:null,duration:g.duration})),curbContacts:0,gateContacts:0};}
function open(r,id=0){if(!r?.extraPilot)return true;const s=typeof id==='number'?r.extraPilot.gates[id]:r.extraPilot.gates.find(g=>g.id===id);return !!s&&s.state==='open';}
function step(r,SND){const cfg=compile(r.trackId,r.sofaR19V1===true),p=r.extraPilot;let lead=Math.max(...r.cars.filter(c=>!c.eliminated).map(c=>(c.lapsCompleted||0)+K.mod(c.routeStableP??c.p??0,1)));p.gates.forEach((s,i)=>{const g=cfg.gates[i];if(s.state==='closed'&&lead>=1+g.trigger){s.state='opening';s.openingAt=r.time;SND?.sfx('environmentWarning');}if(s.state==='opening'&&r.time-s.openingAt>=s.duration-1e-8){s.state='open';s.openedAt=s.openingAt+s.duration;SND?.sfx('impact');}});r.regole3d.aperto=p.gates.every(g=>g.state==='open');}
// The new authored scene is a different replay identity. Never opt old proof
// scenes in merely because a browser is running newer scripts.
function r22Enabled(r){
 if(r.r22CurbsV1!==true||r.fixedCurbsV1!==true||r.tutorial||r.r28?.cup)return false;
 const scene=s=>s==='palco-r22-low-curbs-v1'||s==='palco-r23-polish-v1'||s==='palco-r24-curb-spacing-v1'||r.trackId==='market-rush'&&s==='palco-r24-market-cart-v1';
 if((r.mode==='career'||r.mode==='elimination'&&r.careerV2)&&scene(r.careerScene))return true;
 if(r.mode==='trial'&&scene(r.trialScene))return true;
 return !r.certifiedCareer&&!r.careerV2&&!r.careerScene&&!r.trialScene&&!r.proof&&['race','elimination','online'].includes(r.mode);
}
function r24SpacingEnabled(r){
 if(r.r24CurbSpacingV1!==true||r.r23CurbPoseV1!==true||!r22Enabled(r))return false;
 const scene=r.careerScene||r.trialScene;
 return !scene||scene==='palco-r24-curb-spacing-v1'||r.trackId==='market-rush'&&scene==='palco-r24-market-cart-v1';
}
function collide(c,r){if(c.done||c.eliminated||c.tableFalling>0||c.respawnGrace>0)return;const cfg=compile(r.trackId,r.sofaR19V1===true),p=r.extraPilot;
 if(r22Enabled(r)){
  // Immutable low kerbs, like the approved Garage/Garden: wheel contact can
  // make a brief bump, but never shoves the chassis or locks it against a wall.
  // This grid contains only decorative kerbs, NOT props, gates, or table edges.
  if(c.onBridge||c.seasonBranch||c.sofaBranch||c.marketState||c.bridgeFalling>0||c.boxTransit>0){c.r22CurbTouch=false;return;}
  const ix=Math.floor(c.x/cell),iy=Math.floor(c.y/cell),spacing=r24SpacingEnabled(r);let touch=false,impact=0,hit=null;
  const vx=Math.cos(c.a)*c.speed+(c.hitVX||0)+(c.skidVX||0),vy=Math.sin(c.a)*c.speed+(c.hitVY||0)+(c.skidVY||0);
  for(let x=ix-1;x<=ix+1;x++)for(let y=iy-1;y<=iy+1;y++)for(const o of cfg.grid.get(x+','+y)||[]){
   if(spacing&&cfg.spacingRemoved.has(o)||!K.circleRotatedRect(o,c,o.r))continue;
   touch=true;const force=Math.abs(vx*Math.sin(o.a)-vy*Math.cos(o.a));if(!hit||force>impact){impact=force;hit=o;}
  }
  if(r.r23CurbPoseV1===true&&(!r.careerScene&&!r.trialScene||[r.careerScene,r.trialScene].includes('palco-r23-polish-v1')||[r.careerScene,r.trialScene].includes('palco-r24-curb-spacing-v1')||r.trackId==='market-rush'&&[r.careerScene,r.trialScene].includes('palco-r24-market-cart-v1'))){
   // Same event and visual suspension impulse as Colazione/Box/Desk. Never
   // put the chassis into airborne physics just because a low kerb is touched.
   if(hit&&!c.r22CurbTouch&&!(c.jump>0)){
    const brush=impact<50,nx=-Math.sin(hit.a)*hit.side,ny=Math.cos(hit.a)*hit.side,lato=Math.sign(-Math.sin(c.a)*nx+Math.cos(c.a)*ny)||1,R=r.regole3d;
    if(R.colpi.length<64)R.colpi.push({auto:r.cars.indexOf(c),pezzo:cfg.curbs.indexOf(hit),forza:impact,lato,struscia:brush,vx:vx/45,vz:vy/45});
    p.curbContacts++;R.conti[brush?'strusciate':'scavalcate']++;if(c===r.player)r.cordoliMiei=(r.cordoliMiei||0)+1;
    if(!brush)c.speed*=.985;
   }
   c.r22CurbTouch=touch;return;
  }
  if(touch&&!c.r22CurbTouch&&!(c.jump>0)&&!(c.jumpCd>0)&&impact>45){
   // Existing jump state can suppress collisions with low props. Do not start it
   // if the predicted 130ms sweep could reach any real obstacle.
   const next={x:c.x+.13*(Math.cos(c.a)*c.speed+(c.hitVX||0)+(c.skidVX||0)),y:c.y+.13*(Math.sin(c.a)*c.speed+(c.hitVY||0)+(c.skidVY||0))},radius=Math.hypot(c.width||28,c.length||45)*.5+12;
   if(!(r.regole3d.oggetti||[]).some(o=>(o.solid||o.movable)&&Number.isFinite(o.r)&&K.segmentCircle(c,next,o,o.r+radius+.13*Math.hypot(o.vx||0,o.vy||0)))){c.jump=c.jumpTotal=.13;c.jumpCd=.24;}
   c.speed*=.985;p.curbContacts++;r.regole3d.conti.scavalcate++;if(c===r.player)r.cordoliMiei=(r.cordoliMiei||0)+1;
  }
  c.r22CurbTouch=touch;return;
 }
 if(!c.onBridge&&!c.seasonBranch&&!c.sofaBranch&&!c.marketState&&!c.jump){const ix=Math.floor(c.x/cell),iy=Math.floor(c.y/cell);for(let x=ix-1;x<=ix+1;x++)for(let y=iy-1;y<=iy+1;y++)for(const o of cfg.grid.get(x+','+y)||[])if(K.resolvePropContact(c,o,{fixed:true,restitution:.10})){p.curbContacts++;r.regole3d.conti.strusciate++;if(c===r.player)r.cordoliMiei=(r.cordoliMiei||0)+1;}}
 // A closed branch is unavailable via its existing entry validator; no artificial collider post.
}
window.TTRExtraPilot=Object.freeze({ids:Object.keys(specs),track,curbs:(id,sofaR19=true)=>compile(id,sofaR19).curbs,gates:id=>compile(id).gates,create,step,open,collide,r22Enabled,r24SpacingEnabled,spacingRemoved:(id,sofaR19=true)=>{const a=compile(id,sofaR19);return a.curbs.flatMap((o,i)=>a.spacingRemoved.has(o)?[i]:[]);}});
})();
