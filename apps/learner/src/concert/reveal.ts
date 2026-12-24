import type { Line, Task } from './schema.ts';

/** What is on the screen: lines before this question, its own open lines, and whether to ask. */
export function reveal(
  tasks: Task[],
  index: number,
  shown: number
): { past: Line[]; current: Line[]; ready: boolean } {
  const own = tasks[index].lines ?? [];
  return {
    past: tasks.slice(0, index).flatMap((t) => t.lines ?? []),
    current: own.slice(0, shown),
    ready: shown >= own.length,
  };
}
