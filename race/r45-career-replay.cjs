'use strict';
// CARRIERA ONLINE R1. The server replays a Career race with the very files it sends to the phone (../site), without a page.
// The phone sends only its commands, sixty a second. Times, positions and medals come from this replay, never from the phone.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const {traceReview}=require('./r45-automation-review.cjs');
const quicker=require('./r45-rc12-engine-patch.cjs');
const SITE=path.join(__dirname,'../site'),MAX_TICKS=54000,MAX_RUNS=20000,MAX_STRETCH=600;
// The scene is part of the proof configuration, not a cosmetic selection.
const R39='palco-r39-roster-v1',R40='palco-r40-duel-v1',R41='palco-r41-playroom-v1',R42='palco-r42-tail-pickups-v1',R43='palco-r43-laundry-v1',R44='palco-r44-polish-v1',R45='palco-r45-terrazza-v1',R46='palco-r46-laboratorio-v1',R51='palco-r51-bagno-v1',R35='palco-r35-career-parity-v1',R11='palco-r11-gate-v1',R19='palco-r19-gate-v1',R21='palco-r21-chat-tracks-v1',R22='palco-r22-low-curbs-v1',R23='palco-r23-polish-v1',R24='palco-r24-market-cart-v1',R24_CURB='palco-r24-curb-spacing-v1',R24_BOX='palco-r24-billiard-unique-v1',R29_BATH='palco-r29-bagno-v1',R33_MARKET='palco-r33-market-v1',R34_SOFA='palco-r34-sofa-v1',R24_CURB_TRACKS=new Set(['sofa-loop','playroom-panic','laundry-slide','terrazza-veloce','lab-finale']),R22_TRACKS=new Set(['giardino-mini-gp','market-rush','sofa-loop','playroom-panic','laundry-slide','terrazza-veloce','lab-finale']),R21_TRACKS=new Set(['garage-grid','giardino-mini-gp']),R11_TRACKS=new Set(['bagno-sprint','garage-grid','giardino-mini-gp','market-rush','sofa-loop','playroom-panic','laundry-slide','terrazza-veloce','lab-finale']);
const CAREER_GATE_SCENE='palco-r4-gate-v2',CAREER_FIXED_SCENE='palco-r4-gate-v3',CAREER_3D_SCENES=new Set(['palco-r4',CAREER_GATE_SCENE,CAREER_FIXED_SCENE]),CAREER_3D_TRACKS=new Set(['colazione-turbo','box-di-biliardo','desk-drift']);
// The versions raced with the garage of R39, and the archive each one is replayed from.
const GARAGE=Object.freeze({[R39]:'r39',[R40]:'r40',[R41]:'r41',[R42]:'r42',[R43]:'r43',[R44]:'r44',[R45]:'r45',[R46]:'r46',[R51]:'r51'}),withGarage=scene=>typeof scene==='string'&&Object.hasOwn(GARAGE,scene);
const isCareer3DScene=scene=>withGarage(scene)||scene===R35||scene===R11||scene===R19||scene===R21||scene===R22||scene===R23||scene===R24||scene===R24_CURB||scene===R24_BOX||scene===R29_BATH||scene===R33_MARKET||scene===R34_SOFA||CAREER_3D_SCENES.has(scene);
const validCareerScene=(scene,track)=>(scene===R35||withGarage(scene))?(CAREER_3D_TRACKS.has(track)||R11_TRACKS.has(track)):scene===R34_SOFA?track==='sofa-loop':scene===R33_MARKET?track==='market-rush':scene===R29_BATH?track==='bagno-sprint':scene===R24?track==='market-rush':scene===R24_CURB?R24_CURB_TRACKS.has(track):scene===R24_BOX?track==='box-di-biliardo':(scene===R22||scene===R23)?R22_TRACKS.has(track):scene===R21?R21_TRACKS.has(track):scene===R19?track==='sofa-loop':scene===R11?R11_TRACKS.has(track):scene===undefined||track==='garage-grid'&&scene===CAREER_FIXED_SCENE||isCareer3DScene(scene)&&CAREER_3D_TRACKS.has(track);
// The same words as in the page: the fixed camera decides how much track an elimination screen shows.
const CAMERA='const angle=70;window.TTRCameraLab=Object.freeze({angle,tilted:true,factor:Math.sin(angle*Math.PI/180),'
 +'heightFactor:Math.cos(angle*Math.PI/180),offline:true});';

// A command: how many steps, steering in eighths of full lock, reverse, item. An item lasts one step.
function validRuns(runs){
 if(!Array.isArray(runs)||!runs.length||runs.length>MAX_RUNS)return false;
 let ticks=0;
 for(const r of runs){
  if(!Array.isArray(r)||r.length!==4||!r.every(Number.isInteger))return false;
  const [n,steer,brake,item]=r;ticks+=n;
  if(n<1||n>MAX_STRETCH||steer<-8||steer>8||(brake!==0&&brake!==1)||(item!==0&&item!==1)||(item&&n!==1))return false;
 }
 return ticks<=MAX_TICKS;
}
// The screen of a phone, tablet or computer held sideways, in CSS pixels.
function validView(v){
 return !!v&&Number.isInteger(v.w)&&Number.isInteger(v.h)&&v.w>=400&&v.w<=4000&&v.h>=200&&v.h<=2400&&v.w>=v.h&&v.w<=v.h*4;
}
// Where the rotation of the opponents has got to, among the twenty cars.
const validGrid=n=>Number.isInteger(n)&&n>=0&&n<20;

// Just enough of a browser for the files to load. Nothing is drawn, heard, stored or sent.
const nothing=()=>{},never=()=>new Promise(nothing);
const METHODS=['addEventListener','removeEventListener','setAttribute','removeAttribute','append','prepend','before','after','replaceChildren',
 'replaceWith','remove','blur','focus','click','insertAdjacentHTML','insertAdjacentElement','scrollTo','scrollIntoView','showModal','close',
 'toggleAttribute','setPointerCapture','releasePointerCapture','toBlob','pause','load'];
const pixels=(w,h)=>({data:new Uint8ClampedArray(4),width:w||1,height:h||1});
const brush=new Proxy({},{set:()=>true,get:(_,k)=>k==='createImageData'||k==='getImageData'?pixels:k==='measureText'?()=>({width:10})
 :/^create/.test(String(k))?()=>({addColorStop:nothing,setTransform:nothing}):nothing});
function element(tag='div'){
 const box={left:0,top:0,right:0,bottom:0,width:0,height:0,x:0,y:0};
 const e={tagName:String(tag).toUpperCase(),style:{setProperty:nothing,removeProperty:nothing},dataset:{},hidden:true,innerHTML:'',textContent:'',
  value:'',width:1,height:1,children:[],childNodes:[],options:[],selectedOptions:[],files:[],firstChild:null,
  classList:{add:nothing,remove:nothing,toggle:nothing,contains:()=>false},getContext:()=>brush,getAttribute:()=>null,hasAttribute:()=>false,
  appendChild:x=>x,insertBefore:x=>x,removeChild:x=>x,cloneNode:()=>element(tag),querySelectorAll:()=>[],matches:()=>false,contains:()=>false,
  getBoundingClientRect:()=>box,animate:()=>({cancel:nothing,finished:never()}),toDataURL:()=>'',play:never,decode:never};
 for(const m of METHODS)e[m]=nothing;
 e.parentElement=e;e.parentNode=e;e.querySelector=()=>e;e.closest=()=>e;return e;
}
function browser(view){
 const byId=new Map(),find=id=>byId.get(id)||byId.set(id,element()).get(id);
 const document={body:element('body'),head:element('head'),documentElement:element('html'),hidden:false,visibilityState:'visible',
  readyState:'complete',cookie:'',currentScript:null,fonts:{ready:never(),load:never},getElementById:find,createElement:element,
  createElementNS:(_,tag)=>element(tag),createTextNode:()=>element('#text'),createDocumentFragment:()=>element('#fragment'),
  querySelector:()=>element(),querySelectorAll:()=>[],addEventListener:nothing,removeEventListener:nothing,hasFocus:()=>true};
 const store=new Map([['ttr_lang','it'],['ttr_perf','0']]);
 const storage={getItem:k=>store.get(k)??null,setItem:(k,v)=>store.set(k,String(v)),removeItem:k=>store.delete(k),key:()=>null,length:0};
 class Watcher{observe(){}disconnect(){}}
 class Picture{constructor(){Object.assign(this,element('img'),{complete:false,naturalWidth:0,naturalHeight:0});}}
 class Shape{}for(const m of ['moveTo','lineTo','arc','arcTo','ellipse','closePath','bezierCurveTo','quadraticCurveTo','rect','roundRect','addPath'])
  Shape.prototype[m]=nothing;
 class Notice{constructor(type,o){this.type=type;this.detail=o?.detail;}}
 const page=vm.createContext({document,console:{log:nothing,warn:nothing,error:nothing,info:nothing,debug:nothing},innerWidth:view.w,
  innerHeight:view.h,devicePixelRatio:1,screen:{width:view.w,height:view.h,orientation:{addEventListener:nothing}},localStorage:storage,
  sessionStorage:storage,navigator:{userAgent:'pageless',language:'it',languages:['it'],onLine:false,maxTouchPoints:0,vibrate:nothing,
   getGamepads:()=>[]},
  location:{href:'http://localhost/',origin:'http://localhost',search:'',hash:'',pathname:'/',protocol:'http:',hostname:'localhost'},
  history:{replaceState:nothing,pushState:nothing},addEventListener:nothing,removeEventListener:nothing,dispatchEvent:()=>true,
  requestAnimationFrame:()=>0,cancelAnimationFrame:nothing,setTimeout:()=>0,clearTimeout:nothing,setInterval:()=>0,clearInterval:nothing,
  queueMicrotask:nothing,fetch:never,matchMedia:()=>({matches:false,addEventListener:nothing,addListener:nothing}),
  getComputedStyle:()=>new Proxy({},{get:()=>''}),performance:{now:()=>0,mark:nothing,measure:nothing},Image:Picture,Audio:Picture,Path2D:Shape,
  OffscreenCanvas:class{constructor(){return element('canvas');}},MutationObserver:Watcher,ResizeObserver:Watcher,IntersectionObserver:Watcher,
  CustomEvent:Notice,Event:Notice,WebSocket:class{},Worker:class{},Blob:class{},HTMLElement:class{},Element:class{},Node:class{},URL,
  URLSearchParams,TextEncoder,TextDecoder},{codeGeneration:{strings:false,wasm:false}});
 for(const name of ['window','self','top','parent'])page[name]=page;
 document.defaultView=page;return page;
}

const {read}=require('./replay-source.cjs');
// The race server already searches the track faster in these two files, with exactly the same results.
const load=(name,rev='rc33')=>new vm.Script(quicker(path.basename(name),read(name,rev)),{filename:name});
// Names looked up millions of times: fixed once, they skip the slow door between the two worlds of node:vm. Same objects, same results.
const NAMES='const '+['Math','Number','Object','Array','Map','Set','WeakMap','JSON','performance'].map(n=>n+'=globalThis.'+n).join()+';';
// Every script of the page up to the race engine, in the order of the page. What follows is menus and accounts.
function scripts(rev='rc33'){
 const loadFile=name=>load(name,rev);
 const all=[...read('index.html',rev).matchAll(/<script src="(js\/[^"?]+)/g)].map(m=>m[1]),end=all.indexOf('js/06-game-legacy.js');
 if(all[0]!=='js/steady-math.js'||end<0)throw Error('Unexpected page');
 const said=(code,filename)=>new vm.Script(code,{filename});
 return [loadFile(all[0]),said(NAMES,'names'),said(CAMERA,'camera'),...all.slice(1,end+1).map(loadFile),loadFile('js/08-career-core.js')];
}
const everyMedal=()=>({version:3,medals:Object.fromEntries(Array.from({length:36},(_,i)=>[
 Math.floor(i/3)+':'+['race','challenge','mastery'][i%3],true])),finishes:0,podiums:0,wins:0,finalWon:false,pendingUnlocks:[]});
let core=null;
function event(index,boss=false){
 if(!core){const box=vm.createContext({});load('js/08-career-core.js').runInContext(box);core=box.TTRCareerCore;}
 const e=core.event(everyMedal(),index,boss);return e?JSON.parse(JSON.stringify(e)):null;
}
// "before" is for tests: it runs ahead of the files, for example to give them another browser's rounding.
function open({config,seed,before=''}){
 const page=browser(config.view);page.TTR_PAGELESS=true;if(withGarage(config.scene))page.TTR_R39_ROSTER=true;if(before)vm.runInContext(before,page);
 for(const s of scripts(withGarage(config.scene)?GARAGE[config.scene]:config.scene===R35?'r35':config.scene===R34_SOFA?'r34':config.scene===R33_MARKET?'r33':config.scene===R29_BATH?'r29':[R24,R24_CURB,R24_BOX].includes(config.scene)?'r24':config.scene===R23?'r23':config.scene===R22?'r22':config.scene===R21?'r21':config.scene===R19?'r19':config.scene===R11?'r11':'rc33'))s.runInContext(page,{timeout:20000});
 if(withGarage(config.scene)&&(page.TTRCore?.profiles?.[20]?.id!=='campanella'||page.TTRCore?.profiles?.[21]?.id!=='cava'||page.TTRCore?.profiles?.[4]?.id!=='aero'||page.TTRCore?.profiles?.[9]?.id!=='roccia'))return null;
 if(config.legend===true&&require('../site/js/r58-legend-rules.js').byId(config.careerEvent)?.kind==='legend'){const old=page.TTRCareerCore;page.TTRCareerCore=Object.freeze({...old,parityAI:()=>1.13});}
 page.TTRCareer={getEvent:()=>config,getState:everyMedal,isUnlocked:()=>true,recordResult:()=>({accepted:true,newMedals:[],newUnlocks:[]})};
 const engine=page.TTRCareerReplay;
 if(!engine.start({seed,event:config,car:config.car,view:config.view,grid:config.grid,scene:config.scene}))return null;
 const plain=x=>JSON.parse(JSON.stringify(x??null));
 return {page,race:engine.race,runs:engine.runs,run:trace=>engine.run(trace),record:()=>plain(engine.race().careerRecord),
  state:()=>Array.from(engine.race().cars,c=>[c.x,c.y,c.a,c.speed,c.p,c.lapsCompleted,c.elimDistance||0])};
}
function verify({config,seed,trace}={}){
 if(!validRuns(trace)||!validView(config?.view)||!Number.isInteger(seed)||seed<0||seed>0xffffffff)return {valid:false,reason:'invalid_input'};
 const e=typeof config.boss==='boolean'?event(config.index,config.boss):null;
 if(!e||!validGrid(config.grid)||Object.keys(e).some(k=>e[k]!==config[k]))return {valid:false,reason:'invalid_config'};
 if(!validCareerScene(config.scene,config.trackId))return {valid:false,reason:'invalid_config'};
 if(!withGarage(config.scene)&&['campanella','cava'].includes(config.car)||withGarage(config.scene)&&['aero','roccia'].includes(config.car))return {valid:false,reason:'invalid_config'};
 if(withGarage(config.scene)&&!archiveReady(GARAGE[config.scene]))return {valid:false,reason:'roster_unavailable'};
 const game=open({config,seed});if(!game)return {valid:false,reason:'invalid_config'};
 const {ticks,over}=game.run(trace),record=game.record();
 if(over||!record)return {valid:false,reason:over?'trailing_input':'unfinished',ticks};
 if(([CAREER_GATE_SCENE,CAREER_FIXED_SCENE,R11,R19,R21,R22,R23,R24,R24_CURB,R24_BOX,R29_BATH,R33_MARKET,R34_SOFA,R35,R39,R40,R41,R42,R43,R44,R45,R46,R51].includes(config.scene)||[CAREER_GATE_SCENE,CAREER_FIXED_SCENE,R11,R19,R21,R22,R23,R24,R24_CURB,R24_BOX,R29_BATH,R33_MARKET,R34_SOFA,R35,R39,R40,R41,R42,R43,R44,R45,R46,R51].includes(record.scene))&&record.scene!==config.scene)return {valid:false,reason:'scene_mismatch',ticks};
 return {valid:true,record,ticks,automation:traceReview(trace.map(([n,steer,brake])=>[n,steer/8,brake]))};
}
// Fail closed until the exact archive of that version exists and declares the two stable appended IDs.
const readyMemo=new Map();
function archiveReady(rev){
 if(!readyMemo.has(rev))readyMemo.set(rev,(()=>{try{const m=require('./replay-'+rev+'/manifest.json');return m.revision===rev&&m.wireIds?.campanella===20&&m.wireIds?.cava===21&&Object.keys(m.sha256).length>50&&Object.keys(m.sha256).every(name=>!!read(name,rev));}catch{return false;}})());
 return readyMemo.get(rev);
}
const r39Ready=()=>Object.values(GARAGE).every(archiveReady); // the garage is on only with every one of its archives
module.exports={R39,R40,R41,R42,R43,R44,R45,R46,R51,NOW:R51,withGarage,r39Ready,CAMERA,event,open,verify,validRuns,validView,validGrid,CAREER_GATE_SCENE,CAREER_FIXED_SCENE,isCareer3DScene,validCareerScene};
