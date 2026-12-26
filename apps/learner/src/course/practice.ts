import type { Profile } from '../concert/engine.ts';
import { blocked } from '../concert/pause.ts';
import { bi, type Lesson, type LessonKind, type Task } from '../concert/schema.ts';
import { companion } from '../concert/voice-profiles.ts';
import { finished, isWhole, route, tasksOf, type Topic } from './course.ts';
import { practiceAfter } from './production.ts';
import { START } from './variety.ts';
import { courseWords, wordCounts } from './vocabulary.ts';
import { wordLesson } from './word-lesson.ts';

const SIZE = 10;
/** One exercise in two is a dictation, and the others are scenes. */
const DICTATIONS = SIZE / 2;

export type Practice = {
  lesson: Lesson;
  /** How many mistakes are left, or how many words are due. */
  count: number;
};

/** The place in a lesson that an exercise and its variants share. */
const place = (t: Task) => t.id.replace(/[a-z]$/, '');
/** A number that is always the same for an exercise and says nothing about where it stands. */
const lot = (t: Task) =>
  Math.imul(
    [...t.id].reduce((n, c) => (n * 31 + c.charCodeAt(0)) >>> 0, 7),
    2654435761
  ) >>> 0;

/**
 * The same sentence by ear. It checks listening only, so it does not move an expression on and is an
 * exercise of its own. Only what was said is right.
 */
const dictation = (t: Task): Task[] =>
  t.kind === 'order' && t.context && typeof t.context !== 'string'
    ? [
        {
          ...t,
          id: 'ear.' + t.id,
          answers: [t.answers[0]],
          prompt: bi('Собери то, что слышишь.', 'Build what you hear.'),
          context: undefined,
          about: undefined,
          listen: t.answers[0],
        },
      ]
    : [];

/** Keep a short utterance whole, together with its translation and accepted alternatives. */
function aloud(t: Task) {
  if (t.kind !== 'order' && t.kind !== 'type' && t.kind !== 'speak') return [];
  if (!t.context || typeof t.context === 'string') return [];
  const { id, level, about, context, answers, hint, why } = t;
  const [line] = answers;
  if (line.length > 50 || line.split(/\s+/).length > 6 || /[.!?…]\s*\S/.test(line)) return [];
  const prompt = bi('Скажи вслух по-польски.', 'Say it aloud in Polish.');
  return [{ id, level, about, context, answers, hint, why, prompt, kind: 'speak' as const }];
}

/** Repeating a recording is separate from recalling the expression without it. */
function repeat(t: ReturnType<typeof aloud>[number]): Task {
  const listen = t.answers[0];
  return {
    id: 'repeat.' + t.id,
    kind: 'speak',
    actor: companion(t),
    level: t.level,
    prompt: bi('Послушай и повтори.', 'Listen and repeat.'),
    listen,
    answers: [listen],
    hint: t.hint,
    why: t.why,
  };
}

/** Lessons beside the path, made of what the learner has already met. */
export function practiceSets(topics: Topic[], p: Profile, now: number): Practice[] {
  const seen = p.seen ?? {};
  const units = route(topics).sections.map(({ unit }) => unit);
  const spare = units.filter((u) => isWhole(u, p));
  const fits = (t: Task) => Math.abs((t.level ?? 2) - (p.level ?? START)) < 1.5;
  const known = [
    ...units.flatMap((u) => finished(u, p)).flatMap(tasksOf),
    ...spare.flatMap((u) => [...u.reserve, ...(u.extra?.tasks ?? [])]),
  ].filter(fits);
  /** Met longest ago first. New ones come mixed, and a second one for the same place waits. */
  function oldest<T extends Task>(tasks: T[]) {
    const sorted = [...new Map(tasks.map((t) => [t.id, t])).values()].sort(
      (a, b) => (seen[a.id] ?? 0) - (seen[b.id] ?? 0) || lot(a) - lot(b)
    );
    const taken = new Set<string>();
    const lead = sorted.filter((t) => !taken.has(place(t)) && taken.add(place(t)));
    return [...lead, ...sorted.filter((t) => !lead.includes(t))];
  }

  // Only saved mistakes or drafts need an index of all the exercises.
  let every: Map<string, Task> | undefined;
  function saved(id: string) {
    if (!every) {
      const extra = practiceAfter(
        units.flatMap((u) => u.lessons),
        p
      );
      every = new Map(
        units
          .flatMap((u) => [...u.lessons.flatMap(tasksOf), ...u.reserve, ...(u.extra?.tasks ?? [])])
          .flatMap((t) => [t, ...dictation(t), ...aloud(t).map(repeat)])
          .concat(extra.flatMap((l) => l.tasks.filter((t) => t.id.startsWith('after-'))))
          .concat(courseWords(topics).flatMap((w) => Object.values(w.tasks)))
          .map((t) => [t.id, t])
      );
    }
    const task = every.get(id);
    return task ? (p.draftTask?.[id] ?? task) : [];
  }
  const missed = p.mistakes.flatMap(saved);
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

  // The AI was slow or away. The answers come back with the words the learner has written.
  const unchecked = Object.keys(p.drafts)
    .flatMap(saved)
    .filter((t) => t.kind !== 'talk');

  const scenes = oldest(
    known.filter((t) => t.kind === 'choice' && (t.lines || t.listen) && !t.fill)
  );
  const heard = oldest(known.flatMap(dictation));
  const taken = scenes.slice(0, SIZE - Math.min(DICTATIONS, heard.length));
  const listen = heard
    .slice(0, SIZE - taken.length)
    .flatMap((t, i) => [t, ...taken.slice(i, i + 1)])
    .concat(taken.slice(SIZE - taken.length));

  // Choose by recency first, then start with the shortest of those phrases.
  const phrases = oldest(known.flatMap(aloud))
    .slice(0, SIZE / 2)
    .sort((a, b) => a.answers[0].length - b.answers[0].length);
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
  const sets = [
    set(
      'mistakes',
      'review',
      'professor',
      ['Мои ошибки', 'My mistakes'],
      [...wrong, ...similar].slice(0, SIZE),
      missed.length
    ),
    { lesson: wordLesson(topics, p, now), count: wordCounts(topics, p, now).due },
    set('listen', 'listen', 'karolina', ['На слух', 'Listening'], listen),
    set(
      'speak',
      'speaking',
      'bociana',
      ['Вслух', 'Speaking'],
      [...phrases.map(repeat), ...phrases]
    ),
    ...(unchecked.length
      ? [
          set(
            'drafts',
            'review',
            'karolina',
            ['Ответы без проверки', 'Unchecked answers'],
            unchecked
          ),
        ]
      : []),
  ];
  // What was left halfway goes on, so the page has to speak of the same exercises.
  return sets.map(({ lesson, count }) => ({
    lesson: p.sessions[lesson.id]?.lesson ?? lesson,
    count,
  }));
}
