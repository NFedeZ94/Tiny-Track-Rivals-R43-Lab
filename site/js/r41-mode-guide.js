/* TTR: localized guidance for the track picker. Presentation only. */
(()=>{'use strict';
 const words={
  it:{title:'COME SI GIOCA',race:'Completa i giri previsti e taglia il traguardo prima dei rivali.',elimination:'Fai uscire i rivali dall’inquadratura. L’ultimo rimasto ottiene 1 punto: raggiungi il totale richiesto.',duel:'In due, la visuale si stringe: a 60 s vince chi è davanti.',trial:'Sfida il cronometro e migliora i tuoi record. Usa l’auto fantasma, quando disponibile. Solo turbo.'},
  en:{title:'HOW TO PLAY',race:'Complete the required laps and cross the finish line before your rivals.',elimination:'Leave rivals off-screen. The last car left earns 1 point: reach the target score to win.',duel:'With two cars left, the view closes in: whoever leads at 60 s wins the point.',trial:'Race against the clock and beat your records. Use the ghost car when available. Turbo only.'},
  es:{title:'CÓMO JUGAR',race:'Completa las vueltas y cruza la meta antes que tus rivales.',elimination:'Deja a tus rivales fuera de pantalla. El último en pista gana 1 punto: alcanza la puntuación objetivo.',duel:'Con dos coches, la vista se estrecha: a los 60 s gana quien va delante.',trial:'Desafía al cronómetro y mejora tus récords. Usa el coche fantasma si está disponible. Solo turbo.'},
  de:{title:'SO WIRD GESPIELT',race:'Fahre die vorgegebenen Runden und überquere die Ziellinie vor deinen Gegnern.',elimination:'Dränge Gegner aus dem Bild. Das letzte Auto erhält 1 Punkt: Erreiche die Zielpunktzahl.',duel:'Bei zwei Autos wird das Bild enger: Wer nach 60 s führt, gewinnt den Punkt.',trial:'Fahre gegen die Uhr und verbessere deine Rekorde. Nutze das Geisterauto, wenn verfügbar. Nur Turbo.'},
  fr:{title:'COMMENT JOUER',race:'Termine les tours prévus et franchis la ligne d’arrivée avant tes adversaires.',elimination:'Distance tes adversaires hors de l’écran. La dernière voiture gagne 1 point : atteins le score requis.',duel:'À deux, la vue se resserre : à 60 s, la voiture en tête gagne le point.',trial:'Défie le chrono et améliore tes records. Utilise la voiture fantôme si disponible. Turbo uniquement.'},
  pt:{title:'COMO JOGAR',race:'Completa as voltas previstas e cruza a meta antes dos rivais.',elimination:'Deixa os rivais fora do ecrã. O último carro ganha 1 ponto: atinge a pontuação necessária.',duel:'A dois, a vista aproxima-se: aos 60 s ganha o ponto quem está à frente.',trial:'Desafia o relógio e melhora os teus recordes. Usa o carro fantasma quando disponível. Só turbo.'}
 };
 let bound=null,observer=null;
 function bindPicker(){
 const panel=document.getElementById('trackSelect');
 if(panel===bound)return;
 observer?.disconnect();bound=panel;
 const subtitle=panel?.querySelector('#trackSelectSubtitle');
 const preview=panel?.querySelector('.ttr-track-preview');
 if(!preview||!subtitle)return;
 const guide=document.createElement('section');guide.id='trackModeGuide';guide.className='ttr-mode-guide';guide.hidden=true;guide.setAttribute('aria-labelledby','trackModeGuideTitle');
 const heading=document.createElement('strong');heading.id='trackModeGuideTitle';
 const main=document.createElement('p');main.className='ttr-mode-guide-main';
 const duel=document.createElement('p');duel.className='ttr-mode-guide-duel';duel.hidden=true;
 guide.append(heading,main,duel);preview.append(guide);
 const body=preview.parentElement;
 const normalized=v=>String(v||'').trim().toUpperCase();
 function currentMode(){
  const I=window.TTRI18N;if(!I)return null;
  // The selector's existing localized subtitle is the source of truth; no game-state hooks.
  const label=normalized(subtitle.textContent.split('·')[0]);
  if(label===normalized(I.t('quickRace')))return 'race';
  if(label===normalized(I.t('elimination')))return 'elimination';
  const trial=[document.getElementById('trialBtn')?.textContent,I.ui?.('PROVA A TEMPO'),I.t('timeTrial')];
  return label&&trial.some(x=>x&&label===normalized(x))?'trial':null;
 }
 function refresh(){
  const mode=panel.hidden?null:currentMode();
  guide.hidden=!mode;preview.classList.toggle('has-mode-guide',!!mode);body?.classList.toggle('has-mode-guide',!!mode);panel.querySelector('.ttr-track-panel')?.classList.toggle('has-mode-guide',!!mode);
  if(!mode)return;
  const copy=words[window.TTRI18N?.getLang?.()]||words.it;
  heading.textContent=copy.title;main.textContent=copy[mode];
  // R40's timed final duel applies to this offline elimination selector, not public online queues.
  const showDuel=mode==='elimination'&&typeof window.TTRModeElimination?.closing==='function';
  duel.hidden=!showDuel;duel.textContent=showDuel?copy.duel:'';
  guide.dataset.mode=mode;
 }
 observer=new MutationObserver(refresh);
 observer.observe(panel,{attributes:true,attributeFilter:['hidden']});
 observer.observe(subtitle,{childList:true,characterData:true,subtree:true});
 observer.observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
 refresh();
 }
 // The main menu recreates its markup after each return, then moves the picker to body.
 // Watch only those containers’ direct children (not animation or track-grid mutations).
 const mountObserver=new MutationObserver(bindPicker);
 mountObserver.observe(document.body,{childList:true});
 const screen=document.getElementById('screen');if(screen)mountObserver.observe(screen,{childList:true});
 bindPicker();
})();
