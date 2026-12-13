'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.resolve(__dirname,'..');
const manifest=JSON.parse(fs.readFileSync(path.join(root,'config/runtime-map.json'),'utf8'));
const langs=['it','en','es','de','fr','pt'];
function source(target){const e=manifest.files.find(x=>x.target===target);if(!e)throw Error('Missing target '+target);return (e.parts||[e.source]).map(p=>fs.readFileSync(path.join(root,p),'utf8')).join('');}
function inspect(client='main',initial=null,storageFails=false){
 const map=new Map(initial===null?[]:[['ttr_lang',initial]]), nodes=[{dataset:{i18n:'audioDisabled'}},{dataset:{r41:'SELEZIONA OPZIONE'}}];
 const localStorage={getItem:k=>{if(storageFails)throw Error('storage');return map.get(k)??null;},setItem:(k,v)=>{if(storageFails)throw Error('storage');map.set(k,v);}};
 const document={documentElement:{},querySelectorAll:s=>s==='[data-i18n]'?[nodes[0]]:s==='[data-r41]'?[nodes[1]]:[]};
 const ctx=vm.createContext({localStorage,document});
 const base=source(client==='main'?'site/js/02-i18n.js':'site/lab-r22d/js/02-i18n.js');
 const modern=source(client==='main'?'site/js/r45-localization.js':'site/lab-r22d/js/r45-localization.js');
 const inject=(s,code)=>{const end='})(globalThis);';if(s.split(end).length!==2)throw Error('Unexpected closure');return s.replace(end,code+end);};
 vm.runInContext(inject(base,'root.__legacy={dict,r41Text,r41Lessons};'),ctx,{timeout:3000});
 vm.runInContext(inject(modern,'root.__modern=words;'),ctx,{timeout:3000});
 return {api:ctx.TTRI18N,modern:ctx.TTRR45Text,data:ctx.__legacy,words:ctx.__modern,map,document,nodes};
}
const own=(o,k)=>Object.hasOwn(o,k);
const tokens=s=>[...String(s).matchAll(/\{(\w+)\}/g)].map(x=>x[1]).sort().join(',');
function coverage(rows,baseLanguage){const keys=Object.keys(rows),out={};for(const l of langs){const missing=[],same=[],placeholders=[];for(const k of keys){const row=rows[k],base=baseLanguage(row,k);if(!own(row,l)||row[l]==null||row[l]===''){missing.push(k);continue;}if(l!=='it'&&JSON.stringify(row[l])===JSON.stringify(base))same.push(k);if(typeof row[l]==='string'&&typeof base==='string'&&tokens(row[l])!==tokens(base))placeholders.push(k);}out[l]={total:keys.length,missingCount:missing.length,missing,identicalToReferenceCount:same.length,identicalToReference:same,placeholderMismatches:placeholders};}return out;}
function audit(){const result={scope:'Effective dictionaries in active main and R22D clients; not a full UI literal audit',clients:{}};const all={};for(const client of ['main','r22d']){const x=inspect(client),{dict,r41Text,r41Lessons}=x.data;const keys=[...new Set(langs.flatMap(l=>Object.keys(dict[l])))];const rows=Object.fromEntries(keys.map(k=>[k,Object.fromEntries(langs.filter(l=>own(dict[l],k)).map(l=>[l,dict[l][k]]))]));result.clients[client]={dictionary:coverage(rows,(row,k)=>row.it??row.en??k),r41UI:coverage(r41Text,(row,k)=>row.it??k),lessons:coverage(r41Lessons,(row,k)=>row.it??k),rc45:coverage(x.words,(row,k)=>row.it??row.en??k)};all[client]={rows,r41Text,r41Lessons,words:x.words};}result.clientDifferences={};for(const section of Object.keys(all.main)){const a=all.main[section],b=all.r22d[section],keys=[...new Set([...Object.keys(a),...Object.keys(b)])];result.clientDifferences[section]=keys.filter(k=>JSON.stringify(a[k])!==JSON.stringify(b[k]));}return result;}
module.exports={inspect,audit,langs};if(require.main===module)console.log(JSON.stringify(audit(),null,2));
