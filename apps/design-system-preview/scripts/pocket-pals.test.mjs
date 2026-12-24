import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { exportPocketPals } from './pocket-pals.mjs';
import { sampleMotion } from '../mascots/motion.mjs';

const { characters } = JSON.parse(
  readFileSync(new URL('../../../docs/design/mascots/character-briefs-v02.json', import.meta.url))
);
const events = [
  'signature','welcome','correct','try_again','encourage','lesson_complete',
  'idea','surprise','listen','streak','goodbye','idle'
];

function gallery(t) {
  const dir = mkdtempSync(join(tmpdir(), 'pocket-pals-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  exportPocketPals(characters, dir);
  return {dir, cast: JSON.parse(readFileSync(join(dir, 'pocket-pals.json')))};
}

test('each character has 12 reactions with three different takes and a unique signature', (t) => {
  const { dir, cast } = gallery(t);
  const dimensions = (path) => {
    const data = readFileSync(join(dir, path));
    assert.equal(data.toString('hex', 0, 8), '89504e470d0a1a0a');
    return [data.readUInt32BE(16), data.readUInt32BE(20)];
  };
  assert.equal(cast.length,7);
  assert.deepEqual(dimensions('pals/props.png'),[1280,1280]);
  const signature = new Set();
  for (const { id, avatar, clips, personality } of cast) {
    assert.ok(personality);
    assert.deepEqual(dimensions(avatar), [160, 160]);
    assert.equal(new Set(clips.map(c=>c.id)).size,36,id);
    assert.equal(new Set(clips.map(c=>c.atlas)).size,1);
    assert.deepEqual(dimensions(clips[0].atlas), [960, 960]);
    for(const event of events){
      const takes=clips.filter(c=>c.event===event);
      assert.deepEqual(takes.map(c=>c.variant),[1,2,3]);
      assert.equal(new Set(takes.map(c=>c.gesture)).size,3);
      for(const take of takes){
        assert.ok(take.label && take.line && take.durationMs>0);
        assert.deepEqual(dimensions(take.still),[320,320]);
        if(event==='signature') signature.add(take.gesture);
      }
    }
  }
  assert.equal(signature.size,21);
});

test('motion stays continuous, returns to rest and differs even without props or tempo', (t) => {
  const {cast}=gallery(t);
  const used=new Set();
  for(const { id, clips, rig } of cast){
    const rest=sampleMotion(rig, clips[0],0);
    const signatures=new Set();
    for(const clip of clips){
      const {durationMs}=clip;
      assert.deepEqual(sampleMotion(rig,clip,0),rest,clip.id);
      assert.deepEqual(sampleMotion(rig,clip,durationMs),rest,clip.id);
      let previous, airborne=false;
      const samples=new Set();
      for(let ms=0;ms<durationMs;ms+=1000/60){
        const {layers,lift}=sampleMotion(rig,clip,ms);
        airborne ||= lift>0;
        const positions=[];
        for(const {a,b,c,d,x,y,layer,opacity=1} of layers){
          assert.ok(layer>=0&&layer<=24&&Number.isInteger(layer));
          assert.ok([a,b,c,d,x,y].every(Number.isFinite));
          if(layer>=9){
            assert.ok(opacity>0&&opacity<=1 && a*d-b*c>0);
            used.add(layer);
            continue;
          }
          assert.ok(Math.abs(Math.abs(a*d-b*c)-1)<1e-6);
          positions.push([a*240+c*155+x,b*240+d*155+y]);
        }
        samples.add(JSON.stringify(positions));
        positions.forEach(([x,y],i)=>{
          if(previous)assert.ok(Math.hypot(x-previous[i][0],y-previous[i][1])<20,clip.id);
        });
        previous=positions;
      }
      assert.equal(airborne,['charge','zoom','double','bounce','hop','pounce','fireworks'].includes(clip.gesture));
      assert.ok(samples.size>=40,clip.id);
      signatures.add(JSON.stringify([.25,.5,.75].map(t=>sampleMotion(rig,clip,t*durationMs).layers.filter(l=>l.layer<9))));
    }
    assert.equal(signatures.size,clips.length,id);
  }
  assert.equal(used.size,16);
});

test('the group reel references real takes and lets each land before the next cue', (t)=>{
 const {cast}=gallery(t);
 const scene=JSON.parse(readFileSync(new URL('../../../assets/mascots/pocket-pals/scene.json',import.meta.url)));
 assert.deepEqual(new Set(scene.actors.map(x=>x.id)),new Set(cast.map(x=>x.id)));
 for (const actor of scene.actors){
   const {clips}=cast.find(c=>c.id===actor.id);
   let end=0;
   for(const [at,event,take] of actor.events){
     assert.ok(at>=end,actor.id);
     const clip=clips.find(c=>c.event===event&&c.variant===take);
     assert.ok(clip);
     end=at+clip.durationMs;
   }
   assert.ok(end<=scene.durationMs,actor.id);
 }
});
