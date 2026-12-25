import test from 'node:test';
import assert from 'node:assert/strict';
import {
  clock,
  heard,
  interrupted,
  leaves,
  missed,
  nextLine,
  nodded,
  open,
  pickedUp,
  poked,
  react,
  replied,
  resumed,
  retyped,
  review,
  sent,
  spoken,
  takesAnswer,
  taskShown,
  visible,
  waved,
  type Call,
  type Said,
} from '../src/concert/call/call-steps.ts';
import {
  callWords,
  everyPhrase,
  greeting,
  reaction,
  tickled,
  unheard,
} from '../src/concert/call/call-phrases.ts';
import { framed, isFlat, isShort, isTight, room, toFloor } from '../src/concert/call/call-frame.ts';
import { advance, initial, start, type Session, type Verdict } from '../src/concert/engine.ts';
import { actors, bi, type Actor, type Lesson, type Task } from '../src/concert/schema.ts';
import { glossParts } from '../src/concert/words.ts';

const turn = (n: number, line: string, sample: string): Task => ({
  id: 't01u1v.0' + n,
  kind: 'talk',
  prompt: bi('Ответь.', 'Answer.'),
  lines: [['karolina', line]],
  sample,
  goal: 'Any answer.',
  hint: bi('Pasuje mi…', 'Pasuje mi…'),
  why: bi('Pasuje mi + что?', 'Pasuje mi + what?'),
});
const lesson: Lesson = {
  id: 't01u1v',
  kind: 'call',
  actor: 'karolina',
  title: bi('Каролина звонит', 'Karolina is calling'),
  goal: bi('Договорись о встрече.', 'Agree on a time.'),
  tasks: [
    turn(1, 'Kiedy masz czas?', 'Pasuje mi czwartek.'),
    turn(2, 'A o której?', 'O szóstej.'),
    turn(3, 'To gdzie się spotkamy?', 'Pod biblioteką.'),
  ],
  bye: 'No to do zobaczenia!',
};
const fresh = () => start(lesson, initial('ru'));
const praise: Verdict = { verdict: 'correct', feedback: 'Звучит естественно.', reply: 'Czwartek!' };

/** The session as it is saved after an answer. */
function answered(s: Session, text: string, verdict = praise) {
  return advance(initial('ru'), { ...s, input: { ...s.input, text } }, verdict, []).session;
}
/** Everything the character has to say, one line after another. */
function listenTo(call: Call) {
  const lines: string[] = [];
  while (call.step === 'speaking') {
    lines.push(call.lines[call.at][1]);
    call = spoken(call);
  }
  return { lines, call };
}

test('a call rings, then the character speaks first and the learner answers', () => {
  let call = open(fresh());
  assert.equal(call.step, 'ringing');
  assert.deepEqual(call.said, [], 'nothing has been said yet');
  assert.equal(spoken(call), call, 'a late end of a line changes nothing');
  call = pickedUp(call, fresh());
  assert.equal(call.step, 'speaking');
  assert.deepEqual(call.said, [{ actor: 'karolina', text: 'Kiedy masz czas?' }]);
  call = spoken(call);
  assert.equal(call.step, 'turn');
});

test('what was heard waits for a moment, goes off and gets a reaction with the next line', () => {
  const s = fresh();
  let call = spoken(pickedUp(open(s), s));
  call = heard(call, 'Pasuje mi czwartek');
  assert.equal(call.step, 'sending');
  assert.equal(call.heard, 'Pasuje mi czwartek');
  assert.equal(call.said.length, 1, 'it can still be changed');
  assert.equal(call.cue, undefined, 'it puts away what it was listening with');
  call = nodded(call);
  assert.equal(call.cue?.act, 'correct', 'and shows that it has heard something');
  call = sent(call, 'Pasuje mi czwartek');
  assert.equal(call.step, 'thinking');
  assert.deepEqual(call.said.at(-1), { text: 'Pasuje mi czwartek' });
  call = replied(call, s, praise);
  assert.equal(call.step, 'speaking');
  assert.equal(call.said.at(-1)!.text, 'Czwartek!', 'the next line has not begun');
  const { lines, call: after } = listenTo(call);
  assert.deepEqual(lines, ['Czwartek!', 'A o której?']);
  assert.equal(after.step, 'turn');
  assert.equal(after.said.at(-1)!.text, 'A o której?');
});

test('after the last answer the character says goodbye, waves and hangs up', () => {
  let s = fresh();
  for (const text of ['W czwartek', 'O szóstej']) s = answered(s, text);
  assert.equal(s.queue.length, 1);
  const { lines, call } = listenTo(replied(sent(open(s), 'Pod biblioteką'), s, praise));
  assert.deepEqual(lines, ['Czwartek!', 'No to do zobaczenia!']);
  assert.equal(call.step, 'waving');
  assert.equal(call.cue?.act, 'welcome');
  assert.equal(waved(call).step, 'over');
  assert.equal(waved(spoken(pickedUp(open(fresh()), fresh()))).step, 'turn', 'only at the end');
});

test('a call without last words of its own ends with a goodbye of the character', () => {
  const bare = { ...lesson, bye: undefined, tasks: lesson.tasks.slice(0, 1) };
  const s = start(bare, initial('ru'));
  const { lines } = listenTo(replied(sent(open(s), 'Cześć'), s, praise));
  assert.equal(lines.length, 2);
  assert(lines[1].length > 5);
  assert.notEqual(lines[1], lesson.bye);
});

test('coming back is ring-free: a greeting and the line that waits for an answer', () => {
  const s = answered(fresh(), 'W czwartek');
  const { lines, call } = listenTo(open(s));
  assert.deepEqual(lines, [greeting('karolina'), 'A o której?']);
  assert.equal(call.step, 'turn');
});

test('a call that was left before the first answer rings again', () => {
  assert.equal(open(fresh()).step, 'ringing');
});

test('a call that was left during the goodbye only says goodbye', () => {
  let s = fresh();
  for (const text of ['W czwartek', 'O szóstej']) s = answered(s, text);
  const { lines, call } = listenTo(open({ ...s, result: praise }));
  assert.deepEqual(lines, [greeting('karolina'), 'No to do zobaczenia!']);
  assert.equal(call.step, 'waving');
});

test('speech that was not understood is no mistake, and the character asks only once', () => {
  const s = fresh();
  let call = spoken(pickedUp(open(s), s));
  const question = call.said;
  call = missed(call, 'karolina');
  assert.equal(call.step, 'speaking');
  assert.equal(call.said.at(-1)!.text, unheard);
  call = spoken(call);
  assert.equal(call.step, 'turn');
  assert.deepEqual(call.said, question, 'the question is back, it still waits for an answer');
  const again = missed(call, 'karolina');
  assert.equal(again.step, 'turn');
  assert.equal(again.said.length, call.said.length);
  assert.equal(again.missed, 2);
  const next = replied(sent(again, 'W czwartek'), s, praise);
  assert.equal(next.missed, 0, 'a new turn, a new chance');
});

test('every tap on the character starts a scene, and the third time it says what it thinks', () => {
  const s = fresh();
  let call = spoken(pickedUp(open(s), s));
  const question = call.said;
  const seen = new Set([call.cue!.id]);
  for (let i = 0; i < 2; i++) {
    call = poked(call, 'karolina', true);
    assert.equal(call.step, 'turn');
    assert(!seen.has(call.cue!.id), 'the same scene can come again');
    seen.add(call.cue!.id);
  }
  call = poked(call, 'karolina', true);
  assert.equal(call.said.at(-1)!.text, tickled('karolina'));
  assert(taskShown(call), 'the task is still the same');
  assert.deepEqual(spoken(call).said, question, 'the question waits for an answer again');
  assert.deepEqual(interrupted(call).said, question);
  const busy = poked(
    poked(poked(spoken(call), 'karolina', true), 'karolina', true),
    'karolina',
    false
  );
  assert.equal(busy.step, 'turn', 'it does not talk while the learner speaks');
  assert.equal(poked(pickedUp(open(s), s), 'karolina', true).step, 'speaking');
});

test('while it says goodbye nothing is asked any more', () => {
  const last = { ...fresh(), queue: fresh().queue.slice(-1) };
  const reacting = replied(sent(spoken(pickedUp(open(last), last)), 'Pa'), last, praise);
  assert(!leaves(reacting), 'first it reacts to the answer');
  const bye = spoken(reacting);
  assert(leaves(bye) && leaves(spoken(bye)) && leaves(waved(spoken(bye))));
  const s = fresh();
  assert(!leaves(pickedUp(open(s), s)) && !leaves({ ...open(s), step: 'over' }), 'hung up early');
});

test('what was heard can be taken back into the text field', () => {
  const s = fresh();
  const call = retyped(heard(spoken(pickedUp(open(s), s)), 'Pasuje mi czwartek'));
  assert.equal(call.step, 'turn');
  assert.equal(call.heard, '');
  assert.equal(call.said.length, 1);
});

test('who goes on after a pause is listened to again, and nothing has gone off', () => {
  const s = fresh();
  const pause = nodded(heard(spoken(pickedUp(open(s), s)), 'Cześć!'));
  const call = resumed(pause, 'Cześć! Pasuje mi');
  assert.equal(call.step, 'turn');
  assert.equal(call.cue, undefined, 'it stops nodding');
  assert.deepEqual(call.said, [{ actor: 'karolina', text: 'Kiedy masz czas?' }]);
  assert.equal(resumed(pause, 'cześć!'), pause, 'the browser has only gone over the same words');
  assert.equal(resumed(pause, ''), pause, 'the microphone is closed');
  const quiet = spoken(pickedUp(open(s), s));
  assert.equal(resumed(quiet, 'Pasuje mi'), quiet, 'it is listening anyway');
});

test('the learner may cut in, and the rest of the lines can be read', () => {
  const s = fresh();
  const speaking = replied(sent(spoken(pickedUp(open(s), s)), 'W czwartek'), s, praise);
  const call = interrupted(speaking);
  assert.equal(call.step, 'turn');
  assert.deepEqual(
    call.said.slice(-2).map((x) => x.text),
    ['Czwartek!', 'A o której?']
  );
  assert.equal(interrupted(call), call);
});

test('an answer is welcome at any time, except while the character thinks or says goodbye', () => {
  const s = fresh();
  const speaking = pickedUp(open(s), s);
  assert(!takesAnswer(open(s)), 'it still rings');
  assert(takesAnswer(speaking) && takesAnswer(spoken(speaking)));
  assert(takesAnswer(heard(speaking, 'W czwartek')), 'a correction');
  assert(!takesAnswer(sent(speaking, 'W czwartek')));
  const last = { ...s, queue: s.queue.slice(-1) };
  assert(!takesAnswer(replied(sent(speaking, 'Pa'), last, praise)));
});

test('the task of a turn shows up with its line, not during the reaction before it', () => {
  const s = fresh();
  const first = pickedUp(open(s), s);
  assert(taskShown(first));
  assert(taskShown(spoken(first)));
  const thinking = sent(spoken(first), 'W czwartek');
  assert(!taskShown(thinking));
  const reacting = replied(thinking, s, praise);
  assert(!taskShown(reacting));
  assert(taskShown(spoken(reacting)));
  const back = open(answered(s, 'W czwartek'));
  assert(!taskShown(back), 'the greeting');
  const silent = missed(spoken(first), 'karolina');
  assert(taskShown(silent), 'the task is still the same');
});

test('the tutor learns which line comes next, and at the end the goodbye', () => {
  let s = fresh();
  assert.equal(nextLine(s), 'A o której?');
  s = answered(s, 'W czwartek');
  assert.equal(nextLine(s), 'To gdzie się spotkamy?');
  assert.equal(nextLine(answered(s, 'O szóstej')), 'No to do zobaczenia!');
});

test('the tutor writes the reaction and hears the whole turn', async () => {
  let asked: Record<string, unknown> = {};
  const s = { ...fresh(), input: { picks: [], text: ' W czwartek ', helped: false } };
  const post = async (body: object) => {
    asked = { ...body };
    return { verdict: 'retry', feedback: 'Не хватает часа.', reply: 'Czwartek!' };
  };
  assert.deepEqual(await react(s, 'ru', post), {
    // A call never goes back, so a weak answer moves it on too.
    verdict: 'correct',
    feedback: 'Не хватает часа.',
    reply: 'Czwartek!',
  });
  assert.equal(asked.answer, 'W czwartek');
  assert.equal(asked.next, 'A o której?');
  assert.equal(asked.conversation, true);
  assert.equal(asked.actor, 'karolina');
});

test('without the tutor the character reacts in its own way and the call goes on', async () => {
  const s = fresh();
  const own = { verdict: 'compare', reply: reaction('karolina', 0) };
  assert.deepEqual(await react(s, 'ru'), own, 'no server');
  assert.deepEqual(await react(s, 'ru', async () => null), own, 'it refuses');
  assert.deepEqual(await react(s, 'ru', async () => ({ verdict: 'correct', feedback: 'Ок' })), own);
  assert.deepEqual(await react(s, 'ru', async () => ({ ...praise, reply: '  ' })), own);
  assert.deepEqual(await react(s, 'ru', () => Promise.reject(Error('offline'))), own);
  let signal: AbortSignal | undefined;
  const slow = (_: object, s: AbortSignal) => {
    signal = s;
    return new Promise(() => undefined);
  };
  assert.deepEqual(await react(s, 'ru', slow, { patience: 20 }), own, 'it is too slow');
  assert(signal?.aborted, 'nobody waits for the late answer');
  const { call } = listenTo(
    replied(sent(spoken(pickedUp(open(s), s)), 'Cześć'), s, own as Verdict)
  );
  assert.equal(call.step, 'turn');
});

test('without the tutor the character answers what it has heard, if the call says how', async () => {
  const replies: Task['replies'] = [
    ['@day', '{}? Odważnie!'],
    ['', 'Dobra!'],
  ];
  const tasks = lesson.tasks.map((t, i) => (i ? t : { ...t, replies }));
  const s = start({ ...lesson, tasks }, initial('ru'));
  const say = (text: string) => ({ ...s, input: { ...s.input, text } });
  assert.equal((await react(say('Pasuje mi czwartek'), 'ru')).reply, 'Czwartek? Odważnie!');
  assert.equal((await react(say('Nie wiem'), 'ru')).reply, 'Dobra!');
  const post = async () => praise;
  assert.equal(
    (await react(say('W piątek'), 'ru', post)).reply,
    'Czwartek!',
    'the tutor knows best'
  );
});

test('a question that was taken back is cancelled at once', async () => {
  const taken = new AbortController();
  let signal: AbortSignal | undefined;
  const slow = (_: object, s: AbortSignal) => {
    signal = s;
    return new Promise(() => undefined);
  };
  const reply = react(fresh(), 'ru', slow, { signal: taken.signal });
  taken.abort();
  assert.equal((await reply).verdict, 'compare');
  assert(signal?.aborted);
});

test('every character has two or three reactions of its own, one after another', () => {
  const all = (Object.keys(actors) as Actor[]).map((actor) => {
    const own = [0, 1, 2].map((n) => reaction(actor, n));
    assert(new Set(own).size >= 2, actor);
    assert.equal(reaction(actor, 3), own[0], actor);
    return own;
  });
  assert.equal(new Set(all.flat()).size, all.flat().length, 'nobody talks like somebody else');
});

test('every word a character can say without the script opens its translation', () => {
  for (const text of everyPhrase) {
    const parts = glossParts(text, { ...lesson, glossary: undefined }, lesson.tasks[0], callWords);
    const plain = parts.filter((p) => !p.key && /\p{L}/u.test(p.text)).map((p) => p.text);
    assert.deepEqual(plain, [], text);
  }
  for (const [key, pair] of Object.entries(callWords)) {
    assert(
      everyPhrase.some((text) => text.toLocaleLowerCase('pl').includes(key)),
      key + ' is never said'
    );
    assert(pair.every((s) => s.trim()));
  }
});

test('two or three bubbles stay on the screen, fewer when they are long', () => {
  const said = (...texts: string[]): Said[] =>
    texts.map((text, i) => (i % 2 ? { text } : { actor: 'karolina', text }));
  const phone = { rows: 7, chars: 30 };
  const texts = (all: Said[], space = phone) =>
    visible(all, space).flatMap((x) => (x.gone ? [] : x.text));
  assert.deepEqual(texts(said('a', 'b', 'c', 'd')), ['b', 'c', 'd']);
  assert.deepEqual(texts(said('a', 'b', 'c', 'd'), { rows: 0, chars: 30 }), ['d']);
  const line =
    'Czekaj, patrzę… Mam okienko tylko w niedzielę o jedenastej w nocy. Dasz radę wtedy?';
  assert.deepEqual(texts(said('Pasuje mi czwartek po pracy', 'O!', line)), ['O!', line]);
  assert.deepEqual(texts(said('O!', line), { rows: 5, chars: 30 }), [line]);
  assert.deepEqual(texts(said('O!', line), { rows: 5, chars: 48 }), ['O!', line], 'a laptop');
  const long = 'x'.repeat(240);
  assert.deepEqual(texts(said('a', 'b', long)), [long], 'the current line is always there');
  assert.deepEqual(visible([], phone), []);
  assert.deepEqual(
    visible(said('a', 'b', 'c', 'd'), phone).map((x) => [x.id, x.gone]),
    [
      [0, true],
      [1, false],
      [2, false],
      [3, false],
    ],
    'a bubble keeps its identity while it moves up, and the one that leaves can fade'
  );
  assert(!visible(said('a', 'b'), phone).some((x) => x.gone), 'nothing has left yet');
});

test('the review sets what was said beside a better way to say it', () => {
  let s = answered(fresh(), 'Pasuje mi czwartek');
  s = answered(s, 'O szósta', { verdict: 'compare', reply: 'Mhm!' });
  const [first, second] = review(s);
  assert.equal(review(s).length, 2);
  assert.deepEqual(first.asked, ['karolina', 'Kiedy masz czas?']);
  assert.equal(first.text, 'Pasuje mi czwartek');
  assert.equal(first.note, 'Звучит естественно.');
  assert.equal(second.note, undefined, 'without the tutor there is the sample');
  assert.equal(second.sample, 'O szóstej.');
  assert.deepEqual(second.why, bi('Pasuje mi + что?', 'Pasuje mi + what?'));
});

test('the character fills the picture, and its thought and its paws stay on the screen', () => {
  for (const [width, height] of [
    [320, 568],
    [390, 780],
    [430, 932],
    [1000, 820],
  ]) {
    const calm = framed({ width, height });
    assert(calm.top >= 0 && calm.top + calm.size <= height, 'the head is not cut off');
    const { left, size, shift, scale } = framed({ width, height }, 'thinks');
    assert.equal(left, calm.left);
    assert(left + shift + size * 0.985 * scale <= width - 7, width + ' × ' + height);
    // The eyes are near the middle of the drawing.
    assert(left + shift + size * 0.38 * scale > 0, 'the face is still there');
    const wave = framed({ width, height }, 'reaches');
    const at = (x: number) => wave.left + wave.shift + size * x * wave.scale;
    // Nobody stretches out a paw further than this.
    assert(at(0.105) >= 0 && at(0.895) <= width, width + ' × ' + height);
  }
  assert.equal(framed({ width: 1000, height: 820 }, 'thinks').scale, 1, 'there is room enough');
});

test('the subtitles have the room between the chin and the keys', () => {
  const phone = { width: 390, height: 780 };
  assert.deepEqual(room(phone, 200), { rows: 7, chars: 30 });
  assert.equal(room(phone, 270)?.rows, 4, 'a text field takes a part of it');
  assert(room({ width: 1000, height: 820 }, 200)!.chars > 40);
  assert.equal(room({ width: 320, height: 500 }, 300)?.rows, 0, 'only the last line');
  const small = { width: 375, height: 553 };
  assert(isShort(small) && !isShort(phone), 'the bars of a browser take a lot from a small phone');
  assert(room(small, 160)!.chars > room(phone, 200)!.chars, 'smaller letters');
  assert.equal(room({ width: 375, height: 293 }, 190), undefined, 'a slice of a bubble is no help');
});

test('on a phone that lies on its side the character stands beside the subtitles', () => {
  const lying = { width: 844, height: 390 };
  assert(isFlat(lying) && isShort(lying));
  assert(!isFlat({ width: 390, height: 450 }), 'a keyboard is open');
  const { left, top, size } = framed(lying);
  assert(left + size / 2 < 844 * 0.3);
  assert(top >= 0 && top + size <= 390);
  assert(room(lying, 160)!.rows >= 3, 'the chin is not in the way');
});

test('at the goodbye the character steps down to its floor, and the face stays in the picture', () => {
  for (const [width, height] of [
    [390, 780],
    [375, 553],
    [1000, 820],
    [1440, 800],
  ]) {
    const { top, size } = framed({ width, height });
    const down = toFloor({ width, height });
    assert(down >= 0 && top + down + size * 0.56 < height * 0.7, width + ' × ' + height);
  }
  assert(toFloor({ width: 390, height: 780 }) > 60, 'it stood in front of the wall');
  assert.equal(toFloor({ width: 844, height: 390 }), 0, 'there one sees the feet all the time');
});

test('when the keyboard of a phone is open, the keys move together', () => {
  assert(isTight({ width: 390, height: 450 }) && isTight({ width: 844, height: 190 }));
  assert(!isTight({ width: 375, height: 553 }) && !isTight({ width: 844, height: 390 }));
});

test('the clock of a call', () => {
  assert.equal(clock(0), '0:00');
  assert.equal(clock(9_999), '0:09');
  assert.equal(clock(134_000), '2:14');
  assert.equal(clock(3_600_000), '60:00');
});
