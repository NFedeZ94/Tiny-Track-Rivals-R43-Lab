'use strict';
const fs=require('node:fs'),vm=require('node:vm'),A=require('node:assert/strict'),test=require('node:test');
const read=p=>fs.readFileSync(p,'utf8');
const canonical=[['colazione-turbo','Colazione Turbo'],['box-di-biliardo','Box di Biliardo'],['desk-drift','Desk Drift'],['bagno-sprint','Bagno Sprint'],['garage-grid','Garage Grid'],['giardino-mini-gp','Giardino Mini GP'],['market-rush','Market Rush'],['sofa-loop','Sofa Loop'],['playroom-panic','Playroom Panic'],['laundry-slide','Laundry Slide'],['terrazza-veloce','Terrazza Veloce'],['lab-finale','Lab Finale']];
for(const prefix of ['', 'lab-r22d/'])test(prefix+' labels match canonical original Career names and preserve every ID and ordering',()=>{
 const s=read('site/'+prefix+'js/06-game-legacy.js');const block=s.slice(s.indexOf('const TTRCircuitCatalog=Object.freeze(['),s.indexOf('window.TTRTrackCatalog=TTRCircuitCatalog;'));
 const rows=[...block.matchAll(/\{id:'([^']+)',name:'([^']+)'/g)].map(x=>[x[1],x[2]]);A.deepEqual(rows,canonical);
 const career=read('site/'+prefix+'js/08-career-core.js').match(/const trackNames=(\[[^\]]+\]);/)[1];A.deepEqual(JSON.parse(career.replaceAll("'",'"')),canonical.map(x=>x[1]));
 for(const name of prefix?['index.html','extra-lab.html']:['index.html']){const html=read('site/'+prefix+name),sel=html.match(/<select id="onlineTrack">(.*?)<\/select>/s)[1];const opts=[...sel.matchAll(/<option value="([^"]+)">([^<]+)<\/option>/g)].map(x=>[x[1],x[2]]);A.deepEqual(opts,prefix?canonical:canonical.slice(0,5));}
});
