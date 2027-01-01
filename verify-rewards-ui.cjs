'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),{test}=require('node:test');
const wait=()=>new Promise(r=>setTimeout(r,5));
class Elem{
 constructor(tag){this.tagName=tag;this.children=[];this.style={};this.dataset={};this.attrs={};this.events={};this.disabled=false;this.hidden=false;this.className='';this._text='';this.classList={add:(...c)=>this.className=[...new Set([...this.className.split(' '),...c])].join(' '),remove:c=>this.className=this.className.split(' ').filter(x=>x!==c).join(' '),toggle:(c,on)=>{if(on)this.classList.add(c);else this.classList.remove(c);return on;}};}
 get textContent(){return this._text+this.children.map(x=>x.textContent).join('');}set textContent(v){this._text=String(v??'');this.replaceChildren();}
 get parentElement(){return this.parent;}get options(){return this.children;}
 get isConnected(){return this.tagName==='body'||!!this.parent?.isConnected;}
 append(...nodes){for(const x of nodes){x.parent=this;this.children.push(x);}}prepend(x){x.parent=this;this.children.unshift(x);}
 insertBefore(x,b){const i=this.children.indexOf(b);x.parent=this;this.children.splice(i<0?this.children.length:i,0,x);}
 replaceChildren(...n){for(const x of this.children)x.parent=null;this.children=[];this.append(...n);}
 remove(){if(this.parent){this.parent.children=this.parent.children.filter(x=>x!==this);this.parent=null;}}
 replaceWith(x){if(this.parent){this.parent.insertBefore(x,this);this.remove();}}
 setAttribute(k,v){this.attrs[k]=v;}addEventListener(k,f){this.events[k]=f;}focus(){}getContext(){return {drawImage(){},clearRect(){}};}
 querySelector(q){return find(this,x=>x.tagName===q);}
}
function find(root,fn){if(fn(root))return root;for(const x of root.children){const y=find(x,fn);if(y)return y;}return null;}
function all(root,fn){return [...(fn(root)?[root]:[]),...root.children.flatMap(x=>all(x,fn))];}
async function fixture(dir,tier){
 const body=new Elem('body'),C=require('./site/js/r45-reward-catalog.js');const P={id:'fixture',season:1,rewards:C.effects.filter(x=>x.season===1).map(x=>x.id),cosmetic:{effects:{}}};let opens=0,audio=[],times=0;const key={common:'fx-common-1',rare:'fx-rare-1',epic:'fx-epic-1',legendary:'fx-legendary-1'}[tier];
 const status=()=>({chests:opens?0:1,next:opens?null:'fixture',nextTier:'elite',nextSeason:1,season:1,owned:P.rewards,counts:{elite:1},exchange:{balance:1000,racePoints:[25,18,15,12,10,8,6,4],prices:{standard:100,rare:250,elite:500},points:{common:25,rare:40,epic:80,legendary:150}},odds:{standard:{common:55,rare:30,epic:12,legendary:3},rare:{rare:85,epic:12,legendary:3},elite:{epic:95,legendary:5}},missions:{daily:3,weekly:18},modes:{race:{played:1,points:100,podiums:1,clean:1,featured:'scatto'},elimination:{played:2,points:180,podiums:2,wins:1,featured:'tuono'}}});
 const document={body,createElement:t=>new Elem(t),currentScript:{src:'http://localhost/'+dir+'/js/r45-rewards-art.js'}};
 class Img extends Elem{constructor(){super('img');this.complete=true;this.naturalWidth=768;this.naturalHeight=252;}set src(v){this._src=v;setTimeout(()=>this.onload?.(),0);}get src(){return this._src;}}
 const ctx=vm.createContext({document,Image:Img,URL,location:{hostname:'localhost'},localStorage:{},setTimeout,clearTimeout,matchMedia:()=>({matches:false}),requestAnimationFrame:f=>setTimeout(()=>f(times+=100),0),innerWidth:844,console,TTRR45RewardCatalog:C,TTRI18N:{ui:x=>x},TTRR37Livery:{accept:()=>true,effect:()=>null},TTRR31Cloud:{create:()=>({hasSession:()=>true,call:async(a,arg)=>{if(a==='profile')return P;if(a==='rewards/status')return status();if(a==='rewards/open'){opens++;return {skin:key,alreadyOwned:true,pointsEarned:{common:25,rare:40,epic:80,legendary:150}[tier]};}if(a==='rewards/equip'){P.cosmetic.effects[arg.kind]=arg.id;return P;}throw Error(a);}})},TTRSound:{unlock(){},preloadRewardCues(){},playRewardCue:t=>audio.push(t),stopRewardCue(){}}});
 ctx.window=ctx;for(const f of ['r45-rewards-art.js','r45-rewards-ui.js'])vm.runInContext(fs.readFileSync(dir+'/js/'+f,'utf8'),ctx);
 const button=label=>find(body,x=>x.tagName==='button'&&x.textContent===label);
 await ctx.TTRR45Rewards.open(()=>{});assert(button('APRI CASSA'));assert(body.textContent.includes('PS dalle gare classificate completate'));
 button('COLLEZIONE EFFETTI').onclick();await wait();assert(all(body,x=>x.className==='ttr-reward-preview-art').length===10);assert(find(body,x=>x.className.includes('rc55-single-page')));assert(!find(body,x=>x.className.split(' ').includes('rc55-locked')));
 const selector=find(body,x=>x.tagName==='select'&&x.attrs['aria-label']==='CATEGORIA');assert(selector);selector.value='banner';selector.events.change();assert(body.textContent.includes('Bandiera a scacchi'));assert(all(body,x=>x.className==='ttr-reward-preview-art').length===4);
 button('INDIETRO').onclick();await wait();await button('APRI CASSA').onclick();for(let i=0;i<60&&!button('CONTINUA')||i<60&&button('CONTINUA')?.disabled;i++)await wait();
 assert(button('CONTINUA')&&!button('CONTINUA').disabled);assert(body.textContent.includes(C.byId(key).name));assert(body.textContent.includes('Doppione'));assert.deepEqual(audio,[tier]);assert.equal(opens,1);
 button('CONTINUA').onclick();await wait();assert(button('APRI CASSA').disabled);
 const portrait=new Elem('span');ctx.TTRRewardArt.decorate(portrait,{banner:'fx-common-banner-s1',frame:'fx-legendary-7',emblem:'fx-legendary-emblem-s1'});assert(portrait.style.backgroundImage.includes('fx-common-banner-s1'));assert.equal(portrait.children.length,2);
}
for(const dir of ['site','site/lab-r22d'])for(const tier of ['common','rare','epic','legendary'])test(dir+' real JS UI: collection, reveal '+tier+', duplicate, continue and portrait',()=>fixture(dir,tier));
test('Native actual trail function: atlas cache, 8 meshes max, unknown and unloaded fallback, disposal',()=>{
 const s=fs.readFileSync('site/assets/palco3d/palco3d.js','utf8'),a=s.indexOf('const rewardPlanes=[]'),b=s.indexOf('function ee(W,te,de)',a);
 let nodes=[],disposed=0,maps=0;
 const vec=()=>({x:0,y:0,z:0,set(){return this;},applyQuaternion(q){assert.ok(q,'turned with the car');return this;}});class Texture{constructor(){this.offset=vec();this.repeat=vec();maps++;}dispose(){disposed++;}}
 class Geo{rotateX(){return this;}dispose(){disposed++;}}class Mat{constructor(v){Object.assign(this,v);}dispose(){disposed++;}}class Mesh{constructor(geometry,material){Object.assign(this,{geometry,material,quaternion:{},position:vec(),rotation:vec(),scale:vec()});}}
 const c=vm.createContext({TTRRewardArt:{supported:x=>x?.season===1,peek:id=>id.startsWith('missing')?null:{id},frame:()=>4},Tn:Texture,cn:'srgb',ai:1006,On:1003,xe:Mesh,tt:Geo,je:Mat,i:{add:x=>nodes.push(x),remove:x=>nodes=nodes.filter(n=>n!==x)},me:x=>x,Math});
 vm.runInContext(s.slice(a,b),c);
 const make=id=>({c:{r45Effects:{trail:{id,season:1}}},lungo:1,largo:.7,ra:0,rx:0,rh:0,rz:0,turbo:1});
 for(let k=0;k<8;k++)assert(c.rewardTrail(make('fx-common-1'),0,k));assert.equal(nodes.length,8);assert.equal(maps,1);
 assert(!c.rewardTrail(make('fx-common-1'),0,8));assert(!c.rewardTrail(make('missing'),0,0));assert(!c.rewardTrail({c:{}},0,0));
 c.clearRewardPlanes();assert(nodes.every(x=>!x.visible));c.releaseRewardPlanes();assert.equal(nodes.length,0);assert.equal(disposed,17);
});
