'use strict';
// R50. In an online race, when the first pilot is home the others have forty seconds (the server decides: race/r45-bagno-r11-online-lab.cjs). Until when is written in the
// state of the race (finishBy, in race time), and here everybody sees it: a chequered flag and the seconds left. No words, so it reads the same in every language.
(function(){
 const LAST=10; // seconds in which it turns warm
 let chip=null,number=null,shown=null;
 /** Seconds left, 0 while the last picture of the race is on its way, null when there is nothing to count. */
 function left(race){return race&&race.mode==='online'&&!race.finished&&race.finishBy>0&&Number.isFinite(race.time)?Math.max(0,Math.ceil(race.finishBy-race.time)):null;}
 function build(){
  const style=document.createElement('style');style.textContent=`
#finishClock{position:absolute;left:50%;top:50px;transform:translateX(-50%);display:flex;align-items:center;gap:7px;padding:2px 9px 2px 8px;border:2px solid #ffdc42;border-radius:10px;background:#0b1430e6;color:#fff;font:800 18px/1.2 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;font-variant-numeric:tabular-nums;pointer-events:none;z-index:3}
#finishClock[hidden]{display:none}
#finishClock i{width:18px;height:14px;border-radius:2px;border-left:2px solid #ffdc42;background:repeating-conic-gradient(#fff 0 25%,#0b1430 0 50%) 0 0/9px 9px;box-shadow:0 0 0 1px #0b1430}
#finishClock b{min-width:1.25em;text-align:center}
#finishClock.last{border-color:#ff7a3c}#finishClock.last i{border-left-color:#ff7a3c}#finishClock.last b{color:#ffb48a}
@media (prefers-reduced-motion:no-preference){#finishClock{animation:finishClock .45s ease-out}@keyframes finishClock{from{scale:1.6;opacity:0}to{scale:1;opacity:1}}}`;
  document.head.appendChild(style);
  chip=document.createElement('div');chip.id='finishClock';chip.setAttribute('aria-hidden','true');number=document.createElement('b');chip.append(document.createElement('i'),number);
  document.getElementById('hud').appendChild(chip);
 }
 /** In the top row, after the name of the room and whatever else this screen puts there, so that it covers neither the display nor more of the track. If the row is full, under the lap count. */
 function place(){
  const box=e=>{const r=e?.getBoundingClientRect?.();return r&&r.width>0?r:null;},$=id=>document.getElementById(id),hud=box($('hud')),room=box($('onlineGameTag')),lap=box($('lap')?.parentElement),time=box($('time')?.parentElement);if(!hud)return;
  const w=chip.offsetWidth,h=chip.offsetHeight;let x=null,y=null;
  if(room){y=room.top+(room.height-h)/2;x=room.right+10;if(lap&&lap.top<y+h&&lap.bottom>y&&lap.left<x+w+10)x=Math.max(x,lap.right+10);if(time&&x+w+10>time.left)x=null;}
  if(x===null&&lap){x=lap.left+(lap.width-w)/2;y=lap.bottom+6;}
  if(x!==null)Object.assign(chip.style,{left:Math.round(x-hud.left)+'px',top:Math.round(y-hud.top)+'px',transform:'none'});
 }
 function show(race){
  const n=left(race);if(n===shown)return;shown=n;
  if(n===null){if(chip)chip.hidden=true;return;}
  if(!chip)build();
  chip.hidden=false;number.textContent=String(n);chip.classList.toggle('last',n<=LAST);place();
 }
 window.TTRFinishClock=Object.freeze({left,show});
})();
