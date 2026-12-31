'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),test=require('node:test'),assert=require('node:assert/strict');
const site=path.join(__dirname,'site'),read=p=>fs.readFileSync(path.join(site,p),'utf8');
test('16 registered atlases; 80 expressions maintain the identical silhouette height and baseline',()=>{
 const g={URL,document:{currentScript:{src:'https://example.test/js/r45-results-podium.js'}},window:{}};vm.createContext(g);vm.runInContext(read('js/r45-results-podium.js'),g);
 const api=g.window.TTRPodiumR13,m=JSON.parse(read('assets/r44/podium-r13/registration.json'));
 for(let id=0;id<16;id++){
  const data=fs.readFileSync(path.join(site,'assets/r44/podium-r13',String(id).padStart(2,'0')+'.webp'));assert.equal(data.toString('ascii',8,12),'WEBP');assert.equal(data.toString('ascii',12,16),'VP8L');assert(data[24]&16,'lossless alpha must be present');
  for(let f=0;f<5;f++){
   let coords=null;api.draw({getContext:()=>({clearRect(){},drawImage(...p){coords=p.slice(1);}})}, {},id,f);
   const [sx,sy,sw,sh,dx,dy,dw,dh]=coords;assert(sx>=128*f&&sx+sw<=128*(f+1));assert(sy>=0&&sy+sh<=128);assert.equal(dy,8);assert.equal(dh,112);assert(Math.abs(dx*2+dw-128)<1e-8);assert(Math.abs(dw/dh-sw/sh)<1e-8);assert(dw<=122);assert.equal(sw,m.frames[id][f][2]);assert.equal(sh,m.frames[id][f][3]);
  }
 }
 assert.equal(api.frameAt(1,0),0);assert.equal(api.frameAt(1,700),1);assert.equal(api.frameAt(1,1500),2);assert.equal(api.frameAt(2,1500),1);assert.equal(api.frameAt(3,1500),1);assert.equal(api.frameAt(4,700),3);assert.equal(api.frameAt(8,1500),4);
});
test('both game clients resolve player identity and use the exact result order, no new classification',()=>{
 for(const prefix of ['', 'lab-r22d/']){
  const store={getItem:k=>k==='ttr_r24_profile_draft_v1'?JSON.stringify({name:'FedericoTest'}):null};
  const g={localStorage:store,TTRR29Core:{load:()=>({avatar:8,background:4}),BG:['#293c5b','#a94c45','#236c76','#6952a3','#796124','#3e7354']}};g.globalThis=g;vm.createContext(g);vm.runInContext(read(prefix+'js/r45-driver-identity.js'),g);
  const a={id:1},r={mode:'race',player:a};assert.equal(g.TTRR45Drivers.identity(a,r).name,'FedericoTest');assert.equal(g.TTRR45Drivers.identity(a,r).avatar,8);assert.equal(g.TTRR45Drivers.identity(a,r).background,4);
  for(let bg=0;bg<6;bg++){const member={name:'Registered',cosmetic:{avatar:12,background:bg}};assert.equal(g.TTRR45Drivers.identity(a,{...r,mode:'online'},[null,member]).background,bg);assert.equal(g.TTRR45Drivers.backgroundColor(bg),g.TTRR29Core.BG[bg]);}
  assert.equal(g.TTRR45Drivers.identity(a,{...r,mode:'online'},[null,{name:'Guest'}]).background,4);assert.equal(g.TTRR45Drivers.identity(a,{...r,mode:'online'},[null,{name:'Invalid',cosmetic:{background:66}}]).background,0);assert.equal(g.TTRR45Drivers.cpu(5).background,5);
  assert.equal(g.TTRR45Drivers.identity(a,{...r,mode:'online'},[null,{name:'Registered',cosmetic:{avatar:12}}]).name,'Registered');
  const src=read(prefix+'js/11a-race-results.js');assert(src.includes('window.TTRRewardArt.portraitMarkup(d)'));const art=read(prefix+'js/r45-rewards-art.js');assert(art.includes('bg=window.TTRR45Drivers.backgroundColor(driver.background)')&&art.includes('style="background-color:\'+bg+'),'the portrait keeps the background chosen by its driver');assert(src.includes('order:sorted'));assert(src.includes('order:finished'));assert(src.includes('window.TTRClassification.freeze(race)'));assert(src.includes('TTRPodiumR13?.active(completedRace)'));
  const html=read(prefix+'index.html');assert(/js\/r45-results-podium\.js\?v=(?:r13|r30-[\w-]+|rc35-[\w-]+)/.test(html));assert(/css\/r45-results-podium\.css\?v=(?:r13|rc35-[\w-]+)/.test(html));
 }
});
test('shared native-width calibration scales Brezza below Scatto and Behemoth above it',()=>{
 for(const prefix of ['', 'lab-r22d/']){
  const s=read(prefix+'js/06b-game-results-visuals.js'),a=s.indexOf('const TTRResultProjectedWidthsR13='),b=s.indexOf('function ttrResultTrim(',a),g={};g.window=g;vm.createContext(g);vm.runInContext(read(prefix+'js/25-r15m14-sizing.js'),g);vm.runInContext(s.slice(a,b)+';this.draw=ttrResultDrawRegistered;',g);const widths=[];
  for(const id of ['scatto','brezza','turbovan','behemoth']){
   let args,matrix;g.draw({width:192,height:108,classList:{contains:()=>false}},{save(){},restore(){},translate(){},transform(...m){matrix=m;},drawImage(...p){args=p;}},{},id,0,0,100,60);assert(args);assert.equal(!matrix,g.TTRSizing.rigidShowroom(id)===true,'a car drawn rigid is never sheared');widths.push(args[7]*(matrix?Math.hypot(matrix[0],matrix[2]):1));
  }
  assert(Math.abs(widths[1]/widths[0]-.98227)<1e-5);assert(Math.abs(widths[2]/widths[0]-1.11678)<1e-5);assert(Math.abs(widths[3]/widths[0]-1.57901)<1e-5);
 }
});
