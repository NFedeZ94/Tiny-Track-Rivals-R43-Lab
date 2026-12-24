'use strict';
// A page that is not there: what the files of the site ask of a browser, answered with nothing. The race of the 3D circuits online runs in here.
// It is the same stand-in of the Career replay (r45-career-replay.cjs), which stays as it is because it certifies races: each has its own copy.
const vm=require('node:vm');

// Just enough of a browser for the files to load. Nothing is drawn, heard, stored or sent.
const nothing=()=>{},never=()=>new Promise(nothing);
const METHODS=['addEventListener','removeEventListener','setAttribute','removeAttribute','append','prepend','before','after','replaceChildren',
 'replaceWith','remove','blur','focus','click','insertAdjacentHTML','insertAdjacentElement','scrollTo','scrollIntoView','showModal','close',
 'toggleAttribute','setPointerCapture','releasePointerCapture','toBlob','pause','load'];
const pixels=(w,h)=>({data:new Uint8ClampedArray(4),width:w||1,height:h||1});
const brush=new Proxy({},{set:()=>true,get:(_,k)=>k==='createImageData'||k==='getImageData'?pixels:k==='measureText'?()=>({width:10})
 :/^create/.test(String(k))?()=>({addColorStop:nothing,setTransform:nothing}):nothing});
function element(tag='div'){
 const box={left:0,top:0,right:0,bottom:0,width:0,height:0,x:0,y:0};
 const e={tagName:String(tag).toUpperCase(),style:{setProperty:nothing,removeProperty:nothing},dataset:{},hidden:true,innerHTML:'',textContent:'',
  value:'',width:1,height:1,children:[],childNodes:[],options:[],selectedOptions:[],files:[],firstChild:null,
  classList:{add:nothing,remove:nothing,toggle:nothing,contains:()=>false},getContext:()=>brush,getAttribute:()=>null,hasAttribute:()=>false,
  appendChild:x=>x,insertBefore:x=>x,removeChild:x=>x,cloneNode:()=>element(tag),querySelectorAll:()=>[],matches:()=>false,contains:()=>false,
  getBoundingClientRect:()=>box,animate:()=>({cancel:nothing,finished:never()}),toDataURL:()=>'',play:never,decode:never};
 for(const m of METHODS)e[m]=nothing;
 e.parentElement=e;e.parentNode=e;e.querySelector=()=>e;e.closest=()=>e;return e;
}
function browser(view){
 const byId=new Map(),find=id=>byId.get(id)||byId.set(id,element()).get(id);
 const document={body:element('body'),head:element('head'),documentElement:element('html'),hidden:false,visibilityState:'visible',
  readyState:'complete',cookie:'',currentScript:null,fonts:{ready:never(),load:never},getElementById:find,createElement:element,
  createElementNS:(_,tag)=>element(tag),createTextNode:()=>element('#text'),createDocumentFragment:()=>element('#fragment'),
  querySelector:()=>element(),querySelectorAll:()=>[],addEventListener:nothing,removeEventListener:nothing,hasFocus:()=>true};
 const store=new Map([['ttr_lang','it'],['ttr_perf','0']]);
 const storage={getItem:k=>store.get(k)??null,setItem:(k,v)=>store.set(k,String(v)),removeItem:k=>store.delete(k),key:()=>null,length:0};
 class Watcher{observe(){}disconnect(){}}
 class Picture{constructor(){Object.assign(this,element('img'),{complete:false,naturalWidth:0,naturalHeight:0});}}
 class Shape{}for(const m of ['moveTo','lineTo','arc','arcTo','ellipse','closePath','bezierCurveTo','quadraticCurveTo','rect','roundRect','addPath'])
  Shape.prototype[m]=nothing;
 class Notice{constructor(type,o){this.type=type;this.detail=o?.detail;}}
 const page=vm.createContext({document,console:{log:nothing,warn:nothing,error:nothing,info:nothing,debug:nothing},innerWidth:view.w,
  innerHeight:view.h,devicePixelRatio:1,screen:{width:view.w,height:view.h,orientation:{addEventListener:nothing}},localStorage:storage,
  sessionStorage:storage,navigator:{userAgent:'pageless',language:'it',languages:['it'],onLine:false,maxTouchPoints:0,vibrate:nothing,
   getGamepads:()=>[]},
  location:{href:'http://localhost/',origin:'http://localhost',search:'',hash:'',pathname:'/',protocol:'http:',hostname:'localhost'},
  history:{replaceState:nothing,pushState:nothing},addEventListener:nothing,removeEventListener:nothing,dispatchEvent:()=>true,
  requestAnimationFrame:()=>0,cancelAnimationFrame:nothing,setTimeout:()=>0,clearTimeout:nothing,setInterval:()=>0,clearInterval:nothing,
  queueMicrotask:nothing,fetch:never,matchMedia:()=>({matches:false,addEventListener:nothing,addListener:nothing}),
  getComputedStyle:()=>new Proxy({},{get:()=>''}),performance:{now:()=>0,mark:nothing,measure:nothing},Image:Picture,Audio:Picture,Path2D:Shape,
  OffscreenCanvas:class{constructor(){return element('canvas');}},MutationObserver:Watcher,ResizeObserver:Watcher,IntersectionObserver:Watcher,
  CustomEvent:Notice,Event:Notice,WebSocket:class{},Worker:class{},Blob:class{},HTMLElement:class{},Element:class{},Node:class{},URL,
  URLSearchParams,TextEncoder,TextDecoder},{codeGeneration:{strings:false,wasm:false}});
 for(const name of ['window','self','top','parent'])page[name]=page;
 document.defaultView=page;return page;
}
module.exports={browser};
