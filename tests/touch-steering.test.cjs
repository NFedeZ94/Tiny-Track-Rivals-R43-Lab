'use strict';
// D-PAD R2: progressive D-pad by default, arrows as an offline choice, D-pad only in online races (owner, 23/12/2026).
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const {shipped,run,root}=require('./shipped.cjs');
const S=require(path.join(root,'src/shared/core/main+r22d/touch-steering.js'));
const read=p=>fs.readFileSync(path.join(root,p),'utf8');
const NET='02-online-network',TOUCH='12-showroom-ui-and-camera',PAD=132;

// A thumb sliding across the pad: every reported position goes through the shipped rule.
function slide(positions,width=PAD){let now=0;return positions.map(x=>now=S.level(x,width,now));}
const range=(a,b,step=1)=>Array.from({length:Math.round((b-a)/step)+1},(_,i)=>a+i*step);

test('the further the thumb moves, the more the car steers, up to full lock',()=>{
  const right=slide(range(0,60)),left=slide(range(0,60).map(x=>-x));
  assert.equal(right[0],0);assert.equal(right[3],0,'a resting thumb does not steer');assert.equal(right.at(-1),1);
  assert.deepEqual(left.map(v=>-v||0),right,'left mirrors right');
  for(let i=1;i<right.length;i++)assert.ok(right[i]>=right[i-1]&&right[i]-right[i-1]<=.125);
  assert.deepEqual([...new Set(right)],range(0,8).map(n=>n/8),'every eighth is reachable');
  const full=right.indexOf(1);assert.ok(full>=24&&full<=34,'full lock after about 5 mm of thumb: '+full+' px');
  for(const v of right)assert.equal(JSON.parse(JSON.stringify(v)),v,'eighths travel exactly on the wire');
});

test('a trembling thumb does not make the steering tremble',()=>{
  for(const at of range(6,30,.5)){const held=slide([0,at]).at(-1),wobble=slide([0,at,at+.8,at-.8,at+.8,at-.8,at]).slice(1);
    assert.ok(new Set([held,...wobble]).size<=2);let flips=0;for(let i=1;i<wobble.length;i++)flips+=wobble[i]!==wobble[i-1];
    assert.ok(flips<=1,`${at} px: ${wobble}`);}
});

test('control size sets the thumb travel: small pads are quicker, large ones finer',()=>{
  const lock=width=>slide(range(0,80),width).indexOf(1);
  assert.ok(lock(112)<lock(132)&&lock(132)<lock(152));
});

test('everybody starts from the D-pad; arrows only count when picked in this version',()=>{
  const of=v=>S.prefs(v===null?null:JSON.stringify(v));
  assert.deepEqual(of(null),{steering:'dpad',size:100,opacity:100});
  // Arrows picked in RC1-RC5 were an answer to the old all-or-nothing D-pad: everybody tries the new one once.
  assert.equal(of({steering:'arrows',size:85,opacity:55}).steering,'dpad');
  assert.deepEqual(of({steering:'arrows',size:85,opacity:55,v:2}),{steering:'arrows',size:85,opacity:55});
  assert.equal(S.prefs('{broken').steering,'dpad');assert.equal(S.prefs('"text"').size,100);assert.equal(of({size:300}).size,100);
  const chosen=S.patch(JSON.stringify({steering:'arrows',size:115,opacity:75}),{steering:'arrows'});
  assert.deepEqual(S.prefs(chosen),{steering:'arrows',size:115,opacity:75});
  // Copying size and opacity at start-up neither invents nor loses a choice.
  assert.equal(S.prefs(S.patch(chosen,{size:85,opacity:100})).steering,'arrows');
  assert.equal(S.prefs(S.patch(null,{size:85,opacity:100})).steering,'dpad');
  // RC5 and older still understand what is saved, should the owner go back to them.
  assert.equal(JSON.parse(S.patch(null,{steering:'dpad'})).steering,'dpad');assert.equal(JSON.parse(chosen).steering,'arrows');
});

test('online races accept only the D-pad, and leave the offline choice alone',()=>{
  const arrows=S.prefs('{"steering":"arrows","v":2}');
  assert.equal(S.mode(arrows,true),'dpad');assert.equal(S.mode(arrows,false),'arrows');assert.equal(S.mode(S.prefs(null),true),'dpad');
});

test('keys and arrows are all or nothing, the D-pad is progressive, in both clients',()=>{
  for(const client of ['main','r22d']){
    const source=shipped(client,TOUCH,'ttrSteerInput'),steer=(controls,amount,down=[])=>
      run(source,{controls:{left:false,right:false,...controls},ttrAmount:amount,keyDown:k=>down.includes(k)})();
    assert.equal(steer({},1),0);assert.equal(steer({right:true},1),1);assert.equal(steer({left:true},1),-1);
    assert.equal(steer({right:true},.375),.375);assert.equal(steer({left:true},.625),-.625);
    assert.equal(steer({left:true,right:true},1),0,'opposite arrows cancel out, as before');
    assert.equal(steer({},.25,['left']),-1,'a key is never softened by the last D-pad position');
    assert.equal(steer({right:true},.25,['right']),1);assert.equal(steer({},.5),0,'a released pad is straight');
    // Everything that drives the player's car reads this one value.
    assert.match(shipped(client,NET,'onlineLocalInput'),/steer:ttrSteerInput\(\)|steer=ttrSteerInput\(\)/);
    assert.match(read(`src/client/${client}/ai/07c-race-driver-logic.js`),/c===race\.player\)\s*\{?\s*(const steer=controls\.steer|return \{steer:controls\.steer)/);
  }
  assert.equal(shipped('main',TOUCH,'ttrSteerInput'),shipped('r22d',TOUCH,'ttrSteerInput'));
  assert.equal(shipped('main',TOUCH,'ttrDpadMove'),shipped('r22d',TOUCH,'ttrDpadMove'));
});

test('online, small corrections are grouped and decisive ones leave at once',()=>{
  const sent=[],state={now:1000,steer:0};
  const socket={readyState:1,bufferedAmount:0};
  const globals={onlineResumeUntil:0,race:{mode:'online',finished:false},onlineSession:{allLoaded:true,host:false},onlineSocket:socket,WebSocket:{OPEN:1},
    performance:{now:()=>state.now},onlineLocalInput:()=>({steer:state.steer,gas:true,brake:false}),onlineLastInputSignature:'',onlineLastSend:-1e9,
    onlineLastSteer:0,TTR_NET:{inputIntervalMs:50,steerIntervalMs:40},onlineNetStats:{inputs:0},onlineInputSeq:0,onlineInputHistory:[],Math,
    onlineSend:m=>sent.push({at:state.now,...m})};
  const context=vm.createContext(globals);vm.runInContext(shipped('r22d',NET,'onlineGuestSendInput'),context);
  const send=change=>vm.runInContext(`onlineGuestSendInput(${change})`,context);
  // A thumb drifting slowly, reported 120 times a second for two seconds, with the frame loop running at 60.
  for(let i=0;i<240;i++){state.now+=1000/120;state.steer=Math.round((Math.sin(i/14)*.45+.5)*8)/8;send(true);if(i%2)send(false);}
  const perSecond=sent.length/2;assert.ok(perSecond<=27,'messages per second: '+perSecond);
  assert.equal(sent.at(-1).steer,state.steer,'the last position always arrives');
  for(let i=1;i<sent.length;i++)assert.ok(sent[i].seq===sent[i-1].seq+1);
  // Reversals, full lock and letting go never wait.
  for(const [from,to] of [[.25,-.25],[.5,1],[1,0],[.125,0],[0,.125],[1,-1]]){state.now+=500;state.steer=from;send(true);const n=sent.length;
    state.now+=5;state.steer=to;send(true);assert.equal(sent.length,n+1,`${from} → ${to}`);assert.equal(sent.at(-1).steer,to);}
  const n=sent.length;state.now+=10;send(true);assert.equal(sent.length,n,'nothing new, nothing sent');
  state.now+=60;send(false);assert.equal(sent.length,n+1,'and the usual refresh goes on');
});
