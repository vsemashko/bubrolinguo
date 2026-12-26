import test from 'node:test';
import assert from 'node:assert/strict';
import {
  actionOf,
  bendOf,
  closing,
  gapAt,
  grass,
  grown,
  look,
  margins,
  NOW,
  opening,
  outline,
  prints,
  ROAD,
  roadWay,
  stateOf,
  STONE,
  tailWay,
  thingsFor,
  visitor,
  waitingFor,
  xAt,
  type Strip,
  type Way,
} from '../src/course/road/road.ts';
import { sizes } from '../../../assets/scenery/road.mjs';
import { signs } from '../../../assets/scenery/signs.mjs';
import { actors, local, type Actor } from '../src/concert/schema.ts';
import { palette } from '../src/ui/palette.ts';
import { topic01 } from '../src/course/topic-01/index.ts';

/** Columns from a very small phone to a laptop. */
const widths = [288, 328, 358, 398, 520, 600];
const all = widths.flatMap((width) =>
  [6, 5, 1].flatMap((count) =>
    ([1, -1] as const).flatMap((start) =>
      [true, false].flatMap((lane) =>
        Array.from({ length: count + 1 }, (_, i) => i - 1).map((now) => ({
          where: JSON.stringify({ width, count, start, lane, now }),
          width,
          now,
          way: roadWay(width, count, { start, lane, now }),
        }))
      )
    )
  )
);

type Box = { left: number; right: number; top: number; bottom: number };
const around = (x: number, y: number, w: number, h = w): Box => ({
  left: x - w / 2,
  right: x + w / 2,
  top: y - h / 2,
  bottom: y + h / 2,
});
const touch = (a: Box, b: Box) =>
  a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom;
/** Two lines of a title, and three of a goal under the title of the current one. */
const words = ({ stones }: Way, now: number) =>
  stones.map(({ x, y, side, room }, i): Box => {
    const edge = x - side * ((i === now ? NOW : STONE) / 2 + gapAt(i === now));
    const [left, right] = side > 0 ? [edge - room, edge] : [edge, edge + room];
    const half = i === now ? 70 : 24;
    return { left, right, top: y - half, bottom: y + half };
  });

test('the road leads from the door through every stone to the next house', () => {
  for (const { way, width, where } of all) {
    const { line, stones, height } = way;
    assert.deepEqual(line[0], { x: width / 2, y: 0 }, where);
    assert.equal(line.at(-1)!.y, height, where);
    for (const { x, y } of stones) assert(Math.abs(xAt(line, y) - x) < 0.01, where);
    for (let y = 0; y <= height; y += 6) {
      const x = xAt(line, y);
      assert(x >= ROAD / 2 && x <= width - ROAD / 2, where + ': the road leaves the column');
    }
  }
});

/** Points along a path as it is drawn. */
function drawn(d: string) {
  const [start, ...curves] = d.slice(1).split('C');
  let [x0, y0] = start.split(' ').map(Number);
  return curves.flatMap((curve) => {
    const [x1, y1, x2, y2, x3, y3] = curve.split(' ').map(Number);
    const at = (a: number, b: number, c: number, d: number, t: number) =>
      (1 - t) ** 3 * a + 3 * (1 - t) ** 2 * t * b + 3 * (1 - t) * t ** 2 * c + t ** 3 * d;
    const points = Array.from({ length: 40 }, (_, i) => ({
      x: at(x0, x1, x2, x3, i / 40),
      y: at(y0, y1, y2, y3, i / 40),
    }));
    [x0, y0] = [x3, y3];
    return points;
  });
}

test('the road never bends so sharply that its inner edge gets a corner', () => {
  const lines = all.flatMap(({ way, where }) => [{ line: way.line, where }]);
  for (const width of widths)
    for (const side of [1, -1] as const)
      lines.push({ line: tailWay(width, side), where: `the tail of ${width}` });
  for (const { line, where } of lines) {
    const points = drawn(outline(line));
    for (let i = 2; i < points.length; i++) {
      const [a, b, c] = points.slice(i - 2, i + 1);
      const [u, v] = [Math.atan2(b.y - a.y, b.x - a.x), Math.atan2(c.y - b.y, c.x - b.x)];
      const far = Math.hypot(c.x - b.x, c.y - b.y);
      const radius = far / Math.max(1e-6, Math.abs(v - u));
      assert(
        radius > ROAD / 2 + 6,
        `${where}: a radius of ${Math.round(radius)} at ${Math.round(b.y)}`
      );
      assert(c.y >= b.y, where + ': the road never goes up again');
    }
  }
});

test('the next lesson is close: a unit takes no more than a screen of a phone', () => {
  for (const { way, width, now, where } of all) {
    const { stones, height } = way;
    const large = width >= 480 ? 1.08 : 1;
    stones.slice(1).forEach(({ y }, i) => {
      const far = y - stones[i].y;
      const over = bendOf(i + 1) !== bendOf(i);
      // The current stone has a label above it and a goal beside it.
      const more = i + 1 === now ? 72 : i === now ? 30 : 0;
      const waits = over && now >= 0 && bendOf(now) === bendOf(i + 1) ? 26 : 0;
      const most = (over ? 164 : 84) * large + more + waits + 1;
      assert(far <= most, `${where}: ${Math.round(far)} px to stone ${i + 1}`);
    });
    if (stones.length === 6 && now < 0) assert(height <= 760 * large, where + ': ' + height);
  }
});

test('every title has room beside its stone and stays in the column', () => {
  for (const { way, width, now, where } of all) {
    way.stones.forEach(({ room }, i) => {
      const least = width < 340 ? 118 : 158;
      assert(room >= (i === now ? least - 20 : least), where + ': room ' + room);
    });
    for (const { left, right } of words(way, now)) assert(left >= 0 && right <= width, where);
  }
});

test('titles are short enough for two lines beside a stone', () => {
  for (const { id, title } of topic01.units.flatMap((u) => u.lessons))
    for (const text of typeof title === 'string' ? [title] : [title.ru, title.en])
      assert(text.length <= 34, `${id}: ${text}`);
});

test('what stands beside the road is neither on it nor behind a title or a stone', () => {
  for (const { way, now, where } of all) {
    const { line, stones, stands } = way;
    assert.equal(stands.length, bendOf(stones.length - 1) + 1, 'one for every bend');
    const texts = words(way, now);
    stands.forEach((stand, n) => {
      const { x, y, wide, high } = stand;
      const at = where + ' stand ' + n;
      // At the door there is room for somebody only when somebody waits there.
      const waits = now >= 0 && bendOf(now) === n;
      const least = waits ? 108 : n ? 88 : 48;
      assert(high >= least, at + ': only ' + high + ' px high');
      const box: Box = { left: x - wide / 2, right: x + wide / 2, top: y - high, bottom: y };
      texts.forEach((text) => assert(!touch(box, text), at + ': on a title'));
      // It is narrower at its top, and a stone is round.
      stones.forEach((s, i) => {
        const near = (i === now ? NOW + 24 : STONE) / 2 + 3;
        for (let up = 0; up <= high; up += 4) {
          const aside = Math.max(
            0,
            Math.abs(s.x - x) - (wide / 2) * (up > high * 0.6 ? 0.7 : 0.94)
          );
          const gap = Math.hypot(aside, s.y + 3 - y + up);
          assert(gap >= near, `${at}: ${Math.round(near - gap)} px on stone ${i}, ${up} px up`);
        }
      });
      // Nothing is as wide at its top as on the ground.
      for (let up = 0; up <= high; up += 4) {
        const half = (wide / 2) * (up > high * 0.6 ? 0.7 : 0.94);
        const gap = Math.abs(xAt(line, y - up) - x) - ROAD / 2 - half;
        assert(gap >= -2, at + ': ' + Math.round(-gap) + ' px on the road, ' + up + ' px up');
      }
    });
  }
});

test('grass grows at the edge of the road, and never where something else is', () => {
  for (const { way, width, now, where } of all) {
    const { line, stones, stands } = way;
    const spots = grass(way, width, now);
    assert(spots.length >= Math.min(2, stones.length / 2), where + ': only ' + spots.length);
    const texts = words(way, now);
    spots.forEach(({ x, y }, n) => {
      const at = `${where} spot ${n}`;
      const size = grown(width);
      const box: Box = {
        left: x - 24 * size,
        right: x + 24 * size,
        top: y - 36 * size,
        bottom: y + 4,
      };
      assert(box.left >= 0 && box.right <= width, at + ': outside');
      for (let up = 0; up <= 36 * size; up += 4)
        assert(Math.abs(xAt(line, y - up) - x) >= ROAD / 2 + 14 * size, at + ': on the road');
      for (const text of texts) assert(!touch(box, text), at + ': on a title');
      stones.forEach((s, i) => {
        // It is narrower at the top, and a stone is round.
        for (let up = 0; up <= 36; up += 4) {
          const aside = Math.max(0, Math.abs(s.x - x) - (up > 10 ? 15 : 24) * size);
          const gap = Math.hypot(aside, s.y + 3 - y + up * size);
          const near = (i === now ? NOW + 24 : STONE) / 2;
          assert(gap > near, `${at}: ${Math.round(near - gap)} px on stone ${i}`);
        }
        if (i === now)
          assert(
            !touch(box, { ...around(s.x, 0, 150), top: s.y - 113, bottom: s.y - 60 }),
            at + ': on the label'
          );
      });
      for (const { x, y, wide, high } of stands)
        assert(
          !touch(box, { left: x - wide / 2, right: x + wide / 2, top: y - high, bottom: y }),
          at
        );
    });
  }
});

test('the label over the current stone hides nothing', () => {
  for (const { way, now, where } of all) {
    const stone = way.stones[now];
    if (!stone) continue;
    const label: Box = { ...around(stone.x, 0, 150), top: stone.y - 113, bottom: stone.y - 60 };
    assert(label.left >= -8 && label.right <= way.line[0].x * 2 + 8, where);
    assert(label.top >= 0, where);
    way.stones.forEach((s, i) => {
      if (i !== now) assert(!touch(label, around(s.x, s.y + 3, STONE)), where + ' on stone ' + i);
    });
    words(way, now).forEach((text, i) => {
      if (i !== now) assert(!touch(label, text), where + ' on title ' + i);
    });
  }
});

test('offscreen units reserve the exact road height without positioning scenery', () => {
  for (const width of widths)
    for (const start of [-1, 1] as const)
      for (const now of [-1, 0, 3, 5]) {
        const options = { start, lane: true, now };
        const near = roadWay(width, 6, options);
        const far = roadWay(width, 6, { ...options, far: true });
        assert.deepEqual(far, { ...near, stands: [] });
      }
});

test('the next unit bends the other way', () => {
  const right = roadWay(358, 6, { start: 1, lane: true });
  const left = roadWay(358, 6, { start: -1, lane: true });
  assert.equal(left.height, right.height);
  right.line.forEach(({ x, y }, i) => {
    assert(Math.abs(left.line[i].x - (358 - x)) < 0.01);
    assert.equal(left.line[i].y, y);
  });
});

test('the way behind the learner ends at the current stone', () => {
  const { line, stones } = roadWay(358, 6, { start: 1, now: 3 });
  const whole = outline(line);
  const walked = outline(line, 4);
  assert(whole.startsWith(walked), 'both follow the same curve');
  assert(walked.endsWith(`${stones[3].x} ${stones[3].y}`), walked);
  const steps = prints(line, stones[3].y - 50);
  assert(steps.length > 10);
  for (const { x, y } of steps) {
    assert(y <= stones[3].y - 42);
    assert(Math.abs(xAt(line, y) - x) < ROAD / 2 - 4, 'on the road');
  }
  assert.deepEqual(prints(line, 0), []);
});

test('a lesson is behind the learner, is next, is open or still ahead', () => {
  const p = { completed: ['a'], next: 'b' };
  assert.equal(stateOf('a', p, true), 'done');
  assert.equal(stateOf('b', p, true), 'now');
  assert.equal(stateOf('c', p, true), 'open', 'the radio that was passed over');
  assert.equal(stateOf('d', p, false), 'ahead');
});

test('a lesson that has been begun goes on, wherever it stands on the road', () => {
  const states = ['done', 'now', 'open', 'ahead'] as const;
  const names = (begun?: { preview?: boolean }) =>
    states.map((s) => local(actionOf(s, begun), 'en'));
  assert.deepEqual(names(), ['Review', 'Start', 'Play', 'Preview']);
  assert.deepEqual(names({}), ['Continue', 'Continue', 'Continue', 'Continue']);
  // A look at a lesson is not its beginning.
  assert.deepEqual(names({ preview: true }), names());
});

test('every kind of lesson has a sign and colours of its own, and the last one is a cup', () => {
  const lessons = topic01.units.flatMap((u) => [
    ...u.lessons,
    ...[u.extra, u.call].flatMap((l) => l ?? []),
  ]);
  const kinds = [...new Set(lessons.map((l) => l.kind))];
  for (const kind of kinds) {
    const { sign, ink, ground } = look(kind);
    assert(sign in signs, sign);
    assert(ink in palette && ground in palette);
  }
  const onPath = [...new Set(topic01.units.flatMap((u) => u.lessons).map((l) => l.kind))];
  assert.equal(new Set(onPath.map((k) => look(k).sign)).size, onPath.length);
  assert.equal(new Set(onPath.map((k) => look(k).ground)).size, onPath.length);
  assert.equal(look('review', true).sign, 'cup');
  assert.notEqual(look('review', true).ground, look('review').ground);
});

test('no unit has the same thing twice, and winter looks like winter', () => {
  for (const month of [0, 3, 6, 9, 11])
    for (let unit = 0; unit < 12; unit++) {
      const things = thingsFor(unit, month);
      assert.equal(things.length, 3);
      assert.equal(new Set(things).size, 3, things.join());
      for (const name of things) assert(name in sizes, name);
      const cold = month < 2 || month === 11;
      if (!cold) assert(!things.includes('snowman') && !things.includes('spruce'));
      if (cold) assert(!things.includes('lime') && !things.includes('bicycle'));
    }
  assert.notDeepEqual(thingsFor(0, 6), thingsFor(1, 6));
  assert(thingsFor(0, 0).concat(thingsFor(2, 0), thingsFor(4, 0)).includes('snowman'));
});

test('the page opens with the current stone a little above the middle', () => {
  assert.equal(opening(2000, [], 600), 1730);
  assert.equal(opening(100, [undefined], 600), 0, 'never above the top');
  // The first stone of a unit is close to the house, so all of the house is shown.
  assert.equal(opening(2000, [1540], 600), 1540);
  assert.equal(opening(2000, [1800], 600), 1730, 'it is in sight anyway');
  assert.equal(opening(2000, [1490], 600), 1730, 'the current stone would be at the lower edge');
});

test('a call that has just begun to ring is in sight, even if the next stone is not', () => {
  assert.equal(opening(2000, [1660], 600, { call: 1200 }), 1200);
  assert.equal(opening(2000, [1660], 600, { call: 1690 }), 1660, 'it is in sight anyway');
  assert.equal(opening(200, [], 600, { call: -20 }), 0);
});

test('the stone behind the learner is seen as a whole or not at all', () => {
  const open = (seen: number, above: number[] = []) =>
    opening(2000, above, 600, {
      before: [seen - 230, seen].map((y) => ({ seen: y, gone: y + 80 })),
    });
  assert.equal(open(1700), 1700);
  assert.equal(open(1660), 1740, 'the shorter way');
  assert.equal(open(1660, [1732]), 1740, 'the air over a head is enough for it');
  assert.equal(open(1670, [1735]), 1670, 'somebody else would be cut');
  assert.equal(open(1735), 1730, 'all of it is in sight');
  assert.equal(open(1640), 1730, 'it has gone already');
  assert.equal(open(1930), 1700, 'the one before it');
  assert.equal(
    opening(830, [560], 360, { before: [{ seen: 522, gone: 601 }] }),
    601,
    'on a short phone the current goal still fits below the lesson name'
  );
});

test('when all is done, the page opens at the end of the road and shows its key', () => {
  const end = { y: 1000, height: 470 };
  assert.equal(closing(end, 660), 928);
  assert.equal(closing(end, 480), 1006, 'on a low screen the key is more important');
});

test('groves and houses stand beside the column, and no two neighbours are alike', () => {
  const { stands } = roadWay(600, 6);
  /** On the left, on the right, and behind the card of the day. */
  const strips = (free: number): Strip[] => [
    [-free, 0],
    [600, 600 + free],
    [630 + free, 910 + free],
  ];
  assert.deepEqual(margins(stands, strips(16).slice(0, 2), 0), [], 'a phone has no room for them');
  for (const free of [94, 314, 480]) {
    const rows = Array.from({ length: 24 }, (_, row) => {
      const found = margins([{ y: 0 }], strips(free), row);
      return strips(free).map(([from, to]) => {
        const its = found.filter(({ x }) => x > from && x < to);
        assert(its.length >= 1 && its.length <= 3);
        for (const { x, size } of its)
          assert(x - 47 * size >= from && x + 47 * size <= to, `${from} to ${to}: ${x}`);
        return its;
      });
    });
    rows.forEach((row, n) =>
      row.forEach((its, strip) =>
        its.forEach(({ name }, i) => {
          assert.notEqual(name, its[i + 1]?.name);
          assert.notEqual(name, rows[n + 1]?.[strip][i].name, `${name} below ${name}`);
        })
      )
    );
  }
});

test('somebody looks in every day, but never one who is on the road already', () => {
  const everybody = Object.keys(actors) as Actor[];
  const week = [0, 1, 2, 3, 4, 5, 6];
  assert.deepEqual(new Set(week.map((day) => visitor(day, []))), new Set(everybody));
  for (const day of week)
    for (const busy of [['bociana', 'teodor'], ['rudek']] as Actor[][])
      assert(!busy.includes(visitor(day, busy)), `${day}: ${busy}`);
});

test('somebody from the lesson waits at the current stone, but not the one who is at home', () => {
  for (const unit of topic01.units)
    for (const lesson of unit.lessons)
      for (const host of ['karolina', 'teodor', 'rudek'] as const) {
        const who = waitingFor(lesson, host);
        assert.notEqual(who, host, lesson.id);
        const talking = [
          lesson.actor,
          ...lesson.tasks.flatMap((t) => (t.lines ?? []).map(([a]) => a)),
        ];
        if (lesson.actor !== host) assert.equal(who, lesson.actor);
        else if (talking.some((a) => a !== host)) assert(talking.includes(who), lesson.id);
      }
});
