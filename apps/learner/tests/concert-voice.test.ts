import assert from 'node:assert/strict';
import { test } from 'node:test';
import { browserVoice } from '../src/concert/voice.web.ts';
import { clipKey, profiles } from '../src/concert/voice-profiles.ts';
import type { Line } from '../src/concert/schema.ts';

class Recognition {
  static latest: Recognition;
  lang = '';
  aborted = false;
  start() {
    Recognition.latest = this;
  }
  abort() {
    this.aborted = true;
    this.onend();
  }
  onresult!: (event: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void;
  onend!: () => void;
  onerror!: () => void;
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
  first.onresult({ results: [[{ transcript: 'stale' }]] });
  Recognition.latest.onresult({ results: [[{ transcript: '  W środę.  ' }]] });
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
  Recognition.latest.onerror();
  voice.listen(assert.fail);
  Recognition.latest.onresult({ results: [] });
  assert.deepEqual(unavailable.slice(2), ['listening', 'mic', 'listening', 'mic']);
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
      cancel() {},
    },
  } as unknown as Parameters<typeof browserVoice>[0];
  const voice = browserVoice(browser, (mode, actor, line) => {
    events.push(actor ?? mode);
    activeLines.push(line);
  });
  return { voice, events, activeLines, media, sources, spoken, polish };
}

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
