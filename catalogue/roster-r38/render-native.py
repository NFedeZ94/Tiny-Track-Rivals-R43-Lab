"""Generate candidate atlases offline with actual release Hx/Um/Ll renderer.
Requires local Chromium + Playwright, no network and no production changes."""
import base64,colorsys,io,json,pathlib,os,sys,re
from PIL import Image,ImageDraw
from playwright.sync_api import sync_playwright
out=pathlib.Path(__file__).resolve().parent
root=out.parents[1]
atlas=out/'atlases';atlas.mkdir(exist_ok=True)
qa=json.loads((out/'native-qa.json').read_text())
colors=['base','color1','color2','color3','color4','color5','color6','color7','gold']
targets=['','356ad9','da3c43','42bc69','f1f0eb','a94de3','414856','28c5d5','f5ca40']
def palette(row):
 base=tuple(next(rgb for name,rgb in row['paint'] if 'scuolabus' in name or 'Giallo cava' in name))
 maps={}
 for key,target in zip(colors,targets):
  table={}
  for name,rgb in row['paint']:
   if not target:dst=rgb
   else:
    # Preserve material-relative luminance, contrast and saturation;
    # only explicitly paintable materials participate.
    tr=tuple(int(target[i:i+2],16)/255 for i in [0,2,4]);th,ts,tv=colorsys.rgb_to_hsv(*tr);h,s,v=colorsys.rgb_to_hsv(*(x/255 for x in rgb));bh,bs,bv=colorsys.rgb_to_hsv(*(x/255 for x in base))
    dst=[round(x*255) for x in colorsys.hsv_to_rgb((th+h-bh)%1,max(0,min(1,ts*s/bs)),min(1,tv*v/bv))]
   table[','.join(map(str,rgb))]=dst
  maps[key]=table
 return maps
hook="""window.stageRender=async function(payload,id,map,w,h,elev,n,dist,center,start=0){
 const canvas=document.createElement('canvas'),r=new Ll({canvas,alpha:true,antialias:true,stencil:true,preserveDrawingBuffer:true});r.setSize(w,h,false);r.setClearColor(0,0);r.setPixelRatio(1);
 const S=new eo,C={scena:{}},s={S,C,strada:'#c8c0ab'};
 const raw=Uint8Array.from(atob(payload),x=>x.charCodeAt(0)),g=Hx(raw.buffer,id);
 const cr=g.userData.crudi,col=g.attributes.color.array,tmp=new _e;
 for(let k=0;k<cr.length;k+=4){if(cr[k+3]!==255)continue;let v=map[[cr[k],cr[k+1],cr[k+2]].join(',')];if(v){cr.set(v,k);Lm(col,k/4,cr,zm[0],tmp)}}
 const car=Um(s,g,1);car.userData.ombra.visible=false;
 S.add(new jl('#ffffff','#7789ae',2.2));const l=new ql('#ffffff',2.5),l2=new ql('#a4c8ff',1.2);l.position.set(3,8,5);l2.position.set(-4,3,-4);S.add(l,l2);
 const camera=new Qa(-dist*w/h/2,dist*w/h/2,dist/2,-dist/2,.01,100);
 let cols=n===32?8:n===1?1:12,rows=Math.ceil(n/cols),a=document.createElement('canvas');a.width=w*cols;a.height=h*rows;let ctx=a.getContext('2d');
 for(let i=0;i<n;i++){let az=start+(i/n)*Math.PI*2,ee=elev*Math.PI/180;camera.position.set(8*Math.cos(az)*Math.cos(ee),center+8*Math.sin(ee),8*Math.sin(az)*Math.cos(ee));camera.lookAt(0,center,0);camera.updateProjectionMatrix();r.render(S,camera);ctx.drawImage(canvas,(i%cols)*w,Math.floor(i/cols)*h)}
 const result=a.toDataURL('image/png');r.dispose();r.forceContextLoss();return result;
};"""
s=(root/'site/assets/palco3d/palco3d.js').read_text();p=s.index('hgInstall(Ps);');s=s[:p]+hook+'})();'
def decode(x):return Image.open(io.BytesIO(base64.b64decode(x.split(',',1)[1]))).convert('RGBA')
def validate(im,w,h,n):
 boxes=[];cols=im.width//w
 for k in range(n):
  b=im.crop((k%cols*w,k//cols*h,(k%cols+1)*w,(k//cols+1)*h)).getchannel('A').getbbox()
  assert b and b[0]>0 and b[1]>0 and b[2]<w and b[3]<h,b
  boxes.append(b)
 return boxes
for row in qa:
 maps=palette(row);assert len(maps)==9
 for key,table in maps.items():
  assert all(len(v)==3 and all(0<=x<=255 for x in v) for v in table.values())
  if key=='base':assert all([int(x) for x in k.split(',')]==v for k,v in table.items())
 assert len({tuple(tuple(x) for x in table.values()) for table in maps.values()})==9
 (atlas/f"{row['id']}-palette.json").write_text(json.dumps(maps,indent=2)+'\n')
if '--palette-only' in sys.argv:
 print('PASS: two sets, 8 normal plus gold, original RGB exact, distinct maps');sys.exit(0)
with sync_playwright() as pw:
 browser=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_BIN'),headless=True,args=['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage'])
 page=browser.new_page();page.on('pageerror',lambda e:print('PAGEERROR',e,flush=True));page.set_default_timeout(120000);page.route('http://roster.local/**',lambda route:route.fulfill(status=200,content_type='text/html',body='<html><body></body></html>'));page.goto('http://roster.local/');names=re.findall(r'<script[^>]*src="([^"?]+)',(root/'site/index.html').read_text())
 for name in names:
  if re.match(r'js/(steady-math|01-core|06c-|06b-|07b-|15|16|17-bagno|17b-|17c-|19-environment|20-garage|27|28-market|29|30-|30b-|37-r29|70|colazione-c3|box-b1)',name):page.add_script_tag(content=(root/'site'/name).read_text())
 page.add_script_tag(content=s)
 result={}
 for row in qa:
  id=row['id'];payload=base64.b64encode((out/'native'/f'{id}.bin').read_bytes()).decode();maps=palette(row);(atlas/f'{id}-palette.json').write_text(json.dumps(maps,indent=2)+'\n')
  h=row['nativeBounds'][1][1]/8192;d={'race':(128,128,70,32,2.1,h*.5),'garage-hd':(256,192,22,192,1.8,h*.53),'garage-low':(128,96,22,192,1.8,h*.53),'result':(256,192,22,1,1.8,h*.53)}
  variants={};thumb=Image.new('RGB',(3*256,3*192),'#e6e9f2')
  for idx,key in enumerate(colors):
   def render(kind,variant=key):
    w,hh,elev,n,dist,c=d[kind];im=decode(page.evaluate("args=>stageRender(...args)",[payload,id,maps[variant],w,hh,elev,n,dist,c, -3.141592653589793/2 if kind=='race' else .65]));boxes=validate(im,w,hh,n);im.save(atlas/f'{id}-{kind}-{variant}.webp',lossless=True,method=4);return im,boxes
   a,boxes=render('race');variants[key]={'race':boxes};b,bboxes=render('result');variants[key]['result']=bboxes;thumb.paste(b,(idx%3*256,idx//3*192),b)
   if key in ['base','gold']:
    for kind in (['garage-hd','garage-low'] if key=='base' else ['garage-hd']):
     im,bb=render(kind);variants[key][kind]=bb
   print(id,key,'OK',flush=True)
  thumb.save(atlas/f'{id}-colors.jpg',quality=94)
  result[id]=variants
 (atlas/'qa-atlases.json').write_text(json.dumps(result)+'\n')
 browser.close()
