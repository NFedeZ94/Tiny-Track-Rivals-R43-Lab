/* TTR 14.4 — compact borderless HUD; custom vector power icons. */
(()=>{'use strict';
const $=id=>document.getElementById(id);
const put=(el,v)=>{v=String(v);if(el.textContent!==v)el.textContent=v;};
const paths={turbo:'<path d="M4 20h18M3 32h15M8 44h12" stroke="#57baff" stroke-width="5" stroke-linecap="round"/><path d="M34 4 16 35h16l-7 25 33-37H40L50 4Z" fill="#ffd24d" stroke="#14243b" stroke-width="3" stroke-linejoin="round"/>',oil:'<ellipse cx="32" cy="53" rx="27" ry="8" fill="#475775" stroke="#14243b" stroke-width="3"/><path d="M32 4C24 18 13 29 13 39a19 19 0 0 0 38 0C51 29 40 18 32 4Z" fill="#566c8c" stroke="#14243b" stroke-width="3"/><path d="M25 25q-8 12-3 18" fill="none" stroke="#d7f0ff" stroke-width="4" stroke-linecap="round"/>',claw:'<path d="M25 4h14l3 21-10 8-10-8Z" fill="#8aa6c3" stroke="#14243b" stroke-width="3"/><path d="M23 24Q5 22 5 40q0 17 19 19l4-12q-14-4-8-14l8-1ZM41 24q18-2 18 16 0 17-19 19l-4-12q14-4 8-14l-8-1Z" fill="#d6e5f3" stroke="#14243b" stroke-width="3"/><circle cx="32" cy="24" r="7" fill="#ffd45b" stroke="#14243b" stroke-width="3"/>' ,shield:'<path d="M32 4 55 12v18c0 14-9 24-23 30C18 54 9 44 9 30V12Z" fill="#36c8e8" stroke="#14243b" stroke-width="3" stroke-linejoin="round"/><path d="M32 9 50 16v14c0 11-7 19-18 25Z" fill="#1788c3"/><path d="M32 10 14 16v14c0 11 7 19 18 25" stroke="#baf7ff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="m18 21 9-4" stroke="#f3ffff" stroke-width="3.2" stroke-linecap="round"/>'};
const shieldCopy={it:['SCUDO','PARATO'],en:['SHIELD','BLOCKED'],es:['ESCUDO','BLOQUEADO'],fr:['BOUCLIER','BLOQUÉ'],de:['SCHILD','GEBLOCKT'],pt:['ESCUDO','BLOQUEADO']};
const icon=k=>paths[k]?`<svg aria-hidden="true" viewBox="0 0 64 64" width="36" height="36">${paths[k]}</svg>`:'?';
function trialBlock(id,label){let el=$(id);if(!el){el=document.createElement('div');el.className='statBlock trial-only';el.id=id;el.innerHTML='<small></small><strong></strong><span class="trial-notice"></span>';$('hud').querySelector('.hudTop').append(el);}put(el.querySelector('small'),label);return el;}
// End cues use authoritative timers without adding visual timer labels.
const gadgetStates=new WeakMap();
function gadgetSound(g){
 if(!g?.race||window.TTR_PAGELESS)return;
 let state=gadgetStates.get(g.race);
 if(!state||g.time<state.time-.1){state={time:g.time,boost:0,shield:0};gadgetStates.set(g.race,state);}
 for(const key of ['boost','shield']){
  const value=g.active?Math.max(0,Number(g[key])||0):0,prev=state[key]||0;
  if(g.active&&prev>0&&prev<=.16&&!value&&(key==='boost'||!g.shieldBroken))g.SND?.sfx(key==='boost'?'turboEnd':'shieldEnd');
  state[key]=value;
 }
 state.time=g.time;
}
function render({position,lap,time,item,typeNames,shield=0,shieldBroken=false,clawCharges=null,trial,gadget}){
 const h=$('hud');h.classList.toggle('hud-trial',!!trial);
 put($('position'),position);put($('lap'),lap);put($('time'),time);const charges=item==='claw'&&Number.isInteger(clawCharges)?Math.max(0,Math.min(3,clawCharges)):null;put($('item'),item?typeNames[item]+(charges===null?'':' ×'+charges):'—');
 const total=$('time').parentElement.querySelector('small');if(trial){total.textContent='TEMPO TOTALE';$('time').textContent=window.TTRTrialSession.formatTime(trial.total);const a=trialBlock('trialCurrent','GIRO ATTUALE'),b=trialBlock('trialBest','GIRO MIGLIORE');a.querySelector('strong').textContent=window.TTRTrialSession.formatTime(trial.current);b.querySelector('strong').textContent=trial.best==null?'—':window.TTRTrialSession.formatTime(trial.best);const n=a.querySelector('.trial-notice');n.textContent=trial.notice?.gap==null?'':window.TTRTrialSession.formatGap(trial.notice.gap);n.className='trial-notice '+(trial.notice?.gap<0?'trial-fast':trial.notice?.gap>0?'trial-slow':'');b.querySelector('.trial-notice').textContent=trial.notice?.newBest?'NUOVO MIGLIORE!':'';}else total.textContent=window.TTRI18N?.t('time')||'TEMPO';
 const power=$('use');if(power){const key=item||'empty',displayKey=key+(charges===null?'':':'+charges);const [shieldName,blocked]=shieldCopy[window.TTRI18N?.getLang?.()]||shieldCopy.it;const shieldLabel=shield>0?shieldName+' '+Math.ceil(shield)+'s':shieldBroken?blocked:'';delete power.dataset.shield;if(power.dataset.power!==displayKey){power.dataset.power=displayKey;power.innerHTML='<span class="power-token '+key+'">'+icon(key)+(charges===null?'':'<b class="claw-charges" style="position:absolute;right:9%;bottom:9%;min-width:1.55em;padding:.1em .2em;background:#14243b;border:2px solid #ffdb66;border-radius:1em;font-size:clamp(12px,3.8vh,19px);color:#fff;text-align:center;line-height:1.2">'+charges+'</b>')+'</span>';}const label=item?'Attiva '+(item==='shield'?shieldName:typeNames[item])+(charges===null?'':' ('+charges+')'):'Nessun power-up';const accessible=shieldLabel?label+' · '+shieldLabel:label;if(power.getAttribute?.('aria-label')!==accessible)power.setAttribute('aria-label',accessible);gadgetSound(gadget);}
}
window.TTRHudVisuals=Object.freeze({render,icon});
})();
