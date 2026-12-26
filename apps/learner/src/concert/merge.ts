import { initial, type Profile, type Session } from './engine.ts';
import { STEPS } from './memory.ts';

type Rows<T> = Record<string, T>;
type Settle<T> = (mine: T, theirs: T, base: T) => T;

/** The same text for the same content, in whatever order it was written down. */
const text = (value: unknown) =>
  JSON.stringify(value, (_, x) =>
    x && typeof x === 'object' && !Array.isArray(x)
      ? Object.fromEntries(Object.entries(x).sort(([a], [b]) => (a < b ? -1 : 1)))
      : x
  );
const same = (a: unknown, b: unknown) => a === b || text(a) === text(b);

/** Nobody has learned anything here yet. */
export const isNew = (p: Profile) =>
  !p.completed.length &&
  !p.mistakes.length &&
  [p.sessions, p.drafts, p.seen, p.memory, p.study].every((x) => !Object.keys(x ?? {}).length);

/** What only one of them has changed since they last met is taken from that one. */
function changed<T>(base: T, mine: T, theirs: T, settle: Settle<T> = (x) => x): T {
  if (same(mine, base) || same(mine, theirs)) return theirs;
  return same(theirs, base) ? mine : settle(mine, theirs, base);
}
const names = (...all: (Rows<unknown> | undefined)[]) => [
  ...new Set(all.flatMap((rows) => Object.keys(rows ?? {}))),
];
function rows<T>(
  base: Rows<T> | undefined,
  mine: Rows<T> | undefined,
  theirs: Rows<T> | undefined,
  settle?: Settle<T | undefined>
): Rows<T> {
  const all = names(theirs, mine).map((name) => [
    name,
    changed(base?.[name], mine?.[name], theirs?.[name], settle),
  ]);
  return Object.fromEntries(all.filter(([, value]) => value !== undefined));
}
/** Rows that are only ever added or renewed. A missing one has not arrived yet. */
function grown<T>(
  mine: Rows<T> | undefined,
  theirs: Rows<T> | undefined,
  settle: (mine: T, theirs: T) => T
): Rows<T> | undefined {
  if (!mine || !theirs) return theirs ?? mine;
  return Object.fromEntries(
    names(theirs, mine).map((name) => [
      name,
      name in mine && name in theirs
        ? settle(mine[name], theirs[name])
        : (theirs[name] ?? mine[name]),
    ])
  );
}
const union = (mine: string[], theirs: string[]) => [
  ...mine.filter((x) => !theirs.includes(x)),
  ...theirs,
];

/** The day of the last answer about a word. */
const answered = ({ step, due }: { step: number; due: number }) => due - STEPS[step];
/** A finished lesson leaves no trace among the open ones, and practice always has the same name. */
const goesOn = (s: Session, from: Session) =>
  same(
    s.lesson.tasks.map((t) => t.id),
    from.lesson.tasks.map((t) => t.id)
  ) && from.log.every(({ id }, i) => s.log[i]?.id === id);
const further: Settle<Session | undefined> = (mine, theirs, base) => {
  if (mine && theirs) {
    // Two versions of the path may have unlocked this lesson at different times.
    if (!!mine.preview !== !!theirs.preview) return mine.preview ? theirs : mine;
    return theirs.log.length > mine.log.length ? theirs : mine;
  }
  const left = mine ?? theirs;
  if (base?.preview && left && !left.preview) return left;
  return left && base && goesOn(left, base) ? undefined : left;
};

/**
 * One progress out of two devices that may both have gone on. `base`: what they had when they last
 * met, or nothing. Finished lessons, results and words never get lost, whatever is missing on one.
 */
export function merge(base: Profile | undefined, mine: Profile, theirs: Profile): Profile {
  if (!base && isNew(mine)) return theirs;
  if (!base && isNew(theirs)) return mine;
  const from = base ?? initial(theirs.lang);
  const completed = union(mine.completed, theirs.completed);
  // A new credit ends an old attempt on the other device. A session on a device
  // that already knew about the credit is a review and can still be resumed.
  const pending = (p: Profile) =>
    Object.fromEntries(
      Object.entries(p.sessions).filter(
        ([id]) => !completed.includes(id) || p.completed.includes(id)
      )
    );
  const sessions = rows(from.sessions, pending(mine), pending(theirs), further);
  const gone = from.mistakes.filter(
    (x) => !mine.mistakes.includes(x) || !theirs.mistakes.includes(x)
  );
  const last = changed(from.last, mine.last, theirs.last);
  const known: Partial<Profile> = {
    completed,
    skipped: mine.skipped || theirs.skipped,
    mistakes: union(mine.mistakes, theirs.mistakes).filter((x) => !gone.includes(x)),
    drafts: rows(from.drafts, mine.drafts, theirs.drafts),
    draftTask:
      (mine.draftTask ?? theirs.draftTask) &&
      rows(from.draftTask, mine.draftTask, theirs.draftTask),
    study: (mine.study ?? theirs.study) && rows(from.study, mine.study, theirs.study),
    accepted: grown(mine.accepted, theirs.accepted, (a, b) => union(a, b).slice(0, 20)),
    seen: grown(mine.seen, theirs.seen, Math.max),
    stats: grown(mine.stats, theirs.stats, (a, b) => (a.at < b.at ? a : b)),
    memory: grown(mine.memory, theirs.memory, (a, b) => {
      const later = answered(a) - answered(b) || b.step - a.step;
      return later > 0 || (!later && a.from && !b.from) ? a : b;
    }),
    sessions,
    last: last && sessions[last] ? last : Object.keys(sessions).at(-1),
  };
  // Whatever else is kept, also by a later version of the app.
  const [b, m, t] = [from, mine, theirs] as unknown as Rows<unknown>[];
  const both = { ...rows(b, m, t), ...known };
  const whole = Object.fromEntries(Object.entries(both).filter(([, value]) => value !== undefined));
  // The very same object, or two devices would go on telling each other the same in another order.
  return same(whole, theirs) ? theirs : (whole as Profile);
}
