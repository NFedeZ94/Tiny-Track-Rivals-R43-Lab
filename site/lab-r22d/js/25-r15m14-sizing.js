/* RC17-DOT: approved longitudinal/transverse visual size changes; source artwork retained. */
(()=>{'use strict';
const changes=Object.freeze({"polvere":[0.9,0.96],"apex":[0.96,0.97],"lampo":[1.03,1.0],"aero":[1.0043290043290043,1.0543379200672935],"roccia":[0.9195402298850576,0.9448691217958624],"behemoth":[0.9158371026910451,0.9443847212972114],"tuono":[0.9614414414414414,1.0664018330859117],"turbovan":[0.976,0.9687829936032628],"brezza":[0.9800020098482563,1.0500115392951814],"volt":[0.9701818181818183,1.0685653070417496],"martello":[0.943,0.8813289545051531],"titan":[0.9359614860568625,1.0416136521023076],"tempesta":[0.9712609970674487,1.1050057249662133],"neon":[1.0002909090909091,1.0661929528594025]});
function factors(id){return changes[id]||[1,1];}
function matrix(id,a,k=1){const [l,w]=factors(id),c=Math.cos(a),s=Math.sin(a),xy=(l-w)*s*c;return [l*c*c+w*s*s,k*xy,xy/k,l*s*s+w*c*c,0,0];}
function apply(ctx,id,a,k=1){if(changes[id])ctx.transform(...matrix(id,a,k));}
function anchored(ctx,id,a,k,x,y,draw){if(!changes[id])return draw();ctx.save();try{ctx.translate(x,y);apply(ctx,id,a,k);ctx.translate(-x,-y);return draw();}finally{ctx.restore();}}
function showroom(ctx,id,frame,count,x,y,draw){return anchored(ctx,id,Math.PI/4+frame/count*Math.PI*2,.56,x,y,draw);}
window.TTRSizing=Object.freeze({factors,matrix,apply,anchored,showroom});})();
