import assert from 'node:assert/strict';
import { test, type TestContext } from 'node:test';
import { browserVoice } from '../src/concert/voice.web.ts';
import { clipKey, companion, profiles, voiceOf } from '../src/concert/voice-profiles.ts';
import type { Line, Task } from '../src/concert/schema.ts';
import { canSay } from '../src/concert/tale.ts';
import { topic01 } from '../src/course/topic-01/index.ts';
import { topic02 } from '../src/course/topic-02/index.ts';

type Heard = { transcript: string };
class Recognition {
  static latest: Recognition;
  lang = '';
  continuous = false;
  interimResults = false;
  aborted = false;
  /** What has been said so far, in the pieces a browser cuts it into. */
  hear(...pieces: string[]) {
    this.onresult({ results: pieces.map((transcript) => [{ transcript }]) });
  }
  start() {
    Recognition.latest = this;
  }
  abort() {
    this.aborted = true;
    this.onend();
  }
  onresult!: (event: { results: ArrayLike<ArrayLike<Heard>> }) => void;
  onend!: () => void;
  onerror!: (event?: { error?: string }) => void;
}

test('Polish dictation delivers one editable transcript and ignores previous captures', () => {
  const states: unknown[] = [];
  const results: string[] = [];
  const voice = browserVoice({ webkitSpeechRecognition: Recognition }, (s) => states.push(s));
  assert.equal(voice.canListen, true);
  assert.equal(states.length, 0);
  voice.listen((text) => results.push(text));
  const first = Recognition.latest;
  assert.equal(first.lang, 'pl-PL');
  voice.stop();
  voice.listen((text) => results.push(text));
  assert.equal(first.aborted, true);
  first.hear('stale');
  Recognition.latest.hear('  W środę.  ');
  Recognition.latest.onerror();
  assert.deepEqual(results, ['W środę.']);
  assert.deepEqual(states, ['listening', null, 'listening', null]);
});

test('no hardware support, denied permission and empty dictation preserve typed text', () => {
  const unavailable: unknown[] = [];
  const missing = browserVoice({}, (s) => unavailable.push(s));
  assert.equal(missing.canListen, false);
  missing.speak([['karolina', 'Cześć']]);
  missing.listen(assert.fail);
  assert.deepEqual(unavailable.slice(), ['audio', 'mic']);
  const voice = browserVoice({ SpeechRecognition: Recognition }, (s) => unavailable.push(s));
  voice.listen(assert.fail);
  Recognition.latest.onerror({ error: 'not-allowed' });
  assert.deepEqual(unavailable.slice(2), ['listening', 'mic']);
});

test('who has said nothing does not read that the microphone is broken', () => {
  const states: unknown[] = [];
  const voice = browserVoice({ SpeechRecognition: Recognition }, (s) => states.push(s));
  voice.listen(assert.fail);
  Recognition.latest.hear();
  Recognition.latest.onend();
  voice.listen(assert.fail);
  Recognition.latest.onerror({ error: 'no-speech' });
  assert.deepEqual(states, ['listening', 'silent', 'listening', 'silent']);
});

/** A microphone with a clock that the test moves on. */
function microphone(t: TestContext, userAgent = 'Macintosh') {
  t.mock.timers.enable({ apis: ['setTimeout'] });
  const answers: string[] = [];
  const live: string[] = [];
  const states: unknown[] = [];
  const browser = { SpeechRecognition: Recognition, navigator: { userAgent } };
  const voice = browserVoice(
    browser,
    (s) => states.push(s),
    (text) => live.push(text)
  );
  const open = (options?: Parameters<typeof voice.listen>[1]) => {
    voice.listen((text) => answers.push(text), options);
    return Recognition.latest;
  };
  return { voice, open, answers, live, states, wait: (ms: number) => t.mock.timers.tick(ms) };
}

test('who looks for a word is not cut off, and sees what has been heard so far', (t) => {
  const { open, answers, live, wait } = microphone(t);
  const mic = open();
  mic.hear('Cześć, Karolino!');
  wait(1200);
  mic.hear('Cześć, Karolino!', ' Pasuje mi');
  wait(1200);
  mic.hear('Cześć, Karolino!', ' Pasuje mi czwartek');
  assert.deepEqual(answers, []);
  assert.deepEqual(live.slice(-2), [
    'Cześć, Karolino! Pasuje mi',
    'Cześć, Karolino! Pasuje mi czwartek',
  ]);
  wait(1500);
  assert.deepEqual(answers, ['Cześć, Karolino! Pasuje mi czwartek']);
  assert(mic.aborted, 'the microphone is closed');
});

test('a browser that goes over the same words again does not make the learner wait longer', (t) => {
  const { open, answers, wait } = microphone(t);
  const mic = open();
  mic.hear('nie dam rady');
  wait(1000);
  mic.hear('Nie dam rady');
  wait(700);
  assert.deepEqual(answers, ['Nie dam rady']);
});

test('a second tap on the microphone sends what has been heard, or closes it', (t) => {
  const { voice, open, answers, states } = microphone(t);
  open().hear('Pasuje mi');
  voice.enough();
  assert.deepEqual(answers, ['Pasuje mi']);
  open();
  voice.enough();
  assert.deepEqual(answers, ['Pasuje mi']);
  assert.deepEqual(states, ['listening', null, 'listening', null]);
});

test('an answer that is complete does not wait for silence', (t) => {
  const { open, answers } = microphone(t);
  const mic = open({ complete: (text) => text === 'nie dam rady' });
  mic.hear('nie dam');
  mic.hear('nie dam rady');
  assert.deepEqual(answers, ['nie dam rady']);
});

test('a fixed prompt waits eight seconds for the first word, then offers another try', (t) => {
  const { open, states, answers, wait } = microphone(t);
  open({ phrase: () => 5000 });
  wait(7999);
  assert.deepEqual(states, ['listening']);
  wait(1);
  assert.deepEqual(states, ['listening', 'silent']);
  assert.deepEqual(answers, []);
});

test('a pause indicator follows real changes, resets on speech and clears on stop', (t) => {
  const { voice, open, answers, wait } = microphone(t);
  const times: number[] = [];
  const mic = open({
    phrase: (text) => (text.split(' ').length < 3 ? 5000 : 3000),
    countdown: (ms) => times.push(ms),
  });
  mic.hear('Pasuje');
  wait(1999);
  assert.equal(times.length, 0);
  mic.hear('Pasuje.');
  wait(1);
  assert.deepEqual(times, [3000]);
  mic.hear('Pasuje mi');
  assert.equal(times.at(-1), 0);
  wait(1800);
  mic.hear('Pasuje mi piątek');
  wait(2000);
  assert.equal(times.at(-1), 1000);
  wait(999);
  assert.deepEqual(answers, []);
  wait(1);
  assert.deepEqual(answers, ['Pasuje mi piątek']);
  assert.equal(times.at(-1), 0);
  const next = open({ phrase: () => 5000, countdown: (ms) => times.push(ms) });
  next.hear('Mam');
  wait(2400);
  voice.stop();
  wait(8000);
  assert.equal(times.at(-1), 0);
  assert.equal(answers.length, 1);
});

test('a phrase survives a browser splitting it at a breath, with a single final answer', (t) => {
  const { open, answers, live, wait } = microphone(t);
  const mic = open({ phrase: () => 5000, complete: (s) => s === 'Pasuje mi czwartek' });
  mic.hear('Pasuje mi');
  mic.onend();
  wait(2500);
  assert.deepEqual(answers, []);
  const next = Recognition.latest;
  assert.notEqual(mic, next);
  mic.hear('stale');
  next.hear('czwar');
  assert.equal(live.at(-1), 'Pasuje mi czwar');
  next.hear('czwartek');
  wait(6000);
  assert.deepEqual(answers, ['Pasuje mi czwartek']);
  assert(next.aborted);
});

test('a partial phrase stays editable after a long pause or a manual stop', (t) => {
  const { voice, open, answers, wait } = microphone(t);
  open({ phrase: () => 5000 }).hear('Pasuje');
  wait(3000);
  assert.deepEqual(answers, []);
  wait(2000);
  assert.deepEqual(answers, ['Pasuje']);
  const next = open({ phrase: () => 5000 });
  next.hear('Inna');
  voice.enough();
  assert.equal(Recognition.latest, next, 'an explicit stop must not reopen the mic');
  assert.deepEqual(answers, ['Pasuje', 'Inna']);
});

test('a microphone that stays open tells at every pause what has been said, and nothing twice', (t) => {
  const { open, answers, states, wait } = microphone(t);
  const mic = open({ stays: true });
  mic.hear('Cześć!');
  wait(1600);
  assert.deepEqual(answers, ['Cześć!']);
  assert(!mic.aborted, 'the learner can go on');
  mic.hear('Cześć!', 'Pasuje mi czwartek');
  wait(1600);
  mic.onend();
  assert.deepEqual(answers, ['Cześć!', 'Cześć! Pasuje mi czwartek']);
  assert.deepEqual(states, ['listening', null]);
});

test('a stray word that the browser takes back does not hold up the answer', (t) => {
  const { open, answers, wait } = microphone(t);
  const mic = open({ stays: true });
  mic.hear('Pasuje mi czwartek');
  wait(1500);
  mic.hear('Pasuje mi czwartek', 'yyy');
  wait(300);
  mic.hear('Pasuje mi czwartek');
  assert.deepEqual(answers, ['Pasuje mi czwartek'], 'the learner may still go on');
  wait(1500);
  assert.deepEqual(answers, ['Pasuje mi czwartek', 'Pasuje mi czwartek']);
});

test('what was heard before the connection broke is not lost', (t) => {
  const { open, answers, states } = microphone(t);
  const mic = open();
  mic.hear('Pasuje mi czwartek');
  mic.onerror();
  assert.deepEqual(answers, ['Pasuje mi czwartek']);
  assert.deepEqual(states, ['listening', null]);
});

test('Chrome on Android repeats itself in a long recording, so there the browser decides', (t) => {
  const phone = microphone(t, 'Mozilla/5.0 (Linux; Android 16; Pixel 10)').open();
  assert.deepEqual([phone.continuous, phone.interimResults], [false, false]);
  t.mock.timers.reset();
  const laptop = microphone(t).open();
  assert.deepEqual([laptop.continuous, laptop.interimResults], [true, true]);
});

const scene: Line[] = [
  ['karolina', 'Cześć!'],
  ['teodor', 'Cześć!'],
];
const clips = {
  [clipKey(...scene[0])]: '/karolina.m4a',
  [clipKey(...scene[1])]: '/teodor.m4a',
};
function fixture() {
  const events: unknown[] = [];
  const activeLines: (Line | undefined)[] = [];
  const media: Audio[] = [];
  const sources: string[] = [];
  const spoken: SpeechSynthesisUtterance[] = [];
  let cancelled = 0;
  const polish = { lang: 'pl-PL', localService: true };
  class Audio {
    src = '';
    playbackRate = 1;
    preservesPitch = false;
    onerror!: () => void;
    onended!: () => void;
    play() {
      media.push(this);
      sources.push(this.src);
      return Promise.resolve();
    }
    pause() {}
  }
  const browser = {
    Audio,
    SpeechSynthesisUtterance: class {
      readonly text: string;
      constructor(text: string) {
        this.text = text;
      }
    },
    speechSynthesis: {
      getVoices: () => [
        { lang: 'en-US', localService: true },
        { lang: 'pl', localService: false },
        polish,
      ],
      speak: (utterance: SpeechSynthesisUtterance) => spoken.push(utterance),
      cancel: () => cancelled++,
    },
  } as unknown as Parameters<typeof browserVoice>[0];
  const voice = browserVoice(browser, (mode, actor, line) => {
    events.push(actor ?? mode);
    activeLines.push(line);
  });
  return { voice, events, activeLines, media, sources, spoken, polish, cancels: () => cancelled };
}

test('Chrome swallows a line that follows too soon on one that was cut off, so it waits', (t) => {
  t.mock.timers.enable({ apis: ['setTimeout', 'Date'], now: 5000 });
  const { voice, spoken, cancels } = fixture();
  const texts = () => spoken.map(({ text }) => text);
  voice.speak([['karolina', 'Pierwsza.']]);
  assert.deepEqual(texts(), ['Pierwsza.'], 'the first tap has to be heard at once');
  voice.speak([['karolina', 'Druga.']]);
  assert.equal(cancels(), 1);
  assert.deepEqual(texts(), ['Pierwsza.']);
  t.mock.timers.tick(60);
  assert.deepEqual(texts(), ['Pierwsza.', 'Druga.']);
  voice.speak([['karolina', 'Trzecia.']]);
  voice.stop();
  t.mock.timers.tick(60);
  assert.deepEqual(texts(), ['Pierwsza.', 'Druga.'], 'nobody waits for the third one any more');
});

test('a line that has come to its end is not cut off, and the next one follows at once', () => {
  const { voice, spoken, cancels } = fixture();
  voice.speak([
    ['karolina', 'Cześć!'],
    ['teodor', 'Dzień dobry.'],
  ]);
  spoken[0].onend?.({} as SpeechSynthesisEvent);
  assert.equal(spoken.length, 2);
  spoken[1].onend?.({} as SpeechSynthesisEvent);
  assert.equal(cancels(), 0);
});

test('nobody waits for ever for a voice that does not say that it is ready', (t) => {
  t.mock.timers.enable({ apis: ['setTimeout'] });
  const { voice, events } = fixture();
  voice.speak([['karolina', 'Cześć!']]);
  t.mock.timers.tick(30_000);
  assert.deepEqual(events, ['karolina', 'audio']);
});

test('a returning speaker keeps the exact current line across stop, replay and fallback', () => {
  const { voice, activeLines, media, spoken, events } = fixture();
  const dialogue: Line[] = [
    ['rudek', 'Na parterze nie wiem.'],
    ['karolina', 'Słychać mnie?'],
    ['rudek', 'Dobra. Dawaj tę wiertarkę.'],
  ];
  const files = Object.fromEntries(dialogue.map((line, i) => [clipKey(...line), '/' + i + '.m4a']));
  voice.speak(dialogue, false, files);
  const staleEnd = media[0].onended;
  assert.equal(activeLines.at(-1), dialogue[0]);
  voice.stop();
  assert.equal(activeLines.at(-1), undefined);
  voice.speak(dialogue, false, files);
  staleEnd();
  assert.equal(activeLines.at(-1), dialogue[0]);
  media[1].onended();
  assert.equal(activeLines.at(-1), dialogue[1]);
  media[2].onended();
  assert.equal(activeLines.at(-1), dialogue[2]);
  media[3].onerror();
  assert.equal(activeLines.at(-1), dialogue[2]);
  spoken[0].onend?.({} as SpeechSynthesisEvent);
  assert.equal(activeLines.at(-1), undefined);
  assert.deepEqual(events, ['rudek', null, 'rudek', 'karolina', 'rudek', 'rudek', null]);
});

test('repeated radio text keeps each speaker, order and pitch at reduced speed', () => {
  const { voice, events, media, sources, spoken } = fixture();
  voice.speak(scene, true, clips);
  assert.deepEqual(sources, ['/karolina.m4a']);
  assert.equal(media[0].preservesPitch, true);
  const endFirst = media[0].onended;
  endFirst();
  endFirst();
  assert.deepEqual(sources, ['/karolina.m4a', '/teodor.m4a']);
  assert.equal(media[1].playbackRate, 0.72);
  media[1].onended();
  assert.deepEqual(events, ['karolina', 'teodor', null]);
  assert.equal(spoken.length, 0);
});

test('stale end/error cannot continue a stopped sequence or interrupt a new one', () => {
  const { voice, events, media, sources, spoken } = fixture();
  voice.speak(scene, false, clips);
  voice.stop();
  media[0].onended();
  voice.speak([scene[1]], false, clips);
  media[0].onerror();
  voice.dispose();
  media[1].onended();
  assert.deepEqual(sources, ['/karolina.m4a', '/teodor.m4a']);
  assert.deepEqual(events, ['karolina', null, 'teodor']);
  assert.equal(spoken.length, 0);
});

test('missing or broken clips use the same actor in Polish TTS and resume the next turn', () => {
  const { voice, media, spoken, polish, sources, events } = fixture();
  voice.speak(scene, true, clips);
  media[0].onerror();
  assert.equal(spoken[0].lang, 'pl-PL');
  assert.equal(spoken[0].voice, polish);
  assert.equal(spoken[0].text, 'Cześć!');
  assert.equal(spoken[0].pitch, profiles.karolina.pitch);
  assert.equal(spoken[0].rate, profiles.karolina.rate * 0.72);
  spoken[0].onend?.({} as SpeechSynthesisEvent);
  assert.deepEqual(sources, ['/karolina.m4a', '/teodor.m4a']);
  assert.equal(media[1].playbackRate, 0.72);
  voice.speak([['teodor', 'Mam już nowy plan.']], false, clips);
  assert.equal(spoken[1].pitch, profiles.teodor.pitch);
  assert.equal(spoken[1].rate, profiles.teodor.rate);
  voice.dispose();
  spoken[1].onend?.({} as SpeechSynthesisEvent);
  assert.deepEqual(events, ['karolina', 'karolina', 'teodor', 'teodor']);
});

test('the voice tells how far it has come, or nothing when nobody knows', () => {
  const { voice, media, spoken } = fixture();
  assert.equal(voice.reached(), undefined);
  const line: Line = ['karolina', 'Cześć, tu Karolina!'];
  voice.speak([line], false, { [clipKey(...line)]: '/a.m4a' });
  assert.equal(voice.reached(), undefined, 'the length of the recording is not known yet');
  Object.assign(media[0], { currentTime: 1, duration: 2 });
  assert.equal(voice.reached(), line[1].length / 2);
  media[0].onerror();
  assert.equal(voice.reached(), undefined, 'this voice has not named a word yet');
  spoken[0].onboundary?.({ charIndex: 7, charLength: 2 } as SpeechSynthesisEvent);
  assert.equal(voice.reached(), 9);
  voice.stop();
  assert.equal(voice.reached(), undefined);
});

test('every character has a voice of its own sex, when the device has one', () => {
  const [zosia, ewa, krzysztof] = ['Zosia', 'Ewa (Premium)', 'Krzysztof (Enhanced)'].map(
    (name) => ({ name, lang: 'pl-PL', localService: true })
  );
  const google = { name: 'Google polski', lang: 'pl-PL', localService: false };
  const names = (voices: (typeof google)[]) =>
    (['teodor', 'karolina', 'szarlotka'] as const).map((a) => voiceOf(a, voices)?.voice.name);
  assert.deepEqual(names([google, zosia]), ['Zosia', 'Zosia', 'Zosia'], 'one for all');
  assert.deepEqual(names([zosia, krzysztof])[0], krzysztof.name);
  assert.notEqual(names([zosia, ewa, krzysztof])[1], names([zosia, ewa, krzysztof])[2]);
  assert.equal(voiceOf('teodor', []), undefined);
  assert.equal(voiceOf('teodor', [{ ...google, lang: 'ru-RU' }]), undefined);
  // A woman's voice is lowered for a man. A man's own voice needs less of that.
  const pitch = (voices: (typeof google)[]) => voiceOf('rudek', voices)!.pitch;
  assert.equal(pitch([zosia]), profiles.rudek.pitch);
  assert(pitch([zosia, krzysztof]) > pitch([zosia]));
});

test('a man does not say what a woman says, and nobody talks about himself by name', () => {
  assert(canSay('teodor', 'Zapomniałem o tym.') && !canSay('karolina', 'Zapomniałem o tym.'));
  assert(canSay('karolina', 'Jestem gotowa.') && !canSay('rudek', 'Jestem gotowa.'));
  assert(!canSay('teodor', 'Teodor śpi.') && canSay('rudek', 'Teodor śpi.'));
  assert(!canSay('rudek', 'Chętnie bym poszła.') && canSay('bociana', 'Chętnie bym poszła.'));
  assert(canSay('rudek', 'Karolina otworzyła drzwi.'), 'somebody else has done it');
  const alone = [topic01, topic02]
    .flatMap((t) => t.units)
    .flatMap((u) => [
      ...u.lessons.flatMap((l) => [...l.tasks, ...(l.variants?.flat() ?? [])]),
      ...u.reserve,
    ])
    .filter((t) => !t.lines && !t.listen && !t.actor);
  const read = (t: Task) =>
    [t.context, 'answers' in t ? t.answers[0] : '']
      .map((text) => (typeof text === 'object' ? text.ru : (text ?? '')))
      .join(' ');
  for (const t of alone) assert(canSay(companion(t), read(t)), t.id + ' ' + companion(t));
  assert.equal(new Set(alone.map(companion)).size, 7);
});
