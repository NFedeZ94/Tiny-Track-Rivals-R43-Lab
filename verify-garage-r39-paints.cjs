'use strict';
// The eight paints and the gold of Campanella and Cava Max on the real 3D models: every single point gets the colour approved for it in the catalogue, glass,
// tyres and metal stay as they are. The pictures the page asks for exist, with the measures the page expects.
const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const at=f=>path.join(__dirname,f),IDS=['campanella','cava'];
function art(){const w={console};w.window=w;vm.createContext(w);vm.runInContext(fs.readFileSync(at('site/js/06b-game-results-visuals.js'),'utf8'),w);return w.TTRResultVisuals;}
const points=id=>{const b=fs.readFileSync(at(`site/assets/palco3d/auto/${id}.bin`)),n=b.readUInt32LE(4),o=new Uint8Array(n*4);for(let i=0;i<n;i++){const j=20+i*16,g=b[j+15];o.set(b.subarray(j+12,j+15),i*4);o[i*4+3]=g<3?255-g:g;}return o;};
test('every point of the two models takes the approved colour in the seven paints and in gold, and nothing else moves',()=>{
  const api=art();for(const id of IDS){const orig=points(id),policy=api.paintPolicy(id);const approved=['campanella','cava'].includes(id)?Object.fromEntries(['color1','color2','color3','color4','color5','color6','color7','gold'].map(k=>[k,Object.fromEntries(policy.exact.from.map((c,i)=>[Buffer.from(c,'hex').join(','),Array.from(Buffer.from(policy.exact[k][i],'hex'))]))])):JSON.parse(fs.readFileSync(at(`catalogue/roster-r38/atlases/${id}-palette.json`),'utf8'));assert.equal(new Set(policy.palette).size,7,id);
    const names=['color1','color2','color3','color4','color5','color6','color7','gold'];
    for(const [k,name] of names.entries()){const hex=name==='gold'?'#e4b54e':api.paintColor(id+'_color'+(k+1)),copy=orig.slice();assert.equal(api.tintMesh(copy,'#ffb714',hex,id),true,id+' '+name);let changed=0;
      for(let i=0;i<orig.length;i+=4){const old=[...orig.subarray(i,i+3)],want=approved[name][old.join()]||old,got=[...copy.subarray(i,i+3)];if(want.some((v,l)=>v!==got[l]))assert.fail(`${id} ${name}: ${old} became ${got}, approved ${want}`);if(got.some((v,l)=>v!==old[l]))changed++;assert.equal(copy[i+3],orig[i+3]);}
      assert.ok(changed>orig.length/4*.05,`${id} ${name}: ${changed} points painted`);}
    const same=orig.slice();assert.equal(api.tintMesh(same,'#ffb714',null,id),false);assert.deepEqual(same,orig);}
});
test('eight identical cars are eight different colours, for both',()=>{
  const api=art(),w={console,TTRResultVisuals:api,TTRArt70:{peek:()=>null,paintColor:()=>null}};w.window=w;vm.createContext(w);for(const f of ['js/07a-race-grid-logic.js','js/70-regole-3d.js'])vm.runInContext(fs.readFileSync(at('site/'+f),'utf8'),w);
  for(const id of IDS){const r={mode:'online',palco3d:true,cars:Array.from({length:8},(_,i)=>({id:i,profile:{id,color:'#ffb714'}}))};w.TTRRaceGrid.create({getRace:()=>r}).assignDuplicateAccents();w.TTRRegole3D.tinte(r);assert.equal(new Set(r.cars.map(c=>c.variantAccent||'own')).size,8,id);}
});
test('the forty pictures and models are there, in the offline copy too, as big as the page expects',()=>{
  const m=JSON.parse(fs.readFileSync(at('site/r33-offline-manifest.json'),'utf8')),list=new Map(m.files.map(f=>[f.path,f.size]));
  const size=f=>{const b=fs.readFileSync(at('site/'+f));if(f.endsWith('.png'))return [b.readUInt32BE(16),b.readUInt32BE(20)];const k=b.toString('latin1',12,16);if(k==='VP8L'){const v=b.readUInt32LE(21);return [(v&0x3fff)+1,(v>>14&0x3fff)+1];}if(k==='VP8X')return [b.readUIntLE(24,3)+1,b.readUIntLE(27,3)+1];return [b.readUInt16LE(26)&0x3fff,b.readUInt16LE(28)&0x3fff];};
  let n=0;for(const id of IDS){const files={[`assets/palco3d/auto/${id}.bin`]:null,[`assets/vehicles-r15/${id}_70.webp`]:[1024,512],[`assets/vehicles-r15/${id}_preview.png`]:[128,128],[`assets/vehicles-r15/${id}-result-paints.webp`]:[768,288],[`assets/images/${id}_turntable_compact.webp`]:[3072,3072],[`assets/images/${id}.png`]:[256,256],[`assets/garage-r15k/${id}.webp`]:[1536,1536],[`assets/showroom-r15i/${id}.png`]:[480,260],[`assets/r37/liveries/${id}-gold-r45-race.webp`]:[1024,512],[`assets/r37/liveries/${id}-gold-r45-garage-low.webp`]:[1536,1536]};
    for(let k=1;k<=7;k++)files[`assets/vehicles-r15/${id}_color${k}_70.webp`]=[1024,512];for(let k=1;k<=3;k++)files[`assets/images/${id}_color${k}.png`]=[256,256];
    for(const [f,want] of Object.entries(files)){n++;const s=fs.statSync(at('site/'+f)).size;assert.equal(list.get(f),s,f+' offline');if(want)assert.deepEqual(size(f),want,f);}}
  assert.equal(n,40);
});
