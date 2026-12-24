import type { Topic, Unit } from '../src/course/course.ts';
import type { Lesson, LessonKind, Part, Task } from '../src/concert/schema.ts';

const text = { prompt: 'Uzupełnij.', hint: 'Kiedy?', why: 'w środę' };

/** The smallest valid task for a part. The words carry the id, so no two tasks look alike. */
export function task(id: string, part: Part): Task {
  if (part === 'own')
    return { ...text, id, part, kind: 'type', answers: ['Spotkajmy się w środę ' + id] };
  if (part === 'tiles')
    return { ...text, id, part, kind: 'order', words: ['w', 'środę', id], answers: ['w środę'] };
  return { ...text, id, part, kind: 'choice', options: ['w', 'na', 'po'], correct: [0] };
}

const spread = (counts: Partial<Record<Part, number>>) =>
  (Object.entries(counts) as [Part, number][]).flatMap(([part, n]) => Array<Part>(n).fill(part));

function lesson(id: string, kind: LessonKind, parts: Part[], once = false): Lesson {
  return {
    id,
    kind,
    actor: 'karolina',
    title: id,
    goal: 'Kiedy?',
    ...(once && { once }),
    tasks: parts.map((part, i) => task(id + '.' + String(i + 1).padStart(2, '0'), part)),
  };
}

export function unit(id: string): Unit {
  const first = spread({ meaning: 4, tiles: 4, form: 1, context: 1 });
  const second = spread({ tiles: 5, form: 3, context: 2 });
  return {
    id,
    title: id,
    goal: 'Kiedy?',
    lessons: [
      lesson(id + 'l1', 'mixed', first),
      lesson(id + 'l1b', 'mixed', second),
      lesson(id + 'l2', 'story', spread({ context: 5 }), true),
      lesson(id + 'l3', 'mixed', first),
      lesson(id + 'l3b', 'mixed', second),
      lesson(id + 'l4', 'radio', spread({ context: 6 }), true),
      lesson(id + 'l5', 'review', []),
      lesson(id + 'l6', 'mixed', spread({ tiles: 5, form: 1, context: 2, own: 2 })),
    ],
    reserve: spread({ tiles: 4, form: 2, own: 4 }).map((part, i) =>
      task(id + 'r.' + String(i + 1).padStart(2, '0'), part)
    ),
  };
}

export const topic = (id: string): Topic => ({
  id,
  title: id,
  units: [1, 2, 3, 4, 5].map((n) => unit(id + 'u' + n)),
  words: {},
});
