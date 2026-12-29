import {T,B,FONDO,SETTORI,OSTACOLI,zona,terreno,linea,mobili,suoloMobili} from './pista.js';
import {regole,sicuro,ripresa} from './regole.js';
export default {
 id:'rooftop-rush',nome:'ROOFTOP RUSH',giri:3,T,zona,terreno,linea,
 fondo:FONDO,settori:SETTORI,ostacoli:OSTACOLI,mobili,suoloMobili,regole,sicuro,ripresa,
 rami:[{nome:'SBALZO SUL VIALE',T:B,da:104,a:127,aperto:g=>g.ponte,cpu:.42,vista:[49,20,32]}]
};
