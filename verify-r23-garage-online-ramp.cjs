'use strict';
const A=require('node:assert/strict'),test=require('node:test'),fs=require('node:fs'),vm=require('node:vm');
test('Garage native spring stays continuous through 20Hz local prediction, remote interpolation and delayed jump flags',()=>{
 const E=require('./race/r45-bagno-r11-online-lab.cjs'),{browser}=require('./race/r45-pageless.cjs');
 const p=browser({w:926,h:428});p.TTR_PAGELESS=true;p.document.baseURI='http://localhost/index.html';
 for(const s of E.loadScripts())s.runInContext(p,{timeout:20000});
 // Test the production netcode module (the replay harness may omit it).
 if(!p.TTROnlineNet)vm.runInContext(fs.readFileSync('site/js/21-online-netcode.js','utf8'),p);
 let code=fs.readFileSync('site/assets/palco3d/palco3d.js','utf8'),anchor='hgInstall(Ps);const ggLegacyScenes=';A(code.includes(anchor));
 code=code.replace(anchor,`window.garageNetRampTests=()=>{
 const G=TTRGarageChatV22,T=G.track,P=G.pista,D=ggChatScene,lip=P.MOLLA.stacco,at=(t,speed,cross=.024)=>{const u=(lip+(t-cross)*speed/45)/P.T.LUNG;return {...T.point(u),a:T.tangent(u)}};
 const scenarios=[];
 for(const [lead,latency,jitter,speed] of [[.06,.02,.018,308],[-.09,.02,.018,308],[.07,.04,.05,250],[-.12,.04,.05,250]]){
  const frames=[],known=[],n={},out=[];
  for(let i=-16;i<=24;i++){
   const t=i*.05,{x,y,a}=at(t,speed),jump=t>=.024?Math.max(0,.58-(t-.024)):0;
   frames.push({x,y,a,s:speed,ms:1000*t,arrival:t+latency+jitter*(i%3===0?1:0),visual:{jump,jumpTotal:jump>0?.58:0,onBridge:false,deskExitRamp:false}});
  }
  for(let k=-35;k<=70;k++){
   const now=k/60;
   while(frames.length&&frames[0].arrival<=now)known.push(frames.shift());
   if(known.length===0)continue;
   const packet=known.at(-1),q=TTROnlineNet.pose(known,(now+lead)*1000,100);if(!q)continue;
   const v={...q.visual,x:q.x,y:q.y,a:q.a,speed:q.s},c={...packet.visual,netState:packet,speed,shortcutRespawns:0};
   const tot=v.jumpTotal||c.jumpTotal||1.13,g={t:now+2,ggGate:1};
   const x={vola:v.jump>0,tot,u:v.jump>0?Math.max(0,Math.min(1,1-v.jump/tot)):0};
   const ground=G.mainHeight(v),oldHeight=x.vola&&Math.abs(tot-.58)<.015?Math.max(ground,ttrR22LaunchPose(P.MOLLA.cima,.65,x.u,tot,speed).height):ground;
   out.push({t:now,x:q.x,y:q.y,height:D.stato.quota(n,c,v,x,g),old:oldHeight,phase:n.volo??0,air:!!n.aria,clock:!!n.ggSpring,confirmed:!!n.ggSpring?.confirmed});
  }
  scenarios.push({lead,latency,jitter,speed,out});
 }
 // Report showed successful bridge traversals. A late server surface switch
 // must not change the displayed support plane of the delayed client pose.
 const branch=T.shortcutPoint(.55),n={c:{onBridge:false}};
 const a=D.stato.quota(n,{onBridge:false,deskExitRamp:false,speed:250},{...branch,onBridge:true,deskExitRamp:false},{vola:false,tot:0,u:0},{ggGate:1});
 const wheel=D.stato.suolo(branch.x/45,branch.y/45,n),m={c:{onBridge:true}},main=T.point(.65);
 const flat=D.stato.quota(m,{onBridge:true,speed:250},{...main,onBridge:false,deskExitRamp:false},{vola:false,tot:0,u:0},{ggGate:1});
 const flatWheel=D.stato.suolo(main.x/45,main.y/45,m);
 return {scenarios,bridge:a,wheel,flat,flatWheel};
 };${anchor}`);
 new vm.Script(code,{filename:'native-stage'}).runInContext(p,{timeout:30000});
 const q=vm.runInContext('garageNetRampTests()',p,{timeout:30000});
 let before=0,after=0;
 for(const {out,lead,latency,jitter,speed} of q.scenarios){
  const deltas=key=>out.slice(1).map((v,i)=>Math.abs(v[key]-out[i][key]));
  const old=Math.max(...deltas('old')),fresh=Math.max(...deltas('height'));
  before=Math.max(before,old);after=Math.max(after,fresh);
  A(fresh<(jitter>.02?.36:.21),`discontinuity ${fresh} lead ${lead}, jitter ${jitter}`);
  A(out.some(v=>v.clock&&v.confirmed));A(out.some(v=>v.clock&&v.height>1.65));
  A(out.at(-1).height===0&&!out.at(-1).clock);
  const flights=out.filter(v=>v.clock&&v.air);
  A(flights.slice(1).every((v,i)=>Math.abs(v.height-flights[i].height)<.21));
  A(flights.slice(1).every((v,i)=>v.phase+1e-8>=flights[i].phase));
  console.log({lead,latency,jitter,speed,oldMaxHeightStep:old,newMaxHeightStep:fresh});
 }
 A(before>1.4);A(after<.36);A(q.bridge>1.1);A(Math.abs(q.bridge-q.wheel)<1e-7);A.equal(q.flat,0);A.equal(q.flatWheel,0);
});
