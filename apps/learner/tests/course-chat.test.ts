import assert from 'node:assert/strict';
import test from 'node:test';
import { arriving, solved } from '../src/concert/aloud.ts';
import { dictate } from '../src/concert/dictation.ts';
import { evaluate, initial, ready, type Input } from '../src/concert/engine.ts';
import { local } from '../src/concert/schema.ts';
import { tileWord } from '../src/concert/words.ts';
import { album, search } from '../src/course/album/collection.ts';
import { kindOf } from '../src/course/album/paradigm.ts';
import { books, more, themesIn } from '../src/course/themes/index.ts';
import { topic01 } from '../src/course/topic-01/index.ts';
import { topic02 } from '../src/course/topic-02/index.ts';
import { courseWords } from '../src/course/vocabulary.ts';
import { lessonOf, lessonWith, wordsIn } from '../src/course/word-lesson.ts';

const topics = books([topic01, topic02]);
const profile = initial('ru');
const now = Date.UTC(2026, 11, 26, 12);
const words = courseWords(topics);
const groups = themesIn('messages');
const short = groups.find((t) => t.id === 'text-short')!;
const shortcuts = words.filter((w) => w.unit.id === short.id);
const blank: Input = { text: '', picks: [], helped: false };

test('shortcuts can be found by the letters or by the full Polish expression', () => {
  const forms = Object.assign({}, ...topics.map((t) => t.forms));
  const find = search(album(topics, profile, now), forms);
  assert.equal(find('NWM')[0].pl, 'nwm');
  assert.equal(find('W OGOLE')[0].pl, 'w ogóle', 'the regular entry still comes first');
  assert(find('W OGOLE').some((w) => w.pl === 'wgl'));
  assert(find('nie wiem').some((w) => w.pl === 'nwm'));
  for (const w of shortcuts) {
    assert(w.expansion && find(w.expansion).some((entry) => entry.pl === w.pl), w.pl);
    assert.equal(kindOf(w, forms).sample, w.expansion);
  }
});

test('slang keeps natural inflections and both spellings of the genitive of sztos', () => {
  const forms = more.forms!;
  const sztos = forms.sztos;
  const trouble = forms.przypał;
  assert(sztos.kind === 'noun' && trouble.kind === 'noun');
  assert.equal(sztos.sg?.[3], 'sztos');
  assert.equal(trouble.sg?.[1], 'przypału');
  const find = search(album(topics, profile, now), forms);
  for (const spelling of ['sztosu', 'sztosa']) assert.equal(find(spelling)[0].pl, 'sztos');
});

test('the second recognition exercise decodes what was written and never asks for a recording', () => {
  for (const { pl, expansion, tasks } of shortcuts) {
    const { meaning, ear, gap, pick } = tasks;
    assert(ear.kind === 'choice' && gap?.kind === 'choice');
    assert.equal(ear.listen, undefined, pl);
    assert.equal(local(ear.options[ear.correct[0]] as string, 'ru'), expansion, pl);
    assert.equal(arriving(meaning), undefined);
    assert.equal(solved(gap, gap.options[gap.correct[0]] as string), undefined);
    assert.equal(arriving(pick), undefined);
  }
  const lesson = lessonOf(topics, profile, now, short);
  assert.equal(wordsIn(lesson, words).length, 10);
  const pairs = lesson.tasks.filter((t) => t.kind === 'pairs');
  assert.equal(pairs.length, 2);
  assert(!lesson.tasks.some((t) => t.listen));
  for (const task of pairs)
    for (const [left] of task.pairs) {
      assert(typeof left === 'object' && 'ru' in left && short.words.includes(left.ru));
      assert.equal(tileWord(left, true), undefined);
    }
});

test('a chat card expects its exact short spelling and can turn a spoken expansion into an editable draft', () => {
  for (const w of shortcuts) {
    const card = w.tasks.card;
    assert(w.expansion && card.kind === 'flash');
    assert.equal(
      lessonWith(topics, profile, now, w.pl).tasks.find((t) => t.kind === 'flash')?.id,
      card.id
    );
    const draft = dictate(card, blank, w.expansion.toLocaleUpperCase('pl') + '.');
    assert.equal(draft.text, w.pl);
    const noMarks = w.expansion.normalize('NFD').replace(/\p{M}/gu, '').replaceAll('ł', 'l');
    assert.equal(dictate(card, blank, noMarks).text, w.pl);
    assert.equal(draft.mode, 'keys');
    assert(ready(card, draft));
    assert.equal(evaluate(card, draft).verdict, 'correct');
    assert.equal(evaluate(card, { ...blank, text: w.pl.toUpperCase() + '!' }).verdict, 'correct');
    assert.equal(evaluate(card, { ...blank, text: w.pl + 'q' }).verdict, 'retry');
    assert.equal(dictate(card, draft, 'zupełnie inne słowa').text, 'zupełnie inne słowa');
  }
  const normal = words.find((w) => w.pl === 'w ogóle')!.tasks.card;
  assert.equal(dictate(normal, blank, 'W ogóle.').text, 'W ogóle.');
});

test('chat situations are separate short sets, with real replies and usage notes', async () => {
  assert.deepEqual(
    groups.map((t) => t.id),
    [
      'text-short',
      'text-slang',
      'text-react',
      'text-direct',
      'text-plans',
      'text-group',
      'text-market',
    ]
  );
  for (const theme of groups) {
    const pages = await more.later!(theme.id);
    const own = words.filter((w) => w.unit.id === theme.id);
    assert(own.length >= 10);
    for (const w of own) {
      const page = pages[w.pl];
      assert(page.careful?.ru && page.careful.en, w.pl);
      assert(
        page.examples.some((e) => e.pl.includes(' – ')),
        w.pl
      );
      assert(w.gap && theme.words.includes(w.pl), w.pl);
    }
  }
});
