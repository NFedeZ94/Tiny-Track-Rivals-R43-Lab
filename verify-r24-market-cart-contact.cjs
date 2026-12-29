'use strict';
const A=require('node:assert/strict'),test=require('node:test'),fs=require('node:fs'),vm=require('node:vm');
const E=require('./race/r45-bagno-r11-online-lab.cjs'),{browser}=require('./race/r45-pageless.cjs');
function context(){const p=browser({w:926,h:428});p.TTR_PAGELESS=true;p.document.baseURI='http://localhost/index.html';for(const s of E.loadScripts())s.runInContext(p,{timeout:20000});return p;}
function crossing(p,{flag=true,width=44,length=64,offset=0,from=-3,to=3,heading=0,speed=250,cd=0,grace=0,drift=0}={}){
 const T=p.TTRMarketTrack,cart=T.cart,rule=p.TTRMarketRules;
 const at=(u,v)=>({x:cart.x+Math.cos(cart.a)*u-Math.sin(cart.a)*v,y:cart.y+Math.sin(cart.a)*u+Math.cos(cart.a)*v});
 const old=at(from,offset-drift),c={...at(to,offset),a:cart.a+heading,p:cart.p,routeStableP:cart.p,width,length,speed,jump:0,jumpCd:cd,respawnGrace:grace,flags:[false,false,false],profile:{max:330},lapsCompleted:0};const r={mode:'race',player:c,time:20,marketCartContactV1:flag};const rec=[],sounds=[];
 const ok=rule.environment(c,old,1/60,r,(_c,reason)=>rec.push(reason),{sfx:s=>sounds.push(s)});
 return {ok,jump:c.jump,cd:c.jumpCd,count:c.marketCartJumps||0,rec,sounds,c};
}
test('real Market geometry: center and overlapping majority trigger, off-ramp/reverse/slow/teleport/cooldown remain rejected on both client trees',()=>{
 for(const root of ['site','site/lab-r22d']){
  const p=context();if(root!=='site')vm.runInContext(fs.readFileSync(root+'/js/28-market-rush.js','utf8'),p);
  const hits=[{}, {offset:30,width:36},{offset:-30,width:36},{offset:27,width:64},{offset:-27,width:64},{heading:.36,width:44},{offset:25,drift:8,width:44}];
  for(const params of hits){const a=crossing(p,params);A.equal(a.ok,true);A.equal(a.jump,.68,JSON.stringify(params));A.equal(a.cd,1.4);A.equal(a.count,1);A.equal(a.rec.length,0);A.equal(a.sounds.filter(x=>x==='ramp').length,1);}
  for(const params of [{offset:47},{offset:-47},{offset:42,width:64},{heading:.46},{from:3,to:-3},{speed:145},{speed:-250},{cd:.1},{grace:.3},{from:-30,to:30}]){
   const a=crossing(p,params);A.equal(a.jump,0,JSON.stringify(params));A.equal(a.count,0);
  }
  for(const params of [{offset:30,width:36},{offset:27,width:64},{heading:.36,width:44}])A.equal(crossing(p,{...params,flag:false}).jump,0,'legacy full-fit is retained');
  A.equal(crossing(p,{flag:false}).jump,.68);
 }
});
test('existing sauce hazard still penalises a marginal slow landing, faster valid jumps clear it, and driving without jumping is penalised',()=>{
 const p=context(),T=p.TTRMarketTrack,R=p.TTRMarketEvents;
 for(const speed of [146,160,250,308]){const a=crossing(p,{speed}),c=a.c;A.equal(c.jump,.68);
  const race={player:c,marketEvents:[{kind:'sauce',active:true,hits:0}]};let hitFrames=0;
  for(let i=0;i<60;i++){Object.assign(c,T.sauce.point(T.cart.p+speed*i/60/T.length,.60));c.jump=Math.max(0,.68-i/60);c.speed=speed;c.jamTimer=0;R.effect(race,c,1/60,{sfx(){}});if(c.jamTimer>0)hitFrames++;}
  speed===146?A(hitFrames>0):A.equal(hitFrames,0);console.log({speed,launchDuration:.68,hitFrames});
 }
 const c={speed:250,jump:0},race={player:c,marketEvents:[{kind:'sauce',active:true,hits:0}]};
 Object.assign(c,T.sauce.point((T.sauce.start+T.sauce.end)/2,.60));R.effect(race,c,1/60,{sfx(){}});A(c.jamTimer>0);
});
test('actual native renderer at 60Hz: tray crest launches continuously, airborne pitch follows arc, online display flag/timer lag does not erase the jump',()=>{
 const p=context();
 if(!p.TTROnlineNet)vm.runInContext(fs.readFileSync('site/js/21-online-netcode.js','utf8'),p);
 let code=fs.readFileSync('site/assets/palco3d/palco3d.js','utf8'),anchor='hgInstall(Ps);const ggLegacyScenes=';A(code.includes(anchor));
 code=code.replace(anchor,`window.marketFlightTest=()=>{
 const cart=MR.cart,scene=mrPilotScene,speed=250,point=(d,v=0)=>({x:cart.x+Math.cos(cart.a)*d-Math.sin(cart.a)*v,y:cart.y+Math.sin(cart.a)*d+Math.cos(cart.a)*v,a:cart.a}),pose=n=>{const c={speed},v={...point(n),speed};return scene.stato.quota({},c,v,{vola:false,tot:0,u:0},{});};
 const before=pose(-.01),offline=[];
 for(let i=0;i<=41;i++){const u=Math.min(1,i/60/.68),v={...point(speed*.68*u),speed},n={};offline.push({t:i/60,x:v.x,y:v.y,h:scene.stato.quota(n,{speed},v,{vola:true,tot:.68,u},{}),pitch:n.pend||0,old:.78*Math.sin(u*Math.PI)});}
 const frames=[],known=[],online=[],n={};for(let k=-8;k<=20;k++){const t=k*.05,v=point(speed*(t-.023)),jump=t>=.023?Math.max(0,.68-(t-.023)):0;frames.push({...v,s:speed,ms:t*1000,arrival:t+.02+(k%4===0?.025:0),visual:{jump,jumpTotal:jump>0?.68:0,onBridge:false}});}
 for(let k=-20;k<=57;k++){const t=k/60;while(frames.length&&frames[0].arrival<=t)known.push(frames.shift());if(!known.length)continue;
 const last=known.at(-1),q=TTROnlineNet.pose(known,(t+.05)*1000,100);const v={...q.visual,x:q.x,y:q.y,a:q.a,speed:q.s},c={...last.visual,netState:last,speed,width:44,length:64,a:q.a,shortcutRespawns:0};
 const tot=v.jumpTotal||c.jumpTotal||1.13,u=v.jump>0?Math.max(0,Math.min(1,1-v.jump/tot)):0;
 const h=scene.stato.quota(n,c,v,{vola:v.jump>0,tot,u},{t:t+2,mrContactV1:true});online.push({t,x:v.x,y:v.y,h,pitch:n.pend||0,air:!!n.aria,age:n.mrFlight?.age??null,confirmed:!!n.mrFlight?.confirmed});
 }
 return {before,offline,online};
 };${anchor}`);
 new vm.Script(code,{filename:'native-stage'}).runInContext(p,{timeout:30000});
 const q=vm.runInContext('marketFlightTest()',p,{timeout:30000});
 A(Math.abs(q.before-.16)<.001);A.equal(q.offline[0].h,.16);A(q.offline.at(-1).h<1e-8);
 A(Math.max(...q.offline.map(v=>v.h))>.75);A(q.offline.every(v=>Number.isFinite(v.pitch)&&Math.abs(v.pitch)<=.4));
 A(q.offline.slice(1).every((v,i)=>Math.abs(v.h-q.offline[i].h)<.10));A(q.online.some(v=>v.confirmed&&v.h>.7));A(q.online.at(-1).h<.001);
 const frames=q.online.filter(v=>v.age!=null);
 A(frames.slice(1).every((v,i)=>v.age>=frames[i].age&&Math.abs(v.h-frames[i].h)<.15));
 console.log({actualCrest:q.before,flightPeak:Math.max(...q.offline.map(v=>v.h)),maxSingleFrameHeightStep:Math.max(...q.offline.slice(1).map((v,i)=>Math.abs(v.h-q.offline[i].h))),pitchRange:[Math.min(...q.offline.map(v=>v.pitch)),Math.max(...q.offline.map(v=>v.pitch))],onlinePeak:Math.max(...q.online.map(v=>v.h))});
 if(process.env.TTR_MARKET_POSES)fs.writeFileSync(process.env.TTR_MARKET_POSES,JSON.stringify(q));
});
