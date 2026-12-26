import test from 'node:test';
import assert from 'node:assert/strict';
import { formsIn, problemsOf } from '../src/course/dictionary.ts';
import { path } from '../src/course/course.ts';
import { scenes, signs } from '../src/course/themes/signs.ts';
import { glyphs } from '../src/ui/signs/glyphs.ts';
import {
  books,
  hundreds,
  more,
  sections,
  themeById,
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
  assert(themes.length >= 54);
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

test('what holds words together has a section of its own', () => {
  const phrases = themesIn('phrases');
  for (const id of ['decisions', 'relations', 'essays', 'spoken', 'idioms-people', 'idioms-life'])
    assert(
      phrases.some((t) => t.id === id),
      id
    );
  const has = (pl: string, id: string) => assert(themeById(id)!.words.includes(pl), pl);
  has('podjąć decyzję', 'decisions');
  has('zadać pytanie', 'relations');
  has('moim zdaniem', 'essays');
  has('daj spokój', 'spoken');
  has('trzymać kciuki', 'idioms-life');
  has('lepiej późno niż wcale', 'proverbs');
  // Whoever taps „podjęła decyzję” finds the page.
  for (const [form, page] of [
    ['podjęła decyzję', 'podjąć decyzję'],
    ['zdaję sobie sprawę', 'zdać sobie sprawę'],
  ]) {
    const own = more.forms![page];
    const pair = words.find((w) => w.pl === page)!.pair!;
    assert(
      [own, more.forms![pair]].some((f) => formsIn(f).includes(form)),
      form
    );
  }
});

test('everyday expressions have a dialogue, a usage note and a playable example', async () => {
  const spoken = themesIn('phrases');
  for (const [id, sample] of [
    ['chat-replies', 'no raczej'],
    ['chat-plans', 'zaraz oddzwonię'],
    ['chat-flow', 'w sumie'],
    ['chat-support', 'nic się nie stało'],
    ['idioms-busy', 'mieć urwanie głowy'],
    ['idioms-mood', 'kamień spadł mi z serca'],
    ['idioms-talk', 'o wilku mowa'],
  ]) {
    const theme = spoken.find((t) => t.id === id)!;
    const entries = wordsOf(theme, words).filter((w) => w.unit.id === id);
    assert(entries.length >= 20 && entries.some((w) => w.pl === sample), id);
    const pages = await more.later!(id);
    for (const { pl, tasks } of entries) {
      assert(pl.includes(' ') && scenes[pl] && tasks.gap, pl);
      const { examples, careful } = pages[pl];
      assert(careful?.ru && careful.en, pl);
      assert(
        examples.some((e) => e.pl.includes(' – ')),
        pl
      );
      const { card, pick } = tasks;
      assert(card.kind === 'flash' && pick.kind === 'choice');
      // A perfectly good alternative reply must not be offered as a wrong answer.
      assert.deepEqual(
        pick.options.filter((o) => typeof o === 'string' && card.answers.includes(o)),
        [pl],
        pl
      );
    }
  }
});

test('every false friend says which word misleads', async () => {
  const pages = await more.later!('false-friends');
  for (const [pl, page] of Object.entries(pages)) assert(page.careful, pl);
});

test('things of every day are where one looks for them', () => {
  for (const [pl, id] of [
    ['widelec', 'home'],
    ['wiśnia', 'food'],
    ['apteka', 'health'],
    ['biletomat', 'city'],
    ['kurier', 'office'],
    ['nożyczki', 'study'],
    ['szwagier', 'family'],
  ])
    assert(themeById(id)!.words.includes(pl), pl + ' in ' + id);
});

test('In Poland combines new phrases and illustrated words with the vocabulary already learned', () => {
  const daily = themesIn('poland');
  const topics = new Map(daily.map((t) => [t.id, t.words]));
  for (const [id, pl] of [
    ['daily-office', 'urząd skarbowy'],
    ['daily-clinic', 'umówić się na wizytę'],
    ['daily-post', 'potwierdzenie odbioru'],
    ['daily-transit', 'bilet miesięczny'],
    ['daily-checkout', 'płatność zbliżeniowa'],
    ['daily-rent', 'umowa najmu'],
    ['daily-bank', 'wylogować się'],
  ]) {
    const list = topics.get(id)!;
    assert(list.includes(pl), id);
    const entries = more.units.find((u) => u.id === id)!.vocabulary!;
    assert(entries.length >= 20 && entries.length < list.length, id);
    assert(entries.filter((w) => w.pl.includes(' ')).length >= 15, id);
    for (const w of entries)
      assert(w.pl.includes(' ') ? scenes[w.pl] : Object.hasOwn(signs, w.pl), w.pl);
    assert(
      themes.some((t) => t.id !== id && t.words.includes(pl)),
      pl
    );
  }
});

test('tapping an inflected phrase can take you back to the full dictionary entry', () => {
  for (const [head, form] of [
    ['urząd skarbowy', 'urzędzie skarbowym'],
    ['potwierdzenie odbioru', 'potwierdzeniem odbioru'],
    ['lekarz rodzinny', 'lekarza rodzinnego'],
    ['lekarz rodzinny', 'lekarze rodzinni'],
    ['umówić się na wizytę', 'umówiłam się na wizytę'],
    ['bilet miesięczny', 'biletu miesięcznego'],
    ['oryginał', 'oryginału'],
    ['być w stanie', 'będziemy w stanie'],
    ['być w siódmym niebie', 'będę w siódmym niebie'],
    ['mieć urwanie głowy', 'mam urwanie głowy'],
    ['trafić w sedno', 'trafiłaś w sedno'],
  ])
    assert(formsIn(more.forms![head]).includes(form), form);
});

test('every theme has its own illustrated cover from the words it contains', () => {
  for (const t of themes) {
    assert(Object.hasOwn(pictures, t.cover), t.id);
    assert(t.words.includes(t.cover), t.id);
    assert(local(t.title, 'ru') && local(t.title, 'en'));
  }
  assert.equal(new Set(themes.map((t) => t.cover)).size, themes.length);
});

/** Little words end in the same letters as an adjective, but nothing changes in them. */
const fixed = new Set(
  (
    'żeby gdyby dopóki pomiędzy tędy i czy jeśli by kiedy gdy nigdy przy dzięki aby wtedy ani ' +
    'jeżeli między jakby niby póki powoli okay oby choćby czyżby ni sorki'
  ).split(' ')
);

test('a word that no unit teaches is in a theme or among the most used, and has a page', async () => {
  const extra = more.units.flatMap((u) => u.vocabulary!);
  assert(extra.length >= 3900);
  assert.equal(new Set(extra.map((w) => w.pl)).size, extra.length, 'a word is in two parts');
  const course = [topic01, topic02].flatMap((t) => t.units).flatMap((u) => u.vocabulary!);
  for (const { pl } of extra) {
    assert(!course.some((w) => w.pl === pl), pl + ' is taught in a unit');
    assert(
      [...themes, ...hundreds].some((t) => t.words.includes(pl)),
      pl + ' is in no theme'
    );
    // The native album still needs a sign or a sentence, even for an illustrated word.
    assert(Object.hasOwn(signs, pl) || Object.hasOwn(scenes, pl), pl);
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

test('every dictionary headword has its own illustration with no orphan pictures', () => {
  const illustrated = Object.keys(pictures).filter((name) => !name.startsWith('practice.'));
  assert.deepEqual(illustrated.sort(), [...names].sort());
  assert.equal(new Set(illustrated.map((name) => pictures[name])).size, names.length);
});

test('every sign stands for one word only, so that nobody takes one for another', () => {
  const extra = more.units.flatMap((u) => u.vocabulary!).map((w) => w.pl);
  const strange = Object.keys(signs).filter((pl) => !extra.includes(pl));
  assert.deepEqual(strange, []);
  // Nearly all words of the themes have one. For everything else the fallback is text.
  const drawn = more.units
    .filter(
      (u) =>
        !u.id.startsWith('often') &&
        !['phrases', 'poland', 'messages'].includes(themeById(u.id)!.section!)
    )
    .flatMap((u) => u.vocabulary!);
  const bare = drawn.filter((w) => !Object.hasOwn(signs, w.pl)).map((w) => w.pl);
  assert(bare.length < drawn.length / 20, bare.join(', '));
  for (const pl of bare) assert(scenes[pl], pl);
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
