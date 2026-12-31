'use strict';
// Regression for ambiguous old online telemetry: the measured pre-projection overlap is not necessarily visible.
// Exercise the actual onlineGuestStep, reset and onlineReport functions from both user-facing pages with the real projection,
// then the minimized opt-in upload and protected local SQLite store. No change to pose or authority.
const {test}=require('node:test'),A=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path'),os=require('node:os');
const K=require('./site/js/01-core.js'),S=require('./site/js/18-diagnostics-upload.js');
const {open}=require('./cloud/server-foundation/diagnostics.cjs');
const read=f=>fs.readFileSync(f,'utf8');
const cut=(source,a,b)=>{const i=source.indexOf(a),j=source.indexOf(b,i);A.ok(i>=0&&j>i,a);return source.slice(i,j);};
function fixture(base){
  const c=vm.createContext({window:{},performance:{now:()=>1000},document:{hidden:false},innerHeight:428,innerWidth:926,
    onlineResumeUntil:0,onlineRttMs:70,onlineSession:null,onlineLastServerRelease:null,
    onlineHold(){},onlineRenderEnvironment(){},onlineLabRecoverPresentation(){return false;},onlinePilotSlots(){return [];},onlineGapSummary(){return {};},onlineGuestSendInput(){},onlineRetryItem(){},syncAudio(){},SND:{status(){return null;}}});
  for(const f of ['07a-race-grid-logic','21-online-netcode'])vm.runInContext(read(base+'js/'+f+'.js'),c);
  c.Net=c.window.TTROnlineNet;
  const legacy=read(base+'js/06-game-legacy.js');
  vm.runInContext(cut(legacy,'function onlineResetSmooth(){','\n')+'\n'+cut(legacy,'function onlineReport(){','\nfunction onlinePreserveReport')+'\n'+cut(legacy,'function onlineGuestStep(dt){','\nfunction onlineAuthoritativeState'),c);
  return c;
}
function cars(n){return Array.from({length:n},(_,i)=>{const id='scatto',x=Math.floor(i/2)*45,y=i%2*34,a=0;return {profile:{id,mass:1},...K.FIS05_FOOTPRINTS[id],x,y,a,netState:{x,y,a,s:170,height:0,j:0},netRender:{x:0,y:0,a,speed:170,jump:0,height:0,onBridge:false}};});}
for(const base of ['site/','site/lab-r22d/'])test(base+' actual step preserves legacy raw counters and reports only post-projection residuals separately',()=>{
  const c=fixture(base),dt=1/60;
  const run=n=>{const peers=cars(n),ref=structuredClone(peers),expected=c.Net.smoothVisualSeparation(ref,dt);c.race={mode:'online',countdown:1,cars:peers,player:peers[0]};const auth=JSON.stringify(peers.map(x=>[x.x,x.y,x.a,x.netState]));c.onlineGuestStep(dt);A.equal(JSON.stringify(peers.map(x=>[x.x,x.y,x.a,x.netState])),auth);A.deepEqual(peers.map(x=>x.netRender),ref.map(x=>x.netRender));return expected;};
  c.onlineResetSmooth();let expected=run(2),r=c.onlineReport();A.ok(expected.count>0&&expected.max>0);A.equal(expected.remaining,0);A.equal(r.visualOverlapFrames,1);A.equal(r.maxVisualOverlap,expected.max);A.equal(r.visualResidualFrames,0);A.equal(r.maxVisualResidual,0);
  expected=run(8);r=c.onlineReport();A.ok(expected.remaining>0&&expected.residual>0);A.equal(r.visualOverlapFrames,2);A.equal(r.visualResidualFrames,1);A.equal(r.maxVisualResidual,expected.residual);A.ok(r.maxVisualOverlap>=r.maxVisualResidual);
  c.onlineResetSmooth();r=c.onlineReport();A.equal(r.visualResidualFrames,0);A.equal(r.maxVisualResidual,0);A.equal(r.visualOverlapFrames,0);
});
test('new residual pair is allowlisted, unmeasured remains null, old schema stays valid and partial/untrusted keys fail',()=>{
  const sample={htmlBuild:'R45-RC35-POST-COLLAUDO-R46-LABORATORIO-QA',trackId:'lab-finale',raceMode:'online',wholeRace:{frames:3000},playerId:0,network:{visualOverlapFrames:100,maxVisualOverlap:20,visualResidualFrames:2,maxVisualResidual:4.2,secret:'SECRET'}},id='01234567-89ab-cdef-0123-456789abcdef';
  const fresh=S.minimize(sample,id),legacy=structuredClone(fresh),unknown=S.minimize({...sample,network:{visualOverlapFrames:11}},id);
  A.ok(S.valid(fresh));A.equal(fresh.network.visualOverlapFrames,100);A.equal(fresh.network.visualResidualFrames,2);A.equal(fresh.network.maxVisualResidual,4.2);A.equal(unknown.network.visualResidualFrames,null);A.equal(unknown.network.maxVisualResidual,null);A.ok(S.valid(unknown));A.ok(!JSON.stringify(fresh).includes('SECRET'));
  delete legacy.network.visualResidualFrames;delete legacy.network.maxVisualResidual;A.ok(S.valid(legacy));
  A.equal(S.valid({...legacy,network:{...legacy.network,visualResidualFrames:1}}),false);A.equal(S.valid({...fresh,network:{...fresh.network,maxVisualResidual:-1}}),false);A.equal(S.valid({...fresh,network:{...fresh.network,secret:1}}),false);
  const dir=fs.mkdtempSync(path.join(os.tmpdir(),'ttr-residual-'));let store;
  try{store=open({dbPath:path.join(dir,'pilots.db')});A.ok(store.ingest(legacy));fresh.id='01234567-89ab-cdef-0123-456789abcded';A.ok(store.ingest(fresh));A.equal(store.exportPage(0,25).count,2);const reports=store.exportPage(0,25).reports.map(x=>x.report.network);A.ok(reports.some(x=>x.maxVisualResidual===4.2));A.ok(reports.some(x=>!Object.hasOwn(x,'maxVisualResidual')));}finally{store?.close();fs.rmSync(dir,{recursive:true,force:true});}
});
