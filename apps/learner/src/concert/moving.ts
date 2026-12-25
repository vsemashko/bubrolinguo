import { go } from '../ui/go';
import type { Sessions } from './useSessions';

/** The same lessons, with a movement from one screen to the next. A call stays where it is. */
export const moving = (course: Sessions): Sessions => ({
  ...course,
  open: (...args) => go('open', () => course.open(...args)),
  answer: (...args) =>
    course.active?.lesson.kind === 'call'
      ? course.answer(...args)
      : go('next', () => course.answer(...args)),
  cannot: (...args) => go('next', () => course.cannot(...args)),
  leave: () => go('close', course.leave),
});
