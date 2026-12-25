'use strict';
// Who has finished an online race follows the others: the strip says who they are, not only what they drive (owner, 25/12/2026).
const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.resolve(__dirname,'..'),read=f=>fs.readFileSync(path.join(root,f),'utf8');
function page(lang='it'){
  const make=tag=>({tag,children:[],attributes:{},style:{},hidden:false,disabled:false,listeners:{},append(...n){this.children.push(...n);},
    setAttribute(k,v){this.attributes[k]=v;},addEventListener(k,f){this.listeners[k]=f;},replaceChildren(...n){this.children=n;},
    set textContent(v){this.text=v;this.children=[];},get textContent(){return this.children.length?this.children.map(c=>c.textContent??c).join(''):this.text||'';}});
  const body=make('body'),w={document:{createElement:make,createTextNode:t=>({textContent:t}),body},TTRI18N:{getLang:()=>lang}};w.globalThis=w;w.window=w;
  vm.createContext(w);for(const f of ['r45-driver-identity.js','49-r33-spectator.js'])vm.runInContext(read('src/shared/core/main+r22d/'+f),w);
  return {S:w.TTRR33Spectator,strip:()=>body.children[0],press:t=>body.children[0].children.find(b=>b.tag==='button'&&b.textContent===t).listeners.click({stopPropagation(){}})};
}
const car=(id,name,more={})=>({id,profile:{name},lapsCompleted:2,p:.5-id/20,...more});
const members=[{slot:0,name:'Fede',connected:true},{slot:1,name:'Marco',connected:true},null,{slot:3,name:'Luca <b>',connected:true}];
const race=()=>{const cars=[car(0,'Scatto GT',{done:true}),car(1,'Tuono V8'),car(2,'Aero R'),car(3,'Polvere X')];return {mode:'online',cars,player:cars[0]};};

test('the strip names the person at the wheel, then the car',()=>{
  const {S,strip,press}=page(),r=race();
  assert.equal(S.target(r,members).id,1);assert.match(strip().textContent,/Marco/);assert.match(strip().textContent,/Tuono V8/);
  assert.doesNotMatch(strip().textContent,/SPETTATORE/i,'the word took the place of the name');
  press('▶');assert.equal(S.target(r,members).id,2);assert.match(strip().textContent,/CPU/);assert.match(strip().textContent,/Aero R/);
  press('▶');assert.equal(S.target(r,members).id,3);assert.match(strip().textContent,/Luca <b>/,'names are text, never markup');
});
test('it follows a change of name or of the car shown, and disappears when there is nobody left',()=>{
  const {S,strip}=page(),r=race();S.target(r,members);
  r.cars[1].done=true;assert.equal(S.target(r,members).id,2);assert.match(strip().textContent,/Aero R/);
  r.cars[2].done=r.cars[3].done=true;assert.equal(S.target(r,members),null);assert.equal(strip().hidden,true);
});
test('both pages tell the strip who is in the room',()=>{
  for(const f of ['src/client/r22d/core/06-game-legacy/13b-palco-online.jsfrag','src/client/r22d/core/06-game-legacy/13-race-rendering.jsfrag'])
    assert.match(read(f),/TTRR33Spectator\?\.target\(\w+,onlineSession\?\.grid\?\?onlineSession\?\.members\)/,f);
});
