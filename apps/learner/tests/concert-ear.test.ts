import assert from 'node:assert/strict';
import { test, type TestContext } from 'node:test';
import { pauses, type Ear } from '../src/concert/ear.ts';
import { browserVoice } from '../src/concert/voice.web.ts';

/** The loudness of a room, 20 times a second. */
function listen(...parts: [level: number, ms: number][]) {
  const notice = pauses();
  const events: string[] = [];
  let at = 0;
  for (const [level, ms] of parts)
    for (const end = at + ms; at < end; at += 50) {
      const event = notice(level, at);
      if (event) events.push(event + ' ' + at);
    }
  return events;
}

test('a pause counts only after somebody has spoken', () => {
  assert.deepEqual(listen([0.002, 1000], [0.08, 1500], [0.002, 1300]), []);
  assert.deepEqual(listen([0.002, 1000], [0.08, 1500], [0.002, 1600]), ['pause 3850']);
});

test('a short breath is no pause, and after a long one the learner may go on', () => {
  const talk: [number, number][] = [
    [0.002, 500],
    [0.08, 800],
    [0.002, 900],
    [0.08, 800],
    [0.002, 2000],
    [0.08, 800],
    [0.002, 2000],
  ];
  assert.equal(listen(...talk).length, 2);
});

test('a fan or a street is not a voice, and a quiet voice is', () => {
  assert.deepEqual(listen([0.03, 6000]), []);
  assert.equal(listen([0.03, 1000], [0.12, 1000], [0.03, 1600]).length, 1);
  assert.equal(listen([0.001, 1000], [0.012, 1000], [0.001, 1600]).length, 1);
});

test('who says nothing for a long time is told so', () => {
  assert.deepEqual(listen([0.002, 9000]), ['silence 8000']);
});

test('a breath uses the current transcript and renewed sound cancels the countdown', () => {
  let length = 5000;
  const elapsed: number[] = [];
  const check = pauses((ms) => {
    elapsed.push(ms);
    return length;
  });
  check(0.001, 0);
  check(0.1, 200);
  assert.equal(check(0.001, 3500), undefined);
  check(0.08, 3600);
  assert.equal(elapsed.at(-1), 0);
  length = 3000;
  assert.equal(check(0.001, 6599), undefined);
  assert.equal(check(0.001, 6600), 'pause');
});

type Heard = { transcript: string };
class Recognition {
  static latest: Recognition;
  lang = '';
  continuous = false;
  interimResults = false;
  aborted = false;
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

/** A microphone with a second listener on this computer, who answers when the test lets it. */
function studio(t: TestContext, browser: object = { SpeechRecognition: Recognition }) {
  t.mock.timers.enable({ apis: ['setTimeout'] });
  const answers: string[] = [];
  const live: string[] = [];
  const states: unknown[] = [];
  const compared: [string, string][] = [];
  const asked: ((text: string) => void)[] = [];
  let notice: Parameters<Ear['open']>[0] = () => undefined;
  let delay: Parameters<Ear['open']>[1];
  let dropped = 0;
  const ear: Ear = {
    open(tell, pause) {
      notice = tell;
      delay = pause;
      return { text: () => new Promise((done) => asked.push(done)), drop: () => dropped++ };
    },
  };
  const voice = browserVoice(
    browser as Parameters<typeof browserVoice>[0],
    (s) => states.push(s),
    (text) => live.push(text),
    () => ear
  );
  return {
    ...{ voice, answers, live, states, compared },
    open: (options: Parameters<typeof voice.listen>[1] = {}) =>
      voice.listen((text) => answers.push(text), {
        ...options,
        compare: (browser, own) => compared.push([browser, own]),
      }),
    wait: (ms: number) => t.mock.timers.tick(ms),
    notice: (event: Parameters<typeof notice>[0]) => notice(event),
    quiet: (ms: number) => {
      assert.equal(typeof delay, 'function');
      return typeof delay === 'function' && delay(ms);
    },
    asked: () => asked.length,
    async reply(text: string) {
      asked.at(-1)!(text);
      await new Promise(setImmediate);
    },
    dropped: () => dropped,
  };
}

test('the better listener has the last word, and the browser shows the words meanwhile', async (t) => {
  const s = studio(t);
  s.open();
  Recognition.latest.hear('w sobotę nie dam rana');
  assert.deepEqual(s.live, ['w sobotę nie dam rana']);
  s.wait(1500);
  assert.deepEqual(s.answers, [], 'it is still being taken down');
  assert.deepEqual(s.states, ['listening']);
  await s.reply('W sobotę nie dam rady.');
  assert.deepEqual(s.answers, ['W sobotę nie dam rady.']);
  assert.deepEqual(s.states, ['listening', null]);
  assert.deepEqual(s.compared, [['w sobotę nie dam rana', 'W sobotę nie dam rady.']]);
  assert.equal(s.dropped(), 1);
});

test('a right answer does not wait for a second opinion', async (t) => {
  const s = studio(t);
  s.open({ complete: (text) => text === 'nie dam rady' });
  Recognition.latest.hear('nie dam rady');
  assert.deepEqual(s.answers, ['nie dam rady']);
  assert.deepEqual(s.states, ['listening', null]);
  await s.reply('Nie dam rady.');
  assert.deepEqual(s.answers, ['nie dam rady'], 'the second listener is only compared');
  assert.deepEqual(s.compared, [['nie dam rady', 'Nie dam rady.']]);
  assert.equal(s.dropped(), 1);
});

test('browser silence and an early end do not cut off a phrase still being recorded', async (t) => {
  const s = studio(t);
  s.open({ phrase: () => 5000 });
  Recognition.latest.hear('Krawlik, Benzie.');
  s.wait(1600);
  Recognition.latest.onend();
  s.wait(3000);
  assert.equal(s.asked(), 0, 'wait for silence at the microphone');
  assert.equal(s.dropped(), 0);
  s.notice('pause');
  await s.reply('Hydraulik będzie dopiero jutro.');
  assert.deepEqual(s.answers, ['Hydraulik będzie dopiero jutro.']);
  assert.equal(s.dropped(), 1);
});

test('a failed local recorder hands an unfinished phrase back to the browser', (t) => {
  const s = studio(t);
  s.open({ phrase: () => 5000 });
  Recognition.latest.hear('Pasuje mi');
  s.notice('refused');
  s.wait(2500);
  assert.deepEqual(s.answers, []);
  s.wait(2500);
  assert.deepEqual(s.answers, ['Pasuje mi']);
  assert.equal(s.asked(), 0);
});

test('a local-only phrase can finish on a clean match before a long pause', async (t) => {
  const s = studio(t, {});
  s.open({ phrase: () => 5000, complete: (text) => text === 'Pasuje mi czwartek.' });
  s.quiet(900);
  await s.reply('Pasuje mi czwartek.');
  assert.deepEqual(s.answers, ['Pasuje mi czwartek.']);
  assert.equal(s.dropped(), 1);
});

test('eight seconds with no voice does not send an empty recording for recognition', (t) => {
  const s = studio(t, {});
  s.open({ phrase: () => 5000 });
  s.notice('silence');
  assert.equal(s.asked(), 0);
  assert.deepEqual(s.states, ['listening', 'silent']);
  assert.deepEqual(s.answers, []);
});

test('the last local partial survives a failed final pass but never crosses a stop', async (t) => {
  const s = studio(t, {});
  s.open({ phrase: () => 5000 });
  s.quiet(1000);
  await s.reply('Pasuje mi');
  s.notice('pause');
  await s.reply('');
  assert.deepEqual(s.answers, ['Pasuje mi']);
  s.open({ phrase: () => 5000, complete: () => true });
  s.quiet(1000);
  s.voice.stop();
  await s.reply('Stale');
  assert.deepEqual(s.answers, ['Pasuje mi']);
});

test('resuming a phrase cancels the visible timer and invalidates a delayed local transcript', async (t) => {
  const s = studio(t, {});
  const times: number[] = [];
  s.open({
    phrase: (text) => (text.split(' ').length < 3 ? 5000 : 3000),
    complete: (text) => text === 'Pasuje mi czwartek.',
    countdown: (ms) => times.push(ms),
  });
  s.quiet(900);
  s.quiet(2000);
  s.quiet(2100);
  assert.deepEqual(times, [3000]);
  s.quiet(0);
  assert.deepEqual(times, [3000, 0]);
  await s.reply('Pasuje mi czwartek.');
  assert.deepEqual(s.answers, []);
  s.quiet(950);
  await s.reply('Pasuje mi wtorek.');
  assert.equal(s.live.at(-1), 'Pasuje mi wtorek.');
  assert.equal(s.quiet(2000), 3000);
  assert.equal(times.at(-1), 1000);
  s.voice.enough();
  assert.equal(times.at(-1), 0);
  await s.reply('Pasuje mi wtorek.');
  assert.deepEqual(s.answers, ['Pasuje mi wtorek.']);
});

test('without an answer in time the words of the browser count', async (t) => {
  const s = studio(t);
  s.open();
  Recognition.latest.hear('nie dam rady');
  s.wait(1500);
  s.wait(13_000);
  await new Promise(setImmediate);
  assert.deepEqual(s.answers, ['nie dam rady']);
});

test('a browser that cannot take down speech has a microphone all the same', async (t) => {
  const s = studio(t, {});
  assert.equal(s.voice.canListen, true);
  s.open();
  s.notice('pause');
  await s.reply('Nie dam rady.');
  assert.deepEqual(s.answers, ['Nie dam rady.']);
  s.open();
  s.notice('silence');
  await s.reply('');
  assert.deepEqual(s.states.slice(2), ['listening', 'silent']);
  s.open();
  s.notice('refused');
  assert.deepEqual(s.states.slice(4), ['listening', 'mic']);
});

test('a browser without a connection to its service leaves the work to the second listener', async (t) => {
  const s = studio(t);
  s.open();
  Recognition.latest.onerror({ error: 'network' });
  Recognition.latest.onend();
  assert.deepEqual(s.states, ['listening']);
  s.notice('pause');
  await s.reply('Nie dam rady.');
  assert.deepEqual(s.answers, ['Nie dam rady.']);
  s.open();
  Recognition.latest.onerror({ error: 'not-allowed' });
  assert.deepEqual(s.states.slice(2), ['listening', 'mic']);
});

test('in a call every pause is told once, and the words shown are the ones that were told', async (t) => {
  const s = studio(t);
  s.open({ stays: true });
  Recognition.latest.hear('cześć pasuję mi');
  s.wait(1500);
  await s.reply('Cześć, pasuje mi.');
  assert.deepEqual(s.answers, ['Cześć, pasuje mi.']);
  assert.equal(s.live.at(-1), 'Cześć, pasuje mi.');
  Recognition.latest.hear('Cześć pasuję mi');
  assert.equal(s.live.at(-1), 'Cześć, pasuje mi.', 'the same words again are not new');
  Recognition.latest.hear('cześć pasuję mi', 'środa');
  assert.equal(s.live.at(-1), 'cześć pasuję mi środa');
  s.wait(1500);
  await s.reply('Cześć, pasuje mi środa.');
  assert.deepEqual(s.answers, ['Cześć, pasuje mi.', 'Cześć, pasuje mi środa.']);
  assert.deepEqual(s.states, ['listening'], 'the microphone stays open');
});

test('a second tap sends what has been said, also when the browser has heard nothing', async (t) => {
  const s = studio(t);
  s.open();
  s.voice.enough();
  await s.reply('Nie dam rady.');
  assert.deepEqual(s.answers, ['Nie dam rady.']);
  s.open();
  s.voice.stop();
  assert.equal(s.dropped(), 2);
  assert.deepEqual(s.answers, ['Nie dam rady.']);
});

test('dictating a longer answer allows a pause between sentences and can still be stopped at once', async (t) => {
  const report = pauses(2800);
  report(0.001, 0);
  report(0.05, 100);
  assert.equal(report(0.001, 1900), undefined);
  assert.equal(report(0.001, 2900), 'pause');
  const s = studio(t);
  s.open({ pause: 2800 });
  Recognition.latest.hear('nie dam rady');
  s.wait(1900);
  assert.equal(s.asked(), 0);
  Recognition.latest.hear('nie dam rady', 'może w piątek');
  s.voice.enough();
  assert.equal(s.asked(), 1);
  await s.reply('Nie dam rady. Może w piątek?');
  assert.deepEqual(s.answers, ['Nie dam rady. Może w piątek?']);
});
