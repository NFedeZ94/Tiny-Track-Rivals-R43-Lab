#!/usr/bin/env python3
"""Exercise the assembled client engine without a network or public debug hooks.
Inlined HTML is for QA only; visual asset loading, PWA and networking are not tested here.
"""
from pathlib import Path
from playwright.sync_api import sync_playwright
import re,sys,json,hashlib,os
root=Path(sys.argv[1]);html=(root/'index.html').read_text()
HOOK='''window.__R39QA={start(track,car){if(race)mainMenu();r39Pending={track,car};selectedCar=profiles.findIndex(p=>p.id===car);selectedTrackId=track;initRace('trial');if(!race?.r39)throw Error('Trial start failed');while(race.countdown>0)update(1/60,false);return this.state();},state(){const c=race.player;return {x:c.x,y:c.y,a:c.a,speed:c.speed,p:c.p,laps:c.lapsCompleted,t:race.time,done:race.finished,respawns:c.shortcutRespawns||0,ticks:race.r39.rec.ticks()};},step(cmd,n=1){for(let i=0;i<n&&!race.finished;i++)r39Tick(1/60,cmd);return this.state();},drive(n){for(let i=0;i<n&&!race.finished;i++){const c=race.player;let q=trackPoint(mod(c.p+.012,1));let a=angleDiff(Math.atan2(q.y-c.y,q.x-c.x),c.a);r39Tick(1/60,{steer:Math.abs(a)>.035?Math.sign(a):0,reverse:false,turbo:false});}return this.state();},transcript(){return race.r39.rec.finish();},result(){return race.trialSession.result();}};
'''
def script(m):
 name=m[1].split('?')[0];source=(root/name).read_text()
 if name=='js/06-game-legacy.js':
  marker='onlineWire();worldInit();window.TTRCircuitVisuals?.toastReady.then'
  assert source.count(marker)==1
  source=source.replace(marker,HOOK+marker,1)
 return '<script>'+source.replace('</script','<\\/script')+'</script>'
html=re.sub(r'<script\b[^>]*\bsrc=["\']([^"\']+)["\'][^>]*>\s*</script>',script,html)
html=re.sub(r'<link\b[^>]*\bhref=["\']([^"\']+\.css(?:\?[^"\']*)?)["\'][^>]*>',lambda m:'<style>'+ (root/m[1].split('?')[0]).read_text()+'</style>',html)
shim='''<script>const r39Storage=new Map([['ttr_lang','it'],['ttr_r24_tutorial_v1','seen']]);Object.defineProperty(window,'localStorage',{value:{getItem:k=>r39Storage.get(k)??null,setItem:(k,v)=>r39Storage.set(k,String(v)),removeItem:k=>r39Storage.delete(k)}});Object.defineProperty(window,'sessionStorage',{value:{getItem:()=>null,setItem:()=>{},removeItem:()=>{}}});window.requestAnimationFrame=()=>0;window.cancelAnimationFrame=()=>{};</script>'''
html=html.replace('</head>',shim+'</head>',1)
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.environ.get('CHROMIUM','/usr/bin/chromium'),args=['--no-sandbox','--disable-dev-shm-usage','--autoplay-policy=no-user-gesture-required']);
 def page(w=956,h=440):
  page=b.new_page(viewport={'width':w,'height':h});errors=[];page.route('**/*',lambda route:route.abort());page.on('pageerror',lambda e: errors.append(str(e)));page.set_content(html,wait_until='domcontentloaded',timeout=20000);assert not errors,errors;assert page.evaluate('!!window.__R39QA');return page,errors
 if '--validate' in sys.argv:
  # Only the trusted build is loaded. Caller supplies commands, never scripts/poses.
  v=json.load(sys.stdin);pp,errors=page();pp.evaluate('v=>__R39QA.start(v.track,v.car)',v)
  result=pp.evaluate("""v=>{let total=0;for(const [n,steer,reverse,turbo] of v.runs){const s=__R39QA.step({steer,reverse:!!reverse,turbo:!!turbo},n);total+=n;if(s.ticks!==total||s.done&&total!==v.ticks)return null;}const s=__R39QA.state(),r=__R39QA.result();return s.done&&s.laps===3&&s.ticks===v.ticks&&r?.ghost?{ms:Math.round(r.total*1000),ghost:r.ghost}:null;}""",v)
  if errors or not result:raise RuntimeError('Invalid or incomplete simulation')
  if '--verify-twice' in sys.argv:
   pp2,errors2=page(667,375);pp2.evaluate('v=>__R39QA.start(v.track,v.car)',v)
   result2=pp2.evaluate("""v=>{let total=0;for(const [n,steer,reverse,turbo] of v.runs){const s=__R39QA.step({steer,reverse:!!reverse,turbo:!!turbo},n);total+=n;if(s.ticks!==total||s.done&&total!==v.ticks)return null;}const s=__R39QA.state(),r=__R39QA.result();return s.done&&s.laps===3&&s.ticks===v.ticks&&r?.ghost?{ms:Math.round(r.total*1000),ghost:r.ghost}:null;}""",v)
   if errors2 or result!=result2:raise RuntimeError('Non-deterministic replay')
   pp2.close()
  print(json.dumps(result,separators=(',',':')),flush=True);b.close();sys.exit(0)
 # Start from independently initialized pages at two supported landscape resolutions.
 a,ea=page();z,ez=page(667,375)
 states=[]
 for pp in [a,z]:
  pp.evaluate("__R39QA.start('colazione-turbo','scatto')")
  pp.evaluate('__R39QA.step({steer:0,reverse:false,turbo:false},180)')
  pp.evaluate('__R39QA.step({steer:1,reverse:false,turbo:true},1)')
  states.append(pp.evaluate('__R39QA.step({steer:-1,reverse:false,turbo:false},120)'))
 assert states[0]==states[1],states
 assert a.evaluate('__R39QA.transcript()')==z.evaluate('__R39QA.transcript()')
 assert states[0]['ticks']==301 and states[0]['t']>5
 print('PASS: identical real trial state after 301 input ticks across two viewport sizes',states[0],flush=True)
 assert not ea and not ez,(ea,ez)
 # Optional full lap driver generates only legal player commands via the same adapter.
 if '--race' in sys.argv:
  pp,errs=page();pp.evaluate("__R39QA.start('colazione-turbo','scatto')")
  for i in range(60):
   s=pp.evaluate('__R39QA.drive(600)');print('tick',i,s,flush=True)
   if s['done']:break
  if s['done'] and s['laps']==3:
   data=pp.evaluate('__R39QA.transcript()');result=pp.evaluate('__R39QA.result()');assert result and data
   target,errors=page();target.evaluate("__R39QA.start('colazione-turbo','scatto')")
   other=target.evaluate('d=>{for(const [n,steer,reverse,turbo] of JSON.parse(d).runs)__R39QA.step({steer,reverse:!!reverse,turbo:!!turbo},n);return __R39QA.result()}',data)
   assert result==other and not errors and not errs
   print('PASS: complete 3-lap actual engine replay',result['total'],flush=True)
   if os.environ.get('TTR_FIXTURE'):Path(os.environ['TTR_FIXTURE']).write_text(data)
  else:raise RuntimeError('Test driver did not complete three laps; no deterministic end-to-end pass claimed')
 b.close()
