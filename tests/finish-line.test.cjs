'use strict';
// RC3: a lap was lost when a contact push carried a car over the finish plane between two progress checks, and a fast
// CPU car that ran wide out of the last bend crossed the line off the road at every lap and never finished.
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.join(__dirname,'..');
function shipped(client,name){
  const file=path.join(root,`src/client/${client}/core/06-game-legacy/09-driver-input-and-race-adapters.jsfrag`);
  const text=fs.readFileSync(file,'utf8'),start=text.indexOf(`function ${name}(`);assert.ok(start>=0,client);
  for(let end=text.indexOf('}',start);end>0;end=text.indexOf('}',end+1)){const source=text.slice(start,end+1);
    try{new vm.Script('('+source+')');return source;}catch{/* keep looking for the closing brace */}}
  throw Error('function not closed: '+client);
}
function load(client,race){
  const no=()=>false,seen=[],context=vm.createContext({race,perfEnabled:false,Math,
    isBreakfast:no,isBath:no,isGarage:no,isGarden:no,isMarket:no,isSofa:no,isSeason:no,
    ttrRaceProgress:{updateCarProgress:(c,dt,x,y)=>seen.push([x,y])}});
  context.window={TTRRaceFlow:{captureCareerLap(){}}};
  return {seen,update:vm.runInContext('('+shipped(client,'updateCommittedProgress')+')',context)};
}
for(const client of ['main','r22d']){
  test(`${client}: a push over the line is tested from the last evaluated position`,()=>{
    const {seen,update}=load(client,{mode:'race'}),c={x:-2,y:0,lapsCompleted:0};
    update(c,1/60,-5,0);c.x=1;c.y=.5;
    const x=c.x,y=c.y;c.x=4;update(c,1/60,x,y);assert.deepEqual(seen,[[-5,0],[-2,0]]);
  });
  test(`${client}: respawns, new rounds, long jumps and online races are left alone`,()=>{
    const race={mode:'race'},{seen,update}=load(client,race),c={x:-2,y:0,lapsCompleted:0,shortcutRespawns:0};
    update(c,1/60,-5,0);c.shortcutRespawns=1;c.x=9;update(c,1/60,6,0);assert.deepEqual(seen.at(-1),[6,0]);
    race.elim={round:2};c.x=14;update(c,1/60,11,0);assert.deepEqual(seen.at(-1),[11,0]);
    c.x=300;update(c,1/60,290,0);assert.deepEqual(seen.at(-1),[290,0]);
    race.mode='online';c.x=305;update(c,1/60,302,0);assert.deepEqual(seen.at(-1),[302,0]);
  });
  test(`${client}: a CPU car that would cross the line off the road lifts, everybody else is left alone`,()=>{
    const race={mode:'race',player:{id:0}},state={breakfast:false},context=vm.createContext({race,Math,LANE_HALF:107,
      isBreakfast:()=>state.breakfast,isBox:()=>false,trackPoint:()=>({x:0,y:0}),tangent:()=>0});
    const guard=vm.runInContext('('+shipped(client,'cpuFinishGuard')+')',context),full={steer:1,gas:true,brake:false};
    const wide={id:3,x:-220,y:-60,a:-.75,speed:320,p:.983,width:36};
    assert.equal(guard(wide,full).gas,false);assert.equal(guard({...wide,p:.4},full),full);
    assert.equal(guard({...wide,y:-20,a:-.1},full),full,'inside the lane');
    assert.equal(guard({...wide,a:.4},full),full,'already coming back');
    assert.equal(guard({...wide,x:30},full),full,'past the line');
    assert.equal(guard({...wide,y:-85,a:.05,skidVY:-120},full).gas,false,'nose already in, still sliding out');
    state.breakfast=true;assert.equal(guard(wide,full),full,'Colazione keeps its own tolerance');state.breakfast=false;
    race.player=wide;assert.equal(guard(wide,full),full,'never the player');race.player={id:0};
    race.mode='online';assert.equal(guard(wide,full),full,'never online');
  });
}
