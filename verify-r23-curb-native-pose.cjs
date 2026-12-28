'use strict';
const assert=require('node:assert/strict'),test=require('node:test'),fs=require('node:fs'),vm=require('node:vm');
const E=require('./race/r45-bagno-r11-online-lab.cjs'),{browser}=require('./race/r45-pageless.cjs');
const pg=browser({w:926,h:428});pg.TTR_PAGELESS=true;pg.__clock=pg.__tick=0;pg.performance={now:()=>0,mark(){},measure(){}};
for(const scr of E.loadScripts())scr.runInContext(pg,{timeout:20000});
const K=pg.TTRCore,R=pg.TTRRegole3D,X=pg.TTRExtraPilot,dt=1/60;
function touch(id,flags={},brush=false){
 const o=X.curbs(id)[20],nx=-Math.sin(o.a)*o.side,ny=Math.cos(o.a)*o.side;
 const c={x:o.x-nx*9,y:o.y-ny*9,a:brush?o.a:Math.atan2(ny,nx),speed:brush?25:125,width:27,length:41,jump:0,jumpCd:0,flags:[true,true,true],lapsCompleted:0};
 const race={trackId:id,time:1,mode:'race',sofaR19V1:true,r23CurbPoseV1:true,r22CurbsV1:true,curbEscapeV1:true,fixedCurbsV1:true,drivingV2:true,roadReturnV1:true,cars:[c],player:c,...flags};race.regole3d=R.crea(race,[]);
 const grid=JSON.stringify(race.regole3d.pezzi),sounds=[],SND={sfx:id=>sounds.push(id)};R.cordolo(c,race,SND);const first=race.regole3d.colpi.slice();
 for(let t=0;t<25;t++){race.time+=dt;R.cordolo(c,race,SND);}
 assert.equal(JSON.stringify(race.regole3d.pezzi),grid);assert(race.regole3d.via.every(v=>v===-1));
 return {jump:c.jump,jumpCd:c.jumpCd,speed:c.speed,events:JSON.parse(JSON.stringify(first)),count:race.regole3d.colpi.length,sounds};
}
for(const id of X.ids)test(id+' native suspension event, no airborne physics or duplicate',()=>{
 const a=touch(id);assert.equal(a.jump,0);assert.equal(a.jumpCd,0);assert.equal(a.count,1);assert.equal(a.sounds.length,1);assert.equal(a.events[0].auto,0);assert(a.events[0].forza>50);assert.equal(a.events[0].struscia,false);assert(a.events[0].pezzo>=0);assert.equal(a.speed,125*.985);
 for(const flags of [{mode:'online'},{mode:'elimination'},{mode:'career',careerScene:'palco-r23-polish-v1',certifiedCareer:true,proof:true},{mode:'trial',trialScene:'palco-r23-polish-v1',proof:true}])assert.deepEqual(touch(id,flags),a);
 const old=touch(id,{r23CurbPoseV1:false});assert(old.jump>0);assert.equal(old.count,0);
 const oldProof=touch(id,{mode:'trial',trialScene:'palco-r22-low-curbs-v1',proof:true});assert.deepEqual(oldProof,old);
 const grazing=touch(id,{},true);assert.equal(grazing.events[0].struscia,true);assert.equal(grazing.jump,0);assert.equal(grazing.speed,25);
});
test('Actual pilot snapshot and client receive path: repeated rows are numbered, deduplicated and delayed for rival',()=>{
 const a=fs.readFileSync('race/r45-bagno-r11-online-lab.cjs','utf8'),src=a.slice(a.indexOf('function palcoState(){'),a.indexOf('// Only what is not zero travels')).replace(/\$\{VERSION\}/g,'1');
 const r={time:1,trackId:'market-rush',r23CurbPoseV1:true,regole3d:{colpi:[{auto:0,pezzo:1,forza:125,lato:1,struscia:false,vx:2.8,vz:0},{auto:1,pezzo:2,forza:110,lato:-1,struscia:false,vx:2.4,vz:0}]},extraPilot:{gates:[]}};
 const ctx=vm.createContext({race:r,palcoLog:[],palcoSeq:0,palcoRound:v=>Math.round(v*100)/100});vm.runInContext(src,ctx);
 const s=ctx.palcoState(),same=ctx.palcoState();assert.equal(r.regole3d.colpi.length,0);assert.equal(s.k.length,2);assert.equal(JSON.stringify(s.k),JSON.stringify(same.k));assert.equal(s.k[0][0],1);assert.equal(s.k[1][0],2);
 const b=fs.readFileSync('site/lab-r22d/js/06-game-legacy.js','utf8'),client=b.slice(b.indexOf('function palcoFollow(state){'),b.indexOf('function palcoKerb('));
 const played=[],waiting=[],c={race:{r23CurbPoseV1:true,extraR11:true,player:{id:0},palco:{start:null,seq:0,waiting},regole3d:{},trackId:'market-rush'},onlineSession:{allLoaded:true},PALCO_V:1,performance:{now:()=>1000},palcoKerb:(row,mine)=>played.push({row,mine}),window:{TTRExtraPilot:{gates:()=>[]},TTRExtraOnlinePresentation:{record(){}}}};
 vm.createContext(c);vm.runInContext(client,c);const snap={r3:s,tick:60,time:1,countdown:0};c.palcoFollow(snap);c.palcoFollow({...snap,r3:same,tick:61});assert.equal(played.length,1);assert.equal(waiting.length,1);assert.equal(waiting[0].ms,1000);assert.equal(c.race.palco.seq,2);
 r.time=2;assert.equal(ctx.palcoState().k,undefined);
});
