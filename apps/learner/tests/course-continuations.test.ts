import assert from 'node:assert/strict';
import test from 'node:test';
import { local, type Label, type Lesson } from '../src/concert/schema.ts';
import { glossParts } from '../src/concert/words.ts';
import { about } from '../src/course/author.ts';
import { addressed } from '../src/course/check.ts';
import { aims, continuation } from '../src/course/continuations.ts';
import { topic01 } from '../src/course/topic-01/index.ts';
import { topic02 } from '../src/course/topic-02/index.ts';
import { compose } from '../src/course/variety.ts';

const units = [topic01, topic02].flatMap((t) => t.units);
const ordinary = units.flatMap((u) => u.lessons).filter((l) => l.debut);

test('one optional task per ordinary lesson, even after the player has selected a round', () => {
  const ids = new Set<string>();
  const titles = new Set<string>();
  assert.equal(ordinary.length, 30);
  assert.deepEqual(Object.keys(aims).sort(), ordinary.map((l) => l.id).sort());
  for (const l of ordinary) {
    const played = compose(l, { completed: [] });
    assert.equal(played.debut, undefined);
    const extra = continuation(played);
    assert(extra, l.id);
    assert.deepEqual(extra, continuation(l));
    assert.equal(extra.id, 'after-' + l.id);
    assert.equal(extra.tasks.length, 1);
    assert.equal(extra.tasks[0].id, extra.id + '.01');
    assert.equal(extra.tasks[0].part, 'own');
    assert.equal(continuation(extra), undefined);
    ids.add(extra.tasks[0].id);
    titles.add(local(extra.title, 'ru'));
  }
  assert.equal(ids.size, ordinary.length);
  assert.equal(titles.size, ordinary.length);
});

test('stories, radio, reviews, calls, unit extras and unknown IDs have no ordinary follow-up', () => {
  for (const u of units) {
    for (const l of [...u.lessons.filter((l) => !l.debut), u.call, u.extra]) {
      if (l) assert.equal(continuation(l), undefined, l.id);
    }
  }
  for (const id of ['t99u1l1', 'constructor', '__proto__'])
    assert.equal(continuation({ ...ordinary[0], id }), undefined);
});

function bilingual(text: Label) {
  assert.equal(typeof text, 'object');
  for (const lang of ['ru', 'en'] as const) assert.ok(local(text, lang).trim());
  assert.match(local(text, 'ru'), /[а-яё]/i);
  assert.doesNotMatch(local(text, 'ru'), addressed);
  assert.doesNotMatch(local(text, 'en'), /[а-яё]/i);
}

test('messages on lessons one and three lead to a new spoken turn at the end of each unit', () => {
  for (const lesson of ordinary) {
    const extra = continuation(lesson)!;
    const [task] = extra.tasks;
    const oral = lesson.id.endsWith('l6');
    assert.equal(extra.kind, oral ? 'speaking' : 'writing');
    assert.equal(task.kind, oral ? 'respond' : 'write');
    if (oral) {
      assert.equal(task.lines?.length, 1);
      assert.equal(task.lines?.[0][0], extra.actor);
      assert.ok(task.lines?.[0][1].trim());
      assert.doesNotMatch(task.lines![0][1], /[а-яё]/i);
    } else assert.equal(task.lines, undefined);
    for (const text of [extra.title, extra.goal, task.prompt, task.hint, task.why]) bilingual(text);
    assert('sample' in task);
    assert.ok(task.goal.trim() && task.sample.trim());
    assert.doesNotMatch(task.sample + task.goal, /[а-яё]/i);
    assert.notEqual(task.sample, sampleOf(lesson));
  }
});

test('every word the characters say in their new turns can be tapped for a translation', () => {
  const words = { ...topic01.words, ...topic02.words };
  for (const lesson of ordinary) {
    const extra = continuation(lesson)!;
    const [task] = extra.tasks;
    for (const [, line] of task.lines ?? []) {
      const parts = glossParts(line, extra, task, words);
      for (const p of parts) if (!p.key) assert.doesNotMatch(p.text, /\p{L}/u, extra.id);
      for (const [key, pair] of Object.entries(extra.glossary ?? {})) {
        assert.ok(
          parts.some((p) => p.key === key),
          key
        );
        bilingual(pair);
      }
    }
  }
});

function sampleOf(l: Lesson) {
  const finale = l.debut!.at(-1)!;
  assert('sample' in finale);
  return finale.sample;
}

test('the original and new Polish samples each demonstrate the expression they practise', () => {
  for (const u of units) {
    const find = about(u.expressions);
    for (const l of u.lessons.filter((l) => l.debut)) {
      const [t] = continuation(l)!.tasks;
      assert('sample' in t);
      const matches = (text: string) => find({ ...t, kind: 'type', answers: [text] });
      assert.ok(matches(sampleOf(l)).includes(aims[l.id]), l.id);
      assert.equal(t.about?.length, 1);
      assert.ok(matches(t.sample).includes(t.about![0]), t.id);
    }
  }
});
