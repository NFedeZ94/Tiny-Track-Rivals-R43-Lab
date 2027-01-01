const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict'),crypto=require('node:crypto');
const root=process.argv[2]||path.resolve(__dirname,'..'), candidate=process.argv[3]||path.join(root,'site/js/06f-game-vehicle-visuals.js'), dataPath=process.argv[4]||path.join(root,'qa/garage-r43-framing.json');
const data=JSON.parse(fs.readFileSync(dataPath));
const win={TTRAssets:{images:{}},TTRR37Livery:{showroom:()=>null}};const sandbox=vm.createContext({window:win,console});
for(const p of ['24-showroom-r15i.js','25-r15m14-sizing.js'])vm.runInContext(fs.readFileSync(path.join(root,'site/js',p),'utf8'),sandbox);
vm.runInContext(fs.readFileSync(candidate,'utf8'),sandbox);
const sizes=[[442,260],[400,224],[320,180],[240,132],[560,225],[360,280],[250,440]];
let n=0,skipped=0,smallest=Infinity;const changes=[];
const close=(a,b)=>Math.abs(a-b)<1e-6;
for(const [id,d] of Object.entries(data)){
 assert(win.TTRSizing.rigidShowroom(id),id);
 for(const source of d.sources){
  const file=path.join(root,'site',source.path);assert.equal(crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex'),source.sha256,source.path);
  const [cw,ch]=source.cell;const sheet={complete:true,naturalWidth:cw*12,naturalHeight:ch*16};
  const isLivery=source.path.includes('/liveries/');
  if(isLivery&&!win.TTRSizing.bakedShowroom(id)&&!['tuono','turbovan','campanella','cava','behemoth'].includes(id)&&!/(?:apex|campanella|interceptor|martello|metrocab|neon|polvere|tempesta|titan)/.test(id)){skipped++;continue;}
  win.TTRR37Livery.showroom=()=>isLivery?sheet:null;win.TTRAssets.ensureTurntable=()=>sheet;
  for(const [w,h] of sizes){
   let rect,ellipse; const gradient={addColorStop(){}};
   const canvas={id:'garageCanvas',width:w,height:h,getContext:()=>ctx};const ctx=new Proxy({canvas,drawImage(...args){rect=args;},ellipse(...args){ellipse??=[...args,this.lineWidth];},createLinearGradient:()=>gradient,createRadialGradient:()=>gradient},{get(o,k){return o[k]??(()=>{});}});
   let first;
   for(let f=0;f<192;f++){
    rect=ellipse=null; win.TTRVehicleVisuals.drawShowroom(canvas,0,'garage',(f+.25)/30,0,[{id}]);assert(rect&&ellipse,`${id} native draw missing`);
    const [,sx,sy,sw,sh,x,y,dw,dh]=rect; const actual=sy/ch*12+sx/cw;assert.equal(sw,cw);assert.equal(sh,ch);assert(close(dh/dw,.75));
    const drect=[x,y,dw,dh]; if(!first)first=drect;else assert.deepEqual(drect,first,`${id} frame ${f} moves/rescales`);
    const b=source.frames[actual],pad=Math.min(w*.05,h*.05,Math.max(2,h*.025));const margins=[x+b[0]/cw*dw,y+b[1]/ch*dh,w-x-b[2]/cw*dw,h-y-b[3]/ch*dh];
    assert(Math.min(...margins)>=pad-1e-5,`${id} ${source.path} ${w}x${h} ${f}: ${margins}`);smallest=Math.min(smallest,...margins);
    const [ex,ey,rx,ry,,,,stroke]=ellipse;assert(Math.min(ex-rx-stroke/2,w-ex-rx-stroke/2,ey-ry-stroke/2,h-ey-ry-stroke/2)>=pad-1e-5,`${id} ring clipping`);n++;
   }
  }
 }
}
console.log(JSON.stringify({nativeFrameChecks:n,legacyLiverySheetsExcluded:skipped,models:Object.keys(data).length,minVehicleMargin:smallest},null,2));
