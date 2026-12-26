import { restore, type Profile } from './engine.ts';
import { isNew, merge } from './merge.ts';

/**
 * Tells the server which copy this device knows, and what it has now if that is something else. The
 * answer is the name of the copy that is kept from now on, or the copy this device does not know,
 * `null` when there is none, and nothing when there is nothing new.
 */
export type Ask = (question: {
  known: string | null;
  profile?: Profile;
}) => Promise<{ rev: string | null; profile?: Profile } | undefined>;

type Parts = {
  key: string;
  load: (key: string) => string | null;
  save: (key: string, value: string) => void;
  ask: Ask;
  /** The stored progress has become another one. */
  act: (from: string, to: string) => void;
};
/** When each device goes on without a pause, somebody else is always first. The next look helps. */
const TURNS = 5;

/** Keeps the progress in the store of this device and the copy on the server the same. */
export function createSharing({ key, load, save, ask, act }: Parts) {
  /** The copy that both had when they last met. */
  const place = key + ':shared';
  const met = (): { rev: string; profile: Profile } | undefined =>
    JSON.parse(load(place) || 'null') ?? undefined;
  const read = (raw: string) => restore(raw, 'ru');
  let running: Promise<void> | undefined;
  let again = false;

  async function meet() {
    for (let turn = 0; turn < TURNS; turn++) {
      const raw = load(key);
      if (!raw) return;
      const mine = read(raw);
      const base = met();
      const news = base ? raw !== JSON.stringify(base.profile) : !isNew(mine);
      const reply = await ask({ known: base?.rev ?? null, ...(news && { profile: mine }) });
      if (!reply) return;
      const { rev, profile } = reply;
      if (rev === null) {
        save(place, '');
        continue;
      }
      if (!profile) {
        save(place, JSON.stringify({ rev, profile: mine }));
        if (load(key) === raw) return;
        continue;
      }
      const theirs = read(JSON.stringify(profile));
      const now = load(key) ?? raw;
      const both = JSON.stringify(merge(base?.profile, read(now), theirs));
      // In this order: another tab must never hold old progress against the new copy.
      if (both !== now) save(key, both);
      save(place, JSON.stringify({ rev, profile: theirs }));
      if (both !== now) act(now, both);
      if (both === JSON.stringify(theirs)) return;
    }
  }
  /** Asks now, or once more after the question that is on its way. */
  function look() {
    again = true;
    running ??= (async () => {
      try {
        while (again) {
          again = false;
          await meet();
        }
      } catch {
        // No connection, or a copy that this version cannot read. The device keeps its own progress.
      } finally {
        running = undefined;
      }
    })();
    return running;
  }
  return { look };
}
