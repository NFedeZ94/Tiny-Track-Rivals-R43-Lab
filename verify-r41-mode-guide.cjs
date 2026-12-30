'use strict';
// Browser fixture uses the actual R41 picker markup, stylesheet order, translations and
// existing selector function. Rendering/network/physics dependencies are deliberately stubbed.
const fs=require('node:fs'),path=require('node:path'),A=require('node:assert/strict');
const test=require('node:test');
const root=__dirname,read=x=>fs.readFileSync(path.join(root,x),'utf8');
const sources=['site/index.html','site/lab-r22d/index.html','site/lab-r22d/extra-lab.html'];
const pageHtml=read(sources[0]);
const picker=pageHtml.match(/<section id="trackSelect"[\s\S]+?<\/section>/)[0];
const links=[...pageHtml.matchAll(/<link\b[^>]*\brel="stylesheet"[^>]*>/g)].map(x=>x[0]).join('\n');
const legacy=read('site/js/06-game-legacy.js');
const legacyOpen=legacy.slice(legacy.indexOf('function TTROpenTrackSelect('),legacy.indexOf('function TTRUpdateTrackPreview('));
A.ok(legacyOpen.includes('panel.hidden=false'));A.ok(picker.includes('trackSelectInfo'));
for(const f of sources){const s=read(f),prefix=f===sources[0]?'':'../';A.ok(s.includes(`href="${prefix}css/r41-mode-guide.css?v=r41-mode-guide-v1"`));A.ok(s.includes(`src="${prefix}js/r41-mode-guide.js?v=r41-mode-guide-v1"`));}
const fixture=`<!doctype html><html lang="it"><head><meta name="viewport" content="width=device-width,initial-scale=1">${links}</head><body><main id="screen">${picker}<button id="raceBtn" data-i18n="quickRace"></button><button id="eliminationBtn" data-i18n="elimination"></button><button id="trialBtn" data-r41="PROVA A TEMPO"></button></main><script src="js/02-i18n.js"></script><script>
const $=id=>document.getElementById(id),I18N=window.TTRI18N,t=I18N.t;const originalPicker=$('trackSelect').outerHTML;
const TTRTrackCopy={it:{title:'SCEGLI IL CIRCUITO',back:'INDIETRO',continue:'CONTINUA',locked:'IN SVILUPPO'}};
const ids=['colazione-turbo','box-di-biliardo','desk-drift','bagno-sprint','garage-grid','giardino-mini-gp','market-rush','sofa-loop','playroom-panic','laundry-slide','terrazza-veloce','lab-finale'];
const TTRCircuitCatalog=ids.map((id,i)=>({id,index:i+1,name:id.replace(/-/g,' '),ready:true})),TTRTrackAvailable=()=>true,TTRModeConfigs={race:{},elimination:{}};
let activeTrackMode=null,selectedTrackId='colazione-turbo';
const SND={unlock:async()=>true,music(){},modeTheme(){},sfx(){}};
function TTRCloseRaceConfig(){}function TTRDrawSelectedTrack(canvas){const g=canvas.getContext('2d');g.fillStyle='#9e7d52';g.fillRect(0,0,canvas.width,canvas.height);g.fillStyle='#29354a';g.fillRect(20,20,canvas.width-40,canvas.height-40);}
function TTRUpdateTrackPreview(){const c=TTRCircuitCatalog.find(x=>x.id===selectedTrackId);$('trackSelectSelected').textContent=String(c.index).padStart(2,'0')+' · '+c.name.toUpperCase();$('trackSelectInfo').textContent='Anteprima del circuito · Giro record: —';TTRDrawSelectedTrack($('trackSelectMap'));}
window.TTRModeElimination={closing(){return {zoom:1}}};
${legacyOpen}
$('raceBtn').onclick=()=>TTROpenTrackSelect('race');$('eliminationBtn').onclick=()=>TTROpenTrackSelect('elimination');$('trialBtn').onclick=()=>TTROpenTrackSelect('trial');$('trackSelectClose').onclick=()=>{$('trackSelect').hidden=true};
I18N.apply();</script><script src="js/r41-mode-guide.js"></script></body></html>`;
test('R41 picker uses shared guidance in all three entry points',()=>{A.ok(read('site/js/r41-mode-guide.js').includes('mountObserver'));A.ok(read('site/css/r41-mode-guide.css').includes('has-mode-guide'));});
// Playwright is a local QA tool, not a game dependency. Opt in with CHROMIUM_BIN.
test('R41 mode guide browser layout and localization', {skip:!process.env.CHROMIUM_BIN,timeout:120000},async()=>{const {chromium}=require('playwright');const browser=await chromium.launch({executablePath:process.env.CHROMIUM_BIN,headless:true,args:['--no-sandbox','--disable-dev-shm-usage']});
 let checked=0;const observed={};
 for(const [w,h] of [[852,393],[667,375],[640,340],[540,320],[390,844]]){
  const page=await browser.newPage({viewport:{width:w,height:h},isMobile:true,hasTouch:true,deviceScaleFactor:1});
  const errors=[];page.on('pageerror',e=>errors.push(String(e)));
  await page.route('http://mode-guide.local/**',async route=>{
   const u=new URL(route.request().url()),p=path.resolve(root,'site'+u.pathname);
   if(u.pathname==='/')return route.fulfill({status:200,contentType:'text/html',body:fixture});
   if(p.startsWith(path.resolve(root,'site')+path.sep)&&fs.existsSync(p)&&fs.statSync(p).isFile())return route.fulfill({path:p});
   return route.fulfill({status:404,body:''});
  });
  await page.goto('http://mode-guide.local/');
  for(const lang of ['it','en','es','de','fr','pt'])for(const [mode,button] of [['race','raceBtn'],['elimination','eliminationBtn'],['trial','trialBtn']]){
   await page.evaluate(([l,b])=>{TTRI18N.setLang(l);document.getElementById(b).click();},[lang,button]);
   await page.locator('#trackModeGuide[data-mode="'+mode+'"]').waitFor({state:'visible'});
   const info=await page.evaluate(()=>{const g=document.getElementById('trackModeGuide'),p=g.parentElement,m=document.getElementById('trackSelectMap'),head=document.getElementById('trackModeGuideTitle');return{heading:head.textContent,main:g.querySelector('.ttr-mode-guide-main').textContent,duel:g.querySelector('.ttr-mode-guide-duel').textContent,duelHidden:g.querySelector('.ttr-mode-guide-duel').hidden,guideWidth:g.offsetWidth,guideScroll:g.scrollWidth,previewHeight:p.clientHeight,previewScroll:p.scrollHeight,mapHeight:m.offsetHeight,grid:document.querySelectorAll('.ttr-track-card').length};});
   A.ok(info.heading.length>5&&info.main.length>30);A.equal(info.duelHidden,mode!=='elimination');
   if(mode==='elimination')A.match(info.duel,/60 s/);else A.equal(info.duel,'');
   A.equal(info.grid,12);A.ok(info.mapHeight>=36);A.ok(info.guideScroll<=info.guideWidth+1);
   observed[`${w}x${h}/${lang}/${mode}`]={previewOverflow:Math.max(0,info.previewScroll-info.previewHeight),mapHeight:info.mapHeight};
   const before=info.main;await page.evaluate(()=>document.querySelectorAll('.ttr-track-card')[5].click());A.equal(await page.locator('.ttr-mode-guide-main').textContent(),before);
   await page.evaluate(()=>document.getElementById('trackSelectClose').click());await page.locator('#trackModeGuide').waitFor({state:'hidden'});
   checked++;
  }
  await page.evaluate(()=>{delete window.TTRModeElimination;TTROpenTrackSelect('elimination')});await page.locator('#trackModeGuide').waitFor({state:'visible'});A.equal(await page.locator('.ttr-mode-guide-duel').isVisible(),false);
  await page.evaluate(()=>TTROpenTrackSelect('career'));await page.locator('#trackModeGuide').waitFor({state:'hidden'});
  await page.evaluate(()=>{document.getElementById('trackSelect').remove();document.getElementById('screen').insertAdjacentHTML('beforeend',originalPicker);document.body.append(document.getElementById('trackSelect'));TTROpenTrackSelect('race');});await page.locator('#trackModeGuide[data-mode="race"]').waitFor({state:'visible'});A.equal(await page.locator('#trackModeGuide').count(),1);
  A.deepEqual(errors,[]);await page.close();
 }
 await browser.close();const overflow=Object.entries(observed).filter(([,v])=>v.previewOverflow>1);console.log(JSON.stringify({checked,overflow,minimumMapHeight:Math.min(...Object.values(observed).map(v=>v.mapHeight))},null,2));A.equal(overflow.length,0,'mode instructions should fit without scrolling at tested sizes');
});
