#!/usr/bin/env python3
# Actual assembled client, no sockets or asset loading. Verify language at UI construction time.
from pathlib import Path
from playwright.sync_api import sync_playwright
import re,sys,os,csv
root=Path(sys.argv[1]);pkg=Path(__file__).parent.parent;html=(root/'index.html').read_text()
rows={r['it']:r for f in ['r42-locales.tsv','r41-locales.tsv'] for r in csv.DictReader((pkg/f).open(),delimiter='\t')}
lessons={r['id']:r for r in csv.DictReader((pkg/'r41-lessons.tsv').open(),delimiter='\t')}
def script(m):return '<script>'+(root/m[1].split('?')[0]).read_text().replace('</script','<\\/script')+'</script>'
html=re.sub(r'<script\b[^>]*\bsrc=["\']([^"\']+)["\'][^>]*>\s*</script>',script,html)
html=re.sub(r'<link\b[^>]*\bhref=["\']([^"\']+\.css(?:\?[^"\']*)?)["\'][^>]*>',lambda m:'<style>'+ (root/m[1].split('?')[0]).read_text()+'</style>',html)
shim='''<script>const storage=new Map([['ttr_lang','it'],['ttr_r24_tutorial_v1','seen'],['ttr_r24_profile_draft_v1',JSON.stringify({name:'SALVA',avatar:0})]]);Object.defineProperty(window,'localStorage',{value:{getItem:k=>storage.get(k)??null,setItem:(k,v)=>storage.set(k,String(v)),removeItem:k=>storage.delete(k)}});Object.defineProperty(window,'sessionStorage',{value:{getItem:()=>null,setItem:()=>{},removeItem:()=>{}}});window.requestAnimationFrame=()=>0;window.cancelAnimationFrame=()=>{};</script>''';html=html.replace('</head>',shim+'</head>',1)
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.environ.get('CHROMIUM','/usr/bin/chromium'),args=['--no-sandbox','--disable-dev-shm-usage']);
 for w,h in [(956,440),(667,375)]:
  pp=b.new_page(viewport={'width':w,'height':h});errors=[];pp.route('**/*',lambda route:route.abort());pp.on('pageerror',lambda e:errors.append(str(e)));pp.set_content(html,wait_until='domcontentloaded',timeout=20000);assert not errors,errors
  for lang in ['it','en','es','fr','de','pt']:
   pp.evaluate('l=>TTRI18N.setLang(l)',lang)
   pp.evaluate('TTRCareer.open()');assert pp.locator('#careerScreen h2').text_content()==rows['CARRIERA'][lang]
   pp.evaluate("document.querySelector('#careerScreen [data-action=missions]').click()")
   assert pp.locator('#careerScreen h2').text_content()==rows['MISSIONI'][lang]
   actual=pp.locator('#careerScreen .c19-mission-list article').all_text_contents();assert len(actual)==40
   assert rows['Vinci la gara'][lang] in actual[0],actual[0]
   assert rows['Raggiungi {n} medaglie'][lang].replace('{n}','9') in actual[36],actual[36]
   expected=pp.evaluate("TTRCareerCore.missions.flatMap(x=>x.slice(0,2)).map(x=>TTRI18N.ui(x))")
   assert all(any(e in item for item in actual) for e in expected),expected
   pp.evaluate('TTRCareer.close()');assert not errors,errors
   print('PASS',w,h,lang,'career menus and missions',flush=True)
  pp.close()
 b.close()
