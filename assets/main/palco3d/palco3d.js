/* Palco 3D di Tiny Track Rivals. Contiene three.js r170 (MIT). Sorgenti: 1e8e5ac530e9a1f6b65bdcfb87ebba999b21ca95588f7278ee46092afc75793b */
(()=>{/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Bf=2;var Eg=0,Ag=1,Ut=2;var pr=2;var Ff=5,Vr=100,Cg=101,Rg=102;var Pg=200,Ig=201,zg=202,Lg=203,Dh=204,Nh=205,Ug=206,Dg=207,Ng=208,Og=209,Bg=210,Fg=211,Gg=212,kg=213,Vg=214,Hg=0,Xg=1,Wg=2,jg=3,qg=4,Yg=5,id=6,Zg=7;var Gf=300,Fa=301,Ga=302,Oh=303,Bh=304,Fl=306,lr=1e3,Fs=1001,Fh=1002,Dn=1003,Jg=1004;var Po=1005;var ni=1006,Qc=1007;var Da=1008;var Si=1009,kf=1010,Vf=1011,Gs=1012,rd=1013,Wr=1014,_i=1015,fr=1016,ad=1017,sd=1018,ka=1020,Hf=35902,Xf=1021,Wf=1022,Mi=1023,jf=1024,qf=1025,ks=1026,Va=1027,
od=1028,ld=1029,Yf=1030,cd=1031;var hd=1033,ll=33776,cl=33777,hl=33778,ul=33779,Gh=35840,kh=35841,Vh=35842,Hh=35843,Xh=36196,Wh=37492,jh=37496,qh=37808,Yh=37809,Zh=37810,Jh=37811,Kh=37812,
$h=37813,Qh=37814,eu=37815,tu=37816,nu=37817,iu=37818,ru=37819,au=37820,su=37821,dl=36492,ou=36494,lu=36495,Zf=36283,cu=36284,hu=36285,uu=36286;var fl=2300,du=2301,eh=2302,Ip=2400,zp=2401,Lp=2402;var Ua="",ln="srgb",mr="srgb-linear",Gl="linear",ft="srgb";var ga=7680,Jf=7681;var Kf=517;var $f=519,Kg=512,$g=513,Qg=514,e1=515,t1=516,n1=517,i1=518,r1=519,pu=35044;var Up="300 es",Ha=2e3,ml=2001,cr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=
[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(
t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){
if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let i=t.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(
this,e);e.target=null}}},sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","\
18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","\
36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","\
54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","\
72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","\
90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","\
ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","\
cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","\
ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var pl=Math.PI/180,fu=180/Math.PI;function Bi(){let n=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,i=4294967295*
Math.random()|0;return(sn[255&n]+sn[n>>8&255]+sn[n>>16&255]+sn[n>>24&255]+"-"+sn[255&e]+sn[e>>8&255]+"-"+sn[e>>16&15|64]+sn[e>>24&255]+"-"+sn[63&t|128]+
sn[t>>8&255]+"-"+sn[t>>16&255]+sn[t>>24&255]+sn[255&i]+sn[i>>8&255]+sn[i>>16&255]+sn[i>>24&255]).toLowerCase()}function Kt(n,e,t){return Math.max(e,Math.
min(t,n))}function a1(n,e){return(n%e+e)%e}function th(n,e,t){return(1-t)*n+t*e}function yi(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:
return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.
max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function mt(n,e){switch(e.constructor){case Float32Array:
return n;case Uint32Array:return Math.round(4294967295*n);case Uint16Array:return Math.round(65535*n);case Uint8Array:return Math.round(255*n);case Int32Array:
return Math.round(2147483647*n);case Int16Array:return Math.round(32767*n);case Int8Array:return Math.round(127*n);default:throw new Error("Invalid co\
mponent type.")}}var ae=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.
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
sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Kt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(
e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){
return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.
x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){
return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(
t),a=this.x-e.x,s=this.y-e.y;return this.x=a*i-s*r+e.x,this.y=a*r+s*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.
iterator](){yield this.x,yield this.y}},Xe=class n{constructor(e,t,i,r,a,s,o,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&
this.set(e,t,i,r,a,s,o,l,c)}set(e,t,i,r,a,s,o,l,c){let h=this.elements;return h[0]=e,h[1]=r,h[2]=o,h[3]=t,h[4]=a,h[5]=l,h[6]=i,h[7]=s,h[8]=c,this}identity(){
return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=
i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),
this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,
e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,a=this.elements,s=i[0],o=i[3],l=i[6],c=i[1],
h=i[4],u=i[7],d=i[2],p=i[5],m=i[8],g=r[0],f=r[3],v=r[6],x=r[1],y=r[4],_=r[7],b=r[2],M=r[5],S=r[8];return a[0]=s*g+o*x+l*b,a[3]=s*f+o*y+l*M,a[6]=s*v+o*
_+l*S,a[1]=c*g+h*x+u*b,a[4]=c*f+h*y+u*M,a[7]=c*v+h*_+u*S,a[2]=d*g+p*x+m*b,a[5]=d*f+p*y+m*M,a[8]=d*v+p*_+m*S,this}multiplyScalar(e){let t=this.elements;
return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],
o=e[5],l=e[6],c=e[7],h=e[8];return t*s*h-t*o*c-i*a*h+i*o*l+r*a*c-r*s*l}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],
h=e[8],u=h*s-o*c,d=o*l-h*a,p=c*a-s*l,m=t*u+i*d+r*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/m;return e[0]=u*g,e[1]=(r*c-h*i)*g,e[2]=(o*i-r*
s)*g,e[3]=d*g,e[4]=(h*t-r*l)*g,e[5]=(r*a-o*t)*g,e[6]=p*g,e[7]=(i*l-c*t)*g,e[8]=(s*t-i*a)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],
t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){
let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,a,s,o){
let l=Math.cos(a),c=Math.sin(a);return this.set(i*l,i*c,-i*(l*s+c*o)+s+e,-r*c,r*l,-r*(-c*s+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(nh.
makeScale(e,t)),this}rotate(e){return this.premultiply(nh.makeRotation(-e)),this}translate(e,t){return this.premultiply(nh.makeTranslation(e,t)),this}makeTranslation(e,t){
return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,
-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==
i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],
e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.
elements)}},nh=new Xe;function Qf(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function gl(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function s1(){let n=gl("canvas");return n.style.display="block",n}var Dp={};
function Ds(n){n in Dp||(Dp[n]=!0,console.warn(n))}var ot={enabled:!0,workingColorSpace:mr,spaces:{},convert:function(n,e,t){return this.enabled!==!1&&
e!==t&&e&&t&&(this.spaces[e].transfer===ft&&(n.r=Fi(n.r),n.g=Fi(n.g),n.b=Fi(n.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(n.applyMatrix3(
this.spaces[e].toXYZ),n.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===ft&&(n.r=Oa(n.r),n.g=Oa(n.g),n.b=Oa(n.b))),n},fromWorkingColorSpace:function(n,e){
return this.convert(n,this.workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this.workingColorSpace)},getPrimaries:function(n){
return this.spaces[n].primaries},getTransfer:function(n){return n===Ua?Gl:this.spaces[n].transfer},getLuminanceCoefficients:function(n,e=this.workingColorSpace){
return n.fromArray(this.spaces[e].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,e,t){return n.copy(this.
spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},
_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function Fi(n){return n<.04045?
.0773993808*n:Math.pow(.9478672986*n+.0521327014,2.4)}function Oa(n){return n<.0031308?12.92*n:1.055*Math.pow(n,.41666)-.055}var Np=[.64,.33,.3,.6,.15,
.06],Op=[.2126,.7152,.0722],Bp=[.3127,.329],Fp=new Xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Gp=new Xe().
set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),va;ot.define({[mr]:{primaries:Np,whitePoint:Bp,transfer:Gl,
toXYZ:Fp,fromXYZ:Gp,luminanceCoefficients:Op,workingColorSpaceConfig:{unpackColorSpace:ln},outputColorSpaceConfig:{drawingBufferColorSpace:ln}},[ln]:{
primaries:Np,whitePoint:Bp,transfer:ft,toXYZ:Fp,fromXYZ:Gp,luminanceCoefficients:Op,outputColorSpaceConfig:{drawingBufferColorSpace:ln}}});var mu=class{static getDataURL(e){
if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{va===void 0&&(va=gl("canvas")),va.
width=e.width,va.height=e.height;let i=va.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=va}return t.
width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):
t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof
HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=gl("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(
e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),a=r.data;for(let s=0;s<a.length;s++)a[s]=255*Fi(a[s]/255);return i.putImageData(r,0,
0),t}if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(255*Fi(t[i]/255)):
t[i]=Fi(t[i]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color spac\
e conversion applied."),e}},o1=0,vl=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:o1++}),this.uuid=Bi(),this.data=
e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==
void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let s=0,o=r.length;s<o;s++)
r[s].isDataTexture?a.push(ih(r[s].image)):a.push(ih(r[s]))}else a=ih(r);i.url=a}return t||(e.images[this.uuid]=i),i}};function ih(n){return typeof HTMLImageElement<
"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?mu.
getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to seri\
alize Texture."),{})}var l1=0,Tn=class n extends cr{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=1001,r=1001,a=1006,s=1008,o=1023,l=1009,c=n.DEFAULT_ANISOTROPY,h=""){
super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:l1++}),this.uuid=Bi(),this.name="",this.source=new vl(e),this.mipmaps=[],this.mapping=
t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=a,this.minFilter=s,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.
offset=new ae(0,0),this.repeat=new ae(1,1),this.center=new ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xe,this.generateMipmaps=!0,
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
userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Gf)return e;if(e.applyMatrix3(
this.matrix),e.x<0||e.x>1)switch(this.wrapS){case lr:e.x=e.x-Math.floor(e.x);break;case Fs:e.x=e.x<0?0:1;break;case Fh:Math.abs(Math.floor(e.x)%2)===1?
e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case lr:e.y=e.y-Math.floor(e.y);break;case Fs:e.y=e.y<0?0:1;break;case Fh:
Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,
this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Tn.DEFAULT_IMAGE=null,Tn.DEFAULT_MAPPING=Gf,Tn.DEFAULT_ANISOTROPY=1;
var gt=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=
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
l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],m=l[9],g=l[2],f=l[6],v=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-g)<.01&&Math.abs(m-f)<.01){if(Math.abs(h+
d)<.1&&Math.abs(u+g)<.1&&Math.abs(m+f)<.1&&Math.abs(c+p+v-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,_=(p+1)/2,b=(v+1)/2,M=(h+d)/4,S=(u+
g)/4,T=(m+f)/4;return y>_&&y>b?y<.01?(i=0,r=.707106781,a=.707106781):(i=Math.sqrt(y),r=M/i,a=S/i):_>b?_<.01?(i=.707106781,r=0,a=.707106781):(r=Math.sqrt(
_),i=M/r,a=T/r):b<.01?(i=.707106781,r=.707106781,a=0):(a=Math.sqrt(b),i=S/a,r=T/a),this.set(i,r,a,t),this}let x=Math.sqrt((f-m)*(f-m)+(u-g)*(u-g)+(d-h)*
(d-h));return Math.abs(x)<.001&&(x=1),this.x=(f-m)/x,this.y=(u-g)/x,this.z=(d-h)/x,this.w=Math.acos((c+p+v-1)/2),this}setFromMatrixPosition(e){let t=e.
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
random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},gu=class extends cr{constructor(e=1,t=1,i={}){
super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new gt(0,0,e,t),this.scissorTest=!1,this.viewport=new gt(0,0,e,t);
let r={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ni,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,
resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let a=new Tn(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,
i.colorSpace);a.flipY=!1,a.generateMipmaps=i.generateMipmaps,a.internalFormat=i.internalFormat,this.textures=[];let s=i.count;for(let o=0;o<s;o++)this.
textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=
i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.
textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=
i;for(let r=0,a=this.textures.length;r<a;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i;this.dispose()}
this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,
this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.
length;i<r;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.
source=new vl(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=
e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"\
dispose"})}},Nn=class extends gu{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},xl=class extends Tn{constructor(e=null,t=1,i=1,r=1){
super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Dn,this.minFilter=Dn,this.wrapR=Fs,this.generateMipmaps=
!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var vu=class extends Tn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=
Dn,this.minFilter=Dn,this.wrapR=Fs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ct=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,a,s,o){let l=i[r+0],c=i[r+
1],h=i[r+2],u=i[r+3],d=a[s+0],p=a[s+1],m=a[s+2],g=a[s+3];if(o===0)return e[t+0]=l,e[t+1]=c,e[t+2]=h,void(e[t+3]=u);if(o===1)return e[t+0]=d,e[t+1]=p,e[t+
2]=m,void(e[t+3]=g);if(u!==g||l!==d||c!==p||h!==m){let f=1-o,v=l*d+c*p+h*m+u*g,x=v>=0?1:-1,y=1-v*v;if(y>Number.EPSILON){let b=Math.sqrt(y),M=Math.atan2(
b,v*x);f=Math.sin(f*M)/b,o=Math.sin(o*M)/b}let _=o*x;if(l=l*f+d*_,c=c*f+p*_,h=h*f+m*_,u=u*f+g*_,f===1-o){let b=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=b,c*=b,
h*=b,u*=b}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,r,a,s){let o=i[r],l=i[r+1],c=i[r+2],h=i[r+3],u=a[s],d=a[s+1],p=a[s+2],
m=a[s+3];return e[t]=o*m+h*u+l*p-c*d,e[t+1]=l*m+h*d+c*u-o*p,e[t+2]=c*m+h*p+o*d-l*u,e[t+3]=h*m-o*u-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,
this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){
return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){
return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){
let i=e._x,r=e._y,a=e._z,s=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(r/2),u=o(a/2),d=l(i/2),p=l(r/2),m=l(a/2);switch(s){case"XYZ":this._x=d*h*u+c*p*
m,this._y=c*p*u-d*h*m,this._z=c*h*m+d*p*u,this._w=c*h*u-d*p*m;break;case"YXZ":this._x=d*h*u+c*p*m,this._y=c*p*u-d*h*m,this._z=c*h*m-d*p*u,this._w=c*h*
u+d*p*m;break;case"ZXY":this._x=d*h*u-c*p*m,this._y=c*p*u+d*h*m,this._z=c*h*m+d*p*u,this._w=c*h*u-d*p*m;break;case"ZYX":this._x=d*h*u-c*p*m,this._y=c*
p*u+d*h*m,this._z=c*h*m-d*p*u,this._w=c*h*u+d*p*m;break;case"YZX":this._x=d*h*u+c*p*m,this._y=c*p*u+d*h*m,this._z=c*h*m-d*p*u,this._w=c*h*u-d*p*m;break;case"\
XZY":this._x=d*h*u-c*p*m,this._y=c*p*u-d*h*m,this._z=c*h*m+d*p*u,this._w=c*h*u+d*p*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() enc\
ountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=
e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],a=t[8],s=t[1],o=t[5],l=t[9],
c=t[2],h=t[6],u=t[10],d=i+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(a-c)*p,this._z=(s-r)*p}else if(i>o&&i>u){let p=2*
Math.sqrt(1+i-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(r+s)/p,this._z=(a+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-i-u);this._w=(a-c)/p,this._x=(r+s)/
p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-i-o);this._w=(s-r)/p,this._x=(a+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),
this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):
(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){
return 2*Math.acos(Math.abs(Kt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(
e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),
this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this.
_w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,
this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){
return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,a=e._z,s=e._w,
o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+s*o+r*c-a*l,this._y=r*h+s*l+a*o-i*c,this._z=a*h+s*c+i*l-r*o,this._w=s*h-i*o-r*l-a*c,this._onChangeCallback(),
this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,a=this._z,s=this._w,o=s*e._w+i*e._x+r*e._y+a*e._z;if(o<0?(this.
_w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=s,this._x=i,this._y=r,this._z=a,this;let l=1-o*o;if(l<=Number.
EPSILON){let p=1-t;return this._w=p*s+t*this._w,this._x=p*i+t*this._x,this._y=p*r+t*this._y,this._z=p*a+t*this._z,this.normalize(),this}let c=Math.sqrt(
l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=s*u+this._w*d,this._x=i*u+this._x*d,this._y=r*u+this._y*d,this._z=a*u+this.
_z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),
i=Math.random(),r=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this.
_x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),
this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.
getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,
this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class n{constructor(e=0,t=0,i=0){n.prototype.
isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,
this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:
this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:
return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){
return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,
this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){
return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.
y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){
return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(kp.setFromEuler(e))}applyAxisAngle(e,t){return this.
applyQuaternion(kp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6]*r,this.y=a[1]*t+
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
let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return rh.copy(this).projectOnVector(
e),this.sub(rh)}reflect(e){return this.sub(rh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)
return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Kt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.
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
z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},rh=new P,kp=new ct,ri=class{constructor(e=new P(1/0,1/0,1/0),t=new P(
-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,
i=e.length;t<i;t+=3)this.expandByPoint(Qn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(
Qn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){
let i=Qn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(
e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.
min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){
return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.
max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){
return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let a=i.getAttribute(
"position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let s=0,o=a.count;s<o;s++)e.isMesh===!0?e.getVertexPosition(s,Qn):Qn.fromBufferAttribute(
a,s),Qn.applyMatrix4(e.matrixWorld),this.expandByPoint(Qn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Io.copy(e.boundingBox)):
(i.boundingBox===null&&i.computeBoundingBox(),Io.copy(i.boundingBox)),Io.applyMatrix4(e.matrixWorld),this.union(Io)}let r=e.children;for(let a=0,s=r.length;a<
s;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.
z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.
z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.
max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.
min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Qn),Qn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;
return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.
min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=
e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ts),zo.
subVectors(this.max,Ts),xa.subVectors(e.a,Ts),ya.subVectors(e.b,Ts),_a.subVectors(e.c,Ts),nr.subVectors(ya,xa),ir.subVectors(_a,ya),Dr.subVectors(xa,_a);
let t=[0,-nr.z,nr.y,0,-ir.z,ir.y,0,-Dr.z,Dr.y,nr.z,0,-nr.x,ir.z,0,-ir.x,Dr.z,0,-Dr.x,-nr.y,nr.x,0,-ir.y,ir.x,0,-Dr.y,Dr.x,0];return!!ah(t,xa,ya,_a,zo)&&
(t=[1,0,0,0,1,0,0,0,1],!!ah(t,xa,ya,_a,zo)&&(Lo.crossVectors(nr,ir),t=[Lo.x,Lo.y,Lo.z],ah(t,xa,ya,_a,zo)))}clampPoint(e,t){return t.copy(e).clamp(this.
min,this.max)}distanceToPoint(e){return this.clampPoint(e,Qn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.
center),e.radius=.5*this.getSize(Qn).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){
return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Ii[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),
Ii[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ii[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ii[3].set(this.min.x,this.max.
y,this.max.z).applyMatrix4(e),Ii[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ii[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),
Ii[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ii[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ii)),this}translate(e){
return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Ii=[new P,new P,new P,new P,new P,new P,
new P,new P],Qn=new P,Io=new ri,xa=new P,ya=new P,_a=new P,nr=new P,ir=new P,Dr=new P,Ts=new P,zo=new P,Lo=new P,Nr=new P;function ah(n,e,t,i,r){for(let a=0,
s=n.length-3;a<=s;a+=3){Nr.fromArray(n,a);let o=r.x*Math.abs(Nr.x)+r.y*Math.abs(Nr.y)+r.z*Math.abs(Nr.z),l=e.dot(Nr),c=t.dot(Nr),h=i.dot(Nr);if(Math.max(
-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var c1=new ri,ws=new P,sh=new P,ai=class{constructor(e=new P,t=-1){this.isSphere=!0,this.center=
e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):c1.setFromPoints(e).getCenter(
i);let r=0;for(let a=0,s=e.length;a<s;a++)r=Math.max(r,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(
e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.
distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.
radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(
e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(
this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,
this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){
return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ws.subVectors(e,this.center);let t=ws.
lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=.5*(i-this.radius);this.center.addScaledVector(ws,r/i),this.radius+=r}return this}union(e){
return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(sh.subVectors(
e.center,this.center).setLength(e.radius),this.expandByPoint(ws.copy(e.center).add(sh)),this.expandByPoint(ws.copy(e.center).sub(sh))),this)}equals(e){
return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},zi=new P,oh=new P,Uo=new P,rr=new P,lh=new P,
Do=new P,ch=new P,Xa=class{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(
t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,
e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,zi)),this}closestPointToPoint(e,t){
t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){
return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=zi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(
e):(zi.copy(this.origin).addScaledVector(this.direction,t),zi.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){oh.copy(e).add(t).multiplyScalar(.5),
Uo.copy(t).sub(e).normalize(),rr.copy(this.origin).sub(oh);let a=.5*e.distanceTo(t),s=-this.direction.dot(Uo),o=rr.dot(this.direction),l=-rr.dot(Uo),c=rr.
lengthSq(),h=Math.abs(1-s*s),u,d,p,m;if(h>0)if(u=s*l-o,d=s*o-l,m=a*h,u>=0)if(d>=-m)if(d<=m){let g=1/h;u*=g,d*=g,p=u*(u+s*d+2*o)+d*(s*u+d+2*l)+c}else d=
a,u=Math.max(0,-(s*d+o)),p=-u*u+d*(d+2*l)+c;else d=-a,u=Math.max(0,-(s*d+o)),p=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-s*a+o)),d=u>0?-a:Math.min(
Math.max(-a,-l),a),p=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-a,-l),a),p=d*(d+2*l)+c):(u=Math.max(0,-(s*a+o)),d=u>0?a:Math.min(Math.max(-a,-l),
a),p=-u*u+d*(d+2*l)+c);else d=s>0?-a:a,u=Math.max(0,-(s*d+o)),p=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.
copy(oh).addScaledVector(Uo,d),p}intersectSphere(e,t){zi.subVectors(e.center,this.origin);let i=zi.dot(this.direction),r=zi.dot(zi)-i*i,a=e.radius*e.radius;
if(r>a)return null;let s=Math.sqrt(a-r),o=i-s,l=i+s;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.
center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.
origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){
let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,a,s,o,l,c=1/this.direction.x,h=1/this.
direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),h>=0?(a=(e.min.
y-d.y)*h,s=(e.max.y-d.y)*h):(a=(e.max.y-d.y)*h,s=(e.min.y-d.y)*h),i>s||a>r?null:((a>i||isNaN(i))&&(i=a),(s<r||isNaN(r))&&(r=s),u>=0?(o=(e.min.z-d.z)*u,
l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||o>r?null:((o>i||i!=i)&&(i=o),(l<r||r!=r)&&(r=l),r<0?null:this.at(i>=0?i:r,t)))}intersectsBox(e){
return this.intersectBox(e,zi)!==null}intersectTriangle(e,t,i,r,a){lh.subVectors(t,e),Do.subVectors(i,e),ch.crossVectors(lh,Do);let s,o=this.direction.
dot(ch);if(o>0){if(r)return null;s=1}else{if(!(o<0))return null;s=-1,o=-o}rr.subVectors(this.origin,e);let l=s*this.direction.dot(Do.crossVectors(rr,Do));
if(l<0)return null;let c=s*this.direction.dot(lh.cross(rr));if(c<0||l+c>o)return null;let h=-s*rr.dot(ch);return h<0?null:this.at(h/o,a)}applyMatrix4(e){
return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){
return new this.constructor().copy(this)}},Pe=class n{constructor(e,t,i,r,a,s,o,l,c,h,u,d,p,m,g,f){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,
0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,a,s,o,l,c,h,u,d,p,m,g,f)}set(e,t,i,r,a,s,o,l,c,h,u,d,p,m,g,f){let v=this.elements;return v[0]=e,v[4]=
t,v[8]=i,v[12]=r,v[1]=a,v[5]=s,v[9]=o,v[13]=l,v[2]=c,v[6]=h,v[10]=u,v[14]=d,v[3]=p,v[7]=m,v[11]=g,v[15]=f,this}identity(){return this.set(1,0,0,0,0,1,
0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],
t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){
let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],
t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(
this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,
r=1/Ma.setFromMatrixColumn(e,0).length(),a=1/Ma.setFromMatrixColumn(e,1).length(),s=1/Ma.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*
r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*a,t[5]=i[5]*a,t[6]=i[6]*a,t[7]=0,t[8]=i[8]*s,t[9]=i[9]*s,t[10]=i[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){
let t=this.elements,i=e.x,r=e.y,a=e.z,s=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),h=Math.cos(a),u=Math.sin(a);if(e.order==="XYZ"){let d=s*
h,p=s*u,m=o*h,g=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+m*c,t[5]=d-g*c,t[9]=-o*l,t[2]=g-d*c,t[6]=m+p*c,t[10]=s*l}else if(e.order==="YXZ"){let d=l*h,p=l*u,
m=c*h,g=c*u;t[0]=d+g*o,t[4]=m*o-p,t[8]=s*c,t[1]=s*u,t[5]=s*h,t[9]=-o,t[2]=p*o-m,t[6]=g+d*o,t[10]=s*l}else if(e.order==="ZXY"){let d=l*h,p=l*u,m=c*h,g=c*
u;t[0]=d-g*o,t[4]=-s*u,t[8]=m+p*o,t[1]=p+m*o,t[5]=s*h,t[9]=g-d*o,t[2]=-s*c,t[6]=o,t[10]=s*l}else if(e.order==="ZYX"){let d=s*h,p=s*u,m=o*h,g=o*u;t[0]=
l*h,t[4]=m*c-p,t[8]=d*c+g,t[1]=l*u,t[5]=g*c+d,t[9]=p*c-m,t[2]=-c,t[6]=o*l,t[10]=s*l}else if(e.order==="YZX"){let d=s*l,p=s*c,m=o*l,g=o*c;t[0]=l*h,t[4]=
g-d*u,t[8]=m*u+p,t[1]=u,t[5]=s*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*u+m,t[10]=d-g*u}else if(e.order==="XZY"){let d=s*l,p=s*c,m=o*l,g=o*c;t[0]=l*h,t[4]=-u,t[8]=
c*h,t[1]=d*u+g,t[5]=s*h,t[9]=p*u-m,t[2]=m*u-p,t[6]=o*h,t[10]=g*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){
return this.compose(h1,e,u1)}lookAt(e,t,i){let r=this.elements;return Ln.subVectors(e,t),Ln.lengthSq()===0&&(Ln.z=1),Ln.normalize(),ar.crossVectors(i,
Ln),ar.lengthSq()===0&&(Math.abs(i.z)===1?Ln.x+=1e-4:Ln.z+=1e-4,Ln.normalize(),ar.crossVectors(i,Ln)),ar.normalize(),No.crossVectors(Ln,ar),r[0]=ar.x,
r[4]=No.x,r[8]=Ln.x,r[1]=ar.y,r[5]=No.y,r[9]=Ln.y,r[2]=ar.z,r[6]=No.z,r[10]=Ln.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){
return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,a=this.elements,s=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],
p=i[13],m=i[2],g=i[6],f=i[10],v=i[14],x=i[3],y=i[7],_=i[11],b=i[15],M=r[0],S=r[4],T=r[8],R=r[12],N=r[1],D=r[5],I=r[9],F=r[13],G=r[2],W=r[6],k=r[10],J=r[14],
X=r[3],he=r[7],ne=r[11],q=r[15];return a[0]=s*M+o*N+l*G+c*X,a[4]=s*S+o*D+l*W+c*he,a[8]=s*T+o*I+l*k+c*ne,a[12]=s*R+o*F+l*J+c*q,a[1]=h*M+u*N+d*G+p*X,a[5]=
h*S+u*D+d*W+p*he,a[9]=h*T+u*I+d*k+p*ne,a[13]=h*R+u*F+d*J+p*q,a[2]=m*M+g*N+f*G+v*X,a[6]=m*S+g*D+f*W+v*he,a[10]=m*T+g*I+f*k+v*ne,a[14]=m*R+g*F+f*J+v*q,a[3]=
x*M+y*N+_*G+b*X,a[7]=x*S+y*D+_*W+b*he,a[11]=x*T+y*I+_*k+b*ne,a[15]=x*R+y*F+_*J+b*q,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=
e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,
t=e[0],i=e[4],r=e[8],a=e[12],s=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],p=e[14];return e[3]*(+a*l*u-r*c*u-a*o*d+i*c*d+r*o*p-i*l*p)+e[7]*(+t*l*
p-t*c*d+a*s*d-r*s*p+r*c*h-a*l*h)+e[11]*(+t*c*u-t*o*p-a*s*u+i*s*p+a*o*h-i*c*h)+e[15]*(-r*o*h-t*l*u+t*o*d+r*s*u-i*s*d+i*l*h)}transpose(){let e=this.elements,
t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],
e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.
elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],p=e[11],m=e[12],g=e[13],f=e[14],v=e[15],x=u*f*c-g*d*c+g*l*p-o*f*
p-u*l*v+o*d*v,y=m*d*c-h*f*c-m*l*p+s*f*p+h*l*v-s*d*v,_=h*g*c-m*u*c+m*o*p-s*g*p-h*o*v+s*u*v,b=m*u*l-h*g*l-m*o*d+s*g*d+h*o*f-s*u*f,M=t*x+i*y+r*_+a*b;if(M===
0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/M;return e[0]=x*S,e[1]=(g*d*a-u*f*a-g*r*p+i*f*p+u*r*v-i*d*v)*S,e[2]=(o*f*a-g*l*a+g*r*c-i*f*
c-o*r*v+i*l*v)*S,e[3]=(u*l*a-o*d*a-u*r*c+i*d*c+o*r*p-i*l*p)*S,e[4]=y*S,e[5]=(h*f*a-m*d*a+m*r*p-t*f*p-h*r*v+t*d*v)*S,e[6]=(m*l*a-s*f*a-m*r*c+t*f*c+s*r*
v-t*l*v)*S,e[7]=(s*d*a-h*l*a+h*r*c-t*d*c-s*r*p+t*l*p)*S,e[8]=_*S,e[9]=(m*u*a-h*g*a-m*i*p+t*g*p+h*i*v-t*u*v)*S,e[10]=(s*g*a-m*o*a+m*i*c-t*g*c-s*i*v+t*o*
v)*S,e[11]=(h*o*a-s*u*a-h*i*c+t*u*c+s*i*p-t*o*p)*S,e[12]=b*S,e[13]=(h*g*r-m*u*r+m*i*d-t*g*d-h*i*f+t*u*f)*S,e[14]=(m*o*r-s*g*r-m*i*l+t*g*l+s*i*f-t*o*f)*
S,e[15]=(s*u*r-h*o*r+h*i*l-t*u*l-s*i*d+t*o*d)*S,this}scale(e){let t=this.elements,i=e.x,r=e.y,a=e.z;return t[0]*=i,t[4]*=r,t[8]*=a,t[1]*=i,t[5]*=r,t[9]*=
a,t[2]*=i,t[6]*=r,t[10]*=a,t[3]*=i,t[7]*=r,t[11]*=a,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+
e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,
0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,
t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.
cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),a=1-i,s=e.x,o=e.y,l=e.
z,c=a*s,h=a*o;return this.set(c*s+i,c*o-r*l,c*l+r*o,0,c*o+r*l,h*o+i,h*l-r*s,0,c*l-r*o,h*l+r*s,a*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(
e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,a,s){return this.set(1,i,a,0,e,1,s,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,
a=t._x,s=t._y,o=t._z,l=t._w,c=a+a,h=s+s,u=o+o,d=a*c,p=a*h,m=a*u,g=s*h,f=s*u,v=o*u,x=l*c,y=l*h,_=l*u,b=i.x,M=i.y,S=i.z;return r[0]=(1-(g+v))*b,r[1]=(p+
_)*b,r[2]=(m-y)*b,r[3]=0,r[4]=(p-_)*M,r[5]=(1-(d+v))*M,r[6]=(f+x)*M,r[7]=0,r[8]=(m+y)*S,r[9]=(f-x)*S,r[10]=(1-(d+g))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=
e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,a=Ma.set(r[0],r[1],r[2]).length(),s=Ma.set(r[4],r[5],r[6]).length(),o=Ma.set(r[8],r[9],r[10]).length();
this.determinant()<0&&(a=-a),e.x=r[12],e.y=r[13],e.z=r[14],ei.copy(this);let l=1/a,c=1/s,h=1/o;return ei.elements[0]*=l,ei.elements[1]*=l,ei.elements[2]*=
l,ei.elements[4]*=c,ei.elements[5]*=c,ei.elements[6]*=c,ei.elements[8]*=h,ei.elements[9]*=h,ei.elements[10]*=h,t.setFromRotationMatrix(ei),i.x=a,i.y=s,
i.z=o,this}makePerspective(e,t,i,r,a,s,o=2e3){let l=this.elements,c=2*a/(t-e),h=2*a/(i-r),u=(t+e)/(t-e),d=(i+r)/(i-r),p,m;if(o===Ha)p=-(s+a)/(s-a),m=-2*
s*a/(s-a);else{if(o!==ml)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);p=-s/(s-a),m=-s*a/(s-a)}return l[0]=c,l[4]=
0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,a,s,o=2e3){let l=this.
elements,c=1/(t-e),h=1/(i-r),u=1/(s-a),d=(t+e)*c,p=(i+r)*h,m,g;if(o===Ha)m=(s+a)*u,g=-2*u;else{if(o!==ml)throw new Error("THREE.Matrix4.makeOrthograph\
ic(): Invalid coordinate system: "+o);m=a*u,g=-1*u}return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=g,l[14]=
-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){
for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+
4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],
e}},Ma=new P,ei=new Pe,h1=new P(0,0,0),u1=new P(1,1,1),ar=new P,No=new P,Ln=new P,Vp=new Pe,Hp=new ct,Et=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){
this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){
this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this.
_order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.
constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this.
_order,i=!0){let r=e.elements,a=r[0],s=r[4],o=r[8],l=r[1],c=r[5],h=r[9],u=r[2],d=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(Kt(o,-1,1)),Math.abs(
o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-s,a)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Kt(h,-1,1)),Math.
abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,a),this._z=0);break;case"ZXY":this._x=Math.asin(Kt(d,-1,1)),Math.
abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-s,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-Kt(u,-1,1)),
Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-s,c));break;case"YZX":this._z=Math.asin(Kt(l,-1,
1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,a)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Kt(
s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE\
.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){
return Vp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Vp,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Hp.
setFromEuler(this),this.setFromQuaternion(Hp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this.
_x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,
e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this.
_y,yield this._z,yield this._order}};Et.DEFAULT_ORDER="XYZ";var yl=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){
this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return!!(this.mask&e.mask)}isEnabled(e){return!!(this.
mask&1<<e)}},d1=0,Xp=new P,ba=new ct,Li=new Pe,Oo=new P,Es=new P,p1=new P,f1=new ct,Wp=new P(1,0,0),jp=new P(0,1,0),qp=new P(0,0,1),Yp={type:"added"},
m1={type:"removed"},Sa={type:"childadded",child:null},hh={type:"childremoved",child:null},$t=class n extends cr{constructor(){super(),this.isObject3D=
!0,Object.defineProperty(this,"id",{value:d1++}),this.uuid=Bi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.
clone();let e=new P,t=new Et,i=new ct,r=new P(1,1,1);t._onChange((function(){i.setFromEuler(t,!1)})),i._onChange((function(){t.setFromQuaternion(i,void 0,
!1)})),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,
enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Pe},normalMatrix:{value:new Xe}}),this.matrix=new Pe,this.
matrixWorld=new Pe,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=
!1,this.layers=new yl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData=
{}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(
e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){
this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(
e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ba.setFromAxisAngle(e,t),this.quaternion.multiply(ba),this}rotateOnWorldAxis(e,t){
return ba.setFromAxisAngle(e,t),this.quaternion.premultiply(ba),this}rotateX(e){return this.rotateOnAxis(Wp,e)}rotateY(e){return this.rotateOnAxis(jp,
e)}rotateZ(e){return this.rotateOnAxis(qp,e)}translateOnAxis(e,t){return Xp.copy(e).applyQuaternion(this.quaternion),this.position.add(Xp.multiplyScalar(
t)),this}translateX(e){return this.translateOnAxis(Wp,e)}translateY(e){return this.translateOnAxis(jp,e)}translateZ(e){return this.translateOnAxis(qp,
e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(
Li.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Oo.copy(e):Oo.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Es.setFromMatrixPosition(
this.matrixWorld),this.isCamera||this.isLight?Li.lookAt(Es,Oo,this.up):Li.lookAt(Oo,Es,this.up),this.quaternion.setFromRotationMatrix(Li),r&&(Li.extractRotation(
r.matrixWorld),ba.setFromRotationMatrix(Li),this.quaternion.premultiply(ba.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)
this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?
(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Yp),Sa.child=e,this.dispatchEvent(Sa),Sa.child=null):console.error("THREE.Ob\
ject3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);
return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(m1),hh.child=e,this.dispatchEvent(hh),
hh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.
updateWorldMatrix(!0,!1),Li.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Li.multiply(e.parent.matrixWorld)),e.applyMatrix4(
Li),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Yp),Sa.child=e,this.dispatchEvent(Sa),Sa.child=
null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){
if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){
this[e]===t&&i.push(this);let r=this.children;for(let a=0,s=r.length;a<s;a++)r[a].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.
updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(
Es,e,p1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Es,f1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,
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
e.animations,l))}}if(t){let o=s(e.geometries),l=s(e.materials),c=s(e.textures),h=s(e.images),u=s(e.shapes),d=s(e.skeletons),p=s(e.animations),m=s(e.nodes);
o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=
d),p.length>0&&(i.animations=p),m.length>0&&(i.nodes=m)}return i.object=r,i;function s(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(
h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.
rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),
this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.
layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.
renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){
let r=e.children[i];this.add(r.clone())}return this}};$t.DEFAULT_UP=new P(0,1,0),$t.DEFAULT_MATRIX_AUTO_UPDATE=!0,$t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=
!0;var ti=new P,Ui=new P,uh=new P,Di=new P,Ta=new P,wa=new P,Zp=new P,dh=new P,ph=new P,fh=new P,mh=new gt,gh=new gt,vh=new gt,Oi=class n{constructor(e=new P,t=new P,i=new P){
this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),ti.subVectors(e,t),r.cross(ti);let a=r.lengthSq();return a>0?r.multiplyScalar(1/
Math.sqrt(a)):r.set(0,0,0)}static getBarycoord(e,t,i,r,a){ti.subVectors(r,t),Ui.subVectors(i,t),uh.subVectors(e,t);let s=ti.dot(ti),o=ti.dot(Ui),l=ti.
dot(uh),c=Ui.dot(Ui),h=Ui.dot(uh),u=s*c-o*o;if(u===0)return a.set(0,0,0),null;let d=1/u,p=(c*l-o*h)*d,m=(s*h-o*l)*d;return a.set(1-p-m,m,p)}static containsPoint(e,t,i,r){
return this.getBarycoord(e,t,i,r,Di)!==null&&Di.x>=0&&Di.y>=0&&Di.x+Di.y<=1}static getInterpolation(e,t,i,r,a,s,o,l){return this.getBarycoord(e,t,i,r,
Di)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,Di.x),l.addScaledVector(s,Di.y),l.addScaledVector(
o,Di.z),l)}static getInterpolatedAttribute(e,t,i,r,a,s){return mh.setScalar(0),gh.setScalar(0),vh.setScalar(0),mh.fromBufferAttribute(e,t),gh.fromBufferAttribute(
e,i),vh.fromBufferAttribute(e,r),s.setScalar(0),s.addScaledVector(mh,a.x),s.addScaledVector(gh,a.y),s.addScaledVector(vh,a.z),s}static isFrontFacing(e,t,i,r){
return ti.subVectors(i,t),Ui.subVectors(e,t),ti.cross(Ui).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){
return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(
e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(
e.c),this}getArea(){return ti.subVectors(this.c,this.b),Ui.subVectors(this.a,this.b),.5*ti.cross(Ui).length()}getMidpoint(e){return e.addVectors(this.
a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.
b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,a){return n.getInterpolation(e,this.a,this.b,this.
c,t,i,r,a)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){
return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,a=this.c,s,o;Ta.subVectors(r,i),wa.subVectors(a,i),dh.subVectors(e,i);
let l=Ta.dot(dh),c=wa.dot(dh);if(l<=0&&c<=0)return t.copy(i);ph.subVectors(e,r);let h=Ta.dot(ph),u=wa.dot(ph);if(h>=0&&u<=h)return t.copy(r);let d=l*u-
h*c;if(d<=0&&l>=0&&h<=0)return s=l/(l-h),t.copy(i).addScaledVector(Ta,s);fh.subVectors(e,a);let p=Ta.dot(fh),m=wa.dot(fh);if(m>=0&&p<=m)return t.copy(
a);let g=p*c-l*m;if(g<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(i).addScaledVector(wa,o);let f=h*m-p*u;if(f<=0&&u-h>=0&&p-m>=0)return Zp.subVectors(a,r),
o=(u-h)/(u-h+(p-m)),t.copy(r).addScaledVector(Zp,o);let v=1/(f+g+d);return s=g*v,o=d*v,t.copy(i).addScaledVector(Ta,s).addScaledVector(wa,o)}equals(e){
return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},em={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,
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
yellow:16776960,yellowgreen:10145074},sr={h:0,s:0,l:0},Bo={h:0,s:0,l:0};function xh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+6*(e-n)*t:t<.5?e:t<2/
3?n+6*(e-n)*(2/3-t):n}var be=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===
void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){
return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ln){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,ot.toWorkingColorSpace(
this,t),this}setRGB(e,t,i,r=ot.workingColorSpace){return this.r=e,this.g=t,this.b=i,ot.toWorkingColorSpace(this,r),this}setHSL(e,t,i,r=ot.workingColorSpace){
if(e=a1(e,1),t=Kt(t,0,1),i=Kt(i,0,1),t===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+t):i+t-i*t,s=2*i-a;this.r=xh(s,a,e+1/3),this.g=xh(s,a,e),this.
b=xh(s,a,e-1/3)}return ot.toWorkingColorSpace(this,r),this}setStyle(e,t=ln){function i(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alph\
a component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,s=r[1],o=r[2];switch(s){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.
exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=
/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,
parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.
exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:console.warn("THREE.Color: Unknown \
color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=r[1],s=a.length;if(s===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(
1),16)/15,parseInt(a.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(a,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.
length>0)return this.setColorName(e,t);return this}setColorName(e,t=ln){let i=em[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THR\
EE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){
return this.r=Fi(e.r),this.g=Fi(e.g),this.b=Fi(e.b),this}copyLinearToSRGB(e){return this.r=Oa(e.r),this.g=Oa(e.g),this.b=Oa(e.b),this}convertSRGBToLinear(){
return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ln){return ot.fromWorkingColorSpace(on.
copy(this),e),65536*Math.round(Kt(255*on.r,0,255))+256*Math.round(Kt(255*on.g,0,255))+Math.round(Kt(255*on.b,0,255))}getHexString(e=ln){return("000000"+
this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ot.workingColorSpace){ot.fromWorkingColorSpace(on.copy(this),t);let i=on.r,r=on.g,a=on.b,s=Math.max(
i,r,a),o=Math.min(i,r,a),l,c,h=(o+s)/2;if(o===s)l=0,c=0;else{let u=s-o;switch(c=h<=.5?u/(s+o):u/(2-s-o),s){case i:l=(r-a)/u+(r<a?6:0);break;case r:l=(a-
i)/u+2;break;case a:l=(i-r)/u+4}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ot.workingColorSpace){return ot.fromWorkingColorSpace(on.copy(this),t),e.r=
on.r,e.g=on.g,e.b=on.b,e}getStyle(e=ln){ot.fromWorkingColorSpace(on.copy(this),e);let t=on.r,i=on.g,r=on.b;return e!==ln?`color(${e} ${t.toFixed(3)} ${i.
toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*i)},${Math.round(255*r)})`}offsetHSL(e,t,i){return this.getHSL(sr),this.setHSL(
sr.h+e,sr.s+t,sr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){
return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){
return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.
g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){
this.getHSL(sr),e.getHSL(Bo);let i=th(sr.h,Bo.h,t),r=th(sr.s,Bo.s,t),a=th(sr.l,Bo.l,t);return this.setHSL(i,r,a),this}setFromVector3(e){return this.r=
e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*r,this.g=a[1]*t+a[4]*i+a[7]*
r,this.b=a[2]*t+a[5]*i+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=
e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.
b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},on=new be;be.NAMES=em;var g1=0,hr=class extends cr{static get type(){
return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:g1++}),
this.uuid=Bi(),this.name="",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Dh,this.
blendDst=Nh,this.blendEquation=Vr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new be(0,0,0),this.blendAlpha=
0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.
stencilFail=ga,this.stencilZFail=ga,this.stencilZPass=ga,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.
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
!0&&(i.transparent=!0),this.blendSrc!==Dh&&(i.blendSrc=this.blendSrc),this.blendDst!==Nh&&(i.blendDst=this.blendDst),this.blendEquation!==Vr&&(i.blendEquation=
this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.
blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),
this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),
this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=
this.stencilWriteMask),this.stencilFunc!==519&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==
255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ga&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ga&&(i.stencilZFail=this.stencilZFail),
this.stencilZPass!==ga&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==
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
e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},je=class extends hr{static get type(){return"MeshBasicMateria\
l"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=
null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Et,this.combine=0,this.reflectivity=1,this.
refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(
e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=
e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),
this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,
this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Q2=v1();function v1(){let n=new ArrayBuffer(
4),e=new Float32Array(n),t=new Uint32Array(n),i=new Uint32Array(512),r=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[256|l]=
32768,r[l]=24,r[256|l]=24):c<-14?(i[l]=1024>>-c-14,i[256|l]=1024>>-c-14|32768,r[l]=-c-1,r[256|l]=-c-1):c<=15?(i[l]=c+15<<10,i[256|l]=c+15<<10|32768,r[l]=
13,r[256|l]=13):c<128?(i[l]=31744,i[256|l]=64512,r[l]=24,r[256|l]=24):(i[l]=31744,i[256|l]=64512,r[l]=13,r[256|l]=13)}let a=new Uint32Array(2048),s=new Uint32Array(
64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;!(8388608&c);)c<<=1,h-=8388608;c&=-8388609,h+=947912704,a[l]=c|h}for(let l=1024;l<
2048;++l)a[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)s[l]=l<<23;s[31]=1199570944,s[32]=2147483648;for(let l=33;l<63;++l)s[l]=2147483648+(l-32<<23);
s[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:r,mantissaTable:a,exponentTable:s,offsetTable:o}}var kt=new P,Fo=new ae,lt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");
this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=pu,this.updateRanges=
[],this.gpuType=_i,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){
this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(
e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.
itemSize,i*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){
if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Fo.fromBufferAttribute(this,t),Fo.applyMatrix3(e),this.setXY(t,Fo.x,Fo.y);else if(this.itemSize===
3)for(let t=0,i=this.count;t<i;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix3(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyMatrix4(e){for(let t=0,
i=this.count;t<i;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix4(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.
count;t<i;t++)kt.fromBufferAttribute(this,t),kt.applyNormalMatrix(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}transformDirection(e){for(let t=0,i=this.
count;t<i;t++)kt.fromBufferAttribute(this,t),kt.transformDirection(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}set(e,t=0){return this.array.set(e,t),
this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=yi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&
(i=mt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=yi(t,this.array)),t}setX(e,t){
return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=
yi(t,this.array)),t}setY(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+
2];return this.normalized&&(t=yi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){
let t=this.array[e*this.itemSize+3];return this.normalized&&(t=yi(t,this.array)),t}setW(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*
this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=mt(t,this.array),i=mt(i,this.array)),this.array[e+0]=t,this.array[e+1]=
i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=mt(t,this.array),i=mt(i,this.array),r=mt(r,this.array)),this.array[e+0]=t,this.array[e+
1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,a){return e*=this.itemSize,this.normalized&&(t=mt(t,this.array),i=mt(i,this.array),r=mt(r,this.array),a=mt(
a,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.
constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),
normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==pu&&(e.usage=this.usage),e}};var _l=class extends lt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Ml=class extends lt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var we=class extends lt{constructor(e,t,i){super(new Float32Array(e),t,i)}},x1=0,Hn=new Pe,yh=new $t,Ea=new P,Un=new ri,As=new ri,Jt=new P,Oe=class n extends cr{constructor(){
super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:x1++}),this.uuid=Bi(),this.name="",this.type="BufferGeometry",this.index=null,
this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,
this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Qf(e)?Ml:_l)(e,1):
this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){
return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){
this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){
let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let a=new Xe().getNormalMatrix(
e);i.applyNormalMatrix(a),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==
null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Hn.makeRotationFromQuaternion(
e),this.applyMatrix4(Hn),this}rotateX(e){return Hn.makeRotationX(e),this.applyMatrix4(Hn),this}rotateY(e){return Hn.makeRotationY(e),this.applyMatrix4(
Hn),this}rotateZ(e){return Hn.makeRotationZ(e),this.applyMatrix4(Hn),this}translate(e,t,i){return Hn.makeTranslation(e,t,i),this.applyMatrix4(Hn),this}scale(e,t,i){
return Hn.makeScale(e,t,i),this.applyMatrix4(Hn),this}lookAt(e){return yh.lookAt(e),yh.updateMatrix(),this.applyMatrix4(yh.matrix),this}center(){return this.
computeBoundingBox(),this.boundingBox.getCenter(Ea).negate(),this.translate(Ea.x,Ea.y,Ea.z),this}setFromPoints(e){let t=this.getAttribute("position");
if(t===void 0){let i=[];for(let r=0,a=e.length;r<a;r++){let s=e[r];i.push(s.x,s.y,s.z||0)}this.setAttribute("position",new we(i,3))}else{for(let i=0,r=t.
count;i<r;i++){let a=e[i];t.setXYZ(i,a.x,a.y,a.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use \
.dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ri);let e=this.
attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingBox(): GLBuf\
ferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.
setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let a=t[i];Un.setFromBufferAttribute(a),this.morphTargetsRelative?(Jt.addVectors(this.boundingBox.
min,Un.min),this.boundingBox.expandByPoint(Jt),Jt.addVectors(this.boundingBox.max,Un.max),this.boundingBox.expandByPoint(Jt)):(this.boundingBox.expandByPoint(
Un.min),this.boundingBox.expandByPoint(Un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(
this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is like\
ly to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ai);let e=this.attributes.position,t=this.morphAttributes.
position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding \
sphere.",this),void this.boundingSphere.set(new P,1/0);if(e){let i=this.boundingSphere.center;if(Un.setFromBufferAttribute(e),t)for(let a=0,s=t.length;a<
s;a++){let o=t[a];As.setFromBufferAttribute(o),this.morphTargetsRelative?(Jt.addVectors(Un.min,As.min),Un.expandByPoint(Jt),Jt.addVectors(Un.max,As.max),
Un.expandByPoint(Jt)):(Un.expandByPoint(As.min),Un.expandByPoint(As.max))}Un.getCenter(i);let r=0;for(let a=0,s=e.count;a<s;a++)Jt.fromBufferAttribute(
e,a),r=Math.max(r,i.distanceToSquared(Jt));if(t)for(let a=0,s=t.length;a<s;a++){let o=t[a],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Jt.
fromBufferAttribute(o,c),l&&(Ea.fromBufferAttribute(e,c),Jt.add(Ea)),r=Math.max(r,i.distanceToSquared(Jt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(
this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely t\
o have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.
error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let i=t.position,r=t.normal,a=t.
uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new lt(new Float32Array(4*i.count),4));let s=this.getAttribute("tangent"),o=[],l=[];
for(let T=0;T<i.count;T++)o[T]=new P,l[T]=new P;let c=new P,h=new P,u=new P,d=new ae,p=new ae,m=new ae,g=new P,f=new P;function v(T,R,N){c.fromBufferAttribute(
i,T),h.fromBufferAttribute(i,R),u.fromBufferAttribute(i,N),d.fromBufferAttribute(a,T),p.fromBufferAttribute(a,R),m.fromBufferAttribute(a,N),h.sub(c),u.
sub(c),p.sub(d),m.sub(d);let D=1/(p.x*m.y-m.x*p.y);isFinite(D)&&(g.copy(h).multiplyScalar(m.y).addScaledVector(u,-p.y).multiplyScalar(D),f.copy(u).multiplyScalar(
p.x).addScaledVector(h,-m.x).multiplyScalar(D),o[T].add(g),o[R].add(g),o[N].add(g),l[T].add(f),l[R].add(f),l[N].add(f))}let x=this.groups;x.length===0&&
(x=[{start:0,count:e.count}]);for(let T=0,R=x.length;T<R;++T){let N=x[T],D=N.start;for(let I=D,F=D+N.count;I<F;I+=3)v(e.getX(I+0),e.getX(I+1),e.getX(I+
2))}let y=new P,_=new P,b=new P,M=new P;function S(T){b.fromBufferAttribute(r,T),M.copy(b);let R=o[T];y.copy(R),y.sub(b.multiplyScalar(b.dot(R))).normalize(),
_.crossVectors(M,R);let N=_.dot(l[T])<0?-1:1;s.setXYZW(T,y.x,y.y,y.z,N)}for(let T=0,R=x.length;T<R;++T){let N=x[T],D=N.start;for(let I=D,F=D+N.count;I<
F;I+=3)S(e.getX(I+0)),S(e.getX(I+1)),S(e.getX(I+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.
getAttribute("normal");if(i===void 0)i=new lt(new Float32Array(3*t.count),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(
d,0,0,0);let r=new P,a=new P,s=new P,o=new P,l=new P,c=new P,h=new P,u=new P;if(e)for(let d=0,p=e.count;d<p;d+=3){let m=e.getX(d+0),g=e.getX(d+1),f=e.
getX(d+2);r.fromBufferAttribute(t,m),a.fromBufferAttribute(t,g),s.fromBufferAttribute(t,f),h.subVectors(s,a),u.subVectors(r,a),h.cross(u),o.fromBufferAttribute(
i,m),l.fromBufferAttribute(i,g),c.fromBufferAttribute(i,f),o.add(h),l.add(h),c.add(h),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(g,l.x,l.y,l.z),i.setXYZ(f,c.x,c.
y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)r.fromBufferAttribute(t,d+0),a.fromBufferAttribute(t,d+1),s.fromBufferAttribute(t,d+2),h.subVectors(s,a),u.
subVectors(r,a),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){
let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Jt.fromBufferAttribute(e,t),Jt.normalize(),e.setXYZ(t,Jt.x,Jt.y,Jt.z)}toNonIndexed(){function e(o,l){
let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),p=0,m=0;for(let g=0,f=l.length;g<f;g++){p=o.isInterleavedBufferAttribute?l[g]*
o.data.stride+o.offset:l[g]*h;for(let v=0;v<h;v++)d[m++]=c[p++]}return new lt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.to\
NonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let o in r){let l=e(r[o],i);t.setAttribute(
o,l)}let a=this.morphAttributes;for(let o in a){let l=[],c=a[o];for(let h=0,u=c.length;h<u;h++){let d=e(c[h],i);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=
this.morphTargetsRelative;let s=this.groups;for(let o=0,l=s.length;o<l;o++){let c=s[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={
metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),
Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);
return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.
attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},a=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],
h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(r[l]=h,a=!0)}a&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=
this.morphTargetsRelative);let s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(e.data.
boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes=
{},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(
i.clone(t));let r=e.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(t))}let a=e.morphAttributes;for(let c in a){let h=[],u=a[c];for(let d=0,
p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let s=e.groups;for(let c=0,h=s.length;c<
h;c++){let u=s[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==
null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){
this.dispatchEvent({type:"dispose"})}},Jp=new Pe,Or=new Xa,Go=new ai,Kp=new P,ko=new P,Vo=new P,Ho=new P,_h=new P,Xo=new P,$p=new P,Wo=new P,ve=class extends $t{constructor(e=new Oe,t=new je){
super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==
void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.
morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.
geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,
a=i.length;r<a;r++){let s=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}getVertexPosition(e,t){let i=this.
geometry,r=i.attributes.position,a=i.morphAttributes.position,s=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(a&&
o){Xo.set(0,0,0);for(let l=0,c=a.length;l<c;l++){let h=o[l],u=a[l];h!==0&&(_h.fromBufferAttribute(u,e),s?Xo.addScaledVector(_h,h):Xo.addScaledVector(_h.
sub(t),h))}t.add(Xo)}return t}raycast(e,t){let i=this.geometry,r=this.material,a=this.matrixWorld;if(r!==void 0){if(i.boundingSphere===null&&i.computeBoundingSphere(),
Go.copy(i.boundingSphere),Go.applyMatrix4(a),Or.copy(e.ray).recast(e.near),Go.containsPoint(Or.origin)===!1&&(Or.intersectSphere(Go,Kp)===null||Or.origin.
distanceToSquared(Kp)>(e.far-e.near)**2))return;Jp.copy(a).invert(),Or.copy(e.ray).applyMatrix4(Jp),i.boundingBox!==null&&Or.intersectsBox(i.boundingBox)===
!1||this._computeIntersections(e,t,Or)}}_computeIntersections(e,t,i){let r,a=this.geometry,s=this.material,o=a.index,l=a.attributes.position,c=a.attributes.
uv,h=a.attributes.uv1,u=a.attributes.normal,d=a.groups,p=a.drawRange;if(o!==null)if(Array.isArray(s))for(let m=0,g=d.length;m<g;m++){let f=d[m],v=s[f.
materialIndex];for(let x=Math.max(f.start,p.start),y=Math.min(o.count,Math.min(f.start+f.count,p.start+p.count));x<y;x+=3)r=jo(this,v,e,i,c,h,u,o.getX(
x),o.getX(x+1),o.getX(x+2)),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=f.materialIndex,t.push(r))}else for(let m=Math.max(0,p.start),g=Math.
min(o.count,p.start+p.count);m<g;m+=3)r=jo(this,s,e,i,c,h,u,o.getX(m),o.getX(m+1),o.getX(m+2)),r&&(r.faceIndex=Math.floor(m/3),t.push(r));else if(l!==
void 0)if(Array.isArray(s))for(let m=0,g=d.length;m<g;m++){let f=d[m],v=s[f.materialIndex];for(let x=Math.max(f.start,p.start),y=Math.min(l.count,Math.
min(f.start+f.count,p.start+p.count));x<y;x+=3)r=jo(this,v,e,i,c,h,u,x,x+1,x+2),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=f.materialIndex,t.
push(r))}else for(let m=Math.max(0,p.start),g=Math.min(l.count,p.start+p.count);m<g;m+=3)r=jo(this,s,e,i,c,h,u,m,m+1,m+2),r&&(r.faceIndex=Math.floor(m/
3),t.push(r))}};function jo(n,e,t,i,r,a,s,o,l,c){n.getVertexPosition(o,ko),n.getVertexPosition(l,Vo),n.getVertexPosition(c,Ho);let h=(function(u,d,p,m,g,f,v,x){
let y;if(y=d.side===1?m.intersectTriangle(v,f,g,!0,x):m.intersectTriangle(g,f,v,d.side===0,x),y===null)return null;Wo.copy(x),Wo.applyMatrix4(u.matrixWorld);
let _=p.ray.origin.distanceTo(Wo);return _<p.near||_>p.far?null:{distance:_,point:Wo.clone(),object:u}})(n,e,t,i,ko,Vo,Ho,$p);if(h){let u=new P;Oi.getBarycoord(
$p,ko,Vo,Ho,u),r&&(h.uv=Oi.getInterpolatedAttribute(r,o,l,c,u,new ae)),a&&(h.uv1=Oi.getInterpolatedAttribute(a,o,l,c,u,new ae)),s&&(h.normal=Oi.getInterpolatedAttribute(
s,o,l,c,u,new P),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new P,materialIndex:0};Oi.getNormal(ko,Vo,Ho,d.normal),
h.face=d,h.barycoord=u}return h}var pt=class n extends Oe{constructor(e=1,t=1,i=1,r=1,a=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,
height:t,depth:i,widthSegments:r,heightSegments:a,depthSegments:s};let o=this;r=Math.floor(r),a=Math.floor(a),s=Math.floor(s);let l=[],c=[],h=[],u=[],
d=0,p=0;function m(g,f,v,x,y,_,b,M,S,T,R){let N=_/S,D=b/T,I=_/2,F=b/2,G=M/2,W=S+1,k=T+1,J=0,X=0,he=new P;for(let ne=0;ne<k;ne++){let q=ne*D-F;for(let V=0;V<
W;V++){let Q=V*N-I;he[g]=Q*x,he[f]=q*y,he[v]=G,c.push(he.x,he.y,he.z),he[g]=0,he[f]=0,he[v]=M>0?1:-1,h.push(he.x,he.y,he.z),u.push(V/S),u.push(1-ne/T),
J+=1}}for(let ne=0;ne<T;ne++)for(let q=0;q<S;q++){let V=d+q+W*ne,Q=d+q+W*(ne+1),ue=d+(q+1)+W*(ne+1),ce=d+(q+1)+W*ne;l.push(V,Q,ce),l.push(Q,ue,ce),X+=
6}o.addGroup(p,X,R),p+=X,d+=J}m("z","y","x",-1,-1,i,t,e,s,a,0),m("z","y","x",1,-1,i,t,-e,s,a,1),m("x","z","y",1,1,e,i,t,r,s,2),m("x","z","y",1,-1,e,i,
-t,r,s,3),m("x","y","z",1,-1,e,t,i,r,a,4),m("x","y","z",-1,-1,e,t,-i,r,a,5),this.setIndex(l),this.setAttribute("position",new we(c,3)),this.setAttribute(
"normal",new we(h,3)),this.setAttribute("uv",new we(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){
return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Wa(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){
let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.
warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(
r)?e[t][i]=r.slice():e[t][i]=r}}return e}function gn(n){let e={};for(let t=0;t<n.length;t++){let i=Wa(n[t]);for(let r in i)e[r]=i[r]}return e}function tm(n){
let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ot.workingColorSpace}var y1={clone:Wa,merge:gn},
xn=class extends hr{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=
[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,
multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=
null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Wa(
e.uniforms),this.uniformsGroups=(function(t){let i=[];for(let r=0;r<t.length;r++)i.push(t[r].clone());return i})(e.uniformsGroups),this.defines=Object.
assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,
this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms=
{};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]=
{type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.
isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m\
4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=
this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.
keys(i).length>0&&(t.extensions=i),t}},Vs=class extends $t{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Pe,this.
projectionMatrix=new Pe,this.projectionMatrixInverse=new Pe,this.coordinateSystem=Ha}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),
this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){
return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){
super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},or=new P,Qp=new ae,
ef=new ae,vn=class extends Vs{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=
1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.
copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.
assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*fu*Math.atan(
t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*pl*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*fu*Math.atan(
Math.tan(.5*pl*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,
1)}getViewBounds(e,t,i){or.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(or.x,or.y).multiplyScalar(-e/or.z),or.set(1,1,.5).applyMatrix4(
this.projectionMatrixInverse),i.set(or.x,or.y).multiplyScalar(-e/or.z)}getViewSize(e,t){return this.getViewBounds(e,Qp,ef),t.subVectors(ef,Qp)}setViewOffset(e,t,i,r,a,s){
this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.
fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){
this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*pl*this.fov)/this.zoom,
i=2*t,r=this.aspect*i,a=-.5*r,s=this.view;if(this.view!==null&&this.view.enabled){let l=s.fullWidth,c=s.fullHeight;a+=s.offsetX*r/l,t-=s.offsetY*i/c,r*=
s.width/l,i*=s.height/c}let o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-i,e,this.far,this.coordinateSystem),
this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,
t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},
this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Aa=-90,xu=class extends $t{constructor(e,t,i){super(),this.type=
"CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new vn(Aa,1,e,t);r.layers=this.layers,this.add(r);let a=new vn(
Aa,1,e,t);a.layers=this.layers,this.add(a);let s=new vn(Aa,1,e,t);s.layers=this.layers,this.add(s);let o=new vn(Aa,1,e,t);o.layers=this.layers,this.add(
o);let l=new vn(Aa,1,e,t);l.layers=this.layers,this.add(l);let c=new vn(Aa,1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.
coordinateSystem,t=this.children.concat(),[i,r,a,s,o,l]=t;for(let c of t)this.remove(c);if(e===Ha)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(
-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(e!==
ml)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(
1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let c of t)
this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==
e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,s,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.
getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(
i,0,r),e.render(t,a),e.setRenderTarget(i,1,r),e.render(t,s),e.setRenderTarget(i,2,r),e.render(t,o),e.setRenderTarget(i,3,r),e.render(t,l),e.setRenderTarget(
i,4,r),e.render(t,c),i.texture.generateMipmaps=g,e.setRenderTarget(i,5,r),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=m,i.texture.needsPMREMUpdate=
!0}},bl=class extends Tn{constructor(e,t,i,r,a,s,o,l,c,h){super(e=e!==void 0?e:[],t=t!==void 0?t:Fa,i,r,a,s,o,l,c,h),this.isCubeTexture=!0,this.flipY=
!1}get images(){return this.image}set images(e){this.image=e}},yu=class extends Nn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;
let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new bl(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,
t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=
t.minFilter!==void 0?t.minFilter:ni}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=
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
			`},r=new pt(5,5,5),a=new xn({name:"CubemapFromEquirect",uniforms:Wa(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:1,
blending:0});a.uniforms.tEquirect.value=t;let s=new ve(r,a),o=t.minFilter;return t.minFilter===Da&&(t.minFilter=ni),new xu(1,10,this).update(e,s),t.minFilter=
o,s.geometry.dispose(),s.material.dispose(),this}clear(e,t,i,r){let a=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,i,r);
e.setRenderTarget(a)}},Mh=new P,_1=new P,M1=new Xe,Ni=class{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.
normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.
normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Mh.subVectors(i,t).cross(_1.subVectors(e,t)).normalize();return this.
setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();
return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.
normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.
normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Mh),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.
start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return a<0||a>1?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){let t=this.distanceToPoint(
e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(
this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||M1.getNormalMatrix(e),r=this.coplanarPoint(
Mh).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),
this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Br=new ai,qo=new P,ja=class{constructor(e=new Ni,t=new Ni,i=new Ni,r=new Ni,a=new Ni,s=new Ni){
this.planes=[e,t,i,r,a,s]}set(e,t,i,r,a,s){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(a),o[5].copy(s),this}copy(e){
let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=2e3){let i=this.planes,r=e.elements,a=r[0],s=r[1],
o=r[2],l=r[3],c=r[4],h=r[5],u=r[6],d=r[7],p=r[8],m=r[9],g=r[10],f=r[11],v=r[12],x=r[13],y=r[14],_=r[15];if(i[0].setComponents(l-a,d-c,f-p,_-v).normalize(),
i[1].setComponents(l+a,d+c,f+p,_+v).normalize(),i[2].setComponents(l+s,d+h,f+m,_+x).normalize(),i[3].setComponents(l-s,d-h,f-m,_-x).normalize(),i[4].setComponents(
l-o,d-u,f-g,_-y).normalize(),t===Ha)i[5].setComponents(l+o,d+u,f+g,_+y).normalize();else{if(t!==ml)throw new Error("THREE.Frustum.setFromProjectionMat\
rix(): Invalid coordinate system: "+t);i[5].setComponents(o,u,g,y).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===
null&&e.computeBoundingSphere(),Br.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),
Br.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Br)}intersectsSprite(e){return Br.center.set(0,0,0),Br.radius=.7071067811865476,
Br.applyMatrix4(e.matrixWorld),this.intersectsSphere(Br)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(
i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(qo.x=r.normal.x>0?e.max.x:e.min.x,qo.y=r.normal.y>0?e.max.
y:e.min.y,qo.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(qo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(
e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function nm(){let n=null,e=!1,t=null,i=null;function r(a,s){t(a,s),i=n.requestAnimationFrame(
r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(a){
t=a},setContext:function(a){n=a}}}function b1(n){let e=new WeakMap;return{get:function(t){return t.isInterleavedBufferAttribute&&(t=t.data),e.get(t)},
remove:function(t){t.isInterleavedBufferAttribute&&(t=t.data);let i=e.get(t);i&&(n.deleteBuffer(i.buffer),e.delete(t))},update:function(t,i){if(t.isInterleavedBufferAttribute&&
(t=t.data),t.isGLBufferAttribute){let a=e.get(t);return void((!a||a.version<t.version)&&e.set(t,{buffer:t.buffer,type:t.type,bytesPerElement:t.elementSize,
version:t.version}))}let r=e.get(t);if(r===void 0)e.set(t,(function(a,s){let o=a.array,l=a.usage,c=o.byteLength,h=n.createBuffer(),u;if(n.bindBuffer(s,
h),n.bufferData(s,o,l),a.onUploadCallback(),o instanceof Float32Array)u=n.FLOAT;else if(o instanceof Uint16Array)u=a.isFloat16BufferAttribute?n.HALF_FLOAT:
n.UNSIGNED_SHORT;else if(o instanceof Int16Array)u=n.SHORT;else if(o instanceof Uint32Array)u=n.UNSIGNED_INT;else if(o instanceof Int32Array)u=n.INT;else if(o instanceof
Int8Array)u=n.BYTE;else if(o instanceof Uint8Array)u=n.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes:\
 Unsupported buffer data format: "+o);u=n.UNSIGNED_BYTE}return{buffer:h,type:u,bytesPerElement:o.BYTES_PER_ELEMENT,version:a.version,size:c}})(t,i));else if(r.
version<t.version){if(r.size!==t.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not mat\
ch the original size. Resizing buffer attributes is not supported.");(function(a,s,o){let l=s.array,c=s.updateRanges;if(n.bindBuffer(o,a),c.length===0)
n.bufferSubData(o,0,l);else{c.sort(((u,d)=>u.start-d.start));let h=0;for(let u=1;u<c.length;u++){let d=c[h],p=c[u];p.start<=d.start+d.count+1?d.count=
Math.max(d.count,p.start+p.count-d.start):(++h,c[h]=p)}c.length=h+1;for(let u=0,d=c.length;u<d;u++){let p=c[u];n.bufferSubData(o,p.start*l.BYTES_PER_ELEMENT,
l,p.start,p.count)}s.clearUpdateRanges()}s.onUploadCallback()})(r.buffer,t,i),r.version=t.version}}}}var rt=class n extends Oe{constructor(e=1,t=1,i=1,r=1){
super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let a=e/2,s=t/2,o=Math.floor(i),l=Math.floor(r),
c=o+1,h=l+1,u=e/o,d=t/l,p=[],m=[],g=[],f=[];for(let v=0;v<h;v++){let x=v*d-s;for(let y=0;y<c;y++){let _=y*u-a;m.push(_,-x,0),g.push(0,0,1),f.push(y/o),
f.push(1-v/l)}}for(let v=0;v<l;v++)for(let x=0;x<o;x++){let y=x+c*v,_=x+c*(v+1),b=x+1+c*(v+1),M=x+1+c*v;p.push(y,_,M),p.push(_,b,M)}this.setIndex(p),this.
setAttribute("position",new we(m,3)),this.setAttribute("normal",new we(g,3)),this.setAttribute("uv",new we(f,2))}copy(e){return super.copy(e),this.parameters=
Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},et={alphahash_fragment:`#ifde\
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
}`},Me={common:{diffuse:{value:new be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{
value:new Xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xe}},envmap:{envMap:{value:null},envMapRotation:{
value:new Xe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},
aoMapTransform:{value:new Xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xe}},bumpmap:{bumpMap:{value:null},
bumpMapTransform:{value:new Xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xe},normalScale:{value:new ae(1,1)}},
displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{
emissiveMap:{value:null},emissiveMapTransform:{value:new Xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xe}},roughnessmap:{
roughnessMap:{value:null},roughnessMapTransform:{value:new Xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},
fogFar:{value:2e3},fogColor:{value:new be(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{
direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},
directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},
penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},
spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},
pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},
pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{
value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new be(16777215)},opacity:{
value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0},uvTransform:{value:new Xe}},
sprite:{diffuse:{value:new be(16777215)},opacity:{value:1},center:{value:new ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xe},
alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}}},xi={basic:{uniforms:gn([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,
Me.fog]),vertexShader:et.meshbasic_vert,fragmentShader:et.meshbasic_frag},lambert:{uniforms:gn([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,
Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new be(0)}}]),vertexShader:et.meshlambert_vert,fragmentShader:et.
meshlambert_frag},phong:{uniforms:gn([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,
Me.fog,Me.lights,{emissive:{value:new be(0)},specular:{value:new be(1118481)},shininess:{value:30}}]),vertexShader:et.meshphong_vert,fragmentShader:et.
meshphong_frag},standard:{uniforms:gn([Me.common,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.roughnessmap,
Me.metalnessmap,Me.fog,Me.lights,{emissive:{value:new be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:et.meshphysical_vert,
fragmentShader:et.meshphysical_frag},toon:{uniforms:gn([Me.common,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.gradientmap,
Me.fog,Me.lights,{emissive:{value:new be(0)}}]),vertexShader:et.meshtoon_vert,fragmentShader:et.meshtoon_frag},matcap:{uniforms:gn([Me.common,Me.bumpmap,
Me.normalmap,Me.displacementmap,Me.fog,{matcap:{value:null}}]),vertexShader:et.meshmatcap_vert,fragmentShader:et.meshmatcap_frag},points:{uniforms:gn(
[Me.points,Me.fog]),vertexShader:et.points_vert,fragmentShader:et.points_frag},dashed:{uniforms:gn([Me.common,Me.fog,{scale:{value:1},dashSize:{value:1},
totalSize:{value:2}}]),vertexShader:et.linedashed_vert,fragmentShader:et.linedashed_frag},depth:{uniforms:gn([Me.common,Me.displacementmap]),vertexShader:et.
depth_vert,fragmentShader:et.depth_frag},normal:{uniforms:gn([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,{opacity:{value:1}}]),vertexShader:et.
meshnormal_vert,fragmentShader:et.meshnormal_frag},sprite:{uniforms:gn([Me.sprite,Me.fog]),vertexShader:et.sprite_vert,fragmentShader:et.sprite_frag},
background:{uniforms:{uvTransform:{value:new Xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:et.background_vert,fragmentShader:et.background_frag},
backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xe}},
vertexShader:et.backgroundCube_vert,fragmentShader:et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:et.
cube_vert,fragmentShader:et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:et.equirect_vert,fragmentShader:et.equirect_frag},distanceRGBA:{
uniforms:gn([Me.common,Me.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:et.distanceRGBA_vert,
fragmentShader:et.distanceRGBA_frag},shadow:{uniforms:gn([Me.lights,Me.fog,{color:{value:new be(0)},opacity:{value:1}}]),vertexShader:et.shadow_vert,fragmentShader:et.
shadow_frag}};xi.physical={uniforms:gn([xi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xe},clearcoatNormalMap:{
value:null},clearcoatNormalMapTransform:{value:new Xe},clearcoatNormalScale:{value:new ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},
clearcoatRoughnessMapTransform:{value:new Xe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xe},
iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{
value:new Xe},sheen:{value:0},sheenColor:{value:new be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xe},sheenRoughness:{value:1},sheenRoughnessMap:{
value:null},sheenRoughnessMapTransform:{value:new Xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xe},transmissionSamplerSize:{
value:new ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xe},attenuationDistance:{
value:0},attenuationColor:{value:new be(0)},specularColor:{value:new be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xe},
specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xe},anisotropyVector:{value:new ae},anisotropyMap:{
value:null},anisotropyMapTransform:{value:new Xe}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag};var Yo={r:0,b:0,g:0},Fr=new Et,
S1=new Pe;function T1(n,e,t,i,r,a,s){let o=new be(0),l,c,h=a===!0?0:1,u=null,d=0,p=null;function m(f){let v=f.isScene===!0?f.background:null;return v&&
v.isTexture&&(v=(f.backgroundBlurriness>0?t:e).get(v)),v}function g(f,v){f.getRGB(Yo,tm(n)),i.buffers.color.setClear(Yo.r,Yo.g,Yo.b,v,s)}return{getClearColor:function(){
return o},setClearColor:function(f,v=1){o.set(f),h=v,g(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(f){h=f,g(o,h)},render:function(f){
let v=!1,x=m(f);x===null?g(o,h):x&&x.isColor&&(g(x,1),v=!0);let y=n.xr.getEnvironmentBlendMode();y==="additive"?i.buffers.color.setClear(0,0,0,1,s):y===
"alpha-blend"&&i.buffers.color.setClear(0,0,0,0,s),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(
!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))},addToRenderList:function(f,v){let x=m(v);x&&(x.isCubeTexture||x.mapping===Fl)?(c===
void 0&&(c=new ve(new pt(1,1,1),new xn({name:"BackgroundCubeMaterial",uniforms:Wa(xi.backgroundCube.uniforms),vertexShader:xi.backgroundCube.vertexShader,
fragmentShader:xi.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute(
"uv"),c.onBeforeRender=function(y,_,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.
uniforms.envMap.value}}),r.update(c)),Fr.copy(v.backgroundRotation),Fr.x*=-1,Fr.y*=-1,Fr.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Fr.y*=-1,
Fr.z*=-1),c.material.uniforms.envMap.value=x,c.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,c.material.uniforms.
backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.
value.setFromMatrix4(S1.makeRotationFromEuler(Fr)),c.material.toneMapped=ot.getTransfer(x.colorSpace)!==ft,u===x&&d===x.version&&p===n.toneMapping||(c.
material.needsUpdate=!0,u=x,d=x.version,p=n.toneMapping),c.layers.enableAll(),f.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&
(l=new ve(new rt(2,2),new xn({name:"BackgroundMaterial",uniforms:Wa(xi.background.uniforms),vertexShader:xi.background.vertexShader,fragmentShader:xi.
background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){
return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.
toneMapped=ot.getTransfer(x.colorSpace)!==ft,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),u===x&&d===
x.version&&p===n.toneMapping||(l.material.needsUpdate=!0,u=x,d=x.version,p=n.toneMapping),l.layers.enableAll(),f.unshift(l,l.geometry,l.material,0,0,null))}}}
function w1(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=c(null),a=r,s=!1;function o(v){return n.bindVertexArray(v)}function l(v){return n.deleteVertexArray(
v)}function c(v){let x=[],y=[],_=[];for(let b=0;b<t;b++)x[b]=0,y[b]=0,_[b]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:x,enabledAttributes:y,
attributeDivisors:_,object:v,attributes:{},index:null}}function h(){let v=a.newAttributes;for(let x=0,y=v.length;x<y;x++)v[x]=0}function u(v){d(v,0)}function d(v,x){
let y=a.newAttributes,_=a.enabledAttributes,b=a.attributeDivisors;y[v]=1,_[v]===0&&(n.enableVertexAttribArray(v),_[v]=1),b[v]!==x&&(n.vertexAttribDivisor(
v,x),b[v]=x)}function p(){let v=a.newAttributes,x=a.enabledAttributes;for(let y=0,_=x.length;y<_;y++)x[y]!==v[y]&&(n.disableVertexAttribArray(y),x[y]=
0)}function m(v,x,y,_,b,M,S){S===!0?n.vertexAttribIPointer(v,x,y,b,M):n.vertexAttribPointer(v,x,y,_,b,M)}function g(){f(),s=!0,a!==r&&(a=r,o(a.object))}
function f(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:function(v,x,y,_,b){let M=!1,S=(function(T,R,N){let D=N.wireframe===!0,I=i[T.id];
I===void 0&&(I={},i[T.id]=I);let F=I[R.id];F===void 0&&(F={},I[R.id]=F);let G=F[D];return G===void 0&&(G=c(n.createVertexArray()),F[D]=G),G})(_,y,x);a!==
S&&(a=S,o(a.object)),M=(function(T,R,N,D){let I=a.attributes,F=R.attributes,G=0,W=N.getAttributes();for(let k in W)if(W[k].location>=0){let J=I[k],X=F[k];
if(X===void 0&&(k==="instanceMatrix"&&T.instanceMatrix&&(X=T.instanceMatrix),k==="instanceColor"&&T.instanceColor&&(X=T.instanceColor)),J===void 0||J.
attribute!==X||X&&J.data!==X.data)return!0;G++}return a.attributesNum!==G||a.index!==D})(v,_,y,b),M&&(function(T,R,N,D){let I={},F=R.attributes,G=0,W=N.
getAttributes();for(let k in W)if(W[k].location>=0){let J=F[k];J===void 0&&(k==="instanceMatrix"&&T.instanceMatrix&&(J=T.instanceMatrix),k==="instance\
Color"&&T.instanceColor&&(J=T.instanceColor));let X={};X.attribute=J,J&&J.data&&(X.data=J.data),I[k]=X,G++}a.attributes=I,a.attributesNum=G,a.index=D})(
v,_,y,b),b!==null&&e.update(b,n.ELEMENT_ARRAY_BUFFER),(M||s)&&(s=!1,(function(T,R,N,D){h();let I=D.attributes,F=N.getAttributes(),G=R.defaultAttributeValues;
for(let W in F){let k=F[W];if(k.location>=0){let J=I[W];if(J===void 0&&(W==="instanceMatrix"&&T.instanceMatrix&&(J=T.instanceMatrix),W==="instanceColo\
r"&&T.instanceColor&&(J=T.instanceColor)),J!==void 0){let X=J.normalized,he=J.itemSize,ne=e.get(J);if(ne===void 0)continue;let q=ne.buffer,V=ne.type,Q=ne.
bytesPerElement,ue=V===n.INT||V===n.UNSIGNED_INT||J.gpuType===rd;if(J.isInterleavedBufferAttribute){let ce=J.data,C=ce.stride,E=J.offset;if(ce.isInstancedInterleavedBuffer){
for(let w=0;w<k.locationSize;w++)d(k.location+w,ce.meshPerAttribute);T.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ce.meshPerAttribute*
ce.count)}else for(let w=0;w<k.locationSize;w++)u(k.location+w);n.bindBuffer(n.ARRAY_BUFFER,q);for(let w=0;w<k.locationSize;w++)m(k.location+w,he/k.locationSize,
V,X,C*Q,(E+he/k.locationSize*w)*Q,ue)}else{if(J.isInstancedBufferAttribute){for(let ce=0;ce<k.locationSize;ce++)d(k.location+ce,J.meshPerAttribute);T.
isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let ce=0;ce<k.locationSize;ce++)u(k.location+
ce);n.bindBuffer(n.ARRAY_BUFFER,q);for(let ce=0;ce<k.locationSize;ce++)m(k.location+ce,he/k.locationSize,V,X,he*Q,he/k.locationSize*ce*Q,ue)}}else if(G!==
void 0){let X=G[W];if(X!==void 0)switch(X.length){case 2:n.vertexAttrib2fv(k.location,X);break;case 3:n.vertexAttrib3fv(k.location,X);break;case 4:n.vertexAttrib4fv(
k.location,X);break;default:n.vertexAttrib1fv(k.location,X)}}}}p()})(v,x,y,_),b!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(b).buffer))},reset:g,
resetDefaultState:f,dispose:function(){g();for(let v in i){let x=i[v];for(let y in x){let _=x[y];for(let b in _)l(_[b].object),delete _[b];delete x[y]}
delete i[v]}},releaseStatesOfGeometry:function(v){if(i[v.id]===void 0)return;let x=i[v.id];for(let y in x){let _=x[y];for(let b in _)l(_[b].object),delete _[b];
delete x[y]}delete i[v.id]},releaseStatesOfProgram:function(v){for(let x in i){let y=i[x];if(y[v.id]===void 0)continue;let _=y[v.id];for(let b in _)l(
_[b].object),delete _[b];delete y[v.id]}},initAttributes:h,enableAttribute:u,disableUnusedAttributes:p}}function E1(n,e,t){let i;function r(a,s,o){o!==
0&&(n.drawArraysInstanced(i,a,s,o),t.update(s,i,o))}this.setMode=function(a){i=a},this.render=function(a,s){n.drawArrays(i,a,s),t.update(s,i,1)},this.
renderInstances=r,this.renderMultiDraw=function(a,s,o){if(o===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,a,0,s,0,o);let l=0;for(let c=0;c<
o;c++)l+=s[c];t.update(l,i,1)},this.renderMultiDrawInstances=function(a,s,o,l){if(o===0)return;let c=e.get("WEBGL_multi_draw");if(c===null)for(let h=0;h<
a.length;h++)r(a[h],s[h],l[h]);else{c.multiDrawArraysInstancedWEBGL(i,a,0,s,0,l,0,o);let h=0;for(let u=0;u<o;u++)h+=s[u]*l[u];t.update(h,i,1)}}}function A1(n,e,t,i){
let r;function a(d){if(d==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,
n.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(
n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let s=t.precision!==void 0?t.precision:"highp",o=a(s);o!==s&&(console.warn("THREE.WebGL\
Renderer:",s,"not supported, using",o,"instead."),s=o);let l=t.logarithmicDepthBuffer===!0,c=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),h=n.
getParameter(n.MAX_TEXTURE_IMAGE_UNITS),u=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS);return{isWebGL2:!0,getMaxAnisotropy:function(){if(r!==void 0)
return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let d=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else
r=0;return r},getMaxPrecision:a,textureFormatReadable:function(d){return d===Mi||i.convert(d)===n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(d){
let p=d===fr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(d!==Si&&i.convert(d)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&
d!==_i&&!p)},precision:s,logarithmicDepthBuffer:l,reverseDepthBuffer:c,maxTextures:h,maxVertexTextures:u,maxTextureSize:n.getParameter(n.MAX_TEXTURE_SIZE),
maxCubemapSize:n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:n.getParameter(n.MAX_VERTEX_ATTRIBS),maxVertexUniforms:n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),
maxVaryings:n.getParameter(n.MAX_VARYING_VECTORS),maxFragmentUniforms:n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),vertexTextures:u>0,maxSamples:n.getParameter(
n.MAX_SAMPLES)}}function C1(n){let e=this,t=null,i=0,r=!1,a=!1,s=new Ni,o=new Xe,l={value:null,needsUpdate:!1};function c(h,u,d,p){let m=h!==null?h.length:
0,g=null;if(m!==0){if(g=l.value,p!==!0||g===null){let f=d+4*m,v=u.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<f)&&(g=new Float32Array(
f));for(let x=0,y=d;x!==m;++x,y+=4)s.copy(h[x]).applyMatrix4(v,o),s.normal.toArray(g,y),g[y+3]=s.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=
m,e.numIntersection=0,g}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let d=h.length!==0||u||i!==0||r;return r=u,i=h.
length,d},this.beginShadows=function(){a=!0,c(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(h,u){t=c(h,u,0)},this.setState=function(h,u,d){
let p=h.clippingPlanes,m=h.clipIntersection,g=h.clipShadows,f=n.get(h);if(!r||p===null||p.length===0||a&&!g)a?c(null):(function(){l.value!==t&&(l.value=
t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0})();else{let v=a?0:i,x=4*v,y=f.clippingState||null;l.value=y,y=c(p,u,x,d);for(let _=0;_!==x;++_)
y[_]=t[_];f.clippingState=y,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=v}}}function R1(n){let e=new WeakMap;function t(r,a){return a===Oh?
r.mapping=Fa:a===Bh&&(r.mapping=Ga),r}function i(r){let a=r.target;a.removeEventListener("dispose",i);let s=e.get(a);s!==void 0&&(e.delete(a),s.dispose())}
return{get:function(r){if(r&&r.isTexture){let a=r.mapping;if(a===Oh||a===Bh){if(e.has(r))return t(e.get(r).texture,r.mapping);{let s=r.image;if(s&&s.height>
0){let o=new yu(s.height);return o.fromEquirectangularTexture(n,r),e.set(r,o),r.addEventListener("dispose",i),t(o.texture,r.mapping)}return null}}}return r},
dispose:function(){e=new WeakMap}}}var qa=class extends Vs{constructor(e=-1,t=1,i=1,r=-1,a=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="O\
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
this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},tf=[.125,.215,.35,.446,.526,.582],Cs=20,bh=new qa,nf=new be,Sh=null,Th=0,wh=0,
Eh=!1,kr=(1+Math.sqrt(5))/2,Ca=1/kr,rf=[new P(-kr,Ca,0),new P(kr,Ca,0),new P(-Ca,0,kr),new P(Ca,0,kr),new P(0,kr,-Ca),new P(0,kr,Ca),new P(-1,1,-1),new P(
1,1,-1),new P(-1,1,1),new P(1,1,1)],Ya=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=
[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100){
Sh=this._renderer.getRenderTarget(),Th=this._renderer.getActiveCubeFace(),wh=this._renderer.getActiveMipmapLevel(),Eh=this._renderer.xr.enabled,this._renderer.
xr.enabled=!1,this._setSize(256);let a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(e,i,r,a),t>0&&this._blur(a,0,0,t),this._applyPMREM(
a),this._cleanup(a),a}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){
this._cubemapMaterial===null&&(this._cubemapMaterial=of(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===
null&&(this._equirectMaterial=sf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.
dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,
this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();
for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Sh,Th,wh),this._renderer.xr.enabled=Eh,
e.scissorTest=!1,Zo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Fa||e.mapping===Ga?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].
image.width):this._setSize(e.image.width/4),Sh=this._renderer.getRenderTarget(),Th=this._renderer.getActiveCubeFace(),wh=this._renderer.getActiveMipmapLevel(),
Eh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this.
_cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:ni,minFilter:ni,generateMipmaps:!1,type:fr,format:Mi,
colorSpace:mr,depthBuffer:!1},r=af(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==
t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=af(e,t,i);let{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this.
_lodPlanes,sigmas:this._sigmas}=(function(s){let o=[],l=[],c=[],h=s,u=s-4+1+tf.length;for(let d=0;d<u;d++){let p=Math.pow(2,h);l.push(p);let m=1/p;d>s-
4?m=tf[d-s+4-1]:d===0&&(m=0),c.push(m);let g=1/(p-2),f=-g,v=1+g,x=[f,f,v,f,v,v,f,f,v,v,f,v],y=6,_=6,b=3,M=2,S=1,T=new Float32Array(b*_*y),R=new Float32Array(
M*_*y),N=new Float32Array(S*_*y);for(let I=0;I<y;I++){let F=I%3*2/3-1,G=I>2?0:-1,W=[F,G,0,F+2/3,G,0,F+2/3,G+1,0,F,G,0,F+2/3,G+1,0,F,G+1,0];T.set(W,b*_*
I),R.set(x,M*_*I);let k=[I,I,I,I,I,I];N.set(k,S*_*I)}let D=new Oe;D.setAttribute("position",new lt(T,b)),D.setAttribute("uv",new lt(R,M)),D.setAttribute(
"faceIndex",new lt(N,S)),o.push(D),h>4&&h--}return{lodPlanes:o,sizeLods:l,sigmas:c}})(a)),this._blurMaterial=(function(s,o,l){let c=new Float32Array(Cs),
h=new P(0,1,0);return new xn({name:"SphericalGaussianBlur",defines:{n:Cs,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/l,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{
envMap:{value:null},samples:{value:1},weights:{value:c},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:ud(),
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
		`,blending:0,depthTest:!1,depthWrite:!1})})(a,e,t)}return r}_compileMaterial(e){let t=new ve(this._lodPlanes[0],e);this._renderer.compile(t,bh)}_sceneToCubeUV(e,t,i,r){
let a=new vn(90,1,t,i),s=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],l=this._renderer,c=l.autoClear,h=l.toneMapping;l.getClearColor(nf),l.toneMapping=0,l.autoClear=
!1;let u=new je({name:"PMREM.Background",side:1,depthWrite:!1,depthTest:!1}),d=new ve(new pt,u),p=!1,m=e.background;m?m.isColor&&(u.color.copy(m),e.background=
null,p=!0):(u.color.copy(nf),p=!0);for(let g=0;g<6;g++){let f=g%3;f===0?(a.up.set(0,s[g],0),a.lookAt(o[g],0,0)):f===1?(a.up.set(0,0,s[g]),a.lookAt(0,o[g],
0)):(a.up.set(0,s[g],0),a.lookAt(0,0,o[g]));let v=this._cubeSize;Zo(r,f*v,g>2?v:0,v,v),l.setRenderTarget(r),p&&l.render(d,a),l.render(e,a)}d.geometry.
dispose(),d.material.dispose(),l.toneMapping=h,l.autoClear=c,e.background=m}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===Fa||e.mapping===Ga;
r?(this._cubemapMaterial===null&&(this._cubemapMaterial=of()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this.
_equirectMaterial===null&&(this._equirectMaterial=sf());let a=r?this._cubemapMaterial:this._equirectMaterial,s=new ve(this._lodPlanes[0],a);a.uniforms.
envMap.value=e;let o=this._cubeSize;Zo(t,0,0,3*o,2*o),i.setRenderTarget(t),i.render(s,bh)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=
!1;let r=this._lodPlanes.length;for(let a=1;a<r;a++){let s=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),o=rf[(r-a-1)%
rf.length];this._blur(e,a-1,a,s,o)}t.autoClear=i}_blur(e,t,i,r,a){let s=this._pingPongRenderTarget;this._halfBlur(e,s,t,i,r,"latitudinal",a),this._halfBlur(
s,e,i,i,r,"longitudinal",a)}_halfBlur(e,t,i,r,a,s,o){let l=this._renderer,c=this._blurMaterial;s!=="latitudinal"&&s!=="longitudinal"&&console.error("b\
lur direction must be either latitudinal or longitudinal!");let h=new ve(this._lodPlanes[r],c),u=c.uniforms,d=this._sizeLods[i]-1,p=isFinite(a)?Math.PI/
(2*d):2*Math.PI/39,m=a/p,g=isFinite(a)?1+Math.floor(3*m):Cs;g>Cs&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${g} s\
amples when the maximum is set to 20`);let f=[],v=0;for(let _=0;_<Cs;++_){let b=_/m,M=Math.exp(-b*b/2);f.push(M),_===0?v+=M:_<g&&(v+=2*M)}for(let _=0;_<
f.length;_++)f[_]=f[_]/v;u.envMap.value=e.texture,u.samples.value=g,u.weights.value=f,u.latitudinal.value=s==="latitudinal",o&&(u.poleAxis.value=o);let{
_lodMax:x}=this;u.dTheta.value=p,u.mipInt.value=x-i;let y=this._sizeLods[r];Zo(t,3*y*(r>x-4?r-x+4:0),4*(this._cubeSize-y),3*y,2*y),l.setRenderTarget(t),
l.render(h,bh)}};function af(n,e,t){let i=new Nn(n,e,t);return i.texture.mapping=Fl,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Zo(n,e,t,i,r){
n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function sf(){return new xn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ud(),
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
		`,blending:0,depthTest:!1,depthWrite:!1})}function of(){return new xn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ud(),
fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function ud(){return`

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
	`}function P1(n){let e=new WeakMap,t=null;function i(r){let a=r.target;a.removeEventListener("dispose",i);let s=e.get(a);s!==void 0&&(e.delete(a),s.dispose())}
return{get:function(r){if(r&&r.isTexture){let a=r.mapping,s=a===Oh||a===Bh,o=a===Fa||a===Ga;if(s||o){let l=e.get(r),c=l!==void 0?l.texture.pmremVersion:
0;if(r.isRenderTargetTexture&&r.pmremVersion!==c)return t===null&&(t=new Ya(n)),l=s?t.fromEquirectangular(r,l):t.fromCubemap(r,l),l.texture.pmremVersion=
r.pmremVersion,e.set(r,l),l.texture;if(l!==void 0)return l.texture;{let h=r.image;return s&&h&&h.height>0||o&&h&&(function(u){let d=0,p=6;for(let m=0;m<
p;m++)u[m]!==void 0&&d++;return d===p})(h)?(t===null&&(t=new Ya(n)),l=s?t.fromEquirectangular(r):t.fromCubemap(r),l.texture.pmremVersion=r.pmremVersion,
e.set(r,l),r.addEventListener("dispose",i),l.texture):null}}}return r},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function I1(n){
let e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension(
"MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filt\
er_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compr\
essed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEB\
GL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEB\
GL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_colo\
r_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),
t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&Ds("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function z1(n,e,t,i){
let r={},a=new WeakMap;function s(l){let c=l.target;c.index!==null&&e.remove(c.index);for(let u in c.attributes)e.remove(c.attributes[u]);for(let u in c.
morphAttributes){let d=c.morphAttributes[u];for(let p=0,m=d.length;p<m;p++)e.remove(d[p])}c.removeEventListener("dispose",s),delete r[c.id];let h=a.get(
c);h&&(e.remove(h),a.delete(c)),i.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,t.memory.geometries--}function o(l){
let c=[],h=l.index,u=l.attributes.position,d=0;if(h!==null){let g=h.array;d=h.version;for(let f=0,v=g.length;f<v;f+=3){let x=g[f+0],y=g[f+1],_=g[f+2];
c.push(x,y,y,_,_,x)}}else{if(u===void 0)return;{let g=u.array;d=u.version;for(let f=0,v=g.length/3-1;f<v;f+=3){let x=f+0,y=f+1,_=f+2;c.push(x,y,y,_,_,
x)}}}let p=new(Qf(c)?Ml:_l)(c,1);p.version=d;let m=a.get(l);m&&e.remove(m),a.set(l,p)}return{get:function(l,c){return r[c.id]===!0||(c.addEventListener(
"dispose",s),r[c.id]=!0,t.memory.geometries++),c},update:function(l){let c=l.attributes;for(let u in c)e.update(c[u],n.ARRAY_BUFFER);let h=l.morphAttributes;
for(let u in h){let d=h[u];for(let p=0,m=d.length;p<m;p++)e.update(d[p],n.ARRAY_BUFFER)}},getWireframeAttribute:function(l){let c=a.get(l);if(c){let h=l.
index;h!==null&&c.version<h.version&&o(l)}else o(l);return a.get(l)}}}function L1(n,e,t){let i,r,a;function s(o,l,c){c!==0&&(n.drawElementsInstanced(i,
l,r,o*a,c),t.update(l,i,c))}this.setMode=function(o){i=o},this.setIndex=function(o){r=o.type,a=o.bytesPerElement},this.render=function(o,l){n.drawElements(
i,l,r,o*a),t.update(l,i,1)},this.renderInstances=s,this.renderMultiDraw=function(o,l,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(
i,l,0,r,o,0,c);let h=0;for(let u=0;u<c;u++)h+=l[u];t.update(h,i,1)},this.renderMultiDrawInstances=function(o,l,c,h){if(c===0)return;let u=e.get("WEBGL\
_multi_draw");if(u===null)for(let d=0;d<o.length;d++)s(o[d]/a,l[d],h[d]);else{u.multiDrawElementsInstancedWEBGL(i,l,0,r,o,0,h,0,c);let d=0;for(let p=0;p<
c;p++)d+=l[p]*h[p];t.update(d,i,1)}}}function U1(n){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,
programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,i,r){switch(e.calls++,i){case n.TRIANGLES:
e.triangles+=r*(t/3);break;case n.LINES:e.lines+=r*(t/2);break;case n.LINE_STRIP:e.lines+=r*(t-1);break;case n.LINE_LOOP:e.lines+=r*t;break;case n.POINTS:
e.points+=r*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",i)}}}}function D1(n,e,t){let i=new WeakMap,r=new gt;return{update:function(a,s,o){
let l=a.morphTargetInfluences,c=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,h=c!==void 0?c.length:0,u=i.get(s);if(u===
void 0||u.count!==h){let T=function(){M.dispose(),i.delete(s),s.removeEventListener("dispose",T)};u!==void 0&&u.texture.dispose();let d=s.morphAttributes.
position!==void 0,p=s.morphAttributes.normal!==void 0,m=s.morphAttributes.color!==void 0,g=s.morphAttributes.position||[],f=s.morphAttributes.normal||
[],v=s.morphAttributes.color||[],x=0;d===!0&&(x=1),p===!0&&(x=2),m===!0&&(x=3);let y=s.attributes.position.count*x,_=1;y>e.maxTextureSize&&(_=Math.ceil(
y/e.maxTextureSize),y=e.maxTextureSize);let b=new Float32Array(y*_*4*h),M=new xl(b,y,_,h);M.type=_i,M.needsUpdate=!0;let S=4*x;for(let R=0;R<h;R++){let N=g[R],
D=f[R],I=v[R],F=y*_*4*R;for(let G=0;G<N.count;G++){let W=G*S;d===!0&&(r.fromBufferAttribute(N,G),b[F+W+0]=r.x,b[F+W+1]=r.y,b[F+W+2]=r.z,b[F+W+3]=0),p===
!0&&(r.fromBufferAttribute(D,G),b[F+W+4]=r.x,b[F+W+5]=r.y,b[F+W+6]=r.z,b[F+W+7]=0),m===!0&&(r.fromBufferAttribute(I,G),b[F+W+8]=r.x,b[F+W+9]=r.y,b[F+W+
10]=r.z,b[F+W+11]=I.itemSize===4?r.w:1)}}u={count:h,texture:M,size:new ae(y,_)},i.set(s,u),s.addEventListener("dispose",T)}if(a.isInstancedMesh===!0&&
a.morphTexture!==null)o.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let d=0;for(let m=0;m<l.length;m++)d+=l[m];let p=s.morphTargetsRelative?
1:1-d;o.getUniforms().setValue(n,"morphTargetBaseInfluence",p),o.getUniforms().setValue(n,"morphTargetInfluences",l)}o.getUniforms().setValue(n,"morph\
TargetsTexture",u.texture,t),o.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}}}function N1(n,e,t,i){let r=new WeakMap;function a(s){let o=s.
target;o.removeEventListener("dispose",a),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:function(s){let o=i.
render.frame,l=s.geometry,c=e.get(s,l);if(r.get(c)!==o&&(e.update(c),r.set(c,o)),s.isInstancedMesh&&(s.hasEventListener("dispose",a)===!1&&s.addEventListener(
"dispose",a),r.get(s)!==o&&(t.update(s.instanceMatrix,n.ARRAY_BUFFER),s.instanceColor!==null&&t.update(s.instanceColor,n.ARRAY_BUFFER),r.set(s,o))),s.
isSkinnedMesh){let h=s.skeleton;r.get(h)!==o&&(h.update(),r.set(h,o))}return c},dispose:function(){r=new WeakMap}}}var Sl=class extends Tn{constructor(e,t,i,r,a,s,o,l,c,h=1026){
if(h!==ks&&h!==Va)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===ks&&(i=Wr),i===void 0&&
h===Va&&(i=ka),super(null,r,a,s,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Dn,this.minFilter=l!==void 0?
l:Dn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){
let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},im=new Tn,lf=new Sl(1,1),rm=new xl,am=new vu,sm=new bl,
cf=[],hf=[],uf=new Float32Array(16),df=new Float32Array(9),pf=new Float32Array(4);function Ja(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,a=cf[r];
if(a===void 0&&(a=new Float32Array(r),cf[r]=a),e!==0){i.toArray(a,0);for(let s=1,o=0;s!==e;++s)o+=t,n[s].toArray(a,o)}return a}function jt(n,e){if(n.length!==
e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function qt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function kl(n,e){
let t=hf[e];t===void 0&&(t=new Int32Array(e),hf[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function O1(n,e){let t=this.cache;t[0]!==
e&&(n.uniform1f(this.addr,e),t[0]=e)}function B1(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2f(this.addr,e.x,e.y),t[0]=e.
x,t[1]=e.y);else{if(jt(t,e))return;n.uniform2fv(this.addr,e),qt(t,e)}}function F1(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===
e.z||(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(n.uniform3f(this.addr,e.
r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(jt(t,e))return;n.uniform3fv(this.addr,e),qt(t,e)}}function G1(n,e){let t=this.cache;if(e.x!==void 0)t[0]===
e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;n.uniform4fv(
this.addr,e),qt(t,e)}}function k1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(jt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),qt(t,e)}else{
if(jt(t,i))return;pf.set(i),n.uniformMatrix2fv(this.addr,!1,pf),qt(t,i)}}function V1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(jt(t,e))return;
n.uniformMatrix3fv(this.addr,!1,e),qt(t,e)}else{if(jt(t,i))return;df.set(i),n.uniformMatrix3fv(this.addr,!1,df),qt(t,i)}}function H1(n,e){let t=this.cache,
i=e.elements;if(i===void 0){if(jt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),qt(t,e)}else{if(jt(t,i))return;uf.set(i),n.uniformMatrix4fv(this.addr,
!1,uf),qt(t,i)}}function X1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function W1(n,e){let t=this.cache;if(e.x!==void 0)t[0]===
e.x&&t[1]===e.y||(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;n.uniform2iv(this.addr,e),qt(t,e)}}function j1(n,e){let t=this.
cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;n.uniform3iv(
this.addr,e),qt(t,e)}}function q1(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4i(this.addr,e.x,e.y,
e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;n.uniform4iv(this.addr,e),qt(t,e)}}function Y1(n,e){let t=this.cache;t[0]!==e&&(n.
uniform1ui(this.addr,e),t[0]=e)}function Z1(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=
e.y);else{if(jt(t,e))return;n.uniform2uiv(this.addr,e),qt(t,e)}}function J1(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||
(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;n.uniform3uiv(this.addr,e),qt(t,e)}}function K1(n,e){let t=this.
cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{
if(jt(t,e))return;n.uniform4uiv(this.addr,e),qt(t,e)}}function $1(n,e,t){let i=this.cache,r=t.allocateTextureUnit(),a;i[0]!==r&&(n.uniform1i(this.addr,
r),i[0]=r),this.type===n.SAMPLER_2D_SHADOW?(lf.compareFunction=515,a=lf):a=im,t.setTexture2D(e||a,r)}function Q1(n,e,t){let i=this.cache,r=t.allocateTextureUnit();
i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||am,r)}function ev(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(
this.addr,r),i[0]=r),t.setTextureCube(e||sm,r)}function tv(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=
r),t.setTexture2DArray(e||rm,r)}function nv(n,e){n.uniform1fv(this.addr,e)}function iv(n,e){let t=Ja(e,this.size,2);n.uniform2fv(this.addr,t)}function rv(n,e){
let t=Ja(e,this.size,3);n.uniform3fv(this.addr,t)}function av(n,e){let t=Ja(e,this.size,4);n.uniform4fv(this.addr,t)}function sv(n,e){let t=Ja(e,this.
size,4);n.uniformMatrix2fv(this.addr,!1,t)}function ov(n,e){let t=Ja(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function lv(n,e){let t=Ja(e,this.
size,16);n.uniformMatrix4fv(this.addr,!1,t)}function cv(n,e){n.uniform1iv(this.addr,e)}function hv(n,e){n.uniform2iv(this.addr,e)}function uv(n,e){n.uniform3iv(
this.addr,e)}function dv(n,e){n.uniform4iv(this.addr,e)}function pv(n,e){n.uniform1uiv(this.addr,e)}function fv(n,e){n.uniform2uiv(this.addr,e)}function mv(n,e){
n.uniform3uiv(this.addr,e)}function gv(n,e){n.uniform4uiv(this.addr,e)}function vv(n,e,t){let i=this.cache,r=e.length,a=kl(t,r);jt(i,a)||(n.uniform1iv(
this.addr,a),qt(i,a));for(let s=0;s!==r;++s)t.setTexture2D(e[s]||im,a[s])}function xv(n,e,t){let i=this.cache,r=e.length,a=kl(t,r);jt(i,a)||(n.uniform1iv(
this.addr,a),qt(i,a));for(let s=0;s!==r;++s)t.setTexture3D(e[s]||am,a[s])}function yv(n,e,t){let i=this.cache,r=e.length,a=kl(t,r);jt(i,a)||(n.uniform1iv(
this.addr,a),qt(i,a));for(let s=0;s!==r;++s)t.setTextureCube(e[s]||sm,a[s])}function _v(n,e,t){let i=this.cache,r=e.length,a=kl(t,r);jt(i,a)||(n.uniform1iv(
this.addr,a),qt(i,a));for(let s=0;s!==r;++s)t.setTexture2DArray(e[s]||rm,a[s])}var _u=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.
type=t.type,this.setValue=(function(r){switch(r){case 5126:return O1;case 35664:return B1;case 35665:return F1;case 35666:return G1;case 35674:return k1;case 35675:
return V1;case 35676:return H1;case 5124:case 35670:return X1;case 35667:case 35671:return W1;case 35668:case 35672:return j1;case 35669:case 35673:return q1;case 5125:
return Y1;case 36294:return Z1;case 36295:return J1;case 36296:return K1;case 35678:case 36198:case 36298:case 36306:case 35682:return $1;case 35679:case 36299:case 36307:
return Q1;case 35680:case 36300:case 36308:case 36293:return ev;case 36289:case 36303:case 36311:case 36292:return tv}})(t.type)}},Mu=class{constructor(e,t,i){
this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(r){switch(r){case 5126:return nv;case 35664:return iv;case 35665:
return rv;case 35666:return av;case 35674:return sv;case 35675:return ov;case 35676:return lv;case 5124:case 35670:return cv;case 35667:case 35671:return hv;case 35668:case 35672:
return uv;case 35669:case 35673:return dv;case 5125:return pv;case 36294:return fv;case 36295:return mv;case 36296:return gv;case 35678:case 36198:case 36298:case 36306:case 35682:
return vv;case 35679:case 36299:case 36307:return xv;case 35680:case 36300:case 36308:case 36293:return yv;case 36289:case 36303:case 36311:case 36292:
return _v}})(t.type)}},bu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let a=0,s=r.length;a!==s;++a){let o=r[a];
o.setValue(e,t[o.id],i)}}},Ah=/(\w+)(\])?(\[|\.)?/g;function ff(n,e){n.seq.push(e),n.map[e.id]=e}function Mv(n,e,t){let i=n.name,r=i.length;for(Ah.lastIndex=
0;;){let a=Ah.exec(i),s=Ah.lastIndex,o=a[1],l=a[2]==="]",c=a[3];if(l&&(o|=0),c===void 0||c==="["&&s+2===r){ff(t,c===void 0?new _u(o,n,e):new Mu(o,n,e));
break}{let h=t.map[o];h===void 0&&(h=new bu(o),ff(t,h)),t=h}}}var Ba=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);
for(let r=0;r<i;++r){let a=e.getActiveUniform(t,r);Mv(a,e.getUniformLocation(t,a.name),this)}}setValue(e,t,i,r){let a=this.map[t];a!==void 0&&a.setValue(
e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let a=0,s=t.length;a!==s;++a){let o=t[a],l=i[o.id];l.
needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,a=e.length;r!==a;++r){let s=e[r];s.id in t&&i.push(s)}return i}};
function mf(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var bv=0,gf=new Xe;function vf(n,e,t){let i=n.getShaderParameter(
e,n.COMPILE_STATUS),r=n.getShaderInfoLog(e).trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let s=parseInt(a[1]);return t.toUpperCase()+
`

`+r+`

`+(function(o,l){let c=o.split(`
`),h=[],u=Math.max(l-6,0),d=Math.min(l+6,c.length);for(let p=u;p<d;p++){let m=p+1;h.push(`${m===l?">":" "} ${m}: ${c[p]}`)}return h.join(`
`)})(n.getShaderSource(e),s)}return r}function Sv(n,e){let t=(function(i){ot._getMatrix(gf,ot.workingColorSpace,i);let r=`mat3( ${gf.elements.map((a=>a.
toFixed(4)))} )`;switch(ot.getTransfer(i)){case Gl:return[r,"LinearTransferOETF"];case ft:return[r,"sRGBTransferOETF"];default:return console.warn("TH\
REE.WebGLProgram: Unsupported color space: ",i),[r,"LinearTransferOETF"]}})(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}\
, value.a ) );`,"}"].join(`
`)}function Tv(n,e){let t;switch(e){case 1:t="Linear";break;case 2:t="Reinhard";break;case 3:t="Cineon";break;case 4:t="ACESFilmic";break;case 6:t="Ag\
X";break;case 7:t="Neutral";break;case 5:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec\
3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Jo=new P;function wv(){return ot.getLuminanceCoefficients(Jo),["float luminance( cons\
t in vec3 rgb ) {",`	const vec3 weights = vec3( ${Jo.x.toFixed(4)}, ${Jo.y.toFixed(4)}, ${Jo.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(
`
`)}function Rs(n){return n!==""}function xf(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,
e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(
/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,
e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).
replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function yf(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,
e.numClippingPlanes-e.numClipIntersection)}var Ev=/^[ \t]*#include +<([\w\d./]+)>/gm;function Su(n){return n.replace(Ev,Cv)}var Av=new Map;function Cv(n,e){
let t=et[e];if(t===void 0){let i=Av.get(e);if(i===void 0)throw new Error("Can not resolve #include <"+e+">");t=et[i],console.warn('THREE.WebGLRenderer\
: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i)}return Su(t)}var Rv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;
function _f(n){return n.replace(Rv,Pv)}function Pv(n,e,t,i){let r="";for(let a=parseInt(e);a<parseInt(t);a++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").
replace(/UNROLLED_LOOP_INDEX/g,a);return r}function Mf(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function Iv(n,e,t,i){let r=n.getContext(),a=t.defines,s=t.vertexShader,o=t.fragmentShader,l=(function(D){let I="SHADOWMAP_TY\
PE_BASIC";return D.shadowMapType===1?I="SHADOWMAP_TYPE_PCF":D.shadowMapType===2?I="SHADOWMAP_TYPE_PCF_SOFT":D.shadowMapType===3&&(I="SHADOWMAP_TYPE_VS\
M"),I})(t),c=(function(D){let I="ENVMAP_TYPE_CUBE";if(D.envMap)switch(D.envMapMode){case Fa:case Ga:I="ENVMAP_TYPE_CUBE";break;case Fl:I="ENVMAP_TYPE_\
CUBE_UV"}return I})(t),h=(function(D){let I="ENVMAP_MODE_REFLECTION";return D.envMap&&D.envMapMode===Ga&&(I="ENVMAP_MODE_REFRACTION"),I})(t),u=(function(D){
let I="ENVMAP_BLENDING_NONE";if(D.envMap)switch(D.combine){case 0:I="ENVMAP_BLENDING_MULTIPLY";break;case 1:I="ENVMAP_BLENDING_MIX";break;case 2:I="EN\
VMAP_BLENDING_ADD"}return I})(t),d=(function(D){let I=D.envMapCubeUVHeight;if(I===null)return null;let F=Math.log2(I)-2,G=1/I;return{texelWidth:1/(3*Math.
max(Math.pow(2,F),112)),texelHeight:G,maxMip:F}})(t),p=(function(D){return[D.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : requi\
re":"",D.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Rs).join(`
`)})(t),m=(function(D){let I=[];for(let F in D){let G=D[F];G!==!1&&I.push("#define "+F+" "+G)}return I.join(`
`)})(a),g=r.createProgram(),f,v,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Rs).join(`
`),f.length>0&&(f+=`
`),v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Rs).join(`
`),v.length>0&&(v+=`
`)):(f=[Mf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?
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
`].filter(Rs).join(`
`),v=[Mf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#defin\
e FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVM\
AP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TE\
XEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?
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
et.tonemapping_pars_fragment:"",t.toneMapping!==0?Tv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",et.
colorspace_pars_fragment,Sv("linearToOutputTexel",t.outputColorSpace),wv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Rs).join(`
`)),s=Su(s),s=xf(s,t),s=yf(s,t),o=Su(o),o=xf(o,t),o=yf(o,t),s=_f(s),o=_f(o),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,f=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,v=["#define varying in",t.glslVersion===Up?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Up?"":"#define gl_FragColor pc_f\
ragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#defin\
e texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGra\
d","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let y=x+f+s,_=x+v+o,b=mf(r,r.VERTEX_SHADER,y),M=mf(r,r.FRAGMENT_SHADER,_);function S(D){if(n.debug.checkShaderErrors){let I=r.getProgramInfoLog(g).
trim(),F=r.getShaderInfoLog(b).trim(),G=r.getShaderInfoLog(M).trim(),W=!0,k=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(W=!1,typeof n.debug.onShaderError==
"function")n.debug.onShaderError(r,g,b,M);else{let J=vf(r,b,"vertex"),X=vf(r,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+
" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+I+`
`+J+`
`+X)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):F!==""&&G!==""||(k=!1);k&&(D.diagnostics={runnable:W,programLog:I,vertexShader:{
log:F,prefix:f},fragmentShader:{log:G,prefix:v}})}r.deleteShader(b),r.deleteShader(M),T=new Ba(r,g),R=(function(I,F){let G={},W=I.getProgramParameter(
F,I.ACTIVE_ATTRIBUTES);for(let k=0;k<W;k++){let J=I.getActiveAttrib(F,k),X=J.name,he=1;J.type===I.FLOAT_MAT2&&(he=2),J.type===I.FLOAT_MAT3&&(he=3),J.type===
I.FLOAT_MAT4&&(he=4),G[X]={type:J.type,location:I.getAttribLocation(F,X),locationSize:he}}return G})(r,g)}let T,R;r.attachShader(g,b),r.attachShader(g,
M),t.index0AttributeName!==void 0?r.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(
g),this.getUniforms=function(){return T===void 0&&S(this),T},this.getAttributes=function(){return R===void 0&&S(this),R};let N=t.rendererExtensionParallelShaderCompile===
!1;return this.isReady=function(){return N===!1&&(N=r.getProgramParameter(g,37297)),N},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(
g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=bv++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=b,
this.fragmentShader=M,this}var zv=0,Tu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,
r=this._getShaderStage(t),a=this._getShaderStage(i),s=this._getShaderCacheForMaterial(e);return s.has(r)===!1&&(s.add(r),r.usedTimes++),s.has(a)===!1&&
(s.add(a),a.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);
return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(
e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===
void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new wu(e),t.set(e,i)),i}},wu=class{constructor(e){
this.id=zv++,this.code=e,this.usedTimes=0}};function Lv(n,e,t,i,r,a,s){let o=new yl,l=new Tu,c=new Set,h=[],u=r.logarithmicDepthBuffer,d=r.vertexTextures,
p=r.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"\
lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",
LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(f){return c.
add(f),f===0?"uv":`uv${f}`}return{getParameters:function(f,v,x,y,_){let b=y.fog,M=_.geometry,S=f.isMeshStandardMaterial?y.environment:null,T=(f.isMeshStandardMaterial?
t:e).get(f.envMap||S),R=T&&T.mapping===Fl?T.image.height:null,N=m[f.type];f.precision!==null&&(p=r.getMaxPrecision(f.precision),p!==f.precision&&console.
warn("THREE.WebGLProgram.getParameters:",f.precision,"not supported, using",p,"instead."));let D=M.morphAttributes.position||M.morphAttributes.normal||
M.morphAttributes.color,I=D!==void 0?D.length:0,F,G,W,k,J=0;if(M.morphAttributes.position!==void 0&&(J=1),M.morphAttributes.normal!==void 0&&(J=2),M.morphAttributes.
color!==void 0&&(J=3),N){let gi=xi[N];F=gi.vertexShader,G=gi.fragmentShader}else F=f.vertexShader,G=f.fragmentShader,l.update(f),W=l.getVertexShaderID(
f),k=l.getFragmentShaderID(f);let X=n.getRenderTarget(),he=n.state.buffers.depth.getReversed(),ne=_.isInstancedMesh===!0,q=_.isBatchedMesh===!0,V=!!f.
map,Q=!!f.matcap,ue=!!T,ce=!!f.aoMap,C=!!f.lightMap,E=!!f.bumpMap,w=!!f.normalMap,L=!!f.displacementMap,U=!!f.emissiveMap,O=!!f.metalnessMap,A=!!f.roughnessMap,
B=f.anisotropy>0,j=f.clearcoat>0,se=f.dispersion>0,Y=f.iridescence>0,re=f.sheen>0,oe=f.transmission>0,pe=B&&!!f.anisotropyMap,Ae=j&&!!f.clearcoatMap,_e=j&&
!!f.clearcoatNormalMap,Ue=j&&!!f.clearcoatRoughnessMap,He=Y&&!!f.iridescenceMap,ye=Y&&!!f.iridescenceThicknessMap,Ce=re&&!!f.sheenColorMap,Se=re&&!!f.
sheenRoughnessMap,Fe=!!f.specularMap,qe=!!f.specularColorMap,Je=!!f.specularIntensityMap,le=oe&&!!f.transmissionMap,Be=oe&&!!f.thicknessMap,Ne=!!f.gradientMap,
nt=!!f.alphaMap,Sn=f.alphaTest>0,Ot=!!f.alphaHash,Bt=!!f.extensions,en=0;f.toneMapped&&(X!==null&&X.isXRRenderTarget!==!0||(en=n.toneMapping));let Z={
shaderID:N,shaderType:f.type,shaderName:f.name,vertexShader:F,fragmentShader:G,defines:f.defines,customVertexShaderID:W,customFragmentShaderID:k,isRawShaderMaterial:f.
isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:p,batching:q,batchingColor:q&&_._colorsTexture!==null,instancing:ne,instancingColor:ne&&_.
instanceColor!==null,instancingMorph:ne&&_.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:X===null?n.outputColorSpace:X.isXRRenderTarget===
!0?X.texture.colorSpace:mr,alphaToCoverage:!!f.alphaToCoverage,map:V,matcap:Q,envMap:ue,envMapMode:ue&&T.mapping,envMapCubeUVHeight:R,aoMap:ce,lightMap:C,
bumpMap:E,normalMap:w,displacementMap:d&&L,emissiveMap:U,normalMapObjectSpace:w&&f.normalMapType===1,normalMapTangentSpace:w&&f.normalMapType===0,metalnessMap:O,
roughnessMap:A,anisotropy:B,anisotropyMap:pe,clearcoat:j,clearcoatMap:Ae,clearcoatNormalMap:_e,clearcoatRoughnessMap:Ue,dispersion:se,iridescence:Y,iridescenceMap:He,
iridescenceThicknessMap:ye,sheen:re,sheenColorMap:Ce,sheenRoughnessMap:Se,specularMap:Fe,specularColorMap:qe,specularIntensityMap:Je,transmission:oe,transmissionMap:le,
thicknessMap:Be,gradientMap:Ne,opaque:f.transparent===!1&&f.blending===1&&f.alphaToCoverage===!1,alphaMap:nt,alphaTest:Sn,alphaHash:Ot,combine:f.combine,
mapUv:V&&g(f.map.channel),aoMapUv:ce&&g(f.aoMap.channel),lightMapUv:C&&g(f.lightMap.channel),bumpMapUv:E&&g(f.bumpMap.channel),normalMapUv:w&&g(f.normalMap.
channel),displacementMapUv:L&&g(f.displacementMap.channel),emissiveMapUv:U&&g(f.emissiveMap.channel),metalnessMapUv:O&&g(f.metalnessMap.channel),roughnessMapUv:A&&
g(f.roughnessMap.channel),anisotropyMapUv:pe&&g(f.anisotropyMap.channel),clearcoatMapUv:Ae&&g(f.clearcoatMap.channel),clearcoatNormalMapUv:_e&&g(f.clearcoatNormalMap.
channel),clearcoatRoughnessMapUv:Ue&&g(f.clearcoatRoughnessMap.channel),iridescenceMapUv:He&&g(f.iridescenceMap.channel),iridescenceThicknessMapUv:ye&&
g(f.iridescenceThicknessMap.channel),sheenColorMapUv:Ce&&g(f.sheenColorMap.channel),sheenRoughnessMapUv:Se&&g(f.sheenRoughnessMap.channel),specularMapUv:Fe&&
g(f.specularMap.channel),specularColorMapUv:qe&&g(f.specularColorMap.channel),specularIntensityMapUv:Je&&g(f.specularIntensityMap.channel),transmissionMapUv:le&&
g(f.transmissionMap.channel),thicknessMapUv:Be&&g(f.thicknessMap.channel),alphaMapUv:nt&&g(f.alphaMap.channel),vertexTangents:!!M.attributes.tangent&&
(w||B),vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!M.attributes.color&&M.attributes.color.itemSize===4,pointsUvs:_.isPoints===!0&&
!!M.attributes.uv&&(V||nt),fog:!!b,useFog:f.fog===!0,fogExp2:!!b&&b.isFogExp2,flatShading:f.flatShading===!0,sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:u,
reverseDepthBuffer:he,skinning:_.isSkinnedMesh===!0,morphTargets:M.morphAttributes.position!==void 0,morphNormals:M.morphAttributes.normal!==void 0,morphColors:M.
morphAttributes.color!==void 0,morphTargetsCount:I,morphTextureStride:J,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.
spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.
length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,
numLightProbes:v.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:f.dithering,shadowMapEnabled:n.shadowMap.
enabled&&x.length>0,shadowMapType:n.shadowMap.type,toneMapping:en,decodeVideoTexture:V&&f.map.isVideoTexture===!0&&ot.getTransfer(f.map.colorSpace)===
ft,decodeVideoTextureEmissive:U&&f.emissiveMap.isVideoTexture===!0&&ot.getTransfer(f.emissiveMap.colorSpace)===ft,premultipliedAlpha:f.premultipliedAlpha,
doubleSided:f.side===2,flipSided:f.side===1,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,
extensionClipCullDistance:Bt&&f.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Bt&&f.extensions.multiDraw===!0||
q)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};
return Z.vertexUv1s=c.has(1),Z.vertexUv2s=c.has(2),Z.vertexUv3s=c.has(3),c.clear(),Z},getProgramCacheKey:function(f){let v=[];if(f.shaderID?v.push(f.shaderID):
(v.push(f.customVertexShaderID),v.push(f.customFragmentShaderID)),f.defines!==void 0)for(let x in f.defines)v.push(x),v.push(f.defines[x]);return f.isRawShaderMaterial===
!1&&((function(x,y){x.push(y.precision),x.push(y.outputColorSpace),x.push(y.envMapMode),x.push(y.envMapCubeUVHeight),x.push(y.mapUv),x.push(y.alphaMapUv),
x.push(y.lightMapUv),x.push(y.aoMapUv),x.push(y.bumpMapUv),x.push(y.normalMapUv),x.push(y.displacementMapUv),x.push(y.emissiveMapUv),x.push(y.metalnessMapUv),
x.push(y.roughnessMapUv),x.push(y.anisotropyMapUv),x.push(y.clearcoatMapUv),x.push(y.clearcoatNormalMapUv),x.push(y.clearcoatRoughnessMapUv),x.push(y.
iridescenceMapUv),x.push(y.iridescenceThicknessMapUv),x.push(y.sheenColorMapUv),x.push(y.sheenRoughnessMapUv),x.push(y.specularMapUv),x.push(y.specularColorMapUv),
x.push(y.specularIntensityMapUv),x.push(y.transmissionMapUv),x.push(y.thicknessMapUv),x.push(y.combine),x.push(y.fogExp2),x.push(y.sizeAttenuation),x.
push(y.morphTargetsCount),x.push(y.morphAttributeCount),x.push(y.numDirLights),x.push(y.numPointLights),x.push(y.numSpotLights),x.push(y.numSpotLightMaps),
x.push(y.numHemiLights),x.push(y.numRectAreaLights),x.push(y.numDirLightShadows),x.push(y.numPointLightShadows),x.push(y.numSpotLightShadows),x.push(y.
numSpotLightShadowsWithMaps),x.push(y.numLightProbes),x.push(y.shadowMapType),x.push(y.toneMapping),x.push(y.numClippingPlanes),x.push(y.numClipIntersection),
x.push(y.depthPacking)})(v,f),(function(x,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(
2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),
y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&
o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),
y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),x.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(
1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reverseDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(
6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),
y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(
17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),x.push(o.mask)})(
v,f),v.push(n.outputColorSpace)),v.push(f.customProgramCacheKey),v.join()},getUniforms:function(f){let v=m[f.type],x;if(v){let y=xi[v];x=y1.clone(y.uniforms)}else
x=f.uniforms;return x},acquireProgram:function(f,v){let x;for(let y=0,_=h.length;y<_;y++){let b=h[y];if(b.cacheKey===v){x=b,++x.usedTimes;break}}return x===
void 0&&(x=new Iv(n,v,f,a),h.push(x)),x},releaseProgram:function(f){if(--f.usedTimes==0){let v=h.indexOf(f);h[v]=h[h.length-1],h.pop(),f.destroy()}},releaseShaderCache:function(f){
l.remove(f)},programs:h,dispose:function(){l.dispose()}}}function Uv(){let n=new WeakMap;return{has:function(e){return n.has(e)},get:function(e){let t=n.
get(e);return t===void 0&&(t={},n.set(e,t)),t},remove:function(e){n.delete(e)},update:function(e,t,i){n.get(e)[t]=i},dispose:function(){n=new WeakMap}}}
function Dv(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==
e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function bf(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.
renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Sf(){let n=[],e=0,t=[],i=[],r=[];function a(s,o,l,c,h,u){
let d=n[e];return d===void 0?(d={id:s.id,object:s,geometry:o,material:l,groupOrder:c,renderOrder:s.renderOrder,z:h,group:u},n[e]=d):(d.id=s.id,d.object=
s,d.geometry=o,d.material=l,d.groupOrder=c,d.renderOrder=s.renderOrder,d.z=h,d.group=u),e++,d}return{opaque:t,transmissive:i,transparent:r,init:function(){
e=0,t.length=0,i.length=0,r.length=0},push:function(s,o,l,c,h,u){let d=a(s,o,l,c,h,u);l.transmission>0?i.push(d):l.transparent===!0?r.push(d):t.push(d)},
unshift:function(s,o,l,c,h,u){let d=a(s,o,l,c,h,u);l.transmission>0?i.unshift(d):l.transparent===!0?r.unshift(d):t.unshift(d)},finish:function(){for(let s=e,
o=n.length;s<o;s++){let l=n[s];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}},sort:function(s,o){t.length>
1&&t.sort(s||Dv),i.length>1&&i.sort(o||bf),r.length>1&&r.sort(o||bf)}}}function Nv(){let n=new WeakMap;return{get:function(e,t){let i=n.get(e),r;return i===
void 0?(r=new Sf,n.set(e,[r])):t>=i.length?(r=new Sf,i.push(r)):r=i[t],r},dispose:function(){n=new WeakMap}}}function Ov(){let n={};return{get:function(e){
if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new P,color:new be};break;case"SpotLight":t={position:new P,
direction:new P,color:new be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new be,distance:0,decay:0};break;case"\
HemisphereLight":t={direction:new P,skyColor:new be,groundColor:new be};break;case"RectAreaLight":t={color:new be,position:new P,halfWidth:new P,halfHeight:new P}}
return n[e.id]=t,t}}}var Bv=0;function Fv(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Gv(n){let e=new Ov,t=(function(){
let o={};return{get:function(l){if(o[l.id]!==void 0)return o[l.id];let c;switch(l.type){case"DirectionalLight":case"SpotLight":c={shadowIntensity:1,shadowBias:0,
shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"PointLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae,
shadowCameraNear:1,shadowCameraFar:1e3}}return o[l.id]=c,c}}})(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,
hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],
directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],
rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};
for(let o=0;o<9;o++)i.probe.push(new P);let r=new P,a=new Pe,s=new Pe;return{setup:function(o){let l=0,c=0,h=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,
0);let u=0,d=0,p=0,m=0,g=0,f=0,v=0,x=0,y=0,_=0,b=0;o.sort(Fv);for(let S=0,T=o.length;S<T;S++){let R=o[S],N=R.color,D=R.intensity,I=R.distance,F=R.shadow&&
R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)l+=N.r*D,c+=N.g*D,h+=N.b*D;else if(R.isLightProbe){for(let G=0;G<9;G++)i.probe[G].addScaledVector(
R.sh.coefficients[G],D);b++}else if(R.isDirectionalLight){let G=e.get(R);if(G.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let W=R.shadow,
k=t.get(R);k.shadowIntensity=W.intensity,k.shadowBias=W.bias,k.shadowNormalBias=W.normalBias,k.shadowRadius=W.radius,k.shadowMapSize=W.mapSize,i.directionalShadow[u]=
k,i.directionalShadowMap[u]=F,i.directionalShadowMatrix[u]=R.shadow.matrix,f++}i.directional[u]=G,u++}else if(R.isSpotLight){let G=e.get(R);G.position.
setFromMatrixPosition(R.matrixWorld),G.color.copy(N).multiplyScalar(D),G.distance=I,G.coneCos=Math.cos(R.angle),G.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),
G.decay=R.decay,i.spot[p]=G;let W=R.shadow;if(R.map&&(i.spotLightMap[y]=R.map,y++,W.updateMatrices(R),R.castShadow&&_++),i.spotLightMatrix[p]=W.matrix,
R.castShadow){let k=t.get(R);k.shadowIntensity=W.intensity,k.shadowBias=W.bias,k.shadowNormalBias=W.normalBias,k.shadowRadius=W.radius,k.shadowMapSize=
W.mapSize,i.spotShadow[p]=k,i.spotShadowMap[p]=F,x++}p++}else if(R.isRectAreaLight){let G=e.get(R);G.color.copy(N).multiplyScalar(D),G.halfWidth.set(.5*
R.width,0,0),G.halfHeight.set(0,.5*R.height,0),i.rectArea[m]=G,m++}else if(R.isPointLight){let G=e.get(R);if(G.color.copy(R.color).multiplyScalar(R.intensity),
G.distance=R.distance,G.decay=R.decay,R.castShadow){let W=R.shadow,k=t.get(R);k.shadowIntensity=W.intensity,k.shadowBias=W.bias,k.shadowNormalBias=W.normalBias,
k.shadowRadius=W.radius,k.shadowMapSize=W.mapSize,k.shadowCameraNear=W.camera.near,k.shadowCameraFar=W.camera.far,i.pointShadow[d]=k,i.pointShadowMap[d]=
F,i.pointShadowMatrix[d]=R.shadow.matrix,v++}i.point[d]=G,d++}else if(R.isHemisphereLight){let G=e.get(R);G.skyColor.copy(R.color).multiplyScalar(D),G.
groundColor.copy(R.groundColor).multiplyScalar(D),i.hemi[g]=G,g++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Me.LTC_FLOAT_1,i.rectAreaLTC2=
Me.LTC_FLOAT_2):(i.rectAreaLTC1=Me.LTC_HALF_1,i.rectAreaLTC2=Me.LTC_HALF_2)),i.ambient[0]=l,i.ambient[1]=c,i.ambient[2]=h;let M=i.hash;M.directionalLength===
u&&M.pointLength===d&&M.spotLength===p&&M.rectAreaLength===m&&M.hemiLength===g&&M.numDirectionalShadows===f&&M.numPointShadows===v&&M.numSpotShadows===
x&&M.numSpotMaps===y&&M.numLightProbes===b||(i.directional.length=u,i.spot.length=p,i.rectArea.length=m,i.point.length=d,i.hemi.length=g,i.directionalShadow.
length=f,i.directionalShadowMap.length=f,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.
length=f,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=x+y-_,i.spotLightMap.length=y,i.numSpotLightShadowsWithMaps=_,i.numLightProbes=b,M.directionalLength=
u,M.pointLength=d,M.spotLength=p,M.rectAreaLength=m,M.hemiLength=g,M.numDirectionalShadows=f,M.numPointShadows=v,M.numSpotShadows=x,M.numSpotMaps=y,M.
numLightProbes=b,i.version=Bv++)},setupView:function(o,l){let c=0,h=0,u=0,d=0,p=0,m=l.matrixWorldInverse;for(let g=0,f=o.length;g<f;g++){let v=o[g];if(v.
isDirectionalLight){let x=i.directional[c];x.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),x.direction.
sub(r),x.direction.transformDirection(m),c++}else if(v.isSpotLight){let x=i.spot[u];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(
m),x.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(m),
u++}else if(v.isRectAreaLight){let x=i.rectArea[d];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(m),s.identity(),a.copy(v.matrixWorld),
a.premultiply(m),s.extractRotation(a),x.halfWidth.set(.5*v.width,0,0),x.halfHeight.set(0,.5*v.height,0),x.halfWidth.applyMatrix4(s),x.halfHeight.applyMatrix4(
s),d++}else if(v.isPointLight){let x=i.point[h];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(m),h++}else if(v.isHemisphereLight){
let x=i.hemi[p];x.direction.setFromMatrixPosition(v.matrixWorld),x.direction.transformDirection(m),p++}}},state:i}}function Tf(n){let e=new Gv(n),t=[],
i=[],r={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:function(a){r.camera=a,t.length=0,i.length=0},state:r,
setupLights:function(){e.setup(t)},setupLightsView:function(a){e.setupView(t,a)},pushLight:function(a){t.push(a)},pushShadow:function(a){i.push(a)}}}function kv(n){
let e=new WeakMap;return{get:function(t,i=0){let r=e.get(t),a;return r===void 0?(a=new Tf(n),e.set(t,[a])):i>=r.length?(a=new Tf(n),r.push(a)):a=r[i],
a},dispose:function(){e=new WeakMap}}}var Eu=class extends hr{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=
!0,this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,
this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.
displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.
wireframeLinewidth=e.wireframeLinewidth,this}},Au=class extends hr{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=
!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.
copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=
e.displacementBias,this}};function Vv(n,e,t){let i=new ja,r=new ae,a=new ae,s=new gt,o=new Eu({depthPacking:3201}),l=new Au,c={},h=t.maxTextureSize,u={
[Eg]:1,[Ag]:0,[Ut]:2},d=new xn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ae},radius:{value:4}},vertexShader:`v\
oid main() {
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
}`}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let m=new Oe;m.setAttribute("position",new lt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new ve(
m,d),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let v=this.type;function x(M,S){let T=e.update(g);d.defines.VSM_SAMPLES!==
M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,p.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),M.mapPass===null&&(M.mapPass=
new Nn(r.x,r.y)),d.uniforms.shadow_pass.value=M.map.texture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,n.setRenderTarget(M.
mapPass),n.clear(),n.renderBufferDirect(S,null,T,d,g,null),p.uniforms.shadow_pass.value=M.mapPass.texture,p.uniforms.resolution.value=M.mapSize,p.uniforms.
radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(S,null,T,p,g,null)}function y(M,S,T,R){let N=null,D=T.isPointLight===!0?
M.customDistanceMaterial:M.customDepthMaterial;if(D!==void 0)N=D;else if(N=T.isPointLight===!0?l:o,n.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(
S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0){let I=N.uuid,
F=S.uuid,G=c[I];G===void 0&&(G={},c[I]=G);let W=G[F];W===void 0&&(W=N.clone(),G[F]=W,S.addEventListener("dispose",b)),N=W}return N.visible=S.visible,N.
wireframe=S.wireframe,N.side=R===3?S.shadowSide!==null?S.shadowSide:S.side:S.shadowSide!==null?S.shadowSide:u[S.side],N.alphaMap=S.alphaMap,N.alphaTest=
S.alphaTest,N.map=S.map,N.clipShadows=S.clipShadows,N.clippingPlanes=S.clippingPlanes,N.clipIntersection=S.clipIntersection,N.displacementMap=S.displacementMap,
N.displacementScale=S.displacementScale,N.displacementBias=S.displacementBias,N.wireframeLinewidth=S.wireframeLinewidth,N.linewidth=S.linewidth,T.isPointLight===
!0&&N.isMeshDistanceMaterial===!0&&(n.properties.get(N).light=T),N}function _(M,S,T,R,N){if(M.visible===!1)return;if(M.layers.test(S.layers)&&(M.isMesh||
M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&N===3)&&(!M.frustumCulled||i.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,
M.matrixWorld);let I=e.update(M),F=M.material;if(Array.isArray(F)){let G=I.groups;for(let W=0,k=G.length;W<k;W++){let J=G[W],X=F[J.materialIndex];if(X&&
X.visible){let he=y(M,X,R,N);M.onBeforeShadow(n,M,S,T,I,he,J),n.renderBufferDirect(T,null,I,he,M,J),M.onAfterShadow(n,M,S,T,I,he,J)}}}else if(F.visible){
let G=y(M,F,R,N);M.onBeforeShadow(n,M,S,T,I,G,null),n.renderBufferDirect(T,null,I,G,M,null),M.onAfterShadow(n,M,S,T,I,G,null)}}let D=M.children;for(let I=0,
F=D.length;I<F;I++)_(D[I],S,T,R,N)}function b(M){M.target.removeEventListener("dispose",b);for(let S in c){let T=c[S],R=M.target.uuid;R in T&&(T[R].dispose(),
delete T[R])}}this.render=function(M,S,T){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||M.length===0)return;let R=n.getRenderTarget(),N=n.
getActiveCubeFace(),D=n.getActiveMipmapLevel(),I=n.state;I.setBlending(0),I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(
!1);let F=v!==3&&this.type===3,G=v===3&&this.type!==3;for(let W=0,k=M.length;W<k;W++){let J=M[W],X=J.shadow;if(X===void 0){console.warn("THREE.WebGLSh\
adowMap:",J,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;r.copy(X.mapSize);let he=X.getFrameExtents();if(r.multiply(he),
a.copy(X.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(a.x=Math.floor(h/he.x),r.x=a.x*he.x,X.mapSize.x=a.x),r.y>h&&(a.y=Math.floor(h/he.y),r.y=a.y*he.y,X.mapSize.
y=a.y)),X.map===null||F===!0||G===!0){let q=this.type!==3?{minFilter:Dn,magFilter:Dn}:{};X.map!==null&&X.map.dispose(),X.map=new Nn(r.x,r.y,q),X.map.texture.
name=J.name+".shadowMap",X.camera.updateProjectionMatrix()}n.setRenderTarget(X.map),n.clear();let ne=X.getViewportCount();for(let q=0;q<ne;q++){let V=X.
getViewport(q);s.set(a.x*V.x,a.y*V.y,a.x*V.z,a.y*V.w),I.viewport(s),X.updateMatrices(J,q),i=X.getFrustum(),_(S,T,X.camera,J,this.type)}X.isPointLightShadow!==
!0&&this.type===3&&x(X,T),X.needsUpdate=!1}v=this.type,f.needsUpdate=!1,n.setRenderTarget(R,N,D)}}var Hv={[Hg]:1,[Wg]:6,[qg]:7,[jg]:5,[Xg]:0,[id]:2,[Zg]:4,
[Yg]:3};function Xv(n,e){let t=new function(){let A=!1,B=new gt,j=null,se=new gt(0,0,0,0);return{setMask:function(Y){j===Y||A||(n.colorMask(Y,Y,Y,Y),j=
Y)},setLocked:function(Y){A=Y},setClear:function(Y,re,oe,pe,Ae){Ae===!0&&(Y*=pe,re*=pe,oe*=pe),B.set(Y,re,oe,pe),se.equals(B)===!1&&(n.clearColor(Y,re,
oe,pe),se.copy(B))},reset:function(){A=!1,j=null,se.set(-1,0,0,0)}}},i=new function(){let A=!1,B=!1,j=null,se=null,Y=null;return{setReversed:function(re){
if(B!==re){let oe=e.get("EXT_clip_control");B?oe.clipControlEXT(oe.LOWER_LEFT_EXT,oe.ZERO_TO_ONE_EXT):oe.clipControlEXT(oe.LOWER_LEFT_EXT,oe.NEGATIVE_ONE_TO_ONE_EXT);
let pe=Y;Y=null,this.setClear(pe)}B=re},getReversed:function(){return B},setTest:function(re){re?ue(n.DEPTH_TEST):ce(n.DEPTH_TEST)},setMask:function(re){
j===re||A||(n.depthMask(re),j=re)},setFunc:function(re){if(B&&(re=Hv[re]),se!==re){switch(re){case 0:n.depthFunc(n.NEVER);break;case 1:n.depthFunc(n.ALWAYS);
break;case 2:n.depthFunc(n.LESS);break;case 3:default:n.depthFunc(n.LEQUAL);break;case 4:n.depthFunc(n.EQUAL);break;case 5:n.depthFunc(n.GEQUAL);break;case 6:
n.depthFunc(n.GREATER);break;case 7:n.depthFunc(n.NOTEQUAL)}se=re}},setLocked:function(re){A=re},setClear:function(re){Y!==re&&(B&&(re=1-re),n.clearDepth(
re),Y=re)},reset:function(){A=!1,j=null,se=null,Y=null,B=!1}}},r=new function(){let A=!1,B=null,j=null,se=null,Y=null,re=null,oe=null,pe=null,Ae=null;
return{setTest:function(_e){A||(_e?ue(n.STENCIL_TEST):ce(n.STENCIL_TEST))},setMask:function(_e){B===_e||A||(n.stencilMask(_e),B=_e)},setFunc:function(_e,Ue,He){
j===_e&&se===Ue&&Y===He||(n.stencilFunc(_e,Ue,He),j=_e,se=Ue,Y=He)},setOp:function(_e,Ue,He){re===_e&&oe===Ue&&pe===He||(n.stencilOp(_e,Ue,He),re=_e,oe=
Ue,pe=He)},setLocked:function(_e){A=_e},setClear:function(_e){Ae!==_e&&(n.clearStencil(_e),Ae=_e)},reset:function(){A=!1,B=null,j=null,se=null,Y=null,
re=null,oe=null,pe=null,Ae=null}}},a=new WeakMap,s=new WeakMap,o={},l={},c=new WeakMap,h=[],u=null,d=!1,p=null,m=null,g=null,f=null,v=null,x=null,y=null,
_=new be(0,0,0),b=0,M=!1,S=null,T=null,R=null,N=null,D=null,I=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,G=0,W=n.getParameter(n.VERSION);
W.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(W)[1]),F=G>=1):W.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),F=G>=
2);let k=null,J={},X=n.getParameter(n.SCISSOR_BOX),he=n.getParameter(n.VIEWPORT),ne=new gt().fromArray(X),q=new gt().fromArray(he);function V(A,B,j,se){
let Y=new Uint8Array(4),re=n.createTexture();n.bindTexture(A,re),n.texParameteri(A,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(A,n.TEXTURE_MAG_FILTER,
n.NEAREST);for(let oe=0;oe<j;oe++)A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY?n.texImage3D(B,0,n.RGBA,1,1,se,0,n.RGBA,n.UNSIGNED_BYTE,Y):n.texImage2D(B+oe,
0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Y);return re}let Q={};function ue(A){o[A]!==!0&&(n.enable(A),o[A]=!0)}function ce(A){o[A]!==!1&&(n.disable(A),o[A]=
!1)}Q[n.TEXTURE_2D]=V(n.TEXTURE_2D,n.TEXTURE_2D,1),Q[n.TEXTURE_CUBE_MAP]=V(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[n.TEXTURE_2D_ARRAY]=V(
n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Q[n.TEXTURE_3D]=V(n.TEXTURE_3D,n.TEXTURE_3D,1,1),t.setClear(0,0,0,1),i.setClear(1),r.setClear(0),ue(n.DEPTH_TEST),
i.setFunc(3),L(!1),U(1),ue(n.CULL_FACE),w(0);let C={[Vr]:n.FUNC_ADD,[Cg]:n.FUNC_SUBTRACT,[Rg]:n.FUNC_REVERSE_SUBTRACT};C[103]=n.MIN,C[104]=n.MAX;let E={
[Pg]:n.ZERO,[Ig]:n.ONE,[zg]:n.SRC_COLOR,[Dh]:n.SRC_ALPHA,[Bg]:n.SRC_ALPHA_SATURATE,[Ng]:n.DST_COLOR,[Ug]:n.DST_ALPHA,[Lg]:n.ONE_MINUS_SRC_COLOR,[Nh]:n.
ONE_MINUS_SRC_ALPHA,[Og]:n.ONE_MINUS_DST_COLOR,[Dg]:n.ONE_MINUS_DST_ALPHA,[Fg]:n.CONSTANT_COLOR,[Gg]:n.ONE_MINUS_CONSTANT_COLOR,[kg]:n.CONSTANT_ALPHA,
[Vg]:n.ONE_MINUS_CONSTANT_ALPHA};function w(A,B,j,se,Y,re,oe,pe,Ae,_e){if(A!==0){if(d===!1&&(ue(n.BLEND),d=!0),A===5)Y=Y||B,re=re||j,oe=oe||se,B===m&&
Y===v||(n.blendEquationSeparate(C[B],C[Y]),m=B,v=Y),j===g&&se===f&&re===x&&oe===y||(n.blendFuncSeparate(E[j],E[se],E[re],E[oe]),g=j,f=se,x=re,y=oe),pe.
equals(_)!==!1&&Ae===b||(n.blendColor(pe.r,pe.g,pe.b,Ae),_.copy(pe),b=Ae),p=A,M=!1;else if(A!==p||_e!==M){if(m===Vr&&v===Vr||(n.blendEquation(n.FUNC_ADD),
m=Vr,v=Vr),_e)switch(A){case 1:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case 2:n.blendFunc(n.ONE,n.ONE);break;case 3:
n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case 4:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.
error("THREE.WebGLState: Invalid blending: ",A)}else switch(A){case 1:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);
break;case 2:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case 3:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case 4:n.blendFunc(n.ZERO,
n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",A)}g=null,f=null,x=null,y=null,_.set(0,0,0),b=0,p=A,M=_e}}else d===!0&&
(ce(n.BLEND),d=!1)}function L(A){S!==A&&(A?n.frontFace(n.CW):n.frontFace(n.CCW),S=A)}function U(A){A!==0?(ue(n.CULL_FACE),A!==T&&(A===1?n.cullFace(n.BACK):
A===2?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ce(n.CULL_FACE),T=A}function O(A,B,j){A?(ue(n.POLYGON_OFFSET_FILL),N===B&&D===j||(n.polygonOffset(
B,j),N=B,D=j)):ce(n.POLYGON_OFFSET_FILL)}return{buffers:{color:t,depth:i,stencil:r},enable:ue,disable:ce,bindFramebuffer:function(A,B){return l[A]!==B&&
(n.bindFramebuffer(A,B),l[A]=B,A===n.DRAW_FRAMEBUFFER&&(l[n.FRAMEBUFFER]=B),A===n.FRAMEBUFFER&&(l[n.DRAW_FRAMEBUFFER]=B),!0)},drawBuffers:function(A,B){
let j=h,se=!1;if(A){j=c.get(B),j===void 0&&(j=[],c.set(B,j));let Y=A.textures;if(j.length!==Y.length||j[0]!==n.COLOR_ATTACHMENT0){for(let re=0,oe=Y.length;re<
oe;re++)j[re]=n.COLOR_ATTACHMENT0+re;j.length=Y.length,se=!0}}else j[0]!==n.BACK&&(j[0]=n.BACK,se=!0);se&&n.drawBuffers(j)},useProgram:function(A){return u!==
A&&(n.useProgram(A),u=A,!0)},setBlending:w,setMaterial:function(A,B){A.side===2?ce(n.CULL_FACE):ue(n.CULL_FACE);let j=A.side===1;B&&(j=!j),L(j),A.blending===
1&&A.transparent===!1?w(0):w(A.blending,A.blendEquation,A.blendSrc,A.blendDst,A.blendEquationAlpha,A.blendSrcAlpha,A.blendDstAlpha,A.blendColor,A.blendAlpha,
A.premultipliedAlpha),i.setFunc(A.depthFunc),i.setTest(A.depthTest),i.setMask(A.depthWrite),t.setMask(A.colorWrite);let se=A.stencilWrite;r.setTest(se),
se&&(r.setMask(A.stencilWriteMask),r.setFunc(A.stencilFunc,A.stencilRef,A.stencilFuncMask),r.setOp(A.stencilFail,A.stencilZFail,A.stencilZPass)),O(A.polygonOffset,
A.polygonOffsetFactor,A.polygonOffsetUnits),A.alphaToCoverage===!0?ue(n.SAMPLE_ALPHA_TO_COVERAGE):ce(n.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:L,setCullFace:U,
setLineWidth:function(A){A!==R&&(F&&n.lineWidth(A),R=A)},setPolygonOffset:O,setScissorTest:function(A){A?ue(n.SCISSOR_TEST):ce(n.SCISSOR_TEST)},activeTexture:function(A){
A===void 0&&(A=n.TEXTURE0+I-1),k!==A&&(n.activeTexture(A),k=A)},bindTexture:function(A,B,j){j===void 0&&(j=k===null?n.TEXTURE0+I-1:k);let se=J[j];se===
void 0&&(se={type:void 0,texture:void 0},J[j]=se),se.type===A&&se.texture===B||(k!==j&&(n.activeTexture(j),k=j),n.bindTexture(A,B||Q[A]),se.type=A,se.
texture=B)},unbindTexture:function(){let A=J[k];A!==void 0&&A.type!==void 0&&(n.bindTexture(A.type,null),A.type=void 0,A.texture=void 0)},compressedTexImage2D:function(){
try{n.compressedTexImage2D.apply(n,arguments)}catch(A){console.error("THREE.WebGLState:",A)}},compressedTexImage3D:function(){try{n.compressedTexImage3D.
apply(n,arguments)}catch(A){console.error("THREE.WebGLState:",A)}},texImage2D:function(){try{n.texImage2D.apply(n,arguments)}catch(A){console.error("T\
HREE.WebGLState:",A)}},texImage3D:function(){try{n.texImage3D.apply(n,arguments)}catch(A){console.error("THREE.WebGLState:",A)}},updateUBOMapping:function(A,B){
let j=s.get(B);j===void 0&&(j=new WeakMap,s.set(B,j));let se=j.get(A);se===void 0&&(se=n.getUniformBlockIndex(B,A.name),j.set(A,se))},uniformBlockBinding:function(A,B){
let j=s.get(B).get(A);a.get(B)!==j&&(n.uniformBlockBinding(B,j,A.__bindingPointIndex),a.set(B,j))},texStorage2D:function(){try{n.texStorage2D.apply(n,
arguments)}catch(A){console.error("THREE.WebGLState:",A)}},texStorage3D:function(){try{n.texStorage3D.apply(n,arguments)}catch(A){console.error("THREE\
.WebGLState:",A)}},texSubImage2D:function(){try{n.texSubImage2D.apply(n,arguments)}catch(A){console.error("THREE.WebGLState:",A)}},texSubImage3D:function(){
try{n.texSubImage3D.apply(n,arguments)}catch(A){console.error("THREE.WebGLState:",A)}},compressedTexSubImage2D:function(){try{n.compressedTexSubImage2D.
apply(n,arguments)}catch(A){console.error("THREE.WebGLState:",A)}},compressedTexSubImage3D:function(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(A){
console.error("THREE.WebGLState:",A)}},scissor:function(A){ne.equals(A)===!1&&(n.scissor(A.x,A.y,A.z,A.w),ne.copy(A))},viewport:function(A){q.equals(A)===
!1&&(n.viewport(A.x,A.y,A.z,A.w),q.copy(A))},reset:function(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),
n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(
n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),i.setReversed(!1),
n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),
n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.
bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,
n.canvas.height),o={},k=null,J={},l={},c=new WeakMap,h=[],u=null,d=!1,p=null,m=null,g=null,f=null,v=null,x=null,y=null,_=new be(0,0,0),b=0,M=!1,S=null,
T=null,R=null,N=null,D=null,ne.set(0,0,n.canvas.width,n.canvas.height),q.set(0,0,n.canvas.width,n.canvas.height),t.reset(),i.reset(),r.reset()}}}function wf(n,e,t,i){
let r=(function(a){switch(a){case Si:case kf:return{byteLength:1,components:1};case Gs:case Vf:case fr:return{byteLength:2,components:1};case ad:case sd:
return{byteLength:2,components:4};case Wr:case rd:case _i:return{byteLength:4,components:1};case Hf:return{byteLength:4,components:3}}throw new Error(
`Unknown texture type ${a}.`)})(i);switch(t){case Xf:case jf:return n*e;case qf:return n*e*2;case od:case ld:return n*e/r.components*r.byteLength;case Yf:case cd:
return n*e*2/r.components*r.byteLength;case Wf:return n*e*3/r.components*r.byteLength;case Mi:case hd:return n*e*4/r.components*r.byteLength;case ll:case cl:
return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case hl:case ul:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case kh:case Hh:return Math.max(n,16)*
Math.max(e,8)/4;case Gh:case Vh:return Math.max(n,8)*Math.max(e,8)/2;case Xh:case Wh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case jh:case qh:
return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Yh:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Zh:return Math.floor((n+4)/5)*Math.floor(
(e+4)/5)*16;case Jh:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Kh:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case $h:return Math.floor(
(n+7)/8)*Math.floor((e+4)/5)*16;case Qh:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case eu:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case tu:
return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case nu:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case iu:return Math.floor((n+9)/10)*Math.
floor((e+7)/8)*16;case ru:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case au:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case su:return Math.
floor((n+11)/12)*Math.floor((e+11)/12)*16;case dl:case ou:case lu:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Zf:case cu:return Math.ceil(n/4)*Math.ceil(
e/4)*8;case hu:case uu:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Wv(n,e,t,i,r,a,s){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator<"\
u"&&/OculusBrowser/g.test(navigator.userAgent),c=new ae,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).
getContext("2d")!==null}catch{}function m(C,E){return p?new OffscreenCanvas(C,E):gl("canvas")}function g(C,E,w){let L=1,U=ce(C);if((U.width>w||U.height>
w)&&(L=w/Math.max(U.width,U.height)),L<1){if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||
typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let O=Math.floor(L*U.width),A=Math.floor(L*U.height);
u===void 0&&(u=m(O,A));let B=E?m(O,A):u;return B.width=O,B.height=A,B.getContext("2d").drawImage(C,0,0,O,A),console.warn("THREE.WebGLRenderer: Texture\
 has been resized from ("+U.width+"x"+U.height+") to ("+O+"x"+A+")."),B}return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is t\
oo big ("+U.width+"x"+U.height+")."),C}return C}function f(C){return C.generateMipmaps}function v(C){n.generateMipmap(C)}function x(C){return C.isWebGLCubeRenderTarget?
n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(C,E,w,L,U=!1){
if(C!==null){if(n[C]!==void 0)return n[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let O=E;if(E===
n.RED&&(w===n.FLOAT&&(O=n.R32F),w===n.HALF_FLOAT&&(O=n.R16F),w===n.UNSIGNED_BYTE&&(O=n.R8)),E===n.RED_INTEGER&&(w===n.UNSIGNED_BYTE&&(O=n.R8UI),w===n.
UNSIGNED_SHORT&&(O=n.R16UI),w===n.UNSIGNED_INT&&(O=n.R32UI),w===n.BYTE&&(O=n.R8I),w===n.SHORT&&(O=n.R16I),w===n.INT&&(O=n.R32I)),E===n.RG&&(w===n.FLOAT&&
(O=n.RG32F),w===n.HALF_FLOAT&&(O=n.RG16F),w===n.UNSIGNED_BYTE&&(O=n.RG8)),E===n.RG_INTEGER&&(w===n.UNSIGNED_BYTE&&(O=n.RG8UI),w===n.UNSIGNED_SHORT&&(O=
n.RG16UI),w===n.UNSIGNED_INT&&(O=n.RG32UI),w===n.BYTE&&(O=n.RG8I),w===n.SHORT&&(O=n.RG16I),w===n.INT&&(O=n.RG32I)),E===n.RGB_INTEGER&&(w===n.UNSIGNED_BYTE&&
(O=n.RGB8UI),w===n.UNSIGNED_SHORT&&(O=n.RGB16UI),w===n.UNSIGNED_INT&&(O=n.RGB32UI),w===n.BYTE&&(O=n.RGB8I),w===n.SHORT&&(O=n.RGB16I),w===n.INT&&(O=n.RGB32I)),
E===n.RGBA_INTEGER&&(w===n.UNSIGNED_BYTE&&(O=n.RGBA8UI),w===n.UNSIGNED_SHORT&&(O=n.RGBA16UI),w===n.UNSIGNED_INT&&(O=n.RGBA32UI),w===n.BYTE&&(O=n.RGBA8I),
w===n.SHORT&&(O=n.RGBA16I),w===n.INT&&(O=n.RGBA32I)),E===n.RGB&&w===n.UNSIGNED_INT_5_9_9_9_REV&&(O=n.RGB9_E5),E===n.RGBA){let A=U?Gl:ot.getTransfer(L);
w===n.FLOAT&&(O=n.RGBA32F),w===n.HALF_FLOAT&&(O=n.RGBA16F),w===n.UNSIGNED_BYTE&&(O=A===ft?n.SRGB8_ALPHA8:n.RGBA8),w===n.UNSIGNED_SHORT_4_4_4_4&&(O=n.RGBA4),
w===n.UNSIGNED_SHORT_5_5_5_1&&(O=n.RGB5_A1)}return O!==n.R16F&&O!==n.R32F&&O!==n.RG16F&&O!==n.RG32F&&O!==n.RGBA16F&&O!==n.RGBA32F||e.get("EXT_color_bu\
ffer_float"),O}function _(C,E){let w;return C?E===null||E===Wr||E===ka?w=n.DEPTH24_STENCIL8:E===_i?w=n.DEPTH32F_STENCIL8:E===Gs&&(w=n.DEPTH24_STENCIL8,
console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Wr||E===ka?w=n.DEPTH_COMPONENT24:
E===_i?w=n.DEPTH_COMPONENT32F:E===Gs&&(w=n.DEPTH_COMPONENT16),w}function b(C,E){return f(C)===!0||C.isFramebufferTexture&&C.minFilter!==Dn&&C.minFilter!==
ni?Math.log2(Math.max(E.width,E.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?E.mipmaps.
length:1}function M(C){let E=C.target;E.removeEventListener("dispose",M),(function(w){let L=i.get(w);if(L.__webglInit===void 0)return;let U=w.source,O=d.
get(U);if(O){let A=O[L.__cacheKey];A.usedTimes--,A.usedTimes===0&&T(w),Object.keys(O).length===0&&d.delete(U)}i.remove(w)})(E),E.isVideoTexture&&h.delete(
E)}function S(C){let E=C.target;E.removeEventListener("dispose",S),(function(w){let L=i.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),i.remove(w.
depthTexture)),w.isWebGLCubeRenderTarget)for(let O=0;O<6;O++){if(Array.isArray(L.__webglFramebuffer[O]))for(let A=0;A<L.__webglFramebuffer[O].length;A++)
n.deleteFramebuffer(L.__webglFramebuffer[O][A]);else n.deleteFramebuffer(L.__webglFramebuffer[O]);L.__webglDepthbuffer&&n.deleteRenderbuffer(L.__webglDepthbuffer[O])}else{
if(Array.isArray(L.__webglFramebuffer))for(let O=0;O<L.__webglFramebuffer.length;O++)n.deleteFramebuffer(L.__webglFramebuffer[O]);else n.deleteFramebuffer(
L.__webglFramebuffer);if(L.__webglDepthbuffer&&n.deleteRenderbuffer(L.__webglDepthbuffer),L.__webglMultisampledFramebuffer&&n.deleteFramebuffer(L.__webglMultisampledFramebuffer),
L.__webglColorRenderbuffer)for(let O=0;O<L.__webglColorRenderbuffer.length;O++)L.__webglColorRenderbuffer[O]&&n.deleteRenderbuffer(L.__webglColorRenderbuffer[O]);
L.__webglDepthRenderbuffer&&n.deleteRenderbuffer(L.__webglDepthRenderbuffer)}let U=w.textures;for(let O=0,A=U.length;O<A;O++){let B=i.get(U[O]);B.__webglTexture&&
(n.deleteTexture(B.__webglTexture),s.memory.textures--),i.remove(U[O])}i.remove(w)})(E)}function T(C){let E=i.get(C);n.deleteTexture(E.__webglTexture);
let w=C.source;delete d.get(w)[E.__cacheKey],s.memory.textures--}let R=0;function N(C,E){let w=i.get(C);if(C.isVideoTexture&&(function(L){let U=s.render.
frame;h.get(L)!==U&&(h.set(L,U),L.update())})(C),C.isRenderTargetTexture===!1&&C.version>0&&w.__version!==C.version){let L=C.image;if(L===null)console.
warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(L.complete!==!1)return void k(w,C,E);console.warn("THREE.WebGL\
Renderer: Texture marked for update but image is incomplete")}}t.bindTexture(n.TEXTURE_2D,w.__webglTexture,n.TEXTURE0+E)}let D={[lr]:n.REPEAT,[Fs]:n.CLAMP_TO_EDGE,
[Fh]:n.MIRRORED_REPEAT},I={[Dn]:n.NEAREST,[Jg]:n.NEAREST_MIPMAP_NEAREST,[Po]:n.NEAREST_MIPMAP_LINEAR,[ni]:n.LINEAR,[Qc]:n.LINEAR_MIPMAP_NEAREST,[Da]:n.
LINEAR_MIPMAP_LINEAR},F={[Kg]:n.NEVER,[r1]:n.ALWAYS,[$g]:n.LESS,[e1]:n.LEQUAL,[Qg]:n.EQUAL,[i1]:n.GEQUAL,[t1]:n.GREATER,[n1]:n.NOTEQUAL};function G(C,E){
if(E.type!==_i||e.has("OES_texture_float_linear")!==!1||E.magFilter!==ni&&E.magFilter!==Qc&&E.magFilter!==Po&&E.magFilter!==Da&&E.minFilter!==ni&&E.minFilter!==
Qc&&E.minFilter!==Po&&E.minFilter!==Da||console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_fl\
oat_linear not supported on this device."),n.texParameteri(C,n.TEXTURE_WRAP_S,D[E.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,D[E.wrapT]),C!==n.TEXTURE_3D&&
C!==n.TEXTURE_2D_ARRAY||n.texParameteri(C,n.TEXTURE_WRAP_R,D[E.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,I[E.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,
I[E.minFilter]),E.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,F[E.compareFunction])),
e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Dn||E.minFilter!==Po&&E.minFilter!==Da||E.type===_i&&e.has("OES_texture_float_linear")===
!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let w=e.get("EXT_texture_filter_anisotropic");n.texParameterf(C,w.TEXTURE_MAX_ANISOTROPY_EXT,
Math.min(E.anisotropy,r.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function W(C,E){let w=!1;C.__webglInit===void 0&&(C.__webglInit=
!0,E.addEventListener("dispose",M));let L=E.source,U=d.get(L);U===void 0&&(U={},d.set(L,U));let O=(function(A){let B=[];return B.push(A.wrapS),B.push(
A.wrapT),B.push(A.wrapR||0),B.push(A.magFilter),B.push(A.minFilter),B.push(A.anisotropy),B.push(A.internalFormat),B.push(A.format),B.push(A.type),B.push(
A.generateMipmaps),B.push(A.premultiplyAlpha),B.push(A.flipY),B.push(A.unpackAlignment),B.push(A.colorSpace),B.join()})(E);if(O!==C.__cacheKey){U[O]===
void 0&&(U[O]={texture:n.createTexture(),usedTimes:0},s.memory.textures++,w=!0),U[O].usedTimes++;let A=U[C.__cacheKey];A!==void 0&&(U[C.__cacheKey].usedTimes--,
A.usedTimes===0&&T(E)),C.__cacheKey=O,C.__webglTexture=U[O].texture}return w}function k(C,E,w){let L=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&
(L=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(L=n.TEXTURE_3D);let U=W(C,E),O=E.source;t.bindTexture(L,C.__webglTexture,n.TEXTURE0+w);let A=i.get(O);if(O.
version!==A.__version||U===!0){t.activeTexture(n.TEXTURE0+w);let B=ot.getPrimaries(ot.workingColorSpace),j=E.colorSpace===Ua?null:ot.getPrimaries(E.colorSpace),
se=E.colorSpace===Ua||B===j?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,
E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);let Y=g(E.image,!1,r.maxTextureSize);
Y=ue(E,Y);let re=a.convert(E.format,E.colorSpace),oe=a.convert(E.type),pe,Ae=y(E.internalFormat,re,oe,E.colorSpace,E.isVideoTexture);G(L,E);let _e=E.mipmaps,
Ue=E.isVideoTexture!==!0,He=A.__version===void 0||U===!0,ye=O.dataReady,Ce=b(E,Y);if(E.isDepthTexture)Ae=_(E.format===Va,E.type),He&&(Ue?t.texStorage2D(
n.TEXTURE_2D,1,Ae,Y.width,Y.height):t.texImage2D(n.TEXTURE_2D,0,Ae,Y.width,Y.height,0,re,oe,null));else if(E.isDataTexture)if(_e.length>0){Ue&&He&&t.texStorage2D(
n.TEXTURE_2D,Ce,Ae,_e[0].width,_e[0].height);for(let Se=0,Fe=_e.length;Se<Fe;Se++)pe=_e[Se],Ue?ye&&t.texSubImage2D(n.TEXTURE_2D,Se,0,0,pe.width,pe.height,
re,oe,pe.data):t.texImage2D(n.TEXTURE_2D,Se,Ae,pe.width,pe.height,0,re,oe,pe.data);E.generateMipmaps=!1}else Ue?(He&&t.texStorage2D(n.TEXTURE_2D,Ce,Ae,
Y.width,Y.height),ye&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Y.width,Y.height,re,oe,Y.data)):t.texImage2D(n.TEXTURE_2D,0,Ae,Y.width,Y.height,0,re,oe,Y.data);else if(E.
isCompressedTexture)if(E.isCompressedArrayTexture){Ue&&He&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ce,Ae,_e[0].width,_e[0].height,Y.depth);for(let Se=0,Fe=_e.
length;Se<Fe;Se++)if(pe=_e[Se],E.format!==Mi)if(re!==null)if(Ue){if(ye)if(E.layerUpdates.size>0){let qe=wf(pe.width,pe.height,E.format,E.type);for(let Je of E.
layerUpdates){let le=pe.data.subarray(Je*qe/pe.data.BYTES_PER_ELEMENT,(Je+1)*qe/pe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,
Se,0,0,Je,pe.width,pe.height,1,re,le)}E.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Se,0,0,0,pe.width,pe.height,Y.depth,re,pe.
data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Se,Ae,pe.width,pe.height,Y.depth,0,pe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt t\
o load unsupported compressed texture format in .uploadTexture()");else Ue?ye&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,Se,0,0,0,pe.width,pe.height,Y.depth,
re,oe,pe.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Se,Ae,pe.width,pe.height,Y.depth,0,re,oe,pe.data)}else{Ue&&He&&t.texStorage2D(n.TEXTURE_2D,Ce,Ae,_e[0].
width,_e[0].height);for(let Se=0,Fe=_e.length;Se<Fe;Se++)pe=_e[Se],E.format!==Mi?re!==null?Ue?ye&&t.compressedTexSubImage2D(n.TEXTURE_2D,Se,0,0,pe.width,
pe.height,re,pe.data):t.compressedTexImage2D(n.TEXTURE_2D,Se,Ae,pe.width,pe.height,0,pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsup\
ported compressed texture format in .uploadTexture()"):Ue?ye&&t.texSubImage2D(n.TEXTURE_2D,Se,0,0,pe.width,pe.height,re,oe,pe.data):t.texImage2D(n.TEXTURE_2D,
Se,Ae,pe.width,pe.height,0,re,oe,pe.data)}else if(E.isDataArrayTexture)if(Ue){if(He&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ce,Ae,Y.width,Y.height,Y.depth),
ye)if(E.layerUpdates.size>0){let Se=wf(Y.width,Y.height,E.format,E.type);for(let Fe of E.layerUpdates){let qe=Y.data.subarray(Fe*Se/Y.data.BYTES_PER_ELEMENT,
(Fe+1)*Se/Y.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Fe,Y.width,Y.height,1,re,oe,qe)}E.clearLayerUpdates()}else t.texSubImage3D(
n.TEXTURE_2D_ARRAY,0,0,0,0,Y.width,Y.height,Y.depth,re,oe,Y.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ae,Y.width,Y.height,Y.depth,0,re,oe,Y.data);else if(E.
isData3DTexture)Ue?(He&&t.texStorage3D(n.TEXTURE_3D,Ce,Ae,Y.width,Y.height,Y.depth),ye&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Y.width,Y.height,Y.depth,
re,oe,Y.data)):t.texImage3D(n.TEXTURE_3D,0,Ae,Y.width,Y.height,Y.depth,0,re,oe,Y.data);else if(E.isFramebufferTexture){if(He)if(Ue)t.texStorage2D(n.TEXTURE_2D,
Ce,Ae,Y.width,Y.height);else{let Se=Y.width,Fe=Y.height;for(let qe=0;qe<Ce;qe++)t.texImage2D(n.TEXTURE_2D,qe,Ae,Se,Fe,0,re,oe,null),Se>>=1,Fe>>=1}}else if(_e.
length>0){if(Ue&&He){let Se=ce(_e[0]);t.texStorage2D(n.TEXTURE_2D,Ce,Ae,Se.width,Se.height)}for(let Se=0,Fe=_e.length;Se<Fe;Se++)pe=_e[Se],Ue?ye&&t.texSubImage2D(
n.TEXTURE_2D,Se,0,0,re,oe,pe):t.texImage2D(n.TEXTURE_2D,Se,Ae,re,oe,pe);E.generateMipmaps=!1}else if(Ue){if(He){let Se=ce(Y);t.texStorage2D(n.TEXTURE_2D,
Ce,Ae,Se.width,Se.height)}ye&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,re,oe,Y)}else t.texImage2D(n.TEXTURE_2D,0,Ae,re,oe,Y);f(E)&&v(L),A.__version=O.version,
E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function J(C,E,w,L,U,O){let A=a.convert(w.format,w.colorSpace),B=a.convert(w.type),j=y(w.internalFormat,
A,B,w.colorSpace),se=i.get(E),Y=i.get(w);if(Y.__renderTarget=E,!se.__hasExternalTextures){let re=Math.max(1,E.width>>O),oe=Math.max(1,E.height>>O);U===
n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?t.texImage3D(U,O,j,re,oe,E.depth,0,A,B,null):t.texImage2D(U,O,j,re,oe,0,A,B,null)}t.bindFramebuffer(n.FRAMEBUFFER,
C),Q(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,L,U,Y.__webglTexture,0,V(E)):(U===n.TEXTURE_2D||U>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&U<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&
n.framebufferTexture2D(n.FRAMEBUFFER,L,U,Y.__webglTexture,O),t.bindFramebuffer(n.FRAMEBUFFER,null)}function X(C,E,w){if(n.bindRenderbuffer(n.RENDERBUFFER,
C),E.depthBuffer){let L=E.depthTexture,U=L&&L.isDepthTexture?L.type:null,O=_(E.stencilBuffer,U),A=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,
B=V(E);Q(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,B,O,E.width,E.height):w?n.renderbufferStorageMultisample(n.RENDERBUFFER,B,O,E.width,E.height):
n.renderbufferStorage(n.RENDERBUFFER,O,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,A,n.RENDERBUFFER,C)}else{let L=E.textures;for(let U=0;U<
L.length;U++){let O=L[U],A=a.convert(O.format,O.colorSpace),B=a.convert(O.type),j=y(O.internalFormat,A,B,O.colorSpace),se=V(E);w&&Q(E)===!1?n.renderbufferStorageMultisample(
n.RENDERBUFFER,se,j,E.width,E.height):Q(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,se,j,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,
j,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function he(C){let E=i.get(C),w=C.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==
C.depthTexture){let L=C.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),L){let U=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,
L.removeEventListener("dispose",U)};L.addEventListener("dispose",U),E.__depthDisposeCallback=U}E.__boundDepthTexture=L}if(C.depthTexture&&!E.__autoAllocateDepthBuffer){
if(w)throw new Error("target.depthTexture not supported in Cube render targets");(function(L,U){if(U&&U.isWebGLCubeRenderTarget)throw new Error("Depth\
 Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,L),!U.depthTexture||!U.depthTexture.isDepthTexture)throw new Error(
"renderTarget.depthTexture must be an instance of THREE.DepthTexture");let O=i.get(U.depthTexture);O.__renderTarget=U,O.__webglTexture&&U.depthTexture.
image.width===U.width&&U.depthTexture.image.height===U.height||(U.depthTexture.image.width=U.width,U.depthTexture.image.height=U.height,U.depthTexture.
needsUpdate=!0),N(U.depthTexture,0);let A=O.__webglTexture,B=V(U);if(U.depthTexture.format===ks)Q(U)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,
n.DEPTH_ATTACHMENT,n.TEXTURE_2D,A,0,B):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,A,0);else{if(U.depthTexture.format!==Va)throw new Error(
"Unknown depthTexture format");Q(U)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,A,0,B):n.framebufferTexture2D(
n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,A,0)}})(E.__webglFramebuffer,C)}else if(w){E.__webglDepthbuffer=[];for(let L=0;L<6;L++)if(t.bindFramebuffer(
n.FRAMEBUFFER,E.__webglFramebuffer[L]),E.__webglDepthbuffer[L]===void 0)E.__webglDepthbuffer[L]=n.createRenderbuffer(),X(E.__webglDepthbuffer[L],C,!1);else{
let U=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,O=E.__webglDepthbuffer[L];n.bindRenderbuffer(n.RENDERBUFFER,O),n.framebufferRenderbuffer(
n.FRAMEBUFFER,U,n.RENDERBUFFER,O)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.
createRenderbuffer(),X(E.__webglDepthbuffer,C,!1);else{let L=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,U=E.__webglDepthbuffer;n.bindRenderbuffer(
n.RENDERBUFFER,U),n.framebufferRenderbuffer(n.FRAMEBUFFER,L,n.RENDERBUFFER,U)}t.bindFramebuffer(n.FRAMEBUFFER,null)}let ne=[],q=[];function V(C){return Math.
min(r.maxSamples,C.samples)}function Q(C){let E=i.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==
!1}function ue(C,E){let w=C.colorSpace,L=C.format,U=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||w!==mr&&w!==Ua&&(ot.getTransfer(w)===
ft?L===Mi&&U===Si||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLT\
extures: Unsupported texture color space:",w)),E}function ce(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||
C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=
C.width,c.height=C.height),c}this.allocateTextureUnit=function(){let C=R;return C>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+
" texture units while this GPU supports only "+r.maxTextures),R+=1,C},this.resetTextureUnits=function(){R=0},this.setTexture2D=N,this.setTexture2DArray=
function(C,E){let w=i.get(C);C.version>0&&w.__version!==C.version?k(w,C,E):t.bindTexture(n.TEXTURE_2D_ARRAY,w.__webglTexture,n.TEXTURE0+E)},this.setTexture3D=
function(C,E){let w=i.get(C);C.version>0&&w.__version!==C.version?k(w,C,E):t.bindTexture(n.TEXTURE_3D,w.__webglTexture,n.TEXTURE0+E)},this.setTextureCube=
function(C,E){let w=i.get(C);C.version>0&&w.__version!==C.version?(function(L,U,O){if(U.image.length!==6)return;let A=W(L,U),B=U.source;t.bindTexture(
n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+O);let j=i.get(B);if(B.version!==j.__version||A===!0){t.activeTexture(n.TEXTURE0+O);let se=ot.getPrimaries(
ot.workingColorSpace),Y=U.colorSpace===Ua?null:ot.getPrimaries(U.colorSpace),re=U.colorSpace===Ua||se===Y?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(
n.UNPACK_FLIP_Y_WEBGL,U.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,U.unpackAlignment),
n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,re);let oe=U.isCompressedTexture||U.image[0].isCompressedTexture,pe=U.image[0]&&U.image[0].isDataTexture,
Ae=[];for(let le=0;le<6;le++)Ae[le]=oe||pe?pe?U.image[le].image:U.image[le]:g(U.image[le],!0,r.maxCubemapSize),Ae[le]=ue(U,Ae[le]);let _e=Ae[0],Ue=a.convert(
U.format,U.colorSpace),He=a.convert(U.type),ye=y(U.internalFormat,Ue,He,U.colorSpace),Ce=U.isVideoTexture!==!0,Se=j.__version===void 0||A===!0,Fe=B.dataReady,
qe,Je=b(U,_e);if(G(n.TEXTURE_CUBE_MAP,U),oe){Ce&&Se&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Je,ye,_e.width,_e.height);for(let le=0;le<6;le++){qe=Ae[le].mipmaps;
for(let Be=0;Be<qe.length;Be++){let Ne=qe[Be];U.format!==Mi?Ue!==null?Ce?Fe&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,Be,0,0,Ne.width,
Ne.height,Ue,Ne.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,Be,ye,Ne.width,Ne.height,0,Ne.data):console.warn("THREE.WebGLRenderer: A\
ttempt to load unsupported compressed texture format in .setTextureCube()"):Ce?Fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,Be,0,0,Ne.width,Ne.
height,Ue,He,Ne.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,Be,ye,Ne.width,Ne.height,0,Ue,He,Ne.data)}}}else{if(qe=U.mipmaps,Ce&&Se){qe.length>
0&&Je++;let le=ce(Ae[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Je,ye,le.width,le.height)}for(let le=0;le<6;le++)if(pe){Ce?Fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+
le,0,0,0,Ae[le].width,Ae[le].height,Ue,He,Ae[le].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,ye,Ae[le].width,Ae[le].height,0,Ue,He,Ae[le].data);
for(let Be=0;Be<qe.length;Be++){let Ne=qe[Be].image[le].image;Ce?Fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,Be+1,0,0,Ne.width,Ne.height,Ue,He,
Ne.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,Be+1,ye,Ne.width,Ne.height,0,Ue,He,Ne.data)}}else{Ce?Fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+
le,0,0,0,Ue,He,Ae[le]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,ye,Ue,He,Ae[le]);for(let Be=0;Be<qe.length;Be++){let Ne=qe[Be];Ce?Fe&&t.texSubImage2D(
n.TEXTURE_CUBE_MAP_POSITIVE_X+le,Be+1,0,0,Ue,He,Ne.image[le]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,Be+1,ye,Ue,He,Ne.image[le])}}}f(U)&&v(n.TEXTURE_CUBE_MAP),
j.__version=B.version,U.onUpdate&&U.onUpdate(U)}L.__version=U.version})(w,C,E):t.bindTexture(n.TEXTURE_CUBE_MAP,w.__webglTexture,n.TEXTURE0+E)},this.rebindTextures=
function(C,E,w){let L=i.get(C);E!==void 0&&J(L.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),w!==void 0&&he(C)},this.setupRenderTarget=
function(C){let E=C.texture,w=i.get(C),L=i.get(E);C.addEventListener("dispose",S);let U=C.textures,O=C.isWebGLCubeRenderTarget===!0,A=U.length>1;if(A||
(L.__webglTexture===void 0&&(L.__webglTexture=n.createTexture()),L.__version=E.version,s.memory.textures++),O){w.__webglFramebuffer=[];for(let B=0;B<6;B++)
if(E.mipmaps&&E.mipmaps.length>0){w.__webglFramebuffer[B]=[];for(let j=0;j<E.mipmaps.length;j++)w.__webglFramebuffer[B][j]=n.createFramebuffer()}else w.
__webglFramebuffer[B]=n.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){w.__webglFramebuffer=[];for(let B=0;B<E.mipmaps.length;B++)w.__webglFramebuffer[B]=
n.createFramebuffer()}else w.__webglFramebuffer=n.createFramebuffer();if(A)for(let B=0,j=U.length;B<j;B++){let se=i.get(U[B]);se.__webglTexture===void 0&&
(se.__webglTexture=n.createTexture(),s.memory.textures++)}if(C.samples>0&&Q(C)===!1){w.__webglMultisampledFramebuffer=n.createFramebuffer(),w.__webglColorRenderbuffer=
[],t.bindFramebuffer(n.FRAMEBUFFER,w.__webglMultisampledFramebuffer);for(let B=0;B<U.length;B++){let j=U[B];w.__webglColorRenderbuffer[B]=n.createRenderbuffer(),
n.bindRenderbuffer(n.RENDERBUFFER,w.__webglColorRenderbuffer[B]);let se=a.convert(j.format,j.colorSpace),Y=a.convert(j.type),re=y(j.internalFormat,se,
Y,j.colorSpace,C.isXRRenderTarget===!0),oe=V(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,oe,re,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,
n.COLOR_ATTACHMENT0+B,n.RENDERBUFFER,w.__webglColorRenderbuffer[B])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(w.__webglDepthRenderbuffer=
n.createRenderbuffer(),X(w.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(O){t.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture),
G(n.TEXTURE_CUBE_MAP,E);for(let B=0;B<6;B++)if(E.mipmaps&&E.mipmaps.length>0)for(let j=0;j<E.mipmaps.length;j++)J(w.__webglFramebuffer[B][j],C,E,n.COLOR_ATTACHMENT0,
n.TEXTURE_CUBE_MAP_POSITIVE_X+B,j);else J(w.__webglFramebuffer[B],C,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+B,0);f(E)&&v(n.TEXTURE_CUBE_MAP),
t.unbindTexture()}else if(A){for(let B=0,j=U.length;B<j;B++){let se=U[B],Y=i.get(se);t.bindTexture(n.TEXTURE_2D,Y.__webglTexture),G(n.TEXTURE_2D,se),J(
w.__webglFramebuffer,C,se,n.COLOR_ATTACHMENT0+B,n.TEXTURE_2D,0),f(se)&&v(n.TEXTURE_2D)}t.unbindTexture()}else{let B=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||
C.isWebGLArrayRenderTarget)&&(B=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(B,L.__webglTexture),G(B,E),E.mipmaps&&E.mipmaps.
length>0)for(let j=0;j<E.mipmaps.length;j++)J(w.__webglFramebuffer[j],C,E,n.COLOR_ATTACHMENT0,B,j);else J(w.__webglFramebuffer,C,E,n.COLOR_ATTACHMENT0,
B,0);f(E)&&v(B),t.unbindTexture()}C.depthBuffer&&he(C)},this.updateRenderTargetMipmap=function(C){let E=C.textures;for(let w=0,L=E.length;w<L;w++){let U=E[w];
if(f(U)){let O=x(C),A=i.get(U).__webglTexture;t.bindTexture(O,A),v(O),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(C){if(C.samples>
0){if(Q(C)===!1){let E=C.textures,w=C.width,L=C.height,U=n.COLOR_BUFFER_BIT,O=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,A=i.get(C),
B=E.length>1;if(B)for(let j=0;j<E.length;j++)t.bindFramebuffer(n.FRAMEBUFFER,A.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,
n.COLOR_ATTACHMENT0+j,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+
j,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,A.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,A.__webglFramebuffer);
for(let j=0;j<E.length;j++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(U|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(U|=n.STENCIL_BUFFER_BIT)),
B){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,A.__webglColorRenderbuffer[j]);let se=i.get(E[j]).__webglTexture;n.
framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,se,0)}n.blitFramebuffer(0,0,w,L,0,0,w,L,U,n.NEAREST),l===!0&&(ne.length=0,q.length=
0,ne.push(n.COLOR_ATTACHMENT0+j),C.depthBuffer&&C.resolveDepthBuffer===!1&&(ne.push(O),q.push(O),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,q)),n.invalidateFramebuffer(
n.READ_FRAMEBUFFER,ne))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),B)for(let j=0;j<E.length;j++){t.bindFramebuffer(
n.FRAMEBUFFER,A.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+j,n.RENDERBUFFER,A.__webglColorRenderbuffer[j]);
let se=i.get(E[j]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+
j,n.TEXTURE_2D,se,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,A.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){let E=C.
stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}},this.setupDepthRenderbuffer=he,this.setupFrameBufferTexture=
J,this.useMultisampledRTT=Q}function jv(n,e){return{convert:function(t,i=""){let r,a=ot.getTransfer(i);if(t===Si)return n.UNSIGNED_BYTE;if(t===ad)return n.
UNSIGNED_SHORT_4_4_4_4;if(t===sd)return n.UNSIGNED_SHORT_5_5_5_1;if(t===Hf)return n.UNSIGNED_INT_5_9_9_9_REV;if(t===kf)return n.BYTE;if(t===Vf)return n.
SHORT;if(t===Gs)return n.UNSIGNED_SHORT;if(t===rd)return n.INT;if(t===Wr)return n.UNSIGNED_INT;if(t===_i)return n.FLOAT;if(t===fr)return n.HALF_FLOAT;
if(t===Xf)return n.ALPHA;if(t===Wf)return n.RGB;if(t===Mi)return n.RGBA;if(t===jf)return n.LUMINANCE;if(t===qf)return n.LUMINANCE_ALPHA;if(t===ks)return n.
DEPTH_COMPONENT;if(t===Va)return n.DEPTH_STENCIL;if(t===od)return n.RED;if(t===ld)return n.RED_INTEGER;if(t===Yf)return n.RG;if(t===cd)return n.RG_INTEGER;
if(t===hd)return n.RGBA_INTEGER;if(t===ll||t===cl||t===hl||t===ul)if(a===ft){if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r===null)return null;if(t===
ll)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===cl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===hl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;
if(t===ul)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(r=e.get("WEBGL_compressed_texture_s3tc"),r===null)return null;if(t===ll)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;
if(t===cl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===hl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===ul)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(t===
Gh||t===kh||t===Vh||t===Hh){if(r=e.get("WEBGL_compressed_texture_pvrtc"),r===null)return null;if(t===Gh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===
kh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===Vh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===Hh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(t===
Xh||t===Wh||t===jh){if(r=e.get("WEBGL_compressed_texture_etc"),r===null)return null;if(t===Xh||t===Wh)return a===ft?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;
if(t===jh)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}if(t===qh||t===Yh||t===Zh||t===Jh||t===Kh||t===$h||t===Qh||t===
eu||t===tu||t===nu||t===iu||t===ru||t===au||t===su){if(r=e.get("WEBGL_compressed_texture_astc"),r===null)return null;if(t===qh)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:
r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===Yh)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===Zh)return a===ft?r.
COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(t===Jh)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;
if(t===Kh)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===$h)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:
r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===Qh)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===eu)return a===ft?r.
COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(t===tu)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;
if(t===nu)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===iu)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:
r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===ru)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===au)return a===
ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(t===su)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}
if(t===dl||t===ou||t===lu){if(r=e.get("EXT_texture_compression_bptc"),r===null)return null;if(t===dl)return a===ft?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:
r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===ou)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===lu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(t===
Zf||t===cu||t===hu||t===uu){if(r=e.get("EXT_texture_compression_rgtc"),r===null)return null;if(t===dl)return r.COMPRESSED_RED_RGTC1_EXT;if(t===cu)return r.
COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===hu)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===uu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return t===
ka?n.UNSIGNED_INT_24_8:n[t]!==void 0?n[t]:null}}}var Cu=class extends vn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},_t=class extends $t{constructor(){
super(),this.isGroup=!0,this.type="Group"}},qv={type:"move"},Ns=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){
return this._hand===null&&(this._hand=new _t,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),
this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _t,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this.
_targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this.
_targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _t,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=
!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(e){return this._targetRay!==
null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&
e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){
return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),
this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,a=null,s=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!==
"visible-blurred"){if(c&&e.hand){s=!0;for(let g of e.hand.values()){let f=t.getJointPose(g,i),v=this._getHandJoint(c,g);f!==null&&(v.matrix.fromArray(
f.transform.matrix),v.matrix.decompose(v.position,v.rotation,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=f.radius),v.visible=f!==null}let h=c.joints["\
index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,m=.005;c.inputState.pinching&&d>p+m?(c.inputState.pinching=!1,this.
dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"\
pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(l.matrix.fromArray(a.transform.matrix),
l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):
l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=t.
getPose(e.targetRaySpace,i),r===null&&a!==null&&(r=a),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),
o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?
(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(qv)))}return o!==null&&(o.visible=r!==null),
l!==null&&(l.visible=a!==null),c!==null&&(c.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new _t;i.matrixAutoUpdate=
!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Ru=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=
0,this.depthFar=0}init(e,t,i){if(this.texture===null){let r=new Tn;e.properties.get(r).__webglTexture=t.texture,t.depthNear==i.depthNear&&t.depthFar==
i.depthFar||(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].
viewport,i=new xn({vertexShader:`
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

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ve(new rt(20,20),i)}return this.mesh}reset(){
this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Pu=class extends cr{constructor(e,t){super();let i=this,r=null,a=1,s=null,o="\
local-floor",l=1,c=null,h=null,u=null,d=null,p=null,m=null,g=new Ru,f=t.getContextAttributes(),v=null,x=null,y=[],_=[],b=new ae,M=null,S=new vn;S.viewport=
new gt;let T=new vn;T.viewport=new gt;let R=[S,T],N=new Cu,D=null,I=null;function F(q){let V=_.indexOf(q.inputSource);if(V===-1)return;let Q=y[V];Q!==
void 0&&(Q.update(q.inputSource,q.frame,c||s),Q.dispatchEvent({type:q.type,data:q.inputSource}))}function G(){r.removeEventListener("select",F),r.removeEventListener(
"selectstart",F),r.removeEventListener("selectend",F),r.removeEventListener("squeeze",F),r.removeEventListener("squeezestart",F),r.removeEventListener(
"squeezeend",F),r.removeEventListener("end",G),r.removeEventListener("inputsourceschange",W);for(let q=0;q<y.length;q++){let V=_[q];V!==null&&(_[q]=null,
y[q].disconnect(V))}D=null,I=null,g.reset(),e.setRenderTarget(v),p=null,d=null,u=null,r=null,x=null,ne.stop(),i.isPresenting=!1,e.setPixelRatio(M),e.setSize(
b.width,b.height,!1),i.dispatchEvent({type:"sessionend"})}function W(q){for(let V=0;V<q.removed.length;V++){let Q=q.removed[V],ue=_.indexOf(Q);ue>=0&&
(_[ue]=null,y[ue].disconnect(Q))}for(let V=0;V<q.added.length;V++){let Q=q.added[V],ue=_.indexOf(Q);if(ue===-1){for(let C=0;C<y.length;C++){if(C>=_.length){
_.push(Q),ue=C;break}if(_[C]===null){_[C]=Q,ue=C;break}}if(ue===-1)break}let ce=y[ue];ce&&ce.connect(Q)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.
isPresenting=!1,this.getController=function(q){let V=y[q];return V===void 0&&(V=new Ns,y[q]=V),V.getTargetRaySpace()},this.getControllerGrip=function(q){
let V=y[q];return V===void 0&&(V=new Ns,y[q]=V),V.getGripSpace()},this.getHand=function(q){let V=y[q];return V===void 0&&(V=new Ns,y[q]=V),V.getHandSpace()},
this.setFramebufferScaleFactor=function(q){a=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting\
.")},this.setReferenceSpaceType=function(q){o=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presen\
ting.")},this.getReferenceSpace=function(){return c||s},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return d!==null?d:p},this.
getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(q){if(r=q,r!==null){
if(v=e.getRenderTarget(),r.addEventListener("select",F),r.addEventListener("selectstart",F),r.addEventListener("selectend",F),r.addEventListener("sque\
eze",F),r.addEventListener("squeezestart",F),r.addEventListener("squeezeend",F),r.addEventListener("end",G),r.addEventListener("inputsourceschange",W),
f.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(b),r.renderState.layers===void 0){let V={antialias:f.antialias,alpha:!0,
depth:f.depth,stencil:f.stencil,framebufferScaleFactor:a};p=new XRWebGLLayer(r,t,V),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.
framebufferWidth,p.framebufferHeight,!1),x=new Nn(p.framebufferWidth,p.framebufferHeight,{format:Mi,type:Si,colorSpace:e.outputColorSpace,stencilBuffer:f.
stencil})}else{let V=null,Q=null,ue=null;f.depth&&(ue=f.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,V=f.stencil?Va:ks,Q=f.stencil?ka:Wr);let ce={colorFormat:t.
RGBA8,depthFormat:ue,scaleFactor:a};u=new XRWebGLBinding(r,t),d=u.createProjectionLayer(ce),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(
d.textureWidth,d.textureHeight,!1),x=new Nn(d.textureWidth,d.textureHeight,{format:Mi,type:Si,depthTexture:new Sl(d.textureWidth,d.textureHeight,Q,void 0,
void 0,void 0,void 0,void 0,void 0,V),stencilBuffer:f.stencil,colorSpace:e.outputColorSpace,samples:f.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===
!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,s=await r.requestReferenceSpace(o),ne.setContext(r),ne.start(),i.isPresenting=!0,i.dispatchEvent(
{type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};
let k=new P,J=new P;function X(q,V){V===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(V.matrixWorld,q.matrix),q.matrixWorldInverse.
copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(r===null)return;let V=q.near,Q=q.far;g.texture!==null&&(g.depthNear>0&&(V=g.depthNear),g.
depthFar>0&&(Q=g.depthFar)),N.near=T.near=S.near=V,N.far=T.far=S.far=Q,D===N.near&&I===N.far||(r.updateRenderState({depthNear:N.near,depthFar:N.far}),
D=N.near,I=N.far),S.layers.mask=2|q.layers.mask,T.layers.mask=4|q.layers.mask,N.layers.mask=S.layers.mask|T.layers.mask;let ue=q.parent,ce=N.cameras;X(
N,ue);for(let C=0;C<ce.length;C++)X(ce[C],ue);ce.length===2?(function(C,E,w){k.setFromMatrixPosition(E.matrixWorld),J.setFromMatrixPosition(w.matrixWorld);
let L=k.distanceTo(J),U=E.projectionMatrix.elements,O=w.projectionMatrix.elements,A=U[14]/(U[10]-1),B=U[14]/(U[10]+1),j=(U[9]+1)/U[5],se=(U[9]-1)/U[5],
Y=(U[8]-1)/U[0],re=(O[8]+1)/O[0],oe=A*Y,pe=A*re,Ae=L/(-Y+re),_e=Ae*-Y;if(E.matrixWorld.decompose(C.position,C.quaternion,C.scale),C.translateX(_e),C.translateZ(
Ae),C.matrixWorld.compose(C.position,C.quaternion,C.scale),C.matrixWorldInverse.copy(C.matrixWorld).invert(),U[10]===-1)C.projectionMatrix.copy(E.projectionMatrix),
C.projectionMatrixInverse.copy(E.projectionMatrixInverse);else{let Ue=A+Ae,He=B+Ae,ye=oe-_e,Ce=pe+(L-_e),Se=j*B/He*Ue,Fe=se*B/He*Ue;C.projectionMatrix.
makePerspective(ye,Ce,Se,Fe,Ue,He),C.projectionMatrixInverse.copy(C.projectionMatrix).invert()}})(N,S,T):N.projectionMatrix.copy(S.projectionMatrix),(function(C,E,w){
w===null?C.matrix.copy(E.matrixWorld):(C.matrix.copy(w.matrixWorld),C.matrix.invert(),C.matrix.multiply(E.matrixWorld)),C.matrix.decompose(C.position,
C.quaternion,C.scale),C.updateMatrixWorld(!0),C.projectionMatrix.copy(E.projectionMatrix),C.projectionMatrixInverse.copy(E.projectionMatrixInverse),C.
isPerspectiveCamera&&(C.fov=2*fu*Math.atan(1/C.projectionMatrix.elements[5]),C.zoom=1)})(q,N,ue)},this.getCamera=function(){return N},this.getFoveation=
function(){if(d!==null||p!==null)return l},this.setFoveation=function(q){l=q,d!==null&&(d.fixedFoveation=q),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=
q)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(N)};let he=null,ne=new nm;ne.setAnimationLoop(
(function(q,V){if(h=V.getViewerPose(c||s),m=V,h!==null){let Q=h.views;p!==null&&(e.setRenderTargetFramebuffer(x,p.framebuffer),e.setRenderTarget(x));let ue=!1;
Q.length!==N.cameras.length&&(N.cameras.length=0,ue=!0);for(let C=0;C<Q.length;C++){let E=Q[C],w=null;if(p!==null)w=p.getViewport(E);else{let U=u.getViewSubImage(
d,E);w=U.viewport,C===0&&(e.setRenderTargetTextures(x,U.colorTexture,d.ignoreDepthValues?void 0:U.depthStencilTexture),e.setRenderTarget(x))}let L=R[C];
L===void 0&&(L=new vn,L.layers.enable(C),L.viewport=new gt,R[C]=L),L.matrix.fromArray(E.transform.matrix),L.matrix.decompose(L.position,L.quaternion,L.
scale),L.projectionMatrix.fromArray(E.projectionMatrix),L.projectionMatrixInverse.copy(L.projectionMatrix).invert(),L.viewport.set(w.x,w.y,w.width,w.height),
C===0&&(N.matrix.copy(L.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),ue===!0&&N.cameras.push(L)}let ce=r.enabledFeatures;if(ce&&ce.includes(
"depth-sensing")){let C=u.getDepthInformation(Q[0]);C&&C.isValid&&C.texture&&g.init(e,C,r.renderState)}}for(let Q=0;Q<y.length;Q++){let ue=_[Q],ce=y[Q];
ue!==null&&ce!==void 0&&ce.update(ue,V,c||s)}he&&he(q,V),V.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:V}),m=null})),this.setAnimationLoop=
function(q){he=q},this.dispose=function(){}}},Gr=new Et,Yv=new Pe;function Zv(n,e){function t(r,a){r.matrixAutoUpdate===!0&&r.updateMatrix(),a.value.copy(
r.matrix)}function i(r,a){r.opacity.value=a.opacity,a.color&&r.diffuse.value.copy(a.color),a.emissive&&r.emissive.value.copy(a.emissive).multiplyScalar(
a.emissiveIntensity),a.map&&(r.map.value=a.map,t(a.map,r.mapTransform)),a.alphaMap&&(r.alphaMap.value=a.alphaMap,t(a.alphaMap,r.alphaMapTransform)),a.
bumpMap&&(r.bumpMap.value=a.bumpMap,t(a.bumpMap,r.bumpMapTransform),r.bumpScale.value=a.bumpScale,a.side===1&&(r.bumpScale.value*=-1)),a.normalMap&&(r.
normalMap.value=a.normalMap,t(a.normalMap,r.normalMapTransform),r.normalScale.value.copy(a.normalScale),a.side===1&&r.normalScale.value.negate()),a.displacementMap&&
(r.displacementMap.value=a.displacementMap,t(a.displacementMap,r.displacementMapTransform),r.displacementScale.value=a.displacementScale,r.displacementBias.
value=a.displacementBias),a.emissiveMap&&(r.emissiveMap.value=a.emissiveMap,t(a.emissiveMap,r.emissiveMapTransform)),a.specularMap&&(r.specularMap.value=
a.specularMap,t(a.specularMap,r.specularMapTransform)),a.alphaTest>0&&(r.alphaTest.value=a.alphaTest);let s=e.get(a),o=s.envMap,l=s.envMapRotation;o&&
(r.envMap.value=o,Gr.copy(l),Gr.x*=-1,Gr.y*=-1,Gr.z*=-1,o.isCubeTexture&&o.isRenderTargetTexture===!1&&(Gr.y*=-1,Gr.z*=-1),r.envMapRotation.value.setFromMatrix4(
Yv.makeRotationFromEuler(Gr)),r.flipEnvMap.value=o.isCubeTexture&&o.isRenderTargetTexture===!1?-1:1,r.reflectivity.value=a.reflectivity,r.ior.value=a.
ior,r.refractionRatio.value=a.refractionRatio),a.lightMap&&(r.lightMap.value=a.lightMap,r.lightMapIntensity.value=a.lightMapIntensity,t(a.lightMap,r.lightMapTransform)),
a.aoMap&&(r.aoMap.value=a.aoMap,r.aoMapIntensity.value=a.aoMapIntensity,t(a.aoMap,r.aoMapTransform))}return{refreshFogUniforms:function(r,a){a.color.getRGB(
r.fogColor.value,tm(n)),a.isFog?(r.fogNear.value=a.near,r.fogFar.value=a.far):a.isFogExp2&&(r.fogDensity.value=a.density)},refreshMaterialUniforms:function(r,a,s,o,l){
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
(function(c,h,u,d){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.size.value=h.size*u,c.scale.value=.5*d,h.map&&(c.map.value=h.map,t(h.map,
c.uvTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(r,a,s,o):
a.isSpriteMaterial?(function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.rotation.value=h.rotation,h.map&&(c.map.value=h.map,t(h.map,
c.mapTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(r,a):a.isShadowMaterial?
(r.color.value.copy(a.color),r.opacity.value=a.opacity):a.isShaderMaterial&&(a.uniformsNeedUpdate=!1)}}}function Jv(n,e,t,i){let r={},a={},s=[],o=n.getParameter(
n.MAX_UNIFORM_BUFFER_BINDINGS);function l(u,d,p,m){let g=u.value,f=d+"_"+p;if(m[f]===void 0)return m[f]=typeof g=="number"||typeof g=="boolean"?g:g.clone(),
!0;{let v=m[f];if(typeof g=="number"||typeof g=="boolean"){if(v!==g)return m[f]=g,!0}else if(v.equals(g)===!1)return v.copy(g),!0}return!1}function c(u){
let d={boundary:0,storage:0};return typeof u=="number"||typeof u=="boolean"?(d.boundary=4,d.storage=4):u.isVector2?(d.boundary=8,d.storage=8):u.isVector3||
u.isColor?(d.boundary=16,d.storage=12):u.isVector4?(d.boundary=16,d.storage=16):u.isMatrix3?(d.boundary=48,d.storage=48):u.isMatrix4?(d.boundary=64,d.
storage=64):u.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer:\
 Unsupported uniform value type.",u),d}function h(u){let d=u.target;d.removeEventListener("dispose",h);let p=s.indexOf(d.__bindingPointIndex);s.splice(
p,1),n.deleteBuffer(r[d.id]),delete r[d.id],delete a[d.id]}return{bind:function(u,d){let p=d.program;i.uniformBlockBinding(u,p)},update:function(u,d){
let p=r[u.id];p===void 0&&((function(f){let v=f.uniforms,x=0,y=16;for(let b=0,M=v.length;b<M;b++){let S=Array.isArray(v[b])?v[b]:[v[b]];for(let T=0,R=S.
length;T<R;T++){let N=S[T],D=Array.isArray(N.value)?N.value:[N.value];for(let I=0,F=D.length;I<F;I++){let G=c(D[I]),W=x%y,k=W%G.boundary,J=W+k;x+=k,J!==
0&&y-J<G.storage&&(x+=y-J),N.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=x,x+=G.storage}}}let _=x%y;_>0&&(x+=y-_),f.__size=
x,f.__cache={}})(u),p=(function(f){let v=(function(){for(let b=0;b<o;b++)if(s.indexOf(b)===-1)return s.push(b),b;return console.error("THREE.WebGLRend\
erer: Maximum number of simultaneously usable uniforms groups reached."),0})();f.__bindingPointIndex=v;let x=n.createBuffer(),y=f.__size,_=f.usage;return n.
bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,y,_),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,x),x})(u),r[u.
id]=p,u.addEventListener("dispose",h));let m=d.program;i.updateUBOMapping(u,m);let g=e.render.frame;a[u.id]!==g&&((function(f){let v=r[f.id],x=f.uniforms,
y=f.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let _=0,b=x.length;_<b;_++){let M=Array.isArray(x[_])?x[_]:[x[_]];for(let S=0,T=M.length;S<T;S++){let R=M[S];
if(l(R,_,S,y)===!0){let N=R.__offset,D=Array.isArray(R.value)?R.value:[R.value],I=0;for(let F=0;F<D.length;F++){let G=D[F],W=c(G);typeof G=="number"||
typeof G=="boolean"?(R.__data[0]=G,n.bufferSubData(n.UNIFORM_BUFFER,N+I,R.__data)):G.isMatrix3?(R.__data[0]=G.elements[0],R.__data[1]=G.elements[1],R.
__data[2]=G.elements[2],R.__data[3]=0,R.__data[4]=G.elements[3],R.__data[5]=G.elements[4],R.__data[6]=G.elements[5],R.__data[7]=0,R.__data[8]=G.elements[6],
R.__data[9]=G.elements[7],R.__data[10]=G.elements[8],R.__data[11]=0):(G.toArray(R.__data,I),I+=W.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(
n.UNIFORM_BUFFER,N,R.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)})(u),a[u.id]=g)},dispose:function(){for(let u in r)n.deleteBuffer(r[u]);s=[],r={},a=
{}}}}var Tl=class{constructor(e={}){let{canvas:t=s1(),context:i=null,depth:r=!0,stencil:a=!1,alpha:s=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,
powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e,p;if(this.isWebGLRenderer=!0,i!==null){if(typeof WebGLRenderingContext<
"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else
p=s;let m=new Uint32Array(4),g=new Int32Array(4),f=null,v=null,x=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=
!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.
_outputColorSpace=ln,this.toneMapping=0,this.toneMappingExposure=1;let _=this,b=!1,M=0,S=0,T=null,R=-1,N=null,D=new gt,I=new gt,F=null,G=new be(0),W=0,
k=t.width,J=t.height,X=1,he=null,ne=null,q=new gt(0,0,k,J),V=new gt(0,0,k,J),Q=!1,ue=new ja,ce=!1,C=!1,E=new Pe,w=new Pe,L=new P,U=new gt,O={background:null,
fog:null,environment:null,overrideMaterial:null,isScene:!0},A=!1;function B(){return T===null?X:1}let j,se,Y,re,oe,pe,Ae,_e,Ue,He,ye,Ce,Se,Fe,qe,Je,le,
Be,Ne,nt,Sn,Ot,Bt,en,Z=i;function gi(z,$){return t.getContext(z,$)}try{let z={alpha:!0,depth:r,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,
powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontex\
tlost",mp,!1),t.addEventListener("webglcontextrestored",gp,!1),t.addEventListener("webglcontextcreationerror",vp,!1),Z===null){let $="webgl2";if(Z=gi(
$,z),Z===null)throw gi($)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(z){
throw console.error("THREE.WebGLRenderer: "+z.message),z}function fa(){j=new I1(Z),j.init(),Ot=new jv(Z,j),se=new A1(Z,j,e,Ot),Y=new Xv(Z,j),se.reverseDepthBuffer&&
d&&Y.buffers.depth.setReversed(!0),re=new U1(Z),oe=new Uv,pe=new Wv(Z,j,Y,oe,se,Ot,re),Ae=new R1(_),_e=new P1(_),Ue=new b1(Z),Bt=new w1(Z,Ue),He=new z1(
Z,Ue,re,Bt),ye=new N1(Z,He,Ue,re),Ne=new D1(Z,se,pe),Je=new C1(oe),Ce=new Lv(_,Ae,_e,j,se,Bt,Je),Se=new Zv(_,oe),Fe=new Nv,qe=new kv(j),Be=new T1(_,Ae,
_e,Y,ye,p,l),le=new Vv(_,ye,se),en=new Jv(Z,re,se,Y),nt=new E1(Z,j,re),Sn=new L1(Z,j,re),re.programs=Ce.programs,_.capabilities=se,_.extensions=j,_.properties=
oe,_.renderLists=Fe,_.shadowMap=le,_.state=Y,_.info=re}fa();let St=new Pu(_,Z);function mp(z){z.preventDefault(),console.log("THREE.WebGLRenderer: Con\
text Lost."),b=!0}function gp(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let z=re.autoReset,$=le.enabled,ie=le.autoUpdate,de=le.needsUpdate,
ee=le.type;fa(),re.autoReset=z,le.enabled=$,le.autoUpdate=ie,le.needsUpdate=de,le.type=ee}function vp(z){console.error("THREE.WebGLRenderer: A WebGL c\
ontext could not be created. Reason: ",z.statusMessage)}function xp(z){let $=z.target;$.removeEventListener("dispose",xp),(function(ie){(function(de){
let ee=oe.get(de).programs;ee!==void 0&&(ee.forEach((function(me){Ce.releaseProgram(me)})),de.isShaderMaterial&&Ce.releaseShaderCache(de))})(ie),oe.remove(
ie)})($)}function yp(z,$,ie){z.transparent===!0&&z.side===2&&z.forceSinglePass===!1?(z.side=1,z.needsUpdate=!0,Ro(z,$,ie),z.side=0,z.needsUpdate=!0,Ro(
z,$,ie),z.side=2):Ro(z,$,ie)}this.xr=St,this.getContext=function(){return Z},this.getContextAttributes=function(){return Z.getContextAttributes()},this.
forceContextLoss=function(){let z=j.get("WEBGL_lose_context");z&&z.loseContext()},this.forceContextRestore=function(){let z=j.get("WEBGL_lose_context");
z&&z.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(z){z!==void 0&&(X=z,this.setSize(k,J,!1))},this.getSize=function(z){
return z.set(k,J)},this.setSize=function(z,$,ie=!0){St.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting\
."):(k=z,J=$,t.width=Math.floor(z*X),t.height=Math.floor($*X),ie===!0&&(t.style.width=z+"px",t.style.height=$+"px"),this.setViewport(0,0,z,$))},this.getDrawingBufferSize=
function(z){return z.set(k*X,J*X).floor()},this.setDrawingBufferSize=function(z,$,ie){k=z,J=$,X=ie,t.width=Math.floor(z*ie),t.height=Math.floor($*ie),
this.setViewport(0,0,z,$)},this.getCurrentViewport=function(z){return z.copy(D)},this.getViewport=function(z){return z.copy(q)},this.setViewport=function(z,$,ie,de){
z.isVector4?q.set(z.x,z.y,z.z,z.w):q.set(z,$,ie,de),Y.viewport(D.copy(q).multiplyScalar(X).round())},this.getScissor=function(z){return z.copy(V)},this.
setScissor=function(z,$,ie,de){z.isVector4?V.set(z.x,z.y,z.z,z.w):V.set(z,$,ie,de),Y.scissor(I.copy(V).multiplyScalar(X).round())},this.getScissorTest=
function(){return Q},this.setScissorTest=function(z){Y.setScissorTest(Q=z)},this.setOpaqueSort=function(z){he=z},this.setTransparentSort=function(z){ne=
z},this.getClearColor=function(z){return z.copy(Be.getClearColor())},this.setClearColor=function(){Be.setClearColor.apply(Be,arguments)},this.getClearAlpha=
function(){return Be.getClearAlpha()},this.setClearAlpha=function(){Be.setClearAlpha.apply(Be,arguments)},this.clear=function(z=!0,$=!0,ie=!0){let de=0;
if(z){let ee=!1;if(T!==null){let me=T.texture.format;ee=me===hd||me===cd||me===ld}if(ee){let me=T.texture.type,Ie=me===Si||me===Wr||me===Gs||me===ka||
me===ad||me===sd,De=Be.getClearColor(),Ge=Be.getClearAlpha(),Ke=De.r,Qe=De.g,Ve=De.b;Ie?(m[0]=Ke,m[1]=Qe,m[2]=Ve,m[3]=Ge,Z.clearBufferuiv(Z.COLOR,0,m)):
(g[0]=Ke,g[1]=Qe,g[2]=Ve,g[3]=Ge,Z.clearBufferiv(Z.COLOR,0,g))}else de|=Z.COLOR_BUFFER_BIT}$&&(de|=Z.DEPTH_BUFFER_BIT),ie&&(de|=Z.STENCIL_BUFFER_BIT,this.
state.buffers.stencil.setMask(4294967295)),Z.clear(de)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},
this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",mp,!1),t.removeEventListener("webg\
lcontextrestored",gp,!1),t.removeEventListener("webglcontextcreationerror",vp,!1),Fe.dispose(),qe.dispose(),oe.dispose(),Ae.dispose(),_e.dispose(),ye.
dispose(),Bt.dispose(),en.dispose(),Ce.dispose(),St.dispose(),St.removeEventListener("sessionstart",_p),St.removeEventListener("sessionend",Mp),zr.stop()},
this.renderBufferDirect=function(z,$,ie,de,ee,me){$===null&&($=O);let Ie=ee.isMesh&&ee.matrixWorld.determinant()<0,De=(function(st,fn,tn,tt,Ye){fn.isScene!==
!0&&(fn=O),pe.resetTextureUnits();let Jn=fn.fog,qc=tt.isMeshStandardMaterial?fn.environment:null,bs=T===null?_.outputColorSpace:T.isXRRenderTarget===!0?
T.texture.colorSpace:mr,ma=(tt.isMeshStandardMaterial?_e:Ae).get(tt.envMap||qc),Yc=tt.vertexColors===!0&&!!tn.attributes.color&&tn.attributes.color.itemSize===
4,Zc=!!tn.attributes.tangent&&(!!tt.normalMap||tt.anisotropy>0),Jc=!!tn.morphAttributes.position,er=!!tn.morphAttributes.normal,Sg=!!tn.morphAttributes.
color,Ap=0;tt.toneMapped&&(T!==null&&T.isXRRenderTarget!==!0||(Ap=_.toneMapping));let Cp=tn.morphAttributes.position||tn.morphAttributes.normal||tn.morphAttributes.
color,Tg=Cp!==void 0?Cp.length:0,at=oe.get(tt),wg=v.state.lights;if(ce===!0&&(C===!0||st!==N)){let Vn=st===N&&tt.id===R;Je.setState(tt,st,Vn)}let Kn=!1;
tt.version===at.__version?at.needsLights&&at.lightsStateVersion!==wg.state.version||at.outputColorSpace!==bs||Ye.isBatchedMesh&&at.batching===!1?Kn=!0:
Ye.isBatchedMesh||at.batching!==!0?Ye.isBatchedMesh&&at.batchingColor===!0&&Ye.colorTexture===null||Ye.isBatchedMesh&&at.batchingColor===!1&&Ye.colorTexture!==
null||Ye.isInstancedMesh&&at.instancing===!1?Kn=!0:Ye.isInstancedMesh||at.instancing!==!0?Ye.isSkinnedMesh&&at.skinning===!1?Kn=!0:Ye.isSkinnedMesh||at.
skinning!==!0?Ye.isInstancedMesh&&at.instancingColor===!0&&Ye.instanceColor===null||Ye.isInstancedMesh&&at.instancingColor===!1&&Ye.instanceColor!==null||
Ye.isInstancedMesh&&at.instancingMorph===!0&&Ye.morphTexture===null||Ye.isInstancedMesh&&at.instancingMorph===!1&&Ye.morphTexture!==null||at.envMap!==
ma||tt.fog===!0&&at.fog!==Jn?Kn=!0:at.numClippingPlanes===void 0||at.numClippingPlanes===Je.numPlanes&&at.numIntersection===Je.numIntersection?(at.vertexAlphas!==
Yc||at.vertexTangents!==Zc||at.morphTargets!==Jc||at.morphNormals!==er||at.morphColors!==Sg||at.toneMapping!==Ap||at.morphTargetsCount!==Tg)&&(Kn=!0):
Kn=!0:Kn=!0:Kn=!0:Kn=!0:(Kn=!0,at.__version=tt.version);let Lr=at.currentProgram;Kn===!0&&(Lr=Ro(tt,fn,Ye));let Rp=!1,Ss=!1,Kc=!1,Ft=Lr.getUniforms(),
tr=at.uniforms;if(Y.useProgram(Lr.program)&&(Rp=!0,Ss=!0,Kc=!0),tt.id!==R&&(R=tt.id,Ss=!0),Rp||N!==st){Y.buffers.depth.getReversed()?(E.copy(st.projectionMatrix),
(function(Ur){let Tt=Ur.elements;Tt[2]=.5*Tt[2]+.5*Tt[3],Tt[6]=.5*Tt[6]+.5*Tt[7],Tt[10]=.5*Tt[10]+.5*Tt[11],Tt[14]=.5*Tt[14]+.5*Tt[15]})(E),(function(Ur){
let Tt=Ur.elements;Tt[11]===-1?(Tt[10]=-Tt[10]-1,Tt[14]=-Tt[14]):(Tt[10]=-Tt[10],Tt[14]=1-Tt[14])})(E),Ft.setValue(Z,"projectionMatrix",E)):Ft.setValue(
Z,"projectionMatrix",st.projectionMatrix),Ft.setValue(Z,"viewMatrix",st.matrixWorldInverse);let Vn=Ft.map.cameraPosition;Vn!==void 0&&Vn.setValue(Z,L.
setFromMatrixPosition(st.matrixWorld)),se.logarithmicDepthBuffer&&Ft.setValue(Z,"logDepthBufFC",2/(Math.log(st.far+1)/Math.LN2)),(tt.isMeshPhongMaterial||
tt.isMeshToonMaterial||tt.isMeshLambertMaterial||tt.isMeshBasicMaterial||tt.isMeshStandardMaterial||tt.isShaderMaterial)&&Ft.setValue(Z,"isOrthographi\
c",st.isOrthographicCamera===!0),N!==st&&(N=st,Ss=!0,Kc=!0)}if(Ye.isSkinnedMesh){Ft.setOptional(Z,Ye,"bindMatrix"),Ft.setOptional(Z,Ye,"bindMatrixInve\
rse");let Vn=Ye.skeleton;Vn&&(Vn.boneTexture===null&&Vn.computeBoneTexture(),Ft.setValue(Z,"boneTexture",Vn.boneTexture,pe))}Ye.isBatchedMesh&&(Ft.setOptional(
Z,Ye,"batchingTexture"),Ft.setValue(Z,"batchingTexture",Ye._matricesTexture,pe),Ft.setOptional(Z,Ye,"batchingIdTexture"),Ft.setValue(Z,"batchingIdText\
ure",Ye._indirectTexture,pe),Ft.setOptional(Z,Ye,"batchingColorTexture"),Ye._colorsTexture!==null&&Ft.setValue(Z,"batchingColorTexture",Ye._colorsTexture,
pe));let $c=tn.morphAttributes;$c.position===void 0&&$c.normal===void 0&&$c.color===void 0||Ne.update(Ye,tn,Lr),(Ss||at.receiveShadow!==Ye.receiveShadow)&&
(at.receiveShadow=Ye.receiveShadow,Ft.setValue(Z,"receiveShadow",Ye.receiveShadow)),tt.isMeshGouraudMaterial&&tt.envMap!==null&&(tr.envMap.value=ma,tr.
flipEnvMap.value=ma.isCubeTexture&&ma.isRenderTargetTexture===!1?-1:1),tt.isMeshStandardMaterial&&tt.envMap===null&&fn.environment!==null&&(tr.envMapIntensity.
value=fn.environmentIntensity),Ss&&(Ft.setValue(Z,"toneMappingExposure",_.toneMappingExposure),at.needsLights&&($n=Kc,(vi=tr).ambientLightColor.needsUpdate=
$n,vi.lightProbe.needsUpdate=$n,vi.directionalLights.needsUpdate=$n,vi.directionalLightShadows.needsUpdate=$n,vi.pointLights.needsUpdate=$n,vi.pointLightShadows.
needsUpdate=$n,vi.spotLights.needsUpdate=$n,vi.spotLightShadows.needsUpdate=$n,vi.rectAreaLights.needsUpdate=$n,vi.hemisphereLights.needsUpdate=$n),Jn&&
tt.fog===!0&&Se.refreshFogUniforms(tr,Jn),Se.refreshMaterialUniforms(tr,tt,X,J,v.state.transmissionRenderTarget[st.id]),Ba.upload(Z,wp(at),tr,pe));var vi,
$n;if(tt.isShaderMaterial&&tt.uniformsNeedUpdate===!0&&(Ba.upload(Z,wp(at),tr,pe),tt.uniformsNeedUpdate=!1),tt.isSpriteMaterial&&Ft.setValue(Z,"center",
Ye.center),Ft.setValue(Z,"modelViewMatrix",Ye.modelViewMatrix),Ft.setValue(Z,"normalMatrix",Ye.normalMatrix),Ft.setValue(Z,"modelMatrix",Ye.matrixWorld),
tt.isShaderMaterial||tt.isRawShaderMaterial){let Vn=tt.uniformsGroups;for(let Ur=0,Tt=Vn.length;Ur<Tt;Ur++){let Pp=Vn[Ur];en.update(Pp,Lr),en.bind(Pp,
Lr)}}return Lr})(z,$,ie,de,ee);Y.setMaterial(de,Ie);let Ge=ie.index,Ke=1;if(de.wireframe===!0){if(Ge=He.getWireframeAttribute(ie),Ge===void 0)return;Ke=
2}let Qe=ie.drawRange,Ve=ie.attributes.position,it=Qe.start*Ke,Lt=(Qe.start+Qe.count)*Ke;me!==null&&(it=Math.max(it,me.start*Ke),Lt=Math.min(Lt,(me.start+
me.count)*Ke)),Ge!==null?(it=Math.max(it,0),Lt=Math.min(Lt,Ge.count)):Ve!=null&&(it=Math.max(it,0),Lt=Math.min(Lt,Ve.count));let yt=Lt-it;if(yt<0||yt===
1/0)return;let Wt;Bt.setup(ee,de,De,ie,Ge);let bt=nt;if(Ge!==null&&(Wt=Ue.get(Ge),bt=Sn,bt.setIndex(Wt)),ee.isMesh)de.wireframe===!0?(Y.setLineWidth(de.
wireframeLinewidth*B()),bt.setMode(Z.LINES)):bt.setMode(Z.TRIANGLES);else if(ee.isLine){let st=de.linewidth;st===void 0&&(st=1),Y.setLineWidth(st*B()),
ee.isLineSegments?bt.setMode(Z.LINES):ee.isLineLoop?bt.setMode(Z.LINE_LOOP):bt.setMode(Z.LINE_STRIP)}else ee.isPoints?bt.setMode(Z.POINTS):ee.isSprite&&
bt.setMode(Z.TRIANGLES);if(ee.isBatchedMesh)if(ee._multiDrawInstances!==null)bt.renderMultiDrawInstances(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount,
ee._multiDrawInstances);else if(j.get("WEBGL_multi_draw"))bt.renderMultiDraw(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount);else{let st=ee.
_multiDrawStarts,fn=ee._multiDrawCounts,tn=ee._multiDrawCount,tt=Ge?Ue.get(Ge).bytesPerElement:1,Ye=oe.get(de).currentProgram.getUniforms();for(let Jn=0;Jn<
tn;Jn++)Ye.setValue(Z,"_gl_DrawID",Jn),bt.render(st[Jn]/tt,fn[Jn])}else if(ee.isInstancedMesh)bt.renderInstances(it,yt,ee.count);else if(ie.isInstancedBufferGeometry){
let st=ie._maxInstanceCount!==void 0?ie._maxInstanceCount:1/0,fn=Math.min(ie.instanceCount,st);bt.renderInstances(it,yt,fn)}else bt.render(it,yt)},this.
compile=function(z,$,ie=null){ie===null&&(ie=z),v=qe.get(ie),v.init($),y.push(v),ie.traverseVisible((function(ee){ee.isLight&&ee.layers.test($.layers)&&
(v.pushLight(ee),ee.castShadow&&v.pushShadow(ee))})),z!==ie&&z.traverseVisible((function(ee){ee.isLight&&ee.layers.test($.layers)&&(v.pushLight(ee),ee.
castShadow&&v.pushShadow(ee))})),v.setupLights();let de=new Set;return z.traverse((function(ee){if(!(ee.isMesh||ee.isPoints||ee.isLine||ee.isSprite))return;
let me=ee.material;if(me)if(Array.isArray(me))for(let Ie=0;Ie<me.length;Ie++){let De=me[Ie];yp(De,ie,ee),de.add(De)}else yp(me,ie,ee),de.add(me)})),y.
pop(),v=null,de},this.compileAsync=function(z,$,ie=null){let de=this.compile(z,$,ie);return new Promise((ee=>{function me(){de.forEach((function(Ie){oe.
get(Ie).currentProgram.isReady()&&de.delete(Ie)})),de.size!==0?setTimeout(me,10):ee(z)}j.get("KHR_parallel_shader_compile")!==null?me():setTimeout(me,
10)}))};let Wc=null;function _p(){zr.stop()}function Mp(){zr.start()}let zr=new nm;function jc(z,$,ie,de){if(z.visible===!1)return;if(z.layers.test($.
layers)){if(z.isGroup)ie=z.renderOrder;else if(z.isLOD)z.autoUpdate===!0&&z.update($);else if(z.isLight)v.pushLight(z),z.castShadow&&v.pushShadow(z);else if(z.
isSprite){if(!z.frustumCulled||ue.intersectsSprite(z)){de&&U.setFromMatrixPosition(z.matrixWorld).applyMatrix4(w);let me=ye.update(z),Ie=z.material;Ie.
visible&&f.push(z,me,Ie,ie,U.z,null)}}else if((z.isMesh||z.isLine||z.isPoints)&&(!z.frustumCulled||ue.intersectsObject(z))){let me=ye.update(z),Ie=z.material;
if(de&&(z.boundingSphere!==void 0?(z.boundingSphere===null&&z.computeBoundingSphere(),U.copy(z.boundingSphere.center)):(me.boundingSphere===null&&me.computeBoundingSphere(),
U.copy(me.boundingSphere.center)),U.applyMatrix4(z.matrixWorld).applyMatrix4(w)),Array.isArray(Ie)){let De=me.groups;for(let Ge=0,Ke=De.length;Ge<Ke;Ge++){
let Qe=De[Ge],Ve=Ie[Qe.materialIndex];Ve&&Ve.visible&&f.push(z,me,Ve,ie,U.z,Qe)}}else Ie.visible&&f.push(z,me,Ie,ie,U.z,null)}}let ee=z.children;for(let me=0,
Ie=ee.length;me<Ie;me++)jc(ee[me],$,ie,de)}function bp(z,$,ie,de){let ee=z.opaque,me=z.transmissive,Ie=z.transparent;v.setupLightsView(ie),ce===!0&&Je.
setGlobalState(_.clippingPlanes,ie),de&&Y.viewport(D.copy(de)),ee.length>0&&Co(ee,$,ie),me.length>0&&Co(me,$,ie),Ie.length>0&&Co(Ie,$,ie),Y.buffers.depth.
setTest(!0),Y.buffers.depth.setMask(!0),Y.buffers.color.setMask(!0),Y.setPolygonOffset(!1)}function Sp(z,$,ie,de){if((ie.isScene===!0?ie.overrideMaterial:
null)!==null)return;v.state.transmissionRenderTarget[de.id]===void 0&&(v.state.transmissionRenderTarget[de.id]=new Nn(1,1,{generateMipmaps:!0,type:j.has(
"EXT_color_buffer_half_float")||j.has("EXT_color_buffer_float")?fr:Si,minFilter:Da,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,
colorSpace:ot.workingColorSpace}));let ee=v.state.transmissionRenderTarget[de.id],me=de.viewport||D;ee.setSize(me.z,me.w);let Ie=_.getRenderTarget();_.
setRenderTarget(ee),_.getClearColor(G),W=_.getClearAlpha(),W<1&&_.setClearColor(16777215,.5),_.clear(),A&&Be.render(ie);let De=_.toneMapping;_.toneMapping=
0;let Ge=de.viewport;if(de.viewport!==void 0&&(de.viewport=void 0),v.setupLightsView(de),ce===!0&&Je.setGlobalState(_.clippingPlanes,de),Co(z,ie,de),pe.
updateMultisampleRenderTarget(ee),pe.updateRenderTargetMipmap(ee),j.has("WEBGL_multisampled_render_to_texture")===!1){let Ke=!1;for(let Qe=0,Ve=$.length;Qe<
Ve;Qe++){let it=$[Qe],Lt=it.object,yt=it.geometry,Wt=it.material,bt=it.group;if(Wt.side===2&&Lt.layers.test(de.layers)){let st=Wt.side;Wt.side=1,Wt.needsUpdate=
!0,Tp(Lt,ie,de,yt,Wt,bt),Wt.side=st,Wt.needsUpdate=!0,Ke=!0}}Ke===!0&&(pe.updateMultisampleRenderTarget(ee),pe.updateRenderTargetMipmap(ee))}_.setRenderTarget(
Ie),_.setClearColor(G,W),Ge!==void 0&&(de.viewport=Ge),_.toneMapping=De}function Co(z,$,ie){let de=$.isScene===!0?$.overrideMaterial:null;for(let ee=0,
me=z.length;ee<me;ee++){let Ie=z[ee],De=Ie.object,Ge=Ie.geometry,Ke=de===null?Ie.material:de,Qe=Ie.group;De.layers.test(ie.layers)&&Tp(De,$,ie,Ge,Ke,Qe)}}
function Tp(z,$,ie,de,ee,me){z.onBeforeRender(_,$,ie,de,ee,me),z.modelViewMatrix.multiplyMatrices(ie.matrixWorldInverse,z.matrixWorld),z.normalMatrix.
getNormalMatrix(z.modelViewMatrix),ee.onBeforeRender(_,$,ie,de,z,me),ee.transparent===!0&&ee.side===2&&ee.forceSinglePass===!1?(ee.side=1,ee.needsUpdate=
!0,_.renderBufferDirect(ie,$,de,ee,z,me),ee.side=0,ee.needsUpdate=!0,_.renderBufferDirect(ie,$,de,ee,z,me),ee.side=2):_.renderBufferDirect(ie,$,de,ee,
z,me),z.onAfterRender(_,$,ie,de,ee,me)}function Ro(z,$,ie){$.isScene!==!0&&($=O);let de=oe.get(z),ee=v.state.lights,me=v.state.shadowsArray,Ie=ee.state.
version,De=Ce.getParameters(z,ee.state,me,$,ie),Ge=Ce.getProgramCacheKey(De),Ke=de.programs;de.environment=z.isMeshStandardMaterial?$.environment:null,
de.fog=$.fog,de.envMap=(z.isMeshStandardMaterial?_e:Ae).get(z.envMap||de.environment),de.envMapRotation=de.environment!==null&&z.envMap===null?$.environmentRotation:
z.envMapRotation,Ke===void 0&&(z.addEventListener("dispose",xp),Ke=new Map,de.programs=Ke);let Qe=Ke.get(Ge);if(Qe!==void 0){if(de.currentProgram===Qe&&
de.lightsStateVersion===Ie)return Ep(z,De),Qe}else De.uniforms=Ce.getUniforms(z),z.onBeforeCompile(De,_),Qe=Ce.acquireProgram(De,Ge),Ke.set(Ge,Qe),de.
uniforms=De.uniforms;let Ve=de.uniforms;return(z.isShaderMaterial||z.isRawShaderMaterial)&&z.clipping!==!0||(Ve.clippingPlanes=Je.uniform),Ep(z,De),de.
needsLights=(function(it){return it.isMeshLambertMaterial||it.isMeshToonMaterial||it.isMeshPhongMaterial||it.isMeshStandardMaterial||it.isShadowMaterial||
it.isShaderMaterial&&it.lights===!0})(z),de.lightsStateVersion=Ie,de.needsLights&&(Ve.ambientLightColor.value=ee.state.ambient,Ve.lightProbe.value=ee.
state.probe,Ve.directionalLights.value=ee.state.directional,Ve.directionalLightShadows.value=ee.state.directionalShadow,Ve.spotLights.value=ee.state.spot,
Ve.spotLightShadows.value=ee.state.spotShadow,Ve.rectAreaLights.value=ee.state.rectArea,Ve.ltc_1.value=ee.state.rectAreaLTC1,Ve.ltc_2.value=ee.state.rectAreaLTC2,
Ve.pointLights.value=ee.state.point,Ve.pointLightShadows.value=ee.state.pointShadow,Ve.hemisphereLights.value=ee.state.hemi,Ve.directionalShadowMap.value=
ee.state.directionalShadowMap,Ve.directionalShadowMatrix.value=ee.state.directionalShadowMatrix,Ve.spotShadowMap.value=ee.state.spotShadowMap,Ve.spotLightMatrix.
value=ee.state.spotLightMatrix,Ve.spotLightMap.value=ee.state.spotLightMap,Ve.pointShadowMap.value=ee.state.pointShadowMap,Ve.pointShadowMatrix.value=
ee.state.pointShadowMatrix),de.currentProgram=Qe,de.uniformsList=null,Qe}function wp(z){if(z.uniformsList===null){let $=z.currentProgram.getUniforms();
z.uniformsList=Ba.seqWithValue($.seq,z.uniforms)}return z.uniformsList}function Ep(z,$){let ie=oe.get(z);ie.outputColorSpace=$.outputColorSpace,ie.batching=
$.batching,ie.batchingColor=$.batchingColor,ie.instancing=$.instancing,ie.instancingColor=$.instancingColor,ie.instancingMorph=$.instancingMorph,ie.skinning=
$.skinning,ie.morphTargets=$.morphTargets,ie.morphNormals=$.morphNormals,ie.morphColors=$.morphColors,ie.morphTargetsCount=$.morphTargetsCount,ie.numClippingPlanes=
$.numClippingPlanes,ie.numIntersection=$.numClipIntersection,ie.vertexAlphas=$.vertexAlphas,ie.vertexTangents=$.vertexTangents,ie.toneMapping=$.toneMapping}
zr.setAnimationLoop((function(z){Wc&&Wc(z)})),typeof self<"u"&&zr.setContext(self),this.setAnimationLoop=function(z){Wc=z,St.setAnimationLoop(z),z===null?
zr.stop():zr.start()},St.addEventListener("sessionstart",_p),St.addEventListener("sessionend",Mp),this.render=function(z,$){if($!==void 0&&$.isCamera!==
!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(b===!0)return;if(z.matrixWorldAutoUpdate===!0&&
z.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),St.enabled===!0&&St.isPresenting===!0&&(St.cameraAutoUpdate===
!0&&St.updateCamera($),$=St.getCamera()),z.isScene===!0&&z.onBeforeRender(_,z,$,T),v=qe.get(z,y.length),v.init($),y.push(v),w.multiplyMatrices($.projectionMatrix,
$.matrixWorldInverse),ue.setFromProjectionMatrix(w),C=this.localClippingEnabled,ce=Je.init(this.clippingPlanes,C),f=Fe.get(z,x.length),f.init(),x.push(
f),St.enabled===!0&&St.isPresenting===!0){let me=_.xr.getDepthSensingMesh();me!==null&&jc(me,$,-1/0,_.sortObjects)}jc(z,$,0,_.sortObjects),f.finish(),
_.sortObjects===!0&&f.sort(he,ne),A=St.enabled===!1||St.isPresenting===!1||St.hasDepthSensing()===!1,A&&Be.addToRenderList(f,z),this.info.render.frame++,
ce===!0&&Je.beginShadows();let ie=v.state.shadowsArray;le.render(ie,z,$),ce===!0&&Je.endShadows(),this.info.autoReset===!0&&this.info.reset();let de=f.
opaque,ee=f.transmissive;if(v.setupLights(),$.isArrayCamera){let me=$.cameras;if(ee.length>0)for(let Ie=0,De=me.length;Ie<De;Ie++)Sp(de,ee,z,me[Ie]);A&&
Be.render(z);for(let Ie=0,De=me.length;Ie<De;Ie++){let Ge=me[Ie];bp(f,z,Ge,Ge.viewport)}}else ee.length>0&&Sp(de,ee,z,$),A&&Be.render(z),bp(f,z,$);T!==
null&&(pe.updateMultisampleRenderTarget(T),pe.updateRenderTargetMipmap(T)),z.isScene===!0&&z.onAfterRender(_,z,$),Bt.resetDefaultState(),R=-1,N=null,y.
pop(),y.length>0?(v=y[y.length-1],ce===!0&&Je.setGlobalState(_.clippingPlanes,v.state.camera)):v=null,x.pop(),f=x.length>0?x[x.length-1]:null},this.getActiveCubeFace=
function(){return M},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(z,$,ie){
oe.get(z.texture).__webglTexture=$,oe.get(z.depthTexture).__webglTexture=ie;let de=oe.get(z);de.__hasExternalTextures=!0,de.__autoAllocateDepthBuffer=
ie===void 0,de.__autoAllocateDepthBuffer||j.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture ex\
tension was disabled because an external texture was provided"),de.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(z,$){let ie=oe.get(
z);ie.__webglFramebuffer=$,ie.__useDefaultFramebuffer=$===void 0},this.setRenderTarget=function(z,$=0,ie=0){T=z,M=$,S=ie;let de=!0,ee=null,me=!1,Ie=!1;
if(z){let De=oe.get(z);if(De.__useDefaultFramebuffer!==void 0)Y.bindFramebuffer(Z.FRAMEBUFFER,null),de=!1;else if(De.__webglFramebuffer===void 0)pe.setupRenderTarget(
z);else if(De.__hasExternalTextures)pe.rebindTextures(z,oe.get(z.texture).__webglTexture,oe.get(z.depthTexture).__webglTexture);else if(z.depthBuffer){
let Qe=z.depthTexture;if(De.__boundDepthTexture!==Qe){if(Qe!==null&&oe.has(Qe)&&(z.width!==Qe.image.width||z.height!==Qe.image.height))throw new Error(
"WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");pe.setupDepthRenderbuffer(z)}}let Ge=z.texture;(Ge.isData3DTexture||
Ge.isDataArrayTexture||Ge.isCompressedArrayTexture)&&(Ie=!0);let Ke=oe.get(z).__webglFramebuffer;z.isWebGLCubeRenderTarget?(ee=Array.isArray(Ke[$])?Ke[$][ie]:
Ke[$],me=!0):ee=z.samples>0&&pe.useMultisampledRTT(z)===!1?oe.get(z).__webglMultisampledFramebuffer:Array.isArray(Ke)?Ke[ie]:Ke,D.copy(z.viewport),I.copy(
z.scissor),F=z.scissorTest}else D.copy(q).multiplyScalar(X).floor(),I.copy(V).multiplyScalar(X).floor(),F=Q;if(Y.bindFramebuffer(Z.FRAMEBUFFER,ee)&&de&&
Y.drawBuffers(z,ee),Y.viewport(D),Y.scissor(I),Y.setScissorTest(F),me){let De=oe.get(z.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,
Z.TEXTURE_CUBE_MAP_POSITIVE_X+$,De.__webglTexture,ie)}else if(Ie){let De=oe.get(z.texture),Ge=$||0;Z.framebufferTextureLayer(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,
De.__webglTexture,ie||0,Ge)}R=-1},this.readRenderTargetPixels=function(z,$,ie,de,ee,me,Ie){if(!z||!z.isWebGLRenderTarget)return void console.error("TH\
REE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let De=oe.get(z).__webglFramebuffer;if(z.isWebGLCubeRenderTarget&&
Ie!==void 0&&(De=De[Ie]),De){Y.bindFramebuffer(Z.FRAMEBUFFER,De);try{let Ge=z.texture,Ke=Ge.format,Qe=Ge.type;if(!se.textureFormatReadable(Ke))return void console.
error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(!se.textureTypeReadable(Qe))return void console.
error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");$>=0&&$<=z.width-de&&ie>=
0&&ie<=z.height-ee&&Z.readPixels($,ie,de,ee,Ot.convert(Ke),Ot.convert(Qe),me)}finally{let Ge=T!==null?oe.get(T).__webglFramebuffer:null;Y.bindFramebuffer(
Z.FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(z,$,ie,de,ee,me,Ie){if(!z||!z.isWebGLRenderTarget)throw new Error("THREE.WebGLRen\
derer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let De=oe.get(z).__webglFramebuffer;if(z.isWebGLCubeRenderTarget&&Ie!==void 0&&
(De=De[Ie]),De){let Ge=z.texture,Ke=Ge.format,Qe=Ge.type;if(!se.textureFormatReadable(Ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsA\
sync: renderTarget is not in RGBA or implementation defined format.");if(!se.textureTypeReadable(Qe))throw new Error("THREE.WebGLRenderer.readRenderTa\
rgetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if($>=0&&$<=z.width-de&&ie>=0&&ie<=z.height-ee){Y.bindFramebuffer(
Z.FRAMEBUFFER,De);let Ve=Z.createBuffer();Z.bindBuffer(Z.PIXEL_PACK_BUFFER,Ve),Z.bufferData(Z.PIXEL_PACK_BUFFER,me.byteLength,Z.STREAM_READ),Z.readPixels(
$,ie,de,ee,Ot.convert(Ke),Ot.convert(Qe),0);let it=T!==null?oe.get(T).__webglFramebuffer:null;Y.bindFramebuffer(Z.FRAMEBUFFER,it);let Lt=Z.fenceSync(Z.
SYNC_GPU_COMMANDS_COMPLETE,0);return Z.flush(),await(function(yt,Wt,bt){return new Promise((function(st,fn){setTimeout((function tn(){switch(yt.clientWaitSync(
Wt,yt.SYNC_FLUSH_COMMANDS_BIT,0)){case yt.WAIT_FAILED:fn();break;case yt.TIMEOUT_EXPIRED:setTimeout(tn,bt);break;default:st()}}),bt)}))})(Z,Lt,4),Z.bindBuffer(
Z.PIXEL_PACK_BUFFER,Ve),Z.getBufferSubData(Z.PIXEL_PACK_BUFFER,0,me),Z.deleteBuffer(Ve),Z.deleteSync(Lt),me}throw new Error("THREE.WebGLRenderer.readR\
enderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(z,$=null,ie=0){z.isTexture!==!0&&(Ds("WebGL\
Renderer: copyFramebufferToTexture function signature has changed."),$=arguments[0]||null,z=arguments[1]);let de=Math.pow(2,-ie),ee=Math.floor(z.image.
width*de),me=Math.floor(z.image.height*de),Ie=$!==null?$.x:0,De=$!==null?$.y:0;pe.setTexture2D(z,0),Z.copyTexSubImage2D(Z.TEXTURE_2D,ie,0,0,Ie,De,ee,me),
Y.unbindTexture()},this.copyTextureToTexture=function(z,$,ie=null,de=null,ee=0){let me,Ie,De,Ge,Ke,Qe,Ve,it,Lt;z.isTexture!==!0&&(Ds("WebGLRenderer: c\
opyTextureToTexture function signature has changed."),de=arguments[0]||null,z=arguments[1],$=arguments[2],ee=arguments[3]||0,ie=null);let yt=z.isCompressedTexture?
z.mipmaps[ee]:z.image;ie!==null?(me=ie.max.x-ie.min.x,Ie=ie.max.y-ie.min.y,De=ie.isBox3?ie.max.z-ie.min.z:1,Ge=ie.min.x,Ke=ie.min.y,Qe=ie.isBox3?ie.min.
z:0):(me=yt.width,Ie=yt.height,De=yt.depth||1,Ge=0,Ke=0,Qe=0),de!==null?(Ve=de.x,it=de.y,Lt=de.z):(Ve=0,it=0,Lt=0);let Wt=Ot.convert($.format),bt=Ot.convert(
$.type),st;$.isData3DTexture?(pe.setTexture3D($,0),st=Z.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(pe.setTexture2DArray($,0),st=Z.TEXTURE_2D_ARRAY):
(pe.setTexture2D($,0),st=Z.TEXTURE_2D),Z.pixelStorei(Z.UNPACK_FLIP_Y_WEBGL,$.flipY),Z.pixelStorei(Z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),
Z.pixelStorei(Z.UNPACK_ALIGNMENT,$.unpackAlignment);let fn=Z.getParameter(Z.UNPACK_ROW_LENGTH),tn=Z.getParameter(Z.UNPACK_IMAGE_HEIGHT),tt=Z.getParameter(
Z.UNPACK_SKIP_PIXELS),Ye=Z.getParameter(Z.UNPACK_SKIP_ROWS),Jn=Z.getParameter(Z.UNPACK_SKIP_IMAGES);Z.pixelStorei(Z.UNPACK_ROW_LENGTH,yt.width),Z.pixelStorei(
Z.UNPACK_IMAGE_HEIGHT,yt.height),Z.pixelStorei(Z.UNPACK_SKIP_PIXELS,Ge),Z.pixelStorei(Z.UNPACK_SKIP_ROWS,Ke),Z.pixelStorei(Z.UNPACK_SKIP_IMAGES,Qe);let qc=z.
isDataArrayTexture||z.isData3DTexture,bs=$.isDataArrayTexture||$.isData3DTexture;if(z.isRenderTargetTexture||z.isDepthTexture){let ma=oe.get(z),Yc=oe.
get($),Zc=oe.get(ma.__renderTarget),Jc=oe.get(Yc.__renderTarget);Y.bindFramebuffer(Z.READ_FRAMEBUFFER,Zc.__webglFramebuffer),Y.bindFramebuffer(Z.DRAW_FRAMEBUFFER,
Jc.__webglFramebuffer);for(let er=0;er<De;er++)qc&&Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,oe.get(z).__webglTexture,ee,Qe+er),
z.isDepthTexture?(bs&&Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,oe.get($).__webglTexture,ee,Lt+er),Z.blitFramebuffer(Ge,Ke,me,Ie,
Ve,it,me,Ie,Z.DEPTH_BUFFER_BIT,Z.NEAREST)):bs?Z.copyTexSubImage3D(st,ee,Ve,it,Lt+er,Ge,Ke,me,Ie):Z.copyTexSubImage2D(st,ee,Ve,it,Lt+er,Ge,Ke,me,Ie);Y.
bindFramebuffer(Z.READ_FRAMEBUFFER,null),Y.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else bs?z.isDataTexture||z.isData3DTexture?Z.texSubImage3D(st,ee,Ve,
it,Lt,me,Ie,De,Wt,bt,yt.data):$.isCompressedArrayTexture?Z.compressedTexSubImage3D(st,ee,Ve,it,Lt,me,Ie,De,Wt,yt.data):Z.texSubImage3D(st,ee,Ve,it,Lt,
me,Ie,De,Wt,bt,yt):z.isDataTexture?Z.texSubImage2D(Z.TEXTURE_2D,ee,Ve,it,me,Ie,Wt,bt,yt.data):z.isCompressedTexture?Z.compressedTexSubImage2D(Z.TEXTURE_2D,
ee,Ve,it,yt.width,yt.height,Wt,yt.data):Z.texSubImage2D(Z.TEXTURE_2D,ee,Ve,it,me,Ie,Wt,bt,yt);Z.pixelStorei(Z.UNPACK_ROW_LENGTH,fn),Z.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,
tn),Z.pixelStorei(Z.UNPACK_SKIP_PIXELS,tt),Z.pixelStorei(Z.UNPACK_SKIP_ROWS,Ye),Z.pixelStorei(Z.UNPACK_SKIP_IMAGES,Jn),ee===0&&$.generateMipmaps&&Z.generateMipmap(
st),Y.unbindTexture()},this.copyTextureToTexture3D=function(z,$,ie=null,de=null,ee=0){return z.isTexture!==!0&&(Ds("WebGLRenderer: copyTextureToTextur\
e3D function signature has changed."),ie=arguments[0]||null,de=arguments[1]||null,z=arguments[2],$=arguments[3],ee=arguments[4]||0),Ds('WebGLRenderer:\
 copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(z,$,ie,de,ee)},this.initRenderTarget=
function(z){oe.get(z).__webglFramebuffer===void 0&&pe.setupRenderTarget(z)},this.initTexture=function(z){z.isCubeTexture?pe.setTextureCube(z,0):z.isData3DTexture?
pe.setTexture3D(z,0):z.isDataArrayTexture||z.isCompressedArrayTexture?pe.setTexture2DArray(z,0):pe.setTexture2D(z,0),Y.unbindTexture()},this.resetState=
function(){M=0,S=0,T=null,Y.reset(),Bt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){
return Ha}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=
ot._getDrawingBufferColorSpace(e),t.unpackColorSpace=ot._getUnpackColorSpace()}};var wl=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new be(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,
this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Hs=class extends $t{constructor(){super(),
this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.
backgroundRotation=new Et,this.environmentIntensity=1,this.environmentRotation=new Et,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.
dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.
environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.
backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.
copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){
let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),
this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.
environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},
Iu=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=pu,this.updateRanges=[],
this.version=0,this.uuid=Bi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.
updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=
e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,a=this.stride;r<a;r++)this.array[e+r]=t.array[i+
r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.
array.buffer._uuid=Bi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.
array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.
onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Bi()),
e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.
uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},mn=new P,El=class n{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=
!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){
this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)mn.fromBufferAttribute(this,t),mn.applyMatrix4(e),this.setXYZ(t,mn.x,mn.
y,mn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)mn.fromBufferAttribute(this,t),mn.applyNormalMatrix(e),this.setXYZ(t,mn.x,mn.
y,mn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)mn.fromBufferAttribute(this,t),mn.transformDirection(e),this.setXYZ(t,mn.x,
mn.y,mn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=yi(i,this.array)),i}setComponent(e,t,i){
return this.normalized&&(i=mt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=mt(t,this.array)),
this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.
offset+1]=t,this}setZ(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.
normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];
return this.normalized&&(t=yi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=yi(t,this.array)),
t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=yi(t,this.array)),t}getW(e){let t=this.data.array[e*this.
data.stride+this.offset+3];return this.normalized&&(t=yi(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=mt(
t,this.array),i=mt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&
(t=mt(t,this.array),i=mt(i,this.array),r=mt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,a){
return e=e*this.data.stride+this.offset,this.normalized&&(t=mt(t,this.array),i=mt(i,this.array),r=mt(r,this.array),a=mt(a,this.array)),this.data.array[e+
0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=a,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.c\
lone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.
offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[r+a])}return new lt(new this.array.constructor(t),this.itemSize,this.normalized)}return e.
interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.
clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.Interleave\
dBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*
this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[r+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,
array:t,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.
interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,
normalized:this.normalized}}},Gi=class extends hr{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=
new be(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.
copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,
this}},Ra,Ps=new P,Pa=new P,Ia=new P,za=new ae,Is=new ae,om=new Pe,Ko=new P,zs=new P,$o=new P,Ef=new ae,Ch=new ae,Af=new ae,ur=class extends $t{constructor(e=new Gi){
if(super(),this.isSprite=!0,this.type="Sprite",Ra===void 0){Ra=new Oe;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Iu(
t,5);Ra.setIndex([0,1,2,0,2,3]),Ra.setAttribute("position",new El(i,3,0,!1)),Ra.setAttribute("uv",new El(i,2,3,!1))}this.geometry=Ra,this.material=e,this.
center=new ae(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites\
.'),Pa.setFromMatrixScale(this.matrixWorld),om.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),
Ia.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Pa.multiplyScalar(-Ia.z);let i=this.material.
rotation,r,a;i!==0&&(a=Math.cos(i),r=Math.sin(i));let s=this.center;Qo(Ko.set(-.5,-.5,0),Ia,s,Pa,r,a),Qo(zs.set(.5,-.5,0),Ia,s,Pa,r,a),Qo($o.set(.5,.5,
0),Ia,s,Pa,r,a),Ef.set(0,0),Ch.set(1,0),Af.set(1,1);let o=e.ray.intersectTriangle(Ko,zs,$o,!1,Ps);if(o===null&&(Qo(zs.set(-.5,.5,0),Ia,s,Pa,r,a),Ch.set(
0,1),o=e.ray.intersectTriangle(Ko,$o,zs,!1,Ps),o===null))return;let l=e.ray.origin.distanceTo(Ps);l<e.near||l>e.far||t.push({distance:l,point:Ps.clone(),
uv:Oi.getInterpolation(Ps,Ko,zs,$o,Ef,Ch,Af,new ae),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),
this.material=e.material,this}};function Qo(n,e,t,i,r,a){za.subVectors(n,t).addScalar(.5).multiply(i),r!==void 0?(Is.x=a*za.x-r*za.y,Is.y=r*za.x+a*za.
y):Is.copy(za),n.copy(e),n.x+=Is.x,n.y+=Is.y,n.applyMatrix4(om)}var e_=new P,t_=new P;var n_=new P,i_=new gt,r_=new gt,a_=new P,s_=new Pe,o_=new P,l_=new ai,c_=new Pe,h_=new Xa;var zu=class extends Tn{constructor(e=null,t=1,i=1,r,a,s,o,l,c=1003,h=1003,u,d){super(null,s,o,l,c,h,r,a,u,d),this.isDataTexture=!0,this.image={data:e,
width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},u_=new Pe,d_=new Pe;var Al=class extends lt{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.
meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,
e}},La=new Pe,Cf=new Pe,el=[],Rf=new ri,Kv=new Pe,Ls=new ve,Us=new ai,cn=class extends ve{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=
new Al(new Float32Array(16*i),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<
i;r++)this.setMatrixAt(r,Kv)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ri),e.boundingBox===
null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,La),Rf.copy(e.boundingBox).applyMatrix4(La),this.boundingBox.
union(Rf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ai),e.boundingSphere===null&&e.
computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,La),Us.copy(e.boundingSphere).applyMatrix4(La),this.boundingSphere.
union(Us)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),
e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),
e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){
t.fromArray(this.instanceMatrix.array,16*e)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,a=e*(i.length+1)+1;for(let s=0;s<
i.length;s++)i[s]=r[a+s]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(Ls.geometry=this.geometry,Ls.material=this.material,Ls.material!==void 0&&
(this.boundingSphere===null&&this.computeBoundingSphere(),Us.copy(this.boundingSphere),Us.applyMatrix4(i),e.ray.intersectsSphere(Us)!==!1))for(let a=0;a<
r;a++){this.getMatrixAt(a,La),Cf.multiplyMatrices(i,La),Ls.matrixWorld=Cf,Ls.raycast(e,el);for(let s=0,o=el.length;s<o;s++){let l=el[s];l.instanceId=a,
l.object=this,t.push(l)}el.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Al(new Float32Array(3*this.instanceMatrix.count).
fill(1),3)),t.toArray(this.instanceColor.array,3*e)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,16*e)}setMorphAt(e,t){let i=t.morphTargetInfluences,
r=i.length+1;this.morphTexture===null&&(this.morphTexture=new zu(new Float32Array(r*this.count),r,this.count,od,_i));let a=this.morphTexture.source.data.
data,s=0;for(let c=0;c<i.length;c++)s+=i[c];let o=this.geometry.morphTargetsRelative?1:1-s,l=r*e;a[l]=o,a.set(i,l+1)}updateMorphTargets(){}dispose(){return this.
dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Lu=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,i,r){let a=this.pool,s=this.list;this.index>=a.length&&a.push({start:-1,count:-1,
z:-1,index:-1});let o=a[this.index];s.push(o),this.index++,o.start=e,o.count=t,o.z=i,o.index=r}reset(){this.list.length=0,this.index=0}},p_=new Pe,f_=new be(
1,1,1),m_=new ja,g_=new ri,v_=new ai,x_=new P,y_=new P,__=new P,M_=new Lu,b_=new ve;var S_=new P,T_=new P,w_=new Pe,E_=new Xa,A_=new ai,C_=new P,R_=new P;var P_=new P,I_=new P;var z_=new Pe,L_=new Xa,U_=new ai,D_=new P;var Cl=class extends Tn{constructor(e,t,i,r,a,s,o,l,c){super(e,t,i,r,a,s,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Xn=class{constructor(){this.
type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(
e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=
e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&
this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),a=0;t.push(0);for(let s=1;s<=
e;s++)i=this.getPoint(s/e),a+=i.distanceTo(r),t.push(a),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){
let i=this.getLengths(),r=0,a=i.length,s;s=t||e*i[a-1];let o,l=0,c=a-1;for(;l<=c;)if(r=Math.floor(l+(c-l)/2),o=i[r]-s,o<0)l=r+1;else{if(!(o>0)){c=r;break}
c=r-1}if(r=c,i[r]===s)return r/(a-1);let h=i[r];return(r+(s-h)/(i[r+1]-h))/(a-1)}getTangent(e,t){let r=e-1e-4,a=e+1e-4;r<0&&(r=0),a>1&&(a=1);let s=this.
getPoint(r),o=this.getPoint(a),l=t||(s.isVector2?new ae:new P);return l.copy(o).sub(s).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.
getTangent(i,t)}computeFrenetFrames(e,t){let i=new P,r=[],a=[],s=[],o=new P,l=new Pe;for(let p=0;p<=e;p++){let m=p/e;r[p]=this.getTangentAt(m,new P)}a[0]=
new P,s[0]=new P;let c=Number.MAX_VALUE,h=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=
c&&i.set(0,0,1),o.crossVectors(r[0],i).normalize(),a[0].crossVectors(r[0],o),s[0].crossVectors(r[0],a[0]);for(let p=1;p<=e;p++){if(a[p]=a[p-1].clone(),
s[p]=s[p-1].clone(),o.crossVectors(r[p-1],r[p]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(Kt(r[p-1].dot(r[p]),-1,1));a[p].applyMatrix4(
l.makeRotationAxis(o,m))}s[p].crossVectors(r[p],a[p])}if(t===!0){let p=Math.acos(Kt(a[0].dot(a[e]),-1,1));p/=e,r[0].dot(o.crossVectors(a[0],a[e]))>0&&
(p=-p);for(let m=1;m<=e;m++)a[m].applyMatrix4(l.makeRotationAxis(r[m],p*m)),s[m].crossVectors(r[m],a[m])}return{tangents:r,normals:a,binormals:s}}clone(){
return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"\
Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.
arcLengthDivisions,this}},Xs=class extends Xn{constructor(e=0,t=0,i=1,r=1,a=0,s=2*Math.PI,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseC\
urve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=a,this.aEndAngle=s,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ae){let i=t,
r=2*Math.PI,a=this.aEndAngle-this.aStartAngle,s=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=r;for(;a>r;)a-=r;a<Number.EPSILON&&(a=s?0:r),this.aClockwise!==
!0||s||(a===r?a=-r:a-=r);let o=this.aStartAngle+e*a,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.
cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*u+this.aX,c=d*u+p*h+this.aY}return i.set(l,c)}copy(e){return super.copy(
e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.
aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,
e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(
e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.
aClockwise,this.aRotation=e.aRotation,this}},Uu=class extends Xs{constructor(e,t,i,r,a,s){super(e,t,i,i,r,a,s),this.isArcCurve=!0,this.type="ArcCurve"}};
function dd(){let n=0,e=0,t=0,i=0;function r(a,s,o,l){n=a,e=o,t=-3*a+3*s-2*o-l,i=2*a-2*s+o+l}return{initCatmullRom:function(a,s,o,l,c){r(s,o,c*(o-a),c*
(l-s))},initNonuniformCatmullRom:function(a,s,o,l,c,h,u){let d=(s-a)/c-(o-a)/(c+h)+(o-s)/h,p=(o-s)/h-(l-s)/(h+u)+(l-o)/u;d*=h,p*=h,r(s,o,d,p)},calc:function(a){
let s=a*a;return n+e*a+t*s+i*(s*a)}}}var tl=new P,Rh=new dd,Ph=new dd,Ih=new dd,Ws=class extends Xn{constructor(e=[],t=!1,i="centripetal",r=.5){super(),
this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new P){let i=t,r=this.
points,a=r.length,s=(a-(this.closed?0:1))*e,o,l,c=Math.floor(s),h=s-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/a)+1)*a:h===0&&c===a-1&&(c=a-2,h=1),
this.closed||c>0?o=r[(c-1)%a]:(tl.subVectors(r[0],r[1]).add(r[0]),o=tl);let u=r[c%a],d=r[(c+1)%a];if(this.closed||c+2<a?l=r[(c+2)%a]:(tl.subVectors(r[a-
1],r[a-2]).add(r[a-1]),l=tl),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,m=Math.pow(o.distanceToSquared(
u),p),g=Math.pow(u.distanceToSquared(d),p),f=Math.pow(d.distanceToSquared(l),p);g<1e-4&&(g=1),m<1e-4&&(m=g),f<1e-4&&(f=g),Rh.initNonuniformCatmullRom(
o.x,u.x,d.x,l.x,m,g,f),Ph.initNonuniformCatmullRom(o.y,u.y,d.y,l.y,m,g,f),Ih.initNonuniformCatmullRom(o.z,u.z,d.z,l.z,m,g,f)}else this.curveType==="ca\
tmullrom"&&(Rh.initCatmullRom(o.x,u.x,d.x,l.x,this.tension),Ph.initCatmullRom(o.y,u.y,d.y,l.y,this.tension),Ih.initCatmullRom(o.z,u.z,d.z,l.z,this.tension));
return i.set(Rh.calc(h),Ph.calc(h),Ih.calc(h)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.
push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,
i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,
e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new P().fromArray(r))}return this.
closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Pf(n,e,t,i,r){let a=.5*(i-e),s=.5*(r-t),o=n*n;return(2*t-2*i+a+s)*(n*
o)+(-3*t+3*i-2*a-s)*o+a*n+t}function Os(n,e,t,i){return(function(r,a){let s=1-r;return s*s*a})(n,e)+(function(r,a){return 2*(1-r)*r*a})(n,t)+(function(r,a){
return r*r*a})(n,i)}function Bs(n,e,t,i,r){return(function(a,s){let o=1-a;return o*o*o*s})(n,e)+(function(a,s){let o=1-a;return 3*o*o*a*s})(n,t)+(function(a,s){
return 3*(1-a)*a*a*s})(n,i)+(function(a,s){return a*a*a*s})(n,r)}var Rl=class extends Xn{constructor(e=new ae,t=new ae,i=new ae,r=new ae){super(),this.
isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new ae){let i=t,r=this.v0,a=this.v1,s=this.v2,
o=this.v3;return i.set(Bs(e,r.x,a.x,s.x,o.x),Bs(e,r.y,a.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(
e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),
e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Du=class extends Xn{constructor(e=new P,t=new P,i=new P,r=new P){
super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new P){let i=t,r=this.v0,a=this.
v1,s=this.v2,o=this.v3;return i.set(Bs(e,r.x,a.x,s.x,o.x),Bs(e,r.y,a.y,s.y,o.y),Bs(e,r.z,a.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),
this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=
this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),
this.v3.fromArray(e.v3),this}},Pl=class extends Xn{constructor(e=new ae,t=new ae){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=
t}getPoint(e,t=new ae){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.
getPoint(e,t)}getTangent(e,t=new ae){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.
copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.
fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Nu=class extends Xn{constructor(e=new P,t=new P){super(),this.isLineCurve3=!0,this.
type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new P){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.
v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.
getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.
v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Il=class extends Xn{constructor(e=new ae,t=new ae,i=new ae){
super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ae){let i=t,r=this.v0,a=this.v1,
s=this.v2;return i.set(Os(e,r.x,a.x,s.x),Os(e,r.y,a.y,s.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){
let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(
e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},zl=class extends Xn{constructor(e=new P,t=new P,i=new P){super(),this.isQuadraticBezierCurve3=
!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new P){let i=t,r=this.v0,a=this.v1,s=this.v2;return i.set(Os(e,r.x,a.x,
s.x),Os(e,r.y,a.y,s.y),Os(e,r.z,a.z,s.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.
toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.
v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ll=class extends Xn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=
e}getPoint(e,t=new ae){let i=t,r=this.points,a=(r.length-1)*e,s=Math.floor(a),o=a-s,l=r[s===0?s:s-1],c=r[s],h=r[s>r.length-2?r.length-1:s+1],u=r[s>r.length-
3?r.length-1:s+2];return i.set(Pf(o,l.x,c.x,h.x,u.x),Pf(o,l.y,c.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){
let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.
points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.
points.push(new ae().fromArray(r))}return this}},Ul=Object.freeze({__proto__:null,ArcCurve:Uu,CatmullRomCurve3:Ws,CubicBezierCurve:Rl,CubicBezierCurve3:Du,
EllipseCurve:Xs,LineCurve:Pl,LineCurve3:Nu,QuadraticBezierCurve:Il,QuadraticBezierCurve3:zl,SplineCurve:Ll}),Ou=class extends Xn{constructor(){super(),
this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.
length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ul[i](t,e))}return this}getPoint(e,t){let i=e*
this.getLength(),r=this.getCurveLengths(),a=0;for(;a<r.length;){if(r[a]>=i){let s=r[a]-i,o=this.curves[a],l=o.getLength(),c=l===0?0:1-s/l;return o.getPointAt(
c,t)}a++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.
getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,
r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)
t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let r=0,a=this.curves;r<a.length;r++){let s=a[r],o=s.isEllipseCurve?
2*e:s.isLineCurve||s.isLineCurve3?1:s.isSplineCurve?e*s.points.length:e,l=s.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(
h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<
i;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.
curves=[];for(let t=0,i=this.curves.length;t<i;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=
e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(new Ul[r.type]().fromJSON(r))}return this}},ki=class extends Ou{constructor(e){
super(),this.type="Path",this.currentPoint=new ae,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)
this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Pl(this.currentPoint.clone(),new ae(e,
t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){let a=new Il(this.currentPoint.clone(),new ae(e,t),new ae(i,r));
return this.curves.push(a),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,a,s){let o=new Rl(this.currentPoint.clone(),new ae(e,t),new ae(i,r),new ae(
a,s));return this.curves.push(o),this.currentPoint.set(a,s),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Ll(t);return this.curves.
push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,a,s){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,r,a,s),
this}absarc(e,t,i,r,a,s){return this.absellipse(e,t,i,i,r,a,s),this}ellipse(e,t,i,r,a,s,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.
absellipse(e+c,t+h,i,r,a,s,o,l),this}absellipse(e,t,i,r,a,s,o,l){let c=new Xs(e,t,i,r,a,s,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.
currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.
copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.
currentPoint.fromArray(e.currentPoint),this}},Vt=class n extends Oe{constructor(e=[new ae(0,-.5),new ae(.5,0),new ae(0,.5)],t=12,i=0,r=2*Math.PI){super(),
this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=Kt(r,0,2*Math.PI);let a=[],s=[],o=[],l=[],c=[],
h=1/t,u=new P,d=new ae,p=new P,m=new P,g=new P,f=0,v=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:f=e[x+1].x-e[x].x,v=e[x+1].y-e[x].y,p.x=1*v,p.y=
-f,p.z=0*v,g.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(g.x,g.y,g.z);break;default:f=e[x+1].x-e[x].x,v=e[x+1].y-e[x].y,p.x=
1*v,p.y=-f,p.z=0*v,m.copy(p),p.x+=g.x,p.y+=g.y,p.z+=g.z,p.normalize(),l.push(p.x,p.y,p.z),g.copy(m)}for(let x=0;x<=t;x++){let y=i+x*h*r,_=Math.sin(y),
b=Math.cos(y);for(let M=0;M<=e.length-1;M++){u.x=e[M].x*_,u.y=e[M].y,u.z=e[M].x*b,s.push(u.x,u.y,u.z),d.x=x/t,d.y=M/(e.length-1),o.push(d.x,d.y);let S=l[3*
M+0]*_,T=l[3*M+1],R=l[3*M+0]*b;c.push(S,T,R)}}for(let x=0;x<t;x++)for(let y=0;y<e.length-1;y++){let _=y+x*e.length,b=_,M=_+e.length,S=_+e.length+1,T=_+
1;a.push(b,M,T),a.push(S,T,M)}this.setIndex(a),this.setAttribute("position",new we(s,3)),this.setAttribute("uv",new we(o,2)),this.setAttribute("normal",
new we(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,
e.phiLength)}},jr=class n extends Vt{constructor(e=1,t=1,i=4,r=8){let a=new ki;a.absarc(0,-t/2,e,1.5*Math.PI,0),a.absarc(0,t/2,e,0,.5*Math.PI),super(a.
getPoints(i),r),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:r}}static fromJSON(e){return new n(e.radius,
e.length,e.capSegments,e.radialSegments)}},vt=class n extends Oe{constructor(e=1,t=32,i=0,r=2*Math.PI){super(),this.type="CircleGeometry",this.parameters=
{radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);let a=[],s=[],o=[],l=[],c=new P,h=new ae;s.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,
d=3;u<=t;u++,d+=3){let p=i+u/t*r;c.x=e*Math.cos(p),c.y=e*Math.sin(p),s.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(s[d]/e+1)/2,h.y=(s[d+1]/e+1)/2,l.push(h.x,
h.y)}for(let u=1;u<=t;u++)a.push(u,u+1,0);this.setIndex(a),this.setAttribute("position",new we(s,3)),this.setAttribute("normal",new we(o,3)),this.setAttribute(
"uv",new we(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,
e.thetaStart,e.thetaLength)}},ke=class n extends Oe{constructor(e=1,t=1,i=1,r=32,a=1,s=!1,o=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters=
{radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:a,openEnded:s,thetaStart:o,thetaLength:l};let c=this;r=Math.floor(r),a=Math.floor(
a);let h=[],u=[],d=[],p=[],m=0,g=[],f=i/2,v=0;function x(y){let _=m,b=new ae,M=new P,S=0,T=y===!0?e:t,R=y===!0?1:-1;for(let D=1;D<=r;D++)u.push(0,f*R,
0),d.push(0,R,0),p.push(.5,.5),m++;let N=m;for(let D=0;D<=r;D++){let I=D/r*l+o,F=Math.cos(I),G=Math.sin(I);M.x=T*G,M.y=f*R,M.z=T*F,u.push(M.x,M.y,M.z),
d.push(0,R,0),b.x=.5*F+.5,b.y=.5*G*R+.5,p.push(b.x,b.y),m++}for(let D=0;D<r;D++){let I=_+D,F=N+D;y===!0?h.push(F,F+1,I):h.push(F+1,F,I),S+=3}c.addGroup(
v,S,y===!0?1:2),v+=S}(function(){let y=new P,_=new P,b=0,M=(t-e)/i;for(let S=0;S<=a;S++){let T=[],R=S/a,N=R*(t-e)+e;for(let D=0;D<=r;D++){let I=D/r,F=I*
l+o,G=Math.sin(F),W=Math.cos(F);_.x=N*G,_.y=-R*i+f,_.z=N*W,u.push(_.x,_.y,_.z),y.set(G,M,W).normalize(),d.push(y.x,y.y,y.z),p.push(I,1-R),T.push(m++)}
g.push(T)}for(let S=0;S<r;S++)for(let T=0;T<a;T++){let R=g[T][S],N=g[T+1][S],D=g[T+1][S+1],I=g[T][S+1];(e>0||T!==0)&&(h.push(R,N,I),b+=3),(t>0||T!==a-
1)&&(h.push(N,D,I),b+=3)}c.addGroup(v,b,0),v+=b})(),s===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new we(u,3)),this.setAttribute(
"normal",new we(d,3)),this.setAttribute("uv",new we(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){
return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ti=class n extends ke{constructor(e=1,t=1,i=32,r=1,a=!1,s=0,o=2*
Math.PI){super(0,e,t,i,r,a,s,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:s,
thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},qr=class n extends Oe{constructor(e=[],t=[],i=1,r=0){
super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};let a=[],s=[];function o(d,p,m,g){let f=g+1,v=[];for(let x=0;x<=
f;x++){v[x]=[];let y=d.clone().lerp(m,x/f),_=p.clone().lerp(m,x/f),b=f-x;for(let M=0;M<=b;M++)v[x][M]=M===0&&x===f?y:y.clone().lerp(_,M/b)}for(let x=0;x<
f;x++)for(let y=0;y<2*(f-x)-1;y++){let _=Math.floor(y/2);y%2==0?(l(v[x][_+1]),l(v[x+1][_]),l(v[x][_])):(l(v[x][_+1]),l(v[x+1][_+1]),l(v[x+1][_]))}}function l(d){
a.push(d.x,d.y,d.z)}function c(d,p){let m=3*d;p.x=e[m+0],p.y=e[m+1],p.z=e[m+2]}function h(d,p,m,g){g<0&&d.x===1&&(s[p]=d.x-1),m.x===0&&m.z===0&&(s[p]=
g/2/Math.PI+.5)}function u(d){return Math.atan2(d.z,-d.x)}(function(d){let p=new P,m=new P,g=new P;for(let f=0;f<t.length;f+=3)c(t[f+0],p),c(t[f+1],m),
c(t[f+2],g),o(p,m,g,d)})(r),(function(d){let p=new P;for(let m=0;m<a.length;m+=3)p.x=a[m+0],p.y=a[m+1],p.z=a[m+2],p.normalize().multiplyScalar(d),a[m+
0]=p.x,a[m+1]=p.y,a[m+2]=p.z})(i),(function(){let d=new P;for(let m=0;m<a.length;m+=3){d.x=a[m+0],d.y=a[m+1],d.z=a[m+2];let g=u(d)/2/Math.PI+.5,f=(p=d,
Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))/Math.PI+.5);s.push(g,1-f)}var p;(function(){let m=new P,g=new P,f=new P,v=new P,x=new ae,y=new ae,_=new ae;
for(let b=0,M=0;b<a.length;b+=9,M+=6){m.set(a[b+0],a[b+1],a[b+2]),g.set(a[b+3],a[b+4],a[b+5]),f.set(a[b+6],a[b+7],a[b+8]),x.set(s[M+0],s[M+1]),y.set(s[M+
2],s[M+3]),_.set(s[M+4],s[M+5]),v.copy(m).add(g).add(f).divideScalar(3);let S=u(v);h(x,M+0,m,S),h(y,M+2,g,S),h(_,M+4,f,S)}})(),(function(){for(let m=0;m<
s.length;m+=6){let g=s[m+0],f=s[m+2],v=s[m+4],x=Math.max(g,f,v),y=Math.min(g,f,v);x>.9&&y<.1&&(g<.2&&(s[m+0]+=1),f<.2&&(s[m+2]+=1),v<.2&&(s[m+4]+=1))}})()})(),
this.setAttribute("position",new we(a,3)),this.setAttribute("normal",new we(a.slice(),3)),this.setAttribute("uv",new we(s,2)),r===0?this.computeVertexNormals():
this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.
indices,e.radius,e.details)}},Bu=class n extends qr{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,r=1/i;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,
1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,
17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,
0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){
return new n(e.radius,e.detail)}},nl=new P,il=new P,zh=new P,rl=new Oi,Fu=class extends Oe{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",
this.parameters={geometry:e,thresholdAngle:t},e!==null){let r=Math.pow(10,4),a=Math.cos(pl*t),s=e.getIndex(),o=e.getAttribute("position"),l=s?s.count:
o.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d={},p=[];for(let m=0;m<l;m+=3){s?(c[0]=s.getX(m),c[1]=s.getX(m+1),c[2]=s.getX(m+2)):(c[0]=m,c[1]=m+1,
c[2]=m+2);let{a:g,b:f,c:v}=rl;if(g.fromBufferAttribute(o,c[0]),f.fromBufferAttribute(o,c[1]),v.fromBufferAttribute(o,c[2]),rl.getNormal(zh),u[0]=`${Math.
round(g.x*r)},${Math.round(g.y*r)},${Math.round(g.z*r)}`,u[1]=`${Math.round(f.x*r)},${Math.round(f.y*r)},${Math.round(f.z*r)}`,u[2]=`${Math.round(v.x*
r)},${Math.round(v.y*r)},${Math.round(v.z*r)}`,u[0]!==u[1]&&u[1]!==u[2]&&u[2]!==u[0])for(let x=0;x<3;x++){let y=(x+1)%3,_=u[x],b=u[y],M=rl[h[x]],S=rl[h[y]],
T=`${_}_${b}`,R=`${b}_${_}`;R in d&&d[R]?(zh.dot(d[R].normal)<=a&&(p.push(M.x,M.y,M.z),p.push(S.x,S.y,S.z)),d[R]=null):T in d||(d[T]={index0:c[x],index1:c[y],
normal:zh.clone()})}}for(let m in d)if(d[m]){let{index0:g,index1:f}=d[m];nl.fromBufferAttribute(o,g),il.fromBufferAttribute(o,f),p.push(nl.x,nl.y,nl.z),
p.push(il.x,il.y,il.z)}this.setAttribute("position",new we(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},It=class extends ki{constructor(e){
super(e),this.uuid=Bi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(
e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<
i;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<
i;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<
i;t++){let r=e.holes[t];this.holes.push(new ki().fromJSON(r))}return this}},$v=function(n,e,t=2){let i=e&&e.length,r=i?e[0]*t:n.length,a=If(n,0,r,t,!0),
s=[];if(!a||a.next===a.prev)return s;let o,l,c,h,u,d,p;if(i&&(a=(function(m,g,f,v){let x=[],y,_,b,M,S;for(y=0,_=g.length;y<_;y++)b=g[y]*v,M=y<_-1?g[y+
1]*v:m.length,S=If(m,b,M,v,!1),S===S.next&&(S.steiner=!0),x.push(sx(S));for(x.sort(ix),y=0;y<x.length;y++)f=rx(x[y],f);return f})(n,e,a,t)),n.length>80*
t){o=c=n[0],l=h=n[1];for(let m=t;m<r;m+=t)u=n[m],d=n[m+1],u<o&&(o=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);p=Math.max(c-o,h-l),p=p!==0?32767/p:0}return js(
a,s,t,o,l,p,0),s};function If(n,e,t,i,r){let a,s;if(r===(function(o,l,c,h){let u=0;for(let d=l,p=c-h;d<c;d+=h)u+=(o[p]-o[d])*(o[d+1]+o[p+1]),p=d;return u})(
n,e,t,i)>0)for(a=e;a<t;a+=i)s=zf(a,n[a],n[a+1],s);else for(a=t-i;a>=e;a-=i)s=zf(a,n[a],n[a+1],s);return s&&Vl(s,s.next)&&(Ys(s),s=s.next),s}function Yr(n,e){
if(!n)return n;e||(e=n);let t,i=n;do if(t=!1,i.steiner||!Vl(i,i.next)&&Pt(i.prev,i,i.next)!==0)i=i.next;else{if(Ys(i),i=e=i.prev,i===i.next)break;t=!0}while(t||
i!==e);return e}function js(n,e,t,i,r,a,s){if(!n)return;!s&&a&&(function(h,u,d,p){let m=h;do m.z===0&&(m.z=Gu(m.x,m.y,u,d,p)),m.prevZ=m.prev,m.nextZ=m.
next,m=m.next;while(m!==h);m.prevZ.nextZ=null,m.prevZ=null,(function(g){let f,v,x,y,_,b,M,S,T=1;do{for(v=g,g=null,_=null,b=0;v;){for(b++,x=v,M=0,f=0;f<
T&&(M++,x=x.nextZ,x);f++);for(S=T;M>0||S>0&&x;)M!==0&&(S===0||!x||v.z<=x.z)?(y=v,v=v.nextZ,M--):(y=x,x=x.nextZ,S--),_?_.nextZ=y:g=y,y.prevZ=_,_=y;v=x}
_.nextZ=null,T*=2}while(b>1)})(m)})(n,i,r,a);let o,l,c=n;for(;n.prev!==n.next;)if(o=n.prev,l=n.next,a?ex(n,i,r,a):Qv(n))e.push(o.i/t|0),e.push(n.i/t|0),
e.push(l.i/t|0),Ys(n),n=l.next,c=l.next;else if((n=l)===c){s?s===1?js(n=tx(Yr(n),e,t),e,t,i,r,a,2):s===2&&nx(n,e,t,i,r,a):js(Yr(n),e,t,i,r,a,1);break}}
function Qv(n){let e=n.prev,t=n,i=n.next;if(Pt(e,t,i)>=0)return!1;let r=e.x,a=t.x,s=i.x,o=e.y,l=t.y,c=i.y,h=r<a?r<s?r:s:a<s?a:s,u=o<l?o<c?o:c:l<c?l:c,
d=r>a?r>s?r:s:a>s?a:s,p=o>l?o>c?o:c:l>c?l:c,m=i.next;for(;m!==e;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=p&&Na(r,o,a,l,s,c,m.x,m.y)&&Pt(m.prev,m,m.next)>=0)return!1;
m=m.next}return!0}function ex(n,e,t,i){let r=n.prev,a=n,s=n.next;if(Pt(r,a,s)>=0)return!1;let o=r.x,l=a.x,c=s.x,h=r.y,u=a.y,d=s.y,p=o<l?o<c?o:c:l<c?l:
c,m=h<u?h<d?h:d:u<d?u:d,g=o>l?o>c?o:c:l>c?l:c,f=h>u?h>d?h:d:u>d?u:d,v=Gu(p,m,e,t,i),x=Gu(g,f,e,t,i),y=n.prevZ,_=n.nextZ;for(;y&&y.z>=v&&_&&_.z<=x;){if(y.
x>=p&&y.x<=g&&y.y>=m&&y.y<=f&&y!==r&&y!==s&&Na(o,h,l,u,c,d,y.x,y.y)&&Pt(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=p&&_.x<=g&&_.y>=m&&_.y<=f&&_!==r&&_!==s&&
Na(o,h,l,u,c,d,_.x,_.y)&&Pt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=v;){if(y.x>=p&&y.x<=g&&y.y>=m&&y.y<=f&&y!==r&&y!==s&&Na(o,h,l,u,c,d,y.
x,y.y)&&Pt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=x;){if(_.x>=p&&_.x<=g&&_.y>=m&&_.y<=f&&_!==r&&_!==s&&Na(o,h,l,u,c,d,_.x,_.y)&&Pt(_.prev,
_,_.next)>=0)return!1;_=_.nextZ}return!0}function tx(n,e,t){let i=n;do{let r=i.prev,a=i.next.next;!Vl(r,a)&&lm(r,i,i.next,a)&&qs(r,a)&&qs(a,r)&&(e.push(
r.i/t|0),e.push(i.i/t|0),e.push(a.i/t|0),Ys(i),Ys(i.next),i=n=a),i=i.next}while(i!==n);return Yr(i)}function nx(n,e,t,i,r,a){let s=n;do{let o=s.next.next;
for(;o!==s.prev;){if(s.i!==o.i&&ox(s,o)){let l=cm(s,o);return s=Yr(s,s.next),l=Yr(l,l.next),js(s,e,t,i,r,a,0),void js(l,e,t,i,r,a,0)}o=o.next}s=s.next}while(s!==
n)}function ix(n,e){return n.x-e.x}function rx(n,e){let t=(function(r,a){let s,o=a,l=-1/0,c=r.x,h=r.y;do{if(h<=o.y&&h>=o.next.y&&o.next.y!==o.y){let f=o.
x+(h-o.y)*(o.next.x-o.x)/(o.next.y-o.y);if(f<=c&&f>l&&(l=f,s=o.x<o.next.x?o:o.next,f===c))return s}o=o.next}while(o!==a);if(!s)return null;let u=s,d=s.
x,p=s.y,m,g=1/0;o=s;do c>=o.x&&o.x>=d&&c!==o.x&&Na(h<p?c:l,h,d,p,h<p?l:c,h,o.x,o.y)&&(m=Math.abs(h-o.y)/(c-o.x),qs(o,r)&&(m<g||m===g&&(o.x>s.x||o.x===
s.x&&ax(s,o)))&&(s=o,g=m)),o=o.next;while(o!==u);return s})(n,e);if(!t)return e;let i=cm(t,n);return Yr(i,i.next),Yr(t,t.next)}function ax(n,e){return Pt(
n.prev,n,e.prev)<0&&Pt(e.next,n,n.next)<0}function Gu(n,e,t,i,r){return(n=1431655765&((n=858993459&((n=252645135&((n=16711935&((n=(n-t)*r|0)|n<<8))|n<<
4))|n<<2))|n<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-i)*r|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function sx(n){let e=n,t=n;do(e.
x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Na(n,e,t,i,r,a,s,o){return(r-s)*(e-o)>=(n-s)*(a-o)&&(n-s)*(i-o)>=(t-s)*(e-o)&&
(t-s)*(a-o)>=(r-s)*(i-o)}function ox(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!(function(t,i){let r=t;do{if(r.i!==t.i&&r.next.i!==t.i&&r.i!==i.i&&r.
next.i!==i.i&&lm(r,r.next,t,i))return!0;r=r.next}while(r!==t);return!1})(n,e)&&(qs(n,e)&&qs(e,n)&&(function(t,i){let r=t,a=!1,s=(t.x+i.x)/2,o=(t.y+i.y)/
2;do r.y>o!=r.next.y>o&&r.next.y!==r.y&&s<(r.next.x-r.x)*(o-r.y)/(r.next.y-r.y)+r.x&&(a=!a),r=r.next;while(r!==t);return a})(n,e)&&(Pt(n.prev,n,e.prev)||
Pt(n,e.prev,e))||Vl(n,e)&&Pt(n.prev,n,n.next)>0&&Pt(e.prev,e,e.next)>0)}function Pt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Vl(n,e){
return n.x===e.x&&n.y===e.y}function lm(n,e,t,i){let r=sl(Pt(n,e,t)),a=sl(Pt(n,e,i)),s=sl(Pt(t,i,n)),o=sl(Pt(t,i,e));return r!==a&&s!==o||!(r!==0||!al(
n,t,e))||!(a!==0||!al(n,i,e))||!(s!==0||!al(t,n,i))||!(o!==0||!al(t,e,i))}function al(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.
y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function sl(n){return n>0?1:n<0?-1:0}function qs(n,e){return Pt(n.prev,n,n.next)<0?Pt(n,e,n.next)>=0&&Pt(
n,n.prev,e)>=0:Pt(n,e,n.prev)<0||Pt(n,n.next,e)<0}function cm(n,e){let t=new ku(n.i,n.x,n.y),i=new ku(e.i,e.x,e.y),r=n.next,a=e.prev;return n.next=e,e.
prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,a.next=i,i.prev=a,i}function zf(n,e,t,i){let r=new ku(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,
i.next=r):(r.prev=r,r.next=r),r}function Ys(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}
function ku(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}var bi=class n{static area(e){
let t=e.length,i=0;for(let r=t-1,a=0;a<t;r=a++)i+=e[r].x*e[a].y-e[a].x*e[r].y;return .5*i}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){
let i=[],r=[],a=[];Lf(e),Uf(i,e);let s=e.length;t.forEach(Lf);for(let l=0;l<t.length;l++)r.push(s),s+=t[l].length,Uf(i,t[l]);let o=$v(i,r);for(let l=0;l<
o.length;l+=3)a.push(o.slice(l,l+3));return a}};function Lf(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Uf(n,e){for(let t=0;t<e.length;t++)
n.push(e[t].x),n.push(e[t].y)}var wn=class n extends Oe{constructor(e=new It([new ae(.5,.5),new ae(-.5,.5),new ae(-.5,-.5),new ae(.5,-.5)]),t={}){super(),
this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,r=[],a=[];for(let o=0,l=e.length;o<l;o++)s(e[o]);
function s(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled===void 0||
t.bevelEnabled,p=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:p-.1,g=t.bevelOffset!==void 0?t.bevelOffset:0,f=t.bevelSegments!==
void 0?t.bevelSegments:3,v=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:lx,y,_,b,M,S,T=!1;v&&(y=v.getSpacedPoints(h),T=!0,d=!1,_=v.computeFrenetFrames(
h,!1),b=new P,M=new P,S=new P),d||(f=0,p=0,m=0,g=0);let R=o.extractPoints(c),N=R.shape,D=R.holes;if(!bi.isClockWise(N)){N=N.reverse();for(let L=0,U=D.
length;L<U;L++){let O=D[L];bi.isClockWise(O)&&(D[L]=O.reverse())}}let I=bi.triangulateShape(N,D),F=N;for(let L=0,U=D.length;L<U;L++){let O=D[L];N=N.concat(
O)}function G(L,U,O){return U||console.error("THREE.ExtrudeGeometry: vec does not exist"),L.clone().addScaledVector(U,O)}let W=N.length,k=I.length;function J(L,U,O){
let A,B,j,se=L.x-U.x,Y=L.y-U.y,re=O.x-L.x,oe=O.y-L.y,pe=se*se+Y*Y,Ae=se*oe-Y*re;if(Math.abs(Ae)>Number.EPSILON){let _e=Math.sqrt(pe),Ue=Math.sqrt(re*re+
oe*oe),He=U.x-Y/_e,ye=U.y+se/_e,Ce=((O.x-oe/Ue-He)*oe-(O.y+re/Ue-ye)*re)/(se*oe-Y*re);A=He+se*Ce-L.x,B=ye+Y*Ce-L.y;let Se=A*A+B*B;if(Se<=2)return new ae(
A,B);j=Math.sqrt(Se/2)}else{let _e=!1;se>Number.EPSILON?re>Number.EPSILON&&(_e=!0):se<-Number.EPSILON?re<-Number.EPSILON&&(_e=!0):Math.sign(Y)===Math.
sign(oe)&&(_e=!0),_e?(A=-Y,B=se,j=Math.sqrt(pe)):(A=se,B=Y,j=Math.sqrt(pe/2))}return new ae(A/j,B/j)}let X=[];for(let L=0,U=F.length,O=U-1,A=L+1;L<U;L++,
O++,A++)O===U&&(O=0),A===U&&(A=0),X[L]=J(F[L],F[O],F[A]);let he=[],ne,q=X.concat();for(let L=0,U=D.length;L<U;L++){let O=D[L];ne=[];for(let A=0,B=O.length,
j=B-1,se=A+1;A<B;A++,j++,se++)j===B&&(j=0),se===B&&(se=0),ne[A]=J(O[A],O[j],O[se]);he.push(ne),q=q.concat(ne)}for(let L=0;L<f;L++){let U=L/f,O=p*Math.
cos(U*Math.PI/2),A=m*Math.sin(U*Math.PI/2)+g;for(let B=0,j=F.length;B<j;B++){let se=G(F[B],X[B],A);ue(se.x,se.y,-O)}for(let B=0,j=D.length;B<j;B++){let se=D[B];
ne=he[B];for(let Y=0,re=se.length;Y<re;Y++){let oe=G(se[Y],ne[Y],A);ue(oe.x,oe.y,-O)}}}let V=m+g;for(let L=0;L<W;L++){let U=d?G(N[L],q[L],V):N[L];T?(M.
copy(_.normals[0]).multiplyScalar(U.x),b.copy(_.binormals[0]).multiplyScalar(U.y),S.copy(y[0]).add(M).add(b),ue(S.x,S.y,S.z)):ue(U.x,U.y,0)}for(let L=1;L<=
h;L++)for(let U=0;U<W;U++){let O=d?G(N[U],q[U],V):N[U];T?(M.copy(_.normals[L]).multiplyScalar(O.x),b.copy(_.binormals[L]).multiplyScalar(O.y),S.copy(y[L]).
add(M).add(b),ue(S.x,S.y,S.z)):ue(O.x,O.y,u/h*L)}for(let L=f-1;L>=0;L--){let U=L/f,O=p*Math.cos(U*Math.PI/2),A=m*Math.sin(U*Math.PI/2)+g;for(let B=0,j=F.
length;B<j;B++){let se=G(F[B],X[B],A);ue(se.x,se.y,u+O)}for(let B=0,j=D.length;B<j;B++){let se=D[B];ne=he[B];for(let Y=0,re=se.length;Y<re;Y++){let oe=G(
se[Y],ne[Y],A);T?ue(oe.x,oe.y+y[h-1].y,y[h-1].x+O):ue(oe.x,oe.y,u+O)}}}function Q(L,U){let O=L.length;for(;--O>=0;){let A=O,B=O-1;B<0&&(B=L.length-1);
for(let j=0,se=h+2*f;j<se;j++){let Y=W*j,re=W*(j+1);C(U+A+Y,U+B+Y,U+B+re,U+A+re)}}}function ue(L,U,O){l.push(L),l.push(U),l.push(O)}function ce(L,U,O){
E(L),E(U),E(O);let A=r.length/3,B=x.generateTopUV(i,r,A-3,A-2,A-1);w(B[0]),w(B[1]),w(B[2])}function C(L,U,O,A){E(L),E(U),E(A),E(U),E(O),E(A);let B=r.length/
3,j=x.generateSideWallUV(i,r,B-6,B-3,B-2,B-1);w(j[0]),w(j[1]),w(j[3]),w(j[1]),w(j[2]),w(j[3])}function E(L){r.push(l[3*L+0]),r.push(l[3*L+1]),r.push(l[3*
L+2])}function w(L){a.push(L.x),a.push(L.y)}(function(){let L=r.length/3;if(d){let U=0,O=W*U;for(let A=0;A<k;A++){let B=I[A];ce(B[2]+O,B[1]+O,B[0]+O)}
U=h+2*f,O=W*U;for(let A=0;A<k;A++){let B=I[A];ce(B[0]+O,B[1]+O,B[2]+O)}}else{for(let U=0;U<k;U++){let O=I[U];ce(O[2],O[1],O[0])}for(let U=0;U<k;U++){let O=I[U];
ce(O[0]+W*h,O[1]+W*h,O[2]+W*h)}}i.addGroup(L,r.length/3-L,0)})(),(function(){let L=r.length/3,U=0;Q(F,U),U+=F.length;for(let O=0,A=D.length;O<A;O++){let B=D[O];
Q(B,U),U+=B.length}i.addGroup(L,r.length/3-L,1)})()}this.setAttribute("position",new we(r,3)),this.setAttribute("uv",new we(a,2)),this.computeVertexNormals()}copy(e){
return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,i,r){if(r.shapes=[],Array.isArray(
t))for(let a=0,s=t.length;a<s;a++){let o=t[a];r.shapes.push(o.uuid)}else r.shapes.push(t.uuid);return r.options=Object.assign({},i),i.extrudePath!==void 0&&
(r.options.extrudePath=i.extrudePath.toJSON()),r})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let i=[];for(let a=0,s=e.shapes.
length;a<s;a++){let o=t[e.shapes[a]];i.push(o)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new Ul[r.type]().fromJSON(r)),new n(
i,e.options)}},lx={generateTopUV:function(n,e,t,i,r){let a=e[3*t],s=e[3*t+1],o=e[3*i],l=e[3*i+1],c=e[3*r],h=e[3*r+1];return[new ae(a,s),new ae(o,l),new ae(
c,h)]},generateSideWallUV:function(n,e,t,i,r,a){let s=e[3*t],o=e[3*t+1],l=e[3*t+2],c=e[3*i],h=e[3*i+1],u=e[3*i+2],d=e[3*r],p=e[3*r+1],m=e[3*r+2],g=e[3*
a],f=e[3*a+1],v=e[3*a+2];return Math.abs(o-h)<Math.abs(s-c)?[new ae(s,1-l),new ae(c,1-u),new ae(d,1-m),new ae(g,1-v)]:[new ae(o,1-l),new ae(h,1-u),new ae(
p,1-m),new ae(f,1-v)]}},si=class n extends qr{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2;super([-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,
1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,
10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Vu=class n extends qr{constructor(e=1,t=0){
super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={
radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},dr=class n extends Oe{constructor(e=.5,t=1,i=32,r=1,a=0,s=2*Math.PI){super(),this.
type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:a,thetaLength:s},i=Math.max(3,i);let o=[],l=[],
c=[],h=[],u=e,d=(t-e)/(r=Math.max(1,r)),p=new P,m=new ae;for(let g=0;g<=r;g++){for(let f=0;f<=i;f++){let v=a+f/i*s;p.x=u*Math.cos(v),p.y=u*Math.sin(v),
l.push(p.x,p.y,p.z),c.push(0,0,1),m.x=(p.x/t+1)/2,m.y=(p.y/t+1)/2,h.push(m.x,m.y)}u+=d}for(let g=0;g<r;g++){let f=g*(i+1);for(let v=0;v<i;v++){let x=v+
f,y=x,_=x+i+1,b=x+i+2,M=x+1;o.push(y,_,M),o.push(_,b,M)}}this.setIndex(o),this.setAttribute("position",new we(l,3)),this.setAttribute("normal",new we(
c,3)),this.setAttribute("uv",new we(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(
e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},oi=class n extends Oe{constructor(e=new It([new ae(0,.5),new ae(
-.5,-.5),new ae(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],r=[],a=[],s=[],o=0,l=0;if(Array.
isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;function c(h){let u=r.length/3,d=h.extractPoints(t),p=d.shape,
m=d.holes;bi.isClockWise(p)===!1&&(p=p.reverse());for(let f=0,v=m.length;f<v;f++){let x=m[f];bi.isClockWise(x)===!0&&(m[f]=x.reverse())}let g=bi.triangulateShape(
p,m);for(let f=0,v=m.length;f<v;f++){let x=m[f];p=p.concat(x)}for(let f=0,v=p.length;f<v;f++){let x=p[f];r.push(x.x,x.y,0),a.push(0,0,1),s.push(x.x,x.
y)}for(let f=0,v=g.length;f<v;f++){let x=g[f],y=x[0]+u,_=x[1]+u,b=x[2]+u;i.push(y,_,b),l+=3}}this.setIndex(i),this.setAttribute("position",new we(r,3)),
this.setAttribute("normal",new we(a,3)),this.setAttribute("uv",new we(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),
this}toJSON(){let e=super.toJSON();return(function(t,i){if(i.shapes=[],Array.isArray(t))for(let r=0,a=t.length;r<a;r++){let s=t[r];i.shapes.push(s.uuid)}else
i.shapes.push(t.uuid);return i})(this.parameters.shapes,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let s=t[e.shapes[r]];i.
push(s)}return new n(i,e.curveSegments)}},At=class n extends Oe{constructor(e=1,t=32,i=16,r=0,a=2*Math.PI,s=0,o=Math.PI){super(),this.type="SphereGeom\
etry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:a,thetaStart:s,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.
max(2,Math.floor(i));let l=Math.min(s+o,Math.PI),c=0,h=[],u=new P,d=new P,p=[],m=[],g=[],f=[];for(let v=0;v<=i;v++){let x=[],y=v/i,_=0;v===0&&s===0?_=
.5/t:v===i&&l===Math.PI&&(_=-.5/t);for(let b=0;b<=t;b++){let M=b/t;u.x=-e*Math.cos(r+M*a)*Math.sin(s+y*o),u.y=e*Math.cos(s+y*o),u.z=e*Math.sin(r+M*a)*
Math.sin(s+y*o),m.push(u.x,u.y,u.z),d.copy(u).normalize(),g.push(d.x,d.y,d.z),f.push(M+_,1-y),x.push(c++)}h.push(x)}for(let v=0;v<i;v++)for(let x=0;x<
t;x++){let y=h[v][x+1],_=h[v][x],b=h[v+1][x],M=h[v+1][x+1];(v!==0||s>0)&&p.push(y,_,M),(v!==i-1||l<Math.PI)&&p.push(_,b,M)}this.setIndex(p),this.setAttribute(
"position",new we(m,3)),this.setAttribute("normal",new we(g,3)),this.setAttribute("uv",new we(f,2))}copy(e){return super.copy(e),this.parameters=Object.
assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},
Hu=class n extends qr{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters=
{radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Ct=class n extends Oe{constructor(e=1,t=.4,i=12,r=48,a=2*Math.PI){super(),this.
type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:a},i=Math.floor(i),r=Math.floor(r);let s=[],o=[],l=[],c=[],
h=new P,u=new P,d=new P;for(let p=0;p<=i;p++)for(let m=0;m<=r;m++){let g=m/r*a,f=p/i*Math.PI*2;u.x=(e+t*Math.cos(f))*Math.cos(g),u.y=(e+t*Math.cos(f))*
Math.sin(g),u.z=t*Math.sin(f),o.push(u.x,u.y,u.z),h.x=e*Math.cos(g),h.y=e*Math.sin(g),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(m/r),c.
push(p/i)}for(let p=1;p<=i;p++)for(let m=1;m<=r;m++){let g=(r+1)*p+m-1,f=(r+1)*(p-1)+m-1,v=(r+1)*(p-1)+m,x=(r+1)*p+m;s.push(g,f,x),s.push(f,v,x)}this.
setIndex(s),this.setAttribute("position",new we(o,3)),this.setAttribute("normal",new we(l,3)),this.setAttribute("uv",new we(c,2))}copy(e){return super.
copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},
Xu=class n extends Oe{constructor(e=1,t=.4,i=64,r=8,a=2,s=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:i,
radialSegments:r,p:a,q:s},i=Math.floor(i),r=Math.floor(r);let o=[],l=[],c=[],h=[],u=new P,d=new P,p=new P,m=new P,g=new P,f=new P,v=new P;for(let y=0;y<=
i;++y){let _=y/i*a*Math.PI*2;x(_,a,s,e,p),x(_+.01,a,s,e,m),f.subVectors(m,p),v.addVectors(m,p),g.crossVectors(f,v),v.crossVectors(g,f),g.normalize(),v.
normalize();for(let b=0;b<=r;++b){let M=b/r*Math.PI*2,S=-t*Math.cos(M),T=t*Math.sin(M);u.x=p.x+(S*v.x+T*g.x),u.y=p.y+(S*v.y+T*g.y),u.z=p.z+(S*v.z+T*g.
z),l.push(u.x,u.y,u.z),d.subVectors(u,p).normalize(),c.push(d.x,d.y,d.z),h.push(y/i),h.push(b/r)}}for(let y=1;y<=i;y++)for(let _=1;_<=r;_++){let b=(r+
1)*(y-1)+(_-1),M=(r+1)*y+(_-1),S=(r+1)*y+_,T=(r+1)*(y-1)+_;o.push(b,M,T),o.push(M,S,T)}function x(y,_,b,M,S){let T=Math.cos(y),R=Math.sin(y),N=b/_*y,D=Math.
cos(N);S.x=M*(2+D)*.5*T,S.y=M*(2+D)*R*.5,S.z=M*Math.sin(N)*.5}this.setIndex(o),this.setAttribute("position",new we(l,3)),this.setAttribute("normal",new we(
c,3)),this.setAttribute("uv",new we(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(
e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},Zs=class n extends Oe{constructor(e=new zl(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),t=64,i=1,r=8,a=!1){
super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:a};let s=e.computeFrenetFrames(t,a);this.tangents=
s.tangents,this.normals=s.normals,this.binormals=s.binormals;let o=new P,l=new P,c=new ae,h=new P,u=[],d=[],p=[],m=[];function g(f){h=e.getPointAt(f/t,
h);let v=s.normals[f],x=s.binormals[f];for(let y=0;y<=r;y++){let _=y/r*Math.PI*2,b=Math.sin(_),M=-Math.cos(_);l.x=M*v.x+b*x.x,l.y=M*v.y+b*x.y,l.z=M*v.
z+b*x.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,u.push(o.x,o.y,o.z)}}(function(){for(let f=0;f<t;f++)g(f);g(a===!1?
t:0),(function(){for(let f=0;f<=t;f++)for(let v=0;v<=r;v++)c.x=f/t,c.y=v/r,p.push(c.x,c.y)})(),(function(){for(let f=1;f<=t;f++)for(let v=1;v<=r;v++){
let x=(r+1)*(f-1)+(v-1),y=(r+1)*f+(v-1),_=(r+1)*f+v,b=(r+1)*(f-1)+v;m.push(x,y,b),m.push(y,_,b)}})()})(),this.setIndex(m),this.setAttribute("position",
new we(u,3)),this.setAttribute("normal",new we(d,3)),this.setAttribute("uv",new we(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},
e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new Ul[e.path.type]().fromJSON(
e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},Wu=class extends Oe{constructor(e=null){if(super(),this.type="WireframeGeometry",this.
parameters={geometry:e},e!==null){let t=[],i=new Set,r=new P,a=new P;if(e.index!==null){let s=e.attributes.position,o=e.index,l=e.groups;l.length===0&&
(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let u=l[c],d=u.start;for(let p=d,m=d+u.count;p<m;p+=3)for(let g=0;g<3;g++){
let f=o.getX(p+g),v=o.getX(p+(g+1)%3);r.fromBufferAttribute(s,f),a.fromBufferAttribute(s,v),Df(r,a,i)===!0&&(t.push(r.x,r.y,r.z),t.push(a.x,a.y,a.z))}}}else{
let s=e.attributes.position;for(let o=0,l=s.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,u=3*o+(c+1)%3;r.fromBufferAttribute(s,h),a.fromBufferAttribute(
s,u),Df(r,a,i)===!0&&(t.push(r.x,r.y,r.z),t.push(a.x,a.y,a.z))}}this.setAttribute("position",new we(t,3))}}copy(e){return super.copy(e),this.parameters=
Object.assign({},e.parameters),this}};function Df(n,e,t){let i=`${n.x},${n.y},${n.z}-${e.x},${e.y},${e.z}`,r=`${e.x},${e.y},${e.z}-${n.x},${n.y},${n.z}`;
return t.has(i)!==!0&&t.has(r)!==!0&&(t.add(i),t.add(r),!0)}var N_=Object.freeze({__proto__:null,BoxGeometry:pt,CapsuleGeometry:jr,CircleGeometry:vt,ConeGeometry:Ti,
CylinderGeometry:ke,DodecahedronGeometry:Bu,EdgesGeometry:Fu,ExtrudeGeometry:wn,IcosahedronGeometry:si,LatheGeometry:Vt,OctahedronGeometry:Vu,PlaneGeometry:rt,
PolyhedronGeometry:qr,RingGeometry:dr,ShapeGeometry:oi,SphereGeometry:At,TetrahedronGeometry:Hu,TorusGeometry:Ct,TorusKnotGeometry:Xu,TubeGeometry:Zs,
WireframeGeometry:Wu});var Te=class extends hr{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},
this.color=new be(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=
1,this.emissive=new be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.
normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.
alphaMap=null,this.envMap=null,this.envMapRotation=new Et,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="ro\
und",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.
copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,
this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,
this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.
displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,
this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,
this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,
this.flatShading=e.flatShading,this.fog=e.fog,this}},nn=class extends Te{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=
!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=
null,this.clearcoatNormalScale=new ae(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Kt(
2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=
[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new be(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=
null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new be(1,1,1),this.specularIntensity=1,this.specularIntensityMap=
null,this.specularColor=new be(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=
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
this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function ol(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function cx(n){return ArrayBuffer.
isView(n)&&!(n instanceof DataView)}var Za=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=
t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],a=t[i-1];t:{e:{let s;
n:{i:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<a)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(a=r,
r=t[++i],e<r)break e}s=t.length;break n}if(e>=a)break t;{let o=t[1];e<o&&(i=2,a=o);for(let l=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(
0);if(i===l)break;if(r=a,a=t[--i-1],e>=a)break e}s=i,i=0}}for(;i<s;){let o=i+s>>>1;e<t[o]?s=o:i=o+1}if(r=t[i],a=t[i-1],a===void 0)return this._cachedIndex=
0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,
a,r)}return this.interpolate_(i,a,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,
r=this.valueSize,a=e*r;for(let s=0;s!==r;++s)t[s]=i[a+s];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ju=class extends Za{constructor(e,t,i,r){
super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ip,endingEnd:Ip}}intervalChanged_(e,t,i){
let r=this.parameterPositions,a=e-2,s=e+1,o=r[a],l=r[s];if(o===void 0)switch(this.getSettings_().endingStart){case zp:a=e,o=2*t-i;break;case Lp:a=r.length-
2,o=t+r[a]-r[a+1];break;default:a=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case zp:s=e,l=2*i-t;break;case Lp:s=1,l=i+r[1]-r[0];break;default:
s=e-1,l=t}let c=.5*(i-t),h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=a*h,this._offsetNext=s*h}interpolate_(e,t,i,r){
let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,m=(i-
t)/(r-t),g=m*m,f=g*m,v=-d*f+2*d*g-d*m,x=(1+d)*f+(-1.5-2*d)*g+(-.5+d)*m+1,y=(-1-p)*f+(1.5+p)*g+.5*m,_=p*f-p*g;for(let b=0;b!==o;++b)a[b]=v*s[h+b]+x*s[c+
b]+y*s[l+b]+_*s[u+b];return a}},qu=class extends Za{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,
o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(r-t),u=1-h;for(let d=0;d!==o;++d)a[d]=s[c+d]*u+s[l+d]*h;return a}},Yu=class extends Za{constructor(e,t,i,r){super(
e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},ii=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track n\
ame is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ol(t,this.
TimeBufferType),this.values=ol(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.
toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:ol(e.times,Array),values:ol(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&
(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Yu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){
return new qu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ju(this.times,this.values,this.getValueSize(),
e)}setInterpolation(e){let t;switch(e){case fl:t=this.InterpolantFactoryMethodDiscrete;break;case du:t=this.InterpolantFactoryMethodLinear;break;case eh:
t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.
createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(i);this.setInterpolation(this.DefaultInterpolation)}return console.warn("\
THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:
return fl;case this.InterpolantFactoryMethodLinear:return du;case this.InterpolantFactoryMethodSmooth:return eh}}getValueSize(){return this.values.length/
this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,
r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,a=0,s=r-1;for(;a!==r&&i[a]<e;)++a;for(;s!==-1&&i[s]>t;)--s;if(++s,a!==0||
s!==r){a>=s&&(s=Math.max(s,1),a=s-1);let o=this.getValueSize();this.times=i.slice(a,s),this.values=this.values.slice(a*o,s*o)}return this}validate(){let e=!0,
t=this.getValueSize();t-Math.floor(t)!=0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,
a=i.length;a===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let s=null;for(let o=0;o!==a;o++){let l=i[o];if(typeof l=="number"&&
isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(s!==null&&s>l){console.error("THREE.KeyframeTrack: \
Out of order keys.",this,o,l,s),e=!1;break}s=l}if(r!==void 0&&cx(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){console.error("THREE.Key\
frameTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),
r=this.getInterpolation()===eh,a=e.length-1,s=1;for(let o=1;o<a;++o){let l=!1,c=e[o];if(c!==e[o+1]&&(o!==1||c!==e[0]))if(r)l=!0;else{let h=o*i,u=h-i,d=h+
i;for(let p=0;p!==i;++p){let m=t[h+p];if(m!==t[u+p]||m!==t[d+p]){l=!0;break}}}if(l){if(o!==s){e[s]=e[o];let h=o*i,u=s*i;for(let d=0;d!==i;++d)t[u+d]=t[h+
d]}++s}}if(a>0){e[s]=e[a];for(let o=a*i,l=s*i,c=0;c!==i;++c)t[l+c]=t[o+c];++s}return s!==e.length?(this.times=e.slice(0,s),this.values=t.slice(0,s*i)):
(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);return i.createInterpolant=
this.createInterpolant,i}};ii.prototype.TimeBufferType=Float32Array,ii.prototype.ValueBufferType=Float32Array,ii.prototype.DefaultInterpolation=du;var Hr=class extends ii{constructor(e,t,i){
super(e,t,i)}};Hr.prototype.ValueTypeName="bool",Hr.prototype.ValueBufferType=Array,Hr.prototype.DefaultInterpolation=fl,Hr.prototype.InterpolantFactoryMethodLinear=
void 0,Hr.prototype.InterpolantFactoryMethodSmooth=void 0;var Zu=class extends ii{};Zu.prototype.ValueTypeName="color";var Ju=class extends ii{};Ju.prototype.
ValueTypeName="number";var Ku=class extends Za{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.
valueSize,l=(i-t)/(r-t),c=e*o;for(let h=c+o;c!==h;c+=4)ct.slerpFlat(a,0,s,c-o,s,c,l);return a}},Dl=class extends ii{InterpolantFactoryMethodLinear(e){
return new Ku(this.times,this.values,this.getValueSize(),e)}};Dl.prototype.ValueTypeName="quaternion",Dl.prototype.InterpolantFactoryMethodSmooth=void 0;
var Xr=class extends ii{constructor(e,t,i){super(e,t,i)}};Xr.prototype.ValueTypeName="string",Xr.prototype.ValueBufferType=Array,Xr.prototype.DefaultInterpolation=
fl,Xr.prototype.InterpolantFactoryMethodLinear=void 0,Xr.prototype.InterpolantFactoryMethodSmooth=void 0;var $u=class extends ii{};$u.prototype.ValueTypeName=
"vector";var Qu=class{constructor(e,t,i){let r=this,a,s=!1,o=0,l=0,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){
l++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,l),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,l),o===l&&(s=!1,r.onLoad!==
void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return a?a(h):h},this.setURLModifier=function(h){
return a=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),
this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],m=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return m}return null}}},
hx=new Qu,ed=class{constructor(e){this.manager=e!==void 0?e:hx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",
this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise((function(r,a){i.load(e,r,t,a)}))}parse(){}setCrossOrigin(e){return this.crossOrigin=
e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){
return this.requestHeader=e,this}};ed.DEFAULT_MATERIAL_NAME="__DEFAULT";var Nl=class extends $t{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new be(e),this.intensity=t}dispose(){}copy(e,t){return super.
copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.
intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),
this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),
this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Ol=class extends Nl{constructor(e,t,i){
super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy($t.DEFAULT_UP),this.updateMatrix(),this.groundColor=new be(t)}copy(e,t){
return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Lh=new Pe,Nf=new P,Of=new P,td=class{constructor(e){this.camera=e,this.intensity=1,
this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ae(512,512),this.map=null,this.mapPass=null,this.matrix=new Pe,this.autoUpdate=
!0,this.needsUpdate=!1,this._frustum=new ja,this._frameExtents=new ae(1,1),this._viewportCount=1,this._viewports=[new gt(0,0,1,1)]}getViewportCount(){
return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Nf.setFromMatrixPosition(e.matrixWorld),
t.position.copy(Nf),Of.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Of),t.updateMatrixWorld(),Lh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),
this._frustum.setFromProjectionMatrix(Lh),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Lh)}getViewport(e){return this._viewports[e]}getFrameExtents(){
return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.
intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){
let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),
this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).
object,delete e.camera.matrix,e}};var O_=new Pe,B_=new P,F_=new P;var nd=class extends td{constructor(){super(new qa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Bl=class extends Nl{constructor(e,t){super(e,
t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy($t.DEFAULT_UP),this.updateMatrix(),this.target=new $t,this.shadow=new nd}dispose(){
this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var G_=new Pe,k_=new Pe,V_=new Pe;var H_=new P,X_=new ct,W_=new P,j_=new P;var q_=new P,Y_=new ct,Z_=new P,J_=new P;var pd="\\[\\]\\.:\\/",ux=new RegExp("["+pd+"]","g"),Uh="[^"+pd+"]",dx="[^"+pd.replace("\\.","")+"]",px=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace(
"WC",Uh)+/(WCOD+)?/.source.replace("WCOD",dx)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Uh)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Uh)+"$"),
fx=["material","materials","bones","map"],wt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.
parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?
new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(ux,"")}static parseTrackName(e){let t=px.exec(e);if(t===
null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},
r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let a=i.nodeName.substring(r+1);fx.indexOf(a)!==-1&&(i.nodeName=i.nodeName.substring(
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
this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};wt.Composite=class{constructor(n,e,t){let i=t||wt.parseTrackName(
e);this._targetGroup=n,this._bindings=n.subscribe_(e,i)}getValue(n,e){this.bind();let t=this._targetGroup.nCachedObjects_,i=this._bindings[t];i!==void 0&&
i.getValue(n,e)}setValue(n,e){let t=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=t.length;i!==r;++i)t[i].setValue(n,e)}bind(){let n=this.
_bindings;for(let e=this._targetGroup.nCachedObjects_,t=n.length;e!==t;++e)n[e].bind()}unbind(){let n=this._bindings;for(let e=this._targetGroup.nCachedObjects_,
t=n.length;e!==t;++e)n[e].unbind()}},wt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},wt.prototype.Versioning={None:0,
NeedsUpdate:1,MatrixWorldNeedsUpdate:2},wt.prototype.GetterByBindingType=[wt.prototype._getValue_direct,wt.prototype._getValue_array,wt.prototype._getValue_arrayElement,
wt.prototype._getValue_toArray],wt.prototype.SetterByBindingTypeAndVersioning=[[wt.prototype._setValue_direct,wt.prototype._setValue_direct_setNeedsUpdate,
wt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_array,wt.prototype._setValue_array_setNeedsUpdate,wt.prototype._setValue_array_setMatrixWorldNeedsUpdate],
[wt.prototype._setValue_arrayElement,wt.prototype._setValue_arrayElement_setNeedsUpdate,wt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],
[wt.prototype._setValue_fromArray,wt.prototype._setValue_fromArray_setNeedsUpdate,wt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var K_=new Float32Array(1);var $_=new Pe;var Q_=new ae;var eM=new P,tM=new P;var nM=new P;var iM=new P,rM=new Pe,aM=new Pe;var sM=new P,oM=new be,lM=new be;var cM=new P,hM=new P,uM=new P;var dM=new P,pM=new Vs;var fM=new ri;var mM=new P;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}})),typeof window<"u"&&(window.__THREE__?
console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var H=(n,e=1)=>{let t=new be(n);return[t.r*e,t.g*e,t.b*e]},Mt=new P,fd=new Pe,K=(n=0,e=0,t=0,i=0,r=0,a=0,s=1)=>new Pe().compose(new P(n,e,t),new ct().
setFromEuler(new Et(r,i,a,"YXZ")),new P(s,s,s)),ze=class{constructor(){this.p=[],this.n=[],this.c=[],this.uv=[]}v3(e,t){return Mt.set(...t),e&&Mt.applyMatrix4(
e),[Mt.x,Mt.y,Mt.z]}tri(e,t,i,r,a=r,s=r,o,l,c){if(!o){let h=t[0]-e[0],u=t[1]-e[1],d=t[2]-e[2],p=i[0]-e[0],m=i[1]-e[1],g=i[2]-e[2],f=[u*g-d*m,d*p-h*g,h*
m-u*p],v=Math.hypot(...f)||1;o=l=c=f.map(x=>x/v)}this.p.push(...e,...t,...i),this.n.push(...o,...l,...c),this.c.push(...r,...a,...s),this.uv.push(0,0,
0,0,0,0)}quad(e,t,i,r,a,s=a){this.tri(e,t,i,a,a,s),this.tri(e,i,r,a,s,s)}poli(e,t,i){let r=t.map(a=>this.v3(e,a));for(let a=1;a<r.length-1;a++)this.tri(
r[0],r[a],r[a+1],i)}box(e,t,i,r,a,{ao:s=.55,su:o=1.12,y0:l=0}={}){let c=t/2,h=r/2,u=a.map(f=>f*s),d=a.map(f=>f*o),p=(f,v,x)=>this.v3(e,[f,v,x]),m=l,g=l+
i;return this.quad(p(-c,m,h),p(c,m,h),p(c,g,h),p(-c,g,h),u,a),this.quad(p(c,m,-h),p(-c,m,-h),p(-c,g,-h),p(c,g,-h),u,a),this.quad(p(c,m,h),p(c,m,-h),p(
c,g,-h),p(c,g,h),u,a),this.quad(p(-c,m,-h),p(-c,m,h),p(-c,g,h),p(-c,g,-h),u,a),this.quad(p(-c,g,h),p(c,g,h),p(c,g,-h),p(-c,g,-h),d),this}cil(e,t,i,r,a,s,{
ao:o=.6,su:l=1.1,y0:c=0,tappo:h=!0}={}){let u=s.map(f=>f*o),d=s.map(f=>f*l),p=new Xe().setFromMatrix4(e||fd),m=(f,v,x)=>this.v3(e,[Math.cos(f)*v,x,Math.
sin(f)*v]),g=f=>(Mt.set(Math.cos(f)*r,t-i,Math.sin(f)*r).applyMatrix3(p).normalize(),[Mt.x,Mt.y,Mt.z]);for(let f=0;f<a;f++){let v=f/a*Math.PI*2,x=(f+1)/
a*Math.PI*2,y=m(v,t,c),_=m(x,t,c),b=m(x,i,c+r),M=m(v,i,c+r),S=g(v),T=g(x);this.tri(y,b,_,u,s,u,S,T,T),this.tri(y,M,b,u,s,s,S,S,T),h&&this.tri(this.v3(
e,[0,c+r,0]),b,M,d)}return this}sfera(e,t,i,r=14,{y:a=0,ao:s=.7}={}){let o=new Xe().setFromMatrix4(e||fd),l=Math.ceil(r*.6),c=(h,u)=>{let d=u/r*Math.PI*
2,p=h/l*Math.PI,m=[Math.sin(p)*Math.cos(d),Math.cos(p),Math.sin(p)*Math.sin(d)],g=i.map(f=>f*(s+(1-s)*(m[1]*.5+.5)));return Mt.set(...m).applyMatrix3(
o).normalize(),[this.v3(e,[m[0]*t,m[1]*t+a,m[2]*t]),g,[Mt.x,Mt.y,Mt.z]]};for(let h=0;h<l;h++)for(let u=0;u<r;u++){let d=c(h,u),p=c(h+1,u),m=c(h+1,u+1),
g=c(h,u+1);h&&this.tri(d[0],g[0],m[0],d[1],g[1],m[1],d[2],g[2],m[2]),h<l-1&&this.tri(d[0],m[0],p[0],d[1],m[1],p[1],d[2],m[2],p[2])}return this}prisma(e,t,i,r,{
fianco:a=r,ao:s=.6}={}){let o=i/2,l=Math.max(...t.map(d=>d[1])),c=Math.min(...t.map(d=>d[1])),h=(d,p)=>p.map(m=>m*mx(s,1.05,(d-c)/(l-c||1))),u=bi.triangulateShape(
t.map(d=>new ae(...d)),[]);for(let d of u){let[p,m,g]=d.map(f=>t[f]);this.tri(this.v3(e,[p[0],p[1],o]),this.v3(e,[m[0],m[1],o]),this.v3(e,[g[0],g[1],o]),
h(p[1],a),h(m[1],a),h(g[1],a)),this.tri(this.v3(e,[g[0],g[1],-o]),this.v3(e,[m[0],m[1],-o]),this.v3(e,[p[0],p[1],-o]),h(g[1],a),h(m[1],a),h(p[1],a))}for(let d=0;d<
t.length;d++){let p=t[d],m=t[(d+1)%t.length],g=h(p[1],r),f=h(m[1],r),v=this.v3(e,[p[0],p[1],o]),x=this.v3(e,[p[0],p[1],-o]),y=this.v3(e,[m[0],m[1],-o]),
_=this.v3(e,[m[0],m[1],o]);this.tri(v,x,y,g,g,f),this.tri(v,y,_,g,f,f)}return this}geo(){let e=new Oe;return e.setAttribute("position",new we(this.p,3)),
e.setAttribute("normal",new we(this.n,3)),e.setAttribute("color",new we(this.c,3)),e}},mx=(n,e,t)=>n+(e-n)*t;function Ze(n,e,t,{srgb:i=!0,rep:r=!1,pix:a=!1}={}){
let s=document.createElement("canvas");s.width=n,s.height=e;let o=s.getContext("2d");t(o,n,e);let l=new Cl(s);return i&&(l.colorSpace=ln),r&&(l.wrapS=
l.wrapT=lr),a?(l.magFilter=Dn,l.minFilter=ni,l.generateMipmaps=!1):l.anisotropy=8,l.ctx=o,l}var Hl=5,ht=n=>{Hl=n},te=()=>(Hl=Math.imul(Hl,1664525)+1013904223>>>
0,Hl/4294967296);ze.prototype.da=function(n,e,t,{ao:i=1,su:r=1}={}){let a=e.index?e.toNonIndexed():e,s=a.attributes.position,o=a.attributes.normal,l=new Xe().
setFromMatrix4(n||fd);e.computeBoundingBox();let c=e.boundingBox.min.y,h=e.boundingBox.max.y-c||1;for(let u=0;u<s.count;u++){Mt.fromBufferAttribute(s,
u);let d=(Mt.y-c)/h,p=typeof t=="function"?t(Mt.x,Mt.y,Mt.z):t,m=i+(r-i)*d;n&&Mt.applyMatrix4(n),this.p.push(Mt.x,Mt.y,Mt.z),Mt.fromBufferAttribute(o,
u).applyMatrix3(l).normalize(),this.n.push(Mt.x,Mt.y,Mt.z),this.c.push(p[0]*m,p[1]*m,p[2]*m),this.uv.push(0,0)}return this};ze.prototype.tornio=function(n,e,t,i,r){
return this.da(n,new Vt(e.map(a=>new ae(Math.max(1e-4,a[0]),a[1])),t),i,r)};function md(n){return Ze(128,128,(e,t,i)=>{let r=n==="cono"?null:n==="riga"?e.createLinearGradient(0,0,0,i):e.createRadialGradient(64,64,0,64,64,64);if(r)
n==="riga"?(r.addColorStop(0,"rgba(255,255,255,0)"),r.addColorStop(.5,"rgba(255,255,255,1)"),r.addColorStop(1,"rgba(255,255,255,0)")):(r.addColorStop(
0,"rgba(255,255,255,1)"),r.addColorStop(.35,"rgba(255,255,255,.45)"),r.addColorStop(1,"rgba(255,255,255,0)")),e.fillStyle=r,e.fillRect(0,0,t,i);else{let a=e.
createImageData(t,i);for(let s=0;s<i;s++)for(let o=0;o<t;o++){let l=o/t,c=(s/i-.5)*2,h=.16+.62*l,u=Math.max(0,1-(c/h)**2)*Math.max(0,1-l)**1.3*Math.min(
1,l*9),d=(s*t+o)*4;a.data[d]=a.data[d+1]=a.data[d+2]=255,a.data[d+3]=u*255}e.putImageData(a,0,0)}},{srgb:!1})}var Ka=.016666666666666666,gr=24,Re=(n,e,t)=>Math.max(e,Math.min(t,n)),fe=(n,e,t)=>n+(e-n)*t,ge=n=>(n=Re(n,0,1),n*n*(3-2*n)),li=(n,e)=>(n%e+e)%e,hm=(n,e)=>Math.
atan2(Math.sin(n-e),Math.cos(n-e)),vr=n=>{let e=n>>>0;return()=>(e=Math.imul(e,1664525)+1013904223>>>0,e/4294967296)};function um(n,e){let t=e.scena,i=new Hs,{P:r,N:a,LUNG:s}=e.T;i.background=new be(t.sfondo),i.fog=new wl(t.nebbia.colore,t.nebbia.gara[0],t.nebbia.gara[1]);
let o=new Hs;o.background=new be(t.riflessi.fondo);for(let[d,p,m,g,f,v,x,y]of t.riflessi.luci){let _=new ve(new pt(g,f,v),new je({color:new be(x).multiplyScalar(
y)}));_.position.set(d,p,m),o.add(_)}let l=new Ya(n);i.environment=l.fromScene(o,.03).texture,i.environmentIntensity=.55,l.dispose();let c={opaco:new Te(
{vertexColors:!0,roughness:.72,metalness:0}),lucido:new Te({vertexColors:!0,roughness:.24,metalness:.12}),cromo:new Te({vertexColors:!0,roughness:.16,
metalness:.9,envMap:i.environment,envMapIntensity:1.9}),luce:new je({vertexColors:!0})},h={S:i,C:e,mat:c,luci:{},FO:new ze,FL:new ze,FC:new ze,FN:new ze,
sfTondo:md("tondo")},u=md("riga");return h.metti=(d,p,{ombra:m=!0,riceve:g=!0}={})=>{let f=new ve(d,p);return f.castShadow=m,f.receiveShadow=g,i.add(f),
f},h.alone=(d,p,m=u)=>new je({color:new be(d),map:m,transparent:!0,opacity:p,blending:pr,depthWrite:!1,side:Ut,fog:!0}),h.serie=(d,p)=>{let m=[],g=Math.
round(e.T.sDi(d)/s*a),f=p>d?Math.round(e.T.sDi(p)/s*a):a+Math.round(e.T.sDi(p)/s*a);for(;g<=f;g++)m.push(g);return m},h.nastro=(d,p,m,g,f)=>{let v=[],
x=[],y=[];d.forEach((M,S)=>{let T=r[li(M,a)],R=(T.h??0)+g,N=typeof p=="function"?p(T):p;v.push(T.x+T.nx*(N-m),R,T.z+T.nz*(N-m),T.x+T.nx*(N+m),R,T.z+T.
nz*(N+m)),x.push(S*.1,0,S*.1,1),S&&y.push(S*2-2,S*2-1,S*2,S*2-1,S*2+1,S*2)});let _=new Oe;_.setAttribute("position",new we(v,3)),_.setAttribute("uv",new we(
x,2)),_.setIndex(y);let b=new ve(_,f);return b.renderOrder=2,i.add(b),b},h.chiudi=()=>{h.metti(h.FO.geo(),c.opaco),h.metti(h.FL.geo(),c.lucido),h.metti(
h.FC.geo(),c.cromo),h.metti(h.FN.geo(),c.luce,{ombra:!1,riceve:!1}),h.tri=["FO","FL","FC","FN"].map(d=>h[d].p.length/9|0)},h}var dm=.42;function pm(n){let e=n.length/3,t=[];for(let i of[1,-1])for(let r of[1,-1]){let a=9,s=-9,o=0;for(let l=0;l<e;l++){let c=n[l*3]*i,h=n[l*3+2]*
r;n[l*3+1]>.03||c<.12||h<.1||(a=Math.min(a,c),s=Math.max(s,c),o=Math.max(o,h))}t.push(s>0?{a:i*(a+s)/2,b:r*(o-.03)}:{a:i*.33,b:r*.24})}return t}function fm(n,e,t,i,r){
let a=Math.cos(i),s=Math.sin(i),o=r(e,t);return n.map(({a:l,b:c})=>{let h=r(e+a*l-s*c,t+s*l+a*c);return Math.abs(h-o)>dm?o:h})}function mm(n,e){let t=(n[0].
a+n[1].a-n[2].a-n[3].a)/2,i=(n[0].b-n[1].b+n[2].b-n[3].b)/2;return{bec:Re(Math.atan2((e[0]+e[1]-e[2]-e[3])/2,t),-.7,.7),rol:Re(-Math.atan2((e[0]-e[1]+
e[2]-e[3])/2,i),-.5,.5)}}function gm(n,e,t,i,r,a,s,o){let l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),u=Math.sin(s),d=Math.cos(a),p=Math.sin(a),m=0;for(let{
a:g,b:f}of n){let v=g*h,x=g*u*p+f*d,y=o(e+l*v-c*x,i+c*v+l*x),_=y-(t+g*u*d-f*p);_>m&&y-t<dm&&(m=_)}return m}var Xl=new Map,gx=52;function vx(n){let e=new DataView(n);if(e.getUint32(0)!==1414812211)throw Error("modello non riconosciuto");let t=e.getUint32(4,!0),
i=[8,12,16].map(d=>e.getUint32(d,!0)),r=20,a=new be,s=new Float32Array(t*3),o=new Float32Array(t*3),l=new Float32Array(t*3),c=new Float32Array(t*3);for(let d=0;d<
t;d++){let p=r+d*16;for(let f=0;f<3;f++)s[d*3+f]=e.getInt16(p+f*2,!0)/8192,o[d*3+f]=e.getInt8(p+6+f)/127,l[d*3+f]=e.getInt8(p+9+f)/127;let m=e.getUint8(
p+15),g=m===3?1.5:m===1?1.25:1.12;a.setRGB(e.getUint8(p+12)/255,e.getUint8(p+13)/255,e.getUint8(p+14)/255,ln),c[d*3]=a.r*g,c[d*3+1]=a.g*g,c[d*3+2]=a.b*
g}let h=new Oe;h.setAttribute("position",new lt(s,3)),h.setAttribute("normal",new lt(o,3)),h.setAttribute("liscia",new lt(l,3)),h.setAttribute("color",
new lt(c,3)),h.setIndex(new lt(new Uint16Array(n.slice(r+t*16)),1));let u=0;return i.forEach((d,p)=>{d&&h.addGroup(u,d,p),u+=d}),h.computeBoundingBox(),
h.computeBoundingSphere(),h}function Js(n,e,t=""){if(!Xl.has(n)){let i=fetch(`${e}${n}.bin${t&&"?v="+t}`).then(r=>{if(!r.ok)throw Error(`auto ${n}: ${r.
status}`);return r.arrayBuffer()}).then(vx);i.catch(()=>Xl.delete(n)),Xl.set(n,i)}return Xl.get(n)}var xx=()=>Ze(64,64,n=>{let e=n.createRadialGradient(
32,32,0,32,32,32);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.55,"rgba(255,255,255,.85)"),e.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=
e,n.fillRect(0,0,64,64)},{srgb:!1});function yx(n){n.matAuto??(n.matAuto=[new Te({vertexColors:!0,roughness:.22,metalness:.18,envMap:n.S.environment,envMapIntensity:1.15}),
new Te({vertexColors:!0,roughness:.75}),new je({vertexColors:!0})]);for(let e of n.matAuto)Object.assign(e,{stencilWrite:!0,stencilFunc:$f,stencilZPass:Jf});
n.contorno??(n.contorno=new xn({side:Ut,stencilWrite:!0,stencilFunc:Kf,uniforms:{s:{value:.0016}},vertexShader:"attribute vec3 liscia;uniform float s;\
void main(){vec4 q=modelViewMatrix*vec4(position,1.);vec3 n=normalize(normalMatrix*liscia);q.xyz+=n*s*-q.z;q.xyz*=1.-.1/length(q.xyz);gl_Position=proj\
ectionMatrix*q;}",fragmentShader:"void main(){gl_FragColor=vec4(.009,.011,.03,1.);}"})),n.contornoForte??(n.contornoForte=n.contorno.clone()),n.matSagoma??
(n.matSagoma=new xn({uniforms:{c:{value:new be(n.C.scena.freccia||"#5dffd0")}},vertexShader:"void main(){vec4 q=modelViewMatrix*vec4(position,1.);q.xy\
z*=1.-1./length(q.xyz);gl_Position=projectionMatrix*q;}",fragmentShader:"uniform vec3 c;void main(){gl_FragColor=vec4(c,.5);}",blending:Ff,depthFunc:id,
depthWrite:!1})),n.matOmbra??(n.matOmbra=new je({map:xx(),color:"#1a0c08",transparent:!0,opacity:.62,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3}))}
var vm=(n,e,t)=>{let i=o=>o>.008856?Math.cbrt(o):7.787*o+.13793103448275862,r=i((n*.4124+e*.3576+t*.1805)/.95047),a=i(n*.2126+e*.7152+t*.0722),s=i((n*
.0193+e*.1192+t*.9505)/1.08883);return[116*a-16,500*(r-a),200*(a-s)]};function _x(n,e){let t=n.attributes.color,i=n.attributes.position,r=n.index,a=n.
groups[0]?.count??r.count,s=new be(e),o=vm(s.r,s.g,s.b),l=new P,c=new P,h=new P,u=0,d=0;for(let p=0;p<a;p+=3){let[m,g,f]=[0,1,2].map(y=>r.getX(p+y));l.
fromBufferAttribute(i,m),c.fromBufferAttribute(i,g),h.fromBufferAttribute(i,f);let v=Math.max(0,c.sub(l).cross(h.sub(l)).y),x=vm(t.getX(m)*.88,t.getY(
m)*.88,t.getZ(m)*.88);u+=v*Math.hypot(x[0]-o[0],x[1]-o[1],x[2]-o[2]),d+=v}return u/(d||1)}function xm(n,e,t=1){var h;yx(n);let i=new _t,r=new ve(e,n.matAuto),
a=_x(e,n.strada||"#808080"),s=new ve(e,a<gx?n.contornoForte:n.contorno);r.castShadow=!0,r.receiveShadow=!0;let o=new ve(e,n.matSagoma);r.renderOrder=2,
s.renderOrder=2.5,o.renderOrder=1,o.visible=!1,i.add(r,s,o),r.onBeforeRender=s.onBeforeRender=(u,d,p,m,g)=>{g.stencilRef=t};let l=e.boundingBox,c=new ve(
new rt((l.max.x-l.min.x)*1.5,(l.max.z-l.min.z)*1.62).rotateX(-Math.PI/2),n.matOmbra);return c.position.y=.022,c.renderOrder=3,i.add(c),i.userData={ombra:c,
sagoma:o,stacco:a,corpo:r,lungo:l.max.x-l.min.x,largo:l.max.z-l.min.z,alto:l.max.y,ruote:(h=e.userData).ruote??(h.ruote=pm(e.attributes.position.array)),
libera(){n.S.remove(i),e.dispose(),c.geometry.dispose()}},n.S.add(i),i}var Mx=new ct,bx=new P(0,0,1),xr=new Pe,Wn=new ct,Zr=new P,$a=new P,Wl=new Et(0,0,0,"YXZ"),ym=new P(1,1,1),jl=new be,Sx=new P(1,0,0),Jr=new Pe().makeScale(
0,0,0),_m=(n,e=n.count)=>{for(let t=0;t<e;t++)n.setMatrixAt(t,Jr);return n.instanceMatrix.needsUpdate=!0,n};function Mm(n,{quota:e,tracce:t=null}={}){
let{S:i}=n,r=(V,Q,ue,ce={})=>{let C=new cn(V,Q,ue);return C.frustumCulled=!1,Object.assign(C,ce),_m(C),i.add(C),C},a=200,s=Array.from({length:a},()=>({
v:0})),o=r(new pt(.1,.1,.1),new je,a),l=0,c=!1;for(let V=0;V<a;V++)o.setColorAt(V,jl.set("#fff"));let h=(V,Q,ue,ce,C,E=4,w=4,L=1)=>{for(let U=0;U<ce;U++){
let O=s[l=(l+1)%a],A=Math.random()*6.283,B=Math.random()*E;Object.assign(O,{x:V,y:Q,z:ue,a:Math.cos(A)*B,b:w*(.4+Math.random()),c:Math.sin(A)*B,v:.55+
Math.random()*.4,s:.6+Math.random()}),o.setColorAt(l,jl.set(C).multiplyScalar(L))}o.instanceColor.needsUpdate=!0},u=56,d=Array.from({length:u},()=>({t:1})),
p=r(new si(1,1),new Te({color:"#fffaf2",roughness:1,emissive:"#fff1de",emissiveIntensity:.28,transparent:!0,opacity:.8,depthWrite:!1}),u,{renderOrder:5}),
m=0,g=!1,f=(V,Q,ue,ce,C,E=.2,w=.55)=>{Object.assign(d[m=(m+1)%u],{x:V,y:Q,z:ue,vx:ce,vz:C,r:E*(.8+Math.random()*.5),t:0,d:w*(.8+Math.random()*.4)})},v=1300,
x=r(new rt(.5,.11).rotateX(-Math.PI/2),new je({transparent:!0,opacity:t?.opaco??.32,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),v,{renderOrder:1}),
y=0;for(let V=0;V<v;V++)x.setColorAt(V,jl.set("#fff"));function _(V){let Q=V.aria||V.cade||Math.abs(V.speed)<20?null:t?.colore(V);if(!Q){V.tx=null;return}
if(V.tx!=null&&Math.hypot(V.rx-V.tx,V.rz-V.tz)<.4)return;let ue=V.tx==null?V.ra:Math.atan2(V.rz-V.tz,V.rx-V.tx),ce=V.tx==null;if(V.tx=V.rx,V.tz=V.rz,!ce){
for(let C of[.2,-.2])for(let E of V.deriva>.12?[-.34]:[-.1]){let w=V.rx+Math.cos(V.ra)*E-Math.sin(V.ra)*C,L=V.rz+Math.sin(V.ra)*E+Math.cos(V.ra)*C;y=(y+
1)%v,x.setMatrixAt(y,xr.compose(Zr.set(w,e(w,L)+.025,L),Wn.setFromEuler(Wl.set(0,-ue,0)),ym)),x.setColorAt(y,jl.set(Q))}x.instanceMatrix.needsUpdate=x.
instanceColor.needsUpdate=!0}}let b=new Ti(.1,1,9).rotateZ(Math.PI/2).translate(-.5,0,0),M=r(b,new je({color:new be("#ff7a1e").multiplyScalar(1.7),transparent:!0,
opacity:.92,depthWrite:!1}),16,{renderOrder:5}),S=r(b,new je({color:new be("#fff0a8").multiplyScalar(1.6)}),16,{renderOrder:6}),T=14,R=(()=>{let ue=[0,
.035,0],ce=[];for(let E=1;E<=5;E++)for(let w=0;w<40;w++){let L=w/40*6.2832,U=E/5,O=U*(1+.1*Math.sin(L*3+1)+.07*Math.sin(L*5+.4));ue.push(Math.cos(L)*O,
.035*Math.sqrt(Math.max(0,1-U**5)),Math.sin(L)*O*.86);let A=1+(E-1)*40+w,B=1+(E-1)*40+(w+1)%40;E===1?ce.push(0,B,A):ce.push(A-40,B-40,A,B-40,B,A)}let C=new Oe;
return C.setAttribute("position",new we(ue,3)),C.setIndex(ce),C.computeVertexNormals(),C})(),N=r(R,new nn({color:"#14101c",roughness:.08,metalness:.25,
clearcoat:1,clearcoatRoughness:.05,iridescence:1,iridescenceIOR:1.6}),T,{renderOrder:1,receiveShadow:!0}),D=r(new ke(.035,.035,1,7).rotateZ(Math.PI/2).
translate(.5,0,0),new Te({color:"#59636e",roughness:.35,metalness:.7}),8,{castShadow:!0}),I=new ze;I.da(K(0,0,0),new ke(.11,.13,.16,10).rotateZ(Math.PI/
2),H("#f2b233"));for(let V of[0,2.094,4.189]){let Q=new Pe().makeRotationX(V);I.da(Q.clone().multiply(K(.12,.1,0,0,0,.5)),new pt(.2,.05,.07),H("#cfd6d\
e")),I.da(Q.clone().multiply(K(.26,.12,0,0,0,-.5)),new pt(.14,.045,.06),H("#cfd6de"))}let F=r(I.geo(),new Te({vertexColors:!0,roughness:.3,metalness:.4}),
8,{castShadow:!0}),G=V=>new Te({roughness:.28,metalness:.1,map:Ze(128,128,Q=>{Q.fillStyle="#ffe27a",Q.fillRect(0,0,128,128),Q.fillStyle=V,Q.fillRect(7,
7,114,114),Q.fillStyle="rgba(255,255,255,.14)",Q.fillRect(7,7,114,40),Q.font='900 84px "Arial Black",Impact,system-ui',Q.textAlign="center",Q.textBaseline=
"middle",Q.lineJoin="round",Q.lineWidth=16,Q.strokeStyle="#12264f",Q.strokeText("?",64,70),Q.fillStyle="#fff1b0",Q.fillText("?",64,70)})}),W=["#1478c8",
"#1a5fc0","#4fd4f2"].map(G),k=[W[0],W[1],W[2],W[1],W[0],W[1]],J=new pt(.54,.54,.54),X=new je({map:n.sfTondo,color:"#1d3f8a",transparent:!0,opacity:.5,
depthWrite:!1});for(let V of k)V.emissive=new be("#1b4f9a"),V.emissiveIntensity=.22;let he=Array.from({length:6},()=>{let V=new _t,Q=new ve(J,k),ue=new ve(
new rt(1.1,.9).rotateX(-Math.PI/2),X);return Q.castShadow=!0,ue.renderOrder=3,V.add(Q,ue),V.visible=!1,V.userData={m:Q,o:ue,k:1,su:!0},i.add(V),V});function ne(V,Q,ue){
if(c||s.some(w=>w.v>0)){c=!1;for(let w=0;w<a;w++){let L=s[w];L.v>0?(c=!0,L.v-=Q*1.4,L.b-=15*Q,L.x+=L.a*Q,L.y+=L.b*Q,L.z+=L.c*Q,o.setMatrixAt(w,xr.compose(
Zr.set(L.x,L.y,L.z),Wn.setFromEuler(Wl.set(L.v*9,L.v*7,0)),$a.setScalar(Math.max(.01,L.v)*L.s)))):o.setMatrixAt(w,Jr)}o.instanceMatrix.needsUpdate=!0}
if(g||d.some(w=>w.t<1)){g=!1;for(let w=0;w<u;w++){let L=d[w];if(L.t<1){g=!0,L.t+=Q/L.d,L.x+=L.vx*Q,L.z+=L.vz*Q,L.y+=Q*.55;let U=Math.exp(-Q*3);L.vx*=U,
L.vz*=U;let O=L.r*(L.t<.35?ge(L.t/.35):1-ge((L.t-.35)/.65));p.setMatrixAt(w,O>.004?xr.compose(Zr.set(L.x,L.y+O*.5,L.z),Wn.identity(),$a.set(O,O*.86,O)):
Jr)}else p.setMatrixAt(w,Jr)}p.instanceMatrix.needsUpdate=!0}let ce=0,C=0;for(let w of V.cars){if(_(w),w.deriva>.16&&w.speed>95&&!w.aria&&!w.cade&&Q>0)
for(w.fuma=(w.fuma||0)+Q*(14+26*Re(w.deriva,0,.7));w.fuma>1;){w.fuma--;let L=Math.random()>.5?.2:-.2,U=w.rx-Math.cos(w.ra)*.4-Math.sin(w.ra)*L,O=w.rz-
Math.sin(w.ra)*.4+Math.cos(w.ra)*L;f(U,w.rh+.05,O,w.vxu*.22+(Math.random()-.5),w.vzu*.22+(Math.random()-.5),.13+.16*Re(w.deriva,0,.8),.5)}if(w.turbo>0&&
ce<8){let L=1+.25*Math.sin(ue*61+w.id),U=ge(Math.min(1,w.turbo*5));for(let O of[.13,-.13]){let A=w.rx-Math.cos(w.ra)*w.lungo*.48-Math.sin(w.ra)*O,B=w.
rz-Math.sin(w.ra)*w.lungo*.48+Math.cos(w.ra)*O;Wn.setFromEuler(Wl.set(0,-w.ra,w.bec||0)),M.setMatrixAt(ce*2+(O>0?0:1),xr.compose(Zr.set(A,w.rh+.2,B),Wn,
$a.set(.95*L*U,1.15,1.15))),S.setMatrixAt(ce*2+(O>0?0:1),xr.compose(Zr,Wn,$a.set(.5*L*U,.62,.62)))}ce++,Q>0&&Math.random()<.5&&f(w.rx-Math.cos(w.ra)*1.1,
w.rh+.16,w.rz-Math.sin(w.ra)*1.1,0,0,.12,.4)}if(w.preda&&C<8){let L=Zr.set(w.rx+Math.cos(w.ra)*w.lungo*.46,w.rh+.24,w.rz+Math.sin(w.ra)*w.lungo*.46).clone(),
U=$a.set(w.preda.rx-Math.cos(w.preda.ra)*w.preda.lungo*.46,w.preda.rh+.24,w.preda.rz-Math.sin(w.preda.ra)*w.preda.lungo*.46).clone(),O=L.distanceTo(U);
O>.05&&(Wn.setFromUnitVectors(Sx,U.clone().sub(L).normalize()),D.setMatrixAt(C,xr.compose(L,Wn,new P(O,1,1))),F.setMatrixAt(C,xr.compose(U,Wn,ym)),C++)}}
for(let[w,L,U]of[[M,ce*2,16],[S,ce*2,16],[D,C,8],[F,C,8]]){if(L||w.usati){for(let O=L;O<U;O++)w.setMatrixAt(O,Jr);w.instanceMatrix.needsUpdate=!0}w.usati=
L,w.visible=L>0}let E=Math.min(T,V.olio.length);if(E||N.usati){for(let w=0;w<T;w++){let L=V.olio[w];if(w<E){let U=Math.min(ge(L.eta/.22),ge(L.resta/.8))*
L.r;Wn.setFromEuler(Wl.set(0,L.fase,0)),L.pende&&Wn.premultiply(Mx.setFromAxisAngle(bx,L.pende)),N.setMatrixAt(w,U>.01?xr.compose(Zr.set(L.x,(L.y??e(L.
x,L.z))+.018,L.z),Wn,$a.set(U,1,U)):Jr)}else N.setMatrixAt(w,Jr)}N.instanceMatrix.needsUpdate=!0}N.usati=E,N.visible=E>0,he.forEach((w,L)=>{let U=V.scatole[L],
O=w.userData;if(w.visible=!!U,!U)return;let A=U.pronta;A&&!O.su&&(O.k=0),!A&&O.su&&Q>0&&(h(U.x,.55,U.z,14,"#58d6f4",3.4,4,1.2),h(U.x,.55,U.z,8,"#ffe27\
a",3,4,1.2)),O.su=A,O.k=Re(O.k+Q*4.5,0,1);let B=A?ge(O.k):0,j=e(U.x,U.z);w.visible=B>.01,w.position.set(U.x,j,U.z),O.m.position.y=.52+Math.sin(ue*3.3+
U.fase)*.07,O.m.rotation.y=ue*1.9+U.fase,O.m.scale.setScalar(B*(1+.12*Math.sin(Math.PI*B))),O.o.position.y=.03,O.o.scale.setScalar(B)})}function q(){for(let V of s)
V.v=0;for(let V of d)V.t=1;c=g=!0,_m(x),y=0;for(let V of he)V.userData.k=1,V.userData.su=!0}return{schizzi:h,nuvola:f,anima:ne,azzera:q,mostra(V){for(let Q of[
M,S,D,F,N])Q.visible=V;for(let Q of he)Q.visible=V}}}function bm({gradi:n=48,distanza:e=20,campo:t=31,avanti:i=2.2,molla:r=10,svolta:a=4,giu:s=1,massima:o=16}={}){let l={gradi:n,distanza:e,campo:t,giu:s,
x:0,z:0,px:0,pz:0,vx:0,vz:0,dx:1,dz:0},c=1-Math.exp(-Ka*a);return l.posa=h=>{l.dx=Math.cos(h.a),l.dz=Math.sin(h.a),l.x=l.px=h.x/45+l.dx*i,l.z=l.pz=h.y/
45+l.dz*i,l.vx=l.vz=0},l.passo=h=>{l.px=l.x,l.pz=l.z,l.dx+=(Math.cos(h.a)-l.dx)*c,l.dz+=(Math.sin(h.a)-l.dz)*c,l.vx+=(r*r*(h.x/45+l.dx*i-l.x)-2*r*l.vx)*
Ka,l.vz+=(r*r*(h.y/45+l.dz*i-l.z)-2*r*l.vz)*Ka;let u=Math.hypot(l.vx,l.vz),d=h.svelta?40:o;u>d&&(l.vx*=d/u,l.vz*=d/u),l.x+=l.vx*Ka,l.z+=l.vz*Ka},l.dove=
h=>[fe(l.px,l.x,h),fe(l.pz,l.z,h)],l}var Sm=new Pe,Tx=new ct,wx=new Et,Ex=new P,Ax=new P,Tm=6,Qa=(n,e=0,t=0,i=0,r=0,a=1)=>{Sm.compose(Ex.set(n.x+e,n.y+t,n.z+i),Tx.setFromEuler(wx.set(n.rx+
r,n.ry+r*.6,n.rz+r*.8,"YXZ")),Ax.setScalar(Math.max(1e-4,n.s*a))),n.m.setMatrixAt(n.i,Sm),n.m.instanceMatrix.needsUpdate=!0};function ql(n,e,t,i,r=!0){
let a=new cn(e,t,i.length),s=new be;return a.castShadow=r,a.receiveShadow=!0,a.frustumCulled=!1,i.forEach((o,l)=>{Object.assign(o,{m:a,i:l,s:o.s||1,rx:o.
rx||0,ry:o.ry||0,rz:o.rz||0,t:-1,volo:null}),Qa(o),a.setColorAt(l,s.set(o.c||"#ffffff").multiplyScalar(o.k||1))}),n.S.add(a),i}function es(n,e,t,i,r){
n.mossi=new Set,n.sponde=e,n.polvere=r,n.portaAperta=!1;for(let a of new Set(e.map(s=>s.tipo)))ql(n,t[a](),i,e.filter(s=>s.tipo===a))}var wm=(n,e,t,i,r)=>{
Object.assign(e,{volo:0,dx:0,dy:.05,dz:0,vx:t,vz:r,vy:i,g:0}),n.mossi.add(e)};function Em(n,e,t,i){for(let r of e.cordoli){let a=n.sponde[r.pezzo];if(!a||
a.via)continue;if(r.struscia){a.volo==null&&(a.t=0,a.f=.5,n.mossi.add(a));continue}let s=e.cars[r.auto],o=Math.hypot(r.vx,r.vz)||1,l=r.vx/o,c=r.vz/o,h=(a.
x-s.rx)*-c+(a.z-s.rz)*l,u=(Math.abs(h)<.06?a.i%2-.5:h)<0?-1:1,d=2.6+a.i%3*.6,p=o*1.15+.8;wm(n,a,l*p-c*u*d,2+a.i*7%5*.3,c*p+l*u*d),i.schizzi(a.x,a.y+.15,
a.z,3,n.polvere,2.4,2.6)}for(let r of n.mossi){if(r.volo!=null){if(r.volo+=t,r.volo>Tm){if(r.via){n.mossi.delete(r);continue}let s=Math.min(1,(r.volo-
Tm)*4);Qa(r,0,.3*(1-s),0,0,s),s>=1&&(r.volo=null,n.mossi.delete(r));continue}if(r.dy>0||r.vy>0)r.vy-=17*t,r.dy+=r.vy*t,r.dy<=0&&(r.dy=0,r.vy=r.vy<-1.6?
-r.vy*.36:0,r.vx*=.55,r.vz*=.55);else{let s=Math.exp(-t*5);r.vx*=s,r.vz*=s}r.dx+=r.vx*t,r.dz+=r.vz*t,r.g+=Math.hypot(r.vx,r.vz)*t*3,Qa(r,r.dx,r.dy,r.dz,
r.g,Math.max(0,Math.min(1,(2.1-r.volo)*3)));continue}if(r.t+=t*2.8,r.t>=1){r.t=-1,Qa(r),n.mossi.delete(r);continue}let a=Math.sin(Math.PI*r.t)*r.f;Qa(
r,r.nx*.17*a,.34*a,r.nz*.17*a,Math.sin(r.t*13)*(1-r.t)*r.f*.4)}}function Yl(n,e,t){for(let i of n.sponde)if(i.porta&&!i.via){if(i.via=!0,i.volo!=null)
continue;let r=i.x-e,a=i.z-t,s=Math.hypot(r,a)||1,o=3.4+i.i*7%5*.5;wm(n,i,r/s*o,4.4+i.i*3%4*.7,a/s*o+1)}}function Am(n){for(let e of n.sponde)(e.via||
n.mossi.has(e))&&(e.via=!1,e.t=-1,e.volo=null,Qa(e));n.mossi.clear()}function Cm(n,e,{radice:t="assets/palco3d/auto/",versione:i="",calmo:r=!1,qualita:a=2}={}){let s=n.scena,{P:o,N:l}=n.T,c=new Tl({canvas:e,antialias:!1,
powerPreference:"high-performance"});c.shadowMap.enabled=!0,c.shadowMap.type=Bf,c.shadowMap.autoUpdate=!1,c.outputColorSpace=mr,c.info.autoReset=!1;let h=um(
c,n),u=h.S;h.strada=s.strada,s.costruisci(h),h.chiudi();let d=new Ol(s.cielo[0],s.cielo[1],1),p=new Bl("#ffffff",2),m={lato:25,su:22,giu:20,...s.ombre};
p.castShadow=!0,p.shadow.mapSize.set(2048,2048),Object.assign(p.shadow.camera,{left:-m.lato,right:m.lato,top:m.su,bottom:-m.giu,near:5,far:m.lontano||
90}),p.shadow.bias=-6e-4,p.shadow.normalBias=.035,u.add(d,p,p.target);let g=new vn(30,2,1,260),f={soglia:[.72,1.5],bagliore:[.62,.85],esposizione:1.02,
vignetta:.62,colore:1,...s.immagine},v=new Oe;v.setAttribute("position",new we([-1,-1,0,3,-1,0,-1,3,0],3));let x=new qa(-1,1,1,-1,0,1),y=new ve(v);y.frustumCulled=
!1;let _=(ye,Ce)=>new xn({vertexShader:"varying vec2 u;void main(){u=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"varying \
vec2 u;"+ye,uniforms:Ce,depthTest:!1,depthWrite:!1}),b=_("uniform sampler2D t;uniform vec2 p,s;void main(){vec3 c=vec3(0.);for(int i=0;i<4;i++){vec2 o\
=vec2(float(i/2)*2.-1.,float(i-(i/2)*2)*2.-1.)*p;vec3 q=min(texture2D(t,u+o).rgb,vec3(6.));float l=max(q.r,max(q.g,q.b));c+=q*smoothstep(s.x,s.y,l);}g\
l_FragColor=vec4(c*.25,1.);}",{t:{value:null},p:{value:new ae},s:{value:new ae(...f.soglia)}}),M=_("uniform sampler2D t;uniform vec2 d;void main(){vec\
3 c=texture2D(t,u).rgb*.227;c+=(texture2D(t,u+d*1.385).rgb+texture2D(t,u-d*1.385).rgb)*.316;c+=(texture2D(t,u+d*3.231).rgb+texture2D(t,u-d*3.231).rgb)\
*.0703;gl_FragColor=vec4(c,1.);}",{t:{value:null},d:{value:new ae}}),S=_("uniform sampler2D t,a,b;uniform float k,e,v0,sa;uniform vec2 bg;vec3 tono(ve\
c3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}void main(){vec3 c=texture2D(t,u).rgb+(texture2D(a,u).rgb*bg.x+texture2D(b,u).rgb*bg.\
y)*k;c=tono(c*e);c=max(vec3(0.),mix(vec3(dot(c,vec3(.3,.59,.11))),c,sa));vec2 v=u-.5;c*=1.-dot(v,v)*v0;c=mix(c*12.92,1.055*pow(max(c,0.),vec3(.41666))\
-.055,step(.0031308,c));gl_FragColor=vec4(c,1.);}",{t:{value:null},a:{value:null},b:{value:null},k:{value:1},e:{value:f.esposizione},v0:{value:f.vignetta},
sa:{value:f.colore},bg:{value:new ae(...f.bagliore)}}),T={type:fr,depthBuffer:!1,generateMipmaps:!1},R,N,D,I,F,G=a,W=0,k=0,J=-1,X=1;function he(ye=innerWidth,Ce=innerHeight){
if(ye===W&&Ce===k&&G===J||ye<2||Ce<2)return;W=ye,k=Ce,J=G,X=Math.min(devicePixelRatio||1,[1,1.35,2][G]);let Se=Math.round(ye*X),Fe=Math.round(Ce*X);c.
setPixelRatio(1),c.setSize(Se,Fe,!1);for(let le of[R,N,D,I,F])le?.dispose();R=new Nn(Se,Fe,{type:T.type,samples:G?4:0,stencilBuffer:!0}),c.setRenderTarget(
R);let qe=c.getContext();T.type===fr&&qe.checkFramebufferStatus(qe.FRAMEBUFFER)!==qe.FRAMEBUFFER_COMPLETE&&(T.type=Si,R.dispose(),R=new Nn(Se,Fe,{samples:G?
4:0,stencilBuffer:!0}));let Je=le=>new Nn(Math.max(8,Se/le|0),Math.max(8,Fe/le|0),T);N=Je(4),D=Je(4),I=Je(10),F=Je(10),g.aspect=ye/Ce}let ne=(ye,Ce)=>{
y.material=ye,c.setRenderTarget(Ce),c.render(y,x)},q=[],V=Mm(h,{quota:n.terreno,tracce:s.tracce}),Q=()=>{for(let ye of q)ye.userData.libera();q.length=
0};async function ue(ye){let Ce=await Promise.all(ye.map(Se=>Js(Se,t,i)));return Q(),Ce.forEach((Se,Fe)=>q.push(xm(h,Se,Fe+1))),s.prepara?.(_e),!0}let ce=new ve(
new Ti(.17,.34,4),new je({color:new be(s.freccia||"#5dffd0").multiplyScalar(1.5)}));ce.rotation.x=Math.PI,u.add(ce);let C=bm(n.telecamera),E={x:o[0].x,
z:o[0].z},w={...s.luci[0],da:[...s.luci[0].da]},L=new be(s.luci[0].colore),U=new be,O=new be,A=new be(s.cielo[0]),B=s.cieloSera&&new be(s.cieloSera),j=new P,
se=new P,Y=new P,re=1,oe=0;function pe(ye,Ce){let Se=s.luci.length-1,Fe=Re(ye,0,1)*Se,qe=Math.min(Se,Math.floor(Fe)),Je=s.luci[qe],le=s.luci[Math.min(
Se,qe+1)],Be=Fe-qe,Ne=Ce<0?1:1-Math.exp(-Ce*1.6);for(let nt in Je)typeof Je[nt]=="number"&&(w[nt]=fe(w[nt],fe(Je[nt],le[nt],Be),Ne));for(let nt=0;nt<3;nt++)
w.da[nt]=fe(w.da[nt],fe(Je.da[nt],le.da[nt],Be),Ne);L.lerp(U.set(Je.colore).lerp(O.set(le.colore),Be),Ne)}function Ae(ye,Ce,Se){let[Fe,qe]=C.dove(Se);
E.x=Fe,E.z=qe+C.giu,re=ye.pano;let Je=g.aspect,le=C.gradi*Math.PI/180,Be=C.distanza,Ne=[E.x,Math.sin(le)*Be,E.z+Math.cos(le)*Be,E.x,.3,E.z-.2,C.campo],
nt=s.pano.largo;if(re>0){let gi=nt.angolo+(r?0:Math.sin(oe*.11)*(nt.oscilla??.2)),fa=[nt.centro[0]+Math.sin(gi)*nt.raggio,nt.quota,nt.centro[1]+Math.cos(
gi)*nt.raggio,...nt.guarda,nt.campo];for(let St=0;St<7;St++)Ne[St]=fe(Ne[St],fa[St],re)}_e.vista&&Ne.splice(0,7,..._e.vista),g.position.set(Ne[0],Ne[1],
Ne[2]),g.lookAt(Ne[3],Ne[4],Ne[5]),g.fov=Ne[6],re>0&&ye.sposta?g.setViewOffset(1e3,1e3/Je,ye.sposta[0]*re,ye.sposta[1]/Je*re,1e3,1e3/Je):g.clearViewOffset(),
g.updateProjectionMatrix();let Sn=s.nebbia;u.fog.near=fe(Sn.gara[0],Sn.pano[0],re),u.fog.far=fe(Sn.gara[1],Sn.pano[1],re),pe(ye.avanzata,Ce);let Ot=p.
shadow.camera,Bt=s.ombre?.pano?fe(1,s.ombre.pano,re):1;Ot.k!==Bt&&(Ot.k=Bt,Ot.left=-m.lato*Bt,Ot.right=m.lato*Bt,Ot.top=m.su*Bt,Ot.bottom=-m.giu*Bt,Ot.
updateProjectionMatrix()),p.target.position.set(fe(E.x,nt.centro[0],re),0,fe(E.z-2,nt.centro[1],re)),Y.set(w.da[0],w.da[1],w.da[2]+2).normalize(),j.set(
0,1,0).cross(Y).normalize(),se.copy(Y).cross(j);let en=p.target.position,Z=2*m.lato*Bt/2048;en.addScaledVector(j,-li(en.dot(j),Z)).addScaledVector(se,
-li(en.dot(se),Z)),p.position.copy(en),p.position.x+=w.da[0],p.position.y+=w.da[1],p.position.z+=2+w.da[2],d.intensity=w.cielo,B&&d.color.copy(A).lerp(
B,w.sera),p.intensity=w.sole,p.color.copy(L),u.environmentIntensity=w.ambiente,s.accendi?.(h,w)}let _e={R:c,S:u,W:h,cam:g,cv:E,C:n,corpi:q,freccia:ce,
E:V,schizzi:V.schizzi,nuvola:V.nuvola,tele:C,vicinoA(ye,Ce){return Math.max(0,1-Math.hypot(ye-E.x,Ce-E.z)/20)}};function Ue(ye,Ce,Se=1){oe+=Ce,he();let Fe=oe;
ye.cars.forEach((le,Be)=>{let Ne=q[Be];if(!Ne)return;le.lungo=Ne.userData.lungo;let nt=Ne.userData.ruote,Sn=n.stato.suolo?(gi,fa)=>n.stato.suolo(gi,fa,
le,ye):n.terreno,Ot=le.aTerra||le.appoggiata,Bt=Ot?mm(nt,fm(nt,le.rx,le.rz,le.ra,Sn)):{bec:le.pend||0,rol:le.piega||0};le.bec=fe(le.bec||0,Bt.bec,1-Math.
exp(-Ce*14)),le.rol=fe(le.rol||0,Bt.rol-le.sterzo*Re(le.speed/300,0,1)*.07+(le.scuote||0),1-Math.exp(-Ce*12));let en=le.sotto||le.via?0:gm(nt,le.rx,le.
rh,le.rz,le.ra,le.rol,le.bec,Sn),Z=le.su||0;le.su=Ce>0?en>Z?Math.min(en,Z+9*Ce):Math.max(en,Z-2.4*Ce):en,Ne.position.set(le.rx,le.rh+le.su+.014,le.rz),
Ne.rotation.set(le.rol,-le.ra,le.bec,"YXZ"),Ne.visible=!le.via&&!(le.grazia>0&&(Fe*12|0)%2),Ne.userData.ombra.visible=le.aTerra&&!le.cade,Ne.userData.
sagoma.visible=Be===ye.io&&!le.dentro&&!le.cade&&ye.pano<.5}),Ae(ye,Ce,Se),s.anima?.(h,ye,Ce,Fe,_e),h.sponde&&Em(h,ye,Ce,_e),V.anima(ye,Ce,Fe);let qe=ye.
cars[ye.io];qe&&(ce.position.set(qe.rx,qe.rh+1.55+Math.sin(Fe*5)*.08,qe.rz),ce.rotation.y=Fe*2.4),ce.visible=!!qe&&ye.pano<.6&&!qe.via,c.info.reset(),
c.shadowMap.needsUpdate=!0,c.setRenderTarget(R),c.render(u,g);let Je=G?1:0;if(Je){b.uniforms.t.value=R.texture,b.uniforms.p.value.set(1/R.width,1/R.height),
ne(b,N);let le=(Be,Ne,nt,Sn)=>{M.uniforms.t.value=Be.texture,M.uniforms.d.value.set(nt/Be.width,Sn/Be.height),ne(M,Ne)};le(N,D,1,0),le(D,N,0,1),le(N,I,
1.4,0),le(I,F,0,1),le(F,I,1.5,0),le(I,F,0,1.5)}S.uniforms.t.value=R.texture,S.uniforms.a.value=N.texture,S.uniforms.b.value=F.texture,S.uniforms.k.value=
Je*.95,ne(S,null)}function He(ye){V.azzera(),h.sponde&&Am(h),C.posa(ye),s.nuova?.(_e),pe(0,-1)}return{app:_e,R:c,cam:g,tele:C,corpi:q,schiera:ue,disegna:Ue,
misura:he,nuovaGara:He,get qualita(){return G},set qualita(ye){G=Re(ye,0,2)},get dpr(){return X},conto(){return{chiamate:c.info.render.calls,triangoli:c.
info.render.triangles,geometrie:c.info.memory.geometries,trame:c.info.memory.textures}},chiudi(){Q(),u.traverse(ye=>ye.geometry?.dispose());for(let ye of[
R,N,D,I,F])ye?.dispose();c.dispose(),c.forceContextLoss()}}}var Rm=globalThis.TTRCore;function Pm(n){let e=n.stato,t={cars:[],io:0,aperta:!0,mossa:1,avanzata:0,pano:1,olio:[],scatole:[],cordoli:[],partita:!1,t:0},
i=null;function r(o){i=o;let l=vr(1+Math.floor((o.time||0)*997)+o.cars.length*13);Object.assign(t,{aperta:!0,mossa:1,avanzata:0,pano:1,partita:!1,t:0}),
t.io=Math.max(0,o.cars.indexOf(o.player)),t.cordoli.length=0,t.cars=o.cars.map((c,h)=>({id:h,modello:c.profile.id,c,rx:c.x/45,rz:c.y/45,ra:c.a,rh:0,vz:0,
sh:0,sv:0,prima:{},lungo:(c.length||45)/45,deriva:0,speed:0,sterzo:0})),e.nuova(t,o,l)}function a(o,l,c){o!==i&&r(o),t.t+=c,t.partita=o.countdown<=0;let h=o.
regole3d,u=o.player;t.primo=Math.max(...o.cars.map(p=>Rm.racePosition(p))),t.avanzata=Re((u.done?3:Rm.racePosition(u))/3,0,1),t.via=o.countdown>0?o.countdown:
performance.now()<(o.startGreenUntil||0)?0:null;let d=o.finished||u.done?null:o.countdown>0?ge((o.countdown-.55)/2.45):0;d!=null?(t.pano=d,t.fineDa=0):
(t.fineDa=(t.fineDa||0)+c,t.pano=ge((t.fineDa-.5)/3.2)),t.aperta=h?h.aperto:!0,t.mossa=h?h.mossa==null?null:Re((o.time-h.mossa)/h.durata,0,1):1,e.quadro(
t,o,c),o.cars.forEach((p,m)=>s(t.cars[m],p,l(p),c));for(let p of t.cars){let m=p.c.claw>0&&p.c.clawTarget;p.preda=m?t.cars[o.cars.indexOf(m)]:null}c>0&&
e.mobili?.(t,Math.min(c,.05)),t.olio=o.oils.filter(p=>p.owner!==-1).slice(-14).map(p=>(p.nata3d??(p.nata3d=o.time),{x:p.x/45,z:p.y/45,r:p.r/45,fase:p.
phase||0,resta:Math.max(0,p.t),eta:o.time-p.nata3d+.02,...e.olio?.(p,t)})),t.scatole=o.pickups.map(p=>({x:p.x/45,z:p.y/45,fase:p.phase||0,pronta:!(p.cool>
0)})),t.cordoli=h?h.colpi.splice(0):[];for(let p of t.cordoli){let m=t.cars[p.auto];m&&!p.struscia&&(m.sv=Math.max(m.sv,1.2+1.1*Re(p.forza/260,0,1)),m.
scossa=.22,m.latoScossa=p.lato)}return t}function s(o,l,c,h){let u=c.x/45,d=c.y/45,p=o.prima,m=l.jumpTotal||1.13,g=c.jump>0;Object.assign(o,{rx:u,rz:d,
ra:c.a,speed:l.speed,sterzo:l.steer||0,grazia:l.respawnGrace||0,turbo:l.boost||0,via:!!l.eliminated,aria:g,inAlto:g,cade:!1,dentro:!1,sotto:!1,appoggiata:!1,
lama:!1,pend:null,piega:0});let f=-Math.sin(l.a)*(l.skidVX||0)+Math.cos(l.a)*(l.skidVY||0);o.vxu=(Math.cos(l.a)*l.speed+(l.hitVX||0)+(l.skidVX||0))/45,
o.vzu=(Math.sin(l.a)*l.speed+(l.hitVY||0)+(l.skidVY||0))/45,o.deriva=Math.abs(Math.atan2(f,Math.max(60,Math.abs(l.speed))));let v=n.terreno(u,d),x={vola:g,
tot:m,u:g?Re(1-c.jump/m,0,1):0,terra:v};o.volo=x.u,o.durataVolo=m;let y=e.quota(o,l,c,x,t),_=!g&&!o.inAlto&&!o.cade&&!o.dentro,b=Math.hypot(u-(p.x??u),
d-(p.z??d))>1.5;p.x=u,p.z=d,_&&p.libera&&!b&&y<o.rh-o.sh-.001?(o.giu=(o.giu||0)+gr*h,y=Math.max(y,o.rh-o.sh-o.giu*h)):o.giu=0,p.libera=_,o.sv-=20*h,o.
sh=Math.max(0,o.sh+o.sv*h),o.sh<=0&&(o.sv=Math.max(0,o.sv)),_&&(y+=o.sh),o.scossa=Math.max(0,(o.scossa||0)-h),o.scuote=o.scossa>0?Math.sin(t.t*46)*.13*
o.scossa/.22:0;let M=h>0?Re((y-o.rh)/h,-9,9):0;o.vz=fe(o.vz,M,.4),o.aTerra=_,o.pend??(o.pend=g?o.vz>0?Math.min(.34,o.vz*.05):Math.max(-.24,o.vz*.045)*
ge((y-v-.12)/.9):0),o.atterra=p.aria&&!o.aria,o.rh=y,p.lama=o.lama,p.aria=o.aria}return{g:t,nuova:r,quadro:a}}function Kr(n,{punti:e=1400,chiuso:t=!0}={}){let i=n.length,r=t?i:i-1,a=(_,b)=>n[t?li(_,i):Re(_,0,i-1)][b],s=(_,b,M,S,T)=>.5*(2*b+(M-_)*T+(2*_-5*b+4*M-
S)*T*T+(3*b-_-3*M+S)*T*T*T),o=(_,b)=>{let M=Math.floor(_),S=_-M;return s(a(M-1,b),a(M,b),a(M+1,b),a(M+2,b),S)},l=[];for(let _=0;_<r;_++)for(let b=0;b<
12;b++){let M=_+b/12;l.push({f:M,x:o(M,0),z:o(M,1),w:o(M,2)})}t||l.push({f:r,x:n[i-1][0],z:n[i-1][1],w:n[i-1][2]});let c=l.length,h=[0],u=t?c:c-1;for(let _=1;_<=
u;_++){let b=l[_-1],M=l[_%c];h.push(h[_-1]+Math.hypot(M.x-b.x,M.z-b.z))}let d=h.at(-1),p=e,m=[],g=0;for(let _=0;_<p;_++){let b=t?d*_/p:d*_/(p-1);for(;g<
u-1&&h[g+1]<b;)g++;let M=l[g],S=l[(g+1)%c],T=(b-h[g])/(h[g+1]-h[g]);m.push({s:b,i:_,f:fe(M.f,g+1===c?i:S.f,T),x:fe(M.x,S.x,T),z:fe(M.z,S.z,T),w:fe(M.w,
S.w,T)})}let f=_=>m[t?li(_,p):Re(_,0,p-1)],v=d/(t?p:p-1);for(let _ of m){let b=f(_.i-2),M=f(_.i+2);_.a=Math.atan2(M.z-b.z,M.x-b.x),_.nx=-Math.sin(_.a),
_.nz=Math.cos(_.a)}for(let _ of m)_.k=hm(f(_.i+6).a,f(_.i-6).a)/(12*v);let x=_=>{let b=0,M=p-1;for(;b<M;){let S=b+M>>1;m[S].f<_?b=S+1:M=S}return m[b].
s};return{P:m,N:p,M:i,LUNG:d,passo:v,chiuso:t,sDi:x,iDi:_=>t?Math.round(x(_)/d*p)%p:Math.round(x(_)/v)}}var Jl=globalThis.TTRCore,Cx=Jl.COURSE_Y_SHIFT,vd=129/45,Rx=Jl.routeAnchors.map(([n,e])=>[n/45,(e+Cx)/45,vd]),Kl=Kr(Rx),{P:An,N:$r}=Kl;for(let n of An){
let e=2*vd;for(let t of An){let i=li(n.i-t.i,$r);Math.min(i,$r-i)*Kl.passo>9&&(e=Math.min(e,Math.hypot(n.x-t.x,n.z-t.z)))}n.w=Math.min(vd,e/2-.03)}var ns=n=>An[Math.
round(n*$r)%$r],xd=(n,e)=>{let t=ns(n);return{x:t.x+t.nx*e,z:t.z+t.nz*e,a:t.a,i:t.i}},Bn=n=>n/45,Vi={x:38,z:20.45,r:1.22};function dt(n,e){let t=.16*Math.
sin((n-12)*.52)**2*ge((n-12)/4)*ge((33-n)/4)*ge((e-23)/2)*ge((30.5-e)/1.3),i=Math.hypot(n-37.6,e-20),r=ge((n-37.4)/5);return t+=.85*ge((i-6.6)/3.2)*ge(
(14-i)/3)*r,t}var yr=(n,e,t)=>{let i=e-n.a.x,r=t-n.a.z;return{u:i*n.dir[0]+r*n.dir[1],v:-i*n.dir[1]+r*n.dir[0]}},Qs=(n,e,t)=>({x:n.a.x+n.dir[0]*e-n.dir[1]*
t,z:n.a.z+n.dir[1]*e+n.dir[0]*t}),On={x:29.672,z:3.205},hi={x:12.13,z:5.26},wi=Math.hypot(hi.x-On.x,hi.z-On.z),Le={a:On,b:hi,lungo:wi,dir:[(hi.x-On.x)/
wi,(hi.z-On.z)/wi],alto:1.33,mezza:1.24,fetta:wi*.15,da:wi*.345,fino:wi*.85},$l=Kr([[33.6,4.75,1.9],[31.7,3.75,1.6],[On.x,On.z,1.3],[fe(On.x,hi.x,.33),
fe(On.z,hi.z,.33),1.24],[fe(On.x,hi.x,.67),fe(On.z,hi.z,.67),1.24],[hi.x,hi.z,1.35],[10.3,5.95,1.8],[8.5,7.2,2.1]],{punti:260,chiuso:!1}),ZM=(()=>{let n=Le.
mezza,e=Le.da+n*.92,t=Le.fino-n*.92,i=Math.ceil((t-e)/.9);return Array.from({length:i+1},(r,a)=>({x:On.x+Le.dir[0]*fe(e,t,a/i),z:On.z+Le.dir[1]*fe(e,t,
a/i),r:n}))})(),Ql=n=>n<Le.fetta?Le.alto*n/Le.fetta:n<Le.da?null:Le.alto*Re((wi-n)/(wi-Le.fino),0,1);for(let n of $l.P){let{u:e}=yr(Le,n.x,n.z);n.h=e>
0&&e<wi?Ql(e)??Le.alto:0,n.bordo=e>.35&&e<wi-.4?"cordolo":"libero"}var Px=$l.P.filter(n=>n.bordo==="libero"),Um=(n,e,t=0)=>Px.some(i=>Math.hypot(i.x-n,
i.z-e)<i.w+t),Ei=ns(.747),gd=[Math.cos(Ei.a),Math.sin(Ei.a)],ui={p:.747,a:{x:Ei.x+Ei.nx*Bn(23.6)-gd[0]*.62,z:Ei.z+Ei.nz*Bn(23.6)-gd[1]*.62},dir:gd,lungo:1.2,
largo:Bn(102.4),alto:.34,manico:1.5},Ks=ns(.7595),yd={x:Ks.x+Ks.nx*Bn(32),z:Ks.z+Ks.nz*Bn(32),a:Ks.a,rx:1.62,rz:2.16,collo:{x:17.95,z:10.95,r:.62}},un=yd,
Im=Math.atan2(un.collo.z-un.z,un.collo.x-un.x),Ix=Math.hypot(un.collo.z-un.z,un.collo.x-un.x);function _d(n){let e=n-un.a,t=1/Math.hypot(Math.cos(e)/un.
rx,Math.sin(e)/un.rz),i=Math.atan2(Math.sin(n-Im),Math.cos(n-Im));return Math.max(t*(1+.07*Math.sin(n*3+1)+.05*Math.sin(n*5)),Math.abs(i)<1.2?Math.min(
Ix,un.collo.r/Math.max(.02,Math.abs(Math.sin(i)))):0)}var _r=(n,e,t=0)=>Math.hypot(n-un.x,e-un.z)<_d(Math.atan2(e-un.z,n-un.x))+t,di={...xd(.437,.55),
r:.74,alto:.27},zm=Jl.trackPoint(.46),Lm=Jl.trackPoint(.64),$s=[[zm.x,zm.y],[1440,505],[1410,426],[1370,362],[1330,335],[1290,320],[1225,315],[Lm.x,Lm.
y]].map(([n,e])=>[Bn(n),Bn(e)]),zx=(n,e)=>{let t=1e9;for(let i=1;i<$s.length;i++){let[r,a]=$s[i-1],[s,o]=$s[i],l=s-r,c=o-a,h=Re(((n-r)*l+(e-a)*c)/(l*l+
c*c),0,1);t=Math.min(t,Math.hypot(n-r-l*h,e-a-c*h))}return t},Dm=(n,e,t=0)=>zx(n,e)<2.02+t&&e<11.4&&e>7&&n>29.2;function eo(n,e){let t=dt(n,e),i=yr(ui,
n,e);i.u>=0&&i.u<=ui.lungo&&i.v>=0&&i.v<=ui.largo&&(t+=ui.alto*i.u/ui.lungo);let r=Math.hypot(n-di.x,e-di.z)/di.r;return r<1&&(t+=di.alto*(1-r*r)),t}for(let n of An)
n.h=eo(n.x,n.z);var JM=[[.036,-57],[.05,-54],[.065,-50]].map(([n,e])=>({p:n,...xd(n,Bn(e)),rx:Bn(98.9),rz:Bn(52.9)})),KM=[.22,.39,.91].flatMap(n=>[-1,
1].map(e=>({p:n,...xd(n,e*Bn(57.6)),rx:Bn(72),rz:Bn(38.4),lato:e}))),Hi={x:12.6,z:19.4,r:2.6},ec={x:21.2,z:20.4,r:2.35},Mr={x:16.75,z:22,r:.92},En={x:18.55,
z:9.65,r:1.02,dir:[-.42,.907]},Cn={x:30.6,z:-2.9,w:6.4,d:3.4,h:4.3},Qr={x:3.4,z:-.4,r:3.5},Md={x:9.9,z:13.1,r:1.2},tc={x:28.3,z:10.35,r:.95},ea={x:34.35,
z:8.72,r:.55},ta={x:45.3,z:10.4,r:1.6},nc={x:46.7,z:25.6,r:1.2},ic={x:45.4,z:4.2,r:2.9},Zl={x:43.6,z:-2.4,r:1.3},rc={x:37.4,z:-1.8,r:1.8},bd={x:49.2,z:.6,
r:1.6},Sd={x:49.4,z:-3.6,r:1.9},ac={x:36.4,z:1.1,r:1.3},sc={x:20.4,z:-1.9,r:2.1},Td=[[2.2,17.9,.98],[24.7,19.8,.7],[16.6,19.2,.7],[13.3,1.2,1.05],[10.4,
.1,.95],[2.6,30,1],[44.6,28.9,.9]].map(([n,e,t])=>({x:n,z:e,r:t})),wd=[12.3,13.6,14.9].map(n=>({x:n,z:23,r:.42})),ts=An[0],oc=[1,-1].map(n=>({x:ts.x+ts.
nx*n*(ts.w+.9),z:ts.z+ts.nz*n*(ts.w+.9),r:.72,lato:n})),ci=(n,...e)=>e.map(t=>({x:t.x,z:t.z,r:t.r,tipo:n})),to=[...ci("tazza",Vi,Qr),...ci("scodella",
Hi),...ci("piatto",ec,ic),...ci("lattiera",Mr),...ci("uovo",...wd),...ci("macaron",...oc),...ci("biscotto",...Td),...ci("vaso",{...En,r:1},{x:En.x-En.
dir[0]*1.1,z:En.z-En.dir[1]*1.1,r:1}),...[3.1,3.35,3.6].map(n=>({x:Ei.x+Ei.nx*n,z:Ei.z+Ei.nz*n,r:.22,tipo:"manico"})),...ci("barattolo",sc,Md,tc,ea,ta,
nc,rc,bd,Sd,ac),...ci("scatola",...[-2.4,0,2.4].map(n=>({...Zl,x:Zl.x+n}))),...ci("tostapane",...[-1.8,0,1.8].map(n=>({x:Cn.x+n,z:Cn.z,r:1.7})))];var lc={x0:-1.8,x1:51.6,z0:-5.8,z1:34},Ed=()=>Ze(512,512,n=>{n.fillStyle="#fff4e2",n.fillRect(0,0,512,512),n.fillStyle="rgba(234,112,98,.37)",n.fillRect(
0,0,256,512),n.fillRect(0,0,512,256);for(let e=0;e<512;e+=4)n.fillStyle=e%8?"rgba(255,255,255,.10)":"rgba(110,20,20,.055)",n.fillRect(e,0,2,512),n.fillRect(
0,e,512,2);n.strokeStyle="rgba(190,60,56,.26)",n.lineWidth=3;for(let e of[10,246])n.strokeRect(e,-9,0,530),n.strokeRect(-9,e,530,0)},{rep:!0}),Nm=()=>Ze(
512,512,n=>{ht(4);for(let e=0;e<4;e++){let t=e*128,i=["#b9743c","#c17c42","#ad6a35","#bd7840"][e];n.fillStyle=i,n.fillRect(0,t,512,128);for(let r=0;r<
46;r++){let a=t+te()*128,s=.6+te()*2;n.fillStyle=te()>.5?"rgba(80,36,10,.16)":"rgba(255,214,150,.12)",n.beginPath(),n.moveTo(0,a);for(let o=0;o<=512;o+=
32)n.lineTo(o,a+Math.sin(o/80+r)*3);for(let o=512;o>=0;o-=32)n.lineTo(o,a+s+Math.sin(o/80+r)*3);n.fill()}n.fillStyle="rgba(50,20,5,.55)",n.fillRect(0,
t,512,3),n.fillStyle="rgba(255,220,170,.25)",n.fillRect(0,t+3,512,2),n.fillStyle="rgba(50,20,5,.5)",n.fillRect(e*197%512,t,3,128)}},{rep:!0}),Om=()=>Ze(
256,256,n=>{ht(8);let e=n.createImageData(256,256);for(let t=0;t<65536;t++){let i=te()*255,r=te()>.86?255:90+te()*90;e.data.set([i,r,0,255],t*4)}n.putImageData(
e,0,0)},{rep:!0,srgb:!1}),Bm=()=>Ze(1024,764,(n,e,t)=>{let i=lc,r=e/(i.x1-i.x0),a=t/(i.z1-i.z0),s=g=>(g-i.x0)*r,o=g=>(g-i.z0)*a,l=g=>g*g*(3-2*g);n.fillStyle=
"#000",n.fillRect(0,0,e,t);let c=(g,f,v)=>{n.globalCompositeOperation="lighten";let x=g.length;for(let y=0;y<8;y++){n.fillStyle=`rgb(${Math.round(v*l(
(y+1)/8))},0,0)`,n.beginPath();let _=(b,M)=>{let S=g[b],T=Math.max(.1,S.w+.25-y*.12)*M;return[s(S.x+S.nx*T),o(S.z+S.nz*T)]};for(let b=0;b<x-(f?0:1);b++){
let M=(b+1)%x;n.moveTo(..._(b,1)),n.lineTo(..._(M,1)),n.lineTo(..._(M,-1)),n.lineTo(..._(b,-1)),n.closePath()}n.fill("nonzero")}},h=$l.P.filter(g=>g.bordo===
"libero");c(An,!0,235),c(h.filter(g=>g.i<110),!1,220),c(h.filter(g=>g.i>110),!1,220),c($s.slice(1,6).map(([g,f],v,x)=>{let y=x[Math.max(0,v-1)],_=x[Math.
min(x.length-1,v+1)],b=_[0]-y[0],M=_[1]-y[1],S=Math.hypot(b,M);return{x:g,z:f,nx:-M/S,nz:b/S,w:1.75}}),!1,235),n.globalCompositeOperation="lighter";for(let[
g,f]of[[7,9],[4,11],[2,12]]){n.strokeStyle=`rgb(0,0,${f})`,n.lineWidth=g;for(let v of[-.9,.15,1.1])n.beginPath(),An.forEach((x,y)=>{let _=v+Math.sin(x.
f*1.7)*.5,b=s(x.x+x.nx*_),M=o(x.z+x.nz*_);y?n.lineTo(b,M):n.moveTo(b,M)}),n.stroke()}let u=(g,f,v,x=190,y=1.34)=>{let _=n.createRadialGradient(s(g),o(
f),v*r*.55,s(g),o(f),v*r*y);_.addColorStop(0,`rgb(0,${x},0)`),_.addColorStop(1,"rgb(0,0,0)"),n.fillStyle=_,n.fillRect(s(g)-v*r*2,o(f)-v*a*2,v*r*4,v*a*
4)};for(let g of to)["tostapane","scatola","manico"].includes(g.tipo)||u(g.x,g.z+g.r*.08,g.r,g.tipo==="biscotto"?130:180);let d=(g,f,v,x,y)=>{n.save(),
n.translate(s(g),o(f)),n.rotate(v);for(let _=0;_<7;_++){let b=(6-_)*2;n.fillStyle="rgb(0,26,0)",n.fillRect(-x/2*r-b,-y/2*a-b,x*r+b*2,y*a+b*2)}n.restore()},
p=Qs(Le,(Le.da+Le.fino)/2,0),m=Math.atan2(Le.dir[1],Le.dir[0]);d(p.x,p.z,m,Le.fino-Le.da,Le.mezza*2),d(Cn.x,Cn.z+.2,0,Cn.w,Cn.d);for(let g of to.filter(
f=>f.tipo==="scatola"))d(g.x,g.z,0,2.4,2.4);for(let[g,f,v]of[[31.2,30.9,.95],[8.6,16.6,.95]])n.strokeStyle="rgb(0,0,120)",n.lineWidth=3,n.beginPath(),
n.arc(s(g),o(f),v*r,.4,6),n.stroke()},{srgb:!1}),Fm=()=>Ze(256,256,n=>{ht(12);let e=n.createRadialGradient(128,120,20,128,128,170);e.addColorStop(0,"#\
f6cf86"),e.addColorStop(.6,"#e2a14c"),e.addColorStop(1,"#a45a1e"),n.fillStyle=e,n.fillRect(0,0,256,256);for(let t=0;t<420;t++)n.fillStyle=te()>.5?"rgb\
a(120,58,14,.20)":"rgba(255,238,190,.30)",n.beginPath(),n.ellipse(te()*256,te()*256,1+te()*4,1+te()*3,te()*3,0,7),n.fill()}),no=(n,e,t,i,r)=>{if(n.fillStyle=
"#ff9d1f",n.beginPath(),n.arc(e,t,i,0,7),n.fill(),!r){n.fillStyle="#ffc561",n.beginPath(),n.ellipse(e-i*.35,t-i*.4,i*.3,i*.2,-.6,0,7),n.fill();return}
n.fillStyle="#fff0c9",n.beginPath(),n.arc(e,t,i*.87,0,7),n.fill(),n.fillStyle="#ffb02e";for(let a=0;a<9;a++)n.beginPath(),n.moveTo(e,t),n.arc(e,t,i*.78,
a*.698+.06,a*.698+.63),n.fill()},is=(n,e,t,i,r)=>{n.save(),n.translate(e,t),n.rotate(i),n.fillStyle="#2f9e4a",n.beginPath(),n.moveTo(0,0),n.quadraticCurveTo(
r*.5,-r*.42,r,0),n.quadraticCurveTo(r*.5,r*.42,0,0),n.fill(),n.strokeStyle="#bfe88f",n.lineWidth=r*.04,n.beginPath(),n.moveTo(r*.08,0),n.lineTo(r*.9,0),
n.stroke(),n.restore()},Ad=(n,e,t,i,r,a)=>{n.save(),n.translate(e,t),n.rotate(r),n.fillStyle=a,n.beginPath(),n.moveTo(0,-i*1.7),n.bezierCurveTo(i*.5,-i*
.7,i,-i*.3,i,i*.25),n.arc(0,i*.25,i,0,Math.PI),n.bezierCurveTo(-i,-i*.3,-i*.5,-i*.7,0,-i*1.7),n.fill(),n.fillStyle="rgba(255,255,255,.6)",n.beginPath(),
n.ellipse(-i*.35,i*.1,i*.16,i*.34,.3,0,7),n.fill(),n.restore()},Cd=(n=2.67)=>Ze(1024,384,e=>{let t=384*n;e.scale(1024/t,1);let i=e.createLinearGradient(
0,0,0,384);i.addColorStop(0,"#ffc23c"),i.addColorStop(1,"#ff8f1f"),e.fillStyle=i,e.fillRect(0,0,t,384),e.fillStyle="rgba(255,240,190,.35)";for(let s=0;s<
26;s++){e.beginPath();let o=s/26*6.283;e.moveTo(t*.5,170),e.arc(t*.5,170,t,o,o+.12),e.fill()}let r=(s,o)=>{e.moveTo(0,s),e.bezierCurveTo(t*.25,s-110,t*
.41,s+104,t*.68,s-10),e.bezierCurveTo(t*.83,s-63,t*.92,s+4,t,s-48),o&&(e.lineTo(t,384),e.lineTo(0,384))};e.fillStyle="#fff6e0",e.beginPath(),r(276,!0),
e.fill(),e.fillStyle="#0f7f66",e.beginPath(),r(310,!0),e.fill();let a=t*.5;no(e,a-74,158,128),is(e,a-110,44,-.5,118),is(e,a-92,48,-2.4,96),no(e,a+92,196,
116,!0),no(e,t*.17,128,74,!0),no(e,t*.84,120,80,!0),is(e,t*.235,210,.5,74),is(e,t*.765,214,2.6,78);for(let[s,o,l,c]of[[.29,70,19,.3],[.33,226,14,.1],[
.08,236,15,-.2],[.7,62,18,-.3],[.67,236,13,.2],[.93,226,16,.1]])Ad(e,t*s,o,l,c,"#ff7a12")}),Gm=()=>Ze(1024,152,n=>{n.fillStyle="#ff9a24",n.fillRect(0,
0,1024,152),n.fillStyle="#0f7f66",n.fillRect(0,108,1024,44),n.fillStyle="#fff6e0",n.fillRect(0,99,1024,10);for(let e=0;e<7;e++)no(n,78+e*145,52,36,e%2===
0),e%2?is(n,72+e*145,20,-.5,34):Ad(n,150+e*145,56,11,.2,"#ffe2a0")}),km=()=>Ze(512,704,n=>{let e=n.createLinearGradient(0,0,0,704);e.addColorStop(0,"#\
2b7fd4"),e.addColorStop(1,"#1b4fa3"),n.fillStyle=e,n.fillRect(0,0,512,704),n.fillStyle="rgba(255,255,255,.13)";for(let i=0;i<14;i++)n.beginPath(),n.moveTo(
256,400),n.arc(256,400,560,i/14*6.283,i/14*6.283+.22),n.fill();n.fillStyle="#ffd23f",n.beginPath();for(let i=0;i<32;i++){let r=i/32*6.283,a=i%2?188:232;
n.lineTo(256+Math.cos(r)*a,330+Math.sin(r)*a)}n.fill();let t=(i,r,a,s,o=0,l=1)=>{n.save(),n.translate(i,r),n.rotate(o),n.scale(1,l),n.lineWidth=a*.56,
n.strokeStyle="rgba(60,20,10,.22)",n.beginPath(),n.arc(a*.08,a*.12,a*.72,0,7),n.stroke(),n.strokeStyle=s,n.beginPath(),n.arc(0,0,a*.72,0,7),n.stroke(),
n.lineWidth=a*.12,n.strokeStyle="rgba(255,255,255,.6)",n.beginPath(),n.arc(0,0,a*.86,3.5,4.8),n.stroke(),n.restore()};t(256,150,92,"#ff7a3d"),t(128,226,
58,"#ff5a78",.3,.8),t(392,236,62,"#8a4a22",-.4,.8),t(182,316,46,"#e0a030",.5,.7),t(330,330,48,"#ff5a78",-.2,.7),t(70,92,34,"#ffcf3f",.4,.8),t(450,96,36,
"#ff8a3d",-.4,.8),n.fillStyle="#ffffff",n.beginPath(),n.ellipse(256,446,196,46,0,0,7),n.fill();for(let[i,r,a]of[[120,420,20],[396,418,22],[256,396,26],
[196,404,16],[320,402,17]])Ad(n,i,r,a,0,"#ffffff");for(let[i,r,a]of[[150,444,"#ff5a78"],[214,458,"#ffb02e"],[286,448,"#ff8a3d"],[350,456,"#8a4a22"]])t(
i,r,34,a,0,.42);n.fillStyle="#fffaf0",n.beginPath(),n.moveTo(56,452),n.bezierCurveTo(66,600,150,650,256,650),n.bezierCurveTo(362,650,446,600,456,452),
n.bezierCurveTo(420,506,92,506,56,452),n.fill(),n.strokeStyle="#e23b4f",n.lineWidth=16,n.beginPath(),n.moveTo(72,524),n.bezierCurveTo(150,578,362,578,
440,524),n.stroke(),n.fillStyle="#e23b4f",n.fillRect(0,672,512,32)}),Vm=()=>Ze(512,192,n=>{n.fillStyle="#fff6e6",n.fillRect(0,0,512,192),n.strokeStyle=
"#c8203c",n.lineWidth=10,n.strokeRect(8,8,496,176),n.fillStyle="rgba(200,32,60,.10)";for(let t=0;t<9;t++)for(let i=0;i<4;i++)n.beginPath(),n.arc(30+t*
57+i%2*28,28+i*46,7,0,7),n.fill();let e=(t,i,r)=>{n.save(),n.translate(t,i),n.scale(r,r),n.fillStyle="#e0213f",n.beginPath(),n.moveTo(-40,-28),n.quadraticCurveTo(
0,-52,40,-28),n.quadraticCurveTo(34,30,0,54),n.quadraticCurveTo(-34,30,-40,-28),n.fill(),n.fillStyle="#ffe08a";for(let[a,s]of[[-20,-20],[2,-26],[22,-18],
[-11,-4],[12,-4],[-18,12],[1,14],[17,12],[0,32]])n.beginPath(),n.ellipse(a,s,2.6,4.4,0,0,7),n.fill();n.restore();for(let a of[-2.7,-1.57,-.45])is(n,t,
i-36*r,a,34*r)};e(256,100,1.42),e(104,106,.92),e(408,106,.92)}),Hm=()=>Ze(256,256,n=>{let e=n.createRadialGradient(128,128,20,128,128,128);e.addColorStop(
0,"#c98a52"),e.addColorStop(1,"#6e3a18"),n.fillStyle=e,n.fillRect(0,0,256,256),n.fillStyle="#fff0d8";for(let t=0;t<4;t++){n.beginPath();let i=74-t*16,
r=92+t*24;n.moveTo(128,r+i*.7),n.bezierCurveTo(128-i*1.2,r-i*.1,128-i*.5,r-i*.8,128,r-i*.2),n.bezierCurveTo(128+i*.5,r-i*.8,128+i*1.2,r-i*.1,128,r+i*.7),
n.fill(),n.fillStyle=t%2?"#fff0d8":"#a9683a"}}),Xm=()=>Ze(512,512,n=>{let e=n.createLinearGradient(0,0,0,512);e.addColorStop(0,"#8fd0ff"),e.addColorStop(
.62,"#fff0cf"),e.addColorStop(1,"#ffd9a0"),n.fillStyle=e,n.fillRect(0,0,512,512),n.fillStyle="rgba(255,255,255,.85)";for(let[t,i,r]of[[110,120,34],[150,
108,44],[196,124,32],[350,70,26],[384,62,34],[420,76,24]])n.beginPath(),n.arc(t,i,r,0,7),n.fill();for(let[t,i]of[[400,"#a9d08a"],[440,"#7fb866"],[478,
"#5d9a50"]]){n.fillStyle=i,n.beginPath(),n.moveTo(0,512);for(let r=0;r<=512;r+=16)n.lineTo(r,t-26*Math.sin(r/90+t)-10*Math.sin(r/31));n.lineTo(512,512),
n.fill()}}),Wm=()=>Ze(256,256,n=>{ht(5),n.fillStyle="#e9dcc6",n.fillRect(0,0,256,256);for(let e=0;e<4;e++)for(let t=0;t<4;t++){let i=.93+te()*.07;n.fillStyle=
(e*2+t)%8===3?`rgb(${176*i},${214*i},${206*i})`:`rgb(${252*i},${244*i},${228*i})`,n.beginPath(),n.roundRect(e*64+3,t*64+3,58,58,6),n.fill(),n.fillStyle=
"rgba(255,255,255,.4)",n.fillRect(e*64+8,t*64+8,40,4)}},{rep:!0}),jm=()=>Ze(256,256,n=>{for(let e=0;e<2;e++)for(let t=0;t<2;t++)n.fillStyle=(e+t)%2?"#\
7b3f2b":"#c98d63",n.fillRect(e*128,t*128,128,128);n.strokeStyle="rgba(40,16,8,.5)",n.lineWidth=4,n.strokeRect(0,0,128,128),n.strokeRect(128,128,128,128)},
{rep:!0}),Rd=()=>Ze(128,512,n=>{for(let e=0;e<4;e++)for(let t=0;t<16;t++)n.fillStyle=(e+t)%2?"#fffaf0":"#3a2320",n.fillRect(e*32,t*32,32,32)});var Yt=Math.PI*2,Ai=(n,e,t,i=14,r=10)=>new At(1,i,r).scale(n,e,t),pi=(n,e,t,i=7,r=!1,a=.5)=>new Zs(new Ws(n.map(s=>new P(...s)),r,"catmullrom",a),t,e,
i,r);function Pd(n,e,t){let i=new It,r=n/2,a=e/2,s=Math.min(t,r,a);return i.moveTo(-r+s,-a),i.lineTo(r-s,-a),i.quadraticCurveTo(r,-a,r,-a+s),i.lineTo(
r,a-s),i.quadraticCurveTo(r,a,r-s,a),i.lineTo(-r+s,a),i.quadraticCurveTo(-r,a,-r,a-s),i.lineTo(-r,-a+s),i.quadraticCurveTo(-r,-a,-r+s,-a),i}var cc=(n,e,t=.04,i=4)=>new wn(
n,t>0?{depth:e-2*t,bevelEnabled:!0,bevelThickness:t,bevelSize:t,bevelOffset:-t,bevelSegments:2,curveSegments:i}:{depth:e,bevelEnabled:!1,curveSegments:i}).
translate(0,0,t).rotateX(-Math.PI/2),ut=(n,e,t,i=.1,r=.04,a=4)=>cc(Pd(n,e,i),t,r,a);function hc(n,e){let t=n.length,i=n.reduce((r,[a,s],o)=>{let[l,c]=n[(o+
1)%t];return r+a*c-l*s},0)>0?1:-1;return n.map(([r,a],s)=>{let o=n[(s+t-1)%t],l=n[(s+1)%t],c=[r-o[0],a-o[1]],h=[l[0]-r,l[1]-a],u=Math.hypot(...c),d=Math.
hypot(...h),p=[-c[1]/u*i,c[0]/u*i],m=[-h[1]/d*i,h[0]/d*i],g=e/(1+p[0]*m[0]+p[1]*m[1]);return[r+(p[0]+m[0])*g,a+(p[1]+m[1])*g]})}var br=class{constructor(e,t,{onde:i=.08,spesso:r=.07,foro:a=0,giri:s=6,alza:o=.02,ordine:l=1,quota:c=()=>0}={}){let u=[];Object.assign(this,{n:72,giri:s,
onde:i,spesso:r,foro:a,alza:o,quota:c,p:new Float32Array((s+1)*72*3)});for(let p=0;p<s;p++)for(let m=0;m<72;m++){let g=p*72+m,f=p*72+(m+1)%72;u.push(g,
f,g+72,f,f+72,g+72)}let d=new Oe;d.setAttribute("position",new lt(this.p,3)),d.setAttribute("normal",new lt(new Float32Array(this.p.length),3)),d.setIndex(
u),this.m=new ve(d,t),Object.assign(this.m,{frustumCulled:!1,receiveShadow:!0,visible:!1,renderOrder:l}),e.add(this.m)}stendi(e,t,i,r=1){let{n:a,giri:s,
p:o}=this,l=Math.cos(e.a),c=Math.sin(e.a),h=e.i,u=0;if(this.m.visible=t>.02,!this.m.visible)return;for(let p=0;p<=s;p++){let m=this.foro+(1-this.foro)*
p/s;for(let g=0;g<a;g++){let f=g/a*Yt,v=m*(1+this.onde*(Math.sin(f*3+h)+.6*Math.sin(f*5+h*2))),x=Math.cos(f)*v*t,y=Math.sin(f)*v*i,_=e.x+x*l-y*c,b=e.z+
x*c+y*l;o[u++]=_,o[u++]=this.quota(_,b)+this.alza+this.spesso*r*Math.sqrt(Math.max(0,1-m**6)),o[u++]=b}}let d=this.m.geometry;d.attributes.position.needsUpdate=
!0,d.computeVertexNormals()}via(){this.m.visible=!1}};var Ux=Math.PI*2,Id=new P,qm=new P,Dx=new Pe,Nx=new ct,Ox=new Et,na=class extends br{constructor(e,t,i){super(e,t,{quota:dt,...i})}},zd=class{constructor(e,t){
let i=this.n=16,r=this.l=9,a=[];this.p=new Float32Array((i+1)*r*3),this.q=new Float32Array(this.p.length);for(let o=0;o<i;o++)for(let l=0;l<r;l++){let c=o*
r+l,h=o*r+(l+1)%r;a.push(c,c+r,h,h,c+r,h+r)}let s=new Oe;s.setAttribute("position",new lt(this.p,3)),s.setAttribute("normal",new lt(this.q,3)),s.setIndex(
a),this.m=new ve(s,t),Object.assign(this.m,{frustumCulled:!1,castShadow:!0,visible:!1}),e.add(this.m)}versa(e,t,i,r,a){if(this.m.visible=r>i+.01,!this.
m.visible)return;let{n:s,l:o,p:l,q:c}=this,h=t.x-e.x,u=t.z-e.z,d=Math.hypot(h,u)||1,p=-u/d,m=h/d,g=0;for(let f=0;f<=s;f++){let v=fe(i,r,f/s),x=e.x+h*v,
y=e.z+u*v,_=fe(e.y,t.y,v*v)+.25*v*(1-v),b=(.2-.07*v+.03*Math.sin(v*14-a*22))*(f===0&&i>0||f===s&&r<1?.15:1);for(let M=0;M<o;M++){let S=M/o*Ux,T=p*Math.
cos(S)+h/d*Math.sin(S),R=m*Math.cos(S)+u/d*Math.sin(S);l[g]=x+T*b,c[g++]=T,l[g]=_,c[g++]=.2,l[g]=y+R*b,c[g++]=R}}this.m.geometry.attributes.position.needsUpdate=
this.m.geometry.attributes.normal.needsUpdate=!0}};function Bx(n){let e=H("#fffaf0"),t=H("#2f6fc4"),i=new ze,r=.92/.95,a=new _t,s=new _t,o=new _t,l=new $t,
c=[[0,0],[.62,0],[.72,.06],[.9,.56],[.95,.78],[.955,.82],[.965,1.04],[.96,1.08],[.9,1.4],[.76,1.86],[.7,2.16],[.73,2.36],[.8,2.52],[.83,2.6],[.78,2.63],
[.68,2.4],[.62,2.16],[.68,1.86],[.8,1.3],[0,1.25]],h=44,u=new Vt(c.map(f=>new ae(Math.max(1e-4,f[0]),f[1])),h),d=u.attributes.position,p=u.attributes.
normal;for(let f=0;f<d.count;f++){let v=d.getX(f),x=d.getY(f),y=d.getZ(f),_=Math.exp(-((Math.atan2(y,v)/.4)**2))*ge((x-1.75)/.8);d.setXYZ(f,v+.36*_,x+
.07*_,y*(1-.18*_))}u.computeVertexNormals();for(let f=0;f<c.length;f++){let v=h*c.length+f,x=[p.getX(f)+p.getX(v),p.getY(f)+p.getY(v),p.getZ(f)+p.getZ(
v)],y=Math.hypot(...x)||1;for(let _ of[f,v])p.setXYZ(_,x[0]/y,x[1]/y,x[2]/y)}i.da(K(0,0,0,0,0,0,r),u,(f,v)=>v>.8&&v<1.06||v>2.55?t:e,{ao:.82,su:1.04}),
i.da(K(-.9*r,1.5*r,0),new Ct(.52,.11,10,20,Math.PI*1.15).rotateZ(Math.PI*.42),t);let m=new ve(i.geo(),n.mat.lucido),g=new ve(new vt(.64,28).rotateX(-Math.
PI/2),n.mLatte);return m.castShadow=m.receiveShadow=!0,g.position.y=2.1,m.material=n.mBrocca,o.add(m,g,l),l.position.set(1.1,2.6,0),o.position.x=-.66,
s.position.x=.66,s.add(o),a.add(s),a.position.set(Mr.x,dt(Mr.x,Mr.z),Mr.z),a.rotation.y=-.7,n.S.add(a),{r:a,giu:s,becco:l,latte:g}}function Fx(n){let e=new It,
t=.3;e.moveTo(-t,-t-.07),e.lineTo(t,-t-.07),e.quadraticCurveTo(t+.07,-t-.07,t+.07,-t),e.lineTo(t+.07,t),e.quadraticCurveTo(t+.07,t+.07,t,t+.07),e.lineTo(
-t,t+.07),e.quadraticCurveTo(-t-.07,t+.07,-t-.07,t),e.lineTo(-t-.07,-t),e.quadraticCurveTo(-t-.07,-t-.07,-t,-t-.07);let i=new wn(e,{depth:.6,bevelEnabled:!0,
bevelThickness:.06,bevelSize:.05,bevelSegments:2,curveSegments:3}).translate(0,0,-.3),r=new Te({color:"#fffdf8",roughness:.85,emissive:"#fff4e0",emissiveIntensity:.1});
return[0,1].map(()=>{let a=new ve(i,r);return a.castShadow=a.receiveShadow=!0,a.visible=!1,n.S.add(a),a})}function Gx(n){let{a:e,dir:t,lungo:i,largo:r,
alto:a}=ui,s=new _t,o=new _t,l=new It,c=r+.06,h=i;l.moveTo(c,h*.36),l.lineTo(c,h*.7),l.quadraticCurveTo(c-.16,h,c-.62,h),l.lineTo(.62,h),l.quadraticCurveTo(
0,h,0,h*.62),l.quadraticCurveTo(0,h*.1,.52,0),l.lineTo(c-.55,0),l.quadraticCurveTo(c-.14,h*.04,c,h*.36);let u=new Pe().makeBasis(new P(0,0,1),new P(1,
0,0),new P(0,1,0)),d=new wn(l,{depth:.05,bevelEnabled:!0,bevelThickness:.025,bevelSize:.03,bevelSegments:2,curveSegments:12}).applyMatrix4(u),p=new Te(
{color:"#dfe6ee",roughness:.16,metalness:.88,envMap:n.S.environment,envMapIntensity:1.25}),m=new ve(d,p),g=new ze;g.da(K(h*.53,.05,c+.08,0),new ke(.17,
.2,.24,16).rotateX(Math.PI/2),H("#cfd6de")),g.da(K(h*.53,.06,c+.62,0),new jr(.27,.42,6,16).rotateX(Math.PI/2).scale(1.12,.74,1),H("#c8413c"));for(let _ of[
.46,.82])g.da(K(h*.53,.24,c+_,0),new At(.07,8,6),H("#f4e3c0"));let f=new ve(g.geo(),n.mat.lucido);for(let _ of[m,f])_.castShadow=_.receiveShadow=!0,o.
add(_);o.rotation.z=Math.atan2(a,i)-.02,s.add(o);let v=new ze;v.da(K(1.24,.12,1.25,.08),new pt(.52,.27,1.2,3,2,3),(_,b)=>b>.1?[1,.86,.42]:[.96,.74,.26]),
v.da(K(1.42,.05,.42,.4),new At(.2,10,6).scale(1.2,.4,1),[1,.82,.36]);let x=new ve(v.geo(),n.mat.lucido);x.castShadow=x.receiveShadow=!0,s.add(x);let y=new ur(
new Gi({map:n.sfTondo,transparent:!0,opacity:0,blending:pr,depthWrite:!1}));return y.renderOrder=6,o.add(y),s.position.set(e.x,dt(e.x,e.z)+.01,e.z),s.
rotation.y=-Math.atan2(t[1],t[0]),n.S.add(s),{lama:o,luccica:y,riposo:o.rotation.z,largo:c,lungo:h}}function Ym(n,e,t,i){let{brocca:r,getto:a,latte:s,
zucchero:o,avviso:l,ombra:c,cubi:h,lama:u,grani:d,orloL:p,orloZ:m}=n.mosse,g=e.latte,f=e.zucchero;if(g){let _=-Math.atan2(g.z-Mr.z,g.x-Mr.x),b=g.eta;r.
r.rotation.y+=Math.atan2(Math.sin(_-r.r.rotation.y),Math.cos(_-r.r.rotation.y))*.16;let M=ge((b-1.05)/.75)*(1-ge((b-4.4)/.8)),S=b<1.2?Math.sin(t*46)*.055*
ge(b/.3)*(1-ge((b-.8)/.4)):0;r.giu.rotation.z=-.8*M+S,r.latte.visible=M<.5,r.r.updateMatrixWorld(!0),r.becco.getWorldPosition(Id),a.versa(Id,qm.set(g.
x,dt(g.x,g.z)+.05,g.z),Re((b-4.35)/.28,0,1),Re((b-1.72)/.28,0,1),t);let T=g.rx*(.35+.65*g.livello)*(g.livello>.01?1:0),R=(g.rz+.1)*g.livello;s.stendi(
g,T,R,.4+.6*g.livello),p.stendi(g,T?T+.1:0,R+.1),p.m.material.opacity=.6*ge(g.livello*3),b>2&&b<4.5&&i&&i.vicinoA(g.x,g.z)>.05&&Math.random()<.5&&i.schizzi(
g.x,dt(g.x,g.z)+.1,g.z,1,"#ffffff",2.6,2.6,1.05)}else r.giu.rotation.z*=.8,r.latte.visible=!0,a.m.visible=!1,s.via(),p.via();if(f){let _=f.eta,b=_-1.2,
M=dt(f.x,f.z);h.forEach((N,D)=>{let I=b+.1*D,F=D?-1:1,G=f.x+Math.cos(f.a+D)*.46*F,W=f.z+Math.sin(f.a+D)*.3*F,k=Re((I+.42)/.42,0,1),J=ge((b-.15)/1.5),X=I>
0?Math.exp(-I*9)*Math.sin(I*32)*.22:0;N.visible=I>-.42&&J<.97,N.position.set(G,M+.36*(1-J)*(1+X)+(1-k*k)*6,W),N.rotation.set((1-k)*(4+D),D*.9+(1-k)*3,
(1-k)*2),N.scale.set((1+.3*J)*(1-X*.5),Math.max(.04,(1-J)*(1+X)),(1+.3*J)*(1-X*.5))});let S=f.rx*(.35+.65*f.livello)*(f.livello>.01?1:0),T=(f.rz+.1)*f.
livello;o.stendi(f,S,T,.5+.5*f.livello),m.stendi(f,S?S+.09:0,T+.09),m.m.material.opacity=.7*ge(f.livello*3);let R=ge(Re(_/1.2,0,1));if(d.visible=f.livello>
.02,d.visible){let N=Math.cos(f.a),D=Math.sin(f.a),I=.35+.65*f.livello;for(let F=0;F<d.count;F++){let G=F*2.39996,W=.15+.92*Math.sqrt((F+.5)/d.count),
k=Math.cos(G)*W*f.rx*I,J=Math.sin(G)*W*(f.rz+.1)*f.livello,X=f.x+k*N-J*D,he=f.z+k*D+J*N;d.setMatrixAt(F,Dx.compose(Id.set(X,dt(X,he)+(W<.9?.11:.05),he),
Nx.setFromEuler(Ox.set(F,F*2,F*3)),qm.setScalar(Math.min(1,f.livello*1.4)*(.7+F%4*.2))))}d.instanceMatrix.needsUpdate=!0}c.stendi(f,b<.1?.3+.75*R:0,.3+
.5*R),c.m.material.opacity=.5*R}else{for(let _ of h)_.visible=!1;d.visible=!1,o.via(),m.via(),c.via()}let v=g&&g.eta<2?g:f&&f.eta<1.2?f:null;if(v){let _=.9+
.1*Math.sin(t*11);l.stendi(v,v.rx*_,(v.rz+.1)*_),l.m.material.opacity=.85*ge(v.eta/.25),l.m.material.color.set(v===g?"#3f7fd0":"#c98a2c")}else l.via();
let x=e.molla||0;u.lama.rotation.z=u.riposo+(x>0?Math.sin((1-x)*34)*.2*x*x:0);let y=t*.55%1;u.luccica.position.set(u.lungo*.5,.16,u.largo*(1.05-y*1.1)),
u.luccica.scale.setScalar(.9+.7*Math.sin(Math.PI*y)),u.luccica.material.opacity=.85*Math.sin(Math.PI*y)**2}var Zm=()=>Ze(64,64,n=>{let e=n.createRadialGradient(
32,32,0,32,32,32);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.5,"rgba(255,255,255,.86)"),e.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=
e,n.fillRect(0,0,64,64)},{srgb:!1});function Jm(n){let{S:e}=n;n.mLatte=new nn({color:"#fffefa",roughness:.16,clearcoat:1,clearcoatRoughness:.08,emissive:"\
#e8eefc",emissiveIntensity:.16}),n.mBrocca=new Te({vertexColors:!0,roughness:.24,metalness:.05,side:Ut});let t=new nn({color:"#e3bd78",roughness:.34,clearcoat:.8,
clearcoatRoughness:.25,emissive:"#7a4d14",emissiveIntensity:.1}),i=new cn(new pt(.085,.085,.085),new Te({color:"#ffffff",roughness:.5,emissive:"#fffff\
f",emissiveIntensity:.12}),44);Object.assign(i,{frustumCulled:!1,castShadow:!0,visible:!1}),e.add(i);let r=a=>new na(e,new je({color:a,transparent:!0,
opacity:0,depthWrite:!1}),{spesso:0,alza:.012,giri:3,onde:a==="#8d7a78"?.08:.1});n.mosse={orloL:r("#8d7a78"),orloZ:r("#8a5a22"),brocca:Bx(n),getto:new zd(
e,n.mLatte),cubi:Fx(n),lama:Gx(n),grani:i,latte:new na(e,n.mLatte,{spesso:.09}),zucchero:new na(e,t,{spesso:.1,onde:.1}),ombra:new na(e,new je({color:"\
#1c0d06",transparent:!0,opacity:0,depthWrite:!1}),{onde:0,spesso:0,giri:3}),avviso:new na(e,new je({color:"#ffffff",transparent:!0,opacity:0,depthWrite:!1}),
{onde:0,spesso:.01,foro:.88,giri:1,alza:.035,ordine:2})}}var Vx=1.75,Hx=1.25,Xx=n=>fe(Vx,Hx,ge((Math.abs(n)-.05)/.2));function rs(n,e,t=[]){for(let i of n){let r=Xx(i.p.k);if(t.some(s=>Math.hypot(s.x-i.x,s.z-
i.z)<r))continue;let a=e(i,t.length);a&&t.push({x:i.x,z:i.z,nx:i.p.nx*i.s,nz:i.p.nz*i.s,...a})}return t}var Ld=["#ff8a3d","#ffcf3f","#ff5a78","#a5622c"],Wx=["#ff9fb8","#a9e2b3","#ffdc8f","#cdaef3","#ffb692"],Km=["anello","stella","anello","palline","anel\
lo","cuscino"];function jx(n,e){return n>.962||n<.018?"macarone":e>0&&n>.182&&n<.245?"chicco":n>.717&&n<.781?"lampone":e<0&&n>.474&&n<.585?"fettina":null}
var qx=(n,e)=>{let t=yr(ui,n,e);return t.u>-.4&&t.u<ui.lungo+.4&&t.v>-.3&&t.v<ui.largo+2.2||_r(n,e,.22)||Dm(n,e)||to.some(i=>Math.hypot(i.x-n,i.z-e)<i.
r+.28)},Yx=n=>n.u>-5.2&&n.u<Le.fetta+.45&&Math.abs(n.v)<Le.mezza+.45,Zx=n=>n.u>Le.da-.35&&n.u<Le.lungo+.3&&Math.abs(n.v)<Le.mezza+.35;function $m(){let n=vr(
51),t=globalThis.TTRCore.crumbMarkers().map(s=>{let o=s.x/45,l=s.y/45,c=1e9,h=An[0];for(let u of An){let d=(u.x-o)**2+(u.z-l)**2;d<c&&(c=d,h=u)}return{
x:o,z:l,p:h,t:h.i/$r,s:(o-h.x)*h.nx+(l-h.z)*h.nz>0?1:-1}}).filter(s=>!Um(s.x,s.z,.2)&&!(s.s>0&&s.t>.57&&s.t<.66));for(let s of An){let o=s.i/$r;o>.57&&
o<.66&&t.push({x:s.x+s.nx*(s.w+.04),z:s.z+s.nz*(s.w+.04),p:s,t:o,s:1})}t.sort((s,o)=>s.s-o.s||s.t-o.t);for(let s of t)s.b=yr(Le,s.x,s.z);let i=s=>!qx(
s.x,s.z)&&!Zx(s.b),r=Array.from({length:6},(s,o)=>{let l=o/6*6.2832+.3,c=Math.cos(l),h=Math.sin(l);return{x:ea.x+c*1.12,z:ea.z+h*.9,nx:-c,nz:-h,tipo:"\
fettina",cereale:!1,porta:!1,alza:.08,ry:n()*6.3,rx:.1+n()*.1,s:.84+n()*.08}}),a=rs(t,(s,o)=>{if(!i(s))return null;let l=jx(s.t,s.s),c=l||Km[o%Km.length],
h={tipo:c,cereale:!l,porta:s.s>0&&Yx(s.b),ry:n()*6.3},u=n(),d=n();return c==="anello"?Object.assign(h,{alza:.11,c:Ld[o%4],s:1.02+u*.1}):c==="stella"?Object.
assign(h,{alza:.1,c:o%4?"#ffd76a":"#ffb84a",s:1.06+u*.1,rx:d*.16-.08}):c==="palline"?Object.assign(h,{alza:.14,s:1.06+u*.1,k:.9+d*.3}):c==="cuscino"?Object.
assign(h,{alza:.13,s:1.04+u*.1,rx:d*.2-.1,k:.95+d*.2}):c==="macarone"?Object.assign(h,{c:Wx[o%5],s:1+u*.08}):c==="chicco"?Object.assign(h,{alza:.13,rx:u*
.4-.2,s:1.04+d*.14,k:.9+u*.5}):c==="lampone"?Object.assign(h,{alza:.14,c:o%3===2?"#3d49b8":"#e8274b",s:.6+u*.08}):c==="fettina"&&Object.assign(h,{alza:.08,
rx:.1+d*.1,s:.84+u*.08}),h},r);for(let s of a)s.y=dt(s.x,s.z)+(s.alza||0);return{pezzi:a,orlo:t.filter(i)}}function uc(n,e){let t=0;for(let i of e)if(!i.via&&!i.inAlto&&!i.sotto)for(let r of[.3,-.3]){let a=n.x-i.rx-Math.cos(i.ra)*r,s=n.z-i.rz-Math.sin(i.ra)*
r,o=Math.hypot(a,s),l=n.r+.3;if(o>=l||o<1e-6)continue;let c=a/o,h=s/o,u=i.vxu*c+i.vzu*h,d=n.vx*c+n.vz*h;if(n.x+=c*(l-o),n.z+=h*(l-o),u>d){let p=(u-d)*
1.2;n.vx+=c*p,n.vz+=h*p,t=Math.max(t,p)}}return t}var io=globalThis.TTRCore,Jx=io.breakfastBridge,e0=7,t0=11,n0=e0+t0;function Kx(n){let e=[],t=(r,a,s)=>{let o;for(let l=0;l<9;l++){let c=ns(r+n()*a),h=s(
c);if(o={x:c.x+c.nx*h,z:c.z+c.nz*h},e.every(u=>Math.hypot(u.x-o.x,u.z-o.z)>.85))break}return o},i={vx:0,vz:0,vy:0,gx:0,gz:0,y:null,colpo:0};for(let r=0;r<
e0;r++)e.push({...i,...t(.325,.085,a=>(n()-.5)*2*(a.w-.5)),r:.27,tipo:"mandorla",attrito:2,giro:n()*6});for(let r=0;r<7;r++)e.push({...i,...t(.83,.05,
()=>1.4+n()*1.1),r:.32,tipo:"mirtillo",attrito:1.1,giro:0});return e}function Qm(n,e,t,i){if(!n?.def)return null;let r=n.def;return{x:r.x/45,z:r.y/45,
a:r.a,rx:r.rx/45,rz:r.ry/45,i:3+(r.p*1e3|0)%17,eta:i-n.at,avviso:r.warning??t,livello:e?.level||0,lato:r.side||1}}var $x=(n,e,t)=>{let i=yr(Le,n,e);return Math.
abs(i.v)>Le.mezza||i.u<0||i.u>Le.lungo||(i.u<Le.fetta?!t.aperta:i.u<Le.fino)?0:Ql(i.u)*ge((Le.mezza-Math.abs(i.v))/.4)},i0={nuova(n,e,t){Object.assign(
n,{latte:null,zucchero:null,pioggia:!1,molla:0,mobili:Kx(t),caso:t})},quadro(n,e,t){let i=window.TTREnvironmentEvents,r=e.environmentEvents,a=n.caso;if(n.
latte=r?.active?.def?.kind==="milk"?Qm(r.active,i.zone(r),2,r.elapsed):null,n.zucchero=r?.sugar?Qm(r.sugar,i.sugarZone(r),1.2,r.elapsed):null,!n.pioggia&&
e.regole3d?.pioggia!=null){n.pioggia=!0;for(let s=0;s<t0;s++){let o=ns(.315+a()*.1),l=(a()-.5)*5.6;n.mobili.push({vx:(a()-.5)*2,vz:(a()-.5)*2,vy:-2,gx:0,
gz:0,r:.27,x:o.x+o.nx*l,z:o.z+o.nz*l,y:13,attesa:.2+s*.15,tipo:"mandorla",giro:a()*6,colpo:0,attrito:2})}}n.molla=Math.max(0,n.molla-t*.9)},quota(n,e,t,{
vola:i,u:r,terra:a},s){let o=n.prima,l=a;return n.lama=i&&!e.onBridge,n.cade=e.bridgeFalling>0,n.inAlto=i||e.onBridge,n.lama&&!o.lama&&(n.pieno=e.speed>
.9*e.profile.max,n.alto0=n.rh,s.molla=1,n.parte=!0),n.capriola=n.lama&&n.pieno,e.onBridge?l=io.breakfastSurfaceHeight(io.breakfastProjection(t).t)/45+
(i?Math.sin(Math.PI*r)*.55:0):n.cade?(l=Math.max(a,io.breakfastRenderHeight(e)/45),n.pend=.06,n.piega=Math.sign(io.breakfastProjection(t).lateral)*Math.
cos(t.a-Jx.angle)*.55):n.lama?l=fe(Math.max(n.alto0??a,a),a,r)+4*(n.pieno?2.1:1.75)*r*(1-r):l+=$x(n.rx,n.rz,s),n.appoggiata=!!e.onBridge&&!i,n.sup=i||
n.inAlto||n.cade?null:e.wasInJam?"marmellata":e.environmentContact==="milk"?"latte":e.sugarResidueContact?"zucchero":null,l},suolo(n,e,t,i){let r=eo(n,
e),a=yr(Le,n,e);return Math.abs(a.v)>Le.mezza||a.u<0||a.u>Le.lungo||!t.c.onBridge&&(a.u<Le.fetta?!i.aperta:a.u<Le.fino)?r:Ql(a.u)??r},mobili(n,e){for(let t of n.
mobili){if(t.attesa>0){t.attesa-=e;continue}let i=dt(t.x,t.z);if(t.y??(t.y=i),t.colpo=Math.max(0,t.colpo-e),t.y<i+.6){let a=uc(t,n.cars);a>0&&(t.vy=Math.
min(4.2,1+a*.5),t.colpo=.25)}t.x+=t.vx*e,t.z+=t.vz*e;let r=Math.exp(-(t.attrito??2.4)*e);t.vx*=r,t.vz*=r,t.gx+=t.vz*e/t.r,t.gz-=t.vx*e/t.r,t.y>i||t.vy>
0?(t.vy-=gr*e,t.y+=t.vy*e,t.y<=i&&(t.y=i,t.vy=t.vy<-2.2?-t.vy*.42:0)):t.y=i}}};var Xt=H("#fffaf0"),fc=H("#2f6fc4"),Fn=H("#a9b2bd"),Ud=H("#c88a4e"),Dd=H("#2a1712"),ro=H("#1f9aa0"),as=H("#ff8f1c"),Sr=Math.PI*2,dc=(n,e,t)=>new P(n,e,
t),Ht=(n,e,t,i=12,r=8)=>new At(1,i,r).scale(n,e,t),rn=(n,e=0,t=1)=>K(n.x,dt(n.x,n.z),n.z,e,0,0,t),pc={anello:()=>new ze().da(null,new Ct(.215,.105,7,14).
rotateX(Math.PI/2),(n,e)=>[1,1,1].map(t=>t*(.86+e*1.6))).geo(),mirtillo:()=>new ze().da(null,Ht(.32,.3,.32,14,10),(n,e,t)=>e>.24&&Math.hypot(n,t)>.06&&
Math.hypot(n,t)<.15?[.12,.1,.3]:[.26,.3,.72]).geo(),chicco:()=>new ze().da(null,Ht(.29,.15,.2,12,8),(n,e,t)=>Math.abs(t+Math.sin(n*9)*.02)<.03&&e>0?[.09,
.035,.02]:[.36,.17,.08]).geo(),fettina:()=>{let n=new ze,e=(i,r,a)=>{let s=Math.hypot(i,a);return s>.3||Math.abs(Math.sin(Math.atan2(a,i)*4))<.1&&s>.05?
[1,.86,.6]:[1,.42,.03]},t=[1,.36,.02];for(let i of[1,-1])n.da(null,new dr(.001,.35,16,2).rotateX(-i*Math.PI/2).translate(0,i*.07,0),e),n.da(null,new dr(
.35,.42,16,1).rotateX(-i*Math.PI/2).translate(0,i*.07,0),t);return n.da(null,new ke(.42,.42,.14,16,1,!0),t).geo()},lampone:()=>{let n=new ze,e=14;for(let t=0;t<
e;t++){let i=1-2*(t+.5)/e,r=Math.sqrt(1-i*i),a=t*2.39996,s=new si(.135,0);s.setAttribute("normal",s.attributes.position.clone()),n.da(K(Math.cos(a)*r*
.18,i*.19,Math.sin(a)*r*.18,a),s,(o,l)=>{let c=.8+2.2*l;return[c,c,c]})}return n.geo()},mandorla:()=>new ze().da(null,Ht(.38,.16,.22,12,8),n=>n>.2?[.52,
.27,.12]:[.74,.44,.2]).geo(),stella:()=>{let n=new It;for(let t=0;t<10;t++){let i=t/10*Sr,r=t%2?.165:.33;n[t?"lineTo":"moveTo"](Math.cos(i)*r,Math.sin(
i)*r)}n.closePath();let e=new wn(n,{depth:.1,bevelEnabled:!0,bevelThickness:.05,bevelSize:.045,bevelSegments:1,curveSegments:1}).rotateX(-Math.PI/2);return new ze().
da(K(0,-.05,0),e,(t,i)=>[1,1,1].map(r=>r*(.8+i*1.6))).geo()},palline:()=>{let n=new ze,e=(t,i)=>{let r=.8+i*2;return[.46*r,.23*r,.11*r]};for(let[t,i,r]of[
[-.15,.08,.135],[.15,.07,.13],[.01,-.15,.125]]){let a=new si(r,1);a.setAttribute("normal",a.attributes.position.clone()),n.da(K(t,r-.13,i,t*9),a,e)}return n.
geo()},cuscino:()=>new ze().da(null,Ht(.32,.14,.25,12,8),(n,e,t)=>{let i=Math.sin((n+t)*28),r=Math.sin((n-t)*28),a=i>.55||r>.55?1.12:.8;return[.86*a,.56*
a,.22*a]}).geo(),macarone:()=>new ze().tornio(null,[[0,0],[.27,0],[.33,.04],[.33,.08],[.28,.1],[.29,.14],[.33,.16],[.33,.2],[.26,.24],[0,.25]],12,(n,e)=>e>
.09&&e<.15?[1.25,1.2,1.1]:[1,1,1],{ao:.86,su:1.06}).geo(),briciola:()=>new ze().da(null,new si(.1,0),[1,1,1]).geo()};function a0(n){n.mat.cromo.envMapIntensity=
.85,n.mat.cromo.roughness=.2;let e={W:n,S:n.S,FO:n.FO,FL:n.FL,FC:n.FC,metti:n.metti};Qx(e),ey(e),ty(e),ny(e),iy(e),ry(e),ay(e),sy(e),oy(e),Jm(n),ly(e)}
function Qx({W:n,FO:e,metti:t}){let i=lc,r=124,a=92,s=[],o=[],l=[];for(let x=0;x<=a;x++)for(let y=0;y<=r;y++){let _=i.x0+(i.x1-i.x0)*y/r,b=i.z0+(i.z1-
i.z0)*x/a;if(s.push(_,dt(_,b),b),o.push(_/3.3,-b/3.3),y&&x){let M=x*(r+1)+y;l.push(M-r-2,M-1,M,M-r-2,M,M-r-1)}}let c=new Oe;c.setAttribute("position",
new we(s,3)),c.setAttribute("uv",new we(o,2)),c.setIndex(l),c.computeVertexNormals();let h=new Te({map:Ed(),roughness:.95}),u={maschera:{value:Bm()},grana:{
value:Om()},K:{value:new gt(i.x0,i.z0,1/(i.x1-i.x0),1/(i.z1-i.z0))}};h.onBeforeCompile=x=>{Object.assign(x.uniforms,u),x.vertexShader=`varying vec2 vX\
Z;
`+x.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vXZ=position.xz;`),x.fragmentShader=`varying vec2 vXZ;uniform sampler2D maschera,grana;uniform vec4 K;
`+x.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
  {vec2 m=(vXZ-K.xy)*K.zw;vec3 ma=texture2D(maschera,vec2(m.x,1.-m.y)).rgb;float g1=texture2D(grana,vXZ*.19).r,g2=texture2D(grana,vXZ*.83).g;
  float co=smoothstep(.22,.66,ma.r+(g1-.5)*.16);diffuseColor.rgb=mix(diffuseColor.rgb*vec3(.93,.80,.74),diffuseColor.rgb*(.985+.03*g2),co);diffuseColo\
r.rgb*=1.-ma.b*.9*step(ma.b,.3);
  diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.62,.40,.26),smoothstep(.3,.45,ma.b)*.8);diffuseColor.rgb*=1.-ma.g*.55;}`)},t(c,h,{ombra:!1}),
n.luci.tovaglia=h;let d=H("#cf3f3a"),p=H("#fff4e2"),m=i.x1-i.x0,g=i.z1-i.z0,f=(i.x0+i.x1)/2,v=(i.z0+i.z1)/2;for(let x of[i.z0,i.z1])e.box(K(f,-.03,x),
m+.5,.1,.5,d,{ao:1,su:1});for(let x of[i.x0,i.x1])e.box(K(x,-.03,v),.5,.1,g+.5,d,{ao:1,su:1});for(let x=i.x0+.6;x<i.x1;x+=1.1)for(let y of[i.z0,i.z1])
e.box(K(x,.06,y),.6,.03,.1,p);for(let x=i.z0+.6;x<i.z1;x+=1.1)for(let y of[i.x0,i.x1])e.box(K(y,.06,x),.1,.03,.6,p)}function ey({W:n,S:e,FO:t,metti:i}){
let s=Nm();s.repeat.set(4.4,3.4),i(new rt(70,54).rotateX(-Math.PI/2),new Te({map:s,roughness:.42}),{ombra:!1}).position.set(24.9,-.06,14),t.box(K(24.9,
-1.6,14),70,1.5,54,Ud,{ao:.5,su:.9});for(let v of[24.9-31,24.9+31])for(let x of[-9,37])t.box(K(v,-34,x),4,32.4,4,Ud,{ao:.3});let l=jm();l.repeat.set(16,
12),i(new rt(320,240).rotateX(-Math.PI/2),new Te({map:l,roughness:.7,color:"#b9a090"}),{ombra:!1}).position.set(24.9,-34,30);let h=-13-9.5,u=Wm();u.repeat.
set(20,9),i(new rt(200,90),new Te({map:u,roughness:.6}),{ombra:!1,riceve:!1}).position.set(24.9,11,h);let p=new ve(new rt(50,31),new je({map:Xm(),fog:!1}));
p.position.set(24.9,18.8,h+.2),e.add(p),n.luci.cielo=p.material;for(let[v,x,y,_]of[[0,3.2,52.5,1.4],[0,34.3,52.5,1.4],[-25.6,3.2,1.4,32.4],[25.6,3.2,1.4,
32.4],[-8.6,3.2,.9,31],[8.6,3.2,.9,31],[0,18.6,51,.8]])t.box(K(24.9+v,x,h+.6),y,_,1,Xt,{ao:.8});t.box(K(24.9,1.4,h+4),60,.9,8,Xt,{ao:.7,su:1});let m=(v,x)=>{
let y=new rt(9,35,26,1),_=y.attributes.position;for(let S=0;S<_.count;S++)_.setZ(S,Math.sin(_.getX(S)*3.4)*.55);y.computeVertexNormals();let b=Ed();b.
repeat.set(3,11);let M=i(y,new Te({map:b,roughness:.9,side:Ut}),{ombra:!1});M.position.set(24.9+v,19.6,h+2.6),M.rotation.y=x};m(-24.4,.1),m(24.4,-.1),
ht(31);for(let[v,x,y]of[[-20.5,1.15,"#4fae54"],[-13.4,.9,"#7cc25a"],[14.6,1.2,"#3f9c52"],[21.4,.95,"#8ccf5f"]]){let _=K(24.9+v,2.3,h+5.6,0,0,0,x);n.FO.
tornio(_,[[0,0],[1.3,0],[1.75,2.3],[2,2.3],[2,2.9],[1.6,2.9],[1.5,2.5],[0,2.5]],18,H("#c4673f"),{ao:.7});for(let b=0;b<16;b++){let M=te()*Sr,S=te()*1.5;
t.da(_.clone().multiply(K(Math.cos(M)*S,3+te()*2.4,Math.sin(M)*S,te()*3,te(),te())),Ht(.85,.55,.75,8,6),H(y,.8+te()*.5))}}let g=new ze;for(let v=-7;v<
12;v++)g.box(K(v*15,-10,0),.75,120,.4,Xt);for(let v=0;v<8;v++)g.box(K(35,v*15+4,0),330,.75,.4,Xt);let f=i(g.geo(),new je({colorWrite:!1,depthWrite:!1}),
{riceve:!1});f.position.z=h-3}function ty({W:n,S:e,FL:t,FC:i,metti:r}){let a=Hm(),s=(u,d,p,m)=>{r(new vt(m,40).rotateX(-Math.PI/2),new Te({map:a,roughness:.55}),
{ombra:!1}).position.set(u,d,p)};((u,d)=>{t.tornio(u,[[0,0],[.6*d,0],[.72*d,.1],[.9*d,.8],[d,1.75],[1.03*d,1.92],[.99*d,1.97],[.92*d,1.86],[.82*d,.9],
[.6*d,.3],[0,.26]],40,(p,m,g)=>Math.hypot(p,g)<d*(.6+m*.16)&&m>.28||m>1.36&&m<1.54||m>1.88?Xt:ro,{ao:.85,su:1.06}),t.da(u.clone().multiply(K(d*.98,1.05,
0)),new Ct(.48,.125,10,22,Math.PI*1.1).rotateZ(-Math.PI*.55),ro)})(rn(Vi,.75),Vi.r/1.03),s(Vi.x,dt(Vi.x,Vi.z)+1.68,Vi.z,1.06);let l=Qr.r/4.3,c=rn(Qr,.55,
l);t.tornio(c,[[0,0],[1.7,0],[1.9,.14],[3.9,.5],[4.3,.66],[4.24,.76],[3.8,.62],[2,.3],[0,.28]],48,(u,d,p)=>{let m=Math.hypot(u,p);return m>4.02||m>3.2&&
m<3.45?ro:Xt},{ao:.8}),t.tornio(c,[[0,.28],[1.65,.28],[1.95,.6],[2.4,2.3],[2.62,4.7],[2.72,5],[2.62,5.1],[2.46,4.9],[2.24,2.5],[1.7,.8],[0,.7]],44,(u,d,p)=>Math.
hypot(u,p)<1.62+d*.19&&d>.75||d>3.3&&d<3.75||d>4.86?Xt:ro,{ao:.85,su:1.06}),t.da(c.clone().multiply(K(2.55,2.75,0)),new Ct(1.25,.3,12,26,Math.PI*1.1).
rotateZ(-Math.PI*.55),ro),s(Qr.x,4.5*l,Qr.z,2.42*l),i.da(c.clone().multiply(K(-1.2,.78,2.9,.3)),Ht(.72,.14,.46),Fn),i.box(c.clone().multiply(K(1,.74,2.35,
.3)),3.4,.1,.2,Fn);let h=(u,d,p,m)=>Array.from({length:d},(g,f)=>{let v=new ur(new Gi({map:n.sfTondo,transparent:!0,opacity:0,depthWrite:!1,color:"#ff\
ffff"}));return v.renderOrder=6,e.add(v),{s:v,f:f/d,x:u.x,z:u.z,y:p,k:m}});n.vapore=[...h(Qr,7,5*l,1),...h(Vi,4,1.9,.42)]}function ny({S:n,FO:e,FL:t,FC:i,
metti:r}){let a=Hi.r/3.5,s=rn(Hi,0,a);t.tornio(s,[[0,0],[1.5,0],[1.6,.28],[2.6,1.15],[3.3,2.2],[3.5,2.9],[3.42,3.02],[3.26,2.86],[2.5,1.4],[1.4,.55],[
0,.5]],46,(g,f)=>f>2.15&&f<2.55||f>2.95?fc:Xt,{ao:.85}),r(new vt(3.06*a,44).rotateX(-Math.PI/2),new Te({color:"#fffdf6",roughness:.12}),{ombra:!1}).position.
set(Hi.x,2.42*a,Hi.z),i.da(s.clone().multiply(K(-1.5,2.6,-.9,2.44,0,.28)),Ht(1,.2,.7),Fn),i.box(s.clone().multiply(K(-3.3,3.3,-2.4,2.44,0,.28)),4.2,.14,
.3,Fn);let l=rn(ec,0,ec.r/5.2);t.tornio(l,[[0,0],[2.6,0],[2.9,.16],[4.7,.58],[5.2,.76],[5.14,.87],[4.6,.72],[3,.36],[0,.34]],56,(g,f,v)=>{let x=Math.hypot(
g,v);return x>4.95||x>4.1&&x<4.3?fc:Xt},{ao:.85});let c=g=>{let y=[],_=[];for(let M=0;M<=60;M++){let S=M/60,T=(S-.5)*4.5,R=.1+1.02*Math.pow(Math.sin(Math.
PI*Math.min(.999,Math.max(.001,S))),.7)*(1+.13*Math.abs(Math.sin(S*Math.PI*5.5)));for(let N=0;N<=14;N++){let D=N/14*Sr,I=1.62+Math.cos(D)*R;if(y.push(
Math.cos(T)*I,R*.78+Math.sin(D)*R*.82,Math.sin(T)*I),M&&N){let F=M*15+N;_.push(F-14-2,F,F-1,F-14-2,F-14-1,F)}}}let b=new Oe;b.setAttribute("position",
new we(y,3)),b.setIndex(_),b.computeVertexNormals(),t.da(g,b,(M,S,T)=>{let R=Math.atan2(T,M)/4.5+.5,N=Math.abs(Math.sin(R*Math.PI*5.5));return[.52+.34*
N,.21+.24*N,.04+.08*N]},{ao:.8,su:1.1})};c(l.clone().multiply(K(-1.5,.36,-.5,.5))),c(l.clone().multiply(K(1.9,.36,.9,3.5))),ht(14);for(let g=0;g<9;g++)
t.da(l.clone().multiply(K(-.4+te()*3.4,.66,2.4+te()*1.3-g%3*.3)),Ht(.33,.31,.33),H(g%4?"#3d49a8":"#d8284a"));let h=rn(Md,.4,.96),u=H("#ff9fb8");t.tornio(
h,[[0,0],[.8,0],[.86,.1],[1.2,.7],[1.24,1.2],[1.08,1.62],[1.16,1.76],[1.06,1.76],[.98,1.6],[1.08,1.1],[0,.9]],32,(g,f)=>f>1.66?Xt:u,{ao:.82});for(let g of[
1,-1])t.da(h.clone().multiply(K(g*1.2,1.05,0,g>0?0:Math.PI)),new Ct(.32,.09,8,16,Math.PI*1.1).rotateZ(-Math.PI*.55),u);ht(77);for(let g=0;g<11;g++)e.box(
h.clone().multiply(K((te()-.5)*1.1,1.15+(g>6?.42:g*.05),(te()-.5)*1.1,te()*3,te()*.5,te()*.5)),.5,.46,.5,g%5===3?H("#d9a566"):Xt,{ao:.86,su:1.02});let d=rn(
tc,.8),p=tc.r;t.da(d,Ht(p,p*.97,p,26,18).translate(0,p*.95,0),(g,f)=>as.map(v=>v*(.8+.28*(f/p*.5)))),e.cil(d,.08,.06,.14,6,H("#6a4a20"),{y0:p*1.88}),e.
da(d.clone().multiply(K(p*.34,p*1.95,0,.4,0,-.35)),Ht(p*.4,.05,p*.19,10,6),H("#3fa04c"));{let g=K(di.x,dt(di.x,di.z)-.02,di.z,.5),f=di.r+.06,v=di.alto+
.02,x=new vt(f,40,0,Sr);t.da(g,new Vt([[0,v],[.3*f,v*.93],[.6*f,v*.68],[.86*f,v*.3],[f,0]].reverse().map(y=>new ae(Math.max(1e-4,y[0]),y[1])),40),(y,_,b)=>{
let M=Math.hypot(y,b)/f;return M>.9?[1,.4,.03]:M>.8?[1,.88,.66]:M>.08&&Math.abs(Math.sin(Math.atan2(b,y)*5))<.1?[1,.84,.52]:[1,.5,.05]}),x.dispose()}{
let g=rn(ea,.3),f=ea.r;t.da(g,Ht(f,f*.92,f,22,14).translate(0,f*.1,0),(x,y)=>as.map(_=>_*(.82+.3*y/f)));let v=new vt(f*.98,32).rotateX(-Math.PI/2+.62).
translate(0,f*.52,f*.16);t.da(g,v,(x,y,_)=>{let b=(_-f*.16)/.81,M=Math.hypot(x,b)/f;return M>.9?[1,.4,.03]:M>.8?[1,.9,.7]:M>.08&&Math.abs(Math.sin(Math.
atan2(b,x)*5))<.12?[1,.86,.56]:[1,.5,.05]})}let m=(g,f,v=9)=>{e.da(g,new ke(f*.93,f,.42,30).translate(0,.21,0),(x,y,_)=>{let b=.9+.1*Math.sin(x*9)*Math.
sin(_*11);return[.8*b,.5*b,.23*b]},{ao:.7,su:1.12});for(let x=0;x<v;x++){let y=x/v*Sr*2.4,_=f*(.2+.62*(x/v));e.da(g.clone().multiply(K(Math.cos(y)*_,.42,
Math.sin(y)*_)),Ht(.12,.08,.12,7,5),H("#4a2413"))}};ht(41),Td.forEach((g,f)=>{for(let v=0;v<(f===3?4:f===4?3:1);v++)m(K(g.x+(v?(te()-.5)*.3:0),dt(g.x,
g.z)+v*.42,g.z+(v?(te()-.5)*.3:0),te()*6),g.r*(v?.96:1),9)})}function iy({W:n,S:e,FO:t,FL:i,FC:r,metti:a}){let s=(k,J,X,he,ne)=>{let q=Qs(k,(J+X)/2,0),
V=Math.hypot(X-J,ne-he),Q=dc(k.dir[0]*(X-J)/V,(ne-he)/V,k.dir[1]*(X-J)/V),ue=dc(-k.dir[1],0,k.dir[0]),ce=ue.clone().cross(Q);return ce.y<0&&(ue.negate(),
ce.negate()),{m:new Pe().makeBasis(ue,Q,ce),c:dc(q.x,(he+ne)/2+dt(q.x,q.z),q.z),Z:ce,l:V}},o=Le.mezza,l=1.5,c=Fm();c.repeat.set(1/(o*2+.2),1/(l*2+.2)),
c.offset.set(.5,.5),c.wrapS=c.wrapT=lr;let h=new It;h.moveTo(-o+.22,-l),h.lineTo(o-.22,-l),h.quadraticCurveTo(o,-l,o-.04,-l+.3),h.lineTo(o-.08,l-.85),
h.quadraticCurveTo(o+.16,l-.05,o-.6,l),h.quadraticCurveTo(0,l+.08,-o+.6,l),h.quadraticCurveTo(-o-.16,l-.05,-o+.08,l-.85),h.lineTo(-o+.04,-l+.3),h.quadraticCurveTo(
-o,-l,-o+.22,-l);let u=new wn(h,{depth:.24,bevelEnabled:!0,bevelThickness:.06,bevelSize:.06,bevelSegments:2,curveSegments:8}).translate(0,0,-.3),d=[new Te(
{map:c,roughness:.85}),new Te({color:"#9a551f",roughness:.8})],p=()=>{let k=new ve(u,d);return k.castShadow=k.receiveShadow=!0,e.add(k),k},m=(k,J)=>{k.
quaternion.setFromRotationMatrix(J.m),k.position.copy(J.c)},g=Le.lungo,f=s(Le,0,Le.fetta+.04,0,Le.alto+.02),v=s(Le,g,Le.fino-.06,0,Le.alto+.02);m(p(),
v);let{x,z:y,w:_,h:b,d:M}=Cn,S=p(),T=p();n.pane={volo:S,altra:T,fine:{p:f.c.clone(),q:new ct().setFromRotationMatrix(f.m)},inizio:{p:dc(x-1.5,b-.45,y+
.75),q:new ct}},T.position.set(x+1.5,b-.45,y-.75);{let k=Qs(Le,(Le.da+Le.fino)/2,0),J=Le.fino-Le.da,X=new Te({map:Gm(),roughness:.4}),he=new Te({color:"\
#ff9a24",roughness:.5}),ne=a(new pt(J,Le.alto,o*2),[he,he,new Te({map:Cd(J/o/2),roughness:.38}),he,X,X]);ne.position.set(k.x,Le.alto/2,k.z),ne.rotation.
y=Math.atan2(Le.dir[1],-Le.dir[0]),n.cartone=ne}let R=new It,N=_/2-.2,D=1.3;R.moveTo(-N,.5),R.lineTo(-N,b-D),R.quadraticCurveTo(-N,b,-N+D,b),R.lineTo(
N-D,b),R.quadraticCurveTo(N,b,N,b-D),R.lineTo(N,.5);let I=new wn(R,{depth:M-.7,bevelEnabled:!0,bevelThickness:.35,bevelSize:.3,bevelSegments:4,curveSegments:10}).
translate(0,0,-(M-.7)/2),F=K(x,0,y);i.da(F,I,H("#7fd0bd"),{ao:.8}),r.box(F,_+.3,.5,M+.2,Fn,{y0:0});for(let k of[-.75,.75])r.box(F.clone().multiply(K(0,
0,k)),6.1,.12,.86,Fn,{y0:b-.04}),t.box(F.clone().multiply(K(0,0,k)),5.8,.1,.58,Dd,{y0:b+.02});let G=F.clone().multiply(K(-2.2,2.5,M/2+.05,0,Math.PI/2));
r.cil(G,.52,.5,.2,24,Fn),t.cil(G,.38,.34,.34,20,H("#e8efe9")),t.box(G.clone().multiply(K(0,.34,-.16)),.07,.04,.3,Dd);for(let k of[0,1,2])r.cil(F.clone().
multiply(K(-1+k*.62,2.5,M/2+.05,0,Math.PI/2)),.16,.15,.16,14,Fn);r.box(F,5.2,.16,.1,Fn,{y0:1.35});let W=a(new pt(.5,.5,1.1),new Te({color:"#2a1712",roughness:.4}));
W.position.set(x+_/2+.35,1.6,y),n.leva=W}function ry({W:n,S:e,FO:t,FL:i}){let r=yd,a=new nn({color:"#b30f2c",roughness:.08,clearcoat:1,clearcoatRoughness:.04,
emissive:"#5a0010",emissiveIntensity:.35}),s=120,o=9,l=[r.x,dt(r.x,r.z)+.15,r.z],c=[];for(let _=1;_<=o;_++)for(let b=0;b<s;b++){let M=b/s*Sr,S=_/o,T=S*
_d(M),R=r.x+Math.cos(M)*T,N=r.z+Math.sin(M)*T;l.push(R,dt(R,N)+.15*Math.sqrt(Math.max(0,1-S**6))+.012,N);let D=1+(_-1)*s+b,I=1+(_-1)*s+(b+1)%s;_===1?c.
push(0,I,D):c.push(D-s,I-s,D,I-s,I,D)}let h=new Oe;h.setAttribute("position",new we(l,3)),h.setIndex(c),h.computeVertexNormals(),n.metti(h,a,{ombra:!1}),
ht(22);for(let _=0;_<90;_++){let b=r.x+(te()-.5)*7,M=r.z+(te()-.5)*8;_r(b,M,-.3)&&t.da(K(b,dt(b,M)+.16,M,te()*3),Ht(.075,.03,.045,6,4),H("#ffd98a"))}for(let _=0;_<
40;_++){let b=r.x+(te()-.5)*5,M=r.z+(te()-.5)*5;_%3===0&&_r(b,M,-.5)&&i.da(K(b,dt(b,M)+.1,M,te()*6,te()*.5),Ht(.24+te()*.1,.14,.19,9,6),[.62,.02,.06])}
let u=new _t,d=Math.atan2(En.dir[1],En.dir[0]),p=En.r/1.22,m=[[0,0],[1.12,0],[1.22,.15],[1.22,2.3],[.98,2.7],[.98,3]].map(_=>new ae(..._)),g=new ve(new Vt(
m,32),new nn({color:"#ffffff",transparent:!0,opacity:.28,roughness:.04,clearcoat:1,side:Ut,depthWrite:!1})),f=new ve(new ke(1.08,1.08,2.45,28),a),v=new ve(
new ke(.9,1.06,.5,24),a),x=new ve(new ke(1.25,1.25,1.35,30,1,!0,-Math.PI/2-1.3,2.6),new Te({map:Vm(),roughness:.6,side:Ut}));f.position.y=1.3,v.position.
y=2.75,x.position.y=1.2,g.renderOrder=5,f.castShadow=g.castShadow=!0,u.add(f,v,x,g),u.scale.setScalar(p),u.rotation.set(0,-d,-Math.PI/2,"YXZ"),u.position.
set(En.x-En.dir[0]*1.35,En.r,En.z-En.dir[1]*1.35),e.add(u);let y=K(7.6,.02,1.6);t.cil(y,1,1,.36,28,H("#d8443e")),t.cil(y,.78,.78,.02,28,H("#fff4e2"),{
y0:.37})}function r0(n,e,t){let r=[];for(let l=0;l<t.length-1;l++)for(let c=0;c<4;c++){let h=c/4;r.push(t[l].map((u,d)=>fe(u,t[l+1][d],h)))}r.push(t.at(
-1));let a=[],s=[];r.forEach(([l,c,h],u)=>{for(let d=0;d<=10;d++){let p=Math.PI*d/10;if(a.push(Math.cos(p)*c,h-.1+Math.sin(p)*.13,l),u&&d){let m=u*11+
d;s.push(m-10-2,m-1,m,m-10-2,m,m-10-1)}}});let o=new Oe;o.setAttribute("position",new we(a,3)),o.setIndex(s),o.computeVertexNormals(),o.attributes.normal.
getY(Math.floor(10/2))<0&&(s.reverse(),o.setIndex(s),o.computeVertexNormals()),n.da(e,o,Fn,{ao:.9,su:1.05})}function ay({FO:n,FC:e,FL:t}){let i=K(-.35,
.1,20.4,Math.PI,0,0,.82),r=.03;e.da(i.clone().multiply(K(0,.1,0)),Ht(1.6,.34,2.4,26,12),Fn),e.da(i.clone().multiply(K(0,.3,0)),Ht(1.28,.14,2.02,24,8),
H("#aeb8c4")),r0(e,i.clone().multiply(K(0,0,0,r)),[[2.2,.62,.16],[3,.3,.3],[4.6,.2,.36],[8,.2,.3],[11,.3,.22],[13.4,.46,.16],[14.6,.44,.12],[15,.2,.1]]);
let a=K(27,0,32,.04);n.box(a,13.5,.1,3,H("#2b8f95"),{ao:.8,su:1.05}),n.box(a.clone().multiply(K(0,0,-1.35)),13.5,.11,.14,Xt),n.box(a.clone().multiply(
K(0,0,1.35)),13.5,.11,.14,Xt);let s=a.clone().multiply(K(.4,.12,0));for(let l=0;l<4;l++)e.box(s.clone().multiply(K(4.4,0,(l-1.5)*.33)),3,.13,.16,Fn);e.
box(s.clone().multiply(K(2.4,0,0)),1.4,.15,1.2,Fn),r0(e,s.clone().multiply(K(0,0,0,-Math.PI/2)),[[-1.8,.5,.1],[-1,.24,.12],[1,.17,.16],[4,.24,.12],[5.6,
.4,.1],[6.3,.36,.08],[6.6,.14,.06]]);let o=K(40.5,.52,31.9,-.1);t.da(o,new ke(.5,.5,5.4,22).rotateZ(Math.PI/2),Ud);for(let l of[1,-1])t.da(o.clone().multiply(
K(l*3.4,0,0)),new jr(.23,.9,5,12).rotateZ(Math.PI/2),H("#c8413c"))}function sy({W:n,S:e,FO:t,FL:i,metti:r}){let a=An[0],s=["#ff9fb8","#a9e2b3","#ffdc8\
f","#cdaef3","#ffb692"],o=oc.find(p=>p.lato<0);for(let p of oc)for(let m=0;m<(p===o?6:2);m++){let g=H(s[(m*2+(p===o?0:1))%5]);t.tornio(K(p.x,dt(p.x,p.
z)+m*.56,p.z,m),[[0,0],[.66,0],[.74,.1],[.72,.2],[.6,.22],[.62,.33],[.72,.35],[.74,.44],[.6,.55],[0,.57]],22,(f,v)=>v>.21&&v<.34?Xt:g,{ao:.85,su:1.08})}
t.cil(K(o.x,3.3,o.z),.06,.05,2.3,8,H("#e8c48a"));let l=new rt(1.7,1.05,14,1),c=l.attributes.position;for(let p=0;p<c.count;p++){let m=c.getX(p)+.85;c.
setXYZ(p,m,c.getY(p),Math.sin(m*3.4)*.13*m)}l.computeVertexNormals();let h=Rd();h.wrapS=h.wrapT=lr,h.repeat.set(1.5,.25),r(l,new Te({map:h,roughness:.85,
side:Ut})).position.set(o.x+.05,5.05,o.z);let d=r(new rt(1.5,a.w*2-.1).rotateX(-Math.PI/2),new Te({map:Rd(),roughness:.8,polygonOffset:!0,polygonOffsetFactor:-2}),
{ombra:!1});d.position.set(a.x,.04,a.z),d.rotation.y=-a.a,n.semafori=wd.map(p=>{let m=rn(p),g=dt(p.x,p.z);i.tornio(m,[[0,0],[.34,0],[.12,.16],[.12,.36],
[.42,.6],[.46,.78],[.36,.78],[0,.5]],18,fc),i.da(m,new At(.41,18,10,0,Sr,Math.PI*.28,Math.PI*.72).scale(1,1.15,1).translate(0,.86,0),Xt);let f=new ve(
new At(.31,18,12).scale(1,.7,1),new je({color:"#ffae2a"}));return f.position.set(p.x,g+1.2,p.z),e.add(f),f})}function oy({W:n,S:e,FO:t,FL:i,metti:r}){
let a=rn(ta,0,ta.r/1.77),s=rn(Zl),o=rn(bd,0,.95),l=rn(Sd),c=rn(ic,0,ic.r/3.3),h=rn(rc,0,rc.r/1.95),u=rn(nc,0,nc.r/1.38),d=rn(ac,0,ac.r/1.55),p=new nn(
{color:"#eaf6ff",transparent:!0,opacity:.2,roughness:.04,clearcoat:1,envMap:e.environment,envMapIntensity:1.5,depthWrite:!1}),m=(D,I,F,G)=>{let W=r(new Vt(
I.map(k=>new ae(...k)),34),F,G);return W.applyMatrix4(D),W};i.cil(a,1.62,1.62,2.5,30,H("#f0920c"),{ao:.55,su:1.35}),t.cil(a,1.77,1.77,.95,34,H("#fff4d\
c"),{y0:.75,tappo:!1}),t.cil(a,1.785,1.785,.13,34,H("#d98a10"),{y0:.86,tappo:!1}),t.cil(a,1.785,1.785,.13,34,H("#d98a10"),{y0:1.46,tappo:!1}),m(a,[[1.7,
0],[1.75,.2],[1.75,2.9],[1.5,3.3],[1.5,3.6]],p,{ombra:!1}).renderOrder=5;for(let D=0;D<6;D++)t.cil(a.clone().multiply(K(.5,2.6+D*.24,0,0,0,-.3)),.52-Math.
abs(D-2.5)*.06,.5-Math.abs(D-2.5)*.06,.15,16,H("#b97a3a"));t.cil(a.clone().multiply(K(.5,3.8,0,0,0,-.3)),.13,.13,4,10,H("#b97a3a"));let g=new Te({map:km(),
roughness:.55}),f=new Te({color:"#1f5fb8",roughness:.55});r(new pt(7.2,9.9,2.4),[f,f,f,f,g,g]).applyMatrix4(s.clone().multiply(K(0,4.95,0,-.16))),i.cil(
o,1.55,1.55,5.2,30,Xt),i.cil(o,1.55,.72,1.5,30,Xt,{y0:5.2}),m(o,[[1.68,0],[1.7,5.3],[.82,7],[.8,8.2],[.95,8.3]],p,{ombra:!1}).renderOrder=5,i.cil(o,.92,
.92,.4,22,H("#d8443e"),{y0:8.2});let x=()=>{let D=Cd(2.41);return D.center.set(.5,.5),D.rotation=Math.PI/2,new Te({map:D,roughness:.4})},y=x(),_=new Te(
{color:"#ff9a24",roughness:.4});r(new pt(2.9,7,2.9),[y,y,_,_,y,y]).applyMatrix4(l.clone().multiply(K(0,3.5,0,.5))),t.prisma(l.clone().multiply(K(0,7,0,
.5)),[[-1.45,0],[1.45,0],[.12,1.5],[.12,2.1],[-.12,2.1],[-.12,1.5]],2.9,H("#ffb347")),i.cil(l.clone().multiply(K(.35,7.6,.75,.5,.72)),.48,.48,.4,18,H(
"#0f7f66")),i.tornio(c,[[0,0],[2,0],[2.3,.16],[3.1,.5],[3.3,.62],[3.24,.7],[2.4,.36],[0,.34]],44,Xt),ht(9);for(let D=0;D<6;D++)t.da(c.clone().multiply(
K((te()-.5)*.3,.34+D*.42,(te()-.5)*.3)),new ke(2.05,2.05,.4,34).translate(0,.2,0),(I,F,G)=>Math.hypot(I,G)>2||F<.02?[.96,.78,.45]:[.8,.47,.17]);t.box(
c.clone().multiply(K(.2,2.86,.1,.5)),.9,.34,.9,H("#ffe680")),i.da(c.clone().multiply(K(0,2.84,0)),new ke(1.5,1.62,.1,26),H("#8a3d0c")),i.tornio(h,[[0,
0],[1.85,0],[1.95,.3],[1.5,3.2],[1.15,4.3],[1.2,4.5],[0,4.5]],34,(D,I)=>I>3.55&&I<3.95?Xt:H("#2b5db0"),{ao:.8}),i.tornio(h,[[1.2,4.5],[1,5],[.3,5.3],[
.16,5.5],[.3,5.8],[0,5.95]],26,H("#2b5db0")),i.da(h.clone().multiply(K(1.7,2.8,0)),new Ct(1.2,.2,10,22,Math.PI*1.1).rotateZ(-Math.PI*.55),Dd),i.da(h.clone().
multiply(K(-1.75,3.1,0,0,0,.85)),new ke(.22,.5,2.2,14),H("#2b5db0")),i.cil(u,1.05,1.2,2.5,26,H("#ff9d1f")),m(u,[[1.12,0],[1.38,3.5]],p,{ombra:!1}).renderOrder=
5,t.cil(u.clone().multiply(K(.5,1,0,0,0,-.28)),.1,.1,4.2,8,H("#ff5a78")),t.cil(d,.95,1.35,1.3,20,H("#e86a7e")),t.da(d.clone().multiply(K(0,1.35,0)),Ht(
1.55,1.05,1.55,22,14),(D,I,F)=>Math.sin(D*6+F*3)*Math.sin(F*7)>.8?[.12,.1,.3]:[.82,.52,.24]);let M=rn(sc,0,sc.r/2.6),S=(D,I,F)=>i.da(D,Ht(I,I*.96,I,22,
14),(G,W)=>F.map(k=>k*(.78+.3*(W/I*.5+.5))));i.tornio(M,[[0,0],[1.1,0],[1.2,.2],[1,.45],[1.9,.9],[2.6,1.9],[2.5,1.98],[1.8,1.05],[0,.7]],40,(D,I)=>I>1.55&&
I<1.75?Xt:fc,{ao:.8});for(let[D,I,F,G,W]of[[-1.05,1.95,.5,1.02,as],[1.1,1.95,.4,1.04,as],[0,1.95,-1,1,as],[.05,2.95,.1,1.04,as],[-.2,1.7,1.55,.8,H("#8\
fce4a")],[1.65,2,-.95,.72,H("#ffd23f")]])S(M.clone().multiply(K(D,I,F)),G,W);for(let[D,I,F,G]of[[.35,4,.1,.5],[-1,3,.55,2.4]])t.da(M.clone().multiply(
K(D,I,F,G,0,-.35)),Ht(.42,.05,.2,10,6),H("#3fa04c"));let T=new _t,R=new ze;R.da(null,Ht(.34,.26,.26,14,10),D=>Math.sin(D*19)>.1?[.09,.06,.05]:[1,.76,.12]);
let N=new ve(R.geo(),n.mat.opaco);N.castShadow=!0,T.add(N),n.ali=[1,-1].map(D=>{let I=new ve(new vt(.3,12).scale(1,.55,1),new je({color:"#ffffff",transparent:!0,
opacity:.6,side:Ut,depthWrite:!1}));return I.position.set(-.02,.24,D*.18),T.add(I),I}),e.add(T),n.ape=T}function ly({W:n,S:e}){let t=new Pe,i=new Te({
vertexColors:!0,roughness:.5}),{pezzi:r,orlo:a}=$m();es(n,r,pc,i,"#e3b06a");let s=["#d79a4e","#f0c98a","#b9702c"],o=[],l=[],c=lc,h=()=>te()*6.3;ht(61),
a.forEach((d,p)=>{if(p%2)return;let m=d.x+(te()-.5)*.5,g=d.z+(te()-.5)*.5;o.push({x:m,z:g,y:dt(m,g)+.05,rx:te()*3,ry:h(),s:.55+te()*.8,c:s[te()*3|0]})});
for(let d=0;d<240;d++){let p=c.x0+1+te()*(c.x1-c.x0-2),m=c.z0+1+te()*(c.z1-c.z0-2);o.push({x:p,z:m,y:dt(p,m)+.05,rx:te()*3,ry:h(),s:.5+te(),c:s[te()*3|
0]})}ql(n,pc.briciola(),i,o,!1);let u=Hi.r/3.5;for(let d=0;d<40;d++){let p=te()*Sr,m=Math.sqrt(te())*2.7*u;l.push({x:Hi.x+Math.cos(p)*m,z:Hi.z+Math.sin(
p)*m,y:2.47*u,rx:te()*.5,ry:h(),c:Ld[d%4],s:.95})}ql(n,pc.anello(),i,l),n.mobili={mirtillo:7,mandorla:n0};for(let d in n.mobili){let p=new cn(pc[d](),
i,n.mobili[d]);p.castShadow=p.receiveShadow=!0,p.frustumCulled=!1;for(let m=0;m<p.count;m++)p.setMatrixAt(m,t.makeScale(0,0,0)),p.setColorAt(m,new be(
"#fff"));e.add(p),n.mobili[d]=p}}var Nd=new Pe,cy=new ct,hy=new ct,uy=new Et,s0=new P,dy=new P(1,1,1),py=new be,fy={marmellata:["#b3122e",1.8],latte:["#fffdf6",1.2]},my={marmellata:["\
#c4142f",16,3.6],latte:["#ffffff",14,3.4],zucchero:["#ffe9bd",10,2.6]},o0={sfondo:"#f3dfc4",strada:"#ecc9b5",nebbia:{colore:"#f6dcb8",gara:[70,190],pano:[
90,230]},cielo:["#e6ecff","#d08a66"],riflessi:{fondo:"#7d6656",luci:[[0,6,-9,14,7,.4,"#fff4dc",7],[-9,5,-3,.4,6,8,"#ffd9a8",3],[9,4,0,.4,5,10,"#9fd8e8",
1.6],[0,9,0,6,.4,3,"#ffffff",3],[0,-4,0,20,.4,20,"#c98a68",1]]},immagine:{soglia:[1.15,2.6],bagliore:[.16,.2],esposizione:.86,vignetta:.5,colore:1.16},
ombre:{lato:24,su:22,giu:22,lontano:140,pano:1.4},freccia:"#18b7a6",luci:[{cielo:.95,sole:3.6,colore:"#ffc79a",da:[-36,24,-30],ambiente:.24,alba:1},{cielo:.95,
sole:3.5,colore:"#ffdfb8",da:[-27,31,-30],ambiente:.25,alba:.35},{cielo:.98,sole:3.2,colore:"#ffefd6",da:[-14,38,-26],ambiente:.26,alba:0},{cielo:1,sole:3,
colore:"#fff6e6",da:[-3,42,-20],ambiente:.27,alba:0}],pano:{largo:{centro:[24.9,16],raggio:46,quota:36,angolo:.1,oscilla:.12,guarda:[24.4,0,14.6],campo:40}},
costruisci:a0,tracce:{opaco:.34,colore:n=>{let e=fy[n.sup];e&&([n.tintaS,n.sporca]=e);let t=n.sporca||0;return n.sporca=Math.max(0,t-.05),t>0?n.tintaS:
n.deriva>.12&&n.speed>90?"#4a3430":null}},accendi(n,e){n.luci.cielo.color.set("#ffffff").lerp(py.set("#ffb98a"),e.alba*.75).multiplyScalar(1.15-e.alba*
.3)},prepara(n){let[e]=n.W.matAuto;e.color.setScalar(.88),e.envMapIntensity=.55,e.roughness=.34,n.W.contorno.uniforms.s.value=.0021,n.W.contornoForte.
uniforms.s.value=.0034},nuova(n){n.W.panePrima=n.W.apertaPrima=void 0},anima(n,e,t,i,r){var g,f;for(let v of n.vapore){let x=(v.f+i*.11)%1,y=v.f*9;v.s.
position.set(v.x+Math.sin(y+x*4)*(.5+x*.9)*v.k,v.y+x*6.5*v.k,v.z+Math.cos(y*1.7+x*3)*.7*v.k),v.s.scale.setScalar((1.6+x*3.4)*v.k),v.s.material.opacity=
.26*Math.sin(Math.PI*x)}Ym(n,e,i,r);let{volo:a,altra:s,inizio:o,fine:l}=n.pane,c=e.mossa??0,h=ge(c),u=Cn.h-.45;if(a.position.lerpVectors(o.p,l.p,h),a.
position.y+=Math.sin(Math.PI*c)*3.4,a.quaternion.slerpQuaternions(o.q,l.q,h),c>0&&c<1&&a.quaternion.multiply(hy.setFromAxisAngle(s0.set(1,0,0),-Math.PI*
2*ge(c))),s.position.y=u+(e.mossa==null?0:Math.max(0,Math.sin(Math.min(1,c*1.7)*Math.PI))*3),n.leva.position.y=e.mossa==null?1.6:fe(1.6,3.4,ge(c*6)),e.
mossa!=null&&n.panePrima===null&&r.schizzi(Cn.x-1,Cn.h+.4,Cn.z,18,"#e8b063",3,6),n.panePrima=e.mossa,e.aperta&&n.apertaPrima===!1){r.schizzi(l.p.x,.3,
l.p.z,26,"#fff3df",6,3);for(let v=0;v<9;v++){let x=v*.7;r.nuvola(l.p.x+Math.cos(x),.15,l.p.z+Math.sin(x),Math.cos(x)*3,Math.sin(x)*3,.3,.7)}Yl(n,l.p.x-
1,l.p.z)}n.apertaPrima=e.aperta,n.semafori.forEach((v,x)=>v.material.color.set(e.via==null?"#ffae2a":e.via===0?"#38e05c":e.via<=3-x?"#ff3a22":"#6d2a1c"));
let d={mirtillo:0,mandorla:0};for(let v of e.mobili){let x=n.mobili[v.tipo],y=d[v.tipo]++;if(y>=x.count)continue;if(v.attesa>0){x.setMatrixAt(y,Nd.makeScale(
0,0,0));continue}let _=v.tipo==="mirtillo",b=_?1:.6;x.setMatrixAt(y,Nd.compose(s0.set(v.x,(v.y??0)+(_?.3:.16),v.z),cy.setFromEuler(uy.set(v.gx*b,(v.giro||
0)+(v.gx+v.gz)*.2,v.gz*b)),dy.setScalar(_?1:1.12)))}for(let v in d){let x=n.mobili[v];for(let y=d[v];y<x.count;y++)x.setMatrixAt(y,Nd.makeScale(0,0,0));
x.instanceMatrix.needsUpdate=!0,x.instanceColor&&(x.instanceColor.needsUpdate=!0)}for(let v of e.cars){let x=r.corpi[v.id];if(!x)continue;n.ombreVolo??
(n.ombreVolo=[]);let y=(g=n.ombreVolo)[f=v.id]??(g[f]=(()=>{let M=new ve(new rt(1,1).rotateX(-Math.PI/2),new je({map:n.sfVolo??(n.sfVolo=Zm()),color:"\
#1a0804",transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3}));return M.renderOrder=3,n.S.add(M),M})()),_=v.c.onBridge?0:dt(v.rx,v.rz),
b=v.rh-_;if(y.visible=!v.via&&!v.cade&&b>.25&&(v.aria||v.sh>.25),y.visible&&(y.position.set(v.rx,_+(_r(v.rx,v.rz)?.2:.06),v.rz),y.rotation.y=-v.ra,y.scale.
set(1.35+b*.16,1,.95+b*.14),y.material.opacity=Re(.86-b*.14,.42,.8)),v.capriola){let M=2*Math.PI*ge(Re((v.volo*v.durataVolo-.06)/(v.durataVolo-.15),0,
1)),S=.26;x.rotation.z+=M,x.position.y+=S*(1-Math.cos(M)),x.position.x+=Math.cos(v.ra)*Math.sin(M)*S,x.position.z+=Math.sin(v.ra)*Math.sin(M)*S}if(v.parte&&
(v.parte=!1,r.schizzi(v.rx,.4,v.rz,v.id===e.io?16:8,"#ffd98a",3.4,3.4)),v.atterra){r.schizzi(v.rx,v.rh+.1,v.rz,8,"#e9c79a",4,2);for(let M=0;M<5;M++)r.
nuvola(v.rx+Math.cos(M*1.26)*.3,v.rh+.04,v.rz+Math.sin(M*1.26)*.3,Math.cos(M*1.26)*1.6,Math.sin(M*1.26)*1.6,.16,.5)}if(t>0&&v.id===e.io&&v.lama&&_r(v.
rx,v.rz)&&Math.random()<.5&&r.schizzi(v.rx,.2,v.rz,1,"#d01a34",1.2,4.4),v.sup!==v.supPrima){v.supPrima=v.sup;let M=my[v.sup];M&&r.schizzi(v.rx,v.rh+.15,
v.rz,M[1],M[0],M[2],M[2])}v.sup==="marmellata"&&t>0&&Math.random()<.3&&r.schizzi(v.rx,v.rh+.1,v.rz,1,"#c4142f",2,2.4)}let p=i*.9,m=n.ape;m.position.set(
ta.x+Math.cos(p)*2.6,4+Math.sin(i*2.3)*.5,ta.z+Math.sin(p)*2),m.rotation.set(0,-Math.atan2(Math.cos(p)*2,-Math.sin(p)*2.6),0),n.ali.forEach((v,x)=>v.rotation.
x=(x?1:-1)*(.5+.8*Math.sin(i*70)))}};var l0={T:Kl,terreno:eo,scena:o0,stato:i0,telecamera:{gradi:48,distanza:22,campo:31},prova:{da:{x:405,y:1170,a:0},stato:{latte:{x:16,z:25.4,a:0,rx:2.2,
rz:1.2,i:4,eta:2.6,livello:.8,avviso:2},zucchero:{x:38,z:23,a:0,rx:1.6,rz:.8,i:5,eta:1.6,livello:.5,avviso:1.2},mobili:[],molla:0}}};var Xi=globalThis.TTRBoxTrack,Rt=n=>n/45,ao=n=>({x:Rt(n.x),z:Rt(n.y)}),ia=Rt(94),Od=Kr(Xi.anchors.map(([n,e])=>[Rt(n),Rt(e),ia])),{P:ra,N:Tr}=Od,h0=n=>ra[Math.
round(n*Tr)%Tr],gy=(n,e)=>{let t=1e9;for(let i of ra)t=Math.min(t,(i.x-n)**2+(i.z-e)**2);return Math.sqrt(t)},$e={x0:Rt(181),x1:Rt(2419),z0:Rt(146),z1:Rt(
1454)},yn=.95,_n=.7,Ci=2.4,fi=4.6,Gn={x0:$e.x0-yn-Ci,x1:$e.x1+yn+Ci,z0:$e.z0-yn-fi,z1:$e.z1+yn+Ci},zt=Xi.pockets.map(n=>({id:n.id,ruolo:n.role,...ao(n),
r:Rt(n.r),sx:Math.sign(Rt(n.x)-($e.x0+$e.x1)/2|0),sz:n.y>800?1:-1})),[Rn,,ji]=zt,jn={z:$e.z0-yn-1.55,mezza:.55,fondo:.27,da:Rn.x,a:ji.x},ss=Xi.balls.filter(
n=>![9,10,11].includes(n.n)).map(n=>({...ao(n),r:Rt(n.r),n:n.n})),aa=Xi.cues.map(n=>({...ao(n),a:n.a,lungo:Rt(n.len),grosso:Rt(n.w)/2,fine:Rt(n.w)*.21,
salto:n.jump})),qi=Xi.rack.vertices.map(n=>ao(Xi.propWorld(Xi.rack,...n))),gc=Rt(Xi.rack.w),sa=Xi.chalks.map(n=>({...ao(n),a:n.a,lato:Rt(n.w)})),Bd=(n,e,t)=>{
let i=e-n.x,r=t-n.z,a=Math.cos(n.a),s=Math.sin(n.a);return{u:i*a+r*s,v:-i*s+r*a}},mc=Math.SQRT1_2,c0=Rt(48),Wi={stecca:.7,tocco:1.25,cade:1.42,fine:1.5,
torna:2.35,n:15,biglia:{x:Rn.x-mc*c0,z:Rn.z+mc*c0},bianca:{x:Rt(2050),z:Rt(400)}};Wi.arrivo={x:Wi.biglia.x-mc*Rt(80),z:Wi.biglia.z+mc*Rt(80)};var Pn={
x:20,z:Rt(1160),r:.53,quante:12,spessa:.17,crolla:.6};function vc(n,e){let t=aa[1],{u:i,v:r}=Bd(t,n,e),a=t.lungo/2-Rt(175);return i<a||i>t.lungo/2||Math.
abs(r)>.55?0:2*fe(t.fine,t.grosso,(t.lungo/2-i)/t.lungo)*ge((.55-Math.abs(r))/.4)}for(let n of ra)n.h=0;var so=[1,-1].map(n=>ra.map(e=>{let t=e.x+e.nx*
ia*n,i=e.z+e.nz*ia*n,r=t>$e.x0+.5&&t<$e.x1-.5&&i>$e.z0+.5&&i<$e.z1-.5&&gy(t,i)>ia-.03;return{x:t,z:i,p:e,t:e.i/Tr,s:n,libero:r}})),u0=(n,e,t=0)=>n>$e.
x0+t&&n<$e.x1-t&&e>$e.z0+t&&e<$e.z1-t,d0=(n,e,t)=>zt.some(i=>Math.hypot(i.x-n,i.z-e)<i.r+t);var Fd={x0:$e.x0-1.5,x1:$e.x1+1.5,z0:$e.z0-1.5,z1:$e.z1+1.5},vy=["#fbf4e2","#f0b81f","#2268d8","#e0342c","#7a45c4","#f07a1c","#1f9a4c","#97262f","#151\
51d","#f0b81f","#2268d8","#e0342c","#9a49c2","#f07a1c","#1f9a4c","#a3203a"],p0=()=>Ze(2048,1240,(n,e,t)=>{let i=Fd,r=e/(i.x1-i.x0),a=t/(i.z1-i.z0),s=m=>(m-
i.x0)*r,o=m=>(m-i.z0)*a,l=6.2832;ht(5),n.fillStyle="#19745e",n.fillRect(0,0,e,t);for(let[m,g,f]of[[13,17.8,15],[28.9,17.8,16],[44.8,17.8,15]]){let v=n.
createRadialGradient(s(m),o(g),0,s(m),o(g),f*r);v.addColorStop(0,"rgba(120,235,190,.34)"),v.addColorStop(.5,"rgba(90,205,165,.2)"),v.addColorStop(1,"r\
gba(60,160,130,0)"),n.fillStyle=v,n.fillRect(0,0,e,t)}n.lineJoin=n.lineCap="round";for(let m=0;m<6;m++)n.strokeStyle="rgba(190,255,222,.042)",n.lineWidth=
(ia*2+.3-m*.16)*r,n.beginPath(),ra.forEach((g,f)=>f?n.lineTo(s(g.x),o(g.z)):n.moveTo(s(g.x),o(g.z))),n.closePath(),n.stroke();for(let m=0;m<900;m++){let g=te()*
e,f=te()*t,v=20+te()*90;n.strokeStyle=te()>.5?"rgba(255,255,255,.018)":"rgba(0,30,24,.03)",n.lineWidth=1+te()*3,n.beginPath(),n.moveTo(g,f),n.lineTo(g+
v,f+(te()-.5)*5),n.stroke()}for(let m=0;m<26;m++){let g=te()*Tr|0,f=30+te()*70,v=(te()-.5)*2.2,x=te()*6;n.strokeStyle=`rgba(6,40,34,${.05+te()*.06})`,
n.lineWidth=.1*r;for(let y of[-.2,.2]){n.beginPath();let _=!1;for(let b=0;b<f;b++){let M=ra[(g+b)%Tr],S=v+y+Math.sin(b/f*3+x)*.5;if(Math.abs(M.k)>.3){
_=!1;continue}n[_?"lineTo":"moveTo"](s(M.x+M.nx*S),o(M.z+M.nz*S)),_=!0}n.stroke()}}let c=(m,g,f,v)=>{let x=n.createRadialGradient(s(m),o(g),0,s(m),o(g),
f*r);x.addColorStop(0,v[0]),x.addColorStop(1,v[1]),n.fillStyle=x,n.fillRect(s(m)-f*r,o(g)-f*r,f*r*2,f*r*2)};for(let m of sa)for(let g=0;g<5;g++)c(m.x+
(te()-.5)*2.6,m.z+(te()-.5)*2.6,.6+te()*.9,["rgba(150,205,255,.16)","rgba(150,205,255,0)"]);for(let[m,g,f,v]of[[$e.x0,0,1,0],[$e.x1,0,-1,0],[0,$e.z0,0,
1],[0,$e.z1,0,-1]]){let y=n.createLinearGradient(s(m),o(g),s(m+f*1.5),o(g+v*1.5));y.addColorStop(0,"rgba(0,26,24,.62)"),y.addColorStop(.35,"rgba(0,26,\
24,.26)"),y.addColorStop(1,"rgba(0,26,24,0)"),n.fillStyle=y,f?n.fillRect(s(Math.min(m,m+f*1.5)),0,1.5*r,t):n.fillRect(0,o(Math.min(g,g+v*1.5)),e,1.5*a)}
for(let m of ss)c(m.x,m.z+.08,m.r*1.25,["rgba(0,24,22,.75)","rgba(0,24,22,0)"]);let h=(m,g,f)=>{for(let v=0;v<6;v++)n.strokeStyle="rgba(0,24,22,.13)",
n.lineWidth=(f+.5-v*.09)*r,n.beginPath(),n.moveTo(s(m.x),o(m.z)),n.lineTo(s(g.x),o(g.z)),n.stroke()};qi.forEach((m,g)=>h(m,qi[(g+1)%3],gc));for(let m of aa){
let g=Math.cos(m.a)*m.lungo/2,f=Math.sin(m.a)*m.lungo/2;h({x:m.x-g,z:m.z-f},{x:m.x+g,z:m.z+f},m.grosso)}for(let m of sa){n.save(),n.translate(s(m.x),o(
m.z)),n.rotate(m.a);for(let g=0;g<6;g++){let f=(m.lato+.6-g*.1)*r;n.fillStyle="rgba(0,24,22,.13)",n.fillRect(-f/2,-f/2,f,f)}n.restore()}for(let m of so){
let g=m.findIndex(v=>!v.libero);g=Math.max(0,g);let f=m.map((v,x)=>m[(x+g)%Tr]);for(let[v,x]of[[.15,"rgba(214,255,226,.2)"],[.085,"rgba(244,255,236,.8\
6)"]]){n.strokeStyle=x,n.lineWidth=v*r,n.lineCap="butt",n.setLineDash([.52*r,.42*r]);let y=!1;n.beginPath();for(let _ of f){if(!_.libero){y=!1;continue}
n[y?"lineTo":"moveTo"](s(_.x),o(_.z)),y=!0}n.stroke()}}n.setLineDash([]);for(let m=0;m<2600;m++){let g=so[m%2],f=g[te()*Tr|0];f.libero&&(n.fillStyle=te()>
.45?"rgba(33,120,98,.5)":"rgba(235,255,235,.3)",n.beginPath(),n.arc(s(f.x)+(te()-.5)*7,o(f.z)+(te()-.5)*7,.5+te()*1.5,0,l),n.fill())}let u=h0(0),d=10,
p=ia*2/d;n.save(),n.translate(s(u.x),o(u.z)),n.rotate(u.a);for(let m=0;m<3;m++)for(let g=0;g<d;g++)n.fillStyle=(m+g)%2?"rgba(12,44,40,.9)":"rgba(250,2\
47,226,.94)",n.fillRect((m-1.5)*p*r,(g-d/2)*p*r,p*r+.5,p*r+.5);n.restore();for(let m of zt)c(m.x,m.z,2.1,["rgba(0,18,18,.55)","rgba(0,18,18,0)"])}),f0=()=>Ze(
256,256,n=>{ht(19);let e=n.createImageData(256,256);for(let t=0;t<65536;t++){let i=t%256,r=t>>8,a=128+((i+r)%4?0:30)-((i-r+512)%6?0:26)+(te()+te()-1)*
70;e.data.set([a,a,a,255],t*4)}n.putImageData(e,0,0)},{rep:!0,srgb:!1}),m0=()=>Ze(1024,256,n=>{ht(33);let e=n.createLinearGradient(0,0,0,256);e.addColorStop(
0,"#8a3a1e"),e.addColorStop(.5,"#6c2712"),e.addColorStop(1,"#84361b"),n.fillStyle=e,n.fillRect(0,0,1024,256);for(let t=0;t<150;t++){let i=te()*256,r=.8+
te()*7,a=te()*6,s=4+te()*12;n.fillStyle=te()>.42?`rgba(44,10,6,${.05+te()*.11})`:`rgba(255,160,92,${.03+te()*.055})`,n.beginPath();for(let o=0;o<=1024;o+=
32)n.lineTo(o,i+Math.sin(o/1024*6.2832+a)*s);for(let o=1024;o>=0;o-=32)n.lineTo(o,i+r+Math.sin(o/1024*6.2832+a)*s);n.fill()}},{rep:!0}),g0=()=>Ze(1024,
1024,n=>{for(let e=0;e<16;e++){let t=e%4*256,i=(e>>2)*256,r=vy[e];if(n.save(),n.beginPath(),n.rect(t,i,256,256),n.clip(),n.fillStyle=e>8?"#fbf4e2":r,n.
fillRect(t,i,256,256),e>8&&(n.fillStyle=r,n.fillRect(t,i+72,256,112)),e)for(let a of[64,192])n.save(),n.translate(t+a,i+128),n.scale(1,2),n.fillStyle=
"#fbf4e2",n.beginPath(),n.arc(0,0,21,0,6.3),n.fill(),n.fillStyle="#14141c",n.font="900 "+(e>9?23:28)+'px "Arial Black",system-ui,sans-serif',n.textAlign=
"center",n.textBaseline="middle",n.fillText(e,0,1),(e===6||e===9)&&n.fillRect(-7,11,14,2.4),n.restore();else for(let a of[64,192])n.fillStyle="#d8392f",
n.beginPath(),n.ellipse(t+a,i+128,5,10,0,0,6.3),n.fill();n.restore()}}),v0=()=>Ze(256,256,n=>{n.fillStyle="#3a1c3e",n.fillRect(0,0,256,256);for(let[e,
t]of[[0,0],[128,128],[256,0],[0,256],[256,256]])for(let[i,r]of[[118,"#472549"],[86,"#56294d"],[54,"#7a3a4a"],[24,"#c07a3c"]])n.fillStyle=r,n.beginPath(),
n.moveTo(e,t-i),n.lineTo(e+i,t),n.lineTo(e,t+i),n.lineTo(e-i,t),n.fill();ht(8);for(let e=0;e<5e3;e++)n.fillStyle=te()>.5?"rgba(255,255,255,.035)":"rgb\
a(0,0,0,.09)",n.fillRect(te()*256,te()*256,2,2)},{rep:!0}),x0=()=>Ze(256,8,n=>{let e=n.createLinearGradient(0,0,256,0);e.addColorStop(0,"rgba(255,255,\
255,0)"),e.addColorStop(.06,"rgba(255,255,255,.9)"),e.addColorStop(.3,"rgba(255,255,255,.4)"),e.addColorStop(.7,"rgba(255,255,255,.07)"),e.addColorStop(
1,"rgba(255,255,255,0)"),n.fillStyle=e,n.fillRect(0,0,256,8)},{rep:!0,srgb:!1});var Mn=H("#d9a441"),Dt=40/45,Hd=new P,Xd=new ct,xy=-.84,kd=Math.PI*2;function Wd(n,e,t,i,r){let a=h=>fe(i,r,h),s=t,o=[[0,.7],[.004,1],[.03,1.02],[.27,
1.02],[.275,1.05],[.3,1.05],[.305,1],[.955,1],[.956,1.04],[.985,1.02],[.986,.98],[.997,.9],[1,.4]],l=[];for(let h=0;h<o.length-1;h++)if(l.push(o[h]),o[h+
1][0]-o[h][0]>.1)for(let u=1;u<6;u++)l.push([fe(o[h][0],o[h+1][0],u/6),o[h][1]]);l.push(o.at(-1));let c=new Vt(l.map(([h,u])=>new ae(Math.max(.001,a(h)*
u),h*s)),20).rotateZ(-Math.PI/2).translate(-s/2,0,0);n.da(e,c,(h,u,d)=>{let p=h/s+.5,m=Math.atan2(d,u),g=.94+.1*Math.sin(p*60+m*2)*Math.sin(p*19);return p<
.03?[.05,.045,.06]:p<.272?Math.sin(p*s*34)>0?[.16,.07,.1]:[.09,.04,.07]:p<.303?Mn:p<.42&&Math.abs(Math.sin(m*2+.6))>(p-.3)*7.4?[.24,.06,.035]:p<.955?[
.93*g,.66*g,.34*g]:p<.986?[1,.97,.88]:[.13,.38,.74]})}function _0(n,e=30){let t=new At(Dt,e,Math.round(e*.66)),i=t.attributes.uv;for(let r=0;r<i.count;r++)
i.setXY(r,(n%4+.004+i.getX(r)*.992)/4,1-((n>>2)+1-(.008+i.getY(r)*.984))/4);return t}var Vd=n=>Xd.setFromEuler(new Et(xy+Math.sin(n*7)*.16,Math.sin(n*
5)*.4,Math.sin(n*3)*.3,"YXZ"));function yy(n){let e=[],t=[],i=[],r=[];for(let[s,o]of n){let l=e.length/3,c=s.clone().applyMatrix4(o);e.push(...c.attributes.
position.array),t.push(...c.attributes.normal.array),i.push(...c.attributes.uv.array);for(let h of c.index.array)r.push(h+l)}let a=new Oe;return a.setAttribute(
"position",new we(e,3)),a.setAttribute("normal",new we(t,3)),a.setAttribute("uv",new we(i,2)),a.setIndex(r),a}var _y=()=>{let n=new It([[-.3,.62],[.02,
.62],[.44,0],[.02,-.62],[-.3,-.62],[.12,0]].map(e=>new ae(...e)));return new oi(n).rotateX(-Math.PI/2)},My=(n,e)=>{let t=new ze,i=H(n),r=H(e),a=28,s=Pn.
spessa/2,o=Pn.r,l=(c,h,u)=>[Math.cos(h/a*kd)*c,u,Math.sin(h/a*kd)*c];for(let c=0;c<a;c++){let h=c%4<2?i:r;t.quad(l(o,c+1,-s),l(o,c,-s),l(o,c,s),l(o,c+
1,s),h.map(u=>u*.82),h);for(let[u,d,p]of[[1,.68,h],[.68,.55,r],[.55,0,i]])t.quad(l(u*o,c+1,s),l(u*o,c,s),l(d*o,c,s),l(d*o,c+1,s),p),t.quad(l(u*o,c,-s),
l(u*o,c+1,-s),l(d*o,c+1,-s),l(d*o,c,-s),p)}return t.geo()};function M0(n){let{S:e}=n,t=new Te({map:g0(),roughness:.1,metalness:.02,envMapIntensity:.75}),
i=new Pe,r=new P(1,1,1);n.metti(yy(ss.map(g=>[_0(g.n,34),i.compose(Hd.set(g.x,Dt,g.z),Vd(g.n),r).clone()])),t);let a=new je({map:n.sfTondo,color:"#002\
01c",transparent:!0,opacity:.75,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),s=new rt(Dt*2.9,Dt*2.9).rotateX(-Math.PI/2),o=g=>{let f=new ve(
_0(g),t),v=new ve(s,a);return f.castShadow=f.receiveShadow=!0,v.renderOrder=1,e.add(f,v),f.quaternion.copy(Vd(g)),f.visible=v.visible=!1,{m:f,o:v,n:g,
x:null,z:null}},l=new ze;Wd(l,K(-8.5,0,0),17,.37,.15);let c=new ve(l.geo(),n.mat.lucido);c.castShadow=!0,c.visible=!1,c.rotation.order="YXZ",e.add(c);
let h=(g,f,v,x,y,_)=>_.map(b=>{let M=new ve(_y(),new je({color:y,transparent:!0,opacity:.3,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));return M.
position.set(g.x+f*b,.03,g.z+v*b),M.rotation.y=-x,M.renderOrder=2,e.add(M),M}),u=Math.SQRT1_2,d=[.497,.868],p=new Te({vertexColors:!0,roughness:.66}),
m=[["#d92b2b","#fff7ea"],["#2a63d6","#fff7ea"],["#fff7ea","#d92b2b"]].map(g=>{let f=new cn(My(...g),p,Math.ceil(Pn.quante/3));return f.castShadow=f.receiveShadow=
!0,f.frustumCulled=!1,e.add(f),f});n.mosse={fiches:m,biglie:new Map,nuova:o,stecca:c,porta:o(Wi.n),bianca:o(0),chiama:o(0),tiro:null,oro:h(Rn,-u,u,-Math.
PI/4,"#ffd257",[2.45,1.72]),azzurro:h(ji,...d,Math.atan2(d[1],d[0]),"#5fe0ff",[1.72,2.45])}}function Yi(n,e,t,i,r=1,a=1){let{m:s,o}=n;if(n.x!=null&&a){
let l=e-n.x,c=i-n.z,h=Math.hypot(l,c);h>1e-5&&h<2&&s.quaternion.premultiply(Xd.setFromAxisAngle(Hd.set(c/h,0,-l/h),h/Dt*a))}n.x=e,n.z=i,s.visible=r>.01,
s.position.set(e,t,i),s.scale.setScalar(Math.max(.001,r)),o.visible=s.visible&&t>.3&&t<Dt+2.5,o.position.set(e,.016,i),o.scale.setScalar(r*(1+(t-Dt)*.12))}
var oo=n=>{n.m.visible=n.o.visible=!1,n.x=null};function Gd(n,e,t,i,r,a,s,o){if(n.visible=s>-o&&s<.7,!n.visible)return;let l=s<0?8*(1-ge((s+o)/Math.min(
.38,o*.55))):9*ge((s-.14)/.5),c=s<-.2?.55-.3*Math.cos((s+.2)*kd/.46)+.3:s<0?1.15*(1-((s+.2)/.2)**3):-.55*ge(s/.1),h=Dt+c;n.rotation.set(0,-r,-a),n.position.
set(e-Math.cos(r)*Math.cos(a)*h,t+Math.sin(a)*h+l,i-Math.sin(r)*Math.cos(a)*h)}function b0(n,e,t,i,r){let a=n.mosse,{stecca:s}=a;s.visible=!1,Ay(n,e,r);
for(let x of e.biglie){let y=a.biglie.get(x.n);y||a.biglie.set(x.n,y=a.nuova(x.n)),x.via?oo(y):Yi(y,x.x,Dt+x.y,x.z)}let o=e.tiro;o?a.tiro={...o,via:0}:
a.tiro&&(a.tiro.via+=t,a.tiro.via>.45&&(a.tiro=null));let l=a.tiro;if(l){let x=Math.cos(l.a),y=Math.sin(l.a),_=l.colpita?1.78+.27*ge(l.eta/.3):fe(4.78,
1.78,Re((l.eta-1.25)/.55,0,1)),b=l.colpita?1:Re(l.eta/.28,0,1),M=l.colpita?Re((l.eta-.16)/.4,0,1):Re(l.via/.3,0,1),S=Dt+3*(1-b*(2-b))+1.5*Math.sin(M*1.6);
M>=1?oo(a.chiama):Yi(a.chiama,l.x-x*_,S,l.z-y*_,(.3+.7*b)*(1-M*M)),!l.colpita&&M===0?Gd(s,l.x-x*4.78,Dt,l.z-y*4.78,l.a,.15,l.eta-1.25,1.25):l.colpita&&
Gd(s,l.x-x*4.78,Dt,l.z-y*4.78,l.a,.15,l.eta+.55,1.25),l.colpita&&!l.botto&&(l.botto=!0,r.schizzi(l.x-x*.9,Dt,l.z-y*.9,8,"#dff3ff",2.4,2)),o&&(o.botto=
l.botto)}else oo(a.chiama);let c=Wi,h=e.colpo,u=c.biglia,d=c.bianca,p=c.arrivo,m=Math.atan2(p.z-d.z,p.x-d.x);if(h==null)Yi(a.bianca,d.x,Dt,d.z),Yi(a.porta,
u.x,Dt,u.z);else{if(Gd(s,d.x,Dt,d.z,m,.5,h-c.stecca,c.stecca),h<c.stecca||h>c.torna)Yi(a.bianca,d.x,Dt,d.z);else if(h<c.tocco){let x=(h-c.stecca)/(c.tocco-
c.stecca);Yi(a.bianca,fe(d.x,p.x,x),Dt+7.6*x*(1-x),fe(d.z,p.z,x),1,1.4)}else{let x=(h-c.tocco)/(c.torna-c.tocco),y=1-(1-x)**1.7,_=x<.62?5.4*(x/.62)*(1-
x/.62):1.6*((x-.62)/.38)*(1-(x-.62)/.38);Yi(a.bianca,fe(p.x,d.x,y),Dt+_,fe(p.z,d.z,y),1,1.3)}if(h<c.tocco)Yi(a.porta,u.x,Dt,u.z);else if(h<c.cade+.5){
let x=Re((h-c.tocco)/(c.cade-c.tocco),0,1),y=Math.max(0,h-c.cade+.06);Yi(a.porta,fe(u.x,Rn.x,x),Dt-.5*x*x-13*y*y,fe(u.z,Rn.z,x))}else oo(a.porta);if(h>=
c.tocco&&!(a.fatto>=1)&&(a.fatto=1,r.schizzi((u.x+p.x)/2,Dt,(u.z+p.z)/2,14,"#e8f6ff",3,3)),h>=c.cade&&!(a.fatto>=2)){a.fatto=2,r.schizzi(Rn.x,.3,Rn.z,
26,"#ffd257",3.4,5,1.4);for(let x=0;x<8;x++)r.nuvola(Rn.x+Math.cos(x*.8),.1,Rn.z+Math.sin(x*.8),Math.cos(x*.8)*2,Math.sin(x*.8)*2,.2,.6)}}let g=e.aperta?
1:0;a.acceso=fe(a.acceso??g,g,1-Math.exp(-t*5));let f=a.acceso,v=x=>.62+.38*Math.sin(i*5-x*1.3);a.oro.forEach((x,y)=>{x.material.opacity=fe(.26,.95,f)*
fe(1,v(y),f)}),a.azzurro.forEach((x,y)=>{x.material.opacity=fe(.26,.9,f)*fe(1,v(y),f)}),n.anelli.A.emissiveIntensity=fe(.12,1.15+.35*Math.sin(i*5),f),
n.anelli.C.emissiveIntensity=fe(.12,1.05+.3*Math.sin(i*5-2),f),n.scia.opacity=.75*f,n.scia.map.offset.x=i*1.1%1}var by=new Pe,Sy=new ct,Ty=new P(1,1,1),
wy=new P(0,1,0),Ey=new P;function Ay(n,e,t){let i=n.mosse.fiches;for(let r of e.fiches)i[r.i%3].setMatrixAt(r.i/3|0,by.compose(Hd.set(r.x,r.y,r.z),Xd.
setFromAxisAngle(Ey.set(Math.cos(r.asse),0,Math.sin(r.asse)),r.tilt).multiply(Sy.setFromAxisAngle(wy,r.giro)),Ty));for(let r of i)r.visible=e.fiches.length>
0,r.instanceMatrix.needsUpdate=!0;e.crollo>=Pn.crolla&&!n.mosse.crollata&&(n.mosse.crollata=!0,t.schizzi(Pn.x,1,Pn.z,14,"#fff7ea",3,3))}function S0(n){
let e=n.mosse;e.tiro=null,e.fatto=0,e.acceso=null,e.crollata=!1;for(let t of[...e.biglie.values(),e.porta,e.bianca,e.chiama])oo(t),t.m.quaternion.copy(
Vd(t.n))}var Ry=globalThis.TTRBoxTrack,Py=["#e8b23a","#d8453c","#3d8fd1","#e9e4d8"],Iy=[...Ry.balls.filter(n=>[9,10,11].includes(n.n)).map(n=>({x:n.x/45,z:n.y/
45})),Wi.biglia,Wi.bianca],zy=(n,e)=>!u0(n,e,.4)||d0(n,e,.75)||[...ss,...Iy].some(t=>Math.hypot(t.x-n,t.z-e)<1.35)||sa.some(t=>Math.hypot(t.x-n,t.z-e)<
t.lato*.72+.35)||aa.some(t=>{let{u:i,v:r}=Bd(t,n,e);return Math.abs(r)<.8&&Math.abs(i)<t.lungo/2+.5})||qi.some((t,i)=>{let r=qi[(i+1)%3],a=r.x-t.x,s=r.
z-t.z,o=Math.max(0,Math.min(1,((n-t.x)*a+(e-t.z)*s)/(a*a+s*s)));return Math.hypot(t.x+a*o-n,t.z+s*o-e)<.75}),T0=["tappo","nocciolina","tappo","dado"];
function w0(){let n=vr(23),e=0,t=rs(so.flatMap(i=>i.filter(r=>r.libero)),(i,r)=>{if(zy(i.x,i.z))return null;let a=n(),s=n(),o=Math.abs(i.p.k)>.14,l=r%
5===3,c=l?T0[e++%T0.length]:o?r%2?"rossa":"bianca":r%2?"blu":"bianca",h={tipo:c,fiche:!l,porta:!1,ry:a*6.3,s:1+s*.06,alza:0};return c==="tappo"?Object.
assign(h,{c:Py[e%4],rx:s*.12-.06}):c==="nocciolina"?Object.assign(h,{alza:.12,k:.9+s*.2}):c==="dado"&&Object.assign(h,{alza:.14,c:e%8?"#fff6ea":"#ff56\
48"}),h});for(let i of t)i.y=i.alza;return{pezzi:t}}var ls=Math.PI*2,E0=H("#4a2016"),xc=H("#fbf1da"),iS=H("#141018"),rS=H("#b9c0cc"),A0=H("#2aa07c"),jd=-22,Yd=(n,e,t,i=12,r=8)=>new At(1,i,r).scale(n,e,t),
C0=n=>[n,n,n],qd=(n,e)=>()=>{let t=new ze,i=H(n),r=H(e),a=24,s=.1,o=(l,c,h)=>[Math.cos(c/a*ls)*l,h,Math.sin(c/a*ls)*l];for(let l=0;l<a;l++){let c=l%4<
2?i:r;t.quad(o(.31,l+1,0),o(.31,l,0),o(.3,l,s),o(.3,l+1,s),c.map(h=>h*.7),c);for(let[h,u,d]of[[.3,.205,c],[.205,.165,r],[.165,0,i]])t.quad(o(h,l+1,s),
o(h,l,s),o(u,l,s),o(u,l+1,s),d)}return t.geo()},Ly={rossa:qd("#d92b2b","#fff7ea"),bianca:qd("#fff7ea","#d92b2b"),blu:qd("#2a63d6","#fff7ea"),tappo:()=>{
let n=new ze,e=42,t=new ke(.25,.32,.14,e,1,!0).translate(0,.07,0),i=t.attributes.position;for(let r=0;r<i.count;r++)if(i.getY(r)<.05){let a=r%2?.9:1.05;
i.setX(r,i.getX(r)*a),i.setZ(r,i.getZ(r)*a)}return t.computeVertexNormals(),n.da(null,t,[1,1,1],{ao:.7}),n.da(null,new At(.7,e,4,0,ls,0,.366).translate(
0,-.513,0),(r,a,s)=>Math.hypot(r,s)>.15&&Math.hypot(r,s)<.185?C0(1.5):C0(1)),n.geo()},nocciolina:()=>{let n=new ze,e=(t,i,r)=>{let a=.8+.3*Math.abs(Math.
sin(t*22)*Math.sin(r*24+1));return[.86*a,.62*a,.34*a]};for(let[t,i]of[[-.13,.15],[.14,.135]])n.da(K(t,i-.13,0),Yd(i*1.15,i,i,12,9),e);return n.da(null,
Yd(.13,.1,.1),e),n.geo()},dado:()=>{let n=new ze,e=.14,t=[.13,.05,.04];n.da(null,new pt(.28,.28,.28),[1,1,1],{ao:.82});let i=(r,a)=>{for(let[s,o]of a)
n.da(r.clone().multiply(K(s*.08,e+.002,o*.08)),new vt(.032,8).rotateX(-Math.PI/2),t)};return i(K(),[[-1,-1],[1,1],[0,0],[-1,1],[1,-1]]),i(K(0,0,0,0,Math.
PI/2),[[-1,-1],[1,1],[0,0]]),i(K(0,0,0,0,-Math.PI/2),[[-1,1],[1,-1],[1,1],[-1,-1]]),i(K(0,0,0,0,0,Math.PI/2),[[-1,1],[1,-1]]),i(K(0,0,0,0,0,-Math.PI/2),
[[0,0]]),n.geo()}};function R0(n){n.mat.cromo.envMapIntensity=1,n.mat.cromo.roughness=.24;let e={W:n,S:n.S,FO:n.FO,FL:n.FL,FC:n.FC,FN:n.FN,metti:n.metti};
Uy(e),Ny(e),By(e),Fy(e),Gy(e),ky(e),Vy(e),M0(n),es(n,w0().pezzi,Ly,new Te({vertexColors:!0,roughness:.42}),"#f4e3b8")}function Uy({W:n,metti:e}){let t=Fd,
i=new It([[t.x0,t.z0],[t.x1,t.z0],[t.x1,t.z1],[t.x0,t.z1]].map(([c,h])=>new ae(c,-h)));for(let c of zt){let h=new ki;h.absarc(c.x,-c.z,c.r+.02,0,ls,!0),
i.holes.push(h)}let r=new oi(i,40).rotateX(-Math.PI/2),a=r.attributes.position,s=r.attributes.uv;for(let c=0;c<a.count;c++)s.setXY(c,(a.getX(c)-t.x0)/
(t.x1-t.x0),1-(a.getZ(c)-t.z0)/(t.z1-t.z0));let o=new Te({map:p0(),roughness:.94}),l={trama:{value:f0()}};o.onBeforeCompile=c=>{Object.assign(c.uniforms,
l),c.vertexShader=`varying vec2 vXZ;
`+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vXZ=position.xz;`),c.fragmentShader=`varying vec2 vXZ;uniform sampler2D trama;
`+c.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
  {float a=texture2D(trama,vXZ*.62).r,b=texture2D(trama,vXZ*.11).g;diffuseColor.rgb*=.80+.26*a+.14*b;}`)},e(r,o,{ombra:!1})}var Dy=[[zt[2].x,zt[1].x,(n,e)=>[
n,$e.z0-e],fi],[zt[1].x,zt[0].x,(n,e)=>[n,$e.z0-e],fi],[zt[3].x,zt[4].x,(n,e)=>[n,$e.z1+e],Ci],[zt[4].x,zt[5].x,(n,e)=>[n,$e.z1+e],Ci],[zt[2].z,zt[3].
z,(n,e)=>[$e.x0-e,n],Ci],[zt[0].z,zt[5].z,(n,e)=>[$e.x1+e,n],Ci]],os=1.75,oa=2.3;function Ny({W:n,FO:e,FL:t,FC:i,metti:r}){let a=[],s=[],o=[],l=[],c=(v,x,y,_)=>{
let b=0;for(let M=1;M<v.length;M++){let[S,T,R]=v[M-1],[N,D,I]=v[M],F=Math.hypot(N-S,D-T),G=(O,A,B)=>{let[j,se]=_(O,A);return[j,B,se]},W=G(x,S,T),k=G(y,
S,T),J=G(y,N,D),X=G(x,N,D),he=[k[0]-W[0],0,k[2]-W[2]],ne=[X[0]-W[0],X[1]-W[1],X[2]-W[2]],q=[he[1]*ne[2]-he[2]*ne[1],he[2]*ne[0]-he[0]*ne[2],he[0]*ne[1]-
he[1]*ne[0]],V=Math.hypot(...q);q=q.map(O=>O/V);let Q=_(0,1),ue=_(0,0),ce=Q[0]-ue[0],C=Q[1]-ue[1],E=-(D-T)/F,w=(N-S)/F,L=q[0]*ce*E+q[1]*w+q[2]*C*E>0,U=[
[W,x,b,R],[k,y,b,R],[J,y,b+F,I],[X,x,b+F,I]];for(let O of L?[0,1,2,0,2,3]:[0,2,1,0,3,2]){let[A,B,j,se]=U[O];a.push(...A),s.push(...L?q:q.map(Y=>-Y)),o.
push(B/9,j/2.6),l.push(se,se,se)}b+=F}},h=yn,u=_n,d=v=>[[h,.3,.5],[h,u-.1,.9],[h+.08,u,1],[h+v-.1,u,1],[h+v,u-.1,.95],[h+v,-.5,.6],[h+v-.5,-2.8,.22]],
p=$e.z0-jn.z,m=jn.mezza,g=[[h,.3,.5],[h,u-.1,.9],[h+.08,u,1],[p-m-.05,u,1],[p-m,u-.05,.8],[p-m,jn.fondo,.3],[p+m,jn.fondo,.42],[p+m,u-.05,.8],[p+m+.05,
u,1],[h+fi-.1,u,1],[h+fi,u-.1,.95],[h+fi,-2.8,.3]];Dy.forEach(([v,x,y,_],b)=>{let M=b<4,S=v+(M&&b%2?os:oa)-.1,T=x-(M&&b%2===0?os:oa)+.1;c(_===fi?g:d(_),
S,T,y),Oy(e,y,v+(M&&b%2?1.22:1.28),x-(M&&b%2===0?1.22:1.28));let R=(D,I,F,G,W)=>{let[k,J]=y(D,I);t.box(K(k,F,J,b>3?Math.PI/2:0),G,.02,W,Mn,{y0:0})};R(
(S+T)/2,h+.13,u,T-S,.05),_!==fi&&R((S+T)/2,h+_-.2,u,T-S,.05);let N=M?[1,2,3].map(D=>200/45+(D+(b%2?4:0))*275/45):[1,2,3].map(D=>(145+D*325)/45);for(let D of N){
let[I,F]=y(D,_===fi?h+.52:h+_*.52),G=b>3?Math.PI/2:0;t.poli(K(I,u+.012,F,G),[[-.34,0,0],[0,0,.24],[.34,0,0],[0,0,-.24]],Mn),t.poli(K(I,u+.02,F,G),[[-.26,
0,0],[0,0,.175],[.26,0,0],[0,0,-.175]],xc)}});let f=new Oe;for(let[v,x,y]of[["position",a,3],["normal",s,3],["uv",o,2],["color",l,3]])f.setAttribute(v,
new we(x,y));n.legno=new Te({map:m0(),vertexColors:!0,roughness:.56,metalness:.02,envMapIntensity:.75}),r(f,n.legno)}function Oy(n,e,t,i){let r=[[.32,
0,.5],[0,.25,.8],[0,.38,1.25],[.14,.45,1.3],[yn,.6,1]],a=(l,[c,h])=>{let u=l===t?1:-1,[d,p]=e(l-u*.3*c/yn,c);return[d,h,p]},s=l=>A0.map(c=>c*l[2]),o=e(
0,1)[1]<e(0,0)[1]||e(0,1)[0]>e(0,0)[0]==e(1,0)[1]>e(0,0)[1];for(let l=1;l<r.length;l++){let c=r[l-1],h=r[l],u=[a(t,c),a(i,c),a(i,h),a(t,h)],d=[s(c),s(
c),s(h),s(h)];for(let p of o?[[0,1,2],[0,2,3]]:[[1,0,3],[1,3,2]])n.tri(...p.map(m=>u[m]),...p.map(m=>d[m]))}for(let l of[t,i]){let c=[...r.map(u=>a(l,
u)),a(l,[yn,0])],h=l===t===o;for(let u=1;u<c.length-1;u++){let d=h?[c[0],c[u],c[u+1]]:[c[0],c[u+1],c[u]];n.tri(...d,A0.map(p=>p*.62))}}}function By({W:n,
S:e,FO:t,FL:i,FC:r,metti:a}){let l=(u,d)=>{let p=1.02+u,m=yn+u,g=Math.sqrt(p*p-m*m),f=Math.atan2(m,-g),v=d?Math.atan2(m,g):Math.atan2(-g,m);return Array.
from({length:15},(x,y)=>{let _=fe(f,v,y/14);return[Math.cos(_)*p,Math.sin(_)*p]})},c=(u,d,p)=>{let m=oa-u,g=yn+u,f=1.2,v=d-u,x=p-u;return[[-m,g],...l(
u),[g,-m],[v,-m],...Array.from({length:7},(y,_)=>[v-f+Math.cos(_*Math.PI/12)*f,x-f+Math.sin(_*Math.PI/12)*f]),[-m,x]]},h=(u,d)=>{let p=os-u,m=yn+u,g=d-
u;return[[-p,m],...l(u,!0),[p,m],[p,g],[-p,g]]};for(let u of zt){let d=yn+(u.sz<0?fi:Ci)+.12,p=yn+Ci+.12,m=u.sx||1,g=(M,S,T,R,N)=>{let D=new It((u.sx?
c(M,p,d):h(M,d)).map(([I,F])=>new ae(u.x+m*I,-(u.z+u.sz*F))));R.da(K(0,S,0),new wn(D,{depth:T-S,bevelEnabled:!1}).rotateX(-Math.PI/2),N,{ao:.62,su:1.05})};
g(0,-2.8,_n-.12,t,E0.map(M=>M*.5)),g(0,_n-.12,_n+.06,i,Mn),g(.13,_n+.06,_n+.13,t,E0);let f=u.sx?c(.3,p,d):h(.3,d);for(let M=0;M<f.length;M++){let S=f[M],
T=f[(M+1)%f.length],R=Math.hypot(T[0]-S[0],T[1]-S[1]),N=Math.max(1,Math.round(R/.34));for(let D=0;D<N;D++){let I=(D+.5)/N,F=fe(S[0],T[0],I),G=fe(S[1],
T[1],I),W=(T[0]-S[0])*m,k=(T[1]-S[1])*u.sz;t.box(K(u.x+m*F,_n+.13,u.z+u.sz*G,-Math.atan2(k,W)),Math.min(.2,R/N*.6),.014,.045,H("#e9c48a"))}}for(let[M,
S]of u.sx?[[p-.75,d-.75],[-oa+.62,d-.62],[p-.62,-oa+.62]]:[[-1.15,1.75],[1.15,1.75],[-1.15,d-.55],[1.15,d-.55]]){let T=K(u.x+m*M,_n+.13,u.z+u.sz*S);r.
cil(T,.15,.13,.06,14,Mn),t.box(T.clone().multiply(K(0,.06,0,M+S)),.2,.008,.035,H("#6e4412"))}let v=32,x=[0,-.5,-1.4,-2.6],y=[[.42,.2,.13],[.2,.09,.06],
[.06,.03,.025],[.012,.008,.01]];for(let M=0;M<3;M++)for(let S=0;S<v;S++){let T=S/v*ls,R=(S+1)/v*ls,N=u.r*(1+.02-M*.03),D=u.r*(.99-M*.03),I=(F,G,W)=>[u.
x+Math.cos(F)*G,W,u.z+Math.sin(F)*G];t.quad(I(T,D,x[M+1]),I(R,D,x[M+1]),I(R,N,x[M]),I(T,N,x[M]),y[M+1],y[M])}t.da(K(u.x,-2.55,u.z),new vt(u.r,24).rotateX(
-Math.PI/2),[.01,.008,.012]);let _={entry:"#ffc93c",exit:"#46d6ff",hazard:"#5b3a24"}[u.ruolo],b=new Ct(u.r+.05,u.ruolo==="hazard"?.07:.1,10,44).rotateX(
Math.PI/2).translate(u.x,.035,u.z);if(u.ruolo==="hazard")i.da(null,b,H(_));else{let M=a(b,new Te({color:_,emissive:_,emissiveIntensity:.5,roughness:.25,
metalness:.3}),{ombra:!1});(n.anelli??(n.anelli={}))[u.id]=M.material}}}function Fy({W:n,S:e,FO:t,FC:i,FN:r}){let{z:a,mezza:s,fondo:o,da:l,a:c}=jn,h=c+
oa-.1,u=l-oa+.1,d=zt[1].x,p=[[h,d-os+.1],[d+os-.1,u]];for(let[g,f]of p)for(let v of[-.3,.3])i.da(K((g+f)/2,o+.05,a+v),new ke(.045,.045,f-g,8).rotateZ(
Math.PI/2),Mn);for(let[g,f]of p)for(let[v,x]of[[g+.11,1],[f-.11,-1]]){let y=(_,b)=>[v,_,a+b];t.poli(null,x>0?[y(o,s),y(o,-s),y(_n,-s),y(_n,s)]:[y(o,-s),
y(o,s),y(_n,s),y(_n,-s)],[.012,.008,.012])}for(let g=h+.8;g<u;g+=1.55)Math.abs(g-d)>os+.2&&r.da(K(g,_n-.3,a-s+.04),new At(.075,8,6),H("#ffd58a",1.5));
let m=x0();m.repeat.set(5,1),n.scia=new je({map:m,color:"#ffcf5a",transparent:!0,opacity:0,blending:pr,depthWrite:!1});for(let[g,f]of p){let v=new rt(
f-g,.34).translate((g+f)/2,.36,a-s+.025),x=new ve(v,n.scia),y=new ve(new rt(f-g,s*1.5).rotateX(-Math.PI/2).translate((g+f)/2,o+.02,a),n.scia);e.add(x,
y)}}function Gy({FO:n,FL:e}){for(let a of aa)Wd(e,K(a.x,a.grosso*.98,a.z,-a.a,0,-Math.atan2(a.grosso-a.fine,a.lungo)*.98),a.lungo,a.grosso,a.fine);let t=H(
"#8f3f1d"),i=H("#bd8450"),r=gc;qi.forEach((a,s)=>{let o=qi[(s+1)%3],l=Math.hypot(o.x-a.x,o.z-a.z),c=K((a.x+o.x)/2,0,(a.z+o.z)/2,-Math.atan2(o.z-a.z,o.
x-a.x));e.box(c,l,.54,r,t,{ao:.5,su:1}),e.box(c,l,.05,r*.62,i,{y0:.54,ao:1,su:1}),e.poli(c.clone().multiply(K(0,.597,0)),[[-.4,0,0],[0,0,.14],[.4,0,0],
[0,0,-.14]],xc),e.cil(K(a.x,0,a.z),r*.62,r*.58,.62,20,t,{ao:.5}),e.cil(K(a.x,0,a.z),r*.3,r*.3,.66,14,Mn)});for(let a of sa){let s=a.lato,o=s*.76,l=K(a.
x,0,a.z,-a.a),c=22,h=new rt(s*.97,s*.97,c,c).rotateX(-Math.PI/2),u=h.attributes.position;n.box(l,s,o*.66,s,H("#1d4694"),{ao:.5,su:1.05}),n.box(l,s*1.012,
o*.05,s*1.012,H("#f0dcae"),{y0:o*.52,ao:1,su:1});let d=s*.485,p=o*.66,m=H("#4d9ad8",.75),g=H("#6cb8f0"),f=[[d,d],[d,-d],[-d,-d],[-d,d]];for(let v=0;v<
4;v++){let[x,y]=f[v],[_,b]=f[(v+1)%4];n.quad(n.v3(l,[x,p,y]),n.v3(l,[_,p,b]),n.v3(l,[_,o+.012,b]),n.v3(l,[x,o+.012,y]),m,g)}for(let v=0;v<u.count;v++){
let x=Math.hypot(u.getX(v),u.getZ(v))/s;u.setY(v,o+.012-.26*ge(1-x/.4))}h.computeVertexNormals(),n.da(l,h,(v,x,y)=>{let _=Math.hypot(v,y)/s,b=.5+.5*ge(
_/.42)+.1*ge((y/s+.1)*3);return[.4*b,.78*b,1.05*b]})}}function ky({W:n,S:e,FO:t,FL:i,FC:r,metti:a}){let s=_n,o=jn.z-1.85,l=(u,d,p,m)=>{for(let g=0;g<p;g++){
let f=H(m[g%m.length]),v=K(u+(te()-.5)*.1,s+g*.17,d+(te()-.5)*.1,te()*6);i.da(v,new ke(.56,.56,.165,24).translate(0,.083,0),(x,y,_)=>Math.sin(Math.atan2(
_,x)*6)>.3&&Math.hypot(x,_)>.4?xc:f,{ao:.9})}};ht(12),l(17.2,o,7,["#d92b2b"]),l(18.5,o-.1,4,["#2a63d6"]),l(17.9,o+.75,2,["#1c1c26"]),l(43.6,o,5,["#f0b\
81f","#1c1c26"]);let c=(u,d)=>{let p=K(u,s,o);t.cil(p,1.25,1.25,.08,30,H("#e9d6b0")),i.cil(p,.8,.94,2.1,26,d,{y0:.16});for(let g=0;g<4;g++)i.box(p.clone().
multiply(K((te()-.5)*.8,2.05+te()*.1,(te()-.5)*.8,te()*3,te(),te())),.42,.42,.42,[.86,.95,1]);t.cil(p.clone().multiply(K(.3,.5,0,0,0,-.22)),.07,.07,3.4,
8,H("#ff5a78"));let m=a(new ke(1.06,.9,2.7,28,1,!0).translate(u,s+1.45,o),new nn({color:"#eaf6ff",transparent:!0,opacity:.2,roughness:.04,clearcoat:1,
side:Ut,depthWrite:!1}),{ombra:!1});m.renderOrder=5};c(11.5,H("#c2561a")),c(48,H("#b3203a"));let h=K(37,s,o);i.tornio(h,[[0,0],[.7,0],[.8,.1],[1.35,.8],
[1.42,1],[1.32,1],[.9,.5],[0,.42]],32,(u,d)=>d>.9?Mn:H("#2b2f6b"));for(let u=0;u<26;u++){let d=u*2.4,p=Math.sqrt(u/26)*1.05;t.da(h.clone().multiply(K(
Math.cos(d)*p,.72+(1-p)*.4,Math.sin(d)*p,te()*6,te(),te())),Yd(.26,.15,.15,8,6),H("#d79a4e",.85+te()*.3))}for(let[u,d,p]of[[24,0,.4],[25.3,.5,1.1]]){let m=K(
u,s+.5,o+d,p),g=[.05,.04,.06];i.da(m,new pt(1,1,1,2,2,2),H(d?"#fbf1da":"#e0342c"));let f=d?g:xc;for(let[v,x]of[[-1,-1],[1,1],[0,0]])t.da(m.clone().multiply(
K(v*.27,.503,x*.27)),new vt(.1,12).rotateX(-Math.PI/2),f),t.da(m.clone().multiply(K(v*.27,x*.27,.503)),new vt(.1,12),f)}}function Vy({W:n,S:e,FO:t,FL:i,
FC:r,metti:a}){let s=(Gn.x0+Gn.x1)/2,o=(Gn.z0+Gn.z1)/2,l=v0();l.repeat.set(26,20);let c=a(new rt(320,240).rotateX(-Math.PI/2),new Te({map:l,roughness:1}),
{ombra:!1});c.position.set(s,jd,o-20),c.material.color.set("#6a5a78");let h=H("#7a2f17");for(let g of[Gn.x0+4,Gn.x1-4])for(let f of[Gn.z0+4,Gn.z1-4])i.
tornio(K(g,jd,f),[[0,0],[2,0],[2.1,.8],[1.3,2],[1.9,7],[2.6,13],[1.8,15],[2.7,17],[2.7,20],[0,20]],20,h);i.box(K(s,-6.2,o),Gn.x1-Gn.x0-2.5,3,Gn.z1-Gn.
z0-2.5,h,{ao:.5,su:.8});let u=H("#4b4a58"),d=(g,f,v)=>{let x=K(g,jd,f);i.cil(x,4.4,4.1,.5,30,u),i.cil(x,.55,.5,14,14,u,{y0:.5}),i.da(x.clone().multiply(
K(0,5,0)),new Ct(2.7,.22,8,30).rotateX(Math.PI/2),u),i.tornio(x,[[0,14],[4.1,14],[4.5,14.5],[4.6,15.5],[4.1,16.3],[0,16.8]],34,(y,_)=>_>14.4&&_<14.9?Mn:
v)};[[-12,-14,0],[6,-19,1],[22,-17,0],[38,-20,1],[54,-16,0],[71,-10,1],[-15,12,1],[73,16,0],[-13,40,0],[72,42,1]].forEach(([g,f,v])=>d(g,f,H(v?"#5e162\
6":"#18305c")));let p=new ze,m=new ze;for(let g of[13,28.9,44.8]){let f=K(g,17,17.8);p.da(f,new ke(.9,4.2,2.8,36,1,!0).translate(0,1.4,0),H("#1c6b4a"),
{ao:.8,su:1.1}),p.cil(f,.95,.7,.7,20,Mn,{y0:2.8}),p.da(f.clone().multiply(K(0,.02,0)),new Ct(4.2,.12,8,40).rotateX(Math.PI/2),Mn),m.da(f,new ke(.86,4.12,
2.7,36,1,!0).scale(-1,1,1).translate(0,1.38,0),[1.5,1.3,.95]),m.da(f.clone().multiply(K(0,.9,0)),new At(.9,16,10),[2.2,2,1.6]),p.cil(f,.12,.12,2.6,8,Mn,
{y0:3.4})}p.da(K(28.9,23,17.8),new ke(.28,.28,40,14).rotateZ(Math.PI/2),Mn);for(let g of[12,45.8])p.cil(K(g,23,17.8),.09,.09,30,6,Mn);n.lampade=new _t,
n.lampade.add(new ve(p.geo(),n.mat.lucido),new ve(m.geo(),n.mat.luce)),e.add(n.lampade)}var P0={sfondo:"#160f1f",strada:"#46a487",nebbia:{colore:"#1c1228",gara:[48,130],pano:[95,260]},cielo:["#e8ecff","#3f8f78"],riflessi:{fondo:"#3a2f45",
luci:[[-6,8,-1,4.4,.3,2.6,"#ffe0a8",9],[0,8,-1,4.4,.3,2.6,"#ffe0a8",9],[6,8,-1,4.4,.3,2.6,"#ffe0a8",9],[-10,3,-2,.4,3,11,"#ff5aa0",2.4],[10,3,-2,.4,3,
11,"#4aa8ff",2.4],[0,3,-11,16,2,.4,"#ffb45a",1.6],[0,-4,0,20,.4,20,"#6b5a4a",.8]]},immagine:{soglia:[1.2,2.6],bagliore:[.2,.26],esposizione:.92,vignetta:.62,
colore:1.14},ombre:{lato:24,su:22,giu:22,lontano:140,pano:1.45},freccia:"#ffe14a",luci:[{cielo:.82,sole:3.1,colore:"#ffe3b8",da:[-13,40,-17],ambiente:.34},
{cielo:.8,sole:3.1,colore:"#ffdcae",da:[-6,42,-19],ambiente:.36},{cielo:.78,sole:3,colore:"#ffd6b4",da:[4,42,-19],ambiente:.38},{cielo:.78,sole:3,colore:"\
#ffcfb8",da:[12,40,-17],ambiente:.4}],pano:{largo:{centro:[28.9,18.5],raggio:47,quota:37,angolo:.1,oscilla:.12,guarda:[28.6,0,16.4],campo:42}},costruisci:R0,
tracce:{opaco:.4,colore:n=>n.deriva>.12&&n.speed>90&&!n.dentro?"#0f4538":null},prepara(n){let[e]=n.W.matAuto;e.color.setScalar(.94),e.envMapIntensity=
.6,e.roughness=.32,n.W.contorno.uniforms.s.value=.0021,n.W.contornoForte.uniforms.s.value=.0034},nuova(n){S0(n.W)},anima(n,e,t,i,r){b0(n,e,t,i,r),n.lampade.
visible=e.pano>.02;for(let a of e.cars)a.esce?(a.esce=!1,r.schizzi(ji.x,.3,ji.z,18,"#7fe6ff",3,6,1.4)):a.dentro&&!a.via&&a.speed>600&&t>0&&Math.random()<
.5&&r.schizzi(a.rx+.5,.4,jn.z,1,"#ffd98a",1,1.6,1.3)}};var In=Pn.r,lo=Pn.spessa,yc=1.32,la=Math.PI/2,I0=n=>Array.from({length:Pn.quante},(e,t)=>({i:t,x0:Pn.x+(n()-.5)*.08,z0:Pn.z+(n()-.5)*.08,alto:lo*(t+.5),
sorte:n(),sbanda:n()-.5,giro:n()*6.3,asse:yc-la,tilt:0,vt:0,x:0,y:0,z:0,vx:0,vy:0,vz:0,r:In*.9,fase:"pila",t:0}));function Hy(n,e){let t=vc(n.x,n.z);for(let i of e)
i!==n&&i.fase!=="volo"&&i.fase!=="rotola"&&i.y<n.y&&Math.hypot(i.x-n.x,i.z-n.z)<In*1.5&&(t=Math.max(t,i.y+lo/2));return t}function Zd(n,e){n.fase="tro\
ttola",n.tilt=e,n.vy=0}function z0(n,e,t,i){for(let r of n){if(r.fase==="pila"){let s=e??0,o=Math.sin(s*27)*.03*ge(s/.08)*(1-ge((s-.3)/.2))+.44*ge((s-
.28)/.34)**2,l=Math.sin(o)*r.alto;if(Object.assign(r,{tilt:o,x:r.x0+Math.cos(yc)*l,z:r.z0+Math.sin(yc)*l,y:Math.cos(o)*r.alto}),s<Pn.crolla)continue;let c=r.
i/(n.length-1),h=.8+8.8*c*(.7+.5*r.sorte),u=yc+r.sbanda*1.8;Object.assign(r,{fase:"volo",vx:Math.cos(u)*h,vz:Math.sin(u)*h,vy:.4+r.sorte*1.4,vt:2+7*r.
sorte,asse:u-la})}if(!(t>0)||r.fase==="ferma"&&!i.some(s=>Math.abs(s.rx-r.x)<1.6&&Math.abs(s.rz-r.z)<1.6))continue;let a=Hy(r,n);if(r.t+=t,r.fase!=="v\
olo"||r.y<a+.6){let s=uc(r,i);s>2.4?Object.assign(r,{fase:"volo",vy:Math.min(3.8,1+s*.3),vt:(r.i%2?1:-1)*(3+s*.5),asse:Math.atan2(r.vz,r.vx)-la,y:Math.
max(r.y,a+lo),tilt:r.fase==="rotola"?la:r.tilt,rotolata:!0}):s>0&&r.fase==="ferma"&&Zd(r,.08)}if(r.x+=r.vx*t,r.z+=r.vz*t,(r.x<$e.x0+In||r.x>$e.x1-In)&&
(r.x=Re(r.x,$e.x0+In,$e.x1-In),r.vx*=-.5),(r.z<$e.z0+In||r.z>$e.z1-In)&&(r.z=Re(r.z,$e.z0+In,$e.z1-In),r.vz*=-.5),r.fase==="volo"){r.vy-=gr*t,r.y+=r.vy*
t,r.tilt+=r.vt*t;let s=a+In*Math.abs(Math.sin(r.tilt))+lo/2*Math.abs(Math.cos(r.tilt));if(r.y>s||r.vy>0)continue;if(r.y=s,r.vx*=.8,r.vz*=.8,r.vy<-3){r.
vy*=-.3,r.vt*=-.5;continue}if(r.i%4===3&&!r.rotolata){Object.assign(r,{fase:"rotola",rotolata:!0,t:0,corsa:3.4+r.sorte*1.6,verso:Math.atan2(r.vz,r.vx)+
r.sbanda,curva:r.sbanda>0?1.1:-1.1});continue}Zd(r,Math.abs(((r.tilt+la)%Math.PI+Math.PI)%Math.PI-la))}if(r.fase==="rotola")r.corsa-=1.7*t,r.verso+=r.
curva*t,r.vx=Math.cos(r.verso)*r.corsa,r.vz=Math.sin(r.verso)*r.corsa,r.asse=r.verso,r.giro+=r.corsa/In*t,r.tilt=la-.16*Math.sign(r.curva),r.y=a+In,r.
corsa<1.1&&Zd(r,1.3);else if(r.fase==="trottola"){let s=Math.exp(-3.4*t);r.vx*=s,r.vz*=s,r.tilt-=(r.tilt>.5?3.4:.4+r.tilt*1.3)*t,r.asse+=t*(6+3.4/(r.tilt+
.16)),r.tilt<.012&&(r.tilt=0,Math.hypot(r.vx,r.vz)<.05?(r.vx=r.vz=0,r.fase="ferma"):r.tilt=.012),r.y=a+In*Math.sin(r.tilt)+lo/2*Math.cos(r.tilt)}}}var _c=globalThis.TTRBoxTrack,Mc=.38,Jd=.8,Xy=_c.transit-Mc-Jd,Wy=zt[1].x,jy=.42,L0={nuova(n,e,t){n.fiches=I0(t),n.mobili=(e.boxBalls||[]).filter(i=>!i.
finta),n.biglie=n.mobili.map(i=>({n:i.n,x:0,z:0,y:0,via:!1})),n.tiro=null,n.colpo=null},quadro(n,e,t){let i=e.environmentEvents,r=i?.elapsed??0,a=e.regole3d;
n.dt=t,n.mobili.forEach((l,c)=>{let h=n.biglie[c],u=l.pocketed?(r-(l.fallAt??-9))/.45:0;h.via=u>=1,h.y=l.pocketed?-3.6*u*u:0;let d=l.pocketed?ge(u*2.4):
0;h.x=fe(l.pocketed?l.fallFromX??l.x:l.x,l.fallX??l.x,d)/45,h.z=fe(l.pocketed?l.fallFromY??l.y:l.y,l.fallY??l.y,d)/45});let s=i?.active,o=i?.cueAfter;
n.tiro=s?.ball?{x:s.ball.x/45,z:s.ball.y/45,a:s.angle,eta:r-s.at,colpita:!1}:o&&r-o.at<.7?{x:(o.x+Math.cos(o.angle)*80)/45,z:(o.y+Math.sin(o.angle)*80)/
45,a:o.angle,eta:r-o.at,colpita:!0,botto:n.tiro?.botto}:null,n.colpo=a?.mossa==null?null:e.time-a.mossa,a||(n.colpo=99),n.crollo=a?.pioggia==null?null:
e.time-a.pioggia},mobili(n,e){z0(n.fiches,n.crollo,e,n.cars)},quota(n,e,t,{vola:i,u:r,terra:a},s){let o=e.boxTransit||0,l=n.prima;if(n.sup=null,o>0){if(n.
dentro=n.sotto=!0,n.tuffo=null,o>_c.transit-Mc){let u=Re((_c.transit-o)/Mc,0,1);return n.pend=-1.15*u,-2.3*u*u}if(o>=Jd){let u=ge((_c.transit-Mc-o)/Xy),
d=fe(Rn.x,ji.x,u);return n.rx=d,n.rz=jn.z,n.ra=Math.PI,n.pend=0,n.via||(n.via=d>Rn.x-1.9||d<ji.x+1.9||Math.abs(d-Wy)<1.5),n.speed=700,jn.fondo+.04}let c=1-
o/Jd;c>0&&!(l.k>0)&&(n.esce=!0),l.k=c;let h=c/.86;return n.sotto=c<.2,n.pend=fe(.75,-.2,ge(h/.7))*(1-ge((h-.74)/.2)),n.via||(n.via=c<=0),c<.18?fe(-1.7,
.15,c/.18):c<.86?.15*(1-(c-.18)/.68)+1.25*Math.sin(Math.PI*(c-.18)/.68):0}if(l.k=0,e.boxExitAssist>0&&(n.grazia=0),l.x!=null&&Math.hypot(n.rx-l.x,n.rz-
l.z)>1.2){let c=zt.find(h=>h.ruolo==="hazard"&&Math.hypot(h.x-l.x,h.z-l.z)<h.r+.45);c&&(n.tuffo={b:c,x:l.x,z:l.z,a:l.a??n.ra,t:0})}if(l.a=n.ra,n.tuffo){
let c=n.tuffo;c.t+=s.dt;let h=c.t/jy;if(h>=1)n.tuffo=null;else return n.rx=fe(c.x,c.b.x,ge(h*1.6)),n.rz=fe(c.z,c.b.z,ge(h*1.6)),n.ra=c.a,n.dentro=n.sotto=
!0,n.grazia=0,n.pend=-1.1*h,-2.6*h*h}return a+(i?.7*4*r*(1-r):0)}},U0=n=>{let e=n.boxTransit>0?window.TTRBoxRules.cameraPose(n):null;return e?{x:e.x,y:e.
y,a:Math.PI,svelta:!0}:n};var D0={T:Od,terreno:vc,scena:P0,stato:L0,mira:U0,telecamera:{gradi:48,distanza:22,campo:31},prova:{da:{x:550,y:1300,a:0},stato:{mobili:[],fiches:[],biglie:[
{n:9,x:20,z:26,y:0,via:!1}],colpo:.4,dt:.016,tiro:{x:30,z:24.4,a:1.57,eta:.8,colpita:!1}}}};var Ar=globalThis.TTRDeskTrack,qy=globalThis.TTRR45Desk,Zt=n=>n/45,Qd=n=>({x:Zt(n.x),z:Zt(n.y)}),Sc=Zt(Ar.laneHalf),Tc=Zt(Ar.laneHalf+5),ep=Kr(Ar.anchors.
map(([n,e])=>[Zt(n),Zt(e),Sc])),{P:Ji,N:Zi}=ep,Yy=n=>Ji[Math.round(n*Zi)%Zi],F0=(n,e)=>{let t=1e9;for(let i of Ji)t=Math.min(t,(i.x-n)**2+(i.z-e)**2);
return Math.sqrt(t)},Zy=(n,e,t)=>{let i=!1;for(let r=0,a=n.length-1;r<n.length;a=r++){let[s,o]=n[r],[l,c]=n[a];o>t!=c>t&&e<(l-s)*(t-o)/(c-o)+s&&(i=!i)}
return i},co=(n,e,t)=>{let i=Math.cos(n.a||0),r=Math.sin(n.a||0),a=e-n.x,s=t-n.z;return{u:a*i+s*r,v:-a*r+s*i}},G0=(n,e,t)=>{let i=Math.cos(n.a||0),r=Math.
sin(n.a||0);return{x:n.x+e*i-t*r,z:n.z+e*r+t*i}},Jy=(n,e,t,i=0)=>{let{u:r,v:a}=co(n,e,t);return Math.abs(r)<=n.l/2+i&&Math.abs(a)<=n.w/2+i},Ri=[[-130,
-170],[3790,-170],[3790,1600],[3080,1600],[3080,1220],[2680,1220],[2680,1694],[2925,1694],[2990,1712],[3050,1760],[3098,1830],[3125,1910],[3132,2e3],[
3132,2530],[-130,2530]].map(n=>n.map(Zt)),Gt=-13,po=(n,e)=>Zy(Ri,n,e),[,Ky,$y,N0]=qy.solids,$d=n=>({...Qd(n),l:Zt(n.l),w:Zt(n.w),a:n.a}),ho={...$d($y),
h:-.35},bc=.09,tp=[{...$d(Ky),alto:-1,su:Zt(28)},{...$d(N0),alto:1,su:Zt(31)/Math.cos(N0.a)}].map(n=>({...n,pend:-ho.h/(n.l-n.su)})),np=(n,e)=>{let t=n.
l/2-n.alto*e,i=bc+n.pend*(n.su-t),r=Math.min(1,(n.l/2-Math.abs(e))/.28);return i-(1-r)*bc},Qy=Zt(Ar.shortcutPoint(0).y),wS=Zt(Ar.shortcutPoint(0).x),ES=Zt(
Ar.shortcutPoint(1).x),Ee={z:Qy,x0:55.1,x1:66.9,mezza:Zt(62),alto:1.15,spesso:.08,perno:.45,girato:1.12};Ee.lungo=Ee.x1-Ee.x0;Ee.x=(Ee.x0+Ee.x1)/2;var Ki=(n,e=Ee.
alto)=>Ee.spesso*Re(Math.min(n,Ee.lungo-n)/.3,0,1)+e*Math.sin(Math.PI*Re(n/Ee.lungo,0,1))**2;var zn={x:60.4,z:15.3,r:4.4},O0=(n,e,t)=>{let i=Math.atan2(Math.sin(n-e),Math.cos(n-e));return Math.abs(i)<t?Math.cos(i/t*Math.PI/2)**2:0},ca=n=>zn.r*
(1+.04*Math.sin(n*3+1.2)+.03*Math.sin(n*5+.4))-1.05*O0(n,2.35,.8)+.6*O0(n,.75,.5),fo=(n,e,t=0)=>{let i=n-zn.x,r=e-zn.z;return Math.hypot(i,r)<ca(Math.
atan2(r,i))+t},wr={x:Ee.x0+Ee.perno,z:Ee.z},mo=(n,e,t)=>({x:wr.x+Math.cos(t)*n-Math.sin(t)*e,z:wr.z+Math.sin(t)*n+Math.cos(t)*e}),dn={x:65.6,z:Ee.z-Ee.
mezza-.22,r:.2},Er={d:10.1,v:-Ee.mezza+.18},go={...mo(9.3,-Ee.mezza-.22,Ee.girato),r:.2},AS=(()=>{let n=mo(Er.d,Er.v,Ee.girato),e=16;return Array.from(
{length:e+1},(t,i)=>({x:fe(dn.x,n.x,i/e),z:fe(dn.z,n.z,i/e),r:.32}))})(),Cr={tira:.12,colpo:.5,pronto:.95},hs=Ar.objects.map(n=>({...Qd(n),a:n.a,l:Zt(
n.len),w:Zt(n.w),tipo:n.type.slice(5)})),us=Ar.papers.map(n=>({...Qd(n),a:n.a,l:Zt(n.rx)*2,w:Zt(n.ry)*2})),ds={x:38.4,z:47.65,a:0,l:46,w:16.3},ps={x:6.3,
z:26.6,a:-.035,l:14.4,w:23.4},vo={x:18.9,z:29.4,a:-.13,l:10.2,w:13,h:.3},xo=[{x:41.4,z:8.6,a:.1,l:4.6,w:4.4,h:.26,c:"#f48fc0"},{x:3.4,z:12,a:-.15,l:4.2,
w:4,h:.26,c:"#f6d255"},{x:82,z:6.8,a:.13,l:3.8,w:3.6,h:.26,c:"#a9d46a"}],e2=[vo,...xo],B0=.3;function qn(n,e){for(let t of tp){let{u:i,v:r}=co(t,n,e);
if(Math.abs(i)<=t.l/2&&Math.abs(r)<=t.w/2)return np(t,i)}if(Jy(ho,n,e))return ho.h;if(!po(n,e))return Gt;for(let t of e2){let{u:i,v:r}=co(t,n,e),a=Math.
min(t.l/2-Math.abs(i),t.w/2-Math.abs(r))+B0;if(a>0)return t.h*ge(a/B0)}return 0}for(let n of Ji)n.h=Math.max(-.4,qn(n.x,n.z));var cs={x:38,z:51.95,a:0,
l:22.6,w:7.3,h:.75},fs={x:56.6,z:51.3,a:.16,l:3.1,w:4.7,h:1.45},Rr={x:38.6,z:37,r:1.15,h:3.1},yo={x:48.6,z:37.1,a:.08,l:6.6,w:1.5,h:1.8},ip={x:55,z:35.4,
a:-.25,l:4.6,w:1.7,h:2.5},_o={x:51.9,z:26.4,a:.16,l:5,w:7.2,h:.6},ha={x:68.1,z:21.9,a:3.85,l:3.4,w:2.5,h:2.4},rp={x:5.4,z:4.6,a:.1,l:8.4,w:6.2,h:3},wc={
x:14.6,z:3.8,r:1.5,h:4},Ec={x:24.4,z:3.2,r:1.55,h:3.3},Pi={x:43.4,z:3.8,r:2.1,h:15},Ac={x:82.4,z:12.4,r:1.35,h:2.7},ua={x:80.4,z:2.2,a:-.25,l:3.4,w:3,
h:5},ms={x:61,z:-1.3,a:0,l:8,w:3.4,h:15},uo={x:23.6,z:19.2,a:.5,l:6.4,w:2.8},Mo={x:56.4,z:30.6,a:-.2,l:4.8,w:3.4},t2=[-.72,.72].map(n=>({...G0(uo,-uo.
l/2+.82,n),r:.74})),ap=[{x:81.6,z:29.9,r:1.05,h:.62,c:"#f2788f"},{x:82.4,z:27.2,r:.9,h:.8,c:"#58b7c9"},{x:80.6,z:32.6,r:.9,h:.5,c:"#f5c14e"}],Yn={x:3.4,
z:50.4,a:.1,l:3.4,w:6.8,h:.3},n2=n=>{let e=Math.min(n.l,n.w)/2,t=Math.max(n.l,n.w)-2*e,i=Math.max(1,Math.ceil(t/e)),r=n.l>=n.w;return Array.from({length:t>
.05?i+1:1},(a,s)=>{let o=t>.05?(s/i-.5)*t:0;return{...G0(n,r?o:0,r?0:o),r:e}})},Cc=[wc,Ec,Pi,Ac,{...dn,r:.24},...t2,...ap].map(({x:n,z:e,r:t})=>({x:n,
z:e,r:t})).concat([yo,ip,ha,rp,ua,fs,_o,ms,Yn].flatMap(n2),Array.from({length:20},(n,e)=>({x:cs.x+(e/19-.5)*(cs.l-2.2),z:cs.z-cs.w/2+1.1,r:1.1}))),Kd=Yy(
0),k0={x:Kd.x,z:Kd.z,a:Kd.a};var an=Math.PI*2,V0=()=>Ze(1024,1024,n=>{ht(41);let e=["#c4935c","#cfa06a","#bd8b54","#c99963"];for(let t=0;t<4;t++){let i=t*256;n.save(),n.beginPath(),
n.rect(0,i,1024,256),n.clip(),n.fillStyle=e[t],n.fillRect(0,i,1024,256);for(let r=0;r<74;r++){let a=i+te()*256,s=.7+te()*5,o=te()*an,l=2+te()*9,c=1+(te()*
2|0);n.fillStyle=te()>.36?`rgba(92,52,22,${.04+te()*.1})`:`rgba(255,226,176,${.05+te()*.1})`;let h=u=>Math.sin(u/1024*an*c+o)*l+Math.sin(u/1024*an*3+o*
2)*l*.25;n.beginPath();for(let u=0;u<=1024;u+=32)n.lineTo(u,a+h(u));for(let u=1024;u>=0;u-=32)n.lineTo(u,a+s+h(u));n.fill()}if(t%2){let r=200+te()*600,
a=i+128;for(let s=5;s>0;s--)n.strokeStyle=`rgba(96,52,20,${.1+.05*(5-s)})`,n.lineWidth=2.5,n.beginPath(),n.ellipse(r,a,s*9,s*4.2,0,0,an),n.stroke()}for(let r=0;r<
700;r++)n.fillStyle=`rgba(80,44,18,${.05+te()*.09})`,n.fillRect(te()*1024,i+te()*256,6+te()*26,1);n.restore(),n.fillStyle="rgba(70,36,14,.5)",n.fillRect(
0,i,1024,2),n.fillStyle="rgba(255,232,190,.22)",n.fillRect(0,i+2,1024,2)}},{rep:!0}),sp={x0:-3.4,x1:85,z0:-4.4,z1:57},H0=()=>{let n=Ze(1408,978,(e,t,i)=>{
let r=sp,a=t/(r.x1-r.x0),s=d=>(d-r.x0)*a,o=d=>(d-r.z0)*a;ht(9),e.clearRect(0,0,t,i),e.lineJoin=e.lineCap="round";let l=d=>{e.lineWidth=d*a,e.beginPath(),
Ji.forEach((p,m)=>m?e.lineTo(s(p.x),o(p.z)):e.moveTo(s(p.x),o(p.z))),e.closePath(),e.stroke()};for(let d=0;d<6;d++)e.strokeStyle="rgba(70,34,12,.045)",
l(Sc*2+2.6-d*.34);for(let d=0;d<7;d++)e.strokeStyle="rgba(255,238,208,.072)",l(Sc*2+.35-d*.2);for(let d=0;d<40;d++){let p=te()*Zi|0,m=30+te()*70,g=(te()-
.5)*2.8,f=te()*6;e.strokeStyle=`rgba(52,30,18,${.05+te()*.07})`,e.lineWidth=.11*a;for(let v of[-.2,.2]){e.beginPath();for(let x=0;x<m;x++){let y=Ji[(p+
x)%Zi],_=g+v+Math.sin(x/m*3+f)*.5;e[x?"lineTo":"moveTo"](s(y.x+y.nx*_),o(y.z+y.nz*_))}e.stroke()}}let c=(d,p,m,g,f=1)=>{e.save(),e.translate(s(d),o(p)),
e.scale(1,f);let v=e.createRadialGradient(0,0,0,0,0,m*a);v.addColorStop(0,`rgba(${g[0]})`),v.addColorStop(.55,`rgba(${g[1]})`),v.addColorStop(1,`rgba(${g[2]}\
)`),e.fillStyle=v,e.fillRect(-m*a,-m*a,m*a*2,m*a*2),e.restore()},h=["48,20,6,.62","48,20,6,.34","48,20,6,0"];for(let d of Cc)c(d.x,d.z+.1,d.r*1.32+.2,
h);c(Rr.x,Rr.z+.1,Rr.r*1.5,h);let u=(d,p=.3,m=.1)=>{e.save(),e.translate(s(d.x),o(d.z)),e.rotate(d.a||0);for(let g=0;g<6;g++){let f=p*(1-g/5);e.fillStyle=
`rgba(48,20,6,${m})`,e.fillRect((-d.l/2-f)*a,(-d.w/2-f)*a,(d.l+f*2)*a,(d.w+f*2)*a)}e.restore()};for(let d of hs)u(d,.34,.1);for(let d of us)u(d,.12,.06);
u(vo,.55,.1);for(let d of xo)u(d,.35,.08);for(let d of[ds,ps])u(d,.2,.05);for(let d=0;d<5;d++){e.fillStyle="rgba(28,30,96,.13)",e.beginPath();for(let p=0;p<=
72;p++){let m=p/72*an,g=ca(m)+.62-d*.13;e[p?"lineTo":"moveTo"](s(zn.x+Math.cos(m)*g),o(zn.z+Math.sin(m)*g))}e.fill()}for(let d=0;d<26;d++){let p=te()*
an,m=zn.r+.8+te()**2*3.4,g=.05+te()*.16;e.fillStyle="rgba(30,38,140,.85)",e.beginPath(),e.arc(s(zn.x+Math.cos(p)*m),o(zn.z+Math.sin(p)*m*.8),g*a,0,an),
e.fill()}for(let[d,p,m]of[[79.6,15.6,1.2],[50.2,21.2,1.25],[31.4,35.6,1.2]])for(let g=0;g<3;g++)e.strokeStyle=`rgba(104,52,16,${.16+g*.05})`,e.lineWidth=
(.2-g*.05)*a,e.beginPath(),e.arc(s(d),o(p),m*a,g*.9+.4,g*.9+5.2),e.stroke();e.strokeStyle="rgba(60,44,40,.4)",e.lineWidth=1.6;for(let[d,p]of[[28,34],[
48,33.6],[12,9.4],[74.6,21.6]]){e.beginPath();for(let m=0;m<60;m++){let g=m/60*an*3;e.lineTo(s(d+Math.cos(g)*(.4+m*.012)+m*.02),o(p+Math.sin(g)*(.3+m*
.008)))}e.stroke()}e.strokeStyle="rgba(58,26,8,.12)";for(let d=0;d<5;d++)e.lineWidth=(1.5-d*.26)*a,e.beginPath(),Ri.forEach(([p,m],g)=>e[g?"lineTo":"m\
oveTo"](s(p),o(m))),e.closePath(),e.stroke()},{srgb:!1});return n.premultiplyAlpha=!0,n},X0=(n,e)=>Ze(1536,Math.round(1536*e/n),(t,i,r)=>{let a=i/n;ht(
77),t.fillStyle="#7d93b4",t.fillRect(0,0,i,r);let s=t.createLinearGradient(0,0,0,r);s.addColorStop(0,"rgba(255,255,255,.12)"),s.addColorStop(.42,"rgba\
(255,255,255,0)"),s.addColorStop(1,"rgba(22,20,70,.42)"),t.fillStyle=s,t.fillRect(0,0,i,r),t.fillStyle="#f0a06a",t.beginPath(),t.arc(37.4*a,13*a,5.4*a,
0,an),t.fill(),t.fillStyle="#5c5f98";for(let o=0;o<6;o++)t.fillRect(31*a,(11.2+o*1.25)*a,13*a,(.16+o*.1)*a);for(let[o,l,c]of[[8.3,.5,"#f4e6cf"],[9.1,.28,
"#f0a06a"],[9.7,.16,"#f4e6cf"]])t.fillStyle=c,t.beginPath(),t.moveTo(0,o*a),t.lineTo(30*a,o*a),t.lineTo(35*a,(o+5)*a),t.lineTo(35*a,(o+5+l)*a),t.lineTo(
(30-l*.4)*a,(o+l)*a),t.lineTo(0,(o+l)*a),t.fill();for(let o=0;o<9e3;o++)t.fillStyle=te()>.5?"rgba(255,255,255,.05)":"rgba(16,20,60,.06)",t.fillRect(te()*
i,te()*r,2+te()*3,1.4);t.strokeStyle="rgba(38,44,84,.85)",t.lineWidth=.3*a,t.strokeRect(.15*a,.15*a,i-.3*a,r-.3*a),t.strokeStyle="rgba(244,230,207,.75\
)",t.lineWidth=.06*a,t.setLineDash([.22*a,.16*a]),t.strokeRect(.42*a,.42*a,i-.84*a,r-.84*a),t.setLineDash([])}),W0=(n,e)=>Ze(768,Math.round(768*e/n),(t,i,r)=>{
let a=i/n;ht(21),t.fillStyle="#4fa38f",t.fillRect(0,0,i,r);let s=1,o=Math.floor(n-2*s),l=Math.floor(e-2*s),c=s*a,h=s*a;for(let u=0;u<=o*2;u++)t.strokeStyle=
u%2?"rgba(224,255,240,.16)":"rgba(224,255,240,.4)",t.lineWidth=u%2?1:2,t.beginPath(),t.moveTo(c+u*a/2,h),t.lineTo(c+u*a/2,h+l*a),t.stroke();for(let u=0;u<=
l*2;u++)t.strokeStyle=u%2?"rgba(224,255,240,.16)":"rgba(224,255,240,.4)",t.lineWidth=u%2?1:2,t.beginPath(),t.moveTo(c,h+u*a/2),t.lineTo(c+o*a,h+u*a/2),
t.stroke();t.strokeStyle="rgba(224,255,240,.3)",t.lineWidth=2;for(let[u,d,p,m]of[[0,l,o,l-o],[0,0,o,o]])t.beginPath(),t.moveTo(c+u*a,h+d*a),t.lineTo(c+
p*a,h+m*a),t.stroke();t.fillStyle="rgba(232,255,244,.8)",t.font=`700 ${.5*a|0}px system-ui,sans-serif`,t.textAlign="center",t.textBaseline="middle";for(let u=0;u<=
o;u+=1)t.fillText(u,c+u*a,h-.45*a),t.fillText(u,c+u*a,h+l*a+.5*a);for(let u=1;u<=l;u+=1)t.fillText(u,c-.5*a,h+u*a),t.fillText(u,c+o*a+.5*a,h+u*a);for(let u=0;u<
46;u++){let d=te()*i,p=te()*r,m=te()*an,g=(1+te()*4)*a;t.strokeStyle="rgba(12,58,48,.3)",t.lineWidth=1+te(),t.beginPath(),t.moveTo(d,p),t.lineTo(d+Math.
cos(m)*g,p+Math.sin(m)*g),t.stroke()}}),Rc=(n,e,t=1024,i=256)=>Ze(t,i,r=>{let a=r.createLinearGradient(0,0,0,i);a.addColorStop(0,e[0]),a.addColorStop(
1,e[2]||e[0]),r.fillStyle=a,r.fillRect(0,0,t,i),r.fillStyle=e[1];let s=t*.03,o=(t-2*s)/(n*10);for(let l=0;l<=n*10;l++){let c=l%10?l%5?.1:.16:.24,h=s+l*
o;r.fillRect(h-(l%10?1:1.6),0,l%10?2:3.2,i*c),l%10===0&&(r.font=`800 ${i*.2|0}px system-ui,sans-serif`,r.textAlign="center",r.textBaseline="top",r.fillText(
l/10,h,i*.28))}}),j0=()=>Ze(640,816,(n,e,t)=>{ht(3),n.fillStyle="#fbf6e6",n.fillRect(0,0,e,t),n.strokeStyle="rgba(92,140,190,.55)",n.lineWidth=1.6;for(let o=1;o<
21;o++)n.beginPath(),n.moveTo(40,o*38),n.lineTo(e-14,o*38),n.stroke();n.strokeStyle="rgba(226,90,90,.6)",n.lineWidth=2.4,n.beginPath(),n.moveTo(104,0),
n.lineTo(104,t),n.stroke();let i=(o,l,c)=>{n.strokeStyle=o,n.lineWidth=l,n.lineJoin=n.lineCap="round";for(let h of[0,1])n.beginPath(),c((u,d,p)=>n[p?"\
moveTo":"lineTo"](u+(te()-.5)*2.4+h,d+(te()-.5)*2.4+h)),n.stroke()},r=5.6,a=128,s=356;for(let o of[1,-1])i("#2f55c8",3,l=>{for(let c=0;c<=90;c++){let h=Ji[Math.
round(c/90*Zi)%Zi];l(a+(h.x+h.nx*o*1.9)*r,s+(h.z+h.nz*o*1.9)*r,!c)}});i("#d8382f",4,o=>{for(let[l,c,h]of[[180,190,1],[186,158],[232,152],[262,118],[352,
116],[392,152],[446,160],[450,192],[180,190]])o(l,c,h)});for(let o of[236,398])i("#30343e",4,l=>{for(let c=0;c<=20;c++)l(o+Math.cos(c/20*an)*24,194+Math.
sin(c/20*an)*24,!c)});i("#30343e",2.4,o=>{for(let l=0;l<4;l++)o(90+l*8,130+l*18,1),o(160-l*6,130+l*18)});for(let[o,l,c]of[[540,90,26],[580,164,16],[508,
206,14]])i("#e8a31c",3,h=>{for(let u=0;u<=10;u++){let d=u/10*an-1.57,p=u%2?c*.45:c;h(o+Math.cos(d)*p,l+Math.sin(d)*p,!u)}})}),q0=()=>Ze(512,512,n=>{ht(
12);for(let e=0;e<8;e++)for(let t=0;t<2;t++){let i=.82+te()*.3,r=t*256+e%2*128;for(let a of[0,-512])n.fillStyle=`rgb(${112*i|0},${74*i|0},${52*i|0})`,
n.fillRect(r+a,e*64,256,64),n.fillStyle="rgba(30,14,8,.6)",n.fillRect(r+a,e*64,256,2),n.fillRect(r+a,e*64,2,64)}for(let e=0;e<1400;e++)n.fillStyle=`rg\
ba(30,14,6,${.05+te()*.1})`,n.fillRect(te()*512,te()*512,10+te()*40,1.4)},{rep:!0}),Y0=()=>Ze(512,512,n=>{n.fillStyle="#d9633f",n.fillRect(0,0,512,512),
["#f2c14e","#2f7f86","#f6ead2","#b83b46","#2f7f86","#f2c14e"].forEach((t,i)=>{n.fillStyle=t,n.beginPath(),n.arc(256,256,236-i*38,0,an),n.fill()}),ht(4);
for(let t=0;t<5e3;t++)n.fillStyle=te()>.5?"rgba(255,255,255,.07)":"rgba(0,0,0,.1)",n.fillRect(te()*512,te()*512,3,2)}),Z0=()=>Ze(256,64,(n,e,t)=>{let i=n.
createLinearGradient(0,0,e,t*.6);["#4b5bff","#b04dff","#ff4fa0","#ff8a3c","#ffd23f"].forEach((r,a)=>i.addColorStop(a/4,r)),n.fillStyle=i,n.fillRect(0,
0,e,t)}),J0=()=>Ze(8,128,(n,e,t)=>{let i=n.createLinearGradient(0,0,0,t);i.addColorStop(0,"rgba(255,255,255,.9)"),i.addColorStop(.5,"rgba(255,255,255,\
.3)"),i.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=i,n.fillRect(0,0,e,t)}),i2=[[.16,0,.68,.1],[.84,.06,.13,.4],[.84,.54,.13,.4],[.16,.9,.68,.1],
[.03,.54,.13,.4],[.03,.06,.13,.4],[.16,.45,.68,.1]],r2=[63,6,91,79,102,109,125,7,127,111];function K0(){let t=Ze(256,72,()=>{}),i=t.ctx,r=null,a=s=>{let o=s==
null?"":s.toFixed(1).padStart(5," ");if(o===r)return;r=o,i.fillStyle="#c9dcb0",i.fillRect(0,0,256,72);let l=34;for(let c of o){if(c==="."){i.fillStyle=
"#1f2a22",i.fillRect(l-5,54,7,7),l+=6;continue}i2.forEach(([h,u,d,p],m)=>{i.fillStyle=c!==" "&&r2[+c]>>m&1?"#1f2a22":"rgba(31,42,34,.07)",i.fillRect(l+
h*36,9+u*52,d*36,p*52)}),l+=47}t.needsUpdate=!0};return a(0),{t,scrivi:a}}var $0=()=>Ze(256,256,n=>{n.fillStyle="#fff9ea",n.fillRect(0,0,256,256),n.strokeStyle=
"rgba(47,167,160,.5)",n.lineWidth=5,n.beginPath(),n.arc(128,128,116,0,an),n.stroke(),n.fillStyle="#24305a";for(let e=0;e<60;e++){let t=e%5===0;n.save(),
n.translate(128,128),n.rotate(e/60*an),n.fillRect(t?-3.5:-1,-112,t?7:2,t?18:9),n.restore()}n.font="800 40px system-ui,sans-serif",n.textAlign="center",
n.textBaseline="middle";for(let[e,t,i]of[[12,128,54],[3,204,130],[6,128,206],[9,52,130]])n.fillText(e,t,i)}),op=(n,e)=>Ze(n,e,t=>{let i=t.createLinearGradient(
0,0,0,e);[["#3a2f7d",0],["#a9478f",.34],["#ff8a5c",.56],["#ffd58a",.7]].forEach(([o,l])=>i.addColorStop(l,o)),t.fillStyle=i,t.fillRect(0,0,n,e);let r=n*
.56,a=e*.66,s=Math.min(n,e)*.2;t.fillStyle="#fff0c2",t.beginPath(),t.arc(r,a-s*.35,s,0,an),t.fill(),ht(15),[["#8a3f86",.62,.1],["#5a2f74",.7,.08],["#2\
f2458",.79,.06]].forEach(([o,l,c],h)=>{t.fillStyle=o,t.beginPath(),t.moveTo(0,e);for(let u=0;u<=40;u++)t.lineTo(u/40*n,e*(l+c*Math.sin(u*(.32+h*.13)+h*
2)*.6+c*.4*Math.sin(u*.9+h)));t.lineTo(n,e),t.fill()}),t.fillStyle="#17122f",t.beginPath(),t.moveTo(n*.2,e),t.quadraticCurveTo(r-n*.02,e*.9,r,e*.76),t.
quadraticCurveTo(r+n*.06,e*.9,n*.86,e),t.fill(),t.strokeStyle="#ffd58a",t.lineWidth=Math.max(2,n*.006),t.setLineDash([e*.03,e*.03]),t.beginPath(),t.moveTo(
n*.53,e),t.quadraticCurveTo(r+n*.01,e*.9,r,e*.77),t.stroke(),t.setLineDash([])});var vs=9,$i=2.15,gs=.17,Pr={verso:.42,crolla:.55},kn=Rr,bo=Math.cos(Pr.verso),So=Math.sin(Pr.verso),Pc={z0:39.1,z1:47.6},LS={x:kn.x+bo*(kn.r+kn.h/2),z:kn.
z+So*(kn.r+kn.h/2),r:1.4};function lp(n){if(n==null)return{piega:0,rotola:0};let e=Pr.crolla,t=n<e?Math.sin(n*21)*.07*ge(n/.1)*(1-ge((n-.24)/.16)):0;if(n<
e)return{piega:t+Math.PI/2*ge(Re((n-.2)/(e-.2),0,1))**2,rotola:0};let i=n-e;return{piega:Math.PI/2-.2*Math.abs(Math.sin(i*11))*Math.exp(-i*5),rotola:.34*
ge(i/.9)-.12*ge((i-.8)/.7)}}function Ic({piega:n,rotola:e},t,i,r){let a=t*bo+r*So-kn.r,s=-t*So+r*bo,o=Math.cos(n),l=Math.sin(n),c=a*o+i*l+kn.r;return{
x:kn.x+bo*c-So*(s+e),y:i*o-a*l,z:kn.z+So*c+bo*(s+e)}}var zc=n=>Array.from({length:vs},(e,t)=>{let i=t/vs*6.283+n()*.4,r=(t%3?.66:.3)*kn.r;return{i:t,sorte:n(),
sbanda:n()-.5,giro:n()*6,fase:"dentro",ox:Math.cos(i)*r,oz:Math.sin(i)*r,lx:Math.cos(i+.5)*.16,lz:Math.sin(i+.5)*.16,x:kn.x,y:0,z:kn.z,a:0,p:1.5,vx:0,
vy:0,vz:0,w:0}});function a2(n,e){let t=Math.hypot(n.lx,1,n.lz),i=.12+$i,r=Ic(e,n.ox,i,n.oz),a=Ic(e,n.ox+n.lx/t,i+1/t,n.oz+n.lz/t),s=a.x-r.x,o=a.y-r.y,
l=a.z-r.z;Object.assign(n,{x:r.x,y:r.y,z:r.z,a:Math.atan2(l,s),p:Math.asin(Re(o,-1,1))})}function s2(n,e){let t=Math.cos(n.a),i=Math.sin(n.a),r=Math.cos(
e.a),a=Math.sin(e.a),s=e.x-n.x,o=e.z-n.z,l=t*a-i*r;if(Math.abs(l)<.05)return!1;let c=(s*a-o*r)/l,h=(s*i-o*t)/l;return Math.abs(c)<$i&&Math.abs(h)<$i}function o2(n,e){
let t=0,i=Math.cos(n.a),r=Math.sin(n.a);for(let a of e)if(!a.via&&!a.inAlto&&!a.sotto&&!a.cade&&Math.abs(a.rx-n.x)<3&&Math.abs(a.rz-n.z)<3)for(let s of[
.28,-.28]){let o=a.rx+Math.cos(a.ra)*s,l=a.rz+Math.sin(a.ra)*s,c=Re((o-n.x)*i+(l-n.z)*r,-$i,$i),h=n.x+i*c-o,u=n.z+r*c-l,d=Math.hypot(h,u),p=gs+.32;if(d>=
p||d<1e-6)continue;let m=h/d,g=u/d,f=p-d;n.x+=m*f,n.z+=g*f;let v=c*(i*g-r*m),x=$i*$i/3,y=a.vxu*m+a.vzu*g-(n.vx*m+n.vz*g+n.w*v);if(y<=0)continue;let _=1.25*
y/(1+v*v/x);n.vx+=m*_,n.vz+=g*_,n.w+=v*_/x,t=Math.max(t,y)}return t}function eg(n,e,t,i){let r=lp(e);for(let a of n){if(a.fase==="dentro"){if(a2(a,r),
e==null||e<Pr.crolla-.03+a.i*.055)continue;let m=1.8+3.2*a.sorte;Object.assign(a,{fase:"libera",a:Pr.verso*.35+a.sbanda*.34,vx:m,vz:6.3-3.2*a.i/(vs-1),
vy:.5+.6*a.sorte,w:a.sbanda*.5})}if(!(t>0)||a.fase==="ferma"&&!i.some(m=>Math.abs(m.rx-a.x)<3&&Math.abs(m.rz-a.z)<3))continue;let o=(po(a.x,a.z)?qn(a.
x,a.z):-13)+gs,l=null;for(let m of n)m.i<a.i&&m.fase!=="dentro"&&m.y<a.y+.1&&s2(a,m)&&(o=Math.max(o,m.y+gs*1.9),l=m);if(a.y<o+.5){let m=o2(a,i);m>0&&(a.
fase="libera",m>2&&(a.vy=Math.max(a.vy,Math.min(3,.8+m*.22))))}let c=Math.cos(a.a),h=Math.sin(a.a),u=a.vx*c+a.vz*h,d=-a.vx*h+a.vz*c,p=a.y<=o+.01;if(p&&
(u*=Math.exp(-4.5*t),d*=Math.exp(-.55*t),d-=Math.sign(d)*Math.min(Math.abs(d),.9*t),a.w*=Math.exp(-3*t)),p&&l){let m=Math.sin(l.a-a.a)*Math.sign(Math.
cos(l.a-a.a));a.w+=Re(m*9,-3,3)*t*3,d+=(a.z>46.4?-5:5)*t}a.vx=c*u-h*d,a.vz=h*u+c*d,a.x+=a.vx*t,a.z+=a.vz*t,a.a+=a.w*t,a.giro+=d/gs*t,(a.z<Pc.z0&&a.vz<
0||a.z>Pc.z1&&a.vz>0)&&(a.z=Re(a.z,Pc.z0,Pc.z1),a.vz*=-.4),a.vy-=gr*t,a.y+=a.vy*t,a.p*=Math.exp(-(a.y<o+1?13:4)*t),a.y<=o&&(a.y=o,a.vy=a.vy<-2.4?-a.vy*
.32:0),p&&Math.hypot(a.vx,a.vz)<.04&&Math.abs(a.w)<.05&&Math.abs(a.p)<.01&&Object.assign(a,{fase:"ferma",vx:0,vz:0,w:0,p:0})}}var Zn=H("#c9d0da"),Qt=H("#d9a441"),da=H("#3a3a46"),Lc=H("#ff9aa8"),Ir=n=>[n,n,n],xe=(n,...e)=>n?n.clone().multiply(K(...e)):K(...e);function Uc(n,e,t,i,r=26){
let a=e/2,s=new Float32Array((r+1)*18),o=new Float32Array(s.length),l=[],c=[],h=new Oe;for(let u=0;u<=r;u++){for(let d of[1,0,.5,.5,.5,.5])l.push(u/r,
d);if(u){let d=u*6-6,p=d+6;c.push(d,d+1,p,p,d+1,p+1,d+2,p+2,d+3,p+2,p+3,d+3,d+4,d+5,p+4,p+4,d+5,p+5)}}return h.setAttribute("position",new lt(s,3)),h.
setAttribute("normal",new lt(o,3)),h.setAttribute("uv",new we(l,2)),h.setIndex(c),h.userData.piega=u=>{let d=n/2,p=n/r*.5,m=0;for(let g=0;g<=r;g++){let f=(g/
r-.5)*n,v=u(f),x=Math.max(-d,f-p),y=Math.min(d,f+p),_=(u(y)-u(x))/(y-x),b=Math.hypot(1,_);for(let M=0;M<6;M++,m+=3)s[m]=f,s[m+1]=M===3||M===5?v-t:v,s[m+
2]=M===1||M>3?a:-a,o[m]=M<2?-_/b:0,o[m+1]=M<2?1/b:0,o[m+2]=M<2?0:M<4?-1:1}h.attributes.position.needsUpdate=h.attributes.normal.needsUpdate=!0},h.userData.
piega(i),h}function Dc(n,e,t,i,r,a=!0,s=n){let o=(g,f)=>Array.from({length:6},(v,x)=>{let y=x/6*Yt+Yt/12;return[g,Math.cos(y)*i*f,Math.sin(y)*i*f]}),l=-t/
2,c=t/2,h=i*3.2,u=H("#f0c890"),d=(g,f,v,x,y,_)=>{let b=o(f,v),M=o(x,y);for(let S=0;S<6;S++){let T=(S+1)%6,R=_(S);g.quad(g.v3(e,b[T]),g.v3(e,b[S]),g.v3(
e,M[S]),g.v3(e,M[T]),R)}},p=g=>r.map(f=>f*[1.06,.92,.8,.8,.92,1.06][g]),m=a?i*1.9:0;d(n,l+m,1,c-h,1,p),d(s,c-h,1,c-h*.3,.34,()=>u),d(n,c-h*.3,.34,c,.02,
()=>a?da:r.map(g=>g*.8)),a?(n.da(e,new ke(i*.96,i*.96,m*.62,12).rotateZ(Math.PI/2).translate(l+m*.72,0,0),Zn),n.da(e,new ke(i*.9,i*.8,m*.5,12).rotateZ(
Math.PI/2).translate(l+m*.2,0,0),Lc)):n.poli(e,o(l,1),p(1))}function Nc(n,e,t,i,r,a,s){n.da(e,ut(t,i,r,.16,.07,3),a,{ao:.7,su:1.05});let o=t*.52,l=-t/
2+o/2+.05;n.da(xe(e,l,-.004,0),ut(o,i+.035,r+.03,.1,.02,2),s[0],{ao:.7}),s.slice(1).forEach((c,h)=>n.da(xe(e,l-o*.22+h*o*.24,-.002,0),ut(o*.12,i+.05,r+
.04,.03,.01,1),c,{ao:.75}))}function tg(n,e,t,i,r){let a=r*.62,s=i/2;n.prisma(t,[[-s,0],[s,0],[s,a*.78],[s*.7,a*.82],[-s*.7,a],[-s,a]],r,Ir(.86),{ao:.55}),
e.da(xe(t,s+.003,a*.4,0,0,0,-Math.PI/2),new vt(a*.28,14).rotateX(-Math.PI/2),[.03,.03,.04]),n.da(xe(t,0,a*.9,0,.16,0,-.13),new pt(i*.74,.03,r*.42),Ir(
1.25)),n.da(xe(t,.02,a*.96,0,0,0,-.13),new ke(.11,.11,.04,12),Qt);for(let o of[-1,1])for(let l=0;l<4;l++)e.box(xe(t,-s*.5+l*s*.34,a*.25,o*r/2),.05,a*.4,
.02,da)}function Oc(n,e,t,i){e.cil(t,.05,.05,.34,8,Ir(1)),n.tornio(xe(t,0,.22,0),[[0,0],[.21,.01],[.23,.06],[.13,.13],[.11,.34],[.19,.4],[.2,.45],[.15,
.5],[0,.51]],20,i,{ao:.75,su:1.1})}function Bc(n,e,t,i=2){let r=new si(t,i),a=r.attributes.position,s=new P;for(let o=0;o<a.count;o++){s.fromBufferAttribute(
a,o);let l=s.clone().normalize(),c=.86+.2*Math.sin(l.x*7+1.3)*Math.sin(l.y*8+.4)*Math.sin(l.z*6.4+2)+.1*Math.sin(l.x*17+l.z*13);s.multiplyScalar(c),a.
setXYZ(o,s.x,s.y,s.z)}r.computeVertexNormals(),n.da(e,r,(o,l,c)=>{let h=.72+.5*(Math.hypot(o,l,c)/t-.72);return[h,h*.985,h*.95]})}var ng={x:64.6,z:21.8},Gc=new P,l2=new P,To=new Pe,ig=new Pe,Fc=new ct,rg=new Et(0,0,0,"YXZ"),ag=new P(1,1,1),c2=9;function hp(n){let{tira:e,colpo:t}=Cr,
i=Ee.alto;if(n==null)return{gira:Ee.girato,arco:0};if(n<e)return{gira:Ee.girato+Math.sin(n*160)*.006,arco:0};if(n<t){let a=(n-e)/(t-e);return{gira:Ee.
girato*(1-a*a*(1.6-.6*a)),arco:.25*Math.sin(a*Math.PI)}}let r=n-t;return{gira:-.035*Math.sin(r*34)*Math.exp(-r*9),arco:i*(ge(r/.07)+.85*Math.sin(r*52)*
Math.exp(-r*4.2)*ge(r/.04))}}var kc=class{constructor(e,t,i=20,r=7){let a=[];Object.assign(this,{n:i,l:r,p:new Float32Array((i+1)*r*3),q:new Float32Array(
(i+1)*r*3)});for(let o=0;o<i;o++)for(let l=0;l<r;l++){let c=o*r+l,h=o*r+(l+1)%r;a.push(c,c+r,h,h,c+r,h+r)}let s=new Oe;s.setAttribute("position",new lt(
this.p,3)),s.setAttribute("normal",new lt(this.q,3)),s.setIndex(a),this.m=new ve(s,t),Object.assign(this.m,{frustumCulled:!1,castShadow:!0,receiveShadow:!0}),
e.add(this.m)}tendi(e,t,i,r,a,s){let{n:o,l,p:c,q:h}=this,u=t.x-e.x,d=t.z-e.z,p=Math.hypot(u,d)||1,m=-d/p,g=u/p,f=0;for(let v=0;v<=o;v++){let x=v/o,y=Math.
sin(Math.PI*x),_=i*(1-.35*y)+a*y*Math.sin(s*95),b=e.x+u*x+m*_,M=e.z+d*x+g*_,S=fe(e.y,t.y,x)+a*.5*y*Math.cos(s*83);for(let T=0;T<l;T++){let R=T/l*Yt,N=Math.
cos(R),D=Math.sin(R);c[f]=b+m*N*r,h[f++]=m*N,c[f]=S+D*r,h[f++]=D,c[f]=M+g*N*r,h[f++]=g*N}}this.m.geometry.attributes.position.needsUpdate=this.m.geometry.
attributes.normal.needsUpdate=!0}};function h2(){let n=new ze,e=H("#ffcf5e"),t=H("#20407f");return n.da(K(0,0,0),new Vt([[.01,0],[.08,.3],[.27,.95],[.22,
1.35]].map(i=>new ae(...i)),18).scale(1,1,.5),e,{ao:.75,su:1.1}),n.da(K(0,.72,.135),new vt(.05,10),[.05,.04,.06]),n.tornio(null,[[.2,1.25],[.26,1.3],[
.36,2.5],[.4,2.55]],24,H("#1c1c2a")),n.tornio(null,[[.42,2.55],[.45,2.6],[.45,2.74],[.42,2.8]],24,e),n.tornio(null,[[.42,2.8],[.5,3.4],[.52,5],[.47,6.6],
[.3,7.05],[0,7.1]],26,(i,r,a)=>{let s=.8+.5*Math.abs(Math.sin(r*3.1+Math.atan2(a,i)*2+Math.sin(r*7)*.7));return t.map(o=>o*s)}),n.tornio(null,[[.525,4.7],
[.545,4.74],[.545,4.9],[.525,4.94]],26,e),n.geo()}function u2(){let n=new ze,{r:e,h:t}=Rr,i=H("#2bb3a6"),r=H("#fff4dc");return n.tornio(null,[[0,.01],
[e-.08,.01],[e,.1],[e,.3],[e,.31],[e,t*.56],[e,t*.56+.01],[e,t*.7],[e,t*.7+.01],[e,t-.22],[e,t-.21],[e,t-.06],[e-.03,t],[e-.1,t-.04],[e-.1,.2],[0,.2]],
34,(a,s,o)=>Math.hypot(a,o)<e-.06?i.map(l=>l*.5):s<.305||s>t-.215||s>t*.56+.005&&s<t*.7+.005?r:i,{ao:.75}),n.geo()}function sg(n){let{S:e}=n,t=n.mat.lucido,
i=(k,J=t,X=!0)=>{let he=new ve(k,J);return he.castShadow=X,he.receiveShadow=!0,e.add(he),he},r=new _t,a=Uc(Ee.lungo,Ee.mezza*2,Ee.spesso,()=>Ee.spesso,
44),s=new ve(a,new Te({map:Rc(24,["#e9eef4","#20283a","#cfd7e2"],2048,256),roughness:.38,metalness:.36,envMapIntensity:.9}));s.castShadow=s.receiveShadow=
!0,s.position.x=Ee.lungo/2-Ee.perno,s.frustumCulled=!1;let o=new ze;o.cil(null,.16,.16,.3,14,Qt),o.cil(null,.24,.2,.08,14,Qt,{y0:.3});let l=new ve(o.geo(),
t);l.castShadow=!0,r.add(s,l);let c=new ze;c.cil(null,.3,.26,.12,20,Ir(.6)),c.cil(null,.13,.13,.16,12,Qt);let h=new ve(c.geo(),n.mat.cromo);h.position.
y=Ee.spesso,r.add(h),r.position.set(wr.x,0,wr.z),e.add(r);let u=new Te({color:"#e5342f",roughness:.5}),d=[new kc(e,u),new kc(e,u)],p=i(pi(Array.from({
length:12},(k,J)=>{let X=J/12*Yt,he=.5+.1*Math.sin(X*2+1)+.05*Math.sin(X*3);return[Math.cos(X)*he*1.25,.03*Math.sin(X*2),Math.sin(X)*he]}),.07,40,7,!0),
u),m=new ze,g=new ze;Oc(m,g,null,H("#ff5a4d"));let f=new _t;for(let[k,J]of[[m.geo(),t],[g.geo(),n.mat.cromo]]){let X=new ve(k,J);X.castShadow=!0,f.add(
X)}e.add(f);let v=new br(e,new je({color:"#0c1458",transparent:!0,opacity:0,depthWrite:!1}),{spesso:0,alza:.03,giri:3,quota:cp}),x=new br(e,n.mInchiostro,
{spesso:.05,alza:.035,quota:cp}),y=new br(e,new je({color:"#2743c8",transparent:!0,opacity:0,depthWrite:!1}),{onde:0,spesso:.01,foro:.88,giri:1,alza:.04,
ordine:2,quota:cp}),_=i(h2());_.visible=!1;let b=[0,1,2].map(()=>{let k=i(new At(.17,12,9).scale(1,1.25,1),n.mInchiostro);return k.visible=!1,k}),M=[0,
1,2].map(()=>{let k=new ve(new dr(.86,1,48).rotateX(-Math.PI/2),new je({color:"#8fb0ff",transparent:!0,opacity:0,depthWrite:!1}));return k.renderOrder=
3,e.add(k),{m:k,t:9}}),S=new ze;Bc(S,null,.62,3);let T=i(S.geo(),new Te({vertexColors:!0,roughness:.95}));T.visible=!1,Object.assign(T.userData,{x:null,
bagna:0});let R=new ze;Nc(R,null,1,.86,.5,H("#fff8f0"),[H("#7a4dd8"),H("#fffaf0"),H("#ffd23f")]);let N=new cn(R.geo(),n.mat.opaco,4);Object.assign(N,{
castShadow:!0,receiveShadow:!0,frustumCulled:!1}),e.add(N);let D=new ve(u2(),new Te({vertexColors:!0,roughness:.28,side:Ut}));D.castShadow=D.receiveShadow=
!0,D.matrixAutoUpdate=!1,e.add(D);let I=new ze,F=new ze;Dc(I,null,$i*2,gs,[1,1,1],!1,F);let G=new cn(I.geo(),t,vs),W=new cn(F.geo(),n.mat.opaco,vs);["\
#e5342f","#2f6fe0","#ffc531","#2fae66","#ff7a2f","#8a4fd8","#22b8cf","#ff6fa3","#f3efe6"].forEach((k,J)=>G.setColorAt(J,new be(k)));for(let k of[G,W])
k.castShadow=k.receiveShadow=!0,k.frustumCulled=!1,e.add(k);n.mosse={gira:r,rg:a,gancio:l,fili:d,anello:p,pB:f,orlo:v,macchia:x,avviso:y,penna:_,gocce:b,
onde:M,palla:T,gomme:N,vaso:D,corpi:G,punte:W,arco:null}}function cp(n,e){return Math.max(-.36,qn(n,e))}function wo(n,e,t,i=1){let r=n.mosse.onde.reduce(
(a,s)=>s.t>a.t?s:a);Object.assign(r,{t:0,x:e,z:t,forza:i})}function d2(n,e,t,i){let r=n.mosse,a=e.scatto,s=hp(a),o=a==null;(r.arco!==s.arco||o!==r.giu)&&
(r.rg.userData.piega(x=>Ki(x+Ee.lungo/2,s.arco)),r.arco=s.arco,r.giu=o),r.gira.rotation.y=-s.gira;let l=Ki(Er.d+Ee.perno,s.arco);r.gancio.position.set(
Er.d,l,Er.v);let c=mo(Er.d,Er.v,s.gira),h=Gc.set(dn.x,.24,dn.z),u=l2.set(c.x,l+.18,c.z),d=Math.hypot(u.x-h.x,u.z-h.z),p=Re(d/11,0,1),m=fe(.1,.062,p),g=e.
pizzico?.3*Math.exp(-e.pizzico.eta*5):a!=null?.05:0,f=a>=Cr.colpo;for(let x of[0,1])r.fili[x].m.visible=!f,f||r.fili[x].tendi(h,u,x?-.17:.17,m,g,t+x*.4);
if(r.anello.visible=f,f){let x=Re((a-Cr.colpo)/.75,0,1),y=r.anello;y.position.set(fe(dn.x,ng.x,x),.3*(1-x)+.06+9*x*(1-x),fe(dn.z,ng.z,x)),y.rotation.set(
(1-x)*11,.6+x*4,(1-x)*5)}let v=Re((a??0)/.58,0,1);if(r.pB.position.set(go.x-2.1*v,4.2*v*(1-v)+.2*v,go.z+2.5*v),r.pB.rotation.set(v*(Yt+1.35),0,v*(Yt+.4)),
a!=null&&a<1&&!(r.fatto>=1)&&(r.fatto=1,i.schizzi(go.x,.3,go.z,10,"#ffe9c4",3,4)),a>=Cr.colpo&&!(r.fatto>=2)&&(r.fatto=2,a<1.5)){i.schizzi(dn.x,.4,dn.
z+.3,20,"#dff0ff",4,4,1.3);for(let x=0;x<3;x++)wo(n,zn.x-1.5+x*1.4,zn.z+(x%2?-.6:.5),1+x*.15);for(let x=0;x<8;x++)i.nuvola(Ee.x1-.5+Math.cos(x*.8)*.4,
.1,Ee.z+Math.sin(x*.8)*1.2,Math.cos(x*.8)*2,Math.sin(x*.8)*2,.2,.6)}if(a>.25&&a<Cr.colpo&&Math.random()<.8){let x=mo(8+Math.random()*2,Ee.mezza,s.gira);
fo(x.x,x.z,-.2)&&i.schizzi(x.x,.2,x.z,3,"#2f4fe0",3,3.4)}}function p2(n,e,t,i){let r=n.mosse,a=e.inchiostro;if(!a){r.penna.visible=r.gocce[0].visible=
r.gocce[1].visible=r.gocce[2].visible=!1,r.orlo.via(),r.macchia.via(),r.avviso.via();return}let s=a.eta,o=qn(a.x,a.z),l=ge(s/.6),c=ge((s-2.7)/.7),h=[1.35,
1.7,2.1];if(r.penna.visible=s<3.5,r.penna.visible){let p=s>.6&&s<2.5?Math.sin(t*31)*.025:0,m=1.15+8*(1-l)+10*c+p;r.penna.position.set(a.x+(1-l)*3+c*4,
o+m,a.z-(1-l)*5-c*6),r.penna.rotation.set(-.72,0,-.42+p)}r.gocce.forEach((p,m)=>{let g=(s-h[m]+.4)/.4,f=Re((s-h[m])/.22,0,1);p.visible=g>0&&f<1,p.visible&&
(p.position.set(a.x+(m-1)*.22*f,o+fe(1.02,.1,f*f),a.z+m%2*.16*f),p.scale.setScalar(ge(Re(g,0,1))*(.8+m*.16)))});for(let p=0;p<3;p++)s>h[p]+.22&&!(a.viste>
p)&&(a.viste=p+1,s<h[p]+.6&&i.schizzi(a.x,o+.1,a.z,8,"#2f4fe0",3,2.6));e.viste=a.viste;let u=a.rx*(.35+.65*a.livello)*(a.livello>.01?1:0),d=(a.rz+.1)*
a.livello;if(r.macchia.stendi(a,u,d,.5+.5*a.livello),r.orlo.stendi(a,u?u+.1:0,d+.1),r.orlo.m.material.opacity=.55*ge(a.livello*3),s<2){let p=.9+.1*Math.
sin(t*11);r.avviso.stendi(a,a.rx*p,(a.rz+.1)*p),r.avviso.m.material.opacity=.8*ge(s/.25)}else r.avviso.via()}function f2(n,e,t){let i=n.mosse.palla,r=i.
userData,a=e.palla;if(i.visible=!!a&&a.eta>a.avviso-.75,!i.visible){Object.assign(r,{x:null,bagna:0,tuffa:!1});return}let s=Re((a.avviso-a.eta)/.75,0,
1),o=.6,l=a.x-a.dx*s*2.6,c=a.z-a.dz*s*2.6,h=l-r.x,u=c-r.z,d=r.x==null?0:Math.hypot(h,u);d>1e-4&&d<1.5&&i.quaternion.premultiply(Fc.setFromAxisAngle(Gc.
set(u/d,0,-h/d),d/o)),r.x=l,r.z=c;let p=fo(l,c,-.3);r.bagna=Re(r.bagna+(p?.06:-.2),0,1),p&&!r.tuffa&&(r.tuffa=!0,wo(n,l,c,.8),t.schizzi(l,.2,c,16,"#2f\
4fe0",3,5)),i.position.set(l,qn(l,c)+o+a.salto+3.5*s*(2-s)-1.1*r.bagna,c),i.scale.setScalar(1-ge(a.fuori))}function og(n,e,t,i,r){let a=n.mosse;d2(n,e,
i,r),p2(n,e,i,r),f2(n,e,r);for(let c of a.onde){c.t+=t;let h=c.t/1.1;if(c.m.visible=h<1,!c.m.visible)continue;let u=(.3+1.9*Math.sqrt(h))*c.forza;c.m.
position.set(c.x,.11,c.z),c.m.scale.set(u,1,u),c.m.material.opacity=.6*(1-h)**1.5}e.gomme.forEach((c,h)=>{h<4&&a.gomme.setMatrixAt(h,To.compose(Gc.set(
c.x,qn(c.x,c.z),c.z),Fc.setFromEuler(rg.set(0,-c.a,0)),ag))}),a.gomme.count=Math.min(4,e.gomme.length),a.gomme.instanceMatrix.needsUpdate=!0;let s=lp(
e.crollo),o=Ic(s,0,0,0),l=Pr.verso;a.vaso.matrix.makeRotationY(-l).multiply(To.makeRotationZ(-s.piega)).multiply(ig.makeRotationY(l+s.rotola*.87)),a.vaso.
matrix.setPosition(o.x,o.y,o.z);for(let c of e.matite)Fc.setFromEuler(rg.set(0,-c.a,c.p)),To.compose(Gc.set(c.x,c.y,c.z),Fc,ag).multiply(ig.makeRotationX(
c.giro)),a.corpi.setMatrixAt(c.i,To),a.punte.setMatrixAt(c.i,To);a.corpi.instanceMatrix.needsUpdate=a.punte.instanceMatrix.needsUpdate=!0,e.crollo>=Pr.
crolla&&!a.crollato&&(a.crollato=!0,e.crollo<1.4&&r.schizzi(o.x+2,.3,o.z+.8,14,"#fff4dc",3,3))}function lg(n){let e=n.mosse;Object.assign(e,{fatto:0,crollato:!1,
arco:null});for(let t of e.onde)t.t=c2;e.palla.userData.x=null}var g2=["#e0353a","#2f6fe0","#ffc531","#2fae66","#f3efe6"],v2=[1,-1].map(n=>Ji.map(e=>{let t=e.x+e.nx*Tc*n,i=e.z+e.nz*Tc*n;return{x:t,z:i,p:e,t:e.i/Zi,
s:n,libero:F0(t,i)>Tc-.03}})),cg=(n,e,t,i)=>{let{u:r,v:a}=co(n,e,t);return Math.abs(r)<n.l/2+i&&Math.abs(a)<n.w/2+i},x2=(n,e)=>[0,1.57,3.14,4.71].every(
t=>po(n+Math.cos(t)*.7,e+Math.sin(t)*.7)),y2=(n,e)=>n>Ee.x1-2.6&&n<Ee.x1+2.6&&Math.abs(e-Ee.z)<Ee.mezza+.5,_2=(n,e)=>n>Ee.x0-1.6&&n<Ee.x0+3.6&&e>Ee.z-
Ee.mezza-.5&&e<Ee.z+Ee.mezza+2.4,M2=(n,e)=>!x2(n,e)||_2(n,e)||fo(n,e,.3)||Math.hypot(n-dn.x,e-dn.z)<.95||hs.some(t=>cg(t,n,e,.78))||us.some(t=>cg(t,n,
e,.5))||Cc.some(t=>Math.hypot(t.x-n,t.z-e)<t.r+.4),b2=n=>n>.9||n<.1?"molletta":n<.42?"puntina":n<.62?"gommina":n<.82?"truciolo":"puntina";function hg(){
let n=vr(37),e=rs(v2.flatMap(t=>t.filter(i=>i.libero)),(t,i)=>{if(M2(t.x,t.z))return null;let r=n(),a=n(),s=i%5===3,o=s?b2(t.t):"graffetta",l={tipo:o,
graffetta:!s,porta:y2(t.x,t.z),ry:-t.p.a+(r-.5)*.7,s:1+a*.08,alza:0,c:g2[(i*3+(i/5|0))%5]};return o==="graffetta"?Object.assign(l,{rx:(a-.5)*.14,alza:.07}):
o==="puntina"?Object.assign(l,{ry:r*6.3,rx:a*.16-.08}):o==="molletta"?Object.assign(l,{c:["#1d2430","#e0353a","#2f6fe0","#ffc531"][i%4]}):o==="gommina"?
Object.assign(l,{c:["#ff8fa6","#7fd0c0","#ffd36b"][i%3],ry:r*6.3}):o==="truciolo"&&Object.assign(l,{tipo:i%2?"trucioloRosso":"trucioloBlu",c:"#ffffff",
ry:r*6.3,rx:a*.2-.1,alza:.02}),l});for(let t of e)t.y=t.alza;return{pezzi:e}}var S2=H("#a8703d"),Vc=H("#5b3520"),Hc=H("#1c1c26"),Qi=H("#fffaf0"),bn=(n,e=0)=>K(n.x,e,n.z,-(n.a||0)),T2=()=>{let n=new ze,e=.055,t=[[.2,.03],[-.3,.03],
[-.42,-.05],[-.3,-.13],[.32,-.13],[.47,.01],[.32,.16],[-.36,.16],[-.52,.02],[-.4,-.2],[-.05,-.21]].map(([i,r],a)=>[i,e+(a>7?.05:a<2?.02:0),r]);return n.
da(null,pi(t,e,34,5),[1,1,1],{ao:.72,su:1.12}),n.geo()},ug=n=>{let e=new ze,t=40,i=[H("#c98f52"),H("#f2cf98"),H("#ffe3b4"),n],r=[.05,.2,.29,.37],a=[.2,
.11,.05,.02],s=(o,l)=>{let c=o/t*Yt*1.22,h=r[l]*(l>1?1+.05*Math.abs(Math.sin(c*9)):1);return[Math.cos(c)*h,.012+a[l]+c*.014,Math.sin(c)*h]};for(let o=0;o<
t;o++)for(let l=0;l<3;l++){let c=Math.sin(o/t*Yt*1.22*9)>0?.9:1.05,h=i[l].map(v=>v*c),u=i[l+1].map(v=>v*c),d=s(o,l),p=s(o+1,l),m=s(o+1,l+1),g=s(o,l+1),
f=l===2?n:u;e.tri(d,p,m,h,h,f),e.tri(d,m,g,h,f,f)}return e.geo()},w2={graffetta:T2,puntina:()=>{let n=new ze;return n.tornio(null,[[0,0],[.05,.02],[.05,
.07],[.17,.09],[.18,.12],[.1,.16],[.09,.25],[.15,.28],[.155,.31],[.12,.33],[0,.335]],14,(e,t)=>t<.08?[.8,.84,.9]:[1,1,1],{ao:.8,su:1.1}),n.geo()},molletta:()=>{
let n=new ze;n.prisma(K(0,0,0,Math.PI/2),[[-.17,0],[.17,0],[.05,.24],[-.05,.24]],.5,[1,1,1],{ao:.7});for(let e of[1,-1])n.da(K(0,.03,e*.16),pi([[-.12,
.01,0],[-.13,.02,e*.2],[-.07,.03,e*.36],[.07,.03,e*.36],[.13,.02,e*.2],[.12,.01,0]],.022,16,5),[1.9,2,2.1]);return n.geo()},gommina:()=>{let n=new ze;
return n.da(K(-.09,0,0),ut(.3,.3,.19,.07,.04,2),[1,1,1],{ao:.75}),n.da(K(.13,0,0),ut(.2,.29,.185,.06,.04,2),[1.25,1.25,1.25],{ao:.8}),n.geo()},trucioloRosso:()=>ug(
H("#e0353a")),trucioloBlu:()=>ug(H("#2f6fe0"))};function dg(n){n.mat.cromo.envMapIntensity=1.1,n.mat.cromo.roughness=.22,n.sera=[];let e={W:n,S:n.S,FO:n.
FO,FL:n.FL,FC:n.FC,FN:n.FN,metti:n.metti};ht(61),E2(e),A2(e),C2(e),R2(e),P2(e),I2(e),L2(e),U2(e),D2(e),N2(e),sg(n),es(n,hg().pezzi,w2,new Te({vertexColors:!0,
roughness:.3,side:Ut}),"#ffe9c4")}function E2({W:n,FO:e,FL:t,FC:i,metti:r}){let o=[],l=[],c=[],h=[],u=[],d=hc(Ri,.14),p=new oi(new It(d.map(([I,F])=>new ae(
I,-F)))).rotateX(-Math.PI/2),m=p.attributes.position;for(let I=0;I<m.count;I++)o.push(m.getX(I),0,m.getZ(I)),l.push(0,1,0),c.push(m.getX(I)/14,-m.getZ(
I)/14),h.push(1,1,1);u.push(...p.index.array);let g=0;{let I=o.length/3,F=p.index.array;for(let G=0;G<m.count;G++)o.push(m.getX(G),-1.25,m.getZ(G)),l.
push(0,-1,0),c.push(0,0),h.push(.05,.05,.05);for(let G=0;G<F.length;G+=3)u.push(I+F[G],I+F[G+2],I+F[G+1])}let f=[0,1,2,3,4].map(I=>{let F=I/4*Math.PI/
2;return[.14-.14*Math.sin(F),.14*Math.cos(F)-.14,1.3-.16*I,F]}).concat([[0,-.5,.62,1.57],[0,-1.25+.1,.42,1.57],[.12,-1.25,.2,2.4],[1.3,-1.25,.06,3.1]]),
v=f.map(([I])=>hc(Ri,I));Ri.forEach((I,F)=>{let G=(F+1)%Ri.length,W=Ri[G],k=Math.hypot(W[0]-I[0],W[1]-I[1]),J=(W[1]-I[1])/k,X=-(W[0]-I[0])/k,he=o.length/
3;f.forEach(([,ne,q,V],Q)=>{for(let[ue,ce]of[[v[Q][F],g],[v[Q][G],g+k]])o.push(ue[0],ne,ue[1]),l.push(J*Math.sin(V),Math.cos(V),X*Math.sin(V)),c.push(
ce/14,Q*.012+.3),h.push(q,q,q)});for(let ne=0;ne<f.length-1;ne++){let q=he+ne*2;u.push(q,q+1,q+3,q,q+3,q+2)}g+=k});let x=new Oe;for(let[I,F,G]of[["pos\
ition",o,3],["normal",l,3],["uv",c,2],["color",h,3]])x.setAttribute(I,new we(F,G));x.setIndex(u);let y=new Te({map:V0(),vertexColors:!0,roughness:.58,
envMapIntensity:.8}),_=sp,b={velo:{value:H0()},vk:{value:new gt(_.x0,_.z0,1/(_.x1-_.x0),1/(_.z1-_.z0))}};y.onBeforeCompile=I=>{Object.assign(I.uniforms,
b),I.vertexShader=`varying vec3 vP;
`+I.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vP=position;`),I.fragmentShader=`varying vec3 vP;uniform sampler2D velo;uniform vec4 vk;
`+I.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
  if(vP.y>-.2){vec2 q=(vP.xz-vk.xy)*vk.zw;vec4 v=texture2D(velo,vec2(q.x,1.-q.y));vec3 c=pow(v.rgb/max(v.a,.004),vec3(2.2));
  diffuseColor.rgb=mix(diffuseColor.rgb,c,v.a);}`)},r(x,y);let M=hc(Ri,1.3);M.forEach((I,F)=>{let G=M[(F+1)%M.length],W=(k,J)=>[k[0],J,k[1]];e.quad(W(
G,-3),W(I,-3),W(I,-1.25),W(G,-1.25),Vc.map(k=>k*.35),Vc.map(k=>k*.7))});for(let[I,F]of[[-1,-2],[-1,54.4],[58,54.6],[67.8,54.4],[57.8,25.4],[70.1,2]])e.
box(K(I,Gt,F),1.5,-Gt-1.25,1.5,Vc,{ao:.35,su:.8});let S=71.4,T=83,R=34.2,N=(S+T)/2,D=T-S;e.box(K(N,Gt+.4,20),D,-Gt-1.25-.4,28.4,Vc,{ao:.35,su:.9}),[0,
1,2].forEach(I=>{let F=-4.7-I*3.75,G=K(N,F,R+.02),W=S2.map(k=>k*(.92-I*.16));e.da(xe(G,0,-.02,0,0,Math.PI/2),ut(D-.7,3.4,.42,.2,.08),W,{ao:.8}),i.da(xe(
G,0,.2,.62),new ke(.1,.1,2.6,10).rotateZ(Math.PI/2),Qt);for(let k of[-1,1])i.da(xe(G,k*1.1,.2,.45),new ke(.08,.08,.4,8).rotateX(Math.PI/2),Qt)})}function A2({
W:n,S:e,FO:t,FL:i,FC:r,metti:a}){let s=q0();s.repeat.set(16,13);let o=a(new rt(330,260).rotateX(-Math.PI/2),new Te({map:s,roughness:.8}),{ombra:!1});o.
position.set(41,Gt,20),n.pavimento=o.material;let l=a(new ke(12.5,12.7,.3,60).translate(0,.15,0),[new Te({color:"#8d3f2a",roughness:1}),new Te({map:Y0(),
roughness:1}),new Te({color:"#8d3f2a"})],{ombra:!1});l.position.set(79,Gt,43),l.rotation.y=.5;let c=new ze,h=H("#ee9a48"),u=H("#b55c24"),d=H("#fff0da"),
p=Ai(3.1,1.75,2.6,34,18),m=p.attributes.position;for(let x=0;x<m.count;x++){let y=m.getX(x),_=m.getZ(x),b=.34*Math.exp(-((y-.5)**2+(_-.7)**2)*1.3);m.setY(
x,Math.max(-.9,m.getY(x))*(1-b))}p.computeVertexNormals(),c.da(K(0,.95,0),p,(x,y,_)=>{let b=Math.atan2(_-.5,x-.3),M=Math.hypot(x,_*1.15);return y>-.2&&
M>.9&&Math.sin(b*11+M*.8)>.42?u:h},{ao:.6,su:1.05});let g=K(1.5,1.42,1.75,-.55);for(let x of[-.55,.5])c.da(xe(g,x,-1.1,.85,-.1),Ai(.42,.3,.75,12,8),d);
c.da(g,Ai(1.12,.95,1,18,12),(x,y,_)=>_>.45&&y<.1?d:y>.5&&Math.abs(Math.sin(x*6))>.75?u:h,{ao:.75});for(let x of[-1,1])c.da(xe(g,x*.66,.82,-.1,x*.3,-.15,
-x*.3),new Ti(.42,.72,4),h),c.da(xe(g,x*.66,.8,.06,x*.3,-.15,-x*.3),new Ti(.25,.5,4),Lc),c.da(xe(g,x*.42,.06,.92,x*.35),new Ct(.17,.035,5,10,Math.PI).
rotateZ(Math.PI),Hc);c.da(xe(g,0,-.12,1.02),Ai(.12,.09,.08,8,6),Lc),c.da(null,pi([[-2.9,.6,-.3],[-3.2,.55,1],[-2.6,.5,2.3],[-1.2,.5,3],[.3,.5,3.25]],.44,
24,9),x=>Math.sin(x*5.2)>.4?u:x>-.1?d:h,{ao:.75}),c.da(K(.3,.5,3.25),Ai(.5,.44,.44,10,8),d);let f=n.gatto=new ve(c.geo(),new Te({vertexColors:!0,roughness:.95}));
f.position.set(77.4,Gt+.3,39.2),f.rotation.y=.5,f.scale.setScalar(1.15),f.castShadow=f.receiveShadow=!0,e.add(f);let v=K(88.5,Gt,37);r.da(v,new ke(2.6,
2,4.8,26,5,!0).translate(0,2.4,0),da),r.da(xe(v,0,4.8,0),new Ct(2.6,.13,8,30).rotateX(Math.PI/2),Zn);for(let[x,y,_,b]of[[88.4,Gt+4.4,37,1.3],[84.2,Gt+
.7,46.5,.8],[71.5,Gt+.7,39.2,.75],[62.4,Gt+.7,20.5,.8]])Bc(t,K(x,y,_,x,_),b)}function C2({FO:n,FL:e,FC:t}){let i=ho,r=i.h,a=K(i.x,r,i.z),s=H("#d5483f"),
o=1.15,l=ut(i.l,i.w,o,.22,.16,3).translate(0,-o,0);n.da(a,l,s,{ao:.5,su:1.02});let c=(u,d,p,m)=>{for(let g=0;g<p/.34;g++){let f=(g+.5)*.34-p/2;n.box(xe(
a,u+Math.cos(m)*f,.001,d+Math.sin(m)*f,-m),.2,.012,.045,H("#ffd9b0"))}};for(let u of[-1,1])c(0,u*(i.w/2-.34),i.l-.8,0),c(u*(i.l/2-.34),0,i.w-.8,Math.PI/
2);n.box(xe(a,0,.002,0),i.l-.7,.006,.07,s.map(u=>u*.42)),n.box(xe(a,0,.002,0,Math.PI/2),i.w-.7,.006,.07,s.map(u=>u*.42)),e.cil(xe(a,0,0,0),.17,.13,.03,
14,H("#ffd257")),t.cil(K(i.x,r-o-.4,i.z),1.9,1.9,.4,24,da);let h=K(i.x,Gt,i.z);t.cil(h,.42,.42,-Gt-o-.6,14,Zn,{y0:.8}),t.cil(h,.72,.62,4.4,16,da,{y0:1});
for(let u=0;u<5;u++){let d=u/5*Yt+.3,p=xe(h,0,1.1,0,-d);t.da(p,new pt(4.2,.5,.8).translate(2.1,0,0),da),n.da(xe(p,4,-.7,0),new ke(.5,.5,.5,14).rotateX(
Math.PI/2),Hc)}}function R2({metti:n}){[["#ffd23f","#5a3a12","#ffbe2e",11],["#57c8d8","#0d3d4c","#3fb2c6",10]].forEach(([e,t,i,r],a)=>{let s=tp[a],o=n(
Uc(s.l,s.w,bc,l=>np(s,l)),new Te({map:Rc(r,[e,t,i]),roughness:.34}));o.position.set(s.x,0,s.z),o.rotation.y=-s.a})}function P2({W:n,S:e,FO:t,FL:i,FC:r,
metti:a}){let l=[],c=[],h=zn;for(let J=0;J<=9;J++)for(let X=0;X<84;X++){let he=X/84*Yt,ne=1-(1-J/9)**2,q=ca(he)*ne;l.push(h.x+Math.cos(he)*q,.012+.07*
Math.sqrt(Math.max(0,1-ne**14)),h.z+Math.sin(he)*q)}for(let J=0;J<9;J++)for(let X=0;X<84;X++){let he=J*84+X,ne=J*84+(X+1)%84;c.push(he,ne,he+84,ne,ne+
84,he+84)}let u=bn(ha),d=new P(ha.l/2+.5,0,0).applyMatrix4(u),p=[d.x,d.z],m=Math.atan2(d.z-h.z,d.x-h.x),g=[h.x+Math.cos(m)*(ca(m)-.7),h.z+Math.sin(m)*
(ca(m)-.7)],f=l.length/3,v=22,x=g[0]-p[0],y=g[1]-p[1],_=Math.hypot(x,y);for(let J=0;J<=v;J++){let X=J/v,he=Math.sin(X*7)*.18*(1-X),ne=fe(.34,.52,X)+.1*
Math.sin(X*11),q=p[0]+x*X-y/_*he,V=p[1]+y*X+x/_*he;for(let[Q,ue]of[[-1,.012],[-.6,.06],[0,.075],[.6,.06],[1,.012]])l.push(q-y/_*ne*Q,ue,V+x/_*ne*Q);if(J)
for(let Q=0;Q<4;Q++){let ue=f+(J-1)*5+Q;c.push(ue,ue+1,ue+5,ue+1,ue+6,ue+5)}}let b=new Oe;b.setAttribute("position",new we(l,3)),b.setIndex(c),b.computeVertexNormals();
let M=n.mInchiostro=new nn({color:"#1a2fae",roughness:.12,clearcoat:1,clearcoatRoughness:.04,envMapIntensity:1.1,side:Ut,emissive:"#101c7a",emissiveIntensity:.35});
n.onde={value:0},M.onBeforeCompile=J=>{J.uniforms.ora=n.onde,J.vertexShader=`varying vec3 vP;
`+J.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vP=(modelMatrix*vec4(position,1.)).xyz;`),J.fragmentShader=`varying vec3 vP;uniform float ora;
`+J.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
  {vec2 q=vP.xz;vec2 d=vec2(cos(q.x*1.7+ora*1.1+sin(q.y*1.3-ora*.6)*1.4),cos(q.y*2.1-ora*.9+sin(q.x*1.1+ora*.5)*1.6))*.05;
  normal=normalize(normal+(viewMatrix*vec4(d.x,0.,d.y,0.)).xyz);nonPerturbedNormal=normal;}`)},a(b,M,{ombra:!1}).renderOrder=1;let S=ha.l,T=ha.w,R=ha.
h,N=xe(u,0,R/2,0,0,0,-Math.PI/2),D=new nn({color:"#cfe4ff",transparent:!0,opacity:.3,roughness:.05,clearcoat:1,side:Ut,depthWrite:!1}),I=[[0,-S/2],[R/
2-.16,-S/2],[R/2,-S/2+.16],[R/2,S/2-.62],[R/2-.3,S/2-.3],[.56,S/2-.12],[.56,S/2+.42],[.66,S/2+.46],[.66,S/2+.62],[.5,S/2+.62]],F=a(new Vt(I.map(J=>new ae(
...J)),8).applyMatrix4(N),D,{ombra:!1});F.renderOrder=5;let G=new ze;G.da(xe(u,-.1,.16,0),ut(S-.5,T-.5,R*.42,.3,.12),[.03,.06,.42],{ao:.6}),G.da(xe(u,
S/2-.1,R/2-.1,0),new ke(.48,.48,1.1,16).rotateZ(Math.PI/2),[.03,.06,.42]),n.metti(G.geo(),n.mat.lucido);let W=xe(u,-.2,R+.015,0);t.da(W,new vt(.72,26).
rotateX(-Math.PI/2),Qi);for(let J=0;J<5;J++){let X=J/5*Yt;t.da(xe(W,Math.cos(X)*.32,.006,Math.sin(X)*.32,-X),new vt(.2,12).scale(1.25,.75,1).rotateX(-Math.
PI/2),H("#2743c8"))}t.da(xe(W,0,.012,0),new vt(.13,12).rotateX(-Math.PI/2),Qt);let k=K(70.5,.5,23.6,.6,Math.PI/2-.1);i.cil(k,.68,.62,.62,22,Hc,{ao:.8}),
i.cil(k,.7,.7,.1,22,Qt)}var up=(n,e,t)=>{let i=new oi(Pd(n,e,t),5).rotateX(-Math.PI/2),r=i.attributes.position,a=i.attributes.uv;for(let s=0;s<r.count;s++)
a.setXY(s,r.getX(s)/n+.5,.5-r.getZ(s)/e);return i};function I2({W:n,S:e,FO:t,FL:i,FC:r,metti:a}){for(let[f,v,x,y,_]of[[ds,X0(ds.l,ds.w),.7,.95,.01],[ps,
W0(ps.l,ps.w),.5,.7,.01]]){let b=a(up(f.l,f.w,x),new Te({map:v,roughness:y}),{ombra:!1});b.position.set(f.x,_,f.z),b.rotation.y=-(f.a||0)}let s=k0,o=.52,
l=H("#fff8ea"),c=H("#262a44");for(let f=0;f<3;f++)for(let v=0;v<11;v++){let x=(f-1)*o,y=(v-5)*o,_=Math.cos(s.a),b=Math.sin(s.a),M=(T,R)=>[s.x+T*_-R*b,
.022,s.z+T*b+R*_],S=o/2;t.quad(M(x-S,y+S),M(x+S,y+S),M(x+S,y-S),M(x-S,y-S),(f+v)%2?l:c)}let h=vo,u=bn(h);t.da(xe(u,.05,0,0),ut(h.l+.24,h.w+.24,.09,.3,
.02),H("#2c5a9e"),{ao:.7}),t.da(xe(u,.12,.06,0),ut(h.l-.1,h.w-.1,h.h-.07,.12,.015),Qi,{ao:.72,su:1});let d=a(up(h.l-.14,h.w-.14,.12),new Te({map:j0(),
roughness:.95}),{ombra:!1});d.position.set(h.x+.12*Math.cos(h.a),h.h+.002,h.z+.12*Math.sin(h.a)),d.rotation.y=-h.a;for(let f=0;f<17;f++)r.da(xe(u,-h.l/
2+.16,.17,(f-8)*.74),new Ct(.3,.045,6,14),Zn);for(let f of us){let v=bn(f);t.da(xe(v,0,.024,0),new rt(f.l,f.w).rotateX(-Math.PI/2),Qi);let x=(y,_,b)=>t.
da(xe(v,0,.028,y),new rt(f.l-.12,b).rotateX(-Math.PI/2),_);x(-f.w/2+.36,H("#f0555a"),.045);for(let y=-f.w/2+.62;y<f.w/2-.1;y+=.25)x(y,H("#9cc3e8"),.028)}
for(let f of xo){let v=bn(f),x=H(f.c),y=f.h-.03,_=9;t.da(v,ut(f.l,f.w,y,.06,.01),x.map(b=>b*.92),{ao:.55,su:1});for(let b=0;b<_;b++){let M=D=>y+.012+(D>
.45?.5*((D-.45)/.55)**2:0)*.55,S=(D,I)=>t.v3(v,[I*f.l/2,M(D),-f.w/2+D*f.w*.97]),T=b/_,R=(b+1)/_,N=x.map(D=>D*(1.02+.1*T));t.quad(S(R,-1),S(R,1),S(T,1),
S(T,-1),N),t.quad(S(T,-1),S(T,1),S(R,1),S(R,-1),x.map(D=>D*.55))}}let p=new It([[-2.4,-1.7],[2.4,-1.7],[-2.4,1.7]].map(([f,v])=>new ae(f,v)));p.holes.
push(new ki([[-1.75,-1.15],[-1.75,.5],[.6,-1.15]].map(([f,v])=>new ae(f,v))));let m=a(cc(p,.07,0),new nn({color:"#46d39a",transparent:!0,opacity:.55,roughness:.12,
clearcoat:1,depthWrite:!1}),{ombra:!1});m.position.set(Mo.x,.004,Mo.z),m.rotation.y=-Mo.a,m.renderOrder=1;let g=bn(Mo);for(let f=1;f<23;f++)t.da(xe(g,
-2.4+f*.2,.08,1.7-(f%5?.1:.16)),new rt(.025,f%5?.16:.28).rotateX(-Math.PI/2),H("#0e5a40"))}var z2=[[1,1,1,1,1,1,1,1,1,1,1,1,1,2,1],[1.5,1,1,1,1,1,1,1,
1,1,1,1,1,1.5,1],[1.75,1,1,1,1,1,1,1,1,1,1,1,2.25,1],[2.25,1,1,1,1,1,1,1,1,1,1,1.75,1,1],[1.25,1.25,1.25,6.25,1,1,1,1,1,1]];function L2({W:n,S:e,FO:t,
FL:i,metti:r}){let a=cs,s=bn(a),o=(a.l-.5)/16,l=(a.w-.5)/5,c=[H("#f6eddc"),H("#e8623f"),H("#2f3f6e"),H("#f3b43f")];i.da(s,ut(a.l,a.w,.34,.4,.08),H("#3\
9415f"),{ao:.5,su:1.1});let h=(m,g,f,v,x,y)=>{let _=f/2-.055,b=v/2-.055,M=_-.13,S=b-.15,T=-.03,R=x,N=y.map(X=>X*.52),D=y.map(X=>X*1.06),I=y.map(X=>X*.93),
F=(X,he,ne)=>m.v3(g,[X,he,ne]),G=[[-_,0,b],[_,0,b],[_,0,-b],[-_,0,-b]].map(X=>F(...X)),W=[[-M,R,S+T],[M,R,S+T],[M,R,-S+T],[-M,R,-S+T]].map(X=>F(...X)),
k=.09,J=[[-M+k,R-.035,S+T-k],[M-k,R-.035,S+T-k],[M-k,R-.035,-S+T+k],[-M+k,R-.035,-S+T+k]].map(X=>F(...X));for(let X=0;X<4;X++){let he=(X+1)%4;m.quad(G[X],
G[he],W[he],W[X],N,y),m.quad(W[X],W[he],J[he],J[X],D,I)}m.quad(...J,I)};n.semafori=[],z2.forEach((m,g)=>{let f=-8*o;m.forEach((v,x)=>{let y=v*o,_=(g-2)*
l,b=.44-g*.025,M=xe(s,f+y/2,.33,_,0,(g-2)*.02);f+=y;let S=v>1&&v<6||x===m.length-1?g===1||g===2?1:2:v>6?3:g===0&&x===0?1:0;if(g===0&&x>=9&&x<=11){let T=new ze;
h(T,M,y,l,b,[1,1,1]);let R=new ve(T.geo(),new Te({vertexColors:!0,roughness:.4,color:c[0].length?new be(...c[0]):"#fff",emissive:"#000000"}));R.castShadow=
R.receiveShadow=!0,e.add(R),n.semafori.push(R);return}if(h(t,M,y,l,b,c[S]),g===3&&x===12||g===4&&x>=7){let T=g===3?0:(x-8)*-Math.PI/2+Math.PI;t.da(xe(
M,0,b-.03,-.03,g===3?0:[Math.PI/2,Math.PI,-Math.PI/2][x-7]),new oi(new It([[-.2,-.1],[.2,-.1],[0,.2]].map(R=>new ae(...R)))).rotateX(-Math.PI/2),H("#f\
ff4dc"))}})});let u=n.sottoTasti=new je({map:Z0(),transparent:!0,opacity:0,blending:pr,depthWrite:!1}),d=new ve(new rt(a.l-.3,a.w-.3).rotateX(-Math.PI/
2),u);d.position.set(a.x,.37,a.z),e.add(d);let p=new ve(new rt(a.l+5,a.w+4.4).rotateX(-Math.PI/2),n.sottoAlone=n.alone("#7a6bff",0,n.sfTondo));p.position.
set(a.x,.03,a.z),p.renderOrder=2,e.add(p)}function U2({FO:n,FL:e,FC:t}){let i=[[H("#2f66d0"),Qi,H("#ffd23f")],[H("#1d8f6a"),Qi,H("#ffd23f")],[H("#c936\
5a"),Qi,H("#2b2f55")]],r=0;for(let a of hs){let s=bn(a),{l:o,w:l}=a;if(a.tipo==="pencil")Dc(e,xe(s,0,l*.433,0),o,l/2,H(o>6?"#f7b62b":"#e2413b"));else if(a.
tipo==="eraser")Nc(n,s,o,l,l*.6,r===1?H("#fff8f0"):r?H("#ffb4bd"):H("#fff8f0"),i[r%3]),r++;else if(a.tipo==="highlighter"){let c=H("#d8f23c"),h=l*.72;
e.da(xe(s,-o*.13,0,0),ut(o*.74,l*.94,h,.5,.22,5),c,{ao:.62,su:1.05}),e.da(xe(s,o*.355,0,0),ut(o*.29,l,h+.06,.4,.2,5),H("#2c3350"),{ao:.6,su:1.1}),e.da(
xe(s,o*.3,h+.05,0),ut(o*.26,l*.2,.12,.06,.04,2),H("#4a5378")),e.da(xe(s,-o*.17,h-.015,0),ut(o*.4,l*.52,.03,.2,0,4),Qi);for(let u=0;u<3;u++)e.da(xe(s,-o*
.17,h+.016,(u-1)*l*.15),ut(o*(.32-u*.06),l*.07,.012,.03,0,2),c)}else tg(t,n,s,o,l)}}function D2({W:n,S:e,FO:t,FL:i,FC:r,metti:a}){let s=bn(yo),o=H("#e\
23b36");i.da(s,ut(yo.l,yo.w,.26,.6,.08,5),H("#2b2f45")),r.da(xe(s,2.6,.25,0),ut(.9,.8,.07,.1,.02),Zn),i.prisma(xe(s,0,0,0),[[-3.15,.26],[-1.7,.26],[-1.5,
.6],[2.9,.5],[3.2,.72],[3.1,1.02],[2.4,1.2],[.6,1.62],[-1.6,1.8],[-2.8,1.62],[-3.25,1.1]],1.12,o,{fianco:o.map(S=>S*.82),ao:.6}),r.box(xe(s,.7,.42,0),
4.6,.2,.8,Ir(.8)),r.da(xe(s,-2.55,.85,0),new ke(.24,.24,1.24,16).rotateX(Math.PI/2),Zn),i.da(xe(s,.9,1.5,0,0,0,-.2),ut(2.6,.62,.1,.3,.04,5),o.map(S=>S*
1.25)),s=bn(ip);let l=[[-2.25,0],[2.3,0],[2.3,1.05],[2.05,1.3],[1.75,1.1],[1.2,.62],[.5,.5],[-2.25,.5]];i.prisma(s,l,1.7,H("#2a8f9c"),{ao:.55});for(let S of[
-1,1])i.da(xe(s,-.95,1.38,S*.74),new ke(1.02,1.02,.16,30).rotateX(Math.PI/2),H("#2a8f9c"),{ao:.7});t.da(xe(s,-.95,1.38,0),new ke(1.12,1.12,1.18,34).rotateX(
Math.PI/2),H("#f7e2b0"),{ao:.8}),r.da(xe(s,-.95,1.38,0),new ke(.2,.2,1.76,14).rotateX(Math.PI/2),Zn),r.box(xe(s,2.1,1.22,0),.1,.16,1.3,Zn);let c=(S,T,R)=>t.
v3(s,[S,T,R]);t.quad(c(2.14,1.4,.59),c(2.14,1.4,-.59),c(-.7,2.47,-.59),c(-.7,2.47,.59),H("#fbeecb")),s=bn(_o);let{l:h,w:u,h:d}=_o;i.da(s,ut(h,u,d-.12,
.5,.12,5),H("#e9e2f2"),{ao:.55}),i.da(xe(s,0,d-.13,-u/2+1.2),ut(h-.7,1.55,.1,.18,.03),H("#343a55")),n.cifre=K0();let p=a(new rt(h-1.15,1.08).rotateX(-Math.
PI/2),new Te({map:n.cifre.t,roughness:.3,emissive:"#ffffff",emissiveMap:n.cifre.t,emissiveIntensity:.18}),{ombra:!1});p.position.copy(new P(0,d-.025,-u/
2+1.2).applyMatrix4(s)),p.rotation.y=-_o.a;for(let S=0;S<4;S++)for(let T=0;T<5;T++)i.da(xe(s,(S-1.5)*1.1,d-.14,-u/2+2.72+T*.92),ut(.92,.72,.2,.16,.05,
2),H(S===3?"#ff9d3c":T===0?S===0?"#ee5a5a":"#8fa0c4":"#fdfbff"),{ao:.7});s=bn(uo);let m=uo.l/2;for(let S of[-1,1]){let T=xe(s,-.35,S>0?.02:.09,0,S*.17),
R=new It([[-.5,-.24],[.2,-.3],[3.3,-.02],[3.35,.06],[.2,.2],[-.5,.2]].map(([N,D])=>new ae(N,D*S)));r.da(T,cc(R,.06,0),Ir(.95)),i.da(null,pi([[-.55,.12,
-S*.12],[-1.2,.16,-S*.34],[-1.75,.16,-S*.5]].map(N=>i.v3(T,N)),.15,8,7),H("#ff7a2f")),i.da(xe(s,-m+.82,.15,S*.72,0,Math.PI/2,0),new Ct(.6,.15,9,26).scale(
1.12,.95,1),H("#ff7a2f"),{ao:.8})}r.cil(xe(s,-.35,.14,0),.16,.13,.05,14,Qt),s=bn(fs);let g=fs.w/2,f=fs.h,v=fs.l/2,x=Ai(v,f,g,30,20),y=x.attributes.position;
for(let S=0;S<y.count;S++){let T=y.getY(S);T<.06?y.setY(S,T<0?0:.06):y.setZ(S,y.getZ(S)+.32*ge(T/f))}x.computeVertexNormals(),i.da(s,x,H("#eee9f7"),{ao:.55,
su:1.02});let _=(S,T)=>{let R=f;for(let N=0;N<9;N++)R=f*Math.sqrt(Math.max(0,1-(S/v)**2-((T-.32*ge(R/f))/g)**2));return R+.012},b=H("#5a5672");i.da(s,
pi(Array.from({length:9},(S,T)=>{let R=fe(-g*.7,-.05,T/8);return[0,_(0,R),R]}),.035,24,5),b),i.da(s,pi(Array.from({length:11},(S,T)=>{let R=fe(-v*.9,v*
.9,T/10);return[R,_(R,-.05+R*R*.12),-.05+R*R*.12]}),.035,24,5),b),i.da(xe(s,0,_(0,-.95)-.14,-.95),new ke(.3,.3,.26,18).rotateZ(Math.PI/2),Hc),i.da(xe(
s,0,_(0,-.95)-.14,-.95),new ke(.312,.312,.09,18).rotateZ(Math.PI/2),H("#ff6a4d"));for(let S of ap){let T=H(S.c),R=S.r*.62;s=K(S.x,0,S.z),t.tornio(s,[[
R,0],[S.r,0],[S.r,S.h],[R,S.h],[R,0]],34,(N,D,I)=>Math.hypot(N,I)<R+.1?H("#e9d3a4"):D>S.h-.02||Math.sin(Math.atan2(I,N)*14+D*9)>.1?T:T.map(G=>Math.min(
1,G*1.5+.12)),{ao:.7})}s=bn(Yn),i.da(s,ut(Yn.l,Yn.w,Yn.h,.5,.1,5),H("#23263a"));let M=a(up(Yn.l-.3,Yn.w-.3,.36),n.schermo2=new Te({map:op(256,512),roughness:.08,
emissive:"#ffffff",emissiveIntensity:.25}),{ombra:!1});n.schermo2.emissiveMap=n.schermo2.map,M.position.set(Yn.x,Yn.h+.005,Yn.z),M.rotation.y=-Yn.a}function N2({
W:n,S:e,FO:t,FL:i,FC:r,FN:a,metti:s}){let o=bn(rp),l=0,c=new P;[[8.4,6.2,1.1,"#24406e",0],[7.7,5.6,.9,"#c93f38",.09],[6.9,5,1,"#e6a92f",-.12]].forEach(
([ne,q,V,Q,ue])=>{let ce=xe(o,0,l,0,ue),C=H(Q);t.da(ce,ut(ne,q,.14,.12,.03),C),t.da(xe(ce,0,V-.14,0),ut(ne,q,.14,.12,.03),C,{ao:.9}),t.box(xe(ce,.1,.12,
-.06),ne-.34,V-.24,q-.3,H("#f8ecd2"),{ao:.8,su:1}),t.da(xe(ce,-ne/2+.1,V/2,0),new ke(V/2,V/2,q,12,1,!1,Math.PI,Math.PI).rotateX(Math.PI/2).scale(.5,1,
1),C,{ao:.6});for(let E of[-1,1])r.box(xe(ce,.1,V-.002,E*(q/2-.5)),ne-.9,.012,.07,Qt);l+=V});let h=xe(o,.4,l,.3,.5),u=(ne,q,V)=>t.v3(h,[ne,q,V]),d=H("\
#f4fbff"),p=H("#a9d4f2");for(let ne of[1,-1]){let q=(V,Q,ue,ce)=>ne>0?t.tri(V,Q,ue,ce):t.tri(V,ue,Q,ce);q(u(-1.1,.05,0),u(1.1,.05,0),u(1.9,.95,ne*.1),
d),q(u(-1.1,.05,0),u(1.9,.95,ne*.1),u(0,.78,ne*.62),p),q(u(-1.1,.05,0),u(0,.78,ne*.62),u(-1.9,.95,ne*.1),d),q(u(-.72,.72,ne*.28),u(.72,.72,ne*.28),u(0,
1.9,0),p)}o=K(wc.x,0,wc.z),t.tornio(o,[[0,0],[1.42,0],[1.5,.12],[1.42,.2],[.98,.2],[1.18,1.45],[1.36,1.47],[1.4,2],[1.24,2.02],[1.18,1.72],[0,1.72]],30,
(ne,q,V)=>q>1.68&&Math.hypot(ne,V)<1.2?H("#4b2f22"):H("#d9744a"),{ao:.7}),[[9,.3,1.5,.55],[7,.72,1.3,.5],[5,1.12,1.05,.42]].forEach(([ne,q,V,Q],ue)=>{
for(let ce=0;ce<ne;ce++){let C=Ai(V*.5,.1,Q*.5,10,8),E=C.attributes.position;for(let w=0;w<E.count;w++){let L=E.getX(w)/V+.5;E.setY(w,E.getY(w)*(1-L*.6)+
L*L*.3),E.setZ(w,E.getZ(w)*(1.25-L))}C.computeVertexNormals(),C.translate(V*.5,0,0),t.da(xe(o,0,1.75+ue*.16,0,ce/ne*Yt+ue*.4,0,q),C,(w,L,U)=>{let O=w/
V;return(O>.9?H("#e06a5a"):Math.abs(U)>Q*.5*(1.1-O)*.8?H("#a8d98c"):H("#4fae6d")).map(B=>B*(.7+.4*O))})}}),o=K(Ec.x,0,Ec.z,0);let m=xe(o,0,1.62,0,0,-.24),
g=H("#2fa7a0");i.da(m,new ke(1.36,1.36,.95,36).rotateX(Math.PI/2),g,{ao:.7}),r.da(xe(m,0,0,.48),new Ct(1.3,.11,10,40),Qt);for(let ne of[-1,1])r.da(xe(
m,ne*.78,1.35,0,0,0,-ne*.5),new At(.58,18,8,0,Yt,0,Math.PI/2),Qt,{ao:.8}),r.da(xe(m,ne*.62,1.2,0,0,0,-ne*.5),new ke(.07,.07,.4,8),Qt),r.da(xe(o,ne*.95,
.3,.1,0,0,ne*.4),new ke(.12,.16,.75,10),Qt);r.da(xe(m,0,1.75,0),new Ct(.42,.07,8,18,Math.PI),Qt);let f=n.quadrante=new _t;f.applyMatrix4(xe(m,0,0,.49));
let v=new ve(new vt(1.24,40),new Te({map:$0(),roughness:.5}));v.receiveShadow=!0,f.add(v);let x=(ne,q,V,Q)=>{let ue=new ve(new pt(q,ne,.03).translate(
0,ne*.38,0),new Te({color:V,roughness:.4}));return ue.position.z=Q,f.add(ue),ue};n.lancette=[x(.72,.11,"#24305a",.03),x(1.02,.07,"#24305a",.05),x(1.1,
.03,"#e8453c",.07)],e.add(f),o=K(Pi.x,0,Pi.z);let y=H("#f05a3c");i.tornio(o,[[0,0],[2.05,0],[2.1,.12],[2.02,.34],[.5,.5],[0,.5]],40,y,{ao:.6,su:1.05});
let _=[Pi.x,.5,Pi.z],b=[Pi.x-2.6,8.2,Pi.z-3.4],M=[Pi.x+1.4,14.4,Pi.z+2.6];for(let ne of[-.2,.2])r.da(null,pi([_,b].map(([q,V,Q])=>[q+ne,V,Q]),.1,1,8),
Zn),r.da(null,pi([b,M].map(([q,V,Q])=>[q+ne,V,Q]),.1,1,8),Zn);for(let ne of[_,b,M])i.da(K(...ne),Ai(.42,.42,.42,16,12),y);let S=new P(.12,-.86,.5).normalize(),
T=new Pe().compose(c.set(...M),new ct().setFromUnitVectors(new P(0,-1,0),S),new P(1,1,1));i.da(T,new Vt([[.42,.3],[.8,0],[1.1,-.9],[2.3,-2.9],[2.42,-3.1]].
reverse().map(ne=>new ae(...ne)),34),y,{ao:.85});let R=new Vt([[.4,.2],[.74,-.05],[1.02,-.92],[2.22,-2.92],[2.42,-3.1]].map(ne=>new ae(...ne)),34);n.paralume=
new je({color:"#7a6a55",side:Ut});let N=new ve(R,n.paralume);N.applyMatrix4(T),e.add(N),n.lampadina=new je({color:"#d8cbb4"});let D=new ve(Ai(.72,.8,.72,
18,12),n.lampadina);D.applyMatrix4(T.clone().multiply(K(0,-1.7,0))),e.add(D);let I=new ke(2.3,9.5,14.5,44,1,!0).translate(0,-7.25-2.6,0),F=I.attributes.
uv;n.cono=n.alone("#ffd9a0",0,J0());let G=new ve(I,n.cono);G.applyMatrix4(T),G.renderOrder=6,e.add(G),n.pozza=n.alone("#ffc987",0,n.sfTondo);let W=new ve(
new rt(46,38).rotateX(-Math.PI/2),n.pozza);W.position.set(47,.035,16),W.renderOrder=1,e.add(W);let k=new ze;o=K(ms.x,0,ms.z),i.da(o,ut(ms.l,ms.w,.3,1.2,
.1,6),H("#d9dce6"),{ao:.7}),r.box(xe(o,0,.2,-.6,0,-.05),1.6,5.4,.5,Zn);let J=xe(o,0,4.2,.1,0,-.06);k.da(xe(J,0,0,0,0,Math.PI/2),ut(26,14.6,.7,.7,.12,5).
translate(0,0,-7.3),H("#e6e8f0"),{ao:.8}),s(k.geo(),n.mat.lucido,{ombra:!1}),n.schermo=new je({map:op(1024,560)});let X=new ve(new rt(25,13.6),n.schermo);
X.applyMatrix4(xe(J,0,7.3,.72)),e.add(X),o=bn(ua),i.da(o,ut(ua.l,ua.w,ua.h,.5,.12,5),H("#3a3f63"),{ao:.55});for(let[ne,q]of[[1.75,1.2],[3.85,.62]]){let V=xe(
o,0,ne,ua.w/2+.01);t.da(V,new vt(q,28),H("#171a2c")),r.da(V,new Ct(q,.09,8,30),Qt),t.da(xe(V,0,0,.02),new At(q*.8,20,8,0,Yt,0,.7).rotateX(Math.PI/2).translate(
0,0,-q*.5),H("#4d5480"))}o=K(Ac.x,0,Ac.z),i.tornio(o,[[0,0],[1.02,0],[1.14,.1],[1.33,.7],[1.35,2.5],[1.3,2.62],[1.22,2.5],[1.2,.9],[0,.7]],36,(ne,q)=>q>
1.1&&q<1.5||q>1.65&&q<1.8?Qi:H("#ee6b3a"),{ao:.7,su:1.04}),i.da(xe(o,1.5,1.4,.1,-.1),new Ct(.68,.17,10,22),H("#ee6b3a")),i.da(xe(o,0,2.2,0),new vt(1.2,
30).rotateX(-Math.PI/2),H("#6e2f14"));let he=new Gi({map:n.sfTondo,color:"#ffffff",transparent:!0,opacity:.2,depthWrite:!1});n.vapore=[0,1,2,3].map(ne=>{
let q=new ur(he.clone());return q.renderOrder=6,e.add(q),{s:q,f:ne/4}}),Oc(i,r,K(dn.x,0,dn.z),H("#ffd23f"))}var O2="#000000",B2="#f6eddc",pg={sfondo:"#1d1418",strada:"#dcb489",nebbia:{colore:"#2a1c24",gara:[33,88],pano:[95,270]},cielo:["#eceeff","#b07a4e"],cieloSera:"\
#8d9cff",riflessi:{fondo:"#5b4d4c",luci:[[-9,5,-2,.4,6,9,"#ffe4bd",6],[0,8,-2,5,.3,4,"#fff1d8",5],[8,4,-4,.4,4,7,"#a9c4ff",2],[0,3,-10,13,5,.4,"#ffd9b\
8",1.8],[0,-4,0,20,.4,20,"#a87448",1]]},immagine:{soglia:[1.15,2.5],bagliore:[.18,.24],esposizione:.88,vignetta:.56,colore:1.14},ombre:{lato:24,su:22,
giu:22,lontano:150,pano:2.1},freccia:"#17c3b2",luci:[{cielo:.92,sole:3.3,colore:"#ffecd0",da:[-26,38,-20],ambiente:.26,sera:0},{cielo:.88,sole:3.4,colore:"\
#ffd9a6",da:[-32,30,-18],ambiente:.27,sera:.05},{cielo:.9,sole:3.2,colore:"#ffae7c",da:[-33,25,-14],ambiente:.3,sera:.45},{cielo:.95,sole:2.9,colore:"\
#ffcf92",da:[3,42,-20],ambiente:.34,sera:1}],pano:{largo:{centro:[41,26],raggio:62,quota:50,angolo:.04,oscilla:.1,guarda:[41,0,23],campo:42}},costruisci:dg,
tracce:{opaco:.36,colore:n=>{if(n.sup==="inchiostro"&&(n.sporca=1.8),n.c?.onBridge)return null;let e=n.sporca||0;return n.sporca=Math.max(0,e-.045),e>
0?"#2238b8":n.deriva>.12&&n.speed>90?"#4a2c1a":null}},accendi(n,e){let t=e.sera;n.sottoTasti.opacity=.85*t,n.sottoAlone.opacity=.3*t,n.lampadina.color.
setRGB(fe(.7,3.2,t),fe(.6,2.6,t),fe(.46,1.6,t)),n.paralume.color.setRGB(fe(.2,1.5,t),fe(.15,1.05,t),fe(.1,.56,t)),n.cono.opacity=.2*t,n.pozza.opacity=
.26*t,n.schermo.color.setScalar(fe(.62,1.15,t)),n.pavimento.color.setScalar(fe(.62,.34,t))},prepara(n){let[e]=n.W.matAuto;e.color.setScalar(.9),e.envMapIntensity=
.55,e.roughness=.33,n.W.contorno.uniforms.s.value=.0021,n.W.contornoForte.uniforms.s.value=.0034},nuova(n){lg(n.W),n.W.scattato=void 0},anima(n,e,t,i,r){
n.onde.value=i,og(n,e,t,i,r);let a=e.scatto>=Cr.colpo;a&&n.scattato===!1&&Yl(n,Ee.x1-.6,Ee.z),n.scattato=a,n.semafori.forEach((u,d)=>{let p=e.via==null?
null:e.via===0?"#2bd957":e.via<=3-d?"#ff3a22":null;u.material.color.set(p||B2),u.material.emissive.set(p||O2),u.material.emissiveIntensity=p?1.1:0});let s=16+
4.5*e.avanzata,[o,l,c]=n.lancette;o.rotation.z=-s/12*Math.PI*2,l.rotation.z=-(s%1)*Math.PI*2,c.rotation.z=-Math.floor(i)/60*Math.PI*2,n.cifre.scrivi(Re(
e.ora||0,0,999));let h=Math.sin(i*1.5);n.gatto.scale.set(1.15+.012*h,1.15+.035*h,1.15+.012*h);for(let u of n.vapore){let d=(u.f+i*.13)%1,p=u.f*9;u.s.position.
set(82.4+Math.sin(p+d*4)*(.3+d*.6),2.4+d*4.6,12.4+Math.cos(p*1.7+d*3)*.4),u.s.scale.setScalar(1+d*2.2),u.s.material.opacity=.22*Math.sin(Math.PI*d)}for(let u of e.
cars){if(u.tonfo){u.tonfo=!1;for(let d=0;d<9;d++)r.nuvola(u.rx+Math.cos(d*.7)*.5,Gt+.2,u.rz+Math.sin(d*.7)*.5,Math.cos(d*.7)*3.4,Math.sin(d*.7)*3.4,.55,
.8);r.schizzi(u.rx,Gt+.3,u.rz,14,"#e8c79a",5,5)}u.tuffa&&(u.tuffa=!1,u.sporca=2.4,wo(n,u.rx,u.rz,.7),wo(n,u.rx,u.rz,1),r.schizzi(u.rx,.2,u.rz,26,"#2f4\
fe0",3.4,6,1.1),r.schizzi(u.rx,.2,u.rz,10,"#a9beff",2.6,5)),u.sup!==u.supPrima&&(u.supPrima=u.sup,u.sup==="inchiostro"&&r.schizzi(u.rx,u.rh+.15,u.rz,14,
"#2f4fe0",3.4,3.4))}}};var mg=1.4,F2=.63,fg=1.05,G2=mg-F2;function k2(n,e,t){let i=n.def;return{x:i.x/45,z:i.y/45,a:i.a,rx:i.rx/45,rz:i.ry/45,i:3+(i.p*1e3|0)%17,eta:t-n.at,livello:e?.
level||0}}function V2(n,e,t){let i=n.def,r=i.side||1,a=-Math.sin(i.a)*r,s=Math.cos(i.a)*r,o=i.travel/45,l=t-n.at,c=e?e.x/45:i.x/45-a*o,h=e?e.y/45:i.y/
45-s*o;return{x:c,z:h,dx:a,dz:s,eta:l,avviso:i.warning,salto:(e?.hop||0)/45*2.4,fuori:Re((l-i.warning-i.duration+.4)/.4,0,1)}}var gg={nuova(n,e,t){Object.
assign(n,{gomme:[],mobiliGioco:(e.deskProps||[]).filter(i=>i.movable),matite:zc(t),scatto:null,crollo:null,pizzico:null,inchiostro:null,palla:null,macchiaDa:null,
viste:0,arco:0})},quadro(n,e,t){let i=window.TTREnvironmentEvents,r=e.environmentEvents,a=r?.active,s=a?.def?.kind,o=e.regole3d;n.ora=e.time,n.inchiostro=
s==="ink"?k2(a,i.zone(r),r.elapsed):null,s==="ink"&&n.macchiaDa!==a.at&&(n.macchiaDa=a.at,n.viste=0),n.palla=s==="paper"?V2(a,i.zone(r),r.elapsed):null,
n.gomme=n.mobiliGioco.map(l=>({x:l.x/45,z:l.y/45,a:l.a,tipo:l.type})),n.scatto=o?o.mossa==null?null:e.time-o.mossa:99,n.arco=hp(n.scatto).arco,n.crollo=
o?.pioggia==null?null:e.time-o.pioggia,n.pizzico=o?.pizzico&&e.time-o.pizzico.t<1.2?{...o.pizzico,eta:e.time-o.pizzico.t}:null},olio(n,e){if(!n.deskDeck)
return null;let t=n.x/45-Ee.x0,i=Ki(t,e.arco),r=.5;return{y:i+.02,pende:Math.atan2(Ki(t+r,e.arco)-Ki(t-r,e.arco),2*r)}},mobili(n,e){eg(n.matite,n.crollo,
e,n.cars)},quota(n,e,t,{vola:i,u:r,terra:a},s){let o=n.prima,l=e.tableFalling||0;if(n.sup=null,l>0){n.cade=n.sotto=!0,n.grazia=0,o.giu>0||Object.assign(
o,{vx:n.vxu,vz:n.vzu,h0:n.rh});let c=!(o.giu>0);if(o.giu=l,s.ora-(e.tuffo3d??-9)<fg+.2){let p=fg-l;if(c){n.tuffa=!0;let m=n.rz-Ee.z,g=Ee.mezza+.6-Math.
abs(m);o.scosta=g>0&&n.rx>Ee.x0&&n.rx<Ee.x1?Math.sign(m)*g:0}return n.rz+=o.scosta*ge(p/.2),n.pend=-.5*ge(p/.35)+.12*Math.sin(p*9),n.piega=.3*Math.sin(
p*7)*ge(p/.3),n.via||(n.via=p>.86),fe(o.h0,.02,Re(p/.16,0,1)**2)-.62*ge((p-.14)/.7)}let h=mg-l,u=Re(h/G2,0,1),d=.62*h*(1-.35*u);return n.rx+=o.vx*d,n.
rz+=o.vz*d,n.pend=-1.2*ge(u*1.4)*(1-ge((u-.86)/.14)),n.piega=(e.id%2?1:-1)*2.6*u*(1-ge((u-.86)/.14)),u>=1&&!o.tonfo&&(o.tonfo=!0,n.tonfo=!0),fe(o.h0,Gt+
.02,u*u)}return o.giu=0,o.tonfo=!1,n.appoggiata=n.inAlto=!1,e.onBridge?(n.appoggiata=!i,n.inAlto=!0,Ki(n.rx-Ee.x0,s.arco)+(i?.5*4*r*(1-r):0)):(e.environmentContact===
"ink"&&(n.sup="inchiostro"),Math.max(a,-.4)+(i?.7*4*r*(1-r):0))},suolo(n,e,t,i){let r=qn(n,e);if(t.c.onBridge)return Math.abs(e-Ee.z)<Ee.mezza+.1&&n>Ee.
x0&&n<Ee.x1?Ki(n-Ee.x0,i.arco):r;if(i.scatto!=null)return r;let a=n-wr.x,s=e-wr.z,o=Math.cos(Ee.girato),l=Math.sin(Ee.girato),c=a*o+s*l,h=-a*l+s*o;return c>
-Ee.perno&&c<Ee.lungo-Ee.perno&&Math.abs(h)<Ee.mezza?Ee.spesso:r}};var vg={T:ep,terreno:qn,scena:pg,stato:gg,telecamera:{gradi:48,distanza:22,campo:31},prova:{da:{x:2700,y:900,a:0},stato:{gomme:[{x:58,z:22,a:0}],matite:zc(
()=>.5),scatto:.3,crollo:null,pizzico:null,arco:0,ora:0,viste:0,inchiostro:{x:63,z:24,a:0,rx:2,rz:1,i:4,eta:1.6,livello:.8},palla:{x:57,z:19,dx:1,dz:0,
eta:3,avviso:2,salto:0,fuori:0}}}};var ys={"colazione-turbo":l0,"box-di-biliardo":D0,"desk-drift":vg},Nt=null,Ao=null,mi=null,Ms=null,pa=null,_s=!1,Xc=0,pn={avvii:0,caricamentoMs:0,tappe:null,
scorta:0,errore:null,perdite:0},xg=()=>({quadri:0,secondi:0,lenti:0,lentissimi:0,scala:new Array(12).fill(0),cambi:[],chiamate:0,triangoli:0,disegnoMs:0}),
xt=xg(),Eo=[],xs=null,dp=!1,yg="assets/palco3d/auto/",pp=()=>(document.querySelector('script[src*="palco3d.js"]')?.src||"").split("?v=")[1]||"",H2=(n,e,t)=>Promise.
race([n,new Promise((i,r)=>setTimeout(()=>r(Error("tempo scaduto: "+t)),e))]);function _g(){try{let n=document.createElement("canvas"),e=n.getContext(
"webgl2");if(!e)return!1;let t=e.getParameter(e.MAX_TEXTURE_SIZE)>=4096;return e.getExtension("WEBGL_lose_context")?.loseContext(),t}catch{return!1}}function X2(n){
fp();let e=document.createElement("canvas");e.id="palco3d",e.setAttribute("aria-hidden","true"),Object.assign(e.style,{position:"fixed",inset:"0",width:"\
100%",height:"100%",display:"none",touchAction:"none",pointerEvents:"none"});let t=document.getElementById("game");t.parentNode.insertBefore(e,t),mi=e,
e.addEventListener("webglcontextlost",i=>{i.preventDefault(),e===mi&&(_s=!0,pn.perdite++,pn.errore="contesto WebGL perso")}),Nt=Cm(ys[n],e,{versione:pp(),
calmo:matchMedia("(prefers-reduced-motion:reduce)").matches,qualita:2}),Ao=Pm(ys[n]),pa=n,_s=!1}function fp(){let n=Nt;mi?.remove(),Nt=Ao=mi=pa=Ms=null;
try{n?.chiudi()}catch{}}async function W2(n,e,t=()=>{}){let i=performance.now(),r=()=>Math.round(performance.now()-i);if(pn.errore=null,!ys[n])return!1;
try{let a=Promise.all(e.map(l=>Js(l,yg,pp())));if(a.catch(()=>{}),!Nt||pa!==n||_s){if(!_g())throw Error("WebGL2 assente");X2(n)}let s=r();t(.4),await H2(
a,2e4,"auto");let o=r();return await Nt.schiera(e),t(.6),Nt.misura(),await q2(e.length),t(1),pn.avvii++,pn.caricamentoMs=r(),pn.tappe={scena:s,auto:o-
s,immagini:pn.caricamentoMs-o},!0}catch(a){return pn.errore=String(a?.message||a).slice(0,160),console.warn("Palco 3D non disponibile:",pn.errore),fp(),
!1}}async function j2(n){let e=n.slice(),t=async()=>{for(;e.length;)await Js(e.shift(),yg,pp()),pn.scorta++};await Promise.all([t(),t()])}async function q2(n){
let{app:e,tele:t}=Nt,{da:i,stato:r}=ys[pa].prova,a=i.x/45,s=i.y/45,o={cars:Array.from({length:n},(c,h)=>({id:h,c:{},rx:a+h,rz:s,ra:0,rh:0,sh:0,speed:0,
sterzo:0,deriva:0,vxu:0,vzu:0,aTerra:!0,turbo:h?0:1,preda:null,lungo:1})),io:0,aperta:!1,mossa:.4,avanzata:0,pano:1,cordoli:[],t:0,olio:[{x:a+3,z:s,r:.7,
fase:0,eta:1,resta:5}],scatole:[{x:a+5,z:s,fase:0,pronta:!0}],...r};o.cars[0].preda=o.cars[n-1],t.posa(i),e.schizzi(a+1,.5,s,4,"#ffffff"),e.nuvola(a+1,
.2,s,0,0),mi.style.display="block",mi.style.visibility="hidden";for(let c of[1,0])o.pano=c,Nt.disegna(o,.016,1),await new Promise(h=>setTimeout(h,0));
Nt.R.getContext().finish?.(),mi.style.visibility="",mi.style.display="none",e.E.azzera()}function Y2(n){Ms=n,xt=xg(),Eo=[],Xc=0,dp=!1,xs=null,Ao.nuova(
n),Nt.nuovaGara(n.player),mi.style.display="block"}var Mg=n=>!!Nt&&!_s&&!!n&&n.trackId===pa;function Z2(n){Ms===n&&Nt&&Nt.tele.passo(ys[pa].mira?.(n.player)??
n.player)}function J2(n){let e=Eo.sort((r,a)=>r-a)[60];if(Eo=[],dp||e<=.0215)return;let t=Nt.qualita,i=r=>{Nt.qualita=r,xt.cambi.push({t:+n.time.toFixed(
1),da:t,a:r,ms:+(e*1e3).toFixed(1)})};t>0?(xs??(xs={q:t,m:e}),i(t-1)):xs&&e>xs.m*.88&&(i(xs.q),dp=!0)}function K2(n,e,t){if(!Mg(n))return!1;Ms!==n&&Y2(
n);let i=performance.now(),r=Xc?(i-Xc)/1e3:0,a=Math.min(.1,r);Xc=i;try{let s=Ao.quadro(n,e,n.paused?0:a);Nt.disegna(s,n.paused?0:a,t);let o=performance.
now()-i;if(n.countdown<=0&&!n.finished&&!n.paused&&r>0&&r<2&&!document.hidden&&(xt.quadri++,xt.secondi+=r,xt.disegnoMs+=o,xt.scala[Math.min(11,Math.floor(
r*1e3/8.34))]++,r>.034&&xt.lenti++,r>.05&&xt.lentissimi++,Eo.push(r),Eo.length>90&&J2(n),xt.quadri%240===1)){let l=Nt.conto();xt.chiamate=Math.max(xt.
chiamate,l.chiamate),xt.triangoli=Math.max(xt.triangoli,l.triangoli)}return!_s}catch(s){return pn.errore=String(s?.stack||s).slice(0,400),console.error(
"Palco 3D fermato:",s),_s=!0,bg(),!1}}function bg(){mi&&(mi.style.display="none"),Ms=null}function $2(){let n=Nt?.R.getContext(),e=n?.getExtension("WE\
BGL_debug_renderer_info");return{versione:"R4",circuito:pa,errore:pn.errore,perdite:pn.perdite,caricamentoMs:pn.caricamentoMs,tappe:pn.tappe,scorta:pn.
scorta,fotogrammi:xt.quadri,secondi:+xt.secondi.toFixed(1),fps:xt.secondi?+(xt.quadri/xt.secondi).toFixed(1):null,oltre34ms:xt.lenti,oltre50ms:xt.lentissimi,
distribuzione8ms:xt.scala.slice(),disegnoMs:xt.quadri?+(xt.disegnoMs/xt.quadri).toFixed(2):null,qualita:Nt?.qualita??null,cambiQualita:xt.cambi.slice(
0,12),chiamate:xt.chiamate,triangoli:xt.triangoli,geometrie:Nt?.conto().geometrie??null,dpr:Nt?.dpr??null,schermo:[innerWidth,innerHeight,devicePixelRatio],
gpu:e?n.getParameter(e.UNMASKED_RENDERER_WEBGL):n?n.getParameter(n.RENDERER):null}}window.TTRPalco3D=Object.freeze({versione:"R4",circuiti:Object.keys(
ys),supportato:_g,prepara:W2,scorta:j2,pronto:Mg,passo:Z2,disegna:K2,esci:bg,smonta:fp,diagnosi:$2,get attivo(){return!!Ms},get _palco(){return Nt},get _stato(){
return Ao}});})();
