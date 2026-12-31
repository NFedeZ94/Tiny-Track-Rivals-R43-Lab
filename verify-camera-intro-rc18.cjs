'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict'),test=require('node:test');
const site=path.join(__dirname,'site'),read=f=>fs.readFileSync(path.join(site,f),'utf8');
test('the 2D and 3D presentation cameras share a settled, monotonic intro curve',()=>{
 const old='const t=Math.max(0,Math.min(1,(left-.15)/2.45))';
 for(const p of ['js/06a-game-draw-utils.js','lab-r22d/js/06a-game-draw-utils.js']){
  const s=read(p),start=s.indexOf('function startCameraWeight('),end=s.indexOf('parts.startCamera=',start);
  assert(start>=0&&end>start&&!s.includes(old));
  let g={};vm.createContext(g);vm.runInContext(s.slice(start,end)+';this.weight=startCameraWeight;this.camera=startCamera;',g);
  assert.equal(g.weight(2.8),1);assert.equal(g.weight(2.5),1);assert.equal(g.weight(.20),0);assert.equal(g.weight(0),0);
  let prev=1;for(let i=0;i<169;i++){let w=g.weight(2.8-i/60);assert(w<=prev+1e-12&&w>=0&&w<=1);prev=w;}
  let near=g.camera(0,932,430,2000,1100,.94,450,300,.7),far=g.camera(2.8,932,430,2000,1100,.94,450,300,.7);
  assert.equal(near.zoom,.7);assert.equal(near.x,450);assert.equal(far.x,1000);assert(far.zoom<near.zoom*.8);
 }
 const mesh=read('assets/palco3d/palco3d.js');assert(mesh.includes('const TTR_NATIVE_RACE_ELEVATION=50;'));assert.equal((mesh.match(/telecamera:\{gradi:TTR_NATIVE_RACE_ELEVATION,distanza:23,campo:28\.300286203955547\}/g)||[]).length,7);for(const n of ['market','sofa','playroom','laundry','terrazza','laboratorio'])assert.equal((read('assets/palco3d/'+n+'.js').match(/telecamera: \{ gradi: 50, distanza: 23, campo: 28\.300286203955547 \}/g)||[]).length,1);assert.equal((read('assets/palco3d/bagno.js').match(/telecamera: \{ gradi: 50, distanza: 23, campo: 28\.300286203955547,/g)||[]).length,1);
 assert(Math.abs(Math.tan(31*Math.PI/360)/Math.tan(28.300286203955547*Math.PI/360)-1.10)<1e-10);
 assert(mesh.includes('window.TTRGameParts?.startCameraWeight?.(o.intro3d)'));assert(mesh.includes('t.via=o.intro3d>0?null'));
});
test('online 2D delays loaded until panorama has painted and completed; hidden tabs do not deadlock',()=>{
 const s=read('lab-r22d/js/06-game-legacy.js'),start=s.indexOf('function cameraIntroRemaining('),end=s.indexOf('const palcoWanted=',start);assert(start>=0&&end>start);
 let now=0,timers=[],sent=[];const race={cameraIntroPending:true,cameraIntroUntil:0,trackId:'colazione-turbo'},onlineSession={started:true,allLoaded:false},g={PALCO_INTRO:2.8,race,onlineSession,onlineSocket:{localLicense:true,readyState:1},WebSocket:{OPEN:1},document:{hidden:false},performance:{now:()=>now},setTimeout:(fn,delay)=>{timers.push({fn,delay});return timers.length;},onlineSend:d=>sent.push(d)};
 vm.createContext(g);vm.runInContext(s.slice(start,end)+';this.remaining=cameraIntroRemaining;this.notify=cameraNotifyLoaded;',g);
 assert.equal(g.remaining(race),2.8);g.notify(race);assert.equal(sent.length,0);assert.equal(timers.length,0);
 race.cameraIntroPending=false;race.cameraIntroUntil=2800;g.notify(race);assert.equal(timers.length,1);assert.equal(timers[0].delay,2800);
 now=2800;timers[0].fn();assert.equal(sent.length,1);assert.equal(sent[0].type,'loaded');
 race.cameraLoadedSignaled=false;race.cameraIntroPending=true;g.document.hidden=true;g.notify(race);assert.equal(race.cameraIntroPending,false);assert.equal(sent.length,2);
 onlineSession.allLoaded=true;g.notify(race);assert.equal(sent.length,2);
});
test('online 3D snapshots before all-loaded never spend the panorama; authority ends it before countdown',()=>{
 const s=read('lab-r22d/js/06-game-legacy.js'),a=s.indexOf('function palcoFollow('),b=s.indexOf('// The player\'s own car',a);assert(a>=0&&b>a);
 const race={palco:{start:null,seq:0,waiting:[]},player:{id:0},oils:[],regole3d:{}},session={allLoaded:false};let now=1000;
 const g={race,onlineSession:session,performance:{now:()=>now},PALCO_V:1};vm.createContext(g);vm.runInContext(s.slice(a,b)+';this.follow=palcoFollow;',g);
 g.follow({r3:{v:1,i:2.8},countdown:3,tick:0,time:0});assert.equal(race.palco.start,null);
 now=12000;g.follow({r3:{v:1,i:2.8},countdown:3,tick:0,time:0});assert.equal(race.palco.start,null);
 session.allLoaded=true;g.follow({r3:{v:1,i:2.8},countdown:3,tick:0,time:0});assert.equal(race.palco.start,14800);
 now=12800;g.follow({r3:{v:1,i:2},countdown:3,tick:48,time:0});assert.equal(race.palco.start,14800);
 now=14800;g.follow({r3:{v:1},countdown:3,tick:168,time:0});assert.equal(race.palco.start,14800);
 const off=read('js/06-game-legacy.js');
 assert(off.includes("if(!window.TTR_PAGELESS&&mode!=='online'&&(!race.tutorial||race.palco3d)){race.cameraIntro=PALCO_INTRO"));
 assert(off.includes("else if(race.cameraIntro>0&&race.countdown>0)"));
 assert(off.includes('if(r.countdown>0&&(r.cameraIntro>0||r.intro3d>0))return;'));
 assert(off.includes("if(race&&race.mode!=='elimination'&&sw>=sh)scale*=1.177;"));
 assert(s.includes("if(race&&race.mode!=='elimination'&&!race.r40Elimination&&sw>=sh)scale*=1.177;"));
 assert(off.includes("function raceZoom(w,h){return Math.min(.86,Math.max(.59,Math.min(w/1140,h/540)));}"));
});
