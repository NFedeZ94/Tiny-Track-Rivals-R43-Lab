'use strict';
// Two cars of the same model on the grid must be told apart in the race, not only in the results (owner, 25/12/2026).
const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.resolve(__dirname,'..'),read=f=>fs.readFileSync(path.join(root,f),'utf8');
const w=vm.createContext({console});w.window=w;
for(const f of ['src/shared/core/engine+main+r22d/01-core.js','src/shared/tracks/engine+main+r22d/15-box-biliardo-track.js','src/shared/rendering/main+r22d/06b-game-results-visuals.js',
  ...['70a-cordoli-colazione','70-regole-3d'].map(n=>'src/client/main/tracks/'+n+'.js')])vm.runInContext(read(f),w,{filename:f});
const V=w.TTRResultVisuals,R=w.TTRRegole3D,profiles=w.TTRCore.profiles,plain=x=>JSON.parse(JSON.stringify(x));
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),apart=(a,b)=>Math.hypot(...rgb(a).map((v,i)=>v-rgb(b)[i]));

test('one function paints the car of the results and the one of the race: the body changes, glass, tyres and white stripes do not',()=>{
  const px=new Uint8ClampedArray([226,48,40,255, 250,250,250,255, 24,26,30,255, 226,48,40,0]),was=Array.from(px);
  assert.equal(V.tintPixels(px,'#e23028','#2263ed','scatto'),true);
  assert.ok(px[2]>px[0]&&px[2]>120,`the red body turns blue: ${px.slice(0,3)}`);
  assert.deepEqual(Array.from(px.slice(4)),was.slice(4),'white, black and see-through stay');
  assert.equal(V.tintPixels(new Uint8ClampedArray(was),'#e23028','#e23028','scatto'),false);assert.equal(V.tintPixels(new Uint8ClampedArray(was),'#e23028',null,'scatto'),false);
});
test('a grey, black or white car gets the paint on its body too, not on its windows',()=>{
  // body, darker shade of it, window, tyre: read from the models of the race
  const cars={tuono:[[40,48,64],[34,40,54],[40,72,104],[14,17,22]],roccia:[[88,96,112],[70,78,92],[32,56,80],[20,24,30]],interceptor:[[32,40,56],[36,44,60],[36,68,98],[16,20,26]],
    volt:[[244,247,250],[206,214,224],[40,64,90],[18,21,27]]};
  for(const [id,[body,shade,window,tyre]] of Object.entries(cars)){
    for(const [accent,strong] of [['#eb3d93',0],['#2263ed',2],['#31c649',1]]){const px=new Uint8ClampedArray([body,shade,window,tyre].flatMap(c=>[...c,255]));
      assert.equal(V.tintPixels(px,profiles.find(p=>p.id===id).color,accent,id),true);const at=i=>Array.from(px.slice(i*4,i*4+3));
      for(const i of [0,1]){const c=at(i);assert.equal(c.indexOf(Math.max(...c)),strong,`${id} ${accent}: ${c}`);assert.ok(Math.max(...c)-Math.min(...c)>90,`${id} is still grey: ${c}`);}
      assert.deepEqual(at(2),window,id+' window');assert.deepEqual(at(3),tyre,id+' tyre');}}
});
test('eight cars of the same model have eight paints; the ones the game has chosen stay',()=>{
  const profile=profiles.find(p=>p.id==='scatto'),cars=[null,'#9544eb','#3cb8ad','#dfad5a',null,'#9544eb','#3cb8ad','#dfad5a'].map((variantAccent,id)=>({id,profile,variantAccent}));
  R.tinte({cars});const paint=cars.map(c=>c.variantAccent||c.profile.color);
  assert.deepEqual(plain(cars.slice(0,4).map(c=>c.variantAccent)),[null,'#9544eb','#3cb8ad','#dfad5a']);
  for(let i=0;i<8;i++)for(let j=0;j<i;j++)assert.ok(apart(paint[i],paint[j])>55,`${i} and ${j}: ${paint[i]} ${paint[j]}`);
});
test('different models keep their own paint',()=>{
  const cars=profiles.slice(0,8).map((profile,id)=>({id,profile,variantAccent:null}));R.tinte({cars});assert.ok(cars.every(c=>c.variantAccent===null));
});
test('both pages do it when a 3D race is set up, after the game has given its own',()=>{
  for(const c of ['main','r22d'])assert.match(read(`src/client/${c}/core/06-game-legacy/08-race-initialization-recovery-ai.jsfrag`),
    /assignDuplicateAccents\(\);if\(race\.regole3d\)window\.TTRRegole3D\.tinte\(race\);/,c);
});
