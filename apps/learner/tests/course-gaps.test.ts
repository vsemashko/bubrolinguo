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

/** The places of every form in the tables: „sg 1” is kogo? czego? of one thing. */
const places = new Map<string, Set<string>>();
for (const f of Object.values(forms)) {
  const add = (list: string[] | undefined, name: string) =>
    list?.forEach((cell, i) => {
      for (const x of cell.split('/')) {
        const form = low(x).replace(/ się$/, '');
        places.set(form, (places.get(form) ?? new Set()).add(name + i));
      }
    });
  if (f.kind === 'noun') {
    add(f.sg, 'sg');
    add(f.pl, 'pl');
  } else if (f.kind === 'verb') {
    add(f.now, 'now');
    add(f.past, 'past');
    add(f.order, 'order');
  } else if (f.kind === 'cases') f.cases.forEach((column) => add(column, 'case'));
  else add(f.forms, 'adjective');
}
const placesOf = (form: string) => places.get(form) ?? new Set<string>();

/**
 * Forms that look like another form in the tables: „soli” of „sól”, „premiera” of „premier”. And
 * numbers: „sto” stands where „pięć” does, but has other cases.
 */
const strangers = (
  'soli ciepła długi żyła złom ton Sprzeciw znajomy premiera tysięcy minut tysiąc sto zero ' +
  'paczkę przelew ja ty Czego Co'
).split(' ');
/** Of a pronoun the form itself may be the question: „czym” or „czego”. */
const isPronoun = ({ pl }: { pl: string }) => {
  const own = forms[pl];
  return own?.kind === 'cases' || (own?.kind === 'adjective' && !!own.pointing);
};

test('the ending gives nothing away: all options stand in the same form', () => {
  const odd: string[] = [];
  for (const w of words.filter((w) => !isPronoun(w))) {
    const t = gapOf(w.pl);
    const right = placesOf(low(t.options[t.correct[0]] as string));
    if (!right.size) continue;
    for (const option of t.options) {
      const own = placesOf(low(option as string));
      // Words from outside the course are not in the tables.
      if (!own.size || strangers.includes(option as string)) continue;
      if (![...own].some((p) => right.has(p)))
        odd.push(`${t.id}: ${option} (${t.options[t.correct[0]]}) ${t.context}`);
    }
  }
  assert.deepEqual(odd, []);
});

test('somebody can say the whole sentence, and it is somebody whom the words fit', () => {
  for (const w of words) {
    const t = gapOf(w.pl);
    const whole = (t.context as string).replace(gap, t.options[t.correct[0]] as string);
    assert(canSay(companion(t), whole), t.id + ': ' + companion(t) + ' says ' + whole);
  }
});

test('the right word has no usual place', () => {
  const usual = words.map((w) => gapOf(w.pl).correct[0]);
  for (const i of [0, 1, 2]) assert(usual.filter((n) => n === i).length > usual.length / 5);
});

test('the hint says what the word means, and the answer brings both together', () => {
  const t = gapOf('latarka');
  assert.match(local(t.hint, 'ru'), /фонарик/);
  assert.doesNotMatch(local(t.hint, 'ru'), /latark/);
  assert.match(local(t.why, 'en'), /latarka/);
});
