'use strict';
const assert=require('node:assert/strict'),test=require('node:test'),{createService}=require('./race/server.js'),Wire=require('./race/snapshot-wire'),Binary=require('./race/snapshot-binary');
const cap='qa_private_all_cars_v1',track='colazione-turbo';
function peer(url){const ws=new WebSocket(url);ws.binaryType='arraybuffer';const dec=Wire.decoder(),messages=[],waiters=[];
 ws.onmessage=e=>{let m=typeof e.data==='string'?JSON.parse(e.data):Binary.decode(e.data);if(m?.type==='snapshot'||m?.type==='snapshot_delta'){m=dec.decode(m);if(!m)return;}if(!m)return;const i=waiters.findIndex(x=>m.type===x.type&&x.fn(m));if(i>=0){const w=waiters.splice(i,1)[0];clearTimeout(w.timer);w.resolve(m);}else{messages.push(m);if(messages.length>800)messages.shift();}};
 ws.onclose=()=>{for(const w of waiters.splice(0)){clearTimeout(w.timer);w.reject(Error('socket closed'));}};
 return {ws,messages,send:d=>ws.send(JSON.stringify({...d,ruleset:'R45-DRIVING-C6'})),wait(type,fn=()=>true,timeout=20000){const i=messages.findIndex(x=>x.type===type&&fn(x));if(i>=0)return Promise.resolve(messages.splice(i,1)[0]);return new Promise((resolve,reject)=>{const w={type,fn,resolve,reject,timer:setTimeout(()=>{const i=waiters.indexOf(w);if(i>=0)waiters.splice(i,1);reject(Error('timeout '+type));},timeout)};waiters.push(w);});}};
}

const flags={palco3d:1,palco3dGarage:1,palco3dExtraR11:1,palco3dElimination:1,palco3dExtraElimR18:1,palco3dDeskPower:1,palco3dClawSurface:1,palco3dOverdrive:1,palco3dFixedCurbs:1,palco3dRoadReturn:1,powerBalance:1,shield:1,rankPickup:1,clawRange:2,clawPass:2};
const ticket = c => c.repeat(43);
async function run(enabled){
 const old=process.env.TTR_R18_PRIVATE_RELEASE,prior=process.env.TTR_R22_PRIVATE_ALL_CARS;
 process.env.TTR_R18_PRIVATE_RELEASE='1';process.env.TTR_R22_PRIVATE_ALL_CARS=enabled?'1':'0';
 const peers=[],result=['scatto','tuono'],host={admit:async tk=>({pilot:tk,admission:'a'+tk,name:'Synthetic '+tk[0],unlockedCars:result}),moderationCheck:async()=>({blocked:[]})};
 const svc=createService({allowNoOrigin:true,requireRegistered:true,rankedHost:host,maxActive:1,eliminationEnabled:true});
 try {
 await new Promise(r=>svc.server.listen(0,'127.0.0.1',r));
 const url='ws://127.0.0.1:'+svc.server.address().port+'/ws-r16';
 async function connect(revised){const p=peer(url);peers.push(p);const h=await p.wait('hello');assert.equal(h.features.includes(cap),enabled);assert.equal(h.roster.length,20);
 p.send({type:'snapshot_mode',mode:'binary-v2',...flags,...(revised?{privateSceneRevision:'r46-laboratorio-v1',sharedOverview:1}:{})});return [p,h];}
 const [a,h]=await connect(true),[b]=await connect(true),[legacy]=await connect(false);
 const create={type:'create',car:19,capacity:4,track};
 a.send(create);assert.match((await a.wait('error')).message,/Account/);
 legacy.send({...create,ticket:ticket('z')});assert.match((await legacy.wait('error')).message,/Vettura non sbloccata/);
 a.send({type:'find_public',ticket:ticket('x'),car:19,capacity:4});assert.match((await a.wait('error')).message,/Vettura non sbloccata/,'the loan never reaches a public race');
 for(const car of [4,9,22,-1,1.5,'20']){a.send({...create,car,ticket:ticket('x')});assert.match((await a.wait('error')).message,/Vettura non sbloccata/,'car '+car);}
 if(!enabled){
   a.send({...create,ticket:ticket('x')});assert.match((await a.wait('error')).message,/Vettura non sbloccata/);
   a.send({...create,car:0,ticket:ticket('x')});const m=await a.wait('joined');assert.equal(m.qaLoanCars,undefined);
   a.send({type:'car',car:19});assert.match((await a.wait('error')).message,/Vettura non sbloccata/);return;
 }
 a.send({...create,ticket:ticket('a')});const j=await a.wait('joined');
 assert.deepEqual(j.unlockedCars,result);assert.deepEqual([...j.qaLoanCars].sort(),[...h.roster.map(c=>c.id).filter(id=>!['aero','roccia'].includes(id)),'campanella','cava'].sort());
 b.send({type:'join',ticket:ticket('b'),car:18,code:j.code});const k=await b.wait('joined');assert.deepEqual(k.unlockedCars,result);assert.deepEqual(k.qaLoanCars,j.qaLoanCars);
 await a.wait('room_state',x=>x.members.length===2);
 for(let i=0;i<22;i++){if(i===4||i===9)continue;a.send({type:'car',car:i});await a.wait('room_state',x=>x.members.some(m=>m.slot===j.slot&&m.car===i));}
 for(const car of [4,9,22]){a.send({type:'car',car});assert.match((await a.wait('error')).message,/Vettura non valida/,'car '+car);}a.send({type:'car',car:21});await a.wait('room_state',x=>x.members.some(m=>m.slot===j.slot&&m.car===21));
 a.send({type:'ready',ready:true});b.send({type:'ready',ready:true});
 await a.wait('room_state',x=>x.members.length===2&&x.members.every(m=>m.ready));
 a.send({type:'start'});const [x,y]=await Promise.all([a.wait('start'),b.wait('start')]);assert.equal(x.palco3d,1);assert.deepEqual(x.initialGrid,y.initialGrid);
 assert.deepEqual(result,['scatto','tuono']);
 b.ws.close();await a.wait('player_disconnected');const [res]=await connect(true);res.send({type:'resume',code:k.code,token:k.resumeToken});const resumed=await res.wait('resumed');assert.deepEqual(resumed.unlockedCars,result);assert.deepEqual(resumed.qaLoanCars,j.qaLoanCars);
 }finally{for(const p of peers)try{p.ws.close();}catch{}await svc.close();if(old===undefined)delete process.env.TTR_R18_PRIVATE_RELEASE;else process.env.TTR_R18_PRIVATE_RELEASE=old;if(prior===undefined)delete process.env.TTR_R22_PRIVATE_ALL_CARS;else process.env.TTR_R22_PRIVATE_ALL_CARS=prior;}
}
test('the twenty cars of the garage lent in private rooms: authentication, match admission, selection, start, resume; no ownership changes',()=>run(true));
test('opt out restores ordinary ownership checks',()=>run(false));

test('client retains real ownership and enables only negotiated roster loan options',()=>{
 const fs=require('node:fs'),vm=require('node:vm');
 const js=fs.readFileSync(require('node:path').join(__dirname,'site/lab-r22d/js/06-game-legacy.js'),'utf8');
 const block=js.slice(js.indexOf('let r45Owned='),js.indexOf('// RC3: locked cars'));
 const profiles=Array.from({length:37},(_,i)=>({id:i===0?'scatto':'car'+i}));
 const opts=profiles.slice(0,20).map((_,i)=>({value:String(i),disabled:false}));
 const sel={options:opts,value:'0',get selectedOptions(){return [opts[Number(this.value)]]}};
 const ctx=vm.createContext({$:()=>sel,profiles,onlineSession:null,onlineSyncSelectors(){}});
 vm.runInContext(block,ctx);vm.runInContext('r45ApplyOwnership(["scatto"]);',ctx);assert.equal(opts.filter(o=>!o.disabled).length,1);
 ctx.loan=profiles.slice(0,20).map(p=>p.id);vm.runInContext('r45QaLoan=loan;r45ApplyOwnership(["scatto"]);',ctx);assert.equal(opts.filter(o=>!o.disabled).length,20);assert.equal(vm.runInContext('r45Owned.size',ctx),1);
 vm.runInContext('r45QaLoan=[];r45ApplyOwnership([...r45Owned]);',ctx);assert.equal(opts.filter(o=>!o.disabled).length,1);
 assert.match(js,/window.TTRR18PrivatePage&&document\.getElementById\('onlineModal'\)\?\.dataset\.r44Kind==='private'&&d.features\?\.includes\('qa_private_all_cars_v1'\)/,'and only where friends play');
});
