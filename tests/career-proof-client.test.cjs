'use strict';
// CARRIERA ONLINE R1, phone side: which races are kept, when they leave, and what the player is told.
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),crypto=require('node:crypto');
const root=path.join(__dirname,'..'),code=p=>fs.readFileSync(path.join(root,'src',p),'utf8');
const files=['client/main/modes/08-career-core.js','shared/modes/main+cloud/r45-career-proof-seed.js','client/main/modes/r45-career-proof-client.js'];
const pause=()=>new Promise(r=>setTimeout(r,4)),plain=x=>JSON.parse(JSON.stringify(x));

// A phone with its memory, and a server that answers as told. The memory outlives the page: reopen() is closing and opening the game.
function phone({pilot=null,online=true,certified=null}={}){
  const store=new Map(),disk=new Map(),calls=[],P={calls,disk,answers:{},certified:certified||{version:3,medals:{}},online,pilot};
  const base=f=>{const r={};setImmediate(()=>{r.result=f();r.onsuccess?.();r.after?.();});return r;};
  const indexedDB={open:()=>base(()=>({close(){},transaction:()=>{const t={objectStore:()=>({put:x=>job(()=>disk.set(x.id,plain(x))),
    delete:id=>job(()=>disk.delete(id)),getAll:()=>job(()=>[...disk.values()].map(plain))})};
    const job=f=>{const r=base(f);r.after=()=>t.oncomplete?.();return r;};return t;}}))};
  const call=async(action,data)=>{calls.push([action,plain(data||{})]);
    if(action==='sync/state')return {profile:{id:P.pilot,name:'Pilota'},certified:{state:P.certified}};
    const known=P.answers[data.id];if(action==='career/proof/status')return known||{id:data.id,status:'missing'};
    return P.answers[data.id]=P.judge?.(data)||{id:data.id,status:'pending'};};
  P.sign=id=>{P.pilot=id;store.set('session','secret-of-'+id);};if(pilot)P.sign(pilot);
  P.reopen=async()=>{
    const heard={};P.timers=[];P.said=0;
    const w={localStorage:{getItem:k=>store.get(k)??null,setItem:(k,v)=>store.set(k,String(v)),removeItem:k=>store.delete(k)},indexedDB,
      crypto:{randomUUID:crypto.randomUUID,subtle:crypto.webcrypto.subtle},TextEncoder,innerWidth:852,innerHeight:393,console,
      document:{hidden:false,addEventListener(){}},navigator:{get onLine(){return P.online;}},Event,
      setTimeout:f=>{P.timers.push(f);return P.timers.length;},clearTimeout(){},TTR_R31_CONFIG:{url:'http://x'},
      TTRR31Cloud:{KEY:'session',create:()=>({hasSession:()=>store.has('session'),call})},
      addEventListener:(k,f)=>{(heard[k]??=[]).push(f);},dispatchEvent:e=>{if(e.type==='ttr:career-online')P.said++;for(const f of heard[e.type]||[])f(e);}};
    w.window=w;vm.createContext(w);for(const f of files)vm.runInContext(code(f),w,{filename:f});
    P.w=w;P.proofs=w.TTRR45CareerProofs;P.core=w.TTRCareerCore;await P.settle();return P;};
  P.fire=async k=>{P.w.dispatchEvent(new Event(k));await P.settle();};
  P.settle=async()=>{for(let i=0;i<12;i++)await pause();};
  P.sent=()=>calls.filter(c=>c[0]==='career/proof/submit').map(c=>c[1]);
  // A race driven to the end: the medals it is worth are those of the record.
  P.race=async(index,{car='scatto',boss=false,place=1,best=true}={})=>{
    const all={version:3,medals:Object.fromEntries(Array.from({length:36},(_,i)=>[Math.floor(i/3)+':'+['race','challenge','mastery'][i%3],true]))};
    const event=plain(P.core.event(all,index,boss)),ticket=P.proofs.ticket(event,car,7),n=best?1:0,round={winner:place===1?0:1};
    const zero=Object.fromEntries(['respawns','failed','ballHits','oilHits','coneHits','cableHits','environmentContacts'].map(k=>[k,0]));
    const order=Array.from({length:event.racers},(_,i)=>i).filter(i=>i!==round.winner).concat(round.winner),goal=event.goal;
    const record={mode:'career',finished:true,careerVersion:2,eventMode:event.eventMode,laps:event.laps,place,racerCount:event.racers,
      trackIndex:index,trackId:event.trackId,boss,carId:car,opponentId:'neon',turbos:0,...zero,respawns:best?0:1,
      ...(goal?{playerId:0,scores:order.map((_,i)=>i===round.winner?goal:0),shortcuts:goal*n,boxPasses:goal*n,pickups:goal*2*n,respawns:0,
        roundRows:Array.from({length:goal},()=>({...round,order,...zero,shortcuts:n,boxPasses:n,pickups:2*n}))}
      :{shortcuts:3,boxPasses:3,pickups:3,labRack:3,labGlass:3,cableHits:0,
        lapRows:[1,2,3].map(lap=>({lap,shortcuts:1,boxPasses:1,pickups:1,labRack:1,labGlass:1,cableHits:0}))})};
    await P.proofs.finished({ticket,runs:[[600,0,0,0]],ticks:600,marks:[]},record);await P.settle();return ticket;};
  return P.reopen();
}
const verified=P=>d=>{for(const k of ['race','challenge','mastery'])P.certified.medals[`${d.index}:${k}`]=true;
  return {id:d.id,status:'verified',state:P.certified};};

test('a won race leaves at once, carries only commands, and becomes valid online',async()=>{
  const P=await phone({pilot:'anna'}),t=await P.race(0);
  assert.equal(t.seed,P.w.TTRR45ProofSeed.online('anna',{index:0,boss:false,car:'scatto'},t.id));
  const [sent]=P.sent();assert.deepEqual(Object.keys(sent).sort(),['boss','car','device','grid','id','index','trace','version','view']);
  assert.equal(sent.version,2);assert.equal(sent.grid,7,'the opponents of that race');assert.equal(sent.device,null);assert.deepEqual(sent.view,{w:852,h:393});assert.deepEqual(sent.trace,[[600,0,0,0]]);
  assert.equal(P.proofs.status().pending,1);assert.equal(P.proofs.medal('0:race'),'pending');assert.deepEqual(plain(P.proofs.latest()),{state:'kept',ready:true});
  P.certified.medals['0:race']=true;P.answers[t.id]={id:t.id,status:'verified',state:P.certified};await P.proofs.sync(true);await P.settle();
  assert.equal(P.proofs.status().pending,0);assert.equal(P.proofs.medal('0:race'),'online');assert.equal(P.disk.size,0);
  assert.equal(P.proofs.latest().state,'online');assert.ok(P.proofs.status().cars.includes('aero'));assert.ok(P.said>0,'the Career screen is told');
});

test('without network the race waits on the phone, even if the game is closed',async()=>{
  const P=await phone({pilot:'anna'});P.online=false;await P.race(0);assert.equal(P.sent().length,0);assert.equal(P.disk.size,1);
  await P.reopen();assert.equal(P.proofs.status().pending,1);P.online=true;P.judge=verified(P);await P.fire('online');
  assert.equal(P.sent().length,1);assert.equal(P.proofs.medal('0:race'),'online');
});

test('races won before having a profile leave with the first profile',async()=>{
  const P=await phone(),one=await P.race(0),two=await P.race(1);
  assert.ok(one.device&&one.device===two.device&&one.pilot===null);assert.equal(P.sent().length,0);assert.equal(P.proofs.status().account,false);
  assert.equal(P.proofs.status().pending,2);P.sign('bruno');P.judge=verified(P);await P.fire('ttr:r45-account-ready');
  assert.deepEqual(P.sent().map(x=>[x.index,x.device]),[[0,one.device],[1,one.device]]);
  assert.equal((await P.race(2)).pilot,'bruno','from now on the profile signs');
});

test('medals already won only on this phone can be won again for online',async()=>{
  const P=await phone({pilot:'anna'});P.w.localStorage.setItem('ttr_career_medals_v2',JSON.stringify({version:3,medals:{'0:race':true}}));
  await P.race(0);assert.equal(P.sent().length,1);
  const Q=await phone({pilot:'anna',certified:{version:3,medals:{'0:race':true,'0:challenge':true,'0:mastery':true}}});
  await Q.race(0);assert.equal(Q.sent().length,0,'nothing new to certify');assert.equal(Q.proofs.latest(),null);assert.equal(Q.disk.size,0);
  await Q.race(1,{place:2,best:false});assert.equal(Q.disk.size,0,'no medal, no proof');
});

test('the order of the Career is respected without bothering the server',async()=>{
  const P=await phone({pilot:'anna'});P.online=false;await P.race(4,{car:'turbovan'});await P.race(3,{car:'aero'});for(const i of [0,1,2])await P.race(i);
  P.online=true;P.judge=verified(P);await P.fire('online');
  assert.deepEqual(P.sent().map(x=>x.index),[0,3,1,2,4],'Rookie first, Aero as soon as it is won, Pro after nine medals');
  assert.equal(P.proofs.status().pending,0);
  const Q=await phone({pilot:'anna'});await Q.race(11,{boss:true});assert.equal(Q.sent().length,0,'the final waits for its thirty medals');
  assert.equal(Q.proofs.status().pending,1);assert.deepEqual(plain(Q.proofs.latest()),{state:'kept',ready:false});
});

test('a refused race is set aside with its data, and is not sent again',async()=>{
  const P=await phone({pilot:'anna'});P.judge=d=>({id:d.id,status:'rejected',state:P.certified});await P.race(0);
  assert.equal(P.proofs.status().pending,0);assert.equal(P.proofs.status().refused,1);assert.equal(P.proofs.latest().state,'refused');assert.equal(P.proofs.medal('0:race'),null);
  await P.proofs.sync(true);await P.settle();assert.equal(P.sent().length,1);
  const [kept]=P.proofs.report().refused;assert.deepEqual(kept.runs,[[600,0,0,0]]);assert.equal(kept.state,'rejected');
  P.judge=verified(P);await P.race(0);assert.equal(P.proofs.medal('0:race'),'online','winning it again works');
});

test('two profiles on one phone do not mix',async()=>{
  const P=await phone({pilot:'anna'});P.online=false;await P.race(0);P.sign('bruno');P.certified={version:3,medals:{}};P.online=true;
  await P.fire('ttr:r45-account-ready');assert.equal(P.sent().length,0);assert.equal(P.proofs.status().pending,0);
  P.sign('anna');P.judge=verified(P);await P.fire('ttr:r45-account-ready');assert.equal(P.sent().length,1);
});

test('while somebody is racing the phone stays quiet',async()=>{
  const P=await phone({pilot:'anna'});P.online=false;await P.race(0);P.online=true;P.w.TTRRacing=()=>true;const before=P.calls.length;
  await P.proofs.sync();await P.settle();assert.equal(P.calls.length,before);
});
