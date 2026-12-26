'use strict';
const assert=require('node:assert/strict'),test=require('node:test'),fs=require('node:fs'),vm=require('node:vm');
for(const file of ['site/js/06f-game-vehicle-visuals.js','site/lab-r22d/js/06f-game-vehicle-visuals.js'])test(file+' protective bubble follows atlas lift and shield lifetime, one cached drawing',()=>{
 const s=fs.readFileSync(file,'utf8'),start=s.indexOf('let shieldBubbleStamp=null;'),end=s.indexOf('\nwindow.TTRVehicleVisuals=',start);assert.ok(start>0&&end>start);
 let allocations=0,images=[],steps=[];const gradient={addColorStop(){}};
 const stub={createRadialGradient(){return gradient},beginPath(){},arc(){},fill(){},stroke(){},save(){},clip(){},fillRect(){},restore(){}};
 const ctx={globalAlpha:.7,save(){steps.push(['save']);},restore(){steps.push(['restore']);this.globalAlpha=.7;},translate(x,y){steps.push(['translate',x,y])},getTransform(){return {a:2,b:0,c:0,d:1.6,e:200,f:110}},setTransform(...m){steps.push(['transform',...m])},drawImage(stamp,...xy){images.push({stamp,xy,alpha:this.globalAlpha})}};
 const p=vm.createContext({window:{TTRCameraLab:{factor:.8},TTRAssets:{drawVehicle:()=>true},TTRVehicleArt:{draw(){}}},document:{createElement(){allocations++;return {getContext:()=>stub}}}});vm.runInContext(s.slice(start,end)+';this.sprite=carSprite',p);
 const a={x:100,y:120,length:50,width:30,shield:4,jump:.36,jumpTotal:.72,gardenDeckLift:8,gardenFloorLift:2};const prev=JSON.stringify(a);
 p.sprite(ctx,a,0);assert.equal(JSON.stringify(a),prev);assert.equal(allocations,1);assert.equal(images.length,1);assert.equal(images[0].xy[0],images[0].xy[1]);assert.equal(images[0].xy[2],images[0].xy[3]);assert.deepEqual(steps.find(x=>x[0]==='translate'),['translate',100,55]);assert.deepEqual(steps.find(x=>x[0]==='transform'),['transform',2,0,0,2,200,110]);
 p.sprite(ctx,{...a,x:200,jump:0},.2);assert.equal(allocations,1);assert.equal(images.length,2);assert.equal(images[0].stamp,images[1].stamp);
 for(const c of [{...a,shield:0},{...a,done:true},{...a,eliminated:true},{...a,tableFalling:1}])p.sprite(ctx,c,0);assert.equal(images.length,2);
});
test('native round sphere encloses bounding vertices with equal radii',()=>{
 const source=fs.readFileSync('site/assets/palco3d/palco3d.js','utf8'),start=source.indexOf('function shieldBubbleBounds('),end=source.indexOf('function Um(',start);assert.ok(start>0&&end>start);
 class V {constructor(x=0,y=0,z=0){Object.assign(this,{x,y,z})}multiplyScalar(v){for(const k of ['x','y','z'])this[k]*=v;return this}copy(v){Object.assign(this,v);return this}}
 class Geometry {constructor(radius,w,h){this.radius=radius;this.widthSegments=w;this.heightSegments=h}}
 class Mesh {constructor(g,m){this.geometry=g;this.material=m;this.position=new V;this.scale=new V}}
 class Material {constructor(d){Object.assign(this,d)}}
 const p=vm.createContext({C:V,xe:Mesh,At:Geometry,yn:Material});vm.runInContext(source.slice(start,end)+';this.bounds=shieldBubbleBounds;this.make=makeShieldBubble',p);
 const vertices=[[-2,0,-1],[-2,0,1],[2,0,-1],[2,0,1],[-2,1,-1],[-2,1,1],[2,1,-1],[2,1,1]];
 const geometry={boundingBox:{getCenter:()=>new V(0,.5,0),getSize:()=>new V(4,1,2)},attributes:{position:{count:vertices.length,getX:i=>vertices[i][0],getY:i=>vertices[i][1],getZ:i=>vertices[i][2]}}};
 const b=p.bounds(geometry),shell=p.make({userData:{shieldBounds:b}});for(const [x,y,z] of vertices){assert.ok(Math.hypot((x-shell.position.x)/shell.scale.x,(y-shell.position.y)/shell.scale.y,(z-shell.position.z)/shell.scale.z)<1)}
 assert.equal(shell.scale.x,shell.scale.y);assert.equal(shell.scale.y,shell.scale.z);assert.ok(shell.geometry instanceof Geometry);assert.equal(shell.geometry.widthSegments,24);assert.equal(shell.geometry.heightSegments,14);assert.ok(shell.material.transparent&&!shell.material.depthWrite&&shell.material.depthTest);assert.ok(!shell.castShadow&&!shell.receiveShadow);assert.match(source,/shieldBubble\.visible=!!scudo/);assert.match(source,/shieldBubble\.geometry\.dispose\(\)/);assert.doesNotMatch(source,/shieldRing/);
});
