import type { Profile } from '../concert/engine.ts';
import { isDue } from '../concert/memory.ts';
import { blocked } from '../concert/pause.ts';
import { bi, type Lesson, type LessonKind, type Task } from '../concert/schema.ts';
import { finished, isWhole, type Topic } from './course.ts';
import { reviewTasks } from './review.ts';

const SIZE = 10;
/** One exercise in two is a dictation, and the others are scenes. */
const DICTATIONS = SIZE / 2;

export type Practice = {
  lesson: Lesson;
  /** How many mistakes are left, or how many expressions are due. */
  count: number;
};

/** The same sentence by ear. It checks listening only, so it does not move an expression on. */
const dictation = (t: Task): Task[] =>
  t.kind === 'order' && t.context && typeof t.context !== 'string'
    ? [
        {
          ...t,
          prompt: bi('Собери то, что слышишь.', 'Build what you hear.'),
          context: undefined,
          about: undefined,
          listen: t.answers[0],
        },
      ]
    : [];

/** The same translation aloud. */
function aloud(t: Task): Task[] {
  if (t.kind === 'speak') return [t];
  if ((t.kind !== 'order' && t.kind !== 'type') || !t.context || typeof t.context === 'string')
    return [];
  const { id, about, context, answers, hint, why } = t;
  const prompt = bi('Скажи вслух по-польски.', 'Say it aloud in Polish.');
  return [{ id, about, context, answers, hint, why, prompt, kind: 'speak' }];
}

/** Lessons beside the path, made of what the learner has already met. */
export function practiceSets(topics: Topic[], p: Profile, now: number): Practice[] {
  const seen = p.seen ?? {};
  const units = topics.flatMap((t) => t.units);
  const spare = units.filter((u) => isWhole(u, p));
  const known = [
    ...units.flatMap((u) => finished(u, p)).flatMap((l) => l.tasks),
    ...spare.flatMap((u) => [...u.reserve, ...(u.extra?.tasks ?? [])]),
  ];
  const oldest = (tasks: Task[]) =>
    tasks
      .filter((t, i) => tasks.findIndex((x) => x.id === t.id) === i)
      .sort((a, b) => (seen[a.id] ?? 0) - (seen[b.id] ?? 0));

  const every = new Map(
    units
      .flatMap((u) => [
        ...u.lessons.flatMap((l) => l.tasks),
        ...u.reserve,
        ...(u.extra?.tasks ?? []),
      ])
      .map((t) => [t.id, t])
  );
  const missed = p.mistakes.flatMap((id) => every.get(id) ?? []);
  const possible = missed.filter((t) => !blocked(t, 'review', p.paused));
  const wrong = (possible.length ? possible : missed).slice(0, SIZE);
  const similar: Task[] = [];
  for (const t of wrong) {
    const like = spare
      .flatMap((u) => u.reserve)
      .find(
        (x) =>
          !seen[x.id] &&
          !p.mistakes.includes(x.id) &&
          !similar.includes(x) &&
          x.about?.some((name) => t.about?.includes(name))
      );
    if (like) similar.push(like);
  }

  const scenes = oldest(known.filter((t) => t.kind === 'choice' && (t.lines || t.listen)));
  const heard = oldest(known.flatMap(dictation));
  const taken = scenes.slice(0, SIZE - Math.min(DICTATIONS, heard.length));
  const listen = heard
    .slice(0, SIZE - taken.length)
    .flatMap((t, i) => [t, ...taken.slice(i, i + 1)])
    .concat(taken.slice(SIZE - taken.length));

  const names = [...new Set(known.flatMap((t) => t.about ?? []))];
  const set = (
    id: string,
    kind: LessonKind,
    actor: Lesson['actor'],
    [ru, en]: [string, string],
    tasks: Task[],
    count = tasks.length
  ): Practice => {
    const title = bi(ru, en);
    return { lesson: { id, kind, actor, title, goal: title, tasks }, count };
  };
  return [
    set(
      'mistakes',
      'review',
      'professor',
      ['Мои ошибки', 'My mistakes'],
      [...wrong, ...similar].slice(0, SIZE),
      missed.length
    ),
    set(
      'recall',
      'review',
      'szarlotka',
      ['Пора вспомнить', 'Due today'],
      reviewTasks(topics, undefined, p, now, (t) => !blocked(t, 'review', p.paused)),
      names.filter((name) => isDue(p, name, now)).length
    ),
    set('listen', 'listen', 'karolina', ['На слух', 'Listening'], listen),
    set(
      'speak',
      'speaking',
      'bociana',
      ['Вслух', 'Speaking'],
      oldest(known.flatMap(aloud)).slice(0, SIZE)
    ),
  ];
}
