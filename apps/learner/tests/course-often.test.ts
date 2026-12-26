import test from 'node:test';
import assert from 'node:assert/strict';
import { album, hundredAt, search, themeOf, wordFinder } from '../src/course/album/collection.ts';
import { glimpse, scenes, signs, sizeOnStage } from '../src/course/themes/signs.ts';
import { often } from '../src/course/themes/often.ts';
import {
  books,
  hundreds,
  more,
  themeById,
  themes,
  themesWith,
  wordsOf,
} from '../src/course/themes/index.ts';
import { topic01 } from '../src/course/topic-01/index.ts';
import { topic02 } from '../src/course/topic-02/index.ts';
import { courseWords } from '../src/course/vocabulary.ts';
import { study } from '../src/course/study.ts';
import { lessonOf, moreAfter, wordsIn } from '../src/course/word-lesson.ts';
import { initial, type Profile } from '../src/concert/engine.ts';
import { local } from '../src/concert/schema.ts';
import { pictures } from '../../../assets/words/index.mjs';

const all = books([topic01, topic02]);
const words = courseWords(all);
const now = Date.UTC(2027, 0, 5, 12);
const shelf = (p: Profile) => album(all, p, now);
const p = initial('ru');

test('the 3000 most used words stand in thirty groups of a hundred, the most used first', () => {
  assert.equal(often.length, 3000);
  assert.equal(new Set(often).size, 3000);
  assert.equal(hundreds.length, 30);
  assert.deepEqual(
    hundreds.flatMap((t) => t.words),
    often
  );
  for (const t of hundreds) assert.equal(wordsOf(t, words).length, 100, t.id);
  assert.deepEqual(
    [0, 1, 29].map((i) => local(hundreds[i].title, 'ru')),
    ['Слова 1–100', 'Слова 101–200', 'Слова 2901–3000']
  );
  // Every learner of Polish would be surprised not to find them in the first group.
  for (const pl of ['być', 'mieć', 'nie', 'dobry', 'człowiek'])
    assert(hundreds[0].words.includes(pl), pl);
});

test('the cover of a group is the picture of one of its words, and no two are alike', () => {
  for (const { id, cover, words: own } of hundreds) assert(own.includes(cover), id);
  assert.equal(new Set(hundreds.map((t) => t.cover)).size, 30);
  const drawn = hundreds.filter((t) => Object.hasOwn(pictures, t.cover));
  assert(drawn.length >= 28, 'only ' + drawn.length + ' covers are alive');
});

test('a group is found by its name as a theme is, but is not one of the themes', () => {
  assert.equal(themeById('health')?.id, 'health');
  assert.equal(themeById('often-07'), hundreds[6]);
  assert.equal(themeById('nothing'), undefined);
  assert(!themes.some((t) => t.id.startsWith('often')));
});

test('a word stands in every theme it fits, and knows all of them', () => {
  const ids = (pl: string) => themesWith(pl).map((t) => t.id);
  const many = words.filter((w) => themes.filter((t) => t.words.includes(w.pl)).length > 1);
  assert(many.length > 1500, 'only ' + many.length + ' words are in several themes');
  for (const pl of ['szpital', 'zlew', 'być', 'lekarz'])
    assert.deepEqual(
      ids(pl),
      [...themes, ...hundreds].filter((t) => t.words.includes(pl)).map((t) => t.id),
      pl
    );
  assert(ids('szpital').length > 2);
  assert.deepEqual(themesWith('no such word'), []);
});

test('the pages come part by part, and not all at once', async () => {
  const [first, second] = more.units;
  const pages = await more.later!(first.id);
  assert.deepEqual(Object.keys(pages).sort(), first.vocabulary!.map((w) => w.pl).sort());
  assert(!Object.hasOwn(pages, second.vocabulary![0].pl));
});

test('a lesson about a group begins with its most used words, and goes on with the group', () => {
  const group = hundreds[4];
  const lesson = lessonOf(all, p, now, group);
  assert.equal(lesson.id, 'words.often-05');
  assert.deepEqual(
    wordsIn(lesson, words)
      .map((w) => w.pl)
      .sort(),
    group.words.slice(0, 10).sort()
  );
  assert.equal(moreAfter(all, p, now, lesson.id)?.id, lesson.id);
});

test('the row of groups opens where the learner is', () => {
  assert.equal(hundredAt(shelf(p)), 0);
  const two = hundreds.slice(0, 2).flatMap((t) => wordsOf(t, words));
  assert.equal(hundredAt(shelf(study(p, two.slice(0, 199), true))), 1);
  assert.equal(hundredAt(shelf(study(p, two, true))), 2);
  assert.equal(hundredAt(shelf(study(p, wordsOf(hundreds[7], words), true))), 0);
  assert.equal(themeOf(hundreds[1], shelf(study(p, two, true))).studied, 100);
});

test('a form that two words share leads to the one that is used more', () => {
  const find = wordFinder(all);
  assert.equal(find('mam'), 'mieć');
  assert.equal(find('jest'), 'być');
});

test('of two words that fit a search equally well the more used one comes first', () => {
  const found = search(shelf(p), more.forms!)('szk').map((w) => w.pl);
  assert(found.length > 3);
  const place = (pl: string) => (often.includes(pl) ? often.indexOf(pl) : often.length);
  const begun = found.filter((pl) => pl.startsWith('szk'));
  assert.deepEqual(
    begun,
    [...begun].sort((a, b) => place(a) - place(b))
  );
});

test('a hint does not give away a short word', () => {
  for (const { pl, tasks } of words) {
    const letters = pl.replace(/ .*/, '');
    if (letters.length > 3) continue;
    for (const t of [tasks.card, tasks.pick])
      assert(!local(t.hint!, 'ru').includes('„' + letters), pl + ': ' + local(t.hint!, 'ru'));
  }
});

test('a word that no sign can show is seen among its neighbours', () => {
  const seen = (example: string) => glimpse(example).join('|');
  assert.equal(seen('Klucze są *w* lodówce, obok telefonu.'), 'Klucze są |w| lodówce');
  assert.equal(
    seen('Budzik mówi, *że* jest siódma, a łóżko nie.'),
    'Budzik mówi, |że| jest siódma'
  );
  assert.equal(seen('To nie moje. *Naprawdę!*'), '|Naprawdę!|');
  assert.equal(seen('Pies szczeka. *Zawsze* tak robi, kiedy pada.'), '|Zawsze| tak robi');
  assert.equal(seen('– *Kto* tam?'), '|Kto| tam?');
  assert.equal(seen('Rośnie *dzika* mięta i szczaw.'), 'Rośnie |dzika| mięta');
  assert.equal(
    seen('Najgłośniejszy odkurzacz *właśnie* przestraszył wszystkich sąsiadów.'),
    'odkurzacz |właśnie| przestraszył'
  );
  for (const { pl } of more.units.flatMap((u) => u.vocabulary!)) {
    if (Object.hasOwn(signs, pl)) continue;
    const [before, word, after] = scenes[pl];
    assert(word, pl);
    assert(
      (before + word + after).length <= 32 || !(before + after),
      pl + ': ' + scenes[pl].join('')
    );
  }
});

test('a phrase says enough itself: it stands alone, and all of it fits on the stage', () => {
  assert.deepEqual(scenes['trzymać kciuki'], ['', 'trzymać kciuki', '']);
  assert.deepEqual(scenes['do trzech razy sztuka'], ['', 'do trzech razy sztuka', '']);
  assert(scenes['na oko'].join('').length > 'na oko'.length, 'a short one needs its neighbours');
  assert.equal(sizeOnStage('kot'), 19);
  for (const text of Object.values(scenes).map(([, word]) => word)) {
    const size = sizeOnStage(text);
    // In hundredths of the height. The stage is a third wider than high, and has a margin. Narrow
    // letters break the lines elsewhere than wide ones.
    for (const letter of [0.6, 0.52]) {
      const inLine = Math.floor(112 / (size * letter));
      const lines = [''];
      for (const word of text.split(' ')) {
        const longer = (lines.at(-1) + ' ' + word).trim();
        if (longer.length <= inLine || !lines.at(-1)) lines[lines.length - 1] = longer;
        else lines.push(word);
      }
      const [high, seen] = [lines.length * size * 1.2, text + ': ' + lines.join(' / ')];
      assert(Math.max(...lines.map((l) => l.length)) <= inLine, seen + ' is too wide');
      assert(high <= 78, seen + ' is too high');
      // The button that adds the word hangs in the corner.
      const free = lines.length < 3 || high <= 40 || lines[0].length * size <= 130;
      assert(free, seen + ' runs under the button');
    }
  }
});
