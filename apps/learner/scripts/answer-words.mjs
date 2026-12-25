/** Every word of the accepted answers, and every word the course uses. For word-twins.py. */
import { existsSync, readdirSync } from 'node:fs';
import { lessons, placement } from '../src/concert/engine.ts';
import { split } from '../src/concert/grade.ts';

const course = new URL('../src/course/', import.meta.url);

export async function splitAll() {
  const answers = new Set();
  const known = new Set();
  const add = (set, text) => split(text).forEach((word) => set.add(word));
  for (const task of [...lessons, placement].flatMap((lesson) => lesson.tasks))
    for (const text of task.answers ?? []) add(answers, text);
  for (const name of readdirSync(course).filter((n) => /^(topic-\d+|themes)$/.test(n))) {
    const index = new URL(name + '/index.ts', course);
    if (!existsSync(index)) continue;
    const topic = Object.values(await import(index.href)).find((x) => x?.units);
    const { tasksOf } = await import(new URL('course.ts', course).href);
    for (const unit of topic.units) {
      const tasks = [
        ...unit.lessons.flatMap(tasksOf),
        ...unit.reserve,
        ...(unit.extra?.tasks ?? []),
      ];
      for (const task of tasks) for (const text of task.answers ?? []) add(answers, text);
      for (const word of unit.vocabulary ?? [])
        for (const text of [word.pl, ...(word.also ?? [])]) add(answers, text);
    }
    for (const key of Object.keys(topic.words)) add(known, key);
  }
  return { answers: [...answers], known: [...known] };
}
