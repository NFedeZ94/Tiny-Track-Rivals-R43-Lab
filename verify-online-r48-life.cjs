'use strict';
// R48, races in threads as the phones live them: to the finish and back to the room, with the network that drops, a phone that is put down, one that never finishes loading, and a server that is full.
const test=require('node:test'),assert=require('node:assert/strict');
const Vote=require('./race/public-vote'),Ranked=require('./race/ranked-runtime.cjs');let circuit='market-rush';
const four=tracks=>[circuit,...tracks.filter(t=>t!==circuit).slice(0,3)],first=candidates=>({selected:candidates[0],weights:candidates.map((_,i)=>i?0:1)});Vote.chooseCandidates=four;Vote.weightedDraw=first;Ranked.candidates=four;Ranked.drawVote=first;
process.env.TTR_R18_PRIVATE_RELEASE='1';
const {createService}=require('./race/server.js'),Wire=require('./race/snapshot-wire'),Binary=require('./race/snapshot-binary'),Capacity=require('./race/r48-capacity.cjs');
const TODAY={palco3d:1,palco3dGarage:1,palco3dExtraR11:1,palco3dElimination:1,elimCamera50V1:1,palco3dRanked:1,palco3dEvent:1,palco3dExtraElimR18:1,palco3dDeskPower:1,palco3dClawSurface:1,palco3dOverdrive:1,palco3dFixedCurbs:1,palco3dRoadReturn:1,powerBalance:1,shield:1,rankPickup:1,clawRange:2,clawPass:2,clawCharges:1,multiPickup:1,turboSpinta:1,breakfastPickups:1,sharedOverview:1,rankPickupV2:1,r43TrackFixesV1:1,privateSceneRevision:'r46-laboratorio-v1'};
const settled=[];let number=0,tickets=0;const ticket=who=>(who+String(++tickets).padStart(6,'0')+'x'.repeat(43)).slice(0,43),later=ms=>new Promise(r=>setTimeout(r,ms));
const host={admit:async t=>({pilot:t.slice(0,5),admission:'a'+t,name:'Synthetic '+t.slice(0,5),unlockedCars:['scatto','tuono']}),moderationCheck:async()=>({blocked:[]}),start:async(mode,L)=>({match:'m'+(++number),players:L.map(a=>a.slice(1,6))}),finish:async(...x)=>{settled.push(x);return {results:[]};}};
function peer(url){const ws=new WebSocket(url);ws.binaryType='arraybuffer';const dec=Wire.decoder(),L=[],W=[],p={ws,L,state:null,snaps:0,wholes:0,gap:0,seq:0,send:d=>ws.readyState===1&&ws.send(JSON.stringify({...d,ruleset:'R45-DRIVING-C6'}))};let last=0;
 ws.onmessage=e=>{let m=typeof e.data==='string'?JSON.parse(e.data):Binary.decode(e.data);if(m?.type==='snapshot'||m?.type==='snapshot_delta'){if(m.type==='snapshot')p.wholes++;const t=performance.now();if(last)p.gap=Math.max(p.gap,t-last);last=t;m=dec.decode(m);if(m){p.state=m.state;p.snaps++;}return;}if(!m)return;const i=W.findIndex(w=>w.t===m.type&&w.f(m));if(i>=0){const w=W.splice(i,1)[0];clearTimeout(w.k);w.ok(m);}else L.push(m);};
 p.wait=(t,f=()=>true,ms=20000)=>{const i=L.findIndex(m=>m.type===t&&f(m));if(i>=0)return Promise.resolve(L.splice(i,1)[0]);return new Promise((ok,no)=>{const w={t,f,ok,k:setTimeout(()=>{W.splice(W.indexOf(w),1);no(Error('never '+t+' | '+L.filter(m=>['error','room_closed','resume_rejected'].includes(m.type)).map(m=>m.message||m.reason).join(' / ')));},ms)};W.push(w);});};return p;}
async function hall(options,run){const svc=createService({allowNoOrigin:true,requireRegistered:true,rankedHost:host,maxActive:4,eliminationEnabled:true,voteMs:60,spinMs:40,resultMs:6000,threads:true,...options}),peers=[];
 try{await new Promise(r=>svc.server.listen(0,'127.0.0.1',r));const base='127.0.0.1:'+svc.server.address().port;await run(async()=>{const p=peer('ws://'+base+'/ws-r16');peers.push(p);await p.wait('hello');p.send({type:'snapshot_mode',mode:'binary-v2',...TODAY});return p;},()=>fetch('http://'+base+'/health').then(r=>r.json()));}
 finally{for(const p of peers)try{p.ws.close();}catch{}await svc.close();}}
async function enter(connect,type,n=2,more={}){const L=[];for(let i=0;i<n;i++){const p=await connect();p.who='p'+String(++tickets).padStart(4,'0');p.send({type,ticket:ticket(p.who),car:0,capacity:4,name:'P',...more});p.joined=await p.wait('joined');L.push(p);}
 await L[0].wait('room_state',m=>m.members.length===n);for(const p of L)p.send({type:'ready',ready:true,ticket:ticket(p.who)});return L;}
async function go(L,who=L){const s=await Promise.all(L.map(p=>p.wait('start')));const m=await L[0].wait('room_state',x=>x.overview?.phase==='waiting');for(const p of who)p.send({type:'overview_ready',track:s[0].track,epoch:m.overview.epoch});return s;}
const drive=(p,ms=50)=>{let k=0;const t=setInterval(()=>{k++;p.send({type:'input',seq:++p.seq,steer:k%16<3?.5:k%16>12?-.5:0,gas:true,brake:false});},ms);return ()=>clearInterval(t);};

test('two races at once to the end: a ranked one with both networks cut for most of it, a quick one beside it; results, ratings and the way back to the room',{timeout:240000},()=>hall({resumeMs:170000},async(connect,health)=>{
 circuit='market-rush';const a=await enter(connect,'find_ranked');const sa=await go(a);for(const p of a)await p.wait('all_loaded');assert.ok(sa[0].palco3d);
 circuit='sofa-loop';const b=await enter(connect,'find_elimination');await go(b);for(const p of b)await p.wait('all_loaded');const stop=b.map(p=>drive(p));
 await later(4000);let h=await health();assert.equal(h.rooms,2);assert.equal(h.active??h.activeRaces??2,2);assert.equal(h.raceThreads.alive>=2,true,'a thread each');
 // Both phones of the ranked race lose the network. The computer drives; the race does not wait.
 assert.ok(a[0].snaps>60);const tokens=a.map(p=>p.joined.resumeToken);for(const p of a)p.ws.close();await later(3000);
 // One comes back in the middle of the race, sees the whole state at once, and loses the network again.
 const c=await connect();c.send({type:'resume',token:tokens[0],code:a[0].joined.code});const r=await c.wait('resumed');assert.equal(r.slot,0);while(!c.state)await later(20);assert.equal(c.wholes>=1,true);const tick=c.state.tick;await later(1000);assert.ok(Math.abs(c.state.tick-tick-60)<12,'in step again after '+(c.state.tick-tick)+' ticks in a second');
 c.send({type:'input',seq:1,steer:.5,gas:true,brake:false});await later(300);assert.equal(c.state.inputAcks[0],1,'and drives');c.ws.close();
 // The race ends by itself: the computer has brought both cars home.
 const t0=Date.now();while(!settled.length&&Date.now()-t0<170000)await later(250);assert.equal(settled.length,1,'the ranked race is settled');for(const f of stop)f();
 const d=await connect();d.send({type:'resume',token:tokens[1],code:a[0].joined.code});await d.wait('resumed');const f=await d.wait('finish');assert.equal(f.results.length,4);assert.ok(f.results.every(x=>x.done===true||x.finishTime===null||Number.isFinite(x.finishTime)));assert.ok(d.state?.finished,'and the last picture of the race');
}));

test('after a race the same pilots race again, in a thread that was already there',{timeout:200000},()=>hall({resultMs:3000,resumeMs:120000},async(connect,health)=>{
 circuit='sofa-loop';const L=await enter(connect,'find_elimination');await go(L);for(const p of L)await p.wait('all_loaded');
 const f=await L[0].wait('finish',()=>true,150000);assert.ok(Array.isArray(f.results));circuit='desk-drift';for(const p of L)p.send({type:'return_lobby'});await L[0].wait('round_reset',()=>true,10000);
 for(const p of L)p.send({type:'ready',ready:true});const s=await go(L);assert.equal(s[0].track,'desk-drift');for(const p of L)await p.wait('all_loaded');const n=L[0].snaps;await later(1500);assert.ok(L[0].snaps>n+30);assert.equal((await health()).raceThreads.threads,1);
}));

test('in public a phone that never finishes loading does not keep the others waiting; among friends it does',{timeout:60000},()=>hall({loadMs:1500},async connect=>{
 circuit='sofa-loop';const L=await enter(connect,'find_public',3);await go(L,L.slice(0,2));const out=await L[2].wait('room_closed',()=>true,8000);assert.match(out.reason,/Caricamento/);
 // The two that are ready say so again, for the smaller room, and the race starts with the computer in the third car.
 const m=await L[0].wait('room_state',x=>x.overview?.phase==='waiting'&&x.members.length===2);for(const p of L.slice(0,2))p.send({type:'overview_ready',track:circuit,epoch:m.overview.epoch});for(const p of L.slice(0,2))await p.wait('all_loaded');await later(500);assert.equal(L[0].state.cars.length,4);
 const h=await connect(),g=await connect();h.send({type:'create',ticket:ticket('amico'),car:0,capacity:4,track:circuit,mode:'race'});const j=await h.wait('joined');g.send({type:'join',ticket:ticket('amica'),car:0,code:j.code});await g.wait('joined');for(const p of [h,g])p.send({type:'ready',ready:true});await h.wait('room_state',x=>x.members.length===2&&x.members.every(y=>y.ready));h.send({type:'start'});await go([h,g],[h]);
 await assert.rejects(g.wait('room_closed',()=>true,5000),/never room_closed/);
}));

test('in public a pilot who does not touch the controls for a while leaves the car to the computer; who drives, or waits for the others, stays',{timeout:90000},()=>hall({stillMs:4000},async connect=>{
 circuit='market-rush';const L=await enter(connect,'find_public',3);await go(L);for(const p of L)await p.wait('all_loaded');const stop=drive(L[0]);
 // The second holds the gas and never steers; the third does not send anything at all.
 let k=0;const gas=setInterval(()=>L[1].send({type:'input',seq:++k,steer:0,gas:true,brake:false}),50);
 for(const p of [L[1],L[2]])assert.match((await p.wait('room_closed',()=>true,25000)).reason,/fermo/);clearInterval(gas);assert.ok(L[0].state.tick>=60*3.5+240,'counted from the start, not from the countdown');
 const n=L[0].snaps;await later(6000);assert.ok(L[0].snaps>n+150,'the one who drives goes on');assert.equal(L[0].L.some(m=>m.type==='room_closed'),false);stop();
}));

test('how many races: the processor, the memory and the races under way decide; one is built at a time on two cores',()=>{
 const F=Capacity.fits,run=(n,cost)=>Array.from({length:n},()=>({cost,running:20000})),fresh=(n,cost)=>Array.from({length:n},()=>({cost,running:0})),two={cores:2,used:0,limit:4e9,building:0,busy:20,races:[]};
 assert.equal(F(two),true);assert.equal(F({...two,busy:750,races:run(11,65)}),true,'eleven races on two fast cores leave room for the twelfth');assert.equal(F({...two,busy:1550,races:run(12,120)}),false,'over four fifths of the processor');
 // Rooms that start together: they cost nothing yet, and are counted for what they are about to cost.
 let n=0;while(F({...two,cores:1,busy:30,races:fresh(n,3)}))n++;assert.equal(n,4,'on one core four at first, whatever they cost while they load');assert.equal(F({...two,cores:1,busy:30+7*50,races:run(7,50)}),true,'and more when they turn out to be light');
 n=0;while(F({...two,busy:60,races:fresh(n,3)}))n++;assert.ok(n>=11&&n<=12,n+' on two cores');
 assert.equal(F({...two,building:1}),false);assert.equal(F({...two,cores:4,building:2}),true);assert.equal(F({...two,used:3.1e9}),false,'no memory left');assert.equal(F({...two,busy:200,heldBack:120}),false,'the hosting is already holding the processor back');
 assert.equal(Capacity.cores('200000 100000',8),2);assert.equal(Capacity.cores('max 100000',2),2);assert.equal(Capacity.cores('50000 100000',2),.5);assert.equal(Capacity.cores(null,2),2);assert.equal(Capacity.cores(null,16),2,'not told: two, not the sixteen of the whole machine');assert.equal(Capacity.cores('175000 100000',16),1.75);assert.equal(Capacity.memory(4e9,64e9),4e9);assert.equal(Capacity.memory(0,8e9),8e9);assert.equal(Capacity.memory(2**63,8e9),8e9);
});

test('more rooms than the server can run: they wait their turn, start one after the other, and nobody is put out',{timeout:120000},()=>hall({maxActive:2},async(connect,health)=>{
 circuit='market-rush';const rooms=[];for(const type of ['find_public','find_elimination','find_ranked'])rooms.push(await enter(connect,type));
 const started=[],starts=rooms.map(async(L,i)=>{await go(L);started.push(i);});await later(12000);assert.equal(started.length,2,'two run');const waiting=[0,1,2].find(i=>!started.includes(i)),h=await health();assert.equal(h.rooms,3);
 for(const p of rooms[started[0]])p.send({type:'leave'});await starts[waiting];assert.equal(started.length,3,'the third starts as soon as one is over');
}));
