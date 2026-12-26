import type { Profile } from '../concert/engine';
import { Album } from './album/Album';
import { wordFinder } from './album/collection';
import { WordCard } from './album/WordCard';
import type { Topic } from './course';
import { advice } from './hub/hub';
import { PracticeView } from './hub/PracticeView';
import { practiceSets } from './practice';
import { books } from './themes/index';
import { courseWords, lemmas, wordCounts } from './vocabulary';
import { moreAfter, WORDS } from './word-lesson';

/** Loaded once when a lesson or the learner's saved reviews need the full dictionary. */
export function libraryFor(path: Topic[]) {
  const topics = books(path);
  const vocabulary = courseWords(topics);
  const words = Object.assign(lemmas(topics), ...topics.map((t) => t.words));
  return {
    Album,
    PracticeView,
    WordCard,
    topics,
    vocabulary,
    words,
    find: wordFinder(topics),
    more: (profile: Profile, now: number, id: string) => moreAfter(topics, profile, now, id),
    practice(profile: Profile, now: number) {
      const sets = practiceSets(topics, profile, now);
      const counts = wordCounts(topics, profile, now);
      const wordSet = sets.find(({ lesson }) => lesson.id === WORDS)!.lesson;
      return { sets, counts, wordSet, best: advice(sets, counts, profile.paused).lesson };
    },
  };
}

export type PracticeSummary = ReturnType<ReturnType<typeof libraryFor>['practice']>;
