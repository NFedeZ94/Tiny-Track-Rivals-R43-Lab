'use strict';
const fs=require('node:fs'),vm=require('node:vm'),A=require('node:assert/strict'),test=require('node:test');
const read=f=>fs.readFileSync(f,'utf8');
class E{
 constructor(tag='div'){this.tagName=tag.toUpperCase();this.children=[];this.attrs={};this.handlers={};this.dataset={};this.style={setProperty(){}};this.className='';this.isConnected=true;this.parentNode=null;this.scrollTop=0;this.hidden=false;const s=this;this.classList={add(...v){s.className=[...new Set([...s.className.split(' '),...v])].join(' ')},remove(v){s.className=s.className.split(' ').filter(x=>x!==v).join(' ')},toggle(v,on){on?this.add(v):this.remove(v)}}}
 append(...nodes){for(const n of nodes){n.parentNode=this;this.children.push(n)}} appendChild(n){this.append(n);return n} prepend(n){this.children.unshift(n)} replaceChildren(){this.children=[]} insertBefore(n){this.append(n)} setAttribute(k,v){this.attrs[k]=String(v)} getAttribute(k){return this.attrs[k]??null} removeAttribute(k){delete this.attrs[k]} addEventListener(k,f){this.handlers[k]=f} querySelector(){return null} querySelectorAll(){return []} remove(){this.isConnected=false;this.parentNode.children=this.parentNode.children.filter(x=>x!==this)} get lastElementChild(){return this.children.at(-1)} getContext(){return {clearRect(){},drawImage(){}}}
}
const walk=(n,fn)=>[...(fn(n)?[n]:[]),...n.children.flatMap(x=>walk(x,fn))];
for(const prefix of ['site/','site/lab-r22d/'])test(prefix+' collection renders all six active garage stats for exactly twenty including locked',()=>{
 const nodes=new Map(),get=id=>nodes.get(id)||nodes.set(id,new E()).get(id),body=new E(),garage=get('garageScreen'),hdr=new E();garage.querySelector=()=>hdr;
 const doc={getElementById:get,createElement:t=>new E(t),createElementNS:(_,t)=>new E(t),querySelectorAll:()=>[],body,addEventListener(){}};
 const box={document:doc,console,window:null,addEventListener(){},TTRI18N:{ui:x=>x,getLang:()=> 'it'},TTRCareer:{isUnlocked:()=>false},TTRAssets:{images:{}},TTR_R10_BALANCE:true,TTRR18PrivatePage:true,K:require('./site/js/01-core.js')};box.window=box;vm.createContext(box);
 const core=read(prefix+'js/06-game-legacy.js'),line=core.match(/window\.TTRVehicleDesignStats=Object\.freeze\(.*?\);/s)[0];vm.runInContext(line,box);
 vm.runInContext(read(prefix+'js/07-vehicle-roster.js'),box);
 hdr.children[0].onclick();const list=get('ttrRosterList'),detail=get('ttrRosterDetail');A.equal(list.children.length,20);
 for(const car of box.TTRVehicleRoster){list.children.find(n=>n.dataset.vehicle===car.id).onclick();const actual=walk(detail,n=>n.getAttribute('role')==='meter').map(n=>Number(n.getAttribute('aria-valuenow')));A.deepEqual(actual,Array.from(box.TTRVehicleDesignStats[car.id]),car.id);A.equal(actual.length,6);const bars=detail.children.findIndex(x=>x.className==='ttr-roster-design-stats');const description=detail.children.findIndex(x=>x.textContent===car.identity);A.ok(bars>=0&&bars<description);}
 A.equal(box.TTRVehicleRoster.length,20);A.match(read(prefix+'css/18-roster-design.css'),/ttr-roster-design-stats\{flex:none/);
});
function stageFixture(reduced=false,badCanvas=false,profileAnimation=true,late=false,badAtlas=false){
 const screen=new E(),panel=new E();screen.append(panel);
 const doc={currentScript:{src:'https://test.local/js/r45-results-podium.js'},createElement:t=>{const x=new E(t);if(t==='canvas'&&badCanvas)x.getContext=()=>({clearRect(){},drawImage(){throw Error('decode failure')}});return x},hidden:false};
 const rq=new Map();let seq=0,loads=0;const images=[],events=[];
 class Picture{constructor(){loads++;images.push(this);this.naturalWidth=640;this.naturalHeight=128;}set src(v){if(badAtlas)this.onerror?.();else if(!late)this.onload?.()}}
 const c={window:null,document:doc,URL,Image:Picture,CustomEvent:class{constructor(type,options){this.type=type;this.detail=options.detail;}},dispatchEvent:e=>events.push(e),performance:{now:()=>0},requestAnimationFrame:f=>{rq.set(++seq,f);return seq},cancelAnimationFrame:i=>rq.delete(i),localStorage:{},matchMedia:()=>({matches:reduced}),TTRI18N:{getLang:()=> 'it'},TTRR29Core:{load:()=>({animation:profileAnimation}),avatarPath:()=>'/a.svg'},TTRR45Drivers:{identity:c=>({name:'P'+c.id,avatar:c.id,background:0}),backgroundColor:()=> '#fff'}};
 c.window=c;vm.createContext(c);vm.runInContext(read('site/js/r45-results-podium.js'),c);
 const order=Array.from({length:8},(_,id)=>({id})),race={finished:true,mode:'online',player:order[2]};
 const api=c.TTRPodiumR13;A.equal(api.show({race,order,panel,getRace:()=>race}),true);
 function frame(t){const [id,f]=rq.entries().next().value||[];if(f){rq.delete(id);f(t);}}
 return {api,screen,panel,race,stage:screen.children[1],frame,doc,loads:()=>loads,ready:()=>images.forEach(x=>x.onload?.()),events}
}
test('iOS Reduce Motion retains facial expressions but no translated winner',()=>{const f=stageFixture(true);A.ok(f.api.active(f.race));A.equal(f.loads(),8);A.equal(walk(f.stage,x=>x.dataset.position).length,8);for(let t=0;t<=1700;t+=100)f.frame(t);A.equal(f.race.podiumDiagnostic.systemReducedMotion,true);A.equal(f.race.podiumDiagnostic.profileAnimation,true);A.equal(f.race.podiumDiagnostic.animated,8);A.equal(walk(f.stage,x=>x.className==='ttr-podium-sprite'&&!x.hidden).length,8);A.equal(walk(f.stage,x=>x.className==='ttr-podium-portrait'&&!!x.style.transform).length,0);f.api.dismiss();A.equal(f.panel.inert,undefined);});
test('explicit in-game animation opt out retains static avatar and full podium',()=>{const f=stageFixture(false,false,false);for(let t=0;t<=1700;t+=100)f.frame(t);A.equal(f.loads(),0);A.equal(f.race.podiumDiagnostic.profileAnimation,false);A.equal(f.race.podiumDiagnostic.animated,0);A.equal(walk(f.stage,x=>x.tagName==='IMG'&&!x.hidden).length,8);f.api.dismiss();});
test('late synthetic race tap cannot dismiss podium; visibility gap cannot skip it; explicit skip works',()=>{const f=stageFixture();A.equal(f.stage.handlers.click,undefined);const skip=walk(f.stage,x=>x.className==='ttr-podium-skip')[0],e={stopPropagation(){}};skip.handlers.click(e);A.ok(f.api.active(f.race));f.frame(0);f.doc.hidden=true;f.frame(10000);f.doc.hidden=false;f.frame(20000);A.ok(f.api.active(f.race));for(let i=1;i<=5;i++)f.frame(20000+i*80);skip.handlers.click(e);A.equal(f.api.active(f.race),false);});
test('iOS canvas unavailable: CSS sprites animate regardless of Canvas draw failure',()=>{const f=stageFixture(false,true);for(let t=0;t<=1700;t+=100)f.frame(t);A.equal(f.race.podiumDiagnostic.animated,8);A.equal(walk(f.stage,x=>x.className==='ttr-podium-sprite'&&!x.hidden).length,8);A.ok(walk(f.stage,x=>x.className==='ttr-podium-portrait'&&!!x.style.transform).length>0);for(let t=1800;t<=5500;t+=100)f.frame(t);A.equal(f.api.active(f.race),false);});
test('slow iOS atlas loads after former 2s limit and catches up to current expression at 70%',()=>{const f=stageFixture(false,false,true,true);for(let t=0;t<=3500;t+=100)f.frame(t);A.equal(f.race.podiumDiagnostic.animated,0);A.equal(walk(f.stage,x=>x.tagName==='IMG'&&!x.hidden).length,8);f.ready();f.frame(3600);A.equal(f.race.podiumDiagnostic.animated,8);A.equal(f.race.podiumDiagnostic.ready,8);A.equal(f.race.podiumDiagnostic.failed,0);A.equal(walk(f.stage,x=>x.className==='ttr-podium-sprite'&&!x.hidden).length,8);f.api.dismiss();});
test('atlas network failure leaves static fallback without extending podium duration',()=>{const f=stageFixture(false,false,true,false,true);for(let t=0;t<=1700;t+=100)f.frame(t);A.equal(f.race.podiumDiagnostic.failed,8);A.equal(f.race.podiumDiagnostic.animated,0);A.equal(walk(f.stage,x=>x.tagName==='IMG'&&!x.hidden).length,8);for(let t=1800;t<=5500;t+=100)f.frame(t);A.equal(f.api.active(f.race),false);});
test('duplicate results callback cannot replace an already presented race panel',()=>{for(const prefix of ['site/','site/lab-r22d/']){const s=read(prefix+'js/11a-race-results.js');A.equal((s.match(/if\(alreadyPresented\(race\)\)return;/g)||[]).length,2);A.equal((s.match(/presentedRace=race;presentedPanel=panel;/g)||[]).length,2);}});

test('CSS sprite chooses the exact 80 registered crop rectangles at constant silhouette height',()=>{
 const f=stageFixture(),reg=JSON.parse(read('site/assets/r44/podium-r13/registration.json')).frames;
 for(let id=0;id<16;id++)for(let frame=0;frame<5;frame++){
  const sprite={style:{}};f.api.spriteFrame(sprite,'https://test.local/atlas.webp',id,frame);
  const [x,y,w,h]=reg[id][frame],dw=w*112/h,bg=sprite.style.backgroundSize.split(' ').map(parseFloat),pos=sprite.style.backgroundPosition.split(' ').map(parseFloat),eq=(a,b)=>A.ok(Math.abs(a-b)<1e-8,`${a} vs ${b}`);
  eq(bg[0]*w/100,640);eq(bg[1]*h/100,128);eq(pos[0]*(640-w)/100,frame*128+x);eq(pos[1]*(128-h)/100,y);eq(parseFloat(sprite.style.width)*128/100,dw);eq(parseFloat(sprite.style.height)*128/100,112);eq(parseFloat(sprite.style.left)*128/100,(128-dw)/2);eq(parseFloat(sprite.style.top)*128/100,8);
 }
 f.api.dismiss();
});

test('podium dismissal emits exactly one completed diagnostic without reporting driver data',()=>{const f=stageFixture(true);for(let t=0;t<=1700;t+=100)f.frame(t);f.api.dismiss();f.api.dismiss();A.equal(f.events.length,1);const e=f.events[0];A.equal(e.type,'ttr:podium-diagnostic');A.equal(e.detail.race,f.race);A.equal(e.detail.diagnostic.animated,8);A.equal(e.detail.diagnostic.dismissed,true);A.equal(e.detail.diagnostic.elapsedMs,1700);});
