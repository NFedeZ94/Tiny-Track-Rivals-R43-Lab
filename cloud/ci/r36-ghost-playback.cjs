'use strict';
// Executed only after full client reconstruction. Uses the actual shipped trial module.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=process.argv[2];if(!root)throw Error('Missing complete client directory');
const ctx=vm.createContext({window:{}});vm.runInContext(fs.readFileSync(path.join(root,'js/10d-trial-session.js'),'utf8'),ctx,{timeout:1000});const S=ctx.window.TTRTrialSession;
const G=require('../r36/js/54-r36-ghost.js');const filter={track:'colazione-turbo',car:'scatto',version:G.VERSION};const ghost={version:1,trackId:filter.track,carId:filter.car,total:.15,frames:[{t:0,x:0,y:0,a:0,jump:0},{t:.05,x:10,y:0,a:.1,jump:.1,onBridge:true},{t:.1,x:20,y:10,a:.2,jump:0},{t:.15,x:1000,y:1000,a:.3,jump:0,cut:true}]};
const decoded=G.decode(G.encode(ghost,filter,150),filter,150);assert(S.validateGhost(decoded,filter.track,filter.car));const play=S.playback(decoded,filter.track,filter.car);assert.equal(play(.025).x,5);assert.equal(play(.05).onBridge,true);assert.equal(play(.125),null);assert.equal(play(.15).x,1000);assert.equal(play(.16),null);assert.equal(S.validateGhost(decoded,filter.track,'neon'),false);console.log('PASS actual assembled trial ghost playback, cut handling and bridge flags');
