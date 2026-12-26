import assert from 'node:assert/strict';
import test from 'node:test';
import { evaluate, type Input } from '../src/concert/engine.ts';
import { sameWords } from '../src/concert/grade.ts';
import { phraseBoard } from '../src/concert/spelling.ts';
import { alsoRight, slipsIn } from '../src/course/decoys.ts';
import type { Forms } from '../src/course/dictionary.ts';
import { books } from '../src/course/themes/index.ts';
import { topic01 } from '../src/course/topic-01/index.ts';
import { topic02 } from '../src/course/topic-02/index.ts';
import { courseWords, type KnownWord } from '../src/course/vocabulary.ts';

const topics = books([topic01, topic02]);
const phrases = courseWords(topics).filter((w) => w.pl.includes(' '));
const blank: Input = { text: '', picks: [], helped: false };
const bare = (word: string) => word.replace(/[,!?.…]+$/u, '');
const inside = ({ pl }: KnownWord) => pl.split(' ').map(bare);

/** The tiles that do not belong to the phrase. */
function falseTiles(word: KnownWord): string[] {
  const { card } = word.tasks;
  assert(card.kind === 'flash');
  const left = [...phraseBoard(card.answers[0], blank, card.spares).offered];
  for (const own of inside(word))
    left.splice(
      left.findIndex((t) => sameWords(t, own)),
      1
    );
  return left;
}

test('every phrase has several false tiles, and a long one still fits on a phone', () => {
  for (const word of phrases) {
    const tiles = falseTiles(word);
    assert.equal(tiles.length, inside(word).length < 5 ? 4 : 3, word.pl + ': ' + tiles);
    assert.equal(new Set(tiles).size, tiles.length, word.pl + ': ' + tiles);
    assert(
      tiles.every((t) => /^\p{L}+$/u.test(t)),
      word.pl + ': ' + tiles
    );
  }
});

test('a false tile never makes an accepted answer', () => {
  for (const word of phrases) {
    const { card } = word.tasks;
    const own = inside(word);
    for (const tile of falseTiles(word)) {
      for (const i of own.keys()) {
        const text = own.map((w, at) => (at === i ? tile : w)).join(' ');
        const { verdict } = evaluate(card, { ...blank, mode: 'words', text });
        assert.equal(verdict, 'retry', word.pl + ' ← ' + text);
      }
      const longer = [tile, ...own].join(' ');
      assert.equal(evaluate(card, { ...blank, mode: 'words', text: longer }).verdict, 'retry');
      assert(
        !('answers' in card) ||
          !card.answers.some((a) => a.split(' ').some((w) => sameWords(w, tile))),
        word.pl + ' accepts ' + tile
      );
    }
  }
});

test('most phrases ask for the right ending or the right little word', () => {
  const tile = (pl: string) => falseTiles(phrases.find((w) => w.pl === pl)!);
  assert(tile('bułka z masłem').some((t) => /^ma[sś]/.test(t)));
  assert(tile('wyobrazić sobie').includes('się'));
  assert(
    tile('bać się').some((t) => /^b[oó]/.test(t)),
    'a short verb has forms too'
  );
  assert(tile('umówić się na wizytę').some((t) => /^(wizyt|um)/.test(t)));
  const close = phrases.filter((word) =>
    falseTiles(word).some((t) => inside(word).some((w) => t.slice(0, 3) === w.slice(0, 3)))
  );
  assert(close.length > phrases.length * 0.75, close.length + ' of ' + phrases.length);
});

test('a word that would be right as well is no false tile', () => {
  for (const [pl, words] of Object.entries(alsoRight)) {
    const phrase = phrases.find((w) => w.pl === pl);
    assert(phrase, pl + ' is not in the dictionary');
    const tiles = falseTiles(phrase);
    for (const word of words.split(' ')) assert(!tiles.includes(word), pl + ': ' + tiles);
  }
});

test('another form comes from the same number, and never one that is also right', () => {
  const forms: Record<string, Forms> = {
    pan: {
      kind: 'noun',
      gender: 'm',
      sg: ['pan', 'pana', 'panu/panowi', 'pana', 'panem', 'panu'],
      pl: ['panowie', 'panów', 'panom', 'panów', 'panami', 'panach'],
    },
    stały: {
      kind: 'adjective',
      forms: ['stały', 'stała', 'stałe', 'stali', 'stałe'],
    },
    'umówić się': {
      kind: 'verb',
      aspect: 'perf',
      now: ['umówię się', 'umówisz się', 'umówi się', 'umówimy się', 'umówicie się', 'umówią się'],
      past: ['umówił się', 'umówiła się', 'umówiło się', 'umówili się', 'umówiły się'],
      order: ['umów się', 'umówmy się', 'umówcie się'],
    },
  };
  const slips = slipsIn(forms);
  assert.deepEqual(slips('panu').sort(), ['pan', 'pana', 'panem']);
  assert.deepEqual(slips('panowie').sort(), ['panach', 'panami', 'panom', 'panów']);
  assert.deepEqual(slips('stały').sort(), ['stała', 'stałe'], '„stali” would only look strange');
  assert(slips('umówić').includes('umówi') && !slips('umówić').some((f) => f.includes(' ')));
  assert.deepEqual(slips('nieznane'), []);
});
