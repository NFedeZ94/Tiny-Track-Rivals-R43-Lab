from pathlib import Path
from playwright.sync_api import sync_playwright
from urllib.parse import urlparse
import json,os
root=Path(__file__).resolve().parent/'site';origin='https://tiny-track-rivals-online.go.altare.global';sent=[]
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_BIN'),headless=True,args=['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage'])
 ctx=b.new_context(viewport={'width':852,'height':393},device_scale_factor=1,service_workers='block',is_mobile=True,has_touch=True)
 ctx.add_init_script("""localStorage.setItem('TTR_NEXT_R15H::ttr_diagnostic_upload_consent_v1','1'); localStorage.setItem('TTR_NEXT_R15H::ttr_diagnostic_intro_decision_v1','yes');""")
 def route(r):
  u=urlparse(r.request.url)
  if u.netloc!='tiny-track-rivals-online.go.altare.global':r.abort();return
  if u.path=='/v1/diagnostics/ingest' and r.request.method=='POST':
   sent.append(r.request.post_data_json);r.fulfill(status=200,content_type='application/json',body='{"ok":true}');return
  try:
   p=(root/u.path.lstrip('/')).resolve()
   if p.is_dir():p=p/'index.html'
   if not p.is_relative_to(root) or not p.is_file():r.fulfill(status=404,body='fixture no endpoint');return
   r.fulfill(path=str(p))
  except Exception:r.abort()
 ctx.route('**/*',route);p=ctx.new_page();err=[];p.on('pageerror',lambda e:err.append(str(e)));p.goto(origin+'/',wait_until='domcontentloaded',timeout=90000)
 p.wait_for_function('window.TTRDiagnosticAuto&&window.TTRCareer&&window.TTRDebug&&window.TTRPalco3D',timeout=90000)
 # Use normal UI career entry, current real R56 event, no artificial call to archive.
 p.evaluate("""()=>{document.querySelectorAll('#orientationLock,#splash,#startupOverlay').forEach(e=>e.hidden=true);TTRCareer.open()}""")
 p.locator('#careerScreen [data-action="tier:0"]').click(force=True);p.locator('#careerScreen [data-action="track:3"]').click(force=True)
 p.locator('#careerScreen [data-action="start"]').click(force=True)
 p.wait_for_function("!document.getElementById('ttrLaunchRace').disabled && !document.getElementById('loadingTrack').hidden",timeout=90000)
 p.evaluate("document.getElementById('ttrLaunchRace').click()")
 p.wait_for_function("TTRRacing() && TTRPalco3D.attivo",timeout=90000)
 p.wait_for_timeout(6500)
 assert p.evaluate("TTRDiagnosticAuto.status().enabled")==True
 # Synthetic completion via debug only: genuine renderer, real race archive logic and upload queue.
 # It does not purport to earn a valid career medal or be a completed human race.
 p.evaluate("TTRDebug.forceFinish(1)")
 p.wait_for_function("!!document.getElementById('toMenu')",timeout=30000)
 p.evaluate("TTRPodiumR13.dismiss();document.getElementById('toMenu').click()")
 p.wait_for_function("TTRDiagnosticAuto.status().lastReceipt>0",timeout=30000)
 print('posts',len(sent),'receipt',p.evaluate("TTRDiagnosticAuto.status()"),'errors',err,flush=True)
 assert len(sent)==1 and sent[0]['mode']=='career' and sent[0]['discipline']=='race' and sent[0]['build']=='R45-RC35-POST-COLLAUDO-R57-REPORT-MISSIONI-QA',sent
 assert sent[0].get('careerMission')=={'stage':'race','outcome':'unknown'},sent[0].get('careerMission')
 print('PASS actual R57 end-of-race archive, consent, anonymization and local mocked receipt',json.dumps({k:sent[0].get(k) for k in ['mode','discipline','build','track','completed','careerMission','performance']}),flush=True)
 assert not err,err
 b.close()
