import test from 'node:test';
import assert from 'node:assert/strict';
import { formsIn, type Forms } from '../src/course/dictionary.ts';
import { courseWords } from '../src/course/vocabulary.ts';
import { books } from '../src/course/themes/index.ts';
import { topic01 } from '../src/course/topic-01/index.ts';
import { topic02 } from '../src/course/topic-02/index.ts';
import { gap } from '../src/concert/aloud.ts';
import { instant } from '../src/concert/engine.ts';
import { local, type Task } from '../src/concert/schema.ts';
import { canSay } from '../src/concert/tale.ts';
import { companion } from '../src/concert/voice-profiles.ts';

const topics = books([topic01, topic02]);
const words = courseWords(topics);
const forms: Record<string, Forms> = Object.assign({}, ...topics.map((t) => t.forms));
type Choice = Extract<Task, { kind: 'choice' | 'multi' | 'action' }>;
const gapOf = (pl: string) => words.find((w) => w.pl === pl)!.tasks.gap as Choice;
const low = (text: string) => text.toLocaleLowerCase('pl');

test('every word has a sentence in which it is missing', () => {
  assert.deepEqual(
    words.filter((w) => !w.tasks.gap).map((w) => w.pl),
    []
  );
  for (const w of words) {
    const t = gapOf(w.pl);
    assert(typeof t.context === 'string' && t.context.split(gap).length === 2, t.id);
    assert(t.context.length <= 130, t.id + ' is too long for a phone');
    assert.notEqual(low(t.context.replace(gap, '')), low(w.example.replace(/\*.*\*/, '')));
    assert(instant(t), 'one tap answers it');
    assert.deepEqual(t.about, [w.name], 'whoever finds the word knows it');
    assert.equal(t.shows, undefined, 'a picture would give the answer away');
  }
});

test('the options are three different Polish forms, and the right one is a form of the word', () => {
  const odd = words.filter((w) => {
    const t = gapOf(w.pl);
    const options = t.options.map((o) => low(o as string));
    const own = [w.pl, w.pair, ...(w.also ?? [])]
      .flatMap((name) => (name ? [name, ...(forms[name] ? formsIn(forms[name]) : [])] : []))
      .map((form) => low(form));
    // „Się” stands somewhere else, and of an expression sometimes only a part is missing.
    const fits = (form: string) => own.some((x) => (' ' + x + ' ').includes(' ' + form + ' '));
    const [right] = options.splice(t.correct[0], 1);
    return !fits(right) || options.some(fits) || new Set([right, ...options]).size !== 3;
  });
  assert.deepEqual(
    odd.map((w) => w.pl),
    []
  );
});

/** The places of a form in the tables: „sg 1” is kogo? czego? of one thing. */
function placesOf(form: string): Set<string> {
  const found = new Set<string>();
  const add = (list: string[] | undefined, name: string) =>
    list?.forEach((cell, i) => {
      if (cell.split('/').some((x) => low(x).replace(/ się$/, '') === form)) found.add(name + i);
    });
  for (const f of Object.values(forms)) {
    if (f.kind === 'noun') {
      add(f.sg, 'sg');
      add(f.pl, 'pl');
    } else if (f.kind === 'verb') {
      add(f.now, 'now');
      add(f.past, 'past');
      add(f.order, 'order');
    } else add(f.forms, 'adjective');
  }
  return found;
}

/** Forms of words from outside the course that look like another form inside it: „soli” of „sól”. */
const strangers = ['soli', 'ciepła', 'długi'];

test('the ending gives nothing away: all options stand in the same form', () => {
  for (const w of words) {
    const t = gapOf(w.pl);
    const right = placesOf(low(t.options[t.correct[0]] as string));
    if (!right.size) continue;
    for (const option of t.options) {
      const places = placesOf(low(option as string));
      // Words from outside the course are not in the tables.
      if (!places.size || strangers.includes(option as string)) continue;
      assert(
        [...places].some((p) => right.has(p)),
        t.id + ': ' + String(option)
      );
    }
  }
});

test('somebody can say the whole sentence, and it is somebody whom the words fit', () => {
  for (const w of words) {
    const t = gapOf(w.pl);
    const whole = (t.context as string).replace(gap, t.options[t.correct[0]] as string);
    assert(canSay(companion(t), whole), t.id + ': ' + companion(t) + ' says ' + whole);
  }
});

test('the right word has no usual place', () => {
  const places = words.map((w) => gapOf(w.pl).correct[0]);
  for (const i of [0, 1, 2]) assert(places.filter((n) => n === i).length > places.length / 5);
});

test('the hint says what the word means, and the answer brings both together', () => {
  const t = gapOf('latarka');
  assert.match(local(t.hint, 'ru'), /фонарик/);
  assert.doesNotMatch(local(t.hint, 'ru'), /latark/);
  assert.match(local(t.why, 'en'), /latarka/);
});
