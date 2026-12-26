import assert from 'node:assert/strict';
import test from 'node:test';
import {
  advance,
  arguable,
  currentTask,
  enter,
  evaluate,
  initial,
  modeOf,
  pause,
  progress,
  ready,
  restore,
  resume,
  score,
  start,
  tiles,
} from '../src/concert/engine.ts';
import { slipsOf } from '../src/concert/finish/finish-facts.ts';
import { sameWords, split } from '../src/concert/grade.ts';
import { needs, PAUSE, readInstead } from '../src/concert/pause.ts';
import { local, type Lesson, type Task } from '../src/concert/schema.ts';
import { path, tasksOf } from '../src/course/course.ts';
import { targets } from '../src/course/listening.ts';
import { topic01 } from '../src/course/topic-01/index.ts';
import { topic02 } from '../src/course/topic-02/index.ts';
import { compose, renew } from '../src/course/variety.ts';

const course = path([topic01, topic02]);
const ordinary = course.filter((l) => l.debut);
const profile = initial('ru');
const now = 6000000;
const written = (l: Lesson, t: Task) => currentTask({ ...start(l, profile), queue: [t.id] });
const recording = (t: Task) => t.lines?.map(([, s]) => s) ?? [t.listen!];

test('one question about meaning and one short transcription per ordinary lesson, at every level', () => {
  const marked = new Set<string>();
  for (const l of ordinary) {
    const first = compose(l, profile);
    const later = [l, ...[0, 1, 2].map((n) => ({ ...l, tasks: l.variants!.map((row) => row[n]) }))];
    for (const round of [first, ...later]) {
      const audio = round.tasks.filter((t) => needs(t, round.kind, 'listen'));
      assert.equal(audio.length, 2, round.id);
      const scenes = audio.filter((t) => !t.transcribe);
      assert.equal(scenes.length, 1, round.id);
      assert.equal(written(round, scenes[0]).kind, 'choice');
      if (round !== first)
        assert(new Set(scenes[0].lines?.map((x) => x[0])).size >= 2, scenes[0].id);
      const source = audio.find((t) => t.transcribe)!;
      const task = written(round, source);
      marked.add(task.id);
      assert(task.kind === 'type' && task.transcribe, source.id);
      const { line: index, word, meaning } = task.transcribe;
      const line = recording(source)[index];
      assert(line, source.id);
      assert.deepEqual(recording(task), recording(source));
      assert.equal(task.answers.length, 1);
      const target = task.answers[0];
      if (word) {
        assert.equal(target, word);
        assert.equal(split(word).length, 1, source.id);
        assert.equal(split(line).filter((w) => sameWords(w, word)).length, 1, source.id);
        assert.equal(typeof task.context, 'string');
        const mask = String(task.context);
        assert.equal(mask.split('___').length, 2, source.id);
        assert(!split(mask).includes(split(word)[0]), source.id);
        assert.equal(mask.includes('„'), mask.includes('”'), source.id);
        assert(split(mask).length >= 2, source.id);
        assert(mask.length <= 135, source.id);
      } else {
        assert.equal(target, line);
        assert(split(line).length >= 2 && split(line).length <= 7, source.id);
        assert.equal(task.context, undefined);
      }
      assert.equal(tiles(task).length, 0);
      assert.equal(modeOf(task, { text: '', picks: [], helped: false }), 'keys');
      for (const lang of ['ru', 'en'] as const) {
        assert(local(task.prompt, lang) && local(task.hint, lang));
        assert(local(meaning, lang));
        assert.equal(local(task.why, lang), local(meaning, lang));
      }
      const input = { text: target.toLocaleUpperCase('pl') + '!', picks: [], helped: false };
      assert(ready(task, input));
      assert.equal(evaluate(task, input).verdict, 'correct', source.id);
      const wrong = { ...input, text: 'inny zupełnie tekst' };
      assert(!arguable(task, wrong));
      assert.equal(evaluate(task, wrong, [wrong.text]).verdict, 'retry');
      assert(!ready(task, { ...input, text: '   ' }));
      assert.equal(readInstead(source).kind, 'choice');
    }
  }
  assert.deepEqual([...marked].sort(), Object.keys(targets).sort());
});

test('a listening pause swaps a dictation for the original reading question without revealing the answer', () => {
  const l = compose(ordinary[0], profile);
  const raw = l.tasks.find((t) => t.transcribe)!;
  const s = {
    ...start(l, profile),
    queue: [raw.id],
    input: { text: 'Jaki', mode: 'keys' as const, picks: [], helped: false },
  };
  const t = currentTask(s);
  assert(t.kind === 'type');
  assert.equal(t.answers[0], 'Jaki ząb?');
  assert.equal(evaluate(t, { ...s.input, text: 'Jaki zab' }).note, 'marks');
  const restored = restore(JSON.stringify({ ...profile, sessions: { [l.id]: s } }), 'ru').sessions[
    l.id
  ];
  assert.deepEqual(currentTask({ ...restored, lesson: renew(restored.lesson, ordinary[0]) }), t);
  assert.equal(restored.input.text, 'Jaki');
  const out = pause(profile, s, 'listen', now, course);
  assert.equal(out.leave, false);
  assert.deepEqual(progress(out.session), progress(s));
  const alt = currentTask(out.session);
  assert(alt.kind === 'choice' && raw.kind === 'choice');
  assert.deepEqual(alt.options, raw.options);
  assert.equal(alt.transcribe, undefined);
  assert.equal(out.session.input.text, '');
  assert(!out.session.input.helped);
  assert.deepEqual(currentTask(s, true), alt);
  const quiet = enter({ ...profile, paused: { listen: now + PAUSE } }, start(l, profile), now);
  assert.equal(written(quiet.session.lesson, raw).kind, 'choice');
  assert.equal(quiet.session.queue.length, 10);
  const input = { ...out.session.input, picks: alt.correct };
  const done = advance(out.profile, { ...out.session, input }, evaluate(alt, input), course);
  assert(!done.session.log[0].helped);
  assert(done.profile.completed.includes(l.id));
});

test('a missing word comes from the actual recording and the wrong word returns on retry', () => {
  const l = compose(ordinary.find((l) => l.id === 't01u2l1')!, profile);
  const raw = l.tasks.find((t) => t.transcribe)!;
  const s = { ...start(l, profile), queue: [raw.id] };
  const t = currentTask(s);
  assert(t.kind === 'type');
  assert.equal(t.answers[0], 'dopiero');
  const input = { ...s.input, text: 'już' };
  const r = evaluate(t, input);
  assert.equal(r.verdict, 'retry');
  const retry = advance(profile, { ...s, input }, r, course);
  assert.deepEqual(retry.profile.mistakes, [raw.id]);
  assert.equal(currentTask(retry.session).kind, 'type');
  assert.equal(retry.session.input.text, '');
  assert.equal(evaluate(t, { ...input, text: 'dopiero' }).verdict, 'correct');
});

test('every retake has two distinct voices and the dictation never needs a translation', () => {
  for (const l of ordinary) {
    for (const t of tasksOf(l).filter((t) => t.transcribe))
      assert(t.kind === 'choice' && t.byEar && !t.fill, t.id);
    for (const roll of [0.01, 0.23, 0.55, 0.92]) {
      const later = compose(
        l,
        { ...profile, completed: [l.id], seen: { [l.debut![0].id]: 1 } },
        () => roll
      );
      const sound = later.tasks.filter((t) => t.byEar);
      assert(new Set(sound[0].lines?.map((line) => line[0])).size >= 2, l.id);
      assert.equal(written(later, sound[1]).kind, 'type', l.id);
    }
  }
});

test('a different spoken word or form is not a typo, and a Polish keyboard is optional', () => {
  for (const [id, near, plain] of [
    ['t01u3l1.s01', 'pączki', 'paczki'],
    ['t02u1l6.07b', 'włączony', 'wylaczony'],
    ['t01u4l3.s09', 'pisałam', 'pisalem'],
    ['t01u1l1.s09', 'Jaki ząbek?', 'Jaki zab'],
    ['t01u2l3.s06', 'Jeszcze nie.', 'Juz nie!'],
  ]) {
    const raw = ordinary.flatMap(tasksOf).find((t) => t.id === id)!;
    const task = written({ ...ordinary[0], tasks: [raw] }, raw);
    const grade = (text: string) => evaluate(task, { text, picks: [], helped: false }, [near]);
    assert.equal(grade(near).verdict, 'retry', id);
    assert.equal(grade(plain).verdict, 'correct', id);
  }
});

test('a submitted answer keeps its format through a pause, a reload and the mistake recap', () => {
  const l = compose(ordinary[0], profile);
  const raw = l.tasks.find((t) => t.transcribe)!;
  const s = { ...start(l, profile), queue: [raw.id] };
  const t = currentTask(s);
  assert(t.kind === 'type' && raw.kind === 'choice');
  const input = { ...s.input, text: 'Czyj ząb?' };
  const result = evaluate(t, input);
  assert.equal(result.verdict, 'retry');
  const paused = { ...profile, paused: { listen: now + PAUSE } };
  const graded = enter(paused, { ...s, result, input }, now).session;
  assert.deepEqual(currentTask(graded), t);
  const wrong = advance(profile, graded, result, course);
  const quiet = pause(wrong.profile, wrong.session, 'listen', now, course);
  const choice = currentTask(quiet.session);
  assert(choice.kind === 'choice');
  const picked = { ...quiet.session.input, picks: choice.correct };
  const checked = { ...quiet.session, input: picked, result: evaluate(choice, picked) };
  const reloaded = resume(checked, renew(checked.lesson, ordinary[0]));
  assert.deepEqual(currentTask(reloaded), choice);
  const done = advance(quiet.profile, reloaded, checked.result, course);
  assert.equal(score(done.session), 1);
  const [mistake] = slipsOf(done.session, 'ru');
  assert.equal(mistake.text?.[1], 'Jaki ząb?');
  assert.equal(mistake.why, 'Какой зуб?');
  assert.equal(enter(paused, done.session, now).session.queue.length, 0);
});

test('a choice shown on audio failure stays selected and earns credit even when the sound returns', () => {
  const l = compose(ordinary[0], profile);
  const raw = l.tasks.find((t) => t.transcribe)!;
  const s = { ...start(l, profile), queue: [raw.id] };
  const reading = currentTask(s, true);
  assert(reading.kind === 'choice');
  const input = { ...s.input, picks: reading.correct };
  const checked = { ...s, input, result: evaluate(reading, input) };
  assert.deepEqual(currentTask(resume(checked, l)), reading);
  const done = advance(profile, checked, checked.result, course);
  assert.equal(score(done.session), 1);
  assert.equal(done.profile.paused, undefined);
  assert.equal(done.session.log[0].helped, false);
  const other = { ...s, input: { ...input, picks: [(reading.correct[0] + 1) % 3] } };
  const wrong = advance(profile, other, evaluate(reading, other.input), course);
  assert.equal(slipsOf(wrong.session, 'en')[0].why, local(reading.why, 'en'));
});
