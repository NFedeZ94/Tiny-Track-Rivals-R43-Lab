'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const crypto=require('node:crypto');
const root=path.join(__dirname,'..');
const manifest=JSON.parse(fs.readFileSync(path.join(root,'config/runtime-map.json'),'utf8'));
const targets=['site/css/00-core.css','site/lab-r22d/css/00-core.css','site/css/rc25-ui-polish.css','site/lab-r22d/css/rc25-ui-polish.css','site/css/62-r44.css','site/lab-r22d/css/62-r44.css'];
const entries=targets.map(t=>{const e=manifest.files.find(x=>x.target===t);assert.ok(e,t);return e;});
const content=p=>fs.readFileSync(path.join(root,p));
const join=e=>Buffer.concat(e.parts.map(content));
const sha=b=>crypto.createHash('sha256').update(b).digest('hex');
function balanced(s){let d=0,p=0,b=0,q='';for(let i=0;i<s.length;i++){const c=s[i];if(c==='\\'){i++;continue;}if(q){if(c===q)q='';continue;}if(c==='"'||c==="'"){q=c;continue;}if(s.slice(i,i+2)==='/*'){const j=s.indexOf('*/',i+2);assert.ok(j>=0,'unclosed CSS comment');i=j+1;continue;}if(c==='(')p++;else if(c===')')p--;else if(c==='[')b++;else if(c===']')b--;else if(!p&&!b&&c==='{')d++;else if(!p&&!b&&c==='}')d--;assert.ok(Math.min(d,p,b)>=0,'unexpected closing delimiter');}assert.deepEqual([d,p,b,q],[0,0,0,'']);}
for(const e of entries)test(`${e.target} reconstructs the original stylesheet`,()=>{const out=join(e);assert.equal(out.length,e.bytes);assert.equal(sha(out),e.sha256);});
test('canonical fragment count and independently balanced CSS boundaries',()=>{const names=new Set(entries.flatMap(e=>e.parts));assert.equal(names.size,34);for(const p of names){assert.ok(p.endsWith('.cssfrag'));const s=content(p).toString('utf8');assert.ok(s.length,p);balanced(s);}});
test('R44 shared suffix, independent client prefixes and original cascade order',()=>{const [main,online]=entries.slice(-2);assert.notEqual(main.parts[0],online.parts[0]);assert.deepEqual(main.parts.slice(1),online.parts.slice(1));assert.equal(main.parts.length,7);assert.equal(Buffer.concat(main.parts.slice(1).map(content)).length,13321);assert.ok(main.parts.slice(1).every(p=>p.startsWith('src/shared/styles/r44-common/')));for(const e of entries){assert.equal(new Set(e.parts).size,e.parts.length);assert.deepEqual(e.parts.map(p=>path.basename(p)),e.parts.map(p=>path.basename(p)).sort());}});
test('shared core and polish, historical client untouched',()=>{assert.deepEqual(entries[0].parts,entries[1].parts);assert.deepEqual(entries[2].parts,entries[3].parts);const old=manifest.files.find(e=>e.target==='site/lab-online/css/00-core.css');assert.ok(old&&!old.parts);assert.equal(sha(content(old.source)),old.sha256);});
