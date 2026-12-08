/* R15M14: approved longitudinal/transverse size changes; source artwork retained. */
(()=>{'use strict';
const changes=Object.freeze({polvere:[.90,.96],apex:[.96,.97],lampo:[1.03,1],aero:[1.05,1.01],roccia:[.90,.93],behemoth:[1.02,1.03]});
function factors(id){return changes[id]||[1,1];}
function matrix(id,a,k=1){const [l,w]=factors(id),c=Math.cos(a),s=Math.sin(a),xy=(l-w)*s*c;return [l*c*c+w*s*s,k*xy,xy/k,l*s*s+w*c*c,0,0];}
function apply(ctx,id,a,k=1){if(changes[id])ctx.transform(...matrix(id,a,k));}
function anchored(ctx,id,a,k,x,y,draw){if(!changes[id])return draw();ctx.save();try{ctx.translate(x,y);apply(ctx,id,a,k);ctx.translate(-x,-y);return draw();}finally{ctx.restore();}}
function showroom(ctx,id,frame,count,x,y,draw){return anchored(ctx,id,Math.PI/4+frame/count*Math.PI*2,.56,x,y,draw);}
window.TTRSizing=Object.freeze({factors,matrix,apply,anchored,showroom});})();
