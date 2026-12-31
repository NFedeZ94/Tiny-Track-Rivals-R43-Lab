'use strict';
const fs=require('node:fs'),path=require('node:path'),A=require('node:assert/strict'),test=require('node:test');
const sito=path.join(__dirname,'site'),s=fs.readFileSync(path.join(sito,'assets/palco3d/palco3d.js'),'utf8');
test('Native B: one common normalized stroke width for 12 tracks plus 2 approved alternate preparations, no extra render pass',()=>{
 A.equal((s.match(/contorno\.uniforms\.s\.value=\.00175/g)||[]).length,7);for(const f of ['bagno','market','sofa','playroom','laundry','terrazza','laboratorio'])A.match(fs.readFileSync(path.join(sito,'assets/palco3d/'+f+'.js'),'utf8'),/W\.contorno\.uniforms\.s\.value = app\.W\.contornoForte\.uniforms\.s\.value = \.00175;/);
 A.equal((s.match(/contornoForte\.\s*uniforms\.s\.value=\.00175/g)||[]).length,7);
 A(s.includes('uniforms:{s:{value:.00175}}'));A(s.includes('gl_FragColor=vec4(.009,.011,.03,1.)'));
 A(s.includes('s=new xe(e,a<Rm?n.contornoForte:n.contorno)'));A(s.includes('i.add(r,s,l)'));A(!s.includes('.0013363636')&&!s.includes('.0021636364'));
});
