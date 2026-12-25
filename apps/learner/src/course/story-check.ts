import { gap } from '../concert/aloud.ts';
import type { Lesson, Stage, Task } from '../concert/schema.ts';
import { everybodyOn, isActor, linesOf, names, playersOf } from '../concert/tale.ts';

export const FACT = ['Prawda', 'Fałsz'];
/** The third answer of the state exam: the text does not say. */
export const UNKNOWN = 'Nie wiadomo';
export const isFact = (t: Task) =>
  t.kind === 'choice' && t.options.some((o) => FACT.includes(String(o)));
/** The right option is all of the next line. */
const isNext = ({ fill }: Task) => !!fill && !fill[1].replace(gap, '');
const isGap = (t: Task) => !!t.fill && !isNext(t);

const [SHORT, LONG] = [22, 34];

/** Nobody appears out of nothing: the narrator says who comes, and only those speak who are there. */
function stageProblems(l: Lesson): string[] {
  const found: string[] = [];
  let stage: Stage | undefined;
  for (const t of l.tasks)
    for (const [who, text, next] of linesOf(t)) {
      if (next) {
        const before = stage ? everybodyOn(stage) : [];
        const come = everybodyOn(next).filter((actor) => !before.includes(actor));
        const silent = come.filter((actor) => who !== 'narrator' || !names[actor].test(text));
        if (silent.length) found.push(t.id + ': the narrator does not announce ' + silent.join());
        stage = next;
      }
      if (isActor(who) && !(stage && everybodyOn(stage).includes(who)))
        found.push(t.id + ': ' + who + ' speaks, but is not there');
    }
  return found;
}

/** What makes a story easy to follow, with questions that are not all the same. */
export function storyProblems(l: Lesson): string[] {
  const questions = l.tasks.slice(0, -1);
  const last = l.tasks.at(-1);
  const lines = l.tasks.flatMap(linesOf);
  const found: string[] = [];
  if (lines.length < SHORT || lines.length > LONG)
    found.push(`has ${lines.length} lines, ${SHORT}-${LONG} expected`);
  const begun = lines[0]?.[0] === 'narrator' && !!lines[0][2];
  if (!begun) found.push('begins without a narrator who sets the stage');
  if (lines.filter(([who]) => who === 'narrator').length < 4) found.push('needs more narration');
  if (playersOf(l.tasks).length > 4) found.push('has more than four players');
  if (questions.length < 5 || questions.length > 6 || !questions.every((t) => t.part === 'context'))
    found.push('needs five or six questions');
  if (!questions.some(isNext)) found.push('never asks for the next line');
  if (!questions.some(isGap)) found.push('never asks for a missing word');
  if (!questions.some(isFact)) found.push('never asks what is true or false');
  if (last?.kind !== 'pairs' || last.pairs.length < 4 || last.pairs.length > 5)
    found.push('does not end with four or five pairs');
  return [
    ...found.map((p) => l.id + ': ' + p),
    ...(begun ? stageProblems(l) : []),
    ...questions.filter((t) => !t.lines?.length).map((t) => t.id + ': has no lines of its own'),
    ...questions
      .filter((t) => t.fill && t.fill[1].split(gap).length !== 2)
      .map((t) => t.id + ': the line to complete needs one gap'),
  ];
}
