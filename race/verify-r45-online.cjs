'use strict';
// Test online aggiornati per il protocollo R45.
// Il server rifiuta ogni messaggio senza il campo "ruleset" corretto,
// quindi qui ogni invio lo aggiunge in automatico.
const {test}=require('node:test'),assert=require('node:assert/strict');
const {makeFactory}=require('./engine.cjs'),{createService}=require('./server');
const RULESET='R45-DRIVING-C6',factory=makeFactory();

function peer(url,withRuleset=true){
  const ws=new WebSocket(url),queue=[],pending=[];
  ws.addEventListener('message',e=>{
    const d=JSON.parse(e.data),i=pending.findIndex(x=>x.match(d));
    if(i>=0){const x=pending.splice(i,1)[0];clearTimeout(x.timer);x.resolve(d);}
    else{queue.push(d);if(queue.length>500)queue.shift();}
  });
  return{
    ws,
    send:d=>ws.send(JSON.stringify(withRuleset?{ruleset:RULESET,...d}:d)),
    wait:(type,fn=()=>true)=>{
      const match=d=>d.type===type&&fn(d),i=queue.findIndex(match);
      if(i>=0)return Promise.resolve(queue.splice(i,1)[0]);
      return new Promise((resolve,reject)=>{
        const x={match,resolve,timer:setTimeout(()=>{
          const j=pending.indexOf(x);if(j>=0)pending.splice(j,1);
          reject(Error('Timeout '+type));
        },10000)};
        pending.push(x);
      });
    }
  };
}

async function open(opts={}){
  const service=createService({allowNoOrigin:true,factory,...opts});
  await new Promise(r=>service.server.listen(0,'127.0.0.1',r));
  const base='http://127.0.0.1:'+service.server.address().port;
  return{service,base,url:base.replace('http:','ws:')+'/ws-r16'};
}

test('R45: un messaggio senza ruleset viene rifiutato',async()=>{
  const {service,url}=await open(),a=peer(url,false);
  try{
    await a.wait('hello');
    a.send({type:'create',name:'A',car:0,track:'colazione-turbo',capacity:2});
    const err=await a.wait('error');
    assert.match(err.message||err.reason||JSON.stringify(err),/R45/);
  }finally{a.ws.close();await service.close();}
});

test('R45: stanza da due, pronti, partenza e snapshot',async()=>{
  const {service,base,url}=await open(),a=peer(url),b=peer(url);
  try{
    await a.wait('hello');await b.wait('hello');
    a.send({type:'create',name:'A',car:0,track:'colazione-turbo',capacity:2});
    const j=await a.wait('joined');
    assert.match(j.resumeToken,/^[a-f0-9]{64}$/);
    b.send({type:'join',code:j.code,name:'B',car:19});
    await b.wait('joined');
    await a.wait('room_state',d=>d.members.length===2);
    a.send({type:'ready',ready:true});b.send({type:'ready',ready:true});
    await a.wait('room_state',d=>d.members.length===2&&d.members.every(m=>m.ready));
    a.send({type:'start'});
    await a.wait('start');await b.wait('start');
    for(const p of [a,b])p.send({type:'loaded',track:'colazione-turbo'});
    await a.wait('all_loaded');await b.wait('all_loaded');
    a.send({type:'input',seq:1,steer:0,gas:true,brake:false});
    const snap=await b.wait('snapshot',d=>d.state.inputAcks[0]===1);
    assert(Number.isFinite(snap.state.tick));
    const h=await fetch(base+'/health').then(r=>r.json());
    assert.equal(h.counters.engineErrors,0);
  }finally{a.ws.close();b.ws.close();await service.close();}
});

test('R45: riconnessione allo stesso posto con token privato',async()=>{
  const {service,url}=await open({resumeMs:2500}),open_=[],make=()=>{const p=peer(url);open_.push(p);return p;};
  const a=make(),b=make();
  try{
    await a.wait('hello');await b.wait('hello');
    a.send({type:'create',name:'A',car:0,track:'colazione-turbo',capacity:2});
    const j=await a.wait('joined');
    b.send({type:'join',code:j.code,name:'B',car:19});
    await b.wait('joined');
    a.send({type:'ready',ready:true});b.send({type:'ready',ready:true});
    await a.wait('room_state',d=>d.members.length===2&&d.members.every(m=>m.ready));
    a.send({type:'start'});await a.wait('start');await b.wait('start');
    for(const p of [a,b])p.send({type:'loaded',track:'colazione-turbo'});
    await a.wait('all_loaded');await b.wait('all_loaded');
    a.send({type:'input',seq:42,steer:0,gas:true,brake:false});
    await b.wait('snapshot',d=>d.state.inputAcks[0]===42);
    a.ws.close();
    await b.wait('player_disconnected',d=>d.slot===0);
    const bad=make();await bad.wait('hello');
    bad.send({type:'resume',code:j.code,token:'0'.repeat(64)});
    await bad.wait('resume_rejected');
    const c=make();await c.wait('hello');
    c.send({type:'resume',code:j.code,token:j.resumeToken});
    const re=await c.wait('resumed');
    assert.equal(re.slot,0);assert.equal(re.lastSeq,42);
  }finally{for(const p of open_)p.ws.close();await service.close();}
});
