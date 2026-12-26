import test from 'node:test';
import assert from 'node:assert/strict';
import { initial, start, type Answer, type Profile, type Session } from '../src/concert/engine.ts';
import { merge } from '../src/concert/merge.ts';
import { path } from '../src/course/course.ts';
import { topic } from './course-fixtures.ts';

const [lesson, other] = path([topic('t01')]);
const some = (p: Partial<Profile>): Profile => ({ ...initial('ru'), ...p });
/** The lesson after so many answers. */
function after(n: number, from = lesson): Session {
  const s = start(from, initial('ru'));
  const log = s.queue.slice(0, n).map((id) => ({ id, verdict: 'correct' }) as Answer);
  return { ...s, log, queue: s.queue.slice(n) };
}
const holding = (s: Session, p: Partial<Profile> = {}) =>
  some({ sessions: { [s.lesson.id]: s }, last: s.lesson.id, ...p });

test('a device that is new takes everything over, and gives nothing away', () => {
  const far = holding(after(3), { completed: ['a'], mistakes: ['x'], level: 2.4, lang: 'en' });
  assert.deepEqual(merge(undefined, initial('ru'), far), far);
  assert.deepEqual(merge(undefined, far, initial('ru')), far);
});

test('two devices that have never met lose nothing', () => {
  const mac = some({ completed: ['a', 'b'], mistakes: ['x'], study: { dom: true } });
  const phone = some({ completed: ['c', 'b'], mistakes: ['y'], study: { kot: false } });
  const both = merge(undefined, mac, phone);
  assert.deepEqual([...both.completed].sort(), ['a', 'b', 'c']);
  assert.deepEqual([...both.mistakes].sort(), ['x', 'y']);
  assert.deepEqual(both.study, { dom: true, kot: false });
});

test('what only one of them has changed is taken from it, also when it is gone there', () => {
  const base = some({
    mistakes: ['x', 'y', 'z'],
    study: { dom: true, kot: true },
    drafts: { d: 'Tak' },
    level: 2,
    lang: 'ru',
  });
  const mine = { ...base, mistakes: ['y', 'z'], study: { kot: true }, level: 2.1 };
  const theirs = { ...base, mistakes: ['n', 'x', 'y'], drafts: {}, lang: 'en' as const };
  for (const p of [merge(base, mine, theirs), merge(base, theirs, mine)]) {
    assert.deepEqual([...p.mistakes].sort(), ['n', 'y']);
    assert.deepEqual(p.study, { kot: true });
    assert.deepEqual(p.drafts, {});
    assert.equal(p.level, 2.1);
    assert.equal(p.lang, 'en');
  }
});

test('finished lessons, first results and known words never get lost', () => {
  const stat = (at: number) => ({ at, ms: 1, wrong: [] });
  const base = some({
    completed: ['a', 'b'],
    stats: { a: stat(5), b: stat(6) },
    memory: { dom: { step: 1, due: 100 } },
    seen: { q: 4 },
    accepted: { q: ['Dobrze'] },
  });
  // As if an old tab had written over the new progress.
  const old = some({ completed: ['a'], stats: { a: stat(5) } });
  assert.deepEqual(merge(base, old, base), base);
  const early = some({ stats: { a: stat(3) }, seen: { q: 2 }, accepted: { q: ['Dobra'] } });
  const p = merge(base, base, early);
  assert.equal(p.stats?.a.at, 3);
  assert.equal(p.seen?.q, 4);
  assert.deepEqual([...(p.accepted?.q ?? [])].sort(), ['Dobra', 'Dobrze']);
});

test('a word follows the last answer, and a mistake counts on the same day', () => {
  // The day of the answer is the due day without the gap: 100 - 7, 95 - 1.
  const monday = some({ memory: { dom: { step: 2, due: 100 } } });
  const tuesday = some({ memory: { dom: { step: 0, due: 95 } } });
  const wrong = some({ memory: { dom: { step: 0, due: 94 } } });
  for (const base of [undefined, monday]) {
    assert.deepEqual(merge(base, monday, tuesday).memory, tuesday.memory);
    assert.deepEqual(merge(base, tuesday, monday).memory, tuesday.memory);
    assert.deepEqual(merge(base, monday, wrong).memory, wrong.memory);
    assert.deepEqual(merge(base, wrong, monday).memory, wrong.memory);
  }
});

test('an open lesson goes on where it has got furthest', () => {
  const base = holding(after(2));
  for (const [mine, theirs] of [
    [after(3), after(6)],
    [after(6), after(3)],
    [after(2), after(6)],
  ])
    assert.equal(
      merge(base, holding(mine), holding(theirs)).sessions[lesson.id].log.length,
      6,
      mine.log.length + ' and ' + theirs.log.length
    );
});

test('devices with different paths keep a real attempt over a longer preview', () => {
  const real = holding(after(2));
  const preview = holding({ ...after(7), preview: true });
  for (const [a, b] of [
    [real, preview],
    [preview, real],
  ]) {
    assert.deepEqual(merge(undefined, a, b).sessions, real.sessions);
  }
  const base = holding({ ...after(0), preview: true });
  for (const [a, b] of [
    [real, some({})],
    [some({}), real],
  ]) {
    assert.deepEqual(
      merge(base, a, b).sessions,
      real.sessions,
      'finishing a preview on another device'
    );
  }
});

test('a lesson that was finished on the other device closes here', () => {
  const base = holding(after(2));
  const done = some({ completed: [lesson.id] });
  for (const p of [merge(base, holding(after(4)), done), merge(base, done, holding(after(4)))]) {
    assert.deepEqual(p.sessions, {});
    assert.deepEqual(p.completed, [lesson.id]);
    assert.equal(p.last, undefined);
  }
});

test('a newly credited lesson closes attempts from an older path, but keeps later reviews', () => {
  const base = holding({ ...after(0), preview: true });
  const done = some({ completed: [lesson.id] });
  for (const old of [holding(after(2)), holding({ ...after(7), preview: true })]) {
    for (const [a, b] of [
      [old, done],
      [done, old],
    ]) {
      for (const common of [undefined, base]) {
        const joined = merge(common, a, b);
        assert.deepEqual(joined.completed, done.completed);
        assert.deepEqual(joined.sessions, {});
        assert.equal(joined.last, undefined);
      }
    }
  }
  const review = holding(after(2), { completed: [lesson.id] });
  assert.deepEqual(merge(done, review, done).sessions, review.sessions);
});

test('practice that has been begun anew stays, although the one before it was finished elsewhere', () => {
  const words = (id: string, n: number) => {
    const s = after(n, {
      ...other,
      id: 'words',
      tasks: other.tasks.map((t) => ({ ...t, id: id + t.id })),
    });
    return s;
  };
  const base = holding(words('old', 3));
  const p = merge(base, holding(words('new', 1)), some({ completed: ['a'] }));
  assert.equal(p.sessions.words.log[0].id, 'new' + other.tasks[0].id);
  assert.equal(p.last, 'words');
});

test('something a later version keeps is not thrown away', () => {
  const base = some({});
  const later = { ...base, streak: 4 } as Profile;
  assert.deepEqual(merge(base, some({ completed: ['a'] }), later), { ...later, completed: ['a'] });
});
