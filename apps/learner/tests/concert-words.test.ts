import test from 'node:test';
import assert from 'node:assert/strict';
import { lessons, placement } from '../src/concert/engine.ts';
import { bi } from '../src/concert/schema.ts';
import { glossParts, joined, tileWord, translation, wordKey } from '../src/concert/words.ts';
import { lessonSounds, pitch, type Clip } from '../src/concert/sounds.ts';

const lesson = {
  ...lessons[0],
  glossary: { pasuje: bi('подходит', 'works'), mi: bi('мне', 'for me'), ...lessons[0].glossary },
};
const [question, pairs] = lesson.tasks;

test('phrase matching preserves case, punctuation, accents and spacing', () => {
  const text = '„Pasuje   mi środa?” Pasuje. Środami, środę!';
  const parts = glossParts(text, lesson, pairs);
  assert.equal(parts.map((p) => p.text).join(''), text);
  assert.deepEqual(
    parts.flatMap((p) => p.key ?? []),
    ['pasuje mi', 'środa', 'pasuje', 'środę']
  );
  assert.deepEqual(
    glossParts('Pasuje, mi', lesson, pairs).map((p) => p.key),
    ['pasuje', undefined, 'mi']
  );
  assert.equal(wordKey('„Środę!”'), 'środę');
});

test('hidden expressions block shorter and longer matches, placement has no translations', () => {
  const text = 'Pasuje mi środa.';
  assert.deepEqual(
    glossParts(text, lesson, question).flatMap((p) => p.key ?? []),
    ['środa']
  );
  assert.deepEqual(
    glossParts(text, lesson, { ...pairs, noGloss: ['mi środa'] }).flatMap((p) => p.key ?? []),
    ['pasuje']
  );
  assert.deepEqual(glossParts(text, { ...lesson, id: placement.id }, pairs), [{ text }]);
  assert.deepEqual(
    lessons.filter((l) => l.glossary).map((l) => l.id),
    ['01a', '01b', '01c']
  );
});

test('the expression in question stands out and keeps its punctuation', () => {
  const task = { ...pairs, noGloss: ['pasuje mi'] };
  const asked = (text: string) =>
    joined(glossParts(text, lesson, task)).filter((p) => p.asked || p.key);
  assert.deepEqual(asked('Pasuje mi środa.'), [
    { text: 'Pasuje mi', asked: true },
    { text: 'środa', key: 'środa', before: '', after: '.' },
  ]);
  const text = 'Co znaczy „pasuje mi”? Środa pasuje mi, a mi nie.';
  assert.equal(
    joined(glossParts(text, lesson, task))
      .map((p) => (p.before ?? '') + p.text + (p.after ?? ''))
      .join(''),
    text
  );
});

test('the course dictionary translates every other word, and the lesson has the last word', () => {
  const words = { środa: ['среда', 'Wed'], 'mi się': ['мне', 'me'], czy: ['ли', 'if'] } as const;
  const plain = { ...lesson, glossary: undefined };
  const keys = (text: string, l: typeof plain | typeof lesson) =>
    glossParts(text, l, pairs, words).flatMap((p) => p.key ?? []);
  assert.deepEqual(keys('Czy środa mi się podoba?', plain), ['czy', 'środa', 'mi się']);
  assert.deepEqual(keys('Czy pasuje mi środa?', lesson), ['czy', 'pasuje mi', 'środa']);
  assert.deepEqual(keys('Czy toString pasuje?', plain), ['czy']);
  assert.deepEqual(translation('środa', plain, words), { ru: 'среда', en: 'Wed' });
  assert.deepEqual(translation('środa', lesson, words), lessons[0].glossary!['środa']);
  const hidden = { ...pairs, noGloss: ['mi się'] };
  assert.deepEqual(
    glossParts('Czy mi się', plain, hidden, words).flatMap((p) => p.key ?? []),
    ['czy']
  );
});

test('tile speech ignores translations, clock choices, pictures and character clips', () => {
  for (const option of [
    bi('да', 'yes'),
    { audio: 'Nie' },
    { image: 'bag' } as const,
    'Tak jest.',
    '18.30',
  ])
    assert.equal(tileWord(option), undefined);
  assert.equal(tileWord('Zdążę.'), 'zdążę');
  assert.equal(tileWord('Pół godziny', true), 'pół godziny');
  assert.equal(tileWord({ shows: 'mieć na myśli' }), 'mieć na myśli', 'a picture says its word');
});

/** Lesson sounds whose clips end when the test says so. */
function listening() {
  const played: Clip[] = [];
  const stopped: Clip[] = [];
  const finishes: (() => void)[] = [];
  const sounds = lessonSounds((clip, ended) => {
    played.push(clip);
    finishes.push(ended);
    return () => stopped.push(clip);
  });
  return { sounds, played, stopped, end: (i: number) => finishes[i]() };
}

test('a verdict sounds at once, whoever is speaking', () => {
  const { sounds, played, stopped } = listening();
  sounds.word('stary');
  sounds.setBusy(true);
  assert.deepEqual(stopped, [{ word: 'stary' }], 'the character has priority over a word');
  sounds.cue('right');
  sounds.cue('finished');
  assert.deepEqual(played.slice(1), [{ cue: 'right' }, { cue: 'finished' }]);
  sounds.setBusy(true);
  assert.equal(stopped.length, 1, 'and none over a verdict');
});

test('only the last word waits for the character and for the verdict', () => {
  const { sounds, played, end } = listening();
  sounds.cue('wrong');
  sounds.setBusy(true);
  sounds.word('pierwszy');
  sounds.word('ostatni');
  sounds.setBusy(false);
  assert.equal(played.length, 1, 'the verdict has not ended');
  end(0);
  assert.deepEqual(played[1], { word: 'ostatni' });
  sounds.word('nowy');
  assert.deepEqual(played[2], { word: 'nowy' }, 'a new word takes the place of the old one');
  end(1);
  end(2);
  assert.equal(played.length, 3);
});

test('a closed lesson is silent', () => {
  const { sounds, played, stopped, end } = listening();
  sounds.cue('right');
  sounds.word('późny');
  sounds.clear();
  assert.deepEqual(stopped, [{ cue: 'right' }]);
  end(0);
  assert.equal(played.length, 1);
});

test('missing browser clips use Polish speech and ignore late playback errors', async (t) => {
  const { playClip } = await import('../src/concert/clip.web.ts');
  const spoken: { text: string; lang: string; onend: () => void }[] = [];
  let reject: () => void = () => {};
  let done = 0;
  class Utterance {
    text: string;
    constructor(text: string) {
      this.text = text;
    }
  }
  class Audio {
    play() {
      return new Promise<void>((_, fail) => {
        reject = () => fail(new Error('missing'));
      });
    }
    pause() {}
  }
  const browser = {
    SpeechSynthesisUtterance: Utterance,
    speechSynthesis: {
      speak: (value: (typeof spoken)[number]) => spoken.push(value),
      cancel: () => {},
    },
  };
  for (const [key, value] of Object.entries({
    window: browser,
    Audio,
    SpeechSynthesisUtterance: Utterance,
  })) {
    Object.defineProperty(globalThis, key, { configurable: true, value });
    t.after(() => Reflect.deleteProperty(globalThis, key));
  }
  const finish = () => {
    done++;
  };
  const stop = playClip('/cancelled.m4a', 'stary', finish);
  stop();
  reject();
  await Promise.resolve();
  assert.equal(spoken.length, 0);
  playClip('/missing.m4a', 'środę', finish);
  reject();
  await Promise.resolve();
  assert.equal(spoken[0].lang, 'pl-PL');
  assert.equal(spoken[0].text, 'środę');
  spoken[0].onend();
  playClip(undefined, 'nowy', finish);
  assert.equal(spoken[1].text, 'nowy');
  spoken[1].onend();
  assert.equal(done, 2);
});

test('punctuation stays on the line of its word', () => {
  const parts = joined([
    { text: '„' },
    { text: 'Tak', key: 'tak' },
    { text: ', ' },
    { text: 'wracam', key: 'wracam' },
    { text: '”. A ' },
    { text: 'ty', key: 'ty' },
    { text: '?' },
  ]);
  assert.deepEqual(parts, [
    { before: '„', text: 'Tak', key: 'tak', after: ',' },
    { text: ' ' },
    { before: '', text: 'wracam', key: 'wracam', after: '”.' },
    { text: ' A ' },
    { before: '', text: 'ty', key: 'ty', after: '?' },
  ]);
});

test('a run of right answers climbs a scale and stays on its top', () => {
  const played: Clip[] = [];
  const sounds = lessonSounds((clip, ended) => {
    played.push(clip);
    ended();
    return () => {};
  });
  sounds.cue('right', 1);
  sounds.cue('right', 3);
  assert.deepEqual(played, [{ cue: 'right' }, { cue: 'right', step: 2 }]);
  const run = [0, 1, 2, 3, 4, 5, 6, 7, 8, 20].map(pitch);
  assert.equal(run[0], 1);
  assert.equal(run[7], 2, 'an octave higher');
  assert.equal(run[9], 2);
  for (let i = 1; i < 8; i++) assert(run[i] > run[i - 1]);
});
