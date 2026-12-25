'use strict';
// Preserve frozen engine hashes; patch only the negotiated simulation path.
module.exports=(name,s)=>{
 const replace=(a,b)=>{if(s.split(a).length!==2)throw Error('Turbo spinta adapter mismatch: '+name+' '+a);s=s.replace(a,b);};
 if(name==='01-core.js'){
   replace('profile,boost=false){','profile,boost=false,spinta=false){');
   replace('boost?1.42:1','boost?(spinta===true?1.60:1.42):1');
   replace('speed+profile.acc*dt;','speed+profile.acc*dt*(boost&&spinta===true?1.36:1);');
 }
 if(name==='06-game-legacy.js'){
   replace('boost&&p.jam<=0);','boost&&p.jam<=0,race.turboSpintaV1===true);');
   replace('boost&&c.jamTimer<=0);','boost&&c.jamTimer<=0,race.turboSpintaV1===true);');
   replace('vmax*(boost?1.42:1)','vmax*(boost?(race.turboSpintaV1?1.60:1.42):1)');
 }
 if(name==='07b-race-powerups-logic.js')replace('race.powerBalanceV1?1.35:1.20','race.turboSpintaV1?1.50:race.powerBalanceV1?1.35:1.20');
 if(['07c-race-driver-logic.js','15b-box-biliardo-rules.js','16b-desk-drift-rules.js','17b-bagno-sprint-rules.js'].includes(name))replace('c.boost>0?1.42:1','c.boost>0?(race.turboSpintaV1?1.60:1.42):1');
 return s;
};
