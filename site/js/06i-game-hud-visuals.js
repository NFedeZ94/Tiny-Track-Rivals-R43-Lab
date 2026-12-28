/* TTR 14.4 — compact borderless HUD; custom vector power icons. */
(()=>{'use strict';
const $=id=>document.getElementById(id);
const put=(el,v)=>{v=String(v);if(el.textContent!==v)el.textContent=v;};
const paths={turbo:'<path d="M4 20h18M3 32h15M8 44h12" stroke="#57baff" stroke-width="5" stroke-linecap="round"/><path d="M34 4 16 35h16l-7 25 33-37H40L50 4Z" fill="#ffd24d" stroke="#14243b" stroke-width="3" stroke-linejoin="round"/>',oil:'<ellipse cx="32" cy="53" rx="27" ry="8" fill="#475775" stroke="#14243b" stroke-width="3"/><path d="M32 4C24 18 13 29 13 39a19 19 0 0 0 38 0C51 29 40 18 32 4Z" fill="#566c8c" stroke="#14243b" stroke-width="3"/><path d="M25 25q-8 12-3 18" fill="none" stroke="#d7f0ff" stroke-width="4" stroke-linecap="round"/>',claw:'<path d="M25 4h14l3 21-10 8-10-8Z" fill="#8aa6c3" stroke="#14243b" stroke-width="3"/><path d="M23 24Q5 22 5 40q0 17 19 19l4-12q-14-4-8-14l8-1ZM41 24q18-2 18 16 0 17-19 19l-4-12q14-4 8-14l-8-1Z" fill="#d6e5f3" stroke="#14243b" stroke-width="3"/><circle cx="32" cy="24" r="7" fill="#ffd45b" stroke="#14243b" stroke-width="3"/>' ,shield:'<path d="M32 4 55 12v18c0 14-9 24-23 30C18 54 9 44 9 30V12Z" fill="#36c8e8" stroke="#14243b" stroke-width="3" stroke-linejoin="round"/><path d="M32 9 50 16v14c0 11-7 19-18 25Z" fill="#1788c3"/><path d="M32 10 14 16v14c0 11 7 19 18 25" stroke="#baf7ff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="m18 21 9-4" stroke="#f3ffff" stroke-width="3.2" stroke-linecap="round"/>'};
const shieldCopy={it:['SCUDO','PARATO'],en:['SHIELD','BLOCKED'],es:['ESCUDO','BLOQUEADO'],fr:['BOUCLIER','BLOQUÉ'],de:['SCHILD','GEBLOCKT'],pt:['ESCUDO','BLOQUEADO']};
const icon=k=>paths[k]?`<svg aria-hidden="true" viewBox="0 0 64 64" width="36" height="36">${paths[k]}</svg>`:'?';
function trialBlock(id,label){let el=$(id);if(!el){el=document.createElement('div');el.className='statBlock trial-only';el.id=id;el.innerHTML='<small></small><strong></strong><span class="trial-notice"></span>';$('hud').querySelector('.hudTop').append(el);}put(el.querySelector('small'),label);return el;}
const gadgetStates=new WeakMap();
const statusWords={it:['FINE','RILASCIATO','PINZA','PARATO','OLIO'],en:['ENDED','RELEASED','CLAW','BLOCKED','OIL'],es:['FIN','LIBERADO','PINZA','BLOQUEADO','ACEITE'],fr:['FIN','LÂCHÉ','PINCE','BLOQUÉ','HUILE'],de:['ENDE','FREIGABE','GREIFER','GEBLOCKT','ÖL'],pt:['FIM','LIBERADO','GARRA','BLOQUEADO','ÓLEO']};
function gadgetStatus(power,g,typeNames){
 if(!g?.race||window.TTR_PAGELESS)return;
 let state=gadgetStates.get(g.race);
 if(!state||g.time<state.time-.1){state={time:g.time,boost:0,shield:0,claw:0,oilUses:g.oilUses,ends:{},max:{}};gadgetStates.set(g.race,state);}
 const words=statusWords[window.TTRI18N?.getLang?.()]||statusWords.it,shieldName=(shieldCopy[window.TTRI18N?.getLang?.()]||shieldCopy.it)[0],names={boost:'TURBO',shield:shieldName,claw:words[2],oil:words[4]};
 const chips=[],active=!!g.active;
 for(const key of ['boost','shield','claw']){
  const value=active?Math.max(0,Number(g[key])||0):0,prev=state[key]||0;
  if(value>0){
   if(value>prev+.03||!prev)state.max[key]=value;
   state.max[key]=Math.max(value,state.max[key]||0);
   const ratio=Math.max(0,Math.min(10,Math.ceil(10*value/state.max[key])));
   chips.push({key,label:names[key]+' '+Math.ceil(value*10)/10+'s',ratio});
   delete state.ends[key];
  }else if(active&&prev>0){
   state.ends[key]=g.time+.55;
   // Cancelled by recovery is not a natural expiration or another shield break.
   if(prev<=.16&&(key==='boost'||key==='shield'&&!g.shieldBroken))g.SND?.sfx(key==='boost'?'turboEnd':'shieldEnd');
  }else if(!active)delete state.ends[key];
  state[key]=value;
 }
 if(active&&g.oilUses>state.oilUses)state.ends.oil=g.time+.65;
 state.oilUses=g.oilUses;state.time=g.time;
 if(active&&g.shieldBroken&&!g.shield)chips.push({key:'shield',label:words[3],ratio:0});
 if(active&&g.shot&&!g.claw)chips.push({key:'claw',label:names.claw,ratio:0});
 for(const key of ['boost','shield','claw','oil'])if(active&&g.time<(state.ends[key]||0)&&!chips.some(c=>c.key===key))chips.push({key,label:names[key]+' '+(key==='oil'?words[1]:words[0]),ratio:0});
 let el=power.querySelector?.('.gadget-feedback');
 if(!el&&chips.length){el=document.createElement('span');el.className='gadget-feedback';el.setAttribute('aria-hidden','true');power.append(el);}
 power.classList.toggle('gadget-feedback-active',chips.length>0);
 if(!el)return;
 const signature=JSON.stringify(chips);
 if(el.dataset.signature!==signature){
  el.dataset.signature=signature;el.replaceChildren(...chips.map(c=>{const tag=document.createElement('span');tag.className='gadget-chip '+c.key;tag.style.setProperty('--remaining',c.ratio*10+'%');tag.textContent=c.label;return tag;}));
 }
 el.hidden=!chips.length;
}
function render({position,lap,time,item,typeNames,shield=0,shieldBroken=false,clawCharges=null,trial,gadget}){
 const h=$('hud');h.classList.toggle('hud-trial',!!trial);
 put($('position'),position);put($('lap'),lap);put($('time'),time);const charges=item==='claw'&&Number.isInteger(clawCharges)?Math.max(0,Math.min(3,clawCharges)):null;put($('item'),item?typeNames[item]+(charges===null?'':' ×'+charges):'—');
 const total=$('time').parentElement.querySelector('small');if(trial){total.textContent='TEMPO TOTALE';$('time').textContent=window.TTRTrialSession.formatTime(trial.total);const a=trialBlock('trialCurrent','GIRO ATTUALE'),b=trialBlock('trialBest','GIRO MIGLIORE');a.querySelector('strong').textContent=window.TTRTrialSession.formatTime(trial.current);b.querySelector('strong').textContent=trial.best==null?'—':window.TTRTrialSession.formatTime(trial.best);const n=a.querySelector('.trial-notice');n.textContent=trial.notice?.gap==null?'':window.TTRTrialSession.formatGap(trial.notice.gap);n.className='trial-notice '+(trial.notice?.gap<0?'trial-fast':trial.notice?.gap>0?'trial-slow':'');b.querySelector('.trial-notice').textContent=trial.notice?.newBest?'NUOVO MIGLIORE!':'';}else total.textContent=window.TTRI18N?.t('time')||'TEMPO';
 const power=$('use');if(power){const key=item||'empty',displayKey=key+(charges===null?'':':'+charges);const [shieldName,blocked]=shieldCopy[window.TTRI18N?.getLang?.()]||shieldCopy.it;const shieldLabel=shield>0?shieldName+' '+Math.ceil(shield)+'s':shieldBroken?blocked:'';if(shieldLabel)power.dataset.shield=shieldLabel;else delete power.dataset.shield;if(power.dataset.power!==displayKey){power.dataset.power=displayKey;power.innerHTML='<span class="power-token '+key+'">'+icon(key)+(charges===null?'':'<b class="claw-charges" style="position:absolute;right:9%;bottom:9%;min-width:1.55em;padding:.1em .2em;background:#14243b;border:2px solid #ffdb66;border-radius:1em;font-size:clamp(12px,3.8vh,19px);color:#fff;text-align:center;line-height:1.2">'+charges+'</b>')+'</span>';}const label=item?'Attiva '+(item==='shield'?shieldName:typeNames[item])+(charges===null?'':' ('+charges+')'):'Nessun power-up';const accessible=shieldLabel?label+' · '+shieldLabel:label;if(power.getAttribute?.('aria-label')!==accessible)power.setAttribute('aria-label',accessible);gadgetStatus(power,gadget,typeNames);}
}
window.TTRHudVisuals=Object.freeze({render,icon});
})();
