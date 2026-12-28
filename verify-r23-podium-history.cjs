'use strict';
const test=require('node:test'),A=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs');
for(const prefix of ['site/','site/lab-r22d/'])test(prefix+' updates only the completed report for this podium; no duplicate, storage clear respected',()=>{
 const s=new Map(),storage={getItem:k=>s.get(k)??null,setItem:(k,v)=>s.set(k,v),removeItem:k=>s.delete(k)},box=vm.createContext({});box.window=box;vm.runInContext(fs.readFileSync(prefix+'js/18-diagnostics-history.js','utf8'),box);const h=box.TTRDiagnosticHistory.create(storage);
 h.add({wholeRace:{frames:60},podiumReportId:'first',podiumDiagnostic:{ready:0}});h.add({wholeRace:{frames:50},podiumReportId:'second',podiumDiagnostic:{ready:0}});
 A.equal(h.annotatePodium('first',{ready:8,animated:8}),true);const r=h.snapshot().races;A.equal(r.length,2);A.equal(r[0].report.podiumDiagnostic.ready,0);A.equal(r[1].report.podiumDiagnostic.animated,8);
 A.equal(h.annotatePodium('not-found',{ready:8}),false);h.clear();A.equal(h.annotatePodium('first',{ready:8}),false);A.equal(h.snapshot().races.length,0);
});
