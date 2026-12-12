#!/usr/bin/env python3
"""Exercise the assembled client engine without a network or public debug hooks.
Inlined HTML is for QA only; visual asset loading, PWA and networking are not tested here.
"""
from pathlib import Path
from playwright.sync_api import sync_playwright
import re,sys,json,hashlib,os
root=Path(sys.argv[1]);html=(root/'index.html').read_text()
HOOK='''window.__R39QA={start(track,car){if(race)mainMenu();r39Pending={track,car};selectedCar=profiles.findIndex(p=>p.id===car);selectedTrackId=track;initRace('trial');if(!race?.r39)throw Error('Trial start failed');while(race.countdown>0)update(1/60,false);return this.state();},state(){const c=race.player;return {x:c.x,y:c.y,a:c.a,speed:c.speed,p:c.p,laps:c.lapsCompleted,t:race.time,done:race.finished,respawns:c.shortcutRespawns||0,ticks:race.r39.rec.ticks()};},step(cmd,n=1){for(let i=0;i<n&&!race.finished;i++)r39Tick(1/60,cmd);return this.state();},drive(n){for(let i=0;i<n&&!race.finished;i++){const c=race.player;let q=trackPoint(mod(c.p+.012,1));if(race.trackId==='laundry-slide'&&Math.abs(q.y-2050)<30&&q.x>1700&&q.x<2460){q={...q,y:q.y-80*Math.min(1,(q.x-1700)/230,(2460-q.x)/180)};}let a=angleDiff(Math.atan2(q.y-c.y,q.x-c.x),c.a);r39Tick(1/60,{steer:Math.abs(a)>.035?Math.sign(a):0,reverse:false,turbo:false});}return this.state();},transcript(){return race.r39.rec.finish();},result(){return race.trialSession.result();}};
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
  print(json.dumps(result,separators=(',',':')),flush=True);b.close();sys.exit(0)
 # Real engine matrix; each trial uses fresh pages and legal steering only.
 out=Path(sys.argv[2]);out.mkdir(parents=True,exist_ok=True)
 pairs=[('colazione-turbo','scatto'),('colazione-turbo','tuono'),('colazione-turbo','polvere'),('box-di-biliardo','scatto'),('desk-drift','scatto'),('bagno-sprint','scatto'),('garage-grid','scatto'),('giardino-mini-gp','scatto'),('market-rush','scatto'),('sofa-loop','scatto'),('playroom-panic','scatto'),('laundry-slide','scatto'),('terrazza-veloce','scatto'),('lab-finale','scatto')]
 report=[]
 for track,car in pairs:
  pp=target=None
  try:
   pp,errs=page(); pp.evaluate('v=>__R39QA.start(v.track,v.car)',dict(track=track,car=car))
   for i in range(60):
    s=pp.evaluate('__R39QA.drive(600)')
    if s['done']:break
   if not s['done'] or s['laps']!=3:raise RuntimeError('QA driver did not complete: '+str(s))
   data=pp.evaluate('__R39QA.transcript()');result=pp.evaluate('__R39QA.result()');assert result and data and not errs
   target,errors=page(667,375);target.evaluate('v=>__R39QA.start(v.track,v.car)',dict(track=track,car=car))
   other=target.evaluate('d=>{for(const [n,steer,reverse,turbo] of JSON.parse(d).runs)__R39QA.step({steer,reverse:!!reverse,turbo:!!turbo},n);return __R39QA.result()}',data)
   assert result==other and not errors
   size=target.evaluate('r=>TTRR39Ghost.encode(r.ghost,{track:r.trackId,car:r.carId,version:TTRR39Ghost.VERSION},Math.round(r.total*1000)).length',result)
   (out/(track+'_'+car+'.json')).write_text(data)
   row=dict(track=track,car=car,status='PASS',ticks=s['ticks'],ms=round(result['total']*1000),respawns=s['respawns'],bytes=size)
  except Exception as e:row=dict(track=track,car=car,status='NOT_CERTIFIED',reason=str(e)[:800])
  finally:
   if pp:pp.close()
   if target:target.close()
  report.append(row);print(json.dumps(row),flush=True);(out/'matrix.json').write_text(json.dumps(report,indent=2))
 b.close()
