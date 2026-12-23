'use strict';
// The same digits on every phone and on the server: Safari, Chrome and Node round the last digit of sine and friends differently.
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.join(__dirname,'..'),source=fs.readFileSync(path.join(root,'src/client/main/core/steady-math.js'),'utf8');
const names=['sin','cos','tan','atan','atan2','asin','acos','exp','log','pow','hypot'];
// A browser whose own functions are always one digit off, like another JavaScript engine.
function engine(wrong=false){
  const box=vm.createContext({});
  if(wrong)vm.runInContext(`for(const k of ${JSON.stringify(names)}){const own=Math[k];Math[k]=(...a)=>{const v=own(...a);
    return Number.isFinite(v)&&v&&a.every(x=>x)?v*(1+2**-52):v;};}`,box);
  vm.runInContext(source,box,{filename:'steady-math.js'});return vm.runInContext('({Math,steady:TTRSteadyMath})',box);
}
function numbers(count){let s=20261223;return Array.from({length:count},()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296;});}
const inputs={sin:(a)=>[(a-.5)*400],cos:(a)=>[(a-.5)*400],tan:(a)=>[(a-.5)*3],atan:(a)=>[(a-.5)*40],atan2:(a,b)=>[(a-.5)*4000,(b-.5)*4000],
  asin:(a)=>[a*2-1],acos:(a)=>[a*2-1],exp:(a)=>[(a-.5)*60],log:(a)=>[a*1000+1e-9],pow:(a,b)=>[a*3+1e-9,b*3],hypot:(a,b)=>[(a-.5)*4000,(b-.5)*4000]};

test('every function agrees with the usual result to the last few digits',()=>{
  const box=engine(),n=numbers(40000);
  for(const k of names)for(let i=0;i<n.length;i+=2){
    const a=inputs[k](n[i],n[i+1]),got=box.Math[k](...a),want=Math[k](...a);
    assert.ok(Math.abs(got-want)<=Math.max(Math.abs(want)*1e-14,1e-15),`${k}(${a}) = ${got}, expected about ${want}`);}
});
test('the browser\'s own rounding never shows through',()=>{
  const good=engine(),odd=engine(true),n=numbers(20000);
  for(const k of names)for(let i=0;i<n.length;i+=2){const a=inputs[k](n[i],n[i+1]);
    assert.ok(Object.is(good.Math[k](...a),odd.Math[k](...a)),`${k}(${a})`);}
});
test('zeros, infinities and round values are exact',()=>{
  const {Math:M}=engine();
  for(const [k,a,want] of [['sin',[0],0],['sin',[-0],-0],['cos',[0],1],['cos',[Math.PI],-1],['sin',[Math.PI/2],1],['atan2',[0,-1],Math.PI],
    ['atan2',[-0,-1],-Math.PI],['atan2',[1,0],Math.PI/2],['atan2',[0,0],0],['atan',[Infinity],Math.PI/2],['exp',[0],1],['exp',[-Infinity],0],
    ['exp',[Infinity],Infinity],['log',[1],0],['log',[0],-Infinity],['pow',[2,10],1024],['pow',[3,2],9],['pow',[9,.5],3],['pow',[0,.75],0],
    ['pow',[5,0],1],['pow',[2,-2],.25],['acos',[1],0],['hypot',[3,4],5],['hypot',[-3],3],['hypot',[],0],['hypot',[1,2,2],3]])
    assert.ok(Object.is(M[k](...a),want),`${k}(${a}) = ${M[k](...a)}`);
  for(const [k,a] of [['sin',[Infinity]],['cos',[NaN]],['log',[-1]],['exp',[NaN]],['atan',[NaN]]])assert.ok(Number.isNaN(M[k](...a)),k);
});
test('the page loads it before anything else can compute a track',()=>{
  const html=fs.readFileSync(path.join(root,'src/client/main/public/index.html'),'utf8');
  const at=html.indexOf('js/steady-math.js?v='),camera=html.indexOf('window.TTRCameraLab='),first=html.indexOf('<script src="js/');
  assert.ok(at>0&&at<camera,'before the camera angle');assert.equal(html.indexOf('js/steady-math.js'),first+'<script src="'.length);
});
test('sound keeps its own dice: a muted phone and a loud one race the same race',()=>{
  for(const f of ['05-audio.js','05b-race-audio.js']){const code=fs.readFileSync(path.join(root,'src/shared/audio/main+r22d',f),'utf8');
    assert.ok(!code.includes('Math.random()'),f);}
  const box=engine();let asked=0;box.Math.random=()=>{asked++;return 0;};
  const value=box.steady.random();assert.ok(value>=0&&value<1);assert.equal(asked,0);
});
