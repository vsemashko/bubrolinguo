import test from 'node:test';
import assert from 'node:assert/strict';
import {
  formsIn,
  lookup,
  marked,
  problemsOf,
  type Entry,
  type Forms,
} from '../src/course/dictionary.ts';
import { forms as topicForms } from '../src/course/topic-01/forms.ts';
import { vocabulary } from '../src/course/topic-01/vocabulary.ts';
import type { Word } from '../src/course/vocabulary.ts';

const forms: Record<string, Forms> = {
  okienko: {
    kind: 'noun',
    gender: 'n',
    sg: ['okienko', 'okienka', 'okienku', 'okienko', 'okienkiem', 'okienku'],
    pl: ['okienka', 'okienek', 'okienkom', 'okienka', 'okienkami', 'okienkach'],
  },
  'dać radę': {
    kind: 'verb',
    aspect: 'perf',
    now: ['dam radę', 'dasz radę', 'da radę', 'damy radę', 'dacie radę', 'dadzą radę'],
    past: ['dał radę', 'dała radę', 'dało radę', 'dali radę', 'dały radę'],
    order: ['daj radę', 'dajmy radę', 'dajcie radę'],
  },
};
const word: Word = {
  pl: 'okienko',
  ru: 'окно в расписании',
  en: 'a free slot',
  example: 'W środę mam *okienko* między drugą a trzecią.',
  kind: 'noun',
};
const p = (pl: string) => ({ pl, ru: 'По-русски.', en: 'In English.' });
const entry = (): Entry => ({
  plain: p('Krótki wolny czas między dwoma zajęciami.'),
  uses: [
    p('mam *okienko* o drugiej'),
    p('nie mam dziś *okienka*'),
    p('kawa przed *okienkiem*'),
    p('pięć wolnych *okienek*'),
  ],
  examples: [
    p('Lekarz ma *okienko* dopiero po południu.'),
    p('Zadzwoń, jak będziesz mieć *okienko* w pracy.'),
    p('Nasze plany zmieściły się w dwóch *okienkach* między lekcjami.'),
  ],
  together: [p('mieć *okienko* w grafiku')],
  careful: { ru: 'Настоящее окно – okno.', en: 'A real window is okno.' },
});
const check = (change: (e: Entry) => void) => {
  const e = entry();
  change(e);
  return problemsOf([word], { okienko: e }, forms);
};
function one(change: (e: Entry) => void, about: RegExp) {
  const found = check(change);
  assert.equal(found.length, 1, JSON.stringify(found));
  assert.match(found[0], /^okienko: /);
  assert.match(found[0], about);
}

test('a complete page has no problems', () => {
  assert.deepEqual(
    check(() => {}),
    []
  );
});

test('every word has a page and every page a word', () => {
  assert.match(problemsOf([word], {}, forms).join(), /okienko: has no page/);
  assert.match(problemsOf([], { okienko: entry() }, forms).join(), /okienko: is not a word/);
});

test('phrases show real forms, several of them, one at a time', () => {
  one((e) => (e.uses[1].pl = 'nie mam dziś *okenka*'), /"okenka" is not a form/);
  one((e) => (e.uses[1].pl = 'nie mam dziś okienka'), /mark/);
  one((e) => (e.uses[2].pl = e.uses[3].pl = 'mam *okienko* jutro'), /different forms/);
  one((e) => e.uses.pop(), /four to six/);
});

test('nobody needs the plural of a word that hardly has one, such as patience', () => {
  const pl = 'cierpliwość';
  const [other, inst] = ['cierpliwości', 'cierpliwością'];
  const patience: Forms = {
    kind: 'noun',
    gender: 'f',
    sg: [pl, other, other, pl, inst, other],
    pl: [other, other, 'cierpliwościom', other, 'cierpliwościami', 'cierpliwościach'],
  };
  const all = (...marks: string[]) => marks.map((form) => p('to jest *' + form + '* od rana'));
  const page = (...uses: string[]): Entry => ({
    ...{ plain: entry().plain, uses: all(...uses), examples: all(pl, other, inst) },
  });
  const found = (e: Entry) =>
    problemsOf([{ ...word, pl, example: 'Mam *cierpliwość*.' }], { [pl]: e }, { [pl]: patience });
  assert.deepEqual(found(page(pl, other, inst, other)), []);
  assert.match(found(page(pl, other, pl, other)).join(), /at least 3 different forms/);
});

test('there are three examples of a readable length', () => {
  one((e) => e.examples.pop(), /three examples/);
  one((e) => (e.examples[0].pl = 'Mam *okienko*.'), /words/);
  one((e) => (e.examples[0].pl = word.example), /story/);
});

test('explanations are short, in three languages, and do not guess who reads them', () => {
  one((e) => (e.plain.ru = 'а '.repeat(120)), /short/);
  one((e) => (e.plain.en = ' '), /languages/);
  one((e) => (e.careful!.ru = 'Ты уже слышал это слово.'), /gender/);
  one((e) => (e.plain.pl = 'Это окно.'), /Polish/);
});

test('any form leads to its page', () => {
  const find = lookup([word, { ...word, pl: 'dać radę' }], forms);
  assert.equal(find('okienkiem'), 'okienko');
  assert.equal(find('Okienek'), 'okienko');
  assert.equal(find('dadzą radę'), 'dać radę');
  assert.equal(find('okno'), undefined);
  assert.deepEqual(formsIn(forms.okienko).slice(0, 2), ['okienko', 'okienka']);
  assert.deepEqual(marked('nie mam *okienka* dziś'), ['nie mam ', 'okienka', ' dziś']);
});

test('a word finds its own page before the page of its partner, with and without “się”', () => {
  const verb = (now: string, past: string, also: string[] = []): Forms => ({
    kind: 'verb',
    aspect: 'perf',
    now: [now],
    past: [past],
    order: [],
    also,
  });
  const find = lookup(
    [
      { ...word, pl: 'wyschnąć', pair: 'schnąć' },
      { ...word, pl: 'schnąć', pair: 'wyschnąć' },
      { ...word, pl: 'przydać się' },
    ],
    {
      wyschnąć: verb('wyschnie', 'wysechł'),
      schnąć: verb('schnie', 'schnął'),
      'przydać się': verb('przyda się', 'przydał się', ['przydałby się']),
    }
  );
  assert.equal(find('schnie'), 'schnąć');
  assert.equal(find('wysechł'), 'wyschnąć');
  assert.equal(find('przyda się'), 'przydać się');
  assert.equal(find('przydałby'), 'przydać się');
});

test('a tap on a basic form leads to its own word, though it is also a form of another one', () => {
  const temu = { ...word, pl: 'temu' };
  const ten = { ...word, pl: 'ten' };
  const find = lookup([ten, temu], {
    ten: { kind: 'adjective', forms: ['ten', 'ta', 'to', 'ci', 'te'], also: ['temu', 'tego'] },
  });
  assert.equal(find('temu'), 'temu');
  assert.equal(find('tego'), 'ten');
});

test('the forms of the first topic are the usual ones, and every one of them leads to its page', () => {
  const find = lookup(vocabulary.flat(), topicForms);
  for (const [form, page] of [
    ['założyłam', 'założyć'],
    ['przepuściłem', 'przepuścić'],
    ['żartowaliśmy', 'żartować'],
    ['zamkniętej', 'zamknięty'],
    ['najbliższym', 'najbliższy'],
    ['przydałoby', 'przydać się'],
  ])
    assert.equal(find(form), page, form);
  const mecz = topicForms.mecz;
  assert(mecz.kind === 'noun' && mecz.pl[1] === 'meczów', 'a colloquial ending is not the first');
  const wyschnąć = topicForms['wyschnąć'];
  assert(wyschnąć.kind === 'verb' && wyschnąć.past[0] === 'wysechł', 'a stem is not a word');
  for (const [name, f] of Object.entries(topicForms))
    if (f.kind === 'adjective' && /^nie/.test(name)) assert.equal(f.more, undefined, name);
});
