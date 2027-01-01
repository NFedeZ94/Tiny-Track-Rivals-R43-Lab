const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),crypto=require('node:crypto'),assert=require('node:assert/strict');
const root=__dirname, manifest=JSON.parse(fs.readFileSync(path.join(root,'catalogue/garage-r42-rigid.json')));
// R42 evidence stays frozen; use the independently audited R47 current-art record only for Lampo.
const revision=JSON.parse(fs.readFileSync(path.join(root,'catalogue/revisions-r47-s7.json')));assert.equal(revision.id,'lampo');manifest.cars=manifest.cars.map(x=>x.id==='lampo'?revision.garage:x);
const revisionS8=JSON.parse(fs.readFileSync(path.join(root,'catalogue/revisions-r47-s8.json')));assert.deepEqual(revisionS8.models.map(x=>x.id).sort(),['martello','tempesta']);manifest.cars=manifest.cars.map(x=>revisionS8.models.find(v=>v.id===x.id)?.garage||x);
const revisionS9=JSON.parse(fs.readFileSync(path.join(root,'catalogue/revisions-r49-s9.json')));assert.deepEqual(revisionS9.models.map(x=>x.id).sort(),['apex','neon']);manifest.cars=manifest.cars.map(x=>revisionS9.models.find(v=>v.id===x.id)?.garage||x);
const revisionS10=JSON.parse(fs.readFileSync(path.join(root,'catalogue/revisions-r52-s10.json')));manifest.cars=manifest.cars.map(x=>revisionS10.models.find(v=>v.id===x.id)?.garage||x);
const hash=f=>crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex');
for(const client of ['site','site/lab-r22d']){
 const js=n=>fs.readFileSync(path.join(root,client,'js',n+'.js'),'utf8'),sandbox={window:{}};
 vm.createContext(sandbox);vm.runInContext(js('25-r15m14-sizing'),sandbox);vm.runInContext(js('24-showroom-r15i'),sandbox);
 for(const id of manifest.rigidIds){let draws=0;for(let frame=0;frame<192;frame++)sandbox.window.TTRSizing.showroom({},id,frame,192,50,50,()=>draws++);assert.equal(draws,192,id)}
 for(const id of ['titan','martello','metrocab']){const m=sandbox.window.TTRSizing.matrix(id,.6,.56);assert.ok(Math.abs(m[1])>.001,id+' race transform must stay')}
 for(const r of manifest.cars){assert.equal(sandbox.window.TTRSizing.bakedShowroom(r.id),true);assert.equal(sandbox.window.TTRShowroomI.data[r.id].length,r.length);assert.equal(r.boxes.length,192);for(const b of r.boxes)assert.ok(Math.min(b[0],b[1],192-b[2],144-b[3])>=1,r.id+' clipped frame');assert.equal(hash(path.join(root,'site/assets/palco3d/auto',r.id+'.bin')),r.shaNative);for(const [f,h]of Object.entries(r.assets))assert.equal(hash(path.join(root,'site',f)),h,f)}
 const vis=js('06f-game-vehicle-visuals'),res=js('06b-game-results-visuals');
 assert.match(vis,/floor\+\.273\*u-h/);assert.match(vis,/floor-ttrStudioLift/);assert.match(vis,/hop:0\)-ttrStudioLift/);
 assert.match(res,/campanella'\|\|id==='cava'\)\?\.78:/);
}
console.log('PASS: 2 clients × 22 rigid turntables × 192 frames; 12 native meshes, HD frames inside bounds, asset digests, unchanged race transform, ring lift, result safe margin.');
