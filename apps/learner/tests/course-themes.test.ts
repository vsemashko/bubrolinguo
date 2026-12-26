import test from 'node:test';
import assert from 'node:assert/strict';
import { problemsOf } from '../src/course/dictionary.ts';
import { path } from '../src/course/course.ts';
import { signs } from '../src/course/themes/signs.ts';
import { glyphs } from '../src/ui/signs/glyphs.ts';
import {
  books,
  hundreds,
  more,
  sections,
  themes,
  themesIn,
  wordsOf,
} from '../src/course/themes/index.ts';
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

/** Little words end in the same letters as an adjective, but nothing changes in them. */
const fixed = new Set(
  (
    'żeby gdyby dopóki pomiędzy tędy i czy jeśli by kiedy gdy nigdy przy dzięki aby wtedy ani ' +
    'jeżeli między jakby niby póki powoli okay oby choćby czyżby ni'
  ).split(' ')
);

test('a word that no unit teaches is in a theme or among the most used, and has a page', async () => {
  const extra = more.units.flatMap((u) => u.vocabulary!);
  assert(extra.length >= 3400);
  assert.equal(new Set(extra.map((w) => w.pl)).size, extra.length, 'a word is in two parts');
  const course = [topic01, topic02].flatMap((t) => t.units).flatMap((u) => u.vocabulary!);
  for (const { pl } of extra) {
    assert(!course.some((w) => w.pl === pl), pl + ' is taught in a unit');
    assert(
      [...themes, ...hundreds].some((t) => t.words.includes(pl)),
      pl + ' is in no theme'
    );
    assert(!Object.hasOwn(pictures, pl), pl);
  }
  const pages = await Promise.all(more.units.map((u) => more.later!(u.id)));
  assert.deepEqual(problemsOf(extra, Object.assign({}, ...pages), more.forms!), []);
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
  const strange = Object.keys(signs).filter((pl) => !extra.includes(pl));
  assert.deepEqual(strange, []);
  // The words of the themes all have one. The most used ones have it when it says the word.
  const bare = more.units
    .filter((u) => !u.id.startsWith('often'))
    .flatMap((u) => u.vocabulary!)
    .filter((w) => !Object.hasOwn(signs, w.pl));
  assert.deepEqual(bare, []);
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
    const theme = [...themes, ...hundreds].find((t) => t.id === id)!;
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
