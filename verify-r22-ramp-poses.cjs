'use strict';
const A=require('node:assert/strict'),test=require('node:test'),fs=require('node:fs'),vm=require('node:vm');
test('native R22 ramp support and flights are continuous and use submitted poses',()=>{
 const E=require('./race/r45-bagno-r11-online-lab.cjs'),{browser}=require('./race/r45-pageless.cjs');
 const p=browser({w:926,h:428});p.TTR_PAGELESS=true;p.document.baseURI='http://localhost/index.html';
 for(const s of E.loadScripts())s.runInContext(p,{timeout:20000});
 let code=fs.readFileSync('site/assets/palco3d/palco3d.js','utf8'),anchor='hgInstall(Ps);const ggLegacyScenes=';
 A(code.includes(anchor));
 code=code.replace(anchor,`window.rampTests=()=>{
  const results={},car={speed:220},read=(scene,c,pos,jumpTotal=0,u=0,g={ggGate:1})=>{
   const n={c};const height=scene.stato.quota(n,c,pos,{vola:jumpTotal>0,tot:jumpTotal,u},g);
   return {height,pitch:n.pend||0};
  };
  const G=TTRGarageChatV22,gg=ggChatScene,m=G.pista.MOLLA,L=G.pista.T.LUNG;
  const before=G.track.point((m.stacco-.01)/L),lip=G.track.point((m.stacco+.001)/L);
  results.garageBefore=read(gg,car,before).height;
  results.garageTakeoff=read(gg,{...car,routeStableP:(m.stacco-.01)/L},lip,.58,0).height;
  results.garageLand=read(gg,car,G.track.point((m.stacco+3)/L),.58,1).height;
  results.garageBranch=Array.from({length:101},(_,i)=>read(gg,{...car,onBridge:true},G.track.shortcutPoint(i/100)).height);
  const garden=GardenV21,g=gdChatScene,tube=garden.v21.TUBI[0],length=garden.v21.T.LUNG,s=tube.stacco;
  results.gardenTubeBefore=read(g,car,garden.main.point(s/length)).height;
  results.gardenTubeTakeoff=read(g,car,garden.main.point((s+.01)/length),.21,0).height;
  results.gardenTubeLand=read(g,car,garden.main.point((s+1.4)/length),.21,1).height;
  results.gardenBridges=garden.shortcuts.map(b=>Array.from({length:101},(_,i)=>{
   const pos=b.point(i/100),c={...car,...b.point(Math.max(0,i/100-.09)),gardenBranch:b.id,onBridge:true};
   return read(g,c,pos).height;
  }));
  // Actual bundled wheel support and rotation solve (not a stubbed model).
  const wheels=[{a:.35,b:.3},{a:.35,b:-.3},{a:-.35,b:.3},{a:-.35,b:-.3}];
  const support=Array.from({length:41},(_,i)=>{const pos=G.track.shortcutPoint(.55+i*.01),q=G.track.shortcutNearest(pos),c={...car,onBridge:true};
   const a=G.track.shortcutTangent(),n={c};
   return Am(wheels,Em(wheels,pos.x/45,pos.y/45,a,(xx,zz)=>gg.stato.suolo(xx,zz,n))).bec;
  });
  results.garageWheelPitch=support;
  return results;
 };${anchor}`);
 new vm.Script(code,{filename:'native-stage'}).runInContext(p,{timeout:30000});
 const q=vm.runInContext('rampTests()',p,{timeout:30000});
 const continuous=(a,delta)=>a.slice(1).forEach((v,i)=>A(Math.abs(v-a[i])<=delta,`${i}: ${v} - ${a[i]}`));
 A(Math.abs(q.garageBefore-q.garageTakeoff)<.04);A(q.garageTakeoff>=1.64&&q.garageTakeoff<1.7);A.equal(q.garageLand,0);
 continuous(q.garageBranch,.15);A.equal(q.garageBranch[100],0);
 A(Math.abs(q.gardenTubeBefore-q.gardenTubeTakeoff)<.03);A(q.gardenTubeTakeoff>=.20&&q.gardenTubeTakeoff<.22);A.equal(q.gardenTubeLand,0);
 for(const a of q.gardenBridges){continuous(a,.15);A(a[100]<.005);}
 A(q.garageWheelPitch.every(Number.isFinite));
 console.log({garageLaunch:q.garageTakeoff,gardenLaunch:q.gardenTubeTakeoff});
});
