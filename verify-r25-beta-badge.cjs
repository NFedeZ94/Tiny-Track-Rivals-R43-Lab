'use strict';
const {test}=require('node:test'),A=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),os=require('node:os'),vm=require('node:vm');
const P=require('./cloud/server-foundation/progression.cjs'),Ranked=require('./race/ranked-runtime.cjs');
test('server issues one permanent beta-only commemorative badge independently of diagnostics; untrusted cosmetics cannot grant it',async()=>{
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'ttr-beta-badge-')),file=path.join(dir,'pilots.db');const previous=process.env.TTR_BETA_BADGES;let p;
 try{delete process.env.TTR_BETA_BADGES;p=P.open(file);const a=p.register('PilotOne',{avatar:1,betaTester:true});A.equal(a.profile.cosmetic.betaTester,undefined);A.equal(p.get(a.session).cosmetic.betaTester,undefined);A.equal(p.cosmetics(a.session,{avatar:2,betaTester:true}).cosmetic.betaTester,undefined);
 process.env.TTR_BETA_BADGES='1';const first=p.get(a.session);A.equal(first.cosmetic.betaTester,true);A.equal(p.get(a.session).cosmetic.betaTester,true);
 const b=p.register('PilotTwo',{avatar:4});A.equal(b.profile.cosmetic.betaTester,true);const ticket=p.bridge.ticket(b.session),admit=p.bridge.admit(ticket.ticket);A.equal(admit.cosmetic.betaTester,true);A.equal(Ranked.identity(admit).cosmetic.betaTester,true);
 A.deepEqual(first.rating,{race:1000,elimination:1000});A.equal(first.unlockedCars.length,a.profile.unlockedCars.length);A.deepEqual(first.rewards,a.profile.rewards);
 delete process.env.TTR_BETA_BADGES;const c=p.register('PilotThree',{avatar:0,betaTester:true});A.equal(c.profile.cosmetic.betaTester,undefined);A.equal(p.get(b.session).cosmetic.betaTester,true);A.equal(p.cosmetics(b.session,{avatar:8}).cosmetic.betaTester,true);await p.close();p=P.open(file);A.equal(p.get(a.session).cosmetic.betaTester,true);A.equal(p.get(c.session).cosmetic.betaTester,undefined);
 }finally{if(p)await p.close();if(previous===undefined)delete process.env.TTR_BETA_BADGES;else process.env.TTR_BETA_BADGES=previous;fs.rmSync(dir,{recursive:true,force:true});}
});
test('trusted driver flag is displayed only for human beta account, never CPU or spoofed demo profile',()=>{
 const code=fs.readFileSync('site/js/r45-driver-identity.js','utf8'),ctx=vm.createContext({});vm.runInContext(code,ctx);
 const r={mode:'online',player:{id:0}},D=ctx.TTRR45Drivers;
 A.equal(D.identity({id:1},r,[null,{name:'Pilot',cosmetic:{betaTester:true},connected:true}]).betaTester,true);
 A.equal(D.identity({id:1},r,[null,{name:'Pilot',cosmetic:{betaTester:true},connected:false}]).betaTester,undefined);
 A.equal(D.cpu(1).betaTester,undefined);A.equal(D.identity({id:1},r,[]).betaTester,undefined);
});
