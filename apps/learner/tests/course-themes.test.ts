import test from 'node:test';
import assert from 'node:assert/strict';
import { problemsOf } from '../src/course/dictionary.ts';
import { path } from '../src/course/course.ts';
import { signs } from '../src/course/themes/signs.ts';
import { glyphs } from '../src/ui/signs/glyphs.ts';
import { books, more, sections, themes, themesIn, wordsOf } from '../src/course/themes/index.ts';
import { topic01 } from '../src/course/topic-01/index.ts';
import { topic02 } from '../src/course/topic-02/index.ts';
import { courseWords, knownWords } from '../src/course/vocabulary.ts';
import { study } from '../src/course/study.ts';
import { initial } from '../src/concert/engine.ts';
import { local } from '../src/concert/schema.ts';
import { pictures } from '../../../assets/words/index.mjs';

const all = books([topic01, topic02]);
const words = courseWords(all);
const names = words.map((w) => w.pl);

test('a theme has at least ten words, each of them once, and all of them exist', () => {
  assert(themes.length >= 40);
  for (const { id, words: own } of themes) {
    assert(own.length >= 10, id + ' has only ' + own.length);
    assert.equal(new Set(own).size, own.length, id);
    assert.deepEqual(
      own.filter((w) => !names.includes(w)),
      [],
      id
    );
  }
  const ids = themes.map((t) => t.id);
  assert.equal(new Set(ids).size, ids.length);
  for (const id of ['health', 'travel', 'food', 'money', 'city', 'tech', 'family', 'feelings'])
    assert(ids.includes(id), id);
});

test('a section has several themes, and every theme stands in one', () => {
  for (const { id } of sections) assert(themesIn(id).length >= 5, id);
  assert.deepEqual(
    sections.flatMap(({ id }) => themesIn(id)),
    themes
  );
  assert.equal(themesIn(), themes);
});

test('the cover of a theme is the living picture of one of its words, and no two are alike', () => {
  for (const t of themes) {
    assert(t.words.includes(t.cover) && Object.hasOwn(pictures, t.cover), t.id);
    assert(local(t.title, 'ru') && local(t.title, 'en'));
  }
  assert.equal(new Set(themes.map((t) => t.cover)).size, themes.length);
});

const fixed = new Set(['żeby', 'gdyby', 'dopóki', 'pomiędzy', 'tędy']);

test('a word that no unit teaches is in a theme, has a page, a sign and no picture yet', async () => {
  const extra = more.units.flatMap((u) => u.vocabulary!);
  assert(extra.length >= 1200);
  assert.equal(new Set(extra.map((w) => w.pl)).size, extra.length, 'a word is in two parts');
  const course = [topic01, topic02].flatMap((t) => t.units).flatMap((u) => u.vocabulary!);
  for (const { pl } of extra) {
    assert(!course.some((w) => w.pl === pl), pl + ' is taught in a unit');
    assert(
      themes.some((t) => t.words.includes(pl)),
      pl + ' is in no theme'
    );
    assert(Object.hasOwn(signs, pl), pl + ' has no sign');
    assert(!Object.hasOwn(pictures, pl), pl);
  }
  assert.deepEqual(problemsOf(extra, await more.later!(), more.forms!), []);
  for (const w of extra) {
    // An adjective ends in -y or -i. Nothing changes in the other little words.
    const changes = w.kind !== 'other' || (/[yi]$/.test(w.pl) && !fixed.has(w.pl));
    if (!w.pl.includes(' ') && changes) assert(more.forms![w.pl], w.pl + ' has no forms');
    if (w.pair) assert(more.forms![w.pair], w.pair + ' has no forms');
    assert.equal(w.example.split('*').length, 3, w.pl);
  }
});

test('every sign stands for one word only, so that nobody takes one for another', () => {
  const extra = more.units.flatMap((u) => u.vocabulary!).map((w) => w.pl);
  assert.deepEqual(Object.keys(signs).sort(), [...extra].sort());
  const all = Object.values(signs);
  assert.deepEqual(
    all.filter((sign, i) => all.indexOf(sign) !== i),
    []
  );
});

test('our own font has the signs of the themes and nothing else', () => {
  // A name with a colon is from there, the others are Ionicons.
  const used = Object.values(signs).filter((sign) => sign.includes(':'));
  assert.deepEqual(Object.keys(glyphs).sort(), [...used].sort());
});

test('every list of new words belongs to the theme it is named after', () => {
  for (const { id, title, vocabulary } of more.units) {
    const theme = themes.find((t) => t.id === id)!;
    assert(theme && title === theme.title, id);
    for (const { pl } of vocabulary!) assert(theme.words.includes(pl), pl + ' is not in ' + id);
  }
});

test('the words of the themes are no part of the path', () => {
  assert.equal(path(all).length, path([topic01, topic02]).length);
  assert(words.filter((w) => !w.lesson).length === more.units.flatMap((u) => u.vocabulary!).length);
});

test('a whole theme is added at once, with the words of units ahead', () => {
  const health = themes.find((t) => t.id === 'health')!;
  const p = study(initial('ru'), wordsOf(health, words), true);
  assert.deepEqual(
    knownWords(all, p)
      .map((w) => w.pl)
      .sort(),
    [...health.words].sort()
  );
});
