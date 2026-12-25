'use strict';
// Exercise the shipped renderer functions, without requiring a GPU on CI.
// The Three attributes are stand-ins that count writes and normals requests;
// vertex arrays, event state and animation logic are the original renderer.
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const source=fs.readFileSync(require('node:path').join(__dirname,'site/assets/palco3d/palco3d.js'),'utf8');
const clip=(src,begin,end)=>{let a=src.indexOf(begin),b=src.indexOf(end,a+begin.length);assert(a>=0&&b>a);return src.slice(a,b)};
function harness(src=source){
 class Attribute{constructor(array){this.array=array;this.version=0}set needsUpdate(v){if(v)this.version++}}
 class Geometry{constructor(){this.attributes={};this.normalCalls=0}setIndex(i){this.index=i}setAttribute(k,a){this.attributes[k]=a}computeVertexNormals(){this.normalCalls++}}
 class Mesh{constructor(geometry,material){this.geometry=geometry;this.material=material}}
 let terrainCalls=0;
 const context=vm.createContext({
   Math,Float32Array,an:Math.PI*2,Be:Geometry,lt:Attribute,xe:Mesh,
   $n:(x,z)=>{terrainCalls++;return Math.sin(x*.55)*Math.cos(z*.44)},
   Ce:(x,l,h)=>Math.max(l,Math.min(h,x)),fe:(a,b,t)=>a+(b-a)*t,
   me:x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)},
   kc:()=>[],window:{TTREnvironmentEvents:{zone:r=>r.zone}}
 });
 vm.runInContext(clip(src,'var Cr=class',';var ay=')+';'+clip(src,'function iM(n,e,t,i)','function rM(')+clip(src,'function TM(n,e,t)',';var Xg=')+';globalThis.testFns={Cr,Hg,iM};',context);
 const {Cr,Hg,iM}=context.testFns;
 const material={};
 const mesh=()=>({visible:false,position:{set(){}},rotation:{set(){}},scale:{setScalar(){}}});
 const p=(n,cache)=>new Cr({add(){}},{...material},{quota:context.$n,giri:n,quotaFissa:cache});
 let state={};const race={deskProps:[],time:0},ink={kind:'ink',p:.21,x:900,y:450,a:.5,rx:90,ry:49};
 Hg.nuova(state,race,()=>.5);
 const cache=src.includes('quotaFissa:!0');
 const visuals={mosse:{penna:mesh(),gocce:[mesh(),mesh(),mesh()],orlo:p(3,cache),macchia:p(6,cache),avviso:p(1,false)}};
 let burstLog=[];
 const draw=(at,age,level=1,def=ink)=>{
  race.time=at+age;
  race.environmentEvents={active:def&&{def,at},elapsed:at+age,zone:{level}};
  Hg.quadro(state,race,0);
  iM(visuals,state,age,{schizzi(...args){burstLog.push({at,age,args})}});
 };
 return {draw,ink,state,visuals,burstLog,p,Hg,race,terrainCalls:()=>terrainCalls};
}
test('Desk ink emits exactly three 8-particle bursts regardless of 30/60/120fps, preserving original cue window',()=>{
 for(const fps of [30,60,120]){
   const h=harness();
   for(let f=0;f<=fps*4;f++)h.draw(10,f/fps);
   assert.equal(h.burstLog.length,3);assert.equal(h.state.viste,3);assert.equal(h.state.inkBursts,3);
   h.burstLog.forEach(({age,args},i)=>{assert(age>[1.35,1.7,2.1][i]+.22&&age<[1.35,1.7,2.1][i]+.22+1/fps+.00001);assert.equal(args[3],8)});
   // Optional old-source A/B (no dependency on Git history at test time).
   if(process.env.TTR_RENDER_BASELINE){
      const old=harness(fs.readFileSync(process.env.TTR_RENDER_BASELINE,'utf8'));
      for(let f=0;f<=fps*4;f++)old.draw(10,f/fps);
      console.log('RC20 vs RC21 events @'+fps+'fps:',old.burstLog.length,h.burstLog.length,'bursts; particles',old.burstLog.length*8,h.burstLog.length*8);
      assert(old.burstLog.length>h.burstLog.length);
   }
 }
});
test('Duplicate snapshots, temporary absent view and earlier event age do not restart emitted droplets; subsequent event and new race reset',()=>{
 const h=harness();
 h.draw(10,1.58);h.draw(10,1.58);h.draw(10,1.6);assert.equal(h.burstLog.length,1);
 h.draw(10,1.6,0,null);h.draw(10,1.59);assert.equal(h.burstLog.length,1);
 h.draw(10,1.93);h.draw(10,2.33);h.draw(10,1.9);assert.equal(h.burstLog.length,3);
 h.draw(20,1.6);h.draw(20,1.95);h.draw(20,2.35);assert.equal(h.burstLog.length,6);
 h.Hg.nuova(h.state,h.race,()=>.5);
 h.draw(20,1.6);assert.equal(h.burstLog.length,7);assert.equal(h.state.inkBursts,1);
 const resumed=harness();
 resumed.draw(10,4);resumed.draw(10,4.1);assert.equal(resumed.burstLog.length,0);assert.equal(resumed.state.viste,3);
});
test('Static Desk ink/rim geometry does zero redundant rebuilds at plateau with exact same vertices for changed shapes, opacity and visibility',()=>{
 const h=harness(),cached=h.p(6,true),ordinary=h.p(6,false);
 const ink={x:22,z:13,a:.5,i:4};
 const check=(patch=ink,t=2,i=1,r=1)=>{cached.stendi(patch,t,i,r);ordinary.stendi(patch,t,i,r);assert.deepEqual(cached.m.geometry.attributes.position.array,ordinary.m.geometry.attributes.position.array);assert.equal(cached.m.visible,ordinary.m.visible)};
 check();
 for(let i=0;i<1000;i++)check();
 assert.equal(cached.m.geometry.normalCalls,1);assert.equal(ordinary.m.geometry.normalCalls,1001);
 assert.equal(cached.m.geometry.attributes.position.version,1);assert.equal(ordinary.m.geometry.attributes.position.version,1001);
 check({...ink,x:24});check({...ink,z:15});check({...ink,a:1});check({...ink,i:7});check(ink,3);check(ink,3,2);check(ink,3,2,.8);
 assert.equal(cached.m.geometry.normalCalls,8);
 cached.via();ordinary.via();check(ink,3,2,.8);assert.equal(cached.m.geometry.normalCalls,8);
 assert.equal(cached.m.visible,true);
 cached.stendi(ink,0,1);assert.equal(cached.m.visible,false);
 check(ink,3,2,.8);assert.equal(cached.m.visible,true);assert.equal(cached.m.geometry.normalCalls,8);
});
test('Ink plateau render path (source Hg + iM + Cr) reduces terrain calls and geometry writes while preserving visible arrays',()=>{
 const h=harness();
 for(let f=0;f<60;f++)h.draw(10,3+f/60,1);
 const read=()=>[h.visuals.mosse.macchia.m.geometry.normalCalls,h.visuals.mosse.orlo.m.geometry.normalCalls];
 assert.deepEqual(read(),[1,1]);
 if(process.env.TTR_RENDER_BASELINE){
   const old=harness(fs.readFileSync(process.env.TTR_RENDER_BASELINE,'utf8'));
   for(let f=0;f<60;f++)old.draw(10,3+f/60,1);
   console.log('RC20 vs RC21 plateau terrain calls:',old.terrainCalls(),h.terrainCalls(),'geometry rebuilds',old.visuals.mosse.macchia.m.geometry.normalCalls+old.visuals.mosse.orlo.m.geometry.normalCalls,read().reduce((a,b)=>a+b));
   for(const part of ['macchia','orlo'])assert.deepEqual(old.visuals.mosse[part].m.geometry.attributes.position.array,h.visuals.mosse[part].m.geometry.attributes.position.array);
 }
});
test('Frame spike diagnostic retains at most 24 samples and attributes interval to preceding draw without altering fallback',()=>{
 const state={cars:[{}],io:0,rumori:[],inchiostro:{eta:1.55},palla:null};
 let clock=100,renderError=false;
 const race={countdown:0,finished:false,paused:false,time:2};
 const context=vm.createContext({
  Math,performance:{now:()=>clock},Yg:()=>true,zs:race,Kc:0,Is:false,IM:()=>{throw Error('already initialized')},pn:{},Zg:()=>{renderError=true},
  No:{quadro(){clock+=2;return state}},
  Ut:{disegna(){clock+=3},conto(){return {chiamate:3,triangoli:4}}},
  window:{},document:{hidden:false},Uo:[],LM:()=>{},console:{error(){}}
 });
 vm.runInContext('let '+clip(source,'Wg=()=>','\nxt=Wg()').replace(/,$/,'')+';let xt=Wg();'+clip(source,'function DM(n,e,t)','function Zg()')+'globalThis.get=()=>xt;globalThis.draw=DM;',context);
 assert(context.draw(race,c=>c,1));
 state.inchiostro=null;state.palla={eta:2.33};
 for(let i=0;i<30;i++){clock=150+i*50;race.time=3+i*.05;assert(context.draw(race,c=>c,1));}
 const x=context.get();assert.equal(x.picchi.length,24);
 assert.equal(x.picchi[0].event,'ink');assert.equal(x.picchi[0].age,1.55);
 assert.equal(x.picchi[1].event,'paper');assert.equal(x.picchi[1].age,2.33);
 assert.equal(x.picchi[0].prevStateMs,2);assert.equal(x.picchi[0].prevSubmitMs,3);
 assert.equal(x.quadri,30);assert.equal(x.stateMs,60);assert.equal(x.disegnoMs,150);
 context.Ut.disegna=()=>{throw Error('renderer injected fault')};clock+=50;
 assert.equal(context.draw(race,c=>c,1),false);assert(renderError);assert.match(context.pn.errore,/renderer injected fault/);
});
