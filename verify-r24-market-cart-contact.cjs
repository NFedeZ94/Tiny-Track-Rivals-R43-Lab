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
