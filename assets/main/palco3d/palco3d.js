/* Palco 3D di Tiny Track Rivals. Contiene three.js r170 (MIT). Sorgenti: c1f8bce55c868e11c2aff608b484db4d96e6844e086c60d8e0cde3346c30564a */
(()=>{/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Du=2;var ep=0,Cc=1,Tn=2;var Ga=2;var Ni=100,tp=101,np=102;var ip=200,rp=201,sp=202,ap=203,il=204,rl=205,op=206,lp=207,cp=208,hp=209,up=210,dp=211,pp=212,fp=213,mp=214,gp=0,vp=1,_p=2,xp=3,yp=4,Mp=5,bp=6,Sp=7;var Nu=300,br=301,Sr=302,sl=303,al=304,Ha=306,mi=1e3,hs=1001,ol=1002,en=1003,Tp=1004;var Us=1005;var vn=1006,Mo=1007;var _r=1008;var On=1009,zu=1010,Ou=1011,us=1012,Rc=1013,Bi=1014,Dn=1015,_i=1016,Pc=1017,Ic=1018,Tr=1020,Bu=35902,Fu=1021,ku=1022,Nn=1023,Vu=1024,Gu=1025,ds=1026,wr=1027,
Lc=1028,Uc=1029,Hu=1030,Dc=1031;var Nc=1033,ua=33776,da=33777,pa=33778,fa=33779,ll=35840,cl=35841,hl=35842,ul=35843,dl=36196,pl=37492,fl=37496,ml=37808,gl=37809,vl=37810,_l=37811,xl=37812,
yl=37813,Ml=37814,bl=37815,Sl=37816,Tl=37817,wl=37818,El=37819,Al=37820,Cl=37821,ma=36492,Rl=36494,Pl=36495,Wu=36283,Il=36284,Ll=36285,Ul=36286;var va=2300,Dl=2301,bo=2302,Ch=2400,Rh=2401,Ph=2402;var vr="",Bt="srgb",xi="srgb-linear",Wa="linear",tt="srgb";var Qi=7680;var wp=512,Ep=513,Ap=514,Cp=515,Rp=516,Pp=517,Ip=518,Lp=519,Nl=35044;var Ih="300 es",Er=2e3,_a=2001,gi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=
[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(
t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let n=this._listeners[e];if(n!==void 0){let r=n.indexOf(t);r!==-1&&n.splice(r,1)}}dispatchEvent(e){
if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let n=t.slice(0);for(let r=0,s=n.length;r<s;r++)n[r].call(
this,e);e.target=null}}},zt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","\
18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","\
36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","\
54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","\
72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","\
90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","\
ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","\
cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","\
ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ga=Math.PI/180,zl=180/Math.PI;function ei(){let i=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,n=4294967295*
Math.random()|0;return(zt[255&i]+zt[i>>8&255]+zt[i>>16&255]+zt[i>>24&255]+"-"+zt[255&e]+zt[e>>8&255]+"-"+zt[e>>16&15|64]+zt[e>>24&255]+"-"+zt[63&t|128]+
zt[t>>8&255]+"-"+zt[t>>16&255]+zt[t>>24&255]+zt[255&n]+zt[n>>8&255]+zt[n>>16&255]+zt[n>>24&255]).toLowerCase()}function It(i,e,t){return Math.max(e,Math.
min(t,i))}function Up(i,e){return(i%e+e)%e}function So(i,e,t){return(1-t)*i+t*e}function Un(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:
return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.
max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function nt(i,e){switch(e.constructor){case Float32Array:
return i;case Uint32Array:return Math.round(4294967295*i);case Uint16Array:return Math.round(65535*i);case Uint8Array:return Math.round(255*i);case Int32Array:
return Math.round(2147483647*i);case Int16Array:return Math.round(32767*i);case Int8Array:return Math.round(127*i);default:throw new Error("Invalid co\
mponent type.")}}var re=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.
y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.
y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){
switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.
y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.
x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.
x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.
x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.
y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){
return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.
min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.
length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){
return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.
x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.
x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(
this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.
sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(It(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(
e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){
return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.
x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){
return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(
t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.
iterator](){yield this.x,yield this.y}},De=class i{constructor(e,t,n,r,s,a,o,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&
this.set(e,t,n,r,s,a,o,c,l)}set(e,t,n,r,s,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=r,h[2]=o,h[3]=t,h[4]=s,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){
return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=
n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),
this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,
e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],
h=n[4],p=n[7],u=n[2],d=n[5],m=n[8],v=r[0],f=r[3],g=r[6],_=r[1],x=r[4],y=r[7],b=r[2],M=r[5],A=r[8];return s[0]=a*v+o*_+c*b,s[3]=a*f+o*x+c*M,s[6]=a*g+o*
y+c*A,s[1]=l*v+h*_+p*b,s[4]=l*f+h*x+p*M,s[7]=l*g+h*y+p*A,s[2]=u*v+d*_+m*b,s[5]=u*f+d*x+m*M,s[8]=u*g+d*y+m*A,this}multiplyScalar(e){let t=this.elements;
return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],
o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*s*h+n*o*c+r*s*l-r*a*c}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],
h=e[8],p=h*a-o*l,u=o*c-h*s,d=l*s-a*c,m=t*p+n*u+r*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return e[0]=p*v,e[1]=(r*l-h*n)*v,e[2]=(o*n-r*
a)*v,e[3]=u*v,e[4]=(h*t-r*c)*v,e[5]=(r*s-o*t)*v,e[6]=d*v,e[7]=(n*c-l*t)*v,e[8]=(a*t-n*s)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],
t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){
let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,o){
let c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-r*l,r*c,-r*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(To.
makeScale(e,t)),this}rotate(e){return this.premultiply(To.makeRotation(-e)),this}translate(e,t){return this.premultiply(To.makeTranslation(e,t)),this}makeTranslation(e,t){
return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,
-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==
n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],
e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.
elements)}},To=new De;function Xu(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function xa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Dp(){let i=xa("canvas");return i.style.display="block",i}var Lh={};
function as(i){i in Lh||(Lh[i]=!0,console.warn(i))}var Je={enabled:!0,workingColorSpace:xi,spaces:{},convert:function(i,e,t){return this.enabled!==!1&&
e!==t&&e&&t&&(this.spaces[e].transfer===tt&&(i.r=ti(i.r),i.g=ti(i.g),i.b=ti(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(
this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===tt&&(i.r=yr(i.r),i.g=yr(i.g),i.b=yr(i.b))),i},fromWorkingColorSpace:function(i,e){
return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){
return this.spaces[i].primaries},getTransfer:function(i){return i===vr?Wa:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){
return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.
spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},
_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function ti(i){return i<.04045?
.0773993808*i:Math.pow(.9478672986*i+.0521327014,2.4)}function yr(i){return i<.0031308?12.92*i:1.055*Math.pow(i,.41666)-.055}var Uh=[.64,.33,.3,.6,.15,
.06],Dh=[.2126,.7152,.0722],Nh=[.3127,.329],zh=new De().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Oh=new De().
set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),er;Je.define({[xi]:{primaries:Uh,whitePoint:Nh,transfer:Wa,
toXYZ:zh,fromXYZ:Oh,luminanceCoefficients:Dh,workingColorSpaceConfig:{unpackColorSpace:Bt},outputColorSpaceConfig:{drawingBufferColorSpace:Bt}},[Bt]:{
primaries:Uh,whitePoint:Nh,transfer:tt,toXYZ:zh,fromXYZ:Oh,luminanceCoefficients:Dh,outputColorSpaceConfig:{drawingBufferColorSpace:Bt}}});var Ol=class{static getDataURL(e){
if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{er===void 0&&(er=xa("canvas")),er.
width=e.width,er.height=e.height;let n=er.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=er}return t.
width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):
t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof
HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=xa("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(
e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=255*ti(s[a]/255);return n.putImageData(r,0,
0),t}if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(255*ti(t[n]/255)):
t[n]=ti(t[n]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color spac\
e conversion applied."),e}},Np=0,ya=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Np++}),this.uuid=ei(),this.data=
e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==
void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)
r[a].isDataTexture?s.push(wo(r[a].image)):s.push(wo(r[a]))}else s=wo(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function wo(i){return typeof HTMLImageElement<
"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ol.
getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to seri\
alize Texture."),{})}var zp=0,Xt=class i extends gi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=1001,r=1001,s=1006,a=1008,o=1023,c=1009,l=i.DEFAULT_ANISOTROPY,h=""){
super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zp++}),this.uuid=ei(),this.name="",this.source=new ya(e),this.mipmaps=[],this.mapping=
t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.
offset=new re(0,0),this.repeat=new re(1,1),this.center=new re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new De,this.generateMipmaps=!0,
this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=
!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.
x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.
name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.
magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,
this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.
matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,
this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="stri\
ng";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.
uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.
x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,
type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.
generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.
userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Nu)return e;if(e.applyMatrix3(
this.matrix),e.x<0||e.x>1)switch(this.wrapS){case mi:e.x=e.x-Math.floor(e.x);break;case hs:e.x=e.x<0?0:1;break;case ol:Math.abs(Math.floor(e.x)%2)===1?
e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case mi:e.y=e.y-Math.floor(e.y);break;case hs:e.y=e.y<0?0:1;break;case ol:
Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,
this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Xt.DEFAULT_IMAGE=null,Xt.DEFAULT_MAPPING=Nu,Xt.DEFAULT_ANISOTROPY=1;
var st=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=
e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,
this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){
switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}
return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("ind\
ex is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==
void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){
return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=
e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){
return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){
return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*
r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divide(e){return this.x/=
e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.
sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,
c=e.elements,l=c[0],h=c[4],p=c[8],u=c[1],d=c[5],m=c[9],v=c[2],f=c[6],g=c[10];if(Math.abs(h-u)<.01&&Math.abs(p-v)<.01&&Math.abs(m-f)<.01){if(Math.abs(h+
u)<.1&&Math.abs(p+v)<.1&&Math.abs(m+f)<.1&&Math.abs(l+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(l+1)/2,y=(d+1)/2,b=(g+1)/2,M=(h+u)/4,A=(p+
v)/4,L=(m+f)/4;return x>y&&x>b?x<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(x),r=M/n,s=A/n):y>b?y<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(
y),n=M/r,s=L/r):b<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(b),n=A/s,r=L/s),this.set(n,r,s,t),this}let _=Math.sqrt((f-m)*(f-m)+(p-v)*(p-v)+(u-h)*
(u-h));return Math.abs(_)<.001&&(_=1),this.x=(f-m)/_,this.y=(p-v)/_,this.z=(u-h)/_,this.w=Math.acos((l+d+g-1)/2),this}setFromMatrixPosition(e){let t=e.
elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=
Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),
this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(
e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(
e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.
divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.
z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){
return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(
this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.
z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.
w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(
this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.
x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.
y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){
return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){
return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.
random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Bl=class extends gi{constructor(e=1,t=1,n={}){
super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new st(0,0,e,t),this.scissorTest=!1,this.viewport=new st(0,0,e,t);
let r={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:vn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,
resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let s=new Xt(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,
n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.
textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=
n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.
textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=
n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n;this.dispose()}
this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,
this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,r=e.textures.
length;n<r;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.
source=new ya(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=
e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"\
dispose"})}},tn=class extends Bl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ma=class extends Xt{constructor(e=null,t=1,n=1,r=1){
super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=en,this.minFilter=en,this.wrapR=hs,this.generateMipmaps=
!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Fl=class extends Xt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=
en,this.minFilter=en,this.wrapR=hs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var pt=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,o){let c=n[r+0],l=n[r+
1],h=n[r+2],p=n[r+3],u=s[a+0],d=s[a+1],m=s[a+2],v=s[a+3];if(o===0)return e[t+0]=c,e[t+1]=l,e[t+2]=h,void(e[t+3]=p);if(o===1)return e[t+0]=u,e[t+1]=d,e[t+
2]=m,void(e[t+3]=v);if(p!==v||c!==u||l!==d||h!==m){let f=1-o,g=c*u+l*d+h*m+p*v,_=g>=0?1:-1,x=1-g*g;if(x>Number.EPSILON){let b=Math.sqrt(x),M=Math.atan2(
b,g*_);f=Math.sin(f*M)/b,o=Math.sin(o*M)/b}let y=o*_;if(c=c*f+u*y,l=l*f+d*y,h=h*f+m*y,p=p*f+v*y,f===1-o){let b=1/Math.sqrt(c*c+l*l+h*h+p*p);c*=b,l*=b,
h*=b,p*=b}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=p}static multiplyQuaternionsFlat(e,t,n,r,s,a){let o=n[r],c=n[r+1],l=n[r+2],h=n[r+3],p=s[a],u=s[a+1],d=s[a+2],
m=s[a+3];return e[t]=o*m+h*p+c*d-l*u,e[t+1]=c*m+h*u+l*p-o*d,e[t+2]=l*m+h*d+o*u-c*p,e[t+3]=h*m-o*p-c*u-l*d,e}get x(){return this._x}set x(e){this._x=e,
this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){
return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){
return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){
let n=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(r/2),p=o(s/2),u=c(n/2),d=c(r/2),m=c(s/2);switch(a){case"XYZ":this._x=u*h*p+l*d*
m,this._y=l*d*p-u*h*m,this._z=l*h*m+u*d*p,this._w=l*h*p-u*d*m;break;case"YXZ":this._x=u*h*p+l*d*m,this._y=l*d*p-u*h*m,this._z=l*h*m-u*d*p,this._w=l*h*
p+u*d*m;break;case"ZXY":this._x=u*h*p-l*d*m,this._y=l*d*p+u*h*m,this._z=l*h*m+u*d*p,this._w=l*h*p-u*d*m;break;case"ZYX":this._x=u*h*p-l*d*m,this._y=l*
d*p+u*h*m,this._z=l*h*m-u*d*p,this._w=l*h*p+u*d*m;break;case"YZX":this._x=u*h*p+l*d*m,this._y=l*d*p+u*h*m,this._z=l*h*m-u*d*p,this._w=l*h*p-u*d*m;break;case"\
XZY":this._x=u*h*p-l*d*m,this._y=l*d*p-u*h*m,this._z=l*h*m+u*d*p,this._w=l*h*p+u*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() enc\
ountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=
e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],o=t[5],c=t[9],
l=t[2],h=t[6],p=t[10],u=n+o+p;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-c)*d,this._y=(s-l)*d,this._z=(a-r)*d}else if(n>o&&n>p){let d=2*
Math.sqrt(1+n-o-p);this._w=(h-c)/d,this._x=.25*d,this._y=(r+a)/d,this._z=(s+l)/d}else if(o>p){let d=2*Math.sqrt(1+o-n-p);this._w=(s-l)/d,this._x=(r+a)/
d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+p-n-o);this._w=(a-r)/d,this._x=(s+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),
this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):
(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){
return 2*Math.acos(Math.abs(It(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(
e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),
this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this.
_w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,
this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){
return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,
o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+r*l-s*c,this._y=r*h+a*c+s*o-n*l,this._z=s*h+a*l+n*c-r*o,this._w=a*h-n*o-r*c-s*l,this._onChangeCallback(),
this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,a=this._w,o=a*e._w+n*e._x+r*e._y+s*e._z;if(o<0?(this.
_w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=r,this._z=s,this;let c=1-o*o;if(c<=Number.
EPSILON){let d=1-t;return this._w=d*a+t*this._w,this._x=d*n+t*this._x,this._y=d*r+t*this._y,this._z=d*s+t*this._z,this.normalize(),this}let l=Math.sqrt(
c),h=Math.atan2(l,o),p=Math.sin((1-t)*h)/l,u=Math.sin(t*h)/l;return this._w=a*p+this._w*u,this._x=n*p+this._x*u,this._y=r*p+this._y*u,this._z=s*p+this.
_z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),
n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this.
_x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),
this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.
getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,
this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},R=class i{constructor(e=0,t=0,n=0){i.prototype.
isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,
this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:
this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:
return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){
return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,
this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){
return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.
y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){
return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Bh.setFromEuler(e))}applyAxisAngle(e,t){return this.
applyQuaternion(Bh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+
s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.
z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*
n+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*r-o*n),h=2*(o*t-s*r),p=2*(s*n-a*t);return this.
x=t+c*l+a*p-o*h,this.y=n+c*h+o*l-s*p,this.z=r+c*p+s*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){
return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.
x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,
this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),
this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.
min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.
min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(
n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){
return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.
y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.
x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.
z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){
return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-
this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.
crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,a=t.x,o=t.y,c=t.z;return this.x=r*c-s*o,this.y=s*a-n*c,this.z=n*o-r*a,this}projectOnVector(e){
let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Eo.copy(this).projectOnVector(
e),this.sub(Eo)}reflect(e){return this.sub(Eo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)
return Math.PI/2;let n=this.dot(e)/t;return Math.acos(It(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.
x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){
return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(
t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.
x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){
let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=
n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){
return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.
y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,
e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.
z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=2*Math.random()-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.
z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Eo=new R,Bh=new pt,xn=class{constructor(e=new R(1/0,1/0,1/0),t=new R(
-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,
n=e.length;t<n;t+=3)this.expandByPoint(fn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(
fn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){
let n=fn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(
e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.
min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){
return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.
max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){
return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute(
"position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,fn):fn.fromBufferAttribute(
s,a),fn.applyMatrix4(e.matrixWorld),this.expandByPoint(fn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ds.copy(e.boundingBox)):
(n.boundingBox===null&&n.computeBoundingBox(),Ds.copy(n.boundingBox)),Ds.applyMatrix4(e.matrixWorld),this.union(Ds)}let r=e.children;for(let s=0,a=r.length;s<
a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.
z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.
z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.
max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.
min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,fn),fn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;
return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.
min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=
e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Zr),Ns.
subVectors(this.max,Zr),tr.subVectors(e.a,Zr),nr.subVectors(e.b,Zr),ir.subVectors(e.c,Zr),ci.subVectors(nr,tr),hi.subVectors(ir,nr),Ci.subVectors(tr,ir);
let t=[0,-ci.z,ci.y,0,-hi.z,hi.y,0,-Ci.z,Ci.y,ci.z,0,-ci.x,hi.z,0,-hi.x,Ci.z,0,-Ci.x,-ci.y,ci.x,0,-hi.y,hi.x,0,-Ci.y,Ci.x,0];return!!Ao(t,tr,nr,ir,Ns)&&
(t=[1,0,0,0,1,0,0,0,1],!!Ao(t,tr,nr,ir,Ns)&&(zs.crossVectors(ci,hi),t=[zs.x,zs.y,zs.z],Ao(t,tr,nr,ir,Ns)))}clampPoint(e,t){return t.copy(e).clamp(this.
min,this.max)}distanceToPoint(e){return this.clampPoint(e,fn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.
center),e.radius=.5*this.getSize(fn).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){
return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(qn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),
qn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),qn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),qn[3].set(this.min.x,this.max.
y,this.max.z).applyMatrix4(e),qn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),qn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),
qn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),qn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(qn)),this}translate(e){
return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},qn=[new R,new R,new R,new R,new R,new R,
new R,new R],fn=new R,Ds=new xn,tr=new R,nr=new R,ir=new R,ci=new R,hi=new R,Ci=new R,Zr=new R,Ns=new R,zs=new R,Ri=new R;function Ao(i,e,t,n,r){for(let s=0,
a=i.length-3;s<=a;s+=3){Ri.fromArray(i,s);let o=r.x*Math.abs(Ri.x)+r.y*Math.abs(Ri.y)+r.z*Math.abs(Ri.z),c=e.dot(Ri),l=t.dot(Ri),h=n.dot(Ri);if(Math.max(
-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Op=new xn,Jr=new R,Co=new R,yn=class{constructor(e=new R,t=-1){this.isSphere=!0,this.center=
e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Op.setFromPoints(e).getCenter(
n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(
e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.
distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.
radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(
e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(
this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,
this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){
return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Jr.subVectors(e,this.center);let t=Jr.
lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=.5*(n-this.radius);this.center.addScaledVector(Jr,r/n),this.radius+=r}return this}union(e){
return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Co.subVectors(
e.center,this.center).setLength(e.radius),this.expandByPoint(Jr.copy(e.center).add(Co)),this.expandByPoint(Jr.copy(e.center).sub(Co))),this)}equals(e){
return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Yn=new R,Ro=new R,Os=new R,ui=new R,Po=new R,
Bs=new R,Io=new R,Ar=class{constructor(e=new R,t=new R(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(
t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,
e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Yn)),this}closestPointToPoint(e,t){
t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){
return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Yn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(
e):(Yn.copy(this.origin).addScaledVector(this.direction,t),Yn.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Ro.copy(e).add(t).multiplyScalar(.5),
Os.copy(t).sub(e).normalize(),ui.copy(this.origin).sub(Ro);let s=.5*e.distanceTo(t),a=-this.direction.dot(Os),o=ui.dot(this.direction),c=-ui.dot(Os),l=ui.
lengthSq(),h=Math.abs(1-a*a),p,u,d,m;if(h>0)if(p=a*c-o,u=a*o-c,m=s*h,p>=0)if(u>=-m)if(u<=m){let v=1/h;p*=v,u*=v,d=p*(p+a*u+2*o)+u*(a*p+u+2*c)+l}else u=
s,p=Math.max(0,-(a*u+o)),d=-p*p+u*(u+2*c)+l;else u=-s,p=Math.max(0,-(a*u+o)),d=-p*p+u*(u+2*c)+l;else u<=-m?(p=Math.max(0,-(-a*s+o)),u=p>0?-s:Math.min(
Math.max(-s,-c),s),d=-p*p+u*(u+2*c)+l):u<=m?(p=0,u=Math.min(Math.max(-s,-c),s),d=u*(u+2*c)+l):(p=Math.max(0,-(a*s+o)),u=p>0?s:Math.min(Math.max(-s,-c),
s),d=-p*p+u*(u+2*c)+l);else u=a>0?-s:s,p=Math.max(0,-(a*u+o)),d=-p*p+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,p),r&&r.
copy(Ro).addScaledVector(Os,u),d}intersectSphere(e,t){Yn.subVectors(e.center,this.origin);let n=Yn.dot(this.direction),r=Yn.dot(Yn)-n*n,s=e.radius*e.radius;
if(r>s)return null;let a=Math.sqrt(s-r),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.
center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.
origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){
let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,o,c,l=1/this.direction.x,h=1/this.
direction.y,p=1/this.direction.z,u=this.origin;return l>=0?(n=(e.min.x-u.x)*l,r=(e.max.x-u.x)*l):(n=(e.max.x-u.x)*l,r=(e.min.x-u.x)*l),h>=0?(s=(e.min.
y-u.y)*h,a=(e.max.y-u.y)*h):(s=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||s>r?null:((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),p>=0?(o=(e.min.z-u.z)*p,
c=(e.max.z-u.z)*p):(o=(e.max.z-u.z)*p,c=(e.min.z-u.z)*p),n>c||o>r?null:((o>n||n!=n)&&(n=o),(c<r||r!=r)&&(r=c),r<0?null:this.at(n>=0?n:r,t)))}intersectsBox(e){
return this.intersectBox(e,Yn)!==null}intersectTriangle(e,t,n,r,s){Po.subVectors(t,e),Bs.subVectors(n,e),Io.crossVectors(Po,Bs);let a,o=this.direction.
dot(Io);if(o>0){if(r)return null;a=1}else{if(!(o<0))return null;a=-1,o=-o}ui.subVectors(this.origin,e);let c=a*this.direction.dot(Bs.crossVectors(ui,Bs));
if(c<0)return null;let l=a*this.direction.dot(Po.cross(ui));if(l<0||c+l>o)return null;let h=-a*ui.dot(Io);return h<0?null:this.at(h/o,s)}applyMatrix4(e){
return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){
return new this.constructor().copy(this)}},we=class i{constructor(e,t,n,r,s,a,o,c,l,h,p,u,d,m,v,f){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,
0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,c,l,h,p,u,d,m,v,f)}set(e,t,n,r,s,a,o,c,l,h,p,u,d,m,v,f){let g=this.elements;return g[0]=e,g[4]=
t,g[8]=n,g[12]=r,g[1]=s,g[5]=a,g[9]=o,g[13]=c,g[2]=l,g[6]=h,g[10]=p,g[14]=u,g[3]=d,g[7]=m,g[11]=v,g[15]=f,this}identity(){return this.set(1,0,0,0,0,1,
0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],
t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){
let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],
t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(
this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,
r=1/rr.setFromMatrixColumn(e,0).length(),s=1/rr.setFromMatrixColumn(e,1).length(),a=1/rr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*
r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){
let t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(r),l=Math.sin(r),h=Math.cos(s),p=Math.sin(s);if(e.order==="XYZ"){let u=a*
h,d=a*p,m=o*h,v=o*p;t[0]=c*h,t[4]=-c*p,t[8]=l,t[1]=d+m*l,t[5]=u-v*l,t[9]=-o*c,t[2]=v-u*l,t[6]=m+d*l,t[10]=a*c}else if(e.order==="YXZ"){let u=c*h,d=c*p,
m=l*h,v=l*p;t[0]=u+v*o,t[4]=m*o-d,t[8]=a*l,t[1]=a*p,t[5]=a*h,t[9]=-o,t[2]=d*o-m,t[6]=v+u*o,t[10]=a*c}else if(e.order==="ZXY"){let u=c*h,d=c*p,m=l*h,v=l*
p;t[0]=u-v*o,t[4]=-a*p,t[8]=m+d*o,t[1]=d+m*o,t[5]=a*h,t[9]=v-u*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let u=a*h,d=a*p,m=o*h,v=o*p;t[0]=
c*h,t[4]=m*l-d,t[8]=u*l+v,t[1]=c*p,t[5]=v*l+u,t[9]=d*l-m,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let u=a*c,d=a*l,m=o*c,v=o*l;t[0]=c*h,t[4]=
v-u*p,t[8]=m*p+d,t[1]=p,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=d*p+m,t[10]=u-v*p}else if(e.order==="XZY"){let u=a*c,d=a*l,m=o*c,v=o*l;t[0]=c*h,t[4]=-p,t[8]=
l*h,t[1]=u*p+v,t[5]=a*h,t[9]=d*p-m,t[2]=m*p-d,t[6]=o*h,t[10]=v*p+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){
return this.compose(Bp,e,Fp)}lookAt(e,t,n){let r=this.elements;return $t.subVectors(e,t),$t.lengthSq()===0&&($t.z=1),$t.normalize(),di.crossVectors(n,
$t),di.lengthSq()===0&&(Math.abs(n.z)===1?$t.x+=1e-4:$t.z+=1e-4,$t.normalize(),di.crossVectors(n,$t)),di.normalize(),Fs.crossVectors($t,di),r[0]=di.x,
r[4]=Fs.x,r[8]=$t.x,r[1]=di.y,r[5]=Fs.y,r[9]=$t.y,r[2]=di.z,r[6]=Fs.z,r[10]=$t.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){
return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],p=n[5],u=n[9],
d=n[13],m=n[2],v=n[6],f=n[10],g=n[14],_=n[3],x=n[7],y=n[11],b=n[15],M=r[0],A=r[4],L=r[8],N=r[12],B=r[1],z=r[5],O=r[9],k=r[13],V=r[2],Y=r[6],j=r[10],Q=r[14],
$=r[3],fe=r[7],ve=r[11],ee=r[15];return s[0]=a*M+o*B+c*V+l*$,s[4]=a*A+o*z+c*Y+l*fe,s[8]=a*L+o*O+c*j+l*ve,s[12]=a*N+o*k+c*Q+l*ee,s[1]=h*M+p*B+u*V+d*$,s[5]=
h*A+p*z+u*Y+d*fe,s[9]=h*L+p*O+u*j+d*ve,s[13]=h*N+p*k+u*Q+d*ee,s[2]=m*M+v*B+f*V+g*$,s[6]=m*A+v*z+f*Y+g*fe,s[10]=m*L+v*O+f*j+g*ve,s[14]=m*N+v*k+f*Q+g*ee,
s[3]=_*M+x*B+y*V+b*$,s[7]=_*A+x*z+y*Y+b*fe,s[11]=_*L+x*O+y*j+b*ve,s[15]=_*N+x*k+y*Q+b*ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=
e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.
elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],p=e[6],u=e[10],d=e[14];return e[3]*(+s*c*p-r*l*p-s*o*u+n*l*u+r*o*d-n*c*d)+e[7]*
(+t*c*d-t*l*u+s*a*u-r*a*d+r*l*h-s*c*h)+e[11]*(+t*l*p-t*o*d-s*a*p+n*a*d+s*o*h-n*l*h)+e[15]*(-r*o*h-t*c*p+t*o*u+r*a*p-n*a*u+n*c*h)}transpose(){let e=this.
elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],
e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){
let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],p=e[9],u=e[10],d=e[11],m=e[12],v=e[13],f=e[14],g=e[15],_=p*f*l-v*u*
l+v*c*d-o*f*d-p*c*g+o*u*g,x=m*u*l-h*f*l-m*c*d+a*f*d+h*c*g-a*u*g,y=h*v*l-m*p*l+m*o*d-a*v*d-h*o*g+a*p*g,b=m*p*c-h*v*c-m*o*u+a*v*u+h*o*f-a*p*f,M=t*_+n*x+
r*y+s*b;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/M;return e[0]=_*A,e[1]=(v*u*s-p*f*s-v*r*d+n*f*d+p*r*g-n*u*g)*A,e[2]=(o*f*s-v*
c*s+v*r*l-n*f*l-o*r*g+n*c*g)*A,e[3]=(p*c*s-o*u*s-p*r*l+n*u*l+o*r*d-n*c*d)*A,e[4]=x*A,e[5]=(h*f*s-m*u*s+m*r*d-t*f*d-h*r*g+t*u*g)*A,e[6]=(m*c*s-a*f*s-m*
r*l+t*f*l+a*r*g-t*c*g)*A,e[7]=(a*u*s-h*c*s+h*r*l-t*u*l-a*r*d+t*c*d)*A,e[8]=y*A,e[9]=(m*p*s-h*v*s-m*n*d+t*v*d+h*n*g-t*p*g)*A,e[10]=(a*v*s-m*o*s+m*n*l-t*
v*l-a*n*g+t*o*g)*A,e[11]=(h*o*s-a*p*s-h*n*l+t*p*l+a*n*d-t*o*d)*A,e[12]=b*A,e[13]=(h*v*r-m*p*r+m*n*u-t*v*u-h*n*f+t*p*f)*A,e[14]=(m*o*r-a*v*r-m*n*c+t*v*
c+a*n*f-t*o*f)*A,e[15]=(a*p*r-h*o*r+h*n*c-t*p*c-a*n*u+t*o*u)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=
n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*
e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,
e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,
0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){
let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.
x,o=e.y,c=e.z,l=s*a,h=s*o;return this.set(l*a+n,l*o-r*c,l*c+r*o,0,l*o+r*c,h*o+n,h*c-r*a,0,l*c-r*o,h*c+r*a,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.
set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,
s=t._x,a=t._y,o=t._z,c=t._w,l=s+s,h=a+a,p=o+o,u=s*l,d=s*h,m=s*p,v=a*h,f=a*p,g=o*p,_=c*l,x=c*h,y=c*p,b=n.x,M=n.y,A=n.z;return r[0]=(1-(v+g))*b,r[1]=(d+
y)*b,r[2]=(m-x)*b,r[3]=0,r[4]=(d-y)*M,r[5]=(1-(u+g))*M,r[6]=(f+_)*M,r[7]=0,r[8]=(m+x)*A,r[9]=(f-_)*A,r[10]=(1-(u+v))*A,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=
e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=rr.set(r[0],r[1],r[2]).length(),a=rr.set(r[4],r[5],r[6]).length(),o=rr.set(r[8],r[9],r[10]).length();
this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],mn.copy(this);let c=1/s,l=1/a,h=1/o;return mn.elements[0]*=c,mn.elements[1]*=c,mn.elements[2]*=
c,mn.elements[4]*=l,mn.elements[5]*=l,mn.elements[6]*=l,mn.elements[8]*=h,mn.elements[9]*=h,mn.elements[10]*=h,t.setFromRotationMatrix(mn),n.x=s,n.y=a,
n.z=o,this}makePerspective(e,t,n,r,s,a,o=2e3){let c=this.elements,l=2*s/(t-e),h=2*s/(n-r),p=(t+e)/(t-e),u=(n+r)/(n-r),d,m;if(o===Er)d=-(a+s)/(a-s),m=-2*
a*s/(a-s);else{if(o!==_a)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);d=-a/(a-s),m=-a*s/(a-s)}return c[0]=l,c[4]=
0,c[8]=p,c[12]=0,c[1]=0,c[5]=h,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,s,a,o=2e3){let c=this.
elements,l=1/(t-e),h=1/(n-r),p=1/(a-s),u=(t+e)*l,d=(n+r)*h,m,v;if(o===Er)m=(a+s)*p,v=-2*p;else{if(o!==_a)throw new Error("THREE.Matrix4.makeOrthograph\
ic(): Invalid coordinate system: "+o);m=s*p,v=-1*p}return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-u,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=v,c[14]=
-m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){
for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+
4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],
e}},rr=new R,mn=new we,Bp=new R(0,0,0),Fp=new R(1,1,1),di=new R,Fs=new R,$t=new R,Fh=new we,kh=new pt,yt=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){
this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){
this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this.
_order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.
constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this.
_order,n=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],c=r[1],l=r[5],h=r[9],p=r[2],u=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(It(o,-1,1)),Math.abs(
o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-It(h,-1,1)),Math.
abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-p,s),this._z=0);break;case"ZXY":this._x=Math.asin(It(u,-1,1)),Math.
abs(u)<.9999999?(this._y=Math.atan2(-p,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-It(p,-1,1)),
Math.abs(p)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(It(c,-1,
1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-p,s)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-It(
a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE\
.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){
return Fh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Fh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return kh.
setFromEuler(this),this.setFromQuaternion(kh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this.
_x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,
e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this.
_y,yield this._z,yield this._order}};yt.DEFAULT_ORDER="XYZ";var ba=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){
this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return!!(this.mask&e.mask)}isEnabled(e){return!!(this.
mask&1<<e)}},kp=0,Vh=new R,sr=new pt,Zn=new we,ks=new R,Kr=new R,Vp=new R,Gp=new pt,Gh=new R(1,0,0),Hh=new R(0,1,0),Wh=new R(0,0,1),Xh={type:"added"},
Hp={type:"removed"},ar={type:"childadded",child:null},Lo={type:"childremoved",child:null},Lt=class i extends gi{constructor(){super(),this.isObject3D=
!0,Object.defineProperty(this,"id",{value:kp++}),this.uuid=ei(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.
clone();let e=new R,t=new yt,n=new pt,r=new R(1,1,1);t._onChange((function(){n.setFromEuler(t,!1)})),n._onChange((function(){t.setFromQuaternion(n,void 0,
!1)})),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,
enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new we},normalMatrix:{value:new De}}),this.matrix=new we,this.
matrixWorld=new we,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=
!1,this.layers=new ba,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData=
{}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(
e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){
this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(
e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return sr.setFromAxisAngle(e,t),this.quaternion.multiply(sr),this}rotateOnWorldAxis(e,t){
return sr.setFromAxisAngle(e,t),this.quaternion.premultiply(sr),this}rotateX(e){return this.rotateOnAxis(Gh,e)}rotateY(e){return this.rotateOnAxis(Hh,
e)}rotateZ(e){return this.rotateOnAxis(Wh,e)}translateOnAxis(e,t){return Vh.copy(e).applyQuaternion(this.quaternion),this.position.add(Vh.multiplyScalar(
t)),this}translateX(e){return this.translateOnAxis(Gh,e)}translateY(e){return this.translateOnAxis(Hh,e)}translateZ(e){return this.translateOnAxis(Wh,
e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(
Zn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ks.copy(e):ks.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Kr.setFromMatrixPosition(
this.matrixWorld),this.isCamera||this.isLight?Zn.lookAt(Kr,ks,this.up):Zn.lookAt(ks,Kr,this.up),this.quaternion.setFromRotationMatrix(Zn),r&&(Zn.extractRotation(
r.matrixWorld),sr.setFromRotationMatrix(Zn),this.quaternion.premultiply(sr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)
this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?
(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Xh),ar.child=e,this.dispatchEvent(ar),ar.child=null):console.error("THREE.Ob\
ject3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);
return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Hp),Lo.child=e,this.dispatchEvent(Lo),
Lo.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.
updateWorldMatrix(!0,!1),Zn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Zn.multiply(e.parent.matrixWorld)),e.applyMatrix4(
Zn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Xh),ar.child=e,this.dispatchEvent(ar),ar.child=
null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){
if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let s=this.children[n].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,n=[]){
this[e]===t&&n.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.
updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(
Kr,e,Vp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Kr,Gp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,
!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<
r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(
e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.
scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===
!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=
!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.
updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):
this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(
!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},
nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(
e)),c.uuid}if(r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.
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
uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==
void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let p=c[l];s(e.shapes,p)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=
this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==
void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(s(e.materials,this.material[c]));r.material=o}else r.
material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].
toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];r.animations.push(s(
e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),p=a(e.shapes),u=a(e.skeletons),d=a(e.animations),m=a(e.nodes);
o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),p.length>0&&(n.shapes=p),u.length>0&&(n.skeletons=
u),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=r,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(
h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.
rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),
this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.
layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.
renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){
let r=e.children[n];this.add(r.clone())}return this}};Lt.DEFAULT_UP=new R(0,1,0),Lt.DEFAULT_MATRIX_AUTO_UPDATE=!0,Lt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=
!0;var gn=new R,Jn=new R,Uo=new R,Kn=new R,or=new R,lr=new R,jh=new R,Do=new R,No=new R,zo=new R,Oo=new st,Bo=new st,Fo=new st,Qn=class i{constructor(e=new R,t=new R,n=new R){
this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),gn.subVectors(e,t),r.cross(gn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/
Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){gn.subVectors(r,t),Jn.subVectors(n,t),Uo.subVectors(e,t);let a=gn.dot(gn),o=gn.dot(Jn),c=gn.
dot(Uo),l=Jn.dot(Jn),h=Jn.dot(Uo),p=a*l-o*o;if(p===0)return s.set(0,0,0),null;let u=1/p,d=(l*c-o*h)*u,m=(a*h-o*c)*u;return s.set(1-d-m,m,d)}static containsPoint(e,t,n,r){
return this.getBarycoord(e,t,n,r,Kn)!==null&&Kn.x>=0&&Kn.y>=0&&Kn.x+Kn.y<=1}static getInterpolation(e,t,n,r,s,a,o,c){return this.getBarycoord(e,t,n,r,
Kn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Kn.x),c.addScaledVector(a,Kn.y),c.addScaledVector(
o,Kn.z),c)}static getInterpolatedAttribute(e,t,n,r,s,a){return Oo.setScalar(0),Bo.setScalar(0),Fo.setScalar(0),Oo.fromBufferAttribute(e,t),Bo.fromBufferAttribute(
e,n),Fo.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Oo,s.x),a.addScaledVector(Bo,s.y),a.addScaledVector(Fo,s.z),a}static isFrontFacing(e,t,n,r){
return gn.subVectors(n,t),Jn.subVectors(e,t),gn.cross(Jn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){
return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(
e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(
e.c),this}getArea(){return gn.subVectors(this.c,this.b),Jn.subVectors(this.a,this.b),.5*gn.cross(Jn).length()}getMidpoint(e){return e.addVectors(this.
a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.
b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.
c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){
return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,a,o;or.subVectors(r,n),lr.subVectors(s,n),Do.subVectors(e,n);
let c=or.dot(Do),l=lr.dot(Do);if(c<=0&&l<=0)return t.copy(n);No.subVectors(e,r);let h=or.dot(No),p=lr.dot(No);if(h>=0&&p<=h)return t.copy(r);let u=c*p-
h*l;if(u<=0&&c>=0&&h<=0)return a=c/(c-h),t.copy(n).addScaledVector(or,a);zo.subVectors(e,s);let d=or.dot(zo),m=lr.dot(zo);if(m>=0&&d<=m)return t.copy(
s);let v=d*l-c*m;if(v<=0&&l>=0&&m<=0)return o=l/(l-m),t.copy(n).addScaledVector(lr,o);let f=h*m-d*p;if(f<=0&&p-h>=0&&d-m>=0)return jh.subVectors(s,r),
o=(p-h)/(p-h+(d-m)),t.copy(r).addScaledVector(jh,o);let g=1/(f+v+u);return a=v*g,o=u*g,t.copy(n).addScaledVector(or,a).addScaledVector(lr,o)}equals(e){
return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ju={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,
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
yellow:16776960,yellowgreen:10145074},pi={h:0,s:0,l:0},Vs={h:0,s:0,l:0};function ko(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+6*(e-i)*t:t<.5?e:t<2/
3?i+6*(e-i)*(2/3-t):i}var xe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===
void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){
return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Bt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,Je.toWorkingColorSpace(
this,t),this}setRGB(e,t,n,r=Je.workingColorSpace){return this.r=e,this.g=t,this.b=n,Je.toWorkingColorSpace(this,r),this}setHSL(e,t,n,r=Je.workingColorSpace){
if(e=Up(e,1),t=It(t,0,1),n=It(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=ko(a,s,e+1/3),this.g=ko(a,s,e),this.
b=ko(a,s,e-1/3)}return Je.toWorkingColorSpace(this,r),this}setStyle(e,t=Bt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alph\
a component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.
exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=
/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,
parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.
exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown \
color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(
1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.
length>0)return this.setColorName(e,t);return this}setColorName(e,t=Bt){let n=ju[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THR\
EE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){
return this.r=ti(e.r),this.g=ti(e.g),this.b=ti(e.b),this}copyLinearToSRGB(e){return this.r=yr(e.r),this.g=yr(e.g),this.b=yr(e.b),this}convertSRGBToLinear(){
return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Bt){return Je.fromWorkingColorSpace(Ot.
copy(this),e),65536*Math.round(It(255*Ot.r,0,255))+256*Math.round(It(255*Ot.g,0,255))+Math.round(It(255*Ot.b,0,255))}getHexString(e=Bt){return("000000"+
this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Je.workingColorSpace){Je.fromWorkingColorSpace(Ot.copy(this),t);let n=Ot.r,r=Ot.g,s=Ot.b,a=Math.max(
n,r,s),o=Math.min(n,r,s),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let p=a-o;switch(l=h<=.5?p/(a+o):p/(2-a-o),a){case n:c=(r-s)/p+(r<s?6:0);break;case r:c=(s-
n)/p+2;break;case s:c=(n-r)/p+4}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=Je.workingColorSpace){return Je.fromWorkingColorSpace(Ot.copy(this),t),e.r=
Ot.r,e.g=Ot.g,e.b=Ot.b,e}getStyle(e=Bt){Je.fromWorkingColorSpace(Ot.copy(this),e);let t=Ot.r,n=Ot.g,r=Ot.b;return e!==Bt?`color(${e} ${t.toFixed(3)} ${n.
toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*n)},${Math.round(255*r)})`}offsetHSL(e,t,n){return this.getHSL(pi),this.setHSL(
pi.h+e,pi.s+t,pi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){
return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){
return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.
g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){
this.getHSL(pi),e.getHSL(Vs);let n=So(pi.h,Vs.h,t),r=So(pi.s,Vs.s,t),s=So(pi.l,Vs.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=
e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*
r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=
e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.
b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ot=new xe;xe.NAMES=ju;var Wp=0,vi=class extends gi{static get type(){
return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Wp++}),
this.uuid=ei(),this.name="",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=il,this.
blendDst=rl,this.blendEquation=Ni,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new xe(0,0,0),this.blendAlpha=
0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.
stencilFail=Qi,this.stencilZFail=Qi,this.stencilZPass=Qi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.
shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.
alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=
0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){
return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}\
' has value of undefined.`);continue}let r=this[t];r!==void 0?r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n:console.warn(`T\
HREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={
metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};function r(s){let a=[];for(let o in s){let c=s[o];delete c.metadata,a.push(c)}return a}
if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==
void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&
this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.
emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),
this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),
this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.
clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.
clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=
this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(
e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&
(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=
this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&
this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=
this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.
anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.
matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&
(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,
n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&
this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.
displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=
this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.
isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),
this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&
(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.
toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==
void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&
(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&
(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.
isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.
isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=
this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.
shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=
this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===
!0&&(n.transparent=!0),this.blendSrc!==il&&(n.blendSrc=this.blendSrc),this.blendDst!==rl&&(n.blendDst=this.blendDst),this.blendEquation!==Ni&&(n.blendEquation=
this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.
blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),
this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),
this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=
this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==
255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Qi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Qi&&(n.stencilZFail=this.stencilZFail),
this.stencilZPass!==Qi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==
0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),
this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),
this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===
!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=
!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.
wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.
wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),
this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData),t){let s=r(e.textures),
a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.
blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.
blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.
blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=
e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,
this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,
n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,
this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,
this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.
alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.
visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){
e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Qe=class extends vi{static get type(){return"MeshBasicMateria\
l"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=
null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yt,this.combine=0,this.reflectivity=1,this.
refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(
e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=
e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),
this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,
this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},jg=Xp();function Xp(){let i=new ArrayBuffer(
4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),r=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[256|c]=
32768,r[c]=24,r[256|c]=24):l<-14?(n[c]=1024>>-l-14,n[256|c]=1024>>-l-14|32768,r[c]=-l-1,r[256|c]=-l-1):l<=15?(n[c]=l+15<<10,n[256|c]=l+15<<10|32768,r[c]=
13,r[256|c]=13):l<128?(n[c]=31744,n[256|c]=64512,r[c]=24,r[256|c]=24):(n[c]=31744,n[256|c]=64512,r[c]=13,r[256|c]=13)}let s=new Uint32Array(2048),a=new Uint32Array(
64),o=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;!(8388608&l);)l<<=1,h-=8388608;l&=-8388609,h+=947912704,s[c]=l|h}for(let c=1024;c<
2048;++c)s[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)a[c]=c<<23;a[31]=1199570944,a[32]=2147483648;for(let c=33;c<63;++c)a[c]=2147483648+(c-32<<23);
a[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(o[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:r,mantissaTable:s,exponentTable:a,offsetTable:o}}var xt=new R,Gs=new re,lt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");
this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Nl,this.updateRanges=
[],this.gpuType=Dn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){
this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(
e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.
itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){
if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Gs.fromBufferAttribute(this,t),Gs.applyMatrix3(e),this.setXY(t,Gs.x,Gs.y);else if(this.itemSize===
3)for(let t=0,n=this.count;t<n;t++)xt.fromBufferAttribute(this,t),xt.applyMatrix3(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}applyMatrix4(e){for(let t=0,
n=this.count;t<n;t++)xt.fromBufferAttribute(this,t),xt.applyMatrix4(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.
count;t<n;t++)xt.fromBufferAttribute(this,t),xt.applyNormalMatrix(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}transformDirection(e){for(let t=0,n=this.
count;t<n;t++)xt.fromBufferAttribute(this,t),xt.transformDirection(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}set(e,t=0){return this.array.set(e,t),
this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Un(n,this.array)),n}setComponent(e,t,n){return this.normalized&&
(n=nt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Un(t,this.array)),t}setX(e,t){
return this.normalized&&(t=nt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=
Un(t,this.array)),t}setY(e,t){return this.normalized&&(t=nt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+
2];return this.normalized&&(t=Un(t,this.array)),t}setZ(e,t){return this.normalized&&(t=nt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){
let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Un(t,this.array)),t}setW(e,t){return this.normalized&&(t=nt(t,this.array)),this.array[e*
this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=nt(t,this.array),n=nt(n,this.array)),this.array[e+0]=t,this.array[e+1]=
n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=nt(t,this.array),n=nt(n,this.array),r=nt(r,this.array)),this.array[e+0]=t,this.array[e+
1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=nt(t,this.array),n=nt(n,this.array),r=nt(r,this.array),s=nt(
s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.
constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),
normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Nl&&(e.usage=this.usage),e}};var Sa=class extends lt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ta=class extends lt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var be=class extends lt{constructor(e,t,n){super(new Float32Array(e),t,n)}},jp=0,on=new we,Vo=new Lt,cr=new R,Qt=new xn,$r=new xn,Pt=new R,Ge=class i extends gi{constructor(){
super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:jp++}),this.uuid=ei(),this.name="",this.type="BufferGeometry",this.index=null,
this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,
this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Xu(e)?Ta:Sa)(e,1):
this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){
return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){
this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){
let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new De().getNormalMatrix(
e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==
null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return on.makeRotationFromQuaternion(
e),this.applyMatrix4(on),this}rotateX(e){return on.makeRotationX(e),this.applyMatrix4(on),this}rotateY(e){return on.makeRotationY(e),this.applyMatrix4(
on),this}rotateZ(e){return on.makeRotationZ(e),this.applyMatrix4(on),this}translate(e,t,n){return on.makeTranslation(e,t,n),this.applyMatrix4(on),this}scale(e,t,n){
return on.makeScale(e,t,n),this.applyMatrix4(on),this}lookAt(e){return Vo.lookAt(e),Vo.updateMatrix(),this.applyMatrix4(Vo.matrix),this}center(){return this.
computeBoundingBox(),this.boundingBox.getCenter(cr).negate(),this.translate(cr.x,cr.y,cr.z),this}setFromPoints(e){let t=this.getAttribute("position");
if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new be(n,3))}else{for(let n=0,r=t.
count;n<r;n++){let s=e[n];t.setXYZ(n,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use \
.dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xn);let e=this.
attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingBox(): GLBuf\
ferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.
setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];Qt.setFromBufferAttribute(s),this.morphTargetsRelative?(Pt.addVectors(this.boundingBox.
min,Qt.min),this.boundingBox.expandByPoint(Pt),Pt.addVectors(this.boundingBox.max,Qt.max),this.boundingBox.expandByPoint(Pt)):(this.boundingBox.expandByPoint(
Qt.min),this.boundingBox.expandByPoint(Qt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(
this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is like\
ly to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new yn);let e=this.attributes.position,t=this.morphAttributes.
position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding \
sphere.",this),void this.boundingSphere.set(new R,1/0);if(e){let n=this.boundingSphere.center;if(Qt.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<
a;s++){let o=t[s];$r.setFromBufferAttribute(o),this.morphTargetsRelative?(Pt.addVectors(Qt.min,$r.min),Qt.expandByPoint(Pt),Pt.addVectors(Qt.max,$r.max),
Qt.expandByPoint(Pt)):(Qt.expandByPoint($r.min),Qt.expandByPoint($r.max))}Qt.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)Pt.fromBufferAttribute(
e,s),r=Math.max(r,n.distanceToSquared(Pt));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Pt.
fromBufferAttribute(o,l),c&&(cr.fromBufferAttribute(e,l),Pt.add(cr)),r=Math.max(r,n.distanceToSquared(Pt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(
this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely t\
o have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.
error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let n=t.position,r=t.normal,s=t.
uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new lt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];
for(let L=0;L<n.count;L++)o[L]=new R,c[L]=new R;let l=new R,h=new R,p=new R,u=new re,d=new re,m=new re,v=new R,f=new R;function g(L,N,B){l.fromBufferAttribute(
n,L),h.fromBufferAttribute(n,N),p.fromBufferAttribute(n,B),u.fromBufferAttribute(s,L),d.fromBufferAttribute(s,N),m.fromBufferAttribute(s,B),h.sub(l),p.
sub(l),d.sub(u),m.sub(u);let z=1/(d.x*m.y-m.x*d.y);isFinite(z)&&(v.copy(h).multiplyScalar(m.y).addScaledVector(p,-d.y).multiplyScalar(z),f.copy(p).multiplyScalar(
d.x).addScaledVector(h,-m.x).multiplyScalar(z),o[L].add(v),o[N].add(v),o[B].add(v),c[L].add(f),c[N].add(f),c[B].add(f))}let _=this.groups;_.length===0&&
(_=[{start:0,count:e.count}]);for(let L=0,N=_.length;L<N;++L){let B=_[L],z=B.start;for(let O=z,k=z+B.count;O<k;O+=3)g(e.getX(O+0),e.getX(O+1),e.getX(O+
2))}let x=new R,y=new R,b=new R,M=new R;function A(L){b.fromBufferAttribute(r,L),M.copy(b);let N=o[L];x.copy(N),x.sub(b.multiplyScalar(b.dot(N))).normalize(),
y.crossVectors(M,N);let B=y.dot(c[L])<0?-1:1;a.setXYZW(L,x.x,x.y,x.z,B)}for(let L=0,N=_.length;L<N;++L){let B=_[L],z=B.start;for(let O=z,k=z+B.count;O<
k;O+=3)A(e.getX(O+0)),A(e.getX(O+1)),A(e.getX(O+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.
getAttribute("normal");if(n===void 0)n=new lt(new Float32Array(3*t.count),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(
u,0,0,0);let r=new R,s=new R,a=new R,o=new R,c=new R,l=new R,h=new R,p=new R;if(e)for(let u=0,d=e.count;u<d;u+=3){let m=e.getX(u+0),v=e.getX(u+1),f=e.
getX(u+2);r.fromBufferAttribute(t,m),s.fromBufferAttribute(t,v),a.fromBufferAttribute(t,f),h.subVectors(a,s),p.subVectors(r,s),h.cross(p),o.fromBufferAttribute(
n,m),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,f),o.add(h),c.add(h),l.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(f,l.x,l.
y,l.z)}else for(let u=0,d=t.count;u<d;u+=3)r.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,s),p.
subVectors(r,s),h.cross(p),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){
let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Pt.fromBufferAttribute(e,t),Pt.normalize(),e.setXYZ(t,Pt.x,Pt.y,Pt.z)}toNonIndexed(){function e(o,c){
let l=o.array,h=o.itemSize,p=o.normalized,u=new l.constructor(c.length*h),d=0,m=0;for(let v=0,f=c.length;v<f;v++){d=o.isInterleavedBufferAttribute?c[v]*
o.data.stride+o.offset:c[v]*h;for(let g=0;g<h;g++)u[m++]=l[d++]}return new lt(u,h,p)}if(this.index===null)return console.warn("THREE.BufferGeometry.to\
NonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let o in r){let c=e(r[o],n);t.setAttribute(
o,c)}let s=this.morphAttributes;for(let o in s){let c=[],l=s[o];for(let h=0,p=l.length;h<p;h++){let u=e(l[h],n);c.push(u)}t.morphAttributes[o]=c}t.morphTargetsRelative=
this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={
metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),
Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);
return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.
attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],
h=[];for(let p=0,u=l.length;p<u;p++){let d=l[p];h.push(d.toJSON(e.data))}h.length>0&&(r[c]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=
this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.
boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes=
{},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(
n.clone(t));let r=e.attributes;for(let l in r){let h=r[l];this.setAttribute(l,h.clone(t))}let s=e.morphAttributes;for(let l in s){let h=[],p=s[l];for(let u=0,
d=p.length;u<d;u++)h.push(p[u].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<
h;l++){let p=a[l];this.addGroup(p.start,p.count,p.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==
null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){
this.dispatchEvent({type:"dispose"})}},qh=new we,Pi=new Ar,Hs=new yn,Yh=new R,Ws=new R,Xs=new R,js=new R,Go=new R,qs=new R,Zh=new R,Ys=new R,Pe=class extends Lt{constructor(e=new Ge,t=new Qe){
super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==
void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.
morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.
geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,
s=n.length;r<s;r++){let a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.
geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&
o){qs.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let h=o[c],p=s[c];h!==0&&(Go.fromBufferAttribute(p,e),a?qs.addScaledVector(Go,h):qs.addScaledVector(Go.
sub(t),h))}t.add(qs)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;if(r!==void 0){if(n.boundingSphere===null&&n.computeBoundingSphere(),
Hs.copy(n.boundingSphere),Hs.applyMatrix4(s),Pi.copy(e.ray).recast(e.near),Hs.containsPoint(Pi.origin)===!1&&(Pi.intersectSphere(Hs,Yh)===null||Pi.origin.
distanceToSquared(Yh)>(e.far-e.near)**2))return;qh.copy(s).invert(),Pi.copy(e.ray).applyMatrix4(qh),n.boundingBox!==null&&Pi.intersectsBox(n.boundingBox)===
!1||this._computeIntersections(e,t,Pi)}}_computeIntersections(e,t,n){let r,s=this.geometry,a=this.material,o=s.index,c=s.attributes.position,l=s.attributes.
uv,h=s.attributes.uv1,p=s.attributes.normal,u=s.groups,d=s.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,v=u.length;m<v;m++){let f=u[m],g=a[f.
materialIndex];for(let _=Math.max(f.start,d.start),x=Math.min(o.count,Math.min(f.start+f.count,d.start+d.count));_<x;_+=3)r=Zs(this,g,e,n,l,h,p,o.getX(
_),o.getX(_+1),o.getX(_+2)),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=f.materialIndex,t.push(r))}else for(let m=Math.max(0,d.start),v=Math.
min(o.count,d.start+d.count);m<v;m+=3)r=Zs(this,a,e,n,l,h,p,o.getX(m),o.getX(m+1),o.getX(m+2)),r&&(r.faceIndex=Math.floor(m/3),t.push(r));else if(c!==
void 0)if(Array.isArray(a))for(let m=0,v=u.length;m<v;m++){let f=u[m],g=a[f.materialIndex];for(let _=Math.max(f.start,d.start),x=Math.min(c.count,Math.
min(f.start+f.count,d.start+d.count));_<x;_+=3)r=Zs(this,g,e,n,l,h,p,_,_+1,_+2),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=f.materialIndex,t.
push(r))}else for(let m=Math.max(0,d.start),v=Math.min(c.count,d.start+d.count);m<v;m+=3)r=Zs(this,a,e,n,l,h,p,m,m+1,m+2),r&&(r.faceIndex=Math.floor(m/
3),t.push(r))}};function Zs(i,e,t,n,r,s,a,o,c,l){i.getVertexPosition(o,Ws),i.getVertexPosition(c,Xs),i.getVertexPosition(l,js);let h=(function(p,u,d,m,v,f,g,_){
let x;if(x=u.side===1?m.intersectTriangle(g,f,v,!0,_):m.intersectTriangle(v,f,g,u.side===0,_),x===null)return null;Ys.copy(_),Ys.applyMatrix4(p.matrixWorld);
let y=d.ray.origin.distanceTo(Ys);return y<d.near||y>d.far?null:{distance:y,point:Ys.clone(),object:p}})(i,e,t,n,Ws,Xs,js,Zh);if(h){let p=new R;Qn.getBarycoord(
Zh,Ws,Xs,js,p),r&&(h.uv=Qn.getInterpolatedAttribute(r,o,c,l,p,new re)),s&&(h.uv1=Qn.getInterpolatedAttribute(s,o,c,l,p,new re)),a&&(h.normal=Qn.getInterpolatedAttribute(
a,o,c,l,p,new R),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new R,materialIndex:0};Qn.getNormal(Ws,Xs,js,u.normal),
h.face=u,h.barycoord=p}return h}var vt=class i extends Ge{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,
height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let c=[],l=[],h=[],p=[],
u=0,d=0;function m(v,f,g,_,x,y,b,M,A,L,N){let B=y/A,z=b/L,O=y/2,k=b/2,V=M/2,Y=A+1,j=L+1,Q=0,$=0,fe=new R;for(let ve=0;ve<j;ve++){let ee=ve*z-k;for(let H=0;H<
Y;H++){let K=H*B-O;fe[v]=K*_,fe[f]=ee*x,fe[g]=V,l.push(fe.x,fe.y,fe.z),fe[v]=0,fe[f]=0,fe[g]=M>0?1:-1,h.push(fe.x,fe.y,fe.z),p.push(H/A),p.push(1-ve/L),
Q+=1}}for(let ve=0;ve<L;ve++)for(let ee=0;ee<A;ee++){let H=u+ee+Y*ve,K=u+ee+Y*(ve+1),ce=u+(ee+1)+Y*(ve+1),oe=u+(ee+1)+Y*ve;c.push(H,K,oe),c.push(K,ce,
oe),$+=6}o.addGroup(d,$,N),d+=$,u+=Q}m("z","y","x",-1,-1,n,t,e,a,s,0),m("z","y","x",1,-1,n,t,-e,a,s,1),m("x","z","y",1,1,e,n,t,r,a,2),m("x","z","y",1,
-1,e,n,-t,r,a,3),m("x","y","z",1,-1,e,t,n,r,s,4),m("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new be(l,3)),this.setAttribute(
"normal",new be(h,3)),this.setAttribute("uv",new be(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){
return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Cr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){
let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.
warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(
r)?e[t][n]=r.slice():e[t][n]=r}}return e}function Gt(i){let e={};for(let t=0;t<i.length;t++){let n=Cr(i[t]);for(let r in n)e[r]=n[r]}return e}function qu(i){
let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Je.workingColorSpace}var qp={clone:Cr,merge:Gt},
jt=class extends vi{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=
[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,
multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=
null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Cr(
e.uniforms),this.uniformsGroups=(function(t){let n=[];for(let r=0;r<t.length;r++)n.push(t[r].clone());return n})(e.uniformsGroups),this.defines=Object.
assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,
this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms=
{};for(let r in this.uniforms){let s=this.uniforms[r].value;s&&s.isTexture?t.uniforms[r]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[r]=
{type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[r]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[r]={type:"v3",value:s.toArray()}:s&&s.
isVector4?t.uniforms[r]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[r]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[r]={type:"m\
4",value:s.toArray()}:t.uniforms[r]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=
this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.
keys(n).length>0&&(t.extensions=n),t}},ps=class extends Lt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new we,this.
projectionMatrix=new we,this.projectionMatrixInverse=new we,this.coordinateSystem=Er}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),
this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){
return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){
super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},fi=new R,Jh=new re,
Kh=new re,Ht=class extends ps{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=
1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.
copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.
assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*zl*Math.atan(
t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*ga*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*zl*Math.atan(
Math.tan(.5*ga*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,
1)}getViewBounds(e,t,n){fi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(fi.x,fi.y).multiplyScalar(-e/fi.z),fi.set(1,1,.5).applyMatrix4(
this.projectionMatrixInverse),n.set(fi.x,fi.y).multiplyScalar(-e/fi.z)}getViewSize(e,t){return this.getViewBounds(e,Jh,Kh),t.subVectors(Kh,Jh)}setViewOffset(e,t,n,r,s,a){
this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.
fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){
this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*ga*this.fov)/this.zoom,
n=2*t,r=this.aspect*n,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;s+=a.offsetX*r/c,t-=a.offsetY*n/l,r*=
a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem),
this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,
t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},
this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},hr=-90,kl=class extends Lt{constructor(e,t,n){super(),this.type=
"CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Ht(hr,1,e,t);r.layers=this.layers,this.add(r);let s=new Ht(
hr,1,e,t);s.layers=this.layers,this.add(s);let a=new Ht(hr,1,e,t);a.layers=this.layers,this.add(a);let o=new Ht(hr,1,e,t);o.layers=this.layers,this.add(
o);let c=new Ht(hr,1,e,t);c.layers=this.layers,this.add(c);let l=new Ht(hr,1,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.
coordinateSystem,t=this.children.concat(),[n,r,s,a,o,c]=t;for(let l of t)this.remove(l);if(e===Er)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(
-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else{if(e!==
_a)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(
1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1)}for(let l of t)
this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==
e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,c,l,h]=this.children,p=e.getRenderTarget(),u=e.
getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(
n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,a),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,c),e.setRenderTarget(
n,4,r),e.render(t,l),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,r),e.render(t,h),e.setRenderTarget(p,u,d),e.xr.enabled=m,n.texture.needsPMREMUpdate=
!0}},wa=class extends Xt{constructor(e,t,n,r,s,a,o,c,l,h){super(e=e!==void 0?e:[],t=t!==void 0?t:br,n,r,s,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=
!1}get images(){return this.image}set images(e){this.image=e}},Vl=class extends tn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;
let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new wa(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,
t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=
t.minFilter!==void 0?t.minFilter:vn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=
t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new vt(5,5,5),s=new jt({name:"CubemapFromEquirect",uniforms:Cr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,
blending:0});s.uniforms.tEquirect.value=t;let a=new Pe(r,s),o=t.minFilter;return t.minFilter===_r&&(t.minFilter=vn),new kl(1,10,this).update(e,a),t.minFilter=
o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,r){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);
e.setRenderTarget(s)}},Ho=new R,Yp=new R,Zp=new De,$n=class{constructor(e=new R(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.
normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.
normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Ho.subVectors(n,t).cross(Yp.subVectors(e,t)).normalize();return this.
setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();
return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.
normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.
normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Ho),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.
start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(
e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(
this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Zp.getNormalMatrix(e),r=this.coplanarPoint(
Ho).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),
this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ii=new yn,Js=new R,Rr=class{constructor(e=new $n,t=new $n,n=new $n,r=new $n,s=new $n,a=new $n){
this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){
let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3){let n=this.planes,r=e.elements,s=r[0],a=r[1],
o=r[2],c=r[3],l=r[4],h=r[5],p=r[6],u=r[7],d=r[8],m=r[9],v=r[10],f=r[11],g=r[12],_=r[13],x=r[14],y=r[15];if(n[0].setComponents(c-s,u-l,f-d,y-g).normalize(),
n[1].setComponents(c+s,u+l,f+d,y+g).normalize(),n[2].setComponents(c+a,u+h,f+m,y+_).normalize(),n[3].setComponents(c-a,u-h,f-m,y-_).normalize(),n[4].setComponents(
c-o,u-p,f-v,y-x).normalize(),t===Er)n[5].setComponents(c+o,u+p,f+v,y+x).normalize();else{if(t!==_a)throw new Error("THREE.Frustum.setFromProjectionMat\
rix(): Invalid coordinate system: "+t);n[5].setComponents(o,p,v,x).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===
null&&e.computeBoundingSphere(),Ii.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),
Ii.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ii)}intersectsSprite(e){return Ii.center.set(0,0,0),Ii.radius=.7071067811865476,
Ii.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ii)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(
n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Js.x=r.normal.x>0?e.max.x:e.min.x,Js.y=r.normal.y>0?e.max.
y:e.min.y,Js.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Js)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(
e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Yu(){let i=null,e=!1,t=null,n=null;function r(s,a){t(s,a),n=i.requestAnimationFrame(
r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){
t=s},setContext:function(s){i=s}}}function Jp(i){let e=new WeakMap;return{get:function(t){return t.isInterleavedBufferAttribute&&(t=t.data),e.get(t)},
remove:function(t){t.isInterleavedBufferAttribute&&(t=t.data);let n=e.get(t);n&&(i.deleteBuffer(n.buffer),e.delete(t))},update:function(t,n){if(t.isInterleavedBufferAttribute&&
(t=t.data),t.isGLBufferAttribute){let s=e.get(t);return void((!s||s.version<t.version)&&e.set(t,{buffer:t.buffer,type:t.type,bytesPerElement:t.elementSize,
version:t.version}))}let r=e.get(t);if(r===void 0)e.set(t,(function(s,a){let o=s.array,c=s.usage,l=o.byteLength,h=i.createBuffer(),p;if(i.bindBuffer(a,
h),i.bufferData(a,o,c),s.onUploadCallback(),o instanceof Float32Array)p=i.FLOAT;else if(o instanceof Uint16Array)p=s.isFloat16BufferAttribute?i.HALF_FLOAT:
i.UNSIGNED_SHORT;else if(o instanceof Int16Array)p=i.SHORT;else if(o instanceof Uint32Array)p=i.UNSIGNED_INT;else if(o instanceof Int32Array)p=i.INT;else if(o instanceof
Int8Array)p=i.BYTE;else if(o instanceof Uint8Array)p=i.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes:\
 Unsupported buffer data format: "+o);p=i.UNSIGNED_BYTE}return{buffer:h,type:p,bytesPerElement:o.BYTES_PER_ELEMENT,version:s.version,size:l}})(t,n));else if(r.
version<t.version){if(r.size!==t.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not mat\
ch the original size. Resizing buffer attributes is not supported.");(function(s,a,o){let c=a.array,l=a.updateRanges;if(i.bindBuffer(o,s),l.length===0)
i.bufferSubData(o,0,c);else{l.sort(((p,u)=>p.start-u.start));let h=0;for(let p=1;p<l.length;p++){let u=l[h],d=l[p];d.start<=u.start+u.count+1?u.count=
Math.max(u.count,d.start+d.count-u.start):(++h,l[h]=d)}l.length=h+1;for(let p=0,u=l.length;p<u;p++){let d=l[p];i.bufferSubData(o,d.start*c.BYTES_PER_ELEMENT,
c,d.start,d.count)}a.clearUpdateRanges()}a.onUploadCallback()})(r.buffer,t,n),r.version=t.version}}}}var Mt=class i extends Ge{constructor(e=1,t=1,n=1,r=1){
super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(n),c=Math.floor(r),
l=o+1,h=c+1,p=e/o,u=t/c,d=[],m=[],v=[],f=[];for(let g=0;g<h;g++){let _=g*u-a;for(let x=0;x<l;x++){let y=x*p-s;m.push(y,-_,0),v.push(0,0,1),f.push(x/o),
f.push(1-g/c)}}for(let g=0;g<c;g++)for(let _=0;_<o;_++){let x=_+l*g,y=_+l*(g+1),b=_+1+l*(g+1),M=_+1+l*g;d.push(x,y,M),d.push(y,b,M)}this.setIndex(d),this.
setAttribute("position",new be(m,3)),this.setAttribute("normal",new be(v,3)),this.setAttribute("uv",new be(f,2))}copy(e){return super.copy(e),this.parameters=
Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Fe={alphahash_fragment:`#ifde\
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
}`},me={common:{diffuse:{value:new xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new De},alphaMap:{value:null},alphaMapTransform:{
value:new De},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new De}},envmap:{envMap:{value:null},envMapRotation:{
value:new De},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},
aoMapTransform:{value:new De}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new De}},bumpmap:{bumpMap:{value:null},
bumpMapTransform:{value:new De},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new De},normalScale:{value:new re(1,1)}},
displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new De},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{
emissiveMap:{value:null},emissiveMapTransform:{value:new De}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new De}},roughnessmap:{
roughnessMap:{value:null},roughnessMapTransform:{value:new De}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},
fogFar:{value:2e3},fogColor:{value:new xe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{
direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},
directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},
penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},
spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},
pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},
pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{
value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new xe(16777215)},opacity:{
value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new De},alphaTest:{value:0},uvTransform:{value:new De}},
sprite:{diffuse:{value:new xe(16777215)},opacity:{value:1},center:{value:new re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new De},
alphaMap:{value:null},alphaMapTransform:{value:new De},alphaTest:{value:0}}},Ln={basic:{uniforms:Gt([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,
me.fog]),vertexShader:Fe.meshbasic_vert,fragmentShader:Fe.meshbasic_frag},lambert:{uniforms:Gt([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,
me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new xe(0)}}]),vertexShader:Fe.meshlambert_vert,fragmentShader:Fe.
meshlambert_frag},phong:{uniforms:Gt([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,
me.fog,me.lights,{emissive:{value:new xe(0)},specular:{value:new xe(1118481)},shininess:{value:30}}]),vertexShader:Fe.meshphong_vert,fragmentShader:Fe.
meshphong_frag},standard:{uniforms:Gt([me.common,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.roughnessmap,
me.metalnessmap,me.fog,me.lights,{emissive:{value:new xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Fe.meshphysical_vert,
fragmentShader:Fe.meshphysical_frag},toon:{uniforms:Gt([me.common,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.gradientmap,
me.fog,me.lights,{emissive:{value:new xe(0)}}]),vertexShader:Fe.meshtoon_vert,fragmentShader:Fe.meshtoon_frag},matcap:{uniforms:Gt([me.common,me.bumpmap,
me.normalmap,me.displacementmap,me.fog,{matcap:{value:null}}]),vertexShader:Fe.meshmatcap_vert,fragmentShader:Fe.meshmatcap_frag},points:{uniforms:Gt(
[me.points,me.fog]),vertexShader:Fe.points_vert,fragmentShader:Fe.points_frag},dashed:{uniforms:Gt([me.common,me.fog,{scale:{value:1},dashSize:{value:1},
totalSize:{value:2}}]),vertexShader:Fe.linedashed_vert,fragmentShader:Fe.linedashed_frag},depth:{uniforms:Gt([me.common,me.displacementmap]),vertexShader:Fe.
depth_vert,fragmentShader:Fe.depth_frag},normal:{uniforms:Gt([me.common,me.bumpmap,me.normalmap,me.displacementmap,{opacity:{value:1}}]),vertexShader:Fe.
meshnormal_vert,fragmentShader:Fe.meshnormal_frag},sprite:{uniforms:Gt([me.sprite,me.fog]),vertexShader:Fe.sprite_vert,fragmentShader:Fe.sprite_frag},
background:{uniforms:{uvTransform:{value:new De},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Fe.background_vert,fragmentShader:Fe.background_frag},
backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new De}},
vertexShader:Fe.backgroundCube_vert,fragmentShader:Fe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Fe.
cube_vert,fragmentShader:Fe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Fe.equirect_vert,fragmentShader:Fe.equirect_frag},distanceRGBA:{
uniforms:Gt([me.common,me.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Fe.distanceRGBA_vert,
fragmentShader:Fe.distanceRGBA_frag},shadow:{uniforms:Gt([me.lights,me.fog,{color:{value:new xe(0)},opacity:{value:1}}]),vertexShader:Fe.shadow_vert,fragmentShader:Fe.
shadow_frag}};Ln.physical={uniforms:Gt([Ln.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new De},clearcoatNormalMap:{
value:null},clearcoatNormalMapTransform:{value:new De},clearcoatNormalScale:{value:new re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},
clearcoatRoughnessMapTransform:{value:new De},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new De},
iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{
value:new De},sheen:{value:0},sheenColor:{value:new xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new De},sheenRoughness:{value:1},sheenRoughnessMap:{
value:null},sheenRoughnessMapTransform:{value:new De},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new De},transmissionSamplerSize:{
value:new re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new De},attenuationDistance:{
value:0},attenuationColor:{value:new xe(0)},specularColor:{value:new xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new De},
specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new De},anisotropyVector:{value:new re},anisotropyMap:{
value:null},anisotropyMapTransform:{value:new De}}]),vertexShader:Fe.meshphysical_vert,fragmentShader:Fe.meshphysical_frag};var Ks={r:0,b:0,g:0},Li=new yt,
Kp=new we;function $p(i,e,t,n,r,s,a){let o=new xe(0),c,l,h=s===!0?0:1,p=null,u=0,d=null;function m(f){let g=f.isScene===!0?f.background:null;return g&&
g.isTexture&&(g=(f.backgroundBlurriness>0?t:e).get(g)),g}function v(f,g){f.getRGB(Ks,qu(i)),n.buffers.color.setClear(Ks.r,Ks.g,Ks.b,g,a)}return{getClearColor:function(){
return o},setClearColor:function(f,g=1){o.set(f),h=g,v(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(f){h=f,v(o,h)},render:function(f){
let g=!1,_=m(f);_===null?v(o,h):_&&_.isColor&&(v(_,1),g=!0);let x=i.xr.getEnvironmentBlendMode();x==="additive"?n.buffers.color.setClear(0,0,0,1,a):x===
"alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||g)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(
!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))},addToRenderList:function(f,g){let _=m(g);_&&(_.isCubeTexture||_.mapping===Ha)?(l===
void 0&&(l=new Pe(new vt(1,1,1),new jt({name:"BackgroundCubeMaterial",uniforms:Cr(Ln.backgroundCube.uniforms),vertexShader:Ln.backgroundCube.vertexShader,
fragmentShader:Ln.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute(
"uv"),l.onBeforeRender=function(x,y,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.
uniforms.envMap.value}}),r.update(l)),Li.copy(g.backgroundRotation),Li.x*=-1,Li.y*=-1,Li.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Li.y*=-1,
Li.z*=-1),l.material.uniforms.envMap.value=_,l.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,l.material.uniforms.
backgroundBlurriness.value=g.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,l.material.uniforms.backgroundRotation.
value.setFromMatrix4(Kp.makeRotationFromEuler(Li)),l.material.toneMapped=Je.getTransfer(_.colorSpace)!==tt,p===_&&u===_.version&&d===i.toneMapping||(l.
material.needsUpdate=!0,p=_,u=_.version,d=i.toneMapping),l.layers.enableAll(),f.unshift(l,l.geometry,l.material,0,0,null)):_&&_.isTexture&&(c===void 0&&
(c=new Pe(new Mt(2,2),new jt({name:"BackgroundMaterial",uniforms:Cr(Ln.background.uniforms),vertexShader:Ln.background.vertexShader,fragmentShader:Ln.
background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){
return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,c.material.
toneMapped=Je.getTransfer(_.colorSpace)!==tt,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),p===_&&u===
_.version&&d===i.toneMapping||(c.material.needsUpdate=!0,p=_,u=_.version,d=i.toneMapping),c.layers.enableAll(),f.unshift(c,c.geometry,c.material,0,0,null))}}}
function Qp(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=l(null),s=r,a=!1;function o(g){return i.bindVertexArray(g)}function c(g){return i.deleteVertexArray(
g)}function l(g){let _=[],x=[],y=[];for(let b=0;b<t;b++)_[b]=0,x[b]=0,y[b]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:_,enabledAttributes:x,
attributeDivisors:y,object:g,attributes:{},index:null}}function h(){let g=s.newAttributes;for(let _=0,x=g.length;_<x;_++)g[_]=0}function p(g){u(g,0)}function u(g,_){
let x=s.newAttributes,y=s.enabledAttributes,b=s.attributeDivisors;x[g]=1,y[g]===0&&(i.enableVertexAttribArray(g),y[g]=1),b[g]!==_&&(i.vertexAttribDivisor(
g,_),b[g]=_)}function d(){let g=s.newAttributes,_=s.enabledAttributes;for(let x=0,y=_.length;x<y;x++)_[x]!==g[x]&&(i.disableVertexAttribArray(x),_[x]=
0)}function m(g,_,x,y,b,M,A){A===!0?i.vertexAttribIPointer(g,_,x,b,M):i.vertexAttribPointer(g,_,x,y,b,M)}function v(){f(),a=!0,s!==r&&(s=r,o(s.object))}
function f(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:function(g,_,x,y,b){let M=!1,A=(function(L,N,B){let z=B.wireframe===!0,O=n[L.id];
O===void 0&&(O={},n[L.id]=O);let k=O[N.id];k===void 0&&(k={},O[N.id]=k);let V=k[z];return V===void 0&&(V=l(i.createVertexArray()),k[z]=V),V})(y,x,_);s!==
A&&(s=A,o(s.object)),M=(function(L,N,B,z){let O=s.attributes,k=N.attributes,V=0,Y=B.getAttributes();for(let j in Y)if(Y[j].location>=0){let Q=O[j],$=k[j];
if($===void 0&&(j==="instanceMatrix"&&L.instanceMatrix&&($=L.instanceMatrix),j==="instanceColor"&&L.instanceColor&&($=L.instanceColor)),Q===void 0||Q.
attribute!==$||$&&Q.data!==$.data)return!0;V++}return s.attributesNum!==V||s.index!==z})(g,y,x,b),M&&(function(L,N,B,z){let O={},k=N.attributes,V=0,Y=B.
getAttributes();for(let j in Y)if(Y[j].location>=0){let Q=k[j];Q===void 0&&(j==="instanceMatrix"&&L.instanceMatrix&&(Q=L.instanceMatrix),j==="instance\
Color"&&L.instanceColor&&(Q=L.instanceColor));let $={};$.attribute=Q,Q&&Q.data&&($.data=Q.data),O[j]=$,V++}s.attributes=O,s.attributesNum=V,s.index=z})(
g,y,x,b),b!==null&&e.update(b,i.ELEMENT_ARRAY_BUFFER),(M||a)&&(a=!1,(function(L,N,B,z){h();let O=z.attributes,k=B.getAttributes(),V=N.defaultAttributeValues;
for(let Y in k){let j=k[Y];if(j.location>=0){let Q=O[Y];if(Q===void 0&&(Y==="instanceMatrix"&&L.instanceMatrix&&(Q=L.instanceMatrix),Y==="instanceColo\
r"&&L.instanceColor&&(Q=L.instanceColor)),Q!==void 0){let $=Q.normalized,fe=Q.itemSize,ve=e.get(Q);if(ve===void 0)continue;let ee=ve.buffer,H=ve.type,
K=ve.bytesPerElement,ce=H===i.INT||H===i.UNSIGNED_INT||Q.gpuType===Rc;if(Q.isInterleavedBufferAttribute){let oe=Q.data,w=oe.stride,T=Q.offset;if(oe.isInstancedInterleavedBuffer){
for(let E=0;E<j.locationSize;E++)u(j.location+E,oe.meshPerAttribute);L.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=oe.meshPerAttribute*
oe.count)}else for(let E=0;E<j.locationSize;E++)p(j.location+E);i.bindBuffer(i.ARRAY_BUFFER,ee);for(let E=0;E<j.locationSize;E++)m(j.location+E,fe/j.locationSize,
H,$,w*K,(T+fe/j.locationSize*E)*K,ce)}else{if(Q.isInstancedBufferAttribute){for(let oe=0;oe<j.locationSize;oe++)u(j.location+oe,Q.meshPerAttribute);L.
isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let oe=0;oe<j.locationSize;oe++)p(j.location+
oe);i.bindBuffer(i.ARRAY_BUFFER,ee);for(let oe=0;oe<j.locationSize;oe++)m(j.location+oe,fe/j.locationSize,H,$,fe*K,fe/j.locationSize*oe*K,ce)}}else if(V!==
void 0){let $=V[Y];if($!==void 0)switch($.length){case 2:i.vertexAttrib2fv(j.location,$);break;case 3:i.vertexAttrib3fv(j.location,$);break;case 4:i.vertexAttrib4fv(
j.location,$);break;default:i.vertexAttrib1fv(j.location,$)}}}}d()})(g,_,x,y),b!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(b).buffer))},reset:v,
resetDefaultState:f,dispose:function(){v();for(let g in n){let _=n[g];for(let x in _){let y=_[x];for(let b in y)c(y[b].object),delete y[b];delete _[x]}
delete n[g]}},releaseStatesOfGeometry:function(g){if(n[g.id]===void 0)return;let _=n[g.id];for(let x in _){let y=_[x];for(let b in y)c(y[b].object),delete y[b];
delete _[x]}delete n[g.id]},releaseStatesOfProgram:function(g){for(let _ in n){let x=n[_];if(x[g.id]===void 0)continue;let y=x[g.id];for(let b in y)c(
y[b].object),delete y[b];delete x[g.id]}},initAttributes:h,enableAttribute:p,disableUnusedAttributes:d}}function ef(i,e,t){let n;function r(s,a,o){o!==
0&&(i.drawArraysInstanced(n,s,a,o),t.update(a,n,o))}this.setMode=function(s){n=s},this.render=function(s,a){i.drawArrays(n,s,a),t.update(a,n,1)},this.
renderInstances=r,this.renderMultiDraw=function(s,a,o){if(o===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,s,0,a,0,o);let c=0;for(let l=0;l<
o;l++)c+=a[l];t.update(c,n,1)},this.renderMultiDrawInstances=function(s,a,o,c){if(o===0)return;let l=e.get("WEBGL_multi_draw");if(l===null)for(let h=0;h<
s.length;h++)r(s[h],a[h],c[h]);else{l.multiDrawArraysInstancedWEBGL(n,s,0,a,0,c,0,o);let h=0;for(let p=0;p<o;p++)h+=a[p]*c[p];t.update(h,n,1)}}}function tf(i,e,t,n){
let r;function s(u){if(u==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,
i.HIGH_FLOAT).precision>0)return"highp";u="mediump"}return u==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(
i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=t.precision!==void 0?t.precision:"highp",o=s(a);o!==a&&(console.warn("THREE.WebGL\
Renderer:",a,"not supported, using",o,"instead."),a=o);let c=t.logarithmicDepthBuffer===!0,l=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),h=i.
getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS);return{isWebGL2:!0,getMaxAnisotropy:function(){if(r!==void 0)
return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let u=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(u.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else
r=0;return r},getMaxPrecision:s,textureFormatReadable:function(u){return u===Nn||n.convert(u)===i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(u){
let d=u===_i&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(u!==On&&n.convert(u)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&
u!==Dn&&!d)},precision:a,logarithmicDepthBuffer:c,reverseDepthBuffer:l,maxTextures:h,maxVertexTextures:p,maxTextureSize:i.getParameter(i.MAX_TEXTURE_SIZE),
maxCubemapSize:i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:i.getParameter(i.MAX_VERTEX_ATTRIBS),maxVertexUniforms:i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),
maxVaryings:i.getParameter(i.MAX_VARYING_VECTORS),maxFragmentUniforms:i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),vertexTextures:p>0,maxSamples:i.getParameter(
i.MAX_SAMPLES)}}function nf(i){let e=this,t=null,n=0,r=!1,s=!1,a=new $n,o=new De,c={value:null,needsUpdate:!1};function l(h,p,u,d){let m=h!==null?h.length:
0,v=null;if(m!==0){if(v=c.value,d!==!0||v===null){let f=u+4*m,g=p.matrixWorldInverse;o.getNormalMatrix(g),(v===null||v.length<f)&&(v=new Float32Array(
f));for(let _=0,x=u;_!==m;++_,x+=4)a.copy(h[_]).applyMatrix4(g,o),a.normal.toArray(v,x),v[x+3]=a.constant}c.value=v,c.needsUpdate=!0}return e.numPlanes=
m,e.numIntersection=0,v}this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,p){let u=h.length!==0||p||n!==0||r;return r=p,n=h.
length,u},this.beginShadows=function(){s=!0,l(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,p){t=l(h,p,0)},this.setState=function(h,p,u){
let d=h.clippingPlanes,m=h.clipIntersection,v=h.clipShadows,f=i.get(h);if(!r||d===null||d.length===0||s&&!v)s?l(null):(function(){c.value!==t&&(c.value=
t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0})();else{let g=s?0:n,_=4*g,x=f.clippingState||null;c.value=x,x=l(d,p,_,u);for(let y=0;y!==_;++y)
x[y]=t[y];f.clippingState=x,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=g}}}function rf(i){let e=new WeakMap;function t(r,s){return s===sl?
r.mapping=br:s===al&&(r.mapping=Sr),r}function n(r){let s=r.target;s.removeEventListener("dispose",n);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}
return{get:function(r){if(r&&r.isTexture){let s=r.mapping;if(s===sl||s===al){if(e.has(r))return t(e.get(r).texture,r.mapping);{let a=r.image;if(a&&a.height>
0){let o=new Vl(a.height);return o.fromEquirectangularTexture(i,r),e.set(r,o),r.addEventListener("dispose",n),t(o.texture,r.mapping)}return null}}}return r},
dispose:function(){e=new WeakMap}}}var Pr=class extends ps{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="O\
rthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){
return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=
e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,
offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=
s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){
let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,a=n+e,o=r+
t,c=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/
this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,c,this.
near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.
zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=
this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},$h=[.125,.215,.35,.446,.526,.582],Qr=20,Wo=new Pr,Qh=new xe,Xo=null,jo=0,qo=0,
Yo=!1,Di=(1+Math.sqrt(5))/2,ur=1/Di,eu=[new R(-Di,ur,0),new R(Di,ur,0),new R(-ur,0,Di),new R(ur,0,Di),new R(0,Di,-ur),new R(0,Di,ur),new R(-1,1,-1),new R(
1,1,-1),new R(-1,1,1),new R(1,1,1)],Ir=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=
[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100){
Xo=this._renderer.getRenderTarget(),jo=this._renderer.getActiveCubeFace(),qo=this._renderer.getActiveMipmapLevel(),Yo=this._renderer.xr.enabled,this._renderer.
xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(
s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){
this._cubemapMaterial===null&&(this._cubemapMaterial=iu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===
null&&(this._equirectMaterial=nu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.
dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,
this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();
for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Xo,jo,qo),this._renderer.xr.enabled=Yo,
e.scissorTest=!1,$s(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===br||e.mapping===Sr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].
image.width):this._setSize(e.image.width/4),Xo=this._renderer.getRenderTarget(),jo=this._renderer.getActiveCubeFace(),qo=this._renderer.getActiveMipmapLevel(),
Yo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this.
_cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:vn,minFilter:vn,generateMipmaps:!1,type:_i,format:Nn,
colorSpace:xi,depthBuffer:!1},r=tu(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==
t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=tu(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this.
_lodPlanes,sigmas:this._sigmas}=(function(a){let o=[],c=[],l=[],h=a,p=a-4+1+$h.length;for(let u=0;u<p;u++){let d=Math.pow(2,h);c.push(d);let m=1/d;u>a-
4?m=$h[u-a+4-1]:u===0&&(m=0),l.push(m);let v=1/(d-2),f=-v,g=1+v,_=[f,f,g,f,g,g,f,f,g,g,f,g],x=6,y=6,b=3,M=2,A=1,L=new Float32Array(b*y*x),N=new Float32Array(
M*y*x),B=new Float32Array(A*y*x);for(let O=0;O<x;O++){let k=O%3*2/3-1,V=O>2?0:-1,Y=[k,V,0,k+2/3,V,0,k+2/3,V+1,0,k,V,0,k+2/3,V+1,0,k,V+1,0];L.set(Y,b*y*
O),N.set(_,M*y*O);let j=[O,O,O,O,O,O];B.set(j,A*y*O)}let z=new Ge;z.setAttribute("position",new lt(L,b)),z.setAttribute("uv",new lt(N,M)),z.setAttribute(
"faceIndex",new lt(B,A)),o.push(z),h>4&&h--}return{lodPlanes:o,sizeLods:c,sigmas:l}})(s)),this._blurMaterial=(function(a,o,c){let l=new Float32Array(Qr),
h=new R(0,1,0);return new jt({name:"SphericalGaussianBlur",defines:{n:Qr,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/c,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{
envMap:{value:null},samples:{value:1},weights:{value:l},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:zc(),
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
		`,blending:0,depthTest:!1,depthWrite:!1})})(s,e,t)}return r}_compileMaterial(e){let t=new Pe(this._lodPlanes[0],e);this._renderer.compile(t,Wo)}_sceneToCubeUV(e,t,n,r){
let s=new Ht(90,1,t,n),a=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],c=this._renderer,l=c.autoClear,h=c.toneMapping;c.getClearColor(Qh),c.toneMapping=0,c.autoClear=
!1;let p=new Qe({name:"PMREM.Background",side:1,depthWrite:!1,depthTest:!1}),u=new Pe(new vt,p),d=!1,m=e.background;m?m.isColor&&(p.color.copy(m),e.background=
null,d=!0):(p.color.copy(Qh),d=!0);for(let v=0;v<6;v++){let f=v%3;f===0?(s.up.set(0,a[v],0),s.lookAt(o[v],0,0)):f===1?(s.up.set(0,0,a[v]),s.lookAt(0,o[v],
0)):(s.up.set(0,a[v],0),s.lookAt(0,0,o[v]));let g=this._cubeSize;$s(r,f*g,v>2?g:0,g,g),c.setRenderTarget(r),d&&c.render(u,s),c.render(e,s)}u.geometry.
dispose(),u.material.dispose(),c.toneMapping=h,c.autoClear=l,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===br||e.mapping===Sr;
r?(this._cubemapMaterial===null&&(this._cubemapMaterial=iu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this.
_equirectMaterial===null&&(this._equirectMaterial=nu());let s=r?this._cubemapMaterial:this._equirectMaterial,a=new Pe(this._lodPlanes[0],s);s.uniforms.
envMap.value=e;let o=this._cubeSize;$s(t,0,0,3*o,2*o),n.setRenderTarget(t),n.render(a,Wo)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=
!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=eu[(r-s-1)%
eu.length];this._blur(e,s-1,s,a,o)}t.autoClear=n}_blur(e,t,n,r,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,"latitudinal",s),this._halfBlur(
a,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("b\
lur direction must be either latitudinal or longitudinal!");let h=new Pe(this._lodPlanes[r],l),p=l.uniforms,u=this._sizeLods[n]-1,d=isFinite(s)?Math.PI/
(2*u):2*Math.PI/39,m=s/d,v=isFinite(s)?1+Math.floor(3*m):Qr;v>Qr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${v} s\
amples when the maximum is set to 20`);let f=[],g=0;for(let y=0;y<Qr;++y){let b=y/m,M=Math.exp(-b*b/2);f.push(M),y===0?g+=M:y<v&&(g+=2*M)}for(let y=0;y<
f.length;y++)f[y]=f[y]/g;p.envMap.value=e.texture,p.samples.value=v,p.weights.value=f,p.latitudinal.value=a==="latitudinal",o&&(p.poleAxis.value=o);let{
_lodMax:_}=this;p.dTheta.value=d,p.mipInt.value=_-n;let x=this._sizeLods[r];$s(t,3*x*(r>_-4?r-_+4:0),4*(this._cubeSize-x),3*x,2*x),c.setRenderTarget(t),
c.render(h,Wo)}};function tu(i,e,t){let n=new tn(i,e,t);return n.texture.mapping=Ha,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function $s(i,e,t,n,r){
i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function nu(){return new jt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:zc(),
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
		`,blending:0,depthTest:!1,depthWrite:!1})}function iu(){return new jt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:zc(),
fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function zc(){return`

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
	`}function sf(i){let e=new WeakMap,t=null;function n(r){let s=r.target;s.removeEventListener("dispose",n);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}
return{get:function(r){if(r&&r.isTexture){let s=r.mapping,a=s===sl||s===al,o=s===br||s===Sr;if(a||o){let c=e.get(r),l=c!==void 0?c.texture.pmremVersion:
0;if(r.isRenderTargetTexture&&r.pmremVersion!==l)return t===null&&(t=new Ir(i)),c=a?t.fromEquirectangular(r,c):t.fromCubemap(r,c),c.texture.pmremVersion=
r.pmremVersion,e.set(r,c),c.texture;if(c!==void 0)return c.texture;{let h=r.image;return a&&h&&h.height>0||o&&h&&(function(p){let u=0,d=6;for(let m=0;m<
d;m++)p[m]!==void 0&&u++;return u===d})(h)?(t===null&&(t=new Ir(i)),c=a?t.fromEquirectangular(r):t.fromCubemap(r),c.texture.pmremVersion=r.pmremVersion,
e.set(r,c),r.addEventListener("dispose",n),c.texture):null}}}return r},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function af(i){
let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension(
"MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filt\
er_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compr\
essed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEB\
GL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEB\
GL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_colo\
r_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),
t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&as("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function of(i,e,t,n){
let r={},s=new WeakMap;function a(c){let l=c.target;l.index!==null&&e.remove(l.index);for(let p in l.attributes)e.remove(l.attributes[p]);for(let p in l.
morphAttributes){let u=l.morphAttributes[p];for(let d=0,m=u.length;d<m;d++)e.remove(u[d])}l.removeEventListener("dispose",a),delete r[l.id];let h=s.get(
l);h&&(e.remove(h),s.delete(l)),n.releaseStatesOfGeometry(l),l.isInstancedBufferGeometry===!0&&delete l._maxInstanceCount,t.memory.geometries--}function o(c){
let l=[],h=c.index,p=c.attributes.position,u=0;if(h!==null){let v=h.array;u=h.version;for(let f=0,g=v.length;f<g;f+=3){let _=v[f+0],x=v[f+1],y=v[f+2];
l.push(_,x,x,y,y,_)}}else{if(p===void 0)return;{let v=p.array;u=p.version;for(let f=0,g=v.length/3-1;f<g;f+=3){let _=f+0,x=f+1,y=f+2;l.push(_,x,x,y,y,
_)}}}let d=new(Xu(l)?Ta:Sa)(l,1);d.version=u;let m=s.get(c);m&&e.remove(m),s.set(c,d)}return{get:function(c,l){return r[l.id]===!0||(l.addEventListener(
"dispose",a),r[l.id]=!0,t.memory.geometries++),l},update:function(c){let l=c.attributes;for(let p in l)e.update(l[p],i.ARRAY_BUFFER);let h=c.morphAttributes;
for(let p in h){let u=h[p];for(let d=0,m=u.length;d<m;d++)e.update(u[d],i.ARRAY_BUFFER)}},getWireframeAttribute:function(c){let l=s.get(c);if(l){let h=c.
index;h!==null&&l.version<h.version&&o(c)}else o(c);return s.get(c)}}}function lf(i,e,t){let n,r,s;function a(o,c,l){l!==0&&(i.drawElementsInstanced(n,
c,r,o*s,l),t.update(c,n,l))}this.setMode=function(o){n=o},this.setIndex=function(o){r=o.type,s=o.bytesPerElement},this.render=function(o,c){i.drawElements(
n,c,r,o*s),t.update(c,n,1)},this.renderInstances=a,this.renderMultiDraw=function(o,c,l){if(l===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(
n,c,0,r,o,0,l);let h=0;for(let p=0;p<l;p++)h+=c[p];t.update(h,n,1)},this.renderMultiDrawInstances=function(o,c,l,h){if(l===0)return;let p=e.get("WEBGL\
_multi_draw");if(p===null)for(let u=0;u<o.length;u++)a(o[u]/s,c[u],h[u]);else{p.multiDrawElementsInstancedWEBGL(n,c,0,r,o,0,h,0,l);let u=0;for(let d=0;d<
l;d++)u+=c[d]*h[d];t.update(u,n,1)}}}function cf(i){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,
programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,n,r){switch(e.calls++,n){case i.TRIANGLES:
e.triangles+=r*(t/3);break;case i.LINES:e.lines+=r*(t/2);break;case i.LINE_STRIP:e.lines+=r*(t-1);break;case i.LINE_LOOP:e.lines+=r*t;break;case i.POINTS:
e.points+=r*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",n)}}}}function hf(i,e,t){let n=new WeakMap,r=new st;return{update:function(s,a,o){
let c=s.morphTargetInfluences,l=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=l!==void 0?l.length:0,p=n.get(a);if(p===
void 0||p.count!==h){let L=function(){M.dispose(),n.delete(a),a.removeEventListener("dispose",L)};p!==void 0&&p.texture.dispose();let u=a.morphAttributes.
position!==void 0,d=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,v=a.morphAttributes.position||[],f=a.morphAttributes.normal||
[],g=a.morphAttributes.color||[],_=0;u===!0&&(_=1),d===!0&&(_=2),m===!0&&(_=3);let x=a.attributes.position.count*_,y=1;x>e.maxTextureSize&&(y=Math.ceil(
x/e.maxTextureSize),x=e.maxTextureSize);let b=new Float32Array(x*y*4*h),M=new Ma(b,x,y,h);M.type=Dn,M.needsUpdate=!0;let A=4*_;for(let N=0;N<h;N++){let B=v[N],
z=f[N],O=g[N],k=x*y*4*N;for(let V=0;V<B.count;V++){let Y=V*A;u===!0&&(r.fromBufferAttribute(B,V),b[k+Y+0]=r.x,b[k+Y+1]=r.y,b[k+Y+2]=r.z,b[k+Y+3]=0),d===
!0&&(r.fromBufferAttribute(z,V),b[k+Y+4]=r.x,b[k+Y+5]=r.y,b[k+Y+6]=r.z,b[k+Y+7]=0),m===!0&&(r.fromBufferAttribute(O,V),b[k+Y+8]=r.x,b[k+Y+9]=r.y,b[k+Y+
10]=r.z,b[k+Y+11]=O.itemSize===4?r.w:1)}}p={count:h,texture:M,size:new re(x,y)},n.set(a,p),a.addEventListener("dispose",L)}if(s.isInstancedMesh===!0&&
s.morphTexture!==null)o.getUniforms().setValue(i,"morphTexture",s.morphTexture,t);else{let u=0;for(let m=0;m<c.length;m++)u+=c[m];let d=a.morphTargetsRelative?
1:1-u;o.getUniforms().setValue(i,"morphTargetBaseInfluence",d),o.getUniforms().setValue(i,"morphTargetInfluences",c)}o.getUniforms().setValue(i,"morph\
TargetsTexture",p.texture,t),o.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}}}function uf(i,e,t,n){let r=new WeakMap;function s(a){let o=a.
target;o.removeEventListener("dispose",s),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:function(a){let o=n.
render.frame,c=a.geometry,l=e.get(a,c);if(r.get(l)!==o&&(e.update(l),r.set(l,o)),a.isInstancedMesh&&(a.hasEventListener("dispose",s)===!1&&a.addEventListener(
"dispose",s),r.get(a)!==o&&(t.update(a.instanceMatrix,i.ARRAY_BUFFER),a.instanceColor!==null&&t.update(a.instanceColor,i.ARRAY_BUFFER),r.set(a,o))),a.
isSkinnedMesh){let h=a.skeleton;r.get(h)!==o&&(h.update(),r.set(h,o))}return l},dispose:function(){r=new WeakMap}}}var Ea=class extends Xt{constructor(e,t,n,r,s,a,o,c,l,h=1026){
if(h!==ds&&h!==wr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ds&&(n=Bi),n===void 0&&
h===wr&&(n=Tr),super(null,r,s,a,o,c,h,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:en,this.minFilter=c!==void 0?
c:en,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){
let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Zu=new Xt,ru=new Ea(1,1),Ju=new Ma,Ku=new Fl,$u=new wa,
su=[],au=[],ou=new Float32Array(16),lu=new Float32Array(9),cu=new Float32Array(4);function Nr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=su[r];
if(s===void 0&&(s=new Float32Array(r),su[r]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(s,o)}return s}function Et(i,e){if(i.length!==
e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function At(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Xa(i,e){
let t=au[e];t===void 0&&(t=new Int32Array(e),au[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function df(i,e){let t=this.cache;t[0]!==
e&&(i.uniform1f(this.addr,e),t[0]=e)}function pf(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(i.uniform2f(this.addr,e.x,e.y),t[0]=e.
x,t[1]=e.y);else{if(Et(t,e))return;i.uniform2fv(this.addr,e),At(t,e)}}function ff(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===
e.z||(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(i.uniform3f(this.addr,e.
r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Et(t,e))return;i.uniform3fv(this.addr,e),At(t,e)}}function mf(i,e){let t=this.cache;if(e.x!==void 0)t[0]===
e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;i.uniform4fv(
this.addr,e),At(t,e)}}function gf(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Et(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),At(t,e)}else{
if(Et(t,n))return;cu.set(n),i.uniformMatrix2fv(this.addr,!1,cu),At(t,n)}}function vf(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Et(t,e))return;
i.uniformMatrix3fv(this.addr,!1,e),At(t,e)}else{if(Et(t,n))return;lu.set(n),i.uniformMatrix3fv(this.addr,!1,lu),At(t,n)}}function _f(i,e){let t=this.cache,
n=e.elements;if(n===void 0){if(Et(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),At(t,e)}else{if(Et(t,n))return;ou.set(n),i.uniformMatrix4fv(this.addr,
!1,ou),At(t,n)}}function xf(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function yf(i,e){let t=this.cache;if(e.x!==void 0)t[0]===
e.x&&t[1]===e.y||(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;i.uniform2iv(this.addr,e),At(t,e)}}function Mf(i,e){let t=this.
cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Et(t,e))return;i.uniform3iv(
this.addr,e),At(t,e)}}function bf(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(i.uniform4i(this.addr,e.x,e.y,
e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;i.uniform4iv(this.addr,e),At(t,e)}}function Sf(i,e){let t=this.cache;t[0]!==e&&(i.
uniform1ui(this.addr,e),t[0]=e)}function Tf(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=
e.y);else{if(Et(t,e))return;i.uniform2uiv(this.addr,e),At(t,e)}}function wf(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||
(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Et(t,e))return;i.uniform3uiv(this.addr,e),At(t,e)}}function Ef(i,e){let t=this.
cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{
if(Et(t,e))return;i.uniform4uiv(this.addr,e),At(t,e)}}function Af(i,e,t){let n=this.cache,r=t.allocateTextureUnit(),s;n[0]!==r&&(i.uniform1i(this.addr,
r),n[0]=r),this.type===i.SAMPLER_2D_SHADOW?(ru.compareFunction=515,s=ru):s=Zu,t.setTexture2D(e||s,r)}function Cf(i,e,t){let n=this.cache,r=t.allocateTextureUnit();
n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Ku,r)}function Rf(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(
this.addr,r),n[0]=r),t.setTextureCube(e||$u,r)}function Pf(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=
r),t.setTexture2DArray(e||Ju,r)}function If(i,e){i.uniform1fv(this.addr,e)}function Lf(i,e){let t=Nr(e,this.size,2);i.uniform2fv(this.addr,t)}function Uf(i,e){
let t=Nr(e,this.size,3);i.uniform3fv(this.addr,t)}function Df(i,e){let t=Nr(e,this.size,4);i.uniform4fv(this.addr,t)}function Nf(i,e){let t=Nr(e,this.
size,4);i.uniformMatrix2fv(this.addr,!1,t)}function zf(i,e){let t=Nr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Of(i,e){let t=Nr(e,this.
size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Bf(i,e){i.uniform1iv(this.addr,e)}function Ff(i,e){i.uniform2iv(this.addr,e)}function kf(i,e){i.uniform3iv(
this.addr,e)}function Vf(i,e){i.uniform4iv(this.addr,e)}function Gf(i,e){i.uniform1uiv(this.addr,e)}function Hf(i,e){i.uniform2uiv(this.addr,e)}function Wf(i,e){
i.uniform3uiv(this.addr,e)}function Xf(i,e){i.uniform4uiv(this.addr,e)}function jf(i,e,t){let n=this.cache,r=e.length,s=Xa(t,r);Et(n,s)||(i.uniform1iv(
this.addr,s),At(n,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||Zu,s[a])}function qf(i,e,t){let n=this.cache,r=e.length,s=Xa(t,r);Et(n,s)||(i.uniform1iv(
this.addr,s),At(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||Ku,s[a])}function Yf(i,e,t){let n=this.cache,r=e.length,s=Xa(t,r);Et(n,s)||(i.uniform1iv(
this.addr,s),At(n,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||$u,s[a])}function Zf(i,e,t){let n=this.cache,r=e.length,s=Xa(t,r);Et(n,s)||(i.uniform1iv(
this.addr,s),At(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||Ju,s[a])}var Gl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.
type=t.type,this.setValue=(function(r){switch(r){case 5126:return df;case 35664:return pf;case 35665:return ff;case 35666:return mf;case 35674:return gf;case 35675:
return vf;case 35676:return _f;case 5124:case 35670:return xf;case 35667:case 35671:return yf;case 35668:case 35672:return Mf;case 35669:case 35673:return bf;case 5125:
return Sf;case 36294:return Tf;case 36295:return wf;case 36296:return Ef;case 35678:case 36198:case 36298:case 36306:case 35682:return Af;case 35679:case 36299:case 36307:
return Cf;case 35680:case 36300:case 36308:case 36293:return Rf;case 36289:case 36303:case 36311:case 36292:return Pf}})(t.type)}},Hl=class{constructor(e,t,n){
this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(r){switch(r){case 5126:return If;case 35664:return Lf;case 35665:
return Uf;case 35666:return Df;case 35674:return Nf;case 35675:return zf;case 35676:return Of;case 5124:case 35670:return Bf;case 35667:case 35671:return Ff;case 35668:case 35672:
return kf;case 35669:case 35673:return Vf;case 5125:return Gf;case 36294:return Hf;case 36295:return Wf;case 36296:return Xf;case 35678:case 36198:case 36298:case 36306:case 35682:
return jf;case 35679:case 36299:case 36307:return qf;case 35680:case 36300:case 36308:case 36293:return Yf;case 36289:case 36303:case 36311:case 36292:
return Zf}})(t.type)}},Wl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];
o.setValue(e,t[o.id],n)}}},Zo=/(\w+)(\])?(\[|\.)?/g;function hu(i,e){i.seq.push(e),i.map[e.id]=e}function Jf(i,e,t){let n=i.name,r=n.length;for(Zo.lastIndex=
0;;){let s=Zo.exec(n),a=Zo.lastIndex,o=s[1],c=s[2]==="]",l=s[3];if(c&&(o|=0),l===void 0||l==="["&&a+2===r){hu(t,l===void 0?new Gl(o,i,e):new Hl(o,i,e));
break}{let h=t.map[o];h===void 0&&(h=new Wl(o),hu(t,h)),t=h}}}var Mr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);
for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r);Jf(s,e.getUniformLocation(t,s.name),this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(
e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],c=n[o.id];c.
needsUpdate!==!1&&o.setValue(e,c.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&n.push(a)}return n}};
function uu(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Kf=0,du=new De;function pu(i,e,t){let n=i.getShaderParameter(
e,i.COMPILE_STATUS),r=i.getShaderInfoLog(e).trim();if(n&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let a=parseInt(s[1]);return t.toUpperCase()+
`

`+r+`

`+(function(o,c){let l=o.split(`
`),h=[],p=Math.max(c-6,0),u=Math.min(c+6,l.length);for(let d=p;d<u;d++){let m=d+1;h.push(`${m===c?">":" "} ${m}: ${l[d]}`)}return h.join(`
`)})(i.getShaderSource(e),a)}return r}function $f(i,e){let t=(function(n){Je._getMatrix(du,Je.workingColorSpace,n);let r=`mat3( ${du.elements.map((s=>s.
toFixed(4)))} )`;switch(Je.getTransfer(n)){case Wa:return[r,"LinearTransferOETF"];case tt:return[r,"sRGBTransferOETF"];default:return console.warn("TH\
REE.WebGLProgram: Unsupported color space: ",n),[r,"LinearTransferOETF"]}})(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}\
, value.a ) );`,"}"].join(`
`)}function Qf(i,e){let t;switch(e){case 1:t="Linear";break;case 2:t="Reinhard";break;case 3:t="Cineon";break;case 4:t="ACESFilmic";break;case 6:t="Ag\
X";break;case 7:t="Neutral";break;case 5:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec\
3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Qs=new R;function em(){return Je.getLuminanceCoefficients(Qs),["float luminance( cons\
t in vec3 rgb ) {",`	const vec3 weights = vec3( ${Qs.x.toFixed(4)}, ${Qs.y.toFixed(4)}, ${Qs.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(
`
`)}function es(i){return i!==""}function fu(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,
e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(
/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,
e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).
replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function mu(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,
e.numClippingPlanes-e.numClipIntersection)}var tm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xl(i){return i.replace(tm,im)}var nm=new Map;function im(i,e){
let t=Fe[e];if(t===void 0){let n=nm.get(e);if(n===void 0)throw new Error("Can not resolve #include <"+e+">");t=Fe[n],console.warn('THREE.WebGLRenderer\
: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n)}return Xl(t)}var rm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;
function gu(i){return i.replace(rm,sm)}function sm(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").
replace(/UNROLLED_LOOP_INDEX/g,s);return r}function vu(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function am(i,e,t,n){let r=i.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,c=(function(z){let O="SHADOWMAP_TY\
PE_BASIC";return z.shadowMapType===1?O="SHADOWMAP_TYPE_PCF":z.shadowMapType===2?O="SHADOWMAP_TYPE_PCF_SOFT":z.shadowMapType===3&&(O="SHADOWMAP_TYPE_VS\
M"),O})(t),l=(function(z){let O="ENVMAP_TYPE_CUBE";if(z.envMap)switch(z.envMapMode){case br:case Sr:O="ENVMAP_TYPE_CUBE";break;case Ha:O="ENVMAP_TYPE_\
CUBE_UV"}return O})(t),h=(function(z){let O="ENVMAP_MODE_REFLECTION";return z.envMap&&z.envMapMode===Sr&&(O="ENVMAP_MODE_REFRACTION"),O})(t),p=(function(z){
let O="ENVMAP_BLENDING_NONE";if(z.envMap)switch(z.combine){case 0:O="ENVMAP_BLENDING_MULTIPLY";break;case 1:O="ENVMAP_BLENDING_MIX";break;case 2:O="EN\
VMAP_BLENDING_ADD"}return O})(t),u=(function(z){let O=z.envMapCubeUVHeight;if(O===null)return null;let k=Math.log2(O)-2,V=1/O;return{texelWidth:1/(3*Math.
max(Math.pow(2,k),112)),texelHeight:V,maxMip:k}})(t),d=(function(z){return[z.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : requi\
re":"",z.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(es).join(`
`)})(t),m=(function(z){let O=[];for(let k in z){let V=z[k];V!==!1&&O.push("#define "+k+" "+V)}return O.join(`
`)})(s),v=r.createProgram(),f,g,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(es).join(`
`),f.length>0&&(f+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(es).join(`
`),g.length>0&&(g+=`
`)):(f=[vu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?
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
"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT\
_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","u\
niform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;",
"uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 insta\
nceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","att\
ribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 u\
v3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_C\
OLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(es).join(`
`),g=[vu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#defin\
e FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVM\
AP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+p:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TE\
XEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?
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
flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMU\
LTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?
"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"",
"uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==0?"#define TONE_MAPPING":"",t.toneMapping!==0?
Fe.tonemapping_pars_fragment:"",t.toneMapping!==0?Qf("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Fe.
colorspace_pars_fragment,$f("linearToOutputTexel",t.outputColorSpace),em(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(es).join(`
`)),a=Xl(a),a=fu(a,t),a=mu(a,t),o=Xl(o),o=fu(o,t),o=mu(o,t),a=gu(a),o=gu(o),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,f=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,g=["#define varying in",t.glslVersion===Ih?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ih?"":"#define gl_FragColor pc_f\
ragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#defin\
e texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGra\
d","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let x=_+f+a,y=_+g+o,b=uu(r,r.VERTEX_SHADER,x),M=uu(r,r.FRAGMENT_SHADER,y);function A(z){if(i.debug.checkShaderErrors){let O=r.getProgramInfoLog(v).
trim(),k=r.getShaderInfoLog(b).trim(),V=r.getShaderInfoLog(M).trim(),Y=!0,j=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(Y=!1,typeof i.debug.onShaderError==
"function")i.debug.onShaderError(r,v,b,M);else{let Q=pu(r,b,"vertex"),$=pu(r,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+
" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+z.name+`
Material Type: `+z.type+`

Program Info Log: `+O+`
`+Q+`
`+$)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):k!==""&&V!==""||(j=!1);j&&(z.diagnostics={runnable:Y,programLog:O,vertexShader:{
log:k,prefix:f},fragmentShader:{log:V,prefix:g}})}r.deleteShader(b),r.deleteShader(M),L=new Mr(r,v),N=(function(O,k){let V={},Y=O.getProgramParameter(
k,O.ACTIVE_ATTRIBUTES);for(let j=0;j<Y;j++){let Q=O.getActiveAttrib(k,j),$=Q.name,fe=1;Q.type===O.FLOAT_MAT2&&(fe=2),Q.type===O.FLOAT_MAT3&&(fe=3),Q.type===
O.FLOAT_MAT4&&(fe=4),V[$]={type:Q.type,location:O.getAttribLocation(k,$),locationSize:fe}}return V})(r,v)}let L,N;r.attachShader(v,b),r.attachShader(v,
M),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(
v),this.getUniforms=function(){return L===void 0&&A(this),L},this.getAttributes=function(){return N===void 0&&A(this),N};let B=t.rendererExtensionParallelShaderCompile===
!1;return this.isReady=function(){return B===!1&&(B=r.getProgramParameter(v,37297)),B},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(
v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Kf++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=b,
this.fragmentShader=M,this}var om=0,jl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,
r=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&
(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);
return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(
e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===
void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ql(e),t.set(e,n)),n}},ql=class{constructor(e){
this.id=om++,this.code=e,this.usedTimes=0}};function lm(i,e,t,n,r,s,a){let o=new ba,c=new jl,l=new Set,h=[],p=r.logarithmicDepthBuffer,u=r.vertexTextures,
d=r.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"\
lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",
LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(f){return l.
add(f),f===0?"uv":`uv${f}`}return{getParameters:function(f,g,_,x,y){let b=x.fog,M=y.geometry,A=f.isMeshStandardMaterial?x.environment:null,L=(f.isMeshStandardMaterial?
t:e).get(f.envMap||A),N=L&&L.mapping===Ha?L.image.height:null,B=m[f.type];f.precision!==null&&(d=r.getMaxPrecision(f.precision),d!==f.precision&&console.
warn("THREE.WebGLProgram.getParameters:",f.precision,"not supported, using",d,"instead."));let z=M.morphAttributes.position||M.morphAttributes.normal||
M.morphAttributes.color,O=z!==void 0?z.length:0,k,V,Y,j,Q=0;if(M.morphAttributes.position!==void 0&&(Q=1),M.morphAttributes.normal!==void 0&&(Q=2),M.morphAttributes.
color!==void 0&&(Q=3),B){let jr=Ln[B];k=jr.vertexShader,V=jr.fragmentShader}else k=f.vertexShader,V=f.fragmentShader,c.update(f),Y=c.getVertexShaderID(
f),j=c.getFragmentShaderID(f);let $=i.getRenderTarget(),fe=i.state.buffers.depth.getReversed(),ve=y.isInstancedMesh===!0,ee=y.isBatchedMesh===!0,H=!!f.
map,K=!!f.matcap,ce=!!L,oe=!!f.aoMap,w=!!f.lightMap,T=!!f.bumpMap,E=!!f.normalMap,I=!!f.displacementMap,P=!!f.emissiveMap,U=!!f.metalnessMap,S=!!f.roughnessMap,
D=f.anisotropy>0,F=f.clearcoat>0,ne=f.dispersion>0,G=f.iridescence>0,te=f.sheen>0,J=f.transmission>0,se=D&&!!f.anisotropyMap,_e=F&&!!f.clearcoatMap,ae=F&&
!!f.clearcoatNormalMap,de=F&&!!f.clearcoatRoughnessMap,Me=G&&!!f.iridescenceMap,Ce=G&&!!f.iridescenceThicknessMap,Ae=te&&!!f.sheenColorMap,ge=te&&!!f.
sheenRoughnessMap,pe=!!f.specularMap,ke=!!f.specularColorMap,Le=!!f.specularIntensityMap,le=J&&!!f.transmissionMap,Ue=J&&!!f.thicknessMap,We=!!f.gradientMap,
Ut=!!f.alphaMap,sn=f.alphaTest>0,Wt=!!f.alphaHash,Kt=!!f.extensions,jn=0;f.toneMapped&&($!==null&&$.isXRRenderTarget!==!0||(jn=i.toneMapping));let W={
shaderID:B,shaderType:f.type,shaderName:f.name,vertexShader:k,fragmentShader:V,defines:f.defines,customVertexShaderID:Y,customFragmentShaderID:j,isRawShaderMaterial:f.
isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:d,batching:ee,batchingColor:ee&&y._colorsTexture!==null,instancing:ve,instancingColor:ve&&
y.instanceColor!==null,instancingMorph:ve&&y.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:$===null?i.outputColorSpace:$.isXRRenderTarget===
!0?$.texture.colorSpace:xi,alphaToCoverage:!!f.alphaToCoverage,map:H,matcap:K,envMap:ce,envMapMode:ce&&L.mapping,envMapCubeUVHeight:N,aoMap:oe,lightMap:w,
bumpMap:T,normalMap:E,displacementMap:u&&I,emissiveMap:P,normalMapObjectSpace:E&&f.normalMapType===1,normalMapTangentSpace:E&&f.normalMapType===0,metalnessMap:U,
roughnessMap:S,anisotropy:D,anisotropyMap:se,clearcoat:F,clearcoatMap:_e,clearcoatNormalMap:ae,clearcoatRoughnessMap:de,dispersion:ne,iridescence:G,iridescenceMap:Me,
iridescenceThicknessMap:Ce,sheen:te,sheenColorMap:Ae,sheenRoughnessMap:ge,specularMap:pe,specularColorMap:ke,specularIntensityMap:Le,transmission:J,transmissionMap:le,
thicknessMap:Ue,gradientMap:We,opaque:f.transparent===!1&&f.blending===1&&f.alphaToCoverage===!1,alphaMap:Ut,alphaTest:sn,alphaHash:Wt,combine:f.combine,
mapUv:H&&v(f.map.channel),aoMapUv:oe&&v(f.aoMap.channel),lightMapUv:w&&v(f.lightMap.channel),bumpMapUv:T&&v(f.bumpMap.channel),normalMapUv:E&&v(f.normalMap.
channel),displacementMapUv:I&&v(f.displacementMap.channel),emissiveMapUv:P&&v(f.emissiveMap.channel),metalnessMapUv:U&&v(f.metalnessMap.channel),roughnessMapUv:S&&
v(f.roughnessMap.channel),anisotropyMapUv:se&&v(f.anisotropyMap.channel),clearcoatMapUv:_e&&v(f.clearcoatMap.channel),clearcoatNormalMapUv:ae&&v(f.clearcoatNormalMap.
channel),clearcoatRoughnessMapUv:de&&v(f.clearcoatRoughnessMap.channel),iridescenceMapUv:Me&&v(f.iridescenceMap.channel),iridescenceThicknessMapUv:Ce&&
v(f.iridescenceThicknessMap.channel),sheenColorMapUv:Ae&&v(f.sheenColorMap.channel),sheenRoughnessMapUv:ge&&v(f.sheenRoughnessMap.channel),specularMapUv:pe&&
v(f.specularMap.channel),specularColorMapUv:ke&&v(f.specularColorMap.channel),specularIntensityMapUv:Le&&v(f.specularIntensityMap.channel),transmissionMapUv:le&&
v(f.transmissionMap.channel),thicknessMapUv:Ue&&v(f.thicknessMap.channel),alphaMapUv:Ut&&v(f.alphaMap.channel),vertexTangents:!!M.attributes.tangent&&
(E||D),vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!M.attributes.color&&M.attributes.color.itemSize===4,pointsUvs:y.isPoints===!0&&
!!M.attributes.uv&&(H||Ut),fog:!!b,useFog:f.fog===!0,fogExp2:!!b&&b.isFogExp2,flatShading:f.flatShading===!0,sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:p,
reverseDepthBuffer:fe,skinning:y.isSkinnedMesh===!0,morphTargets:M.morphAttributes.position!==void 0,morphNormals:M.morphAttributes.normal!==void 0,morphColors:M.
morphAttributes.color!==void 0,morphTargetsCount:O,morphTextureStride:Q,numDirLights:g.directional.length,numPointLights:g.point.length,numSpotLights:g.
spot.length,numSpotLightMaps:g.spotLightMap.length,numRectAreaLights:g.rectArea.length,numHemiLights:g.hemi.length,numDirLightShadows:g.directionalShadowMap.
length,numPointLightShadows:g.pointShadowMap.length,numSpotLightShadows:g.spotShadowMap.length,numSpotLightShadowsWithMaps:g.numSpotLightShadowsWithMaps,
numLightProbes:g.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:f.dithering,shadowMapEnabled:i.shadowMap.
enabled&&_.length>0,shadowMapType:i.shadowMap.type,toneMapping:jn,decodeVideoTexture:H&&f.map.isVideoTexture===!0&&Je.getTransfer(f.map.colorSpace)===
tt,decodeVideoTextureEmissive:P&&f.emissiveMap.isVideoTexture===!0&&Je.getTransfer(f.emissiveMap.colorSpace)===tt,premultipliedAlpha:f.premultipliedAlpha,
doubleSided:f.side===2,flipSided:f.side===1,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,
extensionClipCullDistance:Kt&&f.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Kt&&f.extensions.multiDraw===!0||
ee)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};
return W.vertexUv1s=l.has(1),W.vertexUv2s=l.has(2),W.vertexUv3s=l.has(3),l.clear(),W},getProgramCacheKey:function(f){let g=[];if(f.shaderID?g.push(f.shaderID):
(g.push(f.customVertexShaderID),g.push(f.customFragmentShaderID)),f.defines!==void 0)for(let _ in f.defines)g.push(_),g.push(f.defines[_]);return f.isRawShaderMaterial===
!1&&((function(_,x){_.push(x.precision),_.push(x.outputColorSpace),_.push(x.envMapMode),_.push(x.envMapCubeUVHeight),_.push(x.mapUv),_.push(x.alphaMapUv),
_.push(x.lightMapUv),_.push(x.aoMapUv),_.push(x.bumpMapUv),_.push(x.normalMapUv),_.push(x.displacementMapUv),_.push(x.emissiveMapUv),_.push(x.metalnessMapUv),
_.push(x.roughnessMapUv),_.push(x.anisotropyMapUv),_.push(x.clearcoatMapUv),_.push(x.clearcoatNormalMapUv),_.push(x.clearcoatRoughnessMapUv),_.push(x.
iridescenceMapUv),_.push(x.iridescenceThicknessMapUv),_.push(x.sheenColorMapUv),_.push(x.sheenRoughnessMapUv),_.push(x.specularMapUv),_.push(x.specularColorMapUv),
_.push(x.specularIntensityMapUv),_.push(x.transmissionMapUv),_.push(x.thicknessMapUv),_.push(x.combine),_.push(x.fogExp2),_.push(x.sizeAttenuation),_.
push(x.morphTargetsCount),_.push(x.morphAttributeCount),_.push(x.numDirLights),_.push(x.numPointLights),_.push(x.numSpotLights),_.push(x.numSpotLightMaps),
_.push(x.numHemiLights),_.push(x.numRectAreaLights),_.push(x.numDirLightShadows),_.push(x.numPointLightShadows),_.push(x.numSpotLightShadows),_.push(x.
numSpotLightShadowsWithMaps),_.push(x.numLightProbes),_.push(x.shadowMapType),_.push(x.toneMapping),_.push(x.numClippingPlanes),_.push(x.numClipIntersection),
_.push(x.depthPacking)})(g,f),(function(_,x){o.disableAll(),x.supportsVertexTextures&&o.enable(0),x.instancing&&o.enable(1),x.instancingColor&&o.enable(
2),x.instancingMorph&&o.enable(3),x.matcap&&o.enable(4),x.envMap&&o.enable(5),x.normalMapObjectSpace&&o.enable(6),x.normalMapTangentSpace&&o.enable(7),
x.clearcoat&&o.enable(8),x.iridescence&&o.enable(9),x.alphaTest&&o.enable(10),x.vertexColors&&o.enable(11),x.vertexAlphas&&o.enable(12),x.vertexUv1s&&
o.enable(13),x.vertexUv2s&&o.enable(14),x.vertexUv3s&&o.enable(15),x.vertexTangents&&o.enable(16),x.anisotropy&&o.enable(17),x.alphaHash&&o.enable(18),
x.batching&&o.enable(19),x.dispersion&&o.enable(20),x.batchingColor&&o.enable(21),_.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(
1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reverseDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(
6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),
x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(
17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),_.push(o.mask)})(
g,f),g.push(i.outputColorSpace)),g.push(f.customProgramCacheKey),g.join()},getUniforms:function(f){let g=m[f.type],_;if(g){let x=Ln[g];_=qp.clone(x.uniforms)}else
_=f.uniforms;return _},acquireProgram:function(f,g){let _;for(let x=0,y=h.length;x<y;x++){let b=h[x];if(b.cacheKey===g){_=b,++_.usedTimes;break}}return _===
void 0&&(_=new am(i,g,f,s),h.push(_)),_},releaseProgram:function(f){if(--f.usedTimes==0){let g=h.indexOf(f);h[g]=h[h.length-1],h.pop(),f.destroy()}},releaseShaderCache:function(f){
c.remove(f)},programs:h,dispose:function(){c.dispose()}}}function cm(){let i=new WeakMap;return{has:function(e){return i.has(e)},get:function(e){let t=i.
get(e);return t===void 0&&(t={},i.set(e,t)),t},remove:function(e){i.delete(e)},update:function(e,t,n){i.get(e)[t]=n},dispose:function(){i=new WeakMap}}}
function hm(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==
e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function _u(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.
renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function xu(){let i=[],e=0,t=[],n=[],r=[];function s(a,o,c,l,h,p){
let u=i[e];return u===void 0?(u={id:a.id,object:a,geometry:o,material:c,groupOrder:l,renderOrder:a.renderOrder,z:h,group:p},i[e]=u):(u.id=a.id,u.object=
a,u.geometry=o,u.material=c,u.groupOrder=l,u.renderOrder=a.renderOrder,u.z=h,u.group=p),e++,u}return{opaque:t,transmissive:n,transparent:r,init:function(){
e=0,t.length=0,n.length=0,r.length=0},push:function(a,o,c,l,h,p){let u=s(a,o,c,l,h,p);c.transmission>0?n.push(u):c.transparent===!0?r.push(u):t.push(u)},
unshift:function(a,o,c,l,h,p){let u=s(a,o,c,l,h,p);c.transmission>0?n.unshift(u):c.transparent===!0?r.unshift(u):t.unshift(u)},finish:function(){for(let a=e,
o=i.length;a<o;a++){let c=i[a];if(c.id===null)break;c.id=null,c.object=null,c.geometry=null,c.material=null,c.group=null}},sort:function(a,o){t.length>
1&&t.sort(a||hm),n.length>1&&n.sort(o||_u),r.length>1&&r.sort(o||_u)}}}function um(){let i=new WeakMap;return{get:function(e,t){let n=i.get(e),r;return n===
void 0?(r=new xu,i.set(e,[r])):t>=n.length?(r=new xu,n.push(r)):r=n[t],r},dispose:function(){i=new WeakMap}}}function dm(){let i={};return{get:function(e){
if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new R,color:new xe};break;case"SpotLight":t={position:new R,
direction:new R,color:new xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new R,color:new xe,distance:0,decay:0};break;case"\
HemisphereLight":t={direction:new R,skyColor:new xe,groundColor:new xe};break;case"RectAreaLight":t={color:new xe,position:new R,halfWidth:new R,halfHeight:new R}}
return i[e.id]=t,t}}}var pm=0;function fm(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function mm(i){let e=new dm,t=(function(){
let o={};return{get:function(c){if(o[c.id]!==void 0)return o[c.id];let l;switch(c.type){case"DirectionalLight":case"SpotLight":l={shadowIntensity:1,shadowBias:0,
shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"PointLight":l={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re,
shadowCameraNear:1,shadowCameraFar:1e3}}return o[c.id]=l,l}}})(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,
hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],
directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],
rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};
for(let o=0;o<9;o++)n.probe.push(new R);let r=new R,s=new we,a=new we;return{setup:function(o){let c=0,l=0,h=0;for(let A=0;A<9;A++)n.probe[A].set(0,0,
0);let p=0,u=0,d=0,m=0,v=0,f=0,g=0,_=0,x=0,y=0,b=0;o.sort(fm);for(let A=0,L=o.length;A<L;A++){let N=o[A],B=N.color,z=N.intensity,O=N.distance,k=N.shadow&&
N.shadow.map?N.shadow.map.texture:null;if(N.isAmbientLight)c+=B.r*z,l+=B.g*z,h+=B.b*z;else if(N.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(
N.sh.coefficients[V],z);b++}else if(N.isDirectionalLight){let V=e.get(N);if(V.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let Y=N.shadow,
j=t.get(N);j.shadowIntensity=Y.intensity,j.shadowBias=Y.bias,j.shadowNormalBias=Y.normalBias,j.shadowRadius=Y.radius,j.shadowMapSize=Y.mapSize,n.directionalShadow[p]=
j,n.directionalShadowMap[p]=k,n.directionalShadowMatrix[p]=N.shadow.matrix,f++}n.directional[p]=V,p++}else if(N.isSpotLight){let V=e.get(N);V.position.
setFromMatrixPosition(N.matrixWorld),V.color.copy(B).multiplyScalar(z),V.distance=O,V.coneCos=Math.cos(N.angle),V.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),
V.decay=N.decay,n.spot[d]=V;let Y=N.shadow;if(N.map&&(n.spotLightMap[x]=N.map,x++,Y.updateMatrices(N),N.castShadow&&y++),n.spotLightMatrix[d]=Y.matrix,
N.castShadow){let j=t.get(N);j.shadowIntensity=Y.intensity,j.shadowBias=Y.bias,j.shadowNormalBias=Y.normalBias,j.shadowRadius=Y.radius,j.shadowMapSize=
Y.mapSize,n.spotShadow[d]=j,n.spotShadowMap[d]=k,_++}d++}else if(N.isRectAreaLight){let V=e.get(N);V.color.copy(B).multiplyScalar(z),V.halfWidth.set(.5*
N.width,0,0),V.halfHeight.set(0,.5*N.height,0),n.rectArea[m]=V,m++}else if(N.isPointLight){let V=e.get(N);if(V.color.copy(N.color).multiplyScalar(N.intensity),
V.distance=N.distance,V.decay=N.decay,N.castShadow){let Y=N.shadow,j=t.get(N);j.shadowIntensity=Y.intensity,j.shadowBias=Y.bias,j.shadowNormalBias=Y.normalBias,
j.shadowRadius=Y.radius,j.shadowMapSize=Y.mapSize,j.shadowCameraNear=Y.camera.near,j.shadowCameraFar=Y.camera.far,n.pointShadow[u]=j,n.pointShadowMap[u]=
k,n.pointShadowMatrix[u]=N.shadow.matrix,g++}n.point[u]=V,u++}else if(N.isHemisphereLight){let V=e.get(N);V.skyColor.copy(N.color).multiplyScalar(z),V.
groundColor.copy(N.groundColor).multiplyScalar(z),n.hemi[v]=V,v++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=me.LTC_FLOAT_1,n.rectAreaLTC2=
me.LTC_FLOAT_2):(n.rectAreaLTC1=me.LTC_HALF_1,n.rectAreaLTC2=me.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=l,n.ambient[2]=h;let M=n.hash;M.directionalLength===
p&&M.pointLength===u&&M.spotLength===d&&M.rectAreaLength===m&&M.hemiLength===v&&M.numDirectionalShadows===f&&M.numPointShadows===g&&M.numSpotShadows===
_&&M.numSpotMaps===x&&M.numLightProbes===b||(n.directional.length=p,n.spot.length=d,n.rectArea.length=m,n.point.length=u,n.hemi.length=v,n.directionalShadow.
length=f,n.directionalShadowMap.length=f,n.pointShadow.length=g,n.pointShadowMap.length=g,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.
length=f,n.pointShadowMatrix.length=g,n.spotLightMatrix.length=_+x-y,n.spotLightMap.length=x,n.numSpotLightShadowsWithMaps=y,n.numLightProbes=b,M.directionalLength=
p,M.pointLength=u,M.spotLength=d,M.rectAreaLength=m,M.hemiLength=v,M.numDirectionalShadows=f,M.numPointShadows=g,M.numSpotShadows=_,M.numSpotMaps=x,M.
numLightProbes=b,n.version=pm++)},setupView:function(o,c){let l=0,h=0,p=0,u=0,d=0,m=c.matrixWorldInverse;for(let v=0,f=o.length;v<f;v++){let g=o[v];if(g.
isDirectionalLight){let _=n.directional[l];_.direction.setFromMatrixPosition(g.matrixWorld),r.setFromMatrixPosition(g.target.matrixWorld),_.direction.
sub(r),_.direction.transformDirection(m),l++}else if(g.isSpotLight){let _=n.spot[p];_.position.setFromMatrixPosition(g.matrixWorld),_.position.applyMatrix4(
m),_.direction.setFromMatrixPosition(g.matrixWorld),r.setFromMatrixPosition(g.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(m),
p++}else if(g.isRectAreaLight){let _=n.rectArea[u];_.position.setFromMatrixPosition(g.matrixWorld),_.position.applyMatrix4(m),a.identity(),s.copy(g.matrixWorld),
s.premultiply(m),a.extractRotation(s),_.halfWidth.set(.5*g.width,0,0),_.halfHeight.set(0,.5*g.height,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(
a),u++}else if(g.isPointLight){let _=n.point[h];_.position.setFromMatrixPosition(g.matrixWorld),_.position.applyMatrix4(m),h++}else if(g.isHemisphereLight){
let _=n.hemi[d];_.direction.setFromMatrixPosition(g.matrixWorld),_.direction.transformDirection(m),d++}}},state:n}}function yu(i){let e=new mm(i),t=[],
n=[],r={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:function(s){r.camera=s,t.length=0,n.length=0},state:r,
setupLights:function(){e.setup(t)},setupLightsView:function(s){e.setupView(t,s)},pushLight:function(s){t.push(s)},pushShadow:function(s){n.push(s)}}}function gm(i){
let e=new WeakMap;return{get:function(t,n=0){let r=e.get(t),s;return r===void 0?(s=new yu(i),e.set(t,[s])):n>=r.length?(s=new yu(i),r.push(s)):s=r[n],
s},dispose:function(){e=new WeakMap}}}var Yl=class extends vi{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=
!0,this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,
this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.
displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.
wireframeLinewidth=e.wireframeLinewidth,this}},Zl=class extends vi{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=
!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.
copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=
e.displacementBias,this}};function vm(i,e,t){let n=new Rr,r=new re,s=new re,a=new st,o=new Yl({depthPacking:3201}),c=new Zl,l={},h=t.maxTextureSize,p={
[ep]:1,[Cc]:0,[Tn]:2},u=new jt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new re},radius:{value:4}},vertexShader:`v\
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
}`}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let m=new Ge;m.setAttribute("position",new lt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Pe(
m,u),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let g=this.type;function _(M,A){let L=e.update(v);u.defines.VSM_SAMPLES!==
M.blurSamples&&(u.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null&&(M.mapPass=
new tn(r.x,r.y)),u.uniforms.shadow_pass.value=M.map.texture,u.uniforms.resolution.value=M.mapSize,u.uniforms.radius.value=M.radius,i.setRenderTarget(M.
mapPass),i.clear(),i.renderBufferDirect(A,null,L,u,v,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value=M.mapSize,d.uniforms.
radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(A,null,L,d,v,null)}function x(M,A,L,N){let B=null,z=L.isPointLight===!0?
M.customDistanceMaterial:M.customDepthMaterial;if(z!==void 0)B=z;else if(B=L.isPointLight===!0?c:o,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(
A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let O=B.uuid,
k=A.uuid,V=l[O];V===void 0&&(V={},l[O]=V);let Y=V[k];Y===void 0&&(Y=B.clone(),V[k]=Y,A.addEventListener("dispose",b)),B=Y}return B.visible=A.visible,B.
wireframe=A.wireframe,B.side=N===3?A.shadowSide!==null?A.shadowSide:A.side:A.shadowSide!==null?A.shadowSide:p[A.side],B.alphaMap=A.alphaMap,B.alphaTest=
A.alphaTest,B.map=A.map,B.clipShadows=A.clipShadows,B.clippingPlanes=A.clippingPlanes,B.clipIntersection=A.clipIntersection,B.displacementMap=A.displacementMap,
B.displacementScale=A.displacementScale,B.displacementBias=A.displacementBias,B.wireframeLinewidth=A.wireframeLinewidth,B.linewidth=A.linewidth,L.isPointLight===
!0&&B.isMeshDistanceMaterial===!0&&(i.properties.get(B).light=L),B}function y(M,A,L,N,B){if(M.visible===!1)return;if(M.layers.test(A.layers)&&(M.isMesh||
M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&B===3)&&(!M.frustumCulled||n.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,
M.matrixWorld);let O=e.update(M),k=M.material;if(Array.isArray(k)){let V=O.groups;for(let Y=0,j=V.length;Y<j;Y++){let Q=V[Y],$=k[Q.materialIndex];if($&&
$.visible){let fe=x(M,$,N,B);M.onBeforeShadow(i,M,A,L,O,fe,Q),i.renderBufferDirect(L,null,O,fe,M,Q),M.onAfterShadow(i,M,A,L,O,fe,Q)}}}else if(k.visible){
let V=x(M,k,N,B);M.onBeforeShadow(i,M,A,L,O,V,null),i.renderBufferDirect(L,null,O,V,M,null),M.onAfterShadow(i,M,A,L,O,V,null)}}let z=M.children;for(let O=0,
k=z.length;O<k;O++)y(z[O],A,L,N,B)}function b(M){M.target.removeEventListener("dispose",b);for(let A in l){let L=l[A],N=M.target.uuid;N in L&&(L[N].dispose(),
delete L[N])}}this.render=function(M,A,L){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||M.length===0)return;let N=i.getRenderTarget(),B=i.
getActiveCubeFace(),z=i.getActiveMipmapLevel(),O=i.state;O.setBlending(0),O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(
!1);let k=g!==3&&this.type===3,V=g===3&&this.type!==3;for(let Y=0,j=M.length;Y<j;Y++){let Q=M[Y],$=Q.shadow;if($===void 0){console.warn("THREE.WebGLSh\
adowMap:",Q,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;r.copy($.mapSize);let fe=$.getFrameExtents();if(r.multiply(fe),
s.copy($.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/fe.x),r.x=s.x*fe.x,$.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/fe.y),r.y=s.y*fe.y,$.mapSize.
y=s.y)),$.map===null||k===!0||V===!0){let ee=this.type!==3?{minFilter:en,magFilter:en}:{};$.map!==null&&$.map.dispose(),$.map=new tn(r.x,r.y,ee),$.map.
texture.name=Q.name+".shadowMap",$.camera.updateProjectionMatrix()}i.setRenderTarget($.map),i.clear();let ve=$.getViewportCount();for(let ee=0;ee<ve;ee++){
let H=$.getViewport(ee);a.set(s.x*H.x,s.y*H.y,s.x*H.z,s.y*H.w),O.viewport(a),$.updateMatrices(Q,ee),n=$.getFrustum(),y(A,L,$.camera,Q,this.type)}$.isPointLightShadow!==
!0&&this.type===3&&_($,L),$.needsUpdate=!1}g=this.type,f.needsUpdate=!1,i.setRenderTarget(N,B,z)}}var _m={[gp]:1,[_p]:6,[yp]:7,[xp]:5,[vp]:0,[bp]:2,[Sp]:4,
[Mp]:3};function xm(i,e){let t=new function(){let S=!1,D=new st,F=null,ne=new st(0,0,0,0);return{setMask:function(G){F===G||S||(i.colorMask(G,G,G,G),F=
G)},setLocked:function(G){S=G},setClear:function(G,te,J,se,_e){_e===!0&&(G*=se,te*=se,J*=se),D.set(G,te,J,se),ne.equals(D)===!1&&(i.clearColor(G,te,J,
se),ne.copy(D))},reset:function(){S=!1,F=null,ne.set(-1,0,0,0)}}},n=new function(){let S=!1,D=!1,F=null,ne=null,G=null;return{setReversed:function(te){
if(D!==te){let J=e.get("EXT_clip_control");D?J.clipControlEXT(J.LOWER_LEFT_EXT,J.ZERO_TO_ONE_EXT):J.clipControlEXT(J.LOWER_LEFT_EXT,J.NEGATIVE_ONE_TO_ONE_EXT);
let se=G;G=null,this.setClear(se)}D=te},getReversed:function(){return D},setTest:function(te){te?ce(i.DEPTH_TEST):oe(i.DEPTH_TEST)},setMask:function(te){
F===te||S||(i.depthMask(te),F=te)},setFunc:function(te){if(D&&(te=_m[te]),ne!==te){switch(te){case 0:i.depthFunc(i.NEVER);break;case 1:i.depthFunc(i.ALWAYS);
break;case 2:i.depthFunc(i.LESS);break;case 3:default:i.depthFunc(i.LEQUAL);break;case 4:i.depthFunc(i.EQUAL);break;case 5:i.depthFunc(i.GEQUAL);break;case 6:
i.depthFunc(i.GREATER);break;case 7:i.depthFunc(i.NOTEQUAL)}ne=te}},setLocked:function(te){S=te},setClear:function(te){G!==te&&(D&&(te=1-te),i.clearDepth(
te),G=te)},reset:function(){S=!1,F=null,ne=null,G=null,D=!1}}},r=new function(){let S=!1,D=null,F=null,ne=null,G=null,te=null,J=null,se=null,_e=null;return{
setTest:function(ae){S||(ae?ce(i.STENCIL_TEST):oe(i.STENCIL_TEST))},setMask:function(ae){D===ae||S||(i.stencilMask(ae),D=ae)},setFunc:function(ae,de,Me){
F===ae&&ne===de&&G===Me||(i.stencilFunc(ae,de,Me),F=ae,ne=de,G=Me)},setOp:function(ae,de,Me){te===ae&&J===de&&se===Me||(i.stencilOp(ae,de,Me),te=ae,J=
de,se=Me)},setLocked:function(ae){S=ae},setClear:function(ae){_e!==ae&&(i.clearStencil(ae),_e=ae)},reset:function(){S=!1,D=null,F=null,ne=null,G=null,
te=null,J=null,se=null,_e=null}}},s=new WeakMap,a=new WeakMap,o={},c={},l=new WeakMap,h=[],p=null,u=!1,d=null,m=null,v=null,f=null,g=null,_=null,x=null,
y=new xe(0,0,0),b=0,M=!1,A=null,L=null,N=null,B=null,z=null,O=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,V=0,Y=i.getParameter(i.VERSION);
Y.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(Y)[1]),k=V>=1):Y.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),k=V>=
2);let j=null,Q={},$=i.getParameter(i.SCISSOR_BOX),fe=i.getParameter(i.VIEWPORT),ve=new st().fromArray($),ee=new st().fromArray(fe);function H(S,D,F,ne){
let G=new Uint8Array(4),te=i.createTexture();i.bindTexture(S,te),i.texParameteri(S,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(S,i.TEXTURE_MAG_FILTER,
i.NEAREST);for(let J=0;J<F;J++)S===i.TEXTURE_3D||S===i.TEXTURE_2D_ARRAY?i.texImage3D(D,0,i.RGBA,1,1,ne,0,i.RGBA,i.UNSIGNED_BYTE,G):i.texImage2D(D+J,0,
i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,G);return te}let K={};function ce(S){o[S]!==!0&&(i.enable(S),o[S]=!0)}function oe(S){o[S]!==!1&&(i.disable(S),o[S]=
!1)}K[i.TEXTURE_2D]=H(i.TEXTURE_2D,i.TEXTURE_2D,1),K[i.TEXTURE_CUBE_MAP]=H(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[i.TEXTURE_2D_ARRAY]=H(
i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),K[i.TEXTURE_3D]=H(i.TEXTURE_3D,i.TEXTURE_3D,1,1),t.setClear(0,0,0,1),n.setClear(1),r.setClear(0),ce(i.DEPTH_TEST),
n.setFunc(3),I(!1),P(1),ce(i.CULL_FACE),E(0);let w={[Ni]:i.FUNC_ADD,[tp]:i.FUNC_SUBTRACT,[np]:i.FUNC_REVERSE_SUBTRACT};w[103]=i.MIN,w[104]=i.MAX;let T={
[ip]:i.ZERO,[rp]:i.ONE,[sp]:i.SRC_COLOR,[il]:i.SRC_ALPHA,[up]:i.SRC_ALPHA_SATURATE,[cp]:i.DST_COLOR,[op]:i.DST_ALPHA,[ap]:i.ONE_MINUS_SRC_COLOR,[rl]:i.
ONE_MINUS_SRC_ALPHA,[hp]:i.ONE_MINUS_DST_COLOR,[lp]:i.ONE_MINUS_DST_ALPHA,[dp]:i.CONSTANT_COLOR,[pp]:i.ONE_MINUS_CONSTANT_COLOR,[fp]:i.CONSTANT_ALPHA,
[mp]:i.ONE_MINUS_CONSTANT_ALPHA};function E(S,D,F,ne,G,te,J,se,_e,ae){if(S!==0){if(u===!1&&(ce(i.BLEND),u=!0),S===5)G=G||D,te=te||F,J=J||ne,D===m&&G===
g||(i.blendEquationSeparate(w[D],w[G]),m=D,g=G),F===v&&ne===f&&te===_&&J===x||(i.blendFuncSeparate(T[F],T[ne],T[te],T[J]),v=F,f=ne,_=te,x=J),se.equals(
y)!==!1&&_e===b||(i.blendColor(se.r,se.g,se.b,_e),y.copy(se),b=_e),d=S,M=!1;else if(S!==d||ae!==M){if(m===Ni&&g===Ni||(i.blendEquation(i.FUNC_ADD),m=Ni,
g=Ni),ae)switch(S){case 1:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case 2:i.blendFunc(i.ONE,i.ONE);break;case 3:
i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case 4:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.
error("THREE.WebGLState: Invalid blending: ",S)}else switch(S){case 1:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);
break;case 2:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case 3:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case 4:i.blendFunc(i.ZERO,
i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",S)}v=null,f=null,_=null,x=null,y.set(0,0,0),b=0,d=S,M=ae}}else u===!0&&
(oe(i.BLEND),u=!1)}function I(S){A!==S&&(S?i.frontFace(i.CW):i.frontFace(i.CCW),A=S)}function P(S){S!==0?(ce(i.CULL_FACE),S!==L&&(S===1?i.cullFace(i.BACK):
S===2?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):oe(i.CULL_FACE),L=S}function U(S,D,F){S?(ce(i.POLYGON_OFFSET_FILL),B===D&&z===F||(i.polygonOffset(
D,F),B=D,z=F)):oe(i.POLYGON_OFFSET_FILL)}return{buffers:{color:t,depth:n,stencil:r},enable:ce,disable:oe,bindFramebuffer:function(S,D){return c[S]!==D&&
(i.bindFramebuffer(S,D),c[S]=D,S===i.DRAW_FRAMEBUFFER&&(c[i.FRAMEBUFFER]=D),S===i.FRAMEBUFFER&&(c[i.DRAW_FRAMEBUFFER]=D),!0)},drawBuffers:function(S,D){
let F=h,ne=!1;if(S){F=l.get(D),F===void 0&&(F=[],l.set(D,F));let G=S.textures;if(F.length!==G.length||F[0]!==i.COLOR_ATTACHMENT0){for(let te=0,J=G.length;te<
J;te++)F[te]=i.COLOR_ATTACHMENT0+te;F.length=G.length,ne=!0}}else F[0]!==i.BACK&&(F[0]=i.BACK,ne=!0);ne&&i.drawBuffers(F)},useProgram:function(S){return p!==
S&&(i.useProgram(S),p=S,!0)},setBlending:E,setMaterial:function(S,D){S.side===2?oe(i.CULL_FACE):ce(i.CULL_FACE);let F=S.side===1;D&&(F=!F),I(F),S.blending===
1&&S.transparent===!1?E(0):E(S.blending,S.blendEquation,S.blendSrc,S.blendDst,S.blendEquationAlpha,S.blendSrcAlpha,S.blendDstAlpha,S.blendColor,S.blendAlpha,
S.premultipliedAlpha),n.setFunc(S.depthFunc),n.setTest(S.depthTest),n.setMask(S.depthWrite),t.setMask(S.colorWrite);let ne=S.stencilWrite;r.setTest(ne),
ne&&(r.setMask(S.stencilWriteMask),r.setFunc(S.stencilFunc,S.stencilRef,S.stencilFuncMask),r.setOp(S.stencilFail,S.stencilZFail,S.stencilZPass)),U(S.polygonOffset,
S.polygonOffsetFactor,S.polygonOffsetUnits),S.alphaToCoverage===!0?ce(i.SAMPLE_ALPHA_TO_COVERAGE):oe(i.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:I,setCullFace:P,
setLineWidth:function(S){S!==N&&(k&&i.lineWidth(S),N=S)},setPolygonOffset:U,setScissorTest:function(S){S?ce(i.SCISSOR_TEST):oe(i.SCISSOR_TEST)},activeTexture:function(S){
S===void 0&&(S=i.TEXTURE0+O-1),j!==S&&(i.activeTexture(S),j=S)},bindTexture:function(S,D,F){F===void 0&&(F=j===null?i.TEXTURE0+O-1:j);let ne=Q[F];ne===
void 0&&(ne={type:void 0,texture:void 0},Q[F]=ne),ne.type===S&&ne.texture===D||(j!==F&&(i.activeTexture(F),j=F),i.bindTexture(S,D||K[S]),ne.type=S,ne.
texture=D)},unbindTexture:function(){let S=Q[j];S!==void 0&&S.type!==void 0&&(i.bindTexture(S.type,null),S.type=void 0,S.texture=void 0)},compressedTexImage2D:function(){
try{i.compressedTexImage2D.apply(i,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},compressedTexImage3D:function(){try{i.compressedTexImage3D.
apply(i,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texImage2D:function(){try{i.texImage2D.apply(i,arguments)}catch(S){console.error("T\
HREE.WebGLState:",S)}},texImage3D:function(){try{i.texImage3D.apply(i,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},updateUBOMapping:function(S,D){
let F=a.get(D);F===void 0&&(F=new WeakMap,a.set(D,F));let ne=F.get(S);ne===void 0&&(ne=i.getUniformBlockIndex(D,S.name),F.set(S,ne))},uniformBlockBinding:function(S,D){
let F=a.get(D).get(S);s.get(D)!==F&&(i.uniformBlockBinding(D,F,S.__bindingPointIndex),s.set(D,F))},texStorage2D:function(){try{i.texStorage2D.apply(i,
arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texStorage3D:function(){try{i.texStorage3D.apply(i,arguments)}catch(S){console.error("THREE\
.WebGLState:",S)}},texSubImage2D:function(){try{i.texSubImage2D.apply(i,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texSubImage3D:function(){
try{i.texSubImage3D.apply(i,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},compressedTexSubImage2D:function(){try{i.compressedTexSubImage2D.
apply(i,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},compressedTexSubImage3D:function(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(S){
console.error("THREE.WebGLState:",S)}},scissor:function(S){ve.equals(S)===!1&&(i.scissor(S.x,S.y,S.z,S.w),ve.copy(S))},viewport:function(S){ee.equals(
S)===!1&&(i.viewport(S.x,S.y,S.z,S.w),ee.copy(S))},reset:function(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),
i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(
i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),n.setReversed(!1),
i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),
i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.
bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,
i.canvas.height),o={},j=null,Q={},c={},l=new WeakMap,h=[],p=null,u=!1,d=null,m=null,v=null,f=null,g=null,_=null,x=null,y=new xe(0,0,0),b=0,M=!1,A=null,
L=null,N=null,B=null,z=null,ve.set(0,0,i.canvas.width,i.canvas.height),ee.set(0,0,i.canvas.width,i.canvas.height),t.reset(),n.reset(),r.reset()}}}function Mu(i,e,t,n){
let r=(function(s){switch(s){case On:case zu:return{byteLength:1,components:1};case us:case Ou:case _i:return{byteLength:2,components:1};case Pc:case Ic:
return{byteLength:2,components:4};case Bi:case Rc:case Dn:return{byteLength:4,components:1};case Bu:return{byteLength:4,components:3}}throw new Error(
`Unknown texture type ${s}.`)})(n);switch(t){case Fu:case Vu:return i*e;case Gu:return i*e*2;case Lc:case Uc:return i*e/r.components*r.byteLength;case Hu:case Dc:
return i*e*2/r.components*r.byteLength;case ku:return i*e*3/r.components*r.byteLength;case Nn:case Nc:return i*e*4/r.components*r.byteLength;case ua:case da:
return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case pa:case fa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case cl:case ul:return Math.max(i,16)*
Math.max(e,8)/4;case ll:case hl:return Math.max(i,8)*Math.max(e,8)/2;case dl:case pl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case fl:case ml:
return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case gl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case vl:return Math.floor((i+4)/5)*Math.floor(
(e+4)/5)*16;case _l:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case xl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case yl:return Math.floor(
(i+7)/8)*Math.floor((e+4)/5)*16;case Ml:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case bl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Sl:
return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Tl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case wl:return Math.floor((i+9)/10)*Math.
floor((e+7)/8)*16;case El:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Al:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Cl:return Math.
floor((i+11)/12)*Math.floor((e+11)/12)*16;case ma:case Rl:case Pl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Wu:case Il:return Math.ceil(i/4)*Math.ceil(
e/4)*8;case Ll:case Ul:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ym(i,e,t,n,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator<"\
u"&&/OculusBrowser/g.test(navigator.userAgent),l=new re,h=new WeakMap,p,u=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).
getContext("2d")!==null}catch{}function m(w,T){return d?new OffscreenCanvas(w,T):xa("canvas")}function v(w,T,E){let I=1,P=oe(w);if((P.width>E||P.height>
E)&&(I=E/Math.max(P.width,P.height)),I<1){if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||
typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let U=Math.floor(I*P.width),S=Math.floor(I*P.height);
p===void 0&&(p=m(U,S));let D=T?m(U,S):p;return D.width=U,D.height=S,D.getContext("2d").drawImage(w,0,0,U,S),console.warn("THREE.WebGLRenderer: Texture\
 has been resized from ("+P.width+"x"+P.height+") to ("+U+"x"+S+")."),D}return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is t\
oo big ("+P.width+"x"+P.height+")."),w}return w}function f(w){return w.generateMipmaps}function g(w){i.generateMipmap(w)}function _(w){return w.isWebGLCubeRenderTarget?
i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(w,T,E,I,P=!1){
if(w!==null){if(i[w]!==void 0)return i[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let U=T;if(T===
i.RED&&(E===i.FLOAT&&(U=i.R32F),E===i.HALF_FLOAT&&(U=i.R16F),E===i.UNSIGNED_BYTE&&(U=i.R8)),T===i.RED_INTEGER&&(E===i.UNSIGNED_BYTE&&(U=i.R8UI),E===i.
UNSIGNED_SHORT&&(U=i.R16UI),E===i.UNSIGNED_INT&&(U=i.R32UI),E===i.BYTE&&(U=i.R8I),E===i.SHORT&&(U=i.R16I),E===i.INT&&(U=i.R32I)),T===i.RG&&(E===i.FLOAT&&
(U=i.RG32F),E===i.HALF_FLOAT&&(U=i.RG16F),E===i.UNSIGNED_BYTE&&(U=i.RG8)),T===i.RG_INTEGER&&(E===i.UNSIGNED_BYTE&&(U=i.RG8UI),E===i.UNSIGNED_SHORT&&(U=
i.RG16UI),E===i.UNSIGNED_INT&&(U=i.RG32UI),E===i.BYTE&&(U=i.RG8I),E===i.SHORT&&(U=i.RG16I),E===i.INT&&(U=i.RG32I)),T===i.RGB_INTEGER&&(E===i.UNSIGNED_BYTE&&
(U=i.RGB8UI),E===i.UNSIGNED_SHORT&&(U=i.RGB16UI),E===i.UNSIGNED_INT&&(U=i.RGB32UI),E===i.BYTE&&(U=i.RGB8I),E===i.SHORT&&(U=i.RGB16I),E===i.INT&&(U=i.RGB32I)),
T===i.RGBA_INTEGER&&(E===i.UNSIGNED_BYTE&&(U=i.RGBA8UI),E===i.UNSIGNED_SHORT&&(U=i.RGBA16UI),E===i.UNSIGNED_INT&&(U=i.RGBA32UI),E===i.BYTE&&(U=i.RGBA8I),
E===i.SHORT&&(U=i.RGBA16I),E===i.INT&&(U=i.RGBA32I)),T===i.RGB&&E===i.UNSIGNED_INT_5_9_9_9_REV&&(U=i.RGB9_E5),T===i.RGBA){let S=P?Wa:Je.getTransfer(I);
E===i.FLOAT&&(U=i.RGBA32F),E===i.HALF_FLOAT&&(U=i.RGBA16F),E===i.UNSIGNED_BYTE&&(U=S===tt?i.SRGB8_ALPHA8:i.RGBA8),E===i.UNSIGNED_SHORT_4_4_4_4&&(U=i.RGBA4),
E===i.UNSIGNED_SHORT_5_5_5_1&&(U=i.RGB5_A1)}return U!==i.R16F&&U!==i.R32F&&U!==i.RG16F&&U!==i.RG32F&&U!==i.RGBA16F&&U!==i.RGBA32F||e.get("EXT_color_bu\
ffer_float"),U}function y(w,T){let E;return w?T===null||T===Bi||T===Tr?E=i.DEPTH24_STENCIL8:T===Dn?E=i.DEPTH32F_STENCIL8:T===us&&(E=i.DEPTH24_STENCIL8,
console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Bi||T===Tr?E=i.DEPTH_COMPONENT24:
T===Dn?E=i.DEPTH_COMPONENT32F:T===us&&(E=i.DEPTH_COMPONENT16),E}function b(w,T){return f(w)===!0||w.isFramebufferTexture&&w.minFilter!==en&&w.minFilter!==
vn?Math.log2(Math.max(T.width,T.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?T.mipmaps.
length:1}function M(w){let T=w.target;T.removeEventListener("dispose",M),(function(E){let I=n.get(E);if(I.__webglInit===void 0)return;let P=E.source,U=u.
get(P);if(U){let S=U[I.__cacheKey];S.usedTimes--,S.usedTimes===0&&L(E),Object.keys(U).length===0&&u.delete(P)}n.remove(E)})(T),T.isVideoTexture&&h.delete(
T)}function A(w){let T=w.target;T.removeEventListener("dispose",A),(function(E){let I=n.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),n.remove(E.
depthTexture)),E.isWebGLCubeRenderTarget)for(let U=0;U<6;U++){if(Array.isArray(I.__webglFramebuffer[U]))for(let S=0;S<I.__webglFramebuffer[U].length;S++)
i.deleteFramebuffer(I.__webglFramebuffer[U][S]);else i.deleteFramebuffer(I.__webglFramebuffer[U]);I.__webglDepthbuffer&&i.deleteRenderbuffer(I.__webglDepthbuffer[U])}else{
if(Array.isArray(I.__webglFramebuffer))for(let U=0;U<I.__webglFramebuffer.length;U++)i.deleteFramebuffer(I.__webglFramebuffer[U]);else i.deleteFramebuffer(
I.__webglFramebuffer);if(I.__webglDepthbuffer&&i.deleteRenderbuffer(I.__webglDepthbuffer),I.__webglMultisampledFramebuffer&&i.deleteFramebuffer(I.__webglMultisampledFramebuffer),
I.__webglColorRenderbuffer)for(let U=0;U<I.__webglColorRenderbuffer.length;U++)I.__webglColorRenderbuffer[U]&&i.deleteRenderbuffer(I.__webglColorRenderbuffer[U]);
I.__webglDepthRenderbuffer&&i.deleteRenderbuffer(I.__webglDepthRenderbuffer)}let P=E.textures;for(let U=0,S=P.length;U<S;U++){let D=n.get(P[U]);D.__webglTexture&&
(i.deleteTexture(D.__webglTexture),a.memory.textures--),n.remove(P[U])}n.remove(E)})(T)}function L(w){let T=n.get(w);i.deleteTexture(T.__webglTexture);
let E=w.source;delete u.get(E)[T.__cacheKey],a.memory.textures--}let N=0;function B(w,T){let E=n.get(w);if(w.isVideoTexture&&(function(I){let P=a.render.
frame;h.get(I)!==P&&(h.set(I,P),I.update())})(w),w.isRenderTargetTexture===!1&&w.version>0&&E.__version!==w.version){let I=w.image;if(I===null)console.
warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(I.complete!==!1)return void j(E,w,T);console.warn("THREE.WebGL\
Renderer: Texture marked for update but image is incomplete")}}t.bindTexture(i.TEXTURE_2D,E.__webglTexture,i.TEXTURE0+T)}let z={[mi]:i.REPEAT,[hs]:i.CLAMP_TO_EDGE,
[ol]:i.MIRRORED_REPEAT},O={[en]:i.NEAREST,[Tp]:i.NEAREST_MIPMAP_NEAREST,[Us]:i.NEAREST_MIPMAP_LINEAR,[vn]:i.LINEAR,[Mo]:i.LINEAR_MIPMAP_NEAREST,[_r]:i.
LINEAR_MIPMAP_LINEAR},k={[wp]:i.NEVER,[Lp]:i.ALWAYS,[Ep]:i.LESS,[Cp]:i.LEQUAL,[Ap]:i.EQUAL,[Ip]:i.GEQUAL,[Rp]:i.GREATER,[Pp]:i.NOTEQUAL};function V(w,T){
if(T.type!==Dn||e.has("OES_texture_float_linear")!==!1||T.magFilter!==vn&&T.magFilter!==Mo&&T.magFilter!==Us&&T.magFilter!==_r&&T.minFilter!==vn&&T.minFilter!==
Mo&&T.minFilter!==Us&&T.minFilter!==_r||console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_fl\
oat_linear not supported on this device."),i.texParameteri(w,i.TEXTURE_WRAP_S,z[T.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,z[T.wrapT]),w!==i.TEXTURE_3D&&
w!==i.TEXTURE_2D_ARRAY||i.texParameteri(w,i.TEXTURE_WRAP_R,z[T.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,O[T.magFilter]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,
O[T.minFilter]),T.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,k[T.compareFunction])),
e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===en||T.minFilter!==Us&&T.minFilter!==_r||T.type===Dn&&e.has("OES_texture_float_linear")===
!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let E=e.get("EXT_texture_filter_anisotropic");i.texParameterf(w,E.TEXTURE_MAX_ANISOTROPY_EXT,
Math.min(T.anisotropy,r.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function Y(w,T){let E=!1;w.__webglInit===void 0&&(w.__webglInit=
!0,T.addEventListener("dispose",M));let I=T.source,P=u.get(I);P===void 0&&(P={},u.set(I,P));let U=(function(S){let D=[];return D.push(S.wrapS),D.push(
S.wrapT),D.push(S.wrapR||0),D.push(S.magFilter),D.push(S.minFilter),D.push(S.anisotropy),D.push(S.internalFormat),D.push(S.format),D.push(S.type),D.push(
S.generateMipmaps),D.push(S.premultiplyAlpha),D.push(S.flipY),D.push(S.unpackAlignment),D.push(S.colorSpace),D.join()})(T);if(U!==w.__cacheKey){P[U]===
void 0&&(P[U]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,E=!0),P[U].usedTimes++;let S=P[w.__cacheKey];S!==void 0&&(P[w.__cacheKey].usedTimes--,
S.usedTimes===0&&L(T)),w.__cacheKey=U,w.__webglTexture=P[U].texture}return E}function j(w,T,E){let I=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&
(I=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(I=i.TEXTURE_3D);let P=Y(w,T),U=T.source;t.bindTexture(I,w.__webglTexture,i.TEXTURE0+E);let S=n.get(U);if(U.
version!==S.__version||P===!0){t.activeTexture(i.TEXTURE0+E);let D=Je.getPrimaries(Je.workingColorSpace),F=T.colorSpace===vr?null:Je.getPrimaries(T.colorSpace),
ne=T.colorSpace===vr||D===F?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,
T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne);let G=v(T.image,!1,r.maxTextureSize);
G=ce(T,G);let te=s.convert(T.format,T.colorSpace),J=s.convert(T.type),se,_e=x(T.internalFormat,te,J,T.colorSpace,T.isVideoTexture);V(I,T);let ae=T.mipmaps,
de=T.isVideoTexture!==!0,Me=S.__version===void 0||P===!0,Ce=U.dataReady,Ae=b(T,G);if(T.isDepthTexture)_e=y(T.format===wr,T.type),Me&&(de?t.texStorage2D(
i.TEXTURE_2D,1,_e,G.width,G.height):t.texImage2D(i.TEXTURE_2D,0,_e,G.width,G.height,0,te,J,null));else if(T.isDataTexture)if(ae.length>0){de&&Me&&t.texStorage2D(
i.TEXTURE_2D,Ae,_e,ae[0].width,ae[0].height);for(let ge=0,pe=ae.length;ge<pe;ge++)se=ae[ge],de?Ce&&t.texSubImage2D(i.TEXTURE_2D,ge,0,0,se.width,se.height,
te,J,se.data):t.texImage2D(i.TEXTURE_2D,ge,_e,se.width,se.height,0,te,J,se.data);T.generateMipmaps=!1}else de?(Me&&t.texStorage2D(i.TEXTURE_2D,Ae,_e,G.
width,G.height),Ce&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,G.width,G.height,te,J,G.data)):t.texImage2D(i.TEXTURE_2D,0,_e,G.width,G.height,0,te,J,G.data);else if(T.
isCompressedTexture)if(T.isCompressedArrayTexture){de&&Me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ae,_e,ae[0].width,ae[0].height,G.depth);for(let ge=0,pe=ae.
length;ge<pe;ge++)if(se=ae[ge],T.format!==Nn)if(te!==null)if(de){if(Ce)if(T.layerUpdates.size>0){let ke=Mu(se.width,se.height,T.format,T.type);for(let Le of T.
layerUpdates){let le=se.data.subarray(Le*ke/se.data.BYTES_PER_ELEMENT,(Le+1)*ke/se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,
ge,0,0,Le,se.width,se.height,1,te,le)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ge,0,0,0,se.width,se.height,G.depth,te,se.
data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ge,_e,se.width,se.height,G.depth,0,se.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt t\
o load unsupported compressed texture format in .uploadTexture()");else de?Ce&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ge,0,0,0,se.width,se.height,G.depth,
te,J,se.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ge,_e,se.width,se.height,G.depth,0,te,J,se.data)}else{de&&Me&&t.texStorage2D(i.TEXTURE_2D,Ae,_e,ae[0].width,
ae[0].height);for(let ge=0,pe=ae.length;ge<pe;ge++)se=ae[ge],T.format!==Nn?te!==null?de?Ce&&t.compressedTexSubImage2D(i.TEXTURE_2D,ge,0,0,se.width,se.
height,te,se.data):t.compressedTexImage2D(i.TEXTURE_2D,ge,_e,se.width,se.height,0,se.data):console.warn("THREE.WebGLRenderer: Attempt to load unsuppor\
ted compressed texture format in .uploadTexture()"):de?Ce&&t.texSubImage2D(i.TEXTURE_2D,ge,0,0,se.width,se.height,te,J,se.data):t.texImage2D(i.TEXTURE_2D,
ge,_e,se.width,se.height,0,te,J,se.data)}else if(T.isDataArrayTexture)if(de){if(Me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ae,_e,G.width,G.height,G.depth),
Ce)if(T.layerUpdates.size>0){let ge=Mu(G.width,G.height,T.format,T.type);for(let pe of T.layerUpdates){let ke=G.data.subarray(pe*ge/G.data.BYTES_PER_ELEMENT,
(pe+1)*ge/G.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,pe,G.width,G.height,1,te,J,ke)}T.clearLayerUpdates()}else t.texSubImage3D(
i.TEXTURE_2D_ARRAY,0,0,0,0,G.width,G.height,G.depth,te,J,G.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,_e,G.width,G.height,G.depth,0,te,J,G.data);else if(T.
isData3DTexture)de?(Me&&t.texStorage3D(i.TEXTURE_3D,Ae,_e,G.width,G.height,G.depth),Ce&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,G.width,G.height,G.depth,
te,J,G.data)):t.texImage3D(i.TEXTURE_3D,0,_e,G.width,G.height,G.depth,0,te,J,G.data);else if(T.isFramebufferTexture){if(Me)if(de)t.texStorage2D(i.TEXTURE_2D,
Ae,_e,G.width,G.height);else{let ge=G.width,pe=G.height;for(let ke=0;ke<Ae;ke++)t.texImage2D(i.TEXTURE_2D,ke,_e,ge,pe,0,te,J,null),ge>>=1,pe>>=1}}else if(ae.
length>0){if(de&&Me){let ge=oe(ae[0]);t.texStorage2D(i.TEXTURE_2D,Ae,_e,ge.width,ge.height)}for(let ge=0,pe=ae.length;ge<pe;ge++)se=ae[ge],de?Ce&&t.texSubImage2D(
i.TEXTURE_2D,ge,0,0,te,J,se):t.texImage2D(i.TEXTURE_2D,ge,_e,te,J,se);T.generateMipmaps=!1}else if(de){if(Me){let ge=oe(G);t.texStorage2D(i.TEXTURE_2D,
Ae,_e,ge.width,ge.height)}Ce&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,te,J,G)}else t.texImage2D(i.TEXTURE_2D,0,_e,te,J,G);f(T)&&g(I),S.__version=U.version,
T.onUpdate&&T.onUpdate(T)}w.__version=T.version}function Q(w,T,E,I,P,U){let S=s.convert(E.format,E.colorSpace),D=s.convert(E.type),F=x(E.internalFormat,
S,D,E.colorSpace),ne=n.get(T),G=n.get(E);if(G.__renderTarget=T,!ne.__hasExternalTextures){let te=Math.max(1,T.width>>U),J=Math.max(1,T.height>>U);P===
i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?t.texImage3D(P,U,F,te,J,T.depth,0,S,D,null):t.texImage2D(P,U,F,te,J,0,S,D,null)}t.bindFramebuffer(i.FRAMEBUFFER,w),
K(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,I,P,G.__webglTexture,0,H(T)):(P===i.TEXTURE_2D||P>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&P<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&
i.framebufferTexture2D(i.FRAMEBUFFER,I,P,G.__webglTexture,U),t.bindFramebuffer(i.FRAMEBUFFER,null)}function $(w,T,E){if(i.bindRenderbuffer(i.RENDERBUFFER,
w),T.depthBuffer){let I=T.depthTexture,P=I&&I.isDepthTexture?I.type:null,U=y(T.stencilBuffer,P),S=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,
D=H(T);K(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,D,U,T.width,T.height):E?i.renderbufferStorageMultisample(i.RENDERBUFFER,D,U,T.width,T.height):
i.renderbufferStorage(i.RENDERBUFFER,U,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,S,i.RENDERBUFFER,w)}else{let I=T.textures;for(let P=0;P<
I.length;P++){let U=I[P],S=s.convert(U.format,U.colorSpace),D=s.convert(U.type),F=x(U.internalFormat,S,D,U.colorSpace),ne=H(T);E&&K(T)===!1?i.renderbufferStorageMultisample(
i.RENDERBUFFER,ne,F,T.width,T.height):K(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ne,F,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,
F,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function fe(w){let T=n.get(w),E=w.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==
w.depthTexture){let I=w.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),I){let P=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,
I.removeEventListener("dispose",P)};I.addEventListener("dispose",P),T.__depthDisposeCallback=P}T.__boundDepthTexture=I}if(w.depthTexture&&!T.__autoAllocateDepthBuffer){
if(E)throw new Error("target.depthTexture not supported in Cube render targets");(function(I,P){if(P&&P.isWebGLCubeRenderTarget)throw new Error("Depth\
 Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,I),!P.depthTexture||!P.depthTexture.isDepthTexture)throw new Error(
"renderTarget.depthTexture must be an instance of THREE.DepthTexture");let U=n.get(P.depthTexture);U.__renderTarget=P,U.__webglTexture&&P.depthTexture.
image.width===P.width&&P.depthTexture.image.height===P.height||(P.depthTexture.image.width=P.width,P.depthTexture.image.height=P.height,P.depthTexture.
needsUpdate=!0),B(P.depthTexture,0);let S=U.__webglTexture,D=H(P);if(P.depthTexture.format===ds)K(P)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,
i.DEPTH_ATTACHMENT,i.TEXTURE_2D,S,0,D):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,S,0);else{if(P.depthTexture.format!==wr)throw new Error(
"Unknown depthTexture format");K(P)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,S,0,D):i.framebufferTexture2D(
i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,S,0)}})(T.__webglFramebuffer,w)}else if(E){T.__webglDepthbuffer=[];for(let I=0;I<6;I++)if(t.bindFramebuffer(
i.FRAMEBUFFER,T.__webglFramebuffer[I]),T.__webglDepthbuffer[I]===void 0)T.__webglDepthbuffer[I]=i.createRenderbuffer(),$(T.__webglDepthbuffer[I],w,!1);else{
let P=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,U=T.__webglDepthbuffer[I];i.bindRenderbuffer(i.RENDERBUFFER,U),i.framebufferRenderbuffer(
i.FRAMEBUFFER,P,i.RENDERBUFFER,U)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.
createRenderbuffer(),$(T.__webglDepthbuffer,w,!1);else{let I=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,P=T.__webglDepthbuffer;i.bindRenderbuffer(
i.RENDERBUFFER,P),i.framebufferRenderbuffer(i.FRAMEBUFFER,I,i.RENDERBUFFER,P)}t.bindFramebuffer(i.FRAMEBUFFER,null)}let ve=[],ee=[];function H(w){return Math.
min(r.maxSamples,w.samples)}function K(w){let T=n.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==
!1}function ce(w,T){let E=w.colorSpace,I=w.format,P=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||E!==xi&&E!==vr&&(Je.getTransfer(E)===
tt?I===Nn&&P===On||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLT\
extures: Unsupported texture color space:",E)),T}function oe(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(l.width=w.naturalWidth||
w.width,l.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(l.width=w.displayWidth,l.height=w.displayHeight):(l.width=
w.width,l.height=w.height),l}this.allocateTextureUnit=function(){let w=N;return w>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+
" texture units while this GPU supports only "+r.maxTextures),N+=1,w},this.resetTextureUnits=function(){N=0},this.setTexture2D=B,this.setTexture2DArray=
function(w,T){let E=n.get(w);w.version>0&&E.__version!==w.version?j(E,w,T):t.bindTexture(i.TEXTURE_2D_ARRAY,E.__webglTexture,i.TEXTURE0+T)},this.setTexture3D=
function(w,T){let E=n.get(w);w.version>0&&E.__version!==w.version?j(E,w,T):t.bindTexture(i.TEXTURE_3D,E.__webglTexture,i.TEXTURE0+T)},this.setTextureCube=
function(w,T){let E=n.get(w);w.version>0&&E.__version!==w.version?(function(I,P,U){if(P.image.length!==6)return;let S=Y(I,P),D=P.source;t.bindTexture(
i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+U);let F=n.get(D);if(D.version!==F.__version||S===!0){t.activeTexture(i.TEXTURE0+U);let ne=Je.getPrimaries(
Je.workingColorSpace),G=P.colorSpace===vr?null:Je.getPrimaries(P.colorSpace),te=P.colorSpace===vr||ne===G?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(
i.UNPACK_FLIP_Y_WEBGL,P.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,P.unpackAlignment),
i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let J=P.isCompressedTexture||P.image[0].isCompressedTexture,se=P.image[0]&&P.image[0].isDataTexture,
_e=[];for(let le=0;le<6;le++)_e[le]=J||se?se?P.image[le].image:P.image[le]:v(P.image[le],!0,r.maxCubemapSize),_e[le]=ce(P,_e[le]);let ae=_e[0],de=s.convert(
P.format,P.colorSpace),Me=s.convert(P.type),Ce=x(P.internalFormat,de,Me,P.colorSpace),Ae=P.isVideoTexture!==!0,ge=F.__version===void 0||S===!0,pe=D.dataReady,
ke,Le=b(P,ae);if(V(i.TEXTURE_CUBE_MAP,P),J){Ae&&ge&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Le,Ce,ae.width,ae.height);for(let le=0;le<6;le++){ke=_e[le].mipmaps;
for(let Ue=0;Ue<ke.length;Ue++){let We=ke[Ue];P.format!==Nn?de!==null?Ae?pe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Ue,0,0,We.width,
We.height,de,We.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Ue,Ce,We.width,We.height,0,We.data):console.warn("THREE.WebGLRenderer: A\
ttempt to load unsupported compressed texture format in .setTextureCube()"):Ae?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Ue,0,0,We.width,We.
height,de,Me,We.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Ue,Ce,We.width,We.height,0,de,Me,We.data)}}}else{if(ke=P.mipmaps,Ae&&ge){ke.length>
0&&Le++;let le=oe(_e[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Le,Ce,le.width,le.height)}for(let le=0;le<6;le++)if(se){Ae?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+
le,0,0,0,_e[le].width,_e[le].height,de,Me,_e[le].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,Ce,_e[le].width,_e[le].height,0,de,Me,_e[le].data);
for(let Ue=0;Ue<ke.length;Ue++){let We=ke[Ue].image[le].image;Ae?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Ue+1,0,0,We.width,We.height,de,Me,
We.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Ue+1,Ce,We.width,We.height,0,de,Me,We.data)}}else{Ae?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+
le,0,0,0,de,Me,_e[le]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,Ce,de,Me,_e[le]);for(let Ue=0;Ue<ke.length;Ue++){let We=ke[Ue];Ae?pe&&t.texSubImage2D(
i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Ue+1,0,0,de,Me,We.image[le]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Ue+1,Ce,de,Me,We.image[le])}}}f(P)&&g(i.TEXTURE_CUBE_MAP),
F.__version=D.version,P.onUpdate&&P.onUpdate(P)}I.__version=P.version})(E,w,T):t.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+T)},this.rebindTextures=
function(w,T,E){let I=n.get(w);T!==void 0&&Q(I.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),E!==void 0&&fe(w)},this.setupRenderTarget=
function(w){let T=w.texture,E=n.get(w),I=n.get(T);w.addEventListener("dispose",A);let P=w.textures,U=w.isWebGLCubeRenderTarget===!0,S=P.length>1;if(S||
(I.__webglTexture===void 0&&(I.__webglTexture=i.createTexture()),I.__version=T.version,a.memory.textures++),U){E.__webglFramebuffer=[];for(let D=0;D<6;D++)
if(T.mipmaps&&T.mipmaps.length>0){E.__webglFramebuffer[D]=[];for(let F=0;F<T.mipmaps.length;F++)E.__webglFramebuffer[D][F]=i.createFramebuffer()}else E.
__webglFramebuffer[D]=i.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){E.__webglFramebuffer=[];for(let D=0;D<T.mipmaps.length;D++)E.__webglFramebuffer[D]=
i.createFramebuffer()}else E.__webglFramebuffer=i.createFramebuffer();if(S)for(let D=0,F=P.length;D<F;D++){let ne=n.get(P[D]);ne.__webglTexture===void 0&&
(ne.__webglTexture=i.createTexture(),a.memory.textures++)}if(w.samples>0&&K(w)===!1){E.__webglMultisampledFramebuffer=i.createFramebuffer(),E.__webglColorRenderbuffer=
[],t.bindFramebuffer(i.FRAMEBUFFER,E.__webglMultisampledFramebuffer);for(let D=0;D<P.length;D++){let F=P[D];E.__webglColorRenderbuffer[D]=i.createRenderbuffer(),
i.bindRenderbuffer(i.RENDERBUFFER,E.__webglColorRenderbuffer[D]);let ne=s.convert(F.format,F.colorSpace),G=s.convert(F.type),te=x(F.internalFormat,ne,
G,F.colorSpace,w.isXRRenderTarget===!0),J=H(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,J,te,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,
i.COLOR_ATTACHMENT0+D,i.RENDERBUFFER,E.__webglColorRenderbuffer[D])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(E.__webglDepthRenderbuffer=
i.createRenderbuffer(),$(E.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(U){t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture),
V(i.TEXTURE_CUBE_MAP,T);for(let D=0;D<6;D++)if(T.mipmaps&&T.mipmaps.length>0)for(let F=0;F<T.mipmaps.length;F++)Q(E.__webglFramebuffer[D][F],w,T,i.COLOR_ATTACHMENT0,
i.TEXTURE_CUBE_MAP_POSITIVE_X+D,F);else Q(E.__webglFramebuffer[D],w,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+D,0);f(T)&&g(i.TEXTURE_CUBE_MAP),
t.unbindTexture()}else if(S){for(let D=0,F=P.length;D<F;D++){let ne=P[D],G=n.get(ne);t.bindTexture(i.TEXTURE_2D,G.__webglTexture),V(i.TEXTURE_2D,ne),Q(
E.__webglFramebuffer,w,ne,i.COLOR_ATTACHMENT0+D,i.TEXTURE_2D,0),f(ne)&&g(i.TEXTURE_2D)}t.unbindTexture()}else{let D=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||
w.isWebGLArrayRenderTarget)&&(D=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(D,I.__webglTexture),V(D,T),T.mipmaps&&T.mipmaps.
length>0)for(let F=0;F<T.mipmaps.length;F++)Q(E.__webglFramebuffer[F],w,T,i.COLOR_ATTACHMENT0,D,F);else Q(E.__webglFramebuffer,w,T,i.COLOR_ATTACHMENT0,
D,0);f(T)&&g(D),t.unbindTexture()}w.depthBuffer&&fe(w)},this.updateRenderTargetMipmap=function(w){let T=w.textures;for(let E=0,I=T.length;E<I;E++){let P=T[E];
if(f(P)){let U=_(w),S=n.get(P).__webglTexture;t.bindTexture(U,S),g(U),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(w){if(w.samples>
0){if(K(w)===!1){let T=w.textures,E=w.width,I=w.height,P=i.COLOR_BUFFER_BIT,U=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,S=n.get(w),
D=T.length>1;if(D)for(let F=0;F<T.length;F++)t.bindFramebuffer(i.FRAMEBUFFER,S.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,
i.COLOR_ATTACHMENT0+F,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+
F,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,S.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,S.__webglFramebuffer);
for(let F=0;F<T.length;F++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(P|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(P|=i.STENCIL_BUFFER_BIT)),
D){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,S.__webglColorRenderbuffer[F]);let ne=n.get(T[F]).__webglTexture;i.
framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ne,0)}i.blitFramebuffer(0,0,E,I,0,0,E,I,P,i.NEAREST),c===!0&&(ve.length=0,ee.
length=0,ve.push(i.COLOR_ATTACHMENT0+F),w.depthBuffer&&w.resolveDepthBuffer===!1&&(ve.push(U),ee.push(U),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ee)),
i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ve))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),D)for(let F=0;F<
T.length;F++){t.bindFramebuffer(i.FRAMEBUFFER,S.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+F,i.RENDERBUFFER,
S.__webglColorRenderbuffer[F]);let ne=n.get(T[F]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,
i.COLOR_ATTACHMENT0+F,i.TEXTURE_2D,ne,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,S.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===
!1&&c){let T=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}},this.setupDepthRenderbuffer=
fe,this.setupFrameBufferTexture=Q,this.useMultisampledRTT=K}function Mm(i,e){return{convert:function(t,n=""){let r,s=Je.getTransfer(n);if(t===On)return i.
UNSIGNED_BYTE;if(t===Pc)return i.UNSIGNED_SHORT_4_4_4_4;if(t===Ic)return i.UNSIGNED_SHORT_5_5_5_1;if(t===Bu)return i.UNSIGNED_INT_5_9_9_9_REV;if(t===zu)
return i.BYTE;if(t===Ou)return i.SHORT;if(t===us)return i.UNSIGNED_SHORT;if(t===Rc)return i.INT;if(t===Bi)return i.UNSIGNED_INT;if(t===Dn)return i.FLOAT;
if(t===_i)return i.HALF_FLOAT;if(t===Fu)return i.ALPHA;if(t===ku)return i.RGB;if(t===Nn)return i.RGBA;if(t===Vu)return i.LUMINANCE;if(t===Gu)return i.
LUMINANCE_ALPHA;if(t===ds)return i.DEPTH_COMPONENT;if(t===wr)return i.DEPTH_STENCIL;if(t===Lc)return i.RED;if(t===Uc)return i.RED_INTEGER;if(t===Hu)return i.
RG;if(t===Dc)return i.RG_INTEGER;if(t===Nc)return i.RGBA_INTEGER;if(t===ua||t===da||t===pa||t===fa)if(s===tt){if(r=e.get("WEBGL_compressed_texture_s3t\
c_srgb"),r===null)return null;if(t===ua)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===pa)return r.
COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(t===fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(r=e.get("WEBGL_compressed_texture_s3tc"),r===null)return null;
if(t===ua)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(t===da)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===pa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===
fa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(t===ll||t===cl||t===hl||t===ul){if(r=e.get("WEBGL_compressed_texture_pvrtc"),r===null)return null;if(t===
ll)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===cl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===hl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===
ul)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(t===dl||t===pl||t===fl){if(r=e.get("WEBGL_compressed_texture_etc"),r===null)return null;if(t===dl||t===
pl)return s===tt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(t===fl)return s===tt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}
if(t===ml||t===gl||t===vl||t===_l||t===xl||t===yl||t===Ml||t===bl||t===Sl||t===Tl||t===wl||t===El||t===Al||t===Cl){if(r=e.get("WEBGL_compressed_textur\
e_astc"),r===null)return null;if(t===ml)return s===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===gl)return s===tt?r.
COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===vl)return s===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;
if(t===_l)return s===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(t===xl)return s===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:
r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===yl)return s===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===Ml)return s===tt?r.
COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===bl)return s===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;
if(t===Sl)return s===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(t===Tl)return s===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:
r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===wl)return s===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===El)return s===tt?
r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===Al)return s===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;
if(t===Cl)return s===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}if(t===ma||t===Rl||t===Pl){if(r=e.get("EXT_texture_c\
ompression_bptc"),r===null)return null;if(t===ma)return s===tt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===Rl)return r.
COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===Pl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(t===Wu||t===Il||t===Ll||t===Ul){if(r=e.get("EXT_text\
ure_compression_rgtc"),r===null)return null;if(t===ma)return r.COMPRESSED_RED_RGTC1_EXT;if(t===Il)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===Ll)return r.
COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===Ul)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return t===Tr?i.UNSIGNED_INT_24_8:i[t]!==void 0?i[t]:null}}}var Jl=class extends Ht{constructor(e=[]){
super(),this.isArrayCamera=!0,this.cameras=e}},wt=class extends Lt{constructor(){super(),this.isGroup=!0,this.type="Group"}},bm={type:"move"},os=class{constructor(){
this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new wt,this._hand.matrixAutoUpdate=!1,this._hand.
visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new wt,
this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.
hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new wt,this._grip.matrixAutoUpdate=
!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),
this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==
null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.
dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.
visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null,o=this._targetRay,
c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let v of e.hand.values()){let f=t.getJointPose(v,
n),g=this._getHandJoint(l,v);f!==null&&(g.matrix.fromArray(f.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=
!0,g.jointRadius=f.radius),g.visible=f!==null}let h=l.joints["index-finger-tip"],p=l.joints["thumb-tip"],u=h.position.distanceTo(p.position),d=.02,m=.005;
l.inputState.pinching&&u>d+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&
u<=d-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(
e.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?
(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(
s.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.
matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.
linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,
this.dispatchEvent(bm)))}return o!==null&&(o.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.
joints[t.jointName]===void 0){let n=new wt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Kl=class{constructor(){
this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let r=new Xt;e.properties.get(r).__webglTexture=
t.texture,t.depthNear==n.depthNear&&t.depthFar==n.depthFar||(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==
null&&this.mesh===null){let t=e.cameras[0].viewport,n=new jt({vertexShader:`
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

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Pe(new Mt(20,20),n)}return this.mesh}reset(){
this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},$l=class extends gi{constructor(e,t){super();let n=this,r=null,s=1,a=null,o="\
local-floor",c=1,l=null,h=null,p=null,u=null,d=null,m=null,v=new Kl,f=t.getContextAttributes(),g=null,_=null,x=[],y=[],b=new re,M=null,A=new Ht;A.viewport=
new st;let L=new Ht;L.viewport=new st;let N=[A,L],B=new Jl,z=null,O=null;function k(ee){let H=y.indexOf(ee.inputSource);if(H===-1)return;let K=x[H];K!==
void 0&&(K.update(ee.inputSource,ee.frame,l||a),K.dispatchEvent({type:ee.type,data:ee.inputSource}))}function V(){r.removeEventListener("select",k),r.
removeEventListener("selectstart",k),r.removeEventListener("selectend",k),r.removeEventListener("squeeze",k),r.removeEventListener("squeezestart",k),r.
removeEventListener("squeezeend",k),r.removeEventListener("end",V),r.removeEventListener("inputsourceschange",Y);for(let ee=0;ee<x.length;ee++){let H=y[ee];
H!==null&&(y[ee]=null,x[ee].disconnect(H))}z=null,O=null,v.reset(),e.setRenderTarget(g),d=null,u=null,p=null,r=null,_=null,ve.stop(),n.isPresenting=!1,
e.setPixelRatio(M),e.setSize(b.width,b.height,!1),n.dispatchEvent({type:"sessionend"})}function Y(ee){for(let H=0;H<ee.removed.length;H++){let K=ee.removed[H],
ce=y.indexOf(K);ce>=0&&(y[ce]=null,x[ce].disconnect(K))}for(let H=0;H<ee.added.length;H++){let K=ee.added[H],ce=y.indexOf(K);if(ce===-1){for(let w=0;w<
x.length;w++){if(w>=y.length){y.push(K),ce=w;break}if(y[w]===null){y[w]=K,ce=w;break}}if(ce===-1)break}let oe=x[ce];oe&&oe.connect(K)}}this.cameraAutoUpdate=
!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ee){let H=x[ee];return H===void 0&&(H=new os,x[ee]=H),H.getTargetRaySpace()},this.
getControllerGrip=function(ee){let H=x[ee];return H===void 0&&(H=new os,x[ee]=H),H.getGripSpace()},this.getHand=function(ee){let H=x[ee];return H===void 0&&
(H=new os,x[ee]=H),H.getHandSpace()},this.setFramebufferScaleFactor=function(ee){s=ee,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot ch\
ange framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ee){o=ee,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot\
 change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(ee){l=ee},this.getBaseLayer=
function(){return u!==null?u:d},this.getBinding=function(){return p},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=
async function(ee){if(r=ee,r!==null){if(g=e.getRenderTarget(),r.addEventListener("select",k),r.addEventListener("selectstart",k),r.addEventListener("s\
electend",k),r.addEventListener("squeeze",k),r.addEventListener("squeezestart",k),r.addEventListener("squeezeend",k),r.addEventListener("end",V),r.addEventListener(
"inputsourceschange",Y),f.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(b),r.renderState.layers===void 0){let H={antialias:f.
antialias,alpha:!0,depth:f.depth,stencil:f.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,t,H),r.updateRenderState({baseLayer:d}),e.setPixelRatio(
1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new tn(d.framebufferWidth,d.framebufferHeight,{format:Nn,type:On,colorSpace:e.outputColorSpace,
stencilBuffer:f.stencil})}else{let H=null,K=null,ce=null;f.depth&&(ce=f.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,H=f.stencil?wr:ds,K=f.stencil?Tr:
Bi);let oe={colorFormat:t.RGBA8,depthFormat:ce,scaleFactor:s};p=new XRWebGLBinding(r,t),u=p.createProjectionLayer(oe),r.updateRenderState({layers:[u]}),
e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),_=new tn(u.textureWidth,u.textureHeight,{format:Nn,type:On,depthTexture:new Ea(u.textureWidth,
u.textureHeight,K,void 0,void 0,void 0,void 0,void 0,void 0,H),stencilBuffer:f.stencil,colorSpace:e.outputColorSpace,samples:f.antialias?4:0,resolveDepthBuffer:u.
ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await r.requestReferenceSpace(o),ve.setContext(r),ve.start(),n.isPresenting=
!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){
return v.getDepthTexture()};let j=new R,Q=new R;function $(ee,H){H===null?ee.matrixWorld.copy(ee.matrix):ee.matrixWorld.multiplyMatrices(H.matrixWorld,
ee.matrix),ee.matrixWorldInverse.copy(ee.matrixWorld).invert()}this.updateCamera=function(ee){if(r===null)return;let H=ee.near,K=ee.far;v.texture!==null&&
(v.depthNear>0&&(H=v.depthNear),v.depthFar>0&&(K=v.depthFar)),B.near=L.near=A.near=H,B.far=L.far=A.far=K,z===B.near&&O===B.far||(r.updateRenderState({
depthNear:B.near,depthFar:B.far}),z=B.near,O=B.far),A.layers.mask=2|ee.layers.mask,L.layers.mask=4|ee.layers.mask,B.layers.mask=A.layers.mask|L.layers.
mask;let ce=ee.parent,oe=B.cameras;$(B,ce);for(let w=0;w<oe.length;w++)$(oe[w],ce);oe.length===2?(function(w,T,E){j.setFromMatrixPosition(T.matrixWorld),
Q.setFromMatrixPosition(E.matrixWorld);let I=j.distanceTo(Q),P=T.projectionMatrix.elements,U=E.projectionMatrix.elements,S=P[14]/(P[10]-1),D=P[14]/(P[10]+
1),F=(P[9]+1)/P[5],ne=(P[9]-1)/P[5],G=(P[8]-1)/P[0],te=(U[8]+1)/U[0],J=S*G,se=S*te,_e=I/(-G+te),ae=_e*-G;if(T.matrixWorld.decompose(w.position,w.quaternion,
w.scale),w.translateX(ae),w.translateZ(_e),w.matrixWorld.compose(w.position,w.quaternion,w.scale),w.matrixWorldInverse.copy(w.matrixWorld).invert(),P[10]===
-1)w.projectionMatrix.copy(T.projectionMatrix),w.projectionMatrixInverse.copy(T.projectionMatrixInverse);else{let de=S+_e,Me=D+_e,Ce=J-ae,Ae=se+(I-ae),
ge=F*D/Me*de,pe=ne*D/Me*de;w.projectionMatrix.makePerspective(Ce,Ae,ge,pe,de,Me),w.projectionMatrixInverse.copy(w.projectionMatrix).invert()}})(B,A,L):
B.projectionMatrix.copy(A.projectionMatrix),(function(w,T,E){E===null?w.matrix.copy(T.matrixWorld):(w.matrix.copy(E.matrixWorld),w.matrix.invert(),w.matrix.
multiply(T.matrixWorld)),w.matrix.decompose(w.position,w.quaternion,w.scale),w.updateMatrixWorld(!0),w.projectionMatrix.copy(T.projectionMatrix),w.projectionMatrixInverse.
copy(T.projectionMatrixInverse),w.isPerspectiveCamera&&(w.fov=2*zl*Math.atan(1/w.projectionMatrix.elements[5]),w.zoom=1)})(ee,B,ce)},this.getCamera=function(){
return B},this.getFoveation=function(){if(u!==null||d!==null)return c},this.setFoveation=function(ee){c=ee,u!==null&&(u.fixedFoveation=ee),d!==null&&d.
fixedFoveation!==void 0&&(d.fixedFoveation=ee)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.
getMesh(B)};let fe=null,ve=new Yu;ve.setAnimationLoop((function(ee,H){if(h=H.getViewerPose(l||a),m=H,h!==null){let K=h.views;d!==null&&(e.setRenderTargetFramebuffer(
_,d.framebuffer),e.setRenderTarget(_));let ce=!1;K.length!==B.cameras.length&&(B.cameras.length=0,ce=!0);for(let w=0;w<K.length;w++){let T=K[w],E=null;
if(d!==null)E=d.getViewport(T);else{let P=p.getViewSubImage(u,T);E=P.viewport,w===0&&(e.setRenderTargetTextures(_,P.colorTexture,u.ignoreDepthValues?void 0:
P.depthStencilTexture),e.setRenderTarget(_))}let I=N[w];I===void 0&&(I=new Ht,I.layers.enable(w),I.viewport=new st,N[w]=I),I.matrix.fromArray(T.transform.
matrix),I.matrix.decompose(I.position,I.quaternion,I.scale),I.projectionMatrix.fromArray(T.projectionMatrix),I.projectionMatrixInverse.copy(I.projectionMatrix).
invert(),I.viewport.set(E.x,E.y,E.width,E.height),w===0&&(B.matrix.copy(I.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),ce===!0&&B.cameras.
push(I)}let oe=r.enabledFeatures;if(oe&&oe.includes("depth-sensing")){let w=p.getDepthInformation(K[0]);w&&w.isValid&&w.texture&&v.init(e,w,r.renderState)}}
for(let K=0;K<x.length;K++){let ce=y[K],oe=x[K];ce!==null&&oe!==void 0&&oe.update(ce,H,l||a)}fe&&fe(ee,H),H.detectedPlanes&&n.dispatchEvent({type:"pla\
nesdetected",data:H}),m=null})),this.setAnimationLoop=function(ee){fe=ee},this.dispose=function(){}}},Ui=new yt,Sm=new we;function Tm(i,e){function t(r,s){
r.matrixAutoUpdate===!0&&r.updateMatrix(),s.value.copy(r.matrix)}function n(r,s){r.opacity.value=s.opacity,s.color&&r.diffuse.value.copy(s.color),s.emissive&&
r.emissive.value.copy(s.emissive).multiplyScalar(s.emissiveIntensity),s.map&&(r.map.value=s.map,t(s.map,r.mapTransform)),s.alphaMap&&(r.alphaMap.value=
s.alphaMap,t(s.alphaMap,r.alphaMapTransform)),s.bumpMap&&(r.bumpMap.value=s.bumpMap,t(s.bumpMap,r.bumpMapTransform),r.bumpScale.value=s.bumpScale,s.side===
1&&(r.bumpScale.value*=-1)),s.normalMap&&(r.normalMap.value=s.normalMap,t(s.normalMap,r.normalMapTransform),r.normalScale.value.copy(s.normalScale),s.
side===1&&r.normalScale.value.negate()),s.displacementMap&&(r.displacementMap.value=s.displacementMap,t(s.displacementMap,r.displacementMapTransform),
r.displacementScale.value=s.displacementScale,r.displacementBias.value=s.displacementBias),s.emissiveMap&&(r.emissiveMap.value=s.emissiveMap,t(s.emissiveMap,
r.emissiveMapTransform)),s.specularMap&&(r.specularMap.value=s.specularMap,t(s.specularMap,r.specularMapTransform)),s.alphaTest>0&&(r.alphaTest.value=
s.alphaTest);let a=e.get(s),o=a.envMap,c=a.envMapRotation;o&&(r.envMap.value=o,Ui.copy(c),Ui.x*=-1,Ui.y*=-1,Ui.z*=-1,o.isCubeTexture&&o.isRenderTargetTexture===
!1&&(Ui.y*=-1,Ui.z*=-1),r.envMapRotation.value.setFromMatrix4(Sm.makeRotationFromEuler(Ui)),r.flipEnvMap.value=o.isCubeTexture&&o.isRenderTargetTexture===
!1?-1:1,r.reflectivity.value=s.reflectivity,r.ior.value=s.ior,r.refractionRatio.value=s.refractionRatio),s.lightMap&&(r.lightMap.value=s.lightMap,r.lightMapIntensity.
value=s.lightMapIntensity,t(s.lightMap,r.lightMapTransform)),s.aoMap&&(r.aoMap.value=s.aoMap,r.aoMapIntensity.value=s.aoMapIntensity,t(s.aoMap,r.aoMapTransform))}
return{refreshFogUniforms:function(r,s){s.color.getRGB(r.fogColor.value,qu(i)),s.isFog?(r.fogNear.value=s.near,r.fogFar.value=s.far):s.isFogExp2&&(r.fogDensity.
value=s.density)},refreshMaterialUniforms:function(r,s,a,o,c){s.isMeshBasicMaterial||s.isMeshLambertMaterial?n(r,s):s.isMeshToonMaterial?(n(r,s),(function(l,h){
h.gradientMap&&(l.gradientMap.value=h.gradientMap)})(r,s)):s.isMeshPhongMaterial?(n(r,s),(function(l,h){l.specular.value.copy(h.specular),l.shininess.
value=Math.max(h.shininess,1e-4)})(r,s)):s.isMeshStandardMaterial?(n(r,s),(function(l,h){l.metalness.value=h.metalness,h.metalnessMap&&(l.metalnessMap.
value=h.metalnessMap,t(h.metalnessMap,l.metalnessMapTransform)),l.roughness.value=h.roughness,h.roughnessMap&&(l.roughnessMap.value=h.roughnessMap,t(h.
roughnessMap,l.roughnessMapTransform)),h.envMap&&(l.envMapIntensity.value=h.envMapIntensity)})(r,s),s.isMeshPhysicalMaterial&&(function(l,h,p){l.ior.value=
h.ior,h.sheen>0&&(l.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),l.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(l.sheenColorMap.
value=h.sheenColorMap,t(h.sheenColorMap,l.sheenColorMapTransform)),h.sheenRoughnessMap&&(l.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,
l.sheenRoughnessMapTransform))),h.clearcoat>0&&(l.clearcoat.value=h.clearcoat,l.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(l.clearcoatMap.
value=h.clearcoatMap,t(h.clearcoatMap,l.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(l.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,
l.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(l.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,l.clearcoatNormalMapTransform),
l.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===1&&l.clearcoatNormalScale.value.negate())),h.dispersion>0&&(l.dispersion.value=h.dispersion),
h.iridescence>0&&(l.iridescence.value=h.iridescence,l.iridescenceIOR.value=h.iridescenceIOR,l.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],
l.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(l.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,l.iridescenceMapTransform)),
h.iridescenceThicknessMap&&(l.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,l.iridescenceThicknessMapTransform))),
h.transmission>0&&(l.transmission.value=h.transmission,l.transmissionSamplerMap.value=p.texture,l.transmissionSamplerSize.value.set(p.width,p.height),
h.transmissionMap&&(l.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,l.transmissionMapTransform)),l.thickness.value=h.thickness,h.thicknessMap&&
(l.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,l.thicknessMapTransform)),l.attenuationDistance.value=h.attenuationDistance,l.attenuationColor.value.
copy(h.attenuationColor)),h.anisotropy>0&&(l.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),
h.anisotropyMap&&(l.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,l.anisotropyMapTransform))),l.specularIntensity.value=h.specularIntensity,l.
specularColor.value.copy(h.specularColor),h.specularColorMap&&(l.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,l.specularColorMapTransform)),
h.specularIntensityMap&&(l.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,l.specularIntensityMapTransform))})(r,s,c)):s.isMeshMatcapMaterial?
(n(r,s),(function(l,h){h.matcap&&(l.matcap.value=h.matcap)})(r,s)):s.isMeshDepthMaterial?n(r,s):s.isMeshDistanceMaterial?(n(r,s),(function(l,h){let p=e.
get(h).light;l.referencePosition.value.setFromMatrixPosition(p.matrixWorld),l.nearDistance.value=p.shadow.camera.near,l.farDistance.value=p.shadow.camera.
far})(r,s)):s.isMeshNormalMaterial?n(r,s):s.isLineBasicMaterial?((function(l,h){l.diffuse.value.copy(h.color),l.opacity.value=h.opacity,h.map&&(l.map.
value=h.map,t(h.map,l.mapTransform))})(r,s),s.isLineDashedMaterial&&(function(l,h){l.dashSize.value=h.dashSize,l.totalSize.value=h.dashSize+h.gapSize,
l.scale.value=h.scale})(r,s)):s.isPointsMaterial?(function(l,h,p,u){l.diffuse.value.copy(h.color),l.opacity.value=h.opacity,l.size.value=h.size*p,l.scale.
value=.5*u,h.map&&(l.map.value=h.map,t(h.map,l.uvTransform)),h.alphaMap&&(l.alphaMap.value=h.alphaMap,t(h.alphaMap,l.alphaMapTransform)),h.alphaTest>0&&
(l.alphaTest.value=h.alphaTest)})(r,s,a,o):s.isSpriteMaterial?(function(l,h){l.diffuse.value.copy(h.color),l.opacity.value=h.opacity,l.rotation.value=
h.rotation,h.map&&(l.map.value=h.map,t(h.map,l.mapTransform)),h.alphaMap&&(l.alphaMap.value=h.alphaMap,t(h.alphaMap,l.alphaMapTransform)),h.alphaTest>
0&&(l.alphaTest.value=h.alphaTest)})(r,s):s.isShadowMaterial?(r.color.value.copy(s.color),r.opacity.value=s.opacity):s.isShaderMaterial&&(s.uniformsNeedUpdate=
!1)}}}function wm(i,e,t,n){let r={},s={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(p,u,d,m){let v=p.value,f=u+"_"+d;if(m[f]===void 0)
return m[f]=typeof v=="number"||typeof v=="boolean"?v:v.clone(),!0;{let g=m[f];if(typeof v=="number"||typeof v=="boolean"){if(g!==v)return m[f]=v,!0}else if(g.
equals(v)===!1)return g.copy(v),!0}return!1}function l(p){let u={boundary:0,storage:0};return typeof p=="number"||typeof p=="boolean"?(u.boundary=4,u.
storage=4):p.isVector2?(u.boundary=8,u.storage=8):p.isVector3||p.isColor?(u.boundary=16,u.storage=12):p.isVector4?(u.boundary=16,u.storage=16):p.isMatrix3?
(u.boundary=48,u.storage=48):p.isMatrix4?(u.boundary=64,u.storage=64):p.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part \
of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",p),u}function h(p){let u=p.target;u.removeEventListener("d\
ispose",h);let d=a.indexOf(u.__bindingPointIndex);a.splice(d,1),i.deleteBuffer(r[u.id]),delete r[u.id],delete s[u.id]}return{bind:function(p,u){let d=u.
program;n.uniformBlockBinding(p,d)},update:function(p,u){let d=r[p.id];d===void 0&&((function(f){let g=f.uniforms,_=0,x=16;for(let b=0,M=g.length;b<M;b++){
let A=Array.isArray(g[b])?g[b]:[g[b]];for(let L=0,N=A.length;L<N;L++){let B=A[L],z=Array.isArray(B.value)?B.value:[B.value];for(let O=0,k=z.length;O<k;O++){
let V=l(z[O]),Y=_%x,j=Y%V.boundary,Q=Y+j;_+=j,Q!==0&&x-Q<V.storage&&(_+=x-Q),B.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=
_,_+=V.storage}}}let y=_%x;y>0&&(_+=x-y),f.__size=_,f.__cache={}})(p),d=(function(f){let g=(function(){for(let b=0;b<o;b++)if(a.indexOf(b)===-1)return a.
push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();f.__bindingPointIndex=g;
let _=i.createBuffer(),x=f.__size,y=f.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,x,y),i.bindBuffer(i.UNIFORM_BUFFER,null),
i.bindBufferBase(i.UNIFORM_BUFFER,g,_),_})(p),r[p.id]=d,p.addEventListener("dispose",h));let m=u.program;n.updateUBOMapping(p,m);let v=e.render.frame;
s[p.id]!==v&&((function(f){let g=r[f.id],_=f.uniforms,x=f.__cache;i.bindBuffer(i.UNIFORM_BUFFER,g);for(let y=0,b=_.length;y<b;y++){let M=Array.isArray(
_[y])?_[y]:[_[y]];for(let A=0,L=M.length;A<L;A++){let N=M[A];if(c(N,y,A,x)===!0){let B=N.__offset,z=Array.isArray(N.value)?N.value:[N.value],O=0;for(let k=0;k<
z.length;k++){let V=z[k],Y=l(V);typeof V=="number"||typeof V=="boolean"?(N.__data[0]=V,i.bufferSubData(i.UNIFORM_BUFFER,B+O,N.__data)):V.isMatrix3?(N.
__data[0]=V.elements[0],N.__data[1]=V.elements[1],N.__data[2]=V.elements[2],N.__data[3]=0,N.__data[4]=V.elements[3],N.__data[5]=V.elements[4],N.__data[6]=
V.elements[5],N.__data[7]=0,N.__data[8]=V.elements[6],N.__data[9]=V.elements[7],N.__data[10]=V.elements[8],N.__data[11]=0):(V.toArray(N.__data,O),O+=Y.
storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,B,N.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)})(p),s[p.id]=v)},dispose:function(){
for(let p in r)i.deleteBuffer(r[p]);a=[],r={},s={}}}}var Aa=class{constructor(e={}){let{canvas:t=Dp(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,
antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:p=!1,reverseDepthBuffer:u=!1}=e,
d;if(this.isWebGLRenderer=!0,n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: W\
ebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;let m=new Uint32Array(4),v=new Int32Array(4),f=null,g=null,_=[],x=[];this.
domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=
!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Bt,this.toneMapping=0,this.toneMappingExposure=1;let y=this,
b=!1,M=0,A=0,L=null,N=-1,B=null,z=new st,O=new st,k=null,V=new xe(0),Y=0,j=t.width,Q=t.height,$=1,fe=null,ve=null,ee=new st(0,0,j,Q),H=new st(0,0,j,Q),
K=!1,ce=new Rr,oe=!1,w=!1,T=new we,E=new we,I=new R,P=new st,U={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},S=!1;function D(){
return L===null?$:1}let F,ne,G,te,J,se,_e,ae,de,Me,Ce,Ae,ge,pe,ke,Le,le,Ue,We,Ut,sn,Wt,Kt,jn,W=n;function jr(C,X){return t.getContext(C,X)}try{let C={
alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:p};if("setAttribute"in
t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",dh,!1),t.addEventListener("webglcontextrestored",ph,!1),t.addEventListener(
"webglcontextcreationerror",fh,!1),W===null){let X="webgl2";if(W=jr(X,C),W===null)throw jr(X)?new Error("Error creating WebGL context with your select\
ed attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}function uh(){F=new af(
W),F.init(),Wt=new Mm(W,F),ne=new tf(W,F,e,Wt),G=new xm(W,F),ne.reverseDepthBuffer&&u&&G.buffers.depth.setReversed(!0),te=new cf(W),J=new cm,se=new ym(
W,F,G,J,ne,Wt,te),_e=new rf(y),ae=new sf(y),de=new Jp(W),Kt=new Qp(W,de),Me=new of(W,de,te,Kt),Ce=new uf(W,Me,de,te),We=new hf(W,ne,se),Le=new nf(J),Ae=
new lm(y,_e,ae,F,ne,Kt,Le),ge=new Tm(y,J),pe=new um,ke=new gm(F),Ue=new $p(y,_e,ae,G,Ce,d,c),le=new vm(y,Ce,ne),jn=new wm(W,te,ne,G),Ut=new ef(W,F,te),
sn=new lf(W,F,te),te.programs=Ae.programs,y.capabilities=ne,y.extensions=F,y.properties=J,y.renderLists=pe,y.shadowMap=le,y.state=G,y.info=te}uh();let Rt=new $l(
y,W);function dh(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function ph(){console.log("THREE.WebGLRenderer: Context \
Restored."),b=!1;let C=te.autoReset,X=le.enabled,Z=le.autoUpdate,ie=le.needsUpdate,q=le.type;uh(),te.autoReset=C,le.enabled=X,le.autoUpdate=Z,le.needsUpdate=
ie,le.type=q}function fh(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function mh(C){let X=C.
target;X.removeEventListener("dispose",mh),(function(Z){(function(ie){let q=J.get(ie).programs;q!==void 0&&(q.forEach((function(he){Ae.releaseProgram(
he)})),ie.isShaderMaterial&&Ae.releaseShaderCache(ie))})(Z),J.remove(Z)})(X)}function gh(C,X,Z){C.transparent===!0&&C.side===2&&C.forceSinglePass===!1?
(C.side=1,C.needsUpdate=!0,Ls(C,X,Z),C.side=0,C.needsUpdate=!0,Ls(C,X,Z),C.side=2):Ls(C,X,Z)}this.xr=Rt,this.getContext=function(){return W},this.getContextAttributes=
function(){return W.getContextAttributes()},this.forceContextLoss=function(){let C=F.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=
function(){let C=F.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return $},this.setPixelRatio=function(C){C!==void 0&&
($=C,this.setSize(j,Q,!1))},this.getSize=function(C){return C.set(j,Q)},this.setSize=function(C,X,Z=!0){Rt.isPresenting?console.warn("THREE.WebGLRende\
rer: Can't change size while VR device is presenting."):(j=C,Q=X,t.width=Math.floor(C*$),t.height=Math.floor(X*$),Z===!0&&(t.style.width=C+"px",t.style.
height=X+"px"),this.setViewport(0,0,C,X))},this.getDrawingBufferSize=function(C){return C.set(j*$,Q*$).floor()},this.setDrawingBufferSize=function(C,X,Z){
j=C,Q=X,$=Z,t.width=Math.floor(C*Z),t.height=Math.floor(X*Z),this.setViewport(0,0,C,X)},this.getCurrentViewport=function(C){return C.copy(z)},this.getViewport=
function(C){return C.copy(ee)},this.setViewport=function(C,X,Z,ie){C.isVector4?ee.set(C.x,C.y,C.z,C.w):ee.set(C,X,Z,ie),G.viewport(z.copy(ee).multiplyScalar(
$).round())},this.getScissor=function(C){return C.copy(H)},this.setScissor=function(C,X,Z,ie){C.isVector4?H.set(C.x,C.y,C.z,C.w):H.set(C,X,Z,ie),G.scissor(
O.copy(H).multiplyScalar($).round())},this.getScissorTest=function(){return K},this.setScissorTest=function(C){G.setScissorTest(K=C)},this.setOpaqueSort=
function(C){fe=C},this.setTransparentSort=function(C){ve=C},this.getClearColor=function(C){return C.copy(Ue.getClearColor())},this.setClearColor=function(){
Ue.setClearColor.apply(Ue,arguments)},this.getClearAlpha=function(){return Ue.getClearAlpha()},this.setClearAlpha=function(){Ue.setClearAlpha.apply(Ue,
arguments)},this.clear=function(C=!0,X=!0,Z=!0){let ie=0;if(C){let q=!1;if(L!==null){let he=L.texture.format;q=he===Nc||he===Dc||he===Uc}if(q){let he=L.
texture.type,ye=he===On||he===Bi||he===us||he===Tr||he===Pc||he===Ic,Te=Ue.getClearColor(),Re=Ue.getClearAlpha(),Oe=Te.r,Be=Te.g,Ie=Te.b;ye?(m[0]=Oe,m[1]=
Be,m[2]=Ie,m[3]=Re,W.clearBufferuiv(W.COLOR,0,m)):(v[0]=Oe,v[1]=Be,v[2]=Ie,v[3]=Re,W.clearBufferiv(W.COLOR,0,v))}else ie|=W.COLOR_BUFFER_BIT}X&&(ie|=W.
DEPTH_BUFFER_BIT),Z&&(ie|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W.clear(ie)},this.clearColor=function(){this.clear(!0,!1,
!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener(
"webglcontextlost",dh,!1),t.removeEventListener("webglcontextrestored",ph,!1),t.removeEventListener("webglcontextcreationerror",fh,!1),pe.dispose(),ke.
dispose(),J.dispose(),_e.dispose(),ae.dispose(),Ce.dispose(),Kt.dispose(),jn.dispose(),Ae.dispose(),Rt.dispose(),Rt.removeEventListener("sessionstart",
vh),Rt.removeEventListener("sessionend",_h),wi.stop()},this.renderBufferDirect=function(C,X,Z,ie,q,he){X===null&&(X=U);let ye=q.isMesh&&q.matrixWorld.
determinant()<0,Te=(function(Ye,kt,Dt,Ve,Ne){kt.isScene!==!0&&(kt=U),se.resetTextureUnits();let un=kt.fog,mo=Ve.isMeshStandardMaterial?kt.environment:
null,qr=L===null?y.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:xi,$i=(Ve.isMeshStandardMaterial?ae:_e).get(Ve.envMap||mo),go=Ve.vertexColors===
!0&&!!Dt.attributes.color&&Dt.attributes.color.itemSize===4,vo=!!Dt.attributes.tangent&&(!!Ve.normalMap||Ve.anisotropy>0),_o=!!Dt.morphAttributes.position,
oi=!!Dt.morphAttributes.normal,Kd=!!Dt.morphAttributes.color,Th=0;Ve.toneMapped&&(L!==null&&L.isXRRenderTarget!==!0||(Th=y.toneMapping));let wh=Dt.morphAttributes.
position||Dt.morphAttributes.normal||Dt.morphAttributes.color,$d=wh!==void 0?wh.length:0,je=J.get(Ve),Qd=g.state.lights;if(oe===!0&&(w===!0||Ye!==B)){
let an=Ye===B&&Ve.id===N;Le.setState(Ve,Ye,an)}let dn=!1;Ve.version===je.__version?je.needsLights&&je.lightsStateVersion!==Qd.state.version||je.outputColorSpace!==
qr||Ne.isBatchedMesh&&je.batching===!1?dn=!0:Ne.isBatchedMesh||je.batching!==!0?Ne.isBatchedMesh&&je.batchingColor===!0&&Ne.colorTexture===null||Ne.isBatchedMesh&&
je.batchingColor===!1&&Ne.colorTexture!==null||Ne.isInstancedMesh&&je.instancing===!1?dn=!0:Ne.isInstancedMesh||je.instancing!==!0?Ne.isSkinnedMesh&&je.
skinning===!1?dn=!0:Ne.isSkinnedMesh||je.skinning!==!0?Ne.isInstancedMesh&&je.instancingColor===!0&&Ne.instanceColor===null||Ne.isInstancedMesh&&je.instancingColor===
!1&&Ne.instanceColor!==null||Ne.isInstancedMesh&&je.instancingMorph===!0&&Ne.morphTexture===null||Ne.isInstancedMesh&&je.instancingMorph===!1&&Ne.morphTexture!==
null||je.envMap!==$i||Ve.fog===!0&&je.fog!==un?dn=!0:je.numClippingPlanes===void 0||je.numClippingPlanes===Le.numPlanes&&je.numIntersection===Le.numIntersection?
(je.vertexAlphas!==go||je.vertexTangents!==vo||je.morphTargets!==_o||je.morphNormals!==oi||je.morphColors!==Kd||je.toneMapping!==Th||je.morphTargetsCount!==
$d)&&(dn=!0):dn=!0:dn=!0:dn=!0:dn=!0:(dn=!0,je.__version=Ve.version);let Ei=je.currentProgram;dn===!0&&(Ei=Ls(Ve,kt,Ne));let Eh=!1,Yr=!1,xo=!1,gt=Ei.getUniforms(),
li=je.uniforms;if(G.useProgram(Ei.program)&&(Eh=!0,Yr=!0,xo=!0),Ve.id!==N&&(N=Ve.id,Yr=!0),Eh||B!==Ye){G.buffers.depth.getReversed()?(T.copy(Ye.projectionMatrix),
(function(Ai){let ht=Ai.elements;ht[2]=.5*ht[2]+.5*ht[3],ht[6]=.5*ht[6]+.5*ht[7],ht[10]=.5*ht[10]+.5*ht[11],ht[14]=.5*ht[14]+.5*ht[15]})(T),(function(Ai){
let ht=Ai.elements;ht[11]===-1?(ht[10]=-ht[10]-1,ht[14]=-ht[14]):(ht[10]=-ht[10],ht[14]=1-ht[14])})(T),gt.setValue(W,"projectionMatrix",T)):gt.setValue(
W,"projectionMatrix",Ye.projectionMatrix),gt.setValue(W,"viewMatrix",Ye.matrixWorldInverse);let an=gt.map.cameraPosition;an!==void 0&&an.setValue(W,I.
setFromMatrixPosition(Ye.matrixWorld)),ne.logarithmicDepthBuffer&&gt.setValue(W,"logDepthBufFC",2/(Math.log(Ye.far+1)/Math.LN2)),(Ve.isMeshPhongMaterial||
Ve.isMeshToonMaterial||Ve.isMeshLambertMaterial||Ve.isMeshBasicMaterial||Ve.isMeshStandardMaterial||Ve.isShaderMaterial)&&gt.setValue(W,"isOrthographi\
c",Ye.isOrthographicCamera===!0),B!==Ye&&(B=Ye,Yr=!0,xo=!0)}if(Ne.isSkinnedMesh){gt.setOptional(W,Ne,"bindMatrix"),gt.setOptional(W,Ne,"bindMatrixInve\
rse");let an=Ne.skeleton;an&&(an.boneTexture===null&&an.computeBoneTexture(),gt.setValue(W,"boneTexture",an.boneTexture,se))}Ne.isBatchedMesh&&(gt.setOptional(
W,Ne,"batchingTexture"),gt.setValue(W,"batchingTexture",Ne._matricesTexture,se),gt.setOptional(W,Ne,"batchingIdTexture"),gt.setValue(W,"batchingIdText\
ure",Ne._indirectTexture,se),gt.setOptional(W,Ne,"batchingColorTexture"),Ne._colorsTexture!==null&&gt.setValue(W,"batchingColorTexture",Ne._colorsTexture,
se));let yo=Dt.morphAttributes;yo.position===void 0&&yo.normal===void 0&&yo.color===void 0||We.update(Ne,Dt,Ei),(Yr||je.receiveShadow!==Ne.receiveShadow)&&
(je.receiveShadow=Ne.receiveShadow,gt.setValue(W,"receiveShadow",Ne.receiveShadow)),Ve.isMeshGouraudMaterial&&Ve.envMap!==null&&(li.envMap.value=$i,li.
flipEnvMap.value=$i.isCubeTexture&&$i.isRenderTargetTexture===!1?-1:1),Ve.isMeshStandardMaterial&&Ve.envMap===null&&kt.environment!==null&&(li.envMapIntensity.
value=kt.environmentIntensity),Yr&&(gt.setValue(W,"toneMappingExposure",y.toneMappingExposure),je.needsLights&&(pn=xo,(In=li).ambientLightColor.needsUpdate=
pn,In.lightProbe.needsUpdate=pn,In.directionalLights.needsUpdate=pn,In.directionalLightShadows.needsUpdate=pn,In.pointLights.needsUpdate=pn,In.pointLightShadows.
needsUpdate=pn,In.spotLights.needsUpdate=pn,In.spotLightShadows.needsUpdate=pn,In.rectAreaLights.needsUpdate=pn,In.hemisphereLights.needsUpdate=pn),un&&
Ve.fog===!0&&ge.refreshFogUniforms(li,un),ge.refreshMaterialUniforms(li,Ve,$,Q,g.state.transmissionRenderTarget[Ye.id]),Mr.upload(W,bh(je),li,se));var In,
pn;if(Ve.isShaderMaterial&&Ve.uniformsNeedUpdate===!0&&(Mr.upload(W,bh(je),li,se),Ve.uniformsNeedUpdate=!1),Ve.isSpriteMaterial&&gt.setValue(W,"center",
Ne.center),gt.setValue(W,"modelViewMatrix",Ne.modelViewMatrix),gt.setValue(W,"normalMatrix",Ne.normalMatrix),gt.setValue(W,"modelMatrix",Ne.matrixWorld),
Ve.isShaderMaterial||Ve.isRawShaderMaterial){let an=Ve.uniformsGroups;for(let Ai=0,ht=an.length;Ai<ht;Ai++){let Ah=an[Ai];jn.update(Ah,Ei),jn.bind(Ah,
Ei)}}return Ei})(C,X,Z,ie,q);G.setMaterial(ie,ye);let Re=Z.index,Oe=1;if(ie.wireframe===!0){if(Re=Me.getWireframeAttribute(Z),Re===void 0)return;Oe=2}
let Be=Z.drawRange,Ie=Z.attributes.position,Xe=Be.start*Oe,ft=(Be.start+Be.count)*Oe;he!==null&&(Xe=Math.max(Xe,he.start*Oe),ft=Math.min(ft,(he.start+
he.count)*Oe)),Re!==null?(Xe=Math.max(Xe,0),ft=Math.min(ft,Re.count)):Ie!=null&&(Xe=Math.max(Xe,0),ft=Math.min(ft,Ie.count));let rt=ft-Xe;if(rt<0||rt===
1/0)return;let Tt;Kt.setup(q,ie,Te,Z,Re);let ot=Ut;if(Re!==null&&(Tt=de.get(Re),ot=sn,ot.setIndex(Tt)),q.isMesh)ie.wireframe===!0?(G.setLineWidth(ie.wireframeLinewidth*
D()),ot.setMode(W.LINES)):ot.setMode(W.TRIANGLES);else if(q.isLine){let Ye=ie.linewidth;Ye===void 0&&(Ye=1),G.setLineWidth(Ye*D()),q.isLineSegments?ot.
setMode(W.LINES):q.isLineLoop?ot.setMode(W.LINE_LOOP):ot.setMode(W.LINE_STRIP)}else q.isPoints?ot.setMode(W.POINTS):q.isSprite&&ot.setMode(W.TRIANGLES);
if(q.isBatchedMesh)if(q._multiDrawInstances!==null)ot.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(F.
get("WEBGL_multi_draw"))ot.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let Ye=q._multiDrawStarts,kt=q._multiDrawCounts,
Dt=q._multiDrawCount,Ve=Re?de.get(Re).bytesPerElement:1,Ne=J.get(ie).currentProgram.getUniforms();for(let un=0;un<Dt;un++)Ne.setValue(W,"_gl_DrawID",un),
ot.render(Ye[un]/Ve,kt[un])}else if(q.isInstancedMesh)ot.renderInstances(Xe,rt,q.count);else if(Z.isInstancedBufferGeometry){let Ye=Z._maxInstanceCount!==
void 0?Z._maxInstanceCount:1/0,kt=Math.min(Z.instanceCount,Ye);ot.renderInstances(Xe,rt,kt)}else ot.render(Xe,rt)},this.compile=function(C,X,Z=null){Z===
null&&(Z=C),g=ke.get(Z),g.init(X),x.push(g),Z.traverseVisible((function(q){q.isLight&&q.layers.test(X.layers)&&(g.pushLight(q),q.castShadow&&g.pushShadow(
q))})),C!==Z&&C.traverseVisible((function(q){q.isLight&&q.layers.test(X.layers)&&(g.pushLight(q),q.castShadow&&g.pushShadow(q))})),g.setupLights();let ie=new Set;
return C.traverse((function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let he=q.material;if(he)if(Array.isArray(he))for(let ye=0;ye<he.
length;ye++){let Te=he[ye];gh(Te,Z,q),ie.add(Te)}else gh(he,Z,q),ie.add(he)})),x.pop(),g=null,ie},this.compileAsync=function(C,X,Z=null){let ie=this.compile(
C,X,Z);return new Promise((q=>{function he(){ie.forEach((function(ye){J.get(ye).currentProgram.isReady()&&ie.delete(ye)})),ie.size!==0?setTimeout(he,10):
q(C)}F.get("KHR_parallel_shader_compile")!==null?he():setTimeout(he,10)}))};let po=null;function vh(){wi.stop()}function _h(){wi.start()}let wi=new Yu;
function fo(C,X,Z,ie){if(C.visible===!1)return;if(C.layers.test(X.layers)){if(C.isGroup)Z=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(X);else if(C.
isLight)g.pushLight(C),C.castShadow&&g.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||ce.intersectsSprite(C)){ie&&P.setFromMatrixPosition(C.matrixWorld).
applyMatrix4(E);let he=Ce.update(C),ye=C.material;ye.visible&&f.push(C,he,ye,Z,P.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||
ce.intersectsObject(C))){let he=Ce.update(C),ye=C.material;if(ie&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),P.copy(
C.boundingSphere.center)):(he.boundingSphere===null&&he.computeBoundingSphere(),P.copy(he.boundingSphere.center)),P.applyMatrix4(C.matrixWorld).applyMatrix4(
E)),Array.isArray(ye)){let Te=he.groups;for(let Re=0,Oe=Te.length;Re<Oe;Re++){let Be=Te[Re],Ie=ye[Be.materialIndex];Ie&&Ie.visible&&f.push(C,he,Ie,Z,P.
z,Be)}}else ye.visible&&f.push(C,he,ye,Z,P.z,null)}}let q=C.children;for(let he=0,ye=q.length;he<ye;he++)fo(q[he],X,Z,ie)}function xh(C,X,Z,ie){let q=C.
opaque,he=C.transmissive,ye=C.transparent;g.setupLightsView(Z),oe===!0&&Le.setGlobalState(y.clippingPlanes,Z),ie&&G.viewport(z.copy(ie)),q.length>0&&Is(
q,X,Z),he.length>0&&Is(he,X,Z),ye.length>0&&Is(ye,X,Z),G.buffers.depth.setTest(!0),G.buffers.depth.setMask(!0),G.buffers.color.setMask(!0),G.setPolygonOffset(
!1)}function yh(C,X,Z,ie){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[ie.id]===void 0&&(g.state.transmissionRenderTarget[ie.
id]=new tn(1,1,{generateMipmaps:!0,type:F.has("EXT_color_buffer_half_float")||F.has("EXT_color_buffer_float")?_i:On,minFilter:_r,samples:4,stencilBuffer:s,
resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Je.workingColorSpace}));let q=g.state.transmissionRenderTarget[ie.id],he=ie.viewport||z;q.setSize(
he.z,he.w);let ye=y.getRenderTarget();y.setRenderTarget(q),y.getClearColor(V),Y=y.getClearAlpha(),Y<1&&y.setClearColor(16777215,.5),y.clear(),S&&Ue.render(
Z);let Te=y.toneMapping;y.toneMapping=0;let Re=ie.viewport;if(ie.viewport!==void 0&&(ie.viewport=void 0),g.setupLightsView(ie),oe===!0&&Le.setGlobalState(
y.clippingPlanes,ie),Is(C,Z,ie),se.updateMultisampleRenderTarget(q),se.updateRenderTargetMipmap(q),F.has("WEBGL_multisampled_render_to_texture")===!1){
let Oe=!1;for(let Be=0,Ie=X.length;Be<Ie;Be++){let Xe=X[Be],ft=Xe.object,rt=Xe.geometry,Tt=Xe.material,ot=Xe.group;if(Tt.side===2&&ft.layers.test(ie.layers)){
let Ye=Tt.side;Tt.side=1,Tt.needsUpdate=!0,Mh(ft,Z,ie,rt,Tt,ot),Tt.side=Ye,Tt.needsUpdate=!0,Oe=!0}}Oe===!0&&(se.updateMultisampleRenderTarget(q),se.updateRenderTargetMipmap(
q))}y.setRenderTarget(ye),y.setClearColor(V,Y),Re!==void 0&&(ie.viewport=Re),y.toneMapping=Te}function Is(C,X,Z){let ie=X.isScene===!0?X.overrideMaterial:
null;for(let q=0,he=C.length;q<he;q++){let ye=C[q],Te=ye.object,Re=ye.geometry,Oe=ie===null?ye.material:ie,Be=ye.group;Te.layers.test(Z.layers)&&Mh(Te,
X,Z,Re,Oe,Be)}}function Mh(C,X,Z,ie,q,he){C.onBeforeRender(y,X,Z,ie,q,he),C.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,C.matrixWorld),C.normalMatrix.
getNormalMatrix(C.modelViewMatrix),q.onBeforeRender(y,X,Z,ie,C,he),q.transparent===!0&&q.side===2&&q.forceSinglePass===!1?(q.side=1,q.needsUpdate=!0,y.
renderBufferDirect(Z,X,ie,q,C,he),q.side=0,q.needsUpdate=!0,y.renderBufferDirect(Z,X,ie,q,C,he),q.side=2):y.renderBufferDirect(Z,X,ie,q,C,he),C.onAfterRender(
y,X,Z,ie,q,he)}function Ls(C,X,Z){X.isScene!==!0&&(X=U);let ie=J.get(C),q=g.state.lights,he=g.state.shadowsArray,ye=q.state.version,Te=Ae.getParameters(
C,q.state,he,X,Z),Re=Ae.getProgramCacheKey(Te),Oe=ie.programs;ie.environment=C.isMeshStandardMaterial?X.environment:null,ie.fog=X.fog,ie.envMap=(C.isMeshStandardMaterial?
ae:_e).get(C.envMap||ie.environment),ie.envMapRotation=ie.environment!==null&&C.envMap===null?X.environmentRotation:C.envMapRotation,Oe===void 0&&(C.addEventListener(
"dispose",mh),Oe=new Map,ie.programs=Oe);let Be=Oe.get(Re);if(Be!==void 0){if(ie.currentProgram===Be&&ie.lightsStateVersion===ye)return Sh(C,Te),Be}else
Te.uniforms=Ae.getUniforms(C),C.onBeforeCompile(Te,y),Be=Ae.acquireProgram(Te,Re),Oe.set(Re,Be),ie.uniforms=Te.uniforms;let Ie=ie.uniforms;return(C.isShaderMaterial||
C.isRawShaderMaterial)&&C.clipping!==!0||(Ie.clippingPlanes=Le.uniform),Sh(C,Te),ie.needsLights=(function(Xe){return Xe.isMeshLambertMaterial||Xe.isMeshToonMaterial||
Xe.isMeshPhongMaterial||Xe.isMeshStandardMaterial||Xe.isShadowMaterial||Xe.isShaderMaterial&&Xe.lights===!0})(C),ie.lightsStateVersion=ye,ie.needsLights&&
(Ie.ambientLightColor.value=q.state.ambient,Ie.lightProbe.value=q.state.probe,Ie.directionalLights.value=q.state.directional,Ie.directionalLightShadows.
value=q.state.directionalShadow,Ie.spotLights.value=q.state.spot,Ie.spotLightShadows.value=q.state.spotShadow,Ie.rectAreaLights.value=q.state.rectArea,
Ie.ltc_1.value=q.state.rectAreaLTC1,Ie.ltc_2.value=q.state.rectAreaLTC2,Ie.pointLights.value=q.state.point,Ie.pointLightShadows.value=q.state.pointShadow,
Ie.hemisphereLights.value=q.state.hemi,Ie.directionalShadowMap.value=q.state.directionalShadowMap,Ie.directionalShadowMatrix.value=q.state.directionalShadowMatrix,
Ie.spotShadowMap.value=q.state.spotShadowMap,Ie.spotLightMatrix.value=q.state.spotLightMatrix,Ie.spotLightMap.value=q.state.spotLightMap,Ie.pointShadowMap.
value=q.state.pointShadowMap,Ie.pointShadowMatrix.value=q.state.pointShadowMatrix),ie.currentProgram=Be,ie.uniformsList=null,Be}function bh(C){if(C.uniformsList===
null){let X=C.currentProgram.getUniforms();C.uniformsList=Mr.seqWithValue(X.seq,C.uniforms)}return C.uniformsList}function Sh(C,X){let Z=J.get(C);Z.outputColorSpace=
X.outputColorSpace,Z.batching=X.batching,Z.batchingColor=X.batchingColor,Z.instancing=X.instancing,Z.instancingColor=X.instancingColor,Z.instancingMorph=
X.instancingMorph,Z.skinning=X.skinning,Z.morphTargets=X.morphTargets,Z.morphNormals=X.morphNormals,Z.morphColors=X.morphColors,Z.morphTargetsCount=X.
morphTargetsCount,Z.numClippingPlanes=X.numClippingPlanes,Z.numIntersection=X.numClipIntersection,Z.vertexAlphas=X.vertexAlphas,Z.vertexTangents=X.vertexTangents,
Z.toneMapping=X.toneMapping}wi.setAnimationLoop((function(C){po&&po(C)})),typeof self<"u"&&wi.setContext(self),this.setAnimationLoop=function(C){po=C,
Rt.setAnimationLoop(C),C===null?wi.stop():wi.start()},Rt.addEventListener("sessionstart",vh),Rt.addEventListener("sessionend",_h),this.render=function(C,X){
if(X!==void 0&&X.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(b===!0)return;if(C.
matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),Rt.enabled===!0&&Rt.isPresenting===
!0&&(Rt.cameraAutoUpdate===!0&&Rt.updateCamera(X),X=Rt.getCamera()),C.isScene===!0&&C.onBeforeRender(y,C,X,L),g=ke.get(C,x.length),g.init(X),x.push(g),
E.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),ce.setFromProjectionMatrix(E),w=this.localClippingEnabled,oe=Le.init(this.clippingPlanes,w),
f=pe.get(C,_.length),f.init(),_.push(f),Rt.enabled===!0&&Rt.isPresenting===!0){let he=y.xr.getDepthSensingMesh();he!==null&&fo(he,X,-1/0,y.sortObjects)}
fo(C,X,0,y.sortObjects),f.finish(),y.sortObjects===!0&&f.sort(fe,ve),S=Rt.enabled===!1||Rt.isPresenting===!1||Rt.hasDepthSensing()===!1,S&&Ue.addToRenderList(
f,C),this.info.render.frame++,oe===!0&&Le.beginShadows();let Z=g.state.shadowsArray;le.render(Z,C,X),oe===!0&&Le.endShadows(),this.info.autoReset===!0&&
this.info.reset();let ie=f.opaque,q=f.transmissive;if(g.setupLights(),X.isArrayCamera){let he=X.cameras;if(q.length>0)for(let ye=0,Te=he.length;ye<Te;ye++)
yh(ie,q,C,he[ye]);S&&Ue.render(C);for(let ye=0,Te=he.length;ye<Te;ye++){let Re=he[ye];xh(f,C,Re,Re.viewport)}}else q.length>0&&yh(ie,q,C,X),S&&Ue.render(
C),xh(f,C,X);L!==null&&(se.updateMultisampleRenderTarget(L),se.updateRenderTargetMipmap(L)),C.isScene===!0&&C.onAfterRender(y,C,X),Kt.resetDefaultState(),
N=-1,B=null,x.pop(),x.length>0?(g=x[x.length-1],oe===!0&&Le.setGlobalState(y.clippingPlanes,g.state.camera)):g=null,_.pop(),f=_.length>0?_[_.length-1]:
null},this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=
function(C,X,Z){J.get(C.texture).__webglTexture=X,J.get(C.depthTexture).__webglTexture=Z;let ie=J.get(C);ie.__hasExternalTextures=!0,ie.__autoAllocateDepthBuffer=
Z===void 0,ie.__autoAllocateDepthBuffer||F.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture ext\
ension was disabled because an external texture was provided"),ie.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,X){let Z=J.get(
C);Z.__webglFramebuffer=X,Z.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(C,X=0,Z=0){L=C,M=X,A=Z;let ie=!0,q=null,he=!1,ye=!1;if(C){
let Te=J.get(C);if(Te.__useDefaultFramebuffer!==void 0)G.bindFramebuffer(W.FRAMEBUFFER,null),ie=!1;else if(Te.__webglFramebuffer===void 0)se.setupRenderTarget(
C);else if(Te.__hasExternalTextures)se.rebindTextures(C,J.get(C.texture).__webglTexture,J.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let Be=C.
depthTexture;if(Te.__boundDepthTexture!==Be){if(Be!==null&&J.has(Be)&&(C.width!==Be.image.width||C.height!==Be.image.height))throw new Error("WebGLRen\
derTarget: Attached DepthTexture is initialized to the incorrect size.");se.setupDepthRenderbuffer(C)}}let Re=C.texture;(Re.isData3DTexture||Re.isDataArrayTexture||
Re.isCompressedArrayTexture)&&(ye=!0);let Oe=J.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(q=Array.isArray(Oe[X])?Oe[X][Z]:Oe[X],he=!0):q=C.samples>
0&&se.useMultisampledRTT(C)===!1?J.get(C).__webglMultisampledFramebuffer:Array.isArray(Oe)?Oe[Z]:Oe,z.copy(C.viewport),O.copy(C.scissor),k=C.scissorTest}else
z.copy(ee).multiplyScalar($).floor(),O.copy(H).multiplyScalar($).floor(),k=K;if(G.bindFramebuffer(W.FRAMEBUFFER,q)&&ie&&G.drawBuffers(C,q),G.viewport(
z),G.scissor(O),G.setScissorTest(k),he){let Te=J.get(C.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+
X,Te.__webglTexture,Z)}else if(ye){let Te=J.get(C.texture),Re=X||0;W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,Te.__webglTexture,Z||0,
Re)}N=-1},this.readRenderTargetPixels=function(C,X,Z,ie,q,he,ye){if(!C||!C.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRend\
erTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Te=J.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&ye!==void 0&&(Te=Te[ye]),
Te){G.bindFramebuffer(W.FRAMEBUFFER,Te);try{let Re=C.texture,Oe=Re.format,Be=Re.type;if(!ne.textureFormatReadable(Oe))return void console.error("THREE\
.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(!ne.textureTypeReadable(Be))return void console.
error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");X>=0&&X<=C.width-ie&&Z>=0&&
Z<=C.height-q&&W.readPixels(X,Z,ie,q,Wt.convert(Oe),Wt.convert(Be),he)}finally{let Re=L!==null?J.get(L).__webglFramebuffer:null;G.bindFramebuffer(W.FRAMEBUFFER,
Re)}}},this.readRenderTargetPixelsAsync=async function(C,X,Z,ie,q,he,ye){if(!C||!C.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRender\
TargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Te=J.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&ye!==void 0&&(Te=Te[ye]),
Te){let Re=C.texture,Oe=Re.format,Be=Re.type;if(!ne.textureFormatReadable(Oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: render\
Target is not in RGBA or implementation defined format.");if(!ne.textureTypeReadable(Be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAs\
ync: renderTarget is not in UnsignedByteType or implementation defined type.");if(X>=0&&X<=C.width-ie&&Z>=0&&Z<=C.height-q){G.bindFramebuffer(W.FRAMEBUFFER,
Te);let Ie=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,Ie),W.bufferData(W.PIXEL_PACK_BUFFER,he.byteLength,W.STREAM_READ),W.readPixels(X,Z,ie,q,Wt.
convert(Oe),Wt.convert(Be),0);let Xe=L!==null?J.get(L).__webglFramebuffer:null;G.bindFramebuffer(W.FRAMEBUFFER,Xe);let ft=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,
0);return W.flush(),await(function(rt,Tt,ot){return new Promise((function(Ye,kt){setTimeout((function Dt(){switch(rt.clientWaitSync(Tt,rt.SYNC_FLUSH_COMMANDS_BIT,
0)){case rt.WAIT_FAILED:kt();break;case rt.TIMEOUT_EXPIRED:setTimeout(Dt,ot);break;default:Ye()}}),ot)}))})(W,ft,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,Ie),
W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,he),W.deleteBuffer(Ie),W.deleteSync(ft),he}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: \
requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,X=null,Z=0){C.isTexture!==!0&&(as("WebGLRenderer: copyFramebuffer\
ToTexture function signature has changed."),X=arguments[0]||null,C=arguments[1]);let ie=Math.pow(2,-Z),q=Math.floor(C.image.width*ie),he=Math.floor(C.
image.height*ie),ye=X!==null?X.x:0,Te=X!==null?X.y:0;se.setTexture2D(C,0),W.copyTexSubImage2D(W.TEXTURE_2D,Z,0,0,ye,Te,q,he),G.unbindTexture()},this.copyTextureToTexture=
function(C,X,Z=null,ie=null,q=0){let he,ye,Te,Re,Oe,Be,Ie,Xe,ft;C.isTexture!==!0&&(as("WebGLRenderer: copyTextureToTexture function signature has chan\
ged."),ie=arguments[0]||null,C=arguments[1],X=arguments[2],q=arguments[3]||0,Z=null);let rt=C.isCompressedTexture?C.mipmaps[q]:C.image;Z!==null?(he=Z.
max.x-Z.min.x,ye=Z.max.y-Z.min.y,Te=Z.isBox3?Z.max.z-Z.min.z:1,Re=Z.min.x,Oe=Z.min.y,Be=Z.isBox3?Z.min.z:0):(he=rt.width,ye=rt.height,Te=rt.depth||1,Re=
0,Oe=0,Be=0),ie!==null?(Ie=ie.x,Xe=ie.y,ft=ie.z):(Ie=0,Xe=0,ft=0);let Tt=Wt.convert(X.format),ot=Wt.convert(X.type),Ye;X.isData3DTexture?(se.setTexture3D(
X,0),Ye=W.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(se.setTexture2DArray(X,0),Ye=W.TEXTURE_2D_ARRAY):(se.setTexture2D(X,0),Ye=W.TEXTURE_2D),
W.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,X.flipY),W.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),W.pixelStorei(W.UNPACK_ALIGNMENT,X.unpackAlignment);
let kt=W.getParameter(W.UNPACK_ROW_LENGTH),Dt=W.getParameter(W.UNPACK_IMAGE_HEIGHT),Ve=W.getParameter(W.UNPACK_SKIP_PIXELS),Ne=W.getParameter(W.UNPACK_SKIP_ROWS),
un=W.getParameter(W.UNPACK_SKIP_IMAGES);W.pixelStorei(W.UNPACK_ROW_LENGTH,rt.width),W.pixelStorei(W.UNPACK_IMAGE_HEIGHT,rt.height),W.pixelStorei(W.UNPACK_SKIP_PIXELS,
Re),W.pixelStorei(W.UNPACK_SKIP_ROWS,Oe),W.pixelStorei(W.UNPACK_SKIP_IMAGES,Be);let mo=C.isDataArrayTexture||C.isData3DTexture,qr=X.isDataArrayTexture||
X.isData3DTexture;if(C.isRenderTargetTexture||C.isDepthTexture){let $i=J.get(C),go=J.get(X),vo=J.get($i.__renderTarget),_o=J.get(go.__renderTarget);G.
bindFramebuffer(W.READ_FRAMEBUFFER,vo.__webglFramebuffer),G.bindFramebuffer(W.DRAW_FRAMEBUFFER,_o.__webglFramebuffer);for(let oi=0;oi<Te;oi++)mo&&W.framebufferTextureLayer(
W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,J.get(C).__webglTexture,q,Be+oi),C.isDepthTexture?(qr&&W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,
J.get(X).__webglTexture,q,ft+oi),W.blitFramebuffer(Re,Oe,he,ye,Ie,Xe,he,ye,W.DEPTH_BUFFER_BIT,W.NEAREST)):qr?W.copyTexSubImage3D(Ye,q,Ie,Xe,ft+oi,Re,Oe,
he,ye):W.copyTexSubImage2D(Ye,q,Ie,Xe,ft+oi,Re,Oe,he,ye);G.bindFramebuffer(W.READ_FRAMEBUFFER,null),G.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else qr?
C.isDataTexture||C.isData3DTexture?W.texSubImage3D(Ye,q,Ie,Xe,ft,he,ye,Te,Tt,ot,rt.data):X.isCompressedArrayTexture?W.compressedTexSubImage3D(Ye,q,Ie,
Xe,ft,he,ye,Te,Tt,rt.data):W.texSubImage3D(Ye,q,Ie,Xe,ft,he,ye,Te,Tt,ot,rt):C.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,q,Ie,Xe,he,ye,Tt,ot,rt.data):
C.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,q,Ie,Xe,rt.width,rt.height,Tt,rt.data):W.texSubImage2D(W.TEXTURE_2D,q,Ie,Xe,he,ye,Tt,ot,rt);
W.pixelStorei(W.UNPACK_ROW_LENGTH,kt),W.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Dt),W.pixelStorei(W.UNPACK_SKIP_PIXELS,Ve),W.pixelStorei(W.UNPACK_SKIP_ROWS,
Ne),W.pixelStorei(W.UNPACK_SKIP_IMAGES,un),q===0&&X.generateMipmaps&&W.generateMipmap(Ye),G.unbindTexture()},this.copyTextureToTexture3D=function(C,X,Z=null,ie=null,q=0){
return C.isTexture!==!0&&(as("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Z=arguments[0]||null,ie=arguments[1]||null,C=arguments[2],
X=arguments[3],q=arguments[4]||0),as('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(
C,X,Z,ie,q)},this.initRenderTarget=function(C){J.get(C).__webglFramebuffer===void 0&&se.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?
se.setTextureCube(C,0):C.isData3DTexture?se.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?se.setTexture2DArray(C,0):se.setTexture2D(
C,0),G.unbindTexture()},this.resetState=function(){M=0,A=0,L=null,G.reset(),Kt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(
new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Er}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){
this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=Je._getDrawingBufferColorSpace(e),t.unpackColorSpace=Je._getUnpackColorSpace()}};var Ca=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new xe(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,
this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},fs=class extends Lt{constructor(){super(),
this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.
backgroundRotation=new yt,this.environmentIntensity=1,this.environmentRotation=new yt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.
dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.
environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.
backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.
copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){
let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),
this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.
environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},
Ql=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Nl,this.updateRanges=[],
this.version=0,this.uuid=ei()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.
updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=
e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[n+
r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.
array.buffer._uuid=ei()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.
array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.
onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ei()),
e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.
uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Vt=new R,Ra=class i{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=
!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){
this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix4(e),this.setXYZ(t,Vt.x,Vt.
y,Vt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyNormalMatrix(e),this.setXYZ(t,Vt.x,Vt.
y,Vt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.transformDirection(e),this.setXYZ(t,Vt.x,
Vt.y,Vt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Un(n,this.array)),n}setComponent(e,t,n){
return this.normalized&&(n=nt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=nt(t,this.array)),
this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=nt(t,this.array)),this.data.array[e*this.data.stride+this.
offset+1]=t,this}setZ(e,t){return this.normalized&&(t=nt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.
normalized&&(t=nt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];
return this.normalized&&(t=Un(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Un(t,this.array)),
t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Un(t,this.array)),t}getW(e){let t=this.data.array[e*this.
data.stride+this.offset+3];return this.normalized&&(t=Un(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=nt(
t,this.array),n=nt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&
(t=nt(t,this.array),n=nt(n,this.array),r=nt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,s){
return e=e*this.data.stride+this.offset,this.normalized&&(t=nt(t,this.array),n=nt(n,this.array),r=nt(r,this.array),s=nt(s,this.array)),this.data.array[e+
0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.c\
lone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.
offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new lt(new this.array.constructor(t),this.itemSize,this.normalized)}return e.
interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.
clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.Interleave\
dBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*
this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,
array:t,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.
interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,
normalized:this.normalized}}},Fi=class extends vi{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=
new xe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.
copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,
this}},dr,ts=new R,pr=new R,fr=new R,mr=new re,ns=new re,Qu=new we,ea=new R,is=new R,ta=new R,bu=new re,Jo=new re,Su=new re,Lr=class extends Lt{constructor(e=new Fi){
if(super(),this.isSprite=!0,this.type="Sprite",dr===void 0){dr=new Ge;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ql(
t,5);dr.setIndex([0,1,2,0,2,3]),dr.setAttribute("position",new Ra(n,3,0,!1)),dr.setAttribute("uv",new Ra(n,2,3,!1))}this.geometry=dr,this.material=e,this.
center=new re(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites\
.'),pr.setFromMatrixScale(this.matrixWorld),Qu.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),
fr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&pr.multiplyScalar(-fr.z);let n=this.material.
rotation,r,s;n!==0&&(s=Math.cos(n),r=Math.sin(n));let a=this.center;na(ea.set(-.5,-.5,0),fr,a,pr,r,s),na(is.set(.5,-.5,0),fr,a,pr,r,s),na(ta.set(.5,.5,
0),fr,a,pr,r,s),bu.set(0,0),Jo.set(1,0),Su.set(1,1);let o=e.ray.intersectTriangle(ea,is,ta,!1,ts);if(o===null&&(na(is.set(-.5,.5,0),fr,a,pr,r,s),Jo.set(
0,1),o=e.ray.intersectTriangle(ea,ta,is,!1,ts),o===null))return;let c=e.ray.origin.distanceTo(ts);c<e.near||c>e.far||t.push({distance:c,point:ts.clone(),
uv:Qn.getInterpolation(ts,ea,is,ta,bu,Jo,Su,new re),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),
this.material=e.material,this}};function na(i,e,t,n,r,s){mr.subVectors(i,t).addScalar(.5).multiply(n),r!==void 0?(ns.x=s*mr.x-r*mr.y,ns.y=r*mr.x+s*mr.
y):ns.copy(mr),i.copy(e),i.x+=ns.x,i.y+=ns.y,i.applyMatrix4(Qu)}var qg=new R,Yg=new R;var Zg=new R,Jg=new st,Kg=new st,$g=new R,Qg=new we,e0=new R,t0=new yn,n0=new we,i0=new Ar;var ec=class extends Xt{constructor(e=null,t=1,n=1,r,s,a,o,c,l=1003,h=1003,p,u){super(null,a,o,c,l,h,r,s,p,u),this.isDataTexture=!0,this.image={data:e,
width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},r0=new we,s0=new we;var Pa=class extends lt{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.
meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,
e}},gr=new we,Tu=new we,ia=[],wu=new xn,Em=new we,rs=new Pe,ss=new yn,ni=class extends Pe{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=
new Pa(new Float32Array(16*n),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<
n;r++)this.setMatrixAt(r,Em)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new xn),e.boundingBox===
null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,gr),wu.copy(e.boundingBox).applyMatrix4(gr),this.boundingBox.
union(wu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new yn),e.boundingSphere===null&&e.
computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,gr),ss.copy(e.boundingSphere).applyMatrix4(gr),this.boundingSphere.
union(ss)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),
e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),
e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){
t.fromArray(this.instanceMatrix.array,16*e)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=e*(n.length+1)+1;for(let a=0;a<
n.length;a++)n[a]=r[s+a]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(rs.geometry=this.geometry,rs.material=this.material,rs.material!==void 0&&
(this.boundingSphere===null&&this.computeBoundingSphere(),ss.copy(this.boundingSphere),ss.applyMatrix4(n),e.ray.intersectsSphere(ss)!==!1))for(let s=0;s<
r;s++){this.getMatrixAt(s,gr),Tu.multiplyMatrices(n,gr),rs.matrixWorld=Tu,rs.raycast(e,ia);for(let a=0,o=ia.length;a<o;a++){let c=ia[a];c.instanceId=s,
c.object=this,t.push(c)}ia.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Pa(new Float32Array(3*this.instanceMatrix.count).
fill(1),3)),t.toArray(this.instanceColor.array,3*e)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,16*e)}setMorphAt(e,t){let n=t.morphTargetInfluences,
r=n.length+1;this.morphTexture===null&&(this.morphTexture=new ec(new Float32Array(r*this.count),r,this.count,Lc,Dn));let s=this.morphTexture.source.data.
data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=r*e;s[c]=o,s.set(n,c+1)}updateMorphTargets(){}dispose(){return this.
dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var tc=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,r){let s=this.pool,a=this.list;this.index>=s.length&&s.push({start:-1,count:-1,
z:-1,index:-1});let o=s[this.index];a.push(o),this.index++,o.start=e,o.count=t,o.z=n,o.index=r}reset(){this.list.length=0,this.index=0}},a0=new we,o0=new xe(
1,1,1),l0=new Rr,c0=new xn,h0=new yn,u0=new R,d0=new R,p0=new R,f0=new tc,m0=new Pe;var g0=new R,v0=new R,_0=new we,x0=new Ar,y0=new yn,M0=new R,b0=new R;var S0=new R,T0=new R;var w0=new we,E0=new Ar,A0=new yn,C0=new R;var Ia=class extends Xt{constructor(e,t,n,r,s,a,o,c,l){super(e,t,n,r,s,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},ln=class{constructor(){this.
type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(
e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=
e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&
this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=
e;a++)n=this.getPoint(a/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){
let n=this.getLengths(),r=0,s=n.length,a;a=t||e*n[s-1];let o,c=0,l=s-1;for(;c<=l;)if(r=Math.floor(c+(l-c)/2),o=n[r]-a,o<0)c=r+1;else{if(!(o>0)){l=r;break}
l=r-1}if(r=l,n[r]===a)return r/(s-1);let h=n[r];return(r+(a-h)/(n[r+1]-h))/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.
getPoint(r),o=this.getPoint(s),c=t||(a.isVector2?new re:new R);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.
getTangent(n,t)}computeFrenetFrames(e,t){let n=new R,r=[],s=[],a=[],o=new R,c=new we;for(let d=0;d<=e;d++){let m=d/e;r[d]=this.getTangentAt(m,new R)}s[0]=
new R,a[0]=new R;let l=Number.MAX_VALUE,h=Math.abs(r[0].x),p=Math.abs(r[0].y),u=Math.abs(r[0].z);h<=l&&(l=h,n.set(1,0,0)),p<=l&&(l=p,n.set(0,1,0)),u<=
l&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),
a[d]=a[d-1].clone(),o.crossVectors(r[d-1],r[d]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(It(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(
c.makeRotationAxis(o,m))}a[d].crossVectors(r[d],s[d])}if(t===!0){let d=Math.acos(It(s[0].dot(s[e]),-1,1));d/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&
(d=-d);for(let m=1;m<=e;m++)s[m].applyMatrix4(c.makeRotationAxis(r[m],d*m)),a[m].crossVectors(r[m],s[m])}return{tangents:r,normals:s,binormals:a}}clone(){
return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"\
Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.
arcLengthDivisions,this}},ms=class extends ln{constructor(e=0,t=0,n=1,r=1,s=0,a=2*Math.PI,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseC\
urve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new re){let n=t,
r=2*Math.PI,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(s=a?0:r),this.aClockwise!==
!0||a||(s===r?s=-r:s-=r);let o=this.aStartAngle+e*s,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.
cos(this.aRotation),p=Math.sin(this.aRotation),u=c-this.aX,d=l-this.aY;c=u*h-d*p+this.aX,l=u*p+d*h+this.aY}return n.set(c,l)}copy(e){return super.copy(
e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.
aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,
e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(
e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.
aClockwise,this.aRotation=e.aRotation,this}},nc=class extends ms{constructor(e,t,n,r,s,a){super(e,t,n,n,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};
function Oc(){let i=0,e=0,t=0,n=0;function r(s,a,o,c){i=s,e=o,t=-3*s+3*a-2*o-c,n=2*s-2*a+o+c}return{initCatmullRom:function(s,a,o,c,l){r(a,o,l*(o-s),l*
(c-a))},initNonuniformCatmullRom:function(s,a,o,c,l,h,p){let u=(a-s)/l-(o-s)/(l+h)+(o-a)/h,d=(o-a)/h-(c-a)/(h+p)+(c-o)/p;u*=h,d*=h,r(a,o,u,d)},calc:function(s){
let a=s*s;return i+e*s+t*a+n*(a*s)}}}var ra=new R,Ko=new Oc,$o=new Oc,Qo=new Oc,ic=class extends ln{constructor(e=[],t=!1,n="centripetal",r=.5){super(),
this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new R){let n=t,r=this.
points,s=r.length,a=(s-(this.closed?0:1))*e,o,c,l=Math.floor(a),h=a-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/s)+1)*s:h===0&&l===s-1&&(l=s-2,h=1),
this.closed||l>0?o=r[(l-1)%s]:(ra.subVectors(r[0],r[1]).add(r[0]),o=ra);let p=r[l%s],u=r[(l+1)%s];if(this.closed||l+2<s?c=r[(l+2)%s]:(ra.subVectors(r[s-
1],r[s-2]).add(r[s-1]),c=ra),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(o.distanceToSquared(
p),d),v=Math.pow(p.distanceToSquared(u),d),f=Math.pow(u.distanceToSquared(c),d);v<1e-4&&(v=1),m<1e-4&&(m=v),f<1e-4&&(f=v),Ko.initNonuniformCatmullRom(
o.x,p.x,u.x,c.x,m,v,f),$o.initNonuniformCatmullRom(o.y,p.y,u.y,c.y,m,v,f),Qo.initNonuniformCatmullRom(o.z,p.z,u.z,c.z,m,v,f)}else this.curveType==="ca\
tmullrom"&&(Ko.initCatmullRom(o.x,p.x,u.x,c.x,this.tension),$o.initCatmullRom(o.y,p.y,u.y,c.y,this.tension),Qo.initCatmullRom(o.z,p.z,u.z,c.z,this.tension));
return n.set(Ko.calc(h),$o.calc(h),Qo.calc(h)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.
push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,
n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,
e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new R().fromArray(r))}return this.
closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Eu(i,e,t,n,r){let s=.5*(n-e),a=.5*(r-t),o=i*i;return(2*t-2*n+s+a)*(i*
o)+(-3*t+3*n-2*s-a)*o+s*i+t}function ls(i,e,t,n){return(function(r,s){let a=1-r;return a*a*s})(i,e)+(function(r,s){return 2*(1-r)*r*s})(i,t)+(function(r,s){
return r*r*s})(i,n)}function cs(i,e,t,n,r){return(function(s,a){let o=1-s;return o*o*o*a})(i,e)+(function(s,a){let o=1-s;return 3*o*o*s*a})(i,t)+(function(s,a){
return 3*(1-s)*s*s*a})(i,n)+(function(s,a){return s*s*s*a})(i,r)}var La=class extends ln{constructor(e=new re,t=new re,n=new re,r=new re){super(),this.
isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new re){let n=t,r=this.v0,s=this.v1,a=this.v2,
o=this.v3;return n.set(cs(e,r.x,s.x,a.x,o.x),cs(e,r.y,s.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(
e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),
e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},rc=class extends ln{constructor(e=new R,t=new R,n=new R,r=new R){
super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new R){let n=t,r=this.v0,s=this.
v1,a=this.v2,o=this.v3;return n.set(cs(e,r.x,s.x,a.x,o.x),cs(e,r.y,s.y,a.y,o.y),cs(e,r.z,s.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),
this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=
this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),
this.v3.fromArray(e.v3),this}},Ua=class extends ln{constructor(e=new re,t=new re){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=
t}getPoint(e,t=new re){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.
getPoint(e,t)}getTangent(e,t=new re){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.
copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.
fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},sc=class extends ln{constructor(e=new R,t=new R){super(),this.isLineCurve3=!0,this.
type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new R){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.
v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new R){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.
getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.
v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Da=class extends ln{constructor(e=new re,t=new re,n=new re){
super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new re){let n=t,r=this.v0,s=this.v1,
a=this.v2;return n.set(ls(e,r.x,s.x,a.x),ls(e,r.y,s.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){
let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(
e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Na=class extends ln{constructor(e=new R,t=new R,n=new R){super(),this.isQuadraticBezierCurve3=
!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new R){let n=t,r=this.v0,s=this.v1,a=this.v2;return n.set(ls(e,r.x,s.x,
a.x),ls(e,r.y,s.y,a.y),ls(e,r.z,s.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.
toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.
v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},za=class extends ln{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=
e}getPoint(e,t=new re){let n=t,r=this.points,s=(r.length-1)*e,a=Math.floor(s),o=s-a,c=r[a===0?a:a-1],l=r[a],h=r[a>r.length-2?r.length-1:a+1],p=r[a>r.length-
3?r.length-1:a+2];return n.set(Eu(o,c.x,l.x,h.x,p.x),Eu(o,c.y,l.y,h.y,p.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){
let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.
points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.
points.push(new re().fromArray(r))}return this}},Oa=Object.freeze({__proto__:null,ArcCurve:nc,CatmullRomCurve3:ic,CubicBezierCurve:La,CubicBezierCurve3:rc,
EllipseCurve:ms,LineCurve:Ua,LineCurve3:sc,QuadraticBezierCurve:Da,QuadraticBezierCurve3:Na,SplineCurve:za}),ac=class extends ln{constructor(){super(),
this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.
length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Oa[n](t,e))}return this}getPoint(e,t){let n=e*
this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let a=r[s]-n,o=this.curves[s],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(
l,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.
getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,
r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)
t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,s=this.curves;r<s.length;r++){let a=s[r],o=a.isEllipseCurve?
2*e:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(
h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<
n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.
curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=
e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new Oa[r.type]().fromJSON(r))}return this}},gs=class extends ac{constructor(e){
super(),this.type="Path",this.currentPoint=new re,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)
this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ua(this.currentPoint.clone(),new re(e,
t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let s=new Da(this.currentPoint.clone(),new re(e,t),new re(n,r));
return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,a){let o=new La(this.currentPoint.clone(),new re(e,t),new re(n,r),new re(
s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new za(t);return this.curves.
push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,r,s,a),
this}absarc(e,t,n,r,s,a){return this.absellipse(e,t,n,n,r,s,a),this}ellipse(e,t,n,r,s,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.
absellipse(e+l,t+h,n,r,s,a,o,c),this}absellipse(e,t,n,r,s,a,o,c){let l=new ms(e,t,n,r,s,a,o,c);if(this.curves.length>0){let p=l.getPoint(0);p.equals(this.
currentPoint)||this.lineTo(p.x,p.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.
copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.
currentPoint.fromArray(e.currentPoint),this}},cn=class i extends Ge{constructor(e=[new re(0,-.5),new re(.5,0),new re(0,.5)],t=12,n=0,r=2*Math.PI){super(),
this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=It(r,0,2*Math.PI);let s=[],a=[],o=[],c=[],l=[],
h=1/t,p=new R,u=new re,d=new R,m=new R,v=new R,f=0,g=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:f=e[_+1].x-e[_].x,g=e[_+1].y-e[_].y,d.x=1*g,d.y=
-f,d.z=0*g,v.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:c.push(v.x,v.y,v.z);break;default:f=e[_+1].x-e[_].x,g=e[_+1].y-e[_].y,d.x=
1*g,d.y=-f,d.z=0*g,m.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),c.push(d.x,d.y,d.z),v.copy(m)}for(let _=0;_<=t;_++){let x=n+_*h*r,y=Math.sin(x),
b=Math.cos(x);for(let M=0;M<=e.length-1;M++){p.x=e[M].x*y,p.y=e[M].y,p.z=e[M].x*b,a.push(p.x,p.y,p.z),u.x=_/t,u.y=M/(e.length-1),o.push(u.x,u.y);let A=c[3*
M+0]*y,L=c[3*M+1],N=c[3*M+0]*b;l.push(A,L,N)}}for(let _=0;_<t;_++)for(let x=0;x<e.length-1;x++){let y=x+_*e.length,b=y,M=y+e.length,A=y+e.length+1,L=y+
1;s.push(b,M,L),s.push(A,L,M)}this.setIndex(s),this.setAttribute("position",new be(a,3)),this.setAttribute("uv",new be(o,2)),this.setAttribute("normal",
new be(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,
e.phiLength)}},ki=class i extends cn{constructor(e=1,t=1,n=4,r=8){let s=new gs;s.absarc(0,-t/2,e,1.5*Math.PI,0),s.absarc(0,t/2,e,0,.5*Math.PI),super(s.
getPoints(n),r),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:r}}static fromJSON(e){return new i(e.radius,
e.length,e.capSegments,e.radialSegments)}},Mn=class i extends Ge{constructor(e=1,t=32,n=0,r=2*Math.PI){super(),this.type="CircleGeometry",this.parameters=
{radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let s=[],a=[],o=[],c=[],l=new R,h=new re;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let p=0,
u=3;p<=t;p++,u+=3){let d=n+p/t*r;l.x=e*Math.cos(d),l.y=e*Math.sin(d),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[u]/e+1)/2,h.y=(a[u+1]/e+1)/2,c.push(h.x,
h.y)}for(let p=1;p<=t;p++)s.push(p,p+1,0);this.setIndex(s),this.setAttribute("position",new be(a,3)),this.setAttribute("normal",new be(o,3)),this.setAttribute(
"uv",new be(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,
e.thetaStart,e.thetaLength)}},Ct=class i extends Ge{constructor(e=1,t=1,n=1,r=32,s=1,a=!1,o=0,c=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters=
{radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:c};let l=this;r=Math.floor(r),s=Math.floor(
s);let h=[],p=[],u=[],d=[],m=0,v=[],f=n/2,g=0;function _(x){let y=m,b=new re,M=new R,A=0,L=x===!0?e:t,N=x===!0?1:-1;for(let z=1;z<=r;z++)p.push(0,f*N,
0),u.push(0,N,0),d.push(.5,.5),m++;let B=m;for(let z=0;z<=r;z++){let O=z/r*c+o,k=Math.cos(O),V=Math.sin(O);M.x=L*V,M.y=f*N,M.z=L*k,p.push(M.x,M.y,M.z),
u.push(0,N,0),b.x=.5*k+.5,b.y=.5*V*N+.5,d.push(b.x,b.y),m++}for(let z=0;z<r;z++){let O=y+z,k=B+z;x===!0?h.push(k,k+1,O):h.push(k+1,k,O),A+=3}l.addGroup(
g,A,x===!0?1:2),g+=A}(function(){let x=new R,y=new R,b=0,M=(t-e)/n;for(let A=0;A<=s;A++){let L=[],N=A/s,B=N*(t-e)+e;for(let z=0;z<=r;z++){let O=z/r,k=O*
c+o,V=Math.sin(k),Y=Math.cos(k);y.x=B*V,y.y=-N*n+f,y.z=B*Y,p.push(y.x,y.y,y.z),x.set(V,M,Y).normalize(),u.push(x.x,x.y,x.z),d.push(O,1-N),L.push(m++)}
v.push(L)}for(let A=0;A<r;A++)for(let L=0;L<s;L++){let N=v[L][A],B=v[L+1][A],z=v[L+1][A+1],O=v[L][A+1];(e>0||L!==0)&&(h.push(N,B,O),b+=3),(t>0||L!==s-
1)&&(h.push(B,z,O),b+=3)}l.addGroup(g,b,0),g+=b})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new be(p,3)),this.setAttribute(
"normal",new be(u,3)),this.setAttribute("uv",new be(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){
return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Vi=class i extends Ct{constructor(e=1,t=1,n=32,r=1,s=!1,a=0,o=2*
Math.PI){super(0,e,t,n,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:s,thetaStart:a,
thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Gi=class i extends Ge{constructor(e=[],t=[],n=1,r=0){
super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};let s=[],a=[];function o(u,d,m,v){let f=v+1,g=[];for(let _=0;_<=
f;_++){g[_]=[];let x=u.clone().lerp(m,_/f),y=d.clone().lerp(m,_/f),b=f-_;for(let M=0;M<=b;M++)g[_][M]=M===0&&_===f?x:x.clone().lerp(y,M/b)}for(let _=0;_<
f;_++)for(let x=0;x<2*(f-_)-1;x++){let y=Math.floor(x/2);x%2==0?(c(g[_][y+1]),c(g[_+1][y]),c(g[_][y])):(c(g[_][y+1]),c(g[_+1][y+1]),c(g[_+1][y]))}}function c(u){
s.push(u.x,u.y,u.z)}function l(u,d){let m=3*u;d.x=e[m+0],d.y=e[m+1],d.z=e[m+2]}function h(u,d,m,v){v<0&&u.x===1&&(a[d]=u.x-1),m.x===0&&m.z===0&&(a[d]=
v/2/Math.PI+.5)}function p(u){return Math.atan2(u.z,-u.x)}(function(u){let d=new R,m=new R,v=new R;for(let f=0;f<t.length;f+=3)l(t[f+0],d),l(t[f+1],m),
l(t[f+2],v),o(d,m,v,u)})(r),(function(u){let d=new R;for(let m=0;m<s.length;m+=3)d.x=s[m+0],d.y=s[m+1],d.z=s[m+2],d.normalize().multiplyScalar(u),s[m+
0]=d.x,s[m+1]=d.y,s[m+2]=d.z})(n),(function(){let u=new R;for(let m=0;m<s.length;m+=3){u.x=s[m+0],u.y=s[m+1],u.z=s[m+2];let v=p(u)/2/Math.PI+.5,f=(d=u,
Math.atan2(-d.y,Math.sqrt(d.x*d.x+d.z*d.z))/Math.PI+.5);a.push(v,1-f)}var d;(function(){let m=new R,v=new R,f=new R,g=new R,_=new re,x=new re,y=new re;
for(let b=0,M=0;b<s.length;b+=9,M+=6){m.set(s[b+0],s[b+1],s[b+2]),v.set(s[b+3],s[b+4],s[b+5]),f.set(s[b+6],s[b+7],s[b+8]),_.set(a[M+0],a[M+1]),x.set(a[M+
2],a[M+3]),y.set(a[M+4],a[M+5]),g.copy(m).add(v).add(f).divideScalar(3);let A=p(g);h(_,M+0,m,A),h(x,M+2,v,A),h(y,M+4,f,A)}})(),(function(){for(let m=0;m<
a.length;m+=6){let v=a[m+0],f=a[m+2],g=a[m+4],_=Math.max(v,f,g),x=Math.min(v,f,g);_>.9&&x<.1&&(v<.2&&(a[m+0]+=1),f<.2&&(a[m+2]+=1),g<.2&&(a[m+4]+=1))}})()})(),
this.setAttribute("position",new be(s,3)),this.setAttribute("normal",new be(s.slice(),3)),this.setAttribute("uv",new be(a,2)),r===0?this.computeVertexNormals():
this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.
indices,e.radius,e.details)}},oc=class i extends Gi{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,
1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,
17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,
0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){
return new i(e.radius,e.detail)}},sa=new R,aa=new R,el=new R,oa=new Qn,lc=class extends Ge{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",
this.parameters={geometry:e,thresholdAngle:t},e!==null){let r=Math.pow(10,4),s=Math.cos(ga*t),a=e.getIndex(),o=e.getAttribute("position"),c=a?a.count:
o.count,l=[0,0,0],h=["a","b","c"],p=new Array(3),u={},d=[];for(let m=0;m<c;m+=3){a?(l[0]=a.getX(m),l[1]=a.getX(m+1),l[2]=a.getX(m+2)):(l[0]=m,l[1]=m+1,
l[2]=m+2);let{a:v,b:f,c:g}=oa;if(v.fromBufferAttribute(o,l[0]),f.fromBufferAttribute(o,l[1]),g.fromBufferAttribute(o,l[2]),oa.getNormal(el),p[0]=`${Math.
round(v.x*r)},${Math.round(v.y*r)},${Math.round(v.z*r)}`,p[1]=`${Math.round(f.x*r)},${Math.round(f.y*r)},${Math.round(f.z*r)}`,p[2]=`${Math.round(g.x*
r)},${Math.round(g.y*r)},${Math.round(g.z*r)}`,p[0]!==p[1]&&p[1]!==p[2]&&p[2]!==p[0])for(let _=0;_<3;_++){let x=(_+1)%3,y=p[_],b=p[x],M=oa[h[_]],A=oa[h[x]],
L=`${y}_${b}`,N=`${b}_${y}`;N in u&&u[N]?(el.dot(u[N].normal)<=s&&(d.push(M.x,M.y,M.z),d.push(A.x,A.y,A.z)),u[N]=null):L in u||(u[L]={index0:l[_],index1:l[x],
normal:el.clone()})}}for(let m in u)if(u[m]){let{index0:v,index1:f}=u[m];sa.fromBufferAttribute(o,v),aa.fromBufferAttribute(o,f),d.push(sa.x,sa.y,sa.z),
d.push(aa.x,aa.y,aa.z)}this.setAttribute("position",new be(d,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},bn=class extends gs{constructor(e){
super(e),this.uuid=ei(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(
e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<
n;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<
n;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<
n;t++){let r=e.holes[t];this.holes.push(new gs().fromJSON(r))}return this}},Am=function(i,e,t=2){let n=e&&e.length,r=n?e[0]*t:i.length,s=Au(i,0,r,t,!0),
a=[];if(!s||s.next===s.prev)return a;let o,c,l,h,p,u,d;if(n&&(s=(function(m,v,f,g){let _=[],x,y,b,M,A;for(x=0,y=v.length;x<y;x++)b=v[x]*g,M=x<y-1?v[x+
1]*g:m.length,A=Au(m,b,M,g,!1),A===A.next&&(A.steiner=!0),_.push(Nm(A));for(_.sort(Lm),x=0;x<_.length;x++)f=Um(_[x],f);return f})(i,e,s,t)),i.length>80*
t){o=l=i[0],c=h=i[1];for(let m=t;m<r;m+=t)p=i[m],u=i[m+1],p<o&&(o=p),u<c&&(c=u),p>l&&(l=p),u>h&&(h=u);d=Math.max(l-o,h-c),d=d!==0?32767/d:0}return vs(
s,a,t,o,c,d,0),a};function Au(i,e,t,n,r){let s,a;if(r===(function(o,c,l,h){let p=0;for(let u=c,d=l-h;u<l;u+=h)p+=(o[d]-o[u])*(o[u+1]+o[d+1]),d=u;return p})(
i,e,t,n)>0)for(s=e;s<t;s+=n)a=Cu(s,i[s],i[s+1],a);else for(s=t-n;s>=e;s-=n)a=Cu(s,i[s],i[s+1],a);return a&&ja(a,a.next)&&(xs(a),a=a.next),a}function Hi(i,e){
if(!i)return i;e||(e=i);let t,n=i;do if(t=!1,n.steiner||!ja(n,n.next)&&dt(n.prev,n,n.next)!==0)n=n.next;else{if(xs(n),n=e=n.prev,n===n.next)break;t=!0}while(t||
n!==e);return e}function vs(i,e,t,n,r,s,a){if(!i)return;!a&&s&&(function(h,p,u,d){let m=h;do m.z===0&&(m.z=cc(m.x,m.y,p,u,d)),m.prevZ=m.prev,m.nextZ=m.
next,m=m.next;while(m!==h);m.prevZ.nextZ=null,m.prevZ=null,(function(v){let f,g,_,x,y,b,M,A,L=1;do{for(g=v,v=null,y=null,b=0;g;){for(b++,_=g,M=0,f=0;f<
L&&(M++,_=_.nextZ,_);f++);for(A=L;M>0||A>0&&_;)M!==0&&(A===0||!_||g.z<=_.z)?(x=g,g=g.nextZ,M--):(x=_,_=_.nextZ,A--),y?y.nextZ=x:v=x,x.prevZ=y,y=x;g=_}
y.nextZ=null,L*=2}while(b>1)})(m)})(i,n,r,s);let o,c,l=i;for(;i.prev!==i.next;)if(o=i.prev,c=i.next,s?Rm(i,n,r,s):Cm(i))e.push(o.i/t|0),e.push(i.i/t|0),
e.push(c.i/t|0),xs(i),i=c.next,l=c.next;else if((i=c)===l){a?a===1?vs(i=Pm(Hi(i),e,t),e,t,n,r,s,2):a===2&&Im(i,e,t,n,r,s):vs(Hi(i),e,t,n,r,s,1);break}}
function Cm(i){let e=i.prev,t=i,n=i.next;if(dt(e,t,n)>=0)return!1;let r=e.x,s=t.x,a=n.x,o=e.y,c=t.y,l=n.y,h=r<s?r<a?r:a:s<a?s:a,p=o<c?o<l?o:l:c<l?c:l,
u=r>s?r>a?r:a:s>a?s:a,d=o>c?o>l?o:l:c>l?c:l,m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=u&&m.y>=p&&m.y<=d&&xr(r,o,s,c,a,l,m.x,m.y)&&dt(m.prev,m,m.next)>=0)return!1;
m=m.next}return!0}function Rm(i,e,t,n){let r=i.prev,s=i,a=i.next;if(dt(r,s,a)>=0)return!1;let o=r.x,c=s.x,l=a.x,h=r.y,p=s.y,u=a.y,d=o<c?o<l?o:l:c<l?c:
l,m=h<p?h<u?h:u:p<u?p:u,v=o>c?o>l?o:l:c>l?c:l,f=h>p?h>u?h:u:p>u?p:u,g=cc(d,m,e,t,n),_=cc(v,f,e,t,n),x=i.prevZ,y=i.nextZ;for(;x&&x.z>=g&&y&&y.z<=_;){if(x.
x>=d&&x.x<=v&&x.y>=m&&x.y<=f&&x!==r&&x!==a&&xr(o,h,c,p,l,u,x.x,x.y)&&dt(x.prev,x,x.next)>=0||(x=x.prevZ,y.x>=d&&y.x<=v&&y.y>=m&&y.y<=f&&y!==r&&y!==a&&
xr(o,h,c,p,l,u,y.x,y.y)&&dt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;x&&x.z>=g;){if(x.x>=d&&x.x<=v&&x.y>=m&&x.y<=f&&x!==r&&x!==a&&xr(o,h,c,p,l,u,x.
x,x.y)&&dt(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;y&&y.z<=_;){if(y.x>=d&&y.x<=v&&y.y>=m&&y.y<=f&&y!==r&&y!==a&&xr(o,h,c,p,l,u,y.x,y.y)&&dt(y.prev,
y,y.next)>=0)return!1;y=y.nextZ}return!0}function Pm(i,e,t){let n=i;do{let r=n.prev,s=n.next.next;!ja(r,s)&&ed(r,n,n.next,s)&&_s(r,s)&&_s(s,r)&&(e.push(
r.i/t|0),e.push(n.i/t|0),e.push(s.i/t|0),xs(n),xs(n.next),n=i=s),n=n.next}while(n!==i);return Hi(n)}function Im(i,e,t,n,r,s){let a=i;do{let o=a.next.next;
for(;o!==a.prev;){if(a.i!==o.i&&zm(a,o)){let c=td(a,o);return a=Hi(a,a.next),c=Hi(c,c.next),vs(a,e,t,n,r,s,0),void vs(c,e,t,n,r,s,0)}o=o.next}a=a.next}while(a!==
i)}function Lm(i,e){return i.x-e.x}function Um(i,e){let t=(function(r,s){let a,o=s,c=-1/0,l=r.x,h=r.y;do{if(h<=o.y&&h>=o.next.y&&o.next.y!==o.y){let f=o.
x+(h-o.y)*(o.next.x-o.x)/(o.next.y-o.y);if(f<=l&&f>c&&(c=f,a=o.x<o.next.x?o:o.next,f===l))return a}o=o.next}while(o!==s);if(!a)return null;let p=a,u=a.
x,d=a.y,m,v=1/0;o=a;do l>=o.x&&o.x>=u&&l!==o.x&&xr(h<d?l:c,h,u,d,h<d?c:l,h,o.x,o.y)&&(m=Math.abs(h-o.y)/(l-o.x),_s(o,r)&&(m<v||m===v&&(o.x>a.x||o.x===
a.x&&Dm(a,o)))&&(a=o,v=m)),o=o.next;while(o!==p);return a})(i,e);if(!t)return e;let n=td(t,i);return Hi(n,n.next),Hi(t,t.next)}function Dm(i,e){return dt(
i.prev,i,e.prev)<0&&dt(e.next,i,i.next)<0}function cc(i,e,t,n,r){return(i=1431655765&((i=858993459&((i=252645135&((i=16711935&((i=(i-t)*r|0)|i<<8))|i<<
4))|i<<2))|i<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-n)*r|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function Nm(i){let e=i,t=i;do(e.
x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function xr(i,e,t,n,r,s,a,o){return(r-a)*(e-o)>=(i-a)*(s-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&
(t-a)*(s-o)>=(r-a)*(n-o)}function zm(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!(function(t,n){let r=t;do{if(r.i!==t.i&&r.next.i!==t.i&&r.i!==n.i&&r.
next.i!==n.i&&ed(r,r.next,t,n))return!0;r=r.next}while(r!==t);return!1})(i,e)&&(_s(i,e)&&_s(e,i)&&(function(t,n){let r=t,s=!1,a=(t.x+n.x)/2,o=(t.y+n.y)/
2;do r.y>o!=r.next.y>o&&r.next.y!==r.y&&a<(r.next.x-r.x)*(o-r.y)/(r.next.y-r.y)+r.x&&(s=!s),r=r.next;while(r!==t);return s})(i,e)&&(dt(i.prev,i,e.prev)||
dt(i,e.prev,e))||ja(i,e)&&dt(i.prev,i,i.next)>0&&dt(e.prev,e,e.next)>0)}function dt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function ja(i,e){
return i.x===e.x&&i.y===e.y}function ed(i,e,t,n){let r=ca(dt(i,e,t)),s=ca(dt(i,e,n)),a=ca(dt(t,n,i)),o=ca(dt(t,n,e));return r!==s&&a!==o||!(r!==0||!la(
i,t,e))||!(s!==0||!la(i,n,e))||!(a!==0||!la(t,i,n))||!(o!==0||!la(t,e,n))}function la(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.
y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function ca(i){return i>0?1:i<0?-1:0}function _s(i,e){return dt(i.prev,i,i.next)<0?dt(i,e,i.next)>=0&&dt(
i,i.prev,e)>=0:dt(i,e,i.prev)<0||dt(i,i.next,e)<0}function td(i,e){let t=new hc(i.i,i.x,i.y),n=new hc(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.
prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function Cu(i,e,t,n){let r=new hc(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,
n.next=r):(r.prev=r,r.next=r),r}function xs(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}
function hc(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}var zn=class i{static area(e){
let t=e.length,n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return .5*n}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){
let n=[],r=[],s=[];Ru(e),Pu(n,e);let a=e.length;t.forEach(Ru);for(let c=0;c<t.length;c++)r.push(a),a+=t[c].length,Pu(n,t[c]);let o=Am(n,r);for(let c=0;c<
o.length;c+=3)s.push(o.slice(c,c+3));return s}};function Ru(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Pu(i,e){for(let t=0;t<e.length;t++)
i.push(e[t].x),i.push(e[t].y)}var Bn=class i extends Ge{constructor(e=new bn([new re(.5,.5),new re(-.5,.5),new re(-.5,-.5),new re(.5,-.5)]),t={}){super(),
this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],s=[];for(let o=0,c=e.length;o<c;o++)a(e[o]);
function a(o){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,p=t.depth!==void 0?t.depth:1,u=t.bevelEnabled===void 0||
t.bevelEnabled,d=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:d-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,f=t.bevelSegments!==
void 0?t.bevelSegments:3,g=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:Om,x,y,b,M,A,L=!1;g&&(x=g.getSpacedPoints(h),L=!0,u=!1,y=g.computeFrenetFrames(
h,!1),b=new R,M=new R,A=new R),u||(f=0,d=0,m=0,v=0);let N=o.extractPoints(l),B=N.shape,z=N.holes;if(!zn.isClockWise(B)){B=B.reverse();for(let I=0,P=z.
length;I<P;I++){let U=z[I];zn.isClockWise(U)&&(z[I]=U.reverse())}}let O=zn.triangulateShape(B,z),k=B;for(let I=0,P=z.length;I<P;I++){let U=z[I];B=B.concat(
U)}function V(I,P,U){return P||console.error("THREE.ExtrudeGeometry: vec does not exist"),I.clone().addScaledVector(P,U)}let Y=B.length,j=O.length;function Q(I,P,U){
let S,D,F,ne=I.x-P.x,G=I.y-P.y,te=U.x-I.x,J=U.y-I.y,se=ne*ne+G*G,_e=ne*J-G*te;if(Math.abs(_e)>Number.EPSILON){let ae=Math.sqrt(se),de=Math.sqrt(te*te+
J*J),Me=P.x-G/ae,Ce=P.y+ne/ae,Ae=((U.x-J/de-Me)*J-(U.y+te/de-Ce)*te)/(ne*J-G*te);S=Me+ne*Ae-I.x,D=Ce+G*Ae-I.y;let ge=S*S+D*D;if(ge<=2)return new re(S,
D);F=Math.sqrt(ge/2)}else{let ae=!1;ne>Number.EPSILON?te>Number.EPSILON&&(ae=!0):ne<-Number.EPSILON?te<-Number.EPSILON&&(ae=!0):Math.sign(G)===Math.sign(
J)&&(ae=!0),ae?(S=-G,D=ne,F=Math.sqrt(se)):(S=ne,D=G,F=Math.sqrt(se/2))}return new re(S/F,D/F)}let $=[];for(let I=0,P=k.length,U=P-1,S=I+1;I<P;I++,U++,
S++)U===P&&(U=0),S===P&&(S=0),$[I]=Q(k[I],k[U],k[S]);let fe=[],ve,ee=$.concat();for(let I=0,P=z.length;I<P;I++){let U=z[I];ve=[];for(let S=0,D=U.length,
F=D-1,ne=S+1;S<D;S++,F++,ne++)F===D&&(F=0),ne===D&&(ne=0),ve[S]=Q(U[S],U[F],U[ne]);fe.push(ve),ee=ee.concat(ve)}for(let I=0;I<f;I++){let P=I/f,U=d*Math.
cos(P*Math.PI/2),S=m*Math.sin(P*Math.PI/2)+v;for(let D=0,F=k.length;D<F;D++){let ne=V(k[D],$[D],S);ce(ne.x,ne.y,-U)}for(let D=0,F=z.length;D<F;D++){let ne=z[D];
ve=fe[D];for(let G=0,te=ne.length;G<te;G++){let J=V(ne[G],ve[G],S);ce(J.x,J.y,-U)}}}let H=m+v;for(let I=0;I<Y;I++){let P=u?V(B[I],ee[I],H):B[I];L?(M.copy(
y.normals[0]).multiplyScalar(P.x),b.copy(y.binormals[0]).multiplyScalar(P.y),A.copy(x[0]).add(M).add(b),ce(A.x,A.y,A.z)):ce(P.x,P.y,0)}for(let I=1;I<=
h;I++)for(let P=0;P<Y;P++){let U=u?V(B[P],ee[P],H):B[P];L?(M.copy(y.normals[I]).multiplyScalar(U.x),b.copy(y.binormals[I]).multiplyScalar(U.y),A.copy(
x[I]).add(M).add(b),ce(A.x,A.y,A.z)):ce(U.x,U.y,p/h*I)}for(let I=f-1;I>=0;I--){let P=I/f,U=d*Math.cos(P*Math.PI/2),S=m*Math.sin(P*Math.PI/2)+v;for(let D=0,
F=k.length;D<F;D++){let ne=V(k[D],$[D],S);ce(ne.x,ne.y,p+U)}for(let D=0,F=z.length;D<F;D++){let ne=z[D];ve=fe[D];for(let G=0,te=ne.length;G<te;G++){let J=V(
ne[G],ve[G],S);L?ce(J.x,J.y+x[h-1].y,x[h-1].x+U):ce(J.x,J.y,p+U)}}}function K(I,P){let U=I.length;for(;--U>=0;){let S=U,D=U-1;D<0&&(D=I.length-1);for(let F=0,
ne=h+2*f;F<ne;F++){let G=Y*F,te=Y*(F+1);w(P+S+G,P+D+G,P+D+te,P+S+te)}}}function ce(I,P,U){c.push(I),c.push(P),c.push(U)}function oe(I,P,U){T(I),T(P),T(
U);let S=r.length/3,D=_.generateTopUV(n,r,S-3,S-2,S-1);E(D[0]),E(D[1]),E(D[2])}function w(I,P,U,S){T(I),T(P),T(S),T(P),T(U),T(S);let D=r.length/3,F=_.
generateSideWallUV(n,r,D-6,D-3,D-2,D-1);E(F[0]),E(F[1]),E(F[3]),E(F[1]),E(F[2]),E(F[3])}function T(I){r.push(c[3*I+0]),r.push(c[3*I+1]),r.push(c[3*I+2])}
function E(I){s.push(I.x),s.push(I.y)}(function(){let I=r.length/3;if(u){let P=0,U=Y*P;for(let S=0;S<j;S++){let D=O[S];oe(D[2]+U,D[1]+U,D[0]+U)}P=h+2*
f,U=Y*P;for(let S=0;S<j;S++){let D=O[S];oe(D[0]+U,D[1]+U,D[2]+U)}}else{for(let P=0;P<j;P++){let U=O[P];oe(U[2],U[1],U[0])}for(let P=0;P<j;P++){let U=O[P];
oe(U[0]+Y*h,U[1]+Y*h,U[2]+Y*h)}}n.addGroup(I,r.length/3-I,0)})(),(function(){let I=r.length/3,P=0;K(k,P),P+=k.length;for(let U=0,S=z.length;U<S;U++){let D=z[U];
K(D,P),P+=D.length}n.addGroup(I,r.length/3-I,1)})()}this.setAttribute("position",new be(r,3)),this.setAttribute("uv",new be(s,2)),this.computeVertexNormals()}copy(e){
return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,n,r){if(r.shapes=[],Array.isArray(
t))for(let s=0,a=t.length;s<a;s++){let o=t[s];r.shapes.push(o.uuid)}else r.shapes.push(t.uuid);return r.options=Object.assign({},n),n.extrudePath!==void 0&&
(r.options.extrudePath=n.extrudePath.toJSON()),r})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let n=[];for(let s=0,a=e.shapes.
length;s<a;s++){let o=t[e.shapes[s]];n.push(o)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new Oa[r.type]().fromJSON(r)),new i(
n,e.options)}},Om={generateTopUV:function(i,e,t,n,r){let s=e[3*t],a=e[3*t+1],o=e[3*n],c=e[3*n+1],l=e[3*r],h=e[3*r+1];return[new re(s,a),new re(o,c),new re(
l,h)]},generateSideWallUV:function(i,e,t,n,r,s){let a=e[3*t],o=e[3*t+1],c=e[3*t+2],l=e[3*n],h=e[3*n+1],p=e[3*n+2],u=e[3*r],d=e[3*r+1],m=e[3*r+2],v=e[3*
s],f=e[3*s+1],g=e[3*s+2];return Math.abs(o-h)<Math.abs(a-l)?[new re(a,1-c),new re(l,1-p),new re(u,1-m),new re(v,1-g)]:[new re(o,1-c),new re(h,1-p),new re(
d,1-m),new re(f,1-g)]}},ii=class i extends Gi{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2;super([-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,
1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,
10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},uc=class i extends Gi{constructor(e=1,t=0){
super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={
radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Ur=class i extends Ge{constructor(e=.5,t=1,n=32,r=1,s=0,a=2*Math.PI){super(),this.
type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:s,thetaLength:a},n=Math.max(3,n);let o=[],c=[],
l=[],h=[],p=e,u=(t-e)/(r=Math.max(1,r)),d=new R,m=new re;for(let v=0;v<=r;v++){for(let f=0;f<=n;f++){let g=s+f/n*a;d.x=p*Math.cos(g),d.y=p*Math.sin(g),
c.push(d.x,d.y,d.z),l.push(0,0,1),m.x=(d.x/t+1)/2,m.y=(d.y/t+1)/2,h.push(m.x,m.y)}p+=u}for(let v=0;v<r;v++){let f=v*(n+1);for(let g=0;g<n;g++){let _=g+
f,x=_,y=_+n+1,b=_+n+2,M=_+1;o.push(x,y,M),o.push(y,b,M)}}this.setIndex(o),this.setAttribute("position",new be(c,3)),this.setAttribute("normal",new be(
l,3)),this.setAttribute("uv",new be(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(
e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},dc=class i extends Ge{constructor(e=new bn([new re(0,.5),new re(
-.5,-.5),new re(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],r=[],s=[],a=[],o=0,c=0;if(Array.
isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(o,c,h),o+=c,c=0;function l(h){let p=r.length/3,u=h.extractPoints(t),d=u.shape,
m=u.holes;zn.isClockWise(d)===!1&&(d=d.reverse());for(let f=0,g=m.length;f<g;f++){let _=m[f];zn.isClockWise(_)===!0&&(m[f]=_.reverse())}let v=zn.triangulateShape(
d,m);for(let f=0,g=m.length;f<g;f++){let _=m[f];d=d.concat(_)}for(let f=0,g=d.length;f<g;f++){let _=d[f];r.push(_.x,_.y,0),s.push(0,0,1),a.push(_.x,_.
y)}for(let f=0,g=v.length;f<g;f++){let _=v[f],x=_[0]+p,y=_[1]+p,b=_[2]+p;n.push(x,y,b),c+=3}}this.setIndex(n),this.setAttribute("position",new be(r,3)),
this.setAttribute("normal",new be(s,3)),this.setAttribute("uv",new be(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),
this}toJSON(){let e=super.toJSON();return(function(t,n){if(n.shapes=[],Array.isArray(t))for(let r=0,s=t.length;r<s;r++){let a=t[r];n.shapes.push(a.uuid)}else
n.shapes.push(t.uuid);return n})(this.parameters.shapes,e)}static fromJSON(e,t){let n=[];for(let r=0,s=e.shapes.length;r<s;r++){let a=t[e.shapes[r]];n.
push(a)}return new i(n,e.curveSegments)}},Fn=class i extends Ge{constructor(e=1,t=32,n=16,r=0,s=2*Math.PI,a=0,o=Math.PI){super(),this.type="SphereGeom\
etry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.
max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],p=new R,u=new R,d=[],m=[],v=[],f=[];for(let g=0;g<=n;g++){let _=[],x=g/n,y=0;g===0&&a===0?y=
.5/t:g===n&&c===Math.PI&&(y=-.5/t);for(let b=0;b<=t;b++){let M=b/t;p.x=-e*Math.cos(r+M*s)*Math.sin(a+x*o),p.y=e*Math.cos(a+x*o),p.z=e*Math.sin(r+M*s)*
Math.sin(a+x*o),m.push(p.x,p.y,p.z),u.copy(p).normalize(),v.push(u.x,u.y,u.z),f.push(M+y,1-x),_.push(l++)}h.push(_)}for(let g=0;g<n;g++)for(let _=0;_<
t;_++){let x=h[g][_+1],y=h[g][_],b=h[g+1][_],M=h[g+1][_+1];(g!==0||a>0)&&d.push(x,y,M),(g!==n-1||c<Math.PI)&&d.push(y,b,M)}this.setIndex(d),this.setAttribute(
"position",new be(m,3)),this.setAttribute("normal",new be(v,3)),this.setAttribute("uv",new be(f,2))}copy(e){return super.copy(e),this.parameters=Object.
assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},
pc=class i extends Gi{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters=
{radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},hn=class i extends Ge{constructor(e=1,t=.4,n=12,r=48,s=2*Math.PI){super(),this.
type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);let a=[],o=[],c=[],l=[],
h=new R,p=new R,u=new R;for(let d=0;d<=n;d++)for(let m=0;m<=r;m++){let v=m/r*s,f=d/n*Math.PI*2;p.x=(e+t*Math.cos(f))*Math.cos(v),p.y=(e+t*Math.cos(f))*
Math.sin(v),p.z=t*Math.sin(f),o.push(p.x,p.y,p.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),u.subVectors(p,h).normalize(),c.push(u.x,u.y,u.z),l.push(m/r),l.
push(d/n)}for(let d=1;d<=n;d++)for(let m=1;m<=r;m++){let v=(r+1)*d+m-1,f=(r+1)*(d-1)+m-1,g=(r+1)*(d-1)+m,_=(r+1)*d+m;a.push(v,f,_),a.push(f,g,_)}this.
setIndex(a),this.setAttribute("position",new be(o,3)),this.setAttribute("normal",new be(c,3)),this.setAttribute("uv",new be(l,2))}copy(e){return super.
copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},
fc=class i extends Ge{constructor(e=1,t=.4,n=64,r=8,s=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,
radialSegments:r,p:s,q:a},n=Math.floor(n),r=Math.floor(r);let o=[],c=[],l=[],h=[],p=new R,u=new R,d=new R,m=new R,v=new R,f=new R,g=new R;for(let x=0;x<=
n;++x){let y=x/n*s*Math.PI*2;_(y,s,a,e,d),_(y+.01,s,a,e,m),f.subVectors(m,d),g.addVectors(m,d),v.crossVectors(f,g),g.crossVectors(v,f),v.normalize(),g.
normalize();for(let b=0;b<=r;++b){let M=b/r*Math.PI*2,A=-t*Math.cos(M),L=t*Math.sin(M);p.x=d.x+(A*g.x+L*v.x),p.y=d.y+(A*g.y+L*v.y),p.z=d.z+(A*g.z+L*v.
z),c.push(p.x,p.y,p.z),u.subVectors(p,d).normalize(),l.push(u.x,u.y,u.z),h.push(x/n),h.push(b/r)}}for(let x=1;x<=n;x++)for(let y=1;y<=r;y++){let b=(r+
1)*(x-1)+(y-1),M=(r+1)*x+(y-1),A=(r+1)*x+y,L=(r+1)*(x-1)+y;o.push(b,M,L),o.push(M,A,L)}function _(x,y,b,M,A){let L=Math.cos(x),N=Math.sin(x),B=b/y*x,z=Math.
cos(B);A.x=M*(2+z)*.5*L,A.y=M*(2+z)*N*.5,A.z=M*Math.sin(B)*.5}this.setIndex(o),this.setAttribute("position",new be(c,3)),this.setAttribute("normal",new be(
l,3)),this.setAttribute("uv",new be(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(
e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},mc=class i extends Ge{constructor(e=new Na(new R(-1,-1,0),new R(-1,1,0),new R(1,1,0)),t=64,n=1,r=8,s=!1){
super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:s};let a=e.computeFrenetFrames(t,s);this.tangents=
a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new R,c=new R,l=new re,h=new R,p=[],u=[],d=[],m=[];function v(f){h=e.getPointAt(f/t,
h);let g=a.normals[f],_=a.binormals[f];for(let x=0;x<=r;x++){let y=x/r*Math.PI*2,b=Math.sin(y),M=-Math.cos(y);c.x=M*g.x+b*_.x,c.y=M*g.y+b*_.y,c.z=M*g.
z+b*_.z,c.normalize(),u.push(c.x,c.y,c.z),o.x=h.x+n*c.x,o.y=h.y+n*c.y,o.z=h.z+n*c.z,p.push(o.x,o.y,o.z)}}(function(){for(let f=0;f<t;f++)v(f);v(s===!1?
t:0),(function(){for(let f=0;f<=t;f++)for(let g=0;g<=r;g++)l.x=f/t,l.y=g/r,d.push(l.x,l.y)})(),(function(){for(let f=1;f<=t;f++)for(let g=1;g<=r;g++){
let _=(r+1)*(f-1)+(g-1),x=(r+1)*f+(g-1),y=(r+1)*f+g,b=(r+1)*(f-1)+g;m.push(_,x,b),m.push(x,y,b)}})()})(),this.setIndex(m),this.setAttribute("position",
new be(p,3)),this.setAttribute("normal",new be(u,3)),this.setAttribute("uv",new be(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},
e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Oa[e.path.type]().fromJSON(
e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},gc=class extends Ge{constructor(e=null){if(super(),this.type="WireframeGeometry",this.
parameters={geometry:e},e!==null){let t=[],n=new Set,r=new R,s=new R;if(e.index!==null){let a=e.attributes.position,o=e.index,c=e.groups;c.length===0&&
(c=[{start:0,count:o.count,materialIndex:0}]);for(let l=0,h=c.length;l<h;++l){let p=c[l],u=p.start;for(let d=u,m=u+p.count;d<m;d+=3)for(let v=0;v<3;v++){
let f=o.getX(d+v),g=o.getX(d+(v+1)%3);r.fromBufferAttribute(a,f),s.fromBufferAttribute(a,g),Iu(r,s,n)===!0&&(t.push(r.x,r.y,r.z),t.push(s.x,s.y,s.z))}}}else{
let a=e.attributes.position;for(let o=0,c=a.count/3;o<c;o++)for(let l=0;l<3;l++){let h=3*o+l,p=3*o+(l+1)%3;r.fromBufferAttribute(a,h),s.fromBufferAttribute(
a,p),Iu(r,s,n)===!0&&(t.push(r.x,r.y,r.z),t.push(s.x,s.y,s.z))}}this.setAttribute("position",new be(t,3))}}copy(e){return super.copy(e),this.parameters=
Object.assign({},e.parameters),this}};function Iu(i,e,t){let n=`${i.x},${i.y},${i.z}-${e.x},${e.y},${e.z}`,r=`${e.x},${e.y},${e.z}-${i.x},${i.y},${i.z}`;
return t.has(n)!==!0&&t.has(r)!==!0&&(t.add(n),t.add(r),!0)}var R0=Object.freeze({__proto__:null,BoxGeometry:vt,CapsuleGeometry:ki,CircleGeometry:Mn,ConeGeometry:Vi,
CylinderGeometry:Ct,DodecahedronGeometry:oc,EdgesGeometry:lc,ExtrudeGeometry:Bn,IcosahedronGeometry:ii,LatheGeometry:cn,OctahedronGeometry:uc,PlaneGeometry:Mt,
PolyhedronGeometry:Gi,RingGeometry:Ur,ShapeGeometry:dc,SphereGeometry:Fn,TetrahedronGeometry:pc,TorusGeometry:hn,TorusKnotGeometry:fc,TubeGeometry:mc,
WireframeGeometry:gc});var ze=class extends vi{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},
this.color=new xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=
1,this.emissive=new xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.
normalScale=new re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.
alphaMap=null,this.envMap=null,this.envMapRotation=new yt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="ro\
und",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.
copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,
this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,
this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.
displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,
this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,
this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,
this.flatShading=e.flatShading,this.fog=e.fog,this}},Sn=class extends ze{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=
!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=
null,this.clearcoatNormalScale=new re(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return It(
2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=
[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new xe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=
null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new xe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=
null,this.specularColor=new xe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=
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
this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function ha(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Bm(i){return ArrayBuffer.
isView(i)&&!(i instanceof DataView)}var Dr=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=
t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];t:{e:{let a;
n:{i:if(!(e<r)){for(let o=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=r,
r=t[++n],e<r)break e}a=t.length;break n}if(e>=s)break t;{let o=t[1];e<o&&(n=2,s=o);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(
0);if(n===c)break;if(r=s,s=t[--n-1],e>=s)break e}a=n,n=0}}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=
0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,
s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,
r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},vc=class extends Dr{constructor(e,t,n,r){
super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ch,endingEnd:Ch}}intervalChanged_(e,t,n){
let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],c=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Rh:s=e,o=2*t-n;break;case Ph:s=r.length-
2,o=t+r[s]-r[s+1];break;default:s=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Rh:a=e,c=2*n-t;break;case Ph:a=1,c=n+r[1]-r[0];break;default:
a=e-1,c=t}let l=.5*(n-t),h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,n,r){
let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,p=this._offsetNext,u=this._weightPrev,d=this._weightNext,m=(n-
t)/(r-t),v=m*m,f=v*m,g=-u*f+2*u*v-u*m,_=(1+u)*f+(-1.5-2*u)*v+(-.5+u)*m+1,x=(-1-d)*f+(1.5+d)*v+.5*m,y=d*f-d*v;for(let b=0;b!==o;++b)s[b]=g*a[h+b]+_*a[l+
b]+x*a[c+b]+y*a[p+b];return s}},_c=class extends Dr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,
o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(r-t),p=1-h;for(let u=0;u!==o;++u)s[u]=a[l+u]*p+a[c+u]*h;return s}},xc=class extends Dr{constructor(e,t,n,r){super(
e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},_n=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track n\
ame is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ha(t,this.
TimeBufferType),this.values=ha(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.
toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ha(e.times,Array),values:ha(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&
(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new xc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){
return new _c(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new vc(this.times,this.values,this.getValueSize(),
e)}setInterpolation(e){let t;switch(e){case va:t=this.InterpolantFactoryMethodDiscrete;break;case Dl:t=this.InterpolantFactoryMethodLinear;break;case bo:
t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.
createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(n);this.setInterpolation(this.DefaultInterpolation)}return console.warn("\
THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:
return va;case this.InterpolantFactoryMethodLinear:return Dl;case this.InterpolantFactoryMethodSmooth:return bo}}getValueSize(){return this.values.length/
this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,
r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,a=r-1;for(;s!==r&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||
a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,
t=this.getValueSize();t-Math.floor(t)!=0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,
s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let c=n[o];if(typeof c=="number"&&
isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: \
Out of order keys.",this,o,c,a),e=!1;break}a=c}if(r!==void 0&&Bm(r))for(let o=0,c=r.length;o!==c;++o){let l=r[o];if(isNaN(l)){console.error("THREE.Key\
frameTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),
r=this.getInterpolation()===bo,s=e.length-1,a=1;for(let o=1;o<s;++o){let c=!1,l=e[o];if(l!==e[o+1]&&(o!==1||l!==e[0]))if(r)c=!0;else{let h=o*n,p=h-n,u=h+
n;for(let d=0;d!==n;++d){let m=t[h+d];if(m!==t[p+d]||m!==t[u+d]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let h=o*n,p=a*n;for(let u=0;u!==n;++u)t[p+u]=t[h+
u]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):
(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=
this.createInterpolant,n}};_n.prototype.TimeBufferType=Float32Array,_n.prototype.ValueBufferType=Float32Array,_n.prototype.DefaultInterpolation=Dl;var zi=class extends _n{constructor(e,t,n){
super(e,t,n)}};zi.prototype.ValueTypeName="bool",zi.prototype.ValueBufferType=Array,zi.prototype.DefaultInterpolation=va,zi.prototype.InterpolantFactoryMethodLinear=
void 0,zi.prototype.InterpolantFactoryMethodSmooth=void 0;var yc=class extends _n{};yc.prototype.ValueTypeName="color";var Mc=class extends _n{};Mc.prototype.
ValueTypeName="number";var bc=class extends Dr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.
valueSize,c=(n-t)/(r-t),l=e*o;for(let h=l+o;l!==h;l+=4)pt.slerpFlat(s,0,a,l-o,a,l,c);return s}},Ba=class extends _n{InterpolantFactoryMethodLinear(e){
return new bc(this.times,this.values,this.getValueSize(),e)}};Ba.prototype.ValueTypeName="quaternion",Ba.prototype.InterpolantFactoryMethodSmooth=void 0;
var Oi=class extends _n{constructor(e,t,n){super(e,t,n)}};Oi.prototype.ValueTypeName="string",Oi.prototype.ValueBufferType=Array,Oi.prototype.DefaultInterpolation=
va,Oi.prototype.InterpolantFactoryMethodLinear=void 0,Oi.prototype.InterpolantFactoryMethodSmooth=void 0;var Sc=class extends _n{};Sc.prototype.ValueTypeName=
"vector";var Tc=class{constructor(e,t,n){let r=this,s,a=!1,o=0,c=0,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){
c++,a===!1&&r.onStart!==void 0&&r.onStart(h,o,c),a=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,c),o===c&&(a=!1,r.onLoad!==
void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return s?s(h):h},this.setURLModifier=function(h){
return s=h,this},this.addHandler=function(h,p){return l.push(h,p),this},this.removeHandler=function(h){let p=l.indexOf(h);return p!==-1&&l.splice(p,2),
this},this.getHandler=function(h){for(let p=0,u=l.length;p<u;p+=2){let d=l[p],m=l[p+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null}}},
Fm=new Tc,wc=class{constructor(e){this.manager=e!==void 0?e:Fm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",
this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise((function(r,s){n.load(e,r,t,s)}))}parse(){}setCrossOrigin(e){return this.crossOrigin=
e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){
return this.requestHeader=e,this}};wc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Fa=class extends Lt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new xe(e),this.intensity=t}dispose(){}copy(e,t){return super.
copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.
intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),
this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),
this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},ka=class extends Fa{constructor(e,t,n){
super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new xe(t)}copy(e,t){
return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},tl=new we,Lu=new R,Uu=new R,Ec=class{constructor(e){this.camera=e,this.intensity=1,
this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new re(512,512),this.map=null,this.mapPass=null,this.matrix=new we,this.autoUpdate=
!0,this.needsUpdate=!1,this._frustum=new Rr,this._frameExtents=new re(1,1),this._viewportCount=1,this._viewports=[new st(0,0,1,1)]}getViewportCount(){
return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Lu.setFromMatrixPosition(e.matrixWorld),
t.position.copy(Lu),Uu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Uu),t.updateMatrixWorld(),tl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),
this._frustum.setFromProjectionMatrix(tl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(tl)}getViewport(e){return this._viewports[e]}getFrameExtents(){
return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.
intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){
let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),
this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).
object,delete e.camera.matrix,e}};var P0=new we,I0=new R,L0=new R;var Ac=class extends Ec{constructor(){super(new Pr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Va=class extends Fa{constructor(e,t){super(e,
t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.target=new Lt,this.shadow=new Ac}dispose(){
this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var U0=new we,D0=new we,N0=new we;var z0=new R,O0=new pt,B0=new R,F0=new R;var k0=new R,V0=new pt,G0=new R,H0=new R;var Bc="\\[\\]\\.:\\/",km=new RegExp("["+Bc+"]","g"),nl="[^"+Bc+"]",Vm="[^"+Bc.replace("\\.","")+"]",Gm=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace(
"WC",nl)+/(WCOD+)?/.source.replace("WCOD",Vm)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",nl)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",nl)+"$"),
Hm=["material","materials","bones","map"],ut=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.
parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?
new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(km,"")}static parseTrackName(e){let t=Gm.exec(e);if(t===
null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},
r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);Hm.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(
0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+
e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(
t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);
if(c)return c}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.
targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){
e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.
propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){
this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.
length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.
needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.
matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.
propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],
this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.
resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,
t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(
e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=
e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target nod\
e found for track: "+this.path+".");if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material)return void console.error("THREE.PropertyBindin\
g: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can no\
t bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.
error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===
l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as \
node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.materi\
al does not have a map.",this);e=e.material.map;break;default:if(e[n]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objec\
tName of node undefined.",this);e=e[n]}if(l!==void 0){if(e[l]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex\
 of objectName, but is undefined.",this,e);e=e[l]}}let a=e[r];if(a===void 0){let l=t.nodeName;return void console.error("THREE.PropertyBinding: Trying\
 to update property for track: "+l+"."+r+" but it wasn't found.",e)}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.
NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTa\
rgetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a g\
eometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node do\
es not have a geometry.morphAttributes.",this);e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.
resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.
isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){
this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ut.Composite=class{constructor(i,e,t){let n=t||ut.parseTrackName(
e);this._targetGroup=i,this._bindings=i.subscribe_(e,n)}getValue(i,e){this.bind();let t=this._targetGroup.nCachedObjects_,n=this._bindings[t];n!==void 0&&
n.getValue(i,e)}setValue(i,e){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=t.length;n!==r;++n)t[n].setValue(i,e)}bind(){let i=this.
_bindings;for(let e=this._targetGroup.nCachedObjects_,t=i.length;e!==t;++e)i[e].bind()}unbind(){let i=this._bindings;for(let e=this._targetGroup.nCachedObjects_,
t=i.length;e!==t;++e)i[e].unbind()}},ut.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},ut.prototype.Versioning={None:0,
NeedsUpdate:1,MatrixWorldNeedsUpdate:2},ut.prototype.GetterByBindingType=[ut.prototype._getValue_direct,ut.prototype._getValue_array,ut.prototype._getValue_arrayElement,
ut.prototype._getValue_toArray],ut.prototype.SetterByBindingTypeAndVersioning=[[ut.prototype._setValue_direct,ut.prototype._setValue_direct_setNeedsUpdate,
ut.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_array,ut.prototype._setValue_array_setNeedsUpdate,ut.prototype._setValue_array_setMatrixWorldNeedsUpdate],
[ut.prototype._setValue_arrayElement,ut.prototype._setValue_arrayElement_setNeedsUpdate,ut.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],
[ut.prototype._setValue_fromArray,ut.prototype._setValue_fromArray_setNeedsUpdate,ut.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var W0=new Float32Array(1);var X0=new we;var j0=new re;var q0=new R,Y0=new R;var Z0=new R;var J0=new R,K0=new we,$0=new we;var Q0=new R,ev=new xe,tv=new xe;var nv=new R,iv=new R,rv=new R;var sv=new R,av=new ps;var ov=new xn;var lv=new R;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}})),typeof window<"u"&&(window.__THREE__?
console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Se=(i,e=1)=>{let t=new xe(i);return[t.r*e,t.g*e,t.b*e]},at=new R,Fc=new we,ue=(i=0,e=0,t=0,n=0,r=0,s=0,a=1)=>new we().compose(new R(i,e,t),new pt().
setFromEuler(new yt(r,n,s,"YXZ")),new R(a,a,a)),$e=class{constructor(){this.p=[],this.n=[],this.c=[],this.uv=[]}v3(e,t){return at.set(...t),e&&at.applyMatrix4(
e),[at.x,at.y,at.z]}tri(e,t,n,r,s=r,a=r,o,c,l){if(!o){let h=t[0]-e[0],p=t[1]-e[1],u=t[2]-e[2],d=n[0]-e[0],m=n[1]-e[1],v=n[2]-e[2],f=[p*v-u*m,u*d-h*v,h*
m-p*d],g=Math.hypot(...f)||1;o=c=l=f.map(_=>_/g)}this.p.push(...e,...t,...n),this.n.push(...o,...c,...l),this.c.push(...r,...s,...a),this.uv.push(0,0,
0,0,0,0)}quad(e,t,n,r,s,a=s){this.tri(e,t,n,s,s,a),this.tri(e,n,r,s,a,a)}poli(e,t,n){let r=t.map(s=>this.v3(e,s));for(let s=1;s<r.length-1;s++)this.tri(
r[0],r[s],r[s+1],n)}box(e,t,n,r,s,{ao:a=.55,su:o=1.12,y0:c=0}={}){let l=t/2,h=r/2,p=s.map(f=>f*a),u=s.map(f=>f*o),d=(f,g,_)=>this.v3(e,[f,g,_]),m=c,v=c+
n;return this.quad(d(-l,m,h),d(l,m,h),d(l,v,h),d(-l,v,h),p,s),this.quad(d(l,m,-h),d(-l,m,-h),d(-l,v,-h),d(l,v,-h),p,s),this.quad(d(l,m,h),d(l,m,-h),d(
l,v,-h),d(l,v,h),p,s),this.quad(d(-l,m,-h),d(-l,m,h),d(-l,v,h),d(-l,v,-h),p,s),this.quad(d(-l,v,h),d(l,v,h),d(l,v,-h),d(-l,v,-h),u),this}cil(e,t,n,r,s,a,{
ao:o=.6,su:c=1.1,y0:l=0,tappo:h=!0}={}){let p=a.map(f=>f*o),u=a.map(f=>f*c),d=new De().setFromMatrix4(e||Fc),m=(f,g,_)=>this.v3(e,[Math.cos(f)*g,_,Math.
sin(f)*g]),v=f=>(at.set(Math.cos(f)*r,t-n,Math.sin(f)*r).applyMatrix3(d).normalize(),[at.x,at.y,at.z]);for(let f=0;f<s;f++){let g=f/s*Math.PI*2,_=(f+1)/
s*Math.PI*2,x=m(g,t,l),y=m(_,t,l),b=m(_,n,l+r),M=m(g,n,l+r),A=v(g),L=v(_);this.tri(x,b,y,p,a,p,A,L,L),this.tri(x,M,b,p,a,a,A,A,L),h&&this.tri(this.v3(
e,[0,l+r,0]),b,M,u)}return this}sfera(e,t,n,r=14,{y:s=0,ao:a=.7}={}){let o=new De().setFromMatrix4(e||Fc),c=Math.ceil(r*.6),l=(h,p)=>{let u=p/r*Math.PI*
2,d=h/c*Math.PI,m=[Math.sin(d)*Math.cos(u),Math.cos(d),Math.sin(d)*Math.sin(u)],v=n.map(f=>f*(a+(1-a)*(m[1]*.5+.5)));return at.set(...m).applyMatrix3(
o).normalize(),[this.v3(e,[m[0]*t,m[1]*t+s,m[2]*t]),v,[at.x,at.y,at.z]]};for(let h=0;h<c;h++)for(let p=0;p<r;p++){let u=l(h,p),d=l(h+1,p),m=l(h+1,p+1),
v=l(h,p+1);h&&this.tri(u[0],v[0],m[0],u[1],v[1],m[1],u[2],v[2],m[2]),h<c-1&&this.tri(u[0],m[0],d[0],u[1],m[1],d[1],u[2],m[2],d[2])}return this}prisma(e,t,n,r,{
fianco:s=r,ao:a=.6}={}){let o=n/2,c=Math.max(...t.map(u=>u[1])),l=Math.min(...t.map(u=>u[1])),h=(u,d)=>d.map(m=>m*Wm(a,1.05,(u-l)/(c-l||1))),p=zn.triangulateShape(
t.map(u=>new re(...u)),[]);for(let u of p){let[d,m,v]=u.map(f=>t[f]);this.tri(this.v3(e,[d[0],d[1],o]),this.v3(e,[m[0],m[1],o]),this.v3(e,[v[0],v[1],o]),
h(d[1],s),h(m[1],s),h(v[1],s)),this.tri(this.v3(e,[v[0],v[1],-o]),this.v3(e,[m[0],m[1],-o]),this.v3(e,[d[0],d[1],-o]),h(v[1],s),h(m[1],s),h(d[1],s))}for(let u=0;u<
t.length;u++){let d=t[u],m=t[(u+1)%t.length],v=h(d[1],r),f=h(m[1],r),g=this.v3(e,[d[0],d[1],o]),_=this.v3(e,[d[0],d[1],-o]),x=this.v3(e,[m[0],m[1],-o]),
y=this.v3(e,[m[0],m[1],o]);this.tri(g,_,x,v,v,f),this.tri(g,x,y,v,f,f)}return this}geo(){let e=new Ge;return e.setAttribute("position",new be(this.p,3)),
e.setAttribute("normal",new be(this.n,3)),e.setAttribute("color",new be(this.c,3)),e}},Wm=(i,e,t)=>i+(e-i)*t;function mt(i,e,t,{srgb:n=!0,rep:r=!1,pix:s=!1}={}){
let a=document.createElement("canvas");a.width=i,a.height=e;let o=a.getContext("2d");t(o,i,e);let c=new Ia(a);return n&&(c.colorSpace=Bt),r&&(c.wrapS=
c.wrapT=mi),s?(c.magFilter=en,c.minFilter=vn,c.generateMipmaps=!1):c.anisotropy=8,c.ctx=o,c}var qa=5,nn=i=>{qa=i},Ee=()=>(qa=Math.imul(qa,1664525)+1013904223>>>
0,qa/4294967296);$e.prototype.da=function(i,e,t,{ao:n=1,su:r=1}={}){let s=e.index?e.toNonIndexed():e,a=s.attributes.position,o=s.attributes.normal,c=new De().
setFromMatrix4(i||Fc);e.computeBoundingBox();let l=e.boundingBox.min.y,h=e.boundingBox.max.y-l||1;for(let p=0;p<a.count;p++){at.fromBufferAttribute(a,
p);let u=(at.y-l)/h,d=typeof t=="function"?t(at.x,at.y,at.z):t,m=n+(r-n)*u;i&&at.applyMatrix4(i),this.p.push(at.x,at.y,at.z),at.fromBufferAttribute(o,
p).applyMatrix3(c).normalize(),this.n.push(at.x,at.y,at.z),this.c.push(d[0]*m,d[1]*m,d[2]*m),this.uv.push(0,0)}return this};$e.prototype.tornio=function(i,e,t,n,r){
return this.da(i,new cn(e.map(s=>new re(Math.max(1e-4,s[0]),s[1])),t),n,r)};function kc(i){return mt(128,128,(e,t,n)=>{let r=i==="cono"?null:i==="riga"?e.createLinearGradient(0,0,0,n):e.createRadialGradient(64,64,0,64,64,64);if(r)
i==="riga"?(r.addColorStop(0,"rgba(255,255,255,0)"),r.addColorStop(.5,"rgba(255,255,255,1)"),r.addColorStop(1,"rgba(255,255,255,0)")):(r.addColorStop(
0,"rgba(255,255,255,1)"),r.addColorStop(.35,"rgba(255,255,255,.45)"),r.addColorStop(1,"rgba(255,255,255,0)")),e.fillStyle=r,e.fillRect(0,0,t,n);else{let s=e.
createImageData(t,n);for(let a=0;a<n;a++)for(let o=0;o<t;o++){let c=o/t,l=(a/n-.5)*2,h=.16+.62*c,p=Math.max(0,1-(l/h)**2)*Math.max(0,1-c)**1.3*Math.min(
1,c*9),u=(a*t+o)*4;s.data[u]=s.data[u+1]=s.data[u+2]=255,s.data[u+3]=p*255}e.putImageData(s,0,0)}},{srgb:!1})}var zr=.016666666666666666,nd=24,Ke=(i,e,t)=>Math.max(e,Math.min(t,i)),qe=(i,e,t)=>i+(e-i)*t,Ze=i=>(i=Ke(i,0,1),i*i*(3-2*i)),kn=(i,e)=>(i%e+e)%e,id=(i,e)=>Math.
atan2(Math.sin(i-e),Math.cos(i-e)),ys=i=>{let e=i>>>0;return()=>(e=Math.imul(e,1664525)+1013904223>>>0,e/4294967296)};function rd(i,e){let t=e.scena,n=new fs,{P:r,N:s,LUNG:a}=e.T;n.background=new xe(t.sfondo),n.fog=new Ca(t.nebbia.colore,t.nebbia.gara[0],t.nebbia.gara[1]);
let o=new fs;o.background=new xe(t.riflessi.fondo);for(let[u,d,m,v,f,g,_,x]of t.riflessi.luci){let y=new Pe(new vt(v,f,g),new Qe({color:new xe(_).multiplyScalar(
x)}));y.position.set(u,d,m),o.add(y)}let c=new Ir(i);n.environment=c.fromScene(o,.03).texture,n.environmentIntensity=.55,c.dispose();let l={opaco:new ze(
{vertexColors:!0,roughness:.72,metalness:0}),lucido:new ze({vertexColors:!0,roughness:.24,metalness:.12}),cromo:new ze({vertexColors:!0,roughness:.16,
metalness:.9,envMap:n.environment,envMapIntensity:1.9}),luce:new Qe({vertexColors:!0})},h={S:n,C:e,mat:l,luci:{},FO:new $e,FL:new $e,FC:new $e,FN:new $e,
sfTondo:kc("tondo")},p=kc("riga");return h.metti=(u,d,{ombra:m=!0,riceve:v=!0}={})=>{let f=new Pe(u,d);return f.castShadow=m,f.receiveShadow=v,n.add(f),
f},h.alone=(u,d,m=p)=>new Qe({color:new xe(u),map:m,transparent:!0,opacity:d,blending:Ga,depthWrite:!1,side:Tn,fog:!0}),h.serie=(u,d)=>{let m=[],v=Math.
round(e.T.sDi(u)/a*s),f=d>u?Math.round(e.T.sDi(d)/a*s):s+Math.round(e.T.sDi(d)/a*s);for(;v<=f;v++)m.push(v);return m},h.nastro=(u,d,m,v,f)=>{let g=[],
_=[],x=[];u.forEach((M,A)=>{let L=r[kn(M,s)],N=(L.h??0)+v,B=typeof d=="function"?d(L):d;g.push(L.x+L.nx*(B-m),N,L.z+L.nz*(B-m),L.x+L.nx*(B+m),N,L.z+L.
nz*(B+m)),_.push(A*.1,0,A*.1,1),A&&x.push(A*2-2,A*2-1,A*2,A*2-1,A*2+1,A*2)});let y=new Ge;y.setAttribute("position",new be(g,3)),y.setAttribute("uv",new be(
_,2)),y.setIndex(x);let b=new Pe(y,f);return b.renderOrder=2,n.add(b),b},h.chiudi=()=>{h.metti(h.FO.geo(),l.opaco),h.metti(h.FL.geo(),l.lucido),h.metti(
h.FC.geo(),l.cromo),h.metti(h.FN.geo(),l.luce,{ombra:!1,riceve:!1}),h.tri=["FO","FL","FC","FN"].map(u=>h[u].p.length/9|0)},h}var Ya=new Map,Xm=52;function jm(i){let e=new DataView(i);if(e.getUint32(0)!==1414812211)throw Error("modello non riconosciuto");let t=e.getUint32(4,!0),
n=[8,12,16].map(u=>e.getUint32(u,!0)),r=20,s=new xe,a=new Float32Array(t*3),o=new Float32Array(t*3),c=new Float32Array(t*3),l=new Float32Array(t*3);for(let u=0;u<
t;u++){let d=r+u*16;for(let f=0;f<3;f++)a[u*3+f]=e.getInt16(d+f*2,!0)/8192,o[u*3+f]=e.getInt8(d+6+f)/127,c[u*3+f]=e.getInt8(d+9+f)/127;let m=e.getUint8(
d+15),v=m===3?1.5:m===1?1.25:1.12;s.setRGB(e.getUint8(d+12)/255,e.getUint8(d+13)/255,e.getUint8(d+14)/255,Bt),l[u*3]=s.r*v,l[u*3+1]=s.g*v,l[u*3+2]=s.b*
v}let h=new Ge;h.setAttribute("position",new lt(a,3)),h.setAttribute("normal",new lt(o,3)),h.setAttribute("liscia",new lt(c,3)),h.setAttribute("color",
new lt(l,3)),h.setIndex(new lt(new Uint16Array(i.slice(r+t*16)),1));let p=0;return n.forEach((u,d)=>{u&&h.addGroup(p,u,d),p+=u}),h.computeBoundingBox(),
h.computeBoundingSphere(),h}function ad(i,e,t=""){if(!Ya.has(i)){let n=fetch(`${e}${i}.bin${t&&"?v="+t}`).then(r=>{if(!r.ok)throw Error(`auto ${i}: ${r.
status}`);return r.arrayBuffer()}).then(jm);n.catch(()=>Ya.delete(i)),Ya.set(i,n)}return Ya.get(i)}var qm=()=>mt(64,64,i=>{let e=i.createRadialGradient(
32,32,0,32,32,32);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.55,"rgba(255,255,255,.85)"),e.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=
e,i.fillRect(0,0,64,64)},{srgb:!1});function Ym(i){i.matAuto??(i.matAuto=[new ze({vertexColors:!0,roughness:.22,metalness:.18,envMap:i.S.environment,envMapIntensity:1.15}),
new ze({vertexColors:!0,roughness:.75}),new Qe({vertexColors:!0})]),i.contorno??(i.contorno=new jt({side:Cc,uniforms:{s:{value:.0016}},vertexShader:"a\
ttribute vec3 liscia;uniform float s;void main(){vec4 q=modelViewMatrix*vec4(position,1.);vec3 n=normalize(normalMatrix*liscia);q.xyz+=n*s*-q.z;gl_Pos\
ition=projectionMatrix*q;}",fragmentShader:"void main(){gl_FragColor=vec4(.012,.008,.03,1.);}"})),i.contornoForte??(i.contornoForte=i.contorno.clone()),
i.matOmbra??(i.matOmbra=new Qe({map:qm(),color:"#1a0c08",transparent:!0,opacity:.62,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3}))}var sd=(i,e,t)=>{
let n=o=>o>.008856?Math.cbrt(o):7.787*o+.13793103448275862,r=n((i*.4124+e*.3576+t*.1805)/.95047),s=n(i*.2126+e*.7152+t*.0722),a=n((i*.0193+e*.1192+t*.9505)/
1.08883);return[116*s-16,500*(r-s),200*(s-a)]};function Zm(i,e){let t=i.attributes.color,n=i.attributes.position,r=i.index,s=i.groups[0]?.count??r.count,
a=new xe(e),o=sd(a.r,a.g,a.b),c=new R,l=new R,h=new R,p=0,u=0;for(let d=0;d<s;d+=3){let[m,v,f]=[0,1,2].map(x=>r.getX(d+x));c.fromBufferAttribute(n,m),
l.fromBufferAttribute(n,v),h.fromBufferAttribute(n,f);let g=Math.max(0,l.sub(c).cross(h.sub(c)).y),_=sd(t.getX(m)*.88,t.getY(m)*.88,t.getZ(m)*.88);p+=
g*Math.hypot(_[0]-o[0],_[1]-o[1],_[2]-o[2]),u+=g}return p/(u||1)}function od(i,e){Ym(i);let t=new wt,n=new Pe(e,i.matAuto),r=Zm(e,i.strada||"#808080"),
s=new Pe(e,r<Xm?i.contornoForte:i.contorno);n.castShadow=!0,n.receiveShadow=!0,t.add(n,s);let a=e.boundingBox,o=new Pe(new Mt((a.max.x-a.min.x)*1.5,(a.
max.z-a.min.z)*1.62).rotateX(-Math.PI/2),i.matOmbra);return o.position.y=.022,o.renderOrder=3,t.add(o),t.userData={ombra:o,stacco:r,corpo:n,lungo:a.max.
x-a.min.x,largo:a.max.z-a.min.z,alto:a.max.y},i.S.add(t),t}var Mi=new we,Vn=new pt,Wi=new R,Or=new R,Za=new yt(0,0,0,"YXZ"),ld=new R(1,1,1),Ja=new xe,Jm=new R(1,0,0),Xi=new we().makeScale(0,0,0),cd=(i,e=i.count)=>{
for(let t=0;t<e;t++)i.setMatrixAt(t,Xi);return i.instanceMatrix.needsUpdate=!0,i};function hd(i,{quota:e,tracce:t=null}={}){let{S:n}=i,r=(H,K,ce,oe={})=>{
let w=new ni(H,K,ce);return w.frustumCulled=!1,Object.assign(w,oe),cd(w),n.add(w),w},s=200,a=Array.from({length:s},()=>({v:0})),o=r(new vt(.1,.1,.1),new Qe,
s),c=0,l=!1;for(let H=0;H<s;H++)o.setColorAt(H,Ja.set("#fff"));let h=(H,K,ce,oe,w,T=4,E=4,I=1)=>{for(let P=0;P<oe;P++){let U=a[c=(c+1)%s],S=Math.random()*
6.283,D=Math.random()*T;Object.assign(U,{x:H,y:K,z:ce,a:Math.cos(S)*D,b:E*(.4+Math.random()),c:Math.sin(S)*D,v:.55+Math.random()*.4,s:.6+Math.random()}),
o.setColorAt(c,Ja.set(w).multiplyScalar(I))}o.instanceColor.needsUpdate=!0},p=56,u=Array.from({length:p},()=>({t:1})),d=r(new ii(1,1),new ze({color:"#\
fffaf2",roughness:1,emissive:"#fff1de",emissiveIntensity:.28,transparent:!0,opacity:.8,depthWrite:!1}),p,{renderOrder:5}),m=0,v=!1,f=(H,K,ce,oe,w,T=.2,E=.55)=>{
Object.assign(u[m=(m+1)%p],{x:H,y:K,z:ce,vx:oe,vz:w,r:T*(.8+Math.random()*.5),t:0,d:E*(.8+Math.random()*.4)})},g=1300,_=r(new Mt(.5,.11).rotateX(-Math.
PI/2),new Qe({transparent:!0,opacity:t?.opaco??.32,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),g,{renderOrder:1}),x=0;for(let H=0;H<g;H++)
_.setColorAt(H,Ja.set("#fff"));function y(H){let K=H.aria||H.cade||Math.abs(H.speed)<20?null:t?.colore(H);if(!K){H.tx=null;return}if(H.tx!=null&&Math.
hypot(H.rx-H.tx,H.rz-H.tz)<.4)return;let ce=H.tx==null?H.ra:Math.atan2(H.rz-H.tz,H.rx-H.tx),oe=H.tx==null;if(H.tx=H.rx,H.tz=H.rz,!oe){for(let w of[.2,
-.2])for(let T of H.deriva>.12?[-.34]:[-.1]){let E=H.rx+Math.cos(H.ra)*T-Math.sin(H.ra)*w,I=H.rz+Math.sin(H.ra)*T+Math.cos(H.ra)*w;x=(x+1)%g,_.setMatrixAt(
x,Mi.compose(Wi.set(E,e(E,I)+.025,I),Vn.setFromEuler(Za.set(0,-ce,0)),ld)),_.setColorAt(x,Ja.set(K))}_.instanceMatrix.needsUpdate=_.instanceColor.needsUpdate=
!0}}let b=new Vi(.1,1,9).rotateZ(Math.PI/2).translate(-.5,0,0),M=r(b,new Qe({color:new xe("#ff7a1e").multiplyScalar(1.7),transparent:!0,opacity:.92,depthWrite:!1}),
16,{renderOrder:5}),A=r(b,new Qe({color:new xe("#fff0a8").multiplyScalar(1.6)}),16,{renderOrder:6}),L=14,N=(()=>{let ce=[0,.035,0],oe=[];for(let T=1;T<=
5;T++)for(let E=0;E<40;E++){let I=E/40*6.2832,P=T/5,U=P*(1+.1*Math.sin(I*3+1)+.07*Math.sin(I*5+.4));ce.push(Math.cos(I)*U,.035*Math.sqrt(Math.max(0,1-
P**5)),Math.sin(I)*U*.86);let S=1+(T-1)*40+E,D=1+(T-1)*40+(E+1)%40;T===1?oe.push(0,D,S):oe.push(S-40,D-40,S,D-40,D,S)}let w=new Ge;return w.setAttribute(
"position",new be(ce,3)),w.setIndex(oe),w.computeVertexNormals(),w})(),B=r(N,new Sn({color:"#14101c",roughness:.08,metalness:.25,clearcoat:1,clearcoatRoughness:.05,
iridescence:1,iridescenceIOR:1.6}),L,{renderOrder:1,receiveShadow:!0}),z=r(new Ct(.035,.035,1,7).rotateZ(Math.PI/2).translate(.5,0,0),new ze({color:"#\
59636e",roughness:.35,metalness:.7}),8,{castShadow:!0}),O=new $e;O.da(ue(0,0,0),new Ct(.11,.13,.16,10).rotateZ(Math.PI/2),Se("#f2b233"));for(let H of[
0,2.094,4.189]){let K=new we().makeRotationX(H);O.da(K.clone().multiply(ue(.12,.1,0,0,0,.5)),new vt(.2,.05,.07),Se("#cfd6de")),O.da(K.clone().multiply(
ue(.26,.12,0,0,0,-.5)),new vt(.14,.045,.06),Se("#cfd6de"))}let k=r(O.geo(),new ze({vertexColors:!0,roughness:.3,metalness:.4}),8,{castShadow:!0}),V=H=>new ze(
{roughness:.28,metalness:.1,map:mt(128,128,K=>{K.fillStyle="#ffe27a",K.fillRect(0,0,128,128),K.fillStyle=H,K.fillRect(7,7,114,114),K.fillStyle="rgba(2\
55,255,255,.14)",K.fillRect(7,7,114,40),K.font='900 84px "Arial Black",Impact,system-ui',K.textAlign="center",K.textBaseline="middle",K.lineJoin="roun\
d",K.lineWidth=16,K.strokeStyle="#12264f",K.strokeText("?",64,70),K.fillStyle="#fff1b0",K.fillText("?",64,70)})}),Y=["#1478c8","#1a5fc0","#4fd4f2"].map(
V),j=[Y[0],Y[1],Y[2],Y[1],Y[0],Y[1]],Q=new vt(.54,.54,.54),$=new Qe({map:i.sfTondo,color:"#1d3f8a",transparent:!0,opacity:.5,depthWrite:!1});for(let H of j)
H.emissive=new xe("#1b4f9a"),H.emissiveIntensity=.22;let fe=Array.from({length:6},()=>{let H=new wt,K=new Pe(Q,j),ce=new Pe(new Mt(1.1,.9).rotateX(-Math.
PI/2),$);return K.castShadow=!0,ce.renderOrder=3,H.add(K,ce),H.visible=!1,H.userData={m:K,o:ce,k:1,su:!0},n.add(H),H});function ve(H,K,ce){if(l||a.some(
E=>E.v>0)){l=!1;for(let E=0;E<s;E++){let I=a[E];I.v>0?(l=!0,I.v-=K*1.4,I.b-=15*K,I.x+=I.a*K,I.y+=I.b*K,I.z+=I.c*K,o.setMatrixAt(E,Mi.compose(Wi.set(I.
x,I.y,I.z),Vn.setFromEuler(Za.set(I.v*9,I.v*7,0)),Or.setScalar(Math.max(.01,I.v)*I.s)))):o.setMatrixAt(E,Xi)}o.instanceMatrix.needsUpdate=!0}if(v||u.some(
E=>E.t<1)){v=!1;for(let E=0;E<p;E++){let I=u[E];if(I.t<1){v=!0,I.t+=K/I.d,I.x+=I.vx*K,I.z+=I.vz*K,I.y+=K*.55;let P=Math.exp(-K*3);I.vx*=P,I.vz*=P;let U=I.
r*(I.t<.35?Ze(I.t/.35):1-Ze((I.t-.35)/.65));d.setMatrixAt(E,U>.004?Mi.compose(Wi.set(I.x,I.y+U*.5,I.z),Vn.identity(),Or.set(U,U*.86,U)):Xi)}else d.setMatrixAt(
E,Xi)}d.instanceMatrix.needsUpdate=!0}let oe=0,w=0;for(let E of H.cars){if(y(E),E.deriva>.16&&E.speed>95&&!E.aria&&!E.cade&&K>0)for(E.fuma=(E.fuma||0)+
K*(14+26*Ke(E.deriva,0,.7));E.fuma>1;){E.fuma--;let I=Math.random()>.5?.2:-.2,P=E.rx-Math.cos(E.ra)*.4-Math.sin(E.ra)*I,U=E.rz-Math.sin(E.ra)*.4+Math.
cos(E.ra)*I;f(P,E.rh+.05,U,E.vxu*.22+(Math.random()-.5),E.vzu*.22+(Math.random()-.5),.13+.16*Ke(E.deriva,0,.8),.5)}if(E.turbo>0&&oe<8){let I=1+.25*Math.
sin(ce*61+E.id),P=Ze(Math.min(1,E.turbo*5));for(let U of[.13,-.13]){let S=E.rx-Math.cos(E.ra)*E.lungo*.48-Math.sin(E.ra)*U,D=E.rz-Math.sin(E.ra)*E.lungo*
.48+Math.cos(E.ra)*U;Vn.setFromEuler(Za.set(0,-E.ra,E.bec||0)),M.setMatrixAt(oe*2+(U>0?0:1),Mi.compose(Wi.set(S,E.rh+.2,D),Vn,Or.set(.95*I*P,1.15,1.15))),
A.setMatrixAt(oe*2+(U>0?0:1),Mi.compose(Wi,Vn,Or.set(.5*I*P,.62,.62)))}oe++,K>0&&Math.random()<.5&&f(E.rx-Math.cos(E.ra)*1.1,E.rh+.16,E.rz-Math.sin(E.
ra)*1.1,0,0,.12,.4)}if(E.preda&&w<8){let I=Wi.set(E.rx+Math.cos(E.ra)*E.lungo*.46,E.rh+.24,E.rz+Math.sin(E.ra)*E.lungo*.46).clone(),P=Or.set(E.preda.rx-
Math.cos(E.preda.ra)*E.preda.lungo*.46,E.preda.rh+.24,E.preda.rz-Math.sin(E.preda.ra)*E.preda.lungo*.46).clone(),U=I.distanceTo(P);U>.05&&(Vn.setFromUnitVectors(
Jm,P.clone().sub(I).normalize()),z.setMatrixAt(w,Mi.compose(I,Vn,new R(U,1,1))),k.setMatrixAt(w,Mi.compose(P,Vn,ld)),w++)}}for(let[E,I,P]of[[M,oe*2,16],
[A,oe*2,16],[z,w,8],[k,w,8]]){if(I||E.usati){for(let U=I;U<P;U++)E.setMatrixAt(U,Xi);E.instanceMatrix.needsUpdate=!0}E.usati=I,E.visible=I>0}let T=Math.
min(L,H.olio.length);if(T||B.usati){for(let E=0;E<L;E++){let I=H.olio[E];if(E<T){let P=Math.min(Ze(I.eta/.22),Ze(I.resta/.8))*I.r;B.setMatrixAt(E,P>.01?
Mi.compose(Wi.set(I.x,e(I.x,I.z)+.018,I.z),Vn.setFromEuler(Za.set(0,I.fase,0)),Or.set(P,1,P)):Xi)}else B.setMatrixAt(E,Xi)}B.instanceMatrix.needsUpdate=
!0}B.usati=T,B.visible=T>0,fe.forEach((E,I)=>{let P=H.scatole[I],U=E.userData;if(E.visible=!!P,!P)return;let S=P.pronta;S&&!U.su&&(U.k=0),!S&&U.su&&K>
0&&(h(P.x,.55,P.z,14,"#58d6f4",3.4,4,1.2),h(P.x,.55,P.z,8,"#ffe27a",3,4,1.2)),U.su=S,U.k=Ke(U.k+K*4.5,0,1);let D=S?Ze(U.k):0,F=e(P.x,P.z);E.visible=D>
.01,E.position.set(P.x,F,P.z),U.m.position.y=.52+Math.sin(ce*3.3+P.fase)*.07,U.m.rotation.y=ce*1.9+P.fase,U.m.scale.setScalar(D*(1+.12*Math.sin(Math.PI*
D))),U.o.position.y=.03,U.o.scale.setScalar(D)})}function ee(){for(let H of a)H.v=0;for(let H of u)H.t=1;l=v=!0,cd(_),x=0;for(let H of fe)H.userData.k=
1,H.userData.su=!0}return{schizzi:h,nuvola:f,anima:ve,azzera:ee,mostra(H){for(let K of[M,A,z,k,B])K.visible=H;for(let K of fe)K.visible=H}}}function ud({gradi:i=48,distanza:e=20,campo:t=31,avanti:n=2.2,molla:r=10,svolta:s=4,giu:a=1,massima:o=16}={}){let c={gradi:i,distanza:e,campo:t,giu:a,
x:0,z:0,px:0,pz:0,vx:0,vz:0,dx:1,dz:0},l=1-Math.exp(-zr*s);return c.posa=h=>{c.dx=Math.cos(h.a),c.dz=Math.sin(h.a),c.x=c.px=h.x/45+c.dx*n,c.z=c.pz=h.y/
45+c.dz*n,c.vx=c.vz=0},c.passo=h=>{c.px=c.x,c.pz=c.z,c.dx+=(Math.cos(h.a)-c.dx)*l,c.dz+=(Math.sin(h.a)-c.dz)*l,c.vx+=(r*r*(h.x/45+c.dx*n-c.x)-2*r*c.vx)*
zr,c.vz+=(r*r*(h.y/45+c.dz*n-c.z)-2*r*c.vz)*zr;let p=Math.hypot(c.vx,c.vz);p>o&&(c.vx*=o/p,c.vz*=o/p),c.x+=c.vx*zr,c.z+=c.vz*zr},c.dove=h=>[qe(c.px,c.
x,h),qe(c.pz,c.z,h)],c}function dd(i,e,{radice:t="assets/palco3d/auto/",versione:n="",calmo:r=!1,qualita:s=2}={}){let a=i.scena,{P:o,N:c}=i.T,l=new Aa({canvas:e,antialias:!1,
powerPreference:"high-performance"});l.shadowMap.enabled=!0,l.shadowMap.type=Du,l.shadowMap.autoUpdate=!1,l.outputColorSpace=xi,l.info.autoReset=!1;let h=rd(
l,i),p=h.S;h.strada=a.strada,a.costruisci(h),h.chiudi();let u=new ka(a.cielo[0],a.cielo[1],1),d=new Va("#ffffff",2),m={lato:25,su:22,giu:20,...a.ombre};
d.castShadow=!0,d.shadow.mapSize.set(2048,2048),Object.assign(d.shadow.camera,{left:-m.lato,right:m.lato,top:m.su,bottom:-m.giu,near:5,far:m.lontano||
90}),d.shadow.bias=-6e-4,d.shadow.normalBias=.035,p.add(u,d,d.target);let v=new Ht(30,2,1,260),f={soglia:[.72,1.5],bagliore:[.62,.85],esposizione:1.02,
vignetta:.62,colore:1,...a.immagine},g=new Ge;g.setAttribute("position",new be([-1,-1,0,3,-1,0,-1,3,0],3));let _=new Pr(-1,1,1,-1,0,1),x=new Pe(g);x.frustumCulled=
!1;let y=(ae,de)=>new jt({vertexShader:"varying vec2 u;void main(){u=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"varying \
vec2 u;"+ae,uniforms:de,depthTest:!1,depthWrite:!1}),b=y("uniform sampler2D t;uniform vec2 p,s;void main(){vec3 c=vec3(0.);for(int i=0;i<4;i++){vec2 o\
=vec2(float(i/2)*2.-1.,float(i-(i/2)*2)*2.-1.)*p;vec3 q=min(texture2D(t,u+o).rgb,vec3(6.));float l=max(q.r,max(q.g,q.b));c+=q*smoothstep(s.x,s.y,l);}g\
l_FragColor=vec4(c*.25,1.);}",{t:{value:null},p:{value:new re},s:{value:new re(...f.soglia)}}),M=y("uniform sampler2D t;uniform vec2 d;void main(){vec\
3 c=texture2D(t,u).rgb*.227;c+=(texture2D(t,u+d*1.385).rgb+texture2D(t,u-d*1.385).rgb)*.316;c+=(texture2D(t,u+d*3.231).rgb+texture2D(t,u-d*3.231).rgb)\
*.0703;gl_FragColor=vec4(c,1.);}",{t:{value:null},d:{value:new re}}),A=y("uniform sampler2D t,a,b;uniform float k,e,v0,sa;uniform vec2 bg;vec3 tono(ve\
c3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}void main(){vec3 c=texture2D(t,u).rgb+(texture2D(a,u).rgb*bg.x+texture2D(b,u).rgb*bg.\
y)*k;c=tono(c*e);c=max(vec3(0.),mix(vec3(dot(c,vec3(.3,.59,.11))),c,sa));vec2 v=u-.5;c*=1.-dot(v,v)*v0;c=mix(c*12.92,1.055*pow(max(c,0.),vec3(.41666))\
-.055,step(.0031308,c));gl_FragColor=vec4(c,1.);}",{t:{value:null},a:{value:null},b:{value:null},k:{value:1},e:{value:f.esposizione},v0:{value:f.vignetta},
sa:{value:f.colore},bg:{value:new re(...f.bagliore)}}),L={type:_i,depthBuffer:!1,generateMipmaps:!1},N,B,z,O,k,V=s,Y=0,j=0,Q=-1,$=1;function fe(ae=innerWidth,de=innerHeight){
if(ae===Y&&de===j&&V===Q||ae<2||de<2)return;Y=ae,j=de,Q=V,$=Math.min(devicePixelRatio||1,[1,1.35,2][V]);let Me=Math.round(ae*$),Ce=Math.round(de*$);l.
setPixelRatio(1),l.setSize(Me,Ce,!1);for(let pe of[N,B,z,O,k])pe?.dispose();N=new tn(Me,Ce,{type:L.type,samples:V?4:0}),l.setRenderTarget(N);let Ae=l.
getContext();L.type===_i&&Ae.checkFramebufferStatus(Ae.FRAMEBUFFER)!==Ae.FRAMEBUFFER_COMPLETE&&(L.type=On,N.dispose(),N=new tn(Me,Ce,{samples:V?4:0}));
let ge=pe=>new tn(Math.max(8,Me/pe|0),Math.max(8,Ce/pe|0),L);B=ge(4),z=ge(4),O=ge(10),k=ge(10),v.aspect=ae/de}let ve=(ae,de)=>{x.material=ae,l.setRenderTarget(
de),l.render(x,_)},ee=[],H=hd(h,{quota:i.terreno,tracce:a.tracce});async function K(ae){let de=await Promise.all(ae.map(Me=>ad(Me,t,n)));for(let Me of ee)
p.remove(Me);ee.length=0;for(let Me of de)ee.push(od(h,Me));return a.prepara?.(J),!0}let ce=new Pe(new Vi(.17,.34,4),new Qe({color:new xe(a.freccia||"\
#5dffd0").multiplyScalar(1.5)}));ce.rotation.x=Math.PI,p.add(ce);let oe=ud(i.telecamera),w={x:o[0].x,z:o[0].z},T={...a.luci[0],da:[...a.luci[0].da]},E=new xe(
a.luci[0].colore),I=new xe,P=new xe,U=new R,S=new R,D=new R,F=1,ne=0;function G(ae,de){let Me=a.luci.length-1,Ce=Ke(ae,0,1)*Me,Ae=Math.min(Me,Math.floor(
Ce)),ge=a.luci[Ae],pe=a.luci[Math.min(Me,Ae+1)],ke=Ce-Ae,Le=de<0?1:1-Math.exp(-de*1.6);for(let le in ge)typeof ge[le]=="number"&&(T[le]=qe(T[le],qe(ge[le],
pe[le],ke),Le));for(let le=0;le<3;le++)T.da[le]=qe(T.da[le],qe(ge.da[le],pe.da[le],ke),Le);E.lerp(I.set(ge.colore).lerp(P.set(pe.colore),ke),Le)}function te(ae,de,Me){
let[Ce,Ae]=oe.dove(Me);w.x=Ce,w.z=Ae+oe.giu,F=ae.pano;let ge=v.aspect,pe=oe.gradi*Math.PI/180,ke=oe.distanza,Le=[w.x,Math.sin(pe)*ke,w.z+Math.cos(pe)*
ke,w.x,.3,w.z-.2,oe.campo],le=a.pano.largo;if(F>0){let Kt=le.angolo+(r?0:Math.sin(ne*.11)*(le.oscilla??.2)),jn=[le.centro[0]+Math.sin(Kt)*le.raggio,le.
quota,le.centro[1]+Math.cos(Kt)*le.raggio,...le.guarda,le.campo];for(let W=0;W<7;W++)Le[W]=qe(Le[W],jn[W],F)}J.vista&&Le.splice(0,7,...J.vista),v.position.
set(Le[0],Le[1],Le[2]),v.lookAt(Le[3],Le[4],Le[5]),v.fov=Le[6],F>0&&ae.sposta?v.setViewOffset(1e3,1e3/ge,ae.sposta[0]*F,ae.sposta[1]/ge*F,1e3,1e3/ge):
v.clearViewOffset(),v.updateProjectionMatrix();let Ue=a.nebbia;p.fog.near=qe(Ue.gara[0],Ue.pano[0],F),p.fog.far=qe(Ue.gara[1],Ue.pano[1],F),G(ae.avanzata,
de);let We=d.shadow.camera,Ut=a.ombre?.pano?qe(1,a.ombre.pano,F):1;We.k!==Ut&&(We.k=Ut,We.left=-m.lato*Ut,We.right=m.lato*Ut,We.top=m.su*Ut,We.bottom=
-m.giu*Ut,We.updateProjectionMatrix()),d.target.position.set(qe(w.x,le.centro[0],F),0,qe(w.z-2,le.centro[1],F)),D.set(T.da[0],T.da[1],T.da[2]+2).normalize(),
U.set(0,1,0).cross(D).normalize(),S.copy(D).cross(U);let sn=d.target.position,Wt=2*m.lato*Ut/2048;sn.addScaledVector(U,-kn(sn.dot(U),Wt)).addScaledVector(
S,-kn(sn.dot(S),Wt)),d.position.copy(sn),d.position.x+=T.da[0],d.position.y+=T.da[1],d.position.z+=2+T.da[2],u.intensity=T.cielo,d.intensity=T.sole,d.
color.copy(E),p.environmentIntensity=T.ambiente,a.accendi?.(h,T)}let J={R:l,S:p,W:h,cam:v,cv:w,C:i,corpi:ee,freccia:ce,E:H,schizzi:H.schizzi,nuvola:H.
nuvola,tele:oe,vicinoA(ae,de){return Math.max(0,1-Math.hypot(ae-w.x,de-w.z)/20)}};function se(ae,de,Me=1){ne+=de,fe();let Ce=ne;ae.cars.forEach((pe,ke)=>{
let Le=ee[ke];if(!Le)return;pe.lungo=Le.userData.lungo;let le=(Ut,sn)=>i.terreno(pe.rx+Math.cos(pe.ra)*Ut-Math.sin(pe.ra)*sn,pe.rz+Math.sin(pe.ra)*Ut+
Math.cos(pe.ra)*sn),Ue=pe.pend||0,We=0;pe.aTerra&&(Ue=Ke(Math.atan2(le(.36,0)-le(-.36,0),.72),-.7,.7),We=Ke(Math.atan2(le(0,.24)-le(0,-.24),.48),-.5,.5)),
pe.bec=qe(pe.bec||0,Ue,1-Math.exp(-de*14)),pe.rol=qe(pe.rol||0,-pe.sterzo*Ke(pe.speed/300,0,1)*.085-We+(pe.scuote||0),1-Math.exp(-de*12)),Le.position.
set(pe.rx,pe.rh+.005,pe.rz),Le.rotation.set(pe.rol,-pe.ra,pe.bec,"YXZ"),Le.visible=!pe.via&&!(pe.grazia>0&&(Ce*12|0)%2),Le.userData.ombra.visible=pe.aTerra&&
!pe.cade}),te(ae,de,Me),a.anima?.(h,ae,de,Ce,J),H.anima(ae,de,Ce);let Ae=ae.cars[ae.io];Ae&&(ce.position.set(Ae.rx,Ae.rh+1.55+Math.sin(Ce*5)*.08,Ae.rz),
ce.rotation.y=Ce*2.4),ce.visible=!!Ae&&ae.pano<.6&&!Ae.via,l.info.reset(),l.shadowMap.needsUpdate=!0,l.setRenderTarget(N),l.render(p,v);let ge=V?1:0;if(ge){
b.uniforms.t.value=N.texture,b.uniforms.p.value.set(1/N.width,1/N.height),ve(b,B);let pe=(ke,Le,le,Ue)=>{M.uniforms.t.value=ke.texture,M.uniforms.d.value.
set(le/ke.width,Ue/ke.height),ve(M,Le)};pe(B,z,1,0),pe(z,B,0,1),pe(B,O,1.4,0),pe(O,k,0,1),pe(k,O,1.5,0),pe(O,k,0,1.5)}A.uniforms.t.value=N.texture,A.uniforms.
a.value=B.texture,A.uniforms.b.value=k.texture,A.uniforms.k.value=ge*.95,ve(A,null)}function _e(ae){H.azzera(),oe.posa(ae),a.nuova?.(J),G(0,-1)}return{
app:J,R:l,cam:v,tele:oe,corpi:ee,schiera:K,disegna:se,misura:fe,nuovaGara:_e,get qualita(){return V},set qualita(ae){V=Ke(ae,0,2)},get dpr(){return $},
conto(){return{chiamate:l.info.render.calls,triangoli:l.info.render.triangles,geometrie:l.info.memory.geometries,trame:l.info.memory.textures}},chiudi(){
for(let ae of[N,B,z,O,k])ae?.dispose();l.dispose()}}}function Vc(i,{punti:e=1400,chiuso:t=!0}={}){let n=i.length,r=t?n:n-1,s=(y,b)=>i[t?kn(y,n):Ke(y,0,n-1)][b],a=(y,b,M,A,L)=>.5*(2*b+(M-y)*L+(2*y-5*b+4*M-
A)*L*L+(3*b-y-3*M+A)*L*L*L),o=(y,b)=>{let M=Math.floor(y),A=y-M;return a(s(M-1,b),s(M,b),s(M+1,b),s(M+2,b),A)},c=[];for(let y=0;y<r;y++)for(let b=0;b<
12;b++){let M=y+b/12;c.push({f:M,x:o(M,0),z:o(M,1),w:o(M,2)})}t||c.push({f:r,x:i[n-1][0],z:i[n-1][1],w:i[n-1][2]});let l=c.length,h=[0],p=t?l:l-1;for(let y=1;y<=
p;y++){let b=c[y-1],M=c[y%l];h.push(h[y-1]+Math.hypot(M.x-b.x,M.z-b.z))}let u=h.at(-1),d=e,m=[],v=0;for(let y=0;y<d;y++){let b=t?u*y/d:u*y/(d-1);for(;v<
p-1&&h[v+1]<b;)v++;let M=c[v],A=c[(v+1)%l],L=(b-h[v])/(h[v+1]-h[v]);m.push({s:b,i:y,f:qe(M.f,v+1===l?n:A.f,L),x:qe(M.x,A.x,L),z:qe(M.z,A.z,L),w:qe(M.w,
A.w,L)})}let f=y=>m[t?kn(y,d):Ke(y,0,d-1)],g=u/(t?d:d-1);for(let y of m){let b=f(y.i-2),M=f(y.i+2);y.a=Math.atan2(M.z-b.z,M.x-b.x),y.nx=-Math.sin(y.a),
y.nz=Math.cos(y.a)}for(let y of m)y.k=id(f(y.i+6).a,f(y.i-6).a)/(12*g);let _=y=>{let b=0,M=d-1;for(;b<M;){let A=b+M>>1;m[A].f<y?b=A+1:M=A}return m[b].
s};return{P:m,N:d,M:n,LUNG:u,passo:g,chiuso:t,sDi:_,iDi:y=>t?Math.round(_(y)/u*d)%d:Math.round(_(y)/g)}}var $a=globalThis.TTRCore,Km=$a.COURSE_Y_SHIFT,Hc=129/45,$m=$a.routeAnchors.map(([i,e])=>[i/45,(e+Km)/45,Hc]),Qa=Vc($m),{P:Zt,N:ji}=Qa;for(let i of Zt){
let e=2*Hc;for(let t of Zt){let n=kn(i.i-t.i,ji);Math.min(n,ji-n)*Qa.passo>9&&(e=Math.min(e,Math.hypot(i.x-t.x,i.z-t.z)))}i.w=Math.min(Hc,e/2-.03)}var Fr=i=>Zt[Math.
round(i*ji)%ji],Wc=(i,e)=>{let t=Fr(i);return{x:t.x+t.nx*e,z:t.z+t.nz*e,a:t.a,i:t.i}},Yt=i=>i/45,ri={x:38,z:20.45,r:1.22};function et(i,e){let t=.16*Math.
sin((i-12)*.52)**2*Ze((i-12)/4)*Ze((33-i)/4)*Ze((e-23)/2)*Ze((30.5-e)/1.3),n=Math.hypot(i-37.6,e-20),r=Ze((i-37.4)/5);return t+=.85*Ze((n-6.6)/3.2)*Ze(
(14-n)/3)*r,t}var Ss=(i,e,t)=>{let n=e-i.a.x,r=t-i.a.z;return{u:n*i.dir[0]+r*i.dir[1],v:-n*i.dir[1]+r*i.dir[0]}},Ts=(i,e,t)=>({x:i.a.x+i.dir[0]*e-i.dir[1]*
t,z:i.a.z+i.dir[1]*e+i.dir[0]*t}),En={x:29.672,z:3.205},An={x:12.13,z:5.26},Gn=Math.hypot(An.x-En.x,An.z-En.z),He={a:En,b:An,lungo:Gn,dir:[(An.x-En.x)/
Gn,(An.z-En.z)/Gn],alto:1.33,mezza:1.24,fetta:Gn*.15,da:Gn*.345,fino:Gn*.85},qi=Vc([[33.6,4.75,1.9],[31.7,3.75,1.6],[En.x,En.z,1.3],[qe(En.x,An.x,.33),
qe(En.z,An.z,.33),1.24],[qe(En.x,An.x,.67),qe(En.z,An.z,.67),1.24],[An.x,An.z,1.35],[10.3,5.95,1.8],[8.5,7.2,2.1]],{punti:260,chiuso:!1}),Qm=i=>i<He.fetta?
He.alto*i/He.fetta:i<He.da?null:He.alto*Ke((Gn-i)/(Gn-He.fino),0,1);for(let i of qi.P){let{u:e}=Ss(He,i.x,i.z);i.h=e>0&&e<Gn?Qm(e)??He.alto:0,i.bordo=
e>.35&&e<Gn-.4?"cordolo":"libero"}var eg=qi.P.filter(i=>i.bordo==="libero"),gd=(i,e,t=0)=>eg.some(n=>Math.hypot(n.x-i,n.z-e)<n.w+t),Hn=Fr(.747),Gc=[Math.
cos(Hn.a),Math.sin(Hn.a)],Cn={p:.747,a:{x:Hn.x+Hn.nx*Yt(23.6)-Gc[0]*.62,z:Hn.z+Hn.nz*Yt(23.6)-Gc[1]*.62},dir:Gc,lungo:1.2,largo:Yt(102.4),alto:.34,manico:1.5},
Ms=Fr(.7595),Xc={x:Ms.x+Ms.nx*Yt(32),z:Ms.z+Ms.nz*Yt(32),a:Ms.a,rx:1.62,rz:2.16,collo:{x:17.95,z:10.95,r:.62}},Ft=Xc,pd=Math.atan2(Ft.collo.z-Ft.z,Ft.
collo.x-Ft.x),tg=Math.hypot(Ft.collo.z-Ft.z,Ft.collo.x-Ft.x);function jc(i){let e=i-Ft.a,t=1/Math.hypot(Math.cos(e)/Ft.rx,Math.sin(e)/Ft.rz),n=Math.atan2(
Math.sin(i-pd),Math.cos(i-pd));return Math.max(t*(1+.07*Math.sin(i*3+1)+.05*Math.sin(i*5)),Math.abs(n)<1.2?Math.min(tg,Ft.collo.r/Math.max(.02,Math.abs(
Math.sin(n)))):0)}var si=(i,e,t=0)=>Math.hypot(i-Ft.x,e-Ft.z)<jc(Math.atan2(e-Ft.z,i-Ft.x))+t,Rn={...Wc(.502,Yt(-32)),r:.74,alto:.27},fd=$a.trackPoint(
.46),md=$a.trackPoint(.64),bs=[[fd.x,fd.y],[1440,505],[1410,426],[1370,362],[1330,335],[1290,320],[1225,315],[md.x,md.y]].map(([i,e])=>[Yt(i),Yt(e)]),
ng=(i,e)=>{let t=1e9;for(let n=1;n<bs.length;n++){let[r,s]=bs[n-1],[a,o]=bs[n],c=a-r,l=o-s,h=Ke(((i-r)*c+(e-s)*l)/(c*c+l*l),0,1);t=Math.min(t,Math.hypot(
i-r-c*h,e-s-l*h))}return t},vd=(i,e,t=0)=>ng(i,e)<2.02+t&&e<11.4&&e>7&&i>29.2;function ws(i,e){let t=et(i,e),n=Ss(Cn,i,e);n.u>=0&&n.u<=Cn.lungo&&n.v>=
0&&n.v<=Cn.largo&&(t+=Cn.alto*n.u/Cn.lungo);let r=Math.hypot(i-Rn.x,e-Rn.z)/Rn.r;return r<1&&(t+=Rn.alto*(1-r*r)),t}for(let i of Zt)i.h=ws(i.x,i.z);var Dv=[
[.036,-57],[.05,-54],[.065,-50]].map(([i,e])=>({p:i,...Wc(i,Yt(e)),rx:Yt(98.9),rz:Yt(52.9)})),Nv=[.22,.39,.91].flatMap(i=>[-1,1].map(e=>({p:i,...Wc(i,
e*Yt(57.6)),rx:Yt(72),rz:Yt(38.4),lato:e}))),ai={x:12.6,z:19.4,r:2.6},eo={x:21.2,z:20.4,r:2.35},bi={x:16.75,z:22,r:.92},qt={x:18.55,z:9.65,r:1.02,dir:[
-.42,.907]},Jt={x:30.6,z:-2.9,w:6.4,d:3.4,h:4.3},Yi={x:3.4,z:-.4,r:3.5},qc={x:9.9,z:13.1,r:1.2},to={x:28.3,z:10.35,r:.95},Zi={x:34.35,z:8.72,r:.55},Ji={
x:45.3,z:10.4,r:1.6},no={x:46.7,z:25.6,r:1.2},io={x:45.4,z:4.2,r:2.9},Ka={x:43.6,z:-2.4,r:1.3},ro={x:37.4,z:-1.8,r:1.8},Yc={x:49.2,z:.6,r:1.6},Zc={x:49.4,
z:-3.6,r:1.9},so={x:36.4,z:1.1,r:1.3},ao={x:20.4,z:-1.9,r:2.1},Jc=[[2.2,17.9,.98],[24.7,19.8,.7],[16.6,19.2,.7],[13.3,1.2,1.05],[10.4,.1,.95],[2.6,30,
1],[44.6,28.9,.9]].map(([i,e,t])=>({x:i,z:e,r:t})),Kc=[12.3,13.6,14.9].map(i=>({x:i,z:23,r:.42})),Br=Zt[0],oo=[1,-1].map(i=>({x:Br.x+Br.nx*i*(Br.w+.9),
z:Br.z+Br.nz*i*(Br.w+.9),r:.72,lato:i})),wn=(i,...e)=>e.map(t=>({x:t.x,z:t.z,r:t.r,tipo:i})),kr=[...wn("tazza",ri,Yi),...wn("scodella",ai),...wn("piat\
to",eo,io),...wn("lattiera",bi),...wn("uovo",...Kc),...wn("macaron",...oo),...wn("biscotto",...Jc),...wn("vaso",{...qt,r:1},{x:qt.x-qt.dir[0]*1.1,z:qt.
z-qt.dir[1]*1.1,r:1}),...[3.1,3.35,3.6].map(i=>({x:Hn.x+Hn.nx*i,z:Hn.z+Hn.nz*i,r:.22,tipo:"manico"})),...wn("barattolo",ao,qc,to,Zi,Ji,no,ro,Yc,Zc,so),
...wn("scatola",...[-2.4,0,2.4].map(i=>({...Ka,x:Ka.x+i}))),...wn("tostapane",...[-1.8,0,1.8].map(i=>({x:Jt.x+i,z:Jt.z,r:1.7})))];var Wn=globalThis.TTRCore,ig=1.5;function _d(){let i={cars:[],io:0,latte:null,zucchero:null,fetta:null,ponte:!1,pioggia:!1,mobili:[],molla:0,avanzata:0,
pano:1,olio:[],scatole:[],cordoli:[],partita:!1,t:0},e=ys(7),t=null;function n(l){t=l,e=ys(1+Math.floor((l.time||0)*997)+l.cars.length*13),Object.assign(
i,{latte:null,zucchero:null,fetta:null,ponte:!1,pioggia:!1,molla:0,avanzata:0,pano:1,partita:!1,t:0}),i.io=Math.max(0,l.cars.indexOf(l.player)),i.cordoli.
length=0,i.mobili=r(),i.cars=l.cars.map((h,p)=>({id:p,modello:h.profile.id,c:h,rx:h.x/45,rz:h.y/45,ra:h.a,rh:0,vz:0,sh:0,sv:0,prima:{},lungo:(h.length||
45)/45,deriva:0,speed:0,sterzo:0}))}function r(){let l=[],h=(u,d,m)=>{let v;for(let f=0;f<9;f++){let g=Fr(u+e()*d),_=m(g);if(v={x:g.x+g.nx*_,z:g.z+g.nz*
_},l.every(x=>Math.hypot(x.x-v.x,x.z-v.z)>.85))break}return v},p={vx:0,vz:0,vy:0,gx:0,gz:0,y:null,colpo:0};for(let u=0;u<14;u++)l.push({...p,...h(.325,
.085,d=>(e()-.5)*2*(d.w-.5)),r:.27,tipo:"mandorla",attrito:2,giro:e()*6});for(let u=0;u<7;u++)l.push({...p,...h(.83,.05,()=>1.4+e()*1.1),r:.32,tipo:"m\
irtillo",attrito:1.1,giro:0});return l}function s(l){for(let h of i.mobili){if(h.attesa>0){h.attesa-=l;continue}let p=et(h.x,h.z);if(h.y??(h.y=p),h.colpo=
Math.max(0,h.colpo-l),h.y<p+.6){for(let d of i.cars)if(!d.via&&!d.inAlto)for(let m of[.3,-.3]){let v=h.x-d.rx-Math.cos(d.ra)*m,f=h.z-d.rz-Math.sin(d.ra)*
m,g=Math.hypot(v,f),_=h.r+.3;if(g>=_||g<1e-6)continue;let x=v/g,y=f/g,b=d.vxu*x+d.vzu*y,M=h.vx*x+h.vz*y;if(h.x+=x*(_-g),h.z+=y*(_-g),b>M){let A=(b-M)*
1.2;h.vx+=x*A,h.vz+=y*A,h.vy=Math.min(4.2,1+A*.5),h.colpo=.25}}}h.x+=h.vx*l,h.z+=h.vz*l;let u=Math.exp(-(h.attrito??2.4)*l);h.vx*=u,h.vz*=u,h.gx+=h.vz*
l/h.r,h.gz-=h.vx*l/h.r,h.y>p||h.vy>0?(h.vy-=nd*l,h.y+=h.vy*l,h.y<=p&&(h.y=p,h.vy=h.vy<-2.2?-h.vy*.42:0)):h.y=p}}function a(l,h,p){if(!l?.def)return null;
let u=l.def,d=t.environmentEvents.elapsed-l.at;return{x:u.x/45,z:u.y/45,a:u.a,rx:u.rx/45,rz:u.ry/45,i:3+(u.p*1e3|0)%17,eta:d,avviso:u.warning??p,livello:h?.
level||0,lato:u.side||1}}function o(l,h,p){l!==t&&n(l),i.t+=p,i.partita=l.countdown<=0;let u=l.regole3d,d=window.TTREnvironmentEvents,m=l.environmentEvents,
v=Math.max(...l.cars.map(_=>Wn.racePosition(_))),f=l.player;i.avanzata=Ke((f.done?3:Wn.racePosition(f))/3,0,1),i.via=l.countdown>0?l.countdown:performance.
now()<(l.startGreenUntil||0)?0:null;let g=l.finished||f.done?null:l.countdown>0?Ze((l.countdown-.55)/2.45):0;if(g!=null?(i.pano=g,i.fineDa=0):(i.fineDa=
(i.fineDa||0)+p,i.pano=Ze((i.fineDa-.5)/3.2)),i.latte=m?.active?.def?.kind==="milk"?a(m.active,d.zone(m),2):null,i.zucchero=m?.sugar?a(m.sugar,d.sugarZone(
m),1.2):null,i.ponte=u?u.aperto:!0,i.fetta=u?u.pane==null?null:Ke((l.time-u.pane)/ig,0,1):1,!i.pioggia&&v>=2.2){i.pioggia=!0;for(let _=0;_<24;_++){let x=Fr(
.315+e()*.1),y=(e()-.5)*5.6;i.mobili.push({vx:(e()-.5)*2,vz:(e()-.5)*2,vy:-2,gx:0,gz:0,r:.27,x:x.x+x.nx*y,z:x.z+x.nz*y,y:13,attesa:.2+_*.1,tipo:"mando\
rla",giro:e()*6,colpo:0,attrito:2})}}i.molla=Math.max(0,i.molla-p*.9),l.cars.forEach((_,x)=>c(i.cars[x],_,h(_),p));for(let _ of i.cars){let x=_.c.claw>
0&&_.c.clawTarget;_.preda=x?i.cars[l.cars.indexOf(x)]:null}p>0&&s(Math.min(p,.05)),i.olio=l.oils.filter(_=>_.owner!==-1).slice(-14).map(_=>(_.nata3d??
(_.nata3d=l.time),{x:_.x/45,z:_.y/45,r:_.r/45,fase:_.phase||0,resta:Math.max(0,_.t),eta:l.time-_.nata3d+.02})),i.scatole=l.pickups.map(_=>({x:_.x/45,z:_.
y/45,fase:_.phase||0,pronta:!(_.cool>0)})),i.cordoli=u?u.colpi.splice(0):[];for(let _ of i.cordoli){let x=i.cars[_.auto];x&&!_.struscia&&(x.sv=Math.max(
x.sv,1.5+1.4*Ke(_.forza/260,0,1)),x.scossa=.28,x.latoScossa=_.lato)}return i}function c(l,h,p,u){let d=p.x/45,m=p.y/45,v=l.prima,f=Wn.breakfastBridge;
Object.assign(l,{rx:d,rz:m,ra:p.a,speed:h.speed,sterzo:h.steer||0,grazia:h.respawnGrace||0,turbo:h.boost||0,via:!!h.eliminated});let g=-Math.sin(h.a)*
(h.skidVX||0)+Math.cos(h.a)*(h.skidVY||0);l.vxu=(Math.cos(h.a)*h.speed+(h.hitVX||0)+(h.skidVX||0))/45,l.vzu=(Math.sin(h.a)*h.speed+(h.hitVY||0)+(h.skidVY||
0))/45,l.deriva=Math.abs(Math.atan2(g,Math.max(60,Math.abs(h.speed))));let _=p.jump>0,x=_&&!h.onBridge,y=h.jumpTotal||1.13,b=_?Ke(1-p.jump/y,0,1):0,M=ws(
d,m),A=M;if(x&&!v.lama&&(l.pieno=h.speed>.9*h.profile.max,l.alto0=l.rh,l.salto=0,i.molla=1,l.parte=!0),l.capriola=x&&l.pieno,l.volo=b,l.lama=x,l.durataVolo=
y,h.onBridge){let N=Wn.breakfastProjection(p).t;A=Wn.breakfastSurfaceHeight(N)/45+(_?Math.sin(Math.PI*b)*.55:0)}else h.bridgeFalling>0?A=Math.max(M,Wn.
breakfastRenderHeight(h)/45):x&&(A=qe(Math.max(l.alto0??M,M),M,b)+4*(l.pieno?2.1:1.75)*b*(1-b));l.sv-=20*u,l.sh=Math.max(0,l.sh+l.sv*u),l.sh<=0&&(l.sv=
Math.max(0,l.sv)),!_&&!h.onBridge&&(A+=l.sh),l.scossa=Math.max(0,(l.scossa||0)-u),l.scuote=l.scossa>0?Math.sin(i.t*46)*.16*l.scossa/.28:0;let L=u>0?Ke(
(A-l.rh)/u,-9,9):0;l.vz=qe(l.vz,L,.4),l.aria=_,l.inAlto=_||h.onBridge,l.cade=h.bridgeFalling>0,l.aTerra=!_&&!h.onBridge&&!l.cade,l.pend=_?Ke(l.vz*.06,
-.38,.38):h.onBridge?Math.atan2((Wn.breakfastSurfaceHeight(Wn.breakfastProjection(p).t+.02)-Wn.breakfastSurfaceHeight(Wn.breakfastProjection(p).t-.02))/
45,.04*f.length/45)*Math.cos(p.a-f.angle):l.cade?.3:0,l.atterra=v.aria&&!l.aria,l.rh=A,l.sup=l.aTerra?h.wasInJam?"marmellata":h.environmentContact==="\
milk"?"latte":h.sugarResidueContact?"zucchero":null:null,v.lama=x,v.aria=l.aria}return{g:i,nuova:n,quadro:o}}var lo={x0:-1.8,x1:51.6,z0:-5.8,z1:34},$c=()=>mt(512,512,i=>{i.fillStyle="#fff4e2",i.fillRect(0,0,512,512),i.fillStyle="rgba(234,112,98,.37)",i.fillRect(
0,0,256,512),i.fillRect(0,0,512,256);for(let e=0;e<512;e+=4)i.fillStyle=e%8?"rgba(255,255,255,.10)":"rgba(110,20,20,.055)",i.fillRect(e,0,2,512),i.fillRect(
0,e,512,2);i.strokeStyle="rgba(190,60,56,.26)",i.lineWidth=3;for(let e of[10,246])i.strokeRect(e,-9,0,530),i.strokeRect(-9,e,530,0)},{rep:!0}),xd=()=>mt(
512,512,i=>{nn(4);for(let e=0;e<4;e++){let t=e*128,n=["#b9743c","#c17c42","#ad6a35","#bd7840"][e];i.fillStyle=n,i.fillRect(0,t,512,128);for(let r=0;r<
46;r++){let s=t+Ee()*128,a=.6+Ee()*2;i.fillStyle=Ee()>.5?"rgba(80,36,10,.16)":"rgba(255,214,150,.12)",i.beginPath(),i.moveTo(0,s);for(let o=0;o<=512;o+=
32)i.lineTo(o,s+Math.sin(o/80+r)*3);for(let o=512;o>=0;o-=32)i.lineTo(o,s+a+Math.sin(o/80+r)*3);i.fill()}i.fillStyle="rgba(50,20,5,.55)",i.fillRect(0,
t,512,3),i.fillStyle="rgba(255,220,170,.25)",i.fillRect(0,t+3,512,2),i.fillStyle="rgba(50,20,5,.5)",i.fillRect(e*197%512,t,3,128)}},{rep:!0}),yd=()=>mt(
256,256,i=>{nn(8);let e=i.createImageData(256,256);for(let t=0;t<65536;t++){let n=Ee()*255,r=Ee()>.86?255:90+Ee()*90;e.data.set([n,r,0,255],t*4)}i.putImageData(
e,0,0)},{rep:!0,srgb:!1}),Md=()=>mt(1024,764,(i,e,t)=>{let n=lo,r=e/(n.x1-n.x0),s=t/(n.z1-n.z0),a=v=>(v-n.x0)*r,o=v=>(v-n.z0)*s,c=v=>v*v*(3-2*v);i.fillStyle=
"#000",i.fillRect(0,0,e,t);let l=(v,f,g)=>{i.globalCompositeOperation="lighten";let _=v.length;for(let x=0;x<8;x++){i.fillStyle=`rgb(${Math.round(g*c(
(x+1)/8))},0,0)`,i.beginPath();let y=(b,M)=>{let A=v[b],L=Math.max(.1,A.w+.25-x*.12)*M;return[a(A.x+A.nx*L),o(A.z+A.nz*L)]};for(let b=0;b<_-(f?0:1);b++){
let M=(b+1)%_;i.moveTo(...y(b,1)),i.lineTo(...y(M,1)),i.lineTo(...y(M,-1)),i.lineTo(...y(b,-1)),i.closePath()}i.fill("nonzero")}},h=qi.P.filter(v=>v.bordo===
"libero");l(Zt,!0,235),l(h.filter(v=>v.i<110),!1,220),l(h.filter(v=>v.i>110),!1,220),l(bs.slice(1,6).map(([v,f],g,_)=>{let x=_[Math.max(0,g-1)],y=_[Math.
min(_.length-1,g+1)],b=y[0]-x[0],M=y[1]-x[1],A=Math.hypot(b,M);return{x:v,z:f,nx:-M/A,nz:b/A,w:1.75}}),!1,235),i.globalCompositeOperation="lighter";for(let[
v,f]of[[7,9],[4,11],[2,12]]){i.strokeStyle=`rgb(0,0,${f})`,i.lineWidth=v;for(let g of[-.9,.15,1.1])i.beginPath(),Zt.forEach((_,x)=>{let y=g+Math.sin(_.
f*1.7)*.5,b=a(_.x+_.nx*y),M=o(_.z+_.nz*y);x?i.lineTo(b,M):i.moveTo(b,M)}),i.stroke()}let p=(v,f,g,_=190,x=1.34)=>{let y=i.createRadialGradient(a(v),o(
f),g*r*.55,a(v),o(f),g*r*x);y.addColorStop(0,`rgb(0,${_},0)`),y.addColorStop(1,"rgb(0,0,0)"),i.fillStyle=y,i.fillRect(a(v)-g*r*2,o(f)-g*s*2,g*r*4,g*s*
4)};for(let v of kr)["tostapane","scatola","manico"].includes(v.tipo)||p(v.x,v.z+v.r*.08,v.r,v.tipo==="biscotto"?130:180);let u=(v,f,g,_,x)=>{i.save(),
i.translate(a(v),o(f)),i.rotate(g);for(let y=0;y<7;y++){let b=(6-y)*2;i.fillStyle="rgb(0,26,0)",i.fillRect(-_/2*r-b,-x/2*s-b,_*r+b*2,x*s+b*2)}i.restore()},
d=Ts(He,(He.da+He.fino)/2,0),m=Math.atan2(He.dir[1],He.dir[0]);u(d.x,d.z,m,He.fino-He.da,He.mezza*2),u(Jt.x,Jt.z+.2,0,Jt.w,Jt.d);for(let v of kr.filter(
f=>f.tipo==="scatola"))u(v.x,v.z,0,2.4,2.4);for(let[v,f,g]of[[31.2,30.9,.95],[8.6,16.6,.95]])i.strokeStyle="rgb(0,0,120)",i.lineWidth=3,i.beginPath(),
i.arc(a(v),o(f),g*r,.4,6),i.stroke()},{srgb:!1}),bd=()=>mt(256,256,i=>{nn(12);let e=i.createRadialGradient(128,120,20,128,128,170);e.addColorStop(0,"#\
f6cf86"),e.addColorStop(.6,"#e2a14c"),e.addColorStop(1,"#a45a1e"),i.fillStyle=e,i.fillRect(0,0,256,256);for(let t=0;t<420;t++)i.fillStyle=Ee()>.5?"rgb\
a(120,58,14,.20)":"rgba(255,238,190,.30)",i.beginPath(),i.ellipse(Ee()*256,Ee()*256,1+Ee()*4,1+Ee()*3,Ee()*3,0,7),i.fill()}),Es=(i,e,t,n,r)=>{if(i.fillStyle=
"#ff9d1f",i.beginPath(),i.arc(e,t,n,0,7),i.fill(),!r){i.fillStyle="#ffc561",i.beginPath(),i.ellipse(e-n*.35,t-n*.4,n*.3,n*.2,-.6,0,7),i.fill();return}
i.fillStyle="#fff0c9",i.beginPath(),i.arc(e,t,n*.87,0,7),i.fill(),i.fillStyle="#ffb02e";for(let s=0;s<9;s++)i.beginPath(),i.moveTo(e,t),i.arc(e,t,n*.78,
s*.698+.06,s*.698+.63),i.fill()},Vr=(i,e,t,n,r)=>{i.save(),i.translate(e,t),i.rotate(n),i.fillStyle="#2f9e4a",i.beginPath(),i.moveTo(0,0),i.quadraticCurveTo(
r*.5,-r*.42,r,0),i.quadraticCurveTo(r*.5,r*.42,0,0),i.fill(),i.strokeStyle="#bfe88f",i.lineWidth=r*.04,i.beginPath(),i.moveTo(r*.08,0),i.lineTo(r*.9,0),
i.stroke(),i.restore()},Qc=(i,e,t,n,r,s)=>{i.save(),i.translate(e,t),i.rotate(r),i.fillStyle=s,i.beginPath(),i.moveTo(0,-n*1.7),i.bezierCurveTo(n*.5,-n*
.7,n,-n*.3,n,n*.25),i.arc(0,n*.25,n,0,Math.PI),i.bezierCurveTo(-n,-n*.3,-n*.5,-n*.7,0,-n*1.7),i.fill(),i.fillStyle="rgba(255,255,255,.6)",i.beginPath(),
i.ellipse(-n*.35,n*.1,n*.16,n*.34,.3,0,7),i.fill(),i.restore()},eh=(i=2.67)=>mt(1024,384,e=>{let t=384*i;e.scale(1024/t,1);let n=e.createLinearGradient(
0,0,0,384);n.addColorStop(0,"#ffc23c"),n.addColorStop(1,"#ff8f1f"),e.fillStyle=n,e.fillRect(0,0,t,384),e.fillStyle="rgba(255,240,190,.35)";for(let a=0;a<
26;a++){e.beginPath();let o=a/26*6.283;e.moveTo(t*.5,170),e.arc(t*.5,170,t,o,o+.12),e.fill()}let r=(a,o)=>{e.moveTo(0,a),e.bezierCurveTo(t*.25,a-110,t*
.41,a+104,t*.68,a-10),e.bezierCurveTo(t*.83,a-63,t*.92,a+4,t,a-48),o&&(e.lineTo(t,384),e.lineTo(0,384))};e.fillStyle="#fff6e0",e.beginPath(),r(276,!0),
e.fill(),e.fillStyle="#0f7f66",e.beginPath(),r(310,!0),e.fill();let s=t*.5;Es(e,s-74,158,128),Vr(e,s-110,44,-.5,118),Vr(e,s-92,48,-2.4,96),Es(e,s+92,196,
116,!0),Es(e,t*.17,128,74,!0),Es(e,t*.84,120,80,!0),Vr(e,t*.235,210,.5,74),Vr(e,t*.765,214,2.6,78);for(let[a,o,c,l]of[[.29,70,19,.3],[.33,226,14,.1],[
.08,236,15,-.2],[.7,62,18,-.3],[.67,236,13,.2],[.93,226,16,.1]])Qc(e,t*a,o,c,l,"#ff7a12")}),Sd=()=>mt(1024,152,i=>{i.fillStyle="#ff9a24",i.fillRect(0,
0,1024,152),i.fillStyle="#0f7f66",i.fillRect(0,108,1024,44),i.fillStyle="#fff6e0",i.fillRect(0,99,1024,10);for(let e=0;e<7;e++)Es(i,78+e*145,52,36,e%2===
0),e%2?Vr(i,72+e*145,20,-.5,34):Qc(i,150+e*145,56,11,.2,"#ffe2a0")}),Td=()=>mt(512,704,i=>{let e=i.createLinearGradient(0,0,0,704);e.addColorStop(0,"#\
2b7fd4"),e.addColorStop(1,"#1b4fa3"),i.fillStyle=e,i.fillRect(0,0,512,704),i.fillStyle="rgba(255,255,255,.13)";for(let n=0;n<14;n++)i.beginPath(),i.moveTo(
256,400),i.arc(256,400,560,n/14*6.283,n/14*6.283+.22),i.fill();i.fillStyle="#ffd23f",i.beginPath();for(let n=0;n<32;n++){let r=n/32*6.283,s=n%2?188:232;
i.lineTo(256+Math.cos(r)*s,330+Math.sin(r)*s)}i.fill();let t=(n,r,s,a,o=0,c=1)=>{i.save(),i.translate(n,r),i.rotate(o),i.scale(1,c),i.lineWidth=s*.56,
i.strokeStyle="rgba(60,20,10,.22)",i.beginPath(),i.arc(s*.08,s*.12,s*.72,0,7),i.stroke(),i.strokeStyle=a,i.beginPath(),i.arc(0,0,s*.72,0,7),i.stroke(),
i.lineWidth=s*.12,i.strokeStyle="rgba(255,255,255,.6)",i.beginPath(),i.arc(0,0,s*.86,3.5,4.8),i.stroke(),i.restore()};t(256,150,92,"#ff7a3d"),t(128,226,
58,"#ff5a78",.3,.8),t(392,236,62,"#8a4a22",-.4,.8),t(182,316,46,"#e0a030",.5,.7),t(330,330,48,"#ff5a78",-.2,.7),t(70,92,34,"#ffcf3f",.4,.8),t(450,96,36,
"#ff8a3d",-.4,.8),i.fillStyle="#ffffff",i.beginPath(),i.ellipse(256,446,196,46,0,0,7),i.fill();for(let[n,r,s]of[[120,420,20],[396,418,22],[256,396,26],
[196,404,16],[320,402,17]])Qc(i,n,r,s,0,"#ffffff");for(let[n,r,s]of[[150,444,"#ff5a78"],[214,458,"#ffb02e"],[286,448,"#ff8a3d"],[350,456,"#8a4a22"]])t(
n,r,34,s,0,.42);i.fillStyle="#fffaf0",i.beginPath(),i.moveTo(56,452),i.bezierCurveTo(66,600,150,650,256,650),i.bezierCurveTo(362,650,446,600,456,452),
i.bezierCurveTo(420,506,92,506,56,452),i.fill(),i.strokeStyle="#e23b4f",i.lineWidth=16,i.beginPath(),i.moveTo(72,524),i.bezierCurveTo(150,578,362,578,
440,524),i.stroke(),i.fillStyle="#e23b4f",i.fillRect(0,672,512,32)}),wd=()=>mt(512,192,i=>{i.fillStyle="#fff6e6",i.fillRect(0,0,512,192),i.strokeStyle=
"#c8203c",i.lineWidth=10,i.strokeRect(8,8,496,176),i.fillStyle="rgba(200,32,60,.10)";for(let t=0;t<9;t++)for(let n=0;n<4;n++)i.beginPath(),i.arc(30+t*
57+n%2*28,28+n*46,7,0,7),i.fill();let e=(t,n,r)=>{i.save(),i.translate(t,n),i.scale(r,r),i.fillStyle="#e0213f",i.beginPath(),i.moveTo(-40,-28),i.quadraticCurveTo(
0,-52,40,-28),i.quadraticCurveTo(34,30,0,54),i.quadraticCurveTo(-34,30,-40,-28),i.fill(),i.fillStyle="#ffe08a";for(let[s,a]of[[-20,-20],[2,-26],[22,-18],
[-11,-4],[12,-4],[-18,12],[1,14],[17,12],[0,32]])i.beginPath(),i.ellipse(s,a,2.6,4.4,0,0,7),i.fill();i.restore();for(let s of[-2.7,-1.57,-.45])Vr(i,t,
n-36*r,s,34*r)};e(256,100,1.42),e(104,106,.92),e(408,106,.92)}),Ed=()=>mt(256,256,i=>{let e=i.createRadialGradient(128,128,20,128,128,128);e.addColorStop(
0,"#c98a52"),e.addColorStop(1,"#6e3a18"),i.fillStyle=e,i.fillRect(0,0,256,256),i.fillStyle="#fff0d8";for(let t=0;t<4;t++){i.beginPath();let n=74-t*16,
r=92+t*24;i.moveTo(128,r+n*.7),i.bezierCurveTo(128-n*1.2,r-n*.1,128-n*.5,r-n*.8,128,r-n*.2),i.bezierCurveTo(128+n*.5,r-n*.8,128+n*1.2,r-n*.1,128,r+n*.7),
i.fill(),i.fillStyle=t%2?"#fff0d8":"#a9683a"}}),Ad=()=>mt(512,512,i=>{let e=i.createLinearGradient(0,0,0,512);e.addColorStop(0,"#8fd0ff"),e.addColorStop(
.62,"#fff0cf"),e.addColorStop(1,"#ffd9a0"),i.fillStyle=e,i.fillRect(0,0,512,512),i.fillStyle="rgba(255,255,255,.85)";for(let[t,n,r]of[[110,120,34],[150,
108,44],[196,124,32],[350,70,26],[384,62,34],[420,76,24]])i.beginPath(),i.arc(t,n,r,0,7),i.fill();for(let[t,n]of[[400,"#a9d08a"],[440,"#7fb866"],[478,
"#5d9a50"]]){i.fillStyle=n,i.beginPath(),i.moveTo(0,512);for(let r=0;r<=512;r+=16)i.lineTo(r,t-26*Math.sin(r/90+t)-10*Math.sin(r/31));i.lineTo(512,512),
i.fill()}}),Cd=()=>mt(256,256,i=>{nn(5),i.fillStyle="#e9dcc6",i.fillRect(0,0,256,256);for(let e=0;e<4;e++)for(let t=0;t<4;t++){let n=.93+Ee()*.07;i.fillStyle=
(e*2+t)%8===3?`rgb(${176*n},${214*n},${206*n})`:`rgb(${252*n},${244*n},${228*n})`,i.beginPath(),i.roundRect(e*64+3,t*64+3,58,58,6),i.fill(),i.fillStyle=
"rgba(255,255,255,.4)",i.fillRect(e*64+8,t*64+8,40,4)}},{rep:!0}),Rd=()=>mt(256,256,i=>{for(let e=0;e<2;e++)for(let t=0;t<2;t++)i.fillStyle=(e+t)%2?"#\
7b3f2b":"#c98d63",i.fillRect(e*128,t*128,128,128);i.strokeStyle="rgba(40,16,8,.5)",i.lineWidth=4,i.strokeRect(0,0,128,128),i.strokeRect(128,128,128,128)},
{rep:!0}),th=()=>mt(128,512,i=>{for(let e=0;e<4;e++)for(let t=0;t<16;t++)i.fillStyle=(e+t)%2?"#fffaf0":"#3a2320",i.fillRect(e*32,t*32,32,32)});var Id=Math.PI*2,nh=new R,Pd=new R,sg=new we,ag=new pt,og=new yt,Ki=class{constructor(e,t,{onde:n=.08,spesso:r=.07,foro:s=0,giri:a=6,alza:o=.02,ordine:c=1}={}){
let h=[];Object.assign(this,{n:72,giri:a,onde:n,spesso:r,foro:s,alza:o,p:new Float32Array((a+1)*72*3)});for(let u=0;u<a;u++)for(let d=0;d<72;d++){let m=u*
72+d,v=u*72+(d+1)%72;h.push(m,v,m+72,v,v+72,m+72)}let p=new Ge;p.setAttribute("position",new lt(this.p,3)),p.setAttribute("normal",new lt(new Float32Array(
this.p.length),3)),p.setIndex(h),this.m=new Pe(p,t),Object.assign(this.m,{frustumCulled:!1,receiveShadow:!0,visible:!1,renderOrder:c}),e.add(this.m)}stendi(e,t,n,r=1){
let{n:s,giri:a,p:o}=this,c=Math.cos(e.a),l=Math.sin(e.a),h=e.i,p=0;if(this.m.visible=t>.02,!this.m.visible)return;for(let d=0;d<=a;d++){let m=this.foro+
(1-this.foro)*d/a;for(let v=0;v<s;v++){let f=v/s*Id,g=m*(1+this.onde*(Math.sin(f*3+h)+.6*Math.sin(f*5+h*2))),_=Math.cos(f)*g*t,x=Math.sin(f)*g*n,y=e.x+
_*c-x*l,b=e.z+_*l+x*c;o[p++]=y,o[p++]=et(y,b)+this.alza+this.spesso*r*Math.sqrt(Math.max(0,1-m**6)),o[p++]=b}}let u=this.m.geometry;u.attributes.position.
needsUpdate=!0,u.computeVertexNormals()}via(){this.m.visible=!1}},ih=class{constructor(e,t){let n=this.n=16,r=this.l=9,s=[];this.p=new Float32Array((n+
1)*r*3),this.q=new Float32Array(this.p.length);for(let o=0;o<n;o++)for(let c=0;c<r;c++){let l=o*r+c,h=o*r+(c+1)%r;s.push(l,l+r,h,h,l+r,h+r)}let a=new Ge;
a.setAttribute("position",new lt(this.p,3)),a.setAttribute("normal",new lt(this.q,3)),a.setIndex(s),this.m=new Pe(a,t),Object.assign(this.m,{frustumCulled:!1,
castShadow:!0,visible:!1}),e.add(this.m)}versa(e,t,n,r,s){if(this.m.visible=r>n+.01,!this.m.visible)return;let{n:a,l:o,p:c,q:l}=this,h=t.x-e.x,p=t.z-e.
z,u=Math.hypot(h,p)||1,d=-p/u,m=h/u,v=0;for(let f=0;f<=a;f++){let g=qe(n,r,f/a),_=e.x+h*g,x=e.z+p*g,y=qe(e.y,t.y,g*g)+.25*g*(1-g),b=(.2-.07*g+.03*Math.
sin(g*14-s*22))*(f===0&&n>0||f===a&&r<1?.15:1);for(let M=0;M<o;M++){let A=M/o*Id,L=d*Math.cos(A)+h/u*Math.sin(A),N=m*Math.cos(A)+p/u*Math.sin(A);c[v]=
_+L*b,l[v++]=L,c[v]=y,l[v++]=.2,c[v]=x+N*b,l[v++]=N}}this.m.geometry.attributes.position.needsUpdate=this.m.geometry.attributes.normal.needsUpdate=!0}};
function lg(i){let e=Se("#fffaf0"),t=Se("#2f6fc4"),n=new $e,r=.92/.95,s=new wt,a=new wt,o=new wt,c=new Lt,l=[[0,0],[.62,0],[.72,.06],[.9,.56],[.95,.78],
[.955,.82],[.965,1.04],[.96,1.08],[.9,1.4],[.76,1.86],[.7,2.16],[.73,2.36],[.8,2.52],[.83,2.6],[.78,2.63],[.68,2.4],[.62,2.16],[.68,1.86],[.8,1.3],[0,
1.25]],h=44,p=new cn(l.map(f=>new re(Math.max(1e-4,f[0]),f[1])),h),u=p.attributes.position,d=p.attributes.normal;for(let f=0;f<u.count;f++){let g=u.getX(
f),_=u.getY(f),x=u.getZ(f),y=Math.exp(-((Math.atan2(x,g)/.4)**2))*Ze((_-1.75)/.8);u.setXYZ(f,g+.36*y,_+.07*y,x*(1-.18*y))}p.computeVertexNormals();for(let f=0;f<
l.length;f++){let g=h*l.length+f,_=[d.getX(f)+d.getX(g),d.getY(f)+d.getY(g),d.getZ(f)+d.getZ(g)],x=Math.hypot(..._)||1;for(let y of[f,g])d.setXYZ(y,_[0]/
x,_[1]/x,_[2]/x)}n.da(ue(0,0,0,0,0,0,r),p,(f,g)=>g>.8&&g<1.06||g>2.55?t:e,{ao:.82,su:1.04}),n.da(ue(-.9*r,1.5*r,0),new hn(.52,.11,10,20,Math.PI*1.15).
rotateZ(Math.PI*.42),t);let m=new Pe(n.geo(),i.mat.lucido),v=new Pe(new Mn(.64,28).rotateX(-Math.PI/2),i.mLatte);return m.castShadow=m.receiveShadow=!0,
v.position.y=2.1,m.material=i.mBrocca,o.add(m,v,c),c.position.set(1.1,2.6,0),o.position.x=-.66,a.position.x=.66,a.add(o),s.add(a),s.position.set(bi.x,
et(bi.x,bi.z),bi.z),s.rotation.y=-.7,i.S.add(s),{r:s,giu:a,becco:c,latte:v}}function cg(i){let e=new bn,t=.3;e.moveTo(-t,-t-.07),e.lineTo(t,-t-.07),e.
quadraticCurveTo(t+.07,-t-.07,t+.07,-t),e.lineTo(t+.07,t),e.quadraticCurveTo(t+.07,t+.07,t,t+.07),e.lineTo(-t,t+.07),e.quadraticCurveTo(-t-.07,t+.07,-t-
.07,t),e.lineTo(-t-.07,-t),e.quadraticCurveTo(-t-.07,-t-.07,-t,-t-.07);let n=new Bn(e,{depth:.6,bevelEnabled:!0,bevelThickness:.06,bevelSize:.05,bevelSegments:2,
curveSegments:3}).translate(0,0,-.3),r=new ze({color:"#fffdf8",roughness:.85,emissive:"#fff4e0",emissiveIntensity:.1});return[0,1].map(()=>{let s=new Pe(
n,r);return s.castShadow=s.receiveShadow=!0,s.visible=!1,i.S.add(s),s})}function hg(i){let{a:e,dir:t,lungo:n,largo:r,alto:s}=Cn,a=new wt,o=new wt,c=new bn,
l=r+.06,h=n;c.moveTo(l,h*.36),c.lineTo(l,h*.7),c.quadraticCurveTo(l-.16,h,l-.62,h),c.lineTo(.62,h),c.quadraticCurveTo(0,h,0,h*.62),c.quadraticCurveTo(
0,h*.1,.52,0),c.lineTo(l-.55,0),c.quadraticCurveTo(l-.14,h*.04,l,h*.36);let p=new we().makeBasis(new R(0,0,1),new R(1,0,0),new R(0,1,0)),u=new Bn(c,{depth:.05,
bevelEnabled:!0,bevelThickness:.025,bevelSize:.03,bevelSegments:2,curveSegments:12}).applyMatrix4(p),d=new ze({color:"#dfe6ee",roughness:.16,metalness:.88,
envMap:i.S.environment,envMapIntensity:1.25}),m=new Pe(u,d),v=new $e;v.da(ue(h*.53,.05,l+.08,0),new Ct(.17,.2,.24,16).rotateX(Math.PI/2),Se("#cfd6de")),
v.da(ue(h*.53,.06,l+.62,0),new ki(.27,.42,6,16).rotateX(Math.PI/2).scale(1.12,.74,1),Se("#c8413c"));for(let y of[.46,.82])v.da(ue(h*.53,.24,l+y,0),new Fn(
.07,8,6),Se("#f4e3c0"));let f=new Pe(v.geo(),i.mat.lucido);for(let y of[m,f])y.castShadow=y.receiveShadow=!0,o.add(y);o.rotation.z=Math.atan2(s,n)-.02,
a.add(o);let g=new $e;g.da(ue(1.24,.12,1.25,.08),new vt(.52,.27,1.2,3,2,3),(y,b)=>b>.1?[1,.86,.42]:[.96,.74,.26]),g.da(ue(1.42,.05,.42,.4),new Fn(.2,10,
6).scale(1.2,.4,1),[1,.82,.36]);let _=new Pe(g.geo(),i.mat.lucido);_.castShadow=_.receiveShadow=!0,a.add(_);let x=new Lr(new Fi({map:i.sfTondo,transparent:!0,
opacity:0,blending:Ga,depthWrite:!1}));return x.renderOrder=6,o.add(x),a.position.set(e.x,et(e.x,e.z)+.01,e.z),a.rotation.y=-Math.atan2(t[1],t[0]),i.S.
add(a),{lama:o,luccica:x,riposo:o.rotation.z,largo:l,lungo:h}}function Ld(i,e,t,n){let{brocca:r,getto:s,latte:a,zucchero:o,avviso:c,ombra:l,cubi:h,lama:p,
grani:u,orloL:d,orloZ:m}=i.mosse,v=e.latte,f=e.zucchero;if(v){let y=-Math.atan2(v.z-bi.z,v.x-bi.x),b=v.eta;r.r.rotation.y+=Math.atan2(Math.sin(y-r.r.rotation.
y),Math.cos(y-r.r.rotation.y))*.16;let M=Ze((b-1.05)/.75)*(1-Ze((b-4.4)/.8)),A=b<1.2?Math.sin(t*46)*.055*Ze(b/.3)*(1-Ze((b-.8)/.4)):0;r.giu.rotation.z=
-.8*M+A,r.latte.visible=M<.5,r.r.updateMatrixWorld(!0),r.becco.getWorldPosition(nh),s.versa(nh,Pd.set(v.x,et(v.x,v.z)+.05,v.z),Ke((b-4.35)/.28,0,1),Ke(
(b-1.72)/.28,0,1),t);let L=v.rx*(.35+.65*v.livello)*(v.livello>.01?1:0),N=(v.rz+.1)*v.livello;a.stendi(v,L,N,.4+.6*v.livello),d.stendi(v,L?L+.1:0,N+.1),
d.m.material.opacity=.6*Ze(v.livello*3),b>2&&b<4.5&&n&&n.vicinoA(v.x,v.z)>.05&&Math.random()<.5&&n.schizzi(v.x,et(v.x,v.z)+.1,v.z,1,"#ffffff",2.6,2.6,
1.05)}else r.giu.rotation.z*=.8,r.latte.visible=!0,s.m.visible=!1,a.via(),d.via();if(f){let y=f.eta,b=y-1.2,M=et(f.x,f.z);h.forEach((B,z)=>{let O=b+.1*
z,k=z?-1:1,V=f.x+Math.cos(f.a+z)*.46*k,Y=f.z+Math.sin(f.a+z)*.3*k,j=Ke((O+.42)/.42,0,1),Q=Ze((b-.15)/1.5),$=O>0?Math.exp(-O*9)*Math.sin(O*32)*.22:0;B.
visible=O>-.42&&Q<.97,B.position.set(V,M+.36*(1-Q)*(1+$)+(1-j*j)*6,Y),B.rotation.set((1-j)*(4+z),z*.9+(1-j)*3,(1-j)*2),B.scale.set((1+.3*Q)*(1-$*.5),Math.
max(.04,(1-Q)*(1+$)),(1+.3*Q)*(1-$*.5))});let A=f.rx*(.35+.65*f.livello)*(f.livello>.01?1:0),L=(f.rz+.1)*f.livello;o.stendi(f,A,L,.5+.5*f.livello),m.stendi(
f,A?A+.09:0,L+.09),m.m.material.opacity=.7*Ze(f.livello*3);let N=Ze(Ke(y/1.2,0,1));if(u.visible=f.livello>.02,u.visible){let B=Math.cos(f.a),z=Math.sin(
f.a),O=.35+.65*f.livello;for(let k=0;k<u.count;k++){let V=k*2.39996,Y=.15+.92*Math.sqrt((k+.5)/u.count),j=Math.cos(V)*Y*f.rx*O,Q=Math.sin(V)*Y*(f.rz+.1)*
f.livello,$=f.x+j*B-Q*z,fe=f.z+j*z+Q*B;u.setMatrixAt(k,sg.compose(nh.set($,et($,fe)+(Y<.9?.11:.05),fe),ag.setFromEuler(og.set(k,k*2,k*3)),Pd.setScalar(
Math.min(1,f.livello*1.4)*(.7+k%4*.2))))}u.instanceMatrix.needsUpdate=!0}l.stendi(f,b<.1?.3+.75*N:0,.3+.5*N),l.m.material.opacity=.5*N}else{for(let y of h)
y.visible=!1;u.visible=!1,o.via(),m.via(),l.via()}let g=v&&v.eta<2?v:f&&f.eta<1.2?f:null;if(g){let y=.9+.1*Math.sin(t*11);c.stendi(g,g.rx*y,(g.rz+.1)*
y),c.m.material.opacity=.85*Ze(g.eta/.25),c.m.material.color.set(g===v?"#3f7fd0":"#c98a2c")}else c.via();let _=e.molla||0;p.lama.rotation.z=p.riposo+(_>
0?Math.sin((1-_)*34)*.2*_*_:0);let x=t*.55%1;p.luccica.position.set(p.lungo*.5,.16,p.largo*(1.05-x*1.1)),p.luccica.scale.setScalar(.9+.7*Math.sin(Math.
PI*x)),p.luccica.material.opacity=.85*Math.sin(Math.PI*x)**2}var Ud=()=>mt(64,64,i=>{let e=i.createRadialGradient(32,32,0,32,32,32);e.addColorStop(0,"\
rgba(255,255,255,1)"),e.addColorStop(.5,"rgba(255,255,255,.86)"),e.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=e,i.fillRect(0,0,64,64)},{srgb:!1});
function Dd(i){let{S:e}=i;i.mLatte=new Sn({color:"#fffefa",roughness:.16,clearcoat:1,clearcoatRoughness:.08,emissive:"#e8eefc",emissiveIntensity:.16}),
i.mBrocca=new ze({vertexColors:!0,roughness:.24,metalness:.05,side:Tn});let t=new Sn({color:"#e3bd78",roughness:.34,clearcoat:.8,clearcoatRoughness:.25,
emissive:"#7a4d14",emissiveIntensity:.1}),n=new ni(new vt(.085,.085,.085),new ze({color:"#ffffff",roughness:.5,emissive:"#ffffff",emissiveIntensity:.12}),
44);Object.assign(n,{frustumCulled:!1,castShadow:!0,visible:!1}),e.add(n);let r=s=>new Ki(e,new Qe({color:s,transparent:!0,opacity:0,depthWrite:!1}),{
spesso:0,alza:.012,giri:3,onde:s==="#8d7a78"?.08:.1});i.mosse={orloL:r("#8d7a78"),orloZ:r("#8a5a22"),brocca:lg(i),getto:new ih(e,i.mLatte),cubi:cg(i),
lama:hg(i),grani:n,latte:new Ki(e,i.mLatte,{spesso:.09}),zucchero:new Ki(e,t,{spesso:.1,onde:.1}),ombra:new Ki(e,new Qe({color:"#1c0d06",transparent:!0,
opacity:0,depthWrite:!1}),{onde:0,spesso:0,giri:3}),avviso:new Ki(e,new Qe({color:"#ffffff",transparent:!0,opacity:0,depthWrite:!1}),{onde:0,spesso:.01,
foro:.88,giri:1,alza:.035,ordine:2})}}var rh=["#ff8a3d","#ffcf3f","#ff5a78","#a5622c"],dg=["#ff9fb8","#a9e2b3","#ffdc8f","#cdaef3","#ffb692"],Nd=["anelli","anelli","stella","anelli","palli\
ne","anelli","cuscino"],pg={macarone:.8,chicco:.72,lampone:.68,fettina:.74};function fg(i,e){return i>.962||i<.018?"macarone":e>0&&i>.182&&i<.245?"chi\
cco":i>.717&&i<.781?"lampone":e<0&&i>.474&&i<.585?"fettina":null}var zd=(i,e)=>{let t=Ss(Cn,i,e),n=Ss(He,i,e);if(t.u>-.4&&t.u<Cn.lungo+.4&&t.v>-.3&&t.
v<Cn.largo+2.2||n.u>-.3&&n.u<He.lungo+.3&&Math.abs(n.v)<He.mezza+.35||si(i,e,.22)||vd(i,e))return!0;for(let r of kr)if(Math.hypot(r.x-i,r.z-e)<r.r+.28)
return!0;for(let r=0;r<qi.N;r+=3){let s=qi.P[r];if(Math.hypot(s.x-i,s.z-e)<s.w+.2)return!0}return!1};function Od(){let i=ys(51),e=()=>i()*6.3,n=globalThis.
TTRCore.crumbMarkers().map(c=>{let l=c.x/45,h=c.y/45,p=1e9,u=Zt[0];for(let d of Zt){let m=(d.x-l)**2+(d.z-h)**2;m<p&&(p=m,u=d)}return{x:l,z:h,p:u,t:u.
i/ji,s:(l-u.x)*u.nx+(h-u.z)*u.nz>0?1:-1}}).sort((c,l)=>c.s-l.s||c.t-l.t),r=[],s=(c,l,h)=>r.some(p=>Math.hypot(p.x-c,p.z-l)<h),a=0;for(let c of n){let l=fg(
c.t,c.s),h=l||Nd[a%Nd.length],p=pg[h]||.66;if(zd(c.x,c.z)||s(c.x,c.z,p))continue;let u={x:c.x,z:c.z,nx:c.p.nx*c.s,nz:c.p.nz*c.s,tipo:h,cereale:!l,ry:e()},
d=i(),m=i();if(h==="anelli")Object.assign(u,{alza:.11,c:rh[a%4],s:1.08+d*.16});else if(h==="stella")Object.assign(u,{alza:.13,c:a%2?"#ffd76a":"#ffb84a",
s:1.12+d*.16,rx:m*.3-.15});else if(h==="palline")Object.assign(u,{alza:.17,s:1.02+d*.14,k:.9+m*.3});else if(h==="cuscino")Object.assign(u,{alza:.2,s:1.12+
d*.16,rx:m*.4-.2,k:.95+m*.2});else if(h==="macarone")Object.assign(u,{c:dg[a%5],s:1.12+d*.1});else if(h==="chicco")Object.assign(u,{alza:.21,rx:d*.5-.25,
s:1.2+m*.3,k:.9+d*.5});else if(h==="lampone")Object.assign(u,{alza:.26,c:a%3===2?"#3d49b8":"#e8274b",s:1+d*.22});else if(h==="fettina"){let v=c.s*c.p.
nz>.15,f=-c.s*c.p.nz<0?1:-1;Object.assign(u,{alza:v?.21:.34,ry:Math.atan2(f*c.s*c.p.nx,f*c.s*c.p.nz),rx:(v?.4:.86)+d*.14,s:1+m*.08})}a++,r.push(u)}for(let c=0;c<
9;c++){let l=c/9*6.2832+.3,h=Math.cos(l),p=Math.sin(l),u=p>.15;r.push({x:Zi.x+h*1.12,z:Zi.z+p*.82,nx:-h,nz:-p,tipo:"fettina",cereale:!1,alza:u?.21:.3,
ry:Math.atan2(u?h:-h,u?p:-p)*.5,rx:(u?.4:.8)+i()*.14,s:.98+i()*.08})}let o=[];for(let c=0;c<ji;c+=2)for(let l of[1,-1]){let h=Zt[c],p=h.x+h.nx*l*(h.w+
.04),u=h.z+h.nz*l*(h.w+.04);!gd(p,u,.3)||si(p,u,.22)||kr.some(d=>Math.hypot(d.x-p,d.z-u)<d.r+.28)||s(p,u,.6)||o.some(d=>Math.hypot(d.x-p,d.z-u)<.6)||o.
push({x:p,z:u,nx:h.nx*l,nz:h.nz*l,tipo:"crostino",alza:.19,ry:e(),s:1.05+i()*.15,k:.9+i()*.25})}for(let c of[...r,...o])c.y=et(c.x,c.z)+(c.alza||0);return{
pezzi:r,cancello:o,orlo:n.filter(c=>!zd(c.x,c.z))}}var St=Se("#fffaf0"),ho=Se("#2f6fc4"),rn=Se("#a9b2bd"),sh=Se("#c88a4e"),ah=Se("#2a1712"),As=Se("#1f9aa0"),Gr=Se("#ff8f1c"),Ti=Math.PI*2,co=(i,e,t)=>new R(
i,e,t),bt=(i,e,t,n=12,r=8)=>new Fn(1,n,r).scale(i,e,t),Nt=(i,e=0,t=1)=>ue(i.x,et(i.x,i.z),i.z,e,0,0,t),Bd={anello:()=>new $e().da(null,new hn(.215,.105,
7,14).rotateX(Math.PI/2),(i,e)=>[1,1,1].map(t=>t*(.86+e*1.6))).geo(),anelli:()=>{let i=new $e,e=()=>new hn(.215,.105,6,13).rotateX(Math.PI/2),t=(n,r)=>[
1,1,1].map(s=>s*(.86+r*1.6));return i.da(null,e(),t),i.da(ue(.05,.2,-.03,.6,.12),e(),t),i.geo()},mirtillo:()=>new $e().da(null,bt(.32,.3,.32,14,10),(i,e,t)=>e>
.24&&Math.hypot(i,t)>.06&&Math.hypot(i,t)<.15?[.12,.1,.3]:[.26,.3,.72]).geo(),chicco:()=>new $e().da(null,bt(.34,.19,.24,12,8),(i,e,t)=>Math.abs(t+Math.
sin(i*9)*.02)<.035&&e>0?[.09,.035,.02]:[.36,.17,.08]).geo(),fettina:()=>{let i=new $e,e=(n,r,s)=>{let a=Math.hypot(n,s);return a>.3||Math.abs(Math.sin(
Math.atan2(s,n)*4))<.1&&a>.05?[1,.86,.6]:[1,.42,.03]},t=[1,.36,.02];for(let n of[1,-1])i.da(null,new Ur(.001,.37,16,2).rotateX(-n*Math.PI/2).translate(
0,n*.07,0),e),i.da(null,new Ur(.37,.44,16,1).rotateX(-n*Math.PI/2).translate(0,n*.07,0),t);return i.da(null,new Ct(.44,.44,.14,16,1,!0),t).geo()},lampone:()=>{
let i=new $e,e=14;for(let t=0;t<e;t++){let n=1-2*(t+.5)/e,r=Math.sqrt(1-n*n),s=t*2.39996,a=new ii(.135,0);a.setAttribute("normal",a.attributes.position.
clone()),i.da(ue(Math.cos(s)*r*.18,n*.19,Math.sin(s)*r*.18,s),a,(o,c)=>{let l=.8+2.2*c;return[l,l,l]})}return i.geo()},mandorla:()=>new $e().da(null,bt(
.38,.16,.22,12,8),i=>i>.2?[.52,.27,.12]:[.74,.44,.2]).geo(),stella:()=>{let i=new bn;for(let r=0;r<10;r++){let s=r/10*Ti,a=r%2?.165:.33;i[r?"lineTo":"\
moveTo"](Math.cos(s)*a,Math.sin(s)*a)}i.closePath();let e=new Bn(i,{depth:.12,bevelEnabled:!0,bevelThickness:.05,bevelSize:.045,bevelSegments:1,curveSegments:1}).
rotateX(-Math.PI/2),t=new $e,n=(r,s)=>[1,1,1].map(a=>a*(.78+s*1.5));return t.da(ue(0,-.06,0),e,n),t.da(ue(.04,.15,.03,.7,.14),e,n),t.geo()},palline:()=>{
let i=new $e,e=(t,n)=>{let r=.72+n*1.3;return[.46*r,.23*r,.11*r]};for(let[t,n,r]of[[-.19,0,.1],[.2,0,.08],[0,.02,-.2],[.01,.27,.01]]){let s=new ii(.205,
1);s.setAttribute("normal",s.attributes.position.clone()),i.da(ue(t,n,r,t*9),s,e)}return i.geo()},cuscino:()=>new $e().da(null,bt(.36,.2,.28,12,8),(i,e,t)=>{
let n=Math.sin((i+t)*26),r=Math.sin((i-t)*26),s=n>.55||r>.55?1.12:.8;return[.86*s,.56*s,.22*s]}).geo(),crostino:()=>new $e().box(null,.48,.4,.48,[.78,
.47,.18],{ao:.6,su:1.18,y0:-.2}).geo(),macarone:()=>new $e().tornio(null,[[0,0],[.26,0],[.34,.05],[.34,.12],[.28,.14],[.29,.2],[.34,.22],[.34,.29],[.26,
.34],[0,.36]],12,(i,e)=>e>.13&&e<.21?[1.25,1.2,1.1]:[1,1,1],{ao:.86,su:1.06}).geo(),briciola:()=>new $e().da(null,new ii(.1,0),[1,1,1]).geo()};function Gd(i){
i.mat.cromo.envMapIntensity=.85,i.mat.cromo.roughness=.2;let e={W:i,S:i.S,FO:i.FO,FL:i.FL,FC:i.FC,metti:i.metti};mg(e),gg(e),vg(e),_g(e),xg(e),yg(e),Mg(
e),bg(e),Sg(e),Dd(i),Cg(e)}function mg({W:i,FO:e,metti:t}){let n=lo,r=124,s=92,a=[],o=[],c=[];for(let _=0;_<=s;_++)for(let x=0;x<=r;x++){let y=n.x0+(n.
x1-n.x0)*x/r,b=n.z0+(n.z1-n.z0)*_/s;if(a.push(y,et(y,b),b),o.push(y/3.3,-b/3.3),x&&_){let M=_*(r+1)+x;c.push(M-r-2,M-1,M,M-r-2,M,M-r-1)}}let l=new Ge;
l.setAttribute("position",new be(a,3)),l.setAttribute("uv",new be(o,2)),l.setIndex(c),l.computeVertexNormals();let h=new ze({map:$c(),roughness:.95}),
p={maschera:{value:Md()},grana:{value:yd()},K:{value:new st(n.x0,n.z0,1/(n.x1-n.x0),1/(n.z1-n.z0))}};h.onBeforeCompile=_=>{Object.assign(_.uniforms,p),
_.vertexShader=`varying vec2 vXZ;
`+_.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vXZ=position.xz;`),_.fragmentShader=`varying vec2 vXZ;uniform sampler2D maschera,grana;uniform vec4 K;
`+_.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
  {vec2 m=(vXZ-K.xy)*K.zw;vec3 ma=texture2D(maschera,vec2(m.x,1.-m.y)).rgb;float g1=texture2D(grana,vXZ*.19).r,g2=texture2D(grana,vXZ*.83).g;
  float co=smoothstep(.22,.66,ma.r+(g1-.5)*.16);diffuseColor.rgb=mix(diffuseColor.rgb*vec3(.93,.80,.74),diffuseColor.rgb*(.985+.03*g2),co);diffuseColo\
r.rgb*=1.-ma.b*.9*step(ma.b,.3);
  diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.62,.40,.26),smoothstep(.3,.45,ma.b)*.8);diffuseColor.rgb*=1.-ma.g*.55;}`)},t(l,h,{ombra:!1}),
i.luci.tovaglia=h;let u=Se("#cf3f3a"),d=Se("#fff4e2"),m=n.x1-n.x0,v=n.z1-n.z0,f=(n.x0+n.x1)/2,g=(n.z0+n.z1)/2;for(let _ of[n.z0,n.z1])e.box(ue(f,-.03,
_),m+.5,.1,.5,u,{ao:1,su:1});for(let _ of[n.x0,n.x1])e.box(ue(_,-.03,g),.5,.1,v+.5,u,{ao:1,su:1});for(let _=n.x0+.6;_<n.x1;_+=1.1)for(let x of[n.z0,n.
z1])e.box(ue(_,.06,x),.6,.03,.1,d);for(let _=n.z0+.6;_<n.z1;_+=1.1)for(let x of[n.x0,n.x1])e.box(ue(x,.06,_),.1,.03,.6,d)}function gg({W:i,S:e,FO:t,metti:n}){
let a=xd();a.repeat.set(4.4,3.4),n(new Mt(70,54).rotateX(-Math.PI/2),new ze({map:a,roughness:.42}),{ombra:!1}).position.set(24.9,-.06,14),t.box(ue(24.9,
-1.6,14),70,1.5,54,sh,{ao:.5,su:.9});for(let g of[24.9-31,24.9+31])for(let _ of[-9,37])t.box(ue(g,-34,_),4,32.4,4,sh,{ao:.3});let c=Rd();c.repeat.set(
16,12),n(new Mt(320,240).rotateX(-Math.PI/2),new ze({map:c,roughness:.7,color:"#b9a090"}),{ombra:!1}).position.set(24.9,-34,30);let h=-13-9.5,p=Cd();p.
repeat.set(20,9),n(new Mt(200,90),new ze({map:p,roughness:.6}),{ombra:!1,riceve:!1}).position.set(24.9,11,h);let d=new Pe(new Mt(50,31),new Qe({map:Ad(),
fog:!1}));d.position.set(24.9,18.8,h+.2),e.add(d),i.luci.cielo=d.material;for(let[g,_,x,y]of[[0,3.2,52.5,1.4],[0,34.3,52.5,1.4],[-25.6,3.2,1.4,32.4],[
25.6,3.2,1.4,32.4],[-8.6,3.2,.9,31],[8.6,3.2,.9,31],[0,18.6,51,.8]])t.box(ue(24.9+g,_,h+.6),x,y,1,St,{ao:.8});t.box(ue(24.9,1.4,h+4),60,.9,8,St,{ao:.7,
su:1});let m=(g,_)=>{let x=new Mt(9,35,26,1),y=x.attributes.position;for(let A=0;A<y.count;A++)y.setZ(A,Math.sin(y.getX(A)*3.4)*.55);x.computeVertexNormals();
let b=$c();b.repeat.set(3,11);let M=n(x,new ze({map:b,roughness:.9,side:Tn}),{ombra:!1});M.position.set(24.9+g,19.6,h+2.6),M.rotation.y=_};m(-24.4,.1),
m(24.4,-.1),nn(31);for(let[g,_,x]of[[-20.5,1.15,"#4fae54"],[-13.4,.9,"#7cc25a"],[14.6,1.2,"#3f9c52"],[21.4,.95,"#8ccf5f"]]){let y=ue(24.9+g,2.3,h+5.6,
0,0,0,_);i.FO.tornio(y,[[0,0],[1.3,0],[1.75,2.3],[2,2.3],[2,2.9],[1.6,2.9],[1.5,2.5],[0,2.5]],18,Se("#c4673f"),{ao:.7});for(let b=0;b<16;b++){let M=Ee()*
Ti,A=Ee()*1.5;t.da(y.clone().multiply(ue(Math.cos(M)*A,3+Ee()*2.4,Math.sin(M)*A,Ee()*3,Ee(),Ee())),bt(.85,.55,.75,8,6),Se(x,.8+Ee()*.5))}}let v=new $e;
for(let g=-7;g<12;g++)v.box(ue(g*15,-10,0),.75,120,.4,St);for(let g=0;g<8;g++)v.box(ue(35,g*15+4,0),330,.75,.4,St);let f=n(v.geo(),new Qe({colorWrite:!1,
depthWrite:!1}),{riceve:!1});f.position.z=h-3}function vg({W:i,S:e,FL:t,FC:n,metti:r}){let s=Ed(),a=(p,u,d,m)=>{r(new Mn(m,40).rotateX(-Math.PI/2),new ze(
{map:s,roughness:.55}),{ombra:!1}).position.set(p,u,d)};((p,u)=>{t.tornio(p,[[0,0],[.6*u,0],[.72*u,.1],[.9*u,.8],[u,1.75],[1.03*u,1.92],[.99*u,1.97],[
.92*u,1.86],[.82*u,.9],[.6*u,.3],[0,.26]],40,(d,m,v)=>Math.hypot(d,v)<u*(.6+m*.16)&&m>.28||m>1.36&&m<1.54||m>1.88?St:As,{ao:.85,su:1.06}),t.da(p.clone().
multiply(ue(u*.98,1.05,0)),new hn(.48,.125,10,22,Math.PI*1.1).rotateZ(-Math.PI*.55),As)})(Nt(ri,.75),ri.r/1.03),a(ri.x,et(ri.x,ri.z)+1.68,ri.z,1.06);let c=Yi.
r/4.3,l=Nt(Yi,.55,c);t.tornio(l,[[0,0],[1.7,0],[1.9,.14],[3.9,.5],[4.3,.66],[4.24,.76],[3.8,.62],[2,.3],[0,.28]],48,(p,u,d)=>{let m=Math.hypot(p,d);return m>
4.02||m>3.2&&m<3.45?As:St},{ao:.8}),t.tornio(l,[[0,.28],[1.65,.28],[1.95,.6],[2.4,2.3],[2.62,4.7],[2.72,5],[2.62,5.1],[2.46,4.9],[2.24,2.5],[1.7,.8],[
0,.7]],44,(p,u,d)=>Math.hypot(p,d)<1.62+u*.19&&u>.75||u>3.3&&u<3.75||u>4.86?St:As,{ao:.85,su:1.06}),t.da(l.clone().multiply(ue(2.55,2.75,0)),new hn(1.25,
.3,12,26,Math.PI*1.1).rotateZ(-Math.PI*.55),As),a(Yi.x,4.5*c,Yi.z,2.42*c),n.da(l.clone().multiply(ue(-1.2,.78,2.9,.3)),bt(.72,.14,.46),rn),n.box(l.clone().
multiply(ue(1,.74,2.35,.3)),3.4,.1,.2,rn);let h=(p,u,d,m)=>Array.from({length:u},(v,f)=>{let g=new Lr(new Fi({map:i.sfTondo,transparent:!0,opacity:0,depthWrite:!1,
color:"#ffffff"}));return g.renderOrder=6,e.add(g),{s:g,f:f/u,x:p.x,z:p.z,y:d,k:m}});i.vapore=[...h(Yi,7,5*c,1),...h(ri,4,1.9,.42)]}function _g({S:i,FO:e,
FL:t,FC:n,metti:r}){let s=ai.r/3.5,a=Nt(ai,0,s);t.tornio(a,[[0,0],[1.5,0],[1.6,.28],[2.6,1.15],[3.3,2.2],[3.5,2.9],[3.42,3.02],[3.26,2.86],[2.5,1.4],[
1.4,.55],[0,.5]],46,(v,f)=>f>2.15&&f<2.55||f>2.95?ho:St,{ao:.85}),r(new Mn(3.06*s,44).rotateX(-Math.PI/2),new ze({color:"#fffdf6",roughness:.12}),{ombra:!1}).
position.set(ai.x,2.42*s,ai.z),n.da(a.clone().multiply(ue(-1.5,2.6,-.9,2.44,0,.28)),bt(1,.2,.7),rn),n.box(a.clone().multiply(ue(-3.3,3.3,-2.4,2.44,0,.28)),
4.2,.14,.3,rn);let c=Nt(eo,0,eo.r/5.2);t.tornio(c,[[0,0],[2.6,0],[2.9,.16],[4.7,.58],[5.2,.76],[5.14,.87],[4.6,.72],[3,.36],[0,.34]],56,(v,f,g)=>{let _=Math.
hypot(v,g);return _>4.95||_>4.1&&_<4.3?ho:St},{ao:.85});let l=v=>{let x=[],y=[];for(let M=0;M<=60;M++){let A=M/60,L=(A-.5)*4.5,N=.1+1.02*Math.pow(Math.
sin(Math.PI*Math.min(.999,Math.max(.001,A))),.7)*(1+.13*Math.abs(Math.sin(A*Math.PI*5.5)));for(let B=0;B<=14;B++){let z=B/14*Ti,O=1.62+Math.cos(z)*N;if(x.
push(Math.cos(L)*O,N*.78+Math.sin(z)*N*.82,Math.sin(L)*O),M&&B){let k=M*15+B;y.push(k-14-2,k,k-1,k-14-2,k-14-1,k)}}}let b=new Ge;b.setAttribute("posit\
ion",new be(x,3)),b.setIndex(y),b.computeVertexNormals(),t.da(v,b,(M,A,L)=>{let N=Math.atan2(L,M)/4.5+.5,B=Math.abs(Math.sin(N*Math.PI*5.5));return[.52+
.34*B,.21+.24*B,.04+.08*B]},{ao:.8,su:1.1})};l(c.clone().multiply(ue(-1.5,.36,-.5,.5))),l(c.clone().multiply(ue(1.9,.36,.9,3.5))),nn(14);for(let v=0;v<
9;v++)t.da(c.clone().multiply(ue(-.4+Ee()*3.4,.66,2.4+Ee()*1.3-v%3*.3)),bt(.33,.31,.33),Se(v%4?"#3d49a8":"#d8284a"));let h=Nt(qc,.4,.96),p=Se("#ff9fb8");
t.tornio(h,[[0,0],[.8,0],[.86,.1],[1.2,.7],[1.24,1.2],[1.08,1.62],[1.16,1.76],[1.06,1.76],[.98,1.6],[1.08,1.1],[0,.9]],32,(v,f)=>f>1.66?St:p,{ao:.82});
for(let v of[1,-1])t.da(h.clone().multiply(ue(v*1.2,1.05,0,v>0?0:Math.PI)),new hn(.32,.09,8,16,Math.PI*1.1).rotateZ(-Math.PI*.55),p);nn(77);for(let v=0;v<
11;v++)e.box(h.clone().multiply(ue((Ee()-.5)*1.1,1.15+(v>6?.42:v*.05),(Ee()-.5)*1.1,Ee()*3,Ee()*.5,Ee()*.5)),.5,.46,.5,v%5===3?Se("#d9a566"):St,{ao:.86,
su:1.02});let u=Nt(to,.8),d=to.r;t.da(u,bt(d,d*.97,d,26,18).translate(0,d*.95,0),(v,f)=>Gr.map(g=>g*(.8+.28*(f/d*.5)))),e.cil(u,.08,.06,.14,6,Se("#6a4\
a20"),{y0:d*1.88}),e.da(u.clone().multiply(ue(d*.34,d*1.95,0,.4,0,-.35)),bt(d*.4,.05,d*.19,10,6),Se("#3fa04c"));{let v=ue(Rn.x,et(Rn.x,Rn.z)-.02,Rn.z,
.5),f=Rn.r+.06,g=Rn.alto+.02,_=new Mn(f,40,0,Ti);t.da(v,new cn([[0,g],[.3*f,g*.93],[.6*f,g*.68],[.86*f,g*.3],[f,0]].reverse().map(x=>new re(Math.max(1e-4,
x[0]),x[1])),40),(x,y,b)=>{let M=Math.hypot(x,b)/f;return M>.9?[1,.4,.03]:M>.8?[1,.88,.66]:M>.08&&Math.abs(Math.sin(Math.atan2(b,x)*5))<.1?[1,.84,.52]:
[1,.5,.05]}),_.dispose()}{let v=Nt(Zi,.3),f=Zi.r;t.da(v,bt(f,f*.92,f,22,14).translate(0,f*.1,0),(_,x)=>Gr.map(y=>y*(.82+.3*x/f)));let g=new Mn(f*.98,32).
rotateX(-Math.PI/2+.62).translate(0,f*.52,f*.16);t.da(v,g,(_,x,y)=>{let b=(y-f*.16)/.81,M=Math.hypot(_,b)/f;return M>.9?[1,.4,.03]:M>.8?[1,.9,.7]:M>.08&&
Math.abs(Math.sin(Math.atan2(b,_)*5))<.12?[1,.86,.56]:[1,.5,.05]})}let m=(v,f,g=9)=>{e.da(v,new Ct(f*.93,f,.42,30).translate(0,.21,0),(_,x,y)=>{let b=.9+
.1*Math.sin(_*9)*Math.sin(y*11);return[.8*b,.5*b,.23*b]},{ao:.7,su:1.12});for(let _=0;_<g;_++){let x=_/g*Ti*2.4,y=f*(.2+.62*(_/g));e.da(v.clone().multiply(
ue(Math.cos(x)*y,.42,Math.sin(x)*y)),bt(.12,.08,.12,7,5),Se("#4a2413"))}};nn(41),Jc.forEach((v,f)=>{for(let g=0;g<(f===3?4:f===4?3:1);g++)m(ue(v.x+(g?
(Ee()-.5)*.3:0),et(v.x,v.z)+g*.42,v.z+(g?(Ee()-.5)*.3:0),Ee()*6),v.r*(g?.96:1),9)})}function xg({W:i,S:e,FO:t,FL:n,FC:r,metti:s}){let a=(j,Q,$,fe,ve)=>{
let ee=Ts(j,(Q+$)/2,0),H=Math.hypot($-Q,ve-fe),K=co(j.dir[0]*($-Q)/H,(ve-fe)/H,j.dir[1]*($-Q)/H),ce=co(-j.dir[1],0,j.dir[0]),oe=ce.clone().cross(K);return oe.
y<0&&(ce.negate(),oe.negate()),{m:new we().makeBasis(ce,K,oe),c:co(ee.x,(fe+ve)/2+et(ee.x,ee.z),ee.z),Z:oe,l:H}},o=He.mezza,c=1.5,l=bd();l.repeat.set(
1/(o*2+.2),1/(c*2+.2)),l.offset.set(.5,.5),l.wrapS=l.wrapT=mi;let h=new bn;h.moveTo(-o+.22,-c),h.lineTo(o-.22,-c),h.quadraticCurveTo(o,-c,o-.04,-c+.3),
h.lineTo(o-.08,c-.85),h.quadraticCurveTo(o+.16,c-.05,o-.6,c),h.quadraticCurveTo(0,c+.08,-o+.6,c),h.quadraticCurveTo(-o-.16,c-.05,-o+.08,c-.85),h.lineTo(
-o+.04,-c+.3),h.quadraticCurveTo(-o,-c,-o+.22,-c);let p=new Bn(h,{depth:.24,bevelEnabled:!0,bevelThickness:.06,bevelSize:.06,bevelSegments:2,curveSegments:8}).
translate(0,0,-.3),u=[new ze({map:l,roughness:.85}),new ze({color:"#9a551f",roughness:.8})],d=()=>{let j=new Pe(p,u);return j.castShadow=j.receiveShadow=
!0,e.add(j),j},m=(j,Q)=>{j.quaternion.setFromRotationMatrix(Q.m),j.position.copy(Q.c)},v=He.lungo,f=a(He,0,He.fetta+.04,0,He.alto+.02),g=a(He,v,He.fino-
.06,0,He.alto+.02);m(d(),g);let{x:_,z:x,w:y,h:b,d:M}=Jt,A=d(),L=d();i.pane={volo:A,altra:L,fine:{p:f.c.clone(),q:new pt().setFromRotationMatrix(f.m)},
inizio:{p:co(_-1.5,b-.45,x+.75),q:new pt}},L.position.set(_+1.5,b-.45,x-.75);{let j=Ts(He,(He.da+He.fino)/2,0),Q=He.fino-He.da,$=new ze({map:Sd(),roughness:.4}),
fe=new ze({color:"#ff9a24",roughness:.5}),ve=s(new vt(Q,He.alto,o*2),[fe,fe,new ze({map:eh(Q/o/2),roughness:.38}),fe,$,$]);ve.position.set(j.x,He.alto/
2,j.z),ve.rotation.y=Math.atan2(He.dir[1],-He.dir[0]),i.cartone=ve}let N=new bn,B=y/2-.2,z=1.3;N.moveTo(-B,.5),N.lineTo(-B,b-z),N.quadraticCurveTo(-B,
b,-B+z,b),N.lineTo(B-z,b),N.quadraticCurveTo(B,b,B,b-z),N.lineTo(B,.5);let O=new Bn(N,{depth:M-.7,bevelEnabled:!0,bevelThickness:.35,bevelSize:.3,bevelSegments:4,
curveSegments:10}).translate(0,0,-(M-.7)/2),k=ue(_,0,x);n.da(k,O,Se("#7fd0bd"),{ao:.8}),r.box(k,y+.3,.5,M+.2,rn,{y0:0});for(let j of[-.75,.75])r.box(k.
clone().multiply(ue(0,0,j)),6.1,.12,.86,rn,{y0:b-.04}),t.box(k.clone().multiply(ue(0,0,j)),5.8,.1,.58,ah,{y0:b+.02});let V=k.clone().multiply(ue(-2.2,
2.5,M/2+.05,0,Math.PI/2));r.cil(V,.52,.5,.2,24,rn),t.cil(V,.38,.34,.34,20,Se("#e8efe9")),t.box(V.clone().multiply(ue(0,.34,-.16)),.07,.04,.3,ah);for(let j of[
0,1,2])r.cil(k.clone().multiply(ue(-1+j*.62,2.5,M/2+.05,0,Math.PI/2)),.16,.15,.16,14,rn);r.box(k,5.2,.16,.1,rn,{y0:1.35});let Y=s(new vt(.5,.5,1.1),new ze(
{color:"#2a1712",roughness:.4}));Y.position.set(_+y/2+.35,1.6,x),i.leva=Y}function yg({W:i,S:e,FO:t,FL:n}){let r=Xc,s=new Sn({color:"#b30f2c",roughness:.08,
clearcoat:1,clearcoatRoughness:.04,emissive:"#5a0010",emissiveIntensity:.35}),a=120,o=9,c=[r.x,et(r.x,r.z)+.15,r.z],l=[];for(let y=1;y<=o;y++)for(let b=0;b<
a;b++){let M=b/a*Ti,A=y/o,L=A*jc(M),N=r.x+Math.cos(M)*L,B=r.z+Math.sin(M)*L;c.push(N,et(N,B)+.15*Math.sqrt(Math.max(0,1-A**6))+.012,B);let z=1+(y-1)*a+
b,O=1+(y-1)*a+(b+1)%a;y===1?l.push(0,O,z):l.push(z-a,O-a,z,O-a,O,z)}let h=new Ge;h.setAttribute("position",new be(c,3)),h.setIndex(l),h.computeVertexNormals(),
i.metti(h,s,{ombra:!1}),nn(22);for(let y=0;y<90;y++){let b=r.x+(Ee()-.5)*7,M=r.z+(Ee()-.5)*8;si(b,M,-.3)&&t.da(ue(b,et(b,M)+.16,M,Ee()*3),bt(.075,.03,
.045,6,4),Se("#ffd98a"))}for(let y=0;y<40;y++){let b=r.x+(Ee()-.5)*5,M=r.z+(Ee()-.5)*5;y%3===0&&si(b,M,-.5)&&n.da(ue(b,et(b,M)+.1,M,Ee()*6,Ee()*.5),bt(
.24+Ee()*.1,.14,.19,9,6),[.62,.02,.06])}let p=new wt,u=Math.atan2(qt.dir[1],qt.dir[0]),d=qt.r/1.22,m=[[0,0],[1.12,0],[1.22,.15],[1.22,2.3],[.98,2.7],[
.98,3]].map(y=>new re(...y)),v=new Pe(new cn(m,32),new Sn({color:"#ffffff",transparent:!0,opacity:.28,roughness:.04,clearcoat:1,side:Tn,depthWrite:!1})),
f=new Pe(new Ct(1.08,1.08,2.45,28),s),g=new Pe(new Ct(.9,1.06,.5,24),s),_=new Pe(new Ct(1.25,1.25,1.35,30,1,!0,-Math.PI/2-1.3,2.6),new ze({map:wd(),roughness:.6,
side:Tn}));f.position.y=1.3,g.position.y=2.75,_.position.y=1.2,v.renderOrder=5,f.castShadow=v.castShadow=!0,p.add(f,g,_,v),p.scale.setScalar(d),p.rotation.
set(0,-u,-Math.PI/2,"YXZ"),p.position.set(qt.x-qt.dir[0]*1.35,qt.r,qt.z-qt.dir[1]*1.35),e.add(p);let x=ue(7.6,.02,1.6);t.cil(x,1,1,.36,28,Se("#d8443e")),
t.cil(x,.78,.78,.02,28,Se("#fff4e2"),{y0:.37})}function Fd(i,e,t){let r=[];for(let c=0;c<t.length-1;c++)for(let l=0;l<4;l++){let h=l/4;r.push(t[c].map(
(p,u)=>qe(p,t[c+1][u],h)))}r.push(t.at(-1));let s=[],a=[];r.forEach(([c,l,h],p)=>{for(let u=0;u<=10;u++){let d=Math.PI*u/10;if(s.push(Math.cos(d)*l,h-
.1+Math.sin(d)*.13,c),p&&u){let m=p*11+u;a.push(m-10-2,m-1,m,m-10-2,m,m-10-1)}}});let o=new Ge;o.setAttribute("position",new be(s,3)),o.setIndex(a),o.
computeVertexNormals(),o.attributes.normal.getY(Math.floor(10/2))<0&&(a.reverse(),o.setIndex(a),o.computeVertexNormals()),i.da(e,o,rn,{ao:.9,su:1.05})}
function Mg({FO:i,FC:e,FL:t}){let n=ue(-.35,.1,20.4,Math.PI,0,0,.82),r=.03;e.da(n.clone().multiply(ue(0,.1,0)),bt(1.6,.34,2.4,26,12),rn),e.da(n.clone().
multiply(ue(0,.3,0)),bt(1.28,.14,2.02,24,8),Se("#aeb8c4")),Fd(e,n.clone().multiply(ue(0,0,0,r)),[[2.2,.62,.16],[3,.3,.3],[4.6,.2,.36],[8,.2,.3],[11,.3,
.22],[13.4,.46,.16],[14.6,.44,.12],[15,.2,.1]]);let s=ue(27,0,32,.04);i.box(s,13.5,.1,3,Se("#2b8f95"),{ao:.8,su:1.05}),i.box(s.clone().multiply(ue(0,0,
-1.35)),13.5,.11,.14,St),i.box(s.clone().multiply(ue(0,0,1.35)),13.5,.11,.14,St);let a=s.clone().multiply(ue(.4,.12,0));for(let c=0;c<4;c++)e.box(a.clone().
multiply(ue(4.4,0,(c-1.5)*.33)),3,.13,.16,rn);e.box(a.clone().multiply(ue(2.4,0,0)),1.4,.15,1.2,rn),Fd(e,a.clone().multiply(ue(0,0,0,-Math.PI/2)),[[-1.8,
.5,.1],[-1,.24,.12],[1,.17,.16],[4,.24,.12],[5.6,.4,.1],[6.3,.36,.08],[6.6,.14,.06]]);let o=ue(40.5,.52,31.9,-.1);t.da(o,new Ct(.5,.5,5.4,22).rotateZ(
Math.PI/2),sh);for(let c of[1,-1])t.da(o.clone().multiply(ue(c*3.4,0,0)),new ki(.23,.9,5,12).rotateZ(Math.PI/2),Se("#c8413c"))}function bg({W:i,S:e,FO:t,
FL:n,metti:r}){let s=Zt[0],a=["#ff9fb8","#a9e2b3","#ffdc8f","#cdaef3","#ffb692"],o=oo.find(d=>d.lato<0);for(let d of oo)for(let m=0;m<(d===o?6:2);m++){
let v=Se(a[(m*2+(d===o?0:1))%5]);t.tornio(ue(d.x,et(d.x,d.z)+m*.56,d.z,m),[[0,0],[.66,0],[.74,.1],[.72,.2],[.6,.22],[.62,.33],[.72,.35],[.74,.44],[.6,
.55],[0,.57]],22,(f,g)=>g>.21&&g<.34?St:v,{ao:.85,su:1.08})}t.cil(ue(o.x,3.3,o.z),.06,.05,2.3,8,Se("#e8c48a"));let c=new Mt(1.7,1.05,14,1),l=c.attributes.
position;for(let d=0;d<l.count;d++){let m=l.getX(d)+.85;l.setXYZ(d,m,l.getY(d),Math.sin(m*3.4)*.13*m)}c.computeVertexNormals();let h=th();h.wrapS=h.wrapT=
mi,h.repeat.set(1.5,.25),r(c,new ze({map:h,roughness:.85,side:Tn})).position.set(o.x+.05,5.05,o.z);let u=r(new Mt(1.5,s.w*2-.1).rotateX(-Math.PI/2),new ze(
{map:th(),roughness:.8,polygonOffset:!0,polygonOffsetFactor:-2}),{ombra:!1});u.position.set(s.x,.04,s.z),u.rotation.y=-s.a,i.semafori=Kc.map(d=>{let m=Nt(
d),v=et(d.x,d.z);n.tornio(m,[[0,0],[.34,0],[.12,.16],[.12,.36],[.42,.6],[.46,.78],[.36,.78],[0,.5]],18,ho),n.da(m,new Fn(.41,18,10,0,Ti,Math.PI*.28,Math.
PI*.72).scale(1,1.15,1).translate(0,.86,0),St);let f=new Pe(new Fn(.31,18,12).scale(1,.7,1),new Qe({color:"#ffae2a"}));return f.position.set(d.x,v+1.2,
d.z),e.add(f),f})}function Sg({W:i,S:e,FO:t,FL:n,metti:r}){let s=Nt(Ji,0,Ji.r/1.77),a=Nt(Ka),o=Nt(Yc,0,.95),c=Nt(Zc),l=Nt(io,0,io.r/3.3),h=Nt(ro,0,ro.
r/1.95),p=Nt(no,0,no.r/1.38),u=Nt(so,0,so.r/1.55),d=new Sn({color:"#eaf6ff",transparent:!0,opacity:.2,roughness:.04,clearcoat:1,envMap:e.environment,envMapIntensity:1.5,
depthWrite:!1}),m=(z,O,k,V)=>{let Y=r(new cn(O.map(j=>new re(...j)),34),k,V);return Y.applyMatrix4(z),Y};n.cil(s,1.62,1.62,2.5,30,Se("#f0920c"),{ao:.55,
su:1.35}),t.cil(s,1.77,1.77,.95,34,Se("#fff4dc"),{y0:.75,tappo:!1}),t.cil(s,1.785,1.785,.13,34,Se("#d98a10"),{y0:.86,tappo:!1}),t.cil(s,1.785,1.785,.13,
34,Se("#d98a10"),{y0:1.46,tappo:!1}),m(s,[[1.7,0],[1.75,.2],[1.75,2.9],[1.5,3.3],[1.5,3.6]],d,{ombra:!1}).renderOrder=5;for(let z=0;z<6;z++)t.cil(s.clone().
multiply(ue(.5,2.6+z*.24,0,0,0,-.3)),.52-Math.abs(z-2.5)*.06,.5-Math.abs(z-2.5)*.06,.15,16,Se("#b97a3a"));t.cil(s.clone().multiply(ue(.5,3.8,0,0,0,-.3)),
.13,.13,4,10,Se("#b97a3a"));let v=new ze({map:Td(),roughness:.55}),f=new ze({color:"#1f5fb8",roughness:.55});r(new vt(7.2,9.9,2.4),[f,f,f,f,v,v]).applyMatrix4(
a.clone().multiply(ue(0,4.95,0,-.16))),n.cil(o,1.55,1.55,5.2,30,St),n.cil(o,1.55,.72,1.5,30,St,{y0:5.2}),m(o,[[1.68,0],[1.7,5.3],[.82,7],[.8,8.2],[.95,
8.3]],d,{ombra:!1}).renderOrder=5,n.cil(o,.92,.92,.4,22,Se("#d8443e"),{y0:8.2});let _=()=>{let z=eh(2.41);return z.center.set(.5,.5),z.rotation=Math.PI/
2,new ze({map:z,roughness:.4})},x=_(),y=new ze({color:"#ff9a24",roughness:.4});r(new vt(2.9,7,2.9),[x,x,y,y,x,x]).applyMatrix4(c.clone().multiply(ue(0,
3.5,0,.5))),t.prisma(c.clone().multiply(ue(0,7,0,.5)),[[-1.45,0],[1.45,0],[.12,1.5],[.12,2.1],[-.12,2.1],[-.12,1.5]],2.9,Se("#ffb347")),n.cil(c.clone().
multiply(ue(.35,7.6,.75,.5,.72)),.48,.48,.4,18,Se("#0f7f66")),n.tornio(l,[[0,0],[2,0],[2.3,.16],[3.1,.5],[3.3,.62],[3.24,.7],[2.4,.36],[0,.34]],44,St),
nn(9);for(let z=0;z<6;z++)t.da(l.clone().multiply(ue((Ee()-.5)*.3,.34+z*.42,(Ee()-.5)*.3)),new Ct(2.05,2.05,.4,34).translate(0,.2,0),(O,k,V)=>Math.hypot(
O,V)>2||k<.02?[.96,.78,.45]:[.8,.47,.17]);t.box(l.clone().multiply(ue(.2,2.86,.1,.5)),.9,.34,.9,Se("#ffe680")),n.da(l.clone().multiply(ue(0,2.84,0)),new Ct(
1.5,1.62,.1,26),Se("#8a3d0c")),n.tornio(h,[[0,0],[1.85,0],[1.95,.3],[1.5,3.2],[1.15,4.3],[1.2,4.5],[0,4.5]],34,(z,O)=>O>3.55&&O<3.95?St:Se("#2b5db0"),
{ao:.8}),n.tornio(h,[[1.2,4.5],[1,5],[.3,5.3],[.16,5.5],[.3,5.8],[0,5.95]],26,Se("#2b5db0")),n.da(h.clone().multiply(ue(1.7,2.8,0)),new hn(1.2,.2,10,22,
Math.PI*1.1).rotateZ(-Math.PI*.55),ah),n.da(h.clone().multiply(ue(-1.75,3.1,0,0,0,.85)),new Ct(.22,.5,2.2,14),Se("#2b5db0")),n.cil(p,1.05,1.2,2.5,26,Se(
"#ff9d1f")),m(p,[[1.12,0],[1.38,3.5]],d,{ombra:!1}).renderOrder=5,t.cil(p.clone().multiply(ue(.5,1,0,0,0,-.28)),.1,.1,4.2,8,Se("#ff5a78")),t.cil(u,.95,
1.35,1.3,20,Se("#e86a7e")),t.da(u.clone().multiply(ue(0,1.35,0)),bt(1.55,1.05,1.55,22,14),(z,O,k)=>Math.sin(z*6+k*3)*Math.sin(k*7)>.8?[.12,.1,.3]:[.82,
.52,.24]);let M=Nt(ao,0,ao.r/2.6),A=(z,O,k)=>n.da(z,bt(O,O*.96,O,22,14),(V,Y)=>k.map(j=>j*(.78+.3*(Y/O*.5+.5))));n.tornio(M,[[0,0],[1.1,0],[1.2,.2],[1,
.45],[1.9,.9],[2.6,1.9],[2.5,1.98],[1.8,1.05],[0,.7]],40,(z,O)=>O>1.55&&O<1.75?St:ho,{ao:.8});for(let[z,O,k,V,Y]of[[-1.05,1.95,.5,1.02,Gr],[1.1,1.95,.4,
1.04,Gr],[0,1.95,-1,1,Gr],[.05,2.95,.1,1.04,Gr],[-.2,1.7,1.55,.8,Se("#8fce4a")],[1.65,2,-.95,.72,Se("#ffd23f")]])A(M.clone().multiply(ue(z,O,k)),V,Y);
for(let[z,O,k,V]of[[.35,4,.1,.5],[-1,3,.55,2.4]])t.da(M.clone().multiply(ue(z,O,k,V,0,-.35)),bt(.42,.05,.2,10,6),Se("#3fa04c"));let L=new wt,N=new $e;
N.da(null,bt(.34,.26,.26,14,10),z=>Math.sin(z*19)>.1?[.09,.06,.05]:[1,.76,.12]);let B=new Pe(N.geo(),i.mat.opaco);B.castShadow=!0,L.add(B),i.ali=[1,-1].
map(z=>{let O=new Pe(new Mn(.3,12).scale(1,.55,1),new Qe({color:"#ffffff",transparent:!0,opacity:.6,side:Tn,depthWrite:!1}));return O.position.set(-.02,
.24,z*.18),L.add(O),O}),e.add(L),i.ape=L}var kd=new we,Tg=new pt,wg=new yt,Eg=new R,Ag=new R,Vd=6,Si=(i,e=0,t=0,n=0,r=0,s=1)=>{kd.compose(Eg.set(i.x+e,
i.y+t,i.z+n),Tg.setFromEuler(wg.set(i.rx+r,i.ry+r*.6,i.rz+r*.8,"YXZ")),Ag.setScalar(Math.max(1e-4,i.s*s))),i.m.setMatrixAt(i.i,kd),i.m.instanceMatrix.
needsUpdate=!0};function Hd(i,e,t,n){for(let s of e.cordoli){let a=i.sponde[s.pezzo];if(a)if(i.mossi.add(a),s.struscia)a.volo==null&&(a.t=0,a.f=.5);else{
let o=e.cars[s.auto],c=Math.hypot(s.vx,s.vz)||1,l=s.vx/c,h=s.vz/c,p=(a.x-o.rx)*-h+(a.z-o.rz)*l,u=(Math.abs(p)<.06?a.i%2-.5:p)<0?-1:1,d=2.6+a.i%3*.6,m=c*
1.15+.8;Object.assign(a,{volo:0,dx:0,dy:.05,dz:0,vx:l*m-h*u*d,vz:h*m+l*u*d,vy:2+a.i*7%5*.3,g:0}),n.schizzi(a.x,a.y+.15,a.z,3,"#e3b06a",2.4,2.6)}}for(let s of i.
mossi){if(s.volo!=null){if(s.volo+=t,s.volo>Vd){let o=Math.min(1,(s.volo-Vd)*4);Si(s,0,.3*(1-o),0,0,o),o>=1&&(s.volo=null,i.mossi.delete(s));continue}
if(s.dy>0||s.vy>0)s.vy-=17*t,s.dy+=s.vy*t,s.dy<=0&&(s.dy=0,s.vy=s.vy<-1.6?-s.vy*.36:0,s.vx*=.55,s.vz*=.55);else{let o=Math.exp(-t*5);s.vx*=o,s.vz*=o}s.
dx+=s.vx*t,s.dz+=s.vz*t,s.g+=Math.hypot(s.vx,s.vz)*t*3,Si(s,s.dx,s.dy,s.dz,s.g,Math.max(0,Math.min(1,(2.1-s.volo)*3)));continue}if(s.t+=t*2.8,s.t>=1){
s.t=-1,Si(s),i.mossi.delete(s);continue}let a=Math.sin(Math.PI*s.t)*s.f;Si(s,s.nx*.17*a,.34*a,s.nz*.17*a,Math.sin(s.t*13)*(1-s.t)*s.f*.4)}let r=i.cancello;
if(e.ponte&&r.stato==="chiuso"){r.stato="vola",r.t=0;for(let s of r.pezzi){let a=i.pane.fine.p,o=s.x-a.x,c=s.z-a.z,l=Math.hypot(o,c)||1,h=2.2+s.i*7%5*
.5;s.vx=o/l*h,s.vz=c/l*h+1.2,s.vy=5+s.i*3%4*.7}}else if(!e.ponte&&r.stato!=="chiuso"){r.stato="chiuso";for(let s of r.pezzi)Si(s)}if(r.stato==="vola"){
r.t+=t;let s=r.t;for(let a of r.pezzi)Si(a,a.vx*s,Math.max(-a.y,a.vy*s-9*s*s),a.vz*s,s*9,Math.min(1,(1.25-s)*3));s>1.25&&(r.stato="aperto")}}function Wd(i){
for(let e of i.mossi)e.t=-1,e.volo=null,Si(e);i.mossi.clear()}function Cg({W:i,S:e}){i.mossi=new Set;let t=new we,n=new ze({vertexColors:!0,roughness:.5}),
{pezzi:r,cancello:s,orlo:a}=Od(),o=(m,v,f=!0)=>{let g=new ni(Bd[m](),n,v.length);g.castShadow=f,g.receiveShadow=!0,g.frustumCulled=!1;let _=new xe;return v.
forEach((x,y)=>{Object.assign(x,{m:g,i:y,s:x.s||1,rx:x.rx||0,ry:x.ry||0,rz:x.rz||0,t:-1,volo:null}),Si(x),g.setColorAt(y,_.set(x.c||"#ffffff").multiplyScalar(
x.k||1))}),e.add(g),v};i.sponde=r;for(let m of new Set(r.map(v=>v.tipo)))o(m,r.filter(v=>v.tipo===m));i.cancello={pezzi:o("crostino",s),stato:"chiuso",
t:0};let c=["#d79a4e","#f0c98a","#b9702c"],l=[],h=[],p=lo,u=()=>Ee()*6.3;nn(61),a.forEach((m,v)=>{if(v%3)return;let f=m.x+(Ee()-.5)*.7,g=m.z+(Ee()-.5)*
.7;l.push({x:f,z:g,y:et(f,g)+.05,rx:Ee()*3,ry:u(),s:.5+Ee()*.8,c:c[Ee()*3|0]})});for(let m=0;m<240;m++){let v=p.x0+1+Ee()*(p.x1-p.x0-2),f=p.z0+1+Ee()*
(p.z1-p.z0-2);l.push({x:v,z:f,y:et(v,f)+.05,rx:Ee()*3,ry:u(),s:.5+Ee(),c:c[Ee()*3|0]})}o("briciola",l,!1);let d=ai.r/3.5;for(let m=0;m<40;m++){let v=Ee()*
Ti,f=Math.sqrt(Ee())*2.7*d;h.push({x:ai.x+Math.cos(v)*f,z:ai.z+Math.sin(v)*f,y:2.47*d,rx:Ee()*.5,ry:u(),c:rh[m%4],s:.95})}o("anello",h),i.mobili={mirtillo:7,
mandorla:38};for(let m in i.mobili){let v=new ni(Bd[m](),n,i.mobili[m]);v.castShadow=v.receiveShadow=!0,v.frustumCulled=!1;for(let f=0;f<v.count;f++)v.
setMatrixAt(f,t.makeScale(0,0,0)),v.setColorAt(f,new xe("#fff"));e.add(v),i.mobili[m]=v}}var oh=new we,Rg=new pt,Pg=new pt,Ig=new yt,Xd=new R,Lg=new R(1,1,1),Ug=new xe,Dg={marmellata:["#b3122e",1.8],latte:["#fffdf6",1.2]},Ng={marmellata:["\
#c4142f",16,3.6],latte:["#ffffff",14,3.4],zucchero:["#ffe9bd",10,2.6]},jd={sfondo:"#f3dfc4",strada:"#ecc9b5",nebbia:{colore:"#f6dcb8",gara:[70,190],pano:[
90,230]},cielo:["#e6ecff","#d08a66"],riflessi:{fondo:"#7d6656",luci:[[0,6,-9,14,7,.4,"#fff4dc",7],[-9,5,-3,.4,6,8,"#ffd9a8",3],[9,4,0,.4,5,10,"#9fd8e8",
1.6],[0,9,0,6,.4,3,"#ffffff",3],[0,-4,0,20,.4,20,"#c98a68",1]]},immagine:{soglia:[1.15,2.6],bagliore:[.16,.2],esposizione:.86,vignetta:.5,colore:1.16},
ombre:{lato:24,su:22,giu:22,lontano:140,pano:1.4},freccia:"#18b7a6",luci:[{cielo:.95,sole:3.6,colore:"#ffc79a",da:[-36,24,-30],ambiente:.24,alba:1},{cielo:.95,
sole:3.5,colore:"#ffdfb8",da:[-27,31,-30],ambiente:.25,alba:.35},{cielo:.98,sole:3.2,colore:"#ffefd6",da:[-14,38,-26],ambiente:.26,alba:0},{cielo:1,sole:3,
colore:"#fff6e6",da:[-3,42,-20],ambiente:.27,alba:0}],pano:{largo:{centro:[24.9,16],raggio:46,quota:36,angolo:.1,oscilla:.12,guarda:[24.4,0,14.6],campo:40}},
costruisci:Gd,tracce:{opaco:.34,colore:i=>{let e=Dg[i.sup];e&&([i.tintaS,i.sporca]=e);let t=i.sporca||0;return i.sporca=Math.max(0,t-.05),t>0?i.tintaS:
i.deriva>.12&&i.speed>90?"#4a3430":null}},accendi(i,e){i.luci.cielo.color.set("#ffffff").lerp(Ug.set("#ffb98a"),e.alba*.75).multiplyScalar(1.15-e.alba*
.3)},prepara(i){let[e]=i.W.matAuto;e.color.setScalar(.88),e.envMapIntensity=.55,e.roughness=.34,i.W.contorno.uniforms.s.value=.0021,i.W.contornoForte.
uniforms.s.value=.0034},nuova(i){Wd(i.W)},anima(i,e,t,n,r){var v,f;for(let g of i.vapore){let _=(g.f+n*.11)%1,x=g.f*9;g.s.position.set(g.x+Math.sin(x+
_*4)*(.5+_*.9)*g.k,g.y+_*6.5*g.k,g.z+Math.cos(x*1.7+_*3)*.7*g.k),g.s.scale.setScalar((1.6+_*3.4)*g.k),g.s.material.opacity=.26*Math.sin(Math.PI*_)}Ld(
i,e,n,r),Hd(i,e,t,r);let{volo:s,altra:a,inizio:o,fine:c}=i.pane,l=e.fetta==null?0:e.fetta,h=Ze(l),p=Jt.h-.45;s.position.lerpVectors(o.p,c.p,h),s.position.
y+=Math.sin(Math.PI*l)*3.4,s.quaternion.slerpQuaternions(o.q,c.q,h),l>0&&l<1&&s.quaternion.multiply(Pg.setFromAxisAngle(Xd.set(1,0,0),-Math.PI*2*Ze(l))),
a.position.y=p+(e.fetta==null?0:Math.max(0,Math.sin(Math.min(1,l*1.7)*Math.PI))*3),i.leva.position.y=e.fetta==null?1.6:qe(1.6,3.4,Ze(l*6)),e.fetta!=null&&
i.panePrima==null&&r.schizzi(Jt.x-1,Jt.h+.4,Jt.z,18,"#e8b063",3,6),e.ponte&&i.pontePrima===!1&&r.schizzi(c.p.x,.3,c.p.z,26,"#fff3df",6,3),i.panePrima=
e.fetta,i.pontePrima=e.ponte,i.semafori.forEach((g,_)=>g.material.color.set(e.via==null?"#ffae2a":e.via===0?"#38e05c":e.via<=3-_?"#ff3a22":"#6d2a1c"));
let u={mirtillo:0,mandorla:0};for(let g of e.mobili){let _=i.mobili[g.tipo],x=u[g.tipo]++;if(x>=_.count)continue;if(g.attesa>0){_.setMatrixAt(x,oh.makeScale(
0,0,0));continue}let y=g.tipo==="mirtillo",b=y?1:.6;_.setMatrixAt(x,oh.compose(Xd.set(g.x,(g.y??0)+(y?.3:.16),g.z),Rg.setFromEuler(Ig.set(g.gx*b,(g.giro||
0)+(g.gx+g.gz)*.2,g.gz*b)),Lg.setScalar(y?1:1.12)))}for(let g in u){let _=i.mobili[g];for(let x=u[g];x<_.count;x++)_.setMatrixAt(x,oh.makeScale(0,0,0));
_.instanceMatrix.needsUpdate=!0,_.instanceColor&&(_.instanceColor.needsUpdate=!0)}for(let g of e.cars){let _=r.corpi[g.id];if(!_)continue;i.ombreVolo??
(i.ombreVolo=[]);let x=(v=i.ombreVolo)[f=g.id]??(v[f]=(()=>{let M=new Pe(new Mt(1,1).rotateX(-Math.PI/2),new Qe({map:i.sfVolo??(i.sfVolo=Ud()),color:"\
#1a0804",transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3}));return M.renderOrder=3,i.S.add(M),M})()),y=g.c.onBridge?0:et(g.rx,g.rz),
b=g.rh-y;if(x.visible=!g.via&&!g.cade&&b>.25&&(g.aria||g.sh>.25),x.visible&&(x.position.set(g.rx,y+(si(g.rx,g.rz)?.2:.06),g.rz),x.rotation.y=-g.ra,x.scale.
set(1.35+b*.16,1,.95+b*.14),x.material.opacity=Ke(.86-b*.14,.42,.8)),g.capriola){let M=2*Math.PI*Ze(Ke((g.volo*g.durataVolo-.06)/(g.durataVolo-.15),0,
1)),A=.26;_.rotation.z+=M,_.position.y+=A*(1-Math.cos(M)),_.position.x+=Math.cos(g.ra)*Math.sin(M)*A,_.position.z+=Math.sin(g.ra)*Math.sin(M)*A}if(g.parte&&
(g.parte=!1,r.schizzi(g.rx,.4,g.rz,g.id===e.io?16:8,"#ffd98a",3.4,3.4)),g.atterra){r.schizzi(g.rx,g.rh+.1,g.rz,8,"#e9c79a",4,2);for(let M=0;M<5;M++)r.
nuvola(g.rx+Math.cos(M*1.26)*.3,g.rh+.04,g.rz+Math.sin(M*1.26)*.3,Math.cos(M*1.26)*1.6,Math.sin(M*1.26)*1.6,.16,.5)}if(t>0&&g.id===e.io&&g.lama&&si(g.
rx,g.rz)&&Math.random()<.5&&r.schizzi(g.rx,.2,g.rz,1,"#d01a34",1.2,4.4),g.sup!==g.supPrima){g.supPrima=g.sup;let M=Ng[g.sup];M&&r.schizzi(g.rx,g.rh+.15,
g.rz,M[1],M[0],M[2],M[2])}g.sup==="marmellata"&&t>0&&Math.random()<.3&&r.schizzi(g.rx,g.rh+.1,g.rz,1,"#c4142f",2,2.4)}let d=n*.9,m=i.ape;m.position.set(
Ji.x+Math.cos(d)*2.6,4+Math.sin(n*2.3)*.5,Ji.z+Math.sin(d)*2),m.rotation.set(0,-Math.atan2(Math.cos(d)*2,-Math.sin(d)*2.6),0),i.ali.forEach((g,_)=>g.rotation.
x=(_?1:-1)*(.5+.8*Math.sin(n*70)))}};var ch={"colazione-turbo":{T:Qa,terreno:ws,scena:jd,telecamera:{gradi:48,distanza:19.5,campo:31}}},_t=null,Rs=null,Xn=null,Xr=null,Ps=null,Wr=!1,uo=0,
Pn={avvii:0,caricamentoMs:0,errore:null,perdite:0},qd=()=>({quadri:0,secondi:0,lenti:0,lentissimi:0,scala:new Array(12).fill(0),cambi:[],chiamate:0,triangoli:0,
disegnoMs:0}),it=qd(),Cs=[],Hr=null,lh=!1,zg=()=>(document.querySelector('script[src*="palco3d.js"]')?.src||"").split("?v=")[1]||"",Og=(i,e,t)=>Promise.
race([i,new Promise((n,r)=>setTimeout(()=>r(Error("tempo scaduto: "+t)),e))]);function Yd(){try{let i=document.createElement("canvas"),e=i.getContext(
"webgl2");if(!e)return!1;let t=e.getParameter(e.MAX_TEXTURE_SIZE)>=4096;return e.getExtension("WEBGL_lose_context")?.loseContext(),t}catch{return!1}}function Bg(i){
hh();let e=document.createElement("canvas");e.id="palco3d",e.setAttribute("aria-hidden","true"),Object.assign(e.style,{position:"fixed",inset:"0",width:"\
100%",height:"100%",display:"none",touchAction:"none",pointerEvents:"none"});let t=document.getElementById("game");t.parentNode.insertBefore(e,t),Xn=e,
e.addEventListener("webglcontextlost",n=>{n.preventDefault(),Wr=!0,Pn.perdite++,Pn.errore="contesto WebGL perso"}),_t=dd(ch[i],e,{versione:zg(),calmo:matchMedia(
"(prefers-reduced-motion:reduce)").matches,qualita:2}),Rs=_d(),Ps=i,Wr=!1}function hh(){try{_t?.chiudi()}catch{}Xn?.remove(),_t=Rs=Xn=Ps=Xr=null}async function Fg(i,e){
let t=performance.now();if(Pn.errore=null,!ch[i])return!1;try{if(!_t||Ps!==i||Wr){if(!Yd())throw Error("WebGL2 assente");Bg(i)}return await Og(_t.schiera(
e),2e4,"auto"),_t.misura(),await kg(e.length),Pn.avvii++,Pn.caricamentoMs=Math.round(performance.now()-t),!0}catch(n){return Pn.errore=String(n?.message||
n).slice(0,160),console.warn("Palco 3D non disponibile:",Pn.errore),hh(),!1}}async function kg(i){let{app:e,tele:t}=_t,n={cars:Array.from({length:i},(s,a)=>({
id:a,c:{},rx:9+a,rz:26,ra:0,rh:0,sh:0,speed:0,sterzo:0,deriva:0,vxu:0,vzu:0,aTerra:!0,turbo:a?0:1,preda:null,lungo:1})),io:0,latte:{x:16,z:25.4,a:0,rx:2.2,
rz:1.2,i:4,eta:2.6,livello:.8,avviso:2},zucchero:{x:38,z:23,a:0,rx:1.6,rz:.8,i:5,eta:1.6,livello:.5,avviso:1.2},fetta:.4,ponte:!1,mobili:[],molla:0,avanzata:0,
pano:1,olio:[{x:12,z:26,r:.7,fase:0,eta:1,resta:5}],scatole:[{x:14,z:26,fase:0,pronta:!0}],cordoli:[],t:0};n.cars[0].preda=n.cars[i-1],t.posa({x:405,y:1170,
a:0}),e.schizzi(10,.5,26,4,"#ffffff"),e.nuvola(10,.2,26,0,0),Xn.style.display="block",Xn.style.visibility="hidden";for(let s of[1,0])n.pano=s,_t.disegna(
n,.016,1),await new Promise(a=>setTimeout(a,0));_t.R.getContext().finish?.(),Xn.style.visibility="",Xn.style.display="none",e.E.azzera()}function Vg(i){
Xr=i,it=qd(),Cs=[],uo=0,lh=!1,Hr=null,Rs.nuova(i),_t.nuovaGara(i.player),Xn.style.display="block"}var Zd=i=>!!_t&&!Wr&&!!i&&i.trackId===Ps;function Gg(i){
Xr===i&&_t&&_t.tele.passo(i.player)}function Hg(i){let e=Cs.sort((r,s)=>r-s)[60];if(Cs=[],lh||e<=.0215)return;let t=_t.qualita,n=r=>{_t.qualita=r,it.cambi.
push({t:+i.time.toFixed(1),da:t,a:r,ms:+(e*1e3).toFixed(1)})};t>0?(Hr??(Hr={q:t,m:e}),n(t-1)):Hr&&e>Hr.m*.88&&(n(Hr.q),lh=!0)}function Wg(i,e,t){if(!Zd(
i))return!1;Xr!==i&&Vg(i);let n=performance.now(),r=uo?(n-uo)/1e3:0,s=Math.min(.1,r);uo=n;try{let a=Rs.quadro(i,e,i.paused?0:s);_t.disegna(a,i.paused?
0:s,t);let o=performance.now()-n;if(i.countdown<=0&&!i.finished&&!i.paused&&r>0&&r<2&&!document.hidden&&(it.quadri++,it.secondi+=r,it.disegnoMs+=o,it.
scala[Math.min(11,Math.floor(r*1e3/8.34))]++,r>.034&&it.lenti++,r>.05&&it.lentissimi++,Cs.push(r),Cs.length>90&&Hg(i),it.quadri%240===1)){let c=_t.conto();
it.chiamate=Math.max(it.chiamate,c.chiamate),it.triangoli=Math.max(it.triangoli,c.triangoli)}return!Wr}catch(a){return Pn.errore=String(a?.stack||a).slice(
0,400),console.error("Palco 3D fermato:",a),Wr=!0,Jd(),!1}}function Jd(){Xn&&(Xn.style.display="none"),Xr=null}function Xg(){let i=_t?.R.getContext(),
e=i?.getExtension("WEBGL_debug_renderer_info");return{versione:"R1",circuito:Ps,errore:Pn.errore,perdite:Pn.perdite,caricamentoMs:Pn.caricamentoMs,fotogrammi:it.
quadri,secondi:+it.secondi.toFixed(1),fps:it.secondi?+(it.quadri/it.secondi).toFixed(1):null,oltre34ms:it.lenti,oltre50ms:it.lentissimi,distribuzione8ms:it.
scala.slice(),disegnoMs:it.quadri?+(it.disegnoMs/it.quadri).toFixed(2):null,qualita:_t?.qualita??null,cambiQualita:it.cambi.slice(0,12),chiamate:it.chiamate,
triangoli:it.triangoli,dpr:_t?.dpr??null,schermo:[innerWidth,innerHeight,devicePixelRatio],gpu:e?i.getParameter(e.UNMASKED_RENDERER_WEBGL):i?i.getParameter(
i.RENDERER):null}}window.TTRPalco3D=Object.freeze({versione:"R1",circuiti:Object.keys(ch),supportato:Yd,prepara:Fg,pronto:Zd,passo:Gg,disegna:Wg,esci:Jd,
smonta:hh,diagnosi:Xg,get attivo(){return!!Xr},get _palco(){return _t},get _stato(){return Rs}});})();
