#!/usr/bin/env python3
# Actual assembled lab client, offline inlined browser harness with snapshots recorded from actual engine.
from pathlib import Path
from playwright.sync_api import sync_playwright
import re,sys,json,os
root=Path(sys.argv[1])/'lab-r22d';data=json.loads(Path(sys.argv[2]).read_text());html=(root/'index.html').read_text()
hook='''window.__R40QA={start(){onlineSession={slot:0,code:'TESTQA',host:false,organizer:false,public:true,capacity:2,members:[{slot:0,car:0,name:'A'},{slot:1,car:1,name:'B'}],trackId:'colazione-turbo',started:true,allLoaded:true,r40Elimination:true};onlineSession.grid=onlineSession.members.slice();onlineTimeline=Net.timeline();onlineEnvironmentSupported=true;initRace('online');return race?.mode;},snap(s){onlineApplySnapshot(s);return {round:race.r40Elimination?.round,active:race.r40Elimination?.active,points:race.r40Elimination?.points,score:document.getElementById('r40Scores')?.textContent};},finish(data){onlineOnMessage({type:'finish',results:data.results,elimination:data.frames.at(-1).elimination});return {finished:race.finished,rows:[...document.querySelectorAll('.resultsPanel tbody tr')].map(r=>r.textContent),text:document.querySelector('.resultsPanel')?.textContent};}};'''
def script(m):
 name=m[1].split('?')[0];source=(root/name).read_text()
 if name=='js/06-game-legacy.js':
  marker='onlineWire();worldInit();window.TTRCircuitVisuals?.toastReady.then';assert source.count(marker)==1;source=source.replace(marker,hook+marker,1)
 return '<script>'+source.replace('</script','<\\/script')+'</script>'
html=re.sub(r'<script\b[^>]*\bsrc=["\']([^"\']+)["\'][^>]*>\s*</script>',script,html)
html=re.sub(r'<link\b[^>]*\bhref=["\']([^"\']+\.css(?:\?[^"\']*)?)["\'][^>]*>',lambda m:'<style>'+ (root/m[1].split('?')[0]).read_text()+'</style>',html)
shim='''<script>const storage=new Map([['ttr_lang','it'],['ttr_r24_tutorial_v1','seen']]);Object.defineProperty(window,'localStorage',{value:{getItem:k=>storage.get(k)??null,setItem:(k,v)=>storage.set(k,String(v)),removeItem:k=>storage.delete(k)}});Object.defineProperty(window,'sessionStorage',{value:{getItem:()=>null,setItem:()=>{},removeItem:()=>{}}});window.requestAnimationFrame=()=>0;window.cancelAnimationFrame=()=>{};</script>''';html=html.replace('</head>',shim+'</head>',1)
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.environ.get('CHROMIUM','/usr/bin/chromium'),args=['--no-sandbox','--disable-dev-shm-usage']);
 for w,h in [(956,440),(667,375)]:
  pp=b.new_page(viewport={'width':w,'height':h});errors=[];pp.route('**/*',lambda route:route.abort());pp.on('pageerror',lambda e:errors.append(str(e)));pp.set_content(html,wait_until='domcontentloaded',timeout=20000);assert not errors,errors;assert pp.evaluate('__R40QA.start()')=='online';assert pp.locator('#r40EliminationFind').count()==1
  for s in data['frames']:
   v=pp.evaluate('s=>__R40QA.snap(s)',s);assert v['round']==s['elimination']['round'] and v['points']==s['elimination']['points'] and v['score'],v
  v=pp.evaluate('d=>__R40QA.finish(d)',data);assert v['finished'] and len(v['rows'])==2 and '/ 3 pt.' in v['rows'][0],v;assert not errors,errors;print('PASS real assembled lab client score/round/reset/result with actual engine snapshots',w,h,v['rows'],flush=True);pp.close()
 b.close()
