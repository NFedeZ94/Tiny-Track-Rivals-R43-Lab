'use strict';
// Rewards come only from the existing trusted race settlement, never from client saves.
const C=require('../../server-foundation/r45-reward-catalog.js');
function install({db,q,run,all,tx,requireAuth}){
 db.exec('CREATE TABLE IF NOT EXISTS equipped_liveries(pilot TEXT NOT NULL REFERENCES pilots(id),car TEXT NOT NULL,reward TEXT NOT NULL,PRIMARY KEY(pilot,car));');
 function view(id){return Object.fromEntries(all('SELECT e.car,e.reward FROM equipped_liveries e JOIN rewards r ON r.pilot=e.pilot AND r.reward=e.reward WHERE e.pilot=? ORDER BY e.car',id).filter(x=>C.valid(x.car,x.reward)).map(x=>[x.car,x.reward]));}
 function equip(t,{car,id}={}){const pilot=requireAuth(t);if(!C.cars.includes(car)||!(id===null||C.valid(car,id)))throw Error('Livrea non valida');return tx(()=>{if(id===null)run('DELETE FROM equipped_liveries WHERE pilot=? AND car=?',pilot,car);else{if(!q('SELECT 1 FROM rewards WHERE pilot=? AND reward=?',pilot,id))throw Error('Livrea non sbloccata');run('INSERT INTO equipped_liveries VALUES(?,?,?) ON CONFLICT(pilot,car) DO UPDATE SET reward=excluded.reward',pilot,car,id);}return pilot;});}
 return {view,equip};
}
module.exports={install};
