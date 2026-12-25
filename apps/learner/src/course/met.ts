import type { Task } from '../concert/schema.ts';
import { gap } from '../concert/aloud.ts';
import { linesOf } from '../concert/tale.ts';
import { firstTasks, type Topic, type Unit } from './course.ts';
import { formsIn } from './dictionary.ts';

/** Words only, with a space at both ends, so that a whole word can be looked for. */
const plain = (text: string) =>
  ' ' + (text.toLocaleLowerCase('pl').match(/[\p{L}\p{N}]+/gu) ?? []).join(' ') + ' ';

/** All the right Polish of an exercise. A wrong option has not taught anybody a word. */
function polishOf(t: Task): string {
  const right =
    'options' in t
      ? t.correct.map((i) => t.options[i])
      : 'answers' in t
        ? [t.answers[0]]
        : 'pairs' in t
          ? t.pairs.map(([pl]) => pl)
          : [t.sample];
  const said = right.filter((text) => typeof text === 'string');
  const read = [t.prompt, t.context]
    .filter((text) => typeof text === 'string')
    .map((text) => text.replace(gap, said[0] ?? ''));
  return [...read, t.listen ?? '', ...linesOf(t).map(([, line]) => line), ...said]
    .map(plain)
    .join('|');
}

const done = new WeakMap<Unit, Record<string, string>>();

/**
 * The lesson in which the learner meets each word of a unit: the first one that uses it in any form
 * the first time it is played. Other units are not searched, because there the same letters may be
 * another word: „piec” is a stove here and to bake there. What only the later rounds use comes with
 * the last lesson, so a finished unit has brought all of its words.
 */
export function metIn(unit: Unit, forms: Topic['forms'] = {}): Record<string, string> {
  const known = done.get(unit);
  if (known) return known;
  const texts = unit.lessons.map((l) => firstTasks(l).map(polishOf).join('|'));
  const every = (name?: string) =>
    name
      ? [name, ...(forms[name] ? formsIn(forms[name]) : [])]
          // „Się” often stands somewhere else in the sentence.
          .map((form) => plain(form.replace(/ się$/, '')))
      : [];
  const at = (list: string[]) =>
    texts.findIndex((text) => list.some((form) => text.includes(form)));
  const met = Object.fromEntries(
    (unit.vocabulary ?? []).map((word): [string, string | undefined] => {
      // The word itself, then the expression it belongs to, then the other verb of the pair.
      const phrases = (unit.expressions[word.about ?? word.pl] ?? []).map(plain);
      const found = [every(word.pl), phrases, every(word.pair)].map(at).find((i) => i >= 0);
      return [word.pl, (unit.lessons[found ?? -1] ?? unit.lessons.at(-1))?.id];
    })
  );
  // A list of words without lessons has nothing to bring them.
  const result = Object.fromEntries(
    Object.entries(met).filter((entry): entry is [string, string] => !!entry[1])
  );
  done.set(unit, result);
  return result;
}
