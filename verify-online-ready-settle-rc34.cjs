'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),test=require('node:test');
const s=fs.readFileSync('site/lab-r22d/js/06-game-legacy.js','utf8');
const a=s.indexOf('function cameraIntroRemaining('),b=s.indexOf('const palcoWanted=',a);
function harness({local=false,palco=false,hidden=false}={}){
 let now=0,timers=[],sent=[]; const r={trackId:'colazione-turbo',countdown:3,palco:palco?{}:null,cameraIntroPending:!palco,cameraIntroUntil:0};
 const g={race:r,onlineSession:{started:true,allLoaded:false,loadStartedAt:0},onlineSocket:{localLicense:local,readyState:1},onlineRttMs:70,WebSocket:{OPEN:1},PALCO_INTRO:2.8,document:{hidden},performance:{now:()=>now},setTimeout:(fn,delay)=>{timers.push({fn,at:now+delay});return timers.length;},onlineSend:d=>sent.push(d)};
 vm.createContext(g);vm.runInContext(s.slice(a,b)+';this.notify=cameraNotifyLoaded;',g);
 function tick(t){while(timers.length&&timers[0].at<=t){let x=timers.shift();now=x.at;x.fn();}now=t;}
 return {g,r,sent,tick,notify:()=>g.notify(r)};
}
test('real 2D: first painted intro, 2.8 seconds + two seconds; readiness only once, unchanged countdown',()=>{
 const h=harness();h.notify();h.tick(100);assert.equal(h.sent.length,0);
 h.r.cameraIntroPending=false;h.r.cameraIntroUntil=2900;h.notify();h.notify();h.tick(2899);assert.equal(h.sent.length,0);h.tick(2900);h.tick(4899);assert.equal(h.sent.length,0);h.tick(4900);assert.equal(h.sent.length,1);h.notify();assert.equal(h.sent.length,1);assert.equal(h.r.countdown,3);assert.equal(h.g.onlineSession.startupReady.settleMs,2000);assert.equal(h.g.onlineSession.startupReady.rttAtReadyMs,70);assert.equal(h.g.onlineSession.startupReady.placement,'after-local-overview');
});
test('real 3D: wait before loaded, not during the shared authoritative panorama',()=>{
 const h=harness({palco:true});h.notify();h.tick(1999);assert.equal(h.sent.length,0);h.tick(2000);assert.equal(h.sent.length,1);assert.equal(h.g.onlineSession.startupReady.placement,'before-server-overview');assert.equal(h.r.countdown,3);
});
test('local certified mode and hidden tab retain original readiness deadline',()=>{
 const local=harness({local:true});local.r.cameraIntroPending=false;local.r.cameraIntroUntil=2800;local.notify();local.tick(2800);assert.equal(local.sent.length,1);assert.equal(local.g.onlineSession.startupReady,undefined);
 const hidden=harness({hidden:true});hidden.notify();assert.equal(hidden.sent.length,1);
});
test('all_loaded or obsolete race during hold cancels readiness side effects; closed transport never marks loaded',()=>{
 const running=harness({palco:true});running.notify();running.g.onlineSession.allLoaded=true;running.tick(2000);assert.equal(running.sent.length,0);
 const old=harness({palco:true});old.notify();old.g.race={};old.tick(2000);assert.equal(old.sent.length,0);
 const closed=harness({palco:true});closed.notify();closed.g.onlineSocket.readyState=3;closed.tick(2000);assert.equal(closed.sent.length,0);assert.equal(closed.r.cameraLoadedSignaled,undefined);closed.g.onlineSocket.readyState=1;closed.notify();assert.equal(closed.sent.length,1);
 assert(s.includes("if(!d.running&&!d.finished){clearTimeout(race.cameraLoadTimer);race.cameraLoadTimer=null;race.cameraLoadedSignaled=true;onlineSend({type:'loaded',track:race.trackId});}"));
});
const {createService}=require('./race/server.js');
async function wsPeer(url){
 const ws=new WebSocket(url),messages=[],waiters=[];
 ws.onmessage=e=>{if(typeof e.data!=='string')return;const m=JSON.parse(e.data);messages.push(m);for(const w of waiters.slice())if(w.f(m)){clearTimeout(w.timer);waiters.splice(waiters.indexOf(w),1);w.resolve(m);}};
 return {ws,messages,send(d){ws.send(JSON.stringify({...d,ruleset:'R45-DRIVING-C6'}));},wait(f){const match=messages.find(f);if(match)return Promise.resolve(match);return new Promise((resolve,reject)=>{const w={f,resolve,timer:setTimeout(()=>reject(Error('WebSocket wait timeout')),10000)};waiters.push(w);});}};
}
for(const three of [false,true])test('real local WebSocket service '+(three?'3D':'2D')+': fast player cannot start before slow ready; shared countdown',async()=>{
 const svc=createService({allowNoOrigin:true,maxActive:1}),peers=[];
 try{
  await new Promise(resolve=>svc.server.listen(0,'127.0.0.1',resolve));const url='ws://127.0.0.1:'+svc.server.address().port+'/ws-r16',track='colazione-turbo';
  const p=await wsPeer(url),q=await wsPeer(url);peers.push(p,q);await Promise.all([p.wait(x=>x.type==='hello'),q.wait(x=>x.type==='hello')]);if(three)for(const peer of [p,q])peer.send({type:'snapshot_mode',mode:'json',palco3d:1});
  p.send({type:'create',name:'QA-A',car:0,capacity:4,track});const j=await p.wait(x=>x.type==='joined');q.send({type:'join',name:'QA-B',car:1,code:j.code});await q.wait(x=>x.type==='joined');await p.wait(x=>x.type==='room_state'&&x.members.length===2);
  p.send({type:'ready',ready:true});q.send({type:'ready',ready:true});await p.wait(x=>x.type==='room_state'&&x.members.length===2&&x.members.every(m=>m.ready));p.send({type:'start'});const starts=await Promise.all([p.wait(x=>x.type==='start'),q.wait(x=>x.type==='start')]);assert.equal(starts[0].palco3d===1,three);assert.equal(starts[1].palco3d===1,three);
  p.send({type:'loaded',track});await new Promise(r=>setTimeout(r,2000));assert(!p.messages.some(x=>x.type==='all_loaded'));assert(!p.messages.some(x=>x.type==='snapshot'&&x.state?.tick>0));q.send({type:'loaded',track});await Promise.all([p.wait(x=>x.type==='all_loaded'),q.wait(x=>x.type==='all_loaded')]);
  const a=await p.wait(x=>x.type==='snapshot'&&x.state?.tick>0),b=await q.wait(x=>x.type==='snapshot'&&x.state?.tick===a.state.tick);assert.equal(a.state.countdown,b.state.countdown);assert(a.state.countdown>2);assert.equal(a.state.time,0);if(three){assert(a.state.r3.i>2);assert.equal(a.state.r3.i,b.state.r3.i);}
 }finally{for(const p of peers)p.ws.close();await svc.close();}
});
