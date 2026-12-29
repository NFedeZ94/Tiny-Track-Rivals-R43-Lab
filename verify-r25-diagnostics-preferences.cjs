'use strict';
const {test}=require('node:test'),A=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs');
const src=fs.readFileSync('site/js/18-diagnostics-upload-client.js','utf8'),schema=fs.readFileSync('site/js/18-diagnostics-upload.js','utf8');
class El{constructor(tag){this.tagName=tag.toUpperCase();this.children=[];this.handlers={};this.style={};this.dataset={};this.classList={contains:()=>false};}
 append(...nodes){this.children.push(...nodes);}querySelector(){return null;}setAttribute(k,v){this[k]=v;}addEventListener(k,f){this.handlers[k]=f;}showModal(){this.open=true;}close(){this.open=false;}remove(){this.removed=true;}}
function make(state=new Map(),embedded=false){
 const body=new El('body'),localStorage={getItem:k=>state.get(k)??null,setItem:(k,v)=>state.set(k,v),removeItem:k=>state.delete(k)},document={body,hidden:false,documentElement:{lang:'it'},createElement:t=>new El(t),querySelector:()=>null,getElementById:()=>null,addEventListener(){}};
 const p=vm.createContext({document,location:{origin:'https://tiny-track-rivals-online.go.altare.global'},navigator:{onLine:true},localStorage,console,Date,AbortController,setTimeout:()=>1,clearTimeout(){},addEventListener(){}});p.window=p;p.parent=embedded?{}:p;if(embedded)p.frameElement={classList:{contains:()=>true}};vm.runInContext(schema,p);vm.runInContext(src,p);p.TTRDiagnosticAuto.configure(()=>false);return {p,body,state};
}
test('first launch explicit choice, independent badge message, no prompt after refusal or consent, opt-out reverses',()=>{
 const f=make(),a=f.p.TTRDiagnosticAuto;
 A.equal(a.prompt(),true);const d=f.body.children[0];A.equal(d.open,true);A.match(d.children[1].textContent,/distintivo Beta Tester è indipendente/);
 A(!f.state.has('ttr_diagnostic_upload_consent_v1'));d.children[2].children[0].handlers.click();A.equal(f.state.get('ttr_diagnostic_intro_decision_v1'),'no');A.equal(a.prompt(),false);
 const pref=new El('div'),row=new El('div');a.registerLocalControls(row);a.mountPreferences(pref);const section=pref.children[0],input=section.children[0].children[0];A.equal(input.checked,false);A.equal(section.children[2].children[1],row);input.checked=true;input.handlers.change();A.equal(f.state.get('ttr_diagnostic_upload_consent_v1'),'1');A.equal(a.prompt(),false);input.checked=false;input.handlers.change();A(!f.state.has('ttr_diagnostic_upload_consent_v1'));A.equal(a.prompt(),false);
 const yes=make();yes.p.TTRDiagnosticAuto.prompt();yes.body.children[0].children[2].children[1].handlers.click();A.equal(yes.state.get('ttr_diagnostic_upload_consent_v1'),'1');A.equal(yes.p.TTRDiagnosticAuto.prompt(),false);A.equal(make(yes.state,true).p.TTRDiagnosticAuto.prompt(),false);
});
test('settings menu no longer launches a separate diagnostic page; preference uses same existing local report controls',()=>{
 const core=fs.readFileSync('site/js/06-game-legacy.js','utf8'),prefs=fs.readFileSync('site/js/36-r28-ui.js','utf8');
 A(core.includes('home.append(choice(language,1),choice(graphics,2),ab);'));
 A(core.includes('TTRDiagnosticAuto?.registerLocalControls(row)'));A(core.includes('TTRDiagnosticAuto?.prompt?.()'));A(prefs.includes('TTRDiagnosticAuto?.mountPreferences?.(c)'));
});
