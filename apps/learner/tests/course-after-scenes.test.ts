import assert from 'node:assert/strict';
import test from 'node:test';
import {
  advance,
  currentTask,
  evaluate,
  initial,
  start,
  tutorRequest,
} from '../src/concert/engine.ts';
import { needs } from '../src/concert/pause.ts';
import { speechFirst } from '../src/concert/dictation.ts';
import { local, type Lesson } from '../src/concert/schema.ts';
import { canSay, names, playersOf } from '../src/concert/tale.ts';
import { afterScene } from '../src/course/after-scenes.ts';
import { addressed } from '../src/course/check.ts';
import { path } from '../src/course/course.ts';
import { topic01 } from '../src/course/topic-01/index.ts';
import { topic02 } from '../src/course/topic-02/index.ts';

const topics = [topic01, topic02];
const course = path(topics);
const scenes = course.filter((l) => l.kind === 'story' || l.kind === 'radio');

test('every story and broadcast offers its own optional exercise outside the course path', () => {
  const ids = new Set(course.map((lesson) => lesson.id));
  assert.equal(scenes.length, 20);
  for (const source of scenes) {
    const before = structuredClone(source);
    const extra = afterScene(source);
    assert(extra, source.id);
    assert.deepEqual(afterScene(source), extra);
    assert.deepEqual(source, before);
    assert.equal(extra.id, 'after-' + source.id);
    assert(!ids.has(extra.id));
    ids.add(extra.id);
    assert.equal(extra.tasks.length, 1);
    const [task] = extra.tasks;
    assert.equal(task.id, extra.id + '.01');
    assert.equal(task.part, 'own');
    const story = source.kind === 'story';
    assert.equal(extra.kind, story ? 'speaking' : 'writing');
    assert.equal(task.kind, story ? 'respond' : 'write');
    assert.equal(speechFirst(task), story);
    assert.equal(
      needs(task, extra.kind, 'speak'),
      false,
      'a speaking pause keeps a typed alternative'
    );
    assert.equal(needs(task, extra.kind, 'listen'), false);
    assert.equal(afterScene(extra), undefined);
  }
});

test('other lessons, unknown scenes and a mismatched kind have no follow-up', () => {
  for (const l of course.filter((l) => !scenes.includes(l))) assert.equal(afterScene(l), undefined);
  for (const l of scenes) {
    assert.equal(afterScene({ ...l, kind: l.kind === 'radio' ? 'story' : 'radio' }), undefined);
    for (const id of ['t03u1l2', 'constructor', '__proto__'])
      assert.equal(afterScene({ ...l, id }), undefined);
  }
});

const words = (text: string) => text.toLocaleLowerCase('pl').match(/\p{L}+/gu) ?? [];
test('the prompts work in both languages and the model answers practise a real unit expression', () => {
  const samples = new Set<string>();
  for (const unit of topics.flatMap((t) => t.units)) {
    for (const source of unit.lessons.filter((l) => scenes.includes(l))) {
      const extra = afterScene(source)!;
      const [t] = extra.tasks;
      assert('sample' in t);
      for (const label of [extra.title, extra.goal, t.prompt, t.hint, t.why]) {
        assert.match(local(label, 'ru'), /[а-яё]/i, t.id);
        assert.doesNotMatch(local(label, 'ru'), addressed, t.id);
        assert.match(local(label, 'en'), /[a-z]/i, t.id);
        assert.doesNotMatch(local(label, 'en'), /[а-яё]/i, t.id);
      }
      assert.doesNotMatch(t.sample, /[а-яё]|___/i, t.id);
      assert.match(t.sample, /[ąćęłńóśźż]/i, t.id);
      assert.equal(t.actor, extra.actor);
      // The writer's own name belongs in a signature.
      assert(canSay(extra.actor, t.sample.split('\nZ poważaniem\n')[0]), t.id);
      assert(!samples.has(t.sample), t.id);
      samples.add(t.sample);
      assert.equal(t.about?.length, 1);
      const forms = unit.expressions[t.about![0]];
      assert(forms, t.id);
      const sample = ' ' + words(t.sample).join(' ') + ' ';
      assert(
        forms.some((form) => sample.includes(' ' + words(form).join(' ') + ' ')),
        t.id
      );
      if (source.kind === 'story') {
        assert(playersOf(source.tasks).includes(extra.actor), t.id);
        assert.match(local(t.prompt, 'ru'), names[extra.actor], t.id);
        assert(local(t.prompt, 'en').toLowerCase().includes(extra.actor), t.id);
        for (const lang of ['ru', 'en'] as const) assert.match(local(t.prompt, lang), /20–40/);
        assert(words(t.sample).length >= 35 && words(t.sample).length <= 70, t.id);
      }
    }
  }
});

test('the last broadcasts lead beyond a short message to a complaint and a reasoned opinion', () => {
  const writing = (id: string) => {
    const [t] = afterScene(course.find((l) => l.id === id)!)!.tasks;
    assert(t.kind === 'write');
    return t;
  };
  assert.match(writing('t01u2l4').sample, /Drodzy Klienci/);
  assert.match(writing('t01u4l4').sample, /Szanowni Państwo/);
  assert.match(writing('t02u2l4').goal, /complaint/i);
  const last = writing('t02u5l4');
  assert.match(last.goal, /opinion/i);
  assert(words(last.sample).length > words(writing('t01u1l4').sample).length * 2);
});

test('a scene can be answered, checked later or sent to the tutor without affecting path completion', () => {
  for (const l of scenes) {
    const extra: Lesson = afterScene(l)!;
    const profile = { ...initial('ru'), completed: [l.id] };
    const s = start(extra, profile);
    const t = currentTask(s);
    assert('sample' in t);
    const answer = { ...s, input: { ...s.input, text: t.sample } };
    const result = evaluate(t, answer.input);
    assert.equal(result.verdict, 'correct');
    const done = advance(profile, answer, result, course);
    assert.deepEqual(done.profile.completed, [l.id]);
    assert.equal(done.session.queue.length, 0);
    const own = { ...s, input: { ...s.input, text: 'Piszę to własnymi słowami.' } };
    const request = tutorRequest(own, 'en');
    assert.equal(request.goal, t.goal);
    assert.equal(request.answer, own.input.text);
    assert.equal(request.conversation, false);
    const offline = advance(profile, own, { verdict: 'compare' }, course);
    assert.equal(offline.profile.drafts[t.id], own.input.text);
    assert.deepEqual(offline.profile.completed, [l.id]);
  }
});
