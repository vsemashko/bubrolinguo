import type { Profile } from '../concert/engine.ts';

type Studied = Pick<Profile, 'completed' | 'memory' | 'study'>;
/** `lesson`: the one that brings the word. A word that is only in a theme has none. */
type Entry = { pl: string; name: string; lesson?: string };

/** From 0, never answered, to 5, which is asked about once in a month. */
export const level = ({ memory }: Pick<Profile, 'memory'>, name: string) =>
  memory?.[name] ? memory[name].step + 1 : 0;

const isMet = ({ lesson }: Entry, p: Studied) => !!lesson && p.completed.includes(lesson);
/**
 * Whether a word is learned. It joins by itself when its lesson is done or when it has been
 * practised. The learner may add any other word and take any of them off.
 */
export const isStudied = (word: Entry, p: Studied) =>
  p.study?.[word.pl] ?? (isMet(word, p) || level(p, word.name) > 0);

/** The words the learner has added: no lesson has brought them yet. */
export const added = <W extends Entry>(words: W[], p: Studied) =>
  words.filter((w) => isStudied(w, p) && !isMet(w, p));

/**
 * Adds words or takes them off. What is known about them stays, so they go on where they were. Only
 * a choice that differs from what would happen anyway is written down.
 */
export function study(p: Profile, words: Entry[], on: boolean): Profile {
  const study = { ...p.study };
  for (const word of words) {
    delete study[word.pl];
    if (isStudied(word, { ...p, study: undefined }) !== on) study[word.pl] = on;
  }
  return { ...p, study };
}
