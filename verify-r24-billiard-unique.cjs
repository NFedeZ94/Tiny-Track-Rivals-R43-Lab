'use strict';
const A=require('node:assert/strict'),test=require('node:test'),fs=require('node:fs'),vm=require('node:vm');
const E=require('./race/r45-bagno-r11-online-lab.cjs'),{browser}=require('./race/r45-pageless.cjs');
function context(){const p=browser({w:926,h:428});p.TTR_PAGELESS=true;p.document.baseURI='http://localhost/index.html';for(const s of E.loadScripts())s.runInContext(p,{timeout:20000});return p;}
test('same rules on authority and fallback: remove only redundant static rack collider safely outside lane; retain all numbered physics props',()=>{
 for(const root of ['site','site/lab-r22d']){
  const p=context();if(root!=='site')vm.runInContext(fs.readFileSync(root+'/js/15b-box-biliardo-rules.js','utf8'),p);
  const old=p.TTRBoxRules.obstacles(false),fresh=p.TTRBoxRules.obstacles(true),dup=old.find(o=>o.type==='box-ball'&&o.n===0);
  A(dup&&!dup.movable&&dup.solid);A.equal(old.length-fresh.length,1);
  A.equal(JSON.stringify(old.filter(o=>o!==dup)),JSON.stringify(fresh));
  A.deepEqual(Array.from(fresh.filter(o=>o.type==='box-ball').map(o=>o.n)).sort((a,b)=>a-b),[1,2,3,4,5,6,7,8,9,10,11]);
  A(p.TTRBoxTrack.nearest(dup).distance>p.TTRBoxTrack.laneHalf+dup.r+60);
  A(dup.x>1100&&dup.x<1200);A.equal(fresh.filter(o=>o.movable).length,3);
  const source=fs.readFileSync(root+'/js/06-game-legacy.js','utf8');
  A.match(source,/const unique=race\?\.r24BilliardUniqueV1===true;props\.push\(\.\.\.BR\.obstacles\(unique\)\)/);
  A.match(source,/!BR\.movableBall\(o\)&&\(!unique\|\|o\.n!==0\)/);
  console.log({root,removed:[dup.x,dup.y],roadDistance:p.TTRBoxTrack.nearest(dup).distance});
 }
});
test('native actual Three static UV tiles plus live ball meshes have 1–15 once and no white at idle; moving/pocketed/gate/ordinary shots never duplicate',()=>{
 const p=context();let code=fs.readFileSync('site/assets/palco3d/palco3d.js','utf8'),anchor='hgInstall(Ps);const ggLegacyScenes=';A(code.includes(anchor));
 code=code.replace(anchor,`window.uniqueBalls=()=>{
 const S=new eo,n={S,mat:{lucido:new we({vertexColors:true})},sfTondo:bd('tondo'),anelli:{A:{},C:{}},scia:{map:{offset:{}}},metti(g,m){const mesh=new xe(g,m);S.add(mesh);return mesh;}};
 B0(n);
 const stat=S.children[0].geometry.attributes.uv,staticIds=new Set();
 for(let i=0;i<stat.count;i++)staticIds.add(Math.floor(stat.getX(i)*4)+4*Math.floor((1-stat.getY(i))*4));
 const dynamic=[...TTRBoxTrack.balls.filter(x=>[9,10,11].includes(x.n)),{n:12,x:1350,y:1100},{n:13,x:1700,y:1120}].map(x=>({n:x.n,x:x.x/45,z:x.y/45,y:0,via:false}));
 const frame=(colpo,tiro=null,unique=true,rows=dynamic)=>{F0(n,{r24BilliardUniqueV1:unique,biglie:rows,colpo,tiro,fiches:[],aperta:colpo>=1.5},1/60,0,{schizzi(){},nuvola(){}});const a=n.mosse;return [...staticIds,...[...a.biglie.values(),a.porta,a.riposo,a.bianca,a.chiama,a.rackDuplicate].filter(x=>x.m.visible).map(x=>x.n)].sort((a,b)=>a-b);};
 const idle=frame(null),legacy=frame(null,null,false),after=frame(null),timeline=[];
 for(let i=1;i<=180;i++)timeline.push(frame(i/60,{x:30,z:21,a:0,eta:.8,colpita:false}));
 G0(n);const ordinary=frame(null,{x:30,z:21,a:0,eta:.8,colpita:false});
 const pocket=frame(null,null,true,dynamic.map(x=>x.n===10?{...x,via:true}:x));
 const absent=frame(null,null,true,dynamic.filter(x=>x.n!==12));
 return {staticIds:[...staticIds],idle,legacy,after,timeline,ordinary,pocket,absent,preview:ng.prova.stato};
 };${anchor}`);
 new vm.Script(code,{filename:'native-stage'}).runInContext(p,{timeout:30000});
 const q=vm.runInContext('uniqueBalls()',p,{timeout:30000}),ids=Array.from({length:15},(_,i)=>i+1);
 A.deepEqual(Array.from(q.staticIds).sort((a,b)=>a-b),ids.slice(0,8));
 A.deepEqual(Array.from(q.idle),ids);A.deepEqual(Array.from(q.after),ids);
 A.equal(q.legacy.filter(n=>n===9).length,2); // archived mode retains actual old collider
 for(const a of q.timeline){A.equal(a.length,new Set(a).size);A(a.filter(n=>n===0).length<=1);}
 A(q.timeline[10].includes(0));A(!q.timeline[10].includes(14));
 A(!q.timeline.at(-1).includes(15));A(q.timeline.at(-1).includes(14));
 A(q.ordinary.includes(0));A.equal(q.ordinary.filter(n=>n===0).length,1);A(!q.pocket.includes(10));A(!q.absent.includes(12));A.equal(q.absent.length,new Set(q.absent).size);
 A.equal(q.preview.r24BilliardUniqueV1,true);A.equal(q.preview.colpo,null);A.deepEqual(Array.from(q.preview.biglie.map(x=>x.n)),[9,10,11,12,13]);
});
test('fallback gate balls use true 14/15 numbers and one cue only during gate motion',()=>{
 for(const root of ['site','site/lab-r22d']){
  const p=context();if(root!=='site')vm.runInContext(fs.readFileSync(root+'/js/15b-box-biliardo-rules.js','utf8'),p);
  const seen=[];p.TTRPropArt={billiard:(g,o)=>{seen.push(o.n);return true;}};
  const r={time:0,regole3d:{mossa:null,cancello:[{x:2376,y:179,r:40,solid:true},{x:2050,y:400,r:40,solid:true,resta:true}]}},ctx=new Proxy({}, {get(){return()=>{}},set(){return true}});
  p.TTRBoxRules.drawGate(ctx,r);A.deepEqual(seen,[14,15]);seen.length=0;
  r.regole3d.mossa=0;r.time=.4;p.TTRBoxRules.drawGate(ctx,r);A.deepEqual(seen,[0,15]);A(p.TTRBoxRules.gateShot(r));seen.length=0;
  r.time=1.6;r.regole3d.cancello[0].pocketed=true;p.TTRBoxRules.drawGate(ctx,r);A.deepEqual(seen,[0,15]);seen.length=0;
  r.time=2.36;p.TTRBoxRules.drawGate(ctx,r);A.deepEqual(seen,[14]);A(!p.TTRBoxRules.gateShot(r));
 }
});
