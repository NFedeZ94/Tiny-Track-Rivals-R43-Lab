/* Palco 3D di Tiny Track Rivals. Contiene three.js r170 (MIT). Sorgenti: 9805bd8602b200f028b14b50b17c29f4813231d9bea7dceb592a13134bfc22b2 */
(()=>{/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var L0=2;var A2=0,E2=1,bt=2;var ea=2;var O0=5,Da=100,C2=101,R2=102;var P2=200,z2=201,I2=202,L2=203,cd=204,hd=205,O2=206,N2=207,D2=208,U2=209,B2=210,F2=211,G2=212,k2=213,V2=214,H2=0,X2=1,W2=2,j2=3,q2=4,Z2=5,zp=6,Y2=7;var N0=300,Uo=301,Bo=302,ud=303,dd=304,Jc=306,Jr=1e3,Ys=1001,pd=1002,ii=1003,J2=1004;var kl=1005;var Ei=1006,Eu=1007;var Lo=1008;var Qi=1009,D0=1010,U0=1011,Js=1012,Ip=1013,Fa=1014,Ji=1015,ta=1016,Lp=1017,Op=1018,Fo=1020,B0=35902,F0=1021,G0=1022,Ki=1023,k0=1024,V0=1025,Ks=1026,Go=1027,
Np=1028,Dp=1029,H0=1030,Up=1031;var Bp=1033,yc=33776,Mc=33777,_c=33778,bc=33779,fd=35840,md=35841,gd=35842,vd=35843,xd=36196,yd=37492,Md=37496,_d=37808,bd=37809,Sd=37810,Td=37811,wd=37812,
Ad=37813,Ed=37814,Cd=37815,Rd=37816,Pd=37817,zd=37818,Id=37819,Ld=37820,Od=37821,Sc=36492,Nd=36494,Dd=36495,X0=36283,Ud=36284,Bd=36285,Fd=36286;var wc=2300,Gd=2301,Cu=2302,Em=2400,Cm=2401,Rm=2402;var Io="",En="srgb",na="srgb-linear",Kc="linear",Rt="srgb";var fo=7680,W0=7681;var j0=517;var q0=519,K2=512,$2=513,Q2=514,ex=515,tx=516,nx=517,ix=518,rx=519,kd=35044;var Pm="300 es",ko=2e3,Ac=2001,Kr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=
[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(
t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){
if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let i=t.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(
this,e);e.target=null}}},wn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","\
18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","\
36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","\
54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","\
72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","\
90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","\
ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","\
cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","\
ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Tc=Math.PI/180,Vd=180/Math.PI;function xr(){let n=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,i=4294967295*
Math.random()|0;return(wn[255&n]+wn[n>>8&255]+wn[n>>16&255]+wn[n>>24&255]+"-"+wn[255&e]+wn[e>>8&255]+"-"+wn[e>>16&15|64]+wn[e>>24&255]+"-"+wn[63&t|128]+
wn[t>>8&255]+"-"+wn[t>>16&255]+wn[t>>24&255]+wn[255&i]+wn[i>>8&255]+wn[i>>16&255]+wn[i>>24&255]).toLowerCase()}function xn(n,e,t){return Math.max(e,Math.
min(t,n))}function ax(n,e){return(n%e+e)%e}function Ru(n,e,t){return(1-t)*n+t*e}function Yi(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:
return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.
max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Pt(n,e){switch(e.constructor){case Float32Array:
return n;case Uint32Array:return Math.round(4294967295*n);case Uint16Array:return Math.round(65535*n);case Uint8Array:return Math.round(255*n);case Int32Array:
return Math.round(2147483647*n);case Int16Array:return Math.round(32767*n);case Int8Array:return Math.round(127*n);default:throw new Error("Invalid co\
mponent type.")}}var se=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.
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
sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(xn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(
e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){
return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.
x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){
return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(
t),a=this.x-e.x,o=this.y-e.y;return this.x=a*i-o*r+e.x,this.y=a*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.
iterator](){yield this.x,yield this.y}},Ze=class n{constructor(e,t,i,r,a,o,s,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&
this.set(e,t,i,r,a,o,s,l,c)}set(e,t,i,r,a,o,s,l,c){let h=this.elements;return h[0]=e,h[1]=r,h[2]=s,h[3]=t,h[4]=a,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){
return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=
i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),
this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,
e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,a=this.elements,o=i[0],s=i[3],l=i[6],c=i[1],
h=i[4],d=i[7],u=i[2],p=i[5],m=i[8],g=r[0],f=r[3],v=r[6],x=r[1],y=r[4],M=r[7],b=r[2],_=r[5],S=r[8];return a[0]=o*g+s*x+l*b,a[3]=o*f+s*y+l*_,a[6]=o*v+s*
M+l*S,a[1]=c*g+h*x+d*b,a[4]=c*f+h*y+d*_,a[7]=c*v+h*M+d*S,a[2]=u*g+p*x+m*b,a[5]=u*f+p*y+m*_,a[8]=u*v+p*M+m*S,this}multiplyScalar(e){let t=this.elements;
return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],o=e[4],
s=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*s*c-i*a*h+i*s*l+r*a*c-r*o*l}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],o=e[4],s=e[5],l=e[6],c=e[7],
h=e[8],d=h*o-s*c,u=s*l-h*a,p=c*a-o*l,m=t*d+i*u+r*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/m;return e[0]=d*g,e[1]=(r*c-h*i)*g,e[2]=(s*i-r*
o)*g,e[3]=u*g,e[4]=(h*t-r*l)*g,e[5]=(r*a-s*t)*g,e[6]=p*g,e[7]=(i*l-c*t)*g,e[8]=(o*t-i*a)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],
t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){
let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,a,o,s){
let l=Math.cos(a),c=Math.sin(a);return this.set(i*l,i*c,-i*(l*o+c*s)+o+e,-r*c,r*l,-r*(-c*o+l*s)+s+t,0,0,1),this}scale(e,t){return this.premultiply(Pu.
makeScale(e,t)),this}rotate(e){return this.premultiply(Pu.makeRotation(-e)),this}translate(e,t){return this.premultiply(Pu.makeTranslation(e,t)),this}makeTranslation(e,t){
return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,
-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==
i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],
e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.
elements)}},Pu=new Ze;function Z0(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Ec(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function ox(){let n=Ec("canvas");return n.style.display="block",n}var zm={};
function Ws(n){n in zm||(zm[n]=!0,console.warn(n))}var mt={enabled:!0,workingColorSpace:na,spaces:{},convert:function(n,e,t){return this.enabled!==!1&&
e!==t&&e&&t&&(this.spaces[e].transfer===Rt&&(n.r=yr(n.r),n.g=yr(n.g),n.b=yr(n.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(n.applyMatrix3(
this.spaces[e].toXYZ),n.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Rt&&(n.r=No(n.r),n.g=No(n.g),n.b=No(n.b))),n},fromWorkingColorSpace:function(n,e){
return this.convert(n,this.workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this.workingColorSpace)},getPrimaries:function(n){
return this.spaces[n].primaries},getTransfer:function(n){return n===Io?Kc:this.spaces[n].transfer},getLuminanceCoefficients:function(n,e=this.workingColorSpace){
return n.fromArray(this.spaces[e].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,e,t){return n.copy(this.
spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},
_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function yr(n){return n<.04045?
.0773993808*n:Math.pow(.9478672986*n+.0521327014,2.4)}function No(n){return n<.0031308?12.92*n:1.055*Math.pow(n,.41666)-.055}var Im=[.64,.33,.3,.6,.15,
.06],Lm=[.2126,.7152,.0722],Om=[.3127,.329],Nm=new Ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Dm=new Ze().
set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),mo;mt.define({[na]:{primaries:Im,whitePoint:Om,transfer:Kc,
toXYZ:Nm,fromXYZ:Dm,luminanceCoefficients:Lm,workingColorSpaceConfig:{unpackColorSpace:En},outputColorSpaceConfig:{drawingBufferColorSpace:En}},[En]:{
primaries:Im,whitePoint:Om,transfer:Rt,toXYZ:Nm,fromXYZ:Dm,luminanceCoefficients:Lm,outputColorSpaceConfig:{drawingBufferColorSpace:En}}});var Hd=class{static getDataURL(e){
if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{mo===void 0&&(mo=Ec("canvas")),mo.
width=e.width,mo.height=e.height;let i=mo.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=mo}return t.
width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):
t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof
HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ec("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(
e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),a=r.data;for(let o=0;o<a.length;o++)a[o]=255*yr(a[o]/255);return i.putImageData(r,0,
0),t}if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(255*yr(t[i]/255)):
t[i]=yr(t[i]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color spac\
e conversion applied."),e}},sx=0,Cc=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:sx++}),this.uuid=xr(),this.data=
e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==
void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let o=0,s=r.length;o<s;o++)
r[o].isDataTexture?a.push(zu(r[o].image)):a.push(zu(r[o]))}else a=zu(r);i.url=a}return t||(e.images[this.uuid]=i),i}};function zu(n){return typeof HTMLImageElement<
"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Hd.
getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to seri\
alize Texture."),{})}var lx=0,Vn=class n extends Kr{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=1001,r=1001,a=1006,o=1008,s=1023,l=1009,c=n.DEFAULT_ANISOTROPY,h=""){
super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:lx++}),this.uuid=xr(),this.name="",this.source=new Cc(e),this.mipmaps=[],this.mapping=
t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=a,this.minFilter=o,this.anisotropy=c,this.format=s,this.internalFormat=null,this.type=l,this.
offset=new se(0,0),this.repeat=new se(1,1),this.center=new se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ze,this.generateMipmaps=!0,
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
userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==N0)return e;if(e.applyMatrix3(
this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Jr:e.x=e.x-Math.floor(e.x);break;case Ys:e.x=e.x<0?0:1;break;case pd:Math.abs(Math.floor(e.x)%2)===1?
e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case Jr:e.y=e.y-Math.floor(e.y);break;case Ys:e.y=e.y<0?0:1;break;case pd:
Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,
this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Vn.DEFAULT_IMAGE=null,Vn.DEFAULT_MAPPING=N0,Vn.DEFAULT_ANISOTROPY=1;
var wt=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=
e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,
this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){
switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}
return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("ind\
ex is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==
void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){
return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=
e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){
return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){
return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,a=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*
r+o[12]*a,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*a,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*a,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*a,this}divide(e){return this.x/=
e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.
sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,a,
l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],p=l[5],m=l[9],g=l[2],f=l[6],v=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-g)<.01&&Math.abs(m-f)<.01){if(Math.abs(h+
u)<.1&&Math.abs(d+g)<.1&&Math.abs(m+f)<.1&&Math.abs(c+p+v-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,M=(p+1)/2,b=(v+1)/2,_=(h+u)/4,S=(d+
g)/4,T=(m+f)/4;return y>M&&y>b?y<.01?(i=0,r=.707106781,a=.707106781):(i=Math.sqrt(y),r=_/i,a=S/i):M>b?M<.01?(i=.707106781,r=0,a=.707106781):(r=Math.sqrt(
M),i=_/r,a=T/r):b<.01?(i=.707106781,r=.707106781,a=0):(a=Math.sqrt(b),i=S/a,r=T/a),this.set(i,r,a,t),this}let x=Math.sqrt((f-m)*(f-m)+(d-g)*(d-g)+(u-h)*
(u-h));return Math.abs(x)<.001&&(x=1),this.x=(f-m)/x,this.y=(d-g)/x,this.z=(u-h)/x,this.w=Math.acos((c+p+v-1)/2),this}setFromMatrixPosition(e){let t=e.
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
random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Xd=class extends Kr{constructor(e=1,t=1,i={}){
super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new wt(0,0,e,t),this.scissorTest=!1,this.viewport=new wt(0,0,e,t);
let r={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ei,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,
resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let a=new Vn(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,
i.colorSpace);a.flipY=!1,a.generateMipmaps=i.generateMipmaps,a.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let s=0;s<o;s++)this.
textures[s]=a.clone(),this.textures[s].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=
i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.
textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=
i;for(let r=0,a=this.textures.length;r<a;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i;this.dispose()}
this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,
this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.
length;i<r;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.
source=new Cc(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=
e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"\
dispose"})}},ri=class extends Xd{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Rc=class extends Vn{constructor(e=null,t=1,i=1,r=1){
super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=ii,this.minFilter=ii,this.wrapR=Ys,this.generateMipmaps=
!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Wd=class extends Vn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=
ii,this.minFilter=ii,this.wrapR=Ys,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var pt=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,a,o,s){let l=i[r+0],c=i[r+
1],h=i[r+2],d=i[r+3],u=a[o+0],p=a[o+1],m=a[o+2],g=a[o+3];if(s===0)return e[t+0]=l,e[t+1]=c,e[t+2]=h,void(e[t+3]=d);if(s===1)return e[t+0]=u,e[t+1]=p,e[t+
2]=m,void(e[t+3]=g);if(d!==g||l!==u||c!==p||h!==m){let f=1-s,v=l*u+c*p+h*m+d*g,x=v>=0?1:-1,y=1-v*v;if(y>Number.EPSILON){let b=Math.sqrt(y),_=Math.atan2(
b,v*x);f=Math.sin(f*_)/b,s=Math.sin(s*_)/b}let M=s*x;if(l=l*f+u*M,c=c*f+p*M,h=h*f+m*M,d=d*f+g*M,f===1-s){let b=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=b,c*=b,
h*=b,d*=b}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,r,a,o){let s=i[r],l=i[r+1],c=i[r+2],h=i[r+3],d=a[o],u=a[o+1],p=a[o+2],
m=a[o+3];return e[t]=s*m+h*d+l*p-c*u,e[t+1]=l*m+h*u+c*d-s*p,e[t+2]=c*m+h*p+s*u-l*d,e[t+3]=h*m-s*d-l*u-c*p,e}get x(){return this._x}set x(e){this._x=e,
this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){
return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){
return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){
let i=e._x,r=e._y,a=e._z,o=e._order,s=Math.cos,l=Math.sin,c=s(i/2),h=s(r/2),d=s(a/2),u=l(i/2),p=l(r/2),m=l(a/2);switch(o){case"XYZ":this._x=u*h*d+c*p*
m,this._y=c*p*d-u*h*m,this._z=c*h*m+u*p*d,this._w=c*h*d-u*p*m;break;case"YXZ":this._x=u*h*d+c*p*m,this._y=c*p*d-u*h*m,this._z=c*h*m-u*p*d,this._w=c*h*
d+u*p*m;break;case"ZXY":this._x=u*h*d-c*p*m,this._y=c*p*d+u*h*m,this._z=c*h*m+u*p*d,this._w=c*h*d-u*p*m;break;case"ZYX":this._x=u*h*d-c*p*m,this._y=c*
p*d+u*h*m,this._z=c*h*m-u*p*d,this._w=c*h*d+u*p*m;break;case"YZX":this._x=u*h*d+c*p*m,this._y=c*p*d+u*h*m,this._z=c*h*m-u*p*d,this._w=c*h*d-u*p*m;break;case"\
XZY":this._x=u*h*d-c*p*m,this._y=c*p*d-u*h*m,this._z=c*h*m+u*p*d,this._w=c*h*d+u*p*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() enc\
ountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=
e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],a=t[8],o=t[1],s=t[5],l=t[9],
c=t[2],h=t[6],d=t[10],u=i+s+d;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(a-c)*p,this._z=(o-r)*p}else if(i>s&&i>d){let p=2*
Math.sqrt(1+i-s-d);this._w=(h-l)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(a+c)/p}else if(s>d){let p=2*Math.sqrt(1+s-i-d);this._w=(a-c)/p,this._x=(r+o)/
p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+d-i-s);this._w=(o-r)/p,this._x=(a+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),
this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):
(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){
return 2*Math.acos(Math.abs(xn(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(
e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),
this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this.
_w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,
this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){
return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,a=e._z,o=e._w,
s=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+o*s+r*c-a*l,this._y=r*h+o*l+a*s-i*c,this._z=a*h+o*c+i*l-r*s,this._w=o*h-i*s-r*l-a*c,this._onChangeCallback(),
this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,a=this._z,o=this._w,s=o*e._w+i*e._x+r*e._y+a*e._z;if(s<0?(this.
_w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,s=-s):this.copy(e),s>=1)return this._w=o,this._x=i,this._y=r,this._z=a,this;let l=1-s*s;if(l<=Number.
EPSILON){let p=1-t;return this._w=p*o+t*this._w,this._x=p*i+t*this._x,this._y=p*r+t*this._y,this._z=p*a+t*this._z,this.normalize(),this}let c=Math.sqrt(
l),h=Math.atan2(c,s),d=Math.sin((1-t)*h)/c,u=Math.sin(t*h)/c;return this._w=o*d+this._w*u,this._x=i*d+this._x*u,this._y=r*d+this._y*u,this._z=a*d+this.
_z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),
i=Math.random(),r=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this.
_x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),
this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.
getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,
this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class n{constructor(e=0,t=0,i=0){n.prototype.
isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,
this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:
this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:
return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){
return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,
this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){
return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.
y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){
return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Um.setFromEuler(e))}applyAxisAngle(e,t){return this.
applyQuaternion(Um.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6]*r,this.y=a[1]*t+
a[4]*i+a[7]*r,this.z=a[2]*t+a[5]*i+a[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.
z,a=e.elements,o=1/(a[3]*t+a[7]*i+a[11]*r+a[15]);return this.x=(a[0]*t+a[4]*i+a[8]*r+a[12])*o,this.y=(a[1]*t+a[5]*i+a[9]*r+a[13])*o,this.z=(a[2]*t+a[6]*
i+a[10]*r+a[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,a=e.x,o=e.y,s=e.z,l=e.w,c=2*(o*r-s*i),h=2*(s*t-a*r),d=2*(a*i-o*t);return this.
x=t+l*c+o*d-s*h,this.y=i+l*h+s*c-a*d,this.z=r+l*d+a*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){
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
crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,a=e.z,o=t.x,s=t.y,l=t.z;return this.x=r*l-a*s,this.y=a*o-i*l,this.z=i*s-r*o,this}projectOnVector(e){
let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Iu.copy(this).projectOnVector(
e),this.sub(Iu)}reflect(e){return this.sub(Iu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)
return Math.PI/2;let i=this.dot(e)/t;return Math.acos(xn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.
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
z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Iu=new L,Um=new pt,Ri=class{constructor(e=new L(1/0,1/0,1/0),t=new L(
-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,
i=e.length;t<i;t+=3)this.expandByPoint(Ti.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(
Ti.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){
let i=Ti.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(
e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.
min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){
return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.
max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){
return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let a=i.getAttribute(
"position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let o=0,s=a.count;o<s;o++)e.isMesh===!0?e.getVertexPosition(o,Ti):Ti.fromBufferAttribute(
a,o),Ti.applyMatrix4(e.matrixWorld),this.expandByPoint(Ti);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Vl.copy(e.boundingBox)):
(i.boundingBox===null&&i.computeBoundingBox(),Vl.copy(i.boundingBox)),Vl.applyMatrix4(e.matrixWorld),this.union(Vl)}let r=e.children;for(let a=0,o=r.length;a<
o;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.
z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.
z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.
max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.
min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ti),Ti.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;
return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.
min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=
e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Os),Hl.
subVectors(this.max,Os),go.subVectors(e.a,Os),vo.subVectors(e.b,Os),xo.subVectors(e.c,Os),Xr.subVectors(vo,go),Wr.subVectors(xo,vo),Ra.subVectors(go,xo);
let t=[0,-Xr.z,Xr.y,0,-Wr.z,Wr.y,0,-Ra.z,Ra.y,Xr.z,0,-Xr.x,Wr.z,0,-Wr.x,Ra.z,0,-Ra.x,-Xr.y,Xr.x,0,-Wr.y,Wr.x,0,-Ra.y,Ra.x,0];return!!Lu(t,go,vo,xo,Hl)&&
(t=[1,0,0,0,1,0,0,0,1],!!Lu(t,go,vo,xo,Hl)&&(Xl.crossVectors(Xr,Wr),t=[Xl.x,Xl.y,Xl.z],Lu(t,go,vo,xo,Hl)))}clampPoint(e,t){return t.copy(e).clamp(this.
min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ti).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.
center),e.radius=.5*this.getSize(Ti).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){
return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(ur[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),
ur[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ur[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ur[3].set(this.min.x,this.max.
y,this.max.z).applyMatrix4(e),ur[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ur[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),
ur[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ur[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ur)),this}translate(e){
return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},ur=[new L,new L,new L,new L,new L,new L,
new L,new L],Ti=new L,Vl=new Ri,go=new L,vo=new L,xo=new L,Xr=new L,Wr=new L,Ra=new L,Os=new L,Hl=new L,Xl=new L,Pa=new L;function Lu(n,e,t,i,r){for(let a=0,
o=n.length-3;a<=o;a+=3){Pa.fromArray(n,a);let s=r.x*Math.abs(Pa.x)+r.y*Math.abs(Pa.y)+r.z*Math.abs(Pa.z),l=e.dot(Pa),c=t.dot(Pa),h=i.dot(Pa);if(Math.max(
-Math.max(l,c,h),Math.min(l,c,h))>s)return!1}return!0}var cx=new Ri,Ns=new L,Ou=new L,Pi=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=
e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):cx.setFromPoints(e).getCenter(
i);let r=0;for(let a=0,o=e.length;a<o;a++)r=Math.max(r,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(
e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.
distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.
radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(
e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(
this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,
this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){
return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ns.subVectors(e,this.center);let t=Ns.
lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=.5*(i-this.radius);this.center.addScaledVector(Ns,r/i),this.radius+=r}return this}union(e){
return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ou.subVectors(
e.center,this.center).setLength(e.radius),this.expandByPoint(Ns.copy(e.center).add(Ou)),this.expandByPoint(Ns.copy(e.center).sub(Ou))),this)}equals(e){
return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},dr=new L,Nu=new L,Wl=new L,jr=new L,Du=new L,
jl=new L,Uu=new L,Vo=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(
t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,
e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,dr)),this}closestPointToPoint(e,t){
t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){
return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=dr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(
e):(dr.copy(this.origin).addScaledVector(this.direction,t),dr.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Nu.copy(e).add(t).multiplyScalar(.5),
Wl.copy(t).sub(e).normalize(),jr.copy(this.origin).sub(Nu);let a=.5*e.distanceTo(t),o=-this.direction.dot(Wl),s=jr.dot(this.direction),l=-jr.dot(Wl),c=jr.
lengthSq(),h=Math.abs(1-o*o),d,u,p,m;if(h>0)if(d=o*l-s,u=o*s-l,m=a*h,d>=0)if(u>=-m)if(u<=m){let g=1/h;d*=g,u*=g,p=d*(d+o*u+2*s)+u*(o*d+u+2*l)+c}else u=
a,d=Math.max(0,-(o*u+s)),p=-d*d+u*(u+2*l)+c;else u=-a,d=Math.max(0,-(o*u+s)),p=-d*d+u*(u+2*l)+c;else u<=-m?(d=Math.max(0,-(-o*a+s)),u=d>0?-a:Math.min(
Math.max(-a,-l),a),p=-d*d+u*(u+2*l)+c):u<=m?(d=0,u=Math.min(Math.max(-a,-l),a),p=u*(u+2*l)+c):(d=Math.max(0,-(o*a+s)),u=d>0?a:Math.min(Math.max(-a,-l),
a),p=-d*d+u*(u+2*l)+c);else u=o>0?-a:a,d=Math.max(0,-(o*u+s)),p=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),r&&r.
copy(Nu).addScaledVector(Wl,u),p}intersectSphere(e,t){dr.subVectors(e.center,this.origin);let i=dr.dot(this.direction),r=dr.dot(dr)-i*i,a=e.radius*e.radius;
if(r>a)return null;let o=Math.sqrt(a-r),s=i-o,l=i+o;return l<0?null:s<0?this.at(l,t):this.at(s,t)}intersectsSphere(e){return this.distanceSqToPoint(e.
center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.
origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){
let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,a,o,s,l,c=1/this.direction.x,h=1/this.
direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,r=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,r=(e.min.x-u.x)*c),h>=0?(a=(e.min.
y-u.y)*h,o=(e.max.y-u.y)*h):(a=(e.max.y-u.y)*h,o=(e.min.y-u.y)*h),i>o||a>r?null:((a>i||isNaN(i))&&(i=a),(o<r||isNaN(r))&&(r=o),d>=0?(s=(e.min.z-u.z)*d,
l=(e.max.z-u.z)*d):(s=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),i>l||s>r?null:((s>i||i!=i)&&(i=s),(l<r||r!=r)&&(r=l),r<0?null:this.at(i>=0?i:r,t)))}intersectsBox(e){
return this.intersectBox(e,dr)!==null}intersectTriangle(e,t,i,r,a){Du.subVectors(t,e),jl.subVectors(i,e),Uu.crossVectors(Du,jl);let o,s=this.direction.
dot(Uu);if(s>0){if(r)return null;o=1}else{if(!(s<0))return null;o=-1,s=-s}jr.subVectors(this.origin,e);let l=o*this.direction.dot(jl.crossVectors(jr,jl));
if(l<0)return null;let c=o*this.direction.dot(Du.cross(jr));if(c<0||l+c>s)return null;let h=-o*jr.dot(Uu);return h<0?null:this.at(h/s,a)}applyMatrix4(e){
return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){
return new this.constructor().copy(this)}},Re=class n{constructor(e,t,i,r,a,o,s,l,c,h,d,u,p,m,g,f){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,
0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,a,o,s,l,c,h,d,u,p,m,g,f)}set(e,t,i,r,a,o,s,l,c,h,d,u,p,m,g,f){let v=this.elements;return v[0]=e,v[4]=
t,v[8]=i,v[12]=r,v[1]=a,v[5]=o,v[9]=s,v[13]=l,v[2]=c,v[6]=h,v[10]=d,v[14]=u,v[3]=p,v[7]=m,v[11]=g,v[15]=f,this}identity(){return this.set(1,0,0,0,0,1,
0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],
t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){
let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],
t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(
this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,
r=1/yo.setFromMatrixColumn(e,0).length(),a=1/yo.setFromMatrixColumn(e,1).length(),o=1/yo.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*
r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*a,t[5]=i[5]*a,t[6]=i[6]*a,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){
let t=this.elements,i=e.x,r=e.y,a=e.z,o=Math.cos(i),s=Math.sin(i),l=Math.cos(r),c=Math.sin(r),h=Math.cos(a),d=Math.sin(a);if(e.order==="XYZ"){let u=o*
h,p=o*d,m=s*h,g=s*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=p+m*c,t[5]=u-g*c,t[9]=-s*l,t[2]=g-u*c,t[6]=m+p*c,t[10]=o*l}else if(e.order==="YXZ"){let u=l*h,p=l*d,
m=c*h,g=c*d;t[0]=u+g*s,t[4]=m*s-p,t[8]=o*c,t[1]=o*d,t[5]=o*h,t[9]=-s,t[2]=p*s-m,t[6]=g+u*s,t[10]=o*l}else if(e.order==="ZXY"){let u=l*h,p=l*d,m=c*h,g=c*
d;t[0]=u-g*s,t[4]=-o*d,t[8]=m+p*s,t[1]=p+m*s,t[5]=o*h,t[9]=g-u*s,t[2]=-o*c,t[6]=s,t[10]=o*l}else if(e.order==="ZYX"){let u=o*h,p=o*d,m=s*h,g=s*d;t[0]=
l*h,t[4]=m*c-p,t[8]=u*c+g,t[1]=l*d,t[5]=g*c+u,t[9]=p*c-m,t[2]=-c,t[6]=s*l,t[10]=o*l}else if(e.order==="YZX"){let u=o*l,p=o*c,m=s*l,g=s*c;t[0]=l*h,t[4]=
g-u*d,t[8]=m*d+p,t[1]=d,t[5]=o*h,t[9]=-s*h,t[2]=-c*h,t[6]=p*d+m,t[10]=u-g*d}else if(e.order==="XZY"){let u=o*l,p=o*c,m=s*l,g=s*c;t[0]=l*h,t[4]=-d,t[8]=
c*h,t[1]=u*d+g,t[5]=o*h,t[9]=p*d-m,t[2]=m*d-p,t[6]=s*h,t[10]=g*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){
return this.compose(hx,e,ux)}lookAt(e,t,i){let r=this.elements;return ti.subVectors(e,t),ti.lengthSq()===0&&(ti.z=1),ti.normalize(),qr.crossVectors(i,
ti),qr.lengthSq()===0&&(Math.abs(i.z)===1?ti.x+=1e-4:ti.z+=1e-4,ti.normalize(),qr.crossVectors(i,ti)),qr.normalize(),ql.crossVectors(ti,qr),r[0]=qr.x,
r[4]=ql.x,r[8]=ti.x,r[1]=qr.y,r[5]=ql.y,r[9]=ti.y,r[2]=qr.z,r[6]=ql.z,r[10]=ti.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){
return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,a=this.elements,o=i[0],s=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],
p=i[13],m=i[2],g=i[6],f=i[10],v=i[14],x=i[3],y=i[7],M=i[11],b=i[15],_=r[0],S=r[4],T=r[8],w=r[12],E=r[1],A=r[5],C=r[9],U=r[13],V=r[2],H=r[6],G=r[10],q=r[14],
N=r[3],Z=r[7],ee=r[11],Q=r[15];return a[0]=o*_+s*E+l*V+c*N,a[4]=o*S+s*A+l*H+c*Z,a[8]=o*T+s*C+l*G+c*ee,a[12]=o*w+s*U+l*q+c*Q,a[1]=h*_+d*E+u*V+p*N,a[5]=
h*S+d*A+u*H+p*Z,a[9]=h*T+d*C+u*G+p*ee,a[13]=h*w+d*U+u*q+p*Q,a[2]=m*_+g*E+f*V+v*N,a[6]=m*S+g*A+f*H+v*Z,a[10]=m*T+g*C+f*G+v*ee,a[14]=m*w+g*U+f*q+v*Q,a[3]=
x*_+y*E+M*V+b*N,a[7]=x*S+y*A+M*H+b*Z,a[11]=x*T+y*C+M*G+b*ee,a[15]=x*w+y*U+M*q+b*Q,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=
e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,
t=e[0],i=e[4],r=e[8],a=e[12],o=e[1],s=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],p=e[14];return e[3]*(+a*l*d-r*c*d-a*s*u+i*c*u+r*s*p-i*l*p)+e[7]*(+t*l*
p-t*c*u+a*o*u-r*o*p+r*c*h-a*l*h)+e[11]*(+t*c*d-t*s*p-a*o*d+i*o*p+a*s*h-i*c*h)+e[15]*(-r*s*h-t*l*d+t*s*u+r*o*d-i*o*u+i*l*h)}transpose(){let e=this.elements,
t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],
e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.
elements,t=e[0],i=e[1],r=e[2],a=e[3],o=e[4],s=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],p=e[11],m=e[12],g=e[13],f=e[14],v=e[15],x=d*f*c-g*u*c+g*l*p-s*f*
p-d*l*v+s*u*v,y=m*u*c-h*f*c-m*l*p+o*f*p+h*l*v-o*u*v,M=h*g*c-m*d*c+m*s*p-o*g*p-h*s*v+o*d*v,b=m*d*l-h*g*l-m*s*u+o*g*u+h*s*f-o*d*f,_=t*x+i*y+r*M+a*b;if(_===
0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/_;return e[0]=x*S,e[1]=(g*u*a-d*f*a-g*r*p+i*f*p+d*r*v-i*u*v)*S,e[2]=(s*f*a-g*l*a+g*r*c-i*f*
c-s*r*v+i*l*v)*S,e[3]=(d*l*a-s*u*a-d*r*c+i*u*c+s*r*p-i*l*p)*S,e[4]=y*S,e[5]=(h*f*a-m*u*a+m*r*p-t*f*p-h*r*v+t*u*v)*S,e[6]=(m*l*a-o*f*a-m*r*c+t*f*c+o*r*
v-t*l*v)*S,e[7]=(o*u*a-h*l*a+h*r*c-t*u*c-o*r*p+t*l*p)*S,e[8]=M*S,e[9]=(m*d*a-h*g*a-m*i*p+t*g*p+h*i*v-t*d*v)*S,e[10]=(o*g*a-m*s*a+m*i*c-t*g*c-o*i*v+t*s*
v)*S,e[11]=(h*s*a-o*d*a-h*i*c+t*d*c+o*i*p-t*s*p)*S,e[12]=b*S,e[13]=(h*g*r-m*d*r+m*i*u-t*g*u-h*i*f+t*d*f)*S,e[14]=(m*s*r-o*g*r-m*i*l+t*g*l+o*i*f-t*s*f)*
S,e[15]=(o*d*r-h*s*r+h*i*l-t*d*l-o*i*u+t*s*u)*S,this}scale(e){let t=this.elements,i=e.x,r=e.y,a=e.z;return t[0]*=i,t[4]*=r,t[8]*=a,t[1]*=i,t[5]*=r,t[9]*=
a,t[2]*=i,t[6]*=r,t[10]*=a,t[3]*=i,t[7]*=r,t[11]*=a,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+
e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,
0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,
t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.
cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),a=1-i,o=e.x,s=e.y,l=e.
z,c=a*o,h=a*s;return this.set(c*o+i,c*s-r*l,c*l+r*s,0,c*s+r*l,h*s+i,h*l-r*o,0,c*l-r*s,h*l+r*o,a*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(
e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,a,o){return this.set(1,i,a,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,
a=t._x,o=t._y,s=t._z,l=t._w,c=a+a,h=o+o,d=s+s,u=a*c,p=a*h,m=a*d,g=o*h,f=o*d,v=s*d,x=l*c,y=l*h,M=l*d,b=i.x,_=i.y,S=i.z;return r[0]=(1-(g+v))*b,r[1]=(p+
M)*b,r[2]=(m-y)*b,r[3]=0,r[4]=(p-M)*_,r[5]=(1-(u+v))*_,r[6]=(f+x)*_,r[7]=0,r[8]=(m+y)*S,r[9]=(f-x)*S,r[10]=(1-(u+g))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=
e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,a=yo.set(r[0],r[1],r[2]).length(),o=yo.set(r[4],r[5],r[6]).length(),s=yo.set(r[8],r[9],r[10]).length();
this.determinant()<0&&(a=-a),e.x=r[12],e.y=r[13],e.z=r[14],wi.copy(this);let l=1/a,c=1/o,h=1/s;return wi.elements[0]*=l,wi.elements[1]*=l,wi.elements[2]*=
l,wi.elements[4]*=c,wi.elements[5]*=c,wi.elements[6]*=c,wi.elements[8]*=h,wi.elements[9]*=h,wi.elements[10]*=h,t.setFromRotationMatrix(wi),i.x=a,i.y=o,
i.z=s,this}makePerspective(e,t,i,r,a,o,s=2e3){let l=this.elements,c=2*a/(t-e),h=2*a/(i-r),d=(t+e)/(t-e),u=(i+r)/(i-r),p,m;if(s===ko)p=-(o+a)/(o-a),m=-2*
o*a/(o-a);else{if(s!==Ac)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+s);p=-o/(o-a),m=-o*a/(o-a)}return l[0]=c,l[4]=
0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,a,o,s=2e3){let l=this.
elements,c=1/(t-e),h=1/(i-r),d=1/(o-a),u=(t+e)*c,p=(i+r)*h,m,g;if(s===ko)m=(o+a)*d,g=-2*d;else{if(s!==Ac)throw new Error("THREE.Matrix4.makeOrthograph\
ic(): Invalid coordinate system: "+s);m=a*d,g=-1*d}return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=g,l[14]=
-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){
for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+
4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],
e}},yo=new L,wi=new Re,hx=new L(0,0,0),ux=new L(1,1,1),qr=new L,ql=new L,ti=new L,Bm=new Re,Fm=new pt,It=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){
this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){
this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this.
_order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.
constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this.
_order,i=!0){let r=e.elements,a=r[0],o=r[4],s=r[8],l=r[1],c=r[5],h=r[9],d=r[2],u=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(xn(s,-1,1)),Math.abs(
s)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,a)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-xn(h,-1,1)),Math.
abs(h)<.9999999?(this._y=Math.atan2(s,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,a),this._z=0);break;case"ZXY":this._x=Math.asin(xn(u,-1,1)),Math.
abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-xn(d,-1,1)),
Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(xn(l,-1,
1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,a)):(this._x=0,this._y=Math.atan2(s,p));break;case"XZY":this._z=Math.asin(-xn(
o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(s,a)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE\
.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){
return Bm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Bm,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Fm.
setFromEuler(this),this.setFromQuaternion(Fm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this.
_x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,
e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this.
_y,yield this._z,yield this._order}};It.DEFAULT_ORDER="XYZ";var Pc=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){
this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return!!(this.mask&e.mask)}isEnabled(e){return!!(this.
mask&1<<e)}},dx=0,Gm=new L,Mo=new pt,pr=new Re,Zl=new L,Ds=new L,px=new L,fx=new pt,km=new L(1,0,0),Vm=new L(0,1,0),Hm=new L(0,0,1),Xm={type:"added"},
mx={type:"removed"},_o={type:"childadded",child:null},Bu={type:"childremoved",child:null},yn=class n extends Kr{constructor(){super(),this.isObject3D=
!0,Object.defineProperty(this,"id",{value:dx++}),this.uuid=xr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.
clone();let e=new L,t=new It,i=new pt,r=new L(1,1,1);t._onChange((function(){i.setFromEuler(t,!1)})),i._onChange((function(){t.setFromQuaternion(i,void 0,
!1)})),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,
enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Re},normalMatrix:{value:new Ze}}),this.matrix=new Re,this.
matrixWorld=new Re,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=
!1,this.layers=new Pc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData=
{}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(
e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){
this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(
e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Mo.setFromAxisAngle(e,t),this.quaternion.multiply(Mo),this}rotateOnWorldAxis(e,t){
return Mo.setFromAxisAngle(e,t),this.quaternion.premultiply(Mo),this}rotateX(e){return this.rotateOnAxis(km,e)}rotateY(e){return this.rotateOnAxis(Vm,
e)}rotateZ(e){return this.rotateOnAxis(Hm,e)}translateOnAxis(e,t){return Gm.copy(e).applyQuaternion(this.quaternion),this.position.add(Gm.multiplyScalar(
t)),this}translateX(e){return this.translateOnAxis(km,e)}translateY(e){return this.translateOnAxis(Vm,e)}translateZ(e){return this.translateOnAxis(Hm,
e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(
pr.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Zl.copy(e):Zl.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Ds.setFromMatrixPosition(
this.matrixWorld),this.isCamera||this.isLight?pr.lookAt(Ds,Zl,this.up):pr.lookAt(Zl,Ds,this.up),this.quaternion.setFromRotationMatrix(pr),r&&(pr.extractRotation(
r.matrixWorld),Mo.setFromRotationMatrix(pr),this.quaternion.premultiply(Mo.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)
this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?
(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Xm),_o.child=e,this.dispatchEvent(_o),_o.child=null):console.error("THREE.Ob\
ject3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);
return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(mx),Bu.child=e,this.dispatchEvent(Bu),
Bu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.
updateWorldMatrix(!0,!1),pr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),pr.multiply(e.parent.matrixWorld)),e.applyMatrix4(
pr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Xm),_o.child=e,this.dispatchEvent(_o),_o.child=
null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){
if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){
this[e]===t&&i.push(this);let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.
updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(
Ds,e,px),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ds,fx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,
!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<
r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(
e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.
scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===
!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=
!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.
updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):
this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(
!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},
nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};function a(s,l){return s[l.uuid]===void 0&&(s[l.uuid]=l.toJSON(
e)),l.uuid}if(r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.
receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),
Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===
!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==
null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.
sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.
bounds=this._bounds.map((s=>({boxInitialized:s.boxInitialized,boxMin:s.box.min.toArray(),boxMax:s.box.max.toArray(),sphereInitialized:s.sphereInitialized,
sphereRadius:s.sphere.radius,sphereCenter:s.sphere.center.toArray()}))),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,
r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.
toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.
center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()})),
this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.
toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).
uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=a(e.geometries,this.geometry);let s=this.geometry.parameters;if(s!==void 0&&s.shapes!==
void 0){let l=s.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];a(e.shapes,d)}else a(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=
this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==
void 0)if(Array.isArray(this.material)){let s=[];for(let l=0,c=this.material.length;l<c;l++)s.push(a(e.materials,this.material[l]));r.material=s}else r.
material=a(e.materials,this.material);if(this.children.length>0){r.children=[];for(let s=0;s<this.children.length;s++)r.children.push(this.children[s].
toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let s=0;s<this.animations.length;s++){let l=this.animations[s];r.animations.push(a(
e.animations,l))}}if(t){let s=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),d=o(e.shapes),u=o(e.skeletons),p=o(e.animations),m=o(e.nodes);
s.length>0&&(i.geometries=s),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=
u),p.length>0&&(i.animations=p),m.length>0&&(i.nodes=m)}return i.object=r,i;function o(s){let l=[];for(let c in s){let h=s[c];delete h.metadata,l.push(
h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.
rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),
this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.
layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.
renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){
let r=e.children[i];this.add(r.clone())}return this}};yn.DEFAULT_UP=new L(0,1,0),yn.DEFAULT_MATRIX_AUTO_UPDATE=!0,yn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=
!0;var Ai=new L,fr=new L,Fu=new L,mr=new L,bo=new L,So=new L,Wm=new L,Gu=new L,ku=new L,Vu=new L,Hu=new wt,Xu=new wt,Wu=new wt,vr=class n{constructor(e=new L,t=new L,i=new L){
this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Ai.subVectors(e,t),r.cross(Ai);let a=r.lengthSq();return a>0?r.multiplyScalar(1/
Math.sqrt(a)):r.set(0,0,0)}static getBarycoord(e,t,i,r,a){Ai.subVectors(r,t),fr.subVectors(i,t),Fu.subVectors(e,t);let o=Ai.dot(Ai),s=Ai.dot(fr),l=Ai.
dot(Fu),c=fr.dot(fr),h=fr.dot(Fu),d=o*c-s*s;if(d===0)return a.set(0,0,0),null;let u=1/d,p=(c*l-s*h)*u,m=(o*h-s*l)*u;return a.set(1-p-m,m,p)}static containsPoint(e,t,i,r){
return this.getBarycoord(e,t,i,r,mr)!==null&&mr.x>=0&&mr.y>=0&&mr.x+mr.y<=1}static getInterpolation(e,t,i,r,a,o,s,l){return this.getBarycoord(e,t,i,r,
mr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,mr.x),l.addScaledVector(o,mr.y),l.addScaledVector(
s,mr.z),l)}static getInterpolatedAttribute(e,t,i,r,a,o){return Hu.setScalar(0),Xu.setScalar(0),Wu.setScalar(0),Hu.fromBufferAttribute(e,t),Xu.fromBufferAttribute(
e,i),Wu.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Hu,a.x),o.addScaledVector(Xu,a.y),o.addScaledVector(Wu,a.z),o}static isFrontFacing(e,t,i,r){
return Ai.subVectors(i,t),fr.subVectors(e,t),Ai.cross(fr).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){
return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(
e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(
e.c),this}getArea(){return Ai.subVectors(this.c,this.b),fr.subVectors(this.a,this.b),.5*Ai.cross(fr).length()}getMidpoint(e){return e.addVectors(this.
a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.
b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,a){return n.getInterpolation(e,this.a,this.b,this.
c,t,i,r,a)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){
return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,a=this.c,o,s;bo.subVectors(r,i),So.subVectors(a,i),Gu.subVectors(e,i);
let l=bo.dot(Gu),c=So.dot(Gu);if(l<=0&&c<=0)return t.copy(i);ku.subVectors(e,r);let h=bo.dot(ku),d=So.dot(ku);if(h>=0&&d<=h)return t.copy(r);let u=l*d-
h*c;if(u<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(i).addScaledVector(bo,o);Vu.subVectors(e,a);let p=bo.dot(Vu),m=So.dot(Vu);if(m>=0&&p<=m)return t.copy(
a);let g=p*c-l*m;if(g<=0&&c>=0&&m<=0)return s=c/(c-m),t.copy(i).addScaledVector(So,s);let f=h*m-p*d;if(f<=0&&d-h>=0&&p-m>=0)return Wm.subVectors(a,r),
s=(d-h)/(d-h+(p-m)),t.copy(r).addScaledVector(Wm,s);let v=1/(f+g+u);return o=g*v,s=u*v,t.copy(i).addScaledVector(bo,o).addScaledVector(So,s)}equals(e){
return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Y0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,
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
yellow:16776960,yellowgreen:10145074},Zr={h:0,s:0,l:0},Yl={h:0,s:0,l:0};function ju(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+6*(e-n)*t:t<.5?e:t<2/
3?n+6*(e-n)*(2/3-t):n}var be=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===
void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){
return this.r=e,this.g=e,this.b=e,this}setHex(e,t=En){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,mt.toWorkingColorSpace(
this,t),this}setRGB(e,t,i,r=mt.workingColorSpace){return this.r=e,this.g=t,this.b=i,mt.toWorkingColorSpace(this,r),this}setHSL(e,t,i,r=mt.workingColorSpace){
if(e=ax(e,1),t=xn(t,0,1),i=xn(i,0,1),t===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+t):i+t-i*t,o=2*i-a;this.r=ju(o,a,e+1/3),this.g=ju(o,a,e),this.
b=ju(o,a,e-1/3)}return mt.toWorkingColorSpace(this,r),this}setStyle(e,t=En){function i(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alph\
a component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,o=r[1],s=r[2];switch(o){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.
exec(s))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=
/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,
parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.
exec(s))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:console.warn("THREE.Color: Unknown \
color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=r[1],o=a.length;if(o===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(
1),16)/15,parseInt(a.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(a,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.
length>0)return this.setColorName(e,t);return this}setColorName(e,t=En){let i=Y0[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THR\
EE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){
return this.r=yr(e.r),this.g=yr(e.g),this.b=yr(e.b),this}copyLinearToSRGB(e){return this.r=No(e.r),this.g=No(e.g),this.b=No(e.b),this}convertSRGBToLinear(){
return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=En){return mt.fromWorkingColorSpace(An.
copy(this),e),65536*Math.round(xn(255*An.r,0,255))+256*Math.round(xn(255*An.g,0,255))+Math.round(xn(255*An.b,0,255))}getHexString(e=En){return("000000"+
this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=mt.workingColorSpace){mt.fromWorkingColorSpace(An.copy(this),t);let i=An.r,r=An.g,a=An.b,o=Math.max(
i,r,a),s=Math.min(i,r,a),l,c,h=(s+o)/2;if(s===o)l=0,c=0;else{let d=o-s;switch(c=h<=.5?d/(o+s):d/(2-o-s),o){case i:l=(r-a)/d+(r<a?6:0);break;case r:l=(a-
i)/d+2;break;case a:l=(i-r)/d+4}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=mt.workingColorSpace){return mt.fromWorkingColorSpace(An.copy(this),t),e.r=
An.r,e.g=An.g,e.b=An.b,e}getStyle(e=En){mt.fromWorkingColorSpace(An.copy(this),e);let t=An.r,i=An.g,r=An.b;return e!==En?`color(${e} ${t.toFixed(3)} ${i.
toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*i)},${Math.round(255*r)})`}offsetHSL(e,t,i){return this.getHSL(Zr),this.setHSL(
Zr.h+e,Zr.s+t,Zr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){
return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){
return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.
g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){
this.getHSL(Zr),e.getHSL(Yl);let i=Ru(Zr.h,Yl.h,t),r=Ru(Zr.s,Yl.s,t),a=Ru(Zr.l,Yl.l,t);return this.setHSL(i,r,a),this}setFromVector3(e){return this.r=
e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*r,this.g=a[1]*t+a[4]*i+a[7]*
r,this.b=a[2]*t+a[5]*i+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=
e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.
b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},An=new be;be.NAMES=Y0;var gx=0,$r=class extends Kr{static get type(){
return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:gx++}),
this.uuid=xr(),this.name="",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=cd,this.
blendDst=hd,this.blendEquation=Da,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new be(0,0,0),this.blendAlpha=
0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.
stencilFail=fo,this.stencilZFail=fo,this.stencilZPass=fo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.
shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.
alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=
0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){
return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}\
' has value of undefined.`);continue}let r=this[t];r!==void 0?r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i:console.warn(`T\
HREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={
metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};function r(a){let o=[];for(let s in a){let l=a[s];delete l.metadata,o.push(l)}return o}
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
!0&&(i.transparent=!0),this.blendSrc!==cd&&(i.blendSrc=this.blendSrc),this.blendDst!==hd&&(i.blendDst=this.blendDst),this.blendEquation!==Da&&(i.blendEquation=
this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.
blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),
this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),
this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=
this.stencilWriteMask),this.stencilFunc!==519&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==
255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==fo&&(i.stencilFail=this.stencilFail),this.stencilZFail!==fo&&(i.stencilZFail=this.stencilZFail),
this.stencilZPass!==fo&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==
0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),
this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),
this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===
!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=
!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.
wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.
wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),
this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData),t){let a=r(e.textures),
o=r(e.images);a.length>0&&(i.textures=a),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.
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
e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},We=class extends $r{static get type(){return"MeshBasicMateria\
l"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=
null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new It,this.combine=0,this.reflectivity=1,this.
refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(
e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=
e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),
this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,
this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},JS=vx();function vx(){let n=new ArrayBuffer(
4),e=new Float32Array(n),t=new Uint32Array(n),i=new Uint32Array(512),r=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[256|l]=
32768,r[l]=24,r[256|l]=24):c<-14?(i[l]=1024>>-c-14,i[256|l]=1024>>-c-14|32768,r[l]=-c-1,r[256|l]=-c-1):c<=15?(i[l]=c+15<<10,i[256|l]=c+15<<10|32768,r[l]=
13,r[256|l]=13):c<128?(i[l]=31744,i[256|l]=64512,r[l]=24,r[256|l]=24):(i[l]=31744,i[256|l]=64512,r[l]=13,r[256|l]=13)}let a=new Uint32Array(2048),o=new Uint32Array(
64),s=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;!(8388608&c);)c<<=1,h-=8388608;c&=-8388609,h+=947912704,a[l]=c|h}for(let l=1024;l<
2048;++l)a[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);
o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(s[l]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:r,mantissaTable:a,exponentTable:o,offsetTable:s}}var an=new L,Jl=new se,ht=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");
this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=kd,this.updateRanges=
[],this.gpuType=Ji,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){
this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(
e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.
itemSize,i*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){
if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Jl.fromBufferAttribute(this,t),Jl.applyMatrix3(e),this.setXY(t,Jl.x,Jl.y);else if(this.itemSize===
3)for(let t=0,i=this.count;t<i;t++)an.fromBufferAttribute(this,t),an.applyMatrix3(e),this.setXYZ(t,an.x,an.y,an.z);return this}applyMatrix4(e){for(let t=0,
i=this.count;t<i;t++)an.fromBufferAttribute(this,t),an.applyMatrix4(e),this.setXYZ(t,an.x,an.y,an.z);return this}applyNormalMatrix(e){for(let t=0,i=this.
count;t<i;t++)an.fromBufferAttribute(this,t),an.applyNormalMatrix(e),this.setXYZ(t,an.x,an.y,an.z);return this}transformDirection(e){for(let t=0,i=this.
count;t<i;t++)an.fromBufferAttribute(this,t),an.transformDirection(e),this.setXYZ(t,an.x,an.y,an.z);return this}set(e,t=0){return this.array.set(e,t),
this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Yi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&
(i=Pt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Yi(t,this.array)),t}setX(e,t){
return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=
Yi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+
2];return this.normalized&&(t=Yi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){
let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Yi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*
this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Pt(t,this.array),i=Pt(i,this.array)),this.array[e+0]=t,this.array[e+1]=
i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=Pt(t,this.array),i=Pt(i,this.array),r=Pt(r,this.array)),this.array[e+0]=t,this.array[e+
1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,a){return e*=this.itemSize,this.normalized&&(t=Pt(t,this.array),i=Pt(i,this.array),r=Pt(r,this.array),a=Pt(
a,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.
constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),
normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==kd&&(e.usage=this.usage),e}};var zc=class extends ht{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Ic=class extends ht{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var ve=class extends ht{constructor(e,t,i){super(new Float32Array(e),t,i)}},xx=0,di=new Re,qu=new yn,To=new L,ni=new Ri,Us=new Ri,vn=new L,Le=class n extends Kr{constructor(){
super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:xx++}),this.uuid=xr(),this.name="",this.type="BufferGeometry",this.index=null,
this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,
this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Z0(e)?Ic:zc)(e,1):
this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){
return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){
this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){
let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let a=new Ze().getNormalMatrix(
e);i.applyNormalMatrix(a),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==
null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return di.makeRotationFromQuaternion(
e),this.applyMatrix4(di),this}rotateX(e){return di.makeRotationX(e),this.applyMatrix4(di),this}rotateY(e){return di.makeRotationY(e),this.applyMatrix4(
di),this}rotateZ(e){return di.makeRotationZ(e),this.applyMatrix4(di),this}translate(e,t,i){return di.makeTranslation(e,t,i),this.applyMatrix4(di),this}scale(e,t,i){
return di.makeScale(e,t,i),this.applyMatrix4(di),this}lookAt(e){return qu.lookAt(e),qu.updateMatrix(),this.applyMatrix4(qu.matrix),this}center(){return this.
computeBoundingBox(),this.boundingBox.getCenter(To).negate(),this.translate(To.x,To.y,To.z),this}setFromPoints(e){let t=this.getAttribute("position");
if(t===void 0){let i=[];for(let r=0,a=e.length;r<a;r++){let o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ve(i,3))}else{for(let i=0,r=t.
count;i<r;i++){let a=e[i];t.setXYZ(i,a.x,a.y,a.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use \
.dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ri);let e=this.
attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingBox(): GLBuf\
ferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.
setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let a=t[i];ni.setFromBufferAttribute(a),this.morphTargetsRelative?(vn.addVectors(this.boundingBox.
min,ni.min),this.boundingBox.expandByPoint(vn),vn.addVectors(this.boundingBox.max,ni.max),this.boundingBox.expandByPoint(vn)):(this.boundingBox.expandByPoint(
ni.min),this.boundingBox.expandByPoint(ni.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(
this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is like\
ly to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Pi);let e=this.attributes.position,t=this.morphAttributes.
position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding \
sphere.",this),void this.boundingSphere.set(new L,1/0);if(e){let i=this.boundingSphere.center;if(ni.setFromBufferAttribute(e),t)for(let a=0,o=t.length;a<
o;a++){let s=t[a];Us.setFromBufferAttribute(s),this.morphTargetsRelative?(vn.addVectors(ni.min,Us.min),ni.expandByPoint(vn),vn.addVectors(ni.max,Us.max),
ni.expandByPoint(vn)):(ni.expandByPoint(Us.min),ni.expandByPoint(Us.max))}ni.getCenter(i);let r=0;for(let a=0,o=e.count;a<o;a++)vn.fromBufferAttribute(
e,a),r=Math.max(r,i.distanceToSquared(vn));if(t)for(let a=0,o=t.length;a<o;a++){let s=t[a],l=this.morphTargetsRelative;for(let c=0,h=s.count;c<h;c++)vn.
fromBufferAttribute(s,c),l&&(To.fromBufferAttribute(e,c),vn.add(To)),r=Math.max(r,i.distanceToSquared(vn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(
this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely t\
o have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.
error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let i=t.position,r=t.normal,a=t.
uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ht(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),s=[],l=[];
for(let T=0;T<i.count;T++)s[T]=new L,l[T]=new L;let c=new L,h=new L,d=new L,u=new se,p=new se,m=new se,g=new L,f=new L;function v(T,w,E){c.fromBufferAttribute(
i,T),h.fromBufferAttribute(i,w),d.fromBufferAttribute(i,E),u.fromBufferAttribute(a,T),p.fromBufferAttribute(a,w),m.fromBufferAttribute(a,E),h.sub(c),d.
sub(c),p.sub(u),m.sub(u);let A=1/(p.x*m.y-m.x*p.y);isFinite(A)&&(g.copy(h).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(A),f.copy(d).multiplyScalar(
p.x).addScaledVector(h,-m.x).multiplyScalar(A),s[T].add(g),s[w].add(g),s[E].add(g),l[T].add(f),l[w].add(f),l[E].add(f))}let x=this.groups;x.length===0&&
(x=[{start:0,count:e.count}]);for(let T=0,w=x.length;T<w;++T){let E=x[T],A=E.start;for(let C=A,U=A+E.count;C<U;C+=3)v(e.getX(C+0),e.getX(C+1),e.getX(C+
2))}let y=new L,M=new L,b=new L,_=new L;function S(T){b.fromBufferAttribute(r,T),_.copy(b);let w=s[T];y.copy(w),y.sub(b.multiplyScalar(b.dot(w))).normalize(),
M.crossVectors(_,w);let E=M.dot(l[T])<0?-1:1;o.setXYZW(T,y.x,y.y,y.z,E)}for(let T=0,w=x.length;T<w;++T){let E=x[T],A=E.start;for(let C=A,U=A+E.count;C<
U;C+=3)S(e.getX(C+0)),S(e.getX(C+1)),S(e.getX(C+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.
getAttribute("normal");if(i===void 0)i=new ht(new Float32Array(3*t.count),3),this.setAttribute("normal",i);else for(let u=0,p=i.count;u<p;u++)i.setXYZ(
u,0,0,0);let r=new L,a=new L,o=new L,s=new L,l=new L,c=new L,h=new L,d=new L;if(e)for(let u=0,p=e.count;u<p;u+=3){let m=e.getX(u+0),g=e.getX(u+1),f=e.
getX(u+2);r.fromBufferAttribute(t,m),a.fromBufferAttribute(t,g),o.fromBufferAttribute(t,f),h.subVectors(o,a),d.subVectors(r,a),h.cross(d),s.fromBufferAttribute(
i,m),l.fromBufferAttribute(i,g),c.fromBufferAttribute(i,f),s.add(h),l.add(h),c.add(h),i.setXYZ(m,s.x,s.y,s.z),i.setXYZ(g,l.x,l.y,l.z),i.setXYZ(f,c.x,c.
y,c.z)}else for(let u=0,p=t.count;u<p;u+=3)r.fromBufferAttribute(t,u+0),a.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),h.subVectors(o,a),d.
subVectors(r,a),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){
let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)vn.fromBufferAttribute(e,t),vn.normalize(),e.setXYZ(t,vn.x,vn.y,vn.z)}toNonIndexed(){function e(s,l){
let c=s.array,h=s.itemSize,d=s.normalized,u=new c.constructor(l.length*h),p=0,m=0;for(let g=0,f=l.length;g<f;g++){p=s.isInterleavedBufferAttribute?l[g]*
s.data.stride+s.offset:l[g]*h;for(let v=0;v<h;v++)u[m++]=c[p++]}return new ht(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.to\
NonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let s in r){let l=e(r[s],i);t.setAttribute(
s,l)}let a=this.morphAttributes;for(let s in a){let l=[],c=a[s];for(let h=0,d=c.length;h<d;h++){let u=e(c[h],i);l.push(u)}t.morphAttributes[s]=l}t.morphTargetsRelative=
this.morphTargetsRelative;let o=this.groups;for(let s=0,l=o.length;s<l;s++){let c=o[s];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={
metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),
Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);
return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.
attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},a=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],
h=[];for(let d=0,u=c.length;d<u;d++){let p=c[d];h.push(p.toJSON(e.data))}h.length>0&&(r[l]=h,a=!0)}a&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=
this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let s=this.boundingSphere;return s!==null&&(e.data.
boundingSphere={center:s.center.toArray(),radius:s.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes=
{},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(
i.clone(t));let r=e.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(t))}let a=e.morphAttributes;for(let c in a){let h=[],d=a[c];for(let u=0,
p=d.length;u<p;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<
h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let s=e.boundingBox;s!==null&&(this.boundingBox=s.clone());let l=e.boundingSphere;return l!==
null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){
this.dispatchEvent({type:"dispose"})}},jm=new Re,za=new Vo,Kl=new Pi,qm=new L,$l=new L,Ql=new L,ec=new L,Zu=new L,tc=new L,Zm=new L,nc=new L,ye=class extends yn{constructor(e=new Le,t=new We){
super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==
void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.
morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.
geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,
a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.
geometry,r=i.attributes.position,a=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let s=this.morphTargetInfluences;if(a&&
s){tc.set(0,0,0);for(let l=0,c=a.length;l<c;l++){let h=s[l],d=a[l];h!==0&&(Zu.fromBufferAttribute(d,e),o?tc.addScaledVector(Zu,h):tc.addScaledVector(Zu.
sub(t),h))}t.add(tc)}return t}raycast(e,t){let i=this.geometry,r=this.material,a=this.matrixWorld;if(r!==void 0){if(i.boundingSphere===null&&i.computeBoundingSphere(),
Kl.copy(i.boundingSphere),Kl.applyMatrix4(a),za.copy(e.ray).recast(e.near),Kl.containsPoint(za.origin)===!1&&(za.intersectSphere(Kl,qm)===null||za.origin.
distanceToSquared(qm)>(e.far-e.near)**2))return;jm.copy(a).invert(),za.copy(e.ray).applyMatrix4(jm),i.boundingBox!==null&&za.intersectsBox(i.boundingBox)===
!1||this._computeIntersections(e,t,za)}}_computeIntersections(e,t,i){let r,a=this.geometry,o=this.material,s=a.index,l=a.attributes.position,c=a.attributes.
uv,h=a.attributes.uv1,d=a.attributes.normal,u=a.groups,p=a.drawRange;if(s!==null)if(Array.isArray(o))for(let m=0,g=u.length;m<g;m++){let f=u[m],v=o[f.
materialIndex];for(let x=Math.max(f.start,p.start),y=Math.min(s.count,Math.min(f.start+f.count,p.start+p.count));x<y;x+=3)r=ic(this,v,e,i,c,h,d,s.getX(
x),s.getX(x+1),s.getX(x+2)),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=f.materialIndex,t.push(r))}else for(let m=Math.max(0,p.start),g=Math.
min(s.count,p.start+p.count);m<g;m+=3)r=ic(this,o,e,i,c,h,d,s.getX(m),s.getX(m+1),s.getX(m+2)),r&&(r.faceIndex=Math.floor(m/3),t.push(r));else if(l!==
void 0)if(Array.isArray(o))for(let m=0,g=u.length;m<g;m++){let f=u[m],v=o[f.materialIndex];for(let x=Math.max(f.start,p.start),y=Math.min(l.count,Math.
min(f.start+f.count,p.start+p.count));x<y;x+=3)r=ic(this,v,e,i,c,h,d,x,x+1,x+2),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=f.materialIndex,t.
push(r))}else for(let m=Math.max(0,p.start),g=Math.min(l.count,p.start+p.count);m<g;m+=3)r=ic(this,o,e,i,c,h,d,m,m+1,m+2),r&&(r.faceIndex=Math.floor(m/
3),t.push(r))}};function ic(n,e,t,i,r,a,o,s,l,c){n.getVertexPosition(s,$l),n.getVertexPosition(l,Ql),n.getVertexPosition(c,ec);let h=(function(d,u,p,m,g,f,v,x){
let y;if(y=u.side===1?m.intersectTriangle(v,f,g,!0,x):m.intersectTriangle(g,f,v,u.side===0,x),y===null)return null;nc.copy(x),nc.applyMatrix4(d.matrixWorld);
let M=p.ray.origin.distanceTo(nc);return M<p.near||M>p.far?null:{distance:M,point:nc.clone(),object:d}})(n,e,t,i,$l,Ql,ec,Zm);if(h){let d=new L;vr.getBarycoord(
Zm,$l,Ql,ec,d),r&&(h.uv=vr.getInterpolatedAttribute(r,s,l,c,d,new se)),a&&(h.uv1=vr.getInterpolatedAttribute(a,s,l,c,d,new se)),o&&(h.normal=vr.getInterpolatedAttribute(
o,s,l,c,d,new L),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:s,b:l,c,normal:new L,materialIndex:0};vr.getNormal($l,Ql,ec,u.normal),
h.face=u,h.barycoord=d}return h}var ft=class n extends Le{constructor(e=1,t=1,i=1,r=1,a=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,
height:t,depth:i,widthSegments:r,heightSegments:a,depthSegments:o};let s=this;r=Math.floor(r),a=Math.floor(a),o=Math.floor(o);let l=[],c=[],h=[],d=[],
u=0,p=0;function m(g,f,v,x,y,M,b,_,S,T,w){let E=M/S,A=b/T,C=M/2,U=b/2,V=_/2,H=S+1,G=T+1,q=0,N=0,Z=new L;for(let ee=0;ee<G;ee++){let Q=ee*A-U;for(let j=0;j<
H;j++){let ne=j*E-C;Z[g]=ne*x,Z[f]=Q*y,Z[v]=V,c.push(Z.x,Z.y,Z.z),Z[g]=0,Z[f]=0,Z[v]=_>0?1:-1,h.push(Z.x,Z.y,Z.z),d.push(j/S),d.push(1-ee/T),q+=1}}for(let ee=0;ee<
T;ee++)for(let Q=0;Q<S;Q++){let j=u+Q+H*ee,ne=u+Q+H*(ee+1),fe=u+(Q+1)+H*(ee+1),le=u+(Q+1)+H*ee;l.push(j,ne,le),l.push(ne,fe,le),N+=6}s.addGroup(p,N,w),
p+=N,u+=q}m("z","y","x",-1,-1,i,t,e,o,a,0),m("z","y","x",1,-1,i,t,-e,o,a,1),m("x","z","y",1,1,e,i,t,r,o,2),m("x","z","y",1,-1,e,i,-t,r,o,3),m("x","y",
"z",1,-1,e,t,i,r,a,4),m("x","y","z",-1,-1,e,t,-i,r,a,5),this.setIndex(l),this.setAttribute("position",new ve(c,3)),this.setAttribute("normal",new ve(h,
3)),this.setAttribute("uv",new ve(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(
e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ho(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];
r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("Un\
iformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=
r.slice():e[t][i]=r}}return e}function Dn(n){let e={};for(let t=0;t<n.length;t++){let i=Ho(n[t]);for(let r in i)e[r]=i[r]}return e}function J0(n){let e=n.
getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:mt.workingColorSpace}var yx={clone:Ho,merge:Dn},dn=class extends $r{static get type(){
return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void\
 main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,
multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=
null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ho(
e.uniforms),this.uniformsGroups=(function(t){let i=[];for(let r=0;r<t.length;r++)i.push(t[r].clone());return i})(e.uniformsGroups),this.defines=Object.
assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,
this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms=
{};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]=
{type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.
isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m\
4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=
this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.
keys(i).length>0&&(t.extensions=i),t}},$s=class extends yn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Re,this.
projectionMatrix=new Re,this.projectionMatrixInverse=new Re,this.coordinateSystem=ko}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),
this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){
return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){
super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Yr=new L,Ym=new se,
Jm=new se,Un=class extends $s{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=
1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.
copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.
assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*Vd*Math.atan(
t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*Tc*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*Vd*Math.atan(
Math.tan(.5*Tc*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,
1)}getViewBounds(e,t,i){Yr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Yr.x,Yr.y).multiplyScalar(-e/Yr.z),Yr.set(1,1,.5).applyMatrix4(
this.projectionMatrixInverse),i.set(Yr.x,Yr.y).multiplyScalar(-e/Yr.z)}getViewSize(e,t){return this.getViewBounds(e,Ym,Jm),t.subVectors(Jm,Ym)}setViewOffset(e,t,i,r,a,o){
this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.
fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){
this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*Tc*this.fov)/this.zoom,
i=2*t,r=this.aspect*i,a=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;a+=o.offsetX*r/l,t-=o.offsetY*i/c,r*=
o.width/l,i*=o.height/c}let s=this.filmOffset;s!==0&&(a+=e*s/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-i,e,this.far,this.coordinateSystem),
this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,
t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},
this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},wo=-90,jd=class extends yn{constructor(e,t,i){super(),this.type=
"CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Un(wo,1,e,t);r.layers=this.layers,this.add(r);let a=new Un(
wo,1,e,t);a.layers=this.layers,this.add(a);let o=new Un(wo,1,e,t);o.layers=this.layers,this.add(o);let s=new Un(wo,1,e,t);s.layers=this.layers,this.add(
s);let l=new Un(wo,1,e,t);l.layers=this.layers,this.add(l);let c=new Un(wo,1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.
coordinateSystem,t=this.children.concat(),[i,r,a,o,s,l]=t;for(let c of t)this.remove(c);if(e===ko)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(
-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),s.up.set(0,1,0),s.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(e!==
Ac)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(
1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),s.up.set(0,-1,0),s.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let c of t)
this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==
e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,o,s,l,c,h]=this.children,d=e.getRenderTarget(),u=e.
getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(
i,0,r),e.render(t,a),e.setRenderTarget(i,1,r),e.render(t,o),e.setRenderTarget(i,2,r),e.render(t,s),e.setRenderTarget(i,3,r),e.render(t,l),e.setRenderTarget(
i,4,r),e.render(t,c),i.texture.generateMipmaps=g,e.setRenderTarget(i,5,r),e.render(t,h),e.setRenderTarget(d,u,p),e.xr.enabled=m,i.texture.needsPMREMUpdate=
!0}},Lc=class extends Vn{constructor(e,t,i,r,a,o,s,l,c,h){super(e=e!==void 0?e:[],t=t!==void 0?t:Uo,i,r,a,o,s,l,c,h),this.isCubeTexture=!0,this.flipY=
!1}get images(){return this.image}set images(e){this.image=e}},qd=class extends ri{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;
let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Lc(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,
t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=
t.minFilter!==void 0?t.minFilter:Ei}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=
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
			`},r=new ft(5,5,5),a=new dn({name:"CubemapFromEquirect",uniforms:Ho(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:1,
blending:0});a.uniforms.tEquirect.value=t;let o=new ye(r,a),s=t.minFilter;return t.minFilter===Lo&&(t.minFilter=Ei),new jd(1,10,this).update(e,o),t.minFilter=
s,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,i,r){let a=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);
e.setRenderTarget(a)}},Yu=new L,Mx=new L,_x=new Ze,gr=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.
normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.
normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Yu.subVectors(i,t).cross(Mx.subVectors(e,t)).normalize();return this.
setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();
return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.
normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.
normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Yu),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.
start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return a<0||a>1?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){let t=this.distanceToPoint(
e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(
this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||_x.getNormalMatrix(e),r=this.coplanarPoint(
Yu).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),
this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ia=new Pi,rc=new L,Xo=class{constructor(e=new gr,t=new gr,i=new gr,r=new gr,a=new gr,o=new gr){
this.planes=[e,t,i,r,a,o]}set(e,t,i,r,a,o){let s=this.planes;return s[0].copy(e),s[1].copy(t),s[2].copy(i),s[3].copy(r),s[4].copy(a),s[5].copy(o),this}copy(e){
let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=2e3){let i=this.planes,r=e.elements,a=r[0],o=r[1],
s=r[2],l=r[3],c=r[4],h=r[5],d=r[6],u=r[7],p=r[8],m=r[9],g=r[10],f=r[11],v=r[12],x=r[13],y=r[14],M=r[15];if(i[0].setComponents(l-a,u-c,f-p,M-v).normalize(),
i[1].setComponents(l+a,u+c,f+p,M+v).normalize(),i[2].setComponents(l+o,u+h,f+m,M+x).normalize(),i[3].setComponents(l-o,u-h,f-m,M-x).normalize(),i[4].setComponents(
l-s,u-d,f-g,M-y).normalize(),t===ko)i[5].setComponents(l+s,u+d,f+g,M+y).normalize();else{if(t!==Ac)throw new Error("THREE.Frustum.setFromProjectionMat\
rix(): Invalid coordinate system: "+t);i[5].setComponents(s,d,g,y).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===
null&&e.computeBoundingSphere(),Ia.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),
Ia.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ia)}intersectsSprite(e){return Ia.center.set(0,0,0),Ia.radius=.7071067811865476,
Ia.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ia)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(
i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(rc.x=r.normal.x>0?e.max.x:e.min.x,rc.y=r.normal.y>0?e.max.
y:e.min.y,rc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(rc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(
e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function K0(){let n=null,e=!1,t=null,i=null;function r(a,o){t(a,o),i=n.requestAnimationFrame(
r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(a){
t=a},setContext:function(a){n=a}}}function bx(n){let e=new WeakMap;return{get:function(t){return t.isInterleavedBufferAttribute&&(t=t.data),e.get(t)},
remove:function(t){t.isInterleavedBufferAttribute&&(t=t.data);let i=e.get(t);i&&(n.deleteBuffer(i.buffer),e.delete(t))},update:function(t,i){if(t.isInterleavedBufferAttribute&&
(t=t.data),t.isGLBufferAttribute){let a=e.get(t);return void((!a||a.version<t.version)&&e.set(t,{buffer:t.buffer,type:t.type,bytesPerElement:t.elementSize,
version:t.version}))}let r=e.get(t);if(r===void 0)e.set(t,(function(a,o){let s=a.array,l=a.usage,c=s.byteLength,h=n.createBuffer(),d;if(n.bindBuffer(o,
h),n.bufferData(o,s,l),a.onUploadCallback(),s instanceof Float32Array)d=n.FLOAT;else if(s instanceof Uint16Array)d=a.isFloat16BufferAttribute?n.HALF_FLOAT:
n.UNSIGNED_SHORT;else if(s instanceof Int16Array)d=n.SHORT;else if(s instanceof Uint32Array)d=n.UNSIGNED_INT;else if(s instanceof Int32Array)d=n.INT;else if(s instanceof
Int8Array)d=n.BYTE;else if(s instanceof Uint8Array)d=n.UNSIGNED_BYTE;else{if(!(s instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes:\
 Unsupported buffer data format: "+s);d=n.UNSIGNED_BYTE}return{buffer:h,type:d,bytesPerElement:s.BYTES_PER_ELEMENT,version:a.version,size:c}})(t,i));else if(r.
version<t.version){if(r.size!==t.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not mat\
ch the original size. Resizing buffer attributes is not supported.");(function(a,o,s){let l=o.array,c=o.updateRanges;if(n.bindBuffer(s,a),c.length===0)
n.bufferSubData(s,0,l);else{c.sort(((d,u)=>d.start-u.start));let h=0;for(let d=1;d<c.length;d++){let u=c[h],p=c[d];p.start<=u.start+u.count+1?u.count=
Math.max(u.count,p.start+p.count-u.start):(++h,c[h]=p)}c.length=h+1;for(let d=0,u=c.length;d<u;d++){let p=c[d];n.bufferSubData(s,p.start*l.BYTES_PER_ELEMENT,
l,p.start,p.count)}o.clearUpdateRanges()}o.onUploadCallback()})(r.buffer,t,i),r.version=t.version}}}}var $e=class n extends Le{constructor(e=1,t=1,i=1,r=1){
super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let a=e/2,o=t/2,s=Math.floor(i),l=Math.floor(r),
c=s+1,h=l+1,d=e/s,u=t/l,p=[],m=[],g=[],f=[];for(let v=0;v<h;v++){let x=v*u-o;for(let y=0;y<c;y++){let M=y*d-a;m.push(M,-x,0),g.push(0,0,1),f.push(y/s),
f.push(1-v/l)}}for(let v=0;v<l;v++)for(let x=0;x<s;x++){let y=x+c*v,M=x+c*(v+1),b=x+1+c*(v+1),_=x+1+c*v;p.push(y,M,_),p.push(M,b,_)}this.setIndex(p),this.
setAttribute("position",new ve(m,3)),this.setAttribute("normal",new ve(g,3)),this.setAttribute("uv",new ve(f,2))}copy(e){return super.copy(e),this.parameters=
Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},nt={alphahash_fragment:`#ifde\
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
}`},Ee={common:{diffuse:{value:new be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{
value:new Ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ze}},envmap:{envMap:{value:null},envMapRotation:{
value:new Ze},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},
aoMapTransform:{value:new Ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ze}},bumpmap:{bumpMap:{value:null},
bumpMapTransform:{value:new Ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ze},normalScale:{value:new se(1,1)}},
displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{
emissiveMap:{value:null},emissiveMapTransform:{value:new Ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ze}},roughnessmap:{
roughnessMap:{value:null},roughnessMapTransform:{value:new Ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},
fogFar:{value:2e3},fogColor:{value:new be(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{
direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},
directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},
penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},
spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},
pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},
pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{
value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new be(16777215)},opacity:{
value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0},uvTransform:{value:new Ze}},
sprite:{diffuse:{value:new be(16777215)},opacity:{value:1},center:{value:new se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ze},
alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}}},Zi={basic:{uniforms:Dn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,
Ee.fog]),vertexShader:nt.meshbasic_vert,fragmentShader:nt.meshbasic_frag},lambert:{uniforms:Dn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,
Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new be(0)}}]),vertexShader:nt.meshlambert_vert,fragmentShader:nt.
meshlambert_frag},phong:{uniforms:Dn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,
Ee.fog,Ee.lights,{emissive:{value:new be(0)},specular:{value:new be(1118481)},shininess:{value:30}}]),vertexShader:nt.meshphong_vert,fragmentShader:nt.
meshphong_frag},standard:{uniforms:Dn([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,
Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:nt.meshphysical_vert,
fragmentShader:nt.meshphysical_frag},toon:{uniforms:Dn([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,
Ee.fog,Ee.lights,{emissive:{value:new be(0)}}]),vertexShader:nt.meshtoon_vert,fragmentShader:nt.meshtoon_frag},matcap:{uniforms:Dn([Ee.common,Ee.bumpmap,
Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:nt.meshmatcap_vert,fragmentShader:nt.meshmatcap_frag},points:{uniforms:Dn(
[Ee.points,Ee.fog]),vertexShader:nt.points_vert,fragmentShader:nt.points_frag},dashed:{uniforms:Dn([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},
totalSize:{value:2}}]),vertexShader:nt.linedashed_vert,fragmentShader:nt.linedashed_frag},depth:{uniforms:Dn([Ee.common,Ee.displacementmap]),vertexShader:nt.
depth_vert,fragmentShader:nt.depth_frag},normal:{uniforms:Dn([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:nt.
meshnormal_vert,fragmentShader:nt.meshnormal_frag},sprite:{uniforms:Dn([Ee.sprite,Ee.fog]),vertexShader:nt.sprite_vert,fragmentShader:nt.sprite_frag},
background:{uniforms:{uvTransform:{value:new Ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:nt.background_vert,fragmentShader:nt.background_frag},
backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ze}},
vertexShader:nt.backgroundCube_vert,fragmentShader:nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:nt.
cube_vert,fragmentShader:nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:nt.equirect_vert,fragmentShader:nt.equirect_frag},distanceRGBA:{
uniforms:Dn([Ee.common,Ee.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:nt.distanceRGBA_vert,
fragmentShader:nt.distanceRGBA_frag},shadow:{uniforms:Dn([Ee.lights,Ee.fog,{color:{value:new be(0)},opacity:{value:1}}]),vertexShader:nt.shadow_vert,fragmentShader:nt.
shadow_frag}};Zi.physical={uniforms:Dn([Zi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ze},clearcoatNormalMap:{
value:null},clearcoatNormalMapTransform:{value:new Ze},clearcoatNormalScale:{value:new se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},
clearcoatRoughnessMapTransform:{value:new Ze},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ze},
iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{
value:new Ze},sheen:{value:0},sheenColor:{value:new be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ze},sheenRoughness:{value:1},sheenRoughnessMap:{
value:null},sheenRoughnessMapTransform:{value:new Ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ze},transmissionSamplerSize:{
value:new se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ze},attenuationDistance:{
value:0},attenuationColor:{value:new be(0)},specularColor:{value:new be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ze},
specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ze},anisotropyVector:{value:new se},anisotropyMap:{
value:null},anisotropyMapTransform:{value:new Ze}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag};var ac={r:0,b:0,g:0},La=new It,
Sx=new Re;function Tx(n,e,t,i,r,a,o){let s=new be(0),l,c,h=a===!0?0:1,d=null,u=0,p=null;function m(f){let v=f.isScene===!0?f.background:null;return v&&
v.isTexture&&(v=(f.backgroundBlurriness>0?t:e).get(v)),v}function g(f,v){f.getRGB(ac,J0(n)),i.buffers.color.setClear(ac.r,ac.g,ac.b,v,o)}return{getClearColor:function(){
return s},setClearColor:function(f,v=1){s.set(f),h=v,g(s,h)},getClearAlpha:function(){return h},setClearAlpha:function(f){h=f,g(s,h)},render:function(f){
let v=!1,x=m(f);x===null?g(s,h):x&&x.isColor&&(g(x,1),v=!0);let y=n.xr.getEnvironmentBlendMode();y==="additive"?i.buffers.color.setClear(0,0,0,1,o):y===
"alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(
!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))},addToRenderList:function(f,v){let x=m(v);x&&(x.isCubeTexture||x.mapping===Jc)?(c===
void 0&&(c=new ye(new ft(1,1,1),new dn({name:"BackgroundCubeMaterial",uniforms:Ho(Zi.backgroundCube.uniforms),vertexShader:Zi.backgroundCube.vertexShader,
fragmentShader:Zi.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute(
"uv"),c.onBeforeRender=function(y,M,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.
uniforms.envMap.value}}),r.update(c)),La.copy(v.backgroundRotation),La.x*=-1,La.y*=-1,La.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(La.y*=-1,
La.z*=-1),c.material.uniforms.envMap.value=x,c.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,c.material.uniforms.
backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.
value.setFromMatrix4(Sx.makeRotationFromEuler(La)),c.material.toneMapped=mt.getTransfer(x.colorSpace)!==Rt,d===x&&u===x.version&&p===n.toneMapping||(c.
material.needsUpdate=!0,d=x,u=x.version,p=n.toneMapping),c.layers.enableAll(),f.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&
(l=new ye(new $e(2,2),new dn({name:"BackgroundMaterial",uniforms:Ho(Zi.background.uniforms),vertexShader:Zi.background.vertexShader,fragmentShader:Zi.
background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){
return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.
toneMapped=mt.getTransfer(x.colorSpace)!==Rt,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),d===x&&u===
x.version&&p===n.toneMapping||(l.material.needsUpdate=!0,d=x,u=x.version,p=n.toneMapping),l.layers.enableAll(),f.unshift(l,l.geometry,l.material,0,0,null))}}}
function wx(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=c(null),a=r,o=!1;function s(v){return n.bindVertexArray(v)}function l(v){return n.deleteVertexArray(
v)}function c(v){let x=[],y=[],M=[];for(let b=0;b<t;b++)x[b]=0,y[b]=0,M[b]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:x,enabledAttributes:y,
attributeDivisors:M,object:v,attributes:{},index:null}}function h(){let v=a.newAttributes;for(let x=0,y=v.length;x<y;x++)v[x]=0}function d(v){u(v,0)}function u(v,x){
let y=a.newAttributes,M=a.enabledAttributes,b=a.attributeDivisors;y[v]=1,M[v]===0&&(n.enableVertexAttribArray(v),M[v]=1),b[v]!==x&&(n.vertexAttribDivisor(
v,x),b[v]=x)}function p(){let v=a.newAttributes,x=a.enabledAttributes;for(let y=0,M=x.length;y<M;y++)x[y]!==v[y]&&(n.disableVertexAttribArray(y),x[y]=
0)}function m(v,x,y,M,b,_,S){S===!0?n.vertexAttribIPointer(v,x,y,b,_):n.vertexAttribPointer(v,x,y,M,b,_)}function g(){f(),o=!0,a!==r&&(a=r,s(a.object))}
function f(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:function(v,x,y,M,b){let _=!1,S=(function(T,w,E){let A=E.wireframe===!0,C=i[T.id];
C===void 0&&(C={},i[T.id]=C);let U=C[w.id];U===void 0&&(U={},C[w.id]=U);let V=U[A];return V===void 0&&(V=c(n.createVertexArray()),U[A]=V),V})(M,y,x);a!==
S&&(a=S,s(a.object)),_=(function(T,w,E,A){let C=a.attributes,U=w.attributes,V=0,H=E.getAttributes();for(let G in H)if(H[G].location>=0){let q=C[G],N=U[G];
if(N===void 0&&(G==="instanceMatrix"&&T.instanceMatrix&&(N=T.instanceMatrix),G==="instanceColor"&&T.instanceColor&&(N=T.instanceColor)),q===void 0||q.
attribute!==N||N&&q.data!==N.data)return!0;V++}return a.attributesNum!==V||a.index!==A})(v,M,y,b),_&&(function(T,w,E,A){let C={},U=w.attributes,V=0,H=E.
getAttributes();for(let G in H)if(H[G].location>=0){let q=U[G];q===void 0&&(G==="instanceMatrix"&&T.instanceMatrix&&(q=T.instanceMatrix),G==="instance\
Color"&&T.instanceColor&&(q=T.instanceColor));let N={};N.attribute=q,q&&q.data&&(N.data=q.data),C[G]=N,V++}a.attributes=C,a.attributesNum=V,a.index=A})(
v,M,y,b),b!==null&&e.update(b,n.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,(function(T,w,E,A){h();let C=A.attributes,U=E.getAttributes(),V=w.defaultAttributeValues;
for(let H in U){let G=U[H];if(G.location>=0){let q=C[H];if(q===void 0&&(H==="instanceMatrix"&&T.instanceMatrix&&(q=T.instanceMatrix),H==="instanceColo\
r"&&T.instanceColor&&(q=T.instanceColor)),q!==void 0){let N=q.normalized,Z=q.itemSize,ee=e.get(q);if(ee===void 0)continue;let Q=ee.buffer,j=ee.type,ne=ee.
bytesPerElement,fe=j===n.INT||j===n.UNSIGNED_INT||q.gpuType===Ip;if(q.isInterleavedBufferAttribute){let le=q.data,R=le.stride,P=q.offset;if(le.isInstancedInterleavedBuffer){
for(let z=0;z<G.locationSize;z++)u(G.location+z,le.meshPerAttribute);T.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=le.meshPerAttribute*
le.count)}else for(let z=0;z<G.locationSize;z++)d(G.location+z);n.bindBuffer(n.ARRAY_BUFFER,Q);for(let z=0;z<G.locationSize;z++)m(G.location+z,Z/G.locationSize,
j,N,R*ne,(P+Z/G.locationSize*z)*ne,fe)}else{if(q.isInstancedBufferAttribute){for(let le=0;le<G.locationSize;le++)u(G.location+le,q.meshPerAttribute);T.
isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let le=0;le<G.locationSize;le++)d(G.location+
le);n.bindBuffer(n.ARRAY_BUFFER,Q);for(let le=0;le<G.locationSize;le++)m(G.location+le,Z/G.locationSize,j,N,Z*ne,Z/G.locationSize*le*ne,fe)}}else if(V!==
void 0){let N=V[H];if(N!==void 0)switch(N.length){case 2:n.vertexAttrib2fv(G.location,N);break;case 3:n.vertexAttrib3fv(G.location,N);break;case 4:n.vertexAttrib4fv(
G.location,N);break;default:n.vertexAttrib1fv(G.location,N)}}}}p()})(v,x,y,M),b!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(b).buffer))},reset:g,
resetDefaultState:f,dispose:function(){g();for(let v in i){let x=i[v];for(let y in x){let M=x[y];for(let b in M)l(M[b].object),delete M[b];delete x[y]}
delete i[v]}},releaseStatesOfGeometry:function(v){if(i[v.id]===void 0)return;let x=i[v.id];for(let y in x){let M=x[y];for(let b in M)l(M[b].object),delete M[b];
delete x[y]}delete i[v.id]},releaseStatesOfProgram:function(v){for(let x in i){let y=i[x];if(y[v.id]===void 0)continue;let M=y[v.id];for(let b in M)l(
M[b].object),delete M[b];delete y[v.id]}},initAttributes:h,enableAttribute:d,disableUnusedAttributes:p}}function Ax(n,e,t){let i;function r(a,o,s){s!==
0&&(n.drawArraysInstanced(i,a,o,s),t.update(o,i,s))}this.setMode=function(a){i=a},this.render=function(a,o){n.drawArrays(i,a,o),t.update(o,i,1)},this.
renderInstances=r,this.renderMultiDraw=function(a,o,s){if(s===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,a,0,o,0,s);let l=0;for(let c=0;c<
s;c++)l+=o[c];t.update(l,i,1)},this.renderMultiDrawInstances=function(a,o,s,l){if(s===0)return;let c=e.get("WEBGL_multi_draw");if(c===null)for(let h=0;h<
a.length;h++)r(a[h],o[h],l[h]);else{c.multiDrawArraysInstancedWEBGL(i,a,0,o,0,l,0,s);let h=0;for(let d=0;d<s;d++)h+=o[d]*l[d];t.update(h,i,1)}}}function Ex(n,e,t,i){
let r;function a(u){if(u==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,
n.HIGH_FLOAT).precision>0)return"highp";u="mediump"}return u==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(
n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=t.precision!==void 0?t.precision:"highp",s=a(o);s!==o&&(console.warn("THREE.WebGL\
Renderer:",o,"not supported, using",s,"instead."),o=s);let l=t.logarithmicDepthBuffer===!0,c=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),h=n.
getParameter(n.MAX_TEXTURE_IMAGE_UNITS),d=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS);return{isWebGL2:!0,getMaxAnisotropy:function(){if(r!==void 0)
return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let u=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(u.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else
r=0;return r},getMaxPrecision:a,textureFormatReadable:function(u){return u===Ki||i.convert(u)===n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(u){
let p=u===ta&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(u!==Qi&&i.convert(u)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&
u!==Ji&&!p)},precision:o,logarithmicDepthBuffer:l,reverseDepthBuffer:c,maxTextures:h,maxVertexTextures:d,maxTextureSize:n.getParameter(n.MAX_TEXTURE_SIZE),
maxCubemapSize:n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:n.getParameter(n.MAX_VERTEX_ATTRIBS),maxVertexUniforms:n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),
maxVaryings:n.getParameter(n.MAX_VARYING_VECTORS),maxFragmentUniforms:n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),vertexTextures:d>0,maxSamples:n.getParameter(
n.MAX_SAMPLES)}}function Cx(n){let e=this,t=null,i=0,r=!1,a=!1,o=new gr,s=new Ze,l={value:null,needsUpdate:!1};function c(h,d,u,p){let m=h!==null?h.length:
0,g=null;if(m!==0){if(g=l.value,p!==!0||g===null){let f=u+4*m,v=d.matrixWorldInverse;s.getNormalMatrix(v),(g===null||g.length<f)&&(g=new Float32Array(
f));for(let x=0,y=u;x!==m;++x,y+=4)o.copy(h[x]).applyMatrix4(v,s),o.normal.toArray(g,y),g[y+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=
m,e.numIntersection=0,g}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let u=h.length!==0||d||i!==0||r;return r=d,i=h.
length,u},this.beginShadows=function(){a=!0,c(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(h,d){t=c(h,d,0)},this.setState=function(h,d,u){
let p=h.clippingPlanes,m=h.clipIntersection,g=h.clipShadows,f=n.get(h);if(!r||p===null||p.length===0||a&&!g)a?c(null):(function(){l.value!==t&&(l.value=
t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0})();else{let v=a?0:i,x=4*v,y=f.clippingState||null;l.value=y,y=c(p,d,x,u);for(let M=0;M!==x;++M)
y[M]=t[M];f.clippingState=y,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=v}}}function Rx(n){let e=new WeakMap;function t(r,a){return a===ud?
r.mapping=Uo:a===dd&&(r.mapping=Bo),r}function i(r){let a=r.target;a.removeEventListener("dispose",i);let o=e.get(a);o!==void 0&&(e.delete(a),o.dispose())}
return{get:function(r){if(r&&r.isTexture){let a=r.mapping;if(a===ud||a===dd){if(e.has(r))return t(e.get(r).texture,r.mapping);{let o=r.image;if(o&&o.height>
0){let s=new qd(o.height);return s.fromEquirectangularTexture(n,r),e.set(r,s),r.addEventListener("dispose",i),t(s.texture,r.mapping)}return null}}}return r},
dispose:function(){e=new WeakMap}}}var Wo=class extends $s{constructor(e=-1,t=1,i=1,r=-1,a=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="O\
rthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=a,this.far=o,this.updateProjectionMatrix()}copy(e,t){
return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=
e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,a,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,
offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=
a,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){
let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=i-e,o=i+e,s=r+
t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/
this.zoom;a+=c*this.view.offsetX,o=a+c*this.view.width,s-=h*this.view.offsetY,l=s-h*this.view.height}this.projectionMatrix.makeOrthographic(a,o,s,l,this.
near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.
zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=
this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Km=[.125,.215,.35,.446,.526,.582],Bs=20,Ju=new Wo,$m=new be,Ku=null,$u=0,Qu=0,
ed=!1,Na=(1+Math.sqrt(5))/2,Ao=1/Na,Qm=[new L(-Na,Ao,0),new L(Na,Ao,0),new L(-Ao,0,Na),new L(Ao,0,Na),new L(0,Na,-Ao),new L(0,Na,Ao),new L(-1,1,-1),new L(
1,1,-1),new L(-1,1,1),new L(1,1,1)],jo=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=
[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100){
Ku=this._renderer.getRenderTarget(),$u=this._renderer.getActiveCubeFace(),Qu=this._renderer.getActiveMipmapLevel(),ed=this._renderer.xr.enabled,this._renderer.
xr.enabled=!1,this._setSize(256);let a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(e,i,r,a),t>0&&this._blur(a,0,0,t),this._applyPMREM(
a),this._cleanup(a),a}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){
this._cubemapMaterial===null&&(this._cubemapMaterial=n0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===
null&&(this._equirectMaterial=t0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.
dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,
this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();
for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ku,$u,Qu),this._renderer.xr.enabled=ed,
e.scissorTest=!1,oc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Uo||e.mapping===Bo?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].
image.width):this._setSize(e.image.width/4),Ku=this._renderer.getRenderTarget(),$u=this._renderer.getActiveCubeFace(),Qu=this._renderer.getActiveMipmapLevel(),
ed=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this.
_cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Ei,minFilter:Ei,generateMipmaps:!1,type:ta,format:Ki,
colorSpace:na,depthBuffer:!1},r=e0(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==
t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=e0(e,t,i);let{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this.
_lodPlanes,sigmas:this._sigmas}=(function(o){let s=[],l=[],c=[],h=o,d=o-4+1+Km.length;for(let u=0;u<d;u++){let p=Math.pow(2,h);l.push(p);let m=1/p;u>o-
4?m=Km[u-o+4-1]:u===0&&(m=0),c.push(m);let g=1/(p-2),f=-g,v=1+g,x=[f,f,v,f,v,v,f,f,v,v,f,v],y=6,M=6,b=3,_=2,S=1,T=new Float32Array(b*M*y),w=new Float32Array(
_*M*y),E=new Float32Array(S*M*y);for(let C=0;C<y;C++){let U=C%3*2/3-1,V=C>2?0:-1,H=[U,V,0,U+2/3,V,0,U+2/3,V+1,0,U,V,0,U+2/3,V+1,0,U,V+1,0];T.set(H,b*M*
C),w.set(x,_*M*C);let G=[C,C,C,C,C,C];E.set(G,S*M*C)}let A=new Le;A.setAttribute("position",new ht(T,b)),A.setAttribute("uv",new ht(w,_)),A.setAttribute(
"faceIndex",new ht(E,S)),s.push(A),h>4&&h--}return{lodPlanes:s,sizeLods:l,sigmas:c}})(a)),this._blurMaterial=(function(o,s,l){let c=new Float32Array(Bs),
h=new L(0,1,0);return new dn({name:"SphericalGaussianBlur",defines:{n:Bs,CUBEUV_TEXEL_WIDTH:1/s,CUBEUV_TEXEL_HEIGHT:1/l,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{
envMap:{value:null},samples:{value:1},weights:{value:c},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:Fp(),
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
		`,blending:0,depthTest:!1,depthWrite:!1})})(a,e,t)}return r}_compileMaterial(e){let t=new ye(this._lodPlanes[0],e);this._renderer.compile(t,Ju)}_sceneToCubeUV(e,t,i,r){
let a=new Un(90,1,t,i),o=[1,-1,1,1,1,1],s=[1,1,1,-1,-1,-1],l=this._renderer,c=l.autoClear,h=l.toneMapping;l.getClearColor($m),l.toneMapping=0,l.autoClear=
!1;let d=new We({name:"PMREM.Background",side:1,depthWrite:!1,depthTest:!1}),u=new ye(new ft,d),p=!1,m=e.background;m?m.isColor&&(d.color.copy(m),e.background=
null,p=!0):(d.color.copy($m),p=!0);for(let g=0;g<6;g++){let f=g%3;f===0?(a.up.set(0,o[g],0),a.lookAt(s[g],0,0)):f===1?(a.up.set(0,0,o[g]),a.lookAt(0,s[g],
0)):(a.up.set(0,o[g],0),a.lookAt(0,0,s[g]));let v=this._cubeSize;oc(r,f*v,g>2?v:0,v,v),l.setRenderTarget(r),p&&l.render(u,a),l.render(e,a)}u.geometry.
dispose(),u.material.dispose(),l.toneMapping=h,l.autoClear=c,e.background=m}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===Uo||e.mapping===Bo;
r?(this._cubemapMaterial===null&&(this._cubemapMaterial=n0()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this.
_equirectMaterial===null&&(this._equirectMaterial=t0());let a=r?this._cubemapMaterial:this._equirectMaterial,o=new ye(this._lodPlanes[0],a);a.uniforms.
envMap.value=e;let s=this._cubeSize;oc(t,0,0,3*s,2*s),i.setRenderTarget(t),i.render(o,Ju)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=
!1;let r=this._lodPlanes.length;for(let a=1;a<r;a++){let o=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),s=Qm[(r-a-1)%
Qm.length];this._blur(e,a-1,a,o,s)}t.autoClear=i}_blur(e,t,i,r,a){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,r,"latitudinal",a),this._halfBlur(
o,e,i,i,r,"longitudinal",a)}_halfBlur(e,t,i,r,a,o,s){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("b\
lur direction must be either latitudinal or longitudinal!");let h=new ye(this._lodPlanes[r],c),d=c.uniforms,u=this._sizeLods[i]-1,p=isFinite(a)?Math.PI/
(2*u):2*Math.PI/39,m=a/p,g=isFinite(a)?1+Math.floor(3*m):Bs;g>Bs&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${g} s\
amples when the maximum is set to 20`);let f=[],v=0;for(let M=0;M<Bs;++M){let b=M/m,_=Math.exp(-b*b/2);f.push(_),M===0?v+=_:M<g&&(v+=2*_)}for(let M=0;M<
f.length;M++)f[M]=f[M]/v;d.envMap.value=e.texture,d.samples.value=g,d.weights.value=f,d.latitudinal.value=o==="latitudinal",s&&(d.poleAxis.value=s);let{
_lodMax:x}=this;d.dTheta.value=p,d.mipInt.value=x-i;let y=this._sizeLods[r];oc(t,3*y*(r>x-4?r-x+4:0),4*(this._cubeSize-y),3*y,2*y),l.setRenderTarget(t),
l.render(h,Ju)}};function e0(n,e,t){let i=new ri(n,e,t);return i.texture.mapping=Jc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function oc(n,e,t,i,r){
n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function t0(){return new dn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Fp(),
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
		`,blending:0,depthTest:!1,depthWrite:!1})}function n0(){return new dn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Fp(),
fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Fp(){return`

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
	`}function Px(n){let e=new WeakMap,t=null;function i(r){let a=r.target;a.removeEventListener("dispose",i);let o=e.get(a);o!==void 0&&(e.delete(a),o.dispose())}
return{get:function(r){if(r&&r.isTexture){let a=r.mapping,o=a===ud||a===dd,s=a===Uo||a===Bo;if(o||s){let l=e.get(r),c=l!==void 0?l.texture.pmremVersion:
0;if(r.isRenderTargetTexture&&r.pmremVersion!==c)return t===null&&(t=new jo(n)),l=o?t.fromEquirectangular(r,l):t.fromCubemap(r,l),l.texture.pmremVersion=
r.pmremVersion,e.set(r,l),l.texture;if(l!==void 0)return l.texture;{let h=r.image;return o&&h&&h.height>0||s&&h&&(function(d){let u=0,p=6;for(let m=0;m<
p;m++)d[m]!==void 0&&u++;return u===p})(h)?(t===null&&(t=new jo(n)),l=o?t.fromEquirectangular(r):t.fromCubemap(r),l.texture.pmremVersion=r.pmremVersion,
e.set(r,l),r.addEventListener("dispose",i),l.texture):null}}}return r},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function zx(n){
let e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension(
"MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filt\
er_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compr\
essed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEB\
GL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEB\
GL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_colo\
r_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),
t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&Ws("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function Ix(n,e,t,i){
let r={},a=new WeakMap;function o(l){let c=l.target;c.index!==null&&e.remove(c.index);for(let d in c.attributes)e.remove(c.attributes[d]);for(let d in c.
morphAttributes){let u=c.morphAttributes[d];for(let p=0,m=u.length;p<m;p++)e.remove(u[p])}c.removeEventListener("dispose",o),delete r[c.id];let h=a.get(
c);h&&(e.remove(h),a.delete(c)),i.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,t.memory.geometries--}function s(l){
let c=[],h=l.index,d=l.attributes.position,u=0;if(h!==null){let g=h.array;u=h.version;for(let f=0,v=g.length;f<v;f+=3){let x=g[f+0],y=g[f+1],M=g[f+2];
c.push(x,y,y,M,M,x)}}else{if(d===void 0)return;{let g=d.array;u=d.version;for(let f=0,v=g.length/3-1;f<v;f+=3){let x=f+0,y=f+1,M=f+2;c.push(x,y,y,M,M,
x)}}}let p=new(Z0(c)?Ic:zc)(c,1);p.version=u;let m=a.get(l);m&&e.remove(m),a.set(l,p)}return{get:function(l,c){return r[c.id]===!0||(c.addEventListener(
"dispose",o),r[c.id]=!0,t.memory.geometries++),c},update:function(l){let c=l.attributes;for(let d in c)e.update(c[d],n.ARRAY_BUFFER);let h=l.morphAttributes;
for(let d in h){let u=h[d];for(let p=0,m=u.length;p<m;p++)e.update(u[p],n.ARRAY_BUFFER)}},getWireframeAttribute:function(l){let c=a.get(l);if(c){let h=l.
index;h!==null&&c.version<h.version&&s(l)}else s(l);return a.get(l)}}}function Lx(n,e,t){let i,r,a;function o(s,l,c){c!==0&&(n.drawElementsInstanced(i,
l,r,s*a,c),t.update(l,i,c))}this.setMode=function(s){i=s},this.setIndex=function(s){r=s.type,a=s.bytesPerElement},this.render=function(s,l){n.drawElements(
i,l,r,s*a),t.update(l,i,1)},this.renderInstances=o,this.renderMultiDraw=function(s,l,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(
i,l,0,r,s,0,c);let h=0;for(let d=0;d<c;d++)h+=l[d];t.update(h,i,1)},this.renderMultiDrawInstances=function(s,l,c,h){if(c===0)return;let d=e.get("WEBGL\
_multi_draw");if(d===null)for(let u=0;u<s.length;u++)o(s[u]/a,l[u],h[u]);else{d.multiDrawElementsInstancedWEBGL(i,l,0,r,s,0,h,0,c);let u=0;for(let p=0;p<
c;p++)u+=l[p]*h[p];t.update(u,i,1)}}}function Ox(n){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,
programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,i,r){switch(e.calls++,i){case n.TRIANGLES:
e.triangles+=r*(t/3);break;case n.LINES:e.lines+=r*(t/2);break;case n.LINE_STRIP:e.lines+=r*(t-1);break;case n.LINE_LOOP:e.lines+=r*t;break;case n.POINTS:
e.points+=r*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",i)}}}}function Nx(n,e,t){let i=new WeakMap,r=new wt;return{update:function(a,o,s){
let l=a.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=c!==void 0?c.length:0,d=i.get(o);if(d===
void 0||d.count!==h){let T=function(){_.dispose(),i.delete(o),o.removeEventListener("dispose",T)};d!==void 0&&d.texture.dispose();let u=o.morphAttributes.
position!==void 0,p=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],f=o.morphAttributes.normal||
[],v=o.morphAttributes.color||[],x=0;u===!0&&(x=1),p===!0&&(x=2),m===!0&&(x=3);let y=o.attributes.position.count*x,M=1;y>e.maxTextureSize&&(M=Math.ceil(
y/e.maxTextureSize),y=e.maxTextureSize);let b=new Float32Array(y*M*4*h),_=new Rc(b,y,M,h);_.type=Ji,_.needsUpdate=!0;let S=4*x;for(let w=0;w<h;w++){let E=g[w],
A=f[w],C=v[w],U=y*M*4*w;for(let V=0;V<E.count;V++){let H=V*S;u===!0&&(r.fromBufferAttribute(E,V),b[U+H+0]=r.x,b[U+H+1]=r.y,b[U+H+2]=r.z,b[U+H+3]=0),p===
!0&&(r.fromBufferAttribute(A,V),b[U+H+4]=r.x,b[U+H+5]=r.y,b[U+H+6]=r.z,b[U+H+7]=0),m===!0&&(r.fromBufferAttribute(C,V),b[U+H+8]=r.x,b[U+H+9]=r.y,b[U+H+
10]=r.z,b[U+H+11]=C.itemSize===4?r.w:1)}}d={count:h,texture:_,size:new se(y,M)},i.set(o,d),o.addEventListener("dispose",T)}if(a.isInstancedMesh===!0&&
a.morphTexture!==null)s.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let u=0;for(let m=0;m<l.length;m++)u+=l[m];let p=o.morphTargetsRelative?
1:1-u;s.getUniforms().setValue(n,"morphTargetBaseInfluence",p),s.getUniforms().setValue(n,"morphTargetInfluences",l)}s.getUniforms().setValue(n,"morph\
TargetsTexture",d.texture,t),s.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}}}function Dx(n,e,t,i){let r=new WeakMap;function a(o){let s=o.
target;s.removeEventListener("dispose",a),t.remove(s.instanceMatrix),s.instanceColor!==null&&t.remove(s.instanceColor)}return{update:function(o){let s=i.
render.frame,l=o.geometry,c=e.get(o,l);if(r.get(c)!==s&&(e.update(c),r.set(c,s)),o.isInstancedMesh&&(o.hasEventListener("dispose",a)===!1&&o.addEventListener(
"dispose",a),r.get(o)!==s&&(t.update(o.instanceMatrix,n.ARRAY_BUFFER),o.instanceColor!==null&&t.update(o.instanceColor,n.ARRAY_BUFFER),r.set(o,s))),o.
isSkinnedMesh){let h=o.skeleton;r.get(h)!==s&&(h.update(),r.set(h,s))}return c},dispose:function(){r=new WeakMap}}}var Oc=class extends Vn{constructor(e,t,i,r,a,o,s,l,c,h=1026){
if(h!==Ks&&h!==Go)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Ks&&(i=Fa),i===void 0&&
h===Go&&(i=Fo),super(null,r,a,o,s,l,h,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=s!==void 0?s:ii,this.minFilter=l!==void 0?
l:ii,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){
let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},$0=new Vn,i0=new Oc(1,1),Q0=new Rc,e1=new Wd,t1=new Lc,
r0=[],a0=[],o0=new Float32Array(16),s0=new Float32Array(9),l0=new Float32Array(4);function Zo(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,a=r0[r];
if(a===void 0&&(a=new Float32Array(r),r0[r]=a),e!==0){i.toArray(a,0);for(let o=1,s=0;o!==e;++o)s+=t,n[o].toArray(a,s)}return a}function pn(n,e){if(n.length!==
e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function fn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function $c(n,e){
let t=a0[e];t===void 0&&(t=new Int32Array(e),a0[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Ux(n,e){let t=this.cache;t[0]!==
e&&(n.uniform1f(this.addr,e),t[0]=e)}function Bx(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2f(this.addr,e.x,e.y),t[0]=e.
x,t[1]=e.y);else{if(pn(t,e))return;n.uniform2fv(this.addr,e),fn(t,e)}}function Fx(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===
e.z||(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(n.uniform3f(this.addr,e.
r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(pn(t,e))return;n.uniform3fv(this.addr,e),fn(t,e)}}function Gx(n,e){let t=this.cache;if(e.x!==void 0)t[0]===
e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;n.uniform4fv(
this.addr,e),fn(t,e)}}function kx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(pn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),fn(t,e)}else{
if(pn(t,i))return;l0.set(i),n.uniformMatrix2fv(this.addr,!1,l0),fn(t,i)}}function Vx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(pn(t,e))return;
n.uniformMatrix3fv(this.addr,!1,e),fn(t,e)}else{if(pn(t,i))return;s0.set(i),n.uniformMatrix3fv(this.addr,!1,s0),fn(t,i)}}function Hx(n,e){let t=this.cache,
i=e.elements;if(i===void 0){if(pn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),fn(t,e)}else{if(pn(t,i))return;o0.set(i),n.uniformMatrix4fv(this.addr,
!1,o0),fn(t,i)}}function Xx(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Wx(n,e){let t=this.cache;if(e.x!==void 0)t[0]===
e.x&&t[1]===e.y||(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;n.uniform2iv(this.addr,e),fn(t,e)}}function jx(n,e){let t=this.
cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(pn(t,e))return;n.uniform3iv(
this.addr,e),fn(t,e)}}function qx(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4i(this.addr,e.x,e.y,
e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;n.uniform4iv(this.addr,e),fn(t,e)}}function Zx(n,e){let t=this.cache;t[0]!==e&&(n.
uniform1ui(this.addr,e),t[0]=e)}function Yx(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=
e.y);else{if(pn(t,e))return;n.uniform2uiv(this.addr,e),fn(t,e)}}function Jx(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||
(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(pn(t,e))return;n.uniform3uiv(this.addr,e),fn(t,e)}}function Kx(n,e){let t=this.
cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{
if(pn(t,e))return;n.uniform4uiv(this.addr,e),fn(t,e)}}function $x(n,e,t){let i=this.cache,r=t.allocateTextureUnit(),a;i[0]!==r&&(n.uniform1i(this.addr,
r),i[0]=r),this.type===n.SAMPLER_2D_SHADOW?(i0.compareFunction=515,a=i0):a=$0,t.setTexture2D(e||a,r)}function Qx(n,e,t){let i=this.cache,r=t.allocateTextureUnit();
i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||e1,r)}function ey(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(
this.addr,r),i[0]=r),t.setTextureCube(e||t1,r)}function ty(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=
r),t.setTexture2DArray(e||Q0,r)}function ny(n,e){n.uniform1fv(this.addr,e)}function iy(n,e){let t=Zo(e,this.size,2);n.uniform2fv(this.addr,t)}function ry(n,e){
let t=Zo(e,this.size,3);n.uniform3fv(this.addr,t)}function ay(n,e){let t=Zo(e,this.size,4);n.uniform4fv(this.addr,t)}function oy(n,e){let t=Zo(e,this.
size,4);n.uniformMatrix2fv(this.addr,!1,t)}function sy(n,e){let t=Zo(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function ly(n,e){let t=Zo(e,this.
size,16);n.uniformMatrix4fv(this.addr,!1,t)}function cy(n,e){n.uniform1iv(this.addr,e)}function hy(n,e){n.uniform2iv(this.addr,e)}function uy(n,e){n.uniform3iv(
this.addr,e)}function dy(n,e){n.uniform4iv(this.addr,e)}function py(n,e){n.uniform1uiv(this.addr,e)}function fy(n,e){n.uniform2uiv(this.addr,e)}function my(n,e){
n.uniform3uiv(this.addr,e)}function gy(n,e){n.uniform4uiv(this.addr,e)}function vy(n,e,t){let i=this.cache,r=e.length,a=$c(t,r);pn(i,a)||(n.uniform1iv(
this.addr,a),fn(i,a));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||$0,a[o])}function xy(n,e,t){let i=this.cache,r=e.length,a=$c(t,r);pn(i,a)||(n.uniform1iv(
this.addr,a),fn(i,a));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||e1,a[o])}function yy(n,e,t){let i=this.cache,r=e.length,a=$c(t,r);pn(i,a)||(n.uniform1iv(
this.addr,a),fn(i,a));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||t1,a[o])}function My(n,e,t){let i=this.cache,r=e.length,a=$c(t,r);pn(i,a)||(n.uniform1iv(
this.addr,a),fn(i,a));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||Q0,a[o])}var Zd=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.
type=t.type,this.setValue=(function(r){switch(r){case 5126:return Ux;case 35664:return Bx;case 35665:return Fx;case 35666:return Gx;case 35674:return kx;case 35675:
return Vx;case 35676:return Hx;case 5124:case 35670:return Xx;case 35667:case 35671:return Wx;case 35668:case 35672:return jx;case 35669:case 35673:return qx;case 5125:
return Zx;case 36294:return Yx;case 36295:return Jx;case 36296:return Kx;case 35678:case 36198:case 36298:case 36306:case 35682:return $x;case 35679:case 36299:case 36307:
return Qx;case 35680:case 36300:case 36308:case 36293:return ey;case 36289:case 36303:case 36311:case 36292:return ty}})(t.type)}},Yd=class{constructor(e,t,i){
this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(r){switch(r){case 5126:return ny;case 35664:return iy;case 35665:
return ry;case 35666:return ay;case 35674:return oy;case 35675:return sy;case 35676:return ly;case 5124:case 35670:return cy;case 35667:case 35671:return hy;case 35668:case 35672:
return uy;case 35669:case 35673:return dy;case 5125:return py;case 36294:return fy;case 36295:return my;case 36296:return gy;case 35678:case 36198:case 36298:case 36306:case 35682:
return vy;case 35679:case 36299:case 36307:return xy;case 35680:case 36300:case 36308:case 36293:return yy;case 36289:case 36303:case 36311:case 36292:
return My}})(t.type)}},Jd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let a=0,o=r.length;a!==o;++a){let s=r[a];
s.setValue(e,t[s.id],i)}}},td=/(\w+)(\])?(\[|\.)?/g;function c0(n,e){n.seq.push(e),n.map[e.id]=e}function _y(n,e,t){let i=n.name,r=i.length;for(td.lastIndex=
0;;){let a=td.exec(i),o=td.lastIndex,s=a[1],l=a[2]==="]",c=a[3];if(l&&(s|=0),c===void 0||c==="["&&o+2===r){c0(t,c===void 0?new Zd(s,n,e):new Yd(s,n,e));
break}{let h=t.map[s];h===void 0&&(h=new Jd(s),c0(t,h)),t=h}}}var Do=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);
for(let r=0;r<i;++r){let a=e.getActiveUniform(t,r);_y(a,e.getUniformLocation(t,a.name),this)}}setValue(e,t,i,r){let a=this.map[t];a!==void 0&&a.setValue(
e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let a=0,o=t.length;a!==o;++a){let s=t[a],l=i[s.id];l.
needsUpdate!==!1&&s.setValue(e,l.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,a=e.length;r!==a;++r){let o=e[r];o.id in t&&i.push(o)}return i}};
function h0(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var by=0,u0=new Ze;function d0(n,e,t){let i=n.getShaderParameter(
e,n.COMPILE_STATUS),r=n.getShaderInfoLog(e).trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+
`

`+r+`

`+(function(s,l){let c=s.split(`
`),h=[],d=Math.max(l-6,0),u=Math.min(l+6,c.length);for(let p=d;p<u;p++){let m=p+1;h.push(`${m===l?">":" "} ${m}: ${c[p]}`)}return h.join(`
`)})(n.getShaderSource(e),o)}return r}function Sy(n,e){let t=(function(i){mt._getMatrix(u0,mt.workingColorSpace,i);let r=`mat3( ${u0.elements.map((a=>a.
toFixed(4)))} )`;switch(mt.getTransfer(i)){case Kc:return[r,"LinearTransferOETF"];case Rt:return[r,"sRGBTransferOETF"];default:return console.warn("TH\
REE.WebGLProgram: Unsupported color space: ",i),[r,"LinearTransferOETF"]}})(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}\
, value.a ) );`,"}"].join(`
`)}function Ty(n,e){let t;switch(e){case 1:t="Linear";break;case 2:t="Reinhard";break;case 3:t="Cineon";break;case 4:t="ACESFilmic";break;case 6:t="Ag\
X";break;case 7:t="Neutral";break;case 5:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec\
3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var sc=new L;function wy(){return mt.getLuminanceCoefficients(sc),["float luminance( cons\
t in vec3 rgb ) {",`	const vec3 weights = vec3( ${sc.x.toFixed(4)}, ${sc.y.toFixed(4)}, ${sc.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(
`
`)}function Fs(n){return n!==""}function p0(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,
e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(
/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,
e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).
replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function f0(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,
e.numClippingPlanes-e.numClipIntersection)}var Ay=/^[ \t]*#include +<([\w\d./]+)>/gm;function Kd(n){return n.replace(Ay,Cy)}var Ey=new Map;function Cy(n,e){
let t=nt[e];if(t===void 0){let i=Ey.get(e);if(i===void 0)throw new Error("Can not resolve #include <"+e+">");t=nt[i],console.warn('THREE.WebGLRenderer\
: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i)}return Kd(t)}var Ry=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;
function m0(n){return n.replace(Ry,Py)}function Py(n,e,t,i){let r="";for(let a=parseInt(e);a<parseInt(t);a++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").
replace(/UNROLLED_LOOP_INDEX/g,a);return r}function g0(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function zy(n,e,t,i){let r=n.getContext(),a=t.defines,o=t.vertexShader,s=t.fragmentShader,l=(function(A){let C="SHADOWMAP_TY\
PE_BASIC";return A.shadowMapType===1?C="SHADOWMAP_TYPE_PCF":A.shadowMapType===2?C="SHADOWMAP_TYPE_PCF_SOFT":A.shadowMapType===3&&(C="SHADOWMAP_TYPE_VS\
M"),C})(t),c=(function(A){let C="ENVMAP_TYPE_CUBE";if(A.envMap)switch(A.envMapMode){case Uo:case Bo:C="ENVMAP_TYPE_CUBE";break;case Jc:C="ENVMAP_TYPE_\
CUBE_UV"}return C})(t),h=(function(A){let C="ENVMAP_MODE_REFLECTION";return A.envMap&&A.envMapMode===Bo&&(C="ENVMAP_MODE_REFRACTION"),C})(t),d=(function(A){
let C="ENVMAP_BLENDING_NONE";if(A.envMap)switch(A.combine){case 0:C="ENVMAP_BLENDING_MULTIPLY";break;case 1:C="ENVMAP_BLENDING_MIX";break;case 2:C="EN\
VMAP_BLENDING_ADD"}return C})(t),u=(function(A){let C=A.envMapCubeUVHeight;if(C===null)return null;let U=Math.log2(C)-2,V=1/C;return{texelWidth:1/(3*Math.
max(Math.pow(2,U),112)),texelHeight:V,maxMip:U}})(t),p=(function(A){return[A.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : requi\
re":"",A.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Fs).join(`
`)})(t),m=(function(A){let C=[];for(let U in A){let V=A[U];V!==!1&&C.push("#define "+U+" "+V)}return C.join(`
`)})(a),g=r.createProgram(),f,v,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Fs).join(`
`),f.length>0&&(f+=`
`),v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Fs).join(`
`),v.length>0&&(v+=`
`)):(f=[g0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?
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
`].filter(Fs).join(`
`),v=[g0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#defin\
e FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVM\
AP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TE\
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
flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMU\
LTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?
"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"",
"uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==0?"#define TONE_MAPPING":"",t.toneMapping!==0?
nt.tonemapping_pars_fragment:"",t.toneMapping!==0?Ty("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",nt.
colorspace_pars_fragment,Sy("linearToOutputTexel",t.outputColorSpace),wy(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Fs).join(`
`)),o=Kd(o),o=p0(o,t),o=f0(o,t),s=Kd(s),s=p0(s,t),s=f0(s,t),o=m0(o),s=m0(s),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,f=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,v=["#define varying in",t.glslVersion===Pm?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Pm?"":"#define gl_FragColor pc_f\
ragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#defin\
e texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGra\
d","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let y=x+f+o,M=x+v+s,b=h0(r,r.VERTEX_SHADER,y),_=h0(r,r.FRAGMENT_SHADER,M);function S(A){if(n.debug.checkShaderErrors){let C=r.getProgramInfoLog(g).
trim(),U=r.getShaderInfoLog(b).trim(),V=r.getShaderInfoLog(_).trim(),H=!0,G=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(H=!1,typeof n.debug.onShaderError==
"function")n.debug.onShaderError(r,g,b,_);else{let q=d0(r,b,"vertex"),N=d0(r,_,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+
" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+C+`
`+q+`
`+N)}else C!==""?console.warn("THREE.WebGLProgram: Program Info Log:",C):U!==""&&V!==""||(G=!1);G&&(A.diagnostics={runnable:H,programLog:C,vertexShader:{
log:U,prefix:f},fragmentShader:{log:V,prefix:v}})}r.deleteShader(b),r.deleteShader(_),T=new Do(r,g),w=(function(C,U){let V={},H=C.getProgramParameter(
U,C.ACTIVE_ATTRIBUTES);for(let G=0;G<H;G++){let q=C.getActiveAttrib(U,G),N=q.name,Z=1;q.type===C.FLOAT_MAT2&&(Z=2),q.type===C.FLOAT_MAT3&&(Z=3),q.type===
C.FLOAT_MAT4&&(Z=4),V[N]={type:q.type,location:C.getAttribLocation(U,N),locationSize:Z}}return V})(r,g)}let T,w;r.attachShader(g,b),r.attachShader(g,_),
t.index0AttributeName!==void 0?r.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(
g),this.getUniforms=function(){return T===void 0&&S(this),T},this.getAttributes=function(){return w===void 0&&S(this),w};let E=t.rendererExtensionParallelShaderCompile===
!1;return this.isReady=function(){return E===!1&&(E=r.getProgramParameter(g,37297)),E},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(
g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=by++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=b,
this.fragmentShader=_,this}var Iy=0,$d=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,
r=this._getShaderStage(t),a=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(a)===!1&&
(o.add(a),a.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);
return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(
e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===
void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Qd(e),t.set(e,i)),i}},Qd=class{constructor(e){
this.id=Iy++,this.code=e,this.usedTimes=0}};function Ly(n,e,t,i,r,a,o){let s=new Pc,l=new $d,c=new Set,h=[],d=r.logarithmicDepthBuffer,u=r.vertexTextures,
p=r.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"\
lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",
LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(f){return c.
add(f),f===0?"uv":`uv${f}`}return{getParameters:function(f,v,x,y,M){let b=y.fog,_=M.geometry,S=f.isMeshStandardMaterial?y.environment:null,T=(f.isMeshStandardMaterial?
t:e).get(f.envMap||S),w=T&&T.mapping===Jc?T.image.height:null,E=m[f.type];f.precision!==null&&(p=r.getMaxPrecision(f.precision),p!==f.precision&&console.
warn("THREE.WebGLProgram.getParameters:",f.precision,"not supported, using",p,"instead."));let A=_.morphAttributes.position||_.morphAttributes.normal||
_.morphAttributes.color,C=A!==void 0?A.length:0,U,V,H,G,q=0;if(_.morphAttributes.position!==void 0&&(q=1),_.morphAttributes.normal!==void 0&&(q=2),_.morphAttributes.
color!==void 0&&(q=3),E){let Ln=Zi[E];U=Ln.vertexShader,V=Ln.fragmentShader}else U=f.vertexShader,V=f.fragmentShader,l.update(f),H=l.getVertexShaderID(
f),G=l.getFragmentShaderID(f);let N=n.getRenderTarget(),Z=n.state.buffers.depth.getReversed(),ee=M.isInstancedMesh===!0,Q=M.isBatchedMesh===!0,j=!!f.map,
ne=!!f.matcap,fe=!!T,le=!!f.aoMap,R=!!f.lightMap,P=!!f.bumpMap,z=!!f.normalMap,O=!!f.displacementMap,D=!!f.emissiveMap,k=!!f.metalnessMap,I=!!f.roughnessMap,
X=f.anisotropy>0,J=f.clearcoat>0,he=f.dispersion>0,Y=f.iridescence>0,ue=f.sheen>0,ce=f.transmission>0,de=X&&!!f.anisotropyMap,Pe=J&&!!f.clearcoatMap,Ce=J&&
!!f.clearcoatNormalMap,Ue=J&&!!f.clearcoatRoughnessMap,ke=Y&&!!f.iridescenceMap,lt=Y&&!!f.iridescenceThicknessMap,rt=ue&&!!f.sheenColorMap,me=ue&&!!f.
sheenRoughnessMap,ze=!!f.specularMap,Xe=!!f.specularColorMap,Qe=!!f.specularIntensityMap,Ae=ce&&!!f.transmissionMap,Ge=ce&&!!f.thicknessMap,Me=!!f.gradientMap,
nn=!!f.alphaMap,Tt=f.alphaTest>0,Ke=!!f.alphaHash,rn=!!f.extensions,bn=0;f.toneMapped&&(N!==null&&N.isXRRenderTarget!==!0||(bn=n.toneMapping));let K={
shaderID:E,shaderType:f.type,shaderName:f.name,vertexShader:U,fragmentShader:V,defines:f.defines,customVertexShaderID:H,customFragmentShaderID:G,isRawShaderMaterial:f.
isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:p,batching:Q,batchingColor:Q&&M._colorsTexture!==null,instancing:ee,instancingColor:ee&&M.
instanceColor!==null,instancingMorph:ee&&M.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:N===null?n.outputColorSpace:N.isXRRenderTarget===
!0?N.texture.colorSpace:na,alphaToCoverage:!!f.alphaToCoverage,map:j,matcap:ne,envMap:fe,envMapMode:fe&&T.mapping,envMapCubeUVHeight:w,aoMap:le,lightMap:R,
bumpMap:P,normalMap:z,displacementMap:u&&O,emissiveMap:D,normalMapObjectSpace:z&&f.normalMapType===1,normalMapTangentSpace:z&&f.normalMapType===0,metalnessMap:k,
roughnessMap:I,anisotropy:X,anisotropyMap:de,clearcoat:J,clearcoatMap:Pe,clearcoatNormalMap:Ce,clearcoatRoughnessMap:Ue,dispersion:he,iridescence:Y,iridescenceMap:ke,
iridescenceThicknessMap:lt,sheen:ue,sheenColorMap:rt,sheenRoughnessMap:me,specularMap:ze,specularColorMap:Xe,specularIntensityMap:Qe,transmission:ce,transmissionMap:Ae,
thicknessMap:Ge,gradientMap:Me,opaque:f.transparent===!1&&f.blending===1&&f.alphaToCoverage===!1,alphaMap:nn,alphaTest:Tt,alphaHash:Ke,combine:f.combine,
mapUv:j&&g(f.map.channel),aoMapUv:le&&g(f.aoMap.channel),lightMapUv:R&&g(f.lightMap.channel),bumpMapUv:P&&g(f.bumpMap.channel),normalMapUv:z&&g(f.normalMap.
channel),displacementMapUv:O&&g(f.displacementMap.channel),emissiveMapUv:D&&g(f.emissiveMap.channel),metalnessMapUv:k&&g(f.metalnessMap.channel),roughnessMapUv:I&&
g(f.roughnessMap.channel),anisotropyMapUv:de&&g(f.anisotropyMap.channel),clearcoatMapUv:Pe&&g(f.clearcoatMap.channel),clearcoatNormalMapUv:Ce&&g(f.clearcoatNormalMap.
channel),clearcoatRoughnessMapUv:Ue&&g(f.clearcoatRoughnessMap.channel),iridescenceMapUv:ke&&g(f.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&
g(f.iridescenceThicknessMap.channel),sheenColorMapUv:rt&&g(f.sheenColorMap.channel),sheenRoughnessMapUv:me&&g(f.sheenRoughnessMap.channel),specularMapUv:ze&&
g(f.specularMap.channel),specularColorMapUv:Xe&&g(f.specularColorMap.channel),specularIntensityMapUv:Qe&&g(f.specularIntensityMap.channel),transmissionMapUv:Ae&&
g(f.transmissionMap.channel),thicknessMapUv:Ge&&g(f.thicknessMap.channel),alphaMapUv:nn&&g(f.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&
(z||X),vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:M.isPoints===!0&&
!!_.attributes.uv&&(j||nn),fog:!!b,useFog:f.fog===!0,fogExp2:!!b&&b.isFogExp2,flatShading:f.flatShading===!0,sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:d,
reverseDepthBuffer:Z,skinning:M.isSkinnedMesh===!0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.
morphAttributes.color!==void 0,morphTargetsCount:C,morphTextureStride:q,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.
spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.
length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,
numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:f.dithering,shadowMapEnabled:n.shadowMap.
enabled&&x.length>0,shadowMapType:n.shadowMap.type,toneMapping:bn,decodeVideoTexture:j&&f.map.isVideoTexture===!0&&mt.getTransfer(f.map.colorSpace)===
Rt,decodeVideoTextureEmissive:D&&f.emissiveMap.isVideoTexture===!0&&mt.getTransfer(f.emissiveMap.colorSpace)===Rt,premultipliedAlpha:f.premultipliedAlpha,
doubleSided:f.side===2,flipSided:f.side===1,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,
extensionClipCullDistance:rn&&f.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(rn&&f.extensions.multiDraw===!0||
Q)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};
return K.vertexUv1s=c.has(1),K.vertexUv2s=c.has(2),K.vertexUv3s=c.has(3),c.clear(),K},getProgramCacheKey:function(f){let v=[];if(f.shaderID?v.push(f.shaderID):
(v.push(f.customVertexShaderID),v.push(f.customFragmentShaderID)),f.defines!==void 0)for(let x in f.defines)v.push(x),v.push(f.defines[x]);return f.isRawShaderMaterial===
!1&&((function(x,y){x.push(y.precision),x.push(y.outputColorSpace),x.push(y.envMapMode),x.push(y.envMapCubeUVHeight),x.push(y.mapUv),x.push(y.alphaMapUv),
x.push(y.lightMapUv),x.push(y.aoMapUv),x.push(y.bumpMapUv),x.push(y.normalMapUv),x.push(y.displacementMapUv),x.push(y.emissiveMapUv),x.push(y.metalnessMapUv),
x.push(y.roughnessMapUv),x.push(y.anisotropyMapUv),x.push(y.clearcoatMapUv),x.push(y.clearcoatNormalMapUv),x.push(y.clearcoatRoughnessMapUv),x.push(y.
iridescenceMapUv),x.push(y.iridescenceThicknessMapUv),x.push(y.sheenColorMapUv),x.push(y.sheenRoughnessMapUv),x.push(y.specularMapUv),x.push(y.specularColorMapUv),
x.push(y.specularIntensityMapUv),x.push(y.transmissionMapUv),x.push(y.thicknessMapUv),x.push(y.combine),x.push(y.fogExp2),x.push(y.sizeAttenuation),x.
push(y.morphTargetsCount),x.push(y.morphAttributeCount),x.push(y.numDirLights),x.push(y.numPointLights),x.push(y.numSpotLights),x.push(y.numSpotLightMaps),
x.push(y.numHemiLights),x.push(y.numRectAreaLights),x.push(y.numDirLightShadows),x.push(y.numPointLightShadows),x.push(y.numSpotLightShadows),x.push(y.
numSpotLightShadowsWithMaps),x.push(y.numLightProbes),x.push(y.shadowMapType),x.push(y.toneMapping),x.push(y.numClippingPlanes),x.push(y.numClipIntersection),
x.push(y.depthPacking)})(v,f),(function(x,y){s.disableAll(),y.supportsVertexTextures&&s.enable(0),y.instancing&&s.enable(1),y.instancingColor&&s.enable(
2),y.instancingMorph&&s.enable(3),y.matcap&&s.enable(4),y.envMap&&s.enable(5),y.normalMapObjectSpace&&s.enable(6),y.normalMapTangentSpace&&s.enable(7),
y.clearcoat&&s.enable(8),y.iridescence&&s.enable(9),y.alphaTest&&s.enable(10),y.vertexColors&&s.enable(11),y.vertexAlphas&&s.enable(12),y.vertexUv1s&&
s.enable(13),y.vertexUv2s&&s.enable(14),y.vertexUv3s&&s.enable(15),y.vertexTangents&&s.enable(16),y.anisotropy&&s.enable(17),y.alphaHash&&s.enable(18),
y.batching&&s.enable(19),y.dispersion&&s.enable(20),y.batchingColor&&s.enable(21),x.push(s.mask),s.disableAll(),y.fog&&s.enable(0),y.useFog&&s.enable(
1),y.flatShading&&s.enable(2),y.logarithmicDepthBuffer&&s.enable(3),y.reverseDepthBuffer&&s.enable(4),y.skinning&&s.enable(5),y.morphTargets&&s.enable(
6),y.morphNormals&&s.enable(7),y.morphColors&&s.enable(8),y.premultipliedAlpha&&s.enable(9),y.shadowMapEnabled&&s.enable(10),y.doubleSided&&s.enable(11),
y.flipSided&&s.enable(12),y.useDepthPacking&&s.enable(13),y.dithering&&s.enable(14),y.transmission&&s.enable(15),y.sheen&&s.enable(16),y.opaque&&s.enable(
17),y.pointsUvs&&s.enable(18),y.decodeVideoTexture&&s.enable(19),y.decodeVideoTextureEmissive&&s.enable(20),y.alphaToCoverage&&s.enable(21),x.push(s.mask)})(
v,f),v.push(n.outputColorSpace)),v.push(f.customProgramCacheKey),v.join()},getUniforms:function(f){let v=m[f.type],x;if(v){let y=Zi[v];x=yx.clone(y.uniforms)}else
x=f.uniforms;return x},acquireProgram:function(f,v){let x;for(let y=0,M=h.length;y<M;y++){let b=h[y];if(b.cacheKey===v){x=b,++x.usedTimes;break}}return x===
void 0&&(x=new zy(n,v,f,a),h.push(x)),x},releaseProgram:function(f){if(--f.usedTimes==0){let v=h.indexOf(f);h[v]=h[h.length-1],h.pop(),f.destroy()}},releaseShaderCache:function(f){
l.remove(f)},programs:h,dispose:function(){l.dispose()}}}function Oy(){let n=new WeakMap;return{has:function(e){return n.has(e)},get:function(e){let t=n.
get(e);return t===void 0&&(t={},n.set(e,t)),t},remove:function(e){n.delete(e)},update:function(e,t,i){n.get(e)[t]=i},dispose:function(){n=new WeakMap}}}
function Ny(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==
e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function v0(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.
renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function x0(){let n=[],e=0,t=[],i=[],r=[];function a(o,s,l,c,h,d){
let u=n[e];return u===void 0?(u={id:o.id,object:o,geometry:s,material:l,groupOrder:c,renderOrder:o.renderOrder,z:h,group:d},n[e]=u):(u.id=o.id,u.object=
o,u.geometry=s,u.material=l,u.groupOrder=c,u.renderOrder=o.renderOrder,u.z=h,u.group=d),e++,u}return{opaque:t,transmissive:i,transparent:r,init:function(){
e=0,t.length=0,i.length=0,r.length=0},push:function(o,s,l,c,h,d){let u=a(o,s,l,c,h,d);l.transmission>0?i.push(u):l.transparent===!0?r.push(u):t.push(u)},
unshift:function(o,s,l,c,h,d){let u=a(o,s,l,c,h,d);l.transmission>0?i.unshift(u):l.transparent===!0?r.unshift(u):t.unshift(u)},finish:function(){for(let o=e,
s=n.length;o<s;o++){let l=n[o];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}},sort:function(o,s){t.length>
1&&t.sort(o||Ny),i.length>1&&i.sort(s||v0),r.length>1&&r.sort(s||v0)}}}function Dy(){let n=new WeakMap;return{get:function(e,t){let i=n.get(e),r;return i===
void 0?(r=new x0,n.set(e,[r])):t>=i.length?(r=new x0,i.push(r)):r=i[t],r},dispose:function(){n=new WeakMap}}}function Uy(){let n={};return{get:function(e){
if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new be};break;case"SpotLight":t={position:new L,
direction:new L,color:new be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new be,distance:0,decay:0};break;case"\
HemisphereLight":t={direction:new L,skyColor:new be,groundColor:new be};break;case"RectAreaLight":t={color:new be,position:new L,halfWidth:new L,halfHeight:new L}}
return n[e.id]=t,t}}}var By=0;function Fy(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Gy(n){let e=new Uy,t=(function(){
let s={};return{get:function(l){if(s[l.id]!==void 0)return s[l.id];let c;switch(l.type){case"DirectionalLight":case"SpotLight":c={shadowIntensity:1,shadowBias:0,
shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"PointLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se,
shadowCameraNear:1,shadowCameraFar:1e3}}return s[l.id]=c,c}}})(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,
hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],
directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],
rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};
for(let s=0;s<9;s++)i.probe.push(new L);let r=new L,a=new Re,o=new Re;return{setup:function(s){let l=0,c=0,h=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,
0);let d=0,u=0,p=0,m=0,g=0,f=0,v=0,x=0,y=0,M=0,b=0;s.sort(Fy);for(let S=0,T=s.length;S<T;S++){let w=s[S],E=w.color,A=w.intensity,C=w.distance,U=w.shadow&&
w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)l+=E.r*A,c+=E.g*A,h+=E.b*A;else if(w.isLightProbe){for(let V=0;V<9;V++)i.probe[V].addScaledVector(
w.sh.coefficients[V],A);b++}else if(w.isDirectionalLight){let V=e.get(w);if(V.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let H=w.shadow,
G=t.get(w);G.shadowIntensity=H.intensity,G.shadowBias=H.bias,G.shadowNormalBias=H.normalBias,G.shadowRadius=H.radius,G.shadowMapSize=H.mapSize,i.directionalShadow[d]=
G,i.directionalShadowMap[d]=U,i.directionalShadowMatrix[d]=w.shadow.matrix,f++}i.directional[d]=V,d++}else if(w.isSpotLight){let V=e.get(w);V.position.
setFromMatrixPosition(w.matrixWorld),V.color.copy(E).multiplyScalar(A),V.distance=C,V.coneCos=Math.cos(w.angle),V.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),
V.decay=w.decay,i.spot[p]=V;let H=w.shadow;if(w.map&&(i.spotLightMap[y]=w.map,y++,H.updateMatrices(w),w.castShadow&&M++),i.spotLightMatrix[p]=H.matrix,
w.castShadow){let G=t.get(w);G.shadowIntensity=H.intensity,G.shadowBias=H.bias,G.shadowNormalBias=H.normalBias,G.shadowRadius=H.radius,G.shadowMapSize=
H.mapSize,i.spotShadow[p]=G,i.spotShadowMap[p]=U,x++}p++}else if(w.isRectAreaLight){let V=e.get(w);V.color.copy(E).multiplyScalar(A),V.halfWidth.set(.5*
w.width,0,0),V.halfHeight.set(0,.5*w.height,0),i.rectArea[m]=V,m++}else if(w.isPointLight){let V=e.get(w);if(V.color.copy(w.color).multiplyScalar(w.intensity),
V.distance=w.distance,V.decay=w.decay,w.castShadow){let H=w.shadow,G=t.get(w);G.shadowIntensity=H.intensity,G.shadowBias=H.bias,G.shadowNormalBias=H.normalBias,
G.shadowRadius=H.radius,G.shadowMapSize=H.mapSize,G.shadowCameraNear=H.camera.near,G.shadowCameraFar=H.camera.far,i.pointShadow[u]=G,i.pointShadowMap[u]=
U,i.pointShadowMatrix[u]=w.shadow.matrix,v++}i.point[u]=V,u++}else if(w.isHemisphereLight){let V=e.get(w);V.skyColor.copy(w.color).multiplyScalar(A),V.
groundColor.copy(w.groundColor).multiplyScalar(A),i.hemi[g]=V,g++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ee.LTC_FLOAT_1,i.rectAreaLTC2=
Ee.LTC_FLOAT_2):(i.rectAreaLTC1=Ee.LTC_HALF_1,i.rectAreaLTC2=Ee.LTC_HALF_2)),i.ambient[0]=l,i.ambient[1]=c,i.ambient[2]=h;let _=i.hash;_.directionalLength===
d&&_.pointLength===u&&_.spotLength===p&&_.rectAreaLength===m&&_.hemiLength===g&&_.numDirectionalShadows===f&&_.numPointShadows===v&&_.numSpotShadows===
x&&_.numSpotMaps===y&&_.numLightProbes===b||(i.directional.length=d,i.spot.length=p,i.rectArea.length=m,i.point.length=u,i.hemi.length=g,i.directionalShadow.
length=f,i.directionalShadowMap.length=f,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.
length=f,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=x+y-M,i.spotLightMap.length=y,i.numSpotLightShadowsWithMaps=M,i.numLightProbes=b,_.directionalLength=
d,_.pointLength=u,_.spotLength=p,_.rectAreaLength=m,_.hemiLength=g,_.numDirectionalShadows=f,_.numPointShadows=v,_.numSpotShadows=x,_.numSpotMaps=y,_.
numLightProbes=b,i.version=By++)},setupView:function(s,l){let c=0,h=0,d=0,u=0,p=0,m=l.matrixWorldInverse;for(let g=0,f=s.length;g<f;g++){let v=s[g];if(v.
isDirectionalLight){let x=i.directional[c];x.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),x.direction.
sub(r),x.direction.transformDirection(m),c++}else if(v.isSpotLight){let x=i.spot[d];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(
m),x.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(m),
d++}else if(v.isRectAreaLight){let x=i.rectArea[u];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(m),o.identity(),a.copy(v.matrixWorld),
a.premultiply(m),o.extractRotation(a),x.halfWidth.set(.5*v.width,0,0),x.halfHeight.set(0,.5*v.height,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(
o),u++}else if(v.isPointLight){let x=i.point[h];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(m),h++}else if(v.isHemisphereLight){
let x=i.hemi[p];x.direction.setFromMatrixPosition(v.matrixWorld),x.direction.transformDirection(m),p++}}},state:i}}function y0(n){let e=new Gy(n),t=[],
i=[],r={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:function(a){r.camera=a,t.length=0,i.length=0},state:r,
setupLights:function(){e.setup(t)},setupLightsView:function(a){e.setupView(t,a)},pushLight:function(a){t.push(a)},pushShadow:function(a){i.push(a)}}}function ky(n){
let e=new WeakMap;return{get:function(t,i=0){let r=e.get(t),a;return r===void 0?(a=new y0(n),e.set(t,[a])):i>=r.length?(a=new y0(n),r.push(a)):a=r[i],
a},dispose:function(){e=new WeakMap}}}var ep=class extends $r{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=
!0,this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,
this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.
displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.
wireframeLinewidth=e.wireframeLinewidth,this}},tp=class extends $r{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=
!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.
copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=
e.displacementBias,this}};function Vy(n,e,t){let i=new Xo,r=new se,a=new se,o=new wt,s=new ep({depthPacking:3201}),l=new tp,c={},h=t.maxTextureSize,d={
[A2]:1,[E2]:0,[bt]:2},u=new dn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new se},radius:{value:4}},vertexShader:`v\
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
}`}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let m=new Le;m.setAttribute("position",new ht(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new ye(
m,u),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let v=this.type;function x(_,S){let T=e.update(g);u.defines.VSM_SAMPLES!==
_.blurSamples&&(u.defines.VSM_SAMPLES=_.blurSamples,p.defines.VSM_SAMPLES=_.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),_.mapPass===null&&(_.mapPass=
new ri(r.x,r.y)),u.uniforms.shadow_pass.value=_.map.texture,u.uniforms.resolution.value=_.mapSize,u.uniforms.radius.value=_.radius,n.setRenderTarget(_.
mapPass),n.clear(),n.renderBufferDirect(S,null,T,u,g,null),p.uniforms.shadow_pass.value=_.mapPass.texture,p.uniforms.resolution.value=_.mapSize,p.uniforms.
radius.value=_.radius,n.setRenderTarget(_.map),n.clear(),n.renderBufferDirect(S,null,T,p,g,null)}function y(_,S,T,w){let E=null,A=T.isPointLight===!0?
_.customDistanceMaterial:_.customDepthMaterial;if(A!==void 0)E=A;else if(E=T.isPointLight===!0?l:s,n.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(
S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0){let C=E.uuid,
U=S.uuid,V=c[C];V===void 0&&(V={},c[C]=V);let H=V[U];H===void 0&&(H=E.clone(),V[U]=H,S.addEventListener("dispose",b)),E=H}return E.visible=S.visible,E.
wireframe=S.wireframe,E.side=w===3?S.shadowSide!==null?S.shadowSide:S.side:S.shadowSide!==null?S.shadowSide:d[S.side],E.alphaMap=S.alphaMap,E.alphaTest=
S.alphaTest,E.map=S.map,E.clipShadows=S.clipShadows,E.clippingPlanes=S.clippingPlanes,E.clipIntersection=S.clipIntersection,E.displacementMap=S.displacementMap,
E.displacementScale=S.displacementScale,E.displacementBias=S.displacementBias,E.wireframeLinewidth=S.wireframeLinewidth,E.linewidth=S.linewidth,T.isPointLight===
!0&&E.isMeshDistanceMaterial===!0&&(n.properties.get(E).light=T),E}function M(_,S,T,w,E){if(_.visible===!1)return;if(_.layers.test(S.layers)&&(_.isMesh||
_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&E===3)&&(!_.frustumCulled||i.intersectsObject(_))){_.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,
_.matrixWorld);let C=e.update(_),U=_.material;if(Array.isArray(U)){let V=C.groups;for(let H=0,G=V.length;H<G;H++){let q=V[H],N=U[q.materialIndex];if(N&&
N.visible){let Z=y(_,N,w,E);_.onBeforeShadow(n,_,S,T,C,Z,q),n.renderBufferDirect(T,null,C,Z,_,q),_.onAfterShadow(n,_,S,T,C,Z,q)}}}else if(U.visible){let V=y(
_,U,w,E);_.onBeforeShadow(n,_,S,T,C,V,null),n.renderBufferDirect(T,null,C,V,_,null),_.onAfterShadow(n,_,S,T,C,V,null)}}let A=_.children;for(let C=0,U=A.
length;C<U;C++)M(A[C],S,T,w,E)}function b(_){_.target.removeEventListener("dispose",b);for(let S in c){let T=c[S],w=_.target.uuid;w in T&&(T[w].dispose(),
delete T[w])}}this.render=function(_,S,T){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||_.length===0)return;let w=n.getRenderTarget(),E=n.
getActiveCubeFace(),A=n.getActiveMipmapLevel(),C=n.state;C.setBlending(0),C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(
!1);let U=v!==3&&this.type===3,V=v===3&&this.type!==3;for(let H=0,G=_.length;H<G;H++){let q=_[H],N=q.shadow;if(N===void 0){console.warn("THREE.WebGLSh\
adowMap:",q,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;r.copy(N.mapSize);let Z=N.getFrameExtents();if(r.multiply(Z),
a.copy(N.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(a.x=Math.floor(h/Z.x),r.x=a.x*Z.x,N.mapSize.x=a.x),r.y>h&&(a.y=Math.floor(h/Z.y),r.y=a.y*Z.y,N.mapSize.y=a.
y)),N.map===null||U===!0||V===!0){let Q=this.type!==3?{minFilter:ii,magFilter:ii}:{};N.map!==null&&N.map.dispose(),N.map=new ri(r.x,r.y,Q),N.map.texture.
name=q.name+".shadowMap",N.camera.updateProjectionMatrix()}n.setRenderTarget(N.map),n.clear();let ee=N.getViewportCount();for(let Q=0;Q<ee;Q++){let j=N.
getViewport(Q);o.set(a.x*j.x,a.y*j.y,a.x*j.z,a.y*j.w),C.viewport(o),N.updateMatrices(q,Q),i=N.getFrustum(),M(S,T,N.camera,q,this.type)}N.isPointLightShadow!==
!0&&this.type===3&&x(N,T),N.needsUpdate=!1}v=this.type,f.needsUpdate=!1,n.setRenderTarget(w,E,A)}}var Hy={[H2]:1,[W2]:6,[q2]:7,[j2]:5,[X2]:0,[zp]:2,[Y2]:4,
[Z2]:3};function Xy(n,e){let t=new function(){let I=!1,X=new wt,J=null,he=new wt(0,0,0,0);return{setMask:function(Y){J===Y||I||(n.colorMask(Y,Y,Y,Y),J=
Y)},setLocked:function(Y){I=Y},setClear:function(Y,ue,ce,de,Pe){Pe===!0&&(Y*=de,ue*=de,ce*=de),X.set(Y,ue,ce,de),he.equals(X)===!1&&(n.clearColor(Y,ue,
ce,de),he.copy(X))},reset:function(){I=!1,J=null,he.set(-1,0,0,0)}}},i=new function(){let I=!1,X=!1,J=null,he=null,Y=null;return{setReversed:function(ue){
if(X!==ue){let ce=e.get("EXT_clip_control");X?ce.clipControlEXT(ce.LOWER_LEFT_EXT,ce.ZERO_TO_ONE_EXT):ce.clipControlEXT(ce.LOWER_LEFT_EXT,ce.NEGATIVE_ONE_TO_ONE_EXT);
let de=Y;Y=null,this.setClear(de)}X=ue},getReversed:function(){return X},setTest:function(ue){ue?fe(n.DEPTH_TEST):le(n.DEPTH_TEST)},setMask:function(ue){
J===ue||I||(n.depthMask(ue),J=ue)},setFunc:function(ue){if(X&&(ue=Hy[ue]),he!==ue){switch(ue){case 0:n.depthFunc(n.NEVER);break;case 1:n.depthFunc(n.ALWAYS);
break;case 2:n.depthFunc(n.LESS);break;case 3:default:n.depthFunc(n.LEQUAL);break;case 4:n.depthFunc(n.EQUAL);break;case 5:n.depthFunc(n.GEQUAL);break;case 6:
n.depthFunc(n.GREATER);break;case 7:n.depthFunc(n.NOTEQUAL)}he=ue}},setLocked:function(ue){I=ue},setClear:function(ue){Y!==ue&&(X&&(ue=1-ue),n.clearDepth(
ue),Y=ue)},reset:function(){I=!1,J=null,he=null,Y=null,X=!1}}},r=new function(){let I=!1,X=null,J=null,he=null,Y=null,ue=null,ce=null,de=null,Pe=null;
return{setTest:function(Ce){I||(Ce?fe(n.STENCIL_TEST):le(n.STENCIL_TEST))},setMask:function(Ce){X===Ce||I||(n.stencilMask(Ce),X=Ce)},setFunc:function(Ce,Ue,ke){
J===Ce&&he===Ue&&Y===ke||(n.stencilFunc(Ce,Ue,ke),J=Ce,he=Ue,Y=ke)},setOp:function(Ce,Ue,ke){ue===Ce&&ce===Ue&&de===ke||(n.stencilOp(Ce,Ue,ke),ue=Ce,ce=
Ue,de=ke)},setLocked:function(Ce){I=Ce},setClear:function(Ce){Pe!==Ce&&(n.clearStencil(Ce),Pe=Ce)},reset:function(){I=!1,X=null,J=null,he=null,Y=null,
ue=null,ce=null,de=null,Pe=null}}},a=new WeakMap,o=new WeakMap,s={},l={},c=new WeakMap,h=[],d=null,u=!1,p=null,m=null,g=null,f=null,v=null,x=null,y=null,
M=new be(0,0,0),b=0,_=!1,S=null,T=null,w=null,E=null,A=null,C=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,V=0,H=n.getParameter(n.VERSION);
H.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(H)[1]),U=V>=1):H.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),U=V>=
2);let G=null,q={},N=n.getParameter(n.SCISSOR_BOX),Z=n.getParameter(n.VIEWPORT),ee=new wt().fromArray(N),Q=new wt().fromArray(Z);function j(I,X,J,he){
let Y=new Uint8Array(4),ue=n.createTexture();n.bindTexture(I,ue),n.texParameteri(I,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(I,n.TEXTURE_MAG_FILTER,
n.NEAREST);for(let ce=0;ce<J;ce++)I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY?n.texImage3D(X,0,n.RGBA,1,1,he,0,n.RGBA,n.UNSIGNED_BYTE,Y):n.texImage2D(X+ce,
0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Y);return ue}let ne={};function fe(I){s[I]!==!0&&(n.enable(I),s[I]=!0)}function le(I){s[I]!==!1&&(n.disable(I),s[I]=
!1)}ne[n.TEXTURE_2D]=j(n.TEXTURE_2D,n.TEXTURE_2D,1),ne[n.TEXTURE_CUBE_MAP]=j(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ne[n.TEXTURE_2D_ARRAY]=
j(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ne[n.TEXTURE_3D]=j(n.TEXTURE_3D,n.TEXTURE_3D,1,1),t.setClear(0,0,0,1),i.setClear(1),r.setClear(0),fe(n.DEPTH_TEST),
i.setFunc(3),O(!1),D(1),fe(n.CULL_FACE),z(0);let R={[Da]:n.FUNC_ADD,[C2]:n.FUNC_SUBTRACT,[R2]:n.FUNC_REVERSE_SUBTRACT};R[103]=n.MIN,R[104]=n.MAX;let P={
[P2]:n.ZERO,[z2]:n.ONE,[I2]:n.SRC_COLOR,[cd]:n.SRC_ALPHA,[B2]:n.SRC_ALPHA_SATURATE,[D2]:n.DST_COLOR,[O2]:n.DST_ALPHA,[L2]:n.ONE_MINUS_SRC_COLOR,[hd]:n.
ONE_MINUS_SRC_ALPHA,[U2]:n.ONE_MINUS_DST_COLOR,[N2]:n.ONE_MINUS_DST_ALPHA,[F2]:n.CONSTANT_COLOR,[G2]:n.ONE_MINUS_CONSTANT_COLOR,[k2]:n.CONSTANT_ALPHA,
[V2]:n.ONE_MINUS_CONSTANT_ALPHA};function z(I,X,J,he,Y,ue,ce,de,Pe,Ce){if(I!==0){if(u===!1&&(fe(n.BLEND),u=!0),I===5)Y=Y||X,ue=ue||J,ce=ce||he,X===m&&
Y===v||(n.blendEquationSeparate(R[X],R[Y]),m=X,v=Y),J===g&&he===f&&ue===x&&ce===y||(n.blendFuncSeparate(P[J],P[he],P[ue],P[ce]),g=J,f=he,x=ue,y=ce),de.
equals(M)!==!1&&Pe===b||(n.blendColor(de.r,de.g,de.b,Pe),M.copy(de),b=Pe),p=I,_=!1;else if(I!==p||Ce!==_){if(m===Da&&v===Da||(n.blendEquation(n.FUNC_ADD),
m=Da,v=Da),Ce)switch(I){case 1:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case 2:n.blendFunc(n.ONE,n.ONE);break;case 3:
n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case 4:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.
error("THREE.WebGLState: Invalid blending: ",I)}else switch(I){case 1:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);
break;case 2:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case 3:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case 4:n.blendFunc(n.ZERO,
n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",I)}g=null,f=null,x=null,y=null,M.set(0,0,0),b=0,p=I,_=Ce}}else u===!0&&
(le(n.BLEND),u=!1)}function O(I){S!==I&&(I?n.frontFace(n.CW):n.frontFace(n.CCW),S=I)}function D(I){I!==0?(fe(n.CULL_FACE),I!==T&&(I===1?n.cullFace(n.BACK):
I===2?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):le(n.CULL_FACE),T=I}function k(I,X,J){I?(fe(n.POLYGON_OFFSET_FILL),E===X&&A===J||(n.polygonOffset(
X,J),E=X,A=J)):le(n.POLYGON_OFFSET_FILL)}return{buffers:{color:t,depth:i,stencil:r},enable:fe,disable:le,bindFramebuffer:function(I,X){return l[I]!==X&&
(n.bindFramebuffer(I,X),l[I]=X,I===n.DRAW_FRAMEBUFFER&&(l[n.FRAMEBUFFER]=X),I===n.FRAMEBUFFER&&(l[n.DRAW_FRAMEBUFFER]=X),!0)},drawBuffers:function(I,X){
let J=h,he=!1;if(I){J=c.get(X),J===void 0&&(J=[],c.set(X,J));let Y=I.textures;if(J.length!==Y.length||J[0]!==n.COLOR_ATTACHMENT0){for(let ue=0,ce=Y.length;ue<
ce;ue++)J[ue]=n.COLOR_ATTACHMENT0+ue;J.length=Y.length,he=!0}}else J[0]!==n.BACK&&(J[0]=n.BACK,he=!0);he&&n.drawBuffers(J)},useProgram:function(I){return d!==
I&&(n.useProgram(I),d=I,!0)},setBlending:z,setMaterial:function(I,X){I.side===2?le(n.CULL_FACE):fe(n.CULL_FACE);let J=I.side===1;X&&(J=!J),O(J),I.blending===
1&&I.transparent===!1?z(0):z(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,
I.premultipliedAlpha),i.setFunc(I.depthFunc),i.setTest(I.depthTest),i.setMask(I.depthWrite),t.setMask(I.colorWrite);let he=I.stencilWrite;r.setTest(he),
he&&(r.setMask(I.stencilWriteMask),r.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),r.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),k(I.polygonOffset,
I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?fe(n.SAMPLE_ALPHA_TO_COVERAGE):le(n.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:O,setCullFace:D,
setLineWidth:function(I){I!==w&&(U&&n.lineWidth(I),w=I)},setPolygonOffset:k,setScissorTest:function(I){I?fe(n.SCISSOR_TEST):le(n.SCISSOR_TEST)},activeTexture:function(I){
I===void 0&&(I=n.TEXTURE0+C-1),G!==I&&(n.activeTexture(I),G=I)},bindTexture:function(I,X,J){J===void 0&&(J=G===null?n.TEXTURE0+C-1:G);let he=q[J];he===
void 0&&(he={type:void 0,texture:void 0},q[J]=he),he.type===I&&he.texture===X||(G!==J&&(n.activeTexture(J),G=J),n.bindTexture(I,X||ne[I]),he.type=I,he.
texture=X)},unbindTexture:function(){let I=q[G];I!==void 0&&I.type!==void 0&&(n.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)},compressedTexImage2D:function(){
try{n.compressedTexImage2D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}},compressedTexImage3D:function(){try{n.compressedTexImage3D.
apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}},texImage2D:function(){try{n.texImage2D.apply(n,arguments)}catch(I){console.error("T\
HREE.WebGLState:",I)}},texImage3D:function(){try{n.texImage3D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}},updateUBOMapping:function(I,X){
let J=o.get(X);J===void 0&&(J=new WeakMap,o.set(X,J));let he=J.get(I);he===void 0&&(he=n.getUniformBlockIndex(X,I.name),J.set(I,he))},uniformBlockBinding:function(I,X){
let J=o.get(X).get(I);a.get(X)!==J&&(n.uniformBlockBinding(X,J,I.__bindingPointIndex),a.set(X,J))},texStorage2D:function(){try{n.texStorage2D.apply(n,
arguments)}catch(I){console.error("THREE.WebGLState:",I)}},texStorage3D:function(){try{n.texStorage3D.apply(n,arguments)}catch(I){console.error("THREE\
.WebGLState:",I)}},texSubImage2D:function(){try{n.texSubImage2D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}},texSubImage3D:function(){
try{n.texSubImage3D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}},compressedTexSubImage2D:function(){try{n.compressedTexSubImage2D.
apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}},compressedTexSubImage3D:function(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(I){
console.error("THREE.WebGLState:",I)}},scissor:function(I){ee.equals(I)===!1&&(n.scissor(I.x,I.y,I.z,I.w),ee.copy(I))},viewport:function(I){Q.equals(I)===
!1&&(n.viewport(I.x,I.y,I.z,I.w),Q.copy(I))},reset:function(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),
n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(
n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),i.setReversed(!1),
n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),
n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.
bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,
n.canvas.height),s={},G=null,q={},l={},c=new WeakMap,h=[],d=null,u=!1,p=null,m=null,g=null,f=null,v=null,x=null,y=null,M=new be(0,0,0),b=0,_=!1,S=null,
T=null,w=null,E=null,A=null,ee.set(0,0,n.canvas.width,n.canvas.height),Q.set(0,0,n.canvas.width,n.canvas.height),t.reset(),i.reset(),r.reset()}}}function M0(n,e,t,i){
let r=(function(a){switch(a){case Qi:case D0:return{byteLength:1,components:1};case Js:case U0:case ta:return{byteLength:2,components:1};case Lp:case Op:
return{byteLength:2,components:4};case Fa:case Ip:case Ji:return{byteLength:4,components:1};case B0:return{byteLength:4,components:3}}throw new Error(
`Unknown texture type ${a}.`)})(i);switch(t){case F0:case k0:return n*e;case V0:return n*e*2;case Np:case Dp:return n*e/r.components*r.byteLength;case H0:case Up:
return n*e*2/r.components*r.byteLength;case G0:return n*e*3/r.components*r.byteLength;case Ki:case Bp:return n*e*4/r.components*r.byteLength;case yc:case Mc:
return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case _c:case bc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case md:case vd:return Math.max(n,16)*
Math.max(e,8)/4;case fd:case gd:return Math.max(n,8)*Math.max(e,8)/2;case xd:case yd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Md:case _d:
return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case bd:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Sd:return Math.floor((n+4)/5)*Math.floor(
(e+4)/5)*16;case Td:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case wd:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Ad:return Math.floor(
(n+7)/8)*Math.floor((e+4)/5)*16;case Ed:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Cd:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Rd:
return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Pd:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case zd:return Math.floor((n+9)/10)*Math.
floor((e+7)/8)*16;case Id:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Ld:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Od:return Math.
floor((n+11)/12)*Math.floor((e+11)/12)*16;case Sc:case Nd:case Dd:return Math.ceil(n/4)*Math.ceil(e/4)*16;case X0:case Ud:return Math.ceil(n/4)*Math.ceil(
e/4)*8;case Bd:case Fd:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Wy(n,e,t,i,r,a,o){let s=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator<"\
u"&&/OculusBrowser/g.test(navigator.userAgent),c=new se,h=new WeakMap,d,u=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).
getContext("2d")!==null}catch{}function m(R,P){return p?new OffscreenCanvas(R,P):Ec("canvas")}function g(R,P,z){let O=1,D=le(R);if((D.width>z||D.height>
z)&&(O=z/Math.max(D.width,D.height)),O<1){if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||
typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let k=Math.floor(O*D.width),I=Math.floor(O*D.height);
d===void 0&&(d=m(k,I));let X=P?m(k,I):d;return X.width=k,X.height=I,X.getContext("2d").drawImage(R,0,0,k,I),console.warn("THREE.WebGLRenderer: Texture\
 has been resized from ("+D.width+"x"+D.height+") to ("+k+"x"+I+")."),X}return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is t\
oo big ("+D.width+"x"+D.height+")."),R}return R}function f(R){return R.generateMipmaps}function v(R){n.generateMipmap(R)}function x(R){return R.isWebGLCubeRenderTarget?
n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(R,P,z,O,D=!1){
if(R!==null){if(n[R]!==void 0)return n[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let k=P;if(P===
n.RED&&(z===n.FLOAT&&(k=n.R32F),z===n.HALF_FLOAT&&(k=n.R16F),z===n.UNSIGNED_BYTE&&(k=n.R8)),P===n.RED_INTEGER&&(z===n.UNSIGNED_BYTE&&(k=n.R8UI),z===n.
UNSIGNED_SHORT&&(k=n.R16UI),z===n.UNSIGNED_INT&&(k=n.R32UI),z===n.BYTE&&(k=n.R8I),z===n.SHORT&&(k=n.R16I),z===n.INT&&(k=n.R32I)),P===n.RG&&(z===n.FLOAT&&
(k=n.RG32F),z===n.HALF_FLOAT&&(k=n.RG16F),z===n.UNSIGNED_BYTE&&(k=n.RG8)),P===n.RG_INTEGER&&(z===n.UNSIGNED_BYTE&&(k=n.RG8UI),z===n.UNSIGNED_SHORT&&(k=
n.RG16UI),z===n.UNSIGNED_INT&&(k=n.RG32UI),z===n.BYTE&&(k=n.RG8I),z===n.SHORT&&(k=n.RG16I),z===n.INT&&(k=n.RG32I)),P===n.RGB_INTEGER&&(z===n.UNSIGNED_BYTE&&
(k=n.RGB8UI),z===n.UNSIGNED_SHORT&&(k=n.RGB16UI),z===n.UNSIGNED_INT&&(k=n.RGB32UI),z===n.BYTE&&(k=n.RGB8I),z===n.SHORT&&(k=n.RGB16I),z===n.INT&&(k=n.RGB32I)),
P===n.RGBA_INTEGER&&(z===n.UNSIGNED_BYTE&&(k=n.RGBA8UI),z===n.UNSIGNED_SHORT&&(k=n.RGBA16UI),z===n.UNSIGNED_INT&&(k=n.RGBA32UI),z===n.BYTE&&(k=n.RGBA8I),
z===n.SHORT&&(k=n.RGBA16I),z===n.INT&&(k=n.RGBA32I)),P===n.RGB&&z===n.UNSIGNED_INT_5_9_9_9_REV&&(k=n.RGB9_E5),P===n.RGBA){let I=D?Kc:mt.getTransfer(O);
z===n.FLOAT&&(k=n.RGBA32F),z===n.HALF_FLOAT&&(k=n.RGBA16F),z===n.UNSIGNED_BYTE&&(k=I===Rt?n.SRGB8_ALPHA8:n.RGBA8),z===n.UNSIGNED_SHORT_4_4_4_4&&(k=n.RGBA4),
z===n.UNSIGNED_SHORT_5_5_5_1&&(k=n.RGB5_A1)}return k!==n.R16F&&k!==n.R32F&&k!==n.RG16F&&k!==n.RG32F&&k!==n.RGBA16F&&k!==n.RGBA32F||e.get("EXT_color_bu\
ffer_float"),k}function M(R,P){let z;return R?P===null||P===Fa||P===Fo?z=n.DEPTH24_STENCIL8:P===Ji?z=n.DEPTH32F_STENCIL8:P===Js&&(z=n.DEPTH24_STENCIL8,
console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):P===null||P===Fa||P===Fo?z=n.DEPTH_COMPONENT24:
P===Ji?z=n.DEPTH_COMPONENT32F:P===Js&&(z=n.DEPTH_COMPONENT16),z}function b(R,P){return f(R)===!0||R.isFramebufferTexture&&R.minFilter!==ii&&R.minFilter!==
Ei?Math.log2(Math.max(P.width,P.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?P.mipmaps.
length:1}function _(R){let P=R.target;P.removeEventListener("dispose",_),(function(z){let O=i.get(z);if(O.__webglInit===void 0)return;let D=z.source,k=u.
get(D);if(k){let I=k[O.__cacheKey];I.usedTimes--,I.usedTimes===0&&T(z),Object.keys(k).length===0&&u.delete(D)}i.remove(z)})(P),P.isVideoTexture&&h.delete(
P)}function S(R){let P=R.target;P.removeEventListener("dispose",S),(function(z){let O=i.get(z);if(z.depthTexture&&(z.depthTexture.dispose(),i.remove(z.
depthTexture)),z.isWebGLCubeRenderTarget)for(let k=0;k<6;k++){if(Array.isArray(O.__webglFramebuffer[k]))for(let I=0;I<O.__webglFramebuffer[k].length;I++)
n.deleteFramebuffer(O.__webglFramebuffer[k][I]);else n.deleteFramebuffer(O.__webglFramebuffer[k]);O.__webglDepthbuffer&&n.deleteRenderbuffer(O.__webglDepthbuffer[k])}else{
if(Array.isArray(O.__webglFramebuffer))for(let k=0;k<O.__webglFramebuffer.length;k++)n.deleteFramebuffer(O.__webglFramebuffer[k]);else n.deleteFramebuffer(
O.__webglFramebuffer);if(O.__webglDepthbuffer&&n.deleteRenderbuffer(O.__webglDepthbuffer),O.__webglMultisampledFramebuffer&&n.deleteFramebuffer(O.__webglMultisampledFramebuffer),
O.__webglColorRenderbuffer)for(let k=0;k<O.__webglColorRenderbuffer.length;k++)O.__webglColorRenderbuffer[k]&&n.deleteRenderbuffer(O.__webglColorRenderbuffer[k]);
O.__webglDepthRenderbuffer&&n.deleteRenderbuffer(O.__webglDepthRenderbuffer)}let D=z.textures;for(let k=0,I=D.length;k<I;k++){let X=i.get(D[k]);X.__webglTexture&&
(n.deleteTexture(X.__webglTexture),o.memory.textures--),i.remove(D[k])}i.remove(z)})(P)}function T(R){let P=i.get(R);n.deleteTexture(P.__webglTexture);
let z=R.source;delete u.get(z)[P.__cacheKey],o.memory.textures--}let w=0;function E(R,P){let z=i.get(R);if(R.isVideoTexture&&(function(O){let D=o.render.
frame;h.get(O)!==D&&(h.set(O,D),O.update())})(R),R.isRenderTargetTexture===!1&&R.version>0&&z.__version!==R.version){let O=R.image;if(O===null)console.
warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(O.complete!==!1)return void G(z,R,P);console.warn("THREE.WebGL\
Renderer: Texture marked for update but image is incomplete")}}t.bindTexture(n.TEXTURE_2D,z.__webglTexture,n.TEXTURE0+P)}let A={[Jr]:n.REPEAT,[Ys]:n.CLAMP_TO_EDGE,
[pd]:n.MIRRORED_REPEAT},C={[ii]:n.NEAREST,[J2]:n.NEAREST_MIPMAP_NEAREST,[kl]:n.NEAREST_MIPMAP_LINEAR,[Ei]:n.LINEAR,[Eu]:n.LINEAR_MIPMAP_NEAREST,[Lo]:n.
LINEAR_MIPMAP_LINEAR},U={[K2]:n.NEVER,[rx]:n.ALWAYS,[$2]:n.LESS,[ex]:n.LEQUAL,[Q2]:n.EQUAL,[ix]:n.GEQUAL,[tx]:n.GREATER,[nx]:n.NOTEQUAL};function V(R,P){
if(P.type!==Ji||e.has("OES_texture_float_linear")!==!1||P.magFilter!==Ei&&P.magFilter!==Eu&&P.magFilter!==kl&&P.magFilter!==Lo&&P.minFilter!==Ei&&P.minFilter!==
Eu&&P.minFilter!==kl&&P.minFilter!==Lo||console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_fl\
oat_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,A[P.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,A[P.wrapT]),R!==n.TEXTURE_3D&&
R!==n.TEXTURE_2D_ARRAY||n.texParameteri(R,n.TEXTURE_WRAP_R,A[P.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,C[P.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,
C[P.minFilter]),P.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,U[P.compareFunction])),
e.has("EXT_texture_filter_anisotropic")===!0){if(P.magFilter===ii||P.minFilter!==kl&&P.minFilter!==Lo||P.type===Ji&&e.has("OES_texture_float_linear")===
!1)return;if(P.anisotropy>1||i.get(P).__currentAnisotropy){let z=e.get("EXT_texture_filter_anisotropic");n.texParameterf(R,z.TEXTURE_MAX_ANISOTROPY_EXT,
Math.min(P.anisotropy,r.getMaxAnisotropy())),i.get(P).__currentAnisotropy=P.anisotropy}}}function H(R,P){let z=!1;R.__webglInit===void 0&&(R.__webglInit=
!0,P.addEventListener("dispose",_));let O=P.source,D=u.get(O);D===void 0&&(D={},u.set(O,D));let k=(function(I){let X=[];return X.push(I.wrapS),X.push(
I.wrapT),X.push(I.wrapR||0),X.push(I.magFilter),X.push(I.minFilter),X.push(I.anisotropy),X.push(I.internalFormat),X.push(I.format),X.push(I.type),X.push(
I.generateMipmaps),X.push(I.premultiplyAlpha),X.push(I.flipY),X.push(I.unpackAlignment),X.push(I.colorSpace),X.join()})(P);if(k!==R.__cacheKey){D[k]===
void 0&&(D[k]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,z=!0),D[k].usedTimes++;let I=D[R.__cacheKey];I!==void 0&&(D[R.__cacheKey].usedTimes--,
I.usedTimes===0&&T(P)),R.__cacheKey=k,R.__webglTexture=D[k].texture}return z}function G(R,P,z){let O=n.TEXTURE_2D;(P.isDataArrayTexture||P.isCompressedArrayTexture)&&
(O=n.TEXTURE_2D_ARRAY),P.isData3DTexture&&(O=n.TEXTURE_3D);let D=H(R,P),k=P.source;t.bindTexture(O,R.__webglTexture,n.TEXTURE0+z);let I=i.get(k);if(k.
version!==I.__version||D===!0){t.activeTexture(n.TEXTURE0+z);let X=mt.getPrimaries(mt.workingColorSpace),J=P.colorSpace===Io?null:mt.getPrimaries(P.colorSpace),
he=P.colorSpace===Io||X===J?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,P.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,
P.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,P.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,he);let Y=g(P.image,!1,r.maxTextureSize);
Y=fe(P,Y);let ue=a.convert(P.format,P.colorSpace),ce=a.convert(P.type),de,Pe=y(P.internalFormat,ue,ce,P.colorSpace,P.isVideoTexture);V(O,P);let Ce=P.mipmaps,
Ue=P.isVideoTexture!==!0,ke=I.__version===void 0||D===!0,lt=k.dataReady,rt=b(P,Y);if(P.isDepthTexture)Pe=M(P.format===Go,P.type),ke&&(Ue?t.texStorage2D(
n.TEXTURE_2D,1,Pe,Y.width,Y.height):t.texImage2D(n.TEXTURE_2D,0,Pe,Y.width,Y.height,0,ue,ce,null));else if(P.isDataTexture)if(Ce.length>0){Ue&&ke&&t.texStorage2D(
n.TEXTURE_2D,rt,Pe,Ce[0].width,Ce[0].height);for(let me=0,ze=Ce.length;me<ze;me++)de=Ce[me],Ue?lt&&t.texSubImage2D(n.TEXTURE_2D,me,0,0,de.width,de.height,
ue,ce,de.data):t.texImage2D(n.TEXTURE_2D,me,Pe,de.width,de.height,0,ue,ce,de.data);P.generateMipmaps=!1}else Ue?(ke&&t.texStorage2D(n.TEXTURE_2D,rt,Pe,
Y.width,Y.height),lt&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Y.width,Y.height,ue,ce,Y.data)):t.texImage2D(n.TEXTURE_2D,0,Pe,Y.width,Y.height,0,ue,ce,Y.data);else if(P.
isCompressedTexture)if(P.isCompressedArrayTexture){Ue&&ke&&t.texStorage3D(n.TEXTURE_2D_ARRAY,rt,Pe,Ce[0].width,Ce[0].height,Y.depth);for(let me=0,ze=Ce.
length;me<ze;me++)if(de=Ce[me],P.format!==Ki)if(ue!==null)if(Ue){if(lt)if(P.layerUpdates.size>0){let Xe=M0(de.width,de.height,P.format,P.type);for(let Qe of P.
layerUpdates){let Ae=de.data.subarray(Qe*Xe/de.data.BYTES_PER_ELEMENT,(Qe+1)*Xe/de.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,
me,0,0,Qe,de.width,de.height,1,ue,Ae)}P.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,me,0,0,0,de.width,de.height,Y.depth,ue,de.
data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,me,Pe,de.width,de.height,Y.depth,0,de.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt t\
o load unsupported compressed texture format in .uploadTexture()");else Ue?lt&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,me,0,0,0,de.width,de.height,Y.depth,
ue,ce,de.data):t.texImage3D(n.TEXTURE_2D_ARRAY,me,Pe,de.width,de.height,Y.depth,0,ue,ce,de.data)}else{Ue&&ke&&t.texStorage2D(n.TEXTURE_2D,rt,Pe,Ce[0].
width,Ce[0].height);for(let me=0,ze=Ce.length;me<ze;me++)de=Ce[me],P.format!==Ki?ue!==null?Ue?lt&&t.compressedTexSubImage2D(n.TEXTURE_2D,me,0,0,de.width,
de.height,ue,de.data):t.compressedTexImage2D(n.TEXTURE_2D,me,Pe,de.width,de.height,0,de.data):console.warn("THREE.WebGLRenderer: Attempt to load unsup\
ported compressed texture format in .uploadTexture()"):Ue?lt&&t.texSubImage2D(n.TEXTURE_2D,me,0,0,de.width,de.height,ue,ce,de.data):t.texImage2D(n.TEXTURE_2D,
me,Pe,de.width,de.height,0,ue,ce,de.data)}else if(P.isDataArrayTexture)if(Ue){if(ke&&t.texStorage3D(n.TEXTURE_2D_ARRAY,rt,Pe,Y.width,Y.height,Y.depth),
lt)if(P.layerUpdates.size>0){let me=M0(Y.width,Y.height,P.format,P.type);for(let ze of P.layerUpdates){let Xe=Y.data.subarray(ze*me/Y.data.BYTES_PER_ELEMENT,
(ze+1)*me/Y.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ze,Y.width,Y.height,1,ue,ce,Xe)}P.clearLayerUpdates()}else t.texSubImage3D(
n.TEXTURE_2D_ARRAY,0,0,0,0,Y.width,Y.height,Y.depth,ue,ce,Y.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Pe,Y.width,Y.height,Y.depth,0,ue,ce,Y.data);else if(P.
isData3DTexture)Ue?(ke&&t.texStorage3D(n.TEXTURE_3D,rt,Pe,Y.width,Y.height,Y.depth),lt&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Y.width,Y.height,Y.depth,
ue,ce,Y.data)):t.texImage3D(n.TEXTURE_3D,0,Pe,Y.width,Y.height,Y.depth,0,ue,ce,Y.data);else if(P.isFramebufferTexture){if(ke)if(Ue)t.texStorage2D(n.TEXTURE_2D,
rt,Pe,Y.width,Y.height);else{let me=Y.width,ze=Y.height;for(let Xe=0;Xe<rt;Xe++)t.texImage2D(n.TEXTURE_2D,Xe,Pe,me,ze,0,ue,ce,null),me>>=1,ze>>=1}}else if(Ce.
length>0){if(Ue&&ke){let me=le(Ce[0]);t.texStorage2D(n.TEXTURE_2D,rt,Pe,me.width,me.height)}for(let me=0,ze=Ce.length;me<ze;me++)de=Ce[me],Ue?lt&&t.texSubImage2D(
n.TEXTURE_2D,me,0,0,ue,ce,de):t.texImage2D(n.TEXTURE_2D,me,Pe,ue,ce,de);P.generateMipmaps=!1}else if(Ue){if(ke){let me=le(Y);t.texStorage2D(n.TEXTURE_2D,
rt,Pe,me.width,me.height)}lt&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ue,ce,Y)}else t.texImage2D(n.TEXTURE_2D,0,Pe,ue,ce,Y);f(P)&&v(O),I.__version=k.version,
P.onUpdate&&P.onUpdate(P)}R.__version=P.version}function q(R,P,z,O,D,k){let I=a.convert(z.format,z.colorSpace),X=a.convert(z.type),J=y(z.internalFormat,
I,X,z.colorSpace),he=i.get(P),Y=i.get(z);if(Y.__renderTarget=P,!he.__hasExternalTextures){let ue=Math.max(1,P.width>>k),ce=Math.max(1,P.height>>k);D===
n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?t.texImage3D(D,k,J,ue,ce,P.depth,0,I,X,null):t.texImage2D(D,k,J,ue,ce,0,I,X,null)}t.bindFramebuffer(n.FRAMEBUFFER,
R),ne(P)?s.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,O,D,Y.__webglTexture,0,j(P)):(D===n.TEXTURE_2D||D>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&D<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&
n.framebufferTexture2D(n.FRAMEBUFFER,O,D,Y.__webglTexture,k),t.bindFramebuffer(n.FRAMEBUFFER,null)}function N(R,P,z){if(n.bindRenderbuffer(n.RENDERBUFFER,
R),P.depthBuffer){let O=P.depthTexture,D=O&&O.isDepthTexture?O.type:null,k=M(P.stencilBuffer,D),I=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,
X=j(P);ne(P)?s.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,X,k,P.width,P.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,X,k,P.width,P.
height):n.renderbufferStorage(n.RENDERBUFFER,k,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,I,n.RENDERBUFFER,R)}else{let O=P.textures;for(let D=0;D<
O.length;D++){let k=O[D],I=a.convert(k.format,k.colorSpace),X=a.convert(k.type),J=y(k.internalFormat,I,X,k.colorSpace),he=j(P);z&&ne(P)===!1?n.renderbufferStorageMultisample(
n.RENDERBUFFER,he,J,P.width,P.height):ne(P)?s.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,he,J,P.width,P.height):n.renderbufferStorage(n.RENDERBUFFER,
J,P.width,P.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Z(R){let P=i.get(R),z=R.isWebGLCubeRenderTarget===!0;if(P.__boundDepthTexture!==
R.depthTexture){let O=R.depthTexture;if(P.__depthDisposeCallback&&P.__depthDisposeCallback(),O){let D=()=>{delete P.__boundDepthTexture,delete P.__depthDisposeCallback,
O.removeEventListener("dispose",D)};O.addEventListener("dispose",D),P.__depthDisposeCallback=D}P.__boundDepthTexture=O}if(R.depthTexture&&!P.__autoAllocateDepthBuffer){
if(z)throw new Error("target.depthTexture not supported in Cube render targets");(function(O,D){if(D&&D.isWebGLCubeRenderTarget)throw new Error("Depth\
 Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,O),!D.depthTexture||!D.depthTexture.isDepthTexture)throw new Error(
"renderTarget.depthTexture must be an instance of THREE.DepthTexture");let k=i.get(D.depthTexture);k.__renderTarget=D,k.__webglTexture&&D.depthTexture.
image.width===D.width&&D.depthTexture.image.height===D.height||(D.depthTexture.image.width=D.width,D.depthTexture.image.height=D.height,D.depthTexture.
needsUpdate=!0),E(D.depthTexture,0);let I=k.__webglTexture,X=j(D);if(D.depthTexture.format===Ks)ne(D)?s.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,
n.DEPTH_ATTACHMENT,n.TEXTURE_2D,I,0,X):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,I,0);else{if(D.depthTexture.format!==Go)throw new Error(
"Unknown depthTexture format");ne(D)?s.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,I,0,X):n.framebufferTexture2D(
n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,I,0)}})(P.__webglFramebuffer,R)}else if(z){P.__webglDepthbuffer=[];for(let O=0;O<6;O++)if(t.bindFramebuffer(
n.FRAMEBUFFER,P.__webglFramebuffer[O]),P.__webglDepthbuffer[O]===void 0)P.__webglDepthbuffer[O]=n.createRenderbuffer(),N(P.__webglDepthbuffer[O],R,!1);else{
let D=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,k=P.__webglDepthbuffer[O];n.bindRenderbuffer(n.RENDERBUFFER,k),n.framebufferRenderbuffer(
n.FRAMEBUFFER,D,n.RENDERBUFFER,k)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,P.__webglFramebuffer),P.__webglDepthbuffer===void 0)P.__webglDepthbuffer=n.
createRenderbuffer(),N(P.__webglDepthbuffer,R,!1);else{let O=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,D=P.__webglDepthbuffer;n.bindRenderbuffer(
n.RENDERBUFFER,D),n.framebufferRenderbuffer(n.FRAMEBUFFER,O,n.RENDERBUFFER,D)}t.bindFramebuffer(n.FRAMEBUFFER,null)}let ee=[],Q=[];function j(R){return Math.
min(r.maxSamples,R.samples)}function ne(R){let P=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&P.__useRenderToTexture!==
!1}function fe(R,P){let z=R.colorSpace,O=R.format,D=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||z!==na&&z!==Io&&(mt.getTransfer(z)===
Rt?O===Ki&&D===Qi||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLT\
extures: Unsupported texture color space:",z)),P}function le(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||
R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=
R.width,c.height=R.height),c}this.allocateTextureUnit=function(){let R=w;return R>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+
" texture units while this GPU supports only "+r.maxTextures),w+=1,R},this.resetTextureUnits=function(){w=0},this.setTexture2D=E,this.setTexture2DArray=
function(R,P){let z=i.get(R);R.version>0&&z.__version!==R.version?G(z,R,P):t.bindTexture(n.TEXTURE_2D_ARRAY,z.__webglTexture,n.TEXTURE0+P)},this.setTexture3D=
function(R,P){let z=i.get(R);R.version>0&&z.__version!==R.version?G(z,R,P):t.bindTexture(n.TEXTURE_3D,z.__webglTexture,n.TEXTURE0+P)},this.setTextureCube=
function(R,P){let z=i.get(R);R.version>0&&z.__version!==R.version?(function(O,D,k){if(D.image.length!==6)return;let I=H(O,D),X=D.source;t.bindTexture(
n.TEXTURE_CUBE_MAP,O.__webglTexture,n.TEXTURE0+k);let J=i.get(X);if(X.version!==J.__version||I===!0){t.activeTexture(n.TEXTURE0+k);let he=mt.getPrimaries(
mt.workingColorSpace),Y=D.colorSpace===Io?null:mt.getPrimaries(D.colorSpace),ue=D.colorSpace===Io||he===Y?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(
n.UNPACK_FLIP_Y_WEBGL,D.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,D.unpackAlignment),
n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ue);let ce=D.isCompressedTexture||D.image[0].isCompressedTexture,de=D.image[0]&&D.image[0].isDataTexture,
Pe=[];for(let Ae=0;Ae<6;Ae++)Pe[Ae]=ce||de?de?D.image[Ae].image:D.image[Ae]:g(D.image[Ae],!0,r.maxCubemapSize),Pe[Ae]=fe(D,Pe[Ae]);let Ce=Pe[0],Ue=a.convert(
D.format,D.colorSpace),ke=a.convert(D.type),lt=y(D.internalFormat,Ue,ke,D.colorSpace),rt=D.isVideoTexture!==!0,me=J.__version===void 0||I===!0,ze=X.dataReady,
Xe,Qe=b(D,Ce);if(V(n.TEXTURE_CUBE_MAP,D),ce){rt&&me&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Qe,lt,Ce.width,Ce.height);for(let Ae=0;Ae<6;Ae++){Xe=Pe[Ae].mipmaps;
for(let Ge=0;Ge<Xe.length;Ge++){let Me=Xe[Ge];D.format!==Ki?Ue!==null?rt?ze&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Ge,0,0,Me.width,
Me.height,Ue,Me.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Ge,lt,Me.width,Me.height,0,Me.data):console.warn("THREE.WebGLRenderer: A\
ttempt to load unsupported compressed texture format in .setTextureCube()"):rt?ze&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Ge,0,0,Me.width,Me.
height,Ue,ke,Me.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Ge,lt,Me.width,Me.height,0,Ue,ke,Me.data)}}}else{if(Xe=D.mipmaps,rt&&me){Xe.length>
0&&Qe++;let Ae=le(Pe[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Qe,lt,Ae.width,Ae.height)}for(let Ae=0;Ae<6;Ae++)if(de){rt?ze&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+
Ae,0,0,0,Pe[Ae].width,Pe[Ae].height,Ue,ke,Pe[Ae].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,lt,Pe[Ae].width,Pe[Ae].height,0,Ue,ke,Pe[Ae].data);
for(let Ge=0;Ge<Xe.length;Ge++){let Me=Xe[Ge].image[Ae].image;rt?ze&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Ge+1,0,0,Me.width,Me.height,Ue,ke,
Me.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Ge+1,lt,Me.width,Me.height,0,Ue,ke,Me.data)}}else{rt?ze&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+
Ae,0,0,0,Ue,ke,Pe[Ae]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,lt,Ue,ke,Pe[Ae]);for(let Ge=0;Ge<Xe.length;Ge++){let Me=Xe[Ge];rt?ze&&t.texSubImage2D(
n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Ge+1,0,0,Ue,ke,Me.image[Ae]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Ge+1,lt,Ue,ke,Me.image[Ae])}}}f(D)&&v(n.TEXTURE_CUBE_MAP),
J.__version=X.version,D.onUpdate&&D.onUpdate(D)}O.__version=D.version})(z,R,P):t.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+P)},this.rebindTextures=
function(R,P,z){let O=i.get(R);P!==void 0&&q(O.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),z!==void 0&&Z(R)},this.setupRenderTarget=
function(R){let P=R.texture,z=i.get(R),O=i.get(P);R.addEventListener("dispose",S);let D=R.textures,k=R.isWebGLCubeRenderTarget===!0,I=D.length>1;if(I||
(O.__webglTexture===void 0&&(O.__webglTexture=n.createTexture()),O.__version=P.version,o.memory.textures++),k){z.__webglFramebuffer=[];for(let X=0;X<6;X++)
if(P.mipmaps&&P.mipmaps.length>0){z.__webglFramebuffer[X]=[];for(let J=0;J<P.mipmaps.length;J++)z.__webglFramebuffer[X][J]=n.createFramebuffer()}else z.
__webglFramebuffer[X]=n.createFramebuffer()}else{if(P.mipmaps&&P.mipmaps.length>0){z.__webglFramebuffer=[];for(let X=0;X<P.mipmaps.length;X++)z.__webglFramebuffer[X]=
n.createFramebuffer()}else z.__webglFramebuffer=n.createFramebuffer();if(I)for(let X=0,J=D.length;X<J;X++){let he=i.get(D[X]);he.__webglTexture===void 0&&
(he.__webglTexture=n.createTexture(),o.memory.textures++)}if(R.samples>0&&ne(R)===!1){z.__webglMultisampledFramebuffer=n.createFramebuffer(),z.__webglColorRenderbuffer=
[],t.bindFramebuffer(n.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let X=0;X<D.length;X++){let J=D[X];z.__webglColorRenderbuffer[X]=n.createRenderbuffer(),
n.bindRenderbuffer(n.RENDERBUFFER,z.__webglColorRenderbuffer[X]);let he=a.convert(J.format,J.colorSpace),Y=a.convert(J.type),ue=y(J.internalFormat,he,
Y,J.colorSpace,R.isXRRenderTarget===!0),ce=j(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,ce,ue,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,
n.COLOR_ATTACHMENT0+X,n.RENDERBUFFER,z.__webglColorRenderbuffer[X])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(z.__webglDepthRenderbuffer=
n.createRenderbuffer(),N(z.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(k){t.bindTexture(n.TEXTURE_CUBE_MAP,O.__webglTexture),
V(n.TEXTURE_CUBE_MAP,P);for(let X=0;X<6;X++)if(P.mipmaps&&P.mipmaps.length>0)for(let J=0;J<P.mipmaps.length;J++)q(z.__webglFramebuffer[X][J],R,P,n.COLOR_ATTACHMENT0,
n.TEXTURE_CUBE_MAP_POSITIVE_X+X,J);else q(z.__webglFramebuffer[X],R,P,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+X,0);f(P)&&v(n.TEXTURE_CUBE_MAP),
t.unbindTexture()}else if(I){for(let X=0,J=D.length;X<J;X++){let he=D[X],Y=i.get(he);t.bindTexture(n.TEXTURE_2D,Y.__webglTexture),V(n.TEXTURE_2D,he),q(
z.__webglFramebuffer,R,he,n.COLOR_ATTACHMENT0+X,n.TEXTURE_2D,0),f(he)&&v(n.TEXTURE_2D)}t.unbindTexture()}else{let X=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||
R.isWebGLArrayRenderTarget)&&(X=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(X,O.__webglTexture),V(X,P),P.mipmaps&&P.mipmaps.
length>0)for(let J=0;J<P.mipmaps.length;J++)q(z.__webglFramebuffer[J],R,P,n.COLOR_ATTACHMENT0,X,J);else q(z.__webglFramebuffer,R,P,n.COLOR_ATTACHMENT0,
X,0);f(P)&&v(X),t.unbindTexture()}R.depthBuffer&&Z(R)},this.updateRenderTargetMipmap=function(R){let P=R.textures;for(let z=0,O=P.length;z<O;z++){let D=P[z];
if(f(D)){let k=x(R),I=i.get(D).__webglTexture;t.bindTexture(k,I),v(k),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(R){if(R.samples>
0){if(ne(R)===!1){let P=R.textures,z=R.width,O=R.height,D=n.COLOR_BUFFER_BIT,k=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,I=i.get(R),
X=P.length>1;if(X)for(let J=0;J<P.length;J++)t.bindFramebuffer(n.FRAMEBUFFER,I.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,
n.COLOR_ATTACHMENT0+J,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+
J,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,I.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,I.__webglFramebuffer);
for(let J=0;J<P.length;J++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(D|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(D|=n.STENCIL_BUFFER_BIT)),
X){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,I.__webglColorRenderbuffer[J]);let he=i.get(P[J]).__webglTexture;n.
framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,he,0)}n.blitFramebuffer(0,0,z,O,0,0,z,O,D,n.NEAREST),l===!0&&(ee.length=0,Q.length=
0,ee.push(n.COLOR_ATTACHMENT0+J),R.depthBuffer&&R.resolveDepthBuffer===!1&&(ee.push(k),Q.push(k),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Q)),n.invalidateFramebuffer(
n.READ_FRAMEBUFFER,ee))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),X)for(let J=0;J<P.length;J++){t.bindFramebuffer(
n.FRAMEBUFFER,I.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+J,n.RENDERBUFFER,I.__webglColorRenderbuffer[J]);
let he=i.get(P[J]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+
J,n.TEXTURE_2D,he,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,I.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){let P=R.
stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[P])}}},this.setupDepthRenderbuffer=Z,this.setupFrameBufferTexture=
q,this.useMultisampledRTT=ne}function jy(n,e){return{convert:function(t,i=""){let r,a=mt.getTransfer(i);if(t===Qi)return n.UNSIGNED_BYTE;if(t===Lp)return n.
UNSIGNED_SHORT_4_4_4_4;if(t===Op)return n.UNSIGNED_SHORT_5_5_5_1;if(t===B0)return n.UNSIGNED_INT_5_9_9_9_REV;if(t===D0)return n.BYTE;if(t===U0)return n.
SHORT;if(t===Js)return n.UNSIGNED_SHORT;if(t===Ip)return n.INT;if(t===Fa)return n.UNSIGNED_INT;if(t===Ji)return n.FLOAT;if(t===ta)return n.HALF_FLOAT;
if(t===F0)return n.ALPHA;if(t===G0)return n.RGB;if(t===Ki)return n.RGBA;if(t===k0)return n.LUMINANCE;if(t===V0)return n.LUMINANCE_ALPHA;if(t===Ks)return n.
DEPTH_COMPONENT;if(t===Go)return n.DEPTH_STENCIL;if(t===Np)return n.RED;if(t===Dp)return n.RED_INTEGER;if(t===H0)return n.RG;if(t===Up)return n.RG_INTEGER;
if(t===Bp)return n.RGBA_INTEGER;if(t===yc||t===Mc||t===_c||t===bc)if(a===Rt){if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r===null)return null;if(t===
yc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===Mc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===_c)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;
if(t===bc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(r=e.get("WEBGL_compressed_texture_s3tc"),r===null)return null;if(t===yc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;
if(t===Mc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===_c)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===bc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(t===
fd||t===md||t===gd||t===vd){if(r=e.get("WEBGL_compressed_texture_pvrtc"),r===null)return null;if(t===fd)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===
md)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===gd)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===vd)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(t===
xd||t===yd||t===Md){if(r=e.get("WEBGL_compressed_texture_etc"),r===null)return null;if(t===xd||t===yd)return a===Rt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;
if(t===Md)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}if(t===_d||t===bd||t===Sd||t===Td||t===wd||t===Ad||t===Ed||t===
Cd||t===Rd||t===Pd||t===zd||t===Id||t===Ld||t===Od){if(r=e.get("WEBGL_compressed_texture_astc"),r===null)return null;if(t===_d)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:
r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===bd)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===Sd)return a===Rt?r.
COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(t===Td)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;
if(t===wd)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===Ad)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:
r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===Ed)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===Cd)return a===Rt?r.
COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(t===Rd)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;
if(t===Pd)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===zd)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:
r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===Id)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===Ld)return a===
Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(t===Od)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}
if(t===Sc||t===Nd||t===Dd){if(r=e.get("EXT_texture_compression_bptc"),r===null)return null;if(t===Sc)return a===Rt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:
r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===Nd)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===Dd)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(t===
X0||t===Ud||t===Bd||t===Fd){if(r=e.get("EXT_texture_compression_rgtc"),r===null)return null;if(t===Sc)return r.COMPRESSED_RED_RGTC1_EXT;if(t===Ud)return r.
COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===Bd)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===Fd)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return t===
Fo?n.UNSIGNED_INT_24_8:n[t]!==void 0?n[t]:null}}}var np=class extends Un{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Ct=class extends yn{constructor(){
super(),this.isGroup=!0,this.type="Group"}},qy={type:"move"},js=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){
return this._hand===null&&(this._hand=new Ct,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),
this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ct,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this.
_targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this.
_targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ct,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=
!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==
null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&
e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){
return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),
this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,a=null,o=null,s=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!==
"visible-blurred"){if(c&&e.hand){o=!0;for(let g of e.hand.values()){let f=t.getJointPose(g,i),v=this._getHandJoint(c,g);f!==null&&(v.matrix.fromArray(
f.transform.matrix),v.matrix.decompose(v.position,v.rotation,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=f.radius),v.visible=f!==null}let h=c.joints["\
index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),p=.02,m=.005;c.inputState.pinching&&u>p+m?(c.inputState.pinching=!1,this.
dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=p-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"\
pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(l.matrix.fromArray(a.transform.matrix),
l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):
l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1));s!==null&&(r=t.
getPose(e.targetRaySpace,i),r===null&&a!==null&&(r=a),r!==null&&(s.matrix.fromArray(r.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),
s.matrixWorldNeedsUpdate=!0,r.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(r.linearVelocity)):s.hasLinearVelocity=!1,r.angularVelocity?
(s.hasAngularVelocity=!0,s.angularVelocity.copy(r.angularVelocity)):s.hasAngularVelocity=!1,this.dispatchEvent(qy)))}return s!==null&&(s.visible=r!==null),
l!==null&&(l.visible=a!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Ct;i.matrixAutoUpdate=
!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},ip=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=
0,this.depthFar=0}init(e,t,i){if(this.texture===null){let r=new Vn;e.properties.get(r).__webglTexture=t.texture,t.depthNear==i.depthNear&&t.depthFar==
i.depthFar||(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].
viewport,i=new dn({vertexShader:`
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

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ye(new $e(20,20),i)}return this.mesh}reset(){
this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},rp=class extends Kr{constructor(e,t){super();let i=this,r=null,a=1,o=null,s="\
local-floor",l=1,c=null,h=null,d=null,u=null,p=null,m=null,g=new ip,f=t.getContextAttributes(),v=null,x=null,y=[],M=[],b=new se,_=null,S=new Un;S.viewport=
new wt;let T=new Un;T.viewport=new wt;let w=[S,T],E=new np,A=null,C=null;function U(Q){let j=M.indexOf(Q.inputSource);if(j===-1)return;let ne=y[j];ne!==
void 0&&(ne.update(Q.inputSource,Q.frame,c||o),ne.dispatchEvent({type:Q.type,data:Q.inputSource}))}function V(){r.removeEventListener("select",U),r.removeEventListener(
"selectstart",U),r.removeEventListener("selectend",U),r.removeEventListener("squeeze",U),r.removeEventListener("squeezestart",U),r.removeEventListener(
"squeezeend",U),r.removeEventListener("end",V),r.removeEventListener("inputsourceschange",H);for(let Q=0;Q<y.length;Q++){let j=M[Q];j!==null&&(M[Q]=null,
y[Q].disconnect(j))}A=null,C=null,g.reset(),e.setRenderTarget(v),p=null,u=null,d=null,r=null,x=null,ee.stop(),i.isPresenting=!1,e.setPixelRatio(_),e.setSize(
b.width,b.height,!1),i.dispatchEvent({type:"sessionend"})}function H(Q){for(let j=0;j<Q.removed.length;j++){let ne=Q.removed[j],fe=M.indexOf(ne);fe>=0&&
(M[fe]=null,y[fe].disconnect(ne))}for(let j=0;j<Q.added.length;j++){let ne=Q.added[j],fe=M.indexOf(ne);if(fe===-1){for(let R=0;R<y.length;R++){if(R>=M.
length){M.push(ne),fe=R;break}if(M[R]===null){M[R]=ne,fe=R;break}}if(fe===-1)break}let le=y[fe];le&&le.connect(ne)}}this.cameraAutoUpdate=!0,this.enabled=
!1,this.isPresenting=!1,this.getController=function(Q){let j=y[Q];return j===void 0&&(j=new js,y[Q]=j),j.getTargetRaySpace()},this.getControllerGrip=function(Q){
let j=y[Q];return j===void 0&&(j=new js,y[Q]=j),j.getGripSpace()},this.getHand=function(Q){let j=y[Q];return j===void 0&&(j=new js,y[Q]=j),j.getHandSpace()},
this.setFramebufferScaleFactor=function(Q){a=Q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting\
.")},this.setReferenceSpaceType=function(Q){s=Q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presen\
ting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return u!==null?u:p},this.
getBinding=function(){return d},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(Q){if(r=Q,r!==null){
if(v=e.getRenderTarget(),r.addEventListener("select",U),r.addEventListener("selectstart",U),r.addEventListener("selectend",U),r.addEventListener("sque\
eze",U),r.addEventListener("squeezestart",U),r.addEventListener("squeezeend",U),r.addEventListener("end",V),r.addEventListener("inputsourceschange",H),
f.xrCompatible!==!0&&await t.makeXRCompatible(),_=e.getPixelRatio(),e.getSize(b),r.renderState.layers===void 0){let j={antialias:f.antialias,alpha:!0,
depth:f.depth,stencil:f.stencil,framebufferScaleFactor:a};p=new XRWebGLLayer(r,t,j),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.
framebufferWidth,p.framebufferHeight,!1),x=new ri(p.framebufferWidth,p.framebufferHeight,{format:Ki,type:Qi,colorSpace:e.outputColorSpace,stencilBuffer:f.
stencil})}else{let j=null,ne=null,fe=null;f.depth&&(fe=f.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,j=f.stencil?Go:Ks,ne=f.stencil?Fo:Fa);let le={
colorFormat:t.RGBA8,depthFormat:fe,scaleFactor:a};d=new XRWebGLBinding(r,t),u=d.createProjectionLayer(le),r.updateRenderState({layers:[u]}),e.setPixelRatio(
1),e.setSize(u.textureWidth,u.textureHeight,!1),x=new ri(u.textureWidth,u.textureHeight,{format:Ki,type:Qi,depthTexture:new Oc(u.textureWidth,u.textureHeight,
ne,void 0,void 0,void 0,void 0,void 0,void 0,j),stencilBuffer:f.stencil,colorSpace:e.outputColorSpace,samples:f.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===
!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(s),ee.setContext(r),ee.start(),i.isPresenting=!0,i.dispatchEvent(
{type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};
let G=new L,q=new L;function N(Q,j){j===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(j.matrixWorld,Q.matrix),Q.matrixWorldInverse.
copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(r===null)return;let j=Q.near,ne=Q.far;g.texture!==null&&(g.depthNear>0&&(j=g.depthNear),
g.depthFar>0&&(ne=g.depthFar)),E.near=T.near=S.near=j,E.far=T.far=S.far=ne,A===E.near&&C===E.far||(r.updateRenderState({depthNear:E.near,depthFar:E.far}),
A=E.near,C=E.far),S.layers.mask=2|Q.layers.mask,T.layers.mask=4|Q.layers.mask,E.layers.mask=S.layers.mask|T.layers.mask;let fe=Q.parent,le=E.cameras;N(
E,fe);for(let R=0;R<le.length;R++)N(le[R],fe);le.length===2?(function(R,P,z){G.setFromMatrixPosition(P.matrixWorld),q.setFromMatrixPosition(z.matrixWorld);
let O=G.distanceTo(q),D=P.projectionMatrix.elements,k=z.projectionMatrix.elements,I=D[14]/(D[10]-1),X=D[14]/(D[10]+1),J=(D[9]+1)/D[5],he=(D[9]-1)/D[5],
Y=(D[8]-1)/D[0],ue=(k[8]+1)/k[0],ce=I*Y,de=I*ue,Pe=O/(-Y+ue),Ce=Pe*-Y;if(P.matrixWorld.decompose(R.position,R.quaternion,R.scale),R.translateX(Ce),R.translateZ(
Pe),R.matrixWorld.compose(R.position,R.quaternion,R.scale),R.matrixWorldInverse.copy(R.matrixWorld).invert(),D[10]===-1)R.projectionMatrix.copy(P.projectionMatrix),
R.projectionMatrixInverse.copy(P.projectionMatrixInverse);else{let Ue=I+Pe,ke=X+Pe,lt=ce-Ce,rt=de+(O-Ce),me=J*X/ke*Ue,ze=he*X/ke*Ue;R.projectionMatrix.
makePerspective(lt,rt,me,ze,Ue,ke),R.projectionMatrixInverse.copy(R.projectionMatrix).invert()}})(E,S,T):E.projectionMatrix.copy(S.projectionMatrix),(function(R,P,z){
z===null?R.matrix.copy(P.matrixWorld):(R.matrix.copy(z.matrixWorld),R.matrix.invert(),R.matrix.multiply(P.matrixWorld)),R.matrix.decompose(R.position,
R.quaternion,R.scale),R.updateMatrixWorld(!0),R.projectionMatrix.copy(P.projectionMatrix),R.projectionMatrixInverse.copy(P.projectionMatrixInverse),R.
isPerspectiveCamera&&(R.fov=2*Vd*Math.atan(1/R.projectionMatrix.elements[5]),R.zoom=1)})(Q,E,fe)},this.getCamera=function(){return E},this.getFoveation=
function(){if(u!==null||p!==null)return l},this.setFoveation=function(Q){l=Q,u!==null&&(u.fixedFoveation=Q),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=
Q)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(E)};let Z=null,ee=new K0;ee.setAnimationLoop(
(function(Q,j){if(h=j.getViewerPose(c||o),m=j,h!==null){let ne=h.views;p!==null&&(e.setRenderTargetFramebuffer(x,p.framebuffer),e.setRenderTarget(x));
let fe=!1;ne.length!==E.cameras.length&&(E.cameras.length=0,fe=!0);for(let R=0;R<ne.length;R++){let P=ne[R],z=null;if(p!==null)z=p.getViewport(P);else{
let D=d.getViewSubImage(u,P);z=D.viewport,R===0&&(e.setRenderTargetTextures(x,D.colorTexture,u.ignoreDepthValues?void 0:D.depthStencilTexture),e.setRenderTarget(
x))}let O=w[R];O===void 0&&(O=new Un,O.layers.enable(R),O.viewport=new wt,w[R]=O),O.matrix.fromArray(P.transform.matrix),O.matrix.decompose(O.position,
O.quaternion,O.scale),O.projectionMatrix.fromArray(P.projectionMatrix),O.projectionMatrixInverse.copy(O.projectionMatrix).invert(),O.viewport.set(z.x,
z.y,z.width,z.height),R===0&&(E.matrix.copy(O.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),fe===!0&&E.cameras.push(O)}let le=r.enabledFeatures;
if(le&&le.includes("depth-sensing")){let R=d.getDepthInformation(ne[0]);R&&R.isValid&&R.texture&&g.init(e,R,r.renderState)}}for(let ne=0;ne<y.length;ne++){
let fe=M[ne],le=y[ne];fe!==null&&le!==void 0&&le.update(fe,j,c||o)}Z&&Z(Q,j),j.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:j}),m=null})),
this.setAnimationLoop=function(Q){Z=Q},this.dispose=function(){}}},Oa=new It,Zy=new Re;function Yy(n,e){function t(r,a){r.matrixAutoUpdate===!0&&r.updateMatrix(),
a.value.copy(r.matrix)}function i(r,a){r.opacity.value=a.opacity,a.color&&r.diffuse.value.copy(a.color),a.emissive&&r.emissive.value.copy(a.emissive).
multiplyScalar(a.emissiveIntensity),a.map&&(r.map.value=a.map,t(a.map,r.mapTransform)),a.alphaMap&&(r.alphaMap.value=a.alphaMap,t(a.alphaMap,r.alphaMapTransform)),
a.bumpMap&&(r.bumpMap.value=a.bumpMap,t(a.bumpMap,r.bumpMapTransform),r.bumpScale.value=a.bumpScale,a.side===1&&(r.bumpScale.value*=-1)),a.normalMap&&
(r.normalMap.value=a.normalMap,t(a.normalMap,r.normalMapTransform),r.normalScale.value.copy(a.normalScale),a.side===1&&r.normalScale.value.negate()),a.
displacementMap&&(r.displacementMap.value=a.displacementMap,t(a.displacementMap,r.displacementMapTransform),r.displacementScale.value=a.displacementScale,
r.displacementBias.value=a.displacementBias),a.emissiveMap&&(r.emissiveMap.value=a.emissiveMap,t(a.emissiveMap,r.emissiveMapTransform)),a.specularMap&&
(r.specularMap.value=a.specularMap,t(a.specularMap,r.specularMapTransform)),a.alphaTest>0&&(r.alphaTest.value=a.alphaTest);let o=e.get(a),s=o.envMap,l=o.
envMapRotation;s&&(r.envMap.value=s,Oa.copy(l),Oa.x*=-1,Oa.y*=-1,Oa.z*=-1,s.isCubeTexture&&s.isRenderTargetTexture===!1&&(Oa.y*=-1,Oa.z*=-1),r.envMapRotation.
value.setFromMatrix4(Zy.makeRotationFromEuler(Oa)),r.flipEnvMap.value=s.isCubeTexture&&s.isRenderTargetTexture===!1?-1:1,r.reflectivity.value=a.reflectivity,
r.ior.value=a.ior,r.refractionRatio.value=a.refractionRatio),a.lightMap&&(r.lightMap.value=a.lightMap,r.lightMapIntensity.value=a.lightMapIntensity,t(
a.lightMap,r.lightMapTransform)),a.aoMap&&(r.aoMap.value=a.aoMap,r.aoMapIntensity.value=a.aoMapIntensity,t(a.aoMap,r.aoMapTransform))}return{refreshFogUniforms:function(r,a){
a.color.getRGB(r.fogColor.value,J0(n)),a.isFog?(r.fogNear.value=a.near,r.fogFar.value=a.far):a.isFogExp2&&(r.fogDensity.value=a.density)},refreshMaterialUniforms:function(r,a,o,s,l){
a.isMeshBasicMaterial||a.isMeshLambertMaterial?i(r,a):a.isMeshToonMaterial?(i(r,a),(function(c,h){h.gradientMap&&(c.gradientMap.value=h.gradientMap)})(
r,a)):a.isMeshPhongMaterial?(i(r,a),(function(c,h){c.specular.value.copy(h.specular),c.shininess.value=Math.max(h.shininess,1e-4)})(r,a)):a.isMeshStandardMaterial?
(i(r,a),(function(c,h){c.metalness.value=h.metalness,h.metalnessMap&&(c.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,c.metalnessMapTransform)),c.
roughness.value=h.roughness,h.roughnessMap&&(c.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,c.roughnessMapTransform)),h.envMap&&(c.envMapIntensity.
value=h.envMapIntensity)})(r,a),a.isMeshPhysicalMaterial&&(function(c,h,d){c.ior.value=h.ior,h.sheen>0&&(c.sheenColor.value.copy(h.sheenColor).multiplyScalar(
h.sheen),c.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(c.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,c.sheenColorMapTransform)),
h.sheenRoughnessMap&&(c.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,c.sheenRoughnessMapTransform))),h.clearcoat>0&&(c.clearcoat.
value=h.clearcoat,c.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(c.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,c.clearcoatMapTransform)),
h.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&
(c.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),
h.side===1&&c.clearcoatNormalScale.value.negate())),h.dispersion>0&&(c.dispersion.value=h.dispersion),h.iridescence>0&&(c.iridescence.value=h.iridescence,
c.iridescenceIOR.value=h.iridescenceIOR,c.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],c.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],
h.iridescenceMap&&(c.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,c.iridescenceMapTransform)),h.iridescenceThicknessMap&&(c.iridescenceThicknessMap.
value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),h.transmission>0&&(c.transmission.value=h.transmission,
c.transmissionSamplerMap.value=d.texture,c.transmissionSamplerSize.value.set(d.width,d.height),h.transmissionMap&&(c.transmissionMap.value=h.transmissionMap,
t(h.transmissionMap,c.transmissionMapTransform)),c.thickness.value=h.thickness,h.thicknessMap&&(c.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,c.
thicknessMapTransform)),c.attenuationDistance.value=h.attenuationDistance,c.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(c.anisotropyVector.
value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(c.anisotropyMap.value=h.anisotropyMap,
t(h.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=h.specularIntensity,c.specularColor.value.copy(h.specularColor),h.specularColorMap&&
(c.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,c.specularColorMapTransform)),h.specularIntensityMap&&(c.specularIntensityMap.value=
h.specularIntensityMap,t(h.specularIntensityMap,c.specularIntensityMapTransform))})(r,a,l)):a.isMeshMatcapMaterial?(i(r,a),(function(c,h){h.matcap&&(c.
matcap.value=h.matcap)})(r,a)):a.isMeshDepthMaterial?i(r,a):a.isMeshDistanceMaterial?(i(r,a),(function(c,h){let d=e.get(h).light;c.referencePosition.value.
setFromMatrixPosition(d.matrixWorld),c.nearDistance.value=d.shadow.camera.near,c.farDistance.value=d.shadow.camera.far})(r,a)):a.isMeshNormalMaterial?
i(r,a):a.isLineBasicMaterial?((function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform))})(
r,a),a.isLineDashedMaterial&&(function(c,h){c.dashSize.value=h.dashSize,c.totalSize.value=h.dashSize+h.gapSize,c.scale.value=h.scale})(r,a)):a.isPointsMaterial?
(function(c,h,d,u){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.size.value=h.size*d,c.scale.value=.5*u,h.map&&(c.map.value=h.map,t(h.map,
c.uvTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(r,a,o,s):
a.isSpriteMaterial?(function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.rotation.value=h.rotation,h.map&&(c.map.value=h.map,t(h.map,
c.mapTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(r,a):a.isShadowMaterial?
(r.color.value.copy(a.color),r.opacity.value=a.opacity):a.isShaderMaterial&&(a.uniformsNeedUpdate=!1)}}}function Jy(n,e,t,i){let r={},a={},o=[],s=n.getParameter(
n.MAX_UNIFORM_BUFFER_BINDINGS);function l(d,u,p,m){let g=d.value,f=u+"_"+p;if(m[f]===void 0)return m[f]=typeof g=="number"||typeof g=="boolean"?g:g.clone(),
!0;{let v=m[f];if(typeof g=="number"||typeof g=="boolean"){if(v!==g)return m[f]=g,!0}else if(v.equals(g)===!1)return v.copy(g),!0}return!1}function c(d){
let u={boundary:0,storage:0};return typeof d=="number"||typeof d=="boolean"?(u.boundary=4,u.storage=4):d.isVector2?(u.boundary=8,u.storage=8):d.isVector3||
d.isColor?(u.boundary=16,u.storage=12):d.isVector4?(u.boundary=16,u.storage=16):d.isMatrix3?(u.boundary=48,u.storage=48):d.isMatrix4?(u.boundary=64,u.
storage=64):d.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer:\
 Unsupported uniform value type.",d),u}function h(d){let u=d.target;u.removeEventListener("dispose",h);let p=o.indexOf(u.__bindingPointIndex);o.splice(
p,1),n.deleteBuffer(r[u.id]),delete r[u.id],delete a[u.id]}return{bind:function(d,u){let p=u.program;i.uniformBlockBinding(d,p)},update:function(d,u){
let p=r[d.id];p===void 0&&((function(f){let v=f.uniforms,x=0,y=16;for(let b=0,_=v.length;b<_;b++){let S=Array.isArray(v[b])?v[b]:[v[b]];for(let T=0,w=S.
length;T<w;T++){let E=S[T],A=Array.isArray(E.value)?E.value:[E.value];for(let C=0,U=A.length;C<U;C++){let V=c(A[C]),H=x%y,G=H%V.boundary,q=H+G;x+=G,q!==
0&&y-q<V.storage&&(x+=y-q),E.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),E.__offset=x,x+=V.storage}}}let M=x%y;M>0&&(x+=y-M),f.__size=
x,f.__cache={}})(d),p=(function(f){let v=(function(){for(let b=0;b<s;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRend\
erer: Maximum number of simultaneously usable uniforms groups reached."),0})();f.__bindingPointIndex=v;let x=n.createBuffer(),y=f.__size,M=f.usage;return n.
bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,y,M),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,x),x})(d),r[d.
id]=p,d.addEventListener("dispose",h));let m=u.program;i.updateUBOMapping(d,m);let g=e.render.frame;a[d.id]!==g&&((function(f){let v=r[f.id],x=f.uniforms,
y=f.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let M=0,b=x.length;M<b;M++){let _=Array.isArray(x[M])?x[M]:[x[M]];for(let S=0,T=_.length;S<T;S++){let w=_[S];
if(l(w,M,S,y)===!0){let E=w.__offset,A=Array.isArray(w.value)?w.value:[w.value],C=0;for(let U=0;U<A.length;U++){let V=A[U],H=c(V);typeof V=="number"||
typeof V=="boolean"?(w.__data[0]=V,n.bufferSubData(n.UNIFORM_BUFFER,E+C,w.__data)):V.isMatrix3?(w.__data[0]=V.elements[0],w.__data[1]=V.elements[1],w.
__data[2]=V.elements[2],w.__data[3]=0,w.__data[4]=V.elements[3],w.__data[5]=V.elements[4],w.__data[6]=V.elements[5],w.__data[7]=0,w.__data[8]=V.elements[6],
w.__data[9]=V.elements[7],w.__data[10]=V.elements[8],w.__data[11]=0):(V.toArray(w.__data,C),C+=H.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(
n.UNIFORM_BUFFER,E,w.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)})(d),a[d.id]=g)},dispose:function(){for(let d in r)n.deleteBuffer(r[d]);o=[],r={},a=
{}}}}var Nc=class{constructor(e={}){let{canvas:t=ox(),context:i=null,depth:r=!0,stencil:a=!1,alpha:o=!1,antialias:s=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,
powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=e,p;if(this.isWebGLRenderer=!0,i!==null){if(typeof WebGLRenderingContext<
"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else
p=o;let m=new Uint32Array(4),g=new Int32Array(4),f=null,v=null,x=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=
!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.
_outputColorSpace=En,this.toneMapping=0,this.toneMappingExposure=1;let M=this,b=!1,_=0,S=0,T=null,w=-1,E=null,A=new wt,C=new wt,U=null,V=new be(0),H=0,
G=t.width,q=t.height,N=1,Z=null,ee=null,Q=new wt(0,0,G,q),j=new wt(0,0,G,q),ne=!1,fe=new Xo,le=!1,R=!1,P=new Re,z=new Re,O=new L,D=new wt,k={background:null,
fog:null,environment:null,overrideMaterial:null,isScene:!0},I=!1;function X(){return T===null?N:1}let J,he,Y,ue,ce,de,Pe,Ce,Ue,ke,lt,rt,me,ze,Xe,Qe,Ae,
Ge,Me,nn,Tt,Ke,rn,bn,K=i;function Ln(B,te){return t.getContext(B,te)}try{let B={alpha:!0,depth:r,stencil:a,antialias:s,premultipliedAlpha:l,preserveDrawingBuffer:c,
powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontex\
tlost",uo,!1),t.addEventListener("webglcontextrestored",kr,!1),t.addEventListener("webglcontextcreationerror",pm,!1),K===null){let te="webgl2";if(K=Ln(
te,B),K===null)throw Ln(te)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(B){
throw console.error("THREE.WebGLRenderer: "+B.message),B}function hr(){J=new zx(K),J.init(),Ke=new jy(K,J),he=new Ex(K,J,e,Ke),Y=new Xy(K,J),he.reverseDepthBuffer&&
u&&Y.buffers.depth.setReversed(!0),ue=new Ox(K),ce=new Oy,de=new Wy(K,J,Y,ce,he,Ke,ue),Pe=new Rx(M),Ce=new Px(M),Ue=new bx(K),rn=new wx(K,Ue),ke=new Ix(
K,Ue,ue,rn),lt=new Dx(K,ke,Ue,ue),Me=new Nx(K,he,de),Qe=new Cx(ce),rt=new Ly(M,Pe,Ce,J,he,rn,Qe),me=new Yy(M,ce),ze=new Dy,Xe=new ky(J),Ge=new Tx(M,Pe,
Ce,Y,lt,p,l),Ae=new Vy(M,lt,he),bn=new Jy(K,ue,he,Y),nn=new Ax(K,J,ue),Tt=new Lx(K,J,ue),ue.programs=rt.programs,M.capabilities=he,M.extensions=J,M.properties=
ce,M.renderLists=ze,M.shadowMap=Ae,M.state=Y,M.info=ue}hr();let Ht=new rp(M,K);function uo(B){B.preventDefault(),console.log("THREE.WebGLRenderer: Con\
text Lost."),b=!0}function kr(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let B=ue.autoReset,te=Ae.enabled,oe=Ae.autoUpdate,pe=Ae.needsUpdate,
re=Ae.type;hr(),ue.autoReset=B,Ae.enabled=te,Ae.autoUpdate=oe,Ae.needsUpdate=pe,Ae.type=re}function pm(B){console.error("THREE.WebGLRenderer: A WebGL \
context could not be created. Reason: ",B.statusMessage)}function fm(B){let te=B.target;te.removeEventListener("dispose",fm),(function(oe){(function(pe){
let re=ce.get(pe).programs;re!==void 0&&(re.forEach((function(xe){rt.releaseProgram(xe)})),pe.isShaderMaterial&&rt.releaseShaderCache(pe))})(oe),ce.remove(
oe)})(te)}function mm(B,te,oe){B.transparent===!0&&B.side===2&&B.forceSinglePass===!1?(B.side=1,B.needsUpdate=!0,Gl(B,te,oe),B.side=0,B.needsUpdate=!0,
Gl(B,te,oe),B.side=2):Gl(B,te,oe)}this.xr=Ht,this.getContext=function(){return K},this.getContextAttributes=function(){return K.getContextAttributes()},
this.forceContextLoss=function(){let B=J.get("WEBGL_lose_context");B&&B.loseContext()},this.forceContextRestore=function(){let B=J.get("WEBGL_lose_con\
text");B&&B.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(B){B!==void 0&&(N=B,this.setSize(G,q,!1))},this.getSize=
function(B){return B.set(G,q)},this.setSize=function(B,te,oe=!0){Ht.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device \
is presenting."):(G=B,q=te,t.width=Math.floor(B*N),t.height=Math.floor(te*N),oe===!0&&(t.style.width=B+"px",t.style.height=te+"px"),this.setViewport(0,
0,B,te))},this.getDrawingBufferSize=function(B){return B.set(G*N,q*N).floor()},this.setDrawingBufferSize=function(B,te,oe){G=B,q=te,N=oe,t.width=Math.
floor(B*oe),t.height=Math.floor(te*oe),this.setViewport(0,0,B,te)},this.getCurrentViewport=function(B){return B.copy(A)},this.getViewport=function(B){
return B.copy(Q)},this.setViewport=function(B,te,oe,pe){B.isVector4?Q.set(B.x,B.y,B.z,B.w):Q.set(B,te,oe,pe),Y.viewport(A.copy(Q).multiplyScalar(N).round())},
this.getScissor=function(B){return B.copy(j)},this.setScissor=function(B,te,oe,pe){B.isVector4?j.set(B.x,B.y,B.z,B.w):j.set(B,te,oe,pe),Y.scissor(C.copy(
j).multiplyScalar(N).round())},this.getScissorTest=function(){return ne},this.setScissorTest=function(B){Y.setScissorTest(ne=B)},this.setOpaqueSort=function(B){
Z=B},this.setTransparentSort=function(B){ee=B},this.getClearColor=function(B){return B.copy(Ge.getClearColor())},this.setClearColor=function(){Ge.setClearColor.
apply(Ge,arguments)},this.getClearAlpha=function(){return Ge.getClearAlpha()},this.setClearAlpha=function(){Ge.setClearAlpha.apply(Ge,arguments)},this.
clear=function(B=!0,te=!0,oe=!0){let pe=0;if(B){let re=!1;if(T!==null){let xe=T.texture.format;re=xe===Bp||xe===Up||xe===Dp}if(re){let xe=T.texture.type,
Ie=xe===Qi||xe===Fa||xe===Js||xe===Fo||xe===Lp||xe===Op,Be=Ge.getClearColor(),Ve=Ge.getClearAlpha(),et=Be.r,tt=Be.g,He=Be.b;Ie?(m[0]=et,m[1]=tt,m[2]=He,
m[3]=Ve,K.clearBufferuiv(K.COLOR,0,m)):(g[0]=et,g[1]=tt,g[2]=He,g[3]=Ve,K.clearBufferiv(K.COLOR,0,g))}else pe|=K.COLOR_BUFFER_BIT}te&&(pe|=K.DEPTH_BUFFER_BIT),
oe&&(pe|=K.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),K.clear(pe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=
function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",uo,
!1),t.removeEventListener("webglcontextrestored",kr,!1),t.removeEventListener("webglcontextcreationerror",pm,!1),ze.dispose(),Xe.dispose(),ce.dispose(),
Pe.dispose(),Ce.dispose(),lt.dispose(),rn.dispose(),bn.dispose(),rt.dispose(),Ht.dispose(),Ht.removeEventListener("sessionstart",gm),Ht.removeEventListener(
"sessionend",vm),Aa.stop()},this.renderBufferDirect=function(B,te,oe,pe,re,xe){te===null&&(te=k);let Ie=re.isMesh&&re.matrixWorld.determinant()<0,Be=(function(ut,On,Sn,at,Je){
On.isScene!==!0&&(On=k),de.resetTextureUnits();let _i=On.fog,_u=at.isMeshStandardMaterial?On.environment:null,Is=T===null?M.outputColorSpace:T.isXRRenderTarget===
!0?T.texture.colorSpace:na,po=(at.isMeshStandardMaterial?Ce:Pe).get(at.envMap||_u),bu=at.vertexColors===!0&&!!Sn.attributes.color&&Sn.attributes.color.
itemSize===4,Su=!!Sn.attributes.tangent&&(!!at.normalMap||at.anisotropy>0),Tu=!!Sn.morphAttributes.position,Vr=!!Sn.morphAttributes.normal,S2=!!Sn.morphAttributes.
color,Sm=0;at.toneMapped&&(T!==null&&T.isXRRenderTarget!==!0||(Sm=M.toneMapping));let Tm=Sn.morphAttributes.position||Sn.morphAttributes.normal||Sn.morphAttributes.
color,T2=Tm!==void 0?Tm.length:0,ct=ce.get(at),w2=v.state.lights;if(le===!0&&(R===!0||ut!==E)){let ui=ut===E&&at.id===w;Qe.setState(at,ut,ui)}let bi=!1;
at.version===ct.__version?ct.needsLights&&ct.lightsStateVersion!==w2.state.version||ct.outputColorSpace!==Is||Je.isBatchedMesh&&ct.batching===!1?bi=!0:
Je.isBatchedMesh||ct.batching!==!0?Je.isBatchedMesh&&ct.batchingColor===!0&&Je.colorTexture===null||Je.isBatchedMesh&&ct.batchingColor===!1&&Je.colorTexture!==
null||Je.isInstancedMesh&&ct.instancing===!1?bi=!0:Je.isInstancedMesh||ct.instancing!==!0?Je.isSkinnedMesh&&ct.skinning===!1?bi=!0:Je.isSkinnedMesh||ct.
skinning!==!0?Je.isInstancedMesh&&ct.instancingColor===!0&&Je.instanceColor===null||Je.isInstancedMesh&&ct.instancingColor===!1&&Je.instanceColor!==null||
Je.isInstancedMesh&&ct.instancingMorph===!0&&Je.morphTexture===null||Je.isInstancedMesh&&ct.instancingMorph===!1&&Je.morphTexture!==null||ct.envMap!==
po||at.fog===!0&&ct.fog!==_i?bi=!0:ct.numClippingPlanes===void 0||ct.numClippingPlanes===Qe.numPlanes&&ct.numIntersection===Qe.numIntersection?(ct.vertexAlphas!==
bu||ct.vertexTangents!==Su||ct.morphTargets!==Tu||ct.morphNormals!==Vr||ct.morphColors!==S2||ct.toneMapping!==Sm||ct.morphTargetsCount!==T2)&&(bi=!0):
bi=!0:bi=!0:bi=!0:bi=!0:(bi=!0,ct.__version=at.version);let Ea=ct.currentProgram;bi===!0&&(Ea=Gl(at,On,Je));let wm=!1,Ls=!1,wu=!1,en=Ea.getUniforms(),
Hr=ct.uniforms;if(Y.useProgram(Ea.program)&&(wm=!0,Ls=!0,wu=!0),at.id!==w&&(w=at.id,Ls=!0),wm||E!==ut){Y.buffers.depth.getReversed()?(P.copy(ut.projectionMatrix),
(function(Ca){let Ft=Ca.elements;Ft[2]=.5*Ft[2]+.5*Ft[3],Ft[6]=.5*Ft[6]+.5*Ft[7],Ft[10]=.5*Ft[10]+.5*Ft[11],Ft[14]=.5*Ft[14]+.5*Ft[15]})(P),(function(Ca){
let Ft=Ca.elements;Ft[11]===-1?(Ft[10]=-Ft[10]-1,Ft[14]=-Ft[14]):(Ft[10]=-Ft[10],Ft[14]=1-Ft[14])})(P),en.setValue(K,"projectionMatrix",P)):en.setValue(
K,"projectionMatrix",ut.projectionMatrix),en.setValue(K,"viewMatrix",ut.matrixWorldInverse);let ui=en.map.cameraPosition;ui!==void 0&&ui.setValue(K,O.
setFromMatrixPosition(ut.matrixWorld)),he.logarithmicDepthBuffer&&en.setValue(K,"logDepthBufFC",2/(Math.log(ut.far+1)/Math.LN2)),(at.isMeshPhongMaterial||
at.isMeshToonMaterial||at.isMeshLambertMaterial||at.isMeshBasicMaterial||at.isMeshStandardMaterial||at.isShaderMaterial)&&en.setValue(K,"isOrthographi\
c",ut.isOrthographicCamera===!0),E!==ut&&(E=ut,Ls=!0,wu=!0)}if(Je.isSkinnedMesh){en.setOptional(K,Je,"bindMatrix"),en.setOptional(K,Je,"bindMatrixInve\
rse");let ui=Je.skeleton;ui&&(ui.boneTexture===null&&ui.computeBoneTexture(),en.setValue(K,"boneTexture",ui.boneTexture,de))}Je.isBatchedMesh&&(en.setOptional(
K,Je,"batchingTexture"),en.setValue(K,"batchingTexture",Je._matricesTexture,de),en.setOptional(K,Je,"batchingIdTexture"),en.setValue(K,"batchingIdText\
ure",Je._indirectTexture,de),en.setOptional(K,Je,"batchingColorTexture"),Je._colorsTexture!==null&&en.setValue(K,"batchingColorTexture",Je._colorsTexture,
de));let Au=Sn.morphAttributes;Au.position===void 0&&Au.normal===void 0&&Au.color===void 0||Me.update(Je,Sn,Ea),(Ls||ct.receiveShadow!==Je.receiveShadow)&&
(ct.receiveShadow=Je.receiveShadow,en.setValue(K,"receiveShadow",Je.receiveShadow)),at.isMeshGouraudMaterial&&at.envMap!==null&&(Hr.envMap.value=po,Hr.
flipEnvMap.value=po.isCubeTexture&&po.isRenderTargetTexture===!1?-1:1),at.isMeshStandardMaterial&&at.envMap===null&&On.environment!==null&&(Hr.envMapIntensity.
value=On.environmentIntensity),Ls&&(en.setValue(K,"toneMappingExposure",M.toneMappingExposure),ct.needsLights&&(Si=wu,(qi=Hr).ambientLightColor.needsUpdate=
Si,qi.lightProbe.needsUpdate=Si,qi.directionalLights.needsUpdate=Si,qi.directionalLightShadows.needsUpdate=Si,qi.pointLights.needsUpdate=Si,qi.pointLightShadows.
needsUpdate=Si,qi.spotLights.needsUpdate=Si,qi.spotLightShadows.needsUpdate=Si,qi.rectAreaLights.needsUpdate=Si,qi.hemisphereLights.needsUpdate=Si),_i&&
at.fog===!0&&me.refreshFogUniforms(Hr,_i),me.refreshMaterialUniforms(Hr,at,N,q,v.state.transmissionRenderTarget[ut.id]),Do.upload(K,_m(ct),Hr,de));var qi,
Si;if(at.isShaderMaterial&&at.uniformsNeedUpdate===!0&&(Do.upload(K,_m(ct),Hr,de),at.uniformsNeedUpdate=!1),at.isSpriteMaterial&&en.setValue(K,"center",
Je.center),en.setValue(K,"modelViewMatrix",Je.modelViewMatrix),en.setValue(K,"normalMatrix",Je.normalMatrix),en.setValue(K,"modelMatrix",Je.matrixWorld),
at.isShaderMaterial||at.isRawShaderMaterial){let ui=at.uniformsGroups;for(let Ca=0,Ft=ui.length;Ca<Ft;Ca++){let Am=ui[Ca];bn.update(Am,Ea),bn.bind(Am,
Ea)}}return Ea})(B,te,oe,pe,re);Y.setMaterial(pe,Ie);let Ve=oe.index,et=1;if(pe.wireframe===!0){if(Ve=ke.getWireframeAttribute(oe),Ve===void 0)return;
et=2}let tt=oe.drawRange,He=oe.attributes.position,st=tt.start*et,Yt=(tt.start+tt.count)*et;xe!==null&&(st=Math.max(st,xe.start*et),Yt=Math.min(Yt,(xe.
start+xe.count)*et)),Ve!==null?(st=Math.max(st,0),Yt=Math.min(Yt,Ve.count)):He!=null&&(st=Math.max(st,0),Yt=Math.min(Yt,He.count));let Nt=Yt-st;if(Nt<
0||Nt===1/0)return;let un;rn.setup(re,pe,Be,oe,Ve);let Bt=nn;if(Ve!==null&&(un=Ue.get(Ve),Bt=Tt,Bt.setIndex(un)),re.isMesh)pe.wireframe===!0?(Y.setLineWidth(
pe.wireframeLinewidth*X()),Bt.setMode(K.LINES)):Bt.setMode(K.TRIANGLES);else if(re.isLine){let ut=pe.linewidth;ut===void 0&&(ut=1),Y.setLineWidth(ut*X()),
re.isLineSegments?Bt.setMode(K.LINES):re.isLineLoop?Bt.setMode(K.LINE_LOOP):Bt.setMode(K.LINE_STRIP)}else re.isPoints?Bt.setMode(K.POINTS):re.isSprite&&
Bt.setMode(K.TRIANGLES);if(re.isBatchedMesh)if(re._multiDrawInstances!==null)Bt.renderMultiDrawInstances(re._multiDrawStarts,re._multiDrawCounts,re._multiDrawCount,
re._multiDrawInstances);else if(J.get("WEBGL_multi_draw"))Bt.renderMultiDraw(re._multiDrawStarts,re._multiDrawCounts,re._multiDrawCount);else{let ut=re.
_multiDrawStarts,On=re._multiDrawCounts,Sn=re._multiDrawCount,at=Ve?Ue.get(Ve).bytesPerElement:1,Je=ce.get(pe).currentProgram.getUniforms();for(let _i=0;_i<
Sn;_i++)Je.setValue(K,"_gl_DrawID",_i),Bt.render(ut[_i]/at,On[_i])}else if(re.isInstancedMesh)Bt.renderInstances(st,Nt,re.count);else if(oe.isInstancedBufferGeometry){
let ut=oe._maxInstanceCount!==void 0?oe._maxInstanceCount:1/0,On=Math.min(oe.instanceCount,ut);Bt.renderInstances(st,Nt,On)}else Bt.render(st,Nt)},this.
compile=function(B,te,oe=null){oe===null&&(oe=B),v=Xe.get(oe),v.init(te),y.push(v),oe.traverseVisible((function(re){re.isLight&&re.layers.test(te.layers)&&
(v.pushLight(re),re.castShadow&&v.pushShadow(re))})),B!==oe&&B.traverseVisible((function(re){re.isLight&&re.layers.test(te.layers)&&(v.pushLight(re),re.
castShadow&&v.pushShadow(re))})),v.setupLights();let pe=new Set;return B.traverse((function(re){if(!(re.isMesh||re.isPoints||re.isLine||re.isSprite))return;
let xe=re.material;if(xe)if(Array.isArray(xe))for(let Ie=0;Ie<xe.length;Ie++){let Be=xe[Ie];mm(Be,oe,re),pe.add(Be)}else mm(xe,oe,re),pe.add(xe)})),y.
pop(),v=null,pe},this.compileAsync=function(B,te,oe=null){let pe=this.compile(B,te,oe);return new Promise((re=>{function xe(){pe.forEach((function(Ie){
ce.get(Ie).currentProgram.isReady()&&pe.delete(Ie)})),pe.size!==0?setTimeout(xe,10):re(B)}J.get("KHR_parallel_shader_compile")!==null?xe():setTimeout(
xe,10)}))};let yu=null;function gm(){Aa.stop()}function vm(){Aa.start()}let Aa=new K0;function Mu(B,te,oe,pe){if(B.visible===!1)return;if(B.layers.test(
te.layers)){if(B.isGroup)oe=B.renderOrder;else if(B.isLOD)B.autoUpdate===!0&&B.update(te);else if(B.isLight)v.pushLight(B),B.castShadow&&v.pushShadow(
B);else if(B.isSprite){if(!B.frustumCulled||fe.intersectsSprite(B)){pe&&D.setFromMatrixPosition(B.matrixWorld).applyMatrix4(z);let xe=lt.update(B),Ie=B.
material;Ie.visible&&f.push(B,xe,Ie,oe,D.z,null)}}else if((B.isMesh||B.isLine||B.isPoints)&&(!B.frustumCulled||fe.intersectsObject(B))){let xe=lt.update(
B),Ie=B.material;if(pe&&(B.boundingSphere!==void 0?(B.boundingSphere===null&&B.computeBoundingSphere(),D.copy(B.boundingSphere.center)):(xe.boundingSphere===
null&&xe.computeBoundingSphere(),D.copy(xe.boundingSphere.center)),D.applyMatrix4(B.matrixWorld).applyMatrix4(z)),Array.isArray(Ie)){let Be=xe.groups;
for(let Ve=0,et=Be.length;Ve<et;Ve++){let tt=Be[Ve],He=Ie[tt.materialIndex];He&&He.visible&&f.push(B,xe,He,oe,D.z,tt)}}else Ie.visible&&f.push(B,xe,Ie,
oe,D.z,null)}}let re=B.children;for(let xe=0,Ie=re.length;xe<Ie;xe++)Mu(re[xe],te,oe,pe)}function xm(B,te,oe,pe){let re=B.opaque,xe=B.transmissive,Ie=B.
transparent;v.setupLightsView(oe),le===!0&&Qe.setGlobalState(M.clippingPlanes,oe),pe&&Y.viewport(A.copy(pe)),re.length>0&&Fl(re,te,oe),xe.length>0&&Fl(
xe,te,oe),Ie.length>0&&Fl(Ie,te,oe),Y.buffers.depth.setTest(!0),Y.buffers.depth.setMask(!0),Y.buffers.color.setMask(!0),Y.setPolygonOffset(!1)}function ym(B,te,oe,pe){
if((oe.isScene===!0?oe.overrideMaterial:null)!==null)return;v.state.transmissionRenderTarget[pe.id]===void 0&&(v.state.transmissionRenderTarget[pe.id]=
new ri(1,1,{generateMipmaps:!0,type:J.has("EXT_color_buffer_half_float")||J.has("EXT_color_buffer_float")?ta:Qi,minFilter:Lo,samples:4,stencilBuffer:a,
resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:mt.workingColorSpace}));let re=v.state.transmissionRenderTarget[pe.id],xe=pe.viewport||A;re.setSize(
xe.z,xe.w);let Ie=M.getRenderTarget();M.setRenderTarget(re),M.getClearColor(V),H=M.getClearAlpha(),H<1&&M.setClearColor(16777215,.5),M.clear(),I&&Ge.render(
oe);let Be=M.toneMapping;M.toneMapping=0;let Ve=pe.viewport;if(pe.viewport!==void 0&&(pe.viewport=void 0),v.setupLightsView(pe),le===!0&&Qe.setGlobalState(
M.clippingPlanes,pe),Fl(B,oe,pe),de.updateMultisampleRenderTarget(re),de.updateRenderTargetMipmap(re),J.has("WEBGL_multisampled_render_to_texture")===
!1){let et=!1;for(let tt=0,He=te.length;tt<He;tt++){let st=te[tt],Yt=st.object,Nt=st.geometry,un=st.material,Bt=st.group;if(un.side===2&&Yt.layers.test(
pe.layers)){let ut=un.side;un.side=1,un.needsUpdate=!0,Mm(Yt,oe,pe,Nt,un,Bt),un.side=ut,un.needsUpdate=!0,et=!0}}et===!0&&(de.updateMultisampleRenderTarget(
re),de.updateRenderTargetMipmap(re))}M.setRenderTarget(Ie),M.setClearColor(V,H),Ve!==void 0&&(pe.viewport=Ve),M.toneMapping=Be}function Fl(B,te,oe){let pe=te.
isScene===!0?te.overrideMaterial:null;for(let re=0,xe=B.length;re<xe;re++){let Ie=B[re],Be=Ie.object,Ve=Ie.geometry,et=pe===null?Ie.material:pe,tt=Ie.
group;Be.layers.test(oe.layers)&&Mm(Be,te,oe,Ve,et,tt)}}function Mm(B,te,oe,pe,re,xe){B.onBeforeRender(M,te,oe,pe,re,xe),B.modelViewMatrix.multiplyMatrices(
oe.matrixWorldInverse,B.matrixWorld),B.normalMatrix.getNormalMatrix(B.modelViewMatrix),re.onBeforeRender(M,te,oe,pe,B,xe),re.transparent===!0&&re.side===
2&&re.forceSinglePass===!1?(re.side=1,re.needsUpdate=!0,M.renderBufferDirect(oe,te,pe,re,B,xe),re.side=0,re.needsUpdate=!0,M.renderBufferDirect(oe,te,
pe,re,B,xe),re.side=2):M.renderBufferDirect(oe,te,pe,re,B,xe),B.onAfterRender(M,te,oe,pe,re,xe)}function Gl(B,te,oe){te.isScene!==!0&&(te=k);let pe=ce.
get(B),re=v.state.lights,xe=v.state.shadowsArray,Ie=re.state.version,Be=rt.getParameters(B,re.state,xe,te,oe),Ve=rt.getProgramCacheKey(Be),et=pe.programs;
pe.environment=B.isMeshStandardMaterial?te.environment:null,pe.fog=te.fog,pe.envMap=(B.isMeshStandardMaterial?Ce:Pe).get(B.envMap||pe.environment),pe.
envMapRotation=pe.environment!==null&&B.envMap===null?te.environmentRotation:B.envMapRotation,et===void 0&&(B.addEventListener("dispose",fm),et=new Map,
pe.programs=et);let tt=et.get(Ve);if(tt!==void 0){if(pe.currentProgram===tt&&pe.lightsStateVersion===Ie)return bm(B,Be),tt}else Be.uniforms=rt.getUniforms(
B),B.onBeforeCompile(Be,M),tt=rt.acquireProgram(Be,Ve),et.set(Ve,tt),pe.uniforms=Be.uniforms;let He=pe.uniforms;return(B.isShaderMaterial||B.isRawShaderMaterial)&&
B.clipping!==!0||(He.clippingPlanes=Qe.uniform),bm(B,Be),pe.needsLights=(function(st){return st.isMeshLambertMaterial||st.isMeshToonMaterial||st.isMeshPhongMaterial||
st.isMeshStandardMaterial||st.isShadowMaterial||st.isShaderMaterial&&st.lights===!0})(B),pe.lightsStateVersion=Ie,pe.needsLights&&(He.ambientLightColor.
value=re.state.ambient,He.lightProbe.value=re.state.probe,He.directionalLights.value=re.state.directional,He.directionalLightShadows.value=re.state.directionalShadow,
He.spotLights.value=re.state.spot,He.spotLightShadows.value=re.state.spotShadow,He.rectAreaLights.value=re.state.rectArea,He.ltc_1.value=re.state.rectAreaLTC1,
He.ltc_2.value=re.state.rectAreaLTC2,He.pointLights.value=re.state.point,He.pointLightShadows.value=re.state.pointShadow,He.hemisphereLights.value=re.
state.hemi,He.directionalShadowMap.value=re.state.directionalShadowMap,He.directionalShadowMatrix.value=re.state.directionalShadowMatrix,He.spotShadowMap.
value=re.state.spotShadowMap,He.spotLightMatrix.value=re.state.spotLightMatrix,He.spotLightMap.value=re.state.spotLightMap,He.pointShadowMap.value=re.
state.pointShadowMap,He.pointShadowMatrix.value=re.state.pointShadowMatrix),pe.currentProgram=tt,pe.uniformsList=null,tt}function _m(B){if(B.uniformsList===
null){let te=B.currentProgram.getUniforms();B.uniformsList=Do.seqWithValue(te.seq,B.uniforms)}return B.uniformsList}function bm(B,te){let oe=ce.get(B);
oe.outputColorSpace=te.outputColorSpace,oe.batching=te.batching,oe.batchingColor=te.batchingColor,oe.instancing=te.instancing,oe.instancingColor=te.instancingColor,
oe.instancingMorph=te.instancingMorph,oe.skinning=te.skinning,oe.morphTargets=te.morphTargets,oe.morphNormals=te.morphNormals,oe.morphColors=te.morphColors,
oe.morphTargetsCount=te.morphTargetsCount,oe.numClippingPlanes=te.numClippingPlanes,oe.numIntersection=te.numClipIntersection,oe.vertexAlphas=te.vertexAlphas,
oe.vertexTangents=te.vertexTangents,oe.toneMapping=te.toneMapping}Aa.setAnimationLoop((function(B){yu&&yu(B)})),typeof self<"u"&&Aa.setContext(self),this.
setAnimationLoop=function(B){yu=B,Ht.setAnimationLoop(B),B===null?Aa.stop():Aa.start()},Ht.addEventListener("sessionstart",gm),Ht.addEventListener("se\
ssionend",vm),this.render=function(B,te){if(te!==void 0&&te.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an inst\
ance of THREE.Camera.");if(b===!0)return;if(B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),te.parent===null&&te.matrixWorldAutoUpdate===!0&&te.updateMatrixWorld(),
Ht.enabled===!0&&Ht.isPresenting===!0&&(Ht.cameraAutoUpdate===!0&&Ht.updateCamera(te),te=Ht.getCamera()),B.isScene===!0&&B.onBeforeRender(M,B,te,T),v=
Xe.get(B,y.length),v.init(te),y.push(v),z.multiplyMatrices(te.projectionMatrix,te.matrixWorldInverse),fe.setFromProjectionMatrix(z),R=this.localClippingEnabled,
le=Qe.init(this.clippingPlanes,R),f=ze.get(B,x.length),f.init(),x.push(f),Ht.enabled===!0&&Ht.isPresenting===!0){let xe=M.xr.getDepthSensingMesh();xe!==
null&&Mu(xe,te,-1/0,M.sortObjects)}Mu(B,te,0,M.sortObjects),f.finish(),M.sortObjects===!0&&f.sort(Z,ee),I=Ht.enabled===!1||Ht.isPresenting===!1||Ht.hasDepthSensing()===
!1,I&&Ge.addToRenderList(f,B),this.info.render.frame++,le===!0&&Qe.beginShadows();let oe=v.state.shadowsArray;Ae.render(oe,B,te),le===!0&&Qe.endShadows(),
this.info.autoReset===!0&&this.info.reset();let pe=f.opaque,re=f.transmissive;if(v.setupLights(),te.isArrayCamera){let xe=te.cameras;if(re.length>0)for(let Ie=0,
Be=xe.length;Ie<Be;Ie++)ym(pe,re,B,xe[Ie]);I&&Ge.render(B);for(let Ie=0,Be=xe.length;Ie<Be;Ie++){let Ve=xe[Ie];xm(f,B,Ve,Ve.viewport)}}else re.length>
0&&ym(pe,re,B,te),I&&Ge.render(B),xm(f,B,te);T!==null&&(de.updateMultisampleRenderTarget(T),de.updateRenderTargetMipmap(T)),B.isScene===!0&&B.onAfterRender(
M,B,te),rn.resetDefaultState(),w=-1,E=null,y.pop(),y.length>0?(v=y[y.length-1],le===!0&&Qe.setGlobalState(M.clippingPlanes,v.state.camera)):v=null,x.pop(),
f=x.length>0?x[x.length-1]:null},this.getActiveCubeFace=function(){return _},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){
return T},this.setRenderTargetTextures=function(B,te,oe){ce.get(B.texture).__webglTexture=te,ce.get(B.depthTexture).__webglTexture=oe;let pe=ce.get(B);
pe.__hasExternalTextures=!0,pe.__autoAllocateDepthBuffer=oe===void 0,pe.__autoAllocateDepthBuffer||J.has("WEBGL_multisampled_render_to_texture")===!0&&
(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),pe.__useRenderToTexture=!1)},this.
setRenderTargetFramebuffer=function(B,te){let oe=ce.get(B);oe.__webglFramebuffer=te,oe.__useDefaultFramebuffer=te===void 0},this.setRenderTarget=function(B,te=0,oe=0){
T=B,_=te,S=oe;let pe=!0,re=null,xe=!1,Ie=!1;if(B){let Be=ce.get(B);if(Be.__useDefaultFramebuffer!==void 0)Y.bindFramebuffer(K.FRAMEBUFFER,null),pe=!1;else if(Be.
__webglFramebuffer===void 0)de.setupRenderTarget(B);else if(Be.__hasExternalTextures)de.rebindTextures(B,ce.get(B.texture).__webglTexture,ce.get(B.depthTexture).
__webglTexture);else if(B.depthBuffer){let tt=B.depthTexture;if(Be.__boundDepthTexture!==tt){if(tt!==null&&ce.has(tt)&&(B.width!==tt.image.width||B.height!==
tt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");de.setupDepthRenderbuffer(B)}}let Ve=B.
texture;(Ve.isData3DTexture||Ve.isDataArrayTexture||Ve.isCompressedArrayTexture)&&(Ie=!0);let et=ce.get(B).__webglFramebuffer;B.isWebGLCubeRenderTarget?
(re=Array.isArray(et[te])?et[te][oe]:et[te],xe=!0):re=B.samples>0&&de.useMultisampledRTT(B)===!1?ce.get(B).__webglMultisampledFramebuffer:Array.isArray(
et)?et[oe]:et,A.copy(B.viewport),C.copy(B.scissor),U=B.scissorTest}else A.copy(Q).multiplyScalar(N).floor(),C.copy(j).multiplyScalar(N).floor(),U=ne;if(Y.
bindFramebuffer(K.FRAMEBUFFER,re)&&pe&&Y.drawBuffers(B,re),Y.viewport(A),Y.scissor(C),Y.setScissorTest(U),xe){let Be=ce.get(B.texture);K.framebufferTexture2D(
K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_CUBE_MAP_POSITIVE_X+te,Be.__webglTexture,oe)}else if(Ie){let Be=ce.get(B.texture),Ve=te||0;K.framebufferTextureLayer(
K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,Be.__webglTexture,oe||0,Ve)}w=-1},this.readRenderTargetPixels=function(B,te,oe,pe,re,xe,Ie){if(!B||!B.isWebGLRenderTarget)
return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Be=ce.get(B).__webglFramebuffer;
if(B.isWebGLCubeRenderTarget&&Ie!==void 0&&(Be=Be[Ie]),Be){Y.bindFramebuffer(K.FRAMEBUFFER,Be);try{let Ve=B.texture,et=Ve.format,tt=Ve.type;if(!he.textureFormatReadable(
et))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(!he.textureTypeReadable(
tt))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");te>=
0&&te<=B.width-pe&&oe>=0&&oe<=B.height-re&&K.readPixels(te,oe,pe,re,Ke.convert(et),Ke.convert(tt),xe)}finally{let Ve=T!==null?ce.get(T).__webglFramebuffer:
null;Y.bindFramebuffer(K.FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(B,te,oe,pe,re,xe,Ie){if(!B||!B.isWebGLRenderTarget)throw new Error(
"THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Be=ce.get(B).__webglFramebuffer;if(B.isWebGLCubeRenderTarget&&
Ie!==void 0&&(Be=Be[Ie]),Be){let Ve=B.texture,et=Ve.format,tt=Ve.type;if(!he.textureFormatReadable(et))throw new Error("THREE.WebGLRenderer.readRender\
TargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!he.textureTypeReadable(tt))throw new Error("THREE.WebGLRenderer\
.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(te>=0&&te<=B.width-pe&&oe>=0&&oe<=B.height-
re){Y.bindFramebuffer(K.FRAMEBUFFER,Be);let He=K.createBuffer();K.bindBuffer(K.PIXEL_PACK_BUFFER,He),K.bufferData(K.PIXEL_PACK_BUFFER,xe.byteLength,K.
STREAM_READ),K.readPixels(te,oe,pe,re,Ke.convert(et),Ke.convert(tt),0);let st=T!==null?ce.get(T).__webglFramebuffer:null;Y.bindFramebuffer(K.FRAMEBUFFER,
st);let Yt=K.fenceSync(K.SYNC_GPU_COMMANDS_COMPLETE,0);return K.flush(),await(function(Nt,un,Bt){return new Promise((function(ut,On){setTimeout((function Sn(){
switch(Nt.clientWaitSync(un,Nt.SYNC_FLUSH_COMMANDS_BIT,0)){case Nt.WAIT_FAILED:On();break;case Nt.TIMEOUT_EXPIRED:setTimeout(Sn,Bt);break;default:ut()}}),
Bt)}))})(K,Yt,4),K.bindBuffer(K.PIXEL_PACK_BUFFER,He),K.getBufferSubData(K.PIXEL_PACK_BUFFER,0,xe),K.deleteBuffer(He),K.deleteSync(Yt),xe}throw new Error(
"THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(B,te=null,oe=0){B.
isTexture!==!0&&(Ws("WebGLRenderer: copyFramebufferToTexture function signature has changed."),te=arguments[0]||null,B=arguments[1]);let pe=Math.pow(2,
-oe),re=Math.floor(B.image.width*pe),xe=Math.floor(B.image.height*pe),Ie=te!==null?te.x:0,Be=te!==null?te.y:0;de.setTexture2D(B,0),K.copyTexSubImage2D(
K.TEXTURE_2D,oe,0,0,Ie,Be,re,xe),Y.unbindTexture()},this.copyTextureToTexture=function(B,te,oe=null,pe=null,re=0){let xe,Ie,Be,Ve,et,tt,He,st,Yt;B.isTexture!==
!0&&(Ws("WebGLRenderer: copyTextureToTexture function signature has changed."),pe=arguments[0]||null,B=arguments[1],te=arguments[2],re=arguments[3]||0,
oe=null);let Nt=B.isCompressedTexture?B.mipmaps[re]:B.image;oe!==null?(xe=oe.max.x-oe.min.x,Ie=oe.max.y-oe.min.y,Be=oe.isBox3?oe.max.z-oe.min.z:1,Ve=oe.
min.x,et=oe.min.y,tt=oe.isBox3?oe.min.z:0):(xe=Nt.width,Ie=Nt.height,Be=Nt.depth||1,Ve=0,et=0,tt=0),pe!==null?(He=pe.x,st=pe.y,Yt=pe.z):(He=0,st=0,Yt=
0);let un=Ke.convert(te.format),Bt=Ke.convert(te.type),ut;te.isData3DTexture?(de.setTexture3D(te,0),ut=K.TEXTURE_3D):te.isDataArrayTexture||te.isCompressedArrayTexture?
(de.setTexture2DArray(te,0),ut=K.TEXTURE_2D_ARRAY):(de.setTexture2D(te,0),ut=K.TEXTURE_2D),K.pixelStorei(K.UNPACK_FLIP_Y_WEBGL,te.flipY),K.pixelStorei(
K.UNPACK_PREMULTIPLY_ALPHA_WEBGL,te.premultiplyAlpha),K.pixelStorei(K.UNPACK_ALIGNMENT,te.unpackAlignment);let On=K.getParameter(K.UNPACK_ROW_LENGTH),
Sn=K.getParameter(K.UNPACK_IMAGE_HEIGHT),at=K.getParameter(K.UNPACK_SKIP_PIXELS),Je=K.getParameter(K.UNPACK_SKIP_ROWS),_i=K.getParameter(K.UNPACK_SKIP_IMAGES);
K.pixelStorei(K.UNPACK_ROW_LENGTH,Nt.width),K.pixelStorei(K.UNPACK_IMAGE_HEIGHT,Nt.height),K.pixelStorei(K.UNPACK_SKIP_PIXELS,Ve),K.pixelStorei(K.UNPACK_SKIP_ROWS,
et),K.pixelStorei(K.UNPACK_SKIP_IMAGES,tt);let _u=B.isDataArrayTexture||B.isData3DTexture,Is=te.isDataArrayTexture||te.isData3DTexture;if(B.isRenderTargetTexture||
B.isDepthTexture){let po=ce.get(B),bu=ce.get(te),Su=ce.get(po.__renderTarget),Tu=ce.get(bu.__renderTarget);Y.bindFramebuffer(K.READ_FRAMEBUFFER,Su.__webglFramebuffer),
Y.bindFramebuffer(K.DRAW_FRAMEBUFFER,Tu.__webglFramebuffer);for(let Vr=0;Vr<Be;Vr++)_u&&K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,
ce.get(B).__webglTexture,re,tt+Vr),B.isDepthTexture?(Is&&K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,ce.get(te).__webglTexture,re,
Yt+Vr),K.blitFramebuffer(Ve,et,xe,Ie,He,st,xe,Ie,K.DEPTH_BUFFER_BIT,K.NEAREST)):Is?K.copyTexSubImage3D(ut,re,He,st,Yt+Vr,Ve,et,xe,Ie):K.copyTexSubImage2D(
ut,re,He,st,Yt+Vr,Ve,et,xe,Ie);Y.bindFramebuffer(K.READ_FRAMEBUFFER,null),Y.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else Is?B.isDataTexture||B.isData3DTexture?
K.texSubImage3D(ut,re,He,st,Yt,xe,Ie,Be,un,Bt,Nt.data):te.isCompressedArrayTexture?K.compressedTexSubImage3D(ut,re,He,st,Yt,xe,Ie,Be,un,Nt.data):K.texSubImage3D(
ut,re,He,st,Yt,xe,Ie,Be,un,Bt,Nt):B.isDataTexture?K.texSubImage2D(K.TEXTURE_2D,re,He,st,xe,Ie,un,Bt,Nt.data):B.isCompressedTexture?K.compressedTexSubImage2D(
K.TEXTURE_2D,re,He,st,Nt.width,Nt.height,un,Nt.data):K.texSubImage2D(K.TEXTURE_2D,re,He,st,xe,Ie,un,Bt,Nt);K.pixelStorei(K.UNPACK_ROW_LENGTH,On),K.pixelStorei(
K.UNPACK_IMAGE_HEIGHT,Sn),K.pixelStorei(K.UNPACK_SKIP_PIXELS,at),K.pixelStorei(K.UNPACK_SKIP_ROWS,Je),K.pixelStorei(K.UNPACK_SKIP_IMAGES,_i),re===0&&te.
generateMipmaps&&K.generateMipmap(ut),Y.unbindTexture()},this.copyTextureToTexture3D=function(B,te,oe=null,pe=null,re=0){return B.isTexture!==!0&&(Ws(
"WebGLRenderer: copyTextureToTexture3D function signature has changed."),oe=arguments[0]||null,pe=arguments[1]||null,B=arguments[2],te=arguments[3],re=
arguments[4]||0),Ws('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(
B,te,oe,pe,re)},this.initRenderTarget=function(B){ce.get(B).__webglFramebuffer===void 0&&de.setupRenderTarget(B)},this.initTexture=function(B){B.isCubeTexture?
de.setTextureCube(B,0):B.isData3DTexture?de.setTexture3D(B,0):B.isDataArrayTexture||B.isCompressedArrayTexture?de.setTexture2DArray(B,0):de.setTexture2D(
B,0),Y.unbindTexture()},this.resetState=function(){_=0,S=0,T=null,Y.reset(),rn.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(
new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ko}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){
this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=mt._getUnpackColorSpace()}};var Dc=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new be(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,
this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Qs=class extends yn{constructor(){super(),
this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.
backgroundRotation=new It,this.environmentIntensity=1,this.environmentRotation=new It,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.
dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.
environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.
backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.
copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){
let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),
this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.
environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},
ap=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=kd,this.updateRanges=[],
this.version=0,this.uuid=xr()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.
updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=
e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,a=this.stride;r<a;r++)this.array[e+r]=t.array[i+
r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.
array.buffer._uuid=xr()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.
array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.
onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=xr()),
e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.
uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Nn=new L,Uc=class n{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=
!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){
this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Nn.fromBufferAttribute(this,t),Nn.applyMatrix4(e),this.setXYZ(t,Nn.x,Nn.
y,Nn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Nn.fromBufferAttribute(this,t),Nn.applyNormalMatrix(e),this.setXYZ(t,Nn.x,Nn.
y,Nn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Nn.fromBufferAttribute(this,t),Nn.transformDirection(e),this.setXYZ(t,Nn.x,
Nn.y,Nn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=Yi(i,this.array)),i}setComponent(e,t,i){
return this.normalized&&(i=Pt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=Pt(t,this.array)),
this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Pt(t,this.array)),this.data.array[e*this.data.stride+this.
offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.
normalized&&(t=Pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];
return this.normalized&&(t=Yi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Yi(t,this.array)),
t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Yi(t,this.array)),t}getW(e){let t=this.data.array[e*this.
data.stride+this.offset+3];return this.normalized&&(t=Yi(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Pt(
t,this.array),i=Pt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&
(t=Pt(t,this.array),i=Pt(i,this.array),r=Pt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,a){
return e=e*this.data.stride+this.offset,this.normalized&&(t=Pt(t,this.array),i=Pt(i,this.array),r=Pt(r,this.array),a=Pt(a,this.array)),this.data.array[e+
0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=a,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.c\
lone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.
offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[r+a])}return new ht(new this.array.constructor(t),this.itemSize,this.normalized)}return e.
interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.
clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.Interleave\
dBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*
this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[r+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,
array:t,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.
interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,
normalized:this.normalized}}},Mr=class extends $r{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=
new be(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.
copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,
this}},Eo,Gs=new L,Co=new L,Ro=new L,Po=new se,ks=new se,n1=new Re,lc=new L,Vs=new L,cc=new L,_0=new se,nd=new se,b0=new se,Qr=class extends yn{constructor(e=new Mr){
if(super(),this.isSprite=!0,this.type="Sprite",Eo===void 0){Eo=new Le;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new ap(
t,5);Eo.setIndex([0,1,2,0,2,3]),Eo.setAttribute("position",new Uc(i,3,0,!1)),Eo.setAttribute("uv",new Uc(i,2,3,!1))}this.geometry=Eo,this.material=e,this.
center=new se(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites\
.'),Co.setFromMatrixScale(this.matrixWorld),n1.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),
Ro.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Co.multiplyScalar(-Ro.z);let i=this.material.
rotation,r,a;i!==0&&(a=Math.cos(i),r=Math.sin(i));let o=this.center;hc(lc.set(-.5,-.5,0),Ro,o,Co,r,a),hc(Vs.set(.5,-.5,0),Ro,o,Co,r,a),hc(cc.set(.5,.5,
0),Ro,o,Co,r,a),_0.set(0,0),nd.set(1,0),b0.set(1,1);let s=e.ray.intersectTriangle(lc,Vs,cc,!1,Gs);if(s===null&&(hc(Vs.set(-.5,.5,0),Ro,o,Co,r,a),nd.set(
0,1),s=e.ray.intersectTriangle(lc,cc,Vs,!1,Gs),s===null))return;let l=e.ray.origin.distanceTo(Gs);l<e.near||l>e.far||t.push({distance:l,point:Gs.clone(),
uv:vr.getInterpolation(Gs,lc,Vs,cc,_0,nd,b0,new se),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),
this.material=e.material,this}};function hc(n,e,t,i,r,a){Po.subVectors(n,t).addScalar(.5).multiply(i),r!==void 0?(ks.x=a*Po.x-r*Po.y,ks.y=r*Po.x+a*Po.
y):ks.copy(Po),n.copy(e),n.x+=ks.x,n.y+=ks.y,n.applyMatrix4(n1)}var KS=new L,$S=new L;var QS=new L,eT=new wt,tT=new wt,nT=new L,iT=new Re,rT=new L,aT=new Pi,oT=new Re,sT=new Vo;var op=class extends Vn{constructor(e=null,t=1,i=1,r,a,o,s,l,c=1003,h=1003,d,u){super(null,o,s,l,c,h,r,a,d,u),this.isDataTexture=!0,this.image={data:e,
width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},lT=new Re,cT=new Re;var Bc=class extends ht{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.
meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,
e}},zo=new Re,S0=new Re,uc=[],T0=new Ri,Ky=new Re,Hs=new ye,Xs=new Pi,on=class extends ye{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=
new Bc(new Float32Array(16*i),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<
i;r++)this.setMatrixAt(r,Ky)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ri),e.boundingBox===
null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,zo),T0.copy(e.boundingBox).applyMatrix4(zo),this.boundingBox.
union(T0)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Pi),e.boundingSphere===null&&e.
computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,zo),Xs.copy(e.boundingSphere).applyMatrix4(zo),this.boundingSphere.
union(Xs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),
e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),
e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){
t.fromArray(this.instanceMatrix.array,16*e)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,a=e*(i.length+1)+1;for(let o=0;o<
i.length;o++)i[o]=r[a+o]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(Hs.geometry=this.geometry,Hs.material=this.material,Hs.material!==void 0&&
(this.boundingSphere===null&&this.computeBoundingSphere(),Xs.copy(this.boundingSphere),Xs.applyMatrix4(i),e.ray.intersectsSphere(Xs)!==!1))for(let a=0;a<
r;a++){this.getMatrixAt(a,zo),S0.multiplyMatrices(i,zo),Hs.matrixWorld=S0,Hs.raycast(e,uc);for(let o=0,s=uc.length;o<s;o++){let l=uc[o];l.instanceId=a,
l.object=this,t.push(l)}uc.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Bc(new Float32Array(3*this.instanceMatrix.count).
fill(1),3)),t.toArray(this.instanceColor.array,3*e)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,16*e)}setMorphAt(e,t){let i=t.morphTargetInfluences,
r=i.length+1;this.morphTexture===null&&(this.morphTexture=new op(new Float32Array(r*this.count),r,this.count,Np,Ji));let a=this.morphTexture.source.data.
data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let s=this.geometry.morphTargetsRelative?1:1-o,l=r*e;a[l]=s,a.set(i,l+1)}updateMorphTargets(){}dispose(){return this.
dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var sp=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,i,r){let a=this.pool,o=this.list;this.index>=a.length&&a.push({start:-1,count:-1,
z:-1,index:-1});let s=a[this.index];o.push(s),this.index++,s.start=e,s.count=t,s.z=i,s.index=r}reset(){this.list.length=0,this.index=0}},hT=new Re,uT=new be(
1,1,1),dT=new Xo,pT=new Ri,fT=new Pi,mT=new L,gT=new L,vT=new L,xT=new sp,yT=new ye;var MT=new L,_T=new L,bT=new Re,ST=new Vo,TT=new Pi,wT=new L,AT=new L;var ET=new L,CT=new L;var RT=new Re,PT=new Vo,zT=new Pi,IT=new L;var Fc=class extends Vn{constructor(e,t,i,r,a,o,s,l,c){super(e,t,i,r,a,o,s,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},pi=class{constructor(){this.
type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(
e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=
e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&
this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),a=0;t.push(0);for(let o=1;o<=
e;o++)i=this.getPoint(o/e),a+=i.distanceTo(r),t.push(a),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){
let i=this.getLengths(),r=0,a=i.length,o;o=t||e*i[a-1];let s,l=0,c=a-1;for(;l<=c;)if(r=Math.floor(l+(c-l)/2),s=i[r]-o,s<0)l=r+1;else{if(!(s>0)){c=r;break}
c=r-1}if(r=c,i[r]===o)return r/(a-1);let h=i[r];return(r+(o-h)/(i[r+1]-h))/(a-1)}getTangent(e,t){let r=e-1e-4,a=e+1e-4;r<0&&(r=0),a>1&&(a=1);let o=this.
getPoint(r),s=this.getPoint(a),l=t||(o.isVector2?new se:new L);return l.copy(s).sub(o).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.
getTangent(i,t)}computeFrenetFrames(e,t){let i=new L,r=[],a=[],o=[],s=new L,l=new Re;for(let p=0;p<=e;p++){let m=p/e;r[p]=this.getTangentAt(m,new L)}a[0]=
new L,o[0]=new L;let c=Number.MAX_VALUE,h=Math.abs(r[0].x),d=Math.abs(r[0].y),u=Math.abs(r[0].z);h<=c&&(c=h,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),u<=
c&&i.set(0,0,1),s.crossVectors(r[0],i).normalize(),a[0].crossVectors(r[0],s),o[0].crossVectors(r[0],a[0]);for(let p=1;p<=e;p++){if(a[p]=a[p-1].clone(),
o[p]=o[p-1].clone(),s.crossVectors(r[p-1],r[p]),s.length()>Number.EPSILON){s.normalize();let m=Math.acos(xn(r[p-1].dot(r[p]),-1,1));a[p].applyMatrix4(
l.makeRotationAxis(s,m))}o[p].crossVectors(r[p],a[p])}if(t===!0){let p=Math.acos(xn(a[0].dot(a[e]),-1,1));p/=e,r[0].dot(s.crossVectors(a[0],a[e]))>0&&
(p=-p);for(let m=1;m<=e;m++)a[m].applyMatrix4(l.makeRotationAxis(r[m],p*m)),o[m].crossVectors(r[m],a[m])}return{tangents:r,normals:a,binormals:o}}clone(){
return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"\
Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.
arcLengthDivisions,this}},el=class extends pi{constructor(e=0,t=0,i=1,r=1,a=0,o=2*Math.PI,s=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseC\
urve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=a,this.aEndAngle=o,this.aClockwise=s,this.aRotation=l}getPoint(e,t=new se){let i=t,
r=2*Math.PI,a=this.aEndAngle-this.aStartAngle,o=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=r;for(;a>r;)a-=r;a<Number.EPSILON&&(a=o?0:r),this.aClockwise!==
!0||o||(a===r?a=-r:a-=r);let s=this.aStartAngle+e*a,l=this.aX+this.xRadius*Math.cos(s),c=this.aY+this.yRadius*Math.sin(s);if(this.aRotation!==0){let h=Math.
cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,p=c-this.aY;l=u*h-p*d+this.aX,c=u*d+p*h+this.aY}return i.set(l,c)}copy(e){return super.copy(
e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.
aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,
e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(
e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.
aClockwise,this.aRotation=e.aRotation,this}},lp=class extends el{constructor(e,t,i,r,a,o){super(e,t,i,i,r,a,o),this.isArcCurve=!0,this.type="ArcCurve"}};
function Gp(){let n=0,e=0,t=0,i=0;function r(a,o,s,l){n=a,e=s,t=-3*a+3*o-2*s-l,i=2*a-2*o+s+l}return{initCatmullRom:function(a,o,s,l,c){r(o,s,c*(s-a),c*
(l-o))},initNonuniformCatmullRom:function(a,o,s,l,c,h,d){let u=(o-a)/c-(s-a)/(c+h)+(s-o)/h,p=(s-o)/h-(l-o)/(h+d)+(l-s)/d;u*=h,p*=h,r(o,s,u,p)},calc:function(a){
let o=a*a;return n+e*a+t*o+i*(o*a)}}}var dc=new L,id=new Gp,rd=new Gp,ad=new Gp,tl=class extends pi{constructor(e=[],t=!1,i="centripetal",r=.5){super(),
this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new L){let i=t,r=this.
points,a=r.length,o=(a-(this.closed?0:1))*e,s,l,c=Math.floor(o),h=o-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/a)+1)*a:h===0&&c===a-1&&(c=a-2,h=1),
this.closed||c>0?s=r[(c-1)%a]:(dc.subVectors(r[0],r[1]).add(r[0]),s=dc);let d=r[c%a],u=r[(c+1)%a];if(this.closed||c+2<a?l=r[(c+2)%a]:(dc.subVectors(r[a-
1],r[a-2]).add(r[a-1]),l=dc),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,m=Math.pow(s.distanceToSquared(
d),p),g=Math.pow(d.distanceToSquared(u),p),f=Math.pow(u.distanceToSquared(l),p);g<1e-4&&(g=1),m<1e-4&&(m=g),f<1e-4&&(f=g),id.initNonuniformCatmullRom(
s.x,d.x,u.x,l.x,m,g,f),rd.initNonuniformCatmullRom(s.y,d.y,u.y,l.y,m,g,f),ad.initNonuniformCatmullRom(s.z,d.z,u.z,l.z,m,g,f)}else this.curveType==="ca\
tmullrom"&&(id.initCatmullRom(s.x,d.x,u.x,l.x,this.tension),rd.initCatmullRom(s.y,d.y,u.y,l.y,this.tension),ad.initCatmullRom(s.z,d.z,u.z,l.z,this.tension));
return i.set(id.calc(h),rd.calc(h),ad.calc(h)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.
push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,
i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,
e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new L().fromArray(r))}return this.
closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function w0(n,e,t,i,r){let a=.5*(i-e),o=.5*(r-t),s=n*n;return(2*t-2*i+a+o)*(n*
s)+(-3*t+3*i-2*a-o)*s+a*n+t}function qs(n,e,t,i){return(function(r,a){let o=1-r;return o*o*a})(n,e)+(function(r,a){return 2*(1-r)*r*a})(n,t)+(function(r,a){
return r*r*a})(n,i)}function Zs(n,e,t,i,r){return(function(a,o){let s=1-a;return s*s*s*o})(n,e)+(function(a,o){let s=1-a;return 3*s*s*a*o})(n,t)+(function(a,o){
return 3*(1-a)*a*a*o})(n,i)+(function(a,o){return a*a*a*o})(n,r)}var Gc=class extends pi{constructor(e=new se,t=new se,i=new se,r=new se){super(),this.
isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new se){let i=t,r=this.v0,a=this.v1,o=this.v2,
s=this.v3;return i.set(Zs(e,r.x,a.x,o.x,s.x),Zs(e,r.y,a.y,o.y,s.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(
e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),
e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},cp=class extends pi{constructor(e=new L,t=new L,i=new L,r=new L){
super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new L){let i=t,r=this.v0,a=this.
v1,o=this.v2,s=this.v3;return i.set(Zs(e,r.x,a.x,o.x,s.x),Zs(e,r.y,a.y,o.y,s.y),Zs(e,r.z,a.z,o.z,s.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),
this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=
this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),
this.v3.fromArray(e.v3),this}},kc=class extends pi{constructor(e=new se,t=new se){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=
t}getPoint(e,t=new se){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.
getPoint(e,t)}getTangent(e,t=new se){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.
copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.
fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},hp=class extends pi{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.
type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.
v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.
getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.
v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Vc=class extends pi{constructor(e=new se,t=new se,i=new se){
super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new se){let i=t,r=this.v0,a=this.v1,
o=this.v2;return i.set(qs(e,r.x,a.x,o.x),qs(e,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){
let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(
e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Hc=class extends pi{constructor(e=new L,t=new L,i=new L){super(),this.isQuadraticBezierCurve3=
!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new L){let i=t,r=this.v0,a=this.v1,o=this.v2;return i.set(qs(e,r.x,a.x,
o.x),qs(e,r.y,a.y,o.y),qs(e,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.
toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.
v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Xc=class extends pi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=
e}getPoint(e,t=new se){let i=t,r=this.points,a=(r.length-1)*e,o=Math.floor(a),s=a-o,l=r[o===0?o:o-1],c=r[o],h=r[o>r.length-2?r.length-1:o+1],d=r[o>r.length-
3?r.length-1:o+2];return i.set(w0(s,l.x,c.x,h.x,d.x),w0(s,l.y,c.y,h.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){
let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.
points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.
points.push(new se().fromArray(r))}return this}},Wc=Object.freeze({__proto__:null,ArcCurve:lp,CatmullRomCurve3:tl,CubicBezierCurve:Gc,CubicBezierCurve3:cp,
EllipseCurve:el,LineCurve:kc,LineCurve3:hp,QuadraticBezierCurve:Vc,QuadraticBezierCurve3:Hc,SplineCurve:Xc}),up=class extends pi{constructor(){super(),
this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.
length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Wc[i](t,e))}return this}getPoint(e,t){let i=e*
this.getLength(),r=this.getCurveLengths(),a=0;for(;a<r.length;){if(r[a]>=i){let o=r[a]-i,s=this.curves[a],l=s.getLength(),c=l===0?0:1-o/l;return s.getPointAt(
c,t)}a++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.
getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,
r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)
t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let r=0,a=this.curves;r<a.length;r++){let o=a[r],s=o.isEllipseCurve?
2*e:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(s);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(
h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<
i;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.
curves=[];for(let t=0,i=this.curves.length;t<i;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=
e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(new Wc[r.type]().fromJSON(r))}return this}},_r=class extends up{constructor(e){
super(),this.type="Path",this.currentPoint=new se,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)
this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new kc(this.currentPoint.clone(),new se(e,
t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){let a=new Vc(this.currentPoint.clone(),new se(e,t),new se(i,r));
return this.curves.push(a),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,a,o){let s=new Gc(this.currentPoint.clone(),new se(e,t),new se(i,r),new se(
a,o));return this.curves.push(s),this.currentPoint.set(a,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Xc(t);return this.curves.
push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,a,o){let s=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+s,t+l,i,r,a,o),
this}absarc(e,t,i,r,a,o){return this.absellipse(e,t,i,i,r,a,o),this}ellipse(e,t,i,r,a,o,s,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.
absellipse(e+c,t+h,i,r,a,o,s,l),this}absellipse(e,t,i,r,a,o,s,l){let c=new el(e,t,i,r,a,o,s,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.
currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.
copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.
currentPoint.fromArray(e.currentPoint),this}},Jt=class n extends Le{constructor(e=[new se(0,-.5),new se(.5,0),new se(0,.5)],t=12,i=0,r=2*Math.PI){super(),
this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=xn(r,0,2*Math.PI);let a=[],o=[],s=[],l=[],c=[],
h=1/t,d=new L,u=new se,p=new L,m=new L,g=new L,f=0,v=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:f=e[x+1].x-e[x].x,v=e[x+1].y-e[x].y,p.x=1*v,p.y=
-f,p.z=0*v,g.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(g.x,g.y,g.z);break;default:f=e[x+1].x-e[x].x,v=e[x+1].y-e[x].y,p.x=
1*v,p.y=-f,p.z=0*v,m.copy(p),p.x+=g.x,p.y+=g.y,p.z+=g.z,p.normalize(),l.push(p.x,p.y,p.z),g.copy(m)}for(let x=0;x<=t;x++){let y=i+x*h*r,M=Math.sin(y),
b=Math.cos(y);for(let _=0;_<=e.length-1;_++){d.x=e[_].x*M,d.y=e[_].y,d.z=e[_].x*b,o.push(d.x,d.y,d.z),u.x=x/t,u.y=_/(e.length-1),s.push(u.x,u.y);let S=l[3*
_+0]*M,T=l[3*_+1],w=l[3*_+0]*b;c.push(S,T,w)}}for(let x=0;x<t;x++)for(let y=0;y<e.length-1;y++){let M=y+x*e.length,b=M,_=M+e.length,S=M+e.length+1,T=M+
1;a.push(b,_,T),a.push(S,T,_)}this.setIndex(a),this.setAttribute("position",new ve(o,3)),this.setAttribute("uv",new ve(s,2)),this.setAttribute("normal",
new ve(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,
e.phiLength)}},br=class n extends Jt{constructor(e=1,t=1,i=4,r=8){let a=new _r;a.absarc(0,-t/2,e,1.5*Math.PI,0),a.absarc(0,t/2,e,0,.5*Math.PI),super(a.
getPoints(i),r),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:r}}static fromJSON(e){return new n(e.radius,
e.length,e.capSegments,e.radialSegments)}},zt=class n extends Le{constructor(e=1,t=32,i=0,r=2*Math.PI){super(),this.type="CircleGeometry",this.parameters=
{radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);let a=[],o=[],s=[],l=[],c=new L,h=new se;o.push(0,0,0),s.push(0,0,1),l.push(.5,.5);for(let d=0,
u=3;d<=t;d++,u+=3){let p=i+d/t*r;c.x=e*Math.cos(p),c.y=e*Math.sin(p),o.push(c.x,c.y,c.z),s.push(0,0,1),h.x=(o[u]/e+1)/2,h.y=(o[u+1]/e+1)/2,l.push(h.x,
h.y)}for(let d=1;d<=t;d++)a.push(d,d+1,0);this.setIndex(a),this.setAttribute("position",new ve(o,3)),this.setAttribute("normal",new ve(s,3)),this.setAttribute(
"uv",new ve(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,
e.thetaStart,e.thetaLength)}},Oe=class n extends Le{constructor(e=1,t=1,i=1,r=32,a=1,o=!1,s=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters=
{radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:a,openEnded:o,thetaStart:s,thetaLength:l};let c=this;r=Math.floor(r),a=Math.floor(
a);let h=[],d=[],u=[],p=[],m=0,g=[],f=i/2,v=0;function x(y){let M=m,b=new se,_=new L,S=0,T=y===!0?e:t,w=y===!0?1:-1;for(let A=1;A<=r;A++)d.push(0,f*w,
0),u.push(0,w,0),p.push(.5,.5),m++;let E=m;for(let A=0;A<=r;A++){let C=A/r*l+s,U=Math.cos(C),V=Math.sin(C);_.x=T*V,_.y=f*w,_.z=T*U,d.push(_.x,_.y,_.z),
u.push(0,w,0),b.x=.5*U+.5,b.y=.5*V*w+.5,p.push(b.x,b.y),m++}for(let A=0;A<r;A++){let C=M+A,U=E+A;y===!0?h.push(U,U+1,C):h.push(U+1,U,C),S+=3}c.addGroup(
v,S,y===!0?1:2),v+=S}(function(){let y=new L,M=new L,b=0,_=(t-e)/i;for(let S=0;S<=a;S++){let T=[],w=S/a,E=w*(t-e)+e;for(let A=0;A<=r;A++){let C=A/r,U=C*
l+s,V=Math.sin(U),H=Math.cos(U);M.x=E*V,M.y=-w*i+f,M.z=E*H,d.push(M.x,M.y,M.z),y.set(V,_,H).normalize(),u.push(y.x,y.y,y.z),p.push(C,1-w),T.push(m++)}
g.push(T)}for(let S=0;S<r;S++)for(let T=0;T<a;T++){let w=g[T][S],E=g[T+1][S],A=g[T+1][S+1],C=g[T][S+1];(e>0||T!==0)&&(h.push(w,E,C),b+=3),(t>0||T!==a-
1)&&(h.push(E,A,C),b+=3)}c.addGroup(v,b,0),v+=b})(),o===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new ve(d,3)),this.setAttribute(
"normal",new ve(u,3)),this.setAttribute("uv",new ve(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){
return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},fi=class n extends Oe{constructor(e=1,t=1,i=32,r=1,a=!1,o=0,s=2*
Math.PI){super(0,e,t,i,r,a,o,s),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,
thetaLength:s}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ga=class n extends Le{constructor(e=[],t=[],i=1,r=0){
super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};let a=[],o=[];function s(u,p,m,g){let f=g+1,v=[];for(let x=0;x<=
f;x++){v[x]=[];let y=u.clone().lerp(m,x/f),M=p.clone().lerp(m,x/f),b=f-x;for(let _=0;_<=b;_++)v[x][_]=_===0&&x===f?y:y.clone().lerp(M,_/b)}for(let x=0;x<
f;x++)for(let y=0;y<2*(f-x)-1;y++){let M=Math.floor(y/2);y%2==0?(l(v[x][M+1]),l(v[x+1][M]),l(v[x][M])):(l(v[x][M+1]),l(v[x+1][M+1]),l(v[x+1][M]))}}function l(u){
a.push(u.x,u.y,u.z)}function c(u,p){let m=3*u;p.x=e[m+0],p.y=e[m+1],p.z=e[m+2]}function h(u,p,m,g){g<0&&u.x===1&&(o[p]=u.x-1),m.x===0&&m.z===0&&(o[p]=
g/2/Math.PI+.5)}function d(u){return Math.atan2(u.z,-u.x)}(function(u){let p=new L,m=new L,g=new L;for(let f=0;f<t.length;f+=3)c(t[f+0],p),c(t[f+1],m),
c(t[f+2],g),s(p,m,g,u)})(r),(function(u){let p=new L;for(let m=0;m<a.length;m+=3)p.x=a[m+0],p.y=a[m+1],p.z=a[m+2],p.normalize().multiplyScalar(u),a[m+
0]=p.x,a[m+1]=p.y,a[m+2]=p.z})(i),(function(){let u=new L;for(let m=0;m<a.length;m+=3){u.x=a[m+0],u.y=a[m+1],u.z=a[m+2];let g=d(u)/2/Math.PI+.5,f=(p=u,
Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))/Math.PI+.5);o.push(g,1-f)}var p;(function(){let m=new L,g=new L,f=new L,v=new L,x=new se,y=new se,M=new se;
for(let b=0,_=0;b<a.length;b+=9,_+=6){m.set(a[b+0],a[b+1],a[b+2]),g.set(a[b+3],a[b+4],a[b+5]),f.set(a[b+6],a[b+7],a[b+8]),x.set(o[_+0],o[_+1]),y.set(o[_+
2],o[_+3]),M.set(o[_+4],o[_+5]),v.copy(m).add(g).add(f).divideScalar(3);let S=d(v);h(x,_+0,m,S),h(y,_+2,g,S),h(M,_+4,f,S)}})(),(function(){for(let m=0;m<
o.length;m+=6){let g=o[m+0],f=o[m+2],v=o[m+4],x=Math.max(g,f,v),y=Math.min(g,f,v);x>.9&&y<.1&&(g<.2&&(o[m+0]+=1),f<.2&&(o[m+2]+=1),v<.2&&(o[m+4]+=1))}})()})(),
this.setAttribute("position",new ve(a,3)),this.setAttribute("normal",new ve(a.slice(),3)),this.setAttribute("uv",new ve(o,2)),r===0?this.computeVertexNormals():
this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.
indices,e.radius,e.details)}},dp=class n extends Ga{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,r=1/i;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,
1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,
17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,
0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){
return new n(e.radius,e.detail)}},pc=new L,fc=new L,od=new L,mc=new vr,pp=class extends Le{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",
this.parameters={geometry:e,thresholdAngle:t},e!==null){let r=Math.pow(10,4),a=Math.cos(Tc*t),o=e.getIndex(),s=e.getAttribute("position"),l=o?o.count:
s.count,c=[0,0,0],h=["a","b","c"],d=new Array(3),u={},p=[];for(let m=0;m<l;m+=3){o?(c[0]=o.getX(m),c[1]=o.getX(m+1),c[2]=o.getX(m+2)):(c[0]=m,c[1]=m+1,
c[2]=m+2);let{a:g,b:f,c:v}=mc;if(g.fromBufferAttribute(s,c[0]),f.fromBufferAttribute(s,c[1]),v.fromBufferAttribute(s,c[2]),mc.getNormal(od),d[0]=`${Math.
round(g.x*r)},${Math.round(g.y*r)},${Math.round(g.z*r)}`,d[1]=`${Math.round(f.x*r)},${Math.round(f.y*r)},${Math.round(f.z*r)}`,d[2]=`${Math.round(v.x*
r)},${Math.round(v.y*r)},${Math.round(v.z*r)}`,d[0]!==d[1]&&d[1]!==d[2]&&d[2]!==d[0])for(let x=0;x<3;x++){let y=(x+1)%3,M=d[x],b=d[y],_=mc[h[x]],S=mc[h[y]],
T=`${M}_${b}`,w=`${b}_${M}`;w in u&&u[w]?(od.dot(u[w].normal)<=a&&(p.push(_.x,_.y,_.z),p.push(S.x,S.y,S.z)),u[w]=null):T in u||(u[T]={index0:c[x],index1:c[y],
normal:od.clone()})}}for(let m in u)if(u[m]){let{index0:g,index1:f}=u[m];pc.fromBufferAttribute(s,g),fc.fromBufferAttribute(s,f),p.push(pc.x,pc.y,pc.z),
p.push(fc.x,fc.y,fc.z)}this.setAttribute("position",new ve(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Wt=class extends _r{constructor(e){
super(e),this.uuid=xr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(
e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<
i;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<
i;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<
i;t++){let r=e.holes[t];this.holes.push(new _r().fromJSON(r))}return this}},$y=function(n,e,t=2){let i=e&&e.length,r=i?e[0]*t:n.length,a=A0(n,0,r,t,!0),
o=[];if(!a||a.next===a.prev)return o;let s,l,c,h,d,u,p;if(i&&(a=(function(m,g,f,v){let x=[],y,M,b,_,S;for(y=0,M=g.length;y<M;y++)b=g[y]*v,_=y<M-1?g[y+
1]*v:m.length,S=A0(m,b,_,v,!1),S===S.next&&(S.steiner=!0),x.push(oM(S));for(x.sort(iM),y=0;y<x.length;y++)f=rM(x[y],f);return f})(n,e,a,t)),n.length>80*
t){s=c=n[0],l=h=n[1];for(let m=t;m<r;m+=t)d=n[m],u=n[m+1],d<s&&(s=d),u<l&&(l=u),d>c&&(c=d),u>h&&(h=u);p=Math.max(c-s,h-l),p=p!==0?32767/p:0}return nl(
a,o,t,s,l,p,0),o};function A0(n,e,t,i,r){let a,o;if(r===(function(s,l,c,h){let d=0;for(let u=l,p=c-h;u<c;u+=h)d+=(s[p]-s[u])*(s[u+1]+s[p+1]),p=u;return d})(
n,e,t,i)>0)for(a=e;a<t;a+=i)o=E0(a,n[a],n[a+1],o);else for(a=t-i;a>=e;a-=i)o=E0(a,n[a],n[a+1],o);return o&&Qc(o,o.next)&&(rl(o),o=o.next),o}function ka(n,e){
if(!n)return n;e||(e=n);let t,i=n;do if(t=!1,i.steiner||!Qc(i,i.next)&&Xt(i.prev,i,i.next)!==0)i=i.next;else{if(rl(i),i=e=i.prev,i===i.next)break;t=!0}while(t||
i!==e);return e}function nl(n,e,t,i,r,a,o){if(!n)return;!o&&a&&(function(h,d,u,p){let m=h;do m.z===0&&(m.z=fp(m.x,m.y,d,u,p)),m.prevZ=m.prev,m.nextZ=m.
next,m=m.next;while(m!==h);m.prevZ.nextZ=null,m.prevZ=null,(function(g){let f,v,x,y,M,b,_,S,T=1;do{for(v=g,g=null,M=null,b=0;v;){for(b++,x=v,_=0,f=0;f<
T&&(_++,x=x.nextZ,x);f++);for(S=T;_>0||S>0&&x;)_!==0&&(S===0||!x||v.z<=x.z)?(y=v,v=v.nextZ,_--):(y=x,x=x.nextZ,S--),M?M.nextZ=y:g=y,y.prevZ=M,M=y;v=x}
M.nextZ=null,T*=2}while(b>1)})(m)})(n,i,r,a);let s,l,c=n;for(;n.prev!==n.next;)if(s=n.prev,l=n.next,a?eM(n,i,r,a):Qy(n))e.push(s.i/t|0),e.push(n.i/t|0),
e.push(l.i/t|0),rl(n),n=l.next,c=l.next;else if((n=l)===c){o?o===1?nl(n=tM(ka(n),e,t),e,t,i,r,a,2):o===2&&nM(n,e,t,i,r,a):nl(ka(n),e,t,i,r,a,1);break}}
function Qy(n){let e=n.prev,t=n,i=n.next;if(Xt(e,t,i)>=0)return!1;let r=e.x,a=t.x,o=i.x,s=e.y,l=t.y,c=i.y,h=r<a?r<o?r:o:a<o?a:o,d=s<l?s<c?s:c:l<c?l:c,
u=r>a?r>o?r:o:a>o?a:o,p=s>l?s>c?s:c:l>c?l:c,m=i.next;for(;m!==e;){if(m.x>=h&&m.x<=u&&m.y>=d&&m.y<=p&&Oo(r,s,a,l,o,c,m.x,m.y)&&Xt(m.prev,m,m.next)>=0)return!1;
m=m.next}return!0}function eM(n,e,t,i){let r=n.prev,a=n,o=n.next;if(Xt(r,a,o)>=0)return!1;let s=r.x,l=a.x,c=o.x,h=r.y,d=a.y,u=o.y,p=s<l?s<c?s:c:l<c?l:
c,m=h<d?h<u?h:u:d<u?d:u,g=s>l?s>c?s:c:l>c?l:c,f=h>d?h>u?h:u:d>u?d:u,v=fp(p,m,e,t,i),x=fp(g,f,e,t,i),y=n.prevZ,M=n.nextZ;for(;y&&y.z>=v&&M&&M.z<=x;){if(y.
x>=p&&y.x<=g&&y.y>=m&&y.y<=f&&y!==r&&y!==o&&Oo(s,h,l,d,c,u,y.x,y.y)&&Xt(y.prev,y,y.next)>=0||(y=y.prevZ,M.x>=p&&M.x<=g&&M.y>=m&&M.y<=f&&M!==r&&M!==o&&
Oo(s,h,l,d,c,u,M.x,M.y)&&Xt(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;y&&y.z>=v;){if(y.x>=p&&y.x<=g&&y.y>=m&&y.y<=f&&y!==r&&y!==o&&Oo(s,h,l,d,c,u,y.
x,y.y)&&Xt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;M&&M.z<=x;){if(M.x>=p&&M.x<=g&&M.y>=m&&M.y<=f&&M!==r&&M!==o&&Oo(s,h,l,d,c,u,M.x,M.y)&&Xt(M.prev,
M,M.next)>=0)return!1;M=M.nextZ}return!0}function tM(n,e,t){let i=n;do{let r=i.prev,a=i.next.next;!Qc(r,a)&&i1(r,i,i.next,a)&&il(r,a)&&il(a,r)&&(e.push(
r.i/t|0),e.push(i.i/t|0),e.push(a.i/t|0),rl(i),rl(i.next),i=n=a),i=i.next}while(i!==n);return ka(i)}function nM(n,e,t,i,r,a){let o=n;do{let s=o.next.next;
for(;s!==o.prev;){if(o.i!==s.i&&sM(o,s)){let l=r1(o,s);return o=ka(o,o.next),l=ka(l,l.next),nl(o,e,t,i,r,a,0),void nl(l,e,t,i,r,a,0)}s=s.next}o=o.next}while(o!==
n)}function iM(n,e){return n.x-e.x}function rM(n,e){let t=(function(r,a){let o,s=a,l=-1/0,c=r.x,h=r.y;do{if(h<=s.y&&h>=s.next.y&&s.next.y!==s.y){let f=s.
x+(h-s.y)*(s.next.x-s.x)/(s.next.y-s.y);if(f<=c&&f>l&&(l=f,o=s.x<s.next.x?s:s.next,f===c))return o}s=s.next}while(s!==a);if(!o)return null;let d=o,u=o.
x,p=o.y,m,g=1/0;s=o;do c>=s.x&&s.x>=u&&c!==s.x&&Oo(h<p?c:l,h,u,p,h<p?l:c,h,s.x,s.y)&&(m=Math.abs(h-s.y)/(c-s.x),il(s,r)&&(m<g||m===g&&(s.x>o.x||s.x===
o.x&&aM(o,s)))&&(o=s,g=m)),s=s.next;while(s!==d);return o})(n,e);if(!t)return e;let i=r1(t,n);return ka(i,i.next),ka(t,t.next)}function aM(n,e){return Xt(
n.prev,n,e.prev)<0&&Xt(e.next,n,n.next)<0}function fp(n,e,t,i,r){return(n=1431655765&((n=858993459&((n=252645135&((n=16711935&((n=(n-t)*r|0)|n<<8))|n<<
4))|n<<2))|n<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-i)*r|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function oM(n){let e=n,t=n;do(e.
x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Oo(n,e,t,i,r,a,o,s){return(r-o)*(e-s)>=(n-o)*(a-s)&&(n-o)*(i-s)>=(t-o)*(e-s)&&
(t-o)*(a-s)>=(r-o)*(i-s)}function sM(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!(function(t,i){let r=t;do{if(r.i!==t.i&&r.next.i!==t.i&&r.i!==i.i&&r.
next.i!==i.i&&i1(r,r.next,t,i))return!0;r=r.next}while(r!==t);return!1})(n,e)&&(il(n,e)&&il(e,n)&&(function(t,i){let r=t,a=!1,o=(t.x+i.x)/2,s=(t.y+i.y)/
2;do r.y>s!=r.next.y>s&&r.next.y!==r.y&&o<(r.next.x-r.x)*(s-r.y)/(r.next.y-r.y)+r.x&&(a=!a),r=r.next;while(r!==t);return a})(n,e)&&(Xt(n.prev,n,e.prev)||
Xt(n,e.prev,e))||Qc(n,e)&&Xt(n.prev,n,n.next)>0&&Xt(e.prev,e,e.next)>0)}function Xt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Qc(n,e){
return n.x===e.x&&n.y===e.y}function i1(n,e,t,i){let r=vc(Xt(n,e,t)),a=vc(Xt(n,e,i)),o=vc(Xt(t,i,n)),s=vc(Xt(t,i,e));return r!==a&&o!==s||!(r!==0||!gc(
n,t,e))||!(a!==0||!gc(n,i,e))||!(o!==0||!gc(t,n,i))||!(s!==0||!gc(t,e,i))}function gc(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.
y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function vc(n){return n>0?1:n<0?-1:0}function il(n,e){return Xt(n.prev,n,n.next)<0?Xt(n,e,n.next)>=0&&Xt(
n,n.prev,e)>=0:Xt(n,e,n.prev)<0||Xt(n,n.next,e)<0}function r1(n,e){let t=new mp(n.i,n.x,n.y),i=new mp(e.i,e.x,e.y),r=n.next,a=e.prev;return n.next=e,e.
prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,a.next=i,i.prev=a,i}function E0(n,e,t,i){let r=new mp(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,
i.next=r):(r.prev=r,r.next=r),r}function rl(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}
function mp(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}var $i=class n{static area(e){
let t=e.length,i=0;for(let r=t-1,a=0;a<t;r=a++)i+=e[r].x*e[a].y-e[a].x*e[r].y;return .5*i}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){
let i=[],r=[],a=[];C0(e),R0(i,e);let o=e.length;t.forEach(C0);for(let l=0;l<t.length;l++)r.push(o),o+=t[l].length,R0(i,t[l]);let s=$y(i,r);for(let l=0;l<
s.length;l+=3)a.push(s.slice(l,l+3));return a}};function C0(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function R0(n,e){for(let t=0;t<e.length;t++)
n.push(e[t].x),n.push(e[t].y)}var Hn=class n extends Le{constructor(e=new Wt([new se(.5,.5),new se(-.5,.5),new se(-.5,-.5),new se(.5,-.5)]),t={}){super(),
this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,r=[],a=[];for(let s=0,l=e.length;s<l;s++)o(e[s]);
function o(s){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,u=t.bevelEnabled===void 0||
t.bevelEnabled,p=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:p-.1,g=t.bevelOffset!==void 0?t.bevelOffset:0,f=t.bevelSegments!==
void 0?t.bevelSegments:3,v=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:lM,y,M,b,_,S,T=!1;v&&(y=v.getSpacedPoints(h),T=!0,u=!1,M=v.computeFrenetFrames(
h,!1),b=new L,_=new L,S=new L),u||(f=0,p=0,m=0,g=0);let w=s.extractPoints(c),E=w.shape,A=w.holes;if(!$i.isClockWise(E)){E=E.reverse();for(let O=0,D=A.
length;O<D;O++){let k=A[O];$i.isClockWise(k)&&(A[O]=k.reverse())}}let C=$i.triangulateShape(E,A),U=E;for(let O=0,D=A.length;O<D;O++){let k=A[O];E=E.concat(
k)}function V(O,D,k){return D||console.error("THREE.ExtrudeGeometry: vec does not exist"),O.clone().addScaledVector(D,k)}let H=E.length,G=C.length;function q(O,D,k){
let I,X,J,he=O.x-D.x,Y=O.y-D.y,ue=k.x-O.x,ce=k.y-O.y,de=he*he+Y*Y,Pe=he*ce-Y*ue;if(Math.abs(Pe)>Number.EPSILON){let Ce=Math.sqrt(de),Ue=Math.sqrt(ue*ue+
ce*ce),ke=D.x-Y/Ce,lt=D.y+he/Ce,rt=((k.x-ce/Ue-ke)*ce-(k.y+ue/Ue-lt)*ue)/(he*ce-Y*ue);I=ke+he*rt-O.x,X=lt+Y*rt-O.y;let me=I*I+X*X;if(me<=2)return new se(
I,X);J=Math.sqrt(me/2)}else{let Ce=!1;he>Number.EPSILON?ue>Number.EPSILON&&(Ce=!0):he<-Number.EPSILON?ue<-Number.EPSILON&&(Ce=!0):Math.sign(Y)===Math.
sign(ce)&&(Ce=!0),Ce?(I=-Y,X=he,J=Math.sqrt(de)):(I=he,X=Y,J=Math.sqrt(de/2))}return new se(I/J,X/J)}let N=[];for(let O=0,D=U.length,k=D-1,I=O+1;O<D;O++,
k++,I++)k===D&&(k=0),I===D&&(I=0),N[O]=q(U[O],U[k],U[I]);let Z=[],ee,Q=N.concat();for(let O=0,D=A.length;O<D;O++){let k=A[O];ee=[];for(let I=0,X=k.length,
J=X-1,he=I+1;I<X;I++,J++,he++)J===X&&(J=0),he===X&&(he=0),ee[I]=q(k[I],k[J],k[he]);Z.push(ee),Q=Q.concat(ee)}for(let O=0;O<f;O++){let D=O/f,k=p*Math.cos(
D*Math.PI/2),I=m*Math.sin(D*Math.PI/2)+g;for(let X=0,J=U.length;X<J;X++){let he=V(U[X],N[X],I);fe(he.x,he.y,-k)}for(let X=0,J=A.length;X<J;X++){let he=A[X];
ee=Z[X];for(let Y=0,ue=he.length;Y<ue;Y++){let ce=V(he[Y],ee[Y],I);fe(ce.x,ce.y,-k)}}}let j=m+g;for(let O=0;O<H;O++){let D=u?V(E[O],Q[O],j):E[O];T?(_.
copy(M.normals[0]).multiplyScalar(D.x),b.copy(M.binormals[0]).multiplyScalar(D.y),S.copy(y[0]).add(_).add(b),fe(S.x,S.y,S.z)):fe(D.x,D.y,0)}for(let O=1;O<=
h;O++)for(let D=0;D<H;D++){let k=u?V(E[D],Q[D],j):E[D];T?(_.copy(M.normals[O]).multiplyScalar(k.x),b.copy(M.binormals[O]).multiplyScalar(k.y),S.copy(y[O]).
add(_).add(b),fe(S.x,S.y,S.z)):fe(k.x,k.y,d/h*O)}for(let O=f-1;O>=0;O--){let D=O/f,k=p*Math.cos(D*Math.PI/2),I=m*Math.sin(D*Math.PI/2)+g;for(let X=0,J=U.
length;X<J;X++){let he=V(U[X],N[X],I);fe(he.x,he.y,d+k)}for(let X=0,J=A.length;X<J;X++){let he=A[X];ee=Z[X];for(let Y=0,ue=he.length;Y<ue;Y++){let ce=V(
he[Y],ee[Y],I);T?fe(ce.x,ce.y+y[h-1].y,y[h-1].x+k):fe(ce.x,ce.y,d+k)}}}function ne(O,D){let k=O.length;for(;--k>=0;){let I=k,X=k-1;X<0&&(X=O.length-1);
for(let J=0,he=h+2*f;J<he;J++){let Y=H*J,ue=H*(J+1);R(D+I+Y,D+X+Y,D+X+ue,D+I+ue)}}}function fe(O,D,k){l.push(O),l.push(D),l.push(k)}function le(O,D,k){
P(O),P(D),P(k);let I=r.length/3,X=x.generateTopUV(i,r,I-3,I-2,I-1);z(X[0]),z(X[1]),z(X[2])}function R(O,D,k,I){P(O),P(D),P(I),P(D),P(k),P(I);let X=r.length/
3,J=x.generateSideWallUV(i,r,X-6,X-3,X-2,X-1);z(J[0]),z(J[1]),z(J[3]),z(J[1]),z(J[2]),z(J[3])}function P(O){r.push(l[3*O+0]),r.push(l[3*O+1]),r.push(l[3*
O+2])}function z(O){a.push(O.x),a.push(O.y)}(function(){let O=r.length/3;if(u){let D=0,k=H*D;for(let I=0;I<G;I++){let X=C[I];le(X[2]+k,X[1]+k,X[0]+k)}
D=h+2*f,k=H*D;for(let I=0;I<G;I++){let X=C[I];le(X[0]+k,X[1]+k,X[2]+k)}}else{for(let D=0;D<G;D++){let k=C[D];le(k[2],k[1],k[0])}for(let D=0;D<G;D++){let k=C[D];
le(k[0]+H*h,k[1]+H*h,k[2]+H*h)}}i.addGroup(O,r.length/3-O,0)})(),(function(){let O=r.length/3,D=0;ne(U,D),D+=U.length;for(let k=0,I=A.length;k<I;k++){
let X=A[k];ne(X,D),D+=X.length}i.addGroup(O,r.length/3-O,1)})()}this.setAttribute("position",new ve(r,3)),this.setAttribute("uv",new ve(a,2)),this.computeVertexNormals()}copy(e){
return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,i,r){if(r.shapes=[],Array.isArray(
t))for(let a=0,o=t.length;a<o;a++){let s=t[a];r.shapes.push(s.uuid)}else r.shapes.push(t.uuid);return r.options=Object.assign({},i),i.extrudePath!==void 0&&
(r.options.extrudePath=i.extrudePath.toJSON()),r})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let i=[];for(let a=0,o=e.shapes.
length;a<o;a++){let s=t[e.shapes[a]];i.push(s)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new Wc[r.type]().fromJSON(r)),new n(
i,e.options)}},lM={generateTopUV:function(n,e,t,i,r){let a=e[3*t],o=e[3*t+1],s=e[3*i],l=e[3*i+1],c=e[3*r],h=e[3*r+1];return[new se(a,o),new se(s,l),new se(
c,h)]},generateSideWallUV:function(n,e,t,i,r,a){let o=e[3*t],s=e[3*t+1],l=e[3*t+2],c=e[3*i],h=e[3*i+1],d=e[3*i+2],u=e[3*r],p=e[3*r+1],m=e[3*r+2],g=e[3*
a],f=e[3*a+1],v=e[3*a+2];return Math.abs(s-h)<Math.abs(o-c)?[new se(o,1-l),new se(c,1-d),new se(u,1-m),new se(g,1-v)]:[new se(s,1-l),new se(h,1-d),new se(
p,1-m),new se(f,1-v)]}},zi=class n extends Ga{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2;super([-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,
1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,
10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},gp=class n extends Ga{constructor(e=1,t=0){
super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={
radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},er=class n extends Le{constructor(e=.5,t=1,i=32,r=1,a=0,o=2*Math.PI){super(),this.
type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:a,thetaLength:o},i=Math.max(3,i);let s=[],l=[],
c=[],h=[],d=e,u=(t-e)/(r=Math.max(1,r)),p=new L,m=new se;for(let g=0;g<=r;g++){for(let f=0;f<=i;f++){let v=a+f/i*o;p.x=d*Math.cos(v),p.y=d*Math.sin(v),
l.push(p.x,p.y,p.z),c.push(0,0,1),m.x=(p.x/t+1)/2,m.y=(p.y/t+1)/2,h.push(m.x,m.y)}d+=u}for(let g=0;g<r;g++){let f=g*(i+1);for(let v=0;v<i;v++){let x=v+
f,y=x,M=x+i+1,b=x+i+2,_=x+1;s.push(y,M,_),s.push(M,b,_)}}this.setIndex(s),this.setAttribute("position",new ve(l,3)),this.setAttribute("normal",new ve(
c,3)),this.setAttribute("uv",new ve(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(
e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Ii=class n extends Le{constructor(e=new Wt([new se(0,.5),new se(
-.5,-.5),new se(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],r=[],a=[],o=[],s=0,l=0;if(Array.
isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(s,l,h),s+=l,l=0;function c(h){let d=r.length/3,u=h.extractPoints(t),p=u.shape,
m=u.holes;$i.isClockWise(p)===!1&&(p=p.reverse());for(let f=0,v=m.length;f<v;f++){let x=m[f];$i.isClockWise(x)===!0&&(m[f]=x.reverse())}let g=$i.triangulateShape(
p,m);for(let f=0,v=m.length;f<v;f++){let x=m[f];p=p.concat(x)}for(let f=0,v=p.length;f<v;f++){let x=p[f];r.push(x.x,x.y,0),a.push(0,0,1),o.push(x.x,x.
y)}for(let f=0,v=g.length;f<v;f++){let x=g[f],y=x[0]+d,M=x[1]+d,b=x[2]+d;i.push(y,M,b),l+=3}}this.setIndex(i),this.setAttribute("position",new ve(r,3)),
this.setAttribute("normal",new ve(a,3)),this.setAttribute("uv",new ve(o,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),
this}toJSON(){let e=super.toJSON();return(function(t,i){if(i.shapes=[],Array.isArray(t))for(let r=0,a=t.length;r<a;r++){let o=t[r];i.shapes.push(o.uuid)}else
i.shapes.push(t.uuid);return i})(this.parameters.shapes,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];i.
push(o)}return new n(i,e.curveSegments)}},gt=class n extends Le{constructor(e=1,t=32,i=16,r=0,a=2*Math.PI,o=0,s=Math.PI){super(),this.type="SphereGeom\
etry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:a,thetaStart:o,thetaLength:s},t=Math.max(3,Math.floor(t)),i=Math.
max(2,Math.floor(i));let l=Math.min(o+s,Math.PI),c=0,h=[],d=new L,u=new L,p=[],m=[],g=[],f=[];for(let v=0;v<=i;v++){let x=[],y=v/i,M=0;v===0&&o===0?M=
.5/t:v===i&&l===Math.PI&&(M=-.5/t);for(let b=0;b<=t;b++){let _=b/t;d.x=-e*Math.cos(r+_*a)*Math.sin(o+y*s),d.y=e*Math.cos(o+y*s),d.z=e*Math.sin(r+_*a)*
Math.sin(o+y*s),m.push(d.x,d.y,d.z),u.copy(d).normalize(),g.push(u.x,u.y,u.z),f.push(_+M,1-y),x.push(c++)}h.push(x)}for(let v=0;v<i;v++)for(let x=0;x<
t;x++){let y=h[v][x+1],M=h[v][x],b=h[v+1][x],_=h[v+1][x+1];(v!==0||o>0)&&p.push(y,M,_),(v!==i-1||l<Math.PI)&&p.push(M,b,_)}this.setIndex(p),this.setAttribute(
"position",new ve(m,3)),this.setAttribute("normal",new ve(g,3)),this.setAttribute("uv",new ve(f,2))}copy(e){return super.copy(e),this.parameters=Object.
assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},
vp=class n extends Ga{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters=
{radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},_t=class n extends Le{constructor(e=1,t=.4,i=12,r=48,a=2*Math.PI){super(),this.
type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:a},i=Math.floor(i),r=Math.floor(r);let o=[],s=[],l=[],c=[],
h=new L,d=new L,u=new L;for(let p=0;p<=i;p++)for(let m=0;m<=r;m++){let g=m/r*a,f=p/i*Math.PI*2;d.x=(e+t*Math.cos(f))*Math.cos(g),d.y=(e+t*Math.cos(f))*
Math.sin(g),d.z=t*Math.sin(f),s.push(d.x,d.y,d.z),h.x=e*Math.cos(g),h.y=e*Math.sin(g),u.subVectors(d,h).normalize(),l.push(u.x,u.y,u.z),c.push(m/r),c.
push(p/i)}for(let p=1;p<=i;p++)for(let m=1;m<=r;m++){let g=(r+1)*p+m-1,f=(r+1)*(p-1)+m-1,v=(r+1)*(p-1)+m,x=(r+1)*p+m;o.push(g,f,x),o.push(f,v,x)}this.
setIndex(o),this.setAttribute("position",new ve(s,3)),this.setAttribute("normal",new ve(l,3)),this.setAttribute("uv",new ve(c,2))}copy(e){return super.
copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},
xp=class n extends Le{constructor(e=1,t=.4,i=64,r=8,a=2,o=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:i,
radialSegments:r,p:a,q:o},i=Math.floor(i),r=Math.floor(r);let s=[],l=[],c=[],h=[],d=new L,u=new L,p=new L,m=new L,g=new L,f=new L,v=new L;for(let y=0;y<=
i;++y){let M=y/i*a*Math.PI*2;x(M,a,o,e,p),x(M+.01,a,o,e,m),f.subVectors(m,p),v.addVectors(m,p),g.crossVectors(f,v),v.crossVectors(g,f),g.normalize(),v.
normalize();for(let b=0;b<=r;++b){let _=b/r*Math.PI*2,S=-t*Math.cos(_),T=t*Math.sin(_);d.x=p.x+(S*v.x+T*g.x),d.y=p.y+(S*v.y+T*g.y),d.z=p.z+(S*v.z+T*g.
z),l.push(d.x,d.y,d.z),u.subVectors(d,p).normalize(),c.push(u.x,u.y,u.z),h.push(y/i),h.push(b/r)}}for(let y=1;y<=i;y++)for(let M=1;M<=r;M++){let b=(r+
1)*(y-1)+(M-1),_=(r+1)*y+(M-1),S=(r+1)*y+M,T=(r+1)*(y-1)+M;s.push(b,_,T),s.push(_,S,T)}function x(y,M,b,_,S){let T=Math.cos(y),w=Math.sin(y),E=b/M*y,A=Math.
cos(E);S.x=_*(2+A)*.5*T,S.y=_*(2+A)*w*.5,S.z=_*Math.sin(E)*.5}this.setIndex(s),this.setAttribute("position",new ve(l,3)),this.setAttribute("normal",new ve(
c,3)),this.setAttribute("uv",new ve(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(
e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},al=class n extends Le{constructor(e=new Hc(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),t=64,i=1,r=8,a=!1){
super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:a};let o=e.computeFrenetFrames(t,a);this.tangents=
o.tangents,this.normals=o.normals,this.binormals=o.binormals;let s=new L,l=new L,c=new se,h=new L,d=[],u=[],p=[],m=[];function g(f){h=e.getPointAt(f/t,
h);let v=o.normals[f],x=o.binormals[f];for(let y=0;y<=r;y++){let M=y/r*Math.PI*2,b=Math.sin(M),_=-Math.cos(M);l.x=_*v.x+b*x.x,l.y=_*v.y+b*x.y,l.z=_*v.
z+b*x.z,l.normalize(),u.push(l.x,l.y,l.z),s.x=h.x+i*l.x,s.y=h.y+i*l.y,s.z=h.z+i*l.z,d.push(s.x,s.y,s.z)}}(function(){for(let f=0;f<t;f++)g(f);g(a===!1?
t:0),(function(){for(let f=0;f<=t;f++)for(let v=0;v<=r;v++)c.x=f/t,c.y=v/r,p.push(c.x,c.y)})(),(function(){for(let f=1;f<=t;f++)for(let v=1;v<=r;v++){
let x=(r+1)*(f-1)+(v-1),y=(r+1)*f+(v-1),M=(r+1)*f+v,b=(r+1)*(f-1)+v;m.push(x,y,b),m.push(y,M,b)}})()})(),this.setIndex(m),this.setAttribute("position",
new ve(d,3)),this.setAttribute("normal",new ve(u,3)),this.setAttribute("uv",new ve(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},
e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new Wc[e.path.type]().fromJSON(
e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},yp=class extends Le{constructor(e=null){if(super(),this.type="WireframeGeometry",this.
parameters={geometry:e},e!==null){let t=[],i=new Set,r=new L,a=new L;if(e.index!==null){let o=e.attributes.position,s=e.index,l=e.groups;l.length===0&&
(l=[{start:0,count:s.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let d=l[c],u=d.start;for(let p=u,m=u+d.count;p<m;p+=3)for(let g=0;g<3;g++){
let f=s.getX(p+g),v=s.getX(p+(g+1)%3);r.fromBufferAttribute(o,f),a.fromBufferAttribute(o,v),P0(r,a,i)===!0&&(t.push(r.x,r.y,r.z),t.push(a.x,a.y,a.z))}}}else{
let o=e.attributes.position;for(let s=0,l=o.count/3;s<l;s++)for(let c=0;c<3;c++){let h=3*s+c,d=3*s+(c+1)%3;r.fromBufferAttribute(o,h),a.fromBufferAttribute(
o,d),P0(r,a,i)===!0&&(t.push(r.x,r.y,r.z),t.push(a.x,a.y,a.z))}}this.setAttribute("position",new ve(t,3))}}copy(e){return super.copy(e),this.parameters=
Object.assign({},e.parameters),this}};function P0(n,e,t){let i=`${n.x},${n.y},${n.z}-${e.x},${e.y},${e.z}`,r=`${e.x},${e.y},${e.z}-${n.x},${n.y},${n.z}`;
return t.has(i)!==!0&&t.has(r)!==!0&&(t.add(i),t.add(r),!0)}var LT=Object.freeze({__proto__:null,BoxGeometry:ft,CapsuleGeometry:br,CircleGeometry:zt,ConeGeometry:fi,
CylinderGeometry:Oe,DodecahedronGeometry:dp,EdgesGeometry:pp,ExtrudeGeometry:Hn,IcosahedronGeometry:zi,LatheGeometry:Jt,OctahedronGeometry:gp,PlaneGeometry:$e,
PolyhedronGeometry:Ga,RingGeometry:er,ShapeGeometry:Ii,SphereGeometry:gt,TetrahedronGeometry:vp,TorusGeometry:_t,TorusKnotGeometry:xp,TubeGeometry:al,
WireframeGeometry:yp});var _e=class extends $r{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},
this.color=new be(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=
1,this.emissive=new be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.
normalScale=new se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.
alphaMap=null,this.envMap=null,this.envMapRotation=new It,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="ro\
und",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.
copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,
this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,
this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.
displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,
this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,
this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,
this.flatShading=e.flatShading,this.fog=e.fog,this}},Dt=class extends _e{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=
!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=
null,this.clearcoatNormalScale=new se(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return xn(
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
this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function xc(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function cM(n){return ArrayBuffer.
isView(n)&&!(n instanceof DataView)}var qo=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=
t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],a=t[i-1];t:{e:{let o;
n:{i:if(!(e<r)){for(let s=i+2;;){if(r===void 0){if(e<a)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===s)break;if(a=r,
r=t[++i],e<r)break e}o=t.length;break n}if(e>=a)break t;{let s=t[1];e<s&&(i=2,a=s);for(let l=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(
0);if(i===l)break;if(r=a,a=t[--i-1],e>=a)break e}o=i,i=0}}for(;i<o;){let s=i+o>>>1;e<t[s]?o=s:i=s+1}if(r=t[i],a=t[i-1],a===void 0)return this._cachedIndex=
0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,
a,r)}return this.interpolate_(i,a,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,
r=this.valueSize,a=e*r;for(let o=0;o!==r;++o)t[o]=i[a+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Mp=class extends qo{constructor(e,t,i,r){
super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Em,endingEnd:Em}}intervalChanged_(e,t,i){
let r=this.parameterPositions,a=e-2,o=e+1,s=r[a],l=r[o];if(s===void 0)switch(this.getSettings_().endingStart){case Cm:a=e,s=2*t-i;break;case Rm:a=r.length-
2,s=t+r[a]-r[a+1];break;default:a=e,s=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Cm:o=e,l=2*i-t;break;case Rm:o=1,l=i+r[1]-r[0];break;default:
o=e-1,l=t}let c=.5*(i-t),h=this.valueSize;this._weightPrev=c/(t-s),this._weightNext=c/(l-i),this._offsetPrev=a*h,this._offsetNext=o*h}interpolate_(e,t,i,r){
let a=this.resultBuffer,o=this.sampleValues,s=this.valueSize,l=e*s,c=l-s,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,p=this._weightNext,m=(i-
t)/(r-t),g=m*m,f=g*m,v=-u*f+2*u*g-u*m,x=(1+u)*f+(-1.5-2*u)*g+(-.5+u)*m+1,y=(-1-p)*f+(1.5+p)*g+.5*m,M=p*f-p*g;for(let b=0;b!==s;++b)a[b]=v*o[h+b]+x*o[c+
b]+y*o[l+b]+M*o[d+b];return a}},_p=class extends qo{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,o=this.sampleValues,
s=this.valueSize,l=e*s,c=l-s,h=(i-t)/(r-t),d=1-h;for(let u=0;u!==s;++u)a[u]=o[c+u]*d+o[l+u]*h;return a}},bp=class extends qo{constructor(e,t,i,r){super(
e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Ci=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track n\
ame is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=xc(t,this.
TimeBufferType),this.values=xc(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.
toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:xc(e.times,Array),values:xc(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&
(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new bp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){
return new _p(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Mp(this.times,this.values,this.getValueSize(),
e)}setInterpolation(e){let t;switch(e){case wc:t=this.InterpolantFactoryMethodDiscrete;break;case Gd:t=this.InterpolantFactoryMethodLinear;break;case Cu:
t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.
createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(i);this.setInterpolation(this.DefaultInterpolation)}return console.warn("\
THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:
return wc;case this.InterpolantFactoryMethodLinear:return Gd;case this.InterpolantFactoryMethodSmooth:return Cu}}getValueSize(){return this.values.length/
this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,
r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,a=0,o=r-1;for(;a!==r&&i[a]<e;)++a;for(;o!==-1&&i[o]>t;)--o;if(++o,a!==0||
o!==r){a>=o&&(o=Math.max(o,1),a=o-1);let s=this.getValueSize();this.times=i.slice(a,o),this.values=this.values.slice(a*s,o*s)}return this}validate(){let e=!0,
t=this.getValueSize();t-Math.floor(t)!=0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,
a=i.length;a===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let s=0;s!==a;s++){let l=i[s];if(typeof l=="number"&&
isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,s,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: \
Out of order keys.",this,s,l,o),e=!1;break}o=l}if(r!==void 0&&cM(r))for(let s=0,l=r.length;s!==l;++s){let c=r[s];if(isNaN(c)){console.error("THREE.Key\
frameTrack: Value is not a valid number.",this,s,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),
r=this.getInterpolation()===Cu,a=e.length-1,o=1;for(let s=1;s<a;++s){let l=!1,c=e[s];if(c!==e[s+1]&&(s!==1||c!==e[0]))if(r)l=!0;else{let h=s*i,d=h-i,u=h+
i;for(let p=0;p!==i;++p){let m=t[h+p];if(m!==t[d+p]||m!==t[u+p]){l=!0;break}}}if(l){if(s!==o){e[o]=e[s];let h=s*i,d=o*i;for(let u=0;u!==i;++u)t[d+u]=t[h+
u]}++o}}if(a>0){e[o]=e[a];for(let s=a*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[s+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):
(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);return i.createInterpolant=
this.createInterpolant,i}};Ci.prototype.TimeBufferType=Float32Array,Ci.prototype.ValueBufferType=Float32Array,Ci.prototype.DefaultInterpolation=Gd;var Ua=class extends Ci{constructor(e,t,i){
super(e,t,i)}};Ua.prototype.ValueTypeName="bool",Ua.prototype.ValueBufferType=Array,Ua.prototype.DefaultInterpolation=wc,Ua.prototype.InterpolantFactoryMethodLinear=
void 0,Ua.prototype.InterpolantFactoryMethodSmooth=void 0;var Sp=class extends Ci{};Sp.prototype.ValueTypeName="color";var Tp=class extends Ci{};Tp.prototype.
ValueTypeName="number";var wp=class extends qo{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,o=this.sampleValues,s=this.
valueSize,l=(i-t)/(r-t),c=e*s;for(let h=c+s;c!==h;c+=4)pt.slerpFlat(a,0,o,c-s,o,c,l);return a}},jc=class extends Ci{InterpolantFactoryMethodLinear(e){
return new wp(this.times,this.values,this.getValueSize(),e)}};jc.prototype.ValueTypeName="quaternion",jc.prototype.InterpolantFactoryMethodSmooth=void 0;
var Ba=class extends Ci{constructor(e,t,i){super(e,t,i)}};Ba.prototype.ValueTypeName="string",Ba.prototype.ValueBufferType=Array,Ba.prototype.DefaultInterpolation=
wc,Ba.prototype.InterpolantFactoryMethodLinear=void 0,Ba.prototype.InterpolantFactoryMethodSmooth=void 0;var Ap=class extends Ci{};Ap.prototype.ValueTypeName=
"vector";var Ep=class{constructor(e,t,i){let r=this,a,o=!1,s=0,l=0,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){
l++,o===!1&&r.onStart!==void 0&&r.onStart(h,s,l),o=!0},this.itemEnd=function(h){s++,r.onProgress!==void 0&&r.onProgress(h,s,l),s===l&&(o=!1,r.onLoad!==
void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return a?a(h):h},this.setURLModifier=function(h){
return a=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),
this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let p=c[d],m=c[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return m}return null}}},
hM=new Ep,Cp=class{constructor(e){this.manager=e!==void 0?e:hM,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",
this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise((function(r,a){i.load(e,r,t,a)}))}parse(){}setCrossOrigin(e){return this.crossOrigin=
e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){
return this.requestHeader=e,this}};Cp.DEFAULT_MATERIAL_NAME="__DEFAULT";var qc=class extends yn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new be(e),this.intensity=t}dispose(){}copy(e,t){return super.
copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.
intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),
this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),
this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Zc=class extends qc{constructor(e,t,i){
super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(yn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new be(t)}copy(e,t){
return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},sd=new Re,z0=new L,I0=new L,Rp=class{constructor(e){this.camera=e,this.intensity=1,
this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new se(512,512),this.map=null,this.mapPass=null,this.matrix=new Re,this.autoUpdate=
!0,this.needsUpdate=!1,this._frustum=new Xo,this._frameExtents=new se(1,1),this._viewportCount=1,this._viewports=[new wt(0,0,1,1)]}getViewportCount(){
return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;z0.setFromMatrixPosition(e.matrixWorld),
t.position.copy(z0),I0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(I0),t.updateMatrixWorld(),sd.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),
this._frustum.setFromProjectionMatrix(sd),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(sd)}getViewport(e){return this._viewports[e]}getFrameExtents(){
return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.
intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){
let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),
this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).
object,delete e.camera.matrix,e}};var OT=new Re,NT=new L,DT=new L;var Pp=class extends Rp{constructor(){super(new Wo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Yc=class extends qc{constructor(e,t){super(e,
t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(yn.DEFAULT_UP),this.updateMatrix(),this.target=new yn,this.shadow=new Pp}dispose(){
this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var UT=new Re,BT=new Re,FT=new Re;var GT=new L,kT=new pt,VT=new L,HT=new L;var XT=new L,WT=new pt,jT=new L,qT=new L;var kp="\\[\\]\\.:\\/",uM=new RegExp("["+kp+"]","g"),ld="[^"+kp+"]",dM="[^"+kp.replace("\\.","")+"]",pM=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace(
"WC",ld)+/(WCOD+)?/.source.replace("WCOD",dM)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ld)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ld)+"$"),
fM=["material","materials","bones","map"],Gt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.
parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?
new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(uM,"")}static parseTrackName(e){let t=pM.exec(e);if(t===
null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},
r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let a=i.nodeName.substring(r+1);fM.indexOf(a)!==-1&&(i.nodeName=i.nodeName.substring(
0,r),i.objectName=a)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+
e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(
t);if(i!==void 0)return i}if(e.children){let i=function(a){for(let o=0;o<a.length;o++){let s=a[o];if(s.name===t||s.uuid===t)return s;let l=i(s.children);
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
 of objectName, but is undefined.",this,e);e=e[c]}}let o=e[r];if(o===void 0){let c=t.nodeName;return void console.error("THREE.PropertyBinding: Trying\
 to update property for track: "+c+"."+r+" but it wasn't found.",e)}let s=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?s=this.Versioning.
NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(a!==void 0){if(r==="morphTa\
rgetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a g\
eometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node do\
es not have a geometry.morphAttributes.",this);e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}l=this.BindingType.ArrayElement,this.
resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.
isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][s]}unbind(){
this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Gt.Composite=class{constructor(n,e,t){let i=t||Gt.parseTrackName(
e);this._targetGroup=n,this._bindings=n.subscribe_(e,i)}getValue(n,e){this.bind();let t=this._targetGroup.nCachedObjects_,i=this._bindings[t];i!==void 0&&
i.getValue(n,e)}setValue(n,e){let t=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=t.length;i!==r;++i)t[i].setValue(n,e)}bind(){let n=this.
_bindings;for(let e=this._targetGroup.nCachedObjects_,t=n.length;e!==t;++e)n[e].bind()}unbind(){let n=this._bindings;for(let e=this._targetGroup.nCachedObjects_,
t=n.length;e!==t;++e)n[e].unbind()}},Gt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Gt.prototype.Versioning={None:0,
NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Gt.prototype.GetterByBindingType=[Gt.prototype._getValue_direct,Gt.prototype._getValue_array,Gt.prototype._getValue_arrayElement,
Gt.prototype._getValue_toArray],Gt.prototype.SetterByBindingTypeAndVersioning=[[Gt.prototype._setValue_direct,Gt.prototype._setValue_direct_setNeedsUpdate,
Gt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_array,Gt.prototype._setValue_array_setNeedsUpdate,Gt.prototype._setValue_array_setMatrixWorldNeedsUpdate],
[Gt.prototype._setValue_arrayElement,Gt.prototype._setValue_arrayElement_setNeedsUpdate,Gt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],
[Gt.prototype._setValue_fromArray,Gt.prototype._setValue_fromArray_setNeedsUpdate,Gt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ZT=new Float32Array(1);var YT=new Re;var JT=new se;var KT=new L,$T=new L;var QT=new L;var e3=new L,t3=new Re,n3=new Re;var i3=new L,r3=new be,a3=new be;var o3=new L,s3=new L,l3=new L;var c3=new L,h3=new $s;var u3=new Ri;var d3=new L;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}})),typeof window<"u"&&(window.__THREE__?
console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var F=(n,e=1)=>{let t=new be(n);return[t.r*e,t.g*e,t.b*e]},Ut=new L,Vp=new Re,W=(n=0,e=0,t=0,i=0,r=0,a=0,o=1)=>new Re().compose(new L(n,e,t),new pt().
setFromEuler(new It(r,i,a,"YXZ")),new L(o,o,o)),Se=class{constructor(){this.p=[],this.n=[],this.c=[],this.uv=[]}v3(e,t){return Ut.set(...t),e&&Ut.applyMatrix4(
e),[Ut.x,Ut.y,Ut.z]}tri(e,t,i,r,a=r,o=r,s,l,c){if(!s){let h=t[0]-e[0],d=t[1]-e[1],u=t[2]-e[2],p=i[0]-e[0],m=i[1]-e[1],g=i[2]-e[2],f=[d*g-u*m,u*p-h*g,h*
m-d*p],v=Math.hypot(...f)||1;s=l=c=f.map(x=>x/v)}this.p.push(...e,...t,...i),this.n.push(...s,...l,...c),this.c.push(...r,...a,...o),this.uv.push(0,0,
0,0,0,0)}quad(e,t,i,r,a,o=a){this.tri(e,t,i,a,a,o),this.tri(e,i,r,a,o,o)}poli(e,t,i){let r=t.map(a=>this.v3(e,a));for(let a=1;a<r.length-1;a++)this.tri(
r[0],r[a],r[a+1],i)}box(e,t,i,r,a,{ao:o=.55,su:s=1.12,y0:l=0}={}){let c=t/2,h=r/2,d=a.map(f=>f*o),u=a.map(f=>f*s),p=(f,v,x)=>this.v3(e,[f,v,x]),m=l,g=l+
i;return this.quad(p(-c,m,h),p(c,m,h),p(c,g,h),p(-c,g,h),d,a),this.quad(p(c,m,-h),p(-c,m,-h),p(-c,g,-h),p(c,g,-h),d,a),this.quad(p(c,m,h),p(c,m,-h),p(
c,g,-h),p(c,g,h),d,a),this.quad(p(-c,m,-h),p(-c,m,h),p(-c,g,h),p(-c,g,-h),d,a),this.quad(p(-c,g,h),p(c,g,h),p(c,g,-h),p(-c,g,-h),u),this}cil(e,t,i,r,a,o,{
ao:s=.6,su:l=1.1,y0:c=0,tappo:h=!0}={}){let d=o.map(f=>f*s),u=o.map(f=>f*l),p=new Ze().setFromMatrix4(e||Vp),m=(f,v,x)=>this.v3(e,[Math.cos(f)*v,x,Math.
sin(f)*v]),g=f=>(Ut.set(Math.cos(f)*r,t-i,Math.sin(f)*r).applyMatrix3(p).normalize(),[Ut.x,Ut.y,Ut.z]);for(let f=0;f<a;f++){let v=f/a*Math.PI*2,x=(f+1)/
a*Math.PI*2,y=m(v,t,c),M=m(x,t,c),b=m(x,i,c+r),_=m(v,i,c+r),S=g(v),T=g(x);this.tri(y,b,M,d,o,d,S,T,T),this.tri(y,_,b,d,o,o,S,S,T),h&&this.tri(this.v3(
e,[0,c+r,0]),b,_,u)}return this}sfera(e,t,i,r=14,{y:a=0,ao:o=.7}={}){let s=new Ze().setFromMatrix4(e||Vp),l=Math.ceil(r*.6),c=(h,d)=>{let u=d/r*Math.PI*
2,p=h/l*Math.PI,m=[Math.sin(p)*Math.cos(u),Math.cos(p),Math.sin(p)*Math.sin(u)],g=i.map(f=>f*(o+(1-o)*(m[1]*.5+.5)));return Ut.set(...m).applyMatrix3(
s).normalize(),[this.v3(e,[m[0]*t,m[1]*t+a,m[2]*t]),g,[Ut.x,Ut.y,Ut.z]]};for(let h=0;h<l;h++)for(let d=0;d<r;d++){let u=c(h,d),p=c(h+1,d),m=c(h+1,d+1),
g=c(h,d+1);h&&this.tri(u[0],g[0],m[0],u[1],g[1],m[1],u[2],g[2],m[2]),h<l-1&&this.tri(u[0],m[0],p[0],u[1],m[1],p[1],u[2],m[2],p[2])}return this}prisma(e,t,i,r,{
fianco:a=r,ao:o=.6}={}){let s=i/2,l=Math.max(...t.map(u=>u[1])),c=Math.min(...t.map(u=>u[1])),h=(u,p)=>p.map(m=>m*mM(o,1.05,(u-c)/(l-c||1))),d=$i.triangulateShape(
t.map(u=>new se(...u)),[]);for(let u of d){let[p,m,g]=u.map(f=>t[f]);this.tri(this.v3(e,[p[0],p[1],s]),this.v3(e,[m[0],m[1],s]),this.v3(e,[g[0],g[1],s]),
h(p[1],a),h(m[1],a),h(g[1],a)),this.tri(this.v3(e,[g[0],g[1],-s]),this.v3(e,[m[0],m[1],-s]),this.v3(e,[p[0],p[1],-s]),h(g[1],a),h(m[1],a),h(p[1],a))}for(let u=0;u<
t.length;u++){let p=t[u],m=t[(u+1)%t.length],g=h(p[1],r),f=h(m[1],r),v=this.v3(e,[p[0],p[1],s]),x=this.v3(e,[p[0],p[1],-s]),y=this.v3(e,[m[0],m[1],-s]),
M=this.v3(e,[m[0],m[1],s]);this.tri(v,x,y,g,g,f),this.tri(v,y,M,g,f,f)}return this}geo(){let e=new Le;return e.setAttribute("position",new ve(this.p,3)),
e.setAttribute("normal",new ve(this.n,3)),e.setAttribute("color",new ve(this.c,3)),e}},mM=(n,e,t)=>n+(e-n)*t;function je(n,e,t,{srgb:i=!0,rep:r=!1,pix:a=!1}={}){
let o=document.createElement("canvas");o.width=n,o.height=e;let s=o.getContext("2d");t(s,n,e);let l=new Fc(o);return i&&(l.colorSpace=En),r&&(l.wrapS=
l.wrapT=Jr),a?(l.magFilter=ii,l.minFilter=Ei,l.generateMipmaps=!1):l.anisotropy=8,l.ctx=s,l}var eh=5,xt=n=>{eh=n},$=()=>(eh=Math.imul(eh,1664525)+1013904223>>>
0,eh/4294967296);Se.prototype.da=function(n,e,t,{ao:i=1,su:r=1}={}){let a=e.index?e.toNonIndexed():e,o=a.attributes.position,s=a.attributes.normal,l=new Ze().
setFromMatrix4(n||Vp);e.computeBoundingBox();let c=e.boundingBox.min.y,h=e.boundingBox.max.y-c||1;for(let d=0;d<o.count;d++){Ut.fromBufferAttribute(o,
d);let u=(Ut.y-c)/h,p=typeof t=="function"?t(Ut.x,Ut.y,Ut.z):t,m=i+(r-i)*u;n&&Ut.applyMatrix4(n),this.p.push(Ut.x,Ut.y,Ut.z),Ut.fromBufferAttribute(s,
d).applyMatrix3(l).normalize(),this.n.push(Ut.x,Ut.y,Ut.z),this.c.push(p[0]*m,p[1]*m,p[2]*m),this.uv.push(0,0)}return this};Se.prototype.tornio=function(n,e,t,i,r){
return this.da(n,new Jt(e.map(a=>new se(Math.max(1e-4,a[0]),a[1])),t),i,r)};function Hp(n){return je(128,128,(e,t,i)=>{let r=n==="cono"?null:n==="riga"?e.createLinearGradient(0,0,0,i):e.createRadialGradient(64,64,0,64,64,64);if(r)
n==="riga"?(r.addColorStop(0,"rgba(255,255,255,0)"),r.addColorStop(.5,"rgba(255,255,255,1)"),r.addColorStop(1,"rgba(255,255,255,0)")):(r.addColorStop(
0,"rgba(255,255,255,1)"),r.addColorStop(.35,"rgba(255,255,255,.45)"),r.addColorStop(1,"rgba(255,255,255,0)")),e.fillStyle=r,e.fillRect(0,0,t,i);else{let a=e.
createImageData(t,i);for(let o=0;o<i;o++)for(let s=0;s<t;s++){let l=s/t,c=(o/i-.5)*2,h=.16+.62*l,d=Math.max(0,1-(c/h)**2)*Math.max(0,1-l)**1.3*Math.min(
1,l*9),u=(o*t+s)*4;a.data[u]=a.data[u+1]=a.data[u+2]=255,a.data[u+3]=d*255}e.putImageData(a,0,0)}},{srgb:!1})}var a1=.016666666666666666,Bn=24,ge=(n,e,t)=>Math.max(e,Math.min(t,n)),ie=(n,e,t)=>n+(e-n)*t,ae=n=>(n=ge(n,0,1),n*n*(3-2*n)),Li=(n,e)=>(n%e+e)%e,o1=(n,e)=>Math.
atan2(Math.sin(n-e),Math.cos(n-e)),tr=n=>{let e=n>>>0;return()=>(e=Math.imul(e,1664525)+1013904223>>>0,e/4294967296)};function s1(n,e){let t=e.scena,i=new Qs,{P:r,N:a,LUNG:o}=e.T;i.background=new be(t.sfondo),i.fog=new Dc(t.nebbia.colore,t.nebbia.gara[0],t.nebbia.gara[1]);
let s=new Qs;s.background=new be(t.riflessi.fondo);for(let[u,p,m,g,f,v,x,y]of t.riflessi.luci){let M=new ye(new ft(g,f,v),new We({color:new be(x).multiplyScalar(
y)}));M.position.set(u,p,m),s.add(M)}let l=new jo(n);i.environment=l.fromScene(s,.03).texture,i.environmentIntensity=.55,l.dispose();let c={opaco:new _e(
{vertexColors:!0,roughness:.72,metalness:0}),lucido:new _e({vertexColors:!0,roughness:.24,metalness:.12}),cromo:new _e({vertexColors:!0,roughness:.16,
metalness:.9,envMap:i.environment,envMapIntensity:1.9}),luce:new We({vertexColors:!0})},h={S:i,C:e,mat:c,luci:{},FO:new Se,FL:new Se,FC:new Se,FN:new Se,
sfTondo:Hp("tondo")},d=Hp("riga");return h.metti=(u,p,{ombra:m=!0,riceve:g=!0}={})=>{let f=new ye(u,p);return f.castShadow=m,f.receiveShadow=g,i.add(f),
f},h.alone=(u,p,m=d)=>new We({color:new be(u),map:m,transparent:!0,opacity:p,blending:ea,depthWrite:!1,side:bt,fog:!0}),h.serie=(u,p)=>{let m=[],g=Math.
round(e.T.sDi(u)/o*a),f=p>u?Math.round(e.T.sDi(p)/o*a):a+Math.round(e.T.sDi(p)/o*a);for(;g<=f;g++)m.push(g);return m},h.nastro=(u,p,m,g,f)=>{let v=[],
x=[],y=[];u.forEach((_,S)=>{let T=r[Li(_,a)],w=(T.h??0)+g,E=typeof p=="function"?p(T):p;v.push(T.x+T.nx*(E-m),w,T.z+T.nz*(E-m),T.x+T.nx*(E+m),w,T.z+T.
nz*(E+m)),x.push(S*.1,0,S*.1,1),S&&y.push(S*2-2,S*2-1,S*2,S*2-1,S*2+1,S*2)});let M=new Le;M.setAttribute("position",new ve(v,3)),M.setAttribute("uv",new ve(
x,2)),M.setIndex(y);let b=new ye(M,f);return b.renderOrder=2,i.add(b),b},h.chiudi=()=>{h.metti(h.FO.geo(),c.opaco),h.metti(h.FL.geo(),c.lucido),h.metti(
h.FC.geo(),c.cromo),h.metti(h.FN.geo(),c.luce,{ombra:!1,riceve:!1}),h.tri=["FO","FL","FC","FN"].map(u=>h[u].p.length/9|0)},h}var l1=.42;function c1(n){let e=n.length/3,t=[];for(let i of[1,-1])for(let r of[1,-1]){let a=9,o=-9,s=0;for(let l=0;l<e;l++){let c=n[l*3]*i,h=n[l*3+2]*
r;n[l*3+1]>.03||c<.12||h<.1||(a=Math.min(a,c),o=Math.max(o,c),s=Math.max(s,h))}t.push(o>0?{a:i*(a+o)/2,b:r*(s-.03)}:{a:i*.33,b:r*.24})}return t}function h1(n,e,t,i,r){
let a=Math.cos(i),o=Math.sin(i),s=r(e,t);return n.map(({a:l,b:c})=>{let h=r(e+a*l-o*c,t+o*l+a*c);return Math.abs(h-s)>l1?s:h})}function u1(n,e){let t=(n[0].
a+n[1].a-n[2].a-n[3].a)/2,i=(n[0].b-n[1].b+n[2].b-n[3].b)/2;return{bec:ge(Math.atan2((e[0]+e[1]-e[2]-e[3])/2,t),-.7,.7),rol:ge(-Math.atan2((e[0]-e[1]+
e[2]-e[3])/2,i),-.5,.5)}}function d1(n,e,t,i,r,a,o,s){let l=Math.cos(r),c=Math.sin(r),h=Math.cos(o),d=Math.sin(o),u=Math.cos(a),p=Math.sin(a),m=0;for(let{
a:g,b:f}of n){let v=g*h,x=g*d*p+f*u,y=s(e+l*v-c*x,i+c*v+l*x),M=y-(t+g*d*u-f*p);M>m&&y-t<l1&&(m=M)}return m}var th=new Map,p1=52,g1=[1.12,1.25,1.12,1.5,1.12];function gM(n){let e=new DataView(n);if(e.getUint32(0)!==1414812211)throw Error("modello non riconos\
ciuto");let t=e.getUint32(4,!0),i=[8,12,16].map(p=>e.getUint32(p,!0)),r=20,a=new be,o=new Float32Array(t*3),s=new Float32Array(t*3),l=new Float32Array(
t*3),c=new Float32Array(t*3),h=new Uint8Array(t*4);for(let p=0;p<t;p++){let m=r+p*16;for(let f=0;f<3;f++)o[p*3+f]=e.getInt16(m+f*2,!0)/8192,s[p*3+f]=e.
getInt8(m+6+f)/127,l[p*3+f]=e.getInt8(m+9+f)/127;let g=e.getUint8(m+15);for(let f=0;f<3;f++)h[p*4+f]=e.getUint8(m+12+f);h[p*4+3]=g<3?255-g:g,v1(c,p,h,
g1[g],a)}let d=new Le;d.setAttribute("position",new ht(o,3)),d.setAttribute("normal",new ht(s,3)),d.setAttribute("liscia",new ht(l,3)),d.setAttribute(
"color",new ht(c,3)),d.setIndex(new ht(new Uint16Array(n.slice(r+t*16)),1));let u=0;return i.forEach((p,m)=>{p&&d.addGroup(u,p,m),u+=p}),d.computeBoundingBox(),
d.computeBoundingSphere(),d.userData.crudi=h,d}var v1=(n,e,t,i,r)=>{r.setRGB(t[e*4]/255,t[e*4+1]/255,t[e*4+2]/255,En),n[e*3]=r.r*i,n[e*3+1]=r.g*i,n[e*
3+2]=r.b*i};function x1(n,e,t,i){var d;let r=window.TTRResultVisuals?.tintPixels,a=(d=n.userData).vernici??(d.vernici=new Map);if(!t||!r)return n;if(a.
has(t))return a.get(t);let{crudi:o}=n.userData,s=o.slice();if(!r(s,e,t,i))return n;let l=n.attributes.color.array.slice(),c=new be,h=new Le;for(let u=0;u<
s.length/4;u++)o[u*4+3]>200&&v1(l,u,s,g1[255-o[u*4+3]],c);for(let u of["position","normal","liscia"])h.setAttribute(u,n.attributes[u]);h.setAttribute(
"color",new ht(l,3)),h.setIndex(n.index);for(let u of n.groups)h.addGroup(u.start,u.count,u.materialIndex);return h.boundingBox=n.boundingBox,h.boundingSphere=
n.boundingSphere,a.set(t,h),h}function ol(n,e,t=""){if(!th.has(n)){let i=fetch(`${e}${n}.bin${t&&"?v="+t}`).then(r=>{if(!r.ok)throw Error(`auto ${n}: ${r.
status}`);return r.arrayBuffer()}).then(gM);i.catch(()=>th.delete(n)),th.set(n,i)}return th.get(n)}var vM=()=>je(64,64,n=>{let e=n.createRadialGradient(
32,32,0,32,32,32);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.55,"rgba(255,255,255,.85)"),e.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=
e,n.fillRect(0,0,64,64)},{srgb:!1});function xM(n){n.matAuto??(n.matAuto=[new _e({vertexColors:!0,roughness:.22,metalness:.18,envMap:n.S.environment,envMapIntensity:1.15}),
new _e({vertexColors:!0,roughness:.75}),new We({vertexColors:!0})]);for(let e of n.matAuto)Object.assign(e,{stencilWrite:!0,stencilFunc:q0,stencilZPass:W0});
n.contorno??(n.contorno=new dn({side:bt,stencilWrite:!0,stencilFunc:j0,uniforms:{s:{value:.0016}},vertexShader:"attribute vec3 liscia;uniform float s;\
void main(){vec4 q=modelViewMatrix*vec4(position,1.);vec3 n=normalize(normalMatrix*liscia);q.xyz+=n*s*-q.z;q.xyz*=1.-.1/length(q.xyz);gl_Position=proj\
ectionMatrix*q;}",fragmentShader:"void main(){gl_FragColor=vec4(.009,.011,.03,1.);}"})),n.contornoForte??(n.contornoForte=n.contorno.clone()),n.matSagoma??
(n.matSagoma=new dn({uniforms:{c:{value:new be(n.C.scena.freccia||"#5dffd0")}},vertexShader:"void main(){vec4 q=modelViewMatrix*vec4(position,1.);q.xy\
z*=1.-1./length(q.xyz);gl_Position=projectionMatrix*q;}",fragmentShader:"uniform vec3 c;void main(){gl_FragColor=vec4(c,.5);}",blending:O0,depthFunc:zp,
depthWrite:!1})),n.matOmbra??(n.matOmbra=new We({map:vM(),color:"#1a0c08",transparent:!0,opacity:.62,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3}))}
var f1=(n,e,t)=>{let i=s=>s>.008856?Math.cbrt(s):7.787*s+.13793103448275862,r=i((n*.4124+e*.3576+t*.1805)/.95047),a=i(n*.2126+e*.7152+t*.0722),o=i((n*
.0193+e*.1192+t*.9505)/1.08883);return[116*a-16,500*(r-a),200*(a-o)]};function m1(n,e){let t=n.attributes.color,i=n.attributes.position,r=n.index,a=n.
groups[0]?.count??r.count,o=new be(e),s=f1(o.r,o.g,o.b),l=new L,c=new L,h=new L,d=0,u=0;for(let p=0;p<a;p+=3){let[m,g,f]=[0,1,2].map(y=>r.getX(p+y));l.
fromBufferAttribute(i,m),c.fromBufferAttribute(i,g),h.fromBufferAttribute(i,f);let v=Math.max(0,c.sub(l).cross(h.sub(l)).y),x=f1(t.getX(m)*.88,t.getY(
m)*.88,t.getZ(m)*.88);d+=v*Math.hypot(x[0]-s[0],x[1]-s[1],x[2]-s[2]),u+=v}return d/(u||1)}function y1(n,e,t=1){var d;xM(n);let i=new Ct,r=new ye(e,n.matAuto),
a=m1(e,n.strada||"#808080"),o=new ye(e,a<p1?n.contornoForte:n.contorno),s=e;r.castShadow=!0,r.receiveShadow=!0;let l=new ye(e,n.matSagoma);r.renderOrder=
2,o.renderOrder=2.5,l.renderOrder=1,l.visible=!1,i.add(r,o,l),r.onBeforeRender=o.onBeforeRender=(u,p,m,g,f)=>{f.stencilRef=t};let c=e.boundingBox,h=new ye(
new $e((c.max.x-c.min.x)*1.5,(c.max.z-c.min.z)*1.62).rotateX(-Math.PI/2),n.matOmbra);return h.position.y=.022,h.renderOrder=3,i.add(h),i.userData={ombra:h,
sagoma:l,stacco:a,corpo:r,lungo:c.max.x-c.min.x,largo:c.max.z-c.min.z,alto:c.max.y,ruote:(d=e.userData).ruote??(d.ruote=c1(e.attributes.position.array)),
libera(){n.S.remove(i),e.dispose(),s.dispose(),h.geometry.dispose()},vesti(u=e){if(u===s)return;s=r.geometry=o.geometry=l.geometry=u;let p=i.userData.
stacco=m1(u,n.strada||"#808080");o.material=p<p1?n.contornoForte:n.contorno}},n.S.add(i),i}var yM=new pt,MM=new L(0,0,1),ia=new Re,mi=new pt,Va=new L,Yo=new L,nh=new It(0,0,0,"YXZ"),M1=new L(1,1,1),ih=new be,_M=new L(1,0,0),Ha=new Re().makeScale(
0,0,0),_1=(n,e=n.count)=>{for(let t=0;t<e;t++)n.setMatrixAt(t,Ha);return n.instanceMatrix.needsUpdate=!0,n};function b1(n,{quota:e,tracce:t=null}={}){
let{S:i}=n,r=(j,ne,fe,le={})=>{let R=new on(j,ne,fe);return R.frustumCulled=!1,Object.assign(R,le),_1(R),i.add(R),R},a=200,o=Array.from({length:a},()=>({
v:0})),s=r(new ft(.1,.1,.1),new We,a),l=0,c=!1;for(let j=0;j<a;j++)s.setColorAt(j,ih.set("#fff"));let h=(j,ne,fe,le,R,P=4,z=4,O=1)=>{for(let D=0;D<le;D++){
let k=o[l=(l+1)%a],I=Math.random()*6.283,X=Math.random()*P;Object.assign(k,{x:j,y:ne,z:fe,a:Math.cos(I)*X,b:z*(.4+Math.random()),c:Math.sin(I)*X,v:.55+
Math.random()*.4,s:.6+Math.random()}),s.setColorAt(l,ih.set(R).multiplyScalar(O))}s.instanceColor.needsUpdate=!0},d=56,u=Array.from({length:d},()=>({t:1})),
p=r(new zi(1,1),new _e({color:"#fffaf2",roughness:1,emissive:"#fff1de",emissiveIntensity:.28,transparent:!0,opacity:.8,depthWrite:!1}),d,{renderOrder:5}),
m=0,g=!1,f=(j,ne,fe,le,R,P=.2,z=.55)=>{Object.assign(u[m=(m+1)%d],{x:j,y:ne,z:fe,vx:le,vz:R,r:P*(.8+Math.random()*.5),t:0,d:z*(.8+Math.random()*.4)})},
v=1300,x=r(new $e(.5,.11).rotateX(-Math.PI/2),new We({transparent:!0,opacity:t?.opaco??.32,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),v,{
renderOrder:1}),y=0;for(let j=0;j<v;j++)x.setColorAt(j,ih.set("#fff"));function M(j){let ne=j.aria||j.cade||Math.abs(j.speed)<20?null:t?.colore(j);if(!ne){
j.tx=null;return}if(j.tx!=null&&Math.hypot(j.rx-j.tx,j.rz-j.tz)<.4)return;let fe=j.tx==null?j.ra:Math.atan2(j.rz-j.tz,j.rx-j.tx),le=j.tx==null;if(j.tx=
j.rx,j.tz=j.rz,!le){for(let R of[.2,-.2])for(let P of j.deriva>.12?[-.34]:[-.1]){let z=j.rx+Math.cos(j.ra)*P-Math.sin(j.ra)*R,O=j.rz+Math.sin(j.ra)*P+
Math.cos(j.ra)*R;y=(y+1)%v,x.setMatrixAt(y,ia.compose(Va.set(z,e(z,O)+.025,O),mi.setFromEuler(nh.set(0,-fe,0)),M1)),x.setColorAt(y,ih.set(ne))}x.instanceMatrix.
needsUpdate=x.instanceColor.needsUpdate=!0}}let b=new fi(.1,1,9).rotateZ(Math.PI/2).translate(-.5,0,0),_=r(b,new We({color:new be("#ff7a1e").multiplyScalar(
1.7),transparent:!0,opacity:.92,depthWrite:!1}),16,{renderOrder:5}),S=r(b,new We({color:new be("#fff0a8").multiplyScalar(1.6)}),16,{renderOrder:6}),T=14,
w=(()=>{let fe=[0,.035,0],le=[];for(let P=1;P<=5;P++)for(let z=0;z<40;z++){let O=z/40*6.2832,D=P/5,k=D*(1+.1*Math.sin(O*3+1)+.07*Math.sin(O*5+.4));fe.
push(Math.cos(O)*k,.035*Math.sqrt(Math.max(0,1-D**5)),Math.sin(O)*k*.86);let I=1+(P-1)*40+z,X=1+(P-1)*40+(z+1)%40;P===1?le.push(0,X,I):le.push(I-40,X-
40,I,X-40,X,I)}let R=new Le;return R.setAttribute("position",new ve(fe,3)),R.setIndex(le),R.computeVertexNormals(),R})(),E=r(w,new Dt({color:"#14101c",
roughness:.08,metalness:.25,clearcoat:1,clearcoatRoughness:.05,iridescence:1,iridescenceIOR:1.6}),T,{renderOrder:1,receiveShadow:!0}),A=r(new Oe(.035,
.035,1,7).rotateZ(Math.PI/2).translate(.5,0,0),new _e({color:"#59636e",roughness:.35,metalness:.7}),8,{castShadow:!0}),C=new Se;C.da(W(0,0,0),new Oe(.11,
.13,.16,10).rotateZ(Math.PI/2),F("#f2b233"));for(let j of[0,2.094,4.189]){let ne=new Re().makeRotationX(j);C.da(ne.clone().multiply(W(.12,.1,0,0,0,.5)),
new ft(.2,.05,.07),F("#cfd6de")),C.da(ne.clone().multiply(W(.26,.12,0,0,0,-.5)),new ft(.14,.045,.06),F("#cfd6de"))}let U=r(C.geo(),new _e({vertexColors:!0,
roughness:.3,metalness:.4}),8,{castShadow:!0}),V=j=>new _e({roughness:.28,metalness:.1,map:je(128,128,ne=>{ne.fillStyle="#ffe27a",ne.fillRect(0,0,128,
128),ne.fillStyle=j,ne.fillRect(7,7,114,114),ne.fillStyle="rgba(255,255,255,.14)",ne.fillRect(7,7,114,40),ne.font='900 84px "Arial Black",Impact,syste\
m-ui',ne.textAlign="center",ne.textBaseline="middle",ne.lineJoin="round",ne.lineWidth=16,ne.strokeStyle="#12264f",ne.strokeText("?",64,70),ne.fillStyle=
"#fff1b0",ne.fillText("?",64,70)})}),H=["#1478c8","#1a5fc0","#4fd4f2"].map(V),G=[H[0],H[1],H[2],H[1],H[0],H[1]],q=new ft(.54,.54,.54),N=new We({map:n.
sfTondo,color:"#1d3f8a",transparent:!0,opacity:.5,depthWrite:!1});for(let j of G)j.emissive=new be("#1b4f9a"),j.emissiveIntensity=.22;let Z=Array.from(
{length:6},()=>{let j=new Ct,ne=new ye(q,G),fe=new ye(new $e(1.1,.9).rotateX(-Math.PI/2),N);return ne.castShadow=!0,fe.renderOrder=3,j.add(ne,fe),j.visible=
!1,j.userData={m:ne,o:fe,k:1,su:!0},i.add(j),j});function ee(j,ne,fe){if(c||o.some(z=>z.v>0)){c=!1;for(let z=0;z<a;z++){let O=o[z];O.v>0?(c=!0,O.v-=ne*
1.4,O.b-=15*ne,O.x+=O.a*ne,O.y+=O.b*ne,O.z+=O.c*ne,s.setMatrixAt(z,ia.compose(Va.set(O.x,O.y,O.z),mi.setFromEuler(nh.set(O.v*9,O.v*7,0)),Yo.setScalar(
Math.max(.01,O.v)*O.s)))):s.setMatrixAt(z,Ha)}s.instanceMatrix.needsUpdate=!0}if(g||u.some(z=>z.t<1)){g=!1;for(let z=0;z<d;z++){let O=u[z];if(O.t<1){g=
!0,O.t+=ne/O.d,O.x+=O.vx*ne,O.z+=O.vz*ne,O.y+=ne*.55;let D=Math.exp(-ne*3);O.vx*=D,O.vz*=D;let k=O.r*(O.t<.35?ae(O.t/.35):1-ae((O.t-.35)/.65));p.setMatrixAt(
z,k>.004?ia.compose(Va.set(O.x,O.y+k*.5,O.z),mi.identity(),Yo.set(k,k*.86,k)):Ha)}else p.setMatrixAt(z,Ha)}p.instanceMatrix.needsUpdate=!0}let le=0,R=0;
for(let z of j.cars){if(M(z),z.deriva>.16&&z.speed>95&&!z.aria&&!z.cade&&ne>0)for(z.fuma=(z.fuma||0)+ne*(14+26*ge(z.deriva,0,.7));z.fuma>1;){z.fuma--;
let O=Math.random()>.5?.2:-.2,D=z.rx-Math.cos(z.ra)*.4-Math.sin(z.ra)*O,k=z.rz-Math.sin(z.ra)*.4+Math.cos(z.ra)*O;f(D,z.rh+.05,k,z.vxu*.22+(Math.random()-
.5),z.vzu*.22+(Math.random()-.5),.13+.16*ge(z.deriva,0,.8),.5)}if(z.turbo>0&&le<8){let O=1+.25*Math.sin(fe*61+z.id),D=ae(Math.min(1,z.turbo*5));for(let k of[
.13,-.13]){let I=z.rx-Math.cos(z.ra)*z.lungo*.48-Math.sin(z.ra)*k,X=z.rz-Math.sin(z.ra)*z.lungo*.48+Math.cos(z.ra)*k;mi.setFromEuler(nh.set(0,-z.ra,z.
bec||0)),_.setMatrixAt(le*2+(k>0?0:1),ia.compose(Va.set(I,z.rh+.2,X),mi,Yo.set(.95*O*D,1.15,1.15))),S.setMatrixAt(le*2+(k>0?0:1),ia.compose(Va,mi,Yo.set(
.5*O*D,.62,.62)))}le++,ne>0&&Math.random()<.5&&f(z.rx-Math.cos(z.ra)*1.1,z.rh+.16,z.rz-Math.sin(z.ra)*1.1,0,0,.12,.4)}if(z.preda&&R<8){let O=Va.set(z.
rx+Math.cos(z.ra)*z.lungo*.46,z.rh+.24,z.rz+Math.sin(z.ra)*z.lungo*.46).clone(),D=Yo.set(z.preda.rx-Math.cos(z.preda.ra)*z.preda.lungo*.46,z.preda.rh+
.24,z.preda.rz-Math.sin(z.preda.ra)*z.preda.lungo*.46).clone(),k=O.distanceTo(D);k>.05&&(mi.setFromUnitVectors(_M,D.clone().sub(O).normalize()),A.setMatrixAt(
R,ia.compose(O,mi,new L(k,1,1))),U.setMatrixAt(R,ia.compose(D,mi,M1)),R++)}}for(let[z,O,D]of[[_,le*2,16],[S,le*2,16],[A,R,8],[U,R,8]]){if(O||z.usati){
for(let k=O;k<D;k++)z.setMatrixAt(k,Ha);z.instanceMatrix.needsUpdate=!0}z.usati=O,z.visible=O>0}let P=Math.min(T,j.olio.length);if(P||E.usati){for(let z=0;z<
T;z++){let O=j.olio[z];if(z<P){let D=Math.min(ae(O.eta/.22),ae(O.resta/.8))*O.r;mi.setFromEuler(nh.set(0,O.fase,0)),O.pende&&mi.premultiply(yM.setFromAxisAngle(
MM,O.pende)),E.setMatrixAt(z,D>.01?ia.compose(Va.set(O.x,(O.y??e(O.x,O.z))+.018,O.z),mi,Yo.set(D,1,D)):Ha)}else E.setMatrixAt(z,Ha)}E.instanceMatrix.needsUpdate=
!0}E.usati=P,E.visible=P>0,Z.forEach((z,O)=>{let D=j.scatole[O],k=z.userData;if(z.visible=!!D,!D)return;let I=D.pronta;I&&!k.su&&(k.k=0),!I&&k.su&&ne>
0&&(h(D.x,.55,D.z,14,"#58d6f4",3.4,4,1.2),h(D.x,.55,D.z,8,"#ffe27a",3,4,1.2)),k.su=I,k.k=ge(k.k+ne*4.5,0,1);let X=I?ae(k.k):0,J=e(D.x,D.z);z.visible=X>
.01,z.position.set(D.x,J,D.z),k.m.position.y=.52+Math.sin(fe*3.3+D.fase)*.07,k.m.rotation.y=fe*1.9+D.fase,k.m.scale.setScalar(X*(1+.12*Math.sin(Math.PI*
X))),k.o.position.y=.03,k.o.scale.setScalar(X)})}function Q(){for(let j of o)j.v=0;for(let j of u)j.t=1;c=g=!0,_1(x),y=0;for(let j of Z)j.userData.k=1,
j.userData.su=!0}return{schizzi:h,nuvola:f,anima:ee,azzera:Q,mostra(j){for(let ne of[_,S,A,U,E])ne.visible=j;for(let ne of Z)ne.visible=j}}}function S1({gradi:n=48,distanza:e=20,campo:t=31,avanti:i=2.2,molla:r=10,svolta:a=4,giu:o=1,massima:s=16}={}){let l={gradi:n,distanza:e,campo:t,giu:o,
x:0,z:0,px:0,pz:0,vx:0,vz:0,dx:1,dz:0};return l.posa=c=>{l.dx=Math.cos(c.a),l.dz=Math.sin(c.a),l.x=l.px=c.x/45+l.dx*i,l.z=l.pz=c.y/45+l.dz*i,l.vx=l.vz=
0},l.passo=(c,h=a1)=>{let d=1-Math.exp(-h*a);l.px=l.x,l.pz=l.z,l.dx+=(Math.cos(c.a)-l.dx)*d,l.dz+=(Math.sin(c.a)-l.dz)*d,l.vx+=(r*r*(c.x/45+l.dx*i-l.x)-
2*r*l.vx)*h,l.vz+=(r*r*(c.y/45+l.dz*i-l.z)-2*r*l.vz)*h;let u=Math.hypot(l.vx,l.vz),p=c.svelta?40:s;u>p&&(l.vx*=p/u,l.vz*=p/u),l.x+=l.vx*h,l.z+=l.vz*h},
l.dove=c=>[ie(l.px,l.x,c),ie(l.pz,l.z,c)],l}var T1=new Re,bM=new pt,SM=new It,TM=new L,wM=new L,w1=6,Jo=(n,e=0,t=0,i=0,r=0,a=1)=>{T1.compose(TM.set(n.x+e,n.y+t,n.z+i),bM.setFromEuler(SM.set(n.rx+
r,n.ry+r*.6,n.rz+r*.8,"YXZ")),wM.setScalar(Math.max(1e-4,n.s*a))),n.m.setMatrixAt(n.i,T1),n.m.instanceMatrix.needsUpdate=!0};function rh(n,e,t,i,r=!0){
let a=new on(e,t,i.length),o=new be;return a.castShadow=r,a.receiveShadow=!0,a.frustumCulled=!1,i.forEach((s,l)=>{Object.assign(s,{m:a,i:l,s:s.s||1,rx:s.
rx||0,ry:s.ry||0,rz:s.rz||0,t:-1,volo:null}),Jo(s),a.setColorAt(l,o.set(s.c||"#ffffff").multiplyScalar(s.k||1))}),n.S.add(a),i}function ra(n,e,t,i,r,a=()=>!1){
n.mossi=new Set,n.sponde=e,n.polvere=r,n.portaAperta=!1;for(let o of e)o.scoppia=a(o);for(let o of new Set(e.map(s=>s.tipo))){let s=e.filter(l=>l.tipo===
o);rh(n,t[o](),i[o]??i,s,!s[0].scoppia)}}var A1=(n,e,t,i,r)=>{Object.assign(e,{volo:0,dx:0,dy:.05,dz:0,vx:t,vz:r,vy:i,g:0}),n.mossi.add(e)};function E1(n,e,t,i){
for(let r of e.cordoli){let a=n.sponde[r.pezzo];if(!a||a.via)continue;if(r.struscia){a.volo==null&&(a.t=0,a.f=.5,n.mossi.add(a));continue}let o=e.cars[r.
auto],s=Math.hypot(r.vx,r.vz)||1,l=r.vx/s,c=r.vz/s,h=(a.x-o.rx)*-c+(a.z-o.rz)*l,d=(Math.abs(h)<.06?a.i%2-.5:h)<0?-1:1,u=2.6+a.i%3*.6,p=s*1.15+.8;A1(n,
a,l*p-c*d*u,2+a.i*7%5*.3,c*p+l*d*u),i.schizzi(a.x,a.y+.15,a.z,3,n.polvere,2.4,2.6)}for(let r of n.mossi){if(r.volo!=null){if(r.volo+=t,r.volo>w1){if(r.
via){n.mossi.delete(r);continue}let o=Math.min(1,(r.volo-w1)*4);Jo(r,0,.3*(1-o),0,0,o),o>=1&&(r.volo=null,n.mossi.delete(r));continue}if(r.dy>0||r.vy>
0)r.vy-=17*t,r.dy+=r.vy*t,r.dy<=0&&(r.dy=0,r.vy=r.vy<-1.6?-r.vy*.36:0,r.vx*=.55,r.vz*=.55);else{let o=Math.exp(-t*5);r.vx*=o,r.vz*=o}r.dx+=r.vx*t,r.dz+=
r.vz*t,r.g+=Math.hypot(r.vx,r.vz)*t*3,Jo(r,r.dx,r.dy,r.dz,r.g,r.scoppia?0:Math.max(0,Math.min(1,(2.1-r.volo)*3)));continue}if(r.t+=t*2.8,r.t>=1){r.t=-1,
Jo(r),n.mossi.delete(r);continue}let a=Math.sin(Math.PI*r.t)*r.f;Jo(r,r.nx*.17*a,.34*a,r.nz*.17*a,Math.sin(r.t*13)*(1-r.t)*r.f*.4)}}function ah(n,e,t){
for(let i of n.sponde)if(i.porta&&!i.via){if(i.via=!0,i.volo!=null)continue;let r=i.x-e,a=i.z-t,o=Math.hypot(r,a)||1,s=3.4+i.i*7%5*.5;A1(n,i,r/o*s,4.4+
i.i*3%4*.7,a/o*s+1)}}function C1(n){for(let e of n.sponde)(e.via||n.mossi.has(e))&&(e.via=!1,e.t=-1,e.volo=null,Jo(e));n.mossi.clear()}function R1(n,e,{radice:t="assets/palco3d/auto/",versione:i="",calmo:r=!1,qualita:a=2}={}){let o=n.scena,{P:s,N:l}=n.T,c=new Nc({canvas:e,antialias:!1,
powerPreference:"high-performance"});c.shadowMap.enabled=!0,c.shadowMap.type=L0,c.shadowMap.autoUpdate=!1,c.outputColorSpace=na,c.info.autoReset=!1;let h=s1(
c,n),d=h.S;h.strada=o.strada,o.costruisci(h),h.chiudi();let u=new Zc(o.cielo[0],o.cielo[1],1),p=new Yc("#ffffff",2),m={lato:25,su:22,giu:20,...o.ombre};
p.castShadow=!0,p.shadow.mapSize.set(2048,2048),Object.assign(p.shadow.camera,{left:-m.lato,right:m.lato,top:m.su,bottom:-m.giu,near:5,far:m.lontano||
90}),p.shadow.bias=-6e-4,p.shadow.normalBias=.035,d.add(u,p,p.target);let g=new Un(30,2,1,260),f={soglia:[.72,1.5],bagliore:[.62,.85],esposizione:1.02,
vignetta:.62,colore:1,...o.immagine},v=new Le;v.setAttribute("position",new ve([-1,-1,0,3,-1,0,-1,3,0],3));let x=new Wo(-1,1,1,-1,0,1),y=new ye(v);y.frustumCulled=
!1;let M=(me,ze)=>new dn({vertexShader:"varying vec2 u;void main(){u=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"varying \
vec2 u;"+me,uniforms:ze,depthTest:!1,depthWrite:!1}),b=M("uniform sampler2D t;uniform vec2 p,s;void main(){vec3 c=vec3(0.);for(int i=0;i<4;i++){vec2 o\
=vec2(float(i/2)*2.-1.,float(i-(i/2)*2)*2.-1.)*p;vec3 q=min(texture2D(t,u+o).rgb,vec3(6.));float l=max(q.r,max(q.g,q.b));c+=q*smoothstep(s.x,s.y,l);}g\
l_FragColor=vec4(c*.25,1.);}",{t:{value:null},p:{value:new se},s:{value:new se(...f.soglia)}}),_=M("uniform sampler2D t;uniform vec2 d;void main(){vec\
3 c=texture2D(t,u).rgb*.227;c+=(texture2D(t,u+d*1.385).rgb+texture2D(t,u-d*1.385).rgb)*.316;c+=(texture2D(t,u+d*3.231).rgb+texture2D(t,u-d*3.231).rgb)\
*.0703;gl_FragColor=vec4(c,1.);}",{t:{value:null},d:{value:new se}}),S=M("uniform sampler2D t,a,b;uniform float k,e,v0,sa;uniform vec2 bg;vec3 tono(ve\
c3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}void main(){vec3 c=texture2D(t,u).rgb+(texture2D(a,u).rgb*bg.x+texture2D(b,u).rgb*bg.\
y)*k;c=tono(c*e);c=max(vec3(0.),mix(vec3(dot(c,vec3(.3,.59,.11))),c,sa));vec2 v=u-.5;c*=1.-dot(v,v)*v0;c=mix(c*12.92,1.055*pow(max(c,0.),vec3(.41666))\
-.055,step(.0031308,c));gl_FragColor=vec4(c,1.);}",{t:{value:null},a:{value:null},b:{value:null},k:{value:1},e:{value:f.esposizione},v0:{value:f.vignetta},
sa:{value:f.colore},bg:{value:new se(...f.bagliore)}}),T={type:ta,depthBuffer:!1,generateMipmaps:!1},w,E,A,C,U,V=a,H=0,G=0,q=-1,N=1;function Z(me=innerWidth,ze=innerHeight){
if(me===H&&ze===G&&V===q||me<2||ze<2)return;H=me,G=ze,q=V,N=Math.min(devicePixelRatio||1,[1,1.35,2][V]);let Xe=Math.round(me*N),Qe=Math.round(ze*N);c.
setPixelRatio(1),c.setSize(Xe,Qe,!1);for(let Me of[w,E,A,C,U])Me?.dispose();w=new ri(Xe,Qe,{type:T.type,samples:V?4:0,stencilBuffer:!0}),c.setRenderTarget(
w);let Ae=c.getContext();T.type===ta&&Ae.checkFramebufferStatus(Ae.FRAMEBUFFER)!==Ae.FRAMEBUFFER_COMPLETE&&(T.type=Qi,w.dispose(),w=new ri(Xe,Qe,{samples:V?
4:0,stencilBuffer:!0}));let Ge=Me=>new ri(Math.max(8,Xe/Me|0),Math.max(8,Qe/Me|0),T);E=Ge(4),A=Ge(4),C=Ge(10),U=Ge(10),g.aspect=me/ze}let ee=(me,ze)=>{
y.material=me,c.setRenderTarget(ze),c.render(y,x)},Q=[],j=[],ne=b1(h,{quota:n.terreno,tracce:o.tracce}),fe=()=>{for(let me of j)me.userData.libera();j.
length=0};async function le(me){let ze=await Promise.all(me.map(Xe=>ol(Xe,t,i)));return fe(),ze.forEach((Xe,Qe)=>j.push(y1(h,Xe,Qe+1))),Q=ze,o.prepara?.(
ke),!0}let R=me=>me.forEach((ze,Xe)=>Q[Xe]&&j[Xe]?.userData.vesti(x1(Q[Xe],ze.profile.color,ze.variantAccent,ze.profile.id))),P=new ye(new fi(.17,.34,
4),new We({color:new be(o.freccia||"#5dffd0").multiplyScalar(1.5)}));P.rotation.x=Math.PI,d.add(P);let z=S1(n.telecamera),O={x:s[0].x,z:s[0].z},D={...o.
luci[0],da:[...o.luci[0].da]},k=new be(o.luci[0].colore),I=new be,X=new be,J=new be(o.cielo[0]),he=o.cieloSera&&new be(o.cieloSera),Y=new L,ue=new L,ce=new L,
de=1,Pe=0;function Ce(me,ze){let Xe=o.luci.length-1,Qe=ge(me,0,1)*Xe,Ae=Math.min(Xe,Math.floor(Qe)),Ge=o.luci[Ae],Me=o.luci[Math.min(Xe,Ae+1)],nn=Qe-Ae,
Tt=ze<0?1:1-Math.exp(-ze*1.6);for(let Ke in Ge)typeof Ge[Ke]=="number"&&(D[Ke]=ie(D[Ke],ie(Ge[Ke],Me[Ke],nn),Tt));for(let Ke=0;Ke<3;Ke++)D.da[Ke]=ie(D.
da[Ke],ie(Ge.da[Ke],Me.da[Ke],nn),Tt);k.lerp(I.set(Ge.colore).lerp(X.set(Me.colore),nn),Tt)}function Ue(me,ze,Xe){let[Qe,Ae]=z.dove(Xe);O.x=Qe,O.z=Ae+
z.giu,de=me.pano;let Ge=g.aspect,Me=z.gradi*Math.PI/180,nn=z.distanza,Tt=[O.x,Math.sin(Me)*nn,O.z+Math.cos(Me)*nn,O.x,.3,O.z-.2,z.campo],Ke=o.pano.largo;
if(de>0){let Ht=Ke.angolo+(r?0:Math.sin(Pe*.11)*(Ke.oscilla??.2)),uo=[Ke.centro[0]+Math.sin(Ht)*Ke.raggio,Ke.quota,Ke.centro[1]+Math.cos(Ht)*Ke.raggio,
...Ke.guarda,Ke.campo];for(let kr=0;kr<7;kr++)Tt[kr]=ie(Tt[kr],uo[kr],de)}ke.vista&&Tt.splice(0,7,...ke.vista),g.position.set(Tt[0],Tt[1],Tt[2]),g.lookAt(
Tt[3],Tt[4],Tt[5]),g.fov=Tt[6],de>0&&me.sposta?g.setViewOffset(1e3,1e3/Ge,me.sposta[0]*de,me.sposta[1]/Ge*de,1e3,1e3/Ge):g.clearViewOffset(),g.updateProjectionMatrix();
let rn=o.nebbia;d.fog.near=ie(rn.gara[0],rn.pano[0],de),d.fog.far=ie(rn.gara[1],rn.pano[1],de),Ce(me.avanzata,ze);let bn=p.shadow.camera,K=o.ombre?.pano?
ie(1,o.ombre.pano,de):1;bn.k!==K&&(bn.k=K,bn.left=-m.lato*K,bn.right=m.lato*K,bn.top=m.su*K,bn.bottom=-m.giu*K,bn.updateProjectionMatrix()),p.target.position.
set(ie(O.x,Ke.centro[0],de),0,ie(O.z-2,Ke.centro[1],de)),ce.set(D.da[0],D.da[1],D.da[2]+2).normalize(),Y.set(0,1,0).cross(ce).normalize(),ue.copy(ce).
cross(Y);let Ln=p.target.position,hr=2*m.lato*K/2048;Ln.addScaledVector(Y,-Li(Ln.dot(Y),hr)).addScaledVector(ue,-Li(Ln.dot(ue),hr)),p.position.copy(Ln),
p.position.x+=D.da[0],p.position.y+=D.da[1],p.position.z+=2+D.da[2],u.intensity=D.cielo,he&&u.color.copy(J).lerp(he,D.sera),p.intensity=D.sole,p.color.
copy(k),d.environmentIntensity=D.ambiente,o.accendi?.(h,D)}let ke={R:c,S:d,W:h,cam:g,cv:O,C:n,corpi:j,freccia:P,E:ne,schizzi:ne.schizzi,nuvola:ne.nuvola,
tele:z,vicinoA(me,ze){return Math.max(0,1-Math.hypot(me-O.x,ze-O.z)/20)}};function lt(me,ze,Xe=1){Pe+=ze,Z();let Qe=Pe;me.cars.forEach((Me,nn)=>{let Tt=j[nn];
if(!Tt)return;Me.lungo=Tt.userData.lungo;let Ke=Tt.userData.ruote,rn=n.stato.suolo?(Ht,uo)=>n.stato.suolo(Ht,uo,Me,me):n.terreno,bn=Me.aTerra||Me.appoggiata,
K=bn?u1(Ke,h1(Ke,Me.rx,Me.rz,Me.ra,rn)):{bec:Me.pend||0,rol:Me.piega||0};Me.bec=ie(Me.bec||0,K.bec,1-Math.exp(-ze*14)),Me.rol=ie(Me.rol||0,K.rol-Me.sterzo*
ge(Me.speed/300,0,1)*.07+(Me.scuote||0),1-Math.exp(-ze*12));let Ln=Me.sotto||Me.via?0:d1(Ke,Me.rx,Me.rh,Me.rz,Me.ra,Me.rol,Me.bec,rn),hr=Me.su||0;Me.su=
ze>0?Ln>hr?Math.min(Ln,hr+9*ze):Math.max(Ln,hr-2.4*ze):Ln,Tt.position.set(Me.rx,Me.rh+Me.su+.014,Me.rz),Tt.rotation.set(Me.rol,-Me.ra,Me.bec,"YXZ"),Tt.
visible=!Me.via&&!(Me.grazia>0&&(Qe*12|0)%2),Tt.userData.ombra.visible=Me.aTerra&&!Me.cade,Tt.userData.sagoma.visible=nn===me.io&&!Me.dentro&&!Me.cade&&
me.pano<.5}),Ue(me,ze,Xe),o.anima?.(h,me,ze,Qe,ke),h.sponde&&E1(h,me,ze,ke),ne.anima(me,ze,Qe);let Ae=me.cars[me.io];Ae&&(P.position.set(Ae.rx,Ae.rh+1.55+
Math.sin(Qe*5)*.08,Ae.rz),P.rotation.y=Qe*2.4),P.visible=!!Ae&&me.pano<.6&&!Ae.via,c.info.reset(),c.shadowMap.needsUpdate=!0,c.setRenderTarget(w),c.render(
d,g);let Ge=V?1:0;if(Ge){b.uniforms.t.value=w.texture,b.uniforms.p.value.set(1/w.width,1/w.height),ee(b,E);let Me=(nn,Tt,Ke,rn)=>{_.uniforms.t.value=nn.
texture,_.uniforms.d.value.set(Ke/nn.width,rn/nn.height),ee(_,Tt)};Me(E,A,1,0),Me(A,E,0,1),Me(E,C,1.4,0),Me(C,U,0,1),Me(U,C,1.5,0),Me(C,U,0,1.5)}S.uniforms.
t.value=w.texture,S.uniforms.a.value=E.texture,S.uniforms.b.value=U.texture,S.uniforms.k.value=Ge*.95,ee(S,null)}function rt(me){ne.azzera(),h.sponde&&
C1(h),z.posa(me),o.nuova?.(ke),Ce(0,-1)}return{app:ke,R:c,cam:g,tele:z,corpi:j,schiera:le,vernicia:R,disegna:lt,misura:Z,nuovaGara:rt,get qualita(){return V},
set qualita(me){V=ge(me,0,2)},get dpr(){return N},conto(){return{chiamate:c.info.render.calls,triangoli:c.info.render.triangles,geometrie:c.info.memory.
geometries,trame:c.info.memory.textures}},chiudi(){fe(),d.traverse(me=>me.geometry?.dispose());for(let me of[w,E,A,C,U])me?.dispose();c.dispose(),c.forceContextLoss()}}}var P1=globalThis.TTRCore;function z1(n){let e=n.stato,t={cars:[],io:0,aperta:!0,mossa:1,avanzata:0,pano:1,olio:[],scatole:[],cordoli:[],rumori:[],partita:!1,
t:0,rumore:(s,l,c)=>{t.rumori.length<6&&t.rumori.push([s,l,c])}},i=null;function r(s){i=s;let l=tr(1+Math.floor((s.time||0)*997)+s.cars.length*13);Object.
assign(t,{aperta:!0,mossa:1,avanzata:0,pano:1,partita:!1,t:0}),t.io=Math.max(0,s.cars.indexOf(s.player)),t.cordoli.length=0,t.cars=s.cars.map((c,h)=>({
id:h,modello:c.profile.id,c,rx:c.x/45,rz:c.y/45,ra:c.a,rh:0,vz:0,sh:0,sv:0,prima:{},lungo:(c.length||45)/45,deriva:0,speed:0,sterzo:0})),e.nuova(t,s,l)}
function a(s,l,c){s!==i&&r(s),t.t+=c,t.partita=s.countdown<=0;let h=s.regole3d,d=s.player;t.primo=Math.max(...s.cars.map(p=>P1.racePosition(p))),t.avanzata=
ge((d.done?3:P1.racePosition(d))/3,0,1),t.via=s.intro3d>0?null:s.countdown>0?s.countdown:performance.now()<(s.startGreenUntil||0)?0:null;let u=s.finished||
d.done?null:s.intro3d>0&&!s.calmo3d?ae((s.intro3d-.15)/2.45):0;u!=null?(t.pano=u,t.fineDa=0):(t.fineDa=(t.fineDa||0)+c,t.pano=ae((t.fineDa-.5)/3.2)),t.
aperta=h?h.aperto:!0,t.mossa=h?h.mossa==null?null:ge((s.time-h.mossa)/h.durata,0,1):1,e.quadro(t,s,c),s.cars.forEach((p,m)=>o(t.cars[m],p,l(p),c));for(let p of t.
cars){let m=p.c.claw>0&&p.c.clawTarget;p.preda=m?t.cars[s.cars.indexOf(m)]:null}c>0&&e.mobili?.(t,Math.min(c,.05)),t.olio=s.oils.filter(p=>p.owner!==-1).
slice(-14).map(p=>(p.nata3d??(p.nata3d=s.time),{x:p.x/45,z:p.y/45,r:p.r/45,fase:p.phase||0,resta:Math.max(0,p.t),eta:s.time-p.nata3d+.02,...e.olio?.(p,
t)})),t.scatole=s.pickups.map(p=>({x:p.x/45,z:p.y/45,fase:p.phase||0,pronta:!(p.cool>0)})),t.cordoli=h?h.colpi.splice(0):[];for(let p of t.cordoli){let m=t.
cars[p.auto];m&&!p.struscia&&(m.sv=Math.max(m.sv,1.2+1.1*ge(p.forza/260,0,1)),m.scossa=.22,m.latoScossa=p.lato)}return t}function o(s,l,c,h){let d=c.x/
45,u=c.y/45,p=s.prima,m=l.jumpTotal||1.13,g=c.jump>0;Object.assign(s,{rx:d,rz:u,ra:c.a,speed:l.speed,sterzo:l.steer||0,grazia:l.respawnGrace||0,turbo:l.
boost||0,via:!!l.eliminated,aria:g,inAlto:g,cade:!1,dentro:!1,sotto:!1,appoggiata:!1,lama:!1,pend:null,piega:0});let f=-Math.sin(l.a)*(l.skidVX||0)+Math.
cos(l.a)*(l.skidVY||0);s.vxu=(Math.cos(l.a)*l.speed+(l.hitVX||0)+(l.skidVX||0))/45,s.vzu=(Math.sin(l.a)*l.speed+(l.hitVY||0)+(l.skidVY||0))/45,s.deriva=
Math.abs(Math.atan2(f,Math.max(60,Math.abs(l.speed))));let v=n.terreno(d,u),x={vola:g,tot:m,u:g?ge(1-c.jump/m,0,1):0,terra:v};s.volo=x.u,s.durataVolo=
m;let y=e.quota(s,l,c,x,t),M=!g&&!s.inAlto&&!s.cade&&!s.dentro,b=Math.hypot(d-(p.x??d),u-(p.z??u))>1.5;p.x=d,p.z=u,M&&p.libera&&!b&&y<s.rh-s.sh-.001?(s.
giu=(s.giu||0)+Bn*h,y=Math.max(y,s.rh-s.sh-s.giu*h)):s.giu=0,p.libera=M,s.sv-=20*h,s.sh=Math.max(0,s.sh+s.sv*h),s.sh<=0&&(s.sv=Math.max(0,s.sv)),M&&(y+=
s.sh),s.scossa=Math.max(0,(s.scossa||0)-h),s.scuote=s.scossa>0?Math.sin(t.t*46)*.13*s.scossa/.22:0;let _=h>0?ge((y-s.rh)/h,-9,9):0;s.vz=ie(s.vz,_,.4),
s.aTerra=M,s.pend??(s.pend=g?s.vz>0?Math.min(.34,s.vz*.05):Math.max(-.24,s.vz*.045)*ae((y-v-.12)/.9):0),s.atterra=p.aria&&!s.aria,s.rh=y,p.lama=s.lama,
p.aria=s.aria}return{g:t,nuova:r,quadro:a}}function Sr(n,{punti:e=1400,chiuso:t=!0}={}){let i=n.length,r=t?i:i-1,a=(M,b)=>n[t?Li(M,i):ge(M,0,i-1)][b],o=(M,b,_,S,T)=>.5*(2*b+(_-M)*T+(2*M-5*b+4*_-
S)*T*T+(3*b-M-3*_+S)*T*T*T),s=(M,b)=>{let _=Math.floor(M),S=M-_;return o(a(_-1,b),a(_,b),a(_+1,b),a(_+2,b),S)},l=[];for(let M=0;M<r;M++)for(let b=0;b<
12;b++){let _=M+b/12;l.push({f:_,x:s(_,0),z:s(_,1),w:s(_,2)})}t||l.push({f:r,x:n[i-1][0],z:n[i-1][1],w:n[i-1][2]});let c=l.length,h=[0],d=t?c:c-1;for(let M=1;M<=
d;M++){let b=l[M-1],_=l[M%c];h.push(h[M-1]+Math.hypot(_.x-b.x,_.z-b.z))}let u=h.at(-1),p=e,m=[],g=0;for(let M=0;M<p;M++){let b=t?u*M/p:u*M/(p-1);for(;g<
d-1&&h[g+1]<b;)g++;let _=l[g],S=l[(g+1)%c],T=(b-h[g])/(h[g+1]-h[g]);m.push({s:b,i:M,f:ie(_.f,g+1===c?i:S.f,T),x:ie(_.x,S.x,T),z:ie(_.z,S.z,T),w:ie(_.w,
S.w,T)})}let f=M=>m[t?Li(M,p):ge(M,0,p-1)],v=u/(t?p:p-1);for(let M of m){let b=f(M.i-2),_=f(M.i+2);M.a=Math.atan2(_.z-b.z,_.x-b.x),M.nx=-Math.sin(M.a),
M.nz=Math.cos(M.a)}for(let M of m)M.k=o1(f(M.i+6).a,f(M.i-6).a)/(12*v);let x=M=>{let b=0,_=p-1;for(;b<_;){let S=b+_>>1;m[S].f<M?b=S+1:_=S}return m[b].
s};return{P:m,N:p,M:i,LUNG:u,passo:v,chiuso:t,sDi:x,iDi:M=>t?Math.round(x(M)/u*p)%p:Math.round(x(M)/v)}}var sh=globalThis.TTRCore,AM=sh.COURSE_Y_SHIFT,Wp=129/45,EM=sh.routeAnchors.map(([n,e])=>[n/45,(e+AM)/45,Wp]),lh=Sr(EM),{P:Wn,N:Xa}=lh;for(let n of Wn){
let e=2*Wp;for(let t of Wn){let i=Li(n.i-t.i,Xa);Math.min(i,Xa-i)*lh.passo>9&&(e=Math.min(e,Math.hypot(n.x-t.x,n.z-t.z)))}n.w=Math.min(Wp,e/2-.03)}var $o=n=>Wn[Math.
round(n*Xa)%Xa],jp=(n,e)=>{let t=$o(n);return{x:t.x+t.nx*e,z:t.z+t.nz*e,a:t.a,i:t.i}},oi=n=>n/45,Tr={x:38,z:20.45,r:1.22};function At(n,e){let t=.16*Math.
sin((n-12)*.52)**2*ae((n-12)/4)*ae((33-n)/4)*ae((e-23)/2)*ae((30.5-e)/1.3),i=Math.hypot(n-37.6,e-20),r=ae((n-37.4)/5);return t+=.85*ae((i-6.6)/3.2)*ae(
(14-i)/3)*r,t}var aa=(n,e,t)=>{let i=e-n.a.x,r=t-n.a.z;return{u:i*n.dir[0]+r*n.dir[1],v:-i*n.dir[1]+r*n.dir[0]}},cl=(n,e,t)=>({x:n.a.x+n.dir[0]*e-n.dir[1]*
t,z:n.a.z+n.dir[1]*e+n.dir[0]*t}),ai={x:29.672,z:3.205},Ni={x:12.13,z:5.26},nr=Math.hypot(Ni.x-ai.x,Ni.z-ai.z),Ne={a:ai,b:Ni,lungo:nr,dir:[(Ni.x-ai.x)/
nr,(Ni.z-ai.z)/nr],alto:1.33,mezza:1.24,fetta:nr*.15,da:nr*.345,fino:nr*.85},ch=Sr([[33.6,4.75,1.9],[31.7,3.75,1.6],[ai.x,ai.z,1.3],[ie(ai.x,Ni.x,.33),
ie(ai.z,Ni.z,.33),1.24],[ie(ai.x,Ni.x,.67),ie(ai.z,Ni.z,.67),1.24],[Ni.x,Ni.z,1.35],[10.3,5.95,1.8],[8.5,7.2,2.1]],{punti:260,chiuso:!1}),j3=(()=>{let n=Ne.
mezza,e=Ne.da+n*.92,t=Ne.fino-n*.92,i=Math.ceil((t-e)/.9);return Array.from({length:i+1},(r,a)=>({x:ai.x+Ne.dir[0]*ie(e,t,a/i),z:ai.z+Ne.dir[1]*ie(e,t,
a/i),r:n}))})(),hh=n=>n<Ne.fetta?Ne.alto*n/Ne.fetta:n<Ne.da?null:Ne.alto*ge((nr-n)/(nr-Ne.fino),0,1);for(let n of ch.P){let{u:e}=aa(Ne,n.x,n.z);n.h=e>
0&&e<nr?hh(e)??Ne.alto:0,n.bordo=e>.35&&e<nr-.4?"cordolo":"libero"}var CM=ch.P.filter(n=>n.bordo==="libero"),N1=(n,e,t=0)=>CM.some(i=>Math.hypot(i.x-n,
i.z-e)<i.w+t),ir=$o(.747),Xp=[Math.cos(ir.a),Math.sin(ir.a)],Di={p:.747,a:{x:ir.x+ir.nx*oi(23.6)-Xp[0]*.62,z:ir.z+ir.nz*oi(23.6)-Xp[1]*.62},dir:Xp,lungo:1.2,
largo:oi(102.4),alto:.34,manico:1.5},sl=$o(.7595),qp={x:sl.x+sl.nx*oi(32),z:sl.z+sl.nz*oi(32),a:sl.a,rx:1.62,rz:2.16,collo:{x:17.95,z:10.95,r:.62}},Cn=qp,
I1=Math.atan2(Cn.collo.z-Cn.z,Cn.collo.x-Cn.x),RM=Math.hypot(Cn.collo.z-Cn.z,Cn.collo.x-Cn.x);function Zp(n){let e=n-Cn.a,t=1/Math.hypot(Math.cos(e)/Cn.
rx,Math.sin(e)/Cn.rz),i=Math.atan2(Math.sin(n-I1),Math.cos(n-I1));return Math.max(t*(1+.07*Math.sin(n*3+1)+.05*Math.sin(n*5)),Math.abs(i)<1.2?Math.min(
RM,Cn.collo.r/Math.max(.02,Math.abs(Math.sin(i)))):0)}var oa=(n,e,t=0)=>Math.hypot(n-Cn.x,e-Cn.z)<Zp(Math.atan2(e-Cn.z,n-Cn.x))+t,Ui={...jp(.437,.55),
r:.74,alto:.27},L1=sh.trackPoint(.46),O1=sh.trackPoint(.64),ll=[[L1.x,L1.y],[1440,505],[1410,426],[1370,362],[1330,335],[1290,320],[1225,315],[O1.x,O1.
y]].map(([n,e])=>[oi(n),oi(e)]),PM=(n,e)=>{let t=1e9;for(let i=1;i<ll.length;i++){let[r,a]=ll[i-1],[o,s]=ll[i],l=o-r,c=s-a,h=ge(((n-r)*l+(e-a)*c)/(l*l+
c*c),0,1);t=Math.min(t,Math.hypot(n-r-l*h,e-a-c*h))}return t},D1=(n,e,t=0)=>PM(n,e)<2.02+t&&e<11.4&&e>7&&n>29.2;function hl(n,e){let t=At(n,e),i=aa(Di,
n,e);i.u>=0&&i.u<=Di.lungo&&i.v>=0&&i.v<=Di.largo&&(t+=Di.alto*i.u/Di.lungo);let r=Math.hypot(n-Ui.x,e-Ui.z)/Ui.r;return r<1&&(t+=Ui.alto*(1-r*r)),t}for(let n of Wn)
n.h=hl(n.x,n.z);var q3=[[.036,-57],[.05,-54],[.065,-50]].map(([n,e])=>({p:n,...jp(n,oi(e)),rx:oi(98.9),rz:oi(52.9)})),Z3=[.22,.39,.91].flatMap(n=>[-1,
1].map(e=>({p:n,...jp(n,e*oi(57.6)),rx:oi(72),rz:oi(38.4),lato:e}))),wr={x:12.6,z:19.4,r:2.6},uh={x:21.2,z:20.4,r:2.35},sa={x:16.75,z:22,r:.92},Xn={x:18.55,
z:9.65,r:1.02,dir:[-.42,.907]},jn={x:30.6,z:-2.9,w:6.4,d:3.4,h:4.3},Wa={x:3.4,z:-.4,r:3.5},Yp={x:9.9,z:13.1,r:1.2},dh={x:28.3,z:10.35,r:.95},ja={x:34.35,
z:8.72,r:.55},qa={x:45.3,z:10.4,r:1.6},ph={x:46.7,z:25.6,r:1.2},fh={x:45.4,z:4.2,r:2.9},oh={x:43.6,z:-2.4,r:1.3},mh={x:37.4,z:-1.8,r:1.8},Jp={x:49.2,z:.6,
r:1.6},Kp={x:49.4,z:-3.6,r:1.9},gh={x:36.4,z:1.1,r:1.3},vh={x:20.4,z:-1.9,r:2.1},$p=[[2.2,17.9,.98],[24.7,19.8,.7],[16.6,19.2,.7],[13.3,1.2,1.05],[10.4,
.1,.95],[2.6,30,1],[44.6,28.9,.9]].map(([n,e,t])=>({x:n,z:e,r:t})),Qp=[12.3,13.6,14.9].map(n=>({x:n,z:23,r:.42})),Ko=Wn[0],xh=[1,-1].map(n=>({x:Ko.x+Ko.
nx*n*(Ko.w+.9),z:Ko.z+Ko.nz*n*(Ko.w+.9),r:.72,lato:n})),Oi=(n,...e)=>e.map(t=>({x:t.x,z:t.z,r:t.r,tipo:n})),ul=[...Oi("tazza",Tr,Wa),...Oi("scodella",
wr),...Oi("piatto",uh,fh),...Oi("lattiera",sa),...Oi("uovo",...Qp),...Oi("macaron",...xh),...Oi("biscotto",...$p),...Oi("vaso",{...Xn,r:1},{x:Xn.x-Xn.
dir[0]*1.1,z:Xn.z-Xn.dir[1]*1.1,r:1}),...[3.1,3.35,3.6].map(n=>({x:ir.x+ir.nx*n,z:ir.z+ir.nz*n,r:.22,tipo:"manico"})),...Oi("barattolo",vh,Yp,dh,ja,qa,
ph,mh,Jp,Kp,gh),...Oi("scatola",...[-2.4,0,2.4].map(n=>({...oh,x:oh.x+n}))),...Oi("tostapane",...[-1.8,0,1.8].map(n=>({x:jn.x+n,z:jn.z,r:1.7})))];var yh={x0:-1.8,x1:51.6,z0:-5.8,z1:34},ef=()=>je(512,512,n=>{n.fillStyle="#fff4e2",n.fillRect(0,0,512,512),n.fillStyle="rgba(234,112,98,.37)",n.fillRect(
0,0,256,512),n.fillRect(0,0,512,256);for(let e=0;e<512;e+=4)n.fillStyle=e%8?"rgba(255,255,255,.10)":"rgba(110,20,20,.055)",n.fillRect(e,0,2,512),n.fillRect(
0,e,512,2);n.strokeStyle="rgba(190,60,56,.26)",n.lineWidth=3;for(let e of[10,246])n.strokeRect(e,-9,0,530),n.strokeRect(-9,e,530,0)},{rep:!0}),U1=()=>je(
512,512,n=>{xt(4);for(let e=0;e<4;e++){let t=e*128,i=["#b9743c","#c17c42","#ad6a35","#bd7840"][e];n.fillStyle=i,n.fillRect(0,t,512,128);for(let r=0;r<
46;r++){let a=t+$()*128,o=.6+$()*2;n.fillStyle=$()>.5?"rgba(80,36,10,.16)":"rgba(255,214,150,.12)",n.beginPath(),n.moveTo(0,a);for(let s=0;s<=512;s+=32)
n.lineTo(s,a+Math.sin(s/80+r)*3);for(let s=512;s>=0;s-=32)n.lineTo(s,a+o+Math.sin(s/80+r)*3);n.fill()}n.fillStyle="rgba(50,20,5,.55)",n.fillRect(0,t,512,
3),n.fillStyle="rgba(255,220,170,.25)",n.fillRect(0,t+3,512,2),n.fillStyle="rgba(50,20,5,.5)",n.fillRect(e*197%512,t,3,128)}},{rep:!0}),B1=()=>je(256,
256,n=>{xt(8);let e=n.createImageData(256,256);for(let t=0;t<65536;t++){let i=$()*255,r=$()>.86?255:90+$()*90;e.data.set([i,r,0,255],t*4)}n.putImageData(
e,0,0)},{rep:!0,srgb:!1}),F1=()=>je(1024,764,(n,e,t)=>{let i=yh,r=e/(i.x1-i.x0),a=t/(i.z1-i.z0),o=g=>(g-i.x0)*r,s=g=>(g-i.z0)*a,l=g=>g*g*(3-2*g);n.fillStyle=
"#000",n.fillRect(0,0,e,t);let c=(g,f,v)=>{n.globalCompositeOperation="lighten";let x=g.length;for(let y=0;y<8;y++){n.fillStyle=`rgb(${Math.round(v*l(
(y+1)/8))},0,0)`,n.beginPath();let M=(b,_)=>{let S=g[b],T=Math.max(.1,S.w+.25-y*.12)*_;return[o(S.x+S.nx*T),s(S.z+S.nz*T)]};for(let b=0;b<x-(f?0:1);b++){
let _=(b+1)%x;n.moveTo(...M(b,1)),n.lineTo(...M(_,1)),n.lineTo(...M(_,-1)),n.lineTo(...M(b,-1)),n.closePath()}n.fill("nonzero")}},h=ch.P.filter(g=>g.bordo===
"libero");c(Wn,!0,235),c(h.filter(g=>g.i<110),!1,220),c(h.filter(g=>g.i>110),!1,220),c(ll.slice(1,6).map(([g,f],v,x)=>{let y=x[Math.max(0,v-1)],M=x[Math.
min(x.length-1,v+1)],b=M[0]-y[0],_=M[1]-y[1],S=Math.hypot(b,_);return{x:g,z:f,nx:-_/S,nz:b/S,w:1.75}}),!1,235),n.globalCompositeOperation="lighter";for(let[
g,f]of[[7,9],[4,11],[2,12]]){n.strokeStyle=`rgb(0,0,${f})`,n.lineWidth=g;for(let v of[-.9,.15,1.1])n.beginPath(),Wn.forEach((x,y)=>{let M=v+Math.sin(x.
f*1.7)*.5,b=o(x.x+x.nx*M),_=s(x.z+x.nz*M);y?n.lineTo(b,_):n.moveTo(b,_)}),n.stroke()}let d=(g,f,v,x=190,y=1.34)=>{let M=n.createRadialGradient(o(g),s(
f),v*r*.55,o(g),s(f),v*r*y);M.addColorStop(0,`rgb(0,${x},0)`),M.addColorStop(1,"rgb(0,0,0)"),n.fillStyle=M,n.fillRect(o(g)-v*r*2,s(f)-v*a*2,v*r*4,v*a*
4)};for(let g of ul)["tostapane","scatola","manico"].includes(g.tipo)||d(g.x,g.z+g.r*.08,g.r,g.tipo==="biscotto"?130:180);let u=(g,f,v,x,y)=>{n.save(),
n.translate(o(g),s(f)),n.rotate(v);for(let M=0;M<7;M++){let b=(6-M)*2;n.fillStyle="rgb(0,26,0)",n.fillRect(-x/2*r-b,-y/2*a-b,x*r+b*2,y*a+b*2)}n.restore()},
p=cl(Ne,(Ne.da+Ne.fino)/2,0),m=Math.atan2(Ne.dir[1],Ne.dir[0]);u(p.x,p.z,m,Ne.fino-Ne.da,Ne.mezza*2),u(jn.x,jn.z+.2,0,jn.w,jn.d);for(let g of ul.filter(
f=>f.tipo==="scatola"))u(g.x,g.z,0,2.4,2.4);for(let[g,f,v]of[[31.2,30.9,.95],[8.6,16.6,.95]])n.strokeStyle="rgb(0,0,120)",n.lineWidth=3,n.beginPath(),
n.arc(o(g),s(f),v*r,.4,6),n.stroke()},{srgb:!1}),G1=()=>je(256,256,n=>{xt(12);let e=n.createRadialGradient(128,120,20,128,128,170);e.addColorStop(0,"#\
f6cf86"),e.addColorStop(.6,"#e2a14c"),e.addColorStop(1,"#a45a1e"),n.fillStyle=e,n.fillRect(0,0,256,256);for(let t=0;t<420;t++)n.fillStyle=$()>.5?"rgba\
(120,58,14,.20)":"rgba(255,238,190,.30)",n.beginPath(),n.ellipse($()*256,$()*256,1+$()*4,1+$()*3,$()*3,0,7),n.fill()}),dl=(n,e,t,i,r)=>{if(n.fillStyle=
"#ff9d1f",n.beginPath(),n.arc(e,t,i,0,7),n.fill(),!r){n.fillStyle="#ffc561",n.beginPath(),n.ellipse(e-i*.35,t-i*.4,i*.3,i*.2,-.6,0,7),n.fill();return}
n.fillStyle="#fff0c9",n.beginPath(),n.arc(e,t,i*.87,0,7),n.fill(),n.fillStyle="#ffb02e";for(let a=0;a<9;a++)n.beginPath(),n.moveTo(e,t),n.arc(e,t,i*.78,
a*.698+.06,a*.698+.63),n.fill()},Qo=(n,e,t,i,r)=>{n.save(),n.translate(e,t),n.rotate(i),n.fillStyle="#2f9e4a",n.beginPath(),n.moveTo(0,0),n.quadraticCurveTo(
r*.5,-r*.42,r,0),n.quadraticCurveTo(r*.5,r*.42,0,0),n.fill(),n.strokeStyle="#bfe88f",n.lineWidth=r*.04,n.beginPath(),n.moveTo(r*.08,0),n.lineTo(r*.9,0),
n.stroke(),n.restore()},tf=(n,e,t,i,r,a)=>{n.save(),n.translate(e,t),n.rotate(r),n.fillStyle=a,n.beginPath(),n.moveTo(0,-i*1.7),n.bezierCurveTo(i*.5,-i*
.7,i,-i*.3,i,i*.25),n.arc(0,i*.25,i,0,Math.PI),n.bezierCurveTo(-i,-i*.3,-i*.5,-i*.7,0,-i*1.7),n.fill(),n.fillStyle="rgba(255,255,255,.6)",n.beginPath(),
n.ellipse(-i*.35,i*.1,i*.16,i*.34,.3,0,7),n.fill(),n.restore()},nf=(n=2.67)=>je(1024,384,e=>{let t=384*n;e.scale(1024/t,1);let i=e.createLinearGradient(
0,0,0,384);i.addColorStop(0,"#ffc23c"),i.addColorStop(1,"#ff8f1f"),e.fillStyle=i,e.fillRect(0,0,t,384),e.fillStyle="rgba(255,240,190,.35)";for(let o=0;o<
26;o++){e.beginPath();let s=o/26*6.283;e.moveTo(t*.5,170),e.arc(t*.5,170,t,s,s+.12),e.fill()}let r=(o,s)=>{e.moveTo(0,o),e.bezierCurveTo(t*.25,o-110,t*
.41,o+104,t*.68,o-10),e.bezierCurveTo(t*.83,o-63,t*.92,o+4,t,o-48),s&&(e.lineTo(t,384),e.lineTo(0,384))};e.fillStyle="#fff6e0",e.beginPath(),r(276,!0),
e.fill(),e.fillStyle="#0f7f66",e.beginPath(),r(310,!0),e.fill();let a=t*.5;dl(e,a-74,158,128),Qo(e,a-110,44,-.5,118),Qo(e,a-92,48,-2.4,96),dl(e,a+92,196,
116,!0),dl(e,t*.17,128,74,!0),dl(e,t*.84,120,80,!0),Qo(e,t*.235,210,.5,74),Qo(e,t*.765,214,2.6,78);for(let[o,s,l,c]of[[.29,70,19,.3],[.33,226,14,.1],[
.08,236,15,-.2],[.7,62,18,-.3],[.67,236,13,.2],[.93,226,16,.1]])tf(e,t*o,s,l,c,"#ff7a12")}),k1=()=>je(1024,152,n=>{n.fillStyle="#ff9a24",n.fillRect(0,
0,1024,152),n.fillStyle="#0f7f66",n.fillRect(0,108,1024,44),n.fillStyle="#fff6e0",n.fillRect(0,99,1024,10);for(let e=0;e<7;e++)dl(n,78+e*145,52,36,e%2===
0),e%2?Qo(n,72+e*145,20,-.5,34):tf(n,150+e*145,56,11,.2,"#ffe2a0")}),V1=()=>je(512,704,n=>{let e=n.createLinearGradient(0,0,0,704);e.addColorStop(0,"#\
2b7fd4"),e.addColorStop(1,"#1b4fa3"),n.fillStyle=e,n.fillRect(0,0,512,704),n.fillStyle="rgba(255,255,255,.13)";for(let i=0;i<14;i++)n.beginPath(),n.moveTo(
256,400),n.arc(256,400,560,i/14*6.283,i/14*6.283+.22),n.fill();n.fillStyle="#ffd23f",n.beginPath();for(let i=0;i<32;i++){let r=i/32*6.283,a=i%2?188:232;
n.lineTo(256+Math.cos(r)*a,330+Math.sin(r)*a)}n.fill();let t=(i,r,a,o,s=0,l=1)=>{n.save(),n.translate(i,r),n.rotate(s),n.scale(1,l),n.lineWidth=a*.56,
n.strokeStyle="rgba(60,20,10,.22)",n.beginPath(),n.arc(a*.08,a*.12,a*.72,0,7),n.stroke(),n.strokeStyle=o,n.beginPath(),n.arc(0,0,a*.72,0,7),n.stroke(),
n.lineWidth=a*.12,n.strokeStyle="rgba(255,255,255,.6)",n.beginPath(),n.arc(0,0,a*.86,3.5,4.8),n.stroke(),n.restore()};t(256,150,92,"#ff7a3d"),t(128,226,
58,"#ff5a78",.3,.8),t(392,236,62,"#8a4a22",-.4,.8),t(182,316,46,"#e0a030",.5,.7),t(330,330,48,"#ff5a78",-.2,.7),t(70,92,34,"#ffcf3f",.4,.8),t(450,96,36,
"#ff8a3d",-.4,.8),n.fillStyle="#ffffff",n.beginPath(),n.ellipse(256,446,196,46,0,0,7),n.fill();for(let[i,r,a]of[[120,420,20],[396,418,22],[256,396,26],
[196,404,16],[320,402,17]])tf(n,i,r,a,0,"#ffffff");for(let[i,r,a]of[[150,444,"#ff5a78"],[214,458,"#ffb02e"],[286,448,"#ff8a3d"],[350,456,"#8a4a22"]])t(
i,r,34,a,0,.42);n.fillStyle="#fffaf0",n.beginPath(),n.moveTo(56,452),n.bezierCurveTo(66,600,150,650,256,650),n.bezierCurveTo(362,650,446,600,456,452),
n.bezierCurveTo(420,506,92,506,56,452),n.fill(),n.strokeStyle="#e23b4f",n.lineWidth=16,n.beginPath(),n.moveTo(72,524),n.bezierCurveTo(150,578,362,578,
440,524),n.stroke(),n.fillStyle="#e23b4f",n.fillRect(0,672,512,32)}),H1=()=>je(512,192,n=>{n.fillStyle="#fff6e6",n.fillRect(0,0,512,192),n.strokeStyle=
"#c8203c",n.lineWidth=10,n.strokeRect(8,8,496,176),n.fillStyle="rgba(200,32,60,.10)";for(let t=0;t<9;t++)for(let i=0;i<4;i++)n.beginPath(),n.arc(30+t*
57+i%2*28,28+i*46,7,0,7),n.fill();let e=(t,i,r)=>{n.save(),n.translate(t,i),n.scale(r,r),n.fillStyle="#e0213f",n.beginPath(),n.moveTo(-40,-28),n.quadraticCurveTo(
0,-52,40,-28),n.quadraticCurveTo(34,30,0,54),n.quadraticCurveTo(-34,30,-40,-28),n.fill(),n.fillStyle="#ffe08a";for(let[a,o]of[[-20,-20],[2,-26],[22,-18],
[-11,-4],[12,-4],[-18,12],[1,14],[17,12],[0,32]])n.beginPath(),n.ellipse(a,o,2.6,4.4,0,0,7),n.fill();n.restore();for(let a of[-2.7,-1.57,-.45])Qo(n,t,
i-36*r,a,34*r)};e(256,100,1.42),e(104,106,.92),e(408,106,.92)}),X1=()=>je(256,256,n=>{let e=n.createRadialGradient(128,128,20,128,128,128);e.addColorStop(
0,"#c98a52"),e.addColorStop(1,"#6e3a18"),n.fillStyle=e,n.fillRect(0,0,256,256),n.fillStyle="#fff0d8";for(let t=0;t<4;t++){n.beginPath();let i=74-t*16,
r=92+t*24;n.moveTo(128,r+i*.7),n.bezierCurveTo(128-i*1.2,r-i*.1,128-i*.5,r-i*.8,128,r-i*.2),n.bezierCurveTo(128+i*.5,r-i*.8,128+i*1.2,r-i*.1,128,r+i*.7),
n.fill(),n.fillStyle=t%2?"#fff0d8":"#a9683a"}}),W1=()=>je(512,512,n=>{let e=n.createLinearGradient(0,0,0,512);e.addColorStop(0,"#8fd0ff"),e.addColorStop(
.62,"#fff0cf"),e.addColorStop(1,"#ffd9a0"),n.fillStyle=e,n.fillRect(0,0,512,512),n.fillStyle="rgba(255,255,255,.85)";for(let[t,i,r]of[[110,120,34],[150,
108,44],[196,124,32],[350,70,26],[384,62,34],[420,76,24]])n.beginPath(),n.arc(t,i,r,0,7),n.fill();for(let[t,i]of[[400,"#a9d08a"],[440,"#7fb866"],[478,
"#5d9a50"]]){n.fillStyle=i,n.beginPath(),n.moveTo(0,512);for(let r=0;r<=512;r+=16)n.lineTo(r,t-26*Math.sin(r/90+t)-10*Math.sin(r/31));n.lineTo(512,512),
n.fill()}}),j1=()=>je(256,256,n=>{xt(5),n.fillStyle="#e9dcc6",n.fillRect(0,0,256,256);for(let e=0;e<4;e++)for(let t=0;t<4;t++){let i=.93+$()*.07;n.fillStyle=
(e*2+t)%8===3?`rgb(${176*i},${214*i},${206*i})`:`rgb(${252*i},${244*i},${228*i})`,n.beginPath(),n.roundRect(e*64+3,t*64+3,58,58,6),n.fill(),n.fillStyle=
"rgba(255,255,255,.4)",n.fillRect(e*64+8,t*64+8,40,4)}},{rep:!0}),q1=()=>je(256,256,n=>{for(let e=0;e<2;e++)for(let t=0;t<2;t++)n.fillStyle=(e+t)%2?"#\
7b3f2b":"#c98d63",n.fillRect(e*128,t*128,128,128);n.strokeStyle="rgba(40,16,8,.5)",n.lineWidth=4,n.strokeRect(0,0,128,128),n.strokeRect(128,128,128,128)},
{rep:!0}),rf=()=>je(128,512,n=>{for(let e=0;e<4;e++)for(let t=0;t<16;t++)n.fillStyle=(e+t)%2?"#fffaf0":"#3a2320",n.fillRect(e*32,t*32,32,32)});var Ye=Math.PI*2,vt=(n,e,t,i=14,r=10)=>new gt(1,i,r).scale(n,e,t),gn=(n,e,t,i=7,r=!1,a=.5)=>new al(new tl(n.map(o=>new L(...o)),r,"catmullrom",a),t,e,
i,r);function la(n,e,t){let i=new Wt,r=n/2,a=e/2,o=Math.min(t,r,a);return i.moveTo(-r+o,-a),i.lineTo(r-o,-a),i.quadraticCurveTo(r,-a,r,-a+o),i.lineTo(
r,a-o),i.quadraticCurveTo(r,a,r-o,a),i.lineTo(-r+o,a),i.quadraticCurveTo(-r,a,-r,a-o),i.lineTo(-r,-a+o),i.quadraticCurveTo(-r,-a,-r+o,-a),i}var es=(n,e,t=.04,i=4)=>new Hn(
n,t>0?{depth:e-2*t,bevelEnabled:!0,bevelThickness:t,bevelSize:t,bevelOffset:-t,bevelSegments:2,curveSegments:i}:{depth:e,bevelEnabled:!1,curveSegments:i}).
translate(0,0,t).rotateX(-Math.PI/2),ot=(n,e,t,i=.1,r=.04,a=4)=>es(la(n,e,i),t,r,a);function qn(n,e){let t=n.length,i=n.reduce((r,[a,o],s)=>{let[l,c]=n[(s+
1)%t];return r+a*c-l*o},0)>0?1:-1;return n.map(([r,a],o)=>{let s=n[(o+t-1)%t],l=n[(o+1)%t],c=[r-s[0],a-s[1]],h=[l[0]-r,l[1]-a],d=Math.hypot(...c),u=Math.
hypot(...h),p=[-c[1]/d*i,c[0]/d*i],m=[-h[1]/u*i,h[0]/u*i],g=e/(1+p[0]*m[0]+p[1]*m[1]);return[r+(p[0]+m[0])*g,a+(p[1]+m[1])*g]})}var Bi=class{constructor(e,t,{onde:i=.08,spesso:r=.07,foro:a=0,giri:o=6,alza:s=.02,ordine:l=1,quota:c=()=>0}={}){let d=[];Object.assign(this,{n:72,giri:o,
onde:i,spesso:r,foro:a,alza:s,quota:c,p:new Float32Array((o+1)*72*3)});for(let p=0;p<o;p++)for(let m=0;m<72;m++){let g=p*72+m,f=p*72+(m+1)%72;d.push(g,
f,g+72,f,f+72,g+72)}let u=new Le;u.setAttribute("position",new ht(this.p,3)),u.setAttribute("normal",new ht(new Float32Array(this.p.length),3)),u.setIndex(
d),this.m=new ye(u,t),Object.assign(this.m,{frustumCulled:!1,receiveShadow:!0,visible:!1,renderOrder:l}),e.add(this.m)}stendi(e,t,i,r=1){let{n:a,giri:o,
p:s}=this,l=Math.cos(e.a),c=Math.sin(e.a),h=e.i,d=0;if(this.m.visible=t>.02,!this.m.visible)return;for(let p=0;p<=o;p++){let m=this.foro+(1-this.foro)*
p/o;for(let g=0;g<a;g++){let f=g/a*Ye,v=m*(1+this.onde*(Math.sin(f*3+h)+.6*Math.sin(f*5+h*2))),x=Math.cos(f)*v*t,y=Math.sin(f)*v*i,M=e.x+x*l-y*c,b=e.z+
x*c+y*l;s[d++]=M,s[d++]=this.quota(M,b)+this.alza+this.spesso*r*Math.sqrt(Math.max(0,1-m**6)),s[d++]=b}}let u=this.m.geometry;u.attributes.position.needsUpdate=
!0,u.computeVertexNormals()}via(){this.m.visible=!1}};var IM=Math.PI*2,af=new L,Z1=new L,LM=new Re,OM=new pt,NM=new It,Za=class extends Bi{constructor(e,t,i){super(e,t,{quota:At,...i})}},of=class{constructor(e,t){
let i=this.n=16,r=this.l=9,a=[];this.p=new Float32Array((i+1)*r*3),this.q=new Float32Array(this.p.length);for(let s=0;s<i;s++)for(let l=0;l<r;l++){let c=s*
r+l,h=s*r+(l+1)%r;a.push(c,c+r,h,h,c+r,h+r)}let o=new Le;o.setAttribute("position",new ht(this.p,3)),o.setAttribute("normal",new ht(this.q,3)),o.setIndex(
a),this.m=new ye(o,t),Object.assign(this.m,{frustumCulled:!1,castShadow:!0,visible:!1}),e.add(this.m)}versa(e,t,i,r,a){if(this.m.visible=r>i+.01,!this.
m.visible)return;let{n:o,l:s,p:l,q:c}=this,h=t.x-e.x,d=t.z-e.z,u=Math.hypot(h,d)||1,p=-d/u,m=h/u,g=0;for(let f=0;f<=o;f++){let v=ie(i,r,f/o),x=e.x+h*v,
y=e.z+d*v,M=ie(e.y,t.y,v*v)+.25*v*(1-v),b=(.2-.07*v+.03*Math.sin(v*14-a*22))*(f===0&&i>0||f===o&&r<1?.15:1);for(let _=0;_<s;_++){let S=_/s*IM,T=p*Math.
cos(S)+h/u*Math.sin(S),w=m*Math.cos(S)+d/u*Math.sin(S);l[g]=x+T*b,c[g++]=T,l[g]=M,c[g++]=.2,l[g]=y+w*b,c[g++]=w}}this.m.geometry.attributes.position.needsUpdate=
this.m.geometry.attributes.normal.needsUpdate=!0}};function DM(n){let e=F("#fffaf0"),t=F("#2f6fc4"),i=new Se,r=.92/.95,a=new Ct,o=new Ct,s=new Ct,l=new yn,
c=[[0,0],[.62,0],[.72,.06],[.9,.56],[.95,.78],[.955,.82],[.965,1.04],[.96,1.08],[.9,1.4],[.76,1.86],[.7,2.16],[.73,2.36],[.8,2.52],[.83,2.6],[.78,2.63],
[.68,2.4],[.62,2.16],[.68,1.86],[.8,1.3],[0,1.25]],h=44,d=new Jt(c.map(f=>new se(Math.max(1e-4,f[0]),f[1])),h),u=d.attributes.position,p=d.attributes.
normal;for(let f=0;f<u.count;f++){let v=u.getX(f),x=u.getY(f),y=u.getZ(f),M=Math.exp(-((Math.atan2(y,v)/.4)**2))*ae((x-1.75)/.8);u.setXYZ(f,v+.36*M,x+
.07*M,y*(1-.18*M))}d.computeVertexNormals();for(let f=0;f<c.length;f++){let v=h*c.length+f,x=[p.getX(f)+p.getX(v),p.getY(f)+p.getY(v),p.getZ(f)+p.getZ(
v)],y=Math.hypot(...x)||1;for(let M of[f,v])p.setXYZ(M,x[0]/y,x[1]/y,x[2]/y)}i.da(W(0,0,0,0,0,0,r),d,(f,v)=>v>.8&&v<1.06||v>2.55?t:e,{ao:.82,su:1.04}),
i.da(W(-.9*r,1.5*r,0),new _t(.52,.11,10,20,Math.PI*1.15).rotateZ(Math.PI*.42),t);let m=new ye(i.geo(),n.mat.lucido),g=new ye(new zt(.64,28).rotateX(-Math.
PI/2),n.mLatte);return m.castShadow=m.receiveShadow=!0,g.position.y=2.1,m.material=n.mBrocca,s.add(m,g,l),l.position.set(1.1,2.6,0),s.position.x=-.66,
o.position.x=.66,o.add(s),a.add(o),a.position.set(sa.x,At(sa.x,sa.z),sa.z),a.rotation.y=-.7,n.S.add(a),{r:a,giu:o,becco:l,latte:g}}function UM(n){let e=new Wt,
t=.3;e.moveTo(-t,-t-.07),e.lineTo(t,-t-.07),e.quadraticCurveTo(t+.07,-t-.07,t+.07,-t),e.lineTo(t+.07,t),e.quadraticCurveTo(t+.07,t+.07,t,t+.07),e.lineTo(
-t,t+.07),e.quadraticCurveTo(-t-.07,t+.07,-t-.07,t),e.lineTo(-t-.07,-t),e.quadraticCurveTo(-t-.07,-t-.07,-t,-t-.07);let i=new Hn(e,{depth:.6,bevelEnabled:!0,
bevelThickness:.06,bevelSize:.05,bevelSegments:2,curveSegments:3}).translate(0,0,-.3),r=new _e({color:"#fffdf8",roughness:.85,emissive:"#fff4e0",emissiveIntensity:.1});
return[0,1].map(()=>{let a=new ye(i,r);return a.castShadow=a.receiveShadow=!0,a.visible=!1,n.S.add(a),a})}function BM(n){let{a:e,dir:t,lungo:i,largo:r,
alto:a}=Di,o=new Ct,s=new Ct,l=new Wt,c=r+.06,h=i;l.moveTo(c,h*.36),l.lineTo(c,h*.7),l.quadraticCurveTo(c-.16,h,c-.62,h),l.lineTo(.62,h),l.quadraticCurveTo(
0,h,0,h*.62),l.quadraticCurveTo(0,h*.1,.52,0),l.lineTo(c-.55,0),l.quadraticCurveTo(c-.14,h*.04,c,h*.36);let d=new Re().makeBasis(new L(0,0,1),new L(1,
0,0),new L(0,1,0)),u=new Hn(l,{depth:.05,bevelEnabled:!0,bevelThickness:.025,bevelSize:.03,bevelSegments:2,curveSegments:12}).applyMatrix4(d),p=new _e(
{color:"#dfe6ee",roughness:.16,metalness:.88,envMap:n.S.environment,envMapIntensity:1.25}),m=new ye(u,p),g=new Se;g.da(W(h*.53,.05,c+.08,0),new Oe(.17,
.2,.24,16).rotateX(Math.PI/2),F("#cfd6de")),g.da(W(h*.53,.06,c+.62,0),new br(.27,.42,6,16).rotateX(Math.PI/2).scale(1.12,.74,1),F("#c8413c"));for(let M of[
.46,.82])g.da(W(h*.53,.24,c+M,0),new gt(.07,8,6),F("#f4e3c0"));let f=new ye(g.geo(),n.mat.lucido);for(let M of[m,f])M.castShadow=M.receiveShadow=!0,s.
add(M);s.rotation.z=Math.atan2(a,i)-.02,o.add(s);let v=new Se;v.da(W(1.24,.12,1.25,.08),new ft(.52,.27,1.2,3,2,3),(M,b)=>b>.1?[1,.86,.42]:[.96,.74,.26]),
v.da(W(1.42,.05,.42,.4),new gt(.2,10,6).scale(1.2,.4,1),[1,.82,.36]);let x=new ye(v.geo(),n.mat.lucido);x.castShadow=x.receiveShadow=!0,o.add(x);let y=new Qr(
new Mr({map:n.sfTondo,transparent:!0,opacity:0,blending:ea,depthWrite:!1}));return y.renderOrder=6,s.add(y),o.position.set(e.x,At(e.x,e.z)+.01,e.z),o.
rotation.y=-Math.atan2(t[1],t[0]),n.S.add(o),{lama:s,luccica:y,riposo:s.rotation.z,largo:c,lungo:h}}function Y1(n,e,t,i){let{brocca:r,getto:a,latte:o,
zucchero:s,avviso:l,ombra:c,cubi:h,lama:d,grani:u,orloL:p,orloZ:m}=n.mosse,g=e.latte,f=e.zucchero;if(g){let M=-Math.atan2(g.z-sa.z,g.x-sa.x),b=g.eta;r.
r.rotation.y+=Math.atan2(Math.sin(M-r.r.rotation.y),Math.cos(M-r.r.rotation.y))*.16;let _=ae((b-1.05)/.75)*(1-ae((b-4.4)/.8)),S=b<1.2?Math.sin(t*46)*.055*
ae(b/.3)*(1-ae((b-.8)/.4)):0;r.giu.rotation.z=-.8*_+S,r.latte.visible=_<.5,r.r.updateMatrixWorld(!0),r.becco.getWorldPosition(af),a.versa(af,Z1.set(g.
x,At(g.x,g.z)+.05,g.z),ge((b-4.35)/.28,0,1),ge((b-1.72)/.28,0,1),t);let T=g.rx*(.35+.65*g.livello)*(g.livello>.01?1:0),w=(g.rz+.1)*g.livello;o.stendi(
g,T,w,.4+.6*g.livello),p.stendi(g,T?T+.1:0,w+.1),p.m.material.opacity=.6*ae(g.livello*3),b>2&&b<4.5&&i&&i.vicinoA(g.x,g.z)>.05&&Math.random()<.5&&i.schizzi(
g.x,At(g.x,g.z)+.1,g.z,1,"#ffffff",2.6,2.6,1.05)}else r.giu.rotation.z*=.8,r.latte.visible=!0,a.m.visible=!1,o.via(),p.via();if(f){let M=f.eta,b=M-1.2,
_=At(f.x,f.z);h.forEach((E,A)=>{let C=b+.1*A,U=A?-1:1,V=f.x+Math.cos(f.a+A)*.46*U,H=f.z+Math.sin(f.a+A)*.3*U,G=ge((C+.42)/.42,0,1),q=ae((b-.15)/1.5),N=C>
0?Math.exp(-C*9)*Math.sin(C*32)*.22:0;E.visible=C>-.42&&q<.97,E.position.set(V,_+.36*(1-q)*(1+N)+(1-G*G)*6,H),E.rotation.set((1-G)*(4+A),A*.9+(1-G)*3,
(1-G)*2),E.scale.set((1+.3*q)*(1-N*.5),Math.max(.04,(1-q)*(1+N)),(1+.3*q)*(1-N*.5))});let S=f.rx*(.35+.65*f.livello)*(f.livello>.01?1:0),T=(f.rz+.1)*f.
livello;s.stendi(f,S,T,.5+.5*f.livello),m.stendi(f,S?S+.09:0,T+.09),m.m.material.opacity=.7*ae(f.livello*3);let w=ae(ge(M/1.2,0,1));if(u.visible=f.livello>
.02,u.visible){let E=Math.cos(f.a),A=Math.sin(f.a),C=.35+.65*f.livello;for(let U=0;U<u.count;U++){let V=U*2.39996,H=.15+.92*Math.sqrt((U+.5)/u.count),
G=Math.cos(V)*H*f.rx*C,q=Math.sin(V)*H*(f.rz+.1)*f.livello,N=f.x+G*E-q*A,Z=f.z+G*A+q*E;u.setMatrixAt(U,LM.compose(af.set(N,At(N,Z)+(H<.9?.11:.05),Z),OM.
setFromEuler(NM.set(U,U*2,U*3)),Z1.setScalar(Math.min(1,f.livello*1.4)*(.7+U%4*.2))))}u.instanceMatrix.needsUpdate=!0}c.stendi(f,b<.1?.3+.75*w:0,.3+.5*
w),c.m.material.opacity=.5*w}else{for(let M of h)M.visible=!1;u.visible=!1,s.via(),m.via(),c.via()}let v=g&&g.eta<2?g:f&&f.eta<1.2?f:null;if(v){let M=.9+
.1*Math.sin(t*11);l.stendi(v,v.rx*M,(v.rz+.1)*M),l.m.material.opacity=.85*ae(v.eta/.25),l.m.material.color.set(v===g?"#3f7fd0":"#c98a2c")}else l.via();
let x=e.molla||0;d.lama.rotation.z=d.riposo+(x>0?Math.sin((1-x)*34)*.2*x*x:0);let y=t*.55%1;d.luccica.position.set(d.lungo*.5,.16,d.largo*(1.05-y*1.1)),
d.luccica.scale.setScalar(.9+.7*Math.sin(Math.PI*y)),d.luccica.material.opacity=.85*Math.sin(Math.PI*y)**2}var J1=()=>je(64,64,n=>{let e=n.createRadialGradient(
32,32,0,32,32,32);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.5,"rgba(255,255,255,.86)"),e.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=
e,n.fillRect(0,0,64,64)},{srgb:!1});function K1(n){let{S:e}=n;n.mLatte=new Dt({color:"#fffefa",roughness:.16,clearcoat:1,clearcoatRoughness:.08,emissive:"\
#e8eefc",emissiveIntensity:.16}),n.mBrocca=new _e({vertexColors:!0,roughness:.24,metalness:.05,side:bt});let t=new Dt({color:"#e3bd78",roughness:.34,clearcoat:.8,
clearcoatRoughness:.25,emissive:"#7a4d14",emissiveIntensity:.1}),i=new on(new ft(.085,.085,.085),new _e({color:"#ffffff",roughness:.5,emissive:"#fffff\
f",emissiveIntensity:.12}),44);Object.assign(i,{frustumCulled:!1,castShadow:!0,visible:!1}),e.add(i);let r=a=>new Za(e,new We({color:a,transparent:!0,
opacity:0,depthWrite:!1}),{spesso:0,alza:.012,giri:3,onde:a==="#8d7a78"?.08:.1});n.mosse={orloL:r("#8d7a78"),orloZ:r("#8a5a22"),brocca:DM(n),getto:new of(
e,n.mLatte),cubi:UM(n),lama:BM(n),grani:i,latte:new Za(e,n.mLatte,{spesso:.09}),zucchero:new Za(e,t,{spesso:.1,onde:.1}),ombra:new Za(e,new We({color:"\
#1c0d06",transparent:!0,opacity:0,depthWrite:!1}),{onde:0,spesso:0,giri:3}),avviso:new Za(e,new We({color:"#ffffff",transparent:!0,opacity:0,depthWrite:!1}),
{onde:0,spesso:.01,foro:.88,giri:1,alza:.035,ordine:2})}}var GM=1.75,kM=1.25,VM=n=>ie(GM,kM,ae((Math.abs(n)-.05)/.2));function ca(n,e,t=[]){for(let i of n){let r=VM(i.p.k);if(t.some(o=>Math.hypot(o.x-i.x,o.z-
i.z)<r))continue;let a=e(i,t.length);a&&t.push({x:i.x,z:i.z,nx:i.p.nx*i.s,nz:i.p.nz*i.s,...a})}return t}var sf=["#ff8a3d","#ffcf3f","#ff5a78","#a5622c"],HM=["#ff9fb8","#a9e2b3","#ffdc8f","#cdaef3","#ffb692"],$1=["anello","stella","anello","palline","anel\
lo","cuscino"];function XM(n,e){return n>.962||n<.018?"macarone":e>0&&n>.182&&n<.245?"chicco":n>.717&&n<.781?"lampone":e<0&&n>.474&&n<.585?"fettina":null}
var WM=(n,e)=>{let t=aa(Di,n,e);return t.u>-.4&&t.u<Di.lungo+.4&&t.v>-.3&&t.v<Di.largo+2.2||oa(n,e,.22)||D1(n,e)||ul.some(i=>Math.hypot(i.x-n,i.z-e)<i.
r+.28)},jM=n=>n.u>-5.2&&n.u<Ne.fetta+.45&&Math.abs(n.v)<Ne.mezza+.45,qM=n=>n.u>Ne.da-.35&&n.u<Ne.lungo+.3&&Math.abs(n.v)<Ne.mezza+.35;function Q1(){let n=tr(
51),t=globalThis.TTRCore.crumbMarkers().map(o=>{let s=o.x/45,l=o.y/45,c=1e9,h=Wn[0];for(let d of Wn){let u=(d.x-s)**2+(d.z-l)**2;u<c&&(c=u,h=d)}return{
x:s,z:l,p:h,t:h.i/Xa,s:(s-h.x)*h.nx+(l-h.z)*h.nz>0?1:-1}}).filter(o=>!N1(o.x,o.z,.2)&&!(o.s>0&&o.t>.57&&o.t<.66));for(let o of Wn){let s=o.i/Xa;s>.57&&
s<.66&&t.push({x:o.x+o.nx*(o.w+.04),z:o.z+o.nz*(o.w+.04),p:o,t:s,s:1})}t.sort((o,s)=>o.s-s.s||o.t-s.t);for(let o of t)o.b=aa(Ne,o.x,o.z);let i=o=>!WM(
o.x,o.z)&&!qM(o.b),r=Array.from({length:6},(o,s)=>{let l=s/6*6.2832+.3,c=Math.cos(l),h=Math.sin(l);return{x:ja.x+c*1.12,z:ja.z+h*.9,nx:-c,nz:-h,tipo:"\
fettina",cereale:!1,porta:!1,alza:.08,ry:n()*6.3,rx:.1+n()*.1,s:.84+n()*.08}}),a=ca(t,(o,s)=>{if(!i(o))return null;let l=XM(o.t,o.s),c=l||$1[s%$1.length],
h={tipo:c,cereale:!l,porta:o.s>0&&jM(o.b),ry:n()*6.3},d=n(),u=n();return c==="anello"?Object.assign(h,{alza:.11,c:sf[s%4],s:1.02+d*.1}):c==="stella"?Object.
assign(h,{alza:.1,c:s%4?"#ffd76a":"#ffb84a",s:1.06+d*.1,rx:u*.16-.08}):c==="palline"?Object.assign(h,{alza:.14,s:1.06+d*.1,k:.9+u*.3}):c==="cuscino"?Object.
assign(h,{alza:.13,s:1.04+d*.1,rx:u*.2-.1,k:.95+u*.2}):c==="macarone"?Object.assign(h,{c:HM[s%5],s:1+d*.08}):c==="chicco"?Object.assign(h,{alza:.13,rx:d*
.4-.2,s:1.04+u*.14,k:.9+d*.5}):c==="lampone"?Object.assign(h,{alza:.14,c:s%3===2?"#3d49b8":"#e8274b",s:.6+d*.08}):c==="fettina"&&Object.assign(h,{alza:.08,
rx:.1+u*.1,s:.84+d*.08}),h},r);for(let o of a)o.y=At(o.x,o.z)+(o.alza||0);return{pezzi:a,orlo:t.filter(i)}}function ha(n,e){let t=0;for(let i of e)if(!i.via&&!i.inAlto&&!i.sotto)for(let r of[.3,-.3]){let a=n.x-i.rx-Math.cos(i.ra)*r,o=n.z-i.rz-Math.sin(i.ra)*
r,s=Math.hypot(a,o),l=n.r+.3;if(s>=l||s<1e-6)continue;let c=a/s,h=o/s,d=i.vxu*c+i.vzu*h,u=n.vx*c+n.vz*h;if(n.x+=c*(l-s),n.z+=h*(l-s),d>u){let p=(d-u)*
1.2;n.vx+=c*p,n.vz+=h*p,t=Math.max(t,p)}}return t}var pl=globalThis.TTRCore,ZM=pl.breakfastBridge,tg=4,ng=6,ig=tg+ng;function YM(n){let e=[],t=(r,a,o)=>{let s;for(let l=0;l<9;l++){let c=$o(r+n()*a),h=o(
c);if(s={x:c.x+c.nx*h,z:c.z+c.nz*h},e.every(d=>Math.hypot(d.x-s.x,d.z-s.z)>.85))break}return s},i={vx:0,vz:0,vy:0,gx:0,gz:0,y:null,colpo:0};for(let r=0;r<
tg;r++)e.push({...i,...t(.325,.085,a=>(n()-.5)*2*(a.w-.5)),r:.27,tipo:"mandorla",attrito:2,giro:n()*6});for(let r=0;r<7;r++)e.push({...i,...t(.83,.05,
()=>1.4+n()*1.1),r:.32,tipo:"mirtillo",attrito:1.1,giro:0});return e}function eg(n,e,t,i){if(!n?.def)return null;let r=n.def;return{x:r.x/45,z:r.y/45,
a:r.a,rx:r.rx/45,rz:r.ry/45,i:3+(r.p*1e3|0)%17,eta:i-n.at,avviso:r.warning??t,livello:e?.level||0,lato:r.side||1}}var JM=(n,e,t)=>{let i=aa(Ne,n,e);return Math.
abs(i.v)>Ne.mezza||i.u<0||i.u>Ne.lungo||(i.u<Ne.fetta?!t.aperta:i.u<Ne.fino)?0:hh(i.u)*ae((Ne.mezza-Math.abs(i.v))/.4)},rg={nuova(n,e,t){Object.assign(
n,{latte:null,zucchero:null,pioggia:!1,molla:0,mobili:YM(t),caso:t})},quadro(n,e,t){let i=window.TTREnvironmentEvents,r=e.environmentEvents,a=n.caso;if(n.
latte=r?.active?.def?.kind==="milk"?eg(r.active,i.zone(r),2,r.elapsed):null,n.zucchero=r?.sugar?eg(r.sugar,i.sugarZone(r),1.2,r.elapsed):null,!n.pioggia&&
e.regole3d?.pioggia!=null){n.pioggia=!0;for(let o=0;o<ng;o++){let s=$o(.315+a()*.1),l=(a()-.5)*5.6;n.mobili.push({vx:(a()-.5)*2,vz:(a()-.5)*2,vy:-2,gx:0,
gz:0,r:.27,x:s.x+s.nx*l,z:s.z+s.nz*l,y:13,attesa:.2+o*.24,tipo:"mandorla",giro:a()*6,colpo:0,attrito:2})}}n.molla=Math.max(0,n.molla-t*.9)},quota(n,e,t,{
vola:i,u:r,terra:a},o){let s=n.prima,l=a;return n.lama=i&&!e.onBridge,n.cade=e.bridgeFalling>0,n.inAlto=i||e.onBridge,n.lama&&!s.lama&&(n.pieno=e.speed>
.9*e.profile.max,n.alto0=n.rh,o.molla=1,n.parte=!0),n.capriola=n.lama&&n.pieno,e.onBridge?l=pl.breakfastSurfaceHeight(pl.breakfastProjection(t).t)/45+
(i?Math.sin(Math.PI*r)*.55:0):n.cade?(l=Math.max(a,pl.breakfastRenderHeight(e)/45),n.pend=.06,n.piega=Math.sign(pl.breakfastProjection(t).lateral)*Math.
cos(t.a-ZM.angle)*.55):n.lama?l=ie(Math.max(n.alto0??a,a),a,r)+4*(n.pieno?2.1:1.75)*r*(1-r):l+=JM(n.rx,n.rz,o),n.appoggiata=!!e.onBridge&&!i,n.sup=i||
n.inAlto||n.cade?null:e.wasInJam?"marmellata":e.environmentContact==="milk"?"latte":e.sugarResidueContact?"zucchero":null,l},suolo(n,e,t,i){let r=hl(n,
e),a=aa(Ne,n,e);return Math.abs(a.v)>Ne.mezza||a.u<0||a.u>Ne.lungo||!t.c.onBridge&&(a.u<Ne.fetta?!i.aperta:a.u<Ne.fino)?r:hh(a.u)??r},mobili(n,e){for(let t of n.
mobili){if(t.attesa>0){t.attesa-=e;continue}let i=At(t.x,t.z);if(t.y??(t.y=i),t.colpo=Math.max(0,t.colpo-e),t.y<i+.6){let a=ha(t,n.cars);a>0&&(t.vy=Math.
min(4.2,1+a*.5),t.colpo=.25)}t.x+=t.vx*e,t.z+=t.vz*e;let r=Math.exp(-(t.attrito??2.4)*e);t.vx*=r,t.vz*=r,t.gx+=t.vz*e/t.r,t.gz-=t.vx*e/t.r,t.y>i||t.vy>
0?(t.vy-=Bn*e,t.y+=t.vy*e,t.y<=i&&(t.y=i,t.vy=t.vy<-2.2?-t.vy*.42:0)):t.y=i}}};var ln=F("#fffaf0"),bh=F("#2f6fc4"),si=F("#a9b2bd"),lf=F("#c88a4e"),cf=F("#2a1712"),fl=F("#1f9aa0"),ts=F("#ff8f1c"),ua=Math.PI*2,Mh=(n,e,t)=>new L(n,e,
t),sn=(n,e,t,i=12,r=8)=>new gt(1,i,r).scale(n,e,t),Tn=(n,e=0,t=1)=>W(n.x,At(n.x,n.z),n.z,e,0,0,t),_h={anello:()=>new Se().da(null,new _t(.215,.105,7,14).
rotateX(Math.PI/2),(n,e)=>[1,1,1].map(t=>t*(.86+e*1.6))).geo(),mirtillo:()=>new Se().da(null,sn(.32,.3,.32,14,10),(n,e,t)=>e>.24&&Math.hypot(n,t)>.06&&
Math.hypot(n,t)<.15?[.12,.1,.3]:[.26,.3,.72]).geo(),chicco:()=>new Se().da(null,sn(.29,.15,.2,12,8),(n,e,t)=>Math.abs(t+Math.sin(n*9)*.02)<.03&&e>0?[.09,
.035,.02]:[.36,.17,.08]).geo(),fettina:()=>{let n=new Se,e=(i,r,a)=>{let o=Math.hypot(i,a);return o>.3||Math.abs(Math.sin(Math.atan2(a,i)*4))<.1&&o>.05?
[1,.86,.6]:[1,.42,.03]},t=[1,.36,.02];for(let i of[1,-1])n.da(null,new er(.001,.35,16,2).rotateX(-i*Math.PI/2).translate(0,i*.07,0),e),n.da(null,new er(
.35,.42,16,1).rotateX(-i*Math.PI/2).translate(0,i*.07,0),t);return n.da(null,new Oe(.42,.42,.14,16,1,!0),t).geo()},lampone:()=>{let n=new Se,e=14;for(let t=0;t<
e;t++){let i=1-2*(t+.5)/e,r=Math.sqrt(1-i*i),a=t*2.39996,o=new zi(.135,0);o.setAttribute("normal",o.attributes.position.clone()),n.da(W(Math.cos(a)*r*
.18,i*.19,Math.sin(a)*r*.18,a),o,(s,l)=>{let c=.8+2.2*l;return[c,c,c]})}return n.geo()},mandorla:()=>new Se().da(null,sn(.38,.16,.22,12,8),n=>n>.2?[.52,
.27,.12]:[.74,.44,.2]).geo(),stella:()=>{let n=new Wt;for(let t=0;t<10;t++){let i=t/10*ua,r=t%2?.165:.33;n[t?"lineTo":"moveTo"](Math.cos(i)*r,Math.sin(
i)*r)}n.closePath();let e=new Hn(n,{depth:.1,bevelEnabled:!0,bevelThickness:.05,bevelSize:.045,bevelSegments:1,curveSegments:1}).rotateX(-Math.PI/2);return new Se().
da(W(0,-.05,0),e,(t,i)=>[1,1,1].map(r=>r*(.8+i*1.6))).geo()},palline:()=>{let n=new Se,e=(t,i)=>{let r=.8+i*2;return[.46*r,.23*r,.11*r]};for(let[t,i,r]of[
[-.15,.08,.135],[.15,.07,.13],[.01,-.15,.125]]){let a=new zi(r,1);a.setAttribute("normal",a.attributes.position.clone()),n.da(W(t,r-.13,i,t*9),a,e)}return n.
geo()},cuscino:()=>new Se().da(null,sn(.32,.14,.25,12,8),(n,e,t)=>{let i=Math.sin((n+t)*28),r=Math.sin((n-t)*28),a=i>.55||r>.55?1.12:.8;return[.86*a,.56*
a,.22*a]}).geo(),macarone:()=>new Se().tornio(null,[[0,0],[.27,0],[.33,.04],[.33,.08],[.28,.1],[.29,.14],[.33,.16],[.33,.2],[.26,.24],[0,.25]],12,(n,e)=>e>
.09&&e<.15?[1.25,1.2,1.1]:[1,1,1],{ao:.86,su:1.06}).geo(),briciola:()=>new Se().da(null,new zi(.1,0),[1,1,1]).geo()};function og(n){n.mat.cromo.envMapIntensity=
.85,n.mat.cromo.roughness=.2;let e={W:n,S:n.S,FO:n.FO,FL:n.FL,FC:n.FC,metti:n.metti};KM(e),$M(e),QM(e),e_(e),t_(e),n_(e),i_(e),r_(e),a_(e),K1(n),o_(e)}
function KM({W:n,FO:e,metti:t}){let i=yh,r=124,a=92,o=[],s=[],l=[];for(let x=0;x<=a;x++)for(let y=0;y<=r;y++){let M=i.x0+(i.x1-i.x0)*y/r,b=i.z0+(i.z1-
i.z0)*x/a;if(o.push(M,At(M,b),b),s.push(M/3.3,-b/3.3),y&&x){let _=x*(r+1)+y;l.push(_-r-2,_-1,_,_-r-2,_,_-r-1)}}let c=new Le;c.setAttribute("position",
new ve(o,3)),c.setAttribute("uv",new ve(s,2)),c.setIndex(l),c.computeVertexNormals();let h=new _e({map:ef(),roughness:.95}),d={maschera:{value:F1()},grana:{
value:B1()},K:{value:new wt(i.x0,i.z0,1/(i.x1-i.x0),1/(i.z1-i.z0))}};h.onBeforeCompile=x=>{Object.assign(x.uniforms,d),x.vertexShader=`varying vec2 vX\
Z;
`+x.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vXZ=position.xz;`),x.fragmentShader=`varying vec2 vXZ;uniform sampler2D maschera,grana;uniform vec4 K;
`+x.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
  {vec2 m=(vXZ-K.xy)*K.zw;vec3 ma=texture2D(maschera,vec2(m.x,1.-m.y)).rgb;float g1=texture2D(grana,vXZ*.19).r,g2=texture2D(grana,vXZ*.83).g;
  float co=smoothstep(.22,.66,ma.r+(g1-.5)*.16);diffuseColor.rgb=mix(diffuseColor.rgb*vec3(.93,.80,.74),diffuseColor.rgb*(.985+.03*g2),co);diffuseColo\
r.rgb*=1.-ma.b*.9*step(ma.b,.3);
  diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.62,.40,.26),smoothstep(.3,.45,ma.b)*.8);diffuseColor.rgb*=1.-ma.g*.55;}`)},t(c,h,{ombra:!1}),
n.luci.tovaglia=h;let u=F("#cf3f3a"),p=F("#fff4e2"),m=i.x1-i.x0,g=i.z1-i.z0,f=(i.x0+i.x1)/2,v=(i.z0+i.z1)/2;for(let x of[i.z0,i.z1])e.box(W(f,-.03,x),
m+.5,.1,.5,u,{ao:1,su:1});for(let x of[i.x0,i.x1])e.box(W(x,-.03,v),.5,.1,g+.5,u,{ao:1,su:1});for(let x=i.x0+.6;x<i.x1;x+=1.1)for(let y of[i.z0,i.z1])
e.box(W(x,.06,y),.6,.03,.1,p);for(let x=i.z0+.6;x<i.z1;x+=1.1)for(let y of[i.x0,i.x1])e.box(W(y,.06,x),.1,.03,.6,p)}function $M({W:n,S:e,FO:t,metti:i}){
let o=U1();o.repeat.set(4.4,3.4),i(new $e(70,54).rotateX(-Math.PI/2),new _e({map:o,roughness:.42}),{ombra:!1}).position.set(24.9,-.06,14),t.box(W(24.9,
-1.6,14),70,1.5,54,lf,{ao:.5,su:.9});for(let v of[24.9-31,24.9+31])for(let x of[-9,37])t.box(W(v,-34,x),4,32.4,4,lf,{ao:.3});let l=q1();l.repeat.set(16,
12),i(new $e(320,240).rotateX(-Math.PI/2),new _e({map:l,roughness:.7,color:"#b9a090"}),{ombra:!1}).position.set(24.9,-34,30);let h=-13-9.5,d=j1();d.repeat.
set(20,9),i(new $e(200,90),new _e({map:d,roughness:.6}),{ombra:!1,riceve:!1}).position.set(24.9,11,h);let p=new ye(new $e(50,31),new We({map:W1(),fog:!1}));
p.position.set(24.9,18.8,h+.2),e.add(p),n.luci.cielo=p.material;for(let[v,x,y,M]of[[0,3.2,52.5,1.4],[0,34.3,52.5,1.4],[-25.6,3.2,1.4,32.4],[25.6,3.2,1.4,
32.4],[-8.6,3.2,.9,31],[8.6,3.2,.9,31],[0,18.6,51,.8]])t.box(W(24.9+v,x,h+.6),y,M,1,ln,{ao:.8});t.box(W(24.9,1.4,h+4),60,.9,8,ln,{ao:.7,su:1});let m=(v,x)=>{
let y=new $e(9,35,26,1),M=y.attributes.position;for(let S=0;S<M.count;S++)M.setZ(S,Math.sin(M.getX(S)*3.4)*.55);y.computeVertexNormals();let b=ef();b.
repeat.set(3,11);let _=i(y,new _e({map:b,roughness:.9,side:bt}),{ombra:!1});_.position.set(24.9+v,19.6,h+2.6),_.rotation.y=x};m(-24.4,.1),m(24.4,-.1),
xt(31);for(let[v,x,y]of[[-20.5,1.15,"#4fae54"],[-13.4,.9,"#7cc25a"],[14.6,1.2,"#3f9c52"],[21.4,.95,"#8ccf5f"]]){let M=W(24.9+v,2.3,h+5.6,0,0,0,x);n.FO.
tornio(M,[[0,0],[1.3,0],[1.75,2.3],[2,2.3],[2,2.9],[1.6,2.9],[1.5,2.5],[0,2.5]],18,F("#c4673f"),{ao:.7});for(let b=0;b<16;b++){let _=$()*ua,S=$()*1.5;
t.da(M.clone().multiply(W(Math.cos(_)*S,3+$()*2.4,Math.sin(_)*S,$()*3,$(),$())),sn(.85,.55,.75,8,6),F(y,.8+$()*.5))}}let g=new Se;for(let v=-7;v<12;v++)
g.box(W(v*15,-10,0),.75,120,.4,ln);for(let v=0;v<8;v++)g.box(W(35,v*15+4,0),330,.75,.4,ln);let f=i(g.geo(),new We({colorWrite:!1,depthWrite:!1}),{riceve:!1});
f.position.z=h-3}function QM({W:n,S:e,FL:t,FC:i,metti:r}){let a=X1(),o=(d,u,p,m)=>{r(new zt(m,40).rotateX(-Math.PI/2),new _e({map:a,roughness:.55}),{ombra:!1}).
position.set(d,u,p)};((d,u)=>{t.tornio(d,[[0,0],[.6*u,0],[.72*u,.1],[.9*u,.8],[u,1.75],[1.03*u,1.92],[.99*u,1.97],[.92*u,1.86],[.82*u,.9],[.6*u,.3],[0,
.26]],40,(p,m,g)=>Math.hypot(p,g)<u*(.6+m*.16)&&m>.28||m>1.36&&m<1.54||m>1.88?ln:fl,{ao:.85,su:1.06}),t.da(d.clone().multiply(W(u*.98,1.05,0)),new _t(
.48,.125,10,22,Math.PI*1.1).rotateZ(-Math.PI*.55),fl)})(Tn(Tr,.75),Tr.r/1.03),o(Tr.x,At(Tr.x,Tr.z)+1.68,Tr.z,1.06);let l=Wa.r/4.3,c=Tn(Wa,.55,l);t.tornio(
c,[[0,0],[1.7,0],[1.9,.14],[3.9,.5],[4.3,.66],[4.24,.76],[3.8,.62],[2,.3],[0,.28]],48,(d,u,p)=>{let m=Math.hypot(d,p);return m>4.02||m>3.2&&m<3.45?fl:
ln},{ao:.8}),t.tornio(c,[[0,.28],[1.65,.28],[1.95,.6],[2.4,2.3],[2.62,4.7],[2.72,5],[2.62,5.1],[2.46,4.9],[2.24,2.5],[1.7,.8],[0,.7]],44,(d,u,p)=>Math.
hypot(d,p)<1.62+u*.19&&u>.75||u>3.3&&u<3.75||u>4.86?ln:fl,{ao:.85,su:1.06}),t.da(c.clone().multiply(W(2.55,2.75,0)),new _t(1.25,.3,12,26,Math.PI*1.1).
rotateZ(-Math.PI*.55),fl),o(Wa.x,4.5*l,Wa.z,2.42*l),i.da(c.clone().multiply(W(-1.2,.78,2.9,.3)),sn(.72,.14,.46),si),i.box(c.clone().multiply(W(1,.74,2.35,
.3)),3.4,.1,.2,si);let h=(d,u,p,m)=>Array.from({length:u},(g,f)=>{let v=new Qr(new Mr({map:n.sfTondo,transparent:!0,opacity:0,depthWrite:!1,color:"#ff\
ffff"}));return v.renderOrder=6,e.add(v),{s:v,f:f/u,x:d.x,z:d.z,y:p,k:m}});n.vapore=[...h(Wa,7,5*l,1),...h(Tr,4,1.9,.42)]}function e_({S:n,FO:e,FL:t,FC:i,
metti:r}){let a=wr.r/3.5,o=Tn(wr,0,a);t.tornio(o,[[0,0],[1.5,0],[1.6,.28],[2.6,1.15],[3.3,2.2],[3.5,2.9],[3.42,3.02],[3.26,2.86],[2.5,1.4],[1.4,.55],[
0,.5]],46,(g,f)=>f>2.15&&f<2.55||f>2.95?bh:ln,{ao:.85}),r(new zt(3.06*a,44).rotateX(-Math.PI/2),new _e({color:"#fffdf6",roughness:.12}),{ombra:!1}).position.
set(wr.x,2.42*a,wr.z),i.da(o.clone().multiply(W(-1.5,2.6,-.9,2.44,0,.28)),sn(1,.2,.7),si),i.box(o.clone().multiply(W(-3.3,3.3,-2.4,2.44,0,.28)),4.2,.14,
.3,si);let l=Tn(uh,0,uh.r/5.2);t.tornio(l,[[0,0],[2.6,0],[2.9,.16],[4.7,.58],[5.2,.76],[5.14,.87],[4.6,.72],[3,.36],[0,.34]],56,(g,f,v)=>{let x=Math.hypot(
g,v);return x>4.95||x>4.1&&x<4.3?bh:ln},{ao:.85});let c=g=>{let y=[],M=[];for(let _=0;_<=60;_++){let S=_/60,T=(S-.5)*4.5,w=.1+1.02*Math.pow(Math.sin(Math.
PI*Math.min(.999,Math.max(.001,S))),.7)*(1+.13*Math.abs(Math.sin(S*Math.PI*5.5)));for(let E=0;E<=14;E++){let A=E/14*ua,C=1.62+Math.cos(A)*w;if(y.push(
Math.cos(T)*C,w*.78+Math.sin(A)*w*.82,Math.sin(T)*C),_&&E){let U=_*15+E;M.push(U-14-2,U,U-1,U-14-2,U-14-1,U)}}}let b=new Le;b.setAttribute("position",
new ve(y,3)),b.setIndex(M),b.computeVertexNormals(),t.da(g,b,(_,S,T)=>{let w=Math.atan2(T,_)/4.5+.5,E=Math.abs(Math.sin(w*Math.PI*5.5));return[.52+.34*
E,.21+.24*E,.04+.08*E]},{ao:.8,su:1.1})};c(l.clone().multiply(W(-1.5,.36,-.5,.5))),c(l.clone().multiply(W(1.9,.36,.9,3.5))),xt(14);for(let g=0;g<9;g++)
t.da(l.clone().multiply(W(-.4+$()*3.4,.66,2.4+$()*1.3-g%3*.3)),sn(.33,.31,.33),F(g%4?"#3d49a8":"#d8284a"));let h=Tn(Yp,.4,.96),d=F("#ff9fb8");t.tornio(
h,[[0,0],[.8,0],[.86,.1],[1.2,.7],[1.24,1.2],[1.08,1.62],[1.16,1.76],[1.06,1.76],[.98,1.6],[1.08,1.1],[0,.9]],32,(g,f)=>f>1.66?ln:d,{ao:.82});for(let g of[
1,-1])t.da(h.clone().multiply(W(g*1.2,1.05,0,g>0?0:Math.PI)),new _t(.32,.09,8,16,Math.PI*1.1).rotateZ(-Math.PI*.55),d);xt(77);for(let g=0;g<11;g++)e.box(
h.clone().multiply(W(($()-.5)*1.1,1.15+(g>6?.42:g*.05),($()-.5)*1.1,$()*3,$()*.5,$()*.5)),.5,.46,.5,g%5===3?F("#d9a566"):ln,{ao:.86,su:1.02});let u=Tn(
dh,.8),p=dh.r;t.da(u,sn(p,p*.97,p,26,18).translate(0,p*.95,0),(g,f)=>ts.map(v=>v*(.8+.28*(f/p*.5)))),e.cil(u,.08,.06,.14,6,F("#6a4a20"),{y0:p*1.88}),e.
da(u.clone().multiply(W(p*.34,p*1.95,0,.4,0,-.35)),sn(p*.4,.05,p*.19,10,6),F("#3fa04c"));{let g=W(Ui.x,At(Ui.x,Ui.z)-.02,Ui.z,.5),f=Ui.r+.06,v=Ui.alto+
.02,x=new zt(f,40,0,ua);t.da(g,new Jt([[0,v],[.3*f,v*.93],[.6*f,v*.68],[.86*f,v*.3],[f,0]].reverse().map(y=>new se(Math.max(1e-4,y[0]),y[1])),40),(y,M,b)=>{
let _=Math.hypot(y,b)/f;return _>.9?[1,.4,.03]:_>.8?[1,.88,.66]:_>.08&&Math.abs(Math.sin(Math.atan2(b,y)*5))<.1?[1,.84,.52]:[1,.5,.05]}),x.dispose()}{
let g=Tn(ja,.3),f=ja.r;t.da(g,sn(f,f*.92,f,22,14).translate(0,f*.1,0),(x,y)=>ts.map(M=>M*(.82+.3*y/f)));let v=new zt(f*.98,32).rotateX(-Math.PI/2+.62).
translate(0,f*.52,f*.16);t.da(g,v,(x,y,M)=>{let b=(M-f*.16)/.81,_=Math.hypot(x,b)/f;return _>.9?[1,.4,.03]:_>.8?[1,.9,.7]:_>.08&&Math.abs(Math.sin(Math.
atan2(b,x)*5))<.12?[1,.86,.56]:[1,.5,.05]})}let m=(g,f,v=9)=>{e.da(g,new Oe(f*.93,f,.42,30).translate(0,.21,0),(x,y,M)=>{let b=.9+.1*Math.sin(x*9)*Math.
sin(M*11);return[.8*b,.5*b,.23*b]},{ao:.7,su:1.12});for(let x=0;x<v;x++){let y=x/v*ua*2.4,M=f*(.2+.62*(x/v));e.da(g.clone().multiply(W(Math.cos(y)*M,.42,
Math.sin(y)*M)),sn(.12,.08,.12,7,5),F("#4a2413"))}};xt(41),$p.forEach((g,f)=>{for(let v=0;v<(f===3?4:f===4?3:1);v++)m(W(g.x+(v?($()-.5)*.3:0),At(g.x,g.
z)+v*.42,g.z+(v?($()-.5)*.3:0),$()*6),g.r*(v?.96:1),9)})}function t_({W:n,S:e,FO:t,FL:i,FC:r,metti:a}){let o=(G,q,N,Z,ee)=>{let Q=cl(G,(q+N)/2,0),j=Math.
hypot(N-q,ee-Z),ne=Mh(G.dir[0]*(N-q)/j,(ee-Z)/j,G.dir[1]*(N-q)/j),fe=Mh(-G.dir[1],0,G.dir[0]),le=fe.clone().cross(ne);return le.y<0&&(fe.negate(),le.negate()),
{m:new Re().makeBasis(fe,ne,le),c:Mh(Q.x,(Z+ee)/2+At(Q.x,Q.z),Q.z),Z:le,l:j}},s=Ne.mezza,l=1.5,c=G1();c.repeat.set(1/(s*2+.2),1/(l*2+.2)),c.offset.set(
.5,.5),c.wrapS=c.wrapT=Jr;let h=new Wt;h.moveTo(-s+.22,-l),h.lineTo(s-.22,-l),h.quadraticCurveTo(s,-l,s-.04,-l+.3),h.lineTo(s-.08,l-.85),h.quadraticCurveTo(
s+.16,l-.05,s-.6,l),h.quadraticCurveTo(0,l+.08,-s+.6,l),h.quadraticCurveTo(-s-.16,l-.05,-s+.08,l-.85),h.lineTo(-s+.04,-l+.3),h.quadraticCurveTo(-s,-l,
-s+.22,-l);let d=new Hn(h,{depth:.24,bevelEnabled:!0,bevelThickness:.06,bevelSize:.06,bevelSegments:2,curveSegments:8}).translate(0,0,-.3),u=[new _e({
map:c,roughness:.85}),new _e({color:"#9a551f",roughness:.8})],p=()=>{let G=new ye(d,u);return G.castShadow=G.receiveShadow=!0,e.add(G),G},m=(G,q)=>{G.
quaternion.setFromRotationMatrix(q.m),G.position.copy(q.c)},g=Ne.lungo,f=o(Ne,0,Ne.fetta+.04,0,Ne.alto+.02),v=o(Ne,g,Ne.fino-.06,0,Ne.alto+.02);m(p(),
v);let{x,z:y,w:M,h:b,d:_}=jn,S=p(),T=p();n.pane={volo:S,altra:T,fine:{p:f.c.clone(),q:new pt().setFromRotationMatrix(f.m)},inizio:{p:Mh(x-1.5,b-.45,y+
.75),q:new pt}},T.position.set(x+1.5,b-.45,y-.75);{let G=cl(Ne,(Ne.da+Ne.fino)/2,0),q=Ne.fino-Ne.da,N=new _e({map:k1(),roughness:.4}),Z=new _e({color:"\
#ff9a24",roughness:.5}),ee=a(new ft(q,Ne.alto,s*2),[Z,Z,new _e({map:nf(q/s/2),roughness:.38}),Z,N,N]);ee.position.set(G.x,Ne.alto/2,G.z),ee.rotation.y=
Math.atan2(Ne.dir[1],-Ne.dir[0]),n.cartone=ee}let w=new Wt,E=M/2-.2,A=1.3;w.moveTo(-E,.5),w.lineTo(-E,b-A),w.quadraticCurveTo(-E,b,-E+A,b),w.lineTo(E-
A,b),w.quadraticCurveTo(E,b,E,b-A),w.lineTo(E,.5);let C=new Hn(w,{depth:_-.7,bevelEnabled:!0,bevelThickness:.35,bevelSize:.3,bevelSegments:4,curveSegments:10}).
translate(0,0,-(_-.7)/2),U=W(x,0,y);i.da(U,C,F("#7fd0bd"),{ao:.8}),r.box(U,M+.3,.5,_+.2,si,{y0:0});for(let G of[-.75,.75])r.box(U.clone().multiply(W(0,
0,G)),6.1,.12,.86,si,{y0:b-.04}),t.box(U.clone().multiply(W(0,0,G)),5.8,.1,.58,cf,{y0:b+.02});let V=U.clone().multiply(W(-2.2,2.5,_/2+.05,0,Math.PI/2));
r.cil(V,.52,.5,.2,24,si),t.cil(V,.38,.34,.34,20,F("#e8efe9")),t.box(V.clone().multiply(W(0,.34,-.16)),.07,.04,.3,cf);for(let G of[0,1,2])r.cil(U.clone().
multiply(W(-1+G*.62,2.5,_/2+.05,0,Math.PI/2)),.16,.15,.16,14,si);r.box(U,5.2,.16,.1,si,{y0:1.35});let H=a(new ft(.5,.5,1.1),new _e({color:"#2a1712",roughness:.4}));
H.position.set(x+M/2+.35,1.6,y),n.leva=H}function n_({W:n,S:e,FO:t,FL:i}){let r=qp,a=new Dt({color:"#b30f2c",roughness:.08,clearcoat:1,clearcoatRoughness:.04,
emissive:"#5a0010",emissiveIntensity:.35}),o=120,s=9,l=[r.x,At(r.x,r.z)+.15,r.z],c=[];for(let M=1;M<=s;M++)for(let b=0;b<o;b++){let _=b/o*ua,S=M/s,T=S*
Zp(_),w=r.x+Math.cos(_)*T,E=r.z+Math.sin(_)*T;l.push(w,At(w,E)+.15*Math.sqrt(Math.max(0,1-S**6))+.012,E);let A=1+(M-1)*o+b,C=1+(M-1)*o+(b+1)%o;M===1?c.
push(0,C,A):c.push(A-o,C-o,A,C-o,C,A)}let h=new Le;h.setAttribute("position",new ve(l,3)),h.setIndex(c),h.computeVertexNormals(),n.metti(h,a,{ombra:!1}),
xt(22);for(let M=0;M<90;M++){let b=r.x+($()-.5)*7,_=r.z+($()-.5)*8;oa(b,_,-.3)&&t.da(W(b,At(b,_)+.16,_,$()*3),sn(.075,.03,.045,6,4),F("#ffd98a"))}for(let M=0;M<
40;M++){let b=r.x+($()-.5)*5,_=r.z+($()-.5)*5;M%3===0&&oa(b,_,-.5)&&i.da(W(b,At(b,_)+.1,_,$()*6,$()*.5),sn(.24+$()*.1,.14,.19,9,6),[.62,.02,.06])}let d=new Ct,
u=Math.atan2(Xn.dir[1],Xn.dir[0]),p=Xn.r/1.22,m=[[0,0],[1.12,0],[1.22,.15],[1.22,2.3],[.98,2.7],[.98,3]].map(M=>new se(...M)),g=new ye(new Jt(m,32),new Dt(
{color:"#ffffff",transparent:!0,opacity:.28,roughness:.04,clearcoat:1,side:bt,depthWrite:!1})),f=new ye(new Oe(1.08,1.08,2.45,28),a),v=new ye(new Oe(.9,
1.06,.5,24),a),x=new ye(new Oe(1.25,1.25,1.35,30,1,!0,-Math.PI/2-1.3,2.6),new _e({map:H1(),roughness:.6,side:bt}));f.position.y=1.3,v.position.y=2.75,
x.position.y=1.2,g.renderOrder=5,f.castShadow=g.castShadow=!0,d.add(f,v,x,g),d.scale.setScalar(p),d.rotation.set(0,-u,-Math.PI/2,"YXZ"),d.position.set(
Xn.x-Xn.dir[0]*1.35,Xn.r,Xn.z-Xn.dir[1]*1.35),e.add(d);let y=W(7.6,.02,1.6);t.cil(y,1,1,.36,28,F("#d8443e")),t.cil(y,.78,.78,.02,28,F("#fff4e2"),{y0:.37})}
function ag(n,e,t){let r=[];for(let l=0;l<t.length-1;l++)for(let c=0;c<4;c++){let h=c/4;r.push(t[l].map((d,u)=>ie(d,t[l+1][u],h)))}r.push(t.at(-1));let a=[],
o=[];r.forEach(([l,c,h],d)=>{for(let u=0;u<=10;u++){let p=Math.PI*u/10;if(a.push(Math.cos(p)*c,h-.1+Math.sin(p)*.13,l),d&&u){let m=d*11+u;o.push(m-10-
2,m-1,m,m-10-2,m,m-10-1)}}});let s=new Le;s.setAttribute("position",new ve(a,3)),s.setIndex(o),s.computeVertexNormals(),s.attributes.normal.getY(Math.
floor(10/2))<0&&(o.reverse(),s.setIndex(o),s.computeVertexNormals()),n.da(e,s,si,{ao:.9,su:1.05})}function i_({FO:n,FC:e,FL:t}){let i=W(-.35,.1,20.4,Math.
PI,0,0,.82),r=.03;e.da(i.clone().multiply(W(0,.1,0)),sn(1.6,.34,2.4,26,12),si),e.da(i.clone().multiply(W(0,.3,0)),sn(1.28,.14,2.02,24,8),F("#aeb8c4")),
ag(e,i.clone().multiply(W(0,0,0,r)),[[2.2,.62,.16],[3,.3,.3],[4.6,.2,.36],[8,.2,.3],[11,.3,.22],[13.4,.46,.16],[14.6,.44,.12],[15,.2,.1]]);let a=W(27,
0,32,.04);n.box(a,13.5,.1,3,F("#2b8f95"),{ao:.8,su:1.05}),n.box(a.clone().multiply(W(0,0,-1.35)),13.5,.11,.14,ln),n.box(a.clone().multiply(W(0,0,1.35)),
13.5,.11,.14,ln);let o=a.clone().multiply(W(.4,.12,0));for(let l=0;l<4;l++)e.box(o.clone().multiply(W(4.4,0,(l-1.5)*.33)),3,.13,.16,si);e.box(o.clone().
multiply(W(2.4,0,0)),1.4,.15,1.2,si),ag(e,o.clone().multiply(W(0,0,0,-Math.PI/2)),[[-1.8,.5,.1],[-1,.24,.12],[1,.17,.16],[4,.24,.12],[5.6,.4,.1],[6.3,
.36,.08],[6.6,.14,.06]]);let s=W(40.5,.52,31.9,-.1);t.da(s,new Oe(.5,.5,5.4,22).rotateZ(Math.PI/2),lf);for(let l of[1,-1])t.da(s.clone().multiply(W(l*
3.4,0,0)),new br(.23,.9,5,12).rotateZ(Math.PI/2),F("#c8413c"))}function r_({W:n,S:e,FO:t,FL:i,metti:r}){let a=Wn[0],o=["#ff9fb8","#a9e2b3","#ffdc8f","\
#cdaef3","#ffb692"],s=xh.find(p=>p.lato<0);for(let p of xh)for(let m=0;m<(p===s?6:2);m++){let g=F(o[(m*2+(p===s?0:1))%5]);t.tornio(W(p.x,At(p.x,p.z)+m*
.56,p.z,m),[[0,0],[.66,0],[.74,.1],[.72,.2],[.6,.22],[.62,.33],[.72,.35],[.74,.44],[.6,.55],[0,.57]],22,(f,v)=>v>.21&&v<.34?ln:g,{ao:.85,su:1.08})}t.cil(
W(s.x,3.3,s.z),.06,.05,2.3,8,F("#e8c48a"));let l=new $e(1.7,1.05,14,1),c=l.attributes.position;for(let p=0;p<c.count;p++){let m=c.getX(p)+.85;c.setXYZ(
p,m,c.getY(p),Math.sin(m*3.4)*.13*m)}l.computeVertexNormals();let h=rf();h.wrapS=h.wrapT=Jr,h.repeat.set(1.5,.25),r(l,new _e({map:h,roughness:.85,side:bt})).
position.set(s.x+.05,5.05,s.z);let u=r(new $e(1.5,a.w*2-.1).rotateX(-Math.PI/2),new _e({map:rf(),roughness:.8,polygonOffset:!0,polygonOffsetFactor:-2}),
{ombra:!1});u.position.set(a.x,.04,a.z),u.rotation.y=-a.a,n.semafori=Qp.map(p=>{let m=Tn(p),g=At(p.x,p.z);i.tornio(m,[[0,0],[.34,0],[.12,.16],[.12,.36],
[.42,.6],[.46,.78],[.36,.78],[0,.5]],18,bh),i.da(m,new gt(.41,18,10,0,ua,Math.PI*.28,Math.PI*.72).scale(1,1.15,1).translate(0,.86,0),ln);let f=new ye(
new gt(.31,18,12).scale(1,.7,1),new We({color:"#ffae2a"}));return f.position.set(p.x,g+1.2,p.z),e.add(f),f})}function a_({W:n,S:e,FO:t,FL:i,metti:r}){
let a=Tn(qa,0,qa.r/1.77),o=Tn(oh),s=Tn(Jp,0,.95),l=Tn(Kp),c=Tn(fh,0,fh.r/3.3),h=Tn(mh,0,mh.r/1.95),d=Tn(ph,0,ph.r/1.38),u=Tn(gh,0,gh.r/1.55),p=new Dt(
{color:"#eaf6ff",transparent:!0,opacity:.2,roughness:.04,clearcoat:1,envMap:e.environment,envMapIntensity:1.5,depthWrite:!1}),m=(A,C,U,V)=>{let H=r(new Jt(
C.map(G=>new se(...G)),34),U,V);return H.applyMatrix4(A),H};i.cil(a,1.62,1.62,2.5,30,F("#f0920c"),{ao:.55,su:1.35}),t.cil(a,1.77,1.77,.95,34,F("#fff4d\
c"),{y0:.75,tappo:!1}),t.cil(a,1.785,1.785,.13,34,F("#d98a10"),{y0:.86,tappo:!1}),t.cil(a,1.785,1.785,.13,34,F("#d98a10"),{y0:1.46,tappo:!1}),m(a,[[1.7,
0],[1.75,.2],[1.75,2.9],[1.5,3.3],[1.5,3.6]],p,{ombra:!1}).renderOrder=5;for(let A=0;A<6;A++)t.cil(a.clone().multiply(W(.5,2.6+A*.24,0,0,0,-.3)),.52-Math.
abs(A-2.5)*.06,.5-Math.abs(A-2.5)*.06,.15,16,F("#b97a3a"));t.cil(a.clone().multiply(W(.5,3.8,0,0,0,-.3)),.13,.13,4,10,F("#b97a3a"));let g=new _e({map:V1(),
roughness:.55}),f=new _e({color:"#1f5fb8",roughness:.55});r(new ft(7.2,9.9,2.4),[f,f,f,f,g,g]).applyMatrix4(o.clone().multiply(W(0,4.95,0,-.16))),i.cil(
s,1.55,1.55,5.2,30,ln),i.cil(s,1.55,.72,1.5,30,ln,{y0:5.2}),m(s,[[1.68,0],[1.7,5.3],[.82,7],[.8,8.2],[.95,8.3]],p,{ombra:!1}).renderOrder=5,i.cil(s,.92,
.92,.4,22,F("#d8443e"),{y0:8.2});let x=()=>{let A=nf(2.41);return A.center.set(.5,.5),A.rotation=Math.PI/2,new _e({map:A,roughness:.4})},y=x(),M=new _e(
{color:"#ff9a24",roughness:.4});r(new ft(2.9,7,2.9),[y,y,M,M,y,y]).applyMatrix4(l.clone().multiply(W(0,3.5,0,.5))),t.prisma(l.clone().multiply(W(0,7,0,
.5)),[[-1.45,0],[1.45,0],[.12,1.5],[.12,2.1],[-.12,2.1],[-.12,1.5]],2.9,F("#ffb347")),i.cil(l.clone().multiply(W(.35,7.6,.75,.5,.72)),.48,.48,.4,18,F(
"#0f7f66")),i.tornio(c,[[0,0],[2,0],[2.3,.16],[3.1,.5],[3.3,.62],[3.24,.7],[2.4,.36],[0,.34]],44,ln),xt(9);for(let A=0;A<6;A++)t.da(c.clone().multiply(
W(($()-.5)*.3,.34+A*.42,($()-.5)*.3)),new Oe(2.05,2.05,.4,34).translate(0,.2,0),(C,U,V)=>Math.hypot(C,V)>2||U<.02?[.96,.78,.45]:[.8,.47,.17]);t.box(c.
clone().multiply(W(.2,2.86,.1,.5)),.9,.34,.9,F("#ffe680")),i.da(c.clone().multiply(W(0,2.84,0)),new Oe(1.5,1.62,.1,26),F("#8a3d0c")),i.tornio(h,[[0,0],
[1.85,0],[1.95,.3],[1.5,3.2],[1.15,4.3],[1.2,4.5],[0,4.5]],34,(A,C)=>C>3.55&&C<3.95?ln:F("#2b5db0"),{ao:.8}),i.tornio(h,[[1.2,4.5],[1,5],[.3,5.3],[.16,
5.5],[.3,5.8],[0,5.95]],26,F("#2b5db0")),i.da(h.clone().multiply(W(1.7,2.8,0)),new _t(1.2,.2,10,22,Math.PI*1.1).rotateZ(-Math.PI*.55),cf),i.da(h.clone().
multiply(W(-1.75,3.1,0,0,0,.85)),new Oe(.22,.5,2.2,14),F("#2b5db0")),i.cil(d,1.05,1.2,2.5,26,F("#ff9d1f")),m(d,[[1.12,0],[1.38,3.5]],p,{ombra:!1}).renderOrder=
5,t.cil(d.clone().multiply(W(.5,1,0,0,0,-.28)),.1,.1,4.2,8,F("#ff5a78")),t.cil(u,.95,1.35,1.3,20,F("#e86a7e")),t.da(u.clone().multiply(W(0,1.35,0)),sn(
1.55,1.05,1.55,22,14),(A,C,U)=>Math.sin(A*6+U*3)*Math.sin(U*7)>.8?[.12,.1,.3]:[.82,.52,.24]);let _=Tn(vh,0,vh.r/2.6),S=(A,C,U)=>i.da(A,sn(C,C*.96,C,22,
14),(V,H)=>U.map(G=>G*(.78+.3*(H/C*.5+.5))));i.tornio(_,[[0,0],[1.1,0],[1.2,.2],[1,.45],[1.9,.9],[2.6,1.9],[2.5,1.98],[1.8,1.05],[0,.7]],40,(A,C)=>C>1.55&&
C<1.75?ln:bh,{ao:.8});for(let[A,C,U,V,H]of[[-1.05,1.95,.5,1.02,ts],[1.1,1.95,.4,1.04,ts],[0,1.95,-1,1,ts],[.05,2.95,.1,1.04,ts],[-.2,1.7,1.55,.8,F("#8\
fce4a")],[1.65,2,-.95,.72,F("#ffd23f")]])S(_.clone().multiply(W(A,C,U)),V,H);for(let[A,C,U,V]of[[.35,4,.1,.5],[-1,3,.55,2.4]])t.da(_.clone().multiply(
W(A,C,U,V,0,-.35)),sn(.42,.05,.2,10,6),F("#3fa04c"));let T=new Ct,w=new Se;w.da(null,sn(.34,.26,.26,14,10),A=>Math.sin(A*19)>.1?[.09,.06,.05]:[1,.76,.12]);
let E=new ye(w.geo(),n.mat.opaco);E.castShadow=!0,T.add(E),n.ali=[1,-1].map(A=>{let C=new ye(new zt(.3,12).scale(1,.55,1),new We({color:"#ffffff",transparent:!0,
opacity:.6,side:bt,depthWrite:!1}));return C.position.set(-.02,.24,A*.18),T.add(C),C}),e.add(T),n.ape=T}function o_({W:n,S:e}){let t=new Re,i=new _e({
vertexColors:!0,roughness:.5}),{pezzi:r,orlo:a}=Q1();ra(n,r,_h,i,"#e3b06a");let o=["#d79a4e","#f0c98a","#b9702c"],s=[],l=[],c=yh,h=()=>$()*6.3;xt(61),
a.forEach((u,p)=>{if(p%2)return;let m=u.x+($()-.5)*.5,g=u.z+($()-.5)*.5;s.push({x:m,z:g,y:At(m,g)+.05,rx:$()*3,ry:h(),s:.55+$()*.8,c:o[$()*3|0]})});for(let u=0;u<
240;u++){let p=c.x0+1+$()*(c.x1-c.x0-2),m=c.z0+1+$()*(c.z1-c.z0-2);s.push({x:p,z:m,y:At(p,m)+.05,rx:$()*3,ry:h(),s:.5+$(),c:o[$()*3|0]})}rh(n,_h.briciola(),
i,s,!1);let d=wr.r/3.5;for(let u=0;u<40;u++){let p=$()*ua,m=Math.sqrt($())*2.7*d;l.push({x:wr.x+Math.cos(p)*m,z:wr.z+Math.sin(p)*m,y:2.47*d,rx:$()*.5,
ry:h(),c:sf[u%4],s:.95})}rh(n,_h.anello(),i,l),n.mobili={mirtillo:7,mandorla:ig};for(let u in n.mobili){let p=new on(_h[u](),i,n.mobili[u]);p.castShadow=
p.receiveShadow=!0,p.frustumCulled=!1;for(let m=0;m<p.count;m++)p.setMatrixAt(m,t.makeScale(0,0,0)),p.setColorAt(m,new be("#fff"));e.add(p),n.mobili[u]=
p}}var hf=new Re,s_=new pt,l_=new pt,c_=new It,sg=new L,h_=new L(1,1,1),u_=new be,d_={marmellata:["#b3122e",1.8],latte:["#fffdf6",1.2]},p_={marmellata:["\
#c4142f",16,3.6],latte:["#ffffff",14,3.4],zucchero:["#ffe9bd",10,2.6]},lg={sfondo:"#f3dfc4",strada:"#ecc9b5",nebbia:{colore:"#f6dcb8",gara:[70,190],pano:[
90,230]},cielo:["#e6ecff","#d08a66"],riflessi:{fondo:"#7d6656",luci:[[0,6,-9,14,7,.4,"#fff4dc",7],[-9,5,-3,.4,6,8,"#ffd9a8",3],[9,4,0,.4,5,10,"#9fd8e8",
1.6],[0,9,0,6,.4,3,"#ffffff",3],[0,-4,0,20,.4,20,"#c98a68",1]]},immagine:{soglia:[1.15,2.6],bagliore:[.16,.2],esposizione:.86,vignetta:.5,colore:1.16},
ombre:{lato:24,su:22,giu:22,lontano:140,pano:1.4},freccia:"#18b7a6",luci:[{cielo:.95,sole:3.6,colore:"#ffc79a",da:[-36,24,-30],ambiente:.24,alba:1},{cielo:.95,
sole:3.5,colore:"#ffdfb8",da:[-27,31,-30],ambiente:.25,alba:.35},{cielo:.98,sole:3.2,colore:"#ffefd6",da:[-14,38,-26],ambiente:.26,alba:0},{cielo:1,sole:3,
colore:"#fff6e6",da:[-3,42,-20],ambiente:.27,alba:0}],pano:{largo:{centro:[24.9,16],raggio:46,quota:36,angolo:.1,oscilla:.12,guarda:[24.4,0,14.6],campo:40}},
costruisci:og,tracce:{opaco:.34,colore:n=>{let e=d_[n.sup];e&&([n.tintaS,n.sporca]=e);let t=n.sporca||0;return n.sporca=Math.max(0,t-.05),t>0?n.tintaS:
n.deriva>.12&&n.speed>90?"#4a3430":null}},accendi(n,e){n.luci.cielo.color.set("#ffffff").lerp(u_.set("#ffb98a"),e.alba*.75).multiplyScalar(1.15-e.alba*
.3)},prepara(n){let[e]=n.W.matAuto;e.color.setScalar(.88),e.envMapIntensity=.55,e.roughness=.34,n.W.contorno.uniforms.s.value=.0021,n.W.contornoForte.
uniforms.s.value=.0034},nuova(n){n.W.panePrima=n.W.apertaPrima=void 0},anima(n,e,t,i,r){var g,f;for(let v of n.vapore){let x=(v.f+i*.11)%1,y=v.f*9;v.s.
position.set(v.x+Math.sin(y+x*4)*(.5+x*.9)*v.k,v.y+x*6.5*v.k,v.z+Math.cos(y*1.7+x*3)*.7*v.k),v.s.scale.setScalar((1.6+x*3.4)*v.k),v.s.material.opacity=
.26*Math.sin(Math.PI*x)}Y1(n,e,i,r);let{volo:a,altra:o,inizio:s,fine:l}=n.pane,c=e.mossa??0,h=ae(c),d=jn.h-.45;if(a.position.lerpVectors(s.p,l.p,h),a.
position.y+=Math.sin(Math.PI*c)*3.4,a.quaternion.slerpQuaternions(s.q,l.q,h),c>0&&c<1&&a.quaternion.multiply(l_.setFromAxisAngle(sg.set(1,0,0),-Math.PI*
2*ae(c))),o.position.y=d+(e.mossa==null?0:Math.max(0,Math.sin(Math.min(1,c*1.7)*Math.PI))*3),n.leva.position.y=e.mossa==null?1.6:ie(1.6,3.4,ae(c*6)),e.
mossa!=null&&n.panePrima===null&&r.schizzi(jn.x-1,jn.h+.4,jn.z,18,"#e8b063",3,6),n.panePrima=e.mossa,e.aperta&&n.apertaPrima===!1){r.schizzi(l.p.x,.3,
l.p.z,26,"#fff3df",6,3);for(let v=0;v<9;v++){let x=v*.7;r.nuvola(l.p.x+Math.cos(x),.15,l.p.z+Math.sin(x),Math.cos(x)*3,Math.sin(x)*3,.3,.7)}ah(n,l.p.x-
1,l.p.z)}n.apertaPrima=e.aperta,n.semafori.forEach((v,x)=>v.material.color.set(e.via==null?"#ffae2a":e.via===0?"#38e05c":e.via<=3-x?"#ff3a22":"#6d2a1c"));
let u={mirtillo:0,mandorla:0};for(let v of e.mobili){let x=n.mobili[v.tipo],y=u[v.tipo]++;if(y>=x.count)continue;if(v.attesa>0){x.setMatrixAt(y,hf.makeScale(
0,0,0));continue}let M=v.tipo==="mirtillo",b=M?1:.6;x.setMatrixAt(y,hf.compose(sg.set(v.x,(v.y??0)+(M?.3:.16),v.z),s_.setFromEuler(c_.set(v.gx*b,(v.giro||
0)+(v.gx+v.gz)*.2,v.gz*b)),h_.setScalar(M?1:1.12)))}for(let v in u){let x=n.mobili[v];for(let y=u[v];y<x.count;y++)x.setMatrixAt(y,hf.makeScale(0,0,0));
x.instanceMatrix.needsUpdate=!0,x.instanceColor&&(x.instanceColor.needsUpdate=!0)}for(let v of e.cars){let x=r.corpi[v.id];if(!x)continue;n.ombreVolo??
(n.ombreVolo=[]);let y=(g=n.ombreVolo)[f=v.id]??(g[f]=(()=>{let _=new ye(new $e(1,1).rotateX(-Math.PI/2),new We({map:n.sfVolo??(n.sfVolo=J1()),color:"\
#1a0804",transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3}));return _.renderOrder=3,n.S.add(_),_})()),M=v.c.onBridge?0:At(v.rx,v.rz),
b=v.rh-M;if(y.visible=!v.via&&!v.cade&&b>.25&&(v.aria||v.sh>.25),y.visible&&(y.position.set(v.rx,M+(oa(v.rx,v.rz)?.2:.06),v.rz),y.rotation.y=-v.ra,y.scale.
set(1.35+b*.16,1,.95+b*.14),y.material.opacity=ge(.86-b*.14,.42,.8)),v.capriola){let _=2*Math.PI*ae(ge((v.volo*v.durataVolo-.06)/(v.durataVolo-.15),0,
1)),S=.26;x.rotation.z+=_,x.position.y+=S*(1-Math.cos(_)),x.position.x+=Math.cos(v.ra)*Math.sin(_)*S,x.position.z+=Math.sin(v.ra)*Math.sin(_)*S}if(v.parte&&
(v.parte=!1,r.schizzi(v.rx,.4,v.rz,v.id===e.io?16:8,"#ffd98a",3.4,3.4)),v.atterra){r.schizzi(v.rx,v.rh+.1,v.rz,8,"#e9c79a",4,2);for(let _=0;_<5;_++)r.
nuvola(v.rx+Math.cos(_*1.26)*.3,v.rh+.04,v.rz+Math.sin(_*1.26)*.3,Math.cos(_*1.26)*1.6,Math.sin(_*1.26)*1.6,.16,.5)}if(t>0&&v.id===e.io&&v.lama&&oa(v.
rx,v.rz)&&Math.random()<.5&&r.schizzi(v.rx,.2,v.rz,1,"#d01a34",1.2,4.4),v.sup!==v.supPrima){v.supPrima=v.sup;let _=p_[v.sup];_&&r.schizzi(v.rx,v.rh+.15,
v.rz,_[1],_[0],_[2],_[2])}v.sup==="marmellata"&&t>0&&Math.random()<.3&&r.schizzi(v.rx,v.rh+.1,v.rz,1,"#c4142f",2,2.4)}let p=i*.9,m=n.ape;m.position.set(
qa.x+Math.cos(p)*2.6,4+Math.sin(i*2.3)*.5,qa.z+Math.sin(p)*2),m.rotation.set(0,-Math.atan2(Math.cos(p)*2,-Math.sin(p)*2.6),0),n.ali.forEach((v,x)=>v.rotation.
x=(x?1:-1)*(.5+.8*Math.sin(i*70)))}};var cg={T:lh,terreno:hl,scena:lg,stato:rg,telecamera:{gradi:48,distanza:26,campo:31},prova:{da:{x:405,y:1170,a:0},stato:{latte:{x:16,z:25.4,a:0,rx:2.2,
rz:1.2,i:4,eta:2.6,livello:.8,avviso:2},zucchero:{x:38,z:23,a:0,rx:1.6,rz:.8,i:5,eta:1.6,livello:.5,avviso:1.2},mobili:[],molla:0}}};var Ar=globalThis.TTRBoxTrack,kt=n=>n/45,ml=n=>({x:kt(n.x),z:kt(n.y)}),Ya=kt(94),uf=Sr(Ar.anchors.map(([n,e])=>[kt(n),kt(e),Ya])),{P:Ja,N:da}=uf,ug=n=>Ja[Math.
round(n*da)%da],f_=(n,e)=>{let t=1e9;for(let i of Ja)t=Math.min(t,(i.x-n)**2+(i.z-e)**2);return Math.sqrt(t)},qe={x0:kt(181),x1:kt(2419),z0:kt(146),z1:kt(
1454)},Fn=.95,Gn=.7,rr=2.4,Fi=4.6,li={x0:qe.x0-Fn-rr,x1:qe.x1+Fn+rr,z0:qe.z0-Fn-Fi,z1:qe.z1+Fn+rr},jt=Ar.pockets.map(n=>({id:n.id,ruolo:n.role,...ml(n),
r:kt(n.r),sx:Math.sign(kt(n.x)-(qe.x0+qe.x1)/2|0),sz:n.y>800?1:-1})),[Zn,,Cr]=jt,gi={z:qe.z0-Fn-1.55,mezza:.55,fondo:.27,da:Zn.x,a:Cr.x},ns=Ar.balls.filter(
n=>![9,10,11].includes(n.n)).map(n=>({...ml(n),r:kt(n.r),n:n.n})),Ka=Ar.cues.map(n=>({...ml(n),a:n.a,lungo:kt(n.len),grosso:kt(n.w)/2,fine:kt(n.w)*.21,
salto:n.jump})),Rr=Ar.rack.vertices.map(n=>ml(Ar.propWorld(Ar.rack,...n))),Th=kt(Ar.rack.w),$a=Ar.chalks.map(n=>({...ml(n),a:n.a,lato:kt(n.w)})),df=(n,e,t)=>{
let i=e-n.x,r=t-n.z,a=Math.cos(n.a),o=Math.sin(n.a);return{u:i*a+r*o,v:-i*o+r*a}},Sh=Math.SQRT1_2,hg=kt(48),Er={stecca:.7,tocco:1.25,cade:1.42,fine:1.5,
torna:2.35,n:15,biglia:{x:Zn.x-Sh*hg,z:Zn.z+Sh*hg},bianca:{x:kt(2050),z:kt(400)}};Er.arrivo={x:Er.biglia.x-Sh*kt(80),z:Er.biglia.z+Sh*kt(80)};var Yn={
x:20,z:kt(1160),r:.53,quante:12,spessa:.17,crolla:.6},Pr={dopo:3.4,lato:1,lanci:[{da:[55.6,8.5,31.6],v:[-3.7,2,-4.6]},{da:[56.4,9.2,30.4],v:[-3.9,2.2,
-5.6]}],fermi:[[49.6,23.6],[50.8,20.4]]};function Qa(n,e){let t=Ka[1],{u:i,v:r}=df(t,n,e),a=t.lungo/2-kt(175);return i<a||i>t.lungo/2||Math.abs(r)>.55?
0:2*ie(t.fine,t.grosso,(t.lungo/2-i)/t.lungo)*ae((.55-Math.abs(r))/.4)}for(let n of Ja)n.h=0;var gl=[1,-1].map(n=>Ja.map(e=>{let t=e.x+e.nx*Ya*n,i=e.z+
e.nz*Ya*n,r=t>qe.x0+.5&&t<qe.x1-.5&&i>qe.z0+.5&&i<qe.z1-.5&&f_(t,i)>Ya-.03;return{x:t,z:i,p:e,t:e.i/da,s:n,libero:r}})),dg=(n,e,t=0)=>n>qe.x0+t&&n<qe.
x1-t&&e>qe.z0+t&&e<qe.z1-t,wh=(n,e,t)=>jt.some(i=>Math.hypot(i.x-n,i.z-e)<i.r+t);var pf={x0:qe.x0-1.5,x1:qe.x1+1.5,z0:qe.z0-1.5,z1:qe.z1+1.5},m_=["#fbf4e2","#f0b81f","#2268d8","#e0342c","#7a45c4","#f07a1c","#1f9a4c","#97262f","#151\
51d","#f0b81f","#2268d8","#e0342c","#9a49c2","#f07a1c","#1f9a4c","#a3203a"],pg=()=>je(2048,1240,(n,e,t)=>{let i=pf,r=e/(i.x1-i.x0),a=t/(i.z1-i.z0),o=m=>(m-
i.x0)*r,s=m=>(m-i.z0)*a,l=6.2832;xt(5),n.fillStyle="#19745e",n.fillRect(0,0,e,t);for(let[m,g,f]of[[13,17.8,15],[28.9,17.8,16],[44.8,17.8,15]]){let v=n.
createRadialGradient(o(m),s(g),0,o(m),s(g),f*r);v.addColorStop(0,"rgba(120,235,190,.34)"),v.addColorStop(.5,"rgba(90,205,165,.2)"),v.addColorStop(1,"r\
gba(60,160,130,0)"),n.fillStyle=v,n.fillRect(0,0,e,t)}n.lineJoin=n.lineCap="round";for(let m=0;m<6;m++)n.strokeStyle="rgba(190,255,222,.042)",n.lineWidth=
(Ya*2+.3-m*.16)*r,n.beginPath(),Ja.forEach((g,f)=>f?n.lineTo(o(g.x),s(g.z)):n.moveTo(o(g.x),s(g.z))),n.closePath(),n.stroke();for(let m=0;m<900;m++){let g=$()*
e,f=$()*t,v=20+$()*90;n.strokeStyle=$()>.5?"rgba(255,255,255,.018)":"rgba(0,30,24,.03)",n.lineWidth=1+$()*3,n.beginPath(),n.moveTo(g,f),n.lineTo(g+v,f+
($()-.5)*5),n.stroke()}for(let m=0;m<26;m++){let g=$()*da|0,f=30+$()*70,v=($()-.5)*2.2,x=$()*6;n.strokeStyle=`rgba(6,40,34,${.05+$()*.06})`,n.lineWidth=
.1*r;for(let y of[-.2,.2]){n.beginPath();let M=!1;for(let b=0;b<f;b++){let _=Ja[(g+b)%da],S=v+y+Math.sin(b/f*3+x)*.5;if(Math.abs(_.k)>.3){M=!1;continue}
n[M?"lineTo":"moveTo"](o(_.x+_.nx*S),s(_.z+_.nz*S)),M=!0}n.stroke()}}let c=(m,g,f,v)=>{let x=n.createRadialGradient(o(m),s(g),0,o(m),s(g),f*r);x.addColorStop(
0,v[0]),x.addColorStop(1,v[1]),n.fillStyle=x,n.fillRect(o(m)-f*r,s(g)-f*r,f*r*2,f*r*2)};for(let m of $a)for(let g=0;g<5;g++)c(m.x+($()-.5)*2.6,m.z+($()-
.5)*2.6,.6+$()*.9,["rgba(150,205,255,.16)","rgba(150,205,255,0)"]);for(let[m,g,f,v]of[[qe.x0,0,1,0],[qe.x1,0,-1,0],[0,qe.z0,0,1],[0,qe.z1,0,-1]]){let y=n.
createLinearGradient(o(m),s(g),o(m+f*1.5),s(g+v*1.5));y.addColorStop(0,"rgba(0,26,24,.62)"),y.addColorStop(.35,"rgba(0,26,24,.26)"),y.addColorStop(1,"\
rgba(0,26,24,0)"),n.fillStyle=y,f?n.fillRect(o(Math.min(m,m+f*1.5)),0,1.5*r,t):n.fillRect(0,s(Math.min(g,g+v*1.5)),e,1.5*a)}for(let m of ns)c(m.x,m.z+
.08,m.r*1.25,["rgba(0,24,22,.75)","rgba(0,24,22,0)"]);let h=(m,g,f)=>{for(let v=0;v<6;v++)n.strokeStyle="rgba(0,24,22,.13)",n.lineWidth=(f+.5-v*.09)*r,
n.beginPath(),n.moveTo(o(m.x),s(m.z)),n.lineTo(o(g.x),s(g.z)),n.stroke()};Rr.forEach((m,g)=>h(m,Rr[(g+1)%3],Th));for(let m of Ka){let g=Math.cos(m.a)*
m.lungo/2,f=Math.sin(m.a)*m.lungo/2;h({x:m.x-g,z:m.z-f},{x:m.x+g,z:m.z+f},m.grosso)}for(let m of $a){n.save(),n.translate(o(m.x),s(m.z)),n.rotate(m.a);
for(let g=0;g<6;g++){let f=(m.lato+.6-g*.1)*r;n.fillStyle="rgba(0,24,22,.13)",n.fillRect(-f/2,-f/2,f,f)}n.restore()}for(let m of gl){let g=m.findIndex(
v=>!v.libero);g=Math.max(0,g);let f=m.map((v,x)=>m[(x+g)%da]);for(let[v,x]of[[.15,"rgba(214,255,226,.2)"],[.085,"rgba(244,255,236,.86)"]]){n.strokeStyle=
x,n.lineWidth=v*r,n.lineCap="butt",n.setLineDash([.52*r,.42*r]);let y=!1;n.beginPath();for(let M of f){if(!M.libero){y=!1;continue}n[y?"lineTo":"moveT\
o"](o(M.x),s(M.z)),y=!0}n.stroke()}}n.setLineDash([]);for(let m=0;m<2600;m++){let g=gl[m%2],f=g[$()*da|0];f.libero&&(n.fillStyle=$()>.45?"rgba(33,120,\
98,.5)":"rgba(235,255,235,.3)",n.beginPath(),n.arc(o(f.x)+($()-.5)*7,s(f.z)+($()-.5)*7,.5+$()*1.5,0,l),n.fill())}let d=ug(0),u=10,p=Ya*2/u;n.save(),n.
translate(o(d.x),s(d.z)),n.rotate(d.a);for(let m=0;m<3;m++)for(let g=0;g<u;g++)n.fillStyle=(m+g)%2?"rgba(12,44,40,.9)":"rgba(250,247,226,.94)",n.fillRect(
(m-1.5)*p*r,(g-u/2)*p*r,p*r+.5,p*r+.5);n.restore();for(let m of jt)c(m.x,m.z,2.1,["rgba(0,18,18,.55)","rgba(0,18,18,0)"])}),fg=()=>je(256,256,n=>{xt(19);
let e=n.createImageData(256,256);for(let t=0;t<65536;t++){let i=t%256,r=t>>8,a=128+((i+r)%4?0:30)-((i-r+512)%6?0:26)+($()+$()-1)*70;e.data.set([a,a,a,
255],t*4)}n.putImageData(e,0,0)},{rep:!0,srgb:!1}),mg=()=>je(1024,256,n=>{xt(33);let e=n.createLinearGradient(0,0,0,256);e.addColorStop(0,"#8a3a1e"),e.
addColorStop(.5,"#6c2712"),e.addColorStop(1,"#84361b"),n.fillStyle=e,n.fillRect(0,0,1024,256);for(let t=0;t<150;t++){let i=$()*256,r=.8+$()*7,a=$()*6,
o=4+$()*12;n.fillStyle=$()>.42?`rgba(44,10,6,${.05+$()*.11})`:`rgba(255,160,92,${.03+$()*.055})`,n.beginPath();for(let s=0;s<=1024;s+=32)n.lineTo(s,i+
Math.sin(s/1024*6.2832+a)*o);for(let s=1024;s>=0;s-=32)n.lineTo(s,i+r+Math.sin(s/1024*6.2832+a)*o);n.fill()}},{rep:!0}),gg=()=>je(1024,1024,n=>{for(let e=0;e<
16;e++){let t=e%4*256,i=(e>>2)*256,r=m_[e];if(n.save(),n.beginPath(),n.rect(t,i,256,256),n.clip(),n.fillStyle=e>8?"#fbf4e2":r,n.fillRect(t,i,256,256),
e>8&&(n.fillStyle=r,n.fillRect(t,i+72,256,112)),e)for(let a of[64,192])n.save(),n.translate(t+a,i+128),n.scale(1,2),n.fillStyle="#fbf4e2",n.beginPath(),
n.arc(0,0,21,0,6.3),n.fill(),n.fillStyle="#14141c",n.font="900 "+(e>9?23:28)+'px "Arial Black",system-ui,sans-serif',n.textAlign="center",n.textBaseline=
"middle",n.fillText(e,0,1),(e===6||e===9)&&n.fillRect(-7,11,14,2.4),n.restore();else for(let a of[64,192])n.fillStyle="#d8392f",n.beginPath(),n.ellipse(
t+a,i+128,5,10,0,0,6.3),n.fill();n.restore()}}),vg=()=>je(256,256,n=>{n.fillStyle="#3a1c3e",n.fillRect(0,0,256,256);for(let[e,t]of[[0,0],[128,128],[256,
0],[0,256],[256,256]])for(let[i,r]of[[118,"#472549"],[86,"#56294d"],[54,"#7a3a4a"],[24,"#c07a3c"]])n.fillStyle=r,n.beginPath(),n.moveTo(e,t-i),n.lineTo(
e+i,t),n.lineTo(e,t+i),n.lineTo(e-i,t),n.fill();xt(8);for(let e=0;e<5e3;e++)n.fillStyle=$()>.5?"rgba(255,255,255,.035)":"rgba(0,0,0,.09)",n.fillRect($()*
256,$()*256,2,2)},{rep:!0}),xg=()=>je(256,8,n=>{let e=n.createLinearGradient(0,0,256,0);e.addColorStop(0,"rgba(255,255,255,0)"),e.addColorStop(.06,"rg\
ba(255,255,255,.9)"),e.addColorStop(.3,"rgba(255,255,255,.4)"),e.addColorStop(.7,"rgba(255,255,255,.07)"),e.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=
e,n.fillRect(0,0,256,8)},{rep:!0,srgb:!1});var kn=F("#d9a441"),Kt=40/45,Ir=new L,vf=new pt,g_=-.84,mf=Math.PI*2;function xf(n,e,t,i,r){let a=h=>ie(i,r,h),o=t,s=[[0,.7],[.004,1],[.03,1.02],[.27,
1.02],[.275,1.05],[.3,1.05],[.305,1],[.955,1],[.956,1.04],[.985,1.02],[.986,.98],[.997,.9],[1,.4]],l=[];for(let h=0;h<s.length-1;h++)if(l.push(s[h]),s[h+
1][0]-s[h][0]>.1)for(let d=1;d<6;d++)l.push([ie(s[h][0],s[h+1][0],d/6),s[h][1]]);l.push(s.at(-1));let c=new Jt(l.map(([h,d])=>new se(Math.max(.001,a(h)*
d),h*o)),20).rotateZ(-Math.PI/2).translate(-o/2,0,0);n.da(e,c,(h,d,u)=>{let p=h/o+.5,m=Math.atan2(u,d),g=.94+.1*Math.sin(p*60+m*2)*Math.sin(p*19);return p<
.03?[.05,.045,.06]:p<.272?Math.sin(p*o*34)>0?[.16,.07,.1]:[.09,.04,.07]:p<.303?kn:p<.42&&Math.abs(Math.sin(m*2+.6))>(p-.3)*7.4?[.24,.06,.035]:p<.955?[
.93*g,.66*g,.34*g]:p<.986?[1,.97,.88]:[.13,.38,.74]})}var Ah=Math.PI/2,vl=[[-1,-1],[1,1],[-1,1],[1,-1]],v_=[[0,0,[[0,0]]],[0,-Ah,vl.slice(0,2)],[-Ah,0,
[...vl.slice(0,2),[0,0]]],[Ah,0,vl],[0,Ah,[...vl,[0,0]]],[Math.PI,0,[...vl,[-1,0],[1,0]]]];function x_(n,e,t){let i=new Se,r=new ft(n,n,n,8,8,8),a=r.attributes.
position,o=n/2,s=n*.16,l=new L;for(let c=0;c<a.count;c++)Ir.fromBufferAttribute(a,c),l.copy(Ir).clampScalar(s-o,o-s),Ir.sub(l).normalize().multiplyScalar(
s).add(l),a.setXYZ(c,Ir.x,Ir.y,Ir.z);r.computeVertexNormals(),i.da(null,r,F(e),{ao:.9,su:1.05});for(let[c,h,d]of v_)for(let[u,p]of d)i.da(new Re().makeRotationFromEuler(
new It(c,0,h)).multiply(W(u*n*.23,o+.004,p*n*.23)),new zt(n*.085,14).rotateX(-Math.PI/2),F(t));return i.geo()}function Mg(n,e=30){let t=new gt(Kt,e,Math.
round(e*.66)),i=t.attributes.uv;for(let r=0;r<i.count;r++)i.setXY(r,(n%4+.004+i.getX(r)*.992)/4,1-((n>>2)+1-(.008+i.getY(r)*.984))/4);return t}var gf=n=>vf.
setFromEuler(new It(g_+Math.sin(n*7)*.16,Math.sin(n*5)*.4,Math.sin(n*3)*.3,"YXZ"));function y_(n){let e=[],t=[],i=[],r=[];for(let[o,s]of n){let l=e.length/
3,c=o.clone().applyMatrix4(s);e.push(...c.attributes.position.array),t.push(...c.attributes.normal.array),i.push(...c.attributes.uv.array);for(let h of c.
index.array)r.push(h+l)}let a=new Le;return a.setAttribute("position",new ve(e,3)),a.setAttribute("normal",new ve(t,3)),a.setAttribute("uv",new ve(i,2)),
a.setIndex(r),a}var M_=()=>{let n=new Wt([[-.3,.62],[.02,.62],[.44,0],[.02,-.62],[-.3,-.62],[.12,0]].map(e=>new se(...e)));return new Ii(n).rotateX(-Math.
PI/2)},__=(n,e)=>{let t=new Se,i=F(n),r=F(e),a=28,o=Yn.spessa/2,s=Yn.r,l=(c,h,d)=>[Math.cos(h/a*mf)*c,d,Math.sin(h/a*mf)*c];for(let c=0;c<a;c++){let h=c%
4<2?i:r;t.quad(l(s,c+1,-o),l(s,c,-o),l(s,c,o),l(s,c+1,o),h.map(d=>d*.82),h);for(let[d,u,p]of[[1,.68,h],[.68,.55,r],[.55,0,i]])t.quad(l(d*s,c+1,o),l(d*
s,c,o),l(u*s,c,o),l(u*s,c+1,o),p),t.quad(l(d*s,c,-o),l(d*s,c+1,-o),l(u*s,c+1,-o),l(u*s,c,-o),p)}return t.geo()};function _g(n){let{S:e}=n,t=new _e({map:gg(),
roughness:.1,metalness:.02,envMapIntensity:.75}),i=new Re,r=new L(1,1,1);n.metti(y_(ns.map(f=>[Mg(f.n,34),i.compose(Ir.set(f.x,Kt,f.z),gf(f.n),r).clone()])),
t);let a=new We({map:n.sfTondo,color:"#00201c",transparent:!0,opacity:.75,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),o=new $e(Kt*2.9,Kt*2.9).
rotateX(-Math.PI/2),s=f=>{let v=new ye(Mg(f),t),x=new ye(o,a);return v.castShadow=v.receiveShadow=!0,x.renderOrder=1,e.add(v,x),v.quaternion.copy(gf(f)),
v.visible=x.visible=!1,{m:v,o:x,n:f,x:null,z:null}},l=new Se;xf(l,W(-8.5,0,0),17,.37,.15);let c=new ye(l.geo(),n.mat.lucido);c.castShadow=!0,c.visible=
!1,c.rotation.order="YXZ",e.add(c);let h=(f,v,x,y,M,b)=>b.map(_=>{let S=new ye(M_(),new We({color:M,transparent:!0,opacity:.3,depthWrite:!1,polygonOffset:!0,
polygonOffsetFactor:-2}));return S.position.set(f.x+v*_,.03,f.z+x*_),S.rotation.y=-y,S.renderOrder=2,e.add(S),S}),d=Math.SQRT1_2,u=[.497,.868],p=new _e(
{vertexColors:!0,roughness:.66}),m=[["#d92b2b","#fff7ea"],["#2a63d6","#fff7ea"],["#fff7ea","#d92b2b"]].map(f=>{let v=new on(__(...f),p,Math.ceil(Yn.quante/
3));return v.castShadow=v.receiveShadow=!0,v.frustumCulled=!1,e.add(v),v}),g=[["#d3241c","#fff7ea"],["#fbf1da","#171320"]].map(f=>{let v=new ye(x_(Pr.
lato,...f),n.mat.lucido);return v.castShadow=v.receiveShadow=!0,v.visible=!1,e.add(v),v});n.mosse={fiches:m,dadi:g,biglie:new Map,nuova:s,stecca:c,porta:s(
Er.n),bianca:s(0),chiama:s(0),tiro:null,oro:h(Zn,-d,d,-Math.PI/4,"#ffd257",[2.45,1.72]),azzurro:h(Cr,...u,Math.atan2(u[1],u[0]),"#5fe0ff",[1.72,2.45])}}
function zr(n,e,t,i,r=1,a=1){let{m:o,o:s}=n;if(n.x!=null&&a){let l=e-n.x,c=i-n.z,h=Math.hypot(l,c);h>1e-5&&h<2&&o.quaternion.premultiply(vf.setFromAxisAngle(
Ir.set(c/h,0,-l/h),h/Kt*a))}n.x=e,n.z=i,o.visible=r>.01,o.position.set(e,t,i),o.scale.setScalar(Math.max(.001,r)),s.visible=o.visible&&t>.3&&t<Kt+2.5,
s.position.set(e,.016,i),s.scale.setScalar(r*(1+(t-Kt)*.12))}var xl=n=>{n.m.visible=n.o.visible=!1,n.x=null};function ff(n,e,t,i,r,a,o,s){if(n.visible=
o>-s&&o<.7,!n.visible)return;let l=o<0?8*(1-ae((o+s)/Math.min(.38,s*.55))):9*ae((o-.14)/.5),c=o<-.2?.55-.3*Math.cos((o+.2)*mf/.46)+.3:o<0?1.15*(1-((o+
.2)/.2)**3):-.55*ae(o/.1),h=Kt+c;n.rotation.set(0,-r,-a),n.position.set(e-Math.cos(r)*Math.cos(a)*h,t+Math.sin(a)*h+l,i-Math.sin(r)*Math.cos(a)*h)}function bg(n,e,t,i,r){
let a=n.mosse,{stecca:o}=a;o.visible=!1,E_(n,e,r),a.dadi.forEach((x,y)=>{let M=e.dadi?.[y];x.visible=!!M&&M.fase!=="mano"&&M.fase!=="via",x.visible&&(x.
position.set(M.x,M.y,M.z),x.quaternion.set(...M.q))});for(let x of e.biglie){let y=a.biglie.get(x.n);y||a.biglie.set(x.n,y=a.nuova(x.n)),x.via?xl(y):zr(
y,x.x,Kt+x.y,x.z)}let s=e.tiro;s?a.tiro={...s,via:0}:a.tiro&&(a.tiro.via+=t,a.tiro.via>.45&&(a.tiro=null));let l=a.tiro;if(l){let x=Math.cos(l.a),y=Math.
sin(l.a),M=l.colpita?1.78+.27*ae(l.eta/.3):ie(4.78,1.78,ge((l.eta-1.25)/.55,0,1)),b=l.colpita?1:ge(l.eta/.28,0,1),_=l.colpita?ge((l.eta-.16)/.4,0,1):ge(
l.via/.3,0,1),S=Kt+3*(1-b*(2-b))+1.5*Math.sin(_*1.6);_>=1?xl(a.chiama):zr(a.chiama,l.x-x*M,S,l.z-y*M,(.3+.7*b)*(1-_*_)),!l.colpita&&_===0?ff(o,l.x-x*4.78,
Kt,l.z-y*4.78,l.a,.15,l.eta-1.25,1.25):l.colpita&&ff(o,l.x-x*4.78,Kt,l.z-y*4.78,l.a,.15,l.eta+.55,1.25),l.colpita&&!l.botto&&(l.botto=!0,r.schizzi(l.x-
x*.9,Kt,l.z-y*.9,8,"#dff3ff",2.4,2)),s&&(s.botto=l.botto)}else xl(a.chiama);let c=Er,h=e.colpo,d=c.biglia,u=c.bianca,p=c.arrivo,m=Math.atan2(p.z-u.z,p.
x-u.x);if(h==null)zr(a.bianca,u.x,Kt,u.z),zr(a.porta,d.x,Kt,d.z);else{if(ff(o,u.x,Kt,u.z,m,.5,h-c.stecca,c.stecca),h<c.stecca||h>c.torna)zr(a.bianca,u.
x,Kt,u.z);else if(h<c.tocco){let x=(h-c.stecca)/(c.tocco-c.stecca);zr(a.bianca,ie(u.x,p.x,x),Kt+7.6*x*(1-x),ie(u.z,p.z,x),1,1.4)}else{let x=(h-c.tocco)/
(c.torna-c.tocco),y=1-(1-x)**1.7,M=x<.62?5.4*(x/.62)*(1-x/.62):1.6*((x-.62)/.38)*(1-(x-.62)/.38);zr(a.bianca,ie(p.x,u.x,y),Kt+M,ie(p.z,u.z,y),1,1.3)}if(h<
c.tocco)zr(a.porta,d.x,Kt,d.z);else if(h<c.cade+.5){let x=ge((h-c.tocco)/(c.cade-c.tocco),0,1),y=Math.max(0,h-c.cade+.06);zr(a.porta,ie(d.x,Zn.x,x),Kt-
.5*x*x-13*y*y,ie(d.z,Zn.z,x))}else xl(a.porta);if(h>=c.tocco&&!(a.fatto>=1)&&(a.fatto=1,r.schizzi((d.x+p.x)/2,Kt,(d.z+p.z)/2,14,"#e8f6ff",3,3)),h>=c.cade&&
!(a.fatto>=2)){a.fatto=2,r.schizzi(Zn.x,.3,Zn.z,26,"#ffd257",3.4,5,1.4);for(let x=0;x<8;x++)r.nuvola(Zn.x+Math.cos(x*.8),.1,Zn.z+Math.sin(x*.8),Math.cos(
x*.8)*2,Math.sin(x*.8)*2,.2,.6)}}let g=e.aperta?1:0;a.acceso=ie(a.acceso??g,g,1-Math.exp(-t*5));let f=a.acceso,v=x=>.62+.38*Math.sin(i*5-x*1.3);a.oro.
forEach((x,y)=>{x.material.opacity=ie(.26,.95,f)*ie(1,v(y),f)}),a.azzurro.forEach((x,y)=>{x.material.opacity=ie(.26,.9,f)*ie(1,v(y),f)}),n.anelli.A.emissiveIntensity=
ie(.12,1.15+.35*Math.sin(i*5),f),n.anelli.C.emissiveIntensity=ie(.12,1.05+.3*Math.sin(i*5-2),f),n.scia.opacity=.75*f,n.scia.map.offset.x=i*1.1%1}var b_=new Re,
S_=new pt,T_=new L(1,1,1),w_=new L(0,1,0),A_=new L;function E_(n,e,t){let i=n.mosse.fiches;for(let r of e.fiches)i[r.i%3].setMatrixAt(r.i/3|0,b_.compose(
Ir.set(r.x,r.y,r.z),vf.setFromAxisAngle(A_.set(Math.cos(r.asse),0,Math.sin(r.asse)),r.tilt).multiply(S_.setFromAxisAngle(w_,r.giro)),T_));for(let r of i)
r.visible=e.fiches.length>0,r.instanceMatrix.needsUpdate=!0;e.crollo>=Yn.crolla&&!n.mosse.crollata&&(n.mosse.crollata=!0,t.schizzi(Yn.x,1,Yn.z,14,"#ff\
f7ea",3,3))}function Sg(n){let e=n.mosse;e.tiro=null,e.fatto=0,e.acceso=null,e.crollata=!1;for(let t of[...e.biglie.values(),e.porta,e.bianca,e.chiama])
xl(t),t.m.quaternion.copy(gf(t.n))}var R_=globalThis.TTRBoxTrack,P_=["#e8b23a","#d8453c","#3d8fd1","#e9e4d8"],z_=[...R_.balls.filter(n=>[9,10,11].includes(n.n)).map(n=>({x:n.x/45,z:n.y/
45})),Er.biglia,Er.bianca],I_=(n,e)=>!dg(n,e,.4)||wh(n,e,.75)||[...ns,...z_].some(t=>Math.hypot(t.x-n,t.z-e)<1.35)||$a.some(t=>Math.hypot(t.x-n,t.z-e)<
t.lato*.72+.35)||Ka.some(t=>{let{u:i,v:r}=df(t,n,e);return Math.abs(r)<.8&&Math.abs(i)<t.lungo/2+.5})||Rr.some((t,i)=>{let r=Rr[(i+1)%3],a=r.x-t.x,o=r.
z-t.z,s=Math.max(0,Math.min(1,((n-t.x)*a+(e-t.z)*o)/(a*a+o*o)));return Math.hypot(t.x+a*s-n,t.z+o*s-e)<.75}),Tg=["tappo","nocciolina","tappo","dado"];
function wg(){let n=tr(23),e=0,t=ca(gl.flatMap(i=>i.filter(r=>r.libero)),(i,r)=>{if(I_(i.x,i.z))return null;let a=n(),o=n(),s=Math.abs(i.p.k)>.14,l=r%
5===3,c=l?Tg[e++%Tg.length]:s?r%2?"rossa":"bianca":r%2?"blu":"bianca",h={tipo:c,fiche:!l,porta:!1,ry:a*6.3,s:1+o*.06,alza:0};return c==="tappo"?Object.
assign(h,{c:P_[e%4],rx:o*.12-.06}):c==="nocciolina"?Object.assign(h,{alza:.12,k:.9+o*.2}):c==="dado"&&Object.assign(h,{alza:.14,c:e%8?"#fff6ea":"#ff56\
48"}),h});for(let i of t)i.y=i.alza;return{pezzi:t}}var rs=Math.PI*2,Ag=F("#4a2016"),Eh=F("#fbf1da"),e5=F("#141018"),t5=F("#b9c0cc"),Eg=F("#2aa07c"),yf=-22,_f=(n,e,t,i=12,r=8)=>new gt(1,i,r).scale(n,e,t),
Cg=n=>[n,n,n],Mf=(n,e)=>()=>{let t=new Se,i=F(n),r=F(e),a=24,o=.1,s=(l,c,h)=>[Math.cos(c/a*rs)*l,h,Math.sin(c/a*rs)*l];for(let l=0;l<a;l++){let c=l%4<
2?i:r;t.quad(s(.31,l+1,0),s(.31,l,0),s(.3,l,o),s(.3,l+1,o),c.map(h=>h*.7),c);for(let[h,d,u]of[[.3,.205,c],[.205,.165,r],[.165,0,i]])t.quad(s(h,l+1,o),
s(h,l,o),s(d,l,o),s(d,l+1,o),u)}return t.geo()},L_={rossa:Mf("#d92b2b","#fff7ea"),bianca:Mf("#fff7ea","#d92b2b"),blu:Mf("#2a63d6","#fff7ea"),tappo:()=>{
let n=new Se,e=42,t=new Oe(.25,.32,.14,e,1,!0).translate(0,.07,0),i=t.attributes.position;for(let r=0;r<i.count;r++)if(i.getY(r)<.05){let a=r%2?.9:1.05;
i.setX(r,i.getX(r)*a),i.setZ(r,i.getZ(r)*a)}return t.computeVertexNormals(),n.da(null,t,[1,1,1],{ao:.7}),n.da(null,new gt(.7,e,4,0,rs,0,.366).translate(
0,-.513,0),(r,a,o)=>Math.hypot(r,o)>.15&&Math.hypot(r,o)<.185?Cg(1.5):Cg(1)),n.geo()},nocciolina:()=>{let n=new Se,e=(t,i,r)=>{let a=.8+.3*Math.abs(Math.
sin(t*22)*Math.sin(r*24+1));return[.86*a,.62*a,.34*a]};for(let[t,i]of[[-.13,.15],[.14,.135]])n.da(W(t,i-.13,0),_f(i*1.15,i,i,12,9),e);return n.da(null,
_f(.13,.1,.1),e),n.geo()},dado:()=>{let n=new Se,e=.14,t=[.13,.05,.04];n.da(null,new ft(.28,.28,.28),[1,1,1],{ao:.82});let i=(r,a)=>{for(let[o,s]of a)
n.da(r.clone().multiply(W(o*.08,e+.002,s*.08)),new zt(.032,8).rotateX(-Math.PI/2),t)};return i(W(),[[-1,-1],[1,1],[0,0],[-1,1],[1,-1]]),i(W(0,0,0,0,Math.
PI/2),[[-1,-1],[1,1],[0,0]]),i(W(0,0,0,0,-Math.PI/2),[[-1,1],[1,-1],[1,1],[-1,-1]]),i(W(0,0,0,0,0,Math.PI/2),[[-1,1],[1,-1]]),i(W(0,0,0,0,0,-Math.PI/2),
[[0,0]]),n.geo()}};function Rg(n){n.mat.cromo.envMapIntensity=1,n.mat.cromo.roughness=.24;let e={W:n,S:n.S,FO:n.FO,FL:n.FL,FC:n.FC,FN:n.FN,metti:n.metti};
O_(e),D_(e),B_(e),F_(e),G_(e),k_(e),V_(e),_g(n),ra(n,wg().pezzi,L_,new _e({vertexColors:!0,roughness:.42}),"#f4e3b8")}function O_({W:n,metti:e}){let t=pf,
i=new Wt([[t.x0,t.z0],[t.x1,t.z0],[t.x1,t.z1],[t.x0,t.z1]].map(([c,h])=>new se(c,-h)));for(let c of jt){let h=new _r;h.absarc(c.x,-c.z,c.r+.02,0,rs,!0),
i.holes.push(h)}let r=new Ii(i,40).rotateX(-Math.PI/2),a=r.attributes.position,o=r.attributes.uv;for(let c=0;c<a.count;c++)o.setXY(c,(a.getX(c)-t.x0)/
(t.x1-t.x0),1-(a.getZ(c)-t.z0)/(t.z1-t.z0));let s=new _e({map:pg(),roughness:.94}),l={trama:{value:fg()}};s.onBeforeCompile=c=>{Object.assign(c.uniforms,
l),c.vertexShader=`varying vec2 vXZ;
`+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vXZ=position.xz;`),c.fragmentShader=`varying vec2 vXZ;uniform sampler2D trama;
`+c.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
  {float a=texture2D(trama,vXZ*.62).r,b=texture2D(trama,vXZ*.11).g;diffuseColor.rgb*=.80+.26*a+.14*b;}`)},e(r,s,{ombra:!1})}var N_=[[jt[2].x,jt[1].x,(n,e)=>[
n,qe.z0-e],Fi],[jt[1].x,jt[0].x,(n,e)=>[n,qe.z0-e],Fi],[jt[3].x,jt[4].x,(n,e)=>[n,qe.z1+e],rr],[jt[4].x,jt[5].x,(n,e)=>[n,qe.z1+e],rr],[jt[2].z,jt[3].
z,(n,e)=>[qe.x0-e,n],rr],[jt[0].z,jt[5].z,(n,e)=>[qe.x1+e,n],rr]],is=1.75,eo=2.3;function D_({W:n,FO:e,FL:t,FC:i,metti:r}){let a=[],o=[],s=[],l=[],c=(v,x,y,M)=>{
let b=0;for(let _=1;_<v.length;_++){let[S,T,w]=v[_-1],[E,A,C]=v[_],U=Math.hypot(E-S,A-T),V=(k,I,X)=>{let[J,he]=M(k,I);return[J,X,he]},H=V(x,S,T),G=V(y,
S,T),q=V(y,E,A),N=V(x,E,A),Z=[G[0]-H[0],0,G[2]-H[2]],ee=[N[0]-H[0],N[1]-H[1],N[2]-H[2]],Q=[Z[1]*ee[2]-Z[2]*ee[1],Z[2]*ee[0]-Z[0]*ee[2],Z[0]*ee[1]-Z[1]*
ee[0]],j=Math.hypot(...Q);Q=Q.map(k=>k/j);let ne=M(0,1),fe=M(0,0),le=ne[0]-fe[0],R=ne[1]-fe[1],P=-(A-T)/U,z=(E-S)/U,O=Q[0]*le*P+Q[1]*z+Q[2]*R*P>0,D=[[
H,x,b,w],[G,y,b,w],[q,y,b+U,C],[N,x,b+U,C]];for(let k of O?[0,1,2,0,2,3]:[0,2,1,0,3,2]){let[I,X,J,he]=D[k];a.push(...I),o.push(...O?Q:Q.map(Y=>-Y)),s.
push(X/9,J/2.6),l.push(he,he,he)}b+=U}},h=Fn,d=Gn,u=v=>[[h,.3,.5],[h,d-.1,.9],[h+.08,d,1],[h+v-.1,d,1],[h+v,d-.1,.95],[h+v,-.5,.6],[h+v-.5,-2.8,.22]],
p=qe.z0-gi.z,m=gi.mezza,g=[[h,.3,.5],[h,d-.1,.9],[h+.08,d,1],[p-m-.05,d,1],[p-m,d-.05,.8],[p-m,gi.fondo,.3],[p+m,gi.fondo,.42],[p+m,d-.05,.8],[p+m+.05,
d,1],[h+Fi-.1,d,1],[h+Fi,d-.1,.95],[h+Fi,-2.8,.3]];N_.forEach(([v,x,y,M],b)=>{let _=b<4,S=v+(_&&b%2?is:eo)-.1,T=x-(_&&b%2===0?is:eo)+.1;c(M===Fi?g:u(M),
S,T,y),U_(e,y,v+(_&&b%2?1.22:1.28),x-(_&&b%2===0?1.22:1.28));let w=(A,C,U,V,H)=>{let[G,q]=y(A,C);t.box(W(G,U,q,b>3?Math.PI/2:0),V,.02,H,kn,{y0:0})};w(
(S+T)/2,h+.13,d,T-S,.05),M!==Fi&&w((S+T)/2,h+M-.2,d,T-S,.05);let E=_?[1,2,3].map(A=>200/45+(A+(b%2?4:0))*275/45):[1,2,3].map(A=>(145+A*325)/45);for(let A of E){
let[C,U]=y(A,M===Fi?h+.52:h+M*.52),V=b>3?Math.PI/2:0;t.poli(W(C,d+.012,U,V),[[-.34,0,0],[0,0,.24],[.34,0,0],[0,0,-.24]],kn),t.poli(W(C,d+.02,U,V),[[-.26,
0,0],[0,0,.175],[.26,0,0],[0,0,-.175]],Eh)}});let f=new Le;for(let[v,x,y]of[["position",a,3],["normal",o,3],["uv",s,2],["color",l,3]])f.setAttribute(v,
new ve(x,y));n.legno=new _e({map:mg(),vertexColors:!0,roughness:.56,metalness:.02,envMapIntensity:.75}),r(f,n.legno)}function U_(n,e,t,i){let r=[[.32,
0,.5],[0,.25,.8],[0,.38,1.25],[.14,.45,1.3],[Fn,.6,1]],a=(l,[c,h])=>{let d=l===t?1:-1,[u,p]=e(l-d*.3*c/Fn,c);return[u,h,p]},o=l=>Eg.map(c=>c*l[2]),s=e(
0,1)[1]<e(0,0)[1]||e(0,1)[0]>e(0,0)[0]==e(1,0)[1]>e(0,0)[1];for(let l=1;l<r.length;l++){let c=r[l-1],h=r[l],d=[a(t,c),a(i,c),a(i,h),a(t,h)],u=[o(c),o(
c),o(h),o(h)];for(let p of s?[[0,1,2],[0,2,3]]:[[1,0,3],[1,3,2]])n.tri(...p.map(m=>d[m]),...p.map(m=>u[m]))}for(let l of[t,i]){let c=[...r.map(d=>a(l,
d)),a(l,[Fn,0])],h=l===t===s;for(let d=1;d<c.length-1;d++){let u=h?[c[0],c[d],c[d+1]]:[c[0],c[d+1],c[d]];n.tri(...u,Eg.map(p=>p*.62))}}}function B_({W:n,
S:e,FO:t,FL:i,FC:r,metti:a}){let l=(d,u)=>{let p=1.02+d,m=Fn+d,g=Math.sqrt(p*p-m*m),f=Math.atan2(m,-g),v=u?Math.atan2(m,g):Math.atan2(-g,m);return Array.
from({length:15},(x,y)=>{let M=ie(f,v,y/14);return[Math.cos(M)*p,Math.sin(M)*p]})},c=(d,u,p)=>{let m=eo-d,g=Fn+d,f=1.2,v=u-d,x=p-d;return[[-m,g],...l(
d),[g,-m],[v,-m],...Array.from({length:7},(y,M)=>[v-f+Math.cos(M*Math.PI/12)*f,x-f+Math.sin(M*Math.PI/12)*f]),[-m,x]]},h=(d,u)=>{let p=is-d,m=Fn+d,g=u-
d;return[[-p,m],...l(d,!0),[p,m],[p,g],[-p,g]]};for(let d of jt){let u=Fn+(d.sz<0?Fi:rr)+.12,p=Fn+rr+.12,m=d.sx||1,g=(_,S,T,w,E)=>{let A=new Wt((d.sx?
c(_,p,u):h(_,u)).map(([C,U])=>new se(d.x+m*C,-(d.z+d.sz*U))));w.da(W(0,S,0),new Hn(A,{depth:T-S,bevelEnabled:!1}).rotateX(-Math.PI/2),E,{ao:.62,su:1.05})};
g(0,-2.8,Gn-.12,t,Ag.map(_=>_*.5)),g(0,Gn-.12,Gn+.06,i,kn),g(.13,Gn+.06,Gn+.13,t,Ag);let f=d.sx?c(.3,p,u):h(.3,u);for(let _=0;_<f.length;_++){let S=f[_],
T=f[(_+1)%f.length],w=Math.hypot(T[0]-S[0],T[1]-S[1]),E=Math.max(1,Math.round(w/.34));for(let A=0;A<E;A++){let C=(A+.5)/E,U=ie(S[0],T[0],C),V=ie(S[1],
T[1],C),H=(T[0]-S[0])*m,G=(T[1]-S[1])*d.sz;t.box(W(d.x+m*U,Gn+.13,d.z+d.sz*V,-Math.atan2(G,H)),Math.min(.2,w/E*.6),.014,.045,F("#e9c48a"))}}for(let[_,
S]of d.sx?[[p-.75,u-.75],[-eo+.62,u-.62],[p-.62,-eo+.62]]:[[-1.15,1.75],[1.15,1.75],[-1.15,u-.55],[1.15,u-.55]]){let T=W(d.x+m*_,Gn+.13,d.z+d.sz*S);r.
cil(T,.15,.13,.06,14,kn),t.box(T.clone().multiply(W(0,.06,0,_+S)),.2,.008,.035,F("#6e4412"))}let v=32,x=[0,-.5,-1.4,-2.6],y=[[.42,.2,.13],[.2,.09,.06],
[.06,.03,.025],[.012,.008,.01]];for(let _=0;_<3;_++)for(let S=0;S<v;S++){let T=S/v*rs,w=(S+1)/v*rs,E=d.r*(1+.02-_*.03),A=d.r*(.99-_*.03),C=(U,V,H)=>[d.
x+Math.cos(U)*V,H,d.z+Math.sin(U)*V];t.quad(C(T,A,x[_+1]),C(w,A,x[_+1]),C(w,E,x[_]),C(T,E,x[_]),y[_+1],y[_])}t.da(W(d.x,-2.55,d.z),new zt(d.r,24).rotateX(
-Math.PI/2),[.01,.008,.012]);let M={entry:"#ffc93c",exit:"#46d6ff",hazard:"#5b3a24"}[d.ruolo],b=new _t(d.r+.05,d.ruolo==="hazard"?.07:.1,10,44).rotateX(
Math.PI/2).translate(d.x,.035,d.z);if(d.ruolo==="hazard")i.da(null,b,F(M));else{let _=a(b,new _e({color:M,emissive:M,emissiveIntensity:.5,roughness:.25,
metalness:.3}),{ombra:!1});(n.anelli??(n.anelli={}))[d.id]=_.material}}}function F_({W:n,S:e,FO:t,FC:i,FN:r}){let{z:a,mezza:o,fondo:s,da:l,a:c}=gi,h=c+
eo-.1,d=l-eo+.1,u=jt[1].x,p=[[h,u-is+.1],[u+is-.1,d]];for(let[g,f]of p)for(let v of[-.3,.3])i.da(W((g+f)/2,s+.05,a+v),new Oe(.045,.045,f-g,8).rotateZ(
Math.PI/2),kn);for(let[g,f]of p)for(let[v,x]of[[g+.11,1],[f-.11,-1]]){let y=(M,b)=>[v,M,a+b];t.poli(null,x>0?[y(s,o),y(s,-o),y(Gn,-o),y(Gn,o)]:[y(s,-o),
y(s,o),y(Gn,o),y(Gn,-o)],[.012,.008,.012])}for(let g=h+.8;g<d;g+=1.55)Math.abs(g-u)>is+.2&&r.da(W(g,Gn-.3,a-o+.04),new gt(.075,8,6),F("#ffd58a",1.5));
let m=xg();m.repeat.set(5,1),n.scia=new We({map:m,color:"#ffcf5a",transparent:!0,opacity:0,blending:ea,depthWrite:!1});for(let[g,f]of p){let v=new $e(
f-g,.34).translate((g+f)/2,.36,a-o+.025),x=new ye(v,n.scia),y=new ye(new $e(f-g,o*1.5).rotateX(-Math.PI/2).translate((g+f)/2,s+.02,a),n.scia);e.add(x,
y)}}function G_({FO:n,FL:e}){for(let a of Ka)xf(e,W(a.x,a.grosso*.98,a.z,-a.a,0,-Math.atan2(a.grosso-a.fine,a.lungo)*.98),a.lungo,a.grosso,a.fine);let t=F(
"#8f3f1d"),i=F("#bd8450"),r=Th;Rr.forEach((a,o)=>{let s=Rr[(o+1)%3],l=Math.hypot(s.x-a.x,s.z-a.z),c=W((a.x+s.x)/2,0,(a.z+s.z)/2,-Math.atan2(s.z-a.z,s.
x-a.x));e.box(c,l,.54,r,t,{ao:.5,su:1}),e.box(c,l,.05,r*.62,i,{y0:.54,ao:1,su:1}),e.poli(c.clone().multiply(W(0,.597,0)),[[-.4,0,0],[0,0,.14],[.4,0,0],
[0,0,-.14]],Eh),e.cil(W(a.x,0,a.z),r*.62,r*.58,.62,20,t,{ao:.5}),e.cil(W(a.x,0,a.z),r*.3,r*.3,.66,14,kn)});for(let a of $a){let o=a.lato,s=o*.76,l=W(a.
x,0,a.z,-a.a),c=22,h=new $e(o*.97,o*.97,c,c).rotateX(-Math.PI/2),d=h.attributes.position;n.box(l,o,s*.66,o,F("#1d4694"),{ao:.5,su:1.05}),n.box(l,o*1.012,
s*.05,o*1.012,F("#f0dcae"),{y0:s*.52,ao:1,su:1});let u=o*.485,p=s*.66,m=F("#4d9ad8",.75),g=F("#6cb8f0"),f=[[u,u],[u,-u],[-u,-u],[-u,u]];for(let v=0;v<
4;v++){let[x,y]=f[v],[M,b]=f[(v+1)%4];n.quad(n.v3(l,[x,p,y]),n.v3(l,[M,p,b]),n.v3(l,[M,s+.012,b]),n.v3(l,[x,s+.012,y]),m,g)}for(let v=0;v<d.count;v++){
let x=Math.hypot(d.getX(v),d.getZ(v))/o;d.setY(v,s+.012-.26*ae(1-x/.4))}h.computeVertexNormals(),n.da(l,h,(v,x,y)=>{let M=Math.hypot(v,y)/o,b=.5+.5*ae(
M/.42)+.1*ae((y/o+.1)*3);return[.4*b,.78*b,1.05*b]})}}function k_({W:n,S:e,FO:t,FL:i,FC:r,metti:a}){let o=Gn,s=gi.z-1.85,l=(d,u,p,m)=>{for(let g=0;g<p;g++){
let f=F(m[g%m.length]),v=W(d+($()-.5)*.1,o+g*.17,u+($()-.5)*.1,$()*6);i.da(v,new Oe(.56,.56,.165,24).translate(0,.083,0),(x,y,M)=>Math.sin(Math.atan2(
M,x)*6)>.3&&Math.hypot(x,M)>.4?Eh:f,{ao:.9})}};xt(12),l(17.2,s,7,["#d92b2b"]),l(18.5,s-.1,4,["#2a63d6"]),l(17.9,s+.75,2,["#1c1c26"]),l(43.6,s,5,["#f0b\
81f","#1c1c26"]);let c=(d,u)=>{let p=W(d,o,s);t.cil(p,1.25,1.25,.08,30,F("#e9d6b0")),i.cil(p,.8,.94,2.1,26,u,{y0:.16});for(let g=0;g<4;g++)i.box(p.clone().
multiply(W(($()-.5)*.8,2.05+$()*.1,($()-.5)*.8,$()*3,$(),$())),.42,.42,.42,[.86,.95,1]);t.cil(p.clone().multiply(W(.3,.5,0,0,0,-.22)),.07,.07,3.4,8,F(
"#ff5a78"));let m=a(new Oe(1.06,.9,2.7,28,1,!0).translate(d,o+1.45,s),new Dt({color:"#eaf6ff",transparent:!0,opacity:.2,roughness:.04,clearcoat:1,side:bt,
depthWrite:!1}),{ombra:!1});m.renderOrder=5};c(11.5,F("#c2561a")),c(48,F("#b3203a"));let h=W(37,o,s);i.tornio(h,[[0,0],[.7,0],[.8,.1],[1.35,.8],[1.42,
1],[1.32,1],[.9,.5],[0,.42]],32,(d,u)=>u>.9?kn:F("#2b2f6b"));for(let d=0;d<26;d++){let u=d*2.4,p=Math.sqrt(d/26)*1.05;t.da(h.clone().multiply(W(Math.cos(
u)*p,.72+(1-p)*.4,Math.sin(u)*p,$()*6,$(),$())),_f(.26,.15,.15,8,6),F("#d79a4e",.85+$()*.3))}for(let[d,u,p]of[[24,0,.4],[25.3,.5,1.1]]){let m=W(d,o+.5,
s+u,p),g=[.05,.04,.06];i.da(m,new ft(1,1,1,2,2,2),F(u?"#fbf1da":"#e0342c"));let f=u?g:Eh;for(let[v,x]of[[-1,-1],[1,1],[0,0]])t.da(m.clone().multiply(W(
v*.27,.503,x*.27)),new zt(.1,12).rotateX(-Math.PI/2),f),t.da(m.clone().multiply(W(v*.27,x*.27,.503)),new zt(.1,12),f)}}function V_({W:n,S:e,FO:t,FL:i,
FC:r,metti:a}){let o=(li.x0+li.x1)/2,s=(li.z0+li.z1)/2,l=vg();l.repeat.set(26,20);let c=a(new $e(320,240).rotateX(-Math.PI/2),new _e({map:l,roughness:1}),
{ombra:!1});c.position.set(o,yf,s-20),c.material.color.set("#6a5a78");let h=F("#7a2f17");for(let g of[li.x0+4,li.x1-4])for(let f of[li.z0+4,li.z1-4])i.
tornio(W(g,yf,f),[[0,0],[2,0],[2.1,.8],[1.3,2],[1.9,7],[2.6,13],[1.8,15],[2.7,17],[2.7,20],[0,20]],20,h);i.box(W(o,-6.2,s),li.x1-li.x0-2.5,3,li.z1-li.
z0-2.5,h,{ao:.5,su:.8});let d=F("#4b4a58"),u=(g,f,v)=>{let x=W(g,yf,f);i.cil(x,4.4,4.1,.5,30,d),i.cil(x,.55,.5,14,14,d,{y0:.5}),i.da(x.clone().multiply(
W(0,5,0)),new _t(2.7,.22,8,30).rotateX(Math.PI/2),d),i.tornio(x,[[0,14],[4.1,14],[4.5,14.5],[4.6,15.5],[4.1,16.3],[0,16.8]],34,(y,M)=>M>14.4&&M<14.9?kn:
v)};[[-12,-14,0],[6,-19,1],[22,-17,0],[38,-20,1],[54,-16,0],[71,-10,1],[-15,12,1],[73,16,0],[-13,40,0],[72,42,1]].forEach(([g,f,v])=>u(g,f,F(v?"#5e162\
6":"#18305c")));let p=new Se,m=new Se;for(let g of[13,28.9,44.8]){let f=W(g,17,17.8);p.da(f,new Oe(.9,4.2,2.8,36,1,!0).translate(0,1.4,0),F("#1c6b4a"),
{ao:.8,su:1.1}),p.cil(f,.95,.7,.7,20,kn,{y0:2.8}),p.da(f.clone().multiply(W(0,.02,0)),new _t(4.2,.12,8,40).rotateX(Math.PI/2),kn),m.da(f,new Oe(.86,4.12,
2.7,36,1,!0).scale(-1,1,1).translate(0,1.38,0),[1.5,1.3,.95]),m.da(f.clone().multiply(W(0,.9,0)),new gt(.9,16,10),[2.2,2,1.6]),p.cil(f,.12,.12,2.6,8,kn,
{y0:3.4})}p.da(W(28.9,23,17.8),new Oe(.28,.28,40,14).rotateZ(Math.PI/2),kn);for(let g of[12,45.8])p.cil(W(g,23,17.8),.09,.09,30,6,kn);n.lampade=new Ct,
n.lampade.add(new ye(p.geo(),n.mat.lucido),new ye(m.geo(),n.mat.luce)),e.add(n.lampade)}var Pg={sfondo:"#160f1f",strada:"#46a487",nebbia:{colore:"#1c1228",gara:[48,130],pano:[95,260]},cielo:["#e8ecff","#3f8f78"],riflessi:{fondo:"#3a2f45",
luci:[[-6,8,-1,4.4,.3,2.6,"#ffe0a8",9],[0,8,-1,4.4,.3,2.6,"#ffe0a8",9],[6,8,-1,4.4,.3,2.6,"#ffe0a8",9],[-10,3,-2,.4,3,11,"#ff5aa0",2.4],[10,3,-2,.4,3,
11,"#4aa8ff",2.4],[0,3,-11,16,2,.4,"#ffb45a",1.6],[0,-4,0,20,.4,20,"#6b5a4a",.8]]},immagine:{soglia:[1.2,2.6],bagliore:[.2,.26],esposizione:.92,vignetta:.62,
colore:1.14},ombre:{lato:24,su:22,giu:22,lontano:140,pano:1.45},freccia:"#ffe14a",luci:[{cielo:.82,sole:3.1,colore:"#ffe3b8",da:[-13,40,-17],ambiente:.34},
{cielo:.8,sole:3.1,colore:"#ffdcae",da:[-6,42,-19],ambiente:.36},{cielo:.78,sole:3,colore:"#ffd6b4",da:[4,42,-19],ambiente:.38},{cielo:.78,sole:3,colore:"\
#ffcfb8",da:[12,40,-17],ambiente:.4}],pano:{largo:{centro:[28.9,18.5],raggio:47,quota:37,angolo:.1,oscilla:.12,guarda:[28.6,0,16.4],campo:42}},costruisci:Rg,
tracce:{opaco:.4,colore:n=>n.deriva>.12&&n.speed>90&&!n.dentro?"#0f4538":null},prepara(n){let[e]=n.W.matAuto;e.color.setScalar(.94),e.envMapIntensity=
.6,e.roughness=.32,n.W.contorno.uniforms.s.value=.0021,n.W.contornoForte.uniforms.s.value=.0034},nuova(n){Sg(n.W)},anima(n,e,t,i,r){bg(n,e,t,i,r),n.lampade.
visible=e.pano>.02;for(let a of e.cars)a.esce?(a.esce=!1,r.schizzi(Cr.x,.3,Cr.z,18,"#7fe6ff",3,6,1.4)):a.dentro&&!a.via&&a.speed>600&&t>0&&Math.random()<
.5&&r.schizzi(a.rx+.5,.4,gi.z,1,"#ffd98a",1,1.6,1.3)}};var Jn=Yn.r,yl=Yn.spessa,Ch=1.32,to=Math.PI/2,zg=n=>Array.from({length:Yn.quante},(e,t)=>({i:t,x0:Yn.x+(n()-.5)*.08,z0:Yn.z+(n()-.5)*.08,alto:yl*(t+.5),
sorte:n(),sbanda:n()-.5,giro:n()*6.3,asse:Ch-to,tilt:0,vt:0,x:0,y:0,z:0,vx:0,vy:0,vz:0,r:Jn*.9,fase:"pila",t:0}));function H_(n,e){let t=Qa(n.x,n.z);for(let i of e)
i!==n&&i.fase!=="volo"&&i.fase!=="rotola"&&i.y<n.y&&Math.hypot(i.x-n.x,i.z-n.z)<Jn*1.5&&(t=Math.max(t,i.y+yl/2));return t}function bf(n,e){n.fase="tro\
ttola",n.tilt=e,n.vy=0}function Ig(n,e,t,i){for(let r of n){if(r.fase==="pila"){let o=e??0,s=Math.sin(o*27)*.03*ae(o/.08)*(1-ae((o-.3)/.2))+.44*ae((o-
.28)/.34)**2,l=Math.sin(s)*r.alto;if(Object.assign(r,{tilt:s,x:r.x0+Math.cos(Ch)*l,z:r.z0+Math.sin(Ch)*l,y:Math.cos(s)*r.alto}),o<Yn.crolla)continue;let c=r.
i/(n.length-1),h=.8+8.8*c*(.7+.5*r.sorte),d=Ch+r.sbanda*1.8;Object.assign(r,{fase:"volo",vx:Math.cos(d)*h,vz:Math.sin(d)*h,vy:.4+r.sorte*1.4,vt:2+7*r.
sorte,asse:d-to})}if(!(t>0)||r.fase==="ferma"&&!i.some(o=>Math.abs(o.rx-r.x)<1.6&&Math.abs(o.rz-r.z)<1.6))continue;let a=H_(r,n);if(r.t+=t,r.fase!=="v\
olo"||r.y<a+.6){let o=ha(r,i);o>2.4?Object.assign(r,{fase:"volo",vy:Math.min(3.8,1+o*.3),vt:(r.i%2?1:-1)*(3+o*.5),asse:Math.atan2(r.vz,r.vx)-to,y:Math.
max(r.y,a+yl),tilt:r.fase==="rotola"?to:r.tilt,rotolata:!0}):o>0&&r.fase==="ferma"&&bf(r,.08)}if(r.x+=r.vx*t,r.z+=r.vz*t,(r.x<qe.x0+Jn||r.x>qe.x1-Jn)&&
(r.x=ge(r.x,qe.x0+Jn,qe.x1-Jn),r.vx*=-.5),(r.z<qe.z0+Jn||r.z>qe.z1-Jn)&&(r.z=ge(r.z,qe.z0+Jn,qe.z1-Jn),r.vz*=-.5),r.fase==="volo"){r.vy-=Bn*t,r.y+=r.vy*
t,r.tilt+=r.vt*t;let o=a+Jn*Math.abs(Math.sin(r.tilt))+yl/2*Math.abs(Math.cos(r.tilt));if(r.y>o||r.vy>0)continue;if(r.y=o,r.vx*=.8,r.vz*=.8,r.vy<-3){r.
vy*=-.3,r.vt*=-.5;continue}if(r.i%4===3&&!r.rotolata){Object.assign(r,{fase:"rotola",rotolata:!0,t:0,corsa:3.4+r.sorte*1.6,verso:Math.atan2(r.vz,r.vx)+
r.sbanda,curva:r.sbanda>0?1.1:-1.1});continue}bf(r,Math.abs(((r.tilt+to)%Math.PI+Math.PI)%Math.PI-to))}if(r.fase==="rotola")r.corsa-=1.7*t,r.verso+=r.
curva*t,r.vx=Math.cos(r.verso)*r.corsa,r.vz=Math.sin(r.verso)*r.corsa,r.asse=r.verso,r.giro+=r.corsa/Jn*t,r.tilt=to-.16*Math.sign(r.curva),r.y=a+Jn,r.
corsa<1.1&&bf(r,1.3);else if(r.fase==="trottola"){let o=Math.exp(-3.4*t);r.vx*=o,r.vz*=o,r.tilt-=(r.tilt>.5?3.4:.4+r.tilt*1.3)*t,r.asse+=t*(6+3.4/(r.tilt+
.16)),r.tilt<.012&&(r.tilt=0,Math.hypot(r.vx,r.vz)<.05?(r.vx=r.vz=0,r.fase="ferma"):r.tilt=.012),r.y=a+Jn*Math.sin(r.tilt)+yl/2*Math.cos(r.tilt)}}}var no=Pr.lato,as=no/2,Lg=no*.64;function Rh(n,e,t,i,r){let a=Math.sin(r/2),o=Math.cos(r/2),[s,l,c,h]=n;e*=a,t*=a,i*=a,n[0]=o*s+e*h+t*c-i*l,n[1]=o*l-e*
c+t*h+i*s,n[2]=o*c+e*l-t*s+i*h,n[3]=o*h-e*s-t*l-i*c;let d=Math.hypot(...n);for(let u=0;u<4;u++)n[u]/=d}var Og=([n,e,t,i])=>[[1-2*(e*e+t*t),2*(n*e+i*t),
2*(n*t-i*e)],[2*(n*e-i*t),1-2*(n*n+t*t),2*(e*t+i*n)],[2*(n*t+i*e),2*(e*t-i*n),1-2*(n*n+e*e)]],Sf=n=>as*Og(n).reduce((e,t)=>e+Math.abs(t[1]),0),Ng=n=>Pr.
lanci.map((e,t)=>({i:t,x:e.da[0],y:e.da[1],z:e.da[2],vx:e.v[0],vy:e.v[1],vz:e.v[2],r:no*.6,q:[n(),n(),n(),n()].map(i=>i-.5),asse:[e.v[2],0,-e.v[0]],gira:9+
4*n(),fase:"mano",caso:n,colpi:0}));function X_(n,e){for(let[t,i,r,a]of[["x","vx",qe.x0+as,qe.x1-as],["z","vz",qe.z0+as,qe.z1-as]])n.y<2&&(n[t]<r&&n[i]<
0||n[t]>a&&n[i]>0)&&(n[t]=ge(n[t],r,a),n[i]*=-.5);for(let t of e){let i=n.x-t.x,r=n.z-t.z,a=Math.hypot(i,r)||1,o=no*1.15-a;t===n||t.fase==="via"||t.fase===
"mano"||o<=0||Math.abs(n.y-t.y)>=no||(n.x+=i/a*o,n.z+=r/a*o,t.fase==="fermo"&&(t.fase="rotola",t.vx-=i/a*1.6,t.vz-=r/a*1.6))}}function W_(n,e,t,i){n.vy-=
Bn*t,n.y+=n.vy*t;let r=Math.hypot(...n.asse)||1;Rh(n.q,n.asse[0]/r,n.asse[1]/r,n.asse[2]/r,n.gira*t);let a=e+Sf(n.q);if(n.y>a||n.vy>0)return;if(n.y=a,
n.vy>=-2){n.fase="rotola";return}n.colpi++<9&&i("dado",n.x,n.z);let o=.72+.12*n.caso(),s=(n.caso()-.5)*.7,l=Math.cos(s)*o,c=Math.sin(s)*o;[n.vx,n.vz]=
[n.vx*l-n.vz*c,n.vx*c+n.vz*l],n.vy*=-.36,n.asse=[n.vz,0,-n.vx],n.gira=Math.hypot(n.vx,n.vz)/Lg}function j_(n,e,t){let i=Math.hypot(n.vx,n.vz),r=Math.max(
0,i-(2.6+.42*i)*t);i>.01&&(Rh(n.q,n.vz/i,0,-n.vx/i,i*t/Lg),n.vx*=r/i,n.vz*=r/i),n.y=e+Sf(n.q),r<1.5&&(n.fase="posa")}function q_(n,e,t){let i=Og(n.q).
sort((h,d)=>Math.abs(d[1])-Math.abs(h[1]))[0],r=Math.sign(i[1])||1,a=-i[2]*r,o=i[0]*r,s=Math.hypot(a,o),l=Math.atan2(s,Math.abs(i[1])),c=Math.exp(-7*t);
s>1e-4&&Rh(n.q,a/s,0,o/s,Math.min(l,6.5*t)),n.vx*=c,n.vz*=c,n.y=e+Sf(n.q),l<.005&&(n.vx=n.vz=0,n.fase="fermo")}function Dg(n,e,t,i,r){for(let a of n){
if(a.fase==="mano"){if(e===null||e<a.i*.14)continue;Rh(a.q,1,0,0,a.i),a.fase="volo",e>5&&Object.assign(a,{x:Pr.fermi[a.i][0],z:Pr.fermi[a.i][1],y:as,q:[
0,0,0,1],vx:0,vy:0,vz:0,fase:"fermo"})}if(!(t>0)||a.fase==="via")continue;if(a.fase==="buca"){a.vy-=Bn*t,a.y+=a.vy*t,a.y<-2.6&&(a.fase="via");continue}
if(a.y<Qa(a.x,a.z)+no*1.3){let s=ha(a,i);s>.8&&(Object.assign(a,{fase:"volo",vy:Math.min(4.6,1.2+s*.3),asse:[a.vz,(a.caso()-.5)*s,-a.vx],gira:3+s*1.1}),
r("dado",a.x,a.z))}if(a.fase==="fermo")continue;a.x+=a.vx*t,a.z+=a.vz*t,X_(a,n);let o=Qa(a.x,a.z);if(a.y<o+no&&wh(a.x,a.z,-.1)){a.fase="buca",a.vy=0,r(
"buca",a.x,a.z);continue}a.fase==="volo"?W_(a,o,t,r):a.fase==="rotola"?j_(a,o,t):q_(a,o,t)}}var Ph=globalThis.TTRBoxTrack,zh=.38,Tf=.8,Z_=Ph.transit-zh-Tf,Y_=jt[1].x,J_=.42,Ug={nuova(n,e,t){n.fiches=zg(t),n.dadi=Ng(t),n.lancio=null,n.mobili=(e.
boxBalls||[]).filter(i=>!i.finta),n.biglie=n.mobili.map(i=>({n:i.n,x:0,z:0,y:0,via:!1})),n.tiro=null,n.colpo=null},quadro(n,e,t){let i=e.environmentEvents,
r=i?.elapsed??0,a=e.regole3d;n.dt=t,n.mobili.forEach((l,c)=>{let h=n.biglie[c],d=l.pocketed?(r-(l.fallAt??-9))/.45:0;h.via=d>=1,h.y=l.pocketed?-3.6*d*
d:0;let u=l.pocketed?ae(d*2.4):0;h.x=ie(l.pocketed?l.fallFromX??l.x:l.x,l.fallX??l.x,u)/45,h.z=ie(l.pocketed?l.fallFromY??l.y:l.y,l.fallY??l.y,u)/45});
let o=i?.active,s=i?.cueAfter;n.tiro=o?.ball?{x:o.ball.x/45,z:o.ball.y/45,a:o.angle,eta:r-o.at,colpita:!1}:s&&r-s.at<.7?{x:(s.x+Math.cos(s.angle)*80)/
45,z:(s.y+Math.sin(s.angle)*80)/45,a:s.angle,eta:r-s.at,colpita:!0,botto:n.tiro?.botto}:null,n.colpo=a?.mossa==null?null:e.time-a.mossa,n.lancio=n.colpo==
null?null:n.colpo-Pr.dopo,a||(n.colpo=99),n.crollo=a?.pioggia==null?null:e.time-a.pioggia},mobili(n,e){Ig(n.fiches,n.crollo,e,n.cars),Dg(n.dadi,n.lancio,
e,n.cars,n.rumore)},quota(n,e,t,{vola:i,u:r,terra:a},o){let s=e.boxTransit||0,l=n.prima;if(n.sup=null,s>0){if(n.dentro=n.sotto=!0,n.tuffo=null,s>Ph.transit-
zh){let d=ge((Ph.transit-s)/zh,0,1);return n.pend=-1.15*d,-2.3*d*d}if(s>=Tf){let d=ae((Ph.transit-zh-s)/Z_),u=ie(Zn.x,Cr.x,d);return n.rx=u,n.rz=gi.z,
n.ra=Math.PI,n.pend=0,n.via||(n.via=u>Zn.x-1.9||u<Cr.x+1.9||Math.abs(u-Y_)<1.5),n.speed=700,gi.fondo+.04}let c=1-s/Tf;c>0&&!(l.k>0)&&(n.esce=!0),l.k=c;
let h=c/.86;return n.sotto=c<.2,n.pend=ie(.75,-.2,ae(h/.7))*(1-ae((h-.74)/.2)),n.via||(n.via=c<=0),c<.18?ie(-1.7,.15,c/.18):c<.86?.15*(1-(c-.18)/.68)+
1.25*Math.sin(Math.PI*(c-.18)/.68):0}if(l.k=0,e.boxExitAssist>0&&(n.grazia=0),l.x!=null&&Math.hypot(n.rx-l.x,n.rz-l.z)>1.2){let c=jt.find(h=>h.ruolo===
"hazard"&&Math.hypot(h.x-l.x,h.z-l.z)<h.r+.45);c&&(n.tuffo={b:c,x:l.x,z:l.z,a:l.a??n.ra,t:0})}if(l.a=n.ra,n.tuffo){let c=n.tuffo;c.t+=o.dt;let h=c.t/J_;
if(h>=1)n.tuffo=null;else return n.rx=ie(c.x,c.b.x,ae(h*1.6)),n.rz=ie(c.z,c.b.z,ae(h*1.6)),n.ra=c.a,n.dentro=n.sotto=!0,n.grazia=0,n.pend=-1.1*h,-2.6*
h*h}return a+(i?.7*4*r*(1-r):0)}},Bg=n=>{let e=n.boxTransit>0?window.TTRBoxRules.cameraPose(n):null;return e?{x:e.x,y:e.y,a:Math.PI,svelta:!0}:n};var Fg={T:uf,terreno:Qa,scena:Pg,stato:Ug,mira:Bg,telecamera:{gradi:48,distanza:26,campo:31},prova:{da:{x:550,y:1300,a:0},stato:{mobili:[],fiches:[],biglie:[
{n:9,x:20,z:26,y:0,via:!1}],colpo:.4,dt:.016,tiro:{x:30,z:24.4,a:1.57,eta:.8,colpita:!1}}}};var{track:Gi,desk:K_,play:Af}=globalThis.TTRDeskS31,$_=Gi.layout,Vt=n=>n/45,Ih=n=>({x:Vt(n.x),z:Vt(n.y)}),Lh=Vt(Gi.laneHalf),Oh=Vt(Gi.laneHalf+5),Ef=Sr(
Gi.anchors.map(([n,e])=>[Vt(n),Vt(e),Lh])),{P:Dr,N:Lr}=Ef,Gg={x1:Vt(Gi.world.w),z1:Vt(Gi.world.h)},Q_=n=>Dr[Math.round(n*Lr)%Lr],Vg=(n,e)=>{let t=1e9;
for(let i of Dr)t=Math.min(t,(i.x-n)**2+(i.z-e)**2);return Math.sqrt(t)},Hg=(n,e,t)=>{let i=!1;for(let r=0,a=n.length-1;r<n.length;a=r++){let[o,s]=n[r],
[l,c]=n[a];s>t!=c>t&&e<(l-o)*(t-s)/(c-s)+o&&(i=!i)}return i},Cf=(n,e,t)=>{let i=Math.cos(n.a||0),r=Math.sin(n.a||0),a=e-n.x,o=t-n.z;return{u:a*i+o*r,v:-a*
r+o*i}},io=(n,e,t)=>{let i=Math.cos(n.a||0),r=Math.sin(n.a||0);return{x:n.x+e*i-t*r,z:n.z+e*r+t*i}},Xg=(n,e,t,i,r,a=5)=>[[t-r,e+r,-Math.PI/2],[t-r,i-r,
0],[n+r,i-r,Math.PI/2],[n+r,e+r,Math.PI]].flatMap(([o,s,l])=>Array.from({length:a+1},(c,h)=>[o+Math.cos(l+h/a*Math.PI/2)*r,s+Math.sin(l+h/a*Math.PI/2)*
r])),[E5,eb,tb,nb,...ib]=K_.solids,Rf=n=>({...Ih(n),l:Vt(n.l),w:Vt(n.w),r:Vt(n.r)}),Nh=Vt($_.desk),ss=Xg(Nh,Vt(-430),Gg.x1+.6,Gg.z1+.8,.5),$t=-13,ls=[
eb,tb].map(Rf).map(n=>({...n,bordo:Xg(n.x-n.l/2,n.z-n.w/2,n.x+n.l/2,n.z+n.w/2,n.r,7)})),rb=(n,e)=>ls.some(t=>Hg(t.bordo,n,e)),_l=(n,e)=>Hg(ss,n,e)||rb(
n,e),Pf={...Rf(nb),h:.2,smusso:.7,lungo:"z"},zf=ib.map(n=>({...Rf(n),h:.1,smusso:.3,lungo:"x"})),ab=(n,e,t)=>Math.abs(e-n.x)<=n.l/2&&Math.abs(t-n.z)<=
n.w/2,Dh=(n,e)=>n.h*ge(((n.lungo==="z"?n.w:n.l)/2-Math.abs(e))/n.smusso,0,1),Te={z:Vt(Gi.shortcutPoint(0).y),x0:64.2,x1:77.9,mezza:Vt(Gi.bridgeHalf),alto:.74,
spesso:.14,salita:2.3,sede:1.15,largo:2.02,perno:.5,girato:.58};Te.lungo=Te.x1-Te.x0;var cs=n=>Te.alto*ge(Math.min(n,Te.lungo-n)/Te.salita,0,1),hi={x0:Te.
x0+Te.salita+.03,x1:Te.x1-Te.salita-.03,y:Te.alto-Te.spesso},Ml={x:hi.x0+Te.perno,z:Te.z},If=(n,e,t)=>({x:Ml.x+Math.cos(t)*n-Math.sin(t)*e,z:Ml.z+Math.
sin(t)*n+Math.cos(t)*e}),ob=(n,e)=>Math.abs(e-Te.z)<=Te.largo&&(n>=Te.x0&&n<=Te.x0+Te.salita+Te.sede||n<=Te.x1&&n>=Te.x1-Te.salita-Te.sede),Kn={x:71.05,
z:15.5,rx:3.35,rz:3.95},ro=n=>(1+.035*Math.sin(n*3+1.2)+.025*Math.sin(n*5+.4))/Math.hypot(Math.cos(n)/Kn.rx,Math.sin(n)/Kn.rz),Uh=(n,e,t=0)=>{let i=n-
Kn.x,r=e-Kn.z;return Math.hypot(i,r)<ro(Math.atan2(r,i))+t},Or={x:65.7,z:21.4,a:-.42,r:1.25,l:2.5},Lf={...If(8.05,.25,Te.girato),r:.92,h:hi.y},ci={x:Te.
x1-Te.salita-.42,z:Te.z-Te.mezza-.14,y:hi.y,r:.2},Nr={d:8.15,v:-Te.mezza+.2},hs={...If(6.9,-Te.mezza-.22,Te.girato),r:.2},C5=(()=>{let n=If(Nr.d,Nr.v,
Te.girato),e=14;return Array.from({length:e+1},(t,i)=>({x:ie(ci.x,n.x,i/e),z:ie(ci.z,n.z,i/e),r:.32}))})(),bl={tira:.12,colpo:.5,pronto:.95};function Wg(n){
let{tira:e,colpo:t}=bl,i=Te.girato;if(n==null)return{gira:i,alza:0};if(n<e)return{gira:i+Math.sin(n*160)*.006,alza:0};if(n<t){let a=(n-e)/(t-e);return{
gira:i*(1-a*a*(1.6-.6*a)),alza:.13*Math.sin(Math.min(1,a*1.02)*Math.PI)}}let r=n-t;return r>.6?{gira:0,alza:0}:{gira:.016*Math.sin(r*40)*Math.exp(-r*9),
alza:.034*Math.abs(Math.sin(r*17))*Math.exp(-r*7)*(1-ae(r/.6))}}var Sl={x:29.6,z:28.3,a:-.13,l:7.5,w:10.7,h:.3},Tl=[{x:23.36,z:4.04,a:-.105,c:"#f6d255"},
{x:49.07,z:6.66,a:.1,c:"#f48fc0"},{x:88.2,z:7.38,a:.11,c:"#a9d46a"}].map(n=>({...n,l:3.89,w:3.89,h:.26})),jg=[{x:30.6,z:4.11,a:.12,l:5.53,w:3.33,c:"#1\
fb2d2"},{x:60.22,z:23.56,a:-.46,l:5.44,w:4.22,c:"#7fd66b"}],fa={x:71.11,z:24.02,a:-.114,l:6.41,w:8.44},pa={x:85,z:43.24,a:-.18,l:11.76,w:10.2},sb=[Sl,
...Tl],kg=.3;function vi(n,e){for(let t of[Pf,...zf])if(ab(t,n,e))return Dh(t,t.lungo==="z"?e-t.z:n-t.x);if(ob(n,e)){let t=n-Te.x0;return Math.min(t,Te.
lungo-t)>Te.salita+.03?hi.y:cs(t)}if(!_l(n,e))return $t;for(let t of sb){let{u:i,v:r}=Cf(t,n,e),a=Math.min(t.l/2-Math.abs(i),t.w/2-Math.abs(r))+kg;if(a>
0)return t.h*ae(a/kg)}return 0}for(let n of Dr)n.h=Math.max(-.4,vi(n.x,n.z));var os={x:50.78,z:51.6,a:0,l:23.1,w:7.9,h:.75},us={...io(pa,.09,-.71),a:pa.
a,l:3.2,w:5.3,h:1.45},Bh={...io(fa,-.17,-2.51),r:.55},Fh={x:78.07,z:23.11,a:0,l:2.5,w:.95,h:.5},Of=[925,1536].map(n=>({x:Nh+.85,z:Vt(n),a:Math.PI/2,l:2.7,
w:2.4})),ma={x:48.6,z:37,r:1.15,h:3.1},wl={punti:Af.wire.map(n=>n.map(Vt)),r:.165,nastro:Af.patch.map(Vt)},ga={punti:Af.loop.map(n=>n.map(Vt)),r:.125},
qg=(n,e)=>{let t=1e9;for(let{punti:i}of[wl,ga])for(let[r,a]of i)t=Math.min(t,Math.hypot(r-n,a-e));return t},Zg={x:26,z:-5,a:.1,l:8.4,w:6.2,h:3},Nf={x:34.6,
z:-4,r:1.5,h:4},Df={x:41.6,z:-3.9,r:1.55,h:3.3},Ur={x:55,z:-4.6,r:2.1,h:15},Al={x:71.5,z:-6.3,a:0,l:8,w:3.4,h:15},ds={x:83.6,z:-5.2,a:-.25,l:3.4,w:3,h:5},
ps={x:90.4,z:-3.6,r:1.35,h:2.7},fs=Gi.objects.map(n=>({...Ih(n),a:n.a,l:Vt(n.len),w:Vt(n.w),tipo:n.type.slice(5)})),ms=Gi.movable.map(n=>({...Ih(n),a:n.
a,r:Vt(n.r),tipo:n.type.slice(5)})),gs=Gi.papers.map(n=>({...Ih(n),a:n.a,l:Vt(n.rx)*2,w:Vt(n.ry)*2})),lb=n=>{let e=Math.min(n.l,n.w)/2,t=Math.max(n.l,
n.w)-2*e,i=Math.max(1,Math.ceil(t/e)),r=n.l>=n.w;return Array.from({length:t>.05?i+1:1},(a,o)=>{let s=t>.05?(o/i-.5)*t:0;return{...io(n,r?s:0,r?0:s),r:e}})},
vs=[Bh,{...Or,...io(Or,-.35,0),r:1.35},Lf,{...hs,r:.24}].map(({x:n,z:e,r:t})=>({x:n,z:e,r:t})).concat([us,Fh,...Of].flatMap(lb),Array.from({length:20},
(n,e)=>({x:os.x+(e/19-.5)*(os.l-2.2),z:os.z-os.w/2+1.1,r:1.1}))),wf=Q_(0),Yg={x:wf.x,z:wf.z,a:wf.a};var cn=Math.PI*2,ao=(n,e,t,i,r)=>je(Math.round(n*t),Math.round(e*t),a=>{a.scale(t,t),i(a,n,e)},r),Jg=()=>je(1024,1024,n=>{xt(41);let e=["#c4935c","#cf\
a06a","#bd8b54","#c99963"];for(let t=0;t<4;t++){let i=t*256;n.save(),n.beginPath(),n.rect(0,i,1024,256),n.clip(),n.fillStyle=e[t],n.fillRect(0,i,1024,
256);for(let r=0;r<74;r++){let a=i+$()*256,o=.7+$()*5,s=$()*cn,l=2+$()*9,c=1+($()*2|0);n.fillStyle=$()>.36?`rgba(92,52,22,${.04+$()*.1})`:`rgba(255,22\
6,176,${.05+$()*.1})`;let h=d=>Math.sin(d/1024*cn*c+s)*l+Math.sin(d/1024*cn*3+s*2)*l*.25;n.beginPath();for(let d=0;d<=1024;d+=32)n.lineTo(d,a+h(d));for(let d=1024;d>=
0;d-=32)n.lineTo(d,a+o+h(d));n.fill()}if(t%2){let r=200+$()*600,a=i+128;for(let o=5;o>0;o--)n.strokeStyle=`rgba(96,52,20,${.1+.05*(5-o)})`,n.lineWidth=
2.5,n.beginPath(),n.ellipse(r,a,o*9,o*4.2,0,0,cn),n.stroke()}for(let r=0;r<700;r++)n.fillStyle=`rgba(80,44,18,${.05+$()*.09})`,n.fillRect($()*1024,i+$()*
256,6+$()*26,1);n.restore(),n.fillStyle="rgba(70,36,14,.5)",n.fillRect(0,i,1024,2),n.fillStyle="rgba(255,232,190,.22)",n.fillRect(0,i+2,1024,2)}},{rep:!0}),
Uf={x0:.4,x1:96.8,z0:-9.8,z1:58},Kg=()=>{let n=ao(1504,1058,.74,(e,t,i)=>{let r=Uf,a=t/(r.x1-r.x0),o=u=>(u-r.x0)*a,s=u=>(u-r.z0)*a;xt(9),e.clearRect(0,
0,t,i),e.lineJoin=e.lineCap="round";let l=u=>{e.lineWidth=u*a,e.beginPath(),Dr.forEach((p,m)=>m?e.lineTo(o(p.x),s(p.z)):e.moveTo(o(p.x),s(p.z))),e.closePath(),
e.stroke()};for(let u=0;u<6;u++)e.strokeStyle="rgba(70,34,12,.045)",l(Lh*2+2.6-u*.34);for(let u=0;u<7;u++)e.strokeStyle="rgba(255,238,208,.072)",l(Lh*
2+.35-u*.2);for(let u=0;u<40;u++){let p=$()*Lr|0,m=30+$()*70,g=($()-.5)*2.8,f=$()*6;e.strokeStyle=`rgba(52,30,18,${.05+$()*.07})`,e.lineWidth=.11*a;for(let v of[
-.2,.2]){e.beginPath();for(let x=0;x<m;x++){let y=Dr[(p+x)%Lr],M=g+v+Math.sin(x/m*3+f)*.5;e[x?"lineTo":"moveTo"](o(y.x+y.nx*M),s(y.z+y.nz*M))}e.stroke()}}
let c=(u,p,m,g,f=1)=>{e.save(),e.translate(o(u),s(p)),e.scale(1,f);let v=e.createRadialGradient(0,0,0,0,0,m*a);v.addColorStop(0,`rgba(${g[0]})`),v.addColorStop(
.55,`rgba(${g[1]})`),v.addColorStop(1,`rgba(${g[2]})`),e.fillStyle=v,e.fillRect(-m*a,-m*a,m*a*2,m*a*2),e.restore()},h=["48,20,6,.62","48,20,6,.34","48\
,20,6,0"];for(let u of vs)c(u.x,u.z+.1,u.r*1.32+.2,h);c(ma.x,ma.z+.1,ma.r*1.5,h);let d=(u,p=.3,m=.1)=>{e.save(),e.translate(o(u.x),s(u.z)),e.rotate(u.
a||0);for(let g=0;g<6;g++){let f=p*(1-g/5);e.fillStyle=`rgba(48,20,6,${m})`,e.fillRect((-u.l/2-f)*a,(-u.w/2-f)*a,(u.l+f*2)*a,(u.w+f*2)*a)}e.restore()};
for(let u of fs)d(u,.34,.1);for(let u of gs)d(u,.12,.06);d(Sl,.55,.1);for(let u of Tl)d(u,.35,.08);d(pa,.2,.05),d(fa,.16,.05);for(let u of[1,-1])d({x:u>
0?Te.x0+1.9:Te.x1-1.9,z:Te.z+.1,l:3.2,w:Te.largo*2},.3,.09);for(let{punti:u,r:p}of[wl,ga])for(let m=0;m<3;m++)e.strokeStyle="rgba(48,20,6,.16)",e.lineWidth=
(p*3.4-m*.1)*a,e.beginPath(),u.forEach(([g,f],v)=>e[v?"lineTo":"moveTo"](o(g+.05),s(f+.1))),e.stroke();for(let u=0;u<5;u++){e.fillStyle="rgba(28,30,96\
,.13)",e.beginPath();for(let p=0;p<=72;p++){let m=p/72*cn,g=ro(m)+.62-u*.13;e[p?"lineTo":"moveTo"](o(Kn.x+Math.cos(m)*g),s(Kn.z+Math.sin(m)*g))}e.fill()}
for(let u=0;u<26;u++){let p=$()*cn,m=ro(p)+.5+$()**2*2.2,g=.05+$()*.16;e.fillStyle="rgba(30,38,140,.85)",e.beginPath(),e.arc(o(Kn.x+Math.cos(p)*m),s(Kn.
z+Math.sin(p)*m),g*a,0,cn),e.fill()}for(let[u,p,m]of[[91.6,10.2,1.2],[41.6,36.4,1.25],[23.6,21.6,1.2]])for(let g=0;g<3;g++)e.strokeStyle=`rgba(104,52,\
16,${.16+g*.05})`,e.lineWidth=(.2-g*.05)*a,e.beginPath(),e.arc(o(u),s(p),m*a,g*.9+.4,g*.9+5.2),e.stroke();e.strokeStyle="rgba(60,44,40,.4)",e.lineWidth=
1.6;for(let[u,p]of[[37,34.2],[62.4,28.6],[43.4,5.2],[92,33]]){e.beginPath();for(let m=0;m<60;m++){let g=m/60*cn*3;e.lineTo(o(u+Math.cos(g)*(.4+m*.012)+
m*.02),s(p+Math.sin(g)*(.3+m*.008)))}e.stroke()}e.strokeStyle="rgba(58,26,8,.12)";for(let u=0;u<5;u++){e.lineWidth=(1.5-u*.26)*a,e.beginPath();for(let p of[
ss,...ls.map(m=>m.bordo)])p.forEach(([m,g],f)=>e[f?"lineTo":"moveTo"](o(m),s(g))),e.closePath();e.stroke()}},{srgb:!1});return n.premultiplyAlpha=!0,n},
$g=(n,e)=>ao(768,Math.round(768*e/n),.72,(t,i,r)=>{let a=i/n,o=t.createLinearGradient(0,0,i*.3,r);o.addColorStop(0,"#4a5f9c"),o.addColorStop(1,"#26315\
f"),t.fillStyle=o,t.fillRect(0,0,i,r),xt(77),t.fillStyle="rgba(20,28,66,.34)";for(let s=0;s<3;s++){let l=i*(.66+s*.11);t.beginPath(),t.moveTo(l,0),t.lineTo(
l+a*.8,0),t.lineTo(l-a*4.2,r),t.lineTo(l-a*5,r),t.fill()}t.strokeStyle="rgba(150,190,220,.34)",t.lineWidth=.07*a;for(let s of[3.7,3.95,4.3])t.beginPath(),
t.ellipse(i/2,r/2,s*a*1.12,s*a,0,0,cn),t.stroke();for(let s=0;s<8;s++)for(let l=0;l<3;l++)(s+l)%2&&(t.fillStyle="rgba(128,160,205,.6)",t.fillRect(i-(3.2-
s*.32)*a,r-(1.7-l*.32)*a,.32*a,.32*a));for(let s=0;s<4200;s++)t.fillStyle=$()>.5?"rgba(255,255,255,.05)":"rgba(10,14,40,.08)",t.fillRect($()*i,$()*r,2+
$()*3,1.4);t.strokeStyle="rgba(16,22,52,.9)",t.lineWidth=.3*a,t.strokeRect(.15*a,.15*a,i-.3*a,r-.3*a),t.strokeStyle="rgba(160,214,226,.85)",t.lineWidth=
.06*a,t.setLineDash([.22*a,.16*a]),t.strokeRect(.42*a,.42*a,i-.84*a,r-.84*a),t.setLineDash([])}),Qg=(n,e)=>ao(480,Math.round(480*e/n),.8,(t,i,r)=>{let a=i/
n;t.fillStyle="#fbf8e8",t.fillRect(0,0,i,r);for(let l=1;l<n/.3;l++)t.strokeStyle=l%5?"rgba(70,130,170,.2)":"rgba(70,130,170,.42)",t.lineWidth=1.2,t.beginPath(),
t.moveTo(l*.3*a,0),t.lineTo(l*.3*a,r),t.stroke();for(let l=1;l<e/.3;l++)t.strokeStyle=l%5?"rgba(70,130,170,.2)":"rgba(70,130,170,.42)",t.beginPath(),t.
moveTo(0,l*.3*a),t.lineTo(i,l*.3*a),t.stroke();let o=i/2-1.18*a,s=r/2+1.47*a;for(let[l,c,h]of[[1.92,"#7f98a8",2],[2.9,"#265484",4],[3.35,"#7f98a8",2]])
t.strokeStyle=c,t.lineWidth=h,t.beginPath(),t.arc(o,s,l*a,-2,.48),t.stroke();t.strokeStyle="#4a6f96",t.lineWidth=2,t.setLineDash([10,8]);for(let[l,c]of[
[2.67,-2.57],[0,-3.98]])t.beginPath(),t.moveTo(o,s),t.lineTo(o+l*a,s+c*a),t.stroke();t.setLineDash([]);for(let l=-1.85;l<.46;l+=Math.PI/12)t.beginPath(),
t.moveTo(o+Math.cos(l)*2.8*a,s+Math.sin(l)*2.8*a),t.lineTo(o+Math.cos(l)*3.03*a,s+Math.sin(l)*3.03*a),t.stroke();t.fillStyle="#cb3f46",t.beginPath(),t.
arc(o,s,5,0,cn),t.fill(),t.fillStyle="rgba(232,191,119,.85)";for(let[l,c]of[[.75,.6],[n-.75,e-.6]])t.save(),t.translate(l*a,c*a),t.rotate(-.65),t.fillRect(
-.95*a,-.26*a,1.9*a,.52*a),t.restore()}),ev=(n,e)=>ao(256,256,.75,(t,i)=>{t.fillStyle=e,t.fillRect(0,0,i,i);let r=t.createLinearGradient(0,0,0,i);r.addColorStop(
0,"rgba(120,60,20,.2)"),r.addColorStop(.16,"rgba(120,60,20,0)"),r.addColorStop(1,"rgba(255,255,255,.22)"),t.fillStyle=r,t.fillRect(0,0,i,i),t.translate(
128,136),t.rotate(-.09),t.strokeStyle="#2b4b78",t.lineWidth=7,t.lineJoin=t.lineCap="round";let a=(o,s)=>{t.beginPath();for(let l of o)t.lineTo(...l);s&&
t.closePath(),t.stroke()};if(n===0){for(let o of[-1,1])t.beginPath(),t.arc(o*46,-19,23,o<0?1.3:4.4,o<0?5:8.2),t.stroke();t.beginPath(),t.moveTo(-48,-44),
t.lineTo(48,-44),t.bezierCurveTo(47,45,-47,43,-48,-44),t.fillStyle=e,t.fill(),t.stroke(),a([[0,24],[0,48]]),a([[-28,56],[28,56]]),t.fillStyle="#2b4b78",
t.font="800 44px system-ui,sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText("1",0,-14)}else if(n===1){t.fillStyle="#fff3da",t.beginPath();
for(let o of[[-81,-10],[72,-55],[25,57],[-10,27],[-34,40],[-32,11]])t.lineTo(...o);t.closePath(),t.fill(),t.stroke(),t.lineWidth=5,a([[-32,11],[72,-55],
[-20,18],[25,57]]),a([[-20,18],[-34,40]])}else{t.beginPath(),t.arc(0,7,54,0,cn),t.stroke(),a([[0,7],[0,-28]]),a([[0,7],[27,-10]]),a([[0,-48],[0,-60]]),
a([[-13,-62],[13,-62]]),a([[39,-33],[46,-41]]),t.lineWidth=3;for(let o=0;o<12;o++){let s=o/12*cn,l=Math.cos(s),c=Math.sin(s);a([[l*40,7+c*40],[l*45,7+
c*45]])}}}),Gh=(n,e,t=768,i=192,{frecce:r=n,capi:a=null}={})=>je(t,i,o=>{let s=o.createLinearGradient(0,0,0,i);s.addColorStop(0,e[0]),s.addColorStop(1,
e[2]||e[0]),o.fillStyle=s,o.fillRect(0,0,t,i),o.fillStyle=e[1];let l=t*(a?.11:.095),c=(t-2*l)/(n*10);for(let h=0;h<=n*10;h++){let d=h%10?h%5?.1:.16:.24,
u=l+h*c;o.fillRect(u-(h%10?1:1.6),0,h%10?2:3.2,i*d),h%10===0&&(o.font=`800 ${i*.2|0}px system-ui,sans-serif`,o.textAlign="center",o.textBaseline="top",
o.fillText(h/10,u,i*.28))}for(let h=n-1.1;h>r;h-=1.7){let d=l+h*10*c,u=c*7,p=i*.74,m=i*.15;o.fillStyle="#ff6a2b",o.beginPath();for(let[g,f]of[[u,-1],[
u*.4,-1],[-u*.5,0],[u*.4,1],[u,1],[u*.1,0]])o.lineTo(d+g,p+f*m);o.fill()}if(a)for(let h of[0,1]){let d=t*.085,u=h?t-d:0;o.fillStyle="#243150",o.fillRect(
u,0,d,i),o.fillStyle=a,o.fillRect(h?u+d*.1:u+d*.72,i*.05,d*.18,i*.9);for(let p of[.2,.8])o.fillStyle="#e7b455",o.beginPath(),o.arc(u+d*(h?.62:.38),i*p,
i*.055,0,cn),o.fill(),o.strokeStyle="#6d4313",o.lineWidth=2,o.beginPath(),o.moveTo(u+d*(h?.62:.38)-i*.03,i*(p+.025)),o.lineTo(u+d*(h?.62:.38)+i*.03,i*
(p-.025)),o.stroke()}}),tv=()=>ao(640,816,.8,(n,e,t)=>{xt(3),n.fillStyle="#fbf6e6",n.fillRect(0,0,e,t),n.strokeStyle="rgba(92,140,190,.55)",n.lineWidth=
1.6;for(let s=1;s<21;s++)n.beginPath(),n.moveTo(40,s*38),n.lineTo(e-14,s*38),n.stroke();n.strokeStyle="rgba(226,90,90,.6)",n.lineWidth=2.4,n.beginPath(),
n.moveTo(104,0),n.lineTo(104,t),n.stroke();let i=(s,l,c)=>{n.strokeStyle=s,n.lineWidth=l,n.lineJoin=n.lineCap="round";for(let h of[0,1])n.beginPath(),
c((d,u,p)=>n[p?"moveTo":"lineTo"](d+($()-.5)*2.4+h,u+($()-.5)*2.4+h)),n.stroke()},r=4.9,a=118,o=372;for(let s of[1,-1])i("#2f55c8",3,l=>{for(let c=0;c<=
90;c++){let h=Dr[Math.round(c/90*Lr)%Lr];l(a+(h.x+h.nx*s*1.9)*r,o+(h.z+h.nz*s*1.9)*r,!c)}});i("#d8382f",4,s=>{for(let[l,c,h]of[[180,190,1],[186,158],[
232,152],[262,118],[352,116],[392,152],[446,160],[450,192],[180,190]])s(l,c,h)});for(let s of[236,398])i("#30343e",4,l=>{for(let c=0;c<=20;c++)l(s+Math.
cos(c/20*cn)*24,194+Math.sin(c/20*cn)*24,!c)});i("#30343e",2.4,s=>{for(let l=0;l<4;l++)s(90+l*8,130+l*18,1),s(160-l*6,130+l*18)});for(let[s,l,c]of[[540,
90,26],[580,164,16],[508,206,14]])i("#e8a31c",3,h=>{for(let d=0;d<=10;d++){let u=d/10*cn-1.57,p=d%2?c*.45:c;h(s+Math.cos(u)*p,l+Math.sin(u)*p,!d)}})}),
nv=()=>ao(512,512,.75,n=>{xt(12);for(let e=0;e<8;e++)for(let t=0;t<2;t++){let i=.82+$()*.3,r=t*256+e%2*128;for(let a of[0,-512])n.fillStyle=`rgb(${112*
i|0},${74*i|0},${52*i|0})`,n.fillRect(r+a,e*64,256,64),n.fillStyle="rgba(30,14,8,.6)",n.fillRect(r+a,e*64,256,2),n.fillRect(r+a,e*64,2,64)}for(let e=0;e<
1400;e++)n.fillStyle=`rgba(30,14,6,${.05+$()*.1})`,n.fillRect($()*512,$()*512,10+$()*40,1.4)},{rep:!0}),iv=()=>ao(512,512,.75,n=>{n.fillStyle="#d9633f",
n.fillRect(0,0,512,512),["#f2c14e","#2f7f86","#f6ead2","#b83b46","#2f7f86","#f2c14e"].forEach((t,i)=>{n.fillStyle=t,n.beginPath(),n.arc(256,256,236-i*
38,0,cn),n.fill()}),xt(4);for(let t=0;t<5e3;t++)n.fillStyle=$()>.5?"rgba(255,255,255,.07)":"rgba(0,0,0,.1)",n.fillRect($()*512,$()*512,3,2)}),rv=()=>je(
256,64,(n,e,t)=>{let i=n.createLinearGradient(0,0,e,t*.6);["#4b5bff","#b04dff","#ff4fa0","#ff8a3c","#ffd23f"].forEach((r,a)=>i.addColorStop(a/4,r)),n.
fillStyle=i,n.fillRect(0,0,e,t)}),av=()=>je(8,128,(n,e,t)=>{let i=n.createLinearGradient(0,0,0,t);i.addColorStop(0,"rgba(255,255,255,.9)"),i.addColorStop(
.5,"rgba(255,255,255,.3)"),i.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=i,n.fillRect(0,0,e,t)}),ov=()=>je(256,256,n=>{n.fillStyle="#fff9ea",n.fillRect(
0,0,256,256),n.strokeStyle="rgba(47,167,160,.5)",n.lineWidth=5,n.beginPath(),n.arc(128,128,116,0,cn),n.stroke(),n.fillStyle="#24305a";for(let e=0;e<60;e++){
let t=e%5===0;n.save(),n.translate(128,128),n.rotate(e/60*cn),n.fillRect(t?-3.5:-1,-112,t?7:2,t?18:9),n.restore()}n.font="800 40px system-ui,sans-seri\
f",n.textAlign="center",n.textBaseline="middle";for(let[e,t,i]of[[12,128,54],[3,204,130],[6,128,206],[9,52,130]])n.fillText(e,t,i)}),sv=(n,e)=>je(n,e,
t=>{let i=t.createLinearGradient(0,0,0,e);[["#3a2f7d",0],["#a9478f",.34],["#ff8a5c",.56],["#ffd58a",.7]].forEach(([s,l])=>i.addColorStop(l,s)),t.fillStyle=
i,t.fillRect(0,0,n,e);let r=n*.56,a=e*.66,o=Math.min(n,e)*.2;t.fillStyle="#fff0c2",t.beginPath(),t.arc(r,a-o*.35,o,0,cn),t.fill(),xt(15),[["#8a3f86",.62,
.1],["#5a2f74",.7,.08],["#2f2458",.79,.06]].forEach(([s,l,c],h)=>{t.fillStyle=s,t.beginPath(),t.moveTo(0,e);for(let d=0;d<=40;d++)t.lineTo(d/40*n,e*(l+
c*Math.sin(d*(.32+h*.13)+h*2)*.6+c*.4*Math.sin(d*.9+h)));t.lineTo(n,e),t.fill()}),t.fillStyle="#17122f",t.beginPath(),t.moveTo(n*.2,e),t.quadraticCurveTo(
r-n*.02,e*.9,r,e*.76),t.quadraticCurveTo(r+n*.06,e*.9,n*.86,e),t.fill(),t.strokeStyle="#ffd58a",t.lineWidth=Math.max(2,n*.006),t.setLineDash([e*.03,e*
.03]),t.beginPath(),t.moveTo(n*.53,e),t.quadraticCurveTo(r+n*.01,e*.9,r,e*.77),t.stroke(),t.setLineDash([])});var cb=["#e0353a","#2f6fe0","#ffc531","#2fae66","#f3efe6"],hb=[1,-1].map(n=>Dr.map(e=>{let t=e.x+e.nx*Oh*n,i=e.z+e.nz*Oh*n;return{x:t,z:i,p:e,t:e.i/Lr,
s:n,libero:Vg(t,i)>Oh-.03}})),cv=(n,e,t,i)=>{let{u:r,v:a}=Cf(n,e,t);return Math.abs(r)<n.l/2+i&&Math.abs(a)<n.w/2+i},ub=(n,e)=>[0,1.57,3.14,4.71].every(
t=>_l(n+Math.cos(t)*.7,e+Math.sin(t)*.7)),db=(n,e)=>Math.abs(e-Te.z)<Te.largo+.55&&n>Te.x0-.6&&n<Te.x1+.6,pb=(n,e)=>!ub(n,e)||db(n,e)||Uh(n,e,.3)||qg(
n,e)<.75||fs.some(t=>cv(t,n,e,.78))||gs.some(t=>cv(t,n,e,.5))||[...vs,...ms].some(t=>Math.hypot(t.x-n,t.z-e)<t.r+.45),fb=n=>n>.9||n<.1?"molletta":n<.42?
"puntina":n<.62?"gommina":n<.82?"truciolo":"puntina";function kh(){let n=tr(37),e=ca(hb.flatMap(t=>t.filter(i=>i.libero)),(t,i)=>{if(pb(t.x,t.z))return null;
let r=n(),a=n(),o=i%5===3,s=o?fb(t.t):"graffetta",l={tipo:s,graffetta:!o,ry:-t.p.a+(r-.5)*.7,s:1+a*.08,alza:0,c:cb[(i*3+(i/5|0))%5]};return s==="graff\
etta"?Object.assign(l,{rx:(a-.5)*.14,alza:.07}):s==="puntina"?Object.assign(l,{ry:r*6.3,rx:a*.16-.08}):s==="molletta"?Object.assign(l,{c:["#1d2430","#\
e0353a","#2f6fe0","#ffc531"][i%4]}):s==="gommina"?Object.assign(l,{c:["#ff8fa6","#7fd0c0","#ffd36b"][i%3],ry:r*6.3}):s==="truciolo"&&Object.assign(l,{
tipo:i%2?"trucioloRosso":"trucioloBlu",c:"#ffffff",ry:r*6.3,rx:a*.2-.1,alza:.02}),l});for(let t of e)t.y=t.alza;return{pezzi:e}}var xs=9,hn=2.15,va=.17,xa={verso:.42,crolla:.55},$n=ma,El=Math.cos(xa.verso),Cl=Math.sin(xa.verso),Vh={z0:39.1,z1:47.6},F5={x:$n.x+El*($n.r+$n.h/2),z:$n.
z+Cl*($n.r+$n.h/2),r:1.4},hv=(n,e=0)=>Math.abs(n.x-$n.x)<15+e&&n.z>34&&n.z<52,mb=vs.filter(n=>hv(n)),gb=kh().pezzi.filter(n=>hv(n,2)).flatMap(n=>[0,-.36,
.36].map(e=>({x:n.x+Math.cos(n.ry)*e,z:n.z-Math.sin(n.ry)*e,h:.25})));function Ff(n){if(n==null)return{piega:0,rotola:0};let e=xa.crolla,t=n<e?Math.sin(
n*21)*.07*ae(n/.1)*(1-ae((n-.24)/.16)):0;if(n<e)return{piega:t+Math.PI/2*ae(ge((n-.2)/(e-.2),0,1))**2,rotola:0};let i=n-e;return{piega:Math.PI/2-.2*Math.
abs(Math.sin(i*11))*Math.exp(-i*5),rotola:.34*ae(i/.9)-.12*ae((i-.8)/.7)}}function Hh({piega:n,rotola:e},t,i,r){let a=t*El+r*Cl-$n.r,o=-t*Cl+r*El,s=Math.
cos(n),l=Math.sin(n),c=a*s+i*l+$n.r;return{x:$n.x+El*c-Cl*(o+e),y:i*s-a*l,z:$n.z+Cl*c+El*(o+e)}}var Xh=n=>Array.from({length:xs},(e,t)=>{let i=t/xs*6.283+
n()*.4,r=(t%3?.66:.3)*$n.r;return{i:t,sorte:n(),sbanda:n()-.5,giro:n()*6,fase:"dentro",ox:Math.cos(i)*r,oz:Math.sin(i)*r,lx:Math.cos(i+.5)*.16,lz:Math.
sin(i+.5)*.16,x:$n.x,y:0,z:$n.z,a:0,p:1.5,vx:0,vy:0,vz:0,w:0,su:null}});function vb(n,e){let t=Math.hypot(n.lx,1,n.lz),i=.12+hn,r=Hh(e,n.ox,i,n.oz),a=Hh(
e,n.ox+n.lx/t,i+1/t,n.oz+n.lz/t),o=a.x-r.x,s=a.y-r.y,l=a.z-r.z;Object.assign(n,{x:r.x,y:r.y,z:r.z,a:Math.atan2(l,o),p:Math.asin(ge(s,-1,1))})}function xb(n,e){
let t=Math.cos(n.a),i=Math.sin(n.a),r=Math.cos(e.a),a=Math.sin(e.a),o=e.x-n.x,s=e.z-n.z,l=t*a-i*r;if(Math.abs(l)<.05)return null;let c=(o*a-s*r)/l,h=(o*
i-s*t)/l;return Math.abs(c)<hn&&Math.abs(h)<hn?[c,h]:null}var Bf=(n,e)=>n.y+Math.tan(n.p)*e;function yb(n,e){let t=0,i=Math.cos(n.a),r=Math.sin(n.a);for(let a of e)
if(!a.via&&!a.inAlto&&!a.sotto&&!a.cade&&Math.abs(a.rx-n.x)<3&&Math.abs(a.rz-n.z)<3)for(let o of[.28,-.28]){let s=a.rx+Math.cos(a.ra)*o,l=a.rz+Math.sin(
a.ra)*o,c=ge((s-n.x)*i+(l-n.z)*r,-hn,hn),h=n.x+i*c-s,d=n.z+r*c-l,u=Math.hypot(h,d),p=va+.32;if(u>=p||u<1e-6)continue;let m=h/u,g=d/u,f=p-u;n.x+=m*f,n.
z+=g*f;let v=c*(i*g-r*m),x=hn*hn/3,y=a.vxu*m+a.vzu*g-(n.vx*m+n.vz*g+n.w*v);if(y<=0)continue;let M=1.25*y/(1+v*v/x);n.vx+=m*M,n.vz+=g*M,n.w+=v*M/x,t=Math.
max(t,y)}return t}function Mb(n){let e=Math.cos(n.a),t=Math.sin(n.a);for(let i of mb){let r=i.x-n.x,a=i.z-n.z,o=i.r+va;if(Math.abs(r)>o+hn||Math.abs(a)>
o+hn)continue;let s=ge(r*e+a*t,-hn,hn),l=e*s-r,c=t*s-a,h=Math.hypot(l,c);if(h>=o||h<1e-6)continue;let d=l/h,u=c/h,p=s*(e*u-t*d),m=hn*hn/3,g=1/(1+p*p/m),
f=(o-h)*g;n.x+=d*f,n.z+=u*f,n.a+=p*f/m;let v=n.vx*d+n.vz*u+n.w*p;if(v>=0)continue;let x=-1.2*v*g;n.vx+=d*x,n.vz+=u*x,n.w+=p*x/m}}function _b(n,e){let t=Math.
cos(n.a),i=Math.sin(n.a),r=[[-hn,0]],a=[[hn,0]];for(let l of e)(l[0]<0?r:a).push(l);for(let l of gb){let c=l.x-n.x,h=l.z-n.z;if(Math.abs(c)>hn+.3||Math.
abs(h)>hn+.3)continue;let d=c*t+h*i;Math.abs(d)<hn+.15&&Math.abs(h*t-c*i)<va+.16&&(d<0?r:a).push([d,l.h])}let o=0,s=0;for(let[l,c]of r)for(let[h,d]of a){
let u=(d-c)/(h-l),p=c-u*l;p>o&&(o=p,s=u)}return{alza:o,piega:Math.atan(s)}}function uv(n,e,t,i){let r=Ff(e);for(let a of n){if(a.fase==="dentro"){if(vb(
a,r),e==null||e<xa.crolla-.03+a.i*.055)continue;let v=1.8+3.2*a.sorte;Object.assign(a,{fase:"libera",a:xa.verso*.35+a.sbanda*.34,vx:v,vz:6.3-3.2*a.i/(xs-
1),vy:.5+.6*a.sorte,w:a.sbanda*.5})}if(!(t>0)||a.fase==="ferma"&&!(a.su&&a.su.fase!=="ferma")&&!i.some(v=>Math.abs(v.rx-a.x)<3&&Math.abs(v.rz-a.z)<3))
continue;let o=_l(a.x,a.z)?vi(a.x,a.z):-13,s=[];a.su=null;for(let v of n)if(v!==a&&v.fase!=="dentro"){let x=xb(a,v);if(!x)continue;let y=Bf(a,x[0])-Bf(
v,x[1]);(y>.05||y>-.05&&v.i<a.i)&&(s.push([x[0],Bf(v,x[1])+va*.9-o]),a.su=v)}let{alza:l,piega:c}=_b(a,s),h=o+va+l,d=a.su;if(a.y<h+.5){let v=yb(a,i);v>
0&&(a.fase="libera",v>2&&(a.vy=Math.max(a.vy,Math.min(3,.8+v*.22))))}let u=Math.cos(a.a),p=Math.sin(a.a),m=a.vx*u+a.vz*p,g=-a.vx*p+a.vz*u,f=a.y<=h+.01;
if(f&&(m*=Math.exp(-4.5*t),g*=Math.exp(-.55*t),g-=Math.sign(g)*Math.min(Math.abs(g),.9*t),a.w*=Math.exp(-3*t)),f&&d){let v=Math.sin(d.a-a.a)*Math.sign(
Math.cos(d.a-a.a));a.w+=ge(v*9,-3,3)*t*3,g+=(a.z>46.4?-5:5)*t}a.vx=u*m-p*g,a.vz=p*m+u*g,a.x+=a.vx*t,a.z+=a.vz*t,a.a+=a.w*t,a.giro+=g/va*t,(a.z<Vh.z0&&
a.vz<0||a.z>Vh.z1&&a.vz>0)&&(a.z=ge(a.z,Vh.z0,Vh.z1),a.vz*=-.4),Mb(a),a.vy-=Bn*t,a.y+=a.vy*t,a.p=c+(a.p-c)*Math.exp(-(a.y<h+1?13:4)*t),a.y<=h&&(a.y=Math.
min(h,a.y+6*t),a.vy=a.vy<-2.4?-a.vy*.32:0),f&&Math.hypot(a.vx,a.vz)<.04&&Math.abs(a.w)<.05&&Math.abs(a.p-c)<.01&&h-a.y<.01&&Object.assign(a,{fase:"fer\
ma",vx:0,vz:0,w:0,y:h,p:c})}}var Qn=F("#c9d0da"),tn=F("#d9a441"),Rl=F("#3a3a46"),Wh=F("#ff9aa8"),Gf=n=>[n,n,n],we=(n,...e)=>n?n.clone().multiply(W(...e)):W(...e);function Pl(n,e,t,i,r=26){
let a=e/2,o=new Float32Array((r+1)*18),s=new Float32Array(o.length),l=[],c=[],h=new Le;for(let d=0;d<=r;d++){for(let u of[1,0,.5,.5,.5,.5])l.push(d/r,
u);if(d){let u=d*6-6,p=u+6;c.push(u,u+1,p,p,u+1,p+1,u+2,p+2,u+3,p+2,p+3,u+3,u+4,u+5,p+4,p+4,u+5,p+5)}}return h.setAttribute("position",new ht(o,3)),h.
setAttribute("normal",new ht(s,3)),h.setAttribute("uv",new ve(l,2)),h.setIndex(c),h.userData.piega=d=>{let u=n/2,p=n/r*.5,m=0;for(let g=0;g<=r;g++){let f=(g/
r-.5)*n,v=d(f),x=Math.max(-u,f-p),y=Math.min(u,f+p),M=(d(y)-d(x))/(y-x),b=Math.hypot(1,M);for(let _=0;_<6;_++,m+=3)o[m]=f,o[m+1]=_===3||_===5?v-t:v,o[m+
2]=_===1||_>3?a:-a,s[m]=_<2?-M/b:0,s[m+1]=_<2?1/b:0,s[m+2]=_<2?0:_<4?-1:1}h.attributes.position.needsUpdate=h.attributes.normal.needsUpdate=!0},h.userData.
piega(i),h}function jh(n,e,t,i,r,a=!0,o=n){let s=(g,f)=>Array.from({length:6},(v,x)=>{let y=x/6*Ye+Ye/12;return[g,Math.cos(y)*i*f,Math.sin(y)*i*f]}),l=-t/
2,c=t/2,h=i*3.2,d=F("#f0c890"),u=(g,f,v,x,y,M)=>{let b=s(f,v),_=s(x,y);for(let S=0;S<6;S++){let T=(S+1)%6,w=M(S);g.quad(g.v3(e,b[T]),g.v3(e,b[S]),g.v3(
e,_[S]),g.v3(e,_[T]),w)}},p=g=>r.map(f=>f*[1.06,.92,.8,.8,.92,1.06][g]),m=a?i*1.9:0;u(n,l+m,1,c-h,1,p),u(o,c-h,1,c-h*.3,.34,()=>d),u(n,c-h*.3,.34,c,.02,
()=>a?Rl:r.map(g=>g*.8)),a?(n.da(e,new Oe(i*.96,i*.96,m*.62,12).rotateZ(Math.PI/2).translate(l+m*.72,0,0),Qn),n.da(e,new Oe(i*.9,i*.8,m*.5,12).rotateZ(
Math.PI/2).translate(l+m*.2,0,0),Wh)):n.poli(e,s(l,1),p(1))}function qh(n,e,t,i,r,a,o){n.da(e,ot(t,i,r,.16,.07,3),a,{ao:.7,su:1.05});let s=t*.52,l=-t/
2+s/2+.05;n.da(we(e,l,-.004,0),ot(s,i+.035,r+.03,.1,.02,2),o[0],{ao:.7}),o.slice(1).forEach((c,h)=>n.da(we(e,l-s*.22+h*s*.24,-.002,0),ot(s*.12,i+.05,r+
.04,.03,.01,1),c,{ao:.75}))}function Zh(n,e,t,i,r,a=Gf(.86)){let o=r*.62,s=i/2;n.prisma(t,[[-s,0],[s,0],[s,o*.78],[s*.7,o*.82],[-s*.7,o],[-s,o]],r,a,{
ao:.55}),e.da(we(t,s+.003,o*.4,0,0,0,-Math.PI/2),new zt(o*.28,14).rotateX(-Math.PI/2),[.03,.03,.04]),n.da(we(t,0,o*.9,0,.16,0,-.13),new ft(i*.74,.03,r*
.42),Gf(1.25)),n.da(we(t,.02,o*.96,0,0,0,-.13),new Oe(.11,.11,.04,12),tn);for(let l of[-1,1])for(let c=0;c<4;c++)e.box(we(t,-s*.5+c*s*.34,o*.25,l*r/2),
.05,o*.4,.02,Rl)}function Yh(n,e,t,i){e.cil(t,.05,.05,.34,8,Gf(1)),n.tornio(we(t,0,.22,0),[[0,0],[.21,.01],[.23,.06],[.13,.13],[.11,.34],[.19,.4],[.2,
.45],[.15,.5],[0,.51]],20,i,{ao:.75,su:1.1})}function Jh(n,e,t,i=2){let r=new zi(t,i),a=r.attributes.position,o=new L;for(let s=0;s<a.count;s++){o.fromBufferAttribute(
a,s);let l=o.clone().normalize(),c=.86+.2*Math.sin(l.x*7+1.3)*Math.sin(l.y*8+.4)*Math.sin(l.z*6.4+2)+.1*Math.sin(l.x*17+l.z*13);o.multiplyScalar(c),a.
setXYZ(s,o.x,o.y,o.z)}r.computeVertexNormals(),n.da(e,r,(s,l,c)=>{let h=.72+.5*(Math.hypot(s,l,c)/t-.72);return[h,h*.985,h*.95]})}var dv={x:76.8,z:20.1},Hf=new L,bb=new L,Kh=new Re,pv=new Re,Vf=new pt,Sb=new It(0,0,0,"YXZ"),Tb=new L(1,1,1),wb=9,$h=class{constructor(e,t,i=20,r=7){
let a=[];Object.assign(this,{n:i,l:r,p:new Float32Array((i+1)*r*3),q:new Float32Array((i+1)*r*3)});for(let s=0;s<i;s++)for(let l=0;l<r;l++){let c=s*r+
l,h=s*r+(l+1)%r;a.push(c,c+r,h,h,c+r,h+r)}let o=new Le;o.setAttribute("position",new ht(this.p,3)),o.setAttribute("normal",new ht(this.q,3)),o.setIndex(
a),this.m=new ye(o,t),Object.assign(this.m,{frustumCulled:!1,castShadow:!0,receiveShadow:!0}),e.add(this.m)}tendi(e,t,i,r,a,o){let{n:s,l,p:c,q:h}=this,
d=t.x-e.x,u=t.z-e.z,p=Math.hypot(d,u)||1,m=-u/p,g=d/p,f=0;for(let v=0;v<=s;v++){let x=v/s,y=Math.sin(Math.PI*x),M=i*(1-.35*y)+a*y*Math.sin(o*95),b=e.x+
d*x+m*M,_=e.z+u*x+g*M,S=ie(e.y,t.y,x)+a*.5*y*Math.cos(o*83);for(let T=0;T<l;T++){let w=T/l*Ye,E=Math.cos(w),A=Math.sin(w);c[f]=b+m*E*r,h[f++]=m*E,c[f]=
S+A*r,h[f++]=A,c[f]=_+g*E*r,h[f++]=g*E}}this.m.geometry.attributes.position.needsUpdate=this.m.geometry.attributes.normal.needsUpdate=!0}};function Ab(){
let n=new Se,e=F("#ffcf5e"),t=F("#20407f");return n.da(W(0,0,0),new Jt([[.01,0],[.08,.3],[.27,.95],[.22,1.35]].map(i=>new se(...i)),18).scale(1,1,.5),
e,{ao:.75,su:1.1}),n.da(W(0,.72,.135),new zt(.05,10),[.05,.04,.06]),n.tornio(null,[[.2,1.25],[.26,1.3],[.36,2.5],[.4,2.55]],24,F("#1c1c2a")),n.tornio(
null,[[.42,2.55],[.45,2.6],[.45,2.74],[.42,2.8]],24,e),n.tornio(null,[[.42,2.8],[.5,3.4],[.52,5],[.47,6.6],[.3,7.05],[0,7.1]],26,(i,r,a)=>{let o=.8+.5*
Math.abs(Math.sin(r*3.1+Math.atan2(a,i)*2+Math.sin(r*7)*.7));return t.map(s=>s*o)}),n.tornio(null,[[.525,4.7],[.545,4.74],[.545,4.9],[.525,4.94]],26,e),
n.geo()}function Eb(n,e){let t=F("#7a4dd8"),i=F("#ffd23f"),r=F("#d9b483"),a=e*.72;n.da(null,new Jt([[e*.42,0],[e*.97,0],[e,.03],[e,a-.03],[e*.97,a],[e*
.52,a],[e*.5,a-.02],[e*.42,a-.02],[e*.42,0]].map(o=>new se(...o)),36),(o,s,l)=>{let c=Math.hypot(o,l)/e,h=Math.atan2(l,o);return c<.51?r:c>.96&&Math.sin(
h*8)>.55?i:s>a*.9&&Math.sin(c*60+h)>.5?t.map(d=>d*.8):t},{ao:.7,su:1.05}),n.da(W(e*.86,.02,e*.62,-.5),new ft(e*.7,a-.05,.03).translate(0,a/2-.025,0),i,
{ao:.8})}function Cb(){let n=new Se,{r:e,h:t}=ma,i=F("#2bb3a6"),r=F("#fff4dc");return n.tornio(null,[[0,.01],[e-.08,.01],[e,.1],[e,.3],[e,.31],[e,t*.56],
[e,t*.56+.01],[e,t*.7],[e,t*.7+.01],[e,t-.22],[e,t-.21],[e,t-.06],[e-.03,t],[e-.1,t-.04],[e-.1,.2],[0,.2]],34,(a,o,s)=>Math.hypot(a,s)<e-.06?i.map(l=>l*
.5):o<.305||o>t-.215||o>t*.56+.005&&o<t*.7+.005?r:i,{ao:.75}),n.geo()}function fv(n){let{S:e}=n,t=n.mat.lucido,i=(q,N=t,Z=!0)=>{let ee=new ye(q,N);return ee.
castShadow=Z,ee.receiveShadow=!0,e.add(ee),ee},r=new Ct,{spesso:a,mezza:o}=Te,s=hi.x1-hi.x0,l=-Te.perno,c=(q,N)=>{let Z=new ye(q,N);return Z.castShadow=
Z.receiveShadow=!0,Z.frustumCulled=!1,r.add(Z),Z};c(Pl(s,o*2,a,()=>a,2),new _e({map:Gh(10,["#ffdf8a","#45290f","#f3b94a"],1024,392,{frecce:0}),roughness:.6,
envMapIntensity:.7})).position.x=l+s/2;let h=new Se;for(let q of[l+.16,l+s-.16])h.box(W(q,-.006,0),.34,a+.013,o*2+.02,tn,{ao:.7});h.cil(W(0,a,0),.34,.3,
.05,24,tn),h.cil(W(0,a+.05,0),.15,.13,.035,14,Qn),c(h.geo(),n.mat.cromo);let d=new Se;d.cil(W(Nr.d,a,Nr.v),.16,.16,.3,14,tn),d.cil(W(Nr.d,a,Nr.v),.24,
.2,.08,14,tn,{y0:.3});let u=c(d.geo(),t);r.position.set(Ml.x,hi.y,Ml.z),e.add(r);let p=new _e({color:"#e5342f",roughness:.5}),m=[new $h(e,p),new $h(e,
p)],g=i(gn(Array.from({length:12},(q,N)=>{let Z=N/12*Ye,ee=.5+.1*Math.sin(Z*2+1)+.05*Math.sin(Z*3);return[Math.cos(Z)*ee*1.25,.03*Math.sin(Z*2),Math.sin(
Z)*ee]}),.07,40,7,!0),p),f=new Se,v=new Se;Yh(f,v,null,F("#ff5a4d"));let x=new Ct;for(let[q,N]of[[f.geo(),t],[v.geo(),n.mat.cromo]]){let Z=new ye(q,N);
Z.castShadow=!0,x.add(Z)}e.add(x);let y=new Bi(e,new We({color:"#0c1458",transparent:!0,opacity:0,depthWrite:!1}),{spesso:0,alza:.03,giri:3,quota:kf}),
M=new Bi(e,n.mInchiostro,{spesso:.05,alza:.035,quota:kf}),b=new Bi(e,new We({color:"#2743c8",transparent:!0,opacity:0,depthWrite:!1}),{onde:0,spesso:.01,
foro:.88,giri:1,alza:.04,ordine:2,quota:kf}),_=i(Ab());_.visible=!1;let S=[0,1,2].map(()=>{let q=i(new gt(.17,12,9).scale(1,1.25,1),n.mInchiostro);return q.
visible=!1,q}),T=[0,1,2].map(()=>{let q=new ye(new er(.86,1,48).rotateX(-Math.PI/2),new We({color:"#8fb0ff",transparent:!0,opacity:0,depthWrite:!1}));
return q.renderOrder=3,e.add(q),{m:q,t:9}}),w=new Se;Jh(w,null,.62,3);let E=i(w.geo(),new _e({vertexColors:!0,roughness:.95}));E.visible=!1,Object.assign(
E.userData,{x:null,bagna:0});let A=ms.map((q,N)=>{let Z=new Se,ee=q.r;return q.tipo==="eraser"?qh(Z,null,ee*1.95,ee*1.6,ee*.95,F(N?"#fff8f0":"#ffb4bd"),
[F("#7a4dd8"),F("#fffaf0"),F("#ffd23f")]):q.tipo==="sharpener"?Zh(Z,Z,null,ee*1.95,ee*1.5,F("#21a99c")):Eb(Z,ee),i(Z.geo())}),C=new ye(Cb(),new _e({vertexColors:!0,
roughness:.28,side:bt}));C.castShadow=C.receiveShadow=!0,C.matrixAutoUpdate=!1,e.add(C);let U=new Se,V=new Se;jh(U,null,hn*2,va,[1,1,1],!1,V);let H=new on(
U.geo(),t,xs),G=new on(V.geo(),n.mat.opaco,xs);["#e5342f","#2f6fe0","#ffc531","#2fae66","#ff7a2f","#8a4fd8","#22b8cf","#ff6fa3","#f3efe6"].forEach((q,N)=>H.
setColorAt(N,new be(q)));for(let q of[H,G])q.castShadow=q.receiveShadow=!0,q.frustumCulled=!1,e.add(q);n.mosse={gira:r,gancio:u,fili:m,anello:g,pB:x,orlo:y,
macchia:M,avviso:b,penna:_,gocce:S,onde:T,palla:E,mobili:A,vaso:C,corpi:H,punte:G}}function kf(n,e){return Math.max(-.36,vi(n,e))}function zl(n,e,t,i=1){
let r=n.mosse.onde.reduce((a,o)=>o.t>a.t?o:a);Object.assign(r,{t:0,x:e,z:t,forza:i})}function Rb(n,e,t,i){let r=n.mosse,a=e.scatto,o=Wg(a);r.gira.rotation.
set(0,-o.gira,o.alza),r.gira.updateMatrixWorld();let s=Hf.set(ci.x,ci.y+.28,ci.z),l=bb.set(Nr.d,Te.spesso+.18,Nr.v).applyMatrix4(r.gira.matrixWorld),c=ge(
Math.hypot(l.x-s.x,l.z-s.z)/6,0,1),h=a>=bl.colpo,d=e.pizzico?.3*Math.exp(-e.pizzico.eta*5):a!=null?.05:0;if(r.fili.forEach((p,m)=>{p.m.visible=!h,h||p.
tendi(s,l,m?-.17:.17,ie(.1,.066,c),d,t+m*.4)}),r.anello.visible=h,r.gancio.visible=!h,h){let p=ge((a-bl.colpo)/.75,0,1),m=ci.y*(1-p)+.06+9*p*(1-p);r.anello.
position.set(ie(ci.x,dv.x,p),m,ie(ci.z,dv.z,p)),r.anello.rotation.set((1-p)*11,.6+p*4,(1-p)*5)}let u=ge((a??0)/.58,0,1);if(r.pB.position.set(hs.x-2.1*
u,4.2*u*(1-u)+.2*u,hs.z+2.5*u),r.pB.rotation.set(u*(Ye+1.35),0,u*(Ye+.4)),a!=null&&a<1&&!(r.fatto>=1)&&(r.fatto=1,i.schizzi(hs.x,.5,hs.z,10,"#ffe9c4",
3,4)),!(!(a>=bl.colpo)||r.fatto>=2)&&(r.fatto=2,!(a>1.5))){i.schizzi(hi.x1-.2,Te.alto+.1,Te.z+1,16,"#ffe9c4",4,3.4,1.2),i.schizzi(hi.x1-.2,Te.alto+.1,
Te.z-1,8,"#ff9aa0",4,3);for(let p=0;p<8;p++){let m=p%2?1:-1;i.nuvola(hi.x1-1+(p>>1)*.4,.5,Te.z+m*(Te.largo+.1),(p-4)*.2,m*2.2,.2,.6)}for(let p=0;p<3;p++)
zl(n,Kn.x-1.5+p*1.4,Kn.z+(p%2?-.6:.5),1+p*.15)}}function Pb(n,e,t,i){let r=n.mosse,a=e.inchiostro;if(!a){r.penna.visible=r.gocce[0].visible=r.gocce[1].
visible=r.gocce[2].visible=!1,r.orlo.via(),r.macchia.via(),r.avviso.via();return}let o=a.eta,s=vi(a.x,a.z),l=ae(o/.6),c=ae((o-2.7)/.7),h=[1.35,1.7,2.1];
if(r.penna.visible=o<3.5,r.penna.visible){let p=o>.6&&o<2.5?Math.sin(t*31)*.025:0,m=1.15+8*(1-l)+10*c+p;r.penna.position.set(a.x+(1-l)*3+c*4,s+m,a.z-(1-
l)*5-c*6),r.penna.rotation.set(-.72,0,-.42+p)}r.gocce.forEach((p,m)=>{let g=(o-h[m]+.4)/.4,f=ge((o-h[m])/.22,0,1);p.visible=g>0&&f<1,p.visible&&(p.position.
set(a.x+(m-1)*.22*f,s+ie(1.02,.1,f*f),a.z+m%2*.16*f),p.scale.setScalar(ae(ge(g,0,1))*(.8+m*.16)))});for(let p=0;p<3;p++)o>h[p]+.22&&!(a.viste>p)&&(a.viste=
p+1,o<h[p]+.6&&i.schizzi(a.x,s+.1,a.z,8,"#2f4fe0",3,2.6));e.viste=a.viste;let d=a.rx*(.35+.65*a.livello)*(a.livello>.01?1:0),u=(a.rz+.1)*a.livello;if(r.
macchia.stendi(a,d,u,.5+.5*a.livello),r.orlo.stendi(a,d?d+.1:0,u+.1),r.orlo.m.material.opacity=.55*ae(a.livello*3),o<2){let p=.9+.1*Math.sin(t*11);r.avviso.
stendi(a,a.rx*p,(a.rz+.1)*p),r.avviso.m.material.opacity=.8*ae(o/.25)}else r.avviso.via()}function zb(n,e,t){let i=n.mosse.palla,r=i.userData,a=e.palla;
if(i.visible=!!a&&a.eta>a.avviso-.75,!i.visible){Object.assign(r,{x:null,bagna:0,tuffa:!1});return}let o=ge((a.avviso-a.eta)/.75,0,1),s=.6,l=a.x-a.dx*
o*2.6,c=a.z-a.dz*o*2.6,h=l-r.x,d=c-r.z,u=r.x==null?0:Math.hypot(h,d);u>1e-4&&u<1.5&&i.quaternion.premultiply(Vf.setFromAxisAngle(Hf.set(d/u,0,-h/u),u/
s)),r.x=l,r.z=c;let p=Uh(l,c,-.3);r.bagna=ge(r.bagna+(p?.06:-.2),0,1),p&&!r.tuffa&&(r.tuffa=!0,zl(n,l,c,.8),t.schizzi(l,.2,c,16,"#2f4fe0",3,5)),i.position.
set(l,vi(l,c)+s+a.salto+3.5*o*(2-o)-1.1*r.bagna,c),i.scale.setScalar(1-ae(a.fuori))}function mv(n,e,t,i,r){let a=n.mosse;Rb(n,e,i,r),Pb(n,e,i,r),zb(n,
e,r);for(let c of a.onde){c.t+=t;let h=c.t/1.1;if(c.m.visible=h<1,!c.m.visible)continue;let d=(.3+1.9*Math.sqrt(h))*c.forza;c.m.position.set(c.x,.11,c.
z),c.m.scale.set(d,1,d),c.m.material.opacity=.6*(1-h)**1.5}a.mobili.forEach((c,h)=>{let d=e.mobili[h];c.visible=!!d,d&&(c.position.set(d.x,vi(d.x,d.z),
d.z),c.rotation.y=-d.a)});let o=Ff(e.crollo),s=Hh(o,0,0,0),l=xa.verso;a.vaso.matrix.makeRotationY(-l).multiply(Kh.makeRotationZ(-o.piega)).multiply(pv.
makeRotationY(l+o.rotola*.87)),a.vaso.matrix.setPosition(s.x,s.y,s.z);for(let c of e.matite)Vf.setFromEuler(Sb.set(0,-c.a,c.p)),Kh.compose(Hf.set(c.x,
c.y,c.z),Vf,Tb).multiply(pv.makeRotationX(c.giro)),a.corpi.setMatrixAt(c.i,Kh),a.punte.setMatrixAt(c.i,Kh);a.corpi.instanceMatrix.needsUpdate=a.punte.
instanceMatrix.needsUpdate=!0,e.crollo>=xa.crolla&&!a.crollato&&(a.crollato=!0,e.crollo<1.4&&r.schizzi(s.x+2,.3,s.z+.8,14,"#fff4dc",3,3))}function gv(n){
let e=n.mosse;Object.assign(e,{fatto:0,crollato:!1});for(let t of e.onde)t.t=wb;e.palla.userData.x=null}var vv=F("#a8703d"),Qh=F("#5b3520"),Il=F("#1c1c26"),Br=F("#fffaf0"),ki=(n,e=0)=>W(n.x,e,n.z,-(n.a||0)),Lb=()=>{let n=new Se,e=.055,t=[[.2,.03],[-.3,.03],
[-.42,-.05],[-.3,-.13],[.32,-.13],[.47,.01],[.32,.16],[-.36,.16],[-.52,.02],[-.4,-.2],[-.05,-.21]].map(([i,r],a)=>[i,e+(a>7?.05:a<2?.02:0),r]);return n.
da(null,gn(t,e,34,5),[1,1,1],{ao:.72,su:1.12}),n.geo()},xv=n=>{let e=new Se,t=40,i=[F("#c98f52"),F("#f2cf98"),F("#ffe3b4"),n],r=[.05,.2,.29,.37],a=[.2,
.11,.05,.02],o=(s,l)=>{let c=s/t*Ye*1.22,h=r[l]*(l>1?1+.05*Math.abs(Math.sin(c*9)):1);return[Math.cos(c)*h,.012+a[l]+c*.014,Math.sin(c)*h]};for(let s=0;s<
t;s++)for(let l=0;l<3;l++){let c=Math.sin(s/t*Ye*1.22*9)>0?.9:1.05,h=i[l].map(v=>v*c),d=i[l+1].map(v=>v*c),u=o(s,l),p=o(s+1,l),m=o(s+1,l+1),g=o(s,l+1),
f=l===2?n:d;e.tri(u,p,m,h,h,f),e.tri(u,m,g,h,f,f)}return e.geo()},Ob={graffetta:Lb,puntina:()=>{let n=new Se;return n.tornio(null,[[0,0],[.05,.02],[.05,
.07],[.17,.09],[.18,.12],[.1,.16],[.09,.25],[.15,.28],[.155,.31],[.12,.33],[0,.335]],14,(e,t)=>t<.08?[.8,.84,.9]:[1,1,1],{ao:.8,su:1.1}),n.geo()},molletta:()=>{
let n=new Se;n.prisma(W(0,0,0,Math.PI/2),[[-.17,0],[.17,0],[.05,.24],[-.05,.24]],.5,[1,1,1],{ao:.7});for(let e of[1,-1])n.da(W(0,.03,e*.16),gn([[-.12,
.01,0],[-.13,.02,e*.2],[-.07,.03,e*.36],[.07,.03,e*.36],[.13,.02,e*.2],[.12,.01,0]],.022,16,5),[1.9,2,2.1]);return n.geo()},gommina:()=>{let n=new Se;
return n.da(W(-.09,0,0),ot(.3,.3,.19,.07,.04,2),[1,1,1],{ao:.75}),n.da(W(.13,0,0),ot(.2,.29,.185,.06,.04,2),[1.25,1.25,1.25],{ao:.8}),n.geo()},trucioloRosso:()=>xv(
F("#e0353a")),trucioloBlu:()=>xv(F("#2f6fe0"))};function bv(n){n.mat.cromo.envMapIntensity=1.1,n.mat.cromo.roughness=.22,n.sera=[],n.legno=Jg();let e={
W:n,S:n.S,FO:n.FO,FL:n.FL,FC:n.FC,FN:n.FN,metti:n.metti};xt(61),Nb(e),Db(e),Ub(e),Bb(e),Fb(e),Gb(e),kb(e),Vb(e),Hb(e),Xb(e),jb(e),qb(e),Zb(e),fv(n),ra(
n,kh().pezzi,Ob,new _e({vertexColors:!0,roughness:.3,side:bt}),"#ffe9c4")}function yv({p:n,n:e,uv:t,c:i,ix:r},a,o,s){let l=n.length/3,c=new Ii(new Wt(
qn(a,s).map(([f,v])=>new se(f,-v)))).rotateX(-Math.PI/2),h=c.attributes.position,d=c.index.array,u=0;for(let f=0;f<h.count;f++)n.push(h.getX(f),0,h.getZ(
f)),e.push(0,1,0),t.push(h.getX(f)/14,-h.getZ(f)/14),i.push(1,1,1);for(let f of d)r.push(l+f);let p=n.length/3;for(let f=0;f<h.count;f++)n.push(h.getX(
f),-o,h.getZ(f)),e.push(0,-1,0),t.push(0,0),i.push(.05,.05,.05);for(let f=0;f<d.length;f+=3)r.push(p+d[f],p+d[f+2],p+d[f+1]);let m=[0,1,2,3,4].map(f=>{
let v=f/4*Math.PI/2;return[s-s*Math.sin(v),s*Math.cos(v)-s,1.3-.16*f,v]}).concat([[0,-o*.4,.62,1.57],[0,-o+.1,.42,1.57],[.12,-o,.2,2.4],[o,-o,.06,3.1]]),
g=m.map(([f])=>qn(a,f));a.forEach((f,v)=>{let x=(v+1)%a.length,y=a[x],M=Math.hypot(y[0]-f[0],y[1]-f[1]),b=(y[1]-f[1])/M,_=-(y[0]-f[0])/M,S=n.length/3;
m.forEach(([,T,w,E],A)=>{for(let[C,U]of[[g[A][v],u],[g[A][x],u+M]])n.push(C[0],T,C[1]),e.push(b*Math.sin(E),Math.cos(E),_*Math.sin(E)),t.push(U/14,A*.012+
.3),i.push(w,w,w)});for(let T=0;T<m.length-1;T++){let w=S+T*2;r.push(w,w+1,w+3,w,w+3,w+2)}u+=M})}var Xf=.36;function Nb({W:n,metti:e}){let t={p:[],n:[],
uv:[],c:[],ix:[]};yv(t,ss,1.25,.14);for(let s of ls)yv(t,qn(s.bordo,Xf),.3,.05);let i=new Le;for(let[s,l,c]of[["position",t.p,3],["normal",t.n,3],["uv",
t.uv,2],["color",t.c,3]])i.setAttribute(s,new ve(l,c));i.setIndex(t.ix);let r=new _e({map:n.legno,vertexColors:!0,roughness:.58,envMapIntensity:.8}),a=Uf,
o={velo:{value:Kg()},vk:{value:new wt(a.x0,a.z0,1/(a.x1-a.x0),1/(a.z1-a.z0))}};r.onBeforeCompile=s=>{Object.assign(s.uniforms,o),s.vertexShader=`varyi\
ng vec3 vP;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vP=position;`),s.fragmentShader=`varying vec3 vP;uniform sampler2D velo;uniform vec4 vk;
`+s.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
  if(vP.y>-.2){vec2 q=(vP.xz-vk.xy)*vk.zw;vec4 v=texture2D(velo,vec2(q.x,1.-q.y));vec3 c=pow(v.rgb/max(v.a,.004),vec3(2.2));
  diffuseColor.rgb=mix(diffuseColor.rgb,c,v.a);}`)},e(i,r)}var Mv=(n,e)=>{for(let t=1;t<e.length;t++){let[i,r,a]=e[t-1],[o,s,l]=e[t];i.forEach((c,h)=>{
let d=(h+1)%i.length;n.quad([o[d][0],s,o[d][1]],[o[h][0],s,o[h][1]],[c[0],r,c[1]],[i[d][0],r,i[d][1]],l,a)})}};function Db({FO:n,FL:e,FC:t}){let i=qn(
ss,1.3),r=Qh.map(c=>c*.7);Mv(n,[[i,-1.25,r],[i,-3,Qh.map(c=>c*.35)]]);for(let[c,h]of[[21,-7.4],[21,55.4],[60,55.4],[94.3,-7.4],[94.3,55.4]])n.box(W(c,
$t,h),1.5,-$t-1.25,1.5,Qh,{ao:.35,su:.8});let a=(c,h,d,u)=>{n.da(we(c,0,-.02,0,0,Math.PI/2),ot(h,d,.42,.2,.08),vv.map(p=>p*u),{ao:.8}),t.da(we(c,0,.2,
.62),new Oe(.1,.1,2.6,10).rotateZ(Math.PI/2),tn);for(let p of[-1,1])t.da(we(c,p*1.1,.2,.45),new Oe(.08,.08,.4,8).rotateX(Math.PI/2),tn)};n.box(W(86,$t+
.4,42),11.6,-$t-1.65,28,Qh,{ao:.35,su:.9});for(let c=0;c<3;c++)a(W(86,-4.7-c*3.75,56.02),10.9,3.4,.92-c*.16);let o=F("#2ba8a2"),s=o.map(c=>c*1.35),l=o.
map(c=>c*.42);for(let c of ls){Mv(e,[[qn(c.bordo,Xf),-.03,l],[qn(c.bordo,Xf-.04),0,s],[qn(c.bordo,.12),0,s],[qn(c.bordo,.03),-.04,s],[c.bordo,-.13,o],
[c.bordo,-.62,o.map(h=>h*.62)],[qn(c.bordo,.3),-.74,l]]),n.da(W(c.x,-3.3,c.z),ot(c.l-1.5,c.w-1.5,2.75,.3,.06),vv,{ao:.3,su:.62}),a(W(c.x,-2,c.z+c.w/2-
.74),c.l-2.3,2,1.02);for(let h of[-1,1])for(let d of[-1,1]){let u=W(c.x+h*(c.l/2-.85),$t,c.z+d*(c.w/2-.85),0,d*.045,-h*.045);e.cil(u,.3,.42,-$t-.7,14,
o,{ao:.3,su:.8}),n.cil(u,.5,.46,.5,14,Il),t.cil(u,.47,.47,.2,14,tn,{y0:-$t-1.6})}}}function Ub({W:n,S:e,FO:t,FL:i,FC:r,metti:a}){let o=nv();o.repeat.set(
16,13);let s=a(new $e(330,260).rotateX(-Math.PI/2),new _e({map:o,roughness:.8}),{ombra:!1});s.position.set(48,$t,20),n.pavimento=s.material;let l=a(new Oe(
12.5,12.7,.3,60).translate(0,.15,0),[new _e({color:"#8d3f2a",roughness:1}),new _e({map:iv(),roughness:1}),new _e({color:"#8d3f2a"})],{ombra:!1});l.position.
set(18.5,$t,15.5),l.rotation.y=.5;let c=new Se,h=F("#ee9a48"),d=F("#b55c24"),u=F("#fff0da"),p=vt(3.1,1.75,2.6,34,18),m=p.attributes.position;for(let x=0;x<
m.count;x++){let y=m.getX(x),M=m.getZ(x),b=.34*Math.exp(-((y-.5)**2+(M-.7)**2)*1.3);m.setY(x,Math.max(-.9,m.getY(x))*(1-b))}p.computeVertexNormals(),c.
da(W(0,.95,0),p,(x,y,M)=>{let b=Math.atan2(M-.5,x-.3),_=Math.hypot(x,M*1.15);return y>-.2&&_>.9&&Math.sin(b*11+_*.8)>.42?d:h},{ao:.6,su:1.05});let g=W(
1.5,1.42,1.75,-.55);for(let x of[-.55,.5])c.da(we(g,x,-1.1,.85,-.1),vt(.42,.3,.75,12,8),u);c.da(g,vt(1.12,.95,1,18,12),(x,y,M)=>M>.45&&y<.1?u:y>.5&&Math.
abs(Math.sin(x*6))>.75?d:h,{ao:.75});for(let x of[-1,1])c.da(we(g,x*.66,.82,-.1,x*.3,-.15,-x*.3),new fi(.42,.72,4),h),c.da(we(g,x*.66,.8,.06,x*.3,-.15,
-x*.3),new fi(.25,.5,4),Wh),c.da(we(g,x*.42,.06,.92,x*.35),new _t(.17,.035,5,10,Math.PI).rotateZ(Math.PI),Il);c.da(we(g,0,-.12,1.02),vt(.12,.09,.08,8,
6),Wh),c.da(null,gn([[-2.9,.6,-.3],[-3.2,.55,1],[-2.6,.5,2.3],[-1.2,.5,3],[.3,.5,3.25]],.44,24,9),x=>Math.sin(x*5.2)>.4?d:x>-.1?u:h,{ao:.75}),c.da(W(.3,
.5,3.25),vt(.5,.44,.44,10,8),u);let f=n.gatto=new ye(c.geo(),new _e({vertexColors:!0,roughness:.95}));f.position.set(18.6,$t+.3,13.4),f.rotation.y=.5,
f.scale.setScalar(1.15),f.castShadow=f.receiveShadow=!0,e.add(f);let v=W(17.5,$t,37.5);r.da(v,new Oe(2.6,2,4.8,26,5,!0).translate(0,2.4,0),Rl),r.da(we(
v,0,4.8,0),new _t(2.6,.13,8,30).rotateX(Math.PI/2),Qn);for(let[x,y,M,b]of[[17.4,$t+4.4,37.5,1.3],[12.6,$t+.7,41,.8],[6.2,$t+.7,25.5,.75],[2.4,$t+.7,31,
.8]])Jh(t,W(x,y,M,x,M),b)}function Bb({W:n,metti:e,FC:t,FO:i}){["#37dbca","#ff7160"].forEach((s,l)=>{let c=zf[l];e(Pl(c.l,c.w,.17,d=>Dh(c,d)),new _e({
map:Gh(10,["#ffd84f","#45290f","#ffbe32"],1024,330,{capi:s}),roughness:.5})).position.set(c.x,0,c.z)});let r=Pf,a=n.legno.clone();a.repeat.set(r.w/14,
r.l/14),a.offset.set(.1,.005),a.needsUpdate=!0;let o=e(Pl(r.w,r.l,.46,s=>Dh(r,s),32),new _e({map:a,color:new be(1.42,1.3,1.12),roughness:.5}));o.position.
set(r.x,0,r.z),o.rotation.y=-Math.PI/2;for(let s of[-1,1]){let l=W(r.x,r.h,r.z+s*(r.w/2-1.5));t.box(l,r.l-.1,.016,1.1,F("#6fb9c6")),t.box(l,r.l+.05,.3,
.9,F("#4a7f92"),{y0:-.31});for(let c of[-1.2,1.2])for(let h of[-.3,.3])t.cil(we(l,c,.012,h),.13,.12,.02,12,tn);i.box(W(r.x+s*(r.l/2-.16),r.h,r.z),.07,
.006,r.w-4.4,Br)}}function Fb({FO:n,FL:e,FC:t}){let{salita:i,sede:r,alto:a,largo:o}=Te,s=hi.y,l=F("#ef5f68"),c=F("#3d6bd0"),h=Math.atan(a/i);for(let[d,
u]of[[Te.x0,0],[Te.x1,Math.PI]]){let p=W(d,0,Te.z,u);n.prisma(p,[[0,0],[i,0],[i,a-.03],[i-.05,a-.012],[.02,.012]],o*2,l,{fianco:l.map(m=>m*.8),ao:.82}),
n.prisma(p,[[i,0],[i+r-.06,0],[i+r,.06],[i+r,s-.05],[i+r-.05,s],[i,s]],o*2,c,{fianco:c.map(m=>m*.8),ao:.6});for(let m=0;m<4;m++){let g=.45+m*.46;n.box(
we(p,g,a*g/i+.001,0,0,0,h),.09,.004,o*2-.7,l.map(f=>f*.55))}for(let m of[-1,1])n.box(we(p,i/2,a/2+.002,m*(o-.11),0,0,h),i/Math.cos(h)-.16,.005,.09,F("\
#ffc9c4"))}Yh(e,t,W(ci.x,ci.y,ci.z),F("#ffd23f"))}function Gb({W:n,FL:e,FC:t,metti:i}){let o=[],s=[],l=Kn;for(let H=0;H<=9;H++)for(let G=0;G<84;G++){let q=G/
84*Ye,N=1-(1-H/9)**2,Z=ro(q)*N;o.push(l.x+Math.cos(q)*Z,.012+.07*Math.sqrt(Math.max(0,1-N**14)),l.z+Math.sin(q)*Z)}for(let H=0;H<9;H++)for(let G=0;G<84;G++){
let q=H*84+G,N=H*84+(G+1)%84;s.push(q,N,q+84,N,N+84,q+84)}let c=io(Or,Or.l/2-.1,0),h=io(Or,Or.l/2+1.7,.1),d=2.05,u=ro(d)-.55,p=30,m={x:l.x+Math.cos(d)*
u,z:l.z+Math.sin(d)*u},g=o.length/3;for(let H=0;H<=p;H++){let G=H/p,q=1-G,N=c.x*q*q+2*h.x*q*G+m.x*G*G,Z=c.z*q*q+2*h.z*q*G+m.z*G*G,ee=2*q*(h.x-c.x)+2*G*
(m.x-h.x),Q=2*q*(h.z-c.z)+2*G*(m.z-h.z),j=Math.hypot(ee,Q),ne=.4+.22*G*G+.06*Math.sin(G*13)+1.5*ae((G-.62)/.38)**2;for(let[fe,le]of[[-1,.012],[-.6,.06],
[0,.075],[.6,.06],[1,.012]])o.push(N-Q/j*ne*fe,le,Z+ee/j*ne*fe);if(H)for(let fe=0;fe<4;fe++){let le=g+(H-1)*5+fe;s.push(le,le+1,le+5,le+1,le+6,le+5)}}
let f=new Le;f.setAttribute("position",new ve(o,3)),f.setIndex(s),f.computeVertexNormals();let v=n.mInchiostro=new Dt({color:"#1a2fae",roughness:.12,clearcoat:1,
clearcoatRoughness:.04,envMapIntensity:1.1,side:bt,emissive:"#101c7a",emissiveIntensity:.35});n.onde={value:0},v.onBeforeCompile=H=>{H.uniforms.ora=n.
onde,H.vertexShader=`varying vec3 vP;
`+H.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vP=(modelMatrix*vec4(position,1.)).xyz;`),H.fragmentShader=`varying vec3 vP;uniform float ora;
`+H.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
  {vec2 q=vP.xz;float s=sin(q.x*.8+sin(q.y*.7+ora*.25)*1.6)*cos(q.y*1.05-sin(q.x*.6-ora*.2)*1.4);
  diffuseColor.rgb*=mix(.5,1.35,smoothstep(-.8,.9,s));}`).replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
  {vec2 q=vP.xz;vec2 d=vec2(cos(q.x*1.7+ora*1.1+sin(q.y*1.3-ora*.6)*1.4),cos(q.y*2.1-ora*.9+sin(q.x*1.1+ora*.5)*1.6))*.05;
  normal=normalize(normal+(viewMatrix*vec4(d.x,0.,d.y,0.)).xyz);nonPerturbedNormal=normal;}`)},i(f,v,{ombra:!1}).renderOrder=1;let x=Or.r,y=F("#f7ecd6"),
M=F("#2a4cc4"),b=[.02,.04,.3],_=we(ki(Or),0,x*.99,0,0,.5,-Math.PI/2),S=H=>x*(1-.28*Math.abs(H+.1)**2.4),T=(...H)=>H.map(G=>[S(G),G]);for(let[H,G]of[[[
[0,-1.22],[.8,-1.22],[.88,-1.18],[S(-1.06),-1.06]],y],[T(-1.06,-.96,-.86),M],[T(-.86,-.7,-.5,-.3,-.1,.1,.3,.46),y],[T(.46,.54,.62),M],[[...T(.62,.7,.78),
[.82,.86],[.66,.93],[.59,1.02]],y],[[[.59,1.02],[.58,1.08],[.7,1.16],[.74,1.25],[.68,1.3],[.52,1.28]],M.map((q,N)=>ie(q,b[N],.5))],[[[.52,1.28],[.47,1.1],
[.48,.9],[0,.55]],b]])e.tornio(_,H,44,G);let w=new Wt;w.moveTo(0,.52),w.bezierCurveTo(.1,.24,.34,.08,.34,-.18),w.bezierCurveTo(.34,-.6,-.34,-.6,-.34,-.18),
w.bezierCurveTo(-.34,.08,-.1,.24,0,.52);let E=w.getPoints(14),A=we(_,0,-.14,0,-Math.PI/2+.5),C=(H,G)=>{let[q,N]=[E[G%E.length].x*H,(E[G%E.length].y+.12)*
H-.12];return e.v3(A,[q,N,Math.sqrt(S(N-.14)**2-q*q)+.012])};for(let H=0;H<4;H++)for(let G=0;G<E.length;G++)e.quad(C((H+1)/4,G+1),C((H+1)/4,G),C(H/4,G),
C(H/4,G+1),M);let U=Lf,V=W(U.x,0,U.z);t.da(V,new Oe(U.r,U.r,U.h-.08,44,1,!0).translate(0,U.h/2-.04,0),(H,G,q)=>tn.map(N=>N*(.72+.42*(Math.sin(Math.atan2(
q,H)*22)>0)))),t.tornio(V,[[U.r,U.h-.08],[U.r-.09,U.h],[U.r-.3,U.h],[U.r-.36,U.h-.05],[0,U.h-.05]],44,tn,{ao:.9})}var _v=(n,e,t)=>{let i=new Ii(la(n,e,
t),5).rotateX(-Math.PI/2),r=i.attributes.position,a=i.attributes.uv;for(let o=0;o<r.count;o++)a.setXY(o,r.getX(o)/n+.5,.5-r.getZ(o)/e);return i};function kb({
W:n,FO:e,FC:t,metti:i}){for(let[d,u,p,m,g]of[[pa,$g(pa.l,pa.w),.6,.92,.012],[fa,Qg(fa.l,fa.w),.05,.95,.01]]){let f=i(_v(d.l,d.w,p),new _e({map:u,roughness:m}),
{ombra:!1});f.position.set(d.x,g,d.z),f.rotation.y=-d.a}let r=Yg,a=.52,o=F("#fff8ea"),s=F("#262a44");for(let d=0;d<3;d++)for(let u=0;u<10;u++){let p=(d-
1)*a,m=(u-4.5)*a,g=Math.cos(r.a),f=Math.sin(r.a),v=(y,M)=>[r.x+y*g-M*f,.014,r.z+y*f+M*g],x=a/2;e.quad(v(p-x,m+x),v(p+x,m+x),v(p+x,m-x),v(p-x,m-x),(d+u)%
2?o:s)}let l=Sl,c=ki(l);e.da(we(c,.05,0,0),ot(l.l+.24,l.w+.24,.09,.3,.02),F("#1f8b93"),{ao:.7}),e.da(we(c,.12,.06,0),ot(l.l-.1,l.w-.1,l.h-.07,.12,.015),
Br,{ao:.72,su:1}),["#e4574c","#ffc531","#37c9b6"].forEach((d,u)=>e.box(we(c,l.l/2+.2,.1,-2.6+u*1.25),.5,.05,1,F(d)));let h=i(_v(l.l-.14,l.w-.14,.12),new _e(
{map:tv(),roughness:.95}),{ombra:!1});h.position.set(l.x+.12*Math.cos(l.a),l.h+.002,l.z+.12*Math.sin(l.a)),h.rotation.y=-l.a;for(let d=0;d<14;d++)t.da(
we(c,-l.l/2+.16,.17,(d-6.5)*.73),new _t(.3,.045,6,14),Qn);for(let d of gs){let u=ki(d);e.da(we(u,0,.024,0),new $e(d.l,d.w).rotateX(-Math.PI/2),Br);let p=(m,g,f)=>e.
da(we(u,0,.028,m),new $e(d.l-.12,f).rotateX(-Math.PI/2),g);p(-d.w/2+.36,F("#f0555a"),.045);for(let m=-d.w/2+.62;m<d.w/2-.1;m+=.25)p(m,F("#9cc3e8"),.028)}
Tl.forEach((d,u)=>{let p=ki(d),m=F(d.c),g=d.h-.03,f=9;e.da(p,ot(d.l,d.w,g,.06,.01),m.map(y=>y*.92),{ao:.55,su:1});let v=new $e(d.l,d.w*.97,1,f).rotateX(
-Math.PI/2),x=v.attributes.position;for(let y=0;y<x.count;y++){let M=x.getZ(y)/(d.w*.97)+.5;x.setY(y,g+.012+(M>.45?.5*((M-.45)/.55)**2:0)*.55)}v.computeVertexNormals(),
i(v.applyMatrix4(p),new _e({map:ev(u,d.c),roughness:.9,side:bt}))});for(let d of jg){let u=d.l/2,p=d.w/2,m=.56,g=new Wt([[-u,-p],[u,-p],[-u,p]].map(y=>new se(
...y)));g.holes.push(new _r([[-u+m+.1,-p+m],[-u+m+.1,p-m*2.5],[u-m*3.2,-p+m]].map(y=>new se(...y))));let f=i(es(g,.07,0),new Dt({color:d.c,transparent:!0,
opacity:.78,roughness:.12,clearcoat:1,depthWrite:!1}),{ombra:!1});f.position.set(d.x,.004,d.z),f.rotation.y=-d.a,f.renderOrder=1;let v=ki(d),x=F("#123\
a4a");for(let y=1;y<d.l/.2-1;y++)e.da(we(v,-u+y*.2,.08,p-(y%5?.1:.16)),new $e(.025,y%5?.16:.28).rotateX(-Math.PI/2),x);for(let y=1;y<d.w/.2-1;y++)e.da(
we(v,-u+(y%5?.1:.16),.08,p-y*.2),new $e(y%5?.16:.28,.025).rotateX(-Math.PI/2),x)}}function Vb({FL:n,FC:e,FO:t}){let i=W(Bh.x,0,Bh.z,-fa.a),r=F("#e2474\
a");[[-1.01,3.98,0],[1.82,3.29,1]].forEach(([a,o,s])=>{let l=Math.hypot(a,o),c=we(i,0,.03,0,Math.atan2(a,o));e.da(we(c,0,.04,l*.5),ot(.3,l*.92,.2,.1,.04),
Qn,{ao:.7}),n.da(we(c,0,.01,l*.36),ot(.56,l*.56,.3,.2,.08),r,{ao:.65,su:1.05}),e.cil(we(c,0,.02,l*.7),.16,.14,.34,16,tn),s?t.da(we(c,0,.14,l*.94,0,Math.
PI/2),new fi(.13,.5,6),F("#f0c890")):e.da(we(c,0,.12,l*.97,0,Math.PI/2),new fi(.05,.5,8),Qn)}),n.cil(i,.56,.56,.42,26,r,{ao:.6}),e.cil(i,.3,.27,.52,20,
Qn),e.da(we(i,0,.2,-.92,0,Math.PI/2),new Oe(.16,.16,.9,12),Rl)}function Hb({FO:n,FL:e,FC:t}){let i=ki(us),r=us.w/2,a=us.h,o=us.l/2,s=N=>1-.12*ae((-N-.2)/
2.2),l=(N,Z)=>{let ee=a;for(let Q=0;Q<9;Q++)ee=a*Math.sqrt(Math.max(0,1-(N/o/s(Z))**2-((Z-.32*ae(ee/a))/r)**2));return ee},c=vt(o,a,r,34,24),h=c.attributes.
position;for(let N=0;N<h.count;N++){let Z=h.getY(N),ee=h.getZ(N);Z<.06?h.setY(N,Z<0?0:.06):h.setZ(N,ee+.32*ae(Z/a)),h.setX(N,h.getX(N)*s(h.getZ(N)))}c.
computeVertexNormals(),e.da(i,c,(N,Z)=>Z<.3?F("#28c0b4"):F("#eee9f7"),{ao:.6,su:1.02});let d=N=>e.da(i,gn(N,.04,24,5),F("#4a4a6a")),u=(N,Z)=>d(Array.from(
{length:N+1},(ee,Q)=>{let[j,ne]=Z(Q/N);return[j,l(j,ne)+.012,ne]}));u(8,N=>[0,ie(-r*.8,-1.7,N)]),u(4,N=>[0,ie(-.5,-.05,N)]),u(12,N=>{let Z=ie(-o*.9,o*
.9,N);return[Z,-.05+Z*Z*.12]});let p=-1.1,m=Math.atan2(l(0,p+.2)-l(0,p-.2),.4),g=we(i,0,l(0,p),p,0,-m);e.da(we(g,0,-.12,0),ot(.5,1.25,.16,.24,.04),Il),
e.da(we(g,0,-.14,0),new Oe(.36,.36,.26,28).rotateZ(Math.PI/2),(N,Z,ee)=>Math.sin(Math.atan2(Z,ee)*14)>0?F("#5c6480"):F("#2a3048")),e.da(we(g,0,-.14,0),
new Oe(.37,.37,.07,28).rotateZ(Math.PI/2),F("#37dbca"));let{punti:f,r:v,nastro:x}=wl,y=F("#1fb7ab"),M=F("#0f6f78"),b=F("#8ff0e2"),_=N=>[N[0],v,N[1]];n.
da(null,gn(f.map(_),v,190,8),(N,Z,ee)=>{let Q=Math.sin((N-ee)*10)*Math.sin((N+ee)*10);return Q>.5?b:Q>-.2?y:M},{ao:.7});let S=(N,Z,ee)=>{let[Q,j]=[f[N],
f[Z]];e.da(null,gn([_(Q),_([Q[0]+(j[0]-Q[0])*ee,Q[1]+(j[1]-Q[1])*ee])],v+.09,2,10),Il)};S(0,3,1),S(f.length-1,f.length-4,1);let T=f.reduce((N,Z,ee)=>Math.
hypot(Z[0]-x[0],Z[1]-x[1])<Math.hypot(f[N][0]-x[0],f[N][1]-x[1])?ee:N,0),w=Math.atan2(f[T+1][1]-f[T-1][1],f[T+1][0]-f[T-1][0]);i=W(x[0],0,x[1],-w);let E=F(
"#ffd23f"),A=N=>.018+(v*2+.01)*ae(1-Math.abs(N)/.62),C=12,U=(N,Z)=>{let ee=(N/C-.5)*1.9;return n.v3(i,[Z*.78,A(ee),ee])};for(let N=0;N<C;N++)n.quad(U(
N+1,-1),U(N+1,1),U(N,1),U(N,-1),N%4===1?E.map(Z=>Z*.8):E);i=ki(Fh);let{l:V,w:H,h:G}=Fh;t.da(we(i,-V*.28,.05,0),ot(V*.5,H*.84,G-.12,.06,.03),Qn,{ao:.6}),
n.box(we(i,-V*.53,.14,0),.02,G*.42,H*.56,[.03,.03,.05]);for(let N of[-1,1])n.box(we(i,-V*.3,G-.075,N*H*.2),.22,.012,.18,[.05,.06,.1]);e.da(we(i,V*.2,0,
0),ot(V*.5,H,G,.16,.06),F("#2a3b63"),{ao:.6,su:1.1}),e.box(we(i,V*-.02,G-.008,0),.12,.014,H-.12,F("#37dbca")),e.da(we(i,V*.5,v,0),new Oe(.24,.32,.5,14).
rotateZ(-Math.PI/2),Il);let q=F("#ee3f38");e.da(null,gn(ga.punti.slice(1).map(N=>[N[0],ga.r,N[1]]),ga.r,120,8,!0),(N,Z)=>Z>ga.r*1.4?q.map(ee=>Math.min(
1,ee*1.25+.08)):q,{ao:.7})}function Xb({FL:n,FC:e}){let t=F("#2f63dd");for(let i of Of){let r=W(Nh,0,i.z),a=2.7,o=[[-.55,.62],[-.4,.7],[1.95,.2],[1.95,
.06],[-.42,.52],[-.42,-1.75],[1.9,-1.42],[1.9,-1.55],[-.4,-1.95],[-.55,-1.87]];n.prisma(r,o,a,t,{fianco:t.map(s=>s*.7),ao:.7});for(let s of[-1,1])n.da(
we(r,1.95,.14,s*.95),new Oe(.13,.13,.8,12).rotateX(Math.PI/2),t.map(l=>l*1.3));n.box(we(r,.75,.47,0,0,0,-.21),.16,.02,a-.5,t.map(s=>s*1.6)),e.da(r,gn(
[[1.95,.14,1.2],[1.4,.42,1.18],[-1.2,1.12,.92],[-2.6,1.4,.72],[-2.95,1.46,.3],[-2.95,1.46,-.3],[-2.6,1.4,-.72],[-1.2,1.12,-.92],[1.4,.42,-1.18],[1.95,
.14,-1.2]],.085,60,7),Qn)}}var Wb=[[1,1,1,1,1,1,1,1,1,1,1,1,1,2,1],[1.5,1,1,1,1,1,1,1,1,1,1,1,1,1.5,1],[1.75,1,1,1,1,1,1,1,1,1,1,1,2.25,1],[2.25,1,1,1,
1,1,1,1,1,1,1,1.75,1,1],[1.25,1.25,1.25,6.25,1,1,1,1,1,1]];function jb({W:n,S:e,FO:t,FL:i,metti:r}){let a=os,o=ki(a),s=(a.l-.5)/16,l=(a.w-.5)/5,c=[F("\
#f6eddc"),F("#e8623f"),F("#2f3f6e"),F("#f3b43f")];i.da(o,ot(a.l,a.w,.34,.4,.08),F("#39415f"),{ao:.5,su:1.1});let h=(m,g,f,v,x,y)=>{let M=f/2-.055,b=v/
2-.055,_=M-.13,S=b-.15,T=-.03,w=x,E=y.map(N=>N*.52),A=y.map(N=>N*1.06),C=y.map(N=>N*.93),U=(N,Z,ee)=>m.v3(g,[N,Z,ee]),V=[[-M,0,b],[M,0,b],[M,0,-b],[-M,
0,-b]].map(N=>U(...N)),H=[[-_,w,S+T],[_,w,S+T],[_,w,-S+T],[-_,w,-S+T]].map(N=>U(...N)),G=.09,q=[[-_+G,w-.035,S+T-G],[_-G,w-.035,S+T-G],[_-G,w-.035,-S+
T+G],[-_+G,w-.035,-S+T+G]].map(N=>U(...N));for(let N=0;N<4;N++){let Z=(N+1)%4;m.quad(V[N],V[Z],H[Z],H[N],E,y),m.quad(H[N],H[Z],q[Z],q[N],A,C)}m.quad(...q,
C)};Wb.forEach((m,g)=>{let f=-8*s;m.forEach((v,x)=>{let y=v*s,M=(g-2)*l,b=.44-g*.025,_=we(o,f+y/2,.33,M,0,(g-2)*.02);f+=y;let S=v>1&&v<6||x===m.length-
1?g===1||g===2?1:2:v>6?3:g===0&&x===0?1:0;if(h(t,_,y,l,b,c[S]),g===3&&x===12||g===4&&x>=7){let T=g===3?0:(x-8)*-Math.PI/2+Math.PI;t.da(we(_,0,b-.03,-.03,
g===3?0:[Math.PI/2,Math.PI,-Math.PI/2][x-7]),new Ii(new Wt([[-.2,-.1],[.2,-.1],[0,.2]].map(w=>new se(...w)))).rotateX(-Math.PI/2),F("#fff4dc"))}})});let d=n.
sottoTasti=new We({map:rv(),transparent:!0,opacity:0,blending:ea,depthWrite:!1}),u=new ye(new $e(a.l-.3,a.w-.3).rotateX(-Math.PI/2),d);u.position.set(
a.x,.37,a.z),e.add(u);let p=new ye(new $e(a.l+5,a.w+4.4).rotateX(-Math.PI/2),n.sottoAlone=n.alone("#7a6bff",0,n.sfTondo));p.position.set(a.x,.03,a.z),
p.renderOrder=2,e.add(p)}function qb({FO:n,FL:e,FC:t}){let i=[[F("#2f66d0"),Br,F("#ffd23f")],[F("#1d8f6a"),Br,F("#ffd23f")],[F("#c9365a"),Br,F("#2b2f5\
5")]],r=0;for(let a of fs){let o=ki(a),{l:s,w:l}=a;if(a.tipo==="pencil")jh(e,we(o,0,l*.433,0),s,l/2,F(s>6?"#f7b62b":"#e2413b"));else if(a.tipo==="eras\
er")qh(n,o,s,l,l*.6,r===1?F("#fff8f0"):r?F("#ffb4bd"):F("#fff8f0"),i[r%3]),r++;else if(a.tipo==="highlighter"){let c=F("#d8f23c"),h=l*.72;e.da(we(o,-s*
.13,0,0),ot(s*.74,l*.94,h,.5,.22,5),c,{ao:.62,su:1.05}),e.da(we(o,s*.355,0,0),ot(s*.29,l,h+.06,.4,.2,5),F("#2c3350"),{ao:.6,su:1.1}),e.da(we(o,s*.3,h+
.05,0),ot(s*.26,l*.2,.12,.06,.04,2),F("#4a5378")),e.da(we(o,-s*.17,h-.015,0),ot(s*.4,l*.52,.03,.2,0,4),Br);for(let d=0;d<3;d++)e.da(we(o,-s*.17,h+.016,
(d-1)*l*.15),ot(s*(.32-d*.06),l*.07,.012,.03,0,2),c)}else Zh(t,n,o,s,l)}}function Zb({W:n,S:e,FO:t,FL:i,FC:r,metti:a}){let o=ki(Zg),s=0,l=new L;[[8.4,
6.2,1.1,"#24406e",0],[7.7,5.6,.9,"#c93f38",.09],[6.9,5,1,"#e6a92f",-.12]].forEach(([N,Z,ee,Q,j])=>{let ne=we(o,0,s,0,j),fe=F(Q);t.da(ne,ot(N,Z,.14,.12,
.03),fe),t.da(we(ne,0,ee-.14,0),ot(N,Z,.14,.12,.03),fe,{ao:.9}),t.box(we(ne,.1,.12,-.06),N-.34,ee-.24,Z-.3,F("#f8ecd2"),{ao:.8,su:1}),t.da(we(ne,-N/2+
.1,ee/2,0),new Oe(ee/2,ee/2,Z,12,1,!1,Math.PI,Math.PI).rotateX(Math.PI/2).scale(.5,1,1),fe,{ao:.6});for(let le of[-1,1])r.box(we(ne,.1,ee-.002,le*(Z/2-
.5)),N-.9,.012,.07,tn);s+=ee});let c=we(o,.4,s,.3,.5),h=(N,Z,ee)=>t.v3(c,[N,Z,ee]),d=F("#f4fbff"),u=F("#a9d4f2");for(let N of[1,-1]){let Z=(ee,Q,j,ne)=>N>
0?t.tri(ee,Q,j,ne):t.tri(ee,j,Q,ne);Z(h(-1.1,.05,0),h(1.1,.05,0),h(1.9,.95,N*.1),d),Z(h(-1.1,.05,0),h(1.9,.95,N*.1),h(0,.78,N*.62),u),Z(h(-1.1,.05,0),
h(0,.78,N*.62),h(-1.9,.95,N*.1),d),Z(h(-.72,.72,N*.28),h(.72,.72,N*.28),h(0,1.9,0),u)}o=W(Nf.x,0,Nf.z),t.tornio(o,[[0,0],[1.42,0],[1.5,.12],[1.42,.2],
[.98,.2],[1.18,1.45],[1.36,1.47],[1.4,2],[1.24,2.02],[1.18,1.72],[0,1.72]],30,(N,Z,ee)=>Z>1.68&&Math.hypot(N,ee)<1.2?F("#4b2f22"):F("#d9744a"),{ao:.7}),
[[9,.3,1.5,.55],[7,.72,1.3,.5],[5,1.12,1.05,.42]].forEach(([N,Z,ee,Q],j)=>{for(let ne=0;ne<N;ne++){let fe=vt(ee*.5,.1,Q*.5,10,8),le=fe.attributes.position;
for(let R=0;R<le.count;R++){let P=le.getX(R)/ee+.5;le.setY(R,le.getY(R)*(1-P*.6)+P*P*.3),le.setZ(R,le.getZ(R)*(1.25-P))}fe.computeVertexNormals(),fe.translate(
ee*.5,0,0),t.da(we(o,0,1.75+j*.16,0,ne/N*Ye+j*.4,0,Z),fe,(R,P,z)=>{let O=R/ee;return(O>.9?F("#e06a5a"):Math.abs(z)>Q*.5*(1.1-O)*.8?F("#a8d98c"):F("#4f\
ae6d")).map(k=>k*(.7+.4*O))})}}),o=W(Df.x,0,Df.z,0);let p=we(o,0,1.62,0,0,-.24),m=F("#2fa7a0");i.da(p,new Oe(1.36,1.36,.95,36).rotateX(Math.PI/2),m,{ao:.7}),
r.da(we(p,0,0,.48),new _t(1.3,.11,10,40),tn);for(let N of[-1,1])r.da(we(p,N*.78,1.35,0,0,0,-N*.5),new gt(.58,18,8,0,Ye,0,Math.PI/2),tn,{ao:.8}),r.da(we(
p,N*.62,1.2,0,0,0,-N*.5),new Oe(.07,.07,.4,8),tn),r.da(we(o,N*.95,.3,.1,0,0,N*.4),new Oe(.12,.16,.75,10),tn);r.da(we(p,0,1.75,0),new _t(.42,.07,8,18,Math.
PI),tn);let g=n.quadrante=new Ct;g.applyMatrix4(we(p,0,0,.49));let f=new ye(new zt(1.24,40),new _e({map:ov(),roughness:.5}));f.receiveShadow=!0,g.add(
f);let v=(N,Z,ee,Q)=>{let j=new ye(new ft(Z,N,.03).translate(0,N*.38,0),new _e({color:ee,roughness:.4}));return j.position.z=Q,g.add(j),j};n.lancette=
[v(.72,.11,"#24305a",.03),v(1.02,.07,"#24305a",.05),v(1.1,.03,"#e8453c",.07)],e.add(g),o=W(Ur.x,0,Ur.z);let x=F("#f05a3c");i.tornio(o,[[0,0],[2.05,0],
[2.1,.12],[2.02,.34],[.5,.5],[0,.5]],40,x,{ao:.6,su:1.05});let y=[Ur.x,.5,Ur.z],M=[Ur.x-2.6,8.2,Ur.z-3.4],b=[Ur.x+1.4,14.4,Ur.z+2.6];for(let N of[-.2,
.2])r.da(null,gn([y,M].map(([Z,ee,Q])=>[Z+N,ee,Q]),.1,1,8),Qn),r.da(null,gn([M,b].map(([Z,ee,Q])=>[Z+N,ee,Q]),.1,1,8),Qn);for(let N of[y,M,b])i.da(W(...N),
vt(.42,.42,.42,16,12),x);let _=new L(.12,-.86,.5).normalize(),S=new Re().compose(l.set(...b),new pt().setFromUnitVectors(new L(0,-1,0),_),new L(1,1,1));
i.da(S,new Jt([[.42,.3],[.8,0],[1.1,-.9],[2.3,-2.9],[2.42,-3.1]].reverse().map(N=>new se(...N)),34),x,{ao:.85});let T=new Jt([[.4,.2],[.74,-.05],[1.02,
-.92],[2.22,-2.92],[2.42,-3.1]].map(N=>new se(...N)),34);n.paralume=new We({color:"#7a6a55",side:bt});let w=new ye(T,n.paralume);w.applyMatrix4(S),e.add(
w),n.lampadina=new We({color:"#d8cbb4"});let E=new ye(vt(.72,.8,.72,18,12),n.lampadina);E.applyMatrix4(S.clone().multiply(W(0,-1.7,0))),e.add(E);let A=new Oe(
2.3,9.5,14.5,44,1,!0).translate(0,-7.25-2.6,0);n.cono=n.alone("#ffd9a0",0,av());let C=new ye(A,n.cono);C.applyMatrix4(S),C.renderOrder=6,e.add(C),n.pozza=
n.alone("#ffc987",0,n.sfTondo);let U=new ye(new $e(46,38).rotateX(-Math.PI/2),n.pozza);U.position.set(57,.035,15),U.renderOrder=1,e.add(U);let V=new Se;
o=W(Al.x,0,Al.z),i.da(o,ot(Al.l,Al.w,.3,1.2,.1,6),F("#d9dce6"),{ao:.7}),r.box(we(o,0,.2,-.6,0,-.05),1.6,5.4,.5,Qn);let H=we(o,0,4.2,.1,0,-.06);V.da(we(
H,0,0,0,0,Math.PI/2),ot(26,14.6,.7,.7,.12,5).translate(0,0,-7.3),F("#e6e8f0"),{ao:.8}),a(V.geo(),n.mat.lucido,{ombra:!1}),n.schermo=new We({map:sv(640,
350)});let G=new ye(new $e(25,13.6),n.schermo);G.applyMatrix4(we(H,0,7.3,.72)),e.add(G),o=ki(ds),i.da(o,ot(ds.l,ds.w,ds.h,.5,.12,5),F("#3a3f63"),{ao:.55});
for(let[N,Z]of[[1.75,1.2],[3.85,.62]]){let ee=we(o,0,N,ds.w/2+.01);t.da(ee,new zt(Z,28),F("#171a2c")),r.da(ee,new _t(Z,.09,8,30),tn),t.da(we(ee,0,0,.02),
new gt(Z*.8,20,8,0,Ye,0,.7).rotateX(Math.PI/2).translate(0,0,-Z*.5),F("#4d5480"))}o=W(ps.x,0,ps.z),i.tornio(o,[[0,0],[1.02,0],[1.14,.1],[1.33,.7],[1.35,
2.5],[1.3,2.62],[1.22,2.5],[1.2,.9],[0,.7]],36,(N,Z)=>Z>1.1&&Z<1.5||Z>1.65&&Z<1.8?Br:F("#ee6b3a"),{ao:.7,su:1.04}),i.da(we(o,1.5,1.4,.1,-.1),new _t(.68,
.17,10,22),F("#ee6b3a")),i.da(we(o,0,2.2,0),new zt(1.2,30).rotateX(-Math.PI/2),F("#6e2f14"));let q=new Mr({map:n.sfTondo,color:"#ffffff",transparent:!0,
opacity:.2,depthWrite:!1});n.vapore=[0,1,2,3].map(N=>{let Z=new Qr(q.clone());return Z.renderOrder=6,e.add(Z),{s:Z,f:N/4}})}var Sv={sfondo:"#1d1418",strada:"#dcb489",nebbia:{colore:"#2a1c24",gara:[33,88],pano:[95,270]},cielo:["#eceeff","#b07a4e"],cieloSera:"#8d9cff",riflessi:{
fondo:"#5b4d4c",luci:[[-9,5,-2,.4,6,9,"#ffe4bd",6],[0,8,-2,5,.3,4,"#fff1d8",5],[8,4,-4,.4,4,7,"#a9c4ff",2],[0,3,-10,13,5,.4,"#ffd9b8",1.8],[0,-4,0,20,
.4,20,"#a87448",1]]},immagine:{soglia:[1.15,2.5],bagliore:[.18,.24],esposizione:.88,vignetta:.56,colore:1.14},ombre:{lato:24,su:22,giu:22,lontano:150,
pano:2.1},freccia:"#17c3b2",luci:[{cielo:.92,sole:3.3,colore:"#ffecd0",da:[-26,38,-20],ambiente:.26,sera:0},{cielo:.88,sole:3.4,colore:"#ffd9a6",da:[-32,
30,-18],ambiente:.27,sera:.05},{cielo:.9,sole:3.2,colore:"#ffae7c",da:[-33,25,-14],ambiente:.3,sera:.45},{cielo:.95,sole:2.9,colore:"#ffcf92",da:[3,42,
-20],ambiente:.34,sera:1}],pano:{largo:{centro:[47.8,25],raggio:66,quota:56,angolo:.03,oscilla:.1,guarda:[47.8,0,24],campo:42}},costruisci:bv,tracce:{
opaco:.36,colore:n=>{if(n.sup==="inchiostro"&&(n.sporca=1.8),n.c?.onBridge)return null;let e=n.sporca||0;return n.sporca=Math.max(0,e-.045),e>0?"#2238\
b8":n.deriva>.12&&n.speed>90?"#4a2c1a":null}},accendi(n,e){let t=e.sera;n.sottoTasti.opacity=.85*t,n.sottoAlone.opacity=.3*t,n.lampadina.color.setRGB(
ie(.7,3.2,t),ie(.6,2.6,t),ie(.46,1.6,t)),n.paralume.color.setRGB(ie(.2,1.5,t),ie(.15,1.05,t),ie(.1,.56,t)),n.cono.opacity=.2*t,n.pozza.opacity=.26*t,n.
schermo.color.setScalar(ie(.62,1.15,t)),n.pavimento.color.setScalar(ie(.62,.34,t))},prepara(n){let[e]=n.W.matAuto;e.color.setScalar(.9),e.envMapIntensity=
.55,e.roughness=.33,n.W.contorno.uniforms.s.value=.0021,n.W.contornoForte.uniforms.s.value=.0034},nuova(n){gv(n.W)},anima(n,e,t,i,r){n.onde.value=i,mv(
n,e,t,i,r);let a=16+4.5*e.avanzata,[o,s,l]=n.lancette;o.rotation.z=-a/12*Math.PI*2,s.rotation.z=-(a%1)*Math.PI*2,l.rotation.z=-Math.floor(i)/60*Math.PI*
2;let c=Math.sin(i*1.5);n.gatto.scale.set(1.15+.012*c,1.15+.035*c,1.15+.012*c);for(let h of n.vapore){let d=(h.f+i*.13)%1,u=h.f*9;h.s.position.set(ps.
x+Math.sin(u+d*4)*(.3+d*.6),2.4+d*4.6,ps.z+Math.cos(u*1.7+d*3)*.4),h.s.scale.setScalar(1+d*2.2),h.s.material.opacity=.22*Math.sin(Math.PI*d)}for(let h of e.
cars){if(h.tonfo){h.tonfo=!1;for(let d=0;d<9;d++)r.nuvola(h.rx+Math.cos(d*.7)*.5,$t+.2,h.rz+Math.sin(d*.7)*.5,Math.cos(d*.7)*3.4,Math.sin(d*.7)*3.4,.55,
.8);r.schizzi(h.rx,$t+.3,h.rz,14,"#e8c79a",5,5)}if(h.tuffa&&(h.tuffa=!1,h.sporca=2.4,zl(n,h.rx,h.rz,.7),zl(n,h.rx,h.rz,1),r.schizzi(h.rx,.2,h.rz,26,"#\
2f4fe0",3.4,6,1.1),r.schizzi(h.rx,.2,h.rz,10,"#a9beff",2.6,5)),h.atterra&&!h.cade&&!h.via)for(let d of[-1,1])r.nuvola(h.rx-Math.sin(h.ra)*d*.3,h.rh+.08,
h.rz+Math.cos(h.ra)*d*.3,-Math.sin(h.ra)*d*1.4,Math.cos(h.ra)*d*1.4,.13,.34);h.sup!==h.supPrima&&(h.supPrima=h.sup,h.sup==="inchiostro"&&r.schizzi(h.rx,
h.rh+.15,h.rz,14,"#2f4fe0",3.4,3.4))}}};var wv=1.4,Yb=.63,Tv=1.05,Jb=wv-Yb;function Kb(n,e,t){let i=n.def;return{x:i.x/45,z:i.y/45,a:i.a,rx:i.rx/45,rz:i.ry/45,i:3+(i.p*1e3|0)%17,eta:t-n.at,livello:e?.
level||0}}function $b(n,e,t){let i=n.def,r=i.side||1,a=-Math.sin(i.a)*r,o=Math.cos(i.a)*r,s=i.travel/45,l=t-n.at,c=e?e.x/45:i.x/45-a*s,h=e?e.y/45:i.y/
45-o*s;return{x:c,z:h,dx:a,dz:o,eta:l,avviso:i.warning,salto:(e?.hop||0)/45*2.4,fuori:ge((l-i.warning-i.duration+.4)/.4,0,1)}}var Av={nuova(n,e,t){Object.
assign(n,{mobili:[],mobiliGioco:(e.deskProps||[]).filter(i=>i.movable),matite:Xh(t),scatto:null,crollo:null,pizzico:null,inchiostro:null,palla:null,macchiaDa:null,
viste:0})},quadro(n,e,t){let i=window.TTREnvironmentEvents,r=e.environmentEvents,a=r?.active,o=a?.def?.kind,s=e.regole3d;n.ora=e.time,n.inchiostro=o===
"ink"?Kb(a,i.zone(r),r.elapsed):null,o==="ink"&&n.macchiaDa!==a.at&&(n.macchiaDa=a.at,n.viste=0),n.palla=o==="paper"?$b(a,i.zone(r),r.elapsed):null,n.
mobili=n.mobiliGioco.map(l=>({x:l.x/45,z:l.y/45,a:l.a})),n.scatto=s?s.mossa==null?null:e.time-s.mossa:99,n.crollo=s?.pioggia==null?null:e.time-s.pioggia,
n.pizzico=s?.pizzico&&e.time-s.pizzico.t<1.2?{...s.pizzico,eta:e.time-s.pizzico.t}:null},olio(n){if(!n.deskDeck)return null;let e=n.x/45-Te.x0,t=cs(e),
i=.5;return{y:t+.02,pende:Math.atan2(cs(e+i)-cs(e-i),2*i)}},mobili(n,e){uv(n.matite,n.crollo,e,n.cars)},quota(n,e,t,{vola:i,u:r,terra:a},o){let s=n.prima,
l=e.tableFalling||0;if(n.sup=null,l>0){n.cade=n.sotto=!0,n.grazia=0,s.giu>0||Object.assign(s,{vx:n.vxu,vz:n.vzu,h0:n.rh});let h=!(s.giu>0);if(s.giu=l,
o.ora-(e.tuffo3d??-9)<Tv+.2){let m=Tv-l;if(h){n.tuffa=!0;let g=n.rz-Te.z,f=Te.mezza+.6-Math.abs(g);s.scosta=f>0&&n.rx>Te.x0&&n.rx<Te.x1?Math.sign(g)*f:
0}return n.rz+=s.scosta*ae(m/.2),n.pend=-.5*ae(m/.35)+.12*Math.sin(m*9),n.piega=.3*Math.sin(m*7)*ae(m/.3),n.via||(n.via=m>.86),ie(s.h0,.02,ge(m/.16,0,
1)**2)-.62*ae((m-.14)/.7)}let d=wv-l,u=ge(d/Jb,0,1),p=.62*d*(1-.35*u);return n.rx+=s.vx*p,n.rz+=s.vz*p,n.pend=-1.2*ae(u*1.4)*(1-ae((u-.86)/.14)),n.piega=
(e.id%2?1:-1)*2.6*u*(1-ae((u-.86)/.14)),u>=1&&!s.tonfo&&(s.tonfo=!0,n.tonfo=!0),ie(s.h0,$t+.02,u*u)}if(s.giu=0,s.tonfo=!1,n.appoggiata=n.inAlto=!1,e.onBridge){
let h=n.rx-Te.x0,d=Math.min(h,Te.lungo-h);return n.appoggiata=!i,n.inAlto=i||d>Te.salita,cs(h)+(i?.5*4*r*(1-r):0)}e.environmentContact==="ink"&&(n.sup=
"inchiostro");let c=i?0:(e.d4?.z||0)/45;return c>.012&&(n.aria=n.inAlto=!0,n.pend=ge(e.d4.vz/45*.03,-.16,.16)),Math.max(a,-.4)+(i?.7*4*r*(1-r):c)},suolo(n,e,t,i){
let r=vi(n,e),a=n-Te.x0;return!t.c.onBridge||i.scatto==null?r:a>Te.salita&&a<Te.lungo-Te.salita&&Math.abs(e-Te.z)<Te.mezza+.1?Te.alto:r}};var Ev={T:Ef,terreno:vi,scena:Sv,stato:Av,telecamera:{gradi:48,distanza:26,campo:31},prova:{da:{x:3150,y:900,a:0},stato:{mobili:ms.map((n,e)=>({x:66+e*
2,z:25,a:0})),matite:Xh(()=>.5),scatto:.3,crollo:null,pizzico:null,ora:0,viste:0,inchiostro:{x:Te.x0+9,z:24,a:0,rx:2,rz:1,i:4,eta:1.6,livello:.8},palla:{
x:67,z:19,dx:1,dz:0,eta:3,avviso:2,salto:0,fuori:0}}}};var{track:St}=globalThis.TTRBathG41,Lt=n=>n/45,_a=n=>({x:Lt(n.x),z:Lt(n.y)}),sr=Lt(St.laneHalf),jf=Sr(St.anchors.map(([n,e])=>[Lt(n),Lt(e),sr])),{P:ba,
N:Vi}=jf,wA={x1:Lt(St.world.w),z1:Lt(St.world.h)},Qb=n=>ba[Math.round(n*Vi)%Vi],qf=(n,e)=>{let t=1e9;for(let i of ba)t=Math.min(t,(i.x-n)**2+(i.z-e)**
2);return Math.sqrt(t)},bs=(n,e,t)=>{let i=Math.cos(n.a||0),r=Math.sin(n.a||0),a=e-n.x,o=t-n.z;return{u:a*i+o*r,v:-a*r+o*i}},Gr=(n,e,t)=>{let i=Math.cos(
n.a||0),r=Math.sin(n.a||0);return{x:n.x+e*i-t*r,z:n.z+e*r+t*i}},Rn={x0:-8,x1:88,z0:.5,z1:53},Sa=Rn.z0,Hi=-15,Xi=Lt(300),Et={x:Lt(1840),z:Lt(1545),rx:Lt(
1180),rz:Lt(805)},tu=.42,ya=.925,De={..._a(St.pool),r:Lt(St.pool.rx+14)},xi=_a(St.drain),eu=-1.5,Ms=-2.8,Qt=-1.54,Ss=(n,e)=>Math.hypot((n-Et.x)/Et.rx,
(e-Et.z)/Et.rz),eS=(n,e)=>{let t=Et.rx*ya,i=Et.rz*ya,r=Et.z-De.z,a=(n/t)**2+(e/i)**2,o=e*r/i**2;return(o+Math.sqrt(o*o-a*((r/i)**2-1)))/a},tS=n=>n<0?ie(
.66,.95,ae(-n)):ie(.66,.085,ae(n*1.5)),Cv=.3;function qt(n,e){let t=Ss(n,e);if(t>=1)return 0;if(t>ya)return tu*ae((1-t)/.055);let i=n-De.x,r=e-De.z,a=Math.
hypot(i,r);if(a<=De.r){let h=n-xi.x,d=e-xi.z,u=Math.hypot(h,d);if(u<1e-6)return Ms;let p=h/u,m=d/u,g=xi.z-De.z,f=-m*g+Math.sqrt(De.r**2-(p*g)**2);return ie(
Ms,eu,Math.min(1,u/f)**1.7)}let o=i/a,s=r/a,l=ge((a-De.r)/(eS(o,s)-De.r),0,1),c=tS(s);return eu+(tu-eu)*(Cv*l+(1-Cv)*ae((l-1+c)/c))}var Zf=(n,e,t=0)=>Math.
hypot(n-De.x,e-De.z)<De.r+t,ys=St.brush,yt={..._a(ys.P),a:Math.atan2(ys.Q.y-ys.P.y,ys.Q.x-ys.P.x),lungo:Lt(ys.length),alto:1.2,entra:-.045,stretta:.116,
da:St.brushStart,fino:St.brushEnd,guida:.26},so=(n,e)=>{let{u:t,v:i}=bs(yt,n,e);return{u:t/yt.lungo,v:i}},Rv=n=>{n=ge(n,0,1);let e=.14;return n<e?n*n/
(2*e*(1-e)):n>1-e?1-(1-n)**2/(2*e*(1-e)):(n-e/2)/(1-e)},lo=n=>n<=yt.entra||n>=1?0:yt.alto*Rv((n-yt.entra)/(yt.da-yt.entra))*Rv((1-n)/(1-yt.fino)),Ta=n=>{
if(n>=yt.stretta)return Lt(St.brushRampHalf(n))+.04;let e=ge((n-yt.entra)/(yt.stretta-yt.entra),0,1);return ie(sr,Lt(St.brushRampHalf(yt.stretta))+.04,
.55*e+.45*ae(e))},Yf=(n,e,t=0)=>n>yt.entra&&n<1&&Math.abs(e)<=Ta(n)+t,oo={da:.765,fino:.868,alte:.09},ar={lungo:Lt(St.shortcutLength),mezza:n=>Lt(St.shortcutHalfAt(
n))},lr=n=>{let e=St.shortcutPoint(n),t=St.shortcutTangent(n);return{..._a(e),a:t,nx:-Math.sin(t),nz:Math.cos(t)}},Nv=(n,e)=>{let t=St.shortcutNearest(
{x:n*45,y:e*45});return{t:t.t,d:Lt(t.distance)}},Ma=(()=>{let n=i=>{let r=lr(i);return qf(r.x,r.z)>sr-.15},e=0,t=1;for(;!n(e);)e+=.002;for(;!n(t);)t-=
.002;return[e,t]})(),nS=n=>{let e=lr(n),t=qt(e.x,e.z),i=De.r-Math.hypot(e.x-De.x,e.z-De.z);return ie(t+.09,Qt+.36,ae((i+.4)/1.5))},Pv=Array.from({length:129},
(n,e)=>nS(e/128)),Ll=n=>{let e=ge(n,0,1)*128,t=Math.min(127,Math.floor(e));return ie(Pv[t],Pv[t+1],e-t)},zv=Array.from({length:129},(n,e)=>lr(e/128));
function nu(n,e,t){if(n<30||n>54||e<25||e>36)return null;let i=0,r=1e9,a=c=>{let h=zv[c],d=(h.x-n)**2+(h.z-e)**2;d<r&&(r=d,i=c)};for(let c=8;c<=120;c+=
8)a(c);for(let c=i-7,h=i+7;c<=h;c++)a(ge(c,0,128));let o=zv[i],s=(i+((n-o.x)*Math.cos(o.a)+(e-o.z)*Math.sin(o.a))/(ar.lungo/128))/128,l=Math.abs((n-o.
x)*o.nx+(e-o.z)*o.nz);return s<Ma[0]||s>Ma[1]||l>ar.mezza(s)+.05||!t&&s>or[0]&&s<or[1]?null:Ll(s)}var iu=(n,e={})=>({..._a(n),a:n.a,l:Lt(n.rx)*2,w:Lt(
n.ry)*2,...e}),wa=iu(St.sponge,{h:.4}),yi=St.cotton.map(n=>iu(n,{h:.2})),ru=iu(St.puddles[0]),Ts={..._a(St.swab),a:St.swab.a,l:Lt(St.swab.half)*2,r:.13,
testa:.27,lunga:1.25},au={x:19.7,z:14.75,a:-.09,l:5.7,r:.13,testa:.27,lunga:1.25},Mn={...iu(St.towel),lancio:Lt(St.towel.rx)*.56,cima:.98,orlo:.13};function ws(n,e){
let t=Gr(Mn,n,e),i=qt(t.x,t.z);if(n>Mn.lancio)return i+Mn.orlo;let r=(n+Mn.l/2)/(Mn.lancio+Mn.l/2);return Math.max(i+Mn.orlo,ie(i+.05,Mn.cima,ae(r*.5)*
2))}var Iv=(n,e,t,i)=>{let{u:r,v:a}=bs(n,e,t),o=Math.min(n.l/2-Math.abs(r),n.w/2-Math.abs(a));return o>-i?n.h*ae((o+i)/i):0},Lv=(n,e,t)=>{let{u:i,v:r}=bs(
n,e,t),a=n.l/2-Math.abs(i);if(a<0||Math.abs(r)>.5)return 0;let o=a<n.lunga?n.testa:n.r;return 2*o*ae((o+.3-Math.abs(r))/.3)};function ei(n,e){let t=qt(
n,e);if(e<21&&n>42){let{u:i,v:r}=so(n,e);if(Yf(i,r))return lo(i)+(i>oo.da&&i<oo.fino&&Math.abs(r)<.8?oo.alte:0)}if(n<21&&e>26){let{u:i,v:r}=bs(Mn,n,e);
if(Math.abs(r)<=Mn.w/2&&Math.abs(i)<=Mn.l/2)return ws(i,r)}if(n<30&&e>30)return t+Iv(wa,n,e,.45);if(n>60)for(let i of yi){let r=Iv(i,n,e,.35);if(r)return t+
r}return e<16&&n<28?t+Math.max(Lv(Ts,n,e),Lv(au,n,e)):t}for(let n of ba)n.h=ei(n.x,n.z);var ou=St.soaps.map(n=>({..._a(n),r:Lt(n.r),h:.78})),Jf=St.bottles.
map(n=>({..._a(n),r:Lt(n.r),tipo:n.variant})),Fr={x:Et.x,z:14.5,r:1.35,h:3.3,bocca:{x:Et.x,y:1.75,z:19.35}},Kf=[-1,1].map(n=>({x:Fr.x+n*3.35,z:Fr.z-.25,
r:.95,caldo:n<0})),$f={x:11.6,z:47.2,a:-.31,l:14,w:3.6},Qf={x:67,z:47.6,a:.06,l:11,w:4},_s={x:74.3,z:9.6,r:2.7},it={x:62.6,z:19.4,r:1.2,h:3.1,a:1.92},
su={lunga:5.2,larga:3.4,chiude:{x:Lt(2169),z:Lt(1288),a:1.71},riposa:{x:38.1,z:24.3,a:.12}},AA=[-1.5,0,1.5].map(n=>({...Gr(su.chiude,n,0),r:n?1.35:1.7})),
or=(()=>{let n=i=>{let r=lr(i);return!Zf(r.x,r.z,.11)},e=.05,t=.95;for(;n(e);)e+=.001;for(;n(t);)t-=.001;return[e,t]})(),Pn={getto:.25,parte:.35,arriva:1.5,
sale:.6,durata:1.2,finito:1.8},Ov=(n,e,t=n.l)=>{let i=t-2*e,r=Math.max(1,Math.ceil(i/e));return Array.from({length:r+1},(a,o)=>({...Gr(n,(o/r-.5)*i,0),
r:e}))},em=[10.6,13.4,16.2].map(n=>({x:n,z:3.05,r:.74})),EA=[...Jf.map((n,e)=>({x:n.x,z:n.z,r:[2.24,1.99,1.3][e]})),{...Fr},...Kf,...em,{..._s,r:_s.r*
1.05},...Ov($f,1.8),...Ov(Qf,1.9)].map(({x:n,z:e,r:t})=>({x:n,z:e,r:t})),CA={x:it.x+Math.cos(it.a)*(it.r+it.h/2),z:it.z+Math.sin(it.a)*(it.r+it.h/2),r:1.55},
Wf=Qb(0),Dv={x:Wf.x,z:Wf.z,a:Wf.a};var lu=(n,e,t,i,r,a=0,o=Ye)=>{n.beginPath(),n.arc(e,t,i,a,o),r&&(n.fillStyle=r,n.fill())},Uv=()=>je(512,512,(n,e)=>{n.fillStyle="#e4fbff",n.fillRect(0,
0,e,e),n.lineCap="round";let t=[];for(let[i,r,a]of[[60,30,46],[170,16,28],[520,6,14]])for(let o=0;o<i;o++)t.push([$()*e,$()*e,r+$()*(a-r)]);for(let[i,
r,a]of t)for(let o of[-e,0,e])for(let s of[-e,0,e]){let l=i+o,c=r+s;if(l<-a-4||l>e+a+4||c<-a-4||c>e+a+4)continue;let h=n.createRadialGradient(l-a*.3,c-
a*.35,a*.1,l,c,a);h.addColorStop(0,"#ffffff"),h.addColorStop(.62,"#f3fdff"),h.addColorStop(.9,"#c3ecf8"),h.addColorStop(1,"#8fd0e6"),lu(n,l,c,a,h),n.strokeStyle=
"rgba(70,160,196,.55)",n.lineWidth=Math.max(1,a*.06),n.stroke(),n.strokeStyle="#ffffff",n.lineWidth=Math.max(1,a*.13),n.beginPath(),n.arc(l,c,a*.7,3.5,
4.8),n.stroke(),n.lineWidth=Math.max(1,a*.08),n.beginPath(),n.arc(l,c,a*.72,.4,1.5),n.stroke(),lu(n,l-a*.28,c-a*.4,a*.14,"#ffffff")}},{rep:!0}),cu=n=>je(
512,256,(e,t,i)=>{e.scale(.5,.5),t*=2,i*=2,e.fillStyle="#fbfdff",e.fillRect(0,0,t,i);let r=t/2,a=i/2;if(n==="arancia"){e.fillStyle="#ffb13d",e.fillRect(
0,0,t,26),e.fillRect(0,i-26,t,26),lu(e,r,a,176,"#ff7f1f"),lu(e,r,a,150,"#ffe9bd");for(let o=0;o<9;o++)e.save(),e.translate(r,a),e.rotate(o/9*Ye),e.fillStyle=
"#ff9a2b",e.beginPath(),e.moveTo(0,-18),e.lineTo(40,-118),e.quadraticCurveTo(0,-148,-40,-118),e.closePath(),e.fill(),e.restore();e.fillStyle="#3fae5a",
e.beginPath(),e.ellipse(r+118,a-166,74,30,-.6,0,Ye),e.fill()}if(n==="goccia"){e.fillStyle="#d9ccf7",e.fillRect(0,0,t,20),e.fillRect(0,i-20,t,20),e.fillStyle=
"#2f8fe0";let o=(s,l,c)=>{e.beginPath(),e.moveTo(s,l-170*c),e.bezierCurveTo(s+60*c,l-60*c,s+120*c,l,s+120*c,l+62*c),e.bezierCurveTo(s+120*c,l+190*c,s-
120*c,l+190*c,s-120*c,l+62*c),e.bezierCurveTo(s-120*c,l,s-60*c,l-60*c,s,l-170*c),e.fill()};o(r,a,1),e.fillStyle="#8fd0ff",o(r-34,a+60,.34);for(let s of[
-1,1])e.fillStyle="#b7a2ee",o(r+s*210,a+60,.42)}if(n==="foglia"){e.fillStyle="#bfe8c8",e.fillRect(0,0,t,20),e.fillRect(0,i-20,t,20);for(let o of[-1,1])
e.save(),e.translate(r,a+92),e.scale(o,1),e.rotate(.5),e.fillStyle=o>0?"#2fae66":"#1d8f55",e.beginPath(),e.moveTo(0,0),e.bezierCurveTo(90,-30,150,-120,
120,-230),e.bezierCurveTo(40,-210,-20,-120,0,0),e.fill(),e.strokeStyle="#d6f6dc",e.lineWidth=9,e.beginPath(),e.moveTo(6,-14),e.quadraticCurveTo(66,-100,
104,-196),e.stroke(),e.restore()}}),Bv=()=>je(512,256,(n,e,t)=>{n.scale(.5,.5),e*=2,t*=2,n.fillStyle="#f7fdff",n.fillRect(0,0,e,t);let i=(a,o,s,l)=>{n.
fillStyle=s,n.beginPath(),n.moveTo(0,t);for(let c=0;c<=64;c++)n.lineTo(c/64*e,a+Math.sin(c/64*7+l)*o);n.lineTo(e,t),n.fill()};i(t*.5,40,"#8fe8e0",.4),
i(t*.6,44,"#1fb5d8",.9),i(t*.74,46,"#1f5fd0",1.5);let r=(a,o,s)=>{n.fillStyle="#ffffff",n.beginPath();for(let l=0;l<8;l++){let c=l/8*Ye-Math.PI/2,h=l%
2?s*.3:s;n.lineTo(a+Math.cos(c)*h,o+Math.sin(c)*h)}n.fill()};r(e*.62,t*.56,74),r(e*.72,t*.44,34),r(e*.53,t*.7,26),n.fillStyle="#d9e6ee",n.fillRect(0,0,
60,t),n.strokeStyle="#a9bfcd",n.lineWidth=5;for(let a=0;a<5;a++)n.beginPath(),n.moveTo(8+a*11,0),n.lineTo(8+a*11,t),n.stroke()}),Fv=()=>je(1024,256,(n,e,t)=>{
let i=n.createLinearGradient(0,0,0,t);i.addColorStop(0,"#5fa9c4"),i.addColorStop(.45,"#c4ecf5"),i.addColorStop(.72,"#eafcff"),i.addColorStop(1,"#8cc6d\
8"),n.fillStyle=i,n.fillRect(0,0,e,t);for(let r of[40,250,470,700,910])for(let[a,o]of[[0,62],[84,16]])n.fillStyle="rgba(255,255,255,.42)",n.beginPath(),
n.moveTo(r+a,t),n.lineTo(r+a+74,0),n.lineTo(r+a+74+o,0),n.lineTo(r+a+o,t),n.fill()}),Gv=()=>je(512,288,(n,e,t)=>{n.fillStyle="#ffd23a",n.fillRect(0,0,
e,t);for(let i=0;i<260;i++){let r=$()*e,a=$()*t,o=2+$()**2*11;n.fillStyle="#d99a14",n.beginPath(),n.ellipse(r,a,o,o*.72,$()*3,0,Ye),n.fill(),n.fillStyle=
"#a86d08",n.beginPath(),n.ellipse(r+o*.1,a-o*.14,o*.66,o*.44,0,0,Ye),n.fill(),n.strokeStyle="rgba(255,246,190,.8)",n.lineWidth=1.4,n.beginPath(),n.arc(
r,a,o*.9,.5,2.4),n.stroke()}}),kv=()=>je(256,256,(n,e)=>{n.fillStyle="#e9e9e9",n.fillRect(0,0,e,e);for(let t=0;t<2600;t++){let i=$()*e,r=$()*e,a=2.5+$()*
3;for(let o of[-e,0,e])for(let s of[-e,0,e])i+o<-8||i+o>e+8||r+s<-8||r+s>e+8||(n.strokeStyle=t%2?"rgba(255,255,255,.75)":"rgba(150,150,150,.55)",n.lineWidth=
1.5,n.beginPath(),n.arc(i+o,r+s,a,t,t+3.6),n.stroke())}},{rep:!0}),Vv=()=>je(512,444,(n,e,t)=>{n.fillStyle="#7f98a6",n.fillRect(0,0,e,t);let i=41,r=i*
Math.sqrt(3),a=Math.round(e/r),o=e/a,s=t/6;for(let l=-1;l<8;l++)for(let c=-1;c<=a;c++){let h=(c+(l%2?.5:0))*o,d=l*s,u=(c+a)%a*7+(l+6)%6*13;n.fillStyle=
u%9===0?"#5fb0b4":["#dfe9ec","#d3e0e5","#e8f0f1"][u%3],n.beginPath();for(let p=0;p<6;p++){let m=p/6*Ye+Math.PI/6;n.lineTo(h+Math.cos(m)*i*.95,d+Math.sin(
m)*i*.95*s/(i*1.5))}n.fill()}},{rep:!0}),Mi={x0:Rn.x0,z0:Rn.z0,x1:Rn.x1,z1:Rn.z1},Hv=()=>{let e=Math.round((Mi.x1-Mi.x0)*16),t=Math.round((Mi.z1-Mi.z0)*
16),i=je(e,t,r=>{r.setTransform(16,0,0,16,-Mi.x0*16,-Mi.z0*16),r.lineJoin=r.lineCap="round";let a=new Path2D;ba.forEach((d,u)=>u?a.lineTo(d.x,d.z):a.moveTo(
d.x,d.z)),a.closePath();let o=new Path2D;o.ellipse(Et.x,Et.z,Et.rx*.93,Et.rz*.93,0,0,Ye),r.save(),r.clip(o),r.fillStyle="rgba(92,176,214,.66)",r.fillRect(
Mi.x0,Mi.z0,99,60),r.globalCompositeOperation="destination-out";for(let[d,u]of[[2.3,.25],[2.1,.35],[1.98,.5],[1.9,.7]])r.strokeStyle=`rgba(0,0,0,${u})`,
r.lineWidth=sr*d,r.stroke(a);r.restore(),r.save();let s=new Path2D,l=new Path2D,c=Math.ceil(St.brush.end*Vi)-8,h=Vi-c+Math.floor(St.brush.start*Vi)+4;
for(let d=0;d<=h;d++){let u=ba[(c+d)%Vi];d?l.lineTo(u.x,u.z):l.moveTo(u.x,u.z)}r.lineCap="butt",s.rect(Mi.x0,Mi.z0,99,60),s.addPath(o),r.clip(s,"eveno\
dd");for(let[d,u]of[[2.24,.06],[2.08,.09],[1.94,.13]])r.strokeStyle=`rgba(232,255,250,${u})`,r.lineWidth=sr*d,r.stroke(l);r.restore(),r.strokeStyle="r\
gba(40,130,175,.5)",r.lineWidth=.16,r.beginPath(),r.arc(De.x,De.z,De.r-.05,0,Ye),r.stroke(),r.strokeStyle="rgba(30,96,130,.16)";for(let d of[2.9,2.5]){
r.lineWidth=d,r.beginPath();for(let u=Ma[0];u<=Ma[1];u+=.01){let p=lr(u);r.lineTo(p.x+.1,p.z+.18)}r.stroke()}},{srgb:!1});return i.premultiplyAlpha=!0,
i};var _n=F("#dfe9f0"),hu=F("#fdffff"),iS=F("#9fb4c4"),rS=F("#153553"),aS=F("#fffdf8"),Mt=(n,...e)=>n?n.clone().multiply(W(...e)):W(...e),Wv=n=>[n,n,n],dt=(n,e)=>n.
map(t=>t*e);function As({orlo:n="#0f5a82",dentro:e="#9fe6f8",velo:t=.74,pieno:i=.98}={}){return new dn({transparent:!0,depthWrite:!1,uniforms:{orlo:{value:new be(
n)},dentro:{value:new be(e)},k:{value:new se(t,i)}},vertexShader:`varying vec3 vn,vv;varying vec3 vt;void main(){vec4 p=vec4(position,1.);vec3 n=norma\
l;vt=vec3(1.);
#ifdef USE_INSTANCING
p=instanceMatrix*p;n=mat3(instanceMatrix)*n;
#endif
#ifdef USE_INSTANCING_COLOR
vt=instanceColor;
#endif
vec4 q=viewMatrix*modelMatrix*p;vn=normalize(mat3(viewMatrix)*mat3(modelMatrix)*n);vv=normalize(-q.xyz);gl_Position=projectionMatrix*q;}`,fragmentShader:`\
uniform vec3 orlo,dentro;uniform vec2 k;varying vec3 vn,vv,vt;void main(){vec3 n=normalize(vn),v=normalize(vv);float f=1.-abs(dot(n,v));
vec3 i=.5+.5*cos(vec3(0.,2.1,4.2)+f*9.+n.x*2.);vec3 c=mix(dentro*vt,mix(vec3(1.05),i,.3),smoothstep(.38,.66,f));c=mix(c,orlo,smoothstep(.56,.74,f));
float a=mix(k.x,k.y,smoothstep(.3,.72,f));vec3 r=reflect(-v,n);
float l=smoothstep(.84,.9,dot(r,normalize(vec3(-.45,.72,.5))))+.6*smoothstep(.92,.96,dot(r,normalize(vec3(.5,-.35,.75))));
c=mix(c,vec3(1.7),min(1.,l));a=max(a,min(1.,l)*.95);gl_FragColor=vec4(c,a);}`})}var tm=n=>{let e=new Se;for(let[t,i,r]of n)e.da(W(t,0,i),new gt(r,10,4,
0,Ye,0,Math.PI/2).scale(1,.82,1),[1,1,1]);return e.geo()},jv={bolla:()=>tm([[0,0,.3],[.34,.1,.12]]),bolle:()=>tm([[-.14,0,.27],[.23,.06,.2],[.05,.29,.1]]),
grappolo:()=>tm([[-.18,-.05,.23],[.18,-.1,.21],[.02,.21,.18],[.36,.13,.09]]),perla:()=>{let n=new Se;return n.da(W(0,.17,0),vt(.2,.17,.2,10,7),[1,1,1],
{ao:.62,su:1.12}),n.geo()}};function nm(n,e,{l:t,r:i,testa:r,lunga:a},o=F("#ff7a5c")){n.da(Mt(e,0,i+.05,0),new Oe(i,i,t-a,12).rotateZ(Math.PI/2),(s,l)=>dt(
o,.75+.4*(l/i*.5+.5)));for(let s of[-1,1]){let l=vt(a/2,r,r,22,14),c=l.attributes.position;for(let h=0;h<c.count;h++){let d=c.getX(h),u=Math.atan2(c.getZ(
h),c.getY(h)),p=1+.05*Math.sin(d*9+u*3)+(d*s<0?-.12:.06);c.setY(h,c.getY(h)*p),c.setZ(h,c.getZ(h)*p)}l.computeVertexNormals(),n.da(Mt(e,s*(t/2-a/2),r,
0),l,aS,{ao:.74,su:1.05})}}function qv(n=5.2){let e=new Se,t=n/5.2,i=W(0,0,0,0,0,0,t),r=F("#ffc21c"),a=F("#f79a0e"),o=F("#ff5f1c"),s=F("#14243a"),l=vt(
2.35,1.55,1.72,36,24),c=l.attributes.position;for(let u=0;u<c.count;u++){let p=c.getX(u),m=c.getY(u),g=c.getZ(u),f=ge((-p-.7)/1.65,0,1);m+=f*f*1.25,g*=
1-.5*f*f,p-=f*f*.22,m<-.55&&(m=-.55-(-.55-m)*.35),c.setXYZ(u,p,m,g)}l.computeVertexNormals(),e.da(Mt(i,0,.62,0),l,(u,p)=>p<-.25?a:r,{ao:.72,su:1.08});
for(let u of[-1,1]){let p=vt(1.05,.62,.26,20,12),m=p.attributes.position;for(let g=0;g<m.count;g++){let f=m.getX(g),v=ge(-f/1.05,0,1);m.setY(g,m.getY(
g)+v*v*.55),m.setZ(g,m.getZ(g)*(1+.18*Math.sin(f*7)))}p.computeVertexNormals(),e.da(Mt(i,-.28,.92,u*1.55,u*-.1,u*.2),p,r,{ao:.7,su:1.12})}let h=Mt(i,1.12,
2.72,0);e.da(h,vt(1.28,1.22,1.2,30,20),r,{ao:.78,su:1.08});for(let[u,p,m,g,f]of[[-.12,1.2,0,.3,.34],[.12,1.24,.12,-.2,.26],[-.34,1.1,-.14,.8,.26]])e.da(
Mt(h,u,p,m,0,0,g),vt(f*.55,f,f*.5,12,9),r,{ao:.85});let d=(u,p,m,g)=>{let f=vt(m,p,.66,20,12),v=f.attributes.position;for(let x=0;x<v.count;x++){let y=v.
getX(x),M=ge(y/m,0,1);v.setY(x,v.getY(x)*(1-.45*M)+M*M*.22),v.setZ(x,v.getZ(x)*(1+.16*Math.sin(M*Math.PI)))}f.computeVertexNormals(),e.da(Mt(h,1.2,u,0),
f,g,{ao:.75,su:1.1})};d(-.02,.2,.86,o),d(-.3,.16,.68,dt(o,.8));for(let u of[-1,1]){let p=Mt(h,.78,.3,u*.82,u*-.72);e.da(p,vt(.2,.31,.25,14,10),s),e.da(
Mt(p,.15,.12,u*-.02),vt(.07,.1,.09,8,6),Wv(1.6)),e.da(Mt(p,.16,-.12,u*.08),vt(.04,.05,.04,6,5),Wv(1.2)),e.da(Mt(h,.7,-.22,u*1,u*-.8),vt(.06,.13,.2,8,6),
F("#ff9d4a"))}return e.geo()}var Zv=n=>vt(n,n,n,12,8);function Yv({r:n,h:e}){let t=new Se,i=new Se,r=F("#d9fbff"),a=[[0,.06],[n-.12,.06],[n,.2],[n,e*.74],
[n*.86,e*.86],[n*.8,e*.9],[n*.8,e]];return t.tornio(null,a,36,r,{ao:.9,su:1.05}),t.da(W(0,e,0),new _t(n*.8,.07,8,36).rotateX(Math.PI/2),dt(r,1.15)),t.
da(W(0,.12,0),new _t(n-.1,.09,8,36).rotateX(Math.PI/2),dt(r,.8)),i.da(W(0,e*.84,0),new _t(n*.87,.055,7,36).rotateX(Math.PI/2),_n),{vetro:t.geo(),metallo:i.
geo()}}var Jv=({r:n})=>{let e=new Se,t=F("#d9a066");return e.tornio(null,[[0,-.3],[n*.7,-.3],[n*.78,0],[n*.86,.04],[n*.86,.3],[n*.78,.38],[0,.38]],30,
(i,r,a)=>dt(t,.86+.2*Math.abs(Math.sin(i*9+a*7+r*5))),{ao:.7}),e.geo()};function uu(n,e,t,i,r=!0){let a=t[0].length,o=r?a:a-1,s=t.map(d=>d.reduce((u,p)=>u.
map((m,g)=>m+p[g]/a),[0,0,0])),l=0;for(let d=1;d<t.length;d+=3)for(let u=0;u<o;u++){let p=t[d-1][u],m=t[d][u],g=t[d][(u+1)%a],f=m.map((y,M)=>y-p[M]),v=g.
map((y,M)=>y-p[M]),x=[f[1]*v[2]-f[2]*v[1],f[2]*v[0]-f[0]*v[2],f[0]*v[1]-f[1]*v[0]];l+=x.reduce((y,M,b)=>y+M*(p[b]-s[d][b]),0)}let c=t.map(d=>d.map(u=>n.
v3(e,u))),h=(d,u,p,m,g,f)=>l>0?n.tri(d,u,p,m,g,f):n.tri(d,p,u,m,f,g);for(let d=1;d<t.length;d++)for(let u=0;u<o;u++){let p=(u+1)%a;h(c[d-1][u],c[d][u],
c[d][p],i(d-1,u),i(d,u),i(d,p)),h(c[d-1][u],c[d][p],c[d-1][p],i(d-1,u),i(d,p),i(d-1,p))}}function du(n,e,t,i,{r=.5,n:a=22,uv:o=null,bozza:s=null}={}){
let l=qn(la(e.l,e.w,r).getPoints(7).slice(0,-1).map(v=>[v.x,v.y]),0),c=(v,x)=>{let y=Gr(e,v[0],v[1]);return[y.x,qt(y.x,y.z)+x,y.z]},h=l;i.forEach(([v,
x,y],M)=>{let b=qn(l,M===i.length-1?.1:0),_=h.map(T=>c(T,t*v+.01)),S=b.map(T=>c(T,t*x));_.forEach((T,w)=>{let E=(w+1)%_.length;n.quad(_[E],T,S[w],S[E],
dt(y,.72),y)}),h=b});let d=a,u=Math.max(6,Math.round(a*e.w/e.l)),p=qn(l,.1),m=i.at(-1)[2],g=(v,x)=>{let y=e.l/2-.1,M=e.w/2-.1,b=Math.max(.05,r-.1),_=Math.
abs(v)-(y-b),S=Math.abs(x)-(M-b);if(_>0&&S>0){let T=Math.hypot(_,S);T>b&&(v-=Math.sign(v)*_*(1-b/T),x-=Math.sign(x)*S*(1-b/T))}return[v,x]},f=(v,x)=>{
let[y,M]=g((v/d-.5)*(e.l-.2),(x/u-.5)*(e.w-.2));return[c([y,M],t+(s?s(y,M):0)),[y/e.l+.5,M/e.w+.5]]};for(let v=0;v<d;v++)for(let x=0;x<u;x++){let[y,M]=f(
v,x),[b,_]=f(v+1,x),[S,T]=f(v+1,x+1),[w,E]=f(v,x+1),A=o?[1,1,1]:m;if(n.tri(y,w,S,A),n.tri(y,S,b,A),o){let C=n.uv.length;[M,E,T,M,T,_].forEach((U,V)=>{
n.uv[C-12+V*2]=U[0],n.uv[C-11+V*2]=1-U[1]})}}}function Ol(n,e){let t=F("#ffffff");du(n,e,e.h,[[0,.5,dt(t,.8)],[.5,.96,t]],{r:.55,n:14,bozza:(i,r)=>{let a=Math.
min(Math.abs(i),Math.abs(r)),o=Math.min(Math.abs(i-r),Math.abs(i+r))*.7;return-.07*Math.exp(-((a/.07)**2))-.05*Math.exp(-((o/.07)**2))+.02}})}var Nl=58,im=20,$v=["#ff7fa8","#ffcf4a","#a77bf0","#4fd3c4","#ff8f5a"],cr={trema:.45,batte:.95,svuota:2.3},zn={x:Math.cos(it.a),z:Math.sin(it.a)};function pu(n){
return Array.from({length:Nl},(e,t)=>{let i=.24+n()*.1,r=t%7/7*6.283+(t/7|0)*.5,a=t%7===6?.1:.72,o=.32+(t/7|0)*.31;return{i:t,r:i,x:it.x+Math.cos(r)*a,
z:it.z+Math.sin(r)*a,y:o,vx:0,vz:0,vy:0,gx:Math.cos(r)*a,gz:Math.sin(r)*a,h:o,dentro:!0,esce:t<im?1/0:cr.trema+.32+(1-(t-im)/(Nl-im))*(cr.svuota-cr.trema-
.32),u:n(),v:n(),galla:0,rx:0,rz:0}})}function rm(n){if(n==null||n<0)return{piega:0,trema:0};let{trema:e,batte:t}=cr;if(n<e)return{piega:.06*Math.sin(
n*22)*ae(n/.2),trema:1};let i=ge((n-e)/(t-e),0,1),r=Math.PI/2*i*i;return{piega:n<t?r:Math.PI/2-.09*Math.abs(Math.sin((n-t)*13))*Math.exp(-(n-t)*6),trema:0}}
var Es=.12,Kv=1.9,oS=(n,e)=>[(qt(n+Es,e)-qt(n-Es,e))/(2*Es),(qt(n,e+Es)-qt(n,e-Es))/(2*Es)];function Qv(n,e,t,i){if(e==null)return;let{piega:r}=rm(e),
a=Math.sin(r),o=Math.cos(r),s=null;for(let l of n){if(l.dentro){let u=l.gx*zn.x+l.gz*zn.z,p=-l.gx*zn.z+l.gz*zn.x,m=it.r+(u-it.r)*o+l.h*a,g=l.h*o-(u-it.
r)*a;if(l.x=it.x+zn.x*m-zn.z*p,l.z=it.z+zn.z*m+zn.x*p,l.y=Math.max(l.r,g*(1-.62*ae((e-cr.batte)/.5))),e<l.esce)continue;let f=5.2+l.u*4.6,v=(l.v-.5)*1.5;
l.dentro=!1,l.x=it.x+zn.x*(it.r+it.h+.15)-zn.z*p*.5,l.z=it.z+zn.z*(it.r+it.h+.15)+zn.x*p*.5,l.y=.5+l.v*.5,l.vx=zn.x*f-zn.z*v*f*.5,l.vz=zn.z*f+zn.x*v*f*
.5,l.vy=1.2+l.u*2.4;continue}if(l.via)continue;let c=Math.max(1,Math.ceil(t/.0167)),h=t/c;for(let u=0;u<c;u++){let p=Math.hypot(l.x-De.x,l.z-De.z),m=p<
De.r-.15,g=m?Qt-l.r*.35:qt(l.x,l.z);if(l.vy-=Bn*h,l.x+=l.vx*h,l.z+=l.vz*h,l.y+=l.vy*h,l.y-l.r<=g){m&&!l.galla&&(l.galla=1,l.vy<-1.2&&(s=l));let f=l.vy<
-1.6;if(l.y=g+l.r,m){l.vy=0;let v=Math.exp(-h*1.6);if(l.vx=l.vx*v+(De.z-l.z)*.03*h,l.vz=l.vz*v-(De.x-l.x)*.03*h,p>De.r-l.r-.35){let x=(l.x-De.x)/p,y=(l.
z-De.z)/p,M=l.vx*x+l.vz*y;M>0&&(l.vx-=x*M*1.4,l.vz-=y*M*1.4)}}else{l.vy=f?-l.vy*.46:0;let[v,x]=oS(l.x,l.z),y=Math.exp(-h*.5);l.vx=l.vx*y-v*Bn*Kv*h,l.vz=
l.vz*y-x*Bn*Kv*h}}}l.y<1.2&&ha(l,i),Math.hypot(l.vx,l.vz)>.01&&(l.rx+=l.vz/l.r*t,l.rz-=l.vx/l.r*t),(l.z>Rn.z1+.4||l.x<Rn.x0||l.x>Rn.x1||l.y<Hi+2)&&(l.
via=!0)}return s}var e2=new L,sS=new L(1,1,1),Wi=new Re,t2=new Re,lS=new pt,cS=new It(0,0,0,"YXZ"),i2=new Re().makeScale(0,0,0),r2=9;function hS({W:n,S:e}){let{FC:t,FL:i}=n,
{x:r,z:a,r:o,h:s,bocca:l}=Fr,c=W(r,0,a);return t.tornio(c,[[0,0],[o,0],[o,.14],[o*.86,.3],[o*.62,.42],[o*.56,1],[o*.6,s*.78],[o*.5,s*.95],[o*.2,s],[0,
s]],40,_n,{ao:.75,su:1.05}),t.da(null,gn([[r,1.5,a-.1],[r,2.45,a+.55],[r,2.85,a+1.9],[r,2.75,a+3.4],[r,2.35,l.z-.25],[r,l.y+.25,l.z]],.56,46,18),_n,{ao:.8,
su:1.05}),t.da(W(r,l.y-.12,l.z),new Oe(.68,.66,.55,26),_n),i.da(W(r,l.y-.41,l.z),new Oe(.5,.5,.06,22),F("#2a4a5c")),Kf.map(h=>{t.tornio(W(h.x,0,h.z),[
[0,0],[h.r*.95,0],[h.r*.95,.12],[h.r*.6,.34],[h.r*.42,.5],[h.r*.42,1.2],[0,1.2]],30,_n,{ao:.75});let d=new Se,u=new Ct,p=new Se;for(let m=0;m<4;m++)d.
da(W(0,.28,0,m*Math.PI/2+.4),new br(.2,.78,4,12).rotateZ(Math.PI/2).translate(.62,0,0),_n);d.tornio(null,[[0,0],[.5,0],[.54,.1],[.5,.5],[.42,.58],[0,.58]],
28,_n,{ao:.8}),p.da(W(0,.57,0),new Oe(.34,.36,.09,24),F(h.caldo?"#ff3f38":"#2f8df0"),{ao:.8,su:1.3});for(let[m,g]of[[d,n.mat.cromo],[p,n.mat.lucido]]){
let f=new ye(m.geo(),g);f.castShadow=f.receiveShadow=!0,u.add(f)}return u.position.set(h.x,1.18,h.z),e.add(u),u})}var fu=116,am=[-1,-.94,-.8,-.58,-.3,
0,.3,.58,.8,.94,1],uS=[-.34,-.04,.05,.02,0,0,0,.02,.05,-.04,-.34],sm=class{constructor({W:e,S:t}){let i=am.length,r=[],a=[];this.p=new Float32Array((fu+
1)*i*3);let o=0,s=null;this.righe=Array.from({length:fu+1},(c,h)=>{let d=ie(Ma[0]-.004,Ma[1]+.004,h/fu),u=lr(d);s&&(o+=Math.hypot(u.x-s.x,u.z-s.z)),s=
u;for(let p of am)r.push(o/3.1,p*ar.mezza(d)/3.1);return{t:d,...u,mezza:ar.mezza(d)}});for(let c=0;c<fu;c++)for(let h=0;h<i-1;h++){let d=c*i+h,u=d+i;a.
push(d,d+1,u,d+1,u+1,u)}let l=new Le;l.setAttribute("position",new ht(this.p,3)),l.setAttribute("normal",new ht(new Float32Array(this.p.length),3)),l.
setAttribute("uv",new ve(r,2)),l.setIndex(a),this.m=new ye(l,new _e({map:Uv(),roughness:.42,envMapIntensity:.8,side:bt})),Object.assign(this.m,{castShadow:!0,
receiveShadow:!0,frustumCulled:!1}),t.add(this.m),this.b=[];for(let c of this.righe)for(let h of[-1,1])for(let d=0;d<2;d++){let u=$(),p=$();if(d&&u>.55)
continue;let m=.13+u*u*.24,g=c.mezza*(d?.8+p*.1:.93+p*.16)*h;this.b.push({t:c.t,x:c.x+c.nx*g+(p-.5)*.3,z:c.z+c.nz*g+(u-.5)*.3,q:m,giu:d?-.02:.1})}this.
bolle=new on(new gt(1,10,4,0,Ye,0,Math.PI/2),As({velo:.42,pieno:.92,dentro:"#eafdff",orlo:"#4aa9c9"}),this.b.length),this.bolle.frustumCulled=!1,this.
bolle.renderOrder=4,t.add(this.bolle),this.fatto=null,this.stendi(()=>1)}stendi(e){let{p:t,righe:i}=this,r=0;for(let o of i){let s=ge(e(o.t),0,1.15),l=Ll(
o.t),c=Math.min(l-.02,Math.max(Qt-.3,qt(o.x,o.z)-.04)),h=Math.min(1,s);am.forEach((d,u)=>{let p=d*o.mezza*(s?.35+.65*h:0);t[r++]=o.x+o.nx*p,t[r++]=ie(
c-.1,l,s)+uS[u]*s,t[r++]=o.z+o.nz*p})}this.b.forEach((o,s)=>{let l=ge(e(o.t),0,1.1);this.bolle.setMatrixAt(s,l<.02?i2:Wi.makeScale(o.q*l,o.q*l,o.q*l).
setPosition(o.x,ie(Qt-.3,Ll(o.t)-o.giu,l),o.z))}),this.bolle.instanceMatrix.needsUpdate=!0;let a=this.m.geometry;a.attributes.position.needsUpdate=!0,
a.computeVertexNormals()}};function dS(n,e){let t=Math.max(ae((or[0]-n)/.02),ae((n-or[1])/.02));if(e==null)return t;let i=(n-or[0])/(or[1]-or[0]),r=ge(
(e-Pn.sale-i*(Pn.finito-Pn.sale-.4))/.4,0,1),a=ae(r);return Math.max(t,a*(1+.22*Math.sin(Math.PI*Math.min(1,r))*(r<1?1:0)))}var om=()=>new dn({transparent:!0,
depthWrite:!1,side:bt,uniforms:{ora:{value:0},k:{value:1},a:{value:1}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*mode\
lViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 u;uniform float ora,k,a;float r(vec2 q){return fract(sin(dot(floor(q),vec2(12.9,78.2)))*\
43758.5);}void main(){float s=u.x*9.,v=u.y*k-ora*2.6;float f=r(vec2(s,v*1.3+r(vec2(s,3.))*7.));float g=r(vec2(s*2.3,v*2.2+r(vec2(s*2.3,9.))*5.));
vec3 c=mix(vec3(.30,.80,.95),vec3(.86,1.05,1.08),step(.55,f)*.65);c=mix(c,vec3(1.35),step(.86,g));float o=1.-pow(abs(u.x*2.-1.),4.);gl_FragColor=vec4(\
c,(.55+.35*step(.55,f))*smoothstep(0.,.35,o)*a);}`});function n2(n,e,t,i,r=.03){let a=[],o=[],s=[],l=t.length;t.forEach((d,u)=>{let p=i(u/(l-1));for(let m=0;m<=
6;m++){let g=m/6,f=d.x+(g-.5)*2*p;if(a.push(f,d.quota?d.quota(f,d.z)+r:d.y,d.z+(d.tondo?.16*Math.cos((g-.5)*Math.PI):0)),o.push(g,u/(l-1)),u&&m){let v=u*
7+m,x=v-7;s.push(x-1,v-1,v,x-1,v,x)}}});let c=new Le;c.setAttribute("position",new ve(a,3)),c.setAttribute("uv",new ve(o,2)),c.setIndex(s);let h=new ye(
c,e);return h.visible=!1,h.renderOrder=4,n.add(h),h}function a2(n){let{S:e}=n,t=n.mat.lucido,i=(R,P=t,z=!0)=>{let O=new ye(R,P);return O.castShadow=z,
O.receiveShadow=!0,e.add(O),O},r={W:n,S:e},a=Fr.bocca,o=hS(r),s=new sm(r),l=i(qv(su.lunga),new Dt({vertexColors:!0,roughness:.22,clearcoat:.8,clearcoatRoughness:.12,
envMapIntensity:.8})),c=om(),h=om(),d=qt(a.x,a.z+.1),u=De.z-De.r+.5;c.uniforms.k.value=3,h.uniforms.k.value=4;let p=n2(e,c,Array.from({length:7},(R,P)=>({
x:a.x,y:ie(a.y-.4,d,P/6),z:a.z+.12,tondo:!0})),R=>.4-.08*Math.sin(R*Math.PI)),m=n2(e,h,Array.from({length:14},(R,P)=>({x:a.x,z:ie(a.z-.35,u,P/13),quota:(z,O)=>Math.
max(qt(z,O),Qt)})),R=>ie(.55,1.45,ae(R))),g=om();g.uniforms.k.value=3;let f=[],v=[],x=[],y=a.x-1.95,M=a.x+1.95,b=0;for(let R=0;R<=80;R++){let P=.3+R/80*
.4,z=lr(P);if(z.x<y||z.x>M)continue;let O=ar.mezza(P)+.1;for(let D=0;D<=8;D++){let k=(D/4-1)*O;if(f.push(z.x+z.nx*k,Ll(P)+(Math.abs(k)>O*.8?.02:.05),z.
z+z.nz*k),v.push((z.x-y)/(M-y),1-D/8),b&&D){let I=b*9+D,X=I-9;x.push(X-1,X,I,X-1,I,I-1)}}b++}let _=new Le;_.setAttribute("position",new ve(f,3)),_.setAttribute(
"uv",new ve(v,2)),_.setIndex(x);let S=new ye(_,g);S.visible=!1,S.renderOrder=5,e.add(S);let T=Array.from({length:7},()=>{let R=new ye(new er(.84,1,44).
rotateX(-Math.PI/2),new We({color:"#f2ffff",transparent:!0,opacity:0,depthWrite:!1}));return R.renderOrder=3,e.add(R),{m:R,t:r2}}),w=i(new gt(1,30,20),
As({velo:.3,pieno:.95,dentro:"#c8ffe6",orlo:"#25a889"}),!1);w.visible=!1,w.renderOrder=6;let E=(R,P)=>ei(R,P),A=new Bi(e,new Dt({color:"#8ff0cd",roughness:.08,
clearcoat:1,envMapIntensity:1.2,transparent:!0,opacity:.86}),{spesso:.07,onde:.1,alza:.015,quota:E}),C=new Bi(e,new We({color:"#0d8f77",transparent:!0,
opacity:0,depthWrite:!1}),{onde:0,spesso:.01,foro:.86,giri:1,alza:.05,ordine:2,quota:E}),U=new on(new gt(1,12,6,0,Ye,0,Math.PI/2),n.mSchiumina,12);U.frustumCulled=
!1,U.renderOrder=4,U.visible=!1,e.add(U);let V=new Se,H=yi[1];Ol(V,{...H,x:0,z:0,a:0});let G=i(V.geo(),n.mat.opaco);G.position.set(H.x,0,H.z),G.rotation.
y=-H.a;let{vetro:q,metallo:N}=Yv(it),Z=new Ct,ee=new Dt({vertexColors:!0,transparent:!0,opacity:.34,roughness:.05,clearcoat:1,envMapIntensity:1.8,side:bt,
depthWrite:!1});for(let[R,P,z]of[[N,n.mat.cromo,0],[q,ee,5]]){let O=new ye(R,P);O.castShadow=!z,O.renderOrder=z,Z.add(O)}Z.matrixAutoUpdate=!1,e.add(Z);
let Q=i(Jv(it),n.mat.opaco),j=new on(Zv(1),new Dt({roughness:.1,clearcoat:1,clearcoatRoughness:.05,envMapIntensity:1.1}),Nl),ne=new be;for(let R=0;R<Nl;R++)
j.setColorAt(R,ne.set($v[R%5]));j.castShadow=j.receiveShadow=!0,j.frustumCulled=!1,e.add(j);let fe=Array.from({length:12},()=>({x:Et.x+($()-.5)*46,z:Et.
z-2+($()-.5)*24,r:.08+$()**2*.2,f:$(),v:.05+$()*.05})),le=new on(new gt(1,14,10),n.mSchiumina,fe.length);le.frustumCulled=!1,le.renderOrder=7,e.add(le),
n.mosse={manopole:o,ponte:s,papera:l,getto:p,velo:m,fascia:S,onde:T,bolla:w,chiazza:A,avviso:C,bs:U,cotone:G,vaso:Z,sughero:Q,perle:j,volanti:le,aria:fe,
apre:0,urto:9}}function co(n,e,t,i=1){let r=n.mosse.onde.reduce((a,o)=>o.t>a.t?o:a);Object.assign(r,{t:0,x:e,z:t,forza:i})}function pS(n,e,t,i){let r=n.
mosse,a=e.apre,{chiude:o,riposa:s}=su,l=a==null?0:ae((a-Pn.parte)/(Pn.arriva-Pn.parte)),c=1-l,h={x:44.6,z:23.4},d=o.x*c*c+2*h.x*c*l+s.x*l*l,u=o.z*c*c+
2*h.z*c*l+s.z*l*l,p=ie(o.a,s.a-Ye*0,l)+.9*Math.sin(Math.PI*l),m=n.agita.value;r.urto+=i;let g=e.spinta?Math.exp(-e.spinta.eta*3.2):0,f=e.spinta?Math.sin(
e.spinta.eta*17)*g:0,v=.05+.05*m;r.papera.position.set(d+(e.spinta?.x||0)*.28*g*Math.cos(e.spinta?.eta*7||0),Qt-.16+v*Math.sin(t*1.9)+.1*f,u+(e.spinta?.
z||0)*.28*g*Math.cos(e.spinta?.eta*7||0)),r.papera.rotation.set(.045*Math.sin(t*1.4+1)+.07*m*Math.sin(t*5.1),-p-.05*Math.sin(t*.7),.05*Math.sin(t*1.7)+
.16*f,"YXZ"),r.papera.scale.set(1+.05*f,1-.09*f,1+.05*f),l>.02&&l<.98&&(r.scia=(r.scia||0)+i)>.16&&(r.scia=0,co(n,d,u,1.1)),(r.cerchio=(r.cerchio||0)+
i)>2.3&&(r.cerchio=0,co(n,d,u,1.35))}function o2(n,e,t,i,r){let a=n.mosse,o=Fr.bocca,s=e.apre!=null&&e.apre<3.4?ae((e.apre-Pn.getto)/.2)*(1-ae((e.apre-
2.7)/.6)):0,l=Math.max(s,e.flusso?.livello||0),c=Math.max(e.apre!=null&&e.apre<3.2?ae(e.apre/.32):0,e.flusso?ae((e.flusso.eta-e.flusso.avviso+.7)/.5)*
(1-ae((e.flusso.eta-e.flusso.avviso-e.flusso.dura+.5)/.5)):0);a.apre+=(c-a.apre)*Math.min(1,t*9),a.manopole.forEach((b,_)=>{b.rotation.y=a.apre*(_?-2.3:
2.3)}),n.agita.value+=(l-n.agita.value)*Math.min(1,t*3),a.getto.visible=a.velo.visible=l>.02,l>.02&&(a.getto.material.uniforms.ora.value=a.velo.material.
uniforms.ora.value=i,a.getto.scale.x=1,a.getto.material.uniforms.a.value=a.velo.material.uniforms.a.value=Math.min(1,l*1.6),t>0&&Math.random()<t*34&&r.
schizzi(o.x+(Math.random()-.5)*.6,qt(o.x,o.z)+.12,o.z+.1,2,"#d8fbff",2.2,3.2,1.15),(a.getta=(a.getta||0)+t)>.3&&(a.getta=0,co(n,o.x+(Math.random()-.5),
De.z-De.r+1,.9)));let h=(e.aperta||e.apre>Pn.durata)&&e.flusso?.livello||0;a.fascia.visible=h>.03,a.fascia.visible&&(a.fascia.material.uniforms.ora.value=
i,a.fascia.material.uniforms.a.value=.62*h),pS(n,e,i,t);let d=e.apre,u=d==null?0:d>=Pn.finito+.1?2:1;if((u===1||a.ponte.fatto!==u)&&(a.ponte.stendi(b=>dS(
b,u===2?99:d)),a.ponte.fatto=u,u===1&&t>0&&d>Pn.sale)){let b=ge((d-Pn.sale)/(Pn.finito-Pn.sale),0,1),_=lr(ie(or[0],or[1],b));for(let S=0;S<2;S++)r.nuvola(
_.x+(Math.random()-.5)*2,Qt+.3,_.z+(Math.random()-.5)*2,0,0,.3,.5);r.schizzi(_.x,Qt+.3,_.z,2,"#ffffff",2.4,3.4)}for(let b of a.onde){b.t+=t;let _=b.t/
1.5;if(b.m.visible=_<1,!b.m.visible)continue;let S=(.5+2.3*Math.sqrt(_))*b.forza,T=Math.hypot(b.x-De.x,b.z-De.z);T+S>De.r-.05&&(b.m.visible=T<De.r&&(b.
forza*=.97)>.2&&T+S<De.r+.4),b.m.position.set(b.x,Qt+.03,b.z),b.m.scale.set(S,1,S),b.m.material.opacity=.62*(1-_)**1.4}fS(n,e,i,r);let p=e.batuffolo;p&&
(a.cotone.position.set(p.x,0,p.z),a.cotone.rotation.y=-p.a);let m=rm(e.crollo),g=Math.cos(it.a),f=Math.sin(it.a),v=it.x+g*it.r,x=it.z+f*it.r;Wi.makeTranslation(
v,0,x).multiply(t2.makeRotationAxis(e2.set(f,0,-g),m.piega)).multiply(t2.makeTranslation(it.x-v,0,it.z-x)),a.vaso.matrix.copy(Wi);let y=e.crollo??-1,M=ge(
(y-cr.batte+.2)/.8,0,1);y<cr.batte-.2?(a.sughero.position.set(0,it.h,0).applyMatrix4(Wi),a.sughero.quaternion.setFromRotationMatrix(Wi)):(a.sughero.position.
set(it.x+g*(4.2+1.6*M)-f*2.2*M,.92+5*M*(1-M)*(1-M),it.z+f*(4.2-1.4*M)+g*2.2*M),a.sughero.rotation.set(M*7.85,0,M*1.5)),y>=cr.batte&&!a.crollato&&(a.crollato=
!0,y<cr.batte+.5&&r.schizzi(it.x+g*3,.4,it.z+f*3,12,"#ffffff",3,3.4));for(let b of e.perle)Wi.compose(e2.set(b.x,b.y,b.z),lS.setFromEuler(cS.set(b.rx,
0,b.rz)),sS.setScalar(b.via?1e-4:b.r)),a.perle.setMatrixAt(b.i,Wi);a.perle.instanceMatrix.needsUpdate=!0,e.tuffo&&(co(n,e.tuffo.x,e.tuffo.z,.5),r.schizzi(
e.tuffo.x,Qt+.1,e.tuffo.z,3,"#d8fbff",1.4,3),e.tuffo=null),a.aria.forEach((b,_)=>{let S=(b.f+i*b.v)%1,T=.4+S*7,w=b.f*19+i*.5;Wi.makeScale(b.r,b.r,b.r).
setPosition(b.x+Math.sin(w)*.9,T,b.z+Math.cos(w*.8)*.7),a.volanti.setMatrixAt(_,S>.97?i2:Wi)}),a.volanti.instanceMatrix.needsUpdate=!0}function fS(n,e,t,i){
let r=n.mosse,a=e.sapone;if(!a){r.bolla.visible=r.bs.visible=!1,r.chiazza.via(),r.avviso.via(),r.scoppiata=!1;return}let o=ei(a.x,a.z),s=ge(a.eta/a.avviso,
0,1);if(r.bolla.visible=s<1,s<1){let c=.95+.05*Math.sin(t*6),h=o+c+8.5*(1-s)**1.5;r.bolla.position.set(a.x+Math.sin(t*1.7)*.4*(1-s),h,a.z+Math.cos(t*1.3)*
.3*(1-s)),r.bolla.scale.set(c,c*(1-.05*Math.sin(t*6)),c);let d=.92+.08*Math.sin(t*9);r.avviso.stendi(a,a.rx*d,(a.rz+.1)*d),r.avviso.m.material.opacity=
.6*ae(a.eta/.3)}else r.avviso.via(),r.scoppiata||(r.scoppiata=!0,a.eta<a.avviso+.4&&(i.schizzi(a.x,o+.7,a.z,22,"#c8ffe6",4,4.6,1.1),i.schizzi(a.x,o+.5,
a.z,8,"#ffffff",3,3.6)));let l=a.livello;if(r.chiazza.stendi(a,l?a.rx*(.4+.6*l):0,a.rz*l+.02,.5+.5*l),r.bs.visible=l>.1,l>.1){for(let c=0;c<12;c++){let h=c*
2.4,d=.35+.6*(c*.37%1),u=Math.cos(a.a),p=Math.sin(a.a),m=Math.cos(h)*d*a.rx,g=Math.sin(h)*d*a.rz,f=a.x+m*u-g*p,v=a.z+m*p+g*u,x=(.08+.1*(c*.61%1))*l;Wi.
makeScale(x,x,x).setPosition(f,ei(f,v)+.05,v),r.bs.setMatrixAt(c,Wi)}r.bs.instanceMatrix.needsUpdate=!0}}function s2(n){let e=n.mosse;Object.assign(e,
{apre:0,crollato:!1,scoppiata:!1}),e.ponte.fatto=null;for(let t of e.onde)t.t=r2;n.agita.value=0}var gS=["#ff8fb4","#ffd45e","#b48cf0","#ff9f6b"],l2=[1,-1].map(n=>ba.map(e=>{let t=e.x+e.nx*sr*n,i=e.z+e.nz*sr*n;return{x:t,z:i,p:e,t:e.i/Vi,s:n,libero:qf(
t,i)>sr-.03}})),mu=(n,e,t,i)=>{let{u:r,v:a}=bs(n,e,t);return Math.abs(r)<n.l/2+i&&Math.abs(a)<(n.w??.5)/2+i},vS=n=>{let{u:e,v:t}=so(n.x,n.z);return e>
yt.entra-.012&&e<1.012&&Math.abs(t)<6||e>0&&e<1&&Math.abs(t)<Ta(e)+.3},c2=(n,e,t)=>{let{t:i,d:r}=Nv(n,e);return(i<.3||i>.7)&&r<ar.mezza(i)+t},xS=n=>vS(
n)||c2(n.x,n.z,.55)||mu(Mn,n.x,n.z,.45)||mu(wa,n.x,n.z,.4)||mu(Ts,n.x,n.z,.55)||yi.some(e=>mu(e,n.x,n.z,.4))||ou.some(e=>Math.hypot(e.x-n.x,e.z-n.z)<e.
r+.4),yS=["bolla","bolle","bolla","grappolo"];function h2(){let n=tr(29),e=[],t=0;l2[0].forEach((i,r,a)=>{let o=a[(r+Vi-1)%Vi];if(!c2(i.x,i.z,.28)){t=
.4;return}if(t+=Math.hypot(i.x-o.x,i.z-o.z),t<.78)return;t=0;let s=n();e.push({x:i.x,z:i.z,nx:i.p.nx,nz:i.p.nz,tipo:"bolla",sapone:!0,porta:!0,ry:s*6.3,
s:1.18+s*.22,c:"#ffffff"})}),ca(l2.flatMap(i=>i.filter(r=>r.libero)),(i,r)=>{if(xS(i))return null;let a=n(),o=n(),s=r%5===3;return{tipo:s?"perla":yS[(r+
(r/5|0))%4],sapone:!s,porta:!1,ry:a*6.3,s:s?.92+o*.2:.95+o*.3,c:s?gS[(r/5|0)%4]:"#ffffff"}},e);for(let i of e)i.y=ei(i.x,i.z),i.alza=0;return{pezzi:e}}function u2(n,e){let t=Mi,i=n.velo??(n.velo={velo:{value:Hv()},vk:{value:new wt(t.x0,t.z0,1/(t.x1-t.x0),1/(t.z1-t.z0))}});return e.onBeforeCompile=r=>{
Object.assign(r.uniforms,i),r.vertexShader=`varying vec3 vP;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vP=position;`),r.fragmentShader=`varying vec3 vP;uniform sampler2D velo;uniform vec4 vk;
`+r.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
  {vec2 q=(vP.xz-vk.xy)*vk.zw;vec4 v=texture2D(velo,vec2(q.x,1.-q.y));vec3 c=pow(v.rgb/max(v.a,.004),vec3(2.2));diffuseColor.rgb=mix(diffuseColor.rgb,\
c,v.a);}`)},e}var gu=(n,e=0)=>W(n.x,e,n.z,-(n.a||0)),MS=F("#16202c");function d2(n){n.mat.cromo.envMapIntensity=1.35,n.mat.cromo.roughness=.13,n.mat.lucido.
roughness=.2;let e={W:n,S:n.S,FO:n.FO,FL:n.FL,FC:n.FC,FN:n.FN,metti:n.metti};xt(47),_S(e),bS(e),SS(e),TS(e),wS(e),AS(e),ES(e),RS(e),PS(e),zS(e),IS(e),
LS(e),OS(e),NS(e),DS(e),US(e),a2(n);let t=n.bolle=As(),i=new _e({vertexColors:!0,roughness:.12,metalness:.05});ra(n,h2().pezzi,jv,{bolla:t,bolle:t,grappolo:t,
perla:i},"#c9f4ff",r=>r.sapone)}var Dl=.975;function _S({W:n,metti:e}){let t=new Se,i=["#4aa6a4","#56b3ad","#5dbbb3","#52aeb1","#4ca2ab","#63bcb2"].map(
c=>F(c)),r=F("#277f8d"),a=.05,o=.17,s=-.055,l=(c,h)=>{let d=Ss(c,h);return d>=Dl?[c,h]:[Et.x+(c-Et.x)*Dl/d,Et.z+(h-Et.z)*Dl/d]};for(let c=-2;c<14;c++)
for(let h=-1;h<9;h++){let d=.8+c*Xi,u=1.42+h*Xi,p=Math.max(Rn.x0,d),m=Math.min(Rn.x1,d+Xi),g=Math.max(Rn.z0,u),f=Math.min(Rn.z1,u+Xi);if(m-p<.6||f-g<.6)
continue;let v=[[p,g],[m,g],[m,f],[p,f],[(p+m)/2,g],[(p+m)/2,f],[p,(g+f)/2],[m,(g+f)/2]].map(A=>Ss(...A));if(Math.max(...v)<Dl)continue;let x=Math.min(
...v)<1.02?9:1,y=dt(i[Math.floor($()*6)],.93+$()*.12),M=[($()-.5)*.03,1,($()-.5)*.03],b=(A,C)=>[A,A+a,A+a+o,...Array.from({length:x-1},(U,V)=>ie(A+a+o,
C-a-o,(V+1)/x)),C-a-o,C-a,C],_=b(p,m),S=b(g,f),T=(A,C)=>A<2||A>C.length-3?s:0,w=(A,C)=>{let[U,V]=l(_[A],S[C]);return[U,Math.min(T(A,_),T(C,S)),V]},E=(A,C)=>Math.
min(T(A,_),T(C,S))<0?r:dt(y,1.1-.2*((_[A]-p)/Xi*.35+(S[C]-g)/Xi*.65));for(let A=0;A<_.length-1;A++)for(let C=0;C<S.length-1;C++){if([[A,C],[A+1,C],[A+
1,C+1],[A,C+1]].every(([Z,ee])=>Ss(_[Z],S[ee])<Dl))continue;let U=w(A,C),V=w(A+1,C),H=w(A+1,C+1),G=w(A,C+1),q=A>1&&C>1&&A<_.length-3&&C<S.length-3,N=q?
M:null;if(N)t.tri(U,G,H,E(A,C),E(A,C+1),E(A+1,C+1),N,N,N),t.tri(U,H,V,E(A,C),E(A+1,C+1),E(A+1,C),N,N,N);else{let Z=A>0&&C>0&&A<_.length-2&&C<S.length-
2,ee=Z?dt(y,1.28):r;t.tri(U,G,H,ee),t.tri(U,H,V,ee)}}}e(t.geo(),u2(n,new Dt({vertexColors:!0,roughness:.4,metalness:0,clearcoat:.45,clearcoatRoughness:.12,
envMapIntensity:.5})),{ombra:!1})}function bS({W:n,S:e,FO:t,FL:i,FC:r,metti:a}){let{x0:o,x1:s,z0:l,z1:c}=Rn,h=s-o,d=(o+s)/2,u=(l+c)/2,p=F("#c9f3ea"),m=F(
"#2a7c92"),g=10;i.prisma(W(d,0,c-.5,Math.PI/2),[[.5,-.9],[.6,-.9],...Array.from({length:g+1},(T,w)=>{let E=-Math.PI/2+w/g*Math.PI;return[-.5-Math.cos(
E)*.55,-.42+Math.sin(E)*.48]}).reverse().map(([T,w])=>[T,w])].reverse(),h+.4,p,{ao:.72});for(let T of[-1,1])i.box(W(T<0?o-.1:s+.1,-.9,u),.6,.93,c-l,p,
{ao:.6});t.box(W(d,Hi+1.1,c-1.6),h-1.2,-Hi-2,.5,m,{ao:.42,su:.6});for(let T of[-1,1])t.box(W(d+T*(h/2-.9),Hi+1.1,u-.6),.5,-Hi-2,c-l-2,m,{ao:.42});t.box(
W(d,Hi,u-1.6),h-4,1.2,c-l-5,MS);for(let T=0;T<4;T++){let w=o+1.4+(h-2.8)*(T+.5)/4;for(let E=0;E<2;E++){let A=-4.55-E*4.75;t.da(W(w,A,c-1.35,0,Math.PI/
2),ot((h-2.8)/4-.4,4.4,.42,.25,.1).translate(0,0,0),dt(m,1.12-E*.1),{ao:.85,su:1.15}),r.da(W(w,A+.5,c-.42),new Oe(.17,.17,5.4,12).rotateZ(Math.PI/2),_n);
for(let C of[-1,1])r.da(W(w+C*2.4,A+.5,c-.7),new Oe(.12,.12,.6,8).rotateX(Math.PI/2),_n)}}let f=Vv();f.repeat.set(26,22),a(new $e(330,260).rotateX(-Math.
PI/2),new _e({map:f,roughness:.5}),{ombra:!1}).position.set(40,Hi,40);let x=new Se,y=[F("#ffd9e2"),F("#ff9fb4")];for(let T=0;T<9;T++)x.da(W(0,.15,0),new _t(
1.1+T*1.35,.78,6,36).rotateX(Math.PI/2).scale(1,.62,1),y[T%3===2?1:0],{ao:.7,su:1.05});x.da(W(0,.2,0),vt(1,.5,1,18,8),y[1]),a(x.geo(),new _e({vertexColors:!0,
roughness:1}),{ombra:!1}).position.set(30,Hi,69);let b=new Se,_=F("#38c0b4");for(let T of[-1,1]){let w=W(T*2.4,0,0,T*.12);b.da(w,es(la(3.4,8.6,1.7),.7,
.2),dt(_,.7),{ao:.7}),b.da(Mt(w,0,.5,-1.7),vt(1.75,1.5,2.5,20,12),(E,A)=>A<-.2?dt(_,.6):_,{ao:.7,su:1.1})}let S=a(b.geo(),n.mat.opaco,{ombra:!1});S.position.
set(56,Hi,66),S.rotation.y=2.7}function SS({W:n,FN:e,metti:t}){let i=new Se,r=F("#8ed6d0"),a=.06;for(let m=-9;m<18;m++)for(let g=-3;g<7;g++){let f=m*Xi+
.8,v=g*Xi*.5,x=Xi,y=Xi*.5,M=.9+$()*.16,b=Sa,_=g%2?x/2:0,S=dt(r,M),T=(w,E,A)=>[f+_+w,v+E,b+A];i.quad(T(a,a,.1),T(x-a,a,.1),T(x-a,y-a,.1),T(a,y-a,.1),dt(
S,.92),dt(S,1.06))}t(i.geo(),n.mat.lucido,{ombra:!1}),t(new $e(260,60),new _e({color:"#4b98a3",roughness:.8}),{ombra:!1}).position.set(40,10,Sa);let s=2.2,
l=77.8,c=1.05,h=19;t(new $e(l-s,h-c),new _e({map:Fv(),roughness:.08,metalness:.35,envMapIntensity:.9}),{ombra:!1}).position.set((s+l)/2,(c+h)/2,Sa+.28);
let u=new Se,p=(m,g)=>u.da(W((s+l)/2,m,Sa+.3),ot(l-s+.9,.5,g,.2,.08),_n,{ao:.75});p(c-.34,.42),p(h-.08,.42);for(let m of[s-.2,l+.2])u.da(W(m,(c+h)/2,Sa+
.3),new Oe(.24,.24,h-c+.4,12),_n);for(let m of[186,387,588,3012,3213,3414]){let g=m/45;u.da(W(g,h-1.5,Sa+.5),new Oe(.75,.95,.4,24).rotateX(Math.PI/2),
_n),e.da(W(g,h-1.5,Sa+1.35),vt(.86,.86,.86,18,12),[2.1,1.85,1.35])}t(u.geo(),n.mat.cromo,{ombra:!1})}function TS({W:n,FC:e,FO:t,metti:i}){let a=[],o=[],
s=[],l=[],h=F("#e9f3f5"),d=F("#cfe6ee"),u=F("#7dbdd6"),p=(T,w)=>qt(T,w),m=(T,w)=>{let E=Ss(T,w),A=p(T,w),C=ae((tu-A)/2.4),U=Math.hypot(T-De.x,w-De.z),
V=h.map((H,G)=>ie(H,d[G],C*.55));if(E<ya){let H=ae((ya-E)/.1)*ae((E-.5)/.3)*.34;V=V.map((G,q)=>ie(G,u[q],H))}return U<De.r&&(V=V.map((H,G)=>ie(H,u[G],
.35*ae((De.r-U)/3)))),V},g=T=>w=>[Et.x+Math.cos(w)*Et.rx*T,Et.z+Math.sin(w)*Et.rz*T],f=T=>w=>[De.x+Math.cos(w)*T,De.z+Math.sin(w)*T],v=(T,w,E)=>A=>{let C=T(
A),U=w(A);return[ie(C[0],U[0],E),ie(C[1],U[1],E)]},x=T=>w=>{let E=f(De.r-.5)(w);return[ie(xi.x,E[0],T),ie(xi.z,E[1],T)]};[...[1,.992,.982,.97,.958,.946,
.935,ya].map(g),...[.03,.07,.12,.18,.25,.33,.42,.52,.63,.74,.85,.94].map(T=>v(g(ya),f(De.r+.35),T)),...[.35,.18,.06,0,-.06,-.18,-.5].map(T=>f(De.r+T)),
...[.9,.78,.65,.52,.4,.28,.16,.07].map(x)].forEach((T,w)=>{for(let E=0;E<176;E++){let[A,C]=T(E/176*Ye),U=[-(p(A+.02,C)-p(A-.02,C))/(2*.02),1,-(p(A,C+.02)-
p(A,C-.02))/(2*.02)],V=Math.hypot(...U);if(a.push(A,w?p(A,C):-.05,C),s.push(U[0]/V,U[1]/V,U[2]/V),o.push(...m(A,C)),w){let H=(w-1)*176+E,G=(w-1)*176+(E+
1)%176;l.push(H,H+176,G,G,H+176,G+176)}}});let M=a.length/3;a.push(xi.x,Ms,xi.z),s.push(0,1,0),o.push(...m(xi.x,xi.z));for(let T=0;T<176;T++)l.push(M-
176+T,M,M-176+(T+1)%176);let b=new Le;for(let[T,w]of[["position",a],["normal",s],["color",o]])b.setAttribute(T,new ve(w,3));b.setIndex(l),n.ceramica=u2(
n,new Dt({vertexColors:!0,roughness:.3,clearcoat:.6,clearcoatRoughness:.08,envMapIntensity:.42})),i(b,n.ceramica);{let T=new Se,w=F("#1f6f80"),E=200,A=(U,V,H)=>[
Et.x+Math.cos(U/E*Ye)*(Et.rx*V[0]+V[1]),H,Et.z+Math.sin(U/E*Ye)*(Et.rz*V[0]+V[1])];for(let U=0;U<E;U++)T.quad(A(U,[1,.13],.012),A(U+1,[1,.13],.012),A(
U+1,[.992,0],.034),A(U,[.992,0],.034),w);let C=T.geo();i(C,new _e({vertexColors:!0,roughness:.7,side:bt}),{ombra:!1})}let _=Ms+.02,S=W(xi.x,_,xi.z);e.
tornio(S,[[0,.02],[1.62,.05],[1.7,.12],[1.95,.14],[2.05,.06],[2.1,0]].reverse(),44,_n,{ao:.8});for(let T=0;T<9;T++){let w=T/9*Ye;t.da(Mt(S,Math.cos(w)*
1.05,.09,Math.sin(w)*1.05),new Oe(.24,.24,.02,14),F("#0b2a3a"))}e.da(Mt(S,0,.1,0),vt(.42,.12,.42,18,8),_n)}function wS({W:n,metti:e}){let i=[1.012,.994,
.978,.955,.91,.85,.77,.67,.55,.42,.28,.14],r=[],a=[],o=[],s=F("#b9fbff"),l=F("#35d3ee"),c=F("#0a86cc"),h=(g,f,v)=>{let x=ge((Qt-qt(g,f))/(Qt-Ms),0,1),
y=ae(x*1.15),M=s.map((b,_)=>ie(ie(b,l[_],ae(x*5)),c[_],y));r.push(g,Qt,f),a.push(...v>.99?[1,1.15,1.18]:M,v>.99?.85:ie(.62,.88,ae(x*1.6)))};i.forEach(
(g,f)=>{for(let v=0;v<176;v++){let x=v/176*Ye;if(h(De.x+Math.cos(x)*De.r*g,De.z+Math.sin(x)*De.r*g,g),f){let y=(f-1)*176+v,M=(f-1)*176+(v+1)%176;o.push(
y,y+176,M,M,y+176,M+176)}}});let d=r.length/3;h(De.x,De.z,0);for(let g=0;g<176;g++)o.push(d-176+g,d,d-176+(g+1)%176);let u=new Le;u.setAttribute("posi\
tion",new ve(r,3)),u.setAttribute("color",new ve(a,4)),u.setAttribute("normal",new ve(r.map((g,f)=>f%3===1?1:0),3)),u.setIndex(o),n.onde={value:0},n.agita=
{value:0},n.getto={value:new L(Fr.x,De.z-De.r+.6,0)};let p=n.mAcqua=new Dt({vertexColors:!0,transparent:!0,roughness:.06,clearcoat:1,clearcoatRoughness:.03,
envMapIntensity:1.25,depthWrite:!1});p.onBeforeCompile=g=>{Object.assign(g.uniforms,{ora:n.onde,agita:n.agita,getto:n.getto}),g.vertexShader=`varying \
vec3 vP;
`+g.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vP=(modelMatrix*vec4(position,1.)).xyz;`),g.fragmentShader=`varying vec3 vP;uniform float ora,agita;uniform vec3 getto;
`+g.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
  {vec2 q=vP.xz+.35*vec2(sin(vP.z*1.1+ora*.7),cos(vP.x*.9-ora*.6));float a=abs(sin(q.x*1.05+sin(q.y*.8+ora*.5)*1.3+ora*.25)),b=abs(sin(q.y*1.25-sin(q.\
x*.7-ora*.4)*1.4-ora*.3));
  float r=pow(1.-min(a,b),9.)*(.35+.65*smoothstep(-.3,.8,sin(q.x*.6-q.y*.5+ora*.35)));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.8,1.08,1.15),r*.55);\
diffuseColor.a=max(diffuseColor.a,r*.8);}`).replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
  {vec2 q=vP.xz;vec2 d=vec2(cos(q.x*2.1+ora*1.6+sin(q.y*1.7-ora*.9)*1.4),cos(q.y*2.4-ora*1.3+sin(q.x*1.5+ora*.7)*1.6))*(.055+.05*agita);
  vec2 e=q-getto.xy;float l=length(e);d+=e/max(l,.05)*cos(l*5.-ora*13.)*.28*agita*exp(-l*.42);
  normal=normalize(normal+(viewMatrix*vec4(d.x,0.,d.y,0.)).xyz);nonPerturbedNormal=normal;}`)};let m=e(u,p,{ombra:!1});m.renderOrder=1,n.specchioAcqua=
m}function AS({FO:n,FL:e}){let t=W(yt.x,0,yt.z,-yt.a),i=yt.lungo,r=yt.alto,a=F("#ff6b57"),o=F("#f3e7cc"),s=F("#a9b3ac");for(let[w,E]of[[yt.entra+.002,
yt.da+.004],[yt.fino-.004,.998]]){let C=Array.from({length:35},(G,q)=>{let N=ie(w,E,q/34),Z=Ta(N),ee=lo(N),Q=N*i,j=Math.min(.07,ee*.5);return[[Q,0,-Z-
.03],[Q,ee-j,-Z],[Q,ee,-Z+j],[Q,ee,Z-j],[Q,ee-j,Z],[Q,0,Z+.03]]}),U=G=>{let q=ie(w,E,G/34);return Math.abs((q-(w<.5?0:w))*i/.62%1)<.2&&lo(q)>.1?s:o};uu(
e,t,C,(G,q)=>q===0||q===5?dt(s,.62):q===1||q===4?dt(o,1.06):U(G),!1);let V=w<.5?34:0,H=C[V].map(G=>e.v3(t,G));for(let G=1;G<5;G++)V?e.tri(H[0],H[G+1],
H[G],dt(s,.8)):e.tri(H[0],H[G],H[G+1],dt(s,.8))}for(let w of[-1,1]){let E=Array.from({length:16},(A,C)=>{let U=ie(yt.entra+.008,yt.stretta+.012,C/15);
return[U*i,lo(U)+.13,w*(Ta(U)+.02)]});e.da(t,gn(E,.16,44,10),a,{ao:.85,su:1.1});for(let A of[E[0],E[15]])e.da(Mt(t,...A),vt(.16,.16,.16,10,8),a)}let l=yt.
da-.012,c=yt.fino+.012,h=120,d=w=>{let E=w<.27?1.12+.07*ae(w/.27):w<.49?1.19:w<.76?1.19-.13*ae((w-.49)/.27):1.06+.1*ae((w-.76)/.1),A=.95/((c-l)*i),C=w<
A?(A-w)/A:w>1-A?(w-1+A)/A:0;return E*Math.sqrt(Math.max(4e-4,1-C*C))},u=F("#16b0b4"),p=F("#0c7f8e"),m=F("#8fe3da"),g=F("#dff5f2"),f=F("#114a5c"),v=Array.
from({length:h+1},(w,E)=>{let A=E/h,C=d(A),U=ie(l,c,A)*i,V=.62;return[[-1,-.42],[-.92,-.13],[-.76,0],[0,0],[.76,0],[.92,-.13],[1,-.42],[.8,-V],[0,-V-.06],
[-.8,-V]].map(([H,G])=>[U,r+G*Math.min(1,C*2),H*C])}),x=w=>w>.765?g:w>.56?m.map((E,A)=>ie(u[A],E,ae((w-.56)/.05))):u;uu(e,t,v,(w,E)=>{let A=w/h,C=x(A);
return E>6?dt(C,.34):E===0||E===6?dt(C,A>.6?.7:.6):E===1||E===5?dt(C,1.12):C});let y=w=>ie(l,c,w)*i;n.da(Mt(t,y(.29),r+.002,0),ot(y(.5)-y(.08),1.5,.012,
.72,.004,10),f);for(let w=0;w<11;w++){let E=.23+w*.032,A=E*i;e.da(Mt(t,A,r-.05,0,.16),ot(.2,1.08-.22*Math.abs(w-5)/5,.1,.1,.04,5),w%2?F("#5fe0d6"):F("\
#9cf3e6"))}e.da(Mt(t,y(.62),r+.002,0),new zt(.42,5).rotateX(-Math.PI/2).scale(3.4,1,.62),F("#fbffff"));let M=oo.da*i,b=oo.fino*i,_=11,S=F("#159fc4"),T=F(
"#8fe9e6");n.da(Mt(t,(M+b)/2,r-.02,0),ot(b-M+.1,1.72,.04,.8,.01,8),F("#8fc9d2"));for(let w=0;w<_;w++)for(let E=-3;E<=3;E++){let A=ie(M+.16,b-.16,w/(_-
1)),C=E*.24+(w%2?.06:-.06),U=Math.hypot((w/(_-1)-.5)*2.05,E/3.3);U>1.12||n.cil(Mt(t,A,r,C),.085,.075,oo.alte-(U>.75?0:.012),7,U>.75?S:(w+E)%2?hu:T,{ao:.7,
su:1.15})}}function ES({metti:n}){let{l:e,w:t,lancio:i}=Mn,r=F("#e8433f"),a=F("#b92a34"),o=F("#ffe9cf"),s=26,l=[],c=.17;for(let y=0;y<=40;y++)l.push([
ie(-e/2,i-.32,y/40),0]);for(let y=1;y<=8;y++){let M=y/8*Math.PI*.5;l.push([i-.32+Math.sin(M)*.34,-.34*(1-Math.cos(M))])}l.push([i+.02,-.6]);for(let y=0;y<=
10;y++)l.push([ie(i+.06,e/2,y/10),0]);let h=[],d=[],u=[],p=[],m=ws(i-.34,0);l.forEach(([y,M],b)=>{for(let _=0;_<=s+4;_++){let S=ge((_-2)/s,0,1),T=(S-.5)*
t,w=_<1||_>s+3,E=_<2||_>s+2,A=Gr(Mn,y,T*(E?1.008:1)),C=qt(A.x,A.z),U=y>i,V=U&&M===0?ws(y,T):M<0&&y>i-.34?Math.max(C+.1,ws(i-.34,T)+M):ws(y,T);h.push(A.
x,w?C+.01:E?V-.1:V,A.z),d.push(y*.55,T*.55+(w?.2:E?.1:0));let H=[[-2.75,.11],[-2.42,.2],[2.6,.16]].some(([q,N])=>Math.abs(y-q)<N),G=(w?.45:E?.8:1)*(U&&
M===0&&y<i+.5?ie(.5,1,(y-i)/.5):1);u.push(...dt(H?o:M<-.1?a:r,G))}if(b){let _=s+5;for(let S=0;S<_-1;S++){let T=(b-1)*_+S,w=T+_;p.push(T,T+1,w,T+1,w+1,
w)}}});let g=new Le;g.setAttribute("position",new ve(h,3)),g.setAttribute("uv",new ve(d,2)),g.setAttribute("color",new ve(u,3)),g.setIndex(p),g.computeVertexNormals();
let f=kv();n(g,new _e({vertexColors:!0,map:f,bumpMap:f,bumpScale:1.6,roughness:1,side:bt}));let v=new Se,x=60;for(let y of[-1,1])for(let M=0;M<x;M++){
let b=(M/(x-1)-.5)*(t-.16),_=y*(e/2+.1),S=Gr(Mn,_,b),T=qt(S.x,S.z);v.da(W(S.x,T+.05,S.z,-Mn.a+($()-.5)*.5),new ft(.3,.045,.06),dt(o,.8+$()*.25))}n(v.geo(),
new _e({vertexColors:!0,roughness:1}))}var CS=n=>{let e=n.geo();return e.setAttribute("uv",new ve(n.uv,2)),e};function RS({FO:n,metti:e}){let t=F("#ff\
c92e"),i=F("#1f9c63"),r=new Se;du(n,wa,wa.h,[[0,.34,i],[.34,.98,t]],{r:.55,n:20}),du(r,{...wa},wa.h+.006,[[.97,.98,t]],{r:.55,n:20,uv:!0}),e(CS(r),new _e(
{map:Gv(),roughness:.95}),{ombra:!1})}function PS({FO:n}){Ol(n,yi[0]),Ol(n,yi[2])}function zS({W:n,FO:e,FL:t,metti:i}){let r=Dv,a=.5,o=F("#fbffff"),s=F(
"#16283a"),l=Math.cos(r.a),c=Math.sin(r.a),h=(f,v,x=.012)=>[r.x+f*l-v*c,x,r.z+f*c+v*l];for(let f=0;f<2;f++)for(let v=0;v<10;v++){let x=(f-.5)*a,y=(v-4.5)*
a,M=a/2;e.quad(h(x-M,y+M),h(x+M,y+M),h(x+M,y-M),h(x-M,y-M),(f+v)%2?o:s)}for(let f of[-1,1]){let[v,,x]=h(0,f*3.05);t.da(W(v,0,x,-r.a),ot(1.3,.42,.22,.2,
.08),F("#ffb52e"))}nm(t,gu(Ts),Ts),nm(t,gu(au),au,F("#4bb8ee"));let d=64,u=[],p=[];[[0,.045],[.7,.043],[.9,.034],[.98,.014],[1,.004]].forEach(([f,v],x)=>{
for(let y=0;y<d;y++){let M=y/d*Ye,b=f*(1+.09*Math.sin(M*3+.7)+.055*Math.cos(M*5)),_=Gr(ru,Math.cos(M)*b*ru.l/2,Math.sin(M)*b*ru.w/2);if(u.push(_.x,v,_.
z),x){let S=(x-1)*d+y,T=(x-1)*d+(y+1)%d;p.push(S,S+d,T,T,S+d,T+d)}}});let g=new Le;g.setAttribute("position",new ve(u,3)),g.setIndex(p.reverse()),g.computeVertexNormals(),
i(g,n.mPozza=new Dt({color:"#4fcdea",transparent:!0,opacity:.62,roughness:.04,clearcoat:1,envMapIntensity:1.6,depthWrite:!1}),{ombra:!1}).renderOrder=
1}function IS({FL:n,W:e,metti:t}){let i=[[F("#ff9fbd"),F("#ffd3e0")],[F("#ffcf45"),F("#fff0a8")]],r=new Se;ou.forEach((a,o)=>{let{r:s,h:l}=a,c=W(a.x,0,
a.z,o?.2:-.15),h=vt(s,l*.5,s*.84,36,18),d=h.attributes.position;for(let u=0;u<d.count;u++){let p=d.getY(u)/(l*.5),m=Math.sign(p)*Math.abs(p)**.55,g=d.
getX(u),f=d.getZ(u),v=Math.hypot(g/s,f/(s*.84)),x=v>.02?Math.min(1.35,1/Math.max(.62,v)**.55):1,y=Math.min(1,v*x)/(v||1),M=Math.exp(-((v/.52)**4))*.07*
(p>0);d.setXYZ(u,g*y,m*l*.5-M*l,f*y)}h.computeVertexNormals(),n.da(Mt(c,0,l*.5,0),h,i[o][0],{ao:.68,su:1.1}),n.da(Mt(c,0,l*.945,0),new _t(s*.5,.045,7,
40).rotateX(Math.PI/2).scale(1,1,.84),i[o][1]);for(let u=0;u<16;u++){let p=$()*Ye,m=s*(.96+$()*.22),g=.07+$()*.17;r.da(W(a.x+Math.cos(p)*m,0,a.z+Math.
sin(p)*m*.88),new gt(g,10,5,0,Ye,0,Math.PI/2),[1,1,1])}}),e.mSchiumina=As({velo:.3}),t(r.geo(),e.mSchiumina,{ombra:!1,riceve:!1}).renderOrder=3}function lm(n,e,t,i,r,a,o,s=0,l=1){
let d=[],u=[],p=[];for(let g=0;g<=8;g++)for(let f=0;f<=26;f++){let v=Math.PI/2+s-(f/26-.5)*a,[x,y]=t(g/8),M=Math.cos(v),b=Math.sin(v),_=new L(Math.sign(
M)*Math.abs(M)**l*x*1.012,ie(i,r,g/8),Math.sign(b)*Math.abs(b)**l*y*1.012).applyMatrix4(e);if(d.push(_.x,_.y,_.z),u.push(f/26,g/8),f&&g){let S=g*27+f,
T=S-26-1;p.push(T-1,S,T,T-1,S-1,S)}}let m=new Le;m.setAttribute("position",new ve(d,3)),m.setAttribute("uv",new ve(u,2)),m.setIndex(p.reverse()),m.computeVertexNormals(),
n(m,new _e({map:o,roughness:.35,side:bt}),{ombra:!1})}function LS({FL:n,FC:e,metti:t}){let[i,r,a]=Jf,o=W(i.x,0,i.z,.1),s=2.2,l=F("#ef3b2f"),c=F("#0f3d\
4f");n.tornio(o,[[0,0],[s*.88,0],[s,.22],[s*1.02,1.2],[s,3.6],[s*.92,4.3],[s*.66,4.95],[s*.5,5.15],[s*.46,5.3]],44,l,{ao:.66,su:1.08}),n.tornio(o,[[s*
.52,5.2],[s*.56,5.28],[s*.56,6.15],[s*.5,6.32],[0,6.34]],32,(f,v,x)=>dt(c,.9+.5*(Math.sin(Math.atan2(x,f)*20)>0)*(v<6.2)),{ao:.7,su:1.2}),lm(t,o,f=>[s*
(1.02-.02*f),s*(1.02-.02*f)],1.05,3.45,2.5,cu("arancia")),o=W(r.x,0,r.z,-.1),s=1.95;let h=F("#7a45d6"),d=F("#eef1f8");n.tornio(o,[[0,0],[s*.92,0],[s*1.02,
.2],[s*1.02,3.3],[s*.96,3.75],[s*.6,4.2],[s*.4,4.3]],44,h,{ao:.62,su:1.12}),n.tornio(o,[[s*.45,4.24],[s*.47,4.3],[s*.47,4.72],[s*.4,4.8],[0,4.8]],28,d,
{ao:.7}),e.cil(o,.17,.17,.75,14,_n,{y0:4.75}),n.da(Mt(o,0,5.5,0),ot(.98,.98,.5,.3,.12),d),n.da(o,gn([[0,5.78,.1],[-.7,5.86,.2],[-1.5,5.8,.36],[-1.72,5.42,
.42]],.19,18,10),d),lm(t,o,()=>[s*1.02,s*1.02],.9,3.05,2.5,cu("goccia")),o=W(a.x,0,a.z,.18),s=2;let u=F("#25b36b"),p=F("#0d6a5c"),m=(f,v,x)=>Array.from(
{length:36},(y,M)=>{let b=M/36*Ye,_=Math.cos(b),S=Math.sin(b);return[Math.sign(_)*Math.abs(_)**.72*f,x,Math.sign(S)*Math.abs(S)**.8*v]});n.da(o,es(la(
s*1.25,s*.95,.8),.95,.1,6),(f,v,x)=>dt(p,.85+.35*(Math.sin(f*9)>0)),{ao:.7});let g=[[.9,.9,.72],[1,1.05,.86],[1.6,1.4,.94],[2.9,1.72,.84],[4.2,1.9,.54],
[5.1,1.98,.2],[5.25,2,.1],[5.9,2,.1]].map(([f,v,x])=>m(v,x,f));uu(n,o,g,(f,v)=>dt(f>5?dt(u,.72):u,.78+.3*(f/7)+(v%36>18?.02:0))),n.quad(...[g[7][18],g[7][0],
g[7][9],g[7][27]].map(f=>n.v3(o,f)),dt(u,.8)),lm(t,o,f=>[ie(1.49,1.86,f),ie(.94,.66,f)],1.95,3.85,2.2,cu("foglia"),0,.76)}function OS({FL:n}){let e=$f,
t=gu(e),i=F("#f0525c"),r=.42,a=24,o=e.l;n.da(Mt(t,0,0,-e.w/2+.75),ot(o,1.5,r,.5,.14),i,{ao:.66,su:1.12}),n.da(Mt(t,0,r-.012,-e.w/2+.45),ot(o-1.4,.2,.03,
.1,.01),F("#ffc4bd"));for(let s=0;s<=a;s++){let l=ie(-o/2+.28,o/2-.28,s/a),c=s===0||s===a,h=c?2.6:2.3;n.prisma(Mt(t,l,.06,-e.w/2+1.3,Math.PI/2*3),[[0,
0],[h,.05],[h+.08,.14],[h,.2],[0,r-.12]],c?.46:.24,i,{fianco:dt(i,.8),ao:.62})}}function NS({FL:n,metti:e}){let t=Qf,i=gu(t),r=t.l,a=30,o=40,s=[],l=[],
c=[];for(let v=0;v<=a;v++){let x=v/a,y=(x-.5)*r,M=ie(.14,1.32,Math.sin(Math.min(1,x*1.12)*Math.PI/2)**.8),b=ie(1.98,1.45,x**1.5)*(x>.965?1-(x-.965)*9:
1);for(let _=0;_<=o;_++){let S=_/o*Ye,T=Math.cos(S),w=Math.sin(S),E=new L(y,M+w*M,Math.sign(T)*Math.abs(T)**.82*b).applyMatrix4(i);if(s.push(E.x,E.y,E.
z),l.push(x,Math.sign(T)*Math.abs(T)**.82*-.5+.5),v&&_){let A=v*(o+1)+_,C=A-o-1;c.push(C-1,C,A,C-1,A,A-1)}}}let h=new Le;h.setAttribute("position",new ve(
s,3)),h.setAttribute("uv",new ve(l,2)),h.setIndex(c),h.computeVertexNormals(),e(h,new _e({map:Bv(),roughness:.28,side:bt}));let d=F("#eaf3f7"),u=r/2,p=1.3;
n.da(Mt(i,u-.06,p,0,0,0,-Math.PI/2),new Jt([[1.12,0],[1.02,.16],[.62,.38],[.56,.42],[.56,.95],[.46,1]].map(v=>new se(...v)),30),d,{ao:.8});for(let v=0;v<
3;v++)n.da(Mt(i,u+.48+v*.16,p,0,0,Math.PI/2,Math.PI/2),new _t(.57,.045,6,26).rotateX(0),dt(d,.8));let m=[[u+.8,p-.05,0],[u+1.5,.72,.1],[u+2.3,.5,-.7],
[u+3.3,.48,-.9],[u+4,.48,.1],[u+4.7,.48,1],[u+5.7,.46,.8],[u+6.3,.44,-.1]];n.da(i,gn(m,.46,70,14),(v,x,y)=>{let M=Math.sin(v*2.2+Math.atan2(y,x)*3);return M>
.45?F("#25cfc4"):M>.3?F("#9ff0e8"):hu},{ao:.74,su:1.05}),n.da(Mt(i,u+6.3,.44,-.1),vt(.44,.42,.44,14,9),hu,{ao:.8});let g=Mt(i,u-.4,0,4.1,.5),f=F("#1f5\
6b8");n.tornio(g,[[0,0],[.86,0],[.92,.08],[.92,1.02],[.84,1.14],[0,1.14]],30,(v,x,y)=>dt(f,.82+.4*(Math.sin(Math.atan2(y,v)*16)>0)*(x<1.05)),{ao:.7,su:1.15})}
function DS({FO:n,FL:e}){let t=W(_s.x,0,_s.z),i=F("#e8743f"),r=_s.r;n.tornio(t,[[0,0],[r*.72,0],[r*.76,.1],[r*.92,1.75],[r*1.04,1.78],[r*1.06,2.45],[r*
.94,2.5],[r*.9,2.2],[0,2.2]],40,(a,o,s)=>o>2.15&&Math.hypot(a,s)<r*.92?F("#5a3a2a"):i,{ao:.62,su:1.1}),[[9,.34,3.5,1.35],[7,.78,2.9,1.2],[5,1.2,2.2,1]].
forEach(([a,o,s,l],c)=>{for(let h=0;h<a;h++){let d=vt(s*.5,.32,l*.5,18,12),u=d.attributes.position;for(let p=0;p<u.count;p++){let m=u.getX(p)/s+.5;u.setY(
p,u.getY(p)*(1-m*.3)+m*m*.85),u.setZ(p,u.getZ(p)*(.62+1.1*Math.sin(Math.min(1,m*1.25)*Math.PI*.62))*(m>.85?1-(m-.85)*2.4:1))}d.computeVertexNormals(),
d.translate(s*.5,0,0),e.da(Mt(t,0,2.35+c*.3,0,h/a*Ye+c*.45,0,o),d,(p,m,g)=>{let f=p/s,v=f>.92?F("#ff9c8a"):Math.abs(g)>l*.42*(1.1-f*.4)?F("#c9f08a"):F(
"#35b56a");return dt(v,.68+.42*f)})}})}function US({FC:n,FN:e}){for(let{x:t,z:i}of em)n.tornio(W(t,0,i),[[0,0],[.72,0],[.74,.1],[.34,.2],[.26,.34],[.4,
.46],[0,.46]],28,_n,{ao:.75}),e.da(W(t,1.1,i),vt(.72,.72,.72,24,16),[1.5,1.36,1.05])}var p2={sfondo:"#17323c",strada:"#7fcdc6",nebbia:{colore:"#1d4650",gara:[46,120],pano:[110,300]},cielo:["#f4fbff","#7fb9bd"],riflessi:{fondo:"#6f9aa6",
luci:[[-7,7,-4,5,.3,4,"#ffffff",7],[3,8,-5,6,.3,1.2,"#fff6e0",6],[9,4,-2,.4,5,8,"#cdeeff",2.4],[0,3,-10,18,4,.4,"#dff6ff",2.2],[0,4,11,16,3,.4,"#8fd4d\
2",.9],[0,-4,0,20,.4,20,"#4f9a9c",.8]]},immagine:{soglia:[1.25,2.6],bagliore:[.16,.22],esposizione:.86,vignetta:.5,colore:1.16},ombre:{lato:24,su:22,giu:22,
lontano:150,pano:1.75},freccia:"#ff4f8b",luci:[{cielo:.95,sole:2.9,colore:"#fff6e6",da:[-20,40,-20],ambiente:.42},{cielo:.93,sole:3,colore:"#fff0d6",da:[
-14,41,-21],ambiente:.42},{cielo:.9,sole:3.05,colore:"#ffe9c8",da:[-6,42,-21],ambiente:.42},{cielo:.88,sole:3.1,colore:"#ffe0b8",da:[3,42,-20],ambiente:.42}],
pano:{largo:{centro:[40,26],raggio:58,quota:47,angolo:-.04,oscilla:.1,guarda:[40,0,24.5],campo:41}},costruisci:d2,tracce:{opaco:.34,colore:n=>{if(n.sup&&
(n.sporca=1.5),n.sup==="schiuma")return null;let e=n.sporca||0;return n.sporca=Math.max(0,e-.04),e>0?"#ffffff":n.deriva>.12&&n.speed>90?"#27525c":null}},
prepara(n){let[e]=n.W.matAuto;e.color.setScalar(.9),e.envMapIntensity=.6,e.roughness=.3,n.W.contorno.uniforms.s.value=.0021,n.W.contornoForte.uniforms.
s.value=.0034},nuova(n){s2(n.W),n.W.portaAperta=!1},anima(n,e,t,i,r){if(n.onde.value=i,o2(n,e,t,i,r),e.aperta&&!n.portaAperta){n.portaAperta=!0;for(let a of n.
sponde)a.porta&&a.volo==null&&r.schizzi(a.x,a.y+.3,a.z,7,"#e4faff",2.6,3);ah(n,De.x,De.z)}for(let a of e.cars){if(a.tuffa&&(a.tuffa=!1,co(n,a.rx,a.rz,
.8),co(n,a.rx,a.rz,1.3),r.schizzi(a.rx,Qt+.2,a.rz,28,"#bdf4ff",3.6,6.4,1.1),r.schizzi(a.rx,Qt+.2,a.rz,12,"#ffffff",2.6,5)),a.tonfo){a.tonfo=!1;for(let o=0;o<
7;o++)r.nuvola(a.rx+Math.cos(o*.9)*.4,a.rh+.1,a.rz+Math.sin(o*.9)*.4,Math.cos(o*.9)*2,Math.sin(o*.9)*2,.2,.5)}if(a.atterra&&!a.cade&&!a.via)for(let o of[
-1,1])r.nuvola(a.rx-Math.sin(a.ra)*o*.3,a.rh+.08,a.rz+Math.cos(a.ra)*o*.3,-Math.sin(a.ra)*o*1.4,Math.cos(a.ra)*o*1.4,.13,.34);a.sup!==a.supPrima&&(a.supPrima=
a.sup,a.sup&&r.schizzi(a.rx,a.rh+.15,a.rz,10,a.sup==="sapone"?"#a8f7d6":"#ffffff",3,3)),a.sup==="schiuma"&&a.speed>80&&t>0&&Math.random()<t*22&&r.schizzi(
a.rx-Math.cos(a.ra)*.5,a.rh+.1,a.rz-Math.sin(a.ra)*.5,1,"#ffffff",1.6,2.6)}}};var f2=1.05,m2=.95,BS=.63,vu=m2-BS,FS=(n,e,t)=>{if(e>21||n<42)return null;let{u:i,v:r}=so(n,e),a=lo(i);return a>.3&&Yf(i,r,.24)&&t>a-.35?a:null},cm=n=>n.
apre!=null&&n.apre>=Pn.durata,g2={nuova(n,e,t){Object.assign(n,{perle:pu(t),apre:null,crollo:null,flusso:null,sapone:null,spinta:null,batuffolo:null,tuffo:null})},
quadro(n,e){let t=window.TTREnvironmentEvents,i=e.environmentEvents,r=i?.active,a=r?.def,o=e.regole3d,s=a&&t.zone(i),l=a?i.elapsed-r.at:0;n.ora=e.time,
n.apre=o?o.mossa==null?null:e.time-o.mossa:99,n.crollo=o?.pioggia==null?null:e.time-o.pioggia,n.flusso=a?.kind==="water"?{livello:s?.level||0,eta:l,avviso:a.
warning,dura:a.duration}:null,n.sapone=a?.kind==="soap"?{x:a.x/45,z:a.y/45,a:a.a||0,rx:a.rx/45,rz:a.ry/45,i:2+(a.p*1e3|0)%13,eta:l,avviso:a.warning,livello:s?.
level||0}:null,n.spinta=o?.pizzico&&e.time-o.pizzico.t<1.6?{x:o.pizzico.x,z:o.pizzico.y,eta:e.time-o.pizzico.t}:null;let c=i?.bathPad;n.batuffolo=c?{x:c.
x/45,z:c.y/45,a:c.a}:yi[1]},mobili(n,e){n.tuffo=Qv(n.perle,n.crollo,e,n.cars)||n.tuffo},olio(n,e){let t=n.x/45,i=n.y/45,r=nu(t,i,cm(e)),a=r??ei(t,i),o=.4;
return{y:a+.02,pende:r!=null||Math.abs(a)<.01?0:ge(Math.atan2(ei(t+o,i)-ei(t-o,i),2*o),-.6,.6)}},quota(n,e,t,{vola:i,tot:r,u:a,terra:o},s){let l=n.prima,
c=e.tableFalling||0,h=n.rx,d=n.rz;if(c>0){let m=!(l.giu>0);if(m&&Object.assign(l,{vx:n.vxu,vz:n.vzu,h0:n.rh}),l.giu=c,n.cade=n.sotto=!0,n.grazia=0,e.tuffo3d!=
null&&s.ora-e.tuffo3d<f2+.2){let M=f2-c;return m&&(n.tuffa=!0),n.pend=-.42*ae(M/.35)+.14*Math.sin(M*9),n.piega=.3*Math.sin(M*7)*ae(M/.3),n.via||(n.via=
M>.9),ie(l.h0,Qt+.02,ge(M/.16,0,1)**2)-.72*ae((M-.16)/.72)}let g=m2-c,f=ge(g/vu,0,1),v=qt(h,d),x=so(h,d);m&&(l.lato=Math.sign(x.v)||1);let y=l.lato*Math.
max(0,Ta(ge(x.u,0,1))+.85-Math.abs(x.v))*ae(f*1.25);return n.rx-=Math.sin(yt.a)*y,n.rz+=Math.cos(yt.a)*y,n.piega=l.lato*1.5*Math.sin(Math.PI*Math.min(
1,f*.5))*(f<1?1:Math.max(0,1-(g-vu)*3.2)),n.pend=-.3*Math.sin(Math.PI*f),f>=1&&!l.tonfo&&(l.tonfo=!0,n.tonfo=!0),ie(l.h0,v+.02,f*f)+(f>=1?.12*Math.abs(
Math.sin((g-vu)*14))*Math.exp(-(g-vu)*7):0)}l.giu=0,l.tonfo=!1;let u=nu(h,d,cm(s)),p=u??(Zf(h,d)?Qt:FS(h,d,n.rh-n.sh)??o);return n.sup=u!=null?"schium\
a":null,e.environmentContact==="soap"&&(n.sup="sapone"),i?(l.salto??(l.salto=Math.max(n.rh-n.sh,p)),Math.max(p,ie(l.salto,p,a))+(r>.4?.62:.46)*4*a*(1-
a)):(l.salto=null,p)},suolo:(n,e,t,i)=>nu(n,e,cm(i))??ei(n,e)};var v2={T:jf,terreno:ei,scena:p2,stato:g2,telecamera:{gradi:48,distanza:26,campo:31},prova:{da:{x:1845,y:1215,a:0},stato:{perle:pu(()=>.5),apre:2,crollo:null,
spinta:null,ora:0,batuffolo:yi[1],tuffo:null,flusso:{livello:.8,eta:4,avviso:2.2,dura:8},sapone:{x:44,z:31,a:0,rx:1.4,rz:.8,i:4,eta:1,avviso:1.6,livello:.7}}}};var Rs={"colazione-turbo":cg,"box-di-biliardo":Fg,"desk-drift":Ev,"bagno-sprint":v2},Zt=null,Bl=null,ji=null,zs=null,ho=null,Ps=!1,xu=0,In={avvii:0,caricamentoMs:0,
tappe:null,scorta:0,errore:null,perdite:0},x2=()=>({quadri:0,secondi:0,lenti:0,lentissimi:0,scala:new Array(12).fill(0),cambi:[],chiamate:0,triangoli:0,
disegnoMs:0}),Ot=x2(),Ul=[],Cs=null,hm=!1,y2=new URL("auto/",document.currentScript?.src||new URL("assets/palco3d/palco3d.js",document.baseURI)).href,
um=()=>(document.querySelector('script[src*="palco3d.js"]')?.src||"").split("?v=")[1]||"",GS=(n,e,t)=>Promise.race([n,new Promise((i,r)=>setTimeout(()=>r(
Error("tempo scaduto: "+t)),e))]);function M2(){try{let n=document.createElement("canvas"),e=n.getContext("webgl2");if(!e)return!1;let t=e.getParameter(
e.MAX_TEXTURE_SIZE)>=4096;return e.getExtension("WEBGL_lose_context")?.loseContext(),t}catch{return!1}}function kS(n){dm();let e=document.createElement(
"canvas");e.id="palco3d",e.setAttribute("aria-hidden","true"),Object.assign(e.style,{position:"fixed",inset:"0",width:"100%",height:"100%",display:"no\
ne",touchAction:"none",pointerEvents:"none"});let t=document.getElementById("game");t.parentNode.insertBefore(e,t),ji=e,e.addEventListener("webglconte\
xtlost",i=>{i.preventDefault(),e===ji&&(Ps=!0,In.perdite++,In.errore="contesto WebGL perso")}),Zt=R1(Rs[n],e,{versione:um(),calmo:matchMedia("(prefers\
-reduced-motion:reduce)").matches,qualita:2}),Bl=z1(Rs[n]),ho=n,Ps=!1}function dm(){let n=Zt;ji?.remove(),Zt=Bl=ji=ho=zs=null;try{n?.chiudi()}catch{}}
async function VS(n,e,t=()=>{}){let i=performance.now(),r=()=>Math.round(performance.now()-i);if(In.errore=null,!Rs[n])return!1;try{let a=Promise.all(
e.map(l=>ol(l,y2,um())));if(a.catch(()=>{}),!Zt||ho!==n||Ps){if(!M2())throw Error("WebGL2 assente");kS(n)}let o=r();t(.4),await GS(a,2e4,"auto");let s=r();
return await Zt.schiera(e),t(.6),Zt.misura(),await XS(e.length),t(1),In.avvii++,In.caricamentoMs=r(),In.tappe={scena:o,auto:s-o,immagini:In.caricamentoMs-
s},!0}catch(a){return In.errore=String(a?.message||a).slice(0,160),console.warn("Palco 3D non disponibile:",In.errore),dm(),!1}}async function HS(n){let e=n.
slice(),t=async()=>{for(;e.length;)await ol(e.shift(),y2,um()),In.scorta++};await Promise.all([t(),t()])}async function XS(n){let{app:e,tele:t}=Zt,{da:i,
stato:r}=Rs[ho].prova,a=i.x/45,o=i.y/45,s={cars:Array.from({length:n},(c,h)=>({id:h,c:{},rx:a+h,rz:o,ra:0,rh:0,sh:0,speed:0,sterzo:0,deriva:0,vxu:0,vzu:0,
aTerra:!0,turbo:h?0:1,preda:null,lungo:1})),io:0,aperta:!1,mossa:.4,avanzata:0,pano:1,cordoli:[],t:0,olio:[{x:a+3,z:o,r:.7,fase:0,eta:1,resta:5}],scatole:[
{x:a+5,z:o,fase:0,pronta:!0}],...r};s.cars[0].preda=s.cars[n-1],t.posa(i),e.schizzi(a+1,.5,o,4,"#ffffff"),e.nuvola(a+1,.2,o,0,0),ji.style.display="blo\
ck",ji.style.visibility="hidden";for(let c of[1,1,0])s.pano=c,Zt.disegna(s,.016,1),await new Promise(h=>setTimeout(h,0));Zt.R.getContext().finish?.(),
ji.style.visibility="",ji.style.display="none",e.E.azzera()}function WS(n){zs=n,Ot=x2(),Ul=[],xu=0,hm=!1,Cs=null,Bl.nuova(n),Zt.vernicia(n.cars),Zt.nuovaGara(
n.player),ji.style.display="block"}var _2=n=>!!Zt&&!Ps&&!!n&&n.trackId===ho;function jS(n,e){zs===n&&Zt&&Zt.tele.passo(Rs[ho].mira?.(n.player)??n.player,
e)}function qS(n){let e=Ul.sort((r,a)=>r-a)[60];if(Ul=[],hm||e<=.0215)return;let t=Zt.qualita,i=r=>{Zt.qualita=r,Ot.cambi.push({t:+n.time.toFixed(1),da:t,
a:r,ms:+(e*1e3).toFixed(1)})};t>0?(Cs??(Cs={q:t,m:e}),i(t-1)):Cs&&e>Cs.m*.88&&(i(Cs.q),hm=!0)}function ZS(n,e,t){if(!_2(n))return!1;zs!==n&&WS(n);let i=performance.
now(),r=xu?(i-xu)/1e3:0,a=Math.min(.1,r);xu=i;try{let o=Bl.quadro(n,e,n.paused?0:a),s=o.cars[o.io];for(let[c,h,d]of o.rumori.splice(0))s&&Math.hypot(s.
rx-h,s.rz-d)<17&&window.TTRSound?.sfx?.(c);Zt.disegna(o,n.paused?0:a,t);let l=performance.now()-i;if(n.countdown<=0&&!n.finished&&!n.paused&&r>0&&r<2&&
!document.hidden&&(Ot.quadri++,Ot.secondi+=r,Ot.disegnoMs+=l,Ot.scala[Math.min(11,Math.floor(r*1e3/8.34))]++,r>.034&&Ot.lenti++,r>.05&&Ot.lentissimi++,
Ul.push(r),Ul.length>90&&qS(n),Ot.quadri%240===1)){let c=Zt.conto();Ot.chiamate=Math.max(Ot.chiamate,c.chiamate),Ot.triangoli=Math.max(Ot.triangoli,c.
triangoli)}return!Ps}catch(o){return In.errore=String(o?.stack||o).slice(0,400),console.error("Palco 3D fermato:",o),Ps=!0,b2(),!1}}function b2(){ji&&
(ji.style.display="none"),zs=null}function YS(){let n=Zt?.R.getContext(),e=n?.getExtension("WEBGL_debug_renderer_info");return{versione:"R6",circuito:ho,
errore:In.errore,perdite:In.perdite,caricamentoMs:In.caricamentoMs,tappe:In.tappe,scorta:In.scorta,fotogrammi:Ot.quadri,secondi:+Ot.secondi.toFixed(1),
fps:Ot.secondi?+(Ot.quadri/Ot.secondi).toFixed(1):null,oltre34ms:Ot.lenti,oltre50ms:Ot.lentissimi,distribuzione8ms:Ot.scala.slice(),disegnoMs:Ot.quadri?
+(Ot.disegnoMs/Ot.quadri).toFixed(2):null,qualita:Zt?.qualita??null,cambiQualita:Ot.cambi.slice(0,12),chiamate:Ot.chiamate,triangoli:Ot.triangoli,geometrie:Zt?.
conto().geometrie??null,dpr:Zt?.dpr??null,schermo:[innerWidth,innerHeight,devicePixelRatio],gpu:e?n.getParameter(e.UNMASKED_RENDERER_WEBGL):n?n.getParameter(
n.RENDERER):null}}window.TTRPalco3D=Object.freeze({versione:"R6",circuiti:Object.keys(Rs),supportato:M2,prepara:VS,scorta:HS,pronto:_2,passo:jS,disegna:ZS,
esci:b2,smonta:dm,diagnosi:YS,get attivo(){return!!zs},get _palco(){return Zt},get _stato(){return Bl}});})();
