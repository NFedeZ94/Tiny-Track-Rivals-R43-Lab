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
function stageFixture(reduced=false,badCanvas=false){
 const screen=new E(),panel=new E();screen.append(panel);
 const doc={currentScript:{src:'https://test.local/js/r45-results-podium.js'},createElement:t=>{const x=new E(t);if(t==='canvas'&&badCanvas)x.getContext=()=>({clearRect(){},drawImage(){throw Error('decode failure')}});return x},hidden:false};
 const rq=new Map();let seq=0,loads=0;
 class Picture{constructor(){loads++;this.naturalWidth=640;this.naturalHeight=128;}set src(v){this.onload?.()}}
 const c={window:null,document:doc,URL,Image:Picture,performance:{now:()=>0},requestAnimationFrame:f=>{rq.set(++seq,f);return seq},cancelAnimationFrame:i=>rq.delete(i),localStorage:{},matchMedia:()=>({matches:reduced}),TTRI18N:{getLang:()=> 'it'},TTRR29Core:{load:()=>({animation:true}),avatarPath:()=>'/a.svg'},TTRR45Drivers:{identity:c=>({name:'P'+c.id,avatar:c.id,background:0}),backgroundColor:()=> '#fff'}};
 c.window=c;vm.createContext(c);vm.runInContext(read('site/js/r45-results-podium.js'),c);
 const order=Array.from({length:8},(_,id)=>({id})),race={finished:true,mode:'online',player:order[2]};
 const api=c.TTRPodiumR13;A.equal(api.show({race,order,panel,getRace:()=>race}),true);
 function frame(t){const [id,f]=rq.entries().next().value||[];if(f){rq.delete(id);f(t);}}
 return {api,screen,panel,race,stage:screen.children[1],frame,doc,loads:()=>loads}
}
test('iOS-reduced-motion still presents full static podium, honors accessibility',()=>{const f=stageFixture(true);A.ok(f.api.active(f.race));A.equal(f.loads(),0);A.equal(walk(f.stage,x=>x.dataset.position).length,8);A.equal(f.race.podiumDiagnostic.reducedMotion,true);f.api.dismiss();A.equal(f.panel.inert,undefined);});
test('late synthetic race tap cannot dismiss podium; visibility gap cannot skip it; explicit skip works',()=>{const f=stageFixture();A.equal(f.stage.handlers.click,undefined);const skip=walk(f.stage,x=>x.className==='ttr-podium-skip')[0],e={stopPropagation(){}};skip.handlers.click(e);A.ok(f.api.active(f.race));f.frame(0);f.doc.hidden=true;f.frame(10000);f.doc.hidden=false;f.frame(20000);A.ok(f.api.active(f.race));for(let i=1;i<=5;i++)f.frame(20000+i*80);skip.handlers.click(e);A.equal(f.api.active(f.race),false);});
test('iOS canvas decode failure safely retains static avatar and results progress',()=>{const f=stageFixture(false,true);f.frame(0);f.frame(100);A.ok(f.api.active(f.race));A.equal(walk(f.stage,x=>x.tagName==='IMG'&&!x.hidden).length,8);for(let t=200;t<5500;t+=100)f.frame(t);A.equal(f.api.active(f.race),false);});
test('duplicate results callback cannot replace an already presented race panel',()=>{for(const prefix of ['site/','site/lab-r22d/']){const s=read(prefix+'js/11a-race-results.js');A.equal((s.match(/if\(alreadyPresented\(race\)\)return;/g)||[]).length,2);A.equal((s.match(/presentedRace=race;presentedPanel=panel;/g)||[]).length,2);}});
