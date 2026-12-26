import test from 'node:test';
import assert from 'node:assert/strict';
import { atlas, sums, guideOf, roadPage } from '../src/course/atlas.ts';
import { isOpen, nextLesson, path } from '../src/course/course.ts';
import { plan, SIX, UNITS } from '../src/course/plan.ts';
import { local, type Label } from '../src/concert/schema.ts';
import { addressed } from '../src/course/check.ts';
import { look } from '../src/course/road/road.ts';
import { topic01 } from '../src/course/topic-01/index.ts';
import { topic02 } from '../src/course/topic-02/index.ts';

const topics = [topic01, topic02];
const lessons = path(topics);
const p = { completed: lessons.slice(0, 7).map((l) => l.id), next: lessons[7].id };
const parts = atlas(topics, p, () => false);
const all = parts.flatMap((part) => part.topics);

test('the course has four parts of twenty topics, and every topic has five units of six lessons', () => {
  assert.equal(parts.length, 4);
  for (const part of parts) assert.equal(part.topics.length, 20);
  for (const { units, n } of all) {
    assert.equal(units.length, UNITS, 'topic ' + n);
    for (const { lessons } of units) assert.equal(lessons.length, SIX.length);
  }
  assert.deepEqual(
    parts[1].topics.map(({ n }) => n),
    Array.from({ length: 20 }, (_, i) => i + 1),
    'every part counts its topics from one'
  );
});

test('the topics that are ready come first and are the ones that were planned', () => {
  assert.deepEqual(
    all.filter((t) => t.ready).map(({ title }) => title),
    topics.map((t) => t.title)
  );
  topics.forEach((topic, i) => assert.deepEqual(plan[0].topics[i].title, topic.title));
  const [first] = all;
  assert.equal(first.units[0].unit, topic01.units[0]);
  assert.deepEqual(first.units[0].title, topic01.units[0].title);
  assert.deepEqual(
    first.units[0].lessons.map((l) => l.lesson),
    topic01.units[0].lessons
  );
  assert.equal(all[2].units[0].unit, undefined);
});

test('a lesson says whether it is done, comes next, is ready or is being built', () => {
  const states = all.flatMap((t) => t.units).flatMap((u) => u.lessons.map((l) => l.state));
  assert.deepEqual(states.slice(0, 9), [...Array(7).fill('done'), 'now', 'ahead']);
  assert.deepEqual(new Set(states.slice(60)), new Set(['planned']));
  assert.equal(states.length, 2400);
});

test('the outline groups units by topic but labels and opens them by their place on the road', () => {
  const completed = lessons.slice(0, 24).map((l) => l.id);
  const next = nextLesson(topics, completed)!;
  const [part] = atlas(topics, { completed, next: next.id }, (l) => isOpen(topics, completed, l));
  const [meetings, home] = part.topics;
  assert.deepEqual(
    meetings.units.map((u) => u.unit),
    topic01.units
  );
  assert.deepEqual(
    home.units.map((u) => u.unit),
    topic02.units
  );
  assert.deepEqual(
    meetings.units.map((u) => u.n),
    [1, 2, 5, 7, 9]
  );
  assert.deepEqual(
    home.units.map((u) => u.n),
    [3, 4, 6, 8, 10]
  );
  assert.equal(meetings.units[2].lessons[0].state, 'now');
  assert.equal(home.units[1].lessons[5].state, 'done');
  assert.equal(home.units[2].lessons[0].state, 'ahead');
  assert.equal(new Set(part.topics.flatMap((t) => t.units.map((u) => u.n))).size, 100);
});

test('a planned lesson looks like the one in its place that is ready', () => {
  for (const { lessons } of topics.flatMap((t) => t.units))
    for (const i of [1, 3, 4, 5]) assert.equal(lessons[i].kind, SIX[i].kind, lessons[i].id);
  // New grammar takes the first lesson of a unit.
  for (const { units } of all.slice(2, 20))
    for (const { fresh, lessons } of units)
      assert.equal(lessons[0].kind, fresh ? 'grammar' : 'words');
  for (const { kind } of SIX) assert(look(kind).sign);
});

test('the sums tell how large the course is and how much of it is ready', () => {
  const { whole, ready, done } = sums(parts);
  assert.deepEqual(
    { ...whole, tasks: undefined },
    { parts: 4, topics: 80, units: 400, lessons: 2400, tasks: undefined }
  );
  assert.deepEqual([ready.topics, ready.units, ready.lessons, done], [2, 10, 60, 7]);
  assert(whole.tasks > 20000 && whole.tasks < 22000, String(whole.tasks));
  assert(ready.tasks > 480 && ready.tasks < 560, String(ready.tasks));
});

test('the plan is written in both languages, with an example in Polish', () => {
  const polish = /^[^а-яё]*$/i;
  for (const part of plan) {
    const labels: Label[] = [part.title, part.level, part.doing];
    assert.match(local(part.level, 'ru'), /B[12]$/);
    assert.match(local(part.level, 'en'), /B[12]$/);
    for (const { title, about, example, units } of part.topics) {
      labels.push(title, ...(about ? [about] : []));
      assert(units ? units.length === UNITS : about && example, local(title, 'en'));
      if (example) assert.match(example, polish);
      for (const unit of units ?? []) {
        labels.push(unit.goal, unit.grammar);
        assert.match(unit.example, polish);
        assert.equal((local(unit.grammar, 'ru').match(/\*/g) ?? []).length % 2, 0);
      }
    }
    for (const label of labels) {
      assert(typeof label !== 'string' && label.ru.trim() && label.en.trim());
      assert.doesNotMatch(label.en, /[а-яё]/i);
      assert.doesNotMatch(label.ru, addressed);
    }
  }
});

test('the guide of a unit shows its expressions in a sentence, and its grammar', () => {
  for (const { units } of all.slice(0, 2))
    for (const it of units) {
      const { expressions, words } = guideOf(it);
      assert.equal(expressions.length, Object.keys(it.unit!.expressions).length, it.id);
      for (const e of expressions) assert(e.example.includes('*') && e.ru && e.en, e.name);
      assert(words.length >= 10, it.id);
      const twice = words.filter((w) => expressions.some((e) => e.pl === w.pl));
      assert.deepEqual(twice, [], 'a word that is shown above does not come back');
      assert(it.grammar && it.example);
    }
  assert.deepEqual(guideOf(all[5].units[0]), { expressions: [], words: [] });
});

test('the outline links every ready unit to its module and planned units stay in the guide', () => {
  for (const topic of all) {
    for (const unit of topic.units) {
      const page = roadPage(topics, lessons[7], unit.id);
      if (topic.ready) {
        assert.equal(page.unit, unit.unit);
        assert.equal(page.n, unit.n - 1);
        assert.equal(page.sections[page.n].unit, unit.unit);
      } else {
        assert.equal(page.unit, page.current);
        assert.equal(unit.unit, undefined);
      }
    }
  }
});
