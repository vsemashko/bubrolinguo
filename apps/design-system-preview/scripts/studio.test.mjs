import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Script } from 'node:vm';
import { readFileSync } from 'node:fs';
import { standalone } from './trio-player.mjs';
import {
  arrangement,
  castMembers,
  durations,
  newcomers,
  trio,
  groupPose,
  pose,
  stillPhase,
} from '../../../assets/mascots/pocket-pals/studio/vector/index.mjs';
import {
  teodorContact,
  teodorRetry,
} from '../../../assets/mascots/pocket-pals/studio/vector/teodor.mjs';
import {
  rudekContact,
  rudekRetry,
} from '../../../assets/mascots/pocket-pals/studio/vector/rudek.mjs';
import {
  karolinaContact,
  karolinaRetry,
} from '../../../assets/mascots/pocket-pals/studio/vector/karolina.mjs';
import {
  dzejsonContact,
  dzejsonRetry,
} from '../../../assets/mascots/pocket-pals/studio/vector/dzejson.mjs';
import {
  profesorContact,
  profesorRetry,
} from '../../../assets/mascots/pocket-pals/studio/vector/profesor.mjs';
import {
  szarlotkaContact,
  szarlotkaRetry,
} from '../../../assets/mascots/pocket-pals/studio/vector/szarlotka.mjs';
import {
  bocianaContact,
  bocianaRetry,
} from '../../../assets/mascots/pocket-pals/studio/vector/bociana.mjs';

const distance = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
const apart = ([x, y], [u, v]) => Math.hypot(x - u, y - v);
const tolerance = 1e-6;

test('the learner ships the same seven characters, colors and Polish lines as the gallery', () => {
  const file = new URL(
    '../../../assets/mascots/pocket-pals/studio/learner/cast/meta.json',
    import.meta.url
  );
  const shipped = JSON.parse(readFileSync(file, 'utf8'));
  assert.deepEqual(shipped.durations, durations);
  assert.deepEqual(
    shipped.members,
    castMembers.map(({ id, name, short, color, shots }) => ({
      id,
      name,
      short,
      color,
      greeting: shots.welcome[1],
      signature: shots.signature[1],
    }))
  );
});

test('the learner and both movie formats run on the same animation clock', () => {
  const file = new URL(
    '../../../assets/mascots/pocket-pals/studio/learner/playback.json',
    import.meta.url
  );
  const playback = JSON.parse(readFileSync(file, 'utf8'));
  for (const [event, ms] of Object.entries(playback.durations))
    assert.equal(ms, durations[event], event);
  for (const ms of Object.values(durations)) {
    assert.ok(ms > 0 && Number.isInteger((ms * 60) / 1000), 'Fractional frame at 60 fps');
    assert.equal(ms % 20, 0, 'Fractional WebP frame');
  }
});

test('the offline player compiles without a module loader or network assets', () => {
  for (const group of ['trio', 'four', 'all']) {
    const html = standalone(group);
    assert.ok(html.includes('data-group="' + group + '"'));
    assert.doesNotMatch(html, /<(?:script|link|img)[^>]+(?:src|href)=/i);
    const script = html.match(/<script>([\s\S]+?)<\/script>/)?.[1];
    assert.ok(script);
    assert.doesNotThrow(() => new Script(script));
  }
});

test('the two rows match the artwork and the new four wrap as two pairs on phones', () => {
  assert.equal(trio.length, 3);
  assert.equal(newcomers.length, 4);
  assert.equal(new Set(castMembers.map((actor) => actor.id)).size, 7);
  const { rows, width, height } = arrangement('all');
  assert.deepEqual(
    rows.map((row) => row.map((actor) => actor.short)),
    [
      ['Karolina', 'Teodor', 'Pan Rudek'],
      ['Dzejson', 'Profesor', 'Szarlotka', 'Bociana'],
    ]
  );
  assert.deepEqual([width, height], [2000, 1080]);
  assert.deepEqual(arrangement('trio').rows, [rows[0]]);
  assert.deepEqual(arrangement('four').rows, [rows[1]]);
  const narrow = arrangement('four', true);
  assert.deepEqual([narrow.width, narrow.height], [1000, 1080]);
  assert.deepEqual(narrow.rows.flat(), newcomers);
});

test('every learner take starts and ends on the same loading pose', () => {
  const actor = trio.find((a) => a.id === 'teodor-mostowski');
  const rest = pose(actor, 'welcome', 0);
  for (const event of ['welcome', 'correct', 'try_again', 'lesson_complete']) {
    const takes = new Set();
    for (const take of [1, 2, 3]) {
      assert.equal(pose(actor, event, 0, { take }), rest);
      assert.equal(pose(actor, event, 1, { take }), rest);
      takes.add([0.29, 0.43, 0.68, 0.78].map((t) => pose(actor, event, t, { take })).join(''));
    }
    assert.equal(takes.size, 3, event);
  }
});

test('Teodor grips both tools throughout, draws two continuous segments and lifts the tip', () => {
  let travel = 0,
    previous;
  for (let i = 0; i <= 10000; i++) {
    const t = i / 10000;
    const { left, right, tip, ink, drawing, fold } = teodorContact(t);
    assert.ok(distance(left.grip, left.paper) < tolerance, 'The roll slipped');
    assert.ok(distance(right.grip, right.pencil) < tolerance, 'Pencil left the fingers');
    assert.equal(drawing, t >= 0.19 && t <= 0.52);
    if (drawing) {
      assert.equal(fold, 0);
      assert.ok(distance(tip, ink) < tolerance, 'Stroke detached from graphite');
      if (previous) travel += distance(ink, previous);
      previous = ink;
    }
  }
  assert.ok(travel > 105, 'The stroke needs to move along the entire roof');
  assert.ok(distance(teodorContact(0.75).tip, teodorContact(0.75).ink) > 20);
  assert.equal(teodorContact(0.79).fold, 1);
  assert.equal(teodorContact(0.79).light, 1);
  assert.equal(teodorContact(1).fold, 0);
});

test('the retry still and a sustained open-eyed beat show the setback before recovery', () => {
  const reaction = {
    'teodor-mostowski': teodorRetry,
    'pan-rudek': rudekRetry,
    'wydra-karolina': karolinaRetry,
    'dzejson-kabanos': dzejsonRetry,
    'profesor-zubrowski': profesorRetry,
    szarlotka: szarlotkaRetry,
    bociana: bocianaRetry,
  };
  const visible = (s) => s.worry >= 0.95 && s.frown >= 0.95 && s.blink < 0.05 && s.gazeY > 0;
  for (const actor of castMembers) {
    const read = reaction[actor.id];
    const poster = stillPhase(actor, 'try_again');
    for (const take of read === teodorRetry ? [1, 2, 3] : [1]) {
      assert.ok(visible(read(poster, take)), actor.short + ' still');
      // Keep at least 700 ms of clear expression around the selected still.
      let first = poster,
        last = poster;
      while (first > 0 && visible(read(first - 0.001, take))) first -= 0.001;
      while (last < 1 && visible(read(last + 0.001, take))) last += 0.001;
      assert.ok(
        first <= 0.25 && (last - first) * durations.try_again >= 700,
        actor.short + ' hold'
      );
      const recovery = read(0.81, take);
      assert.equal(recovery.worry, 0);
      assert.equal(recovery.frown, 0);
      assert.equal(recovery.blink, 0);
      assert.ok(recovery.gazeY <= 0);
    }
  }
});

test('Teodor slumps, then lifts the spectacles with his fingertips in each retry', () => {
  for (const take of [1, 2, 3]) {
    const down = teodorRetry(0.42, take);
    assert.equal(down.slump, 1);
    assert.ok(down.glasses > 12);
    for (let i = 0; i <= 10000; i++) {
      const t = i / 10000,
        { left, right } = teodorRetry(t, take);
      if (t >= 0.595 && t <= 0.686) {
        assert.ok(left);
        assert.equal(Boolean(right), take !== 2);
      }
      for (const grip of [left, right])
        if (grip) assert.ok(distance(grip.finger, grip.rim) < tolerance);
    }
    const up = teodorRetry(0.81, take);
    assert.equal(up.slump, 0);
    assert.ok(Math.abs(up.glasses) < 2);
  }
});

test('Rudek lowers both ears, shakes his head and then offers a paw', () => {
  const droop = rudekRetry(0.408);
  assert.equal(droop.earDrop, 1);
  assert.equal(droop.slump, 1);
  assert.equal(droop.smile, 0);
  assert.ok(rudekRetry(0.28).shake > 0.8 && droop.shake < -0.8);
  const reach = rudekRetry(0.815);
  assert.equal(reach.earDrop, 0);
  assert.equal(reach.smile, 1);
  assert.equal(reach.offer, 1);
});

test('Karolina cups her cheeks and lets them go as she lifts her head', () => {
  const down = karolinaRetry(0.42);
  assert.equal(down.cup, 1);
  assert.equal(down.tailDrop, 1);
  assert.ok(down.headDrop > 25);
  const up = karolinaRetry(0.765);
  assert.equal(up.cup, 0);
  assert.ok(up.headDrop < down.headDrop - 25);
  assert.equal(up.resolve, 1);
});

test('Rudek holds the handle and bowl, tips the rim at the mouth, then lowers the cup', () => {
  for (let i = 0; i <= 10000; i++) {
    const t = i / 10000,
      { left, right, mouth, rim } = rudekContact(t);
    assert.ok(apart(left.paw, left.handle) < tolerance);
    assert.ok(apart(right.paw, right.bowl) < tolerance);
    if (t >= 0.38 && t <= 0.58) assert.ok(apart(mouth, rim) < tolerance);
    else assert.ok(rim[1] >= mouth[1] - tolerance);
  }
  assert.ok(apart(rudekContact(0).rim, rudekContact(0.5).rim) > 65);
});

test('Karolina passes velocity as well as position to the plane and back', () => {
  const keys = karolinaContact(0);
  assert.ok(keys.release < keys.catch);
  let extent = 0;
  for (let i = 0; i <= 10000; i++) {
    const t = i / 10000,
      { held, hand, plane } = karolinaContact(t);
    assert.equal(held, t <= keys.release || t >= keys.catch);
    if (held) assert.ok(distance(hand, plane) < tolerance);
    else extent = Math.max(extent, distance(hand, plane));
  }
  assert.ok(extent > 200);
  const h = 1e-6;
  for (const key of [keys.release, keys.catch]) {
    const a = karolinaContact(key - h).plane,
      b = karolinaContact(key).plane,
      c = karolinaContact(key + h).plane;
    const delta = Math.hypot(a.x - 2 * b.x + c.x, a.y - 2 * b.y + c.y) / h;
    assert.ok(delta < 0.15, 'Kink in the flight path at ' + key);
  }
});

test('Dzejson holds the sunglasses at the hinge and peers over them after the glint', () => {
  let worn = 0;
  for (let i = 0; i <= 10000; i++) {
    const { hinge, finger, temple, worn: seated } = dzejsonContact(i / 10000);
    assert.ok(apart(hinge, finger) < tolerance);
    if (seated) {
      assert.ok(apart(hinge, temple) < tolerance);
      worn++;
    }
  }
  assert.ok(worn > 2000);
  const lift = dzejsonContact(0),
    glint = dzejsonContact(0.437),
    peek = dzejsonContact(0.682);
  assert.ok(apart(lift.hinge, glint.hinge) > 145);
  assert.ok(glint.glint > 0 && glint.glint < 1 && glint.worn);
  assert.ok(peek.hinge[1] - peek.temple[1] > 20);
});

test('the professor turns the page while holding the atlas and the planet rises from its spine', () => {
  let touching = 0,
    reach = 0;
  for (let i = 0; i <= 10000; i++) {
    const {
      left,
      right,
      thumb,
      corner,
      touching: turning,
      rod,
      hinge,
      hub,
    } = profesorContact(i / 10000);
    for (const grip of [left, right]) assert.ok(apart(grip.hoof, grip.cover) < tolerance);
    assert.ok(apart(rod, hinge) < tolerance);
    if (turning) {
      assert.ok(apart(thumb, corner) < tolerance);
      touching++;
    }
    reach = Math.max(reach, apart(hub, hinge));
  }
  assert.ok(touching > 300 && reach > 180);
  const open = profesorContact(0.64);
  assert.equal(open.page, 1);
  assert.equal(open.unfold, 1);
});

test('Szarlotka bounces the ball off the ground and catches its surface with both paws', () => {
  const { release, bounce, catch: caught, floorY } = szarlotkaContact(0);
  assert.ok(release < bounce && bounce < caught);
  let highest = floorY;
  for (let i = 0; i <= 10000; i++) {
    const t = i / 10000;
    const { ball, left, right, radius, held } = szarlotkaContact(t);
    assert.equal(held, t <= release || t >= caught);
    if (held)
      for (const paw of [left, right])
        assert.ok(Math.abs(distance(ball, paw) - radius) < tolerance);
    assert.ok(ball.y + radius <= floorY + tolerance);
    highest = Math.min(highest, ball.y);
  }
  const hit = szarlotkaContact(bounce);
  assert.ok(Math.abs(hit.ball.y + hit.radius - floorY) < tolerance);
  assert.ok(highest < 150);
});

test('Bociana releases each rising note at the tip of her open beak', () => {
  const { notes } = bocianaContact(0);
  assert.equal(notes.length, 3);
  for (const [i, note] of notes.entries()) {
    const born = bocianaContact(note.start);
    assert.ok(apart(born.lowerTip, born.upperTip) > 25);
    assert.ok(apart(note.origin, born.mouth) < tolerance);
    assert.ok(apart(born.notes[i].center, born.mouth) < tolerance);
    const flying = bocianaContact(note.start + 0.14).notes[i];
    assert.ok(flying.center[1] < note.origin[1] && flying.opacity > 0.5);
  }
});

test('every take loops, and simultaneous previews have no broken or shared paint references', () => {
  assert.equal(Object.keys(durations).length, 6);
  for (const [event, duration] of Object.entries(durations)) {
    for (const actor of castMembers) {
      const [name, phrase, ...beats] = actor.shots[event];
      assert.ok(name && phrase);
      assert.equal(beats.length, 3);
      assert.ok(beats.some(([, time]) => time === stillPhase(actor, event)));
      assert.ok(beats.every(([, t], i) => t > 0 && t < 1 && (!i || t > beats[i - 1][1])));
      assert.equal(pose(actor, event, 0), pose(actor, event, 1));
      assert.notEqual(pose(actor, event, 0), pose(actor, event, 0.4));
    }
    const count = Math.round(duration * 0.06);
    for (let i = 0; i <= count; i++) {
      const frame = groupPose(event, i / count, { group: 'all' });
      assert.doesNotMatch(frame, /NaN|undefined|Infinity|\$\{/);
      if (i % 20 !== 0) continue;
      const markup = frame + groupPose(event, 0.6, { scope: 'thumbnail', group: 'all' });
      const ids = [...markup.matchAll(/\bid="([^"]+)"/g)].map(([, id]) => id);
      assert.equal(ids.length, new Set(ids).size);
      for (const [, id] of markup.matchAll(/url\(#([^)]+)\)/g)) assert.ok(ids.includes(id), id);
    }
  }
});
