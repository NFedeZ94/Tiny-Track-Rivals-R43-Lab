/* Palco 3D di Tiny Track Rivals. Contiene three.js r170 (MIT). Sorgenti: 08669263052ca8242f63cd6b3e1a61220e25bf9c2a9e8fe62bbe795d2430e13b */
(()=>{/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Zf=2;var Qg=0,e1=1,Ot=2;var Mr=2;var Jf=5,qr=100,t1=101,n1=102;var i1=200,r1=201,a1=202,s1=203,Vh=204,Hh=205,o1=206,l1=207,c1=208,h1=209,u1=210,d1=211,p1=212,f1=213,m1=214,g1=0,v1=1,x1=2,y1=3,M1=4,_1=5,hd=6,b1=7;var Kf=300,Wa=301,ja=302,Xh=303,Wh=304,Yl=306,mr=1e3,Js=1001,jh=1002,On=1003,S1=1004;var Fo=1005;var ai=1006,sh=1007;var ka=1008;var Ai=1009,$f=1010,Qf=1011,Ks=1012,ud=1013,Jr=1014,Ti=1015,_r=1016,dd=1017,pd=1018,qa=1020,em=35902,tm=1021,nm=1022,wi=1023,im=1024,rm=1025,$s=1026,Ya=1027,
fd=1028,md=1029,am=1030,gd=1031;var vd=1033,vl=33776,xl=33777,yl=33778,Ml=33779,qh=35840,Yh=35841,Zh=35842,Jh=35843,Kh=36196,$h=37492,Qh=37496,eu=37808,tu=37809,nu=37810,iu=37811,ru=37812,
au=37813,su=37814,ou=37815,lu=37816,cu=37817,hu=37818,uu=37819,du=37820,pu=37821,_l=36492,fu=36494,mu=36495,sm=36283,gu=36284,vu=36285,xu=36286;var Sl=2300,yu=2301,oh=2302,Vp=2400,Hp=2401,Xp=2402;var Ga="",cn="srgb",br="srgb-linear",Zl="linear",ft="srgb";var ba=7680,om=7681;var lm=517;var cm=519,T1=512,w1=513,E1=514,A1=515,C1=516,R1=517,P1=518,I1=519,Mu=35044;var Wp="300 es",Za=2e3,Tl=2001,gr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=
[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(
t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){
if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let i=t.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(
this,e);e.target=null}}},on=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","\
18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","\
36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","\
54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","\
72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","\
90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","\
ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","\
cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","\
ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var bl=Math.PI/180,_u=180/Math.PI;function ki(){let n=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,i=4294967295*
Math.random()|0;return(on[255&n]+on[n>>8&255]+on[n>>16&255]+on[n>>24&255]+"-"+on[255&e]+on[e>>8&255]+"-"+on[e>>16&15|64]+on[e>>24&255]+"-"+on[63&t|128]+
on[t>>8&255]+"-"+on[t>>16&255]+on[t>>24&255]+on[255&i]+on[i>>8&255]+on[i>>16&255]+on[i>>24&255]).toLowerCase()}function en(n,e,t){return Math.max(e,Math.
min(t,n))}function z1(n,e){return(n%e+e)%e}function lh(n,e,t){return(1-t)*n+t*e}function Si(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:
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
sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(en(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(
e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){
return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.
x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){
return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(
t),a=this.x-e.x,s=this.y-e.y;return this.x=a*i-s*r+e.x,this.y=a*r+s*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.
iterator](){yield this.x,yield this.y}},We=class n{constructor(e,t,i,r,a,s,o,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&
this.set(e,t,i,r,a,s,o,l,c)}set(e,t,i,r,a,s,o,l,c){let h=this.elements;return h[0]=e,h[1]=r,h[2]=o,h[3]=t,h[4]=a,h[5]=l,h[6]=i,h[7]=s,h[8]=c,this}identity(){
return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=
i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),
this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,
e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,a=this.elements,s=i[0],o=i[3],l=i[6],c=i[1],
h=i[4],u=i[7],d=i[2],p=i[5],m=i[8],g=r[0],f=r[3],v=r[6],x=r[1],y=r[4],M=r[7],b=r[2],_=r[5],S=r[8];return a[0]=s*g+o*x+l*b,a[3]=s*f+o*y+l*_,a[6]=s*v+o*
M+l*S,a[1]=c*g+h*x+u*b,a[4]=c*f+h*y+u*_,a[7]=c*v+h*M+u*S,a[2]=d*g+p*x+m*b,a[5]=d*f+p*y+m*_,a[8]=d*v+p*M+m*S,this}multiplyScalar(e){let t=this.elements;
return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],
o=e[5],l=e[6],c=e[7],h=e[8];return t*s*h-t*o*c-i*a*h+i*o*l+r*a*c-r*s*l}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],
h=e[8],u=h*s-o*c,d=o*l-h*a,p=c*a-s*l,m=t*u+i*d+r*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/m;return e[0]=u*g,e[1]=(r*c-h*i)*g,e[2]=(o*i-r*
s)*g,e[3]=d*g,e[4]=(h*t-r*l)*g,e[5]=(r*a-o*t)*g,e[6]=p*g,e[7]=(i*l-c*t)*g,e[8]=(s*t-i*a)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],
t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){
let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,a,s,o){
let l=Math.cos(a),c=Math.sin(a);return this.set(i*l,i*c,-i*(l*s+c*o)+s+e,-r*c,r*l,-r*(-c*s+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(ch.
makeScale(e,t)),this}rotate(e){return this.premultiply(ch.makeRotation(-e)),this}translate(e,t){return this.premultiply(ch.makeTranslation(e,t)),this}makeTranslation(e,t){
return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,
-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==
i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],
e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.
elements)}},ch=new We;function hm(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function wl(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function L1(){let n=wl("canvas");return n.style.display="block",n}var jp={};
function js(n){n in jp||(jp[n]=!0,console.warn(n))}var ot={enabled:!0,workingColorSpace:br,spaces:{},convert:function(n,e,t){return this.enabled!==!1&&
e!==t&&e&&t&&(this.spaces[e].transfer===ft&&(n.r=Vi(n.r),n.g=Vi(n.g),n.b=Vi(n.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(n.applyMatrix3(
this.spaces[e].toXYZ),n.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===ft&&(n.r=Ha(n.r),n.g=Ha(n.g),n.b=Ha(n.b))),n},fromWorkingColorSpace:function(n,e){
return this.convert(n,this.workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this.workingColorSpace)},getPrimaries:function(n){
return this.spaces[n].primaries},getTransfer:function(n){return n===Ga?Zl:this.spaces[n].transfer},getLuminanceCoefficients:function(n,e=this.workingColorSpace){
return n.fromArray(this.spaces[e].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,e,t){return n.copy(this.
spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},
_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function Vi(n){return n<.04045?
.0773993808*n:Math.pow(.9478672986*n+.0521327014,2.4)}function Ha(n){return n<.0031308?12.92*n:1.055*Math.pow(n,.41666)-.055}var qp=[.64,.33,.3,.6,.15,
.06],Yp=[.2126,.7152,.0722],Zp=[.3127,.329],Jp=new We().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Kp=new We().
set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),Sa;ot.define({[br]:{primaries:qp,whitePoint:Zp,transfer:Zl,
toXYZ:Jp,fromXYZ:Kp,luminanceCoefficients:Yp,workingColorSpaceConfig:{unpackColorSpace:cn},outputColorSpaceConfig:{drawingBufferColorSpace:cn}},[cn]:{
primaries:qp,whitePoint:Zp,transfer:ft,toXYZ:Jp,fromXYZ:Kp,luminanceCoefficients:Yp,outputColorSpaceConfig:{drawingBufferColorSpace:cn}}});var bu=class{static getDataURL(e){
if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Sa===void 0&&(Sa=wl("canvas")),Sa.
width=e.width,Sa.height=e.height;let i=Sa.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Sa}return t.
width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):
t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof
HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=wl("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(
e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),a=r.data;for(let s=0;s<a.length;s++)a[s]=255*Vi(a[s]/255);return i.putImageData(r,0,
0),t}if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(255*Vi(t[i]/255)):
t[i]=Vi(t[i]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color spac\
e conversion applied."),e}},D1=0,El=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:D1++}),this.uuid=ki(),this.data=
e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==
void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let s=0,o=r.length;s<o;s++)
r[s].isDataTexture?a.push(hh(r[s].image)):a.push(hh(r[s]))}else a=hh(r);i.url=a}return t||(e.images[this.uuid]=i),i}};function hh(n){return typeof HTMLImageElement<
"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?bu.
getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to seri\
alize Texture."),{})}var U1=0,Tn=class n extends gr{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=1001,r=1001,a=1006,s=1008,o=1023,l=1009,c=n.DEFAULT_ANISOTROPY,h=""){
super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:U1++}),this.uuid=ki(),this.name="",this.source=new El(e),this.mipmaps=[],this.mapping=
t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=a,this.minFilter=s,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.
offset=new ae(0,0),this.repeat=new ae(1,1),this.center=new ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new We,this.generateMipmaps=!0,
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
userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Kf)return e;if(e.applyMatrix3(
this.matrix),e.x<0||e.x>1)switch(this.wrapS){case mr:e.x=e.x-Math.floor(e.x);break;case Js:e.x=e.x<0?0:1;break;case jh:Math.abs(Math.floor(e.x)%2)===1?
e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case mr:e.y=e.y-Math.floor(e.y);break;case Js:e.y=e.y<0?0:1;break;case jh:
Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,
this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Tn.DEFAULT_IMAGE=null,Tn.DEFAULT_MAPPING=Kf,Tn.DEFAULT_ANISOTROPY=1;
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
d)<.1&&Math.abs(u+g)<.1&&Math.abs(m+f)<.1&&Math.abs(c+p+v-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,M=(p+1)/2,b=(v+1)/2,_=(h+d)/4,S=(u+
g)/4,T=(m+f)/4;return y>M&&y>b?y<.01?(i=0,r=.707106781,a=.707106781):(i=Math.sqrt(y),r=_/i,a=S/i):M>b?M<.01?(i=.707106781,r=0,a=.707106781):(r=Math.sqrt(
M),i=_/r,a=T/r):b<.01?(i=.707106781,r=.707106781,a=0):(a=Math.sqrt(b),i=S/a,r=T/a),this.set(i,r,a,t),this}let x=Math.sqrt((f-m)*(f-m)+(u-g)*(u-g)+(d-h)*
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
random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Su=class extends gr{constructor(e=1,t=1,i={}){
super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new gt(0,0,e,t),this.scissorTest=!1,this.viewport=new gt(0,0,e,t);
let r={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ai,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,
resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let a=new Tn(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,
i.colorSpace);a.flipY=!1,a.generateMipmaps=i.generateMipmaps,a.internalFormat=i.internalFormat,this.textures=[];let s=i.count;for(let o=0;o<s;o++)this.
textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=
i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.
textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=
i;for(let r=0,a=this.textures.length;r<a;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i;this.dispose()}
this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,
this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.
length;i<r;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.
source=new El(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=
e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"\
dispose"})}},Bn=class extends Su{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Al=class extends Tn{constructor(e=null,t=1,i=1,r=1){
super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=On,this.minFilter=On,this.wrapR=Js,this.generateMipmaps=
!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Tu=class extends Tn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=
On,this.minFilter=On,this.wrapR=Js,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ct=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,a,s,o){let l=i[r+0],c=i[r+
1],h=i[r+2],u=i[r+3],d=a[s+0],p=a[s+1],m=a[s+2],g=a[s+3];if(o===0)return e[t+0]=l,e[t+1]=c,e[t+2]=h,void(e[t+3]=u);if(o===1)return e[t+0]=d,e[t+1]=p,e[t+
2]=m,void(e[t+3]=g);if(u!==g||l!==d||c!==p||h!==m){let f=1-o,v=l*d+c*p+h*m+u*g,x=v>=0?1:-1,y=1-v*v;if(y>Number.EPSILON){let b=Math.sqrt(y),_=Math.atan2(
b,v*x);f=Math.sin(f*_)/b,o=Math.sin(o*_)/b}let M=o*x;if(l=l*f+d*M,c=c*f+p*M,h=h*f+m*M,u=u*f+g*M,f===1-o){let b=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=b,c*=b,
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
return 2*Math.acos(Math.abs(en(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(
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
this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},C=class n{constructor(e=0,t=0,i=0){n.prototype.
isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,
this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:
this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:
return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){
return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,
this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){
return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.
y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){
return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion($p.setFromEuler(e))}applyAxisAngle(e,t){return this.
applyQuaternion($p.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6]*r,this.y=a[1]*t+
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
let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return uh.copy(this).projectOnVector(
e),this.sub(uh)}reflect(e){return this.sub(uh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)
return Math.PI/2;let i=this.dot(e)/t;return Math.acos(en(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.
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
z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},uh=new C,$p=new ct,oi=class{constructor(e=new C(1/0,1/0,1/0),t=new C(
-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,
i=e.length;t<i;t+=3)this.expandByPoint(ni.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(
ni.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){
let i=ni.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(
e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.
min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){
return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.
max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){
return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let a=i.getAttribute(
"position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let s=0,o=a.count;s<o;s++)e.isMesh===!0?e.getVertexPosition(s,ni):ni.fromBufferAttribute(
a,s),ni.applyMatrix4(e.matrixWorld),this.expandByPoint(ni);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Go.copy(e.boundingBox)):
(i.boundingBox===null&&i.computeBoundingBox(),Go.copy(i.boundingBox)),Go.applyMatrix4(e.matrixWorld),this.union(Go)}let r=e.children;for(let a=0,s=r.length;a<
s;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.
z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.
z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.
max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.
min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ni),ni.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;
return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.
min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=
e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Us),ko.
subVectors(this.max,Us),Ta.subVectors(e.a,Us),wa.subVectors(e.b,Us),Ea.subVectors(e.c,Us),cr.subVectors(wa,Ta),hr.subVectors(Ea,wa),Gr.subVectors(Ta,Ea);
let t=[0,-cr.z,cr.y,0,-hr.z,hr.y,0,-Gr.z,Gr.y,cr.z,0,-cr.x,hr.z,0,-hr.x,Gr.z,0,-Gr.x,-cr.y,cr.x,0,-hr.y,hr.x,0,-Gr.y,Gr.x,0];return!!dh(t,Ta,wa,Ea,ko)&&
(t=[1,0,0,0,1,0,0,0,1],!!dh(t,Ta,wa,Ea,ko)&&(Vo.crossVectors(cr,hr),t=[Vo.x,Vo.y,Vo.z],dh(t,Ta,wa,Ea,ko)))}clampPoint(e,t){return t.copy(e).clamp(this.
min,this.max)}distanceToPoint(e){return this.clampPoint(e,ni).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.
center),e.radius=.5*this.getSize(ni).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){
return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Di[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),
Di[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Di[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Di[3].set(this.min.x,this.max.
y,this.max.z).applyMatrix4(e),Di[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Di[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),
Di[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Di[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Di)),this}translate(e){
return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Di=[new C,new C,new C,new C,new C,new C,
new C,new C],ni=new C,Go=new oi,Ta=new C,wa=new C,Ea=new C,cr=new C,hr=new C,Gr=new C,Us=new C,ko=new C,Vo=new C,kr=new C;function dh(n,e,t,i,r){for(let a=0,
s=n.length-3;a<=s;a+=3){kr.fromArray(n,a);let o=r.x*Math.abs(kr.x)+r.y*Math.abs(kr.y)+r.z*Math.abs(kr.z),l=e.dot(kr),c=t.dot(kr),h=i.dot(kr);if(Math.max(
-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var N1=new oi,Ns=new C,ph=new C,li=class{constructor(e=new C,t=-1){this.isSphere=!0,this.center=
e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):N1.setFromPoints(e).getCenter(
i);let r=0;for(let a=0,s=e.length;a<s;a++)r=Math.max(r,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(
e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.
distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.
radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(
e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(
this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,
this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){
return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ns.subVectors(e,this.center);let t=Ns.
lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=.5*(i-this.radius);this.center.addScaledVector(Ns,r/i),this.radius+=r}return this}union(e){
return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ph.subVectors(
e.center,this.center).setLength(e.radius),this.expandByPoint(Ns.copy(e.center).add(ph)),this.expandByPoint(Ns.copy(e.center).sub(ph))),this)}equals(e){
return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ui=new C,fh=new C,Ho=new C,ur=new C,mh=new C,
Xo=new C,gh=new C,Ja=class{constructor(e=new C,t=new C(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(
t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,
e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ui)),this}closestPointToPoint(e,t){
t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){
return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ui.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(
e):(Ui.copy(this.origin).addScaledVector(this.direction,t),Ui.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){fh.copy(e).add(t).multiplyScalar(.5),
Ho.copy(t).sub(e).normalize(),ur.copy(this.origin).sub(fh);let a=.5*e.distanceTo(t),s=-this.direction.dot(Ho),o=ur.dot(this.direction),l=-ur.dot(Ho),c=ur.
lengthSq(),h=Math.abs(1-s*s),u,d,p,m;if(h>0)if(u=s*l-o,d=s*o-l,m=a*h,u>=0)if(d>=-m)if(d<=m){let g=1/h;u*=g,d*=g,p=u*(u+s*d+2*o)+d*(s*u+d+2*l)+c}else d=
a,u=Math.max(0,-(s*d+o)),p=-u*u+d*(d+2*l)+c;else d=-a,u=Math.max(0,-(s*d+o)),p=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-s*a+o)),d=u>0?-a:Math.min(
Math.max(-a,-l),a),p=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-a,-l),a),p=d*(d+2*l)+c):(u=Math.max(0,-(s*a+o)),d=u>0?a:Math.min(Math.max(-a,-l),
a),p=-u*u+d*(d+2*l)+c);else d=s>0?-a:a,u=Math.max(0,-(s*d+o)),p=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.
copy(fh).addScaledVector(Ho,d),p}intersectSphere(e,t){Ui.subVectors(e.center,this.origin);let i=Ui.dot(this.direction),r=Ui.dot(Ui)-i*i,a=e.radius*e.radius;
if(r>a)return null;let s=Math.sqrt(a-r),o=i-s,l=i+s;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.
center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.
origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){
let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,a,s,o,l,c=1/this.direction.x,h=1/this.
direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),h>=0?(a=(e.min.
y-d.y)*h,s=(e.max.y-d.y)*h):(a=(e.max.y-d.y)*h,s=(e.min.y-d.y)*h),i>s||a>r?null:((a>i||isNaN(i))&&(i=a),(s<r||isNaN(r))&&(r=s),u>=0?(o=(e.min.z-d.z)*u,
l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||o>r?null:((o>i||i!=i)&&(i=o),(l<r||r!=r)&&(r=l),r<0?null:this.at(i>=0?i:r,t)))}intersectsBox(e){
return this.intersectBox(e,Ui)!==null}intersectTriangle(e,t,i,r,a){mh.subVectors(t,e),Xo.subVectors(i,e),gh.crossVectors(mh,Xo);let s,o=this.direction.
dot(gh);if(o>0){if(r)return null;s=1}else{if(!(o<0))return null;s=-1,o=-o}ur.subVectors(this.origin,e);let l=s*this.direction.dot(Xo.crossVectors(ur,Xo));
if(l<0)return null;let c=s*this.direction.dot(mh.cross(ur));if(c<0||l+c>o)return null;let h=-s*ur.dot(gh);return h<0?null:this.at(h/o,a)}applyMatrix4(e){
return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){
return new this.constructor().copy(this)}},Pe=class n{constructor(e,t,i,r,a,s,o,l,c,h,u,d,p,m,g,f){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,
0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,a,s,o,l,c,h,u,d,p,m,g,f)}set(e,t,i,r,a,s,o,l,c,h,u,d,p,m,g,f){let v=this.elements;return v[0]=e,v[4]=
t,v[8]=i,v[12]=r,v[1]=a,v[5]=s,v[9]=o,v[13]=l,v[2]=c,v[6]=h,v[10]=u,v[14]=d,v[3]=p,v[7]=m,v[11]=g,v[15]=f,this}identity(){return this.set(1,0,0,0,0,1,
0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],
t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){
let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],
t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(
this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,
r=1/Aa.setFromMatrixColumn(e,0).length(),a=1/Aa.setFromMatrixColumn(e,1).length(),s=1/Aa.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*
r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*a,t[5]=i[5]*a,t[6]=i[6]*a,t[7]=0,t[8]=i[8]*s,t[9]=i[9]*s,t[10]=i[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){
let t=this.elements,i=e.x,r=e.y,a=e.z,s=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),h=Math.cos(a),u=Math.sin(a);if(e.order==="XYZ"){let d=s*
h,p=s*u,m=o*h,g=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+m*c,t[5]=d-g*c,t[9]=-o*l,t[2]=g-d*c,t[6]=m+p*c,t[10]=s*l}else if(e.order==="YXZ"){let d=l*h,p=l*u,
m=c*h,g=c*u;t[0]=d+g*o,t[4]=m*o-p,t[8]=s*c,t[1]=s*u,t[5]=s*h,t[9]=-o,t[2]=p*o-m,t[6]=g+d*o,t[10]=s*l}else if(e.order==="ZXY"){let d=l*h,p=l*u,m=c*h,g=c*
u;t[0]=d-g*o,t[4]=-s*u,t[8]=m+p*o,t[1]=p+m*o,t[5]=s*h,t[9]=g-d*o,t[2]=-s*c,t[6]=o,t[10]=s*l}else if(e.order==="ZYX"){let d=s*h,p=s*u,m=o*h,g=o*u;t[0]=
l*h,t[4]=m*c-p,t[8]=d*c+g,t[1]=l*u,t[5]=g*c+d,t[9]=p*c-m,t[2]=-c,t[6]=o*l,t[10]=s*l}else if(e.order==="YZX"){let d=s*l,p=s*c,m=o*l,g=o*c;t[0]=l*h,t[4]=
g-d*u,t[8]=m*u+p,t[1]=u,t[5]=s*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*u+m,t[10]=d-g*u}else if(e.order==="XZY"){let d=s*l,p=s*c,m=o*l,g=o*c;t[0]=l*h,t[4]=-u,t[8]=
c*h,t[1]=d*u+g,t[5]=s*h,t[9]=p*u-m,t[2]=m*u-p,t[6]=o*h,t[10]=g*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){
return this.compose(O1,e,B1)}lookAt(e,t,i){let r=this.elements;return Un.subVectors(e,t),Un.lengthSq()===0&&(Un.z=1),Un.normalize(),dr.crossVectors(i,
Un),dr.lengthSq()===0&&(Math.abs(i.z)===1?Un.x+=1e-4:Un.z+=1e-4,Un.normalize(),dr.crossVectors(i,Un)),dr.normalize(),Wo.crossVectors(Un,dr),r[0]=dr.x,
r[4]=Wo.x,r[8]=Un.x,r[1]=dr.y,r[5]=Wo.y,r[9]=Un.y,r[2]=dr.z,r[6]=Wo.z,r[10]=Un.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){
return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,a=this.elements,s=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],
p=i[13],m=i[2],g=i[6],f=i[10],v=i[14],x=i[3],y=i[7],M=i[11],b=i[15],_=r[0],S=r[4],T=r[8],D=r[12],O=r[1],B=r[5],U=r[9],F=r[13],V=r[2],H=r[6],k=r[10],q=r[14],
L=r[3],j=r[7],ee=r[11],Q=r[15];return a[0]=s*_+o*O+l*V+c*L,a[4]=s*S+o*B+l*H+c*j,a[8]=s*T+o*U+l*k+c*ee,a[12]=s*D+o*F+l*q+c*Q,a[1]=h*_+u*O+d*V+p*L,a[5]=
h*S+u*B+d*H+p*j,a[9]=h*T+u*U+d*k+p*ee,a[13]=h*D+u*F+d*q+p*Q,a[2]=m*_+g*O+f*V+v*L,a[6]=m*S+g*B+f*H+v*j,a[10]=m*T+g*U+f*k+v*ee,a[14]=m*D+g*F+f*q+v*Q,a[3]=
x*_+y*O+M*V+b*L,a[7]=x*S+y*B+M*H+b*j,a[11]=x*T+y*U+M*k+b*ee,a[15]=x*D+y*F+M*q+b*Q,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=
e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,
t=e[0],i=e[4],r=e[8],a=e[12],s=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],p=e[14];return e[3]*(+a*l*u-r*c*u-a*o*d+i*c*d+r*o*p-i*l*p)+e[7]*(+t*l*
p-t*c*d+a*s*d-r*s*p+r*c*h-a*l*h)+e[11]*(+t*c*u-t*o*p-a*s*u+i*s*p+a*o*h-i*c*h)+e[15]*(-r*o*h-t*l*u+t*o*d+r*s*u-i*s*d+i*l*h)}transpose(){let e=this.elements,
t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],
e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.
elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],p=e[11],m=e[12],g=e[13],f=e[14],v=e[15],x=u*f*c-g*d*c+g*l*p-o*f*
p-u*l*v+o*d*v,y=m*d*c-h*f*c-m*l*p+s*f*p+h*l*v-s*d*v,M=h*g*c-m*u*c+m*o*p-s*g*p-h*o*v+s*u*v,b=m*u*l-h*g*l-m*o*d+s*g*d+h*o*f-s*u*f,_=t*x+i*y+r*M+a*b;if(_===
0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/_;return e[0]=x*S,e[1]=(g*d*a-u*f*a-g*r*p+i*f*p+u*r*v-i*d*v)*S,e[2]=(o*f*a-g*l*a+g*r*c-i*f*
c-o*r*v+i*l*v)*S,e[3]=(u*l*a-o*d*a-u*r*c+i*d*c+o*r*p-i*l*p)*S,e[4]=y*S,e[5]=(h*f*a-m*d*a+m*r*p-t*f*p-h*r*v+t*d*v)*S,e[6]=(m*l*a-s*f*a-m*r*c+t*f*c+s*r*
v-t*l*v)*S,e[7]=(s*d*a-h*l*a+h*r*c-t*d*c-s*r*p+t*l*p)*S,e[8]=M*S,e[9]=(m*u*a-h*g*a-m*i*p+t*g*p+h*i*v-t*u*v)*S,e[10]=(s*g*a-m*o*a+m*i*c-t*g*c-s*i*v+t*o*
v)*S,e[11]=(h*o*a-s*u*a-h*i*c+t*u*c+s*i*p-t*o*p)*S,e[12]=b*S,e[13]=(h*g*r-m*u*r+m*i*d-t*g*d-h*i*f+t*u*f)*S,e[14]=(m*o*r-s*g*r-m*i*l+t*g*l+s*i*f-t*o*f)*
S,e[15]=(s*u*r-h*o*r+h*i*l-t*u*l-s*i*d+t*o*d)*S,this}scale(e){let t=this.elements,i=e.x,r=e.y,a=e.z;return t[0]*=i,t[4]*=r,t[8]*=a,t[1]*=i,t[5]*=r,t[9]*=
a,t[2]*=i,t[6]*=r,t[10]*=a,t[3]*=i,t[7]*=r,t[11]*=a,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+
e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,
0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,
t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.
cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),a=1-i,s=e.x,o=e.y,l=e.
z,c=a*s,h=a*o;return this.set(c*s+i,c*o-r*l,c*l+r*o,0,c*o+r*l,h*o+i,h*l-r*s,0,c*l-r*o,h*l+r*s,a*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(
e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,a,s){return this.set(1,i,a,0,e,1,s,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,
a=t._x,s=t._y,o=t._z,l=t._w,c=a+a,h=s+s,u=o+o,d=a*c,p=a*h,m=a*u,g=s*h,f=s*u,v=o*u,x=l*c,y=l*h,M=l*u,b=i.x,_=i.y,S=i.z;return r[0]=(1-(g+v))*b,r[1]=(p+
M)*b,r[2]=(m-y)*b,r[3]=0,r[4]=(p-M)*_,r[5]=(1-(d+v))*_,r[6]=(f+x)*_,r[7]=0,r[8]=(m+y)*S,r[9]=(f-x)*S,r[10]=(1-(d+g))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=
e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,a=Aa.set(r[0],r[1],r[2]).length(),s=Aa.set(r[4],r[5],r[6]).length(),o=Aa.set(r[8],r[9],r[10]).length();
this.determinant()<0&&(a=-a),e.x=r[12],e.y=r[13],e.z=r[14],ii.copy(this);let l=1/a,c=1/s,h=1/o;return ii.elements[0]*=l,ii.elements[1]*=l,ii.elements[2]*=
l,ii.elements[4]*=c,ii.elements[5]*=c,ii.elements[6]*=c,ii.elements[8]*=h,ii.elements[9]*=h,ii.elements[10]*=h,t.setFromRotationMatrix(ii),i.x=a,i.y=s,
i.z=o,this}makePerspective(e,t,i,r,a,s,o=2e3){let l=this.elements,c=2*a/(t-e),h=2*a/(i-r),u=(t+e)/(t-e),d=(i+r)/(i-r),p,m;if(o===Za)p=-(s+a)/(s-a),m=-2*
s*a/(s-a);else{if(o!==Tl)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);p=-s/(s-a),m=-s*a/(s-a)}return l[0]=c,l[4]=
0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,a,s,o=2e3){let l=this.
elements,c=1/(t-e),h=1/(i-r),u=1/(s-a),d=(t+e)*c,p=(i+r)*h,m,g;if(o===Za)m=(s+a)*u,g=-2*u;else{if(o!==Tl)throw new Error("THREE.Matrix4.makeOrthograph\
ic(): Invalid coordinate system: "+o);m=a*u,g=-1*u}return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=g,l[14]=
-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){
for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+
4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],
e}},Aa=new C,ii=new Pe,O1=new C(0,0,0),B1=new C(1,1,1),dr=new C,Wo=new C,Un=new C,Qp=new Pe,ef=new ct,Tt=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){
this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){
this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this.
_order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.
constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this.
_order,i=!0){let r=e.elements,a=r[0],s=r[4],o=r[8],l=r[1],c=r[5],h=r[9],u=r[2],d=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(en(o,-1,1)),Math.abs(
o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-s,a)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-en(h,-1,1)),Math.
abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,a),this._z=0);break;case"ZXY":this._x=Math.asin(en(d,-1,1)),Math.
abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-s,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-en(u,-1,1)),
Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-s,c));break;case"YZX":this._z=Math.asin(en(l,-1,
1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,a)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-en(
s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE\
.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){
return Qp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Qp,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ef.
setFromEuler(this),this.setFromQuaternion(ef,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this.
_x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,
e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this.
_y,yield this._z,yield this._order}};Tt.DEFAULT_ORDER="XYZ";var Cl=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){
this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return!!(this.mask&e.mask)}isEnabled(e){return!!(this.
mask&1<<e)}},F1=0,tf=new C,Ca=new ct,Ni=new Pe,jo=new C,Os=new C,G1=new C,k1=new ct,nf=new C(1,0,0),rf=new C(0,1,0),af=new C(0,0,1),sf={type:"added"},
V1={type:"removed"},Ra={type:"childadded",child:null},vh={type:"childremoved",child:null},tn=class n extends gr{constructor(){super(),this.isObject3D=
!0,Object.defineProperty(this,"id",{value:F1++}),this.uuid=ki(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.
clone();let e=new C,t=new Tt,i=new ct,r=new C(1,1,1);t._onChange((function(){i.setFromEuler(t,!1)})),i._onChange((function(){t.setFromQuaternion(i,void 0,
!1)})),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,
enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Pe},normalMatrix:{value:new We}}),this.matrix=new Pe,this.
matrixWorld=new Pe,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=
!1,this.layers=new Cl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData=
{}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(
e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){
this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(
e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ca.setFromAxisAngle(e,t),this.quaternion.multiply(Ca),this}rotateOnWorldAxis(e,t){
return Ca.setFromAxisAngle(e,t),this.quaternion.premultiply(Ca),this}rotateX(e){return this.rotateOnAxis(nf,e)}rotateY(e){return this.rotateOnAxis(rf,
e)}rotateZ(e){return this.rotateOnAxis(af,e)}translateOnAxis(e,t){return tf.copy(e).applyQuaternion(this.quaternion),this.position.add(tf.multiplyScalar(
t)),this}translateX(e){return this.translateOnAxis(nf,e)}translateY(e){return this.translateOnAxis(rf,e)}translateZ(e){return this.translateOnAxis(af,
e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(
Ni.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?jo.copy(e):jo.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Os.setFromMatrixPosition(
this.matrixWorld),this.isCamera||this.isLight?Ni.lookAt(Os,jo,this.up):Ni.lookAt(jo,Os,this.up),this.quaternion.setFromRotationMatrix(Ni),r&&(Ni.extractRotation(
r.matrixWorld),Ca.setFromRotationMatrix(Ni),this.quaternion.premultiply(Ca.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)
this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?
(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(sf),Ra.child=e,this.dispatchEvent(Ra),Ra.child=null):console.error("THREE.Ob\
ject3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);
return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(V1),vh.child=e,this.dispatchEvent(vh),
vh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.
updateWorldMatrix(!0,!1),Ni.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ni.multiply(e.parent.matrixWorld)),e.applyMatrix4(
Ni),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(sf),Ra.child=e,this.dispatchEvent(Ra),Ra.child=
null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){
if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){
this[e]===t&&i.push(this);let r=this.children;for(let a=0,s=r.length;a<s;a++)r[a].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.
updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(
Os,e,G1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Os,k1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,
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
let r=e.children[i];this.add(r.clone())}return this}};tn.DEFAULT_UP=new C(0,1,0),tn.DEFAULT_MATRIX_AUTO_UPDATE=!0,tn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=
!0;var ri=new C,Oi=new C,xh=new C,Bi=new C,Pa=new C,Ia=new C,of=new C,yh=new C,Mh=new C,_h=new C,bh=new gt,Sh=new gt,Th=new gt,Gi=class n{constructor(e=new C,t=new C,i=new C){
this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),ri.subVectors(e,t),r.cross(ri);let a=r.lengthSq();return a>0?r.multiplyScalar(1/
Math.sqrt(a)):r.set(0,0,0)}static getBarycoord(e,t,i,r,a){ri.subVectors(r,t),Oi.subVectors(i,t),xh.subVectors(e,t);let s=ri.dot(ri),o=ri.dot(Oi),l=ri.
dot(xh),c=Oi.dot(Oi),h=Oi.dot(xh),u=s*c-o*o;if(u===0)return a.set(0,0,0),null;let d=1/u,p=(c*l-o*h)*d,m=(s*h-o*l)*d;return a.set(1-p-m,m,p)}static containsPoint(e,t,i,r){
return this.getBarycoord(e,t,i,r,Bi)!==null&&Bi.x>=0&&Bi.y>=0&&Bi.x+Bi.y<=1}static getInterpolation(e,t,i,r,a,s,o,l){return this.getBarycoord(e,t,i,r,
Bi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,Bi.x),l.addScaledVector(s,Bi.y),l.addScaledVector(
o,Bi.z),l)}static getInterpolatedAttribute(e,t,i,r,a,s){return bh.setScalar(0),Sh.setScalar(0),Th.setScalar(0),bh.fromBufferAttribute(e,t),Sh.fromBufferAttribute(
e,i),Th.fromBufferAttribute(e,r),s.setScalar(0),s.addScaledVector(bh,a.x),s.addScaledVector(Sh,a.y),s.addScaledVector(Th,a.z),s}static isFrontFacing(e,t,i,r){
return ri.subVectors(i,t),Oi.subVectors(e,t),ri.cross(Oi).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){
return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(
e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(
e.c),this}getArea(){return ri.subVectors(this.c,this.b),Oi.subVectors(this.a,this.b),.5*ri.cross(Oi).length()}getMidpoint(e){return e.addVectors(this.
a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.
b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,a){return n.getInterpolation(e,this.a,this.b,this.
c,t,i,r,a)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){
return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,a=this.c,s,o;Pa.subVectors(r,i),Ia.subVectors(a,i),yh.subVectors(e,i);
let l=Pa.dot(yh),c=Ia.dot(yh);if(l<=0&&c<=0)return t.copy(i);Mh.subVectors(e,r);let h=Pa.dot(Mh),u=Ia.dot(Mh);if(h>=0&&u<=h)return t.copy(r);let d=l*u-
h*c;if(d<=0&&l>=0&&h<=0)return s=l/(l-h),t.copy(i).addScaledVector(Pa,s);_h.subVectors(e,a);let p=Pa.dot(_h),m=Ia.dot(_h);if(m>=0&&p<=m)return t.copy(
a);let g=p*c-l*m;if(g<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(i).addScaledVector(Ia,o);let f=h*m-p*u;if(f<=0&&u-h>=0&&p-m>=0)return of.subVectors(a,r),
o=(u-h)/(u-h+(p-m)),t.copy(r).addScaledVector(of,o);let v=1/(f+g+d);return s=g*v,o=d*v,t.copy(i).addScaledVector(Pa,s).addScaledVector(Ia,o)}equals(e){
return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},um={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,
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
yellow:16776960,yellowgreen:10145074},pr={h:0,s:0,l:0},qo={h:0,s:0,l:0};function wh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+6*(e-n)*t:t<.5?e:t<2/
3?n+6*(e-n)*(2/3-t):n}var _e=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===
void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){
return this.r=e,this.g=e,this.b=e,this}setHex(e,t=cn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,ot.toWorkingColorSpace(
this,t),this}setRGB(e,t,i,r=ot.workingColorSpace){return this.r=e,this.g=t,this.b=i,ot.toWorkingColorSpace(this,r),this}setHSL(e,t,i,r=ot.workingColorSpace){
if(e=z1(e,1),t=en(t,0,1),i=en(i,0,1),t===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+t):i+t-i*t,s=2*i-a;this.r=wh(s,a,e+1/3),this.g=wh(s,a,e),this.
b=wh(s,a,e-1/3)}return ot.toWorkingColorSpace(this,r),this}setStyle(e,t=cn){function i(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alph\
a component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,s=r[1],o=r[2];switch(s){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.
exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=
/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,
parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.
exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:console.warn("THREE.Color: Unknown \
color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=r[1],s=a.length;if(s===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(
1),16)/15,parseInt(a.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(a,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.
length>0)return this.setColorName(e,t);return this}setColorName(e,t=cn){let i=um[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THR\
EE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){
return this.r=Vi(e.r),this.g=Vi(e.g),this.b=Vi(e.b),this}copyLinearToSRGB(e){return this.r=Ha(e.r),this.g=Ha(e.g),this.b=Ha(e.b),this}convertSRGBToLinear(){
return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=cn){return ot.fromWorkingColorSpace(ln.
copy(this),e),65536*Math.round(en(255*ln.r,0,255))+256*Math.round(en(255*ln.g,0,255))+Math.round(en(255*ln.b,0,255))}getHexString(e=cn){return("000000"+
this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ot.workingColorSpace){ot.fromWorkingColorSpace(ln.copy(this),t);let i=ln.r,r=ln.g,a=ln.b,s=Math.max(
i,r,a),o=Math.min(i,r,a),l,c,h=(o+s)/2;if(o===s)l=0,c=0;else{let u=s-o;switch(c=h<=.5?u/(s+o):u/(2-s-o),s){case i:l=(r-a)/u+(r<a?6:0);break;case r:l=(a-
i)/u+2;break;case a:l=(i-r)/u+4}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ot.workingColorSpace){return ot.fromWorkingColorSpace(ln.copy(this),t),e.r=
ln.r,e.g=ln.g,e.b=ln.b,e}getStyle(e=cn){ot.fromWorkingColorSpace(ln.copy(this),e);let t=ln.r,i=ln.g,r=ln.b;return e!==cn?`color(${e} ${t.toFixed(3)} ${i.
toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*i)},${Math.round(255*r)})`}offsetHSL(e,t,i){return this.getHSL(pr),this.setHSL(
pr.h+e,pr.s+t,pr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){
return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){
return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.
g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){
this.getHSL(pr),e.getHSL(qo);let i=lh(pr.h,qo.h,t),r=lh(pr.s,qo.s,t),a=lh(pr.l,qo.l,t);return this.setHSL(i,r,a),this}setFromVector3(e){return this.r=
e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*r,this.g=a[1]*t+a[4]*i+a[7]*
r,this.b=a[2]*t+a[5]*i+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=
e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.
b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ln=new _e;_e.NAMES=um;var H1=0,vr=class extends gr{static get type(){
return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:H1++}),
this.uuid=ki(),this.name="",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Vh,this.
blendDst=Hh,this.blendEquation=qr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new _e(0,0,0),this.blendAlpha=
0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.
stencilFail=ba,this.stencilZFail=ba,this.stencilZPass=ba,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.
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
!0&&(i.transparent=!0),this.blendSrc!==Vh&&(i.blendSrc=this.blendSrc),this.blendDst!==Hh&&(i.blendDst=this.blendDst),this.blendEquation!==qr&&(i.blendEquation=
this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.
blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),
this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),
this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=
this.stencilWriteMask),this.stencilFunc!==519&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==
255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ba&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ba&&(i.stencilZFail=this.stencilZFail),
this.stencilZPass!==ba&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==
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
e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},je=class extends vr{static get type(){return"MeshBasicMateria\
l"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new _e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=
null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tt,this.combine=0,this.reflectivity=1,this.
refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(
e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=
e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),
this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,
this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},NM=X1();function X1(){let n=new ArrayBuffer(
4),e=new Float32Array(n),t=new Uint32Array(n),i=new Uint32Array(512),r=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[256|l]=
32768,r[l]=24,r[256|l]=24):c<-14?(i[l]=1024>>-c-14,i[256|l]=1024>>-c-14|32768,r[l]=-c-1,r[256|l]=-c-1):c<=15?(i[l]=c+15<<10,i[256|l]=c+15<<10|32768,r[l]=
13,r[256|l]=13):c<128?(i[l]=31744,i[256|l]=64512,r[l]=24,r[256|l]=24):(i[l]=31744,i[256|l]=64512,r[l]=13,r[256|l]=13)}let a=new Uint32Array(2048),s=new Uint32Array(
64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;!(8388608&c);)c<<=1,h-=8388608;c&=-8388609,h+=947912704,a[l]=c|h}for(let l=1024;l<
2048;++l)a[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)s[l]=l<<23;s[31]=1199570944,s[32]=2147483648;for(let l=33;l<63;++l)s[l]=2147483648+(l-32<<23);
s[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:r,mantissaTable:a,exponentTable:s,offsetTable:o}}var Xt=new C,Yo=new ae,lt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");
this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Mu,this.updateRanges=
[],this.gpuType=Ti,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){
this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(
e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.
itemSize,i*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){
if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Yo.fromBufferAttribute(this,t),Yo.applyMatrix3(e),this.setXY(t,Yo.x,Yo.y);else if(this.itemSize===
3)for(let t=0,i=this.count;t<i;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix3(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyMatrix4(e){for(let t=0,
i=this.count;t<i;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix4(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.
count;t<i;t++)Xt.fromBufferAttribute(this,t),Xt.applyNormalMatrix(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}transformDirection(e){for(let t=0,i=this.
count;t<i;t++)Xt.fromBufferAttribute(this,t),Xt.transformDirection(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}set(e,t=0){return this.array.set(e,t),
this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Si(i,this.array)),i}setComponent(e,t,i){return this.normalized&&
(i=mt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Si(t,this.array)),t}setX(e,t){
return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=
Si(t,this.array)),t}setY(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+
2];return this.normalized&&(t=Si(t,this.array)),t}setZ(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){
let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Si(t,this.array)),t}setW(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*
this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=mt(t,this.array),i=mt(i,this.array)),this.array[e+0]=t,this.array[e+1]=
i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=mt(t,this.array),i=mt(i,this.array),r=mt(r,this.array)),this.array[e+0]=t,this.array[e+
1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,a){return e*=this.itemSize,this.normalized&&(t=mt(t,this.array),i=mt(i,this.array),r=mt(r,this.array),a=mt(
a,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.
constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),
normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Mu&&(e.usage=this.usage),e}};var Rl=class extends lt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Pl=class extends lt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Te=class extends lt{constructor(e,t,i){super(new Float32Array(e),t,i)}},W1=0,qn=new Pe,Eh=new tn,za=new C,Nn=new oi,Bs=new oi,Qt=new C,Be=class n extends gr{constructor(){
super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:W1++}),this.uuid=ki(),this.name="",this.type="BufferGeometry",this.index=null,
this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,
this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(hm(e)?Pl:Rl)(e,1):
this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){
return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){
this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){
let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let a=new We().getNormalMatrix(
e);i.applyNormalMatrix(a),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==
null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return qn.makeRotationFromQuaternion(
e),this.applyMatrix4(qn),this}rotateX(e){return qn.makeRotationX(e),this.applyMatrix4(qn),this}rotateY(e){return qn.makeRotationY(e),this.applyMatrix4(
qn),this}rotateZ(e){return qn.makeRotationZ(e),this.applyMatrix4(qn),this}translate(e,t,i){return qn.makeTranslation(e,t,i),this.applyMatrix4(qn),this}scale(e,t,i){
return qn.makeScale(e,t,i),this.applyMatrix4(qn),this}lookAt(e){return Eh.lookAt(e),Eh.updateMatrix(),this.applyMatrix4(Eh.matrix),this}center(){return this.
computeBoundingBox(),this.boundingBox.getCenter(za).negate(),this.translate(za.x,za.y,za.z),this}setFromPoints(e){let t=this.getAttribute("position");
if(t===void 0){let i=[];for(let r=0,a=e.length;r<a;r++){let s=e[r];i.push(s.x,s.y,s.z||0)}this.setAttribute("position",new Te(i,3))}else{for(let i=0,r=t.
count;i<r;i++){let a=e[i];t.setXYZ(i,a.x,a.y,a.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use \
.dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new oi);let e=this.
attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingBox(): GLBuf\
ferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.
setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let a=t[i];Nn.setFromBufferAttribute(a),this.morphTargetsRelative?(Qt.addVectors(this.boundingBox.
min,Nn.min),this.boundingBox.expandByPoint(Qt),Qt.addVectors(this.boundingBox.max,Nn.max),this.boundingBox.expandByPoint(Qt)):(this.boundingBox.expandByPoint(
Nn.min),this.boundingBox.expandByPoint(Nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(
this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is like\
ly to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new li);let e=this.attributes.position,t=this.morphAttributes.
position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding \
sphere.",this),void this.boundingSphere.set(new C,1/0);if(e){let i=this.boundingSphere.center;if(Nn.setFromBufferAttribute(e),t)for(let a=0,s=t.length;a<
s;a++){let o=t[a];Bs.setFromBufferAttribute(o),this.morphTargetsRelative?(Qt.addVectors(Nn.min,Bs.min),Nn.expandByPoint(Qt),Qt.addVectors(Nn.max,Bs.max),
Nn.expandByPoint(Qt)):(Nn.expandByPoint(Bs.min),Nn.expandByPoint(Bs.max))}Nn.getCenter(i);let r=0;for(let a=0,s=e.count;a<s;a++)Qt.fromBufferAttribute(
e,a),r=Math.max(r,i.distanceToSquared(Qt));if(t)for(let a=0,s=t.length;a<s;a++){let o=t[a],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Qt.
fromBufferAttribute(o,c),l&&(za.fromBufferAttribute(e,c),Qt.add(za)),r=Math.max(r,i.distanceToSquared(Qt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(
this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely t\
o have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.
error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let i=t.position,r=t.normal,a=t.
uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new lt(new Float32Array(4*i.count),4));let s=this.getAttribute("tangent"),o=[],l=[];
for(let T=0;T<i.count;T++)o[T]=new C,l[T]=new C;let c=new C,h=new C,u=new C,d=new ae,p=new ae,m=new ae,g=new C,f=new C;function v(T,D,O){c.fromBufferAttribute(
i,T),h.fromBufferAttribute(i,D),u.fromBufferAttribute(i,O),d.fromBufferAttribute(a,T),p.fromBufferAttribute(a,D),m.fromBufferAttribute(a,O),h.sub(c),u.
sub(c),p.sub(d),m.sub(d);let B=1/(p.x*m.y-m.x*p.y);isFinite(B)&&(g.copy(h).multiplyScalar(m.y).addScaledVector(u,-p.y).multiplyScalar(B),f.copy(u).multiplyScalar(
p.x).addScaledVector(h,-m.x).multiplyScalar(B),o[T].add(g),o[D].add(g),o[O].add(g),l[T].add(f),l[D].add(f),l[O].add(f))}let x=this.groups;x.length===0&&
(x=[{start:0,count:e.count}]);for(let T=0,D=x.length;T<D;++T){let O=x[T],B=O.start;for(let U=B,F=B+O.count;U<F;U+=3)v(e.getX(U+0),e.getX(U+1),e.getX(U+
2))}let y=new C,M=new C,b=new C,_=new C;function S(T){b.fromBufferAttribute(r,T),_.copy(b);let D=o[T];y.copy(D),y.sub(b.multiplyScalar(b.dot(D))).normalize(),
M.crossVectors(_,D);let O=M.dot(l[T])<0?-1:1;s.setXYZW(T,y.x,y.y,y.z,O)}for(let T=0,D=x.length;T<D;++T){let O=x[T],B=O.start;for(let U=B,F=B+O.count;U<
F;U+=3)S(e.getX(U+0)),S(e.getX(U+1)),S(e.getX(U+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.
getAttribute("normal");if(i===void 0)i=new lt(new Float32Array(3*t.count),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(
d,0,0,0);let r=new C,a=new C,s=new C,o=new C,l=new C,c=new C,h=new C,u=new C;if(e)for(let d=0,p=e.count;d<p;d+=3){let m=e.getX(d+0),g=e.getX(d+1),f=e.
getX(d+2);r.fromBufferAttribute(t,m),a.fromBufferAttribute(t,g),s.fromBufferAttribute(t,f),h.subVectors(s,a),u.subVectors(r,a),h.cross(u),o.fromBufferAttribute(
i,m),l.fromBufferAttribute(i,g),c.fromBufferAttribute(i,f),o.add(h),l.add(h),c.add(h),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(g,l.x,l.y,l.z),i.setXYZ(f,c.x,c.
y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)r.fromBufferAttribute(t,d+0),a.fromBufferAttribute(t,d+1),s.fromBufferAttribute(t,d+2),h.subVectors(s,a),u.
subVectors(r,a),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){
let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Qt.fromBufferAttribute(e,t),Qt.normalize(),e.setXYZ(t,Qt.x,Qt.y,Qt.z)}toNonIndexed(){function e(o,l){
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
this.dispatchEvent({type:"dispose"})}},lf=new Pe,Vr=new Ja,Zo=new li,cf=new C,Jo=new C,Ko=new C,$o=new C,Ah=new C,Qo=new C,hf=new C,el=new C,xe=class extends tn{constructor(e=new Be,t=new je){
super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==
void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.
morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.
geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,
a=i.length;r<a;r++){let s=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}getVertexPosition(e,t){let i=this.
geometry,r=i.attributes.position,a=i.morphAttributes.position,s=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(a&&
o){Qo.set(0,0,0);for(let l=0,c=a.length;l<c;l++){let h=o[l],u=a[l];h!==0&&(Ah.fromBufferAttribute(u,e),s?Qo.addScaledVector(Ah,h):Qo.addScaledVector(Ah.
sub(t),h))}t.add(Qo)}return t}raycast(e,t){let i=this.geometry,r=this.material,a=this.matrixWorld;if(r!==void 0){if(i.boundingSphere===null&&i.computeBoundingSphere(),
Zo.copy(i.boundingSphere),Zo.applyMatrix4(a),Vr.copy(e.ray).recast(e.near),Zo.containsPoint(Vr.origin)===!1&&(Vr.intersectSphere(Zo,cf)===null||Vr.origin.
distanceToSquared(cf)>(e.far-e.near)**2))return;lf.copy(a).invert(),Vr.copy(e.ray).applyMatrix4(lf),i.boundingBox!==null&&Vr.intersectsBox(i.boundingBox)===
!1||this._computeIntersections(e,t,Vr)}}_computeIntersections(e,t,i){let r,a=this.geometry,s=this.material,o=a.index,l=a.attributes.position,c=a.attributes.
uv,h=a.attributes.uv1,u=a.attributes.normal,d=a.groups,p=a.drawRange;if(o!==null)if(Array.isArray(s))for(let m=0,g=d.length;m<g;m++){let f=d[m],v=s[f.
materialIndex];for(let x=Math.max(f.start,p.start),y=Math.min(o.count,Math.min(f.start+f.count,p.start+p.count));x<y;x+=3)r=tl(this,v,e,i,c,h,u,o.getX(
x),o.getX(x+1),o.getX(x+2)),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=f.materialIndex,t.push(r))}else for(let m=Math.max(0,p.start),g=Math.
min(o.count,p.start+p.count);m<g;m+=3)r=tl(this,s,e,i,c,h,u,o.getX(m),o.getX(m+1),o.getX(m+2)),r&&(r.faceIndex=Math.floor(m/3),t.push(r));else if(l!==
void 0)if(Array.isArray(s))for(let m=0,g=d.length;m<g;m++){let f=d[m],v=s[f.materialIndex];for(let x=Math.max(f.start,p.start),y=Math.min(l.count,Math.
min(f.start+f.count,p.start+p.count));x<y;x+=3)r=tl(this,v,e,i,c,h,u,x,x+1,x+2),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=f.materialIndex,t.
push(r))}else for(let m=Math.max(0,p.start),g=Math.min(l.count,p.start+p.count);m<g;m+=3)r=tl(this,s,e,i,c,h,u,m,m+1,m+2),r&&(r.faceIndex=Math.floor(m/
3),t.push(r))}};function tl(n,e,t,i,r,a,s,o,l,c){n.getVertexPosition(o,Jo),n.getVertexPosition(l,Ko),n.getVertexPosition(c,$o);let h=(function(u,d,p,m,g,f,v,x){
let y;if(y=d.side===1?m.intersectTriangle(v,f,g,!0,x):m.intersectTriangle(g,f,v,d.side===0,x),y===null)return null;el.copy(x),el.applyMatrix4(u.matrixWorld);
let M=p.ray.origin.distanceTo(el);return M<p.near||M>p.far?null:{distance:M,point:el.clone(),object:u}})(n,e,t,i,Jo,Ko,$o,hf);if(h){let u=new C;Gi.getBarycoord(
hf,Jo,Ko,$o,u),r&&(h.uv=Gi.getInterpolatedAttribute(r,o,l,c,u,new ae)),a&&(h.uv1=Gi.getInterpolatedAttribute(a,o,l,c,u,new ae)),s&&(h.normal=Gi.getInterpolatedAttribute(
s,o,l,c,u,new C),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new C,materialIndex:0};Gi.getNormal(Jo,Ko,$o,d.normal),
h.face=d,h.barycoord=u}return h}var ht=class n extends Be{constructor(e=1,t=1,i=1,r=1,a=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,
height:t,depth:i,widthSegments:r,heightSegments:a,depthSegments:s};let o=this;r=Math.floor(r),a=Math.floor(a),s=Math.floor(s);let l=[],c=[],h=[],u=[],
d=0,p=0;function m(g,f,v,x,y,M,b,_,S,T,D){let O=M/S,B=b/T,U=M/2,F=b/2,V=_/2,H=S+1,k=T+1,q=0,L=0,j=new C;for(let ee=0;ee<k;ee++){let Q=ee*B-F;for(let W=0;W<
H;W++){let te=W*O-U;j[g]=te*x,j[f]=Q*y,j[v]=V,c.push(j.x,j.y,j.z),j[g]=0,j[f]=0,j[v]=_>0?1:-1,h.push(j.x,j.y,j.z),u.push(W/S),u.push(1-ee/T),q+=1}}for(let ee=0;ee<
T;ee++)for(let Q=0;Q<S;Q++){let W=d+Q+H*ee,te=d+Q+H*(ee+1),de=d+(Q+1)+H*(ee+1),he=d+(Q+1)+H*ee;l.push(W,te,he),l.push(te,de,he),L+=6}o.addGroup(p,L,D),
p+=L,d+=q}m("z","y","x",-1,-1,i,t,e,s,a,0),m("z","y","x",1,-1,i,t,-e,s,a,1),m("x","z","y",1,1,e,i,t,r,s,2),m("x","z","y",1,-1,e,i,-t,r,s,3),m("x","y",
"z",1,-1,e,t,i,r,a,4),m("x","y","z",-1,-1,e,t,-i,r,a,5),this.setIndex(l),this.setAttribute("position",new Te(c,3)),this.setAttribute("normal",new Te(h,
3)),this.setAttribute("uv",new Te(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(
e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ka(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];
r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("Un\
iformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=
r.slice():e[t][i]=r}}return e}function vn(n){let e={};for(let t=0;t<n.length;t++){let i=Ka(n[t]);for(let r in i)e[r]=i[r]}return e}function dm(n){let e=n.
getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ot.workingColorSpace}var j1={clone:Ka,merge:vn},yn=class extends vr{static get type(){
return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void\
 main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,
multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=
null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ka(
e.uniforms),this.uniformsGroups=(function(t){let i=[];for(let r=0;r<t.length;r++)i.push(t[r].clone());return i})(e.uniformsGroups),this.defines=Object.
assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,
this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms=
{};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]=
{type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.
isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m\
4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=
this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.
keys(i).length>0&&(t.extensions=i),t}},Qs=class extends tn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Pe,this.
projectionMatrix=new Pe,this.projectionMatrixInverse=new Pe,this.coordinateSystem=Za}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),
this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){
return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){
super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},fr=new C,uf=new ae,
df=new ae,xn=class extends Qs{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=
1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.
copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.
assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*_u*Math.atan(
t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*bl*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*_u*Math.atan(
Math.tan(.5*bl*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,
1)}getViewBounds(e,t,i){fr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(fr.x,fr.y).multiplyScalar(-e/fr.z),fr.set(1,1,.5).applyMatrix4(
this.projectionMatrixInverse),i.set(fr.x,fr.y).multiplyScalar(-e/fr.z)}getViewSize(e,t){return this.getViewBounds(e,uf,df),t.subVectors(df,uf)}setViewOffset(e,t,i,r,a,s){
this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.
fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){
this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*bl*this.fov)/this.zoom,
i=2*t,r=this.aspect*i,a=-.5*r,s=this.view;if(this.view!==null&&this.view.enabled){let l=s.fullWidth,c=s.fullHeight;a+=s.offsetX*r/l,t-=s.offsetY*i/c,r*=
s.width/l,i*=s.height/c}let o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-i,e,this.far,this.coordinateSystem),
this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,
t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},
this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},La=-90,wu=class extends tn{constructor(e,t,i){super(),this.type=
"CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new xn(La,1,e,t);r.layers=this.layers,this.add(r);let a=new xn(
La,1,e,t);a.layers=this.layers,this.add(a);let s=new xn(La,1,e,t);s.layers=this.layers,this.add(s);let o=new xn(La,1,e,t);o.layers=this.layers,this.add(
o);let l=new xn(La,1,e,t);l.layers=this.layers,this.add(l);let c=new xn(La,1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.
coordinateSystem,t=this.children.concat(),[i,r,a,s,o,l]=t;for(let c of t)this.remove(c);if(e===Za)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(
-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(e!==
Tl)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(
1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let c of t)
this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==
e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,s,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.
getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(
i,0,r),e.render(t,a),e.setRenderTarget(i,1,r),e.render(t,s),e.setRenderTarget(i,2,r),e.render(t,o),e.setRenderTarget(i,3,r),e.render(t,l),e.setRenderTarget(
i,4,r),e.render(t,c),i.texture.generateMipmaps=g,e.setRenderTarget(i,5,r),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=m,i.texture.needsPMREMUpdate=
!0}},Il=class extends Tn{constructor(e,t,i,r,a,s,o,l,c,h){super(e=e!==void 0?e:[],t=t!==void 0?t:Wa,i,r,a,s,o,l,c,h),this.isCubeTexture=!0,this.flipY=
!1}get images(){return this.image}set images(e){this.image=e}},Eu=class extends Bn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;
let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Il(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,
t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=
t.minFilter!==void 0?t.minFilter:ai}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=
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
			`},r=new ht(5,5,5),a=new yn({name:"CubemapFromEquirect",uniforms:Ka(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:1,
blending:0});a.uniforms.tEquirect.value=t;let s=new xe(r,a),o=t.minFilter;return t.minFilter===ka&&(t.minFilter=ai),new wu(1,10,this).update(e,s),t.minFilter=
o,s.geometry.dispose(),s.material.dispose(),this}clear(e,t,i,r){let a=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,i,r);
e.setRenderTarget(a)}},Ch=new C,q1=new C,Y1=new We,Fi=class{constructor(e=new C(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.
normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.
normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Ch.subVectors(i,t).cross(q1.subVectors(e,t)).normalize();return this.
setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();
return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.
normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.
normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Ch),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.
start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return a<0||a>1?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){let t=this.distanceToPoint(
e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(
this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Y1.getNormalMatrix(e),r=this.coplanarPoint(
Ch).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),
this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Hr=new li,nl=new C,$a=class{constructor(e=new Fi,t=new Fi,i=new Fi,r=new Fi,a=new Fi,s=new Fi){
this.planes=[e,t,i,r,a,s]}set(e,t,i,r,a,s){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(a),o[5].copy(s),this}copy(e){
let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=2e3){let i=this.planes,r=e.elements,a=r[0],s=r[1],
o=r[2],l=r[3],c=r[4],h=r[5],u=r[6],d=r[7],p=r[8],m=r[9],g=r[10],f=r[11],v=r[12],x=r[13],y=r[14],M=r[15];if(i[0].setComponents(l-a,d-c,f-p,M-v).normalize(),
i[1].setComponents(l+a,d+c,f+p,M+v).normalize(),i[2].setComponents(l+s,d+h,f+m,M+x).normalize(),i[3].setComponents(l-s,d-h,f-m,M-x).normalize(),i[4].setComponents(
l-o,d-u,f-g,M-y).normalize(),t===Za)i[5].setComponents(l+o,d+u,f+g,M+y).normalize();else{if(t!==Tl)throw new Error("THREE.Frustum.setFromProjectionMat\
rix(): Invalid coordinate system: "+t);i[5].setComponents(o,u,g,y).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===
null&&e.computeBoundingSphere(),Hr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),
Hr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Hr)}intersectsSprite(e){return Hr.center.set(0,0,0),Hr.radius=.7071067811865476,
Hr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Hr)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(
i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(nl.x=r.normal.x>0?e.max.x:e.min.x,nl.y=r.normal.y>0?e.max.
y:e.min.y,nl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(nl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(
e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function pm(){let n=null,e=!1,t=null,i=null;function r(a,s){t(a,s),i=n.requestAnimationFrame(
r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(a){
t=a},setContext:function(a){n=a}}}function Z1(n){let e=new WeakMap;return{get:function(t){return t.isInterleavedBufferAttribute&&(t=t.data),e.get(t)},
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
l,p.start,p.count)}s.clearUpdateRanges()}s.onUploadCallback()})(r.buffer,t,i),r.version=t.version}}}}var tt=class n extends Be{constructor(e=1,t=1,i=1,r=1){
super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let a=e/2,s=t/2,o=Math.floor(i),l=Math.floor(r),
c=o+1,h=l+1,u=e/o,d=t/l,p=[],m=[],g=[],f=[];for(let v=0;v<h;v++){let x=v*d-s;for(let y=0;y<c;y++){let M=y*u-a;m.push(M,-x,0),g.push(0,0,1),f.push(y/o),
f.push(1-v/l)}}for(let v=0;v<l;v++)for(let x=0;x<o;x++){let y=x+c*v,M=x+c*(v+1),b=x+1+c*(v+1),_=x+1+c*v;p.push(y,M,_),p.push(M,b,_)}this.setIndex(p),this.
setAttribute("position",new Te(m,3)),this.setAttribute("normal",new Te(g,3)),this.setAttribute("uv",new Te(f,2))}copy(e){return super.copy(e),this.parameters=
Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},$e={alphahash_fragment:`#ifde\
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
}`},Se={common:{diffuse:{value:new _e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{
value:new We},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new We}},envmap:{envMap:{value:null},envMapRotation:{
value:new We},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},
aoMapTransform:{value:new We}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new We}},bumpmap:{bumpMap:{value:null},
bumpMapTransform:{value:new We},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new We},normalScale:{value:new ae(1,1)}},
displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new We},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{
emissiveMap:{value:null},emissiveMapTransform:{value:new We}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new We}},roughnessmap:{
roughnessMap:{value:null},roughnessMapTransform:{value:new We}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},
fogFar:{value:2e3},fogColor:{value:new _e(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{
direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},
directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},
penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},
spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},
pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},
pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{
value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new _e(16777215)},opacity:{
value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0},uvTransform:{value:new We}},
sprite:{diffuse:{value:new _e(16777215)},opacity:{value:1},center:{value:new ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new We},
alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}}},bi={basic:{uniforms:vn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,
Se.fog]),vertexShader:$e.meshbasic_vert,fragmentShader:$e.meshbasic_frag},lambert:{uniforms:vn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,
Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new _e(0)}}]),vertexShader:$e.meshlambert_vert,fragmentShader:$e.
meshlambert_frag},phong:{uniforms:vn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,
Se.fog,Se.lights,{emissive:{value:new _e(0)},specular:{value:new _e(1118481)},shininess:{value:30}}]),vertexShader:$e.meshphong_vert,fragmentShader:$e.
meshphong_frag},standard:{uniforms:vn([Se.common,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.roughnessmap,
Se.metalnessmap,Se.fog,Se.lights,{emissive:{value:new _e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$e.meshphysical_vert,
fragmentShader:$e.meshphysical_frag},toon:{uniforms:vn([Se.common,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.gradientmap,
Se.fog,Se.lights,{emissive:{value:new _e(0)}}]),vertexShader:$e.meshtoon_vert,fragmentShader:$e.meshtoon_frag},matcap:{uniforms:vn([Se.common,Se.bumpmap,
Se.normalmap,Se.displacementmap,Se.fog,{matcap:{value:null}}]),vertexShader:$e.meshmatcap_vert,fragmentShader:$e.meshmatcap_frag},points:{uniforms:vn(
[Se.points,Se.fog]),vertexShader:$e.points_vert,fragmentShader:$e.points_frag},dashed:{uniforms:vn([Se.common,Se.fog,{scale:{value:1},dashSize:{value:1},
totalSize:{value:2}}]),vertexShader:$e.linedashed_vert,fragmentShader:$e.linedashed_frag},depth:{uniforms:vn([Se.common,Se.displacementmap]),vertexShader:$e.
depth_vert,fragmentShader:$e.depth_frag},normal:{uniforms:vn([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,{opacity:{value:1}}]),vertexShader:$e.
meshnormal_vert,fragmentShader:$e.meshnormal_frag},sprite:{uniforms:vn([Se.sprite,Se.fog]),vertexShader:$e.sprite_vert,fragmentShader:$e.sprite_frag},
background:{uniforms:{uvTransform:{value:new We},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$e.background_vert,fragmentShader:$e.background_frag},
backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new We}},
vertexShader:$e.backgroundCube_vert,fragmentShader:$e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$e.
cube_vert,fragmentShader:$e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$e.equirect_vert,fragmentShader:$e.equirect_frag},distanceRGBA:{
uniforms:vn([Se.common,Se.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$e.distanceRGBA_vert,
fragmentShader:$e.distanceRGBA_frag},shadow:{uniforms:vn([Se.lights,Se.fog,{color:{value:new _e(0)},opacity:{value:1}}]),vertexShader:$e.shadow_vert,fragmentShader:$e.
shadow_frag}};bi.physical={uniforms:vn([bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new We},clearcoatNormalMap:{
value:null},clearcoatNormalMapTransform:{value:new We},clearcoatNormalScale:{value:new ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},
clearcoatRoughnessMapTransform:{value:new We},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new We},
iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{
value:new We},sheen:{value:0},sheenColor:{value:new _e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new We},sheenRoughness:{value:1},sheenRoughnessMap:{
value:null},sheenRoughnessMapTransform:{value:new We},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new We},transmissionSamplerSize:{
value:new ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new We},attenuationDistance:{
value:0},attenuationColor:{value:new _e(0)},specularColor:{value:new _e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new We},
specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new We},anisotropyVector:{value:new ae},anisotropyMap:{
value:null},anisotropyMapTransform:{value:new We}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag};var il={r:0,b:0,g:0},Xr=new Tt,
J1=new Pe;function K1(n,e,t,i,r,a,s){let o=new _e(0),l,c,h=a===!0?0:1,u=null,d=0,p=null;function m(f){let v=f.isScene===!0?f.background:null;return v&&
v.isTexture&&(v=(f.backgroundBlurriness>0?t:e).get(v)),v}function g(f,v){f.getRGB(il,dm(n)),i.buffers.color.setClear(il.r,il.g,il.b,v,s)}return{getClearColor:function(){
return o},setClearColor:function(f,v=1){o.set(f),h=v,g(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(f){h=f,g(o,h)},render:function(f){
let v=!1,x=m(f);x===null?g(o,h):x&&x.isColor&&(g(x,1),v=!0);let y=n.xr.getEnvironmentBlendMode();y==="additive"?i.buffers.color.setClear(0,0,0,1,s):y===
"alpha-blend"&&i.buffers.color.setClear(0,0,0,0,s),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(
!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))},addToRenderList:function(f,v){let x=m(v);x&&(x.isCubeTexture||x.mapping===Yl)?(c===
void 0&&(c=new xe(new ht(1,1,1),new yn({name:"BackgroundCubeMaterial",uniforms:Ka(bi.backgroundCube.uniforms),vertexShader:bi.backgroundCube.vertexShader,
fragmentShader:bi.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute(
"uv"),c.onBeforeRender=function(y,M,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.
uniforms.envMap.value}}),r.update(c)),Xr.copy(v.backgroundRotation),Xr.x*=-1,Xr.y*=-1,Xr.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Xr.y*=-1,
Xr.z*=-1),c.material.uniforms.envMap.value=x,c.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,c.material.uniforms.
backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.
value.setFromMatrix4(J1.makeRotationFromEuler(Xr)),c.material.toneMapped=ot.getTransfer(x.colorSpace)!==ft,u===x&&d===x.version&&p===n.toneMapping||(c.
material.needsUpdate=!0,u=x,d=x.version,p=n.toneMapping),c.layers.enableAll(),f.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&
(l=new xe(new tt(2,2),new yn({name:"BackgroundMaterial",uniforms:Ka(bi.background.uniforms),vertexShader:bi.background.vertexShader,fragmentShader:bi.
background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){
return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.
toneMapped=ot.getTransfer(x.colorSpace)!==ft,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),u===x&&d===
x.version&&p===n.toneMapping||(l.material.needsUpdate=!0,u=x,d=x.version,p=n.toneMapping),l.layers.enableAll(),f.unshift(l,l.geometry,l.material,0,0,null))}}}
function $1(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=c(null),a=r,s=!1;function o(v){return n.bindVertexArray(v)}function l(v){return n.deleteVertexArray(
v)}function c(v){let x=[],y=[],M=[];for(let b=0;b<t;b++)x[b]=0,y[b]=0,M[b]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:x,enabledAttributes:y,
attributeDivisors:M,object:v,attributes:{},index:null}}function h(){let v=a.newAttributes;for(let x=0,y=v.length;x<y;x++)v[x]=0}function u(v){d(v,0)}function d(v,x){
let y=a.newAttributes,M=a.enabledAttributes,b=a.attributeDivisors;y[v]=1,M[v]===0&&(n.enableVertexAttribArray(v),M[v]=1),b[v]!==x&&(n.vertexAttribDivisor(
v,x),b[v]=x)}function p(){let v=a.newAttributes,x=a.enabledAttributes;for(let y=0,M=x.length;y<M;y++)x[y]!==v[y]&&(n.disableVertexAttribArray(y),x[y]=
0)}function m(v,x,y,M,b,_,S){S===!0?n.vertexAttribIPointer(v,x,y,b,_):n.vertexAttribPointer(v,x,y,M,b,_)}function g(){f(),s=!0,a!==r&&(a=r,o(a.object))}
function f(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:function(v,x,y,M,b){let _=!1,S=(function(T,D,O){let B=O.wireframe===!0,U=i[T.id];
U===void 0&&(U={},i[T.id]=U);let F=U[D.id];F===void 0&&(F={},U[D.id]=F);let V=F[B];return V===void 0&&(V=c(n.createVertexArray()),F[B]=V),V})(M,y,x);a!==
S&&(a=S,o(a.object)),_=(function(T,D,O,B){let U=a.attributes,F=D.attributes,V=0,H=O.getAttributes();for(let k in H)if(H[k].location>=0){let q=U[k],L=F[k];
if(L===void 0&&(k==="instanceMatrix"&&T.instanceMatrix&&(L=T.instanceMatrix),k==="instanceColor"&&T.instanceColor&&(L=T.instanceColor)),q===void 0||q.
attribute!==L||L&&q.data!==L.data)return!0;V++}return a.attributesNum!==V||a.index!==B})(v,M,y,b),_&&(function(T,D,O,B){let U={},F=D.attributes,V=0,H=O.
getAttributes();for(let k in H)if(H[k].location>=0){let q=F[k];q===void 0&&(k==="instanceMatrix"&&T.instanceMatrix&&(q=T.instanceMatrix),k==="instance\
Color"&&T.instanceColor&&(q=T.instanceColor));let L={};L.attribute=q,q&&q.data&&(L.data=q.data),U[k]=L,V++}a.attributes=U,a.attributesNum=V,a.index=B})(
v,M,y,b),b!==null&&e.update(b,n.ELEMENT_ARRAY_BUFFER),(_||s)&&(s=!1,(function(T,D,O,B){h();let U=B.attributes,F=O.getAttributes(),V=D.defaultAttributeValues;
for(let H in F){let k=F[H];if(k.location>=0){let q=U[H];if(q===void 0&&(H==="instanceMatrix"&&T.instanceMatrix&&(q=T.instanceMatrix),H==="instanceColo\
r"&&T.instanceColor&&(q=T.instanceColor)),q!==void 0){let L=q.normalized,j=q.itemSize,ee=e.get(q);if(ee===void 0)continue;let Q=ee.buffer,W=ee.type,te=ee.
bytesPerElement,de=W===n.INT||W===n.UNSIGNED_INT||q.gpuType===ud;if(q.isInterleavedBufferAttribute){let he=q.data,R=he.stride,E=q.offset;if(he.isInstancedInterleavedBuffer){
for(let A=0;A<k.locationSize;A++)d(k.location+A,he.meshPerAttribute);T.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=he.meshPerAttribute*
he.count)}else for(let A=0;A<k.locationSize;A++)u(k.location+A);n.bindBuffer(n.ARRAY_BUFFER,Q);for(let A=0;A<k.locationSize;A++)m(k.location+A,j/k.locationSize,
W,L,R*te,(E+j/k.locationSize*A)*te,de)}else{if(q.isInstancedBufferAttribute){for(let he=0;he<k.locationSize;he++)d(k.location+he,q.meshPerAttribute);T.
isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let he=0;he<k.locationSize;he++)u(k.location+
he);n.bindBuffer(n.ARRAY_BUFFER,Q);for(let he=0;he<k.locationSize;he++)m(k.location+he,j/k.locationSize,W,L,j*te,j/k.locationSize*he*te,de)}}else if(V!==
void 0){let L=V[H];if(L!==void 0)switch(L.length){case 2:n.vertexAttrib2fv(k.location,L);break;case 3:n.vertexAttrib3fv(k.location,L);break;case 4:n.vertexAttrib4fv(
k.location,L);break;default:n.vertexAttrib1fv(k.location,L)}}}}p()})(v,x,y,M),b!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(b).buffer))},reset:g,
resetDefaultState:f,dispose:function(){g();for(let v in i){let x=i[v];for(let y in x){let M=x[y];for(let b in M)l(M[b].object),delete M[b];delete x[y]}
delete i[v]}},releaseStatesOfGeometry:function(v){if(i[v.id]===void 0)return;let x=i[v.id];for(let y in x){let M=x[y];for(let b in M)l(M[b].object),delete M[b];
delete x[y]}delete i[v.id]},releaseStatesOfProgram:function(v){for(let x in i){let y=i[x];if(y[v.id]===void 0)continue;let M=y[v.id];for(let b in M)l(
M[b].object),delete M[b];delete y[v.id]}},initAttributes:h,enableAttribute:u,disableUnusedAttributes:p}}function Q1(n,e,t){let i;function r(a,s,o){o!==
0&&(n.drawArraysInstanced(i,a,s,o),t.update(s,i,o))}this.setMode=function(a){i=a},this.render=function(a,s){n.drawArrays(i,a,s),t.update(s,i,1)},this.
renderInstances=r,this.renderMultiDraw=function(a,s,o){if(o===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,a,0,s,0,o);let l=0;for(let c=0;c<
o;c++)l+=s[c];t.update(l,i,1)},this.renderMultiDrawInstances=function(a,s,o,l){if(o===0)return;let c=e.get("WEBGL_multi_draw");if(c===null)for(let h=0;h<
a.length;h++)r(a[h],s[h],l[h]);else{c.multiDrawArraysInstancedWEBGL(i,a,0,s,0,l,0,o);let h=0;for(let u=0;u<o;u++)h+=s[u]*l[u];t.update(h,i,1)}}}function ev(n,e,t,i){
let r;function a(d){if(d==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,
n.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(
n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let s=t.precision!==void 0?t.precision:"highp",o=a(s);o!==s&&(console.warn("THREE.WebGL\
Renderer:",s,"not supported, using",o,"instead."),s=o);let l=t.logarithmicDepthBuffer===!0,c=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),h=n.
getParameter(n.MAX_TEXTURE_IMAGE_UNITS),u=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS);return{isWebGL2:!0,getMaxAnisotropy:function(){if(r!==void 0)
return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let d=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else
r=0;return r},getMaxPrecision:a,textureFormatReadable:function(d){return d===wi||i.convert(d)===n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(d){
let p=d===_r&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(d!==Ai&&i.convert(d)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&
d!==Ti&&!p)},precision:s,logarithmicDepthBuffer:l,reverseDepthBuffer:c,maxTextures:h,maxVertexTextures:u,maxTextureSize:n.getParameter(n.MAX_TEXTURE_SIZE),
maxCubemapSize:n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:n.getParameter(n.MAX_VERTEX_ATTRIBS),maxVertexUniforms:n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),
maxVaryings:n.getParameter(n.MAX_VARYING_VECTORS),maxFragmentUniforms:n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),vertexTextures:u>0,maxSamples:n.getParameter(
n.MAX_SAMPLES)}}function tv(n){let e=this,t=null,i=0,r=!1,a=!1,s=new Fi,o=new We,l={value:null,needsUpdate:!1};function c(h,u,d,p){let m=h!==null?h.length:
0,g=null;if(m!==0){if(g=l.value,p!==!0||g===null){let f=d+4*m,v=u.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<f)&&(g=new Float32Array(
f));for(let x=0,y=d;x!==m;++x,y+=4)s.copy(h[x]).applyMatrix4(v,o),s.normal.toArray(g,y),g[y+3]=s.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=
m,e.numIntersection=0,g}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let d=h.length!==0||u||i!==0||r;return r=u,i=h.
length,d},this.beginShadows=function(){a=!0,c(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(h,u){t=c(h,u,0)},this.setState=function(h,u,d){
let p=h.clippingPlanes,m=h.clipIntersection,g=h.clipShadows,f=n.get(h);if(!r||p===null||p.length===0||a&&!g)a?c(null):(function(){l.value!==t&&(l.value=
t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0})();else{let v=a?0:i,x=4*v,y=f.clippingState||null;l.value=y,y=c(p,u,x,d);for(let M=0;M!==x;++M)
y[M]=t[M];f.clippingState=y,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=v}}}function nv(n){let e=new WeakMap;function t(r,a){return a===Xh?
r.mapping=Wa:a===Wh&&(r.mapping=ja),r}function i(r){let a=r.target;a.removeEventListener("dispose",i);let s=e.get(a);s!==void 0&&(e.delete(a),s.dispose())}
return{get:function(r){if(r&&r.isTexture){let a=r.mapping;if(a===Xh||a===Wh){if(e.has(r))return t(e.get(r).texture,r.mapping);{let s=r.image;if(s&&s.height>
0){let o=new Eu(s.height);return o.fromEquirectangularTexture(n,r),e.set(r,o),r.addEventListener("dispose",i),t(o.texture,r.mapping)}return null}}}return r},
dispose:function(){e=new WeakMap}}}var Qa=class extends Qs{constructor(e=-1,t=1,i=1,r=-1,a=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="O\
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
this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},pf=[.125,.215,.35,.446,.526,.582],Fs=20,Rh=new Qa,ff=new _e,Ph=null,Ih=0,zh=0,
Lh=!1,jr=(1+Math.sqrt(5))/2,Da=1/jr,mf=[new C(-jr,Da,0),new C(jr,Da,0),new C(-Da,0,jr),new C(Da,0,jr),new C(0,jr,-Da),new C(0,jr,Da),new C(-1,1,-1),new C(
1,1,-1),new C(-1,1,1),new C(1,1,1)],es=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=
[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100){
Ph=this._renderer.getRenderTarget(),Ih=this._renderer.getActiveCubeFace(),zh=this._renderer.getActiveMipmapLevel(),Lh=this._renderer.xr.enabled,this._renderer.
xr.enabled=!1,this._setSize(256);let a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(e,i,r,a),t>0&&this._blur(a,0,0,t),this._applyPMREM(
a),this._cleanup(a),a}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){
this._cubemapMaterial===null&&(this._cubemapMaterial=xf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===
null&&(this._equirectMaterial=vf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.
dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,
this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();
for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ph,Ih,zh),this._renderer.xr.enabled=Lh,
e.scissorTest=!1,rl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Wa||e.mapping===ja?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].
image.width):this._setSize(e.image.width/4),Ph=this._renderer.getRenderTarget(),Ih=this._renderer.getActiveCubeFace(),zh=this._renderer.getActiveMipmapLevel(),
Lh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this.
_cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:ai,minFilter:ai,generateMipmaps:!1,type:_r,format:wi,
colorSpace:br,depthBuffer:!1},r=gf(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==
t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=gf(e,t,i);let{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this.
_lodPlanes,sigmas:this._sigmas}=(function(s){let o=[],l=[],c=[],h=s,u=s-4+1+pf.length;for(let d=0;d<u;d++){let p=Math.pow(2,h);l.push(p);let m=1/p;d>s-
4?m=pf[d-s+4-1]:d===0&&(m=0),c.push(m);let g=1/(p-2),f=-g,v=1+g,x=[f,f,v,f,v,v,f,f,v,v,f,v],y=6,M=6,b=3,_=2,S=1,T=new Float32Array(b*M*y),D=new Float32Array(
_*M*y),O=new Float32Array(S*M*y);for(let U=0;U<y;U++){let F=U%3*2/3-1,V=U>2?0:-1,H=[F,V,0,F+2/3,V,0,F+2/3,V+1,0,F,V,0,F+2/3,V+1,0,F,V+1,0];T.set(H,b*M*
U),D.set(x,_*M*U);let k=[U,U,U,U,U,U];O.set(k,S*M*U)}let B=new Be;B.setAttribute("position",new lt(T,b)),B.setAttribute("uv",new lt(D,_)),B.setAttribute(
"faceIndex",new lt(O,S)),o.push(B),h>4&&h--}return{lodPlanes:o,sizeLods:l,sigmas:c}})(a)),this._blurMaterial=(function(s,o,l){let c=new Float32Array(Fs),
h=new C(0,1,0);return new yn({name:"SphericalGaussianBlur",defines:{n:Fs,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/l,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{
envMap:{value:null},samples:{value:1},weights:{value:c},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:xd(),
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
		`,blending:0,depthTest:!1,depthWrite:!1})})(a,e,t)}return r}_compileMaterial(e){let t=new xe(this._lodPlanes[0],e);this._renderer.compile(t,Rh)}_sceneToCubeUV(e,t,i,r){
let a=new xn(90,1,t,i),s=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],l=this._renderer,c=l.autoClear,h=l.toneMapping;l.getClearColor(ff),l.toneMapping=0,l.autoClear=
!1;let u=new je({name:"PMREM.Background",side:1,depthWrite:!1,depthTest:!1}),d=new xe(new ht,u),p=!1,m=e.background;m?m.isColor&&(u.color.copy(m),e.background=
null,p=!0):(u.color.copy(ff),p=!0);for(let g=0;g<6;g++){let f=g%3;f===0?(a.up.set(0,s[g],0),a.lookAt(o[g],0,0)):f===1?(a.up.set(0,0,s[g]),a.lookAt(0,o[g],
0)):(a.up.set(0,s[g],0),a.lookAt(0,0,o[g]));let v=this._cubeSize;rl(r,f*v,g>2?v:0,v,v),l.setRenderTarget(r),p&&l.render(d,a),l.render(e,a)}d.geometry.
dispose(),d.material.dispose(),l.toneMapping=h,l.autoClear=c,e.background=m}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===Wa||e.mapping===ja;
r?(this._cubemapMaterial===null&&(this._cubemapMaterial=xf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this.
_equirectMaterial===null&&(this._equirectMaterial=vf());let a=r?this._cubemapMaterial:this._equirectMaterial,s=new xe(this._lodPlanes[0],a);a.uniforms.
envMap.value=e;let o=this._cubeSize;rl(t,0,0,3*o,2*o),i.setRenderTarget(t),i.render(s,Rh)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=
!1;let r=this._lodPlanes.length;for(let a=1;a<r;a++){let s=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),o=mf[(r-a-1)%
mf.length];this._blur(e,a-1,a,s,o)}t.autoClear=i}_blur(e,t,i,r,a){let s=this._pingPongRenderTarget;this._halfBlur(e,s,t,i,r,"latitudinal",a),this._halfBlur(
s,e,i,i,r,"longitudinal",a)}_halfBlur(e,t,i,r,a,s,o){let l=this._renderer,c=this._blurMaterial;s!=="latitudinal"&&s!=="longitudinal"&&console.error("b\
lur direction must be either latitudinal or longitudinal!");let h=new xe(this._lodPlanes[r],c),u=c.uniforms,d=this._sizeLods[i]-1,p=isFinite(a)?Math.PI/
(2*d):2*Math.PI/39,m=a/p,g=isFinite(a)?1+Math.floor(3*m):Fs;g>Fs&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${g} s\
amples when the maximum is set to 20`);let f=[],v=0;for(let M=0;M<Fs;++M){let b=M/m,_=Math.exp(-b*b/2);f.push(_),M===0?v+=_:M<g&&(v+=2*_)}for(let M=0;M<
f.length;M++)f[M]=f[M]/v;u.envMap.value=e.texture,u.samples.value=g,u.weights.value=f,u.latitudinal.value=s==="latitudinal",o&&(u.poleAxis.value=o);let{
_lodMax:x}=this;u.dTheta.value=p,u.mipInt.value=x-i;let y=this._sizeLods[r];rl(t,3*y*(r>x-4?r-x+4:0),4*(this._cubeSize-y),3*y,2*y),l.setRenderTarget(t),
l.render(h,Rh)}};function gf(n,e,t){let i=new Bn(n,e,t);return i.texture.mapping=Yl,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function rl(n,e,t,i,r){
n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function vf(){return new yn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:xd(),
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
		`,blending:0,depthTest:!1,depthWrite:!1})}function xf(){return new yn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:xd(),
fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function xd(){return`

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
	`}function iv(n){let e=new WeakMap,t=null;function i(r){let a=r.target;a.removeEventListener("dispose",i);let s=e.get(a);s!==void 0&&(e.delete(a),s.dispose())}
return{get:function(r){if(r&&r.isTexture){let a=r.mapping,s=a===Xh||a===Wh,o=a===Wa||a===ja;if(s||o){let l=e.get(r),c=l!==void 0?l.texture.pmremVersion:
0;if(r.isRenderTargetTexture&&r.pmremVersion!==c)return t===null&&(t=new es(n)),l=s?t.fromEquirectangular(r,l):t.fromCubemap(r,l),l.texture.pmremVersion=
r.pmremVersion,e.set(r,l),l.texture;if(l!==void 0)return l.texture;{let h=r.image;return s&&h&&h.height>0||o&&h&&(function(u){let d=0,p=6;for(let m=0;m<
p;m++)u[m]!==void 0&&d++;return d===p})(h)?(t===null&&(t=new es(n)),l=s?t.fromEquirectangular(r):t.fromCubemap(r),l.texture.pmremVersion=r.pmremVersion,
e.set(r,l),r.addEventListener("dispose",i),l.texture):null}}}return r},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function rv(n){
let e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension(
"MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filt\
er_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compr\
essed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEB\
GL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEB\
GL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_colo\
r_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),
t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&js("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function av(n,e,t,i){
let r={},a=new WeakMap;function s(l){let c=l.target;c.index!==null&&e.remove(c.index);for(let u in c.attributes)e.remove(c.attributes[u]);for(let u in c.
morphAttributes){let d=c.morphAttributes[u];for(let p=0,m=d.length;p<m;p++)e.remove(d[p])}c.removeEventListener("dispose",s),delete r[c.id];let h=a.get(
c);h&&(e.remove(h),a.delete(c)),i.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,t.memory.geometries--}function o(l){
let c=[],h=l.index,u=l.attributes.position,d=0;if(h!==null){let g=h.array;d=h.version;for(let f=0,v=g.length;f<v;f+=3){let x=g[f+0],y=g[f+1],M=g[f+2];
c.push(x,y,y,M,M,x)}}else{if(u===void 0)return;{let g=u.array;d=u.version;for(let f=0,v=g.length/3-1;f<v;f+=3){let x=f+0,y=f+1,M=f+2;c.push(x,y,y,M,M,
x)}}}let p=new(hm(c)?Pl:Rl)(c,1);p.version=d;let m=a.get(l);m&&e.remove(m),a.set(l,p)}return{get:function(l,c){return r[c.id]===!0||(c.addEventListener(
"dispose",s),r[c.id]=!0,t.memory.geometries++),c},update:function(l){let c=l.attributes;for(let u in c)e.update(c[u],n.ARRAY_BUFFER);let h=l.morphAttributes;
for(let u in h){let d=h[u];for(let p=0,m=d.length;p<m;p++)e.update(d[p],n.ARRAY_BUFFER)}},getWireframeAttribute:function(l){let c=a.get(l);if(c){let h=l.
index;h!==null&&c.version<h.version&&o(l)}else o(l);return a.get(l)}}}function sv(n,e,t){let i,r,a;function s(o,l,c){c!==0&&(n.drawElementsInstanced(i,
l,r,o*a,c),t.update(l,i,c))}this.setMode=function(o){i=o},this.setIndex=function(o){r=o.type,a=o.bytesPerElement},this.render=function(o,l){n.drawElements(
i,l,r,o*a),t.update(l,i,1)},this.renderInstances=s,this.renderMultiDraw=function(o,l,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(
i,l,0,r,o,0,c);let h=0;for(let u=0;u<c;u++)h+=l[u];t.update(h,i,1)},this.renderMultiDrawInstances=function(o,l,c,h){if(c===0)return;let u=e.get("WEBGL\
_multi_draw");if(u===null)for(let d=0;d<o.length;d++)s(o[d]/a,l[d],h[d]);else{u.multiDrawElementsInstancedWEBGL(i,l,0,r,o,0,h,0,c);let d=0;for(let p=0;p<
c;p++)d+=l[p]*h[p];t.update(d,i,1)}}}function ov(n){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,
programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,i,r){switch(e.calls++,i){case n.TRIANGLES:
e.triangles+=r*(t/3);break;case n.LINES:e.lines+=r*(t/2);break;case n.LINE_STRIP:e.lines+=r*(t-1);break;case n.LINE_LOOP:e.lines+=r*t;break;case n.POINTS:
e.points+=r*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",i)}}}}function lv(n,e,t){let i=new WeakMap,r=new gt;return{update:function(a,s,o){
let l=a.morphTargetInfluences,c=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,h=c!==void 0?c.length:0,u=i.get(s);if(u===
void 0||u.count!==h){let T=function(){_.dispose(),i.delete(s),s.removeEventListener("dispose",T)};u!==void 0&&u.texture.dispose();let d=s.morphAttributes.
position!==void 0,p=s.morphAttributes.normal!==void 0,m=s.morphAttributes.color!==void 0,g=s.morphAttributes.position||[],f=s.morphAttributes.normal||
[],v=s.morphAttributes.color||[],x=0;d===!0&&(x=1),p===!0&&(x=2),m===!0&&(x=3);let y=s.attributes.position.count*x,M=1;y>e.maxTextureSize&&(M=Math.ceil(
y/e.maxTextureSize),y=e.maxTextureSize);let b=new Float32Array(y*M*4*h),_=new Al(b,y,M,h);_.type=Ti,_.needsUpdate=!0;let S=4*x;for(let D=0;D<h;D++){let O=g[D],
B=f[D],U=v[D],F=y*M*4*D;for(let V=0;V<O.count;V++){let H=V*S;d===!0&&(r.fromBufferAttribute(O,V),b[F+H+0]=r.x,b[F+H+1]=r.y,b[F+H+2]=r.z,b[F+H+3]=0),p===
!0&&(r.fromBufferAttribute(B,V),b[F+H+4]=r.x,b[F+H+5]=r.y,b[F+H+6]=r.z,b[F+H+7]=0),m===!0&&(r.fromBufferAttribute(U,V),b[F+H+8]=r.x,b[F+H+9]=r.y,b[F+H+
10]=r.z,b[F+H+11]=U.itemSize===4?r.w:1)}}u={count:h,texture:_,size:new ae(y,M)},i.set(s,u),s.addEventListener("dispose",T)}if(a.isInstancedMesh===!0&&
a.morphTexture!==null)o.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let d=0;for(let m=0;m<l.length;m++)d+=l[m];let p=s.morphTargetsRelative?
1:1-d;o.getUniforms().setValue(n,"morphTargetBaseInfluence",p),o.getUniforms().setValue(n,"morphTargetInfluences",l)}o.getUniforms().setValue(n,"morph\
TargetsTexture",u.texture,t),o.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}}}function cv(n,e,t,i){let r=new WeakMap;function a(s){let o=s.
target;o.removeEventListener("dispose",a),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:function(s){let o=i.
render.frame,l=s.geometry,c=e.get(s,l);if(r.get(c)!==o&&(e.update(c),r.set(c,o)),s.isInstancedMesh&&(s.hasEventListener("dispose",a)===!1&&s.addEventListener(
"dispose",a),r.get(s)!==o&&(t.update(s.instanceMatrix,n.ARRAY_BUFFER),s.instanceColor!==null&&t.update(s.instanceColor,n.ARRAY_BUFFER),r.set(s,o))),s.
isSkinnedMesh){let h=s.skeleton;r.get(h)!==o&&(h.update(),r.set(h,o))}return c},dispose:function(){r=new WeakMap}}}var zl=class extends Tn{constructor(e,t,i,r,a,s,o,l,c,h=1026){
if(h!==$s&&h!==Ya)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===$s&&(i=Jr),i===void 0&&
h===Ya&&(i=qa),super(null,r,a,s,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:On,this.minFilter=l!==void 0?
l:On,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){
let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},fm=new Tn,yf=new zl(1,1),mm=new Al,gm=new Tu,vm=new Il,
Mf=[],_f=[],bf=new Float32Array(16),Sf=new Float32Array(9),Tf=new Float32Array(4);function ns(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,a=Mf[r];
if(a===void 0&&(a=new Float32Array(r),Mf[r]=a),e!==0){i.toArray(a,0);for(let s=1,o=0;s!==e;++s)o+=t,n[s].toArray(a,o)}return a}function Kt(n,e){if(n.length!==
e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function $t(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Jl(n,e){
let t=_f[e];t===void 0&&(t=new Int32Array(e),_f[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function hv(n,e){let t=this.cache;t[0]!==
e&&(n.uniform1f(this.addr,e),t[0]=e)}function uv(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2f(this.addr,e.x,e.y),t[0]=e.
x,t[1]=e.y);else{if(Kt(t,e))return;n.uniform2fv(this.addr,e),$t(t,e)}}function dv(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===
e.z||(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(n.uniform3f(this.addr,e.
r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Kt(t,e))return;n.uniform3fv(this.addr,e),$t(t,e)}}function pv(n,e){let t=this.cache;if(e.x!==void 0)t[0]===
e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;n.uniform4fv(
this.addr,e),$t(t,e)}}function fv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Kt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),$t(t,e)}else{
if(Kt(t,i))return;Tf.set(i),n.uniformMatrix2fv(this.addr,!1,Tf),$t(t,i)}}function mv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Kt(t,e))return;
n.uniformMatrix3fv(this.addr,!1,e),$t(t,e)}else{if(Kt(t,i))return;Sf.set(i),n.uniformMatrix3fv(this.addr,!1,Sf),$t(t,i)}}function gv(n,e){let t=this.cache,
i=e.elements;if(i===void 0){if(Kt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),$t(t,e)}else{if(Kt(t,i))return;bf.set(i),n.uniformMatrix4fv(this.addr,
!1,bf),$t(t,i)}}function vv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function xv(n,e){let t=this.cache;if(e.x!==void 0)t[0]===
e.x&&t[1]===e.y||(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;n.uniform2iv(this.addr,e),$t(t,e)}}function yv(n,e){let t=this.
cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Kt(t,e))return;n.uniform3iv(
this.addr,e),$t(t,e)}}function Mv(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4i(this.addr,e.x,e.y,
e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;n.uniform4iv(this.addr,e),$t(t,e)}}function _v(n,e){let t=this.cache;t[0]!==e&&(n.
uniform1ui(this.addr,e),t[0]=e)}function bv(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=
e.y);else{if(Kt(t,e))return;n.uniform2uiv(this.addr,e),$t(t,e)}}function Sv(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||
(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Kt(t,e))return;n.uniform3uiv(this.addr,e),$t(t,e)}}function Tv(n,e){let t=this.
cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{
if(Kt(t,e))return;n.uniform4uiv(this.addr,e),$t(t,e)}}function wv(n,e,t){let i=this.cache,r=t.allocateTextureUnit(),a;i[0]!==r&&(n.uniform1i(this.addr,
r),i[0]=r),this.type===n.SAMPLER_2D_SHADOW?(yf.compareFunction=515,a=yf):a=fm,t.setTexture2D(e||a,r)}function Ev(n,e,t){let i=this.cache,r=t.allocateTextureUnit();
i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||gm,r)}function Av(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(
this.addr,r),i[0]=r),t.setTextureCube(e||vm,r)}function Cv(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=
r),t.setTexture2DArray(e||mm,r)}function Rv(n,e){n.uniform1fv(this.addr,e)}function Pv(n,e){let t=ns(e,this.size,2);n.uniform2fv(this.addr,t)}function Iv(n,e){
let t=ns(e,this.size,3);n.uniform3fv(this.addr,t)}function zv(n,e){let t=ns(e,this.size,4);n.uniform4fv(this.addr,t)}function Lv(n,e){let t=ns(e,this.
size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Dv(n,e){let t=ns(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Uv(n,e){let t=ns(e,this.
size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Nv(n,e){n.uniform1iv(this.addr,e)}function Ov(n,e){n.uniform2iv(this.addr,e)}function Bv(n,e){n.uniform3iv(
this.addr,e)}function Fv(n,e){n.uniform4iv(this.addr,e)}function Gv(n,e){n.uniform1uiv(this.addr,e)}function kv(n,e){n.uniform2uiv(this.addr,e)}function Vv(n,e){
n.uniform3uiv(this.addr,e)}function Hv(n,e){n.uniform4uiv(this.addr,e)}function Xv(n,e,t){let i=this.cache,r=e.length,a=Jl(t,r);Kt(i,a)||(n.uniform1iv(
this.addr,a),$t(i,a));for(let s=0;s!==r;++s)t.setTexture2D(e[s]||fm,a[s])}function Wv(n,e,t){let i=this.cache,r=e.length,a=Jl(t,r);Kt(i,a)||(n.uniform1iv(
this.addr,a),$t(i,a));for(let s=0;s!==r;++s)t.setTexture3D(e[s]||gm,a[s])}function jv(n,e,t){let i=this.cache,r=e.length,a=Jl(t,r);Kt(i,a)||(n.uniform1iv(
this.addr,a),$t(i,a));for(let s=0;s!==r;++s)t.setTextureCube(e[s]||vm,a[s])}function qv(n,e,t){let i=this.cache,r=e.length,a=Jl(t,r);Kt(i,a)||(n.uniform1iv(
this.addr,a),$t(i,a));for(let s=0;s!==r;++s)t.setTexture2DArray(e[s]||mm,a[s])}var Au=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.
type=t.type,this.setValue=(function(r){switch(r){case 5126:return hv;case 35664:return uv;case 35665:return dv;case 35666:return pv;case 35674:return fv;case 35675:
return mv;case 35676:return gv;case 5124:case 35670:return vv;case 35667:case 35671:return xv;case 35668:case 35672:return yv;case 35669:case 35673:return Mv;case 5125:
return _v;case 36294:return bv;case 36295:return Sv;case 36296:return Tv;case 35678:case 36198:case 36298:case 36306:case 35682:return wv;case 35679:case 36299:case 36307:
return Ev;case 35680:case 36300:case 36308:case 36293:return Av;case 36289:case 36303:case 36311:case 36292:return Cv}})(t.type)}},Cu=class{constructor(e,t,i){
this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(r){switch(r){case 5126:return Rv;case 35664:return Pv;case 35665:
return Iv;case 35666:return zv;case 35674:return Lv;case 35675:return Dv;case 35676:return Uv;case 5124:case 35670:return Nv;case 35667:case 35671:return Ov;case 35668:case 35672:
return Bv;case 35669:case 35673:return Fv;case 5125:return Gv;case 36294:return kv;case 36295:return Vv;case 36296:return Hv;case 35678:case 36198:case 36298:case 36306:case 35682:
return Xv;case 35679:case 36299:case 36307:return Wv;case 35680:case 36300:case 36308:case 36293:return jv;case 36289:case 36303:case 36311:case 36292:
return qv}})(t.type)}},Ru=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let a=0,s=r.length;a!==s;++a){let o=r[a];
o.setValue(e,t[o.id],i)}}},Dh=/(\w+)(\])?(\[|\.)?/g;function wf(n,e){n.seq.push(e),n.map[e.id]=e}function Yv(n,e,t){let i=n.name,r=i.length;for(Dh.lastIndex=
0;;){let a=Dh.exec(i),s=Dh.lastIndex,o=a[1],l=a[2]==="]",c=a[3];if(l&&(o|=0),c===void 0||c==="["&&s+2===r){wf(t,c===void 0?new Au(o,n,e):new Cu(o,n,e));
break}{let h=t.map[o];h===void 0&&(h=new Ru(o),wf(t,h)),t=h}}}var Xa=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);
for(let r=0;r<i;++r){let a=e.getActiveUniform(t,r);Yv(a,e.getUniformLocation(t,a.name),this)}}setValue(e,t,i,r){let a=this.map[t];a!==void 0&&a.setValue(
e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let a=0,s=t.length;a!==s;++a){let o=t[a],l=i[o.id];l.
needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,a=e.length;r!==a;++r){let s=e[r];s.id in t&&i.push(s)}return i}};
function Ef(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Zv=0,Af=new We;function Cf(n,e,t){let i=n.getShaderParameter(
e,n.COMPILE_STATUS),r=n.getShaderInfoLog(e).trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let s=parseInt(a[1]);return t.toUpperCase()+
`

`+r+`

`+(function(o,l){let c=o.split(`
`),h=[],u=Math.max(l-6,0),d=Math.min(l+6,c.length);for(let p=u;p<d;p++){let m=p+1;h.push(`${m===l?">":" "} ${m}: ${c[p]}`)}return h.join(`
`)})(n.getShaderSource(e),s)}return r}function Jv(n,e){let t=(function(i){ot._getMatrix(Af,ot.workingColorSpace,i);let r=`mat3( ${Af.elements.map((a=>a.
toFixed(4)))} )`;switch(ot.getTransfer(i)){case Zl:return[r,"LinearTransferOETF"];case ft:return[r,"sRGBTransferOETF"];default:return console.warn("TH\
REE.WebGLProgram: Unsupported color space: ",i),[r,"LinearTransferOETF"]}})(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}\
, value.a ) );`,"}"].join(`
`)}function Kv(n,e){let t;switch(e){case 1:t="Linear";break;case 2:t="Reinhard";break;case 3:t="Cineon";break;case 4:t="ACESFilmic";break;case 6:t="Ag\
X";break;case 7:t="Neutral";break;case 5:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec\
3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var al=new C;function $v(){return ot.getLuminanceCoefficients(al),["float luminance( cons\
t in vec3 rgb ) {",`	const vec3 weights = vec3( ${al.x.toFixed(4)}, ${al.y.toFixed(4)}, ${al.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(
`
`)}function Gs(n){return n!==""}function Rf(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,
e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(
/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,
e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).
replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Pf(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,
e.numClippingPlanes-e.numClipIntersection)}var Qv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Pu(n){return n.replace(Qv,tx)}var ex=new Map;function tx(n,e){
let t=$e[e];if(t===void 0){let i=ex.get(e);if(i===void 0)throw new Error("Can not resolve #include <"+e+">");t=$e[i],console.warn('THREE.WebGLRenderer\
: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i)}return Pu(t)}var nx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;
function If(n){return n.replace(nx,ix)}function ix(n,e,t,i){let r="";for(let a=parseInt(e);a<parseInt(t);a++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").
replace(/UNROLLED_LOOP_INDEX/g,a);return r}function zf(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function rx(n,e,t,i){let r=n.getContext(),a=t.defines,s=t.vertexShader,o=t.fragmentShader,l=(function(B){let U="SHADOWMAP_TY\
PE_BASIC";return B.shadowMapType===1?U="SHADOWMAP_TYPE_PCF":B.shadowMapType===2?U="SHADOWMAP_TYPE_PCF_SOFT":B.shadowMapType===3&&(U="SHADOWMAP_TYPE_VS\
M"),U})(t),c=(function(B){let U="ENVMAP_TYPE_CUBE";if(B.envMap)switch(B.envMapMode){case Wa:case ja:U="ENVMAP_TYPE_CUBE";break;case Yl:U="ENVMAP_TYPE_\
CUBE_UV"}return U})(t),h=(function(B){let U="ENVMAP_MODE_REFLECTION";return B.envMap&&B.envMapMode===ja&&(U="ENVMAP_MODE_REFRACTION"),U})(t),u=(function(B){
let U="ENVMAP_BLENDING_NONE";if(B.envMap)switch(B.combine){case 0:U="ENVMAP_BLENDING_MULTIPLY";break;case 1:U="ENVMAP_BLENDING_MIX";break;case 2:U="EN\
VMAP_BLENDING_ADD"}return U})(t),d=(function(B){let U=B.envMapCubeUVHeight;if(U===null)return null;let F=Math.log2(U)-2,V=1/U;return{texelWidth:1/(3*Math.
max(Math.pow(2,F),112)),texelHeight:V,maxMip:F}})(t),p=(function(B){return[B.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : requi\
re":"",B.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Gs).join(`
`)})(t),m=(function(B){let U=[];for(let F in B){let V=B[F];V!==!1&&U.push("#define "+F+" "+V)}return U.join(`
`)})(a),g=r.createProgram(),f,v,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Gs).join(`
`),f.length>0&&(f+=`
`),v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Gs).join(`
`),v.length>0&&(v+=`
`)):(f=[zf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?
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
`].filter(Gs).join(`
`),v=[zf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#defin\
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
$e.tonemapping_pars_fragment:"",t.toneMapping!==0?Kv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",$e.
colorspace_pars_fragment,Jv("linearToOutputTexel",t.outputColorSpace),$v(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Gs).join(`
`)),s=Pu(s),s=Rf(s,t),s=Pf(s,t),o=Pu(o),o=Rf(o,t),o=Pf(o,t),s=If(s),o=If(o),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,f=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,v=["#define varying in",t.glslVersion===Wp?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Wp?"":"#define gl_FragColor pc_f\
ragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#defin\
e texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGra\
d","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let y=x+f+s,M=x+v+o,b=Ef(r,r.VERTEX_SHADER,y),_=Ef(r,r.FRAGMENT_SHADER,M);function S(B){if(n.debug.checkShaderErrors){let U=r.getProgramInfoLog(g).
trim(),F=r.getShaderInfoLog(b).trim(),V=r.getShaderInfoLog(_).trim(),H=!0,k=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(H=!1,typeof n.debug.onShaderError==
"function")n.debug.onShaderError(r,g,b,_);else{let q=Cf(r,b,"vertex"),L=Cf(r,_,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+
" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+B.name+`
Material Type: `+B.type+`

Program Info Log: `+U+`
`+q+`
`+L)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):F!==""&&V!==""||(k=!1);k&&(B.diagnostics={runnable:H,programLog:U,vertexShader:{
log:F,prefix:f},fragmentShader:{log:V,prefix:v}})}r.deleteShader(b),r.deleteShader(_),T=new Xa(r,g),D=(function(U,F){let V={},H=U.getProgramParameter(
F,U.ACTIVE_ATTRIBUTES);for(let k=0;k<H;k++){let q=U.getActiveAttrib(F,k),L=q.name,j=1;q.type===U.FLOAT_MAT2&&(j=2),q.type===U.FLOAT_MAT3&&(j=3),q.type===
U.FLOAT_MAT4&&(j=4),V[L]={type:q.type,location:U.getAttribLocation(F,L),locationSize:j}}return V})(r,g)}let T,D;r.attachShader(g,b),r.attachShader(g,_),
t.index0AttributeName!==void 0?r.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(
g),this.getUniforms=function(){return T===void 0&&S(this),T},this.getAttributes=function(){return D===void 0&&S(this),D};let O=t.rendererExtensionParallelShaderCompile===
!1;return this.isReady=function(){return O===!1&&(O=r.getProgramParameter(g,37297)),O},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(
g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Zv++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=b,
this.fragmentShader=_,this}var ax=0,Iu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,
r=this._getShaderStage(t),a=this._getShaderStage(i),s=this._getShaderCacheForMaterial(e);return s.has(r)===!1&&(s.add(r),r.usedTimes++),s.has(a)===!1&&
(s.add(a),a.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);
return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(
e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===
void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new zu(e),t.set(e,i)),i}},zu=class{constructor(e){
this.id=ax++,this.code=e,this.usedTimes=0}};function sx(n,e,t,i,r,a,s){let o=new Cl,l=new Iu,c=new Set,h=[],u=r.logarithmicDepthBuffer,d=r.vertexTextures,
p=r.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"\
lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",
LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(f){return c.
add(f),f===0?"uv":`uv${f}`}return{getParameters:function(f,v,x,y,M){let b=y.fog,_=M.geometry,S=f.isMeshStandardMaterial?y.environment:null,T=(f.isMeshStandardMaterial?
t:e).get(f.envMap||S),D=T&&T.mapping===Yl?T.image.height:null,O=m[f.type];f.precision!==null&&(p=r.getMaxPrecision(f.precision),p!==f.precision&&console.
warn("THREE.WebGLProgram.getParameters:",f.precision,"not supported, using",p,"instead."));let B=_.morphAttributes.position||_.morphAttributes.normal||
_.morphAttributes.color,U=B!==void 0?B.length:0,F,V,H,k,q=0;if(_.morphAttributes.position!==void 0&&(q=1),_.morphAttributes.normal!==void 0&&(q=2),_.morphAttributes.
color!==void 0&&(q=3),O){let fn=bi[O];F=fn.vertexShader,V=fn.fragmentShader}else F=f.vertexShader,V=f.fragmentShader,l.update(f),H=l.getVertexShaderID(
f),k=l.getFragmentShaderID(f);let L=n.getRenderTarget(),j=n.state.buffers.depth.getReversed(),ee=M.isInstancedMesh===!0,Q=M.isBatchedMesh===!0,W=!!f.map,
te=!!f.matcap,de=!!T,he=!!f.aoMap,R=!!f.lightMap,E=!!f.bumpMap,A=!!f.normalMap,P=!!f.displacementMap,I=!!f.emissiveMap,N=!!f.metalnessMap,w=!!f.roughnessMap,
G=f.anisotropy>0,Z=f.clearcoat>0,oe=f.dispersion>0,Y=f.iridescence>0,le=f.sheen>0,se=f.transmission>0,ce=G&&!!f.anisotropyMap,Ae=Z&&!!f.clearcoatMap,Ee=Z&&
!!f.clearcoatNormalMap,De=Z&&!!f.clearcoatRoughnessMap,Oe=Y&&!!f.iridescenceMap,rt=Y&&!!f.iridescenceThicknessMap,Qe=le&&!!f.sheenColorMap,pe=le&&!!f.
sheenRoughnessMap,Re=!!f.specularMap,ke=!!f.specularColorMap,Ze=!!f.specularIntensityMap,be=se&&!!f.transmissionMap,Ne=se&&!!f.thicknessMap,ve=!!f.gradientMap,
Vt=!!f.alphaMap,ut=f.alphaTest>0,Ye=!!f.alphaHash,Ht=!!f.extensions,nn=0;f.toneMapped&&(L!==null&&L.isXRRenderTarget!==!0||(nn=n.toneMapping));let J={
shaderID:O,shaderType:f.type,shaderName:f.name,vertexShader:F,fragmentShader:V,defines:f.defines,customVertexShaderID:H,customFragmentShaderID:k,isRawShaderMaterial:f.
isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:p,batching:Q,batchingColor:Q&&M._colorsTexture!==null,instancing:ee,instancingColor:ee&&M.
instanceColor!==null,instancingMorph:ee&&M.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:L===null?n.outputColorSpace:L.isXRRenderTarget===
!0?L.texture.colorSpace:br,alphaToCoverage:!!f.alphaToCoverage,map:W,matcap:te,envMap:de,envMapMode:de&&T.mapping,envMapCubeUVHeight:D,aoMap:he,lightMap:R,
bumpMap:E,normalMap:A,displacementMap:d&&P,emissiveMap:I,normalMapObjectSpace:A&&f.normalMapType===1,normalMapTangentSpace:A&&f.normalMapType===0,metalnessMap:N,
roughnessMap:w,anisotropy:G,anisotropyMap:ce,clearcoat:Z,clearcoatMap:Ae,clearcoatNormalMap:Ee,clearcoatRoughnessMap:De,dispersion:oe,iridescence:Y,iridescenceMap:Oe,
iridescenceThicknessMap:rt,sheen:le,sheenColorMap:Qe,sheenRoughnessMap:pe,specularMap:Re,specularColorMap:ke,specularIntensityMap:Ze,transmission:se,transmissionMap:be,
thicknessMap:Ne,gradientMap:ve,opaque:f.transparent===!1&&f.blending===1&&f.alphaToCoverage===!1,alphaMap:Vt,alphaTest:ut,alphaHash:Ye,combine:f.combine,
mapUv:W&&g(f.map.channel),aoMapUv:he&&g(f.aoMap.channel),lightMapUv:R&&g(f.lightMap.channel),bumpMapUv:E&&g(f.bumpMap.channel),normalMapUv:A&&g(f.normalMap.
channel),displacementMapUv:P&&g(f.displacementMap.channel),emissiveMapUv:I&&g(f.emissiveMap.channel),metalnessMapUv:N&&g(f.metalnessMap.channel),roughnessMapUv:w&&
g(f.roughnessMap.channel),anisotropyMapUv:ce&&g(f.anisotropyMap.channel),clearcoatMapUv:Ae&&g(f.clearcoatMap.channel),clearcoatNormalMapUv:Ee&&g(f.clearcoatNormalMap.
channel),clearcoatRoughnessMapUv:De&&g(f.clearcoatRoughnessMap.channel),iridescenceMapUv:Oe&&g(f.iridescenceMap.channel),iridescenceThicknessMapUv:rt&&
g(f.iridescenceThicknessMap.channel),sheenColorMapUv:Qe&&g(f.sheenColorMap.channel),sheenRoughnessMapUv:pe&&g(f.sheenRoughnessMap.channel),specularMapUv:Re&&
g(f.specularMap.channel),specularColorMapUv:ke&&g(f.specularColorMap.channel),specularIntensityMapUv:Ze&&g(f.specularIntensityMap.channel),transmissionMapUv:be&&
g(f.transmissionMap.channel),thicknessMapUv:Ne&&g(f.thicknessMap.channel),alphaMapUv:Vt&&g(f.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&
(A||G),vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:M.isPoints===!0&&
!!_.attributes.uv&&(W||Vt),fog:!!b,useFog:f.fog===!0,fogExp2:!!b&&b.isFogExp2,flatShading:f.flatShading===!0,sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:u,
reverseDepthBuffer:j,skinning:M.isSkinnedMesh===!0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.
morphAttributes.color!==void 0,morphTargetsCount:U,morphTextureStride:q,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.
spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.
length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,
numLightProbes:v.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:f.dithering,shadowMapEnabled:n.shadowMap.
enabled&&x.length>0,shadowMapType:n.shadowMap.type,toneMapping:nn,decodeVideoTexture:W&&f.map.isVideoTexture===!0&&ot.getTransfer(f.map.colorSpace)===
ft,decodeVideoTextureEmissive:I&&f.emissiveMap.isVideoTexture===!0&&ot.getTransfer(f.emissiveMap.colorSpace)===ft,premultipliedAlpha:f.premultipliedAlpha,
doubleSided:f.side===2,flipSided:f.side===1,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,
extensionClipCullDistance:Ht&&f.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ht&&f.extensions.multiDraw===!0||
Q)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};
return J.vertexUv1s=c.has(1),J.vertexUv2s=c.has(2),J.vertexUv3s=c.has(3),c.clear(),J},getProgramCacheKey:function(f){let v=[];if(f.shaderID?v.push(f.shaderID):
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
v,f),v.push(n.outputColorSpace)),v.push(f.customProgramCacheKey),v.join()},getUniforms:function(f){let v=m[f.type],x;if(v){let y=bi[v];x=j1.clone(y.uniforms)}else
x=f.uniforms;return x},acquireProgram:function(f,v){let x;for(let y=0,M=h.length;y<M;y++){let b=h[y];if(b.cacheKey===v){x=b,++x.usedTimes;break}}return x===
void 0&&(x=new rx(n,v,f,a),h.push(x)),x},releaseProgram:function(f){if(--f.usedTimes==0){let v=h.indexOf(f);h[v]=h[h.length-1],h.pop(),f.destroy()}},releaseShaderCache:function(f){
l.remove(f)},programs:h,dispose:function(){l.dispose()}}}function ox(){let n=new WeakMap;return{has:function(e){return n.has(e)},get:function(e){let t=n.
get(e);return t===void 0&&(t={},n.set(e,t)),t},remove:function(e){n.delete(e)},update:function(e,t,i){n.get(e)[t]=i},dispose:function(){n=new WeakMap}}}
function lx(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==
e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Lf(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.
renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Df(){let n=[],e=0,t=[],i=[],r=[];function a(s,o,l,c,h,u){
let d=n[e];return d===void 0?(d={id:s.id,object:s,geometry:o,material:l,groupOrder:c,renderOrder:s.renderOrder,z:h,group:u},n[e]=d):(d.id=s.id,d.object=
s,d.geometry=o,d.material=l,d.groupOrder=c,d.renderOrder=s.renderOrder,d.z=h,d.group=u),e++,d}return{opaque:t,transmissive:i,transparent:r,init:function(){
e=0,t.length=0,i.length=0,r.length=0},push:function(s,o,l,c,h,u){let d=a(s,o,l,c,h,u);l.transmission>0?i.push(d):l.transparent===!0?r.push(d):t.push(d)},
unshift:function(s,o,l,c,h,u){let d=a(s,o,l,c,h,u);l.transmission>0?i.unshift(d):l.transparent===!0?r.unshift(d):t.unshift(d)},finish:function(){for(let s=e,
o=n.length;s<o;s++){let l=n[s];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}},sort:function(s,o){t.length>
1&&t.sort(s||lx),i.length>1&&i.sort(o||Lf),r.length>1&&r.sort(o||Lf)}}}function cx(){let n=new WeakMap;return{get:function(e,t){let i=n.get(e),r;return i===
void 0?(r=new Df,n.set(e,[r])):t>=i.length?(r=new Df,i.push(r)):r=i[t],r},dispose:function(){n=new WeakMap}}}function hx(){let n={};return{get:function(e){
if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new C,color:new _e};break;case"SpotLight":t={position:new C,
direction:new C,color:new _e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new C,color:new _e,distance:0,decay:0};break;case"\
HemisphereLight":t={direction:new C,skyColor:new _e,groundColor:new _e};break;case"RectAreaLight":t={color:new _e,position:new C,halfWidth:new C,halfHeight:new C}}
return n[e.id]=t,t}}}var ux=0;function dx(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function px(n){let e=new hx,t=(function(){
let o={};return{get:function(l){if(o[l.id]!==void 0)return o[l.id];let c;switch(l.type){case"DirectionalLight":case"SpotLight":c={shadowIntensity:1,shadowBias:0,
shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"PointLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae,
shadowCameraNear:1,shadowCameraFar:1e3}}return o[l.id]=c,c}}})(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,
hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],
directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],
rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};
for(let o=0;o<9;o++)i.probe.push(new C);let r=new C,a=new Pe,s=new Pe;return{setup:function(o){let l=0,c=0,h=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,
0);let u=0,d=0,p=0,m=0,g=0,f=0,v=0,x=0,y=0,M=0,b=0;o.sort(dx);for(let S=0,T=o.length;S<T;S++){let D=o[S],O=D.color,B=D.intensity,U=D.distance,F=D.shadow&&
D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)l+=O.r*B,c+=O.g*B,h+=O.b*B;else if(D.isLightProbe){for(let V=0;V<9;V++)i.probe[V].addScaledVector(
D.sh.coefficients[V],B);b++}else if(D.isDirectionalLight){let V=e.get(D);if(V.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let H=D.shadow,
k=t.get(D);k.shadowIntensity=H.intensity,k.shadowBias=H.bias,k.shadowNormalBias=H.normalBias,k.shadowRadius=H.radius,k.shadowMapSize=H.mapSize,i.directionalShadow[u]=
k,i.directionalShadowMap[u]=F,i.directionalShadowMatrix[u]=D.shadow.matrix,f++}i.directional[u]=V,u++}else if(D.isSpotLight){let V=e.get(D);V.position.
setFromMatrixPosition(D.matrixWorld),V.color.copy(O).multiplyScalar(B),V.distance=U,V.coneCos=Math.cos(D.angle),V.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),
V.decay=D.decay,i.spot[p]=V;let H=D.shadow;if(D.map&&(i.spotLightMap[y]=D.map,y++,H.updateMatrices(D),D.castShadow&&M++),i.spotLightMatrix[p]=H.matrix,
D.castShadow){let k=t.get(D);k.shadowIntensity=H.intensity,k.shadowBias=H.bias,k.shadowNormalBias=H.normalBias,k.shadowRadius=H.radius,k.shadowMapSize=
H.mapSize,i.spotShadow[p]=k,i.spotShadowMap[p]=F,x++}p++}else if(D.isRectAreaLight){let V=e.get(D);V.color.copy(O).multiplyScalar(B),V.halfWidth.set(.5*
D.width,0,0),V.halfHeight.set(0,.5*D.height,0),i.rectArea[m]=V,m++}else if(D.isPointLight){let V=e.get(D);if(V.color.copy(D.color).multiplyScalar(D.intensity),
V.distance=D.distance,V.decay=D.decay,D.castShadow){let H=D.shadow,k=t.get(D);k.shadowIntensity=H.intensity,k.shadowBias=H.bias,k.shadowNormalBias=H.normalBias,
k.shadowRadius=H.radius,k.shadowMapSize=H.mapSize,k.shadowCameraNear=H.camera.near,k.shadowCameraFar=H.camera.far,i.pointShadow[d]=k,i.pointShadowMap[d]=
F,i.pointShadowMatrix[d]=D.shadow.matrix,v++}i.point[d]=V,d++}else if(D.isHemisphereLight){let V=e.get(D);V.skyColor.copy(D.color).multiplyScalar(B),V.
groundColor.copy(D.groundColor).multiplyScalar(B),i.hemi[g]=V,g++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Se.LTC_FLOAT_1,i.rectAreaLTC2=
Se.LTC_FLOAT_2):(i.rectAreaLTC1=Se.LTC_HALF_1,i.rectAreaLTC2=Se.LTC_HALF_2)),i.ambient[0]=l,i.ambient[1]=c,i.ambient[2]=h;let _=i.hash;_.directionalLength===
u&&_.pointLength===d&&_.spotLength===p&&_.rectAreaLength===m&&_.hemiLength===g&&_.numDirectionalShadows===f&&_.numPointShadows===v&&_.numSpotShadows===
x&&_.numSpotMaps===y&&_.numLightProbes===b||(i.directional.length=u,i.spot.length=p,i.rectArea.length=m,i.point.length=d,i.hemi.length=g,i.directionalShadow.
length=f,i.directionalShadowMap.length=f,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.
length=f,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=x+y-M,i.spotLightMap.length=y,i.numSpotLightShadowsWithMaps=M,i.numLightProbes=b,_.directionalLength=
u,_.pointLength=d,_.spotLength=p,_.rectAreaLength=m,_.hemiLength=g,_.numDirectionalShadows=f,_.numPointShadows=v,_.numSpotShadows=x,_.numSpotMaps=y,_.
numLightProbes=b,i.version=ux++)},setupView:function(o,l){let c=0,h=0,u=0,d=0,p=0,m=l.matrixWorldInverse;for(let g=0,f=o.length;g<f;g++){let v=o[g];if(v.
isDirectionalLight){let x=i.directional[c];x.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),x.direction.
sub(r),x.direction.transformDirection(m),c++}else if(v.isSpotLight){let x=i.spot[u];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(
m),x.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(m),
u++}else if(v.isRectAreaLight){let x=i.rectArea[d];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(m),s.identity(),a.copy(v.matrixWorld),
a.premultiply(m),s.extractRotation(a),x.halfWidth.set(.5*v.width,0,0),x.halfHeight.set(0,.5*v.height,0),x.halfWidth.applyMatrix4(s),x.halfHeight.applyMatrix4(
s),d++}else if(v.isPointLight){let x=i.point[h];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(m),h++}else if(v.isHemisphereLight){
let x=i.hemi[p];x.direction.setFromMatrixPosition(v.matrixWorld),x.direction.transformDirection(m),p++}}},state:i}}function Uf(n){let e=new px(n),t=[],
i=[],r={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:function(a){r.camera=a,t.length=0,i.length=0},state:r,
setupLights:function(){e.setup(t)},setupLightsView:function(a){e.setupView(t,a)},pushLight:function(a){t.push(a)},pushShadow:function(a){i.push(a)}}}function fx(n){
let e=new WeakMap;return{get:function(t,i=0){let r=e.get(t),a;return r===void 0?(a=new Uf(n),e.set(t,[a])):i>=r.length?(a=new Uf(n),r.push(a)):a=r[i],
a},dispose:function(){e=new WeakMap}}}var Lu=class extends vr{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=
!0,this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,
this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.
displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.
wireframeLinewidth=e.wireframeLinewidth,this}},Du=class extends vr{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=
!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.
copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=
e.displacementBias,this}};function mx(n,e,t){let i=new $a,r=new ae,a=new ae,s=new gt,o=new Lu({depthPacking:3201}),l=new Du,c={},h=t.maxTextureSize,u={
[Qg]:1,[e1]:0,[Ot]:2},d=new yn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ae},radius:{value:4}},vertexShader:`v\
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
}`}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let m=new Be;m.setAttribute("position",new lt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new xe(
m,d),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let v=this.type;function x(_,S){let T=e.update(g);d.defines.VSM_SAMPLES!==
_.blurSamples&&(d.defines.VSM_SAMPLES=_.blurSamples,p.defines.VSM_SAMPLES=_.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),_.mapPass===null&&(_.mapPass=
new Bn(r.x,r.y)),d.uniforms.shadow_pass.value=_.map.texture,d.uniforms.resolution.value=_.mapSize,d.uniforms.radius.value=_.radius,n.setRenderTarget(_.
mapPass),n.clear(),n.renderBufferDirect(S,null,T,d,g,null),p.uniforms.shadow_pass.value=_.mapPass.texture,p.uniforms.resolution.value=_.mapSize,p.uniforms.
radius.value=_.radius,n.setRenderTarget(_.map),n.clear(),n.renderBufferDirect(S,null,T,p,g,null)}function y(_,S,T,D){let O=null,B=T.isPointLight===!0?
_.customDistanceMaterial:_.customDepthMaterial;if(B!==void 0)O=B;else if(O=T.isPointLight===!0?l:o,n.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(
S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0){let U=O.uuid,
F=S.uuid,V=c[U];V===void 0&&(V={},c[U]=V);let H=V[F];H===void 0&&(H=O.clone(),V[F]=H,S.addEventListener("dispose",b)),O=H}return O.visible=S.visible,O.
wireframe=S.wireframe,O.side=D===3?S.shadowSide!==null?S.shadowSide:S.side:S.shadowSide!==null?S.shadowSide:u[S.side],O.alphaMap=S.alphaMap,O.alphaTest=
S.alphaTest,O.map=S.map,O.clipShadows=S.clipShadows,O.clippingPlanes=S.clippingPlanes,O.clipIntersection=S.clipIntersection,O.displacementMap=S.displacementMap,
O.displacementScale=S.displacementScale,O.displacementBias=S.displacementBias,O.wireframeLinewidth=S.wireframeLinewidth,O.linewidth=S.linewidth,T.isPointLight===
!0&&O.isMeshDistanceMaterial===!0&&(n.properties.get(O).light=T),O}function M(_,S,T,D,O){if(_.visible===!1)return;if(_.layers.test(S.layers)&&(_.isMesh||
_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&O===3)&&(!_.frustumCulled||i.intersectsObject(_))){_.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,
_.matrixWorld);let U=e.update(_),F=_.material;if(Array.isArray(F)){let V=U.groups;for(let H=0,k=V.length;H<k;H++){let q=V[H],L=F[q.materialIndex];if(L&&
L.visible){let j=y(_,L,D,O);_.onBeforeShadow(n,_,S,T,U,j,q),n.renderBufferDirect(T,null,U,j,_,q),_.onAfterShadow(n,_,S,T,U,j,q)}}}else if(F.visible){let V=y(
_,F,D,O);_.onBeforeShadow(n,_,S,T,U,V,null),n.renderBufferDirect(T,null,U,V,_,null),_.onAfterShadow(n,_,S,T,U,V,null)}}let B=_.children;for(let U=0,F=B.
length;U<F;U++)M(B[U],S,T,D,O)}function b(_){_.target.removeEventListener("dispose",b);for(let S in c){let T=c[S],D=_.target.uuid;D in T&&(T[D].dispose(),
delete T[D])}}this.render=function(_,S,T){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||_.length===0)return;let D=n.getRenderTarget(),O=n.
getActiveCubeFace(),B=n.getActiveMipmapLevel(),U=n.state;U.setBlending(0),U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(
!1);let F=v!==3&&this.type===3,V=v===3&&this.type!==3;for(let H=0,k=_.length;H<k;H++){let q=_[H],L=q.shadow;if(L===void 0){console.warn("THREE.WebGLSh\
adowMap:",q,"has no shadow.");continue}if(L.autoUpdate===!1&&L.needsUpdate===!1)continue;r.copy(L.mapSize);let j=L.getFrameExtents();if(r.multiply(j),
a.copy(L.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(a.x=Math.floor(h/j.x),r.x=a.x*j.x,L.mapSize.x=a.x),r.y>h&&(a.y=Math.floor(h/j.y),r.y=a.y*j.y,L.mapSize.y=a.
y)),L.map===null||F===!0||V===!0){let Q=this.type!==3?{minFilter:On,magFilter:On}:{};L.map!==null&&L.map.dispose(),L.map=new Bn(r.x,r.y,Q),L.map.texture.
name=q.name+".shadowMap",L.camera.updateProjectionMatrix()}n.setRenderTarget(L.map),n.clear();let ee=L.getViewportCount();for(let Q=0;Q<ee;Q++){let W=L.
getViewport(Q);s.set(a.x*W.x,a.y*W.y,a.x*W.z,a.y*W.w),U.viewport(s),L.updateMatrices(q,Q),i=L.getFrustum(),M(S,T,L.camera,q,this.type)}L.isPointLightShadow!==
!0&&this.type===3&&x(L,T),L.needsUpdate=!1}v=this.type,f.needsUpdate=!1,n.setRenderTarget(D,O,B)}}var gx={[g1]:1,[x1]:6,[M1]:7,[y1]:5,[v1]:0,[hd]:2,[b1]:4,
[_1]:3};function vx(n,e){let t=new function(){let w=!1,G=new gt,Z=null,oe=new gt(0,0,0,0);return{setMask:function(Y){Z===Y||w||(n.colorMask(Y,Y,Y,Y),Z=
Y)},setLocked:function(Y){w=Y},setClear:function(Y,le,se,ce,Ae){Ae===!0&&(Y*=ce,le*=ce,se*=ce),G.set(Y,le,se,ce),oe.equals(G)===!1&&(n.clearColor(Y,le,
se,ce),oe.copy(G))},reset:function(){w=!1,Z=null,oe.set(-1,0,0,0)}}},i=new function(){let w=!1,G=!1,Z=null,oe=null,Y=null;return{setReversed:function(le){
if(G!==le){let se=e.get("EXT_clip_control");G?se.clipControlEXT(se.LOWER_LEFT_EXT,se.ZERO_TO_ONE_EXT):se.clipControlEXT(se.LOWER_LEFT_EXT,se.NEGATIVE_ONE_TO_ONE_EXT);
let ce=Y;Y=null,this.setClear(ce)}G=le},getReversed:function(){return G},setTest:function(le){le?de(n.DEPTH_TEST):he(n.DEPTH_TEST)},setMask:function(le){
Z===le||w||(n.depthMask(le),Z=le)},setFunc:function(le){if(G&&(le=gx[le]),oe!==le){switch(le){case 0:n.depthFunc(n.NEVER);break;case 1:n.depthFunc(n.ALWAYS);
break;case 2:n.depthFunc(n.LESS);break;case 3:default:n.depthFunc(n.LEQUAL);break;case 4:n.depthFunc(n.EQUAL);break;case 5:n.depthFunc(n.GEQUAL);break;case 6:
n.depthFunc(n.GREATER);break;case 7:n.depthFunc(n.NOTEQUAL)}oe=le}},setLocked:function(le){w=le},setClear:function(le){Y!==le&&(G&&(le=1-le),n.clearDepth(
le),Y=le)},reset:function(){w=!1,Z=null,oe=null,Y=null,G=!1}}},r=new function(){let w=!1,G=null,Z=null,oe=null,Y=null,le=null,se=null,ce=null,Ae=null;
return{setTest:function(Ee){w||(Ee?de(n.STENCIL_TEST):he(n.STENCIL_TEST))},setMask:function(Ee){G===Ee||w||(n.stencilMask(Ee),G=Ee)},setFunc:function(Ee,De,Oe){
Z===Ee&&oe===De&&Y===Oe||(n.stencilFunc(Ee,De,Oe),Z=Ee,oe=De,Y=Oe)},setOp:function(Ee,De,Oe){le===Ee&&se===De&&ce===Oe||(n.stencilOp(Ee,De,Oe),le=Ee,se=
De,ce=Oe)},setLocked:function(Ee){w=Ee},setClear:function(Ee){Ae!==Ee&&(n.clearStencil(Ee),Ae=Ee)},reset:function(){w=!1,G=null,Z=null,oe=null,Y=null,
le=null,se=null,ce=null,Ae=null}}},a=new WeakMap,s=new WeakMap,o={},l={},c=new WeakMap,h=[],u=null,d=!1,p=null,m=null,g=null,f=null,v=null,x=null,y=null,
M=new _e(0,0,0),b=0,_=!1,S=null,T=null,D=null,O=null,B=null,U=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,V=0,H=n.getParameter(n.VERSION);
H.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(H)[1]),F=V>=1):H.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),F=V>=
2);let k=null,q={},L=n.getParameter(n.SCISSOR_BOX),j=n.getParameter(n.VIEWPORT),ee=new gt().fromArray(L),Q=new gt().fromArray(j);function W(w,G,Z,oe){
let Y=new Uint8Array(4),le=n.createTexture();n.bindTexture(w,le),n.texParameteri(w,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(w,n.TEXTURE_MAG_FILTER,
n.NEAREST);for(let se=0;se<Z;se++)w===n.TEXTURE_3D||w===n.TEXTURE_2D_ARRAY?n.texImage3D(G,0,n.RGBA,1,1,oe,0,n.RGBA,n.UNSIGNED_BYTE,Y):n.texImage2D(G+se,
0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Y);return le}let te={};function de(w){o[w]!==!0&&(n.enable(w),o[w]=!0)}function he(w){o[w]!==!1&&(n.disable(w),o[w]=
!1)}te[n.TEXTURE_2D]=W(n.TEXTURE_2D,n.TEXTURE_2D,1),te[n.TEXTURE_CUBE_MAP]=W(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),te[n.TEXTURE_2D_ARRAY]=
W(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),te[n.TEXTURE_3D]=W(n.TEXTURE_3D,n.TEXTURE_3D,1,1),t.setClear(0,0,0,1),i.setClear(1),r.setClear(0),de(n.DEPTH_TEST),
i.setFunc(3),P(!1),I(1),de(n.CULL_FACE),A(0);let R={[qr]:n.FUNC_ADD,[t1]:n.FUNC_SUBTRACT,[n1]:n.FUNC_REVERSE_SUBTRACT};R[103]=n.MIN,R[104]=n.MAX;let E={
[i1]:n.ZERO,[r1]:n.ONE,[a1]:n.SRC_COLOR,[Vh]:n.SRC_ALPHA,[u1]:n.SRC_ALPHA_SATURATE,[c1]:n.DST_COLOR,[o1]:n.DST_ALPHA,[s1]:n.ONE_MINUS_SRC_COLOR,[Hh]:n.
ONE_MINUS_SRC_ALPHA,[h1]:n.ONE_MINUS_DST_COLOR,[l1]:n.ONE_MINUS_DST_ALPHA,[d1]:n.CONSTANT_COLOR,[p1]:n.ONE_MINUS_CONSTANT_COLOR,[f1]:n.CONSTANT_ALPHA,
[m1]:n.ONE_MINUS_CONSTANT_ALPHA};function A(w,G,Z,oe,Y,le,se,ce,Ae,Ee){if(w!==0){if(d===!1&&(de(n.BLEND),d=!0),w===5)Y=Y||G,le=le||Z,se=se||oe,G===m&&
Y===v||(n.blendEquationSeparate(R[G],R[Y]),m=G,v=Y),Z===g&&oe===f&&le===x&&se===y||(n.blendFuncSeparate(E[Z],E[oe],E[le],E[se]),g=Z,f=oe,x=le,y=se),ce.
equals(M)!==!1&&Ae===b||(n.blendColor(ce.r,ce.g,ce.b,Ae),M.copy(ce),b=Ae),p=w,_=!1;else if(w!==p||Ee!==_){if(m===qr&&v===qr||(n.blendEquation(n.FUNC_ADD),
m=qr,v=qr),Ee)switch(w){case 1:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case 2:n.blendFunc(n.ONE,n.ONE);break;case 3:
n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case 4:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.
error("THREE.WebGLState: Invalid blending: ",w)}else switch(w){case 1:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);
break;case 2:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case 3:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case 4:n.blendFunc(n.ZERO,
n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",w)}g=null,f=null,x=null,y=null,M.set(0,0,0),b=0,p=w,_=Ee}}else d===!0&&
(he(n.BLEND),d=!1)}function P(w){S!==w&&(w?n.frontFace(n.CW):n.frontFace(n.CCW),S=w)}function I(w){w!==0?(de(n.CULL_FACE),w!==T&&(w===1?n.cullFace(n.BACK):
w===2?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):he(n.CULL_FACE),T=w}function N(w,G,Z){w?(de(n.POLYGON_OFFSET_FILL),O===G&&B===Z||(n.polygonOffset(
G,Z),O=G,B=Z)):he(n.POLYGON_OFFSET_FILL)}return{buffers:{color:t,depth:i,stencil:r},enable:de,disable:he,bindFramebuffer:function(w,G){return l[w]!==G&&
(n.bindFramebuffer(w,G),l[w]=G,w===n.DRAW_FRAMEBUFFER&&(l[n.FRAMEBUFFER]=G),w===n.FRAMEBUFFER&&(l[n.DRAW_FRAMEBUFFER]=G),!0)},drawBuffers:function(w,G){
let Z=h,oe=!1;if(w){Z=c.get(G),Z===void 0&&(Z=[],c.set(G,Z));let Y=w.textures;if(Z.length!==Y.length||Z[0]!==n.COLOR_ATTACHMENT0){for(let le=0,se=Y.length;le<
se;le++)Z[le]=n.COLOR_ATTACHMENT0+le;Z.length=Y.length,oe=!0}}else Z[0]!==n.BACK&&(Z[0]=n.BACK,oe=!0);oe&&n.drawBuffers(Z)},useProgram:function(w){return u!==
w&&(n.useProgram(w),u=w,!0)},setBlending:A,setMaterial:function(w,G){w.side===2?he(n.CULL_FACE):de(n.CULL_FACE);let Z=w.side===1;G&&(Z=!Z),P(Z),w.blending===
1&&w.transparent===!1?A(0):A(w.blending,w.blendEquation,w.blendSrc,w.blendDst,w.blendEquationAlpha,w.blendSrcAlpha,w.blendDstAlpha,w.blendColor,w.blendAlpha,
w.premultipliedAlpha),i.setFunc(w.depthFunc),i.setTest(w.depthTest),i.setMask(w.depthWrite),t.setMask(w.colorWrite);let oe=w.stencilWrite;r.setTest(oe),
oe&&(r.setMask(w.stencilWriteMask),r.setFunc(w.stencilFunc,w.stencilRef,w.stencilFuncMask),r.setOp(w.stencilFail,w.stencilZFail,w.stencilZPass)),N(w.polygonOffset,
w.polygonOffsetFactor,w.polygonOffsetUnits),w.alphaToCoverage===!0?de(n.SAMPLE_ALPHA_TO_COVERAGE):he(n.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:P,setCullFace:I,
setLineWidth:function(w){w!==D&&(F&&n.lineWidth(w),D=w)},setPolygonOffset:N,setScissorTest:function(w){w?de(n.SCISSOR_TEST):he(n.SCISSOR_TEST)},activeTexture:function(w){
w===void 0&&(w=n.TEXTURE0+U-1),k!==w&&(n.activeTexture(w),k=w)},bindTexture:function(w,G,Z){Z===void 0&&(Z=k===null?n.TEXTURE0+U-1:k);let oe=q[Z];oe===
void 0&&(oe={type:void 0,texture:void 0},q[Z]=oe),oe.type===w&&oe.texture===G||(k!==Z&&(n.activeTexture(Z),k=Z),n.bindTexture(w,G||te[w]),oe.type=w,oe.
texture=G)},unbindTexture:function(){let w=q[k];w!==void 0&&w.type!==void 0&&(n.bindTexture(w.type,null),w.type=void 0,w.texture=void 0)},compressedTexImage2D:function(){
try{n.compressedTexImage2D.apply(n,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},compressedTexImage3D:function(){try{n.compressedTexImage3D.
apply(n,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},texImage2D:function(){try{n.texImage2D.apply(n,arguments)}catch(w){console.error("T\
HREE.WebGLState:",w)}},texImage3D:function(){try{n.texImage3D.apply(n,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},updateUBOMapping:function(w,G){
let Z=s.get(G);Z===void 0&&(Z=new WeakMap,s.set(G,Z));let oe=Z.get(w);oe===void 0&&(oe=n.getUniformBlockIndex(G,w.name),Z.set(w,oe))},uniformBlockBinding:function(w,G){
let Z=s.get(G).get(w);a.get(G)!==Z&&(n.uniformBlockBinding(G,Z,w.__bindingPointIndex),a.set(G,Z))},texStorage2D:function(){try{n.texStorage2D.apply(n,
arguments)}catch(w){console.error("THREE.WebGLState:",w)}},texStorage3D:function(){try{n.texStorage3D.apply(n,arguments)}catch(w){console.error("THREE\
.WebGLState:",w)}},texSubImage2D:function(){try{n.texSubImage2D.apply(n,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},texSubImage3D:function(){
try{n.texSubImage3D.apply(n,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},compressedTexSubImage2D:function(){try{n.compressedTexSubImage2D.
apply(n,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},compressedTexSubImage3D:function(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(w){
console.error("THREE.WebGLState:",w)}},scissor:function(w){ee.equals(w)===!1&&(n.scissor(w.x,w.y,w.z,w.w),ee.copy(w))},viewport:function(w){Q.equals(w)===
!1&&(n.viewport(w.x,w.y,w.z,w.w),Q.copy(w))},reset:function(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),
n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(
n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),i.setReversed(!1),
n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),
n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.
bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,
n.canvas.height),o={},k=null,q={},l={},c=new WeakMap,h=[],u=null,d=!1,p=null,m=null,g=null,f=null,v=null,x=null,y=null,M=new _e(0,0,0),b=0,_=!1,S=null,
T=null,D=null,O=null,B=null,ee.set(0,0,n.canvas.width,n.canvas.height),Q.set(0,0,n.canvas.width,n.canvas.height),t.reset(),i.reset(),r.reset()}}}function Nf(n,e,t,i){
let r=(function(a){switch(a){case Ai:case $f:return{byteLength:1,components:1};case Ks:case Qf:case _r:return{byteLength:2,components:1};case dd:case pd:
return{byteLength:2,components:4};case Jr:case ud:case Ti:return{byteLength:4,components:1};case em:return{byteLength:4,components:3}}throw new Error(
`Unknown texture type ${a}.`)})(i);switch(t){case tm:case im:return n*e;case rm:return n*e*2;case fd:case md:return n*e/r.components*r.byteLength;case am:case gd:
return n*e*2/r.components*r.byteLength;case nm:return n*e*3/r.components*r.byteLength;case wi:case vd:return n*e*4/r.components*r.byteLength;case vl:case xl:
return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case yl:case Ml:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Yh:case Jh:return Math.max(n,16)*
Math.max(e,8)/4;case qh:case Zh:return Math.max(n,8)*Math.max(e,8)/2;case Kh:case $h:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Qh:case eu:
return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case tu:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case nu:return Math.floor((n+4)/5)*Math.floor(
(e+4)/5)*16;case iu:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case ru:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case au:return Math.floor(
(n+7)/8)*Math.floor((e+4)/5)*16;case su:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case ou:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case lu:
return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case cu:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case hu:return Math.floor((n+9)/10)*Math.
floor((e+7)/8)*16;case uu:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case du:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case pu:return Math.
floor((n+11)/12)*Math.floor((e+11)/12)*16;case _l:case fu:case mu:return Math.ceil(n/4)*Math.ceil(e/4)*16;case sm:case gu:return Math.ceil(n/4)*Math.ceil(
e/4)*8;case vu:case xu:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function xx(n,e,t,i,r,a,s){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator<"\
u"&&/OculusBrowser/g.test(navigator.userAgent),c=new ae,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).
getContext("2d")!==null}catch{}function m(R,E){return p?new OffscreenCanvas(R,E):wl("canvas")}function g(R,E,A){let P=1,I=he(R);if((I.width>A||I.height>
A)&&(P=A/Math.max(I.width,I.height)),P<1){if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||
typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let N=Math.floor(P*I.width),w=Math.floor(P*I.height);
u===void 0&&(u=m(N,w));let G=E?m(N,w):u;return G.width=N,G.height=w,G.getContext("2d").drawImage(R,0,0,N,w),console.warn("THREE.WebGLRenderer: Texture\
 has been resized from ("+I.width+"x"+I.height+") to ("+N+"x"+w+")."),G}return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is t\
oo big ("+I.width+"x"+I.height+")."),R}return R}function f(R){return R.generateMipmaps}function v(R){n.generateMipmap(R)}function x(R){return R.isWebGLCubeRenderTarget?
n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(R,E,A,P,I=!1){
if(R!==null){if(n[R]!==void 0)return n[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let N=E;if(E===
n.RED&&(A===n.FLOAT&&(N=n.R32F),A===n.HALF_FLOAT&&(N=n.R16F),A===n.UNSIGNED_BYTE&&(N=n.R8)),E===n.RED_INTEGER&&(A===n.UNSIGNED_BYTE&&(N=n.R8UI),A===n.
UNSIGNED_SHORT&&(N=n.R16UI),A===n.UNSIGNED_INT&&(N=n.R32UI),A===n.BYTE&&(N=n.R8I),A===n.SHORT&&(N=n.R16I),A===n.INT&&(N=n.R32I)),E===n.RG&&(A===n.FLOAT&&
(N=n.RG32F),A===n.HALF_FLOAT&&(N=n.RG16F),A===n.UNSIGNED_BYTE&&(N=n.RG8)),E===n.RG_INTEGER&&(A===n.UNSIGNED_BYTE&&(N=n.RG8UI),A===n.UNSIGNED_SHORT&&(N=
n.RG16UI),A===n.UNSIGNED_INT&&(N=n.RG32UI),A===n.BYTE&&(N=n.RG8I),A===n.SHORT&&(N=n.RG16I),A===n.INT&&(N=n.RG32I)),E===n.RGB_INTEGER&&(A===n.UNSIGNED_BYTE&&
(N=n.RGB8UI),A===n.UNSIGNED_SHORT&&(N=n.RGB16UI),A===n.UNSIGNED_INT&&(N=n.RGB32UI),A===n.BYTE&&(N=n.RGB8I),A===n.SHORT&&(N=n.RGB16I),A===n.INT&&(N=n.RGB32I)),
E===n.RGBA_INTEGER&&(A===n.UNSIGNED_BYTE&&(N=n.RGBA8UI),A===n.UNSIGNED_SHORT&&(N=n.RGBA16UI),A===n.UNSIGNED_INT&&(N=n.RGBA32UI),A===n.BYTE&&(N=n.RGBA8I),
A===n.SHORT&&(N=n.RGBA16I),A===n.INT&&(N=n.RGBA32I)),E===n.RGB&&A===n.UNSIGNED_INT_5_9_9_9_REV&&(N=n.RGB9_E5),E===n.RGBA){let w=I?Zl:ot.getTransfer(P);
A===n.FLOAT&&(N=n.RGBA32F),A===n.HALF_FLOAT&&(N=n.RGBA16F),A===n.UNSIGNED_BYTE&&(N=w===ft?n.SRGB8_ALPHA8:n.RGBA8),A===n.UNSIGNED_SHORT_4_4_4_4&&(N=n.RGBA4),
A===n.UNSIGNED_SHORT_5_5_5_1&&(N=n.RGB5_A1)}return N!==n.R16F&&N!==n.R32F&&N!==n.RG16F&&N!==n.RG32F&&N!==n.RGBA16F&&N!==n.RGBA32F||e.get("EXT_color_bu\
ffer_float"),N}function M(R,E){let A;return R?E===null||E===Jr||E===qa?A=n.DEPTH24_STENCIL8:E===Ti?A=n.DEPTH32F_STENCIL8:E===Ks&&(A=n.DEPTH24_STENCIL8,
console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Jr||E===qa?A=n.DEPTH_COMPONENT24:
E===Ti?A=n.DEPTH_COMPONENT32F:E===Ks&&(A=n.DEPTH_COMPONENT16),A}function b(R,E){return f(R)===!0||R.isFramebufferTexture&&R.minFilter!==On&&R.minFilter!==
ai?Math.log2(Math.max(E.width,E.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?E.mipmaps.
length:1}function _(R){let E=R.target;E.removeEventListener("dispose",_),(function(A){let P=i.get(A);if(P.__webglInit===void 0)return;let I=A.source,N=d.
get(I);if(N){let w=N[P.__cacheKey];w.usedTimes--,w.usedTimes===0&&T(A),Object.keys(N).length===0&&d.delete(I)}i.remove(A)})(E),E.isVideoTexture&&h.delete(
E)}function S(R){let E=R.target;E.removeEventListener("dispose",S),(function(A){let P=i.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),i.remove(A.
depthTexture)),A.isWebGLCubeRenderTarget)for(let N=0;N<6;N++){if(Array.isArray(P.__webglFramebuffer[N]))for(let w=0;w<P.__webglFramebuffer[N].length;w++)
n.deleteFramebuffer(P.__webglFramebuffer[N][w]);else n.deleteFramebuffer(P.__webglFramebuffer[N]);P.__webglDepthbuffer&&n.deleteRenderbuffer(P.__webglDepthbuffer[N])}else{
if(Array.isArray(P.__webglFramebuffer))for(let N=0;N<P.__webglFramebuffer.length;N++)n.deleteFramebuffer(P.__webglFramebuffer[N]);else n.deleteFramebuffer(
P.__webglFramebuffer);if(P.__webglDepthbuffer&&n.deleteRenderbuffer(P.__webglDepthbuffer),P.__webglMultisampledFramebuffer&&n.deleteFramebuffer(P.__webglMultisampledFramebuffer),
P.__webglColorRenderbuffer)for(let N=0;N<P.__webglColorRenderbuffer.length;N++)P.__webglColorRenderbuffer[N]&&n.deleteRenderbuffer(P.__webglColorRenderbuffer[N]);
P.__webglDepthRenderbuffer&&n.deleteRenderbuffer(P.__webglDepthRenderbuffer)}let I=A.textures;for(let N=0,w=I.length;N<w;N++){let G=i.get(I[N]);G.__webglTexture&&
(n.deleteTexture(G.__webglTexture),s.memory.textures--),i.remove(I[N])}i.remove(A)})(E)}function T(R){let E=i.get(R);n.deleteTexture(E.__webglTexture);
let A=R.source;delete d.get(A)[E.__cacheKey],s.memory.textures--}let D=0;function O(R,E){let A=i.get(R);if(R.isVideoTexture&&(function(P){let I=s.render.
frame;h.get(P)!==I&&(h.set(P,I),P.update())})(R),R.isRenderTargetTexture===!1&&R.version>0&&A.__version!==R.version){let P=R.image;if(P===null)console.
warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(P.complete!==!1)return void k(A,R,E);console.warn("THREE.WebGL\
Renderer: Texture marked for update but image is incomplete")}}t.bindTexture(n.TEXTURE_2D,A.__webglTexture,n.TEXTURE0+E)}let B={[mr]:n.REPEAT,[Js]:n.CLAMP_TO_EDGE,
[jh]:n.MIRRORED_REPEAT},U={[On]:n.NEAREST,[S1]:n.NEAREST_MIPMAP_NEAREST,[Fo]:n.NEAREST_MIPMAP_LINEAR,[ai]:n.LINEAR,[sh]:n.LINEAR_MIPMAP_NEAREST,[ka]:n.
LINEAR_MIPMAP_LINEAR},F={[T1]:n.NEVER,[I1]:n.ALWAYS,[w1]:n.LESS,[A1]:n.LEQUAL,[E1]:n.EQUAL,[P1]:n.GEQUAL,[C1]:n.GREATER,[R1]:n.NOTEQUAL};function V(R,E){
if(E.type!==Ti||e.has("OES_texture_float_linear")!==!1||E.magFilter!==ai&&E.magFilter!==sh&&E.magFilter!==Fo&&E.magFilter!==ka&&E.minFilter!==ai&&E.minFilter!==
sh&&E.minFilter!==Fo&&E.minFilter!==ka||console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_fl\
oat_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,B[E.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,B[E.wrapT]),R!==n.TEXTURE_3D&&
R!==n.TEXTURE_2D_ARRAY||n.texParameteri(R,n.TEXTURE_WRAP_R,B[E.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,U[E.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,
U[E.minFilter]),E.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,F[E.compareFunction])),
e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===On||E.minFilter!==Fo&&E.minFilter!==ka||E.type===Ti&&e.has("OES_texture_float_linear")===
!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let A=e.get("EXT_texture_filter_anisotropic");n.texParameterf(R,A.TEXTURE_MAX_ANISOTROPY_EXT,
Math.min(E.anisotropy,r.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function H(R,E){let A=!1;R.__webglInit===void 0&&(R.__webglInit=
!0,E.addEventListener("dispose",_));let P=E.source,I=d.get(P);I===void 0&&(I={},d.set(P,I));let N=(function(w){let G=[];return G.push(w.wrapS),G.push(
w.wrapT),G.push(w.wrapR||0),G.push(w.magFilter),G.push(w.minFilter),G.push(w.anisotropy),G.push(w.internalFormat),G.push(w.format),G.push(w.type),G.push(
w.generateMipmaps),G.push(w.premultiplyAlpha),G.push(w.flipY),G.push(w.unpackAlignment),G.push(w.colorSpace),G.join()})(E);if(N!==R.__cacheKey){I[N]===
void 0&&(I[N]={texture:n.createTexture(),usedTimes:0},s.memory.textures++,A=!0),I[N].usedTimes++;let w=I[R.__cacheKey];w!==void 0&&(I[R.__cacheKey].usedTimes--,
w.usedTimes===0&&T(E)),R.__cacheKey=N,R.__webglTexture=I[N].texture}return A}function k(R,E,A){let P=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&
(P=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(P=n.TEXTURE_3D);let I=H(R,E),N=E.source;t.bindTexture(P,R.__webglTexture,n.TEXTURE0+A);let w=i.get(N);if(N.
version!==w.__version||I===!0){t.activeTexture(n.TEXTURE0+A);let G=ot.getPrimaries(ot.workingColorSpace),Z=E.colorSpace===Ga?null:ot.getPrimaries(E.colorSpace),
oe=E.colorSpace===Ga||G===Z?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,
E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe);let Y=g(E.image,!1,r.maxTextureSize);
Y=de(E,Y);let le=a.convert(E.format,E.colorSpace),se=a.convert(E.type),ce,Ae=y(E.internalFormat,le,se,E.colorSpace,E.isVideoTexture);V(P,E);let Ee=E.mipmaps,
De=E.isVideoTexture!==!0,Oe=w.__version===void 0||I===!0,rt=N.dataReady,Qe=b(E,Y);if(E.isDepthTexture)Ae=M(E.format===Ya,E.type),Oe&&(De?t.texStorage2D(
n.TEXTURE_2D,1,Ae,Y.width,Y.height):t.texImage2D(n.TEXTURE_2D,0,Ae,Y.width,Y.height,0,le,se,null));else if(E.isDataTexture)if(Ee.length>0){De&&Oe&&t.texStorage2D(
n.TEXTURE_2D,Qe,Ae,Ee[0].width,Ee[0].height);for(let pe=0,Re=Ee.length;pe<Re;pe++)ce=Ee[pe],De?rt&&t.texSubImage2D(n.TEXTURE_2D,pe,0,0,ce.width,ce.height,
le,se,ce.data):t.texImage2D(n.TEXTURE_2D,pe,Ae,ce.width,ce.height,0,le,se,ce.data);E.generateMipmaps=!1}else De?(Oe&&t.texStorage2D(n.TEXTURE_2D,Qe,Ae,
Y.width,Y.height),rt&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Y.width,Y.height,le,se,Y.data)):t.texImage2D(n.TEXTURE_2D,0,Ae,Y.width,Y.height,0,le,se,Y.data);else if(E.
isCompressedTexture)if(E.isCompressedArrayTexture){De&&Oe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Qe,Ae,Ee[0].width,Ee[0].height,Y.depth);for(let pe=0,Re=Ee.
length;pe<Re;pe++)if(ce=Ee[pe],E.format!==wi)if(le!==null)if(De){if(rt)if(E.layerUpdates.size>0){let ke=Nf(ce.width,ce.height,E.format,E.type);for(let Ze of E.
layerUpdates){let be=ce.data.subarray(Ze*ke/ce.data.BYTES_PER_ELEMENT,(Ze+1)*ke/ce.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,
pe,0,0,Ze,ce.width,ce.height,1,le,be)}E.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,pe,0,0,0,ce.width,ce.height,Y.depth,le,ce.
data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,pe,Ae,ce.width,ce.height,Y.depth,0,ce.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt t\
o load unsupported compressed texture format in .uploadTexture()");else De?rt&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,pe,0,0,0,ce.width,ce.height,Y.depth,
le,se,ce.data):t.texImage3D(n.TEXTURE_2D_ARRAY,pe,Ae,ce.width,ce.height,Y.depth,0,le,se,ce.data)}else{De&&Oe&&t.texStorage2D(n.TEXTURE_2D,Qe,Ae,Ee[0].
width,Ee[0].height);for(let pe=0,Re=Ee.length;pe<Re;pe++)ce=Ee[pe],E.format!==wi?le!==null?De?rt&&t.compressedTexSubImage2D(n.TEXTURE_2D,pe,0,0,ce.width,
ce.height,le,ce.data):t.compressedTexImage2D(n.TEXTURE_2D,pe,Ae,ce.width,ce.height,0,ce.data):console.warn("THREE.WebGLRenderer: Attempt to load unsup\
ported compressed texture format in .uploadTexture()"):De?rt&&t.texSubImage2D(n.TEXTURE_2D,pe,0,0,ce.width,ce.height,le,se,ce.data):t.texImage2D(n.TEXTURE_2D,
pe,Ae,ce.width,ce.height,0,le,se,ce.data)}else if(E.isDataArrayTexture)if(De){if(Oe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Qe,Ae,Y.width,Y.height,Y.depth),
rt)if(E.layerUpdates.size>0){let pe=Nf(Y.width,Y.height,E.format,E.type);for(let Re of E.layerUpdates){let ke=Y.data.subarray(Re*pe/Y.data.BYTES_PER_ELEMENT,
(Re+1)*pe/Y.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Re,Y.width,Y.height,1,le,se,ke)}E.clearLayerUpdates()}else t.texSubImage3D(
n.TEXTURE_2D_ARRAY,0,0,0,0,Y.width,Y.height,Y.depth,le,se,Y.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ae,Y.width,Y.height,Y.depth,0,le,se,Y.data);else if(E.
isData3DTexture)De?(Oe&&t.texStorage3D(n.TEXTURE_3D,Qe,Ae,Y.width,Y.height,Y.depth),rt&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Y.width,Y.height,Y.depth,
le,se,Y.data)):t.texImage3D(n.TEXTURE_3D,0,Ae,Y.width,Y.height,Y.depth,0,le,se,Y.data);else if(E.isFramebufferTexture){if(Oe)if(De)t.texStorage2D(n.TEXTURE_2D,
Qe,Ae,Y.width,Y.height);else{let pe=Y.width,Re=Y.height;for(let ke=0;ke<Qe;ke++)t.texImage2D(n.TEXTURE_2D,ke,Ae,pe,Re,0,le,se,null),pe>>=1,Re>>=1}}else if(Ee.
length>0){if(De&&Oe){let pe=he(Ee[0]);t.texStorage2D(n.TEXTURE_2D,Qe,Ae,pe.width,pe.height)}for(let pe=0,Re=Ee.length;pe<Re;pe++)ce=Ee[pe],De?rt&&t.texSubImage2D(
n.TEXTURE_2D,pe,0,0,le,se,ce):t.texImage2D(n.TEXTURE_2D,pe,Ae,le,se,ce);E.generateMipmaps=!1}else if(De){if(Oe){let pe=he(Y);t.texStorage2D(n.TEXTURE_2D,
Qe,Ae,pe.width,pe.height)}rt&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,le,se,Y)}else t.texImage2D(n.TEXTURE_2D,0,Ae,le,se,Y);f(E)&&v(P),w.__version=N.version,
E.onUpdate&&E.onUpdate(E)}R.__version=E.version}function q(R,E,A,P,I,N){let w=a.convert(A.format,A.colorSpace),G=a.convert(A.type),Z=y(A.internalFormat,
w,G,A.colorSpace),oe=i.get(E),Y=i.get(A);if(Y.__renderTarget=E,!oe.__hasExternalTextures){let le=Math.max(1,E.width>>N),se=Math.max(1,E.height>>N);I===
n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY?t.texImage3D(I,N,Z,le,se,E.depth,0,w,G,null):t.texImage2D(I,N,Z,le,se,0,w,G,null)}t.bindFramebuffer(n.FRAMEBUFFER,
R),te(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,P,I,Y.__webglTexture,0,W(E)):(I===n.TEXTURE_2D||I>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&I<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&
n.framebufferTexture2D(n.FRAMEBUFFER,P,I,Y.__webglTexture,N),t.bindFramebuffer(n.FRAMEBUFFER,null)}function L(R,E,A){if(n.bindRenderbuffer(n.RENDERBUFFER,
R),E.depthBuffer){let P=E.depthTexture,I=P&&P.isDepthTexture?P.type:null,N=M(E.stencilBuffer,I),w=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,
G=W(E);te(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,G,N,E.width,E.height):A?n.renderbufferStorageMultisample(n.RENDERBUFFER,G,N,E.width,E.
height):n.renderbufferStorage(n.RENDERBUFFER,N,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,w,n.RENDERBUFFER,R)}else{let P=E.textures;for(let I=0;I<
P.length;I++){let N=P[I],w=a.convert(N.format,N.colorSpace),G=a.convert(N.type),Z=y(N.internalFormat,w,G,N.colorSpace),oe=W(E);A&&te(E)===!1?n.renderbufferStorageMultisample(
n.RENDERBUFFER,oe,Z,E.width,E.height):te(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,oe,Z,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,
Z,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function j(R){let E=i.get(R),A=R.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==
R.depthTexture){let P=R.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),P){let I=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,
P.removeEventListener("dispose",I)};P.addEventListener("dispose",I),E.__depthDisposeCallback=I}E.__boundDepthTexture=P}if(R.depthTexture&&!E.__autoAllocateDepthBuffer){
if(A)throw new Error("target.depthTexture not supported in Cube render targets");(function(P,I){if(I&&I.isWebGLCubeRenderTarget)throw new Error("Depth\
 Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,P),!I.depthTexture||!I.depthTexture.isDepthTexture)throw new Error(
"renderTarget.depthTexture must be an instance of THREE.DepthTexture");let N=i.get(I.depthTexture);N.__renderTarget=I,N.__webglTexture&&I.depthTexture.
image.width===I.width&&I.depthTexture.image.height===I.height||(I.depthTexture.image.width=I.width,I.depthTexture.image.height=I.height,I.depthTexture.
needsUpdate=!0),O(I.depthTexture,0);let w=N.__webglTexture,G=W(I);if(I.depthTexture.format===$s)te(I)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,
n.DEPTH_ATTACHMENT,n.TEXTURE_2D,w,0,G):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,w,0);else{if(I.depthTexture.format!==Ya)throw new Error(
"Unknown depthTexture format");te(I)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,w,0,G):n.framebufferTexture2D(
n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,w,0)}})(E.__webglFramebuffer,R)}else if(A){E.__webglDepthbuffer=[];for(let P=0;P<6;P++)if(t.bindFramebuffer(
n.FRAMEBUFFER,E.__webglFramebuffer[P]),E.__webglDepthbuffer[P]===void 0)E.__webglDepthbuffer[P]=n.createRenderbuffer(),L(E.__webglDepthbuffer[P],R,!1);else{
let I=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,N=E.__webglDepthbuffer[P];n.bindRenderbuffer(n.RENDERBUFFER,N),n.framebufferRenderbuffer(
n.FRAMEBUFFER,I,n.RENDERBUFFER,N)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.
createRenderbuffer(),L(E.__webglDepthbuffer,R,!1);else{let P=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,I=E.__webglDepthbuffer;n.bindRenderbuffer(
n.RENDERBUFFER,I),n.framebufferRenderbuffer(n.FRAMEBUFFER,P,n.RENDERBUFFER,I)}t.bindFramebuffer(n.FRAMEBUFFER,null)}let ee=[],Q=[];function W(R){return Math.
min(r.maxSamples,R.samples)}function te(R){let E=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==
!1}function de(R,E){let A=R.colorSpace,P=R.format,I=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||A!==br&&A!==Ga&&(ot.getTransfer(A)===
ft?P===wi&&I===Ai||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLT\
extures: Unsupported texture color space:",A)),E}function he(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||
R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=
R.width,c.height=R.height),c}this.allocateTextureUnit=function(){let R=D;return R>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+
" texture units while this GPU supports only "+r.maxTextures),D+=1,R},this.resetTextureUnits=function(){D=0},this.setTexture2D=O,this.setTexture2DArray=
function(R,E){let A=i.get(R);R.version>0&&A.__version!==R.version?k(A,R,E):t.bindTexture(n.TEXTURE_2D_ARRAY,A.__webglTexture,n.TEXTURE0+E)},this.setTexture3D=
function(R,E){let A=i.get(R);R.version>0&&A.__version!==R.version?k(A,R,E):t.bindTexture(n.TEXTURE_3D,A.__webglTexture,n.TEXTURE0+E)},this.setTextureCube=
function(R,E){let A=i.get(R);R.version>0&&A.__version!==R.version?(function(P,I,N){if(I.image.length!==6)return;let w=H(P,I),G=I.source;t.bindTexture(
n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+N);let Z=i.get(G);if(G.version!==Z.__version||w===!0){t.activeTexture(n.TEXTURE0+N);let oe=ot.getPrimaries(
ot.workingColorSpace),Y=I.colorSpace===Ga?null:ot.getPrimaries(I.colorSpace),le=I.colorSpace===Ga||oe===Y?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(
n.UNPACK_FLIP_Y_WEBGL,I.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,I.unpackAlignment),
n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,le);let se=I.isCompressedTexture||I.image[0].isCompressedTexture,ce=I.image[0]&&I.image[0].isDataTexture,
Ae=[];for(let be=0;be<6;be++)Ae[be]=se||ce?ce?I.image[be].image:I.image[be]:g(I.image[be],!0,r.maxCubemapSize),Ae[be]=de(I,Ae[be]);let Ee=Ae[0],De=a.convert(
I.format,I.colorSpace),Oe=a.convert(I.type),rt=y(I.internalFormat,De,Oe,I.colorSpace),Qe=I.isVideoTexture!==!0,pe=Z.__version===void 0||w===!0,Re=G.dataReady,
ke,Ze=b(I,Ee);if(V(n.TEXTURE_CUBE_MAP,I),se){Qe&&pe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ze,rt,Ee.width,Ee.height);for(let be=0;be<6;be++){ke=Ae[be].mipmaps;
for(let Ne=0;Ne<ke.length;Ne++){let ve=ke[Ne];I.format!==wi?De!==null?Qe?Re&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ne,0,0,ve.width,
ve.height,De,ve.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ne,rt,ve.width,ve.height,0,ve.data):console.warn("THREE.WebGLRenderer: A\
ttempt to load unsupported compressed texture format in .setTextureCube()"):Qe?Re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ne,0,0,ve.width,ve.
height,De,Oe,ve.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ne,rt,ve.width,ve.height,0,De,Oe,ve.data)}}}else{if(ke=I.mipmaps,Qe&&pe){ke.length>
0&&Ze++;let be=he(Ae[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ze,rt,be.width,be.height)}for(let be=0;be<6;be++)if(ce){Qe?Re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+
be,0,0,0,Ae[be].width,Ae[be].height,De,Oe,Ae[be].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,rt,Ae[be].width,Ae[be].height,0,De,Oe,Ae[be].data);
for(let Ne=0;Ne<ke.length;Ne++){let ve=ke[Ne].image[be].image;Qe?Re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ne+1,0,0,ve.width,ve.height,De,Oe,
ve.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ne+1,rt,ve.width,ve.height,0,De,Oe,ve.data)}}else{Qe?Re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+
be,0,0,0,De,Oe,Ae[be]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,rt,De,Oe,Ae[be]);for(let Ne=0;Ne<ke.length;Ne++){let ve=ke[Ne];Qe?Re&&t.texSubImage2D(
n.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ne+1,0,0,De,Oe,ve.image[be]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ne+1,rt,De,Oe,ve.image[be])}}}f(I)&&v(n.TEXTURE_CUBE_MAP),
Z.__version=G.version,I.onUpdate&&I.onUpdate(I)}P.__version=I.version})(A,R,E):t.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+E)},this.rebindTextures=
function(R,E,A){let P=i.get(R);E!==void 0&&q(P.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),A!==void 0&&j(R)},this.setupRenderTarget=
function(R){let E=R.texture,A=i.get(R),P=i.get(E);R.addEventListener("dispose",S);let I=R.textures,N=R.isWebGLCubeRenderTarget===!0,w=I.length>1;if(w||
(P.__webglTexture===void 0&&(P.__webglTexture=n.createTexture()),P.__version=E.version,s.memory.textures++),N){A.__webglFramebuffer=[];for(let G=0;G<6;G++)
if(E.mipmaps&&E.mipmaps.length>0){A.__webglFramebuffer[G]=[];for(let Z=0;Z<E.mipmaps.length;Z++)A.__webglFramebuffer[G][Z]=n.createFramebuffer()}else A.
__webglFramebuffer[G]=n.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){A.__webglFramebuffer=[];for(let G=0;G<E.mipmaps.length;G++)A.__webglFramebuffer[G]=
n.createFramebuffer()}else A.__webglFramebuffer=n.createFramebuffer();if(w)for(let G=0,Z=I.length;G<Z;G++){let oe=i.get(I[G]);oe.__webglTexture===void 0&&
(oe.__webglTexture=n.createTexture(),s.memory.textures++)}if(R.samples>0&&te(R)===!1){A.__webglMultisampledFramebuffer=n.createFramebuffer(),A.__webglColorRenderbuffer=
[],t.bindFramebuffer(n.FRAMEBUFFER,A.__webglMultisampledFramebuffer);for(let G=0;G<I.length;G++){let Z=I[G];A.__webglColorRenderbuffer[G]=n.createRenderbuffer(),
n.bindRenderbuffer(n.RENDERBUFFER,A.__webglColorRenderbuffer[G]);let oe=a.convert(Z.format,Z.colorSpace),Y=a.convert(Z.type),le=y(Z.internalFormat,oe,
Y,Z.colorSpace,R.isXRRenderTarget===!0),se=W(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,se,le,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,
n.COLOR_ATTACHMENT0+G,n.RENDERBUFFER,A.__webglColorRenderbuffer[G])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(A.__webglDepthRenderbuffer=
n.createRenderbuffer(),L(A.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(N){t.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture),
V(n.TEXTURE_CUBE_MAP,E);for(let G=0;G<6;G++)if(E.mipmaps&&E.mipmaps.length>0)for(let Z=0;Z<E.mipmaps.length;Z++)q(A.__webglFramebuffer[G][Z],R,E,n.COLOR_ATTACHMENT0,
n.TEXTURE_CUBE_MAP_POSITIVE_X+G,Z);else q(A.__webglFramebuffer[G],R,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+G,0);f(E)&&v(n.TEXTURE_CUBE_MAP),
t.unbindTexture()}else if(w){for(let G=0,Z=I.length;G<Z;G++){let oe=I[G],Y=i.get(oe);t.bindTexture(n.TEXTURE_2D,Y.__webglTexture),V(n.TEXTURE_2D,oe),q(
A.__webglFramebuffer,R,oe,n.COLOR_ATTACHMENT0+G,n.TEXTURE_2D,0),f(oe)&&v(n.TEXTURE_2D)}t.unbindTexture()}else{let G=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||
R.isWebGLArrayRenderTarget)&&(G=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(G,P.__webglTexture),V(G,E),E.mipmaps&&E.mipmaps.
length>0)for(let Z=0;Z<E.mipmaps.length;Z++)q(A.__webglFramebuffer[Z],R,E,n.COLOR_ATTACHMENT0,G,Z);else q(A.__webglFramebuffer,R,E,n.COLOR_ATTACHMENT0,
G,0);f(E)&&v(G),t.unbindTexture()}R.depthBuffer&&j(R)},this.updateRenderTargetMipmap=function(R){let E=R.textures;for(let A=0,P=E.length;A<P;A++){let I=E[A];
if(f(I)){let N=x(R),w=i.get(I).__webglTexture;t.bindTexture(N,w),v(N),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(R){if(R.samples>
0){if(te(R)===!1){let E=R.textures,A=R.width,P=R.height,I=n.COLOR_BUFFER_BIT,N=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,w=i.get(R),
G=E.length>1;if(G)for(let Z=0;Z<E.length;Z++)t.bindFramebuffer(n.FRAMEBUFFER,w.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,
n.COLOR_ATTACHMENT0+Z,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+
Z,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,w.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,w.__webglFramebuffer);
for(let Z=0;Z<E.length;Z++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(I|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(I|=n.STENCIL_BUFFER_BIT)),
G){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,w.__webglColorRenderbuffer[Z]);let oe=i.get(E[Z]).__webglTexture;n.
framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,oe,0)}n.blitFramebuffer(0,0,A,P,0,0,A,P,I,n.NEAREST),l===!0&&(ee.length=0,Q.length=
0,ee.push(n.COLOR_ATTACHMENT0+Z),R.depthBuffer&&R.resolveDepthBuffer===!1&&(ee.push(N),Q.push(N),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Q)),n.invalidateFramebuffer(
n.READ_FRAMEBUFFER,ee))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),G)for(let Z=0;Z<E.length;Z++){t.bindFramebuffer(
n.FRAMEBUFFER,w.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Z,n.RENDERBUFFER,w.__webglColorRenderbuffer[Z]);
let oe=i.get(E[Z]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+
Z,n.TEXTURE_2D,oe,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,w.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){let E=R.
stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}},this.setupDepthRenderbuffer=j,this.setupFrameBufferTexture=
q,this.useMultisampledRTT=te}function yx(n,e){return{convert:function(t,i=""){let r,a=ot.getTransfer(i);if(t===Ai)return n.UNSIGNED_BYTE;if(t===dd)return n.
UNSIGNED_SHORT_4_4_4_4;if(t===pd)return n.UNSIGNED_SHORT_5_5_5_1;if(t===em)return n.UNSIGNED_INT_5_9_9_9_REV;if(t===$f)return n.BYTE;if(t===Qf)return n.
SHORT;if(t===Ks)return n.UNSIGNED_SHORT;if(t===ud)return n.INT;if(t===Jr)return n.UNSIGNED_INT;if(t===Ti)return n.FLOAT;if(t===_r)return n.HALF_FLOAT;
if(t===tm)return n.ALPHA;if(t===nm)return n.RGB;if(t===wi)return n.RGBA;if(t===im)return n.LUMINANCE;if(t===rm)return n.LUMINANCE_ALPHA;if(t===$s)return n.
DEPTH_COMPONENT;if(t===Ya)return n.DEPTH_STENCIL;if(t===fd)return n.RED;if(t===md)return n.RED_INTEGER;if(t===am)return n.RG;if(t===gd)return n.RG_INTEGER;
if(t===vd)return n.RGBA_INTEGER;if(t===vl||t===xl||t===yl||t===Ml)if(a===ft){if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r===null)return null;if(t===
vl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===xl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===yl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;
if(t===Ml)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(r=e.get("WEBGL_compressed_texture_s3tc"),r===null)return null;if(t===vl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;
if(t===xl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===yl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===Ml)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(t===
qh||t===Yh||t===Zh||t===Jh){if(r=e.get("WEBGL_compressed_texture_pvrtc"),r===null)return null;if(t===qh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===
Yh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===Zh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===Jh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(t===
Kh||t===$h||t===Qh){if(r=e.get("WEBGL_compressed_texture_etc"),r===null)return null;if(t===Kh||t===$h)return a===ft?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;
if(t===Qh)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}if(t===eu||t===tu||t===nu||t===iu||t===ru||t===au||t===su||t===
ou||t===lu||t===cu||t===hu||t===uu||t===du||t===pu){if(r=e.get("WEBGL_compressed_texture_astc"),r===null)return null;if(t===eu)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:
r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===tu)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===nu)return a===ft?r.
COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(t===iu)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;
if(t===ru)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===au)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:
r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===su)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===ou)return a===ft?r.
COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(t===lu)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;
if(t===cu)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===hu)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:
r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===uu)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===du)return a===
ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(t===pu)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}
if(t===_l||t===fu||t===mu){if(r=e.get("EXT_texture_compression_bptc"),r===null)return null;if(t===_l)return a===ft?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:
r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===fu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===mu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(t===
sm||t===gu||t===vu||t===xu){if(r=e.get("EXT_texture_compression_rgtc"),r===null)return null;if(t===_l)return r.COMPRESSED_RED_RGTC1_EXT;if(t===gu)return r.
COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===vu)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===xu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return t===
qa?n.UNSIGNED_INT_24_8:n[t]!==void 0?n[t]:null}}}var Uu=class extends xn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Mt=class extends tn{constructor(){
super(),this.isGroup=!0,this.type="Group"}},Mx={type:"move"},qs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){
return this._hand===null&&(this._hand=new Mt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),
this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Mt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this.
_targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this.
_targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Mt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=
!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C),this._grip}dispatchEvent(e){return this._targetRay!==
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
(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Mx)))}return o!==null&&(o.visible=r!==null),
l!==null&&(l.visible=a!==null),c!==null&&(c.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Mt;i.matrixAutoUpdate=
!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Nu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=
0,this.depthFar=0}init(e,t,i){if(this.texture===null){let r=new Tn;e.properties.get(r).__webglTexture=t.texture,t.depthNear==i.depthNear&&t.depthFar==
i.depthFar||(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].
viewport,i=new yn({vertexShader:`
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

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new xe(new tt(20,20),i)}return this.mesh}reset(){
this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ou=class extends gr{constructor(e,t){super();let i=this,r=null,a=1,s=null,o="\
local-floor",l=1,c=null,h=null,u=null,d=null,p=null,m=null,g=new Nu,f=t.getContextAttributes(),v=null,x=null,y=[],M=[],b=new ae,_=null,S=new xn;S.viewport=
new gt;let T=new xn;T.viewport=new gt;let D=[S,T],O=new Uu,B=null,U=null;function F(Q){let W=M.indexOf(Q.inputSource);if(W===-1)return;let te=y[W];te!==
void 0&&(te.update(Q.inputSource,Q.frame,c||s),te.dispatchEvent({type:Q.type,data:Q.inputSource}))}function V(){r.removeEventListener("select",F),r.removeEventListener(
"selectstart",F),r.removeEventListener("selectend",F),r.removeEventListener("squeeze",F),r.removeEventListener("squeezestart",F),r.removeEventListener(
"squeezeend",F),r.removeEventListener("end",V),r.removeEventListener("inputsourceschange",H);for(let Q=0;Q<y.length;Q++){let W=M[Q];W!==null&&(M[Q]=null,
y[Q].disconnect(W))}B=null,U=null,g.reset(),e.setRenderTarget(v),p=null,d=null,u=null,r=null,x=null,ee.stop(),i.isPresenting=!1,e.setPixelRatio(_),e.setSize(
b.width,b.height,!1),i.dispatchEvent({type:"sessionend"})}function H(Q){for(let W=0;W<Q.removed.length;W++){let te=Q.removed[W],de=M.indexOf(te);de>=0&&
(M[de]=null,y[de].disconnect(te))}for(let W=0;W<Q.added.length;W++){let te=Q.added[W],de=M.indexOf(te);if(de===-1){for(let R=0;R<y.length;R++){if(R>=M.
length){M.push(te),de=R;break}if(M[R]===null){M[R]=te,de=R;break}}if(de===-1)break}let he=y[de];he&&he.connect(te)}}this.cameraAutoUpdate=!0,this.enabled=
!1,this.isPresenting=!1,this.getController=function(Q){let W=y[Q];return W===void 0&&(W=new qs,y[Q]=W),W.getTargetRaySpace()},this.getControllerGrip=function(Q){
let W=y[Q];return W===void 0&&(W=new qs,y[Q]=W),W.getGripSpace()},this.getHand=function(Q){let W=y[Q];return W===void 0&&(W=new qs,y[Q]=W),W.getHandSpace()},
this.setFramebufferScaleFactor=function(Q){a=Q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting\
.")},this.setReferenceSpaceType=function(Q){o=Q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presen\
ting.")},this.getReferenceSpace=function(){return c||s},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return d!==null?d:p},this.
getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(Q){if(r=Q,r!==null){
if(v=e.getRenderTarget(),r.addEventListener("select",F),r.addEventListener("selectstart",F),r.addEventListener("selectend",F),r.addEventListener("sque\
eze",F),r.addEventListener("squeezestart",F),r.addEventListener("squeezeend",F),r.addEventListener("end",V),r.addEventListener("inputsourceschange",H),
f.xrCompatible!==!0&&await t.makeXRCompatible(),_=e.getPixelRatio(),e.getSize(b),r.renderState.layers===void 0){let W={antialias:f.antialias,alpha:!0,
depth:f.depth,stencil:f.stencil,framebufferScaleFactor:a};p=new XRWebGLLayer(r,t,W),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.
framebufferWidth,p.framebufferHeight,!1),x=new Bn(p.framebufferWidth,p.framebufferHeight,{format:wi,type:Ai,colorSpace:e.outputColorSpace,stencilBuffer:f.
stencil})}else{let W=null,te=null,de=null;f.depth&&(de=f.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,W=f.stencil?Ya:$s,te=f.stencil?qa:Jr);let he={
colorFormat:t.RGBA8,depthFormat:de,scaleFactor:a};u=new XRWebGLBinding(r,t),d=u.createProjectionLayer(he),r.updateRenderState({layers:[d]}),e.setPixelRatio(
1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new Bn(d.textureWidth,d.textureHeight,{format:wi,type:Ai,depthTexture:new zl(d.textureWidth,d.textureHeight,
te,void 0,void 0,void 0,void 0,void 0,void 0,W),stencilBuffer:f.stencil,colorSpace:e.outputColorSpace,samples:f.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===
!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,s=await r.requestReferenceSpace(o),ee.setContext(r),ee.start(),i.isPresenting=!0,i.dispatchEvent(
{type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};
let k=new C,q=new C;function L(Q,W){W===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(W.matrixWorld,Q.matrix),Q.matrixWorldInverse.
copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(r===null)return;let W=Q.near,te=Q.far;g.texture!==null&&(g.depthNear>0&&(W=g.depthNear),
g.depthFar>0&&(te=g.depthFar)),O.near=T.near=S.near=W,O.far=T.far=S.far=te,B===O.near&&U===O.far||(r.updateRenderState({depthNear:O.near,depthFar:O.far}),
B=O.near,U=O.far),S.layers.mask=2|Q.layers.mask,T.layers.mask=4|Q.layers.mask,O.layers.mask=S.layers.mask|T.layers.mask;let de=Q.parent,he=O.cameras;L(
O,de);for(let R=0;R<he.length;R++)L(he[R],de);he.length===2?(function(R,E,A){k.setFromMatrixPosition(E.matrixWorld),q.setFromMatrixPosition(A.matrixWorld);
let P=k.distanceTo(q),I=E.projectionMatrix.elements,N=A.projectionMatrix.elements,w=I[14]/(I[10]-1),G=I[14]/(I[10]+1),Z=(I[9]+1)/I[5],oe=(I[9]-1)/I[5],
Y=(I[8]-1)/I[0],le=(N[8]+1)/N[0],se=w*Y,ce=w*le,Ae=P/(-Y+le),Ee=Ae*-Y;if(E.matrixWorld.decompose(R.position,R.quaternion,R.scale),R.translateX(Ee),R.translateZ(
Ae),R.matrixWorld.compose(R.position,R.quaternion,R.scale),R.matrixWorldInverse.copy(R.matrixWorld).invert(),I[10]===-1)R.projectionMatrix.copy(E.projectionMatrix),
R.projectionMatrixInverse.copy(E.projectionMatrixInverse);else{let De=w+Ae,Oe=G+Ae,rt=se-Ee,Qe=ce+(P-Ee),pe=Z*G/Oe*De,Re=oe*G/Oe*De;R.projectionMatrix.
makePerspective(rt,Qe,pe,Re,De,Oe),R.projectionMatrixInverse.copy(R.projectionMatrix).invert()}})(O,S,T):O.projectionMatrix.copy(S.projectionMatrix),(function(R,E,A){
A===null?R.matrix.copy(E.matrixWorld):(R.matrix.copy(A.matrixWorld),R.matrix.invert(),R.matrix.multiply(E.matrixWorld)),R.matrix.decompose(R.position,
R.quaternion,R.scale),R.updateMatrixWorld(!0),R.projectionMatrix.copy(E.projectionMatrix),R.projectionMatrixInverse.copy(E.projectionMatrixInverse),R.
isPerspectiveCamera&&(R.fov=2*_u*Math.atan(1/R.projectionMatrix.elements[5]),R.zoom=1)})(Q,O,de)},this.getCamera=function(){return O},this.getFoveation=
function(){if(d!==null||p!==null)return l},this.setFoveation=function(Q){l=Q,d!==null&&(d.fixedFoveation=Q),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=
Q)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(O)};let j=null,ee=new pm;ee.setAnimationLoop(
(function(Q,W){if(h=W.getViewerPose(c||s),m=W,h!==null){let te=h.views;p!==null&&(e.setRenderTargetFramebuffer(x,p.framebuffer),e.setRenderTarget(x));
let de=!1;te.length!==O.cameras.length&&(O.cameras.length=0,de=!0);for(let R=0;R<te.length;R++){let E=te[R],A=null;if(p!==null)A=p.getViewport(E);else{
let I=u.getViewSubImage(d,E);A=I.viewport,R===0&&(e.setRenderTargetTextures(x,I.colorTexture,d.ignoreDepthValues?void 0:I.depthStencilTexture),e.setRenderTarget(
x))}let P=D[R];P===void 0&&(P=new xn,P.layers.enable(R),P.viewport=new gt,D[R]=P),P.matrix.fromArray(E.transform.matrix),P.matrix.decompose(P.position,
P.quaternion,P.scale),P.projectionMatrix.fromArray(E.projectionMatrix),P.projectionMatrixInverse.copy(P.projectionMatrix).invert(),P.viewport.set(A.x,
A.y,A.width,A.height),R===0&&(O.matrix.copy(P.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),de===!0&&O.cameras.push(P)}let he=r.enabledFeatures;
if(he&&he.includes("depth-sensing")){let R=u.getDepthInformation(te[0]);R&&R.isValid&&R.texture&&g.init(e,R,r.renderState)}}for(let te=0;te<y.length;te++){
let de=M[te],he=y[te];de!==null&&he!==void 0&&he.update(de,W,c||s)}j&&j(Q,W),W.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:W}),m=null})),
this.setAnimationLoop=function(Q){j=Q},this.dispose=function(){}}},Wr=new Tt,_x=new Pe;function bx(n,e){function t(r,a){r.matrixAutoUpdate===!0&&r.updateMatrix(),
a.value.copy(r.matrix)}function i(r,a){r.opacity.value=a.opacity,a.color&&r.diffuse.value.copy(a.color),a.emissive&&r.emissive.value.copy(a.emissive).
multiplyScalar(a.emissiveIntensity),a.map&&(r.map.value=a.map,t(a.map,r.mapTransform)),a.alphaMap&&(r.alphaMap.value=a.alphaMap,t(a.alphaMap,r.alphaMapTransform)),
a.bumpMap&&(r.bumpMap.value=a.bumpMap,t(a.bumpMap,r.bumpMapTransform),r.bumpScale.value=a.bumpScale,a.side===1&&(r.bumpScale.value*=-1)),a.normalMap&&
(r.normalMap.value=a.normalMap,t(a.normalMap,r.normalMapTransform),r.normalScale.value.copy(a.normalScale),a.side===1&&r.normalScale.value.negate()),a.
displacementMap&&(r.displacementMap.value=a.displacementMap,t(a.displacementMap,r.displacementMapTransform),r.displacementScale.value=a.displacementScale,
r.displacementBias.value=a.displacementBias),a.emissiveMap&&(r.emissiveMap.value=a.emissiveMap,t(a.emissiveMap,r.emissiveMapTransform)),a.specularMap&&
(r.specularMap.value=a.specularMap,t(a.specularMap,r.specularMapTransform)),a.alphaTest>0&&(r.alphaTest.value=a.alphaTest);let s=e.get(a),o=s.envMap,l=s.
envMapRotation;o&&(r.envMap.value=o,Wr.copy(l),Wr.x*=-1,Wr.y*=-1,Wr.z*=-1,o.isCubeTexture&&o.isRenderTargetTexture===!1&&(Wr.y*=-1,Wr.z*=-1),r.envMapRotation.
value.setFromMatrix4(_x.makeRotationFromEuler(Wr)),r.flipEnvMap.value=o.isCubeTexture&&o.isRenderTargetTexture===!1?-1:1,r.reflectivity.value=a.reflectivity,
r.ior.value=a.ior,r.refractionRatio.value=a.refractionRatio),a.lightMap&&(r.lightMap.value=a.lightMap,r.lightMapIntensity.value=a.lightMapIntensity,t(
a.lightMap,r.lightMapTransform)),a.aoMap&&(r.aoMap.value=a.aoMap,r.aoMapIntensity.value=a.aoMapIntensity,t(a.aoMap,r.aoMapTransform))}return{refreshFogUniforms:function(r,a){
a.color.getRGB(r.fogColor.value,dm(n)),a.isFog?(r.fogNear.value=a.near,r.fogFar.value=a.far):a.isFogExp2&&(r.fogDensity.value=a.density)},refreshMaterialUniforms:function(r,a,s,o,l){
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
(r.color.value.copy(a.color),r.opacity.value=a.opacity):a.isShaderMaterial&&(a.uniformsNeedUpdate=!1)}}}function Sx(n,e,t,i){let r={},a={},s=[],o=n.getParameter(
n.MAX_UNIFORM_BUFFER_BINDINGS);function l(u,d,p,m){let g=u.value,f=d+"_"+p;if(m[f]===void 0)return m[f]=typeof g=="number"||typeof g=="boolean"?g:g.clone(),
!0;{let v=m[f];if(typeof g=="number"||typeof g=="boolean"){if(v!==g)return m[f]=g,!0}else if(v.equals(g)===!1)return v.copy(g),!0}return!1}function c(u){
let d={boundary:0,storage:0};return typeof u=="number"||typeof u=="boolean"?(d.boundary=4,d.storage=4):u.isVector2?(d.boundary=8,d.storage=8):u.isVector3||
u.isColor?(d.boundary=16,d.storage=12):u.isVector4?(d.boundary=16,d.storage=16):u.isMatrix3?(d.boundary=48,d.storage=48):u.isMatrix4?(d.boundary=64,d.
storage=64):u.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer:\
 Unsupported uniform value type.",u),d}function h(u){let d=u.target;d.removeEventListener("dispose",h);let p=s.indexOf(d.__bindingPointIndex);s.splice(
p,1),n.deleteBuffer(r[d.id]),delete r[d.id],delete a[d.id]}return{bind:function(u,d){let p=d.program;i.uniformBlockBinding(u,p)},update:function(u,d){
let p=r[u.id];p===void 0&&((function(f){let v=f.uniforms,x=0,y=16;for(let b=0,_=v.length;b<_;b++){let S=Array.isArray(v[b])?v[b]:[v[b]];for(let T=0,D=S.
length;T<D;T++){let O=S[T],B=Array.isArray(O.value)?O.value:[O.value];for(let U=0,F=B.length;U<F;U++){let V=c(B[U]),H=x%y,k=H%V.boundary,q=H+k;x+=k,q!==
0&&y-q<V.storage&&(x+=y-q),O.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=x,x+=V.storage}}}let M=x%y;M>0&&(x+=y-M),f.__size=
x,f.__cache={}})(u),p=(function(f){let v=(function(){for(let b=0;b<o;b++)if(s.indexOf(b)===-1)return s.push(b),b;return console.error("THREE.WebGLRend\
erer: Maximum number of simultaneously usable uniforms groups reached."),0})();f.__bindingPointIndex=v;let x=n.createBuffer(),y=f.__size,M=f.usage;return n.
bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,y,M),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,x),x})(u),r[u.
id]=p,u.addEventListener("dispose",h));let m=d.program;i.updateUBOMapping(u,m);let g=e.render.frame;a[u.id]!==g&&((function(f){let v=r[f.id],x=f.uniforms,
y=f.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let M=0,b=x.length;M<b;M++){let _=Array.isArray(x[M])?x[M]:[x[M]];for(let S=0,T=_.length;S<T;S++){let D=_[S];
if(l(D,M,S,y)===!0){let O=D.__offset,B=Array.isArray(D.value)?D.value:[D.value],U=0;for(let F=0;F<B.length;F++){let V=B[F],H=c(V);typeof V=="number"||
typeof V=="boolean"?(D.__data[0]=V,n.bufferSubData(n.UNIFORM_BUFFER,O+U,D.__data)):V.isMatrix3?(D.__data[0]=V.elements[0],D.__data[1]=V.elements[1],D.
__data[2]=V.elements[2],D.__data[3]=0,D.__data[4]=V.elements[3],D.__data[5]=V.elements[4],D.__data[6]=V.elements[5],D.__data[7]=0,D.__data[8]=V.elements[6],
D.__data[9]=V.elements[7],D.__data[10]=V.elements[8],D.__data[11]=0):(V.toArray(D.__data,U),U+=H.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(
n.UNIFORM_BUFFER,O,D.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)})(u),a[u.id]=g)},dispose:function(){for(let u in r)n.deleteBuffer(r[u]);s=[],r={},a=
{}}}}var Ll=class{constructor(e={}){let{canvas:t=L1(),context:i=null,depth:r=!0,stencil:a=!1,alpha:s=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,
powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e,p;if(this.isWebGLRenderer=!0,i!==null){if(typeof WebGLRenderingContext<
"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else
p=s;let m=new Uint32Array(4),g=new Int32Array(4),f=null,v=null,x=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=
!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.
_outputColorSpace=cn,this.toneMapping=0,this.toneMappingExposure=1;let M=this,b=!1,_=0,S=0,T=null,D=-1,O=null,B=new gt,U=new gt,F=null,V=new _e(0),H=0,
k=t.width,q=t.height,L=1,j=null,ee=null,Q=new gt(0,0,k,q),W=new gt(0,0,k,q),te=!1,de=new $a,he=!1,R=!1,E=new Pe,A=new Pe,P=new C,I=new gt,N={background:null,
fog:null,environment:null,overrideMaterial:null,isScene:!0},w=!1;function G(){return T===null?L:1}let Z,oe,Y,le,se,ce,Ae,Ee,De,Oe,rt,Qe,pe,Re,ke,Ze,be,
Ne,ve,Vt,ut,Ye,Ht,nn,J=i;function fn(z,$){return t.getContext(z,$)}try{let z={alpha:!0,depth:r,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,
powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontex\
tlost",Ma,!1),t.addEventListener("webglcontextrestored",sr,!1),t.addEventListener("webglcontextcreationerror",Cp,!1),J===null){let $="webgl2";if(J=fn(
$,z),J===null)throw fn($)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(z){
throw console.error("THREE.WebGLRenderer: "+z.message),z}function Li(){Z=new rv(J),Z.init(),Ye=new yx(J,Z),oe=new ev(J,Z,e,Ye),Y=new vx(J,Z),oe.reverseDepthBuffer&&
d&&Y.buffers.depth.setReversed(!0),le=new ov(J),se=new ox,ce=new xx(J,Z,Y,se,oe,Ye,le),Ae=new nv(M),Ee=new iv(M),De=new Z1(J),Ht=new $1(J,De),Oe=new av(
J,De,le,Ht),rt=new cv(J,Oe,De,le),ve=new lv(J,oe,ce),Ze=new tv(se),Qe=new sx(M,Ae,Ee,Z,oe,Ht,Ze),pe=new bx(M,se),Re=new cx,ke=new fx(Z),Ne=new K1(M,Ae,
Ee,Y,rt,p,l),be=new mx(M,rt,oe),nn=new Sx(J,le,oe,Y),Vt=new Q1(J,Z,le),ut=new sv(J,Z,le),le.programs=Qe.programs,M.capabilities=oe,M.extensions=Z,M.properties=
se,M.renderLists=Re,M.shadowMap=be,M.state=Y,M.info=le}Li();let Pt=new Ou(M,J);function Ma(z){z.preventDefault(),console.log("THREE.WebGLRenderer: Con\
text Lost."),b=!0}function sr(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let z=le.autoReset,$=be.enabled,re=be.autoUpdate,ue=be.needsUpdate,
ne=be.type;Li(),le.autoReset=z,be.enabled=$,be.autoUpdate=re,be.needsUpdate=ue,be.type=ne}function Cp(z){console.error("THREE.WebGLRenderer: A WebGL c\
ontext could not be created. Reason: ",z.statusMessage)}function Rp(z){let $=z.target;$.removeEventListener("dispose",Rp),(function(re){(function(ue){
let ne=se.get(ue).programs;ne!==void 0&&(ne.forEach((function(ge){Qe.releaseProgram(ge)})),ue.isShaderMaterial&&Qe.releaseShaderCache(ue))})(re),se.remove(
re)})($)}function Pp(z,$,re){z.transparent===!0&&z.side===2&&z.forceSinglePass===!1?(z.side=1,z.needsUpdate=!0,Bo(z,$,re),z.side=0,z.needsUpdate=!0,Bo(
z,$,re),z.side=2):Bo(z,$,re)}this.xr=Pt,this.getContext=function(){return J},this.getContextAttributes=function(){return J.getContextAttributes()},this.
forceContextLoss=function(){let z=Z.get("WEBGL_lose_context");z&&z.loseContext()},this.forceContextRestore=function(){let z=Z.get("WEBGL_lose_context");
z&&z.restoreContext()},this.getPixelRatio=function(){return L},this.setPixelRatio=function(z){z!==void 0&&(L=z,this.setSize(k,q,!1))},this.getSize=function(z){
return z.set(k,q)},this.setSize=function(z,$,re=!0){Pt.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting\
."):(k=z,q=$,t.width=Math.floor(z*L),t.height=Math.floor($*L),re===!0&&(t.style.width=z+"px",t.style.height=$+"px"),this.setViewport(0,0,z,$))},this.getDrawingBufferSize=
function(z){return z.set(k*L,q*L).floor()},this.setDrawingBufferSize=function(z,$,re){k=z,q=$,L=re,t.width=Math.floor(z*re),t.height=Math.floor($*re),
this.setViewport(0,0,z,$)},this.getCurrentViewport=function(z){return z.copy(B)},this.getViewport=function(z){return z.copy(Q)},this.setViewport=function(z,$,re,ue){
z.isVector4?Q.set(z.x,z.y,z.z,z.w):Q.set(z,$,re,ue),Y.viewport(B.copy(Q).multiplyScalar(L).round())},this.getScissor=function(z){return z.copy(W)},this.
setScissor=function(z,$,re,ue){z.isVector4?W.set(z.x,z.y,z.z,z.w):W.set(z,$,re,ue),Y.scissor(U.copy(W).multiplyScalar(L).round())},this.getScissorTest=
function(){return te},this.setScissorTest=function(z){Y.setScissorTest(te=z)},this.setOpaqueSort=function(z){j=z},this.setTransparentSort=function(z){
ee=z},this.getClearColor=function(z){return z.copy(Ne.getClearColor())},this.setClearColor=function(){Ne.setClearColor.apply(Ne,arguments)},this.getClearAlpha=
function(){return Ne.getClearAlpha()},this.setClearAlpha=function(){Ne.setClearAlpha.apply(Ne,arguments)},this.clear=function(z=!0,$=!0,re=!0){let ue=0;
if(z){let ne=!1;if(T!==null){let ge=T.texture.format;ne=ge===vd||ge===gd||ge===md}if(ne){let ge=T.texture.type,Ie=ge===Ai||ge===Jr||ge===Ks||ge===qa||
ge===dd||ge===pd,Ue=Ne.getClearColor(),Fe=Ne.getClearAlpha(),Je=Ue.r,Ke=Ue.g,Ge=Ue.b;Ie?(m[0]=Je,m[1]=Ke,m[2]=Ge,m[3]=Fe,J.clearBufferuiv(J.COLOR,0,m)):
(g[0]=Je,g[1]=Ke,g[2]=Ge,g[3]=Fe,J.clearBufferiv(J.COLOR,0,g))}else ue|=J.COLOR_BUFFER_BIT}$&&(ue|=J.DEPTH_BUFFER_BIT),re&&(ue|=J.STENCIL_BUFFER_BIT,this.
state.buffers.stencil.setMask(4294967295)),J.clear(ue)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},
this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ma,!1),t.removeEventListener("webg\
lcontextrestored",sr,!1),t.removeEventListener("webglcontextcreationerror",Cp,!1),Re.dispose(),ke.dispose(),se.dispose(),Ae.dispose(),Ee.dispose(),rt.
dispose(),Ht.dispose(),nn.dispose(),Qe.dispose(),Pt.dispose(),Pt.removeEventListener("sessionstart",Ip),Pt.removeEventListener("sessionend",zp),Or.stop()},
this.renderBufferDirect=function(z,$,re,ue,ne,ge){$===null&&($=N);let Ie=ne.isMesh&&ne.matrixWorld.determinant()<0,Ue=(function(st,mn,rn,et,qe){mn.isScene!==
!0&&(mn=N),ce.resetTextureUnits();let Qn=mn.fog,eh=et.isMeshStandardMaterial?mn.environment:null,Ls=T===null?M.outputColorSpace:T.isXRRenderTarget===!0?
T.texture.colorSpace:br,_a=(et.isMeshStandardMaterial?Ee:Ae).get(et.envMap||eh),th=et.vertexColors===!0&&!!rn.attributes.color&&rn.attributes.color.itemSize===
4,nh=!!rn.attributes.tangent&&(!!et.normalMap||et.anisotropy>0),ih=!!rn.morphAttributes.position,or=!!rn.morphAttributes.normal,Jg=!!rn.morphAttributes.
color,Bp=0;et.toneMapped&&(T!==null&&T.isXRRenderTarget!==!0||(Bp=M.toneMapping));let Fp=rn.morphAttributes.position||rn.morphAttributes.normal||rn.morphAttributes.
color,Kg=Fp!==void 0?Fp.length:0,at=se.get(et),$g=v.state.lights;if(he===!0&&(R===!0||st!==O)){let jn=st===O&&et.id===D;Ze.setState(et,st,jn)}let ei=!1;
et.version===at.__version?at.needsLights&&at.lightsStateVersion!==$g.state.version||at.outputColorSpace!==Ls||qe.isBatchedMesh&&at.batching===!1?ei=!0:
qe.isBatchedMesh||at.batching!==!0?qe.isBatchedMesh&&at.batchingColor===!0&&qe.colorTexture===null||qe.isBatchedMesh&&at.batchingColor===!1&&qe.colorTexture!==
null||qe.isInstancedMesh&&at.instancing===!1?ei=!0:qe.isInstancedMesh||at.instancing!==!0?qe.isSkinnedMesh&&at.skinning===!1?ei=!0:qe.isSkinnedMesh||at.
skinning!==!0?qe.isInstancedMesh&&at.instancingColor===!0&&qe.instanceColor===null||qe.isInstancedMesh&&at.instancingColor===!1&&qe.instanceColor!==null||
qe.isInstancedMesh&&at.instancingMorph===!0&&qe.morphTexture===null||qe.isInstancedMesh&&at.instancingMorph===!1&&qe.morphTexture!==null||at.envMap!==
_a||et.fog===!0&&at.fog!==Qn?ei=!0:at.numClippingPlanes===void 0||at.numClippingPlanes===Ze.numPlanes&&at.numIntersection===Ze.numIntersection?(at.vertexAlphas!==
th||at.vertexTangents!==nh||at.morphTargets!==ih||at.morphNormals!==or||at.morphColors!==Jg||at.toneMapping!==Bp||at.morphTargetsCount!==Kg)&&(ei=!0):
ei=!0:ei=!0:ei=!0:ei=!0:(ei=!0,at.__version=et.version);let Br=at.currentProgram;ei===!0&&(Br=Bo(et,mn,qe));let Gp=!1,Ds=!1,rh=!1,Gt=Br.getUniforms(),
lr=at.uniforms;if(Y.useProgram(Br.program)&&(Gp=!0,Ds=!0,rh=!0),et.id!==D&&(D=et.id,Ds=!0),Gp||O!==st){Y.buffers.depth.getReversed()?(E.copy(st.projectionMatrix),
(function(Fr){let wt=Fr.elements;wt[2]=.5*wt[2]+.5*wt[3],wt[6]=.5*wt[6]+.5*wt[7],wt[10]=.5*wt[10]+.5*wt[11],wt[14]=.5*wt[14]+.5*wt[15]})(E),(function(Fr){
let wt=Fr.elements;wt[11]===-1?(wt[10]=-wt[10]-1,wt[14]=-wt[14]):(wt[10]=-wt[10],wt[14]=1-wt[14])})(E),Gt.setValue(J,"projectionMatrix",E)):Gt.setValue(
J,"projectionMatrix",st.projectionMatrix),Gt.setValue(J,"viewMatrix",st.matrixWorldInverse);let jn=Gt.map.cameraPosition;jn!==void 0&&jn.setValue(J,P.
setFromMatrixPosition(st.matrixWorld)),oe.logarithmicDepthBuffer&&Gt.setValue(J,"logDepthBufFC",2/(Math.log(st.far+1)/Math.LN2)),(et.isMeshPhongMaterial||
et.isMeshToonMaterial||et.isMeshLambertMaterial||et.isMeshBasicMaterial||et.isMeshStandardMaterial||et.isShaderMaterial)&&Gt.setValue(J,"isOrthographi\
c",st.isOrthographicCamera===!0),O!==st&&(O=st,Ds=!0,rh=!0)}if(qe.isSkinnedMesh){Gt.setOptional(J,qe,"bindMatrix"),Gt.setOptional(J,qe,"bindMatrixInve\
rse");let jn=qe.skeleton;jn&&(jn.boneTexture===null&&jn.computeBoneTexture(),Gt.setValue(J,"boneTexture",jn.boneTexture,ce))}qe.isBatchedMesh&&(Gt.setOptional(
J,qe,"batchingTexture"),Gt.setValue(J,"batchingTexture",qe._matricesTexture,ce),Gt.setOptional(J,qe,"batchingIdTexture"),Gt.setValue(J,"batchingIdText\
ure",qe._indirectTexture,ce),Gt.setOptional(J,qe,"batchingColorTexture"),qe._colorsTexture!==null&&Gt.setValue(J,"batchingColorTexture",qe._colorsTexture,
ce));let ah=rn.morphAttributes;ah.position===void 0&&ah.normal===void 0&&ah.color===void 0||ve.update(qe,rn,Br),(Ds||at.receiveShadow!==qe.receiveShadow)&&
(at.receiveShadow=qe.receiveShadow,Gt.setValue(J,"receiveShadow",qe.receiveShadow)),et.isMeshGouraudMaterial&&et.envMap!==null&&(lr.envMap.value=_a,lr.
flipEnvMap.value=_a.isCubeTexture&&_a.isRenderTargetTexture===!1?-1:1),et.isMeshStandardMaterial&&et.envMap===null&&mn.environment!==null&&(lr.envMapIntensity.
value=mn.environmentIntensity),Ds&&(Gt.setValue(J,"toneMappingExposure",M.toneMappingExposure),at.needsLights&&(ti=rh,(_i=lr).ambientLightColor.needsUpdate=
ti,_i.lightProbe.needsUpdate=ti,_i.directionalLights.needsUpdate=ti,_i.directionalLightShadows.needsUpdate=ti,_i.pointLights.needsUpdate=ti,_i.pointLightShadows.
needsUpdate=ti,_i.spotLights.needsUpdate=ti,_i.spotLightShadows.needsUpdate=ti,_i.rectAreaLights.needsUpdate=ti,_i.hemisphereLights.needsUpdate=ti),Qn&&
et.fog===!0&&pe.refreshFogUniforms(lr,Qn),pe.refreshMaterialUniforms(lr,et,L,q,v.state.transmissionRenderTarget[st.id]),Xa.upload(J,Np(at),lr,ce));var _i,
ti;if(et.isShaderMaterial&&et.uniformsNeedUpdate===!0&&(Xa.upload(J,Np(at),lr,ce),et.uniformsNeedUpdate=!1),et.isSpriteMaterial&&Gt.setValue(J,"center",
qe.center),Gt.setValue(J,"modelViewMatrix",qe.modelViewMatrix),Gt.setValue(J,"normalMatrix",qe.normalMatrix),Gt.setValue(J,"modelMatrix",qe.matrixWorld),
et.isShaderMaterial||et.isRawShaderMaterial){let jn=et.uniformsGroups;for(let Fr=0,wt=jn.length;Fr<wt;Fr++){let kp=jn[Fr];nn.update(kp,Br),nn.bind(kp,
Br)}}return Br})(z,$,re,ue,ne);Y.setMaterial(ue,Ie);let Fe=re.index,Je=1;if(ue.wireframe===!0){if(Fe=Oe.getWireframeAttribute(re),Fe===void 0)return;Je=
2}let Ke=re.drawRange,Ge=re.attributes.position,nt=Ke.start*Je,Nt=(Ke.start+Ke.count)*Je;ge!==null&&(nt=Math.max(nt,ge.start*Je),Nt=Math.min(Nt,(ge.start+
ge.count)*Je)),Fe!==null?(nt=Math.max(nt,0),Nt=Math.min(Nt,Fe.count)):Ge!=null&&(nt=Math.max(nt,0),Nt=Math.min(Nt,Ge.count));let yt=Nt-nt;if(yt<0||yt===
1/0)return;let Jt;Ht.setup(ne,ue,Ue,re,Fe);let St=Vt;if(Fe!==null&&(Jt=De.get(Fe),St=ut,St.setIndex(Jt)),ne.isMesh)ue.wireframe===!0?(Y.setLineWidth(ue.
wireframeLinewidth*G()),St.setMode(J.LINES)):St.setMode(J.TRIANGLES);else if(ne.isLine){let st=ue.linewidth;st===void 0&&(st=1),Y.setLineWidth(st*G()),
ne.isLineSegments?St.setMode(J.LINES):ne.isLineLoop?St.setMode(J.LINE_LOOP):St.setMode(J.LINE_STRIP)}else ne.isPoints?St.setMode(J.POINTS):ne.isSprite&&
St.setMode(J.TRIANGLES);if(ne.isBatchedMesh)if(ne._multiDrawInstances!==null)St.renderMultiDrawInstances(ne._multiDrawStarts,ne._multiDrawCounts,ne._multiDrawCount,
ne._multiDrawInstances);else if(Z.get("WEBGL_multi_draw"))St.renderMultiDraw(ne._multiDrawStarts,ne._multiDrawCounts,ne._multiDrawCount);else{let st=ne.
_multiDrawStarts,mn=ne._multiDrawCounts,rn=ne._multiDrawCount,et=Fe?De.get(Fe).bytesPerElement:1,qe=se.get(ue).currentProgram.getUniforms();for(let Qn=0;Qn<
rn;Qn++)qe.setValue(J,"_gl_DrawID",Qn),St.render(st[Qn]/et,mn[Qn])}else if(ne.isInstancedMesh)St.renderInstances(nt,yt,ne.count);else if(re.isInstancedBufferGeometry){
let st=re._maxInstanceCount!==void 0?re._maxInstanceCount:1/0,mn=Math.min(re.instanceCount,st);St.renderInstances(nt,yt,mn)}else St.render(nt,yt)},this.
compile=function(z,$,re=null){re===null&&(re=z),v=ke.get(re),v.init($),y.push(v),re.traverseVisible((function(ne){ne.isLight&&ne.layers.test($.layers)&&
(v.pushLight(ne),ne.castShadow&&v.pushShadow(ne))})),z!==re&&z.traverseVisible((function(ne){ne.isLight&&ne.layers.test($.layers)&&(v.pushLight(ne),ne.
castShadow&&v.pushShadow(ne))})),v.setupLights();let ue=new Set;return z.traverse((function(ne){if(!(ne.isMesh||ne.isPoints||ne.isLine||ne.isSprite))return;
let ge=ne.material;if(ge)if(Array.isArray(ge))for(let Ie=0;Ie<ge.length;Ie++){let Ue=ge[Ie];Pp(Ue,re,ne),ue.add(Ue)}else Pp(ge,re,ne),ue.add(ge)})),y.
pop(),v=null,ue},this.compileAsync=function(z,$,re=null){let ue=this.compile(z,$,re);return new Promise((ne=>{function ge(){ue.forEach((function(Ie){se.
get(Ie).currentProgram.isReady()&&ue.delete(Ie)})),ue.size!==0?setTimeout(ge,10):ne(z)}Z.get("KHR_parallel_shader_compile")!==null?ge():setTimeout(ge,
10)}))};let $c=null;function Ip(){Or.stop()}function zp(){Or.start()}let Or=new pm;function Qc(z,$,re,ue){if(z.visible===!1)return;if(z.layers.test($.
layers)){if(z.isGroup)re=z.renderOrder;else if(z.isLOD)z.autoUpdate===!0&&z.update($);else if(z.isLight)v.pushLight(z),z.castShadow&&v.pushShadow(z);else if(z.
isSprite){if(!z.frustumCulled||de.intersectsSprite(z)){ue&&I.setFromMatrixPosition(z.matrixWorld).applyMatrix4(A);let ge=rt.update(z),Ie=z.material;Ie.
visible&&f.push(z,ge,Ie,re,I.z,null)}}else if((z.isMesh||z.isLine||z.isPoints)&&(!z.frustumCulled||de.intersectsObject(z))){let ge=rt.update(z),Ie=z.material;
if(ue&&(z.boundingSphere!==void 0?(z.boundingSphere===null&&z.computeBoundingSphere(),I.copy(z.boundingSphere.center)):(ge.boundingSphere===null&&ge.computeBoundingSphere(),
I.copy(ge.boundingSphere.center)),I.applyMatrix4(z.matrixWorld).applyMatrix4(A)),Array.isArray(Ie)){let Ue=ge.groups;for(let Fe=0,Je=Ue.length;Fe<Je;Fe++){
let Ke=Ue[Fe],Ge=Ie[Ke.materialIndex];Ge&&Ge.visible&&f.push(z,ge,Ge,re,I.z,Ke)}}else Ie.visible&&f.push(z,ge,Ie,re,I.z,null)}}let ne=z.children;for(let ge=0,
Ie=ne.length;ge<Ie;ge++)Qc(ne[ge],$,re,ue)}function Lp(z,$,re,ue){let ne=z.opaque,ge=z.transmissive,Ie=z.transparent;v.setupLightsView(re),he===!0&&Ze.
setGlobalState(M.clippingPlanes,re),ue&&Y.viewport(B.copy(ue)),ne.length>0&&Oo(ne,$,re),ge.length>0&&Oo(ge,$,re),Ie.length>0&&Oo(Ie,$,re),Y.buffers.depth.
setTest(!0),Y.buffers.depth.setMask(!0),Y.buffers.color.setMask(!0),Y.setPolygonOffset(!1)}function Dp(z,$,re,ue){if((re.isScene===!0?re.overrideMaterial:
null)!==null)return;v.state.transmissionRenderTarget[ue.id]===void 0&&(v.state.transmissionRenderTarget[ue.id]=new Bn(1,1,{generateMipmaps:!0,type:Z.has(
"EXT_color_buffer_half_float")||Z.has("EXT_color_buffer_float")?_r:Ai,minFilter:ka,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,
colorSpace:ot.workingColorSpace}));let ne=v.state.transmissionRenderTarget[ue.id],ge=ue.viewport||B;ne.setSize(ge.z,ge.w);let Ie=M.getRenderTarget();M.
setRenderTarget(ne),M.getClearColor(V),H=M.getClearAlpha(),H<1&&M.setClearColor(16777215,.5),M.clear(),w&&Ne.render(re);let Ue=M.toneMapping;M.toneMapping=
0;let Fe=ue.viewport;if(ue.viewport!==void 0&&(ue.viewport=void 0),v.setupLightsView(ue),he===!0&&Ze.setGlobalState(M.clippingPlanes,ue),Oo(z,re,ue),ce.
updateMultisampleRenderTarget(ne),ce.updateRenderTargetMipmap(ne),Z.has("WEBGL_multisampled_render_to_texture")===!1){let Je=!1;for(let Ke=0,Ge=$.length;Ke<
Ge;Ke++){let nt=$[Ke],Nt=nt.object,yt=nt.geometry,Jt=nt.material,St=nt.group;if(Jt.side===2&&Nt.layers.test(ue.layers)){let st=Jt.side;Jt.side=1,Jt.needsUpdate=
!0,Up(Nt,re,ue,yt,Jt,St),Jt.side=st,Jt.needsUpdate=!0,Je=!0}}Je===!0&&(ce.updateMultisampleRenderTarget(ne),ce.updateRenderTargetMipmap(ne))}M.setRenderTarget(
Ie),M.setClearColor(V,H),Fe!==void 0&&(ue.viewport=Fe),M.toneMapping=Ue}function Oo(z,$,re){let ue=$.isScene===!0?$.overrideMaterial:null;for(let ne=0,
ge=z.length;ne<ge;ne++){let Ie=z[ne],Ue=Ie.object,Fe=Ie.geometry,Je=ue===null?Ie.material:ue,Ke=Ie.group;Ue.layers.test(re.layers)&&Up(Ue,$,re,Fe,Je,Ke)}}
function Up(z,$,re,ue,ne,ge){z.onBeforeRender(M,$,re,ue,ne,ge),z.modelViewMatrix.multiplyMatrices(re.matrixWorldInverse,z.matrixWorld),z.normalMatrix.
getNormalMatrix(z.modelViewMatrix),ne.onBeforeRender(M,$,re,ue,z,ge),ne.transparent===!0&&ne.side===2&&ne.forceSinglePass===!1?(ne.side=1,ne.needsUpdate=
!0,M.renderBufferDirect(re,$,ue,ne,z,ge),ne.side=0,ne.needsUpdate=!0,M.renderBufferDirect(re,$,ue,ne,z,ge),ne.side=2):M.renderBufferDirect(re,$,ue,ne,
z,ge),z.onAfterRender(M,$,re,ue,ne,ge)}function Bo(z,$,re){$.isScene!==!0&&($=N);let ue=se.get(z),ne=v.state.lights,ge=v.state.shadowsArray,Ie=ne.state.
version,Ue=Qe.getParameters(z,ne.state,ge,$,re),Fe=Qe.getProgramCacheKey(Ue),Je=ue.programs;ue.environment=z.isMeshStandardMaterial?$.environment:null,
ue.fog=$.fog,ue.envMap=(z.isMeshStandardMaterial?Ee:Ae).get(z.envMap||ue.environment),ue.envMapRotation=ue.environment!==null&&z.envMap===null?$.environmentRotation:
z.envMapRotation,Je===void 0&&(z.addEventListener("dispose",Rp),Je=new Map,ue.programs=Je);let Ke=Je.get(Fe);if(Ke!==void 0){if(ue.currentProgram===Ke&&
ue.lightsStateVersion===Ie)return Op(z,Ue),Ke}else Ue.uniforms=Qe.getUniforms(z),z.onBeforeCompile(Ue,M),Ke=Qe.acquireProgram(Ue,Fe),Je.set(Fe,Ke),ue.
uniforms=Ue.uniforms;let Ge=ue.uniforms;return(z.isShaderMaterial||z.isRawShaderMaterial)&&z.clipping!==!0||(Ge.clippingPlanes=Ze.uniform),Op(z,Ue),ue.
needsLights=(function(nt){return nt.isMeshLambertMaterial||nt.isMeshToonMaterial||nt.isMeshPhongMaterial||nt.isMeshStandardMaterial||nt.isShadowMaterial||
nt.isShaderMaterial&&nt.lights===!0})(z),ue.lightsStateVersion=Ie,ue.needsLights&&(Ge.ambientLightColor.value=ne.state.ambient,Ge.lightProbe.value=ne.
state.probe,Ge.directionalLights.value=ne.state.directional,Ge.directionalLightShadows.value=ne.state.directionalShadow,Ge.spotLights.value=ne.state.spot,
Ge.spotLightShadows.value=ne.state.spotShadow,Ge.rectAreaLights.value=ne.state.rectArea,Ge.ltc_1.value=ne.state.rectAreaLTC1,Ge.ltc_2.value=ne.state.rectAreaLTC2,
Ge.pointLights.value=ne.state.point,Ge.pointLightShadows.value=ne.state.pointShadow,Ge.hemisphereLights.value=ne.state.hemi,Ge.directionalShadowMap.value=
ne.state.directionalShadowMap,Ge.directionalShadowMatrix.value=ne.state.directionalShadowMatrix,Ge.spotShadowMap.value=ne.state.spotShadowMap,Ge.spotLightMatrix.
value=ne.state.spotLightMatrix,Ge.spotLightMap.value=ne.state.spotLightMap,Ge.pointShadowMap.value=ne.state.pointShadowMap,Ge.pointShadowMatrix.value=
ne.state.pointShadowMatrix),ue.currentProgram=Ke,ue.uniformsList=null,Ke}function Np(z){if(z.uniformsList===null){let $=z.currentProgram.getUniforms();
z.uniformsList=Xa.seqWithValue($.seq,z.uniforms)}return z.uniformsList}function Op(z,$){let re=se.get(z);re.outputColorSpace=$.outputColorSpace,re.batching=
$.batching,re.batchingColor=$.batchingColor,re.instancing=$.instancing,re.instancingColor=$.instancingColor,re.instancingMorph=$.instancingMorph,re.skinning=
$.skinning,re.morphTargets=$.morphTargets,re.morphNormals=$.morphNormals,re.morphColors=$.morphColors,re.morphTargetsCount=$.morphTargetsCount,re.numClippingPlanes=
$.numClippingPlanes,re.numIntersection=$.numClipIntersection,re.vertexAlphas=$.vertexAlphas,re.vertexTangents=$.vertexTangents,re.toneMapping=$.toneMapping}
Or.setAnimationLoop((function(z){$c&&$c(z)})),typeof self<"u"&&Or.setContext(self),this.setAnimationLoop=function(z){$c=z,Pt.setAnimationLoop(z),z===null?
Or.stop():Or.start()},Pt.addEventListener("sessionstart",Ip),Pt.addEventListener("sessionend",zp),this.render=function(z,$){if($!==void 0&&$.isCamera!==
!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(b===!0)return;if(z.matrixWorldAutoUpdate===!0&&
z.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),Pt.enabled===!0&&Pt.isPresenting===!0&&(Pt.cameraAutoUpdate===
!0&&Pt.updateCamera($),$=Pt.getCamera()),z.isScene===!0&&z.onBeforeRender(M,z,$,T),v=ke.get(z,y.length),v.init($),y.push(v),A.multiplyMatrices($.projectionMatrix,
$.matrixWorldInverse),de.setFromProjectionMatrix(A),R=this.localClippingEnabled,he=Ze.init(this.clippingPlanes,R),f=Re.get(z,x.length),f.init(),x.push(
f),Pt.enabled===!0&&Pt.isPresenting===!0){let ge=M.xr.getDepthSensingMesh();ge!==null&&Qc(ge,$,-1/0,M.sortObjects)}Qc(z,$,0,M.sortObjects),f.finish(),
M.sortObjects===!0&&f.sort(j,ee),w=Pt.enabled===!1||Pt.isPresenting===!1||Pt.hasDepthSensing()===!1,w&&Ne.addToRenderList(f,z),this.info.render.frame++,
he===!0&&Ze.beginShadows();let re=v.state.shadowsArray;be.render(re,z,$),he===!0&&Ze.endShadows(),this.info.autoReset===!0&&this.info.reset();let ue=f.
opaque,ne=f.transmissive;if(v.setupLights(),$.isArrayCamera){let ge=$.cameras;if(ne.length>0)for(let Ie=0,Ue=ge.length;Ie<Ue;Ie++)Dp(ue,ne,z,ge[Ie]);w&&
Ne.render(z);for(let Ie=0,Ue=ge.length;Ie<Ue;Ie++){let Fe=ge[Ie];Lp(f,z,Fe,Fe.viewport)}}else ne.length>0&&Dp(ue,ne,z,$),w&&Ne.render(z),Lp(f,z,$);T!==
null&&(ce.updateMultisampleRenderTarget(T),ce.updateRenderTargetMipmap(T)),z.isScene===!0&&z.onAfterRender(M,z,$),Ht.resetDefaultState(),D=-1,O=null,y.
pop(),y.length>0?(v=y[y.length-1],he===!0&&Ze.setGlobalState(M.clippingPlanes,v.state.camera)):v=null,x.pop(),f=x.length>0?x[x.length-1]:null},this.getActiveCubeFace=
function(){return _},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(z,$,re){
se.get(z.texture).__webglTexture=$,se.get(z.depthTexture).__webglTexture=re;let ue=se.get(z);ue.__hasExternalTextures=!0,ue.__autoAllocateDepthBuffer=
re===void 0,ue.__autoAllocateDepthBuffer||Z.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture ex\
tension was disabled because an external texture was provided"),ue.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(z,$){let re=se.get(
z);re.__webglFramebuffer=$,re.__useDefaultFramebuffer=$===void 0},this.setRenderTarget=function(z,$=0,re=0){T=z,_=$,S=re;let ue=!0,ne=null,ge=!1,Ie=!1;
if(z){let Ue=se.get(z);if(Ue.__useDefaultFramebuffer!==void 0)Y.bindFramebuffer(J.FRAMEBUFFER,null),ue=!1;else if(Ue.__webglFramebuffer===void 0)ce.setupRenderTarget(
z);else if(Ue.__hasExternalTextures)ce.rebindTextures(z,se.get(z.texture).__webglTexture,se.get(z.depthTexture).__webglTexture);else if(z.depthBuffer){
let Ke=z.depthTexture;if(Ue.__boundDepthTexture!==Ke){if(Ke!==null&&se.has(Ke)&&(z.width!==Ke.image.width||z.height!==Ke.image.height))throw new Error(
"WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ce.setupDepthRenderbuffer(z)}}let Fe=z.texture;(Fe.isData3DTexture||
Fe.isDataArrayTexture||Fe.isCompressedArrayTexture)&&(Ie=!0);let Je=se.get(z).__webglFramebuffer;z.isWebGLCubeRenderTarget?(ne=Array.isArray(Je[$])?Je[$][re]:
Je[$],ge=!0):ne=z.samples>0&&ce.useMultisampledRTT(z)===!1?se.get(z).__webglMultisampledFramebuffer:Array.isArray(Je)?Je[re]:Je,B.copy(z.viewport),U.copy(
z.scissor),F=z.scissorTest}else B.copy(Q).multiplyScalar(L).floor(),U.copy(W).multiplyScalar(L).floor(),F=te;if(Y.bindFramebuffer(J.FRAMEBUFFER,ne)&&ue&&
Y.drawBuffers(z,ne),Y.viewport(B),Y.scissor(U),Y.setScissorTest(F),ge){let Ue=se.get(z.texture);J.framebufferTexture2D(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,
J.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ue.__webglTexture,re)}else if(Ie){let Ue=se.get(z.texture),Fe=$||0;J.framebufferTextureLayer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,
Ue.__webglTexture,re||0,Fe)}D=-1},this.readRenderTargetPixels=function(z,$,re,ue,ne,ge,Ie){if(!z||!z.isWebGLRenderTarget)return void console.error("TH\
REE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ue=se.get(z).__webglFramebuffer;if(z.isWebGLCubeRenderTarget&&
Ie!==void 0&&(Ue=Ue[Ie]),Ue){Y.bindFramebuffer(J.FRAMEBUFFER,Ue);try{let Fe=z.texture,Je=Fe.format,Ke=Fe.type;if(!oe.textureFormatReadable(Je))return void console.
error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(!oe.textureTypeReadable(Ke))return void console.
error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");$>=0&&$<=z.width-ue&&re>=
0&&re<=z.height-ne&&J.readPixels($,re,ue,ne,Ye.convert(Je),Ye.convert(Ke),ge)}finally{let Fe=T!==null?se.get(T).__webglFramebuffer:null;Y.bindFramebuffer(
J.FRAMEBUFFER,Fe)}}},this.readRenderTargetPixelsAsync=async function(z,$,re,ue,ne,ge,Ie){if(!z||!z.isWebGLRenderTarget)throw new Error("THREE.WebGLRen\
derer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ue=se.get(z).__webglFramebuffer;if(z.isWebGLCubeRenderTarget&&Ie!==void 0&&
(Ue=Ue[Ie]),Ue){let Fe=z.texture,Je=Fe.format,Ke=Fe.type;if(!oe.textureFormatReadable(Je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsA\
sync: renderTarget is not in RGBA or implementation defined format.");if(!oe.textureTypeReadable(Ke))throw new Error("THREE.WebGLRenderer.readRenderTa\
rgetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if($>=0&&$<=z.width-ue&&re>=0&&re<=z.height-ne){Y.bindFramebuffer(
J.FRAMEBUFFER,Ue);let Ge=J.createBuffer();J.bindBuffer(J.PIXEL_PACK_BUFFER,Ge),J.bufferData(J.PIXEL_PACK_BUFFER,ge.byteLength,J.STREAM_READ),J.readPixels(
$,re,ue,ne,Ye.convert(Je),Ye.convert(Ke),0);let nt=T!==null?se.get(T).__webglFramebuffer:null;Y.bindFramebuffer(J.FRAMEBUFFER,nt);let Nt=J.fenceSync(J.
SYNC_GPU_COMMANDS_COMPLETE,0);return J.flush(),await(function(yt,Jt,St){return new Promise((function(st,mn){setTimeout((function rn(){switch(yt.clientWaitSync(
Jt,yt.SYNC_FLUSH_COMMANDS_BIT,0)){case yt.WAIT_FAILED:mn();break;case yt.TIMEOUT_EXPIRED:setTimeout(rn,St);break;default:st()}}),St)}))})(J,Nt,4),J.bindBuffer(
J.PIXEL_PACK_BUFFER,Ge),J.getBufferSubData(J.PIXEL_PACK_BUFFER,0,ge),J.deleteBuffer(Ge),J.deleteSync(Nt),ge}throw new Error("THREE.WebGLRenderer.readR\
enderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(z,$=null,re=0){z.isTexture!==!0&&(js("WebGL\
Renderer: copyFramebufferToTexture function signature has changed."),$=arguments[0]||null,z=arguments[1]);let ue=Math.pow(2,-re),ne=Math.floor(z.image.
width*ue),ge=Math.floor(z.image.height*ue),Ie=$!==null?$.x:0,Ue=$!==null?$.y:0;ce.setTexture2D(z,0),J.copyTexSubImage2D(J.TEXTURE_2D,re,0,0,Ie,Ue,ne,ge),
Y.unbindTexture()},this.copyTextureToTexture=function(z,$,re=null,ue=null,ne=0){let ge,Ie,Ue,Fe,Je,Ke,Ge,nt,Nt;z.isTexture!==!0&&(js("WebGLRenderer: c\
opyTextureToTexture function signature has changed."),ue=arguments[0]||null,z=arguments[1],$=arguments[2],ne=arguments[3]||0,re=null);let yt=z.isCompressedTexture?
z.mipmaps[ne]:z.image;re!==null?(ge=re.max.x-re.min.x,Ie=re.max.y-re.min.y,Ue=re.isBox3?re.max.z-re.min.z:1,Fe=re.min.x,Je=re.min.y,Ke=re.isBox3?re.min.
z:0):(ge=yt.width,Ie=yt.height,Ue=yt.depth||1,Fe=0,Je=0,Ke=0),ue!==null?(Ge=ue.x,nt=ue.y,Nt=ue.z):(Ge=0,nt=0,Nt=0);let Jt=Ye.convert($.format),St=Ye.convert(
$.type),st;$.isData3DTexture?(ce.setTexture3D($,0),st=J.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(ce.setTexture2DArray($,0),st=J.TEXTURE_2D_ARRAY):
(ce.setTexture2D($,0),st=J.TEXTURE_2D),J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,$.flipY),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),
J.pixelStorei(J.UNPACK_ALIGNMENT,$.unpackAlignment);let mn=J.getParameter(J.UNPACK_ROW_LENGTH),rn=J.getParameter(J.UNPACK_IMAGE_HEIGHT),et=J.getParameter(
J.UNPACK_SKIP_PIXELS),qe=J.getParameter(J.UNPACK_SKIP_ROWS),Qn=J.getParameter(J.UNPACK_SKIP_IMAGES);J.pixelStorei(J.UNPACK_ROW_LENGTH,yt.width),J.pixelStorei(
J.UNPACK_IMAGE_HEIGHT,yt.height),J.pixelStorei(J.UNPACK_SKIP_PIXELS,Fe),J.pixelStorei(J.UNPACK_SKIP_ROWS,Je),J.pixelStorei(J.UNPACK_SKIP_IMAGES,Ke);let eh=z.
isDataArrayTexture||z.isData3DTexture,Ls=$.isDataArrayTexture||$.isData3DTexture;if(z.isRenderTargetTexture||z.isDepthTexture){let _a=se.get(z),th=se.
get($),nh=se.get(_a.__renderTarget),ih=se.get(th.__renderTarget);Y.bindFramebuffer(J.READ_FRAMEBUFFER,nh.__webglFramebuffer),Y.bindFramebuffer(J.DRAW_FRAMEBUFFER,
ih.__webglFramebuffer);for(let or=0;or<Ue;or++)eh&&J.framebufferTextureLayer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,se.get(z).__webglTexture,ne,Ke+or),
z.isDepthTexture?(Ls&&J.framebufferTextureLayer(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,se.get($).__webglTexture,ne,Nt+or),J.blitFramebuffer(Fe,Je,ge,Ie,
Ge,nt,ge,Ie,J.DEPTH_BUFFER_BIT,J.NEAREST)):Ls?J.copyTexSubImage3D(st,ne,Ge,nt,Nt+or,Fe,Je,ge,Ie):J.copyTexSubImage2D(st,ne,Ge,nt,Nt+or,Fe,Je,ge,Ie);Y.
bindFramebuffer(J.READ_FRAMEBUFFER,null),Y.bindFramebuffer(J.DRAW_FRAMEBUFFER,null)}else Ls?z.isDataTexture||z.isData3DTexture?J.texSubImage3D(st,ne,Ge,
nt,Nt,ge,Ie,Ue,Jt,St,yt.data):$.isCompressedArrayTexture?J.compressedTexSubImage3D(st,ne,Ge,nt,Nt,ge,Ie,Ue,Jt,yt.data):J.texSubImage3D(st,ne,Ge,nt,Nt,
ge,Ie,Ue,Jt,St,yt):z.isDataTexture?J.texSubImage2D(J.TEXTURE_2D,ne,Ge,nt,ge,Ie,Jt,St,yt.data):z.isCompressedTexture?J.compressedTexSubImage2D(J.TEXTURE_2D,
ne,Ge,nt,yt.width,yt.height,Jt,yt.data):J.texSubImage2D(J.TEXTURE_2D,ne,Ge,nt,ge,Ie,Jt,St,yt);J.pixelStorei(J.UNPACK_ROW_LENGTH,mn),J.pixelStorei(J.UNPACK_IMAGE_HEIGHT,
rn),J.pixelStorei(J.UNPACK_SKIP_PIXELS,et),J.pixelStorei(J.UNPACK_SKIP_ROWS,qe),J.pixelStorei(J.UNPACK_SKIP_IMAGES,Qn),ne===0&&$.generateMipmaps&&J.generateMipmap(
st),Y.unbindTexture()},this.copyTextureToTexture3D=function(z,$,re=null,ue=null,ne=0){return z.isTexture!==!0&&(js("WebGLRenderer: copyTextureToTextur\
e3D function signature has changed."),re=arguments[0]||null,ue=arguments[1]||null,z=arguments[2],$=arguments[3],ne=arguments[4]||0),js('WebGLRenderer:\
 copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(z,$,re,ue,ne)},this.initRenderTarget=
function(z){se.get(z).__webglFramebuffer===void 0&&ce.setupRenderTarget(z)},this.initTexture=function(z){z.isCubeTexture?ce.setTextureCube(z,0):z.isData3DTexture?
ce.setTexture3D(z,0):z.isDataArrayTexture||z.isCompressedArrayTexture?ce.setTexture2DArray(z,0):ce.setTexture2D(z,0),Y.unbindTexture()},this.resetState=
function(){_=0,S=0,T=null,Y.reset(),Ht.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){
return Za}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=
ot._getDrawingBufferColorSpace(e),t.unpackColorSpace=ot._getUnpackColorSpace()}};var Dl=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new _e(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,
this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},eo=class extends tn{constructor(){super(),
this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.
backgroundRotation=new Tt,this.environmentIntensity=1,this.environmentRotation=new Tt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.
dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.
environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.
backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.
copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){
let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),
this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.
environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},
Bu=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Mu,this.updateRanges=[],
this.version=0,this.uuid=ki()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.
updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=
e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,a=this.stride;r<a;r++)this.array[e+r]=t.array[i+
r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.
array.buffer._uuid=ki()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.
array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.
onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ki()),
e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.
uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},gn=new C,Ul=class n{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=
!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){
this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)gn.fromBufferAttribute(this,t),gn.applyMatrix4(e),this.setXYZ(t,gn.x,gn.
y,gn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)gn.fromBufferAttribute(this,t),gn.applyNormalMatrix(e),this.setXYZ(t,gn.x,gn.
y,gn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)gn.fromBufferAttribute(this,t),gn.transformDirection(e),this.setXYZ(t,gn.x,
gn.y,gn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=Si(i,this.array)),i}setComponent(e,t,i){
return this.normalized&&(i=mt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=mt(t,this.array)),
this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.
offset+1]=t,this}setZ(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.
normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];
return this.normalized&&(t=Si(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Si(t,this.array)),
t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Si(t,this.array)),t}getW(e){let t=this.data.array[e*this.
data.stride+this.offset+3];return this.normalized&&(t=Si(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=mt(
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
normalized:this.normalized}}},Hi=class extends vr{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=
new _e(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.
copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,
this}},Ua,ks=new C,Na=new C,Oa=new C,Ba=new ae,Vs=new ae,xm=new Pe,sl=new C,Hs=new C,ol=new C,Of=new ae,Uh=new ae,Bf=new ae,xr=class extends tn{constructor(e=new Hi){
if(super(),this.isSprite=!0,this.type="Sprite",Ua===void 0){Ua=new Be;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Bu(
t,5);Ua.setIndex([0,1,2,0,2,3]),Ua.setAttribute("position",new Ul(i,3,0,!1)),Ua.setAttribute("uv",new Ul(i,2,3,!1))}this.geometry=Ua,this.material=e,this.
center=new ae(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites\
.'),Na.setFromMatrixScale(this.matrixWorld),xm.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),
Oa.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Na.multiplyScalar(-Oa.z);let i=this.material.
rotation,r,a;i!==0&&(a=Math.cos(i),r=Math.sin(i));let s=this.center;ll(sl.set(-.5,-.5,0),Oa,s,Na,r,a),ll(Hs.set(.5,-.5,0),Oa,s,Na,r,a),ll(ol.set(.5,.5,
0),Oa,s,Na,r,a),Of.set(0,0),Uh.set(1,0),Bf.set(1,1);let o=e.ray.intersectTriangle(sl,Hs,ol,!1,ks);if(o===null&&(ll(Hs.set(-.5,.5,0),Oa,s,Na,r,a),Uh.set(
0,1),o=e.ray.intersectTriangle(sl,ol,Hs,!1,ks),o===null))return;let l=e.ray.origin.distanceTo(ks);l<e.near||l>e.far||t.push({distance:l,point:ks.clone(),
uv:Gi.getInterpolation(ks,sl,Hs,ol,Of,Uh,Bf,new ae),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),
this.material=e.material,this}};function ll(n,e,t,i,r,a){Ba.subVectors(n,t).addScalar(.5).multiply(i),r!==void 0?(Vs.x=a*Ba.x-r*Ba.y,Vs.y=r*Ba.x+a*Ba.
y):Vs.copy(Ba),n.copy(e),n.x+=Vs.x,n.y+=Vs.y,n.applyMatrix4(xm)}var OM=new C,BM=new C;var FM=new C,GM=new gt,kM=new gt,VM=new C,HM=new Pe,XM=new C,WM=new li,jM=new Pe,qM=new Ja;var Fu=class extends Tn{constructor(e=null,t=1,i=1,r,a,s,o,l,c=1003,h=1003,u,d){super(null,s,o,l,c,h,r,a,u,d),this.isDataTexture=!0,this.image={data:e,
width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},YM=new Pe,ZM=new Pe;var Nl=class extends lt{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.
meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,
e}},Fa=new Pe,Ff=new Pe,cl=[],Gf=new oi,Tx=new Pe,Xs=new xe,Ws=new li,Mn=class extends xe{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=
new Nl(new Float32Array(16*i),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<
i;r++)this.setMatrixAt(r,Tx)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new oi),e.boundingBox===
null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Fa),Gf.copy(e.boundingBox).applyMatrix4(Fa),this.boundingBox.
union(Gf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new li),e.boundingSphere===null&&e.
computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Fa),Ws.copy(e.boundingSphere).applyMatrix4(Fa),this.boundingSphere.
union(Ws)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),
e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),
e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){
t.fromArray(this.instanceMatrix.array,16*e)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,a=e*(i.length+1)+1;for(let s=0;s<
i.length;s++)i[s]=r[a+s]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(Xs.geometry=this.geometry,Xs.material=this.material,Xs.material!==void 0&&
(this.boundingSphere===null&&this.computeBoundingSphere(),Ws.copy(this.boundingSphere),Ws.applyMatrix4(i),e.ray.intersectsSphere(Ws)!==!1))for(let a=0;a<
r;a++){this.getMatrixAt(a,Fa),Ff.multiplyMatrices(i,Fa),Xs.matrixWorld=Ff,Xs.raycast(e,cl);for(let s=0,o=cl.length;s<o;s++){let l=cl[s];l.instanceId=a,
l.object=this,t.push(l)}cl.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Nl(new Float32Array(3*this.instanceMatrix.count).
fill(1),3)),t.toArray(this.instanceColor.array,3*e)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,16*e)}setMorphAt(e,t){let i=t.morphTargetInfluences,
r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Fu(new Float32Array(r*this.count),r,this.count,fd,Ti));let a=this.morphTexture.source.data.
data,s=0;for(let c=0;c<i.length;c++)s+=i[c];let o=this.geometry.morphTargetsRelative?1:1-s,l=r*e;a[l]=o,a.set(i,l+1)}updateMorphTargets(){}dispose(){return this.
dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Gu=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,i,r){let a=this.pool,s=this.list;this.index>=a.length&&a.push({start:-1,count:-1,
z:-1,index:-1});let o=a[this.index];s.push(o),this.index++,o.start=e,o.count=t,o.z=i,o.index=r}reset(){this.list.length=0,this.index=0}},JM=new Pe,KM=new _e(
1,1,1),$M=new $a,QM=new oi,e_=new li,t_=new C,n_=new C,i_=new C,r_=new Gu,a_=new xe;var s_=new C,o_=new C,l_=new Pe,c_=new Ja,h_=new li,u_=new C,d_=new C;var p_=new C,f_=new C;var m_=new Pe,g_=new Ja,v_=new li,x_=new C;var Ol=class extends Tn{constructor(e,t,i,r,a,s,o,l,c){super(e,t,i,r,a,s,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Yn=class{constructor(){this.
type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(
e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=
e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&
this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),a=0;t.push(0);for(let s=1;s<=
e;s++)i=this.getPoint(s/e),a+=i.distanceTo(r),t.push(a),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){
let i=this.getLengths(),r=0,a=i.length,s;s=t||e*i[a-1];let o,l=0,c=a-1;for(;l<=c;)if(r=Math.floor(l+(c-l)/2),o=i[r]-s,o<0)l=r+1;else{if(!(o>0)){c=r;break}
c=r-1}if(r=c,i[r]===s)return r/(a-1);let h=i[r];return(r+(s-h)/(i[r+1]-h))/(a-1)}getTangent(e,t){let r=e-1e-4,a=e+1e-4;r<0&&(r=0),a>1&&(a=1);let s=this.
getPoint(r),o=this.getPoint(a),l=t||(s.isVector2?new ae:new C);return l.copy(o).sub(s).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.
getTangent(i,t)}computeFrenetFrames(e,t){let i=new C,r=[],a=[],s=[],o=new C,l=new Pe;for(let p=0;p<=e;p++){let m=p/e;r[p]=this.getTangentAt(m,new C)}a[0]=
new C,s[0]=new C;let c=Number.MAX_VALUE,h=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=
c&&i.set(0,0,1),o.crossVectors(r[0],i).normalize(),a[0].crossVectors(r[0],o),s[0].crossVectors(r[0],a[0]);for(let p=1;p<=e;p++){if(a[p]=a[p-1].clone(),
s[p]=s[p-1].clone(),o.crossVectors(r[p-1],r[p]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(en(r[p-1].dot(r[p]),-1,1));a[p].applyMatrix4(
l.makeRotationAxis(o,m))}s[p].crossVectors(r[p],a[p])}if(t===!0){let p=Math.acos(en(a[0].dot(a[e]),-1,1));p/=e,r[0].dot(o.crossVectors(a[0],a[e]))>0&&
(p=-p);for(let m=1;m<=e;m++)a[m].applyMatrix4(l.makeRotationAxis(r[m],p*m)),s[m].crossVectors(r[m],a[m])}return{tangents:r,normals:a,binormals:s}}clone(){
return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"\
Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.
arcLengthDivisions,this}},to=class extends Yn{constructor(e=0,t=0,i=1,r=1,a=0,s=2*Math.PI,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseC\
urve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=a,this.aEndAngle=s,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ae){let i=t,
r=2*Math.PI,a=this.aEndAngle-this.aStartAngle,s=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=r;for(;a>r;)a-=r;a<Number.EPSILON&&(a=s?0:r),this.aClockwise!==
!0||s||(a===r?a=-r:a-=r);let o=this.aStartAngle+e*a,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.
cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*u+this.aX,c=d*u+p*h+this.aY}return i.set(l,c)}copy(e){return super.copy(
e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.
aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,
e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(
e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.
aClockwise,this.aRotation=e.aRotation,this}},ku=class extends to{constructor(e,t,i,r,a,s){super(e,t,i,i,r,a,s),this.isArcCurve=!0,this.type="ArcCurve"}};
function yd(){let n=0,e=0,t=0,i=0;function r(a,s,o,l){n=a,e=o,t=-3*a+3*s-2*o-l,i=2*a-2*s+o+l}return{initCatmullRom:function(a,s,o,l,c){r(s,o,c*(o-a),c*
(l-s))},initNonuniformCatmullRom:function(a,s,o,l,c,h,u){let d=(s-a)/c-(o-a)/(c+h)+(o-s)/h,p=(o-s)/h-(l-s)/(h+u)+(l-o)/u;d*=h,p*=h,r(s,o,d,p)},calc:function(a){
let s=a*a;return n+e*a+t*s+i*(s*a)}}}var hl=new C,Nh=new yd,Oh=new yd,Bh=new yd,no=class extends Yn{constructor(e=[],t=!1,i="centripetal",r=.5){super(),
this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new C){let i=t,r=this.
points,a=r.length,s=(a-(this.closed?0:1))*e,o,l,c=Math.floor(s),h=s-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/a)+1)*a:h===0&&c===a-1&&(c=a-2,h=1),
this.closed||c>0?o=r[(c-1)%a]:(hl.subVectors(r[0],r[1]).add(r[0]),o=hl);let u=r[c%a],d=r[(c+1)%a];if(this.closed||c+2<a?l=r[(c+2)%a]:(hl.subVectors(r[a-
1],r[a-2]).add(r[a-1]),l=hl),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,m=Math.pow(o.distanceToSquared(
u),p),g=Math.pow(u.distanceToSquared(d),p),f=Math.pow(d.distanceToSquared(l),p);g<1e-4&&(g=1),m<1e-4&&(m=g),f<1e-4&&(f=g),Nh.initNonuniformCatmullRom(
o.x,u.x,d.x,l.x,m,g,f),Oh.initNonuniformCatmullRom(o.y,u.y,d.y,l.y,m,g,f),Bh.initNonuniformCatmullRom(o.z,u.z,d.z,l.z,m,g,f)}else this.curveType==="ca\
tmullrom"&&(Nh.initCatmullRom(o.x,u.x,d.x,l.x,this.tension),Oh.initCatmullRom(o.y,u.y,d.y,l.y,this.tension),Bh.initCatmullRom(o.z,u.z,d.z,l.z,this.tension));
return i.set(Nh.calc(h),Oh.calc(h),Bh.calc(h)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.
push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,
i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,
e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new C().fromArray(r))}return this.
closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function kf(n,e,t,i,r){let a=.5*(i-e),s=.5*(r-t),o=n*n;return(2*t-2*i+a+s)*(n*
o)+(-3*t+3*i-2*a-s)*o+a*n+t}function Ys(n,e,t,i){return(function(r,a){let s=1-r;return s*s*a})(n,e)+(function(r,a){return 2*(1-r)*r*a})(n,t)+(function(r,a){
return r*r*a})(n,i)}function Zs(n,e,t,i,r){return(function(a,s){let o=1-a;return o*o*o*s})(n,e)+(function(a,s){let o=1-a;return 3*o*o*a*s})(n,t)+(function(a,s){
return 3*(1-a)*a*a*s})(n,i)+(function(a,s){return a*a*a*s})(n,r)}var Bl=class extends Yn{constructor(e=new ae,t=new ae,i=new ae,r=new ae){super(),this.
isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new ae){let i=t,r=this.v0,a=this.v1,s=this.v2,
o=this.v3;return i.set(Zs(e,r.x,a.x,s.x,o.x),Zs(e,r.y,a.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(
e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),
e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Vu=class extends Yn{constructor(e=new C,t=new C,i=new C,r=new C){
super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new C){let i=t,r=this.v0,a=this.
v1,s=this.v2,o=this.v3;return i.set(Zs(e,r.x,a.x,s.x,o.x),Zs(e,r.y,a.y,s.y,o.y),Zs(e,r.z,a.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),
this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=
this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),
this.v3.fromArray(e.v3),this}},Fl=class extends Yn{constructor(e=new ae,t=new ae){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=
t}getPoint(e,t=new ae){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.
getPoint(e,t)}getTangent(e,t=new ae){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.
copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.
fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Hu=class extends Yn{constructor(e=new C,t=new C){super(),this.isLineCurve3=!0,this.
type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new C){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.
v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new C){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.
getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.
v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Gl=class extends Yn{constructor(e=new ae,t=new ae,i=new ae){
super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ae){let i=t,r=this.v0,a=this.v1,
s=this.v2;return i.set(Ys(e,r.x,a.x,s.x),Ys(e,r.y,a.y,s.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){
let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(
e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},kl=class extends Yn{constructor(e=new C,t=new C,i=new C){super(),this.isQuadraticBezierCurve3=
!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new C){let i=t,r=this.v0,a=this.v1,s=this.v2;return i.set(Ys(e,r.x,a.x,
s.x),Ys(e,r.y,a.y,s.y),Ys(e,r.z,a.z,s.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.
toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.
v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Vl=class extends Yn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=
e}getPoint(e,t=new ae){let i=t,r=this.points,a=(r.length-1)*e,s=Math.floor(a),o=a-s,l=r[s===0?s:s-1],c=r[s],h=r[s>r.length-2?r.length-1:s+1],u=r[s>r.length-
3?r.length-1:s+2];return i.set(kf(o,l.x,c.x,h.x,u.x),kf(o,l.y,c.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){
let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.
points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.
points.push(new ae().fromArray(r))}return this}},Hl=Object.freeze({__proto__:null,ArcCurve:ku,CatmullRomCurve3:no,CubicBezierCurve:Bl,CubicBezierCurve3:Vu,
EllipseCurve:to,LineCurve:Fl,LineCurve3:Hu,QuadraticBezierCurve:Gl,QuadraticBezierCurve3:kl,SplineCurve:Vl}),Xu=class extends Yn{constructor(){super(),
this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.
length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Hl[i](t,e))}return this}getPoint(e,t){let i=e*
this.getLength(),r=this.getCurveLengths(),a=0;for(;a<r.length;){if(r[a]>=i){let s=r[a]-i,o=this.curves[a],l=o.getLength(),c=l===0?0:1-s/l;return o.getPointAt(
c,t)}a++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.
getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,
r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)
t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let r=0,a=this.curves;r<a.length;r++){let s=a[r],o=s.isEllipseCurve?
2*e:s.isLineCurve||s.isLineCurve3?1:s.isSplineCurve?e*s.points.length:e,l=s.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(
h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<
i;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.
curves=[];for(let t=0,i=this.curves.length;t<i;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=
e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(new Hl[r.type]().fromJSON(r))}return this}},Xi=class extends Xu{constructor(e){
super(),this.type="Path",this.currentPoint=new ae,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)
this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Fl(this.currentPoint.clone(),new ae(e,
t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){let a=new Gl(this.currentPoint.clone(),new ae(e,t),new ae(i,r));
return this.curves.push(a),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,a,s){let o=new Bl(this.currentPoint.clone(),new ae(e,t),new ae(i,r),new ae(
a,s));return this.curves.push(o),this.currentPoint.set(a,s),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Vl(t);return this.curves.
push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,a,s){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,r,a,s),
this}absarc(e,t,i,r,a,s){return this.absellipse(e,t,i,i,r,a,s),this}ellipse(e,t,i,r,a,s,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.
absellipse(e+c,t+h,i,r,a,s,o,l),this}absellipse(e,t,i,r,a,s,o,l){let c=new to(e,t,i,r,a,s,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.
currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.
copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.
currentPoint.fromArray(e.currentPoint),this}},Wt=class n extends Be{constructor(e=[new ae(0,-.5),new ae(.5,0),new ae(0,.5)],t=12,i=0,r=2*Math.PI){super(),
this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=en(r,0,2*Math.PI);let a=[],s=[],o=[],l=[],c=[],
h=1/t,u=new C,d=new ae,p=new C,m=new C,g=new C,f=0,v=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:f=e[x+1].x-e[x].x,v=e[x+1].y-e[x].y,p.x=1*v,p.y=
-f,p.z=0*v,g.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(g.x,g.y,g.z);break;default:f=e[x+1].x-e[x].x,v=e[x+1].y-e[x].y,p.x=
1*v,p.y=-f,p.z=0*v,m.copy(p),p.x+=g.x,p.y+=g.y,p.z+=g.z,p.normalize(),l.push(p.x,p.y,p.z),g.copy(m)}for(let x=0;x<=t;x++){let y=i+x*h*r,M=Math.sin(y),
b=Math.cos(y);for(let _=0;_<=e.length-1;_++){u.x=e[_].x*M,u.y=e[_].y,u.z=e[_].x*b,s.push(u.x,u.y,u.z),d.x=x/t,d.y=_/(e.length-1),o.push(d.x,d.y);let S=l[3*
_+0]*M,T=l[3*_+1],D=l[3*_+0]*b;c.push(S,T,D)}}for(let x=0;x<t;x++)for(let y=0;y<e.length-1;y++){let M=y+x*e.length,b=M,_=M+e.length,S=M+e.length+1,T=M+
1;a.push(b,_,T),a.push(S,T,_)}this.setIndex(a),this.setAttribute("position",new Te(s,3)),this.setAttribute("uv",new Te(o,2)),this.setAttribute("normal",
new Te(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,
e.phiLength)}},Kr=class n extends Wt{constructor(e=1,t=1,i=4,r=8){let a=new Xi;a.absarc(0,-t/2,e,1.5*Math.PI,0),a.absarc(0,t/2,e,0,.5*Math.PI),super(a.
getPoints(i),r),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:r}}static fromJSON(e){return new n(e.radius,
e.length,e.capSegments,e.radialSegments)}},_t=class n extends Be{constructor(e=1,t=32,i=0,r=2*Math.PI){super(),this.type="CircleGeometry",this.parameters=
{radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);let a=[],s=[],o=[],l=[],c=new C,h=new ae;s.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,
d=3;u<=t;u++,d+=3){let p=i+u/t*r;c.x=e*Math.cos(p),c.y=e*Math.sin(p),s.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(s[d]/e+1)/2,h.y=(s[d+1]/e+1)/2,l.push(h.x,
h.y)}for(let u=1;u<=t;u++)a.push(u,u+1,0);this.setIndex(a),this.setAttribute("position",new Te(s,3)),this.setAttribute("normal",new Te(o,3)),this.setAttribute(
"uv",new Te(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,
e.thetaStart,e.thetaLength)}},Ve=class n extends Be{constructor(e=1,t=1,i=1,r=32,a=1,s=!1,o=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters=
{radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:a,openEnded:s,thetaStart:o,thetaLength:l};let c=this;r=Math.floor(r),a=Math.floor(
a);let h=[],u=[],d=[],p=[],m=0,g=[],f=i/2,v=0;function x(y){let M=m,b=new ae,_=new C,S=0,T=y===!0?e:t,D=y===!0?1:-1;for(let B=1;B<=r;B++)u.push(0,f*D,
0),d.push(0,D,0),p.push(.5,.5),m++;let O=m;for(let B=0;B<=r;B++){let U=B/r*l+o,F=Math.cos(U),V=Math.sin(U);_.x=T*V,_.y=f*D,_.z=T*F,u.push(_.x,_.y,_.z),
d.push(0,D,0),b.x=.5*F+.5,b.y=.5*V*D+.5,p.push(b.x,b.y),m++}for(let B=0;B<r;B++){let U=M+B,F=O+B;y===!0?h.push(F,F+1,U):h.push(F+1,F,U),S+=3}c.addGroup(
v,S,y===!0?1:2),v+=S}(function(){let y=new C,M=new C,b=0,_=(t-e)/i;for(let S=0;S<=a;S++){let T=[],D=S/a,O=D*(t-e)+e;for(let B=0;B<=r;B++){let U=B/r,F=U*
l+o,V=Math.sin(F),H=Math.cos(F);M.x=O*V,M.y=-D*i+f,M.z=O*H,u.push(M.x,M.y,M.z),y.set(V,_,H).normalize(),d.push(y.x,y.y,y.z),p.push(U,1-D),T.push(m++)}
g.push(T)}for(let S=0;S<r;S++)for(let T=0;T<a;T++){let D=g[T][S],O=g[T+1][S],B=g[T+1][S+1],U=g[T][S+1];(e>0||T!==0)&&(h.push(D,O,U),b+=3),(t>0||T!==a-
1)&&(h.push(O,B,U),b+=3)}c.addGroup(v,b,0),v+=b})(),s===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new Te(u,3)),this.setAttribute(
"normal",new Te(d,3)),this.setAttribute("uv",new Te(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){
return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Zn=class n extends Ve{constructor(e=1,t=1,i=32,r=1,a=!1,s=0,o=2*
Math.PI){super(0,e,t,i,r,a,s,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:s,
thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},$r=class n extends Be{constructor(e=[],t=[],i=1,r=0){
super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};let a=[],s=[];function o(d,p,m,g){let f=g+1,v=[];for(let x=0;x<=
f;x++){v[x]=[];let y=d.clone().lerp(m,x/f),M=p.clone().lerp(m,x/f),b=f-x;for(let _=0;_<=b;_++)v[x][_]=_===0&&x===f?y:y.clone().lerp(M,_/b)}for(let x=0;x<
f;x++)for(let y=0;y<2*(f-x)-1;y++){let M=Math.floor(y/2);y%2==0?(l(v[x][M+1]),l(v[x+1][M]),l(v[x][M])):(l(v[x][M+1]),l(v[x+1][M+1]),l(v[x+1][M]))}}function l(d){
a.push(d.x,d.y,d.z)}function c(d,p){let m=3*d;p.x=e[m+0],p.y=e[m+1],p.z=e[m+2]}function h(d,p,m,g){g<0&&d.x===1&&(s[p]=d.x-1),m.x===0&&m.z===0&&(s[p]=
g/2/Math.PI+.5)}function u(d){return Math.atan2(d.z,-d.x)}(function(d){let p=new C,m=new C,g=new C;for(let f=0;f<t.length;f+=3)c(t[f+0],p),c(t[f+1],m),
c(t[f+2],g),o(p,m,g,d)})(r),(function(d){let p=new C;for(let m=0;m<a.length;m+=3)p.x=a[m+0],p.y=a[m+1],p.z=a[m+2],p.normalize().multiplyScalar(d),a[m+
0]=p.x,a[m+1]=p.y,a[m+2]=p.z})(i),(function(){let d=new C;for(let m=0;m<a.length;m+=3){d.x=a[m+0],d.y=a[m+1],d.z=a[m+2];let g=u(d)/2/Math.PI+.5,f=(p=d,
Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))/Math.PI+.5);s.push(g,1-f)}var p;(function(){let m=new C,g=new C,f=new C,v=new C,x=new ae,y=new ae,M=new ae;
for(let b=0,_=0;b<a.length;b+=9,_+=6){m.set(a[b+0],a[b+1],a[b+2]),g.set(a[b+3],a[b+4],a[b+5]),f.set(a[b+6],a[b+7],a[b+8]),x.set(s[_+0],s[_+1]),y.set(s[_+
2],s[_+3]),M.set(s[_+4],s[_+5]),v.copy(m).add(g).add(f).divideScalar(3);let S=u(v);h(x,_+0,m,S),h(y,_+2,g,S),h(M,_+4,f,S)}})(),(function(){for(let m=0;m<
s.length;m+=6){let g=s[m+0],f=s[m+2],v=s[m+4],x=Math.max(g,f,v),y=Math.min(g,f,v);x>.9&&y<.1&&(g<.2&&(s[m+0]+=1),f<.2&&(s[m+2]+=1),v<.2&&(s[m+4]+=1))}})()})(),
this.setAttribute("position",new Te(a,3)),this.setAttribute("normal",new Te(a.slice(),3)),this.setAttribute("uv",new Te(s,2)),r===0?this.computeVertexNormals():
this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.
indices,e.radius,e.details)}},Wu=class n extends $r{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,r=1/i;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,
1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,
17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,
0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){
return new n(e.radius,e.detail)}},ul=new C,dl=new C,Fh=new C,pl=new Gi,ju=class extends Be{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",
this.parameters={geometry:e,thresholdAngle:t},e!==null){let r=Math.pow(10,4),a=Math.cos(bl*t),s=e.getIndex(),o=e.getAttribute("position"),l=s?s.count:
o.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d={},p=[];for(let m=0;m<l;m+=3){s?(c[0]=s.getX(m),c[1]=s.getX(m+1),c[2]=s.getX(m+2)):(c[0]=m,c[1]=m+1,
c[2]=m+2);let{a:g,b:f,c:v}=pl;if(g.fromBufferAttribute(o,c[0]),f.fromBufferAttribute(o,c[1]),v.fromBufferAttribute(o,c[2]),pl.getNormal(Fh),u[0]=`${Math.
round(g.x*r)},${Math.round(g.y*r)},${Math.round(g.z*r)}`,u[1]=`${Math.round(f.x*r)},${Math.round(f.y*r)},${Math.round(f.z*r)}`,u[2]=`${Math.round(v.x*
r)},${Math.round(v.y*r)},${Math.round(v.z*r)}`,u[0]!==u[1]&&u[1]!==u[2]&&u[2]!==u[0])for(let x=0;x<3;x++){let y=(x+1)%3,M=u[x],b=u[y],_=pl[h[x]],S=pl[h[y]],
T=`${M}_${b}`,D=`${b}_${M}`;D in d&&d[D]?(Fh.dot(d[D].normal)<=a&&(p.push(_.x,_.y,_.z),p.push(S.x,S.y,S.z)),d[D]=null):T in d||(d[T]={index0:c[x],index1:c[y],
normal:Fh.clone()})}}for(let m in d)if(d[m]){let{index0:g,index1:f}=d[m];ul.fromBufferAttribute(o,g),dl.fromBufferAttribute(o,f),p.push(ul.x,ul.y,ul.z),
p.push(dl.x,dl.y,dl.z)}this.setAttribute("position",new Te(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},zt=class extends Xi{constructor(e){
super(e),this.uuid=ki(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(
e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<
i;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<
i;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<
i;t++){let r=e.holes[t];this.holes.push(new Xi().fromJSON(r))}return this}},wx=function(n,e,t=2){let i=e&&e.length,r=i?e[0]*t:n.length,a=Vf(n,0,r,t,!0),
s=[];if(!a||a.next===a.prev)return s;let o,l,c,h,u,d,p;if(i&&(a=(function(m,g,f,v){let x=[],y,M,b,_,S;for(y=0,M=g.length;y<M;y++)b=g[y]*v,_=y<M-1?g[y+
1]*v:m.length,S=Vf(m,b,_,v,!1),S===S.next&&(S.steiner=!0),x.push(Lx(S));for(x.sort(Px),y=0;y<x.length;y++)f=Ix(x[y],f);return f})(n,e,a,t)),n.length>80*
t){o=c=n[0],l=h=n[1];for(let m=t;m<r;m+=t)u=n[m],d=n[m+1],u<o&&(o=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);p=Math.max(c-o,h-l),p=p!==0?32767/p:0}return io(
a,s,t,o,l,p,0),s};function Vf(n,e,t,i,r){let a,s;if(r===(function(o,l,c,h){let u=0;for(let d=l,p=c-h;d<c;d+=h)u+=(o[p]-o[d])*(o[d+1]+o[p+1]),p=d;return u})(
n,e,t,i)>0)for(a=e;a<t;a+=i)s=Hf(a,n[a],n[a+1],s);else for(a=t-i;a>=e;a-=i)s=Hf(a,n[a],n[a+1],s);return s&&Kl(s,s.next)&&(ao(s),s=s.next),s}function Qr(n,e){
if(!n)return n;e||(e=n);let t,i=n;do if(t=!1,i.steiner||!Kl(i,i.next)&&It(i.prev,i,i.next)!==0)i=i.next;else{if(ao(i),i=e=i.prev,i===i.next)break;t=!0}while(t||
i!==e);return e}function io(n,e,t,i,r,a,s){if(!n)return;!s&&a&&(function(h,u,d,p){let m=h;do m.z===0&&(m.z=qu(m.x,m.y,u,d,p)),m.prevZ=m.prev,m.nextZ=m.
next,m=m.next;while(m!==h);m.prevZ.nextZ=null,m.prevZ=null,(function(g){let f,v,x,y,M,b,_,S,T=1;do{for(v=g,g=null,M=null,b=0;v;){for(b++,x=v,_=0,f=0;f<
T&&(_++,x=x.nextZ,x);f++);for(S=T;_>0||S>0&&x;)_!==0&&(S===0||!x||v.z<=x.z)?(y=v,v=v.nextZ,_--):(y=x,x=x.nextZ,S--),M?M.nextZ=y:g=y,y.prevZ=M,M=y;v=x}
M.nextZ=null,T*=2}while(b>1)})(m)})(n,i,r,a);let o,l,c=n;for(;n.prev!==n.next;)if(o=n.prev,l=n.next,a?Ax(n,i,r,a):Ex(n))e.push(o.i/t|0),e.push(n.i/t|0),
e.push(l.i/t|0),ao(n),n=l.next,c=l.next;else if((n=l)===c){s?s===1?io(n=Cx(Qr(n),e,t),e,t,i,r,a,2):s===2&&Rx(n,e,t,i,r,a):io(Qr(n),e,t,i,r,a,1);break}}
function Ex(n){let e=n.prev,t=n,i=n.next;if(It(e,t,i)>=0)return!1;let r=e.x,a=t.x,s=i.x,o=e.y,l=t.y,c=i.y,h=r<a?r<s?r:s:a<s?a:s,u=o<l?o<c?o:c:l<c?l:c,
d=r>a?r>s?r:s:a>s?a:s,p=o>l?o>c?o:c:l>c?l:c,m=i.next;for(;m!==e;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=p&&Va(r,o,a,l,s,c,m.x,m.y)&&It(m.prev,m,m.next)>=0)return!1;
m=m.next}return!0}function Ax(n,e,t,i){let r=n.prev,a=n,s=n.next;if(It(r,a,s)>=0)return!1;let o=r.x,l=a.x,c=s.x,h=r.y,u=a.y,d=s.y,p=o<l?o<c?o:c:l<c?l:
c,m=h<u?h<d?h:d:u<d?u:d,g=o>l?o>c?o:c:l>c?l:c,f=h>u?h>d?h:d:u>d?u:d,v=qu(p,m,e,t,i),x=qu(g,f,e,t,i),y=n.prevZ,M=n.nextZ;for(;y&&y.z>=v&&M&&M.z<=x;){if(y.
x>=p&&y.x<=g&&y.y>=m&&y.y<=f&&y!==r&&y!==s&&Va(o,h,l,u,c,d,y.x,y.y)&&It(y.prev,y,y.next)>=0||(y=y.prevZ,M.x>=p&&M.x<=g&&M.y>=m&&M.y<=f&&M!==r&&M!==s&&
Va(o,h,l,u,c,d,M.x,M.y)&&It(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;y&&y.z>=v;){if(y.x>=p&&y.x<=g&&y.y>=m&&y.y<=f&&y!==r&&y!==s&&Va(o,h,l,u,c,d,y.
x,y.y)&&It(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;M&&M.z<=x;){if(M.x>=p&&M.x<=g&&M.y>=m&&M.y<=f&&M!==r&&M!==s&&Va(o,h,l,u,c,d,M.x,M.y)&&It(M.prev,
M,M.next)>=0)return!1;M=M.nextZ}return!0}function Cx(n,e,t){let i=n;do{let r=i.prev,a=i.next.next;!Kl(r,a)&&ym(r,i,i.next,a)&&ro(r,a)&&ro(a,r)&&(e.push(
r.i/t|0),e.push(i.i/t|0),e.push(a.i/t|0),ao(i),ao(i.next),i=n=a),i=i.next}while(i!==n);return Qr(i)}function Rx(n,e,t,i,r,a){let s=n;do{let o=s.next.next;
for(;o!==s.prev;){if(s.i!==o.i&&Dx(s,o)){let l=Mm(s,o);return s=Qr(s,s.next),l=Qr(l,l.next),io(s,e,t,i,r,a,0),void io(l,e,t,i,r,a,0)}o=o.next}s=s.next}while(s!==
n)}function Px(n,e){return n.x-e.x}function Ix(n,e){let t=(function(r,a){let s,o=a,l=-1/0,c=r.x,h=r.y;do{if(h<=o.y&&h>=o.next.y&&o.next.y!==o.y){let f=o.
x+(h-o.y)*(o.next.x-o.x)/(o.next.y-o.y);if(f<=c&&f>l&&(l=f,s=o.x<o.next.x?o:o.next,f===c))return s}o=o.next}while(o!==a);if(!s)return null;let u=s,d=s.
x,p=s.y,m,g=1/0;o=s;do c>=o.x&&o.x>=d&&c!==o.x&&Va(h<p?c:l,h,d,p,h<p?l:c,h,o.x,o.y)&&(m=Math.abs(h-o.y)/(c-o.x),ro(o,r)&&(m<g||m===g&&(o.x>s.x||o.x===
s.x&&zx(s,o)))&&(s=o,g=m)),o=o.next;while(o!==u);return s})(n,e);if(!t)return e;let i=Mm(t,n);return Qr(i,i.next),Qr(t,t.next)}function zx(n,e){return It(
n.prev,n,e.prev)<0&&It(e.next,n,n.next)<0}function qu(n,e,t,i,r){return(n=1431655765&((n=858993459&((n=252645135&((n=16711935&((n=(n-t)*r|0)|n<<8))|n<<
4))|n<<2))|n<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-i)*r|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function Lx(n){let e=n,t=n;do(e.
x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Va(n,e,t,i,r,a,s,o){return(r-s)*(e-o)>=(n-s)*(a-o)&&(n-s)*(i-o)>=(t-s)*(e-o)&&
(t-s)*(a-o)>=(r-s)*(i-o)}function Dx(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!(function(t,i){let r=t;do{if(r.i!==t.i&&r.next.i!==t.i&&r.i!==i.i&&r.
next.i!==i.i&&ym(r,r.next,t,i))return!0;r=r.next}while(r!==t);return!1})(n,e)&&(ro(n,e)&&ro(e,n)&&(function(t,i){let r=t,a=!1,s=(t.x+i.x)/2,o=(t.y+i.y)/
2;do r.y>o!=r.next.y>o&&r.next.y!==r.y&&s<(r.next.x-r.x)*(o-r.y)/(r.next.y-r.y)+r.x&&(a=!a),r=r.next;while(r!==t);return a})(n,e)&&(It(n.prev,n,e.prev)||
It(n,e.prev,e))||Kl(n,e)&&It(n.prev,n,n.next)>0&&It(e.prev,e,e.next)>0)}function It(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Kl(n,e){
return n.x===e.x&&n.y===e.y}function ym(n,e,t,i){let r=ml(It(n,e,t)),a=ml(It(n,e,i)),s=ml(It(t,i,n)),o=ml(It(t,i,e));return r!==a&&s!==o||!(r!==0||!fl(
n,t,e))||!(a!==0||!fl(n,i,e))||!(s!==0||!fl(t,n,i))||!(o!==0||!fl(t,e,i))}function fl(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.
y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function ml(n){return n>0?1:n<0?-1:0}function ro(n,e){return It(n.prev,n,n.next)<0?It(n,e,n.next)>=0&&It(
n,n.prev,e)>=0:It(n,e,n.prev)<0||It(n,n.next,e)<0}function Mm(n,e){let t=new Yu(n.i,n.x,n.y),i=new Yu(e.i,e.x,e.y),r=n.next,a=e.prev;return n.next=e,e.
prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,a.next=i,i.prev=a,i}function Hf(n,e,t,i){let r=new Yu(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,
i.next=r):(r.prev=r,r.next=r),r}function ao(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}
function Yu(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}var Ei=class n{static area(e){
let t=e.length,i=0;for(let r=t-1,a=0;a<t;r=a++)i+=e[r].x*e[a].y-e[a].x*e[r].y;return .5*i}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){
let i=[],r=[],a=[];Xf(e),Wf(i,e);let s=e.length;t.forEach(Xf);for(let l=0;l<t.length;l++)r.push(s),s+=t[l].length,Wf(i,t[l]);let o=wx(i,r);for(let l=0;l<
o.length;l+=3)a.push(o.slice(l,l+3));return a}};function Xf(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Wf(n,e){for(let t=0;t<e.length;t++)
n.push(e[t].x),n.push(e[t].y)}var wn=class n extends Be{constructor(e=new zt([new ae(.5,.5),new ae(-.5,.5),new ae(-.5,-.5),new ae(.5,-.5)]),t={}){super(),
this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,r=[],a=[];for(let o=0,l=e.length;o<l;o++)s(e[o]);
function s(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled===void 0||
t.bevelEnabled,p=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:p-.1,g=t.bevelOffset!==void 0?t.bevelOffset:0,f=t.bevelSegments!==
void 0?t.bevelSegments:3,v=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:Ux,y,M,b,_,S,T=!1;v&&(y=v.getSpacedPoints(h),T=!0,d=!1,M=v.computeFrenetFrames(
h,!1),b=new C,_=new C,S=new C),d||(f=0,p=0,m=0,g=0);let D=o.extractPoints(c),O=D.shape,B=D.holes;if(!Ei.isClockWise(O)){O=O.reverse();for(let P=0,I=B.
length;P<I;P++){let N=B[P];Ei.isClockWise(N)&&(B[P]=N.reverse())}}let U=Ei.triangulateShape(O,B),F=O;for(let P=0,I=B.length;P<I;P++){let N=B[P];O=O.concat(
N)}function V(P,I,N){return I||console.error("THREE.ExtrudeGeometry: vec does not exist"),P.clone().addScaledVector(I,N)}let H=O.length,k=U.length;function q(P,I,N){
let w,G,Z,oe=P.x-I.x,Y=P.y-I.y,le=N.x-P.x,se=N.y-P.y,ce=oe*oe+Y*Y,Ae=oe*se-Y*le;if(Math.abs(Ae)>Number.EPSILON){let Ee=Math.sqrt(ce),De=Math.sqrt(le*le+
se*se),Oe=I.x-Y/Ee,rt=I.y+oe/Ee,Qe=((N.x-se/De-Oe)*se-(N.y+le/De-rt)*le)/(oe*se-Y*le);w=Oe+oe*Qe-P.x,G=rt+Y*Qe-P.y;let pe=w*w+G*G;if(pe<=2)return new ae(
w,G);Z=Math.sqrt(pe/2)}else{let Ee=!1;oe>Number.EPSILON?le>Number.EPSILON&&(Ee=!0):oe<-Number.EPSILON?le<-Number.EPSILON&&(Ee=!0):Math.sign(Y)===Math.
sign(se)&&(Ee=!0),Ee?(w=-Y,G=oe,Z=Math.sqrt(ce)):(w=oe,G=Y,Z=Math.sqrt(ce/2))}return new ae(w/Z,G/Z)}let L=[];for(let P=0,I=F.length,N=I-1,w=P+1;P<I;P++,
N++,w++)N===I&&(N=0),w===I&&(w=0),L[P]=q(F[P],F[N],F[w]);let j=[],ee,Q=L.concat();for(let P=0,I=B.length;P<I;P++){let N=B[P];ee=[];for(let w=0,G=N.length,
Z=G-1,oe=w+1;w<G;w++,Z++,oe++)Z===G&&(Z=0),oe===G&&(oe=0),ee[w]=q(N[w],N[Z],N[oe]);j.push(ee),Q=Q.concat(ee)}for(let P=0;P<f;P++){let I=P/f,N=p*Math.cos(
I*Math.PI/2),w=m*Math.sin(I*Math.PI/2)+g;for(let G=0,Z=F.length;G<Z;G++){let oe=V(F[G],L[G],w);de(oe.x,oe.y,-N)}for(let G=0,Z=B.length;G<Z;G++){let oe=B[G];
ee=j[G];for(let Y=0,le=oe.length;Y<le;Y++){let se=V(oe[Y],ee[Y],w);de(se.x,se.y,-N)}}}let W=m+g;for(let P=0;P<H;P++){let I=d?V(O[P],Q[P],W):O[P];T?(_.
copy(M.normals[0]).multiplyScalar(I.x),b.copy(M.binormals[0]).multiplyScalar(I.y),S.copy(y[0]).add(_).add(b),de(S.x,S.y,S.z)):de(I.x,I.y,0)}for(let P=1;P<=
h;P++)for(let I=0;I<H;I++){let N=d?V(O[I],Q[I],W):O[I];T?(_.copy(M.normals[P]).multiplyScalar(N.x),b.copy(M.binormals[P]).multiplyScalar(N.y),S.copy(y[P]).
add(_).add(b),de(S.x,S.y,S.z)):de(N.x,N.y,u/h*P)}for(let P=f-1;P>=0;P--){let I=P/f,N=p*Math.cos(I*Math.PI/2),w=m*Math.sin(I*Math.PI/2)+g;for(let G=0,Z=F.
length;G<Z;G++){let oe=V(F[G],L[G],w);de(oe.x,oe.y,u+N)}for(let G=0,Z=B.length;G<Z;G++){let oe=B[G];ee=j[G];for(let Y=0,le=oe.length;Y<le;Y++){let se=V(
oe[Y],ee[Y],w);T?de(se.x,se.y+y[h-1].y,y[h-1].x+N):de(se.x,se.y,u+N)}}}function te(P,I){let N=P.length;for(;--N>=0;){let w=N,G=N-1;G<0&&(G=P.length-1);
for(let Z=0,oe=h+2*f;Z<oe;Z++){let Y=H*Z,le=H*(Z+1);R(I+w+Y,I+G+Y,I+G+le,I+w+le)}}}function de(P,I,N){l.push(P),l.push(I),l.push(N)}function he(P,I,N){
E(P),E(I),E(N);let w=r.length/3,G=x.generateTopUV(i,r,w-3,w-2,w-1);A(G[0]),A(G[1]),A(G[2])}function R(P,I,N,w){E(P),E(I),E(w),E(I),E(N),E(w);let G=r.length/
3,Z=x.generateSideWallUV(i,r,G-6,G-3,G-2,G-1);A(Z[0]),A(Z[1]),A(Z[3]),A(Z[1]),A(Z[2]),A(Z[3])}function E(P){r.push(l[3*P+0]),r.push(l[3*P+1]),r.push(l[3*
P+2])}function A(P){a.push(P.x),a.push(P.y)}(function(){let P=r.length/3;if(d){let I=0,N=H*I;for(let w=0;w<k;w++){let G=U[w];he(G[2]+N,G[1]+N,G[0]+N)}
I=h+2*f,N=H*I;for(let w=0;w<k;w++){let G=U[w];he(G[0]+N,G[1]+N,G[2]+N)}}else{for(let I=0;I<k;I++){let N=U[I];he(N[2],N[1],N[0])}for(let I=0;I<k;I++){let N=U[I];
he(N[0]+H*h,N[1]+H*h,N[2]+H*h)}}i.addGroup(P,r.length/3-P,0)})(),(function(){let P=r.length/3,I=0;te(F,I),I+=F.length;for(let N=0,w=B.length;N<w;N++){
let G=B[N];te(G,I),I+=G.length}i.addGroup(P,r.length/3-P,1)})()}this.setAttribute("position",new Te(r,3)),this.setAttribute("uv",new Te(a,2)),this.computeVertexNormals()}copy(e){
return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,i,r){if(r.shapes=[],Array.isArray(
t))for(let a=0,s=t.length;a<s;a++){let o=t[a];r.shapes.push(o.uuid)}else r.shapes.push(t.uuid);return r.options=Object.assign({},i),i.extrudePath!==void 0&&
(r.options.extrudePath=i.extrudePath.toJSON()),r})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let i=[];for(let a=0,s=e.shapes.
length;a<s;a++){let o=t[e.shapes[a]];i.push(o)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new Hl[r.type]().fromJSON(r)),new n(
i,e.options)}},Ux={generateTopUV:function(n,e,t,i,r){let a=e[3*t],s=e[3*t+1],o=e[3*i],l=e[3*i+1],c=e[3*r],h=e[3*r+1];return[new ae(a,s),new ae(o,l),new ae(
c,h)]},generateSideWallUV:function(n,e,t,i,r,a){let s=e[3*t],o=e[3*t+1],l=e[3*t+2],c=e[3*i],h=e[3*i+1],u=e[3*i+2],d=e[3*r],p=e[3*r+1],m=e[3*r+2],g=e[3*
a],f=e[3*a+1],v=e[3*a+2];return Math.abs(o-h)<Math.abs(s-c)?[new ae(s,1-l),new ae(c,1-u),new ae(d,1-m),new ae(g,1-v)]:[new ae(o,1-l),new ae(h,1-u),new ae(
p,1-m),new ae(f,1-v)]}},ci=class n extends $r{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2;super([-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,
1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,
10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Zu=class n extends $r{constructor(e=1,t=0){
super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={
radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},yr=class n extends Be{constructor(e=.5,t=1,i=32,r=1,a=0,s=2*Math.PI){super(),this.
type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:a,thetaLength:s},i=Math.max(3,i);let o=[],l=[],
c=[],h=[],u=e,d=(t-e)/(r=Math.max(1,r)),p=new C,m=new ae;for(let g=0;g<=r;g++){for(let f=0;f<=i;f++){let v=a+f/i*s;p.x=u*Math.cos(v),p.y=u*Math.sin(v),
l.push(p.x,p.y,p.z),c.push(0,0,1),m.x=(p.x/t+1)/2,m.y=(p.y/t+1)/2,h.push(m.x,m.y)}u+=d}for(let g=0;g<r;g++){let f=g*(i+1);for(let v=0;v<i;v++){let x=v+
f,y=x,M=x+i+1,b=x+i+2,_=x+1;o.push(y,M,_),o.push(M,b,_)}}this.setIndex(o),this.setAttribute("position",new Te(l,3)),this.setAttribute("normal",new Te(
c,3)),this.setAttribute("uv",new Te(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(
e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},hi=class n extends Be{constructor(e=new zt([new ae(0,.5),new ae(
-.5,-.5),new ae(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],r=[],a=[],s=[],o=0,l=0;if(Array.
isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;function c(h){let u=r.length/3,d=h.extractPoints(t),p=d.shape,
m=d.holes;Ei.isClockWise(p)===!1&&(p=p.reverse());for(let f=0,v=m.length;f<v;f++){let x=m[f];Ei.isClockWise(x)===!0&&(m[f]=x.reverse())}let g=Ei.triangulateShape(
p,m);for(let f=0,v=m.length;f<v;f++){let x=m[f];p=p.concat(x)}for(let f=0,v=p.length;f<v;f++){let x=p[f];r.push(x.x,x.y,0),a.push(0,0,1),s.push(x.x,x.
y)}for(let f=0,v=g.length;f<v;f++){let x=g[f],y=x[0]+u,M=x[1]+u,b=x[2]+u;i.push(y,M,b),l+=3}}this.setIndex(i),this.setAttribute("position",new Te(r,3)),
this.setAttribute("normal",new Te(a,3)),this.setAttribute("uv",new Te(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),
this}toJSON(){let e=super.toJSON();return(function(t,i){if(i.shapes=[],Array.isArray(t))for(let r=0,a=t.length;r<a;r++){let s=t[r];i.shapes.push(s.uuid)}else
i.shapes.push(t.uuid);return i})(this.parameters.shapes,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let s=t[e.shapes[r]];i.
push(s)}return new n(i,e.curveSegments)}},At=class n extends Be{constructor(e=1,t=32,i=16,r=0,a=2*Math.PI,s=0,o=Math.PI){super(),this.type="SphereGeom\
etry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:a,thetaStart:s,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.
max(2,Math.floor(i));let l=Math.min(s+o,Math.PI),c=0,h=[],u=new C,d=new C,p=[],m=[],g=[],f=[];for(let v=0;v<=i;v++){let x=[],y=v/i,M=0;v===0&&s===0?M=
.5/t:v===i&&l===Math.PI&&(M=-.5/t);for(let b=0;b<=t;b++){let _=b/t;u.x=-e*Math.cos(r+_*a)*Math.sin(s+y*o),u.y=e*Math.cos(s+y*o),u.z=e*Math.sin(r+_*a)*
Math.sin(s+y*o),m.push(u.x,u.y,u.z),d.copy(u).normalize(),g.push(d.x,d.y,d.z),f.push(_+M,1-y),x.push(c++)}h.push(x)}for(let v=0;v<i;v++)for(let x=0;x<
t;x++){let y=h[v][x+1],M=h[v][x],b=h[v+1][x],_=h[v+1][x+1];(v!==0||s>0)&&p.push(y,M,_),(v!==i-1||l<Math.PI)&&p.push(M,b,_)}this.setIndex(p),this.setAttribute(
"position",new Te(m,3)),this.setAttribute("normal",new Te(g,3)),this.setAttribute("uv",new Te(f,2))}copy(e){return super.copy(e),this.parameters=Object.
assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},
Ju=class n extends $r{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters=
{radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Lt=class n extends Be{constructor(e=1,t=.4,i=12,r=48,a=2*Math.PI){super(),this.
type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:a},i=Math.floor(i),r=Math.floor(r);let s=[],o=[],l=[],c=[],
h=new C,u=new C,d=new C;for(let p=0;p<=i;p++)for(let m=0;m<=r;m++){let g=m/r*a,f=p/i*Math.PI*2;u.x=(e+t*Math.cos(f))*Math.cos(g),u.y=(e+t*Math.cos(f))*
Math.sin(g),u.z=t*Math.sin(f),o.push(u.x,u.y,u.z),h.x=e*Math.cos(g),h.y=e*Math.sin(g),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(m/r),c.
push(p/i)}for(let p=1;p<=i;p++)for(let m=1;m<=r;m++){let g=(r+1)*p+m-1,f=(r+1)*(p-1)+m-1,v=(r+1)*(p-1)+m,x=(r+1)*p+m;s.push(g,f,x),s.push(f,v,x)}this.
setIndex(s),this.setAttribute("position",new Te(o,3)),this.setAttribute("normal",new Te(l,3)),this.setAttribute("uv",new Te(c,2))}copy(e){return super.
copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},
Ku=class n extends Be{constructor(e=1,t=.4,i=64,r=8,a=2,s=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:i,
radialSegments:r,p:a,q:s},i=Math.floor(i),r=Math.floor(r);let o=[],l=[],c=[],h=[],u=new C,d=new C,p=new C,m=new C,g=new C,f=new C,v=new C;for(let y=0;y<=
i;++y){let M=y/i*a*Math.PI*2;x(M,a,s,e,p),x(M+.01,a,s,e,m),f.subVectors(m,p),v.addVectors(m,p),g.crossVectors(f,v),v.crossVectors(g,f),g.normalize(),v.
normalize();for(let b=0;b<=r;++b){let _=b/r*Math.PI*2,S=-t*Math.cos(_),T=t*Math.sin(_);u.x=p.x+(S*v.x+T*g.x),u.y=p.y+(S*v.y+T*g.y),u.z=p.z+(S*v.z+T*g.
z),l.push(u.x,u.y,u.z),d.subVectors(u,p).normalize(),c.push(d.x,d.y,d.z),h.push(y/i),h.push(b/r)}}for(let y=1;y<=i;y++)for(let M=1;M<=r;M++){let b=(r+
1)*(y-1)+(M-1),_=(r+1)*y+(M-1),S=(r+1)*y+M,T=(r+1)*(y-1)+M;o.push(b,_,T),o.push(_,S,T)}function x(y,M,b,_,S){let T=Math.cos(y),D=Math.sin(y),O=b/M*y,B=Math.
cos(O);S.x=_*(2+B)*.5*T,S.y=_*(2+B)*D*.5,S.z=_*Math.sin(O)*.5}this.setIndex(o),this.setAttribute("position",new Te(l,3)),this.setAttribute("normal",new Te(
c,3)),this.setAttribute("uv",new Te(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(
e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},so=class n extends Be{constructor(e=new kl(new C(-1,-1,0),new C(-1,1,0),new C(1,1,0)),t=64,i=1,r=8,a=!1){
super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:a};let s=e.computeFrenetFrames(t,a);this.tangents=
s.tangents,this.normals=s.normals,this.binormals=s.binormals;let o=new C,l=new C,c=new ae,h=new C,u=[],d=[],p=[],m=[];function g(f){h=e.getPointAt(f/t,
h);let v=s.normals[f],x=s.binormals[f];for(let y=0;y<=r;y++){let M=y/r*Math.PI*2,b=Math.sin(M),_=-Math.cos(M);l.x=_*v.x+b*x.x,l.y=_*v.y+b*x.y,l.z=_*v.
z+b*x.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,u.push(o.x,o.y,o.z)}}(function(){for(let f=0;f<t;f++)g(f);g(a===!1?
t:0),(function(){for(let f=0;f<=t;f++)for(let v=0;v<=r;v++)c.x=f/t,c.y=v/r,p.push(c.x,c.y)})(),(function(){for(let f=1;f<=t;f++)for(let v=1;v<=r;v++){
let x=(r+1)*(f-1)+(v-1),y=(r+1)*f+(v-1),M=(r+1)*f+v,b=(r+1)*(f-1)+v;m.push(x,y,b),m.push(y,M,b)}})()})(),this.setIndex(m),this.setAttribute("position",
new Te(u,3)),this.setAttribute("normal",new Te(d,3)),this.setAttribute("uv",new Te(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},
e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new Hl[e.path.type]().fromJSON(
e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},$u=class extends Be{constructor(e=null){if(super(),this.type="WireframeGeometry",this.
parameters={geometry:e},e!==null){let t=[],i=new Set,r=new C,a=new C;if(e.index!==null){let s=e.attributes.position,o=e.index,l=e.groups;l.length===0&&
(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let u=l[c],d=u.start;for(let p=d,m=d+u.count;p<m;p+=3)for(let g=0;g<3;g++){
let f=o.getX(p+g),v=o.getX(p+(g+1)%3);r.fromBufferAttribute(s,f),a.fromBufferAttribute(s,v),jf(r,a,i)===!0&&(t.push(r.x,r.y,r.z),t.push(a.x,a.y,a.z))}}}else{
let s=e.attributes.position;for(let o=0,l=s.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,u=3*o+(c+1)%3;r.fromBufferAttribute(s,h),a.fromBufferAttribute(
s,u),jf(r,a,i)===!0&&(t.push(r.x,r.y,r.z),t.push(a.x,a.y,a.z))}}this.setAttribute("position",new Te(t,3))}}copy(e){return super.copy(e),this.parameters=
Object.assign({},e.parameters),this}};function jf(n,e,t){let i=`${n.x},${n.y},${n.z}-${e.x},${e.y},${e.z}`,r=`${e.x},${e.y},${e.z}-${n.x},${n.y},${n.z}`;
return t.has(i)!==!0&&t.has(r)!==!0&&(t.add(i),t.add(r),!0)}var y_=Object.freeze({__proto__:null,BoxGeometry:ht,CapsuleGeometry:Kr,CircleGeometry:_t,ConeGeometry:Zn,
CylinderGeometry:Ve,DodecahedronGeometry:Wu,EdgesGeometry:ju,ExtrudeGeometry:wn,IcosahedronGeometry:ci,LatheGeometry:Wt,OctahedronGeometry:Zu,PlaneGeometry:tt,
PolyhedronGeometry:$r,RingGeometry:yr,ShapeGeometry:hi,SphereGeometry:At,TetrahedronGeometry:Ju,TorusGeometry:Lt,TorusKnotGeometry:Ku,TubeGeometry:so,
WireframeGeometry:$u});var we=class extends vr{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},
this.color=new _e(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=
1,this.emissive=new _e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.
normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.
alphaMap=null,this.envMap=null,this.envMapRotation=new Tt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="ro\
und",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.
copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,
this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,
this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.
displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,
this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,
this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,
this.flatShading=e.flatShading,this.fog=e.fog,this}},hn=class extends we{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=
!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=
null,this.clearcoatNormalScale=new ae(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return en(
2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=
[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new _e(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=
null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new _e(1,1,1),this.specularIntensity=1,this.specularIntensityMap=
null,this.specularColor=new _e(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=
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
this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function gl(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Nx(n){return ArrayBuffer.
isView(n)&&!(n instanceof DataView)}var ts=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=
t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],a=t[i-1];t:{e:{let s;
n:{i:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<a)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(a=r,
r=t[++i],e<r)break e}s=t.length;break n}if(e>=a)break t;{let o=t[1];e<o&&(i=2,a=o);for(let l=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(
0);if(i===l)break;if(r=a,a=t[--i-1],e>=a)break e}s=i,i=0}}for(;i<s;){let o=i+s>>>1;e<t[o]?s=o:i=o+1}if(r=t[i],a=t[i-1],a===void 0)return this._cachedIndex=
0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,
a,r)}return this.interpolate_(i,a,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,
r=this.valueSize,a=e*r;for(let s=0;s!==r;++s)t[s]=i[a+s];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Qu=class extends ts{constructor(e,t,i,r){
super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Vp,endingEnd:Vp}}intervalChanged_(e,t,i){
let r=this.parameterPositions,a=e-2,s=e+1,o=r[a],l=r[s];if(o===void 0)switch(this.getSettings_().endingStart){case Hp:a=e,o=2*t-i;break;case Xp:a=r.length-
2,o=t+r[a]-r[a+1];break;default:a=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Hp:s=e,l=2*i-t;break;case Xp:s=1,l=i+r[1]-r[0];break;default:
s=e-1,l=t}let c=.5*(i-t),h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=a*h,this._offsetNext=s*h}interpolate_(e,t,i,r){
let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,m=(i-
t)/(r-t),g=m*m,f=g*m,v=-d*f+2*d*g-d*m,x=(1+d)*f+(-1.5-2*d)*g+(-.5+d)*m+1,y=(-1-p)*f+(1.5+p)*g+.5*m,M=p*f-p*g;for(let b=0;b!==o;++b)a[b]=v*s[h+b]+x*s[c+
b]+y*s[l+b]+M*s[u+b];return a}},ed=class extends ts{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,
o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(r-t),u=1-h;for(let d=0;d!==o;++d)a[d]=s[c+d]*u+s[l+d]*h;return a}},td=class extends ts{constructor(e,t,i,r){super(
e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},si=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track n\
ame is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=gl(t,this.
TimeBufferType),this.values=gl(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.
toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:gl(e.times,Array),values:gl(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&
(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new td(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){
return new ed(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Qu(this.times,this.values,this.getValueSize(),
e)}setInterpolation(e){let t;switch(e){case Sl:t=this.InterpolantFactoryMethodDiscrete;break;case yu:t=this.InterpolantFactoryMethodLinear;break;case oh:
t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.
createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(i);this.setInterpolation(this.DefaultInterpolation)}return console.warn("\
THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:
return Sl;case this.InterpolantFactoryMethodLinear:return yu;case this.InterpolantFactoryMethodSmooth:return oh}}getValueSize(){return this.values.length/
this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,
r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,a=0,s=r-1;for(;a!==r&&i[a]<e;)++a;for(;s!==-1&&i[s]>t;)--s;if(++s,a!==0||
s!==r){a>=s&&(s=Math.max(s,1),a=s-1);let o=this.getValueSize();this.times=i.slice(a,s),this.values=this.values.slice(a*o,s*o)}return this}validate(){let e=!0,
t=this.getValueSize();t-Math.floor(t)!=0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,
a=i.length;a===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let s=null;for(let o=0;o!==a;o++){let l=i[o];if(typeof l=="number"&&
isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(s!==null&&s>l){console.error("THREE.KeyframeTrack: \
Out of order keys.",this,o,l,s),e=!1;break}s=l}if(r!==void 0&&Nx(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){console.error("THREE.Key\
frameTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),
r=this.getInterpolation()===oh,a=e.length-1,s=1;for(let o=1;o<a;++o){let l=!1,c=e[o];if(c!==e[o+1]&&(o!==1||c!==e[0]))if(r)l=!0;else{let h=o*i,u=h-i,d=h+
i;for(let p=0;p!==i;++p){let m=t[h+p];if(m!==t[u+p]||m!==t[d+p]){l=!0;break}}}if(l){if(o!==s){e[s]=e[o];let h=o*i,u=s*i;for(let d=0;d!==i;++d)t[u+d]=t[h+
d]}++s}}if(a>0){e[s]=e[a];for(let o=a*i,l=s*i,c=0;c!==i;++c)t[l+c]=t[o+c];++s}return s!==e.length?(this.times=e.slice(0,s),this.values=t.slice(0,s*i)):
(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);return i.createInterpolant=
this.createInterpolant,i}};si.prototype.TimeBufferType=Float32Array,si.prototype.ValueBufferType=Float32Array,si.prototype.DefaultInterpolation=yu;var Yr=class extends si{constructor(e,t,i){
super(e,t,i)}};Yr.prototype.ValueTypeName="bool",Yr.prototype.ValueBufferType=Array,Yr.prototype.DefaultInterpolation=Sl,Yr.prototype.InterpolantFactoryMethodLinear=
void 0,Yr.prototype.InterpolantFactoryMethodSmooth=void 0;var nd=class extends si{};nd.prototype.ValueTypeName="color";var id=class extends si{};id.prototype.
ValueTypeName="number";var rd=class extends ts{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.
valueSize,l=(i-t)/(r-t),c=e*o;for(let h=c+o;c!==h;c+=4)ct.slerpFlat(a,0,s,c-o,s,c,l);return a}},Xl=class extends si{InterpolantFactoryMethodLinear(e){
return new rd(this.times,this.values,this.getValueSize(),e)}};Xl.prototype.ValueTypeName="quaternion",Xl.prototype.InterpolantFactoryMethodSmooth=void 0;
var Zr=class extends si{constructor(e,t,i){super(e,t,i)}};Zr.prototype.ValueTypeName="string",Zr.prototype.ValueBufferType=Array,Zr.prototype.DefaultInterpolation=
Sl,Zr.prototype.InterpolantFactoryMethodLinear=void 0,Zr.prototype.InterpolantFactoryMethodSmooth=void 0;var ad=class extends si{};ad.prototype.ValueTypeName=
"vector";var sd=class{constructor(e,t,i){let r=this,a,s=!1,o=0,l=0,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){
l++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,l),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,l),o===l&&(s=!1,r.onLoad!==
void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return a?a(h):h},this.setURLModifier=function(h){
return a=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),
this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],m=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return m}return null}}},
Ox=new sd,od=class{constructor(e){this.manager=e!==void 0?e:Ox,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",
this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise((function(r,a){i.load(e,r,t,a)}))}parse(){}setCrossOrigin(e){return this.crossOrigin=
e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){
return this.requestHeader=e,this}};od.DEFAULT_MATERIAL_NAME="__DEFAULT";var Wl=class extends tn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new _e(e),this.intensity=t}dispose(){}copy(e,t){return super.
copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.
intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),
this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),
this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},jl=class extends Wl{constructor(e,t,i){
super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new _e(t)}copy(e,t){
return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Gh=new Pe,qf=new C,Yf=new C,ld=class{constructor(e){this.camera=e,this.intensity=1,
this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ae(512,512),this.map=null,this.mapPass=null,this.matrix=new Pe,this.autoUpdate=
!0,this.needsUpdate=!1,this._frustum=new $a,this._frameExtents=new ae(1,1),this._viewportCount=1,this._viewports=[new gt(0,0,1,1)]}getViewportCount(){
return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;qf.setFromMatrixPosition(e.matrixWorld),
t.position.copy(qf),Yf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Yf),t.updateMatrixWorld(),Gh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),
this._frustum.setFromProjectionMatrix(Gh),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Gh)}getViewport(e){return this._viewports[e]}getFrameExtents(){
return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.
intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){
let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),
this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).
object,delete e.camera.matrix,e}};var M_=new Pe,__=new C,b_=new C;var cd=class extends ld{constructor(){super(new Qa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ql=class extends Wl{constructor(e,t){super(e,
t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.target=new tn,this.shadow=new cd}dispose(){
this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var S_=new Pe,T_=new Pe,w_=new Pe;var E_=new C,A_=new ct,C_=new C,R_=new C;var P_=new C,I_=new ct,z_=new C,L_=new C;var Md="\\[\\]\\.:\\/",Bx=new RegExp("["+Md+"]","g"),kh="[^"+Md+"]",Fx="[^"+Md.replace("\\.","")+"]",Gx=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace(
"WC",kh)+/(WCOD+)?/.source.replace("WCOD",Fx)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",kh)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",kh)+"$"),
kx=["material","materials","bones","map"],Et=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.
parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?
new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Bx,"")}static parseTrackName(e){let t=Gx.exec(e);if(t===
null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},
r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let a=i.nodeName.substring(r+1);kx.indexOf(a)!==-1&&(i.nodeName=i.nodeName.substring(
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
this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Et.Composite=class{constructor(n,e,t){let i=t||Et.parseTrackName(
e);this._targetGroup=n,this._bindings=n.subscribe_(e,i)}getValue(n,e){this.bind();let t=this._targetGroup.nCachedObjects_,i=this._bindings[t];i!==void 0&&
i.getValue(n,e)}setValue(n,e){let t=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=t.length;i!==r;++i)t[i].setValue(n,e)}bind(){let n=this.
_bindings;for(let e=this._targetGroup.nCachedObjects_,t=n.length;e!==t;++e)n[e].bind()}unbind(){let n=this._bindings;for(let e=this._targetGroup.nCachedObjects_,
t=n.length;e!==t;++e)n[e].unbind()}},Et.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Et.prototype.Versioning={None:0,
NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Et.prototype.GetterByBindingType=[Et.prototype._getValue_direct,Et.prototype._getValue_array,Et.prototype._getValue_arrayElement,
Et.prototype._getValue_toArray],Et.prototype.SetterByBindingTypeAndVersioning=[[Et.prototype._setValue_direct,Et.prototype._setValue_direct_setNeedsUpdate,
Et.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_array,Et.prototype._setValue_array_setNeedsUpdate,Et.prototype._setValue_array_setMatrixWorldNeedsUpdate],
[Et.prototype._setValue_arrayElement,Et.prototype._setValue_arrayElement_setNeedsUpdate,Et.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],
[Et.prototype._setValue_fromArray,Et.prototype._setValue_fromArray_setNeedsUpdate,Et.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var D_=new Float32Array(1);var U_=new Pe;var N_=new ae;var O_=new C,B_=new C;var F_=new C;var G_=new C,k_=new Pe,V_=new Pe;var H_=new C,X_=new _e,W_=new _e;var j_=new C,q_=new C,Y_=new C;var Z_=new C,J_=new Qs;var K_=new oi;var $_=new C;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}})),typeof window<"u"&&(window.__THREE__?
console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var X=(n,e=1)=>{let t=new _e(n);return[t.r*e,t.g*e,t.b*e]},bt=new C,_d=new Pe,K=(n=0,e=0,t=0,i=0,r=0,a=0,s=1)=>new Pe().compose(new C(n,e,t),new ct().
setFromEuler(new Tt(r,i,a,"YXZ")),new C(s,s,s)),ze=class{constructor(){this.p=[],this.n=[],this.c=[],this.uv=[]}v3(e,t){return bt.set(...t),e&&bt.applyMatrix4(
e),[bt.x,bt.y,bt.z]}tri(e,t,i,r,a=r,s=r,o,l,c){if(!o){let h=t[0]-e[0],u=t[1]-e[1],d=t[2]-e[2],p=i[0]-e[0],m=i[1]-e[1],g=i[2]-e[2],f=[u*g-d*m,d*p-h*g,h*
m-u*p],v=Math.hypot(...f)||1;o=l=c=f.map(x=>x/v)}this.p.push(...e,...t,...i),this.n.push(...o,...l,...c),this.c.push(...r,...a,...s),this.uv.push(0,0,
0,0,0,0)}quad(e,t,i,r,a,s=a){this.tri(e,t,i,a,a,s),this.tri(e,i,r,a,s,s)}poli(e,t,i){let r=t.map(a=>this.v3(e,a));for(let a=1;a<r.length-1;a++)this.tri(
r[0],r[a],r[a+1],i)}box(e,t,i,r,a,{ao:s=.55,su:o=1.12,y0:l=0}={}){let c=t/2,h=r/2,u=a.map(f=>f*s),d=a.map(f=>f*o),p=(f,v,x)=>this.v3(e,[f,v,x]),m=l,g=l+
i;return this.quad(p(-c,m,h),p(c,m,h),p(c,g,h),p(-c,g,h),u,a),this.quad(p(c,m,-h),p(-c,m,-h),p(-c,g,-h),p(c,g,-h),u,a),this.quad(p(c,m,h),p(c,m,-h),p(
c,g,-h),p(c,g,h),u,a),this.quad(p(-c,m,-h),p(-c,m,h),p(-c,g,h),p(-c,g,-h),u,a),this.quad(p(-c,g,h),p(c,g,h),p(c,g,-h),p(-c,g,-h),d),this}cil(e,t,i,r,a,s,{
ao:o=.6,su:l=1.1,y0:c=0,tappo:h=!0}={}){let u=s.map(f=>f*o),d=s.map(f=>f*l),p=new We().setFromMatrix4(e||_d),m=(f,v,x)=>this.v3(e,[Math.cos(f)*v,x,Math.
sin(f)*v]),g=f=>(bt.set(Math.cos(f)*r,t-i,Math.sin(f)*r).applyMatrix3(p).normalize(),[bt.x,bt.y,bt.z]);for(let f=0;f<a;f++){let v=f/a*Math.PI*2,x=(f+1)/
a*Math.PI*2,y=m(v,t,c),M=m(x,t,c),b=m(x,i,c+r),_=m(v,i,c+r),S=g(v),T=g(x);this.tri(y,b,M,u,s,u,S,T,T),this.tri(y,_,b,u,s,s,S,S,T),h&&this.tri(this.v3(
e,[0,c+r,0]),b,_,d)}return this}sfera(e,t,i,r=14,{y:a=0,ao:s=.7}={}){let o=new We().setFromMatrix4(e||_d),l=Math.ceil(r*.6),c=(h,u)=>{let d=u/r*Math.PI*
2,p=h/l*Math.PI,m=[Math.sin(p)*Math.cos(d),Math.cos(p),Math.sin(p)*Math.sin(d)],g=i.map(f=>f*(s+(1-s)*(m[1]*.5+.5)));return bt.set(...m).applyMatrix3(
o).normalize(),[this.v3(e,[m[0]*t,m[1]*t+a,m[2]*t]),g,[bt.x,bt.y,bt.z]]};for(let h=0;h<l;h++)for(let u=0;u<r;u++){let d=c(h,u),p=c(h+1,u),m=c(h+1,u+1),
g=c(h,u+1);h&&this.tri(d[0],g[0],m[0],d[1],g[1],m[1],d[2],g[2],m[2]),h<l-1&&this.tri(d[0],m[0],p[0],d[1],m[1],p[1],d[2],m[2],p[2])}return this}prisma(e,t,i,r,{
fianco:a=r,ao:s=.6}={}){let o=i/2,l=Math.max(...t.map(d=>d[1])),c=Math.min(...t.map(d=>d[1])),h=(d,p)=>p.map(m=>m*Vx(s,1.05,(d-c)/(l-c||1))),u=Ei.triangulateShape(
t.map(d=>new ae(...d)),[]);for(let d of u){let[p,m,g]=d.map(f=>t[f]);this.tri(this.v3(e,[p[0],p[1],o]),this.v3(e,[m[0],m[1],o]),this.v3(e,[g[0],g[1],o]),
h(p[1],a),h(m[1],a),h(g[1],a)),this.tri(this.v3(e,[g[0],g[1],-o]),this.v3(e,[m[0],m[1],-o]),this.v3(e,[p[0],p[1],-o]),h(g[1],a),h(m[1],a),h(p[1],a))}for(let d=0;d<
t.length;d++){let p=t[d],m=t[(d+1)%t.length],g=h(p[1],r),f=h(m[1],r),v=this.v3(e,[p[0],p[1],o]),x=this.v3(e,[p[0],p[1],-o]),y=this.v3(e,[m[0],m[1],-o]),
M=this.v3(e,[m[0],m[1],o]);this.tri(v,x,y,g,g,f),this.tri(v,y,M,g,f,f)}return this}geo(){let e=new Be;return e.setAttribute("position",new Te(this.p,3)),
e.setAttribute("normal",new Te(this.n,3)),e.setAttribute("color",new Te(this.c,3)),e}},Vx=(n,e,t)=>n+(e-n)*t;function it(n,e,t,{srgb:i=!0,rep:r=!1,pix:a=!1}={}){
let s=document.createElement("canvas");s.width=n,s.height=e;let o=s.getContext("2d");t(o,n,e);let l=new Ol(s);return i&&(l.colorSpace=cn),r&&(l.wrapS=
l.wrapT=mr),a?(l.magFilter=On,l.minFilter=ai,l.generateMipmaps=!1):l.anisotropy=8,l.ctx=o,l}var $l=5,dt=n=>{$l=n},ie=()=>($l=Math.imul($l,1664525)+1013904223>>>
0,$l/4294967296);ze.prototype.da=function(n,e,t,{ao:i=1,su:r=1}={}){let a=e.index?e.toNonIndexed():e,s=a.attributes.position,o=a.attributes.normal,l=new We().
setFromMatrix4(n||_d);e.computeBoundingBox();let c=e.boundingBox.min.y,h=e.boundingBox.max.y-c||1;for(let u=0;u<s.count;u++){bt.fromBufferAttribute(s,
u);let d=(bt.y-c)/h,p=typeof t=="function"?t(bt.x,bt.y,bt.z):t,m=i+(r-i)*d;n&&bt.applyMatrix4(n),this.p.push(bt.x,bt.y,bt.z),bt.fromBufferAttribute(o,
u).applyMatrix3(l).normalize(),this.n.push(bt.x,bt.y,bt.z),this.c.push(p[0]*m,p[1]*m,p[2]*m),this.uv.push(0,0)}return this};ze.prototype.tornio=function(n,e,t,i,r){
return this.da(n,new Wt(e.map(a=>new ae(Math.max(1e-4,a[0]),a[1])),t),i,r)};function bd(n){return it(128,128,(e,t,i)=>{let r=n==="cono"?null:n==="riga"?e.createLinearGradient(0,0,0,i):e.createRadialGradient(64,64,0,64,64,64);if(r)
n==="riga"?(r.addColorStop(0,"rgba(255,255,255,0)"),r.addColorStop(.5,"rgba(255,255,255,1)"),r.addColorStop(1,"rgba(255,255,255,0)")):(r.addColorStop(
0,"rgba(255,255,255,1)"),r.addColorStop(.35,"rgba(255,255,255,.45)"),r.addColorStop(1,"rgba(255,255,255,0)")),e.fillStyle=r,e.fillRect(0,0,t,i);else{let a=e.
createImageData(t,i);for(let s=0;s<i;s++)for(let o=0;o<t;o++){let l=o/t,c=(s/i-.5)*2,h=.16+.62*l,u=Math.max(0,1-(c/h)**2)*Math.max(0,1-l)**1.3*Math.min(
1,l*9),d=(s*t+o)*4;a.data[d]=a.data[d+1]=a.data[d+2]=255,a.data[d+3]=u*255}e.putImageData(a,0,0)}},{srgb:!1})}var _m=.016666666666666666,ui=24,Ce=(n,e,t)=>Math.max(e,Math.min(t,n)),fe=(n,e,t)=>n+(e-n)*t,me=n=>(n=Ce(n,0,1),n*n*(3-2*n)),di=(n,e)=>(n%e+e)%e,bm=(n,e)=>Math.
atan2(Math.sin(n-e),Math.cos(n-e)),Sr=n=>{let e=n>>>0;return()=>(e=Math.imul(e,1664525)+1013904223>>>0,e/4294967296)};function Sm(n,e){let t=e.scena,i=new eo,{P:r,N:a,LUNG:s}=e.T;i.background=new _e(t.sfondo),i.fog=new Dl(t.nebbia.colore,t.nebbia.gara[0],t.nebbia.gara[1]);
let o=new eo;o.background=new _e(t.riflessi.fondo);for(let[d,p,m,g,f,v,x,y]of t.riflessi.luci){let M=new xe(new ht(g,f,v),new je({color:new _e(x).multiplyScalar(
y)}));M.position.set(d,p,m),o.add(M)}let l=new es(n);i.environment=l.fromScene(o,.03).texture,i.environmentIntensity=.55,l.dispose();let c={opaco:new we(
{vertexColors:!0,roughness:.72,metalness:0}),lucido:new we({vertexColors:!0,roughness:.24,metalness:.12}),cromo:new we({vertexColors:!0,roughness:.16,
metalness:.9,envMap:i.environment,envMapIntensity:1.9}),luce:new je({vertexColors:!0})},h={S:i,C:e,mat:c,luci:{},FO:new ze,FL:new ze,FC:new ze,FN:new ze,
sfTondo:bd("tondo")},u=bd("riga");return h.metti=(d,p,{ombra:m=!0,riceve:g=!0}={})=>{let f=new xe(d,p);return f.castShadow=m,f.receiveShadow=g,i.add(f),
f},h.alone=(d,p,m=u)=>new je({color:new _e(d),map:m,transparent:!0,opacity:p,blending:Mr,depthWrite:!1,side:Ot,fog:!0}),h.serie=(d,p)=>{let m=[],g=Math.
round(e.T.sDi(d)/s*a),f=p>d?Math.round(e.T.sDi(p)/s*a):a+Math.round(e.T.sDi(p)/s*a);for(;g<=f;g++)m.push(g);return m},h.nastro=(d,p,m,g,f)=>{let v=[],
x=[],y=[];d.forEach((_,S)=>{let T=r[di(_,a)],D=(T.h??0)+g,O=typeof p=="function"?p(T):p;v.push(T.x+T.nx*(O-m),D,T.z+T.nz*(O-m),T.x+T.nx*(O+m),D,T.z+T.
nz*(O+m)),x.push(S*.1,0,S*.1,1),S&&y.push(S*2-2,S*2-1,S*2,S*2-1,S*2+1,S*2)});let M=new Be;M.setAttribute("position",new Te(v,3)),M.setAttribute("uv",new Te(
x,2)),M.setIndex(y);let b=new xe(M,f);return b.renderOrder=2,i.add(b),b},h.chiudi=()=>{h.metti(h.FO.geo(),c.opaco),h.metti(h.FL.geo(),c.lucido),h.metti(
h.FC.geo(),c.cromo),h.metti(h.FN.geo(),c.luce,{ombra:!1,riceve:!1}),h.tri=["FO","FL","FC","FN"].map(d=>h[d].p.length/9|0)},h}var Tm=.42;function wm(n){let e=n.length/3,t=[];for(let i of[1,-1])for(let r of[1,-1]){let a=9,s=-9,o=0;for(let l=0;l<e;l++){let c=n[l*3]*i,h=n[l*3+2]*
r;n[l*3+1]>.03||c<.12||h<.1||(a=Math.min(a,c),s=Math.max(s,c),o=Math.max(o,h))}t.push(s>0?{a:i*(a+s)/2,b:r*(o-.03)}:{a:i*.33,b:r*.24})}return t}function Em(n,e,t,i,r){
let a=Math.cos(i),s=Math.sin(i),o=r(e,t);return n.map(({a:l,b:c})=>{let h=r(e+a*l-s*c,t+s*l+a*c);return Math.abs(h-o)>Tm?o:h})}function Am(n,e){let t=(n[0].
a+n[1].a-n[2].a-n[3].a)/2,i=(n[0].b-n[1].b+n[2].b-n[3].b)/2;return{bec:Ce(Math.atan2((e[0]+e[1]-e[2]-e[3])/2,t),-.7,.7),rol:Ce(-Math.atan2((e[0]-e[1]+
e[2]-e[3])/2,i),-.5,.5)}}function Cm(n,e,t,i,r,a,s,o){let l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),u=Math.sin(s),d=Math.cos(a),p=Math.sin(a),m=0;for(let{
a:g,b:f}of n){let v=g*h,x=g*u*p+f*d,y=o(e+l*v-c*x,i+c*v+l*x),M=y-(t+g*u*d-f*p);M>m&&y-t<Tm&&(m=M)}return m}var Ql=new Map,Rm=52,zm=[1.12,1.25,1.12,1.5,1.12];/* RC17 visual-only calibration: align active 3D meshes to the accepted new 2D race proportions (Scatto 100 × 90). One-time decode before bounds and wheel anchors; no physics or atlas changes. */
const TTRVisualScale3D=Object.freeze({"scatto":[1.0,1.0],"tuono":[0.9066727605118831,1.0099076406381193],"polvere":[0.904572564612326,0.9650395165039517],"turbovan":[0.8963064295485638,0.911630160213156],"aero":[0.9999201277955273,0.9952135577693805],"enduro":[0.9999095636445852,0.9954475308641976],"brezza":[0.9999760593727555,0.9954663160830245],"volt":[0.9998991935483872,0.9954298964059987],"roccia":[0.7582056892778993,0.8429056347589953],"martello":[0.8923915085478114,0.8459394773941838],"lampo":[0.9455595026642984,1.0899158576051782],"titan":[0.8698529411764706,1.002058332362422],"hotflash":[1.0,0.9904134264751111],"metrocab":[0.9287628865979382,1.111999651552768],"interceptor":[0.9730028676771815,1.1904206768785865],"retrosprint":[0.9999760593727555,0.9952245862884163],"apex":[0.847909682508381,0.9855577327817694],"tempesta":[0.927,1.0943459028598956],"neon":[0.8849541284403669,1.1297740040310476],"behemoth":[0.9961772371850565,1.0376313276026743]});
function TTRAlignVisualMesh(id,position,normal,smooth){
 const factor=TTRVisualScale3D[id];if(!factor)return;
 const [x,z]=factor,ix=1/x,iz=1/z;
 for(let k=0;k<position.length;k+=3){position[k]*=x;position[k+2]*=z;}
 for(const attr of [normal,smooth])for(let k=0;k<attr.length;k+=3){
   const nx=attr[k]*ix,ny=attr[k+1],nz=attr[k+2]*iz,den=Math.sqrt(nx*nx+ny*ny+nz*nz);
   if(den>0){attr[k]=nx/den;attr[k+1]=ny/den;attr[k+2]=nz/den;}
 }
}
/* Wheel details appended after legacy vertex IDs. Preserve the existing visual contact anchors. */
const TTRNativeWheelBaseCounts=Object.freeze({"aero":39714,"brezza":17304,"enduro":45901,"hotflash":4998,"lampo":14764,"retrosprint":21497,"roccia":4823,"scatto":4478,"tuono":28119,"turbovan":10283,"volt":37135});
// Apex's high-detail wheel replacement on the mirrored (negative Z) side
// retained the original winding after mirroring. Front-side culling and the
// B contour therefore saw the inside of these tyres. Repair only its appended
// wheel vertices/triangles; the approved body, wheel positions and paint stay intact.
function ttrFixApexWheelWinding(id,positions,normals,smooth,indices){
 const count=positions.length/3;
 if(id!=="apex"||(count!==7852&&count!==7042))return;
 const revised=count===7042,base=revised?0:4286;
 // R42 S3 has compact reindexed wheel geometry. Restrict its candidate
 // region to full outer wheel components, well clear of the chassis center.
 const candidate=v=>v>=base&&v<count&&positions[v*3+2]<(revised?-.20:0)&&(!revised||Math.abs(positions[v*3])>.23);
 // Weld only matching positions of the mirrored, appended wheel parts.
 // Their tyre/rim shells are inside out; the small spokes and hubs already
 // have correct winding, so flipping the entire wheel would break those.
 const parent=new Int32Array(count),byPosition=new Map();
 function find(v){while(parent[v]!==v){parent[v]=parent[parent[v]];v=parent[v];}return v;}
 function join(a,b){parent[find(b)]=find(a);}
 for(let v=base;v<count;v++)if(candidate(v)){
  parent[v]=v;const j=v*3,k=positions[j]+','+positions[j+1]+','+positions[j+2];
  if(byPosition.has(k))join(v,byPosition.get(k));else byPosition.set(k,v);
 }
 const triangles=[];
 for(let i=0;i<indices.length;i+=3){const a=indices[i],b=indices[i+1],c=indices[i+2];if(candidate(a)&&candidate(b)&&candidate(c)){
  join(a,b);join(a,c);triangles.push(i);
 }}
 // Negative signed volume identifies inverted closed components. The
 // unscaled asset coordinates are used to make the correction deterministic.
 const volume=new Map(),faceCount=new Map();
 for(const i of triangles){const a=indices[i]*3,b=indices[i+1]*3,c=indices[i+2]*3,root=find(indices[i]);
  const ax=positions[a],ay=positions[a+1],az=positions[a+2],bx=positions[b],by=positions[b+1],bz=positions[b+2],cx=positions[c],cy=positions[c+1],cz=positions[c+2];
  const signed=ax*(by*cz-bz*cy)+ay*(bz*cx-bx*cz)+az*(bx*cy-by*cx);
  volume.set(root,(volume.get(root)||0)+signed);
  faceCount.set(root,(faceCount.get(root)||0)+1);
 }
 // S3 contains two tyre shells (576 faces each) and six outer rim rings
 // (192 each), all mirrored. Require the exact audited topology before
 // repairing anything: no arbitrary faces or newer mesh revision touched.
 const inverted=new Set([...volume].filter(([root,v])=>v< -1e-8&&(!revised||[192,576].includes(faceCount.get(root)))).map(([v])=>v));
 if(revised&&(inverted.size!==8||[...inverted].reduce((n,k)=>n+faceCount.get(k),0)!==2304))return;
 for(let v=base;v<count;v++)if(candidate(v)&&inverted.has(find(v)))for(let k=0;k<3;k++){
  const j=v*3+k;normals[j]=-normals[j];smooth[j]=-smooth[j];
 }
 for(const i of triangles)if(inverted.has(find(indices[i]))){
  const q=indices[i+1];indices[i+1]=indices[i+2];indices[i+2]=q;
 }
}
// S13.1: exact printed UV and textures from the approved GLB. No R4 projection.
const TTRBehemothS131Paints=Object.freeze(["69c518","e8452e","2f8bdf","f78224","f5eff0","a930e5","414856","eb3d93","d6a53d"]);
async function ttrLoadBehemothS131(data,root){
 const uvRequest=fetch(root+"behemoth-s131-uv.bin?v=r53-s131").then(r=>{if(!r.ok)throw Error("Mini Behemoth UV "+r.status);return r.arrayBuffer()});
 const textures=new Map();
 await Promise.all(TTRBehemothS131Paints.map(key=>new Promise((resolve,reject)=>{
  const image=new Image();image.onload=()=>{const tex=new Ol(image);tex.colorSpace=cn;tex.flipY=false;tex.needsUpdate=true;textures.set(key,tex);resolve();};image.onerror=()=>reject(Error("Mini Behemoth paint "+key));image.src=root+"behemoth-s131/"+(key==="f78224"?"f9b529":key)+".png?v=r58-palette";
 })));
 return Hx(data,"behemoth",await uvRequest,textures);
}
function ttrBehemothFlameGeometry(g,uv,textures){
 if(!uv||uv.byteLength!==g.attributes.position.count*8)throw Error("Mini Behemoth S13.1 UV mismatch");
 g.setAttribute("ttrS131UV",new lt(new Float32Array(uv),2));g.userData.flame="69c518";g.userData.flameTextures=textures;
}
function ttrBehemothFlameMaterial(n,g){
 const key=g.userData.flame,tex=g.userData.flameTextures?.get(key)||g.userData.flameTextures?.get("69c518");
 if(!tex)throw Error("Mini Behemoth S13.1 paint unavailable");
 const cache=n.matBehemothFlames??(n.matBehemothFlames=new Map());
 if(cache.has(key))return cache.get(key);
 const mat=n.matAuto.map(source=>{
  const m=source.clone();m.side=Ot;
  m.customProgramCacheKey=()=> "ttr_behemoth_s131_uv";
  m.onBeforeCompile=shader=>{
   shader.uniforms.ttrS131Paint={value:tex};
   shader.vertexShader=shader.vertexShader.replace("#include <common>","#include <common>\nattribute vec2 ttrS131UV; varying vec2 ttrS131V;").replace("#include <begin_vertex>","#include <begin_vertex>\nttrS131V=ttrS131UV;");
   shader.fragmentShader=shader.fragmentShader.replace("#include <common>","#include <common>\nuniform sampler2D ttrS131Paint; varying vec2 ttrS131V;").replace("#include <color_fragment>","#include <color_fragment>\nif(ttrS131V.x>=0.0) diffuseColor.rgb=texture2D(ttrS131Paint,ttrS131V).rgb;");
  };return m;
 });cache.set(key,mat);return mat;
}
// These exact approved meshes have mirrored single-sided panels. At 50°
// rear/side views otherwise lose actual paint, glass or detail (not a light
// intensity problem). Keep the original material response on both faces.
const TTRNativeDoubleSidedCars=new Set(["tuono","turbovan","retrosprint","brezza","metrocab","volt","enduro","apex","lampo","tempesta","martello","neon","titan","campanella","cava"]);
function Hx(n,id,uv,textures){let e=new DataView(n);if(e.getUint32(0)!==1414812211)throw Error("modello non riconos\
ciuto");let t=e.getUint32(4,!0),i=[8,12,16].map(p=>e.getUint32(p,!0)),r=20,a=new _e,s=new Float32Array(t*3),o=new Float32Array(t*3),l=new Float32Array(
t*3),c=new Float32Array(t*3),h=new Uint8Array(t*4);for(let p=0;p<t;p++){let m=r+p*16;for(let f=0;f<3;f++)s[p*3+f]=e.getInt16(m+f*2,!0)/8192,o[p*3+f]=e.
getInt8(m+6+f)/127,l[p*3+f]=e.getInt8(m+9+f)/127;let g=e.getUint8(m+15);for(let f=0;f<3;f++)h[p*4+f]=e.getUint8(m+12+f);h[p*4+3]=g<3?255-g:g,Lm(c,p,h,
zm[g],a)}const ix=new Uint16Array(n.slice(r+t*16));ttrFixApexWheelWinding(id,s,o,l,ix);TTRAlignVisualMesh(id,s,o,l);let u=new Be;u.setAttribute("position",new lt(s,3)),u.setAttribute("normal",new lt(o,3)),u.setAttribute("liscia",new lt(l,3)),u.setAttribute(
"color",new lt(c,3)),u.setIndex(new lt(ix,1));let d=0;return i.forEach((p,m)=>{p&&u.addGroup(d,p,m),d+=p}),u.computeBoundingBox(),
u.computeBoundingSphere(),u.userData.crudi=h,u.userData.sourceDoubleSided=TTRNativeDoubleSidedCars.has(id),id==="behemoth"&&ttrBehemothFlameGeometry(u,uv,textures),u.userData.ruote=wm(s.subarray(0,(TTRNativeWheelBaseCounts[id]??t)*3)),u}var Lm=(n,e,t,i,r)=>{r.setRGB(t[e*4]/255,t[e*4+1]/255,t[e*4+2]/255,cn),n[e*3]=r.r*i,n[e*3+1]=r.g*i,n[e*
3+2]=r.b*i};function ttrS16Paint(car){
 const id=car.profile.id;
 if(car.r37Livery===id+"-gold-r45")return id==="behemoth"?"#d6a53d":"#d5a338";
 return car.variantAccent;
}
function Dm(n,e,t,i){var u;let r=window.TTRResultVisuals?.tintMesh,a=(u=n.userData).vernici??(u.vernici=new Map);if(!t||!r)return n;if(a.
has(t))return a.get(t);let{crudi:s}=n.userData,o=s.slice();if(!r(o,e,t,i))return n;let l=n.attributes.color.array.slice(),c=new _e,h=new Be;h.userData.sourceDoubleSided=n.userData.sourceDoubleSided;
 if(t==="#d5a338"||t==="#d6a53d"){
  const gold=new Uint8Array(s.length/4);
  for(let k=0;k<s.length;k+=4){
   if(s[k+3]!==255||o[k]<=o[k+2]+24||o[k]<o[k+1]||o[k+1]<o[k+2])continue;
   if(s[k]!==o[k]||s[k+1]!==o[k+1]||s[k+2]!==o[k+2])gold[k/4]=1;
  }
  h.setAttribute("ttrGold",new lt(gold,1));
 }
 for(let d=0;d<
o.length/4;d++)s[d*4+3]>200&&Lm(l,d,o,zm[255-s[d*4+3]],c);for(let d of["position","normal","liscia"])h.setAttribute(d,n.attributes[d]);if(n.userData.flame){h.setAttribute("ttrS131UV",n.attributes.ttrS131UV);h.userData.flameTextures=n.userData.flameTextures;h.userData.flame=String(t).replace(/^#/,"").toLowerCase();if(/^(f9b529|eca91f)$/.test(h.userData.flame))h.userData.flame="f78224";}h.setAttribute(
"color",new lt(l,3)),h.setIndex(n.index);for(let d of n.groups)h.addGroup(d.start,d.count,d.materialIndex);return h.boundingBox=n.boundingBox,h.boundingSphere=
n.boundingSphere,a.set(t,h),h}function oo(n,e,t=""){if(!Ql.has(n)){let i=fetch(`${e}${n}.bin${t&&"?v="+t+"-r25-catalogue"+(n==="turbovan"?"-s15-lamiera":n==="roccia"?"-s15-ruote":n==="titan"?"-s16-seam":n==="tuono"?"-s17-scoop":n==="polvere"?"-s17-azzurro":n==="retrosprint"?"-s161-centre":/^(lampo|metrocab|tempesta|neon|campanella)$/.test(n)?"-s18-front":n==="behemoth"?"-r53-s131":n==="cava"?"-r53-s12":n==="apex"?"-r49-s9":n==="martello"?"-r47-s8":/^(?:apex|campanella|interceptor|martello|metrocab|neon|polvere|tempesta|titan)$/.test(n)?"-r42-models":"")}`).then(r=>{if(!r.ok)throw Error(`auto ${n}: ${r.
status}`);return r.arrayBuffer()}).then(data=>n==="behemoth"?ttrLoadBehemothS131(data,e):Hx(data,n));i.catch(()=>Ql.delete(n)),Ql.set(n,i)}return Ql.get(n)}var Xx=()=>it(64,64,n=>{let e=n.createRadialGradient(
32,32,0,32,32,32);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.55,"rgba(255,255,255,.85)"),e.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=
e,n.fillRect(0,0,64,64)},{srgb:!1});/* S16. One exterior ink pass per car. B uses 1.75 px at 60 px per world unit. */
function Wx(n){n.matAuto??(n.matAuto=[new we({vertexColors:!0,roughness:.38,metalness:.12}),
new we({vertexColors:!0,roughness:.75}),new je({vertexColors:!0})]);for(let e of n.matAuto)Object.assign(e,{stencilWrite:!0,stencilFunc:cm,stencilZPass:om});
n.contorno??(n.contorno=new yn({side:Ot,stencilWrite:!0,stencilFunc:lm,uniforms:{s:{value:.00175}},vertexShader:"attribute vec3 liscia;uniform float s;\
void main(){vec4 q=modelViewMatrix*vec4(position,1.);vec3 n=normalize(normalMatrix*liscia);q.xyz+=n*(s*16.666667);q.xyz*=1.-.1/length(q.xyz);gl_Position=proj\
ectionMatrix*q;}",fragmentShader:"void main(){gl_FragColor=vec4(.004,.006,.014,1.);\n#include <colorspace_fragment>\n}"})),n.contornoForte??(n.contornoForte=n.contorno),n.matSagoma??
(n.matSagoma=new yn({uniforms:{c:{value:new _e(n.C.scena.freccia||"#5dffd0")}},vertexShader:"void main(){vec4 q=modelViewMatrix*vec4(position,1.);q.xy\
z*=1.-1./length(q.xyz);gl_Position=projectionMatrix*q;}",fragmentShader:"uniform vec3 c;void main(){gl_FragColor=vec4(c,.5);}",blending:Jf,depthFunc:hd,
depthWrite:!1})),n.matOmbra??(n.matOmbra=new je({map:Xx(),color:"#1a0c08",transparent:!0,opacity:.62,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3}))}
var Pm=(n,e,t)=>{let i=o=>o>.008856?Math.cbrt(o):7.787*o+.13793103448275862,r=i((n*.4124+e*.3576+t*.1805)/.95047),a=i(n*.2126+e*.7152+t*.0722),s=i((n*
.0193+e*.1192+t*.9505)/1.08883);return[116*a-16,500*(r-a),200*(a-s)]};function Im(n,e){let t=n.attributes.color,i=n.attributes.position,r=n.index,a=n.
groups[0]?.count??r.count,s=new _e(e),o=Pm(s.r,s.g,s.b),l=new C,c=new C,h=new C,u=0,d=0;for(let p=0;p<a;p+=3){let[m,g,f]=[0,1,2].map(y=>r.getX(p+y));l.
fromBufferAttribute(i,m),c.fromBufferAttribute(i,g),h.fromBufferAttribute(i,f);let v=Math.max(0,c.sub(l).cross(h.sub(l)).y),x=Pm(t.getX(m)*.88,t.getY(
m)*.88,t.getZ(m)*.88);u+=v*Math.hypot(x[0]-o[0],x[1]-o[1],x[2]-o[2]),d+=v}return u/(d||1)}// RC34 visual only: the spherical shell encloses the actual model, not its ground footprint.
function shieldBubbleBounds(geometry){
 const b=geometry.boundingBox,c=b.getCenter(new C),a=geometry.attributes.position;
 // Equal X/Y/Z radii produce a genuinely round enclosure, with a modest body clearance.
 let extent=.04*.04;
 for(let k=0;k<a.count;k++){const x=a.getX(k)-c.x,y=a.getY(k)-c.y,z=a.getZ(k)-c.z;extent=Math.max(extent,x*x+y*y+z*z);}
 const radius=Math.sqrt(extent)*1.10;return {center:c,radii:new C(radius,radius,radius)};
}
function makeShieldBubble(body){
 const b=body.userData.shieldBounds,mat=new yn({transparent:true,depthWrite:false,depthTest:true,toneMapped:false,uniforms:{strength:{value:.94}},
  vertexShader:"varying vec3 nrm;varying vec3 eye;void main(){vec4 p=modelViewMatrix*vec4(position,1.);nrm=normalMatrix*normal;eye=-p.xyz;gl_Position=projectionMatrix*p;}",
  fragmentShader:"uniform float strength;varying vec3 nrm;varying vec3 eye;void main(){vec3 n=normalize(nrm);float rim=pow(1.-clamp(dot(n,normalize(eye)),0.,1.),2.2);float shine=pow(max(0.,dot(n,normalize(vec3(-.45,.65,.62)))),20.);vec3 color=mix(vec3(.13,.76,.93),vec3(.78,.98,1.),clamp(rim*.76+shine,0.,1.));gl_FragColor=vec4(color,strength*(.045+.61*rim+.27*shine));}"});
 const shell=new xe(new At(1,24,14),mat);shell.position.copy(b.center);shell.scale.copy(b.radii);shell.renderOrder=5;shell.castShadow=false;shell.receiveShadow=false;return shell;
}
// Some approved native meshes contain mirrored paint/glass/detail faces.
 // Restore their surface visibility selectively; Three corrects
 // back-face lighting, while stencil contour and cast/receive shadows remain.
// S16. Gold is restricted to the selected paint slots. A single additional
// byte per vertex drives roughness and reflection in the existing body pass.
function ttrFinishGold(source,flames){
 const materials=source.slice();
 const body=source[0].clone(),previous=source[0].onBeforeCompile.bind(source[0]);
 body.customProgramCacheKey=()=>flames?"s16-gold-flames":"s16-gold";
 body.onBeforeCompile=(shader,renderer)=>{
  previous(shader,renderer);
  shader.vertexShader=shader.vertexShader
   .replace("#include <common>","#include <common>\nattribute float ttrGold; varying float ttrCoat;")
   .replace("#include <begin_vertex>","#include <begin_vertex>\nttrCoat=ttrGold;");
  const mask=flames?"(ttrS131V.x>=0.0 ? smoothstep(0.06,0.28,diffuseColor.r-diffuseColor.b) : ttrCoat)":"ttrCoat";
  shader.fragmentShader=shader.fragmentShader
   .replace("#include <common>","#include <common>\nvarying float ttrCoat;")
   .replace("#include <roughnessmap_fragment>","#include <roughnessmap_fragment>\nfloat ttrMetal="+mask+";roughnessFactor=mix(roughnessFactor,0.235,ttrMetal);")
   .replace("#include <metalnessmap_fragment>","#include <metalnessmap_fragment>\nmetalnessFactor=mix(metalnessFactor,0.46,ttrMetal);")
   .replace("#include <opaque_fragment>",`if(ttrMetal>0.0){
    vec3 shine=reflect(-normalize(vViewPosition),normal);
    float band=1.0-smoothstep(0.03,0.27,abs(shine.y+0.38*shine.x-0.37));
    float edge=pow(1.0-clamp(dot(normal,normalize(vViewPosition)),0.0,1.0),2.6);
    vec3 gold=outgoingLight*vec3(1.17,1.12,0.95)+diffuseColor.rgb*0.36+vec3(1.0,0.84,0.46)*(0.31*band+0.34*edge);
    outgoingLight=mix(outgoingLight,gold,ttrMetal);
   }
   #include <opaque_fragment>`);
 };
 materials[0]=body;
 return materials;
}
function ttrNativeCarMaterial(n,g){
 const flame=g.userData.flame;
 const source=flame?ttrBehemothFlameMaterial(n,g):g.userData.sourceDoubleSided?
  (n.matAutoDoubleSided??=n.matAuto.map(source=>{const m=source.clone();m.side=Ot;return m;})):n.matAuto;
 if(!g.attributes.ttrGold)return source;
 const cache=n.matS16Gold??=new Map();
 if(!cache.has(source))cache.set(source,ttrFinishGold(source,!!flame));
 return cache.get(source);
}
// Circuit-specific prepara() recalibrates the common body material after
// Um creates the cars; copy those exact values into the double-sided variant.
function ttrSyncNativeCarMaterials(n){
 if(n.matS16Gold)for(const m of n.matS16Gold.values()){
  const body=m[0],side=body.side;
  body.copy(n.matAuto[0]);body.side=side;body.needsUpdate=true;
 }
 for(const mats of [n.matAutoDoubleSided,...(n.matBehemothFlames?.values()||[])])if(mats)for(let k=0;k<mats.length;k++){const m=mats[k];m.copy(n.matAuto[k]);m.side=Ot;m.needsUpdate=true;}
}
function Um(n,e,t=1){var u;Wx(n);let i=new Mt,r=new xe(e,ttrNativeCarMaterial(n,e)),
a=Im(e,n.strada||"#808080"),s=new xe(e,a<Rm?n.contornoForte:n.contorno),o=e;r.castShadow=!0,r.receiveShadow=!0;let l=new xe(e,n.matSagoma);r.renderOrder=
2,s.renderOrder=2.5,l.renderOrder=1,l.visible=!1,i.add(r,s,l),r.onBeforeRender=s.onBeforeRender=(d,p,m,g,f)=>{f.stencilRef=t};let c=e.boundingBox,h=new xe(
new tt((c.max.x-c.min.x)*1.5,(c.max.z-c.min.z)*1.62).rotateX(-Math.PI/2),n.matOmbra);return h.position.y=.022,h.renderOrder=3,i.add(h),i.userData={ombra:h,
sagoma:l,stacco:a,corpo:r,lungo:c.max.x-c.min.x,largo:c.max.z-c.min.z,alto:c.max.y,shieldBounds:e.userData.shieldBounds??(e.userData.shieldBounds=shieldBubbleBounds(e)),ruote:(u=e.userData).ruote??(u.ruote=wm(e.attributes.position.array)),
libera(){n.S.remove(i),e.dispose(),o.dispose(),h.geometry.dispose()},vesti(d=e){if(d===o)return;o=r.geometry=s.geometry=l.geometry=d;r.material=ttrNativeCarMaterial(n,d);let p=i.userData.
stacco=Im(d,n.strada||"#808080");s.material=p<Rm?n.contornoForte:n.contorno}},n.S.add(i),i}var jx=new ct,qx=new C(0,0,1),Tr=new Pe,Jn=new ct,ea=new C,is=new C,ec=new Tt(0,0,0,"YXZ"),Nm=new C(1,1,1),tc=new _e,Yx=new C(1,0,0),ta=new Pe().makeScale(
0,0,0),Om=(n,e=n.count)=>{for(let t=0;t<e;t++)n.setMatrixAt(t,ta);return n.instanceMatrix.needsUpdate=!0,n};// R24: one consistent two-jaw clamp, in open and gripping poses. All geometry
// is vertex-coloured, instanced and purely cosmetic. Local +X is the arm axis.
const TTR_CLAW_COLORS=Object.freeze({rim:'#192d47',gold:'#e9b33b',goldHi:'#ffdc76',goldDark:'#b68126',steel:'#a8bacb',steelHi:'#dce8f0',steelDark:'#65798f',pin:'#41576d'});
function ttrClawPlate(g,points,y,h,inside,inset=.82){
 // Deliberate dark blue border around the metal/gold panel, physically built
 // into the model, not an oversized postprocess silhouette.
 let poly=points.map(p=>[p[0],p[1]]),area=poly.reduce((s,p,i)=>s+p[0]*poly[(i+1)%poly.length][1]-p[1]*poly[(i+1)%poly.length][0],0);if(area>0)poly.reverse();
 const cx=poly.reduce((s,p)=>s+p[0],0)/poly.length,cz=poly.reduce((s,p)=>s+p[1],0)/poly.length,edge=X(TTR_CLAW_COLORS.rim),top=poly.map(([x,z])=>[x,y+h,z]);
 for(let i=0;i<poly.length;i++){const j=(i+1)%poly.length,a=poly[i],b=poly[j];g.quad([a[0],y,a[1]],[b[0],y,b[1]],top[j],top[i],edge,edge);}
 g.poli(null,top,edge);g.poli(null,poly.map(([x,z])=>[cx+(x-cx)*inset,y+h+.0015,cz+(z-cz)*inset]),X(inside));
}
function ttrClawHead(closed=false){
 const G=new ze,C=TTR_CLAW_COLORS,disc=(x,y,z,r,h,c,n=10)=>ggCyl(G,null,x,y,z,r,h,X(c),r,n);
 // The angled shoulders, curved inward tips and bright inset remain legible
 // at normal race scale; both poses use exactly the same two-jaw construction.
 ttrClawPlate(G,[[-.055,-.104],[.075,-.104],[.113,-.066],[.113,.066],[.075,.104],[-.055,.104],[-.080,.070],[-.080,-.070]],-.052,.104,C.gold,.78);
 ggBox(G,null,-.035,.053,0,.095,.013,.112,X(C.goldHi));
 for(const side of [-1,1]){
  // Long curved fingers flare out around the target, then curl onto its flanks.
  // Reference target is .72 wide (Tuono). Tip inner surfaces grip +/- .36.
  // Paired ribbon sections, not a triangle fan (the curved finger is concave).
  // Each pair is [X, outer Z, inner Z], from the hinge to the rounded tip.
  const opened=[[.015,.100,.045],[.115,.390,.145],[.250,.710,.490],[.430,.850,.605],[.560,.820,.603],[.603,.762,.615],[.630,.682,.634]];
  const gripping=[[.015,.100,.045],[.110,.325,.145],[.240,.550,.360],[.420,.600,.366],[.560,.570,.354],[.603,.505,.355],[.630,.407,.360]];
  const sections=closed?gripping:opened,rim=X(C.rim),metal=X(C.steel);
  const point=([x,o,i],f,y)=>[x,y,side*(o+(i-o)*f)];
  const quad=(a,b,c,d,col,flip=false)=>{if((side>0)!==flip)G.quad(d,c,b,a,col,col);else G.quad(a,b,c,d,col,col);};
  for(let i=0;i<sections.length-1;i++){
   const a=sections[i],b=sections[i+1];
   quad(point(a,0,.052),point(a,1,.052),point(b,1,.052),point(b,0,.052),rim);
   quad(point(a,.06,.080),point(a,.94,.080),point(b,.94,.080),point(b,.06,.080),rim);
   if(i<sections.length-2){
    quad(point(a,.16,.082),point(a,.84,.082),point(b,.84,.082),point(b,.16,.082),X('#536983'));
    // Light silver inset has the same faceted silhouette and thin navy edging as the reference head.
    quad(point(a,.21,.084),point(a,.79,.084),point(b,.79,.084),point(b,.21,.084),metal);
   }
   for(const edge of [0,1]){
    const f=edge===0?.06:.94;
    quad(point(a,edge,-.067),point(a,edge,.052),point(b,edge,.052),point(b,edge,-.067),rim,edge===1);
    quad(point(a,edge,.052),point(a,f,.080),point(b,f,.080),point(b,edge,.052),rim,edge===1);
   }
   quad(point(a,0,-.067),point(b,0,-.067),point(b,1,-.067),point(a,1,-.067),rim);
  }
  for(const i of [0,sections.length-1]){
   const a=sections[i],flip=i!==0;
   quad(point(a,0,-.067),point(a,1,-.067),point(a,1,.052),point(a,0,.052),rim,flip);
   quad(point(a,0,.052),point(a,1,.052),point(a,.94,.080),point(a,.06,.080),rim,flip);
  }
  const highlight=closed?[[.27,.088,.438],[.48,.088,.470]]:[[.27,.088,.616],[.48,.088,.735]];
  ggRod(G,null,[highlight[0][0],highlight[0][1],side*highlight[0][2]],[highlight[1][0],highlight[1][1],side*highlight[1][2]],.012,X(C.steelHi),.012,6);
  disc(.055,.042,side*.091,.033,.014,C.rim);disc(.055,.056,side*.091,.022,.010,C.steelHi);ggBox(G,null,.055,.066,side*.091,.024,.004,.010,X(C.pin));
 }
 return G.geo();
}
// Two equal-topology jaw poses; interpolate their vertices/normals per instance.
// This keeps the gold housing and pivot fixed, rather than scaling the whole head.
function ttrClawAnimatedHead(){
 const g=ttrClawHead(false),closed=ttrClawHead(true);
 if(g.attributes.position.count!==closed.attributes.position.count)throw Error('Claw topology mismatch');
 g.morphAttributes.position=[closed.attributes.position.clone()];
 if(g.attributes.normal&&closed.attributes.normal)g.morphAttributes.normal=[closed.attributes.normal.clone()];
 g.morphTargetsRelative=false;closed.dispose();return g;
}
function ttrClawMount(){
 const G=new ze,C=TTR_CLAW_COLORS;
 // Compact bumper-mounted bracket, not a second bonnet panel. The separate
 // gold head housing remains the visual focal point.
 ttrClawPlate(G,[[-.077,-.132],[-.018,-.132],[.044,-.097],[.060,-.068],[.060,.068],[.044,.097],[-.018,.132],[-.077,.132],[-.10,.095],[-.10,-.095]],-.060,.105,C.steelDark,.82);
 ggRound(G,null,-.027,.043,0,.095,.028,.214,X(C.goldDark),.022);ggBox(G,null,-.027,.071,0,.067,.012,.153,X(C.goldHi));
 // Silver rotary socket with navy rim and two bolts; hidden under the head
 // while ready, exposed when the telescopic arm moves out.
 G.da(K(.052,0,0),new Ve(.066,.066,.070,10).rotateZ(Math.PI/2),X(C.rim));G.da(K(.084,0,0),new Ve(.048,.048,.045,10).rotateZ(Math.PI/2),X(C.steel));
 for(const side of [-1,1])ggCyl(G,null,-.038,.083,side*.078,.017,.008,X(C.pin),.017,8);
 return G.geo();
}
function ttrClawArm(){
 const G=new ze,C=TTR_CLAW_COLORS;
 // A tapered three-section steel arm, all endpoints fit the existing 0..1
 // length transform. Dark collars separate the nested telescopic sections.
 const rod=(a,b,r,col,n=8)=>G.da(K((a+b)/2,0,0),new Ve(r,r,b-a,n).rotateZ(Math.PI/2),X(col));
 rod(0,.35,.052,C.steelDark);rod(.35,.70,.043,C.steel);rod(.70,1,.030,C.steelHi);
 for(const [a,b,r] of [[0,.042,.062],[.315,.350,.061],[.665,.700,.052],[.976,1,.041]])rod(a,b,r,C.rim,8);
 rod(.047,.300,.044,C.steel);return G.geo();
}
// R24: true screen-space outline, matching Wx car thickness. The stencil
// masks the lit surface and only the expanded back-face silhouette remains.
// Each instance shares the source transform and (for the head) jaw morph.
// Classic pool numerals, drawn as paths rather than platform-dependent fonts.
// Regular-weight rounded geometric strokes, straight "1" and underlined 6/9.
function ttrPoolNumber(c,n,x=0,y=0,height=24,ink='#15151d'){
 if(!Number.isInteger(n)||n<1||n>15)return;
 const glyphs={
  0:[.58,[['M',.29,0],['C',.08,0,0,.19,0,.5],['C',0,.81,.08,1,.29,1],['C',.50,1,.58,.81,.58,.5],['C',.58,.19,.50,0,.29,0]]],
  1:[.10,[['M',.05,0],['L',.05,1]]],
  2:[.60,[['M',.025,.17],['C',.10,-.04,.52,-.04,.56,.20],['C',.61,.39,.33,.57,.035,.92],['L',.035,1],['L',.58,1]]],
  3:[.59,[['M',.035,.13],['C',.13,-.04,.54,-.05,.55,.23],['C',.55,.40,.39,.48,.20,.48],['C',.40,.48,.58,.58,.58,.76],['C',.58,1.04,.12,1.06,.02,.88]]],
  4:[.62,[['M',.46,0],['L',0,.68],['L',.62,.68],['M',.46,0],['L',.46,1]]],
  5:[.59,[['M',.56,0],['L',.08,0],['L',.045,.47],['C',.15,.35,.58,.40,.58,.70],['C',.58,1.02,.16,1.05,.02,.87]]],
  6:[.59,[['M',.53,.10],['C',.35,-.10,.02,.08,.02,.57],['C',.02,.88,.13,1,.31,1],['C',.68,1,.67,.49,.32,.49],['C',.19,.49,.07,.55,.02,.67]]],
  7:[.60,[['M',.02,0],['L',.58,0],['L',.19,1]]],
  8:[.59,[['M',.295,.48],['C',-.04,.48,-.03,0,.295,0],['C',.62,0,.63,.48,.295,.48],['C',-.10,.48,-.08,1,.295,1],['C',.67,1,.69,.48,.295,.48]]],
  9:[.59,[['M',.57,.34],['C',.52,.46,.39,.51,.27,.51],['C',-.07,.51,-.08,0,.28,0],['C',.47,0,.57,.13,.57,.43],['C',.57,.92,.24,1.10,.06,.90]]]
 };
 const chars=String(n).split(''),gap=.18,w=chars.reduce((a,k)=>a+glyphs[k][0],0)+(chars.length-1)*gap,marked=n===6||n===9;
 c.save();c.translate(x,y);c.scale(height,height);c.translate(-w/2,marked?-.60:-.50);c.strokeStyle=ink;c.lineCap='round';c.lineJoin='round';c.lineWidth=.105;
 let off=0;for(const digit of chars){const [width,commands]=glyphs[digit];c.beginPath();for(const [op,...a] of commands){if(op==='M')c.moveTo(a[0]+off,a[1]);else if(op==='L')c.lineTo(a[0]+off,a[1]);else c.bezierCurveTo(a[0]+off,a[1],a[2]+off,a[3],a[4]+off,a[5]);}c.stroke();off+=width+gap;}
 if(marked){c.beginPath();c.moveTo(.045,1.22);c.quadraticCurveTo(w/2,1.28,w-.045,1.22);c.lineWidth=.075;c.stroke();}
 c.restore();
}
function ttrClawOutlineNormals(position,normals){
 const sums=new Map(),keys=[],out=new Float32Array(position.count*3);
 for(let i=0;i<position.count;i++){const key=[position.getX(i),position.getY(i),position.getZ(i)].map(v=>Math.round(v*100000)).join(',');keys.push(key);let v=sums.get(key);if(!v)sums.set(key,v=new C);v.x+=normals.getX(i);v.y+=normals.getY(i);v.z+=normals.getZ(i);}
 for(let i=0;i<keys.length;i++){const v=sums.get(keys[i]);if(v.lengthSq()<1e-8)v.set(normals.getX(i),normals.getY(i),normals.getZ(i));v.clone().normalize().toArray(out,i*3);}
 return new Te(out,3);
}
function ttrMakeClawOutline(source,scene){
 const g=source.geometry.clone();g.setAttribute('normal',ttrClawOutlineNormals(g.attributes.position,g.attributes.normal));
 if(g.morphAttributes.position?.length&&g.morphAttributes.normal?.length)g.morphAttributes.normal=g.morphAttributes.position.map((p,i)=>ttrClawOutlineNormals(p,g.morphAttributes.normal[i]));
 const m=new yn({side:Ot,stencilWrite:true,stencilRef:240,stencilFunc:lm,stencilWriteMask:0,uniforms:{s:{value:.00175}},toneMapped:false,
 vertexShader:`#include <common>
#include <morphtarget_pars_vertex>
uniform float s;
void main(){
 #include <morphinstance_vertex>
 #include <beginnormal_vertex>
 #include <morphnormal_vertex>
 #include <begin_vertex>
 #include <morphtarget_vertex>
 mat3 im=mat3(instanceMatrix);vec3 squareScale=vec3(dot(im[0],im[0]),dot(im[1],im[1]),dot(im[2],im[2]));
 if(min(min(squareScale.x,squareScale.y),squareScale.z)<1e-10){gl_Position=vec4(2.,2.,2.,1.);return;}
 vec4 q=modelViewMatrix*instanceMatrix*vec4(transformed,1.);
 vec3 n=normalize(normalMatrix*(im*(objectNormal/squareScale)));
 q.xyz+=n*s*-q.z;q.xyz*=1.-.1/max(.1,length(q.xyz));gl_Position=projectionMatrix*q;
}`,fragmentShader:'void main(){gl_FragColor=vec4(.009,.011,.03,1.);}'});
 const o=new Mn(g,m,source.count);o.frustumCulled=false;o.visible=false;o.renderOrder=2.5;o.name=source.name+' · navy outline';
 // No extra transform buffers per frame and no second morph upload.
 o.instanceMatrix=source.instanceMatrix;o.morphTexture=source.morphTexture;
 Object.assign(source.material,{stencilWrite:true,stencilRef:240,stencilFunc:cm,stencilZPass:om});source.renderOrder=2;
 scene.add(o);return o;
}
function Bm(n,{quota:e,tracce:t=null}={}){
let{S:i}=n,r=(W,te,de,he={})=>{let R=new Mn(W,te,de);return R.frustumCulled=!1,Object.assign(R,he),Om(R),i.add(R),R},a=200,s=Array.from({length:a},()=>({
v:0})),o=r(new ht(.1,.1,.1),new je,a),l=0,c=!1;for(let W=0;W<a;W++)o.setColorAt(W,tc.set("#fff"));let h=(W,te,de,he,R,E=4,A=4,P=1)=>{for(let I=0;I<he;I++){
let N=s[l=(l+1)%a],w=Math.random()*6.283,G=Math.random()*E;Object.assign(N,{x:W,y:te,z:de,a:Math.cos(w)*G,b:A*(.4+Math.random()),c:Math.sin(w)*G,v:.55+
Math.random()*.4,s:.6+Math.random()}),o.setColorAt(l,tc.set(R).multiplyScalar(P))}o.instanceColor.needsUpdate=!0},u=56,d=Array.from({length:u},()=>({t:1})),
p=r(new ci(1,1),new we({color:"#fffaf2",roughness:1,emissive:"#fff1de",emissiveIntensity:.28,transparent:!0,opacity:.8,depthWrite:!1}),u,{renderOrder:5}),
m=0,g=!1,driftRandom=Sr(161616),f=(W,te,de,he,R,E=.2,A=.55,random=Math.random,onset=0)=>{Object.assign(d[m=(m+1)%u],{x:W,y:te,z:de,vx:he,vz:R,r:E*(.8+random()*.5),t:Ce(onset,0,.3),d:A*(.8+random()*.4)})},
// R18: small view-facing, softly fading smoke sprites. No textures, no simulation randomness, one bounded instanced draw.
driftLimit=64,driftColors=new Nl(new Float32Array(64*3).fill(.97),3),driftClouds=Array.from({length:driftLimit},()=>({age:1,life:.5})),
driftMaterial=new yn({transparent:true,depthWrite:false,depthTest:true,toneMapped:false,
vertexShader:"attribute vec3 rewardSmokeColor;varying vec3 driftColor;varying vec2 driftUV;varying float driftAlpha;void main(){driftColor=rewardSmokeColor;driftUV=uv;driftAlpha=length(instanceMatrix[2].xyz);vec4 center=modelViewMatrix*instanceMatrix*vec4(0.,0.,0.,1.);center.xy+=position.xy*vec2(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz));gl_Position=projectionMatrix*center;}",
fragmentShader:"varying vec3 driftColor;varying vec2 driftUV;varying float driftAlpha;void main(){vec2 q=(driftUV-.5)*2.;float a=.50*exp(-dot(q,q)*3.4);vec2 b=q-vec2(-.30,.20),c=q-vec2(.31,-.17),d=q-vec2(.08,.38);a+=.25*exp(-dot(b,b)*8.)+.22*exp(-dot(c,c)*9.)+.16*exp(-dot(d,d)*9.);a*=1.-smoothstep(.58,1.,length(q));gl_FragColor=vec4(driftColor,a*driftAlpha);}"}),
driftMesh=r(new tt(1,1).setAttribute("rewardSmokeColor",driftColors),driftMaterial,driftLimit,{renderOrder:4,visible:false}),driftCursor=0,driftVisible=false,
driftSpawn=(W,side,strength)=>{const back=(W.lungo||1)*.52,offset=Math.max(.15,(W.largo||.55)*.34)*side,along=.055+driftRandom()*.13,P=driftClouds[driftCursor=(driftCursor+1)%driftLimit];const color=W.c?.r45Effects?.drift?.color,hex=typeof color==="string"&&/^#[a-f0-9]{6}$/i.test(color)?parseInt(color.slice(1),16):0xf5f7fa;driftColors.setXYZ(driftCursor,(hex>>16)/255,(hex>>8&255)/255,(hex&255)/255);driftColors.needsUpdate=true;Object.assign(P,{x:W.rx-Math.cos(W.ra)*back-Math.sin(W.ra)*offset,y:W.rh+.075,z:W.rz-Math.sin(W.ra)*back+Math.cos(W.ra)*offset,vx:W.vxu*along+(driftRandom()-.5)*.24,vz:W.vzu*along+(driftRandom()-.5)*.24,age:0,life:.48+driftRandom()*.14,r:.30+.16*strength+driftRandom()*.06,rise:.63+.42*strength+driftRandom()*.25,strength:.52+.20*strength});},
driftStep=dt=>{if(!driftVisible&&!driftClouds.some(P=>P.age<P.life))return;let active=false;for(let i=0;i<driftLimit;i++){const P=driftClouds[i];if(P.age>=P.life){driftMesh.setMatrixAt(i,ta);continue}P.age+=dt;if(P.age>=P.life){driftMesh.setMatrixAt(i,ta);continue}const q=P.age/P.life;P.x+=P.vx*dt;P.z+=P.vz*dt;P.y+=dt*P.rise;P.vx*=Math.exp(-dt*2.8);P.vz*=Math.exp(-dt*2.8);const fade=Math.min(1,q/.13)*Math.pow(1-q,1.3),size=P.r*(1+q*1.05);driftMesh.setMatrixAt(i,Tr.compose(ea.set(P.x,P.y+size*.34,P.z),Jn.identity(),is.set(size*1.18,size*1.24,fade*P.strength)));active=true}if(active||driftVisible)driftMesh.instanceMatrix.needsUpdate=!0;driftVisible=active;driftMesh.visible=active;},
impactMesh=r(new ht(1,1,1),new je({transparent:true,opacity:.94,depthWrite:false}),56,{renderOrder:5,visible:false}),
 impactStep=W=>{let count=0;for(const hit of W.impactVisuals||[]){
  if(count>=56)break;const life=Ce(1-(W.raceTime-hit.time)/hit.ttl,0,1);if(life<=0)continue;
  const a=W.cars[hit.a],b=W.cars[hit.b],hard=hit.hard,height=Math.max(a?.rh||0,b?.rh||0,.05)+(hard?.52:.34),n=hard?7:3;
  for(let i=0;i<n&&count<56;i++){
   const ag=i*Math.PI*2/n+.35,reach=(hard?.37:.22)+(1-life)*(hard?.61:.30),length=(hard?.34:.17)*life;
   const yy=height+(1-life)*(hard?.37:.16)*(i%3+1)/3;
   Jn.setFromEuler(ec.set(0,-ag,.15*(i%3-1)));
   impactMesh.setMatrixAt(count,Tr.compose(ea.set(hit.x/45+Math.cos(ag)*reach,yy,hit.y/45+Math.sin(ag)*reach),Jn,is.set(Math.max(.001,length),hard?.075:.047,hard?.075:.047)));
   impactMesh.setColorAt(count++,tc.set(hard?(i%2?'#ffcd68':'#ff922f'):'#c8edff').multiplyScalar(.75+.5*life));
  }
 }if(count||impactMesh.usati){for(let i=count;i<56;i++)impactMesh.setMatrixAt(i,ta);impactMesh.instanceMatrix.needsUpdate=true;impactMesh.instanceColor.needsUpdate=true;}impactMesh.usati=count;impactMesh.visible=count>0;},
 v=1300,x=r(new tt(.5,.11).rotateX(-Math.PI/2),new je({transparent:!0,opacity:t?.opaco??.32,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),v,{
renderOrder:1}),y=0;for(let W=0;W<v;W++)x.setColorAt(W,tc.set("#fff"));function M(W){let te=W.aria||W.cade||Math.abs(W.speed)<20?null:t?.colore(W);if(!te){
W.tx=null;return}if(W.tx!=null&&Math.hypot(W.rx-W.tx,W.rz-W.tz)<.4)return;let de=W.tx==null?W.ra:Math.atan2(W.rz-W.tz,W.rx-W.tx),he=W.tx==null;if(W.tx=
W.rx,W.tz=W.rz,!he){for(let R of[.2,-.2])for(let E of W.deriva>.12?[-.34]:[-.1]){let A=W.rx+Math.cos(W.ra)*E-Math.sin(W.ra)*R,P=W.rz+Math.sin(W.ra)*E+
Math.cos(W.ra)*R;y=(y+1)%v,x.setMatrixAt(y,Tr.compose(ea.set(A,e(A,P)+.025,P),Jn.setFromEuler(ec.set(0,-de,0)),Nm)),x.setColorAt(y,tc.set(te))}x.instanceMatrix.
needsUpdate=x.instanceColor.needsUpdate=!0}}let b=new Zn(.1,1,9).rotateZ(Math.PI/2).translate(-.5,0,0),_=r(b,new je({color:new _e("#ffffff").multiplyScalar(
1.7),transparent:!0,opacity:.92,depthWrite:!1}),16,{renderOrder:5}),S=r(b,new je({color:new _e("#ffffff").multiplyScalar(1.6)}),16,{renderOrder:6}),T=96,
D=(()=>{let de=[0,.035,0],he=[];for(let E=1;E<=5;E++)for(let A=0;A<40;A++){let P=A/40*6.2832,I=E/5,N=I*(1+.1*Math.sin(P*3+1)+.07*Math.sin(P*5+.4));de.
push(Math.cos(P)*N,.035*Math.sqrt(Math.max(0,1-I**5)),Math.sin(P)*N*.86);let w=1+(E-1)*40+A,G=1+(E-1)*40+(A+1)%40;E===1?he.push(0,G,w):he.push(w-40,G-
40,w,G-40,G,w)}let R=new Be;return R.setAttribute("position",new Te(de,3)),R.setIndex(he),R.computeVertexNormals(),R})(),O=r(D,new hn({color:"#14101c",
roughness:.32,metalness:.10,clearcoat:.22,clearcoatRoughness:.3,iridescence:.32,iridescenceIOR:1.6,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),T,{renderOrder:1,receiveShadow:!0}),B=r(ttrClawArm(),new we({vertexColors:!0,roughness:.34,metalness:.43}),8,{castShadow:!0,name:'TTR Claw telescopic steel arm'}),F=r(ttrClawHead(true),new we({vertexColors:!0,roughness:.36,metalness:.38}),8,{castShadow:!0,name:'TTR Claw two jaws closed'}),heldClaw=r(ttrClawAnimatedHead(),new we({vertexColors:!0,roughness:.36,metalness:.38}),8,{castShadow:!0,name:'TTR Claw two jaws open'}),mountClaw=r(ttrClawMount(),new we({vertexColors:!0,roughness:.42,metalness:.28}),8,{castShadow:!0,name:'TTR Claw bumper mount'}),jawMorph={morphTargetInfluences:[0]},setJaw=(index,openness)=>{jawMorph.morphTargetInfluences[0]=1-Ce(openness,0,1);heldClaw.setMorphAt(index,jawMorph);heldClaw.morphTexture.needsUpdate=true;};for(let k=0;k<8;k++)setJaw(k,.25);heldClaw.visible=false;const clawOutlines=[B,F,heldClaw,mountClaw].map(src=>[src,ttrMakeClawOutline(src,i)]);const syncClawOutlines=()=>{for(const [src,rim] of clawOutlines){rim.count=src.usati||0;rim.visible=src.visible&&rim.count>0;rim.morphTexture=src.morphTexture;}};let V=W=>new we({roughness:.28,metalness:.1,map:it(128,128,te=>{te.fillStyle="#ffe27a",te.fillRect(0,0,128,
128),te.fillStyle=W,te.fillRect(7,7,114,114),te.fillStyle="rgba(255,255,255,.14)",te.fillRect(7,7,114,40),te.font='900 84px "Arial Black",Impact,syste\
m-ui',te.textAlign="center",te.textBaseline="middle",te.lineJoin="round",te.lineWidth=16,te.strokeStyle="#12264f",te.strokeText("?",64,70),te.fillStyle=
"#fff1b0",te.fillText("?",64,70)})}),H=["#1478c8","#1a5fc0","#4fd4f2"].map(V),k=[H[0],H[1],H[2],H[1],H[0],H[1]],q=new ht(.54,.54,.54),L=new je({map:n.
sfTondo,color:"#1d3f8a",transparent:!0,opacity:.5,depthWrite:!1});for(let W of k)W.emissive=new _e("#1b4f9a"),W.emissiveIntensity=.22;let j=Array.from(
{length:12},()=>{let W=new Mt,te=new xe(q,k),de=new xe(new tt(1.1,.9).rotateX(-Math.PI/2),L);return te.castShadow=!0,de.renderOrder=3,W.add(te,de),W.visible=
!1,W.userData={m:te,o:de,k:1,su:!0},i.add(W),W});const rewardPlanes=[],rewardMaps=new Map();
function rewardTrail(A,clock,index){const art=globalThis.TTRRewardArt,effect=A.c?.r45Effects?.trail;if(index>=8||!art?.supported(effect))return false;const image=art.peek(effect.id+"-loop.webp");if(!image)return false;let map=rewardMaps.get(effect.id);if(!map){map=new Tn(image);map.colorSpace=cn;map.generateMipmaps=false;map.minFilter=ai;map.magFilter=On;map.repeat.set(.25,1/3);map.needsUpdate=true;rewardMaps.set(effect.id,map);}const f=art.frame(clock);map.offset.set((f%4)/4,1-(Math.floor(f/4)+1)/3);let mesh=rewardPlanes[index];if(!mesh){mesh=new xe(new tt(1,1).rotateX(-Math.PI/2),new je({transparent:true,depthWrite:false,toneMapped:false}));mesh.renderOrder=5;mesh.frustumCulled=false;i.add(mesh);rewardPlanes.push(mesh);}if(mesh.material.map!==map){mesh.material.map=map;mesh.material.needsUpdate=true;}const size=1.35,offset=-(A.lungo||1)*.5-.025-size*.5;mesh.rotation.set(A.rol||0,-A.ra,A.bec||0,"YXZ");mesh.position.set(offset,.115,0).applyQuaternion(mesh.quaternion);mesh.position.x+=A.rx;mesh.position.y+=A.rh+(A.su||0)+.014;mesh.position.z+=A.rz;mesh.scale.set(size,1,Math.max(.5,(A.largo||.72)*.78));mesh.material.opacity=me(Math.min(1,A.turbo*5));mesh.visible=true;return true;}
function clearRewardPlanes(){for(const mesh of rewardPlanes)mesh.visible=false;}
function releaseRewardPlanes(){for(const mesh of rewardPlanes){i.remove(mesh);mesh.geometry.dispose();mesh.material.dispose();}for(const map of rewardMaps.values())map.dispose();rewardPlanes.length=0;rewardMaps.clear();}
function ee(W,te,de){if(c||s.some(A=>A.v>0)){c=!1;for(let A=0;A<a;A++){let P=s[A];P.v>0?(c=!0,P.v-=te*
1.4,P.b-=15*te,P.x+=P.a*te,P.y+=P.b*te,P.z+=P.c*te,o.setMatrixAt(A,Tr.compose(ea.set(P.x,P.y,P.z),Jn.setFromEuler(ec.set(P.v*9,P.v*7,0)),is.setScalar(
Math.max(.01,P.v)*P.s)))):o.setMatrixAt(A,ta)}o.instanceMatrix.needsUpdate=!0}if(g||d.some(A=>A.t<1)){g=!1;for(let A=0;A<u;A++){let P=d[A];if(P.t<1){g=
!0,P.t+=te/P.d,P.x+=P.vx*te,P.z+=P.vz*te,P.y+=te*.55;let I=Math.exp(-te*3);P.vx*=I,P.vz*=I;let N=P.r*(P.t<.35?me(P.t/.35):1-me((P.t-.35)/.65));p.setMatrixAt(
A,N>.004?Tr.compose(ea.set(P.x,P.y+N*.5,P.z),Jn.identity(),is.set(N,N*.86,N)):ta)}else p.setMatrixAt(A,ta)}p.instanceMatrix.needsUpdate=!0}let he=0,R=0,Held=0,Mount=0,rewardIndex=0;clearRewardPlanes();const mountAt=(p,a)=>{if(Mount<8){Jn.setFromEuler(ec.set(0,-a,0));mountClaw.setMatrixAt(Mount++,Tr.compose(p,Jn,Nm));}};
// R18 drift: alternating rear tyres, semi-transparent haze, brief lifetime. No emission on airborne/fallen cars or before GO.
driftStep(Math.max(0,Math.min(te,.10)));impactStep(W);
for(let A of W.cars){M(A);if(W.partita&&!A.via&&!A.c?.done&&A.deriva>.14&&Math.abs(A.speed)>85&&!A.aria&&!A.cade&&!A.dentro&&te>0){
 const strength=Ce(A.deriva,0,.8);for(A.fuma=(A.fuma||0)+Math.min(te,.10)*(7+11*strength);A.fuma>1;){A.fuma--;A.fumaSide=-(A.fumaSide||1);driftSpawn(A,A.fumaSide,strength);}
}else A.fuma=0;if(A.turbo>0&&rewardTrail(A,de,rewardIndex)){rewardIndex++;}else if(A.turbo>0&&he<8){let P=1+.25*Math.sin(de*61+A.id),I=me(Math.min(1,A.turbo*5));
const effect=A.c?.r45Effects?.trail,custom=effect?.color||(A===W.cars[W.io]?globalThis.TTRR29Core?.trailColor(globalThis.TTRR29?.trailId?.(),null):null),hex=(v,f)=>typeof v==="string"&&/^#[0-9a-f]{6}(?:[0-9a-f]{2})?$/i.test(v)?v.slice(0,7):f,outer=hex(custom,"#21cfff"),inner=hex(effect?.secondary,custom?outer:"#c8faff");
// The exhaust origin lies behind the actual chassis envelope, including pitch/roll.
for(let N of[.13,-.13]){
 const rear=-(A.lungo||1)*.5-.025,rootY=A.rh+(A.su||0)+.014;
 Jn.setFromEuler(ec.set(A.rol||0,-A.ra,A.bec||0,"YXZ"));
 ea.set(rear,.115,N).applyQuaternion(Jn);ea.x+=A.rx;ea.y+=rootY;ea.z+=A.rz;
 _.setMatrixAt(he*2+(N>0?0:1),Tr.compose(ea,Jn,is.set(.95*P*I,1.15,1.15)));
 S.setMatrixAt(he*2+(N>0?0:1),Tr.compose(ea,Jn,is.set(.5*P*I,.62,.62)));_.setColorAt(he*2+(N>0?0:1),tc.set(outer));S.setColorAt(he*2+(N>0?0:1),tc.set(inner))}he++,te>0&&Math.random()<.5&&f(A.rx-Math.cos(A.ra)*1.1,A.rh+.16,A.rz-Math.sin(A.ra)*1.1,0,0,.12,.4)}if(A.heldClaw&&!A.preda&&!A.cade&&!A.via&&!A.dentro&&Held<8){
 const p=new C(A.rx+Math.cos(A.ra)*A.lungo*.51,A.rh+.24,A.rz+Math.sin(A.ra)*A.lungo*.51);
 mountAt(p,A.ra);Jn.setFromEuler(ec.set(0,-A.ra,0));setJaw(Held,.25);p.x+=Math.cos(A.ra)*.09;p.z+=Math.sin(A.ra)*.09;heldClaw.setMatrixAt(Held++,Tr.compose(p,Jn,new C(.59,.73,.29)));
}
if((A.clawShot||A.preda)&&!A.cade&&!A.via&&!A.dentro&&R<8){
 const shot=A.clawShot,attached=!!A.preda&&(!shot||shot.hit),heading=shot?A.ra+shot.bearing:A.ra,nose=A.lungo*.51;
 const P=new C(A.rx+Math.cos(heading)*nose,A.rh+.24,A.rz+Math.sin(heading)*nose);mountAt(P,heading);
 const reach=shot?Ce(shot.reach,0,1):1,deploy=me(Ce(reach/.70,0,1)),target=attached?A.preda:null;
 const targetLength=target?.lungo||1,targetWidth=target?.largo||.72;
 const sx=.59+(Ce(targetLength/1.16,.65,1.65)-.59)*deploy,sz=.29+(Ce(targetWidth/.72,.48,2.1)-.29)*deploy;
 // Housing stays behind the target's rear; the two long jaws reach along the sides.
 const head=target?new C(target.rx-Math.cos(target.ra)*(targetLength*.52+.145*sx),target.rh+.24,target.rz-Math.sin(target.ra)*(targetLength*.52+.145*sx)):new C(A.rx+Math.cos(heading)*(shot?.distance||0)/45,A.rh+.24,A.rz+Math.sin(heading)*(shot?.distance||0)/45);
 head.lerp(P.clone().add(new C(Math.cos(heading)*.09,0,Math.sin(heading)*.09)),1-reach);const delta=head.clone().sub(P),N=delta.length();
 if(N>.015){delta.normalize();Jn.setFromUnitVectors(Yx,delta);B.setMatrixAt(R,Tr.compose(P,Jn,new C(N,1,1)));}else B.setMatrixAt(R,ta);
 const shaftYaw=N>.015?Math.atan2(delta.z,delta.x):heading;
 const turn=target?Math.atan2(Math.sin(target.ra-shaftYaw),Math.cos(target.ra-shaftYaw))*me(Ce((reach-.45)/.55,0,1)):0;
 Jn.setFromEuler(ec.set(0,-shaftYaw-turn,0));
 const jaw=Number.isFinite(shot?.jawOpen)?Ce(shot.jawOpen,0,1):attached&&reach>=.999?0:1,headScale=new C(sx,.73+.27*deploy,sz);
 if(attached&&reach>=.999&&jaw<=.001){F.setMatrixAt(R,Tr.compose(head,Jn,headScale));}
 else{F.setMatrixAt(R,ta);if(Held<8){setJaw(Held,jaw);heldClaw.setMatrixAt(Held++,Tr.compose(head,Jn,headScale));}}
 R++;
}}for(let[A,P,I]of[[_,he*2,16],[S,he*2,16],[B,R,8],[F,R,8],[heldClaw,Held,8],[mountClaw,Mount,8]]){if(P||A.usati){
for(let N=P;N<I;N++)A.setMatrixAt(N,ta);A.instanceMatrix.needsUpdate=!0}A.usati=P,A.visible=P>0}syncClawOutlines();if(he){_.instanceColor.needsUpdate=!0;S.instanceColor.needsUpdate=!0}let E=Math.min(T,W.olio.length);if(E||O.usati){for(let A=0;A<Math.max(E,O.usati||0);A++){let P=W.olio[A];if(A<E){let I=ttrOilVisualRadius(P);Jn.setFromEuler(ec.set(0,P.fase,0)),P.pende&&Jn.premultiply(jx.setFromAxisAngle(
qx,P.pende)),O.setMatrixAt(A,I>.01?Tr.compose(ea.set(P.x,(P.y??e(P.x,P.z))+.025,P.z),Jn,is.set(I,1,I)):ta)}else O.setMatrixAt(A,ta)}O.instanceMatrix.needsUpdate=
!0}O.usati=E,O.count=E,O.visible=E>0,j.forEach((A,P)=>{let I=W.scatole[P],N=A.userData;if(A.visible=!!I,!I)return;let w=I.pronta;w&&!N.su&&(N.k=I.instant?1:0),!w&&N.su&&te>
0&&(h(I.x,.55,I.z,14,"#58d6f4",3.4,4,1.2),h(I.x,.55,I.z,8,"#ffe27a",3,4,1.2)),N.su=w,N.k=Ce(N.k+te*4.5,0,1);let G=w?(I.instant?1:me(N.k)):(I.preview ? .58 : 0),Z=e(I.x,I.z);A.visible=G>
.01,A.position.set(I.x,Z,I.z),N.m.position.y=.52+Math.sin(de*3.3+I.fase)*.07,N.m.rotation.y=de*1.9+I.fase,N.m.scale.setScalar(G*(1+.12*Math.sin(Math.PI*
G))),N.o.position.y=.03,N.o.scale.setScalar(G)})}function Q(){clearRewardPlanes();for(let W of s)W.v=0;for(let W of d)W.t=1;for(let W of driftClouds)W.age=W.life;driftCursor=0;driftVisible=false;driftMesh.visible=false;Om(driftMesh);impactMesh.visible=false;impactMesh.usati=0;Om(impactMesh);c=g=!0,Om(x),y=0;for(let W of j)W.userData.k=1,
W.userData.su=!0}return{schizzi:h,nuvola:f,anima:ee,azzera:Q,liberaReward:releaseRewardPlanes,mostra(W){if(!W)clearRewardPlanes();for(let te of[_,S,B,F,O,heldClaw,mountClaw])te.visible=W;syncClawOutlines();for(let te of j)te.visible=W}}}const TTR_NATIVE_RACE_ELEVATION=50;
function Fm({gradi:n=TTR_NATIVE_RACE_ELEVATION,distanza:e=20,campo:t=31,avanti:i=2.2,molla:r=10,svolta:a=4,giu:s=1,massima:o=16}={}){let l={gradi:n,distanza:e,campo:t,giu:s,
x:0,z:0,px:0,pz:0,vx:0,vz:0,dx:1,dz:0};return l.posa=c=>{l.dx=Math.cos(c.a),l.dz=Math.sin(c.a),l.x=l.px=c.x/45+l.dx*i,l.z=l.pz=c.y/45+l.dz*i,l.vx=l.vz=
0},l.passo=(c,h=_m)=>{let u=1-Math.exp(-h*a);l.px=l.x,l.pz=l.z,l.dx+=(Math.cos(c.a)-l.dx)*u,l.dz+=(Math.sin(c.a)-l.dz)*u,l.vx+=(r*r*(c.x/45+l.dx*i-l.x)-
2*r*l.vx)*h,l.vz+=(r*r*(c.y/45+l.dz*i-l.z)-2*r*l.vz)*h;let d=Math.hypot(l.vx,l.vz),p=c.svelta?40:o;d>p&&(l.vx*=p/d,l.vz*=p/d),l.x+=l.vx*h,l.z+=l.vz*h},
l.dove=c=>[fe(l.px,l.x,c),fe(l.pz,l.z,c)],l}var Gm=new Pe,Zx=new ct,Jx=new Tt,Kx=new C,$x=new C,km=6,rs=(n,e=0,t=0,i=0,r=0,a=1)=>{Gm.compose(Kx.set(n.x+e,n.y+t,n.z+i),Zx.setFromEuler(Jx.set(n.rx+
r,n.ry+r*.6,n.rz+r*.8,"YXZ")),$x.setScalar(Math.max(1e-4,n.s*a))),n.m.setMatrixAt(n.i,Gm),n.m.instanceMatrix.needsUpdate=!0};function nc(n,e,t,i,r=!0){
let a=new Mn(e,t,i.length),s=new _e;return a.castShadow=r,a.receiveShadow=!0,a.frustumCulled=!1,i.forEach((o,l)=>{Object.assign(o,{m:a,i:l,s:o.s||1,rx:o.
rx||0,ry:o.ry||0,rz:o.rz||0,t:-1,volo:null}),rs(o),a.setColorAt(l,s.set(o.c||"#ffffff").multiplyScalar(o.k||1))}),n.S.add(a),i}function as(n,e,t,i,r){
n.mossi=new Set,n.sponde=e,n.polvere=r,n.portaAperta=!1;for(let a of new Set(e.map(s=>s.tipo)))nc(n,t[a](),i,e.filter(s=>s.tipo===a))}var Vm=(n,e,t,i,r)=>{
Object.assign(e,{volo:0,dx:0,dy:.05,dz:0,vx:t,vz:r,vy:i,g:0}),n.mossi.add(e)};function Hm(n,e,t,i){for(let r of e.cordoli){let a=n.sponde[r.pezzo];if(!a||
a.via)continue;
// RC24 fixed curb: dust and the car's normal contact response, never move the curb mesh.
if(e.fixedCurbs){if(!r.struscia)i.schizzi(a.x,a.y+.15,a.z,3,n.polvere,2.4,2.6);continue}
if(r.struscia){a.volo==null&&(a.t=0,a.f=.5,n.mossi.add(a));continue}let s=e.cars[r.auto],o=Math.hypot(r.vx,r.vz)||1,l=r.vx/o,c=r.vz/o,h=(a.
x-s.rx)*-c+(a.z-s.rz)*l,u=(Math.abs(h)<.06?a.i%2-.5:h)<0?-1:1,d=2.6+a.i%3*.6,p=o*1.15+.8;Vm(n,a,l*p-c*u*d,2+a.i*7%5*.3,c*p+l*u*d),i.schizzi(a.x,a.y+.15,
a.z,3,n.polvere,2.4,2.6)}for(let r of n.mossi){if(r.volo!=null){if(r.volo+=t,r.volo>km){if(r.via){n.mossi.delete(r);continue}let s=Math.min(1,(r.volo-
km)*4);rs(r,0,.3*(1-s),0,0,s),s>=1&&(r.volo=null,n.mossi.delete(r));continue}if(r.dy>0||r.vy>0)r.vy-=17*t,r.dy+=r.vy*t,r.dy<=0&&(r.dy=0,r.vy=r.vy<-1.6?
-r.vy*.36:0,r.vx*=.55,r.vz*=.55);else{let s=Math.exp(-t*5);r.vx*=s,r.vz*=s}r.dx+=r.vx*t,r.dz+=r.vz*t,r.g+=Math.hypot(r.vx,r.vz)*t*3,rs(r,r.dx,r.dy,r.dz,
r.g,Math.max(0,Math.min(1,(2.1-r.volo)*3)));continue}if(r.t+=t*2.8,r.t>=1){r.t=-1,rs(r),n.mossi.delete(r);continue}let a=Math.sin(Math.PI*r.t)*r.f;rs(
r,r.nx*.17*a,.34*a,r.nz*.17*a,Math.sin(r.t*13)*(1-r.t)*r.f*.4)}}function Xm(n,e,t,fixed=false){for(let i of n.sponde)if(i.porta&&!i.via){if(i.via=!0,fixed){i.volo=null;n.mossi.delete(i);rs(i,0,-.8,0,0,0);continue}if(i.volo!=null)
continue;let r=i.x-e,a=i.z-t,s=Math.hypot(r,a)||1,o=3.4+i.i*7%5*.5;Vm(n,i,r/s*o,4.4+i.i*3%4*.7,a/s*o+1)}}function Wm(n){for(let e of n.sponde)(e.via||
n.mossi.has(e))&&(e.via=!1,e.t=-1,e.volo=null,rs(e));n.mossi.clear()}// R15B: an exact closed silhouette of the rotating four-sided pointer in screen pixels.
// The monotone-chain hull contains every exposed edge, including the point and the base.
function ttrMarkerConvexHull(points){
 const p=points.slice().sort((a,b)=>a[0]-b[0]||a[1]-b[1]);
 const cross=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
 const u=[];for(const q of p){if(u.length&&Math.hypot(q[0]-u.at(-1)[0],q[1]-u.at(-1)[1])<1e-5)continue;u.push(q);}
 if(u.length<3)return [];
 const lo=[],hi=[];for(const q of u){while(lo.length>=2&&cross(lo.at(-2),lo.at(-1),q)<=1e-7)lo.pop();lo.push(q);}
 for(let i=u.length-1;i>=0;i--){const q=u[i];while(hi.length>=2&&cross(hi.at(-2),hi.at(-1),q)<=1e-7)hi.pop();hi.push(q);}
 lo.pop();hi.pop();return lo.concat(hi);
}
const ttrMarkerFragmentB=`
uniform int markerCount;
uniform vec2 markerHull[8];
uniform vec4 markerBounds;
uniform vec2 markerViewport;
uniform float markerStroke;
vec3 ttrMarkerOutlineB(vec3 c,vec2 uv){
 if(markerCount<3)return c;
 vec2 p=uv*markerViewport;
 if(p.x<markerBounds.x||p.y<markerBounds.y||p.x>markerBounds.z||p.y>markerBounds.w)return c;
 float distanceToEdge=1.e5;bool inside=true;
 for(int i=0;i<8;i++){
  if(i>=markerCount)break;
  int j=i+1;if(j>=markerCount)j=0;
  vec2 a=markerHull[i],d=markerHull[j]-a,v=p-a;
  inside=inside&&(d.x*v.y-d.y*v.x>=0.);
  distanceToEdge=min(distanceToEdge,length(v-d*clamp(dot(v,d)/max(dot(d,d),.00001),0.,1.)));
 }
 float sd=inside?-distanceToEdge:distanceToEdge;
 // Equal-width navy stroke on ALL edges, antialiased at both boundaries.
 float coverage=smoothstep(-.65,-.2,sd)*(1.-smoothstep(markerStroke-.35,markerStroke+.35,sd));
 return mix(c,vec3(.055,.078,.133),coverage);
}
`;
function jm(n,e,{radice:t="assets/palco3d/auto/",versione:i="",calmo:r=!1,qualita:a=2}={}){let s=n.scena,{P:o,N:l}=n.T,c=new Ll({canvas:e,antialias:!1,
powerPreference:"high-performance"});c.shadowMap.enabled=!0,c.shadowMap.type=Zf,c.shadowMap.autoUpdate=!1,c.outputColorSpace=br,c.info.autoReset=!1;let h=Sm(
c,n),u=h.S;h.strada=s.strada,s.costruisci(h),h.chiudi();let d=new jl(s.cielo[0],s.cielo[1],1),p=new ql("#ffffff",2),m={lato:25,su:22,giu:20,...s.ombre};
p.castShadow=!0,p.shadow.mapSize.set(2048,2048),Object.assign(p.shadow.camera,{left:-m.lato,right:m.lato,top:m.su,bottom:-m.giu,near:5,far:m.lontano||
90}),p.shadow.bias=-6e-4,p.shadow.normalBias=.035,u.add(d,p,p.target);let g=new xn(30,2,1,260),elimCam=new Qa(-1,1,1,-1,.1,260),f={soglia:[.72,1.5],bagliore:[.62,.85],esposizione:1.02,
vignetta:.62,colore:1,...s.immagine},v=new Be;v.setAttribute("position",new Te([-1,-1,0,3,-1,0,-1,3,0],3));let x=new Qa(-1,1,1,-1,0,1),y=new xe(v);y.frustumCulled=
!1;let M=(pe,Re)=>new yn({vertexShader:"varying vec2 u;void main(){u=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"varying \
vec2 u;"+pe,uniforms:Re,depthTest:!1,depthWrite:!1}),b=M("uniform sampler2D t;uniform vec2 p,s;void main(){vec3 c=vec3(0.);for(int i=0;i<4;i++){vec2 o\
=vec2(float(i/2)*2.-1.,float(i-(i/2)*2)*2.-1.)*p;vec3 q=min(texture2D(t,u+o).rgb,vec3(6.));float l=max(q.r,max(q.g,q.b));c+=q*smoothstep(s.x,s.y,l);}g\
l_FragColor=vec4(c*.25,1.);}",{t:{value:null},p:{value:new ae},s:{value:new ae(...f.soglia)}}),_=M("uniform sampler2D t;uniform vec2 d;void main(){vec\
3 c=texture2D(t,u).rgb*.227;c+=(texture2D(t,u+d*1.385).rgb+texture2D(t,u-d*1.385).rgb)*.316;c+=(texture2D(t,u+d*3.231).rgb+texture2D(t,u-d*3.231).rgb)\
*.0703;gl_FragColor=vec4(c,1.);}",{t:{value:null},d:{value:new ae}}),S=M("uniform sampler2D t,a,b;uniform float k,e,v0,sa;uniform vec2 bg;"+ttrMarkerFragmentB+"vec3 tono(ve\
c3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}void main(){vec3 c=texture2D(t,u).rgb+(texture2D(a,u).rgb*bg.x+texture2D(b,u).rgb*bg.\
y)*k;c=tono(c*e);c=max(vec3(0.),mix(vec3(dot(c,vec3(.3,.59,.11))),c,sa));vec2 v=u-.5;c*=1.-dot(v,v)*v0;c=mix(c*12.92,1.055*pow(max(c,0.),vec3(.41666))\
-.055,step(.0031308,c));c=ttrMarkerOutlineB(c,u);gl_FragColor=vec4(c,1.);}",{t:{value:null},a:{value:null},b:{value:null},k:{value:1},e:{value:f.esposizione},v0:{value:f.vignetta},
sa:{value:f.colore},bg:{value:new ae(...f.bagliore)},markerCount:{value:0},markerHull:{value:new Float32Array(16)},markerBounds:{value:new Float32Array(4)},markerViewport:{value:new ae},markerStroke:{value:0}}),T={type:_r,depthBuffer:!1,generateMipmaps:!1},D,O,B,U,F,V=a,H=0,k=0,q=-1,L=1;function j(pe=innerWidth,Re=innerHeight){
if(pe===H&&Re===k&&V===q||pe<2||Re<2)return;H=pe,k=Re,q=V,L=Math.min(devicePixelRatio||1,[1,1.35,2][V]);let ke=Math.round(pe*L),Ze=Math.round(Re*L);c.
setPixelRatio(1),c.setSize(ke,Ze,!1);for(let ve of[D,O,B,U,F])ve?.dispose();D=new Bn(ke,Ze,{type:T.type,samples:V?4:0,stencilBuffer:!0}),c.setRenderTarget(
D);let be=c.getContext();T.type===_r&&be.checkFramebufferStatus(be.FRAMEBUFFER)!==be.FRAMEBUFFER_COMPLETE&&(T.type=Ai,D.dispose(),D=new Bn(ke,Ze,{samples:V?
4:0,stencilBuffer:!0}));let Ne=ve=>new Bn(Math.max(8,ke/ve|0),Math.max(8,Ze/ve|0),T);O=Ne(4),B=Ne(4),U=Ne(10),F=Ne(10),g.aspect=pe/Re}let ee=(pe,Re)=>{
y.material=pe,c.setRenderTarget(Re),c.render(y,x)},Q=[],W=[],te=Bm(h,{quota:n.terreno,tracce:s.tracce}),de=()=>{for(let pe of W){if(pe.userData.r16EdgeMesh)u.remove(pe.userData.r16EdgeMesh);for(const m of pe.userData.fantasmaMat||[])m.dispose();if(pe.userData.shieldBubble){pe.userData.shieldBubble.geometry.dispose();pe.userData.shieldBubble.material.dispose();}pe.userData.libera();}W.length=0};async function he(pe){let Re=await Promise.all(pe.map(ke=>oo(ke,t,i)));return de(),Re.forEach((ke,Ze)=>W.push(Um(h,ke,Ze+1))),Q=Re,s.prepara?.(
Oe),ttrSyncNativeCarMaterials(h),!0}let R=pe=>pe.forEach((Re,ke)=>Q[ke]&&W[ke]?.userData.vesti(Dm(Q[ke],Re.profile.color,ttrS16Paint(Re),Re.profile.id))),E=new xe(new Zn(.17,.34,
4),new je({color:new _e("#62f5d2").multiplyScalar(1.5)}));E.rotation.x=Math.PI;E.scale.setScalar(1.15);// This is still the original world-anchored 3D pointer, enlarged by 15%.
Object.assign(E.material,{depthTest:!1,depthWrite:!1});E.renderOrder=10;
const markerLocal=[],markerVertexSet=new Set,markerPos=E.geometry.attributes.position,markerVector=new C,markerView=new C;
for(let j=0;j<markerPos.count;j++){
 markerVector.fromBufferAttribute(markerPos,j);
 const key=markerVector.toArray().map(n=>Math.round(n*1e6)).join('/');
 if(!markerVertexSet.has(key)){markerVertexSet.add(key);markerLocal.push(markerVector.clone());}
}
function markerProjection(cam){
 const m=S.uniforms;m.markerCount.value=0;if(!E.visible||H<2||k<2)return;
 const points=[];for(const v of markerLocal){
  markerVector.copy(v).applyMatrix4(E.matrixWorld).project(cam);
  if(![markerVector.x,markerVector.y,markerVector.z].every(Number.isFinite)||markerVector.z<-1||markerVector.z>1)return;
  points.push([(markerVector.x+1)*H*.5,(markerVector.y+1)*k*.5]);
 }
 const hull=ttrMarkerConvexHull(points);if(hull.length<3||hull.length>8)return;
 // Same .00175 normalized B width as car outlines, evaluated with the active camera.
 markerView.copy(E.position).applyMatrix4(cam.matrixWorldInverse);
 const stroke=Math.max(1.1,Math.min(2.4,.00175*Math.abs(cam.projectionMatrix.elements[5])*k*.5*(cam.isOrthographicCamera?Math.max(.01,-markerView.z):1)));
 const a=m.markerHull.value,b=m.markerBounds.value;let minX=Infinity,minY=Infinity,maxX=-Infinity,maxY=-Infinity;
 hull.forEach(([x,y],i)=>{a[2*i]=x;a[2*i+1]=y;minX=Math.min(minX,x);minY=Math.min(minY,y);maxX=Math.max(maxX,x);maxY=Math.max(maxY,y);});
 b.set([minX-stroke-1,minY-stroke-1,maxX+stroke+1,maxY+stroke+1]);m.markerViewport.value.set(H,k);m.markerStroke.value=stroke;m.markerCount.value=hull.length;
}
u.add(E);let A=Fm(n.telecamera),P={x:o[0].x,z:o[0].z},I={...s.
luci[0],da:[...s.luci[0].da]},N=new _e(s.luci[0].colore),w=new _e,G=new _e,Z=new _e(s.cielo[0]),oe=s.cieloSera&&new _e(s.cieloSera),Y=new C,le=new C,se=new C,
ce=1,Ae=0;function Ee(pe,Re){let ke=s.luci.length-1,Ze=Ce(pe,0,1)*ke,be=Math.min(ke,Math.floor(Ze)),Ne=s.luci[be],ve=s.luci[Math.min(ke,be+1)],Vt=Ze-be,
ut=Re<0?1:1-Math.exp(-Re*1.6);for(let Ye in Ne)typeof Ne[Ye]=="number"&&(I[Ye]=fe(I[Ye],fe(Ne[Ye],ve[Ye],Vt),ut));for(let Ye=0;Ye<3;Ye++)I.da[Ye]=fe(I.
da[Ye],fe(Ne.da[Ye],ve.da[Ye],Vt),ut);N.lerp(w.set(Ne.colore).lerp(G.set(ve.colore),Vt),ut)}function De(pe,Re,ke){let[Ze,be]=A.dove(ke);P.x=Ze,P.z=be+
A.giu,ce=pe.pano;let Ne=g.aspect,ve=A.gradi*Math.PI/180,Vt=A.distanza;
 // The actual timed desk fall reaches the floor. Keep the 50-degree
 // elevation and camera distance, finding a clear sightline through the gap.
 const fallPilot=pe.cars[pe.io],fallingLocal=!pe.elimVista&&ce<=0&&fallPilot?.r16Fall?.kind==="table"&&!n.telecamera.fissa;
 if(pe.elimVista||ce>0){Oe.r18FallCamera=0;Oe.r18FallYaw=0;Oe.r18FallAim=null;}
 else if(fallingLocal){
  Oe.r18FallCamera=Math.min(0,fallPilot.rh)*.85;
  if(Oe.r18FallAim==null){const H=Math.cos(ve)*Vt,Y=Math.sin(ve)*Vt-13*.85,regge=window.TTRScrivania3D?.regge;
   const outward=Math.cos(fallPilot.r16Fall.startA)>=0?1:-1;
   const angles=[0,.35*outward,-.35*outward,.6*outward,-.6*outward,.85*outward,-.85*outward,1.2*outward,-1.2*outward];
   Oe.r18FallAim=angles.find(a=>!regge||[-.4,0,.4,1].every(y=>{const t=(y+13)/(Y+13),x=(fallPilot.rx+Math.sin(a)*H*t)*45,z=(fallPilot.rz+(1+Math.cos(a)*H)*t)*45;return [[0,0],[22,0],[-22,0],[0,22],[0,-22]].every(([dx,dz])=>!regge(x+dx,z+dz));}))??.6*outward;
  }
  const w=Ce(fallPilot.r16Fall.p*2,0,1);Oe.r18FallYaw=Oe.r18FallAim*me(w);P.x=fe(P.x,fallPilot.rx,w);P.z=fe(P.z,fallPilot.rz+1,w);
 }else{Oe.r18FallAim=null;const fade=Math.exp(-Math.max(0,Re)*12);Oe.r18FallCamera=(Oe.r18FallCamera||0)*fade;Oe.r18FallYaw=(Oe.r18FallYaw||0)*fade;if(Math.abs(Oe.r18FallCamera)<.03)Oe.r18FallCamera=0;if(Math.abs(Oe.r18FallYaw)<.003)Oe.r18FallYaw=0;}
 const fallAltitude=Oe.r18FallCamera||0,fallYaw=Oe.r18FallYaw||0,H=Math.cos(ve)*Vt;
 // Perspective distance must be relative to the supported driving surface.
 // The Garage spring approach is +1.58 scene units, the sofa's coffee table +2.49;
 // a world-fixed camera made cars on those surfaces up to ~9% larger.
 // Follow the rendered support, not the airborne chassis or its curb bounce.
 if(pe.elimVista||fallPilot?.r16Fall)Oe.r23SupportY=0;
 else if(fallPilot&&(fallPilot.aTerra||fallPilot.appoggiata)&&!fallPilot.aria&&!fallPilot.cade&&!fallPilot.dentro&&!fallPilot.sotto&&Number.isFinite(fallPilot.rh)){
  const target=Ce(fallPilot.rh-(fallPilot.aTerra?(fallPilot.sh||0):0),n.telecamera.sotto??0,6),dt=Ce(Re,0,.1),prior=Number.isFinite(Oe.r23SupportY)?Oe.r23SupportY:target;
  Oe.r23SupportY=prior+Ce((target-prior)*(1-Math.exp(-dt*12)),-8*dt,8*dt);
  if(Math.abs(target-Oe.r23SupportY)<.001)Oe.r23SupportY=target;
 }
 const supportY=Oe.r23SupportY||0;
 let ut=[P.x+Math.sin(fallYaw)*H,Math.sin(ve)*Vt+.3+fallAltitude+supportY,P.z+Math.cos(fallYaw)*H-.2,P.x,.3+fallAltitude+supportY,P.z-.2,A.campo],Ye=s.pano.largo;
if(ce>0){let Pt=Ye.angolo+(r?0:Math.sin(Ae*.11)*(Ye.oscilla??.2)),Ma=[Ye.centro[0]+Math.sin(Pt)*Ye.raggio,Ye.quota,Ye.centro[1]+Math.cos(Pt)*Ye.raggio,
...Ye.guarda,Ye.campo];for(let sr=0;sr<7;sr++)ut[sr]=fe(ut[sr],Ma[sr],ce)}Oe.vista&&ut.splice(0,7,...Oe.vista),g.position.set(ut[0],ut[1],ut[2]),g.lookAt(
ut[3],ut[4],ut[5]),g.fov=ut[6],ce>0&&pe.sposta?g.setViewOffset(1e3,1e3/Ne,pe.sposta[0]*ce,pe.sposta[1]/Ne*ce,1e3,1e3/Ne):g.clearViewOffset(),g.updateProjectionMatrix();
if(pe.elimVista&&(pe.elimVista.nativeCamera||ce<=0)){
 // RC27: use the revised circuit's visual angle, not legacy 2D's 70°
 // projection. Orthographic ground footprint stays exactly the judged rectangle:
 // sin(elevation) cancels the vertical projection of ground coordinates.
 let v=pe.elimVista,X=v.x/45,Z=v.y/45,V=A.gradi*Math.PI/180,H=v.halfH*Math.sin(V)/45;
 let W=v.halfW/45;
 // Native elimination keeps one projection throughout: panorama and race share
 // the same elevation, continuously interpolating target and ground footprint.
 if(v.nativeCamera&&ce>0){
   const panoDistance=Math.hypot(Ye.raggio,Ye.quota-Ye.guarda[1]);
   const panoH=panoDistance*Math.tan(Ye.campo*Math.PI/360);
   X=fe(X,Ye.guarda[0],ce);Z=fe(Z,Ye.guarda[2],ce);
   W=fe(W,panoH*Ne,ce);H=fe(H,panoH,ce);
 }
 Object.assign(elimCam,{left:-W,right:W,top:H,bottom:-H});
 const D=v.nativeCamera?23:55;
 elimCam.position.set(X,Math.sin(V)*D,Z+Math.cos(V)*D);elimCam.lookAt(X,0,Z);elimCam.updateProjectionMatrix();
 P.x=X;P.z=Z;
}
let Ht=s.nebbia;u.fog.near=fe(Ht.gara[0],Ht.pano[0],ce),u.fog.far=fe(Ht.gara[1],Ht.pano[1],ce),Ee(pe.avanzata,Re);let nn=p.shadow.camera,J=s.ombre?.pano?
fe(1,s.ombre.pano,ce):1;nn.k!==J&&(nn.k=J,nn.left=-m.lato*J,nn.right=m.lato*J,nn.top=m.su*J,nn.bottom=-m.giu*J,nn.updateProjectionMatrix()),p.target.position.
set(fe(P.x,Ye.centro[0],ce),0,fe(P.z-2,Ye.centro[1],ce)),se.set(I.da[0],I.da[1],I.da[2]+2).normalize(),Y.set(0,1,0).cross(se).normalize(),le.copy(se).
cross(Y);let fn=p.target.position,Li=2*m.lato*J/2048;fn.addScaledVector(Y,-di(fn.dot(Y),Li)).addScaledVector(le,-di(fn.dot(le),Li)),p.position.copy(fn),
p.position.x+=I.da[0],p.position.y+=I.da[1],p.position.z+=2+I.da[2],d.intensity=I.cielo,oe&&d.color.copy(Z).lerp(oe,I.sera),p.intensity=I.sole,p.color.
copy(N),u.environmentIntensity=I.ambiente,s.accendi?.(h,I)}let Oe={R:c,S:u,W:h,cam:g,cv:P,C:n,corpi:W,freccia:E,E:te,schizzi:te.schizzi,nuvola:te.nuvola,
tele:A,markerOutlineInfo(){const v=S.uniforms;return {count:v.markerCount.value,viewport:v.markerViewport.value.toArray(),width:v.markerStroke.value,points:Array.from(v.markerHull.value.slice(0,v.markerCount.value*2))}},vicinoA(pe,Re){return Math.max(0,1-Math.hypot(pe-P.x,Re-P.z)/20)}};function rt(pe,Re,ke=1){Ae+=Re,j();let Ze=Ae;pe.cars.forEach((ve,Vt)=>{let ut=W[Vt];
if(!ut)return;ve.lungo=ut.userData.lungo;ve.largo=ut.userData.largo;let Ye=ut.userData.ruote,Ht=n.stato.suolo?(Pt,Ma)=>n.stato.suolo(Pt,Ma,ve,pe):n.terreno,nn=ve.aTerra||ve.appoggiata,
J=nn?Am(Ye,Em(Ye,ve.rx,ve.rz,ve.ra,Ht)):{bec:ve.pend||0,rol:ve.piega||0};ve.bec=fe(ve.bec||0,J.bec,1-Math.exp(-Re*14)),ve.rol=fe(ve.rol||0,J.rol-ve.sterzo*
Ce(ve.speed/300,0,1)*.07+(ve.scuote||0),1-Math.exp(-Re*12));let fn=ve.sotto||ve.via?0:Cm(Ye,ve.rx,ve.rh,ve.rz,ve.ra,ve.rol,ve.bec,Ht),Li=ve.su||0;ve.su=
Re>0?fn>Li?Math.min(fn,Li+9*Re):Math.max(fn,Li-2.4*Re):fn,ut.position.set(ve.rx,ve.rh+ve.su+.014,ve.rz),ut.rotation.set(ve.rol,-ve.ra,ve.bec,"YXZ"),ut.
visible=!ve.via&&!(ve.grazia>0&&(Ze*12|0)%2),ut.userData.ombra.visible=ve.aTerra&&!ve.cade,ut.userData.sagoma.visible=Vt===pe.io&&!ve.dentro&&!ve.cade&&
pe.pano<.5;
 const scudo=ve.c?.shield>0&&!ve.c.done&&!ve.c.eliminated&&!ve.cade&&!ve.sotto&&!ve.via;
 if(scudo&&!ut.userData.shieldBubble){const shell=makeShieldBubble(ut);ut.add(shell);ut.userData.shieldBubble=shell;}
 if(ut.userData.shieldBubble){ut.userData.shieldBubble.visible=!!scudo;if(scudo)ut.userData.shieldBubble.material.uniforms.strength.value=ve.c.shield<.6?.66+.21*Math.sin(Ze*20):.94;}
 });
const fantasma=W[pe.cars.length];
if(fantasma){
 const f=pe.fantasma,ud=fantasma.userData;
 if(!ud.fantasmaMat){ud.fantasmaMat=(Array.isArray(ud.corpo.material)?ud.corpo.material:[ud.corpo.material]).map(m=>{const c=m.clone();Object.assign(c,{transparent:true,opacity:.35,depthWrite:false,stencilWrite:false});return c;});ud.corpo.material=ud.fantasmaMat;for(const part of fantasma.children){part.visible=part===ud.corpo;part.castShadow=false;}ud.corpo.renderOrder=5;ud.corpo.onBeforeRender=()=>{};}
 fantasma.visible=!!(f&&!f.dentro&&!f.cade&&!f.via);
 if(fantasma.visible){fantasma.position.set(f.rx,f.rh+.018,f.rz);fantasma.rotation.set(f.piega||0,-f.ra,f.pend||0,"YXZ");}
}
De(pe,Re,ke),s.anima?.(h,pe,Re,Ze,Oe),
(()=>{for(let v of pe.cars){const car=W[v.id];if(!car)continue;
 if(v.r16Fall){const q=v.r16Fall;car.rotation.set(0,-(q.startA+q.dir*2*Math.PI*q.p),0,"YXZ");car.userData.ombra.visible=false;if(ttrR18FallImpact(q)){car.visible=false;if(!q.puff){q.puff=true;ttrR16FallBurst(te,car.position.x,car.position.y,car.position.z);}}}
 else if(v.c?.elimCelebration>0&&!v.via){const q=ttrR16CelebrationPose(v.c.elimCelebration,car.userData.alto);car.rotation.z+=q.theta;car.position.y+=q.lift;car.position.x+=Math.cos(v.ra)*q.offset;car.position.z+=Math.sin(v.ra)*q.offset;car.userData.ombra.visible=false;}
 // Immediate edge recovery retains the actual car and ranking at the server position. A non-interactive old-pose miniature tumbles and vanishes.
 const fall=v.r16EdgeGhost;let ghost=car.userData.r16EdgeMesh;
 if(fall){
  if(!ghost){ghost=new Mt;const body=car.userData.corpo;const outline=car.children[1];const m=new xe(body.geometry,body.material),o=new xe(outline.geometry,outline.material);m.renderOrder=2;o.renderOrder=2.5;
   m.onBeforeRender=o.onBeforeRender=(d,p,n,g,f)=>{f.stencilRef=220+v.id};ghost.add(m,o);u.add(ghost);car.userData.r16EdgeMesh=ghost;}
  ghost.visible=fall.p<.82;ghost.position.set(fall.x+Math.cos(fall.a)*.36*fall.p,fall.y-1.8*fall.p*fall.p,fall.z+Math.sin(fall.a)*.36*fall.p);
  ghost.rotation.set(0,-(fall.a+fall.dir*2*Math.PI*Math.min(1,fall.p/.82)),0,"YXZ");ghost.scale.setScalar(1);if(fall.p>=.82&&!fall.puff){fall.puff=true;ttrR16FallBurst(te,ghost.position.x,Math.max(fall.y+.05,ghost.position.y),ghost.position.z);}
 }else if(ghost)ghost.visible=false;
}})(),h.sponde&&Hm(h,pe,Re,Oe),te.anima(pe,Re,Ze);let be=pe.cars[pe.io];be&&(E.position.set(be.rx,be.rh+1.55+
Math.sin(Ze*5)*.08,be.rz),E.rotation.y=Ze*2.4),E.visible=!!be&&pe.pano<.6&&!be.via&&!be.c?.done&&!ttrR18FallImpact(be.r16Fall),c.info.reset(),c.shadowMap.needsUpdate=!0,c.setRenderTarget(D),c.render(
u,pe.elimVista&&(pe.elimVista.nativeCamera||pe.pano<=0)?elimCam:g);markerProjection(pe.elimVista&&(pe.elimVista.nativeCamera||pe.pano<=0)?elimCam:g);let Ne=V?1:0;if(Ne){b.uniforms.t.value=D.texture,b.uniforms.p.value.set(1/D.width,1/D.height),ee(b,O);let ve=(Vt,ut,Ye,Ht)=>{_.uniforms.t.value=Vt.
texture,_.uniforms.d.value.set(Ye/Vt.width,Ht/Vt.height),ee(_,ut)};ve(O,B,1,0),ve(B,O,0,1),ve(O,U,1.4,0),ve(U,F,0,1),ve(F,U,1.5,0),ve(U,F,0,1.5)}S.uniforms.
t.value=D.texture,S.uniforms.a.value=O.texture,S.uniforms.b.value=F.texture,S.uniforms.k.value=Ne*.95,ee(S,null)}function Qe(pe){Oe.r23SupportY=0,Oe.r18FallCamera=0,Oe.r18FallYaw=0,Oe.r18FallAim=null,te.azzera(),h.sponde&&
Wm(h),A.posa(pe),s.nuova?.(Oe),Ee(0,-1)}return{app:Oe,R:c,cam:g,tele:A,corpi:W,schiera:he,vernicia:R,disegna:rt,misura:j,nuovaGara:Qe,get qualita(){return V},
set qualita(pe){V=Ce(pe,0,2)},get dpr(){return L},conto(){return{chiamate:c.info.render.calls,triangoli:c.info.render.triangles,geometrie:c.info.memory.
geometries,trame:c.info.memory.textures}},chiudi(){te.liberaReward?.(),de(),u.traverse(pe=>pe.geometry?.dispose());for(let pe of[D,O,B,U,F])pe?.dispose();c.dispose(),c.forceContextLoss()}}}var qm=globalThis.TTRCore;// R16 — use existing authoritative timers, never delay a recovery or an elimination point.
function ttrR18FallImpact(q){return !!q&&q.kind==="table"&&(q.left<=.63||q.p>=.999);}
// R31: the lower tabletop is still a surface. A platform descent keeps the vehicle, heading and existing slowdown.
function ttrSurfaceDropHeight(height,left,duration=.48){const u=Ce(1-Math.max(0,Number(left)||0)/duration,0,1);return Math.max(0,Number(height)||0)*(1-u*u);}
function ttrR16FallBurst(e,x,y,z){
 // Voluminous two-layer impact cloud, separate from driving smoke. The short
 // pre-age makes it visible on the same visual frame the miniature disappears.
 for(let i=0;i<6;i++){const a=i*2*Math.PI/6;e.nuvola(x+.35*Math.cos(a),y+.18,z+.35*Math.sin(a),1.02*Math.cos(a),1.02*Math.sin(a),.48,.94,()=>.5,.16);}
 for(let i=0;i<3;i++){const a=(i+.5)*2*Math.PI/3;e.nuvola(x+.19*Math.cos(a),y+.40,z+.19*Math.sin(a),.55*Math.cos(a),.55*Math.sin(a),.63,1.02,()=>.5,.16);}
}
function ttrR16FallState(previous,table,bridge,height,heading=0,spin=0){
 table=Math.max(0,Number(table)||0);bridge=Math.max(0,Number(bridge)||0);
 // A bridge/carton drop is rendered by the terrain-specific support, never as a void fall.
 const kind=table>0?'table':'',left=table;if(!kind)return null;
 const continues=previous?.kind===kind&&left<=previous.left+.08,total=continues?previous.total:Math.max(left,table>=1.26?1.4:table>=1.08?1.22:1.05);
 return {kind,left,total,startY:continues?previous.startY:height,startA:continues?previous.startA:heading,dir:continues?previous.dir:(Math.sign(spin)||1),puff:continues&&previous.puff,p:Ce((total-left)/Math.max(.01,total-(kind==='table'?.63:0)),0,1)};
}
function ttrR16CelebrationPose(left,alto){
 const p=Ce(1-left/1.56,0,1),theta=2*Math.PI*me(p),pivot=Ce((alto||.5)*.5,.15,.4);
 return {p,theta,lift:4*p*(1-p)*1.13+pivot*(1-Math.cos(theta)),offset:Math.sin(theta)*pivot};
}
// Oil lifetime comes from the authoritative packet (9s at creation), not object identity.
// A newer snapshot replaces the objects, and even an immediate hazard must be legible.
function ttrOilVisualRadius(p){return p.resta>0?p.r*Math.max(.9,me(p.eta/.12)):0;}
function ttrOilVisualPose(p,n,t){
 const x=p.x/45,z=p.y/45,resta=Math.max(0,p.t),eta=Math.max(.02,9-resta);
 const explicit=n.stato.olio?.(p,t);
 const floor=(x,z)=>n.terreno(x,z);
 const y=floor(x,z);
 return {x,z,r:p.r/45,fase:p.phase||0,resta,eta,y:Number.isFinite(y)?y:0,...explicit};
}
function Ym(n){let e=n.stato,t={cars:[],io:0,aperta:!0,mossa:1,avanzata:0,pano:1,olio:[],scatole:[],cordoli:[],rumori:[],partita:!1,
t:0,rumore:(o,l,c)=>{t.rumori.length<6&&t.rumori.push([o,l,c])}},i=null;function r(o){i=o;let l=Sr(1+Math.floor((o.time||0)*997)+o.cars.length*13);Object.
assign(t,{aperta:!0,mossa:1,avanzata:0,pano:1,partita:!1,t:0}),t.io=o.cars.indexOf(o.player),t.cordoli.length=0,t.cars=o.cars.map((c,h)=>({
id:h,modello:c.profile.id,c,rx:c.x/45,rz:c.y/45,ra:c.a,rh:0,vz:0,sh:0,sv:0,prima:{},lungo:(c.length||45)/45,deriva:0,speed:0,sterzo:0})),e.nuova(t,o,l)}
function a(o,l,c){o!==i&&r(o),t.t+=c,t.partita=o.countdown<=0,t.fixedCurbs=o.fixedCurbsV1===true;t.r24CurbSpacingV1=window.TTRExtraPilot?.r24SpacingEnabled(o)===true;let h=o.regole3d,u=o.player;t.primo=Math.max(...o.cars.map(p=>qm.racePosition(p))),t.avanzata=
Ce((u.done?3:qm.racePosition(u))/3,0,1),t.via=o.intro3d>0?null:o.countdown>0?o.countdown:performance.now()<(o.startGreenUntil||0)?0:null;let d=o.finished||
u.done&&o.mode!=="elimination"?null:o.intro3d>0?(window.TTRGameParts?.startCameraWeight?.(o.intro3d)??me((o.intro3d-.20)/2.30)):0;d!=null?(t.pano=d,t.fineDa=0):(t.fineDa=(t.fineDa||0)+c,t.pano=me((t.fineDa-.5)/3.2)),t.
aperta=h?h.aperto:!0,t.mossa=h?h.mossa==null?null:Ce((o.time-h.mossa)/h.durata,0,1):1,e.quadro(t,o,c),o.cars.forEach((p,m)=>s(t.cars[m],p,l(p),c));
t.elimVista=o.elimVista3d||null;t.raceTime=o.impactClock??o.time;t.impactVisuals=o.impactVisuals??(window.TTRGameEffectsVisuals?.impactList(o)||[]);
t.fantasma=null;
if(o.renderGhost3d){
 const p={...o.renderGhost3d,id:-1,speed:0,steer:0,profile:o.player.profile},f={id:-1,c:p,prima:{},rh:0,rx:0,rz:0,ra:0,sv:0,sh:0,vz:0};
 s(f,p,p,0,{...t});t.fantasma=f;
}
for(let p of t.
cars){let m=p.c.claw>0&&p.c.clawTarget;p.preda=m?t.cars[o.cars.indexOf(m)]:null;p.clawShot=o.clawChargesV1===true?window.TTRRacePowerups?.clawVisualPose(p.c,o.time):null;p.heldClaw=o.clawChargesV1===true&&p.c.item==="claw"&&(p.c.clawCharges??3)>0&&!(p.c.claw>0)&&!p.clawShot}c>0&&e.mobili?.(t,Math.min(c,.05)),t.olio=o.oils.filter(p=>p.owner!==-1&&p.t>0).slice(-96).map(p=>ttrOilVisualPose(p,n,t)),t.scatole=o.pickups.map(p=>({x:p.x/45,z:p.y/45,fase:p.phase||0,pronta:!(p.cool>0),instant:o.powerBalanceV1===true,preview:o.powerBalanceV1===true&&!o.multiPickupV1&&p.cool>0&&p.cool<=.4})),t.cordoli=h?h.colpi.splice(0):[];for(let p of t.cordoli){let m=t.
cars[p.auto];m&&!p.struscia&&(m.sv=Math.max(m.sv,1.2+1.1*Ce(p.forza/260,0,1)),m.scossa=.22,m.latoScossa=p.lato)}return t}function s(o,l,c,h,contesto=t){let u=c.x/
45,d=c.y/45,p=o.prima,m=c.jumpTotal||l.jumpTotal||1.13,g=c.jump>0;
const recovery=Number(l.shortcutRespawns)||0;
if(o.r16Recovery!=null&&recovery>o.r16Recovery&&l.lastPenaltyReason==='bordo-3d'&&[o.rx,o.rz,o.rh,o.ra].every(Number.isFinite)){
 o.r16EdgeGhost={x:o.rx,y:o.rh,z:o.rz,a:o.ra,p:0,dir:(o.id%2?1:-1)};
}
o.r16Recovery=recovery;
if(o.r16EdgeGhost){o.r16EdgeGhost.p=Math.min(1,o.r16EdgeGhost.p+h/.58);if(o.r16EdgeGhost.p>=1)o.r16EdgeGhost=null;}
Object.assign(o,{rx:u,rz:d,ra:c.a,speed:l.speed,sterzo:l.steer||0,grazia:l.respawnGrace||0,turbo:l.
boost||0,via:!!l.eliminated,aria:g,inAlto:g,cade:!1,dentro:!1,sotto:!1,appoggiata:!1,lama:!1,surfaceDrop:!1,pend:null,piega:0});let f=-Math.sin(l.a)*(l.skidVX||0)+Math.
cos(l.a)*(l.skidVY||0);o.vxu=(Math.cos(l.a)*l.speed+(l.hitVX||0)+(l.skidVX||0))/45,o.vzu=(Math.sin(l.a)*l.speed+(l.hitVY||0)+(l.skidVY||0))/45,o.deriva=
Math.abs(Math.atan2(f,Math.max(60,Math.abs(l.speed))));let v=n.terreno(u,d),x={vola:g,tot:m,u:g?Ce(1-c.jump/m,0,1):0,terra:v};o.volo=x.u,o.durataVolo=
m;let y=e.quota(o,l,c,x,contesto);
o.r16Fall=o.affonda||o.surfaceDrop?null:ttrR16FallState(o.r16Fall,c.tableFalling??l.tableFalling,c.bridgeFalling??l.bridgeFalling,o.rh,o.ra,c.tableSpin??l.tableSpin);
if(o.r16Fall&&!o.cade){const q=o.r16Fall;o.cade=o.sotto=o.inAlto=true;y=q.startY-1.6*q.p*q.p;}
let M=!g&&!o.inAlto&&!o.cade&&!o.dentro,b=Math.hypot(u-(p.x??u),d-(p.z??d))>1.5;p.x=u,p.z=d,M&&p.libera&&!b&&y<o.rh-o.sh-.001?(o.
giu=(o.giu||0)+ui*h,y=Math.max(y,o.rh-o.sh-o.giu*h)):o.giu=0,p.libera=M,o.sv-=20*h,o.sh=Math.max(0,o.sh+o.sv*h),o.sh<=0&&(o.sv=Math.max(0,o.sv)),M&&(y+=
o.sh),o.scossa=Math.max(0,(o.scossa||0)-h),o.scuote=o.scossa>0?Math.sin(t.t*46)*.13*o.scossa/.22:0;let _=h>0?Ce((y-o.rh)/h,-9,9):0;o.vz=fe(o.vz,_,.4),
o.aTerra=M,o.pend??(o.pend=g?o.vz>0?Math.min(.34,o.vz*.05):Math.max(-.24,o.vz*.045)*me((y-v-.12)/.9):0),o.atterra=p.aria&&!o.aria,o.rh=y,p.lama=o.lama,
p.aria=o.aria}return{g:t,nuova:r,quadro:a}}function na(n,{punti:e=1400,chiuso:t=!0}={}){let i=n.length,r=t?i:i-1,a=(M,b)=>n[t?di(M,i):Ce(M,0,i-1)][b],s=(M,b,_,S,T)=>.5*(2*b+(_-M)*T+(2*M-5*b+4*_-
S)*T*T+(3*b-M-3*_+S)*T*T*T),o=(M,b)=>{let _=Math.floor(M),S=M-_;return s(a(_-1,b),a(_,b),a(_+1,b),a(_+2,b),S)},l=[];for(let M=0;M<r;M++)for(let b=0;b<
12;b++){let _=M+b/12;l.push({f:_,x:o(_,0),z:o(_,1),w:o(_,2)})}t||l.push({f:r,x:n[i-1][0],z:n[i-1][1],w:n[i-1][2]});let c=l.length,h=[0],u=t?c:c-1;for(let M=1;M<=
u;M++){let b=l[M-1],_=l[M%c];h.push(h[M-1]+Math.hypot(_.x-b.x,_.z-b.z))}let d=h.at(-1),p=e,m=[],g=0;for(let M=0;M<p;M++){let b=t?d*M/p:d*M/(p-1);for(;g<
u-1&&h[g+1]<b;)g++;let _=l[g],S=l[(g+1)%c],T=(b-h[g])/(h[g+1]-h[g]);m.push({s:b,i:M,f:fe(_.f,g+1===c?i:S.f,T),x:fe(_.x,S.x,T),z:fe(_.z,S.z,T),w:fe(_.w,
S.w,T)})}let f=M=>m[t?di(M,p):Ce(M,0,p-1)],v=d/(t?p:p-1);for(let M of m){let b=f(M.i-2),_=f(M.i+2);M.a=Math.atan2(_.z-b.z,_.x-b.x),M.nx=-Math.sin(M.a),
M.nz=Math.cos(M.a)}for(let M of m)M.k=bm(f(M.i+6).a,f(M.i-6).a)/(12*v);let x=M=>{let b=0,_=p-1;for(;b<_;){let S=b+_>>1;m[S].f<M?b=S+1:_=S}return m[b].
s};return{P:m,N:p,M:i,LUNG:d,passo:v,chiuso:t,sDi:x,iDi:M=>t?Math.round(x(M)/d*p)%p:Math.round(x(M)/v)}}var rc=globalThis.TTRCore,Qx=rc.COURSE_Y_SHIFT,Td=129/45,ey=rc.routeAnchors.map(([n,e])=>[n/45,(e+Qx)/45,Td]),ac=na(ey),{P:An,N:ia}=ac;for(let n of An){
let e=2*Td;for(let t of An){let i=di(n.i-t.i,ia);Math.min(i,ia-i)*ac.passo>9&&(e=Math.min(e,Math.hypot(n.x-t.x,n.z-t.z)))}n.w=Math.min(Td,e/2-.03)}var os=n=>An[Math.
round(n*ia)%ia],wd=(n,e)=>{let t=os(n);return{x:t.x+t.nx*e,z:t.z+t.nz*e,a:t.a,i:t.i}},Gn=n=>n/45,Wi={x:38,z:20.45,r:1.22};function pt(n,e){let t=.16*Math.
sin((n-12)*.52)**2*me((n-12)/4)*me((33-n)/4)*me((e-23)/2)*me((30.5-e)/1.3),i=Math.hypot(n-37.6,e-20),r=me((n-37.4)/5);return t+=.85*me((i-6.6)/3.2)*me(
(14-i)/3)*r,t}var wr=(n,e,t)=>{let i=e-n.a.x,r=t-n.a.z;return{u:i*n.dir[0]+r*n.dir[1],v:-i*n.dir[1]+r*n.dir[0]}},ho=(n,e,t)=>({x:n.a.x+n.dir[0]*e-n.dir[1]*
t,z:n.a.z+n.dir[1]*e+n.dir[0]*t}),Fn={x:29.672,z:3.205},fi={x:12.13,z:5.26},Ci=Math.hypot(fi.x-Fn.x,fi.z-Fn.z),Le={a:Fn,b:fi,lungo:Ci,dir:[(fi.x-Fn.x)/
Ci,(fi.z-Fn.z)/Ci],alto:1.33,mezza:1.24,fetta:Ci*.15,da:Ci*.345,fino:Ci*.85},sc=na([[33.6,4.75,1.9],[31.7,3.75,1.6],[Fn.x,Fn.z,1.3],[fe(Fn.x,fi.x,.33),
fe(Fn.z,fi.z,.33),1.24],[fe(Fn.x,fi.x,.67),fe(Fn.z,fi.z,.67),1.24],[fi.x,fi.z,1.35],[10.3,5.95,1.8],[8.5,7.2,2.1]],{punti:260,chiuso:!1}),zb=(()=>{let n=Le.
mezza,e=Le.da+n*.92,t=Le.fino-n*.92,i=Math.ceil((t-e)/.9);return Array.from({length:i+1},(r,a)=>({x:Fn.x+Le.dir[0]*fe(e,t,a/i),z:Fn.z+Le.dir[1]*fe(e,t,
a/i),r:n}))})(),oc=n=>n<Le.fetta?Le.alto*n/Le.fetta:n<Le.da?null:Le.alto*Ce((Ci-n)/(Ci-Le.fino),0,1);for(let n of sc.P){let{u:e}=wr(Le,n.x,n.z);n.h=e>
0&&e<Ci?oc(e)??Le.alto:0,n.bordo=e>.35&&e<Ci-.4?"cordolo":"libero"}var ty=sc.P.filter(n=>n.bordo==="libero"),$m=(n,e,t=0)=>ty.some(i=>Math.hypot(i.x-n,
i.z-e)<i.w+t),Ri=os(.747),Sd=[Math.cos(Ri.a),Math.sin(Ri.a)],mi={p:.747,a:{x:Ri.x+Ri.nx*Gn(23.6)-Sd[0]*.62,z:Ri.z+Ri.nz*Gn(23.6)-Sd[1]*.62},dir:Sd,lungo:1.2,
largo:Gn(102.4),alto:.34,manico:1.5},lo=os(.7595),Ed={x:lo.x+lo.nx*Gn(32),z:lo.z+lo.nz*Gn(32),a:lo.a,rx:1.62,rz:2.16,collo:{x:17.95,z:10.95,r:.62}},dn=Ed,
Zm=Math.atan2(dn.collo.z-dn.z,dn.collo.x-dn.x),ny=Math.hypot(dn.collo.z-dn.z,dn.collo.x-dn.x);function Ad(n){let e=n-dn.a,t=1/Math.hypot(Math.cos(e)/dn.
rx,Math.sin(e)/dn.rz),i=Math.atan2(Math.sin(n-Zm),Math.cos(n-Zm));return Math.max(t*(1+.07*Math.sin(n*3+1)+.05*Math.sin(n*5)),Math.abs(i)<1.2?Math.min(
ny,dn.collo.r/Math.max(.02,Math.abs(Math.sin(i)))):0)}var Er=(n,e,t=0)=>Math.hypot(n-dn.x,e-dn.z)<Ad(Math.atan2(e-dn.z,n-dn.x))+t,gi={...wd(.437,.55),
r:.74,alto:.27},Jm=rc.trackPoint(.46),Km=rc.trackPoint(.64),co=[[Jm.x,Jm.y],[1440,505],[1410,426],[1370,362],[1330,335],[1290,320],[1225,315],[Km.x,Km.
y]].map(([n,e])=>[Gn(n),Gn(e)]),iy=(n,e)=>{let t=1e9;for(let i=1;i<co.length;i++){let[r,a]=co[i-1],[s,o]=co[i],l=s-r,c=o-a,h=Ce(((n-r)*l+(e-a)*c)/(l*l+
c*c),0,1);t=Math.min(t,Math.hypot(n-r-l*h,e-a-c*h))}return t},Qm=(n,e,t=0)=>iy(n,e)<2.02+t&&e<11.4&&e>7&&n>29.2;function uo(n,e){let t=pt(n,e),i=wr(mi,
n,e);i.u>=0&&i.u<=mi.lungo&&i.v>=0&&i.v<=mi.largo&&(t+=mi.alto*i.u/mi.lungo);let r=Math.hypot(n-gi.x,e-gi.z)/gi.r;return r<1&&(t+=gi.alto*(1-r*r)),t}for(let n of An)
n.h=uo(n.x,n.z);var Lb=[[.036,-57],[.05,-54],[.065,-50]].map(([n,e])=>({p:n,...wd(n,Gn(e)),rx:Gn(98.9),rz:Gn(52.9)})),Db=[.22,.39,.91].flatMap(n=>[-1,
1].map(e=>({p:n,...wd(n,e*Gn(57.6)),rx:Gn(72),rz:Gn(38.4),lato:e}))),ji={x:12.6,z:19.4,r:2.6},lc={x:21.2,z:20.4,r:2.35},Ar={x:16.75,z:22,r:.92},En={x:18.55,
z:9.65,r:1.02,dir:[-.42,.907]},Cn={x:30.6,z:-2.9,w:6.4,d:3.4,h:4.3},ra={x:3.4,z:-.4,r:3.5},Cd={x:9.9,z:13.1,r:1.2},cc={x:28.3,z:10.35,r:.95},aa={x:34.35,
z:8.72,r:.55},sa={x:45.3,z:10.4,r:1.6},hc={x:46.7,z:25.6,r:1.2},uc={x:45.4,z:4.2,r:2.9},ic={x:43.6,z:-2.4,r:1.3},dc={x:37.4,z:-1.8,r:1.8},Rd={x:49.2,z:.6,
r:1.6},Pd={x:49.4,z:-3.6,r:1.9},pc={x:36.4,z:1.1,r:1.3},fc={x:20.4,z:-1.9,r:2.1},Id=[[2.2,17.9,.98],[24.7,19.8,.7],[16.6,19.2,.7],[13.3,1.2,1.05],[10.4,
.1,.95],[2.6,30,1],[44.6,28.9,.9]].map(([n,e,t])=>({x:n,z:e,r:t})),zd=[12.3,13.6,14.9].map(n=>({x:n,z:23,r:.42})),ss=An[0],mc=[1,-1].map(n=>({x:ss.x+ss.
nx*n*(ss.w+.9),z:ss.z+ss.nz*n*(ss.w+.9),r:.72,lato:n})),pi=(n,...e)=>e.map(t=>({x:t.x,z:t.z,r:t.r,tipo:n})),po=[...pi("tazza",Wi,ra),...pi("scodella",
ji),...pi("piatto",lc,uc),...pi("lattiera",Ar),...pi("uovo",...zd),...pi("macaron",...mc),...pi("biscotto",...Id),...pi("vaso",{...En,r:1},{x:En.x-En.
dir[0]*1.1,z:En.z-En.dir[1]*1.1,r:1}),...[3.1,3.35,3.6].map(n=>({x:Ri.x+Ri.nx*n,z:Ri.z+Ri.nz*n,r:.22,tipo:"manico"})),...pi("barattolo",fc,Cd,cc,aa,sa,
hc,dc,Rd,Pd,pc),...pi("scatola",...[-2.4,0,2.4].map(n=>({...ic,x:ic.x+n}))),...pi("tostapane",...[-1.8,0,1.8].map(n=>({x:Cn.x+n,z:Cn.z,r:1.7})))];var gc={x0:-1.8,x1:51.6,z0:-5.8,z1:34},Ld=()=>it(512,512,n=>{n.fillStyle="#fff4e2",n.fillRect(0,0,512,512),n.fillStyle="rgba(234,112,98,.37)",n.fillRect(
0,0,256,512),n.fillRect(0,0,512,256);for(let e=0;e<512;e+=4)n.fillStyle=e%8?"rgba(255,255,255,.10)":"rgba(110,20,20,.055)",n.fillRect(e,0,2,512),n.fillRect(
0,e,512,2);n.strokeStyle="rgba(190,60,56,.26)",n.lineWidth=3;for(let e of[10,246])n.strokeRect(e,-9,0,530),n.strokeRect(-9,e,530,0)},{rep:!0}),e0=()=>it(
512,512,n=>{dt(4);for(let e=0;e<4;e++){let t=e*128,i=["#b9743c","#c17c42","#ad6a35","#bd7840"][e];n.fillStyle=i,n.fillRect(0,t,512,128);for(let r=0;r<
46;r++){let a=t+ie()*128,s=.6+ie()*2;n.fillStyle=ie()>.5?"rgba(80,36,10,.16)":"rgba(255,214,150,.12)",n.beginPath(),n.moveTo(0,a);for(let o=0;o<=512;o+=
32)n.lineTo(o,a+Math.sin(o/80+r)*3);for(let o=512;o>=0;o-=32)n.lineTo(o,a+s+Math.sin(o/80+r)*3);n.fill()}n.fillStyle="rgba(50,20,5,.55)",n.fillRect(0,
t,512,3),n.fillStyle="rgba(255,220,170,.25)",n.fillRect(0,t+3,512,2),n.fillStyle="rgba(50,20,5,.5)",n.fillRect(e*197%512,t,3,128)}},{rep:!0}),t0=()=>it(
256,256,n=>{dt(8);let e=n.createImageData(256,256);for(let t=0;t<65536;t++){let i=ie()*255,r=ie()>.86?255:90+ie()*90;e.data.set([i,r,0,255],t*4)}n.putImageData(
e,0,0)},{rep:!0,srgb:!1}),n0=()=>it(1024,764,(n,e,t)=>{let i=gc,r=e/(i.x1-i.x0),a=t/(i.z1-i.z0),s=g=>(g-i.x0)*r,o=g=>(g-i.z0)*a,l=g=>g*g*(3-2*g);n.fillStyle=
"#000",n.fillRect(0,0,e,t);let c=(g,f,v)=>{n.globalCompositeOperation="lighten";let x=g.length;for(let y=0;y<8;y++){n.fillStyle=`rgb(${Math.round(v*l(
(y+1)/8))},0,0)`,n.beginPath();let M=(b,_)=>{let S=g[b],T=Math.max(.1,S.w+.25-y*.12)*_;return[s(S.x+S.nx*T),o(S.z+S.nz*T)]};for(let b=0;b<x-(f?0:1);b++){
let _=(b+1)%x;n.moveTo(...M(b,1)),n.lineTo(...M(_,1)),n.lineTo(...M(_,-1)),n.lineTo(...M(b,-1)),n.closePath()}n.fill("nonzero")}},h=sc.P.filter(g=>g.bordo===
"libero");c(An,!0,235),c(h.filter(g=>g.i<110),!1,220),c(h.filter(g=>g.i>110),!1,220),c(co.slice(1,6).map(([g,f],v,x)=>{let y=x[Math.max(0,v-1)],M=x[Math.
min(x.length-1,v+1)],b=M[0]-y[0],_=M[1]-y[1],S=Math.hypot(b,_);return{x:g,z:f,nx:-_/S,nz:b/S,w:1.75}}),!1,235),n.globalCompositeOperation="lighter";for(let[
g,f]of[[7,9],[4,11],[2,12]]){n.strokeStyle=`rgb(0,0,${f})`,n.lineWidth=g;for(let v of[-.9,.15,1.1])n.beginPath(),An.forEach((x,y)=>{let M=v+Math.sin(x.
f*1.7)*.5,b=s(x.x+x.nx*M),_=o(x.z+x.nz*M);y?n.lineTo(b,_):n.moveTo(b,_)}),n.stroke()}let u=(g,f,v,x=190,y=1.34)=>{let M=n.createRadialGradient(s(g),o(
f),v*r*.55,s(g),o(f),v*r*y);M.addColorStop(0,`rgb(0,${x},0)`),M.addColorStop(1,"rgb(0,0,0)"),n.fillStyle=M,n.fillRect(s(g)-v*r*2,o(f)-v*a*2,v*r*4,v*a*
4)};for(let g of po)["tostapane","scatola","manico"].includes(g.tipo)||u(g.x,g.z+g.r*.08,g.r,g.tipo==="biscotto"?130:180);let d=(g,f,v,x,y)=>{n.save(),
n.translate(s(g),o(f)),n.rotate(v);for(let M=0;M<7;M++){let b=(6-M)*2;n.fillStyle="rgb(0,26,0)",n.fillRect(-x/2*r-b,-y/2*a-b,x*r+b*2,y*a+b*2)}n.restore()},
p=ho(Le,(Le.da+Le.fino)/2,0),m=Math.atan2(Le.dir[1],Le.dir[0]);d(p.x,p.z,m,Le.fino-Le.da,Le.mezza*2),d(Cn.x,Cn.z+.2,0,Cn.w,Cn.d);for(let g of po.filter(
f=>f.tipo==="scatola"))d(g.x,g.z,0,2.4,2.4);for(let[g,f,v]of[[31.2,30.9,.95],[8.6,16.6,.95]])n.strokeStyle="rgb(0,0,120)",n.lineWidth=3,n.beginPath(),
n.arc(s(g),o(f),v*r,.4,6),n.stroke()},{srgb:!1}),i0=()=>it(256,256,n=>{dt(12);let e=n.createRadialGradient(128,120,20,128,128,170);e.addColorStop(0,"#\
f6cf86"),e.addColorStop(.6,"#e2a14c"),e.addColorStop(1,"#a45a1e"),n.fillStyle=e,n.fillRect(0,0,256,256);for(let t=0;t<420;t++)n.fillStyle=ie()>.5?"rgb\
a(120,58,14,.20)":"rgba(255,238,190,.30)",n.beginPath(),n.ellipse(ie()*256,ie()*256,1+ie()*4,1+ie()*3,ie()*3,0,7),n.fill()}),fo=(n,e,t,i,r)=>{if(n.fillStyle=
"#ff9d1f",n.beginPath(),n.arc(e,t,i,0,7),n.fill(),!r){n.fillStyle="#ffc561",n.beginPath(),n.ellipse(e-i*.35,t-i*.4,i*.3,i*.2,-.6,0,7),n.fill();return}
n.fillStyle="#fff0c9",n.beginPath(),n.arc(e,t,i*.87,0,7),n.fill(),n.fillStyle="#ffb02e";for(let a=0;a<9;a++)n.beginPath(),n.moveTo(e,t),n.arc(e,t,i*.78,
a*.698+.06,a*.698+.63),n.fill()},ls=(n,e,t,i,r)=>{n.save(),n.translate(e,t),n.rotate(i),n.fillStyle="#2f9e4a",n.beginPath(),n.moveTo(0,0),n.quadraticCurveTo(
r*.5,-r*.42,r,0),n.quadraticCurveTo(r*.5,r*.42,0,0),n.fill(),n.strokeStyle="#bfe88f",n.lineWidth=r*.04,n.beginPath(),n.moveTo(r*.08,0),n.lineTo(r*.9,0),
n.stroke(),n.restore()},Dd=(n,e,t,i,r,a)=>{n.save(),n.translate(e,t),n.rotate(r),n.fillStyle=a,n.beginPath(),n.moveTo(0,-i*1.7),n.bezierCurveTo(i*.5,-i*
.7,i,-i*.3,i,i*.25),n.arc(0,i*.25,i,0,Math.PI),n.bezierCurveTo(-i,-i*.3,-i*.5,-i*.7,0,-i*1.7),n.fill(),n.fillStyle="rgba(255,255,255,.6)",n.beginPath(),
n.ellipse(-i*.35,i*.1,i*.16,i*.34,.3,0,7),n.fill(),n.restore()},Ud=(n=2.67)=>it(1024,384,e=>{let t=384*n;e.scale(1024/t,1);let i=e.createLinearGradient(
0,0,0,384);i.addColorStop(0,"#ffc23c"),i.addColorStop(1,"#ff8f1f"),e.fillStyle=i,e.fillRect(0,0,t,384),e.fillStyle="rgba(255,240,190,.35)";for(let s=0;s<
26;s++){e.beginPath();let o=s/26*6.283;e.moveTo(t*.5,170),e.arc(t*.5,170,t,o,o+.12),e.fill()}let r=(s,o)=>{e.moveTo(0,s),e.bezierCurveTo(t*.25,s-110,t*
.41,s+104,t*.68,s-10),e.bezierCurveTo(t*.83,s-63,t*.92,s+4,t,s-48),o&&(e.lineTo(t,384),e.lineTo(0,384))};e.fillStyle="#fff6e0",e.beginPath(),r(276,!0),
e.fill(),e.fillStyle="#0f7f66",e.beginPath(),r(310,!0),e.fill();let a=t*.5;fo(e,a-74,158,128),ls(e,a-110,44,-.5,118),ls(e,a-92,48,-2.4,96),fo(e,a+92,196,
116,!0),fo(e,t*.17,128,74,!0),fo(e,t*.84,120,80,!0),ls(e,t*.235,210,.5,74),ls(e,t*.765,214,2.6,78);for(let[s,o,l,c]of[[.29,70,19,.3],[.33,226,14,.1],[
.08,236,15,-.2],[.7,62,18,-.3],[.67,236,13,.2],[.93,226,16,.1]])Dd(e,t*s,o,l,c,"#ff7a12")}),r0=()=>it(1024,152,n=>{n.fillStyle="#ff9a24",n.fillRect(0,
0,1024,152),n.fillStyle="#0f7f66",n.fillRect(0,108,1024,44),n.fillStyle="#fff6e0",n.fillRect(0,99,1024,10);for(let e=0;e<7;e++)fo(n,78+e*145,52,36,e%2===
0),e%2?ls(n,72+e*145,20,-.5,34):Dd(n,150+e*145,56,11,.2,"#ffe2a0")}),a0=()=>it(512,704,n=>{let e=n.createLinearGradient(0,0,0,704);e.addColorStop(0,"#\
2b7fd4"),e.addColorStop(1,"#1b4fa3"),n.fillStyle=e,n.fillRect(0,0,512,704),n.fillStyle="rgba(255,255,255,.13)";for(let i=0;i<14;i++)n.beginPath(),n.moveTo(
256,400),n.arc(256,400,560,i/14*6.283,i/14*6.283+.22),n.fill();n.fillStyle="#ffd23f",n.beginPath();for(let i=0;i<32;i++){let r=i/32*6.283,a=i%2?188:232;
n.lineTo(256+Math.cos(r)*a,330+Math.sin(r)*a)}n.fill();let t=(i,r,a,s,o=0,l=1)=>{n.save(),n.translate(i,r),n.rotate(o),n.scale(1,l),n.lineWidth=a*.56,
n.strokeStyle="rgba(60,20,10,.22)",n.beginPath(),n.arc(a*.08,a*.12,a*.72,0,7),n.stroke(),n.strokeStyle=s,n.beginPath(),n.arc(0,0,a*.72,0,7),n.stroke(),
n.lineWidth=a*.12,n.strokeStyle="rgba(255,255,255,.6)",n.beginPath(),n.arc(0,0,a*.86,3.5,4.8),n.stroke(),n.restore()};t(256,150,92,"#ff7a3d"),t(128,226,
58,"#ff5a78",.3,.8),t(392,236,62,"#8a4a22",-.4,.8),t(182,316,46,"#e0a030",.5,.7),t(330,330,48,"#ff5a78",-.2,.7),t(70,92,34,"#ffcf3f",.4,.8),t(450,96,36,
"#ff8a3d",-.4,.8),n.fillStyle="#ffffff",n.beginPath(),n.ellipse(256,446,196,46,0,0,7),n.fill();for(let[i,r,a]of[[120,420,20],[396,418,22],[256,396,26],
[196,404,16],[320,402,17]])Dd(n,i,r,a,0,"#ffffff");for(let[i,r,a]of[[150,444,"#ff5a78"],[214,458,"#ffb02e"],[286,448,"#ff8a3d"],[350,456,"#8a4a22"]])t(
i,r,34,a,0,.42);n.fillStyle="#fffaf0",n.beginPath(),n.moveTo(56,452),n.bezierCurveTo(66,600,150,650,256,650),n.bezierCurveTo(362,650,446,600,456,452),
n.bezierCurveTo(420,506,92,506,56,452),n.fill(),n.strokeStyle="#e23b4f",n.lineWidth=16,n.beginPath(),n.moveTo(72,524),n.bezierCurveTo(150,578,362,578,
440,524),n.stroke(),n.fillStyle="#e23b4f",n.fillRect(0,672,512,32)}),s0=()=>it(512,192,n=>{n.fillStyle="#fff6e6",n.fillRect(0,0,512,192),n.strokeStyle=
"#c8203c",n.lineWidth=10,n.strokeRect(8,8,496,176),n.fillStyle="rgba(200,32,60,.10)";for(let t=0;t<9;t++)for(let i=0;i<4;i++)n.beginPath(),n.arc(30+t*
57+i%2*28,28+i*46,7,0,7),n.fill();let e=(t,i,r)=>{n.save(),n.translate(t,i),n.scale(r,r),n.fillStyle="#e0213f",n.beginPath(),n.moveTo(-40,-28),n.quadraticCurveTo(
0,-52,40,-28),n.quadraticCurveTo(34,30,0,54),n.quadraticCurveTo(-34,30,-40,-28),n.fill(),n.fillStyle="#ffe08a";for(let[a,s]of[[-20,-20],[2,-26],[22,-18],
[-11,-4],[12,-4],[-18,12],[1,14],[17,12],[0,32]])n.beginPath(),n.ellipse(a,s,2.6,4.4,0,0,7),n.fill();n.restore();for(let a of[-2.7,-1.57,-.45])ls(n,t,
i-36*r,a,34*r)};e(256,100,1.42),e(104,106,.92),e(408,106,.92)}),o0=()=>it(256,256,n=>{let e=n.createRadialGradient(128,128,20,128,128,128);e.addColorStop(
0,"#c98a52"),e.addColorStop(1,"#6e3a18"),n.fillStyle=e,n.fillRect(0,0,256,256),n.fillStyle="#fff0d8";for(let t=0;t<4;t++){n.beginPath();let i=74-t*16,
r=92+t*24;n.moveTo(128,r+i*.7),n.bezierCurveTo(128-i*1.2,r-i*.1,128-i*.5,r-i*.8,128,r-i*.2),n.bezierCurveTo(128+i*.5,r-i*.8,128+i*1.2,r-i*.1,128,r+i*.7),
n.fill(),n.fillStyle=t%2?"#fff0d8":"#a9683a"}}),l0=()=>it(512,512,n=>{let e=n.createLinearGradient(0,0,0,512);e.addColorStop(0,"#8fd0ff"),e.addColorStop(
.62,"#fff0cf"),e.addColorStop(1,"#ffd9a0"),n.fillStyle=e,n.fillRect(0,0,512,512),n.fillStyle="rgba(255,255,255,.85)";for(let[t,i,r]of[[110,120,34],[150,
108,44],[196,124,32],[350,70,26],[384,62,34],[420,76,24]])n.beginPath(),n.arc(t,i,r,0,7),n.fill();for(let[t,i]of[[400,"#a9d08a"],[440,"#7fb866"],[478,
"#5d9a50"]]){n.fillStyle=i,n.beginPath(),n.moveTo(0,512);for(let r=0;r<=512;r+=16)n.lineTo(r,t-26*Math.sin(r/90+t)-10*Math.sin(r/31));n.lineTo(512,512),
n.fill()}}),c0=()=>it(256,256,n=>{dt(5),n.fillStyle="#e9dcc6",n.fillRect(0,0,256,256);for(let e=0;e<4;e++)for(let t=0;t<4;t++){let i=.93+ie()*.07;n.fillStyle=
(e*2+t)%8===3?`rgb(${176*i},${214*i},${206*i})`:`rgb(${252*i},${244*i},${228*i})`,n.beginPath(),n.roundRect(e*64+3,t*64+3,58,58,6),n.fill(),n.fillStyle=
"rgba(255,255,255,.4)",n.fillRect(e*64+8,t*64+8,40,4)}},{rep:!0}),h0=()=>it(256,256,n=>{for(let e=0;e<2;e++)for(let t=0;t<2;t++)n.fillStyle=(e+t)%2?"#\
7b3f2b":"#c98d63",n.fillRect(e*128,t*128,128,128);n.strokeStyle="rgba(40,16,8,.5)",n.lineWidth=4,n.strokeRect(0,0,128,128),n.strokeRect(128,128,128,128)},
{rep:!0}),Nd=()=>it(128,512,n=>{for(let e=0;e<4;e++)for(let t=0;t<16;t++)n.fillStyle=(e+t)%2?"#fffaf0":"#3a2320",n.fillRect(e*32,t*32,32,32)});var an=Math.PI*2,Pi=(n,e,t,i=14,r=10)=>new At(1,i,r).scale(n,e,t),kn=(n,e,t,i=7,r=!1,a=.5)=>new so(new no(n.map(s=>new C(...s)),r,"catmullrom",a),t,e,
i,r);function Od(n,e,t){let i=new zt,r=n/2,a=e/2,s=Math.min(t,r,a);return i.moveTo(-r+s,-a),i.lineTo(r-s,-a),i.quadraticCurveTo(r,-a,r,-a+s),i.lineTo(
r,a-s),i.quadraticCurveTo(r,a,r-s,a),i.lineTo(-r+s,a),i.quadraticCurveTo(-r,a,-r,a-s),i.lineTo(-r,-a+s),i.quadraticCurveTo(-r,-a,-r+s,-a),i}var Bd=(n,e,t=.04,i=4)=>new wn(
n,t>0?{depth:e-2*t,bevelEnabled:!0,bevelThickness:t,bevelSize:t,bevelOffset:-t,bevelSegments:2,curveSegments:i}:{depth:e,bevelEnabled:!1,curveSegments:i}).
translate(0,0,t).rotateX(-Math.PI/2),vt=(n,e,t,i=.1,r=.04,a=4)=>Bd(Od(n,e,i),t,r,a);function Ii(n,e){let t=n.length,i=n.reduce((r,[a,s],o)=>{let[l,c]=n[(o+
1)%t];return r+a*c-l*s},0)>0?1:-1;return n.map(([r,a],s)=>{let o=n[(s+t-1)%t],l=n[(s+1)%t],c=[r-o[0],a-o[1]],h=[l[0]-r,l[1]-a],u=Math.hypot(...c),d=Math.
hypot(...h),p=[-c[1]/u*i,c[0]/u*i],m=[-h[1]/d*i,h[0]/d*i],g=e/(1+p[0]*m[0]+p[1]*m[1]);return[r+(p[0]+m[0])*g,a+(p[1]+m[1])*g]})}var Cr=class{constructor(e,t,{onde:i=.08,spesso:r=.07,foro:a=0,giri:s=6,alza:o=.02,ordine:l=1,quota:c=()=>0,quotaFissa:fixedQuota=false}={}){let u=[];Object.assign(this,{n:72,giri:s,
onde:i,spesso:r,foro:a,alza:o,quota:c,quotaFissa:fixedQuota,ultimaForma:null,p:new Float32Array((s+1)*72*3)});for(let p=0;p<s;p++)for(let m=0;m<72;m++){let g=p*72+m,f=p*72+(m+1)%72;u.push(g,
f,g+72,f,f+72,g+72)}let d=new Be;d.setAttribute("position",new lt(this.p,3)),d.setAttribute("normal",new lt(new Float32Array(this.p.length),3)),d.setIndex(
u),this.m=new xe(d,t),Object.assign(this.m,{frustumCulled:!1,receiveShadow:!0,visible:!1,renderOrder:l}),e.add(this.m)}stendi(e,t,i,r=1){let{n:a,giri:s,
p:o}=this,l=Math.cos(e.a),c=Math.sin(e.a),h=e.i,u=0;if(this.m.visible=t>.02,!this.m.visible)return;
// RC21: Desk ink rests on static terrain. At full spread, keep the same exact
// vertices and normals instead of recomputing/reuploading them each draw.
if(this.quotaFissa){let k=this.ultimaForma;
if(k&&k[0]===e.x&&k[1]===e.z&&k[2]===e.a&&k[3]===e.i&&k[4]===t&&k[5]===i&&k[6]===r)return;
this.ultimaForma=[e.x,e.z,e.a,e.i,t,i,r]}for(let p=0;p<=s;p++){let m=this.foro+(1-this.foro)*
p/s;for(let g=0;g<a;g++){let f=g/a*an,v=m*(1+this.onde*(Math.sin(f*3+h)+.6*Math.sin(f*5+h*2))),x=Math.cos(f)*v*t,y=Math.sin(f)*v*i,M=e.x+x*l-y*c,b=e.z+
x*c+y*l;o[u++]=M,o[u++]=this.quota(M,b)+this.alza+this.spesso*r*Math.sqrt(Math.max(0,1-m**6)),o[u++]=b}}let d=this.m.geometry;d.attributes.position.needsUpdate=
!0,d.computeVertexNormals()}via(){this.m.visible=!1}};var ay=Math.PI*2,Fd=new C,u0=new C,sy=new Pe,oy=new ct,ly=new Tt,oa=class extends Cr{constructor(e,t,i){super(e,t,{quota:pt,...i})}},Gd=class{constructor(e,t){
let i=this.n=16,r=this.l=9,a=[];this.p=new Float32Array((i+1)*r*3),this.q=new Float32Array(this.p.length);for(let o=0;o<i;o++)for(let l=0;l<r;l++){let c=o*
r+l,h=o*r+(l+1)%r;a.push(c,c+r,h,h,c+r,h+r)}let s=new Be;s.setAttribute("position",new lt(this.p,3)),s.setAttribute("normal",new lt(this.q,3)),s.setIndex(
a),this.m=new xe(s,t),Object.assign(this.m,{frustumCulled:!1,castShadow:!0,visible:!1}),e.add(this.m)}versa(e,t,i,r,a){if(this.m.visible=r>i+.01,!this.
m.visible)return;let{n:s,l:o,p:l,q:c}=this,h=t.x-e.x,u=t.z-e.z,d=Math.hypot(h,u)||1,p=-u/d,m=h/d,g=0;for(let f=0;f<=s;f++){let v=fe(i,r,f/s),x=e.x+h*v,
y=e.z+u*v,M=fe(e.y,t.y,v*v)+.25*v*(1-v),b=(.2-.07*v+.03*Math.sin(v*14-a*22))*(f===0&&i>0||f===s&&r<1?.15:1);for(let _=0;_<o;_++){let S=_/o*ay,T=p*Math.
cos(S)+h/d*Math.sin(S),D=m*Math.cos(S)+u/d*Math.sin(S);l[g]=x+T*b,c[g++]=T,l[g]=M,c[g++]=.2,l[g]=y+D*b,c[g++]=D}}this.m.geometry.attributes.position.needsUpdate=
this.m.geometry.attributes.normal.needsUpdate=!0}};function cy(n){let e=X("#fffaf0"),t=X("#2f6fc4"),i=new ze,r=.92/.95,a=new Mt,s=new Mt,o=new Mt,l=new tn,
c=[[0,0],[.62,0],[.72,.06],[.9,.56],[.95,.78],[.955,.82],[.965,1.04],[.96,1.08],[.9,1.4],[.76,1.86],[.7,2.16],[.73,2.36],[.8,2.52],[.83,2.6],[.78,2.63],
[.68,2.4],[.62,2.16],[.68,1.86],[.8,1.3],[0,1.25]],h=44,u=new Wt(c.map(f=>new ae(Math.max(1e-4,f[0]),f[1])),h),d=u.attributes.position,p=u.attributes.
normal;for(let f=0;f<d.count;f++){let v=d.getX(f),x=d.getY(f),y=d.getZ(f),M=Math.exp(-((Math.atan2(y,v)/.4)**2))*me((x-1.75)/.8);d.setXYZ(f,v+.36*M,x+
.07*M,y*(1-.18*M))}u.computeVertexNormals();for(let f=0;f<c.length;f++){let v=h*c.length+f,x=[p.getX(f)+p.getX(v),p.getY(f)+p.getY(v),p.getZ(f)+p.getZ(
v)],y=Math.hypot(...x)||1;for(let M of[f,v])p.setXYZ(M,x[0]/y,x[1]/y,x[2]/y)}i.da(K(0,0,0,0,0,0,r),u,(f,v)=>v>.8&&v<1.06||v>2.55?t:e,{ao:.82,su:1.04}),
i.da(K(-.9*r,1.5*r,0),new Lt(.52,.11,10,20,Math.PI*1.15).rotateZ(Math.PI*.42),t);let m=new xe(i.geo(),n.mat.lucido),g=new xe(new _t(.64,28).rotateX(-Math.
PI/2),n.mLatte);return m.castShadow=m.receiveShadow=!0,g.position.y=2.1,m.material=n.mBrocca,o.add(m,g,l),l.position.set(1.1,2.6,0),o.position.x=-.66,
s.position.x=.66,s.add(o),a.add(s),a.position.set(Ar.x,pt(Ar.x,Ar.z),Ar.z),a.rotation.y=-.7,n.S.add(a),{r:a,giu:s,becco:l,latte:g}}function hy(n){let e=new zt,
t=.3;e.moveTo(-t,-t-.07),e.lineTo(t,-t-.07),e.quadraticCurveTo(t+.07,-t-.07,t+.07,-t),e.lineTo(t+.07,t),e.quadraticCurveTo(t+.07,t+.07,t,t+.07),e.lineTo(
-t,t+.07),e.quadraticCurveTo(-t-.07,t+.07,-t-.07,t),e.lineTo(-t-.07,-t),e.quadraticCurveTo(-t-.07,-t-.07,-t,-t-.07);let i=new wn(e,{depth:.6,bevelEnabled:!0,
bevelThickness:.06,bevelSize:.05,bevelSegments:2,curveSegments:3}).translate(0,0,-.3),r=new we({color:"#fffdf8",roughness:.85,emissive:"#fff4e0",emissiveIntensity:.1});
return[0,1].map(()=>{let a=new xe(i,r);return a.castShadow=a.receiveShadow=!0,a.visible=!1,n.S.add(a),a})}function uy(n){let{a:e,dir:t,lungo:i,largo:r,
alto:a}=mi,s=new Mt,o=new Mt,l=new zt,c=r+.06,h=i;l.moveTo(c,h*.36),l.lineTo(c,h*.7),l.quadraticCurveTo(c-.16,h,c-.62,h),l.lineTo(.62,h),l.quadraticCurveTo(
0,h,0,h*.62),l.quadraticCurveTo(0,h*.1,.52,0),l.lineTo(c-.55,0),l.quadraticCurveTo(c-.14,h*.04,c,h*.36);let u=new Pe().makeBasis(new C(0,0,1),new C(1,
0,0),new C(0,1,0)),d=new wn(l,{depth:.05,bevelEnabled:!0,bevelThickness:.025,bevelSize:.03,bevelSegments:2,curveSegments:12}).applyMatrix4(u),p=new we(
{color:"#dfe6ee",roughness:.16,metalness:.88,envMap:n.S.environment,envMapIntensity:1.25}),m=new xe(d,p),g=new ze;g.da(K(h*.53,.05,c+.08,0),new Ve(.17,
.2,.24,16).rotateX(Math.PI/2),X("#cfd6de")),g.da(K(h*.53,.06,c+.62,0),new Kr(.27,.42,6,16).rotateX(Math.PI/2).scale(1.12,.74,1),X("#c8413c"));for(let M of[
.46,.82])g.da(K(h*.53,.24,c+M,0),new At(.07,8,6),X("#f4e3c0"));let f=new xe(g.geo(),n.mat.lucido);for(let M of[m,f])M.castShadow=M.receiveShadow=!0,o.
add(M);o.rotation.z=Math.atan2(a,i)-.02,s.add(o);let v=new ze;v.da(K(1.24,.12,1.25,.08),new ht(.52,.27,1.2,3,2,3),(M,b)=>b>.1?[1,.86,.42]:[.96,.74,.26]),
v.da(K(1.42,.05,.42,.4),new At(.2,10,6).scale(1.2,.4,1),[1,.82,.36]);let x=new xe(v.geo(),n.mat.lucido);x.castShadow=x.receiveShadow=!0,s.add(x);let y=new xr(
new Hi({map:n.sfTondo,transparent:!0,opacity:0,blending:Mr,depthWrite:!1}));return y.renderOrder=6,o.add(y),s.position.set(e.x,pt(e.x,e.z)+.01,e.z),s.
rotation.y=-Math.atan2(t[1],t[0]),n.S.add(s),{lama:o,luccica:y,riposo:o.rotation.z,largo:c,lungo:h}}function d0(n,e,t,i){let{brocca:r,getto:a,latte:s,
zucchero:o,avviso:l,ombra:c,cubi:h,lama:u,grani:d,orloL:p,orloZ:m}=n.mosse,g=e.latte,f=e.zucchero;if(g){let M=-Math.atan2(g.z-Ar.z,g.x-Ar.x),b=g.eta;r.
r.rotation.y+=Math.atan2(Math.sin(M-r.r.rotation.y),Math.cos(M-r.r.rotation.y))*.16;let _=me((b-1.05)/.75)*(1-me((b-4.4)/.8)),S=b<1.2?Math.sin(t*46)*.055*
me(b/.3)*(1-me((b-.8)/.4)):0;r.giu.rotation.z=-.8*_+S,r.latte.visible=_<.5,r.r.updateMatrixWorld(!0),r.becco.getWorldPosition(Fd),a.versa(Fd,u0.set(g.
x,pt(g.x,g.z)+.05,g.z),Ce((b-4.35)/.28,0,1),Ce((b-1.72)/.28,0,1),t);let T=g.rx*(.35+.65*g.livello)*(g.livello>.01?1:0),D=(g.rz+.1)*g.livello;s.stendi(
g,T,D,.4+.6*g.livello),p.stendi(g,T?T+.1:0,D+.1),p.m.material.opacity=.6*me(g.livello*3),b>2&&b<4.5&&i&&i.vicinoA(g.x,g.z)>.05&&Math.random()<.5&&i.schizzi(
g.x,pt(g.x,g.z)+.1,g.z,1,"#ffffff",2.6,2.6,1.05)}else r.giu.rotation.z*=.8,r.latte.visible=!0,a.m.visible=!1,s.via(),p.via();if(f){let M=f.eta,b=M-1.2,
_=pt(f.x,f.z);h.forEach((O,B)=>{let U=b+.1*B,F=B?-1:1,V=f.x+Math.cos(f.a+B)*.46*F,H=f.z+Math.sin(f.a+B)*.3*F,k=Ce((U+.42)/.42,0,1),q=me((b-.15)/1.5),L=U>
0?Math.exp(-U*9)*Math.sin(U*32)*.22:0;O.visible=U>-.42&&q<.97,O.position.set(V,_+.36*(1-q)*(1+L)+(1-k*k)*6,H),O.rotation.set((1-k)*(4+B),B*.9+(1-k)*3,
(1-k)*2),O.scale.set((1+.3*q)*(1-L*.5),Math.max(.04,(1-q)*(1+L)),(1+.3*q)*(1-L*.5))});let S=f.rx*(.35+.65*f.livello)*(f.livello>.01?1:0),T=(f.rz+.1)*f.
livello;o.stendi(f,S,T,.5+.5*f.livello),m.stendi(f,S?S+.09:0,T+.09),m.m.material.opacity=.7*me(f.livello*3);let D=me(Ce(M/1.2,0,1));if(d.visible=f.livello>
.02,d.visible){let O=Math.cos(f.a),B=Math.sin(f.a),U=.35+.65*f.livello;for(let F=0;F<d.count;F++){let V=F*2.39996,H=.15+.92*Math.sqrt((F+.5)/d.count),
k=Math.cos(V)*H*f.rx*U,q=Math.sin(V)*H*(f.rz+.1)*f.livello,L=f.x+k*O-q*B,j=f.z+k*B+q*O;d.setMatrixAt(F,sy.compose(Fd.set(L,pt(L,j)+(H<.9?.11:.05),j),oy.
setFromEuler(ly.set(F,F*2,F*3)),u0.setScalar(Math.min(1,f.livello*1.4)*(.7+F%4*.2))))}d.instanceMatrix.needsUpdate=!0}c.stendi(f,b<.1?.3+.75*D:0,.3+.5*
D),c.m.material.opacity=.5*D}else{for(let M of h)M.visible=!1;d.visible=!1,o.via(),m.via(),c.via()}let v=g&&g.eta<2?g:f&&f.eta<1.2?f:null;if(v){let M=.9+
.1*Math.sin(t*11);l.stendi(v,v.rx*M,(v.rz+.1)*M),l.m.material.opacity=.85*me(v.eta/.25),l.m.material.color.set(v===g?"#3f7fd0":"#c98a2c")}else l.via();
let x=e.molla||0;u.lama.rotation.z=u.riposo+(x>0?Math.sin((1-x)*34)*.2*x*x:0);let y=t*.55%1;u.luccica.position.set(u.lungo*.5,.16,u.largo*(1.05-y*1.1)),
u.luccica.scale.setScalar(.9+.7*Math.sin(Math.PI*y)),u.luccica.material.opacity=.85*Math.sin(Math.PI*y)**2}var p0=()=>it(64,64,n=>{let e=n.createRadialGradient(
32,32,0,32,32,32);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.5,"rgba(255,255,255,.86)"),e.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=
e,n.fillRect(0,0,64,64)},{srgb:!1});function f0(n){let{S:e}=n;n.mLatte=new hn({color:"#fffefa",roughness:.16,clearcoat:1,clearcoatRoughness:.08,emissive:"\
#e8eefc",emissiveIntensity:.16}),n.mBrocca=new we({vertexColors:!0,roughness:.24,metalness:.05,side:Ot});let t=new hn({color:"#e3bd78",roughness:.34,clearcoat:.8,
clearcoatRoughness:.25,emissive:"#7a4d14",emissiveIntensity:.1}),i=new Mn(new ht(.085,.085,.085),new we({color:"#ffffff",roughness:.5,emissive:"#fffff\
f",emissiveIntensity:.12}),44);Object.assign(i,{frustumCulled:!1,castShadow:!0,visible:!1}),e.add(i);let r=a=>new oa(e,new je({color:a,transparent:!0,
opacity:0,depthWrite:!1}),{spesso:0,alza:.012,giri:3,onde:a==="#8d7a78"?.08:.1});n.mosse={orloL:r("#8d7a78"),orloZ:r("#8a5a22"),brocca:cy(n),getto:new Gd(
e,n.mLatte),cubi:hy(n),lama:uy(n),grani:i,latte:new oa(e,n.mLatte,{spesso:.09}),zucchero:new oa(e,t,{spesso:.1,onde:.1}),ombra:new oa(e,new je({color:"\
#1c0d06",transparent:!0,opacity:0,depthWrite:!1}),{onde:0,spesso:0,giri:3}),avviso:new oa(e,new je({color:"#ffffff",transparent:!0,opacity:0,depthWrite:!1}),
{onde:0,spesso:.01,foro:.88,giri:1,alza:.035,ordine:2})}}var py=1.75,fy=1.25,my=n=>fe(py,fy,me((Math.abs(n)-.05)/.2));function cs(n,e,t=[]){for(let i of n){let r=my(i.p.k);if(t.some(s=>Math.hypot(s.x-i.x,s.z-
i.z)<r))continue;let a=e(i,t.length);a&&t.push({x:i.x,z:i.z,nx:i.p.nx*i.s,nz:i.p.nz*i.s,...a})}return t}var kd=["#ff8a3d","#ffcf3f","#ff5a78","#a5622c"],gy=["#ff9fb8","#a9e2b3","#ffdc8f","#cdaef3","#ffb692"],m0=["anello","stella","anello","palline","anel\
lo","cuscino"];function vy(n,e){return n>.962||n<.018?"macarone":e>0&&n>.182&&n<.245?"chicco":n>.717&&n<.781?"lampone":e<0&&n>.474&&n<.585?"fettina":null}
var xy=(n,e)=>{let t=wr(mi,n,e);return t.u>-.4&&t.u<mi.lungo+.4&&t.v>-.3&&t.v<mi.largo+2.2||Er(n,e,.22)||Qm(n,e)||po.some(i=>Math.hypot(i.x-n,i.z-e)<i.
r+.28)},yy=n=>n.u>-5.2&&n.u<Le.fetta+.45&&Math.abs(n.v)<Le.mezza+.45,My=n=>n.u>Le.da-.35&&n.u<Le.lungo+.3&&Math.abs(n.v)<Le.mezza+.35;function g0(){let n=Sr(
51),t=globalThis.TTRCore.crumbMarkers().map(s=>{let o=s.x/45,l=s.y/45,c=1e9,h=An[0];for(let u of An){let d=(u.x-o)**2+(u.z-l)**2;d<c&&(c=d,h=u)}return{
x:o,z:l,p:h,t:h.i/ia,s:(o-h.x)*h.nx+(l-h.z)*h.nz>0?1:-1}}).filter(s=>!$m(s.x,s.z,.2)&&!(s.s>0&&s.t>.57&&s.t<.66));for(let s of An){let o=s.i/ia;o>.57&&
o<.66&&t.push({x:s.x+s.nx*(s.w+.04),z:s.z+s.nz*(s.w+.04),p:s,t:o,s:1})}t.sort((s,o)=>s.s-o.s||s.t-o.t);for(let s of t)s.b=wr(Le,s.x,s.z);let i=s=>!xy(
s.x,s.z)&&!My(s.b),r=Array.from({length:6},(s,o)=>{let l=o/6*6.2832+.3,c=Math.cos(l),h=Math.sin(l);return{x:aa.x+c*1.12,z:aa.z+h*.9,nx:-c,nz:-h,tipo:"\
fettina",cereale:!1,porta:!1,alza:.08,ry:n()*6.3,rx:.1+n()*.1,s:.84+n()*.08}}),a=cs(t,(s,o)=>{if(!i(s))return null;let l=vy(s.t,s.s),c=l||m0[o%m0.length],
h={tipo:c,cereale:!l,porta:s.s>0&&yy(s.b),ry:n()*6.3},u=n(),d=n();return c==="anello"?Object.assign(h,{alza:.11,c:kd[o%4],s:1.02+u*.1}):c==="stella"?Object.
assign(h,{alza:.1,c:o%4?"#ffd76a":"#ffb84a",s:1.06+u*.1,rx:d*.16-.08}):c==="palline"?Object.assign(h,{alza:.14,s:1.06+u*.1,k:.9+d*.3}):c==="cuscino"?Object.
assign(h,{alza:.13,s:1.04+u*.1,rx:d*.2-.1,k:.95+d*.2}):c==="macarone"?Object.assign(h,{c:gy[o%5],s:1+u*.08}):c==="chicco"?Object.assign(h,{alza:.13,rx:u*
.4-.2,s:1.04+d*.14,k:.9+u*.5}):c==="lampone"?Object.assign(h,{alza:.14,c:o%3===2?"#3d49b8":"#e8274b",s:.6+u*.08}):c==="fettina"&&Object.assign(h,{alza:.08,
rx:.1+d*.1,s:.84+u*.08}),h},r);for(let s of a)s.y=pt(s.x,s.z)+(s.alza||0);return{pezzi:a,orlo:t.filter(i)}}function hs(n,e){let t=0;for(let i of e)if(!i.via&&!i.inAlto&&!i.sotto)for(let r of[.3,-.3]){let a=n.x-i.rx-Math.cos(i.ra)*r,s=n.z-i.rz-Math.sin(i.ra)*
r,o=Math.hypot(a,s),l=n.r+.3;if(o>=l||o<1e-6)continue;let c=a/o,h=s/o,u=i.vxu*c+i.vzu*h,d=n.vx*c+n.vz*h;if(n.x+=c*(l-o),n.z+=h*(l-o),u>d){let p=(u-d)*
1.2;n.vx+=c*p,n.vz+=h*p,t=Math.max(t,p)}}return t}var mo=globalThis.TTRCore,_y=mo.breakfastBridge,x0=4,y0=6,M0=x0+y0;function by(n){let e=[],t=(r,a,s)=>{let o;for(let l=0;l<9;l++){let c=os(r+n()*a),h=s(
c);if(o={x:c.x+c.nx*h,z:c.z+c.nz*h},e.every(u=>Math.hypot(u.x-o.x,u.z-o.z)>.85))break}return o},i={vx:0,vz:0,vy:0,gx:0,gz:0,y:null,colpo:0};for(let r=0;r<
x0;r++)e.push({...i,...t(.325,.085,a=>(n()-.5)*2*(a.w-.5)),r:.27,tipo:"mandorla",attrito:2,giro:n()*6});for(let r=0;r<7;r++)e.push({...i,...t(.83,.05,
()=>1.4+n()*1.1),r:.32,tipo:"mirtillo",attrito:1.1,giro:0});return e}function v0(n,e,t,i){if(!n?.def)return null;let r=n.def;return{x:r.x/45,z:r.y/45,
a:r.a,rx:r.rx/45,rz:r.ry/45,i:3+(r.p*1e3|0)%17,eta:i-n.at,avviso:r.warning??t,livello:e?.level||0,lato:r.side||1}}var Sy=(n,e,t)=>{let i=wr(Le,n,e);return Math.
abs(i.v)>Le.mezza||i.u<0||i.u>Le.lungo||(i.u<Le.fetta?!t.aperta:i.u<Le.fino)?0:oc(i.u)*me((Le.mezza-Math.abs(i.v))/.4)},_0={nuova(n,e,t){Object.assign(
n,{latte:null,zucchero:null,pioggia:!1,molla:0,mobili:by(t),caso:t})},quadro(n,e,t){let i=window.TTREnvironmentEvents,r=e.environmentEvents,a=n.caso;if(n.
latte=r?.active?.def?.kind==="milk"?v0(r.active,i.zone(r),2,r.elapsed):null,n.zucchero=r?.sugar?v0(r.sugar,i.sugarZone(r),1.2,r.elapsed):null,!n.pioggia&&
e.regole3d?.pioggia!=null){n.pioggia=!0;for(let s=0;s<y0;s++){let o=os(.315+a()*.1),l=(a()-.5)*5.6;n.mobili.push({vx:(a()-.5)*2,vz:(a()-.5)*2,vy:-2,gx:0,
gz:0,r:.27,x:o.x+o.nx*l,z:o.z+o.nz*l,y:13,attesa:.2+s*.24,tipo:"mandorla",giro:a()*6,colpo:0,attrito:2})}}n.molla=Math.max(0,n.molla-t*.9)},quota(n,e,t,{
vola:i,u:r,terra:a},s){let o=n.prima,l=a;return n.lama=i&&!e.onBridge,n.cade=(t.bridgeFalling??e.bridgeFalling)>0,n.surfaceDrop=n.cade,n.inAlto=i||e.onBridge,n.lama&&!o.lama&&(n.pieno=e.speed>
.9*e.profile.max,n.alto0=n.rh,s.molla=1,n.parte=!0),n.capriola=n.lama&&n.pieno,e.onBridge?l=mo.breakfastSurfaceHeight(mo.breakfastProjection(t).t)/45+
(i?Math.sin(Math.PI*r)*.55:0):n.cade?(l=Math.max(a,ttrSurfaceDropHeight(e.breakfastFallHeight??mo.breakfastBridge.height,t.bridgeFalling??e.bridgeFalling)/45),n.pend=.08,n.piega=Math.sign(mo.breakfastProjection(t).lateral)*Math.cos(t.a-_y.angle)*.13):n.lama?l=fe(Math.max(n.alto0??a,a),a,r)+4*(n.pieno?2.1:1.75)*r*(1-r):l+=Sy(n.rx,n.rz,s),n.appoggiata=!!e.onBridge&&!i,n.sup=i||
n.inAlto||n.cade?null:e.wasInJam?"marmellata":e.environmentContact==="milk"?"latte":e.sugarResidueContact?"zucchero":null,l},suolo(n,e,t,i){let r=uo(n,
e),a=wr(Le,n,e);return Math.abs(a.v)>Le.mezza||a.u<0||a.u>Le.lungo||!t.c.onBridge&&(a.u<Le.fetta?!i.aperta:a.u<Le.fino)?r:oc(a.u)??r},mobili(n,e){for(let t of n.
mobili){if(t.attesa>0){t.attesa-=e;continue}let i=pt(t.x,t.z);if(t.y??(t.y=i),t.colpo=Math.max(0,t.colpo-e),t.y<i+.6){let a=hs(t,n.cars);a>0&&(t.vy=Math.
min(4.2,1+a*.5),t.colpo=.25)}t.x+=t.vx*e,t.z+=t.vz*e;let r=Math.exp(-(t.attrito??2.4)*e);t.vx*=r,t.vz*=r,t.gx+=t.vz*e/t.r,t.gz-=t.vx*e/t.r,t.y>i||t.vy>
0?(t.vy-=ui*e,t.y+=t.vy*e,t.y<=i&&(t.y=i,t.vy=t.vy<-2.2?-t.vy*.42:0)):t.y=i}}};var qt=X("#fffaf0"),yc=X("#2f6fc4"),Vn=X("#a9b2bd"),Vd=X("#c88a4e"),Hd=X("#2a1712"),go=X("#1f9aa0"),us=X("#ff8f1c"),Rr=Math.PI*2,vc=(n,e,t)=>new C(n,e,
t),jt=(n,e,t,i=12,r=8)=>new At(1,i,r).scale(n,e,t),sn=(n,e=0,t=1)=>K(n.x,pt(n.x,n.z),n.z,e,0,0,t),xc={anello:()=>new ze().da(null,new Lt(.215,.105,7,14).
rotateX(Math.PI/2),(n,e)=>[1,1,1].map(t=>t*(.86+e*1.6))).geo(),mirtillo:()=>new ze().da(null,jt(.32,.3,.32,14,10),(n,e,t)=>e>.24&&Math.hypot(n,t)>.06&&
Math.hypot(n,t)<.15?[.12,.1,.3]:[.26,.3,.72]).geo(),chicco:()=>new ze().da(null,jt(.29,.15,.2,12,8),(n,e,t)=>Math.abs(t+Math.sin(n*9)*.02)<.03&&e>0?[.09,
.035,.02]:[.36,.17,.08]).geo(),fettina:()=>{let n=new ze,e=(i,r,a)=>{let s=Math.hypot(i,a);return s>.3||Math.abs(Math.sin(Math.atan2(a,i)*4))<.1&&s>.05?
[1,.86,.6]:[1,.42,.03]},t=[1,.36,.02];for(let i of[1,-1])n.da(null,new yr(.001,.35,16,2).rotateX(-i*Math.PI/2).translate(0,i*.07,0),e),n.da(null,new yr(
.35,.42,16,1).rotateX(-i*Math.PI/2).translate(0,i*.07,0),t);return n.da(null,new Ve(.42,.42,.14,16,1,!0),t).geo()},lampone:()=>{let n=new ze,e=14;for(let t=0;t<
e;t++){let i=1-2*(t+.5)/e,r=Math.sqrt(1-i*i),a=t*2.39996,s=new ci(.135,0);s.setAttribute("normal",s.attributes.position.clone()),n.da(K(Math.cos(a)*r*
.18,i*.19,Math.sin(a)*r*.18,a),s,(o,l)=>{let c=.8+2.2*l;return[c,c,c]})}return n.geo()},mandorla:()=>new ze().da(null,jt(.38,.16,.22,12,8),n=>n>.2?[.52,
.27,.12]:[.74,.44,.2]).geo(),stella:()=>{let n=new zt;for(let t=0;t<10;t++){let i=t/10*Rr,r=t%2?.165:.33;n[t?"lineTo":"moveTo"](Math.cos(i)*r,Math.sin(
i)*r)}n.closePath();let e=new wn(n,{depth:.1,bevelEnabled:!0,bevelThickness:.05,bevelSize:.045,bevelSegments:1,curveSegments:1}).rotateX(-Math.PI/2);return new ze().
da(K(0,-.05,0),e,(t,i)=>[1,1,1].map(r=>r*(.8+i*1.6))).geo()},palline:()=>{let n=new ze,e=(t,i)=>{let r=.8+i*2;return[.46*r,.23*r,.11*r]};for(let[t,i,r]of[
[-.15,.08,.135],[.15,.07,.13],[.01,-.15,.125]]){let a=new ci(r,1);a.setAttribute("normal",a.attributes.position.clone()),n.da(K(t,r-.13,i,t*9),a,e)}return n.
geo()},cuscino:()=>new ze().da(null,jt(.32,.14,.25,12,8),(n,e,t)=>{let i=Math.sin((n+t)*28),r=Math.sin((n-t)*28),a=i>.55||r>.55?1.12:.8;return[.86*a,.56*
a,.22*a]}).geo(),macarone:()=>new ze().tornio(null,[[0,0],[.27,0],[.33,.04],[.33,.08],[.28,.1],[.29,.14],[.33,.16],[.33,.2],[.26,.24],[0,.25]],12,(n,e)=>e>
.09&&e<.15?[1.25,1.2,1.1]:[1,1,1],{ao:.86,su:1.06}).geo(),briciola:()=>new ze().da(null,new ci(.1,0),[1,1,1]).geo()};function S0(n){n.mat.cromo.envMapIntensity=
.85,n.mat.cromo.roughness=.2;let e={W:n,S:n.S,FO:n.FO,FL:n.FL,FC:n.FC,metti:n.metti};Ty(e),wy(e),Ey(e),Ay(e),Cy(e),Ry(e),Py(e),Iy(e),zy(e),f0(n),Ly(e)}
function Ty({W:n,FO:e,metti:t}){let i=gc,r=124,a=92,s=[],o=[],l=[];for(let x=0;x<=a;x++)for(let y=0;y<=r;y++){let M=i.x0+(i.x1-i.x0)*y/r,b=i.z0+(i.z1-
i.z0)*x/a;if(s.push(M,pt(M,b),b),o.push(M/3.3,-b/3.3),y&&x){let _=x*(r+1)+y;l.push(_-r-2,_-1,_,_-r-2,_,_-r-1)}}let c=new Be;c.setAttribute("position",
new Te(s,3)),c.setAttribute("uv",new Te(o,2)),c.setIndex(l),c.computeVertexNormals();let h=new we({map:Ld(),roughness:.95}),u={maschera:{value:n0()},grana:{
value:t0()},K:{value:new gt(i.x0,i.z0,1/(i.x1-i.x0),1/(i.z1-i.z0))}};h.onBeforeCompile=x=>{Object.assign(x.uniforms,u),x.vertexShader=`varying vec2 vX\
Z;
`+x.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vXZ=position.xz;`),x.fragmentShader=`varying vec2 vXZ;uniform sampler2D maschera,grana;uniform vec4 K;
`+x.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
  {vec2 m=(vXZ-K.xy)*K.zw;vec3 ma=texture2D(maschera,vec2(m.x,1.-m.y)).rgb;float g1=texture2D(grana,vXZ*.19).r,g2=texture2D(grana,vXZ*.83).g;
  float co=smoothstep(.22,.66,ma.r+(g1-.5)*.16);diffuseColor.rgb=mix(diffuseColor.rgb*vec3(.93,.80,.74),diffuseColor.rgb*(.985+.03*g2),co);diffuseColo\
r.rgb*=1.-ma.b*.9*step(ma.b,.3);
  diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.62,.40,.26),smoothstep(.3,.45,ma.b)*.8);diffuseColor.rgb*=1.-ma.g*.55;}`)},t(c,h,{ombra:!1}),
n.luci.tovaglia=h;let d=X("#cf3f3a"),p=X("#fff4e2"),m=i.x1-i.x0,g=i.z1-i.z0,f=(i.x0+i.x1)/2,v=(i.z0+i.z1)/2;for(let x of[i.z0,i.z1])e.box(K(f,-.03,x),
m+.5,.1,.5,d,{ao:1,su:1});for(let x of[i.x0,i.x1])e.box(K(x,-.03,v),.5,.1,g+.5,d,{ao:1,su:1});for(let x=i.x0+.6;x<i.x1;x+=1.1)for(let y of[i.z0,i.z1])
e.box(K(x,.06,y),.6,.03,.1,p);for(let x=i.z0+.6;x<i.z1;x+=1.1)for(let y of[i.x0,i.x1])e.box(K(y,.06,x),.1,.03,.6,p)}function wy({W:n,S:e,FO:t,metti:i}){
let s=e0();s.repeat.set(4.4,3.4),i(new tt(70,54).rotateX(-Math.PI/2),new we({map:s,roughness:.42}),{ombra:!1}).position.set(24.9,-.06,14),t.box(K(24.9,
-1.6,14),70,1.5,54,Vd,{ao:.5,su:.9});for(let v of[24.9-31,24.9+31])for(let x of[-9,37])t.box(K(v,-34,x),4,32.4,4,Vd,{ao:.3});let l=h0();l.repeat.set(16,
12),i(new tt(320,240).rotateX(-Math.PI/2),new we({map:l,roughness:.7,color:"#b9a090"}),{ombra:!1}).position.set(24.9,-34,30);let h=-13-9.5,u=c0();u.repeat.
set(20,9),i(new tt(200,90),new we({map:u,roughness:.6}),{ombra:!1,riceve:!1}).position.set(24.9,11,h);let p=new xe(new tt(50,31),new je({map:l0(),fog:!1}));
p.position.set(24.9,18.8,h+.2),e.add(p),n.luci.cielo=p.material;for(let[v,x,y,M]of[[0,3.2,52.5,1.4],[0,34.3,52.5,1.4],[-25.6,3.2,1.4,32.4],[25.6,3.2,1.4,
32.4],[-8.6,3.2,.9,31],[8.6,3.2,.9,31],[0,18.6,51,.8]])t.box(K(24.9+v,x,h+.6),y,M,1,qt,{ao:.8});t.box(K(24.9,1.4,h+4),60,.9,8,qt,{ao:.7,su:1});let m=(v,x)=>{
let y=new tt(9,35,26,1),M=y.attributes.position;for(let S=0;S<M.count;S++)M.setZ(S,Math.sin(M.getX(S)*3.4)*.55);y.computeVertexNormals();let b=Ld();b.
repeat.set(3,11);let _=i(y,new we({map:b,roughness:.9,side:Ot}),{ombra:!1});_.position.set(24.9+v,19.6,h+2.6),_.rotation.y=x};m(-24.4,.1),m(24.4,-.1),
dt(31);for(let[v,x,y]of[[-20.5,1.15,"#4fae54"],[-13.4,.9,"#7cc25a"],[14.6,1.2,"#3f9c52"],[21.4,.95,"#8ccf5f"]]){let M=K(24.9+v,2.3,h+5.6,0,0,0,x);n.FO.
tornio(M,[[0,0],[1.3,0],[1.75,2.3],[2,2.3],[2,2.9],[1.6,2.9],[1.5,2.5],[0,2.5]],18,X("#c4673f"),{ao:.7});for(let b=0;b<16;b++){let _=ie()*Rr,S=ie()*1.5;
t.da(M.clone().multiply(K(Math.cos(_)*S,3+ie()*2.4,Math.sin(_)*S,ie()*3,ie(),ie())),jt(.85,.55,.75,8,6),X(y,.8+ie()*.5))}}let g=new ze;for(let v=-7;v<
12;v++)g.box(K(v*15,-10,0),.75,120,.4,qt);for(let v=0;v<8;v++)g.box(K(35,v*15+4,0),330,.75,.4,qt);let f=i(g.geo(),new je({colorWrite:!1,depthWrite:!1}),
{riceve:!1});f.position.z=h-3}function Ey({W:n,S:e,FL:t,FC:i,metti:r}){let a=o0(),s=(u,d,p,m)=>{r(new _t(m,40).rotateX(-Math.PI/2),new we({map:a,roughness:.55}),
{ombra:!1}).position.set(u,d,p)};((u,d)=>{t.tornio(u,[[0,0],[.6*d,0],[.72*d,.1],[.9*d,.8],[d,1.75],[1.03*d,1.92],[.99*d,1.97],[.92*d,1.86],[.82*d,.9],
[.6*d,.3],[0,.26]],40,(p,m,g)=>Math.hypot(p,g)<d*(.6+m*.16)&&m>.28||m>1.36&&m<1.54||m>1.88?qt:go,{ao:.85,su:1.06}),t.da(u.clone().multiply(K(d*.98,1.05,
0)),new Lt(.48,.125,10,22,Math.PI*1.1).rotateZ(-Math.PI*.55),go)})(sn(Wi,.75),Wi.r/1.03),s(Wi.x,pt(Wi.x,Wi.z)+1.68,Wi.z,1.06);let l=ra.r/4.3,c=sn(ra,.55,
l);t.tornio(c,[[0,0],[1.7,0],[1.9,.14],[3.9,.5],[4.3,.66],[4.24,.76],[3.8,.62],[2,.3],[0,.28]],48,(u,d,p)=>{let m=Math.hypot(u,p);return m>4.02||m>3.2&&
m<3.45?go:qt},{ao:.8}),t.tornio(c,[[0,.28],[1.65,.28],[1.95,.6],[2.4,2.3],[2.62,4.7],[2.72,5],[2.62,5.1],[2.46,4.9],[2.24,2.5],[1.7,.8],[0,.7]],44,(u,d,p)=>Math.
hypot(u,p)<1.62+d*.19&&d>.75||d>3.3&&d<3.75||d>4.86?qt:go,{ao:.85,su:1.06}),t.da(c.clone().multiply(K(2.55,2.75,0)),new Lt(1.25,.3,12,26,Math.PI*1.1).
rotateZ(-Math.PI*.55),go),s(ra.x,4.5*l,ra.z,2.42*l),i.da(c.clone().multiply(K(-1.2,.78,2.9,.3)),jt(.72,.14,.46),Vn),i.box(c.clone().multiply(K(1,.74,2.35,
.3)),3.4,.1,.2,Vn);let h=(u,d,p,m)=>Array.from({length:d},(g,f)=>{let v=new xr(new Hi({map:n.sfTondo,transparent:!0,opacity:0,depthWrite:!1,color:"#ff\
ffff"}));return v.renderOrder=6,e.add(v),{s:v,f:f/d,x:u.x,z:u.z,y:p,k:m}});n.vapore=[...h(ra,7,5*l,1),...h(Wi,4,1.9,.42)]}function Ay({S:n,FO:e,FL:t,FC:i,
metti:r}){let a=ji.r/3.5,s=sn(ji,0,a);t.tornio(s,[[0,0],[1.5,0],[1.6,.28],[2.6,1.15],[3.3,2.2],[3.5,2.9],[3.42,3.02],[3.26,2.86],[2.5,1.4],[1.4,.55],[
0,.5]],46,(g,f)=>f>2.15&&f<2.55||f>2.95?yc:qt,{ao:.85}),r(new _t(3.06*a,44).rotateX(-Math.PI/2),new we({color:"#fffdf6",roughness:.12}),{ombra:!1}).position.
set(ji.x,2.42*a,ji.z),i.da(s.clone().multiply(K(-1.5,2.6,-.9,2.44,0,.28)),jt(1,.2,.7),Vn),i.box(s.clone().multiply(K(-3.3,3.3,-2.4,2.44,0,.28)),4.2,.14,
.3,Vn);let l=sn(lc,0,lc.r/5.2);t.tornio(l,[[0,0],[2.6,0],[2.9,.16],[4.7,.58],[5.2,.76],[5.14,.87],[4.6,.72],[3,.36],[0,.34]],56,(g,f,v)=>{let x=Math.hypot(
g,v);return x>4.95||x>4.1&&x<4.3?yc:qt},{ao:.85});let c=g=>{let y=[],M=[];for(let _=0;_<=60;_++){let S=_/60,T=(S-.5)*4.5,D=.1+1.02*Math.pow(Math.sin(Math.
PI*Math.min(.999,Math.max(.001,S))),.7)*(1+.13*Math.abs(Math.sin(S*Math.PI*5.5)));for(let O=0;O<=14;O++){let B=O/14*Rr,U=1.62+Math.cos(B)*D;if(y.push(
Math.cos(T)*U,D*.78+Math.sin(B)*D*.82,Math.sin(T)*U),_&&O){let F=_*15+O;M.push(F-14-2,F,F-1,F-14-2,F-14-1,F)}}}let b=new Be;b.setAttribute("position",
new Te(y,3)),b.setIndex(M),b.computeVertexNormals(),t.da(g,b,(_,S,T)=>{let D=Math.atan2(T,_)/4.5+.5,O=Math.abs(Math.sin(D*Math.PI*5.5));return[.52+.34*
O,.21+.24*O,.04+.08*O]},{ao:.8,su:1.1})};c(l.clone().multiply(K(-1.5,.36,-.5,.5))),c(l.clone().multiply(K(1.9,.36,.9,3.5))),dt(14);for(let g=0;g<9;g++)
t.da(l.clone().multiply(K(-.4+ie()*3.4,.66,2.4+ie()*1.3-g%3*.3)),jt(.33,.31,.33),X(g%4?"#3d49a8":"#d8284a"));let h=sn(Cd,.4,.96),u=X("#ff9fb8");t.tornio(
h,[[0,0],[.8,0],[.86,.1],[1.2,.7],[1.24,1.2],[1.08,1.62],[1.16,1.76],[1.06,1.76],[.98,1.6],[1.08,1.1],[0,.9]],32,(g,f)=>f>1.66?qt:u,{ao:.82});for(let g of[
1,-1])t.da(h.clone().multiply(K(g*1.2,1.05,0,g>0?0:Math.PI)),new Lt(.32,.09,8,16,Math.PI*1.1).rotateZ(-Math.PI*.55),u);dt(77);for(let g=0;g<11;g++)e.box(
h.clone().multiply(K((ie()-.5)*1.1,1.15+(g>6?.42:g*.05),(ie()-.5)*1.1,ie()*3,ie()*.5,ie()*.5)),.5,.46,.5,g%5===3?X("#d9a566"):qt,{ao:.86,su:1.02});let d=sn(
cc,.8),p=cc.r;t.da(d,jt(p,p*.97,p,26,18).translate(0,p*.95,0),(g,f)=>us.map(v=>v*(.8+.28*(f/p*.5)))),e.cil(d,.08,.06,.14,6,X("#6a4a20"),{y0:p*1.88}),e.
da(d.clone().multiply(K(p*.34,p*1.95,0,.4,0,-.35)),jt(p*.4,.05,p*.19,10,6),X("#3fa04c"));{let g=K(gi.x,pt(gi.x,gi.z)-.02,gi.z,.5),f=gi.r+.06,v=gi.alto+
.02,x=new _t(f,40,0,Rr);t.da(g,new Wt([[0,v],[.3*f,v*.93],[.6*f,v*.68],[.86*f,v*.3],[f,0]].reverse().map(y=>new ae(Math.max(1e-4,y[0]),y[1])),40),(y,M,b)=>{
let _=Math.hypot(y,b)/f;return _>.9?[1,.4,.03]:_>.8?[1,.88,.66]:_>.08&&Math.abs(Math.sin(Math.atan2(b,y)*5))<.1?[1,.84,.52]:[1,.5,.05]}),x.dispose()}{
let g=sn(aa,.3),f=aa.r;t.da(g,jt(f,f*.92,f,22,14).translate(0,f*.1,0),(x,y)=>us.map(M=>M*(.82+.3*y/f)));let v=new _t(f*.98,32).rotateX(-Math.PI/2+.62).
translate(0,f*.52,f*.16);t.da(g,v,(x,y,M)=>{let b=(M-f*.16)/.81,_=Math.hypot(x,b)/f;return _>.9?[1,.4,.03]:_>.8?[1,.9,.7]:_>.08&&Math.abs(Math.sin(Math.
atan2(b,x)*5))<.12?[1,.86,.56]:[1,.5,.05]})}let m=(g,f,v=9)=>{e.da(g,new Ve(f*.93,f,.42,30).translate(0,.21,0),(x,y,M)=>{let b=.9+.1*Math.sin(x*9)*Math.
sin(M*11);return[.8*b,.5*b,.23*b]},{ao:.7,su:1.12});for(let x=0;x<v;x++){let y=x/v*Rr*2.4,M=f*(.2+.62*(x/v));e.da(g.clone().multiply(K(Math.cos(y)*M,.42,
Math.sin(y)*M)),jt(.12,.08,.12,7,5),X("#4a2413"))}};dt(41),Id.forEach((g,f)=>{for(let v=0;v<(f===3?4:f===4?3:1);v++)m(K(g.x+(v?(ie()-.5)*.3:0),pt(g.x,
g.z)+v*.42,g.z+(v?(ie()-.5)*.3:0),ie()*6),g.r*(v?.96:1),9)})}function Cy({W:n,S:e,FO:t,FL:i,FC:r,metti:a}){let s=(k,q,L,j,ee)=>{let Q=ho(k,(q+L)/2,0),
W=Math.hypot(L-q,ee-j),te=vc(k.dir[0]*(L-q)/W,(ee-j)/W,k.dir[1]*(L-q)/W),de=vc(-k.dir[1],0,k.dir[0]),he=de.clone().cross(te);return he.y<0&&(de.negate(),
he.negate()),{m:new Pe().makeBasis(de,te,he),c:vc(Q.x,(j+ee)/2+pt(Q.x,Q.z),Q.z),Z:he,l:W}},o=Le.mezza,l=1.5,c=i0();c.repeat.set(1/(o*2+.2),1/(l*2+.2)),
c.offset.set(.5,.5),c.wrapS=c.wrapT=mr;let h=new zt;h.moveTo(-o+.22,-l),h.lineTo(o-.22,-l),h.quadraticCurveTo(o,-l,o-.04,-l+.3),h.lineTo(o-.08,l-.85),
h.quadraticCurveTo(o+.16,l-.05,o-.6,l),h.quadraticCurveTo(0,l+.08,-o+.6,l),h.quadraticCurveTo(-o-.16,l-.05,-o+.08,l-.85),h.lineTo(-o+.04,-l+.3),h.quadraticCurveTo(
-o,-l,-o+.22,-l);let u=new wn(h,{depth:.24,bevelEnabled:!0,bevelThickness:.06,bevelSize:.06,bevelSegments:2,curveSegments:8}).translate(0,0,-.3),d=[new we(
{map:c,roughness:.85}),new we({color:"#9a551f",roughness:.8})],p=()=>{let k=new xe(u,d);return k.castShadow=k.receiveShadow=!0,e.add(k),k},m=(k,q)=>{k.
quaternion.setFromRotationMatrix(q.m),k.position.copy(q.c)},g=Le.lungo,f=s(Le,0,Le.fetta+.04,0,Le.alto+.02),v=s(Le,g,Le.fino-.06,0,Le.alto+.02);m(p(),
v);let{x,z:y,w:M,h:b,d:_}=Cn,S=p(),T=p();n.pane={volo:S,altra:T,fine:{p:f.c.clone(),q:new ct().setFromRotationMatrix(f.m)},inizio:{p:vc(x-1.5,b-.45,y+
.75),q:new ct}},T.position.set(x+1.5,b-.45,y-.75);{let k=ho(Le,(Le.da+Le.fino)/2,0),q=Le.fino-Le.da,L=new we({map:r0(),roughness:.4}),j=new we({color:"\
#ff9a24",roughness:.5}),ee=a(new ht(q,Le.alto,o*2),[j,j,new we({map:Ud(q/o/2),roughness:.38}),j,L,L]);ee.position.set(k.x,Le.alto/2,k.z),ee.rotation.y=
Math.atan2(Le.dir[1],-Le.dir[0]),n.cartone=ee}let D=new zt,O=M/2-.2,B=1.3;D.moveTo(-O,.5),D.lineTo(-O,b-B),D.quadraticCurveTo(-O,b,-O+B,b),D.lineTo(O-
B,b),D.quadraticCurveTo(O,b,O,b-B),D.lineTo(O,.5);let U=new wn(D,{depth:_-.7,bevelEnabled:!0,bevelThickness:.35,bevelSize:.3,bevelSegments:4,curveSegments:10}).
translate(0,0,-(_-.7)/2),F=K(x,0,y);i.da(F,U,X("#7fd0bd"),{ao:.8}),r.box(F,M+.3,.5,_+.2,Vn,{y0:0});for(let k of[-.75,.75])r.box(F.clone().multiply(K(0,
0,k)),6.1,.12,.86,Vn,{y0:b-.04}),t.box(F.clone().multiply(K(0,0,k)),5.8,.1,.58,Hd,{y0:b+.02});let V=F.clone().multiply(K(-2.2,2.5,_/2+.05,0,Math.PI/2));
r.cil(V,.52,.5,.2,24,Vn),t.cil(V,.38,.34,.34,20,X("#e8efe9")),t.box(V.clone().multiply(K(0,.34,-.16)),.07,.04,.3,Hd);for(let k of[0,1,2])r.cil(F.clone().
multiply(K(-1+k*.62,2.5,_/2+.05,0,Math.PI/2)),.16,.15,.16,14,Vn);r.box(F,5.2,.16,.1,Vn,{y0:1.35});let H=a(new ht(.5,.5,1.1),new we({color:"#2a1712",roughness:.4}));
H.position.set(x+M/2+.35,1.6,y),n.leva=H}function Ry({W:n,S:e,FO:t,FL:i}){let r=Ed,a=new hn({color:"#b30f2c",roughness:.08,clearcoat:1,clearcoatRoughness:.04,
emissive:"#5a0010",emissiveIntensity:.35}),s=120,o=9,l=[r.x,pt(r.x,r.z)+.15,r.z],c=[];for(let M=1;M<=o;M++)for(let b=0;b<s;b++){let _=b/s*Rr,S=M/o,T=S*
Ad(_),D=r.x+Math.cos(_)*T,O=r.z+Math.sin(_)*T;l.push(D,pt(D,O)+.15*Math.sqrt(Math.max(0,1-S**6))+.012,O);let B=1+(M-1)*s+b,U=1+(M-1)*s+(b+1)%s;M===1?c.
push(0,U,B):c.push(B-s,U-s,B,U-s,U,B)}let h=new Be;h.setAttribute("position",new Te(l,3)),h.setIndex(c),h.computeVertexNormals(),n.metti(h,a,{ombra:!1}),
dt(22);for(let M=0;M<90;M++){let b=r.x+(ie()-.5)*7,_=r.z+(ie()-.5)*8;Er(b,_,-.3)&&t.da(K(b,pt(b,_)+.16,_,ie()*3),jt(.075,.03,.045,6,4),X("#ffd98a"))}for(let M=0;M<
40;M++){let b=r.x+(ie()-.5)*5,_=r.z+(ie()-.5)*5;M%3===0&&Er(b,_,-.5)&&i.da(K(b,pt(b,_)+.1,_,ie()*6,ie()*.5),jt(.24+ie()*.1,.14,.19,9,6),[.62,.02,.06])}
let u=new Mt,d=Math.atan2(En.dir[1],En.dir[0]),p=En.r/1.22,m=[[0,0],[1.12,0],[1.22,.15],[1.22,2.3],[.98,2.7],[.98,3]].map(M=>new ae(...M)),g=new xe(new Wt(
m,32),new hn({color:"#ffffff",transparent:!0,opacity:.28,roughness:.04,clearcoat:1,side:Ot,depthWrite:!1})),f=new xe(new Ve(1.08,1.08,2.45,28),a),v=new xe(
new Ve(.9,1.06,.5,24),a),x=new xe(new Ve(1.25,1.25,1.35,30,1,!0,-Math.PI/2-1.3,2.6),new we({map:s0(),roughness:.6,side:Ot}));f.position.y=1.3,v.position.
y=2.75,x.position.y=1.2,g.renderOrder=5,f.castShadow=g.castShadow=!0,u.add(f,v,x,g),u.scale.setScalar(p),u.rotation.set(0,-d,-Math.PI/2,"YXZ"),u.position.
set(En.x-En.dir[0]*1.35,En.r,En.z-En.dir[1]*1.35),e.add(u);let y=K(7.6,.02,1.6);t.cil(y,1,1,.36,28,X("#d8443e")),t.cil(y,.78,.78,.02,28,X("#fff4e2"),{
y0:.37})}function b0(n,e,t){let r=[];for(let l=0;l<t.length-1;l++)for(let c=0;c<4;c++){let h=c/4;r.push(t[l].map((u,d)=>fe(u,t[l+1][d],h)))}r.push(t.at(
-1));let a=[],s=[];r.forEach(([l,c,h],u)=>{for(let d=0;d<=10;d++){let p=Math.PI*d/10;if(a.push(Math.cos(p)*c,h-.1+Math.sin(p)*.13,l),u&&d){let m=u*11+
d;s.push(m-10-2,m-1,m,m-10-2,m,m-10-1)}}});let o=new Be;o.setAttribute("position",new Te(a,3)),o.setIndex(s),o.computeVertexNormals(),o.attributes.normal.
getY(Math.floor(10/2))<0&&(s.reverse(),o.setIndex(s),o.computeVertexNormals()),n.da(e,o,Vn,{ao:.9,su:1.05})}function Py({FO:n,FC:e,FL:t}){let i=K(-.35,
.1,20.4,Math.PI,0,0,.82),r=.03;e.da(i.clone().multiply(K(0,.1,0)),jt(1.6,.34,2.4,26,12),Vn),e.da(i.clone().multiply(K(0,.3,0)),jt(1.28,.14,2.02,24,8),
X("#aeb8c4")),b0(e,i.clone().multiply(K(0,0,0,r)),[[2.2,.62,.16],[3,.3,.3],[4.6,.2,.36],[8,.2,.3],[11,.3,.22],[13.4,.46,.16],[14.6,.44,.12],[15,.2,.1]]);
let a=K(27,0,32,.04);n.box(a,13.5,.1,3,X("#2b8f95"),{ao:.8,su:1.05}),n.box(a.clone().multiply(K(0,0,-1.35)),13.5,.11,.14,qt),n.box(a.clone().multiply(
K(0,0,1.35)),13.5,.11,.14,qt);let s=a.clone().multiply(K(.4,.12,0));for(let l=0;l<4;l++)e.box(s.clone().multiply(K(4.4,0,(l-1.5)*.33)),3,.13,.16,Vn);e.
box(s.clone().multiply(K(2.4,0,0)),1.4,.15,1.2,Vn),b0(e,s.clone().multiply(K(0,0,0,-Math.PI/2)),[[-1.8,.5,.1],[-1,.24,.12],[1,.17,.16],[4,.24,.12],[5.6,
.4,.1],[6.3,.36,.08],[6.6,.14,.06]]);let o=K(40.5,.52,31.9,-.1);t.da(o,new Ve(.5,.5,5.4,22).rotateZ(Math.PI/2),Vd);for(let l of[1,-1])t.da(o.clone().multiply(
K(l*3.4,0,0)),new Kr(.23,.9,5,12).rotateZ(Math.PI/2),X("#c8413c"))}function Iy({W:n,S:e,FO:t,FL:i,metti:r}){let a=An[0],s=["#ff9fb8","#a9e2b3","#ffdc8\
f","#cdaef3","#ffb692"],o=mc.find(p=>p.lato<0);for(let p of mc)for(let m=0;m<(p===o?6:2);m++){let g=X(s[(m*2+(p===o?0:1))%5]);t.tornio(K(p.x,pt(p.x,p.
z)+m*.56,p.z,m),[[0,0],[.66,0],[.74,.1],[.72,.2],[.6,.22],[.62,.33],[.72,.35],[.74,.44],[.6,.55],[0,.57]],22,(f,v)=>v>.21&&v<.34?qt:g,{ao:.85,su:1.08})}
t.cil(K(o.x,3.3,o.z),.06,.05,2.3,8,X("#e8c48a"));let l=new tt(1.7,1.05,14,1),c=l.attributes.position;for(let p=0;p<c.count;p++){let m=c.getX(p)+.85;c.
setXYZ(p,m,c.getY(p),Math.sin(m*3.4)*.13*m)}l.computeVertexNormals();let h=Nd();h.wrapS=h.wrapT=mr,h.repeat.set(1.5,.25),r(l,new we({map:h,roughness:.85,
side:Ot})).position.set(o.x+.05,5.05,o.z);let d=r(new tt(1.5,a.w*2-.1).rotateX(-Math.PI/2),new we({map:Nd(),roughness:.8,polygonOffset:!0,polygonOffsetFactor:-2}),
{ombra:!1});d.position.set(a.x,.04,a.z),d.rotation.y=-a.a,n.semafori=zd.map(p=>{let m=sn(p),g=pt(p.x,p.z);i.tornio(m,[[0,0],[.34,0],[.12,.16],[.12,.36],
[.42,.6],[.46,.78],[.36,.78],[0,.5]],18,yc),i.da(m,new At(.41,18,10,0,Rr,Math.PI*.28,Math.PI*.72).scale(1,1.15,1).translate(0,.86,0),qt);let f=new xe(
new At(.31,18,12).scale(1,.7,1),new we({color:"#e8c69e",roughness:.88,metalness:0}));f.castShadow=f.receiveShadow=!0;return f.position.set(p.x,g+1.2,p.z),e.add(f),f})}function zy({W:n,S:e,FO:t,FL:i,metti:r}){
let a=sn(sa,0,sa.r/1.77),s=sn(ic),o=sn(Rd,0,.95),l=sn(Pd),c=sn(uc,0,uc.r/3.3),h=sn(dc,0,dc.r/1.95),u=sn(hc,0,hc.r/1.38),d=sn(pc,0,pc.r/1.55),p=new hn(
{color:"#eaf6ff",transparent:!0,opacity:.2,roughness:.04,clearcoat:1,envMap:e.environment,envMapIntensity:1.5,depthWrite:!1}),m=(B,U,F,V)=>{let H=r(new Wt(
U.map(k=>new ae(...k)),34),F,V);return H.applyMatrix4(B),H};i.cil(a,1.62,1.62,2.5,30,X("#f0920c"),{ao:.55,su:1.35}),t.cil(a,1.77,1.77,.95,34,X("#fff4d\
c"),{y0:.75,tappo:!1}),t.cil(a,1.785,1.785,.13,34,X("#d98a10"),{y0:.86,tappo:!1}),t.cil(a,1.785,1.785,.13,34,X("#d98a10"),{y0:1.46,tappo:!1}),m(a,[[1.7,
0],[1.75,.2],[1.75,2.9],[1.5,3.3],[1.5,3.6]],p,{ombra:!1}).renderOrder=5;for(let B=0;B<6;B++)t.cil(a.clone().multiply(K(.5,2.6+B*.24,0,0,0,-.3)),.52-Math.
abs(B-2.5)*.06,.5-Math.abs(B-2.5)*.06,.15,16,X("#b97a3a"));t.cil(a.clone().multiply(K(.5,3.8,0,0,0,-.3)),.13,.13,4,10,X("#b97a3a"));let g=new we({map:a0(),
roughness:.55}),f=new we({color:"#1f5fb8",roughness:.55});r(new ht(7.2,9.9,2.4),[f,f,f,f,g,g]).applyMatrix4(s.clone().multiply(K(0,4.95,0,-.16))),i.cil(
o,1.55,1.55,5.2,30,qt),i.cil(o,1.55,.72,1.5,30,qt,{y0:5.2}),m(o,[[1.68,0],[1.7,5.3],[.82,7],[.8,8.2],[.95,8.3]],p,{ombra:!1}).renderOrder=5,i.cil(o,.92,
.92,.4,22,X("#d8443e"),{y0:8.2});let x=()=>{let B=Ud(2.41);return B.center.set(.5,.5),B.rotation=Math.PI/2,new we({map:B,roughness:.4})},y=x(),M=new we(
{color:"#ff9a24",roughness:.4});r(new ht(2.9,7,2.9),[y,y,M,M,y,y]).applyMatrix4(l.clone().multiply(K(0,3.5,0,.5))),t.prisma(l.clone().multiply(K(0,7,0,
.5)),[[-1.45,0],[1.45,0],[.12,1.5],[.12,2.1],[-.12,2.1],[-.12,1.5]],2.9,X("#ffb347")),i.cil(l.clone().multiply(K(.35,7.6,.75,.5,.72)),.48,.48,.4,18,X(
"#0f7f66")),i.tornio(c,[[0,0],[2,0],[2.3,.16],[3.1,.5],[3.3,.62],[3.24,.7],[2.4,.36],[0,.34]],44,qt),dt(9);for(let B=0;B<6;B++)t.da(c.clone().multiply(
K((ie()-.5)*.3,.34+B*.42,(ie()-.5)*.3)),new Ve(2.05,2.05,.4,34).translate(0,.2,0),(U,F,V)=>Math.hypot(U,V)>2||F<.02?[.96,.78,.45]:[.8,.47,.17]);t.box(
c.clone().multiply(K(.2,2.86,.1,.5)),.9,.34,.9,X("#ffe680")),i.da(c.clone().multiply(K(0,2.84,0)),new Ve(1.5,1.62,.1,26),X("#8a3d0c")),i.tornio(h,[[0,
0],[1.85,0],[1.95,.3],[1.5,3.2],[1.15,4.3],[1.2,4.5],[0,4.5]],34,(B,U)=>U>3.55&&U<3.95?qt:X("#2b5db0"),{ao:.8}),i.tornio(h,[[1.2,4.5],[1,5],[.3,5.3],[
.16,5.5],[.3,5.8],[0,5.95]],26,X("#2b5db0")),i.da(h.clone().multiply(K(1.7,2.8,0)),new Lt(1.2,.2,10,22,Math.PI*1.1).rotateZ(-Math.PI*.55),Hd),i.da(h.clone().
multiply(K(-1.75,3.1,0,0,0,.85)),new Ve(.22,.5,2.2,14),X("#2b5db0")),i.cil(u,1.05,1.2,2.5,26,X("#ff9d1f")),m(u,[[1.12,0],[1.38,3.5]],p,{ombra:!1}).renderOrder=
5,t.cil(u.clone().multiply(K(.5,1,0,0,0,-.28)),.1,.1,4.2,8,X("#ff5a78")),t.cil(d,.95,1.35,1.3,20,X("#e86a7e")),t.da(d.clone().multiply(K(0,1.35,0)),jt(
1.55,1.05,1.55,22,14),(B,U,F)=>Math.sin(B*6+F*3)*Math.sin(F*7)>.8?[.12,.1,.3]:[.82,.52,.24]);let _=sn(fc,0,fc.r/2.6),S=(B,U,F)=>i.da(B,jt(U,U*.96,U,22,
14),(V,H)=>F.map(k=>k*(.78+.3*(H/U*.5+.5))));i.tornio(_,[[0,0],[1.1,0],[1.2,.2],[1,.45],[1.9,.9],[2.6,1.9],[2.5,1.98],[1.8,1.05],[0,.7]],40,(B,U)=>U>1.55&&
U<1.75?qt:yc,{ao:.8});for(let[B,U,F,V,H]of[[-1.05,1.95,.5,1.02,us],[1.1,1.95,.4,1.04,us],[0,1.95,-1,1,us],[.05,2.95,.1,1.04,us],[-.2,1.7,1.55,.8,X("#8\
fce4a")],[1.65,2,-.95,.72,X("#ffd23f")]])S(_.clone().multiply(K(B,U,F)),V,H);for(let[B,U,F,V]of[[.35,4,.1,.5],[-1,3,.55,2.4]])t.da(_.clone().multiply(
K(B,U,F,V,0,-.35)),jt(.42,.05,.2,10,6),X("#3fa04c"));let T=new Mt,D=new ze;D.da(null,jt(.34,.26,.26,14,10),B=>Math.sin(B*19)>.1?[.09,.06,.05]:[1,.76,.12]);
let O=new xe(D.geo(),n.mat.opaco);O.castShadow=!0,T.add(O),n.ali=[1,-1].map(B=>{let U=new xe(new _t(.3,12).scale(1,.55,1),new je({color:"#ffffff",transparent:!0,
opacity:.6,side:Ot,depthWrite:!1}));return U.position.set(-.02,.24,B*.18),T.add(U),U}),e.add(T),n.ape=T}function Ly({W:n,S:e}){let t=new Pe,i=new we({
vertexColors:!0,roughness:.5}),{pezzi:r,orlo:a}=g0();as(n,r,xc,i,"#e3b06a");let s=["#d79a4e","#f0c98a","#b9702c"],o=[],l=[],c=gc,h=()=>ie()*6.3;dt(61),
a.forEach((d,p)=>{if(p%2)return;let m=d.x+(ie()-.5)*.5,g=d.z+(ie()-.5)*.5;o.push({x:m,z:g,y:pt(m,g)+.05,rx:ie()*3,ry:h(),s:.55+ie()*.8,c:s[ie()*3|0]})});
for(let d=0;d<240;d++){let p=c.x0+1+ie()*(c.x1-c.x0-2),m=c.z0+1+ie()*(c.z1-c.z0-2);o.push({x:p,z:m,y:pt(p,m)+.05,rx:ie()*3,ry:h(),s:.5+ie(),c:s[ie()*3|
0]})}nc(n,xc.briciola(),i,o,!1);let u=ji.r/3.5;for(let d=0;d<40;d++){let p=ie()*Rr,m=Math.sqrt(ie())*2.7*u;l.push({x:ji.x+Math.cos(p)*m,z:ji.z+Math.sin(
p)*m,y:2.47*u,rx:ie()*.5,ry:h(),c:kd[d%4],s:.95})}nc(n,xc.anello(),i,l),n.mobili={mirtillo:7,mandorla:M0};for(let d in n.mobili){let p=new Mn(xc[d](),
i,n.mobili[d]);p.castShadow=p.receiveShadow=!0,p.frustumCulled=!1;for(let m=0;m<p.count;m++)p.setMatrixAt(m,t.makeScale(0,0,0)),p.setColorAt(m,new _e(
"#fff"));e.add(p),n.mobili[d]=p}}var Xd=new Pe,Dy=new ct,Uy=new ct,Ny=new Tt,T0=new C,Oy=new C(1,1,1),By=new _e,Fy={marmellata:["#b3122e",1.8],latte:["#fffdf6",1.2]},Gy={marmellata:["\
#c4142f",16,3.6],latte:["#ffffff",14,3.4],zucchero:["#ffe9bd",10,2.6]},w0={sfondo:"#f3dfc4",strada:"#ecc9b5",nebbia:{colore:"#f6dcb8",gara:[70,190],pano:[
90,230]},cielo:["#e6ecff","#d08a66"],riflessi:{fondo:"#7d6656",luci:[[0,6,-9,14,7,.4,"#fff4dc",7],[-9,5,-3,.4,6,8,"#ffd9a8",3],[9,4,0,.4,5,10,"#9fd8e8",
1.6],[0,9,0,6,.4,3,"#ffffff",3],[0,-4,0,20,.4,20,"#c98a68",1]]},immagine:{soglia:[1.15,2.6],bagliore:[.16,.2],esposizione:.86,vignetta:.5,colore:1.16},
ombre:{lato:24,su:22,giu:22,lontano:140,pano:1.4},freccia:"#18b7a6",luci:[{cielo:.95,sole:3.6,colore:"#ffc79a",da:[-36,24,-30],ambiente:.24,alba:1},{cielo:.95,
sole:3.5,colore:"#ffdfb8",da:[-27,31,-30],ambiente:.25,alba:.35},{cielo:.98,sole:3.2,colore:"#ffefd6",da:[-14,38,-26],ambiente:.26,alba:0},{cielo:1,sole:3,
colore:"#fff6e6",da:[-3,42,-20],ambiente:.27,alba:0}],pano:{largo:{centro:[24.9,16],raggio:46,quota:36,angolo:.1,oscilla:.12,guarda:[24.4,0,14.6],campo:40}},
costruisci:S0,tracce:{opaco:.34,colore:n=>{let e=Fy[n.sup];e&&([n.tintaS,n.sporca]=e);let t=n.sporca||0;return n.sporca=Math.max(0,t-.05),t>0?n.tintaS:
n.deriva>.12&&n.speed>90?"#4a3430":null}},accendi(n,e){n.luci.cielo.color.set("#ffffff").lerp(By.set("#ffb98a"),e.alba*.75).multiplyScalar(1.15-e.alba*
.3)},prepara(n){let[e]=n.W.matAuto;e.color.setScalar(.88),e.envMapIntensity=.55,e.roughness=.34,n.W.contorno.uniforms.s.value=.00175,n.W.contornoForte.
uniforms.s.value=.00175},nuova(n){n.W.panePrima=n.W.apertaPrima=void 0},anima(n,e,t,i,r){var g,f;for(let v of n.vapore){let x=(v.f+i*.11)%1,y=v.f*9;v.s.
position.set(v.x+Math.sin(y+x*4)*(.5+x*.9)*v.k,v.y+x*6.5*v.k,v.z+Math.cos(y*1.7+x*3)*.7*v.k),v.s.scale.setScalar((1.6+x*3.4)*v.k),v.s.material.opacity=
.26*Math.sin(Math.PI*x)}d0(n,e,i,r);let{volo:a,altra:s,inizio:o,fine:l}=n.pane,c=e.mossa??0,h=me(c),u=Cn.h-.45;if(a.position.lerpVectors(o.p,l.p,h),a.
position.y+=Math.sin(Math.PI*c)*3.4,a.quaternion.slerpQuaternions(o.q,l.q,h),c>0&&c<1&&a.quaternion.multiply(Uy.setFromAxisAngle(T0.set(1,0,0),-Math.PI*
2*me(c))),s.position.y=u+(e.mossa==null?0:Math.max(0,Math.sin(Math.min(1,c*1.7)*Math.PI))*3),n.leva.position.y=e.mossa==null?1.6:fe(1.6,3.4,me(c*6)),e.
mossa!=null&&n.panePrima===null&&r.schizzi(Cn.x-1,Cn.h+.4,Cn.z,18,"#e8b063",3,6),n.panePrima=e.mossa,e.aperta&&n.apertaPrima===!1){r.schizzi(l.p.x,.3,
l.p.z,26,"#fff3df",6,3);for(let v=0;v<9;v++){let x=v*.7;r.nuvola(l.p.x+Math.cos(x),.15,l.p.z+Math.sin(x),Math.cos(x)*3,Math.sin(x)*3,.3,.7)}Xm(n,l.p.x-
1,l.p.z,e.fixedCurbs)}if(e.fixedCurbs&&e.aperta&&!n.apertaPrima)Xm(n,l.p.x-1,l.p.z,true);n.apertaPrima=e.aperta; // The egg-cup props are decorative; only the HUD shows the countdown.
let d={mirtillo:0,mandorla:0};for(let v of e.mobili){let x=n.mobili[v.tipo],y=d[v.tipo]++;if(y>=x.count)continue;if(v.attesa>0){x.setMatrixAt(y,Xd.makeScale(
0,0,0));continue}let M=v.tipo==="mirtillo",b=M?1:.6;x.setMatrixAt(y,Xd.compose(T0.set(v.x,(v.y??0)+(M?.3:.16),v.z),Dy.setFromEuler(Ny.set(v.gx*b,(v.giro||
0)+(v.gx+v.gz)*.2,v.gz*b)),Oy.setScalar(M?1:1.12)))}for(let v in d){let x=n.mobili[v];for(let y=d[v];y<x.count;y++)x.setMatrixAt(y,Xd.makeScale(0,0,0));
x.instanceMatrix.needsUpdate=!0,x.instanceColor&&(x.instanceColor.needsUpdate=!0)}for(let v of e.cars){let x=r.corpi[v.id];if(!x)continue;n.ombreVolo??
(n.ombreVolo=[]);let y=(g=n.ombreVolo)[f=v.id]??(g[f]=(()=>{let _=new xe(new tt(1,1).rotateX(-Math.PI/2),new je({map:n.sfVolo??(n.sfVolo=p0()),color:"\
#1a0804",transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3}));return _.renderOrder=3,n.S.add(_),_})()),M=v.c.onBridge?0:pt(v.rx,v.rz),
b=v.rh-M;if(y.visible=!v.via&&!v.cade&&b>.25&&(v.aria||v.sh>.25),y.visible&&(y.position.set(v.rx,M+(Er(v.rx,v.rz)?.2:.06),v.rz),y.rotation.y=-v.ra,y.scale.
set(1.35+b*.16,1,.95+b*.14),y.material.opacity=Ce(.86-b*.14,.42,.8)),v.capriola){let _=2*Math.PI*me(Ce((v.volo*v.durataVolo-.06)/(v.durataVolo-.15),0,
1)),S=.26;x.rotation.z+=_,x.position.y+=S*(1-Math.cos(_)),x.position.x+=Math.cos(v.ra)*Math.sin(_)*S,x.position.z+=Math.sin(v.ra)*Math.sin(_)*S}if(v.parte&&
(v.parte=!1,r.schizzi(v.rx,.4,v.rz,v.id===e.io?16:8,"#ffd98a",3.4,3.4)),v.atterra){r.schizzi(v.rx,v.rh+.1,v.rz,8,"#e9c79a",4,2);for(let _=0;_<5;_++)r.
nuvola(v.rx+Math.cos(_*1.26)*.3,v.rh+.04,v.rz+Math.sin(_*1.26)*.3,Math.cos(_*1.26)*1.6,Math.sin(_*1.26)*1.6,.16,.5)}if(t>0&&v.id===e.io&&v.lama&&Er(v.
rx,v.rz)&&Math.random()<.5&&r.schizzi(v.rx,.2,v.rz,1,"#d01a34",1.2,4.4),v.sup!==v.supPrima){v.supPrima=v.sup;let _=Gy[v.sup];_&&r.schizzi(v.rx,v.rh+.15,
v.rz,_[1],_[0],_[2],_[2])}v.sup==="marmellata"&&t>0&&Math.random()<.3&&r.schizzi(v.rx,v.rh+.1,v.rz,1,"#c4142f",2,2.4)}let p=i*.9,m=n.ape;m.position.set(
sa.x+Math.cos(p)*2.6,4+Math.sin(i*2.3)*.5,sa.z+Math.sin(p)*2),m.rotation.set(0,-Math.atan2(Math.cos(p)*2,-Math.sin(p)*2.6),0),n.ali.forEach((v,x)=>v.rotation.
x=(x?1:-1)*(.5+.8*Math.sin(i*70)))}};var E0={T:ac,terreno:uo,scena:w0,stato:_0,telecamera:{gradi:TTR_NATIVE_RACE_ELEVATION,distanza:23,campo:28.300286203955547},prova:{da:{x:405,y:1170,a:0},stato:{latte:{x:16,z:25.4,a:0,rx:2.2,
rz:1.2,i:4,eta:2.6,livello:.8,avviso:2},zucchero:{x:38,z:23,a:0,rx:1.6,rz:.8,i:5,eta:1.6,livello:.5,avviso:1.2},mobili:[],molla:0}}};var qi=globalThis.TTRBoxTrack,Ct=n=>n/45,vo=n=>({x:Ct(n.x),z:Ct(n.y)}),la=Ct(94),Wd=na(qi.anchors.map(([n,e])=>[Ct(n),Ct(e),la])),{P:ca,N:Pr}=Wd,C0=n=>ca[Math.
round(n*Pr)%Pr],ky=(n,e)=>{let t=1e9;for(let i of ca)t=Math.min(t,(i.x-n)**2+(i.z-e)**2);return Math.sqrt(t)},Xe={x0:Ct(181),x1:Ct(2419),z0:Ct(146),z1:Ct(
1454)},_n=.95,bn=.7,zi=2.4,vi=4.6,Hn={x0:Xe.x0-_n-zi,x1:Xe.x1+_n+zi,z0:Xe.z0-_n-vi,z1:Xe.z1+_n+zi},Dt=qi.pockets.map(n=>({id:n.id,ruolo:n.role,...vo(n),
r:Ct(n.r),sx:Math.sign(Ct(n.x)-(Xe.x0+Xe.x1)/2|0),sz:n.y>800?1:-1})),[Rn,,Zi]=Dt,Kn={z:Xe.z0-_n-1.55,mezza:.55,fondo:.27,da:Rn.x,a:Zi.x},ds=qi.balls.filter(
n=>![9,10,11].includes(n.n)).map(n=>({...vo(n),r:Ct(n.r),n:n.n})),ha=qi.cues.map(n=>({...vo(n),a:n.a,lungo:Ct(n.len),grosso:Ct(n.w)/2,fine:Ct(n.w)*.21,
salto:n.jump})),Ji=qi.rack.vertices.map(n=>vo(qi.propWorld(qi.rack,...n))),_c=Ct(qi.rack.w),ua=qi.chalks.map(n=>({...vo(n),a:n.a,lato:Ct(n.w)})),jd=(n,e,t)=>{
let i=e-n.x,r=t-n.z,a=Math.cos(n.a),s=Math.sin(n.a);return{u:i*a+r*s,v:-i*s+r*a}},Mc=Math.SQRT1_2,A0=Ct(48),Yi={stecca:.7,tocco:1.25,cade:1.42,fine:1.5,
torna:2.35,n:15,biglia:{x:Rn.x-Mc*A0,z:Rn.z+Mc*A0},bianca:{x:Ct(2050),z:Ct(400)}};Yi.arrivo={x:Yi.biglia.x-Mc*Ct(80),z:Yi.biglia.z+Mc*Ct(80)};var Pn={
x:20,z:Ct(1160),r:.53,quante:12,spessa:.17,crolla:.6},Ki={dopo:3.4,lato:1,lanci:[{da:[55.6,8.5,31.6],v:[-3.7,2,-4.6]},{da:[56.4,9.2,30.4],v:[-3.9,2.2,
-5.6]}],fermi:[[49.6,23.6],[50.8,20.4]]};function da(n,e){let t=ha[1],{u:i,v:r}=jd(t,n,e),a=t.lungo/2-Ct(175);return i<a||i>t.lungo/2||Math.abs(r)>.55?
0:2*fe(t.fine,t.grosso,(t.lungo/2-i)/t.lungo)*me((.55-Math.abs(r))/.4)}for(let n of ca)n.h=0;var xo=[1,-1].map(n=>ca.map(e=>{let t=e.x+e.nx*la*n,i=e.z+
e.nz*la*n,r=t>Xe.x0+.5&&t<Xe.x1-.5&&i>Xe.z0+.5&&i<Xe.z1-.5&&ky(t,i)>la-.03;return{x:t,z:i,p:e,t:e.i/Pr,s:n,libero:r}})),R0=(n,e,t=0)=>n>Xe.x0+t&&n<Xe.
x1-t&&e>Xe.z0+t&&e<Xe.z1-t,bc=(n,e,t)=>Dt.some(i=>Math.hypot(i.x-n,i.z-e)<i.r+t);var qd={x0:Xe.x0-1.5,x1:Xe.x1+1.5,z0:Xe.z0-1.5,z1:Xe.z1+1.5},Vy=["#fbf4e2","#f0b81f","#2268d8","#e0342c","#7a45c4","#f07a1c","#1f9a4c","#762143","#15151d","#f0b81f","#2268d8","#e0342c","#7a45c4","#f07a1c","#1f9a4c","#762143"],P0=()=>it(2048,1240,(n,e,t)=>{let i=qd,r=e/(i.x1-i.x0),a=t/(i.z1-i.z0),s=m=>(m-
i.x0)*r,o=m=>(m-i.z0)*a,l=6.2832;dt(5),n.fillStyle="#19745e",n.fillRect(0,0,e,t);for(let[m,g,f]of[[13,17.8,15],[28.9,17.8,16],[44.8,17.8,15]]){let v=n.
createRadialGradient(s(m),o(g),0,s(m),o(g),f*r);v.addColorStop(0,"rgba(120,235,190,.34)"),v.addColorStop(.5,"rgba(90,205,165,.2)"),v.addColorStop(1,"r\
gba(60,160,130,0)"),n.fillStyle=v,n.fillRect(0,0,e,t)}n.lineJoin=n.lineCap="round";for(let m=0;m<6;m++)n.strokeStyle="rgba(190,255,222,.042)",n.lineWidth=
(la*2+.3-m*.16)*r,n.beginPath(),ca.forEach((g,f)=>f?n.lineTo(s(g.x),o(g.z)):n.moveTo(s(g.x),o(g.z))),n.closePath(),n.stroke();for(let m=0;m<900;m++){let g=ie()*
e,f=ie()*t,v=20+ie()*90;n.strokeStyle=ie()>.5?"rgba(255,255,255,.018)":"rgba(0,30,24,.03)",n.lineWidth=1+ie()*3,n.beginPath(),n.moveTo(g,f),n.lineTo(g+
v,f+(ie()-.5)*5),n.stroke()}for(let m=0;m<26;m++){let g=ie()*Pr|0,f=30+ie()*70,v=(ie()-.5)*2.2,x=ie()*6;n.strokeStyle=`rgba(6,40,34,${.05+ie()*.06})`,
n.lineWidth=.1*r;for(let y of[-.2,.2]){n.beginPath();let M=!1;for(let b=0;b<f;b++){let _=ca[(g+b)%Pr],S=v+y+Math.sin(b/f*3+x)*.5;if(Math.abs(_.k)>.3){
M=!1;continue}n[M?"lineTo":"moveTo"](s(_.x+_.nx*S),o(_.z+_.nz*S)),M=!0}n.stroke()}}let c=(m,g,f,v)=>{let x=n.createRadialGradient(s(m),o(g),0,s(m),o(g),
f*r);x.addColorStop(0,v[0]),x.addColorStop(1,v[1]),n.fillStyle=x,n.fillRect(s(m)-f*r,o(g)-f*r,f*r*2,f*r*2)};for(let m of ua)for(let g=0;g<5;g++)c(m.x+
(ie()-.5)*2.6,m.z+(ie()-.5)*2.6,.6+ie()*.9,["rgba(150,205,255,.16)","rgba(150,205,255,0)"]);for(let[m,g,f,v]of[[Xe.x0,0,1,0],[Xe.x1,0,-1,0],[0,Xe.z0,0,
1],[0,Xe.z1,0,-1]]){let y=n.createLinearGradient(s(m),o(g),s(m+f*1.5),o(g+v*1.5));y.addColorStop(0,"rgba(0,26,24,.62)"),y.addColorStop(.35,"rgba(0,26,\
24,.26)"),y.addColorStop(1,"rgba(0,26,24,0)"),n.fillStyle=y,f?n.fillRect(s(Math.min(m,m+f*1.5)),0,1.5*r,t):n.fillRect(0,o(Math.min(g,g+v*1.5)),e,1.5*a)}
for(let m of ds)if(m.n!==0)c(m.x,m.z+.08,m.r*1.25,["rgba(0,24,22,.75)","rgba(0,24,22,0)"]);let h=(m,g,f)=>{for(let v=0;v<6;v++)n.strokeStyle="rgba(0,24,22,.13)",
n.lineWidth=(f+.5-v*.09)*r,n.beginPath(),n.moveTo(s(m.x),o(m.z)),n.lineTo(s(g.x),o(g.z)),n.stroke()};Ji.forEach((m,g)=>h(m,Ji[(g+1)%3],_c));for(let m of ha){
let g=Math.cos(m.a)*m.lungo/2,f=Math.sin(m.a)*m.lungo/2;h({x:m.x-g,z:m.z-f},{x:m.x+g,z:m.z+f},m.grosso)}for(let m of ua){n.save(),n.translate(s(m.x),o(
m.z)),n.rotate(m.a);for(let g=0;g<6;g++){let f=(m.lato+.6-g*.1)*r;n.fillStyle="rgba(0,24,22,.13)",n.fillRect(-f/2,-f/2,f,f)}n.restore()}for(let m of xo){
let g=m.findIndex(v=>!v.libero);g=Math.max(0,g);let f=m.map((v,x)=>m[(x+g)%Pr]);for(let[v,x]of[[.15,"rgba(214,255,226,.2)"],[.085,"rgba(244,255,236,.8\
6)"]]){n.strokeStyle=x,n.lineWidth=v*r,n.lineCap="butt",n.setLineDash([.52*r,.42*r]);let y=!1;n.beginPath();for(let M of f){if(!M.libero){y=!1;continue}
n[y?"lineTo":"moveTo"](s(M.x),o(M.z)),y=!0}n.stroke()}}n.setLineDash([]);for(let m=0;m<2600;m++){let g=xo[m%2],f=g[ie()*Pr|0];f.libero&&(n.fillStyle=ie()>
.45?"rgba(33,120,98,.5)":"rgba(235,255,235,.3)",n.beginPath(),n.arc(s(f.x)+(ie()-.5)*7,o(f.z)+(ie()-.5)*7,.5+ie()*1.5,0,l),n.fill())}let u=C0(0),d=10,
p=la*2/d;n.save(),n.translate(s(u.x),o(u.z)),n.rotate(u.a);for(let m=0;m<3;m++)for(let g=0;g<d;g++)n.fillStyle=(m+g)%2?"rgba(12,44,40,.9)":"rgba(250,2\
47,226,.94)",n.fillRect((m-1.5)*p*r,(g-d/2)*p*r,p*r+.5,p*r+.5);n.restore();for(let m of Dt)c(m.x,m.z,2.1,["rgba(0,18,18,.55)","rgba(0,18,18,0)"])}),I0=()=>it(
256,256,n=>{dt(19);let e=n.createImageData(256,256);for(let t=0;t<65536;t++){let i=t%256,r=t>>8,a=128+((i+r)%4?0:30)-((i-r+512)%6?0:26)+(ie()+ie()-1)*
70;e.data.set([a,a,a,255],t*4)}n.putImageData(e,0,0)},{rep:!0,srgb:!1}),z0=()=>it(1024,256,n=>{dt(33);let e=n.createLinearGradient(0,0,0,256);e.addColorStop(
0,"#8a3a1e"),e.addColorStop(.5,"#6c2712"),e.addColorStop(1,"#84361b"),n.fillStyle=e,n.fillRect(0,0,1024,256);for(let t=0;t<150;t++){let i=ie()*256,r=.8+
ie()*7,a=ie()*6,s=4+ie()*12;n.fillStyle=ie()>.42?`rgba(44,10,6,${.05+ie()*.11})`:`rgba(255,160,92,${.03+ie()*.055})`,n.beginPath();for(let o=0;o<=1024;o+=
32)n.lineTo(o,i+Math.sin(o/1024*6.2832+a)*s);for(let o=1024;o>=0;o-=32)n.lineTo(o,i+r+Math.sin(o/1024*6.2832+a)*s);n.fill()}},{rep:!0}),L0=()=>it(1024,
1024,n=>{for(let e=0;e<16;e++){let t=e%4*256,i=(e>>2)*256,r=Vy[e];if(n.save(),n.beginPath(),n.rect(t,i,256,256),n.clip(),n.fillStyle=e>8?Vy[0]:r,n.
fillRect(t,i,256,256),e>8&&(n.fillStyle=r,n.fillRect(t,i+80,256,96)),e)for(let a of[64,192])n.save(),n.translate(t+a,i+128),n.scale(1,2),n.fillStyle=
"#fbf4e2",n.beginPath(),n.arc(0,0,21,0,6.3),n.fill(),ttrPoolNumber(n,e,0,0,22,'#17191b'),n.restore();else for(let a of[64,192])n.fillStyle="#d8392f",
n.beginPath(),n.ellipse(t+a,i+128,5,10,0,0,6.3),n.fill();n.restore()}}),D0=()=>it(256,256,n=>{n.fillStyle="#3a1c3e",n.fillRect(0,0,256,256);for(let[e,
t]of[[0,0],[128,128],[256,0],[0,256],[256,256]])for(let[i,r]of[[118,"#472549"],[86,"#56294d"],[54,"#7a3a4a"],[24,"#c07a3c"]])n.fillStyle=r,n.beginPath(),
n.moveTo(e,t-i),n.lineTo(e+i,t),n.lineTo(e,t+i),n.lineTo(e-i,t),n.fill();dt(8);for(let e=0;e<5e3;e++)n.fillStyle=ie()>.5?"rgba(255,255,255,.035)":"rgb\
a(0,0,0,.09)",n.fillRect(ie()*256,ie()*256,2,2)},{rep:!0}),U0=()=>it(256,8,n=>{let e=n.createLinearGradient(0,0,256,0);e.addColorStop(0,"rgba(255,255,\
255,0)"),e.addColorStop(.06,"rgba(255,255,255,.9)"),e.addColorStop(.3,"rgba(255,255,255,.4)"),e.addColorStop(.7,"rgba(255,255,255,.07)"),e.addColorStop(
1,"rgba(255,255,255,0)"),n.fillStyle=e,n.fillRect(0,0,256,8)},{rep:!0,srgb:!1});var Sn=X("#d9a441"),Bt=40/45,Qi=new C,Kd=new ct,Hy=-.84,Zd=Math.PI*2;function $d(n,e,t,i,r){let a=h=>fe(i,r,h),s=t,o=[[0,.7],[.004,1],[.03,1.02],[.27,
1.02],[.275,1.05],[.3,1.05],[.305,1],[.955,1],[.956,1.04],[.985,1.02],[.986,.98],[.997,.9],[1,.4]],l=[];for(let h=0;h<o.length-1;h++)if(l.push(o[h]),o[h+
1][0]-o[h][0]>.1)for(let u=1;u<6;u++)l.push([fe(o[h][0],o[h+1][0],u/6),o[h][1]]);l.push(o.at(-1));let c=new Wt(l.map(([h,u])=>new ae(Math.max(.001,a(h)*
u),h*s)),20).rotateZ(-Math.PI/2).translate(-s/2,0,0);n.da(e,c,(h,u,d)=>{let p=h/s+.5,m=Math.atan2(d,u),g=.94+.1*Math.sin(p*60+m*2)*Math.sin(p*19);return p<
.03?[.05,.045,.06]:p<.272?Math.sin(p*s*34)>0?[.16,.07,.1]:[.09,.04,.07]:p<.303?Sn:p<.42&&Math.abs(Math.sin(m*2+.6))>(p-.3)*7.4?[.24,.06,.035]:p<.955?[
.93*g,.66*g,.34*g]:p<.986?[1,.97,.88]:[.13,.38,.74]})}var Sc=Math.PI/2,yo=[[-1,-1],[1,1],[-1,1],[1,-1]],Xy=[[0,0,[[0,0]]],[0,-Sc,yo.slice(0,2)],[-Sc,0,
[...yo.slice(0,2),[0,0]]],[Sc,0,yo],[0,Sc,[...yo,[0,0]]],[Math.PI,0,[...yo,[-1,0],[1,0]]]];function Wy(n,e,t){let i=new ze,r=new ht(n,n,n,8,8,8),a=r.attributes.
position,s=n/2,o=n*.16,l=new C;for(let c=0;c<a.count;c++)Qi.fromBufferAttribute(a,c),l.copy(Qi).clampScalar(o-s,s-o),Qi.sub(l).normalize().multiplyScalar(
o).add(l),a.setXYZ(c,Qi.x,Qi.y,Qi.z);r.computeVertexNormals(),i.da(null,r,X(e),{ao:.9,su:1.05});for(let[c,h,u]of Xy)for(let[d,p]of u)i.da(new Pe().makeRotationFromEuler(
new Tt(c,0,h)).multiply(K(d*n*.23,s+.004,p*n*.23)),new _t(n*.085,14).rotateX(-Math.PI/2),X(t));return i.geo()}function O0(n,e=30){let t=new At(Bt,e,Math.
round(e*.66)),i=t.attributes.uv;for(let r=0;r<i.count;r++)i.setXY(r,(n%4+.004+Ce(i.getX(r),0,1)*.992)/4,1-((n>>2)+1-(.008+Ce(i.getY(r),0,1)*.984))/4);return t}var Jd=n=>Kd.
setFromEuler(new Tt(Hy+Math.sin(n*7)*.16,Math.sin(n*5)*.4,Math.sin(n*3)*.3,"YXZ"));function jy(n){let e=[],t=[],i=[],r=[];for(let[s,o]of n){let l=e.length/
3,c=s.clone().applyMatrix4(o);e.push(...c.attributes.position.array),t.push(...c.attributes.normal.array),i.push(...c.attributes.uv.array);for(let h of c.
index.array)r.push(h+l)}let a=new Be;return a.setAttribute("position",new Te(e,3)),a.setAttribute("normal",new Te(t,3)),a.setAttribute("uv",new Te(i,2)),
a.setIndex(r),a}var qy=()=>{let n=new zt([[-.3,.62],[.02,.62],[.44,0],[.02,-.62],[-.3,-.62],[.12,0]].map(e=>new ae(...e)));return new hi(n).rotateX(-Math.
PI/2)},Yy=(n,e)=>{let t=new ze,i=X(n),r=X(e),a=28,s=Pn.spessa/2,o=Pn.r,l=(c,h,u)=>[Math.cos(h/a*Zd)*c,u,Math.sin(h/a*Zd)*c];for(let c=0;c<a;c++){let h=c%
4<2?i:r;t.quad(l(o,c+1,-s),l(o,c,-s),l(o,c,s),l(o,c+1,s),h.map(u=>u*.82),h);for(let[u,d,p]of[[1,.68,h],[.68,.55,r],[.55,0,i]])t.quad(l(u*o,c+1,s),l(u*
o,c,s),l(d*o,c,s),l(d*o,c+1,s),p),t.quad(l(u*o,c,-s),l(u*o,c+1,-s),l(d*o,c+1,-s),l(d*o,c,-s),p)}return t.geo()};function B0(n){let{S:e}=n,t=new we({map:L0(),
roughness:.1,metalness:.02,envMapIntensity:.75}),i=new Pe,r=new C(1,1,1);n.metti(jy(ds.filter(f=>f.n!==0).map(f=>[O0(f.n,34),i.compose(Qi.set(f.x,Bt,f.z),Jd(f.n),r).clone()])),
t);let a=new je({map:n.sfTondo,color:"#00201c",transparent:!0,opacity:.75,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),s=new tt(Bt*2.9,Bt*2.9).
rotateX(-Math.PI/2),o=f=>{let v=new xe(O0(f),t),x=new xe(s,a);return v.castShadow=v.receiveShadow=!0,x.renderOrder=1,e.add(v,x),v.quaternion.copy(Jd(f)),
v.visible=x.visible=!1,{m:v,o:x,n:f,x:null,z:null}},l=new ze;$d(l,K(-8.5,0,0),17,.37,.15);let c=new xe(l.geo(),n.mat.lucido);c.castShadow=!0,c.visible=
!1,c.rotation.order="YXZ",e.add(c);let h=(f,v,x,y,M,b)=>b.map(_=>{let S=new xe(qy(),new je({color:M,transparent:!0,opacity:.3,depthWrite:!1,polygonOffset:!0,
polygonOffsetFactor:-2}));return S.position.set(f.x+v*_,.03,f.z+x*_),S.rotation.y=-y,S.renderOrder=2,e.add(S),S}),u=Math.SQRT1_2,d=[.497,.868],p=new we(
{vertexColors:!0,roughness:.66}),m=[["#d92b2b","#fff7ea"],["#2a63d6","#fff7ea"],["#fff7ea","#d92b2b"]].map(f=>{let v=new Mn(Yy(...f),p,Math.ceil(Pn.quante/
3));return v.castShadow=v.receiveShadow=!0,v.frustumCulled=!1,e.add(v),v}),g=[["#d3241c","#fff7ea"],["#fbf1da","#171320"]].map(f=>{let v=new xe(Wy(Ki.
lato,...f),n.mat.lucido);return v.castShadow=v.receiveShadow=!0,v.visible=!1,e.add(v),v});n.mosse={fiches:m,dadi:g,biglie:new Map,nuova:o,stecca:c,porta:o(
Yi.n),riposo:o(14),bianca:o(0),chiama:o(0),rackDuplicate:o(9),tiro:null,oro:h(Rn,-u,u,-Math.PI/4,"#ffd257",[2.45,1.72]),azzurro:h(Zi,...d,Math.atan2(d[1],d[0]),"#5fe0ff",[1.72,2.45])}}
function $i(n,e,t,i,r=1,a=1){let{m:s,o}=n;if(n.x!=null&&a){let l=e-n.x,c=i-n.z,h=Math.hypot(l,c);h>1e-5&&h<2&&s.quaternion.premultiply(Kd.setFromAxisAngle(
Qi.set(c/h,0,-l/h),h/Bt*a))}n.x=e,n.z=i,s.visible=r>.01,s.position.set(e,t,i),s.scale.setScalar(Math.max(.001,r)),o.visible=s.visible&&t>.3&&t<Bt+2.5,
o.position.set(e,.016,i),o.scale.setScalar(r*(1+(t-Bt)*.12))}var Mo=n=>{n.m.visible=n.o.visible=!1,n.x=null};function Yd(n,e,t,i,r,a,s,o){if(n.visible=
s>-o&&s<.7,!n.visible)return;let l=s<0?8*(1-me((s+o)/Math.min(.38,o*.55))):9*me((s-.14)/.5),c=s<-.2?.55-.3*Math.cos((s+.2)*Zd/.46)+.3:s<0?1.15*(1-((s+
.2)/.2)**3):-.55*me(s/.1),h=Bt+c;n.rotation.set(0,-r,-a),n.position.set(e-Math.cos(r)*Math.cos(a)*h,t+Math.sin(a)*h+l,i-Math.sin(r)*Math.cos(a)*h)}function F0(n,e,t,i,r){
let a=n.mosse,{stecca:s}=a;
 // The old fixed rack obstacle was mapped to #9, duplicating movable #9.
 // Keep it visible only with old proof physics; R24 removes both mesh and collider.
 if(a.rackDuplicate){const f=ds.find(x=>x.n===0);if(e.r24BilliardUniqueV1||!f)Mo(a.rackDuplicate);else $i(a.rackDuplicate,f.x,Bt,f.z);}
 s.visible=!1,e2(n,e,r),a.dadi.forEach((x,y)=>{let M=e.dadi?.[y];x.visible=!!M&&M.fase!=="mano"&&M.fase!=="via",x.visible&&(x.
position.set(M.x,M.y,M.z),x.quaternion.set(...M.q))});if(e.r24BilliardUniqueV1)for(const [id,ball] of a.biglie){if(id<9||id>13||!e.biglie.some(x=>x.n===id))Mo(ball);}
 for(let x of e.biglie){if(e.r24BilliardUniqueV1&&(x.n<9||x.n>13))continue;let y=a.biglie.get(x.n);y||a.biglie.set(x.n,y=a.nuova(x.n)),x.via?Mo(y):$i(
y,x.x,Bt+x.y,x.z)}let o=e.tiro;o?a.tiro={...o,via:0}:a.tiro&&(a.tiro.via+=t,a.tiro.via>.45&&(a.tiro=null));let l=a.tiro,gateShot=e.colpo!=null&&e.colpo>0&&e.colpo<Yi.torna;if(l&&!gateShot&&(l.eta>0||l.colpita)){let x=Math.cos(l.a),y=Math.
sin(l.a),M=l.colpita?1.78+.27*me(l.eta/.3):fe(4.78,1.78,Ce((l.eta-1.25)/.55,0,1)),b=l.colpita?1:Ce(l.eta/.28,0,1),_=l.colpita?Ce((l.eta-.16)/.4,0,1):Ce(
l.via/.3,0,1),S=Bt+3*(1-b*(2-b))+1.5*Math.sin(_*1.6);_>=1?Mo(a.chiama):$i(a.chiama,l.x-x*M,S,l.z-y*M,(.3+.7*b)*(1-_*_)),!l.colpita&&_===0?Yd(s,l.x-x*4.78,
Bt,l.z-y*4.78,l.a,.15,l.eta-1.25,1.25):l.colpita&&Yd(s,l.x-x*4.78,Bt,l.z-y*4.78,l.a,.15,l.eta+.55,1.25),l.colpita&&!l.botto&&(l.botto=!0,r.schizzi(l.x-
x*.9,Bt,l.z-y*.9,8,"#dff3ff",2.4,2)),o&&(o.botto=l.botto)}else Mo(a.chiama);let c=Yi,h=e.colpo,u=c.biglia,d=c.bianca,p=c.arrivo,m=Math.atan2(p.z-d.z,p.
x-d.x);if(gateShot)Mo(a.riposo);else Mo(a.bianca),$i(a.riposo,d.x,Bt,d.z);if(h==null||h<0)$i(a.porta,u.x,Bt,u.z);else{if(gateShot)Yd(s,d.x,Bt,d.z,m,.5,h-c.stecca,c.stecca);if(gateShot){if(h<c.stecca)$i(a.bianca,d.
x,Bt,d.z);else if(h<c.tocco){let x=(h-c.stecca)/(c.tocco-c.stecca);$i(a.bianca,fe(d.x,p.x,x),Bt+7.6*x*(1-x),fe(d.z,p.z,x),1,1.4)}else{let x=(h-c.tocco)/
(c.torna-c.tocco),y=1-(1-x)**1.7,M=x<.62?5.4*(x/.62)*(1-x/.62):1.6*((x-.62)/.38)*(1-(x-.62)/.38);$i(a.bianca,fe(p.x,d.x,y),Bt+M,fe(p.z,d.z,y),1,1.3)}}if(h<
c.tocco)$i(a.porta,u.x,Bt,u.z);else if(h<c.cade+.5){let x=Ce((h-c.tocco)/(c.cade-c.tocco),0,1),y=Math.max(0,h-c.cade+.06);$i(a.porta,fe(u.x,Rn.x,x),Bt-
.5*x*x-13*y*y,fe(u.z,Rn.z,x))}else Mo(a.porta);if(h>=c.tocco&&!(a.fatto>=1)&&(a.fatto=1,r.schizzi((u.x+p.x)/2,Bt,(u.z+p.z)/2,14,"#e8f6ff",3,3)),h>=c.cade&&
!(a.fatto>=2)){a.fatto=2,r.schizzi(Rn.x,.3,Rn.z,26,"#ffd257",3.4,5,1.4);for(let x=0;x<8;x++)r.nuvola(Rn.x+Math.cos(x*.8),.1,Rn.z+Math.sin(x*.8),Math.cos(
x*.8)*2,Math.sin(x*.8)*2,.2,.6)}}let g=e.aperta?1:0;a.acceso=fe(a.acceso??g,g,1-Math.exp(-t*5));let f=a.acceso,v=x=>.62+.38*Math.sin(i*5-x*1.3);a.oro.
forEach((x,y)=>{x.material.opacity=fe(.26,.95,f)*fe(1,v(y),f)}),a.azzurro.forEach((x,y)=>{x.material.opacity=fe(.26,.9,f)*fe(1,v(y),f)}),n.anelli.A.emissiveIntensity=
fe(.12,1.15+.35*Math.sin(i*5),f),n.anelli.C.emissiveIntensity=fe(.12,1.05+.3*Math.sin(i*5-2),f),n.scia.opacity=.75*f,n.scia.map.offset.x=i*1.1%1}var Zy=new Pe,
Jy=new ct,Ky=new C(1,1,1),$y=new C(0,1,0),Qy=new C;function e2(n,e,t){let i=n.mosse.fiches;for(let r of e.fiches)i[r.i%3].setMatrixAt(r.i/3|0,Zy.compose(
Qi.set(r.x,r.y,r.z),Kd.setFromAxisAngle(Qy.set(Math.cos(r.asse),0,Math.sin(r.asse)),r.tilt).multiply(Jy.setFromAxisAngle($y,r.giro)),Ky));for(let r of i)
r.visible=e.fiches.length>0,r.instanceMatrix.needsUpdate=!0;e.crollo>=Pn.crolla&&!n.mosse.crollata&&(n.mosse.crollata=!0,t.schizzi(Pn.x,1,Pn.z,14,"#ff\
f7ea",3,3))}function G0(n){let e=n.mosse;e.tiro=null,e.fatto=0,e.acceso=null,e.crollata=!1;for(let t of[...e.biglie.values(),e.porta,e.riposo,e.bianca,e.chiama,e.rackDuplicate].filter(Boolean))
Mo(t),t.m.quaternion.copy(Jd(t.n))}var n2=globalThis.TTRBoxTrack,i2=["#e8b23a","#d8453c","#3d8fd1","#e9e4d8"],r2=[...n2.balls.filter(n=>[9,10,11].includes(n.n)).map(n=>({x:n.x/45,z:n.y/
45})),Yi.biglia,Yi.bianca],a2=(n,e)=>!R0(n,e,.4)||bc(n,e,.75)||[...ds,...r2].some(t=>Math.hypot(t.x-n,t.z-e)<1.35)||ua.some(t=>Math.hypot(t.x-n,t.z-e)<
t.lato*.72+.35)||ha.some(t=>{let{u:i,v:r}=jd(t,n,e);return Math.abs(r)<.8&&Math.abs(i)<t.lungo/2+.5})||Ji.some((t,i)=>{let r=Ji[(i+1)%3],a=r.x-t.x,s=r.
z-t.z,o=Math.max(0,Math.min(1,((n-t.x)*a+(e-t.z)*s)/(a*a+s*s)));return Math.hypot(t.x+a*o-n,t.z+s*o-e)<.75}),k0=["tappo","nocciolina","tappo","dado"];
function V0(){let n=Sr(23),e=0,t=cs(xo.flatMap(i=>i.filter(r=>r.libero)),(i,r)=>{if(a2(i.x,i.z))return null;let a=n(),s=n(),o=Math.abs(i.p.k)>.14,l=r%
5===3,c=l?k0[e++%k0.length]:o?r%2?"rossa":"bianca":r%2?"blu":"bianca",h={tipo:c,fiche:!l,porta:!1,ry:a*6.3,s:1+s*.06,alza:0};return c==="tappo"?Object.
assign(h,{c:i2[e%4],rx:s*.12-.06}):c==="nocciolina"?Object.assign(h,{alza:.12,k:.9+s*.2}):c==="dado"&&Object.assign(h,{alza:.14,c:e%8?"#fff6ea":"#ff56\
48"}),h});for(let i of t)i.y=i.alza;return{pezzi:t}}var fs=Math.PI*2,H0=X("#4a2016"),Tc=X("#fbf1da"),GS=X("#141018"),kS=X("#b9c0cc"),X0=X("#2aa07c"),Qd=-22,tp=(n,e,t,i=12,r=8)=>new At(1,i,r).scale(n,e,t),
W0=n=>[n,n,n],ep=(n,e)=>()=>{let t=new ze,i=X(n),r=X(e),a=24,s=.1,o=(l,c,h)=>[Math.cos(c/a*fs)*l,h,Math.sin(c/a*fs)*l];for(let l=0;l<a;l++){let c=l%4<
2?i:r;t.quad(o(.31,l+1,0),o(.31,l,0),o(.3,l,s),o(.3,l+1,s),c.map(h=>h*.7),c);for(let[h,u,d]of[[.3,.205,c],[.205,.165,r],[.165,0,i]])t.quad(o(h,l+1,s),
o(h,l,s),o(u,l,s),o(u,l+1,s),d)}return t.geo()},s2={rossa:ep("#d92b2b","#fff7ea"),bianca:ep("#fff7ea","#d92b2b"),blu:ep("#2a63d6","#fff7ea"),tappo:()=>{
let n=new ze,e=42,t=new Ve(.25,.32,.14,e,1,!0).translate(0,.07,0),i=t.attributes.position;for(let r=0;r<i.count;r++)if(i.getY(r)<.05){let a=r%2?.9:1.05;
i.setX(r,i.getX(r)*a),i.setZ(r,i.getZ(r)*a)}return t.computeVertexNormals(),n.da(null,t,[1,1,1],{ao:.7}),n.da(null,new At(.7,e,4,0,fs,0,.366).translate(
0,-.513,0),(r,a,s)=>Math.hypot(r,s)>.15&&Math.hypot(r,s)<.185?W0(1.5):W0(1)),n.geo()},nocciolina:()=>{let n=new ze,e=(t,i,r)=>{let a=.8+.3*Math.abs(Math.
sin(t*22)*Math.sin(r*24+1));return[.86*a,.62*a,.34*a]};for(let[t,i]of[[-.13,.15],[.14,.135]])n.da(K(t,i-.13,0),tp(i*1.15,i,i,12,9),e);return n.da(null,
tp(.13,.1,.1),e),n.geo()},dado:()=>{let n=new ze,e=.14,t=[.13,.05,.04];n.da(null,new ht(.28,.28,.28),[1,1,1],{ao:.82});let i=(r,a)=>{for(let[s,o]of a)
n.da(r.clone().multiply(K(s*.08,e+.002,o*.08)),new _t(.032,8).rotateX(-Math.PI/2),t)};return i(K(),[[-1,-1],[1,1],[0,0],[-1,1],[1,-1]]),i(K(0,0,0,0,Math.
PI/2),[[-1,-1],[1,1],[0,0]]),i(K(0,0,0,0,-Math.PI/2),[[-1,1],[1,-1],[1,1],[-1,-1]]),i(K(0,0,0,0,0,Math.PI/2),[[-1,1],[1,-1]]),i(K(0,0,0,0,0,-Math.PI/2),
[[0,0]]),n.geo()}};function j0(n){n.mat.cromo.envMapIntensity=1,n.mat.cromo.roughness=.24;let e={W:n,S:n.S,FO:n.FO,FL:n.FL,FC:n.FC,FN:n.FN,metti:n.metti};
o2(e),c2(e),u2(e),d2(e),p2(e),f2(e),m2(e),B0(n),as(n,V0().pezzi,s2,new we({vertexColors:!0,roughness:.42}),"#f4e3b8")}function o2({W:n,metti:e}){let t=qd,
i=new zt([[t.x0,t.z0],[t.x1,t.z0],[t.x1,t.z1],[t.x0,t.z1]].map(([c,h])=>new ae(c,-h)));for(let c of Dt){let h=new Xi;h.absarc(c.x,-c.z,c.r+.02,0,fs,!0),
i.holes.push(h)}let r=new hi(i,40).rotateX(-Math.PI/2),a=r.attributes.position,s=r.attributes.uv;for(let c=0;c<a.count;c++)s.setXY(c,(a.getX(c)-t.x0)/
(t.x1-t.x0),1-(a.getZ(c)-t.z0)/(t.z1-t.z0));let o=new we({map:P0(),roughness:.94}),l={trama:{value:I0()}};o.onBeforeCompile=c=>{Object.assign(c.uniforms,
l),c.vertexShader=`varying vec2 vXZ;
`+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vXZ=position.xz;`),c.fragmentShader=`varying vec2 vXZ;uniform sampler2D trama;
`+c.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
  {float a=texture2D(trama,vXZ*.62).r,b=texture2D(trama,vXZ*.11).g;diffuseColor.rgb*=.80+.26*a+.14*b;}`)},e(r,o,{ombra:!1})}var l2=[[Dt[2].x,Dt[1].x,(n,e)=>[
n,Xe.z0-e],vi],[Dt[1].x,Dt[0].x,(n,e)=>[n,Xe.z0-e],vi],[Dt[3].x,Dt[4].x,(n,e)=>[n,Xe.z1+e],zi],[Dt[4].x,Dt[5].x,(n,e)=>[n,Xe.z1+e],zi],[Dt[2].z,Dt[3].
z,(n,e)=>[Xe.x0-e,n],zi],[Dt[0].z,Dt[5].z,(n,e)=>[Xe.x1+e,n],zi]],ps=1.75,pa=2.3;function c2({W:n,FO:e,FL:t,FC:i,metti:r}){let a=[],s=[],o=[],l=[],c=(v,x,y,M)=>{
let b=0;for(let _=1;_<v.length;_++){let[S,T,D]=v[_-1],[O,B,U]=v[_],F=Math.hypot(O-S,B-T),V=(N,w,G)=>{let[Z,oe]=M(N,w);return[Z,G,oe]},H=V(x,S,T),k=V(y,
S,T),q=V(y,O,B),L=V(x,O,B),j=[k[0]-H[0],0,k[2]-H[2]],ee=[L[0]-H[0],L[1]-H[1],L[2]-H[2]],Q=[j[1]*ee[2]-j[2]*ee[1],j[2]*ee[0]-j[0]*ee[2],j[0]*ee[1]-j[1]*
ee[0]],W=Math.hypot(...Q);Q=Q.map(N=>N/W);let te=M(0,1),de=M(0,0),he=te[0]-de[0],R=te[1]-de[1],E=-(B-T)/F,A=(O-S)/F,P=Q[0]*he*E+Q[1]*A+Q[2]*R*E>0,I=[[
H,x,b,D],[k,y,b,D],[q,y,b+F,U],[L,x,b+F,U]];for(let N of P?[0,1,2,0,2,3]:[0,2,1,0,3,2]){let[w,G,Z,oe]=I[N];a.push(...w),s.push(...P?Q:Q.map(Y=>-Y)),o.
push(G/9,Z/2.6),l.push(oe,oe,oe)}b+=F}},h=_n,u=bn,d=v=>[[h,.3,.5],[h,u-.1,.9],[h+.08,u,1],[h+v-.1,u,1],[h+v,u-.1,.95],[h+v,-.5,.6],[h+v-.5,-2.8,.22]],
p=Xe.z0-Kn.z,m=Kn.mezza,g=[[h,.3,.5],[h,u-.1,.9],[h+.08,u,1],[p-m-.05,u,1],[p-m,u-.05,.8],[p-m,Kn.fondo,.3],[p+m,Kn.fondo,.42],[p+m,u-.05,.8],[p+m+.05,
u,1],[h+vi-.1,u,1],[h+vi,u-.1,.95],[h+vi,-2.8,.3]];l2.forEach(([v,x,y,M],b)=>{let _=b<4,S=v+(_&&b%2?ps:pa)-.1,T=x-(_&&b%2===0?ps:pa)+.1;c(M===vi?g:d(M),
S,T,y),h2(e,y,v+(_&&b%2?1.22:1.28),x-(_&&b%2===0?1.22:1.28));let D=(B,U,F,V,H)=>{let[k,q]=y(B,U);t.box(K(k,F,q,b>3?Math.PI/2:0),V,.02,H,Sn,{y0:0})};D(
(S+T)/2,h+.13,u,T-S,.05),M!==vi&&D((S+T)/2,h+M-.2,u,T-S,.05);let O=_?[1,2,3].map(B=>200/45+(B+(b%2?4:0))*275/45):[1,2,3].map(B=>(145+B*325)/45);for(let B of O){
let[U,F]=y(B,M===vi?h+.52:h+M*.52),V=b>3?Math.PI/2:0;t.poli(K(U,u+.012,F,V),[[-.34,0,0],[0,0,.24],[.34,0,0],[0,0,-.24]],Sn),t.poli(K(U,u+.02,F,V),[[-.26,
0,0],[0,0,.175],[.26,0,0],[0,0,-.175]],Tc)}});let f=new Be;for(let[v,x,y]of[["position",a,3],["normal",s,3],["uv",o,2],["color",l,3]])f.setAttribute(v,
new Te(x,y));n.legno=new we({map:z0(),vertexColors:!0,roughness:.56,metalness:.02,envMapIntensity:.75}),r(f,n.legno)}function h2(n,e,t,i){let r=[[.32,
0,.5],[0,.25,.8],[0,.38,1.25],[.14,.45,1.3],[_n,.6,1]],a=(l,[c,h])=>{let u=l===t?1:-1,[d,p]=e(l-u*.3*c/_n,c);return[d,h,p]},s=l=>X0.map(c=>c*l[2]),o=e(
0,1)[1]<e(0,0)[1]||e(0,1)[0]>e(0,0)[0]==e(1,0)[1]>e(0,0)[1];for(let l=1;l<r.length;l++){let c=r[l-1],h=r[l],u=[a(t,c),a(i,c),a(i,h),a(t,h)],d=[s(c),s(
c),s(h),s(h)];for(let p of o?[[0,1,2],[0,2,3]]:[[1,0,3],[1,3,2]])n.tri(...p.map(m=>u[m]),...p.map(m=>d[m]))}for(let l of[t,i]){let c=[...r.map(u=>a(l,
u)),a(l,[_n,0])],h=l===t===o;for(let u=1;u<c.length-1;u++){let d=h?[c[0],c[u],c[u+1]]:[c[0],c[u+1],c[u]];n.tri(...d,X0.map(p=>p*.62))}}}function u2({W:n,
S:e,FO:t,FL:i,FC:r,metti:a}){let l=(u,d)=>{let p=1.02+u,m=_n+u,g=Math.sqrt(p*p-m*m),f=Math.atan2(m,-g),v=d?Math.atan2(m,g):Math.atan2(-g,m);return Array.
from({length:15},(x,y)=>{let M=fe(f,v,y/14);return[Math.cos(M)*p,Math.sin(M)*p]})},c=(u,d,p)=>{let m=pa-u,g=_n+u,f=1.2,v=d-u,x=p-u;return[[-m,g],...l(
u),[g,-m],[v,-m],...Array.from({length:7},(y,M)=>[v-f+Math.cos(M*Math.PI/12)*f,x-f+Math.sin(M*Math.PI/12)*f]),[-m,x]]},h=(u,d)=>{let p=ps-u,m=_n+u,g=d-
u;return[[-p,m],...l(u,!0),[p,m],[p,g],[-p,g]]};for(let u of Dt){let d=_n+(u.sz<0?vi:zi)+.12,p=_n+zi+.12,m=u.sx||1,g=(_,S,T,D,O)=>{let B=new zt((u.sx?
c(_,p,d):h(_,d)).map(([U,F])=>new ae(u.x+m*U,-(u.z+u.sz*F))));D.da(K(0,S,0),new wn(B,{depth:T-S,bevelEnabled:!1}).rotateX(-Math.PI/2),O,{ao:.62,su:1.05})};
g(0,-2.8,bn-.12,t,H0.map(_=>_*.5)),g(0,bn-.12,bn+.06,i,Sn),g(.13,bn+.06,bn+.13,t,H0);let f=u.sx?c(.3,p,d):h(.3,d);for(let _=0;_<f.length;_++){let S=f[_],
T=f[(_+1)%f.length],D=Math.hypot(T[0]-S[0],T[1]-S[1]),O=Math.max(1,Math.round(D/.34));for(let B=0;B<O;B++){let U=(B+.5)/O,F=fe(S[0],T[0],U),V=fe(S[1],
T[1],U),H=(T[0]-S[0])*m,k=(T[1]-S[1])*u.sz;t.box(K(u.x+m*F,bn+.13,u.z+u.sz*V,-Math.atan2(k,H)),Math.min(.2,D/O*.6),.014,.045,X("#e9c48a"))}}for(let[_,
S]of u.sx?[[p-.75,d-.75],[-pa+.62,d-.62],[p-.62,-pa+.62]]:[[-1.15,1.75],[1.15,1.75],[-1.15,d-.55],[1.15,d-.55]]){let T=K(u.x+m*_,bn+.13,u.z+u.sz*S);r.
cil(T,.15,.13,.06,14,Sn),t.box(T.clone().multiply(K(0,.06,0,_+S)),.2,.008,.035,X("#6e4412"))}let v=32,x=[0,-.5,-1.4,-2.6],y=[[.42,.2,.13],[.2,.09,.06],
[.06,.03,.025],[.012,.008,.01]];for(let _=0;_<3;_++)for(let S=0;S<v;S++){let T=S/v*fs,D=(S+1)/v*fs,O=u.r*(1+.02-_*.03),B=u.r*(.99-_*.03),U=(F,V,H)=>[u.
x+Math.cos(F)*V,H,u.z+Math.sin(F)*V];t.quad(U(T,B,x[_+1]),U(D,B,x[_+1]),U(D,O,x[_]),U(T,O,x[_]),y[_+1],y[_])}t.da(K(u.x,-2.55,u.z),new _t(u.r,24).rotateX(
-Math.PI/2),[.01,.008,.012]);let M={entry:"#ffc93c",exit:"#46d6ff",hazard:"#5b3a24"}[u.ruolo],b=new Lt(u.r+.05,u.ruolo==="hazard"?.07:.1,10,44).rotateX(
Math.PI/2).translate(u.x,.035,u.z);if(u.ruolo==="hazard")i.da(null,b,X(M));else{let _=a(b,new we({color:M,emissive:M,emissiveIntensity:.5,roughness:.25,
metalness:.3}),{ombra:!1});(n.anelli??(n.anelli={}))[u.id]=_.material}}}function d2({W:n,S:e,FO:t,FC:i,FN:r}){let{z:a,mezza:s,fondo:o,da:l,a:c}=Kn,h=c+
pa-.1,u=l-pa+.1,d=Dt[1].x,p=[[h,d-ps+.1],[d+ps-.1,u]];for(let[g,f]of p)for(let v of[-.3,.3])i.da(K((g+f)/2,o+.05,a+v),new Ve(.045,.045,f-g,8).rotateZ(
Math.PI/2),Sn);for(let[g,f]of p)for(let[v,x]of[[g+.11,1],[f-.11,-1]]){let y=(M,b)=>[v,M,a+b];t.poli(null,x>0?[y(o,s),y(o,-s),y(bn,-s),y(bn,s)]:[y(o,-s),
y(o,s),y(bn,s),y(bn,-s)],[.012,.008,.012])}for(let g=h+.8;g<u;g+=1.55)Math.abs(g-d)>ps+.2&&r.da(K(g,bn-.3,a-s+.04),new At(.075,8,6),X("#ffd58a",1.5));
let m=U0();m.repeat.set(5,1),n.scia=new je({map:m,color:"#ffcf5a",transparent:!0,opacity:0,blending:Mr,depthWrite:!1});for(let[g,f]of p){let v=new tt(
f-g,.34).translate((g+f)/2,.36,a-s+.025),x=new xe(v,n.scia),y=new xe(new tt(f-g,s*1.5).rotateX(-Math.PI/2).translate((g+f)/2,o+.02,a),n.scia);e.add(x,
y)}}function p2({FO:n,FL:e}){for(let a of ha)$d(e,K(a.x,a.grosso*.98,a.z,-a.a,0,-Math.atan2(a.grosso-a.fine,a.lungo)*.98),a.lungo,a.grosso,a.fine);let t=X(
"#8f3f1d"),i=X("#bd8450"),r=_c;Ji.forEach((a,s)=>{let o=Ji[(s+1)%3],l=Math.hypot(o.x-a.x,o.z-a.z),c=K((a.x+o.x)/2,0,(a.z+o.z)/2,-Math.atan2(o.z-a.z,o.
x-a.x));e.box(c,l,.54,r,t,{ao:.5,su:1}),e.box(c,l,.05,r*.62,i,{y0:.54,ao:1,su:1}),e.poli(c.clone().multiply(K(0,.597,0)),[[-.4,0,0],[0,0,.14],[.4,0,0],
[0,0,-.14]],Tc),e.cil(K(a.x,0,a.z),r*.62,r*.58,.62,20,t,{ao:.5}),e.cil(K(a.x,0,a.z),r*.3,r*.3,.66,14,Sn)});for(let a of ua){let s=a.lato,o=s*.76,l=K(a.
x,0,a.z,-a.a),c=22,h=new tt(s*.97,s*.97,c,c).rotateX(-Math.PI/2),u=h.attributes.position;n.box(l,s,o*.66,s,X("#1d4694"),{ao:.5,su:1.05}),n.box(l,s*1.012,
o*.05,s*1.012,X("#f0dcae"),{y0:o*.52,ao:1,su:1});let d=s*.485,p=o*.66,m=X("#4d9ad8",.75),g=X("#6cb8f0"),f=[[d,d],[d,-d],[-d,-d],[-d,d]];for(let v=0;v<
4;v++){let[x,y]=f[v],[M,b]=f[(v+1)%4];n.quad(n.v3(l,[x,p,y]),n.v3(l,[M,p,b]),n.v3(l,[M,o+.012,b]),n.v3(l,[x,o+.012,y]),m,g)}for(let v=0;v<u.count;v++){
let x=Math.hypot(u.getX(v),u.getZ(v))/s;u.setY(v,o+.012-.26*me(1-x/.4))}h.computeVertexNormals(),n.da(l,h,(v,x,y)=>{let M=Math.hypot(v,y)/s,b=.5+.5*me(
M/.42)+.1*me((y/s+.1)*3);return[.4*b,.78*b,1.05*b]})}}function f2({W:n,S:e,FO:t,FL:i,FC:r,metti:a}){let s=bn,o=Kn.z-1.85,l=(u,d,p,m)=>{for(let g=0;g<p;g++){
let f=X(m[g%m.length]),v=K(u+(ie()-.5)*.1,s+g*.17,d+(ie()-.5)*.1,ie()*6);i.da(v,new Ve(.56,.56,.165,24).translate(0,.083,0),(x,y,M)=>Math.sin(Math.atan2(
M,x)*6)>.3&&Math.hypot(x,M)>.4?Tc:f,{ao:.9})}};dt(12),l(17.2,o,7,["#d92b2b"]),l(18.5,o-.1,4,["#2a63d6"]),l(17.9,o+.75,2,["#1c1c26"]),l(43.6,o,5,["#f0b\
81f","#1c1c26"]);let c=(u,d)=>{let p=K(u,s,o);t.cil(p,1.25,1.25,.08,30,X("#e9d6b0")),i.cil(p,.8,.94,2.1,26,d,{y0:.16});for(let g=0;g<4;g++)i.box(p.clone().
multiply(K((ie()-.5)*.8,2.05+ie()*.1,(ie()-.5)*.8,ie()*3,ie(),ie())),.42,.42,.42,[.86,.95,1]);t.cil(p.clone().multiply(K(.3,.5,0,0,0,-.22)),.07,.07,3.4,
8,X("#ff5a78"));let m=a(new Ve(1.06,.9,2.7,28,1,!0).translate(u,s+1.45,o),new hn({color:"#eaf6ff",transparent:!0,opacity:.2,roughness:.04,clearcoat:1,
side:Ot,depthWrite:!1}),{ombra:!1});m.renderOrder=5};c(11.5,X("#c2561a")),c(48,X("#b3203a"));let h=K(37,s,o);i.tornio(h,[[0,0],[.7,0],[.8,.1],[1.35,.8],
[1.42,1],[1.32,1],[.9,.5],[0,.42]],32,(u,d)=>d>.9?Sn:X("#2b2f6b"));for(let u=0;u<26;u++){let d=u*2.4,p=Math.sqrt(u/26)*1.05;t.da(h.clone().multiply(K(
Math.cos(d)*p,.72+(1-p)*.4,Math.sin(d)*p,ie()*6,ie(),ie())),tp(.26,.15,.15,8,6),X("#d79a4e",.85+ie()*.3))}for(let[u,d,p]of[[24,0,.4],[25.3,.5,1.1]]){let m=K(
u,s+.5,o+d,p),g=[.05,.04,.06];i.da(m,new ht(1,1,1,2,2,2),X(d?"#fbf1da":"#e0342c"));let f=d?g:Tc;for(let[v,x]of[[-1,-1],[1,1],[0,0]])t.da(m.clone().multiply(
K(v*.27,.503,x*.27)),new _t(.1,12).rotateX(-Math.PI/2),f),t.da(m.clone().multiply(K(v*.27,x*.27,.503)),new _t(.1,12),f)}}function m2({W:n,S:e,FO:t,FL:i,
FC:r,metti:a}){let s=(Hn.x0+Hn.x1)/2,o=(Hn.z0+Hn.z1)/2,l=D0();l.repeat.set(26,20);let c=a(new tt(320,240).rotateX(-Math.PI/2),new we({map:l,roughness:1}),
{ombra:!1});c.position.set(s,Qd,o-20),c.material.color.set("#6a5a78");let h=X("#7a2f17");for(let g of[Hn.x0+4,Hn.x1-4])for(let f of[Hn.z0+4,Hn.z1-4])i.
tornio(K(g,Qd,f),[[0,0],[2,0],[2.1,.8],[1.3,2],[1.9,7],[2.6,13],[1.8,15],[2.7,17],[2.7,20],[0,20]],20,h);i.box(K(s,-6.2,o),Hn.x1-Hn.x0-2.5,3,Hn.z1-Hn.
z0-2.5,h,{ao:.5,su:.8});let u=X("#4b4a58"),d=(g,f,v)=>{let x=K(g,Qd,f);i.cil(x,4.4,4.1,.5,30,u),i.cil(x,.55,.5,14,14,u,{y0:.5}),i.da(x.clone().multiply(
K(0,5,0)),new Lt(2.7,.22,8,30).rotateX(Math.PI/2),u),i.tornio(x,[[0,14],[4.1,14],[4.5,14.5],[4.6,15.5],[4.1,16.3],[0,16.8]],34,(y,M)=>M>14.4&&M<14.9?Sn:
v)};[[-12,-14,0],[6,-19,1],[22,-17,0],[38,-20,1],[54,-16,0],[71,-10,1],[-15,12,1],[73,16,0],[-13,40,0],[72,42,1]].forEach(([g,f,v])=>d(g,f,X(v?"#5e162\
6":"#18305c")));let p=new ze,m=new ze;for(let g of[13,28.9,44.8]){let f=K(g,17,17.8);p.da(f,new Ve(.9,4.2,2.8,36,1,!0).translate(0,1.4,0),X("#1c6b4a"),
{ao:.8,su:1.1}),p.cil(f,.95,.7,.7,20,Sn,{y0:2.8}),p.da(f.clone().multiply(K(0,.02,0)),new Lt(4.2,.12,8,40).rotateX(Math.PI/2),Sn),m.da(f,new Ve(.86,4.12,
2.7,36,1,!0).scale(-1,1,1).translate(0,1.38,0),[1.5,1.3,.95]),m.da(f.clone().multiply(K(0,.9,0)),new At(.9,16,10),[2.2,2,1.6]),p.cil(f,.12,.12,2.6,8,Sn,
{y0:3.4})}p.da(K(28.9,23,17.8),new Ve(.28,.28,40,14).rotateZ(Math.PI/2),Sn);for(let g of[12,45.8])p.cil(K(g,23,17.8),.09,.09,30,6,Sn);n.lampade=new Mt,
n.lampade.add(new xe(p.geo(),n.mat.lucido),new xe(m.geo(),n.mat.luce)),e.add(n.lampade)}var q0={sfondo:"#160f1f",strada:"#46a487",nebbia:{colore:"#1c1228",gara:[48,130],pano:[95,260]},cielo:["#e8ecff","#3f8f78"],riflessi:{fondo:"#3a2f45",
luci:[[-6,8,-1,4.4,.3,2.6,"#ffe0a8",9],[0,8,-1,4.4,.3,2.6,"#ffe0a8",9],[6,8,-1,4.4,.3,2.6,"#ffe0a8",9],[-10,3,-2,.4,3,11,"#ff5aa0",2.4],[10,3,-2,.4,3,
11,"#4aa8ff",2.4],[0,3,-11,16,2,.4,"#ffb45a",1.6],[0,-4,0,20,.4,20,"#6b5a4a",.8]]},immagine:{soglia:[1.2,2.6],bagliore:[.2,.26],esposizione:.92,vignetta:.62,
colore:1.14},ombre:{lato:24,su:22,giu:22,lontano:140,pano:1.45},freccia:"#ffe14a",luci:[{cielo:.82,sole:3.1,colore:"#ffe3b8",da:[-13,40,-17],ambiente:.34},
{cielo:.8,sole:3.1,colore:"#ffdcae",da:[-6,42,-19],ambiente:.36},{cielo:.78,sole:3,colore:"#ffd6b4",da:[4,42,-19],ambiente:.38},{cielo:.78,sole:3,colore:"\
#ffcfb8",da:[12,40,-17],ambiente:.4}],pano:{largo:{centro:[28.9,18.5],raggio:47,quota:37,angolo:.1,oscilla:.12,guarda:[28.6,0,16.4],campo:42}},costruisci:j0,
tracce:{opaco:.4,colore:n=>n.deriva>.12&&n.speed>90&&!n.dentro?"#0f4538":null},prepara(n){let[e]=n.W.matAuto;e.color.setScalar(.94),e.envMapIntensity=
.6,e.roughness=.32,n.W.contorno.uniforms.s.value=.00175,n.W.contornoForte.uniforms.s.value=.00175},nuova(n){G0(n.W)},anima(n,e,t,i,r){F0(n,e,t,i,r),n.lampade.
visible=e.pano>.02;for(let a of e.cars)a.esce?(a.esce=!1,r.schizzi(Zi.x,.3,Zi.z,18,"#7fe6ff",3,6,1.4)):a.dentro&&!a.via&&a.speed>600&&t>0&&Math.random()<
.5&&r.schizzi(a.rx+.5,.4,Kn.z,1,"#ffd98a",1,1.6,1.3)}};var In=Pn.r,_o=Pn.spessa,wc=1.32,fa=Math.PI/2,Y0=n=>Array.from({length:Pn.quante},(e,t)=>({i:t,x0:Pn.x+(n()-.5)*.08,z0:Pn.z+(n()-.5)*.08,alto:_o*(t+.5),
sorte:n(),sbanda:n()-.5,giro:n()*6.3,asse:wc-fa,tilt:0,vt:0,x:0,y:0,z:0,vx:0,vy:0,vz:0,r:In*.9,fase:"pila",t:0}));function g2(n,e){let t=da(n.x,n.z);for(let i of e)
i!==n&&i.fase!=="volo"&&i.fase!=="rotola"&&i.y<n.y&&Math.hypot(i.x-n.x,i.z-n.z)<In*1.5&&(t=Math.max(t,i.y+_o/2));return t}function np(n,e){n.fase="tro\
ttola",n.tilt=e,n.vy=0}function Z0(n,e,t,i){for(let r of n){if(r.fase==="pila"){let s=e??0,o=Math.sin(s*27)*.03*me(s/.08)*(1-me((s-.3)/.2))+.44*me((s-
.28)/.34)**2,l=Math.sin(o)*r.alto;if(Object.assign(r,{tilt:o,x:r.x0+Math.cos(wc)*l,z:r.z0+Math.sin(wc)*l,y:Math.cos(o)*r.alto}),s<Pn.crolla)continue;let c=r.
i/(n.length-1),h=.8+8.8*c*(.7+.5*r.sorte),u=wc+r.sbanda*1.8;Object.assign(r,{fase:"volo",vx:Math.cos(u)*h,vz:Math.sin(u)*h,vy:.4+r.sorte*1.4,vt:2+7*r.
sorte,asse:u-fa})}if(!(t>0)||r.fase==="ferma"&&!i.some(s=>Math.abs(s.rx-r.x)<1.6&&Math.abs(s.rz-r.z)<1.6))continue;let a=g2(r,n);if(r.t+=t,r.fase!=="v\
olo"||r.y<a+.6){let s=hs(r,i);s>2.4?Object.assign(r,{fase:"volo",vy:Math.min(3.8,1+s*.3),vt:(r.i%2?1:-1)*(3+s*.5),asse:Math.atan2(r.vz,r.vx)-fa,y:Math.
max(r.y,a+_o),tilt:r.fase==="rotola"?fa:r.tilt,rotolata:!0}):s>0&&r.fase==="ferma"&&np(r,.08)}if(r.x+=r.vx*t,r.z+=r.vz*t,(r.x<Xe.x0+In||r.x>Xe.x1-In)&&
(r.x=Ce(r.x,Xe.x0+In,Xe.x1-In),r.vx*=-.5),(r.z<Xe.z0+In||r.z>Xe.z1-In)&&(r.z=Ce(r.z,Xe.z0+In,Xe.z1-In),r.vz*=-.5),r.fase==="volo"){r.vy-=ui*t,r.y+=r.vy*
t,r.tilt+=r.vt*t;let s=a+In*Math.abs(Math.sin(r.tilt))+_o/2*Math.abs(Math.cos(r.tilt));if(r.y>s||r.vy>0)continue;if(r.y=s,r.vx*=.8,r.vz*=.8,r.vy<-3){r.
vy*=-.3,r.vt*=-.5;continue}if(r.i%4===3&&!r.rotolata){Object.assign(r,{fase:"rotola",rotolata:!0,t:0,corsa:3.4+r.sorte*1.6,verso:Math.atan2(r.vz,r.vx)+
r.sbanda,curva:r.sbanda>0?1.1:-1.1});continue}np(r,Math.abs(((r.tilt+fa)%Math.PI+Math.PI)%Math.PI-fa))}if(r.fase==="rotola")r.corsa-=1.7*t,r.verso+=r.
curva*t,r.vx=Math.cos(r.verso)*r.corsa,r.vz=Math.sin(r.verso)*r.corsa,r.asse=r.verso,r.giro+=r.corsa/In*t,r.tilt=fa-.16*Math.sign(r.curva),r.y=a+In,r.
corsa<1.1&&np(r,1.3);else if(r.fase==="trottola"){let s=Math.exp(-3.4*t);r.vx*=s,r.vz*=s,r.tilt-=(r.tilt>.5?3.4:.4+r.tilt*1.3)*t,r.asse+=t*(6+3.4/(r.tilt+
.16)),r.tilt<.012&&(r.tilt=0,Math.hypot(r.vx,r.vz)<.05?(r.vx=r.vz=0,r.fase="ferma"):r.tilt=.012),r.y=a+In*Math.sin(r.tilt)+_o/2*Math.cos(r.tilt)}}}var ma=Ki.lato,ms=ma/2,J0=ma*.64;function Ec(n,e,t,i,r){let a=Math.sin(r/2),s=Math.cos(r/2),[o,l,c,h]=n;e*=a,t*=a,i*=a,n[0]=s*o+e*h+t*c-i*l,n[1]=s*l-e*
c+t*h+i*o,n[2]=s*c+e*l-t*o+i*h,n[3]=s*h-e*o-t*l-i*c;let u=Math.hypot(...n);for(let d=0;d<4;d++)n[d]/=u}var K0=([n,e,t,i])=>[[1-2*(e*e+t*t),2*(n*e+i*t),
2*(n*t-i*e)],[2*(n*e-i*t),1-2*(n*n+t*t),2*(e*t+i*n)],[2*(n*t+i*e),2*(e*t-i*n),1-2*(n*n+e*e)]],ip=n=>ms*K0(n).reduce((e,t)=>e+Math.abs(t[1]),0),$0=n=>Ki.
lanci.map((e,t)=>({i:t,x:e.da[0],y:e.da[1],z:e.da[2],vx:e.v[0],vy:e.v[1],vz:e.v[2],r:ma*.6,q:[n(),n(),n(),n()].map(i=>i-.5),asse:[e.v[2],0,-e.v[0]],gira:9+
4*n(),fase:"mano",caso:n,colpi:0}));function v2(n,e){for(let[t,i,r,a]of[["x","vx",Xe.x0+ms,Xe.x1-ms],["z","vz",Xe.z0+ms,Xe.z1-ms]])n.y<2&&(n[t]<r&&n[i]<
0||n[t]>a&&n[i]>0)&&(n[t]=Ce(n[t],r,a),n[i]*=-.5);for(let t of e){let i=n.x-t.x,r=n.z-t.z,a=Math.hypot(i,r)||1,s=ma*1.15-a;t===n||t.fase==="via"||t.fase===
"mano"||s<=0||Math.abs(n.y-t.y)>=ma||(n.x+=i/a*s,n.z+=r/a*s,t.fase==="fermo"&&(t.fase="rotola",t.vx-=i/a*1.6,t.vz-=r/a*1.6))}}function x2(n,e,t,i){n.vy-=
ui*t,n.y+=n.vy*t;let r=Math.hypot(...n.asse)||1;Ec(n.q,n.asse[0]/r,n.asse[1]/r,n.asse[2]/r,n.gira*t);let a=e+ip(n.q);if(n.y>a||n.vy>0)return;if(n.y=a,
n.vy>=-2){n.fase="rotola";return}n.colpi++<9&&i("dado",n.x,n.z);let s=.72+.12*n.caso(),o=(n.caso()-.5)*.7,l=Math.cos(o)*s,c=Math.sin(o)*s;[n.vx,n.vz]=
[n.vx*l-n.vz*c,n.vx*c+n.vz*l],n.vy*=-.36,n.asse=[n.vz,0,-n.vx],n.gira=Math.hypot(n.vx,n.vz)/J0}function y2(n,e,t){let i=Math.hypot(n.vx,n.vz),r=Math.max(
0,i-(2.6+.42*i)*t);i>.01&&(Ec(n.q,n.vz/i,0,-n.vx/i,i*t/J0),n.vx*=r/i,n.vz*=r/i),n.y=e+ip(n.q),r<1.5&&(n.fase="posa")}function M2(n,e,t){let i=K0(n.q).
sort((h,u)=>Math.abs(u[1])-Math.abs(h[1]))[0],r=Math.sign(i[1])||1,a=-i[2]*r,s=i[0]*r,o=Math.hypot(a,s),l=Math.atan2(o,Math.abs(i[1])),c=Math.exp(-7*t);
o>1e-4&&Ec(n.q,a/o,0,s/o,Math.min(l,6.5*t)),n.vx*=c,n.vz*=c,n.y=e+ip(n.q),l<.005&&(n.vx=n.vz=0,n.fase="fermo")}function Q0(n,e,t,i,r){for(let a of n){
if(a.fase==="mano"){if(e===null||e<a.i*.14)continue;Ec(a.q,1,0,0,a.i),a.fase="volo",e>5&&Object.assign(a,{x:Ki.fermi[a.i][0],z:Ki.fermi[a.i][1],y:ms,q:[
0,0,0,1],vx:0,vy:0,vz:0,fase:"fermo"})}if(!(t>0)||a.fase==="via")continue;if(a.fase==="buca"){a.vy-=ui*t,a.y+=a.vy*t,a.y<-2.6&&(a.fase="via");continue}
if(a.y<da(a.x,a.z)+ma*1.3){let o=hs(a,i);o>.8&&(Object.assign(a,{fase:"volo",vy:Math.min(4.6,1.2+o*.3),asse:[a.vz,(a.caso()-.5)*o,-a.vx],gira:3+o*1.1}),
r("dado",a.x,a.z))}if(a.fase==="fermo")continue;a.x+=a.vx*t,a.z+=a.vz*t,v2(a,n);let s=da(a.x,a.z);if(a.y<s+ma&&bc(a.x,a.z,-.1)){a.fase="buca",a.vy=0,r(
"buca",a.x,a.z);continue}a.fase==="volo"?x2(a,s,t,r):a.fase==="rotola"?y2(a,s,t):M2(a,s,t)}}var Ac=globalThis.TTRBoxTrack,Cc=.38,rp=.8,_2=Ac.transit-Cc-rp,b2=Dt[1].x,S2=.42,eg={nuova(n,e,t){n.fiches=Y0(t),n.dadi=$0(t),n.lancio=null,n.mobili=(e.
boxBalls||[]).filter(i=>!i.finta),n.biglie=n.mobili.map(i=>({n:i.n,x:0,z:0,y:0,via:!1})),n.r24BilliardUniqueV1=e.r24BilliardUniqueV1===true,n.tiro=null,n.colpo=null},quadro(n,e,t){let i=e.environmentEvents,
r=i?.elapsed??0,a=e.regole3d;n.dt=t,n.mobili.forEach((l,c)=>{let h=n.biglie[c],u=l.pocketed?(r-(l.fallAt??-9))/.45:0;h.via=u>=1,h.y=l.pocketed?-3.6*u*
u:0;let d=l.pocketed?me(u*2.4):0;h.x=fe(l.pocketed?l.fallFromX??l.x:l.x,l.fallX??l.x,d)/45,h.z=fe(l.pocketed?l.fallFromY??l.y:l.y,l.fallY??l.y,d)/45});
let s=i?.active,o=i?.cueAfter;n.tiro=s?.ball?{x:s.ball.x/45,z:s.ball.y/45,a:s.angle,eta:r-s.at,colpita:!1}:o&&r-o.at<.7?{x:(o.x+Math.cos(o.angle)*80)/
45,z:(o.y+Math.sin(o.angle)*80)/45,a:o.angle,eta:r-o.at,colpita:!0,botto:n.tiro?.botto}:null,n.colpo=a?.mossa==null?null:e.time-a.mossa,n.lancio=n.colpo==
null?null:n.colpo-Ki.dopo,a||(n.colpo=99),n.crollo=a?.pioggia==null?null:e.time-a.pioggia},mobili(n,e){Z0(n.fiches,n.crollo,e,n.cars),Q0(n.dadi,n.lancio,
e,n.cars,n.rumore)},quota(n,e,t,{vola:i,u:r,terra:a},s){let o=e.boxTransit||0,l=n.prima;if(n.sup=null,o>0){if(n.dentro=n.sotto=!0,n.tuffo=null,o>Ac.transit-
Cc){let u=Ce((Ac.transit-o)/Cc,0,1);return n.pend=-1.15*u,-2.3*u*u}if(o>=rp){let u=me((Ac.transit-Cc-o)/_2),d=fe(Rn.x,Zi.x,u);return n.rx=d,n.rz=Kn.z,
n.ra=Math.PI,n.pend=0,n.via||(n.via=d>Rn.x-1.9||d<Zi.x+1.9||Math.abs(d-b2)<1.5),n.speed=700,Kn.fondo+.04}let c=1-o/rp;c>0&&!(l.k>0)&&(n.esce=!0),l.k=c;
let h=c/.86;return n.sotto=c<.2,n.pend=fe(.75,-.2,me(h/.7))*(1-me((h-.74)/.2)),n.via||(n.via=c<=0),c<.18?fe(-1.7,.15,c/.18):c<.86?.15*(1-(c-.18)/.68)+
1.25*Math.sin(Math.PI*(c-.18)/.68):0}if(l.k=0,e.boxExitAssist>0&&(n.grazia=0),l.x!=null&&Math.hypot(n.rx-l.x,n.rz-l.z)>1.2){let c=Dt.find(h=>h.ruolo===
"hazard"&&Math.hypot(h.x-l.x,h.z-l.z)<h.r+.45);c&&(n.tuffo={b:c,x:l.x,z:l.z,a:l.a??n.ra,t:0})}if(l.a=n.ra,n.tuffo){let c=n.tuffo;c.t+=s.dt;let h=c.t/S2;
if(h>=1)n.tuffo=null;else return n.rx=fe(c.x,c.b.x,me(h*1.6)),n.rz=fe(c.z,c.b.z,me(h*1.6)),n.ra=c.a,n.dentro=n.sotto=!0,n.grazia=0,n.pend=-1.1*h,-2.6*
h*h}return a+(i?.7*4*r*(1-r):0)}},tg=n=>{let e=n.boxTransit>0?window.TTRBoxRules.cameraPose(n):null;return e?{x:e.x,y:e.y,a:Math.PI,svelta:!0}:n};var ng={T:Wd,terreno:da,scena:q0,stato:eg,mira:tg,telecamera:{gradi:TTR_NATIVE_RACE_ELEVATION,distanza:23,campo:28.300286203955547},prova:{da:{x:550,y:1300,a:0},stato:{mobili:[],fiches:[],r24BilliardUniqueV1:true,biglie:[...qi.balls.filter(b=>[9,10,11].includes(b.n)),{n:12,x:1350,y:1100},{n:13,x:1700,y:1120}].map(b=>({n:b.n,x:b.x/45,z:b.y/45,y:0,via:!1})),colpo:null,dt:.016,tiro:null}}};var{track:xi,desk:T2,play:sp}=globalThis.TTRDeskS31,w2=xi.layout,Rt=n=>n/45,Rc=n=>({x:Rt(n.x),z:Rt(n.y)}),Pc=Rt(xi.laneHalf),Ic=Rt(xi.laneHalf+5),op=na(
xi.anchors.map(([n,e])=>[Rt(n),Rt(e),Pc])),{P:ir,N:er}=op,ig={x1:Rt(xi.world.w),z1:Rt(xi.world.h)},E2=n=>ir[Math.round(n*er)%er],ag=(n,e)=>{let t=1e9;
for(let i of ir)t=Math.min(t,(i.x-n)**2+(i.z-e)**2);return Math.sqrt(t)},sg=(n,e,t)=>{let i=!1;for(let r=0,a=n.length-1;r<n.length;a=r++){let[s,o]=n[r],
[l,c]=n[a];o>t!=c>t&&e<(l-s)*(t-o)/(c-o)+s&&(i=!i)}return i},lp=(n,e,t)=>{let i=Math.cos(n.a||0),r=Math.sin(n.a||0),a=e-n.x,s=t-n.z;return{u:a*i+s*r,v:-a*
r+s*i}},ga=(n,e,t)=>{let i=Math.cos(n.a||0),r=Math.sin(n.a||0);return{x:n.x+e*i-t*r,z:n.z+e*r+t*i}},og=(n,e,t,i,r,a=5)=>[[t-r,e+r,-Math.PI/2],[t-r,i-r,
0],[n+r,i-r,Math.PI/2],[n+r,e+r,Math.PI]].flatMap(([s,o,l])=>Array.from({length:a+1},(c,h)=>[s+Math.cos(l+h/a*Math.PI/2)*r,o+Math.sin(l+h/a*Math.PI/2)*
r])),[pT,A2,C2,R2,...P2]=T2.solids,cp=n=>({...Rc(n),l:Rt(n.l),w:Rt(n.w),r:Rt(n.r)}),zc=Rt(w2.desk),vs=og(zc,Rt(-430),ig.x1+.6,ig.z1+.8,.5),Ft=-13,xs=[
A2,C2].map(cp).map(n=>({...n,bordo:og(n.x-n.l/2,n.z-n.w/2,n.x+n.l/2,n.z+n.w/2,n.r,7)})),I2=(n,e)=>xs.some(t=>sg(t.bordo,n,e)),So=(n,e)=>sg(vs,n,e)||I2(
n,e),hp={...cp(R2),h:.2,smusso:.7,lungo:"z"},up=P2.map(n=>({...cp(n),h:.1,smusso:.3,lungo:"x"})),z2=(n,e,t)=>Math.abs(e-n.x)<=n.l/2&&Math.abs(t-n.z)<=
n.w/2,Lc=(n,e)=>n.h*Ce(((n.lungo==="z"?n.w:n.l)/2-Math.abs(e))/n.smusso,0,1),ye={z:Rt(xi.shortcutPoint(0).y),x0:64.2,x1:77.9,mezza:Rt(xi.bridgeHalf),alto:.74,
spesso:.14,salita:2.3,sede:1.15,largo:2.02,perno:.5,girato:.58};ye.lungo=ye.x1-ye.x0;var ys=n=>ye.alto*Ce(Math.min(n,ye.lungo-n)/ye.salita,0,1),Wn={x0:ye.
x0+ye.salita+.03,x1:ye.x1-ye.salita-.03,y:ye.alto-ye.spesso},bo={x:Wn.x0+ye.perno,z:ye.z},dp=(n,e,t)=>({x:bo.x+Math.cos(t)*n-Math.sin(t)*e,z:bo.z+Math.
sin(t)*n+Math.cos(t)*e}),L2=(n,e)=>Math.abs(e-ye.z)<=ye.largo&&(n>=ye.x0&&n<=ye.x0+ye.salita+ye.sede||n<=ye.x1&&n>=ye.x1-ye.salita-ye.sede),zn={x:71.05,
z:15.5,rx:3.35,rz:3.95},va=n=>(1+.035*Math.sin(n*3+1.2)+.025*Math.sin(n*5+.4))/Math.hypot(Math.cos(n)/zn.rx,Math.sin(n)/zn.rz),Dc=(n,e,t=0)=>{let i=n-
zn.x,r=e-zn.z;return Math.hypot(i,r)<va(Math.atan2(r,i))+t},tr={x:65.7,z:21.4,a:-.42,r:1.25,l:2.5},pp={...dp(8.05,.25,ye.girato),r:.92,h:Wn.y},Xn={x:ye.
x1-ye.salita-.42,z:ye.z-ye.mezza-.14,y:Wn.y,r:.2},nr={d:8.15,v:-ye.mezza+.2},Ms={...dp(6.9,-ye.mezza-.22,ye.girato),r:.2},fT=(()=>{let n=dp(nr.d,nr.v,
ye.girato),e=14;return Array.from({length:e+1},(t,i)=>({x:fe(Xn.x,n.x,i/e),z:fe(Xn.z,n.z,i/e),r:.32}))})(),To={tira:.12,colpo:.5,pronto:.95};function lg(n){
let{tira:e,colpo:t}=To,i=ye.girato;if(n==null)return{gira:i,alza:0};if(n<e)return{gira:i+Math.sin(n*160)*.006,alza:0};if(n<t){let a=(n-e)/(t-e);return{
gira:i*(1-a*a*(1.6-.6*a)),alza:.13*Math.sin(Math.min(1,a*1.02)*Math.PI)}}let r=n-t;return r>.6?{gira:0,alza:0}:{gira:.016*Math.sin(r*40)*Math.exp(-r*9),
alza:.034*Math.abs(Math.sin(r*17))*Math.exp(-r*7)*(1-me(r/.6))}}var wo={x:29.6,z:28.3,a:-.13,l:7.5,w:10.7,h:.3},Eo=[{x:23.36,z:4.04,a:-.105,c:"#f6d255"},
{x:49.07,z:6.66,a:.1,c:"#f48fc0"},{x:88.2,z:7.38,a:.11,c:"#a9d46a"}].map(n=>({...n,l:3.89,w:3.89,h:.26})),cg=[{x:30.6,z:4.11,a:.12,l:5.53,w:3.33,c:"#1\
fb2d2"},{x:60.22,z:23.56,a:-.46,l:5.44,w:4.22,c:"#7fd66b"}],zr={x:71.11,z:24.02,a:-.114,l:6.41,w:8.44},Ir={x:85,z:43.24,a:-.18,l:11.76,w:10.2},D2=[wo,
...Eo],rg=.3;function $n(n,e){for(let t of[hp,...up])if(z2(t,n,e))return Lc(t,t.lungo==="z"?e-t.z:n-t.x);if(L2(n,e)){let t=n-ye.x0;return Math.min(t,ye.
lungo-t)>ye.salita+.03?Wn.y:ys(t)}if(!So(n,e))return Ft;for(let t of D2){let{u:i,v:r}=lp(t,n,e),a=Math.min(t.l/2-Math.abs(i),t.w/2-Math.abs(r))+rg;if(a>
0)return t.h*me(a/rg)}return 0}for(let n of ir)n.h=Math.max(-.4,$n(n.x,n.z));var gs={x:50.78,z:51.6,a:0,l:23.1,w:7.9,h:.75},_s={...ga(Ir,.09,-.71),a:Ir.
a,l:3.2,w:5.3,h:1.45},Uc={...ga(zr,-.17,-2.51),r:.55},Nc={x:78.07,z:23.11,a:0,l:2.5,w:.95,h:.5},fp=[925,1536].map(n=>({x:zc+.85,z:Rt(n),a:Math.PI/2,l:2.7,
w:2.4})),Lr={x:48.6,z:37,r:1.15,h:3.1},Ao={punti:sp.wire.map(n=>n.map(Rt)),r:.165,nastro:sp.patch.map(Rt)},Dr={punti:sp.loop.map(n=>n.map(Rt)),r:.125},
hg=(n,e)=>{let t=1e9;for(let{punti:i}of[Ao,Dr])for(let[r,a]of i)t=Math.min(t,Math.hypot(r-n,a-e));return t},ug={x:26,z:-5,a:.1,l:8.4,w:6.2,h:3},mp={x:34.6,
z:-4,r:1.5,h:4},gp={x:41.6,z:-3.9,r:1.55,h:3.3},rr={x:55,z:-4.6,r:2.1,h:15},Co={x:71.5,z:-6.3,a:0,l:8,w:3.4,h:15},bs={x:83.6,z:-5.2,a:-.25,l:3.4,w:3,h:5},
Ss={x:90.4,z:-3.6,r:1.35,h:2.7},Ts=xi.objects.map(n=>({...Rc(n),a:n.a,l:Rt(n.len),w:Rt(n.w),tipo:n.type.slice(5)})),ws=xi.movable.map(n=>({...Rc(n),a:n.
a,r:Rt(n.r),tipo:n.type.slice(5)})),Es=xi.papers.map(n=>({...Rc(n),a:n.a,l:Rt(n.rx)*2,w:Rt(n.ry)*2})),U2=n=>{let e=Math.min(n.l,n.w)/2,t=Math.max(n.l,
n.w)-2*e,i=Math.max(1,Math.ceil(t/e)),r=n.l>=n.w;return Array.from({length:t>.05?i+1:1},(a,s)=>{let o=t>.05?(s/i-.5)*t:0;return{...ga(n,r?o:0,r?0:o),r:e}})},
As=[Uc,{...tr,...ga(tr,-.35,0),r:1.35},pp,{...Ms,r:.24}].map(({x:n,z:e,r:t})=>({x:n,z:e,r:t})).concat([_s,Nc,...fp].flatMap(U2),Array.from({length:20},
(n,e)=>({x:gs.x+(e/19-.5)*(gs.l-2.2),z:gs.z-gs.w/2+1.1,r:1.1}))),ap=E2(0),dg={x:ap.x,z:ap.z,a:ap.a};var Yt=Math.PI*2,xa=(n,e,t,i,r)=>it(Math.round(n*t),Math.round(e*t),a=>{a.scale(t,t),i(a,n,e)},r),pg=()=>it(1024,1024,n=>{dt(41);let e=["#c4935c","#cf\
a06a","#bd8b54","#c99963"];for(let t=0;t<4;t++){let i=t*256;n.save(),n.beginPath(),n.rect(0,i,1024,256),n.clip(),n.fillStyle=e[t],n.fillRect(0,i,1024,
256);for(let r=0;r<74;r++){let a=i+ie()*256,s=.7+ie()*5,o=ie()*Yt,l=2+ie()*9,c=1+(ie()*2|0);n.fillStyle=ie()>.36?`rgba(92,52,22,${.04+ie()*.1})`:`rgba\
(255,226,176,${.05+ie()*.1})`;let h=u=>Math.sin(u/1024*Yt*c+o)*l+Math.sin(u/1024*Yt*3+o*2)*l*.25;n.beginPath();for(let u=0;u<=1024;u+=32)n.lineTo(u,a+
h(u));for(let u=1024;u>=0;u-=32)n.lineTo(u,a+s+h(u));n.fill()}if(t%2){let r=200+ie()*600,a=i+128;for(let s=5;s>0;s--)n.strokeStyle=`rgba(96,52,20,${.1+
.05*(5-s)})`,n.lineWidth=2.5,n.beginPath(),n.ellipse(r,a,s*9,s*4.2,0,0,Yt),n.stroke()}for(let r=0;r<700;r++)n.fillStyle=`rgba(80,44,18,${.05+ie()*.09}\
)`,n.fillRect(ie()*1024,i+ie()*256,6+ie()*26,1);n.restore(),n.fillStyle="rgba(70,36,14,.5)",n.fillRect(0,i,1024,2),n.fillStyle="rgba(255,232,190,.22)",
n.fillRect(0,i+2,1024,2)}},{rep:!0}),vp={x0:.4,x1:96.8,z0:-9.8,z1:58},fg=()=>{let n=xa(1504,1058,.74,(e,t,i)=>{let r=vp,a=t/(r.x1-r.x0),s=d=>(d-r.x0)*
a,o=d=>(d-r.z0)*a;dt(9),e.clearRect(0,0,t,i),e.lineJoin=e.lineCap="round";let l=d=>{e.lineWidth=d*a,e.beginPath(),ir.forEach((p,m)=>m?e.lineTo(s(p.x),
o(p.z)):e.moveTo(s(p.x),o(p.z))),e.closePath(),e.stroke()};for(let d=0;d<6;d++)e.strokeStyle="rgba(70,34,12,.045)",l(Pc*2+2.6-d*.34);for(let d=0;d<7;d++)
e.strokeStyle="rgba(255,238,208,.072)",l(Pc*2+.35-d*.2);for(let d=0;d<40;d++){let p=ie()*er|0,m=30+ie()*70,g=(ie()-.5)*2.8,f=ie()*6;e.strokeStyle=`rgb\
a(52,30,18,${.05+ie()*.07})`,e.lineWidth=.11*a;for(let v of[-.2,.2]){e.beginPath();for(let x=0;x<m;x++){let y=ir[(p+x)%er],M=g+v+Math.sin(x/m*3+f)*.5;
e[x?"lineTo":"moveTo"](s(y.x+y.nx*M),o(y.z+y.nz*M))}e.stroke()}}let c=(d,p,m,g,f=1)=>{e.save(),e.translate(s(d),o(p)),e.scale(1,f);let v=e.createRadialGradient(
0,0,0,0,0,m*a);v.addColorStop(0,`rgba(${g[0]})`),v.addColorStop(.55,`rgba(${g[1]})`),v.addColorStop(1,`rgba(${g[2]})`),e.fillStyle=v,e.fillRect(-m*a,-m*
a,m*a*2,m*a*2),e.restore()},h=["48,20,6,.62","48,20,6,.34","48,20,6,0"];for(let d of As)c(d.x,d.z+.1,d.r*1.32+.2,h);c(Lr.x,Lr.z+.1,Lr.r*1.5,h);let u=(d,p=.3,m=.1)=>{
e.save(),e.translate(s(d.x),o(d.z)),e.rotate(d.a||0);for(let g=0;g<6;g++){let f=p*(1-g/5);e.fillStyle=`rgba(48,20,6,${m})`,e.fillRect((-d.l/2-f)*a,(-d.
w/2-f)*a,(d.l+f*2)*a,(d.w+f*2)*a)}e.restore()};for(let d of Ts)u(d,.34,.1);for(let d of Es)u(d,.12,.06);u(wo,.55,.1);for(let d of Eo)u(d,.35,.08);u(Ir,
.2,.05),u(zr,.16,.05);for(let d of[1,-1])u({x:d>0?ye.x0+1.9:ye.x1-1.9,z:ye.z+.1,l:3.2,w:ye.largo*2},.3,.09);for(let{punti:d,r:p}of[Ao,Dr])for(let m=0;m<
3;m++)e.strokeStyle="rgba(48,20,6,.16)",e.lineWidth=(p*3.4-m*.1)*a,e.beginPath(),d.forEach(([g,f],v)=>e[v?"lineTo":"moveTo"](s(g+.05),o(f+.1))),e.stroke();
for(let d=0;d<5;d++){e.fillStyle="rgba(28,30,96,.13)",e.beginPath();for(let p=0;p<=72;p++){let m=p/72*Yt,g=va(m)+.62-d*.13;e[p?"lineTo":"moveTo"](s(zn.
x+Math.cos(m)*g),o(zn.z+Math.sin(m)*g))}e.fill()}for(let d=0;d<26;d++){let p=ie()*Yt,m=va(p)+.5+ie()**2*2.2,g=.05+ie()*.16;e.fillStyle="rgba(30,38,140\
,.85)",e.beginPath(),e.arc(s(zn.x+Math.cos(p)*m),o(zn.z+Math.sin(p)*m),g*a,0,Yt),e.fill()}for(let[d,p,m]of[[91.6,10.2,1.2],[41.6,36.4,1.25],[23.6,21.6,
1.2]])for(let g=0;g<3;g++)e.strokeStyle=`rgba(104,52,16,${.16+g*.05})`,e.lineWidth=(.2-g*.05)*a,e.beginPath(),e.arc(s(d),o(p),m*a,g*.9+.4,g*.9+5.2),e.
stroke();e.strokeStyle="rgba(60,44,40,.4)",e.lineWidth=1.6;for(let[d,p]of[[37,34.2],[62.4,28.6],[43.4,5.2],[92,33]]){e.beginPath();for(let m=0;m<60;m++){
let g=m/60*Yt*3;e.lineTo(s(d+Math.cos(g)*(.4+m*.012)+m*.02),o(p+Math.sin(g)*(.3+m*.008)))}e.stroke()}e.strokeStyle="rgba(58,26,8,.12)";for(let d=0;d<5;d++){
e.lineWidth=(1.5-d*.26)*a,e.beginPath();for(let p of[vs,...xs.map(m=>m.bordo)])p.forEach(([m,g],f)=>e[f?"lineTo":"moveTo"](s(m),o(g))),e.closePath();e.
stroke()}},{srgb:!1});return n.premultiplyAlpha=!0,n},mg=(n,e)=>xa(768,Math.round(768*e/n),.72,(t,i,r)=>{let a=i/n,s=t.createLinearGradient(0,0,i*.3,r);
s.addColorStop(0,"#4a5f9c"),s.addColorStop(1,"#26315f"),t.fillStyle=s,t.fillRect(0,0,i,r),dt(77),t.fillStyle="rgba(20,28,66,.34)";for(let o=0;o<3;o++){
let l=i*(.66+o*.11);t.beginPath(),t.moveTo(l,0),t.lineTo(l+a*.8,0),t.lineTo(l-a*4.2,r),t.lineTo(l-a*5,r),t.fill()}t.strokeStyle="rgba(150,190,220,.34)",
t.lineWidth=.07*a;for(let o of[3.7,3.95,4.3])t.beginPath(),t.ellipse(i/2,r/2,o*a*1.12,o*a,0,0,Yt),t.stroke();for(let o=0;o<8;o++)for(let l=0;l<3;l++)(o+
l)%2&&(t.fillStyle="rgba(128,160,205,.6)",t.fillRect(i-(3.2-o*.32)*a,r-(1.7-l*.32)*a,.32*a,.32*a));for(let o=0;o<4200;o++)t.fillStyle=ie()>.5?"rgba(25\
5,255,255,.05)":"rgba(10,14,40,.08)",t.fillRect(ie()*i,ie()*r,2+ie()*3,1.4);t.strokeStyle="rgba(16,22,52,.9)",t.lineWidth=.3*a,t.strokeRect(.15*a,.15*
a,i-.3*a,r-.3*a),t.strokeStyle="rgba(160,214,226,.85)",t.lineWidth=.06*a,t.setLineDash([.22*a,.16*a]),t.strokeRect(.42*a,.42*a,i-.84*a,r-.84*a),t.setLineDash(
[])}),gg=(n,e)=>xa(480,Math.round(480*e/n),.8,(t,i,r)=>{let a=i/n;t.fillStyle="#fbf8e8",t.fillRect(0,0,i,r);for(let l=1;l<n/.3;l++)t.strokeStyle=l%5?"\
rgba(70,130,170,.2)":"rgba(70,130,170,.42)",t.lineWidth=1.2,t.beginPath(),t.moveTo(l*.3*a,0),t.lineTo(l*.3*a,r),t.stroke();for(let l=1;l<e/.3;l++)t.strokeStyle=
l%5?"rgba(70,130,170,.2)":"rgba(70,130,170,.42)",t.beginPath(),t.moveTo(0,l*.3*a),t.lineTo(i,l*.3*a),t.stroke();let s=i/2-1.18*a,o=r/2+1.47*a;for(let[
l,c,h]of[[1.92,"#7f98a8",2],[2.9,"#265484",4],[3.35,"#7f98a8",2]])t.strokeStyle=c,t.lineWidth=h,t.beginPath(),t.arc(s,o,l*a,-2,.48),t.stroke();t.strokeStyle=
"#4a6f96",t.lineWidth=2,t.setLineDash([10,8]);for(let[l,c]of[[2.67,-2.57],[0,-3.98]])t.beginPath(),t.moveTo(s,o),t.lineTo(s+l*a,o+c*a),t.stroke();t.setLineDash(
[]);for(let l=-1.85;l<.46;l+=Math.PI/12)t.beginPath(),t.moveTo(s+Math.cos(l)*2.8*a,o+Math.sin(l)*2.8*a),t.lineTo(s+Math.cos(l)*3.03*a,o+Math.sin(l)*3.03*
a),t.stroke();t.fillStyle="#cb3f46",t.beginPath(),t.arc(s,o,5,0,Yt),t.fill(),t.fillStyle="rgba(232,191,119,.85)";for(let[l,c]of[[.75,.6],[n-.75,e-.6]])
t.save(),t.translate(l*a,c*a),t.rotate(-.65),t.fillRect(-.95*a,-.26*a,1.9*a,.52*a),t.restore()}),vg=(n,e)=>xa(256,256,.75,(t,i)=>{t.fillStyle=e,t.fillRect(
0,0,i,i);let r=t.createLinearGradient(0,0,0,i);r.addColorStop(0,"rgba(120,60,20,.2)"),r.addColorStop(.16,"rgba(120,60,20,0)"),r.addColorStop(1,"rgba(2\
55,255,255,.22)"),t.fillStyle=r,t.fillRect(0,0,i,i),t.translate(128,136),t.rotate(-.09),t.strokeStyle="#2b4b78",t.lineWidth=7,t.lineJoin=t.lineCap="ro\
und";let a=(s,o)=>{t.beginPath();for(let l of s)t.lineTo(...l);o&&t.closePath(),t.stroke()};if(n===0){for(let s of[-1,1])t.beginPath(),t.arc(s*46,-19,
23,s<0?1.3:4.4,s<0?5:8.2),t.stroke();t.beginPath(),t.moveTo(-48,-44),t.lineTo(48,-44),t.bezierCurveTo(47,45,-47,43,-48,-44),t.fillStyle=e,t.fill(),t.stroke(),
a([[0,24],[0,48]]),a([[-28,56],[28,56]]),t.fillStyle="#2b4b78",t.font="800 44px system-ui,sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText(
"1",0,-14)}else if(n===1){t.fillStyle="#fff3da",t.beginPath();for(let s of[[-81,-10],[72,-55],[25,57],[-10,27],[-34,40],[-32,11]])t.lineTo(...s);t.closePath(),
t.fill(),t.stroke(),t.lineWidth=5,a([[-32,11],[72,-55],[-20,18],[25,57]]),a([[-20,18],[-34,40]])}else{t.beginPath(),t.arc(0,7,54,0,Yt),t.stroke(),a([[
0,7],[0,-28]]),a([[0,7],[27,-10]]),a([[0,-48],[0,-60]]),a([[-13,-62],[13,-62]]),a([[39,-33],[46,-41]]),t.lineWidth=3;for(let s=0;s<12;s++){let o=s/12*
Yt,l=Math.cos(o),c=Math.sin(o);a([[l*40,7+c*40],[l*45,7+c*45]])}}}),Oc=(n,e,t=768,i=192,{frecce:r=n,capi:a=null}={})=>it(t,i,s=>{let o=s.createLinearGradient(
0,0,0,i);o.addColorStop(0,e[0]),o.addColorStop(1,e[2]||e[0]),s.fillStyle=o,s.fillRect(0,0,t,i),s.fillStyle=e[1];let l=t*(a?.11:.095),c=(t-2*l)/(n*10);
for(let h=0;h<=n*10;h++){let u=h%10?h%5?.1:.16:.24,d=l+h*c;s.fillRect(d-(h%10?1:1.6),0,h%10?2:3.2,i*u),h%10===0&&(s.font=`800 ${i*.2|0}px system-ui,sa\
ns-serif`,s.textAlign="center",s.textBaseline="top",s.fillText(h/10,d,i*.28))}for(let h=n-1.1;h>r;h-=1.7){let u=l+h*10*c,d=c*7,p=i*.74,m=i*.15;s.fillStyle=
"#ff6a2b",s.beginPath();for(let[g,f]of[[d,-1],[d*.4,-1],[-d*.5,0],[d*.4,1],[d,1],[d*.1,0]])s.lineTo(u+g,p+f*m);s.fill()}if(a)for(let h of[0,1]){let u=t*
.085,d=h?t-u:0;s.fillStyle="#243150",s.fillRect(d,0,u,i),s.fillStyle=a,s.fillRect(h?d+u*.1:d+u*.72,i*.05,u*.18,i*.9);for(let p of[.2,.8])s.fillStyle="\
#e7b455",s.beginPath(),s.arc(d+u*(h?.62:.38),i*p,i*.055,0,Yt),s.fill(),s.strokeStyle="#6d4313",s.lineWidth=2,s.beginPath(),s.moveTo(d+u*(h?.62:.38)-i*
.03,i*(p+.025)),s.lineTo(d+u*(h?.62:.38)+i*.03,i*(p-.025)),s.stroke()}}),xg=()=>xa(640,816,.8,(n,e,t)=>{dt(3),n.fillStyle="#fbf6e6",n.fillRect(0,0,e,t),
n.strokeStyle="rgba(92,140,190,.55)",n.lineWidth=1.6;for(let o=1;o<21;o++)n.beginPath(),n.moveTo(40,o*38),n.lineTo(e-14,o*38),n.stroke();n.strokeStyle=
"rgba(226,90,90,.6)",n.lineWidth=2.4,n.beginPath(),n.moveTo(104,0),n.lineTo(104,t),n.stroke();let i=(o,l,c)=>{n.strokeStyle=o,n.lineWidth=l,n.lineJoin=
n.lineCap="round";for(let h of[0,1])n.beginPath(),c((u,d,p)=>n[p?"moveTo":"lineTo"](u+(ie()-.5)*2.4+h,d+(ie()-.5)*2.4+h)),n.stroke()},r=4.9,a=118,s=372;
for(let o of[1,-1])i("#2f55c8",3,l=>{for(let c=0;c<=90;c++){let h=ir[Math.round(c/90*er)%er];l(a+(h.x+h.nx*o*1.9)*r,s+(h.z+h.nz*o*1.9)*r,!c)}});i("#d8\
382f",4,o=>{for(let[l,c,h]of[[180,190,1],[186,158],[232,152],[262,118],[352,116],[392,152],[446,160],[450,192],[180,190]])o(l,c,h)});for(let o of[236,
398])i("#30343e",4,l=>{for(let c=0;c<=20;c++)l(o+Math.cos(c/20*Yt)*24,194+Math.sin(c/20*Yt)*24,!c)});i("#30343e",2.4,o=>{for(let l=0;l<4;l++)o(90+l*8,
130+l*18,1),o(160-l*6,130+l*18)});for(let[o,l,c]of[[540,90,26],[580,164,16],[508,206,14]])i("#e8a31c",3,h=>{for(let u=0;u<=10;u++){let d=u/10*Yt-1.57,
p=u%2?c*.45:c;h(o+Math.cos(d)*p,l+Math.sin(d)*p,!u)}})}),yg=()=>xa(512,512,.75,n=>{dt(12);for(let e=0;e<8;e++)for(let t=0;t<2;t++){let i=.82+ie()*.3,r=t*
256+e%2*128;for(let a of[0,-512])n.fillStyle=`rgb(${112*i|0},${74*i|0},${52*i|0})`,n.fillRect(r+a,e*64,256,64),n.fillStyle="rgba(30,14,8,.6)",n.fillRect(
r+a,e*64,256,2),n.fillRect(r+a,e*64,2,64)}for(let e=0;e<1400;e++)n.fillStyle=`rgba(30,14,6,${.05+ie()*.1})`,n.fillRect(ie()*512,ie()*512,10+ie()*40,1.4)},
{rep:!0}),Mg=()=>xa(512,512,.75,n=>{n.fillStyle="#d9633f",n.fillRect(0,0,512,512),["#f2c14e","#2f7f86","#f6ead2","#b83b46","#2f7f86","#f2c14e"].forEach(
(t,i)=>{n.fillStyle=t,n.beginPath(),n.arc(256,256,236-i*38,0,Yt),n.fill()}),dt(4);for(let t=0;t<5e3;t++)n.fillStyle=ie()>.5?"rgba(255,255,255,.07)":"r\
gba(0,0,0,.1)",n.fillRect(ie()*512,ie()*512,3,2)}),_g=()=>it(256,64,(n,e,t)=>{let i=n.createLinearGradient(0,0,e,t*.6);["#4b5bff","#b04dff","#ff4fa0",
"#ff8a3c","#ffd23f"].forEach((r,a)=>i.addColorStop(a/4,r)),n.fillStyle=i,n.fillRect(0,0,e,t)}),bg=()=>it(8,128,(n,e,t)=>{let i=n.createLinearGradient(
0,0,0,t);i.addColorStop(0,"rgba(255,255,255,.9)"),i.addColorStop(.5,"rgba(255,255,255,.3)"),i.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=i,n.fillRect(
0,0,e,t)}),Sg=()=>it(256,256,n=>{n.fillStyle="#fff9ea",n.fillRect(0,0,256,256),n.strokeStyle="rgba(47,167,160,.5)",n.lineWidth=5,n.beginPath(),n.arc(128,
128,116,0,Yt),n.stroke(),n.fillStyle="#24305a";for(let e=0;e<60;e++){let t=e%5===0;n.save(),n.translate(128,128),n.rotate(e/60*Yt),n.fillRect(t?-3.5:-1,
-112,t?7:2,t?18:9),n.restore()}n.font="800 40px system-ui,sans-serif",n.textAlign="center",n.textBaseline="middle";for(let[e,t,i]of[[12,128,54],[3,204,
130],[6,128,206],[9,52,130]])n.fillText(e,t,i)}),Tg=(n,e)=>it(n,e,t=>{let i=t.createLinearGradient(0,0,0,e);[["#3a2f7d",0],["#a9478f",.34],["#ff8a5c",
.56],["#ffd58a",.7]].forEach(([o,l])=>i.addColorStop(l,o)),t.fillStyle=i,t.fillRect(0,0,n,e);let r=n*.56,a=e*.66,s=Math.min(n,e)*.2;t.fillStyle="#fff0\
c2",t.beginPath(),t.arc(r,a-s*.35,s,0,Yt),t.fill(),dt(15),[["#8a3f86",.62,.1],["#5a2f74",.7,.08],["#2f2458",.79,.06]].forEach(([o,l,c],h)=>{t.fillStyle=
o,t.beginPath(),t.moveTo(0,e);for(let u=0;u<=40;u++)t.lineTo(u/40*n,e*(l+c*Math.sin(u*(.32+h*.13)+h*2)*.6+c*.4*Math.sin(u*.9+h)));t.lineTo(n,e),t.fill()}),
t.fillStyle="#17122f",t.beginPath(),t.moveTo(n*.2,e),t.quadraticCurveTo(r-n*.02,e*.9,r,e*.76),t.quadraticCurveTo(r+n*.06,e*.9,n*.86,e),t.fill(),t.strokeStyle=
"#ffd58a",t.lineWidth=Math.max(2,n*.006),t.setLineDash([e*.03,e*.03]),t.beginPath(),t.moveTo(n*.53,e),t.quadraticCurveTo(r+n*.01,e*.9,r,e*.77),t.stroke(),
t.setLineDash([])});var N2=["#e0353a","#2f6fe0","#ffc531","#2fae66","#f3efe6"],O2=[1,-1].map(n=>ir.map(e=>{let t=e.x+e.nx*Ic*n,i=e.z+e.nz*Ic*n;return{x:t,z:i,p:e,t:e.i/er,
s:n,libero:ag(t,i)>Ic-.03}})),Eg=(n,e,t,i)=>{let{u:r,v:a}=lp(n,e,t);return Math.abs(r)<n.l/2+i&&Math.abs(a)<n.w/2+i},B2=(n,e)=>[0,1.57,3.14,4.71].every(
t=>So(n+Math.cos(t)*.7,e+Math.sin(t)*.7)),F2=(n,e)=>Math.abs(e-ye.z)<ye.largo+.55&&n>ye.x0-.6&&n<ye.x1+.6,G2=(n,e)=>!B2(n,e)||F2(n,e)||Dc(n,e,.3)||hg(
n,e)<.75||Ts.some(t=>Eg(t,n,e,.78))||Es.some(t=>Eg(t,n,e,.5))||[...As,...ws].some(t=>Math.hypot(t.x-n,t.z-e)<t.r+.45),k2=n=>n>.9||n<.1?"molletta":n<.42?
"puntina":n<.62?"gommina":n<.82?"truciolo":"puntina";function Bc(){let n=Sr(37),e=cs(O2.flatMap(t=>t.filter(i=>i.libero)),(t,i)=>{if(G2(t.x,t.z))return null;
let r=n(),a=n(),s=i%5===3,o=s?k2(t.t):"graffetta",l={tipo:o,graffetta:!s,ry:-t.p.a+(r-.5)*.7,s:1+a*.08,alza:0,c:N2[(i*3+(i/5|0))%5]};return o==="graff\
etta"?Object.assign(l,{rx:(a-.5)*.14,alza:.07}):o==="puntina"?Object.assign(l,{ry:r*6.3,rx:a*.16-.08}):o==="molletta"?Object.assign(l,{c:["#1d2430","#\
e0353a","#2f6fe0","#ffc531"][i%4]}):o==="gommina"?Object.assign(l,{c:["#ff8fa6","#7fd0c0","#ffd36b"][i%3],ry:r*6.3}):o==="truciolo"&&Object.assign(l,{
tipo:i%2?"trucioloRosso":"trucioloBlu",c:"#ffffff",ry:r*6.3,rx:a*.2-.1,alza:.02}),l});for(let t of e)t.y=t.alza;return{pezzi:e}}var Cs=9,Zt=2.15,Ur=.17,Nr={verso:.42,crolla:.55},Ln=Lr,Ro=Math.cos(Nr.verso),Po=Math.sin(Nr.verso),Fc={z0:39.1,z1:47.6},wT={x:Ln.x+Ro*(Ln.r+Ln.h/2),z:Ln.
z+Po*(Ln.r+Ln.h/2),r:1.4},Ag=(n,e=0)=>Math.abs(n.x-Ln.x)<15+e&&n.z>34&&n.z<52,V2=As.filter(n=>Ag(n)),H2=Bc().pezzi.filter(n=>Ag(n,2)).flatMap(n=>[0,-.36,
.36].map(e=>({x:n.x+Math.cos(n.ry)*e,z:n.z-Math.sin(n.ry)*e,h:.25})));function yp(n){if(n==null)return{piega:0,rotola:0};let e=Nr.crolla,t=n<e?Math.sin(
n*21)*.07*me(n/.1)*(1-me((n-.24)/.16)):0;if(n<e)return{piega:t+Math.PI/2*me(Ce((n-.2)/(e-.2),0,1))**2,rotola:0};let i=n-e;return{piega:Math.PI/2-.2*Math.
abs(Math.sin(i*11))*Math.exp(-i*5),rotola:.34*me(i/.9)-.12*me((i-.8)/.7)}}function Gc({piega:n,rotola:e},t,i,r){let a=t*Ro+r*Po-Ln.r,s=-t*Po+r*Ro,o=Math.
cos(n),l=Math.sin(n),c=a*o+i*l+Ln.r;return{x:Ln.x+Ro*c-Po*(s+e),y:i*o-a*l,z:Ln.z+Po*c+Ro*(s+e)}}var kc=n=>Array.from({length:Cs},(e,t)=>{let i=t/Cs*6.283+
n()*.4,r=(t%3?.66:.3)*Ln.r;return{i:t,sorte:n(),sbanda:n()-.5,giro:n()*6,fase:"dentro",ox:Math.cos(i)*r,oz:Math.sin(i)*r,lx:Math.cos(i+.5)*.16,lz:Math.
sin(i+.5)*.16,x:Ln.x,y:0,z:Ln.z,a:0,p:1.5,vx:0,vy:0,vz:0,w:0,su:null}});function X2(n,e){let t=Math.hypot(n.lx,1,n.lz),i=.12+Zt,r=Gc(e,n.ox,i,n.oz),a=Gc(
e,n.ox+n.lx/t,i+1/t,n.oz+n.lz/t),s=a.x-r.x,o=a.y-r.y,l=a.z-r.z;Object.assign(n,{x:r.x,y:r.y,z:r.z,a:Math.atan2(l,s),p:Math.asin(Ce(o,-1,1))})}function W2(n,e){
let t=Math.cos(n.a),i=Math.sin(n.a),r=Math.cos(e.a),a=Math.sin(e.a),s=e.x-n.x,o=e.z-n.z,l=t*a-i*r;if(Math.abs(l)<.05)return null;let c=(s*a-o*r)/l,h=(s*
i-o*t)/l;return Math.abs(c)<Zt&&Math.abs(h)<Zt?[c,h]:null}var xp=(n,e)=>n.y+Math.tan(n.p)*e;function j2(n,e){let t=0,i=Math.cos(n.a),r=Math.sin(n.a);for(let a of e)
if(!a.via&&!a.inAlto&&!a.sotto&&!a.cade&&Math.abs(a.rx-n.x)<3&&Math.abs(a.rz-n.z)<3)for(let s of[.28,-.28]){let o=a.rx+Math.cos(a.ra)*s,l=a.rz+Math.sin(
a.ra)*s,c=Ce((o-n.x)*i+(l-n.z)*r,-Zt,Zt),h=n.x+i*c-o,u=n.z+r*c-l,d=Math.hypot(h,u),p=Ur+.32;if(d>=p||d<1e-6)continue;let m=h/d,g=u/d,f=p-d;n.x+=m*f,n.
z+=g*f;let v=c*(i*g-r*m),x=Zt*Zt/3,y=a.vxu*m+a.vzu*g-(n.vx*m+n.vz*g+n.w*v);if(y<=0)continue;let M=1.25*y/(1+v*v/x);n.vx+=m*M,n.vz+=g*M,n.w+=v*M/x,t=Math.
max(t,y)}return t}function q2(n){let e=Math.cos(n.a),t=Math.sin(n.a);for(let i of V2){let r=i.x-n.x,a=i.z-n.z,s=i.r+Ur;if(Math.abs(r)>s+Zt||Math.abs(a)>
s+Zt)continue;let o=Ce(r*e+a*t,-Zt,Zt),l=e*o-r,c=t*o-a,h=Math.hypot(l,c);if(h>=s||h<1e-6)continue;let u=l/h,d=c/h,p=o*(e*d-t*u),m=Zt*Zt/3,g=1/(1+p*p/m),
f=(s-h)*g;n.x+=u*f,n.z+=d*f,n.a+=p*f/m;let v=n.vx*u+n.vz*d+n.w*p;if(v>=0)continue;let x=-1.2*v*g;n.vx+=u*x,n.vz+=d*x,n.w+=p*x/m}}function Y2(n,e){let t=Math.
cos(n.a),i=Math.sin(n.a),r=[[-Zt,0]],a=[[Zt,0]];for(let l of e)(l[0]<0?r:a).push(l);for(let l of H2){let c=l.x-n.x,h=l.z-n.z;if(Math.abs(c)>Zt+.3||Math.
abs(h)>Zt+.3)continue;let u=c*t+h*i;Math.abs(u)<Zt+.15&&Math.abs(h*t-c*i)<Ur+.16&&(u<0?r:a).push([u,l.h])}let s=0,o=0;for(let[l,c]of r)for(let[h,u]of a){
let d=(u-c)/(h-l),p=c-d*l;p>s&&(s=p,o=d)}return{alza:s,piega:Math.atan(o)}}function Cg(n,e,t,i){let r=yp(e);for(let a of n){if(a.fase==="dentro"){if(X2(
a,r),e==null||e<Nr.crolla-.03+a.i*.055)continue;let v=1.8+3.2*a.sorte;Object.assign(a,{fase:"libera",a:Nr.verso*.35+a.sbanda*.34,vx:v,vz:6.3-3.2*a.i/(Cs-
1),vy:.5+.6*a.sorte,w:a.sbanda*.5})}if(!(t>0)||a.fase==="ferma"&&!(a.su&&a.su.fase!=="ferma")&&!i.some(v=>Math.abs(v.rx-a.x)<3&&Math.abs(v.rz-a.z)<3))
continue;let s=So(a.x,a.z)?$n(a.x,a.z):-13,o=[];a.su=null;for(let v of n)if(v!==a&&v.fase!=="dentro"){let x=W2(a,v);if(!x)continue;let y=xp(a,x[0])-xp(
v,x[1]);(y>.05||y>-.05&&v.i<a.i)&&(o.push([x[0],xp(v,x[1])+Ur*.9-s]),a.su=v)}let{alza:l,piega:c}=Y2(a,o),h=s+Ur+l,u=a.su;if(a.y<h+.5){let v=j2(a,i);v>
0&&(a.fase="libera",v>2&&(a.vy=Math.max(a.vy,Math.min(3,.8+v*.22))))}let d=Math.cos(a.a),p=Math.sin(a.a),m=a.vx*d+a.vz*p,g=-a.vx*p+a.vz*d,f=a.y<=h+.01;
if(f&&(m*=Math.exp(-4.5*t),g*=Math.exp(-.55*t),g-=Math.sign(g)*Math.min(Math.abs(g),.9*t),a.w*=Math.exp(-3*t)),f&&u){let v=Math.sin(u.a-a.a)*Math.sign(
Math.cos(u.a-a.a));a.w+=Ce(v*9,-3,3)*t*3,g+=(a.z>46.4?-5:5)*t}a.vx=d*m-p*g,a.vz=p*m+d*g,a.x+=a.vx*t,a.z+=a.vz*t,a.a+=a.w*t,a.giro+=g/Ur*t,(a.z<Fc.z0&&
a.vz<0||a.z>Fc.z1&&a.vz>0)&&(a.z=Ce(a.z,Fc.z0,Fc.z1),a.vz*=-.4),q2(a),a.vy-=ui*t,a.y+=a.vy*t,a.p=c+(a.p-c)*Math.exp(-(a.y<h+1?13:4)*t),a.y<=h&&(a.y=Math.
min(h,a.y+6*t),a.vy=a.vy<-2.4?-a.vy*.32:0),f&&Math.hypot(a.vx,a.vz)<.04&&Math.abs(a.w)<.05&&Math.abs(a.p-c)<.01&&h-a.y<.01&&Object.assign(a,{fase:"fer\
ma",vx:0,vz:0,w:0,y:h,p:c})}}var Dn=X("#c9d0da"),kt=X("#d9a441"),Io=X("#3a3a46"),Vc=X("#ff9aa8"),Mp=n=>[n,n,n],Me=(n,...e)=>n?n.clone().multiply(K(...e)):K(...e);function zo(n,e,t,i,r=26){
let a=e/2,s=new Float32Array((r+1)*18),o=new Float32Array(s.length),l=[],c=[],h=new Be;for(let u=0;u<=r;u++){for(let d of[1,0,.5,.5,.5,.5])l.push(u/r,
d);if(u){let d=u*6-6,p=d+6;c.push(d,d+1,p,p,d+1,p+1,d+2,p+2,d+3,p+2,p+3,d+3,d+4,d+5,p+4,p+4,d+5,p+5)}}return h.setAttribute("position",new lt(s,3)),h.
setAttribute("normal",new lt(o,3)),h.setAttribute("uv",new Te(l,2)),h.setIndex(c),h.userData.piega=u=>{let d=n/2,p=n/r*.5,m=0;for(let g=0;g<=r;g++){let f=(g/
r-.5)*n,v=u(f),x=Math.max(-d,f-p),y=Math.min(d,f+p),M=(u(y)-u(x))/(y-x),b=Math.hypot(1,M);for(let _=0;_<6;_++,m+=3)s[m]=f,s[m+1]=_===3||_===5?v-t:v,s[m+
2]=_===1||_>3?a:-a,o[m]=_<2?-M/b:0,o[m+1]=_<2?1/b:0,o[m+2]=_<2?0:_<4?-1:1}h.attributes.position.needsUpdate=h.attributes.normal.needsUpdate=!0},h.userData.
piega(i),h}function Hc(n,e,t,i,r,a=!0,s=n){let o=(g,f)=>Array.from({length:6},(v,x)=>{let y=x/6*an+an/12;return[g,Math.cos(y)*i*f,Math.sin(y)*i*f]}),l=-t/
2,c=t/2,h=i*3.2,u=X("#f0c890"),d=(g,f,v,x,y,M)=>{let b=o(f,v),_=o(x,y);for(let S=0;S<6;S++){let T=(S+1)%6,D=M(S);g.quad(g.v3(e,b[T]),g.v3(e,b[S]),g.v3(
e,_[S]),g.v3(e,_[T]),D)}},p=g=>r.map(f=>f*[1.06,.92,.8,.8,.92,1.06][g]),m=a?i*1.9:0;d(n,l+m,1,c-h,1,p),d(s,c-h,1,c-h*.3,.34,()=>u),d(n,c-h*.3,.34,c,.02,
()=>a?Io:r.map(g=>g*.8)),a?(n.da(e,new Ve(i*.96,i*.96,m*.62,12).rotateZ(Math.PI/2).translate(l+m*.72,0,0),Dn),n.da(e,new Ve(i*.9,i*.8,m*.5,12).rotateZ(
Math.PI/2).translate(l+m*.2,0,0),Vc)):n.poli(e,o(l,1),p(1))}function Xc(n,e,t,i,r,a,s){n.da(e,vt(t,i,r,.16,.07,3),a,{ao:.7,su:1.05});let o=t*.52,l=-t/
2+o/2+.05;n.da(Me(e,l,-.004,0),vt(o,i+.035,r+.03,.1,.02,2),s[0],{ao:.7}),s.slice(1).forEach((c,h)=>n.da(Me(e,l-o*.22+h*o*.24,-.002,0),vt(o*.12,i+.05,r+
.04,.03,.01,1),c,{ao:.75}))}function Wc(n,e,t,i,r,a=Mp(.86)){let s=r*.62,o=i/2;n.prisma(t,[[-o,0],[o,0],[o,s*.78],[o*.7,s*.82],[-o*.7,s],[-o,s]],r,a,{
ao:.55}),e.da(Me(t,o+.003,s*.4,0,0,0,-Math.PI/2),new _t(s*.28,14).rotateX(-Math.PI/2),[.03,.03,.04]),n.da(Me(t,0,s*.9,0,.16,0,-.13),new ht(i*.74,.03,r*
.42),Mp(1.25)),n.da(Me(t,.02,s*.96,0,0,0,-.13),new Ve(.11,.11,.04,12),kt);for(let l of[-1,1])for(let c=0;c<4;c++)e.box(Me(t,-o*.5+c*o*.34,s*.25,l*r/2),
.05,s*.4,.02,Io)}function jc(n,e,t,i){e.cil(t,.05,.05,.34,8,Mp(1)),n.tornio(Me(t,0,.22,0),[[0,0],[.21,.01],[.23,.06],[.13,.13],[.11,.34],[.19,.4],[.2,
.45],[.15,.5],[0,.51]],20,i,{ao:.75,su:1.1})}function qc(n,e,t,i=2){let r=new ci(t,i),a=r.attributes.position,s=new C;for(let o=0;o<a.count;o++){s.fromBufferAttribute(
a,o);let l=s.clone().normalize(),c=.86+.2*Math.sin(l.x*7+1.3)*Math.sin(l.y*8+.4)*Math.sin(l.z*6.4+2)+.1*Math.sin(l.x*17+l.z*13);s.multiplyScalar(c),a.
setXYZ(o,s.x,s.y,s.z)}r.computeVertexNormals(),n.da(e,r,(o,l,c)=>{let h=.72+.5*(Math.hypot(o,l,c)/t-.72);return[h,h*.985,h*.95]})}var Rg={x:76.8,z:20.1},Sp=new C,Z2=new C,Yc=new Pe,Pg=new Pe,bp=new ct,J2=new Tt(0,0,0,"YXZ"),K2=new C(1,1,1),$2=9,Zc=class{constructor(e,t,i=20,r=7){
let a=[];Object.assign(this,{n:i,l:r,p:new Float32Array((i+1)*r*3),q:new Float32Array((i+1)*r*3)});for(let o=0;o<i;o++)for(let l=0;l<r;l++){let c=o*r+
l,h=o*r+(l+1)%r;a.push(c,c+r,h,h,c+r,h+r)}let s=new Be;s.setAttribute("position",new lt(this.p,3)),s.setAttribute("normal",new lt(this.q,3)),s.setIndex(
a),this.m=new xe(s,t),Object.assign(this.m,{frustumCulled:!1,castShadow:!0,receiveShadow:!0}),e.add(this.m)}tendi(e,t,i,r,a,s){let{n:o,l,p:c,q:h}=this,
u=t.x-e.x,d=t.z-e.z,p=Math.hypot(u,d)||1,m=-d/p,g=u/p,f=0;for(let v=0;v<=o;v++){let x=v/o,y=Math.sin(Math.PI*x),M=i*(1-.35*y)+a*y*Math.sin(s*95),b=e.x+
u*x+m*M,_=e.z+d*x+g*M,S=fe(e.y,t.y,x)+a*.5*y*Math.cos(s*83);for(let T=0;T<l;T++){let D=T/l*an,O=Math.cos(D),B=Math.sin(D);c[f]=b+m*O*r,h[f++]=m*O,c[f]=
S+B*r,h[f++]=B,c[f]=_+g*O*r,h[f++]=g*O}}this.m.geometry.attributes.position.needsUpdate=this.m.geometry.attributes.normal.needsUpdate=!0}};function Q2(){
let n=new ze,e=X("#ffcf5e"),t=X("#20407f");return n.da(K(0,0,0),new Wt([[.01,0],[.08,.3],[.27,.95],[.22,1.35]].map(i=>new ae(...i)),18).scale(1,1,.5),
e,{ao:.75,su:1.1}),n.da(K(0,.72,.135),new _t(.05,10),[.05,.04,.06]),n.tornio(null,[[.2,1.25],[.26,1.3],[.36,2.5],[.4,2.55]],24,X("#1c1c2a")),n.tornio(
null,[[.42,2.55],[.45,2.6],[.45,2.74],[.42,2.8]],24,e),n.tornio(null,[[.42,2.8],[.5,3.4],[.52,5],[.47,6.6],[.3,7.05],[0,7.1]],26,(i,r,a)=>{let s=.8+.5*
Math.abs(Math.sin(r*3.1+Math.atan2(a,i)*2+Math.sin(r*7)*.7));return t.map(o=>o*s)}),n.tornio(null,[[.525,4.7],[.545,4.74],[.545,4.9],[.525,4.94]],26,e),
n.geo()}function eM(n,e){let t=X("#7a4dd8"),i=X("#ffd23f"),r=X("#d9b483"),a=e*.72;n.da(null,new Wt([[e*.42,0],[e*.97,0],[e,.03],[e,a-.03],[e*.97,a],[e*
.52,a],[e*.5,a-.02],[e*.42,a-.02],[e*.42,0]].map(s=>new ae(...s)),36),(s,o,l)=>{let c=Math.hypot(s,l)/e,h=Math.atan2(l,s);return c<.51?r:c>.96&&Math.sin(
h*8)>.55?i:o>a*.9&&Math.sin(c*60+h)>.5?t.map(u=>u*.8):t},{ao:.7,su:1.05}),n.da(K(e*.86,.02,e*.62,-.5),new ht(e*.7,a-.05,.03).translate(0,a/2-.025,0),i,
{ao:.8})}function tM(){let n=new ze,{r:e,h:t}=Lr,i=X("#2bb3a6"),r=X("#fff4dc");return n.tornio(null,[[0,.01],[e-.08,.01],[e,.1],[e,.3],[e,.31],[e,t*.56],
[e,t*.56+.01],[e,t*.7],[e,t*.7+.01],[e,t-.22],[e,t-.21],[e,t-.06],[e-.03,t],[e-.1,t-.04],[e-.1,.2],[0,.2]],34,(a,s,o)=>Math.hypot(a,o)<e-.06?i.map(l=>l*
.5):s<.305||s>t-.215||s>t*.56+.005&&s<t*.7+.005?r:i,{ao:.75}),n.geo()}function Ig(n){let{S:e}=n,t=n.mat.lucido,i=(q,L=t,j=!0)=>{let ee=new xe(q,L);return ee.
castShadow=j,ee.receiveShadow=!0,e.add(ee),ee},r=new Mt,{spesso:a,mezza:s}=ye,o=Wn.x1-Wn.x0,l=-ye.perno,c=(q,L)=>{let j=new xe(q,L);return j.castShadow=
j.receiveShadow=!0,j.frustumCulled=!1,r.add(j),j};c(zo(o,s*2,a,()=>a,2),new we({map:Oc(10,["#ffdf8a","#45290f","#f3b94a"],1024,392,{frecce:0}),roughness:.6,
envMapIntensity:.7})).position.x=l+o/2;let h=new ze;for(let q of[l+.16,l+o-.16])h.box(K(q,-.006,0),.34,a+.013,s*2+.02,kt,{ao:.7});h.cil(K(0,a,0),.34,.3,
.05,24,kt),h.cil(K(0,a+.05,0),.15,.13,.035,14,Dn),c(h.geo(),n.mat.cromo);let u=new ze;u.cil(K(nr.d,a,nr.v),.16,.16,.3,14,kt),u.cil(K(nr.d,a,nr.v),.24,
.2,.08,14,kt,{y0:.3});let d=c(u.geo(),t);r.position.set(bo.x,Wn.y,bo.z),e.add(r);let p=new we({color:"#e5342f",roughness:.5}),m=[new Zc(e,p),new Zc(e,
p)],g=i(kn(Array.from({length:12},(q,L)=>{let j=L/12*an,ee=.5+.1*Math.sin(j*2+1)+.05*Math.sin(j*3);return[Math.cos(j)*ee*1.25,.03*Math.sin(j*2),Math.sin(
j)*ee]}),.07,40,7,!0),p),f=new ze,v=new ze;jc(f,v,null,X("#ff5a4d"));let x=new Mt;for(let[q,L]of[[f.geo(),t],[v.geo(),n.mat.cromo]]){let j=new xe(q,L);
j.castShadow=!0,x.add(j)}e.add(x);let y=new Cr(e,new je({color:"#0c1458",transparent:!0,opacity:0,depthWrite:!1}),{spesso:0,alza:.03,giri:3,quota:_p,quotaFissa:!0}),
M=new Cr(e,n.mInchiostro,{spesso:.05,alza:.035,quota:_p,quotaFissa:!0}),b=new Cr(e,new je({color:"#2743c8",transparent:!0,opacity:0,depthWrite:!1}),{onde:0,spesso:.01,
foro:.88,giri:1,alza:.04,ordine:2,quota:_p}),_=i(Q2());_.visible=!1;let S=[0,1,2].map(()=>{let q=i(new At(.17,12,9).scale(1,1.25,1),n.mInchiostro);return q.
visible=!1,q}),T=[0,1,2].map(()=>{let q=new xe(new yr(.86,1,48).rotateX(-Math.PI/2),new je({color:"#8fb0ff",transparent:!0,opacity:0,depthWrite:!1}));
return q.renderOrder=3,e.add(q),{m:q,t:9}}),D=new ze;qc(D,null,.62,3);let O=i(D.geo(),new we({vertexColors:!0,roughness:.95}));O.visible=!1,Object.assign(
O.userData,{x:null,bagna:0});let B=ws.map((q,L)=>{let j=new ze,ee=q.r;return q.tipo==="eraser"?Xc(j,null,ee*1.95,ee*1.6,ee*.95,X(L?"#fff8f0":"#ffb4bd"),
[X("#7a4dd8"),X("#fffaf0"),X("#ffd23f")]):q.tipo==="sharpener"?Wc(j,j,null,ee*1.95,ee*1.5,X("#21a99c")):eM(j,ee),i(j.geo())}),U=new xe(tM(),new we({vertexColors:!0,
roughness:.28,side:Ot}));U.castShadow=U.receiveShadow=!0,U.matrixAutoUpdate=!1,e.add(U);let F=new ze,V=new ze;Hc(F,null,Zt*2,Ur,[1,1,1],!1,V);let H=new Mn(
F.geo(),t,Cs),k=new Mn(V.geo(),n.mat.opaco,Cs);["#e5342f","#2f6fe0","#ffc531","#2fae66","#ff7a2f","#8a4fd8","#22b8cf","#ff6fa3","#f3efe6"].forEach((q,L)=>H.
setColorAt(L,new _e(q)));for(let q of[H,k])q.castShadow=q.receiveShadow=!0,q.frustumCulled=!1,e.add(q);n.mosse={gira:r,gancio:d,fili:m,anello:g,pB:x,orlo:y,
macchia:M,avviso:b,penna:_,gocce:S,onde:T,palla:O,mobili:B,vaso:U,corpi:H,punte:k}}function _p(n,e){return Math.max(-.36,$n(n,e))}function Lo(n,e,t,i=1){
let r=n.mosse.onde.reduce((a,s)=>s.t>a.t?s:a);Object.assign(r,{t:0,x:e,z:t,forza:i})}function nM(n,e,t,i){let r=n.mosse,a=e.scatto,s=lg(a);r.gira.rotation.
set(0,-s.gira,s.alza),r.gira.updateMatrixWorld();let o=Sp.set(Xn.x,Xn.y+.28,Xn.z),l=Z2.set(nr.d,ye.spesso+.18,nr.v).applyMatrix4(r.gira.matrixWorld),c=Ce(
Math.hypot(l.x-o.x,l.z-o.z)/6,0,1),h=a>=To.colpo,u=e.pizzico?.3*Math.exp(-e.pizzico.eta*5):a!=null?.05:0;if(r.fili.forEach((p,m)=>{p.m.visible=!h,h||p.
tendi(o,l,m?-.17:.17,fe(.1,.066,c),u,t+m*.4)}),r.anello.visible=h,r.gancio.visible=!h,h){let p=Ce((a-To.colpo)/.75,0,1),m=Xn.y*(1-p)+.06+9*p*(1-p);r.anello.
position.set(fe(Xn.x,Rg.x,p),m,fe(Xn.z,Rg.z,p)),r.anello.rotation.set((1-p)*11,.6+p*4,(1-p)*5)}let d=Ce((a??0)/.58,0,1);if(r.pB.position.set(Ms.x-2.1*
d,4.2*d*(1-d)+.2*d,Ms.z+2.5*d),r.pB.rotation.set(d*(an+1.35),0,d*(an+.4)),a!=null&&a<1&&!(r.fatto>=1)&&(r.fatto=1,i.schizzi(Ms.x,.5,Ms.z,10,"#ffe9c4",
3,4)),!(!(a>=To.colpo)||r.fatto>=2)&&(r.fatto=2,!(a>1.5))){i.schizzi(Wn.x1-.2,ye.alto+.1,ye.z+1,16,"#ffe9c4",4,3.4,1.2),i.schizzi(Wn.x1-.2,ye.alto+.1,
ye.z-1,8,"#ff9aa0",4,3);for(let p=0;p<8;p++){let m=p%2?1:-1;i.nuvola(Wn.x1-1+(p>>1)*.4,.5,ye.z+m*(ye.largo+.1),(p-4)*.2,m*2.2,.2,.6)}for(let p=0;p<3;p++)
Lo(n,zn.x-1.5+p*1.4,zn.z+(p%2?-.6:.5),1+p*.15)}}function iM(n,e,t,i){let r=n.mosse,a=e.inchiostro;if(!a){r.penna.visible=r.gocce[0].visible=r.gocce[1].
visible=r.gocce[2].visible=!1,r.orlo.via(),r.macchia.via(),r.avviso.via();return}let s=a.eta,o=$n(a.x,a.z),l=me(s/.6),c=me((s-2.7)/.7),h=[1.35,1.7,2.1];
if(r.penna.visible=s<3.5,r.penna.visible){let p=s>.6&&s<2.5?Math.sin(t*31)*.025:0,m=1.15+8*(1-l)+10*c+p;r.penna.position.set(a.x+(1-l)*3+c*4,o+m,a.z-(1-
l)*5-c*6),r.penna.rotation.set(-.72,0,-.42+p)}r.gocce.forEach((p,m)=>{let g=(s-h[m]+.4)/.4,f=Ce((s-h[m])/.22,0,1);p.visible=g>0&&f<1,p.visible&&(p.position.
set(a.x+(m-1)*.22*f,o+fe(1.02,.1,f*f),a.z+m%2*.16*f),p.scale.setScalar(me(Ce(g,0,1))*(.8+m*.16)))});// RC21: Hg.quadro creates a new ink view every frame; the cursor belongs
// to the event state, not the ephemeral view. Emit once per droplet, even
// after duplicate snapshots or a temporarily absent view. Skip expired bursts.
for(let p=0;p<3;p++)if(s>h[p]+.22&&!(e.viste>p)){e.viste=p+1;if(s<h[p]+.6){
i.schizzi(a.x,o+.1,a.z,8,"#2f4fe0",3,2.6);e.inkBursts=(e.inkBursts||0)+1}}let u=a.rx*(.35+.65*a.livello)*(a.livello>.01?1:0),d=(a.rz+.1)*a.livello;if(r.
macchia.stendi(a,u,d,.5+.5*a.livello),r.orlo.stendi(a,u?u+.1:0,d+.1),r.orlo.m.material.opacity=.55*me(a.livello*3),s<2){let p=.9+.1*Math.sin(t*11);r.avviso.
stendi(a,a.rx*p,(a.rz+.1)*p),r.avviso.m.material.opacity=.8*me(s/.25)}else r.avviso.via()}function rM(n,e,t){let i=n.mosse.palla,r=i.userData,a=e.palla;
if(i.visible=!!a&&a.eta>a.avviso-.75,!i.visible){Object.assign(r,{x:null,bagna:0,tuffa:!1});return}let s=Ce((a.avviso-a.eta)/.75,0,1),o=.6,l=a.x-a.dx*
s*2.6,c=a.z-a.dz*s*2.6,h=l-r.x,u=c-r.z,d=r.x==null?0:Math.hypot(h,u);d>1e-4&&d<1.5&&i.quaternion.premultiply(bp.setFromAxisAngle(Sp.set(u/d,0,-h/d),d/
o)),r.x=l,r.z=c;let p=Dc(l,c,-.3);r.bagna=Ce(r.bagna+(p?.06:-.2),0,1),p&&!r.tuffa&&(r.tuffa=!0,Lo(n,l,c,.8),t.schizzi(l,.2,c,16,"#2f4fe0",3,5)),i.position.
set(l,$n(l,c)+o+a.salto+3.5*s*(2-s)-1.1*r.bagna,c),i.scale.setScalar(1-me(a.fuori))}function zg(n,e,t,i,r){let a=n.mosse;nM(n,e,i,r),iM(n,e,i,r),rM(n,
e,r);for(let c of a.onde){c.t+=t;let h=c.t/1.1;if(c.m.visible=h<1,!c.m.visible)continue;let u=(.3+1.9*Math.sqrt(h))*c.forza;c.m.position.set(c.x,.11,c.
z),c.m.scale.set(u,1,u),c.m.material.opacity=.6*(1-h)**1.5}a.mobili.forEach((c,h)=>{let u=e.mobili[h];c.visible=!!u,u&&(c.position.set(u.x,$n(u.x,u.z),
u.z),c.rotation.y=-u.a)});let s=yp(e.crollo),o=Gc(s,0,0,0),l=Nr.verso;a.vaso.matrix.makeRotationY(-l).multiply(Yc.makeRotationZ(-s.piega)).multiply(Pg.
makeRotationY(l+s.rotola*.87)),a.vaso.matrix.setPosition(o.x,o.y,o.z);for(let c of e.matite)bp.setFromEuler(J2.set(0,-c.a,c.p)),Yc.compose(Sp.set(c.x,
c.y,c.z),bp,K2).multiply(Pg.makeRotationX(c.giro)),a.corpi.setMatrixAt(c.i,Yc),a.punte.setMatrixAt(c.i,Yc);a.corpi.instanceMatrix.needsUpdate=a.punte.
instanceMatrix.needsUpdate=!0,e.crollo>=Nr.crolla&&!a.crollato&&(a.crollato=!0,e.crollo<1.4&&r.schizzi(o.x+2,.3,o.z+.8,14,"#fff4dc",3,3))}function Lg(n){
let e=n.mosse;Object.assign(e,{fatto:0,crollato:!1});for(let t of e.onde)t.t=$2;e.palla.userData.x=null}var Dg=X("#a8703d"),Jc=X("#5b3520"),Do=X("#1c1c26"),ar=X("#fffaf0"),yi=(n,e=0)=>K(n.x,e,n.z,-(n.a||0)),sM=()=>{let n=new ze,e=.055,t=[[.2,.03],[-.3,.03],
[-.42,-.05],[-.3,-.13],[.32,-.13],[.47,.01],[.32,.16],[-.36,.16],[-.52,.02],[-.4,-.2],[-.05,-.21]].map(([i,r],a)=>[i,e+(a>7?.05:a<2?.02:0),r]);return n.
da(null,kn(t,e,34,5),[1,1,1],{ao:.72,su:1.12}),n.geo()},Ug=n=>{let e=new ze,t=40,i=[X("#c98f52"),X("#f2cf98"),X("#ffe3b4"),n],r=[.05,.2,.29,.37],a=[.2,
.11,.05,.02],s=(o,l)=>{let c=o/t*an*1.22,h=r[l]*(l>1?1+.05*Math.abs(Math.sin(c*9)):1);return[Math.cos(c)*h,.012+a[l]+c*.014,Math.sin(c)*h]};for(let o=0;o<
t;o++)for(let l=0;l<3;l++){let c=Math.sin(o/t*an*1.22*9)>0?.9:1.05,h=i[l].map(v=>v*c),u=i[l+1].map(v=>v*c),d=s(o,l),p=s(o+1,l),m=s(o+1,l+1),g=s(o,l+1),
f=l===2?n:u;e.tri(d,p,m,h,h,f),e.tri(d,m,g,h,f,f)}return e.geo()},oM={graffetta:sM,puntina:()=>{let n=new ze;return n.tornio(null,[[0,0],[.05,.02],[.05,
.07],[.17,.09],[.18,.12],[.1,.16],[.09,.25],[.15,.28],[.155,.31],[.12,.33],[0,.335]],14,(e,t)=>t<.08?[.8,.84,.9]:[1,1,1],{ao:.8,su:1.1}),n.geo()},molletta:()=>{
let n=new ze;n.prisma(K(0,0,0,Math.PI/2),[[-.17,0],[.17,0],[.05,.24],[-.05,.24]],.5,[1,1,1],{ao:.7});for(let e of[1,-1])n.da(K(0,.03,e*.16),kn([[-.12,
.01,0],[-.13,.02,e*.2],[-.07,.03,e*.36],[.07,.03,e*.36],[.13,.02,e*.2],[.12,.01,0]],.022,16,5),[1.9,2,2.1]);return n.geo()},gommina:()=>{let n=new ze;
return n.da(K(-.09,0,0),vt(.3,.3,.19,.07,.04,2),[1,1,1],{ao:.75}),n.da(K(.13,0,0),vt(.2,.29,.185,.06,.04,2),[1.25,1.25,1.25],{ao:.8}),n.geo()},trucioloRosso:()=>Ug(
X("#e0353a")),trucioloBlu:()=>Ug(X("#2f6fe0"))};function Fg(n){n.mat.cromo.envMapIntensity=1.1,n.mat.cromo.roughness=.22,n.sera=[],n.legno=pg();let e={
W:n,S:n.S,FO:n.FO,FL:n.FL,FC:n.FC,FN:n.FN,metti:n.metti};dt(61),lM(e),cM(e),hM(e),uM(e),dM(e),pM(e),fM(e),mM(e),gM(e),vM(e),yM(e),MM(e),_M(e),Ig(n),as(
n,Bc().pezzi,oM,new we({vertexColors:!0,roughness:.3,side:Ot}),"#ffe9c4")}function Ng({p:n,n:e,uv:t,c:i,ix:r},a,s,o){let l=n.length/3,c=new hi(new zt(
Ii(a,o).map(([f,v])=>new ae(f,-v)))).rotateX(-Math.PI/2),h=c.attributes.position,u=c.index.array,d=0;for(let f=0;f<h.count;f++)n.push(h.getX(f),0,h.getZ(
f)),e.push(0,1,0),t.push(h.getX(f)/14,-h.getZ(f)/14),i.push(1,1,1);for(let f of u)r.push(l+f);let p=n.length/3;for(let f=0;f<h.count;f++)n.push(h.getX(
f),-s,h.getZ(f)),e.push(0,-1,0),t.push(0,0),i.push(.05,.05,.05);for(let f=0;f<u.length;f+=3)r.push(p+u[f],p+u[f+2],p+u[f+1]);let m=[0,1,2,3,4].map(f=>{
let v=f/4*Math.PI/2;return[o-o*Math.sin(v),o*Math.cos(v)-o,1.3-.16*f,v]}).concat([[0,-s*.4,.62,1.57],[0,-s+.1,.42,1.57],[.12,-s,.2,2.4],[s,-s,.06,3.1]]),
g=m.map(([f])=>Ii(a,f));a.forEach((f,v)=>{let x=(v+1)%a.length,y=a[x],M=Math.hypot(y[0]-f[0],y[1]-f[1]),b=(y[1]-f[1])/M,_=-(y[0]-f[0])/M,S=n.length/3;
m.forEach(([,T,D,O],B)=>{for(let[U,F]of[[g[B][v],d],[g[B][x],d+M]])n.push(U[0],T,U[1]),e.push(b*Math.sin(O),Math.cos(O),_*Math.sin(O)),t.push(F/14,B*.012+
.3),i.push(D,D,D)});for(let T=0;T<m.length-1;T++){let D=S+T*2;r.push(D,D+1,D+3,D,D+3,D+2)}d+=M})}var Tp=.36;function lM({W:n,metti:e}){let t={p:[],n:[],
uv:[],c:[],ix:[]};Ng(t,vs,1.25,.14);for(let o of xs)Ng(t,Ii(o.bordo,Tp),.3,.05);let i=new Be;for(let[o,l,c]of[["position",t.p,3],["normal",t.n,3],["uv",
t.uv,2],["color",t.c,3]])i.setAttribute(o,new Te(l,c));i.setIndex(t.ix);let r=new we({map:n.legno,vertexColors:!0,roughness:.58,envMapIntensity:.8}),a=vp,
s={velo:{value:fg()},vk:{value:new gt(a.x0,a.z0,1/(a.x1-a.x0),1/(a.z1-a.z0))}};r.onBeforeCompile=o=>{Object.assign(o.uniforms,s),o.vertexShader=`varyi\
ng vec3 vP;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vP=position;`),o.fragmentShader=`varying vec3 vP;uniform sampler2D velo;uniform vec4 vk;
`+o.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
  if(vP.y>-.2){vec2 q=(vP.xz-vk.xy)*vk.zw;vec4 v=texture2D(velo,vec2(q.x,1.-q.y));vec3 c=pow(v.rgb/max(v.a,.004),vec3(2.2));
  diffuseColor.rgb=mix(diffuseColor.rgb,c,v.a);}`)},e(i,r)}var Og=(n,e)=>{for(let t=1;t<e.length;t++){let[i,r,a]=e[t-1],[s,o,l]=e[t];i.forEach((c,h)=>{
let u=(h+1)%i.length;n.quad([s[u][0],o,s[u][1]],[s[h][0],o,s[h][1]],[c[0],r,c[1]],[i[u][0],r,i[u][1]],l,a)})}};function cM({FO:n,FL:e,FC:t}){let i=Ii(
vs,1.3),r=Jc.map(c=>c*.7);Og(n,[[i,-1.25,r],[i,-3,Jc.map(c=>c*.35)]]);for(let[c,h]of[[21,-7.4],[21,55.4],[60,55.4],[94.3,-7.4],[94.3,55.4]])n.box(K(c,
Ft,h),1.5,-Ft-1.25,1.5,Jc,{ao:.35,su:.8});let a=(c,h,u,d)=>{n.da(Me(c,0,-.02,0,0,Math.PI/2),vt(h,u,.42,.2,.08),Dg.map(p=>p*d),{ao:.8}),t.da(Me(c,0,.2,
.62),new Ve(.1,.1,2.6,10).rotateZ(Math.PI/2),kt);for(let p of[-1,1])t.da(Me(c,p*1.1,.2,.45),new Ve(.08,.08,.4,8).rotateX(Math.PI/2),kt)};n.box(K(86,Ft+
.4,42),11.6,-Ft-1.65,28,Jc,{ao:.35,su:.9});for(let c=0;c<3;c++)a(K(86,-4.7-c*3.75,56.02),10.9,3.4,.92-c*.16);let s=X("#2ba8a2"),o=s.map(c=>c*1.35),l=s.
map(c=>c*.42);for(let c of xs){Og(e,[[Ii(c.bordo,Tp),-.03,l],[Ii(c.bordo,Tp-.04),0,o],[Ii(c.bordo,.12),0,o],[Ii(c.bordo,.03),-.04,o],[c.bordo,-.13,s],
[c.bordo,-.62,s.map(h=>h*.62)],[Ii(c.bordo,.3),-.74,l]]),n.da(K(c.x,-3.3,c.z),vt(c.l-1.5,c.w-1.5,2.75,.3,.06),Dg,{ao:.3,su:.62}),a(K(c.x,-2,c.z+c.w/2-
.74),c.l-2.3,2,1.02);for(let h of[-1,1])for(let u of[-1,1]){let d=K(c.x+h*(c.l/2-.85),Ft,c.z+u*(c.w/2-.85),0,u*.045,-h*.045);e.cil(d,.3,.42,-Ft-.7,14,
s,{ao:.3,su:.8}),n.cil(d,.5,.46,.5,14,Do),t.cil(d,.47,.47,.2,14,kt,{y0:-Ft-1.6})}}}function hM({W:n,S:e,FO:t,FL:i,FC:r,metti:a}){let s=yg();s.repeat.set(
16,13);let o=a(new tt(330,260).rotateX(-Math.PI/2),new we({map:s,roughness:.8}),{ombra:!1});o.position.set(48,Ft,20),n.pavimento=o.material;let l=a(new Ve(
12.5,12.7,.3,60).translate(0,.15,0),[new we({color:"#8d3f2a",roughness:1}),new we({map:Mg(),roughness:1}),new we({color:"#8d3f2a"})],{ombra:!1});l.position.
set(18.5,Ft,15.5),l.rotation.y=.5;let c=new ze,h=X("#ee9a48"),u=X("#b55c24"),d=X("#fff0da"),p=Pi(3.1,1.75,2.6,34,18),m=p.attributes.position;for(let x=0;x<
m.count;x++){let y=m.getX(x),M=m.getZ(x),b=.34*Math.exp(-((y-.5)**2+(M-.7)**2)*1.3);m.setY(x,Math.max(-.9,m.getY(x))*(1-b))}p.computeVertexNormals(),c.
da(K(0,.95,0),p,(x,y,M)=>{let b=Math.atan2(M-.5,x-.3),_=Math.hypot(x,M*1.15);return y>-.2&&_>.9&&Math.sin(b*11+_*.8)>.42?u:h},{ao:.6,su:1.05});let g=K(
1.5,1.42,1.75,-.55);for(let x of[-.55,.5])c.da(Me(g,x,-1.1,.85,-.1),Pi(.42,.3,.75,12,8),d);c.da(g,Pi(1.12,.95,1,18,12),(x,y,M)=>M>.45&&y<.1?d:y>.5&&Math.
abs(Math.sin(x*6))>.75?u:h,{ao:.75});for(let x of[-1,1])c.da(Me(g,x*.66,.82,-.1,x*.3,-.15,-x*.3),new Zn(.42,.72,4),h),c.da(Me(g,x*.66,.8,.06,x*.3,-.15,
-x*.3),new Zn(.25,.5,4),Vc),c.da(Me(g,x*.42,.06,.92,x*.35),new Lt(.17,.035,5,10,Math.PI).rotateZ(Math.PI),Do);c.da(Me(g,0,-.12,1.02),Pi(.12,.09,.08,8,
6),Vc),c.da(null,kn([[-2.9,.6,-.3],[-3.2,.55,1],[-2.6,.5,2.3],[-1.2,.5,3],[.3,.5,3.25]],.44,24,9),x=>Math.sin(x*5.2)>.4?u:x>-.1?d:h,{ao:.75}),c.da(K(.3,
.5,3.25),Pi(.5,.44,.44,10,8),d);let f=n.gatto=new xe(c.geo(),new we({vertexColors:!0,roughness:.95}));f.position.set(18.6,Ft+.3,13.4),f.rotation.y=.5,
f.scale.setScalar(1.15),f.castShadow=f.receiveShadow=!0,e.add(f);let v=K(17.5,Ft,37.5);r.da(v,new Ve(2.6,2,4.8,26,5,!0).translate(0,2.4,0),Io),r.da(Me(
v,0,4.8,0),new Lt(2.6,.13,8,30).rotateX(Math.PI/2),Dn);for(let[x,y,M,b]of[[17.4,Ft+4.4,37.5,1.3],[12.6,Ft+.7,41,.8],[6.2,Ft+.7,25.5,.75],[2.4,Ft+.7,31,
.8]])qc(t,K(x,y,M,x,M),b)}function uM({W:n,metti:e,FC:t,FO:i}){["#37dbca","#ff7160"].forEach((o,l)=>{let c=up[l];e(zo(c.l,c.w,.17,u=>Lc(c,u)),new we({
map:Oc(10,["#ffd84f","#45290f","#ffbe32"],1024,330,{capi:o}),roughness:.5})).position.set(c.x,0,c.z)});let r=hp,a=n.legno.clone();a.repeat.set(r.w/14,
r.l/14),a.offset.set(.1,.005),a.needsUpdate=!0;let s=e(zo(r.w,r.l,.46,o=>Lc(r,o),32),new we({map:a,color:new _e(1.42,1.3,1.12),roughness:.5}));s.position.
set(r.x,0,r.z),s.rotation.y=-Math.PI/2;for(let o of[-1,1]){let l=K(r.x,r.h,r.z+o*(r.w/2-1.5));t.box(l,r.l-.1,.016,1.1,X("#6fb9c6")),t.box(l,r.l+.05,.3,
.9,X("#4a7f92"),{y0:-.31});for(let c of[-1.2,1.2])for(let h of[-.3,.3])t.cil(Me(l,c,.012,h),.13,.12,.02,12,kt);i.box(K(r.x+o*(r.l/2-.16),r.h,r.z),.07,
.006,r.w-4.4,ar)}}function dM({FO:n,FL:e,FC:t}){let{salita:i,sede:r,alto:a,largo:s}=ye,o=Wn.y,l=X("#ef5f68"),c=X("#3d6bd0"),h=Math.atan(a/i);for(let[u,
d]of[[ye.x0,0],[ye.x1,Math.PI]]){let p=K(u,0,ye.z,d);n.prisma(p,[[0,0],[i,0],[i,a-.03],[i-.05,a-.012],[.02,.012]],s*2,l,{fianco:l.map(m=>m*.8),ao:.82}),
n.prisma(p,[[i,0],[i+r-.06,0],[i+r,.06],[i+r,o-.05],[i+r-.05,o],[i,o]],s*2,c,{fianco:c.map(m=>m*.8),ao:.6});for(let m=0;m<4;m++){let g=.45+m*.46;n.box(
Me(p,g,a*g/i+.001,0,0,0,h),.09,.004,s*2-.7,l.map(f=>f*.55))}for(let m of[-1,1])n.box(Me(p,i/2,a/2+.002,m*(s-.11),0,0,h),i/Math.cos(h)-.16,.005,.09,X("\
#ffc9c4"))}jc(e,t,K(Xn.x,Xn.y,Xn.z),X("#ffd23f"))}function pM({W:n,FL:e,FC:t,metti:i}){let s=[],o=[],l=zn;for(let H=0;H<=9;H++)for(let k=0;k<84;k++){let q=k/
84*an,L=1-(1-H/9)**2,j=va(q)*L;s.push(l.x+Math.cos(q)*j,.012+.07*Math.sqrt(Math.max(0,1-L**14)),l.z+Math.sin(q)*j)}for(let H=0;H<9;H++)for(let k=0;k<84;k++){
let q=H*84+k,L=H*84+(k+1)%84;o.push(q,L,q+84,L,L+84,q+84)}let c=ga(tr,tr.l/2-.1,0),h=ga(tr,tr.l/2+1.7,.1),u=2.05,d=va(u)-.55,p=30,m={x:l.x+Math.cos(u)*
d,z:l.z+Math.sin(u)*d},g=s.length/3;for(let H=0;H<=p;H++){let k=H/p,q=1-k,L=c.x*q*q+2*h.x*q*k+m.x*k*k,j=c.z*q*q+2*h.z*q*k+m.z*k*k,ee=2*q*(h.x-c.x)+2*k*
(m.x-h.x),Q=2*q*(h.z-c.z)+2*k*(m.z-h.z),W=Math.hypot(ee,Q),te=.4+.22*k*k+.06*Math.sin(k*13)+1.5*me((k-.62)/.38)**2;for(let[de,he]of[[-1,.012],[-.6,.06],
[0,.075],[.6,.06],[1,.012]])s.push(L-Q/W*te*de,he,j+ee/W*te*de);if(H)for(let de=0;de<4;de++){let he=g+(H-1)*5+de;o.push(he,he+1,he+5,he+1,he+6,he+5)}}
let f=new Be;f.setAttribute("position",new Te(s,3)),f.setIndex(o),f.computeVertexNormals();let v=n.mInchiostro=new hn({color:"#1a2fae",roughness:.12,clearcoat:1,
clearcoatRoughness:.04,envMapIntensity:1.1,side:Ot,emissive:"#101c7a",emissiveIntensity:.35});n.onde={value:0},v.onBeforeCompile=H=>{H.uniforms.ora=n.
onde,H.vertexShader=`varying vec3 vP;
`+H.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vP=(modelMatrix*vec4(position,1.)).xyz;`),H.fragmentShader=`varying vec3 vP;uniform float ora;
`+H.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
  {vec2 q=vP.xz;float s=sin(q.x*.8+sin(q.y*.7+ora*.25)*1.6)*cos(q.y*1.05-sin(q.x*.6-ora*.2)*1.4);
  diffuseColor.rgb*=mix(.5,1.35,smoothstep(-.8,.9,s));}`).replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
  {vec2 q=vP.xz;vec2 d=vec2(cos(q.x*1.7+ora*1.1+sin(q.y*1.3-ora*.6)*1.4),cos(q.y*2.1-ora*.9+sin(q.x*1.1+ora*.5)*1.6))*.05;
  normal=normalize(normal+(viewMatrix*vec4(d.x,0.,d.y,0.)).xyz);nonPerturbedNormal=normal;}`)},i(f,v,{ombra:!1}).renderOrder=1;let x=tr.r,y=X("#f7ecd6"),
M=X("#2a4cc4"),b=[.02,.04,.3],_=Me(yi(tr),0,x*.99,0,0,.5,-Math.PI/2),S=H=>x*(1-.28*Math.abs(H+.1)**2.4),T=(...H)=>H.map(k=>[S(k),k]);for(let[H,k]of[[[
[0,-1.22],[.8,-1.22],[.88,-1.18],[S(-1.06),-1.06]],y],[T(-1.06,-.96,-.86),M],[T(-.86,-.7,-.5,-.3,-.1,.1,.3,.46),y],[T(.46,.54,.62),M],[[...T(.62,.7,.78),
[.82,.86],[.66,.93],[.59,1.02]],y],[[[.59,1.02],[.58,1.08],[.7,1.16],[.74,1.25],[.68,1.3],[.52,1.28]],M.map((q,L)=>fe(q,b[L],.5))],[[[.52,1.28],[.47,1.1],
[.48,.9],[0,.55]],b]])e.tornio(_,H,44,k);let D=new zt;D.moveTo(0,.52),D.bezierCurveTo(.1,.24,.34,.08,.34,-.18),D.bezierCurveTo(.34,-.6,-.34,-.6,-.34,-.18),
D.bezierCurveTo(-.34,.08,-.1,.24,0,.52);let O=D.getPoints(14),B=Me(_,0,-.14,0,-Math.PI/2+.5),U=(H,k)=>{let[q,L]=[O[k%O.length].x*H,(O[k%O.length].y+.12)*
H-.12];return e.v3(B,[q,L,Math.sqrt(S(L-.14)**2-q*q)+.012])};for(let H=0;H<4;H++)for(let k=0;k<O.length;k++)e.quad(U((H+1)/4,k+1),U((H+1)/4,k),U(H/4,k),
U(H/4,k+1),M);let F=pp,V=K(F.x,0,F.z);t.da(V,new Ve(F.r,F.r,F.h-.08,44,1,!0).translate(0,F.h/2-.04,0),(H,k,q)=>kt.map(L=>L*(.72+.42*(Math.sin(Math.atan2(
q,H)*22)>0)))),t.tornio(V,[[F.r,F.h-.08],[F.r-.09,F.h],[F.r-.3,F.h],[F.r-.36,F.h-.05],[0,F.h-.05]],44,kt,{ao:.9})}var Bg=(n,e,t)=>{let i=new hi(Od(n,e,
t),5).rotateX(-Math.PI/2),r=i.attributes.position,a=i.attributes.uv;for(let s=0;s<r.count;s++)a.setXY(s,r.getX(s)/n+.5,.5-r.getZ(s)/e);return i};function fM({
W:n,FO:e,FC:t,metti:i}){for(let[u,d,p,m,g]of[[Ir,mg(Ir.l,Ir.w),.6,.92,.012],[zr,gg(zr.l,zr.w),.05,.95,.01]]){let f=i(Bg(u.l,u.w,p),new we({map:d,roughness:m}),
{ombra:!1});f.position.set(u.x,g,u.z),f.rotation.y=-u.a}let r=dg,a=.52,s=X("#fff8ea"),o=X("#262a44");for(let u=0;u<3;u++)for(let d=0;d<10;d++){let p=(u-
1)*a,m=(d-4.5)*a,g=Math.cos(r.a),f=Math.sin(r.a),v=(y,M)=>[r.x+y*g-M*f,.014,r.z+y*f+M*g],x=a/2;e.quad(v(p-x,m+x),v(p+x,m+x),v(p+x,m-x),v(p-x,m-x),(u+d)%
2?s:o)}let l=wo,c=yi(l);e.da(Me(c,.05,0,0),vt(l.l+.24,l.w+.24,.09,.3,.02),X("#1f8b93"),{ao:.7}),e.da(Me(c,.12,.06,0),vt(l.l-.1,l.w-.1,l.h-.07,.12,.015),
ar,{ao:.72,su:1}),["#e4574c","#ffc531","#37c9b6"].forEach((u,d)=>e.box(Me(c,l.l/2+.2,.1,-2.6+d*1.25),.5,.05,1,X(u)));let h=i(Bg(l.l-.14,l.w-.14,.12),new we(
{map:xg(),roughness:.95}),{ombra:!1});h.position.set(l.x+.12*Math.cos(l.a),l.h+.002,l.z+.12*Math.sin(l.a)),h.rotation.y=-l.a;for(let u=0;u<14;u++)t.da(
Me(c,-l.l/2+.16,.17,(u-6.5)*.73),new Lt(.3,.045,6,14),Dn);for(let u of Es){let d=yi(u);e.da(Me(d,0,.024,0),new tt(u.l,u.w).rotateX(-Math.PI/2),ar);let p=(m,g,f)=>e.
da(Me(d,0,.028,m),new tt(u.l-.12,f).rotateX(-Math.PI/2),g);p(-u.w/2+.36,X("#f0555a"),.045);for(let m=-u.w/2+.62;m<u.w/2-.1;m+=.25)p(m,X("#9cc3e8"),.028)}
Eo.forEach((u,d)=>{let p=yi(u),m=X(u.c),g=u.h-.03,f=9;e.da(p,vt(u.l,u.w,g,.06,.01),m.map(y=>y*.92),{ao:.55,su:1});let v=new tt(u.l,u.w*.97,1,f).rotateX(
-Math.PI/2),x=v.attributes.position;for(let y=0;y<x.count;y++){let M=x.getZ(y)/(u.w*.97)+.5;x.setY(y,g+.012+(M>.45?.5*((M-.45)/.55)**2:0)*.55)}v.computeVertexNormals(),
i(v.applyMatrix4(p),new we({map:vg(d,u.c),roughness:.9,side:Ot}))});for(let u of cg){let d=u.l/2,p=u.w/2,m=.56,g=new zt([[-d,-p],[d,-p],[-d,p]].map(y=>new ae(
...y)));g.holes.push(new Xi([[-d+m+.1,-p+m],[-d+m+.1,p-m*2.5],[d-m*3.2,-p+m]].map(y=>new ae(...y))));let f=i(Bd(g,.07,0),new hn({color:u.c,transparent:!0,
opacity:.78,roughness:.12,clearcoat:1,depthWrite:!1}),{ombra:!1});f.position.set(u.x,.004,u.z),f.rotation.y=-u.a,f.renderOrder=1;let v=yi(u),x=X("#123\
a4a");for(let y=1;y<u.l/.2-1;y++)e.da(Me(v,-d+y*.2,.08,p-(y%5?.1:.16)),new tt(.025,y%5?.16:.28).rotateX(-Math.PI/2),x);for(let y=1;y<u.w/.2-1;y++)e.da(
Me(v,-d+(y%5?.1:.16),.08,p-y*.2),new tt(y%5?.16:.28,.025).rotateX(-Math.PI/2),x)}}function mM({FL:n,FC:e,FO:t}){let i=K(Uc.x,0,Uc.z,-zr.a),r=X("#e2474\
a");[[-1.01,3.98,0],[1.82,3.29,1]].forEach(([a,s,o])=>{let l=Math.hypot(a,s),c=Me(i,0,.03,0,Math.atan2(a,s));e.da(Me(c,0,.04,l*.5),vt(.3,l*.92,.2,.1,.04),
Dn,{ao:.7}),n.da(Me(c,0,.01,l*.36),vt(.56,l*.56,.3,.2,.08),r,{ao:.65,su:1.05}),e.cil(Me(c,0,.02,l*.7),.16,.14,.34,16,kt),o?t.da(Me(c,0,.14,l*.94,0,Math.
PI/2),new Zn(.13,.5,6),X("#f0c890")):e.da(Me(c,0,.12,l*.97,0,Math.PI/2),new Zn(.05,.5,8),Dn)}),n.cil(i,.56,.56,.42,26,r,{ao:.6}),e.cil(i,.3,.27,.52,20,
Dn),e.da(Me(i,0,.2,-.92,0,Math.PI/2),new Ve(.16,.16,.9,12),Io)}function gM({FO:n,FL:e,FC:t}){let i=yi(_s),r=_s.w/2,a=_s.h,s=_s.l/2,o=L=>1-.12*me((-L-.2)/
2.2),l=(L,j)=>{let ee=a;for(let Q=0;Q<9;Q++)ee=a*Math.sqrt(Math.max(0,1-(L/s/o(j))**2-((j-.32*me(ee/a))/r)**2));return ee},c=Pi(s,a,r,34,24),h=c.attributes.
position;for(let L=0;L<h.count;L++){let j=h.getY(L),ee=h.getZ(L);j<.06?h.setY(L,j<0?0:.06):h.setZ(L,ee+.32*me(j/a)),h.setX(L,h.getX(L)*o(h.getZ(L)))}c.
computeVertexNormals(),e.da(i,c,(L,j)=>j<.3?X("#28c0b4"):X("#eee9f7"),{ao:.6,su:1.02});let u=L=>e.da(i,kn(L,.04,24,5),X("#4a4a6a")),d=(L,j)=>u(Array.from(
{length:L+1},(ee,Q)=>{let[W,te]=j(Q/L);return[W,l(W,te)+.012,te]}));d(8,L=>[0,fe(-r*.8,-1.7,L)]),d(4,L=>[0,fe(-.5,-.05,L)]),d(12,L=>{let j=fe(-s*.9,s*
.9,L);return[j,-.05+j*j*.12]});let p=-1.1,m=Math.atan2(l(0,p+.2)-l(0,p-.2),.4),g=Me(i,0,l(0,p),p,0,-m);e.da(Me(g,0,-.12,0),vt(.5,1.25,.16,.24,.04),Do),
e.da(Me(g,0,-.14,0),new Ve(.36,.36,.26,28).rotateZ(Math.PI/2),(L,j,ee)=>Math.sin(Math.atan2(j,ee)*14)>0?X("#5c6480"):X("#2a3048")),e.da(Me(g,0,-.14,0),
new Ve(.37,.37,.07,28).rotateZ(Math.PI/2),X("#37dbca"));let{punti:f,r:v,nastro:x}=Ao,y=X("#1fb7ab"),M=X("#0f6f78"),b=X("#8ff0e2"),_=L=>[L[0],v,L[1]];n.
da(null,kn(f.map(_),v,190,8),(L,j,ee)=>{let Q=Math.sin((L-ee)*10)*Math.sin((L+ee)*10);return Q>.5?b:Q>-.2?y:M},{ao:.7});let S=(L,j,ee)=>{let[Q,W]=[f[L],
f[j]];e.da(null,kn([_(Q),_([Q[0]+(W[0]-Q[0])*ee,Q[1]+(W[1]-Q[1])*ee])],v+.09,2,10),Do)};S(0,3,1),S(f.length-1,f.length-4,1);let T=f.reduce((L,j,ee)=>Math.
hypot(j[0]-x[0],j[1]-x[1])<Math.hypot(f[L][0]-x[0],f[L][1]-x[1])?ee:L,0),D=Math.atan2(f[T+1][1]-f[T-1][1],f[T+1][0]-f[T-1][0]);i=K(x[0],0,x[1],-D);let O=X(
"#ffd23f"),B=L=>.018+(v*2+.01)*me(1-Math.abs(L)/.62),U=12,F=(L,j)=>{let ee=(L/U-.5)*1.9;return n.v3(i,[j*.78,B(ee),ee])};for(let L=0;L<U;L++)n.quad(F(
L+1,-1),F(L+1,1),F(L,1),F(L,-1),L%4===1?O.map(j=>j*.8):O);i=yi(Nc);let{l:V,w:H,h:k}=Nc;t.da(Me(i,-V*.28,.05,0),vt(V*.5,H*.84,k-.12,.06,.03),Dn,{ao:.6}),
n.box(Me(i,-V*.53,.14,0),.02,k*.42,H*.56,[.03,.03,.05]);for(let L of[-1,1])n.box(Me(i,-V*.3,k-.075,L*H*.2),.22,.012,.18,[.05,.06,.1]);e.da(Me(i,V*.2,0,
0),vt(V*.5,H,k,.16,.06),X("#2a3b63"),{ao:.6,su:1.1}),e.box(Me(i,V*-.02,k-.008,0),.12,.014,H-.12,X("#37dbca")),e.da(Me(i,V*.5,v,0),new Ve(.24,.32,.5,14).
rotateZ(-Math.PI/2),Do);let q=X("#ee3f38");e.da(null,kn(Dr.punti.slice(1).map(L=>[L[0],Dr.r,L[1]]),Dr.r,120,8,!0),(L,j)=>j>Dr.r*1.4?q.map(ee=>Math.min(
1,ee*1.25+.08)):q,{ao:.7})}function vM({FL:n,FC:e}){let t=X("#2f63dd");for(let i of fp){let r=K(zc,0,i.z),a=2.7,s=[[-.55,.62],[-.4,.7],[1.95,.2],[1.95,
.06],[-.42,.52],[-.42,-1.75],[1.9,-1.42],[1.9,-1.55],[-.4,-1.95],[-.55,-1.87]];n.prisma(r,s,a,t,{fianco:t.map(o=>o*.7),ao:.7});for(let o of[-1,1])n.da(
Me(r,1.95,.14,o*.95),new Ve(.13,.13,.8,12).rotateX(Math.PI/2),t.map(l=>l*1.3));n.box(Me(r,.75,.47,0,0,0,-.21),.16,.02,a-.5,t.map(o=>o*1.6)),e.da(r,kn(
[[1.95,.14,1.2],[1.4,.42,1.18],[-1.2,1.12,.92],[-2.6,1.4,.72],[-2.95,1.46,.3],[-2.95,1.46,-.3],[-2.6,1.4,-.72],[-1.2,1.12,-.92],[1.4,.42,-1.18],[1.95,
.14,-1.2]],.085,60,7),Dn)}}var xM=[[1,1,1,1,1,1,1,1,1,1,1,1,1,2,1],[1.5,1,1,1,1,1,1,1,1,1,1,1,1,1.5,1],[1.75,1,1,1,1,1,1,1,1,1,1,1,2.25,1],[2.25,1,1,1,
1,1,1,1,1,1,1,1.75,1,1],[1.25,1.25,1.25,6.25,1,1,1,1,1,1]];function yM({W:n,S:e,FO:t,FL:i,metti:r}){let a=gs,s=yi(a),o=(a.l-.5)/16,l=(a.w-.5)/5,c=[X("\
#f6eddc"),X("#e8623f"),X("#2f3f6e"),X("#f3b43f")];i.da(s,vt(a.l,a.w,.34,.4,.08),X("#39415f"),{ao:.5,su:1.1});let h=(m,g,f,v,x,y)=>{let M=f/2-.055,b=v/
2-.055,_=M-.13,S=b-.15,T=-.03,D=x,O=y.map(L=>L*.52),B=y.map(L=>L*1.06),U=y.map(L=>L*.93),F=(L,j,ee)=>m.v3(g,[L,j,ee]),V=[[-M,0,b],[M,0,b],[M,0,-b],[-M,
0,-b]].map(L=>F(...L)),H=[[-_,D,S+T],[_,D,S+T],[_,D,-S+T],[-_,D,-S+T]].map(L=>F(...L)),k=.09,q=[[-_+k,D-.035,S+T-k],[_-k,D-.035,S+T-k],[_-k,D-.035,-S+
T+k],[-_+k,D-.035,-S+T+k]].map(L=>F(...L));for(let L=0;L<4;L++){let j=(L+1)%4;m.quad(V[L],V[j],H[j],H[L],O,y),m.quad(H[L],H[j],q[j],q[L],B,U)}m.quad(...q,
U)};xM.forEach((m,g)=>{let f=-8*o;m.forEach((v,x)=>{let y=v*o,M=(g-2)*l,b=.44-g*.025,_=Me(s,f+y/2,.33,M,0,(g-2)*.02);f+=y;let S=v>1&&v<6||x===m.length-
1?g===1||g===2?1:2:v>6?3:g===0&&x===0?1:0;if(h(t,_,y,l,b,c[S]),g===3&&x===12||g===4&&x>=7){let T=g===3?0:(x-8)*-Math.PI/2+Math.PI;t.da(Me(_,0,b-.03,-.03,
g===3?0:[Math.PI/2,Math.PI,-Math.PI/2][x-7]),new hi(new zt([[-.2,-.1],[.2,-.1],[0,.2]].map(D=>new ae(...D)))).rotateX(-Math.PI/2),X("#fff4dc"))}})});let u=n.
sottoTasti=new je({map:_g(),transparent:!0,opacity:0,blending:Mr,depthWrite:!1}),d=new xe(new tt(a.l-.3,a.w-.3).rotateX(-Math.PI/2),u);d.position.set(
a.x,.37,a.z),e.add(d);let p=new xe(new tt(a.l+5,a.w+4.4).rotateX(-Math.PI/2),n.sottoAlone=n.alone("#7a6bff",0,n.sfTondo));p.position.set(a.x,.03,a.z),
p.renderOrder=2,e.add(p)}function MM({FO:n,FL:e,FC:t}){let i=[[X("#2f66d0"),ar,X("#ffd23f")],[X("#1d8f6a"),ar,X("#ffd23f")],[X("#c9365a"),ar,X("#2b2f5\
5")]],r=0;for(let a of Ts){let s=yi(a),{l:o,w:l}=a;if(a.tipo==="pencil")Hc(e,Me(s,0,l*.433,0),o,l/2,X(o>6?"#f7b62b":"#e2413b"));else if(a.tipo==="eras\
er")Xc(n,s,o,l,l*.6,r===1?X("#fff8f0"):r?X("#ffb4bd"):X("#fff8f0"),i[r%3]),r++;else if(a.tipo==="highlighter"){let c=X("#d8f23c"),h=l*.72;e.da(Me(s,-o*
.13,0,0),vt(o*.74,l*.94,h,.5,.22,5),c,{ao:.62,su:1.05}),e.da(Me(s,o*.355,0,0),vt(o*.29,l,h+.06,.4,.2,5),X("#2c3350"),{ao:.6,su:1.1}),e.da(Me(s,o*.3,h+
.05,0),vt(o*.26,l*.2,.12,.06,.04,2),X("#4a5378")),e.da(Me(s,-o*.17,h-.015,0),vt(o*.4,l*.52,.03,.2,0,4),ar);for(let u=0;u<3;u++)e.da(Me(s,-o*.17,h+.016,
(u-1)*l*.15),vt(o*(.32-u*.06),l*.07,.012,.03,0,2),c)}else Wc(t,n,s,o,l)}}function _M({W:n,S:e,FO:t,FL:i,FC:r,metti:a}){let s=yi(ug),o=0,l=new C;[[8.4,
6.2,1.1,"#24406e",0],[7.7,5.6,.9,"#c93f38",.09],[6.9,5,1,"#e6a92f",-.12]].forEach(([L,j,ee,Q,W])=>{let te=Me(s,0,o,0,W),de=X(Q);t.da(te,vt(L,j,.14,.12,
.03),de),t.da(Me(te,0,ee-.14,0),vt(L,j,.14,.12,.03),de,{ao:.9}),t.box(Me(te,.1,.12,-.06),L-.34,ee-.24,j-.3,X("#f8ecd2"),{ao:.8,su:1}),t.da(Me(te,-L/2+
.1,ee/2,0),new Ve(ee/2,ee/2,j,12,1,!1,Math.PI,Math.PI).rotateX(Math.PI/2).scale(.5,1,1),de,{ao:.6});for(let he of[-1,1])r.box(Me(te,.1,ee-.002,he*(j/2-
.5)),L-.9,.012,.07,kt);o+=ee});let c=Me(s,.4,o,.3,.5),h=(L,j,ee)=>t.v3(c,[L,j,ee]),u=X("#f4fbff"),d=X("#a9d4f2");for(let L of[1,-1]){let j=(ee,Q,W,te)=>L>
0?t.tri(ee,Q,W,te):t.tri(ee,W,Q,te);j(h(-1.1,.05,0),h(1.1,.05,0),h(1.9,.95,L*.1),u),j(h(-1.1,.05,0),h(1.9,.95,L*.1),h(0,.78,L*.62),d),j(h(-1.1,.05,0),
h(0,.78,L*.62),h(-1.9,.95,L*.1),u),j(h(-.72,.72,L*.28),h(.72,.72,L*.28),h(0,1.9,0),d)}s=K(mp.x,0,mp.z),t.tornio(s,[[0,0],[1.42,0],[1.5,.12],[1.42,.2],
[.98,.2],[1.18,1.45],[1.36,1.47],[1.4,2],[1.24,2.02],[1.18,1.72],[0,1.72]],30,(L,j,ee)=>j>1.68&&Math.hypot(L,ee)<1.2?X("#4b2f22"):X("#d9744a"),{ao:.7}),
[[9,.3,1.5,.55],[7,.72,1.3,.5],[5,1.12,1.05,.42]].forEach(([L,j,ee,Q],W)=>{for(let te=0;te<L;te++){let de=Pi(ee*.5,.1,Q*.5,10,8),he=de.attributes.position;
for(let R=0;R<he.count;R++){let E=he.getX(R)/ee+.5;he.setY(R,he.getY(R)*(1-E*.6)+E*E*.3),he.setZ(R,he.getZ(R)*(1.25-E))}de.computeVertexNormals(),de.translate(
ee*.5,0,0),t.da(Me(s,0,1.75+W*.16,0,te/L*an+W*.4,0,j),de,(R,E,A)=>{let P=R/ee;return(P>.9?X("#e06a5a"):Math.abs(A)>Q*.5*(1.1-P)*.8?X("#a8d98c"):X("#4f\
ae6d")).map(N=>N*(.7+.4*P))})}}),s=K(gp.x,0,gp.z,0);let p=Me(s,0,1.62,0,0,-.24),m=X("#2fa7a0");i.da(p,new Ve(1.36,1.36,.95,36).rotateX(Math.PI/2),m,{ao:.7}),
r.da(Me(p,0,0,.48),new Lt(1.3,.11,10,40),kt);for(let L of[-1,1])r.da(Me(p,L*.78,1.35,0,0,0,-L*.5),new At(.58,18,8,0,an,0,Math.PI/2),kt,{ao:.8}),r.da(Me(
p,L*.62,1.2,0,0,0,-L*.5),new Ve(.07,.07,.4,8),kt),r.da(Me(s,L*.95,.3,.1,0,0,L*.4),new Ve(.12,.16,.75,10),kt);r.da(Me(p,0,1.75,0),new Lt(.42,.07,8,18,Math.
PI),kt);let g=n.quadrante=new Mt;g.applyMatrix4(Me(p,0,0,.49));let f=new xe(new _t(1.24,40),new we({map:Sg(),roughness:.5}));f.receiveShadow=!0,g.add(
f);let v=(L,j,ee,Q)=>{let W=new xe(new ht(j,L,.03).translate(0,L*.38,0),new we({color:ee,roughness:.4}));return W.position.z=Q,g.add(W),W};n.lancette=
[v(.72,.11,"#24305a",.03),v(1.02,.07,"#24305a",.05),v(1.1,.03,"#e8453c",.07)],e.add(g),s=K(rr.x,0,rr.z);let x=X("#f05a3c");i.tornio(s,[[0,0],[2.05,0],
[2.1,.12],[2.02,.34],[.5,.5],[0,.5]],40,x,{ao:.6,su:1.05});let y=[rr.x,.5,rr.z],M=[rr.x-2.6,8.2,rr.z-3.4],b=[rr.x+1.4,14.4,rr.z+2.6];for(let L of[-.2,
.2])r.da(null,kn([y,M].map(([j,ee,Q])=>[j+L,ee,Q]),.1,1,8),Dn),r.da(null,kn([M,b].map(([j,ee,Q])=>[j+L,ee,Q]),.1,1,8),Dn);for(let L of[y,M,b])i.da(K(...L),
Pi(.42,.42,.42,16,12),x);let _=new C(.12,-.86,.5).normalize(),S=new Pe().compose(l.set(...b),new ct().setFromUnitVectors(new C(0,-1,0),_),new C(1,1,1));
i.da(S,new Wt([[.42,.3],[.8,0],[1.1,-.9],[2.3,-2.9],[2.42,-3.1]].reverse().map(L=>new ae(...L)),34),x,{ao:.85});let T=new Wt([[.4,.2],[.74,-.05],[1.02,
-.92],[2.22,-2.92],[2.42,-3.1]].map(L=>new ae(...L)),34);n.paralume=new je({color:"#7a6a55",side:Ot});let D=new xe(T,n.paralume);D.applyMatrix4(S),e.add(
D),n.lampadina=new je({color:"#d8cbb4"});let O=new xe(Pi(.72,.8,.72,18,12),n.lampadina);O.applyMatrix4(S.clone().multiply(K(0,-1.7,0))),e.add(O);let B=new Ve(
2.3,9.5,14.5,44,1,!0).translate(0,-7.25-2.6,0);n.cono=n.alone("#ffd9a0",0,bg());let U=new xe(B,n.cono);U.applyMatrix4(S),U.renderOrder=6,e.add(U),n.pozza=
n.alone("#ffc987",0,n.sfTondo);let F=new xe(new tt(46,38).rotateX(-Math.PI/2),n.pozza);F.position.set(57,.035,15),F.renderOrder=1,e.add(F);let V=new ze;
s=K(Co.x,0,Co.z),i.da(s,vt(Co.l,Co.w,.3,1.2,.1,6),X("#d9dce6"),{ao:.7}),r.box(Me(s,0,.2,-.6,0,-.05),1.6,5.4,.5,Dn);let H=Me(s,0,4.2,.1,0,-.06);V.da(Me(
H,0,0,0,0,Math.PI/2),vt(26,14.6,.7,.7,.12,5).translate(0,0,-7.3),X("#e6e8f0"),{ao:.8}),a(V.geo(),n.mat.lucido,{ombra:!1}),n.schermo=new je({map:Tg(640,
350)});let k=new xe(new tt(25,13.6),n.schermo);k.applyMatrix4(Me(H,0,7.3,.72)),e.add(k),s=yi(bs),i.da(s,vt(bs.l,bs.w,bs.h,.5,.12,5),X("#3a3f63"),{ao:.55});
for(let[L,j]of[[1.75,1.2],[3.85,.62]]){let ee=Me(s,0,L,bs.w/2+.01);t.da(ee,new _t(j,28),X("#171a2c")),r.da(ee,new Lt(j,.09,8,30),kt),t.da(Me(ee,0,0,.02),
new At(j*.8,20,8,0,an,0,.7).rotateX(Math.PI/2).translate(0,0,-j*.5),X("#4d5480"))}s=K(Ss.x,0,Ss.z),i.tornio(s,[[0,0],[1.02,0],[1.14,.1],[1.33,.7],[1.35,
2.5],[1.3,2.62],[1.22,2.5],[1.2,.9],[0,.7]],36,(L,j)=>j>1.1&&j<1.5||j>1.65&&j<1.8?ar:X("#ee6b3a"),{ao:.7,su:1.04}),i.da(Me(s,1.5,1.4,.1,-.1),new Lt(.68,
.17,10,22),X("#ee6b3a")),i.da(Me(s,0,2.2,0),new _t(1.2,30).rotateX(-Math.PI/2),X("#6e2f14"));let q=new Hi({map:n.sfTondo,color:"#ffffff",transparent:!0,
opacity:.2,depthWrite:!1});n.vapore=[0,1,2,3].map(L=>{let j=new xr(q.clone());return j.renderOrder=6,e.add(j),{s:j,f:L/4}})}var Gg={sfondo:"#1d1418",strada:"#dcb489",nebbia:{colore:"#2a1c24",gara:[33,88],pano:[95,270]},cielo:["#eceeff","#b07a4e"],cieloSera:"#8d9cff",riflessi:{
fondo:"#5b4d4c",luci:[[-9,5,-2,.4,6,9,"#ffe4bd",6],[0,8,-2,5,.3,4,"#fff1d8",5],[8,4,-4,.4,4,7,"#a9c4ff",2],[0,3,-10,13,5,.4,"#ffd9b8",1.8],[0,-4,0,20,
.4,20,"#a87448",1]]},immagine:{soglia:[1.15,2.5],bagliore:[.18,.24],esposizione:.88,vignetta:.56,colore:1.14},ombre:{lato:24,su:22,giu:22,lontano:150,
pano:2.1},freccia:"#17c3b2",luci:[{cielo:.92,sole:3.3,colore:"#ffecd0",da:[-26,38,-20],ambiente:.26,sera:0},{cielo:.88,sole:3.4,colore:"#ffd9a6",da:[-32,
30,-18],ambiente:.27,sera:.05},{cielo:.9,sole:3.2,colore:"#ffae7c",da:[-33,25,-14],ambiente:.3,sera:.45},{cielo:.95,sole:2.9,colore:"#ffcf92",da:[3,42,
-20],ambiente:.34,sera:1}],pano:{largo:{centro:[47.8,25],raggio:66,quota:56,angolo:.03,oscilla:.1,guarda:[47.8,0,24],campo:42}},costruisci:Fg,tracce:{
opaco:.36,colore:n=>{if(n.sup==="inchiostro"&&(n.sporca=1.8),n.c?.onBridge)return null;let e=n.sporca||0;return n.sporca=Math.max(0,e-.045),e>0?"#2238\
b8":n.deriva>.12&&n.speed>90?"#4a2c1a":null}},accendi(n,e){let t=e.sera;n.sottoTasti.opacity=.85*t,n.sottoAlone.opacity=.3*t,n.lampadina.color.setRGB(
fe(.7,3.2,t),fe(.6,2.6,t),fe(.46,1.6,t)),n.paralume.color.setRGB(fe(.2,1.5,t),fe(.15,1.05,t),fe(.1,.56,t)),n.cono.opacity=.2*t,n.pozza.opacity=.26*t,n.
schermo.color.setScalar(fe(.62,1.15,t)),n.pavimento.color.setScalar(fe(.62,.34,t))},prepara(n){let[e]=n.W.matAuto;e.color.setScalar(.9),e.envMapIntensity=
.55,e.roughness=.33,n.W.contorno.uniforms.s.value=.00175,n.W.contornoForte.uniforms.s.value=.00175},nuova(n){Lg(n.W)},anima(n,e,t,i,r){n.onde.value=i,zg(
n,e,t,i,r);let a=16+4.5*e.avanzata,[s,o,l]=n.lancette;s.rotation.z=-a/12*Math.PI*2,o.rotation.z=-(a%1)*Math.PI*2,l.rotation.z=-Math.floor(i)/60*Math.PI*
2;let c=Math.sin(i*1.5);n.gatto.scale.set(1.15+.012*c,1.15+.035*c,1.15+.012*c);for(let h of n.vapore){let u=(h.f+i*.13)%1,d=h.f*9;h.s.position.set(Ss.
x+Math.sin(d+u*4)*(.3+u*.6),2.4+u*4.6,Ss.z+Math.cos(d*1.7+u*3)*.4),h.s.scale.setScalar(1+u*2.2),h.s.material.opacity=.22*Math.sin(Math.PI*u)}for(let h of e.
cars){if(h.tonfo){h.tonfo=!1}if(h.tuffa&&(h.tuffa=!1,h.sporca=2.4,Lo(n,h.rx,h.rz,.7),Lo(n,h.rx,h.rz,1),r.schizzi(h.rx,.2,h.rz,26,"#\
2f4fe0",3.4,6,1.1),r.schizzi(h.rx,.2,h.rz,10,"#a9beff",2.6,5)),h.atterra&&!h.cade&&!h.via)for(let u of[-1,1])r.nuvola(h.rx-Math.sin(h.ra)*u*.3,h.rh+.08,
h.rz+Math.cos(h.ra)*u*.3,-Math.sin(h.ra)*u*1.4,Math.cos(h.ra)*u*1.4,.13,.34);h.sup!==h.supPrima&&(h.supPrima=h.sup,h.sup==="inchiostro"&&r.schizzi(h.rx,
h.rh+.15,h.rz,14,"#2f4fe0",3.4,3.4))}}};var Vg=1.4,bM=.63,kg=1.05,SM=Vg-bM;function TM(n,e,t){let i=n.def;return{x:i.x/45,z:i.y/45,a:i.a,rx:i.rx/45,rz:i.ry/45,i:3+(i.p*1e3|0)%17,eta:t-n.at,livello:e?.
level||0}}function wM(n,e,t){let i=n.def,r=i.side||1,a=-Math.sin(i.a)*r,s=Math.cos(i.a)*r,o=i.travel/45,l=t-n.at,c=e?e.x/45:i.x/45-a*o,h=e?e.y/45:i.y/
45-s*o;return{x:c,z:h,dx:a,dz:s,eta:l,avviso:i.warning,salto:(e?.hop||0)/45*2.4,fuori:Ce((l-i.warning-i.duration+.4)/.4,0,1)}}var Hg={nuova(n,e,t){Object.
assign(n,{mobili:[],mobiliGioco:(e.deskProps||[]).filter(i=>i.movable),matite:kc(t),scatto:null,crollo:null,pizzico:null,inchiostro:null,palla:null,macchiaDa:null,
viste:0,inkBursts:0})},quadro(n,e,t){let i=window.TTREnvironmentEvents,r=e.environmentEvents,a=r?.active,s=a?.def?.kind,o=e.regole3d;n.ora=e.time,n.inchiostro=s===
"ink"?TM(a,i.zone(r),r.elapsed):null,s==="ink"&&n.macchiaDa!==a.at&&(n.macchiaDa=a.at,n.viste=0),n.palla=s==="paper"?wM(a,i.zone(r),r.elapsed):null,n.
mobili=n.mobiliGioco.map(l=>({x:l.x/45,z:l.y/45,a:l.a})),n.scatto=o?o.mossa==null?null:e.time-o.mossa:99,n.crollo=o?.pioggia==null?null:e.time-o.pioggia,
n.pizzico=o?.pizzico&&e.time-o.pizzico.t<1.2?{...o.pizzico,eta:e.time-o.pizzico.t}:null},olio(n){if(!n.deskDeck)return null;let e=n.x/45-ye.x0,t=ys(e),
i=.5;return{y:t+.02,pende:Math.atan2(ys(e+i)-ys(e-i),2*i)}},mobili(n,e){Cg(n.matite,n.crollo,e,n.cars)},quota(n,e,t,{vola:i,u:r,terra:a},s){let o=n.prima,
l=e.tableFalling||0;if(n.sup=null,l>0){n.cade=n.sotto=!0,n.grazia=0,o.giu>0||Object.assign(o,{vx:n.vxu,vz:n.vzu,h0:n.rh});let h=!(o.giu>0);if(o.giu=l,
s.ora-(e.tuffo3d??-9)<kg+.2){let m=kg-l;if(h){n.tuffa=!0;let g=n.rz-ye.z,f=ye.mezza+.6-Math.abs(g);o.scosta=f>0&&n.rx>ye.x0&&n.rx<ye.x1?Math.sign(g)*f:
0}return n.rz+=o.scosta*me(m/.2),n.pend=-.5*me(m/.35)+.12*Math.sin(m*9),n.piega=.3*Math.sin(m*7)*me(m/.3),n.via||(n.via=m>.86),fe(o.h0,.02,Ce(m/.16,0,
1)**2)-.62*me((m-.14)/.7)}let u=Vg-l,d=Ce(u/SM,0,1),p=.62*u*(1-.35*d);return n.rx+=o.vx*p,n.rz+=o.vz*p,n.pend=-1.2*me(d*1.4)*(1-me((d-.86)/.14)),n.piega=
(e.id%2?1:-1)*2.6*d*(1-me((d-.86)/.14)),d>=1&&!o.tonfo&&(o.tonfo=!0,n.tonfo=!0),fe(o.h0,Ft+.02,d*d)}if(o.giu=0,o.tonfo=!1,n.appoggiata=n.inAlto=!1,e.onBridge){
let h=n.rx-ye.x0,u=Math.min(h,ye.lungo-h);return n.appoggiata=!i,n.inAlto=i||u>ye.salita,ys(h)+(i?.5*4*r*(1-r):0)}e.environmentContact==="ink"&&(n.sup=
"inchiostro");let c=i?0:(e.d4?.z||0)/45;return c>.012&&(n.aria=n.inAlto=!0,n.pend=Ce(e.d4.vz/45*.03,-.16,.16)),Math.max(a,-.4)+(i?.7*4*r*(1-r):c)},suolo(n,e,t,i){
let r=$n(n,e),a=n-ye.x0;return!t.c.onBridge||i.scatto==null?r:a>ye.salita&&a<ye.lungo-ye.salita&&Math.abs(e-ye.z)<ye.mezza+.1?ye.alto:r}};var Xg={T:op,terreno:$n,scena:Gg,stato:Hg,telecamera:{gradi:TTR_NATIVE_RACE_ELEVATION,distanza:23,campo:28.300286203955547},prova:{da:{x:3150,y:900,a:0},stato:{mobili:ws.map((n,e)=>({x:66+e*
2,z:25,a:0})),matite:kc(()=>.5),scatto:.3,crollo:null,pizzico:null,ora:0,viste:0,inchiostro:{x:ye.x0+9,z:24,a:0,rx:2,rz:1,i:4,eta:1.6,livello:.8},palla:{
x:67,z:19,dx:1,dz:0,eta:3,avviso:2,salto:0,fuori:0}}}};/* Garage Grid 3D R2: original 640 points, 53 authored props and 12 moving parts.
   Geometry generated in world units/45, like RC29 native Palco. Integrated scene. */
const GG=window.TTRGarageTrack, GP=window.TTRGaragePilot;
const ggu=n=>n/45,ggAngle=GG.shortcutTangent(),ggP=GG.shortcutPoint(0),ggL=ggu(GG.shortcutLength),ggW=ggu(GG.bridgeHalf);
const ggPath=GG.points.map((q,i)=>{const a=GG.tangent(i/GG.points.length);return{x:ggu(q.x),z:ggu(q.y),a,nx:-Math.sin(a),nz:Math.cos(a),w:ggu(GG.laneHalf),h:0,i,s:i/GG.points.length*ggu(GG.length)}});
const ggT={P:ggPath,N:ggPath.length,LUNG:ggu(GG.length),passo:ggu(GG.length)/ggPath.length,sDi:p=>p*ggu(GG.length)};
const ggH=u=>1.35*Math.min(me((u-.24)/.16),me((.84-u)/.15));
const ggCoord=(u,v=0)=>{const q=GG.shortcutPoint(u);return [ggu(q.x)-Math.sin(ggAngle)*v,ggu(q.y)+Math.cos(ggAngle)*v]};
const ggFloor=()=>it(512,512,(c,w,h)=>{
 c.fillStyle='#777b7a';c.fillRect(0,0,w,h);let s=Sr(733);
 // Concrete grain at toy scale; broad tonal variation, fine aggregate and occasional wear.
 for(let i=0;i<100;i++){let x=s()*w,y=s()*h,g=c.createRadialGradient(x,y,0,x,y,12+s()*42);g.addColorStop(0,i%2?'#b4b1a014':'#313c4211');g.addColorStop(1,'#73777700');c.fillStyle=g;c.fillRect(x-55,y-55,110,110);}
 for(let i=0;i<10000;i++){let x=s()*w,y=s()*h;c.fillStyle=i%3?'#c4c9ba1c':'#262e361e';c.fillRect(x,y,.6+s()*2.2,.6+s()*1.7);}
 c.fillStyle='#414c4c';c.fillRect(0,0,w,3);c.fillRect(0,0,3,h);c.fillStyle='#90978f';c.fillRect(4,4,w-4,1);c.fillRect(4,4,1,h-4);
},{rep:true});
const ggColors={red:X('#b63a31'),dark:X('#28343d'),steel:X('#8e9da6'),chrome:X('#d5dfe6'),black:X('#1b252b'),gray:X('#5b6d77'),gold:X('#c98b38'),wood:X('#b29a6d'),blue:X('#386687'),green:X('#4f8272'),cream:X('#e1d4ae')};
function ggBox(z,m,x,y,d,w,h,l,c){z.box(Me(m,x,y,d),w,h,l,c,{ao:.73,su:1.04})}
function ggCyl(z,m,x,y,d,r,h,c,r2=r,n=20){z.cil(Me(m,x,y,d),r,r2,h,n,c,{ao:.72,su:1.08})}
function ggRing(z,m,x,y,d,r,t,col,rot=false){z.da(Me(m,x,y,d),new Lt(r,t,8,24).rotateX(rot?0:-Math.PI/2),col,{ao:.85});}
function ggHistoricEngine(){const TAU=Math.PI*2;const faces=[];const add=(vs,color,edge=1.25)=>faces.push({vs,color,edge});
 const sub=(a,b)=>a.map((v,i)=>v-b[i]),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0),norm=a=>{const l=Math.hypot(...a)||1;return a.map(v=>v/l);};
 function solid(v,inds,c,edge=1.4){const center=[0,1,2].map(i=>v.reduce((s,p)=>s+p[i],0)/v.length);for(const ids of inds){let a=ids.map(i=>v[i]);let n=cross(sub(a[1],a[0]),sub(a[2],a[0]));if(dot(n,sub(center,a[0]))>0)a=a.reverse();add(a,c,edge);}}
 // Rounded cast/toy parts: bevelled rings with quarter-circle corners.
 function box(x,y,z,w,l,h,c,tilt=0){const v=[],ids=[],r=Math.min(5,w*.18,l*.18,h*.28),corner=Math.min(8,w*.26,l*.26);const rings=[[-h/2,r],[-h/2+r,0],[h/2-r,0],[h/2,r]];const n=16;
 for(const [Z,inset] of rings){const W=w/2-inset,L=l/2-inset,R=Math.max(.2,corner-inset*.65);for(let k=0;k<4;k++){const t=k*Math.PI/2;const cx=(k===0||k===3?1:-1)*(W-R),cy=(k<2?1:-1)*(L-R);for(let j=0;j<4;j++){const a=t+j*Math.PI/6;const X=cx+R*Math.cos(a),Y=cy+R*Math.sin(a);v.push([x+X*Math.cos(tilt)+Z*Math.sin(tilt),y+Y,z-X*Math.sin(tilt)+Z*Math.cos(tilt)]);}}}
 ids.push(Array.from({length:n},(_,i)=>i),Array.from({length:n},(_,i)=>i+3*n));for(let k=0;k<3;k++)for(let i=0;i<n;i++)ids.push([k*n+i,k*n+(i+1)%n,(k+1)*n+(i+1)%n,(k+1)*n+i]);solid(v,ids,c,.30);}
 function cyl(a,b,r,c,r2=r,n=14,edge=.45){const d=norm(sub(b,a)),u=norm(cross(d,Math.abs(d[2])>.9?[0,1,0]:[0,0,1])),v=cross(d,u),vs=[];for(const [p,rad] of [[a,r],[b,r2]])for(let i=0;i<n;i++){const t=i*TAU/n;vs.push(p.map((x,j)=>x+rad*(u[j]*Math.cos(t)+v[j]*Math.sin(t))));}const ids=[Array.from({length:n},(_,i)=>i),Array.from({length:n},(_,i)=>i+n)];for(let i=0;i<n;i++)ids.push([i,(i+1)%n,(i+1)%n+n,i+n]);solid(vs,ids,c,edge);}
 const tube=(ps,r,c)=>{for(let i=1;i<ps.length;i++)cyl(ps[i-1],ps[i],r,c,r,10,.3);};
 const red='#c94032',redLight='#ef7655',steel='#9ab3be',dark='#465b68',black='#26323b',silver='#dbe6e8';
 // Rolling engine stand: wide H-shaped base, four casters, tall exposed column.
 box(0,-88,9,112,13,10,red);box(-48,-19,9,13,152,10,red);box(48,-19,9,13,152,10,red);box(0,-76,9,85,13,10,red);
 for(const x of [-48,48])for(const y of [-92,52]){box(x,y,9,13,13,5,steel);cyl([x-5,y,5],[x+5,y,5],6,black);cyl([x+5,y,5],[x+6,y,5],2.2,silver);}
 box(0,-98,49,20,20,83,red);box(0,-98,91,25,25,9,redLight);
 // Triangular support braces; raised mounting shaft and plate at the rear of engine.
 tube([[0,-72,14],[0,-98,48]],5.6,redLight);tube([[-29,-88,14],[0,-98,44],[29,-88,14]],4.5,red);
 cyl([0,-112,84],[0,-47,84],9,dark);cyl([0,-110,84],[0,-86,84],13,steel);cyl([0,-52,84],[0,-47,84],22,red,22,20,1);
 for(const x of [-15,15])for(const z of [69,99]){tube([[0,-49,84],[x,-48,z]],3.4,redLight);cyl([x,-49,z],[x,-43,z],3,silver,3,8,.6);}
 // Suspended V8: sump, cast crankcase, inclined banks, ribbed valve covers.
 box(0,0,48,39,70,14,dark);box(0,0,60,50,80,11,steel);box(0,0,76,56,89,27,'#74858d');
 for(const side of [-1,1]){const tilt=-side*.34;box(side*25,0,88,30,88,27,dark,tilt);box(side*31,0,101,27,89,11,steel,tilt);box(side*35,0,111,27,83,12,'#9daeb6',tilt);box(side*35,0,118,24,77,4,'#d4dce0',tilt);
  for(const dx of [-6,6])box(side*35+dx,0,121+side*dx*.34,4.2,64,4,'#647f8d',tilt);
  for(const y of [-31,-11,11,31]){cyl([side*44,y,102],[side*48,y,103],2.6,black,2.6,8);const x=side*41; tube([[x,y,90],[side*54,y,86],[side*62,y+3,72],[side*57,y+11,62]],4.1,'#b98958');}
  tube([[side*57,-20,62],[side*57,43,62],[side*51,50,64]],6,'#936945');
  for(let y=-30;y<=30;y+=20)box(side*28,y,69,6,5,16,'#aab8bc');
 }
 // Intake manifold with raised plenum and eight distinct runner necks.
 box(0,0,104,24,70,11,'#617681');for(const side of [-1,1])for(const y of [-29,-10,10,29])tube([[side*5,y,108],[side*15,y,111],[side*23,y,105]],4.1,'#aebdc1');
 box(0,0,115,19,59,14,'#aabdc3');box(0,19,124,18,23,8,steel);cyl([0,21,128],[0,21,135],11,steel);cyl([0,21,135],[0,21,135.8],7,black);
 // Front timing cover, crank and accessory pulleys, visible from front three-quarter.
 box(0,46,77,44,9,43,dark);box(0,51,77,36,4,37,'#788d95');
 const pulleys=[[-20,91,10],[20,92,10],[0,59,15]];
 for(const [x,z,r] of pulleys){cyl([x,52,z],[x,60,z],r,black);cyl([x,60,z],[x,62,z],r*.83,steel);cyl([x,62,z],[x,63,z],r*.49,dark);cyl([x,63,z],[x,65,z],r*.20,silver);}
 tube([[-28,60,89],[-13,60,56],[0,60,44],[13,60,56],[28,60,92],[20,60,101],[-20,60,100],[-28,60,89]],2.8,'#242b31');
 // Filter and starter accents on visible side.
 cyl([-32,23,75],[-47,23,75],9,'#e6d8b3');cyl([-47,23,75],[-50,23,75],9,steel);cyl([36,32,65],[36,53,65],8,black);cyl([36,53,65],[36,56,65],7,steel);
 return faces;}

/* R2 workshop collection: model silhouettes, bevels, true holes, caps, hinges,
   fasteners and contrasting materials. No collider or gameplay changes. */
function ggRound(z,m,x,y,d,w,h,l,c,corner=.085){
 if(Math.min(w,h,l)<.028){ggBox(z,m,x,y,d,w,h,l,c);return;}
 const r=Math.min(corner,w*.25,l*.25),b=Math.min(.026,h*.18,r*.42);
 z.da(Me(m,x,y,d),vt(w,l,h,r,b,3),c,{ao:.78,su:1.04});
}
function ggTube(z,m,points,r,c,segments=16){
 z.da(m,kn(points,r,segments,8,false,.45),c,{ao:.82,su:1.06});
}
function ggRod(z,m,a,b,r,c,rr=r,n=12){
 let v=new C(...b).sub(new C(...a));let p=new C(...a).addScaledVector(v,.5),q=new ct().setFromUnitVectors(new C(0,1,0),v.clone().normalize()),t=new Pe().compose(p,q,new C(1,1,1));
 z.da(m?m.clone().multiply(t):t,new Ve(rr,r,v.length(),n,1),c,{ao:.82,su:1.05});
}
function ggAnnulus(z,m,inner,outer,height,col,n=32){
 z.tornio(m,[[inner,0],[outer*.96,0],[outer,.09*height],[outer,.91*height],[outer*.96,height],[inner,height],[inner,0]],n,col,{ao:.83,su:1.10});
}
function ggWheel(z,m,r=.8,hub=false){
 const side=X('#29343b'),rubber=X('#172026'),tread=X('#202a30'),groove=X('#11191f');
 z.tornio(m,[[r*.57,0],[r*.71,0],[r*.85,.045*r],[r*.93,.10*r],[r*.985,.22*r],[r,.51*r],[r*.985,.67*r],[r*.93,.77*r],[r*.85,.81*r],[r*.66,.82*r],[r*.57,.74*r],[r*.57,.08*r],[r*.57,0]],40,rubber,{ao:.83,su:1.14});
 // moulded shoulder and sidewall rings, the grooves follow the rolling circumference
 for(const y of [.045,.77]){ggRing(z,m,0,y*r,0,r*.82,.018*r,side);ggRing(z,m,0,y*r,0,r*.66,.012*r,side);}
 for(let i=0;i<28;i++){const a=i/28*2*Math.PI;
   for(const side of [-1,1]){
    let t=a+side*.025;const x=Math.cos(t)*r*.975,d=Math.sin(t)*r*.975;
    z.box(Me(m,x,r*(.38+side*.17),d,-t,0,side*.20),.034*r,.19*r,.16*r,tread,{ao:.90,su:1.03});
   }
   z.box(Me(m,Math.cos(a+.045)*r*.993,r*.31,Math.sin(a+.045)*r*.993,-a),.025*r,.16*r,.12*r,groove);
 }
 if(hub){
  ggAnnulus(z,Me(m,0,.52*r,0),.21*r,.565*r,.14*r,ggColors.steel,28);
  ggAnnulus(z,Me(m,0,.64*r,0),.12*r,.31*r,.065*r,ggColors.gray,20);
  for(let i=0;i<5;i++){let a=i*2*Math.PI/5;ggBox(z,Me(m,Math.cos(a)*r*.34,.66*r,Math.sin(a)*r*.34,-a),0,0,0,.32*r,.05*r,.07*r,ggColors.chrome);}
  ggCyl(z,m,0,.63*r,0,.115*r,.09*r,ggColors.chrome,.115*r,20);
 }
}
function ggPropR2(z,m,o,polish=null,metal=null){
 const r=ggu(o.r),type=o.type.slice(7),{red,dark,steel,chrome,black,gray,gold,wood,blue,green,cream}=ggColors;
 const paint=polish||z,iron=metal||z;
 const col=c=>c===chrome?iron:c===steel?paint:c===red||c===blue||c===gold||c===green?paint:z;
 const mat=(x,y,d,yaw=0,rx=0,rz=0)=>Me(m,x*r,y*r,d*r,yaw,rx,rz);
 const box=(x,y,d,w,h,l,c,bevel=.045)=>ggRound(col(c),m,x*r,y*r,d*r,w*r,h*r,l*r,c,bevel*r);
 const hard=(x,y,d,w,h,l,c)=>ggBox(col(c),m,x*r,y*r,d*r,w*r,h*r,l*r,c);
 const cyl=(x,y,d,R,H,c,R2=R,n=20)=>ggCyl(col(c),m,x*r,y*r,d*r,R*r,H*r,c,R2*r,n);
 const ring=(x,y,d,rad,t,c)=>ggRing(col(c),m,x*r,y*r,d*r,rad*r,t*r,c);
 const rod=(a,b,R,c,n=12)=>ggRod(col(c),m,a.map(v=>v*r),b.map(v=>v*r),R*r,c,R*r,n);
 const tube=(p,R,c,n=16)=>ggTube(col(c),m,p.map(a=>a.map(v=>v*r)),R*r,c,n);
 const head=(x,y,d,R=.065)=>cyl(x,y,d,R,.018,chrome,R,6);
 const caster=(x,d,sz=.11)=>{
  box(x,sz*1.35,d,sz*2,.03,sz*1.6,gray,.01);
  rod([x-sz,sz,d],[x+sz,sz,d],sz,dark,18);
  rod([x-sz*1.12,sz,d],[x+sz*1.12,sz,d],sz*.48,steel,14);
  box(x-sz*.9,.09,d,sz*.28,sz*1.5,sz*1.2,steel,.01);
 };
 if(type==='cabinet'||type==='toolbox'){
  // Powder-coated cart with recessed frame, seven separate drawers, rolled lips,
  // aluminum pulls, top rubber mat, corner bumpers, handle and swivel casters.
  box(0,.23,0,1.52,1.36,1.02,red,.10);box(0,.21,.492,1.41,1.28,.05,dark,.045);
  for(const x of [-.70,.70]){box(x,.26,.535,.105,1.28,.085,red,.026);box(x,.25,-.53,.09,1.29,.07,dark,.02);}
  let levels=[.26,.46,.66,.86,1.06,1.25,1.41],heights=[.17,.17,.17,.17,.17,.13,.115];
  levels.forEach((y,i)=>{let H=heights[i];box(0,y,.548,1.28,H,.083,i<3?red:X('#c64e42'),.023);
    box(0,y+H*.62,.60,1.06,.023,.025,X('#e48167'),.009);
    box(0,y+H*.59,.619,.74,.040,.085,chrome,.013);
    for(const x of [-.32,.32])box(x,y+H*.45,.60,.055,.036,.055,gray,.009);
  });
  box(0,1.56,0,1.64,.095,1.11,dark,.05);box(0,1.655,0,1.48,.027,.96,X('#333d40'),.045);
  for(const x of [-.74,.74])for(const d of [-.49,.49])box(x,1.64,d,.10,.045,.10,black,.02);
  for(const x of [-.54,.54])for(const d of [-.32,.32])caster(x,d,.105);
  tube([[-.72,1.25,-.30],[-.83,1.25,-.30],[-.89,1.25,-.22],[-.89,1.25,.22],[-.83,1.25,.30],[-.72,1.25,.30]],.030,chrome);
  box(.51,1.47,.60,.23,.055,.015,steel,.009);box(.50,1.473,.614,.16,.026,.008,black,.005);
  for(let j=0;j<5;j++)box(.63,.48+j*.12,-.519,.025,.076,.013,dark,.006);
 }else if(type==='tyres'){
   const n=2+Math.floor(o.x)%3;for(let i=0;i<n;i++)ggWheel(z,Me(m,.035*Math.sin(i)*r,.63*r*i,0,i*.14),r*.78,false);
 }else if(type==='drum'){
   // rolled steel oil drum: continuous curved shell, pressed rings, recessed lid,
   // twin fill caps and unobtrusive enamel label. No handle.
   z.tornio(m,[[.60*r,0],[.68*r,.045*r],[.70*r,.11*r],[.66*r,.15*r],[.68*r,.32*r],[.675*r,.72*r],[.68*r,1.07*r],[.66*r,1.23*r],[.70*r,1.29*r],[.69*r,1.35*r],[.61*r,1.35*r]],36,gold,{ao:.80,su:1.12});
   for(const y of [.08,.44,.92,1.29]){ggRing(paint,m,0,y*r,0,.67*r,.032*r,y===.08||y===1.29?X('#d9a14c'):X('#b77a2d'));}
   cyl(0,1.30,0,.615,.023,X('#cc9945'));ring(0,1.33,0,.61,.018,X('#efc36d'));cyl(.24,1.33,.13,.125,.060,gray,.123,20);head(.24,1.39,.13,.07);cyl(-.26,1.33,-.18,.068,.045,dark,.068,12);
   // Label wraps gently around forward face, not a floating board.
   for(let j=-5;j<=5;j++){const a=Math.PI/2+j*.075;const q=mat(Math.cos(a)*.681,.53,Math.sin(a)*.681,-a+Math.PI/2);ggRound(z,q,0,0,0,.075*r,.26*r,.007*r,cream,.008*r);}
   for(let x=-.22;x<=.22;x+=.11)box(x,.64,.682,.05,.045,.006,dark,.003);
 }else if(type==='tipped-grease-pail'){
   const q=Me(m,0,.49*r,0,0,0,Math.PI/2);
   paint.tornio(q,[[.43*r,-.53*r],[.48*r,-.50*r],[.55*r,.50*r],[.59*r,.55*r],[.59*r,.62*r],[.51*r,.62*r],[.49*r,.54*r],[.42*r,-.43*r],[.43*r,-.53*r]],36,green,{ao:.8,su:1.1});
   ggCyl(z,q,0,-.50*r,0,.435*r,.045*r,dark);ggRing(paint,q,0,.59*r,0,.55*r,.045*r,green);ggCyl(paint,q,0,.52*r,0,.47*r,.036*r,X('#a17541'));
   ggCyl(paint,q,.20*r,.56*r,.05*r,.21*r,.018*r,X('#c99e56'));
   for(let j=-6;j<=6;j++){const a=j*.12;ggRound(z,Me(q,Math.cos(a)*.552*r,-.12*r,Math.sin(a)*.552*r,-a+Math.PI/2),0,0,0,.068*r,.30*r,.007*r,cream,.009*r);}
 }else if(type==='cone'){
   box(0,0,0,1.54,.16,1.54,dark,.13);box(0,.14,0,1.36,.06,1.36,X('#35404a'),.09);
   paint.tornio(m,[[.64*r,.20*r],[.56*r,.27*r],[.15*r,1.47*r],[.11*r,1.51*r],[.09*r,1.51*r]],28,X('#e9783f'),{ao:.85,su:1.13});
   paint.tornio(m,[[.43*r,.66*r],[.34*r,.93*r]],28,cream,{ao:.85});ring(0,.21,0,.58,.025,X('#be4e2a'));
 }else if(type==='workstation'||type==='rack'){
   const rack=type==='rack';for(const x of [-.66,.66])for(const d of [-.35,.35]){box(x,0,d,.12,1.74,.12,gray,.012);box(x,0,d,.17,.055,.17,dark,.015);for(let y=.30;y<1.6;y+=.20)box(x,y,d+.066,.026,.055,.008,dark,.003);}
   for(let y of rack?[.27,.91,1.54]:[.30,1.40]){box(0,y,0,1.57,.11,.93,rack?gray:wood,.028);box(0,y+.11,0,1.45,.024,.81,rack?steel:X('#caad79'),.018);}
   if(rack){
    for(let i=0;i<4;i++){const x=-.53+i*.35;box(x,.40,0,.29,.34,.63,[blue,red,gold,green][i],.04);box(x,.54,.33,.24,.13,.012,cream,.009);box(x,1.04,0,.29,.34,.60,[red,green,gold,blue][i],.04);box(x,1.18,.31,.23,.11,.012,cream,.009);}
    for(const x of [-.68,.68])rod([x,.32,-.35],[x,1.50,.35],.031,steel);
   }else{
    box(-.30,.42,0,.81,.82,.69,red,.06);for(let i=0;i<3;i++){box(-.30,.48+i*.22,.36,.72,.18,.065,i%2?red:X('#d2604c'),.022);box(-.3,.57+i*.22,.403,.41,.035,.038,chrome,.009);}
    for(let x of [-.57,.57])box(x,1.52,-.30,.12,.65,.11,dark,.02);
    box(0,1.71,-.32,1.30,.51,.07,gray,.035);
    // punched toolboard and hanging spanners, unmistakable workshop silhouette
    for(let i=0;i<7;i++)for(let j=0;j<3;j++)box(-.53+i*.175,1.78+j*.13,-.277,.026,.026,.008,dark,.003);
    for(let i=0;i<3;i++){let x=-.42+i*.42;rod([x,1.79,-.23],[x+.09,2.1,-.23],.021,chrome);}
    box(.43,1.55,.09,.38,.085,.29,gray,.035);box(.43,1.635,.09,.19,.12,.20,red,.025);
    rod([.27,1.68,.09],[.60,1.68,.09],.023,chrome);
   }
 }else if(type==='engine'){
   // Exact detailed 3D V8 source already authored for Garage Grid G2, not the
   // old projected bitmap: map original mesh axes and fit its whole footprint.
   const faces=ggHistoricEngine(),pts=faces.flatMap(f=>f.vs);
   const cx=(Math.min(...pts.map(v=>v[0]))+Math.max(...pts.map(v=>v[0])))/2,cy=(Math.min(...pts.map(v=>v[1]))+Math.max(...pts.map(v=>v[1])))/2;
   let R=Math.max(...pts.map(v=>Math.hypot(v[0]-cx,v[1]-cy))),factor=r*.98/R;
   for(const f of faces){let v=f.vs.map(p=>z.v3(m,[(p[0]-cx)*factor,p[2]*factor,-(p[1]-cy)*factor]));let c=X(f.color);for(let j=1;j<v.length-1;j++)z.tri(v[0],v[j],v[j+1],c);}
 }else if(type==='brake-disc'){
   ggAnnulus(paint,m,.22*r,.745*r,.13*r,steel,40);ggAnnulus(z,Me(m,0,.13*r,0),.32*r,.71*r,.055*r,gray,40);
   ggAnnulus(paint,Me(m,0,.185*r,0),.32*r,.71*r,.045*r,steel,40);ggAnnulus(paint,Me(m,0,.16*r,0),.13*r,.31*r,.15*r,gray,32);
   for(let i=0;i<12;i++){const a=2*Math.PI*i/12;cyl(Math.cos(a)*.55,.231,Math.sin(a)*.55,.039,.006,dark,.039,12);}
   for(let i=0;i<5;i++){let a=i*2*Math.PI/5;cyl(Math.cos(a)*.235,.31,Math.sin(a)*.235,.042,.006,dark,.042,10);}
   box(.66,.035,0,.34,.34,.73,red,.13);box(.73,.25,0,.19,.09,.66,X('#e67658'),.055);head(.64,.36,-.23,.055);head(.64,.36,.23,.055);
 }else if(type==='wrench'){
   // Combination wrench: real hollow ring + fork, shank and forged shoulders
   box(-.02,.04,0,1.06,.105,.15,steel,.044);
   ggAnnulus(iron,mat(-.64,.035,0),.17*r,.31*r,.12*r,chrome,32);
   box(-.47,.035,0,.23,.13,.23,steel,.05);
   const f=[ [.43,-.11],[.58,-.26],[.81,-.29],[.93,-.21],[.94,-.12],[.72,-.13],[.66,0],[.72,.13],[.94,.12],[.93,.21],[.81,.29],[.58,.26],[.43,.11] ];
   const shape=new zt;f.forEach((p,i)=>i?shape.lineTo(p[0]*r,-p[1]*r):shape.moveTo(p[0]*r,-p[1]*r));shape.closePath();
   iron.da(Me(m,0,.045*r,0),Bd(shape,.115*r,.022*r,2),chrome,{ao:.85});
   box(-.03,.15,0,.48,.011,.085,X('#8597a2'),.01);
 }else if(type==='jack'){
   // Hydraulic trolley jack with saddle, articulated lifting arm, steel caster axle,
   // reinforcing plates and pump handle.
   for(let side of [-1,1]){box(0,.11,side*.30,1.34,.19,.13,red,.065);rod([-.57,.16,side*.30],[.57,.16,side*.30],.063,steel);for(let x of [-.52,.52])rod([x,.10,side*.31],[x,.10,side*.47],.11,dark,18);}
   box(0,.16,0,1.20,.17,.45,red,.05);box(-.29,.32,0,.28,.16,.30,gray,.05);
   rod([-.35,.25,0],[.40,.63,0],.115,red);rod([-.28,.25,0],[.20,.48,0],.075,chrome);cyl(.42,.59,0,.24,.08,steel);ring(.42,.68,0,.18,.025,dark);
   tube([[-.42,.34,0],[-.54,.55,0],[-.73,1.10,0]],.045,steel);rod([-.73,.98,0],[-.78,1.17,0],.072,black);
 }else if(type==='socket-case'||type==='partsbin'){
   const socket=type==='socket-case';box(0,0,0,1.50,.18,1.06,blue,.12);
   for(let s of [-1,1]){box(s*.68,.18,0,.13,.18,.94,blue,.03);box(0,.18,s*.47,1.47,.18,.12,blue,.03);}
   box(0,.18,0,1.23,.035,.79,dark,.065);for(let x of [-.55,.55])box(x,.26,.53,.18,.07,.07,gray,.026);
   if(socket){
    // sockets have genuine recessed bores in two rows, ratchet and extension
    for(let j=0;j<2;j++)for(let i=0;i<5;i++){let R=.071+i*.014,base=mat(-.51+i*.24,.215,-.30+j*.28);
     ggAnnulus(iron,base,R*.49*r,R*r,(.13+i*.016)*r,chrome,18);ggRing(z,base,0,.055*r,0,R*r,.008*r,dark);}
    box(-.03,.23,.30,.94,.055,.09,steel,.026);ggAnnulus(iron,mat(.45,.23,.30),.055*r,.108*r,.075*r,chrome,24);box(-.37,.28,.30,.19,.045,.12,dark,.02);
   }else{for(let i=0;i<6;i++)ggAnnulus(paint,mat((i%3-1)*.34,.21,(Math.floor(i/3)-.5)*.37),.055*r,.12*r,.10*r,steel,6);}
   tube([[-.24,.13,.55],[-.24,.13,.66],[.24,.13,.66],[.24,.13,.55]],.034,dark);
 }else if(type==='hardware'){
  if(o.kind==='bolt'){
   let q=Me(m,0,.27*r,0,0,0,Math.PI/2);ggCyl(paint,q,0,-.70*r,0,.19*r,1.16*r,steel,.19*r,18);ggCyl(iron,q,0,.41*r,0,.40*r,.29*r,chrome,.40*r,6);
   // actual helix rather than disconnected rings
   let ps=[];for(let j=0;j<=60;j++){let a=j/60*14*Math.PI;ps.push([.197*r*Math.cos(a),(-.67+j/60*.91)*r,.197*r*Math.sin(a)]);}ggTube(iron,q,ps,.032*r,steel,60);
  }else{const nut=o.kind==='nut';ggAnnulus(iron,m,.30*r,.77*r,(nut?.35:.15)*r,chrome,nut?6:28);if(nut)ggRing(z,m,0,.35*r,0,.31*r,.024*r,dark);}
 }else if(type==='battery'){
   box(0,0,0,1.47,.94,1.03,dark,.10);box(0,.93,0,1.45,.14,1.03,gray,.06);box(0,.91,.523,.93,.40,.017,cream,.025);box(0,.97,.536,.60,.10,.009,dark,.013);
   cyl(-.49,1.07,.23,.135,.11,red);cyl(-.49,1.18,.23,.075,.09,chrome);cyl(.49,1.07,.23,.135,.11,black);cyl(.49,1.18,.23,.075,.09,chrome);
   for(let i=0;i<5;i++)cyl(-.45+i*.225,1.07,-.24,.073,.035,dark,.073,18);
   for(const x of [-.70,.70])for(let i=0;i<4;i++)box(x,.15+i*.16,0,.027,.065,.69,gray,.01);
 }else if(type==='canister'){
   box(0,0,0,1.02,1.20,.74,red,.15);box(0,1.15,0,.80,.20,.63,red,.09);
   tube([[-.34,1.25,0],[-.34,1.49,0],[-.22,1.57,0],[.24,1.57,0],[.36,1.48,0],[.36,1.25,0]],.083,red);
   cyl(.39,1.25,.20,.15,.13,dark,.15,24);ring(.39,1.39,.20,.12,.018,gray);
   for(let s of [-1,1]){rod([-.32,.20,s*.374],[.32,.91,s*.374],.029,X('#df704e'));rod([.32,.20,s*.374],[-.32,.91,s*.374],.029,X('#df704e'));}
 }else if(type==='welder'){
   box(0,0,0,1.23,1.12,.96,blue,.13);box(0,.77,.48,1.05,.23,.10,dark,.07);
   box(.17,.83,.54,.40,.10,.018,X('#91cfc1'),.018);box(-.33,.78,.54,.22,.16,.09,gold,.04);
   for(let j=0;j<6;j++)box(0,.18+j*.085,.487,.80,.037,.023,dark,.009);
   tube([[-.35,1.12,0],[-.35,1.22,0],[.35,1.22,0],[.35,1.12,0]],.040,dark);
   tube([[.35,.27,.54],[.58,.13,.60],[.61,.08,.28],[.35,.06,-.12],[.17,.07,-.32]],.040,black);
   rod([.17,.07,-.32],[.36,.12,-.39],.055,dark);
 }else if(type==='post'){
   box(0,0,0,1.42,.13,1.42,dark,.14);box(0,.13,0,1.07,.88,1.07,gray,.09);box(0,1.01,0,1.14,.11,1.14,steel,.06);for(let x of [-.39,.39])for(let d of [-.39,.39])head(x,1.12,d,.065);
 }else{box(0,0,0,1.2,.92,1.2,gray,.10);}
}

function ggGreaseMesh(color){
 const g=new Be,pts=[0,0,0],idx=[];for(let i=0;i<42;i++){let a=i*2*Math.PI/42,r=.94+.025*Math.sin(i*2.7)+.035*Math.cos(i*1.5);pts.push(Math.cos(a)*r,0,Math.sin(a)*r);}for(let i=0;i<42;i++)idx.push(0,(i+1)%42+1,i+1);g.setAttribute('position',new Te(pts,3));g.setIndex(idx);g.computeVertexNormals();return new xe(g,new we({color,roughness:.22,metalness:.18}));}
function ggBuild(h){
 const S=h.S,F=h.FO,palette=ggColors,ww=ggu(GG.world.w),hh=ggu(GG.world.h);
 const tex=ggFloor();tex.repeat.set(GG.world.w/260,GG.world.h/260);
 const base=h.metti(new tt(ww+3,hh+3).rotateX(-Math.PI/2),new we({map:tex,color:'#c9cecf',roughness:.89}),{ombra:false});base.position.set(ww/2,0,hh/2);
 // Driveable floor is identical concrete, no painted asphalt. Low rubber curb blocks are the only track boundary.
 GP.curbs.forEach((o,i)=>{
   const m=K(ggu(o.x),0,ggu(o.y),-o.a),hi=i%7===0?X('#d3a048'):X('#46555a');
   // Rubber stop with chamfered approach, no collision changes.
   F.prisma(m,[[-.20,0],[-.20,.045],[-.13,.14],[.13,.14],[.20,.045],[.20,0]],.34,palette.black,{ao:.8});
   ggBox(F,m,0,.139,0,.23,.019,.25,hi);
   for(const x of [-.135,.135])ggBox(F,m,x,.085,0,.027,.02,.28,X('#35444b'));
 });
 // Workshop perimeter outside collisions; low boards, visible wall bases with service pipes.
 const wall=X('#46515c');for(const z of [-1,hh+1])ggBox(F,K(ww/2,0,z),0,0,0,ww+3,.60,.34,wall);
 for(const x of [-1,ww+1])ggBox(F,K(x,0,hh/2),0,0,0,.34,.60,hh+3,wall);
 // Garage backdrop: steel sectional shutters in proper recessed frames,
 // brickwork base, conduit, lamps and welded structural pillars. Outside driving area.
 ggBox(F,K(ww/2,0,-1.55),0,0,0,ww+3,4.35,.48,X('#697783'));
 ggBox(F,K(ww/2,0,-1.24),0,0,0,ww+3,.52,.18,X('#56636a'));
 for(let x=3;x<ww;x+=11){ggRound(F,K(x,0,-1.08),0,0,0,.42,4.35,.42,palette.dark,.06);ggBox(F,K(x,.08,-.83),0,0,0,.55,.14,.56,palette.gray);}
 for(let x of [15,43,71]){
  ggRound(F,K(x,.08,-1.23),0,0,0,11.1,3.54,.18,palette.dark,.09);
  ggRound(h.FL,K(x,.19,-1.04),0,0,0,10.36,3.30,.16,palette.gray,.045);
  for(let y=.30;y<3.41;y+=.22){ggBox(F,K(x,y,-.932),0,0,0,10.28,.048,.045,X('#8d9ca3'));ggBox(F,K(x,y-.033,-.925),0,0,0,10.28,.012,.04,palette.dark);}
  for(let side of [-1,1])ggBox(F,K(x+side*5.26,.15,-.84),0,0,0,.20,3.42,.24,palette.dark);
  ggRound(F,K(x,3.59,-.98),0,0,0,11.05,.26,.38,palette.dark,.06);ggRound(h.FL,K(x,.31,-.82),0,0,0,.56,.11,.08,palette.steel,.03);
 }
 ggRod(F,null,[0,3.93,-1.07],[ww,3.93,-1.07],.065,palette.dark,.065,12);
 for(let x of [8,36,64]){ggRound(F,K(x,4.0,-.96),0,0,0,5.1,.20,.63,palette.dark,.08);ggBox(h.FN,K(x,3.98,-.78),0,0,0,4.7,.025,.44,X('#fff2c8'));}
 // Start line is the only checker marking. Exactly on old start.
 const st=ggPath[0];for(let i=0;i<12;i++)for(let j=0;j<2;j++)ggBox(F,K(st.x,.018,st.z,-st.a),j*.20-.2,0,(i-5.5)*.39,.20,.008,.39,(i+j)%2?palette.black:palette.cream);
 for(const o of GG.props)if(!o.movable)ggPropR2(F,K(ggu(o.x),0,ggu(o.y),-(o.a||0)),o,h.FL,h.FC);
 // Static hazard meshes at actual collidable coordinates.
 for(const d of GG.hazards){let x=ggu(d.x),z=ggu(d.y),m=K(x,.014,z,-d.a);
  if(d.kind==='grease'){
   let mesh=ggGreaseMesh('#71502e');mesh.position.set(x,.023,z);mesh.rotation.y=-d.a;mesh.scale.set(ggu(d.rx),1,ggu(d.ry));S.add(mesh);
  }else if(d.kind==='grate'){ggRound(F,m,0,0,0,ggu(d.rx)*1.92,.025,ggu(d.ry)*1.92,palette.gray,.055);ggBox(F,m,0,.026,0,ggu(d.rx)*1.76,.006,ggu(d.ry)*1.76,palette.black);for(let i=-4;i<=4;i++)ggBox(h.FL,m,i*ggu(d.rx)/5,.033,0,.046,.023,ggu(d.ry)*1.72,palette.steel);}
  else {const r=Math.min(d.rx,d.ry)*.97;ggPropR2(F,m,{r,type:'garage-wrench'},h.FL,h.FC);}
 }
 if(GG.greaseTrail){let a=GG.greaseTrail.from,b=GG.greaseTrail.to,q=Math.atan2(b.y-a.y,b.x-a.x);ggBox(F,K(ggu((a.x+b.x)/2),.014,ggu((a.y+b.y)/2),-q),0,0,0,ggu(Math.hypot(a.x-b.x,a.y-b.y)),.017,ggu(GG.greaseTrail.r*1.4),X('#ac7844'));}
 h.ggMovable=[];for(const o of [...GG.props.filter(p=>p.movable),...GG.movable]){let g=new ze;ggPropR2(g,null,o);let mesh=h.metti(g.geo(),h.mat.opaco);mesh.position.set(ggu(o.x),0,ggu(o.y));mesh.rotation.y=-(o.a||0);h.ggMovable.push(mesh);}
 // Lift and ramps: fixed topology, no repeated mesh allocation during animation.
 h.ggLift=new Mt;S.add(h.ggLift);
 let plate=new ze,trim=new ze,steel=palette.gray;
 for(let i=0;i<32;i++){
  const u=.24+(.84-.24)*i/32,v=.24+(.84-.24)*(i+1)/32,h0=ggH(u),h1=ggH(v),
  a=ggCoord(u,-ggW),b=ggCoord(u,ggW),c=ggCoord(v,ggW),d=ggCoord(v,-ggW);
  plate.quad([a[0],h0,a[1]],[b[0],h0,b[1]],[c[0],h1,c[1]],[d[0],h1,d[1]],i%2?X('#8d9ca4'):X('#85959e'));
  // Joined side fascias, not a row of floating rectangles.
  for(const [p,q] of [[a,d],[c,b]]){let pu=p===a?h0:h1,qu=q===d?h1:h0;
   trim.quad([p[0],pu-.12,p[1]],[q[0],qu-.12,q[1]],[q[0],qu,q[1]],[p[0],pu,p[1]],palette.gray);}
  for(let side of [-1,1]){let p=ggCoord((u+v)/2,side*(ggW-.035));ggBox(trim,K(p[0],ggH((u+v)/2)+.003,p[1],-ggAngle),0,0,0,ggL*(v-u)*.98,.030,.055,palette.dark);}
  // Small raised lozenges on steel checkered plate, inside the unchanged lane.
  if(i<31)for(let k of [-.38,0,.38]){const p=ggCoord((u+v)/2,k+(i%2?.055:-.055));ggBox(trim,K(p[0],ggH((u+v)/2)+.008,p[1],-ggAngle+((i%2)?-.50:.50)),0,0,0,.16,.012,.044,X('#b3bfc5'));}
 }
 for(const v of [.25,.83]){let p=ggCoord(v,0);ggBox(trim,K(p[0],ggH(v)+.012,p[1],-ggAngle),0,0,0,.16,.016,2*ggW-.17,X('#cba54e'));}
 let deck=new xe(plate.geo(),h.mat.lucido);deck.castShadow=deck.receiveShadow=true;h.ggLift.add(deck);
 let edging=new xe(trim.geo(),h.mat.opaco);edging.castShadow=true;edging.receiveShadow=true;h.ggLift.add(edging);
 // two real scissor assemblies at existing support stations; grounded mounting
 // skids, guide rails, bolted feet, pivoted arms and hydraulic cylinders.
 h.ggArms=[];h.ggPistons=[];
 for(let u of [.46,.64]){
  for(let side of [-1,1]){
   const pt=ggCoord(u,side*.62),q=K(pt[0],0,pt[1],-ggAngle);
   ggRound(F,q,0,0,0,1.58,.075,.22,palette.red,.045);ggRound(h.FL,q,0,.078,0,1.38,.038,.12,palette.gray,.025);
   for(let x of [-.67,.67])ggCyl(h.FC,q,x,.075,0,.040,.045,palette.chrome,.04,8);
   for(let sign of [-1,1]){
    let z=new ze;ggRound(z,null,0,-.5,0,.11,1,.145,palette.red,.028);
    for(let y of [-.46,0,.46]){ggRod(z,null,[0,y,-.095],[0,y,.095],.075,palette.gray,.075,16);ggRod(z,null,[0,y,-.105],[0,y,.105],.032,palette.chrome,.032,12);}
    let mesh=new xe(z.geo(),h.mat.lucido);mesh.castShadow=true;mesh.receiveShadow=true;S.add(mesh);h.ggArms.push({mesh,x:pt[0],z:pt[1],sign});
   }
   let body=new xe(new Ve(.079,.10,.55,16),new we({color:'#a43930',roughness:.43,metalness:.20})),
       rod=new xe(new Ve(.044,.044,.54,14),new we({color:'#bcc9cf',metalness:.75,roughness:.25}));
   for(const p of [body,rod]){p.castShadow=true;S.add(p);}h.ggPistons.push({body,rod,x:pt[0],z:pt[1],side});
  }
  let p=ggCoord(u,0);ggRound(F,K(p[0],0,p[1],-ggAngle),0,0,0,.58,.085,1.54,palette.red,.045);
 }
 // physical barrier remains at RC29 helper's exact closed gate centre.
 const g=GP.gateCenter,hinge=ggCoord(.4,ggW+.08),gateM=K(hinge[0],0,hinge[1],-ggAngle),bar=new ze;
 ggRound(F,gateM,0,0,0,.29,.45,.27,palette.dark,.06);ggRound(h.FL,gateM,0,.45,0,.31,.11,.29,palette.gray,.04);
 ggRound(bar,null,0,-.06,-.77,.13,.12,1.54,palette.dark,.028);
 for(let i=0;i<9;i++)ggRound(bar,null,0,-.057,-.10-i*.167,.135,.124,.15,i%2?palette.black:palette.gold,.009);
 h.ggBarrier=new xe(bar.geo(),h.mat.opaco);h.ggBarrier.position.set(hinge[0],.49,hinge[1]);h.ggBarrier.rotation.y=-ggAngle;S.add(h.ggBarrier);
 const sig=ggCoord(.36,ggW+.35);ggRound(F,K(sig[0],0,sig[1]),0,0,0,.22,.53,.18,palette.dark,.04);
 h.ggSignal=new xe(new At(.105,16,10),new je({color:'#e84c36'}));h.ggSignal.position.set(sig[0],.58,sig[1]);S.add(h.ggSignal);
 // Reusable tyre, steel spring, spill and warning halo. All follow actual event state.
 let tr=new ze;ggWheel(tr,Me(null,.33,0,0,0,0,Math.PI/2),.80,false);
 h.ggTyre=new Mt;const tire=new xe(tr.geo(),h.mat.opaco);tire.castShadow=true;tire.receiveShadow=true;h.ggTyre.add(tire);h.ggTyreWheel=tire;S.add(h.ggTyre);
 let sp=new ze,helix=[];for(let i=0;i<=80;i++){let a=i/80*Math.PI*16;helix.push([-.54+i*1.08/80,.30*Math.cos(a),.30*Math.sin(a)]);}
 ggTube(sp,null,helix,.041,palette.chrome,80);for(let x of [-.54,.54])ggRing(sp,Me(null,x,0,0,0,0,Math.PI/2),0,0,0,.30,.043,palette.steel);
 h.ggSpring=h.metti(sp.geo(),h.mat.cromo);
 h.ggSpill=ggGreaseMesh('#81582d');S.add(h.ggSpill);
 h.ggWarning=new xe(new Lt(.7,.045,8,36).rotateX(-Math.PI/2),new je({color:'#ffd75c',transparent:true,opacity:.8}));S.add(h.ggWarning);
 for(let m of [h.ggTyre,h.ggSpring,h.ggSpill,h.ggWarning])m.visible=false;
}
const ggScene={
 sfondo:'#3f474f',strada:'#7d8181',nebbia:{colore:'#58626b',gara:[34,112],pano:[125,245]},
 cielo:['#e8f2ff','#747b81'],riflessi:{fondo:'#5c6268',luci:[[-8,10,-3,8,.35,6,'#e5f4ff',5],[9,8,3,7,.35,7,'#ffd7a5',4],[0,-3,0,20,.4,20,'#858d98',1.4]]},
 immagine:{soglia:[1.18,2.4],bagliore:[.13,.16],esposizione:.98,vignetta:.32,colore:1.08},
 ombre:{lato:22,su:22,giu:22,lontano:140,pano:2.6},freccia:'#6be1d8',
 luci:[{cielo:1.10,sole:2.85,colore:'#fff0df',da:[-25,35,-23],ambiente:.51,sera:0}],
 pano:{largo:{centro:[43.3,29.55],raggio:66,quota:70,angolo:.02,oscilla:0,guarda:[43.3,0,29.55],campo:43}},
 costruisci:ggBuild,tracce:{opaco:.25,colore:n=>n.deriva>.18&&n.speed>95?'#444349':null},
 prepara(n){n.W.contorno.uniforms.s.value=.00175;n.W.contornoForte.uniforms.s.value=.00175;},
 anima(h,p,dt,t){
  const k=p.ggGate??0;h.ggLift.scale.y=Math.max(.10,k);
  for(const a of h.ggArms){const height=.12+1.15*k,dx=Math.sqrt(Math.max(.12,1.35**2-height**2));a.mesh.position.set(a.x,height*.5,a.z);a.mesh.rotation.set(0,-ggAngle,a.sign*Math.atan2(dx,height),"YXZ");a.mesh.scale.y=1.35;}
  for(const q of h.ggPistons){const height=.16+.96*k,x=.45-.15*k,A=new C(q.x-x,.095,q.z),B=new C(q.x+x,height,q.z),v=B.clone().sub(A),n=v.clone().normalize(),rot=new ct().setFromUnitVectors(new C(0,1,0),n);
   q.body.position.copy(A.clone().addScaledVector(n,Math.min(.28,v.length()*.38)));q.body.quaternion.copy(rot);
   q.rod.position.copy(B.clone().addScaledVector(n,-Math.min(.27,v.length()*.42)));q.rod.quaternion.copy(rot);}
  h.ggBarrier.rotation.set(Math.PI*.5*k,-ggAngle,0,"YXZ");h.ggSignal.material.color.set(k>=.999?'#51e082':k>0?'#ffd55b':'#e84c36');
  p.ggMov?.forEach((q,i)=>{const m=h.ggMovable[i];if(m){m.position.set(ggu(q.x),0,ggu(q.y));m.rotation.y=-(q.a||0);}});
  const z=p.ggZone,a=p.ggActive;for(const m of [h.ggTyre,h.ggSpring,h.ggSpill,h.ggWarning])m.visible=false;
  if(a&&!z){h.ggWarning.visible=true;h.ggWarning.position.set(ggu(a.x),.038,ggu(a.y));h.ggWarning.material.opacity=.45+.4*Math.sin(t*12)**2;}
  if(z){const x=ggu(z.x),zz=ggu(z.y);if(z.kind==='tyre'){h.ggTyre.visible=true;h.ggTyre.position.set(x,.8,zz);h.ggTyre.rotation.set(0,-z.a,0);h.ggTyreWheel.rotation.x=z.roll*(z.side||1)*1.7;}
   else if(z.kind==='spring'){h.ggSpring.visible=true;h.ggSpring.position.set(x,.33+ggu(z.hop||0),zz);h.ggSpring.rotation.y=-z.a;}
   else if(z.kind==='grease-spill'){h.ggSpill.visible=true;h.ggSpill.position.set(x,.038,zz);h.ggSpill.rotation.y=-z.a;h.ggSpill.scale.set(ggu(z.rx),1,ggu(z.ry));}
  }
 }
};
const ggState={
 nuova(n,r){n.ggGate=0;n.ggMov=[];n.ggZone=null;n.ggActive=null;},
 quadro(n,r){let g=r.garagePilot;n.ggGate=g?.state==='open'?1:g?.state==='opening'?me((r.time-g.openingAt)/1.5):0;n.ggMov=(r.deskProps||[]).filter(o=>o.movable);let e=r.environmentEvents;n.ggZone=window.TTREnvironmentEvents.zone(e);n.ggActive=e?.active?.def||null;},
 quota(n,c,v,{vola,u,terra}){let t=GG.shortcutNearest(v).t;let up=(c.onBridge||c.deskExitRamp)&&t>=.24&&t<=.84;n.appoggiata=up&&!vola;n.inAlto=up||vola;return (up?ggH(t):0)+(vola?Math.sin(u*Math.PI)*.8:0);},
 suolo(x,z,n){if(!n.c?.onBridge&&!n.c?.deskExitRamp)return 0;let q=GG.shortcutNearest({x:x*45,y:z*45});return q.distance<GG.bridgeHalf+4?ggH(q.t):0;},
 olio(o){return o.deskDeck?{y:ggH(GG.shortcutNearest(o).t)+.03}:null;}
};
const ggPilotScene={T:ggT,terreno:()=>0,scena:ggScene,stato:ggState,
 telecamera:{gradi:TTR_NATIVE_RACE_ELEVATION,distanza:23,campo:28.300286203955547},
 prova:{da:{x:830,y:2282,a:0},stato:{ggGate:0,ggMov:[],ggZone:null,ggActive:null}}};


function gdHistoricFaces(type,i){
const TAU=Math.PI*2,F=Math.sin(70*Math.PI/180),Z=Math.cos(70*Math.PI/180),sub=(a,b)=>a.map((v,i)=>v-b[i]),dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>{let l=Math.hypot(...a)||1;return a.map(v=>v/l)},light=unit([-.58,-.52,.88]);
function shade(c,k){return '#'+c.slice(1).match(/../g).map(v=>Math.max(0,Math.min(255,Math.round(parseInt(v,16)*k))).toString(16).padStart(2,'0')).join('')}
function builder(){let faces=[];function face(v,c){faces.push({v,c});}
 function solid(v,ids,c){let mid=[0,1,2].map(i=>v.reduce((s,p)=>s+p[i],0)/v.length);for(let ix of ids){let a=ix.map(i=>v[i]);if(dot(cross(sub(a[1],a[0]),sub(a[2],a[0])),sub(mid,a[0]))>0)a.reverse();face(a,c)}}
 // Bevelled rounded cuboid, ring corners in winding order.
 // The profiles explicitly follow the outer surface then the inner surface,
 // so recessed rims and open vessels are real geometry rather than painted circles.
 function lathe(x,y,profile,n=32){const rings=profile.map(([r,z])=>Array.from({length:n},(_,i)=>[x+r*Math.cos(i*TAU/n),y+r*Math.sin(i*TAU/n),z]));for(let k=0;k<rings.length-1;k++)for(let i=0;i<n;i++)face([rings[k][i],rings[k][(i+1)%n],rings[k+1][(i+1)%n],rings[k+1][i]],profile[k][2]);}
 function disk(x,y,z,r,c,n=32){face(Array.from({length:n},(_,i)=>[x+r*Math.cos(i*TAU/n),y+r*Math.sin(i*TAU/n),z]),c)}
 function cyl(a,b,r,c,r2=r,n=16){let d=unit(sub(b,a)),u=unit(cross(d,Math.abs(d[2])>.9?[0,1,0]:[0,0,1])),v=cross(d,u),vs=[];for(let [p,rad] of [[a,r],[b,r2]])for(let i=0;i<n;i++){let t=i*TAU/n;vs.push(p.map((x,j)=>x+rad*(u[j]*Math.cos(t)+v[j]*Math.sin(t))))}let ids=[Array.from({length:n},(_,i)=>i),Array.from({length:n},(_,i)=>i+n)];for(let i=0;i<n;i++)ids.push([i,(i+1)%n,(i+1)%n+n,i+n]);solid(vs,ids,c)}
 function tube(ps,r,c,n=12){for(let i=1;i<ps.length;i++)cyl(ps[i-1],ps[i],r,c,r,n)}
 function bevel(x,y,z,w,l,h,c,r=Math.min(w,l)*.12){let v=[],ids=[],be=Math.min(3,w*.16,l*.16,h*.23),n=20;for(let [zz,ins] of [[-h/2,be],[-h/2+be,0],[h/2-be,0],[h/2,be]]){let X=w/2-ins,Y=l/2-ins,R=Math.max(.2,Math.min(X,Y,r-ins*.45));for(let k=0;k<4;k++){let a=k*Math.PI/2,xx=(k===0||k===3?1:-1)*(X-R),yy=(k<2?1:-1)*(Y-R);for(let j=0;j<5;j++){let t=a+j*Math.PI/8;v.push([x+xx+R*Math.cos(t),y+yy+R*Math.sin(t),z+zz]);}}}ids.push(Array.from({length:n},(_,i)=>i),Array.from({length:n},(_,i)=>i+3*n));for(let k=0;k<3;k++)for(let i=0;i<n;i++)ids.push([k*n+i,k*n+(i+1)%n,(k+1)*n+(i+1)%n,(k+1)*n+i]);solid(v,ids,c)}
 function blob(p,rx,ry,rz,c,yaw=0){let v=[],ids=[],n=12,m=7;for(let j=0;j<=m;j++){let a=-Math.PI/2+Math.PI*j/m;for(let i=0;i<n;i++){let t=i*TAU/n,X=rx*Math.cos(a)*Math.cos(t),Y=ry*Math.cos(a)*Math.sin(t);v.push([p[0]+X*Math.cos(yaw)-Y*Math.sin(yaw),p[1]+X*Math.sin(yaw)+Y*Math.cos(yaw),p[2]+rz*Math.sin(a)])}}for(let j=0;j<m;j++)for(let i=0;i<n;i++)ids.push([j*n+i,j*n+(i+1)%n,(j+1)*n+(i+1)%n,(j+1)*n+i]);solid(v,ids,c)}
 function leaf(a,b,w,c){let d=sub(b,a),n=unit([-d[1],d[0],0]),m=a.map((v,i)=>v+d[i]*.54),l=m.map((v,i)=>v+n[i]*w),r=m.map((v,i)=>v-n[i]*w),ridge=[m[0],m[1],m[2]+w*.45];face([a,l,ridge],shade(c,.78));face([l,b,ridge],c);face([b,r,ridge],shade(c,1.10));face([r,a,ridge],c);face([a,r,b,l],shade(c,.75));}
 return {faces,face,solid,lathe,disk,cyl,tube,bevel,blob,leaf};}
function flower(B,x,y,z,h,c,i){let {cyl,leaf,blob}=B,tx=x+Math.sin(i*2.7)*7,ty=y+Math.cos(i*2.1)*7; cyl([x,y,z],[tx,ty,z+h],1.7,'#437e39',1.2,8);for(let k=0;k<2;k++){let a=i*2.4+k*2.7;leaf([x,y,z+8+k*7],[x+Math.cos(a)*14,y+Math.sin(a)*14,z+14+k*7],5,'#519649')};let n=6;for(let j=0;j<n;j++){let a=j*TAU/n;blob([tx+Math.cos(a)*7,ty+Math.sin(a)*7,z+h],7,4.7,2.4,c,a)}blob([tx,ty,z+h+2],4.6,4.6,3,'#e7aa37')}
function foliage(B,x,y,z,r,style,i){const {leaf,blob}=B;if(style===1){for(let k=0;k<11;k++){let a=k*2.39996,rr=r*(.25+.68*(k%4)/3);blob([x+Math.cos(a)*rr,y+Math.sin(a)*rr,z+12+((k*7)%23)],r*.40,r*.32,15,['#427b3c','#599847','#75aa50'][k%3],a);}}else if(style===2){for(let k=0;k<13;k++){let a=k*2.39996,rr=r*(k<6?.9:.58);leaf([x,y,z+4],[x+Math.cos(a)*rr,y+Math.sin(a)*rr,z+8+(k<6?9:24)],r*.20,['#518d70','#76ae80','#8cc190'][k%3]);}}else{for(let k=0;k<12;k++){let a=k*2.39996;leaf([x,y,z],[x+Math.cos(a)*r*.90,y+Math.sin(a)*r*.90,z+20+(k%4)*6],r*.14,['#357843','#559b4a','#6eac52'][k%3]);}const colors=[['#edb34d','#fff0be','#e98a91'],['#dc6890','#f4be68','#e7dfb4'],['#b28ad6','#f5e1b5','#e68fbd']][i%3];for(let k=0;k<6;k++){let a=k*TAU/6+.3;flower(B,x+Math.cos(a)*r*.54,y+Math.sin(a)*r*.54,z,35+(k%3)*8,colors[k%3],i+k);}}}
function pot(B,i,bloom=false){let {lathe,disk}=B;let palettes=[['#b85c39','#ce7950','#dc9a66','#764533'],['#557f8b','#6d9fac','#92bfc7','#355b65'],['#bda17a','#d2ba92','#e9d8b5','#806a52'],['#95634d','#b3836a','#d9ad8b','#674b3e']],p=palettes[i%4],r=i%3===1?41:46,h=i%3===2?43:53;lathe(0,0,[[r*.67,0,p[0]],[r*.72,5,p[1]],[r*.92,h-9,p[0]],[r*.95,h-7,p[1]],[r*1.03,h-3,p[1]],[r*1.04,h+4,p[2]],[r*.97,h+7,p[2]],[r*.81,h+7,p[3]],[r*.80,h-3,p[0]],[r*.74,h-13,p[3]]]);disk(0,0,h-12,r*.75,'#594332');for(let k=0;k<12;k++){let a=k*2.4;B.blob([Math.cos(a)*r*.6,Math.sin(a)*r*.6,h-10],3,2,1.2,'#947551',a)}foliage(B,0,0,h-10,r*.77,bloom?0:i%5===1?1:i%5===3?2:0,i);if(bloom){const colors=['#efc34f','#db5147','#b084d5'];for(let j=0;j<3;j++){const a=j*TAU/3+i*.4;flower(B,Math.cos(a)*r*.35,Math.sin(a)*r*.35,h-10,52+j*8,colors[(i+j)%3],i+j+10);}}}
function watering(B){let {lathe,disk,cyl,tube,bevel}=B;let c='#4c9f96',hi='#78b9ad',dark='#2c6e69';lathe(0,0,[[35,0,dark],[42,5,c],[44,12,c],[45,48,c],[40,58,hi],[32,65,hi],[17,67,dark],[16,57,dark]]);disk(0,0,57,16,'#284d4b');lathe(0,0,[[18,64,hi],[19,70,hi],[16,72,hi],[13,72,dark],[13,65,dark]]);let ps=[];for(let i=0;i<=22;i++){let a=-1.38+2.76*i/22;ps.push([32+44*Math.cos(a),0,34+32*Math.sin(a)])}tube(ps,6.8,dark);tube(ps.map(p=>[p[0],p[1]-1,p[2]+1]),4.9,c);cyl([-31,0,18],[-60,0,31],12,c,9);cyl([-60,0,31],[-85,0,59],9,c,6);cyl([-85,0,59],[-96,0,62],6,hi,13);cyl([-96,0,62],[-100,0,64],13,'#c7d7c3',12);for(let j=0;j<7;j++){let a=j*TAU/7;B.blob([-101,Math.cos(a)*8,65+Math.sin(a)*8],1.2,1.2,1.2,'#355d5c');}bevel(0,37,30,27,3,14,'#e9dcb5',3);}
function planter(B,i){let {face,bevel}=B;let c=i%2?'#b87949':'#a46b46',top='#d6a06a',dark='#79543b';function ring(w,l,z){return [[-w,-l,z],[w,-l,z],[w,l,z],[-w,l,z]]}let R=[ring(65,24,0),ring(75,31,34),ring(77,33,38),ring(65,23,38),ring(62,21,24)];for(let k=0;k<R.length-1;k++)for(let j=0;j<4;j++)face([R[k][j],R[k][(j+1)%4],R[k+1][(j+1)%4],R[k+1][j]],[c,top,top,dark][k]);face(R.at(-1),'#614735');for(let x of [-45,0,45])foliage(B,x,0,25,20,0,i+Math.round(x/45)+3);for(let x of [-45,45])bevel(x,0,3,15,50,5,dark,2);}
function barrow(B){let {face,cyl,tube,bevel,blob}=B,c='#5b9c84',rim='#84c5a5',dark='#345d53';// wheel and axle, real cylinder aligned across the chassis
cyl([-64,-12,17],[-64,12,17],17,'#303a3b',17,24);cyl([-64,-14,17],[-64,-12,17],10,'#9baba7');cyl([-64,12,17],[-64,14,17],10,'#9baba7');cyl([-64,-15,17],[-64,-14,17],4,'#596869');cyl([-64,14,17],[-64,15,17],4,'#596869');for(let s of [-1,1]){tube([[-65,s*12,18],[-30,s*21,26],[28,s*22,29],[88,s*28,49]],3.8,'#465b55');tube([[14,s*22,27],[21,s*28,4],[33,s*28,4],[42,s*23,33]],3.5,'#495d53');cyl([72,s*26,44],[91,s*29,50],5.4,'#7b5737');}
const ring=(x1,x2,w,z)=>[[x1,-w,z],[x2,-w,z],[x2,w,z],[x1,w,z]];let R=[ring(-43,29,18,24),ring(-65,48,35,55),ring(-67,50,37,59),ring(-58,42,30,59),ring(-40,27,16,30)];for(let k=0;k<R.length-1;k++)for(let j=0;j<4;j++)face([R[k][j],R[k][(j+1)%4],R[k+1][(j+1)%4],R[k+1][j]],[c,rim,rim,dark][k]);face(R.at(-1),'#674c35');for(let k=0;k<18;k++){let x=-34+k%6*11,y=-11+Math.floor(k/6)*10;blob([x,y,34+(k%4)],9,7,5,['#76563b','#92704b','#b48a5d'][k%3]);}}
function bag(B){let {bevel,blob,face}=B;bevel(0,0,13,116,76,26,'#d4b27b',14);bevel(0,-37,12,105,6,6,'#ac8c5c',2);bevel(0,37,12,105,6,6,'#ac8c5c',2);bevel(0,0,25,89,55,1.3,'#e9d4a0',3);bevel(-26,0,26,25,44,1,'#577e48',2);for(let i=0;i<4;i++)B.leaf([-26,5,27],[-26+Math.sin(i*1.8)*11,-10+Math.cos(i*1.8)*10,28],3.7,'#aec779');for(let i=0;i<4;i++)bevel(12, -14+i*9,26.2,30-(i%2)*7,2.8,1,'#6d7652',.5);}
function rake(B){let {cyl,bevel,tube}=B;cyl([-76,0,5],[54,0,8],4.8,'#bd8b52',4.5);cyl([-78,0,5],[-58,0,5],5.6,'#426e4e');bevel(58,0,8,12,78,7,'#a2b3ad',3);for(let i=-4;i<=4;i++)tube([[61,i*8,9],[76,i*8,9],[79,i*8,2]],2.6,'#889f96',8);}
function bucket(B){const {lathe,disk,tube,cyl}=B;let c='#849c9d',hi='#c4d2cc',dark='#4c6566';lathe(0,0,[[31,0,dark],[35,4,c],[44,56,c],[46,58,hi],[46,63,hi],[41,65,hi],[40,58,dark],[34,10,dark]]);disk(0,0,10,34,'#547373');lathe(0,0,[[36,11,'#6ca8b0'],[36,20,'#6ca8b0']]);disk(0,0,20,36,'#78b6bf');for(let side of [-1,1])cyl([side*43,-2,49],[side*47,-2,49],5,dark);let ps=[];for(let i=0;i<=24;i++){let a=Math.PI*i/24;ps.push([46*Math.cos(a),0,49+49*Math.sin(a)])}tube(ps,2.4,'#a4b8b2',9);tube(ps.slice(9,16),4.4,'#5d735e',10);}
function stacked(B){let {lathe,disk}=B;for(let j=0;j<3;j++){let r=44-j*4,z=j*21,c=['#bf6c42','#cc7d52','#d18b5d'][j];lathe(0,0,[[r*.66,z,c],[r*.7,z+5,c],[r*.90,z+38,c],[r,z+42,'#e1a574'],[r,z+48,'#d68c5f'],[r*.82,z+50,'#c27b4f'],[r*.8,z+40,'#8a513b'],[r*.69,z+7,'#88513a']]);if(j===2)disk(0,0,z+7,r*.69,'#8f5b40');}}
function reel(B){let {cyl,tube,bevel}=B;for(let s of [-1,1]){tube([[-49,s*30,6],[0,s*30,50],[49,s*30,6],[-49,s*30,6]],4.8,'#54736a');cyl([0,s*31,50],[0,s*39,50],38,'#5f7770',38,28);cyl([0,s*39,50],[0,s*41,50],32,'#8ea89a',32,28);cyl([0,s*41,50],[0,s*43,50],11,'#49685c');}cyl([0,-30,50],[0,30,50],25,'#355d47',25,24);let ps=[];for(let j=0;j<=210;j++){let a=j/210*8*TAU;ps.push([28*Math.cos(a),-27+54*j/210,50+28*Math.sin(a)])}tube(ps,4.2,'#548c4c',8);tube([[0,42,50],[18,50,50],[18,55,63]],3.8,'#82968b');cyl([18,55,63],[18,68,63],5,'#3b5f49');tube([[0,17,78],[-10,16,88],[-30,23,78],[-52,27,64]],4.2,'#669b52');cyl([-52,27,64],[-60,30,61],6,'#a5ae8d',5);}
function looseStone(B,i,large){const colors=['#a9a99c','#b9ac92','#929d9e','#b6ad98'],c=colors[i%4],n=9,rings=[[.72,0],[1,.21],[.88,.59],[.57,.96],[.12,1.08]],v=[],ids=[];for(const [rad,z] of rings)for(let k=0;k<n;k++){let a=k*TAU/n+z*.16,rr=rad*(1+.11*Math.sin(k*2.7+i*2.1));v.push([rr*Math.cos(a)*25,rr*Math.sin(a)*21,z*(large?29:19)*(1+.12*Math.sin(k*1.7+i))]);}ids.push(Array.from({length:n},(_,i)=>i),Array.from({length:n},(_,i)=>i+(rings.length-1)*n));for(let j=0;j<rings.length-1;j++)for(let k=0;k<n;k++){const a=j*n+k,b=j*n+(k+1)%n;ids.push([a,b,b+n],[a,b+n,a+n]);}B.solid(v,ids,c);}
function shardMesh(B,i){const n=6,outer=[],inner=[],col=['#c67b50','#d49062','#b86a43','#dc9869'][i%4];for(let j=0;j<=n;j++){const a=-.8+1.6*j/n,z=2+7*Math.abs(j/n-.5)*2+(j%2)*2;outer.push([Math.sin(a)*23,Math.cos(a)*23-16,z]);inner.push([Math.sin(a)*23,Math.cos(a)*23-16-5,z]);}for(let j=0;j<n;j++){const a=outer[j],b=outer[j+1],c=inner[j+1],d=inner[j],bottom=p=>[p[0],p[1],0];B.solid([a,b,c,d,bottom(a),bottom(b),bottom(c),bottom(d)],[[0,1,2,3],[4,7,6,5],[0,4,5,1],[1,5,6,2],[2,6,7,3],[3,7,4,0]],col);}}
// Closed pole triangles avoid zero-area quads that the back-face culler discarded.
function acornLathe(B,profile,n=32){const rings=profile.map(([r,z])=>Array.from({length:n},(_,i)=>[r*Math.cos(i*TAU/n),r*Math.sin(i*TAU/n),z]));for(let k=0;k<rings.length-1;k++)for(let i=0;i<n;i++){const j=(i+1)%n,a=rings[k][i],b=rings[k][j],c=rings[k+1][j],d=rings[k+1][i];if(profile[k][0]===0)B.face([a,c,d],profile[k][2]);else if(profile[k+1][0]===0)B.face([a,b,c],profile[k][2]);else B.face([a,b,c,d],profile[k][2]);}}
function acornMesh(B){acornLathe(B,[[0,-5,'#542b16'],[5,-1,'#753c1e'],[12,5,'#944522'],[19,13,'#b2602e'],[23,23,'#c27b3b'],[23,33,'#a45a29'],[18,41,'#82431f'],[0,44,'#743b20']]);acornLathe(B,[[0,29,'#533923'],[23,29,'#573923'],[27,34,'#65432e'],[26,41,'#745039'],[18,48,'#65432e'],[6,50,'#50331f'],[0,50,'#50331f']]);for(let j=0;j<3;j++){const n=14-j*2,rad=[25,24,16][j],z=[34,41,46][j];for(let k=0;k<n;k++){let a=(k+.5*(j%2))*TAU/n;B.blob([Math.cos(a)*rad,Math.sin(a)*rad,z],4,3.8,2.4,['#99704a','#765035','#ab8053'][j],a);}}B.cyl([0,0,49],[3,0,58],3.4,'#69401f',2.4,10);}
function sprinklerMesh(B){const {lathe,cyl,bevel,blob}=B;lathe(0,0,[[18,0,'#2d5550'],[22,3,'#46776d'],[22,7,'#46776d'],[15,10,'#8eaca1'],[11,11,'#3b5f59'],[11,14,'#3b5f59']],24);cyl([0,0,12],[0,0,32],8,'#657c72',8,20);lathe(0,0,[[11,28,'#34564f'],[14,31,'#587d6d'],[14,36,'#96b6a1'],[11,40,'#b5caba'],[4,41,'#476356']],24);for(const d of [-1,1]){cyl([0,0,35],[d*17,0,35],4,'#a2b3a5',4,12);cyl([d*17,0,35],[d*20,0,38],4,'#b6ad74',3,12);}cyl([0,0,39],[0,0,43],4,'#344e46',3,14);}
function tapMesh(B){const {lathe,cyl,tube,bevel,blob}=B;const metal='#8dada5',brass='#bf9a54';bevel(-34,0,3,28,30,6,'#7c847b',4);for(const x of [-43,-25])for(const y of [-10,10])cyl([x,y,5],[x,y,8],2,'#ced4c6',2,8);cyl([-34,0,5],[-34,0,50],6,metal,6,20);cyl([-34,0,8],[-34,0,15],9,'#687d72',9,20);cyl([-34,0,47],[-34,0,54],9,brass,9,20);tube([[-34,0,52],[-24,0,52],[-15,0,48],[-10,0,39],[-8,0,22],[-8,0,8]],5,brass,18);cyl([-8,0,7],[0,0,5],7,'#d7b66c',7,18);cyl([-8,0,10],[-8,0,16],8,'#947441',8,18);cyl([-34,0,55],[-34,0,64],3,'#737b6d',3,12);bevel(-34,0,65,28,7,5,'#c24b3b',3);blob([-34,0,65],5,5,4,'#d77755');}
function newLooseMesh(B,type){
 if(type==='sugar'){B.bevel(0,0,19,37,37,37,'#f3eddb',3);for(let i=0;i<32;i++){const x=((i*19)%31)-15,y=((i*13)%31)-15;B.bevel(x,y,37.7,2.1,2.1,1.3,i%3?'#fff9ec':'#d7cdb5',.25);}}
 if(type==='fountain-pen'){B.cyl([-49,0,9],[26,0,9],8,'#26384c',9,20);B.cyl([8,0,9],[53,0,9],10,'#344e67',9,20);for(const x of [9,15,48])B.cyl([x,0,9],[x+2.7,0,9],10.4,'#c7a85f',10.4,20);B.cyl([-53,0,9],[-49,0,9],4,'#bca16b',8,20);B.bevel(29,0,20,27,3,3,'#e1bd6e',1);}
 if(type==='paper'){const n=14,m=8,v=[],ids=[];for(let j=0;j<=m;j++){const a=-Math.PI/2+j*Math.PI/m;for(let i=0;i<n;i++){const t=i*TAU/n,k=1+.14*Math.sin(i*2.7+j*3.1)+.09*Math.cos(i*1.4-j*2.1);v.push([24*k*Math.cos(a)*Math.cos(t),24*k*Math.cos(a)*Math.sin(t),25+23*k*Math.sin(a)]);}}for(let j=0;j<m;j++)for(let i=0;i<n;i++){const a=j*n+i,b=j*n+(i+1)%n,c=(j+1)*n+(i+1)%n,d=(j+1)*n+i;B.solid(v,[[a,b,c],[a,c,d]],['#eeeae0','#c7c8c0','#faf7e9','#d9d9cf'][(i+j*3)%4]);}}
 if(type==='spring'){const ps=[];for(let j=0;j<=100;j++){const t=j/100,a=t*TAU*5;ps.push([-31+t*62,16*Math.cos(a),20+16*Math.sin(a)]);}B.tube(ps,3.8,'#9aabb7',8);}
 if(type==='tipped-drum'){const bands=[[-42,38],[-41,41],[-36,39],[-20,39],[-18,43],[-13,43],[-11,39],[13,39],[15,43],[20,43],[22,39],[36,39],[39,41],[42,41]];for(let i=1;i<bands.length;i++){const [x0,r0]=bands[i-1],[x1,r1]=bands[i];B.cyl([x0,0,43],[x1,0,43],r0,i%3===0?'#b97b36':'#d79e49',r1,32);}B.cyl([42,0,43],[43,0,43],37,'#714c2d',37,32);B.cyl([43,0,43],[44,0,43],33,'#cb964b',33,32);B.cyl([44,8,14],[46,8,14],9,'#303238',9,20);B.cyl([44,0,60],[47,0,60],6,'#a7a5a0',6,16);B.bevel(0,-37,43,33,3,25,'#e9d39f',3);}
}
let B=builder();switch(type){case'tap':tapMesh(B);break;case'sprinkler':sprinklerMesh(B);break;case'rock':looseStone(B,i,true);break;case'pebble':looseStone(B,i,false);break;case'shard':shardMesh(B,i);break;case'acorn':acornMesh(B);break;case'sugar':case'fountain-pen':case'paper':case'spring':case'tipped-drum':newLooseMesh(B,type);break;case'pot':pot(B,i);break;case'flowerpot':pot(B,i,true);break;case'watering':watering(B);break;case'planter':planter(B,i);break;case'barrow':barrow(B);break;case'bag':bag(B);break;case'rake':rake(B);break;case'bucket':bucket(B);break;case'stacked':stacked(B);break;case'reel':reel(B);break;default:pot(B,i)}return B.faces;
}
/* Native Giardino R1: old model faces re-used as real 3D surfaces; shared course geometry. */
const GD=window.Garden,GT=window.TTRGardenTrack,GDP=window.TTRGardenPilot,gdUnit=n=>n/45;
const gdP=GT.points.map((q,i)=>{const a=GT.tangent(i/GT.points.length);return{x:gdUnit(q.x),z:gdUnit(q.y),a,nx:-Math.sin(a),nz:Math.cos(a),w:gdUnit(GT.laneHalf),h:0,i,s:i/GT.points.length*gdUnit(GT.length)}});
const gdT={P:gdP,N:gdP.length,LUNG:gdUnit(GT.length),passo:gdUnit(GT.length)/gdP.length,sDi:p=>p*gdUnit(GT.length)};
const gdC={soil:X('#937151'),wood:X('#a56b3b'),dark:X('#514235'),plank:X('#c18b54'),rim:X('#e7dec6'),blue:X('#537ba0'),stone:X('#c4b799'),grass:X('#5c8645'),leaf:X('#447a3e'),metal:X('#a8b5a2')};
const gdHeight=(b,t)=>gdUnit(b.id==='upper-bridge'?GD.bridgeHeight(t):GD.saucerHeight(t));
function gdCoord(b,t,d=0){const p=b.point(t),a=GDP.tangent(b,t);return [gdUnit(p.x-Math.sin(a)*d),gdHeight(b,t),gdUnit(p.y+Math.cos(a)*d)];}
function gdTexture(){return it(2048,1536,(c,w,h)=>{
 c.save();c.scale(w/GD.W,h/GD.H);let rnd=Sr(2606);
 const grad=c.createLinearGradient(0,0,GD.W,GD.H);grad.addColorStop(0,'#658c47');grad.addColorStop(.52,'#557b3e');grad.addColorStop(1,'#416535');c.fillStyle=grad;c.fillRect(0,0,GD.W,GD.H);
 for(let i=0;i<32000;i++){let x=rnd()*GD.W,y=rnd()*GD.H;c.fillStyle=['#486e3d45','#b5c97640','#56733b42','#d2dd8630'][i%4];c.fillRect(x,y,1+rnd()*3,2+rnd()*9);}
 function path(ps){c.beginPath();ps.forEach((v,i)=>{let x=v.x??v[0],y=v.y??v[1];i?c.lineTo(x,y):c.moveTo(x,y)});c.closePath();}
 // Worn soil trails under the main path, continuous and at ground elevation.
 for(const b of GD.shortcuts){c.beginPath();for(let i=0;i<=200;i++){const p=b.point(i/200);i?c.lineTo(p.x,p.y):c.moveTo(p.x,p.y);}c.lineCap='round';c.lineJoin='round';c.lineWidth=b.half*2;c.strokeStyle='#a48e6b';c.stroke();}
 const pathRoute=()=>{path(GD.main.s);c.lineJoin='round';c.lineCap='round';};
 pathRoute();c.lineWidth=GD.half*2+30;c.strokeStyle='#7d8154';c.stroke();pathRoute();c.lineWidth=GD.half*2+10;c.strokeStyle='#b9a17c';c.stroke();pathRoute();c.lineWidth=GD.half*2;c.strokeStyle='#b9aa90';c.stroke();
 // Actual paving polygons, not a painted asphalt ribbon. Surface texture kept consistent with physics.
 const pv=window.GardenPaving;path(pv.outline);c.fillStyle='#ada089';c.fill();
 for(let [i,a] of pv.tiles.entries()){path(a);c.fillStyle=['#d3c4a8','#d9cdb6','#cab99e','#b9ac92','#e0d1b3'][i%5];c.fill();c.strokeStyle='#95896f';c.lineWidth=1.5;c.stroke();}
 for(const a of pv.dirt){path(a);c.fillStyle='#967351';c.fill();}
 const strip=(r,width,color)=>{c.beginPath();let n=110;for(let i=0;i<=n;i++){let p=GD.main.point(r.start+(r.end-r.start)*i/n);i?c.lineTo(p.x,p.y):c.moveTo(p.x,p.y)}c.lineCap='round';c.lineJoin='round';c.strokeStyle=color;c.lineWidth=width;c.stroke();};
 strip(GD.damp,GD.half*1.22,'#8e8066');strip(GD.hose,GD.half*.95,'#7f965a');strip(GD.pebbles,GD.half*1.60,'#b7b2a1');
 for(let i=0;i<13500;i++){let x=rnd()*GD.W,y=rnd()*GD.H;let n=GD.main.nearest({x,y});if(n.distance>GD.half-3)continue;c.fillStyle=['#765e3e28','#f7edd129','#897f662b','#695b4421'][i%4];c.fillRect(x,y,1+rnd()*4,1+rnd()*3);}
 // Water depression, submerged dark base, no false drivable edge.
 // Soil beds beneath the original props, with non-colliding low moss details.
 for(const [i,o] of GT.props.entries()){let r=o.r*.9;c.beginPath();c.ellipse(o.x,o.y,r,r*.75,(i%5)*.24,0,Math.PI*2);c.fillStyle='#706d45';c.fill();for(let k=0;k<52;k++){let a=rnd()*Math.PI*2,rr=Math.sqrt(rnd())*r*.84;c.fillStyle=k%3?'#92805b':'#514c36';c.fillRect(o.x+Math.cos(a)*rr,o.y+Math.sin(a)*rr*.74,3+rnd()*5,2+rnd()*4);}}
 const p=GD.pond;c.beginPath();c.ellipse(p.x,p.y,p.rx,p.ry,0,0,Math.PI*2);c.fillStyle='#466f67';c.fill();
 const st=GD.main.point(0),a=GD.tangent(0);c.save();c.translate(st.x,st.y);c.rotate(a);for(let i=0;i<12;i++)for(let j=0;j<2;j++){c.fillStyle=(i+j)%2?'#50483d':'#e5dfc9';c.fillRect(-18+j*18,-GD.half+i*GD.half/6,18,GD.half/6);}c.restore();c.restore();
});}
function gdBake(z,m,kind,i,r,roll=false){
 let faces=gdHistoricFaces(kind,i),all=faces.flatMap(f=>f.v),rad=Math.max(1,...all.map(p=>Math.hypot(p[0],p[1]))),minz=Math.min(0,...all.map(p=>p[2])),scale=r/rad;
 // Mesh builder's source uses Z up. Preserve winding with a right-handed mapping.
 for(const f of faces){let v=f.v.map(p=>z.v3(m,[p[0]*scale,(p[2]-minz)*scale,-p[1]*scale])),col=X(f.c);
  for(let j=1;j<v.length-1;j++)z.tri(v[0],v[j],v[j+1],col);
 }
}
function gdMesh(h,type,i,r){let z=new ze;gdBake(z,null,type,i,r);return h.metti(z.geo(),h.mat.opaco);}
const gdTube=(z,pts,r,col,n=16)=>ggTube(z,null,pts,r,col,n);
function gdBranchDeck(h,b){
 const F=h.FO,metal=h.FL,wood=b.id==='upper-bridge';let count=wood?56:92,co=wood?gdC.wood:gdC.rim;
 // Continuous real ramp mesh follows exact eased height and variable half-width.
 for(let i=0;i<count;i++){
  const u=i/count,v=(i+1)/count;if(wood?(v<.21||u>.79):(v<.37||u>.67))continue;const w=b.halfAt(u),w2=b.halfAt(v),a=gdCoord(b,u,-w),bb=gdCoord(b,u,w),c=gdCoord(b,v,w2),d=gdCoord(b,v,-w2),z=wood?F:metal;
  // Raise the visible surface by 0.8 world units: eliminate coplanar z-fighting.
  for(const p of [a,bb,c,d])p[1]+=.019;
  const col=wood?[X('#96734d'),X('#8d6945'),X('#a58157'),X('#92744f')][i%4]:X('#ded7c3');
  z.quad(a,bb,c,d,col);
  for(const [p,q] of [[a,d],[c,bb]]){const p0=[p[0],Math.max(.004,p[1]-.08),p[2]],q0=[q[0],Math.max(.004,q[1]-.08),q[2]];F.quad(p0,q0,q,p,wood?gdC.dark:gdC.blue);}
  if(wood&&u>.20&&v<.80){
   const q=gdCoord(b,(u+v)/2),ang=GDP.tangent(b,(u+v)/2),m=K(q[0],q[1]+.025,q[2],-ang);
   // Each board has a thin dark joint, subtly highlighted grain and recessed fasteners.
   ggBox(F,m,0,0,0,.020,.013,gdUnit(w*2-3),X('#5e4d38'));
   ggBox(F,m,-.045,.007,0,.012,.008,gdUnit(w*2-7),X('#b28e62'));
   for(let side of [-1,1]){ggCyl(F,m,.050,.006,side*gdUnit(w-5),.016,.009,X('#6d7069'),.016,6);}
  }
 }
 if(wood){
  // Curved timber stringers below both sides; no changes to deck edge, ramp gradient or rail collision.
  const railStart=GD.bridgeRail.start,railEnd=GD.bridgeRail.end;
  for(let side of [-1,1]){
    const str=Array.from({length:45},(_,i)=>{let u=.22+.56*i/44,p=gdCoord(b,u,side*31);p[1]=Math.max(.05,p[1]-.11);return p;});
    gdTube(F,str,.082,X('#64482e'),44);
    const cap=str.map(p=>[p[0],p[1]+.075,p[2]]);gdTube(F,cap,.037,X('#bc9b70'),44);
    // In-water deck support uprights and visible braces, safely beneath actual drive surface.
    for(const u of [.31,.49,.68]){let p=gdCoord(b,u,side*27),ang=GDP.tangent(b,u),m=K(p[0],0,p[2],-ang),hgt=p[1];
      ggRound(F,m,0,.015,0,.17,Math.max(.15,hgt-.080),.16,X('#6d4e32'),.026);
      ggRound(F,m,0,.025,0,.25,.10,.24,X('#74573c'),.035);
      ggRound(F,m,0,hgt-.16,0,.25,.09,.24,X('#99734b'),.027);
      const q=gdCoord(b,u+.028,side*27);
      ggRod(F,null,[p[0],Math.max(.12,hgt-.48),p[2]],[q[0],q[1]-.14,q[2]],.036,X('#785837'),.036,8);
    }
    // Narrow, rounded posts and two continuous gently curving rails match original 36-unit rail offset.
    for(const u of [.30,.38,.46,.54,.62,.70]){
      const p=gdCoord(b,u,side*GD.bridgeRail.offsetAt(u)),ang=GDP.tangent(b,u),m=K(p[0],p[1],p[2],-ang);
      ggRound(F,m,0,0,0,.12,.43,.14,X('#80603c'),.023);
      ggRound(F,m,0,.405,0,.17,.052,.17,X('#b7976a'),.025);
      ggCyl(F,m,0,.07,0,.031,.019,X('#656c65'),.031,8);
    }
    for(const [hgt,r,col] of [[.37,.047,X('#a48053')],[.16,.031,X('#8e6d47')]]){
      const pts=Array.from({length:34},(_,i)=>{let u=railStart+(railEnd-railStart)*i/33,p=gdCoord(b,u,side*GD.bridgeRail.offsetAt(u));p[1]+=hgt;return p;});
      gdTube(F,pts,r,col,33);
    }
  }
  // Transverse beams under the span, visible from the edge without obstructing the road.
  for(let u of [.32,.49,.68]){const p=gdCoord(b,u),ang=GDP.tangent(b,u);ggRound(F,K(p[0],p[1]-.18,p[2],-ang),0,0,0,.22,.11,gdUnit(71),X('#745333'),.024);}
 }else{
  // Ceramic saucer: actual circular top and glazed curved coloured rim with open entry/exit sectors.
  const q=GD.saucerCenter,r=gdUnit(GD.saucerRadius),m=K(gdUnit(q.x),0,gdUnit(q.y)),base=gdUnit(28);
  metal.tornio(m,[[r*.82,.06],[r*.92,.14],[r*.98,.36],[r,.55],[r*.975,base],[r*.92,base-.035]],48,gdC.rim,{ao:.8,su:1.04});
  // Surface follows driveable branch, clear not fake collision. Glazed blue band on sides below the surface.
  metal.tornio(m,[[r*.90,.17],[r*.96,.28],[r*.985,.36]],48,gdC.blue,{ao:.8});
  for(const rr of [r*.86,r*.92])metal.da(K(gdUnit(q.x),gdUnit(32)+.024,gdUnit(q.y)),new Lt(rr,.017,5,64).rotateX(-Math.PI/2),gdC.blue,{ao:.88});
  // Tiny floral motif deliberately confined to underside/rim, not a driving arrow.
  for(let k=0;k<12;k++){let a=2*Math.PI*k/12;const x=gdUnit(q.x)+Math.cos(a)*r*.965,z=gdUnit(q.y)+Math.sin(a)*r*.965;ggCyl(metal,K(x,.32,z),0,0,0,.036,.027,gdC.rim,.036,10);}
 }
}
function gdBuild(h){
 const S=h.S,F=h.FO,ww=gdUnit(GD.W),hh=gdUnit(GD.H),tex=gdTexture();
 let base=h.metti(new tt(ww,hh).rotateX(-Math.PI/2),new we({map:tex,color:'#e6e7d8',roughness:.94}),{ombra:false});base.position.set(ww/2,0,hh/2);
 // Natural stone kerbs, bevelled pieces, physically anchored. No asphalt lines.
 for(const [i,o] of GDP.curbs.entries()){let m=K(gdUnit(o.x),0,gdUnit(o.y),-o.a),c=[X('#c8c0a3'),X('#bdb79a'),X('#d5cbb0'),X('#aba991')][i%4];ggRound(F,m,0,0,0,gdUnit(o.length)*.93,.105,.28,c,.065);}
 // Restored original toy-scale pots, watering cans, barrow, rake and flower planters:
 // retain the exact approved prop centres and radial footprints.
 GT.props.forEach((o,i)=>{let type=o.type.slice(7),variant=type==='pot'?({4:'stacked',7:'bucket',10:'reel',20:'stacked',22:'bucket'}[i]||(i%2===0?'flowerpot':'pot')):type;
 let yaw=variant==='watering'?-.24:variant==='barrow'?-.38+(i%2)*.75:variant==='planter'?(i%2)*.25:variant==='bag'?-.15:.6+(i%3)*.65;
 gdBake(F,K(gdUnit(o.x),0,gdUnit(o.y),-yaw),variant,i,gdUnit(o.r)*.88);});
 // Low clusters of grass outside the actual course and both branches, with a
 // small number of wild daisies; avoid overlapping props or blocking camera.
 let random=Sr(614);for(let i=0;i<2900;i++){
   let x=random()*GD.W,y=random()*GD.H,q={x,y};
   if(GD.main.nearest(q).distance<GD.half+20||GD.shortcuts.some(b=>b.nearest(q).distance<b.maxHalf+22)||GD.inPond(q)||GT.props.some(o=>GD.dist(q,o)<o.r+12))continue;
   let r=.08+random()*.08,m=K(gdUnit(x),.008,gdUnit(y),random()*6.28);
   for(let j=0;j<4;j++){let a=random()*6.28,l=r*(.75+random()),ht=.055+random()*.13;F.tri(F.v3(m,[Math.cos(a)*.025,0,Math.sin(a)*.025]),F.v3(m,[Math.cos(a+.7)*.035,0,Math.sin(a+.7)*.035]),F.v3(m,[Math.cos(a)*l,ht,Math.sin(a)*l]),X(['#5f9446','#406c37','#8aae51'][j%3]));}
 }
 // Low wildflower clusters and larger blades in safe lawn pockets. Visual-only, below the car roof.
 for(let i=0;i<620;i++){let x=random()*GD.W,y=random()*GD.H,q={x,y};if(GD.main.nearest(q).distance<GD.half+63||GD.shortcuts.some(b=>b.nearest(q).distance<b.maxHalf+42)||GD.inPond(q)||GT.props.some(o=>GD.dist(q,o)<o.r+25))continue;
  const m=K(gdUnit(x),0,gdUnit(y),random()*6.28),hgt=.10+random()*.12;ggRod(F,m,[0,0,0],[.015,hgt,0],.012,gdC.leaf,.009,5);const col=[X('#ebe5cb'),X('#e8b83f'),X('#b68cb5')][i%3];for(let j=0;j<4;j++){let a=j*Math.PI/2;F.tri(F.v3(m,[0,hgt,.0]),F.v3(m,[Math.cos(a)*.060,hgt+.026,Math.sin(a)*.060]),F.v3(m,[Math.cos(a+.9)*.052,hgt+.019,Math.sin(a+.9)*.052]),col);}}
 // Miniature backyard enclosure; taller fence outside the playfield, lower hedge
 // along back, no visual obstruction to road or offtrack return.
 for(let x=.5;x<ww;x+=.64){let m=K(x,0,-.55);ggRound(F,m,0,0,0,.55,2.1,.15,X('#b99665'),.055);ggBox(F,m,0,2.1,0,.51,.10,.135,X('#d1b27d'));}
 for(let y of [.48,1.56])ggBox(F,K(ww/2,y,-.68),0,0,0,ww+.9,.13,.18,gdC.dark);
 for(let x=0;x<=ww;x+=5.12){ggRound(F,K(x,0,-.42),0,0,0,.28,2.34,.27,gdC.wood,.05);}
 for(let z=0;z<hh;z+=.90)for(let x of [-.40,ww+.40])ggRound(F,K(x,0,z),0,0,0,.26,.38,.84,gdC.stone,.055);
 // Pond with stone edge and a low water plane. Tiny reeds/lily pads only where not under the bridge.
 let p=GD.pond;h.gdWater=new xe(new _t(1,64).rotateX(-Math.PI/2),new we({color:'#28696f',roughness:.26,metalness:.18,transparent:true,opacity:.94}));h.gdWater.position.set(gdUnit(p.x),.021,gdUnit(p.y));h.gdWater.scale.set(gdUnit(p.rx),1,gdUnit(p.ry));h.gdWater.receiveShadow=true;S.add(h.gdWater);
 for(let i=0;i<46;i++){let a=i/46*Math.PI*2,x=p.x+Math.cos(a)*p.rx,y=p.y+Math.sin(a)*p.ry,q={x,y};if(GD.main.nearest(q).distance<GD.half+12||GD.shortcuts.some(b=>b.nearest(q).distance<b.half+15))continue;
 ggRound(F,K(gdUnit(x),0,gdUnit(y),a),0,0,0,.30,.15,.22,[gdC.stone,X('#8f9b82'),X('#b0ac91')][i%3],.08);}
 h.gdRipples=[];for(let i=0;i<4;i++){let a=i*2.4,x=p.x+Math.cos(a)*p.rx*.50,y=p.y+Math.sin(a)*p.ry*.58;let q={x,y};if(GD.shortcuts.some(b=>b.nearest(q).distance<b.half+13))continue;let mesh=new xe(new Lt(.32,.016,5,36).rotateX(-Math.PI/2),new je({color:'#c4f2e6',transparent:true,opacity:.35}));mesh.position.set(gdUnit(x),.04,gdUnit(y));S.add(mesh);h.gdRipples.push(mesh);
 let pad=new ze;ggCyl(pad,K(gdUnit(x)+.38,.035,gdUnit(y)+.10),0,0,0,.19,.014,X('#609344'),.18,20);F.da(null,pad.geo(),gdC.leaf);}
 // Hose follows every original crossing and coil, glossy ribs and brass tap.
 const hose=GD.hoseFullPath.filter((_,i)=>i%2===0);hose.push(GD.hoseFullPath.at(-1));gdTube(h.FL,hose.map((q,i)=>[gdUnit(q.x),.11+.015*Math.sin(i*.25),gdUnit(q.y)]),.105,X('#527a37'),Math.min(240,hose.length));
 const inl=GD.hoseInlet;gdBake(F,K(gdUnit(inl.x),0,gdUnit(inl.y),-inl.a),'tap',0,1.10);
 for(const e of GD.events.filter(e=>e.kind==='sprinkler')){let q=GD.offset(e.p,e.side*(GD.half+34));gdBake(F,K(gdUnit(q.x),0,gdUnit(q.y),-q.a),'sprinkler',0,.52);}
 for(const b of GD.shortcuts)gdBranchDeck(h,b);
 // Real movable hardware, pebbles, terracotta fragments and leaves from original source.
 h.gdLoose=[];for(const o of GT.movable){let kind=o.gardenObject,m;if(kind==='leaf'){let z=new ze;z.tri([-.15,0,0],[0,.045,-.075],[.16,0,0],X('#b18f41'));z.tri([-.15,0,0],[.16,0,0],[0,.045,.075],X('#937737'));m=h.metti(z.geo(),h.mat.opaco);}else m=gdMesh(h,kind,o.variant||0,gdUnit(o.r));m.position.set(gdUnit(o.x),.012,gdUnit(o.y));m.rotation.y=-(o.a||0);h.gdLoose.push(m);}
 h.gdGates=[];for(const [i,g] of GDP.gates.entries()){const b=GD.shortcuts[i],p=gdCoord(b,g.u,g.w+3),ang=g.a,root=new Mt;root.position.set(...p);root.rotation.y=-ang;S.add(root);let post=new ze;ggRound(post,null,0,0,0,.18,.65,.18,gdC.wood,.035);ggBox(post,null,0,.65,0,.24,.055,.24,gdC.plank);let mast=new xe(post.geo(),h.mat.opaco);mast.castShadow=true;root.add(mast);let pivot=new Mt;pivot.position.y=.30;root.add(pivot);let bar=new ze,len=gdUnit(g.w*2+6);for(let k=0;k<2;k++)ggRound(bar,null,0,k*.16-.10,-len/2,.095,.07,len,gdC.wood,.018);for(let k=0;k<5;k++)ggRound(bar,null,0,-.12,-.14-k*(len-.25)/4,.095,.32,.11,gdC.plank,.018);const m=new xe(bar.geo(),h.mat.opaco);m.castShadow=true;pivot.add(m);h.gdGates.push(pivot);}
 h.gdAcorn=gdMesh(h,'acorn',0,gdUnit(31));h.gdAcorn.visible=false;
 h.gdWet=new xe(new _t(1,48).rotateX(-Math.PI/2),new we({color:'#4895a0',roughness:.24,metalness:.1,transparent:true,opacity:.38}));h.gdWet.visible=false;S.add(h.gdWet);
 // Fixed pool of water beads, no allocations or texture downloads per frame.
 h.gdDrops=[];const dm=new we({color:'#c1f3eb',transparent:true,opacity:.78,roughness:.18});for(let i=0;i<30;i++){let d=new xe(new At(.038,7,5),dm);d.visible=false;h.gdDrops.push(d);S.add(d);}
 h.gdWarn=new xe(new Lt(.45,.028,5,32).rotateX(-Math.PI/2),new je({color:'#ffdc80',transparent:true,opacity:.72}));h.gdWarn.visible=false;S.add(h.gdWarn);
}
const gdScene={
 sfondo:'#749466',strada:'#baa783',nebbia:{colore:'#a2ba89',gara:[32,108],pano:[105,195]},
 cielo:['#f5f2d9','#8aa86a'],riflessi:{fondo:'#a4b78d',luci:[[-8,10,-3,8,.35,6,'#fff6d8',5],[9,8,3,7,.35,7,'#c9e6f4',3],[0,-3,0,20,.4,20,'#879c73',1.4]]},
 immagine:{soglia:[1.18,2.4],bagliore:[.10,.14],esposizione:.92,vignetta:.23,colore:1.04},
 ombre:{lato:22,su:22,giu:22,lontano:140,pano:2.6},freccia:'#fff1ab',
 luci:[{cielo:1.05,sole:2.40,colore:'#fff5e3',da:[-25,35,-23],ambiente:.49,sera:0}],
 pano:{largo:{centro:[GD.W/90,GD.H/90],raggio:53,quota:61,angolo:.02,oscilla:0,guarda:[GD.W/90,0,GD.H/90],campo:43}},
 costruisci:gdBuild,tracce:{opaco:.21,colore:n=>n.deriva>.18&&n.speed>95?'#88724f':null},
 prepara(n){n.W.contorno.uniforms.s.value=.00175;n.W.contornoForte.uniforms.s.value=.00175;},
 anima(h,p,dt,t){
  h.gdRipples.forEach((m,i)=>{let k=.72+.65*((t*.40+i*.31)%1);m.scale.set(k,1,k);m.material.opacity=.35*(1-((t*.40+i*.31)%1));});
  h.gdGates.forEach((m,i)=>{m.rotation.x=-Math.PI*.52*(p.gdGate?.[i]||0)});
  p.gdLoose?.forEach((o,i)=>{let m=h.gdLoose[i];if(m){m.position.set(gdUnit(o.x),.014,gdUnit(o.y));m.rotation.y=-(o.a||0);}});
  const z=p.gdZone,a=p.gdActive;h.gdAcorn.visible=h.gdWet.visible=h.gdWarn.visible=false;for(let d of h.gdDrops)d.visible=false;
  if(a&&!z){h.gdWarn.visible=true;h.gdWarn.position.set(gdUnit(a.sourceX??a.x),.038,gdUnit(a.sourceY??a.y));h.gdWarn.material.opacity=.4+.35*Math.sin(t*11)**2;}
  if(z?.kind==='acorn'){h.gdAcorn.visible=true;h.gdAcorn.position.set(gdUnit(z.x),.10,gdUnit(z.y));h.gdAcorn.rotation.set(z.roll*3.4,-z.a,0);}
  if(z?.kind==='sprinkler'){h.gdWet.visible=true;h.gdWet.position.set(gdUnit(z.x),.018,gdUnit(z.y));h.gdWet.rotation.y=-z.a;h.gdWet.scale.set(gdUnit(z.rx),1,gdUnit(z.ry));let sx=gdUnit(z.sourceX),sy=gdUnit(z.sourceY),tx=gdUnit(z.x),ty=gdUnit(z.y);h.gdDrops.forEach((d,i)=>{let u=(t*1.1+i/30)%1,spread=Math.sin(i*2.399+t*.8)*(.85*u);d.visible=true;d.position.set(sx+(tx-sx)*u+Math.sin(z.a)*spread,.34+1.00*Math.sin(Math.PI*u),sy+(ty-sy)*u-Math.cos(z.a)*spread);});}
 }
};
const gdState={
 nuova(n,r){n.gdGate=[0,0];n.gdLoose=[];n.gdZone=null;n.gdActive=null;},
 quadro(n,r){n.gdGate=(r.gardenPilot?.gates||[]).map((s,i)=>s.state==='open'?1:s.state==='opening'?me((r.time-s.openingAt)/GDP.gates[i].duration):0);n.gdLoose=(r.deskProps||[]).filter(o=>o.gardenObject);let e=r.environmentEvents;n.gdZone=window.TTREnvironmentEvents.zone(e);n.gdActive=e?.active?.def||null;},
 quota(n,c,v,{vola,u,terra}){let pose=window.TTRGardenRules.renderRampPose(c),height=gdUnit((pose.hop||0)/Math.cos(70*Math.PI/180));n.appoggiata=pose.above&&!vola;n.inAlto=pose.above||vola;return height+(vola?Math.sin(u*Math.PI)*.65:0);},
 suolo(x,z,n){let c=n.c;if(!c?.gardenBranch)return 0;let b=GD.shortcuts.find(b=>b.id===c.gardenBranch),q=b?.nearest({x:x*45,y:z*45});return q&&q.distance<=b.halfAt(q.p)+5?gdHeight(b,q.p):0;},
 olio(o){let b=GD.shortcuts.find(b=>b.id===o.gardenBranch);return b?{y:gdHeight(b,b.nearest(o).p)+.025}:null;}
};
const gdPilotScene={T:gdT,terreno:()=>0,scena:gdScene,stato:gdState,telecamera:{gradi:TTR_NATIVE_RACE_ELEVATION,distanza:23,campo:28.300286203955547},prova:{da:{...GD.main.point(0),a:GD.tangent(0)},stato:{gdGate:[0,0],gdLoose:[],gdZone:null,gdActive:null}}};


// R22: use the actual take-off height once. The existing authoritative jump
// clock remains the sole timer; the pitch is the tangent of this visual arc.
function ttrR22LaunchPose(launch,lift,u,duration,speed){
 u=Ce(u,0,1);
 const height=launch*(1-u)+4*lift*u*(1-u);
 const slope=(-launch+4*lift*(1-2*u))/Math.max(.01,duration);
 return {height,pitch:Ce(Math.atan2(slope*Math.sign(speed||1),Math.max(1,Math.abs(speed)/45)),-.36,.40)};
}
/*
 * Isolated native 3D GLB renderer proof. Inject into the existing Three r170 closure
 * immediately before "var Ps="; call hgInstall(Ps) after Ps declaration and await
 * hgPrepare(track) before AM(track). No physics, routes, cars or server mutations.
 * Only explicitly staged, validated manifests are enabled (Terrazza in R1).
 */
const hgFiles=Object.fromEntries(['garage-grid','giardino-mini-gp'].map(id=>[id,id+'-r5.glb']));
hgFiles['garage-grid']='garage-grid-night-r6-curb-r10.glb';hgFiles['giardino-mini-gp']='giardino-mini-gp-night-r7.glb';
const hgStats={};let hgAsset=null;
function hgReleaseAsset(){if(hgAsset){for(const x of hgAsset.textures||[])try{x?.close?.()}catch{}hgAsset=null;}}
function hgAssert(v,msg){if(!v)throw Error('GLB scene: '+msg);}
function hgReadGLB(buffer){
 hgAssert(buffer.byteLength>=28&&buffer.byteLength<=40*1024*1024,'byte limit/header');
 const dv=new DataView(buffer);
 hgAssert(dv.getUint32(0,true)===0x46546c67&&dv.getUint32(4,true)===2&&dv.getUint32(8,true)===buffer.byteLength,'invalid v2 header');
 let p=12,doc=null,bin=null;
 while(p+8<=buffer.byteLength){const n=dv.getUint32(p,true),type=dv.getUint32(p+4,true);p+=8;hgAssert(p+n<=buffer.byteLength&&n%4===0,'invalid chunk');if(type===0x4e4f534a){hgAssert(!doc,'duplicate JSON');doc=JSON.parse(new TextDecoder().decode(new Uint8Array(buffer,p,n)));}else if(type===0x004e4942){hgAssert(!bin,'duplicate BIN');bin=new Uint8Array(buffer,p,n);}p+=n;}
 hgAssert(doc&&bin&&p===buffer.byteLength,'missing JSON/BIN');
 hgAssert((doc.extensionsRequired||[]).every(x=>x==='KHR_lights_punctual'),'unsupported required extensions');
 hgAssert(doc.buffers?.length===1&&!doc.buffers[0].uri&&doc.buffers[0].byteLength<=bin.byteLength,'external/invalid buffer');
 hgAssert((doc.nodes?.length||0)<=1600&&(doc.meshes?.length||0)<=1600,'node/mesh limit');
 hgAssert(!(doc.skins||[]).length&&!(doc.animations||[]).length,'unsupported skin/animation (game drives pose)');
 return {doc,bin};
}
const hgTypes={5120:[Int8Array,1,'getInt8'],5121:[Uint8Array,1,'getUint8'],5122:[Int16Array,2,'getInt16'],5123:[Uint16Array,2,'getUint16'],5125:[Uint32Array,4,'getUint32'],5126:[Float32Array,4,'getFloat32']};
const hgItems={SCALAR:1,VEC2:2,VEC3:3,VEC4:4};
function hgAccessor(asset,index){
 const {doc,bin}=asset,a=doc.accessors?.[index],type=hgTypes[a?.componentType],item=hgItems[a?.type];hgAssert(a&&type&&item&&!a.sparse,'unsupported accessor');
 const v=doc.bufferViews?.[a.bufferView];hgAssert(v&&v.buffer===0&&Number.isInteger(a.count)&&a.count>0&&a.count<=2500000,'accessor size');
 const [ArrayType,bytes,get]=type,base=(v.byteOffset||0)+(a.byteOffset||0),stride=v.byteStride||bytes*item,end=base+(a.count-1)*stride+bytes*item;
 hgAssert(base>=0&&stride>=bytes*item&&end<=(v.byteOffset||0)+v.byteLength&&end<=bin.byteLength,'accessor bounds');
 let data;if(stride===bytes*item&&(bin.byteOffset+base)%bytes===0){data=new ArrayType(bin.buffer,bin.byteOffset+base,a.count*item);}
 else {data=new ArrayType(a.count*item);const d=new DataView(bin.buffer,bin.byteOffset,bin.byteLength);for(let i=0;i<a.count;i++)for(let j=0;j<item;j++)data[i*item+j]=d[get](base+i*stride+j*bytes,true);}
 return {data,item,count:a.count,normalized:!!a.normalized};
}
function hgMat(node){if(node.matrix){hgAssert(node.matrix.length===16,'matrix');return new Pe().fromArray(node.matrix);}const q=new ct().fromArray(node.rotation||[0,0,0,1]),p=new C().fromArray(node.translation||[0,0,0]),sc=new C().fromArray(node.scale||[1,1,1]);return new Pe().compose(p,q,sc);}
function hgId(node,props){const ex=node.extras||{},id=ex.race_prop_id||ex.source_id||ex.parent_race_prop_id||ex.ttr_id||ex.physicsId||node.name?.split(' | ')[0]?.split(' • ')[0];if(props.has(id))return id;
 if(Number.isFinite(ex.world_x)&&Number.isFinite(ex.world_y)){for(const [key,q] of props){if(Math.hypot(q.x-ex.world_x,q.y-ex.world_y)<.01&&(!ex.kind||!q.kind||q.kind===ex.kind))return key;}}
 return null;}
function hgWorldMatrices(asset){
 const {doc}=asset,world=new Map(),parents=new Map(),active=new Set();
 const walk=(id,parent,mat)=>{hgAssert(doc.nodes[id]&&!active.has(id)&&!world.has(id),'invalid tree');active.add(id);const n=doc.nodes[id],w=new Pe().multiplyMatrices(mat,hgMat(n));world.set(id,w);parents.set(id,parent);for(const c of n.children||[])walk(c,id,w);active.delete(id);};
 for(const r of doc.scenes?.[doc.scene??0]?.nodes||[])walk(r,null,new Pe());return {world,parents};
}
function hgHybrid(track){return track==='garage-grid'||track==='giardino-mini-gp';}
function hgHybridRegister(track,a){
 const source=track==='garage-grid'?window.TTRGaragePilot:window.TTRGardenPilot,curbs=source?.curbs;
 hgAssert(Array.isArray(curbs)&&curbs.length>30,'native curb contract unavailable');
 const rows=[],matched=new Set();let maxMetadataError=0,mode='legacy';
 const nearest=(x,y)=>{let ix=-1,dist=Infinity;for(let i=0;i<curbs.length;i++){const c=curbs[i],d=Math.hypot(x-c.x,y-c.y);if(d<dist){dist=d;ix=i;}}return {ix,dist};};
 const register=(x,y)=>{const a=nearest(x,y);hgAssert(a.dist<=.005&&!matched.has(a.ix),'invalid or duplicate official curb metadata');matched.add(a.ix);maxMetadataError=Math.max(maxMetadataError,a.dist);return a.ix;};
 for(const [i,w] of a.matrices.world){const n=a.doc.nodes[i];if(n.mesh===undefined||!/^FIXED_/i.test(n.name||''))continue;
  const ex=n.extras||{},pr=a.doc.meshes[n.mesh].primitives;
  if(track==='garage-grid'&&Number.isInteger(ex.fixed_curb_index)){
   mode='indexed';const ix=register(ex.fixed_curb_x,ex.fixed_curb_y);hgAssert(ix===ex.fixed_curb_index,'garage curb index mismatch');
   let x0=Infinity,x1=-Infinity,z0=Infinity,z1=-Infinity;const v=new C();for(const p of pr){const pos=hgAccessor(a,p.attributes.POSITION).data;for(let k=0;k<pos.length;k+=3){v.fromArray(pos,k).applyMatrix4(w);x0=Math.min(x0,v.x);x1=Math.max(x1,v.x);z0=Math.min(z0,v.z);z1=Math.max(z1,v.z);}}
   rows.push({x:(x0+x1)/2,z:(z0+z1)/2,r:Math.hypot(x1-x0,z1-z0)/2,ix});
  }else if(track==='giardino-mini-gp'&&ex.ttr_fixed_curbs){
   mode='batch-metadata';const xy=Array.from(ex.ttr_curb_centres_world_xy||[]);hgAssert(xy.length===2*ex.ttr_curb_count,'garden curb metadata count');
   const anchors=[];for(let k=0;k<xy.length;k+=2){const ix=register(xy[k],xy[k+1]);anchors.push({ix,x:xy[k]/45,z:xy[k+1]/45,x0:Infinity,x1:-Infinity,z0:Infinity,z1:-Infinity,count:0,far:0});}
   // Every exported vertex must lie around the exact metadata anchor; every
   // anchor must have actual mesh coverage. This tolerates irregular stones,
   // material primitive boundaries and exporter vertex reordering.
   const v=new C();for(const p of pr){const pos=hgAccessor(a,p.attributes.POSITION).data;for(let k=0;k<pos.length;k+=3){v.fromArray(pos,k).applyMatrix4(w);let best=null,d2=Infinity;for(const q of anchors){const dx=v.x-q.x,dz=v.z-q.z,e=dx*dx+dz*dz;if(e<d2){best=q;d2=e;}}const d=Math.sqrt(d2);hgAssert(best&&d<=.36,'garden curb vertex outside original footprint');best.count++;best.far=Math.max(best.far,d);best.x0=Math.min(best.x0,v.x);best.x1=Math.max(best.x1,v.x);best.z0=Math.min(best.z0,v.z);best.z1=Math.max(best.z1,v.z);}}
   for(const q of anchors){hgAssert(q.count>=12&&q.far>.075,'garden curb lacks actual mesh coverage');rows.push({x:(q.x0+q.x1)/2,z:(q.z0+q.z1)/2,r:Math.hypot(q.x1-q.x0,q.z1-q.z0)/2,ix:q.ix});}
  }else{
   const groupSize=track==='garage-grid'?84:140;
   for(const p of pr){const pos=hgAccessor(a,p.attributes.POSITION).data,v=new C();hgAssert(pos.length%(groupSize*3)===0,'unexpected fixed module topology');for(let j=0;j<pos.length;j+=groupSize*3){let x0=Infinity,x1=-Infinity,z0=Infinity,z1=-Infinity;for(let k=j;k<j+groupSize*3;k+=3){v.fromArray(pos,k).applyMatrix4(w);x0=Math.min(x0,v.x);x1=Math.max(x1,v.x);z0=Math.min(z0,v.z);z1=Math.max(z1,v.z);}rows.push({x:(x0+x1)/2,z:(z0+z1)/2,r:Math.hypot(x1-x0,z1-z0)/2});}}
  }
 }
 hgAssert(rows.length===curbs.length,'fixed curb count '+rows.length+'/'+curbs.length);if(mode!=='legacy')hgAssert(matched.size===curbs.length,'incomplete curb metadata');
 function verify(sign){let max=0;const set=new Set();for(const q of rows){let d=Infinity,id=-1;if(Number.isInteger(q.ix)){id=q.ix;const c=curbs[id];d=Math.hypot(q.x-c.x/45,q.z*sign-c.y/45);}else for(let i=0;i<curbs.length;i++){const c=curbs[i],e=Math.hypot(q.x-c.x/45,q.z*sign-c.y/45);if(e<d){d=e;id=i;}}set.add(id);max=Math.max(max,d);hgAssert(q.r<=(track==='giardino-mini-gp'?.40:.36),'excessive curb radius');}return {sign,max,count:set.size};}
 const v=[verify(1),verify(-1)].sort((a,b)=>a.max-b.max)[0];hgAssert(v.count===curbs.length&&v.max<=.06,'fixed curb mismatch '+v.count+'/'+curbs.length+' max '+v.max);return {sign:v.sign,props:new Map(),anchors:v.count,error:v.max,hybrid:true,curbMode:mode,maxMetadataError};
}
function hgAssertUniqueSemanticNodes(a){
 // Export must be clean: the loader must never mask duplicate original geometry.
 const byName=new Map();
 for(const [id,w] of a.matrices.world){const n=a.doc.nodes[id];if(n.mesh===undefined||n.extras?.runtime_visible===false)continue;const name=(n.name||'').replace(/\.\d{3}$/,'');if(!name)continue;const geom=a.doc.meshes[n.mesh].primitives.map(p=>{const x=a.doc.accessors[p.attributes.POSITION];return [x.count,...(x.min||[]),...(x.max||[])].map(v=>Number(v).toFixed(5)).join(',');}).join(';');const key=name+'|'+w.elements.map(v=>v.toFixed(5)).join(',')+'|'+geom;hgAssert(!byName.has(key),'duplicate semantic geometry: '+name);byName.set(key,id);}
 return new Set();
}
function hgRegister(track,asset){
 hgAssert(hgHybrid(track),'unknown modelled track '+track);
 return hgHybridRegister(track,asset);
}
// One speculative scene, only in a visible selector/lobby and after the cache worker
// controls the page. Drain the response rather than keeping GLBs or textures decoded.
let hgPrecache=null,hgPrecached=new Set();
function hgCancelPrecache(keep){if(hgPrecache&&hgPrecache.track!==keep){hgPrecache.controller.abort();hgPrecache=null;}}
function hgPrecacheScene(track){
 hgCancelPrecache(track);const file=hgFiles[track];if(!file||hgAsset?.track===track||hgPrecached.has(track)||document.hidden||!navigator.serviceWorker?.controller||navigator.connection?.saveData||['slow-2g','2g'].includes(navigator.connection?.effectiveType))return Promise.resolve(false);
 if(hgPrecache?.track===track)return hgPrecache.promise;
 const controller=new AbortController(),job={track,controller,promise:null};hgPrecache=job;
 job.promise=(async()=>{const limit=setTimeout(()=>controller.abort(),15000);try{const response=await fetch(new URL('../scenes/'+file,jg).href,{signal:controller.signal,priority:'low'});if(!response.ok)return false;if(response.body?.getReader){const reader=response.body.getReader();try{while(!(await reader.read()).done){}}finally{reader.releaseLock();}}else await response.arrayBuffer();if(!controller.signal.aborted)hgPrecached.add(track);return !controller.signal.aborted;}catch(_){return false;}finally{clearTimeout(limit);if(hgPrecache===job)hgPrecache=null;}})();return job.promise;
}
document.addEventListener('visibilitychange',()=>{if(document.hidden)hgCancelPrecache();});
window.addEventListener('pagehide',()=>hgCancelPrecache());
async function hgPrepare(track){
 hgCancelPrecache(track);const file=hgFiles[track];if(!file){hgAsset=null;return;}
 if(hgPrecache?.track===track)await hgPrecache.promise;
 if(hgAsset?.track===track)return;
 const start=performance.now(),controller=new AbortController(),limit=setTimeout(()=>controller.abort(),60000);let bytes;try{const res=await fetch(new URL('../scenes/'+file,jg).href,{signal:controller.signal});hgAssert(res.ok,'fetch '+res.status);bytes=await res.arrayBuffer();}finally{clearTimeout(limit);}
 const a=hgReadGLB(bytes);a.track=track;a.matrices=hgWorldMatrices(a);a.drops=hgAssertUniqueSemanticNodes(a);a.reg=hgRegister(track,a);
 a.textures=[];for(const tex of a.doc.textures||[]){
  const img=a.doc.images?.[tex.source],view=a.doc.bufferViews?.[img?.bufferView];hgAssert(img&&!img.uri&&view&&['image/png','image/jpeg','image/webp'].includes(img.mimeType),'external/unsupported texture');
  const blob=new Blob([a.bin.subarray(view.byteOffset||0,(view.byteOffset||0)+view.byteLength)],{type:img.mimeType});if(track==='giardino-mini-gp'){const url=URL.createObjectURL(blob);try{const image=new Image();image.src=url;await image.decode();a.textures.push(image);}finally{URL.revokeObjectURL(url);}}else a.textures.push(await createImageBitmap(blob));
 }
 hgAsset=a;hgStats[track]={file,loadMs:Math.round(performance.now()-start),anchorCount:a.reg.anchors,maxAnchorError:a.reg.error,zSign:a.reg.sign,sourcePrimitiveCount:a.doc.meshes.reduce((s,m)=>s+m.primitives.length,0),semanticDuplicatesOmitted:a.drops.size,curbMode:a.reg.curbMode,maxMetadataError:a.reg.maxMetadataError};
}
function hgMaterial(a,i,cache,textureCache){
 if(cache.has(i))return cache.get(i);const d=a.doc.materials?.[i]||{},p=d.pbrMetallicRoughness||{},c=p.baseColorFactor||[1,1,1,1];let map=null;
 if(p.baseColorTexture){const idx=p.baseColorTexture.index;hgAssert(p.baseColorTexture.texCoord===undefined||p.baseColorTexture.texCoord===0,'texture coord');if(!textureCache.has(idx)){const im=a.textures[idx];hgAssert(im,'missing texture');map=new Ol(im);map.flipY=false;map.colorSpace=cn;map.anisotropy=4;const sampler=a.doc.samplers?.[a.doc.textures[idx]?.sampler]||{},wrap=v=>v===33071?Js:v===33648?jh:mr;map.wrapS=wrap(sampler.wrapS);map.wrapT=wrap(sampler.wrapT);map.magFilter=sampler.magFilter===9728?On:ai;map.minFilter=({9728:On,9729:ai,9984:S1,9985:sh,9986:Fo,9987:ka})[sampler.minFilter]??ka;map.needsUpdate=true;textureCache.set(idx,map);}else map=textureCache.get(idx);}
 hgAssert(!d.normalTexture&&!d.occlusionTexture&&!p.metallicRoughnessTexture&&!d.emissiveTexture,'unsupported material texture');
 const m=new we({color:new _e().setRGB(c[0],c[1],c[2]),map,roughness:p.roughnessFactor??1,metalness:p.metallicFactor??0,opacity:c[3]??1,transparent:d.alphaMode==='BLEND',alphaTest:d.alphaMode==='MASK'?(d.alphaCutoff??.5):0,side:d.doubleSided?Ot:0,depthWrite:d.alphaMode!=='BLEND'});
 if(d.emissiveFactor)m.emissive.setRGB(...d.emissiveFactor);m.name=d.name||'GLB material '+i;cache.set(i,m);return m;
}
function hgPrimitive(a,p){
 hgAssert((p.mode??4)===4&&!p.targets&&!(p.extensions&&Object.keys(p.extensions).length),'non-triangle/extension primitive');
 const P=hgAccessor(a,p.attributes.POSITION),N=hgAccessor(a,p.attributes.NORMAL);
 hgAssert(P.item===3&&N.item===3&&P.count===N.count&&P.data instanceof Float32Array&&N.data instanceof Float32Array,'POSITION/NORMAL');
 const U=p.attributes.TEXCOORD_0===undefined?null:hgAccessor(a,p.attributes.TEXCOORD_0);
 hgAssert(!U||U.item===2&&U.count===P.count,'UV');
 let I;if(p.indices!==undefined){const i=hgAccessor(a,p.indices);hgAssert(i.item===1&&(i.data instanceof Uint8Array||i.data instanceof Uint16Array||i.data instanceof Uint32Array),'indices');I=i.data;}else{I=Uint32Array.from({length:P.count},(_,i)=>i);}
 hgAssert(I.length%3===0,'non-triangle index count');for(let i of I)hgAssert(i<P.count,'index range');
 return {P:P.data,N:N.data,U:U?.data,I};
}
function hgAppend(b,q,w){
 const normal=new We().getNormalMatrix(w),v=new C(),n=new C(),offset=b.p.length/3,flip=w.determinant()<0;
 for(let i=0;i<q.P.length;i+=3){v.fromArray(q.P,i).applyMatrix4(w);n.fromArray(q.N,i).applyMatrix3(normal).normalize();b.p.push(v.x,v.y,v.z);b.n.push(n.x,n.y,n.z);if(q.U)b.uv.push(q.U[i/3*2],q.U[i/3*2+1]);else b.uv.push(0,0);}
 for(let i=0;i<q.I.length;i+=3){const a=q.I[i]+offset,c=q.I[i+1]+offset,d=q.I[i+2]+offset;b.i.push(a,flip?d:c,flip?c:d);}
}
const hgBatch=()=>({p:[],n:[],uv:[],i:[]});
function hgGeom(b){const g=new Be;g.setAttribute('position',new Te(b.p,3));g.setAttribute('normal',new Te(b.n,3));g.setAttribute('uv',new Te(b.uv,2));g.setIndex(new lt(new Uint32Array(b.i),1));g.computeBoundingBox();g.computeBoundingSphere();return g;}
function hgActivation(n){
 const e=n.extras||{},name=n.name||'';
 if(e.ttr_activation)return {kind:e.ttr_activation,id:e.ttr_gate_id??e.branch_id,index:e.ttr_gate_index};
 if(e.ttr_environmental_activation&&name.includes('environment_deck'))return {kind:'garden-hinge',id:e.ttr_gate_id};
 if(name==='DYNAMIC_lift_folded_treadplate')return {kind:'garage-leaf',index:0};
 if(name==='DYNAMIC_planter_trolley_alley')return {kind:'terrace-trolley',index:0};
 if(name.startsWith('SHORTCUT | TOWEL_UNFOLD_SEGMENT_'))return {kind:'towel-segment',index:0,segment:Number(name.split('_').at(-1))-1};
 if(name.startsWith('SHORTCUT | TOWEL_FOLD_SUPPORT_'))return {kind:'towel-support',index:0,u:Number(name.split('_').at(-1))/100};
 if(name==='SHORTCUT | TOWEL_UNFOLD_ROLL')return {kind:'towel-roll',index:0};
 return null;
}
function hgActivationFraction(h,p,act){
 const v=h.hg,track=v.track;
 const ids=track==='giardino-mini-gp'?window.TTRGardenPilot.gates:track==='garage-grid'?[{id:'garage-lift'}]:window.TTRExtraPilot.gates(track);
 const i=Number.isInteger(act.index)?act.index:ids.findIndex(g=>g.id===act.id);
 if(i<0||i>=ids.length)throw Error('environment activation branch missing: '+track+' '+act.id);
 const states=track==='giardino-mini-gp'?p.gdGate:track==='garage-grid'?[p.ggGate]:null;
 const k=states?.[i];return {i,k:Math.max(0,Math.min(1,Number.isFinite(k)?k:0))};
}
function hgEnvironmentAnim(h,p){
 const v=h.hg,track=v.track,sign=v.sign,proof=[];
 for(const a of v.activations){const q=a.group,e=a.ex,act=a.act,{i,k}=hgActivationFraction(h,p,act),kind=act.kind;
  q.position.copy(a.base);q.quaternion.copy(a.closed);q.scale.copy(a.scale);q.visible=true;
  if(kind==='slide'||kind==='surface'){
   const dx=Number(e.ttr_open_world_dx||0),dy=Number(e.ttr_open_world_dy||0),dz=Number(e.ttr_open_world_dz||0);
   q.position.add(new C(dx*k/45,dz*k/45,sign*dy*k/45));
   if(e.ttr_activation_surface&&kind==='surface'&&k<.001)q.visible=false;
  }else if(kind==='ironing-deck-drop'){
   q.position.y+=Number(e.ttr_closed_drop_native)*(1-k);
  }else if(kind==='ironing-scissor-leg'){
   const L=Number(e.ttr_scissor_leg_length),ho=Number(e.ttr_scissor_height_open),hc=Number(e.ttr_scissor_height_closed),hh=ho+(hc-ho)*(1-k),theta=Math.asin(Math.max(0,Math.min(1,hh/L))),spread=Math.cos(theta)*L*.5,sd=Number(e.ttr_scissor_side),aa=Number(e.ttr_scissor_angle_world);
   q.position.set(Number(e.ttr_scissor_mid_x)/45+sd*Math.cos(aa)*spread,Number(e.ttr_scissor_foot_height),sign*(Number(e.ttr_scissor_mid_y)/45+sd*Math.sin(aa)*spread));
   q.rotateZ(theta-Number(e.ttr_scissor_open_angle));
  }else if(kind==='ironing-wedge'){
   q.scale.y=a.scale.y*(e.ttr_rigid_ramp?1:Math.max(.04,k));
  }else if(kind==='ironing-board'||kind==='ironing-board-legs'){
   const u=1-k;const dx=Number(e.ttr_closed_world_dx||0),dy=Number(e.ttr_closed_world_dy||0),dz=Number(e.ttr_closed_world_dz||0);
   q.position.add(new C(dx*u/45,dz*u/45,sign*dy*u/45));q.rotateZ(Number(e.ttr_closed_local_z_radians??Math.PI/2)*u);
   if(kind==='ironing-board-legs')q.scale.y=a.scale.y*(1-(1-Number(e.ttr_closed_native_y_scale??.10))*u);
  }else if(kind==='garden-hinge'){
   q.rotateZ(-Number(e.ttr_closed_local_y_radians)*(1-k));
  }else if(kind==='garage-leaf'){
   q.position.y=Number(e.closed_y??.05)+(1.245-Number(e.closed_y??.05))*k;q.rotateZ(Number(e.closed_rotation_z??Math.PI/2)*(1-k));
  }else if(kind==='terrace-trolley'){
   q.rotateY(Math.PI/2*(1-k));
  }else if(kind==='hinge'){
   const axis=e.ttr_hinge_axis||'z',angle=Number(e.ttr_closed_radians||0)*(1-k);q.rotateOnAxis(axis==='x'?new C(1,0,0):axis==='y'?new C(0,1,0):new C(0,0,1),angle);
  }else if(kind==='towel-segment'){
   const s=Math.max(0,Math.min(1,k*20-act.segment));q.visible=s>0;q.scale.x=a.scale.x*Math.max(.001,s);
  }else if(kind==='towel-support'){
   q.visible=k>=act.u&&k>0;
  }else if(kind==='towel-roll'){
   const b=window.TTRSeason.get(track).track.shortcuts[0],x=b.at(k),v0=b.at(Math.max(0,k-.002)),v1=b.at(Math.min(1,k+.002)),angle=Math.atan2(v1.y-v0.y,v1.x-v0.x);
   q.position.set(x.x/45,(x.z||0)/45+a.base.y*(1-k),sign*x.y/45);q.rotation.set(0,-sign*angle,0,'YXZ');q.scale.x=a.scale.x*Math.max(.001,1-k);q.scale.z=a.scale.z*Math.max(.001,1-k);q.visible=k<.99999;
  }else throw Error('unsupported environmental activation '+kind);
  proof.push({name:q.name,kind,branch:i,fraction:k,visible:q.visible,pos:[q.position.x,q.position.y,q.position.z*sign],rotation:q.quaternion.angleTo(a.closed),scale:q.scale.toArray()});
 }
 hgStats[track].dynamicFrame={...(hgStats[track].dynamicFrame||{}),environmental:proof};
}
function hgEventKind(n){if(hgActivation(n))return null;const e=n.extras||{};return e.event||e.runtime_kind||e.ttr_event||e.event_kind||(n.name==='BATTERY_EVENT_DYNAMIC'?'battery':null)||(e.runtime_pose&&n.name?.startsWith('EVENT | ')?n.name.split(' | ')[1]:null);}
function hgGateKind(a,n,i){if(hgActivation(n))return false;const e=n.extras||{},parent=a.doc.nodes[a.matrices.parents.get(i)],p=parent?.extras||{};return e.open_rotation_x!==undefined||e.ttr_open_x_radians!==undefined||e.runtime_opening_rad!==undefined||e.role==='GATE_PIVOT'||n.name==='REMOTE_GATE_ARM_DYNAMIC'||(p.open_rotation_x!==undefined&&/animated.*arm/i.test(n.name||''));}
function hgBuild(h,track){
 const a=hgAsset;hgAssert(a?.track===track,'not prepared');const matCache=new Map(),texCache=new Map(),batches=new Map(),S=h.S,items=new Map(),moves=new Map(),replacements=new Map(),eventTemplates=new Map(),gates=[],activations=[],axis=new Pe().makeScale(1,1,a.reg.sign),root=new Mt;root.name='Higgsfield validated GLB';root.scale.z=a.reg.sign;S.add(root);
 const dynamicIndex=new Set(),props=a.reg.props;
 for(const [id,w] of a.matrices.world){const n=a.doc.nodes[id],ex=n.extras||{},pid=hgId(n,props);if(n.mesh===undefined)continue;
  const event=hgEventKind(n),replace=ex.replace_race_prop_id,isGate=hgGateKind(a,n,id);
  const moving=pid&&(props.get(pid).movable||ex.breakable||props.get(pid).breakable||props.get(pid).kind==='terrace-empty-pot'&&props.get(pid).breakable);
  if(event||replace||isGate||moving||hgActivation(n))dynamicIndex.add(id);
 }
 // Any mesh whose source ID shares an editable parent must follow that object.
 for(const [id,w] of a.matrices.world){const n=a.doc.nodes[id],ex=n.extras||{};if(ex.parent_race_prop_id&&[...dynamicIndex].some(i=>hgId(a.doc.nodes[i],props)===ex.parent_race_prop_id))dynamicIndex.add(id);}
 let totalTriangles=0,drawNodes=0,hidden=0,hybridExcluded=0;
 for(const [i,world] of a.matrices.world){if(a.drops?.has(i))continue;const n=a.doc.nodes[i],ex=n.extras||{};if(n.mesh===undefined||n.camera!==undefined||n.extensions?.KHR_lights_punctual)continue;
  if(a.reg.hybrid&&!hgActivation(n)&&(/^DYNAMIC_|^MOVABLE_|^EVENT_/.test(n.name||'')&&(track==='garage-grid'||!/^EVENT_green_garden_hose/.test(n.name||''))||track==='garage-grid'&&(/^PROP_cone_/.test(n.name||'')||/^SHORTCUT_steel_jack_ramp/.test(n.name||'')))){hybridExcluded++;continue;}
  if(/AUTHORITATIVE|reference path|collision proxy|centerline/i.test(n.name||'')){hidden++;continue;}
  const dynamic=dynamicIndex.has(i),mesh=a.doc.meshes[n.mesh],pid=hgId(n,props);hgAssert(mesh,'mesh missing');
  let group=null,localGroups=new Map(),localTransform=new Pe();
  if(dynamic){group=new Mt;group.name=n.name||'GLB dynamic '+i;world.decompose(group.position,group.quaternion,group.scale);root.add(group);group.userData={...ex};items.set(i,group);group.visible=ex.runtime_visible!==false;
  }
  for(const p of mesh.primitives){
   const q=hgPrimitive(a,p);totalTriangles+=q.I.length/3;hgAssert(totalTriangles<=900000,'triangle budget');
   const key=p.material??-1,dest=dynamic?localGroups:batches;
   const material=hgMaterial(a,key,matCache,texCache),transform=dynamic?localTransform:new Pe().multiplyMatrices(axis,world);
   // Transparent static pieces retain separate per-node depth ordering.
   const k=!dynamic&&material.transparent?key+':'+i:key;
   if(!dest.has(k))dest.set(k,{material,b:hgBatch()});hgAppend(dest.get(k).b,q,transform);
  }
  if(dynamic){for(const {material,b} of localGroups.values()){const mesh=new xe(hgGeom(b),material);mesh.castShadow=!material.transparent;mesh.receiveShadow=true;group.add(mesh);drawNodes++;}
   if(hgActivation(n)){activations.push({group,ex,act:hgActivation(n),base:group.position.clone(),closed:group.quaternion.clone(),scale:group.scale.clone()});}
   else if(ex.replace_race_prop_id){group.visible=false;group.scale.setScalar(ex.visible_scale||1);replacements.set(ex.replace_race_prop_id,group);}
   else if(hgEventKind(n)){group.visible=false;group.userData.initialScale=group.scale.x||1;group.scale.setScalar(ex.visible_scale||group.scale.x||1);const kind=hgEventKind(n);if(!eventTemplates.has(kind))eventTemplates.set(kind,[]);eventTemplates.get(kind).push(group);}
   else if(hgGateKind(a,n,i)){
    let closed=group.quaternion.clone(),angle=ex.open_rotation_x??ex.ttr_open_x_radians??ex.runtime_opening_rad??ex.rotation_open??(n.name==='REMOTE_GATE_ARM_DYNAMIC'?-1.633628:1.50796447);
    const parent=a.matrices.parents.get(i),pe=a.doc.nodes[parent]?.extras||{};
    if(pe.open_rotation_x!==undefined&&/animated.*arm/i.test(n.name||'')){angle=pe.open_rotation_x;a.matrices.world.get(parent).decompose(new C(),closed,new C());}
    if(ex.runtime_opening_rad!==undefined){const positions=mesh.primitives.flatMap(p=>a.doc.accessors[p.attributes.POSITION].min?.[2]??0),maxs=mesh.primitives.map(p=>a.doc.accessors[p.attributes.POSITION].max?.[2]??0);const center=(Math.min(...positions)+Math.max(...maxs))*.5;angle=-Math.sign(center||1)*Math.abs(angle);}
    gates.push({group,ex,closed,angle,axis:ex.role==='GATE_PIVOT'?'z':n.name==='REMOTE_GATE_ARM_DYNAMIC'?'lift':'x',baseY:group.position.y});
   }
   else if(pid){if(!moves.has(pid))moves.set(pid,[]);moves.get(pid).push({group,originY:group.position.y,scale:group.scale.x});}
  }
 }
 for(const {material,b} of batches.values()){h.metti(hgGeom(b),material,{ombra:!material.transparent,riceve:true});drawNodes++;}
 if(!a.reg.hybrid)hgAssert(moves.size>0&&activations.length>0&&gates.length===0&&eventTemplates.size>=2,'missing dynamic anchor bindings');
 {const activeBranches=track==='giardino-mini-gp'?window.TTRGardenPilot.gates:track==='garage-grid'?[{id:'garage-lift'}]:window.TTRExtraPilot.gates(track);
 const bound=new Set(activations.map(a=>Number.isInteger(a.act.index)?a.act.index:activeBranches.findIndex(b=>b.id===a.act.id)));
 hgAssert(gates.length===0&&bound.size===activeBranches.length&&activeBranches.every((_,i)=>bound.has(i)),'incomplete environmental activation branch binding '+track);}
 const warn=new xe(new Lt(.48,.032,5,32).rotateX(-Math.PI/2),new je({color:'#e4ae48',transparent:true,opacity:.75}));warn.visible=false;S.add(warn);
 h.hg={track,root,props,moves,replacements,eventTemplates,gates,activations,warn,sign:a.reg.sign,hybrid:!!a.reg.hybrid};
 Object.assign(hgStats[track],{triangles:totalTriangles,drawMeshNodes:drawNodes,staticBatches:batches.size,movableIds:[...moves.keys()],gateNodes:gates.length,environmentalNodes:activations.length,eventKinds:[...eventTemplates.keys()],ignoredReferenceNodes:hidden,hybridExcluded,hybrid:!!a.reg.hybrid});
}
function hgMoveGroup(g,q,sign,y){g.position.set(q.x/45,y,sign*q.y/45);g.rotation.set(0,-sign*((q.a||0)+(q.spin||0)),0,'YXZ');}
function hgKeepNativeDynamic(h,track,build){
 const before=new Set(h.S.children);
 build(h);
 const keys=track==='garage-grid'?['ggLift','ggArms','ggPistons','ggBarrier','ggSignal','ggMovable','ggTyre','ggSpring','ggSpill','ggWarning']:['gdLoose','gdGates','gdAcorn','gdDrops','gdWarn','gdWet','gdRipples'];
 const keep=new Set(),seen=new Set();
 const walk=o=>{if(!o||typeof o!=='object'||seen.has(o))return;seen.add(o);if(o.isObject3D){let root=o;while(root.parent&&root.parent!==h.S)root=root.parent;keep.add(root);return;}if(Array.isArray(o))o.forEach(walk);else for(const k of Object.keys(o))walk(o[k]);};
 for(const k of keys)walk(h[k]);
 // Keep detached references for the old animator, but never render obsolete artificial barriers/signs.
 for(const o of track==='garage-grid'?[h.ggBarrier,h.ggSignal]:h.gdGates||[]){if(!o)continue;let root=o;while(root.parent&&root.parent!==h.S)root=root.parent;keep.delete(root);}
 hgAssert(keep.size>3,'native dynamic object extraction failed');
 for(const o of h.S.children.slice())if(!before.has(o)&&!keep.has(o)){h.S.remove(o);o.traverse?.(m=>{m.geometry?.dispose();});}
 h.FO=new ze;h.FL=new ze;h.FC=new ze;h.FN=new ze;
 // Static gameplay-affecting hazards not contained in hosted set are retained from source.
 if(track==='garage-grid'){
  for(const d of GG.hazards){const x=ggu(d.x),z=ggu(d.y),m=K(x,.014,z,-d.a);
   if(d.kind==='grease'){const mesh=ggGreaseMesh('#71502e');mesh.position.set(x,.023,z);mesh.rotation.y=-d.a;mesh.scale.set(ggu(d.rx),1,ggu(d.ry));h.S.add(mesh);}
   else if(d.kind==='grate'){ggRound(h.FO,m,0,0,0,ggu(d.rx)*1.92,.025,ggu(d.ry)*1.92,X('#7d8992'),.055);ggBox(h.FO,m,0,.026,0,ggu(d.rx)*1.76,.006,ggu(d.ry)*1.76,X('#32383d'));for(let i=-4;i<=4;i++)ggBox(h.FL,m,i*ggu(d.rx)/5,.033,0,.046,.023,ggu(d.ry)*1.72,X('#b3bfc4'));}
   else ggPropR2(h.FO,m,{r:Math.min(d.rx,d.ry)*.97,type:'garage-wrench'},h.FL,h.FC);
  }
  if(GG.greaseTrail){const a=GG.greaseTrail.from,b=GG.greaseTrail.to,q=Math.atan2(b.y-a.y,b.x-a.x);ggBox(h.FO,K(ggu((a.x+b.x)/2),.014,ggu((a.y+b.y)/2),-q),0,0,0,ggu(Math.hypot(a.x-b.x,a.y-b.y)),.017,ggu(GG.greaseTrail.r*1.4),X('#ac7844'));}
 }else{
  // The exact hosted Garden includes both authored surface meshes. Preserve fallback
  // visual zones, but never hide real pavers/gravel with duplicate opaque ribbons.
  const cleanHostedGarden=track==='giardino-mini-gp'&&['ENV_damp_bend','ENV_pebble_field'].every(name=>hgAsset?.doc?.nodes?.some(n=>n.mesh!==undefined&&n.name===name));
  if(!cleanHostedGarden)for(const [zone,width,col] of [[GD.damp,GD.half*1.22,'#8e8066'],[GD.pebbles,GD.half*1.60,'#b7b2a1']])if(zone&&Number.isFinite(zone.start)&&Number.isFinite(zone.end)){
   for(let j=0;j<28;j++){const f=zone.start+(zone.end-zone.start)*j/28,g=zone.start+(zone.end-zone.start)*(j+1)/28;const a=GD.offset(f,-width/2),b=GD.offset(f,width/2),c=GD.offset(g,width/2),d=GD.offset(g,-width/2);const q=o=>[o.x/45,.026,o.y/45];h.FO.quad(q(a),q(b),q(c),q(d),X(col));}
  }
  hgStats[track].hostedGardenStaticZoneSurfaces=cleanHostedGarden;
 }
 hgStats[track].keptNativeDynamicRoots=keep.size;
}
function hgInstall(scenes){for(const track of Object.keys(hgFiles)){
 const s=scenes[track];hgAssert(s,'missing native configuration '+track);
 const old=s.scena,oc=old.costruisci,oa=old.anima;
 s.scena={...old,costruisci(h){if(hgAsset?.track!==track)throw Error('Environment GLB unavailable for '+track);const before=new Set(h.S.children);try{hgBuild(h,track);if(h.hg?.hybrid)hgKeepNativeDynamic(h,track,oc);}catch(err){for(const x of h.S.children.slice())if(!before.has(x)){h.S.remove(x);x.traverse?.(m=>{m.geometry?.dispose();m.material?.dispose?.()});}h.hg=null;h.FO=new ze;h.FL=new ze;h.FC=new ze;h.FN=new ze;hgStats[track]={fallback:String(err?.message||err)};throw err;}},anima(h,p,dt,t){if(h.hg){if(h.hg.hybrid){oa?.(h,p,dt,t);hgStats[track].dynamicFrame={native:true,gateFraction:p.ggGate??p.gdGate,gateRotations:track==='garage-grid'?[h.ggBarrier.rotation.x]:h.gdGates.map(g=>g.rotation.x)};}hgEnvironmentAnim(h,p);}else oa?.(h,p,dt,t);}};
}}
window.TTRHiggsGLBQA=Object.freeze({get tracks(){return Object.keys(hgFiles)},diagnostics:()=>JSON.parse(JSON.stringify(hgStats))});


/* Garage Grid Chat V2.2. Exact authored scene + runtime adapter: all geometry
 * functions from mondo.js and arte.js are preserved. No standalone race engine. */
const ggChatScene=window.TTRGarageChatV22?(()=>{
const T={Matrix4:Pe,Vector3:C,Quaternion:ct,Euler:Tt,Mesh:xe,MeshStandardMaterial:we,MeshBasicMaterial:je,Sprite:xr,SpriteMaterial:Hi,SphereGeometry:At,PlaneGeometry:tt,TorusGeometry:Lt,RingGeometry:yr,TubeGeometry:so,CatmullRomCurve3:no,Group:Mt,InstancedMesh:Mn,BufferGeometry:Be,BufferAttribute:lt,Float32BufferAttribute:Te,Color:_e,DoubleSide:Ot,DynamicDrawUsage:35048,AdditiveBlending:Mr};
const Fab=ze,mat=K,col=X,caso=ie,semina=dt,tela=it,lerp=fe,mod=di,clamp=Ce,smooth=me;
const pista=window.TTRGarageChatV22.pista;
const {B,T:giro,P,punto,lato,ostacoli,GOMMA,UGELLO,GRASSO,RAMPE,CRIC,MOLLA,profilo,quota,rampa,progressiva,BANCO,CORDOLI,FUSTI,CONI}=pista;
const scala=new T.Vector3();
const A=(()=>{
// Tutte le superfici nascono nel browser, senza immagini esterne.
const TAU=Math.PI*2;
function dot(x,X,Y,r,c) {
 x.fillStyle=c;x.beginPath();x.arc(X,Y,r,0,TAU);x.fill();
}
function linea(x,a,b,c,d,w,k) {
 x.beginPath();x.moveTo(a,b);x.lineTo(c,d);x.lineWidth=w;x.strokeStyle=k;x.stroke();
}
function cemento() {
 const t=tela(1024,1024,(x,w,h)=>{
  const d=x.createImageData(w,h);
  const reti=[4,8,16,32,64,128].map(n=>({n,a:Array.from({length:n*n},()=>caso()-.5)}));
  for(let j=0,k=0;j<h;j++)for(let i=0;i<w;i++){
   let f=(caso()-.5)*12;
   for(const {n,a} of reti){
    const u=i*n/w,v=j*n/h,s=u|0,t=v|0,du=u-s,dv=v-t,ss=(s+1)%n,tt=(t+1)%n;
    f+=((a[t*n+s]*(1-du)+a[t*n+ss]*du)*(1-dv)+(a[tt*n+s]*(1-du)+a[tt*n+ss]*du)*dv)*(n<16?13:7);
   }
   d.data[k++]=157+f;d.data[k++]=161+f;d.data[k++]=164+f;d.data[k++]=255;
  }
  x.putImageData(d,0,0);
  for(let j=0;j<3;j++)for(let i=0;i<3;i++){
   const X=w*i/3,Y=h*j/3;
   x.fillStyle=caso()<.5?'#5d6a720a':'#f3e4c10a';x.fillRect(X,Y,w/3,h/3);
   for(const [a,b,c] of [[0,5,'#29282c1c'],[1.6,1.3,'#f3eee6a5'],[-.1,1.75,'#364655c4']]){
    linea(x,X+a,Y,X+a,Y+w/3,b,c);linea(x,X,Y+a,X+w/3,Y+a,b,c);
   }
   for(let p=0;p<22;p++){
    const u=caso()*w/3;dot(x,X+u,Y+caso()*2,caso()*1.7,'#43495155');
    dot(x,X+caso()*2,Y+u,caso()*1.9,'#51566155');
   }
  }
  for(let i=0;i<3150;i++)dot(x,caso()*w,caso()*h,caso()*1.5,caso()<.5?'#24344320':'#fbede437');
  for(let j=0;j<32;j++){
   const a=caso()*w,b=caso()*w;
   linea(x,a,b,a+caso()*42,b+caso()*49-24,.9,'#453a371b');
  }
 },{rep:true});
 t.repeat.set(90/16,64/16);return t;
}
function scacchi(){
 return tela(128,512,(x,w,h)=>{
  for(let j=0;j<16;j++)for(let i=0;i<4;i++){x.fillStyle=(j+i)%2?'#fbf4df':'#17202d';x.fillRect(i*32,j*32,32,32);}
  for(let i=0;i<650;i++)dot(x,caso()*w,caso()*h,caso()*1.5,'#a390804c');
 });
}
function grasso(){
 return tela(256,256,x=>{
  const reg=Array.from({length:11},()=>caso()*.19);
  for(const [k,c] of [[1,'#453431ba'],[.93,'#221b2a'],[.78,'#251d30'],[.66,'#151c2a']]){
   x.fillStyle=c;x.beginPath();
   for(let i=0;i<=120;i++){
    const a=TAU*i/120,t=i*11/120,j=t|0,f=t-j;
    const r=k*(112+Math.sin(7*a)*5-55*(reg[j%11]*(1-f)+reg[(j+1)%11]*f)+4*Math.cos(3*a));
    x.lineTo(128+Math.cos(a)*r,128+Math.sin(a)*r);
   }
   x.closePath();x.fill();
  }
  x.lineCap='round';
  for(let [a,b,c,r] of [[3.5,4.14,'#53b8c386',79],[3.85,4.64,'#f3fcdfcc',90],[.4,1.6,'#a45ba880',74],[1.3,1.9,'#ffb0716d',62]]){
   x.beginPath();x.arc(128,128,r,a,b);x.lineWidth=5;x.strokeStyle=c;x.stroke();
  }
  for(let i=0;i<12;i++){
   const a=caso()*TAU,r=118;
   dot(x,128+r*Math.cos(a),128+r*Math.sin(a),1+caso()*5,'#221d28ce');
  }
 });
}
function marchioOlio(){
 return tela(128,128,x=>{
  dot(x,64,64,62,'#fffdde');dot(x,64,64,54,'#133045');
  x.fillStyle='#ffca2a';x.beginPath();x.moveTo(64,21);x.bezierCurveTo(57,42,33,59,39,81);
  x.bezierCurveTo(46,111,85,110,91,81);x.bezierCurveTo(94,59,69,39,64,21);x.fill();
  dot(x,53,80,7,'#fffada');
 });
}
function vetri() {
 return tela(512,256,(x,w,h)=>{
  const g=x.createLinearGradient(0,0,0,h);
  g.addColorStop(0,'#83e3ff');g.addColorStop(.55,'#f7f4df');g.addColorStop(1,'#ffcf89');x.fillStyle=g;x.fillRect(0,0,w,h);
  for(let i=0;i<25;i++){
   x.fillStyle=caso()<.5?'#9b7896bf':'#8874967a';x.fillRect(caso()*w,171+caso()*77,14+caso()*54,105);
  }
  x.fillStyle='#203548';for(let i=0;i<=5;i++)x.fillRect(i*102-3,0,6,h);
  for(let i=0;i<=2;i++)x.fillRect(0,i*127-3,w,7);
 });
}
function riquadro(){
 return tela(512,512,x=>{
  x.transform(1,0,-.2,1,60,0);
  for(let i=0;i<5;i++)for(let j=0;j<3;j++){
   x.fillStyle='#fff8c4';x.fillRect(50+82*i,16+165*j,71,146);
  }
  for(let i=1;i<=5;i++){x.globalAlpha=.78;x.drawImage(x.canvas,-2,-2,516,516);}
 },{srgb:false});
}

return {cemento,scacchi,grasso,marchioOlio,vetri,riquadro};})();
const costruisci=(()=>{

const PI=Math.PI, H=PI/2, giro2=PI*2;
const rosso='#eb2b27',cran='#920f14',ambra='#ffac11',petrolio='#017c84',ottone='#eea541',
 blu='#0962bf',nero='#151826',gomma='#222331',bordo='#344151',ferro='#778da0',
 chiaro='#c3ced4',avorio='#fff4d5',scuro='#0d101c',menta='#1ad4c4';
const metallo=['#d7e3ed','#ffa844','#a46c5b','#9db2c5'];
const colori=new Map();
function tinta(s){if(Array.isArray(s))return s;if(!colori.has(s))colori.set(s,col(s));return colori.get(s);}
const lamp=(k,l=2)=>col(k,l);
const v=(x,y,z)=>new T.Vector3(x,y,z);

function costruisci(W){
 semina(805);W.ventole=[];W.finestre=[];W.fasci=[];W.segnali=[];W.frecce=[];
 const S=W.S,{FO:O,FL:L,FC:C,FN:E}=W;
 // Piccole parti per le quali serve un metallo meno speculare della cromatura.
 W.mat.cromo.envMapIntensity=.84;
 const satin=new T.MeshStandardMaterial({vertexColors:true,metalness:.49,roughness:.36,envMapIntensity:1.12});
 const F=new Fab,ombre=[],ripetuti=[];
 let base=new T.Matrix4;
 const m=(x,y,z,a=0,b=0,c=0,s=1)=>base.clone().multiply(mat(x,y,z,a,b,c,s));
 function gruppo(x,y,z,a,fn,b=0,c=0,s=1){const p=base;base=m(x,y,z,a,b,c,s);fn();base=p;}
 function box(f,x,y,z,w,h,d,k,a=0,b=0,c=0){f.box(m(x,y,z,a,b,c),w,h,d,tinta(k),{y0:-h/2});}
 function cyl(f,x,y,z,r,h,k,n=16,b=0,c=0,r2=r){f.cil(m(x,y,z,0,b,c),r,r2,h,n,tinta(k),{y0:-h/2});}
 function tor(f,x,y,z,r,w,k,n=18,b=H,a=0,q=6){f.da(m(x,y,z,a,b),new T.TorusGeometry(r,w,q,n),tinta(k));}
 function tubo(f,pts,r,k,seg=14,facce=6){
  f.da(base,new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>v(...p))),seg,r,facce,false),tinta(k));
 }
 function asta(f,aa,bb,r,k,n=8){
  const a=v(...aa),b=v(...bb),di=b.clone().sub(a);
  const local=new T.Matrix4().compose(a,new T.Quaternion().setFromUnitVectors(v(0,1,0),di.clone().normalize()),v(1,1,1));
  f.cil(base.clone().multiply(local),r,r,di.length(),n,tinta(k));
 }
 function piastra(f,x,y,z,w,h,d,r,k){
  const a=w/2,b=h/2;
  f.prisma(m(x,y,z),[[-a+r,-b],[a-r,-b],[a,-b+r],[a,b-r],[a-r,b],[-a+r,b],[-a,b-r],[-a,-b+r]],d,tinta(k));
 }
 function mobile(g,material,pos,root=S,ombra=true){
  const t=new T.Mesh(g instanceof Fab?g.geo():g,material);root.add(t);
  t.castShadow=ombra;t.receiveShadow=true;pos.decompose(t.position,t.quaternion,t.scale);return t;
 }
 function copri(material,x,y,z,w,h,a=0,b=-H){
  return mobile(new T.PlaneGeometry(w,h),material,m(x,y,z,a,b),S,false);
 }
 function etichetta(map,luce=false,cut=.29){
  const p={map,alphaTest:cut,side:T.DoubleSide};
  return luce?new T.MeshBasicMaterial(p):new T.MeshStandardMaterial({...p,roughness:.64});
 }
 function ombra(x,z,w,d,a=0,y=.008){ombre.push(m(x,y,z,a,-H).scale(v(w,d,1)));}
 function serie(g,material,dati,shadow=true,paint=false){
  const s=new T.InstancedMesh(g,material,dati.length);S.add(s);s.frustumCulled=false;
  s.castShadow=shadow;s.receiveShadow=shadow;
  dati.forEach((p,i)=>{s.setMatrixAt(i,paint?p[0]:p);if(paint)s.setColorAt(i,new T.Color(p[1]));});return s;
 }
 // Scarta le intere zone fuori vista. Le istanze che si spostano restano in serie separate.
 function statiche(g,material,dati,paint=false){
  const zone=new Map();
  for(const voce of dati){
   const a=(paint?voce[0]:voce).elements;
   const id=Math.floor(a[12]/29)+4*Math.floor(a[14]/21);
   if(!zone.has(id))zone.set(id,[]);
   zone.get(id).push(voce);
  }
  for(const z of zone.values()){
   const t=serie(g,material,z,!paint,paint);
   t.receiveShadow=true;t.computeBoundingSphere();t.frustumCulled=true;
  }
 }
 function spia(x,y,z,r,tipo){
  const led=mobile(new T.SphereGeometry(r,10,7),new T.MeshBasicMaterial({color:ambra}),m(x,y,z),S,false);
  led.scale.y=.8;const glow=new T.Sprite(new T.SpriteMaterial({map:W.sfTondo,color:ambra,blending:T.AdditiveBlending,transparent:true,opacity:.46,depthWrite:false}));
  glow.position.copy(led.position);glow.position.y+=.05;glow.scale.setScalar(r*7);S.add(glow);
  W.segnali.push({led,glow,tipo});
 }
 const goccia=etichetta(A.marchioOlio());
 const viscoso=new T.MeshStandardMaterial({map:A.grasso(),transparent:true,roughness:.12,metalness:.28,depthWrite:false});
 const macchie=[],raggi=[[],[]];
 const olio=(x,z,a,w,h)=>macchie.push(m(x,.013,z,-a,-H).scale(v(w,h,1)));
 function pavimento(){
  W.pavimento=copri(new T.MeshStandardMaterial({map:A.cemento(),roughness:.65,metalness:.035}),43,0,29,90,64);
  // Sulla soletta ci sono giunti, gomme e tracce d'uso. Non c'è un nastro d'asfalto.
  const impronte=[];
  for(const [f1,f2,offset] of [[2.3,4.2,-.44],[4.3,5.63,.69],[9.85,11.8,-1.13],[15.42,16.91,.54],[18.43,19.65,-.88],[24.99,26.98,.6],[31.36,33.6,-.52],[39.5,41.68,.7]]){
   for(const d of [-.24,.24]){
    let a,b;
    for(const i of W.serie(f1,f2)){
     const p=giro.P[i],o=offset+d+Math.sin(4*p.f)*.21;
     const pt=t=>[p.x+p.nx*t,p.h+.012,p.z+p.nz*t],c=pt(o-.062),e=pt(o+.062);
     if(a)impronte.push(...a,...b,...c,...b,...e,...c);
     a=c;b=e;
    }
   }
  }
  const segni=new T.BufferGeometry();
  segni.setAttribute('position',new T.Float32BufferAttribute(impronte,3));
  const matG=new T.MeshBasicMaterial({color:'#3c3138',transparent:true,depthWrite:false,opacity:.175,side:T.DoubleSide});
  matG.forceSinglePass=true;mobile(segni,matG,mat(),S,false).renderOrder=2;
  for(const o of GRASSO)olio(o.x,o.z,o.a,o.rx*2.36,o.rz*2.39);
  const via=punto(0);copri(etichetta(A.scacchi()),via.x,.016,via.z,1.14,4.95,-via.a);
  for(const [x,z,a] of [[24,54,.08],[45.5,43.84,-.23],[84,29,H],[59,29,H],[74,4,0],[36.6,13,-.04],[2.34,26,H],[13.2,38,.22]]){
   gruppo(x,0,z,a,()=>{
    box(F,0,.019,0,3.07,.037,1.15,ferro);box(O,0,.037,0,2.93,.031,1.02,scuro);
    for(let i=0;i<16;i++)box(F,i*.18-1.35,.055,0,.088,.028,.97,ferro);
   });
  }
  // Alto muro di fondo, battiscopa basso in primo piano e serrande laterali.
  const vetri=etichetta(A.vetri(),true),luce=A.riquadro();
   box(O,43,5,-1.74,89,10,.5,'#c9b999');box(L,43,1.72,-1.34,89,3.44,.28,'#0e626a');
   box(L,43,3.64,-1.38,89,.38,.35,rosso);box(O,43,.28,-1.22,89,.56,.28,bordo);
   box(L,43,.34,59.56,89,.68,.78,'#103a50');box(L,43,.67,59.56,89,.13,.8,ambra);
  for(let i=0;i<2;i++){
   const xx=i?87.25:-.96;
   box(O,xx,2.6,29,.68,5.2,61,'#416177');box(L,xx,3.58,29,.72,.4,61,ambra);
   const sign=i?-1:1;
   box(O,xx+sign*.37,.38,29,.26,.76,60,bordo);
   for(let j=0;j<11;j++)box(F,xx+sign*.36,2.6,6*j,.4,5.3,.42,bordo);
   for(let z=3;z<59;z+=6){
    box(F,xx+sign*.42,4.59,z,.39,.57,4.12,bordo);
    box(E,xx+sign*.64,4.58,z,.09,.19,3.98,lamp('#cedfea',1.45));
    for(let d=0;d<2;d++)box(F,xx+sign*.465,1+d*.3,z,.15,.13,5.85,ferro);
    if(z%18===9){
     box(L,xx+sign*.49,2.47,z,.22,1.08,3.65,ambra);
     for(let j=-3;j<=3;j++)box(O,xx+sign*.62,2.47,z+j*.44,.055,1.124,.225,nero,0,.42);
    }
   }
  }
  for(let i=0;i<7;i++){
   const x=5.8+i*12.4;
   if(i===3){
    box(O,x,4.25,-1,11,8.5,.57,bordo);
    for(let j=0;j<13;j++)box(F,x,j*.57+.4,-.64,10.48,.5,.38,j===7?rosso:ferro);

   }else{
    box(O,x,6.52,-1.38,10.71,4.55,.62,bordo);
    W.finestre.push(copri(vetri,x,6.52,-1.038,10.35,4.14,0,0));
    box(F,x,4.35,-1,11,.2,.96,ferro);
   }
   box(F,x-6.1,4.85,-1,.49,9.7,1,petrolio);
   box(E,x,9.23,-.83,7.44,.16,.34,lamp('#fff6de',1.75));
   raggi[0].push(m(x+1.4,.025,6+i%3*1.72,-.13,-H).scale(v(10,13,1)));
  }
  for(let j=0;j<5;j++)raggi[1].push(m(6+j*17,.021,38+Math.sin(j*4)*6,-.18,-H).scale(v(13,16,1)));
  for(const [i,dati] of raggi.entries()){
   const b=W.alone(i?'#ffe4ae':'#ffcb75',.085,luce);W.fasci.push(b);
   b.forceSinglePass=true;serie(new T.PlaneGeometry(1,1),b,dati,false);
  }
  // Piccole perdite e aloni fuori dalla traiettoria.
  for(let [x,z] of [[41,5],[31,8],[21,38],[72,40],[55,41],[4,50],[28,24],[56,20],[22,3]]){
   olio(x,z,caso(),1.1+caso(),.64+caso());
  }
  serie(new T.PlaneGeometry(1,1),viscoso,macchie,false).receiveShadow=true;
 }
 // Sezione esagonale con foro, faccia inclinata e parete interna scura.
 function dado() {
  const f=new Fab,anello=(r,y,i)=>[r*Math.cos(i*PI/3),y,r*Math.sin(i*PI/3)];
  const strati=[[.245,.008],[.249,.093],[.206,.133],[.139,.133],[.115,.113],[.115,.014]];
  for(let i=0;i<6;i++)for(let j=0;j<strati.length-1;j++){
   const a=strati[j],b=strati[j+1],lum=[.74,1.22,1,.46,.085][j];
   f.quad(anello(...a,i),anello(...b,i),anello(...b,i+1),anello(...a,i+1),col('#ffffff',lum));
  }
  f.poli(mat(),Array.from({length:6},(_,i)=>anello(.117,.021,5-i)),col('#101527'));return f.geo();
 }
 function sponde(){
  const geo=dado();const pacco=[];
  for(const {x,z,k} of CORDOLI){
   pacco.push([m(x,0,z,caso()*2),metallo[k]]);
   ombra(x+.038,z+.03,.87,.681);
  }
  statiche(geo,satin,pacco,true);
  const mobili=pista.mobili();
  W.dadi=serie(geo,satin,Array.from({length:mobili.length-CONI.length},()=>mat()));
  const f=new Fab;
  box(f,0,.066,0,.79,.13,.79,nero);box(f,0,.15,0,.705,.08,.705,'#fa4312');
  cyl(f,0,.34,0,.31,.32,'#f0380b',12,0,0,.224);
  cyl(f,0,.594,0,.224,.19,avorio,12,0,0,.168);
  cyl(f,0,.812,0,.168,.247,'#ff5607',12,0,0,.105);
  cyl(f,0,.94,0,.068,.015,cran,10);
  W.coni=serie(f.geo(),W.mat.opaco,CONI.map(()=>mat()));
  W.coni.instanceMatrix.setUsage(T.DynamicDrawUsage);
  W.dadi.instanceMatrix.setUsage(T.DynamicDrawUsage);
 }
 function rampa(r){
  const b=r===CRIC, pr=b?B:giro, f=new Fab, f2=new Fab;
  const colore=b?rosso:ambra,fine=b?r.fine:r.stacco;
  const staz=s=>{
   const u=s/pr.passo,i=Math.floor(u),p=pr.P[i],q=pr.P[i+1],k=u-i;
   const a=Math.atan2(lerp(p.nx,q.nx,k)*-1,lerp(p.nz,q.nz,k));
   return {x:lerp(p.x,q.x,k),z:lerp(p.z,q.z,k),a,nx:-Math.sin(a),nz:Math.cos(a),y:profilo(r,s)};
  };
  const n=Math.ceil((fine-r.inizio)/.22);
  for(let j=0;j<n;j++){
   const a=staz(lerp(r.inizio,fine,j/n)),c=staz(lerp(r.inizio,fine,(j+1)/n));
   const V=(p,d,h)=>[p.x+p.nx*d,p.y+.026+h,p.z+p.nz*d];
   const lame=(f0,v1,v2,h,k)=>{
    f0.quad(V(a,v2,h),V(c,v2,h),V(c,v1,h),V(a,v1,h),tinta(k));
   };
   const w=r.w;
   lame(f,-w,w,0,b?'#8799a6':'#5c7285');
   for(const d of [-1,1]){
    const x=d*w,z=d*(w-.24);
    lame(f,Math.min(x,z),Math.max(x,z),.026,j%6<3?ambra:'#212733');
    f.quad(V(a,x,-.16),V(c,x,-.16),V(c,x,.03),V(a,x,.03),tinta(colore));
    const borde=d*(w-.088);
    if(j%3===0)box(f2,...V(a,borde,.055),.22,.08,.105,'#ffec9f',-a.a);
    if(j%3===0){
     const u=d*(w-.345);cyl(f,...V(a,u,.014),.058,.026,chiaro,6);
    }
   }
   if(j===0||j===n-1||j===Math.floor(n/3)||j===Math.floor(n*2/3))
    box(f,...V(a,0,.011),.04,.026,w*2-.5,nero,-a.a);
   if(j%2===0)for(let k=-Math.floor((w-.42)/.38);k<=Math.floor((w-.42)/.38);k++){
    const d=.375*k+(j%4===0?.062:-.062);
    box(f,...V(a,d,.008),.19,.021,.057,'#c3d6e5',-a.a+((k+j/2)%2?.68:-.68));
   }
   if(j===n-1)f.quad(V(c,w,-.18),V(c,-w,-.18),V(c,-w,.024),V(c,w,.024),col(ferro));
  }
  const plano=mobile(f,satin,mat());plano.material=plano.material.clone();plano.material.side=T.DoubleSide;
  const leds=mobile(f2,W.mat.luce.clone(),mat(),S,false);
  W.frecce.push({plano,leds,r});
  const mid=staz((r.inizio+fine)/2);
  ombra(mid.x,mid.z,fine-r.inizio+3,r.w*2+2,-mid.a);
  if(r===MOLLA){
   gruppo(62.23,0,50.9,.104,()=>{
    box(O,0,.011,0,5.36,.022,4.86,bordo);
    for(const d of [-1,1])for(const x of [1.73,.27]){
     const punti=[],spire=x>1?5:3;
     for(let j=0;j<=60;j++){
      const a=giro2*spire*j/60,px=x+.29*Math.cos(a);
      const tetto=profilo(r,r.inizio+px+2.52);
      punti.push([px,.115+(tetto-.19)*j/60,d*1.95+.29*Math.sin(a)]);
     }
     tubo(L,punti,x>1?.065:.048,ambra,spire*12,6);
     cyl(F,x,.063,d*1.95,.45,.078,ferro);
    }
    for(const z of [-1.1,1.1])asta(F,[.25,.04,z],[2.5,1.3,z],.093,petrolio);
   });
  }else{
   box(F,20.36,.008,20,12.58,.015,2.89,bordo);
   W.forbice=[];
   for(const d of [-1,1])for(const j of [-1,1]){
    const t=new Fab;t.box(mat(),3.83,.21,.16,col(j<0?cran:rosso),{y0:-.105});
    const q=mobile(t,W.mat.lucido,mat(20.43,.48,20+d*(1.12+j*.086)));
    W.forbice.push({q,j});
   }
   for(const z of [18.75,21.25])for(const x of [18.75,22.08])cyl(C,x,.155,z,.17,.22,chiaro,12,H);
   const p=new Fab;p.box(mat(.705,0,0),1.41,.11,3.04,col(rosso),{y0:-.055});
   for(const d of [-1,1])for(let j=-4;j<=4;j++)p.box(mat(.72,d*.073,j*.33,-.36,0,d<0?PI:0),1.13,.027,.161,col(j%2===0?avorio:nero),{y0:-.013});
   W.sbarra=mobile(p,W.mat.lucido,mat(26.77,.084,20));
   for(const d of [-1,1]){
    const z=20+d*1.78;
    box(L,26.98,.49,z,.55,.98,.46,rosso);box(F,26.98,1.01,z,.6,.11,.5,bordo);
    spia(26.98,1.23,z,.224,'cric');
   }
  }
 }
 // Pneumatico cavo con spalla raccordata e tasselli incrociati, riusato con scale diverse.
 function pneumatici(){
  const p=new Fab;
  p.tornio(mat(),[[.59,-.34],[.89,-.34],[.97,-.25],[.994,-.12],[.994,.12],[.97,.25],
   [.89,.34],[.62,.34],[.56,.29],[.56,-.27],[.59,-.34]],18,col('#20252d'),{ao:.5,su:1.04});
  for(let i=0;i<16;i++){
   const a=giro2*i/16;
   for(const d of [-1,1])p.box(mat(Math.sin(a),0,Math.cos(a),a,0,.24*d).multiply(mat(0,.154*d,0)),.204,.244,.079,col('#30333c'),{y0:-.122});
  }
  for(const [a,b,t] of [[.62,.664,'#484b50'],[.814,.834,'#726f67']])
   p.da(mat(0,.343,0,0,-H),new T.RingGeometry(a,b,18),col(t));
  for(let j=0;j<2;j++)for(let i=-2;i<=2;i++){
   const a=PI*j+i*.138;p.poli(mat(.75*Math.sin(a),.349,.75*Math.cos(a),a),[[-.034,0,-.039],[-.034,0,.039],[.034,0,.039],[.034,0,-.039]],col(i%2?avorio:ambra));
  }
  W.geoRuota=p.geo();
  W.ruota=new T.Group;S.add(W.ruota);
  mobile(W.geoRuota,W.mat.opaco,mat(0,0,0,0,0,H,1.29),W.ruota);
  W.omRuota=copri(new T.MeshBasicMaterial({color:'#0c1022',map:W.sfTondo,depthWrite:false,transparent:true,opacity:.85}),0,.043,0,3.04,2.11);
 }
 function pila(x,z,r,n=1,a=0){
  ombra(x,z,r*3.48,r*3.48);
  for(let i=0;i<n;i++)ripetuti.push(m(x+.047*Math.sin(i),(.36+.711*i)*r,z,a+.68*i,0,0,r));
 }
 function bussola(x,z,s=1,y=0){
  gruppo(x,y,z,0,()=>{
   if(y===0)ombra(0,0,1.59,1.54);
   cyl(F,0,.31,0,.42,.61,ferro,14);
   cyl(O,0,.49,0,.427,.106,nero,14);cyl(L,0,.49,0,.43,.045,ambra,14);
   cyl(C,0,.72,0,.4,.24,chiaro,16);
   cyl(O,0,.847,0,.285,.017,scuro,6);
  },0,0,s);
 }
 function fusto(x,z,k=ambra,s=1,a=0){
  gruppo(x,0,z,a,()=>{
   ombra(0,0,3.98,3.86);
   cyl(L,0,1.53,0,1.18,3.05,k,24);
   for(const j of [.12,.92,2.14,3.03])tor(L,0,j,0,1.17,.071,k,24);
   cyl(F,0,3.045,0,1.08,.043,k,24);cyl(F,.67,3.12,.15,.206,.12,chiaro,6);
   cyl(O,-.68,3.115,-.23,.109,.114,nero,8);
   cyl(O,0,1.52,0,1.192,.808,avorio,24);
   copri(goccia,0,1.54,1.211,.97,.97,0,0);
  },0,0,s);
 }
 function batteria(x,z,a,s=1){
  gruppo(x,0,z,a,()=>{
   ombra(0,0,4.76,3.7);piastra(O,0,.85,0,3.06,1.7,1.92,.1,nero);
   box(O,0,1.74,0,3.17,.22,2.01,bordo);
   for(let j=-1;j<=1;j+=2){
    cyl(C,j*1.075,1.98,-.46,.27,.25,ferro,12);
    cyl(L,j*1.075,2.14,-.46,.245,.11,j>0?rosso:blu,12);
    box(O,j*1.075,2.21,-.46,.27,.017,.056,avorio);
    if(j===1)box(O,j*1.075,2.21,-.46,.056,.017,.27,avorio);
   }
   for(let j=0;j<6;j++)cyl(O,(j-2.5)*.417,1.9,.51,.15,.086,nero,10);
   box(O,0,1.04,.968,2.25,.84,.025,avorio);box(L,0,.74,.989,2.26,.24,.029,'#07669b');
   for(let i=0;i<4;i++)box(O,-.77+i*.49,1.16,.997,.27,.26,.043,i===3?rosso:petrolio);
  },0,0,s);
 }
 function ruotina(x,y,z,r){
  cyl(O,x,y,z,r,r*.79,nero,12,H);cyl(F,x,y,z+r*.36,r*.58,.096,ferro,10,H);
  cyl(C,x,y,z+r*.414+.048,r*.24,.08,chiaro,6,H);
 }
 function carrello(x,z,a,s=1,k=rosso){
  gruppo(x,0,z,a,()=>{
   ombra(0,.18,7.88,4.85);
   for(const i of [-1,1])for(const j of [-1,1]){
    box(F,i*1.81,.59,j*.855,.42,.46,.39,bordo);ruotina(i*1.81,.36,j*.855,.344);
   }
   piastra(L,0,2.17,0,4.92,3.07,2.43,.097,k);box(O,0,2.13,1.226,4.44,2.67,.11,cran);
   for(let j=0;j<5;j++){
    const y=1.1+j*.524,d=j===3?.24:0;
    box(L,0,y,1.294+d/2,4.31,.475,.21+d,k);
    box(F,0,y+.142,1.422+d,3.81,.128,.081,chiaro);
    box(O,1.64,y-.059,1.413+d,.38,.123,.035,avorio);
   }
   box(O,0,3.765,0,5.08,.18,2.63,nero);box(F,0,3.862,0,4.81,.047,2.39,bordo);
   for(const d of [-1,1])box(C,2.71,3.13,.77*d,.57,.1,.11,chiaro);
   box(C,2.99,3.15,0,.12,.13,1.65,chiaro);
   for(let j=0;j<6;j++)cyl(F,-1.69+j*.62,4.06,-.29,.24,.35,chiaro,8);
   box(L,.29,4.044,.537,2.97,.224,.43,ambra,.096);
  },0,0,s);
 }
 function ventola(x,y,z,r,rapida){
  const p=new Fab;
  for(let i=0;i<6;i++)p.box(mat(0,0,0,0,0,i*PI/3).multiply(mat(.5,0,0,0,.31,.18)),.71,.265,.097,col(rapida?avorio:rosso),{y0:-.133});
  p.cil(mat(0,0,0,0,H),.216,.216,.11,12,col(chiaro));
  const q=mobile(p,W.mat.lucido,m(x,y,z,0,0,0,r));W.ventole.push({q,rapida});
  tor(F,x,y,z,r*.941,r*.072,bordo,24,0);
 }
 function motore(x,z,a,s=1){
  gruppo(x,0,z,a,()=>{
   ombra(0,0,8.35,8.47);
   for(let d of [-1,1]){
    box(L,1.67*d,.22,0,.545,.412,5.54,cran);box(F,d*1.67,.79,.18,.27,1.29,.38,ferro);
   }
   box(O,0,.87,0,2.96,1.16,4.07,nero);
   piastra(F,0,1.56,0,3.36,1.25,4.34,.31,ferro);
   for(const d of [-1,1]){
    gruppo(d*1.4,2.38,0,0,()=>{
     box(F,0,0,0,1.42,.93,4.39,chiaro);
     box(O,0,.49,0,1.51,.114,4.39,nero);
     piastra(L,0,.77,0,1.49,.47,4.43,.126,rosso);
     for(const i of [-1,0,1])box(F,i*.27,1.01,0,.092,.057,3.71,chiaro);
     for(const i of [-1,1])for(const j of [-1,1])cyl(F,i*.584,1.037,j*1.87,.085,.109,chiaro,6);
    },0,-.55*d);
    for(let j=0;j<4;j++){
     const z=-1.52+j*1.013;
     tubo(C,[[d*1.93,2.02,z],[d*2.58,2.03,z],[d*2.93,1.61,z+.1],[d*2.78,1.01,z+.38],[d*2.54,.74,1.53+.25*j]],.173,chiaro,11,7);
     tubo(O,[[0,2.44,-1.96],[d*.63,3.3,z-.31],[d*1.2,3.44,z],[d*1.4,3.16,z]],.053,nero,9,5);
     const x=d*.485;
     cyl(F,x,3.08,z,.253,1.25,bordo,12);
     cyl(C,x,3.68,z,.269,.41,chiaro,14,0,0,.405);
     tor(C,x,3.9,z,.382,.056,chiaro,14);
     cyl(O,x,3.89,z,.31,.043,scuro,14);
    }
    cyl(C,d*2.56,.77,2.3,.299,1.15,chiaro,14,H);
    cyl(O,d*2.56,.77,2.888,.237,.03,scuro,14,H);
    cyl(F,.986*d,2.29,2.3,.458,.35,ferro,18,H);
    cyl(C,.986*d,2.29,2.49,.23,.17,chiaro,8,H);
    asta(O,[1.34*d,2.14,2.48],[.5*d,1.03,2.48],.098,nero);
   }
   cyl(F,0,1.4,2.27,.674,.47,bordo,22,H);ventola(0,1.48,2.72,.91,false);
   box(O,0,2.76,0,1.38,.47,4.3,nero);
  },0,0,s);
 }
 function compressore(x,z,a,s=1){
  gruppo(x,0,z,a,()=>{
   ombra(0,0,8.9,5.62);
   for(const d of [-1,1])for(const t of [-1,1])ruotina(d*1.81,.469,t*.751,.46);
   L.tornio(m(0,1.69,0,0,0,H),[[.01,-3.39],[.57,-3.3],[1,-2.99],[1.16,-2.5],[1.16,2.46],[1,2.96],[.58,3.3],[.01,3.39]],24,col(blu),{ao:.79});
   for(const d of [-1,1])tor(L,d*2.11,1.69,0,1.173,.056,'#00437c',24,0,H);
   box(F,0,2.88,0,3.94,.26,1.49,bordo);
   piastra(O,-.87,3.57,-.05,1.89,1.39,1.39,.24,nero);
   for(let j=0;j<6;j++)box(F,-1.49+j*.246,3.69,-.056,.085,1.24,1.44,ferro);
   cyl(O,.97,3.69,.06,.98,1.54,nero,21,H);
   ventola(.97,3.68,.874,.94,true);
   for(let i of [-1,0,1])box(F,.97+i*.38,3.69,1.056,.064,1.3,.06,ferro);
   tubo(F,[[-2.2,1.86,0],[-2.53,3.68,.21],[-2.29,4.16,.29],[-1.53,4.11,.02]],.119,ottone);
   cyl(F,-1.87,2.36,.98,.44,.28,ferro,20,H);
   cyl(O,-1.87,2.36,1.131,.359,.032,avorio,18,H);
   asta(L,[-1.87,2.36,1.167],[-1.69,2.57,1.167],.036,rosso);
   for(let j=0;j<3;j++)box(O,-.46+j*.4,1.64,1.16,.225,.84,.052,avorio,0,0,-.41);
   for(let d of [-1,1])box(F,3.36,2.23,d*.628,.146,2.35,.17,ferro,0,0,-.28);
   box(O,3.69,3.36,0,.24,.24,1.57,nero);
  },0,0,s);
 }
 function chiave(x,z,a,s=1){
  gruppo(x,0,z,a,()=>{
   ombra(0,.15,9.23,1.52);ombra(2.84,0,3.98,3.85);ombra(-3.01,0,2.7,2.5);
   box(F,-.165,.137,0,5.25,.211,.668,chiaro);
   box(F,-.12,.25,0,4.23,.035,.43,ferro);
   for(const d of [-1,1])box(C,-.2,.213,.274*d,4.87,.074,.076,chiaro);
   const p=[[1.99,.306],[2.12,-.422],[2.37,-.83],[2.89,-1.05],[3.32,-1.02],[3.69,-.74],
    [2.91,-.52],[2.79,-.08],[3.1,.46],[4.03,.185],[3.84,.63],[3.34,.997],[2.73,1.03],[2.25,.726]];
   F.prisma(m(0,.147,0,0,H),p,.282,col(chiaro));
   F.tornio(m(-3,0,0),[[.44,.02],[.68,.02],[.76,.12],[.73,.26],[.651,.332],[.456,.332],[.407,.236],[.44,.02]],12,col(chiaro));
   tor(C,-3,.312,0,.62,.045,chiaro,16);
  },0,0,s);
 }
 function giravite(x,z,a,s,k){
  gruppo(x,0,z,a,()=>{
   ombra(-1.2,.1,5,1.73);ombra(1.48,0,5.78,.74);
   cyl(C,1.6,.24,0,.132,4.71,chiaro,10,0,H);
   box(F,3.98,.24,0,.49,.087,.33,ferro);
   L.tornio(m(-1.52,.535,0,0,0,H),[[.04,-1.49],[.41,-1.46],[.44,-1.25],[.33,-1.15],[.55,-.84],[.55,1.1],[.48,1.38],[.22,1.53],[.01,1.53]],14,col(k));
   for(let j=0;j<7;j++){
    const t=j*giro2/7;
    cyl(O,-1.74,.547+.506*Math.sin(t),.51*Math.cos(t),.084,1.83,bordo,7,0,H);
   }
   cyl(F,-.055,.535,0,.31,.327,ferro,12,0,H);
  },0,0,s);
 }
 function cric(){
  gruppo(23.4,0,24.1,.26,()=>{
   ombra(0,0,6.65,3.97);
   for(let d of [-1,1]){
    L.prisma(m(0,0,d*.74),[[-2.07,.24],[2.04,.24],[2.08,.67],[-1.42,1.09],[-2.02,.93]],.26,col(rosso));
    for(let i of [-1,1])ruotina(i*1.72,.358,d*.971,.334);
   }
   box(L,.03,1.01,0,3.52,.398,1.05,cran,0,0,.287);
   cyl(O,1.48,1.78,0,.71,.212,nero);cyl(F,1.49,1.91,0,.581,.13,ferro,10);
   cyl(F,-2.14,2.06,0,.145,3.08,chiaro,12,0,.32);
   cyl(O,-2.67,3.72,0,.199,1.17,nero,12,0,.32);
  });
 }
 function aria(){
  const p=lato(UGELLO,-2.73);
  box(O,p.x,.164,p.z,1.17,.327,.68,nero);
  cyl(F,p.x,.412,p.z,.286,.758,ottone,12,H);cyl(F,p.x,.412,p.z-.37,.23,.195,ferro,12,H);
  const pts=[];
  for(let i=0;i<=130;i++){
   const t=i/130,a=giro2*10*t;
   pts.push([66.78+3.46*t,.535+Math.sin(a)*.37,36.69+Math.cos(a)*.37]);
  }
  tubo(L,[[70.02,36.68],[70.56,36.72],[71.12,35.81],[p.x,p.z+.22]].map(([x,z])=>[x,.455,z]),.127,ambra,14);
  tubo(L,pts,.097,ambra,116,6);tubo(L,[[66.78,.55,37.05],[66.24,.35,37.9],[68.7,.31,38.39],[70.72,1.23,37.41]],.132,ambra,21);
  spia(p.x+.62,.36,p.z,.184,'aria');
  const getto=new T.Group;getto.position.set(p.x,.336,p.z-.32);S.add(getto);W.getto=getto;
  const f=new Fab;
  for(let j=0;j<6;j++){
   const d=(j-2.5)*.29;
   f.da(mat(),new T.TubeGeometry(new T.CatmullRomCurve3([v(d*.2,0,0),v(d,.158,-.91),v(d*1.28,.071,-1.83),v(d*1.6,.255,-2.66)]),10,.028,5),col('#d7ffff'));
  }
  W.fili=mobile(f,new T.MeshBasicMaterial({vertexColors:true,transparent:true,opacity:.6,depthWrite:false}),mat(),getto,false);
  W.nebbia=serie(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:W.sfTondo,color:'#e6fbff',transparent:true,opacity:.68,depthWrite:false}),Array.from({length:14},()=>mat()),false);
 }
 // Scala comune per l'attrezzatura. Un pneumatico da officina ha diametro 3,04.
 function morsa(x,y,z,a=0){
  gruppo(x,y,z,a,()=>{
   cyl(L,0,.104,0,.497,.2,blu,16);box(L,0,.361,0,.83,.4,.69,blu);
   box(F,.22,.59,0,1.26,.174,.37,bordo);
   for(const d of [-1,1]){
    box(L,.31*d,.72,0,.284,.535,.83,blu);
    box(F,.25*d,.96,0,.22,.145,.89,chiaro);
    box(O,.162*d,.973,0,.048,.119,.884,nero);
   }
   cyl(C,.82,.59,0,.117,.4,ferro,9,0,H);
   cyl(F,.95,.58,0,.045,.901,chiaro,8,0,.13);
   for(const d of [-1,1])cyl(C,.95-.057*d,.58+.439*d,0,.078,.09,chiaro,8);
  });
 }
 // Il portale della vecchia pista era un banco a giorno. Il piano centrale
 // in vetro si schiarisce quando una vettura entra dietro al telaio.
 function sottobanco(){
  const {x,z,altezza:h}=BANCO;
  gruppo(x,0,z,0,()=>{
   ombra(0,.27,7.44,11.38);
   // La mensola anteriore è sul ripiano basso. Si vede l’auto sotto
   // il piano di vetro anche con le inquadrature di gara del kit.
   const bordi=new Fab;
   for(const d of [-1,1]){
    for(const k of [-1,1]){
     const x=d*1.77,z=k*3.86;
     box(O,x,.115,z,.66,.23,.69,nero);
     box(F,x,.93,z,.46,1.8,.47,bordo);
     box(L,x,1.03,z,.38,1.57,.486,rosso);
     for(const y of [.48,.87])box(L,x,y,z,.49,.18,.51,ambra);
     const alto=k>0?bordi:L;
     box(alto,x,2.88,z,.295,2.29,.31,rosso);
     for(const y of [2.26,3.54,3.96])box(alto,x,y,z,.361,.125,.36,ferro);
     asta(k>0?bordi:F,[x,2.9,z],[x-d*.75,3.96,z],.056,ferro);
     ombra(x,z,1.36,1.39);
    }
    const zz=d*3.84,quota=d>0?-2.24:0;
    box(F,0,.76,zz,3.65,.23,.31,bordo);
    box(L,0,3.73+quota,zz,4.2,.51,1.02,cran);
    box(L,0,3.91+quota,zz,4.25,.211,1.237,rosso);
    box(O,0,4.08+quota,zz,4.22,.19,1.24,'#c27b3b');
    for(let i=0;i<5;i++)box(O,0,4.173+quota,zz-.475+.237*i,4.19,.047,.224,i%2?'#e79d52':'#f3b266');
    for(let i=-1;i<=1;i++)box(O,i*1.27,3.76+quota,zz+.529,1.2,.25,.07,nero);
    if(d<0)box(E,0,3.68,-3.252,3.46,.049,.097,lamp('#c7f7ff',1.45));
   }
   const verre=new T.MeshStandardMaterial({color:'#69c4d2',metalness:.22,roughness:.27,opacity:.26,
    transparent:true,depthWrite:false,side:T.DoubleSide});
   verre.forceSinglePass=true;W.cristallo=copri(verre,0,h-.038,.373,3.78,7.28);
   box(bordi,0,h-.088,3.961,4.12,.148,.157,ferro);
   box(bordi,0,h-.003,3.97,3.53,.042,.118,menta);
   for(const d of [-1,1]){
    const x=1.94*d;
    box(bordi,x,h-.14,.355,.219,.31,7.27,rosso);
    for(let k=0;k<18;k++)box(bordi,x,h+.031,-3.06+k*.4,.216,.062,.395,k%2?ambra:bordo);
    for(const k of [-1,1])box(bordi,x,h-.233,.34+3.24*k,.264,.441,.731,ferro);
    for(const j of [1,2])box(bordi,d*(1.34+.174*j),h-.02,d*1.6,.035,.02,1.42,avorio,.05);
   }
   const l=W.mat.lucido.clone();l.transparent=true;l.depthWrite=false;
   W.traverse=mobile(bordi,l,mat(),S,false);
   morsa(1.09,4.18,-3.86,-.14);
   for(let i=0;i<4;i++)bussola(-1.69+i*.444,-3.83,.38+i*.018,4.192);
   gruppo(0,1.96,0,0,()=>{
    giravite(-.83,3.88,-.15,.185,rosso);
    chiave(.85,3.8,.04,.176);
   });
  });
 }
 function banco(x,z,a){
  gruppo(x,0,z,a,()=>{
   ombra(.16,.27,11.39,5.94);
   for(const d of [-1,1]){
    for(const k of [-1,1]){
     box(F,4.013*d,1.994,1.39*k,.285,3.98,.29,bordo);
     box(O,4.013*d,.12,1.39*k,.398,.24,.393,nero);
    }
    box(O,d*2.52,2.09,0,2.66,3.44,2.91,nero);
    for(let i=0;i<4;i++){
     const y=.833+i*.834;
     box(L,d*2.52,y,1.499,2.46,.76,.211,d<0?'#006a7a':rosso);
     box(F,d*2.52,y+.174,1.62,1.86,.11,.176,chiaro);
    }
    box(L,4.07*d,2.27,0,.26,3.37,3,petrolio);
   }
   box(F,0,3.77,0,8.52,.47,3.37,bordo);
   box(O,0,4.07,0,8.91,.307,3.81,'#b57644');
   for(let i=0;i<7;i++)box(O,0,4.244,-1.62+i*.54,8.898,.071,.524,i%2?'#d59053':'#efa551');
   box(O,-.68,4.293,0,4.48,.06,2.85,'#2b424e');
   morsa(3.21,4.28,.86,.27);
   gruppo(0,4.327,0,0,()=>{
    for(let i=0;i<3;i++)chiave(-1.71,.76-i*.74,.105,.27-.034*i);
    giravite(.19,.084,1.31,.221,rosso);giravite(.872,.08,1.31,.199,ambra);
   });
   for(let i=0;i<4;i++)bussola(-3.66,-1.03+i*.68,.56,4.283);
  });
 }
 // Fusti senza manico, due fondi ribattuti e il tappo appoggiato accanto alla perdita.
 function rovesciati(){
  const pozza=new Fab;
  for(const f of FUSTI){
   gruppo(f.x,0,f.z,-f.a,()=>{
    ombra(.15,.16,5.75,4.27);
    const y=1.318;
    cyl(L,0,y,0,1.24,3.66,petrolio,24,0,-H);
    for(const d of [-1,1]){
     cyl(F,d*1.836,y,0,1.185,.047,'#29808b',24,0,-H*d);
     tor(F,d*1.862,y,0,1.069,.042,ferro,20,0,H);
     for(const x of [.79,1.77])tor(L,d*x,y,0,1.249,.071,'#096171',22,0,H);
    }
    cyl(O,0,y,0,1.252,1.012,'#fff0c8',24,0,-H);
    tor(F,1.91,.435,0,.227,.057,chiaro,16,0,H);
    cyl(O,1.932,.435,0,.196,.083,'#211624',16,0,-H);
    cyl(F,1.886,2.067,-.33,.137,.161,ottone,6,0,-H);
    cyl(O,2.42,.094,-.95,.238,.172,bordo,8);cyl(F,2.42,.183,-.95,.17,.039,ferro,8);
    tubo(L,[[1.948,.415,0],[2.04,.332,0],[2.056,.114,0],[2.213,.045,0]],.109,'#331a24',9,7);
    copri(goccia,0,y+1.26,0,.882,.87);
   });
   for(let j=1;j<f.punti.length;j++){
    const a=f.punti[j-1],b=f.punti[j];
    const pt=(p,d,h=.026)=>[p.x-d*p.r*f.dz,h,p.z+d*p.r*f.dx];
    pozza.quad(pt(a,-1),pt(a,1),pt(b,1),pt(b,-1),col('#281725'));
    pozza.quad(pt(a,.36,.032),pt(a,.59,.032),pt(b,.59,.032),pt(b,.36,.032),col('#774130'));
   }
  }
  mobile(pozza,new T.MeshStandardMaterial({vertexColors:true,metalness:.29,roughness:.27}),mat(),S,false);
  const riflesso=new T.MeshBasicMaterial({color:'#ffca85',transparent:true,opacity:.9,depthWrite:false});
  const liquido=new T.MeshStandardMaterial({color:'#492032',roughness:.165,metalness:.22});
  W.fluido=serie(new T.SphereGeometry(1,10,6),liquido,Array.from({length:5*FUSTI.length},()=>mat()),false);
  W.gocce=serie(new T.SphereGeometry(1,8,5),riflesso,Array.from({length:5*FUSTI.length},()=>mat()),false);
 }
 function posiziona(){
  // Banco e V8 condividono la stessa scala. Gli utensili lunghi restano più corti del diametro di una gomma.
  carrello(19.68,44.64,-.047,1.04);
  motore(32.22,43.32,.37,.657);
  batteria(36.65,42.87,-.25,.515);
  chiave(25.28,45.55,.29,.293);
  giravite(27.12,45.85,.94,.197,rosso);
  giravite(29.35,55.06,-.198,.214,rosso);
  giravite(29.59,55.72,-.203,.19,blu);
  pila(12.69,42.15,1.52,3);pila(15.38,44.44,1.47);
  pila(20.8,56.15,1.52);pila(24.27,56.15,1.52);
  banco(42.8,31.43,-.082);
  carrello(48.89,41.37,-.176,1.04,petrolio);
  fusto(56.34,44.12,ambra,1.125);fusto(53.44,42.8,rosso,1.125);
  giravite(47.07,54.71,.122,.216,blu);
  chiave(48.24,55.56,.247,.281);
  chiave(62.92,44.37,-.38,.29);
  for(let i=0;i<5;i++)bussola(56.83+i*.67,56.41,.51+.044*i);
  compressore(73.91,37.92,.17,.952);
  aria();pila(71.12,43.72,1.52,2);pila(73.82,41.32,1.52);
  for(const d of [-1,1]){
   const p=lato(GOMMA,-3.11),x=p.x+d*GOMMA.nz*1.16,z=p.z-d*GOMMA.nx*1.16;
   cyl(F,x,.23,z,.19,.46,bordo,10);spia(x,.596,z,.177,'gomma');
  }
  fusto(83.89,53.35,ambra,1.125,-.63);
  batteria(84.81,31.76,-.28,.53);chiave(75.52,27.23,-.095,.27);
  giravite(75.03,28.04,.245,.201,rosso);
  carrello(58.43,23.41,.4,1.04);pila(57.22,32.13,1.52,2);pila(60.52,32.83,1.52,2);
  giravite(62.34,17.42,.97,.217,ambra);
  batteria(71.67,15.46,.21,.53);
  fusto(76.02,15.14,rosso,1.125);pila(68.05,15.19,1.52,3);
  giravite(56.58,13.61,-.36,.205,rosso);
  chiave(50.04,18.48,.48,.317);
  cric();
  pila(34.15,13.01,1.52,3);pila(37.28,13.92,1.52);
  giravite(30.61,25.06,-.14,.214,blu);
  giravite(30.1,25.7,-.14,.201,rosso);
  fusto(16.74,30.82,rosso,1.125);
  chiave(18.88,35.74,.68,.283);
  giravite(11.94,36.43,-1.32,.21,rosso);
  batteria(25.08,33.24,-.13,.53);
  pila(31.44,30.23,1.52,2);pila(33.32,33.24,1.52);
  motore(56.03,36.8,-1.14,.657);
  for(const [x,z] of [[47.86,2.77],[80.34,3.7],[83.76,3.7],[2.46,16.9],[1.92,44.58],[4.04,47.26]])pila(x,z,1.52,2+Math.floor(caso()*2));
  fusto(9.68,9.61,petrolio,1.125);fusto(6.78,10.19,ambra,1.125);
  carrello(6.11,4.28,-.35,1.03,petrolio);
  carrello(24.68,2.28,.033,1.04);carrello(65.47,2,.016,1.04,rosso);
  giravite(19.84,4.71,.05,.191,blu);
  chiave(34.27,4.63,.118,.275);
  for(let i=0;i<7;i++)bussola(17.92+i*.737,15.61,.51+i*.052);
  for(const {x,z,tipo} of ostacoli){
   if(tipo==='pila')pila(x,z,1.29);
   if(tipo==='busso')bussola(x,z,.636);
  }
  for(const [x,z,r] of [[40.15,55.27,.99],[53.69,54.48,.91],[68.04,26.67,.76],[44.86,22.64,.96],[58.11,17.79,1.03],[34.22,38.68,.95],[9.32,13.37,.75]]){
   for(let i=0;i<2;i++)tor(O,x,.145+i*.224,z,r-.05*i,.123,nero,23);
   tubo(L,[[x+r,.39,z],[x+r+.25,.13,z-.81],[x+r+.85,.126,z-.93]],.12,rosso,9);
  }
  sottobanco();rovesciati();
 }
 pavimento();pneumatici();posiziona();sponde();RAMPE.forEach(rampa);
 statiche(W.geoRuota,W.mat.opaco,ripetuti);
 serie(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:W.sfTondo,transparent:true,opacity:.76,color:'#1a1019',depthWrite:false}),ombre,false);
 W.metti(F.geo(),satin);
}

return costruisci;})();

const posa=new T.Matrix4(),v=new T.Vector3(),e=new T.Euler(),q=new T.Quaternion(),uno=new T.Vector3(1,1,1);
const tinta=new T.Color(),colore=new T.Color();
const scena={
 sfondo:'#354257',nebbia:{colore:'#c9af93',gara:[42,116],pano:[108,202],panoAlto:[119,236]},
 cielo:['#ddefff','#f6ad79'],
 riflessi:{fondo:'#515a65',luci:[
  [0,8,-9,16,6,.5,'#fff2ca',6],[9,4,0,.4,6,12,'#8bdfff',3.3],[-10,1,3,.4,6,11,'#ffb87c',3],
  [0,10,3,13,.4,3,'#ffffff',5.4],[2,4,7,12,2,.4,'#a8eaff',1.8],[0,-4,0,20,.4,20,'#b19e88',1.4]]},
 immagine:{soglia:[.99,2.1],bagliore:[.21,.33],esposizione:.88,vignetta:.43,colore:1.13},
 ombre:{lato:22,su:21,giu:20,lontano:115,pano:2.55},
 polvere:'#ffe5a0',tonfo:'#fb6725',freccia:'#23ffce',spento:'#701615',
 luci:[
  {cielo:.78,sole:3.26,colore:'#ffebcd',da:[-19,32,-21],ambiente:.39,fari:.08,sotto:.025,sera:0},
  {cielo:.74,sole:3.42,colore:'#ffcf98',da:[-30,31,-16],ambiente:.35,fari:.15,sotto:.11,sera:.29},
  {cielo:.69,sole:2.92,colore:'#ffa16c',da:[-36,22,-11],ambiente:.37,fari:.21,sotto:.21,sera:.58},
  {cielo:.52,sole:1.64,colore:'#cedbff',da:[-18,39,-7],ambiente:.31,fari:.42,sotto:.31,sera:1}
 ],luceContinua:true,
 messaggi:['','In fondo al rettilineo si alza il cric','Occhio al tubo del compressore'],
 pano:{largo:{centro:[43,30],raggio:73,quota:39,angolo:.205,oscilla:.087,guarda:[42,2,26],campo:35.8,sposta:[-125,4]},
  alto:{centro:[43,30],raggio:89,quota:72,angolo:-.17,oscilla:.091,guarda:[43,0,30],campo:53,sposta:[0,156]}},
 tracce:{opaco:.3,colore:c=>{
  if(c.sup==='grasso')c.unta=1.5;
  c.unta=Math.max(0,(c.unta||0)-.071);
  return c.unta>0?'#281c2b':c.scia>12?'#36323b':null;
 }},
 costruisci,musica:null,prepara(n){n.W.contorno.uniforms.s.value=.00175;n.W.contornoForte.uniforms.s.value=.00175;},anima,
 accendi(W,L){
  const n=smooth((L.sera-.39)/.61);
  W.mat.luce.color.setScalar(.87+.81*n);
  W.finestre[0].material.color.set('#fff7f4').lerp(tinta.set('#4775af'),n);
  W.pavimento.material.color.set('#ffffff').lerp(tinta.set('#9ebdee'),n*.68);
  W.S.fog.color.set('#c0a986').lerp(tinta.set('#2a395e'),n);
  W.fasci.forEach((f,i)=>{f.opacity=(.062+.15*L.sera)*(1-n*.89)*(i===0?1:.53);});
 },
 evento(ev,app,mio,X,Z){
  const suono=app.suoni;
  if(ev.tipo==='gomma')suono.fruscio(.34,.08,960);
  if(ev.tipo==='solleva')suono.fruscio(1.48,.093,680);
  if(ev.tipo==='compressore')suono.fruscio(2.03,.099,2100);
  if(ev.tipo==='sbuffo'&&mio)suono.fruscio(.49,.123,3000);
  if(ev.tipo==='urtoGomma'&&app.vicinoA(X,Z)>.16){
   app.schizzi(X,.12,Z,6,'#ffb342',2.4,1.8);suono.fruscio(.22,.067,425);
  }
  if(mio&&ev.tipo==='cordolo')suono.fruscio(.072,.033,397);
  if(mio&&ev.tipo==='mobile')suono.fruscio(.093,.069,2950);
  if(mio&&ev.tipo==='salto')suono.fruscio(.35,.052,2400);
  if(mio&&ev.tipo==='atterra')suono.fruscio(.19,.084,560);
  return false;
 }
};

function anima(W,g,dt,t,app){
 const sim=g.t;
 /* Global 50° camera and existing effects remain owned by the runtime. */
 W.ventole.forEach(({q,rapida})=>q.rotation.z=-sim*(rapida?11.2:7.8)*(1+g.soffio*.23));
 const r=g.ruota;
 W.ruota.position.set(r.x,1.326+.13*Math.sin(Math.PI*r.viaggio)**2,r.z);
 W.ruota.rotation.set((r.d+3.96)/1.29,-GOMMA.a,.055*Math.sin(r.viaggio*9),'YXZ');
 W.omRuota.position.x=r.x;W.omRuota.position.z=r.z;
 W.omRuota.rotation.set(-Math.PI/2,-GOMMA.a,0,'YXZ');
 W.sbarra.position.y=.084-.179*g.sbarra;
 W.sbarra.rotation.z=1.33*(1-g.sbarra);
 // Il piede resta fisso. I bracci lunghi 3,83 seguono la quota della lamiera.
 const corsa=(CRIC.cima-.18)*g.alza;
 const apertura=Math.asin(corsa/3.83);
 W.forbice.forEach(({q,j})=>{
  q.position.y=.079+corsa*.5;
  q.rotation.z=j*apertura;
 });
 W.frecce.forEach(({plano,leds,r})=>{
  if(r===CRIC)plano.scale.y=leds.scale.y=.043+.957*g.alza;
  leds.material.color.set(r===CRIC?(g.aperto?'#45ff86':'#fe3023'):'#ffbb2a').multiplyScalar(1.16+.42*Math.cos(t*7.7));
 });
 W.segnali.forEach(({led,glow,tipo})=>{
  const avviso=tipo==='gomma'?r.allarme||r.attiva:tipo==='cric'?g.alza>0&&!g.aperto:g.ariaPronta||g.soffio>0;
  const k=avviso?1.69+1.48*Math.sin(18*sim):.98;
  led.material.color.set(avviso?'#ff8900':tipo==='cric'?(g.aperto?'#1fff88':'#ff2525'):'#40fff3').multiplyScalar(k*1.52);
  glow.material.color.copy(led.material.color);glow.material.opacity=.37*k;
 });
 W.getto.visible=W.nebbia.visible=g.soffio>.001;
 if(W.getto.visible){
  W.fili.material.opacity=.88*g.soffio;
  W.getto.scale.z=.91+.115*Math.sin(23*sim);
  for(let i=0;i<14;i++){
   const u=mod(sim*1.95+i/14,1),k=1.17*Math.sin(Math.PI*u)*g.soffio;
   W.nebbia.setMatrixAt(i,posa.compose(v.set(W.getto.position.x+Math.sin(i*2.39)*u*1.16,.52+.61*u,W.getto.position.z-u*2.99),app.cam.quaternion,scala.set(k,k*.86,1)));
  }
  W.nebbia.instanceMatrix.needsUpdate=true;
 }
 // Il banco conserva il profilo dei montanti. I traversi alti diventano
 // traslucidi prima di occultare le vetture, anche se sono avversarie.
 let vicino=0;
 for(const car of g.cars)if(Math.abs(car.rz-BANCO.z)<4.4)
  vicino=Math.max(vicino,smooth((5.15-Math.abs(car.rx-BANCO.x))/2.62));
 W.cristallo.material.opacity=.245-.135*vicino;
 W.traverse.material.opacity=1-.65*vicino;
 // Spurgo continuo dalla bocca aperta verso la pozza.
 let n=0;
 for(const f of FUSTI){
  for(let j=0;j<5;j++){
   const u=mod(sim*.64+j*.2+f.id*.22,1),p=f.traccia(u),k=Math.sin(Math.PI*u);
   const lato=Math.sin(j*4.3+u*5.2)*.24*p.r;
   const h=u<.074?.046+.296*(1-u/.074)**2:.047;
   const x=p.x-f.dz*lato,z=p.z+f.dx*lato;
   const lungo=.115+.141*k,r=p.r*(.82+.37*k);
   q.setFromEuler(e.set(0,-f.a,0));
   W.fluido.setMatrixAt(n,posa.compose(v.set(x,h,z),q,scala.set(lungo,.027+.059*k,r)));
   W.gocce.setMatrixAt(n++,posa.compose(v.set(x-.26*f.dz*r,h+.026+.052*k,z+.26*f.dx*r),
    q,scala.set(lungo*.69,.019,.025+.016*k)));
  }
 }
 W.fluido.instanceMatrix.needsUpdate=W.gocce.instanceMatrix.needsUpdate=true;
 let nd=0,nc=0;
 for(const o of g.mobili){
  const j=o.y??0;
  if(o.tipo==='cono'){
   const inMoto=clamp(Math.hypot(o.vx,o.vz)*.11,0,1);
   W.coni.setMatrixAt(nc++,posa.compose(v.set(o.x,j+.008,o.z),
    q.setFromEuler(e.set(.29*inMoto*Math.sin(o.gx),.23+o.gx+o.gz,.29*inMoto*Math.cos(o.gz))),uno));
  }else{
   W.dadi.setMatrixAt(nd,posa.compose(v.set(o.x,j+.013,o.z),q.setFromEuler(e.set(o.gx*Math.min(1,j*4),o.gx+o.gz+2*nd,o.gz*Math.min(1,j*4))),uno));
   W.dadi.setColorAt(nd++,colore.set(['#ffa72c','#ad4020','#94cadb'][o.tinta]));
  }
 }
 W.dadi.instanceMatrix.needsUpdate=true;W.dadi.instanceColor.needsUpdate=true;
 W.coni.instanceMatrix.needsUpdate=true;
}


const track=window.TTRGarageChatV22.track;
const state={
 nuova(n,r){n.ggGate=0;n.ggOpening=-1;n.ggMov=[];n.ggEvent=null;n.ggAge=-1;},
 quadro(n,r){const gate=r.garagePilot,s=r.environmentEvents;n.ggGate=gate?.state==='open'?1:gate?.state==='opening'?smooth((r.time-gate.openingAt-.12)/1.52):0;n.ggOpening=gate?.openingAt==null?-1:r.time-gate.openingAt;n.ggMov=(r.deskProps||[]).filter(o=>o.movable);n.ggEvent=s?.active?.def?.kind||null;n.ggAge=s?.active?s.elapsed-s.active.at:-1;n.ggTyrePassed=(s?.index||0)>0;},
 quota(n,c,v,{vola,u,tot},g){
  // Use one coherent presentation pose. In multiplayer, v is the sampled
  // (interpolated/predicted) snapshot, whereas c is the latest server packet.
  const pose={x:v.x,y:v.y},b=!!((v.onBridge??c.onBridge)||(v.deskExitRamp??c.deskExitRamp)),speed=v.speed??c.speed;
  n.ggFlipAngle=0;
  // Same backwards rotation as the approved breakfast jump. Leave take-off
  // and touchdown aligned; never rotate a curb hop, a bridge or a void fall.
  const flip=u=>2*Math.PI*me(Ce((u-.10)/.76,0,1));
  n.ggVisualBridge=b;
  const near=b?null:window.TTRCore.nearestTrack(pose,track.points),s=near?near.p*giro.LUNG:0,onRoad=!!near&&near.distance<track.laneHalf+4;
  const ground=b?profilo(CRIC,track.shortcutNearest(pose).t*B.LUNG)*(g?.ggGate??1):onRoad?profilo(MOLLA,s):0;
  n.appoggiata=(ground>0.001&&!vola);n.inAlto=ground>0.001||vola;
  const springPacket=vola&&Math.abs(tot-.58)<.015&&!b;
  if(c.netState&&Number.isFinite(g?.t)){
   // At 20 Hz the position can pass the launch lip before the airborne
   // packet arrives; extrapolated packets also hold the jump clock. The
   // display-only latch starts at the physical crest, then advances once
   // per render frame, monotonically. It never writes to the race car.
   const dt=Ce(g.t-(n.ggClock??g.t),0,.10),prior=n.ggS;
   const teleported=n.ggRecovery!==undefined&&n.ggRecovery!==(c.shortcutRespawns||0)||
    n.ggPosition&&Math.hypot(pose.x-n.ggPosition.x,pose.y-n.ggPosition.y)>100;
   n.ggClock=g.t;n.ggS=onRoad?s:null;n.ggPosition=pose;n.ggRecovery=c.shortcutRespawns||0;
   if(teleported||b||v.tableFalling>0||c.done||c.eliminated)n.ggSpring=null;
   else{
    const crossed=onRoad&&prior!=null&&prior<MOLLA.stacco&&s>=MOLLA.stacco&&s-prior<2&&Math.abs(speed)>85;
    let j=n.ggSpring;
    if(j){
     j.age=Math.min(.58,j.age+dt);
     if(springPacket){j.confirmed=true;const observed=Ce(u*.58,0,.58);j.age=Math.min(.58,Math.max(j.age,Math.min(observed,j.age+dt*.45)));}
     if(!j.confirmed&&j.age>.24&&j.abort==null){const arc=ttrR22LaunchPose(MOLLA.cima,.65,j.age/.58,.58,speed);j.abort={at:g.t,height:arc.height};}
     if(j.abort&&springPacket)j.abort=null;
     if(j.age>=.58&&!springPacket||j.abort&&g.t-j.abort.at>=.18){n.ggSpring=null;j=null;}
    }
    if(!j&&(crossed&&(!vola||springPacket)||springPacket)){
     const age=crossed?Ce((s-MOLLA.stacco)*45/Math.max(85,Math.abs(speed)),0,.12):Ce(u*.58,0,.58);
     j=n.ggSpring={age,confirmed:springPacket,abort:null};
    }
    if(j){
     const phase=Ce(j.age/.58,0,1),arc=ttrR22LaunchPose(MOLLA.cima,.65,phase,.58,speed);
     const height=j.abort?j.abort.height*(1-me((g.t-j.abort.at)/.18)):arc.height;
     n.aria=phase<1;n.inAlto=phase<1||ground>.001;n.appoggiata=false;n.volo=phase;n.durataVolo=.58;n.pend=j.abort?0:arc.pitch;
     if(j.confirmed&&!j.abort)n.ggFlipAngle=flip(phase);
     return Math.max(ground,height);
    }
   }
  }else n.ggSpring=null;
  if(springPacket){const arc=ttrR22LaunchPose(MOLLA.cima,.65,u,tot,speed);n.pend=arc.pitch;if(!(v.tableFalling>0||c.tableFalling>0))n.ggFlipAngle=flip(u);return Math.max(ground,arc.height);}
  return ground+(vola?Math.sin(u*Math.PI)*(tot<.24?.13:.85):0);
 },
 suolo(x,z,n){if(n.ggVisualBridge??(n.c?.onBridge||n.c?.deskExitRamp)){const q=track.shortcutNearest({x:x*45,y:z*45});return q.distance<=track.bridgeHalf+5?profilo(CRIC,q.t*B.LUNG):0;}return window.TTRGarageChatV22.mainHeight({x:x*45,y:z*45});},
 olio(o){return o.deskDeck?{y:profilo(CRIC,track.shortcutNearest(o).t*B.LUNG)+.03}:null;}
};
function frame(h,p,dt,t,app){
 // Translate authoritative state only; no alternative game loop or input handling.
 const sim=p.t,tyre=p.ggEvent==='tyre'?p.ggAge: -1,air=p.ggEvent==='air'?p.ggAge:-1;
 const viaggio=smooth((tyre-.72)/2.05),d=-3.96+viaggio*7.94+1.39*smooth((tyre-2.4)/.91),g={t:sim,cars:p.cars||[],mobili:(p.ggMov?.length?p.ggMov:track.movable).map(o=>({x:o.x/45,z:o.y/45,tipo:o.type==='garage-cone'?'cono':'dado',tinta:o.tinta??0,vx:o.vx||0,vz:o.vy||0,gx:o.a||0,gz:0})),
 ruota:{x:GOMMA.x+GOMMA.nx*d,z:GOMMA.z+GOMMA.nz*d,d,viaggio,allarme:tyre>=0&&tyre<.77,attiva:Math.abs(d)<3.19},alza:p.ggGate||0,sbarra:p.ggOpening<0?0:smooth((p.ggOpening-.95)/.68),aperto:(p.ggGate||0)>=1,ariaPronta:air>=0&&air<.87,soffio:smooth((air-.82)/.32)*smooth((2.84-air)/.49)};
 if(tyre<0&&p.ggTyrePassed){const f=5.37;Object.assign(g.ruota,{d:f,x:GOMMA.x+GOMMA.nx*f,z:GOMMA.z+GOMMA.nz*f,viaggio:1,attiva:false});}
 anima(h,g,dt,t,app);
 // Apply the visual turn AFTER the base native renderer's chassis pose,
 // rather than smoothing a full 360-degree angle through ordinary pitch.
 for(const v of p.cars||[]){const body=app?.corpi?.[v.id],angle=v.ggFlipAngle||0;if(!body?.visible||!angle||v.cade||v.via)continue;
  const radius=.26;
  body.rotation.z+=angle;body.position.y+=radius*(1-Math.cos(angle));
  body.position.x+=Math.cos(v.ra)*Math.sin(angle)*radius;body.position.z+=Math.sin(v.ra)*Math.sin(angle)*radius;
 }
 hgStats['garage-grid']={source:'Chat V2.2 original procedural geometry',curbs:pista.CORDOLI.length,sourceProps:track.props.length,sourceMovables:track.movable.length,dynamicFrame:{native:true,gateFraction:g.alza,gateRotations:[h.sbarra.rotation.z],event:p.ggEvent}};
}
scena.anima=frame;scena.evento=undefined;
scena.strada='#9da1a4';
scena.tracce={opaco:.3,colore:c=>c.deriva>.18&&c.speed>95?'#36323b':null};
return {T:pista.T,terreno:(x,z)=>window.TTRGarageChatV22.mainHeight({x:x*45,y:z*45}),scena,stato:state,telecamera:{gradi:TTR_NATIVE_RACE_ELEVATION,distanza:23,campo:28.300286203955547},prova:{da:{...track.point(0),a:track.tangent(0)},stato:{ggGate:0,ggOpening:-1,ggMov:[],ggEvent:null,ggAge:-1}}};
})():null;

/* GIARDINO MINI GP V2.1 / approved Chat source. Reuse existing Three r170 and native Fab/texture helpers. No additional Three runtime or GLB download. */
const gdChatScene=window.GardenV21?(()=>{
if(!window.GardenV21)return null; // Legacy shell intentionally lacks V2.1 sources.
const G=window.GardenV21,V=G.v21;
const {T:pista,punto,lato,TUBI,passerelle,vicinoPonte,GHIAIA,ponte,ACQUA,VASO,BAGNATO,SPRUZZO,SASSI,RAMI,UTENSILI,mobili,quota,lungo,fronte}=V,{P,N}=pista;
const T={Matrix4:Pe,Vector3:C,Quaternion:ct,Euler:Tt,Color:_e,Mesh:xe,MeshStandardMaterial:we,MeshBasicMaterial:je,PlaneGeometry:tt,CatmullRomCurve3:no,TubeGeometry:so,TorusGeometry:Lt,RingGeometry:yr,CircleGeometry:_t,IcosahedronGeometry:ci,DodecahedronGeometry:Wu,BufferGeometry:Be,Float32BufferAttribute:Te,BufferAttribute:lt,InstancedMesh:Mn,DoubleSide:Ot,AdditiveBlending:Mr,DynamicDrawUsage:35048};
const Fab=ze,mat=K,col=X,caso=ie,semina=dt,tela=it,lerp=fe,mod=di,clamp=Ce,smooth=me;
const A=(()=>{
// Materiali a tasselli ripetibili. La grana di fondo è la stessa per i tre sentieri.
function grana(c,w,h,k){
 const d=c.getImageData(0,0,w,h),a=d.data;
 for(let j=0;j<a.length;j+=4){
  const n=k*(caso()+caso()-1);
  a[j]+=n;a[j+1]+=n;a[j+2]+=n*.95;
 }
 c.putImageData(d,0,0);
}
function ell(c,x,y,u,v,a,k){
 c.fillStyle=k;c.beginPath();c.ellipse(x,y,u,v,a,0,2*Math.PI);c.fill();
}
const prato=()=>tela(768,768,(c,w,h)=>{
 semina(6402);c.fillStyle='#82b44e';c.fillRect(0,0,w,h);
 for(let i=0;i<3200;i++){
  const x=caso()*w,y=caso()*h,r=4+caso()*32;
  c.fillStyle=i%2?'#4a792411':'#fff98612';
  for(let dx of [x,x-w,x+w])for(let dy of [y,y+h,y-h])
   if(dx>-r&&dx<w+r&&dy>-r&&dy<h+r){c.beginPath();c.arc(dx,dy,r,0,6.284);c.fill();}
 }
 for(let i=0;i<36000;i++){
  const x=caso()*w,y=caso()*h,u=caso()*3;
  c.strokeStyle=['#294c3073','#42580258','#e8f27886','#3a844562','#f1edae74'][i%5];
  c.lineWidth=.8+caso();c.beginPath();c.moveTo(x,y);c.lineTo(x+Math.sin(x*.021+y*.009)*u+caso()*3-1.6,y-2-u);c.stroke();
 }
 c.fillStyle='#2967351a';c.fillRect(0,0,w/2,h);grana(c,w,h,34);
},{rep:true});
function sentiero(tipo){
 return tela(512,768,(c,w,h)=>{
  semina(691+tipo);
  c.fillStyle=['#a47b58','#c99462','#dabb91','#af9d82'][tipo];c.fillRect(0,0,w,h);
  if(!tipo){
   for(let j=0;j<12;j++)for(let i=-1;i<4;i++){
    const x=i*128+64*(j%2),y=64*j;
    c.fillStyle=['#dfbc89','#f0cd97','#f5d6a5','#f1cf97','#f3d09d','#e9c794'][caso()*6|0];
    c.beginPath();c.roundRect(x+1.3,y+1.6,125.5,61.2,3+caso()*4);c.fill();
    c.strokeStyle='#ffefc489';c.lineWidth=2;c.beginPath();c.moveTo(x+3,y+57);c.lineTo(x+4,y+6);c.lineTo(x+122,y+5);c.stroke();
    c.strokeStyle='#8c61394a';c.beginPath();c.moveTo(x+7,y+61);c.lineTo(x+124,y+61);c.stroke();
   }
  }
  for(let j=0;j<4300;j++)ell(c,caso()*w,caso()*h,caso()*15,caso()*10,caso()*3,j%2?'#92643109':'#ffeba810');
  for(let j=0;j<(tipo===3?3610:650);j++){
   const x=caso()*w,y=caso()*h,r=.4+caso()**3*(tipo===3?6.43:3.3);
   ell(c,x+1,y+1,r*1.25,r,.3,'#55473051');
   ell(c,x,y,r*1.24,r,.3,j%3?'#fff5cf91':'#87634776');
  }
  const g=c.createLinearGradient(0,0,512,0);
  for(const [x,a] of [[0,.23],[.066,.07],[.28,0],[.64,0],[.92,.06],[1,.23]])g.addColorStop(x,'rgba(118,68,31,'+a+')');
  c.fillStyle=g;c.fillRect(0,0,w,h);grana(c,w,h,tipo?24:16);
 },{rep:true});
}
const arrivo=()=>tela(160,768,(c,w,h)=>{
 for(let j=0;j<16;j++)for(let i=0;i<3;i++){
  c.fillStyle=(i+j)%2?'#fcf2d9':'#2e2928';c.fillRect(i*54,j*48,54,48);
 }
});
const acqua=()=>tela(512,512,(c,w,h)=>{
 semina(809);
 const g=c.createRadialGradient(241,266,48,256,256,256);
 for(const [p,k] of [[0,'#1ea7bb'],[.56,'#31c4bf'],[.84,'#1f9e9c'],[1,'#0e525a']])g.addColorStop(p,k);
 c.fillStyle=g;c.fillRect(0,0,w,h);
 for(let j=0;j<560;j++){
  const x=caso()*w,y=caso()*h;
  ell(c,x,y,caso()*14,1+caso()*2,.14,j%4?'#d5fff933':'#16536d4a');
 }
 for(let i=0;i<22;i++){
  c.strokeStyle='#b8fff335';c.lineWidth=1.5;c.beginPath();
  c.ellipse(245,248,44+9*i,32+i*9,.64,caso()*5,caso()*5);c.stroke();
 }
});
const pozza=(pts,px,pz,pw,pd)=>tela(1024,352,(c,w,h)=>{
 semina(737);
 const forma=new Path2D();
 for(const {x,z,r} of pts){
  for(let j=0;j<=96;j++){
   const a=j/96*Math.PI*2,rr=r+.052*Math.sin(6*a+x)+.057*Math.cos(11*a+z);
   const u=(x-px+rr*Math.cos(a))/pw*w,v=(z-pz+rr*Math.sin(a))/pd*h;
   if(j===0)forma.moveTo(u,v);else forma.lineTo(u,v);
  }
  forma.closePath();
 }
 c.lineJoin='round';c.lineWidth=15;c.strokeStyle='#9f7652';c.stroke(forma);
 c.lineWidth=6;c.strokeStyle='#f0cca0';c.stroke(forma);
 c.clip(forma);const g=c.createLinearGradient(0,0,0,h);
 for(let [p,k] of [[0,'#548386'],[.47,'#80c0c5'],[1,'#58a1ad']])g.addColorStop(p,k);
 c.fillStyle=g;c.fillRect(0,0,w,h);
 for(let j=0;j<351;j++)ell(c,caso()*w,caso()*h,caso()*20+1,caso()*1.75+.46,-.08,j%4?'#d8ffff68':'#30566646');
 for(let j=0;j<9;j++){
  const p=pts[j*2+2];c.beginPath();c.strokeStyle='#d9ffffb8';c.lineWidth=1.6;
  c.ellipse((p.x-px)/pw*w,(p.z-pz)/pd*h,12+caso()*13,7+caso()*6,-.06,.46,5.17);c.stroke();
 }
});

return {prato,sentiero,arrivo,acqua,pozza};})();
const PI=Math.PI, H=PI/2, giro2=PI*2;
const rosso='#eb2b27',cran='#920f14',ambra='#ffac11',petrolio='#017c84',ottone='#eea541',
 blu='#0962bf',nero='#151826',gomma='#222331',bordo='#344151',ferro='#778da0',
 chiaro='#c3ced4',avorio='#fff4d5',scuro='#0d101c',menta='#1ad4c4';
const metallo=['#d7e3ed','#ffa844','#a46c5b','#9db2c5'];
const colori=new Map();
function tinta(s){if(Array.isArray(s))return s;if(!colori.has(s))colori.set(s,col(s));return colori.get(s);}
const lamp=(k,l=2)=>col(k,l);
const v=(x,y,z)=>new T.Vector3(x,y,z);

function costruisci(W){
 semina(613);W.pesci=[];W.anelle=[];W.falde=[];
 const S=W.S,{FO:O,FL:L,FC:C,FN:E}=W;
 // Piccole parti per le quali serve un metallo meno speculare della cromatura.
 W.mat.cromo.envMapIntensity=.84;
 const satin=new T.MeshStandardMaterial({vertexColors:true,metalness:.49,roughness:.36,envMapIntensity:1.12});
 const F=new Fab,ombre=[];
 let base=new T.Matrix4;
 const m=(x,y,z,a=0,b=0,c=0,s=1)=>base.clone().multiply(mat(x,y,z,a,b,c,s));
 function gruppo(x,y,z,a,fn,b=0,c=0,s=1){const p=base;base=m(x,y,z,a,b,c,s);fn();base=p;}
 function box(f,x,y,z,w,h,d,k,a=0,b=0,c=0){f.box(m(x,y,z,a,b,c),w,h,d,tinta(k),{y0:-h/2});}
 function cyl(f,x,y,z,r,h,k,n=16,b=0,c=0,r2=r){f.cil(m(x,y,z,0,b,c),r,r2,h,n,tinta(k),{y0:-h/2});}
 function tor(f,x,y,z,r,w,k,n=18,b=H,a=0,q=6){f.da(m(x,y,z,a,b),new T.TorusGeometry(r,w,q,n),tinta(k));}
 function tubo(f,pts,r,k,seg=14,facce=6){
  f.da(base,new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>v(...p))),seg,r,facce,false),tinta(k));
 }
 function asta(f,aa,bb,r,k,n=8){
  const a=v(...aa),b=v(...bb),di=b.clone().sub(a);
  const local=new T.Matrix4().compose(a,new T.Quaternion().setFromUnitVectors(v(0,1,0),di.clone().normalize()),v(1,1,1));
  f.cil(base.clone().multiply(local),r,r,di.length(),n,tinta(k));
 }
 function piastra(f,x,y,z,w,h,d,r,k){
  const a=w/2,b=h/2;
  f.prisma(m(x,y,z),[[-a+r,-b],[a-r,-b],[a,-b+r],[a,b-r],[a-r,b],[-a+r,b],[-a,b-r],[-a,-b+r]],d,tinta(k));
 }
 function mobile(g,material,pos,root=S,ombra=true){
  const t=new T.Mesh(g instanceof Fab?g.geo():g,material);root.add(t);
  t.castShadow=ombra;t.receiveShadow=true;pos.decompose(t.position,t.quaternion,t.scale);return t;
 }
 function copri(material,x,y,z,w,h,a=0,b=-H){
  return mobile(new T.PlaneGeometry(w,h),material,m(x,y,z,a,b),S,false);
 }
 function etichetta(map,luce=false,cut=.29){
  const p={map,alphaTest:cut,side:T.DoubleSide};
  return luce?new T.MeshBasicMaterial(p):new T.MeshStandardMaterial({...p,roughness:.64});
 }
 function ombra(x,z,w,d,a=0,y=.026){ombre.push(m(x,y,z,a,-H).scale(v(w,d,1)));}
 function serie(g,material,dati,shadow=true,paint=false){
  const s=new T.InstancedMesh(g,material,dati.length);S.add(s);s.frustumCulled=false;
  s.castShadow=shadow;s.receiveShadow=shadow;
  dati.forEach((p,i)=>{s.setMatrixAt(i,paint?p[0]:p);if(paint)s.setColorAt(i,new T.Color(p[1]));});return s;
 }
 // Scarta le intere zone fuori vista. Le istanze che si spostano restano in serie separate.
 function statiche(g,material,dati,paint=false){
  const zone=new Map();
  for(const voce of dati){
   const a=(paint?voce[0]:voce).elements;
   const id=Math.floor(a[12]/29)+4*Math.floor(a[14]/21);
   if(!zone.has(id))zone.set(id,[]);
   zone.get(id).push(voce);
  }
  for(const z of zone.values()){
   const t=serie(g,material,z,!paint,paint);
   t.receiveShadow=true;t.computeBoundingSphere();t.frustumCulled=true;
  }
 }
 function ovale(f,x,y,z,w,h,d,k,a=0,b=0,c=0,n=8){
  f.sfera(m(x,y,z,a,b,c).scale(v(w,h,d)),1,tinta(k),n);
 }
 const legno=['#c38146','#db9552','#ce8a4c','#e4a866','#b87843'];
 const verde='#238844',foglia='#6ab526',lime='#b0d42b',abete='#136535',argilla='#cb5531',salmone='#f78751';
 function ripeti(geo,materiale,lista,ombra){
  const zone=new Map();
  for(const d of lista){
   const t=d.elements,key=Math.floor(t[12]/26)+10*Math.floor(t[14]/22);
   if(!zone.has(key))zone.set(key,[]);
   zone.get(key).push(d);
  }
  for(const l of zone.values()){
   const q=serie(geo,materiale,l,ombra);q.receiveShadow=true;q.computeBoundingSphere();q.frustumCulled=true;
  }
 }
 // Nastro del sentiero a terra. Il tubo e le passerelle sono solidi separati.
 const prato=A.prato();prato.repeat.set(14,14);
 copri(new T.MeshStandardMaterial({map:prato,roughness:.96}),34,-.032,24,196,196);
 const superfici=[0,1,2,3].map(i=>new T.MeshStandardMaterial({map:A.sentiero(i),roughness:.94}));
 function pistaPiana(is,materiale){
  const xyz=[],uv=[],ix=[];
  is.forEach((i,j)=>{
   const p=P[i%N];
   for(let l of [-1,1]){
    const a=lato(p,l*(p.w+.055));xyz.push(a.x,.002,a.z);uv.push((l+1)/2,i*pista.passo/7);
   }
   if(j){let k=2*j;ix.push(k-2,k-1,k,k-1,k+1,k);}
  });
  const geo=new T.BufferGeometry();
  geo.setAttribute('position',new T.Float32BufferAttribute(xyz,3));
  geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(ix);geo.computeVertexNormals();
  W.metti(geo,materiale,{ombra:false});
 }
 for(const [a,b,k] of [[37.98,1.9,0],[1.9,5.25,1],[5.25,21.6,2],[21.6,26.35,3],[26.35,37.98,2]])
  pistaPiana(W.serie(a,b),superfici[k]);
 const p0=P[0];
 copri(new T.MeshStandardMaterial({map:A.arrivo()}),p0.x,.021,p0.z,.91,4.76,-p0.a);
 // Ceramiche, arenaria e sassi chiari. Il contatto fa vibrare l'auto, senza bloccarla.
 const pietre=[],coloriSassi=['#e2cba8','#c0ab8c','#9e9980','#eee4c9','#ccb497','#e6d6c3'];
 for(const p of SASSI){
  const k=Math.floor(caso()*6),y=.069+.054*caso();
  const colore=(p.f<1||p.f>38||p.f>21.5&&p.f<26.35)?(p.j%4<2?'#b9482b':'#f9efcb'):coloriSassi[k];
  pietre.push([m(p.x,.012,p.z,-p.a+.28*(caso()-.5),caso()*.18,caso()*.13).scale(v(.35+caso()*.068,y,.171+.127*caso())),colore]);
  ombra(p.x,p.z,.99,.73,-p.a,.017);
 }
 // Breccia bassa, distribuita sull'intera fascia che modifica l'appoggio delle ruote.
 const graniglia=[];
 semina(6125);
 for(let i=0;i<928;i++){
  const p=punto(lerp(GHIAIA.da,GHIAIA.a,caso())),d=(caso()-.5)*4.49,u=lato(p,d);
  const r=.031+.09*caso()**1.67;
  const k=['#ac9984','#9a8873','#726b60','#ebd6bc','#f9edce','#756a52','#cdc4b1'][i%7];
  graniglia.push([m(u.x,.008,u.z,caso()*6,caso()*.19,0).scale(v(r*1.14,r*.34,r*.76)),k]);
 }
 statiche(new T.IcosahedronGeometry(1,0),new T.MeshStandardMaterial({roughness:.92}),graniglia,true);
 const gSasso=new T.DodecahedronGeometry(1,0);
 const pietra=new T.MeshStandardMaterial({roughness:.87});
 // Le zone fangose usano gli stessi dischi che riducono la presa in gara.
 const px=Math.min(...BAGNATO.map(q=>q.x-q.r))-.3,pz=Math.min(...BAGNATO.map(q=>q.z-q.r))-.3;
 const pw=Math.max(...BAGNATO.map(q=>q.x+q.r))-px+.3,pd=Math.max(...BAGNATO.map(q=>q.z+q.r))-pz+.3;
 const pozza=new T.MeshStandardMaterial({map:A.pozza(BAGNATO,px,pz,pw,pd),roughness:.245,metalness:.116,alphaTest:.49});
 copri(pozza,px+pw/2,.016,pz+pd/2,pw,pd);
 // Stagno, piccole ninfee, pesci e cerchi concentrici.
 function ninfea(x,z,r,fiore){
  gruppo(x,.056,z,caso()*6,()=>{
   const fog=new T.CircleGeometry(r,16,.22,5.74);
   O.da(m(0,.01,0,0,-H),fog,tinta(verde));
   for(let i=0;i<6;i++)gruppo(0,0,0,i*.94+.5,()=>box(O,r*.48,.017,0,.76*r,.005,.021,lime));
   if(!fiore)return;
   for(let j=0;j<2;j++)for(let i=0;i<7;i++)
    gruppo(0,0,0,(i+j*.5)/7*giro2,()=>ovale(L,.14-.054*j,.1+j*.085,0,.208-j*.041,.053,.089,j?'#fff5b4':'#ff699f',0,0,.55+.55*j,6));
   cyl(O,0,.24,0,.086,.129,ambra,7);
  });
 }
 {
  const {x,z,r,rz}=ACQUA;
  mobile(new T.CircleGeometry(r+.055,64),new T.MeshStandardMaterial({map:A.acqua(),roughness:.27,metalness:.07}),m(x,.016,z,0,-H).scale(v(1,rz/r,1)),S,false);
  for(let i=0;i<34;i++){
   const a=giro2*i/34,u=x+Math.sin(a)*r,w=z+Math.cos(a)*rz;
   if(vicinoPonte(u,w,.55))continue;
   if(P.some((p,i)=>i%3===0&&(p.x-u)**2+(p.z-w)**2<(p.w+.45)**2))continue;
   pietre.push([m(u,.039,w,a).scale(v(.269,.112+.136*caso(),.18+.104*caso())),coloriSassi[i%6]]);
   ombra(u,w,1.14,1.08,-a);
  }
  for(const [u,w,r,k] of [[-2.42,-.49,.57,1],[-2.13,-1.16,.33,0],[-2.36,.42,.3,0],[2.28,1.19,.47,1],[2.55,.47,.29,0],[1.94,1.48,.29,0],[2.42,-1.31,.37,1]])ninfea(x+u,z+w*.819,r*.939,k);
  for(let i=0;i<3;i++){
   const g=new Fab;
   ovale(g,0,0,0,.32,.052,.126,i%2?'#ff8b0a':'#ff613a');
   ovale(g,.13,.017,0,.104,.045,.112,avorio);
   for(const l of [-1,1]){
    ovale(g,-.36,0,l*.055,.15,.021,.063,salmone,-l*.5,0,0,5);
    ovale(g,.2,.04,l*.055,.029,.017,.024,nero,0,0,0,5);
   }
   W.pesci.push(mobile(g,W.mat.lucido,mat(),S,false));
   const anello=new T.MeshBasicMaterial({color:'#d2fffa',opacity:.68,transparent:true,depthWrite:false});
   W.anelle.push(mobile(new T.RingGeometry(.96,1,34),anello,m(x+(i%2?2.16:-1.84),.038,z+i-1,0,-H),S,false));
  }
 }
 statiche(gSasso,pietra,pietre,true);
 // Four restored R23 boulders, drawn from the same authoritative centers and
 // radii used for collision, slightly buried in the soil. Hidden for old scenes.
 const makeRocks=(grandi,readable=false)=>{const mesh=serie(gSasso.clone(),pietra,grandi.map((o,i)=>{
  const r=o.r/45;return [m(o.x/45,r*(readable?.58:.40),o.y/45,i*.91).scale(v(r,r*(readable?.82:.68),r)),readable?['#636964','#7c8179','#545c59','#747c77','#626b68'][i%5]:coloriSassi[(i+2)%coloriSassi.length]];
 }),true,true);mesh.visible=false;return mesh;};
 W.r23GardenRocks=makeRocks(window.TTRGardenPilotV21?.fixedRocks||[]);
 W.r42GardenRocks=makeRocks(window.TTRGardenPilotV21?.fixedRocksR42||[],true);

 // Una tavola fra due sezioni Frenet. Bordo, testa e chiodi seguono la quota di gara.
 function campiona(t,s){
  const j=s/t.passo,i=Math.min(t.N-2,Math.floor(j)),p=t.P[i],q=t.P[i+1],a={};
  for(let k of ['x','z','nx','nz','a','w'])a[k]=lerp(p[k],q[k],j-i);
  return a;
 }
 function sezione(f,p,q,y0,y1,w0,w1,d,k,fianco,sp=.13){
  const pt=(s,l,h,w)=>[s.x+s.nx*(l*w+d),h,s.z+s.nz*(l*w+d)];
  const a=pt(p,-1,y0,w0),b=pt(p,1,y0,w0),c=pt(q,1,y1,w1),e=pt(q,-1,y1,w1);
  const giu=t=>[t[0],t[1]-sp,t[2]];
  f.quad(a,b,c,e,tinta(k));
  for(let [u,w] of [[a,b],[b,c],[c,e],[e,a]])f.quad(giu(u),giu(w),w,u,tinta(fianco),tinta(k));
 }
 {
  const {x,z,r}=VASO;
  ombra(x,z,r*3.13,r*3.13);
  const vecchia=base;base=base.clone().scale(v(1,.617,1));
  O.tornio(m(x,0,z),[[.01,0],[2.07,0],[2.28,.13],[2.58,.44],[2.61,.62],[2.55,.67],[2.38,.67],[2.18,.39],[.01,.39]],44,tinta(argilla));
  tor(L,x,.614,z,2.52,.092,salmone,44);
  tor(O,x,.43,z,2.10,.053,'#913c24',36);
  cyl(O,x,.466,z,2.04,.15,'#a65235',36);
  for(let j=0;j<29;j++){
   const a=giro2*j/29;
   box(O,x+2.555*Math.sin(a),.515,z+2.555*Math.cos(a),.179,.084,.085,'#ffc177',a);
  }
  base=vecchia;
  cyl(O,x,.43,z,1.9,.26,'#974221',36);
 }
 // Le parti mobili sono porzioni dello stesso piano percorribile.
 // Sono disegnate in coordinate mondo e ruotano intorno ai perni veri del tavolato.
 const metalloBruno='#765a3a';
 for(const [i,r] of RAMI.entries()){
  const {a,b,n,da,aFine,passo:larg}=passerelle[i],mezzo=(da+aFine)/2;
  const moduli=i?[new Fab]:[new Fab,new Fab],tagli=[0];
  const sequenza=Array.from({length:n},(_,j)=>i?n-j-1:j);
  for(const j of sequenza){
   const s=a+j*larg,u=s+larg-.022,p=campiona(r.T,s),q=campiona(r.T,u);
   const h=ponte(r,s)+.026,k=ponte(r,u)+.026;
   const muove=j>=da&&j<aFine,f=muove?moduli[i||j<mezzo?0:1]:O;
   const terre=i&&s>14.45&&s<18.95;
   const tintaLegno=terre?['#db7249','#df7648','#ce5d38'][j%3]:legno[(j*3+(j%3))%5];
   sezione(f,p,q,h,k,p.w,q.w,0,tintaLegno,terre?'#832e21':'#703b24');
   if(muove)f.quad(...[lato(p,-p.w),lato(q,-q.w),lato(q,q.w),lato(p,p.w)].map((t,j)=>[t.x,(j===0||j===3?h:k)-.131,t.z]),tinta('#96592d'));
   for(const l of [-1,1]){
    const v=l*(p.w-.26),x=(p.x+q.x+v*(p.nx+q.nx))/2,z=(p.z+q.z+v*(p.nz+q.nz))/2;
    if(!terre)cyl(f,x,(h+k)/2+.007,z,.044,.022,metalloBruno,6);
    sezione(f,p,q,h-.124,k-.124,.073,.073,l*1.04,'#8e4d27','#642e1c',.185);
    if(!terre&&j%3!==1){
     const x=lerp(s,u,.43),a0=campiona(r.T,x),b0=campiona(r.T,x+.023);
     const w0=.259+.17*((j*13)%6),v0=l*(p.w-.316-w0*.5);
     sezione(f,a0,b0,ponte(r,x)+.032,ponte(r,x+.023)+.032,w0*.34,w0*.34,v0,j%2?'#9b633a':'#e7b974','#a76732',.008);
    }
    if(!terre)sezione(f,p,q,h+.008,k+.008,.035,.035,l*(p.w-.101),j%4<2?'#ffedbe':petrolio,'#78574e',.035);
   }
   if(!muove&&h>.35&&j%3===0&&(!i||s>19.65))for(let l of [-1,1]){
    const t=lato(p,l*1.04);cyl(O,t.x,(h-.105)*.5,t.z,.149,h-.05,'#75472e',8);
   }
   if(!muove&&j%2===0)ombra(p.x,p.z,1.69,4.29,-p.a,.027);
   if(i&&muove)tagli.push(f.p.length/3);
  }
  if(!i){
   for(let j=0;j<2;j++){
    const s=a+(j?aFine:da)*larg,p=campiona(r.T,s),h=ponte(r,s)-.096;
    const geo=moduli[j].geo().translate(-p.x,-h,-p.z);
    const q=mobile(geo,W.mat.opaco,mat(p.x,h,p.z));
    W.falde.push({q,l:j?-1:1,asse:v(p.nx,0,p.nz).normalize()});
    gruppo(p.x,h,p.z,-p.a,()=>{
     cyl(F,0,0,0,.112,2*p.w+.36,metalloBruno,12,H);
     for(const l of [-1,1]){
      const z=l*(p.w+.14);
      cyl(O,0,-h*.5,z,.175,h+.23,'#7c4227',12);
      cyl(L,0,.13,z,.177,.084,petrolio,12);
      cyl(F,0,.032,z+l*.15,.1,.22,ottone,10,H);
      cyl(L,0,.211,z,.115,.114,ambra,10);
     }
    });
   }
  }else{
   const tavole=mobile(moduli[0],W.mat.opaco,mat()),rullo=new Fab;
   cyl(rullo,0,0,0,.413,2.77,'#814022',14,H);
   for(let j=0;j<12;j++){
    const t=giro2*j/12;
    box(rullo,.412*Math.cos(t),.412*Math.sin(t),0,.068,.207,2.72,legno[j%5],0,0,t);
   }
   for(const l of [-1,1]){
    cyl(rullo,0,0,l*1.393,.45,.071,'#176761',16,H);
    tor(rullo,0,0,l*1.436,.316,.044,'#ffb33a',15,0);
    cyl(rullo,0,0,l*1.45,.117,.086,'#f8da94',8,H);
   }
   W.pontile={tavole,tagli,rullo:mobile(rullo,W.mat.opaco,mat()),pos:s=>campiona(r.T,s)};
  }
 }
 // Un solo tubo. Dal raccordo dell'irrigatore segue l'aiuola fino al tornante.
 // I due tratti rettilinei toccano la pista nei punti campionati dalla fisica.
 {
  const sezione=(id,d)=>{const a=lato(TUBI[id].p,d);return [a.x,.101,a.z]};
  const fila=[[SPRUZZO.x,.15,SPRUZZO.z],[30.06,.105,26.12],[27.83,.1,25.44],
   [25.78,.104,24.32],[23.67,.1,22.64],[21.03,.099,20.87],[17.95,.096,21.18],
   [15.17,.102,22.6],[11.3,.105,24.37],[7.54,.1,23.89],[4.28,.101,22.25],[2.12,.1,20.3],[2.30,.1,18.55],
   ...[-3.29,-2.61,-1,0,1.51,2.52,3.28].map(d=>sezione(0,d)),
   [11.22,.11,15.52],[12.35,.105,14.94],[14.67,.106,14.46],[16.21,.1,13.54],
   [16.4,.11,11.93],[15.4,.108,10.81],[13.93,.11,10.3],[12.09,.1,10.87],
   [11.5,.1,12.52],[12.36,.333,14.33],[13.32,.368,14.96],[14.34,.378,14.6],
   [15.1,.123,13.49],[14.79,.101,12.31],[13.98,.11,11.79],[12.99,.148,11.91],
   [11.64,.358,12.74],[11.18,.275,13.01],
   ...[3.32,2.57,1,0,-1.57,-2.59,-3.28].map(d=>sezione(1,d)),
   [2.28,.104,11.03],[1.54,.1,9.87],[1.43,.138,8.48],[1.45,.49,7.99],[1.45,.894,7.68]];
  W.tubo=fila;
  tubo(O,fila,.105,'#076649',246,12);
  tubo(O,fila.map(([x,y,z])=>[x,y+.097,z]),.015,'#b3dc50',246,6);
  for(let j=1;j<fila.length;j++){
   const [x,y,z]=fila[j-1],[u,k,w]=fila[j];
   ombra((x+u)/2,(z+w)/2,Math.hypot(u-x,w-z)*1.69,.485,-Math.atan2(w-z,u-x),.006);
  }
  for(const [j,d] of [[0,-3.18],[1,3.04]]){
   const [x,y,z]=sezione(j,d);
   gruppo(x,y,z,-TUBI[j].p.a,()=>{
    cyl(F,0,0,0,.129,.474,'#da9a32',14,H);
    for(let i of [-1,1])cyl(O,0,0,i*.179,.148,.086,petrolio,14,H);
   });
  }
  // Piede e rubinetto di ottone con innesto rivolto verso il tubo.
  gruppo(1.45,0,6.99,0,()=>{
   cyl(O,0,.101,0,.487,.23,'#595647',12);
   cyl(F,0,.813,0,.132,1.55,'#39786c',14);
   cyl(F,0,1.5,0,.197,.54,ottone,12);
   tubo(F,[[0,1.47,0],[0,1.47,.54],[0,1.27,.684],[0,.91,.688]],.13,ottone,14,9);
   cyl(L,0,1.027,.69,.172,.252,ambra,14);
   cyl(F,0,1.8,0,.071,.089,ferro,12);
   tor(L,0,1.914,0,.347,.072,rosso,15);
   for(let j=0;j<3;j++)box(L,0,1.91,0,.685,.081,.075,rosso,j*PI/3);
   cyl(F,0,1.972,0,.095,.082,ottone,6);
  });
 }
 {
  const {x,z}=SPRUZZO;
  ombra(x,z,2.6,1.3);
  gruppo(x,0,z,0,()=>{
   for(const l of [-1,1]){
    box(O,0,.096,l*.314,1.5,.185,.213,'#124435');
    cyl(F,l*.5,.32,0,.117,.56,petrolio,12);
   }
   cyl(L,0,.32,0,.419,.319,'#008367',16);
   tor(O,0,.427,0,.389,.053,ambra);
   cyl(F,0,.657,0,.21,.353,ottone,14);
  });
  const a=new Fab;
  cyl(a,0,0,0,.28,.293,ambra,12);
  cyl(a,0,.179,0,.198,.124,nero,10);
  cyl(a,0,0,-.214,.111,.534,ottone,9,H);
  cyl(a,0,0,-.453,.165,.081,petrolio,10,H);
  W.ugello=mobile(a,W.mat.lucido,mat(x,.846,z));
  W.gocce=serie(new T.IcosahedronGeometry(1,0),new T.MeshBasicMaterial({color:'#fff'}),Array.from({length:138},(_,i)=>[mat(),i%3===0?'#d7ffff':i%3===1?'#42ccff':'#8de8ff']),false,true);
  cyl(F,x-.46,.149,z,.139,.337,ottone,14,0,H);
  cyl(L,x-.587,.149,z,.16,.133,ambra,14,0,H);
 }
 // Frutti spostabili. Ghiande con cupola e bacche con il picciolo.
 for(const tipo of ['ghianda','bacca']){
  const a=new Fab,b=tipo==='ghianda';
  ovale(a,0,0,0,b?.214:.197,b?.268:.189,b?.214:.197,b?'#d58525':'#ec253e',0,0,0,10);
  if(b){
   ovale(a,0,.155,0,.24,.13,.24,'#784128');
   tor(a,0,.105,0,.217,.022,'#874b31',10,H,0,4);
  }else for(let j=0;j<5;j++)gruppo(0,0,0,j*giro2/5,()=>ovale(a,.061,.176,0,.078,.024,.044,verde,0,0,-.158,5));
  asta(a,[0,b?.264:.17,0],[.049,b?.364:.267,.018],.031,'#5d4825',5);
  W[tipo]=serie(a.geo().scale(b?.611:.553,b?.611:.553,b?.611:.553),W.mat.lucido,mobili().filter(o=>o.tipo===tipo).map(()=>mat()));
 }
 // Petali e foglie piegati lungo la nervatura. Poche facce per conservare la sagoma anche da lontano.
 function petalo(f,x,y,z,len,w,alz,k,a,curva=.08){
  const co=Math.cos(a),si=Math.sin(a);
  const p=(u,d,h)=>f.v3(base,[x+co*u*len-si*w*d,y+h,z+si*u*len+co*w*d]);
  const b=p(0,0,0),c=p(.54,0,alz*.65+curva),tip=p(1,0,alz),d=p(.52,-1,alz*.5),e=p(.52,1,alz*.5);
  const radice=col(k,.55),colore=tinta(k),luce=col(k,1.19);
  f.tri(b,c,d,radice,luce,colore);f.tri(d,c,tip,colore,luce,luce);
  f.tri(b,e,c,radice,colore,luce);f.tri(c,e,tip,luce,colore,luce);
 }
 function fiore(f,x,y,z,r,petali,k,cuore,alza=.2){
  for(let i=0;i<petali;i++)petalo(f,x,y,z,r,r*3.23/petali,alza*r,k,i*giro2/petali,r*.106);
  ovale(f,x,y+.095*r,z,.376*r,.22*r,.376*r,cuore,0,0,0,6);
 }
 function pianta(x,z,r,i){
  const rosso=i%3===0,alto=rosso?1.046:.9,baseY=r*alto;
  ombra(x,z,3.8*r,3.8*r);
  gruppo(x,0,z,i*.7,()=>{
   const tintaV=i===5||i===2?'#168f9b':argilla;
   O.tornio(m(0,0,0,0,0,0,r),[[.01,0],[.67,0],[.7,.084],[.872,alto-.184],[.964,alto-.16],[.976,alto+.009],[.943,alto+.058],[.859,alto+.058],[.82,alto-.106],[.01,alto-.11]],23,tinta(tintaV),{ao:.72,su:1.04});
   tor(O,0,baseY-.19*r,0,.897*r,.051*r,'#853920',24,H,0,4);
   cyl(O,0,baseY-.086*r,0,.82*r,.086*r,'#503024',22);
   tor(L,0,baseY+.047*r,0,.90*r,.035*r,'#ffc079',28,H,0,5);
   for(let j=0;j<20;j++){
    const a=2.4*j,u=(.28+.47*caso())*r;
    cyl(O,Math.cos(a)*u,baseY-.035*r,Math.sin(a)*u,.049+.05*caso(),.066,j%2?'#79442b':'#9e7148',5);
    petalo(O,.13*Math.cos(a),baseY-.092,.13*Math.sin(a),(.51+.57*caso())*r,r*(.116+.132*caso()),j<12?.42*caso()-.096:r*(.25+caso()*.67),[abete,verde,foglia,'#4ba739'][j%4],a,r*.31);
   }
   for(let j=0;j<(rosso?3:6);j++){
    const a=j*2.39,b=j?.58*r:0,u=Math.cos(a)*b,w=Math.sin(a)*b,
      h=baseY+(j===0?(rosso?1.25:.89):.346+.366*caso())*r;
    asta(O,[u*.75,baseY-.17,w*.75],[u,h,w],.048*r,abete,6);
    petalo(O,u,(baseY+h)*.5,w,r*.54,r*.125,.22*r,foglia,a+.6,.18*r);
    const k=rosso?'#ffc000':['#ff3056','#fff6eb','#ff653a','#e857c3'][(j+i)%4];
    gruppo(u,h,w,a,()=>fiore(O,0,0,0,(rosso?.51:.32)*r,rosso?15:9,k,rosso?'#76330e':ambra,rosso?.02:.38),.4+.24*caso(),caso()*.23);
   }
  });
 }
 UTENSILI.forEach(([x,z,r],i)=>pianta(x,z,r,i));
 // Annaffiatoio in latta, bocca svasata con fori, maniglia e impugnatura in legno.
 gruppo(22.84,0,25.22,-.20,()=>{
  const smalto='#099598',cupo='#005463';
  ombra(0,0,5.08,4.35);ombra(-2.931,0,5.12,2.13);
  L.tornio(m(0,0,0),[[.01,.035],[1.33,.035],[1.55,.18],[1.52,2.45],[1.45,2.54],[.99,2.69],[.85,2.71],[.855,2.29]],36,tinta(smalto),{ao:.53});
  cyl(O,0,2.315,0,.922,.07,cupo,32);
  for(const [y,r] of [[.22,1.53],[.42,1.53],[2.27,1.50],[2.51,1.456],[2.71,.873]])
   tor(L,0,y,0,r,y<2.6?.052:.07,y===2.71?ambra:petrolio,30);
  tubo(L,[[1.31,2.21,0],[2.45,2.79,0],[2.89,2.45,0],[2.66,1.13,0],[1.37,.52,0]],.155,smalto,19,8);
  tubo(L,[[-1.42,2.39,0],[-1.34,3.55,0],[-.81,3.83,0],[.81,3.83,0],[1.22,3.41,0],[1.29,2.3,0]],.127,cupo,21,8);
  cyl(O,0,3.858,0,.226,1.537,'#ffb645',16,0,H);
  for(let l of [-1,1])cyl(C,l*.748,3.842,0,.233,.106,chiaro,16,0,H);
  gruppo(-1.22,.39,0,0,()=>{
   cyl(L,0,1.78,0,.539,3.62,smalto,22,0,0,.207);
   cyl(F,0,3.53,0,.267,.3,ottone,20);
   cyl(L,0,3.917,0,.222,.544,ambra,22,0,0,.69);
   cyl(F,0,4.23,0,.69,.087,'#fde1a0',22);
   for(let j=0;j<31;j++){
    const a=j*2.4,r=Math.sqrt(j/30)*.577;
    cyl(O,r*Math.cos(a),4.278,r*Math.sin(a),.045,.017,'#62471e',6);
   }
  },0,.844);
  for(let j=0;j<7;j++)box(L,0,.77+j*.153,1.521,.59-(j%2)*.26,.052,.044,'#a9eece');
 },0,0,.635);
 // Scala indicativa 13 cm per unità. Vasca da 89 x 60 cm, interasse dei manici 41 cm.
 // La scocca è un guscio continuo con spessore, piega superiore e superficie interna.
 gruppo(41.47,0,13.74,-.112,()=>{
  const giada='#154c43',vernice='#dc3023',sotto='#8f2019',manico='#ffb440';
  const xc=-3.65,yc=1.328;
  ombra(.084,0,14.2,7.88);
  ombra(xc,0,2.96,1.76);
  // Telaio in due longheroni e piedi di appoggio.
  for(const l of [-1,1]){
   const z=l*1.14;
   tubo(F,[[xc-.18,yc,l*.542],[xc+.32,yc,l*.545],[-1.61,1.632,z],[1.89,1.694,z],[3.77,2.58,l*1.43],[6.22,3.012,l*1.56]],.134,giada,16,8);
   asta(O,[4.96,2.789,1.49*l],[6.269,3.038,l*1.56],.19,'#162a31',12);
   asta(L,[4.92,2.777,l*1.487],[5.077,2.816,l*1.498],.203,manico,12);
   asta(O,[6.22,3.026,l*1.558],[6.344,3.046,l*1.56],.207,giada,12);
   for(let j=0;j<7;j++){
    const u=j/7;
    asta(O,[5.17+1.01*u,2.834+.191*u,l*(1.503+.054*u)],[5.225+1.01*u,2.847+.191*u,l*(1.506+.054*u)],.199,'#485254',9);
   }
   tubo(F,[[-.38,1.72,z],[.85,.19,l*1.445],[1.77,.144,l*1.445],[2.43,1.961,z]],.125,giada,17,7);
   asta(F,[.18,1.13,l*1.237],[2.159,1.15,l*1.255],.08,ferro,8);
   asta(F,[-3.611,1.42,l*.57],[-3.264,3.228,l*1.084],.085,giada,8);
   ombra(1.34,l*1.421,2.54,.962);
   for(let x of [-1.22,.3,1.69])box(F,x,1.786,z,.257,.153,.43,giada);
  }
  for(const x of [-1.16,1.65])box(F,x,1.797,0,.316,.145,2.731,giada);
  asta(F,[1.926,.596,-1.34],[1.926,.596,1.34],.075,ferro);
  tor(O,xc,yc,0,.985,.349,'#1c2028',30,0,0,12);
  for(let j=0;j<32;j++){
   const a=j*giro2/32;
   box(O,xc+1.31*Math.cos(a),yc+1.31*Math.sin(a),0,.085,.115,.423,'#292d34',0,0,a);
  }
  cyl(L,xc,yc,0,.751,.446,vernice,26,H);
  for(const l of [-1,1]){
   tor(F,xc,yc,l*.246,.66,.067,chiaro,24,0);
   tor(L,xc,yc,l*.273,.41,.069,sotto,18,0);
   for(let j=0;j<6;j++){
    const a=j*giro2/6;
    cyl(F,xc+.41*Math.cos(a),yc+.41*Math.sin(a),l*.321,.06,.114,chiaro,6,H);
   }
   cyl(F,xc,yc,l*.427,.226,.404,chiaro,15,H);
   cyl(F,xc,yc,l*.677,.126,.126,ferro,6,H);
  }
  // Sezioni della vasca arrotondata, più stretta verso la ruota.
  function anello(x0,x1,w0,w1,r,y){
   const a=[];
   for(const [x,z,ang] of [[x0+r,w0-r,PI],[x1-r,w1-r,H],[x1-r,-w1+r,0],[x0+r,-w0+r,-H]]){
    for(let i=0;i<6;i++){
     const t=ang-H*i/5;
     a.push([x+r*Math.cos(t),y,z+r*Math.sin(t)]);
    }
   }
   return a;
  }
  const fondo=anello(-1.68,1.979,1.09,1.387,.431,1.869),
   baseEst=anello(-1.99,2.235,1.39,1.631,.504,2.039),
   parete=anello(-3.87,2.94,1.865,2.229,.446,3.917),
   falda=anello(-3.978,3.022,1.978,2.319,.514,4.031),
   labbro=anello(-3.948,2.992,1.948,2.29,.499,4.117),
   interno=anello(-3.758,2.818,1.746,2.107,.388,3.992),
   gola=anello(-1.894,2.124,1.241,1.519,.485,2.211),
   fondoIn=anello(-1.583,1.898,.979,1.266,.439,2.045);
  function striscia(a,b,c,d){
   for(let i=0;i<a.length;i++){
    const k=(i+1)%a.length;
    const vert=q=>L.v3(base,q);
    L.quad(vert(a[i]),vert(a[k]),vert(b[k]),vert(b[i]),tinta(c),tinta(d));
   }
  }
  striscia(fondo,baseEst,sotto,'#b32318');striscia(baseEst,parete,'#ab231b',vernice);
  striscia(parete,falda,sotto,'#f9472f');striscia(falda,labbro,'#e53a22','#ff9464');
  striscia(labbro,interno,'#fe6544','#de342a');striscia(interno,gola,'#e4412c','#a32219');
  striscia(gola,fondoIn,'#a32219','#90251c');
  L.poli(base,fondoIn,tinta('#bc3926'));L.poli(base,[...fondo].reverse(),tinta(sotto));
  for(let j=-1;j<2;j++){
   const z=j*.587;
   box(L,.192,2.064,z,2.596,.058,.116,'#dd4f33');
   for(let x of [-1.106,1.49])cyl(L,x,2.064,z,.061,.061,'#dd4f33',10);
  }
  for(let x of [-1.21,1.586])for(let l of [-1,1]){
   cyl(F,x,2.062,l*.811,.094,.032,ferro,9);
   cyl(F,x,2.085,l*.811,.065,.033,chiaro,6);
  }
 });
 // Forchette da giardino.
 attrezzi();
 function attrezzi(){
  forchetta(12.54,28.76,-.24,.427);
  forchetta(64.16,27.32,1.27,.43);
  function forchetta(x,z,a,s){
   gruppo(x,0,z,a,()=>{
    ombra(.57,0,8.56,2.58);
    cyl(L,1.711,.294,0,.284,2.91,rosso,13,0,H,.323);
    cyl(F,.133,.294,0,.253,.47,ottone,13,0,H);
    cyl(F,-.677,.31,0,.155,1.159,chiaro,10,0,H);
    box(F,-1.29,.34,0,.35,.23,1.547,chiaro);
    for(let i=-1;i<=1;i++)tubo(F,[[-1.32,.366,i*.686],[-2.41,.379,i*.686],[-3.14,.11,i*.686]],.116,chiaro,7,6);
    for(let j=0;j<6;j++)cyl(O,1.274+.26*j,.29,0,.327,.137,cran,14,0,H);
    tor(L,3.227,.29,0,.26,.074,rosso,10);
   },0,0,s);
  }
 }
 // Cartelli di legno all’imbocco. Restano dello stesso colore per l’intera gara.
 for(const [x,z,a,l] of [[39.45,27.54,-.22,1],[55.67,27.22,.13,-1]]){
  gruppo(x,0,z,a,()=>{
   ombra(0,0,1.66,.84);
   box(O,0,.526,0,.16,1.035,.166,'#774826');
   const profilo=[[-.706,-.212],[.25,-.212],[.25,-.378],[.781,0],[.25,.378],[.25,.212],[-.706,.212]];
   const verso=profilo.map(([x,y])=>[x*l,y]);if(l<0)verso.reverse();
   O.prisma(m(0,.958,0,0,-.32),verso,.17,tinta('#fcdf98'));
   O.prisma(m(0,.989,.085,0,-.32,0,.847),verso,.067,tinta('#0a8478'));
   for(let j=0;j<2;j++)for(let d of [-1,1])box(O,(j*.33-.267)*l,.999+d*.075,.136-d*.026,.225,.072,.036,avorio,0,-.318,-l*.78*d);
  });
 }
 // Girandola di carta piegata. Ogni ala ha due facce con inclinazioni diverse.
 gruppo(42.33,0,1.08,.22,()=>{
  ombra(0,0,1.37,1.26);
  cyl(O,0,.108,0,.305,.244,'#df9750',11);
  cyl(O,0,1.507,0,.071,3.01,'#f5c276',10);
  cyl(F,0,2.77,.242,.112,.76,ferro,9,H);
  const gir=new Fab;
  for(let i=0;i<4;i++){
   const k=['#ff4024','#ffc10a','#049baf','#ff8a19'][i];
   const tri=([x,y,z])=>[x*Math.cos(i*H)-y*Math.sin(i*H),x*Math.sin(i*H)+y*Math.cos(i*H),z];
   const A=tri([0,0,.164]),B=tri([1.028,.821,-.037]),D=tri([-.08,.924,.025]),
    C=tri([.401,.699,.32]),H0=tri([.012,0,-.071]);
   gir.tri(H0,B,D,tinta(k),col(k,1.12),col(k,.86));
   gir.tri(A,C,D,col(k,.55),col(k,1.32),tinta(k));
   gir.tri(A,D,H0,col(k,.52),tinta(k),col(k,.51));
  }
  gir.sfera(mat(0,0,.17),.154,tinta(avorio),9);
  const cartoncino=W.mat.opaco.clone();cartoncino.side=T.DoubleSide;
  W.girandola=mobile(gir,cartoncino,m(0,2.77,.48,0,-.213));
 });
 // Recinzione con punte smussate e traverse.
 function recinto(x,z,a,n){
  gruppo(x,0,z,a,()=>{
   for(let j=0;j<n;j++){
    const u=j*1.38,h=2.61+.28*caso();
    O.prisma(m(u,0,0),[[-.61,-.2],[.61,-.2],[.61,h-.25],[.38,h],[-.38,h],[-.61,h-.25]],.149,tinta(legno[(j*19)%5]));
    for(let y of [.64,1.97])cyl(F,u,y,.15,.046,.069,ferro,6,H);
   }
   for(let y of [.64,1.97])box(O,n*.69-.66,y,-.132,n*1.38,.26,.24,'#814c21');
  });
 }
 recinto(-2.39,-2.36,0,53);recinto(-2.61,50.55,0,53);
 recinto(-2.76,-1.19,-H,38);recinto(69.52,-1.19,-H,38);
 // Ciuffi lungo il sentiero, cespugli e piccoli fiori di campo.
 const cespugli=[],fiori=[[],[],[]],ciuffi=[];
 // Test d'ingombro comprensivi del raggio della chioma, anche tra le assi.
 function libero(x,z,r,erba=false){
  if(x-r<-2.34||x+r>69.09||z-r<-1.92||z+r>50.12)return false;
  if(!erba&&P.some((p,i)=>i%3===0&&(p.x-x)**2+(p.z-z)**2<(2.69+r)**2))return false;
  if(vicinoPonte(x,z,.13+r))return false;
  if((x-ACQUA.x)**2+(z-ACQUA.z)**2<(ACQUA.r+.263+r)**2||
     (x-VASO.x)**2+(z-VASO.z)**2<(VASO.r+.121+r)**2)return false;
  if(UTENSILI.some(([u,w,b])=>(x-u)**2+(z-w)**2<(b+r+.14)**2))return false;
  if(x>36-r&&x<48.62+r&&z>10.76-r&&z<16.75+r)return false;
  if(x>19.65-r&&x<25.1+r&&z>23.89-r&&z<26.58+r)return false;
  if(x>10.81-r&&x<14.29+r&&z>27.98-r&&z<29.61+r)return false;
  if(x>63.13-r&&x<65.23+r&&z>25.42-r&&z<29.16+r)return false;
  if(z>9.52-r&&z<15.88+r&&x>10.18-r&&x<16.91+r)return false;
  if((x-42.33)**2+(z-1.08)**2<(1.29+r)**2)return false;
  if((x-1.45)**2+(z-6.99)**2<(r+.81)**2)return false;
  if((x-39.45)**2+(z-27.54)**2<(r+.86)**2||(x-55.67)**2+(z-27.22)**2<(r+.87)**2)return false;
  if((x-SPRUZZO.x)**2+(z-SPRUZZO.z)**2<(r+.94)**2)return false;
  const tubo=W.tubo;
  for(let j=1;j<tubo.length;j++){
   const [u,,w]=tubo[j-1],du=tubo[j][0]-u,dw=tubo[j][2]-w,
    t=Math.min(1,Math.max(0,((x-u)*du+(z-w)*dw)/(du*du+dw*dw||1)));
   if((x-u-du*t)**2+(z-w-dw*t)**2<(r+.31)**2)return false;
  }
  return true;
 }
 semina(500);
 for(const p of SASSI){
  const u=Math.cos(p.a),w=Math.sin(p.a),d=p.l*(.42+caso()*.32);
  const x=p.x-w*d,z=p.z+u*d;
  if(p.j%2===0&&libero(x,z,.31,true))ciuffi.push(m(x,.01,z,caso()*6,0,0,.62+caso()*.83));
 }
 for(let j=0;j<553;j++){
  const x=caso()*68,z=caso()*49;
  if(!libero(x,z,.35))continue;
  const grande=x>63.5||x<3.6||z<2.88||z>45.1;
  if(grande||j%9===0){
   const r=grande?.82+caso()*.98:.68+.33*caso();
   for(let k=0;k<4;k++){
    const u=x+r*Math.sin(2.4*k)*.77,w=z+r*Math.cos(2.4*k)*.72;
    if(!libero(u,w,r*.837+.069))continue;
    cespugli.push([m(u,.105,w,caso()*6).scale(v(r*.796,r*(.58+.28*caso()),r*.786)),[abete,'#368c36','#477b26','#88b524'][k]]);
    ombra(u,w,r*2.7,r*2.7);
   }
  }
  for(let i=0;i<2+j%6;i++){
   const a=2.4*i,r=Math.sqrt(i)*.405;
   const u=x+Math.sin(a)*r,w=z+Math.cos(a)*r;
   if(!libero(u,w,.41))continue;
   (j%2?ciuffi:fiori[(j+i%2)%3]).push(m(u,0,w,caso()*6.28,0,0,.77+caso()*.79));
  }
 }
 statiche(new T.IcosahedronGeometry(1,1),pietra,cespugli,true);
 const ciuffo=new Fab;
 for(let j=0;j<5;j++)petalo(ciuffo,0,0,0,.098+.12*caso(),.041,.124+.166*caso(),j%2?foglia:verde,j*2.4);
 const dueLati=W.mat.opaco.clone();dueLati.side=T.DoubleSide;
 ripeti(ciuffo.geo(),dueLati,ciuffi,false);
 for(let i=0;i<fiori.length;i++){
  const g=new Fab;
  asta(g,[0,0,0],[0,.32,0],.021,abete,4);
  for(let j=0;j<3;j++)petalo(g,0,0,0,.183,.081,.23,j%2?foglia:verde,j*2.4);
  fiore(g,0,.32,0,.173,6,['#fffef1','#ffbc0a','#ff5195'][i],i===1?'#873f1a':ambra,.31);
  ripeti(g.geo(),dueLati,fiori[i],false);
 }
 // Bandierine cucite ai due lati del patio. Nessun dispositivo di partenza sulla scena.
 for(const l of [-1,1]){
  const t=lato(p0,l*2.792);
  gruppo(t.x,0,t.z,-p0.a,()=>{
   ombra(0,0,1.37,1.37);cyl(O,0,.115,0,.312,.24,petrolio,12);
   cyl(F,0,1.15,0,.058,2.184,'#dcac75',9);cyl(L,0,2.22,0,.103,.119,ambra,8);
   for(let j=0;j<5;j++){
    const punta=(x,y)=>E.v3(base,[-x*.274,2.09+y*(1-x/6),l*Math.sin(x*1.27)*.11]);
    for(let k=0;k<3;k++){
     const y=-k*.24,h=y-.24,co=tinta((j+k)%2?nero:avorio);
     const a=punta(j,y),b=punta(j+1,y),c=punta(j+1,h),d=punta(j,h);
     E.quad(a,b,c,d,co);E.quad(d,c,b,a,co);
    }
   }
  });
 }
 serie(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:W.sfTondo,color:'#2a1c24',transparent:true,opacity:.573,depthWrite:false}),ombre,false);
 W.metti(F.geo(),satin);
}

const scena=(()=>{
const posa=new T.Matrix4(),v=new T.Vector3(),e=new T.Euler(),q=new T.Quaternion(),uno=new T.Vector3(1,1,1),fruitScale=new T.Vector3();
const tinta=new T.Color();
const scena={
 sfondo:'#acd2b0',nebbia:{colore:'#cfe5b5',gara:[40,104],pano:[98,168],panoAlto:[115,176]},
 cielo:['#b9e8ff','#ffc183'],
 riflessi:{fondo:'#628673',luci:[
  [0,8,-9,16,6,.5,'#fff5cd',6],[9,4,0,.4,6,12,'#91e3ff',3.3],[-10,1,3,.4,6,11,'#ffb87c',3],
  [0,10,3,13,.4,3,'#ffffff',5.4],[2,4,7,12,2,.4,'#a8eaff',1.8],[0,-4,0,20,.4,20,'#b19e88',1.4]]},
 immagine:{soglia:[.99,2.1],bagliore:[.18,.27],esposizione:.88,vignetta:.387,colore:1.123},
 ombre:{lato:22,su:24,giu:21,lontano:125,pano:2.44},
 polvere:'#f8dca6',tonfo:'#7ae4f2',freccia:'#27ffe4',spento:'#701615',
 luci:[
  {cielo:.78,sole:3.26,colore:'#ffedcf',da:[-19,32,-21],ambiente:.39,fari:.08,sotto:.025,sera:0},
  {cielo:.84,sole:3.45,colore:'#fff4db',da:[-30,39,-16],ambiente:.32,fari:.08,sotto:.028,sera:.1},
  {cielo:.76,sole:3.14,colore:'#ffd490',da:[-36,29,-11],ambiente:.36,fari:.13,sotto:.051,sera:.35},
  {cielo:.68,sole:2.94,colore:'#ffa161',da:[-39,24,-14],ambiente:.35,fari:.16,sotto:.134,sera:.61}
 ],luceContinua:true,
 messaggi:['','Si abbassa il ponte delle ninfee','Si srotola la passerella del sottovaso'],
 pano:{largo:{centro:[33,24],raggio:60,quota:44,angolo:.13,oscilla:.075,guarda:[33,1,22.3],campo:35,sposta:[-125,4]},
  alto:{centro:[33,24],raggio:78,quota:69,angolo:-.13,oscilla:.091,guarda:[33,0,24],campo:52,sposta:[0,156]}},
 tracce:{opaco:.36,colore:c=>{
  if(c.sup==='fango')c.infango=1.96;
  c.infango=Math.max(0,(c.infango||0)-.071);
  return c.infango>0?'#52331b':c.scia>12?'#604840':null;
 }},
 costruisci:W=>{W.riduciMoto=matchMedia("(prefers-reduced-motion: reduce)").matches;costruisci(W);},musica:null,anima,
 accendi(W,L){
  W.S.fog.color.set('#cfe5b5').lerp(tinta.set('#f5b88b'),L.sera);
 },
 evento(ev,app,mio,X,Z){
  const s=app.suoni;
  if(ev.tipo==='getto'){
   const vicino=app.vicinoA(SPRUZZO.x,SPRUZZO.z-1.6);
   if(vicino>.12)s.fruscio(ev.durata,(.018+.058*app.g.acqua)*vicino*vicino,2650);
  }
  if(ev.tipo==='spruzzo'&&mio){app.schizzi(X,.19,Z,9,'#a0f1ff',2.8,2.6);s.fruscio(.4,.126,3840);}
  if(ev.tipo==='ninfee')s.fruscio(1.33,.077,555);
  if(ev.tipo==='sottovaso')s.fruscio(1.14,.065,457);
  if(ev.tipo==='breccia'){
   if(mio)s.fruscio(.113,.029,1700+315*Math.sin(app.g.t*23));
   if(app.vicinoA(X,Z)>.16){
    const c=ev.c;
    app.schizzi(X-.48*Math.cos(c.a),.086,Z-.48*Math.sin(c.a),2,'#dfba82',.93,1.35);
   }
  }
  if(ev.tipo==='sasso'&&mio)s.fruscio(.071,.029,411);
  if(ev.tipo==='mobile'&&mio)s.fruscio(.092,.066,2530);
  if(ev.tipo==='salto'&&mio)s.fruscio(.28,.047,2120);
  if(ev.tipo==='atterra'&&mio)s.fruscio(.173,.083,526);
  return false;
 }
};
function anima(W,g,dt,t,app){
 const sim=g.t;
 // Common 50-degree live camera and the native shared vehicle effects remain authoritative.
 // Il movimento si ferma a filo della carreggiata. Le due ante non si richiudono.
 const angolo=(1-g.apri[0])*1.016;
 W.girandola.rotation.z=W.riduciMoto?.33:-sim*3.94-.65*Math.sin(2.42*sim);
 for(const {q,l,asse} of W.falde)q.quaternion.setFromAxisAngle(asse,l*angolo);
 const {tavole,tagli,rullo,pos}=W.pontile,k=g.apri[1];
 tavole.geometry.setDrawRange(0,tagli[Math.ceil((tagli.length-1)*k)]);
 rullo.visible=k<.999;
 if(rullo.visible){
  const u=fronte(k),p=pos(u),r=1-.32*k-.677*smooth((k-.886)/.114);
  rullo.scale.set(r,r,1);
  rullo.position.set(p.x,ponte(RAMI[1],u)+.443*r+.016,p.z);
  rullo.rotation.set(0,-p.a,k*20.8,'YXZ');
 }
 W.pesci.forEach((f,i)=>{
  const a=i*2.08+(W.riduciMoto?0:sim*(.432+.059*i)),r=1.45+i*.384;
  f.position.set(ACQUA.x+r*Math.sin(a),.045,ACQUA.z+r*.711*Math.cos(a));
  f.rotation.y=Math.atan2(.78*Math.sin(a),Math.cos(a))+.116*Math.sin(sim*7);
  const ang=mod(sim*.64+.34*i,1);
  W.anelle[i].scale.setScalar(.29+.92*ang);W.anelle[i].material.opacity=(1-ang)**1.4*.95;
 });
 W.ugello.rotation.y=-Math.atan(g.oscilla*.77);
 W.gocce.visible=g.acqua>.002;
 if(W.gocce.visible){
  for(let i=0;i<138;i++){
   const u=mod(sim*1.69+i*.1543,1),k=mod(i*2.357,1)-.5;
   const d=(.41+4.41*u)*g.acqua;
   const x=SPRUZZO.x+d*(g.oscilla*.77+.196*k)+.137*Math.sin(i*12.7)*u;
   const y=.86*(1-u)+g.acqua*(1.55+.53*k)*4*u*(1-u)+.087*u;
   const r=.041+.052*(i%4)/3;
   W.gocce.setMatrixAt(i,posa.makeScale(r,r,1.72*r).setPosition(x,y,SPRUZZO.z-d));
  }
  W.gocce.instanceMatrix.needsUpdate=true;
 }
 if(W.r23GardenRocks)W.r23GardenRocks.visible=g.r23GardenV1===true&&g.r42GardenRocksV1!==true;
 if(W.r42GardenRocks)W.r42GardenRocks.visible=g.r23GardenV1===true&&g.r42GardenRocksV1===true;
 let ng=0,nb=0;
 for(const o of g.mobili){
  const b=o.tipo==='ghianda',i=b?ng++:nb++;
  const scale=(o.r??(b?.159:.115))/(b?.159:.115),h=(o.y??0)+(b?.157:.111)*scale;
  W[o.tipo].setMatrixAt(i,posa.compose(v.set(o.x,h,o.z),q.setFromEuler(e.set(o.gx+i*1.237,.473*i,o.gz)),fruitScale.setScalar(scale)));
 }
 W.ghianda.instanceMatrix.needsUpdate=W.bacca.instanceMatrix.needsUpdate=true;
}

return scena;})();

const state={
 nuova(n,r){n.r23GardenV1=r.r23GardenV1===true;n.r42GardenRocksV1=r.r42GardenRocksV1===true;n.apri=[0,0];n.acqua=n.oscilla=0;n.mobili=mobili().map(o=>({...o,gx:0,gz:0}));},
 quadro(n,r){
  const gs=r.gardenPilot?.gates||[];
  n.apri=gs.map((s,i)=>s.state==='open'?1:s.state==='closed'?0:me((r.time-s.openingAt-(i?1.21:.09))/(i?1.22:1.37)));
  while(n.apri.length<2)n.apri.push(0);
  const z=window.TTREnvironmentEvents.zone(r.environmentEvents);n.acqua=z?.gardenV21?z.level:0;n.oscilla=z?.gardenV21?z.oscilla:0;
  n.r23GardenV1=r.r23GardenV1===true;n.r42GardenRocksV1=r.r42GardenRocksV1===true;
  n.mobili=(r.deskProps||[]).filter(o=>o.gardenObject==='acorn'||o.gardenObject==='berry').map(o=>({x:o.x/45,z:o.y/45,tipo:o.gardenObject==='acorn'?'ghianda':'bacca',r:o.r43SoftFruit===true?o.r/45:undefined,gx:0,gz:o.a||0}));
 },
 quota(n,c,v,{vola,u,tot}){const pose={x:v.x,y:v.y},p=G.main.nearest(pose).p,s=p*pista.LUNG;
  // Network interpolation must sample the rendered position, not the latest
  // authoritative centre; collision and branch accounting are untouched.
  const branch=window.TTRGardenRulesV21.renderRampPose({...pose,gardenBranch:c.gardenBranch,gardenCandidate:c.gardenCandidate,gardenFallLatched:c.gardenFallLatched,gardenFall:c.gardenFall,gardenFallStartHeight:c.gardenFallStartHeight,onBridge:c.onBridge}),height=branch.above?branch.hop/(45*Math.cos(70*Math.PI/180)):quota(s);
  const pebble=!c.gardenBranch&&c.gardenSurface==='pebbles'?V.intensita(pista.P[Math.round(p*(N-1))].f)*Ce(Math.abs(c.speed)/210,0,1)*(.043+.018*Math.sin(raceClock(pose)*53)):0;
  n.appoggiata=(branch.above||height>.001)&&!vola;n.inAlto=branch.above||vola;
  if(vola&&!branch.above&&Math.abs(tot-.21)<.005){const arc=ttrR22LaunchPose(TUBI[0].cima,.10,u,tot,c.speed);n.pend=arc.pitch;return Math.max(height+pebble,arc.height);}
  return height+pebble+(vola?.14*Math.sin(u*Math.PI):0);
 },
 suolo(x,z,n){const c=n.c,id=c?.gardenBranch||(c?.gardenCandidate?.gate?c.gardenCandidate.id:null),b=id&&G.shortcuts.find(b=>b.id===id);if(b){const q=b.nearest({x:x*45,y:z*45});return q.distance<=b.halfAt(q.p)+15?(b.id==='upper-bridge'?G.bridgeHeight(q.p):G.saucerHeight(q.p))/45:0;}const q=G.main.nearest({x:x*45,y:z*45});return q.distance<G.half+15?quota(q.p*pista.LUNG):0;},
 olio(o){const b=G.shortcuts.find(b=>b.id===o.gardenBranch);return b?{y:(b.id==='upper-bridge'?G.bridgeHeight(b.nearest(o).p):G.saucerHeight(b.nearest(o).p))/45+.025}:null;}
};
function raceClock(c){return (c.x+c.y)/45;}
const adaptScene={...scena,tracce:{opaco:.36,colore:c=>c.c?.gardenSurface==='damp'?'#52331b':c.deriva>.18&&c.speed>95?'#604840':null},prepara(n){n.W.contorno.uniforms.s.value=.00175;n.W.contornoForte.uniforms.s.value=.00175;},anima(W,g,dt,t,app){
 scena.anima(W,g,dt,t,app);
 if(W.riduciMoto)return;
 for(const c of g.cars){const car=app.corpi[c.id];if(!car?.visible||!c.c||c.aria||c.c.gardenSurface!=='pebbles')continue;const s=G.main.nearest(c.c).p*pista.LUNG,r=V.intensita(pista.P[Math.round(s/pista.passo)%N].f)*Ce(Math.abs(c.speed)/210,0,1);car.rotation.x+=.057*(Math.sin(s*10.31+c.id)-Math.sin(s*13.7+2*c.id))*r;car.rotation.z+=r*.045*Math.sin(s*9.31+c.id);}
}};
return {T:pista,terreno:()=>0,scena:adaptScene,stato:state,telecamera:{gradi:TTR_NATIVE_RACE_ELEVATION,distanza:23,campo:28.300286203955547},prova:{da:{...G.main.point(0),a:G.tangent(0)},stato:{apri:[0,0],acqua:0,oscilla:0,mobili:mobili().map(o=>({...o,gx:0,gz:0}))}}};
})():null;
/* Scenes that live in their own readable files, next to this one: bagno.js, market.js, sofa.js, playroom.js, laundry.js, terrazza.js and laboratorio.js, plus the shared attrezzi.js. They are downloaded only when that circuit is
 * chosen and are built with the three.js classes of this bundle, so the phone holds a single copy. A failed download can be tried again. */
const ttrTre=Object.freeze({Vector2:ae,Vector3:C,Vector4:gt,Matrix3:We,Matrix4:Pe,Quaternion:ct,Euler:Tt,Color:_e,Mesh:xe,InstancedMesh:Mn,Group:Mt,
 BufferGeometry:Be,BufferAttribute:lt,Float32BufferAttribute:Te,CanvasTexture:Ol,BoxGeometry:ht,CylinderGeometry:Ve,SphereGeometry:At,TorusGeometry:Lt,
 PlaneGeometry:tt,RingGeometry:yr,CircleGeometry:_t,CapsuleGeometry:Kr,LatheGeometry:Wt,TubeGeometry:so,ExtrudeGeometry:wn,ShapeGeometry:hi,ConeGeometry:Zn,
 Shape:zt,ShapeUtils:Ei,CatmullRomCurve3:no,MeshBasicMaterial:je,MeshStandardMaterial:we,MeshPhysicalMaterial:hn,ShaderMaterial:yn,
 DoubleSide:Ot,AdditiveBlending:Mr,SRGBColorSpace:cn,RepeatWrapping:mr,NearestFilter:On,LinearFilter:ai});
const ttrSceneFiles={"bagno-sprint":"bagno.js","market-rush":"market.js","sofa-loop":"sofa.js","playroom-panic":"playroom.js","laundry-slide":"laundry.js","terrazza-veloce":"terrazza.js","lab-finale":"laboratorio.js"},ttrSceneJobs={},ttrSceneQuery=new URL(document.currentScript?.src||document.baseURI).search;
function ttrSceneScript(file){return new Promise((ok,no)=>{const s=document.createElement("script");s.src=new URL("../"+file,jg).href+ttrSceneQuery;
 s.onload=()=>ok();s.onerror=()=>{s.remove();no(Error("scene "+file));};document.head.append(s);});}
function ttrSceneLoad(id){return ttrSceneJobs[id]??=(async()=>{await Promise.all([window.TTRAttrezzi3D||ttrSceneScript("attrezzi.js"),window.TTRScene3D?.[id]||ttrSceneScript(ttrSceneFiles[id])]);
 return window.TTRScene3D[id](ttrTre,window.TTRAttrezzi3D(ttrTre));})().catch(e=>{ttrSceneJobs[id]=null;throw e;});}
var Ps={"bagno-sprint":null,"colazione-turbo":E0,"box-di-biliardo":ng,"desk-drift":Xg,"garage-grid":ggPilotScene,"giardino-mini-gp":gdPilotScene,"market-rush":null,"sofa-loop":null,"playroom-panic":null,"laundry-slide":null,"terrazza-veloce":null,"lab-finale":null},Ut=null,No=null,Mi=null,zs=null,ya=null,Is=!1,Kc=0,pn={avvii:0,caricamentoMs:0,tappe:null,
scorta:0,errore:null,perdite:0},Wg=()=>({quadri:0,secondi:0,lenti:0,lentissimi:0,scala:new Array(12).fill(0),cambi:[],chiamate:0,triangoli:0,disegnoMs:0,stateMs:0,stateMaxMs:0,submitMaxMs:0,prevStateMs:0,prevSubmitMs:0,prevEvent:null,prevAge:null,prevSampleValid:!1,picchi:[]}),
xt=Wg(),Uo=[],Rs=null,wp=!1,jg=new URL("auto/",document.currentScript?.src||new URL("assets/palco3d/palco3d.js",document.baseURI)).href,Ep=()=>"dot-b192-wheel-full",EM=(n,e,t)=>Promise.race([n,new Promise((i,r)=>setTimeout(()=>r(Error("tempo \
scaduto: "+t)),e))]);function qg(){try{let n=document.createElement("canvas"),e=n.getContext("webgl2");if(!e)return!1;let t=e.getParameter(e.MAX_TEXTURE_SIZE)>=
4096;return e.getExtension("WEBGL_lose_context")?.loseContext(),t}catch{return!1}}function AM(n){Ap();let e=document.createElement("canvas");e.id="pal\
co3d",e.setAttribute("aria-hidden","true"),Object.assign(e.style,{position:"fixed",inset:"0",width:"100%",height:"100%",display:"none",touchAction:"no\
ne",pointerEvents:"none"});let t=document.getElementById("game");t.parentNode.insertBefore(e,t),Mi=e,e.addEventListener("webglcontextlost",i=>{i.preventDefault(),
e===Mi&&(Is=!0,pn.perdite++,pn.errore="contesto WebGL perso")}),Ut=jm(Ps[n],e,{versione:Ep(),calmo:matchMedia("(prefers-reduced-motion:reduce)").matches,
qualita:2}),No=Ym(Ps[n]),ya=n,Is=!1}function Ap(){let n=Ut;Mi?.remove(),Ut=No=Mi=ya=zs=null;try{n?.chiudi()}catch{}}async function CM(n,e,t=()=>{},chatTracksV1=false){const chat=chatTracksV1&&["garage-grid","giardino-mini-gp"].includes(n);if((n==="garage-grid"||n==="giardino-mini-gp")){const next=chat?n==="garage-grid"?ggChatScene:typeof gdChatScene!=="undefined"?gdChatScene:null:ggLegacyScenes[n];if(chat&&!next){pn.errore="Chat track source missing "+n;return false;}if(Ps[n]!==next){Ap();hgReleaseAsset();Ps[n]=next;}}let i=performance.
now(),r=()=>Math.round(performance.now()-i);if(pn.errore=null,!Ps[n]&&!ttrSceneFiles[n])return!1;try{if(ttrSceneFiles[n])Ps[n]=await EM(ttrSceneLoad(n),2e4,"scena");let a=Promise.all(e.map(l=>oo(l,jg,Ep())));if(a.catch(()=>{}),!Ut||ya!==
n||Is){if(!qg())throw Error("WebGL2 assente");if(ya!==n||Is){Ap();hgReleaseAsset();}try{if(!chat)await hgPrepare(n)}catch(err){hgStats[n]={fallback:String(err?.message||err)};hgReleaseAsset();}AM(n)}let s=r();t(.4),await EM(a,2e4,"auto");let o=r();return await Ut.schiera(e),t(.6),Ut.misura(),await PM(
e.length),t(1),pn.avvii++,pn.caricamentoMs=r(),pn.tappe={scena:s,auto:o-s,immagini:pn.caricamentoMs-o},!0}catch(a){return pn.errore=String(a?.message||
a).slice(0,160),console.warn("Palco 3D non disponibile:",pn.errore),Ap(),!1}}async function RM(n){let e=n.slice(),t=async()=>{for(;e.length;)await oo(
e.shift(),jg,Ep()),pn.scorta++};await Promise.all([t(),t()])}async function PM(n){let{app:e,tele:t}=Ut,{da:i,stato:r}=Ps[ya].prova,a=i.x/45,s=i.y/45,o={
cars:Array.from({length:n},(c,h)=>({id:h,c:{},rx:a+h,rz:s,ra:0,rh:0,sh:0,speed:0,sterzo:0,deriva:0,vxu:0,vzu:0,aTerra:!0,turbo:h?0:1,preda:null,lungo:1})),
io:0,aperta:!1,mossa:.4,avanzata:0,pano:1,cordoli:[],t:0,olio:[{x:a+3,z:s,r:.7,fase:0,eta:1,resta:5}],scatole:[{x:a+5,z:s,fase:0,pronta:!0}],...r};o.cars[0].
preda=o.cars[n-1],t.posa(i),e.schizzi(a+1,.5,s,4,"#ffffff"),e.nuvola(a+1,.2,s,0,0),Mi.style.display="block",Mi.style.visibility="hidden";for(let c of[
1,1,0])o.pano=c,Ut.disegna(o,.016,1),await new Promise(h=>setTimeout(h,0));Ut.R.getContext().finish?.(),Mi.style.visibility="",Mi.style.display="none",
e.E.azzera()}function IM(n){zs=n,xt=Wg(),Uo=[],Kc=0,wp=!1,Rs=null,No.nuova(n),Ut.vernicia(n.cars),Ut.nuovaGara(n.player),Mi.style.display="block"}const ggCurrentScene=()=>ya==="garage-grid"&&Ps[ya]===ggChatScene?"garage-grid-v2.2":ya==="giardino-mini-gp"&&Ps[ya]===gdChatScene?"giardino-mini-gp-v2.1":null;var Yg=n=>!!Ut&&
!Is&&!!n&&n.trackId===ya&&(n.chatTracksV1===undefined||n.chatTracksV1===!!ggCurrentScene());function zM(n,e){zs===n&&Ut&&Ut.tele.passo(Ps[ya].mira?.(n.player)??n.player,e)}function LM(n){let e=Uo.sort((r,a)=>r-a)[60];
if(Uo=[],wp||e<=.0215)return;let t=Ut.qualita,i=r=>{Ut.qualita=r,xt.cambi.push({t:+n.time.toFixed(1),da:t,a:r,ms:+(e*1e3).toFixed(1)})};t>0?(Rs??(Rs={
q:t,m:e}),i(t-1)):Rs&&e>Rs.m*.88&&(i(Rs.q),wp=!0)}function DM(n,e,t){if(!Yg(n))return!1;zs!==n&&IM(n);let i=performance.now(),r=Kc?(i-Kc)/1e3:0,a=Math.
min(.1,r);Kc=i;try{let s=No.quadro(n,e,n.paused?0:a),o=s.cars[s.io];for(let[c,h,u]of s.rumori.splice(0))o&&Math.hypot(o.rx-h,o.rz-u)<17&&window.TTRSound?.
sfx?.(c);let submitAt=performance.now();Ut.disegna(s,n.paused?0:a,t);let l=performance.now()-i,stateMs=submitAt-i,submitMs=Math.max(0,l-stateMs);if(n.countdown<=0&&!n.finished&&!n.paused&&r>0&&r<2&&!document.hidden&&(xt.quadri++,xt.
secondi+=r,xt.disegnoMs+=l,xt.stateMs+=stateMs,xt.stateMaxMs=Math.max(xt.stateMaxMs,stateMs),xt.submitMaxMs=Math.max(xt.submitMaxMs,submitMs),xt.scala[Math.min(11,Math.floor(r*1e3/8.34))]++,r>.034&&xt.lenti++,r>.05&&xt.lentissimi++,Uo.push(r),Uo.length>90&&LM(n),xt.
quadri%240===1)){let c=Ut.conto();xt.chiamate=Math.max(xt.chiamate,c.chiamate),xt.triangoli=Math.max(xt.triangoli,c.triangoli)}
// r is start-to-start spacing, so correlate each slow interval with the
// preceding frame; timings measure CPU submission, NOT GPU completion.
if(n.countdown<=0&&!n.finished&&!n.paused&&r>.04&&r<2&&!document.hidden&&xt.prevSampleValid&&xt.picchi.length<24)xt.picchi.push({t:Number.isFinite(n.time)?+n.time.toFixed(2):null,ms:+(r*1e3).toFixed(2),prevStateMs:+xt.prevStateMs.toFixed(2),prevSubmitMs:+xt.prevSubmitMs.toFixed(2),event:xt.prevEvent,age:Number.isFinite(xt.prevAge)?+xt.prevAge.toFixed(2):null});
xt.prevSampleValid=n.countdown<=0&&!n.finished&&!n.paused&&!document.hidden;xt.prevStateMs=stateMs;xt.prevSubmitMs=submitMs;xt.prevEvent=s.inchiostro?"ink":s.palla?"paper":null;xt.prevAge=s.inchiostro?.eta??s.palla?.eta??null;
return!Is}catch(s){return pn.
errore=String(s?.stack||s).slice(0,400),console.error("Palco 3D fermato:",s),Is=!0,Zg(),!1}}function Zg(){Mi&&(Mi.style.display="none"),zs=null}function UM(){
let n=Ut?.R.getContext(),e=n?.getExtension("WEBGL_debug_renderer_info");return{versione:"R6",circuito:ya,chatTrackScene:ggCurrentScene(),cameraAngle:Ut?.tele?.gradi??TTR_NATIVE_RACE_ELEVATION,errore:pn.errore,perdite:pn.perdite,caricamentoMs:pn.
caricamentoMs,tappe:pn.tappe,scorta:pn.scorta,fotogrammi:xt.quadri,secondi:+xt.secondi.toFixed(1),fps:xt.secondi?+(xt.quadri/xt.secondi).toFixed(1):null,
oltre34ms:xt.lenti,oltre50ms:xt.lentissimi,distribuzione8ms:xt.scala.slice(),disegnoMs:xt.quadri?+(xt.disegnoMs/xt.quadri).toFixed(2):null,preparazioneMs:xt.quadri?+(xt.stateMs/xt.quadri).toFixed(2):null,preparazioneMaxMs:+xt.stateMaxMs.toFixed(2),submitCpuMaxMs:+xt.submitMaxMs.toFixed(2),picchi40ms:xt.picchi.slice(),inkBursts:ya==="desk-drift"?(No?.g?.inkBursts||0):null,qualita:Ut?.
qualita??null,cambiQualita:xt.cambi.slice(0,12),chiamate:xt.chiamate,triangoli:xt.triangoli,geometrie:Ut?.conto().geometrie??null,dpr:Ut?.dpr??null,schermo:[
innerWidth,innerHeight,devicePixelRatio],gpu:e?n.getParameter(e.UNMASKED_RENDERER_WEBGL):n?n.getParameter(n.RENDERER):null}}hgInstall(Ps);const ggLegacyScenes={"garage-grid":Ps["garage-grid"],"giardino-mini-gp":Ps["giardino-mini-gp"]};window.TTRPalco3D=Object.freeze(
{versione:"R6",circuiti:Object.keys(Ps),supportato:qg,prepara:CM,scorta:RM,precacheScene:id=>ttrSceneFiles[id]?ttrSceneLoad(id).then(()=>true,()=>false):hgPrecacheScene(id),cancelPrecache:hgCancelPrecache,pronto:Yg,passo:zM,disegna:DM,esci:Zg,smonta:()=>{Ap();hgReleaseAsset()},diagnosi:UM,get attivo(){return!!zs},
get _palco(){return Ut},get _stato(){return No}});})();
