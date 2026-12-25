/* Visual-only participant spectator. Never changes race.player, camera-based elimination or the network. */
(function(root,factory){const c=factory(root);if(typeof module==='object'&&module.exports)module.exports=c;else root.TTRR33Spectator=c;})(globalThis,root=>{'use strict';
function eligible(r){return !!(r&&r.mode==='online'&&!r.finished&&!r.paused&&r.player?.done&&Array.isArray(r.cars));}
function candidates(r){if(!eligible(r))return [];return r.cars.filter(c=>c&&c!==r.player&&c.id!==r.player.id&&!c.done&&!c.eliminated).sort((a,b)=>{const progress=c=>Number.isFinite(c.netProgress)?c.netProgress:Number(c.lapsCompleted||0)+Number(c.routeStableP??c.p??0);return progress(b)-progress(a)||a.id-b.id;});}
let last=null,manual=null,visible=false,node=null,label=null,previous=null,next=null,reset=null,current=null,lastKey='';
function mount(){if(node||!root.document)return;const d=root.document;node=d.createElement('aside');node.id='r33Spectator';node.hidden=true;node.setAttribute('aria-label','Modalità spettatore');const button=(txt,fn)=>{const b=d.createElement('button');b.type='button';b.textContent=txt;b.addEventListener('pointerdown',e=>e.stopPropagation());b.addEventListener('click',e=>{e.stopPropagation();fn();});node.append(b);return b;};label=d.createElement('span');node.append(label);previous=button('◀',()=>cycle(-1));reset=button('LEADER',()=>{manual=null;});next=button('▶',()=>cycle(1));d.body.append(node);}
function cycle(step){const a=candidates(last);if(a.length<2)return;const i=a.findIndex(c=>c.id===(manual??current?.id));manual=a[(Math.max(0,i)+step+a.length)%a.length].id;}
function hide(){if(node&&!node.hidden)node.hidden=true;visible=false;lastKey='';last=null;manual=null;current=null;}
// The strip says who is at the wheel (a person, or the pilot of the CPU) and then the car. Names are text, never markup.
function paint(c,r,members){const d=root.TTRR45Drivers?.identity(c,r,members),car=c.profile?.name||'Pilota '+(c.id+1);
 const b=root.document.createElement('b'),small=root.document.createElement('small');
 b.textContent=d?.name||car;small.textContent=(d?.cpu?' · CPU':'')+(d?.name?' · '+car:'');label.replaceChildren(b,small);}
function target(r,members){
 if(!eligible(r)){if(visible)hide();return null;}if(last!==r){last=r;manual=null;current=null;lastKey='';}
 const a=candidates(r);if(!a.length){if(visible)hide();return null;}
 current=a.find(c=>c.id===manual)||a[0];if(manual!==null&&current.id!==manual)manual=null;mount();
 if(node){const who=members?.[current.id],key=[current.id,a.length,manual,who?.name,who?.connected].join('|');
  if(key!==lastKey){paint(current,r,members);previous.disabled=next.disabled=a.length<2;reset.disabled=manual===null;lastKey=key;}
  if(node.hidden)node.hidden=false;visible=true;}
 return current;}
return Object.freeze({eligible,candidates,target,hide});});
