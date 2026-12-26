'use strict';
// Isolated test factory; no service registration or production capability.
const assert=require('node:assert/strict'),test=require('node:test'),E=require('./race/r45-bagno-r11-online-lab.cjs'),B=require('./race/snapshot-binary'),W=require('./race/snapshot-wire'),F=require('./race/snapshot-binary-fast.cjs');
const config={track:'bagno-sprint',r11BathLab:true,capacity:8,members:[{slot:0,car:0},{slot:1,car:1}],gridSlots:[0,1,2,3,4,5,6,7]};
test('isolated R11 online Bagno: exact 8-car authority, barrier, deterministic quick foam probe, real cotton contact and existing binary formats',()=>{
 const make=E.makeFactory();assert.throws(()=>make({...config,r11BathLab:false}),/lab only/);const m=make(config),before=m.state();assert.equal(before.cars.length,8);assert.equal(before.r3.bathR11.state,'closed');m.step(60);assert.equal(m.state().countdown,3);assert.equal(m.state().r3.i,2.8);m.loaded();m.step(360);assert(m.state().time>0);
 // Set lap state for targeted gate event rather than falsely reporting a completed race.
 m.labProbe('foam');m.step(1);const opening=m.state();assert.equal(opening.r3.bathR11.state,'opening');m.step(143);assert.equal(m.state().r3.bathR11.state,'opening');m.step(1);const open=m.state();assert.equal(open.r3.bathR11.state,'open');assert.equal(open.r3.a,1);assert(Math.abs(open.r3.bathR11.openedAt-open.r3.bathR11.openingAt-2.4)<1e-8);
 const hit=m.labProbe('cotton');assert.equal(hit.ok,true);assert.equal(hit.jumps,1);assert.equal(hit.jump,.22);assert.deepEqual(JSON.parse(JSON.stringify(hit.failures)),[]);const after=m.state();assert.equal(after.cars[0].j,.22);assert.equal(after.cars[0].cottonJumps,1);
 for(const v of [1,2]){const packet={type:'snapshot',state:after};const bytes=B.encode(packet,v);assert.deepEqual(B.decode(bytes),packet);assert.deepEqual(B.decode(F.encode(packet,v)),packet);console.log('full binary v'+v,bytes.length,'bytes');}
 const delta=W.build(opening,open);assert.deepEqual(W.apply(opening,B.decode(B.encode(delta,2))),open);console.log('foam delta',B.encode(delta,2).length,'bytes');
});
