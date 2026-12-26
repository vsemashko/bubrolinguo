import assert from 'node:assert/strict';
import test from 'node:test';
import {
  advance,
  arguable,
  currentTask,
  evaluate,
  initial,
  instant,
  lessons,
  modeOf,
  nextIndex,
  placement,
  practice,
  ready,
  restore,
  score,
  start,
  tiles,
  timers,
  tutorRequest,
  type Input,
  type Profile,
  type Session,
} from '../src/concert/engine.ts';
import { actors, isGuest, local, type Label, type Task } from '../src/concert/schema.ts';

const tasks = lessons.flatMap((l) => l.tasks);
const day = '2026-12-24';
const task = (id: string) => tasks.find((t) => t.id === id)!;
const lesson = (id: string) => lessons.find((l) => l.id === id)!;
const pick = (...picks: number[]): Input => ({ picks, text: '', helped: false });
const type = (text: string): Input => ({ ...pick(), text });

function solution(t: Task): Input {
  if ('options' in t) return pick(...(t.kind === 'multi' ? t.correct : [t.correct[0]]));
  if (t.kind === 'pairs') return pick(...t.pairs.map((_, i) => i));
  if (t.kind === 'order') {
    // Match whole tiles. Some tiles contain more than one word.
    let answer = t.answers[0].toLowerCase();
    const picks: number[] = [];
    while (answer) {
      const i = t.words.findIndex(
        (w, index) => !picks.includes(index) && (answer + ' ').startsWith(w.toLowerCase() + ' ')
      );
      assert.notEqual(i, -1, t.id + ' cannot be assembled from the given tiles');
      picks.push(i);
      answer = answer.slice(t.words[i].length).trimStart();
    }
    return pick(...picks);
  }
  if ('answers' in t) return { ...type(t.answers[0]), mode: 'keys' };
  return type(ownWords(t.sample));
}
const ownWords = (sample: string) => 'Moim zdaniem ' + sample;

function answer(profile: Profile, session: Session, input = solution(currentTask(session))) {
  const t = currentTask(session);
  assert(ready(t, input), t.id);
  return advance(profile, { ...session, input }, evaluate(t, input));
}

function checkLabel(value: Label) {
  for (const lang of ['ru', 'en'] as const) assert(local(value, lang).trim());
}

test('the concert has nine three-lesson units with all 101 authored prompts and both support languages', () => {
  const counts = [13, 13, 13, 10, 11, 10, 10, 10, 11];
  const units = counts.map((_, i) => '0' + (i + 1));
  assert.deepEqual(
    lessons.map((l) => l.id),
    units.flatMap((id) => ['a', 'b', 'c'].map((suffix) => id + suffix))
  );
  assert.deepEqual(
    tasks.map((t) => t.id),
    units.flatMap((id, i) =>
      Array.from({ length: counts[i] }, (_, k) => id + '.' + String(k + 1).padStart(2, '0'))
    )
  );
  for (const l of [...lessons, placement, ...practice(initial('ru'), day)]) {
    assert(actors[l.actor]);
    assert(l.tasks.length);
    checkLabel(l.title);
    checkLabel(l.goal);
    for (const t of l.tasks) {
      assert(!t.actor || actors[t.actor]);
      for (const field of [t.prompt, t.hint, t.why]) checkLabel(field);
      if (t.context !== undefined) checkLabel(t.context);
      if (t.listen !== undefined) assert(t.listen.trim());
      for (const [actor, line] of t.lines ?? [])
        assert((actor === 'narrator' || isGuest(actor) || actors[actor]) && line.trim());
      if ('goal' in t) assert(t.sample.trim() && t.goal.trim());
      if ('options' in t) {
        assert(t.correct.length && t.correct.every((i) => t.options[i]));
        for (const opt of t.options) {
          if (typeof opt === 'object' && 'audio' in opt) assert(opt.audio.trim());
          else if (typeof opt === 'object' && 'image' in opt) assert(opt.image);
          else if (typeof opt === 'object' && 'shows' in opt) assert(opt.shows);
          else checkLabel(opt);
        }
      }
      assert.equal(ready(t, type('   ')), false, t.id);
    }
  }
});

test('all lessons can finish with the provided controls and open work stays explicitly unchecked', () => {
  let profile = initial('ru');
  const drafts: Record<string, string> = {};
  for (const [index, l] of lessons.entries()) {
    let session = start(l, profile);
    for (const item of l.tasks) {
      assert.equal(nextIndex(profile), index);
      const t = currentTask(session);
      assert.equal(t.id, item.id);
      ({ profile, session } = answer(profile, session));
      const last = session.log.at(-1)!;
      if ('sample' in t) {
        assert.equal(last.verdict, 'compare', t.id);
        drafts[t.id] = ownWords(t.sample);
      } else {
        assert.equal(last.verdict, 'correct', t.id);
      }
    }
    assert.equal(session.queue.length, 0);
    assert.equal(nextIndex(profile), index + 1);
  }
  assert.equal(profile.completed.length, 27);
  assert.deepEqual(profile.drafts, drafts);
  assert.deepEqual(profile.mistakes, []);
  assert(practice(profile, day).some((l) => l.id === 'daily'));
});

test('single choice, multiple answers, audio alternatives, matching and multi-word tiles enforce their own keys', () => {
  const grade = (id: string, ...picks: number[]) => evaluate(task(id), pick(...picks)).verdict;
  assert.equal(grade('01.01', 0), 'retry');
  assert.equal(grade('01.01', 1), 'correct');
  assert.equal(grade('05.02', 3, 0), 'correct');
  assert.equal(grade('05.02', 0), 'retry');
  assert.equal(grade('05.02', 3, 3), 'retry');
  assert.equal(grade('04.02', 0), 'retry');
  assert.equal(grade('04.02', 2), 'correct');
  assert(!ready(task('02.08'), pick(-1, 1)));
  assert.equal(grade('02.08', 0, 1), 'correct');
  assert.equal(grade('02.08', 1, 0), 'retry');
  assert.equal(grade('01.02', 0, 0, 2), 'retry');
  assert.equal(grade('03.04', 2, 1, 3, 0), 'correct');
  assert.equal(grade('03.04', 2, 1, 3, 3), 'retry');
  assert.equal(grade('01.03', 3, 4, 0, 1), 'correct');
  assert.equal(grade('01.03', 1, 3, 2, 0), 'retry');
});

test('Polish word order, punctuation, numeric variants and missing diacritics are distinct from wrong forms', () => {
  for (const [id, text] of [
    ['08.03', 'WEJDZIE pan!'],
    ['08.03', 'pan wejdzie'],
    ['05.10', '17:55'],
    ['02.02', 'To jest plecak.'],
  ]) {
    assert.equal(evaluate(task(id), type(text)).verdict, 'correct', id);
  }
  assert.deepEqual(evaluate(task('05.08'), type('ze srody na sobote')), {
    verdict: 'correct',
    note: 'marks',
    answer: 'ze środy na sobotę',
  });
  assert.equal(evaluate(task('05.08'), type('ze środy na sobotę')).note, undefined);
  for (const wrong of ['ze środy na sobotą', 'z środy na sobotę', 'ze środy na piątek']) {
    assert.equal(evaluate(task('05.08'), type(wrong)).verdict, 'retry');
  }
});

test('both 08.04 routes are valid, branch after a restart and send matching prompts to the tutor', () => {
  for (const [choice, expected] of [
    [0, /Brama zamknięta/],
    [1, /Mijam piekarnię/],
  ] as const) {
    const p = initial('ru');
    const { session } = answer(p, start(lesson('08b'), p), pick(choice));
    const resumed = restore(JSON.stringify({ ...p, sessions: { '08b': session } }), 'en').sessions[
      '08b'
    ];
    assert.equal(currentTask(resumed).id, '08.05');
    const req = tutorRequest({ ...resumed, input: type('Proszę iść wzdłuż parku.') }, 'en');
    assert.match(req.prompt, expected);
    assert.equal(req.actor, 'professor');
    assert.equal(req.lang, 'en');
    const next = answer(p, resumed);
    assert.equal(next.session.queue[0], '08.06');
    assert.match(tutorRequest(next.session, 'en').history[0].question, expected);
    const drafts = practice(next.profile, day).find((l) => l.id === 'drafts')!;
    const review = tutorRequest(start(drafts, next.profile), 'en');
    assert.match(review.prompt, expected);
    assert.equal(review.actor, req.actor);
    assert.equal(review.goal, req.goal);
  }
});

test('a retry is queued after other exercises and only a later unaided success clears the mistake', () => {
  let profile = initial('en');
  let session = start(lesson('01a'), profile);
  ({ profile, session } = answer(profile, session, pick(0)));
  assert.deepEqual(session.queue, ['01.02', '01.03', '01.04', '01.05', '01.01']);
  assert.deepEqual(profile.mistakes, ['01.01']);
  for (let i = 0; i < 5; i++) ({ profile, session } = answer(profile, session));
  assert.deepEqual(profile.completed, ['01a']);
  assert.deepEqual(profile.mistakes, ['01.01']);
  const missed = practice(profile, day).find((l) => l.id === 'mistakes')!;
  const review = start(missed, profile);
  assert.deepEqual(answer(profile, review, { ...pick(1), helped: true }).profile.mistakes, [
    '01.01',
  ]);
  const fixed = answer(profile, review, pick(1)).profile;
  assert.deepEqual(fixed.mistakes, []);
  assert.deepEqual(fixed.completed, ['01a']);
  assert(!practice(fixed, day).some((l) => l.id === 'mistakes'));
});

test('compare stores drafts, restores unsent edits and only a checked answer removes the corresponding draft', () => {
  const p = initial('en');
  const first = answer(p, start(lesson('04c'), p), type('Zmień godzinę na 18.30.'));
  const second = answer(first.profile, first.session, type('Naprzeciwko szatni.'));
  const pending = practice(second.profile, day).find((l) => l.id === 'drafts')!;
  const saved = start(pending, second.profile);
  assert.equal(saved.input.text, 'Zmień godzinę na 18.30.');
  saved.input.text = 'Zostaw piątek, zmień godzinę na 18.30.';
  const restored = restore(
    JSON.stringify({ ...second.profile, sessions: { drafts: saved }, last: 'drafts' }),
    'ru'
  );
  assert.equal(restored.lang, 'en');
  assert.deepEqual(restored.sessions.drafts.input, saved.input);
  const checked = advance(restored, restored.sessions.drafts, {
    verdict: 'correct',
    feedback: 'Dobrze!',
  });
  assert.deepEqual(checked.profile.drafts, { '04.09': 'Naprzeciwko szatni.' });
  assert.equal(checked.session.input.text, 'Naprzeciwko szatni.');
  assert.deepEqual(checked.profile.completed, []);
});

test('adaptive 05c selections, ordinary practice and timed challenges keep their own progress', () => {
  const p = initial('ru');
  assert.equal(start(lesson('05c'), p).queue.length, 4);
  for (const [mistake, selected] of [
    ['04.01', '05.08'],
    ['03.02', '05.09'],
    ['02.10', '05.10'],
  ]) {
    assert.deepEqual(start(lesson('05c'), { ...p, mistakes: [mistake] }).queue, [
      selected,
      '05.11',
    ]);
  }
  const sets = practice(p, day);
  assert(!sets.some((l) => l.id === 'daily'));
  for (const id of ['words', 'listen', 'speak', ...Object.keys(timers)]) {
    const l = sets.find((x) => x.id === id)!;
    assert(l.tasks.length);
    assert(!l.tasks.some((t) => t.id.startsWith('J')));
    if (timers[id]) assert(start(l, p).deadline);
    let s = start(l, p, { timed: false });
    assert.equal(s.deadline, undefined);
    let profile = p;
    for (const t of l.tasks) {
      assert.equal(currentTask(s).id, t.id);
      ({ profile, session: s } = answer(profile, s));
    }
    assert.deepEqual(profile.completed, []);
    assert.equal(nextIndex(profile), 0);
  }
});

test('placement resumes with the same score and unlocks 04a at 8/10 only after all ten answers', () => {
  for (const expected of [7, 8, 10]) {
    let profile = initial('ru');
    let session = start(placement, profile);
    for (let i = 0; i < 10; i++) {
      if (i === 5) {
        const input = solution(currentTask(session));
        const result = evaluate(currentTask(session), input);
        profile = restore(
          JSON.stringify({ ...profile, sessions: { jump: { ...session, input, result } } }),
          'en'
        );
        session = profile.sessions.jump;
        assert.equal(score(session), 5);
        assert.deepEqual(session.result, result);
      }
      assert.equal(profile.skipped, false);
      const input = solution(currentTask(session));
      if (i === 9 && expected < 10) input.picks = [0];
      else if (i >= expected) input.helped = true;
      ({ profile, session } = answer(profile, session, input));
    }
    assert.deepEqual(session.queue, []);
    assert.equal(score(session), expected);
    assert.equal(profile.skipped, expected >= 8);
    assert.equal(nextIndex(profile), expected >= 8 ? 9 : 0);
    assert.deepEqual(profile.completed, []);
    assert.deepEqual(profile.mistakes, []);
  }
});

test('preview never alters completion, mistakes, drafts or placement access', () => {
  const p: Profile = {
    ...initial('ru'),
    mistakes: ['01.01'],
    completed: ['01b'],
    drafts: { '04.08': 'Piątek ma zostać.' },
    draftTask: { '04.08': task('04.08') },
  };
  const before = structuredClone(p);
  for (const l of [lesson('01a'), lesson('04c'), placement]) {
    let profile = p;
    let session = start(l, profile, { preview: true });
    if (l.id === '01a') ({ profile, session } = answer(profile, session, pick(0)));
    for (let i = 0; session.queue.length && i <= l.tasks.length; i++) {
      ({ profile, session } = answer(profile, session));
    }
    assert.equal(session.queue.length, 0);
    assert.deepEqual(profile, before, l.id);
  }
});

test('one tap answers a plain choice, while recordings wait to be heard', () => {
  assert(instant(task('01.01')));
  assert(!instant(task('04.02')));
  assert(!instant(task('05.02')));
});

test('longer typed answers can be built from tiles, short and gap answers cannot', () => {
  const t = task('04.04');
  const words = tiles(t);
  assert.equal(modeOf(t, type('')), 'bank');
  const picks: number[] = [];
  for (const w of ['Przenosimy', 'spotkanie', 'z', 'wtorku', 'na', 'środę'])
    picks.push(words.findIndex((x, i) => x === w && !picks.includes(i)));
  assert.equal(evaluate(t, pick(...picks)).verdict, 'correct');
  assert.equal(evaluate(t, pick(...picks.toReversed())).verdict, 'retry');
  assert.equal(modeOf(task('05.06'), type('')), 'keys');
  assert(tiles(task('05.06')).length > 5);
  for (const id of ['03.02', '05.08', '01.05']) assert.deepEqual(tiles(task(id)), [], id);
});

test('tiles can be typed instead, with the same forgiveness as any typed answer', () => {
  const keys = (text: string): Input => ({ ...type(text), mode: 'keys' });
  assert.equal(evaluate(task('01.03'), keys('moge dopiero po szostej')).note, 'marks');
  assert.equal(evaluate(task('01.03'), keys('Mogę dopiero po siódmej')).verdict, 'retry');
});

test('an accepted wording is remembered and a wrong form comes back in practice', () => {
  const p = initial('ru');
  const s = {
    ...start(lesson('05b'), p),
    queue: ['05.06'],
    input: type('Przesiądź się koło szkoły'),
  };
  const learned = advance(p, s, { verdict: 'correct', learn: true }).profile;
  assert.equal(evaluate(task('05.06'), s.input).verdict, 'retry');
  assert.equal(evaluate(task('05.06'), s.input, learned.accepted!['05.06']).verdict, 'correct');
  const input = type('Przy szkoła przesiądź się do tramwaju');
  const graded = evaluate(task('05.06'), input);
  assert.equal(graded.note, 'form');
  assert.deepEqual(advance(p, { ...s, input }, graded).profile.mistakes, ['05.06']);
});

test('a model answer is accepted at once, but a conversation still gets a reply', () => {
  const written = tasks.find((t) => t.kind === 'write')!;
  const spoken = tasks.find((t) => t.kind === 'talk')!;
  if (!('sample' in written) || !('sample' in spoken)) throw Error();
  assert.equal(evaluate(written, type(written.sample)).verdict, 'correct');
  assert.equal(evaluate(spoken, type(spoken.sample)).verdict, 'compare');
});

test('only another wording is worth asking about, never a gap, a dictation or tiles', () => {
  const words = type('Zmień tramwaj koło szkoły');
  assert(arguable(task('05.06'), words));
  assert(arguable(task('01.08'), words));
  assert(!arguable(task('05.08'), words));
  assert(!arguable(task('04.04'), { ...words, mode: 'keys' }));
  assert(!arguable(task('05.06'), { ...words, mode: 'bank' }));
  assert.match(
    tutorRequest({ ...start(lesson('05b'), initial('ru')), queue: ['05.06'], input: words }, 'ru')
      .goal,
    /Przy szkole/
  );
});

const order = (words: string[], answers: string[]): Task => ({
  id: 'x',
  kind: 'order',
  prompt: '',
  hint: '',
  why: '',
  words,
  answers,
});

test('in a sentence of tiles every mark counts: a tile is never a slip of the finger', () => {
  const t = order(['Mam', 'szczerą', 'szczera', 'nadzieję'], ['Mam szczerą nadzieję.']);
  assert.equal(evaluate(t, pick(0, 1, 3)).verdict, 'correct');
  assert.equal(evaluate(t, pick(0, 2, 3)).verdict, 'retry');
});

test('tiles have no punctuation, so the punctuation of the key does not matter', () => {
  const words = ['Rudek', 'się', 'przesłyszał', 'śledź', 'nie', 'miedź', 'o', '17:30'];
  const t = order(words, ['Rudek się przesłyszał: „śledź”, nie „miedź” – o 17:30!']);
  assert.equal(evaluate(t, pick(0, 1, 2, 3, 4, 5, 6, 7)).verdict, 'correct');
});
