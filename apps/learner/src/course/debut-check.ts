import { local, type Task } from '../concert/schema.ts';
import { linesOf } from '../concert/tale.ts';

/** What blind judges found in the lessons they liked best: `content/course/lessons.md`. */
const LENGTH = 10;
/** Words in the longest text, a letter or a notice. */
const TEXT = 90;
/** Words to lay, and tiles on the table. */
const [LAID, TABLE] = [10, 13];

const count = (text: string) => (text.match(/[\p{L}\p{N}]+/gu) ?? []).length;
const own = (t: Task) => ['type', 'speak', 'write', 'respond', 'talk'].includes(t.kind);
const free = (t: Task) => ['write', 'respond', 'talk'].includes(t.kind);
const speakers = (t: Task) => linesOf(t).map(([who]) => who);

function longest(t: Task) {
  if (t.kind !== 'choice') return false;
  const sizes = t.options.map((o) => String(o).length);
  const right = sizes[t.correct[0]];
  return sizes.every((n, i) => i === t.correct[0] || n < right);
}

/** What keeps the first performance of a lesson from being one story that ends in speaking. */
export function debutProblems(id: string, tasks: Task[]): string[] {
  const found: string[] = [];
  if (tasks.length !== LENGTH) found.push('needs ten exercises, not ' + tasks.length);
  if (!tasks.slice(0, 2).every((t) => t.kind === 'choice'))
    found.push('begins with two questions about the story');
  const last = tasks.at(-1);
  if (!last || !free(last) || !last.lines?.length)
    found.push('ends with a free answer to a character');
  if (!tasks.slice(0, -1).some((t) => own(t) && !free(t)))
    found.push('needs one line of the learner before the last exercise');
  if (tasks.some((t, i) => i > 1 && t.kind === tasks[i - 1].kind && t.kind === tasks[i - 2].kind))
    found.push('asks the same kind of question three times in a row');
  const told = tasks.filter((t) => speakers(t).length);
  const cast = new Set(told.flatMap(speakers).filter((who) => who !== 'narrator'));
  if (told.length < 5 || cast.size < 2 || cast.size > 4)
    found.push('tells nothing: two to four characters speak in at least five exercises');
  const choices = tasks.filter((t) => t.kind === 'choice');
  if (choices.filter(longest).length > choices.length / 2)
    found.push('the longest option is right too often');
  return [
    ...found.map((p) => id + ': ' + p),
    ...tasks.flatMap((t) => {
      const text = linesOf(t).map(([, line]) => line);
      const words = count([local(t.context ?? '', 'ru'), t.listen ?? '', ...text].join(' '));
      if (words > TEXT) return [t.id + ': has ' + words + ' words to read'];
      if (t.kind !== 'order') return [];
      if (count(t.answers[0]) <= LAID && t.words.length <= TABLE) return [];
      return [t.id + ': too many tiles, ' + t.words.length];
    }),
  ];
}
