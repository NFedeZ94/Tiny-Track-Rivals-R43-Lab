'use strict';
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),assert=require('node:assert/strict'),test=require('node:test'),http=require('node:http'),vm=require('node:vm');
const root=path.join(__dirname,'site'),read=n=>fs.readFileSync(path.join(root,n),'utf8'),sha=b=>crypto.createHash('sha256').update(b).digest('hex');
const paths=['index.html','lab-r22d/index.html','lab-r22d/extra-lab.html'];
const oldFile=/splash-(?:portrait|landscape)\.jpg|ttr-splash-picture|splash-wallpaper/;
for(const p of paths)test(p+' no obsolete first-frame art even before CSS or scripts',()=>{
 const s=read(p),inline=s.match(/<style id="ttr-startup-critical">([\s\S]*?)<\/style>/);assert(inline);
 assert(inline.index<s.indexOf('<link rel="stylesheet"'));
 assert(inline[1].includes('#splash:not(.r17):not([hidden])'));assert(inline[1].includes('position:fixed;inset:0'));assert(inline[1].includes('#54358a 0%,#34245e 43%,#180f35 90%'));
 assert(inline[1].includes('#splash:not(.r17) #r17Logo'));assert(inline[1].includes('display:block!important'));assert(inline[1].includes('opacity:1'));
 const splash=s.slice(s.indexOf('<div id="splash"'),s.indexOf('</span></div></div>',s.indexOf('<div id="splash"'))+18);
 assert(!oldFile.test(splash));assert(splash.includes('src="assets/r17/logo.svg?v=fix57"'));assert(splash.includes('id="r17Cars"'));assert(splash.includes('id="enterGame"'));
 assert(fs.existsSync(path.join(root,path.dirname(p),'assets/r17/logo.svg')));
 assert(s.indexOf('js/31-r17-intro.js')>s.indexOf('id="splash"'));
 // Original intro class takes over from critical fallback, preserving orientation, motion and tap logic.
 const intro=read(path.join(path.dirname(p),'js/31-r17-intro.js')),css=read(path.join(path.dirname(p),'css/29-r17-intro.css'));
 assert(intro.includes("splash.classList.add('r17')"));assert(css.includes('#splash.r17-landscape #r17Logo'));assert(css.includes('prefers-reduced-motion'));
});
test('HTTP live entrypoint receives fresh HTML for stale R7 ETag and desktop/iOS/Android UAs',async()=>{
 const route=require('./r45-real-play-static.cjs').staticHandler(root),server=http.createServer((q,r)=>{if(!route(q,r)){r.writeHead(404);r.end();}});
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 try{
 const base='http://127.0.0.1:'+server.address().port;
 for(const ua of ['Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/130.0','Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 Mobile/15E148 Safari/604.1','Mozilla/5.0 (Linux; Android 15; Pixel 8) AppleWebKit/537.36 Chrome/130.0 Mobile Safari/537.36']){
 for(const p of ['/','/lab-r22d/','/lab-r22d/extra-lab.html?r44embed=1&r18private=1']){
 const r=await fetch(base+p,{headers:{'user-agent':ua,'if-none-match':'"bd1b8bdda43cce6a89f49"'}});
 const s=await r.text();assert.equal(r.status,200);assert.equal(r.headers.get('cache-control'),'no-cache');assert(s.includes('ttr-startup-critical'));assert(!oldFile.test(s));
 assert(r.headers.get('etag'));const cached=await fetch(base+p,{headers:{'if-none-match':r.headers.get('etag')}});assert.equal(cached.status,304);
 }}
 }finally{await new Promise(r=>server.close(r));}
});
test('offline manifest is exact, old files preserved, worker navigation remains network-first',()=>{
 const m=JSON.parse(read('r33-offline-manifest.json')),sw=read('sw-r33.js');let bytes=0;
 for(const f of m.files){const b=fs.readFileSync(path.join(root,f.path));assert.equal(b.length,f.size,f.path);assert.equal(sha(b),f.sha256,f.path);bytes+=b.length;}
 assert.equal(bytes,m.bytes);assert(sw.includes("const BUILD='"+m.build+"'"));
 for(const p of ['assets/images/splash-portrait.jpg','assets/images/splash-landscape.jpg'])assert(fs.existsSync(path.join(root,p)));
 assert(sw.includes('try{return await fetch(r);}catch(err){if(!await ready())'));
 assert(!/localStorage|indexedDB|Clear-Site-Data/.test(sw));
});
test('historical replay sources are unchanged',()=>{
 const replay=require('./race/replay-source.cjs');
 for(const [revision,mod] of [['rc33','rc33'],['r11','rc34']]){
 const m=require('./race/replay-'+mod+'/manifest.json');for(const file of Object.keys(m.sha256))assert.doesNotThrow(()=>replay.read(file,revision),file);
 }
});
