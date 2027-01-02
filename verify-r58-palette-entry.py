from pathlib import Path
from playwright.sync_api import sync_playwright
from urllib.parse import urlparse
import os,json
root=Path(__file__).resolve().parent/'site'
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_BIN','/tmp/chromium'),headless=True,args=['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage'])
 for url in ['https://ttr.local/','https://ttr.local/lab-r22d/']:
  ctx=b.new_context(viewport={'width':852,'height':393},device_scale_factor=1,service_workers='block',is_mobile=True,has_touch=True)
  def route(r):
   u=urlparse(r.request.url)
   if u.netloc!='ttr.local':r.abort();return
   p=(root/u.path.lstrip('/')).resolve()
   if p.is_dir():p=p/'index.html'
   if not p.is_relative_to(root) or not p.is_file():r.fulfill(status=404,body='fixture no endpoint');return
   r.fulfill(path=str(p))
  ctx.route('**/*',route);page=ctx.new_page();reqs=[];errors=[]
  page.on('request',lambda r:reqs.append(r.url));page.on('pageerror',lambda e:errors.append(str(e)))
  page.goto(url,wait_until='domcontentloaded',timeout=90000)
  page.wait_for_function('window.TTRArt70&&window.TTRResultVisuals&&window.TTRAssets',timeout=90000)
  result=page.evaluate("""async()=>{const keys=['behemoth_color3','apex_color6'];const load=await Promise.all(keys.map(k=>TTRArt70.load(k)));await TTRAssets.prepareResultPaints(['behemoth','apex']);return {colors:keys.map(k=>TTRResultVisuals.paintColor(k)),atlas:keys.map(k=>TTRArt70.peek(k)?.naturalWidth||TTRArt70.peek(k)?.width),load,results:['behemoth','apex'].map(k=>({complete:TTRAssets.images[k+'_resultPaints']?.complete,width:TTRAssets.images[k+'_resultPaints']?.naturalWidth}))}}""")
  assert result['colors']==['#f78224','#249bd2'],result
  assert result['load']==[True,True] and result['atlas']==[1024,1024],result
  assert all(r['complete'] and r['width']==768 for r in result['results']),result
  relevant=[r for r in reqs if any(k in r for k in ['behemoth_color3_70.webp','apex_color6_70.webp','behemoth-result-paints.webp','apex-result-paints.webp'])]
  assert all('/lab-r22d/assets/' not in s for s in relevant),relevant
  assert all('r58-palette' in s for s in relevant),relevant
  print(url, result, relevant, 'errors',errors,flush=True)
  ctx.close()
 b.close()
