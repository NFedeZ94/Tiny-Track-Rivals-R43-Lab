'use strict';
// R50: when the first pilot is home the others have forty seconds, and everybody sees them run. They were 26, and nothing on the screen said so.
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
// The dice are the same at every run, or a lucky power-up would change who is how far behind.
const Pageless=require('./race/r45-pageless.cjs'),plainPage=Pageless.browser;Pageless.browser=view=>{const page=plainPage(view);vm.runInContext('(()=>{let s=77;Math.random=()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return ((t^t>>>14)>>>0)/4294967296;};})()',page);return page;};
const E=require('./race/r45-bagno-r11-online-lab.cjs'),Wire=require('./race/snapshot-wire'),Binary=require('./race/snapshot-binary'),createEncoder=require('./race/r48-snapshot-encoder.cjs');
const make=E.makeFactory(),read=p=>fs.readFileSync(path.join(__dirname,p),'utf8');
const race=(track,more={})=>{const r=make({track,r18Private:true,r11ExtraLab:E.EXTRA_TRACKS.includes(track),balanceV1:true,r22CurbsV1:true,r23SceneV1:true,powerBalanceV1:true,clawSurfaceV1:true,drivingV2:true,fixedCurbsV1:true,roadReturnV1:true,capacity:4,cpuDifficulty:'hard',members:[{slot:0,car:0,name:'A'},{slot:1,car:1,name:'B'}],gridSlots:[0,1,2,3],...more});r.loaded();return r;};
/** Runs until `stop` says so, at most `seconds`; `each` sees every state (ten a second). */
function run(r,seconds,each,stop=()=>false){let st=null;for(let i=0;i<seconds*60;i+=6){r.step(6);st=r.snapshotState();each?.(st);if(st.finished||stop(st))break;}return st;}

test('forty seconds after the first pilot, then the classification; the state says until when',()=>{
 // The first pilot's car is driven by the computer (his phone has lost the network), the second never moves.
 const r=race('market-rush');r.suspend(0);let home=null,told=null,early=false;
 const end=run(r,240,st=>{const me=st.cars[0];if(!me.d&&st.finishBy!==undefined)early=true;if(me.d&&home===null){home=me.ft;told=st.finishBy;}});
 assert.ok(home>60,'he gets there');assert.equal(early,false,'nothing before the first pilot is home, even if the computer is already there');
 assert.ok(Math.abs(told-(home+40))<.05,'told '+told+', home at '+home);assert.equal(end.finished,true);assert.ok(Math.abs(end.time-(home+40))<.12,'ended '+(end.time-home).toFixed(2)+' s after him');
 const results=r.results();assert.equal(results.length,4);assert.deepEqual(results.map(x=>x.done).filter(x=>!x).length,1);assert.equal(results.find(x=>x.id===1).finishTime,null);
});
test('a pilot a whole lap behind is still in time, and when the last one is home nobody waits any longer',()=>{
 // The second waits on the grid until the first has done a whole lap; then his car is driven as well as the other.
 const r=race('sofa-loop');r.suspend(0);run(r,300,()=>r.input(1,{steer:0,gas:false,brake:true}),st=>st.cars[0].l>=1);r.suspend(1);let first=null,second=null;
 const end=run(r,300,st=>{if(st.cars[0].d)first??=st.cars[0].ft;if(st.cars[1].d)second??=st.cars[1].ft;});
 assert.ok(second-first>26&&second-first<40,(second-first).toFixed(1)+' s behind: with the old limit he was cut off');assert.equal(r.results().find(x=>x.id===1).done,true);assert.ok(end.time-second<.2,'over as soon as he crosses the line');
});
test('the arrival of the computer’s cars, or of a pilot who has left for good, starts nothing',()=>{
 const r=race('sofa-loop');r.leave(1);let cpu=false;const st=run(r,150,s=>{if(s.cars[1].d&&s.cars[2].d)cpu=true;assert.equal(s.finishBy,undefined);});assert.ok(cpu,'they are home');assert.equal(st.finished,false);
});
test('Elimination keeps its own clock',()=>{const r=race('sofa-loop',{elimination:true,r18ElimLab:true,elimCamera50V1:true});run(r,40,st=>assert.equal(st.finishBy,undefined));});
test('it travels once and stays: in the difference when the first pilot arrives, in every whole state after',()=>{
 const encode=createEncoder({}),decoder=Wire.decoder(),r=race('desk-drift');run(r,1);const open=x=>{const n=x.wire[1]&127,h=n<126?2:4,b=x.wire.slice(h);return x.text?JSON.parse(Buffer.from(b).toString()):Binary.decode(new Uint8Array(b).buffer);};let i=1;
 const see=(state,full=false)=>{i++;const s=encode({...JSON.parse(JSON.stringify(state)),tick:i*2},i,full);return {size:s.delta?.bytes,state:decoder.decode(open(full||!s.delta?s.full:s.delta)).state};};
 const st=r.snapshotState();see(st,true);const quiet=see(st),arrives=see({...st,finishBy:133.42}),after=see({...st,finishBy:133.42});assert.equal(quiet.state.finishBy,undefined);assert.equal(arrives.state.finishBy,133.42);assert.equal(after.state.finishBy,133.42);assert.ok(arrives.size-quiet.size<=24,'some bytes, once');assert.equal(after.size,quiet.size,'then nothing');assert.equal(see({...st,finishBy:133.42},true).state.finishBy,133.42,'who comes back finds it');
});
test('the page shows the seconds left with a chequered flag and no words: from forty, warmer in the last ten, gone at the end',()=>{
 const made=[];const element=tag=>{const e={tag,style:{},children:[],attributes:{},dataset:{},textContent:'',hidden:false,append(...x){this.children.push(...x);},appendChild(x){this.children.push(x);return x;},setAttribute(k,v){this.attributes[k]=v;},classList:{on:new Set(),toggle(c,v){v?this.on.add(c):this.on.delete(c);},contains(c){return this.on.has(c);}}};made.push(e);return e;};
 const hud=element('div'),w=vm.createContext({document:{createElement:element,getElementById:id=>id==='hud'?hud:null,head:element('head')},Math,Number,Object,console});w.window=w;vm.runInContext(read('site/lab-r22d/js/71-tempo-arrivo.js'),w);const C=w.TTRFinishClock;
 assert.equal(C.left(null),null);assert.equal(C.left({mode:'online',time:80}),null);assert.equal(C.left({mode:'online',time:93.4,finishBy:133.4}),40);assert.equal(C.left({mode:'online',time:123.41,finishBy:133.4}),10);assert.equal(C.left({mode:'online',time:133.3,finishBy:133.4}),1);assert.equal(C.left({mode:'online',time:133.9,finishBy:133.4}),0,'never below zero while the last picture travels');assert.equal(C.left({mode:'online',time:100,finishBy:133.4,finished:true}),null);assert.equal(C.left({mode:'race',time:100,finishBy:133.4}),null);
 C.show({mode:'online',time:20});assert.equal(hud.children.length,0,'nothing is built until it is needed');
 C.show({mode:'online',time:93.4,finishBy:133.4});const chip=hud.children[0];assert.ok(chip,'inside the race display, so it goes away with it');assert.equal(chip.hidden,false);const number=made.find(e=>e.textContent==='40');assert.ok(number);assert.equal(chip.classList.contains('last'),false);assert.equal(chip.attributes['aria-hidden'],'true');
 C.show({mode:'online',time:126,finishBy:133.4});assert.equal(number.textContent,'8');assert.equal(chip.classList.contains('last'),true);C.show({mode:'online',time:133.4,finishBy:133.4,finished:true});assert.equal(chip.hidden,true);C.show(null);assert.equal(chip.hidden,true);
 assert.ok(!made.some(e=>/[a-z]{2,}/i.test(e.textContent)&&e.tag!=='style'),'no words in any language');
});
test('it finds its place on every screen: after the name of the room, after the lap count if that is in the same row, under it when the row is full',()=>{
 const place=boxes=>{const chip={style:{},hidden:false,offsetWidth:70,offsetHeight:30,setAttribute(){},append(){},classList:{toggle(){}}},box=([left,top,right,bottom])=>({left,top,right,bottom,width:right-left,height:bottom-top}),el=id=>boxes[id]?{parentElement:{getBoundingClientRect:()=>box(boxes[id])},getBoundingClientRect:()=>box(boxes[id]),appendChild(){}}:null;
  const w=vm.createContext({document:{createElement:tag=>tag==='div'?chip:{style:{}},getElementById:el,head:{appendChild(){}}},Math,Number,Object});w.window=w;vm.runInContext(read('site/lab-r22d/js/71-tempo-arrivo.js'),w);w.TTRFinishClock.show({mode:'online',time:10,finishBy:50});return [parseInt(chip.style.left),parseInt(chip.style.top)];};
 const hud=[0,0,844,390];
 assert.deepEqual(place({hud,onlineGameTag:[185,19,425,43],lap:[398,49,446,87],time:[683,12,756,50]}),[435,16],'iPhone: beside the room, the lap count is lower');
 assert.deepEqual(place({hud,onlineGameTag:[177,21,333,43],lap:[343,12,393,52],time:[571,12,648,52]}),[403,17],'the lap count in the same row: after it');
 assert.deepEqual(place({hud,onlineGameTag:[177,21,333,43],lap:[343,12,393,52],time:[450,12,520,52]}),[333,58],'no room in the row: under the lap count');
 assert.deepEqual(place({hud:[40,0,884,390],onlineGameTag:[225,19,465,43],lap:[438,49,486,87],time:[723,12,796,50]}),[435,16],'the display may start further in, beside a notch');
});
test('today’s page loads the clock, reads the limit from the state and paints it with the rest of the race display',()=>{
 const html=read('site/lab-r22d/extra-lab.html'),core=read('site/lab-r22d/js/06-game-legacy.js');assert.match(html,/js\/71-tempo-arrivo\.js\?v=/);assert.ok(html.indexOf('71-tempo-arrivo.js')<html.indexOf('js/06-game-legacy.js'));
 assert.match(core,/function hud\(\)\{window\.TTRFinishClock\?\.show\(race\);/);assert.match(core,/race\.finishBy=state\.finishBy>0\?state\.finishBy:0;/);
});
