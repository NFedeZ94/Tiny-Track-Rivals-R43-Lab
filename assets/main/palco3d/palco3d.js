/* Palco 3D di Tiny Track Rivals. Contiene three.js r170 (MIT). Sorgenti: 77cc0d82ae795f5540b3202f0b8caec04ca51b7ca8c1171be92e5f3280416e7c */
(()=>{/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Hd=2;var $f=0,Qf=1,rn=2;var la=2;var Wd=5,er=100,em=101,tm=102;var nm=200,im=201,rm=202,am=203,ec=204,tc=205,sm=206,om=207,lm=208,cm=209,hm=210,um=211,dm=212,pm=213,fm=214,mm=0,gm=1,vm=2,xm=3,_m=4,ym=5,Th=6,Mm=7;var Xd=300,Zr=301,Jr=302,nc=303,ic=304,Ao=306,zi=1e3,Wa=1001,rc=1002,_n=1003,bm=1004;var vs=1005;var Fn=1006,xl=1007;var Xr=1008;var ii=1009,jd=1010,qd=1011,Xa=1012,wh=1013,ir=1014,ei=1015,Ni=1016,Eh=1017,Ah=1018,Kr=1020,Yd=35902,Zd=1021,Jd=1022,ti=1023,Kd=1024,$d=1025,ja=1026,$r=1027,
Ch=1028,Rh=1029,Qd=1030,Ph=1031;var Ih=1033,Zs=33776,Js=33777,Ks=33778,$s=33779,ac=35840,sc=35841,oc=35842,lc=35843,cc=36196,hc=37492,uc=37496,dc=37808,pc=37809,fc=37810,mc=37811,gc=37812,
vc=37813,xc=37814,_c=37815,yc=37816,Mc=37817,bc=37818,Sc=37819,Tc=37820,wc=37821,Qs=36492,Ec=36494,Ac=36495,ep=36283,Cc=36284,Rc=36285,Pc=36286;var to=2300,Ic=2301,_l=2302,Ou=2400,Bu=2401,Fu=2402;var Wr="",Xt="srgb",Oi="srgb-linear",Co="linear",rt="srgb";var Er=7680,tp=7681;var np=517;var ip=519,Sm=512,Tm=513,wm=514,Em=515,Am=516,Cm=517,Rm=518,Pm=519,Lc=35044;var ku="300 es",Qr=2e3,no=2001,Ui=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=
[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(
t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){
if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let i=t.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(
this,e);e.target=null}}},Ht=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","\
18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","\
36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","\
54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","\
72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","\
90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","\
ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","\
cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","\
ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var eo=Math.PI/180,zc=180/Math.PI;function mi(){let n=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,i=4294967295*
Math.random()|0;return(Ht[255&n]+Ht[n>>8&255]+Ht[n>>16&255]+Ht[n>>24&255]+"-"+Ht[255&e]+Ht[e>>8&255]+"-"+Ht[e>>16&15|64]+Ht[e>>24&255]+"-"+Ht[63&t|128]+
Ht[t>>8&255]+"-"+Ht[t>>16&255]+Ht[t>>24&255]+Ht[255&i]+Ht[i>>8&255]+Ht[i>>16&255]+Ht[i>>24&255]).toLowerCase()}function Ot(n,e,t){return Math.max(e,Math.
min(t,n))}function Im(n,e){return(n%e+e)%e}function yl(n,e,t){return(1-t)*n+t*e}function Qn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:
return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.
max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function at(n,e){switch(e.constructor){case Float32Array:
return n;case Uint32Array:return Math.round(4294967295*n);case Uint16Array:return Math.round(65535*n);case Uint8Array:return Math.round(255*n);case Int32Array:
return Math.round(2147483647*n);case Int16Array:return Math.round(32767*n);case Int8Array:return Math.round(127*n);default:throw new Error("Invalid co\
mponent type.")}}var re=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.
y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.
y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){
switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.
y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.
x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.
x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.
x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.
y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){
return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.
min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.
length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){
return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.
x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.
x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(
this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.
sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Ot(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(
e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){
return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.
x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){
return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(
t),a=this.x-e.x,s=this.y-e.y;return this.x=a*i-s*r+e.x,this.y=a*r+s*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.
iterator](){yield this.x,yield this.y}},Be=class n{constructor(e,t,i,r,a,s,o,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&
this.set(e,t,i,r,a,s,o,l,c)}set(e,t,i,r,a,s,o,l,c){let h=this.elements;return h[0]=e,h[1]=r,h[2]=o,h[3]=t,h[4]=a,h[5]=l,h[6]=i,h[7]=s,h[8]=c,this}identity(){
return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=
i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),
this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,
e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,a=this.elements,s=i[0],o=i[3],l=i[6],c=i[1],
h=i[4],u=i[7],p=i[2],d=i[5],m=i[8],g=r[0],f=r[3],v=r[6],x=r[1],_=r[4],y=r[7],b=r[2],M=r[5],S=r[8];return a[0]=s*g+o*x+l*b,a[3]=s*f+o*_+l*M,a[6]=s*v+o*
y+l*S,a[1]=c*g+h*x+u*b,a[4]=c*f+h*_+u*M,a[7]=c*v+h*y+u*S,a[2]=p*g+d*x+m*b,a[5]=p*f+d*_+m*M,a[8]=p*v+d*y+m*S,this}multiplyScalar(e){let t=this.elements;
return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],
o=e[5],l=e[6],c=e[7],h=e[8];return t*s*h-t*o*c-i*a*h+i*o*l+r*a*c-r*s*l}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],
h=e[8],u=h*s-o*c,p=o*l-h*a,d=c*a-s*l,m=t*u+i*p+r*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/m;return e[0]=u*g,e[1]=(r*c-h*i)*g,e[2]=(o*i-r*
s)*g,e[3]=p*g,e[4]=(h*t-r*l)*g,e[5]=(r*a-o*t)*g,e[6]=d*g,e[7]=(i*l-c*t)*g,e[8]=(s*t-i*a)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],
t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){
let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,a,s,o){
let l=Math.cos(a),c=Math.sin(a);return this.set(i*l,i*c,-i*(l*s+c*o)+s+e,-r*c,r*l,-r*(-c*s+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Ml.
makeScale(e,t)),this}rotate(e){return this.premultiply(Ml.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ml.makeTranslation(e,t)),this}makeTranslation(e,t){
return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,
-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==
i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],
e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.
elements)}},Ml=new Be;function rp(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function io(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Lm(){let n=io("canvas");return n.style.display="block",n}var Gu={};
function ka(n){n in Gu||(Gu[n]=!0,console.warn(n))}var et={enabled:!0,workingColorSpace:Oi,spaces:{},convert:function(n,e,t){return this.enabled!==!1&&
e!==t&&e&&t&&(this.spaces[e].transfer===rt&&(n.r=gi(n.r),n.g=gi(n.g),n.b=gi(n.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(n.applyMatrix3(
this.spaces[e].toXYZ),n.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===rt&&(n.r=qr(n.r),n.g=qr(n.g),n.b=qr(n.b))),n},fromWorkingColorSpace:function(n,e){
return this.convert(n,this.workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this.workingColorSpace)},getPrimaries:function(n){
return this.spaces[n].primaries},getTransfer:function(n){return n===Wr?Co:this.spaces[n].transfer},getLuminanceCoefficients:function(n,e=this.workingColorSpace){
return n.fromArray(this.spaces[e].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,e,t){return n.copy(this.
spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},
_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function gi(n){return n<.04045?
.0773993808*n:Math.pow(.9478672986*n+.0521327014,2.4)}function qr(n){return n<.0031308?12.92*n:1.055*Math.pow(n,.41666)-.055}var Vu=[.64,.33,.3,.6,.15,
.06],Hu=[.2126,.7152,.0722],Wu=[.3127,.329],Xu=new Be().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ju=new Be().
set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),Ar;et.define({[Oi]:{primaries:Vu,whitePoint:Wu,transfer:Co,
toXYZ:Xu,fromXYZ:ju,luminanceCoefficients:Hu,workingColorSpaceConfig:{unpackColorSpace:Xt},outputColorSpaceConfig:{drawingBufferColorSpace:Xt}},[Xt]:{
primaries:Vu,whitePoint:Wu,transfer:rt,toXYZ:Xu,fromXYZ:ju,luminanceCoefficients:Hu,outputColorSpaceConfig:{drawingBufferColorSpace:Xt}}});var Uc=class{static getDataURL(e){
if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ar===void 0&&(Ar=io("canvas")),Ar.
width=e.width,Ar.height=e.height;let i=Ar.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Ar}return t.
width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):
t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof
HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=io("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(
e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),a=r.data;for(let s=0;s<a.length;s++)a[s]=255*gi(a[s]/255);return i.putImageData(r,0,
0),t}if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(255*gi(t[i]/255)):
t[i]=gi(t[i]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color spac\
e conversion applied."),e}},zm=0,ro=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:zm++}),this.uuid=mi(),this.data=
e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==
void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let s=0,o=r.length;s<o;s++)
r[s].isDataTexture?a.push(bl(r[s].image)):a.push(bl(r[s]))}else a=bl(r);i.url=a}return t||(e.images[this.uuid]=i),i}};function bl(n){return typeof HTMLImageElement<
"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Uc.
getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to seri\
alize Texture."),{})}var Um=0,cn=class n extends Ui{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=1001,r=1001,a=1006,s=1008,o=1023,l=1009,c=n.DEFAULT_ANISOTROPY,h=""){
super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Um++}),this.uuid=mi(),this.name="",this.source=new ro(e),this.mipmaps=[],this.mapping=
t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=a,this.minFilter=s,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.
offset=new re(0,0),this.repeat=new re(1,1),this.center=new re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Be,this.generateMipmaps=!0,
this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=
!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.
x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.
name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.
magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,
this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.
matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,
this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="stri\
ng";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.
uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.
x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,
type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.
generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.
userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Xd)return e;if(e.applyMatrix3(
this.matrix),e.x<0||e.x>1)switch(this.wrapS){case zi:e.x=e.x-Math.floor(e.x);break;case Wa:e.x=e.x<0?0:1;break;case rc:Math.abs(Math.floor(e.x)%2)===1?
e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case zi:e.y=e.y-Math.floor(e.y);break;case Wa:e.y=e.y<0?0:1;break;case rc:
Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,
this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};cn.DEFAULT_IMAGE=null,cn.DEFAULT_MAPPING=Xd,cn.DEFAULT_ANISOTROPY=1;
var ut=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=
e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,
this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){
switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}
return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("ind\
ex is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==
void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){
return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=
e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){
return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){
return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,a=this.w,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*
r+s[12]*a,this.y=s[1]*t+s[5]*i+s[9]*r+s[13]*a,this.z=s[2]*t+s[6]*i+s[10]*r+s[14]*a,this.w=s[3]*t+s[7]*i+s[11]*r+s[15]*a,this}divide(e){return this.x/=
e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.
sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,a,
l=e.elements,c=l[0],h=l[4],u=l[8],p=l[1],d=l[5],m=l[9],g=l[2],f=l[6],v=l[10];if(Math.abs(h-p)<.01&&Math.abs(u-g)<.01&&Math.abs(m-f)<.01){if(Math.abs(h+
p)<.1&&Math.abs(u+g)<.1&&Math.abs(m+f)<.1&&Math.abs(c+d+v-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,y=(d+1)/2,b=(v+1)/2,M=(h+p)/4,S=(u+
g)/4,P=(m+f)/4;return _>y&&_>b?_<.01?(i=0,r=.707106781,a=.707106781):(i=Math.sqrt(_),r=M/i,a=S/i):y>b?y<.01?(i=.707106781,r=0,a=.707106781):(r=Math.sqrt(
y),i=M/r,a=P/r):b<.01?(i=.707106781,r=.707106781,a=0):(a=Math.sqrt(b),i=S/a,r=P/a),this.set(i,r,a,t),this}let x=Math.sqrt((f-m)*(f-m)+(u-g)*(u-g)+(p-h)*
(p-h));return Math.abs(x)<.001&&(x=1),this.x=(f-m)/x,this.y=(u-g)/x,this.z=(p-h)/x,this.w=Math.acos((c+d+v-1)/2),this}setFromMatrixPosition(e){let t=e.
elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=
Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),
this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(
e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(
e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.
divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.
z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){
return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(
this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.
z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.
w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(
this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.
x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.
y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){
return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){
return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.
random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Dc=class extends Ui{constructor(e=1,t=1,i={}){
super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new ut(0,0,e,t),this.scissorTest=!1,this.viewport=new ut(0,0,e,t);
let r={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Fn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,
resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let a=new cn(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,
i.colorSpace);a.flipY=!1,a.generateMipmaps=i.generateMipmaps,a.internalFormat=i.internalFormat,this.textures=[];let s=i.count;for(let o=0;o<s;o++)this.
textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=
i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.
textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=
i;for(let r=0,a=this.textures.length;r<a;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i;this.dispose()}
this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,
this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.
length;i<r;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.
source=new ro(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=
e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"\
dispose"})}},yn=class extends Dc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},ao=class extends cn{constructor(e=null,t=1,i=1,r=1){
super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=_n,this.minFilter=_n,this.wrapR=Wa,this.generateMipmaps=
!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Nc=class extends cn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=
_n,this.minFilter=_n,this.wrapR=Wa,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var st=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,a,s,o){let l=i[r+0],c=i[r+
1],h=i[r+2],u=i[r+3],p=a[s+0],d=a[s+1],m=a[s+2],g=a[s+3];if(o===0)return e[t+0]=l,e[t+1]=c,e[t+2]=h,void(e[t+3]=u);if(o===1)return e[t+0]=p,e[t+1]=d,e[t+
2]=m,void(e[t+3]=g);if(u!==g||l!==p||c!==d||h!==m){let f=1-o,v=l*p+c*d+h*m+u*g,x=v>=0?1:-1,_=1-v*v;if(_>Number.EPSILON){let b=Math.sqrt(_),M=Math.atan2(
b,v*x);f=Math.sin(f*M)/b,o=Math.sin(o*M)/b}let y=o*x;if(l=l*f+p*y,c=c*f+d*y,h=h*f+m*y,u=u*f+g*y,f===1-o){let b=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=b,c*=b,
h*=b,u*=b}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,r,a,s){let o=i[r],l=i[r+1],c=i[r+2],h=i[r+3],u=a[s],p=a[s+1],d=a[s+2],
m=a[s+3];return e[t]=o*m+h*u+l*d-c*p,e[t+1]=l*m+h*p+c*u-o*d,e[t+2]=c*m+h*d+o*p-l*u,e[t+3]=h*m-o*u-l*p-c*d,e}get x(){return this._x}set x(e){this._x=e,
this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){
return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){
return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){
let i=e._x,r=e._y,a=e._z,s=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(r/2),u=o(a/2),p=l(i/2),d=l(r/2),m=l(a/2);switch(s){case"XYZ":this._x=p*h*u+c*d*
m,this._y=c*d*u-p*h*m,this._z=c*h*m+p*d*u,this._w=c*h*u-p*d*m;break;case"YXZ":this._x=p*h*u+c*d*m,this._y=c*d*u-p*h*m,this._z=c*h*m-p*d*u,this._w=c*h*
u+p*d*m;break;case"ZXY":this._x=p*h*u-c*d*m,this._y=c*d*u+p*h*m,this._z=c*h*m+p*d*u,this._w=c*h*u-p*d*m;break;case"ZYX":this._x=p*h*u-c*d*m,this._y=c*
d*u+p*h*m,this._z=c*h*m-p*d*u,this._w=c*h*u+p*d*m;break;case"YZX":this._x=p*h*u+c*d*m,this._y=c*d*u+p*h*m,this._z=c*h*m-p*d*u,this._w=c*h*u-p*d*m;break;case"\
XZY":this._x=p*h*u-c*d*m,this._y=c*d*u-p*h*m,this._z=c*h*m+p*d*u,this._w=c*h*u+p*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() enc\
ountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=
e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],a=t[8],s=t[1],o=t[5],l=t[9],
c=t[2],h=t[6],u=t[10],p=i+o+u;if(p>0){let d=.5/Math.sqrt(p+1);this._w=.25/d,this._x=(h-l)*d,this._y=(a-c)*d,this._z=(s-r)*d}else if(i>o&&i>u){let d=2*
Math.sqrt(1+i-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(r+s)/d,this._z=(a+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-i-u);this._w=(a-c)/d,this._x=(r+s)/
d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-i-o);this._w=(s-r)/d,this._x=(a+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),
this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):
(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){
return 2*Math.acos(Math.abs(Ot(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(
e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),
this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this.
_w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,
this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){
return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,a=e._z,s=e._w,
o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+s*o+r*c-a*l,this._y=r*h+s*l+a*o-i*c,this._z=a*h+s*c+i*l-r*o,this._w=s*h-i*o-r*l-a*c,this._onChangeCallback(),
this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,a=this._z,s=this._w,o=s*e._w+i*e._x+r*e._y+a*e._z;if(o<0?(this.
_w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=s,this._x=i,this._y=r,this._z=a,this;let l=1-o*o;if(l<=Number.
EPSILON){let d=1-t;return this._w=d*s+t*this._w,this._x=d*i+t*this._x,this._y=d*r+t*this._y,this._z=d*a+t*this._z,this.normalize(),this}let c=Math.sqrt(
l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,p=Math.sin(t*h)/c;return this._w=s*u+this._w*p,this._x=i*u+this._x*p,this._y=r*u+this._y*p,this._z=a*u+this.
_z*p,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),
i=Math.random(),r=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this.
_x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),
this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.
getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,
this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},C=class n{constructor(e=0,t=0,i=0){n.prototype.
isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,
this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:
this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:
return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){
return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,
this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){
return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.
y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){
return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(qu.setFromEuler(e))}applyAxisAngle(e,t){return this.
applyQuaternion(qu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6]*r,this.y=a[1]*t+
a[4]*i+a[7]*r,this.z=a[2]*t+a[5]*i+a[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.
z,a=e.elements,s=1/(a[3]*t+a[7]*i+a[11]*r+a[15]);return this.x=(a[0]*t+a[4]*i+a[8]*r+a[12])*s,this.y=(a[1]*t+a[5]*i+a[9]*r+a[13])*s,this.z=(a[2]*t+a[6]*
i+a[10]*r+a[14])*s,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,a=e.x,s=e.y,o=e.z,l=e.w,c=2*(s*r-o*i),h=2*(o*t-a*r),u=2*(a*i-s*t);return this.
x=t+l*c+s*u-o*h,this.y=i+l*h+o*c-a*u,this.z=r+l*u+a*h-s*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){
return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,a=e.elements;return this.
x=a[0]*t+a[4]*i+a[8]*r,this.y=a[1]*t+a[5]*i+a[9]*r,this.z=a[2]*t+a[6]*i+a[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,
this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),
this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.
min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.
min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(
i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){
return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.
y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.
x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.
z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){
return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-
this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.
crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,a=e.z,s=t.x,o=t.y,l=t.z;return this.x=r*l-a*o,this.y=a*s-i*l,this.z=i*o-r*s,this}projectOnVector(e){
let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Sl.copy(this).projectOnVector(
e),this.sub(Sl)}reflect(e){return this.sub(Sl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)
return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Ot(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.
x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){
return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(
t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.
x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){
let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=
i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){
return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.
y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,
e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.
z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=2*Math.random()-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.
z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Sl=new C,qu=new st,Gn=class{constructor(e=new C(1/0,1/0,1/0),t=new C(
-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,
i=e.length;t<i;t+=3)this.expandByPoint(Nn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(
Nn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){
let i=Nn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(
e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.
min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){
return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.
max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){
return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let a=i.getAttribute(
"position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let s=0,o=a.count;s<o;s++)e.isMesh===!0?e.getVertexPosition(s,Nn):Nn.fromBufferAttribute(
a,s),Nn.applyMatrix4(e.matrixWorld),this.expandByPoint(Nn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),xs.copy(e.boundingBox)):
(i.boundingBox===null&&i.computeBoundingBox(),xs.copy(i.boundingBox)),xs.applyMatrix4(e.matrixWorld),this.union(xs)}let r=e.children;for(let a=0,s=r.length;a<
s;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.
z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.
z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.
max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.
min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Nn),Nn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;
return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.
min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=
e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ra),_s.
subVectors(this.max,Ra),Cr.subVectors(e.a,Ra),Rr.subVectors(e.b,Ra),Pr.subVectors(e.c,Ra),Ai.subVectors(Rr,Cr),Ci.subVectors(Pr,Rr),qi.subVectors(Cr,Pr);
let t=[0,-Ai.z,Ai.y,0,-Ci.z,Ci.y,0,-qi.z,qi.y,Ai.z,0,-Ai.x,Ci.z,0,-Ci.x,qi.z,0,-qi.x,-Ai.y,Ai.x,0,-Ci.y,Ci.x,0,-qi.y,qi.x,0];return!!Tl(t,Cr,Rr,Pr,_s)&&
(t=[1,0,0,0,1,0,0,0,1],!!Tl(t,Cr,Rr,Pr,_s)&&(ys.crossVectors(Ai,Ci),t=[ys.x,ys.y,ys.z],Tl(t,Cr,Rr,Pr,_s)))}clampPoint(e,t){return t.copy(e).clamp(this.
min,this.max)}distanceToPoint(e){return this.clampPoint(e,Nn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.
center),e.radius=.5*this.getSize(Nn).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){
return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),
li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),li[3].set(this.min.x,this.max.
y,this.max.z).applyMatrix4(e),li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),
li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(li)),this}translate(e){
return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},li=[new C,new C,new C,new C,new C,new C,
new C,new C],Nn=new C,xs=new Gn,Cr=new C,Rr=new C,Pr=new C,Ai=new C,Ci=new C,qi=new C,Ra=new C,_s=new C,ys=new C,Yi=new C;function Tl(n,e,t,i,r){for(let a=0,
s=n.length-3;a<=s;a+=3){Yi.fromArray(n,a);let o=r.x*Math.abs(Yi.x)+r.y*Math.abs(Yi.y)+r.z*Math.abs(Yi.z),l=e.dot(Yi),c=t.dot(Yi),h=i.dot(Yi);if(Math.max(
-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Dm=new Gn,Pa=new C,wl=new C,Vn=class{constructor(e=new C,t=-1){this.isSphere=!0,this.center=
e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Dm.setFromPoints(e).getCenter(
i);let r=0;for(let a=0,s=e.length;a<s;a++)r=Math.max(r,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(
e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.
distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.
radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(
e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(
this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,
this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){
return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Pa.subVectors(e,this.center);let t=Pa.
lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=.5*(i-this.radius);this.center.addScaledVector(Pa,r/i),this.radius+=r}return this}union(e){
return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(wl.subVectors(
e.center,this.center).setLength(e.radius),this.expandByPoint(Pa.copy(e.center).add(wl)),this.expandByPoint(Pa.copy(e.center).sub(wl))),this)}equals(e){
return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},ci=new C,El=new C,Ms=new C,Ri=new C,Al=new C,
bs=new C,Cl=new C,ea=class{constructor(e=new C,t=new C(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(
t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,
e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ci)),this}closestPointToPoint(e,t){
t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){
return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ci.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(
e):(ci.copy(this.origin).addScaledVector(this.direction,t),ci.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){El.copy(e).add(t).multiplyScalar(.5),
Ms.copy(t).sub(e).normalize(),Ri.copy(this.origin).sub(El);let a=.5*e.distanceTo(t),s=-this.direction.dot(Ms),o=Ri.dot(this.direction),l=-Ri.dot(Ms),c=Ri.
lengthSq(),h=Math.abs(1-s*s),u,p,d,m;if(h>0)if(u=s*l-o,p=s*o-l,m=a*h,u>=0)if(p>=-m)if(p<=m){let g=1/h;u*=g,p*=g,d=u*(u+s*p+2*o)+p*(s*u+p+2*l)+c}else p=
a,u=Math.max(0,-(s*p+o)),d=-u*u+p*(p+2*l)+c;else p=-a,u=Math.max(0,-(s*p+o)),d=-u*u+p*(p+2*l)+c;else p<=-m?(u=Math.max(0,-(-s*a+o)),p=u>0?-a:Math.min(
Math.max(-a,-l),a),d=-u*u+p*(p+2*l)+c):p<=m?(u=0,p=Math.min(Math.max(-a,-l),a),d=p*(p+2*l)+c):(u=Math.max(0,-(s*a+o)),p=u>0?a:Math.min(Math.max(-a,-l),
a),d=-u*u+p*(p+2*l)+c);else p=s>0?-a:a,u=Math.max(0,-(s*p+o)),d=-u*u+p*(p+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.
copy(El).addScaledVector(Ms,p),d}intersectSphere(e,t){ci.subVectors(e.center,this.origin);let i=ci.dot(this.direction),r=ci.dot(ci)-i*i,a=e.radius*e.radius;
if(r>a)return null;let s=Math.sqrt(a-r),o=i-s,l=i+s;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.
center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.
origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){
let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,a,s,o,l,c=1/this.direction.x,h=1/this.
direction.y,u=1/this.direction.z,p=this.origin;return c>=0?(i=(e.min.x-p.x)*c,r=(e.max.x-p.x)*c):(i=(e.max.x-p.x)*c,r=(e.min.x-p.x)*c),h>=0?(a=(e.min.
y-p.y)*h,s=(e.max.y-p.y)*h):(a=(e.max.y-p.y)*h,s=(e.min.y-p.y)*h),i>s||a>r?null:((a>i||isNaN(i))&&(i=a),(s<r||isNaN(r))&&(r=s),u>=0?(o=(e.min.z-p.z)*u,
l=(e.max.z-p.z)*u):(o=(e.max.z-p.z)*u,l=(e.min.z-p.z)*u),i>l||o>r?null:((o>i||i!=i)&&(i=o),(l<r||r!=r)&&(r=l),r<0?null:this.at(i>=0?i:r,t)))}intersectsBox(e){
return this.intersectBox(e,ci)!==null}intersectTriangle(e,t,i,r,a){Al.subVectors(t,e),bs.subVectors(i,e),Cl.crossVectors(Al,bs);let s,o=this.direction.
dot(Cl);if(o>0){if(r)return null;s=1}else{if(!(o<0))return null;s=-1,o=-o}Ri.subVectors(this.origin,e);let l=s*this.direction.dot(bs.crossVectors(Ri,bs));
if(l<0)return null;let c=s*this.direction.dot(Al.cross(Ri));if(c<0||l+c>o)return null;let h=-s*Ri.dot(Cl);return h<0?null:this.at(h/o,a)}applyMatrix4(e){
return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){
return new this.constructor().copy(this)}},Ce=class n{constructor(e,t,i,r,a,s,o,l,c,h,u,p,d,m,g,f){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,
0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,a,s,o,l,c,h,u,p,d,m,g,f)}set(e,t,i,r,a,s,o,l,c,h,u,p,d,m,g,f){let v=this.elements;return v[0]=e,v[4]=
t,v[8]=i,v[12]=r,v[1]=a,v[5]=s,v[9]=o,v[13]=l,v[2]=c,v[6]=h,v[10]=u,v[14]=p,v[3]=d,v[7]=m,v[11]=g,v[15]=f,this}identity(){return this.set(1,0,0,0,0,1,
0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],
t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){
let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],
t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(
this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,
r=1/Ir.setFromMatrixColumn(e,0).length(),a=1/Ir.setFromMatrixColumn(e,1).length(),s=1/Ir.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*
r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*a,t[5]=i[5]*a,t[6]=i[6]*a,t[7]=0,t[8]=i[8]*s,t[9]=i[9]*s,t[10]=i[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){
let t=this.elements,i=e.x,r=e.y,a=e.z,s=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),h=Math.cos(a),u=Math.sin(a);if(e.order==="XYZ"){let p=s*
h,d=s*u,m=o*h,g=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+m*c,t[5]=p-g*c,t[9]=-o*l,t[2]=g-p*c,t[6]=m+d*c,t[10]=s*l}else if(e.order==="YXZ"){let p=l*h,d=l*u,
m=c*h,g=c*u;t[0]=p+g*o,t[4]=m*o-d,t[8]=s*c,t[1]=s*u,t[5]=s*h,t[9]=-o,t[2]=d*o-m,t[6]=g+p*o,t[10]=s*l}else if(e.order==="ZXY"){let p=l*h,d=l*u,m=c*h,g=c*
u;t[0]=p-g*o,t[4]=-s*u,t[8]=m+d*o,t[1]=d+m*o,t[5]=s*h,t[9]=g-p*o,t[2]=-s*c,t[6]=o,t[10]=s*l}else if(e.order==="ZYX"){let p=s*h,d=s*u,m=o*h,g=o*u;t[0]=
l*h,t[4]=m*c-d,t[8]=p*c+g,t[1]=l*u,t[5]=g*c+p,t[9]=d*c-m,t[2]=-c,t[6]=o*l,t[10]=s*l}else if(e.order==="YZX"){let p=s*l,d=s*c,m=o*l,g=o*c;t[0]=l*h,t[4]=
g-p*u,t[8]=m*u+d,t[1]=u,t[5]=s*h,t[9]=-o*h,t[2]=-c*h,t[6]=d*u+m,t[10]=p-g*u}else if(e.order==="XZY"){let p=s*l,d=s*c,m=o*l,g=o*c;t[0]=l*h,t[4]=-u,t[8]=
c*h,t[1]=p*u+g,t[5]=s*h,t[9]=d*u-m,t[2]=m*u-d,t[6]=o*h,t[10]=g*u+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){
return this.compose(Nm,e,Om)}lookAt(e,t,i){let r=this.elements;return vn.subVectors(e,t),vn.lengthSq()===0&&(vn.z=1),vn.normalize(),Pi.crossVectors(i,
vn),Pi.lengthSq()===0&&(Math.abs(i.z)===1?vn.x+=1e-4:vn.z+=1e-4,vn.normalize(),Pi.crossVectors(i,vn)),Pi.normalize(),Ss.crossVectors(vn,Pi),r[0]=Pi.x,
r[4]=Ss.x,r[8]=vn.x,r[1]=Pi.y,r[5]=Ss.y,r[9]=vn.y,r[2]=Pi.z,r[6]=Ss.z,r[10]=vn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){
return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,a=this.elements,s=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],p=i[9],
d=i[13],m=i[2],g=i[6],f=i[10],v=i[14],x=i[3],_=i[7],y=i[11],b=i[15],M=r[0],S=r[4],P=r[8],U=r[12],B=r[1],N=r[5],O=r[9],F=r[13],k=r[2],q=r[6],X=r[10],te=r[14],
$=r[3],ge=r[7],xe=r[11],K=r[15];return a[0]=s*M+o*B+l*k+c*$,a[4]=s*S+o*N+l*q+c*ge,a[8]=s*P+o*O+l*X+c*xe,a[12]=s*U+o*F+l*te+c*K,a[1]=h*M+u*B+p*k+d*$,a[5]=
h*S+u*N+p*q+d*ge,a[9]=h*P+u*O+p*X+d*xe,a[13]=h*U+u*F+p*te+d*K,a[2]=m*M+g*B+f*k+v*$,a[6]=m*S+g*N+f*q+v*ge,a[10]=m*P+g*O+f*X+v*xe,a[14]=m*U+g*F+f*te+v*K,
a[3]=x*M+_*B+y*k+b*$,a[7]=x*S+_*N+y*q+b*ge,a[11]=x*P+_*O+y*X+b*xe,a[15]=x*U+_*F+y*te+b*K,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=
e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.
elements,t=e[0],i=e[4],r=e[8],a=e[12],s=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],p=e[10],d=e[14];return e[3]*(+a*l*u-r*c*u-a*o*p+i*c*p+r*o*d-i*l*d)+e[7]*
(+t*l*d-t*c*p+a*s*p-r*s*d+r*c*h-a*l*h)+e[11]*(+t*c*u-t*o*d-a*s*u+i*s*d+a*o*h-i*c*h)+e[15]*(-r*o*h-t*l*u+t*o*p+r*s*u-i*s*p+i*l*h)}transpose(){let e=this.
elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],
e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){
let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],p=e[10],d=e[11],m=e[12],g=e[13],f=e[14],v=e[15],x=u*f*c-g*p*
c+g*l*d-o*f*d-u*l*v+o*p*v,_=m*p*c-h*f*c-m*l*d+s*f*d+h*l*v-s*p*v,y=h*g*c-m*u*c+m*o*d-s*g*d-h*o*v+s*u*v,b=m*u*l-h*g*l-m*o*p+s*g*p+h*o*f-s*u*f,M=t*x+i*_+
r*y+a*b;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/M;return e[0]=x*S,e[1]=(g*p*a-u*f*a-g*r*d+i*f*d+u*r*v-i*p*v)*S,e[2]=(o*f*a-g*
l*a+g*r*c-i*f*c-o*r*v+i*l*v)*S,e[3]=(u*l*a-o*p*a-u*r*c+i*p*c+o*r*d-i*l*d)*S,e[4]=_*S,e[5]=(h*f*a-m*p*a+m*r*d-t*f*d-h*r*v+t*p*v)*S,e[6]=(m*l*a-s*f*a-m*
r*c+t*f*c+s*r*v-t*l*v)*S,e[7]=(s*p*a-h*l*a+h*r*c-t*p*c-s*r*d+t*l*d)*S,e[8]=y*S,e[9]=(m*u*a-h*g*a-m*i*d+t*g*d+h*i*v-t*u*v)*S,e[10]=(s*g*a-m*o*a+m*i*c-t*
g*c-s*i*v+t*o*v)*S,e[11]=(h*o*a-s*u*a-h*i*c+t*u*c+s*i*d-t*o*d)*S,e[12]=b*S,e[13]=(h*g*r-m*u*r+m*i*p-t*g*p-h*i*f+t*u*f)*S,e[14]=(m*o*r-s*g*r-m*i*l+t*g*
l+s*i*f-t*o*f)*S,e[15]=(s*u*r-h*o*r+h*i*l-t*u*l-s*i*p+t*o*p)*S,this}scale(e){let t=this.elements,i=e.x,r=e.y,a=e.z;return t[0]*=i,t[4]*=r,t[8]*=a,t[1]*=
i,t[5]*=r,t[9]*=a,t[2]*=i,t[6]*=r,t[10]*=a,t[3]*=i,t[7]*=r,t[11]*=a,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*
e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,
e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,
0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){
let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),a=1-i,s=e.
x,o=e.y,l=e.z,c=a*s,h=a*o;return this.set(c*s+i,c*o-r*l,c*l+r*o,0,c*o+r*l,h*o+i,h*l-r*s,0,c*l-r*o,h*l+r*s,a*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.
set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,a,s){return this.set(1,i,a,0,e,1,s,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,
a=t._x,s=t._y,o=t._z,l=t._w,c=a+a,h=s+s,u=o+o,p=a*c,d=a*h,m=a*u,g=s*h,f=s*u,v=o*u,x=l*c,_=l*h,y=l*u,b=i.x,M=i.y,S=i.z;return r[0]=(1-(g+v))*b,r[1]=(d+
y)*b,r[2]=(m-_)*b,r[3]=0,r[4]=(d-y)*M,r[5]=(1-(p+v))*M,r[6]=(f+x)*M,r[7]=0,r[8]=(m+_)*S,r[9]=(f-x)*S,r[10]=(1-(p+g))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=
e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,a=Ir.set(r[0],r[1],r[2]).length(),s=Ir.set(r[4],r[5],r[6]).length(),o=Ir.set(r[8],r[9],r[10]).length();
this.determinant()<0&&(a=-a),e.x=r[12],e.y=r[13],e.z=r[14],On.copy(this);let l=1/a,c=1/s,h=1/o;return On.elements[0]*=l,On.elements[1]*=l,On.elements[2]*=
l,On.elements[4]*=c,On.elements[5]*=c,On.elements[6]*=c,On.elements[8]*=h,On.elements[9]*=h,On.elements[10]*=h,t.setFromRotationMatrix(On),i.x=a,i.y=s,
i.z=o,this}makePerspective(e,t,i,r,a,s,o=2e3){let l=this.elements,c=2*a/(t-e),h=2*a/(i-r),u=(t+e)/(t-e),p=(i+r)/(i-r),d,m;if(o===Qr)d=-(s+a)/(s-a),m=-2*
s*a/(s-a);else{if(o!==no)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);d=-s/(s-a),m=-s*a/(s-a)}return l[0]=c,l[4]=
0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,a,s,o=2e3){let l=this.
elements,c=1/(t-e),h=1/(i-r),u=1/(s-a),p=(t+e)*c,d=(i+r)*h,m,g;if(o===Qr)m=(s+a)*u,g=-2*u;else{if(o!==no)throw new Error("THREE.Matrix4.makeOrthograph\
ic(): Invalid coordinate system: "+o);m=a*u,g=-1*u}return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-p,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=g,l[14]=
-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){
for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+
4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],
e}},Ir=new C,On=new Ce,Nm=new C(0,0,0),Om=new C(1,1,1),Pi=new C,Ss=new C,vn=new C,Yu=new Ce,Zu=new st,bt=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){
this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){
this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this.
_order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.
constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this.
_order,i=!0){let r=e.elements,a=r[0],s=r[4],o=r[8],l=r[1],c=r[5],h=r[9],u=r[2],p=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(Ot(o,-1,1)),Math.abs(
o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-s,a)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ot(h,-1,1)),Math.
abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,a),this._z=0);break;case"ZXY":this._x=Math.asin(Ot(p,-1,1)),Math.
abs(p)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-s,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-Ot(u,-1,1)),
Math.abs(u)<.9999999?(this._x=Math.atan2(p,d),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-s,c));break;case"YZX":this._z=Math.asin(Ot(l,-1,
1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,a)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Ot(
s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE\
.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){
return Yu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Yu,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Zu.
setFromEuler(this),this.setFromQuaternion(Zu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this.
_x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,
e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this.
_y,yield this._z,yield this._order}};bt.DEFAULT_ORDER="XYZ";var so=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){
this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return!!(this.mask&e.mask)}isEnabled(e){return!!(this.
mask&1<<e)}},Bm=0,Ju=new C,Lr=new st,hi=new Ce,Ts=new C,Ia=new C,Fm=new C,km=new st,Ku=new C(1,0,0),$u=new C(0,1,0),Qu=new C(0,0,1),ed={type:"added"},
Gm={type:"removed"},zr={type:"childadded",child:null},Rl={type:"childremoved",child:null},Bt=class n extends Ui{constructor(){super(),this.isObject3D=
!0,Object.defineProperty(this,"id",{value:Bm++}),this.uuid=mi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.
clone();let e=new C,t=new bt,i=new st,r=new C(1,1,1);t._onChange((function(){i.setFromEuler(t,!1)})),i._onChange((function(){t.setFromQuaternion(i,void 0,
!1)})),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,
enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ce},normalMatrix:{value:new Be}}),this.matrix=new Ce,this.
matrixWorld=new Ce,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=
!1,this.layers=new so,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData=
{}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(
e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){
this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(
e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Lr.setFromAxisAngle(e,t),this.quaternion.multiply(Lr),this}rotateOnWorldAxis(e,t){
return Lr.setFromAxisAngle(e,t),this.quaternion.premultiply(Lr),this}rotateX(e){return this.rotateOnAxis(Ku,e)}rotateY(e){return this.rotateOnAxis($u,
e)}rotateZ(e){return this.rotateOnAxis(Qu,e)}translateOnAxis(e,t){return Ju.copy(e).applyQuaternion(this.quaternion),this.position.add(Ju.multiplyScalar(
t)),this}translateX(e){return this.translateOnAxis(Ku,e)}translateY(e){return this.translateOnAxis($u,e)}translateZ(e){return this.translateOnAxis(Qu,
e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(
hi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ts.copy(e):Ts.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Ia.setFromMatrixPosition(
this.matrixWorld),this.isCamera||this.isLight?hi.lookAt(Ia,Ts,this.up):hi.lookAt(Ts,Ia,this.up),this.quaternion.setFromRotationMatrix(hi),r&&(hi.extractRotation(
r.matrixWorld),Lr.setFromRotationMatrix(hi),this.quaternion.premultiply(Lr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)
this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?
(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ed),zr.child=e,this.dispatchEvent(zr),zr.child=null):console.error("THREE.Ob\
ject3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);
return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Gm),Rl.child=e,this.dispatchEvent(Rl),
Rl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.
updateWorldMatrix(!0,!1),hi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),hi.multiply(e.parent.matrixWorld)),e.applyMatrix4(
hi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ed),zr.child=e,this.dispatchEvent(zr),zr.child=
null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){
if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){
this[e]===t&&i.push(this);let r=this.children;for(let a=0,s=r.length;a<s;a++)r[a].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.
updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(
Ia,e,Fm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ia,km,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,
!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<
r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(
e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.
scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===
!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=
!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.
updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):
this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let a=0,s=r.length;a<s;a++)r[a].updateWorldMatrix(
!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},
nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(
e)),l.uuid}if(r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.
receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),
Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===
!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==
null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.
sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.
bounds=this._bounds.map((o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,
sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()}))),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,
r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.
toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.
center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()})),
this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.
toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).
uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=a(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==
void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];a(e.shapes,u)}else a(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=
this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==
void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(e.materials,this.material[l]));r.material=o}else r.
material=a(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].
toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(a(
e.animations,l))}}if(t){let o=s(e.geometries),l=s(e.materials),c=s(e.textures),h=s(e.images),u=s(e.shapes),p=s(e.skeletons),d=s(e.animations),m=s(e.nodes);
o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),p.length>0&&(i.skeletons=
p),d.length>0&&(i.animations=d),m.length>0&&(i.nodes=m)}return i.object=r,i;function s(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(
h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.
rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),
this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.
layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.
renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){
let r=e.children[i];this.add(r.clone())}return this}};Bt.DEFAULT_UP=new C(0,1,0),Bt.DEFAULT_MATRIX_AUTO_UPDATE=!0,Bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=
!0;var Bn=new C,ui=new C,Pl=new C,di=new C,Ur=new C,Dr=new C,td=new C,Il=new C,Ll=new C,zl=new C,Ul=new ut,Dl=new ut,Nl=new ut,fi=class n{constructor(e=new C,t=new C,i=new C){
this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Bn.subVectors(e,t),r.cross(Bn);let a=r.lengthSq();return a>0?r.multiplyScalar(1/
Math.sqrt(a)):r.set(0,0,0)}static getBarycoord(e,t,i,r,a){Bn.subVectors(r,t),ui.subVectors(i,t),Pl.subVectors(e,t);let s=Bn.dot(Bn),o=Bn.dot(ui),l=Bn.
dot(Pl),c=ui.dot(ui),h=ui.dot(Pl),u=s*c-o*o;if(u===0)return a.set(0,0,0),null;let p=1/u,d=(c*l-o*h)*p,m=(s*h-o*l)*p;return a.set(1-d-m,m,d)}static containsPoint(e,t,i,r){
return this.getBarycoord(e,t,i,r,di)!==null&&di.x>=0&&di.y>=0&&di.x+di.y<=1}static getInterpolation(e,t,i,r,a,s,o,l){return this.getBarycoord(e,t,i,r,
di)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,di.x),l.addScaledVector(s,di.y),l.addScaledVector(
o,di.z),l)}static getInterpolatedAttribute(e,t,i,r,a,s){return Ul.setScalar(0),Dl.setScalar(0),Nl.setScalar(0),Ul.fromBufferAttribute(e,t),Dl.fromBufferAttribute(
e,i),Nl.fromBufferAttribute(e,r),s.setScalar(0),s.addScaledVector(Ul,a.x),s.addScaledVector(Dl,a.y),s.addScaledVector(Nl,a.z),s}static isFrontFacing(e,t,i,r){
return Bn.subVectors(i,t),ui.subVectors(e,t),Bn.cross(ui).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){
return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(
e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(
e.c),this}getArea(){return Bn.subVectors(this.c,this.b),ui.subVectors(this.a,this.b),.5*Bn.cross(ui).length()}getMidpoint(e){return e.addVectors(this.
a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.
b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,a){return n.getInterpolation(e,this.a,this.b,this.
c,t,i,r,a)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){
return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,a=this.c,s,o;Ur.subVectors(r,i),Dr.subVectors(a,i),Il.subVectors(e,i);
let l=Ur.dot(Il),c=Dr.dot(Il);if(l<=0&&c<=0)return t.copy(i);Ll.subVectors(e,r);let h=Ur.dot(Ll),u=Dr.dot(Ll);if(h>=0&&u<=h)return t.copy(r);let p=l*u-
h*c;if(p<=0&&l>=0&&h<=0)return s=l/(l-h),t.copy(i).addScaledVector(Ur,s);zl.subVectors(e,a);let d=Ur.dot(zl),m=Dr.dot(zl);if(m>=0&&d<=m)return t.copy(
a);let g=d*c-l*m;if(g<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(i).addScaledVector(Dr,o);let f=h*m-d*u;if(f<=0&&u-h>=0&&d-m>=0)return td.subVectors(a,r),
o=(u-h)/(u-h+(d-m)),t.copy(r).addScaledVector(td,o);let v=1/(f+g+p);return s=g*v,o=p*v,t.copy(i).addScaledVector(Ur,s).addScaledVector(Dr,o)}equals(e){
return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ap={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,
beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,
chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,
darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,
darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,
deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,
gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,
indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,
lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,
lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,
linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,
mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,
moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,
palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,
purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,
seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,
steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,
yellow:16776960,yellowgreen:10145074},Ii={h:0,s:0,l:0},ws={h:0,s:0,l:0};function Ol(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+6*(e-n)*t:t<.5?e:t<2/
3?n+6*(e-n)*(2/3-t):n}var Me=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===
void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){
return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Xt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,et.toWorkingColorSpace(
this,t),this}setRGB(e,t,i,r=et.workingColorSpace){return this.r=e,this.g=t,this.b=i,et.toWorkingColorSpace(this,r),this}setHSL(e,t,i,r=et.workingColorSpace){
if(e=Im(e,1),t=Ot(t,0,1),i=Ot(i,0,1),t===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+t):i+t-i*t,s=2*i-a;this.r=Ol(s,a,e+1/3),this.g=Ol(s,a,e),this.
b=Ol(s,a,e-1/3)}return et.toWorkingColorSpace(this,r),this}setStyle(e,t=Xt){function i(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alph\
a component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,s=r[1],o=r[2];switch(s){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.
exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=
/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,
parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.
exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:console.warn("THREE.Color: Unknown \
color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=r[1],s=a.length;if(s===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(
1),16)/15,parseInt(a.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(a,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.
length>0)return this.setColorName(e,t);return this}setColorName(e,t=Xt){let i=ap[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THR\
EE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){
return this.r=gi(e.r),this.g=gi(e.g),this.b=gi(e.b),this}copyLinearToSRGB(e){return this.r=qr(e.r),this.g=qr(e.g),this.b=qr(e.b),this}convertSRGBToLinear(){
return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Xt){return et.fromWorkingColorSpace(Wt.
copy(this),e),65536*Math.round(Ot(255*Wt.r,0,255))+256*Math.round(Ot(255*Wt.g,0,255))+Math.round(Ot(255*Wt.b,0,255))}getHexString(e=Xt){return("000000"+
this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=et.workingColorSpace){et.fromWorkingColorSpace(Wt.copy(this),t);let i=Wt.r,r=Wt.g,a=Wt.b,s=Math.max(
i,r,a),o=Math.min(i,r,a),l,c,h=(o+s)/2;if(o===s)l=0,c=0;else{let u=s-o;switch(c=h<=.5?u/(s+o):u/(2-s-o),s){case i:l=(r-a)/u+(r<a?6:0);break;case r:l=(a-
i)/u+2;break;case a:l=(i-r)/u+4}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=et.workingColorSpace){return et.fromWorkingColorSpace(Wt.copy(this),t),e.r=
Wt.r,e.g=Wt.g,e.b=Wt.b,e}getStyle(e=Xt){et.fromWorkingColorSpace(Wt.copy(this),e);let t=Wt.r,i=Wt.g,r=Wt.b;return e!==Xt?`color(${e} ${t.toFixed(3)} ${i.
toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*i)},${Math.round(255*r)})`}offsetHSL(e,t,i){return this.getHSL(Ii),this.setHSL(
Ii.h+e,Ii.s+t,Ii.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){
return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){
return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.
g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){
this.getHSL(Ii),e.getHSL(ws);let i=yl(Ii.h,ws.h,t),r=yl(Ii.s,ws.s,t),a=yl(Ii.l,ws.l,t);return this.setHSL(i,r,a),this}setFromVector3(e){return this.r=
e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*r,this.g=a[1]*t+a[4]*i+a[7]*
r,this.b=a[2]*t+a[5]*i+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=
e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.
b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Wt=new Me;Me.NAMES=ap;var Vm=0,Di=class extends Ui{static get type(){
return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Vm++}),
this.uuid=mi(),this.name="",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ec,this.
blendDst=tc,this.blendEquation=er,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Me(0,0,0),this.blendAlpha=
0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.
stencilFail=Er,this.stencilZFail=Er,this.stencilZPass=Er,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.
shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.
alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=
0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){
return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}\
' has value of undefined.`);continue}let r=this[t];r!==void 0?r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i:console.warn(`T\
HREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={
metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};function r(a){let s=[];for(let o in a){let l=a[o];delete l.metadata,s.push(l)}return s}
if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==
void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&
this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.
emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),
this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),
this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.
clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.
clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=
this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(
e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&
(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=
this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&
this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=
this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.
anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.
matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&
(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,
i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&
this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.
displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=
this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.
isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),
this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&
(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.
toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==
void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&
(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&
(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.
isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.
isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=
this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.
shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(i.blending=
this.blending),this.side!==0&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===
!0&&(i.transparent=!0),this.blendSrc!==ec&&(i.blendSrc=this.blendSrc),this.blendDst!==tc&&(i.blendDst=this.blendDst),this.blendEquation!==er&&(i.blendEquation=
this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.
blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),
this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),
this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=
this.stencilWriteMask),this.stencilFunc!==519&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==
255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Er&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Er&&(i.stencilZFail=this.stencilZFail),
this.stencilZPass!==Er&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==
0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),
this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),
this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===
!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=
!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.
wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.
wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),
this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData),t){let a=r(e.textures),
s=r(e.images);a.length>0&&(i.textures=a),s.length>0&&(i.images=s)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.
blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.
blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.
blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=
e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,
this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,
i=null;if(t!==null){let r=t.length;i=new Array(r);for(let a=0;a!==r;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,
this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,
this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.
alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.
visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){
e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Qe=class extends Di{static get type(){return"MeshBasicMateria\
l"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Me(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=
null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bt,this.combine=0,this.reflectivity=1,this.
refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(
e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=
e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),
this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,
this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},E1=Hm();function Hm(){let n=new ArrayBuffer(
4),e=new Float32Array(n),t=new Uint32Array(n),i=new Uint32Array(512),r=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[256|l]=
32768,r[l]=24,r[256|l]=24):c<-14?(i[l]=1024>>-c-14,i[256|l]=1024>>-c-14|32768,r[l]=-c-1,r[256|l]=-c-1):c<=15?(i[l]=c+15<<10,i[256|l]=c+15<<10|32768,r[l]=
13,r[256|l]=13):c<128?(i[l]=31744,i[256|l]=64512,r[l]=24,r[256|l]=24):(i[l]=31744,i[256|l]=64512,r[l]=13,r[256|l]=13)}let a=new Uint32Array(2048),s=new Uint32Array(
64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;!(8388608&c);)c<<=1,h-=8388608;c&=-8388609,h+=947912704,a[l]=c|h}for(let l=1024;l<
2048;++l)a[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)s[l]=l<<23;s[31]=1199570944,s[32]=2147483648;for(let l=33;l<63;++l)s[l]=2147483648+(l-32<<23);
s[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:r,mantissaTable:a,exponentTable:s,offsetTable:o}}var At=new C,Es=new re,ft=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");
this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Lc,this.updateRanges=
[],this.gpuType=ei,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){
this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(
e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.
itemSize,i*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){
if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Es.fromBufferAttribute(this,t),Es.applyMatrix3(e),this.setXY(t,Es.x,Es.y);else if(this.itemSize===
3)for(let t=0,i=this.count;t<i;t++)At.fromBufferAttribute(this,t),At.applyMatrix3(e),this.setXYZ(t,At.x,At.y,At.z);return this}applyMatrix4(e){for(let t=0,
i=this.count;t<i;t++)At.fromBufferAttribute(this,t),At.applyMatrix4(e),this.setXYZ(t,At.x,At.y,At.z);return this}applyNormalMatrix(e){for(let t=0,i=this.
count;t<i;t++)At.fromBufferAttribute(this,t),At.applyNormalMatrix(e),this.setXYZ(t,At.x,At.y,At.z);return this}transformDirection(e){for(let t=0,i=this.
count;t<i;t++)At.fromBufferAttribute(this,t),At.transformDirection(e),this.setXYZ(t,At.x,At.y,At.z);return this}set(e,t=0){return this.array.set(e,t),
this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Qn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&
(i=at(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Qn(t,this.array)),t}setX(e,t){
return this.normalized&&(t=at(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=
Qn(t,this.array)),t}setY(e,t){return this.normalized&&(t=at(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+
2];return this.normalized&&(t=Qn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=at(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){
let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Qn(t,this.array)),t}setW(e,t){return this.normalized&&(t=at(t,this.array)),this.array[e*
this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=at(t,this.array),i=at(i,this.array)),this.array[e+0]=t,this.array[e+1]=
i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=at(t,this.array),i=at(i,this.array),r=at(r,this.array)),this.array[e+0]=t,this.array[e+
1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,a){return e*=this.itemSize,this.normalized&&(t=at(t,this.array),i=at(i,this.array),r=at(r,this.array),a=at(
a,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.
constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),
normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Lc&&(e.usage=this.usage),e}};var oo=class extends ft{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var lo=class extends ft{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Se=class extends ft{constructor(e,t,i){super(new Float32Array(e),t,i)}},Wm=0,An=new Ce,Bl=new Bt,Nr=new C,xn=new Gn,La=new Gn,Nt=new C,ke=class n extends Ui{constructor(){
super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Wm++}),this.uuid=mi(),this.name="",this.type="BufferGeometry",this.index=null,
this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,
this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(rp(e)?lo:oo)(e,1):
this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){
return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){
this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){
let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let a=new Be().getNormalMatrix(
e);i.applyNormalMatrix(a),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==
null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return An.makeRotationFromQuaternion(
e),this.applyMatrix4(An),this}rotateX(e){return An.makeRotationX(e),this.applyMatrix4(An),this}rotateY(e){return An.makeRotationY(e),this.applyMatrix4(
An),this}rotateZ(e){return An.makeRotationZ(e),this.applyMatrix4(An),this}translate(e,t,i){return An.makeTranslation(e,t,i),this.applyMatrix4(An),this}scale(e,t,i){
return An.makeScale(e,t,i),this.applyMatrix4(An),this}lookAt(e){return Bl.lookAt(e),Bl.updateMatrix(),this.applyMatrix4(Bl.matrix),this}center(){return this.
computeBoundingBox(),this.boundingBox.getCenter(Nr).negate(),this.translate(Nr.x,Nr.y,Nr.z),this}setFromPoints(e){let t=this.getAttribute("position");
if(t===void 0){let i=[];for(let r=0,a=e.length;r<a;r++){let s=e[r];i.push(s.x,s.y,s.z||0)}this.setAttribute("position",new Se(i,3))}else{for(let i=0,r=t.
count;i<r;i++){let a=e[i];t.setXYZ(i,a.x,a.y,a.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use \
.dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gn);let e=this.
attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingBox(): GLBuf\
ferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.
setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let a=t[i];xn.setFromBufferAttribute(a),this.morphTargetsRelative?(Nt.addVectors(this.boundingBox.
min,xn.min),this.boundingBox.expandByPoint(Nt),Nt.addVectors(this.boundingBox.max,xn.max),this.boundingBox.expandByPoint(Nt)):(this.boundingBox.expandByPoint(
xn.min),this.boundingBox.expandByPoint(xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(
this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is like\
ly to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Vn);let e=this.attributes.position,t=this.morphAttributes.
position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding \
sphere.",this),void this.boundingSphere.set(new C,1/0);if(e){let i=this.boundingSphere.center;if(xn.setFromBufferAttribute(e),t)for(let a=0,s=t.length;a<
s;a++){let o=t[a];La.setFromBufferAttribute(o),this.morphTargetsRelative?(Nt.addVectors(xn.min,La.min),xn.expandByPoint(Nt),Nt.addVectors(xn.max,La.max),
xn.expandByPoint(Nt)):(xn.expandByPoint(La.min),xn.expandByPoint(La.max))}xn.getCenter(i);let r=0;for(let a=0,s=e.count;a<s;a++)Nt.fromBufferAttribute(
e,a),r=Math.max(r,i.distanceToSquared(Nt));if(t)for(let a=0,s=t.length;a<s;a++){let o=t[a],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Nt.
fromBufferAttribute(o,c),l&&(Nr.fromBufferAttribute(e,c),Nt.add(Nr)),r=Math.max(r,i.distanceToSquared(Nt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(
this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely t\
o have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.
error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let i=t.position,r=t.normal,a=t.
uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ft(new Float32Array(4*i.count),4));let s=this.getAttribute("tangent"),o=[],l=[];
for(let P=0;P<i.count;P++)o[P]=new C,l[P]=new C;let c=new C,h=new C,u=new C,p=new re,d=new re,m=new re,g=new C,f=new C;function v(P,U,B){c.fromBufferAttribute(
i,P),h.fromBufferAttribute(i,U),u.fromBufferAttribute(i,B),p.fromBufferAttribute(a,P),d.fromBufferAttribute(a,U),m.fromBufferAttribute(a,B),h.sub(c),u.
sub(c),d.sub(p),m.sub(p);let N=1/(d.x*m.y-m.x*d.y);isFinite(N)&&(g.copy(h).multiplyScalar(m.y).addScaledVector(u,-d.y).multiplyScalar(N),f.copy(u).multiplyScalar(
d.x).addScaledVector(h,-m.x).multiplyScalar(N),o[P].add(g),o[U].add(g),o[B].add(g),l[P].add(f),l[U].add(f),l[B].add(f))}let x=this.groups;x.length===0&&
(x=[{start:0,count:e.count}]);for(let P=0,U=x.length;P<U;++P){let B=x[P],N=B.start;for(let O=N,F=N+B.count;O<F;O+=3)v(e.getX(O+0),e.getX(O+1),e.getX(O+
2))}let _=new C,y=new C,b=new C,M=new C;function S(P){b.fromBufferAttribute(r,P),M.copy(b);let U=o[P];_.copy(U),_.sub(b.multiplyScalar(b.dot(U))).normalize(),
y.crossVectors(M,U);let B=y.dot(l[P])<0?-1:1;s.setXYZW(P,_.x,_.y,_.z,B)}for(let P=0,U=x.length;P<U;++P){let B=x[P],N=B.start;for(let O=N,F=N+B.count;O<
F;O+=3)S(e.getX(O+0)),S(e.getX(O+1)),S(e.getX(O+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.
getAttribute("normal");if(i===void 0)i=new ft(new Float32Array(3*t.count),3),this.setAttribute("normal",i);else for(let p=0,d=i.count;p<d;p++)i.setXYZ(
p,0,0,0);let r=new C,a=new C,s=new C,o=new C,l=new C,c=new C,h=new C,u=new C;if(e)for(let p=0,d=e.count;p<d;p+=3){let m=e.getX(p+0),g=e.getX(p+1),f=e.
getX(p+2);r.fromBufferAttribute(t,m),a.fromBufferAttribute(t,g),s.fromBufferAttribute(t,f),h.subVectors(s,a),u.subVectors(r,a),h.cross(u),o.fromBufferAttribute(
i,m),l.fromBufferAttribute(i,g),c.fromBufferAttribute(i,f),o.add(h),l.add(h),c.add(h),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(g,l.x,l.y,l.z),i.setXYZ(f,c.x,c.
y,c.z)}else for(let p=0,d=t.count;p<d;p+=3)r.fromBufferAttribute(t,p+0),a.fromBufferAttribute(t,p+1),s.fromBufferAttribute(t,p+2),h.subVectors(s,a),u.
subVectors(r,a),h.cross(u),i.setXYZ(p+0,h.x,h.y,h.z),i.setXYZ(p+1,h.x,h.y,h.z),i.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){
let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Nt.fromBufferAttribute(e,t),Nt.normalize(),e.setXYZ(t,Nt.x,Nt.y,Nt.z)}toNonIndexed(){function e(o,l){
let c=o.array,h=o.itemSize,u=o.normalized,p=new c.constructor(l.length*h),d=0,m=0;for(let g=0,f=l.length;g<f;g++){d=o.isInterleavedBufferAttribute?l[g]*
o.data.stride+o.offset:l[g]*h;for(let v=0;v<h;v++)p[m++]=c[d++]}return new ft(p,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.to\
NonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let o in r){let l=e(r[o],i);t.setAttribute(
o,l)}let a=this.morphAttributes;for(let o in a){let l=[],c=a[o];for(let h=0,u=c.length;h<u;h++){let p=e(c[h],i);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=
this.morphTargetsRelative;let s=this.groups;for(let o=0,l=s.length;o<l;o++){let c=s[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={
metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),
Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);
return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.
attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},a=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],
h=[];for(let u=0,p=c.length;u<p;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(r[l]=h,a=!0)}a&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=
this.morphTargetsRelative);let s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(e.data.
boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes=
{},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(
i.clone(t));let r=e.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(t))}let a=e.morphAttributes;for(let c in a){let h=[],u=a[c];for(let p=0,
d=u.length;p<d;p++)h.push(u[p].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let s=e.groups;for(let c=0,h=s.length;c<
h;c++){let u=s[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==
null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){
this.dispatchEvent({type:"dispose"})}},nd=new Ce,Zi=new ea,As=new Vn,id=new C,Cs=new C,Rs=new C,Ps=new C,Fl=new C,Is=new C,rd=new C,Ls=new C,Ae=class extends Bt{constructor(e=new ke,t=new Qe){
super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==
void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.
morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.
geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,
a=i.length;r<a;r++){let s=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}getVertexPosition(e,t){let i=this.
geometry,r=i.attributes.position,a=i.morphAttributes.position,s=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(a&&
o){Is.set(0,0,0);for(let l=0,c=a.length;l<c;l++){let h=o[l],u=a[l];h!==0&&(Fl.fromBufferAttribute(u,e),s?Is.addScaledVector(Fl,h):Is.addScaledVector(Fl.
sub(t),h))}t.add(Is)}return t}raycast(e,t){let i=this.geometry,r=this.material,a=this.matrixWorld;if(r!==void 0){if(i.boundingSphere===null&&i.computeBoundingSphere(),
As.copy(i.boundingSphere),As.applyMatrix4(a),Zi.copy(e.ray).recast(e.near),As.containsPoint(Zi.origin)===!1&&(Zi.intersectSphere(As,id)===null||Zi.origin.
distanceToSquared(id)>(e.far-e.near)**2))return;nd.copy(a).invert(),Zi.copy(e.ray).applyMatrix4(nd),i.boundingBox!==null&&Zi.intersectsBox(i.boundingBox)===
!1||this._computeIntersections(e,t,Zi)}}_computeIntersections(e,t,i){let r,a=this.geometry,s=this.material,o=a.index,l=a.attributes.position,c=a.attributes.
uv,h=a.attributes.uv1,u=a.attributes.normal,p=a.groups,d=a.drawRange;if(o!==null)if(Array.isArray(s))for(let m=0,g=p.length;m<g;m++){let f=p[m],v=s[f.
materialIndex];for(let x=Math.max(f.start,d.start),_=Math.min(o.count,Math.min(f.start+f.count,d.start+d.count));x<_;x+=3)r=zs(this,v,e,i,c,h,u,o.getX(
x),o.getX(x+1),o.getX(x+2)),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=f.materialIndex,t.push(r))}else for(let m=Math.max(0,d.start),g=Math.
min(o.count,d.start+d.count);m<g;m+=3)r=zs(this,s,e,i,c,h,u,o.getX(m),o.getX(m+1),o.getX(m+2)),r&&(r.faceIndex=Math.floor(m/3),t.push(r));else if(l!==
void 0)if(Array.isArray(s))for(let m=0,g=p.length;m<g;m++){let f=p[m],v=s[f.materialIndex];for(let x=Math.max(f.start,d.start),_=Math.min(l.count,Math.
min(f.start+f.count,d.start+d.count));x<_;x+=3)r=zs(this,v,e,i,c,h,u,x,x+1,x+2),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=f.materialIndex,t.
push(r))}else for(let m=Math.max(0,d.start),g=Math.min(l.count,d.start+d.count);m<g;m+=3)r=zs(this,s,e,i,c,h,u,m,m+1,m+2),r&&(r.faceIndex=Math.floor(m/
3),t.push(r))}};function zs(n,e,t,i,r,a,s,o,l,c){n.getVertexPosition(o,Cs),n.getVertexPosition(l,Rs),n.getVertexPosition(c,Ps);let h=(function(u,p,d,m,g,f,v,x){
let _;if(_=p.side===1?m.intersectTriangle(v,f,g,!0,x):m.intersectTriangle(g,f,v,p.side===0,x),_===null)return null;Ls.copy(x),Ls.applyMatrix4(u.matrixWorld);
let y=d.ray.origin.distanceTo(Ls);return y<d.near||y>d.far?null:{distance:y,point:Ls.clone(),object:u}})(n,e,t,i,Cs,Rs,Ps,rd);if(h){let u=new C;fi.getBarycoord(
rd,Cs,Rs,Ps,u),r&&(h.uv=fi.getInterpolatedAttribute(r,o,l,c,u,new re)),a&&(h.uv1=fi.getInterpolatedAttribute(a,o,l,c,u,new re)),s&&(h.normal=fi.getInterpolatedAttribute(
s,o,l,c,u,new C),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let p={a:o,b:l,c,normal:new C,materialIndex:0};fi.getNormal(Cs,Rs,Ps,p.normal),
h.face=p,h.barycoord=u}return h}var vt=class n extends ke{constructor(e=1,t=1,i=1,r=1,a=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,
height:t,depth:i,widthSegments:r,heightSegments:a,depthSegments:s};let o=this;r=Math.floor(r),a=Math.floor(a),s=Math.floor(s);let l=[],c=[],h=[],u=[],
p=0,d=0;function m(g,f,v,x,_,y,b,M,S,P,U){let B=y/S,N=b/P,O=y/2,F=b/2,k=M/2,q=S+1,X=P+1,te=0,$=0,ge=new C;for(let xe=0;xe<X;xe++){let K=xe*N-F;for(let H=0;H<
q;H++){let Q=H*B-O;ge[g]=Q*x,ge[f]=K*_,ge[v]=k,c.push(ge.x,ge.y,ge.z),ge[g]=0,ge[f]=0,ge[v]=M>0?1:-1,h.push(ge.x,ge.y,ge.z),u.push(H/S),u.push(1-xe/P),
te+=1}}for(let xe=0;xe<P;xe++)for(let K=0;K<S;K++){let H=p+K+q*xe,Q=p+K+q*(xe+1),he=p+(K+1)+q*(xe+1),le=p+(K+1)+q*xe;l.push(H,Q,le),l.push(Q,he,le),$+=
6}o.addGroup(d,$,U),d+=$,p+=te}m("z","y","x",-1,-1,i,t,e,s,a,0),m("z","y","x",1,-1,i,t,-e,s,a,1),m("x","z","y",1,1,e,i,t,r,s,2),m("x","z","y",1,-1,e,i,
-t,r,s,3),m("x","y","z",1,-1,e,t,i,r,a,4),m("x","y","z",-1,-1,e,t,-i,r,a,5),this.setIndex(l),this.setAttribute("position",new Se(c,3)),this.setAttribute(
"normal",new Se(h,3)),this.setAttribute("uv",new Se(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){
return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function ta(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){
let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.
warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(
r)?e[t][i]=r.slice():e[t][i]=r}}return e}function Qt(n){let e={};for(let t=0;t<n.length;t++){let i=ta(n[t]);for(let r in i)e[r]=i[r]}return e}function sp(n){
let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:et.workingColorSpace}var Xm={clone:ta,merge:Qt},
tn=class extends Di{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=
[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,
multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=
null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ta(
e.uniforms),this.uniformsGroups=(function(t){let i=[];for(let r=0;r<t.length;r++)i.push(t[r].clone());return i})(e.uniformsGroups),this.defines=Object.
assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,
this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms=
{};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]=
{type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.
isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m\
4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=
this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.
keys(i).length>0&&(t.extensions=i),t}},qa=class extends Bt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ce,this.
projectionMatrix=new Ce,this.projectionMatrixInverse=new Ce,this.coordinateSystem=Qr}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),
this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){
return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){
super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Li=new C,ad=new re,
sd=new re,en=class extends qa{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=
1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.
copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.
assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*zc*Math.atan(
t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*eo*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*zc*Math.atan(
Math.tan(.5*eo*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,
1)}getViewBounds(e,t,i){Li.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Li.x,Li.y).multiplyScalar(-e/Li.z),Li.set(1,1,.5).applyMatrix4(
this.projectionMatrixInverse),i.set(Li.x,Li.y).multiplyScalar(-e/Li.z)}getViewSize(e,t){return this.getViewBounds(e,ad,sd),t.subVectors(sd,ad)}setViewOffset(e,t,i,r,a,s){
this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.
fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){
this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*eo*this.fov)/this.zoom,
i=2*t,r=this.aspect*i,a=-.5*r,s=this.view;if(this.view!==null&&this.view.enabled){let l=s.fullWidth,c=s.fullHeight;a+=s.offsetX*r/l,t-=s.offsetY*i/c,r*=
s.width/l,i*=s.height/c}let o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-i,e,this.far,this.coordinateSystem),
this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,
t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},
this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Or=-90,Oc=class extends Bt{constructor(e,t,i){super(),this.type=
"CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new en(Or,1,e,t);r.layers=this.layers,this.add(r);let a=new en(
Or,1,e,t);a.layers=this.layers,this.add(a);let s=new en(Or,1,e,t);s.layers=this.layers,this.add(s);let o=new en(Or,1,e,t);o.layers=this.layers,this.add(
o);let l=new en(Or,1,e,t);l.layers=this.layers,this.add(l);let c=new en(Or,1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.
coordinateSystem,t=this.children.concat(),[i,r,a,s,o,l]=t;for(let c of t)this.remove(c);if(e===Qr)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(
-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(e!==
no)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(
1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let c of t)
this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==
e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,s,o,l,c,h]=this.children,u=e.getRenderTarget(),p=e.
getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(
i,0,r),e.render(t,a),e.setRenderTarget(i,1,r),e.render(t,s),e.setRenderTarget(i,2,r),e.render(t,o),e.setRenderTarget(i,3,r),e.render(t,l),e.setRenderTarget(
i,4,r),e.render(t,c),i.texture.generateMipmaps=g,e.setRenderTarget(i,5,r),e.render(t,h),e.setRenderTarget(u,p,d),e.xr.enabled=m,i.texture.needsPMREMUpdate=
!0}},co=class extends cn{constructor(e,t,i,r,a,s,o,l,c,h){super(e=e!==void 0?e:[],t=t!==void 0?t:Zr,i,r,a,s,o,l,c,h),this.isCubeTexture=!0,this.flipY=
!1}get images(){return this.image}set images(e){this.image=e}},Bc=class extends yn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;
let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new co(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,
t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=
t.minFilter!==void 0?t.minFilter:Fn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=
t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new vt(5,5,5),a=new tn({name:"CubemapFromEquirect",uniforms:ta(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:1,
blending:0});a.uniforms.tEquirect.value=t;let s=new Ae(r,a),o=t.minFilter;return t.minFilter===Xr&&(t.minFilter=Fn),new Oc(1,10,this).update(e,s),t.minFilter=
o,s.geometry.dispose(),s.material.dispose(),this}clear(e,t,i,r){let a=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,i,r);
e.setRenderTarget(a)}},kl=new C,jm=new C,qm=new Be,pi=class{constructor(e=new C(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.
normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.
normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=kl.subVectors(i,t).cross(jm.subVectors(e,t)).normalize();return this.
setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();
return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.
normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.
normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(kl),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.
start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return a<0||a>1?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){let t=this.distanceToPoint(
e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(
this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||qm.getNormalMatrix(e),r=this.coplanarPoint(
kl).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),
this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ji=new Vn,Us=new C,na=class{constructor(e=new pi,t=new pi,i=new pi,r=new pi,a=new pi,s=new pi){
this.planes=[e,t,i,r,a,s]}set(e,t,i,r,a,s){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(a),o[5].copy(s),this}copy(e){
let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=2e3){let i=this.planes,r=e.elements,a=r[0],s=r[1],
o=r[2],l=r[3],c=r[4],h=r[5],u=r[6],p=r[7],d=r[8],m=r[9],g=r[10],f=r[11],v=r[12],x=r[13],_=r[14],y=r[15];if(i[0].setComponents(l-a,p-c,f-d,y-v).normalize(),
i[1].setComponents(l+a,p+c,f+d,y+v).normalize(),i[2].setComponents(l+s,p+h,f+m,y+x).normalize(),i[3].setComponents(l-s,p-h,f-m,y-x).normalize(),i[4].setComponents(
l-o,p-u,f-g,y-_).normalize(),t===Qr)i[5].setComponents(l+o,p+u,f+g,y+_).normalize();else{if(t!==no)throw new Error("THREE.Frustum.setFromProjectionMat\
rix(): Invalid coordinate system: "+t);i[5].setComponents(o,u,g,_).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===
null&&e.computeBoundingSphere(),Ji.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),
Ji.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ji)}intersectsSprite(e){return Ji.center.set(0,0,0),Ji.radius=.7071067811865476,
Ji.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ji)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(
i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(Us.x=r.normal.x>0?e.max.x:e.min.x,Us.y=r.normal.y>0?e.max.
y:e.min.y,Us.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Us)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(
e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function op(){let n=null,e=!1,t=null,i=null;function r(a,s){t(a,s),i=n.requestAnimationFrame(
r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(a){
t=a},setContext:function(a){n=a}}}function Ym(n){let e=new WeakMap;return{get:function(t){return t.isInterleavedBufferAttribute&&(t=t.data),e.get(t)},
remove:function(t){t.isInterleavedBufferAttribute&&(t=t.data);let i=e.get(t);i&&(n.deleteBuffer(i.buffer),e.delete(t))},update:function(t,i){if(t.isInterleavedBufferAttribute&&
(t=t.data),t.isGLBufferAttribute){let a=e.get(t);return void((!a||a.version<t.version)&&e.set(t,{buffer:t.buffer,type:t.type,bytesPerElement:t.elementSize,
version:t.version}))}let r=e.get(t);if(r===void 0)e.set(t,(function(a,s){let o=a.array,l=a.usage,c=o.byteLength,h=n.createBuffer(),u;if(n.bindBuffer(s,
h),n.bufferData(s,o,l),a.onUploadCallback(),o instanceof Float32Array)u=n.FLOAT;else if(o instanceof Uint16Array)u=a.isFloat16BufferAttribute?n.HALF_FLOAT:
n.UNSIGNED_SHORT;else if(o instanceof Int16Array)u=n.SHORT;else if(o instanceof Uint32Array)u=n.UNSIGNED_INT;else if(o instanceof Int32Array)u=n.INT;else if(o instanceof
Int8Array)u=n.BYTE;else if(o instanceof Uint8Array)u=n.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes:\
 Unsupported buffer data format: "+o);u=n.UNSIGNED_BYTE}return{buffer:h,type:u,bytesPerElement:o.BYTES_PER_ELEMENT,version:a.version,size:c}})(t,i));else if(r.
version<t.version){if(r.size!==t.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not mat\
ch the original size. Resizing buffer attributes is not supported.");(function(a,s,o){let l=s.array,c=s.updateRanges;if(n.bindBuffer(o,a),c.length===0)
n.bufferSubData(o,0,l);else{c.sort(((u,p)=>u.start-p.start));let h=0;for(let u=1;u<c.length;u++){let p=c[h],d=c[u];d.start<=p.start+p.count+1?p.count=
Math.max(p.count,d.start+d.count-p.start):(++h,c[h]=d)}c.length=h+1;for(let u=0,p=c.length;u<p;u++){let d=c[u];n.bufferSubData(o,d.start*l.BYTES_PER_ELEMENT,
l,d.start,d.count)}s.clearUpdateRanges()}s.onUploadCallback()})(r.buffer,t,i),r.version=t.version}}}}var ot=class n extends ke{constructor(e=1,t=1,i=1,r=1){
super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let a=e/2,s=t/2,o=Math.floor(i),l=Math.floor(r),
c=o+1,h=l+1,u=e/o,p=t/l,d=[],m=[],g=[],f=[];for(let v=0;v<h;v++){let x=v*p-s;for(let _=0;_<c;_++){let y=_*u-a;m.push(y,-x,0),g.push(0,0,1),f.push(_/o),
f.push(1-v/l)}}for(let v=0;v<l;v++)for(let x=0;x<o;x++){let _=x+c*v,y=x+c*(v+1),b=x+1+c*(v+1),M=x+1+c*v;d.push(_,y,M),d.push(y,b,M)}this.setIndex(d),this.
setAttribute("position",new Se(m,3)),this.setAttribute("normal",new Se(g,3)),this.setAttribute("uv",new Se(f,2))}copy(e){return super.copy(e),this.parameters=
Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},je={alphahash_fragment:`#ifde\
f USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:"gl_FragColor = linearToOutputTexel( gl_FragColor );",colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {\

	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3\
( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) )\
 ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisot\
ropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDi\
r, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir\
, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, \
const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, c\
onst in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryVie\
wDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, materi\
al.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryView\
Dir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFa\
ctor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThickn\
essMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dot\
TL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness )\
 {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in\
 float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roug\
hness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 g\
eometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewD\
ir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness\
 );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDi\
r, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, \
const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout Reflecte\
dLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoat\
F90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iri\
descenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiSc\
attering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShado\
w.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightSh\
adow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadow\
Intensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directio\
nalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material\
, reflectedLight );
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 \
- 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float s\
hadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS \
> 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.s\
hadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowR\
adius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLig\
ht.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIG\
HT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texC\
olor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distanceRGBA_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distanceRGBA_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular \
+ totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},ve={common:{diffuse:{value:new Me(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{
value:new Be},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Be}},envmap:{envMap:{value:null},envMapRotation:{
value:new Be},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},
aoMapTransform:{value:new Be}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Be}},bumpmap:{bumpMap:{value:null},
bumpMapTransform:{value:new Be},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Be},normalScale:{value:new re(1,1)}},
displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Be},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{
emissiveMap:{value:null},emissiveMapTransform:{value:new Be}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Be}},roughnessmap:{
roughnessMap:{value:null},roughnessMapTransform:{value:new Be}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},
fogFar:{value:2e3},fogColor:{value:new Me(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{
direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},
directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},
penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},
spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},
pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},
pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{
value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Me(16777215)},opacity:{
value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0},uvTransform:{value:new Be}},
sprite:{diffuse:{value:new Me(16777215)},opacity:{value:1},center:{value:new re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Be},
alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}}},$n={basic:{uniforms:Qt([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,
ve.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:Qt([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,
ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new Me(0)}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.
meshlambert_frag},phong:{uniforms:Qt([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,
ve.fog,ve.lights,{emissive:{value:new Me(0)},specular:{value:new Me(1118481)},shininess:{value:30}}]),vertexShader:je.meshphong_vert,fragmentShader:je.
meshphong_frag},standard:{uniforms:Qt([ve.common,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.roughnessmap,
ve.metalnessmap,ve.fog,ve.lights,{emissive:{value:new Me(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,
fragmentShader:je.meshphysical_frag},toon:{uniforms:Qt([ve.common,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.gradientmap,
ve.fog,ve.lights,{emissive:{value:new Me(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:Qt([ve.common,ve.bumpmap,
ve.normalmap,ve.displacementmap,ve.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:Qt(
[ve.points,ve.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:Qt([ve.common,ve.fog,{scale:{value:1},dashSize:{value:1},
totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:Qt([ve.common,ve.displacementmap]),vertexShader:je.
depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:Qt([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,{opacity:{value:1}}]),vertexShader:je.
meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:Qt([ve.sprite,ve.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},
background:{uniforms:{uvTransform:{value:new Be},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},
backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Be}},
vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.
cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distanceRGBA:{
uniforms:Qt([ve.common,ve.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distanceRGBA_vert,
fragmentShader:je.distanceRGBA_frag},shadow:{uniforms:Qt([ve.lights,ve.fog,{color:{value:new Me(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.
shadow_frag}};$n.physical={uniforms:Qt([$n.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Be},clearcoatNormalMap:{
value:null},clearcoatNormalMapTransform:{value:new Be},clearcoatNormalScale:{value:new re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},
clearcoatRoughnessMapTransform:{value:new Be},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Be},
iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{
value:new Be},sheen:{value:0},sheenColor:{value:new Me(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Be},sheenRoughness:{value:1},sheenRoughnessMap:{
value:null},sheenRoughnessMapTransform:{value:new Be},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Be},transmissionSamplerSize:{
value:new re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Be},attenuationDistance:{
value:0},attenuationColor:{value:new Me(0)},specularColor:{value:new Me(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Be},
specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Be},anisotropyVector:{value:new re},anisotropyMap:{
value:null},anisotropyMapTransform:{value:new Be}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};var Ds={r:0,b:0,g:0},Ki=new bt,
Zm=new Ce;function Jm(n,e,t,i,r,a,s){let o=new Me(0),l,c,h=a===!0?0:1,u=null,p=0,d=null;function m(f){let v=f.isScene===!0?f.background:null;return v&&
v.isTexture&&(v=(f.backgroundBlurriness>0?t:e).get(v)),v}function g(f,v){f.getRGB(Ds,sp(n)),i.buffers.color.setClear(Ds.r,Ds.g,Ds.b,v,s)}return{getClearColor:function(){
return o},setClearColor:function(f,v=1){o.set(f),h=v,g(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(f){h=f,g(o,h)},render:function(f){
let v=!1,x=m(f);x===null?g(o,h):x&&x.isColor&&(g(x,1),v=!0);let _=n.xr.getEnvironmentBlendMode();_==="additive"?i.buffers.color.setClear(0,0,0,1,s):_===
"alpha-blend"&&i.buffers.color.setClear(0,0,0,0,s),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(
!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))},addToRenderList:function(f,v){let x=m(v);x&&(x.isCubeTexture||x.mapping===Ao)?(c===
void 0&&(c=new Ae(new vt(1,1,1),new tn({name:"BackgroundCubeMaterial",uniforms:ta($n.backgroundCube.uniforms),vertexShader:$n.backgroundCube.vertexShader,
fragmentShader:$n.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute(
"uv"),c.onBeforeRender=function(_,y,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.
uniforms.envMap.value}}),r.update(c)),Ki.copy(v.backgroundRotation),Ki.x*=-1,Ki.y*=-1,Ki.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Ki.y*=-1,
Ki.z*=-1),c.material.uniforms.envMap.value=x,c.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,c.material.uniforms.
backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.
value.setFromMatrix4(Zm.makeRotationFromEuler(Ki)),c.material.toneMapped=et.getTransfer(x.colorSpace)!==rt,u===x&&p===x.version&&d===n.toneMapping||(c.
material.needsUpdate=!0,u=x,p=x.version,d=n.toneMapping),c.layers.enableAll(),f.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&
(l=new Ae(new ot(2,2),new tn({name:"BackgroundMaterial",uniforms:ta($n.background.uniforms),vertexShader:$n.background.vertexShader,fragmentShader:$n.
background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){
return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.
toneMapped=et.getTransfer(x.colorSpace)!==rt,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),u===x&&p===
x.version&&d===n.toneMapping||(l.material.needsUpdate=!0,u=x,p=x.version,d=n.toneMapping),l.layers.enableAll(),f.unshift(l,l.geometry,l.material,0,0,null))}}}
function Km(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=c(null),a=r,s=!1;function o(v){return n.bindVertexArray(v)}function l(v){return n.deleteVertexArray(
v)}function c(v){let x=[],_=[],y=[];for(let b=0;b<t;b++)x[b]=0,_[b]=0,y[b]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:x,enabledAttributes:_,
attributeDivisors:y,object:v,attributes:{},index:null}}function h(){let v=a.newAttributes;for(let x=0,_=v.length;x<_;x++)v[x]=0}function u(v){p(v,0)}function p(v,x){
let _=a.newAttributes,y=a.enabledAttributes,b=a.attributeDivisors;_[v]=1,y[v]===0&&(n.enableVertexAttribArray(v),y[v]=1),b[v]!==x&&(n.vertexAttribDivisor(
v,x),b[v]=x)}function d(){let v=a.newAttributes,x=a.enabledAttributes;for(let _=0,y=x.length;_<y;_++)x[_]!==v[_]&&(n.disableVertexAttribArray(_),x[_]=
0)}function m(v,x,_,y,b,M,S){S===!0?n.vertexAttribIPointer(v,x,_,b,M):n.vertexAttribPointer(v,x,_,y,b,M)}function g(){f(),s=!0,a!==r&&(a=r,o(a.object))}
function f(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:function(v,x,_,y,b){let M=!1,S=(function(P,U,B){let N=B.wireframe===!0,O=i[P.id];
O===void 0&&(O={},i[P.id]=O);let F=O[U.id];F===void 0&&(F={},O[U.id]=F);let k=F[N];return k===void 0&&(k=c(n.createVertexArray()),F[N]=k),k})(y,_,x);a!==
S&&(a=S,o(a.object)),M=(function(P,U,B,N){let O=a.attributes,F=U.attributes,k=0,q=B.getAttributes();for(let X in q)if(q[X].location>=0){let te=O[X],$=F[X];
if($===void 0&&(X==="instanceMatrix"&&P.instanceMatrix&&($=P.instanceMatrix),X==="instanceColor"&&P.instanceColor&&($=P.instanceColor)),te===void 0||te.
attribute!==$||$&&te.data!==$.data)return!0;k++}return a.attributesNum!==k||a.index!==N})(v,y,_,b),M&&(function(P,U,B,N){let O={},F=U.attributes,k=0,q=B.
getAttributes();for(let X in q)if(q[X].location>=0){let te=F[X];te===void 0&&(X==="instanceMatrix"&&P.instanceMatrix&&(te=P.instanceMatrix),X==="insta\
nceColor"&&P.instanceColor&&(te=P.instanceColor));let $={};$.attribute=te,te&&te.data&&($.data=te.data),O[X]=$,k++}a.attributes=O,a.attributesNum=k,a.
index=N})(v,y,_,b),b!==null&&e.update(b,n.ELEMENT_ARRAY_BUFFER),(M||s)&&(s=!1,(function(P,U,B,N){h();let O=N.attributes,F=B.getAttributes(),k=U.defaultAttributeValues;
for(let q in F){let X=F[q];if(X.location>=0){let te=O[q];if(te===void 0&&(q==="instanceMatrix"&&P.instanceMatrix&&(te=P.instanceMatrix),q==="instanceC\
olor"&&P.instanceColor&&(te=P.instanceColor)),te!==void 0){let $=te.normalized,ge=te.itemSize,xe=e.get(te);if(xe===void 0)continue;let K=xe.buffer,H=xe.
type,Q=xe.bytesPerElement,he=H===n.INT||H===n.UNSIGNED_INT||te.gpuType===wh;if(te.isInterleavedBufferAttribute){let le=te.data,E=le.stride,w=te.offset;
if(le.isInstancedInterleavedBuffer){for(let A=0;A<X.locationSize;A++)p(X.location+A,le.meshPerAttribute);P.isInstancedMesh!==!0&&N._maxInstanceCount===
void 0&&(N._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let A=0;A<X.locationSize;A++)u(X.location+A);n.bindBuffer(n.ARRAY_BUFFER,K);for(let A=0;A<
X.locationSize;A++)m(X.location+A,ge/X.locationSize,H,$,E*Q,(w+ge/X.locationSize*A)*Q,he)}else{if(te.isInstancedBufferAttribute){for(let le=0;le<X.locationSize;le++)
p(X.location+le,te.meshPerAttribute);P.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let le=0;le<
X.locationSize;le++)u(X.location+le);n.bindBuffer(n.ARRAY_BUFFER,K);for(let le=0;le<X.locationSize;le++)m(X.location+le,ge/X.locationSize,H,$,ge*Q,ge/
X.locationSize*le*Q,he)}}else if(k!==void 0){let $=k[q];if($!==void 0)switch($.length){case 2:n.vertexAttrib2fv(X.location,$);break;case 3:n.vertexAttrib3fv(
X.location,$);break;case 4:n.vertexAttrib4fv(X.location,$);break;default:n.vertexAttrib1fv(X.location,$)}}}}d()})(v,x,_,y),b!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,
e.get(b).buffer))},reset:g,resetDefaultState:f,dispose:function(){g();for(let v in i){let x=i[v];for(let _ in x){let y=x[_];for(let b in y)l(y[b].object),
delete y[b];delete x[_]}delete i[v]}},releaseStatesOfGeometry:function(v){if(i[v.id]===void 0)return;let x=i[v.id];for(let _ in x){let y=x[_];for(let b in y)
l(y[b].object),delete y[b];delete x[_]}delete i[v.id]},releaseStatesOfProgram:function(v){for(let x in i){let _=i[x];if(_[v.id]===void 0)continue;let y=_[v.
id];for(let b in y)l(y[b].object),delete y[b];delete _[v.id]}},initAttributes:h,enableAttribute:u,disableUnusedAttributes:d}}function $m(n,e,t){let i;
function r(a,s,o){o!==0&&(n.drawArraysInstanced(i,a,s,o),t.update(s,i,o))}this.setMode=function(a){i=a},this.render=function(a,s){n.drawArrays(i,a,s),
t.update(s,i,1)},this.renderInstances=r,this.renderMultiDraw=function(a,s,o){if(o===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,a,0,s,0,
o);let l=0;for(let c=0;c<o;c++)l+=s[c];t.update(l,i,1)},this.renderMultiDrawInstances=function(a,s,o,l){if(o===0)return;let c=e.get("WEBGL_multi_draw");
if(c===null)for(let h=0;h<a.length;h++)r(a[h],s[h],l[h]);else{c.multiDrawArraysInstancedWEBGL(i,a,0,s,0,l,0,o);let h=0;for(let u=0;u<o;u++)h+=s[u]*l[u];
t.update(h,i,1)}}}function Qm(n,e,t,i){let r;function a(p){if(p==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.
getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,
n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let s=t.precision!==void 0?t.precision:
"highp",o=a(s);o!==s&&(console.warn("THREE.WebGLRenderer:",s,"not supported, using",o,"instead."),s=o);let l=t.logarithmicDepthBuffer===!0,c=t.reverseDepthBuffer===
!0&&e.has("EXT_clip_control"),h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),u=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS);return{isWebGL2:!0,getMaxAnisotropy:function(){
if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let p=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else
r=0;return r},getMaxPrecision:a,textureFormatReadable:function(p){return p===ti||i.convert(p)===n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(p){
let d=p===Ni&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(p!==ii&&i.convert(p)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&
p!==ei&&!d)},precision:s,logarithmicDepthBuffer:l,reverseDepthBuffer:c,maxTextures:h,maxVertexTextures:u,maxTextureSize:n.getParameter(n.MAX_TEXTURE_SIZE),
maxCubemapSize:n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:n.getParameter(n.MAX_VERTEX_ATTRIBS),maxVertexUniforms:n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),
maxVaryings:n.getParameter(n.MAX_VARYING_VECTORS),maxFragmentUniforms:n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),vertexTextures:u>0,maxSamples:n.getParameter(
n.MAX_SAMPLES)}}function eg(n){let e=this,t=null,i=0,r=!1,a=!1,s=new pi,o=new Be,l={value:null,needsUpdate:!1};function c(h,u,p,d){let m=h!==null?h.length:
0,g=null;if(m!==0){if(g=l.value,d!==!0||g===null){let f=p+4*m,v=u.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<f)&&(g=new Float32Array(
f));for(let x=0,_=p;x!==m;++x,_+=4)s.copy(h[x]).applyMatrix4(v,o),s.normal.toArray(g,_),g[_+3]=s.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=
m,e.numIntersection=0,g}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let p=h.length!==0||u||i!==0||r;return r=u,i=h.
length,p},this.beginShadows=function(){a=!0,c(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(h,u){t=c(h,u,0)},this.setState=function(h,u,p){
let d=h.clippingPlanes,m=h.clipIntersection,g=h.clipShadows,f=n.get(h);if(!r||d===null||d.length===0||a&&!g)a?c(null):(function(){l.value!==t&&(l.value=
t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0})();else{let v=a?0:i,x=4*v,_=f.clippingState||null;l.value=_,_=c(d,u,x,p);for(let y=0;y!==x;++y)
_[y]=t[y];f.clippingState=_,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=v}}}function tg(n){let e=new WeakMap;function t(r,a){return a===nc?
r.mapping=Zr:a===ic&&(r.mapping=Jr),r}function i(r){let a=r.target;a.removeEventListener("dispose",i);let s=e.get(a);s!==void 0&&(e.delete(a),s.dispose())}
return{get:function(r){if(r&&r.isTexture){let a=r.mapping;if(a===nc||a===ic){if(e.has(r))return t(e.get(r).texture,r.mapping);{let s=r.image;if(s&&s.height>
0){let o=new Bc(s.height);return o.fromEquirectangularTexture(n,r),e.set(r,o),r.addEventListener("dispose",i),t(o.texture,r.mapping)}return null}}}return r},
dispose:function(){e=new WeakMap}}}var ia=class extends qa{constructor(e=-1,t=1,i=1,r=-1,a=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="O\
rthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=a,this.far=s,this.updateProjectionMatrix()}copy(e,t){
return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=
e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,a,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,
offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=
a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){
let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=i-e,s=i+e,o=r+
t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/
this.zoom;a+=c*this.view.offsetX,s=a+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(a,s,o,l,this.
near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.
zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=
this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},od=[.125,.215,.35,.446,.526,.582],za=20,Gl=new ia,ld=new Me,Vl=null,Hl=0,Wl=0,
Xl=!1,Qi=(1+Math.sqrt(5))/2,Br=1/Qi,cd=[new C(-Qi,Br,0),new C(Qi,Br,0),new C(-Br,0,Qi),new C(Br,0,Qi),new C(0,Qi,-Br),new C(0,Qi,Br),new C(-1,1,-1),new C(
1,1,-1),new C(-1,1,1),new C(1,1,1)],ra=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=
[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100){
Vl=this._renderer.getRenderTarget(),Hl=this._renderer.getActiveCubeFace(),Wl=this._renderer.getActiveMipmapLevel(),Xl=this._renderer.xr.enabled,this._renderer.
xr.enabled=!1,this._setSize(256);let a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(e,i,r,a),t>0&&this._blur(a,0,0,t),this._applyPMREM(
a),this._cleanup(a),a}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){
this._cubemapMaterial===null&&(this._cubemapMaterial=dd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===
null&&(this._equirectMaterial=ud(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.
dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,
this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();
for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Vl,Hl,Wl),this._renderer.xr.enabled=Xl,
e.scissorTest=!1,Ns(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Zr||e.mapping===Jr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].
image.width):this._setSize(e.image.width/4),Vl=this._renderer.getRenderTarget(),Hl=this._renderer.getActiveCubeFace(),Wl=this._renderer.getActiveMipmapLevel(),
Xl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this.
_cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Fn,minFilter:Fn,generateMipmaps:!1,type:Ni,format:ti,
colorSpace:Oi,depthBuffer:!1},r=hd(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==
t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=hd(e,t,i);let{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this.
_lodPlanes,sigmas:this._sigmas}=(function(s){let o=[],l=[],c=[],h=s,u=s-4+1+od.length;for(let p=0;p<u;p++){let d=Math.pow(2,h);l.push(d);let m=1/d;p>s-
4?m=od[p-s+4-1]:p===0&&(m=0),c.push(m);let g=1/(d-2),f=-g,v=1+g,x=[f,f,v,f,v,v,f,f,v,v,f,v],_=6,y=6,b=3,M=2,S=1,P=new Float32Array(b*y*_),U=new Float32Array(
M*y*_),B=new Float32Array(S*y*_);for(let O=0;O<_;O++){let F=O%3*2/3-1,k=O>2?0:-1,q=[F,k,0,F+2/3,k,0,F+2/3,k+1,0,F,k,0,F+2/3,k+1,0,F,k+1,0];P.set(q,b*y*
O),U.set(x,M*y*O);let X=[O,O,O,O,O,O];B.set(X,S*y*O)}let N=new ke;N.setAttribute("position",new ft(P,b)),N.setAttribute("uv",new ft(U,M)),N.setAttribute(
"faceIndex",new ft(B,S)),o.push(N),h>4&&h--}return{lodPlanes:o,sizeLods:l,sigmas:c}})(a)),this._blurMaterial=(function(s,o,l){let c=new Float32Array(za),
h=new C(0,1,0);return new tn({name:"SphericalGaussianBlur",defines:{n:za,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/l,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{
envMap:{value:null},samples:{value:1},weights:{value:c},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:Lh(),
fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:0,depthTest:!1,depthWrite:!1})})(a,e,t)}return r}_compileMaterial(e){let t=new Ae(this._lodPlanes[0],e);this._renderer.compile(t,Gl)}_sceneToCubeUV(e,t,i,r){
let a=new en(90,1,t,i),s=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],l=this._renderer,c=l.autoClear,h=l.toneMapping;l.getClearColor(ld),l.toneMapping=0,l.autoClear=
!1;let u=new Qe({name:"PMREM.Background",side:1,depthWrite:!1,depthTest:!1}),p=new Ae(new vt,u),d=!1,m=e.background;m?m.isColor&&(u.color.copy(m),e.background=
null,d=!0):(u.color.copy(ld),d=!0);for(let g=0;g<6;g++){let f=g%3;f===0?(a.up.set(0,s[g],0),a.lookAt(o[g],0,0)):f===1?(a.up.set(0,0,s[g]),a.lookAt(0,o[g],
0)):(a.up.set(0,s[g],0),a.lookAt(0,0,o[g]));let v=this._cubeSize;Ns(r,f*v,g>2?v:0,v,v),l.setRenderTarget(r),d&&l.render(p,a),l.render(e,a)}p.geometry.
dispose(),p.material.dispose(),l.toneMapping=h,l.autoClear=c,e.background=m}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===Zr||e.mapping===Jr;
r?(this._cubemapMaterial===null&&(this._cubemapMaterial=dd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this.
_equirectMaterial===null&&(this._equirectMaterial=ud());let a=r?this._cubemapMaterial:this._equirectMaterial,s=new Ae(this._lodPlanes[0],a);a.uniforms.
envMap.value=e;let o=this._cubeSize;Ns(t,0,0,3*o,2*o),i.setRenderTarget(t),i.render(s,Gl)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=
!1;let r=this._lodPlanes.length;for(let a=1;a<r;a++){let s=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),o=cd[(r-a-1)%
cd.length];this._blur(e,a-1,a,s,o)}t.autoClear=i}_blur(e,t,i,r,a){let s=this._pingPongRenderTarget;this._halfBlur(e,s,t,i,r,"latitudinal",a),this._halfBlur(
s,e,i,i,r,"longitudinal",a)}_halfBlur(e,t,i,r,a,s,o){let l=this._renderer,c=this._blurMaterial;s!=="latitudinal"&&s!=="longitudinal"&&console.error("b\
lur direction must be either latitudinal or longitudinal!");let h=new Ae(this._lodPlanes[r],c),u=c.uniforms,p=this._sizeLods[i]-1,d=isFinite(a)?Math.PI/
(2*p):2*Math.PI/39,m=a/d,g=isFinite(a)?1+Math.floor(3*m):za;g>za&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${g} s\
amples when the maximum is set to 20`);let f=[],v=0;for(let y=0;y<za;++y){let b=y/m,M=Math.exp(-b*b/2);f.push(M),y===0?v+=M:y<g&&(v+=2*M)}for(let y=0;y<
f.length;y++)f[y]=f[y]/v;u.envMap.value=e.texture,u.samples.value=g,u.weights.value=f,u.latitudinal.value=s==="latitudinal",o&&(u.poleAxis.value=o);let{
_lodMax:x}=this;u.dTheta.value=d,u.mipInt.value=x-i;let _=this._sizeLods[r];Ns(t,3*_*(r>x-4?r-x+4:0),4*(this._cubeSize-_),3*_,2*_),l.setRenderTarget(t),
l.render(h,Gl)}};function hd(n,e,t){let i=new yn(n,e,t);return i.texture.mapping=Ao,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ns(n,e,t,i,r){
n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function ud(){return new tn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Lh(),
fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function dd(){return new tn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Lh(),
fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Lh(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function ng(n){let e=new WeakMap,t=null;function i(r){let a=r.target;a.removeEventListener("dispose",i);let s=e.get(a);s!==void 0&&(e.delete(a),s.dispose())}
return{get:function(r){if(r&&r.isTexture){let a=r.mapping,s=a===nc||a===ic,o=a===Zr||a===Jr;if(s||o){let l=e.get(r),c=l!==void 0?l.texture.pmremVersion:
0;if(r.isRenderTargetTexture&&r.pmremVersion!==c)return t===null&&(t=new ra(n)),l=s?t.fromEquirectangular(r,l):t.fromCubemap(r,l),l.texture.pmremVersion=
r.pmremVersion,e.set(r,l),l.texture;if(l!==void 0)return l.texture;{let h=r.image;return s&&h&&h.height>0||o&&h&&(function(u){let p=0,d=6;for(let m=0;m<
d;m++)u[m]!==void 0&&p++;return p===d})(h)?(t===null&&(t=new ra(n)),l=s?t.fromEquirectangular(r):t.fromCubemap(r),l.texture.pmremVersion=r.pmremVersion,
e.set(r,l),r.addEventListener("dispose",i),l.texture):null}}}return r},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function ig(n){
let e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension(
"MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filt\
er_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compr\
essed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEB\
GL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEB\
GL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_colo\
r_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),
t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&ka("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function rg(n,e,t,i){
let r={},a=new WeakMap;function s(l){let c=l.target;c.index!==null&&e.remove(c.index);for(let u in c.attributes)e.remove(c.attributes[u]);for(let u in c.
morphAttributes){let p=c.morphAttributes[u];for(let d=0,m=p.length;d<m;d++)e.remove(p[d])}c.removeEventListener("dispose",s),delete r[c.id];let h=a.get(
c);h&&(e.remove(h),a.delete(c)),i.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,t.memory.geometries--}function o(l){
let c=[],h=l.index,u=l.attributes.position,p=0;if(h!==null){let g=h.array;p=h.version;for(let f=0,v=g.length;f<v;f+=3){let x=g[f+0],_=g[f+1],y=g[f+2];
c.push(x,_,_,y,y,x)}}else{if(u===void 0)return;{let g=u.array;p=u.version;for(let f=0,v=g.length/3-1;f<v;f+=3){let x=f+0,_=f+1,y=f+2;c.push(x,_,_,y,y,
x)}}}let d=new(rp(c)?lo:oo)(c,1);d.version=p;let m=a.get(l);m&&e.remove(m),a.set(l,d)}return{get:function(l,c){return r[c.id]===!0||(c.addEventListener(
"dispose",s),r[c.id]=!0,t.memory.geometries++),c},update:function(l){let c=l.attributes;for(let u in c)e.update(c[u],n.ARRAY_BUFFER);let h=l.morphAttributes;
for(let u in h){let p=h[u];for(let d=0,m=p.length;d<m;d++)e.update(p[d],n.ARRAY_BUFFER)}},getWireframeAttribute:function(l){let c=a.get(l);if(c){let h=l.
index;h!==null&&c.version<h.version&&o(l)}else o(l);return a.get(l)}}}function ag(n,e,t){let i,r,a;function s(o,l,c){c!==0&&(n.drawElementsInstanced(i,
l,r,o*a,c),t.update(l,i,c))}this.setMode=function(o){i=o},this.setIndex=function(o){r=o.type,a=o.bytesPerElement},this.render=function(o,l){n.drawElements(
i,l,r,o*a),t.update(l,i,1)},this.renderInstances=s,this.renderMultiDraw=function(o,l,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(
i,l,0,r,o,0,c);let h=0;for(let u=0;u<c;u++)h+=l[u];t.update(h,i,1)},this.renderMultiDrawInstances=function(o,l,c,h){if(c===0)return;let u=e.get("WEBGL\
_multi_draw");if(u===null)for(let p=0;p<o.length;p++)s(o[p]/a,l[p],h[p]);else{u.multiDrawElementsInstancedWEBGL(i,l,0,r,o,0,h,0,c);let p=0;for(let d=0;d<
c;d++)p+=l[d]*h[d];t.update(p,i,1)}}}function sg(n){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,
programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,i,r){switch(e.calls++,i){case n.TRIANGLES:
e.triangles+=r*(t/3);break;case n.LINES:e.lines+=r*(t/2);break;case n.LINE_STRIP:e.lines+=r*(t-1);break;case n.LINE_LOOP:e.lines+=r*t;break;case n.POINTS:
e.points+=r*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",i)}}}}function og(n,e,t){let i=new WeakMap,r=new ut;return{update:function(a,s,o){
let l=a.morphTargetInfluences,c=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,h=c!==void 0?c.length:0,u=i.get(s);if(u===
void 0||u.count!==h){let P=function(){M.dispose(),i.delete(s),s.removeEventListener("dispose",P)};u!==void 0&&u.texture.dispose();let p=s.morphAttributes.
position!==void 0,d=s.morphAttributes.normal!==void 0,m=s.morphAttributes.color!==void 0,g=s.morphAttributes.position||[],f=s.morphAttributes.normal||
[],v=s.morphAttributes.color||[],x=0;p===!0&&(x=1),d===!0&&(x=2),m===!0&&(x=3);let _=s.attributes.position.count*x,y=1;_>e.maxTextureSize&&(y=Math.ceil(
_/e.maxTextureSize),_=e.maxTextureSize);let b=new Float32Array(_*y*4*h),M=new ao(b,_,y,h);M.type=ei,M.needsUpdate=!0;let S=4*x;for(let U=0;U<h;U++){let B=g[U],
N=f[U],O=v[U],F=_*y*4*U;for(let k=0;k<B.count;k++){let q=k*S;p===!0&&(r.fromBufferAttribute(B,k),b[F+q+0]=r.x,b[F+q+1]=r.y,b[F+q+2]=r.z,b[F+q+3]=0),d===
!0&&(r.fromBufferAttribute(N,k),b[F+q+4]=r.x,b[F+q+5]=r.y,b[F+q+6]=r.z,b[F+q+7]=0),m===!0&&(r.fromBufferAttribute(O,k),b[F+q+8]=r.x,b[F+q+9]=r.y,b[F+q+
10]=r.z,b[F+q+11]=O.itemSize===4?r.w:1)}}u={count:h,texture:M,size:new re(_,y)},i.set(s,u),s.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&
a.morphTexture!==null)o.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let p=0;for(let m=0;m<l.length;m++)p+=l[m];let d=s.morphTargetsRelative?
1:1-p;o.getUniforms().setValue(n,"morphTargetBaseInfluence",d),o.getUniforms().setValue(n,"morphTargetInfluences",l)}o.getUniforms().setValue(n,"morph\
TargetsTexture",u.texture,t),o.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}}}function lg(n,e,t,i){let r=new WeakMap;function a(s){let o=s.
target;o.removeEventListener("dispose",a),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:function(s){let o=i.
render.frame,l=s.geometry,c=e.get(s,l);if(r.get(c)!==o&&(e.update(c),r.set(c,o)),s.isInstancedMesh&&(s.hasEventListener("dispose",a)===!1&&s.addEventListener(
"dispose",a),r.get(s)!==o&&(t.update(s.instanceMatrix,n.ARRAY_BUFFER),s.instanceColor!==null&&t.update(s.instanceColor,n.ARRAY_BUFFER),r.set(s,o))),s.
isSkinnedMesh){let h=s.skeleton;r.get(h)!==o&&(h.update(),r.set(h,o))}return c},dispose:function(){r=new WeakMap}}}var ho=class extends cn{constructor(e,t,i,r,a,s,o,l,c,h=1026){
if(h!==ja&&h!==$r)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===ja&&(i=ir),i===void 0&&
h===$r&&(i=Kr),super(null,r,a,s,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:_n,this.minFilter=l!==void 0?
l:_n,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){
let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},lp=new cn,pd=new ho(1,1),cp=new ao,hp=new Nc,up=new co,
fd=[],md=[],gd=new Float32Array(16),vd=new Float32Array(9),xd=new Float32Array(4);function ca(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,a=fd[r];
if(a===void 0&&(a=new Float32Array(r),fd[r]=a),e!==0){i.toArray(a,0);for(let s=1,o=0;s!==e;++s)o+=t,n[s].toArray(a,o)}return a}function Lt(n,e){if(n.length!==
e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function zt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Ro(n,e){
let t=md[e];t===void 0&&(t=new Int32Array(e),md[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function cg(n,e){let t=this.cache;t[0]!==
e&&(n.uniform1f(this.addr,e),t[0]=e)}function hg(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2f(this.addr,e.x,e.y),t[0]=e.
x,t[1]=e.y);else{if(Lt(t,e))return;n.uniform2fv(this.addr,e),zt(t,e)}}function ug(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===
e.z||(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(n.uniform3f(this.addr,e.
r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Lt(t,e))return;n.uniform3fv(this.addr,e),zt(t,e)}}function dg(n,e){let t=this.cache;if(e.x!==void 0)t[0]===
e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;n.uniform4fv(
this.addr,e),zt(t,e)}}function pg(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Lt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),zt(t,e)}else{
if(Lt(t,i))return;xd.set(i),n.uniformMatrix2fv(this.addr,!1,xd),zt(t,i)}}function fg(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Lt(t,e))return;
n.uniformMatrix3fv(this.addr,!1,e),zt(t,e)}else{if(Lt(t,i))return;vd.set(i),n.uniformMatrix3fv(this.addr,!1,vd),zt(t,i)}}function mg(n,e){let t=this.cache,
i=e.elements;if(i===void 0){if(Lt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),zt(t,e)}else{if(Lt(t,i))return;gd.set(i),n.uniformMatrix4fv(this.addr,
!1,gd),zt(t,i)}}function gg(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function vg(n,e){let t=this.cache;if(e.x!==void 0)t[0]===
e.x&&t[1]===e.y||(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;n.uniform2iv(this.addr,e),zt(t,e)}}function xg(n,e){let t=this.
cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Lt(t,e))return;n.uniform3iv(
this.addr,e),zt(t,e)}}function _g(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4i(this.addr,e.x,e.y,
e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;n.uniform4iv(this.addr,e),zt(t,e)}}function yg(n,e){let t=this.cache;t[0]!==e&&(n.
uniform1ui(this.addr,e),t[0]=e)}function Mg(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=
e.y);else{if(Lt(t,e))return;n.uniform2uiv(this.addr,e),zt(t,e)}}function bg(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||
(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Lt(t,e))return;n.uniform3uiv(this.addr,e),zt(t,e)}}function Sg(n,e){let t=this.
cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{
if(Lt(t,e))return;n.uniform4uiv(this.addr,e),zt(t,e)}}function Tg(n,e,t){let i=this.cache,r=t.allocateTextureUnit(),a;i[0]!==r&&(n.uniform1i(this.addr,
r),i[0]=r),this.type===n.SAMPLER_2D_SHADOW?(pd.compareFunction=515,a=pd):a=lp,t.setTexture2D(e||a,r)}function wg(n,e,t){let i=this.cache,r=t.allocateTextureUnit();
i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||hp,r)}function Eg(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(
this.addr,r),i[0]=r),t.setTextureCube(e||up,r)}function Ag(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=
r),t.setTexture2DArray(e||cp,r)}function Cg(n,e){n.uniform1fv(this.addr,e)}function Rg(n,e){let t=ca(e,this.size,2);n.uniform2fv(this.addr,t)}function Pg(n,e){
let t=ca(e,this.size,3);n.uniform3fv(this.addr,t)}function Ig(n,e){let t=ca(e,this.size,4);n.uniform4fv(this.addr,t)}function Lg(n,e){let t=ca(e,this.
size,4);n.uniformMatrix2fv(this.addr,!1,t)}function zg(n,e){let t=ca(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Ug(n,e){let t=ca(e,this.
size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Dg(n,e){n.uniform1iv(this.addr,e)}function Ng(n,e){n.uniform2iv(this.addr,e)}function Og(n,e){n.uniform3iv(
this.addr,e)}function Bg(n,e){n.uniform4iv(this.addr,e)}function Fg(n,e){n.uniform1uiv(this.addr,e)}function kg(n,e){n.uniform2uiv(this.addr,e)}function Gg(n,e){
n.uniform3uiv(this.addr,e)}function Vg(n,e){n.uniform4uiv(this.addr,e)}function Hg(n,e,t){let i=this.cache,r=e.length,a=Ro(t,r);Lt(i,a)||(n.uniform1iv(
this.addr,a),zt(i,a));for(let s=0;s!==r;++s)t.setTexture2D(e[s]||lp,a[s])}function Wg(n,e,t){let i=this.cache,r=e.length,a=Ro(t,r);Lt(i,a)||(n.uniform1iv(
this.addr,a),zt(i,a));for(let s=0;s!==r;++s)t.setTexture3D(e[s]||hp,a[s])}function Xg(n,e,t){let i=this.cache,r=e.length,a=Ro(t,r);Lt(i,a)||(n.uniform1iv(
this.addr,a),zt(i,a));for(let s=0;s!==r;++s)t.setTextureCube(e[s]||up,a[s])}function jg(n,e,t){let i=this.cache,r=e.length,a=Ro(t,r);Lt(i,a)||(n.uniform1iv(
this.addr,a),zt(i,a));for(let s=0;s!==r;++s)t.setTexture2DArray(e[s]||cp,a[s])}var Fc=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.
type=t.type,this.setValue=(function(r){switch(r){case 5126:return cg;case 35664:return hg;case 35665:return ug;case 35666:return dg;case 35674:return pg;case 35675:
return fg;case 35676:return mg;case 5124:case 35670:return gg;case 35667:case 35671:return vg;case 35668:case 35672:return xg;case 35669:case 35673:return _g;case 5125:
return yg;case 36294:return Mg;case 36295:return bg;case 36296:return Sg;case 35678:case 36198:case 36298:case 36306:case 35682:return Tg;case 35679:case 36299:case 36307:
return wg;case 35680:case 36300:case 36308:case 36293:return Eg;case 36289:case 36303:case 36311:case 36292:return Ag}})(t.type)}},kc=class{constructor(e,t,i){
this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(r){switch(r){case 5126:return Cg;case 35664:return Rg;case 35665:
return Pg;case 35666:return Ig;case 35674:return Lg;case 35675:return zg;case 35676:return Ug;case 5124:case 35670:return Dg;case 35667:case 35671:return Ng;case 35668:case 35672:
return Og;case 35669:case 35673:return Bg;case 5125:return Fg;case 36294:return kg;case 36295:return Gg;case 36296:return Vg;case 35678:case 36198:case 36298:case 36306:case 35682:
return Hg;case 35679:case 36299:case 36307:return Wg;case 35680:case 36300:case 36308:case 36293:return Xg;case 36289:case 36303:case 36311:case 36292:
return jg}})(t.type)}},Gc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let a=0,s=r.length;a!==s;++a){let o=r[a];
o.setValue(e,t[o.id],i)}}},jl=/(\w+)(\])?(\[|\.)?/g;function _d(n,e){n.seq.push(e),n.map[e.id]=e}function qg(n,e,t){let i=n.name,r=i.length;for(jl.lastIndex=
0;;){let a=jl.exec(i),s=jl.lastIndex,o=a[1],l=a[2]==="]",c=a[3];if(l&&(o|=0),c===void 0||c==="["&&s+2===r){_d(t,c===void 0?new Fc(o,n,e):new kc(o,n,e));
break}{let h=t.map[o];h===void 0&&(h=new Gc(o),_d(t,h)),t=h}}}var Yr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);
for(let r=0;r<i;++r){let a=e.getActiveUniform(t,r);qg(a,e.getUniformLocation(t,a.name),this)}}setValue(e,t,i,r){let a=this.map[t];a!==void 0&&a.setValue(
e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let a=0,s=t.length;a!==s;++a){let o=t[a],l=i[o.id];l.
needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,a=e.length;r!==a;++r){let s=e[r];s.id in t&&i.push(s)}return i}};
function yd(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Yg=0,Md=new Be;function bd(n,e,t){let i=n.getShaderParameter(
e,n.COMPILE_STATUS),r=n.getShaderInfoLog(e).trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let s=parseInt(a[1]);return t.toUpperCase()+
`

`+r+`

`+(function(o,l){let c=o.split(`
`),h=[],u=Math.max(l-6,0),p=Math.min(l+6,c.length);for(let d=u;d<p;d++){let m=d+1;h.push(`${m===l?">":" "} ${m}: ${c[d]}`)}return h.join(`
`)})(n.getShaderSource(e),s)}return r}function Zg(n,e){let t=(function(i){et._getMatrix(Md,et.workingColorSpace,i);let r=`mat3( ${Md.elements.map((a=>a.
toFixed(4)))} )`;switch(et.getTransfer(i)){case Co:return[r,"LinearTransferOETF"];case rt:return[r,"sRGBTransferOETF"];default:return console.warn("TH\
REE.WebGLProgram: Unsupported color space: ",i),[r,"LinearTransferOETF"]}})(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}\
, value.a ) );`,"}"].join(`
`)}function Jg(n,e){let t;switch(e){case 1:t="Linear";break;case 2:t="Reinhard";break;case 3:t="Cineon";break;case 4:t="ACESFilmic";break;case 6:t="Ag\
X";break;case 7:t="Neutral";break;case 5:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec\
3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Os=new C;function Kg(){return et.getLuminanceCoefficients(Os),["float luminance( cons\
t in vec3 rgb ) {",`	const vec3 weights = vec3( ${Os.x.toFixed(4)}, ${Os.y.toFixed(4)}, ${Os.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(
`
`)}function Ua(n){return n!==""}function Sd(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,
e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(
/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,
e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).
replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Td(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,
e.numClippingPlanes-e.numClipIntersection)}var $g=/^[ \t]*#include +<([\w\d./]+)>/gm;function Vc(n){return n.replace($g,e0)}var Qg=new Map;function e0(n,e){
let t=je[e];if(t===void 0){let i=Qg.get(e);if(i===void 0)throw new Error("Can not resolve #include <"+e+">");t=je[i],console.warn('THREE.WebGLRenderer\
: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i)}return Vc(t)}var t0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;
function wd(n){return n.replace(t0,n0)}function n0(n,e,t,i){let r="";for(let a=parseInt(e);a<parseInt(t);a++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").
replace(/UNROLLED_LOOP_INDEX/g,a);return r}function Ed(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function i0(n,e,t,i){let r=n.getContext(),a=t.defines,s=t.vertexShader,o=t.fragmentShader,l=(function(N){let O="SHADOWMAP_TY\
PE_BASIC";return N.shadowMapType===1?O="SHADOWMAP_TYPE_PCF":N.shadowMapType===2?O="SHADOWMAP_TYPE_PCF_SOFT":N.shadowMapType===3&&(O="SHADOWMAP_TYPE_VS\
M"),O})(t),c=(function(N){let O="ENVMAP_TYPE_CUBE";if(N.envMap)switch(N.envMapMode){case Zr:case Jr:O="ENVMAP_TYPE_CUBE";break;case Ao:O="ENVMAP_TYPE_\
CUBE_UV"}return O})(t),h=(function(N){let O="ENVMAP_MODE_REFLECTION";return N.envMap&&N.envMapMode===Jr&&(O="ENVMAP_MODE_REFRACTION"),O})(t),u=(function(N){
let O="ENVMAP_BLENDING_NONE";if(N.envMap)switch(N.combine){case 0:O="ENVMAP_BLENDING_MULTIPLY";break;case 1:O="ENVMAP_BLENDING_MIX";break;case 2:O="EN\
VMAP_BLENDING_ADD"}return O})(t),p=(function(N){let O=N.envMapCubeUVHeight;if(O===null)return null;let F=Math.log2(O)-2,k=1/O;return{texelWidth:1/(3*Math.
max(Math.pow(2,F),112)),texelHeight:k,maxMip:F}})(t),d=(function(N){return[N.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : requi\
re":"",N.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ua).join(`
`)})(t),m=(function(N){let O=[];for(let F in N){let k=N[F];k!==!1&&O.push("#define "+F+" "+k)}return O.join(`
`)})(a),g=r.createProgram(),f,v,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Ua).join(`
`),f.length>0&&(f+=`
`),v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Ua).join(`
`),v.length>0&&(v+=`
`)):(f=[Ed(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?
"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INST\
ANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.
map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",
t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?
"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#d\
efine USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define \
USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?
"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?
"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define U\
SE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",
t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.
mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"\
#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?
"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSM\
AP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:
"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",
t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:
"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.
sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:
"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:
"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&
t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define US\
E_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADE\
D":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":
"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>
0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?
"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT\
_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","u\
niform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;",
"uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 insta\
nceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","att\
ribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 u\
v3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_C\
OLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ua).join(`
`),v=[Ed(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#defin\
e FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVM\
AP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TE\
XEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?
"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?
"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define U\
SE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOA\
T_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDE\
SCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define\
 USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?
"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",
t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE\
_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_TH\
ICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",
t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?
"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.
flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMU\
LTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?
"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"",
"uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==0?"#define TONE_MAPPING":"",t.toneMapping!==0?
je.tonemapping_pars_fragment:"",t.toneMapping!==0?Jg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",je.
colorspace_pars_fragment,Zg("linearToOutputTexel",t.outputColorSpace),Kg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ua).join(`
`)),s=Vc(s),s=Sd(s,t),s=Td(s,t),o=Vc(o),o=Sd(o,t),o=Td(o,t),s=wd(s),o=wd(o),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,f=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,v=["#define varying in",t.glslVersion===ku?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ku?"":"#define gl_FragColor pc_f\
ragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#defin\
e texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGra\
d","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let _=x+f+s,y=x+v+o,b=yd(r,r.VERTEX_SHADER,_),M=yd(r,r.FRAGMENT_SHADER,y);function S(N){if(n.debug.checkShaderErrors){let O=r.getProgramInfoLog(g).
trim(),F=r.getShaderInfoLog(b).trim(),k=r.getShaderInfoLog(M).trim(),q=!0,X=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(q=!1,typeof n.debug.onShaderError==
"function")n.debug.onShaderError(r,g,b,M);else{let te=bd(r,b,"vertex"),$=bd(r,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+
" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+O+`
`+te+`
`+$)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):F!==""&&k!==""||(X=!1);X&&(N.diagnostics={runnable:q,programLog:O,vertexShader:{
log:F,prefix:f},fragmentShader:{log:k,prefix:v}})}r.deleteShader(b),r.deleteShader(M),P=new Yr(r,g),U=(function(O,F){let k={},q=O.getProgramParameter(
F,O.ACTIVE_ATTRIBUTES);for(let X=0;X<q;X++){let te=O.getActiveAttrib(F,X),$=te.name,ge=1;te.type===O.FLOAT_MAT2&&(ge=2),te.type===O.FLOAT_MAT3&&(ge=3),
te.type===O.FLOAT_MAT4&&(ge=4),k[$]={type:te.type,location:O.getAttribLocation(F,$),locationSize:ge}}return k})(r,g)}let P,U;r.attachShader(g,b),r.attachShader(
g,M),t.index0AttributeName!==void 0?r.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(
g),this.getUniforms=function(){return P===void 0&&S(this),P},this.getAttributes=function(){return U===void 0&&S(this),U};let B=t.rendererExtensionParallelShaderCompile===
!1;return this.isReady=function(){return B===!1&&(B=r.getProgramParameter(g,37297)),B},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(
g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Yg++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=b,
this.fragmentShader=M,this}var r0=0,Hc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,
r=this._getShaderStage(t),a=this._getShaderStage(i),s=this._getShaderCacheForMaterial(e);return s.has(r)===!1&&(s.add(r),r.usedTimes++),s.has(a)===!1&&
(s.add(a),a.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);
return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(
e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===
void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Wc(e),t.set(e,i)),i}},Wc=class{constructor(e){
this.id=r0++,this.code=e,this.usedTimes=0}};function a0(n,e,t,i,r,a,s){let o=new so,l=new Hc,c=new Set,h=[],u=r.logarithmicDepthBuffer,p=r.vertexTextures,
d=r.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"\
lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",
LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(f){return c.
add(f),f===0?"uv":`uv${f}`}return{getParameters:function(f,v,x,_,y){let b=_.fog,M=y.geometry,S=f.isMeshStandardMaterial?_.environment:null,P=(f.isMeshStandardMaterial?
t:e).get(f.envMap||S),U=P&&P.mapping===Ao?P.image.height:null,B=m[f.type];f.precision!==null&&(d=r.getMaxPrecision(f.precision),d!==f.precision&&console.
warn("THREE.WebGLProgram.getParameters:",f.precision,"not supported, using",d,"instead."));let N=M.morphAttributes.position||M.morphAttributes.normal||
M.morphAttributes.color,O=N!==void 0?N.length:0,F,k,q,X,te=0;if(M.morphAttributes.position!==void 0&&(te=1),M.morphAttributes.normal!==void 0&&(te=2),
M.morphAttributes.color!==void 0&&(te=3),B){let Ea=$n[B];F=Ea.vertexShader,k=Ea.fragmentShader}else F=f.vertexShader,k=f.fragmentShader,l.update(f),q=
l.getVertexShaderID(f),X=l.getFragmentShaderID(f);let $=n.getRenderTarget(),ge=n.state.buffers.depth.getReversed(),xe=y.isInstancedMesh===!0,K=y.isBatchedMesh===
!0,H=!!f.map,Q=!!f.matcap,he=!!P,le=!!f.aoMap,E=!!f.lightMap,w=!!f.bumpMap,A=!!f.normalMap,L=!!f.displacementMap,I=!!f.emissiveMap,z=!!f.metalnessMap,
T=!!f.roughnessMap,D=f.anisotropy>0,G=f.clearcoat>0,ne=f.dispersion>0,V=f.iridescence>0,ie=f.sheen>0,ee=f.transmission>0,oe=D&&!!f.anisotropyMap,be=G&&
!!f.clearcoatMap,se=G&&!!f.clearcoatNormalMap,me=G&&!!f.clearcoatRoughnessMap,we=V&&!!f.iridescenceMap,Le=V&&!!f.iridescenceThicknessMap,Ie=ie&&!!f.sheenColorMap,
_e=ie&&!!f.sheenRoughnessMap,de=!!f.specularMap,We=!!f.specularColorMap,Ue=!!f.specularIntensityMap,pe=ee&&!!f.transmissionMap,Oe=ee&&!!f.thicknessMap,
Ze=!!f.gradientMap,Ft=!!f.alphaMap,ln=f.alphaTest>0,Ut=!!f.alphaHash,Jt=!!f.extensions,Ln=0;f.toneMapped&&($!==null&&$.isXRRenderTarget!==!0||(Ln=n.toneMapping));
let W={shaderID:B,shaderType:f.type,shaderName:f.name,vertexShader:F,fragmentShader:k,defines:f.defines,customVertexShaderID:q,customFragmentShaderID:X,
isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:d,batching:K,batchingColor:K&&y._colorsTexture!==null,instancing:xe,
instancingColor:xe&&y.instanceColor!==null,instancingMorph:xe&&y.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:$===null?n.outputColorSpace:
$.isXRRenderTarget===!0?$.texture.colorSpace:Oi,alphaToCoverage:!!f.alphaToCoverage,map:H,matcap:Q,envMap:he,envMapMode:he&&P.mapping,envMapCubeUVHeight:U,
aoMap:le,lightMap:E,bumpMap:w,normalMap:A,displacementMap:p&&L,emissiveMap:I,normalMapObjectSpace:A&&f.normalMapType===1,normalMapTangentSpace:A&&f.normalMapType===
0,metalnessMap:z,roughnessMap:T,anisotropy:D,anisotropyMap:oe,clearcoat:G,clearcoatMap:be,clearcoatNormalMap:se,clearcoatRoughnessMap:me,dispersion:ne,
iridescence:V,iridescenceMap:we,iridescenceThicknessMap:Le,sheen:ie,sheenColorMap:Ie,sheenRoughnessMap:_e,specularMap:de,specularColorMap:We,specularIntensityMap:Ue,
transmission:ee,transmissionMap:pe,thicknessMap:Oe,gradientMap:Ze,opaque:f.transparent===!1&&f.blending===1&&f.alphaToCoverage===!1,alphaMap:Ft,alphaTest:ln,
alphaHash:Ut,combine:f.combine,mapUv:H&&g(f.map.channel),aoMapUv:le&&g(f.aoMap.channel),lightMapUv:E&&g(f.lightMap.channel),bumpMapUv:w&&g(f.bumpMap.channel),
normalMapUv:A&&g(f.normalMap.channel),displacementMapUv:L&&g(f.displacementMap.channel),emissiveMapUv:I&&g(f.emissiveMap.channel),metalnessMapUv:z&&g(
f.metalnessMap.channel),roughnessMapUv:T&&g(f.roughnessMap.channel),anisotropyMapUv:oe&&g(f.anisotropyMap.channel),clearcoatMapUv:be&&g(f.clearcoatMap.
channel),clearcoatNormalMapUv:se&&g(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:me&&g(f.clearcoatRoughnessMap.channel),iridescenceMapUv:we&&
g(f.iridescenceMap.channel),iridescenceThicknessMapUv:Le&&g(f.iridescenceThicknessMap.channel),sheenColorMapUv:Ie&&g(f.sheenColorMap.channel),sheenRoughnessMapUv:_e&&
g(f.sheenRoughnessMap.channel),specularMapUv:de&&g(f.specularMap.channel),specularColorMapUv:We&&g(f.specularColorMap.channel),specularIntensityMapUv:Ue&&
g(f.specularIntensityMap.channel),transmissionMapUv:pe&&g(f.transmissionMap.channel),thicknessMapUv:Oe&&g(f.thicknessMap.channel),alphaMapUv:Ft&&g(f.alphaMap.
channel),vertexTangents:!!M.attributes.tangent&&(A||D),vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!M.attributes.color&&M.attributes.
color.itemSize===4,pointsUvs:y.isPoints===!0&&!!M.attributes.uv&&(H||Ft),fog:!!b,useFog:f.fog===!0,fogExp2:!!b&&b.isFogExp2,flatShading:f.flatShading===
!0,sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:ge,skinning:y.isSkinnedMesh===!0,morphTargets:M.morphAttributes.
position!==void 0,morphNormals:M.morphAttributes.normal!==void 0,morphColors:M.morphAttributes.color!==void 0,morphTargetsCount:O,morphTextureStride:te,
numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.
rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.
spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.
numIntersection,dithering:f.dithering,shadowMapEnabled:n.shadowMap.enabled&&x.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ln,decodeVideoTexture:H&&
f.map.isVideoTexture===!0&&et.getTransfer(f.map.colorSpace)===rt,decodeVideoTextureEmissive:I&&f.emissiveMap.isVideoTexture===!0&&et.getTransfer(f.emissiveMap.
colorSpace)===rt,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===2,flipSided:f.side===1,useDepthPacking:f.depthPacking>=0,depthPacking:f.
depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:Jt&&f.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_dis\
tance"),extensionMultiDraw:(Jt&&f.extensions.multiDraw===!0||K)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_\
shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return W.vertexUv1s=c.has(1),W.vertexUv2s=c.has(2),W.vertexUv3s=c.has(3),c.clear(),W},
getProgramCacheKey:function(f){let v=[];if(f.shaderID?v.push(f.shaderID):(v.push(f.customVertexShaderID),v.push(f.customFragmentShaderID)),f.defines!==
void 0)for(let x in f.defines)v.push(x),v.push(f.defines[x]);return f.isRawShaderMaterial===!1&&((function(x,_){x.push(_.precision),x.push(_.outputColorSpace),
x.push(_.envMapMode),x.push(_.envMapCubeUVHeight),x.push(_.mapUv),x.push(_.alphaMapUv),x.push(_.lightMapUv),x.push(_.aoMapUv),x.push(_.bumpMapUv),x.push(
_.normalMapUv),x.push(_.displacementMapUv),x.push(_.emissiveMapUv),x.push(_.metalnessMapUv),x.push(_.roughnessMapUv),x.push(_.anisotropyMapUv),x.push(
_.clearcoatMapUv),x.push(_.clearcoatNormalMapUv),x.push(_.clearcoatRoughnessMapUv),x.push(_.iridescenceMapUv),x.push(_.iridescenceThicknessMapUv),x.push(
_.sheenColorMapUv),x.push(_.sheenRoughnessMapUv),x.push(_.specularMapUv),x.push(_.specularColorMapUv),x.push(_.specularIntensityMapUv),x.push(_.transmissionMapUv),
x.push(_.thicknessMapUv),x.push(_.combine),x.push(_.fogExp2),x.push(_.sizeAttenuation),x.push(_.morphTargetsCount),x.push(_.morphAttributeCount),x.push(
_.numDirLights),x.push(_.numPointLights),x.push(_.numSpotLights),x.push(_.numSpotLightMaps),x.push(_.numHemiLights),x.push(_.numRectAreaLights),x.push(
_.numDirLightShadows),x.push(_.numPointLightShadows),x.push(_.numSpotLightShadows),x.push(_.numSpotLightShadowsWithMaps),x.push(_.numLightProbes),x.push(
_.shadowMapType),x.push(_.toneMapping),x.push(_.numClippingPlanes),x.push(_.numClipIntersection),x.push(_.depthPacking)})(v,f),(function(x,_){o.disableAll(),
_.supportsVertexTextures&&o.enable(0),_.instancing&&o.enable(1),_.instancingColor&&o.enable(2),_.instancingMorph&&o.enable(3),_.matcap&&o.enable(4),_.
envMap&&o.enable(5),_.normalMapObjectSpace&&o.enable(6),_.normalMapTangentSpace&&o.enable(7),_.clearcoat&&o.enable(8),_.iridescence&&o.enable(9),_.alphaTest&&
o.enable(10),_.vertexColors&&o.enable(11),_.vertexAlphas&&o.enable(12),_.vertexUv1s&&o.enable(13),_.vertexUv2s&&o.enable(14),_.vertexUv3s&&o.enable(15),
_.vertexTangents&&o.enable(16),_.anisotropy&&o.enable(17),_.alphaHash&&o.enable(18),_.batching&&o.enable(19),_.dispersion&&o.enable(20),_.batchingColor&&
o.enable(21),x.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.
reverseDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&
o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(
14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&
o.enable(20),_.alphaToCoverage&&o.enable(21),x.push(o.mask)})(v,f),v.push(n.outputColorSpace)),v.push(f.customProgramCacheKey),v.join()},getUniforms:function(f){
let v=m[f.type],x;if(v){let _=$n[v];x=Xm.clone(_.uniforms)}else x=f.uniforms;return x},acquireProgram:function(f,v){let x;for(let _=0,y=h.length;_<y;_++){
let b=h[_];if(b.cacheKey===v){x=b,++x.usedTimes;break}}return x===void 0&&(x=new i0(n,v,f,a),h.push(x)),x},releaseProgram:function(f){if(--f.usedTimes==
0){let v=h.indexOf(f);h[v]=h[h.length-1],h.pop(),f.destroy()}},releaseShaderCache:function(f){l.remove(f)},programs:h,dispose:function(){l.dispose()}}}
function s0(){let n=new WeakMap;return{has:function(e){return n.has(e)},get:function(e){let t=n.get(e);return t===void 0&&(t={},n.set(e,t)),t},remove:function(e){
n.delete(e)},update:function(e,t,i){n.get(e)[t]=i},dispose:function(){n=new WeakMap}}}function o0(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-
e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-
e.id}function Ad(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?
e.z-n.z:n.id-e.id}function Cd(){let n=[],e=0,t=[],i=[],r=[];function a(s,o,l,c,h,u){let p=n[e];return p===void 0?(p={id:s.id,object:s,geometry:o,material:l,
groupOrder:c,renderOrder:s.renderOrder,z:h,group:u},n[e]=p):(p.id=s.id,p.object=s,p.geometry=o,p.material=l,p.groupOrder=c,p.renderOrder=s.renderOrder,
p.z=h,p.group=u),e++,p}return{opaque:t,transmissive:i,transparent:r,init:function(){e=0,t.length=0,i.length=0,r.length=0},push:function(s,o,l,c,h,u){let p=a(
s,o,l,c,h,u);l.transmission>0?i.push(p):l.transparent===!0?r.push(p):t.push(p)},unshift:function(s,o,l,c,h,u){let p=a(s,o,l,c,h,u);l.transmission>0?i.
unshift(p):l.transparent===!0?r.unshift(p):t.unshift(p)},finish:function(){for(let s=e,o=n.length;s<o;s++){let l=n[s];if(l.id===null)break;l.id=null,l.
object=null,l.geometry=null,l.material=null,l.group=null}},sort:function(s,o){t.length>1&&t.sort(s||o0),i.length>1&&i.sort(o||Ad),r.length>1&&r.sort(o||
Ad)}}}function l0(){let n=new WeakMap;return{get:function(e,t){let i=n.get(e),r;return i===void 0?(r=new Cd,n.set(e,[r])):t>=i.length?(r=new Cd,i.push(
r)):r=i[t],r},dispose:function(){n=new WeakMap}}}function c0(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"\
DirectionalLight":t={direction:new C,color:new Me};break;case"SpotLight":t={position:new C,direction:new C,color:new Me,distance:0,coneCos:0,penumbraCos:0,
decay:0};break;case"PointLight":t={position:new C,color:new Me,distance:0,decay:0};break;case"HemisphereLight":t={direction:new C,skyColor:new Me,groundColor:new Me};
break;case"RectAreaLight":t={color:new Me,position:new C,halfWidth:new C,halfHeight:new C}}return n[e.id]=t,t}}}var h0=0;function u0(n,e){return(e.castShadow?
2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function d0(n){let e=new c0,t=(function(){let o={};return{get:function(l){if(o[l.id]!==void 0)return o[l.
id];let c;switch(l.type){case"DirectionalLight":case"SpotLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};
break;case"PointLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re,shadowCameraNear:1,shadowCameraFar:1e3}}
return o[l.id]=c,c}}})(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,
numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],
directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],
pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)i.probe.push(new C);
let r=new C,a=new Ce,s=new Ce;return{setup:function(o){let l=0,c=0,h=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let u=0,p=0,d=0,m=0,g=0,f=0,v=0,x=0,_=0,
y=0,b=0;o.sort(u0);for(let S=0,P=o.length;S<P;S++){let U=o[S],B=U.color,N=U.intensity,O=U.distance,F=U.shadow&&U.shadow.map?U.shadow.map.texture:null;
if(U.isAmbientLight)l+=B.r*N,c+=B.g*N,h+=B.b*N;else if(U.isLightProbe){for(let k=0;k<9;k++)i.probe[k].addScaledVector(U.sh.coefficients[k],N);b++}else if(U.
isDirectionalLight){let k=e.get(U);if(k.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let q=U.shadow,X=t.get(U);X.shadowIntensity=q.intensity,
X.shadowBias=q.bias,X.shadowNormalBias=q.normalBias,X.shadowRadius=q.radius,X.shadowMapSize=q.mapSize,i.directionalShadow[u]=X,i.directionalShadowMap[u]=
F,i.directionalShadowMatrix[u]=U.shadow.matrix,f++}i.directional[u]=k,u++}else if(U.isSpotLight){let k=e.get(U);k.position.setFromMatrixPosition(U.matrixWorld),
k.color.copy(B).multiplyScalar(N),k.distance=O,k.coneCos=Math.cos(U.angle),k.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),k.decay=U.decay,i.spot[d]=k;
let q=U.shadow;if(U.map&&(i.spotLightMap[_]=U.map,_++,q.updateMatrices(U),U.castShadow&&y++),i.spotLightMatrix[d]=q.matrix,U.castShadow){let X=t.get(U);
X.shadowIntensity=q.intensity,X.shadowBias=q.bias,X.shadowNormalBias=q.normalBias,X.shadowRadius=q.radius,X.shadowMapSize=q.mapSize,i.spotShadow[d]=X,
i.spotShadowMap[d]=F,x++}d++}else if(U.isRectAreaLight){let k=e.get(U);k.color.copy(B).multiplyScalar(N),k.halfWidth.set(.5*U.width,0,0),k.halfHeight.
set(0,.5*U.height,0),i.rectArea[m]=k,m++}else if(U.isPointLight){let k=e.get(U);if(k.color.copy(U.color).multiplyScalar(U.intensity),k.distance=U.distance,
k.decay=U.decay,U.castShadow){let q=U.shadow,X=t.get(U);X.shadowIntensity=q.intensity,X.shadowBias=q.bias,X.shadowNormalBias=q.normalBias,X.shadowRadius=
q.radius,X.shadowMapSize=q.mapSize,X.shadowCameraNear=q.camera.near,X.shadowCameraFar=q.camera.far,i.pointShadow[p]=X,i.pointShadowMap[p]=F,i.pointShadowMatrix[p]=
U.shadow.matrix,v++}i.point[p]=k,p++}else if(U.isHemisphereLight){let k=e.get(U);k.skyColor.copy(U.color).multiplyScalar(N),k.groundColor.copy(U.groundColor).
multiplyScalar(N),i.hemi[g]=k,g++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ve.LTC_FLOAT_1,i.rectAreaLTC2=ve.LTC_FLOAT_2):(i.rectAreaLTC1=
ve.LTC_HALF_1,i.rectAreaLTC2=ve.LTC_HALF_2)),i.ambient[0]=l,i.ambient[1]=c,i.ambient[2]=h;let M=i.hash;M.directionalLength===u&&M.pointLength===p&&M.spotLength===
d&&M.rectAreaLength===m&&M.hemiLength===g&&M.numDirectionalShadows===f&&M.numPointShadows===v&&M.numSpotShadows===x&&M.numSpotMaps===_&&M.numLightProbes===
b||(i.directional.length=u,i.spot.length=d,i.rectArea.length=m,i.point.length=p,i.hemi.length=g,i.directionalShadow.length=f,i.directionalShadowMap.length=
f,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=f,i.pointShadowMatrix.
length=v,i.spotLightMatrix.length=x+_-y,i.spotLightMap.length=_,i.numSpotLightShadowsWithMaps=y,i.numLightProbes=b,M.directionalLength=u,M.pointLength=
p,M.spotLength=d,M.rectAreaLength=m,M.hemiLength=g,M.numDirectionalShadows=f,M.numPointShadows=v,M.numSpotShadows=x,M.numSpotMaps=_,M.numLightProbes=b,
i.version=h0++)},setupView:function(o,l){let c=0,h=0,u=0,p=0,d=0,m=l.matrixWorldInverse;for(let g=0,f=o.length;g<f;g++){let v=o[g];if(v.isDirectionalLight){
let x=i.directional[c];x.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(
m),c++}else if(v.isSpotLight){let x=i.spot[u];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(
v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(m),u++}else if(v.isRectAreaLight){let x=i.
rectArea[p];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(m),s.identity(),a.copy(v.matrixWorld),a.premultiply(m),s.extractRotation(
a),x.halfWidth.set(.5*v.width,0,0),x.halfHeight.set(0,.5*v.height,0),x.halfWidth.applyMatrix4(s),x.halfHeight.applyMatrix4(s),p++}else if(v.isPointLight){
let x=i.point[h];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(m),h++}else if(v.isHemisphereLight){let x=i.hemi[d];x.direction.
setFromMatrixPosition(v.matrixWorld),x.direction.transformDirection(m),d++}}},state:i}}function Rd(n){let e=new d0(n),t=[],i=[],r={lightsArray:t,shadowsArray:i,
camera:null,lights:e,transmissionRenderTarget:{}};return{init:function(a){r.camera=a,t.length=0,i.length=0},state:r,setupLights:function(){e.setup(t)},
setupLightsView:function(a){e.setupView(t,a)},pushLight:function(a){t.push(a)},pushShadow:function(a){i.push(a)}}}function p0(n){let e=new WeakMap;return{
get:function(t,i=0){let r=e.get(t),a;return r===void 0?(a=new Rd(n),e.set(t,[a])):i>=r.length?(a=new Rd(n),r.push(a)):a=r[i],a},dispose:function(){e=new WeakMap}}}
var Xc=class extends Di{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=3200,this.map=
null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(
e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=
e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},jc=class extends Di{static get type(){
return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=
1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,
this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function f0(n,e,t){let i=new na,r=new re,a=new re,s=new ut,
o=new Xc({depthPacking:3201}),l=new jc,c={},h=t.maxTextureSize,u={[$f]:1,[Qf]:0,[rn]:2},p=new tn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},
resolution:{value:new re},radius:{value:4}},vertexShader:`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fragmentShader:`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`}),d=p.clone();d.defines.HORIZONTAL_PASS=1;let m=new ke;m.setAttribute("position",new ft(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Ae(
m,p),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let v=this.type;function x(M,S){let P=e.update(g);p.defines.VSM_SAMPLES!==
M.blurSamples&&(p.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,p.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null&&(M.mapPass=
new yn(r.x,r.y)),p.uniforms.shadow_pass.value=M.map.texture,p.uniforms.resolution.value=M.mapSize,p.uniforms.radius.value=M.radius,n.setRenderTarget(M.
mapPass),n.clear(),n.renderBufferDirect(S,null,P,p,g,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value=M.mapSize,d.uniforms.
radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(S,null,P,d,g,null)}function _(M,S,P,U){let B=null,N=P.isPointLight===!0?
M.customDistanceMaterial:M.customDepthMaterial;if(N!==void 0)B=N;else if(B=P.isPointLight===!0?l:o,n.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(
S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0){let O=B.uuid,
F=S.uuid,k=c[O];k===void 0&&(k={},c[O]=k);let q=k[F];q===void 0&&(q=B.clone(),k[F]=q,S.addEventListener("dispose",b)),B=q}return B.visible=S.visible,B.
wireframe=S.wireframe,B.side=U===3?S.shadowSide!==null?S.shadowSide:S.side:S.shadowSide!==null?S.shadowSide:u[S.side],B.alphaMap=S.alphaMap,B.alphaTest=
S.alphaTest,B.map=S.map,B.clipShadows=S.clipShadows,B.clippingPlanes=S.clippingPlanes,B.clipIntersection=S.clipIntersection,B.displacementMap=S.displacementMap,
B.displacementScale=S.displacementScale,B.displacementBias=S.displacementBias,B.wireframeLinewidth=S.wireframeLinewidth,B.linewidth=S.linewidth,P.isPointLight===
!0&&B.isMeshDistanceMaterial===!0&&(n.properties.get(B).light=P),B}function y(M,S,P,U,B){if(M.visible===!1)return;if(M.layers.test(S.layers)&&(M.isMesh||
M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&B===3)&&(!M.frustumCulled||i.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,
M.matrixWorld);let O=e.update(M),F=M.material;if(Array.isArray(F)){let k=O.groups;for(let q=0,X=k.length;q<X;q++){let te=k[q],$=F[te.materialIndex];if($&&
$.visible){let ge=_(M,$,U,B);M.onBeforeShadow(n,M,S,P,O,ge,te),n.renderBufferDirect(P,null,O,ge,M,te),M.onAfterShadow(n,M,S,P,O,ge,te)}}}else if(F.visible){
let k=_(M,F,U,B);M.onBeforeShadow(n,M,S,P,O,k,null),n.renderBufferDirect(P,null,O,k,M,null),M.onAfterShadow(n,M,S,P,O,k,null)}}let N=M.children;for(let O=0,
F=N.length;O<F;O++)y(N[O],S,P,U,B)}function b(M){M.target.removeEventListener("dispose",b);for(let S in c){let P=c[S],U=M.target.uuid;U in P&&(P[U].dispose(),
delete P[U])}}this.render=function(M,S,P){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||M.length===0)return;let U=n.getRenderTarget(),B=n.
getActiveCubeFace(),N=n.getActiveMipmapLevel(),O=n.state;O.setBlending(0),O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(
!1);let F=v!==3&&this.type===3,k=v===3&&this.type!==3;for(let q=0,X=M.length;q<X;q++){let te=M[q],$=te.shadow;if($===void 0){console.warn("THREE.WebGL\
ShadowMap:",te,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;r.copy($.mapSize);let ge=$.getFrameExtents();if(r.multiply(
ge),a.copy($.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(a.x=Math.floor(h/ge.x),r.x=a.x*ge.x,$.mapSize.x=a.x),r.y>h&&(a.y=Math.floor(h/ge.y),r.y=a.y*ge.y,$.mapSize.
y=a.y)),$.map===null||F===!0||k===!0){let K=this.type!==3?{minFilter:_n,magFilter:_n}:{};$.map!==null&&$.map.dispose(),$.map=new yn(r.x,r.y,K),$.map.texture.
name=te.name+".shadowMap",$.camera.updateProjectionMatrix()}n.setRenderTarget($.map),n.clear();let xe=$.getViewportCount();for(let K=0;K<xe;K++){let H=$.
getViewport(K);s.set(a.x*H.x,a.y*H.y,a.x*H.z,a.y*H.w),O.viewport(s),$.updateMatrices(te,K),i=$.getFrustum(),y(S,P,$.camera,te,this.type)}$.isPointLightShadow!==
!0&&this.type===3&&x($,P),$.needsUpdate=!1}v=this.type,f.needsUpdate=!1,n.setRenderTarget(U,B,N)}}var m0={[mm]:1,[vm]:6,[_m]:7,[xm]:5,[gm]:0,[Th]:2,[Mm]:4,
[ym]:3};function g0(n,e){let t=new function(){let T=!1,D=new ut,G=null,ne=new ut(0,0,0,0);return{setMask:function(V){G===V||T||(n.colorMask(V,V,V,V),G=
V)},setLocked:function(V){T=V},setClear:function(V,ie,ee,oe,be){be===!0&&(V*=oe,ie*=oe,ee*=oe),D.set(V,ie,ee,oe),ne.equals(D)===!1&&(n.clearColor(V,ie,
ee,oe),ne.copy(D))},reset:function(){T=!1,G=null,ne.set(-1,0,0,0)}}},i=new function(){let T=!1,D=!1,G=null,ne=null,V=null;return{setReversed:function(ie){
if(D!==ie){let ee=e.get("EXT_clip_control");D?ee.clipControlEXT(ee.LOWER_LEFT_EXT,ee.ZERO_TO_ONE_EXT):ee.clipControlEXT(ee.LOWER_LEFT_EXT,ee.NEGATIVE_ONE_TO_ONE_EXT);
let oe=V;V=null,this.setClear(oe)}D=ie},getReversed:function(){return D},setTest:function(ie){ie?he(n.DEPTH_TEST):le(n.DEPTH_TEST)},setMask:function(ie){
G===ie||T||(n.depthMask(ie),G=ie)},setFunc:function(ie){if(D&&(ie=m0[ie]),ne!==ie){switch(ie){case 0:n.depthFunc(n.NEVER);break;case 1:n.depthFunc(n.ALWAYS);
break;case 2:n.depthFunc(n.LESS);break;case 3:default:n.depthFunc(n.LEQUAL);break;case 4:n.depthFunc(n.EQUAL);break;case 5:n.depthFunc(n.GEQUAL);break;case 6:
n.depthFunc(n.GREATER);break;case 7:n.depthFunc(n.NOTEQUAL)}ne=ie}},setLocked:function(ie){T=ie},setClear:function(ie){V!==ie&&(D&&(ie=1-ie),n.clearDepth(
ie),V=ie)},reset:function(){T=!1,G=null,ne=null,V=null,D=!1}}},r=new function(){let T=!1,D=null,G=null,ne=null,V=null,ie=null,ee=null,oe=null,be=null;
return{setTest:function(se){T||(se?he(n.STENCIL_TEST):le(n.STENCIL_TEST))},setMask:function(se){D===se||T||(n.stencilMask(se),D=se)},setFunc:function(se,me,we){
G===se&&ne===me&&V===we||(n.stencilFunc(se,me,we),G=se,ne=me,V=we)},setOp:function(se,me,we){ie===se&&ee===me&&oe===we||(n.stencilOp(se,me,we),ie=se,ee=
me,oe=we)},setLocked:function(se){T=se},setClear:function(se){be!==se&&(n.clearStencil(se),be=se)},reset:function(){T=!1,D=null,G=null,ne=null,V=null,
ie=null,ee=null,oe=null,be=null}}},a=new WeakMap,s=new WeakMap,o={},l={},c=new WeakMap,h=[],u=null,p=!1,d=null,m=null,g=null,f=null,v=null,x=null,_=null,
y=new Me(0,0,0),b=0,M=!1,S=null,P=null,U=null,B=null,N=null,O=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,k=0,q=n.getParameter(n.VERSION);
q.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(q)[1]),F=k>=1):q.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),F=k>=
2);let X=null,te={},$=n.getParameter(n.SCISSOR_BOX),ge=n.getParameter(n.VIEWPORT),xe=new ut().fromArray($),K=new ut().fromArray(ge);function H(T,D,G,ne){
let V=new Uint8Array(4),ie=n.createTexture();n.bindTexture(T,ie),n.texParameteri(T,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(T,n.TEXTURE_MAG_FILTER,
n.NEAREST);for(let ee=0;ee<G;ee++)T===n.TEXTURE_3D||T===n.TEXTURE_2D_ARRAY?n.texImage3D(D,0,n.RGBA,1,1,ne,0,n.RGBA,n.UNSIGNED_BYTE,V):n.texImage2D(D+ee,
0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,V);return ie}let Q={};function he(T){o[T]!==!0&&(n.enable(T),o[T]=!0)}function le(T){o[T]!==!1&&(n.disable(T),o[T]=
!1)}Q[n.TEXTURE_2D]=H(n.TEXTURE_2D,n.TEXTURE_2D,1),Q[n.TEXTURE_CUBE_MAP]=H(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[n.TEXTURE_2D_ARRAY]=H(
n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Q[n.TEXTURE_3D]=H(n.TEXTURE_3D,n.TEXTURE_3D,1,1),t.setClear(0,0,0,1),i.setClear(1),r.setClear(0),he(n.DEPTH_TEST),
i.setFunc(3),L(!1),I(1),he(n.CULL_FACE),A(0);let E={[er]:n.FUNC_ADD,[em]:n.FUNC_SUBTRACT,[tm]:n.FUNC_REVERSE_SUBTRACT};E[103]=n.MIN,E[104]=n.MAX;let w={
[nm]:n.ZERO,[im]:n.ONE,[rm]:n.SRC_COLOR,[ec]:n.SRC_ALPHA,[hm]:n.SRC_ALPHA_SATURATE,[lm]:n.DST_COLOR,[sm]:n.DST_ALPHA,[am]:n.ONE_MINUS_SRC_COLOR,[tc]:n.
ONE_MINUS_SRC_ALPHA,[cm]:n.ONE_MINUS_DST_COLOR,[om]:n.ONE_MINUS_DST_ALPHA,[um]:n.CONSTANT_COLOR,[dm]:n.ONE_MINUS_CONSTANT_COLOR,[pm]:n.CONSTANT_ALPHA,
[fm]:n.ONE_MINUS_CONSTANT_ALPHA};function A(T,D,G,ne,V,ie,ee,oe,be,se){if(T!==0){if(p===!1&&(he(n.BLEND),p=!0),T===5)V=V||D,ie=ie||G,ee=ee||ne,D===m&&
V===v||(n.blendEquationSeparate(E[D],E[V]),m=D,v=V),G===g&&ne===f&&ie===x&&ee===_||(n.blendFuncSeparate(w[G],w[ne],w[ie],w[ee]),g=G,f=ne,x=ie,_=ee),oe.
equals(y)!==!1&&be===b||(n.blendColor(oe.r,oe.g,oe.b,be),y.copy(oe),b=be),d=T,M=!1;else if(T!==d||se!==M){if(m===er&&v===er||(n.blendEquation(n.FUNC_ADD),
m=er,v=er),se)switch(T){case 1:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case 2:n.blendFunc(n.ONE,n.ONE);break;case 3:
n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case 4:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.
error("THREE.WebGLState: Invalid blending: ",T)}else switch(T){case 1:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);
break;case 2:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case 3:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case 4:n.blendFunc(n.ZERO,
n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",T)}g=null,f=null,x=null,_=null,y.set(0,0,0),b=0,d=T,M=se}}else p===!0&&
(le(n.BLEND),p=!1)}function L(T){S!==T&&(T?n.frontFace(n.CW):n.frontFace(n.CCW),S=T)}function I(T){T!==0?(he(n.CULL_FACE),T!==P&&(T===1?n.cullFace(n.BACK):
T===2?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):le(n.CULL_FACE),P=T}function z(T,D,G){T?(he(n.POLYGON_OFFSET_FILL),B===D&&N===G||(n.polygonOffset(
D,G),B=D,N=G)):le(n.POLYGON_OFFSET_FILL)}return{buffers:{color:t,depth:i,stencil:r},enable:he,disable:le,bindFramebuffer:function(T,D){return l[T]!==D&&
(n.bindFramebuffer(T,D),l[T]=D,T===n.DRAW_FRAMEBUFFER&&(l[n.FRAMEBUFFER]=D),T===n.FRAMEBUFFER&&(l[n.DRAW_FRAMEBUFFER]=D),!0)},drawBuffers:function(T,D){
let G=h,ne=!1;if(T){G=c.get(D),G===void 0&&(G=[],c.set(D,G));let V=T.textures;if(G.length!==V.length||G[0]!==n.COLOR_ATTACHMENT0){for(let ie=0,ee=V.length;ie<
ee;ie++)G[ie]=n.COLOR_ATTACHMENT0+ie;G.length=V.length,ne=!0}}else G[0]!==n.BACK&&(G[0]=n.BACK,ne=!0);ne&&n.drawBuffers(G)},useProgram:function(T){return u!==
T&&(n.useProgram(T),u=T,!0)},setBlending:A,setMaterial:function(T,D){T.side===2?le(n.CULL_FACE):he(n.CULL_FACE);let G=T.side===1;D&&(G=!G),L(G),T.blending===
1&&T.transparent===!1?A(0):A(T.blending,T.blendEquation,T.blendSrc,T.blendDst,T.blendEquationAlpha,T.blendSrcAlpha,T.blendDstAlpha,T.blendColor,T.blendAlpha,
T.premultipliedAlpha),i.setFunc(T.depthFunc),i.setTest(T.depthTest),i.setMask(T.depthWrite),t.setMask(T.colorWrite);let ne=T.stencilWrite;r.setTest(ne),
ne&&(r.setMask(T.stencilWriteMask),r.setFunc(T.stencilFunc,T.stencilRef,T.stencilFuncMask),r.setOp(T.stencilFail,T.stencilZFail,T.stencilZPass)),z(T.polygonOffset,
T.polygonOffsetFactor,T.polygonOffsetUnits),T.alphaToCoverage===!0?he(n.SAMPLE_ALPHA_TO_COVERAGE):le(n.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:L,setCullFace:I,
setLineWidth:function(T){T!==U&&(F&&n.lineWidth(T),U=T)},setPolygonOffset:z,setScissorTest:function(T){T?he(n.SCISSOR_TEST):le(n.SCISSOR_TEST)},activeTexture:function(T){
T===void 0&&(T=n.TEXTURE0+O-1),X!==T&&(n.activeTexture(T),X=T)},bindTexture:function(T,D,G){G===void 0&&(G=X===null?n.TEXTURE0+O-1:X);let ne=te[G];ne===
void 0&&(ne={type:void 0,texture:void 0},te[G]=ne),ne.type===T&&ne.texture===D||(X!==G&&(n.activeTexture(G),X=G),n.bindTexture(T,D||Q[T]),ne.type=T,ne.
texture=D)},unbindTexture:function(){let T=te[X];T!==void 0&&T.type!==void 0&&(n.bindTexture(T.type,null),T.type=void 0,T.texture=void 0)},compressedTexImage2D:function(){
try{n.compressedTexImage2D.apply(n,arguments)}catch(T){console.error("THREE.WebGLState:",T)}},compressedTexImage3D:function(){try{n.compressedTexImage3D.
apply(n,arguments)}catch(T){console.error("THREE.WebGLState:",T)}},texImage2D:function(){try{n.texImage2D.apply(n,arguments)}catch(T){console.error("T\
HREE.WebGLState:",T)}},texImage3D:function(){try{n.texImage3D.apply(n,arguments)}catch(T){console.error("THREE.WebGLState:",T)}},updateUBOMapping:function(T,D){
let G=s.get(D);G===void 0&&(G=new WeakMap,s.set(D,G));let ne=G.get(T);ne===void 0&&(ne=n.getUniformBlockIndex(D,T.name),G.set(T,ne))},uniformBlockBinding:function(T,D){
let G=s.get(D).get(T);a.get(D)!==G&&(n.uniformBlockBinding(D,G,T.__bindingPointIndex),a.set(D,G))},texStorage2D:function(){try{n.texStorage2D.apply(n,
arguments)}catch(T){console.error("THREE.WebGLState:",T)}},texStorage3D:function(){try{n.texStorage3D.apply(n,arguments)}catch(T){console.error("THREE\
.WebGLState:",T)}},texSubImage2D:function(){try{n.texSubImage2D.apply(n,arguments)}catch(T){console.error("THREE.WebGLState:",T)}},texSubImage3D:function(){
try{n.texSubImage3D.apply(n,arguments)}catch(T){console.error("THREE.WebGLState:",T)}},compressedTexSubImage2D:function(){try{n.compressedTexSubImage2D.
apply(n,arguments)}catch(T){console.error("THREE.WebGLState:",T)}},compressedTexSubImage3D:function(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(T){
console.error("THREE.WebGLState:",T)}},scissor:function(T){xe.equals(T)===!1&&(n.scissor(T.x,T.y,T.z,T.w),xe.copy(T))},viewport:function(T){K.equals(T)===
!1&&(n.viewport(T.x,T.y,T.z,T.w),K.copy(T))},reset:function(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),
n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(
n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),i.setReversed(!1),
n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),
n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.
bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,
n.canvas.height),o={},X=null,te={},l={},c=new WeakMap,h=[],u=null,p=!1,d=null,m=null,g=null,f=null,v=null,x=null,_=null,y=new Me(0,0,0),b=0,M=!1,S=null,
P=null,U=null,B=null,N=null,xe.set(0,0,n.canvas.width,n.canvas.height),K.set(0,0,n.canvas.width,n.canvas.height),t.reset(),i.reset(),r.reset()}}}function Pd(n,e,t,i){
let r=(function(a){switch(a){case ii:case jd:return{byteLength:1,components:1};case Xa:case qd:case Ni:return{byteLength:2,components:1};case Eh:case Ah:
return{byteLength:2,components:4};case ir:case wh:case ei:return{byteLength:4,components:1};case Yd:return{byteLength:4,components:3}}throw new Error(
`Unknown texture type ${a}.`)})(i);switch(t){case Zd:case Kd:return n*e;case $d:return n*e*2;case Ch:case Rh:return n*e/r.components*r.byteLength;case Qd:case Ph:
return n*e*2/r.components*r.byteLength;case Jd:return n*e*3/r.components*r.byteLength;case ti:case Ih:return n*e*4/r.components*r.byteLength;case Zs:case Js:
return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ks:case $s:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case sc:case lc:return Math.max(n,16)*
Math.max(e,8)/4;case ac:case oc:return Math.max(n,8)*Math.max(e,8)/2;case cc:case hc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case uc:case dc:
return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case pc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case fc:return Math.floor((n+4)/5)*Math.floor(
(e+4)/5)*16;case mc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case gc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case vc:return Math.floor(
(n+7)/8)*Math.floor((e+4)/5)*16;case xc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case _c:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case yc:
return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Mc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case bc:return Math.floor((n+9)/10)*Math.
floor((e+7)/8)*16;case Sc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Tc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case wc:return Math.
floor((n+11)/12)*Math.floor((e+11)/12)*16;case Qs:case Ec:case Ac:return Math.ceil(n/4)*Math.ceil(e/4)*16;case ep:case Cc:return Math.ceil(n/4)*Math.ceil(
e/4)*8;case Rc:case Pc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function v0(n,e,t,i,r,a,s){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator<"\
u"&&/OculusBrowser/g.test(navigator.userAgent),c=new re,h=new WeakMap,u,p=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).
getContext("2d")!==null}catch{}function m(E,w){return d?new OffscreenCanvas(E,w):io("canvas")}function g(E,w,A){let L=1,I=le(E);if((I.width>A||I.height>
A)&&(L=A/Math.max(I.width,I.height)),L<1){if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||
typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let z=Math.floor(L*I.width),T=Math.floor(L*I.height);
u===void 0&&(u=m(z,T));let D=w?m(z,T):u;return D.width=z,D.height=T,D.getContext("2d").drawImage(E,0,0,z,T),console.warn("THREE.WebGLRenderer: Texture\
 has been resized from ("+I.width+"x"+I.height+") to ("+z+"x"+T+")."),D}return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is t\
oo big ("+I.width+"x"+I.height+")."),E}return E}function f(E){return E.generateMipmaps}function v(E){n.generateMipmap(E)}function x(E){return E.isWebGLCubeRenderTarget?
n.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?n.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function _(E,w,A,L,I=!1){
if(E!==null){if(n[E]!==void 0)return n[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let z=w;if(w===
n.RED&&(A===n.FLOAT&&(z=n.R32F),A===n.HALF_FLOAT&&(z=n.R16F),A===n.UNSIGNED_BYTE&&(z=n.R8)),w===n.RED_INTEGER&&(A===n.UNSIGNED_BYTE&&(z=n.R8UI),A===n.
UNSIGNED_SHORT&&(z=n.R16UI),A===n.UNSIGNED_INT&&(z=n.R32UI),A===n.BYTE&&(z=n.R8I),A===n.SHORT&&(z=n.R16I),A===n.INT&&(z=n.R32I)),w===n.RG&&(A===n.FLOAT&&
(z=n.RG32F),A===n.HALF_FLOAT&&(z=n.RG16F),A===n.UNSIGNED_BYTE&&(z=n.RG8)),w===n.RG_INTEGER&&(A===n.UNSIGNED_BYTE&&(z=n.RG8UI),A===n.UNSIGNED_SHORT&&(z=
n.RG16UI),A===n.UNSIGNED_INT&&(z=n.RG32UI),A===n.BYTE&&(z=n.RG8I),A===n.SHORT&&(z=n.RG16I),A===n.INT&&(z=n.RG32I)),w===n.RGB_INTEGER&&(A===n.UNSIGNED_BYTE&&
(z=n.RGB8UI),A===n.UNSIGNED_SHORT&&(z=n.RGB16UI),A===n.UNSIGNED_INT&&(z=n.RGB32UI),A===n.BYTE&&(z=n.RGB8I),A===n.SHORT&&(z=n.RGB16I),A===n.INT&&(z=n.RGB32I)),
w===n.RGBA_INTEGER&&(A===n.UNSIGNED_BYTE&&(z=n.RGBA8UI),A===n.UNSIGNED_SHORT&&(z=n.RGBA16UI),A===n.UNSIGNED_INT&&(z=n.RGBA32UI),A===n.BYTE&&(z=n.RGBA8I),
A===n.SHORT&&(z=n.RGBA16I),A===n.INT&&(z=n.RGBA32I)),w===n.RGB&&A===n.UNSIGNED_INT_5_9_9_9_REV&&(z=n.RGB9_E5),w===n.RGBA){let T=I?Co:et.getTransfer(L);
A===n.FLOAT&&(z=n.RGBA32F),A===n.HALF_FLOAT&&(z=n.RGBA16F),A===n.UNSIGNED_BYTE&&(z=T===rt?n.SRGB8_ALPHA8:n.RGBA8),A===n.UNSIGNED_SHORT_4_4_4_4&&(z=n.RGBA4),
A===n.UNSIGNED_SHORT_5_5_5_1&&(z=n.RGB5_A1)}return z!==n.R16F&&z!==n.R32F&&z!==n.RG16F&&z!==n.RG32F&&z!==n.RGBA16F&&z!==n.RGBA32F||e.get("EXT_color_bu\
ffer_float"),z}function y(E,w){let A;return E?w===null||w===ir||w===Kr?A=n.DEPTH24_STENCIL8:w===ei?A=n.DEPTH32F_STENCIL8:w===Xa&&(A=n.DEPTH24_STENCIL8,
console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===ir||w===Kr?A=n.DEPTH_COMPONENT24:
w===ei?A=n.DEPTH_COMPONENT32F:w===Xa&&(A=n.DEPTH_COMPONENT16),A}function b(E,w){return f(E)===!0||E.isFramebufferTexture&&E.minFilter!==_n&&E.minFilter!==
Fn?Math.log2(Math.max(w.width,w.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?w.mipmaps.
length:1}function M(E){let w=E.target;w.removeEventListener("dispose",M),(function(A){let L=i.get(A);if(L.__webglInit===void 0)return;let I=A.source,z=p.
get(I);if(z){let T=z[L.__cacheKey];T.usedTimes--,T.usedTimes===0&&P(A),Object.keys(z).length===0&&p.delete(I)}i.remove(A)})(w),w.isVideoTexture&&h.delete(
w)}function S(E){let w=E.target;w.removeEventListener("dispose",S),(function(A){let L=i.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),i.remove(A.
depthTexture)),A.isWebGLCubeRenderTarget)for(let z=0;z<6;z++){if(Array.isArray(L.__webglFramebuffer[z]))for(let T=0;T<L.__webglFramebuffer[z].length;T++)
n.deleteFramebuffer(L.__webglFramebuffer[z][T]);else n.deleteFramebuffer(L.__webglFramebuffer[z]);L.__webglDepthbuffer&&n.deleteRenderbuffer(L.__webglDepthbuffer[z])}else{
if(Array.isArray(L.__webglFramebuffer))for(let z=0;z<L.__webglFramebuffer.length;z++)n.deleteFramebuffer(L.__webglFramebuffer[z]);else n.deleteFramebuffer(
L.__webglFramebuffer);if(L.__webglDepthbuffer&&n.deleteRenderbuffer(L.__webglDepthbuffer),L.__webglMultisampledFramebuffer&&n.deleteFramebuffer(L.__webglMultisampledFramebuffer),
L.__webglColorRenderbuffer)for(let z=0;z<L.__webglColorRenderbuffer.length;z++)L.__webglColorRenderbuffer[z]&&n.deleteRenderbuffer(L.__webglColorRenderbuffer[z]);
L.__webglDepthRenderbuffer&&n.deleteRenderbuffer(L.__webglDepthRenderbuffer)}let I=A.textures;for(let z=0,T=I.length;z<T;z++){let D=i.get(I[z]);D.__webglTexture&&
(n.deleteTexture(D.__webglTexture),s.memory.textures--),i.remove(I[z])}i.remove(A)})(w)}function P(E){let w=i.get(E);n.deleteTexture(w.__webglTexture);
let A=E.source;delete p.get(A)[w.__cacheKey],s.memory.textures--}let U=0;function B(E,w){let A=i.get(E);if(E.isVideoTexture&&(function(L){let I=s.render.
frame;h.get(L)!==I&&(h.set(L,I),L.update())})(E),E.isRenderTargetTexture===!1&&E.version>0&&A.__version!==E.version){let L=E.image;if(L===null)console.
warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(L.complete!==!1)return void X(A,E,w);console.warn("THREE.WebGL\
Renderer: Texture marked for update but image is incomplete")}}t.bindTexture(n.TEXTURE_2D,A.__webglTexture,n.TEXTURE0+w)}let N={[zi]:n.REPEAT,[Wa]:n.CLAMP_TO_EDGE,
[rc]:n.MIRRORED_REPEAT},O={[_n]:n.NEAREST,[bm]:n.NEAREST_MIPMAP_NEAREST,[vs]:n.NEAREST_MIPMAP_LINEAR,[Fn]:n.LINEAR,[xl]:n.LINEAR_MIPMAP_NEAREST,[Xr]:n.
LINEAR_MIPMAP_LINEAR},F={[Sm]:n.NEVER,[Pm]:n.ALWAYS,[Tm]:n.LESS,[Em]:n.LEQUAL,[wm]:n.EQUAL,[Rm]:n.GEQUAL,[Am]:n.GREATER,[Cm]:n.NOTEQUAL};function k(E,w){
if(w.type!==ei||e.has("OES_texture_float_linear")!==!1||w.magFilter!==Fn&&w.magFilter!==xl&&w.magFilter!==vs&&w.magFilter!==Xr&&w.minFilter!==Fn&&w.minFilter!==
xl&&w.minFilter!==vs&&w.minFilter!==Xr||console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_fl\
oat_linear not supported on this device."),n.texParameteri(E,n.TEXTURE_WRAP_S,N[w.wrapS]),n.texParameteri(E,n.TEXTURE_WRAP_T,N[w.wrapT]),E!==n.TEXTURE_3D&&
E!==n.TEXTURE_2D_ARRAY||n.texParameteri(E,n.TEXTURE_WRAP_R,N[w.wrapR]),n.texParameteri(E,n.TEXTURE_MAG_FILTER,O[w.magFilter]),n.texParameteri(E,n.TEXTURE_MIN_FILTER,
O[w.minFilter]),w.compareFunction&&(n.texParameteri(E,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(E,n.TEXTURE_COMPARE_FUNC,F[w.compareFunction])),
e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===_n||w.minFilter!==vs&&w.minFilter!==Xr||w.type===ei&&e.has("OES_texture_float_linear")===
!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){let A=e.get("EXT_texture_filter_anisotropic");n.texParameterf(E,A.TEXTURE_MAX_ANISOTROPY_EXT,
Math.min(w.anisotropy,r.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function q(E,w){let A=!1;E.__webglInit===void 0&&(E.__webglInit=
!0,w.addEventListener("dispose",M));let L=w.source,I=p.get(L);I===void 0&&(I={},p.set(L,I));let z=(function(T){let D=[];return D.push(T.wrapS),D.push(
T.wrapT),D.push(T.wrapR||0),D.push(T.magFilter),D.push(T.minFilter),D.push(T.anisotropy),D.push(T.internalFormat),D.push(T.format),D.push(T.type),D.push(
T.generateMipmaps),D.push(T.premultiplyAlpha),D.push(T.flipY),D.push(T.unpackAlignment),D.push(T.colorSpace),D.join()})(w);if(z!==E.__cacheKey){I[z]===
void 0&&(I[z]={texture:n.createTexture(),usedTimes:0},s.memory.textures++,A=!0),I[z].usedTimes++;let T=I[E.__cacheKey];T!==void 0&&(I[E.__cacheKey].usedTimes--,
T.usedTimes===0&&P(w)),E.__cacheKey=z,E.__webglTexture=I[z].texture}return A}function X(E,w,A){let L=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&
(L=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(L=n.TEXTURE_3D);let I=q(E,w),z=w.source;t.bindTexture(L,E.__webglTexture,n.TEXTURE0+A);let T=i.get(z);if(z.
version!==T.__version||I===!0){t.activeTexture(n.TEXTURE0+A);let D=et.getPrimaries(et.workingColorSpace),G=w.colorSpace===Wr?null:et.getPrimaries(w.colorSpace),
ne=w.colorSpace===Wr||D===G?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,
w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne);let V=g(w.image,!1,r.maxTextureSize);
V=he(w,V);let ie=a.convert(w.format,w.colorSpace),ee=a.convert(w.type),oe,be=_(w.internalFormat,ie,ee,w.colorSpace,w.isVideoTexture);k(L,w);let se=w.mipmaps,
me=w.isVideoTexture!==!0,we=T.__version===void 0||I===!0,Le=z.dataReady,Ie=b(w,V);if(w.isDepthTexture)be=y(w.format===$r,w.type),we&&(me?t.texStorage2D(
n.TEXTURE_2D,1,be,V.width,V.height):t.texImage2D(n.TEXTURE_2D,0,be,V.width,V.height,0,ie,ee,null));else if(w.isDataTexture)if(se.length>0){me&&we&&t.texStorage2D(
n.TEXTURE_2D,Ie,be,se[0].width,se[0].height);for(let _e=0,de=se.length;_e<de;_e++)oe=se[_e],me?Le&&t.texSubImage2D(n.TEXTURE_2D,_e,0,0,oe.width,oe.height,
ie,ee,oe.data):t.texImage2D(n.TEXTURE_2D,_e,be,oe.width,oe.height,0,ie,ee,oe.data);w.generateMipmaps=!1}else me?(we&&t.texStorage2D(n.TEXTURE_2D,Ie,be,
V.width,V.height),Le&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,V.width,V.height,ie,ee,V.data)):t.texImage2D(n.TEXTURE_2D,0,be,V.width,V.height,0,ie,ee,V.data);else if(w.
isCompressedTexture)if(w.isCompressedArrayTexture){me&&we&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ie,be,se[0].width,se[0].height,V.depth);for(let _e=0,de=se.
length;_e<de;_e++)if(oe=se[_e],w.format!==ti)if(ie!==null)if(me){if(Le)if(w.layerUpdates.size>0){let We=Pd(oe.width,oe.height,w.format,w.type);for(let Ue of w.
layerUpdates){let pe=oe.data.subarray(Ue*We/oe.data.BYTES_PER_ELEMENT,(Ue+1)*We/oe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,
_e,0,0,Ue,oe.width,oe.height,1,ie,pe)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,_e,0,0,0,oe.width,oe.height,V.depth,ie,oe.
data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,_e,be,oe.width,oe.height,V.depth,0,oe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt t\
o load unsupported compressed texture format in .uploadTexture()");else me?Le&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,_e,0,0,0,oe.width,oe.height,V.depth,
ie,ee,oe.data):t.texImage3D(n.TEXTURE_2D_ARRAY,_e,be,oe.width,oe.height,V.depth,0,ie,ee,oe.data)}else{me&&we&&t.texStorage2D(n.TEXTURE_2D,Ie,be,se[0].
width,se[0].height);for(let _e=0,de=se.length;_e<de;_e++)oe=se[_e],w.format!==ti?ie!==null?me?Le&&t.compressedTexSubImage2D(n.TEXTURE_2D,_e,0,0,oe.width,
oe.height,ie,oe.data):t.compressedTexImage2D(n.TEXTURE_2D,_e,be,oe.width,oe.height,0,oe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsup\
ported compressed texture format in .uploadTexture()"):me?Le&&t.texSubImage2D(n.TEXTURE_2D,_e,0,0,oe.width,oe.height,ie,ee,oe.data):t.texImage2D(n.TEXTURE_2D,
_e,be,oe.width,oe.height,0,ie,ee,oe.data)}else if(w.isDataArrayTexture)if(me){if(we&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ie,be,V.width,V.height,V.depth),
Le)if(w.layerUpdates.size>0){let _e=Pd(V.width,V.height,w.format,w.type);for(let de of w.layerUpdates){let We=V.data.subarray(de*_e/V.data.BYTES_PER_ELEMENT,
(de+1)*_e/V.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,de,V.width,V.height,1,ie,ee,We)}w.clearLayerUpdates()}else t.texSubImage3D(
n.TEXTURE_2D_ARRAY,0,0,0,0,V.width,V.height,V.depth,ie,ee,V.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,be,V.width,V.height,V.depth,0,ie,ee,V.data);else if(w.
isData3DTexture)me?(we&&t.texStorage3D(n.TEXTURE_3D,Ie,be,V.width,V.height,V.depth),Le&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,V.width,V.height,V.depth,
ie,ee,V.data)):t.texImage3D(n.TEXTURE_3D,0,be,V.width,V.height,V.depth,0,ie,ee,V.data);else if(w.isFramebufferTexture){if(we)if(me)t.texStorage2D(n.TEXTURE_2D,
Ie,be,V.width,V.height);else{let _e=V.width,de=V.height;for(let We=0;We<Ie;We++)t.texImage2D(n.TEXTURE_2D,We,be,_e,de,0,ie,ee,null),_e>>=1,de>>=1}}else if(se.
length>0){if(me&&we){let _e=le(se[0]);t.texStorage2D(n.TEXTURE_2D,Ie,be,_e.width,_e.height)}for(let _e=0,de=se.length;_e<de;_e++)oe=se[_e],me?Le&&t.texSubImage2D(
n.TEXTURE_2D,_e,0,0,ie,ee,oe):t.texImage2D(n.TEXTURE_2D,_e,be,ie,ee,oe);w.generateMipmaps=!1}else if(me){if(we){let _e=le(V);t.texStorage2D(n.TEXTURE_2D,
Ie,be,_e.width,_e.height)}Le&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ie,ee,V)}else t.texImage2D(n.TEXTURE_2D,0,be,ie,ee,V);f(w)&&v(L),T.__version=z.version,
w.onUpdate&&w.onUpdate(w)}E.__version=w.version}function te(E,w,A,L,I,z){let T=a.convert(A.format,A.colorSpace),D=a.convert(A.type),G=_(A.internalFormat,
T,D,A.colorSpace),ne=i.get(w),V=i.get(A);if(V.__renderTarget=w,!ne.__hasExternalTextures){let ie=Math.max(1,w.width>>z),ee=Math.max(1,w.height>>z);I===
n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY?t.texImage3D(I,z,G,ie,ee,w.depth,0,T,D,null):t.texImage2D(I,z,G,ie,ee,0,T,D,null)}t.bindFramebuffer(n.FRAMEBUFFER,
E),Q(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,L,I,V.__webglTexture,0,H(w)):(I===n.TEXTURE_2D||I>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&I<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&
n.framebufferTexture2D(n.FRAMEBUFFER,L,I,V.__webglTexture,z),t.bindFramebuffer(n.FRAMEBUFFER,null)}function $(E,w,A){if(n.bindRenderbuffer(n.RENDERBUFFER,
E),w.depthBuffer){let L=w.depthTexture,I=L&&L.isDepthTexture?L.type:null,z=y(w.stencilBuffer,I),T=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,
D=H(w);Q(w)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,D,z,w.width,w.height):A?n.renderbufferStorageMultisample(n.RENDERBUFFER,D,z,w.width,w.height):
n.renderbufferStorage(n.RENDERBUFFER,z,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,T,n.RENDERBUFFER,E)}else{let L=w.textures;for(let I=0;I<
L.length;I++){let z=L[I],T=a.convert(z.format,z.colorSpace),D=a.convert(z.type),G=_(z.internalFormat,T,D,z.colorSpace),ne=H(w);A&&Q(w)===!1?n.renderbufferStorageMultisample(
n.RENDERBUFFER,ne,G,w.width,w.height):Q(w)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ne,G,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,
G,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ge(E){let w=i.get(E),A=E.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==
E.depthTexture){let L=E.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),L){let I=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,
L.removeEventListener("dispose",I)};L.addEventListener("dispose",I),w.__depthDisposeCallback=I}w.__boundDepthTexture=L}if(E.depthTexture&&!w.__autoAllocateDepthBuffer){
if(A)throw new Error("target.depthTexture not supported in Cube render targets");(function(L,I){if(I&&I.isWebGLCubeRenderTarget)throw new Error("Depth\
 Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,L),!I.depthTexture||!I.depthTexture.isDepthTexture)throw new Error(
"renderTarget.depthTexture must be an instance of THREE.DepthTexture");let z=i.get(I.depthTexture);z.__renderTarget=I,z.__webglTexture&&I.depthTexture.
image.width===I.width&&I.depthTexture.image.height===I.height||(I.depthTexture.image.width=I.width,I.depthTexture.image.height=I.height,I.depthTexture.
needsUpdate=!0),B(I.depthTexture,0);let T=z.__webglTexture,D=H(I);if(I.depthTexture.format===ja)Q(I)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,
n.DEPTH_ATTACHMENT,n.TEXTURE_2D,T,0,D):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,T,0);else{if(I.depthTexture.format!==$r)throw new Error(
"Unknown depthTexture format");Q(I)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,T,0,D):n.framebufferTexture2D(
n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,T,0)}})(w.__webglFramebuffer,E)}else if(A){w.__webglDepthbuffer=[];for(let L=0;L<6;L++)if(t.bindFramebuffer(
n.FRAMEBUFFER,w.__webglFramebuffer[L]),w.__webglDepthbuffer[L]===void 0)w.__webglDepthbuffer[L]=n.createRenderbuffer(),$(w.__webglDepthbuffer[L],E,!1);else{
let I=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,z=w.__webglDepthbuffer[L];n.bindRenderbuffer(n.RENDERBUFFER,z),n.framebufferRenderbuffer(
n.FRAMEBUFFER,I,n.RENDERBUFFER,z)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.
createRenderbuffer(),$(w.__webglDepthbuffer,E,!1);else{let L=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,I=w.__webglDepthbuffer;n.bindRenderbuffer(
n.RENDERBUFFER,I),n.framebufferRenderbuffer(n.FRAMEBUFFER,L,n.RENDERBUFFER,I)}t.bindFramebuffer(n.FRAMEBUFFER,null)}let xe=[],K=[];function H(E){return Math.
min(r.maxSamples,E.samples)}function Q(E){let w=i.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==
!1}function he(E,w){let A=E.colorSpace,L=E.format,I=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||A!==Oi&&A!==Wr&&(et.getTransfer(A)===
rt?L===ti&&I===ii||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLT\
extures: Unsupported texture color space:",A)),w}function le(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||
E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=
E.width,c.height=E.height),c}this.allocateTextureUnit=function(){let E=U;return E>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+
" texture units while this GPU supports only "+r.maxTextures),U+=1,E},this.resetTextureUnits=function(){U=0},this.setTexture2D=B,this.setTexture2DArray=
function(E,w){let A=i.get(E);E.version>0&&A.__version!==E.version?X(A,E,w):t.bindTexture(n.TEXTURE_2D_ARRAY,A.__webglTexture,n.TEXTURE0+w)},this.setTexture3D=
function(E,w){let A=i.get(E);E.version>0&&A.__version!==E.version?X(A,E,w):t.bindTexture(n.TEXTURE_3D,A.__webglTexture,n.TEXTURE0+w)},this.setTextureCube=
function(E,w){let A=i.get(E);E.version>0&&A.__version!==E.version?(function(L,I,z){if(I.image.length!==6)return;let T=q(L,I),D=I.source;t.bindTexture(
n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+z);let G=i.get(D);if(D.version!==G.__version||T===!0){t.activeTexture(n.TEXTURE0+z);let ne=et.getPrimaries(
et.workingColorSpace),V=I.colorSpace===Wr?null:et.getPrimaries(I.colorSpace),ie=I.colorSpace===Wr||ne===V?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(
n.UNPACK_FLIP_Y_WEBGL,I.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,I.unpackAlignment),
n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);let ee=I.isCompressedTexture||I.image[0].isCompressedTexture,oe=I.image[0]&&I.image[0].isDataTexture,
be=[];for(let pe=0;pe<6;pe++)be[pe]=ee||oe?oe?I.image[pe].image:I.image[pe]:g(I.image[pe],!0,r.maxCubemapSize),be[pe]=he(I,be[pe]);let se=be[0],me=a.convert(
I.format,I.colorSpace),we=a.convert(I.type),Le=_(I.internalFormat,me,we,I.colorSpace),Ie=I.isVideoTexture!==!0,_e=G.__version===void 0||T===!0,de=D.dataReady,
We,Ue=b(I,se);if(k(n.TEXTURE_CUBE_MAP,I),ee){Ie&&_e&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ue,Le,se.width,se.height);for(let pe=0;pe<6;pe++){We=be[pe].mipmaps;
for(let Oe=0;Oe<We.length;Oe++){let Ze=We[Oe];I.format!==ti?me!==null?Ie?de&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Oe,0,0,Ze.width,
Ze.height,me,Ze.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Oe,Le,Ze.width,Ze.height,0,Ze.data):console.warn("THREE.WebGLRenderer: A\
ttempt to load unsupported compressed texture format in .setTextureCube()"):Ie?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Oe,0,0,Ze.width,Ze.
height,me,we,Ze.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Oe,Le,Ze.width,Ze.height,0,me,we,Ze.data)}}}else{if(We=I.mipmaps,Ie&&_e){We.length>
0&&Ue++;let pe=le(be[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ue,Le,pe.width,pe.height)}for(let pe=0;pe<6;pe++)if(oe){Ie?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+
pe,0,0,0,be[pe].width,be[pe].height,me,we,be[pe].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,Le,be[pe].width,be[pe].height,0,me,we,be[pe].data);
for(let Oe=0;Oe<We.length;Oe++){let Ze=We[Oe].image[pe].image;Ie?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Oe+1,0,0,Ze.width,Ze.height,me,we,
Ze.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Oe+1,Le,Ze.width,Ze.height,0,me,we,Ze.data)}}else{Ie?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+
pe,0,0,0,me,we,be[pe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,Le,me,we,be[pe]);for(let Oe=0;Oe<We.length;Oe++){let Ze=We[Oe];Ie?de&&t.texSubImage2D(
n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Oe+1,0,0,me,we,Ze.image[pe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Oe+1,Le,me,we,Ze.image[pe])}}}f(I)&&v(n.TEXTURE_CUBE_MAP),
G.__version=D.version,I.onUpdate&&I.onUpdate(I)}L.__version=I.version})(A,E,w):t.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+w)},this.rebindTextures=
function(E,w,A){let L=i.get(E);w!==void 0&&te(L.__webglFramebuffer,E,E.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),A!==void 0&&ge(E)},this.setupRenderTarget=
function(E){let w=E.texture,A=i.get(E),L=i.get(w);E.addEventListener("dispose",S);let I=E.textures,z=E.isWebGLCubeRenderTarget===!0,T=I.length>1;if(T||
(L.__webglTexture===void 0&&(L.__webglTexture=n.createTexture()),L.__version=w.version,s.memory.textures++),z){A.__webglFramebuffer=[];for(let D=0;D<6;D++)
if(w.mipmaps&&w.mipmaps.length>0){A.__webglFramebuffer[D]=[];for(let G=0;G<w.mipmaps.length;G++)A.__webglFramebuffer[D][G]=n.createFramebuffer()}else A.
__webglFramebuffer[D]=n.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){A.__webglFramebuffer=[];for(let D=0;D<w.mipmaps.length;D++)A.__webglFramebuffer[D]=
n.createFramebuffer()}else A.__webglFramebuffer=n.createFramebuffer();if(T)for(let D=0,G=I.length;D<G;D++){let ne=i.get(I[D]);ne.__webglTexture===void 0&&
(ne.__webglTexture=n.createTexture(),s.memory.textures++)}if(E.samples>0&&Q(E)===!1){A.__webglMultisampledFramebuffer=n.createFramebuffer(),A.__webglColorRenderbuffer=
[],t.bindFramebuffer(n.FRAMEBUFFER,A.__webglMultisampledFramebuffer);for(let D=0;D<I.length;D++){let G=I[D];A.__webglColorRenderbuffer[D]=n.createRenderbuffer(),
n.bindRenderbuffer(n.RENDERBUFFER,A.__webglColorRenderbuffer[D]);let ne=a.convert(G.format,G.colorSpace),V=a.convert(G.type),ie=_(G.internalFormat,ne,
V,G.colorSpace,E.isXRRenderTarget===!0),ee=H(E);n.renderbufferStorageMultisample(n.RENDERBUFFER,ee,ie,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,
n.COLOR_ATTACHMENT0+D,n.RENDERBUFFER,A.__webglColorRenderbuffer[D])}n.bindRenderbuffer(n.RENDERBUFFER,null),E.depthBuffer&&(A.__webglDepthRenderbuffer=
n.createRenderbuffer(),$(A.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(z){t.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture),
k(n.TEXTURE_CUBE_MAP,w);for(let D=0;D<6;D++)if(w.mipmaps&&w.mipmaps.length>0)for(let G=0;G<w.mipmaps.length;G++)te(A.__webglFramebuffer[D][G],E,w,n.COLOR_ATTACHMENT0,
n.TEXTURE_CUBE_MAP_POSITIVE_X+D,G);else te(A.__webglFramebuffer[D],E,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+D,0);f(w)&&v(n.TEXTURE_CUBE_MAP),
t.unbindTexture()}else if(T){for(let D=0,G=I.length;D<G;D++){let ne=I[D],V=i.get(ne);t.bindTexture(n.TEXTURE_2D,V.__webglTexture),k(n.TEXTURE_2D,ne),te(
A.__webglFramebuffer,E,ne,n.COLOR_ATTACHMENT0+D,n.TEXTURE_2D,0),f(ne)&&v(n.TEXTURE_2D)}t.unbindTexture()}else{let D=n.TEXTURE_2D;if((E.isWebGL3DRenderTarget||
E.isWebGLArrayRenderTarget)&&(D=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(D,L.__webglTexture),k(D,w),w.mipmaps&&w.mipmaps.
length>0)for(let G=0;G<w.mipmaps.length;G++)te(A.__webglFramebuffer[G],E,w,n.COLOR_ATTACHMENT0,D,G);else te(A.__webglFramebuffer,E,w,n.COLOR_ATTACHMENT0,
D,0);f(w)&&v(D),t.unbindTexture()}E.depthBuffer&&ge(E)},this.updateRenderTargetMipmap=function(E){let w=E.textures;for(let A=0,L=w.length;A<L;A++){let I=w[A];
if(f(I)){let z=x(E),T=i.get(I).__webglTexture;t.bindTexture(z,T),v(z),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(E){if(E.samples>
0){if(Q(E)===!1){let w=E.textures,A=E.width,L=E.height,I=n.COLOR_BUFFER_BIT,z=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,T=i.get(E),
D=w.length>1;if(D)for(let G=0;G<w.length;G++)t.bindFramebuffer(n.FRAMEBUFFER,T.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,
n.COLOR_ATTACHMENT0+G,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+
G,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,T.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,T.__webglFramebuffer);
for(let G=0;G<w.length;G++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(I|=n.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(I|=n.STENCIL_BUFFER_BIT)),
D){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,T.__webglColorRenderbuffer[G]);let ne=i.get(w[G]).__webglTexture;n.
framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ne,0)}n.blitFramebuffer(0,0,A,L,0,0,A,L,I,n.NEAREST),l===!0&&(xe.length=0,K.length=
0,xe.push(n.COLOR_ATTACHMENT0+G),E.depthBuffer&&E.resolveDepthBuffer===!1&&(xe.push(z),K.push(z),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,K)),n.invalidateFramebuffer(
n.READ_FRAMEBUFFER,xe))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),D)for(let G=0;G<w.length;G++){t.bindFramebuffer(
n.FRAMEBUFFER,T.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+G,n.RENDERBUFFER,T.__webglColorRenderbuffer[G]);
let ne=i.get(w[G]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+
G,n.TEXTURE_2D,ne,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,T.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&l){let w=E.
stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}},this.setupDepthRenderbuffer=ge,this.setupFrameBufferTexture=
te,this.useMultisampledRTT=Q}function x0(n,e){return{convert:function(t,i=""){let r,a=et.getTransfer(i);if(t===ii)return n.UNSIGNED_BYTE;if(t===Eh)return n.
UNSIGNED_SHORT_4_4_4_4;if(t===Ah)return n.UNSIGNED_SHORT_5_5_5_1;if(t===Yd)return n.UNSIGNED_INT_5_9_9_9_REV;if(t===jd)return n.BYTE;if(t===qd)return n.
SHORT;if(t===Xa)return n.UNSIGNED_SHORT;if(t===wh)return n.INT;if(t===ir)return n.UNSIGNED_INT;if(t===ei)return n.FLOAT;if(t===Ni)return n.HALF_FLOAT;
if(t===Zd)return n.ALPHA;if(t===Jd)return n.RGB;if(t===ti)return n.RGBA;if(t===Kd)return n.LUMINANCE;if(t===$d)return n.LUMINANCE_ALPHA;if(t===ja)return n.
DEPTH_COMPONENT;if(t===$r)return n.DEPTH_STENCIL;if(t===Ch)return n.RED;if(t===Rh)return n.RED_INTEGER;if(t===Qd)return n.RG;if(t===Ph)return n.RG_INTEGER;
if(t===Ih)return n.RGBA_INTEGER;if(t===Zs||t===Js||t===Ks||t===$s)if(a===rt){if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r===null)return null;if(t===
Zs)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===Js)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===Ks)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;
if(t===$s)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(r=e.get("WEBGL_compressed_texture_s3tc"),r===null)return null;if(t===Zs)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;
if(t===Js)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===Ks)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===$s)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(t===
ac||t===sc||t===oc||t===lc){if(r=e.get("WEBGL_compressed_texture_pvrtc"),r===null)return null;if(t===ac)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===
sc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===oc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===lc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(t===
cc||t===hc||t===uc){if(r=e.get("WEBGL_compressed_texture_etc"),r===null)return null;if(t===cc||t===hc)return a===rt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;
if(t===uc)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}if(t===dc||t===pc||t===fc||t===mc||t===gc||t===vc||t===xc||t===
_c||t===yc||t===Mc||t===bc||t===Sc||t===Tc||t===wc){if(r=e.get("WEBGL_compressed_texture_astc"),r===null)return null;if(t===dc)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:
r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===pc)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===fc)return a===rt?r.
COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(t===mc)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;
if(t===gc)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===vc)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:
r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===xc)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===_c)return a===rt?r.
COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(t===yc)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;
if(t===Mc)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===bc)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:
r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===Sc)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===Tc)return a===
rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(t===wc)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}
if(t===Qs||t===Ec||t===Ac){if(r=e.get("EXT_texture_compression_bptc"),r===null)return null;if(t===Qs)return a===rt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:
r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===Ec)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===Ac)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(t===
ep||t===Cc||t===Rc||t===Pc){if(r=e.get("EXT_texture_compression_rgtc"),r===null)return null;if(t===Qs)return r.COMPRESSED_RED_RGTC1_EXT;if(t===Cc)return r.
COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===Rc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===Pc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return t===
Kr?n.UNSIGNED_INT_24_8:n[t]!==void 0?n[t]:null}}}var qc=class extends en{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},wt=class extends Bt{constructor(){
super(),this.isGroup=!0,this.type="Group"}},_0={type:"move"},Ga=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){
return this._hand===null&&(this._hand=new wt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),
this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new wt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this.
_targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this.
_targetRay}getGripSpace(){return this._grip===null&&(this._grip=new wt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=
!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C),this._grip}dispatchEvent(e){return this._targetRay!==
null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&
e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){
return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),
this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,a=null,s=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!==
"visible-blurred"){if(c&&e.hand){s=!0;for(let g of e.hand.values()){let f=t.getJointPose(g,i),v=this._getHandJoint(c,g);f!==null&&(v.matrix.fromArray(
f.transform.matrix),v.matrix.decompose(v.position,v.rotation,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=f.radius),v.visible=f!==null}let h=c.joints["\
index-finger-tip"],u=c.joints["thumb-tip"],p=h.position.distanceTo(u.position),d=.02,m=.005;c.inputState.pinching&&p>d+m?(c.inputState.pinching=!1,this.
dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&p<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"\
pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(l.matrix.fromArray(a.transform.matrix),
l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):
l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=t.
getPose(e.targetRaySpace,i),r===null&&a!==null&&(r=a),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),
o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?
(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(_0)))}return o!==null&&(o.visible=r!==null),
l!==null&&(l.visible=a!==null),c!==null&&(c.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new wt;i.matrixAutoUpdate=
!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Yc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=
0,this.depthFar=0}init(e,t,i){if(this.texture===null){let r=new cn;e.properties.get(r).__webglTexture=t.texture,t.depthNear==i.depthNear&&t.depthFar==
i.depthFar||(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].
viewport,i=new tn({vertexShader:`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fragmentShader:`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ae(new ot(20,20),i)}return this.mesh}reset(){
this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Zc=class extends Ui{constructor(e,t){super();let i=this,r=null,a=1,s=null,o="\
local-floor",l=1,c=null,h=null,u=null,p=null,d=null,m=null,g=new Yc,f=t.getContextAttributes(),v=null,x=null,_=[],y=[],b=new re,M=null,S=new en;S.viewport=
new ut;let P=new en;P.viewport=new ut;let U=[S,P],B=new qc,N=null,O=null;function F(K){let H=y.indexOf(K.inputSource);if(H===-1)return;let Q=_[H];Q!==
void 0&&(Q.update(K.inputSource,K.frame,c||s),Q.dispatchEvent({type:K.type,data:K.inputSource}))}function k(){r.removeEventListener("select",F),r.removeEventListener(
"selectstart",F),r.removeEventListener("selectend",F),r.removeEventListener("squeeze",F),r.removeEventListener("squeezestart",F),r.removeEventListener(
"squeezeend",F),r.removeEventListener("end",k),r.removeEventListener("inputsourceschange",q);for(let K=0;K<_.length;K++){let H=y[K];H!==null&&(y[K]=null,
_[K].disconnect(H))}N=null,O=null,g.reset(),e.setRenderTarget(v),d=null,p=null,u=null,r=null,x=null,xe.stop(),i.isPresenting=!1,e.setPixelRatio(M),e.setSize(
b.width,b.height,!1),i.dispatchEvent({type:"sessionend"})}function q(K){for(let H=0;H<K.removed.length;H++){let Q=K.removed[H],he=y.indexOf(Q);he>=0&&
(y[he]=null,_[he].disconnect(Q))}for(let H=0;H<K.added.length;H++){let Q=K.added[H],he=y.indexOf(Q);if(he===-1){for(let E=0;E<_.length;E++){if(E>=y.length){
y.push(Q),he=E;break}if(y[E]===null){y[E]=Q,he=E;break}}if(he===-1)break}let le=_[he];le&&le.connect(Q)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.
isPresenting=!1,this.getController=function(K){let H=_[K];return H===void 0&&(H=new Ga,_[K]=H),H.getTargetRaySpace()},this.getControllerGrip=function(K){
let H=_[K];return H===void 0&&(H=new Ga,_[K]=H),H.getGripSpace()},this.getHand=function(K){let H=_[K];return H===void 0&&(H=new Ga,_[K]=H),H.getHandSpace()},
this.setFramebufferScaleFactor=function(K){a=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting\
.")},this.setReferenceSpaceType=function(K){o=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presen\
ting.")},this.getReferenceSpace=function(){return c||s},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return p!==null?p:d},this.
getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(K){if(r=K,r!==null){
if(v=e.getRenderTarget(),r.addEventListener("select",F),r.addEventListener("selectstart",F),r.addEventListener("selectend",F),r.addEventListener("sque\
eze",F),r.addEventListener("squeezestart",F),r.addEventListener("squeezeend",F),r.addEventListener("end",k),r.addEventListener("inputsourceschange",q),
f.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(b),r.renderState.layers===void 0){let H={antialias:f.antialias,alpha:!0,
depth:f.depth,stencil:f.stencil,framebufferScaleFactor:a};d=new XRWebGLLayer(r,t,H),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.
framebufferWidth,d.framebufferHeight,!1),x=new yn(d.framebufferWidth,d.framebufferHeight,{format:ti,type:ii,colorSpace:e.outputColorSpace,stencilBuffer:f.
stencil})}else{let H=null,Q=null,he=null;f.depth&&(he=f.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,H=f.stencil?$r:ja,Q=f.stencil?Kr:ir);let le={colorFormat:t.
RGBA8,depthFormat:he,scaleFactor:a};u=new XRWebGLBinding(r,t),p=u.createProjectionLayer(le),r.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(
p.textureWidth,p.textureHeight,!1),x=new yn(p.textureWidth,p.textureHeight,{format:ti,type:ii,depthTexture:new ho(p.textureWidth,p.textureHeight,Q,void 0,
void 0,void 0,void 0,void 0,void 0,H),stencilBuffer:f.stencil,colorSpace:e.outputColorSpace,samples:f.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===
!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,s=await r.requestReferenceSpace(o),xe.setContext(r),xe.start(),i.isPresenting=!0,i.dispatchEvent(
{type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};
let X=new C,te=new C;function $(K,H){H===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(H.matrixWorld,K.matrix),K.matrixWorldInverse.
copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(r===null)return;let H=K.near,Q=K.far;g.texture!==null&&(g.depthNear>0&&(H=g.depthNear),g.
depthFar>0&&(Q=g.depthFar)),B.near=P.near=S.near=H,B.far=P.far=S.far=Q,N===B.near&&O===B.far||(r.updateRenderState({depthNear:B.near,depthFar:B.far}),
N=B.near,O=B.far),S.layers.mask=2|K.layers.mask,P.layers.mask=4|K.layers.mask,B.layers.mask=S.layers.mask|P.layers.mask;let he=K.parent,le=B.cameras;$(
B,he);for(let E=0;E<le.length;E++)$(le[E],he);le.length===2?(function(E,w,A){X.setFromMatrixPosition(w.matrixWorld),te.setFromMatrixPosition(A.matrixWorld);
let L=X.distanceTo(te),I=w.projectionMatrix.elements,z=A.projectionMatrix.elements,T=I[14]/(I[10]-1),D=I[14]/(I[10]+1),G=(I[9]+1)/I[5],ne=(I[9]-1)/I[5],
V=(I[8]-1)/I[0],ie=(z[8]+1)/z[0],ee=T*V,oe=T*ie,be=L/(-V+ie),se=be*-V;if(w.matrixWorld.decompose(E.position,E.quaternion,E.scale),E.translateX(se),E.translateZ(
be),E.matrixWorld.compose(E.position,E.quaternion,E.scale),E.matrixWorldInverse.copy(E.matrixWorld).invert(),I[10]===-1)E.projectionMatrix.copy(w.projectionMatrix),
E.projectionMatrixInverse.copy(w.projectionMatrixInverse);else{let me=T+be,we=D+be,Le=ee-se,Ie=oe+(L-se),_e=G*D/we*me,de=ne*D/we*me;E.projectionMatrix.
makePerspective(Le,Ie,_e,de,me,we),E.projectionMatrixInverse.copy(E.projectionMatrix).invert()}})(B,S,P):B.projectionMatrix.copy(S.projectionMatrix),(function(E,w,A){
A===null?E.matrix.copy(w.matrixWorld):(E.matrix.copy(A.matrixWorld),E.matrix.invert(),E.matrix.multiply(w.matrixWorld)),E.matrix.decompose(E.position,
E.quaternion,E.scale),E.updateMatrixWorld(!0),E.projectionMatrix.copy(w.projectionMatrix),E.projectionMatrixInverse.copy(w.projectionMatrixInverse),E.
isPerspectiveCamera&&(E.fov=2*zc*Math.atan(1/E.projectionMatrix.elements[5]),E.zoom=1)})(K,B,he)},this.getCamera=function(){return B},this.getFoveation=
function(){if(p!==null||d!==null)return l},this.setFoveation=function(K){l=K,p!==null&&(p.fixedFoveation=K),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=
K)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(B)};let ge=null,xe=new op;xe.setAnimationLoop(
(function(K,H){if(h=H.getViewerPose(c||s),m=H,h!==null){let Q=h.views;d!==null&&(e.setRenderTargetFramebuffer(x,d.framebuffer),e.setRenderTarget(x));let he=!1;
Q.length!==B.cameras.length&&(B.cameras.length=0,he=!0);for(let E=0;E<Q.length;E++){let w=Q[E],A=null;if(d!==null)A=d.getViewport(w);else{let I=u.getViewSubImage(
p,w);A=I.viewport,E===0&&(e.setRenderTargetTextures(x,I.colorTexture,p.ignoreDepthValues?void 0:I.depthStencilTexture),e.setRenderTarget(x))}let L=U[E];
L===void 0&&(L=new en,L.layers.enable(E),L.viewport=new ut,U[E]=L),L.matrix.fromArray(w.transform.matrix),L.matrix.decompose(L.position,L.quaternion,L.
scale),L.projectionMatrix.fromArray(w.projectionMatrix),L.projectionMatrixInverse.copy(L.projectionMatrix).invert(),L.viewport.set(A.x,A.y,A.width,A.height),
E===0&&(B.matrix.copy(L.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),he===!0&&B.cameras.push(L)}let le=r.enabledFeatures;if(le&&le.includes(
"depth-sensing")){let E=u.getDepthInformation(Q[0]);E&&E.isValid&&E.texture&&g.init(e,E,r.renderState)}}for(let Q=0;Q<_.length;Q++){let he=y[Q],le=_[Q];
he!==null&&le!==void 0&&le.update(he,H,c||s)}ge&&ge(K,H),H.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:H}),m=null})),this.setAnimationLoop=
function(K){ge=K},this.dispose=function(){}}},$i=new bt,y0=new Ce;function M0(n,e){function t(r,a){r.matrixAutoUpdate===!0&&r.updateMatrix(),a.value.copy(
r.matrix)}function i(r,a){r.opacity.value=a.opacity,a.color&&r.diffuse.value.copy(a.color),a.emissive&&r.emissive.value.copy(a.emissive).multiplyScalar(
a.emissiveIntensity),a.map&&(r.map.value=a.map,t(a.map,r.mapTransform)),a.alphaMap&&(r.alphaMap.value=a.alphaMap,t(a.alphaMap,r.alphaMapTransform)),a.
bumpMap&&(r.bumpMap.value=a.bumpMap,t(a.bumpMap,r.bumpMapTransform),r.bumpScale.value=a.bumpScale,a.side===1&&(r.bumpScale.value*=-1)),a.normalMap&&(r.
normalMap.value=a.normalMap,t(a.normalMap,r.normalMapTransform),r.normalScale.value.copy(a.normalScale),a.side===1&&r.normalScale.value.negate()),a.displacementMap&&
(r.displacementMap.value=a.displacementMap,t(a.displacementMap,r.displacementMapTransform),r.displacementScale.value=a.displacementScale,r.displacementBias.
value=a.displacementBias),a.emissiveMap&&(r.emissiveMap.value=a.emissiveMap,t(a.emissiveMap,r.emissiveMapTransform)),a.specularMap&&(r.specularMap.value=
a.specularMap,t(a.specularMap,r.specularMapTransform)),a.alphaTest>0&&(r.alphaTest.value=a.alphaTest);let s=e.get(a),o=s.envMap,l=s.envMapRotation;o&&
(r.envMap.value=o,$i.copy(l),$i.x*=-1,$i.y*=-1,$i.z*=-1,o.isCubeTexture&&o.isRenderTargetTexture===!1&&($i.y*=-1,$i.z*=-1),r.envMapRotation.value.setFromMatrix4(
y0.makeRotationFromEuler($i)),r.flipEnvMap.value=o.isCubeTexture&&o.isRenderTargetTexture===!1?-1:1,r.reflectivity.value=a.reflectivity,r.ior.value=a.
ior,r.refractionRatio.value=a.refractionRatio),a.lightMap&&(r.lightMap.value=a.lightMap,r.lightMapIntensity.value=a.lightMapIntensity,t(a.lightMap,r.lightMapTransform)),
a.aoMap&&(r.aoMap.value=a.aoMap,r.aoMapIntensity.value=a.aoMapIntensity,t(a.aoMap,r.aoMapTransform))}return{refreshFogUniforms:function(r,a){a.color.getRGB(
r.fogColor.value,sp(n)),a.isFog?(r.fogNear.value=a.near,r.fogFar.value=a.far):a.isFogExp2&&(r.fogDensity.value=a.density)},refreshMaterialUniforms:function(r,a,s,o,l){
a.isMeshBasicMaterial||a.isMeshLambertMaterial?i(r,a):a.isMeshToonMaterial?(i(r,a),(function(c,h){h.gradientMap&&(c.gradientMap.value=h.gradientMap)})(
r,a)):a.isMeshPhongMaterial?(i(r,a),(function(c,h){c.specular.value.copy(h.specular),c.shininess.value=Math.max(h.shininess,1e-4)})(r,a)):a.isMeshStandardMaterial?
(i(r,a),(function(c,h){c.metalness.value=h.metalness,h.metalnessMap&&(c.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,c.metalnessMapTransform)),c.
roughness.value=h.roughness,h.roughnessMap&&(c.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,c.roughnessMapTransform)),h.envMap&&(c.envMapIntensity.
value=h.envMapIntensity)})(r,a),a.isMeshPhysicalMaterial&&(function(c,h,u){c.ior.value=h.ior,h.sheen>0&&(c.sheenColor.value.copy(h.sheenColor).multiplyScalar(
h.sheen),c.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(c.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,c.sheenColorMapTransform)),
h.sheenRoughnessMap&&(c.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,c.sheenRoughnessMapTransform))),h.clearcoat>0&&(c.clearcoat.
value=h.clearcoat,c.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(c.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,c.clearcoatMapTransform)),
h.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&
(c.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),
h.side===1&&c.clearcoatNormalScale.value.negate())),h.dispersion>0&&(c.dispersion.value=h.dispersion),h.iridescence>0&&(c.iridescence.value=h.iridescence,
c.iridescenceIOR.value=h.iridescenceIOR,c.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],c.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],
h.iridescenceMap&&(c.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,c.iridescenceMapTransform)),h.iridescenceThicknessMap&&(c.iridescenceThicknessMap.
value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),h.transmission>0&&(c.transmission.value=h.transmission,
c.transmissionSamplerMap.value=u.texture,c.transmissionSamplerSize.value.set(u.width,u.height),h.transmissionMap&&(c.transmissionMap.value=h.transmissionMap,
t(h.transmissionMap,c.transmissionMapTransform)),c.thickness.value=h.thickness,h.thicknessMap&&(c.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,c.
thicknessMapTransform)),c.attenuationDistance.value=h.attenuationDistance,c.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(c.anisotropyVector.
value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(c.anisotropyMap.value=h.anisotropyMap,
t(h.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=h.specularIntensity,c.specularColor.value.copy(h.specularColor),h.specularColorMap&&
(c.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,c.specularColorMapTransform)),h.specularIntensityMap&&(c.specularIntensityMap.value=
h.specularIntensityMap,t(h.specularIntensityMap,c.specularIntensityMapTransform))})(r,a,l)):a.isMeshMatcapMaterial?(i(r,a),(function(c,h){h.matcap&&(c.
matcap.value=h.matcap)})(r,a)):a.isMeshDepthMaterial?i(r,a):a.isMeshDistanceMaterial?(i(r,a),(function(c,h){let u=e.get(h).light;c.referencePosition.value.
setFromMatrixPosition(u.matrixWorld),c.nearDistance.value=u.shadow.camera.near,c.farDistance.value=u.shadow.camera.far})(r,a)):a.isMeshNormalMaterial?
i(r,a):a.isLineBasicMaterial?((function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform))})(
r,a),a.isLineDashedMaterial&&(function(c,h){c.dashSize.value=h.dashSize,c.totalSize.value=h.dashSize+h.gapSize,c.scale.value=h.scale})(r,a)):a.isPointsMaterial?
(function(c,h,u,p){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.size.value=h.size*u,c.scale.value=.5*p,h.map&&(c.map.value=h.map,t(h.map,
c.uvTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(r,a,s,o):
a.isSpriteMaterial?(function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.rotation.value=h.rotation,h.map&&(c.map.value=h.map,t(h.map,
c.mapTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(r,a):a.isShadowMaterial?
(r.color.value.copy(a.color),r.opacity.value=a.opacity):a.isShaderMaterial&&(a.uniformsNeedUpdate=!1)}}}function b0(n,e,t,i){let r={},a={},s=[],o=n.getParameter(
n.MAX_UNIFORM_BUFFER_BINDINGS);function l(u,p,d,m){let g=u.value,f=p+"_"+d;if(m[f]===void 0)return m[f]=typeof g=="number"||typeof g=="boolean"?g:g.clone(),
!0;{let v=m[f];if(typeof g=="number"||typeof g=="boolean"){if(v!==g)return m[f]=g,!0}else if(v.equals(g)===!1)return v.copy(g),!0}return!1}function c(u){
let p={boundary:0,storage:0};return typeof u=="number"||typeof u=="boolean"?(p.boundary=4,p.storage=4):u.isVector2?(p.boundary=8,p.storage=8):u.isVector3||
u.isColor?(p.boundary=16,p.storage=12):u.isVector4?(p.boundary=16,p.storage=16):u.isMatrix3?(p.boundary=48,p.storage=48):u.isMatrix4?(p.boundary=64,p.
storage=64):u.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer:\
 Unsupported uniform value type.",u),p}function h(u){let p=u.target;p.removeEventListener("dispose",h);let d=s.indexOf(p.__bindingPointIndex);s.splice(
d,1),n.deleteBuffer(r[p.id]),delete r[p.id],delete a[p.id]}return{bind:function(u,p){let d=p.program;i.uniformBlockBinding(u,d)},update:function(u,p){
let d=r[u.id];d===void 0&&((function(f){let v=f.uniforms,x=0,_=16;for(let b=0,M=v.length;b<M;b++){let S=Array.isArray(v[b])?v[b]:[v[b]];for(let P=0,U=S.
length;P<U;P++){let B=S[P],N=Array.isArray(B.value)?B.value:[B.value];for(let O=0,F=N.length;O<F;O++){let k=c(N[O]),q=x%_,X=q%k.boundary,te=q+X;x+=X,te!==
0&&_-te<k.storage&&(x+=_-te),B.__data=new Float32Array(k.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=x,x+=k.storage}}}let y=x%_;y>0&&(x+=_-y),f.
__size=x,f.__cache={}})(u),d=(function(f){let v=(function(){for(let b=0;b<o;b++)if(s.indexOf(b)===-1)return s.push(b),b;return console.error("THREE.We\
bGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();f.__bindingPointIndex=v;let x=n.createBuffer(),_=f.__size,y=f.usage;
return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,_,y),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,x),
x})(u),r[u.id]=d,u.addEventListener("dispose",h));let m=p.program;i.updateUBOMapping(u,m);let g=e.render.frame;a[u.id]!==g&&((function(f){let v=r[f.id],
x=f.uniforms,_=f.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let y=0,b=x.length;y<b;y++){let M=Array.isArray(x[y])?x[y]:[x[y]];for(let S=0,P=M.length;S<
P;S++){let U=M[S];if(l(U,y,S,_)===!0){let B=U.__offset,N=Array.isArray(U.value)?U.value:[U.value],O=0;for(let F=0;F<N.length;F++){let k=N[F],q=c(k);typeof k==
"number"||typeof k=="boolean"?(U.__data[0]=k,n.bufferSubData(n.UNIFORM_BUFFER,B+O,U.__data)):k.isMatrix3?(U.__data[0]=k.elements[0],U.__data[1]=k.elements[1],
U.__data[2]=k.elements[2],U.__data[3]=0,U.__data[4]=k.elements[3],U.__data[5]=k.elements[4],U.__data[6]=k.elements[5],U.__data[7]=0,U.__data[8]=k.elements[6],
U.__data[9]=k.elements[7],U.__data[10]=k.elements[8],U.__data[11]=0):(k.toArray(U.__data,O),O+=q.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(
n.UNIFORM_BUFFER,B,U.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)})(u),a[u.id]=g)},dispose:function(){for(let u in r)n.deleteBuffer(r[u]);s=[],r={},a=
{}}}}var uo=class{constructor(e={}){let{canvas:t=Lm(),context:i=null,depth:r=!0,stencil:a=!1,alpha:s=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,
powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:p=!1}=e,d;if(this.isWebGLRenderer=!0,i!==null){if(typeof WebGLRenderingContext<
"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else
d=s;let m=new Uint32Array(4),g=new Int32Array(4),f=null,v=null,x=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=
!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.
_outputColorSpace=Xt,this.toneMapping=0,this.toneMappingExposure=1;let y=this,b=!1,M=0,S=0,P=null,U=-1,B=null,N=new ut,O=new ut,F=null,k=new Me(0),q=0,
X=t.width,te=t.height,$=1,ge=null,xe=null,K=new ut(0,0,X,te),H=new ut(0,0,X,te),Q=!1,he=new na,le=!1,E=!1,w=new Ce,A=new Ce,L=new C,I=new ut,z={background:null,
fog:null,environment:null,overrideMaterial:null,isScene:!0},T=!1;function D(){return P===null?$:1}let G,ne,V,ie,ee,oe,be,se,me,we,Le,Ie,_e,de,We,Ue,pe,
Oe,Ze,Ft,ln,Ut,Jt,Ln,W=i;function Ea(R,j){return t.getContext(R,j)}try{let R={alpha:!0,depth:r,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,
powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontex\
tlost",Mu,!1),t.addEventListener("webglcontextrestored",bu,!1),t.addEventListener("webglcontextcreationerror",Su,!1),W===null){let j="webgl2";if(W=Ea(
j,R),W===null)throw Ea(j)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){
throw console.error("THREE.WebGLRenderer: "+R.message),R}function yu(){G=new ig(W),G.init(),Ut=new x0(W,G),ne=new Qm(W,G,e,Ut),V=new g0(W,G),ne.reverseDepthBuffer&&
p&&V.buffers.depth.setReversed(!0),ie=new sg(W),ee=new s0,oe=new v0(W,G,V,ee,ne,Ut,ie),be=new tg(y),se=new ng(y),me=new Ym(W),Jt=new Km(W,me),we=new rg(
W,me,ie,Jt),Le=new lg(W,we,me,ie),Ze=new og(W,ne,oe),Ue=new eg(ee),Ie=new a0(y,be,se,G,ne,Jt,Ue),_e=new M0(y,ee),de=new l0,We=new p0(G),Oe=new Jm(y,be,
se,V,Le,d,l),pe=new f0(y,Le,ne),Ln=new b0(W,ie,ne,V),Ft=new $m(W,G,ie),ln=new ag(W,G,ie),ie.programs=Ie.programs,y.capabilities=ne,y.extensions=G,y.properties=
ee,y.renderLists=de,y.shadowMap=pe,y.state=V,y.info=ie}yu();let Dt=new Zc(y,W);function Mu(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Con\
text Lost."),b=!0}function bu(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let R=ie.autoReset,j=pe.enabled,Z=pe.autoUpdate,ae=pe.needsUpdate,
Y=pe.type;yu(),ie.autoReset=R,pe.enabled=j,pe.autoUpdate=Z,pe.needsUpdate=ae,pe.type=Y}function Su(R){console.error("THREE.WebGLRenderer: A WebGL cont\
ext could not be created. Reason: ",R.statusMessage)}function Tu(R){let j=R.target;j.removeEventListener("dispose",Tu),(function(Z){(function(ae){let Y=ee.
get(ae).programs;Y!==void 0&&(Y.forEach((function(fe){Ie.releaseProgram(fe)})),ae.isShaderMaterial&&Ie.releaseShaderCache(ae))})(Z),ee.remove(Z)})(j)}
function wu(R,j,Z){R.transparent===!0&&R.side===2&&R.forceSinglePass===!1?(R.side=1,R.needsUpdate=!0,gs(R,j,Z),R.side=0,R.needsUpdate=!0,gs(R,j,Z),R.side=
2):gs(R,j,Z)}this.xr=Dt,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=
function(){let R=G.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=G.get("WEBGL_lose_context");R&&R.restoreContext()},
this.getPixelRatio=function(){return $},this.setPixelRatio=function(R){R!==void 0&&($=R,this.setSize(X,te,!1))},this.getSize=function(R){return R.set(
X,te)},this.setSize=function(R,j,Z=!0){Dt.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(X=R,te=j,
t.width=Math.floor(R*$),t.height=Math.floor(j*$),Z===!0&&(t.style.width=R+"px",t.style.height=j+"px"),this.setViewport(0,0,R,j))},this.getDrawingBufferSize=
function(R){return R.set(X*$,te*$).floor()},this.setDrawingBufferSize=function(R,j,Z){X=R,te=j,$=Z,t.width=Math.floor(R*Z),t.height=Math.floor(j*Z),this.
setViewport(0,0,R,j)},this.getCurrentViewport=function(R){return R.copy(N)},this.getViewport=function(R){return R.copy(K)},this.setViewport=function(R,j,Z,ae){
R.isVector4?K.set(R.x,R.y,R.z,R.w):K.set(R,j,Z,ae),V.viewport(N.copy(K).multiplyScalar($).round())},this.getScissor=function(R){return R.copy(H)},this.
setScissor=function(R,j,Z,ae){R.isVector4?H.set(R.x,R.y,R.z,R.w):H.set(R,j,Z,ae),V.scissor(O.copy(H).multiplyScalar($).round())},this.getScissorTest=function(){
return Q},this.setScissorTest=function(R){V.setScissorTest(Q=R)},this.setOpaqueSort=function(R){ge=R},this.setTransparentSort=function(R){xe=R},this.getClearColor=
function(R){return R.copy(Oe.getClearColor())},this.setClearColor=function(){Oe.setClearColor.apply(Oe,arguments)},this.getClearAlpha=function(){return Oe.
getClearAlpha()},this.setClearAlpha=function(){Oe.setClearAlpha.apply(Oe,arguments)},this.clear=function(R=!0,j=!0,Z=!0){let ae=0;if(R){let Y=!1;if(P!==
null){let fe=P.texture.format;Y=fe===Ih||fe===Ph||fe===Rh}if(Y){let fe=P.texture.type,Te=fe===ii||fe===ir||fe===Xa||fe===Kr||fe===Eh||fe===Ah,Pe=Oe.getClearColor(),
De=Oe.getClearAlpha(),Ve=Pe.r,Xe=Pe.g,Ne=Pe.b;Te?(m[0]=Ve,m[1]=Xe,m[2]=Ne,m[3]=De,W.clearBufferuiv(W.COLOR,0,m)):(g[0]=Ve,g[1]=Xe,g[2]=Ne,g[3]=De,W.clearBufferiv(
W.COLOR,0,g))}else ae|=W.COLOR_BUFFER_BIT}j&&(ae|=W.DEPTH_BUFFER_BIT),Z&&(ae|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W.clear(
ae)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},
this.dispose=function(){t.removeEventListener("webglcontextlost",Mu,!1),t.removeEventListener("webglcontextrestored",bu,!1),t.removeEventListener("web\
glcontextcreationerror",Su,!1),de.dispose(),We.dispose(),ee.dispose(),be.dispose(),se.dispose(),Le.dispose(),Jt.dispose(),Ln.dispose(),Ie.dispose(),Dt.
dispose(),Dt.removeEventListener("sessionstart",Eu),Dt.removeEventListener("sessionend",Au),Wi.stop()},this.renderBufferDirect=function(R,j,Z,ae,Y,fe){
j===null&&(j=z);let Te=Y.isMesh&&Y.matrixWorld.determinant()<0,Pe=(function($e,Kt,kt,qe,Fe){Kt.isScene!==!0&&(Kt=z),oe.resetTextureUnits();let zn=Kt.fog,
dl=qe.isMeshStandardMaterial?Kt.environment:null,Aa=P===null?y.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Oi,wr=(qe.isMeshStandardMaterial?
se:be).get(qe.envMap||dl),pl=qe.vertexColors===!0&&!!kt.attributes.color&&kt.attributes.color.itemSize===4,fl=!!kt.attributes.tangent&&(!!qe.normalMap||
qe.anisotropy>0),ml=!!kt.morphAttributes.position,wi=!!kt.morphAttributes.normal,Zf=!!kt.morphAttributes.color,zu=0;qe.toneMapped&&(P!==null&&P.isXRRenderTarget!==
!0||(zu=y.toneMapping));let Uu=kt.morphAttributes.position||kt.morphAttributes.normal||kt.morphAttributes.color,Jf=Uu!==void 0?Uu.length:0,Ke=ee.get(qe),
Kf=v.state.lights;if(le===!0&&(E===!0||$e!==B)){let En=$e===B&&qe.id===U;Ue.setState(qe,$e,En)}let Un=!1;qe.version===Ke.__version?Ke.needsLights&&Ke.
lightsStateVersion!==Kf.state.version||Ke.outputColorSpace!==Aa||Fe.isBatchedMesh&&Ke.batching===!1?Un=!0:Fe.isBatchedMesh||Ke.batching!==!0?Fe.isBatchedMesh&&
Ke.batchingColor===!0&&Fe.colorTexture===null||Fe.isBatchedMesh&&Ke.batchingColor===!1&&Fe.colorTexture!==null||Fe.isInstancedMesh&&Ke.instancing===!1?
Un=!0:Fe.isInstancedMesh||Ke.instancing!==!0?Fe.isSkinnedMesh&&Ke.skinning===!1?Un=!0:Fe.isSkinnedMesh||Ke.skinning!==!0?Fe.isInstancedMesh&&Ke.instancingColor===
!0&&Fe.instanceColor===null||Fe.isInstancedMesh&&Ke.instancingColor===!1&&Fe.instanceColor!==null||Fe.isInstancedMesh&&Ke.instancingMorph===!0&&Fe.morphTexture===
null||Fe.isInstancedMesh&&Ke.instancingMorph===!1&&Fe.morphTexture!==null||Ke.envMap!==wr||qe.fog===!0&&Ke.fog!==zn?Un=!0:Ke.numClippingPlanes===void 0||
Ke.numClippingPlanes===Ue.numPlanes&&Ke.numIntersection===Ue.numIntersection?(Ke.vertexAlphas!==pl||Ke.vertexTangents!==fl||Ke.morphTargets!==ml||Ke.morphNormals!==
wi||Ke.morphColors!==Zf||Ke.toneMapping!==zu||Ke.morphTargetsCount!==Jf)&&(Un=!0):Un=!0:Un=!0:Un=!0:Un=!0:(Un=!0,Ke.__version=qe.version);let Xi=Ke.currentProgram;
Un===!0&&(Xi=gs(qe,Kt,Fe));let Du=!1,Ca=!1,gl=!1,Tt=Xi.getUniforms(),Ei=Ke.uniforms;if(V.useProgram(Xi.program)&&(Du=!0,Ca=!0,gl=!0),qe.id!==U&&(U=qe.
id,Ca=!0),Du||B!==$e){V.buffers.depth.getReversed()?(w.copy($e.projectionMatrix),(function(ji){let mt=ji.elements;mt[2]=.5*mt[2]+.5*mt[3],mt[6]=.5*mt[6]+
.5*mt[7],mt[10]=.5*mt[10]+.5*mt[11],mt[14]=.5*mt[14]+.5*mt[15]})(w),(function(ji){let mt=ji.elements;mt[11]===-1?(mt[10]=-mt[10]-1,mt[14]=-mt[14]):(mt[10]=
-mt[10],mt[14]=1-mt[14])})(w),Tt.setValue(W,"projectionMatrix",w)):Tt.setValue(W,"projectionMatrix",$e.projectionMatrix),Tt.setValue(W,"viewMatrix",$e.
matrixWorldInverse);let En=Tt.map.cameraPosition;En!==void 0&&En.setValue(W,L.setFromMatrixPosition($e.matrixWorld)),ne.logarithmicDepthBuffer&&Tt.setValue(
W,"logDepthBufFC",2/(Math.log($e.far+1)/Math.LN2)),(qe.isMeshPhongMaterial||qe.isMeshToonMaterial||qe.isMeshLambertMaterial||qe.isMeshBasicMaterial||qe.
isMeshStandardMaterial||qe.isShaderMaterial)&&Tt.setValue(W,"isOrthographic",$e.isOrthographicCamera===!0),B!==$e&&(B=$e,Ca=!0,gl=!0)}if(Fe.isSkinnedMesh){
Tt.setOptional(W,Fe,"bindMatrix"),Tt.setOptional(W,Fe,"bindMatrixInverse");let En=Fe.skeleton;En&&(En.boneTexture===null&&En.computeBoneTexture(),Tt.setValue(
W,"boneTexture",En.boneTexture,oe))}Fe.isBatchedMesh&&(Tt.setOptional(W,Fe,"batchingTexture"),Tt.setValue(W,"batchingTexture",Fe._matricesTexture,oe),
Tt.setOptional(W,Fe,"batchingIdTexture"),Tt.setValue(W,"batchingIdTexture",Fe._indirectTexture,oe),Tt.setOptional(W,Fe,"batchingColorTexture"),Fe._colorsTexture!==
null&&Tt.setValue(W,"batchingColorTexture",Fe._colorsTexture,oe));let vl=kt.morphAttributes;vl.position===void 0&&vl.normal===void 0&&vl.color===void 0||
Ze.update(Fe,kt,Xi),(Ca||Ke.receiveShadow!==Fe.receiveShadow)&&(Ke.receiveShadow=Fe.receiveShadow,Tt.setValue(W,"receiveShadow",Fe.receiveShadow)),qe.
isMeshGouraudMaterial&&qe.envMap!==null&&(Ei.envMap.value=wr,Ei.flipEnvMap.value=wr.isCubeTexture&&wr.isRenderTargetTexture===!1?-1:1),qe.isMeshStandardMaterial&&
qe.envMap===null&&Kt.environment!==null&&(Ei.envMapIntensity.value=Kt.environmentIntensity),Ca&&(Tt.setValue(W,"toneMappingExposure",y.toneMappingExposure),
Ke.needsLights&&(Dn=gl,(Kn=Ei).ambientLightColor.needsUpdate=Dn,Kn.lightProbe.needsUpdate=Dn,Kn.directionalLights.needsUpdate=Dn,Kn.directionalLightShadows.
needsUpdate=Dn,Kn.pointLights.needsUpdate=Dn,Kn.pointLightShadows.needsUpdate=Dn,Kn.spotLights.needsUpdate=Dn,Kn.spotLightShadows.needsUpdate=Dn,Kn.rectAreaLights.
needsUpdate=Dn,Kn.hemisphereLights.needsUpdate=Dn),zn&&qe.fog===!0&&_e.refreshFogUniforms(Ei,zn),_e.refreshMaterialUniforms(Ei,qe,$,te,v.state.transmissionRenderTarget[$e.
id]),Yr.upload(W,Iu(Ke),Ei,oe));var Kn,Dn;if(qe.isShaderMaterial&&qe.uniformsNeedUpdate===!0&&(Yr.upload(W,Iu(Ke),Ei,oe),qe.uniformsNeedUpdate=!1),qe.
isSpriteMaterial&&Tt.setValue(W,"center",Fe.center),Tt.setValue(W,"modelViewMatrix",Fe.modelViewMatrix),Tt.setValue(W,"normalMatrix",Fe.normalMatrix),
Tt.setValue(W,"modelMatrix",Fe.matrixWorld),qe.isShaderMaterial||qe.isRawShaderMaterial){let En=qe.uniformsGroups;for(let ji=0,mt=En.length;ji<mt;ji++){
let Nu=En[ji];Ln.update(Nu,Xi),Ln.bind(Nu,Xi)}}return Xi})(R,j,Z,ae,Y);V.setMaterial(ae,Te);let De=Z.index,Ve=1;if(ae.wireframe===!0){if(De=we.getWireframeAttribute(
Z),De===void 0)return;Ve=2}let Xe=Z.drawRange,Ne=Z.attributes.position,Je=Xe.start*Ve,Mt=(Xe.start+Xe.count)*Ve;fe!==null&&(Je=Math.max(Je,fe.start*Ve),
Mt=Math.min(Mt,(fe.start+fe.count)*Ve)),De!==null?(Je=Math.max(Je,0),Mt=Math.min(Mt,De.count)):Ne!=null&&(Je=Math.max(Je,0),Mt=Math.min(Mt,Ne.count));
let ht=Mt-Je;if(ht<0||ht===1/0)return;let It;Jt.setup(Y,ae,Pe,Z,De);let pt=Ft;if(De!==null&&(It=me.get(De),pt=ln,pt.setIndex(It)),Y.isMesh)ae.wireframe===
!0?(V.setLineWidth(ae.wireframeLinewidth*D()),pt.setMode(W.LINES)):pt.setMode(W.TRIANGLES);else if(Y.isLine){let $e=ae.linewidth;$e===void 0&&($e=1),V.
setLineWidth($e*D()),Y.isLineSegments?pt.setMode(W.LINES):Y.isLineLoop?pt.setMode(W.LINE_LOOP):pt.setMode(W.LINE_STRIP)}else Y.isPoints?pt.setMode(W.POINTS):
Y.isSprite&&pt.setMode(W.TRIANGLES);if(Y.isBatchedMesh)if(Y._multiDrawInstances!==null)pt.renderMultiDrawInstances(Y._multiDrawStarts,Y._multiDrawCounts,
Y._multiDrawCount,Y._multiDrawInstances);else if(G.get("WEBGL_multi_draw"))pt.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{
let $e=Y._multiDrawStarts,Kt=Y._multiDrawCounts,kt=Y._multiDrawCount,qe=De?me.get(De).bytesPerElement:1,Fe=ee.get(ae).currentProgram.getUniforms();for(let zn=0;zn<
kt;zn++)Fe.setValue(W,"_gl_DrawID",zn),pt.render($e[zn]/qe,Kt[zn])}else if(Y.isInstancedMesh)pt.renderInstances(Je,ht,Y.count);else if(Z.isInstancedBufferGeometry){
let $e=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Kt=Math.min(Z.instanceCount,$e);pt.renderInstances(Je,ht,Kt)}else pt.render(Je,ht)},this.compile=
function(R,j,Z=null){Z===null&&(Z=R),v=We.get(Z),v.init(j),_.push(v),Z.traverseVisible((function(Y){Y.isLight&&Y.layers.test(j.layers)&&(v.pushLight(Y),
Y.castShadow&&v.pushShadow(Y))})),R!==Z&&R.traverseVisible((function(Y){Y.isLight&&Y.layers.test(j.layers)&&(v.pushLight(Y),Y.castShadow&&v.pushShadow(
Y))})),v.setupLights();let ae=new Set;return R.traverse((function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let fe=Y.material;if(fe)if(Array.
isArray(fe))for(let Te=0;Te<fe.length;Te++){let Pe=fe[Te];wu(Pe,Z,Y),ae.add(Pe)}else wu(fe,Z,Y),ae.add(fe)})),_.pop(),v=null,ae},this.compileAsync=function(R,j,Z=null){
let ae=this.compile(R,j,Z);return new Promise((Y=>{function fe(){ae.forEach((function(Te){ee.get(Te).currentProgram.isReady()&&ae.delete(Te)})),ae.size!==
0?setTimeout(fe,10):Y(R)}G.get("KHR_parallel_shader_compile")!==null?fe():setTimeout(fe,10)}))};let hl=null;function Eu(){Wi.stop()}function Au(){Wi.start()}
let Wi=new op;function ul(R,j,Z,ae){if(R.visible===!1)return;if(R.layers.test(j.layers)){if(R.isGroup)Z=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&
R.update(j);else if(R.isLight)v.pushLight(R),R.castShadow&&v.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||he.intersectsSprite(R)){ae&&I.setFromMatrixPosition(
R.matrixWorld).applyMatrix4(A);let fe=Le.update(R),Te=R.material;Te.visible&&f.push(R,fe,Te,Z,I.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.
frustumCulled||he.intersectsObject(R))){let fe=Le.update(R),Te=R.material;if(ae&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),
I.copy(R.boundingSphere.center)):(fe.boundingSphere===null&&fe.computeBoundingSphere(),I.copy(fe.boundingSphere.center)),I.applyMatrix4(R.matrixWorld).
applyMatrix4(A)),Array.isArray(Te)){let Pe=fe.groups;for(let De=0,Ve=Pe.length;De<Ve;De++){let Xe=Pe[De],Ne=Te[Xe.materialIndex];Ne&&Ne.visible&&f.push(
R,fe,Ne,Z,I.z,Xe)}}else Te.visible&&f.push(R,fe,Te,Z,I.z,null)}}let Y=R.children;for(let fe=0,Te=Y.length;fe<Te;fe++)ul(Y[fe],j,Z,ae)}function Cu(R,j,Z,ae){
let Y=R.opaque,fe=R.transmissive,Te=R.transparent;v.setupLightsView(Z),le===!0&&Ue.setGlobalState(y.clippingPlanes,Z),ae&&V.viewport(N.copy(ae)),Y.length>
0&&ms(Y,j,Z),fe.length>0&&ms(fe,j,Z),Te.length>0&&ms(Te,j,Z),V.buffers.depth.setTest(!0),V.buffers.depth.setMask(!0),V.buffers.color.setMask(!0),V.setPolygonOffset(
!1)}function Ru(R,j,Z,ae){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;v.state.transmissionRenderTarget[ae.id]===void 0&&(v.state.transmissionRenderTarget[ae.
id]=new yn(1,1,{generateMipmaps:!0,type:G.has("EXT_color_buffer_half_float")||G.has("EXT_color_buffer_float")?Ni:ii,minFilter:Xr,samples:4,stencilBuffer:a,
resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:et.workingColorSpace}));let Y=v.state.transmissionRenderTarget[ae.id],fe=ae.viewport||N;Y.setSize(
fe.z,fe.w);let Te=y.getRenderTarget();y.setRenderTarget(Y),y.getClearColor(k),q=y.getClearAlpha(),q<1&&y.setClearColor(16777215,.5),y.clear(),T&&Oe.render(
Z);let Pe=y.toneMapping;y.toneMapping=0;let De=ae.viewport;if(ae.viewport!==void 0&&(ae.viewport=void 0),v.setupLightsView(ae),le===!0&&Ue.setGlobalState(
y.clippingPlanes,ae),ms(R,Z,ae),oe.updateMultisampleRenderTarget(Y),oe.updateRenderTargetMipmap(Y),G.has("WEBGL_multisampled_render_to_texture")===!1){
let Ve=!1;for(let Xe=0,Ne=j.length;Xe<Ne;Xe++){let Je=j[Xe],Mt=Je.object,ht=Je.geometry,It=Je.material,pt=Je.group;if(It.side===2&&Mt.layers.test(ae.layers)){
let $e=It.side;It.side=1,It.needsUpdate=!0,Pu(Mt,Z,ae,ht,It,pt),It.side=$e,It.needsUpdate=!0,Ve=!0}}Ve===!0&&(oe.updateMultisampleRenderTarget(Y),oe.updateRenderTargetMipmap(
Y))}y.setRenderTarget(Te),y.setClearColor(k,q),De!==void 0&&(ae.viewport=De),y.toneMapping=Pe}function ms(R,j,Z){let ae=j.isScene===!0?j.overrideMaterial:
null;for(let Y=0,fe=R.length;Y<fe;Y++){let Te=R[Y],Pe=Te.object,De=Te.geometry,Ve=ae===null?Te.material:ae,Xe=Te.group;Pe.layers.test(Z.layers)&&Pu(Pe,
j,Z,De,Ve,Xe)}}function Pu(R,j,Z,ae,Y,fe){R.onBeforeRender(y,j,Z,ae,Y,fe),R.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,R.matrixWorld),R.normalMatrix.
getNormalMatrix(R.modelViewMatrix),Y.onBeforeRender(y,j,Z,ae,R,fe),Y.transparent===!0&&Y.side===2&&Y.forceSinglePass===!1?(Y.side=1,Y.needsUpdate=!0,y.
renderBufferDirect(Z,j,ae,Y,R,fe),Y.side=0,Y.needsUpdate=!0,y.renderBufferDirect(Z,j,ae,Y,R,fe),Y.side=2):y.renderBufferDirect(Z,j,ae,Y,R,fe),R.onAfterRender(
y,j,Z,ae,Y,fe)}function gs(R,j,Z){j.isScene!==!0&&(j=z);let ae=ee.get(R),Y=v.state.lights,fe=v.state.shadowsArray,Te=Y.state.version,Pe=Ie.getParameters(
R,Y.state,fe,j,Z),De=Ie.getProgramCacheKey(Pe),Ve=ae.programs;ae.environment=R.isMeshStandardMaterial?j.environment:null,ae.fog=j.fog,ae.envMap=(R.isMeshStandardMaterial?
se:be).get(R.envMap||ae.environment),ae.envMapRotation=ae.environment!==null&&R.envMap===null?j.environmentRotation:R.envMapRotation,Ve===void 0&&(R.addEventListener(
"dispose",Tu),Ve=new Map,ae.programs=Ve);let Xe=Ve.get(De);if(Xe!==void 0){if(ae.currentProgram===Xe&&ae.lightsStateVersion===Te)return Lu(R,Pe),Xe}else
Pe.uniforms=Ie.getUniforms(R),R.onBeforeCompile(Pe,y),Xe=Ie.acquireProgram(Pe,De),Ve.set(De,Xe),ae.uniforms=Pe.uniforms;let Ne=ae.uniforms;return(R.isShaderMaterial||
R.isRawShaderMaterial)&&R.clipping!==!0||(Ne.clippingPlanes=Ue.uniform),Lu(R,Pe),ae.needsLights=(function(Je){return Je.isMeshLambertMaterial||Je.isMeshToonMaterial||
Je.isMeshPhongMaterial||Je.isMeshStandardMaterial||Je.isShadowMaterial||Je.isShaderMaterial&&Je.lights===!0})(R),ae.lightsStateVersion=Te,ae.needsLights&&
(Ne.ambientLightColor.value=Y.state.ambient,Ne.lightProbe.value=Y.state.probe,Ne.directionalLights.value=Y.state.directional,Ne.directionalLightShadows.
value=Y.state.directionalShadow,Ne.spotLights.value=Y.state.spot,Ne.spotLightShadows.value=Y.state.spotShadow,Ne.rectAreaLights.value=Y.state.rectArea,
Ne.ltc_1.value=Y.state.rectAreaLTC1,Ne.ltc_2.value=Y.state.rectAreaLTC2,Ne.pointLights.value=Y.state.point,Ne.pointLightShadows.value=Y.state.pointShadow,
Ne.hemisphereLights.value=Y.state.hemi,Ne.directionalShadowMap.value=Y.state.directionalShadowMap,Ne.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,
Ne.spotShadowMap.value=Y.state.spotShadowMap,Ne.spotLightMatrix.value=Y.state.spotLightMatrix,Ne.spotLightMap.value=Y.state.spotLightMap,Ne.pointShadowMap.
value=Y.state.pointShadowMap,Ne.pointShadowMatrix.value=Y.state.pointShadowMatrix),ae.currentProgram=Xe,ae.uniformsList=null,Xe}function Iu(R){if(R.uniformsList===
null){let j=R.currentProgram.getUniforms();R.uniformsList=Yr.seqWithValue(j.seq,R.uniforms)}return R.uniformsList}function Lu(R,j){let Z=ee.get(R);Z.outputColorSpace=
j.outputColorSpace,Z.batching=j.batching,Z.batchingColor=j.batchingColor,Z.instancing=j.instancing,Z.instancingColor=j.instancingColor,Z.instancingMorph=
j.instancingMorph,Z.skinning=j.skinning,Z.morphTargets=j.morphTargets,Z.morphNormals=j.morphNormals,Z.morphColors=j.morphColors,Z.morphTargetsCount=j.
morphTargetsCount,Z.numClippingPlanes=j.numClippingPlanes,Z.numIntersection=j.numClipIntersection,Z.vertexAlphas=j.vertexAlphas,Z.vertexTangents=j.vertexTangents,
Z.toneMapping=j.toneMapping}Wi.setAnimationLoop((function(R){hl&&hl(R)})),typeof self<"u"&&Wi.setContext(self),this.setAnimationLoop=function(R){hl=R,
Dt.setAnimationLoop(R),R===null?Wi.stop():Wi.start()},Dt.addEventListener("sessionstart",Eu),Dt.addEventListener("sessionend",Au),this.render=function(R,j){
if(j!==void 0&&j.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(b===!0)return;if(R.
matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),Dt.enabled===!0&&Dt.isPresenting===
!0&&(Dt.cameraAutoUpdate===!0&&Dt.updateCamera(j),j=Dt.getCamera()),R.isScene===!0&&R.onBeforeRender(y,R,j,P),v=We.get(R,_.length),v.init(j),_.push(v),
A.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),he.setFromProjectionMatrix(A),E=this.localClippingEnabled,le=Ue.init(this.clippingPlanes,E),
f=de.get(R,x.length),f.init(),x.push(f),Dt.enabled===!0&&Dt.isPresenting===!0){let fe=y.xr.getDepthSensingMesh();fe!==null&&ul(fe,j,-1/0,y.sortObjects)}
ul(R,j,0,y.sortObjects),f.finish(),y.sortObjects===!0&&f.sort(ge,xe),T=Dt.enabled===!1||Dt.isPresenting===!1||Dt.hasDepthSensing()===!1,T&&Oe.addToRenderList(
f,R),this.info.render.frame++,le===!0&&Ue.beginShadows();let Z=v.state.shadowsArray;pe.render(Z,R,j),le===!0&&Ue.endShadows(),this.info.autoReset===!0&&
this.info.reset();let ae=f.opaque,Y=f.transmissive;if(v.setupLights(),j.isArrayCamera){let fe=j.cameras;if(Y.length>0)for(let Te=0,Pe=fe.length;Te<Pe;Te++)
Ru(ae,Y,R,fe[Te]);T&&Oe.render(R);for(let Te=0,Pe=fe.length;Te<Pe;Te++){let De=fe[Te];Cu(f,R,De,De.viewport)}}else Y.length>0&&Ru(ae,Y,R,j),T&&Oe.render(
R),Cu(f,R,j);P!==null&&(oe.updateMultisampleRenderTarget(P),oe.updateRenderTargetMipmap(P)),R.isScene===!0&&R.onAfterRender(y,R,j),Jt.resetDefaultState(),
U=-1,B=null,_.pop(),_.length>0?(v=_[_.length-1],le===!0&&Ue.setGlobalState(y.clippingPlanes,v.state.camera)):v=null,x.pop(),f=x.length>0?x[x.length-1]:
null},this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=
function(R,j,Z){ee.get(R.texture).__webglTexture=j,ee.get(R.depthTexture).__webglTexture=Z;let ae=ee.get(R);ae.__hasExternalTextures=!0,ae.__autoAllocateDepthBuffer=
Z===void 0,ae.__autoAllocateDepthBuffer||G.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture ext\
ension was disabled because an external texture was provided"),ae.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,j){let Z=ee.get(
R);Z.__webglFramebuffer=j,Z.__useDefaultFramebuffer=j===void 0},this.setRenderTarget=function(R,j=0,Z=0){P=R,M=j,S=Z;let ae=!0,Y=null,fe=!1,Te=!1;if(R){
let Pe=ee.get(R);if(Pe.__useDefaultFramebuffer!==void 0)V.bindFramebuffer(W.FRAMEBUFFER,null),ae=!1;else if(Pe.__webglFramebuffer===void 0)oe.setupRenderTarget(
R);else if(Pe.__hasExternalTextures)oe.rebindTextures(R,ee.get(R.texture).__webglTexture,ee.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){
let Xe=R.depthTexture;if(Pe.__boundDepthTexture!==Xe){if(Xe!==null&&ee.has(Xe)&&(R.width!==Xe.image.width||R.height!==Xe.image.height))throw new Error(
"WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");oe.setupDepthRenderbuffer(R)}}let De=R.texture;(De.isData3DTexture||
De.isDataArrayTexture||De.isCompressedArrayTexture)&&(Te=!0);let Ve=ee.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Y=Array.isArray(Ve[j])?Ve[j][Z]:
Ve[j],fe=!0):Y=R.samples>0&&oe.useMultisampledRTT(R)===!1?ee.get(R).__webglMultisampledFramebuffer:Array.isArray(Ve)?Ve[Z]:Ve,N.copy(R.viewport),O.copy(
R.scissor),F=R.scissorTest}else N.copy(K).multiplyScalar($).floor(),O.copy(H).multiplyScalar($).floor(),F=Q;if(V.bindFramebuffer(W.FRAMEBUFFER,Y)&&ae&&
V.drawBuffers(R,Y),V.viewport(N),V.scissor(O),V.setScissorTest(F),fe){let Pe=ee.get(R.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,
W.TEXTURE_CUBE_MAP_POSITIVE_X+j,Pe.__webglTexture,Z)}else if(Te){let Pe=ee.get(R.texture),De=j||0;W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,
Pe.__webglTexture,Z||0,De)}U=-1},this.readRenderTargetPixels=function(R,j,Z,ae,Y,fe,Te){if(!R||!R.isWebGLRenderTarget)return void console.error("THREE\
.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pe=ee.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&
Te!==void 0&&(Pe=Pe[Te]),Pe){V.bindFramebuffer(W.FRAMEBUFFER,Pe);try{let De=R.texture,Ve=De.format,Xe=De.type;if(!ne.textureFormatReadable(Ve))return void console.
error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(!ne.textureTypeReadable(Xe))return void console.
error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");j>=0&&j<=R.width-ae&&Z>=0&&
Z<=R.height-Y&&W.readPixels(j,Z,ae,Y,Ut.convert(Ve),Ut.convert(Xe),fe)}finally{let De=P!==null?ee.get(P).__webglFramebuffer:null;V.bindFramebuffer(W.FRAMEBUFFER,
De)}}},this.readRenderTargetPixelsAsync=async function(R,j,Z,ae,Y,fe,Te){if(!R||!R.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRender\
TargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pe=ee.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Te!==void 0&&(Pe=Pe[Te]),
Pe){let De=R.texture,Ve=De.format,Xe=De.type;if(!ne.textureFormatReadable(Ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: render\
Target is not in RGBA or implementation defined format.");if(!ne.textureTypeReadable(Xe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAs\
ync: renderTarget is not in UnsignedByteType or implementation defined type.");if(j>=0&&j<=R.width-ae&&Z>=0&&Z<=R.height-Y){V.bindFramebuffer(W.FRAMEBUFFER,
Pe);let Ne=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,Ne),W.bufferData(W.PIXEL_PACK_BUFFER,fe.byteLength,W.STREAM_READ),W.readPixels(j,Z,ae,Y,Ut.
convert(Ve),Ut.convert(Xe),0);let Je=P!==null?ee.get(P).__webglFramebuffer:null;V.bindFramebuffer(W.FRAMEBUFFER,Je);let Mt=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,
0);return W.flush(),await(function(ht,It,pt){return new Promise((function($e,Kt){setTimeout((function kt(){switch(ht.clientWaitSync(It,ht.SYNC_FLUSH_COMMANDS_BIT,
0)){case ht.WAIT_FAILED:Kt();break;case ht.TIMEOUT_EXPIRED:setTimeout(kt,pt);break;default:$e()}}),pt)}))})(W,Mt,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,Ne),
W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,fe),W.deleteBuffer(Ne),W.deleteSync(Mt),fe}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: \
requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,j=null,Z=0){R.isTexture!==!0&&(ka("WebGLRenderer: copyFramebuffer\
ToTexture function signature has changed."),j=arguments[0]||null,R=arguments[1]);let ae=Math.pow(2,-Z),Y=Math.floor(R.image.width*ae),fe=Math.floor(R.
image.height*ae),Te=j!==null?j.x:0,Pe=j!==null?j.y:0;oe.setTexture2D(R,0),W.copyTexSubImage2D(W.TEXTURE_2D,Z,0,0,Te,Pe,Y,fe),V.unbindTexture()},this.copyTextureToTexture=
function(R,j,Z=null,ae=null,Y=0){let fe,Te,Pe,De,Ve,Xe,Ne,Je,Mt;R.isTexture!==!0&&(ka("WebGLRenderer: copyTextureToTexture function signature has chan\
ged."),ae=arguments[0]||null,R=arguments[1],j=arguments[2],Y=arguments[3]||0,Z=null);let ht=R.isCompressedTexture?R.mipmaps[Y]:R.image;Z!==null?(fe=Z.
max.x-Z.min.x,Te=Z.max.y-Z.min.y,Pe=Z.isBox3?Z.max.z-Z.min.z:1,De=Z.min.x,Ve=Z.min.y,Xe=Z.isBox3?Z.min.z:0):(fe=ht.width,Te=ht.height,Pe=ht.depth||1,De=
0,Ve=0,Xe=0),ae!==null?(Ne=ae.x,Je=ae.y,Mt=ae.z):(Ne=0,Je=0,Mt=0);let It=Ut.convert(j.format),pt=Ut.convert(j.type),$e;j.isData3DTexture?(oe.setTexture3D(
j,0),$e=W.TEXTURE_3D):j.isDataArrayTexture||j.isCompressedArrayTexture?(oe.setTexture2DArray(j,0),$e=W.TEXTURE_2D_ARRAY):(oe.setTexture2D(j,0),$e=W.TEXTURE_2D),
W.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,j.flipY),W.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),W.pixelStorei(W.UNPACK_ALIGNMENT,j.unpackAlignment);
let Kt=W.getParameter(W.UNPACK_ROW_LENGTH),kt=W.getParameter(W.UNPACK_IMAGE_HEIGHT),qe=W.getParameter(W.UNPACK_SKIP_PIXELS),Fe=W.getParameter(W.UNPACK_SKIP_ROWS),
zn=W.getParameter(W.UNPACK_SKIP_IMAGES);W.pixelStorei(W.UNPACK_ROW_LENGTH,ht.width),W.pixelStorei(W.UNPACK_IMAGE_HEIGHT,ht.height),W.pixelStorei(W.UNPACK_SKIP_PIXELS,
De),W.pixelStorei(W.UNPACK_SKIP_ROWS,Ve),W.pixelStorei(W.UNPACK_SKIP_IMAGES,Xe);let dl=R.isDataArrayTexture||R.isData3DTexture,Aa=j.isDataArrayTexture||
j.isData3DTexture;if(R.isRenderTargetTexture||R.isDepthTexture){let wr=ee.get(R),pl=ee.get(j),fl=ee.get(wr.__renderTarget),ml=ee.get(pl.__renderTarget);
V.bindFramebuffer(W.READ_FRAMEBUFFER,fl.__webglFramebuffer),V.bindFramebuffer(W.DRAW_FRAMEBUFFER,ml.__webglFramebuffer);for(let wi=0;wi<Pe;wi++)dl&&W.
framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,ee.get(R).__webglTexture,Y,Xe+wi),R.isDepthTexture?(Aa&&W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,
W.COLOR_ATTACHMENT0,ee.get(j).__webglTexture,Y,Mt+wi),W.blitFramebuffer(De,Ve,fe,Te,Ne,Je,fe,Te,W.DEPTH_BUFFER_BIT,W.NEAREST)):Aa?W.copyTexSubImage3D(
$e,Y,Ne,Je,Mt+wi,De,Ve,fe,Te):W.copyTexSubImage2D($e,Y,Ne,Je,Mt+wi,De,Ve,fe,Te);V.bindFramebuffer(W.READ_FRAMEBUFFER,null),V.bindFramebuffer(W.DRAW_FRAMEBUFFER,
null)}else Aa?R.isDataTexture||R.isData3DTexture?W.texSubImage3D($e,Y,Ne,Je,Mt,fe,Te,Pe,It,pt,ht.data):j.isCompressedArrayTexture?W.compressedTexSubImage3D(
$e,Y,Ne,Je,Mt,fe,Te,Pe,It,ht.data):W.texSubImage3D($e,Y,Ne,Je,Mt,fe,Te,Pe,It,pt,ht):R.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,Y,Ne,Je,fe,Te,It,pt,ht.
data):R.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,Y,Ne,Je,ht.width,ht.height,It,ht.data):W.texSubImage2D(W.TEXTURE_2D,Y,Ne,Je,fe,Te,It,
pt,ht);W.pixelStorei(W.UNPACK_ROW_LENGTH,Kt),W.pixelStorei(W.UNPACK_IMAGE_HEIGHT,kt),W.pixelStorei(W.UNPACK_SKIP_PIXELS,qe),W.pixelStorei(W.UNPACK_SKIP_ROWS,
Fe),W.pixelStorei(W.UNPACK_SKIP_IMAGES,zn),Y===0&&j.generateMipmaps&&W.generateMipmap($e),V.unbindTexture()},this.copyTextureToTexture3D=function(R,j,Z=null,ae=null,Y=0){
return R.isTexture!==!0&&(ka("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Z=arguments[0]||null,ae=arguments[1]||null,R=arguments[2],
j=arguments[3],Y=arguments[4]||0),ka('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(
R,j,Z,ae,Y)},this.initRenderTarget=function(R){ee.get(R).__webglFramebuffer===void 0&&oe.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?
oe.setTextureCube(R,0):R.isData3DTexture?oe.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?oe.setTexture2DArray(R,0):oe.setTexture2D(
R,0),V.unbindTexture()},this.resetState=function(){M=0,S=0,P=null,V.reset(),Jt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(
new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){
this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=et._getDrawingBufferColorSpace(e),t.unpackColorSpace=et._getUnpackColorSpace()}};var po=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Me(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,
this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ya=class extends Bt{constructor(){super(),
this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.
backgroundRotation=new bt,this.environmentIntensity=1,this.environmentRotation=new bt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.
dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.
environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.
backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.
copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){
let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),
this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.
environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},
Jc=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Lc,this.updateRanges=[],
this.version=0,this.uuid=mi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.
updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=
e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,a=this.stride;r<a;r++)this.array[e+r]=t.array[i+
r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.
array.buffer._uuid=mi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.
array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.
onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=mi()),
e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.
uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},$t=new C,fo=class n{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=
!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){
this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix4(e),this.setXYZ(t,$t.x,$t.
y,$t.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)$t.fromBufferAttribute(this,t),$t.applyNormalMatrix(e),this.setXYZ(t,$t.x,$t.
y,$t.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)$t.fromBufferAttribute(this,t),$t.transformDirection(e),this.setXYZ(t,$t.x,
$t.y,$t.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=Qn(i,this.array)),i}setComponent(e,t,i){
return this.normalized&&(i=at(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=at(t,this.array)),
this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=at(t,this.array)),this.data.array[e*this.data.stride+this.
offset+1]=t,this}setZ(e,t){return this.normalized&&(t=at(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.
normalized&&(t=at(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];
return this.normalized&&(t=Qn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Qn(t,this.array)),
t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Qn(t,this.array)),t}getW(e){let t=this.data.array[e*this.
data.stride+this.offset+3];return this.normalized&&(t=Qn(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=at(
t,this.array),i=at(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&
(t=at(t,this.array),i=at(i,this.array),r=at(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,a){
return e=e*this.data.stride+this.offset,this.normalized&&(t=at(t,this.array),i=at(i,this.array),r=at(r,this.array),a=at(a,this.array)),this.data.array[e+
0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=a,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.c\
lone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.
offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[r+a])}return new ft(new this.array.constructor(t),this.itemSize,this.normalized)}return e.
interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.
clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.Interleave\
dBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*
this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[r+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,
array:t,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.
interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,
normalized:this.normalized}}},rr=class extends Di{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=
new Me(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.
copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,
this}},Fr,Da=new C,kr=new C,Gr=new C,Vr=new re,Na=new re,dp=new Ce,Bs=new C,Oa=new C,Fs=new C,Id=new re,ql=new re,Ld=new re,aa=class extends Bt{constructor(e=new rr){
if(super(),this.isSprite=!0,this.type="Sprite",Fr===void 0){Fr=new ke;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Jc(
t,5);Fr.setIndex([0,1,2,0,2,3]),Fr.setAttribute("position",new fo(i,3,0,!1)),Fr.setAttribute("uv",new fo(i,2,3,!1))}this.geometry=Fr,this.material=e,this.
center=new re(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites\
.'),kr.setFromMatrixScale(this.matrixWorld),dp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),
Gr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&kr.multiplyScalar(-Gr.z);let i=this.material.
rotation,r,a;i!==0&&(a=Math.cos(i),r=Math.sin(i));let s=this.center;ks(Bs.set(-.5,-.5,0),Gr,s,kr,r,a),ks(Oa.set(.5,-.5,0),Gr,s,kr,r,a),ks(Fs.set(.5,.5,
0),Gr,s,kr,r,a),Id.set(0,0),ql.set(1,0),Ld.set(1,1);let o=e.ray.intersectTriangle(Bs,Oa,Fs,!1,Da);if(o===null&&(ks(Oa.set(-.5,.5,0),Gr,s,kr,r,a),ql.set(
0,1),o=e.ray.intersectTriangle(Bs,Fs,Oa,!1,Da),o===null))return;let l=e.ray.origin.distanceTo(Da);l<e.near||l>e.far||t.push({distance:l,point:Da.clone(),
uv:fi.getInterpolation(Da,Bs,Oa,Fs,Id,ql,Ld,new re),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),
this.material=e.material,this}};function ks(n,e,t,i,r,a){Vr.subVectors(n,t).addScalar(.5).multiply(i),r!==void 0?(Na.x=a*Vr.x-r*Vr.y,Na.y=r*Vr.x+a*Vr.
y):Na.copy(Vr),n.copy(e),n.x+=Na.x,n.y+=Na.y,n.applyMatrix4(dp)}var A1=new C,C1=new C;var R1=new C,P1=new ut,I1=new ut,L1=new C,z1=new Ce,U1=new C,D1=new Vn,N1=new Ce,O1=new ea;var Kc=class extends cn{constructor(e=null,t=1,i=1,r,a,s,o,l,c=1003,h=1003,u,p){super(null,s,o,l,c,h,r,a,u,p),this.isDataTexture=!0,this.image={data:e,
width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},B1=new Ce,F1=new Ce;var mo=class extends ft{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.
meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,
e}},Hr=new Ce,zd=new Ce,Gs=[],Ud=new Gn,S0=new Ce,Ba=new Ae,Fa=new Vn,Cn=class extends Ae{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=
new mo(new Float32Array(16*i),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<
i;r++)this.setMatrixAt(r,S0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Gn),e.boundingBox===
null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Hr),Ud.copy(e.boundingBox).applyMatrix4(Hr),this.boundingBox.
union(Ud)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Vn),e.boundingSphere===null&&e.
computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Hr),Fa.copy(e.boundingSphere).applyMatrix4(Hr),this.boundingSphere.
union(Fa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),
e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),
e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){
t.fromArray(this.instanceMatrix.array,16*e)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,a=e*(i.length+1)+1;for(let s=0;s<
i.length;s++)i[s]=r[a+s]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(Ba.geometry=this.geometry,Ba.material=this.material,Ba.material!==void 0&&
(this.boundingSphere===null&&this.computeBoundingSphere(),Fa.copy(this.boundingSphere),Fa.applyMatrix4(i),e.ray.intersectsSphere(Fa)!==!1))for(let a=0;a<
r;a++){this.getMatrixAt(a,Hr),zd.multiplyMatrices(i,Hr),Ba.matrixWorld=zd,Ba.raycast(e,Gs);for(let s=0,o=Gs.length;s<o;s++){let l=Gs[s];l.instanceId=a,
l.object=this,t.push(l)}Gs.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new mo(new Float32Array(3*this.instanceMatrix.count).
fill(1),3)),t.toArray(this.instanceColor.array,3*e)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,16*e)}setMorphAt(e,t){let i=t.morphTargetInfluences,
r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Kc(new Float32Array(r*this.count),r,this.count,Ch,ei));let a=this.morphTexture.source.data.
data,s=0;for(let c=0;c<i.length;c++)s+=i[c];let o=this.geometry.morphTargetsRelative?1:1-s,l=r*e;a[l]=o,a.set(i,l+1)}updateMorphTargets(){}dispose(){return this.
dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var $c=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,i,r){let a=this.pool,s=this.list;this.index>=a.length&&a.push({start:-1,count:-1,
z:-1,index:-1});let o=a[this.index];s.push(o),this.index++,o.start=e,o.count=t,o.z=i,o.index=r}reset(){this.list.length=0,this.index=0}},k1=new Ce,G1=new Me(
1,1,1),V1=new na,H1=new Gn,W1=new Vn,X1=new C,j1=new C,q1=new C,Y1=new $c,Z1=new Ae;var J1=new C,K1=new C,$1=new Ce,Q1=new ea,ex=new Vn,tx=new C,nx=new C;var ix=new C,rx=new C;var ax=new Ce,sx=new ea,ox=new Vn,lx=new C;var go=class extends cn{constructor(e,t,i,r,a,s,o,l,c){super(e,t,i,r,a,s,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Rn=class{constructor(){this.
type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(
e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=
e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&
this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),a=0;t.push(0);for(let s=1;s<=
e;s++)i=this.getPoint(s/e),a+=i.distanceTo(r),t.push(a),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){
let i=this.getLengths(),r=0,a=i.length,s;s=t||e*i[a-1];let o,l=0,c=a-1;for(;l<=c;)if(r=Math.floor(l+(c-l)/2),o=i[r]-s,o<0)l=r+1;else{if(!(o>0)){c=r;break}
c=r-1}if(r=c,i[r]===s)return r/(a-1);let h=i[r];return(r+(s-h)/(i[r+1]-h))/(a-1)}getTangent(e,t){let r=e-1e-4,a=e+1e-4;r<0&&(r=0),a>1&&(a=1);let s=this.
getPoint(r),o=this.getPoint(a),l=t||(s.isVector2?new re:new C);return l.copy(o).sub(s).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.
getTangent(i,t)}computeFrenetFrames(e,t){let i=new C,r=[],a=[],s=[],o=new C,l=new Ce;for(let d=0;d<=e;d++){let m=d/e;r[d]=this.getTangentAt(m,new C)}a[0]=
new C,s[0]=new C;let c=Number.MAX_VALUE,h=Math.abs(r[0].x),u=Math.abs(r[0].y),p=Math.abs(r[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),p<=
c&&i.set(0,0,1),o.crossVectors(r[0],i).normalize(),a[0].crossVectors(r[0],o),s[0].crossVectors(r[0],a[0]);for(let d=1;d<=e;d++){if(a[d]=a[d-1].clone(),
s[d]=s[d-1].clone(),o.crossVectors(r[d-1],r[d]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(Ot(r[d-1].dot(r[d]),-1,1));a[d].applyMatrix4(
l.makeRotationAxis(o,m))}s[d].crossVectors(r[d],a[d])}if(t===!0){let d=Math.acos(Ot(a[0].dot(a[e]),-1,1));d/=e,r[0].dot(o.crossVectors(a[0],a[e]))>0&&
(d=-d);for(let m=1;m<=e;m++)a[m].applyMatrix4(l.makeRotationAxis(r[m],d*m)),s[m].crossVectors(r[m],a[m])}return{tangents:r,normals:a,binormals:s}}clone(){
return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"\
Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.
arcLengthDivisions,this}},Za=class extends Rn{constructor(e=0,t=0,i=1,r=1,a=0,s=2*Math.PI,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseC\
urve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=a,this.aEndAngle=s,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new re){let i=t,
r=2*Math.PI,a=this.aEndAngle-this.aStartAngle,s=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=r;for(;a>r;)a-=r;a<Number.EPSILON&&(a=s?0:r),this.aClockwise!==
!0||s||(a===r?a=-r:a-=r);let o=this.aStartAngle+e*a,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.
cos(this.aRotation),u=Math.sin(this.aRotation),p=l-this.aX,d=c-this.aY;l=p*h-d*u+this.aX,c=p*u+d*h+this.aY}return i.set(l,c)}copy(e){return super.copy(
e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.
aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,
e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(
e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.
aClockwise,this.aRotation=e.aRotation,this}},Qc=class extends Za{constructor(e,t,i,r,a,s){super(e,t,i,i,r,a,s),this.isArcCurve=!0,this.type="ArcCurve"}};
function zh(){let n=0,e=0,t=0,i=0;function r(a,s,o,l){n=a,e=o,t=-3*a+3*s-2*o-l,i=2*a-2*s+o+l}return{initCatmullRom:function(a,s,o,l,c){r(s,o,c*(o-a),c*
(l-s))},initNonuniformCatmullRom:function(a,s,o,l,c,h,u){let p=(s-a)/c-(o-a)/(c+h)+(o-s)/h,d=(o-s)/h-(l-s)/(h+u)+(l-o)/u;p*=h,d*=h,r(s,o,p,d)},calc:function(a){
let s=a*a;return n+e*a+t*s+i*(s*a)}}}var Vs=new C,Yl=new zh,Zl=new zh,Jl=new zh,eh=class extends Rn{constructor(e=[],t=!1,i="centripetal",r=.5){super(),
this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new C){let i=t,r=this.
points,a=r.length,s=(a-(this.closed?0:1))*e,o,l,c=Math.floor(s),h=s-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/a)+1)*a:h===0&&c===a-1&&(c=a-2,h=1),
this.closed||c>0?o=r[(c-1)%a]:(Vs.subVectors(r[0],r[1]).add(r[0]),o=Vs);let u=r[c%a],p=r[(c+1)%a];if(this.closed||c+2<a?l=r[(c+2)%a]:(Vs.subVectors(r[a-
1],r[a-2]).add(r[a-1]),l=Vs),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(o.distanceToSquared(
u),d),g=Math.pow(u.distanceToSquared(p),d),f=Math.pow(p.distanceToSquared(l),d);g<1e-4&&(g=1),m<1e-4&&(m=g),f<1e-4&&(f=g),Yl.initNonuniformCatmullRom(
o.x,u.x,p.x,l.x,m,g,f),Zl.initNonuniformCatmullRom(o.y,u.y,p.y,l.y,m,g,f),Jl.initNonuniformCatmullRom(o.z,u.z,p.z,l.z,m,g,f)}else this.curveType==="ca\
tmullrom"&&(Yl.initCatmullRom(o.x,u.x,p.x,l.x,this.tension),Zl.initCatmullRom(o.y,u.y,p.y,l.y,this.tension),Jl.initCatmullRom(o.z,u.z,p.z,l.z,this.tension));
return i.set(Yl.calc(h),Zl.calc(h),Jl.calc(h)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.
push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,
i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,
e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new C().fromArray(r))}return this.
closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Dd(n,e,t,i,r){let a=.5*(i-e),s=.5*(r-t),o=n*n;return(2*t-2*i+a+s)*(n*
o)+(-3*t+3*i-2*a-s)*o+a*n+t}function Va(n,e,t,i){return(function(r,a){let s=1-r;return s*s*a})(n,e)+(function(r,a){return 2*(1-r)*r*a})(n,t)+(function(r,a){
return r*r*a})(n,i)}function Ha(n,e,t,i,r){return(function(a,s){let o=1-a;return o*o*o*s})(n,e)+(function(a,s){let o=1-a;return 3*o*o*a*s})(n,t)+(function(a,s){
return 3*(1-a)*a*a*s})(n,i)+(function(a,s){return a*a*a*s})(n,r)}var vo=class extends Rn{constructor(e=new re,t=new re,i=new re,r=new re){super(),this.
isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new re){let i=t,r=this.v0,a=this.v1,s=this.v2,
o=this.v3;return i.set(Ha(e,r.x,a.x,s.x,o.x),Ha(e,r.y,a.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(
e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),
e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},th=class extends Rn{constructor(e=new C,t=new C,i=new C,r=new C){
super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new C){let i=t,r=this.v0,a=this.
v1,s=this.v2,o=this.v3;return i.set(Ha(e,r.x,a.x,s.x,o.x),Ha(e,r.y,a.y,s.y,o.y),Ha(e,r.z,a.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),
this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=
this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),
this.v3.fromArray(e.v3),this}},xo=class extends Rn{constructor(e=new re,t=new re){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=
t}getPoint(e,t=new re){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.
getPoint(e,t)}getTangent(e,t=new re){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.
copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.
fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},nh=class extends Rn{constructor(e=new C,t=new C){super(),this.isLineCurve3=!0,this.
type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new C){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.
v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new C){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.
getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.
v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_o=class extends Rn{constructor(e=new re,t=new re,i=new re){
super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new re){let i=t,r=this.v0,a=this.v1,
s=this.v2;return i.set(Va(e,r.x,a.x,s.x),Va(e,r.y,a.y,s.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){
let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(
e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},yo=class extends Rn{constructor(e=new C,t=new C,i=new C){super(),this.isQuadraticBezierCurve3=
!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new C){let i=t,r=this.v0,a=this.v1,s=this.v2;return i.set(Va(e,r.x,a.x,
s.x),Va(e,r.y,a.y,s.y),Va(e,r.z,a.z,s.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.
toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.
v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Mo=class extends Rn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=
e}getPoint(e,t=new re){let i=t,r=this.points,a=(r.length-1)*e,s=Math.floor(a),o=a-s,l=r[s===0?s:s-1],c=r[s],h=r[s>r.length-2?r.length-1:s+1],u=r[s>r.length-
3?r.length-1:s+2];return i.set(Dd(o,l.x,c.x,h.x,u.x),Dd(o,l.y,c.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){
let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.
points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.
points.push(new re().fromArray(r))}return this}},bo=Object.freeze({__proto__:null,ArcCurve:Qc,CatmullRomCurve3:eh,CubicBezierCurve:vo,CubicBezierCurve3:th,
EllipseCurve:Za,LineCurve:xo,LineCurve3:nh,QuadraticBezierCurve:_o,QuadraticBezierCurve3:yo,SplineCurve:Mo}),ih=class extends Rn{constructor(){super(),
this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.
length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new bo[i](t,e))}return this}getPoint(e,t){let i=e*
this.getLength(),r=this.getCurveLengths(),a=0;for(;a<r.length;){if(r[a]>=i){let s=r[a]-i,o=this.curves[a],l=o.getLength(),c=l===0?0:1-s/l;return o.getPointAt(
c,t)}a++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.
getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,
r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)
t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let r=0,a=this.curves;r<a.length;r++){let s=a[r],o=s.isEllipseCurve?
2*e:s.isLineCurve||s.isLineCurve3?1:s.isSplineCurve?e*s.points.length:e,l=s.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(
h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<
i;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.
curves=[];for(let t=0,i=this.curves.length;t<i;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=
e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(new bo[r.type]().fromJSON(r))}return this}},ar=class extends ih{constructor(e){
super(),this.type="Path",this.currentPoint=new re,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)
this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new xo(this.currentPoint.clone(),new re(e,
t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){let a=new _o(this.currentPoint.clone(),new re(e,t),new re(i,r));
return this.curves.push(a),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,a,s){let o=new vo(this.currentPoint.clone(),new re(e,t),new re(i,r),new re(
a,s));return this.curves.push(o),this.currentPoint.set(a,s),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Mo(t);return this.curves.
push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,a,s){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,r,a,s),
this}absarc(e,t,i,r,a,s){return this.absellipse(e,t,i,i,r,a,s),this}ellipse(e,t,i,r,a,s,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.
absellipse(e+c,t+h,i,r,a,s,o,l),this}absellipse(e,t,i,r,a,s,o,l){let c=new Za(e,t,i,r,a,s,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.
currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.
copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.
currentPoint.fromArray(e.currentPoint),this}},hn=class n extends ke{constructor(e=[new re(0,-.5),new re(.5,0),new re(0,.5)],t=12,i=0,r=2*Math.PI){super(),
this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=Ot(r,0,2*Math.PI);let a=[],s=[],o=[],l=[],c=[],
h=1/t,u=new C,p=new re,d=new C,m=new C,g=new C,f=0,v=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:f=e[x+1].x-e[x].x,v=e[x+1].y-e[x].y,d.x=1*v,d.y=
-f,d.z=0*v,g.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:l.push(g.x,g.y,g.z);break;default:f=e[x+1].x-e[x].x,v=e[x+1].y-e[x].y,d.x=
1*v,d.y=-f,d.z=0*v,m.copy(d),d.x+=g.x,d.y+=g.y,d.z+=g.z,d.normalize(),l.push(d.x,d.y,d.z),g.copy(m)}for(let x=0;x<=t;x++){let _=i+x*h*r,y=Math.sin(_),
b=Math.cos(_);for(let M=0;M<=e.length-1;M++){u.x=e[M].x*y,u.y=e[M].y,u.z=e[M].x*b,s.push(u.x,u.y,u.z),p.x=x/t,p.y=M/(e.length-1),o.push(p.x,p.y);let S=l[3*
M+0]*y,P=l[3*M+1],U=l[3*M+0]*b;c.push(S,P,U)}}for(let x=0;x<t;x++)for(let _=0;_<e.length-1;_++){let y=_+x*e.length,b=y,M=y+e.length,S=y+e.length+1,P=y+
1;a.push(b,M,P),a.push(S,P,M)}this.setIndex(a),this.setAttribute("position",new Se(s,3)),this.setAttribute("uv",new Se(o,2)),this.setAttribute("normal",
new Se(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,
e.phiLength)}},sr=class n extends hn{constructor(e=1,t=1,i=4,r=8){let a=new ar;a.absarc(0,-t/2,e,1.5*Math.PI,0),a.absarc(0,t/2,e,0,.5*Math.PI),super(a.
getPoints(i),r),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:r}}static fromJSON(e){return new n(e.radius,
e.length,e.capSegments,e.radialSegments)}},jt=class n extends ke{constructor(e=1,t=32,i=0,r=2*Math.PI){super(),this.type="CircleGeometry",this.parameters=
{radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);let a=[],s=[],o=[],l=[],c=new C,h=new re;s.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,
p=3;u<=t;u++,p+=3){let d=i+u/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),s.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(s[p]/e+1)/2,h.y=(s[p+1]/e+1)/2,l.push(h.x,
h.y)}for(let u=1;u<=t;u++)a.push(u,u+1,0);this.setIndex(a),this.setAttribute("position",new Se(s,3)),this.setAttribute("normal",new Se(o,3)),this.setAttribute(
"uv",new Se(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,
e.thetaStart,e.thetaLength)}},lt=class n extends ke{constructor(e=1,t=1,i=1,r=32,a=1,s=!1,o=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters=
{radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:a,openEnded:s,thetaStart:o,thetaLength:l};let c=this;r=Math.floor(r),a=Math.floor(
a);let h=[],u=[],p=[],d=[],m=0,g=[],f=i/2,v=0;function x(_){let y=m,b=new re,M=new C,S=0,P=_===!0?e:t,U=_===!0?1:-1;for(let N=1;N<=r;N++)u.push(0,f*U,
0),p.push(0,U,0),d.push(.5,.5),m++;let B=m;for(let N=0;N<=r;N++){let O=N/r*l+o,F=Math.cos(O),k=Math.sin(O);M.x=P*k,M.y=f*U,M.z=P*F,u.push(M.x,M.y,M.z),
p.push(0,U,0),b.x=.5*F+.5,b.y=.5*k*U+.5,d.push(b.x,b.y),m++}for(let N=0;N<r;N++){let O=y+N,F=B+N;_===!0?h.push(F,F+1,O):h.push(F+1,F,O),S+=3}c.addGroup(
v,S,_===!0?1:2),v+=S}(function(){let _=new C,y=new C,b=0,M=(t-e)/i;for(let S=0;S<=a;S++){let P=[],U=S/a,B=U*(t-e)+e;for(let N=0;N<=r;N++){let O=N/r,F=O*
l+o,k=Math.sin(F),q=Math.cos(F);y.x=B*k,y.y=-U*i+f,y.z=B*q,u.push(y.x,y.y,y.z),_.set(k,M,q).normalize(),p.push(_.x,_.y,_.z),d.push(O,1-U),P.push(m++)}
g.push(P)}for(let S=0;S<r;S++)for(let P=0;P<a;P++){let U=g[P][S],B=g[P+1][S],N=g[P+1][S+1],O=g[P][S+1];(e>0||P!==0)&&(h.push(U,B,O),b+=3),(t>0||P!==a-
1)&&(h.push(B,N,O),b+=3)}c.addGroup(v,b,0),v+=b})(),s===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new Se(u,3)),this.setAttribute(
"normal",new Se(p,3)),this.setAttribute("uv",new Se(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){
return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},or=class n extends lt{constructor(e=1,t=1,i=32,r=1,a=!1,s=0,o=2*
Math.PI){super(0,e,t,i,r,a,s,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:s,
thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},lr=class n extends ke{constructor(e=[],t=[],i=1,r=0){
super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};let a=[],s=[];function o(p,d,m,g){let f=g+1,v=[];for(let x=0;x<=
f;x++){v[x]=[];let _=p.clone().lerp(m,x/f),y=d.clone().lerp(m,x/f),b=f-x;for(let M=0;M<=b;M++)v[x][M]=M===0&&x===f?_:_.clone().lerp(y,M/b)}for(let x=0;x<
f;x++)for(let _=0;_<2*(f-x)-1;_++){let y=Math.floor(_/2);_%2==0?(l(v[x][y+1]),l(v[x+1][y]),l(v[x][y])):(l(v[x][y+1]),l(v[x+1][y+1]),l(v[x+1][y]))}}function l(p){
a.push(p.x,p.y,p.z)}function c(p,d){let m=3*p;d.x=e[m+0],d.y=e[m+1],d.z=e[m+2]}function h(p,d,m,g){g<0&&p.x===1&&(s[d]=p.x-1),m.x===0&&m.z===0&&(s[d]=
g/2/Math.PI+.5)}function u(p){return Math.atan2(p.z,-p.x)}(function(p){let d=new C,m=new C,g=new C;for(let f=0;f<t.length;f+=3)c(t[f+0],d),c(t[f+1],m),
c(t[f+2],g),o(d,m,g,p)})(r),(function(p){let d=new C;for(let m=0;m<a.length;m+=3)d.x=a[m+0],d.y=a[m+1],d.z=a[m+2],d.normalize().multiplyScalar(p),a[m+
0]=d.x,a[m+1]=d.y,a[m+2]=d.z})(i),(function(){let p=new C;for(let m=0;m<a.length;m+=3){p.x=a[m+0],p.y=a[m+1],p.z=a[m+2];let g=u(p)/2/Math.PI+.5,f=(d=p,
Math.atan2(-d.y,Math.sqrt(d.x*d.x+d.z*d.z))/Math.PI+.5);s.push(g,1-f)}var d;(function(){let m=new C,g=new C,f=new C,v=new C,x=new re,_=new re,y=new re;
for(let b=0,M=0;b<a.length;b+=9,M+=6){m.set(a[b+0],a[b+1],a[b+2]),g.set(a[b+3],a[b+4],a[b+5]),f.set(a[b+6],a[b+7],a[b+8]),x.set(s[M+0],s[M+1]),_.set(s[M+
2],s[M+3]),y.set(s[M+4],s[M+5]),v.copy(m).add(g).add(f).divideScalar(3);let S=u(v);h(x,M+0,m,S),h(_,M+2,g,S),h(y,M+4,f,S)}})(),(function(){for(let m=0;m<
s.length;m+=6){let g=s[m+0],f=s[m+2],v=s[m+4],x=Math.max(g,f,v),_=Math.min(g,f,v);x>.9&&_<.1&&(g<.2&&(s[m+0]+=1),f<.2&&(s[m+2]+=1),v<.2&&(s[m+4]+=1))}})()})(),
this.setAttribute("position",new Se(a,3)),this.setAttribute("normal",new Se(a.slice(),3)),this.setAttribute("uv",new Se(s,2)),r===0?this.computeVertexNormals():
this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.
indices,e.radius,e.details)}},rh=class n extends lr{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,r=1/i;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,
1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,
17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,
0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){
return new n(e.radius,e.detail)}},Hs=new C,Ws=new C,Kl=new C,Xs=new fi,ah=class extends ke{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",
this.parameters={geometry:e,thresholdAngle:t},e!==null){let r=Math.pow(10,4),a=Math.cos(eo*t),s=e.getIndex(),o=e.getAttribute("position"),l=s?s.count:
o.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),p={},d=[];for(let m=0;m<l;m+=3){s?(c[0]=s.getX(m),c[1]=s.getX(m+1),c[2]=s.getX(m+2)):(c[0]=m,c[1]=m+1,
c[2]=m+2);let{a:g,b:f,c:v}=Xs;if(g.fromBufferAttribute(o,c[0]),f.fromBufferAttribute(o,c[1]),v.fromBufferAttribute(o,c[2]),Xs.getNormal(Kl),u[0]=`${Math.
round(g.x*r)},${Math.round(g.y*r)},${Math.round(g.z*r)}`,u[1]=`${Math.round(f.x*r)},${Math.round(f.y*r)},${Math.round(f.z*r)}`,u[2]=`${Math.round(v.x*
r)},${Math.round(v.y*r)},${Math.round(v.z*r)}`,u[0]!==u[1]&&u[1]!==u[2]&&u[2]!==u[0])for(let x=0;x<3;x++){let _=(x+1)%3,y=u[x],b=u[_],M=Xs[h[x]],S=Xs[h[_]],
P=`${y}_${b}`,U=`${b}_${y}`;U in p&&p[U]?(Kl.dot(p[U].normal)<=a&&(d.push(M.x,M.y,M.z),d.push(S.x,S.y,S.z)),p[U]=null):P in p||(p[P]={index0:c[x],index1:c[_],
normal:Kl.clone()})}}for(let m in p)if(p[m]){let{index0:g,index1:f}=p[m];Hs.fromBufferAttribute(o,g),Ws.fromBufferAttribute(o,f),d.push(Hs.x,Hs.y,Hs.z),
d.push(Ws.x,Ws.y,Ws.z)}this.setAttribute("position",new Se(d,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},qt=class extends ar{constructor(e){
super(e),this.uuid=mi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(
e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<
i;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<
i;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<
i;t++){let r=e.holes[t];this.holes.push(new ar().fromJSON(r))}return this}},T0=function(n,e,t=2){let i=e&&e.length,r=i?e[0]*t:n.length,a=Nd(n,0,r,t,!0),
s=[];if(!a||a.next===a.prev)return s;let o,l,c,h,u,p,d;if(i&&(a=(function(m,g,f,v){let x=[],_,y,b,M,S;for(_=0,y=g.length;_<y;_++)b=g[_]*v,M=_<y-1?g[_+
1]*v:m.length,S=Nd(m,b,M,v,!1),S===S.next&&(S.steiner=!0),x.push(L0(S));for(x.sort(R0),_=0;_<x.length;_++)f=P0(x[_],f);return f})(n,e,a,t)),n.length>80*
t){o=c=n[0],l=h=n[1];for(let m=t;m<r;m+=t)u=n[m],p=n[m+1],u<o&&(o=u),p<l&&(l=p),u>c&&(c=u),p>h&&(h=p);d=Math.max(c-o,h-l),d=d!==0?32767/d:0}return Ja(
a,s,t,o,l,d,0),s};function Nd(n,e,t,i,r){let a,s;if(r===(function(o,l,c,h){let u=0;for(let p=l,d=c-h;p<c;p+=h)u+=(o[d]-o[p])*(o[p+1]+o[d+1]),d=p;return u})(
n,e,t,i)>0)for(a=e;a<t;a+=i)s=Od(a,n[a],n[a+1],s);else for(a=t-i;a>=e;a-=i)s=Od(a,n[a],n[a+1],s);return s&&Po(s,s.next)&&($a(s),s=s.next),s}function cr(n,e){
if(!n)return n;e||(e=n);let t,i=n;do if(t=!1,i.steiner||!Po(i,i.next)&&_t(i.prev,i,i.next)!==0)i=i.next;else{if($a(i),i=e=i.prev,i===i.next)break;t=!0}while(t||
i!==e);return e}function Ja(n,e,t,i,r,a,s){if(!n)return;!s&&a&&(function(h,u,p,d){let m=h;do m.z===0&&(m.z=sh(m.x,m.y,u,p,d)),m.prevZ=m.prev,m.nextZ=m.
next,m=m.next;while(m!==h);m.prevZ.nextZ=null,m.prevZ=null,(function(g){let f,v,x,_,y,b,M,S,P=1;do{for(v=g,g=null,y=null,b=0;v;){for(b++,x=v,M=0,f=0;f<
P&&(M++,x=x.nextZ,x);f++);for(S=P;M>0||S>0&&x;)M!==0&&(S===0||!x||v.z<=x.z)?(_=v,v=v.nextZ,M--):(_=x,x=x.nextZ,S--),y?y.nextZ=_:g=_,_.prevZ=y,y=_;v=x}
y.nextZ=null,P*=2}while(b>1)})(m)})(n,i,r,a);let o,l,c=n;for(;n.prev!==n.next;)if(o=n.prev,l=n.next,a?E0(n,i,r,a):w0(n))e.push(o.i/t|0),e.push(n.i/t|0),
e.push(l.i/t|0),$a(n),n=l.next,c=l.next;else if((n=l)===c){s?s===1?Ja(n=A0(cr(n),e,t),e,t,i,r,a,2):s===2&&C0(n,e,t,i,r,a):Ja(cr(n),e,t,i,r,a,1);break}}
function w0(n){let e=n.prev,t=n,i=n.next;if(_t(e,t,i)>=0)return!1;let r=e.x,a=t.x,s=i.x,o=e.y,l=t.y,c=i.y,h=r<a?r<s?r:s:a<s?a:s,u=o<l?o<c?o:c:l<c?l:c,
p=r>a?r>s?r:s:a>s?a:s,d=o>l?o>c?o:c:l>c?l:c,m=i.next;for(;m!==e;){if(m.x>=h&&m.x<=p&&m.y>=u&&m.y<=d&&jr(r,o,a,l,s,c,m.x,m.y)&&_t(m.prev,m,m.next)>=0)return!1;
m=m.next}return!0}function E0(n,e,t,i){let r=n.prev,a=n,s=n.next;if(_t(r,a,s)>=0)return!1;let o=r.x,l=a.x,c=s.x,h=r.y,u=a.y,p=s.y,d=o<l?o<c?o:c:l<c?l:
c,m=h<u?h<p?h:p:u<p?u:p,g=o>l?o>c?o:c:l>c?l:c,f=h>u?h>p?h:p:u>p?u:p,v=sh(d,m,e,t,i),x=sh(g,f,e,t,i),_=n.prevZ,y=n.nextZ;for(;_&&_.z>=v&&y&&y.z<=x;){if(_.
x>=d&&_.x<=g&&_.y>=m&&_.y<=f&&_!==r&&_!==s&&jr(o,h,l,u,c,p,_.x,_.y)&&_t(_.prev,_,_.next)>=0||(_=_.prevZ,y.x>=d&&y.x<=g&&y.y>=m&&y.y<=f&&y!==r&&y!==s&&
jr(o,h,l,u,c,p,y.x,y.y)&&_t(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;_&&_.z>=v;){if(_.x>=d&&_.x<=g&&_.y>=m&&_.y<=f&&_!==r&&_!==s&&jr(o,h,l,u,c,p,_.
x,_.y)&&_t(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;y&&y.z<=x;){if(y.x>=d&&y.x<=g&&y.y>=m&&y.y<=f&&y!==r&&y!==s&&jr(o,h,l,u,c,p,y.x,y.y)&&_t(y.prev,
y,y.next)>=0)return!1;y=y.nextZ}return!0}function A0(n,e,t){let i=n;do{let r=i.prev,a=i.next.next;!Po(r,a)&&pp(r,i,i.next,a)&&Ka(r,a)&&Ka(a,r)&&(e.push(
r.i/t|0),e.push(i.i/t|0),e.push(a.i/t|0),$a(i),$a(i.next),i=n=a),i=i.next}while(i!==n);return cr(i)}function C0(n,e,t,i,r,a){let s=n;do{let o=s.next.next;
for(;o!==s.prev;){if(s.i!==o.i&&z0(s,o)){let l=fp(s,o);return s=cr(s,s.next),l=cr(l,l.next),Ja(s,e,t,i,r,a,0),void Ja(l,e,t,i,r,a,0)}o=o.next}s=s.next}while(s!==
n)}function R0(n,e){return n.x-e.x}function P0(n,e){let t=(function(r,a){let s,o=a,l=-1/0,c=r.x,h=r.y;do{if(h<=o.y&&h>=o.next.y&&o.next.y!==o.y){let f=o.
x+(h-o.y)*(o.next.x-o.x)/(o.next.y-o.y);if(f<=c&&f>l&&(l=f,s=o.x<o.next.x?o:o.next,f===c))return s}o=o.next}while(o!==a);if(!s)return null;let u=s,p=s.
x,d=s.y,m,g=1/0;o=s;do c>=o.x&&o.x>=p&&c!==o.x&&jr(h<d?c:l,h,p,d,h<d?l:c,h,o.x,o.y)&&(m=Math.abs(h-o.y)/(c-o.x),Ka(o,r)&&(m<g||m===g&&(o.x>s.x||o.x===
s.x&&I0(s,o)))&&(s=o,g=m)),o=o.next;while(o!==u);return s})(n,e);if(!t)return e;let i=fp(t,n);return cr(i,i.next),cr(t,t.next)}function I0(n,e){return _t(
n.prev,n,e.prev)<0&&_t(e.next,n,n.next)<0}function sh(n,e,t,i,r){return(n=1431655765&((n=858993459&((n=252645135&((n=16711935&((n=(n-t)*r|0)|n<<8))|n<<
4))|n<<2))|n<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-i)*r|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function L0(n){let e=n,t=n;do(e.
x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function jr(n,e,t,i,r,a,s,o){return(r-s)*(e-o)>=(n-s)*(a-o)&&(n-s)*(i-o)>=(t-s)*(e-o)&&
(t-s)*(a-o)>=(r-s)*(i-o)}function z0(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!(function(t,i){let r=t;do{if(r.i!==t.i&&r.next.i!==t.i&&r.i!==i.i&&r.
next.i!==i.i&&pp(r,r.next,t,i))return!0;r=r.next}while(r!==t);return!1})(n,e)&&(Ka(n,e)&&Ka(e,n)&&(function(t,i){let r=t,a=!1,s=(t.x+i.x)/2,o=(t.y+i.y)/
2;do r.y>o!=r.next.y>o&&r.next.y!==r.y&&s<(r.next.x-r.x)*(o-r.y)/(r.next.y-r.y)+r.x&&(a=!a),r=r.next;while(r!==t);return a})(n,e)&&(_t(n.prev,n,e.prev)||
_t(n,e.prev,e))||Po(n,e)&&_t(n.prev,n,n.next)>0&&_t(e.prev,e,e.next)>0)}function _t(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Po(n,e){
return n.x===e.x&&n.y===e.y}function pp(n,e,t,i){let r=qs(_t(n,e,t)),a=qs(_t(n,e,i)),s=qs(_t(t,i,n)),o=qs(_t(t,i,e));return r!==a&&s!==o||!(r!==0||!js(
n,t,e))||!(a!==0||!js(n,i,e))||!(s!==0||!js(t,n,i))||!(o!==0||!js(t,e,i))}function js(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.
y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function qs(n){return n>0?1:n<0?-1:0}function Ka(n,e){return _t(n.prev,n,n.next)<0?_t(n,e,n.next)>=0&&_t(
n,n.prev,e)>=0:_t(n,e,n.prev)<0||_t(n,n.next,e)<0}function fp(n,e){let t=new oh(n.i,n.x,n.y),i=new oh(e.i,e.x,e.y),r=n.next,a=e.prev;return n.next=e,e.
prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,a.next=i,i.prev=a,i}function Od(n,e,t,i){let r=new oh(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,
i.next=r):(r.prev=r,r.next=r),r}function $a(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}
function oh(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}var ni=class n{static area(e){
let t=e.length,i=0;for(let r=t-1,a=0;a<t;r=a++)i+=e[r].x*e[a].y-e[a].x*e[r].y;return .5*i}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){
let i=[],r=[],a=[];Bd(e),Fd(i,e);let s=e.length;t.forEach(Bd);for(let l=0;l<t.length;l++)r.push(s),s+=t[l].length,Fd(i,t[l]);let o=T0(i,r);for(let l=0;l<
o.length;l+=3)a.push(o.slice(l,l+3));return a}};function Bd(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Fd(n,e){for(let t=0;t<e.length;t++)
n.push(e[t].x),n.push(e[t].y)}var Pn=class n extends ke{constructor(e=new qt([new re(.5,.5),new re(-.5,.5),new re(-.5,-.5),new re(.5,-.5)]),t={}){super(),
this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,r=[],a=[];for(let o=0,l=e.length;o<l;o++)s(e[o]);
function s(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,p=t.bevelEnabled===void 0||
t.bevelEnabled,d=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:d-.1,g=t.bevelOffset!==void 0?t.bevelOffset:0,f=t.bevelSegments!==
void 0?t.bevelSegments:3,v=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:U0,_,y,b,M,S,P=!1;v&&(_=v.getSpacedPoints(h),P=!0,p=!1,y=v.computeFrenetFrames(
h,!1),b=new C,M=new C,S=new C),p||(f=0,d=0,m=0,g=0);let U=o.extractPoints(c),B=U.shape,N=U.holes;if(!ni.isClockWise(B)){B=B.reverse();for(let L=0,I=N.
length;L<I;L++){let z=N[L];ni.isClockWise(z)&&(N[L]=z.reverse())}}let O=ni.triangulateShape(B,N),F=B;for(let L=0,I=N.length;L<I;L++){let z=N[L];B=B.concat(
z)}function k(L,I,z){return I||console.error("THREE.ExtrudeGeometry: vec does not exist"),L.clone().addScaledVector(I,z)}let q=B.length,X=O.length;function te(L,I,z){
let T,D,G,ne=L.x-I.x,V=L.y-I.y,ie=z.x-L.x,ee=z.y-L.y,oe=ne*ne+V*V,be=ne*ee-V*ie;if(Math.abs(be)>Number.EPSILON){let se=Math.sqrt(oe),me=Math.sqrt(ie*ie+
ee*ee),we=I.x-V/se,Le=I.y+ne/se,Ie=((z.x-ee/me-we)*ee-(z.y+ie/me-Le)*ie)/(ne*ee-V*ie);T=we+ne*Ie-L.x,D=Le+V*Ie-L.y;let _e=T*T+D*D;if(_e<=2)return new re(
T,D);G=Math.sqrt(_e/2)}else{let se=!1;ne>Number.EPSILON?ie>Number.EPSILON&&(se=!0):ne<-Number.EPSILON?ie<-Number.EPSILON&&(se=!0):Math.sign(V)===Math.
sign(ee)&&(se=!0),se?(T=-V,D=ne,G=Math.sqrt(oe)):(T=ne,D=V,G=Math.sqrt(oe/2))}return new re(T/G,D/G)}let $=[];for(let L=0,I=F.length,z=I-1,T=L+1;L<I;L++,
z++,T++)z===I&&(z=0),T===I&&(T=0),$[L]=te(F[L],F[z],F[T]);let ge=[],xe,K=$.concat();for(let L=0,I=N.length;L<I;L++){let z=N[L];xe=[];for(let T=0,D=z.length,
G=D-1,ne=T+1;T<D;T++,G++,ne++)G===D&&(G=0),ne===D&&(ne=0),xe[T]=te(z[T],z[G],z[ne]);ge.push(xe),K=K.concat(xe)}for(let L=0;L<f;L++){let I=L/f,z=d*Math.
cos(I*Math.PI/2),T=m*Math.sin(I*Math.PI/2)+g;for(let D=0,G=F.length;D<G;D++){let ne=k(F[D],$[D],T);he(ne.x,ne.y,-z)}for(let D=0,G=N.length;D<G;D++){let ne=N[D];
xe=ge[D];for(let V=0,ie=ne.length;V<ie;V++){let ee=k(ne[V],xe[V],T);he(ee.x,ee.y,-z)}}}let H=m+g;for(let L=0;L<q;L++){let I=p?k(B[L],K[L],H):B[L];P?(M.
copy(y.normals[0]).multiplyScalar(I.x),b.copy(y.binormals[0]).multiplyScalar(I.y),S.copy(_[0]).add(M).add(b),he(S.x,S.y,S.z)):he(I.x,I.y,0)}for(let L=1;L<=
h;L++)for(let I=0;I<q;I++){let z=p?k(B[I],K[I],H):B[I];P?(M.copy(y.normals[L]).multiplyScalar(z.x),b.copy(y.binormals[L]).multiplyScalar(z.y),S.copy(_[L]).
add(M).add(b),he(S.x,S.y,S.z)):he(z.x,z.y,u/h*L)}for(let L=f-1;L>=0;L--){let I=L/f,z=d*Math.cos(I*Math.PI/2),T=m*Math.sin(I*Math.PI/2)+g;for(let D=0,G=F.
length;D<G;D++){let ne=k(F[D],$[D],T);he(ne.x,ne.y,u+z)}for(let D=0,G=N.length;D<G;D++){let ne=N[D];xe=ge[D];for(let V=0,ie=ne.length;V<ie;V++){let ee=k(
ne[V],xe[V],T);P?he(ee.x,ee.y+_[h-1].y,_[h-1].x+z):he(ee.x,ee.y,u+z)}}}function Q(L,I){let z=L.length;for(;--z>=0;){let T=z,D=z-1;D<0&&(D=L.length-1);
for(let G=0,ne=h+2*f;G<ne;G++){let V=q*G,ie=q*(G+1);E(I+T+V,I+D+V,I+D+ie,I+T+ie)}}}function he(L,I,z){l.push(L),l.push(I),l.push(z)}function le(L,I,z){
w(L),w(I),w(z);let T=r.length/3,D=x.generateTopUV(i,r,T-3,T-2,T-1);A(D[0]),A(D[1]),A(D[2])}function E(L,I,z,T){w(L),w(I),w(T),w(I),w(z),w(T);let D=r.length/
3,G=x.generateSideWallUV(i,r,D-6,D-3,D-2,D-1);A(G[0]),A(G[1]),A(G[3]),A(G[1]),A(G[2]),A(G[3])}function w(L){r.push(l[3*L+0]),r.push(l[3*L+1]),r.push(l[3*
L+2])}function A(L){a.push(L.x),a.push(L.y)}(function(){let L=r.length/3;if(p){let I=0,z=q*I;for(let T=0;T<X;T++){let D=O[T];le(D[2]+z,D[1]+z,D[0]+z)}
I=h+2*f,z=q*I;for(let T=0;T<X;T++){let D=O[T];le(D[0]+z,D[1]+z,D[2]+z)}}else{for(let I=0;I<X;I++){let z=O[I];le(z[2],z[1],z[0])}for(let I=0;I<X;I++){let z=O[I];
le(z[0]+q*h,z[1]+q*h,z[2]+q*h)}}i.addGroup(L,r.length/3-L,0)})(),(function(){let L=r.length/3,I=0;Q(F,I),I+=F.length;for(let z=0,T=N.length;z<T;z++){let D=N[z];
Q(D,I),I+=D.length}i.addGroup(L,r.length/3-L,1)})()}this.setAttribute("position",new Se(r,3)),this.setAttribute("uv",new Se(a,2)),this.computeVertexNormals()}copy(e){
return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,i,r){if(r.shapes=[],Array.isArray(
t))for(let a=0,s=t.length;a<s;a++){let o=t[a];r.shapes.push(o.uuid)}else r.shapes.push(t.uuid);return r.options=Object.assign({},i),i.extrudePath!==void 0&&
(r.options.extrudePath=i.extrudePath.toJSON()),r})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let i=[];for(let a=0,s=e.shapes.
length;a<s;a++){let o=t[e.shapes[a]];i.push(o)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new bo[r.type]().fromJSON(r)),new n(
i,e.options)}},U0={generateTopUV:function(n,e,t,i,r){let a=e[3*t],s=e[3*t+1],o=e[3*i],l=e[3*i+1],c=e[3*r],h=e[3*r+1];return[new re(a,s),new re(o,l),new re(
c,h)]},generateSideWallUV:function(n,e,t,i,r,a){let s=e[3*t],o=e[3*t+1],l=e[3*t+2],c=e[3*i],h=e[3*i+1],u=e[3*i+2],p=e[3*r],d=e[3*r+1],m=e[3*r+2],g=e[3*
a],f=e[3*a+1],v=e[3*a+2];return Math.abs(o-h)<Math.abs(s-c)?[new re(s,1-l),new re(c,1-u),new re(p,1-m),new re(g,1-v)]:[new re(o,1-l),new re(h,1-u),new re(
d,1-m),new re(f,1-v)]}},vi=class n extends lr{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2;super([-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,
1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,
10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},lh=class n extends lr{constructor(e=1,t=0){
super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={
radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},sa=class n extends ke{constructor(e=.5,t=1,i=32,r=1,a=0,s=2*Math.PI){super(),this.
type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:a,thetaLength:s},i=Math.max(3,i);let o=[],l=[],
c=[],h=[],u=e,p=(t-e)/(r=Math.max(1,r)),d=new C,m=new re;for(let g=0;g<=r;g++){for(let f=0;f<=i;f++){let v=a+f/i*s;d.x=u*Math.cos(v),d.y=u*Math.sin(v),
l.push(d.x,d.y,d.z),c.push(0,0,1),m.x=(d.x/t+1)/2,m.y=(d.y/t+1)/2,h.push(m.x,m.y)}u+=p}for(let g=0;g<r;g++){let f=g*(i+1);for(let v=0;v<i;v++){let x=v+
f,_=x,y=x+i+1,b=x+i+2,M=x+1;o.push(_,y,M),o.push(y,b,M)}}this.setIndex(o),this.setAttribute("position",new Se(l,3)),this.setAttribute("normal",new Se(
c,3)),this.setAttribute("uv",new Se(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(
e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},hr=class n extends ke{constructor(e=new qt([new re(0,.5),new re(
-.5,-.5),new re(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],r=[],a=[],s=[],o=0,l=0;if(Array.
isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;function c(h){let u=r.length/3,p=h.extractPoints(t),d=p.shape,
m=p.holes;ni.isClockWise(d)===!1&&(d=d.reverse());for(let f=0,v=m.length;f<v;f++){let x=m[f];ni.isClockWise(x)===!0&&(m[f]=x.reverse())}let g=ni.triangulateShape(
d,m);for(let f=0,v=m.length;f<v;f++){let x=m[f];d=d.concat(x)}for(let f=0,v=d.length;f<v;f++){let x=d[f];r.push(x.x,x.y,0),a.push(0,0,1),s.push(x.x,x.
y)}for(let f=0,v=g.length;f<v;f++){let x=g[f],_=x[0]+u,y=x[1]+u,b=x[2]+u;i.push(_,y,b),l+=3}}this.setIndex(i),this.setAttribute("position",new Se(r,3)),
this.setAttribute("normal",new Se(a,3)),this.setAttribute("uv",new Se(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),
this}toJSON(){let e=super.toJSON();return(function(t,i){if(i.shapes=[],Array.isArray(t))for(let r=0,a=t.length;r<a;r++){let s=t[r];i.shapes.push(s.uuid)}else
i.shapes.push(t.uuid);return i})(this.parameters.shapes,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let s=t[e.shapes[r]];i.
push(s)}return new n(i,e.curveSegments)}},Gt=class n extends ke{constructor(e=1,t=32,i=16,r=0,a=2*Math.PI,s=0,o=Math.PI){super(),this.type="SphereGeom\
etry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:a,thetaStart:s,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.
max(2,Math.floor(i));let l=Math.min(s+o,Math.PI),c=0,h=[],u=new C,p=new C,d=[],m=[],g=[],f=[];for(let v=0;v<=i;v++){let x=[],_=v/i,y=0;v===0&&s===0?y=
.5/t:v===i&&l===Math.PI&&(y=-.5/t);for(let b=0;b<=t;b++){let M=b/t;u.x=-e*Math.cos(r+M*a)*Math.sin(s+_*o),u.y=e*Math.cos(s+_*o),u.z=e*Math.sin(r+M*a)*
Math.sin(s+_*o),m.push(u.x,u.y,u.z),p.copy(u).normalize(),g.push(p.x,p.y,p.z),f.push(M+y,1-_),x.push(c++)}h.push(x)}for(let v=0;v<i;v++)for(let x=0;x<
t;x++){let _=h[v][x+1],y=h[v][x],b=h[v+1][x],M=h[v+1][x+1];(v!==0||s>0)&&d.push(_,y,M),(v!==i-1||l<Math.PI)&&d.push(y,b,M)}this.setIndex(d),this.setAttribute(
"position",new Se(m,3)),this.setAttribute("normal",new Se(g,3)),this.setAttribute("uv",new Se(f,2))}copy(e){return super.copy(e),this.parameters=Object.
assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},
ch=class n extends lr{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters=
{radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},nn=class n extends ke{constructor(e=1,t=.4,i=12,r=48,a=2*Math.PI){super(),this.
type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:a},i=Math.floor(i),r=Math.floor(r);let s=[],o=[],l=[],c=[],
h=new C,u=new C,p=new C;for(let d=0;d<=i;d++)for(let m=0;m<=r;m++){let g=m/r*a,f=d/i*Math.PI*2;u.x=(e+t*Math.cos(f))*Math.cos(g),u.y=(e+t*Math.cos(f))*
Math.sin(g),u.z=t*Math.sin(f),o.push(u.x,u.y,u.z),h.x=e*Math.cos(g),h.y=e*Math.sin(g),p.subVectors(u,h).normalize(),l.push(p.x,p.y,p.z),c.push(m/r),c.
push(d/i)}for(let d=1;d<=i;d++)for(let m=1;m<=r;m++){let g=(r+1)*d+m-1,f=(r+1)*(d-1)+m-1,v=(r+1)*(d-1)+m,x=(r+1)*d+m;s.push(g,f,x),s.push(f,v,x)}this.
setIndex(s),this.setAttribute("position",new Se(o,3)),this.setAttribute("normal",new Se(l,3)),this.setAttribute("uv",new Se(c,2))}copy(e){return super.
copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},
hh=class n extends ke{constructor(e=1,t=.4,i=64,r=8,a=2,s=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:i,
radialSegments:r,p:a,q:s},i=Math.floor(i),r=Math.floor(r);let o=[],l=[],c=[],h=[],u=new C,p=new C,d=new C,m=new C,g=new C,f=new C,v=new C;for(let _=0;_<=
i;++_){let y=_/i*a*Math.PI*2;x(y,a,s,e,d),x(y+.01,a,s,e,m),f.subVectors(m,d),v.addVectors(m,d),g.crossVectors(f,v),v.crossVectors(g,f),g.normalize(),v.
normalize();for(let b=0;b<=r;++b){let M=b/r*Math.PI*2,S=-t*Math.cos(M),P=t*Math.sin(M);u.x=d.x+(S*v.x+P*g.x),u.y=d.y+(S*v.y+P*g.y),u.z=d.z+(S*v.z+P*g.
z),l.push(u.x,u.y,u.z),p.subVectors(u,d).normalize(),c.push(p.x,p.y,p.z),h.push(_/i),h.push(b/r)}}for(let _=1;_<=i;_++)for(let y=1;y<=r;y++){let b=(r+
1)*(_-1)+(y-1),M=(r+1)*_+(y-1),S=(r+1)*_+y,P=(r+1)*(_-1)+y;o.push(b,M,P),o.push(M,S,P)}function x(_,y,b,M,S){let P=Math.cos(_),U=Math.sin(_),B=b/y*_,N=Math.
cos(B);S.x=M*(2+N)*.5*P,S.y=M*(2+N)*U*.5,S.z=M*Math.sin(B)*.5}this.setIndex(o),this.setAttribute("position",new Se(l,3)),this.setAttribute("normal",new Se(
c,3)),this.setAttribute("uv",new Se(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(
e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},uh=class n extends ke{constructor(e=new yo(new C(-1,-1,0),new C(-1,1,0),new C(1,1,0)),t=64,i=1,r=8,a=!1){
super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:a};let s=e.computeFrenetFrames(t,a);this.tangents=
s.tangents,this.normals=s.normals,this.binormals=s.binormals;let o=new C,l=new C,c=new re,h=new C,u=[],p=[],d=[],m=[];function g(f){h=e.getPointAt(f/t,
h);let v=s.normals[f],x=s.binormals[f];for(let _=0;_<=r;_++){let y=_/r*Math.PI*2,b=Math.sin(y),M=-Math.cos(y);l.x=M*v.x+b*x.x,l.y=M*v.y+b*x.y,l.z=M*v.
z+b*x.z,l.normalize(),p.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,u.push(o.x,o.y,o.z)}}(function(){for(let f=0;f<t;f++)g(f);g(a===!1?
t:0),(function(){for(let f=0;f<=t;f++)for(let v=0;v<=r;v++)c.x=f/t,c.y=v/r,d.push(c.x,c.y)})(),(function(){for(let f=1;f<=t;f++)for(let v=1;v<=r;v++){
let x=(r+1)*(f-1)+(v-1),_=(r+1)*f+(v-1),y=(r+1)*f+v,b=(r+1)*(f-1)+v;m.push(x,_,b),m.push(_,y,b)}})()})(),this.setIndex(m),this.setAttribute("position",
new Se(u,3)),this.setAttribute("normal",new Se(p,3)),this.setAttribute("uv",new Se(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},
e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new bo[e.path.type]().fromJSON(
e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},dh=class extends ke{constructor(e=null){if(super(),this.type="WireframeGeometry",this.
parameters={geometry:e},e!==null){let t=[],i=new Set,r=new C,a=new C;if(e.index!==null){let s=e.attributes.position,o=e.index,l=e.groups;l.length===0&&
(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let u=l[c],p=u.start;for(let d=p,m=p+u.count;d<m;d+=3)for(let g=0;g<3;g++){
let f=o.getX(d+g),v=o.getX(d+(g+1)%3);r.fromBufferAttribute(s,f),a.fromBufferAttribute(s,v),kd(r,a,i)===!0&&(t.push(r.x,r.y,r.z),t.push(a.x,a.y,a.z))}}}else{
let s=e.attributes.position;for(let o=0,l=s.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,u=3*o+(c+1)%3;r.fromBufferAttribute(s,h),a.fromBufferAttribute(
s,u),kd(r,a,i)===!0&&(t.push(r.x,r.y,r.z),t.push(a.x,a.y,a.z))}}this.setAttribute("position",new Se(t,3))}}copy(e){return super.copy(e),this.parameters=
Object.assign({},e.parameters),this}};function kd(n,e,t){let i=`${n.x},${n.y},${n.z}-${e.x},${e.y},${e.z}`,r=`${e.x},${e.y},${e.z}-${n.x},${n.y},${n.z}`;
return t.has(i)!==!0&&t.has(r)!==!0&&(t.add(i),t.add(r),!0)}var cx=Object.freeze({__proto__:null,BoxGeometry:vt,CapsuleGeometry:sr,CircleGeometry:jt,ConeGeometry:or,
CylinderGeometry:lt,DodecahedronGeometry:rh,EdgesGeometry:ah,ExtrudeGeometry:Pn,IcosahedronGeometry:vi,LatheGeometry:hn,OctahedronGeometry:lh,PlaneGeometry:ot,
PolyhedronGeometry:lr,RingGeometry:sa,ShapeGeometry:hr,SphereGeometry:Gt,TetrahedronGeometry:ch,TorusGeometry:nn,TorusKnotGeometry:hh,TubeGeometry:uh,
WireframeGeometry:dh});var ze=class extends Di{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},
this.color=new Me(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=
1,this.emissive=new Me(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.
normalScale=new re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.
alphaMap=null,this.envMap=null,this.envMapRotation=new bt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="ro\
und",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.
copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,
this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,
this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.
displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,
this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,
this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,
this.flatShading=e.flatShading,this.fog=e.fog,this}},Mn=class extends ze{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=
!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=
null,this.clearcoatNormalScale=new re(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ot(
2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=
[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Me(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=
null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Me(1,1,1),this.specularIntensity=1,this.specularIntensityMap=
null,this.specularColor=new Me(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=
0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=
e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){
this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.
version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this.
_transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",
PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.
clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.
clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.
iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=
e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,
this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=
e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,
this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function Ys(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function D0(n){return ArrayBuffer.
isView(n)&&!(n instanceof DataView)}var oa=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=
t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],a=t[i-1];t:{e:{let s;
n:{i:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<a)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(a=r,
r=t[++i],e<r)break e}s=t.length;break n}if(e>=a)break t;{let o=t[1];e<o&&(i=2,a=o);for(let l=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(
0);if(i===l)break;if(r=a,a=t[--i-1],e>=a)break e}s=i,i=0}}for(;i<s;){let o=i+s>>>1;e<t[o]?s=o:i=o+1}if(r=t[i],a=t[i-1],a===void 0)return this._cachedIndex=
0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,
a,r)}return this.interpolate_(i,a,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,
r=this.valueSize,a=e*r;for(let s=0;s!==r;++s)t[s]=i[a+s];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ph=class extends oa{constructor(e,t,i,r){
super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ou,endingEnd:Ou}}intervalChanged_(e,t,i){
let r=this.parameterPositions,a=e-2,s=e+1,o=r[a],l=r[s];if(o===void 0)switch(this.getSettings_().endingStart){case Bu:a=e,o=2*t-i;break;case Fu:a=r.length-
2,o=t+r[a]-r[a+1];break;default:a=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Bu:s=e,l=2*i-t;break;case Fu:s=1,l=i+r[1]-r[0];break;default:
s=e-1,l=t}let c=.5*(i-t),h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=a*h,this._offsetNext=s*h}interpolate_(e,t,i,r){
let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,p=this._weightPrev,d=this._weightNext,m=(i-
t)/(r-t),g=m*m,f=g*m,v=-p*f+2*p*g-p*m,x=(1+p)*f+(-1.5-2*p)*g+(-.5+p)*m+1,_=(-1-d)*f+(1.5+d)*g+.5*m,y=d*f-d*g;for(let b=0;b!==o;++b)a[b]=v*s[h+b]+x*s[c+
b]+_*s[l+b]+y*s[u+b];return a}},fh=class extends oa{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,
o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(r-t),u=1-h;for(let p=0;p!==o;++p)a[p]=s[c+p]*u+s[l+p]*h;return a}},mh=class extends oa{constructor(e,t,i,r){super(
e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},kn=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track n\
ame is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ys(t,this.
TimeBufferType),this.values=Ys(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.
toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Ys(e.times,Array),values:Ys(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&
(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new mh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){
return new fh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ph(this.times,this.values,this.getValueSize(),
e)}setInterpolation(e){let t;switch(e){case to:t=this.InterpolantFactoryMethodDiscrete;break;case Ic:t=this.InterpolantFactoryMethodLinear;break;case _l:
t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.
createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(i);this.setInterpolation(this.DefaultInterpolation)}return console.warn("\
THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:
return to;case this.InterpolantFactoryMethodLinear:return Ic;case this.InterpolantFactoryMethodSmooth:return _l}}getValueSize(){return this.values.length/
this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,
r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,a=0,s=r-1;for(;a!==r&&i[a]<e;)++a;for(;s!==-1&&i[s]>t;)--s;if(++s,a!==0||
s!==r){a>=s&&(s=Math.max(s,1),a=s-1);let o=this.getValueSize();this.times=i.slice(a,s),this.values=this.values.slice(a*o,s*o)}return this}validate(){let e=!0,
t=this.getValueSize();t-Math.floor(t)!=0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,
a=i.length;a===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let s=null;for(let o=0;o!==a;o++){let l=i[o];if(typeof l=="number"&&
isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(s!==null&&s>l){console.error("THREE.KeyframeTrack: \
Out of order keys.",this,o,l,s),e=!1;break}s=l}if(r!==void 0&&D0(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){console.error("THREE.Key\
frameTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),
r=this.getInterpolation()===_l,a=e.length-1,s=1;for(let o=1;o<a;++o){let l=!1,c=e[o];if(c!==e[o+1]&&(o!==1||c!==e[0]))if(r)l=!0;else{let h=o*i,u=h-i,p=h+
i;for(let d=0;d!==i;++d){let m=t[h+d];if(m!==t[u+d]||m!==t[p+d]){l=!0;break}}}if(l){if(o!==s){e[s]=e[o];let h=o*i,u=s*i;for(let p=0;p!==i;++p)t[u+p]=t[h+
p]}++s}}if(a>0){e[s]=e[a];for(let o=a*i,l=s*i,c=0;c!==i;++c)t[l+c]=t[o+c];++s}return s!==e.length?(this.times=e.slice(0,s),this.values=t.slice(0,s*i)):
(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);return i.createInterpolant=
this.createInterpolant,i}};kn.prototype.TimeBufferType=Float32Array,kn.prototype.ValueBufferType=Float32Array,kn.prototype.DefaultInterpolation=Ic;var tr=class extends kn{constructor(e,t,i){
super(e,t,i)}};tr.prototype.ValueTypeName="bool",tr.prototype.ValueBufferType=Array,tr.prototype.DefaultInterpolation=to,tr.prototype.InterpolantFactoryMethodLinear=
void 0,tr.prototype.InterpolantFactoryMethodSmooth=void 0;var gh=class extends kn{};gh.prototype.ValueTypeName="color";var vh=class extends kn{};vh.prototype.
ValueTypeName="number";var xh=class extends oa{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.
valueSize,l=(i-t)/(r-t),c=e*o;for(let h=c+o;c!==h;c+=4)st.slerpFlat(a,0,s,c-o,s,c,l);return a}},So=class extends kn{InterpolantFactoryMethodLinear(e){
return new xh(this.times,this.values,this.getValueSize(),e)}};So.prototype.ValueTypeName="quaternion",So.prototype.InterpolantFactoryMethodSmooth=void 0;
var nr=class extends kn{constructor(e,t,i){super(e,t,i)}};nr.prototype.ValueTypeName="string",nr.prototype.ValueBufferType=Array,nr.prototype.DefaultInterpolation=
to,nr.prototype.InterpolantFactoryMethodLinear=void 0,nr.prototype.InterpolantFactoryMethodSmooth=void 0;var _h=class extends kn{};_h.prototype.ValueTypeName=
"vector";var yh=class{constructor(e,t,i){let r=this,a,s=!1,o=0,l=0,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){
l++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,l),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,l),o===l&&(s=!1,r.onLoad!==
void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return a?a(h):h},this.setURLModifier=function(h){
return a=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),
this},this.getHandler=function(h){for(let u=0,p=c.length;u<p;u+=2){let d=c[u],m=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null}}},
N0=new yh,Mh=class{constructor(e){this.manager=e!==void 0?e:N0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",
this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise((function(r,a){i.load(e,r,t,a)}))}parse(){}setCrossOrigin(e){return this.crossOrigin=
e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){
return this.requestHeader=e,this}};Mh.DEFAULT_MATERIAL_NAME="__DEFAULT";var To=class extends Bt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Me(e),this.intensity=t}dispose(){}copy(e,t){return super.
copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.
intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),
this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),
this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},wo=class extends To{constructor(e,t,i){
super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Me(t)}copy(e,t){
return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},$l=new Ce,Gd=new C,Vd=new C,bh=class{constructor(e){this.camera=e,this.intensity=1,
this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new re(512,512),this.map=null,this.mapPass=null,this.matrix=new Ce,this.autoUpdate=
!0,this.needsUpdate=!1,this._frustum=new na,this._frameExtents=new re(1,1),this._viewportCount=1,this._viewports=[new ut(0,0,1,1)]}getViewportCount(){
return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Gd.setFromMatrixPosition(e.matrixWorld),
t.position.copy(Gd),Vd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Vd),t.updateMatrixWorld(),$l.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),
this._frustum.setFromProjectionMatrix($l),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply($l)}getViewport(e){return this._viewports[e]}getFrameExtents(){
return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.
intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){
let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),
this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).
object,delete e.camera.matrix,e}};var hx=new Ce,ux=new C,dx=new C;var Sh=class extends bh{constructor(){super(new ia(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Eo=class extends To{constructor(e,t){super(e,
t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.target=new Bt,this.shadow=new Sh}dispose(){
this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var px=new Ce,fx=new Ce,mx=new Ce;var gx=new C,vx=new st,xx=new C,_x=new C;var yx=new C,Mx=new st,bx=new C,Sx=new C;var Uh="\\[\\]\\.:\\/",O0=new RegExp("["+Uh+"]","g"),Ql="[^"+Uh+"]",B0="[^"+Uh.replace("\\.","")+"]",F0=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace(
"WC",Ql)+/(WCOD+)?/.source.replace("WCOD",B0)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ql)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ql)+"$"),
k0=["material","materials","bones","map"],gt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.
parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?
new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(O0,"")}static parseTrackName(e){let t=F0.exec(e);if(t===
null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},
r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let a=i.nodeName.substring(r+1);k0.indexOf(a)!==-1&&(i.nodeName=i.nodeName.substring(
0,r),i.objectName=a)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+
e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(
t);if(i!==void 0)return i}if(e.children){let i=function(a){for(let s=0;s<a.length;s++){let o=a[s];if(o.name===t||o.uuid===t)return o;let l=i(o.children);
if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.
targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){
e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.
propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){
this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,a=i.
length;r!==a;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[t++];this.targetObject.
needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[t++];this.targetObject.
matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.
propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],
this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.
resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,
t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(
e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,a=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=
e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target nod\
e found for track: "+this.path+".");if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material)return void console.error("THREE.PropertyBindin\
g: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can no\
t bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.
error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===
c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as \
node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.materi\
al does not have a map.",this);e=e.material.map;break;default:if(e[i]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objec\
tName of node undefined.",this);e=e[i]}if(c!==void 0){if(e[c]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex\
 of objectName, but is undefined.",this,e);e=e[c]}}let s=e[r];if(s===void 0){let c=t.nodeName;return void console.error("THREE.PropertyBinding: Trying\
 to update property for track: "+c+"."+r+" but it wasn't found.",e)}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.
NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(a!==void 0){if(r==="morphTa\
rgetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a g\
eometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node do\
es not have a geometry.morphAttributes.",this);e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}l=this.BindingType.ArrayElement,this.
resolvedProperty=s,this.propertyIndex=a}else s.fromArray!==void 0&&s.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.
isArray(s)?(l=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){
this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};gt.Composite=class{constructor(n,e,t){let i=t||gt.parseTrackName(
e);this._targetGroup=n,this._bindings=n.subscribe_(e,i)}getValue(n,e){this.bind();let t=this._targetGroup.nCachedObjects_,i=this._bindings[t];i!==void 0&&
i.getValue(n,e)}setValue(n,e){let t=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=t.length;i!==r;++i)t[i].setValue(n,e)}bind(){let n=this.
_bindings;for(let e=this._targetGroup.nCachedObjects_,t=n.length;e!==t;++e)n[e].bind()}unbind(){let n=this._bindings;for(let e=this._targetGroup.nCachedObjects_,
t=n.length;e!==t;++e)n[e].unbind()}},gt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},gt.prototype.Versioning={None:0,
NeedsUpdate:1,MatrixWorldNeedsUpdate:2},gt.prototype.GetterByBindingType=[gt.prototype._getValue_direct,gt.prototype._getValue_array,gt.prototype._getValue_arrayElement,
gt.prototype._getValue_toArray],gt.prototype.SetterByBindingTypeAndVersioning=[[gt.prototype._setValue_direct,gt.prototype._setValue_direct_setNeedsUpdate,
gt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_array,gt.prototype._setValue_array_setNeedsUpdate,gt.prototype._setValue_array_setMatrixWorldNeedsUpdate],
[gt.prototype._setValue_arrayElement,gt.prototype._setValue_arrayElement_setNeedsUpdate,gt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],
[gt.prototype._setValue_fromArray,gt.prototype._setValue_fromArray_setNeedsUpdate,gt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Tx=new Float32Array(1);var wx=new Ce;var Ex=new re;var Ax=new C,Cx=new C;var Rx=new C;var Px=new C,Ix=new Ce,Lx=new Ce;var zx=new C,Ux=new Me,Dx=new Me;var Nx=new C,Ox=new C,Bx=new C;var Fx=new C,kx=new qa;var Gx=new Gn;var Vx=new C;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}})),typeof window<"u"&&(window.__THREE__?
console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var ue=(n,e=1)=>{let t=new Me(n);return[t.r*e,t.g*e,t.b*e]},dt=new C,Dh=new Ce,J=(n=0,e=0,t=0,i=0,r=0,a=0,s=1)=>new Ce().compose(new C(n,e,t),new st().
setFromEuler(new bt(r,i,a,"YXZ")),new C(s,s,s)),Ye=class{constructor(){this.p=[],this.n=[],this.c=[],this.uv=[]}v3(e,t){return dt.set(...t),e&&dt.applyMatrix4(
e),[dt.x,dt.y,dt.z]}tri(e,t,i,r,a=r,s=r,o,l,c){if(!o){let h=t[0]-e[0],u=t[1]-e[1],p=t[2]-e[2],d=i[0]-e[0],m=i[1]-e[1],g=i[2]-e[2],f=[u*g-p*m,p*d-h*g,h*
m-u*d],v=Math.hypot(...f)||1;o=l=c=f.map(x=>x/v)}this.p.push(...e,...t,...i),this.n.push(...o,...l,...c),this.c.push(...r,...a,...s),this.uv.push(0,0,
0,0,0,0)}quad(e,t,i,r,a,s=a){this.tri(e,t,i,a,a,s),this.tri(e,i,r,a,s,s)}poli(e,t,i){let r=t.map(a=>this.v3(e,a));for(let a=1;a<r.length-1;a++)this.tri(
r[0],r[a],r[a+1],i)}box(e,t,i,r,a,{ao:s=.55,su:o=1.12,y0:l=0}={}){let c=t/2,h=r/2,u=a.map(f=>f*s),p=a.map(f=>f*o),d=(f,v,x)=>this.v3(e,[f,v,x]),m=l,g=l+
i;return this.quad(d(-c,m,h),d(c,m,h),d(c,g,h),d(-c,g,h),u,a),this.quad(d(c,m,-h),d(-c,m,-h),d(-c,g,-h),d(c,g,-h),u,a),this.quad(d(c,m,h),d(c,m,-h),d(
c,g,-h),d(c,g,h),u,a),this.quad(d(-c,m,-h),d(-c,m,h),d(-c,g,h),d(-c,g,-h),u,a),this.quad(d(-c,g,h),d(c,g,h),d(c,g,-h),d(-c,g,-h),p),this}cil(e,t,i,r,a,s,{
ao:o=.6,su:l=1.1,y0:c=0,tappo:h=!0}={}){let u=s.map(f=>f*o),p=s.map(f=>f*l),d=new Be().setFromMatrix4(e||Dh),m=(f,v,x)=>this.v3(e,[Math.cos(f)*v,x,Math.
sin(f)*v]),g=f=>(dt.set(Math.cos(f)*r,t-i,Math.sin(f)*r).applyMatrix3(d).normalize(),[dt.x,dt.y,dt.z]);for(let f=0;f<a;f++){let v=f/a*Math.PI*2,x=(f+1)/
a*Math.PI*2,_=m(v,t,c),y=m(x,t,c),b=m(x,i,c+r),M=m(v,i,c+r),S=g(v),P=g(x);this.tri(_,b,y,u,s,u,S,P,P),this.tri(_,M,b,u,s,s,S,S,P),h&&this.tri(this.v3(
e,[0,c+r,0]),b,M,p)}return this}sfera(e,t,i,r=14,{y:a=0,ao:s=.7}={}){let o=new Be().setFromMatrix4(e||Dh),l=Math.ceil(r*.6),c=(h,u)=>{let p=u/r*Math.PI*
2,d=h/l*Math.PI,m=[Math.sin(d)*Math.cos(p),Math.cos(d),Math.sin(d)*Math.sin(p)],g=i.map(f=>f*(s+(1-s)*(m[1]*.5+.5)));return dt.set(...m).applyMatrix3(
o).normalize(),[this.v3(e,[m[0]*t,m[1]*t+a,m[2]*t]),g,[dt.x,dt.y,dt.z]]};for(let h=0;h<l;h++)for(let u=0;u<r;u++){let p=c(h,u),d=c(h+1,u),m=c(h+1,u+1),
g=c(h,u+1);h&&this.tri(p[0],g[0],m[0],p[1],g[1],m[1],p[2],g[2],m[2]),h<l-1&&this.tri(p[0],m[0],d[0],p[1],m[1],d[1],p[2],m[2],d[2])}return this}prisma(e,t,i,r,{
fianco:a=r,ao:s=.6}={}){let o=i/2,l=Math.max(...t.map(p=>p[1])),c=Math.min(...t.map(p=>p[1])),h=(p,d)=>d.map(m=>m*G0(s,1.05,(p-c)/(l-c||1))),u=ni.triangulateShape(
t.map(p=>new re(...p)),[]);for(let p of u){let[d,m,g]=p.map(f=>t[f]);this.tri(this.v3(e,[d[0],d[1],o]),this.v3(e,[m[0],m[1],o]),this.v3(e,[g[0],g[1],o]),
h(d[1],a),h(m[1],a),h(g[1],a)),this.tri(this.v3(e,[g[0],g[1],-o]),this.v3(e,[m[0],m[1],-o]),this.v3(e,[d[0],d[1],-o]),h(g[1],a),h(m[1],a),h(d[1],a))}for(let p=0;p<
t.length;p++){let d=t[p],m=t[(p+1)%t.length],g=h(d[1],r),f=h(m[1],r),v=this.v3(e,[d[0],d[1],o]),x=this.v3(e,[d[0],d[1],-o]),_=this.v3(e,[m[0],m[1],-o]),
y=this.v3(e,[m[0],m[1],o]);this.tri(v,x,_,g,g,f),this.tri(v,_,y,g,f,f)}return this}geo(){let e=new ke;return e.setAttribute("position",new Se(this.p,3)),
e.setAttribute("normal",new Se(this.n,3)),e.setAttribute("color",new Se(this.c,3)),e}},G0=(n,e,t)=>n+(e-n)*t;function it(n,e,t,{srgb:i=!0,rep:r=!1,pix:a=!1}={}){
let s=document.createElement("canvas");s.width=n,s.height=e;let o=s.getContext("2d");t(o,n,e);let l=new go(s);return i&&(l.colorSpace=Xt),r&&(l.wrapS=
l.wrapT=zi),a?(l.magFilter=_n,l.minFilter=Fn,l.generateMipmaps=!1):l.anisotropy=8,l.ctx=o,l}var Io=5,Ct=n=>{Io=n},ce=()=>(Io=Math.imul(Io,1664525)+1013904223>>>
0,Io/4294967296);Ye.prototype.da=function(n,e,t,{ao:i=1,su:r=1}={}){let a=e.index?e.toNonIndexed():e,s=a.attributes.position,o=a.attributes.normal,l=new Be().
setFromMatrix4(n||Dh);e.computeBoundingBox();let c=e.boundingBox.min.y,h=e.boundingBox.max.y-c||1;for(let u=0;u<s.count;u++){dt.fromBufferAttribute(s,
u);let p=(dt.y-c)/h,d=typeof t=="function"?t(dt.x,dt.y,dt.z):t,m=i+(r-i)*p;n&&dt.applyMatrix4(n),this.p.push(dt.x,dt.y,dt.z),dt.fromBufferAttribute(o,
u).applyMatrix3(l).normalize(),this.n.push(dt.x,dt.y,dt.z),this.c.push(d[0]*m,d[1]*m,d[2]*m),this.uv.push(0,0)}return this};Ye.prototype.tornio=function(n,e,t,i,r){
return this.da(n,new hn(e.map(a=>new re(Math.max(1e-4,a[0]),a[1])),t),i,r)};function Nh(n){return it(128,128,(e,t,i)=>{let r=n==="cono"?null:n==="riga"?e.createLinearGradient(0,0,0,i):e.createRadialGradient(64,64,0,64,64,64);if(r)
n==="riga"?(r.addColorStop(0,"rgba(255,255,255,0)"),r.addColorStop(.5,"rgba(255,255,255,1)"),r.addColorStop(1,"rgba(255,255,255,0)")):(r.addColorStop(
0,"rgba(255,255,255,1)"),r.addColorStop(.35,"rgba(255,255,255,.45)"),r.addColorStop(1,"rgba(255,255,255,0)")),e.fillStyle=r,e.fillRect(0,0,t,i);else{let a=e.
createImageData(t,i);for(let s=0;s<i;s++)for(let o=0;o<t;o++){let l=o/t,c=(s/i-.5)*2,h=.16+.62*l,u=Math.max(0,1-(c/h)**2)*Math.max(0,1-l)**1.3*Math.min(
1,l*9),p=(s*t+o)*4;a.data[p]=a.data[p+1]=a.data[p+2]=255,a.data[p+3]=u*255}e.putImageData(a,0,0)}},{srgb:!1})}var ha=.016666666666666666,ua=24,Ge=(n,e,t)=>Math.max(e,Math.min(t,n)),ye=(n,e,t)=>n+(e-n)*t,Ee=n=>(n=Ge(n,0,1),n*n*(3-2*n)),Wn=(n,e)=>(n%e+e)%e,mp=(n,e)=>Math.
atan2(Math.sin(n-e),Math.cos(n-e)),da=n=>{let e=n>>>0;return()=>(e=Math.imul(e,1664525)+1013904223>>>0,e/4294967296)};function gp(n,e){let t=e.scena,i=new Ya,{P:r,N:a,LUNG:s}=e.T;i.background=new Me(t.sfondo),i.fog=new po(t.nebbia.colore,t.nebbia.gara[0],t.nebbia.gara[1]);
let o=new Ya;o.background=new Me(t.riflessi.fondo);for(let[p,d,m,g,f,v,x,_]of t.riflessi.luci){let y=new Ae(new vt(g,f,v),new Qe({color:new Me(x).multiplyScalar(
_)}));y.position.set(p,d,m),o.add(y)}let l=new ra(n);i.environment=l.fromScene(o,.03).texture,i.environmentIntensity=.55,l.dispose();let c={opaco:new ze(
{vertexColors:!0,roughness:.72,metalness:0}),lucido:new ze({vertexColors:!0,roughness:.24,metalness:.12}),cromo:new ze({vertexColors:!0,roughness:.16,
metalness:.9,envMap:i.environment,envMapIntensity:1.9}),luce:new Qe({vertexColors:!0})},h={S:i,C:e,mat:c,luci:{},FO:new Ye,FL:new Ye,FC:new Ye,FN:new Ye,
sfTondo:Nh("tondo")},u=Nh("riga");return h.metti=(p,d,{ombra:m=!0,riceve:g=!0}={})=>{let f=new Ae(p,d);return f.castShadow=m,f.receiveShadow=g,i.add(f),
f},h.alone=(p,d,m=u)=>new Qe({color:new Me(p),map:m,transparent:!0,opacity:d,blending:la,depthWrite:!1,side:rn,fog:!0}),h.serie=(p,d)=>{let m=[],g=Math.
round(e.T.sDi(p)/s*a),f=d>p?Math.round(e.T.sDi(d)/s*a):a+Math.round(e.T.sDi(d)/s*a);for(;g<=f;g++)m.push(g);return m},h.nastro=(p,d,m,g,f)=>{let v=[],
x=[],_=[];p.forEach((M,S)=>{let P=r[Wn(M,a)],U=(P.h??0)+g,B=typeof d=="function"?d(P):d;v.push(P.x+P.nx*(B-m),U,P.z+P.nz*(B-m),P.x+P.nx*(B+m),U,P.z+P.
nz*(B+m)),x.push(S*.1,0,S*.1,1),S&&_.push(S*2-2,S*2-1,S*2,S*2-1,S*2+1,S*2)});let y=new ke;y.setAttribute("position",new Se(v,3)),y.setAttribute("uv",new Se(
x,2)),y.setIndex(_);let b=new Ae(y,f);return b.renderOrder=2,i.add(b),b},h.chiudi=()=>{h.metti(h.FO.geo(),c.opaco),h.metti(h.FL.geo(),c.lucido),h.metti(
h.FC.geo(),c.cromo),h.metti(h.FN.geo(),c.luce,{ombra:!1,riceve:!1}),h.tri=["FO","FL","FC","FN"].map(p=>h[p].p.length/9|0)},h}var vp=.42;function xp(n){let e=n.length/3,t=[];for(let i of[1,-1])for(let r of[1,-1]){let a=9,s=-9,o=0;for(let l=0;l<e;l++){let c=n[l*3]*i,h=n[l*3+2]*
r;n[l*3+1]>.03||c<.12||h<.1||(a=Math.min(a,c),s=Math.max(s,c),o=Math.max(o,h))}t.push(s>0?{a:i*(a+s)/2,b:r*(o-.03)}:{a:i*.33,b:r*.24})}return t}function _p(n,e,t,i,r){
let a=Math.cos(i),s=Math.sin(i),o=r(e,t);return n.map(({a:l,b:c})=>{let h=r(e+a*l-s*c,t+s*l+a*c);return Math.abs(h-o)>vp?o:h})}function yp(n,e){let t=(n[0].
a+n[1].a-n[2].a-n[3].a)/2,i=(n[0].b-n[1].b+n[2].b-n[3].b)/2;return{bec:Ge(Math.atan2((e[0]+e[1]-e[2]-e[3])/2,t),-.7,.7),rol:Ge(-Math.atan2((e[0]-e[1]+
e[2]-e[3])/2,i),-.5,.5)}}function Mp(n,e,t,i,r,a,s,o){let l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),u=Math.sin(s),p=Math.cos(a),d=Math.sin(a),m=0;for(let{
a:g,b:f}of n){let v=g*h,x=g*u*d+f*p,_=o(e+l*v-c*x,i+c*v+l*x),y=_-(t+g*u*p-f*d);y>m&&_-t<vp&&(m=y)}return m}var Lo=new Map,V0=52;function H0(n){let e=new DataView(n);if(e.getUint32(0)!==1414812211)throw Error("modello non riconosciuto");let t=e.getUint32(4,!0),
i=[8,12,16].map(p=>e.getUint32(p,!0)),r=20,a=new Me,s=new Float32Array(t*3),o=new Float32Array(t*3),l=new Float32Array(t*3),c=new Float32Array(t*3);for(let p=0;p<
t;p++){let d=r+p*16;for(let f=0;f<3;f++)s[p*3+f]=e.getInt16(d+f*2,!0)/8192,o[p*3+f]=e.getInt8(d+6+f)/127,l[p*3+f]=e.getInt8(d+9+f)/127;let m=e.getUint8(
d+15),g=m===3?1.5:m===1?1.25:1.12;a.setRGB(e.getUint8(d+12)/255,e.getUint8(d+13)/255,e.getUint8(d+14)/255,Xt),c[p*3]=a.r*g,c[p*3+1]=a.g*g,c[p*3+2]=a.b*
g}let h=new ke;h.setAttribute("position",new ft(s,3)),h.setAttribute("normal",new ft(o,3)),h.setAttribute("liscia",new ft(l,3)),h.setAttribute("color",
new ft(c,3)),h.setIndex(new ft(new Uint16Array(n.slice(r+t*16)),1));let u=0;return i.forEach((p,d)=>{p&&h.addGroup(u,p,d),u+=p}),h.computeBoundingBox(),
h.computeBoundingSphere(),h}function Qa(n,e,t=""){if(!Lo.has(n)){let i=fetch(`${e}${n}.bin${t&&"?v="+t}`).then(r=>{if(!r.ok)throw Error(`auto ${n}: ${r.
status}`);return r.arrayBuffer()}).then(H0);i.catch(()=>Lo.delete(n)),Lo.set(n,i)}return Lo.get(n)}var W0=()=>it(64,64,n=>{let e=n.createRadialGradient(
32,32,0,32,32,32);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.55,"rgba(255,255,255,.85)"),e.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=
e,n.fillRect(0,0,64,64)},{srgb:!1});function X0(n){n.matAuto??(n.matAuto=[new ze({vertexColors:!0,roughness:.22,metalness:.18,envMap:n.S.environment,envMapIntensity:1.15}),
new ze({vertexColors:!0,roughness:.75}),new Qe({vertexColors:!0})]);for(let e of n.matAuto)Object.assign(e,{stencilWrite:!0,stencilFunc:ip,stencilZPass:tp});
n.contorno??(n.contorno=new tn({side:rn,stencilWrite:!0,stencilFunc:np,uniforms:{s:{value:.0016}},vertexShader:"attribute vec3 liscia;uniform float s;\
void main(){vec4 q=modelViewMatrix*vec4(position,1.);vec3 n=normalize(normalMatrix*liscia);q.xyz+=n*s*-q.z;q.xyz*=1.-.1/length(q.xyz);gl_Position=proj\
ectionMatrix*q;}",fragmentShader:"void main(){gl_FragColor=vec4(.009,.011,.03,1.);}"})),n.contornoForte??(n.contornoForte=n.contorno.clone()),n.matSagoma??
(n.matSagoma=new tn({uniforms:{c:{value:new Me(n.C.scena.freccia||"#5dffd0")}},vertexShader:"void main(){vec4 q=modelViewMatrix*vec4(position,1.);q.xy\
z*=1.-1./length(q.xyz);gl_Position=projectionMatrix*q;}",fragmentShader:"uniform vec3 c;void main(){gl_FragColor=vec4(c,.5);}",blending:Wd,depthFunc:Th,
depthWrite:!1})),n.matOmbra??(n.matOmbra=new Qe({map:W0(),color:"#1a0c08",transparent:!0,opacity:.62,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3}))}
var bp=(n,e,t)=>{let i=o=>o>.008856?Math.cbrt(o):7.787*o+.13793103448275862,r=i((n*.4124+e*.3576+t*.1805)/.95047),a=i(n*.2126+e*.7152+t*.0722),s=i((n*
.0193+e*.1192+t*.9505)/1.08883);return[116*a-16,500*(r-a),200*(a-s)]};function j0(n,e){let t=n.attributes.color,i=n.attributes.position,r=n.index,a=n.
groups[0]?.count??r.count,s=new Me(e),o=bp(s.r,s.g,s.b),l=new C,c=new C,h=new C,u=0,p=0;for(let d=0;d<a;d+=3){let[m,g,f]=[0,1,2].map(_=>r.getX(d+_));l.
fromBufferAttribute(i,m),c.fromBufferAttribute(i,g),h.fromBufferAttribute(i,f);let v=Math.max(0,c.sub(l).cross(h.sub(l)).y),x=bp(t.getX(m)*.88,t.getY(
m)*.88,t.getZ(m)*.88);u+=v*Math.hypot(x[0]-o[0],x[1]-o[1],x[2]-o[2]),p+=v}return u/(p||1)}function Sp(n,e,t=1){var h;X0(n);let i=new wt,r=new Ae(e,n.matAuto),
a=j0(e,n.strada||"#808080"),s=new Ae(e,a<V0?n.contornoForte:n.contorno);r.castShadow=!0,r.receiveShadow=!0;let o=new Ae(e,n.matSagoma);r.renderOrder=2,
s.renderOrder=2.5,o.renderOrder=1,o.visible=!1,i.add(r,s,o),r.onBeforeRender=s.onBeforeRender=(u,p,d,m,g)=>{g.stencilRef=t};let l=e.boundingBox,c=new Ae(
new ot((l.max.x-l.min.x)*1.5,(l.max.z-l.min.z)*1.62).rotateX(-Math.PI/2),n.matOmbra);return c.position.y=.022,c.renderOrder=3,i.add(c),i.userData={ombra:c,
sagoma:o,stacco:a,corpo:r,lungo:l.max.x-l.min.x,largo:l.max.z-l.min.z,alto:l.max.y,ruote:(h=e.userData).ruote??(h.ruote=xp(e.attributes.position.array))},
n.S.add(i),i}var Bi=new Ce,ri=new st,ur=new C,pa=new C,zo=new bt(0,0,0,"YXZ"),Tp=new C(1,1,1),Uo=new Me,q0=new C(1,0,0),dr=new Ce().makeScale(0,0,0),wp=(n,e=n.count)=>{
for(let t=0;t<e;t++)n.setMatrixAt(t,dr);return n.instanceMatrix.needsUpdate=!0,n};function Ep(n,{quota:e,tracce:t=null}={}){let{S:i}=n,r=(H,Q,he,le={})=>{
let E=new Cn(H,Q,he);return E.frustumCulled=!1,Object.assign(E,le),wp(E),i.add(E),E},a=200,s=Array.from({length:a},()=>({v:0})),o=r(new vt(.1,.1,.1),new Qe,
a),l=0,c=!1;for(let H=0;H<a;H++)o.setColorAt(H,Uo.set("#fff"));let h=(H,Q,he,le,E,w=4,A=4,L=1)=>{for(let I=0;I<le;I++){let z=s[l=(l+1)%a],T=Math.random()*
6.283,D=Math.random()*w;Object.assign(z,{x:H,y:Q,z:he,a:Math.cos(T)*D,b:A*(.4+Math.random()),c:Math.sin(T)*D,v:.55+Math.random()*.4,s:.6+Math.random()}),
o.setColorAt(l,Uo.set(E).multiplyScalar(L))}o.instanceColor.needsUpdate=!0},u=56,p=Array.from({length:u},()=>({t:1})),d=r(new vi(1,1),new ze({color:"#\
fffaf2",roughness:1,emissive:"#fff1de",emissiveIntensity:.28,transparent:!0,opacity:.8,depthWrite:!1}),u,{renderOrder:5}),m=0,g=!1,f=(H,Q,he,le,E,w=.2,A=.55)=>{
Object.assign(p[m=(m+1)%u],{x:H,y:Q,z:he,vx:le,vz:E,r:w*(.8+Math.random()*.5),t:0,d:A*(.8+Math.random()*.4)})},v=1300,x=r(new ot(.5,.11).rotateX(-Math.
PI/2),new Qe({transparent:!0,opacity:t?.opaco??.32,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),v,{renderOrder:1}),_=0;for(let H=0;H<v;H++)
x.setColorAt(H,Uo.set("#fff"));function y(H){let Q=H.aria||H.cade||Math.abs(H.speed)<20?null:t?.colore(H);if(!Q){H.tx=null;return}if(H.tx!=null&&Math.
hypot(H.rx-H.tx,H.rz-H.tz)<.4)return;let he=H.tx==null?H.ra:Math.atan2(H.rz-H.tz,H.rx-H.tx),le=H.tx==null;if(H.tx=H.rx,H.tz=H.rz,!le){for(let E of[.2,
-.2])for(let w of H.deriva>.12?[-.34]:[-.1]){let A=H.rx+Math.cos(H.ra)*w-Math.sin(H.ra)*E,L=H.rz+Math.sin(H.ra)*w+Math.cos(H.ra)*E;_=(_+1)%v,x.setMatrixAt(
_,Bi.compose(ur.set(A,e(A,L)+.025,L),ri.setFromEuler(zo.set(0,-he,0)),Tp)),x.setColorAt(_,Uo.set(Q))}x.instanceMatrix.needsUpdate=x.instanceColor.needsUpdate=
!0}}let b=new or(.1,1,9).rotateZ(Math.PI/2).translate(-.5,0,0),M=r(b,new Qe({color:new Me("#ff7a1e").multiplyScalar(1.7),transparent:!0,opacity:.92,depthWrite:!1}),
16,{renderOrder:5}),S=r(b,new Qe({color:new Me("#fff0a8").multiplyScalar(1.6)}),16,{renderOrder:6}),P=14,U=(()=>{let he=[0,.035,0],le=[];for(let w=1;w<=
5;w++)for(let A=0;A<40;A++){let L=A/40*6.2832,I=w/5,z=I*(1+.1*Math.sin(L*3+1)+.07*Math.sin(L*5+.4));he.push(Math.cos(L)*z,.035*Math.sqrt(Math.max(0,1-
I**5)),Math.sin(L)*z*.86);let T=1+(w-1)*40+A,D=1+(w-1)*40+(A+1)%40;w===1?le.push(0,D,T):le.push(T-40,D-40,T,D-40,D,T)}let E=new ke;return E.setAttribute(
"position",new Se(he,3)),E.setIndex(le),E.computeVertexNormals(),E})(),B=r(U,new Mn({color:"#14101c",roughness:.08,metalness:.25,clearcoat:1,clearcoatRoughness:.05,
iridescence:1,iridescenceIOR:1.6}),P,{renderOrder:1,receiveShadow:!0}),N=r(new lt(.035,.035,1,7).rotateZ(Math.PI/2).translate(.5,0,0),new ze({color:"#\
59636e",roughness:.35,metalness:.7}),8,{castShadow:!0}),O=new Ye;O.da(J(0,0,0),new lt(.11,.13,.16,10).rotateZ(Math.PI/2),ue("#f2b233"));for(let H of[0,
2.094,4.189]){let Q=new Ce().makeRotationX(H);O.da(Q.clone().multiply(J(.12,.1,0,0,0,.5)),new vt(.2,.05,.07),ue("#cfd6de")),O.da(Q.clone().multiply(J(
.26,.12,0,0,0,-.5)),new vt(.14,.045,.06),ue("#cfd6de"))}let F=r(O.geo(),new ze({vertexColors:!0,roughness:.3,metalness:.4}),8,{castShadow:!0}),k=H=>new ze(
{roughness:.28,metalness:.1,map:it(128,128,Q=>{Q.fillStyle="#ffe27a",Q.fillRect(0,0,128,128),Q.fillStyle=H,Q.fillRect(7,7,114,114),Q.fillStyle="rgba(2\
55,255,255,.14)",Q.fillRect(7,7,114,40),Q.font='900 84px "Arial Black",Impact,system-ui',Q.textAlign="center",Q.textBaseline="middle",Q.lineJoin="roun\
d",Q.lineWidth=16,Q.strokeStyle="#12264f",Q.strokeText("?",64,70),Q.fillStyle="#fff1b0",Q.fillText("?",64,70)})}),q=["#1478c8","#1a5fc0","#4fd4f2"].map(
k),X=[q[0],q[1],q[2],q[1],q[0],q[1]],te=new vt(.54,.54,.54),$=new Qe({map:n.sfTondo,color:"#1d3f8a",transparent:!0,opacity:.5,depthWrite:!1});for(let H of X)
H.emissive=new Me("#1b4f9a"),H.emissiveIntensity=.22;let ge=Array.from({length:6},()=>{let H=new wt,Q=new Ae(te,X),he=new Ae(new ot(1.1,.9).rotateX(-Math.
PI/2),$);return Q.castShadow=!0,he.renderOrder=3,H.add(Q,he),H.visible=!1,H.userData={m:Q,o:he,k:1,su:!0},i.add(H),H});function xe(H,Q,he){if(c||s.some(
A=>A.v>0)){c=!1;for(let A=0;A<a;A++){let L=s[A];L.v>0?(c=!0,L.v-=Q*1.4,L.b-=15*Q,L.x+=L.a*Q,L.y+=L.b*Q,L.z+=L.c*Q,o.setMatrixAt(A,Bi.compose(ur.set(L.
x,L.y,L.z),ri.setFromEuler(zo.set(L.v*9,L.v*7,0)),pa.setScalar(Math.max(.01,L.v)*L.s)))):o.setMatrixAt(A,dr)}o.instanceMatrix.needsUpdate=!0}if(g||p.some(
A=>A.t<1)){g=!1;for(let A=0;A<u;A++){let L=p[A];if(L.t<1){g=!0,L.t+=Q/L.d,L.x+=L.vx*Q,L.z+=L.vz*Q,L.y+=Q*.55;let I=Math.exp(-Q*3);L.vx*=I,L.vz*=I;let z=L.
r*(L.t<.35?Ee(L.t/.35):1-Ee((L.t-.35)/.65));d.setMatrixAt(A,z>.004?Bi.compose(ur.set(L.x,L.y+z*.5,L.z),ri.identity(),pa.set(z,z*.86,z)):dr)}else d.setMatrixAt(
A,dr)}d.instanceMatrix.needsUpdate=!0}let le=0,E=0;for(let A of H.cars){if(y(A),A.deriva>.16&&A.speed>95&&!A.aria&&!A.cade&&Q>0)for(A.fuma=(A.fuma||0)+
Q*(14+26*Ge(A.deriva,0,.7));A.fuma>1;){A.fuma--;let L=Math.random()>.5?.2:-.2,I=A.rx-Math.cos(A.ra)*.4-Math.sin(A.ra)*L,z=A.rz-Math.sin(A.ra)*.4+Math.
cos(A.ra)*L;f(I,A.rh+.05,z,A.vxu*.22+(Math.random()-.5),A.vzu*.22+(Math.random()-.5),.13+.16*Ge(A.deriva,0,.8),.5)}if(A.turbo>0&&le<8){let L=1+.25*Math.
sin(he*61+A.id),I=Ee(Math.min(1,A.turbo*5));for(let z of[.13,-.13]){let T=A.rx-Math.cos(A.ra)*A.lungo*.48-Math.sin(A.ra)*z,D=A.rz-Math.sin(A.ra)*A.lungo*
.48+Math.cos(A.ra)*z;ri.setFromEuler(zo.set(0,-A.ra,A.bec||0)),M.setMatrixAt(le*2+(z>0?0:1),Bi.compose(ur.set(T,A.rh+.2,D),ri,pa.set(.95*L*I,1.15,1.15))),
S.setMatrixAt(le*2+(z>0?0:1),Bi.compose(ur,ri,pa.set(.5*L*I,.62,.62)))}le++,Q>0&&Math.random()<.5&&f(A.rx-Math.cos(A.ra)*1.1,A.rh+.16,A.rz-Math.sin(A.
ra)*1.1,0,0,.12,.4)}if(A.preda&&E<8){let L=ur.set(A.rx+Math.cos(A.ra)*A.lungo*.46,A.rh+.24,A.rz+Math.sin(A.ra)*A.lungo*.46).clone(),I=pa.set(A.preda.rx-
Math.cos(A.preda.ra)*A.preda.lungo*.46,A.preda.rh+.24,A.preda.rz-Math.sin(A.preda.ra)*A.preda.lungo*.46).clone(),z=L.distanceTo(I);z>.05&&(ri.setFromUnitVectors(
q0,I.clone().sub(L).normalize()),N.setMatrixAt(E,Bi.compose(L,ri,new C(z,1,1))),F.setMatrixAt(E,Bi.compose(I,ri,Tp)),E++)}}for(let[A,L,I]of[[M,le*2,16],
[S,le*2,16],[N,E,8],[F,E,8]]){if(L||A.usati){for(let z=L;z<I;z++)A.setMatrixAt(z,dr);A.instanceMatrix.needsUpdate=!0}A.usati=L,A.visible=L>0}let w=Math.
min(P,H.olio.length);if(w||B.usati){for(let A=0;A<P;A++){let L=H.olio[A];if(A<w){let I=Math.min(Ee(L.eta/.22),Ee(L.resta/.8))*L.r;B.setMatrixAt(A,I>.01?
Bi.compose(ur.set(L.x,e(L.x,L.z)+.018,L.z),ri.setFromEuler(zo.set(0,L.fase,0)),pa.set(I,1,I)):dr)}else B.setMatrixAt(A,dr)}B.instanceMatrix.needsUpdate=
!0}B.usati=w,B.visible=w>0,ge.forEach((A,L)=>{let I=H.scatole[L],z=A.userData;if(A.visible=!!I,!I)return;let T=I.pronta;T&&!z.su&&(z.k=0),!T&&z.su&&Q>
0&&(h(I.x,.55,I.z,14,"#58d6f4",3.4,4,1.2),h(I.x,.55,I.z,8,"#ffe27a",3,4,1.2)),z.su=T,z.k=Ge(z.k+Q*4.5,0,1);let D=T?Ee(z.k):0,G=e(I.x,I.z);A.visible=D>
.01,A.position.set(I.x,G,I.z),z.m.position.y=.52+Math.sin(he*3.3+I.fase)*.07,z.m.rotation.y=he*1.9+I.fase,z.m.scale.setScalar(D*(1+.12*Math.sin(Math.PI*
D))),z.o.position.y=.03,z.o.scale.setScalar(D)})}function K(){for(let H of s)H.v=0;for(let H of p)H.t=1;c=g=!0,wp(x),_=0;for(let H of ge)H.userData.k=
1,H.userData.su=!0}return{schizzi:h,nuvola:f,anima:xe,azzera:K,mostra(H){for(let Q of[M,S,N,F,B])Q.visible=H;for(let Q of ge)Q.visible=H}}}function Ap({gradi:n=48,distanza:e=20,campo:t=31,avanti:i=2.2,molla:r=10,svolta:a=4,giu:s=1,massima:o=16}={}){let l={gradi:n,distanza:e,campo:t,giu:s,
x:0,z:0,px:0,pz:0,vx:0,vz:0,dx:1,dz:0},c=1-Math.exp(-ha*a);return l.posa=h=>{l.dx=Math.cos(h.a),l.dz=Math.sin(h.a),l.x=l.px=h.x/45+l.dx*i,l.z=l.pz=h.y/
45+l.dz*i,l.vx=l.vz=0},l.passo=h=>{l.px=l.x,l.pz=l.z,l.dx+=(Math.cos(h.a)-l.dx)*c,l.dz+=(Math.sin(h.a)-l.dz)*c,l.vx+=(r*r*(h.x/45+l.dx*i-l.x)-2*r*l.vx)*
ha,l.vz+=(r*r*(h.y/45+l.dz*i-l.z)-2*r*l.vz)*ha;let u=Math.hypot(l.vx,l.vz),p=h.svelta?40:o;u>p&&(l.vx*=p/u,l.vz*=p/u),l.x+=l.vx*ha,l.z+=l.vz*ha},l.dove=
h=>[ye(l.px,l.x,h),ye(l.pz,l.z,h)],l}var Cp=new Ce,Y0=new st,Z0=new bt,J0=new C,K0=new C,Rp=6,fa=(n,e=0,t=0,i=0,r=0,a=1)=>{Cp.compose(J0.set(n.x+e,n.y+t,n.z+i),Y0.setFromEuler(Z0.set(n.rx+
r,n.ry+r*.6,n.rz+r*.8,"YXZ")),K0.setScalar(Math.max(1e-4,n.s*a))),n.m.setMatrixAt(n.i,Cp),n.m.instanceMatrix.needsUpdate=!0};function Do(n,e,t,i,r=!0){
let a=new Cn(e,t,i.length),s=new Me;return a.castShadow=r,a.receiveShadow=!0,a.frustumCulled=!1,i.forEach((o,l)=>{Object.assign(o,{m:a,i:l,s:o.s||1,rx:o.
rx||0,ry:o.ry||0,rz:o.rz||0,t:-1,volo:null}),fa(o),a.setColorAt(l,s.set(o.c||"#ffffff").multiplyScalar(o.k||1))}),n.S.add(a),i}function No(n,e,t,i,r){
n.mossi=new Set,n.sponde=e,n.polvere=r,n.portaAperta=!1;for(let a of new Set(e.map(s=>s.tipo)))Do(n,t[a](),i,e.filter(s=>s.tipo===a))}var Pp=(n,e,t,i,r)=>{
Object.assign(e,{volo:0,dx:0,dy:.05,dz:0,vx:t,vz:r,vy:i,g:0}),n.mossi.add(e)};function Ip(n,e,t,i){for(let r of e.cordoli){let a=n.sponde[r.pezzo];if(!a||
a.via)continue;if(r.struscia){a.volo==null&&(a.t=0,a.f=.5,n.mossi.add(a));continue}let s=e.cars[r.auto],o=Math.hypot(r.vx,r.vz)||1,l=r.vx/o,c=r.vz/o,h=(a.
x-s.rx)*-c+(a.z-s.rz)*l,u=(Math.abs(h)<.06?a.i%2-.5:h)<0?-1:1,p=2.6+a.i%3*.6,d=o*1.15+.8;Pp(n,a,l*d-c*u*p,2+a.i*7%5*.3,c*d+l*u*p),i.schizzi(a.x,a.y+.15,
a.z,3,n.polvere,2.4,2.6)}for(let r of n.mossi){if(r.volo!=null){if(r.volo+=t,r.volo>Rp){if(r.via){n.mossi.delete(r);continue}let s=Math.min(1,(r.volo-
Rp)*4);fa(r,0,.3*(1-s),0,0,s),s>=1&&(r.volo=null,n.mossi.delete(r));continue}if(r.dy>0||r.vy>0)r.vy-=17*t,r.dy+=r.vy*t,r.dy<=0&&(r.dy=0,r.vy=r.vy<-1.6?
-r.vy*.36:0,r.vx*=.55,r.vz*=.55);else{let s=Math.exp(-t*5);r.vx*=s,r.vz*=s}r.dx+=r.vx*t,r.dz+=r.vz*t,r.g+=Math.hypot(r.vx,r.vz)*t*3,fa(r,r.dx,r.dy,r.dz,
r.g,Math.max(0,Math.min(1,(2.1-r.volo)*3)));continue}if(r.t+=t*2.8,r.t>=1){r.t=-1,fa(r),n.mossi.delete(r);continue}let a=Math.sin(Math.PI*r.t)*r.f;fa(
r,r.nx*.17*a,.34*a,r.nz*.17*a,Math.sin(r.t*13)*(1-r.t)*r.f*.4)}}function Lp(n,e,t){for(let i of n.sponde)if(i.porta&&!i.via){if(i.via=!0,i.volo!=null)
continue;let r=i.x-e,a=i.z-t,s=Math.hypot(r,a)||1,o=3.4+i.i*7%5*.5;Pp(n,i,r/s*o,4.4+i.i*3%4*.7,a/s*o+1)}}function zp(n){for(let e of n.sponde)(e.via||
n.mossi.has(e))&&(e.via=!1,e.t=-1,e.volo=null,fa(e));n.mossi.clear()}function Up(n,e,{radice:t="assets/palco3d/auto/",versione:i="",calmo:r=!1,qualita:a=2}={}){let s=n.scena,{P:o,N:l}=n.T,c=new uo({canvas:e,antialias:!1,
powerPreference:"high-performance"});c.shadowMap.enabled=!0,c.shadowMap.type=Hd,c.shadowMap.autoUpdate=!1,c.outputColorSpace=Oi,c.info.autoReset=!1;let h=gp(
c,n),u=h.S;h.strada=s.strada,s.costruisci(h),h.chiudi();let p=new wo(s.cielo[0],s.cielo[1],1),d=new Eo("#ffffff",2),m={lato:25,su:22,giu:20,...s.ombre};
d.castShadow=!0,d.shadow.mapSize.set(2048,2048),Object.assign(d.shadow.camera,{left:-m.lato,right:m.lato,top:m.su,bottom:-m.giu,near:5,far:m.lontano||
90}),d.shadow.bias=-6e-4,d.shadow.normalBias=.035,u.add(p,d,d.target);let g=new en(30,2,1,260),f={soglia:[.72,1.5],bagliore:[.62,.85],esposizione:1.02,
vignetta:.62,colore:1,...s.immagine},v=new ke;v.setAttribute("position",new Se([-1,-1,0,3,-1,0,-1,3,0],3));let x=new ia(-1,1,1,-1,0,1),_=new Ae(v);_.frustumCulled=
!1;let y=(se,me)=>new tn({vertexShader:"varying vec2 u;void main(){u=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"varying \
vec2 u;"+se,uniforms:me,depthTest:!1,depthWrite:!1}),b=y("uniform sampler2D t;uniform vec2 p,s;void main(){vec3 c=vec3(0.);for(int i=0;i<4;i++){vec2 o\
=vec2(float(i/2)*2.-1.,float(i-(i/2)*2)*2.-1.)*p;vec3 q=min(texture2D(t,u+o).rgb,vec3(6.));float l=max(q.r,max(q.g,q.b));c+=q*smoothstep(s.x,s.y,l);}g\
l_FragColor=vec4(c*.25,1.);}",{t:{value:null},p:{value:new re},s:{value:new re(...f.soglia)}}),M=y("uniform sampler2D t;uniform vec2 d;void main(){vec\
3 c=texture2D(t,u).rgb*.227;c+=(texture2D(t,u+d*1.385).rgb+texture2D(t,u-d*1.385).rgb)*.316;c+=(texture2D(t,u+d*3.231).rgb+texture2D(t,u-d*3.231).rgb)\
*.0703;gl_FragColor=vec4(c,1.);}",{t:{value:null},d:{value:new re}}),S=y("uniform sampler2D t,a,b;uniform float k,e,v0,sa;uniform vec2 bg;vec3 tono(ve\
c3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}void main(){vec3 c=texture2D(t,u).rgb+(texture2D(a,u).rgb*bg.x+texture2D(b,u).rgb*bg.\
y)*k;c=tono(c*e);c=max(vec3(0.),mix(vec3(dot(c,vec3(.3,.59,.11))),c,sa));vec2 v=u-.5;c*=1.-dot(v,v)*v0;c=mix(c*12.92,1.055*pow(max(c,0.),vec3(.41666))\
-.055,step(.0031308,c));gl_FragColor=vec4(c,1.);}",{t:{value:null},a:{value:null},b:{value:null},k:{value:1},e:{value:f.esposizione},v0:{value:f.vignetta},
sa:{value:f.colore},bg:{value:new re(...f.bagliore)}}),P={type:Ni,depthBuffer:!1,generateMipmaps:!1},U,B,N,O,F,k=a,q=0,X=0,te=-1,$=1;function ge(se=innerWidth,me=innerHeight){
if(se===q&&me===X&&k===te||se<2||me<2)return;q=se,X=me,te=k,$=Math.min(devicePixelRatio||1,[1,1.35,2][k]);let we=Math.round(se*$),Le=Math.round(me*$);
c.setPixelRatio(1),c.setSize(we,Le,!1);for(let de of[U,B,N,O,F])de?.dispose();U=new yn(we,Le,{type:P.type,samples:k?4:0,stencilBuffer:!0}),c.setRenderTarget(
U);let Ie=c.getContext();P.type===Ni&&Ie.checkFramebufferStatus(Ie.FRAMEBUFFER)!==Ie.FRAMEBUFFER_COMPLETE&&(P.type=ii,U.dispose(),U=new yn(we,Le,{samples:k?
4:0,stencilBuffer:!0}));let _e=de=>new yn(Math.max(8,we/de|0),Math.max(8,Le/de|0),P);B=_e(4),N=_e(4),O=_e(10),F=_e(10),g.aspect=se/me}let xe=(se,me)=>{
_.material=se,c.setRenderTarget(me),c.render(_,x)},K=[],H=Ep(h,{quota:n.terreno,tracce:s.tracce});async function Q(se){let me=await Promise.all(se.map(
we=>Qa(we,t,i)));for(let we of K)u.remove(we);return K.length=0,me.forEach((we,Le)=>K.push(Sp(h,we,Le+1))),s.prepara?.(ee),!0}let he=new Ae(new or(.17,
.34,4),new Qe({color:new Me(s.freccia||"#5dffd0").multiplyScalar(1.5)}));he.rotation.x=Math.PI,u.add(he);let le=Ap(n.telecamera),E={x:o[0].x,z:o[0].z},
w={...s.luci[0],da:[...s.luci[0].da]},A=new Me(s.luci[0].colore),L=new Me,I=new Me,z=new C,T=new C,D=new C,G=1,ne=0;function V(se,me){let we=s.luci.length-
1,Le=Ge(se,0,1)*we,Ie=Math.min(we,Math.floor(Le)),_e=s.luci[Ie],de=s.luci[Math.min(we,Ie+1)],We=Le-Ie,Ue=me<0?1:1-Math.exp(-me*1.6);for(let pe in _e)typeof _e[pe]==
"number"&&(w[pe]=ye(w[pe],ye(_e[pe],de[pe],We),Ue));for(let pe=0;pe<3;pe++)w.da[pe]=ye(w.da[pe],ye(_e.da[pe],de.da[pe],We),Ue);A.lerp(L.set(_e.colore).
lerp(I.set(de.colore),We),Ue)}function ie(se,me,we){let[Le,Ie]=le.dove(we);E.x=Le,E.z=Ie+le.giu,G=se.pano;let _e=g.aspect,de=le.gradi*Math.PI/180,We=le.
distanza,Ue=[E.x,Math.sin(de)*We,E.z+Math.cos(de)*We,E.x,.3,E.z-.2,le.campo],pe=s.pano.largo;if(G>0){let Jt=pe.angolo+(r?0:Math.sin(ne*.11)*(pe.oscilla??
.2)),Ln=[pe.centro[0]+Math.sin(Jt)*pe.raggio,pe.quota,pe.centro[1]+Math.cos(Jt)*pe.raggio,...pe.guarda,pe.campo];for(let W=0;W<7;W++)Ue[W]=ye(Ue[W],Ln[W],
G)}ee.vista&&Ue.splice(0,7,...ee.vista),g.position.set(Ue[0],Ue[1],Ue[2]),g.lookAt(Ue[3],Ue[4],Ue[5]),g.fov=Ue[6],G>0&&se.sposta?g.setViewOffset(1e3,1e3/
_e,se.sposta[0]*G,se.sposta[1]/_e*G,1e3,1e3/_e):g.clearViewOffset(),g.updateProjectionMatrix();let Oe=s.nebbia;u.fog.near=ye(Oe.gara[0],Oe.pano[0],G),
u.fog.far=ye(Oe.gara[1],Oe.pano[1],G),V(se.avanzata,me);let Ze=d.shadow.camera,Ft=s.ombre?.pano?ye(1,s.ombre.pano,G):1;Ze.k!==Ft&&(Ze.k=Ft,Ze.left=-m.
lato*Ft,Ze.right=m.lato*Ft,Ze.top=m.su*Ft,Ze.bottom=-m.giu*Ft,Ze.updateProjectionMatrix()),d.target.position.set(ye(E.x,pe.centro[0],G),0,ye(E.z-2,pe.
centro[1],G)),D.set(w.da[0],w.da[1],w.da[2]+2).normalize(),z.set(0,1,0).cross(D).normalize(),T.copy(D).cross(z);let ln=d.target.position,Ut=2*m.lato*Ft/
2048;ln.addScaledVector(z,-Wn(ln.dot(z),Ut)).addScaledVector(T,-Wn(ln.dot(T),Ut)),d.position.copy(ln),d.position.x+=w.da[0],d.position.y+=w.da[1],d.position.
z+=2+w.da[2],p.intensity=w.cielo,d.intensity=w.sole,d.color.copy(A),u.environmentIntensity=w.ambiente,s.accendi?.(h,w)}let ee={R:c,S:u,W:h,cam:g,cv:E,
C:n,corpi:K,freccia:he,E:H,schizzi:H.schizzi,nuvola:H.nuvola,tele:le,vicinoA(se,me){return Math.max(0,1-Math.hypot(se-E.x,me-E.z)/20)}};function oe(se,me,we=1){
ne+=me,ge();let Le=ne;se.cars.forEach((de,We)=>{let Ue=K[We];if(!Ue)return;de.lungo=Ue.userData.lungo;let pe=Ue.userData.ruote,Oe=n.stato.suolo?(Jt,Ln)=>n.
stato.suolo(Jt,Ln,de,se):n.terreno,Ze=de.aTerra||de.appoggiata,Ft=Ze?yp(pe,_p(pe,de.rx,de.rz,de.ra,Oe)):{bec:de.pend||0,rol:de.piega||0};de.bec=ye(de.
bec||0,Ft.bec,1-Math.exp(-me*14)),de.rol=ye(de.rol||0,Ft.rol-de.sterzo*Ge(de.speed/300,0,1)*.07+(de.scuote||0),1-Math.exp(-me*12));let ln=de.sotto||de.
via?0:Mp(pe,de.rx,de.rh,de.rz,de.ra,de.rol,de.bec,Oe),Ut=de.su||0;de.su=me>0?ln>Ut?Math.min(ln,Ut+9*me):Math.max(ln,Ut-2.4*me):ln,Ue.position.set(de.rx,
de.rh+de.su+.014,de.rz),Ue.rotation.set(de.rol,-de.ra,de.bec,"YXZ"),Ue.visible=!de.via&&!(de.grazia>0&&(Le*12|0)%2),Ue.userData.ombra.visible=de.aTerra&&
!de.cade,Ue.userData.sagoma.visible=We===se.io&&!de.dentro&&!de.cade&&se.pano<.5}),ie(se,me,we),s.anima?.(h,se,me,Le,ee),h.sponde&&Ip(h,se,me,ee),H.anima(
se,me,Le);let Ie=se.cars[se.io];Ie&&(he.position.set(Ie.rx,Ie.rh+1.55+Math.sin(Le*5)*.08,Ie.rz),he.rotation.y=Le*2.4),he.visible=!!Ie&&se.pano<.6&&!Ie.
via,c.info.reset(),c.shadowMap.needsUpdate=!0,c.setRenderTarget(U),c.render(u,g);let _e=k?1:0;if(_e){b.uniforms.t.value=U.texture,b.uniforms.p.value.set(
1/U.width,1/U.height),xe(b,B);let de=(We,Ue,pe,Oe)=>{M.uniforms.t.value=We.texture,M.uniforms.d.value.set(pe/We.width,Oe/We.height),xe(M,Ue)};de(B,N,1,
0),de(N,B,0,1),de(B,O,1.4,0),de(O,F,0,1),de(F,O,1.5,0),de(O,F,0,1.5)}S.uniforms.t.value=U.texture,S.uniforms.a.value=B.texture,S.uniforms.b.value=F.texture,
S.uniforms.k.value=_e*.95,xe(S,null)}function be(se){H.azzera(),h.sponde&&zp(h),le.posa(se),s.nuova?.(ee),V(0,-1)}return{app:ee,R:c,cam:g,tele:le,corpi:K,
schiera:Q,disegna:oe,misura:ge,nuovaGara:be,get qualita(){return k},set qualita(se){k=Ge(se,0,2)},get dpr(){return $},conto(){return{chiamate:c.info.render.
calls,triangoli:c.info.render.triangles,geometrie:c.info.memory.geometries,trame:c.info.memory.textures}},chiudi(){for(let se of[U,B,N,O,F])se?.dispose();
c.dispose(),c.forceContextLoss()}}}var Dp=globalThis.TTRCore;function Np(n){let e=n.stato,t={cars:[],io:0,aperta:!0,mossa:1,avanzata:0,pano:1,olio:[],scatole:[],cordoli:[],partita:!1,t:0},
i=null;function r(o){i=o;let l=da(1+Math.floor((o.time||0)*997)+o.cars.length*13);Object.assign(t,{aperta:!0,mossa:1,avanzata:0,pano:1,partita:!1,t:0}),
t.io=Math.max(0,o.cars.indexOf(o.player)),t.cordoli.length=0,t.cars=o.cars.map((c,h)=>({id:h,modello:c.profile.id,c,rx:c.x/45,rz:c.y/45,ra:c.a,rh:0,vz:0,
sh:0,sv:0,prima:{},lungo:(c.length||45)/45,deriva:0,speed:0,sterzo:0})),e.nuova(t,o,l)}function a(o,l,c){o!==i&&r(o),t.t+=c,t.partita=o.countdown<=0;let h=o.
regole3d,u=o.player;t.primo=Math.max(...o.cars.map(d=>Dp.racePosition(d))),t.avanzata=Ge((u.done?3:Dp.racePosition(u))/3,0,1),t.via=o.countdown>0?o.countdown:
performance.now()<(o.startGreenUntil||0)?0:null;let p=o.finished||u.done?null:o.countdown>0?Ee((o.countdown-.55)/2.45):0;p!=null?(t.pano=p,t.fineDa=0):
(t.fineDa=(t.fineDa||0)+c,t.pano=Ee((t.fineDa-.5)/3.2)),t.aperta=h?h.aperto:!0,t.mossa=h?h.mossa==null?null:Ge((o.time-h.mossa)/h.durata,0,1):1,e.quadro(
t,o,c),o.cars.forEach((d,m)=>s(t.cars[m],d,l(d),c));for(let d of t.cars){let m=d.c.claw>0&&d.c.clawTarget;d.preda=m?t.cars[o.cars.indexOf(m)]:null}c>0&&
e.mobili?.(t,Math.min(c,.05)),t.olio=o.oils.filter(d=>d.owner!==-1).slice(-14).map(d=>(d.nata3d??(d.nata3d=o.time),{x:d.x/45,z:d.y/45,r:d.r/45,fase:d.
phase||0,resta:Math.max(0,d.t),eta:o.time-d.nata3d+.02})),t.scatole=o.pickups.map(d=>({x:d.x/45,z:d.y/45,fase:d.phase||0,pronta:!(d.cool>0)})),t.cordoli=
h?h.colpi.splice(0):[];for(let d of t.cordoli){let m=t.cars[d.auto];m&&!d.struscia&&(m.sv=Math.max(m.sv,1.2+1.1*Ge(d.forza/260,0,1)),m.scossa=.22,m.latoScossa=
d.lato)}return t}function s(o,l,c,h){let u=c.x/45,p=c.y/45,d=o.prima,m=l.jumpTotal||1.13,g=c.jump>0;Object.assign(o,{rx:u,rz:p,ra:c.a,speed:l.speed,sterzo:l.
steer||0,grazia:l.respawnGrace||0,turbo:l.boost||0,via:!!l.eliminated,aria:g,inAlto:g,cade:!1,dentro:!1,sotto:!1,appoggiata:!1,lama:!1,pend:null,piega:0});
let f=-Math.sin(l.a)*(l.skidVX||0)+Math.cos(l.a)*(l.skidVY||0);o.vxu=(Math.cos(l.a)*l.speed+(l.hitVX||0)+(l.skidVX||0))/45,o.vzu=(Math.sin(l.a)*l.speed+
(l.hitVY||0)+(l.skidVY||0))/45,o.deriva=Math.abs(Math.atan2(f,Math.max(60,Math.abs(l.speed))));let v=n.terreno(u,p),x={vola:g,tot:m,u:g?Ge(1-c.jump/m,
0,1):0,terra:v};o.volo=x.u,o.durataVolo=m;let _=e.quota(o,l,c,x,t),y=!g&&!o.inAlto&&!o.cade&&!o.dentro,b=Math.hypot(u-(d.x??u),p-(d.z??p))>1.5;d.x=u,d.
z=p,y&&d.libera&&!b&&_<o.rh-o.sh-.001?(o.giu=(o.giu||0)+ua*h,_=Math.max(_,o.rh-o.sh-o.giu*h)):o.giu=0,d.libera=y,o.sv-=20*h,o.sh=Math.max(0,o.sh+o.sv*
h),o.sh<=0&&(o.sv=Math.max(0,o.sv)),y&&(_+=o.sh),o.scossa=Math.max(0,(o.scossa||0)-h),o.scuote=o.scossa>0?Math.sin(t.t*46)*.13*o.scossa/.22:0;let M=h>
0?Ge((_-o.rh)/h,-9,9):0;o.vz=ye(o.vz,M,.4),o.aTerra=y,o.pend??(o.pend=g?o.vz>0?Math.min(.34,o.vz*.05):Math.max(-.24,o.vz*.045)*Ee((_-v-.12)/.9):0),o.atterra=
d.aria&&!o.aria,o.rh=_,d.lama=o.lama,d.aria=o.aria}return{g:t,nuova:r,quadro:a}}function es(n,{punti:e=1400,chiuso:t=!0}={}){let i=n.length,r=t?i:i-1,a=(y,b)=>n[t?Wn(y,i):Ge(y,0,i-1)][b],s=(y,b,M,S,P)=>.5*(2*b+(M-y)*P+(2*y-5*b+4*M-
S)*P*P+(3*b-y-3*M+S)*P*P*P),o=(y,b)=>{let M=Math.floor(y),S=y-M;return s(a(M-1,b),a(M,b),a(M+1,b),a(M+2,b),S)},l=[];for(let y=0;y<r;y++)for(let b=0;b<
12;b++){let M=y+b/12;l.push({f:M,x:o(M,0),z:o(M,1),w:o(M,2)})}t||l.push({f:r,x:n[i-1][0],z:n[i-1][1],w:n[i-1][2]});let c=l.length,h=[0],u=t?c:c-1;for(let y=1;y<=
u;y++){let b=l[y-1],M=l[y%c];h.push(h[y-1]+Math.hypot(M.x-b.x,M.z-b.z))}let p=h.at(-1),d=e,m=[],g=0;for(let y=0;y<d;y++){let b=t?p*y/d:p*y/(d-1);for(;g<
u-1&&h[g+1]<b;)g++;let M=l[g],S=l[(g+1)%c],P=(b-h[g])/(h[g+1]-h[g]);m.push({s:b,i:y,f:ye(M.f,g+1===c?i:S.f,P),x:ye(M.x,S.x,P),z:ye(M.z,S.z,P),w:ye(M.w,
S.w,P)})}let f=y=>m[t?Wn(y,d):Ge(y,0,d-1)],v=p/(t?d:d-1);for(let y of m){let b=f(y.i-2),M=f(y.i+2);y.a=Math.atan2(M.z-b.z,M.x-b.x),y.nx=-Math.sin(y.a),
y.nz=Math.cos(y.a)}for(let y of m)y.k=mp(f(y.i+6).a,f(y.i-6).a)/(12*v);let x=y=>{let b=0,M=d-1;for(;b<M;){let S=b+M>>1;m[S].f<y?b=S+1:M=S}return m[b].
s};return{P:m,N:d,M:i,LUNG:p,passo:v,chiuso:t,sDi:x,iDi:y=>t?Math.round(x(y)/p*d)%d:Math.round(x(y)/v)}}var Bo=globalThis.TTRCore,$0=Bo.COURSE_Y_SHIFT,Bh=129/45,Q0=Bo.routeAnchors.map(([n,e])=>[n/45,(e+$0)/45,Bh]),Fo=es(Q0),{P:dn,N:pr}=Fo;for(let n of dn){
let e=2*Bh;for(let t of dn){let i=Wn(n.i-t.i,pr);Math.min(i,pr-i)*Fo.passo>9&&(e=Math.min(e,Math.hypot(n.x-t.x,n.z-t.z)))}n.w=Math.min(Bh,e/2-.03)}var ga=n=>dn[Math.
round(n*pr)%pr],Fh=(n,e)=>{let t=ga(n);return{x:t.x+t.nx*e,z:t.z+t.nz*e,a:t.a,i:t.i}},Sn=n=>n/45,xi={x:38,z:20.45,r:1.22};function nt(n,e){let t=.16*Math.
sin((n-12)*.52)**2*Ee((n-12)/4)*Ee((33-n)/4)*Ee((e-23)/2)*Ee((30.5-e)/1.3),i=Math.hypot(n-37.6,e-20),r=Ee((n-37.4)/5);return t+=.85*Ee((i-6.6)/3.2)*Ee(
(14-i)/3)*r,t}var Fi=(n,e,t)=>{let i=e-n.a.x,r=t-n.a.z;return{u:i*n.dir[0]+r*n.dir[1],v:-i*n.dir[1]+r*n.dir[0]}},is=(n,e,t)=>({x:n.a.x+n.dir[0]*e-n.dir[1]*
t,z:n.a.z+n.dir[1]*e+n.dir[0]*t}),bn={x:29.672,z:3.205},jn={x:12.13,z:5.26},ai=Math.hypot(jn.x-bn.x,jn.z-bn.z),Re={a:bn,b:jn,lungo:ai,dir:[(jn.x-bn.x)/
ai,(jn.z-bn.z)/ai],alto:1.33,mezza:1.24,fetta:ai*.15,da:ai*.345,fino:ai*.85},ko=es([[33.6,4.75,1.9],[31.7,3.75,1.6],[bn.x,bn.z,1.3],[ye(bn.x,jn.x,.33),
ye(bn.z,jn.z,.33),1.24],[ye(bn.x,jn.x,.67),ye(bn.z,jn.z,.67),1.24],[jn.x,jn.z,1.35],[10.3,5.95,1.8],[8.5,7.2,2.1]],{punti:260,chiuso:!1}),b_=(()=>{let n=Re.
mezza,e=Re.da+n*.92,t=Re.fino-n*.92,i=Math.ceil((t-e)/.9);return Array.from({length:i+1},(r,a)=>({x:bn.x+Re.dir[0]*ye(e,t,a/i),z:bn.z+Re.dir[1]*ye(e,t,
a/i),r:n}))})(),Go=n=>n<Re.fetta?Re.alto*n/Re.fetta:n<Re.da?null:Re.alto*Ge((ai-n)/(ai-Re.fino),0,1);for(let n of ko.P){let{u:e}=Fi(Re,n.x,n.z);n.h=e>
0&&e<ai?Go(e)??Re.alto:0,n.bordo=e>.35&&e<ai-.4?"cordolo":"libero"}var ev=ko.P.filter(n=>n.bordo==="libero"),kp=(n,e,t=0)=>ev.some(i=>Math.hypot(i.x-n,
i.z-e)<i.w+t),si=ga(.747),Oh=[Math.cos(si.a),Math.sin(si.a)],qn={p:.747,a:{x:si.x+si.nx*Sn(23.6)-Oh[0]*.62,z:si.z+si.nz*Sn(23.6)-Oh[1]*.62},dir:Oh,lungo:1.2,
largo:Sn(102.4),alto:.34,manico:1.5},ts=ga(.7595),kh={x:ts.x+ts.nx*Sn(32),z:ts.z+ts.nz*Sn(32),a:ts.a,rx:1.62,rz:2.16,collo:{x:17.95,z:10.95,r:.62}},Yt=kh,
Op=Math.atan2(Yt.collo.z-Yt.z,Yt.collo.x-Yt.x),tv=Math.hypot(Yt.collo.z-Yt.z,Yt.collo.x-Yt.x);function Gh(n){let e=n-Yt.a,t=1/Math.hypot(Math.cos(e)/Yt.
rx,Math.sin(e)/Yt.rz),i=Math.atan2(Math.sin(n-Op),Math.cos(n-Op));return Math.max(t*(1+.07*Math.sin(n*3+1)+.05*Math.sin(n*5)),Math.abs(i)<1.2?Math.min(
tv,Yt.collo.r/Math.max(.02,Math.abs(Math.sin(i)))):0)}var ki=(n,e,t=0)=>Math.hypot(n-Yt.x,e-Yt.z)<Gh(Math.atan2(e-Yt.z,n-Yt.x))+t,Yn={...Fh(.437,.55),
r:.74,alto:.27},Bp=Bo.trackPoint(.46),Fp=Bo.trackPoint(.64),ns=[[Bp.x,Bp.y],[1440,505],[1410,426],[1370,362],[1330,335],[1290,320],[1225,315],[Fp.x,Fp.
y]].map(([n,e])=>[Sn(n),Sn(e)]),nv=(n,e)=>{let t=1e9;for(let i=1;i<ns.length;i++){let[r,a]=ns[i-1],[s,o]=ns[i],l=s-r,c=o-a,h=Ge(((n-r)*l+(e-a)*c)/(l*l+
c*c),0,1);t=Math.min(t,Math.hypot(n-r-l*h,e-a-c*h))}return t},Gp=(n,e,t=0)=>nv(n,e)<2.02+t&&e<11.4&&e>7&&n>29.2;function rs(n,e){let t=nt(n,e),i=Fi(qn,
n,e);i.u>=0&&i.u<=qn.lungo&&i.v>=0&&i.v<=qn.largo&&(t+=qn.alto*i.u/qn.lungo);let r=Math.hypot(n-Yn.x,e-Yn.z)/Yn.r;return r<1&&(t+=Yn.alto*(1-r*r)),t}for(let n of dn)
n.h=rs(n.x,n.z);var S_=[[.036,-57],[.05,-54],[.065,-50]].map(([n,e])=>({p:n,...Fh(n,Sn(e)),rx:Sn(98.9),rz:Sn(52.9)})),T_=[.22,.39,.91].flatMap(n=>[-1,
1].map(e=>({p:n,...Fh(n,e*Sn(57.6)),rx:Sn(72),rz:Sn(38.4),lato:e}))),_i={x:12.6,z:19.4,r:2.6},Vo={x:21.2,z:20.4,r:2.35},Gi={x:16.75,z:22,r:.92},un={x:18.55,
z:9.65,r:1.02,dir:[-.42,.907]},pn={x:30.6,z:-2.9,w:6.4,d:3.4,h:4.3},fr={x:3.4,z:-.4,r:3.5},Vh={x:9.9,z:13.1,r:1.2},Ho={x:28.3,z:10.35,r:.95},mr={x:34.35,
z:8.72,r:.55},gr={x:45.3,z:10.4,r:1.6},Wo={x:46.7,z:25.6,r:1.2},Xo={x:45.4,z:4.2,r:2.9},Oo={x:43.6,z:-2.4,r:1.3},jo={x:37.4,z:-1.8,r:1.8},Hh={x:49.2,z:.6,
r:1.6},Wh={x:49.4,z:-3.6,r:1.9},qo={x:36.4,z:1.1,r:1.3},Yo={x:20.4,z:-1.9,r:2.1},Xh=[[2.2,17.9,.98],[24.7,19.8,.7],[16.6,19.2,.7],[13.3,1.2,1.05],[10.4,
.1,.95],[2.6,30,1],[44.6,28.9,.9]].map(([n,e,t])=>({x:n,z:e,r:t})),jh=[12.3,13.6,14.9].map(n=>({x:n,z:23,r:.42})),ma=dn[0],Zo=[1,-1].map(n=>({x:ma.x+ma.
nx*n*(ma.w+.9),z:ma.z+ma.nz*n*(ma.w+.9),r:.72,lato:n})),Xn=(n,...e)=>e.map(t=>({x:t.x,z:t.z,r:t.r,tipo:n})),as=[...Xn("tazza",xi,fr),...Xn("scodella",
_i),...Xn("piatto",Vo,Xo),...Xn("lattiera",Gi),...Xn("uovo",...jh),...Xn("macaron",...Zo),...Xn("biscotto",...Xh),...Xn("vaso",{...un,r:1},{x:un.x-un.
dir[0]*1.1,z:un.z-un.dir[1]*1.1,r:1}),...[3.1,3.35,3.6].map(n=>({x:si.x+si.nx*n,z:si.z+si.nz*n,r:.22,tipo:"manico"})),...Xn("barattolo",Yo,Vh,Ho,mr,gr,
Wo,jo,Hh,Wh,qo),...Xn("scatola",...[-2.4,0,2.4].map(n=>({...Oo,x:Oo.x+n}))),...Xn("tostapane",...[-1.8,0,1.8].map(n=>({x:pn.x+n,z:pn.z,r:1.7})))];var Jo={x0:-1.8,x1:51.6,z0:-5.8,z1:34},qh=()=>it(512,512,n=>{n.fillStyle="#fff4e2",n.fillRect(0,0,512,512),n.fillStyle="rgba(234,112,98,.37)",n.fillRect(
0,0,256,512),n.fillRect(0,0,512,256);for(let e=0;e<512;e+=4)n.fillStyle=e%8?"rgba(255,255,255,.10)":"rgba(110,20,20,.055)",n.fillRect(e,0,2,512),n.fillRect(
0,e,512,2);n.strokeStyle="rgba(190,60,56,.26)",n.lineWidth=3;for(let e of[10,246])n.strokeRect(e,-9,0,530),n.strokeRect(-9,e,530,0)},{rep:!0}),Vp=()=>it(
512,512,n=>{Ct(4);for(let e=0;e<4;e++){let t=e*128,i=["#b9743c","#c17c42","#ad6a35","#bd7840"][e];n.fillStyle=i,n.fillRect(0,t,512,128);for(let r=0;r<
46;r++){let a=t+ce()*128,s=.6+ce()*2;n.fillStyle=ce()>.5?"rgba(80,36,10,.16)":"rgba(255,214,150,.12)",n.beginPath(),n.moveTo(0,a);for(let o=0;o<=512;o+=
32)n.lineTo(o,a+Math.sin(o/80+r)*3);for(let o=512;o>=0;o-=32)n.lineTo(o,a+s+Math.sin(o/80+r)*3);n.fill()}n.fillStyle="rgba(50,20,5,.55)",n.fillRect(0,
t,512,3),n.fillStyle="rgba(255,220,170,.25)",n.fillRect(0,t+3,512,2),n.fillStyle="rgba(50,20,5,.5)",n.fillRect(e*197%512,t,3,128)}},{rep:!0}),Hp=()=>it(
256,256,n=>{Ct(8);let e=n.createImageData(256,256);for(let t=0;t<65536;t++){let i=ce()*255,r=ce()>.86?255:90+ce()*90;e.data.set([i,r,0,255],t*4)}n.putImageData(
e,0,0)},{rep:!0,srgb:!1}),Wp=()=>it(1024,764,(n,e,t)=>{let i=Jo,r=e/(i.x1-i.x0),a=t/(i.z1-i.z0),s=g=>(g-i.x0)*r,o=g=>(g-i.z0)*a,l=g=>g*g*(3-2*g);n.fillStyle=
"#000",n.fillRect(0,0,e,t);let c=(g,f,v)=>{n.globalCompositeOperation="lighten";let x=g.length;for(let _=0;_<8;_++){n.fillStyle=`rgb(${Math.round(v*l(
(_+1)/8))},0,0)`,n.beginPath();let y=(b,M)=>{let S=g[b],P=Math.max(.1,S.w+.25-_*.12)*M;return[s(S.x+S.nx*P),o(S.z+S.nz*P)]};for(let b=0;b<x-(f?0:1);b++){
let M=(b+1)%x;n.moveTo(...y(b,1)),n.lineTo(...y(M,1)),n.lineTo(...y(M,-1)),n.lineTo(...y(b,-1)),n.closePath()}n.fill("nonzero")}},h=ko.P.filter(g=>g.bordo===
"libero");c(dn,!0,235),c(h.filter(g=>g.i<110),!1,220),c(h.filter(g=>g.i>110),!1,220),c(ns.slice(1,6).map(([g,f],v,x)=>{let _=x[Math.max(0,v-1)],y=x[Math.
min(x.length-1,v+1)],b=y[0]-_[0],M=y[1]-_[1],S=Math.hypot(b,M);return{x:g,z:f,nx:-M/S,nz:b/S,w:1.75}}),!1,235),n.globalCompositeOperation="lighter";for(let[
g,f]of[[7,9],[4,11],[2,12]]){n.strokeStyle=`rgb(0,0,${f})`,n.lineWidth=g;for(let v of[-.9,.15,1.1])n.beginPath(),dn.forEach((x,_)=>{let y=v+Math.sin(x.
f*1.7)*.5,b=s(x.x+x.nx*y),M=o(x.z+x.nz*y);_?n.lineTo(b,M):n.moveTo(b,M)}),n.stroke()}let u=(g,f,v,x=190,_=1.34)=>{let y=n.createRadialGradient(s(g),o(
f),v*r*.55,s(g),o(f),v*r*_);y.addColorStop(0,`rgb(0,${x},0)`),y.addColorStop(1,"rgb(0,0,0)"),n.fillStyle=y,n.fillRect(s(g)-v*r*2,o(f)-v*a*2,v*r*4,v*a*
4)};for(let g of as)["tostapane","scatola","manico"].includes(g.tipo)||u(g.x,g.z+g.r*.08,g.r,g.tipo==="biscotto"?130:180);let p=(g,f,v,x,_)=>{n.save(),
n.translate(s(g),o(f)),n.rotate(v);for(let y=0;y<7;y++){let b=(6-y)*2;n.fillStyle="rgb(0,26,0)",n.fillRect(-x/2*r-b,-_/2*a-b,x*r+b*2,_*a+b*2)}n.restore()},
d=is(Re,(Re.da+Re.fino)/2,0),m=Math.atan2(Re.dir[1],Re.dir[0]);p(d.x,d.z,m,Re.fino-Re.da,Re.mezza*2),p(pn.x,pn.z+.2,0,pn.w,pn.d);for(let g of as.filter(
f=>f.tipo==="scatola"))p(g.x,g.z,0,2.4,2.4);for(let[g,f,v]of[[31.2,30.9,.95],[8.6,16.6,.95]])n.strokeStyle="rgb(0,0,120)",n.lineWidth=3,n.beginPath(),
n.arc(s(g),o(f),v*r,.4,6),n.stroke()},{srgb:!1}),Xp=()=>it(256,256,n=>{Ct(12);let e=n.createRadialGradient(128,120,20,128,128,170);e.addColorStop(0,"#\
f6cf86"),e.addColorStop(.6,"#e2a14c"),e.addColorStop(1,"#a45a1e"),n.fillStyle=e,n.fillRect(0,0,256,256);for(let t=0;t<420;t++)n.fillStyle=ce()>.5?"rgb\
a(120,58,14,.20)":"rgba(255,238,190,.30)",n.beginPath(),n.ellipse(ce()*256,ce()*256,1+ce()*4,1+ce()*3,ce()*3,0,7),n.fill()}),ss=(n,e,t,i,r)=>{if(n.fillStyle=
"#ff9d1f",n.beginPath(),n.arc(e,t,i,0,7),n.fill(),!r){n.fillStyle="#ffc561",n.beginPath(),n.ellipse(e-i*.35,t-i*.4,i*.3,i*.2,-.6,0,7),n.fill();return}
n.fillStyle="#fff0c9",n.beginPath(),n.arc(e,t,i*.87,0,7),n.fill(),n.fillStyle="#ffb02e";for(let a=0;a<9;a++)n.beginPath(),n.moveTo(e,t),n.arc(e,t,i*.78,
a*.698+.06,a*.698+.63),n.fill()},va=(n,e,t,i,r)=>{n.save(),n.translate(e,t),n.rotate(i),n.fillStyle="#2f9e4a",n.beginPath(),n.moveTo(0,0),n.quadraticCurveTo(
r*.5,-r*.42,r,0),n.quadraticCurveTo(r*.5,r*.42,0,0),n.fill(),n.strokeStyle="#bfe88f",n.lineWidth=r*.04,n.beginPath(),n.moveTo(r*.08,0),n.lineTo(r*.9,0),
n.stroke(),n.restore()},Yh=(n,e,t,i,r,a)=>{n.save(),n.translate(e,t),n.rotate(r),n.fillStyle=a,n.beginPath(),n.moveTo(0,-i*1.7),n.bezierCurveTo(i*.5,-i*
.7,i,-i*.3,i,i*.25),n.arc(0,i*.25,i,0,Math.PI),n.bezierCurveTo(-i,-i*.3,-i*.5,-i*.7,0,-i*1.7),n.fill(),n.fillStyle="rgba(255,255,255,.6)",n.beginPath(),
n.ellipse(-i*.35,i*.1,i*.16,i*.34,.3,0,7),n.fill(),n.restore()},Zh=(n=2.67)=>it(1024,384,e=>{let t=384*n;e.scale(1024/t,1);let i=e.createLinearGradient(
0,0,0,384);i.addColorStop(0,"#ffc23c"),i.addColorStop(1,"#ff8f1f"),e.fillStyle=i,e.fillRect(0,0,t,384),e.fillStyle="rgba(255,240,190,.35)";for(let s=0;s<
26;s++){e.beginPath();let o=s/26*6.283;e.moveTo(t*.5,170),e.arc(t*.5,170,t,o,o+.12),e.fill()}let r=(s,o)=>{e.moveTo(0,s),e.bezierCurveTo(t*.25,s-110,t*
.41,s+104,t*.68,s-10),e.bezierCurveTo(t*.83,s-63,t*.92,s+4,t,s-48),o&&(e.lineTo(t,384),e.lineTo(0,384))};e.fillStyle="#fff6e0",e.beginPath(),r(276,!0),
e.fill(),e.fillStyle="#0f7f66",e.beginPath(),r(310,!0),e.fill();let a=t*.5;ss(e,a-74,158,128),va(e,a-110,44,-.5,118),va(e,a-92,48,-2.4,96),ss(e,a+92,196,
116,!0),ss(e,t*.17,128,74,!0),ss(e,t*.84,120,80,!0),va(e,t*.235,210,.5,74),va(e,t*.765,214,2.6,78);for(let[s,o,l,c]of[[.29,70,19,.3],[.33,226,14,.1],[
.08,236,15,-.2],[.7,62,18,-.3],[.67,236,13,.2],[.93,226,16,.1]])Yh(e,t*s,o,l,c,"#ff7a12")}),jp=()=>it(1024,152,n=>{n.fillStyle="#ff9a24",n.fillRect(0,
0,1024,152),n.fillStyle="#0f7f66",n.fillRect(0,108,1024,44),n.fillStyle="#fff6e0",n.fillRect(0,99,1024,10);for(let e=0;e<7;e++)ss(n,78+e*145,52,36,e%2===
0),e%2?va(n,72+e*145,20,-.5,34):Yh(n,150+e*145,56,11,.2,"#ffe2a0")}),qp=()=>it(512,704,n=>{let e=n.createLinearGradient(0,0,0,704);e.addColorStop(0,"#\
2b7fd4"),e.addColorStop(1,"#1b4fa3"),n.fillStyle=e,n.fillRect(0,0,512,704),n.fillStyle="rgba(255,255,255,.13)";for(let i=0;i<14;i++)n.beginPath(),n.moveTo(
256,400),n.arc(256,400,560,i/14*6.283,i/14*6.283+.22),n.fill();n.fillStyle="#ffd23f",n.beginPath();for(let i=0;i<32;i++){let r=i/32*6.283,a=i%2?188:232;
n.lineTo(256+Math.cos(r)*a,330+Math.sin(r)*a)}n.fill();let t=(i,r,a,s,o=0,l=1)=>{n.save(),n.translate(i,r),n.rotate(o),n.scale(1,l),n.lineWidth=a*.56,
n.strokeStyle="rgba(60,20,10,.22)",n.beginPath(),n.arc(a*.08,a*.12,a*.72,0,7),n.stroke(),n.strokeStyle=s,n.beginPath(),n.arc(0,0,a*.72,0,7),n.stroke(),
n.lineWidth=a*.12,n.strokeStyle="rgba(255,255,255,.6)",n.beginPath(),n.arc(0,0,a*.86,3.5,4.8),n.stroke(),n.restore()};t(256,150,92,"#ff7a3d"),t(128,226,
58,"#ff5a78",.3,.8),t(392,236,62,"#8a4a22",-.4,.8),t(182,316,46,"#e0a030",.5,.7),t(330,330,48,"#ff5a78",-.2,.7),t(70,92,34,"#ffcf3f",.4,.8),t(450,96,36,
"#ff8a3d",-.4,.8),n.fillStyle="#ffffff",n.beginPath(),n.ellipse(256,446,196,46,0,0,7),n.fill();for(let[i,r,a]of[[120,420,20],[396,418,22],[256,396,26],
[196,404,16],[320,402,17]])Yh(n,i,r,a,0,"#ffffff");for(let[i,r,a]of[[150,444,"#ff5a78"],[214,458,"#ffb02e"],[286,448,"#ff8a3d"],[350,456,"#8a4a22"]])t(
i,r,34,a,0,.42);n.fillStyle="#fffaf0",n.beginPath(),n.moveTo(56,452),n.bezierCurveTo(66,600,150,650,256,650),n.bezierCurveTo(362,650,446,600,456,452),
n.bezierCurveTo(420,506,92,506,56,452),n.fill(),n.strokeStyle="#e23b4f",n.lineWidth=16,n.beginPath(),n.moveTo(72,524),n.bezierCurveTo(150,578,362,578,
440,524),n.stroke(),n.fillStyle="#e23b4f",n.fillRect(0,672,512,32)}),Yp=()=>it(512,192,n=>{n.fillStyle="#fff6e6",n.fillRect(0,0,512,192),n.strokeStyle=
"#c8203c",n.lineWidth=10,n.strokeRect(8,8,496,176),n.fillStyle="rgba(200,32,60,.10)";for(let t=0;t<9;t++)for(let i=0;i<4;i++)n.beginPath(),n.arc(30+t*
57+i%2*28,28+i*46,7,0,7),n.fill();let e=(t,i,r)=>{n.save(),n.translate(t,i),n.scale(r,r),n.fillStyle="#e0213f",n.beginPath(),n.moveTo(-40,-28),n.quadraticCurveTo(
0,-52,40,-28),n.quadraticCurveTo(34,30,0,54),n.quadraticCurveTo(-34,30,-40,-28),n.fill(),n.fillStyle="#ffe08a";for(let[a,s]of[[-20,-20],[2,-26],[22,-18],
[-11,-4],[12,-4],[-18,12],[1,14],[17,12],[0,32]])n.beginPath(),n.ellipse(a,s,2.6,4.4,0,0,7),n.fill();n.restore();for(let a of[-2.7,-1.57,-.45])va(n,t,
i-36*r,a,34*r)};e(256,100,1.42),e(104,106,.92),e(408,106,.92)}),Zp=()=>it(256,256,n=>{let e=n.createRadialGradient(128,128,20,128,128,128);e.addColorStop(
0,"#c98a52"),e.addColorStop(1,"#6e3a18"),n.fillStyle=e,n.fillRect(0,0,256,256),n.fillStyle="#fff0d8";for(let t=0;t<4;t++){n.beginPath();let i=74-t*16,
r=92+t*24;n.moveTo(128,r+i*.7),n.bezierCurveTo(128-i*1.2,r-i*.1,128-i*.5,r-i*.8,128,r-i*.2),n.bezierCurveTo(128+i*.5,r-i*.8,128+i*1.2,r-i*.1,128,r+i*.7),
n.fill(),n.fillStyle=t%2?"#fff0d8":"#a9683a"}}),Jp=()=>it(512,512,n=>{let e=n.createLinearGradient(0,0,0,512);e.addColorStop(0,"#8fd0ff"),e.addColorStop(
.62,"#fff0cf"),e.addColorStop(1,"#ffd9a0"),n.fillStyle=e,n.fillRect(0,0,512,512),n.fillStyle="rgba(255,255,255,.85)";for(let[t,i,r]of[[110,120,34],[150,
108,44],[196,124,32],[350,70,26],[384,62,34],[420,76,24]])n.beginPath(),n.arc(t,i,r,0,7),n.fill();for(let[t,i]of[[400,"#a9d08a"],[440,"#7fb866"],[478,
"#5d9a50"]]){n.fillStyle=i,n.beginPath(),n.moveTo(0,512);for(let r=0;r<=512;r+=16)n.lineTo(r,t-26*Math.sin(r/90+t)-10*Math.sin(r/31));n.lineTo(512,512),
n.fill()}}),Kp=()=>it(256,256,n=>{Ct(5),n.fillStyle="#e9dcc6",n.fillRect(0,0,256,256);for(let e=0;e<4;e++)for(let t=0;t<4;t++){let i=.93+ce()*.07;n.fillStyle=
(e*2+t)%8===3?`rgb(${176*i},${214*i},${206*i})`:`rgb(${252*i},${244*i},${228*i})`,n.beginPath(),n.roundRect(e*64+3,t*64+3,58,58,6),n.fill(),n.fillStyle=
"rgba(255,255,255,.4)",n.fillRect(e*64+8,t*64+8,40,4)}},{rep:!0}),$p=()=>it(256,256,n=>{for(let e=0;e<2;e++)for(let t=0;t<2;t++)n.fillStyle=(e+t)%2?"#\
7b3f2b":"#c98d63",n.fillRect(e*128,t*128,128,128);n.strokeStyle="rgba(40,16,8,.5)",n.lineWidth=4,n.strokeRect(0,0,128,128),n.strokeRect(128,128,128,128)},
{rep:!0}),Jh=()=>it(128,512,n=>{for(let e=0;e<4;e++)for(let t=0;t<16;t++)n.fillStyle=(e+t)%2?"#fffaf0":"#3a2320",n.fillRect(e*32,t*32,32,32)});var ef=Math.PI*2,Kh=new C,Qp=new C,rv=new Ce,av=new st,sv=new bt,vr=class{constructor(e,t,{onde:i=.08,spesso:r=.07,foro:a=0,giri:s=6,alza:o=.02,ordine:l=1}={}){
let h=[];Object.assign(this,{n:72,giri:s,onde:i,spesso:r,foro:a,alza:o,p:new Float32Array((s+1)*72*3)});for(let p=0;p<s;p++)for(let d=0;d<72;d++){let m=p*
72+d,g=p*72+(d+1)%72;h.push(m,g,m+72,g,g+72,m+72)}let u=new ke;u.setAttribute("position",new ft(this.p,3)),u.setAttribute("normal",new ft(new Float32Array(
this.p.length),3)),u.setIndex(h),this.m=new Ae(u,t),Object.assign(this.m,{frustumCulled:!1,receiveShadow:!0,visible:!1,renderOrder:l}),e.add(this.m)}stendi(e,t,i,r=1){
let{n:a,giri:s,p:o}=this,l=Math.cos(e.a),c=Math.sin(e.a),h=e.i,u=0;if(this.m.visible=t>.02,!this.m.visible)return;for(let d=0;d<=s;d++){let m=this.foro+
(1-this.foro)*d/s;for(let g=0;g<a;g++){let f=g/a*ef,v=m*(1+this.onde*(Math.sin(f*3+h)+.6*Math.sin(f*5+h*2))),x=Math.cos(f)*v*t,_=Math.sin(f)*v*i,y=e.x+
x*l-_*c,b=e.z+x*c+_*l;o[u++]=y,o[u++]=nt(y,b)+this.alza+this.spesso*r*Math.sqrt(Math.max(0,1-m**6)),o[u++]=b}}let p=this.m.geometry;p.attributes.position.
needsUpdate=!0,p.computeVertexNormals()}via(){this.m.visible=!1}},$h=class{constructor(e,t){let i=this.n=16,r=this.l=9,a=[];this.p=new Float32Array((i+
1)*r*3),this.q=new Float32Array(this.p.length);for(let o=0;o<i;o++)for(let l=0;l<r;l++){let c=o*r+l,h=o*r+(l+1)%r;a.push(c,c+r,h,h,c+r,h+r)}let s=new ke;
s.setAttribute("position",new ft(this.p,3)),s.setAttribute("normal",new ft(this.q,3)),s.setIndex(a),this.m=new Ae(s,t),Object.assign(this.m,{frustumCulled:!1,
castShadow:!0,visible:!1}),e.add(this.m)}versa(e,t,i,r,a){if(this.m.visible=r>i+.01,!this.m.visible)return;let{n:s,l:o,p:l,q:c}=this,h=t.x-e.x,u=t.z-e.
z,p=Math.hypot(h,u)||1,d=-u/p,m=h/p,g=0;for(let f=0;f<=s;f++){let v=ye(i,r,f/s),x=e.x+h*v,_=e.z+u*v,y=ye(e.y,t.y,v*v)+.25*v*(1-v),b=(.2-.07*v+.03*Math.
sin(v*14-a*22))*(f===0&&i>0||f===s&&r<1?.15:1);for(let M=0;M<o;M++){let S=M/o*ef,P=d*Math.cos(S)+h/p*Math.sin(S),U=m*Math.cos(S)+u/p*Math.sin(S);l[g]=
x+P*b,c[g++]=P,l[g]=y,c[g++]=.2,l[g]=_+U*b,c[g++]=U}}this.m.geometry.attributes.position.needsUpdate=this.m.geometry.attributes.normal.needsUpdate=!0}};
function ov(n){let e=ue("#fffaf0"),t=ue("#2f6fc4"),i=new Ye,r=.92/.95,a=new wt,s=new wt,o=new wt,l=new Bt,c=[[0,0],[.62,0],[.72,.06],[.9,.56],[.95,.78],
[.955,.82],[.965,1.04],[.96,1.08],[.9,1.4],[.76,1.86],[.7,2.16],[.73,2.36],[.8,2.52],[.83,2.6],[.78,2.63],[.68,2.4],[.62,2.16],[.68,1.86],[.8,1.3],[0,
1.25]],h=44,u=new hn(c.map(f=>new re(Math.max(1e-4,f[0]),f[1])),h),p=u.attributes.position,d=u.attributes.normal;for(let f=0;f<p.count;f++){let v=p.getX(
f),x=p.getY(f),_=p.getZ(f),y=Math.exp(-((Math.atan2(_,v)/.4)**2))*Ee((x-1.75)/.8);p.setXYZ(f,v+.36*y,x+.07*y,_*(1-.18*y))}u.computeVertexNormals();for(let f=0;f<
c.length;f++){let v=h*c.length+f,x=[d.getX(f)+d.getX(v),d.getY(f)+d.getY(v),d.getZ(f)+d.getZ(v)],_=Math.hypot(...x)||1;for(let y of[f,v])d.setXYZ(y,x[0]/
_,x[1]/_,x[2]/_)}i.da(J(0,0,0,0,0,0,r),u,(f,v)=>v>.8&&v<1.06||v>2.55?t:e,{ao:.82,su:1.04}),i.da(J(-.9*r,1.5*r,0),new nn(.52,.11,10,20,Math.PI*1.15).rotateZ(
Math.PI*.42),t);let m=new Ae(i.geo(),n.mat.lucido),g=new Ae(new jt(.64,28).rotateX(-Math.PI/2),n.mLatte);return m.castShadow=m.receiveShadow=!0,g.position.
y=2.1,m.material=n.mBrocca,o.add(m,g,l),l.position.set(1.1,2.6,0),o.position.x=-.66,s.position.x=.66,s.add(o),a.add(s),a.position.set(Gi.x,nt(Gi.x,Gi.
z),Gi.z),a.rotation.y=-.7,n.S.add(a),{r:a,giu:s,becco:l,latte:g}}function lv(n){let e=new qt,t=.3;e.moveTo(-t,-t-.07),e.lineTo(t,-t-.07),e.quadraticCurveTo(
t+.07,-t-.07,t+.07,-t),e.lineTo(t+.07,t),e.quadraticCurveTo(t+.07,t+.07,t,t+.07),e.lineTo(-t,t+.07),e.quadraticCurveTo(-t-.07,t+.07,-t-.07,t),e.lineTo(
-t-.07,-t),e.quadraticCurveTo(-t-.07,-t-.07,-t,-t-.07);let i=new Pn(e,{depth:.6,bevelEnabled:!0,bevelThickness:.06,bevelSize:.05,bevelSegments:2,curveSegments:3}).
translate(0,0,-.3),r=new ze({color:"#fffdf8",roughness:.85,emissive:"#fff4e0",emissiveIntensity:.1});return[0,1].map(()=>{let a=new Ae(i,r);return a.castShadow=
a.receiveShadow=!0,a.visible=!1,n.S.add(a),a})}function cv(n){let{a:e,dir:t,lungo:i,largo:r,alto:a}=qn,s=new wt,o=new wt,l=new qt,c=r+.06,h=i;l.moveTo(
c,h*.36),l.lineTo(c,h*.7),l.quadraticCurveTo(c-.16,h,c-.62,h),l.lineTo(.62,h),l.quadraticCurveTo(0,h,0,h*.62),l.quadraticCurveTo(0,h*.1,.52,0),l.lineTo(
c-.55,0),l.quadraticCurveTo(c-.14,h*.04,c,h*.36);let u=new Ce().makeBasis(new C(0,0,1),new C(1,0,0),new C(0,1,0)),p=new Pn(l,{depth:.05,bevelEnabled:!0,
bevelThickness:.025,bevelSize:.03,bevelSegments:2,curveSegments:12}).applyMatrix4(u),d=new ze({color:"#dfe6ee",roughness:.16,metalness:.88,envMap:n.S.
environment,envMapIntensity:1.25}),m=new Ae(p,d),g=new Ye;g.da(J(h*.53,.05,c+.08,0),new lt(.17,.2,.24,16).rotateX(Math.PI/2),ue("#cfd6de")),g.da(J(h*.53,
.06,c+.62,0),new sr(.27,.42,6,16).rotateX(Math.PI/2).scale(1.12,.74,1),ue("#c8413c"));for(let y of[.46,.82])g.da(J(h*.53,.24,c+y,0),new Gt(.07,8,6),ue(
"#f4e3c0"));let f=new Ae(g.geo(),n.mat.lucido);for(let y of[m,f])y.castShadow=y.receiveShadow=!0,o.add(y);o.rotation.z=Math.atan2(a,i)-.02,s.add(o);let v=new Ye;
v.da(J(1.24,.12,1.25,.08),new vt(.52,.27,1.2,3,2,3),(y,b)=>b>.1?[1,.86,.42]:[.96,.74,.26]),v.da(J(1.42,.05,.42,.4),new Gt(.2,10,6).scale(1.2,.4,1),[1,
.82,.36]);let x=new Ae(v.geo(),n.mat.lucido);x.castShadow=x.receiveShadow=!0,s.add(x);let _=new aa(new rr({map:n.sfTondo,transparent:!0,opacity:0,blending:la,
depthWrite:!1}));return _.renderOrder=6,o.add(_),s.position.set(e.x,nt(e.x,e.z)+.01,e.z),s.rotation.y=-Math.atan2(t[1],t[0]),n.S.add(s),{lama:o,luccica:_,
riposo:o.rotation.z,largo:c,lungo:h}}function tf(n,e,t,i){let{brocca:r,getto:a,latte:s,zucchero:o,avviso:l,ombra:c,cubi:h,lama:u,grani:p,orloL:d,orloZ:m}=n.
mosse,g=e.latte,f=e.zucchero;if(g){let y=-Math.atan2(g.z-Gi.z,g.x-Gi.x),b=g.eta;r.r.rotation.y+=Math.atan2(Math.sin(y-r.r.rotation.y),Math.cos(y-r.r.rotation.
y))*.16;let M=Ee((b-1.05)/.75)*(1-Ee((b-4.4)/.8)),S=b<1.2?Math.sin(t*46)*.055*Ee(b/.3)*(1-Ee((b-.8)/.4)):0;r.giu.rotation.z=-.8*M+S,r.latte.visible=M<
.5,r.r.updateMatrixWorld(!0),r.becco.getWorldPosition(Kh),a.versa(Kh,Qp.set(g.x,nt(g.x,g.z)+.05,g.z),Ge((b-4.35)/.28,0,1),Ge((b-1.72)/.28,0,1),t);let P=g.
rx*(.35+.65*g.livello)*(g.livello>.01?1:0),U=(g.rz+.1)*g.livello;s.stendi(g,P,U,.4+.6*g.livello),d.stendi(g,P?P+.1:0,U+.1),d.m.material.opacity=.6*Ee(
g.livello*3),b>2&&b<4.5&&i&&i.vicinoA(g.x,g.z)>.05&&Math.random()<.5&&i.schizzi(g.x,nt(g.x,g.z)+.1,g.z,1,"#ffffff",2.6,2.6,1.05)}else r.giu.rotation.z*=
.8,r.latte.visible=!0,a.m.visible=!1,s.via(),d.via();if(f){let y=f.eta,b=y-1.2,M=nt(f.x,f.z);h.forEach((B,N)=>{let O=b+.1*N,F=N?-1:1,k=f.x+Math.cos(f.
a+N)*.46*F,q=f.z+Math.sin(f.a+N)*.3*F,X=Ge((O+.42)/.42,0,1),te=Ee((b-.15)/1.5),$=O>0?Math.exp(-O*9)*Math.sin(O*32)*.22:0;B.visible=O>-.42&&te<.97,B.position.
set(k,M+.36*(1-te)*(1+$)+(1-X*X)*6,q),B.rotation.set((1-X)*(4+N),N*.9+(1-X)*3,(1-X)*2),B.scale.set((1+.3*te)*(1-$*.5),Math.max(.04,(1-te)*(1+$)),(1+.3*
te)*(1-$*.5))});let S=f.rx*(.35+.65*f.livello)*(f.livello>.01?1:0),P=(f.rz+.1)*f.livello;o.stendi(f,S,P,.5+.5*f.livello),m.stendi(f,S?S+.09:0,P+.09),m.
m.material.opacity=.7*Ee(f.livello*3);let U=Ee(Ge(y/1.2,0,1));if(p.visible=f.livello>.02,p.visible){let B=Math.cos(f.a),N=Math.sin(f.a),O=.35+.65*f.livello;
for(let F=0;F<p.count;F++){let k=F*2.39996,q=.15+.92*Math.sqrt((F+.5)/p.count),X=Math.cos(k)*q*f.rx*O,te=Math.sin(k)*q*(f.rz+.1)*f.livello,$=f.x+X*B-te*
N,ge=f.z+X*N+te*B;p.setMatrixAt(F,rv.compose(Kh.set($,nt($,ge)+(q<.9?.11:.05),ge),av.setFromEuler(sv.set(F,F*2,F*3)),Qp.setScalar(Math.min(1,f.livello*
1.4)*(.7+F%4*.2))))}p.instanceMatrix.needsUpdate=!0}c.stendi(f,b<.1?.3+.75*U:0,.3+.5*U),c.m.material.opacity=.5*U}else{for(let y of h)y.visible=!1;p.visible=
!1,o.via(),m.via(),c.via()}let v=g&&g.eta<2?g:f&&f.eta<1.2?f:null;if(v){let y=.9+.1*Math.sin(t*11);l.stendi(v,v.rx*y,(v.rz+.1)*y),l.m.material.opacity=
.85*Ee(v.eta/.25),l.m.material.color.set(v===g?"#3f7fd0":"#c98a2c")}else l.via();let x=e.molla||0;u.lama.rotation.z=u.riposo+(x>0?Math.sin((1-x)*34)*.2*
x*x:0);let _=t*.55%1;u.luccica.position.set(u.lungo*.5,.16,u.largo*(1.05-_*1.1)),u.luccica.scale.setScalar(.9+.7*Math.sin(Math.PI*_)),u.luccica.material.
opacity=.85*Math.sin(Math.PI*_)**2}var nf=()=>it(64,64,n=>{let e=n.createRadialGradient(32,32,0,32,32,32);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(
.5,"rgba(255,255,255,.86)"),e.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=e,n.fillRect(0,0,64,64)},{srgb:!1});function rf(n){let{S:e}=n;n.mLatte=
new Mn({color:"#fffefa",roughness:.16,clearcoat:1,clearcoatRoughness:.08,emissive:"#e8eefc",emissiveIntensity:.16}),n.mBrocca=new ze({vertexColors:!0,
roughness:.24,metalness:.05,side:rn});let t=new Mn({color:"#e3bd78",roughness:.34,clearcoat:.8,clearcoatRoughness:.25,emissive:"#7a4d14",emissiveIntensity:.1}),
i=new Cn(new vt(.085,.085,.085),new ze({color:"#ffffff",roughness:.5,emissive:"#ffffff",emissiveIntensity:.12}),44);Object.assign(i,{frustumCulled:!1,
castShadow:!0,visible:!1}),e.add(i);let r=a=>new vr(e,new Qe({color:a,transparent:!0,opacity:0,depthWrite:!1}),{spesso:0,alza:.012,giri:3,onde:a==="#8\
d7a78"?.08:.1});n.mosse={orloL:r("#8d7a78"),orloZ:r("#8a5a22"),brocca:ov(n),getto:new $h(e,n.mLatte),cubi:lv(n),lama:cv(n),grani:i,latte:new vr(e,n.mLatte,
{spesso:.09}),zucchero:new vr(e,t,{spesso:.1,onde:.1}),ombra:new vr(e,new Qe({color:"#1c0d06",transparent:!0,opacity:0,depthWrite:!1}),{onde:0,spesso:0,
giri:3}),avviso:new vr(e,new Qe({color:"#ffffff",transparent:!0,opacity:0,depthWrite:!1}),{onde:0,spesso:.01,foro:.88,giri:1,alza:.035,ordine:2})}}var uv=1.75,dv=1.25,pv=n=>ye(uv,dv,Ee((Math.abs(n)-.05)/.2));function Ko(n,e,t=[]){for(let i of n){let r=pv(i.p.k);if(t.some(s=>Math.hypot(s.x-i.x,s.z-
i.z)<r))continue;let a=e(i,t.length);a&&t.push({x:i.x,z:i.z,nx:i.p.nx*i.s,nz:i.p.nz*i.s,...a})}return t}var Qh=["#ff8a3d","#ffcf3f","#ff5a78","#a5622c"],fv=["#ff9fb8","#a9e2b3","#ffdc8f","#cdaef3","#ffb692"],af=["anello","stella","anello","palline","anel\
lo","cuscino"];function mv(n,e){return n>.962||n<.018?"macarone":e>0&&n>.182&&n<.245?"chicco":n>.717&&n<.781?"lampone":e<0&&n>.474&&n<.585?"fettina":null}
var gv=(n,e)=>{let t=Fi(qn,n,e);return t.u>-.4&&t.u<qn.lungo+.4&&t.v>-.3&&t.v<qn.largo+2.2||ki(n,e,.22)||Gp(n,e)||as.some(i=>Math.hypot(i.x-n,i.z-e)<i.
r+.28)},vv=n=>n.u>-5.2&&n.u<Re.fetta+.45&&Math.abs(n.v)<Re.mezza+.45,xv=n=>n.u>Re.da-.35&&n.u<Re.lungo+.3&&Math.abs(n.v)<Re.mezza+.35;function sf(){let n=da(
51),t=globalThis.TTRCore.crumbMarkers().map(s=>{let o=s.x/45,l=s.y/45,c=1e9,h=dn[0];for(let u of dn){let p=(u.x-o)**2+(u.z-l)**2;p<c&&(c=p,h=u)}return{
x:o,z:l,p:h,t:h.i/pr,s:(o-h.x)*h.nx+(l-h.z)*h.nz>0?1:-1}}).filter(s=>!kp(s.x,s.z,.2)&&!(s.s>0&&s.t>.57&&s.t<.66));for(let s of dn){let o=s.i/pr;o>.57&&
o<.66&&t.push({x:s.x+s.nx*(s.w+.04),z:s.z+s.nz*(s.w+.04),p:s,t:o,s:1})}t.sort((s,o)=>s.s-o.s||s.t-o.t);for(let s of t)s.b=Fi(Re,s.x,s.z);let i=s=>!gv(
s.x,s.z)&&!xv(s.b),r=Array.from({length:6},(s,o)=>{let l=o/6*6.2832+.3,c=Math.cos(l),h=Math.sin(l);return{x:mr.x+c*1.12,z:mr.z+h*.9,nx:-c,nz:-h,tipo:"\
fettina",cereale:!1,porta:!1,alza:.08,ry:n()*6.3,rx:.1+n()*.1,s:.84+n()*.08}}),a=Ko(t,(s,o)=>{if(!i(s))return null;let l=mv(s.t,s.s),c=l||af[o%af.length],
h={tipo:c,cereale:!l,porta:s.s>0&&vv(s.b),ry:n()*6.3},u=n(),p=n();return c==="anello"?Object.assign(h,{alza:.11,c:Qh[o%4],s:1.02+u*.1}):c==="stella"?Object.
assign(h,{alza:.1,c:o%4?"#ffd76a":"#ffb84a",s:1.06+u*.1,rx:p*.16-.08}):c==="palline"?Object.assign(h,{alza:.14,s:1.06+u*.1,k:.9+p*.3}):c==="cuscino"?Object.
assign(h,{alza:.13,s:1.04+u*.1,rx:p*.2-.1,k:.95+p*.2}):c==="macarone"?Object.assign(h,{c:fv[o%5],s:1+u*.08}):c==="chicco"?Object.assign(h,{alza:.13,rx:u*
.4-.2,s:1.04+p*.14,k:.9+u*.5}):c==="lampone"?Object.assign(h,{alza:.14,c:o%3===2?"#3d49b8":"#e8274b",s:.6+u*.08}):c==="fettina"&&Object.assign(h,{alza:.08,
rx:.1+p*.1,s:.84+u*.08}),h},r);for(let s of a)s.y=nt(s.x,s.z)+(s.alza||0);return{pezzi:a,orlo:t.filter(i)}}function $o(n,e){let t=0;for(let i of e)if(!i.via&&!i.inAlto&&!i.sotto)for(let r of[.3,-.3]){let a=n.x-i.rx-Math.cos(i.ra)*r,s=n.z-i.rz-Math.sin(i.ra)*
r,o=Math.hypot(a,s),l=n.r+.3;if(o>=l||o<1e-6)continue;let c=a/o,h=s/o,u=i.vxu*c+i.vzu*h,p=n.vx*c+n.vz*h;if(n.x+=c*(l-o),n.z+=h*(l-o),u>p){let d=(u-p)*
1.2;n.vx+=c*d,n.vz+=h*d,t=Math.max(t,d)}}return t}var os=globalThis.TTRCore,_v=os.breakfastBridge,lf=7,cf=11,hf=lf+cf;function yv(n){let e=[],t=(r,a,s)=>{let o;for(let l=0;l<9;l++){let c=ga(r+n()*a),h=s(
c);if(o={x:c.x+c.nx*h,z:c.z+c.nz*h},e.every(u=>Math.hypot(u.x-o.x,u.z-o.z)>.85))break}return o},i={vx:0,vz:0,vy:0,gx:0,gz:0,y:null,colpo:0};for(let r=0;r<
lf;r++)e.push({...i,...t(.325,.085,a=>(n()-.5)*2*(a.w-.5)),r:.27,tipo:"mandorla",attrito:2,giro:n()*6});for(let r=0;r<7;r++)e.push({...i,...t(.83,.05,
()=>1.4+n()*1.1),r:.32,tipo:"mirtillo",attrito:1.1,giro:0});return e}function of(n,e,t,i){if(!n?.def)return null;let r=n.def;return{x:r.x/45,z:r.y/45,
a:r.a,rx:r.rx/45,rz:r.ry/45,i:3+(r.p*1e3|0)%17,eta:i-n.at,avviso:r.warning??t,livello:e?.level||0,lato:r.side||1}}var Mv=(n,e,t)=>{let i=Fi(Re,n,e);return Math.
abs(i.v)>Re.mezza||i.u<0||i.u>Re.lungo||(i.u<Re.fetta?!t.aperta:i.u<Re.fino)?0:Go(i.u)*Ee((Re.mezza-Math.abs(i.v))/.4)},uf={nuova(n,e,t){Object.assign(
n,{latte:null,zucchero:null,pioggia:!1,molla:0,mobili:yv(t),caso:t})},quadro(n,e,t){let i=window.TTREnvironmentEvents,r=e.environmentEvents,a=n.caso;if(n.
latte=r?.active?.def?.kind==="milk"?of(r.active,i.zone(r),2,r.elapsed):null,n.zucchero=r?.sugar?of(r.sugar,i.sugarZone(r),1.2,r.elapsed):null,!n.pioggia&&
e.regole3d?.pioggia!=null){n.pioggia=!0;for(let s=0;s<cf;s++){let o=ga(.315+a()*.1),l=(a()-.5)*5.6;n.mobili.push({vx:(a()-.5)*2,vz:(a()-.5)*2,vy:-2,gx:0,
gz:0,r:.27,x:o.x+o.nx*l,z:o.z+o.nz*l,y:13,attesa:.2+s*.15,tipo:"mandorla",giro:a()*6,colpo:0,attrito:2})}}n.molla=Math.max(0,n.molla-t*.9)},quota(n,e,t,{
vola:i,u:r,terra:a},s){let o=n.prima,l=a;return n.lama=i&&!e.onBridge,n.cade=e.bridgeFalling>0,n.inAlto=i||e.onBridge,n.lama&&!o.lama&&(n.pieno=e.speed>
.9*e.profile.max,n.alto0=n.rh,s.molla=1,n.parte=!0),n.capriola=n.lama&&n.pieno,e.onBridge?l=os.breakfastSurfaceHeight(os.breakfastProjection(t).t)/45+
(i?Math.sin(Math.PI*r)*.55:0):n.cade?(l=Math.max(a,os.breakfastRenderHeight(e)/45),n.pend=.06,n.piega=Math.sign(os.breakfastProjection(t).lateral)*Math.
cos(t.a-_v.angle)*.55):n.lama?l=ye(Math.max(n.alto0??a,a),a,r)+4*(n.pieno?2.1:1.75)*r*(1-r):l+=Mv(n.rx,n.rz,s),n.appoggiata=!!e.onBridge&&!i,n.sup=i||
n.inAlto||n.cade?null:e.wasInJam?"marmellata":e.environmentContact==="milk"?"latte":e.sugarResidueContact?"zucchero":null,l},suolo(n,e,t,i){let r=rs(n,
e),a=Fi(Re,n,e);return Math.abs(a.v)>Re.mezza||a.u<0||a.u>Re.lungo||!t.c.onBridge&&(a.u<Re.fetta?!i.aperta:a.u<Re.fino)?r:Go(a.u)??r},mobili(n,e){for(let t of n.
mobili){if(t.attesa>0){t.attesa-=e;continue}let i=nt(t.x,t.z);if(t.y??(t.y=i),t.colpo=Math.max(0,t.colpo-e),t.y<i+.6){let a=$o(t,n.cars);a>0&&(t.vy=Math.
min(4.2,1+a*.5),t.colpo=.25)}t.x+=t.vx*e,t.z+=t.vz*e;let r=Math.exp(-(t.attrito??2.4)*e);t.vx*=r,t.vz*=r,t.gx+=t.vz*e/t.r,t.gz-=t.vx*e/t.r,t.y>i||t.vy>
0?(t.vy-=ua*e,t.y+=t.vy*e,t.y<=i&&(t.y=i,t.vy=t.vy<-2.2?-t.vy*.42:0)):t.y=i}}};var Pt=ue("#fffaf0"),tl=ue("#2f6fc4"),Tn=ue("#a9b2bd"),eu=ue("#c88a4e"),tu=ue("#2a1712"),ls=ue("#1f9aa0"),xa=ue("#ff8f1c"),Vi=Math.PI*2,Qo=(n,e,t)=>new C(
n,e,t),Rt=(n,e,t,i=12,r=8)=>new Gt(1,i,r).scale(n,e,t),Vt=(n,e=0,t=1)=>J(n.x,nt(n.x,n.z),n.z,e,0,0,t),el={anello:()=>new Ye().da(null,new nn(.215,.105,
7,14).rotateX(Math.PI/2),(n,e)=>[1,1,1].map(t=>t*(.86+e*1.6))).geo(),mirtillo:()=>new Ye().da(null,Rt(.32,.3,.32,14,10),(n,e,t)=>e>.24&&Math.hypot(n,t)>
.06&&Math.hypot(n,t)<.15?[.12,.1,.3]:[.26,.3,.72]).geo(),chicco:()=>new Ye().da(null,Rt(.29,.15,.2,12,8),(n,e,t)=>Math.abs(t+Math.sin(n*9)*.02)<.03&&e>
0?[.09,.035,.02]:[.36,.17,.08]).geo(),fettina:()=>{let n=new Ye,e=(i,r,a)=>{let s=Math.hypot(i,a);return s>.3||Math.abs(Math.sin(Math.atan2(a,i)*4))<.1&&
s>.05?[1,.86,.6]:[1,.42,.03]},t=[1,.36,.02];for(let i of[1,-1])n.da(null,new sa(.001,.35,16,2).rotateX(-i*Math.PI/2).translate(0,i*.07,0),e),n.da(null,
new sa(.35,.42,16,1).rotateX(-i*Math.PI/2).translate(0,i*.07,0),t);return n.da(null,new lt(.42,.42,.14,16,1,!0),t).geo()},lampone:()=>{let n=new Ye,e=14;
for(let t=0;t<e;t++){let i=1-2*(t+.5)/e,r=Math.sqrt(1-i*i),a=t*2.39996,s=new vi(.135,0);s.setAttribute("normal",s.attributes.position.clone()),n.da(J(
Math.cos(a)*r*.18,i*.19,Math.sin(a)*r*.18,a),s,(o,l)=>{let c=.8+2.2*l;return[c,c,c]})}return n.geo()},mandorla:()=>new Ye().da(null,Rt(.38,.16,.22,12,
8),n=>n>.2?[.52,.27,.12]:[.74,.44,.2]).geo(),stella:()=>{let n=new qt;for(let t=0;t<10;t++){let i=t/10*Vi,r=t%2?.165:.33;n[t?"lineTo":"moveTo"](Math.cos(
i)*r,Math.sin(i)*r)}n.closePath();let e=new Pn(n,{depth:.1,bevelEnabled:!0,bevelThickness:.05,bevelSize:.045,bevelSegments:1,curveSegments:1}).rotateX(
-Math.PI/2);return new Ye().da(J(0,-.05,0),e,(t,i)=>[1,1,1].map(r=>r*(.8+i*1.6))).geo()},palline:()=>{let n=new Ye,e=(t,i)=>{let r=.8+i*2;return[.46*r,
.23*r,.11*r]};for(let[t,i,r]of[[-.15,.08,.135],[.15,.07,.13],[.01,-.15,.125]]){let a=new vi(r,1);a.setAttribute("normal",a.attributes.position.clone()),
n.da(J(t,r-.13,i,t*9),a,e)}return n.geo()},cuscino:()=>new Ye().da(null,Rt(.32,.14,.25,12,8),(n,e,t)=>{let i=Math.sin((n+t)*28),r=Math.sin((n-t)*28),a=i>
.55||r>.55?1.12:.8;return[.86*a,.56*a,.22*a]}).geo(),macarone:()=>new Ye().tornio(null,[[0,0],[.27,0],[.33,.04],[.33,.08],[.28,.1],[.29,.14],[.33,.16],
[.33,.2],[.26,.24],[0,.25]],12,(n,e)=>e>.09&&e<.15?[1.25,1.2,1.1]:[1,1,1],{ao:.86,su:1.06}).geo(),briciola:()=>new Ye().da(null,new vi(.1,0),[1,1,1]).
geo()};function pf(n){n.mat.cromo.envMapIntensity=.85,n.mat.cromo.roughness=.2;let e={W:n,S:n.S,FO:n.FO,FL:n.FL,FC:n.FC,metti:n.metti};bv(e),Sv(e),Tv(
e),wv(e),Ev(e),Av(e),Cv(e),Rv(e),Pv(e),rf(n),Iv(e)}function bv({W:n,FO:e,metti:t}){let i=Jo,r=124,a=92,s=[],o=[],l=[];for(let x=0;x<=a;x++)for(let _=0;_<=
r;_++){let y=i.x0+(i.x1-i.x0)*_/r,b=i.z0+(i.z1-i.z0)*x/a;if(s.push(y,nt(y,b),b),o.push(y/3.3,-b/3.3),_&&x){let M=x*(r+1)+_;l.push(M-r-2,M-1,M,M-r-2,M,
M-r-1)}}let c=new ke;c.setAttribute("position",new Se(s,3)),c.setAttribute("uv",new Se(o,2)),c.setIndex(l),c.computeVertexNormals();let h=new ze({map:qh(),
roughness:.95}),u={maschera:{value:Wp()},grana:{value:Hp()},K:{value:new ut(i.x0,i.z0,1/(i.x1-i.x0),1/(i.z1-i.z0))}};h.onBeforeCompile=x=>{Object.assign(
x.uniforms,u),x.vertexShader=`varying vec2 vXZ;
`+x.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vXZ=position.xz;`),x.fragmentShader=`varying vec2 vXZ;uniform sampler2D maschera,grana;uniform vec4 K;
`+x.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
  {vec2 m=(vXZ-K.xy)*K.zw;vec3 ma=texture2D(maschera,vec2(m.x,1.-m.y)).rgb;float g1=texture2D(grana,vXZ*.19).r,g2=texture2D(grana,vXZ*.83).g;
  float co=smoothstep(.22,.66,ma.r+(g1-.5)*.16);diffuseColor.rgb=mix(diffuseColor.rgb*vec3(.93,.80,.74),diffuseColor.rgb*(.985+.03*g2),co);diffuseColo\
r.rgb*=1.-ma.b*.9*step(ma.b,.3);
  diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.62,.40,.26),smoothstep(.3,.45,ma.b)*.8);diffuseColor.rgb*=1.-ma.g*.55;}`)},t(c,h,{ombra:!1}),
n.luci.tovaglia=h;let p=ue("#cf3f3a"),d=ue("#fff4e2"),m=i.x1-i.x0,g=i.z1-i.z0,f=(i.x0+i.x1)/2,v=(i.z0+i.z1)/2;for(let x of[i.z0,i.z1])e.box(J(f,-.03,x),
m+.5,.1,.5,p,{ao:1,su:1});for(let x of[i.x0,i.x1])e.box(J(x,-.03,v),.5,.1,g+.5,p,{ao:1,su:1});for(let x=i.x0+.6;x<i.x1;x+=1.1)for(let _ of[i.z0,i.z1])
e.box(J(x,.06,_),.6,.03,.1,d);for(let x=i.z0+.6;x<i.z1;x+=1.1)for(let _ of[i.x0,i.x1])e.box(J(_,.06,x),.1,.03,.6,d)}function Sv({W:n,S:e,FO:t,metti:i}){
let s=Vp();s.repeat.set(4.4,3.4),i(new ot(70,54).rotateX(-Math.PI/2),new ze({map:s,roughness:.42}),{ombra:!1}).position.set(24.9,-.06,14),t.box(J(24.9,
-1.6,14),70,1.5,54,eu,{ao:.5,su:.9});for(let v of[24.9-31,24.9+31])for(let x of[-9,37])t.box(J(v,-34,x),4,32.4,4,eu,{ao:.3});let l=$p();l.repeat.set(16,
12),i(new ot(320,240).rotateX(-Math.PI/2),new ze({map:l,roughness:.7,color:"#b9a090"}),{ombra:!1}).position.set(24.9,-34,30);let h=-13-9.5,u=Kp();u.repeat.
set(20,9),i(new ot(200,90),new ze({map:u,roughness:.6}),{ombra:!1,riceve:!1}).position.set(24.9,11,h);let d=new Ae(new ot(50,31),new Qe({map:Jp(),fog:!1}));
d.position.set(24.9,18.8,h+.2),e.add(d),n.luci.cielo=d.material;for(let[v,x,_,y]of[[0,3.2,52.5,1.4],[0,34.3,52.5,1.4],[-25.6,3.2,1.4,32.4],[25.6,3.2,1.4,
32.4],[-8.6,3.2,.9,31],[8.6,3.2,.9,31],[0,18.6,51,.8]])t.box(J(24.9+v,x,h+.6),_,y,1,Pt,{ao:.8});t.box(J(24.9,1.4,h+4),60,.9,8,Pt,{ao:.7,su:1});let m=(v,x)=>{
let _=new ot(9,35,26,1),y=_.attributes.position;for(let S=0;S<y.count;S++)y.setZ(S,Math.sin(y.getX(S)*3.4)*.55);_.computeVertexNormals();let b=qh();b.
repeat.set(3,11);let M=i(_,new ze({map:b,roughness:.9,side:rn}),{ombra:!1});M.position.set(24.9+v,19.6,h+2.6),M.rotation.y=x};m(-24.4,.1),m(24.4,-.1),
Ct(31);for(let[v,x,_]of[[-20.5,1.15,"#4fae54"],[-13.4,.9,"#7cc25a"],[14.6,1.2,"#3f9c52"],[21.4,.95,"#8ccf5f"]]){let y=J(24.9+v,2.3,h+5.6,0,0,0,x);n.FO.
tornio(y,[[0,0],[1.3,0],[1.75,2.3],[2,2.3],[2,2.9],[1.6,2.9],[1.5,2.5],[0,2.5]],18,ue("#c4673f"),{ao:.7});for(let b=0;b<16;b++){let M=ce()*Vi,S=ce()*1.5;
t.da(y.clone().multiply(J(Math.cos(M)*S,3+ce()*2.4,Math.sin(M)*S,ce()*3,ce(),ce())),Rt(.85,.55,.75,8,6),ue(_,.8+ce()*.5))}}let g=new Ye;for(let v=-7;v<
12;v++)g.box(J(v*15,-10,0),.75,120,.4,Pt);for(let v=0;v<8;v++)g.box(J(35,v*15+4,0),330,.75,.4,Pt);let f=i(g.geo(),new Qe({colorWrite:!1,depthWrite:!1}),
{riceve:!1});f.position.z=h-3}function Tv({W:n,S:e,FL:t,FC:i,metti:r}){let a=Zp(),s=(u,p,d,m)=>{r(new jt(m,40).rotateX(-Math.PI/2),new ze({map:a,roughness:.55}),
{ombra:!1}).position.set(u,p,d)};((u,p)=>{t.tornio(u,[[0,0],[.6*p,0],[.72*p,.1],[.9*p,.8],[p,1.75],[1.03*p,1.92],[.99*p,1.97],[.92*p,1.86],[.82*p,.9],
[.6*p,.3],[0,.26]],40,(d,m,g)=>Math.hypot(d,g)<p*(.6+m*.16)&&m>.28||m>1.36&&m<1.54||m>1.88?Pt:ls,{ao:.85,su:1.06}),t.da(u.clone().multiply(J(p*.98,1.05,
0)),new nn(.48,.125,10,22,Math.PI*1.1).rotateZ(-Math.PI*.55),ls)})(Vt(xi,.75),xi.r/1.03),s(xi.x,nt(xi.x,xi.z)+1.68,xi.z,1.06);let l=fr.r/4.3,c=Vt(fr,.55,
l);t.tornio(c,[[0,0],[1.7,0],[1.9,.14],[3.9,.5],[4.3,.66],[4.24,.76],[3.8,.62],[2,.3],[0,.28]],48,(u,p,d)=>{let m=Math.hypot(u,d);return m>4.02||m>3.2&&
m<3.45?ls:Pt},{ao:.8}),t.tornio(c,[[0,.28],[1.65,.28],[1.95,.6],[2.4,2.3],[2.62,4.7],[2.72,5],[2.62,5.1],[2.46,4.9],[2.24,2.5],[1.7,.8],[0,.7]],44,(u,p,d)=>Math.
hypot(u,d)<1.62+p*.19&&p>.75||p>3.3&&p<3.75||p>4.86?Pt:ls,{ao:.85,su:1.06}),t.da(c.clone().multiply(J(2.55,2.75,0)),new nn(1.25,.3,12,26,Math.PI*1.1).
rotateZ(-Math.PI*.55),ls),s(fr.x,4.5*l,fr.z,2.42*l),i.da(c.clone().multiply(J(-1.2,.78,2.9,.3)),Rt(.72,.14,.46),Tn),i.box(c.clone().multiply(J(1,.74,2.35,
.3)),3.4,.1,.2,Tn);let h=(u,p,d,m)=>Array.from({length:p},(g,f)=>{let v=new aa(new rr({map:n.sfTondo,transparent:!0,opacity:0,depthWrite:!1,color:"#ff\
ffff"}));return v.renderOrder=6,e.add(v),{s:v,f:f/p,x:u.x,z:u.z,y:d,k:m}});n.vapore=[...h(fr,7,5*l,1),...h(xi,4,1.9,.42)]}function wv({S:n,FO:e,FL:t,FC:i,
metti:r}){let a=_i.r/3.5,s=Vt(_i,0,a);t.tornio(s,[[0,0],[1.5,0],[1.6,.28],[2.6,1.15],[3.3,2.2],[3.5,2.9],[3.42,3.02],[3.26,2.86],[2.5,1.4],[1.4,.55],[
0,.5]],46,(g,f)=>f>2.15&&f<2.55||f>2.95?tl:Pt,{ao:.85}),r(new jt(3.06*a,44).rotateX(-Math.PI/2),new ze({color:"#fffdf6",roughness:.12}),{ombra:!1}).position.
set(_i.x,2.42*a,_i.z),i.da(s.clone().multiply(J(-1.5,2.6,-.9,2.44,0,.28)),Rt(1,.2,.7),Tn),i.box(s.clone().multiply(J(-3.3,3.3,-2.4,2.44,0,.28)),4.2,.14,
.3,Tn);let l=Vt(Vo,0,Vo.r/5.2);t.tornio(l,[[0,0],[2.6,0],[2.9,.16],[4.7,.58],[5.2,.76],[5.14,.87],[4.6,.72],[3,.36],[0,.34]],56,(g,f,v)=>{let x=Math.hypot(
g,v);return x>4.95||x>4.1&&x<4.3?tl:Pt},{ao:.85});let c=g=>{let _=[],y=[];for(let M=0;M<=60;M++){let S=M/60,P=(S-.5)*4.5,U=.1+1.02*Math.pow(Math.sin(Math.
PI*Math.min(.999,Math.max(.001,S))),.7)*(1+.13*Math.abs(Math.sin(S*Math.PI*5.5)));for(let B=0;B<=14;B++){let N=B/14*Vi,O=1.62+Math.cos(N)*U;if(_.push(
Math.cos(P)*O,U*.78+Math.sin(N)*U*.82,Math.sin(P)*O),M&&B){let F=M*15+B;y.push(F-14-2,F,F-1,F-14-2,F-14-1,F)}}}let b=new ke;b.setAttribute("position",
new Se(_,3)),b.setIndex(y),b.computeVertexNormals(),t.da(g,b,(M,S,P)=>{let U=Math.atan2(P,M)/4.5+.5,B=Math.abs(Math.sin(U*Math.PI*5.5));return[.52+.34*
B,.21+.24*B,.04+.08*B]},{ao:.8,su:1.1})};c(l.clone().multiply(J(-1.5,.36,-.5,.5))),c(l.clone().multiply(J(1.9,.36,.9,3.5))),Ct(14);for(let g=0;g<9;g++)
t.da(l.clone().multiply(J(-.4+ce()*3.4,.66,2.4+ce()*1.3-g%3*.3)),Rt(.33,.31,.33),ue(g%4?"#3d49a8":"#d8284a"));let h=Vt(Vh,.4,.96),u=ue("#ff9fb8");t.tornio(
h,[[0,0],[.8,0],[.86,.1],[1.2,.7],[1.24,1.2],[1.08,1.62],[1.16,1.76],[1.06,1.76],[.98,1.6],[1.08,1.1],[0,.9]],32,(g,f)=>f>1.66?Pt:u,{ao:.82});for(let g of[
1,-1])t.da(h.clone().multiply(J(g*1.2,1.05,0,g>0?0:Math.PI)),new nn(.32,.09,8,16,Math.PI*1.1).rotateZ(-Math.PI*.55),u);Ct(77);for(let g=0;g<11;g++)e.box(
h.clone().multiply(J((ce()-.5)*1.1,1.15+(g>6?.42:g*.05),(ce()-.5)*1.1,ce()*3,ce()*.5,ce()*.5)),.5,.46,.5,g%5===3?ue("#d9a566"):Pt,{ao:.86,su:1.02});let p=Vt(
Ho,.8),d=Ho.r;t.da(p,Rt(d,d*.97,d,26,18).translate(0,d*.95,0),(g,f)=>xa.map(v=>v*(.8+.28*(f/d*.5)))),e.cil(p,.08,.06,.14,6,ue("#6a4a20"),{y0:d*1.88}),
e.da(p.clone().multiply(J(d*.34,d*1.95,0,.4,0,-.35)),Rt(d*.4,.05,d*.19,10,6),ue("#3fa04c"));{let g=J(Yn.x,nt(Yn.x,Yn.z)-.02,Yn.z,.5),f=Yn.r+.06,v=Yn.alto+
.02,x=new jt(f,40,0,Vi);t.da(g,new hn([[0,v],[.3*f,v*.93],[.6*f,v*.68],[.86*f,v*.3],[f,0]].reverse().map(_=>new re(Math.max(1e-4,_[0]),_[1])),40),(_,y,b)=>{
let M=Math.hypot(_,b)/f;return M>.9?[1,.4,.03]:M>.8?[1,.88,.66]:M>.08&&Math.abs(Math.sin(Math.atan2(b,_)*5))<.1?[1,.84,.52]:[1,.5,.05]}),x.dispose()}{
let g=Vt(mr,.3),f=mr.r;t.da(g,Rt(f,f*.92,f,22,14).translate(0,f*.1,0),(x,_)=>xa.map(y=>y*(.82+.3*_/f)));let v=new jt(f*.98,32).rotateX(-Math.PI/2+.62).
translate(0,f*.52,f*.16);t.da(g,v,(x,_,y)=>{let b=(y-f*.16)/.81,M=Math.hypot(x,b)/f;return M>.9?[1,.4,.03]:M>.8?[1,.9,.7]:M>.08&&Math.abs(Math.sin(Math.
atan2(b,x)*5))<.12?[1,.86,.56]:[1,.5,.05]})}let m=(g,f,v=9)=>{e.da(g,new lt(f*.93,f,.42,30).translate(0,.21,0),(x,_,y)=>{let b=.9+.1*Math.sin(x*9)*Math.
sin(y*11);return[.8*b,.5*b,.23*b]},{ao:.7,su:1.12});for(let x=0;x<v;x++){let _=x/v*Vi*2.4,y=f*(.2+.62*(x/v));e.da(g.clone().multiply(J(Math.cos(_)*y,.42,
Math.sin(_)*y)),Rt(.12,.08,.12,7,5),ue("#4a2413"))}};Ct(41),Xh.forEach((g,f)=>{for(let v=0;v<(f===3?4:f===4?3:1);v++)m(J(g.x+(v?(ce()-.5)*.3:0),nt(g.x,
g.z)+v*.42,g.z+(v?(ce()-.5)*.3:0),ce()*6),g.r*(v?.96:1),9)})}function Ev({W:n,S:e,FO:t,FL:i,FC:r,metti:a}){let s=(X,te,$,ge,xe)=>{let K=is(X,(te+$)/2,
0),H=Math.hypot($-te,xe-ge),Q=Qo(X.dir[0]*($-te)/H,(xe-ge)/H,X.dir[1]*($-te)/H),he=Qo(-X.dir[1],0,X.dir[0]),le=he.clone().cross(Q);return le.y<0&&(he.
negate(),le.negate()),{m:new Ce().makeBasis(he,Q,le),c:Qo(K.x,(ge+xe)/2+nt(K.x,K.z),K.z),Z:le,l:H}},o=Re.mezza,l=1.5,c=Xp();c.repeat.set(1/(o*2+.2),1/
(l*2+.2)),c.offset.set(.5,.5),c.wrapS=c.wrapT=zi;let h=new qt;h.moveTo(-o+.22,-l),h.lineTo(o-.22,-l),h.quadraticCurveTo(o,-l,o-.04,-l+.3),h.lineTo(o-.08,
l-.85),h.quadraticCurveTo(o+.16,l-.05,o-.6,l),h.quadraticCurveTo(0,l+.08,-o+.6,l),h.quadraticCurveTo(-o-.16,l-.05,-o+.08,l-.85),h.lineTo(-o+.04,-l+.3),
h.quadraticCurveTo(-o,-l,-o+.22,-l);let u=new Pn(h,{depth:.24,bevelEnabled:!0,bevelThickness:.06,bevelSize:.06,bevelSegments:2,curveSegments:8}).translate(
0,0,-.3),p=[new ze({map:c,roughness:.85}),new ze({color:"#9a551f",roughness:.8})],d=()=>{let X=new Ae(u,p);return X.castShadow=X.receiveShadow=!0,e.add(
X),X},m=(X,te)=>{X.quaternion.setFromRotationMatrix(te.m),X.position.copy(te.c)},g=Re.lungo,f=s(Re,0,Re.fetta+.04,0,Re.alto+.02),v=s(Re,g,Re.fino-.06,
0,Re.alto+.02);m(d(),v);let{x,z:_,w:y,h:b,d:M}=pn,S=d(),P=d();n.pane={volo:S,altra:P,fine:{p:f.c.clone(),q:new st().setFromRotationMatrix(f.m)},inizio:{
p:Qo(x-1.5,b-.45,_+.75),q:new st}},P.position.set(x+1.5,b-.45,_-.75);{let X=is(Re,(Re.da+Re.fino)/2,0),te=Re.fino-Re.da,$=new ze({map:jp(),roughness:.4}),
ge=new ze({color:"#ff9a24",roughness:.5}),xe=a(new vt(te,Re.alto,o*2),[ge,ge,new ze({map:Zh(te/o/2),roughness:.38}),ge,$,$]);xe.position.set(X.x,Re.alto/
2,X.z),xe.rotation.y=Math.atan2(Re.dir[1],-Re.dir[0]),n.cartone=xe}let U=new qt,B=y/2-.2,N=1.3;U.moveTo(-B,.5),U.lineTo(-B,b-N),U.quadraticCurveTo(-B,
b,-B+N,b),U.lineTo(B-N,b),U.quadraticCurveTo(B,b,B,b-N),U.lineTo(B,.5);let O=new Pn(U,{depth:M-.7,bevelEnabled:!0,bevelThickness:.35,bevelSize:.3,bevelSegments:4,
curveSegments:10}).translate(0,0,-(M-.7)/2),F=J(x,0,_);i.da(F,O,ue("#7fd0bd"),{ao:.8}),r.box(F,y+.3,.5,M+.2,Tn,{y0:0});for(let X of[-.75,.75])r.box(F.
clone().multiply(J(0,0,X)),6.1,.12,.86,Tn,{y0:b-.04}),t.box(F.clone().multiply(J(0,0,X)),5.8,.1,.58,tu,{y0:b+.02});let k=F.clone().multiply(J(-2.2,2.5,
M/2+.05,0,Math.PI/2));r.cil(k,.52,.5,.2,24,Tn),t.cil(k,.38,.34,.34,20,ue("#e8efe9")),t.box(k.clone().multiply(J(0,.34,-.16)),.07,.04,.3,tu);for(let X of[
0,1,2])r.cil(F.clone().multiply(J(-1+X*.62,2.5,M/2+.05,0,Math.PI/2)),.16,.15,.16,14,Tn);r.box(F,5.2,.16,.1,Tn,{y0:1.35});let q=a(new vt(.5,.5,1.1),new ze(
{color:"#2a1712",roughness:.4}));q.position.set(x+y/2+.35,1.6,_),n.leva=q}function Av({W:n,S:e,FO:t,FL:i}){let r=kh,a=new Mn({color:"#b30f2c",roughness:.08,
clearcoat:1,clearcoatRoughness:.04,emissive:"#5a0010",emissiveIntensity:.35}),s=120,o=9,l=[r.x,nt(r.x,r.z)+.15,r.z],c=[];for(let y=1;y<=o;y++)for(let b=0;b<
s;b++){let M=b/s*Vi,S=y/o,P=S*Gh(M),U=r.x+Math.cos(M)*P,B=r.z+Math.sin(M)*P;l.push(U,nt(U,B)+.15*Math.sqrt(Math.max(0,1-S**6))+.012,B);let N=1+(y-1)*s+
b,O=1+(y-1)*s+(b+1)%s;y===1?c.push(0,O,N):c.push(N-s,O-s,N,O-s,O,N)}let h=new ke;h.setAttribute("position",new Se(l,3)),h.setIndex(c),h.computeVertexNormals(),
n.metti(h,a,{ombra:!1}),Ct(22);for(let y=0;y<90;y++){let b=r.x+(ce()-.5)*7,M=r.z+(ce()-.5)*8;ki(b,M,-.3)&&t.da(J(b,nt(b,M)+.16,M,ce()*3),Rt(.075,.03,.045,
6,4),ue("#ffd98a"))}for(let y=0;y<40;y++){let b=r.x+(ce()-.5)*5,M=r.z+(ce()-.5)*5;y%3===0&&ki(b,M,-.5)&&i.da(J(b,nt(b,M)+.1,M,ce()*6,ce()*.5),Rt(.24+ce()*
.1,.14,.19,9,6),[.62,.02,.06])}let u=new wt,p=Math.atan2(un.dir[1],un.dir[0]),d=un.r/1.22,m=[[0,0],[1.12,0],[1.22,.15],[1.22,2.3],[.98,2.7],[.98,3]].map(
y=>new re(...y)),g=new Ae(new hn(m,32),new Mn({color:"#ffffff",transparent:!0,opacity:.28,roughness:.04,clearcoat:1,side:rn,depthWrite:!1})),f=new Ae(
new lt(1.08,1.08,2.45,28),a),v=new Ae(new lt(.9,1.06,.5,24),a),x=new Ae(new lt(1.25,1.25,1.35,30,1,!0,-Math.PI/2-1.3,2.6),new ze({map:Yp(),roughness:.6,
side:rn}));f.position.y=1.3,v.position.y=2.75,x.position.y=1.2,g.renderOrder=5,f.castShadow=g.castShadow=!0,u.add(f,v,x,g),u.scale.setScalar(d),u.rotation.
set(0,-p,-Math.PI/2,"YXZ"),u.position.set(un.x-un.dir[0]*1.35,un.r,un.z-un.dir[1]*1.35),e.add(u);let _=J(7.6,.02,1.6);t.cil(_,1,1,.36,28,ue("#d8443e")),
t.cil(_,.78,.78,.02,28,ue("#fff4e2"),{y0:.37})}function df(n,e,t){let r=[];for(let l=0;l<t.length-1;l++)for(let c=0;c<4;c++){let h=c/4;r.push(t[l].map(
(u,p)=>ye(u,t[l+1][p],h)))}r.push(t.at(-1));let a=[],s=[];r.forEach(([l,c,h],u)=>{for(let p=0;p<=10;p++){let d=Math.PI*p/10;if(a.push(Math.cos(d)*c,h-
.1+Math.sin(d)*.13,l),u&&p){let m=u*11+p;s.push(m-10-2,m-1,m,m-10-2,m,m-10-1)}}});let o=new ke;o.setAttribute("position",new Se(a,3)),o.setIndex(s),o.
computeVertexNormals(),o.attributes.normal.getY(Math.floor(10/2))<0&&(s.reverse(),o.setIndex(s),o.computeVertexNormals()),n.da(e,o,Tn,{ao:.9,su:1.05})}
function Cv({FO:n,FC:e,FL:t}){let i=J(-.35,.1,20.4,Math.PI,0,0,.82),r=.03;e.da(i.clone().multiply(J(0,.1,0)),Rt(1.6,.34,2.4,26,12),Tn),e.da(i.clone().
multiply(J(0,.3,0)),Rt(1.28,.14,2.02,24,8),ue("#aeb8c4")),df(e,i.clone().multiply(J(0,0,0,r)),[[2.2,.62,.16],[3,.3,.3],[4.6,.2,.36],[8,.2,.3],[11,.3,.22],
[13.4,.46,.16],[14.6,.44,.12],[15,.2,.1]]);let a=J(27,0,32,.04);n.box(a,13.5,.1,3,ue("#2b8f95"),{ao:.8,su:1.05}),n.box(a.clone().multiply(J(0,0,-1.35)),
13.5,.11,.14,Pt),n.box(a.clone().multiply(J(0,0,1.35)),13.5,.11,.14,Pt);let s=a.clone().multiply(J(.4,.12,0));for(let l=0;l<4;l++)e.box(s.clone().multiply(
J(4.4,0,(l-1.5)*.33)),3,.13,.16,Tn);e.box(s.clone().multiply(J(2.4,0,0)),1.4,.15,1.2,Tn),df(e,s.clone().multiply(J(0,0,0,-Math.PI/2)),[[-1.8,.5,.1],[-1,
.24,.12],[1,.17,.16],[4,.24,.12],[5.6,.4,.1],[6.3,.36,.08],[6.6,.14,.06]]);let o=J(40.5,.52,31.9,-.1);t.da(o,new lt(.5,.5,5.4,22).rotateZ(Math.PI/2),eu);
for(let l of[1,-1])t.da(o.clone().multiply(J(l*3.4,0,0)),new sr(.23,.9,5,12).rotateZ(Math.PI/2),ue("#c8413c"))}function Rv({W:n,S:e,FO:t,FL:i,metti:r}){
let a=dn[0],s=["#ff9fb8","#a9e2b3","#ffdc8f","#cdaef3","#ffb692"],o=Zo.find(d=>d.lato<0);for(let d of Zo)for(let m=0;m<(d===o?6:2);m++){let g=ue(s[(m*
2+(d===o?0:1))%5]);t.tornio(J(d.x,nt(d.x,d.z)+m*.56,d.z,m),[[0,0],[.66,0],[.74,.1],[.72,.2],[.6,.22],[.62,.33],[.72,.35],[.74,.44],[.6,.55],[0,.57]],22,
(f,v)=>v>.21&&v<.34?Pt:g,{ao:.85,su:1.08})}t.cil(J(o.x,3.3,o.z),.06,.05,2.3,8,ue("#e8c48a"));let l=new ot(1.7,1.05,14,1),c=l.attributes.position;for(let d=0;d<
c.count;d++){let m=c.getX(d)+.85;c.setXYZ(d,m,c.getY(d),Math.sin(m*3.4)*.13*m)}l.computeVertexNormals();let h=Jh();h.wrapS=h.wrapT=zi,h.repeat.set(1.5,
.25),r(l,new ze({map:h,roughness:.85,side:rn})).position.set(o.x+.05,5.05,o.z);let p=r(new ot(1.5,a.w*2-.1).rotateX(-Math.PI/2),new ze({map:Jh(),roughness:.8,
polygonOffset:!0,polygonOffsetFactor:-2}),{ombra:!1});p.position.set(a.x,.04,a.z),p.rotation.y=-a.a,n.semafori=jh.map(d=>{let m=Vt(d),g=nt(d.x,d.z);i.
tornio(m,[[0,0],[.34,0],[.12,.16],[.12,.36],[.42,.6],[.46,.78],[.36,.78],[0,.5]],18,tl),i.da(m,new Gt(.41,18,10,0,Vi,Math.PI*.28,Math.PI*.72).scale(1,
1.15,1).translate(0,.86,0),Pt);let f=new Ae(new Gt(.31,18,12).scale(1,.7,1),new Qe({color:"#ffae2a"}));return f.position.set(d.x,g+1.2,d.z),e.add(f),f})}
function Pv({W:n,S:e,FO:t,FL:i,metti:r}){let a=Vt(gr,0,gr.r/1.77),s=Vt(Oo),o=Vt(Hh,0,.95),l=Vt(Wh),c=Vt(Xo,0,Xo.r/3.3),h=Vt(jo,0,jo.r/1.95),u=Vt(Wo,0,
Wo.r/1.38),p=Vt(qo,0,qo.r/1.55),d=new Mn({color:"#eaf6ff",transparent:!0,opacity:.2,roughness:.04,clearcoat:1,envMap:e.environment,envMapIntensity:1.5,
depthWrite:!1}),m=(N,O,F,k)=>{let q=r(new hn(O.map(X=>new re(...X)),34),F,k);return q.applyMatrix4(N),q};i.cil(a,1.62,1.62,2.5,30,ue("#f0920c"),{ao:.55,
su:1.35}),t.cil(a,1.77,1.77,.95,34,ue("#fff4dc"),{y0:.75,tappo:!1}),t.cil(a,1.785,1.785,.13,34,ue("#d98a10"),{y0:.86,tappo:!1}),t.cil(a,1.785,1.785,.13,
34,ue("#d98a10"),{y0:1.46,tappo:!1}),m(a,[[1.7,0],[1.75,.2],[1.75,2.9],[1.5,3.3],[1.5,3.6]],d,{ombra:!1}).renderOrder=5;for(let N=0;N<6;N++)t.cil(a.clone().
multiply(J(.5,2.6+N*.24,0,0,0,-.3)),.52-Math.abs(N-2.5)*.06,.5-Math.abs(N-2.5)*.06,.15,16,ue("#b97a3a"));t.cil(a.clone().multiply(J(.5,3.8,0,0,0,-.3)),
.13,.13,4,10,ue("#b97a3a"));let g=new ze({map:qp(),roughness:.55}),f=new ze({color:"#1f5fb8",roughness:.55});r(new vt(7.2,9.9,2.4),[f,f,f,f,g,g]).applyMatrix4(
s.clone().multiply(J(0,4.95,0,-.16))),i.cil(o,1.55,1.55,5.2,30,Pt),i.cil(o,1.55,.72,1.5,30,Pt,{y0:5.2}),m(o,[[1.68,0],[1.7,5.3],[.82,7],[.8,8.2],[.95,
8.3]],d,{ombra:!1}).renderOrder=5,i.cil(o,.92,.92,.4,22,ue("#d8443e"),{y0:8.2});let x=()=>{let N=Zh(2.41);return N.center.set(.5,.5),N.rotation=Math.PI/
2,new ze({map:N,roughness:.4})},_=x(),y=new ze({color:"#ff9a24",roughness:.4});r(new vt(2.9,7,2.9),[_,_,y,y,_,_]).applyMatrix4(l.clone().multiply(J(0,
3.5,0,.5))),t.prisma(l.clone().multiply(J(0,7,0,.5)),[[-1.45,0],[1.45,0],[.12,1.5],[.12,2.1],[-.12,2.1],[-.12,1.5]],2.9,ue("#ffb347")),i.cil(l.clone().
multiply(J(.35,7.6,.75,.5,.72)),.48,.48,.4,18,ue("#0f7f66")),i.tornio(c,[[0,0],[2,0],[2.3,.16],[3.1,.5],[3.3,.62],[3.24,.7],[2.4,.36],[0,.34]],44,Pt),
Ct(9);for(let N=0;N<6;N++)t.da(c.clone().multiply(J((ce()-.5)*.3,.34+N*.42,(ce()-.5)*.3)),new lt(2.05,2.05,.4,34).translate(0,.2,0),(O,F,k)=>Math.hypot(
O,k)>2||F<.02?[.96,.78,.45]:[.8,.47,.17]);t.box(c.clone().multiply(J(.2,2.86,.1,.5)),.9,.34,.9,ue("#ffe680")),i.da(c.clone().multiply(J(0,2.84,0)),new lt(
1.5,1.62,.1,26),ue("#8a3d0c")),i.tornio(h,[[0,0],[1.85,0],[1.95,.3],[1.5,3.2],[1.15,4.3],[1.2,4.5],[0,4.5]],34,(N,O)=>O>3.55&&O<3.95?Pt:ue("#2b5db0"),
{ao:.8}),i.tornio(h,[[1.2,4.5],[1,5],[.3,5.3],[.16,5.5],[.3,5.8],[0,5.95]],26,ue("#2b5db0")),i.da(h.clone().multiply(J(1.7,2.8,0)),new nn(1.2,.2,10,22,
Math.PI*1.1).rotateZ(-Math.PI*.55),tu),i.da(h.clone().multiply(J(-1.75,3.1,0,0,0,.85)),new lt(.22,.5,2.2,14),ue("#2b5db0")),i.cil(u,1.05,1.2,2.5,26,ue(
"#ff9d1f")),m(u,[[1.12,0],[1.38,3.5]],d,{ombra:!1}).renderOrder=5,t.cil(u.clone().multiply(J(.5,1,0,0,0,-.28)),.1,.1,4.2,8,ue("#ff5a78")),t.cil(p,.95,
1.35,1.3,20,ue("#e86a7e")),t.da(p.clone().multiply(J(0,1.35,0)),Rt(1.55,1.05,1.55,22,14),(N,O,F)=>Math.sin(N*6+F*3)*Math.sin(F*7)>.8?[.12,.1,.3]:[.82,
.52,.24]);let M=Vt(Yo,0,Yo.r/2.6),S=(N,O,F)=>i.da(N,Rt(O,O*.96,O,22,14),(k,q)=>F.map(X=>X*(.78+.3*(q/O*.5+.5))));i.tornio(M,[[0,0],[1.1,0],[1.2,.2],[1,
.45],[1.9,.9],[2.6,1.9],[2.5,1.98],[1.8,1.05],[0,.7]],40,(N,O)=>O>1.55&&O<1.75?Pt:tl,{ao:.8});for(let[N,O,F,k,q]of[[-1.05,1.95,.5,1.02,xa],[1.1,1.95,.4,
1.04,xa],[0,1.95,-1,1,xa],[.05,2.95,.1,1.04,xa],[-.2,1.7,1.55,.8,ue("#8fce4a")],[1.65,2,-.95,.72,ue("#ffd23f")]])S(M.clone().multiply(J(N,O,F)),k,q);for(let[
N,O,F,k]of[[.35,4,.1,.5],[-1,3,.55,2.4]])t.da(M.clone().multiply(J(N,O,F,k,0,-.35)),Rt(.42,.05,.2,10,6),ue("#3fa04c"));let P=new wt,U=new Ye;U.da(null,
Rt(.34,.26,.26,14,10),N=>Math.sin(N*19)>.1?[.09,.06,.05]:[1,.76,.12]);let B=new Ae(U.geo(),n.mat.opaco);B.castShadow=!0,P.add(B),n.ali=[1,-1].map(N=>{
let O=new Ae(new jt(.3,12).scale(1,.55,1),new Qe({color:"#ffffff",transparent:!0,opacity:.6,side:rn,depthWrite:!1}));return O.position.set(-.02,.24,N*
.18),P.add(O),O}),e.add(P),n.ape=P}function Iv({W:n,S:e}){let t=new Ce,i=new ze({vertexColors:!0,roughness:.5}),{pezzi:r,orlo:a}=sf();No(n,r,el,i,"#e3\
b06a");let s=["#d79a4e","#f0c98a","#b9702c"],o=[],l=[],c=Jo,h=()=>ce()*6.3;Ct(61),a.forEach((p,d)=>{if(d%2)return;let m=p.x+(ce()-.5)*.5,g=p.z+(ce()-.5)*
.5;o.push({x:m,z:g,y:nt(m,g)+.05,rx:ce()*3,ry:h(),s:.55+ce()*.8,c:s[ce()*3|0]})});for(let p=0;p<240;p++){let d=c.x0+1+ce()*(c.x1-c.x0-2),m=c.z0+1+ce()*
(c.z1-c.z0-2);o.push({x:d,z:m,y:nt(d,m)+.05,rx:ce()*3,ry:h(),s:.5+ce(),c:s[ce()*3|0]})}Do(n,el.briciola(),i,o,!1);let u=_i.r/3.5;for(let p=0;p<40;p++){
let d=ce()*Vi,m=Math.sqrt(ce())*2.7*u;l.push({x:_i.x+Math.cos(d)*m,z:_i.z+Math.sin(d)*m,y:2.47*u,rx:ce()*.5,ry:h(),c:Qh[p%4],s:.95})}Do(n,el.anello(),
i,l),n.mobili={mirtillo:7,mandorla:hf};for(let p in n.mobili){let d=new Cn(el[p](),i,n.mobili[p]);d.castShadow=d.receiveShadow=!0,d.frustumCulled=!1;for(let m=0;m<
d.count;m++)d.setMatrixAt(m,t.makeScale(0,0,0)),d.setColorAt(m,new Me("#fff"));e.add(d),n.mobili[p]=d}}var nu=new Ce,Lv=new st,zv=new st,Uv=new bt,ff=new C,Dv=new C(1,1,1),Nv=new Me,Ov={marmellata:["#b3122e",1.8],latte:["#fffdf6",1.2]},Bv={marmellata:["\
#c4142f",16,3.6],latte:["#ffffff",14,3.4],zucchero:["#ffe9bd",10,2.6]},mf={sfondo:"#f3dfc4",strada:"#ecc9b5",nebbia:{colore:"#f6dcb8",gara:[70,190],pano:[
90,230]},cielo:["#e6ecff","#d08a66"],riflessi:{fondo:"#7d6656",luci:[[0,6,-9,14,7,.4,"#fff4dc",7],[-9,5,-3,.4,6,8,"#ffd9a8",3],[9,4,0,.4,5,10,"#9fd8e8",
1.6],[0,9,0,6,.4,3,"#ffffff",3],[0,-4,0,20,.4,20,"#c98a68",1]]},immagine:{soglia:[1.15,2.6],bagliore:[.16,.2],esposizione:.86,vignetta:.5,colore:1.16},
ombre:{lato:24,su:22,giu:22,lontano:140,pano:1.4},freccia:"#18b7a6",luci:[{cielo:.95,sole:3.6,colore:"#ffc79a",da:[-36,24,-30],ambiente:.24,alba:1},{cielo:.95,
sole:3.5,colore:"#ffdfb8",da:[-27,31,-30],ambiente:.25,alba:.35},{cielo:.98,sole:3.2,colore:"#ffefd6",da:[-14,38,-26],ambiente:.26,alba:0},{cielo:1,sole:3,
colore:"#fff6e6",da:[-3,42,-20],ambiente:.27,alba:0}],pano:{largo:{centro:[24.9,16],raggio:46,quota:36,angolo:.1,oscilla:.12,guarda:[24.4,0,14.6],campo:40}},
costruisci:pf,tracce:{opaco:.34,colore:n=>{let e=Ov[n.sup];e&&([n.tintaS,n.sporca]=e);let t=n.sporca||0;return n.sporca=Math.max(0,t-.05),t>0?n.tintaS:
n.deriva>.12&&n.speed>90?"#4a3430":null}},accendi(n,e){n.luci.cielo.color.set("#ffffff").lerp(Nv.set("#ffb98a"),e.alba*.75).multiplyScalar(1.15-e.alba*
.3)},prepara(n){let[e]=n.W.matAuto;e.color.setScalar(.88),e.envMapIntensity=.55,e.roughness=.34,n.W.contorno.uniforms.s.value=.0021,n.W.contornoForte.
uniforms.s.value=.0034},nuova(n){n.W.panePrima=n.W.apertaPrima=void 0},anima(n,e,t,i,r){var g,f;for(let v of n.vapore){let x=(v.f+i*.11)%1,_=v.f*9;v.s.
position.set(v.x+Math.sin(_+x*4)*(.5+x*.9)*v.k,v.y+x*6.5*v.k,v.z+Math.cos(_*1.7+x*3)*.7*v.k),v.s.scale.setScalar((1.6+x*3.4)*v.k),v.s.material.opacity=
.26*Math.sin(Math.PI*x)}tf(n,e,i,r);let{volo:a,altra:s,inizio:o,fine:l}=n.pane,c=e.mossa??0,h=Ee(c),u=pn.h-.45;if(a.position.lerpVectors(o.p,l.p,h),a.
position.y+=Math.sin(Math.PI*c)*3.4,a.quaternion.slerpQuaternions(o.q,l.q,h),c>0&&c<1&&a.quaternion.multiply(zv.setFromAxisAngle(ff.set(1,0,0),-Math.PI*
2*Ee(c))),s.position.y=u+(e.mossa==null?0:Math.max(0,Math.sin(Math.min(1,c*1.7)*Math.PI))*3),n.leva.position.y=e.mossa==null?1.6:ye(1.6,3.4,Ee(c*6)),e.
mossa!=null&&n.panePrima===null&&r.schizzi(pn.x-1,pn.h+.4,pn.z,18,"#e8b063",3,6),n.panePrima=e.mossa,e.aperta&&n.apertaPrima===!1){r.schizzi(l.p.x,.3,
l.p.z,26,"#fff3df",6,3);for(let v=0;v<9;v++){let x=v*.7;r.nuvola(l.p.x+Math.cos(x),.15,l.p.z+Math.sin(x),Math.cos(x)*3,Math.sin(x)*3,.3,.7)}Lp(n,l.p.x-
1,l.p.z)}n.apertaPrima=e.aperta,n.semafori.forEach((v,x)=>v.material.color.set(e.via==null?"#ffae2a":e.via===0?"#38e05c":e.via<=3-x?"#ff3a22":"#6d2a1c"));
let p={mirtillo:0,mandorla:0};for(let v of e.mobili){let x=n.mobili[v.tipo],_=p[v.tipo]++;if(_>=x.count)continue;if(v.attesa>0){x.setMatrixAt(_,nu.makeScale(
0,0,0));continue}let y=v.tipo==="mirtillo",b=y?1:.6;x.setMatrixAt(_,nu.compose(ff.set(v.x,(v.y??0)+(y?.3:.16),v.z),Lv.setFromEuler(Uv.set(v.gx*b,(v.giro||
0)+(v.gx+v.gz)*.2,v.gz*b)),Dv.setScalar(y?1:1.12)))}for(let v in p){let x=n.mobili[v];for(let _=p[v];_<x.count;_++)x.setMatrixAt(_,nu.makeScale(0,0,0));
x.instanceMatrix.needsUpdate=!0,x.instanceColor&&(x.instanceColor.needsUpdate=!0)}for(let v of e.cars){let x=r.corpi[v.id];if(!x)continue;n.ombreVolo??
(n.ombreVolo=[]);let _=(g=n.ombreVolo)[f=v.id]??(g[f]=(()=>{let M=new Ae(new ot(1,1).rotateX(-Math.PI/2),new Qe({map:n.sfVolo??(n.sfVolo=nf()),color:"\
#1a0804",transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3}));return M.renderOrder=3,n.S.add(M),M})()),y=v.c.onBridge?0:nt(v.rx,v.rz),
b=v.rh-y;if(_.visible=!v.via&&!v.cade&&b>.25&&(v.aria||v.sh>.25),_.visible&&(_.position.set(v.rx,y+(ki(v.rx,v.rz)?.2:.06),v.rz),_.rotation.y=-v.ra,_.scale.
set(1.35+b*.16,1,.95+b*.14),_.material.opacity=Ge(.86-b*.14,.42,.8)),v.capriola){let M=2*Math.PI*Ee(Ge((v.volo*v.durataVolo-.06)/(v.durataVolo-.15),0,
1)),S=.26;x.rotation.z+=M,x.position.y+=S*(1-Math.cos(M)),x.position.x+=Math.cos(v.ra)*Math.sin(M)*S,x.position.z+=Math.sin(v.ra)*Math.sin(M)*S}if(v.parte&&
(v.parte=!1,r.schizzi(v.rx,.4,v.rz,v.id===e.io?16:8,"#ffd98a",3.4,3.4)),v.atterra){r.schizzi(v.rx,v.rh+.1,v.rz,8,"#e9c79a",4,2);for(let M=0;M<5;M++)r.
nuvola(v.rx+Math.cos(M*1.26)*.3,v.rh+.04,v.rz+Math.sin(M*1.26)*.3,Math.cos(M*1.26)*1.6,Math.sin(M*1.26)*1.6,.16,.5)}if(t>0&&v.id===e.io&&v.lama&&ki(v.
rx,v.rz)&&Math.random()<.5&&r.schizzi(v.rx,.2,v.rz,1,"#d01a34",1.2,4.4),v.sup!==v.supPrima){v.supPrima=v.sup;let M=Bv[v.sup];M&&r.schizzi(v.rx,v.rh+.15,
v.rz,M[1],M[0],M[2],M[2])}v.sup==="marmellata"&&t>0&&Math.random()<.3&&r.schizzi(v.rx,v.rh+.1,v.rz,1,"#c4142f",2,2.4)}let d=i*.9,m=n.ape;m.position.set(
gr.x+Math.cos(d)*2.6,4+Math.sin(i*2.3)*.5,gr.z+Math.sin(d)*2),m.rotation.set(0,-Math.atan2(Math.cos(d)*2,-Math.sin(d)*2.6),0),n.ali.forEach((v,x)=>v.rotation.
x=(x?1:-1)*(.5+.8*Math.sin(i*70)))}};var gf={T:Fo,terreno:rs,scena:mf,stato:uf,telecamera:{gradi:48,distanza:22,campo:31},prova:{da:{x:405,y:1170,a:0},stato:{latte:{x:16,z:25.4,a:0,rx:2.2,
rz:1.2,i:4,eta:2.6,livello:.8,avviso:2},zucchero:{x:38,z:23,a:0,rx:1.6,rz:.8,i:5,eta:1.6,livello:.5,avviso:1.2},mobili:[],molla:0}}};var yi=globalThis.TTRBoxTrack,xt=n=>n/45,cs=n=>({x:xt(n.x),z:xt(n.y)}),xr=xt(94),iu=es(yi.anchors.map(([n,e])=>[xt(n),xt(e),xr])),{P:_r,N:Hi}=iu,xf=n=>_r[Math.
round(n*Hi)%Hi],Fv=(n,e)=>{let t=1e9;for(let i of _r)t=Math.min(t,(i.x-n)**2+(i.z-e)**2);return Math.sqrt(t)},He={x0:xt(181),x1:xt(2419),z0:xt(146),z1:xt(
1454)},an=.95,sn=.7,oi=2.4,Zn=4.6,wn={x0:He.x0-an-oi,x1:He.x1+an+oi,z0:He.z0-an-Zn,z1:He.z1+an+oi},yt=yi.pockets.map(n=>({id:n.id,ruolo:n.role,...cs(n),
r:xt(n.r),sx:Math.sign(xt(n.x)-(He.x0+He.x1)/2|0),sz:n.y>800?1:-1})),[fn,,bi]=yt,In={z:He.z0-an-1.55,mezza:.55,fondo:.27,da:fn.x,a:bi.x},_a=yi.balls.filter(
n=>![9,10,11].includes(n.n)).map(n=>({...cs(n),r:xt(n.r),n:n.n})),yr=yi.cues.map(n=>({...cs(n),a:n.a,lungo:xt(n.len),grosso:xt(n.w)/2,fine:xt(n.w)*.21,
salto:n.jump})),Si=yi.rack.vertices.map(n=>cs(yi.propWorld(yi.rack,...n))),il=xt(yi.rack.w),Mr=yi.chalks.map(n=>({...cs(n),a:n.a,lato:xt(n.w)})),ru=(n,e,t)=>{
let i=e-n.x,r=t-n.z,a=Math.cos(n.a),s=Math.sin(n.a);return{u:i*a+r*s,v:-i*s+r*a}},nl=Math.SQRT1_2,vf=xt(48),Mi={stecca:.7,tocco:1.25,cade:1.42,fine:1.5,
torna:2.35,n:15,biglia:{x:fn.x-nl*vf,z:fn.z+nl*vf},bianca:{x:xt(2050),z:xt(400)}};Mi.arrivo={x:Mi.biglia.x-nl*xt(80),z:Mi.biglia.z+nl*xt(80)};var mn={
x:20,z:xt(1160),r:.53,quante:12,spessa:.17,crolla:.6};function rl(n,e){let t=yr[1],{u:i,v:r}=ru(t,n,e),a=t.lungo/2-xt(175);return i<a||i>t.lungo/2||Math.
abs(r)>.55?0:2*ye(t.fine,t.grosso,(t.lungo/2-i)/t.lungo)*Ee((.55-Math.abs(r))/.4)}for(let n of _r)n.h=0;var hs=[1,-1].map(n=>_r.map(e=>{let t=e.x+e.nx*
xr*n,i=e.z+e.nz*xr*n,r=t>He.x0+.5&&t<He.x1-.5&&i>He.z0+.5&&i<He.z1-.5&&Fv(t,i)>xr-.03;return{x:t,z:i,p:e,t:e.i/Hi,s:n,libero:r}})),_f=(n,e,t=0)=>n>He.
x0+t&&n<He.x1-t&&e>He.z0+t&&e<He.z1-t,yf=(n,e,t)=>yt.some(i=>Math.hypot(i.x-n,i.z-e)<i.r+t);var au={x0:He.x0-1.5,x1:He.x1+1.5,z0:He.z0-1.5,z1:He.z1+1.5},kv=["#fbf4e2","#f0b81f","#2268d8","#e0342c","#7a45c4","#f07a1c","#1f9a4c","#97262f","#151\
51d","#f0b81f","#2268d8","#e0342c","#9a49c2","#f07a1c","#1f9a4c","#a3203a"],Mf=()=>it(2048,1240,(n,e,t)=>{let i=au,r=e/(i.x1-i.x0),a=t/(i.z1-i.z0),s=m=>(m-
i.x0)*r,o=m=>(m-i.z0)*a,l=6.2832;Ct(5),n.fillStyle="#19745e",n.fillRect(0,0,e,t);for(let[m,g,f]of[[13,17.8,15],[28.9,17.8,16],[44.8,17.8,15]]){let v=n.
createRadialGradient(s(m),o(g),0,s(m),o(g),f*r);v.addColorStop(0,"rgba(120,235,190,.34)"),v.addColorStop(.5,"rgba(90,205,165,.2)"),v.addColorStop(1,"r\
gba(60,160,130,0)"),n.fillStyle=v,n.fillRect(0,0,e,t)}n.lineJoin=n.lineCap="round";for(let m=0;m<6;m++)n.strokeStyle="rgba(190,255,222,.042)",n.lineWidth=
(xr*2+.3-m*.16)*r,n.beginPath(),_r.forEach((g,f)=>f?n.lineTo(s(g.x),o(g.z)):n.moveTo(s(g.x),o(g.z))),n.closePath(),n.stroke();for(let m=0;m<900;m++){let g=ce()*
e,f=ce()*t,v=20+ce()*90;n.strokeStyle=ce()>.5?"rgba(255,255,255,.018)":"rgba(0,30,24,.03)",n.lineWidth=1+ce()*3,n.beginPath(),n.moveTo(g,f),n.lineTo(g+
v,f+(ce()-.5)*5),n.stroke()}for(let m=0;m<26;m++){let g=ce()*Hi|0,f=30+ce()*70,v=(ce()-.5)*2.2,x=ce()*6;n.strokeStyle=`rgba(6,40,34,${.05+ce()*.06})`,
n.lineWidth=.1*r;for(let _ of[-.2,.2]){n.beginPath();let y=!1;for(let b=0;b<f;b++){let M=_r[(g+b)%Hi],S=v+_+Math.sin(b/f*3+x)*.5;if(Math.abs(M.k)>.3){
y=!1;continue}n[y?"lineTo":"moveTo"](s(M.x+M.nx*S),o(M.z+M.nz*S)),y=!0}n.stroke()}}let c=(m,g,f,v)=>{let x=n.createRadialGradient(s(m),o(g),0,s(m),o(g),
f*r);x.addColorStop(0,v[0]),x.addColorStop(1,v[1]),n.fillStyle=x,n.fillRect(s(m)-f*r,o(g)-f*r,f*r*2,f*r*2)};for(let m of Mr)for(let g=0;g<5;g++)c(m.x+
(ce()-.5)*2.6,m.z+(ce()-.5)*2.6,.6+ce()*.9,["rgba(150,205,255,.16)","rgba(150,205,255,0)"]);for(let[m,g,f,v]of[[He.x0,0,1,0],[He.x1,0,-1,0],[0,He.z0,0,
1],[0,He.z1,0,-1]]){let _=n.createLinearGradient(s(m),o(g),s(m+f*1.5),o(g+v*1.5));_.addColorStop(0,"rgba(0,26,24,.62)"),_.addColorStop(.35,"rgba(0,26,\
24,.26)"),_.addColorStop(1,"rgba(0,26,24,0)"),n.fillStyle=_,f?n.fillRect(s(Math.min(m,m+f*1.5)),0,1.5*r,t):n.fillRect(0,o(Math.min(g,g+v*1.5)),e,1.5*a)}
for(let m of _a)c(m.x,m.z+.08,m.r*1.25,["rgba(0,24,22,.75)","rgba(0,24,22,0)"]);let h=(m,g,f)=>{for(let v=0;v<6;v++)n.strokeStyle="rgba(0,24,22,.13)",
n.lineWidth=(f+.5-v*.09)*r,n.beginPath(),n.moveTo(s(m.x),o(m.z)),n.lineTo(s(g.x),o(g.z)),n.stroke()};Si.forEach((m,g)=>h(m,Si[(g+1)%3],il));for(let m of yr){
let g=Math.cos(m.a)*m.lungo/2,f=Math.sin(m.a)*m.lungo/2;h({x:m.x-g,z:m.z-f},{x:m.x+g,z:m.z+f},m.grosso)}for(let m of Mr){n.save(),n.translate(s(m.x),o(
m.z)),n.rotate(m.a);for(let g=0;g<6;g++){let f=(m.lato+.6-g*.1)*r;n.fillStyle="rgba(0,24,22,.13)",n.fillRect(-f/2,-f/2,f,f)}n.restore()}for(let m of hs){
let g=m.findIndex(v=>!v.libero);g=Math.max(0,g);let f=m.map((v,x)=>m[(x+g)%Hi]);for(let[v,x]of[[.15,"rgba(214,255,226,.2)"],[.085,"rgba(244,255,236,.8\
6)"]]){n.strokeStyle=x,n.lineWidth=v*r,n.lineCap="butt",n.setLineDash([.52*r,.42*r]);let _=!1;n.beginPath();for(let y of f){if(!y.libero){_=!1;continue}
n[_?"lineTo":"moveTo"](s(y.x),o(y.z)),_=!0}n.stroke()}}n.setLineDash([]);for(let m=0;m<2600;m++){let g=hs[m%2],f=g[ce()*Hi|0];f.libero&&(n.fillStyle=ce()>
.45?"rgba(33,120,98,.5)":"rgba(235,255,235,.3)",n.beginPath(),n.arc(s(f.x)+(ce()-.5)*7,o(f.z)+(ce()-.5)*7,.5+ce()*1.5,0,l),n.fill())}let u=xf(0),p=10,
d=xr*2/p;n.save(),n.translate(s(u.x),o(u.z)),n.rotate(u.a);for(let m=0;m<3;m++)for(let g=0;g<p;g++)n.fillStyle=(m+g)%2?"rgba(12,44,40,.9)":"rgba(250,2\
47,226,.94)",n.fillRect((m-1.5)*d*r,(g-p/2)*d*r,d*r+.5,d*r+.5);n.restore();for(let m of yt)c(m.x,m.z,2.1,["rgba(0,18,18,.55)","rgba(0,18,18,0)"])}),bf=()=>it(
256,256,n=>{Ct(19);let e=n.createImageData(256,256);for(let t=0;t<65536;t++){let i=t%256,r=t>>8,a=128+((i+r)%4?0:30)-((i-r+512)%6?0:26)+(ce()+ce()-1)*
70;e.data.set([a,a,a,255],t*4)}n.putImageData(e,0,0)},{rep:!0,srgb:!1}),Sf=()=>it(1024,256,n=>{Ct(33);let e=n.createLinearGradient(0,0,0,256);e.addColorStop(
0,"#8a3a1e"),e.addColorStop(.5,"#6c2712"),e.addColorStop(1,"#84361b"),n.fillStyle=e,n.fillRect(0,0,1024,256);for(let t=0;t<150;t++){let i=ce()*256,r=.8+
ce()*7,a=ce()*6,s=4+ce()*12;n.fillStyle=ce()>.42?`rgba(44,10,6,${.05+ce()*.11})`:`rgba(255,160,92,${.03+ce()*.055})`,n.beginPath();for(let o=0;o<=1024;o+=
32)n.lineTo(o,i+Math.sin(o/1024*6.2832+a)*s);for(let o=1024;o>=0;o-=32)n.lineTo(o,i+r+Math.sin(o/1024*6.2832+a)*s);n.fill()}},{rep:!0}),Tf=()=>it(1024,
1024,n=>{for(let e=0;e<16;e++){let t=e%4*256,i=(e>>2)*256,r=kv[e];if(n.save(),n.beginPath(),n.rect(t,i,256,256),n.clip(),n.fillStyle=e>8?"#fbf4e2":r,n.
fillRect(t,i,256,256),e>8&&(n.fillStyle=r,n.fillRect(t,i+72,256,112)),e)for(let a of[64,192])n.save(),n.translate(t+a,i+128),n.scale(1,2),n.fillStyle=
"#fbf4e2",n.beginPath(),n.arc(0,0,21,0,6.3),n.fill(),n.fillStyle="#14141c",n.font="900 "+(e>9?23:28)+'px "Arial Black",system-ui,sans-serif',n.textAlign=
"center",n.textBaseline="middle",n.fillText(e,0,1),(e===6||e===9)&&n.fillRect(-7,11,14,2.4),n.restore();else for(let a of[64,192])n.fillStyle="#d8392f",
n.beginPath(),n.ellipse(t+a,i+128,5,10,0,0,6.3),n.fill();n.restore()}}),wf=()=>it(256,256,n=>{n.fillStyle="#3a1c3e",n.fillRect(0,0,256,256);for(let[e,
t]of[[0,0],[128,128],[256,0],[0,256],[256,256]])for(let[i,r]of[[118,"#472549"],[86,"#56294d"],[54,"#7a3a4a"],[24,"#c07a3c"]])n.fillStyle=r,n.beginPath(),
n.moveTo(e,t-i),n.lineTo(e+i,t),n.lineTo(e,t+i),n.lineTo(e-i,t),n.fill();Ct(8);for(let e=0;e<5e3;e++)n.fillStyle=ce()>.5?"rgba(255,255,255,.035)":"rgb\
a(0,0,0,.09)",n.fillRect(ce()*256,ce()*256,2,2)},{rep:!0}),Ef=()=>it(256,8,n=>{let e=n.createLinearGradient(0,0,256,0);e.addColorStop(0,"rgba(255,255,\
255,0)"),e.addColorStop(.06,"rgba(255,255,255,.9)"),e.addColorStop(.3,"rgba(255,255,255,.4)"),e.addColorStop(.7,"rgba(255,255,255,.07)"),e.addColorStop(
1,"rgba(255,255,255,0)"),n.fillStyle=e,n.fillRect(0,0,256,8)},{rep:!0,srgb:!1});var on=ue("#d9a441"),St=40/45,cu=new C,hu=new st,Gv=-.84,ou=Math.PI*2;function uu(n,e,t,i,r){let a=h=>ye(i,r,h),s=t,o=[[0,.7],[.004,1],[.03,1.02],[.27,
1.02],[.275,1.05],[.3,1.05],[.305,1],[.955,1],[.956,1.04],[.985,1.02],[.986,.98],[.997,.9],[1,.4]],l=[];for(let h=0;h<o.length-1;h++)if(l.push(o[h]),o[h+
1][0]-o[h][0]>.1)for(let u=1;u<6;u++)l.push([ye(o[h][0],o[h+1][0],u/6),o[h][1]]);l.push(o.at(-1));let c=new hn(l.map(([h,u])=>new re(Math.max(.001,a(h)*
u),h*s)),20).rotateZ(-Math.PI/2).translate(-s/2,0,0);n.da(e,c,(h,u,p)=>{let d=h/s+.5,m=Math.atan2(p,u),g=.94+.1*Math.sin(d*60+m*2)*Math.sin(d*19);return d<
.03?[.05,.045,.06]:d<.272?Math.sin(d*s*34)>0?[.16,.07,.1]:[.09,.04,.07]:d<.303?on:d<.42&&Math.abs(Math.sin(m*2+.6))>(d-.3)*7.4?[.24,.06,.035]:d<.955?[
.93*g,.66*g,.34*g]:d<.986?[1,.97,.88]:[.13,.38,.74]})}function Cf(n,e=30){let t=new Gt(St,e,Math.round(e*.66)),i=t.attributes.uv;for(let r=0;r<i.count;r++)
i.setXY(r,(n%4+.004+i.getX(r)*.992)/4,1-((n>>2)+1-(.008+i.getY(r)*.984))/4);return t}var lu=n=>hu.setFromEuler(new bt(Gv+Math.sin(n*7)*.16,Math.sin(n*
5)*.4,Math.sin(n*3)*.3,"YXZ"));function Vv(n){let e=[],t=[],i=[],r=[];for(let[s,o]of n){let l=e.length/3,c=s.clone().applyMatrix4(o);e.push(...c.attributes.
position.array),t.push(...c.attributes.normal.array),i.push(...c.attributes.uv.array);for(let h of c.index.array)r.push(h+l)}let a=new ke;return a.setAttribute(
"position",new Se(e,3)),a.setAttribute("normal",new Se(t,3)),a.setAttribute("uv",new Se(i,2)),a.setIndex(r),a}var Hv=()=>{let n=new qt([[-.3,.62],[.02,
.62],[.44,0],[.02,-.62],[-.3,-.62],[.12,0]].map(e=>new re(...e)));return new hr(n).rotateX(-Math.PI/2)},Wv=(n,e)=>{let t=new Ye,i=ue(n),r=ue(e),a=28,s=mn.
spessa/2,o=mn.r,l=(c,h,u)=>[Math.cos(h/a*ou)*c,u,Math.sin(h/a*ou)*c];for(let c=0;c<a;c++){let h=c%4<2?i:r;t.quad(l(o,c+1,-s),l(o,c,-s),l(o,c,s),l(o,c+
1,s),h.map(u=>u*.82),h);for(let[u,p,d]of[[1,.68,h],[.68,.55,r],[.55,0,i]])t.quad(l(u*o,c+1,s),l(u*o,c,s),l(p*o,c,s),l(p*o,c+1,s),d),t.quad(l(u*o,c,-s),
l(u*o,c+1,-s),l(p*o,c+1,-s),l(p*o,c,-s),d)}return t.geo()};function Rf(n){let{S:e}=n,t=new ze({map:Tf(),roughness:.1,metalness:.02,envMapIntensity:.75}),
i=new Ce,r=new C(1,1,1);n.metti(Vv(_a.map(g=>[Cf(g.n,34),i.compose(cu.set(g.x,St,g.z),lu(g.n),r).clone()])),t);let a=new Qe({map:n.sfTondo,color:"#002\
01c",transparent:!0,opacity:.75,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),s=new ot(St*2.9,St*2.9).rotateX(-Math.PI/2),o=g=>{let f=new Ae(
Cf(g),t),v=new Ae(s,a);return f.castShadow=f.receiveShadow=!0,v.renderOrder=1,e.add(f,v),f.quaternion.copy(lu(g)),f.visible=v.visible=!1,{m:f,o:v,n:g,
x:null,z:null}},l=new Ye;uu(l,J(-8.5,0,0),17,.37,.15);let c=new Ae(l.geo(),n.mat.lucido);c.castShadow=!0,c.visible=!1,c.rotation.order="YXZ",e.add(c);
let h=(g,f,v,x,_,y)=>y.map(b=>{let M=new Ae(Hv(),new Qe({color:_,transparent:!0,opacity:.3,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));return M.
position.set(g.x+f*b,.03,g.z+v*b),M.rotation.y=-x,M.renderOrder=2,e.add(M),M}),u=Math.SQRT1_2,p=[.497,.868],d=new ze({vertexColors:!0,roughness:.66}),
m=[["#d92b2b","#fff7ea"],["#2a63d6","#fff7ea"],["#fff7ea","#d92b2b"]].map(g=>{let f=new Cn(Wv(...g),d,Math.ceil(mn.quante/3));return f.castShadow=f.receiveShadow=
!0,f.frustumCulled=!1,e.add(f),f});n.mosse={fiches:m,biglie:new Map,nuova:o,stecca:c,porta:o(Mi.n),bianca:o(0),chiama:o(0),tiro:null,oro:h(fn,-u,u,-Math.
PI/4,"#ffd257",[2.45,1.72]),azzurro:h(bi,...p,Math.atan2(p[1],p[0]),"#5fe0ff",[1.72,2.45])}}function Ti(n,e,t,i,r=1,a=1){let{m:s,o}=n;if(n.x!=null&&a){
let l=e-n.x,c=i-n.z,h=Math.hypot(l,c);h>1e-5&&h<2&&s.quaternion.premultiply(hu.setFromAxisAngle(cu.set(c/h,0,-l/h),h/St*a))}n.x=e,n.z=i,s.visible=r>.01,
s.position.set(e,t,i),s.scale.setScalar(Math.max(.001,r)),o.visible=s.visible&&t>.3&&t<St+2.5,o.position.set(e,.016,i),o.scale.setScalar(r*(1+(t-St)*.12))}
var us=n=>{n.m.visible=n.o.visible=!1,n.x=null};function su(n,e,t,i,r,a,s,o){if(n.visible=s>-o&&s<.7,!n.visible)return;let l=s<0?8*(1-Ee((s+o)/Math.min(
.38,o*.55))):9*Ee((s-.14)/.5),c=s<-.2?.55-.3*Math.cos((s+.2)*ou/.46)+.3:s<0?1.15*(1-((s+.2)/.2)**3):-.55*Ee(s/.1),h=St+c;n.rotation.set(0,-r,-a),n.position.
set(e-Math.cos(r)*Math.cos(a)*h,t+Math.sin(a)*h+l,i-Math.sin(r)*Math.cos(a)*h)}function Pf(n,e,t,i,r){let a=n.mosse,{stecca:s}=a;s.visible=!1,Jv(n,e,r);
for(let x of e.biglie){let _=a.biglie.get(x.n);_||a.biglie.set(x.n,_=a.nuova(x.n)),x.via?us(_):Ti(_,x.x,St+x.y,x.z)}let o=e.tiro;o?a.tiro={...o,via:0}:
a.tiro&&(a.tiro.via+=t,a.tiro.via>.45&&(a.tiro=null));let l=a.tiro;if(l){let x=Math.cos(l.a),_=Math.sin(l.a),y=l.colpita?1.78+.27*Ee(l.eta/.3):ye(4.78,
1.78,Ge((l.eta-1.25)/.55,0,1)),b=l.colpita?1:Ge(l.eta/.28,0,1),M=l.colpita?Ge((l.eta-.16)/.4,0,1):Ge(l.via/.3,0,1),S=St+3*(1-b*(2-b))+1.5*Math.sin(M*1.6);
M>=1?us(a.chiama):Ti(a.chiama,l.x-x*y,S,l.z-_*y,(.3+.7*b)*(1-M*M)),!l.colpita&&M===0?su(s,l.x-x*4.78,St,l.z-_*4.78,l.a,.15,l.eta-1.25,1.25):l.colpita&&
su(s,l.x-x*4.78,St,l.z-_*4.78,l.a,.15,l.eta+.55,1.25),l.colpita&&!l.botto&&(l.botto=!0,r.schizzi(l.x-x*.9,St,l.z-_*.9,8,"#dff3ff",2.4,2)),o&&(o.botto=
l.botto)}else us(a.chiama);let c=Mi,h=e.colpo,u=c.biglia,p=c.bianca,d=c.arrivo,m=Math.atan2(d.z-p.z,d.x-p.x);if(h==null)Ti(a.bianca,p.x,St,p.z),Ti(a.porta,
u.x,St,u.z);else{if(su(s,p.x,St,p.z,m,.5,h-c.stecca,c.stecca),h<c.stecca||h>c.torna)Ti(a.bianca,p.x,St,p.z);else if(h<c.tocco){let x=(h-c.stecca)/(c.tocco-
c.stecca);Ti(a.bianca,ye(p.x,d.x,x),St+7.6*x*(1-x),ye(p.z,d.z,x),1,1.4)}else{let x=(h-c.tocco)/(c.torna-c.tocco),_=1-(1-x)**1.7,y=x<.62?5.4*(x/.62)*(1-
x/.62):1.6*((x-.62)/.38)*(1-(x-.62)/.38);Ti(a.bianca,ye(d.x,p.x,_),St+y,ye(d.z,p.z,_),1,1.3)}if(h<c.tocco)Ti(a.porta,u.x,St,u.z);else if(h<c.cade+.5){
let x=Ge((h-c.tocco)/(c.cade-c.tocco),0,1),_=Math.max(0,h-c.cade+.06);Ti(a.porta,ye(u.x,fn.x,x),St-.5*x*x-13*_*_,ye(u.z,fn.z,x))}else us(a.porta);if(h>=
c.tocco&&!(a.fatto>=1)&&(a.fatto=1,r.schizzi((u.x+d.x)/2,St,(u.z+d.z)/2,14,"#e8f6ff",3,3)),h>=c.cade&&!(a.fatto>=2)){a.fatto=2,r.schizzi(fn.x,.3,fn.z,
26,"#ffd257",3.4,5,1.4);for(let x=0;x<8;x++)r.nuvola(fn.x+Math.cos(x*.8),.1,fn.z+Math.sin(x*.8),Math.cos(x*.8)*2,Math.sin(x*.8)*2,.2,.6)}}let g=e.aperta?
1:0;a.acceso=ye(a.acceso??g,g,1-Math.exp(-t*5));let f=a.acceso,v=x=>.62+.38*Math.sin(i*5-x*1.3);a.oro.forEach((x,_)=>{x.material.opacity=ye(.26,.95,f)*
ye(1,v(_),f)}),a.azzurro.forEach((x,_)=>{x.material.opacity=ye(.26,.9,f)*ye(1,v(_),f)}),n.anelli.A.emissiveIntensity=ye(.12,1.15+.35*Math.sin(i*5),f),
n.anelli.C.emissiveIntensity=ye(.12,1.05+.3*Math.sin(i*5-2),f),n.scia.opacity=.75*f,n.scia.map.offset.x=i*1.1%1}var Xv=new Ce,jv=new st,qv=new C(1,1,1),
Yv=new C(0,1,0),Zv=new C;function Jv(n,e,t){let i=n.mosse.fiches;for(let r of e.fiches)i[r.i%3].setMatrixAt(r.i/3|0,Xv.compose(cu.set(r.x,r.y,r.z),hu.
setFromAxisAngle(Zv.set(Math.cos(r.asse),0,Math.sin(r.asse)),r.tilt).multiply(jv.setFromAxisAngle(Yv,r.giro)),qv));for(let r of i)r.visible=e.fiches.length>
0,r.instanceMatrix.needsUpdate=!0;e.crollo>=mn.crolla&&!n.mosse.crollata&&(n.mosse.crollata=!0,t.schizzi(mn.x,1,mn.z,14,"#fff7ea",3,3))}function If(n){
let e=n.mosse;e.tiro=null,e.fatto=0,e.acceso=null,e.crollata=!1;for(let t of[...e.biglie.values(),e.porta,e.bianca,e.chiama])us(t),t.m.quaternion.copy(
lu(t.n))}var $v=globalThis.TTRBoxTrack,Qv=["#e8b23a","#d8453c","#3d8fd1","#e9e4d8"],e1=[...$v.balls.filter(n=>[9,10,11].includes(n.n)).map(n=>({x:n.x/45,z:n.y/
45})),Mi.biglia,Mi.bianca],t1=(n,e)=>!_f(n,e,.4)||yf(n,e,.75)||[..._a,...e1].some(t=>Math.hypot(t.x-n,t.z-e)<1.35)||Mr.some(t=>Math.hypot(t.x-n,t.z-e)<
t.lato*.72+.35)||yr.some(t=>{let{u:i,v:r}=ru(t,n,e);return Math.abs(r)<.8&&Math.abs(i)<t.lungo/2+.5})||Si.some((t,i)=>{let r=Si[(i+1)%3],a=r.x-t.x,s=r.
z-t.z,o=Math.max(0,Math.min(1,((n-t.x)*a+(e-t.z)*s)/(a*a+s*s)));return Math.hypot(t.x+a*o-n,t.z+s*o-e)<.75}),Lf=["tappo","nocciolina","tappo","dado"];
function zf(){let n=da(23),e=0,t=Ko(hs.flatMap(i=>i.filter(r=>r.libero)),(i,r)=>{if(t1(i.x,i.z))return null;let a=n(),s=n(),o=Math.abs(i.p.k)>.14,l=r%
5===3,c=l?Lf[e++%Lf.length]:o?r%2?"rossa":"bianca":r%2?"blu":"bianca",h={tipo:c,fiche:!l,porta:!1,ry:a*6.3,s:1+s*.06,alza:0};return c==="tappo"?Object.
assign(h,{c:Qv[e%4],rx:s*.12-.06}):c==="nocciolina"?Object.assign(h,{alza:.12,k:.9+s*.2}):c==="dado"&&Object.assign(h,{alza:.14,c:e%8?"#fff6ea":"#ff56\
48"}),h});for(let i of t)i.y=i.alza;return{pezzi:t}}var Ma=Math.PI*2,Uf=ue("#4a2016"),al=ue("#fbf1da"),Ey=ue("#141018"),Ay=ue("#b9c0cc"),Df=ue("#2aa07c"),du=-22,fu=(n,e,t,i=12,r=8)=>new Gt(1,i,r).scale(
n,e,t),Nf=n=>[n,n,n],pu=(n,e)=>()=>{let t=new Ye,i=ue(n),r=ue(e),a=24,s=.1,o=(l,c,h)=>[Math.cos(c/a*Ma)*l,h,Math.sin(c/a*Ma)*l];for(let l=0;l<a;l++){let c=l%
4<2?i:r;t.quad(o(.31,l+1,0),o(.31,l,0),o(.3,l,s),o(.3,l+1,s),c.map(h=>h*.7),c);for(let[h,u,p]of[[.3,.205,c],[.205,.165,r],[.165,0,i]])t.quad(o(h,l+1,s),
o(h,l,s),o(u,l,s),o(u,l+1,s),p)}return t.geo()},n1={rossa:pu("#d92b2b","#fff7ea"),bianca:pu("#fff7ea","#d92b2b"),blu:pu("#2a63d6","#fff7ea"),tappo:()=>{
let n=new Ye,e=42,t=new lt(.25,.32,.14,e,1,!0).translate(0,.07,0),i=t.attributes.position;for(let r=0;r<i.count;r++)if(i.getY(r)<.05){let a=r%2?.9:1.05;
i.setX(r,i.getX(r)*a),i.setZ(r,i.getZ(r)*a)}return t.computeVertexNormals(),n.da(null,t,[1,1,1],{ao:.7}),n.da(null,new Gt(.7,e,4,0,Ma,0,.366).translate(
0,-.513,0),(r,a,s)=>Math.hypot(r,s)>.15&&Math.hypot(r,s)<.185?Nf(1.5):Nf(1)),n.geo()},nocciolina:()=>{let n=new Ye,e=(t,i,r)=>{let a=.8+.3*Math.abs(Math.
sin(t*22)*Math.sin(r*24+1));return[.86*a,.62*a,.34*a]};for(let[t,i]of[[-.13,.15],[.14,.135]])n.da(J(t,i-.13,0),fu(i*1.15,i,i,12,9),e);return n.da(null,
fu(.13,.1,.1),e),n.geo()},dado:()=>{let n=new Ye,e=.14,t=[.13,.05,.04];n.da(null,new vt(.28,.28,.28),[1,1,1],{ao:.82});let i=(r,a)=>{for(let[s,o]of a)
n.da(r.clone().multiply(J(s*.08,e+.002,o*.08)),new jt(.032,8).rotateX(-Math.PI/2),t)};return i(J(),[[-1,-1],[1,1],[0,0],[-1,1],[1,-1]]),i(J(0,0,0,0,Math.
PI/2),[[-1,-1],[1,1],[0,0]]),i(J(0,0,0,0,-Math.PI/2),[[-1,1],[1,-1],[1,1],[-1,-1]]),i(J(0,0,0,0,0,Math.PI/2),[[-1,1],[1,-1]]),i(J(0,0,0,0,0,-Math.PI/2),
[[0,0]]),n.geo()}};function Of(n){n.mat.cromo.envMapIntensity=1,n.mat.cromo.roughness=.24;let e={W:n,S:n.S,FO:n.FO,FL:n.FL,FC:n.FC,FN:n.FN,metti:n.metti};
i1(e),a1(e),o1(e),l1(e),c1(e),h1(e),u1(e),Rf(n),No(n,zf().pezzi,n1,new ze({vertexColors:!0,roughness:.42}),"#f4e3b8")}function i1({W:n,metti:e}){let t=au,
i=new qt([[t.x0,t.z0],[t.x1,t.z0],[t.x1,t.z1],[t.x0,t.z1]].map(([c,h])=>new re(c,-h)));for(let c of yt){let h=new ar;h.absarc(c.x,-c.z,c.r+.02,0,Ma,!0),
i.holes.push(h)}let r=new hr(i,40).rotateX(-Math.PI/2),a=r.attributes.position,s=r.attributes.uv;for(let c=0;c<a.count;c++)s.setXY(c,(a.getX(c)-t.x0)/
(t.x1-t.x0),1-(a.getZ(c)-t.z0)/(t.z1-t.z0));let o=new ze({map:Mf(),roughness:.94}),l={trama:{value:bf()}};o.onBeforeCompile=c=>{Object.assign(c.uniforms,
l),c.vertexShader=`varying vec2 vXZ;
`+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vXZ=position.xz;`),c.fragmentShader=`varying vec2 vXZ;uniform sampler2D trama;
`+c.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
  {float a=texture2D(trama,vXZ*.62).r,b=texture2D(trama,vXZ*.11).g;diffuseColor.rgb*=.80+.26*a+.14*b;}`)},e(r,o,{ombra:!1})}var r1=[[yt[2].x,yt[1].x,(n,e)=>[
n,He.z0-e],Zn],[yt[1].x,yt[0].x,(n,e)=>[n,He.z0-e],Zn],[yt[3].x,yt[4].x,(n,e)=>[n,He.z1+e],oi],[yt[4].x,yt[5].x,(n,e)=>[n,He.z1+e],oi],[yt[2].z,yt[3].
z,(n,e)=>[He.x0-e,n],oi],[yt[0].z,yt[5].z,(n,e)=>[He.x1+e,n],oi]],ya=1.75,br=2.3;function a1({W:n,FO:e,FL:t,FC:i,metti:r}){let a=[],s=[],o=[],l=[],c=(v,x,_,y)=>{
let b=0;for(let M=1;M<v.length;M++){let[S,P,U]=v[M-1],[B,N,O]=v[M],F=Math.hypot(B-S,N-P),k=(z,T,D)=>{let[G,ne]=y(z,T);return[G,D,ne]},q=k(x,S,P),X=k(_,
S,P),te=k(_,B,N),$=k(x,B,N),ge=[X[0]-q[0],0,X[2]-q[2]],xe=[$[0]-q[0],$[1]-q[1],$[2]-q[2]],K=[ge[1]*xe[2]-ge[2]*xe[1],ge[2]*xe[0]-ge[0]*xe[2],ge[0]*xe[1]-
ge[1]*xe[0]],H=Math.hypot(...K);K=K.map(z=>z/H);let Q=y(0,1),he=y(0,0),le=Q[0]-he[0],E=Q[1]-he[1],w=-(N-P)/F,A=(B-S)/F,L=K[0]*le*w+K[1]*A+K[2]*E*w>0,I=[
[q,x,b,U],[X,_,b,U],[te,_,b+F,O],[$,x,b+F,O]];for(let z of L?[0,1,2,0,2,3]:[0,2,1,0,3,2]){let[T,D,G,ne]=I[z];a.push(...T),s.push(...L?K:K.map(V=>-V)),
o.push(D/9,G/2.6),l.push(ne,ne,ne)}b+=F}},h=an,u=sn,p=v=>[[h,.3,.5],[h,u-.1,.9],[h+.08,u,1],[h+v-.1,u,1],[h+v,u-.1,.95],[h+v,-.5,.6],[h+v-.5,-2.8,.22]],
d=He.z0-In.z,m=In.mezza,g=[[h,.3,.5],[h,u-.1,.9],[h+.08,u,1],[d-m-.05,u,1],[d-m,u-.05,.8],[d-m,In.fondo,.3],[d+m,In.fondo,.42],[d+m,u-.05,.8],[d+m+.05,
u,1],[h+Zn-.1,u,1],[h+Zn,u-.1,.95],[h+Zn,-2.8,.3]];r1.forEach(([v,x,_,y],b)=>{let M=b<4,S=v+(M&&b%2?ya:br)-.1,P=x-(M&&b%2===0?ya:br)+.1;c(y===Zn?g:p(y),
S,P,_),s1(e,_,v+(M&&b%2?1.22:1.28),x-(M&&b%2===0?1.22:1.28));let U=(N,O,F,k,q)=>{let[X,te]=_(N,O);t.box(J(X,F,te,b>3?Math.PI/2:0),k,.02,q,on,{y0:0})};
U((S+P)/2,h+.13,u,P-S,.05),y!==Zn&&U((S+P)/2,h+y-.2,u,P-S,.05);let B=M?[1,2,3].map(N=>200/45+(N+(b%2?4:0))*275/45):[1,2,3].map(N=>(145+N*325)/45);for(let N of B){
let[O,F]=_(N,y===Zn?h+.52:h+y*.52),k=b>3?Math.PI/2:0;t.poli(J(O,u+.012,F,k),[[-.34,0,0],[0,0,.24],[.34,0,0],[0,0,-.24]],on),t.poli(J(O,u+.02,F,k),[[-.26,
0,0],[0,0,.175],[.26,0,0],[0,0,-.175]],al)}});let f=new ke;for(let[v,x,_]of[["position",a,3],["normal",s,3],["uv",o,2],["color",l,3]])f.setAttribute(v,
new Se(x,_));n.legno=new ze({map:Sf(),vertexColors:!0,roughness:.56,metalness:.02,envMapIntensity:.75}),r(f,n.legno)}function s1(n,e,t,i){let r=[[.32,
0,.5],[0,.25,.8],[0,.38,1.25],[.14,.45,1.3],[an,.6,1]],a=(l,[c,h])=>{let u=l===t?1:-1,[p,d]=e(l-u*.3*c/an,c);return[p,h,d]},s=l=>Df.map(c=>c*l[2]),o=e(
0,1)[1]<e(0,0)[1]||e(0,1)[0]>e(0,0)[0]==e(1,0)[1]>e(0,0)[1];for(let l=1;l<r.length;l++){let c=r[l-1],h=r[l],u=[a(t,c),a(i,c),a(i,h),a(t,h)],p=[s(c),s(
c),s(h),s(h)];for(let d of o?[[0,1,2],[0,2,3]]:[[1,0,3],[1,3,2]])n.tri(...d.map(m=>u[m]),...d.map(m=>p[m]))}for(let l of[t,i]){let c=[...r.map(u=>a(l,
u)),a(l,[an,0])],h=l===t===o;for(let u=1;u<c.length-1;u++){let p=h?[c[0],c[u],c[u+1]]:[c[0],c[u+1],c[u]];n.tri(...p,Df.map(d=>d*.62))}}}function o1({W:n,
S:e,FO:t,FL:i,FC:r,metti:a}){let l=(u,p)=>{let d=1.02+u,m=an+u,g=Math.sqrt(d*d-m*m),f=Math.atan2(m,-g),v=p?Math.atan2(m,g):Math.atan2(-g,m);return Array.
from({length:15},(x,_)=>{let y=ye(f,v,_/14);return[Math.cos(y)*d,Math.sin(y)*d]})},c=(u,p,d)=>{let m=br-u,g=an+u,f=1.2,v=p-u,x=d-u;return[[-m,g],...l(
u),[g,-m],[v,-m],...Array.from({length:7},(_,y)=>[v-f+Math.cos(y*Math.PI/12)*f,x-f+Math.sin(y*Math.PI/12)*f]),[-m,x]]},h=(u,p)=>{let d=ya-u,m=an+u,g=p-
u;return[[-d,m],...l(u,!0),[d,m],[d,g],[-d,g]]};for(let u of yt){let p=an+(u.sz<0?Zn:oi)+.12,d=an+oi+.12,m=u.sx||1,g=(M,S,P,U,B)=>{let N=new qt((u.sx?
c(M,d,p):h(M,p)).map(([O,F])=>new re(u.x+m*O,-(u.z+u.sz*F))));U.da(J(0,S,0),new Pn(N,{depth:P-S,bevelEnabled:!1}).rotateX(-Math.PI/2),B,{ao:.62,su:1.05})};
g(0,-2.8,sn-.12,t,Uf.map(M=>M*.5)),g(0,sn-.12,sn+.06,i,on),g(.13,sn+.06,sn+.13,t,Uf);let f=u.sx?c(.3,d,p):h(.3,p);for(let M=0;M<f.length;M++){let S=f[M],
P=f[(M+1)%f.length],U=Math.hypot(P[0]-S[0],P[1]-S[1]),B=Math.max(1,Math.round(U/.34));for(let N=0;N<B;N++){let O=(N+.5)/B,F=ye(S[0],P[0],O),k=ye(S[1],
P[1],O),q=(P[0]-S[0])*m,X=(P[1]-S[1])*u.sz;t.box(J(u.x+m*F,sn+.13,u.z+u.sz*k,-Math.atan2(X,q)),Math.min(.2,U/B*.6),.014,.045,ue("#e9c48a"))}}for(let[M,
S]of u.sx?[[d-.75,p-.75],[-br+.62,p-.62],[d-.62,-br+.62]]:[[-1.15,1.75],[1.15,1.75],[-1.15,p-.55],[1.15,p-.55]]){let P=J(u.x+m*M,sn+.13,u.z+u.sz*S);r.
cil(P,.15,.13,.06,14,on),t.box(P.clone().multiply(J(0,.06,0,M+S)),.2,.008,.035,ue("#6e4412"))}let v=32,x=[0,-.5,-1.4,-2.6],_=[[.42,.2,.13],[.2,.09,.06],
[.06,.03,.025],[.012,.008,.01]];for(let M=0;M<3;M++)for(let S=0;S<v;S++){let P=S/v*Ma,U=(S+1)/v*Ma,B=u.r*(1+.02-M*.03),N=u.r*(.99-M*.03),O=(F,k,q)=>[u.
x+Math.cos(F)*k,q,u.z+Math.sin(F)*k];t.quad(O(P,N,x[M+1]),O(U,N,x[M+1]),O(U,B,x[M]),O(P,B,x[M]),_[M+1],_[M])}t.da(J(u.x,-2.55,u.z),new jt(u.r,24).rotateX(
-Math.PI/2),[.01,.008,.012]);let y={entry:"#ffc93c",exit:"#46d6ff",hazard:"#5b3a24"}[u.ruolo],b=new nn(u.r+.05,u.ruolo==="hazard"?.07:.1,10,44).rotateX(
Math.PI/2).translate(u.x,.035,u.z);if(u.ruolo==="hazard")i.da(null,b,ue(y));else{let M=a(b,new ze({color:y,emissive:y,emissiveIntensity:.5,roughness:.25,
metalness:.3}),{ombra:!1});(n.anelli??(n.anelli={}))[u.id]=M.material}}}function l1({W:n,S:e,FO:t,FC:i,FN:r}){let{z:a,mezza:s,fondo:o,da:l,a:c}=In,h=c+
br-.1,u=l-br+.1,p=yt[1].x,d=[[h,p-ya+.1],[p+ya-.1,u]];for(let[g,f]of d)for(let v of[-.3,.3])i.da(J((g+f)/2,o+.05,a+v),new lt(.045,.045,f-g,8).rotateZ(
Math.PI/2),on);for(let[g,f]of d)for(let[v,x]of[[g+.11,1],[f-.11,-1]]){let _=(y,b)=>[v,y,a+b];t.poli(null,x>0?[_(o,s),_(o,-s),_(sn,-s),_(sn,s)]:[_(o,-s),
_(o,s),_(sn,s),_(sn,-s)],[.012,.008,.012])}for(let g=h+.8;g<u;g+=1.55)Math.abs(g-p)>ya+.2&&r.da(J(g,sn-.3,a-s+.04),new Gt(.075,8,6),ue("#ffd58a",1.5));
let m=Ef();m.repeat.set(5,1),n.scia=new Qe({map:m,color:"#ffcf5a",transparent:!0,opacity:0,blending:la,depthWrite:!1});for(let[g,f]of d){let v=new ot(
f-g,.34).translate((g+f)/2,.36,a-s+.025),x=new Ae(v,n.scia),_=new Ae(new ot(f-g,s*1.5).rotateX(-Math.PI/2).translate((g+f)/2,o+.02,a),n.scia);e.add(x,
_)}}function c1({FO:n,FL:e}){for(let a of yr)uu(e,J(a.x,a.grosso*.98,a.z,-a.a,0,-Math.atan2(a.grosso-a.fine,a.lungo)*.98),a.lungo,a.grosso,a.fine);let t=ue(
"#8f3f1d"),i=ue("#bd8450"),r=il;Si.forEach((a,s)=>{let o=Si[(s+1)%3],l=Math.hypot(o.x-a.x,o.z-a.z),c=J((a.x+o.x)/2,0,(a.z+o.z)/2,-Math.atan2(o.z-a.z,o.
x-a.x));e.box(c,l,.54,r,t,{ao:.5,su:1}),e.box(c,l,.05,r*.62,i,{y0:.54,ao:1,su:1}),e.poli(c.clone().multiply(J(0,.597,0)),[[-.4,0,0],[0,0,.14],[.4,0,0],
[0,0,-.14]],al),e.cil(J(a.x,0,a.z),r*.62,r*.58,.62,20,t,{ao:.5}),e.cil(J(a.x,0,a.z),r*.3,r*.3,.66,14,on)});for(let a of Mr){let s=a.lato,o=s*.76,l=J(a.
x,0,a.z,-a.a),c=22,h=new ot(s*.97,s*.97,c,c).rotateX(-Math.PI/2),u=h.attributes.position;n.box(l,s,o*.66,s,ue("#1d4694"),{ao:.5,su:1.05}),n.box(l,s*1.012,
o*.05,s*1.012,ue("#f0dcae"),{y0:o*.52,ao:1,su:1});let p=s*.485,d=o*.66,m=ue("#4d9ad8",.75),g=ue("#6cb8f0"),f=[[p,p],[p,-p],[-p,-p],[-p,p]];for(let v=0;v<
4;v++){let[x,_]=f[v],[y,b]=f[(v+1)%4];n.quad(n.v3(l,[x,d,_]),n.v3(l,[y,d,b]),n.v3(l,[y,o+.012,b]),n.v3(l,[x,o+.012,_]),m,g)}for(let v=0;v<u.count;v++){
let x=Math.hypot(u.getX(v),u.getZ(v))/s;u.setY(v,o+.012-.26*Ee(1-x/.4))}h.computeVertexNormals(),n.da(l,h,(v,x,_)=>{let y=Math.hypot(v,_)/s,b=.5+.5*Ee(
y/.42)+.1*Ee((_/s+.1)*3);return[.4*b,.78*b,1.05*b]})}}function h1({W:n,S:e,FO:t,FL:i,FC:r,metti:a}){let s=sn,o=In.z-1.85,l=(u,p,d,m)=>{for(let g=0;g<d;g++){
let f=ue(m[g%m.length]),v=J(u+(ce()-.5)*.1,s+g*.17,p+(ce()-.5)*.1,ce()*6);i.da(v,new lt(.56,.56,.165,24).translate(0,.083,0),(x,_,y)=>Math.sin(Math.atan2(
y,x)*6)>.3&&Math.hypot(x,y)>.4?al:f,{ao:.9})}};Ct(12),l(17.2,o,7,["#d92b2b"]),l(18.5,o-.1,4,["#2a63d6"]),l(17.9,o+.75,2,["#1c1c26"]),l(43.6,o,5,["#f0b\
81f","#1c1c26"]);let c=(u,p)=>{let d=J(u,s,o);t.cil(d,1.25,1.25,.08,30,ue("#e9d6b0")),i.cil(d,.8,.94,2.1,26,p,{y0:.16});for(let g=0;g<4;g++)i.box(d.clone().
multiply(J((ce()-.5)*.8,2.05+ce()*.1,(ce()-.5)*.8,ce()*3,ce(),ce())),.42,.42,.42,[.86,.95,1]);t.cil(d.clone().multiply(J(.3,.5,0,0,0,-.22)),.07,.07,3.4,
8,ue("#ff5a78"));let m=a(new lt(1.06,.9,2.7,28,1,!0).translate(u,s+1.45,o),new Mn({color:"#eaf6ff",transparent:!0,opacity:.2,roughness:.04,clearcoat:1,
side:rn,depthWrite:!1}),{ombra:!1});m.renderOrder=5};c(11.5,ue("#c2561a")),c(48,ue("#b3203a"));let h=J(37,s,o);i.tornio(h,[[0,0],[.7,0],[.8,.1],[1.35,
.8],[1.42,1],[1.32,1],[.9,.5],[0,.42]],32,(u,p)=>p>.9?on:ue("#2b2f6b"));for(let u=0;u<26;u++){let p=u*2.4,d=Math.sqrt(u/26)*1.05;t.da(h.clone().multiply(
J(Math.cos(p)*d,.72+(1-d)*.4,Math.sin(p)*d,ce()*6,ce(),ce())),fu(.26,.15,.15,8,6),ue("#d79a4e",.85+ce()*.3))}for(let[u,p,d]of[[24,0,.4],[25.3,.5,1.1]]){
let m=J(u,s+.5,o+p,d),g=[.05,.04,.06];i.da(m,new vt(1,1,1,2,2,2),ue(p?"#fbf1da":"#e0342c"));let f=p?g:al;for(let[v,x]of[[-1,-1],[1,1],[0,0]])t.da(m.clone().
multiply(J(v*.27,.503,x*.27)),new jt(.1,12).rotateX(-Math.PI/2),f),t.da(m.clone().multiply(J(v*.27,x*.27,.503)),new jt(.1,12),f)}}function u1({W:n,S:e,
FO:t,FL:i,FC:r,metti:a}){let s=(wn.x0+wn.x1)/2,o=(wn.z0+wn.z1)/2,l=wf();l.repeat.set(26,20);let c=a(new ot(320,240).rotateX(-Math.PI/2),new ze({map:l,
roughness:1}),{ombra:!1});c.position.set(s,du,o-20),c.material.color.set("#6a5a78");let h=ue("#7a2f17");for(let g of[wn.x0+4,wn.x1-4])for(let f of[wn.
z0+4,wn.z1-4])i.tornio(J(g,du,f),[[0,0],[2,0],[2.1,.8],[1.3,2],[1.9,7],[2.6,13],[1.8,15],[2.7,17],[2.7,20],[0,20]],20,h);i.box(J(s,-6.2,o),wn.x1-wn.x0-
2.5,3,wn.z1-wn.z0-2.5,h,{ao:.5,su:.8});let u=ue("#4b4a58"),p=(g,f,v)=>{let x=J(g,du,f);i.cil(x,4.4,4.1,.5,30,u),i.cil(x,.55,.5,14,14,u,{y0:.5}),i.da(x.
clone().multiply(J(0,5,0)),new nn(2.7,.22,8,30).rotateX(Math.PI/2),u),i.tornio(x,[[0,14],[4.1,14],[4.5,14.5],[4.6,15.5],[4.1,16.3],[0,16.8]],34,(_,y)=>y>
14.4&&y<14.9?on:v)};[[-12,-14,0],[6,-19,1],[22,-17,0],[38,-20,1],[54,-16,0],[71,-10,1],[-15,12,1],[73,16,0],[-13,40,0],[72,42,1]].forEach(([g,f,v])=>p(
g,f,ue(v?"#5e1626":"#18305c")));let d=new Ye,m=new Ye;for(let g of[13,28.9,44.8]){let f=J(g,17,17.8);d.da(f,new lt(.9,4.2,2.8,36,1,!0).translate(0,1.4,
0),ue("#1c6b4a"),{ao:.8,su:1.1}),d.cil(f,.95,.7,.7,20,on,{y0:2.8}),d.da(f.clone().multiply(J(0,.02,0)),new nn(4.2,.12,8,40).rotateX(Math.PI/2),on),m.da(
f,new lt(.86,4.12,2.7,36,1,!0).scale(-1,1,1).translate(0,1.38,0),[1.5,1.3,.95]),m.da(f.clone().multiply(J(0,.9,0)),new Gt(.9,16,10),[2.2,2,1.6]),d.cil(
f,.12,.12,2.6,8,on,{y0:3.4})}d.da(J(28.9,23,17.8),new lt(.28,.28,40,14).rotateZ(Math.PI/2),on);for(let g of[12,45.8])d.cil(J(g,23,17.8),.09,.09,30,6,on);
n.lampade=new wt,n.lampade.add(new Ae(d.geo(),n.mat.lucido),new Ae(m.geo(),n.mat.luce)),e.add(n.lampade)}var Bf={sfondo:"#160f1f",strada:"#46a487",nebbia:{colore:"#1c1228",gara:[48,130],pano:[95,260]},cielo:["#e8ecff","#3f8f78"],riflessi:{fondo:"#3a2f45",
luci:[[-6,8,-1,4.4,.3,2.6,"#ffe0a8",9],[0,8,-1,4.4,.3,2.6,"#ffe0a8",9],[6,8,-1,4.4,.3,2.6,"#ffe0a8",9],[-10,3,-2,.4,3,11,"#ff5aa0",2.4],[10,3,-2,.4,3,
11,"#4aa8ff",2.4],[0,3,-11,16,2,.4,"#ffb45a",1.6],[0,-4,0,20,.4,20,"#6b5a4a",.8]]},immagine:{soglia:[1.2,2.6],bagliore:[.2,.26],esposizione:.92,vignetta:.62,
colore:1.14},ombre:{lato:24,su:22,giu:22,lontano:140,pano:1.45},freccia:"#ffe14a",luci:[{cielo:.82,sole:3.1,colore:"#ffe3b8",da:[-13,40,-17],ambiente:.34},
{cielo:.8,sole:3.1,colore:"#ffdcae",da:[-6,42,-19],ambiente:.36},{cielo:.78,sole:3,colore:"#ffd6b4",da:[4,42,-19],ambiente:.38},{cielo:.78,sole:3,colore:"\
#ffcfb8",da:[12,40,-17],ambiente:.4}],pano:{largo:{centro:[28.9,18.5],raggio:47,quota:37,angolo:.1,oscilla:.12,guarda:[28.6,0,16.4],campo:42}},costruisci:Of,
tracce:{opaco:.4,colore:n=>n.deriva>.12&&n.speed>90&&!n.dentro?"#0f4538":null},prepara(n){let[e]=n.W.matAuto;e.color.setScalar(.94),e.envMapIntensity=
.6,e.roughness=.32,n.W.contorno.uniforms.s.value=.0021,n.W.contornoForte.uniforms.s.value=.0034},nuova(n){If(n.W)},anima(n,e,t,i,r){Pf(n,e,t,i,r),n.lampade.
visible=e.pano>.02;for(let a of e.cars)a.esce?(a.esce=!1,r.schizzi(bi.x,.3,bi.z,18,"#7fe6ff",3,6,1.4)):a.dentro&&!a.via&&a.speed>600&&t>0&&Math.random()<
.5&&r.schizzi(a.rx+.5,.4,In.z,1,"#ffd98a",1,1.6,1.3)}};var gn=mn.r,ds=mn.spessa,sl=1.32,Sr=Math.PI/2,Ff=n=>Array.from({length:mn.quante},(e,t)=>({i:t,x0:mn.x+(n()-.5)*.08,z0:mn.z+(n()-.5)*.08,alto:ds*(t+.5),
sorte:n(),sbanda:n()-.5,giro:n()*6.3,asse:sl-Sr,tilt:0,vt:0,x:0,y:0,z:0,vx:0,vy:0,vz:0,r:gn*.9,fase:"pila",t:0}));function d1(n,e){let t=rl(n.x,n.z);for(let i of e)
i!==n&&i.fase!=="volo"&&i.fase!=="rotola"&&i.y<n.y&&Math.hypot(i.x-n.x,i.z-n.z)<gn*1.5&&(t=Math.max(t,i.y+ds/2));return t}function mu(n,e){n.fase="tro\
ttola",n.tilt=e,n.vy=0}function kf(n,e,t,i){for(let r of n){if(r.fase==="pila"){let s=e??0,o=Math.sin(s*27)*.03*Ee(s/.08)*(1-Ee((s-.3)/.2))+.44*Ee((s-
.28)/.34)**2,l=Math.sin(o)*r.alto;if(Object.assign(r,{tilt:o,x:r.x0+Math.cos(sl)*l,z:r.z0+Math.sin(sl)*l,y:Math.cos(o)*r.alto}),s<mn.crolla)continue;let c=r.
i/(n.length-1),h=.8+8.8*c*(.7+.5*r.sorte),u=sl+r.sbanda*1.8;Object.assign(r,{fase:"volo",vx:Math.cos(u)*h,vz:Math.sin(u)*h,vy:.4+r.sorte*1.4,vt:2+7*r.
sorte,asse:u-Sr})}if(!(t>0)||r.fase==="ferma"&&!i.some(s=>Math.abs(s.rx-r.x)<1.6&&Math.abs(s.rz-r.z)<1.6))continue;let a=d1(r,n);if(r.t+=t,r.fase!=="v\
olo"||r.y<a+.6){let s=$o(r,i);s>2.4?Object.assign(r,{fase:"volo",vy:Math.min(3.8,1+s*.3),vt:(r.i%2?1:-1)*(3+s*.5),asse:Math.atan2(r.vz,r.vx)-Sr,y:Math.
max(r.y,a+ds),tilt:r.fase==="rotola"?Sr:r.tilt,rotolata:!0}):s>0&&r.fase==="ferma"&&mu(r,.08)}if(r.x+=r.vx*t,r.z+=r.vz*t,(r.x<He.x0+gn||r.x>He.x1-gn)&&
(r.x=Ge(r.x,He.x0+gn,He.x1-gn),r.vx*=-.5),(r.z<He.z0+gn||r.z>He.z1-gn)&&(r.z=Ge(r.z,He.z0+gn,He.z1-gn),r.vz*=-.5),r.fase==="volo"){r.vy-=ua*t,r.y+=r.vy*
t,r.tilt+=r.vt*t;let s=a+gn*Math.abs(Math.sin(r.tilt))+ds/2*Math.abs(Math.cos(r.tilt));if(r.y>s||r.vy>0)continue;if(r.y=s,r.vx*=.8,r.vz*=.8,r.vy<-3){r.
vy*=-.3,r.vt*=-.5;continue}if(r.i%4===3&&!r.rotolata){Object.assign(r,{fase:"rotola",rotolata:!0,t:0,corsa:3.4+r.sorte*1.6,verso:Math.atan2(r.vz,r.vx)+
r.sbanda,curva:r.sbanda>0?1.1:-1.1});continue}mu(r,Math.abs(((r.tilt+Sr)%Math.PI+Math.PI)%Math.PI-Sr))}if(r.fase==="rotola")r.corsa-=1.7*t,r.verso+=r.
curva*t,r.vx=Math.cos(r.verso)*r.corsa,r.vz=Math.sin(r.verso)*r.corsa,r.asse=r.verso,r.giro+=r.corsa/gn*t,r.tilt=Sr-.16*Math.sign(r.curva),r.y=a+gn,r.
corsa<1.1&&mu(r,1.3);else if(r.fase==="trottola"){let s=Math.exp(-3.4*t);r.vx*=s,r.vz*=s,r.tilt-=(r.tilt>.5?3.4:.4+r.tilt*1.3)*t,r.asse+=t*(6+3.4/(r.tilt+
.16)),r.tilt<.012&&(r.tilt=0,Math.hypot(r.vx,r.vz)<.05?(r.vx=r.vz=0,r.fase="ferma"):r.tilt=.012),r.y=a+gn*Math.sin(r.tilt)+ds/2*Math.cos(r.tilt)}}}var ol=globalThis.TTRBoxTrack,ll=.38,gu=.8,p1=ol.transit-ll-gu,f1=yt[1].x,m1=.42,Gf={nuova(n,e,t){n.fiches=Ff(t),n.mobili=(e.boxBalls||[]).filter(i=>!i.
finta),n.biglie=n.mobili.map(i=>({n:i.n,x:0,z:0,y:0,via:!1})),n.tiro=null,n.colpo=null},quadro(n,e,t){let i=e.environmentEvents,r=i?.elapsed??0,a=e.regole3d;
n.dt=t,n.mobili.forEach((l,c)=>{let h=n.biglie[c],u=l.pocketed?(r-(l.fallAt??-9))/.45:0;h.via=u>=1,h.y=l.pocketed?-3.6*u*u:0;let p=l.pocketed?Ee(u*2.4):
0;h.x=ye(l.pocketed?l.fallFromX??l.x:l.x,l.fallX??l.x,p)/45,h.z=ye(l.pocketed?l.fallFromY??l.y:l.y,l.fallY??l.y,p)/45});let s=i?.active,o=i?.cueAfter;
n.tiro=s?.ball?{x:s.ball.x/45,z:s.ball.y/45,a:s.angle,eta:r-s.at,colpita:!1}:o&&r-o.at<.7?{x:(o.x+Math.cos(o.angle)*80)/45,z:(o.y+Math.sin(o.angle)*80)/
45,a:o.angle,eta:r-o.at,colpita:!0,botto:n.tiro?.botto}:null,n.colpo=a?.mossa==null?null:e.time-a.mossa,a||(n.colpo=99),n.crollo=a?.pioggia==null?null:
e.time-a.pioggia},mobili(n,e){kf(n.fiches,n.crollo,e,n.cars)},quota(n,e,t,{vola:i,u:r,terra:a},s){let o=e.boxTransit||0,l=n.prima;if(n.sup=null,o>0){if(n.
dentro=n.sotto=!0,n.tuffo=null,o>ol.transit-ll){let u=Ge((ol.transit-o)/ll,0,1);return n.pend=-1.15*u,-2.3*u*u}if(o>=gu){let u=Ee((ol.transit-ll-o)/p1),
p=ye(fn.x,bi.x,u);return n.rx=p,n.rz=In.z,n.ra=Math.PI,n.pend=0,n.via||(n.via=p>fn.x-1.9||p<bi.x+1.9||Math.abs(p-f1)<1.5),n.speed=700,In.fondo+.04}let c=1-
o/gu;c>0&&!(l.k>0)&&(n.esce=!0),l.k=c;let h=c/.86;return n.sotto=c<.2,n.pend=ye(.75,-.2,Ee(h/.7))*(1-Ee((h-.74)/.2)),n.via||(n.via=c<=0),c<.18?ye(-1.7,
.15,c/.18):c<.86?.15*(1-(c-.18)/.68)+1.25*Math.sin(Math.PI*(c-.18)/.68):0}if(l.k=0,e.boxExitAssist>0&&(n.grazia=0),l.x!=null&&Math.hypot(n.rx-l.x,n.rz-
l.z)>1.2){let c=yt.find(h=>h.ruolo==="hazard"&&Math.hypot(h.x-l.x,h.z-l.z)<h.r+.45);c&&(n.tuffo={b:c,x:l.x,z:l.z,a:l.a??n.ra,t:0})}if(l.a=n.ra,n.tuffo){
let c=n.tuffo;c.t+=s.dt;let h=c.t/m1;if(h>=1)n.tuffo=null;else return n.rx=ye(c.x,c.b.x,Ee(h*1.6)),n.rz=ye(c.z,c.b.z,Ee(h*1.6)),n.ra=c.a,n.dentro=n.sotto=
!0,n.grazia=0,n.pend=-1.1*h,-2.6*h*h}return a+(i?.7*4*r*(1-r):0)}},Vf=n=>{let e=n.boxTransit>0?window.TTRBoxRules.cameraPose(n):null;return e?{x:e.x,y:e.
y,a:Math.PI,svelta:!0}:n};var Hf={T:iu,terreno:rl,scena:Bf,stato:Gf,mira:Vf,telecamera:{gradi:48,distanza:22,campo:31},prova:{da:{x:550,y:1300,a:0},stato:{mobili:[],fiches:[],biglie:[
{n:9,x:20,z:26,y:0,via:!1}],colpo:.4,dt:.016,tiro:{x:30,z:24.4,a:1.57,eta:.8,colpita:!1}}}};var Sa={"colazione-turbo":gf,"box-di-biliardo":Hf},Et=null,fs=null,Jn=null,wa=null,Tr=null,Ta=!1,cl=0,Zt={avvii:0,caricamentoMs:0,tappe:null,scorta:0,
errore:null,perdite:0},Wf=()=>({quadri:0,secondi:0,lenti:0,lentissimi:0,scala:new Array(12).fill(0),cambi:[],chiamate:0,triangoli:0,disegnoMs:0}),ct=Wf(),
ps=[],ba=null,vu=!1,Xf="assets/palco3d/auto/",xu=()=>(document.querySelector('script[src*="palco3d.js"]')?.src||"").split("?v=")[1]||"",g1=(n,e,t)=>Promise.
race([n,new Promise((i,r)=>setTimeout(()=>r(Error("tempo scaduto: "+t)),e))]);function jf(){try{let n=document.createElement("canvas"),e=n.getContext(
"webgl2");if(!e)return!1;let t=e.getParameter(e.MAX_TEXTURE_SIZE)>=4096;return e.getExtension("WEBGL_lose_context")?.loseContext(),t}catch{return!1}}function v1(n){
_u();let e=document.createElement("canvas");e.id="palco3d",e.setAttribute("aria-hidden","true"),Object.assign(e.style,{position:"fixed",inset:"0",width:"\
100%",height:"100%",display:"none",touchAction:"none",pointerEvents:"none"});let t=document.getElementById("game");t.parentNode.insertBefore(e,t),Jn=e,
e.addEventListener("webglcontextlost",i=>{i.preventDefault(),e===Jn&&(Ta=!0,Zt.perdite++,Zt.errore="contesto WebGL perso")}),Et=Up(Sa[n],e,{versione:xu(),
calmo:matchMedia("(prefers-reduced-motion:reduce)").matches,qualita:2}),fs=Np(Sa[n]),Tr=n,Ta=!1}function _u(){let n=Et;Jn?.remove(),Et=fs=Jn=Tr=wa=null;
try{n?.chiudi()}catch{}}async function x1(n,e,t=()=>{}){let i=performance.now(),r=()=>Math.round(performance.now()-i);if(Zt.errore=null,!Sa[n])return!1;
try{let a=Promise.all(e.map(l=>Qa(l,Xf,xu())));if(a.catch(()=>{}),!Et||Tr!==n||Ta){if(!jf())throw Error("WebGL2 assente");v1(n)}let s=r();t(.4),await g1(
a,2e4,"auto");let o=r();return await Et.schiera(e),t(.6),Et.misura(),await y1(e.length),t(1),Zt.avvii++,Zt.caricamentoMs=r(),Zt.tappe={scena:s,auto:o-
s,immagini:Zt.caricamentoMs-o},!0}catch(a){return Zt.errore=String(a?.message||a).slice(0,160),console.warn("Palco 3D non disponibile:",Zt.errore),_u(),
!1}}async function _1(n){let e=n.slice(),t=async()=>{for(;e.length;)await Qa(e.shift(),Xf,xu()),Zt.scorta++};await Promise.all([t(),t()])}async function y1(n){
let{app:e,tele:t}=Et,{da:i,stato:r}=Sa[Tr].prova,a=i.x/45,s=i.y/45,o={cars:Array.from({length:n},(c,h)=>({id:h,c:{},rx:a+h,rz:s,ra:0,rh:0,sh:0,speed:0,
sterzo:0,deriva:0,vxu:0,vzu:0,aTerra:!0,turbo:h?0:1,preda:null,lungo:1})),io:0,aperta:!1,mossa:.4,avanzata:0,pano:1,cordoli:[],t:0,olio:[{x:a+3,z:s,r:.7,
fase:0,eta:1,resta:5}],scatole:[{x:a+5,z:s,fase:0,pronta:!0}],...r};o.cars[0].preda=o.cars[n-1],t.posa(i),e.schizzi(a+1,.5,s,4,"#ffffff"),e.nuvola(a+1,
.2,s,0,0),Jn.style.display="block",Jn.style.visibility="hidden";for(let c of[1,0])o.pano=c,Et.disegna(o,.016,1),await new Promise(h=>setTimeout(h,0));
Et.R.getContext().finish?.(),Jn.style.visibility="",Jn.style.display="none",e.E.azzera()}function M1(n){wa=n,ct=Wf(),ps=[],cl=0,vu=!1,ba=null,fs.nuova(
n),Et.nuovaGara(n.player),Jn.style.display="block"}var qf=n=>!!Et&&!Ta&&!!n&&n.trackId===Tr;function b1(n){wa===n&&Et&&Et.tele.passo(Sa[Tr].mira?.(n.player)??
n.player)}function S1(n){let e=ps.sort((r,a)=>r-a)[60];if(ps=[],vu||e<=.0215)return;let t=Et.qualita,i=r=>{Et.qualita=r,ct.cambi.push({t:+n.time.toFixed(
1),da:t,a:r,ms:+(e*1e3).toFixed(1)})};t>0?(ba??(ba={q:t,m:e}),i(t-1)):ba&&e>ba.m*.88&&(i(ba.q),vu=!0)}function T1(n,e,t){if(!qf(n))return!1;wa!==n&&M1(
n);let i=performance.now(),r=cl?(i-cl)/1e3:0,a=Math.min(.1,r);cl=i;try{let s=fs.quadro(n,e,n.paused?0:a);Et.disegna(s,n.paused?0:a,t);let o=performance.
now()-i;if(n.countdown<=0&&!n.finished&&!n.paused&&r>0&&r<2&&!document.hidden&&(ct.quadri++,ct.secondi+=r,ct.disegnoMs+=o,ct.scala[Math.min(11,Math.floor(
r*1e3/8.34))]++,r>.034&&ct.lenti++,r>.05&&ct.lentissimi++,ps.push(r),ps.length>90&&S1(n),ct.quadri%240===1)){let l=Et.conto();ct.chiamate=Math.max(ct.
chiamate,l.chiamate),ct.triangoli=Math.max(ct.triangoli,l.triangoli)}return!Ta}catch(s){return Zt.errore=String(s?.stack||s).slice(0,400),console.error(
"Palco 3D fermato:",s),Ta=!0,Yf(),!1}}function Yf(){Jn&&(Jn.style.display="none"),wa=null}function w1(){let n=Et?.R.getContext(),e=n?.getExtension("WE\
BGL_debug_renderer_info");return{versione:"R3",circuito:Tr,errore:Zt.errore,perdite:Zt.perdite,caricamentoMs:Zt.caricamentoMs,tappe:Zt.tappe,scorta:Zt.
scorta,fotogrammi:ct.quadri,secondi:+ct.secondi.toFixed(1),fps:ct.secondi?+(ct.quadri/ct.secondi).toFixed(1):null,oltre34ms:ct.lenti,oltre50ms:ct.lentissimi,
distribuzione8ms:ct.scala.slice(),disegnoMs:ct.quadri?+(ct.disegnoMs/ct.quadri).toFixed(2):null,qualita:Et?.qualita??null,cambiQualita:ct.cambi.slice(
0,12),chiamate:ct.chiamate,triangoli:ct.triangoli,dpr:Et?.dpr??null,schermo:[innerWidth,innerHeight,devicePixelRatio],gpu:e?n.getParameter(e.UNMASKED_RENDERER_WEBGL):
n?n.getParameter(n.RENDERER):null}}window.TTRPalco3D=Object.freeze({versione:"R3",circuiti:Object.keys(Sa),supportato:jf,prepara:x1,scorta:_1,pronto:qf,
passo:b1,disegna:T1,esci:Yf,smonta:_u,diagnosi:w1,get attivo(){return!!wa},get _palco(){return Et},get _stato(){return fs}});})();
