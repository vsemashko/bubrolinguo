import { isGuest, type Lesson, type Task } from '../concert/schema.ts';
import { isActor, linesOf } from '../concert/tale.ts';
import type { Unit } from './course.ts';
import { isFact } from './story-check.ts';

/** `content/course/lessons.md`, “A broadcast is one story”. */
const PIECES = 6;
const PAIRS = 4;
/** Lines and words of a piece, and words of a whole broadcast. */
const LINES = [3, 7];
const WORDS = [45, 100];
const TOTAL = [330, 520];
/** Nobody gives a reason or a condition in fewer words. */
const THOUGHT = 20;
/** Expressions of the unit that are heard, if it has so many. */
const HEARD = 4;

const plain = (text: string) =>
  ' ' + (text.toLocaleLowerCase('pl').match(/[\p{L}\p{N}]+/gu) ?? []).join(' ') + ' ';
const count = (text: string) => plain(text).trim().split(' ').filter(Boolean).length;
const outside = (n: number, [least, most]: number[]) => n < least || n > most;

const said = (t: Task) =>
  linesOf(t)
    .map(([, line]) => line)
    .join(' ');
const people = (t: Task) => [
  ...new Set(
    linesOf(t)
      .map(([who]) => who)
      .filter(isActor)
  ),
];

function longest(t: Task) {
  if (t.kind !== 'choice' || isFact(t)) return false;
  const sizes = t.options.map((o) => String(o).length);
  return sizes.every((n, i) => i === t.correct[0] || n < sizes[t.correct[0]]);
}

function pairProblems(t: Task, talk: string): string[] {
  if (t.kind !== 'pairs') return [];
  const found: string[] = [];
  if (t.pairs.length !== PAIRS) found.push('needs four pairs');
  if (t.lines?.length) found.push('nobody speaks before the first piece');
  for (const [pl] of t.pairs)
    if (typeof pl !== 'string' || !talk.includes(plain(pl)))
      found.push('nobody says "' + String(pl) + '"');
  return found;
}

function pieceProblems(t: Task, first: Task): string[] {
  const lines = linesOf(t);
  if (!lines.length) return ['has no lines of its own'];
  const found: string[] = [];
  const words = count(said(t));
  if (outside(lines.length, LINES))
    found.push(`has ${lines.length} lines, ${LINES.join('-')} expected`);
  if (outside(words, WORDS)) found.push(`has ${words} words, ${WORDS.join('-')} expected`);
  if (lines.some(([who]) => who === 'narrator')) found.push('a broadcast has no narrator');
  if (!people(t).some((who) => people(first).includes(who)))
    found.push('nobody from the first piece speaks');
  if (longest(t)) found.push('the longest option is the right one');
  return found;
}

/** What keeps a broadcast from being one story that can be followed by ear. */
export function radioProblems(l: Lesson, expressions: Unit['expressions']): string[] {
  const pieces = l.tasks.filter((t) => t.kind !== 'pairs');
  const found: string[] = [];
  // The six original pieces carry the plot. A live call gets its own question.
  const calls = pieces.filter((t) => linesOf(t).some(([who]) => isGuest(who)));
  const story = pieces.filter((t) => !calls.includes(t));
  if (l.tasks.length !== PIECES + 1 + calls.length || !pieces.every((t) => t.part === 'context'))
    found.push('needs seven tasks, the pairs and six questions');
  else if (l.tasks[0].kind !== 'pairs') found.push('needs the pairs first');
  if (calls.length > 1) found.push('only one call from a new listener per show');
  for (const call of calls) {
    const voices = linesOf(call).map(([who]) => who);
    const callers = voices.filter(isGuest);
    if (new Set(callers).size !== 1 || callers.length < 2 || people(call).length !== 1)
      found.push('a caller must have a conversation with a member of the cast');
    if (call === pieces[0] || call === pieces.at(-1))
      found.push('keep the opening and the ending with the cast');
  }

  const every = story.flatMap(people);
  const cast = [...new Set(every)];
  const times = (who: string) => every.filter((x) => x === who).length;
  const guests = cast.filter((who) => times(who) === 1).length;
  if (outside(cast.length - guests, [2, 3]) || guests > 1)
    found.push('needs the same two or three people, and one more may ring in once');

  const lines = story.flatMap(linesOf);
  const thinkers = new Set(lines.filter(([, x]) => count(x) >= THOUGHT).map(([who]) => who));
  if (thinkers.size < 2) found.push('needs two people who develop a thought');

  const facts = pieces.filter(isFact).length;
  if (outside(facts, [1, 2])) found.push('asks once or twice what is true or false');
  for (const place of [0, 1, 2]) {
    const n = pieces.filter((t) => t.kind === 'choice' && t.correct[0] === place).length;
    if (n > PIECES / 2) found.push('the key is in place ' + (place + 1) + ' in ' + n + ' pieces');
  }

  const talk = plain(story.map(said).join(' '));
  const names = Object.keys(expressions);
  const silent = names.filter((name) => !expressions[name].some((x) => talk.includes(plain(x))));
  if (names.length - silent.length < Math.min(HEARD, names.length))
    found.push('leaves out too much of what the unit teaches: ' + silent.join(', '));

  const own = l.tasks.flatMap((t) =>
    (t.kind === 'pairs' ? pairProblems(t, talk) : pieceProblems(t, pieces[0])).map(
      (p) => t.id + ': ' + p
    )
  );
  const total = count(talk);
  if (!found.length && !own.length && outside(total, TOTAL))
    found.push(`has ${total} words, ${TOTAL.join('-')} expected`);
  return [...found.map((p) => l.id + ': ' + p), ...own];
}
