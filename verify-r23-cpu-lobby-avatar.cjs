'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),test=require('node:test');
const node=tag=>({tag,style:{},children:[],append(...args){this.children.push(...args);}});
for(const prefix of ['site/','site/lab-r22d/'])test(prefix+' CPU lobby uses result avatar backgrounds and real-player frame, never acquires local cosmetics',()=>{
 const src=fs.readFileSync(prefix+'js/06-game-legacy.js','utf8');
 const start=src.indexOf(' if(!r.public&&!r.ranked&&!r.event&&window.TTRR45Drivers){for(let slot=0;slot<r.capacity;slot++){');
 const end=src.indexOf('\n',start);
 assert(start>=0&&end>start,'actual onlineRefreshRoom CPU renderer');
 const block=src.slice(start,end);
 const ctx=vm.createContext({document:{createElement:node}});
 ctx.window=ctx;
 vm.runInContext(fs.readFileSync(prefix+'js/37-r29-core.js','utf8'),ctx);
 vm.runInContext(fs.readFileSync(prefix+'js/r45-driver-identity.js','utf8'),ctx);
 ctx.window.TTRR29={portrait(){throw Error('CPU must not inherit local cosmetics');}};
 ctx.body=node('body');
 ctx.r={public:false,ranked:false,event:null,capacity:8,members:[{},{}]};
 vm.runInContext(block,ctx);
 assert.equal(ctx.body.children.length,6);
 for(let i=0;i<6;i++){
  const [avatar,label]=ctx.body.children[i].children,d=ctx.TTRR45Drivers.cpu(i+2);
  assert.equal(avatar.className,'r29-portrait r29-lobby-avatar');
  assert.equal(avatar.style.backgroundColor,ctx.TTRR45Drivers.backgroundColor(d.background));
  assert.equal(avatar.children[0].src,ctx.TTRR29Core.avatarPath(d.avatar));
  assert.equal(label.textContent,`${i+3}. ${d.name} · CPU`);
 }
 for(const config of [{public:true},{ranked:true},{event:{}}]){
  ctx.body=node('body');ctx.r={...ctx.r,public:false,ranked:false,event:null,...config};
  vm.runInContext(block,ctx);assert.equal(ctx.body.children.length,0);
 }
});
