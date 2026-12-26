import {
  currentTask,
  modeOf,
  question,
  said,
  type Profile,
  type Session,
  type Verdict,
} from '../concert/engine.ts';
import { isDue, remember } from '../concert/memory.ts';
import { bi, type Lesson, type Task } from '../concert/schema.ts';
import { afterScene } from './after-scenes.ts';
import { about } from './author.ts';
import { continuation } from './continuations.ts';
import { tasksOf, type Topic } from './course.ts';

/** At the curtain call use the learner's own answer. Later, let them play both turns afresh. */
export function followUp(source: Lesson, p: Profile, done?: Session): Lesson | undefined {
  if (done?.preview || !p.completed.includes(source.id)) return;
  const next = afterScene(source) ?? continuation(source);
  if (!next) return;
  const saved = p.sessions[next.id];
  if (saved) return saved.lesson;
  const first = source.debut?.at(-1);
  if (!first || !('sample' in first)) return next;
  const answer = done?.log.findLast((a) => a.id === first.id)?.text;
  const [last] = next.tasks;
  const previous = answer && { question: question(first, p.lang).slice(0, 2000), answer };
  return {
    ...next,
    tasks: previous ? [{ ...last, previous }] : [first, { ...last, follows: first.id }],
  };
}

/** Practice is available even for lessons finished before these follow-ups were added. */
export const practiceAfter = (lessons: Lesson[], p: Profile) =>
  lessons
    .flatMap((l) => followUp(l, p) ?? [])
    .sort((a, b) => Number(!!p.sessions[b.id]) - Number(!!p.sessions[a.id]));

/** Which expressions the learner produced. An example in the key is not evidence of use. */
export function rememberAnswer(
  topics: Topic[],
  p: Profile,
  s: Session,
  result: Verdict,
  now: number
) {
  const t = currentTask(s);
  const { verdict } = result;
  if (s.preview || verdict === 'compare') return p;
  const own = (t.byVoice || t.part === 'own') && modeOf(t, s.input) !== 'bank';
  if (!('sample' in t) && !own) return remember(p, t, verdict, now);
  if (verdict === 'correct' && s.input.helped) return p;
  if (s.lesson.kind === 'call') return p;
  const unit = topics
    .flatMap((topic) => topic.units)
    .find((u) => t.id.replace(/^after-/, '').startsWith(u.id));
  const applied = result.note === 'form' ? 'retry' : verdict;
  const names = unit && applied === 'correct' ? about(unit.expressions)(said(t, s.input)) : t.about;
  return remember(p, { ...t, about: names }, applied, now, t.id);
}

/** Ask for the same expression in a different context, preferably one never met before. */
export function transfer(topics: Topic[], p: Profile, now: number): Lesson | undefined {
  if (p.sessions.transfer) return p.sessions.transfer.lesson;
  const due = Object.entries(p.memory ?? {})
    .filter(([name, entry]) => entry.from && isDue(p, name, now))
    .sort(([, a], [, b]) => a.due - b.due);
  if (!due.length) return;
  const units = topics
    .flatMap((t) => t.units)
    .filter((u) => u.lessons.some((l) => p.completed.includes(l.id)));
  const tasks: Task[] = [];
  for (const [name, { from }] of due) {
    const unit = units.find((u) => Object.hasOwn(u.expressions, name));
    if (!unit || tasks.some((t) => t.about?.includes(name))) continue;
    const pool = [
      ...unit.reserve,
      ...unit.lessons.flatMap((l) => (p.completed.includes(l.id) ? tasksOf(l) : l.tasks)),
    ].filter(
      (t) =>
        t.id !== from &&
        !tasks.some((picked) => picked.id === t.id) &&
        t.about?.includes(name) &&
        !t.listen &&
        !t.branch &&
        (t.kind === 'type' || (t.kind === 'order' && t.context && typeof t.context !== 'string'))
    );
    const first = pool.sort((a, b) => (p.seen?.[a.id] ?? 0) - (p.seen?.[b.id] ?? 0))[0];
    if (!first || !('answers' in first)) continue;
    tasks.push({
      ...first,
      kind: 'flash',
      part: 'own',
      byVoice: true,
      prompt: first.kind === 'order' ? bi('Скажи по-польски.', 'Say it in Polish.') : first.prompt,
    });
    if (tasks.length === 5) break;
  }
  if (!tasks.length) return;
  return {
    id: 'transfer',
    actor: 'karolina',
    kind: 'review',
    tasks,
    title: bi('В другой ситуации', 'A different situation'),
    goal: bi(
      'Вспомни знакомые выражения без подсказок.',
      'Recall familiar expressions without hints.'
    ),
  };
}

/** Reuse one of the review's two open slots. A learner's existing mistakes keep their places. */
export function withTransfer(tasks: Task[], recall: Lesson | undefined, p: Profile): Task[] {
  if (!recall) return tasks;
  const place = tasks.findLastIndex((t) => t.part === 'own' && !p.mistakes.includes(t.id));
  if (place < 0) return tasks;
  const next = recall.tasks.find(
    (candidate) => !tasks.some((t, i) => i !== place && t.id === candidate.id)
  );
  return next ? tasks.map((t, i) => (i === place ? next : t)) : tasks;
}
