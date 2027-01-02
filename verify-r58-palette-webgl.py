"""Actual native WebGL Mini Behemoth S13.1 paint parity at current 50° race camera.
Optional: CHROMIUM_BIN=/usr/bin/chromium python verify-r53-s131-webgl.py OUTPUT_DIR
Completely local and synthetic; no production requests or accounts.
"""
from pathlib import Path
import base64,io,json,os,re,sys
from PIL import Image,ImageDraw
from playwright.sync_api import sync_playwright
import numpy as np
root=Path(__file__).resolve().parent;out=Path(sys.argv[1]);out.mkdir(parents=True,exist_ok=True)
src=(root/'site/assets/palco3d/palco3d.js').read_text();hook="""
window.s8Model=async (payload,id,az,color)=>{
 const canvas=document.createElement('canvas'),r=new Ll({canvas,alpha:true,antialias:true,stencil:true,preserveDrawingBuffer:true});r.setSize(280,210,false);r.setClearColor(0,0);r.setPixelRatio(1);r.outputColorSpace=br;
 const S=new eo,C={scena:{}},s={S,C,strada:'#c8c0ab'},g=await oo(id,"assets/palco3d/auto/","r58-palette-test"),t=color?Dm(g,'#000000',color,id):g,car=Um(s,t,1);car.userData.ombra.visible=false;ttrSyncNativeCarMaterials(s);
 S.add(new jl('#ffffff','#7789ae',1.45));const l=new ql('#fff7e6',2.2),l2=new ql('#a4c8ff',1.0);l.position.set(3,8,5);l2.position.set(-4,3,-4);S.add(l,l2);
 const camera=new Qa(-1.32,1.32,.99,-.99,.01,100),ee=Math.PI/180*(az===1.35?22:50);camera.position.set(8*Math.cos(az)*Math.cos(ee),.32+8*Math.sin(ee),8*Math.sin(az)*Math.cos(ee));camera.lookAt(0,.32,0);camera.updateProjectionMatrix();r.render(S,camera);
 const ret={img:canvas.toDataURL('image/png'),triangles:r.info.render.triangles,calls:r.info.render.calls,bounds:g.boundingBox.max.clone().sub(g.boundingBox.min).toArray(),wheelAnchors:g.userData.ruote,side:car.userData.corpo.material.map(m=>m.side),flameUV:g.attributes.ttrS131UV?.count,textureKey:t.userData.flame,textureCount:g.userData.flameTextures?.size,outline:car.children[1].visible&&car.children[1].material.uniforms.s.value===.00175,tinted:color?t!==g:true,geometryShared:t.attributes.position===g.attributes.position&&t.index===g.index};r.dispose();r.forceContextLoss();return ret;
};""";src=src[:src.index('hgInstall(Ps);')]+hook+'})();'
models={"behemoth":[None,"#e8452e","#2f8bdf","#f78224","#f5eff0","#a930e5","#414856","#eb3d93","#d6a53d"],"apex":[None,"#192f72","#ff7814","#444958","#ff80bc","#006950","#249bd2","#ee1824","#d5a338"]};angles=[.65,-2.4,1.35];stats=[]
contact=Image.new('RGB',(280*5,235*4),'#e7e5df');draw=ImageDraw.Draw(contact)
with sync_playwright() as pw:
 browser=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_BIN'),headless=True,args=['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage']);page=browser.new_page();page.set_default_timeout(120000);errors=[];page.on('pageerror',lambda e:errors.append(str(e)));page.route('http://roster.local/**',lambda route:route.fulfill(path=str(root/'site'/route.request.url.split('roster.local/',1)[1].split('?',1)[0])) if '/assets/' in route.request.url else route.fulfill(status=200,content_type='text/html',body='<html><body></body></html>'));page.goto('http://roster.local/');
 names=re.findall(r'<script[^>]*src="([^"?]+)',(root/'site/index.html').read_text())
 for name in names:
  if re.match(r'js/(steady-math|01-core|06c-|06b-|07b-|15|16|17-bagno|17b-|17c-|19-environment|20-garage|27|28-market|29|30-|30b-|37-r29|70|colazione-c3|box-b1)',name):page.add_script_tag(content=(root/'site'/name).read_text())
 page.add_script_tag(content=src)
 for modelIdx,(id,colors) in enumerate(models.items()):
  payload=base64.b64encode((root/f'site/assets/palco3d/auto/{id}.bin').read_bytes()).decode()
  for i,angle in enumerate(angles):
   alpha=None;base=None;seen=set()
   for j,color in enumerate(colors):
    rec=page.evaluate('args=>s8Model(...args)',[payload,id,angle,color]);im=Image.open(io.BytesIO(base64.b64decode(rec.pop('img').split(',',1)[1]))).convert('RGBA');arr=np.array(im);b=im.getbbox();assert b and min(b[0],b[1],280-b[2],210-b[3])>=1,b
    if id=="behemoth":assert rec["textureCount"]==9 and rec["flameUV"]==48147 and rec["textureKey"]==(color[1:] if color else "69c518")
    assert rec["outline"] and rec["tinted"] and rec["geometryShared"],rec
    assert len(rec['wheelAnchors'])==4 and all(abs(x['a'])>.1 and abs(x['b'])>.1 for x in rec['wheelAnchors']),rec
    if alpha is None:alpha=arr[:,:,3].copy();base=arr.copy()
    else:assert np.array_equal(alpha,arr[:,:,3]),(angle,color,'alpha mismatch')
    rgb=arr[:,:,:3][arr[:,:,3]>200];h=hash(rgb.tobytes());assert h not in seen;seen.add(h)
    rec.update(id=id,color=color,angle=angle,bbox=b);stats.append(rec)
    if i==0:contact.paste(im,((j%5)*280,(j//5+modelIdx*2)*235),im);draw.text(((j%5)*280+5,(j//5+modelIdx*2)*235+211),color or 'original',fill='#000')
   print(id,'22 degree detail' if angle==1.35 else '50 degree race',angle,'nine paints, shape alpha invariant',flush=True)
 assert not errors,errors;browser.close()
contact.save(out/'native-50-contact.jpg',quality=93);(out/'native-50.json').write_text(json.dumps(stats,indent=2));print('PASS: 54 actual WebGL draws, 8 normal paints plus gold per model; all shape alpha exactly constant, wheel anchors and outline retained')
