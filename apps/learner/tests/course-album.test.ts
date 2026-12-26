import test from 'node:test';
import assert from 'node:assert/strict';
import {
  album,
  batchOf,
  comesBack,
  counted,
  doubles,
  firstOf,
  neighbours,
  nextUp,
  origin,
  search,
  shelves,
  tellers,
  themeOf,
  wordFinder,
  type Stage,
} from '../src/course/album/collection.ts';
import { bringPages, pageOf } from '../src/course/album/pages.ts';
import { path } from '../src/course/course.ts';
import { topic01 } from '../src/course/topic-01/index.ts';
import { topic02 } from '../src/course/topic-02/index.ts';
import { initial, type Profile } from '../src/concert/engine.ts';
import { dayOf } from '../src/concert/memory.ts';
import { local } from '../src/concert/schema.ts';
import { study } from '../src/course/study.ts';
import { books, more, themes } from '../src/course/themes/index.ts';
import { wordCounts } from '../src/course/vocabulary.ts';
import { wordLesson } from '../src/course/word-lesson.ts';

const topics = [topic01];
const all = path(topics);
const now = Date.UTC(2027, 0, 5, 12);
const today = dayOf(now);
/** The first lessons are done. */
const after = (n: number, more: Partial<Profile> = {}): Profile => ({
  ...initial('ru'),
  completed: all.slice(0, n).map((l) => l.id),
  ...more,
});
const units = (p: Profile) => album(topics, p, now);
const words = (p: Profile) => units(p).flatMap((u) => u.words);
const one = (p: Profile, pl: string) => words(p).find((w) => w.pl === pl)!;
const memory = {
  'mieć okienko': { step: 0, due: today },
  'dać radę': { step: 2, due: today + 5 },
};

test('dictionary units use the road order while theme-only shelves stay unnumbered', () => {
  const list = album(books([topic01, topic02]), after(0), now);
  assert.deepEqual(
    list.slice(0, 10).map(({ unit, n }) => [n, unit.id]),
    [
      [1, 't01u1'],
      [2, 't01u2'],
      [3, 't02u1'],
      [4, 't02u2'],
      [5, 't01u3'],
      [6, 't02u3'],
      [7, 't01u4'],
      [8, 't02u4'],
      [9, 't01u5'],
      [10, 't02u5'],
    ]
  );
  assert(list.length > 10);
  assert(list.slice(10).every((u) => u.n === undefined));
});

test('every word of the course is in the album, and the lessons ahead are asleep', () => {
  const none = units(after(0));
  assert.equal(none.length, topic01.units.length);
  assert(none.every((u) => u.words.every((w) => w.stage === 'asleep')));
  const some = units(after(6, { memory }));
  assert.deepEqual(
    some.map((u) => u.words.some((w) => w.stage === 'asleep')),
    [false, true, true, true, true]
  );
  assert.equal(one(after(1, { memory }), 'okienko').stage, 'due');
  assert.equal(one(after(1, { memory }), 'dać radę').stage, 'known');
  assert.equal(one(after(1, { memory }), 'zajęty').stage, 'fresh');
  assert.equal(one(after(1, { memory }), 'próba').stage, 'asleep');
  assert.equal(one(after(1, { memory }), 'dać radę').level, 3);
});

test('a word of a later unit wakes up when it has been practised', () => {
  const p = after(1, { memory: { pączek: { step: 0, due: today + 1 } } });
  assert.equal(one(p, 'pączek').stage, 'known');
  assert.equal(one(p, 'kolejka').stage, 'asleep');
});

test('the album and the practice count the same words', () => {
  const early = { pączek: { step: 0, due: today }, urlop: { step: 1, due: today + 4 } };
  const p = after(1, { memory: { ...memory, ...early } });
  const count = (stage: string) => words(p).filter((w) => w.stage === stage).length;
  const { due, fresh } = wordCounts(topics, p, now);
  assert.equal(due, 2, 'a word that was practised before its unit comes back too');
  assert.equal(count('due'), due);
  assert.equal(count('fresh'), fresh);
});

test('the filters split the words that are awake, and leave out empty units', () => {
  const p = after(7, { memory });
  const count = (filter: Parameters<typeof shelves>[1]) =>
    shelves(units(p), filter).reduce((n, u) => n + u.words.length, 0);
  const asleep = words(p).filter((w) => w.stage === 'asleep').length;
  assert.equal(count('all'), words(p).length);
  assert.equal(count('fresh') + count('due') + count('known') + asleep, words(p).length);
  assert.equal(count('due'), 1);
  assert.equal(shelves(units(p), 'due').length, 1);
  assert.deepEqual(shelves(units(after(0)), 'fresh'), []);
});

const found = search(units(after(30)), topic01.forms!);
const names = (query: string) => found(query).map((w) => w.pl);

test('search forgives missing Polish letters and capitals', () => {
  assert.equal(names('zajety')[0], 'zajęty');
  assert.equal(names('  PACZEK ')[0], 'pączek');
  assert.equal(names('slub')[0], 'ślub');
  assert.equal(names('dac rade')[0], 'dać radę');
});

test('search finds a word by any of its forms, and by the verb it goes with', () => {
  assert.deepEqual([found('okienka')[0].pl, found('okienka')[0].form], ['okienko', 'okienka']);
  assert.equal(found('okienko')[0].form, undefined);
  assert.equal(names('pączki')[0], 'pączek');
  assert.equal(names('strzygę')[0], 'strzyc');
  assert.deepEqual([found('zacznę')[0].pl, found('zacznę')[0].form], ['zaczynać', 'zacznę']);
  assert.equal(names('dadza rade')[0], 'dać radę');
});

test('search finds translations in both languages', () => {
  assert.equal(names('чемодан')[0], 'walizka');
  assert.equal(names('хвост').length, 0);
  assert.equal(names('пончик')[0], 'pączek');
  assert.equal(names('еще')[0], 'jeszcze');
  assert.equal(names('a queue')[0], 'kolejka');
  assert(names('wedding').includes('ślub'));
});

test('the best match comes first, and an empty search finds nothing', () => {
  assert.equal(names('plan')[0], 'plany');
  assert.equal(names('termin')[0], 'termin');
  assert(names('termin').includes('inny termin'));
  assert.deepEqual(names('  '), []);
  assert.deepEqual(names('zzz'), []);
  assert.equal(new Set(names('a')).size, names('a').length);
});

test('a word says in plain language when it comes back', () => {
  const say = (due: number, lang: 'ru' | 'en' = 'ru') => {
    const p = after(1, { memory: { 'mieć okienko': { step: 1, due: today + due } } });
    return local(comesBack(one(p, 'okienko'), p, now), lang);
  };
  assert.equal(say(0), 'Пора вспомнить');
  assert.equal(say(1), 'Вспомним завтра');
  assert.equal(say(3), 'Вспомним через 3\u00a0дня');
  assert.equal(say(7), 'Вспомним через неделю');
  assert.equal(say(16), 'Вспомним через 16\u00a0дней');
  assert.equal(say(21), 'Вспомним через 21\u00a0день');
  assert.equal(say(3, 'en'), 'Coming back in 3\u00a0days');
  assert.equal(local(comesBack(one(after(1), 'okienko'), after(1), now), 'ru'), 'Ещё не в памяти');
  assert.match(local(comesBack(one(after(1), 'pączek'), after(1), now), 'ru'), /в уроке/);
  const off = study(after(1), [one(after(1), 'okienko')], false);
  assert.match(local(comesBack(one(off, 'okienko'), off, now), 'ru'), /Снято/);
});

test('numbers and Russian nouns agree', () => {
  const say = (n: number) => counted(n, 'слово', 'слова', 'слов').replace('\u00a0', ' ');
  assert.deepEqual([1, 2, 5, 11, 12, 21, 104, 111].map(say), [
    ...['1 слово', '2 слова', '5 слов', '11 слов', '12 слов', '21 слово', '104 слова'],
    '111 слов',
  ]);
});

test('the arrows lead through the words of one unit', () => {
  const list = units(after(0));
  const [first, second] = list[1].words;
  const last = list[1].words.at(-1)!;
  assert.deepEqual(neighbours(list, first.pl), { n: 1, of: 19, next: second.pl });
  assert.equal(neighbours(list, last.pl).next, undefined);
  assert.equal(neighbours(list, last.pl).before, list[1].words.at(-2)!.pl);
});

test('the voice of an example fits its verbs, and nobody talks about himself by name', () => {
  const he = ['teodor', 'rudek', 'professor', 'dzejson'];
  const she = ['karolina', 'szarlotka', 'bociana'];
  const teller = (text: string, n: number) => tellers([text], n)[0];
  for (const n of [0, 1, 2, 3, 4, 5, 6, 7]) {
    assert(he.includes(teller('Utknąłem w korku.', n)));
    assert(she.includes(teller('Byłam na trzech urodzinach *naraz*!', n)));
    assert(she.includes(teller('Nie teraz, jestem *zajęta*!', n)));
    assert.notEqual(teller('Pan Rudek wybrał rudą kanapę.', n), 'rudek');
    assert.notEqual(teller('Karolinie to nie *pasuje*.', n), 'karolina');
  }
  assert(new Set([0, 1, 2, 3].map((n) => teller('Pada.', n))).size > 2);
});

test('the sentences of one page are said by different people', () => {
  for (const [name, { examples }] of Object.entries(topic01.pages!)) {
    const texts = ['Pada.', ...examples.map((p) => p.pl)];
    for (const n of [0, 3, 8]) assert.equal(new Set(tellers(texts, n)).size, 4, name);
    assert.equal(tellers(texts, 2, 'bociana')[0], 'bociana');
    assert(!tellers(texts, 2, 'bociana').slice(1).includes('bociana'));
  }
});

test('a sentence from a story knows who has said it, and where', () => {
  const at = (pl: string) => origin(one(after(0), pl));
  const termin = at('termin')!;
  assert.equal(termin.actor, 'karolina');
  assert.equal(termin.lesson.kind, 'story');
  assert.equal(at('gorączka'), undefined);
  for (const w of words(after(0))) {
    const found = origin(w);
    if (found) assert(['story', 'radio'].includes(found.lesson.kind), w.pl);
  }
});

test('any form in a lesson leads to its page', () => {
  const find = wordFinder(topics);
  assert.equal(find('okienkiem'), 'okienko');
  assert.equal(find('Zaczniesz'), 'zaczynać');
  assert.equal(find('kot'), undefined);
});

test('the pages of the themes come later, and until then a tap knows already that they exist', async () => {
  const all = books(topics);
  assert.equal(more.pages, undefined);
  assert.equal(wordFinder(all)('gipsem'), 'gips');
  assert(pageOf(all, 'okienko'));
  assert.equal(pageOf(all, 'gips'), undefined);
  await bringPages(all, 'gips');
  assert.match(pageOf(all, 'gips')!.plain.pl, /\p{L}/u);
  assert.equal(pageOf(all, 'toString'), undefined);
  assert.equal(pageOf(all, 'być'), undefined, 'the other parts are not needed yet');
  await bringPages(all, 'no such word');
});

test('pages that did not come are asked for again', async () => {
  const asked: string[] = [];
  const topic = {
    ...more,
    units: more.units.map((u) => ({ ...u })),
    later: async (part: string) => {
      asked.push(part);
      if (asked.length === 1) throw Error('offline');
      return { gips: more.units[0] } as never;
    },
  };
  await assert.rejects(bringPages([topic], 'gips'));
  await bringPages([topic], 'gips');
  await bringPages([topic], 'gips');
  const part = more.units.find((u) => u.vocabulary!.some((w) => w.pl === 'gips'))!.id;
  assert.deepEqual(asked, [part, part]);
  assert(pageOf([topic], 'gips'));
});

test('a grid has no holes, because some words take two places', () => {
  for (const columns of [2, 3, 4])
    for (let n = 1; n <= 40; n++) {
      const places = doubles(n, columns);
      assert.equal(places.length, n);
      let [column, holes] = [0, 0];
      for (const two of places) {
        const width = two ? 2 : 1;
        if (column + width > columns) holes += columns - column;
        column = column + width > columns ? width : (column + width) % columns;
      }
      if (column) holes += columns - column;
      const alone = n === 1 ? columns - 2 : 0;
      assert.equal(holes, alone, `${n} words in ${columns} columns`);
      assert(places.filter(Boolean).length < columns);
    }
});

test('the hand holds the ten words of the next lesson, and says what is new', () => {
  const p = after(6, { memory });
  const list = units(p);
  const hand = batchOf(wordLesson(topics, p, now), list);
  assert.equal(hand.length, 10);
  assert.deepEqual([hand[0].pl, hand[0].stage], ['okienko', 'due']);
  assert(hand.slice(1).every((w) => w.stage === 'fresh'));
});

test('a lesson of two words has them in the hand too', () => {
  const p = study(after(0), [one(after(0), 'mecz'), one(after(0), 'ślub')], true);
  const hand = batchOf(wordLesson(topics, p, now), units(p));
  assert.deepEqual(hand.map((w) => w.pl).sort(), ['mecz', 'ślub']);
});

const every = books([topic01, topic02]);
const shelf = (p: Profile) => album(every, p, now);

test('words that only a theme has are at the end of the album, once somebody has added them', () => {
  const all = shelf(after(0)).flatMap((u) => u.words);
  assert(all.some((w) => w.pl === 'recepta' && w.stage === 'asleep'));
  assert(!shelves(shelf(after(0)), 'all').some((u) => u.words.some((w) => w.pl === 'recepta')));
  const p = study(after(0), [all.find((w) => w.pl === 'recepta')!], true);
  const last = shelves(shelf(p), 'all').at(-1)!;
  assert.deepEqual([last.n, last.words.map((w) => w.pl)], [undefined, ['recepta']]);
  assert.equal(shelves(shelf(p), 'fresh').length, 1);
  const found = search(shelf(after(0)), more.forms!)('рецепт').map((w) => w.pl);
  assert(found.includes('recepta'), 'a search finds all');
});

test('hundreds of added words do not bury the album: a part shows only a few until asked', () => {
  const words = shelf(after(0)).flatMap((u) => u.words);
  const p = study(
    after(0),
    words.filter((w) => !w.lesson),
    true
  );
  const list = shelves(shelf(p), 'all');
  const part = list.at(-1)!;
  assert(part.words.length > 50);
  assert.deepEqual(firstOf(part, 4, []), part.words.slice(0, 4));
  assert.equal(firstOf(part, 4, [part.unit.id]), part.words);
  // The units of the path are never cut, and nobody is asked to open one last word.
  assert.equal(firstOf(list[0], 4, []), list[0].words);
  const small = { ...part, words: part.words.slice(0, 6) };
  assert.equal(firstOf(small, 4, []), small.words);
});

test('a theme says how many of its words are learned', () => {
  const health = themes.find((t) => t.id === 'health')!;
  const none = themeOf(health, shelf(after(0)));
  assert.deepEqual([none.words.length, none.studied, none.known], [health.words.length, 0, 0]);
  const p = study(
    after(0, { memory: { gorączka: { step: 0, due: today + 1 } } }),
    none.words.slice(0, 4),
    true
  );
  const some = themeOf(health, shelf(p));
  assert.deepEqual([some.studied, some.known], [4, 1]);
  assert.deepEqual(
    some.words.map((w) => w.pl),
    health.words
  );
});

test('from the page of a theme the arrows lead through the theme', () => {
  const list = shelf(after(0));
  const { words: own } = themes.find((t) => t.id === 'health')!;
  assert.deepEqual(neighbours(list, own[1], own), {
    n: 2,
    of: own.length,
    before: own[0],
    next: own[2],
  });
});

test('the key of the album says what the next words need', () => {
  const p = after(1, { memory });
  const say = (stages: Stage[]) => {
    const { title, note, action } = nextUp(stages.map((stage) => ({ ...one(p, 'termin'), stage })));
    return [title, note, action].map(
      (label) => label && local(label, 'ru').replace(/\u00a0/g, ' ')
    );
  };
  assert.deepEqual(say(['due', 'fresh', 'fresh']), [
    '1 слово вот-\u2060вот забудется',
    'И ещё 2 новых на закуску.',
    'Вспомнить 1 слово',
  ]);
  assert.deepEqual(say(['due', 'due']), [
    '2 слова вот-\u2060вот забудутся',
    undefined,
    'Вспомнить 2 слова',
  ]);
  assert.equal(say(['fresh', 'fresh', 'fresh', 'fresh', 'fresh'])[2], 'Учить 5 новых слов');
  assert.equal(say(['fresh', 'known', 'known'])[2], 'Учить 1 новое слово');
  assert.equal(say(['known', 'known', 'known'])[2], 'Освежить 3 слова');
  assert.deepEqual(say(['asleep', 'asleep']), [
    'Все слова ещё спят',
    'Их разбудит первый урок. Или начни с темы ниже.',
    'К первому уроку',
  ]);
});

test('before the first lesson one sees the words that wake up first', () => {
  const p = after(0);
  const list = units(p);
  const first = batchOf(wordLesson(topics, p, now), list);
  assert.equal(first.length, 5);
  assert(first.every((w, i) => w === list[0].words[i] && w.stage === 'asleep'));
});
