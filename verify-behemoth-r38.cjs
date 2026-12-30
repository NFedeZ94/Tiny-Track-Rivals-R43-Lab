'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict'),test=require('node:test');
const root=__dirname;
for(const client of ['site','site/lab-r22d'])test(client+' Mini Behemoth eight real race sprites and identical tile geometry',async()=>{
 const source=fs.readFileSync(path.join(root,client,'js/23-vehicle-art-70.js'),'utf8'),result=fs.readFileSync(path.join(root,client,'js/06b-game-results-visuals.js'),'utf8');
 const urls=[];class FakeImage{constructor(){this.naturalWidth=1024;this.naturalHeight=512;}set src(v){this.url=v;urls.push(v);queueMicrotask(()=>this.onload?.());}decode(){return Promise.resolve()}}
 const c=vm.createContext({Image:FakeImage,setTimeout,clearTimeout,performance,console,TTRCameraLab:{factor:1},TTRSizing:{apply(){}},TTRR37Livery:{raceImage(){return null;}}});
 c.window=c;vm.runInContext(result,c);vm.runInContext(source,c);
 const ids=['behemoth',...Array.from({length:7},(_,i)=>'behemoth_color'+(i+1))];
 assert(await c.TTRArt70.prepareRace(ids));
 assert.equal(urls.length,8);for(const id of ids){assert(urls.includes('assets/vehicles-r15/'+id+'_70.webp?v=r38-flame-r4'));assert(c.TTRArt70.peek(id));}
 const calls=[];const canvas={save(){},restore(){},scale(){},rotate(){},drawImage(...a){calls.push(a);}};
 const shapes=[];
 for(const id of ids){const car={profile:{id:'behemoth'},variantSprite:id,a:.13,mini:false,physicsModern:true};assert(c.TTRArt70.raceBody(canvas,car,car.a));shapes.push(calls.at(-1).slice(1));}
 for(const s of shapes.slice(1))assert.deepEqual(s,shapes[0]);
 assert.deepEqual(ids.slice(1).map(id=>c.TTRArt70.paintColor(id)),['#e8452e','#2f8bdf','#f9b529','#f5eff0','#a930e5','#414856','#eb3d93']);
});
