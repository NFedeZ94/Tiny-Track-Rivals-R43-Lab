'use strict';
const fs=require('node:fs'),path=require('node:path'),A=require('node:assert/strict'),test=require('node:test');
const root=__dirname,read=x=>fs.readFileSync(path.join(root,x),'utf8');
const entries=['site/index.html','site/lab-r22d/index.html','site/lab-r22d/extra-lab.html'];
const slice=(s,a,b)=>{const i=s.indexOf(a),j=s.indexOf(b,i);A.ok(i>=0&&j>i,a);return s.slice(i,j);};
// Page fixture runs the real lobby renderer and the real latency painter, with anonymized
// synthetic room-state members (rather than a live account or external WebSocket).
function fixture(file){
 const main=file===entries[0],html=read(file),base=main?'site/':'site/lab-r22d/',legacy=read(base+'js/06-game-legacy.js');
 const modal=slice(html,'<section id="onlineModal"','<div id="splash"');
 const css=[...html.matchAll(/<link\b[^>]*\brel="stylesheet"[^>]*>/g)].map(x=>x[0]).join('\n');
 const refresh=slice(legacy,'function onlineRefreshRoom(){','// One fixed endpoint, one connection');
 const quality=main?'':slice(legacy,'function r44Quality(','function onlineRttDisplay(');
 return `<!doctype html><html lang="it"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">${css}</head><body>${modal}<script src="${main?'':'../'}js/r25-beta-badge.js"></script><script>
 const $=id=>document.getElementById(id);let onlineSession,onlineEnvironmentSupported=true,onlineResumeUntil=null,onlineSocket={readyState:WebSocket.OPEN},onlineSolo=false,onlineRttMs=54,onlineTimeline={jitter:2},r44PeerQuality=new Map();const onlineCarNames=['Scatto GT','Tuono V8'];
 window.TTRI18N={getLang:()=> 'it'};window.TTRR45Drivers={backgroundColor:()=> '#35254e',cpu:slot=>({name:'CPU '+slot,avatar:slot%4,background:0})};window.TTRR29Core={avatarPath:()=> '${main?'':'../'}assets/images/ui/beta-tester.svg'};window.TTRR29={portrait(){const a=document.createElement('span');a.className='r29-portrait';const b=document.createElement('img');b.src=window.TTRR29Core.avatarPath();a.append(b);return a;}};window.TTRRewardArt={decorate(){}};
 const r40Refresh=()=>{},r35Refresh=()=>{},r34RankedRefresh=()=>{},onlineSyncSelectors=()=>{},onlineRefreshCapacity=()=>{},onlineStatus=t=>{$('onlineStatus').textContent=t;};
 ${quality}${refresh}
 window.renderFixture=(cfg)=>{r44PeerQuality=new Map([[0,{at:Date.now(),ms:54,jitter:2}],[1,{at:Date.now(),ms:95,jitter:5}]]);let members=[{slot:0,name:cfg.names[0],host:true,ready:true,car:0,connected:true,cosmetic:{avatar:0,betaTester:cfg.flags[0]}},{slot:1,name:cfg.names[1],host:false,ready:true,car:1,connected:cfg.connected,cosmetic:{avatar:1,betaTester:cfg.flags[1]}}];onlineSession={members,capacity:cfg.capacity,slot:cfg.slot||0,code:'LOCAL0',organizer:!cfg.slot,public:cfg.public===true,ranked:cfg.public===true,event:false,r40Elimination:cfg.elimination===true};$('onlineModal').dataset.r44Kind=cfg.public?'public':'private';$('onlineModal').hidden=false;onlineRefreshRoom();};
 </script></body></html>`;
}
test('current online room-state badges are only server-issued; no local consent inference',()=>{
 const rank=read('race/ranked-runtime.cjs'),server=read('race/service/rooms-and-queue.cjs');A.match(rank,/c\.betaTester===true/);A.match(server,/cosmetic: p\.identity\.cosmetic/);
 for(const source of ['site/js/06-game-legacy.js','site/lab-r22d/js/06-game-legacy.js']){const fn=slice(read(source),'function onlineRefreshRoom(){','// One fixed endpoint, one connection');A.match(fn,/m\.connected!==false&&m\.cosmetic\?\.betaTester===true/);A.doesNotMatch(fn,/localStorage\.getItem\([^)]*(?:consent|beta)/i);}
});
test('actual lobby renderer, two remote/local pilots & latency; badges never clipped', {skip:!process.env.CHROMIUM_BIN,timeout:120000},async()=>{
 const {chromium}=require('playwright');const browser=await chromium.launch({executablePath:process.env.CHROMIUM_BIN,headless:true,args:['--no-sandbox','--disable-dev-shm-usage']});let checked=0,minLabel=Infinity;const failures=[];
 try{for(const entry of entries)for(const [width,height] of [[852,393],[667,375],[640,340],[540,320]]){
  const page=await browser.newPage({viewport:{width,height},isMobile:true,hasTouch:true,deviceScaleFactor:1});const errors=[];page.on('pageerror',e=>errors.push(String(e)));
  const address='http://lobby.local/'+entry.slice(5);
  await page.route('http://lobby.local/**',async route=>{const u=new URL(route.request().url()),p=path.resolve(root,'site'+u.pathname);if(u.href===address)return route.fulfill({status:200,contentType:'text/html',body:fixture(entry)});if(p.startsWith(path.resolve(root,'site')+path.sep)&&fs.existsSync(p)&&fs.statSync(p).isFile())return route.fulfill({path:p});return route.fulfill({status:404,body:''});});
  await page.goto(address);
  for(const [capacity,elimination,pub,names,slot] of [[8,false,false,['Pilot Alpha Long','Pilot Bravo Long'],0],[8,true,false,['PilotA','PilotB'],1],[2,false,false,['PilotA','PilotB'],0],[8,false,true,['Pilot Alpha Long','Pilot Bravo Long'],1]]){
   await page.evaluate(cfg=>renderFixture(cfg),{names,flags:[true,true],connected:true,capacity,elimination,public:pub,slot});
   await page.locator('#onlineMembers .ttr-beta-badge img').first().waitFor({state:'attached'});await page.waitForFunction(()=>[...document.querySelectorAll('#onlineMembers .ttr-beta-badge img')].every(x=>x.complete&&x.naturalWidth>0));
   const v=await page.evaluate(()=>[...document.querySelectorAll('#onlineMembers .online-member:not(.r45-cpu-member)')].map(c=>{const b=c.querySelector('b'),i=c.querySelector('.ttr-beta-badge img'),peer=c.querySelector('[data-r44-peer]'),r=x=>x?.getBoundingClientRect(),card=r(c),name=r(b),img=r(i),lag=r(peer);return {text:b.textContent,labelWidth:r(b.querySelector('.ttr-beta-lobby-name'))?.width??0,img:img&&{width:img.width,height:img.height},inside:img&&img.left>=name.left-1&&img.right<=name.right+1&&img.top>=card.top-1&&img.bottom<=card.bottom+1&&img.top>=name.top-1&&img.bottom<=name.bottom+1,latency:peer?.textContent,latencyVisible:!peer||lag.width>1&&lag.height>1&&lag.left>=card.left-1&&lag.right<=card.right+1&&lag.top>=card.top-1&&lag.bottom<=card.bottom+1&&peer.scrollWidth<=peer.clientWidth+1,disjoint:!lag||img.right<=lag.left+1||img.bottom<=lag.top+1||img.top>=lag.bottom-1};}));
   A.equal(v.length,2);A.equal(await page.locator('#onlineMembers .ttr-beta-badge').count(),2);A.equal(await page.locator('#onlineMembers .r45-cpu-member .ttr-beta-badge').count(),0);
   for(const [index,row] of v.entries()){A.ok(row.img.width>=12&&row.img.height>=12);minLabel=Math.min(minLabel,row.labelWidth);if(row.labelWidth<28||!row.inside||!row.disjoint||!row.latencyVisible)failures.push({entry,width,height,capacity,elimination,pub,index,row});if(entry!==entries[0])A.match(row.latency,/\d+ ms/);}
   checked++;
   await page.evaluate(cfg=>renderFixture(cfg),{names,flags:[true,true],connected:false,capacity,elimination,public:pub,slot});A.equal(await page.locator('#onlineMembers .ttr-beta-badge').count(),1);A.match(await page.locator('#onlineMembers .online-member:not(.r45-cpu-member)').nth(1).textContent(),/CPU/);
   await page.evaluate(cfg=>renderFixture(cfg),{names,flags:['true',true],connected:true,capacity,elimination,public:pub,slot});A.equal(await page.locator('#onlineMembers .ttr-beta-badge').count(),1);A.equal(await page.locator('#onlineMembers .online-member:not(.r45-cpu-member)').first().locator('.ttr-beta-badge').count(),0);
   await page.evaluate(cfg=>renderFixture(cfg),{names,flags:[false,null],connected:true,capacity,elimination,public:pub,slot});A.equal(await page.locator('#onlineMembers .ttr-beta-badge').count(),0);
  }
  A.deepEqual(errors,[]);await page.close();
 }}finally{await browser.close();}
 console.log(JSON.stringify({checked,minLabel,clipped:failures.length,firstFailures:failures.slice(0,6)},null,2));A.equal(failures.length,0);
});
