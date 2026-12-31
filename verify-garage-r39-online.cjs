'use strict';
// Campanella and Cava Max online: they race in private rooms, where everybody has today's page, and nowhere else for now. The server picks the CPU cars from
// today's garage and tells every phone the same list, also to who comes back halfway. Synthetic accounts, a server on this machine only.
const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const {createService}=require('./race/server.js'),Wire=require('./race/snapshot-wire'),Binary=require('./race/snapshot-binary'),{carId,active}=require('./race/garage.cjs');
const read=f=>fs.readFileSync(path.join(__dirname,f),'utf8'),plain=x=>JSON.parse(JSON.stringify(x)),track='colazione-turbo';
function peer(url){const ws=new WebSocket(url);ws.binaryType='arraybuffer';const dec=Wire.decoder(),messages=[],waiters=[];
  ws.onmessage=e=>{let m=typeof e.data==='string'?JSON.parse(e.data):Binary.decode(e.data);if(m?.type==='snapshot'||m?.type==='snapshot_delta'){m=dec.decode(m);if(!m)return;}if(!m)return;const i=waiters.findIndex(x=>m.type===x.type&&x.fn(m));if(i>=0){const w=waiters.splice(i,1)[0];clearTimeout(w.timer);w.resolve(m);}else{messages.push(m);if(messages.length>800)messages.shift();}};
  ws.onclose=()=>{for(const w of waiters.splice(0)){clearTimeout(w.timer);w.reject(Error('socket closed'));}};
  return {ws,messages,send:d=>ws.send(JSON.stringify({...d,ruleset:'R45-DRIVING-C6'})),wait(type,fn=()=>true,timeout=20000){const i=messages.findIndex(x=>x.type===type&&fn(x));if(i>=0)return Promise.resolve(messages.splice(i,1)[0]);return new Promise((resolve,reject)=>{const w={type,fn,resolve,reject,timer:setTimeout(()=>{const i=waiters.indexOf(w);if(i>=0)waiters.splice(i,1);reject(Error('timeout '+type));},timeout)};waiters.push(w);});}};}
const flags={palco3d:1,palco3dGarage:1,palco3dExtraR11:1,palco3dElimination:1,palco3dExtraElimR18:1,palco3dDeskPower:1,palco3dClawSurface:1,palco3dOverdrive:1,palco3dFixedCurbs:1,palco3dRoadReturn:1,powerBalance:1,shield:1,rankPickup:1,clawRange:2,clawPass:2};
const today={...flags,sharedOverview:1,privateSceneRevision:'r46-laboratorio-v1'},ticket=c=>c.repeat(43);
async function hall(unlocked,run){const keep=['TTR_R18_PRIVATE_RELEASE','TTR_R22_PRIVATE_ALL_CARS'].map(k=>[k,process.env[k]]);process.env.TTR_R18_PRIVATE_RELEASE='1';process.env.TTR_R22_PRIVATE_ALL_CARS='0';const peers=[];
  const host={admit:async t=>({pilot:t,admission:'a'+t,name:'Synthetic '+t[0],unlockedCars:unlocked}),moderationCheck:async()=>({blocked:[]})},svc=createService({allowNoOrigin:true,requireRegistered:true,rankedHost:host,maxActive:2,eliminationEnabled:true,resumeMs:45000});
  try{await new Promise(r=>svc.server.listen(0,'127.0.0.1',r));const url='ws://127.0.0.1:'+svc.server.address().port+'/ws-r16';
    await run(async(mode=today)=>{const p=peer(url);peers.push(p);p.hello=await p.wait('hello');p.send({type:'snapshot_mode',mode:'binary-v2',...mode});return p;});
  }finally{for(const p of peers)try{p.ws.close();}catch{}await svc.close();for(const [k,v] of keep)if(v===undefined)delete process.env[k];else process.env[k]=v;}}
const EVERY=['scatto','tuono','polvere','turbovan','aero','roccia','campanella','cava'];

test('a private room with a bus and a dumper: same CPU cars for both, never one that left, never one of the players’, and the same list for who comes back',()=>hall(EVERY,async connect=>{
  const a=await connect(),b=await connect();assert.equal(a.hello.roster.length,20,'the usual engine keeps its twenty numbers');assert.ok(a.hello.features.includes('r39_garage_v1'));assert.deepEqual([...a.hello.privateCars].sort(),active.map(c=>c.id).sort(),'and says which cars private rooms take');
  a.send({type:'create',ticket:ticket('a'),car:20,capacity:8,track});const j=await a.wait('joined');b.send({type:'join',ticket:ticket('b'),car:21,code:j.code});const k=await b.wait('joined');
  const both=await a.wait('room_state',x=>x.members.length===2);assert.deepEqual(both.members.map(m=>m.car).sort(),[20,21]);
  for(const p of [a,b])p.send({type:'ready',ready:true});await a.wait('room_state',x=>x.members.length===2&&x.members.every(m=>m.ready));a.send({type:'start'});
  const [x,y]=await Promise.all([a.wait('start'),b.wait('start')]);assert.deepEqual(x.cpuCars,y.cpuCars);assert.equal(x.cpuCars.length,8);assert.deepEqual(x.initialGrid,y.initialGrid);
  const mine=[j.slot,k.slot];x.cpuCars.forEach((c,i)=>{if(mine.includes(i))assert.equal(c,null);else{assert.ok(carId(c),'car '+c);assert.ok(![20,21].includes(c));}});assert.equal(new Set(x.cpuCars.filter(c=>c!==null)).size,6);
  const epoch=(await a.wait('room_state',m=>m.overview?.phase==='waiting')).overview.epoch;for(const p of [a,b])p.send({type:'overview_ready',track,epoch});await Promise.all([a.wait('all_loaded'),b.wait('all_loaded')]);
  const s=await a.wait('snapshot',m=>m.state.tick>240,30000),t=await b.wait('snapshot',m=>m.state.tick===s.state.tick);assert.deepEqual(s.state.cars,t.state.cars);assert.equal(s.state.cars.length,8);
  b.ws.close();await a.wait('player_disconnected');const late=await connect();late.send({type:'resume',code:k.code,token:k.resumeToken});const back=await late.wait('resumed');assert.equal(back.running,true);assert.deepEqual(back.cpuCars,x.cpuCars,'who comes back draws the same cars');await late.wait('snapshot');
}));
test('they have to be won, like every other car; Aero R and Roccia SUV are refused even to who has them',()=>hall(['scatto','aero','roccia','cava'],async connect=>{
  const a=await connect();const refused=async(car,p=a)=>{p.send({type:'create',ticket:ticket('c'),car,capacity:4,track});assert.match((await p.wait('error')).message,/Vettura non sbloccata/,'car '+car);};
  for(const car of [4,9,20,22])await refused(car);a.send({type:'create',ticket:ticket('c'),car:21,capacity:4,track});const j=await a.wait('joined');assert.deepEqual(j.unlockedCars,['scatto','aero','roccia','cava']);
  for(const car of [4,9,22]){a.send({type:'car',car});assert.match((await a.wait('error')).message,/Vettura non valida/,'car '+car);}a.send({type:'car',car:20});assert.match((await a.wait('error')).message,/Vettura non sbloccata/);
  a.send({type:'car',car:0});await a.wait('room_state',x=>x.members[0].car===0);
}));
test('public races and pages of before: the usual twenty numbers, the new cars refused with a message, no list of CPU cars',()=>hall(EVERY,async connect=>{
  const a=await connect(),old=await connect(flags);
  for(const car of [4,9]){a.send({type:'find_public',ticket:ticket('c'),car,capacity:4});assert.match((await a.wait('error')).message,/Vettura non sbloccata/,'since R48 today’s page races in public with today’s garage: the two retired numbers are not in it');}for(const car of [20,21]){a.send({type:'find_public',ticket:ticket('c'),car,capacity:4});assert.equal((await a.wait('joined')).slot,0);a.send({type:'leave'});await a.wait('left');}
  for(const car of [20,21]){old.send({type:'find_public',ticket:ticket('d'),car,capacity:4});assert.match((await old.wait('error')).message,/Vettura non sbloccata/);}
  for(const car of [20,21]){old.send({type:'create',ticket:ticket('e'),car,capacity:4,track});assert.match((await old.wait('error')).message,/Vettura non sbloccata/);}
  old.send({type:'create',ticket:ticket('e'),car:4,capacity:4,track});const j=await old.wait('joined');assert.equal(j.car??4,4);old.send({type:'car',car:20});assert.match((await old.wait('error')).message,/Vettura non valida/);
}));
test('the page names the CPU cars from the server’s list, and falls back to the usual order when there is none',()=>{
  const lab=read('site/lab-r22d/js/06-game-legacy.js'),home=read('site/js/06-game-legacy.js'),engine=read('race/r45-bagno-r11-online-lab.cjs'),n=(s,x)=>s.split(x).length-1;
  assert.equal(n(lab,'onlineSession.cpuCars?.[i]??i%7'),2,'what is loaded and what races');assert.equal(n(home,'onlineSession?.cpuCars?.[i]??i%7'),1);assert.equal(n(engine,'onlineSession?.cpuCars?.[i]??i%7'),2,'the server edits that very line');
  assert.match(engine,/cpuCars:Array\.isArray\(config\.cpuCars\)\?config\.cpuCars:null/);assert.equal(n(lab,'onlineSession.cpuCars=onlineCpuCars(d)'),2,'at the start and on coming back');
  const i=lab.indexOf('const onlineCpuCars='),j=lab.indexOf('\n',i);assert.ok(i>0);const w=vm.createContext({profiles:Array.from({length:22},()=>({}))}),f=vm.runInContext(lab.slice(i,j)+'onlineCpuCars',w);
  assert.deepEqual(plain(f({cpuCars:[null,null,3,21]})),[null,null,3,21]);for(const bad of [{},{cpuCars:'x'},{cpuCars:null},{cpuCars:[1.5]},{cpuCars:[22]},{cpuCars:[-1]},{cpuCars:Array(9).fill(1)}])assert.equal(f(bad),null,JSON.stringify(bad));
});
test('the car chosen in the garage is still the one in the room when the server answers late, and a public race says why the new cars are not there',()=>{
  const lab=read('site/lab-r22d/js/06-game-legacy.js'),cut=(a,b)=>{const i=lab.indexOf(a),j=lab.indexOf(b,i);assert.ok(i>=0&&j>i,a);return lab.slice(i,j);},said=[];
  const page=values=>{const options=values.map(v=>({value:String(v),disabled:false})),sel={options,value:'0',get selectedOptions(){return options.filter(o=>o.value===this.value);}};
    const w=vm.createContext({$:()=>sel,profiles:Array.from({length:22},(_,i)=>({id:'car'+i})),onlineSession:null,onlineSyncSelectors(){},I18N:{getLang:()=>'it'},onlineStatus:x=>said.push(x),setTimeout:f=>f()});
    vm.runInContext(cut('let r45Owned=','// RC3: locked cars')+cut('const onlineCarNotice=','function onlineRefreshCapacity'),w);return {w,sel,run:x=>vm.runInContext(x,w)};};
  const all=Array.from({length:22},(_,i)=>i).filter(i=>i!==4&&i!==9),room=page(all);room.run('onlinePickCar(21)');assert.equal(room.sel.value,'21');
  room.run("r45ApplyOwnership(['car0','car1'])");assert.equal(room.sel.value,'0','not his yet, for what the page knows');room.run("r45QaLoan=profiles.map(p=>p.id);r45ApplyOwnership(['car0','car1'])");assert.equal(room.sel.value,'21','the server lends it: it comes back');
  room.run("onlineWished=null;$('x').value='3';r45ApplyOwnership(['car0','car1'])");assert.equal(room.sel.value,'3','what he picks by hand afterwards stays');assert.deepEqual(said,[]);
  const open=page(all.filter(i=>i<20));open.run('onlinePickCar(20)');assert.equal(open.sel.value,'0');assert.deepEqual(said,['Campanella e Cava Max per ora corrono solo nelle stanze private.']);open.run('onlinePickCar(12)');assert.equal(open.sel.value,'12');assert.equal(said.length,1);
});
