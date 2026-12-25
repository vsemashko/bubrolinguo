import test from 'node:test';
import assert from 'node:assert/strict';
import { path } from '../src/course/course.ts';
import { metIn } from '../src/course/met.ts';
import { added, isStudied, study } from '../src/course/study.ts';
import { courseWords, knownWords } from '../src/course/vocabulary.ts';
import { topic01 } from '../src/course/topic-01/index.ts';
import { topic02 } from '../src/course/topic-02/index.ts';
import { initial, restore, type Profile } from '../src/concert/engine.ts';
import { dayOf, remember } from '../src/concert/memory.ts';

const topics = [topic01, topic02];
const all = path(topics);
const now = Date.UTC(2027, 0, 5, 12);
const after = (n: number, more: Partial<Profile> = {}): Profile => ({
  ...initial('ru'),
  completed: all.slice(0, n).map((l) => l.id),
  ...more,
});
const words = courseWords(topics);
const one = (pl: string) => words.find((w) => w.pl === pl)!;
const names = (p: Profile) => knownWords(topics, p).map((w) => w.pl);

test('a word is met in the first lesson of its unit that uses it, in any form', () => {
  const met = metIn(topic01.units[0], topic01.forms);
  assert.equal(met.okienko, 't01u1l1');
  assert.equal(met.próba, 't01u1l2', 'in the story');
  assert.equal(met.jedyny, 't01u1l4', '„jedyny fryzjer” on the radio');
  assert.equal(metIn(topic01.units[2], topic01.forms)['przesłyszeć się'], 't01u3l1');
});

test('a word that no lesson shows at the first time joins with the last lesson of the unit', () => {
  assert.equal(metIn(topic01.units[2], topic01.forms)['upewnić się'], 't01u3l6');
  for (const unit of topics.flatMap((t) => t.units)) {
    const forms = { ...topic01.forms, ...topic02.forms };
    const met = Object.values(metIn(unit, forms));
    assert.equal(met.length, unit.vocabulary!.length);
    const last = met.filter((id) => id === unit.lessons.at(-1)!.id);
    assert(last.length < met.length / 2, unit.id + ' brings too many words at its end');
  }
});

test('words join lesson by lesson, and a finished unit has brought all of its words', () => {
  assert.deepEqual(names(after(0)), []);
  const first = names(after(1));
  assert(first.includes('okienko') && !first.includes('próba') && !first.includes('budowa'));
  assert(names(after(2)).includes('próba'));
  assert(names(after(2)).length > first.length);
  assert.equal(names(after(6)).length, topic01.units[0].vocabulary!.length);
  assert.equal(names(after(60)).length, words.length);
});

test('a word that has been practised is learned before its lesson', () => {
  assert(names(after(1, { memory: { pączek: { step: 0, due: 1 } } })).includes('pączek'));
});

test('the learner adds a word of a unit ahead, and takes it off again', () => {
  const p = study(after(1), [one('kaucja')], true);
  assert.deepEqual(p.study, { kaucja: true });
  assert(isStudied(one('kaucja'), p) && names(p).includes('kaucja'));
  const back = study(p, [one('kaucja')], false);
  assert.deepEqual(back.study, {}, 'nothing is left of it');
  assert(!names(back).includes('kaucja'));
});

test('a word from a lesson can be taken off, and its memory waits', () => {
  const learned = remember(after(1), one('okienko').tasks.pick, 'correct', now);
  const p = study(learned, [one('okienko')], false);
  assert.deepEqual(p.study, { okienko: false });
  assert(!names(p).includes('okienko'));
  assert.deepEqual(p.memory, { 'mieć okienko': { step: 0, due: dayOf(now) + 1 } });
  const back = study(p, [one('okienko')], true);
  assert.deepEqual(back.study, {});
  assert(names(back).includes('okienko'));
});

test('what has been added is not what the lessons have brought', () => {
  const some = [one('okienko'), one('kaucja'), one('czynsz')];
  const p = study(after(1), some, true);
  assert.deepEqual(
    added(some, p).map((w) => w.pl),
    ['kaucja', 'czynsz']
  );
  // Taking them back works after the first practice too.
  const practised = remember(p, one('kaucja').tasks.pick, 'correct', now);
  const back = study(practised, added(some, practised), false);
  assert.deepEqual(
    some.map((w) => isStudied(w, back)),
    [true, false, false]
  );
});

test('progress from before the choice of words keeps working', () => {
  const old = restore(JSON.stringify(after(6)), 'ru');
  assert.equal(old.study, undefined);
  assert.equal(names(old).length, topic01.units[0].vocabulary!.length);
  const p = restore(JSON.stringify(study(old, [one('kaucja')], true)), 'ru');
  assert(names(p).includes('kaucja'), 'it is saved with the rest');
});
