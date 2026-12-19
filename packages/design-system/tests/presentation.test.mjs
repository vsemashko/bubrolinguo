import test from 'node:test';
import assert from 'node:assert/strict';
import { tokens } from '../src/tokens.ts';
import { canOpenLesson, pathRows } from '../src/path-model.ts';
function luminance(hex){ const rgb=hex.slice(1).match(/../g).map(v=>parseInt(v,16)/255).map(v=>v<=0.04045?v/12.92:((v+0.055)/1.055)**2.4); return rgb[0]*.2126+rgb[1]*.7152+rgb[2]*.0722; }
function contrast(a,b){const aa=luminance(a),bb=luminance(b);return (Math.max(aa,bb)+.05)/(Math.min(aa,bb)+.05);}
test('enabled semantic text pairs meet WCAG AA normal-text contrast',()=>{
  for(const [fg,bg] of [['ink','background'],['muted','background'],['muted','surface'],['onPrimary','primary'],['onPrimary','primaryPressed'],['primary','selected'],['onAccent','accent'],['error','errorSurface'],['success','successSurface'],['warning','warningSurface']]){
    const ratio=contrast(tokens.color[fg],tokens.color[bg]);assert.ok(ratio>=4.5,`${fg}/${bg}: ${ratio}`);
  }
});
test('focus indicator meets 3:1 against page and surface',()=>{
  for(const bg of ['background','surface']) assert.ok(contrast(tokens.color.focus,tokens.color[bg])>=3);
});
test('all chapters and every lesson flatten in authored order, including planned ones',()=>{
  const chapters=[{id:'a',title:'A',eyebrow:'A1',lessons:[{id:'a1',title:'Hello',status:'current',kind:'practice'}]},{id:'b',title:'B',eyebrow:'A1',planned:true,lessons:[{id:'b1',title:'Later',status:'planned',kind:'story'},{id:'b2',title:'Much later',status:'planned',kind:'listening'}]}];
  assert.deepEqual(pathRows(chapters).map(r=>r.id),['a','a1','b','b1','b2']);
  assert.equal(pathRows(chapters)[3].chapterPlanned,true);
});
test('presentation cannot activate locked or planned content even if a chapter has stale current data',()=>{
  for(const status of ['locked','planned'])assert.equal(canOpenLesson({status}),false);
  for(const status of ['completed','current']){assert.equal(canOpenLesson({status}),true);assert.equal(canOpenLesson({status},true),false);}
});
test('empty authored route remains empty without invented nodes',()=>assert.deepEqual(pathRows([]),[]));
