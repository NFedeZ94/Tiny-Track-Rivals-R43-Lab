/* R25 decorative, server-issued badge. Never inferred from diagnostic consent. */
(()=>{'use strict';if(window.TTR_PAGELESS||!document.currentScript?.src)return;
 const url=new URL('../assets/images/ui/beta-tester.svg',document.currentScript.src).href;let own=false;
 function entitled(p){return p?.cosmetic?.betaTester===true;}
 function setOwner(p){own=entitled(p);}
 function node(text=true){const el=document.createElement('span');el.className='ttr-beta-badge';el.title='Beta Tester';el.setAttribute('aria-label','Beta Tester');const img=document.createElement('img');img.src=url;img.alt='';img.width=26;img.height=26;el.append(img);if(text){const label=document.createElement('span');label.textContent='BETA TESTER';el.append(label);}return el;}
 function markup(){return '<span class="ttr-beta-badge" title="Beta Tester" aria-label="Beta Tester"><img src="'+url+'" alt="" width="26" height="26"></span>';}
 function profile(parent,p){if(entitled(p)&&parent&&!parent.querySelector('.ttr-beta-badge'))parent.append(node());}
 async function refresh(parent){try{const client=window.TTRR31Cloud?.create({url:window.TTR_R31_CONFIG?.url,store:localStorage});if(!client?.hasSession()){own=false;return;}const p=await client.call('profile');setOwner(p);if(parent?.isConnected)profile(parent,p);}catch(_){}}
 window.TTRBetaBadge=Object.freeze({entitled,node,markup,profile,refresh,setOwner,own:()=>own,url});
})();
