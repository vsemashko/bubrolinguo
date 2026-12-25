import type { Topic } from '../course.ts';
import type { Entry } from '../dictionary.ts';

/** What `later` has brought, topic by topic. */
const arrived = new Map<Topic, Record<string, Entry>>();

/** The page of a word, if it is here already. */
export function pageOf(topics: Topic[], name: string): Entry | undefined {
  for (const topic of topics) {
    const pages = topic.pages ?? arrived.get(topic);
    if (pages && Object.hasOwn(pages, name)) return pages[name];
  }
}

/** Brings the pages that the app does not have from the beginning. Those that failed are asked for again. */
export async function bringPages(topics: Topic[]) {
  await Promise.all(
    topics.map(async (topic) => {
      if (topic.later && !arrived.has(topic)) arrived.set(topic, await topic.later());
    })
  );
}
