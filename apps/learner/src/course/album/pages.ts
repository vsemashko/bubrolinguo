import type { Topic, Unit } from '../course.ts';
import type { Entry } from '../dictionary.ts';

/** What `later` has brought, unit by unit. */
const arrived = new Map<Unit, Record<string, Entry>>();

/** The unit whose pages come later, if the word is from such a one. */
const unitOf = (topic: Topic, name: string) =>
  topic.later && topic.units.find((u) => u.vocabulary?.some((w) => w.pl === name));

/** The page of a word, if it is here already. */
export function pageOf(topics: Topic[], name: string): Entry | undefined {
  for (const topic of topics) {
    const unit = unitOf(topic, name);
    const pages = topic.pages ?? (unit && arrived.get(unit));
    if (pages && Object.hasOwn(pages, name)) return pages[name];
  }
}

/**
 * Brings the page of a word, and those of its unit with it, if the app does not have them from the
 * beginning. Pages that failed are asked for again.
 */
export async function bringPages(topics: Topic[], name: string) {
  await Promise.all(
    topics.map(async (topic) => {
      const unit = unitOf(topic, name);
      if (unit && !arrived.has(unit)) arrived.set(unit, await topic.later!(unit.id));
    })
  );
}
