'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict');
const crypto=require('node:crypto'),fs=require('node:fs'),path=require('node:path');
const {makeFactory}=require('./engine.cjs');
const Binary=require('./snapshot-binary-fast.cjs');
const GOLDEN=path.join(__dirname,'snapshot-golden.json');

function buildStates(){
  const sim=makeFactory()({track:'colazione-turbo',capacity:8,
    members:[0,1,2,3,4,5,6,7].map(i=>({slot:i,car:i*2,name:'P'+i}))});
  sim.loaded();
  const out=[];
  for(let i=0;i<60;i++){
    for(let s=0;s<8;s++)sim.input(s,{seq:i+1,steer:Math.sin((i+s)/9),gas:true,brake:false});
    sim.step(3);
    if(i%6===5)out.push(JSON.parse(JSON.stringify(sim.state())));
  }
  return out;
}
const sha=b=>crypto.createHash('sha256').update(b).digest('hex');
function digest(states){
  const r={};
  for(const v of [1,2]){
    const h=crypto.createHash('sha256');let bytes=0;
    for(const s of states){const b=Buffer.from(Binary.encode({type:'snapshot',state:s},v));h.update(b);bytes+=b.length;}
    r['formato'+v]={snapshots:states.length,bytes,sha256:h.digest('hex')};
  }
  r.stati=sha(Buffer.from(JSON.stringify(states)));
  return r;
}
test('golden: la simulazione di prova è deterministica',()=>{
  assert.equal(digest(buildStates()).stati,digest(buildStates()).stati);
});
test('golden: i byte degli snapshot non sono cambiati',()=>{
  const now=digest(buildStates());
  if(process.env.TTR_GOLDEN_UPDATE==='1'){fs.writeFileSync(GOLDEN,JSON.stringify(now,null,2)+'\n');return;}
  assert(fs.existsSync(GOLDEN),'manca snapshot-golden.json');
  assert.deepEqual(now,JSON.parse(fs.readFileSync(GOLDEN,'utf8')));
});
